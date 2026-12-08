"""Gera os arquivos de dados das páginas de projeto (public/data/).

Uso único, mantido como registro: lê as saídas originais em R (camadas dos
mapas convertidas para GeoJSON, widgets do painel e o shapefile das linhas
de ônibus) e grava versões compactas para os mapas em Leaflet do site.

    python3 scripts/prep_project_data.py <pasta-com-os-dados-extraidos>
"""
import json
import re
import sys
from pathlib import Path

SRC = Path(sys.argv[1])
OUT = Path(__file__).resolve().parent.parent / "public" / "data"


def rnd(coords, nd=5):
    """Arredonda coordenadas (cerca de 1 m) e tira pontos repetidos em sequência."""
    if isinstance(coords[0], (int, float)):
        return [round(coords[0], nd), round(coords[1], nd)]
    out = [rnd(c, nd) for c in coords]
    if out and isinstance(out[0][0], (int, float)):
        dedup = [out[0]]
        for p in out[1:]:
            if p != dedup[-1]:
                dedup.append(p)
        return dedup
    return out


def num(v, nd=0):
    s = f"{float(v):,.{nd}f}"
    return s.replace(",", "X").replace(".", ",").replace("X", ".")


def pct(v, nd=1):
    return num(v, nd) + "%"


def fix_accents(text):
    """A RAIS traz os nomes dos subsetores sem til ("Administraçao")."""
    return text.replace("çao", "ção").replace("çoes", "ções")


def write(name, spec):
    path = OUT / name
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(fix_accents(json.dumps(spec, ensure_ascii=False, separators=(",", ":"))))
    print(f"{name}: {path.stat().st_size / 1024:.0f} KB")


def bounds_of(features):
    xs, ys = [], []

    def walk(c):
        if isinstance(c[0], (int, float)):
            xs.append(c[0])
            ys.append(c[1])
        else:
            for x in c:
                walk(x)

    for f in features:
        walk(f["geometry"]["coordinates"])
    return [[min(ys), min(xs)], [max(ys), max(xs)]]


def safe(fn, p):
    """Campos ausentes (bairro sem dado) ficam fora do quadro de informações."""
    try:
        return fn(p)
    except (KeyError, TypeError, ValueError):
        return None


def fill_layer(path, title, rows, name="Indicador"):
    fc = json.loads((SRC / path).read_text())
    feats = []
    for f in fc["features"]:
        p = f["properties"]
        feats.append(
            {
                "type": "Feature",
                "geometry": {"type": f["geometry"]["type"], "coordinates": rnd(f["geometry"]["coordinates"])},
                "properties": {
                    "c": p.get("fillColor") or "#d9d9d9",
                    "t": title(p),
                    "r": [[k, v] for k, v in ((k, safe(fn, p)) for k, fn in rows) if v not in (None, "")],
                },
            }
        )
    return {"name": name, "kind": "fill", "data": {"type": "FeatureCollection", "features": feats}}, fc["features"]


def classes(i):
    leg = META[i]["legend"][0]
    return [[c, lab[:1].upper() + lab[1:]] for c, lab in zip(leg["colors"], leg["labels"])]


def gradient(raw, key, fmt):
    pairs = sorted(
        {(float(f["properties"][key]), f["properties"]["fillColor"]) for f in raw if f["properties"].get(key) is not None}
    )
    colors = []
    for _, c in pairs:
        if not colors or colors[-1] != c:
            colors.append(c)
    return {"colors": colors, "min": fmt(pairs[0][0]), "max": fmt(pairs[-1][0])}


META = json.loads((SRC / "meta.json").read_text())
cap = lambda s: s[:1].upper() + s[1:] if s else s
bairro = lambda p: p.get("name_neighborhood") or p.get("nm_nghb") or "Sem bairro definido"
area_pond = lambda p: f"Área de ponderação {str(p['code_weighting'])[-3:]}"

# --- Painel de Teresópolis -------------------------------------------------

tere = {}

layer, raw = fill_layer(
    "t0.geojson",
    bairro,
    [
        ("Setor censitário", lambda p: str(p["cod_setor"])),
        ("Situação", lambda p: p["situacao_setor"]),
        ("População", lambda p: num(p["v001"])),
        ("Área (ha)", lambda p: num(p["hectares"])),
        ("Habitantes por hectare", lambda p: num(p["densidade_pop"], 1)),
        ("Classe", lambda p: cap(p["class"])),
    ],
)
tere["densidade-setor"] = {"layers": [layer], "legends": [{"title": "Densidade demográfica", "items": classes(0)}]}

layer, raw = fill_layer(
    "t1.geojson",
    bairro,
    [
        ("População", lambda p: num(p["v001"])),
        ("Área (ha)", lambda p: num(p["hectares"])),
        ("Habitantes por hectare", lambda p: num(p["densidade_pop"], 1)),
        ("Classe", lambda p: cap(p["class"])),
    ],
)
tere["densidade-bairro"] = {"layers": [layer], "legends": [{"title": "Densidade demográfica", "items": classes(1)}]}

layer, raw = fill_layer(
    "t2.geojson",
    bairro,
    [
        ("Subsetor com mais vínculos", lambda p: p["class_subsetor_ibge"]),
        ("Vínculos ativos no subsetor", lambda p: num(p["vinc_ativos"])),
    ],
)
tere["setores-economicos"] = {"layers": [layer], "legends": [{"title": "Subsetor (IBGE)", "items": classes(2)}]}

layer, raw = fill_layer("t3.geojson", bairro, [("Vínculos ativos (2019)", lambda p: num(p["vinc_ativos_2019"]))])
tere["vinculos-bairro"] = {
    "layers": [layer],
    "legends": [{"title": "Vínculos ativos", "gradient": gradient(raw, "vinc_ativos_2019", num)}],
}

layer, raw = fill_layer(
    "t4.geojson",
    bairro,
    [
        ("Setor censitário", lambda p: str(p["code_tract"])),
        ("Situação", lambda p: p["situacao_setor"]),
        ("Acima de 5 salários mínimos", lambda p: pct(p["percentual_acima_cinco_sm"])),
        ("Classe", lambda p: cap(p["class"])),
    ],
)
tere["renda"] = {"layers": [layer], "legends": [{"title": "Rendimento acima de 5 SM", "items": classes(4)}]}

layer, raw = fill_layer(
    "t5.geojson",
    area_pond,
    [
        ("Domicílios com automóvel", lambda p: pct(p["prop_automovel"] * 100)),
        ("Classe", lambda p: cap(p["class"])),
    ],
)
tere["automoveis"] = {"layers": [layer], "legends": [{"title": "Domicílios com automóvel", "items": classes(5)}]}

layer, raw = fill_layer(
    "t6.geojson",
    bairro,
    [
        ("Setor censitário", lambda p: str(p["cod_setor"])),
        ("Pessoas negras e pardas", lambda p: pct(p["pnp"] * 100)),
        ("População", lambda p: num(p["v001"])),
        ("Classe", lambda p: cap(p["class"])),
    ],
)
tere["negros-pardos"] = {"layers": [layer], "legends": [{"title": "Pessoas negras e pardas", "items": classes(6)}]}

layer, raw = fill_layer(
    "t7.geojson",
    area_pond,
    [
        ("Domicílios com motocicleta", lambda p: pct(p["prop_moto"] * 100)),
        ("Classe", lambda p: cap(p["class"])),
    ],
)
tere["motocicletas"] = {"layers": [layer], "legends": [{"title": "Domicílios com motocicleta", "items": classes(7)}]}

layer, raw = fill_layer(
    "t8.geojson",
    area_pond,
    [
        ("Chegam em menos de meia hora", lambda p: pct(p["menos_meia_hr"], 0)),
        ("Classe", lambda p: cap(p["class"])),
    ],
)
tere["meia-hora"] = {
    "layers": [layer],
    "legends": [{"title": "Chegam em menos de meia hora", "gradient": gradient(raw, "menos_meia_hr", lambda v: pct(v, 0))}],
}

layer, raw = fill_layer("t9.geojson", area_pond, [("Trabalham no próprio domicílio", lambda p: pct(p["prop"], 2))])
tere["trabalho-em-casa"] = {
    "layers": [layer],
    "legends": [{"title": "Trabalham no próprio domicílio", "gradient": gradient(raw, "prop", lambda v: pct(v, 1))}],
}

for key in ("setores-economicos", "vinculos-bairro"):
    tere[key]["legends"].append({"title": "", "items": [["#BEBEBE", "Abaixo do mínimo de vínculos"]]})

for key, spec in tere.items():
    spec["bounds"] = bounds_of(spec["layers"][0]["data"]["features"])
    write(f"teresopolis/{key}.json", spec)

widgets = json.loads((SRC / "widgets.json").read_text())
charts = [
    {"points": list(zip(w["traces"][0]["x"], w["traces"][0]["y"]))} for w in widgets if w["kind"] == "plot"
]
tables = [{"cols": w["cols"][1:], "rows": [r[1:] for r in w["rows"]]} for w in widgets if w["kind"] == "table"]
write("teresopolis/charts.json", {"motorizacao": charts[0], "obitos": charts[1]})
names = ["motorizacao-2020", "mortalidade-2019", "tipo-obito", "destinos-trabalho", "instrumentos"]
rename = {
    "Automóvel": "Automóveis",
    "Taxa de Motorização": "Taxa por 100 mil hab.",
    "Quantidade de óbitos": "Óbitos",
    "Quantidade de Óbitos": "Óbitos",
    "Óbitos a cada 100 mil habitantes": "Taxa por 100 mil hab.",
    "Proporção do total (%)": "Proporção do total (%)",
    "Número de empregos": "Trabalhadores (amostra)",
    "Proporção sobre total de empregos fora de Teresópolis": "Proporção dos que trabalham fora (%)",
    "ind_plano_muni": "Plano municipal",
    "ind_elementos_plan_muni": "Elementos do plano",
    "ind_conselho": "Conselho",
    "ind_partic_popular": "Participação popular",
    "ind_fundos": "Fundo",
    "ind_frota_adaptada_pcd": "Frota adaptada",
    "ind_servicos_onibus": "Serviço de ônibus",
    "ind_isencao": "Isenção de tarifa",
    "Pontuação Total": "Pontuação",
}
for name, table in zip(names, tables):
    if "cod_muni_trab" in table["cols"]:
        drop = table["cols"].index("cod_muni_trab")
        table["cols"].pop(drop)
        for row in table["rows"]:
            row.pop(drop)
            # "Rio De Janeiro" -> "Rio de Janeiro"
            row[0] = re.sub(r" (De|Da|Do|Dos|Das) ", lambda m: m.group(0).lower(), row[0])
    table["cols"] = [rename.get(c, c) for c in table["cols"]]
    write(f"teresopolis/tabela-{name}.json", table)

# --- Mapas da dissertação --------------------------------------------------

html = (SRC / "mapa_bairros_rj.html").read_text(errors="ignore")
x = json.loads(re.findall(r'<script type="application/json" data-for="[^"]+">(.*?)</script>', html, re.S)[0])["x"]


def ring(r):
    return rnd([[lng, lat] for lng, lat in zip(r["lng"], r["lat"])])


layers = []
for call in x["calls"]:
    a = call["args"]
    if call["method"] == "addPolygons":
        feats = []
        for poly, color, popup, label in zip(a[0], a[3]["fillColor"], a[4], a[6]):
            value = float(re.search(r'align="right"><nobr>([\d.]+)</nobr>', popup).group(1))
            feats.append(
                {
                    "type": "Feature",
                    "geometry": {"type": "MultiPolygon", "coordinates": [[ring(r) for r in part] for part in poly]},
                    "properties": {"c": color, "t": label, "r": [["Recebiam até 5 salários mínimos", pct(value * 100)]]},
                }
            )
        layers.append({"name": "Renda por bairro", "kind": "fill", "data": {"type": "FeatureCollection", "features": feats}})
    if call["method"] == "addPolylines":
        color = a[3]["color"][0]
        label = a[6][0].replace("Sistema ", "")
        coords = [ring(r) for line in a[0] for part in line for r in part]
        feat = {
            "type": "Feature",
            "geometry": {"type": "MultiLineString", "coordinates": coords},
            "properties": {"c": color, "t": label, "r": []},
        }
        layers.append({"name": label, "kind": "line", "data": {"type": "FeatureCollection", "features": [feat]}})

legend = next(c["args"][0] for c in x["calls"] if c["method"] == "addLegend")
write(
    "dissertacao/renda-bairros.json",
    {
        "bounds": bounds_of(layers[0]["data"]["features"]),
        "layers": layers,
        "legends": [
            {"title": "Recebiam até 5 salários mínimos", "items": list(map(list, zip(legend["colors"], legend["labels"])))},
            {"title": "Transporte", "lines": True, "items": [[l["data"]["features"][0]["properties"]["c"], l["name"]] for l in layers[1:]]},
        ],
    },
)

order = ["Muito Baixo", "Baixo", "Médio Baixo", "Médio Alto", "Alto", "Muito Alto"]
layer, raw = fill_layer(
    "rais.geojson",
    lambda p: p["nm_bairro"],
    [
        ("Vínculos ativos em 2019", lambda p: num(p["vinc_ativo_2019"])),
        ("Vínculos ativos em 2020", lambda p: num(p["vinc_ativo_2020"])),
        ("Saldo", lambda p: num(p["saldo"])),
        ("Variação", lambda p: pct(p["var_percent"], 2)),
        ("Participação no município em 2019", lambda p: pct(p["prop_percent_2019"], 2)),
        ("Participação no município em 2020", lambda p: pct(p["prop_percent_2020"], 2)),
        ("Classe", lambda p: p["class"]),
    ],
    name="Variação dos vínculos",
)
colors = {f["properties"]["class"]: f["properties"]["fillColor"] for f in raw}
write(
    "dissertacao/vinculos-bairros.json",
    {
        "bounds": bounds_of(layer["data"]["features"]),
        "layers": [layer],
        "legends": [{"title": "Variação da participação", "items": [[colors[k], k] for k in order if k in colors]}],
    },
)

# --- Partiu Fundão ---------------------------------------------------------

fc = json.loads((SRC / "fundao.geojson").read_text())
sentidos = {"I": "ida", "V": "volta", "C": "circular"}
lines = []
for f in fc["features"]:
    m = re.match(r"O0?(\d+)AAA0A([IVC])", f["properties"]["shape_id"])
    lines.append({"linha": m.group(1), "sentido": sentidos[m.group(2)], "coords": rnd(f["geometry"]["coordinates"])})
lines.sort(key=lambda l: (int(l["linha"]), l["sentido"]))
write("fundao/linhas.json", {"linhas": lines})
