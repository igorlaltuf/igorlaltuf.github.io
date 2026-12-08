// Mapas interativos das páginas de projeto. Cada <div class="mapview"> aponta
// para um arquivo JSON em public/data/ com camadas, legendas e limites.
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

type Props = { c: string; t: string; r: [string, string][] };
type Feature = GeoJSON.Feature<GeoJSON.Geometry, Props>;
type Layer = { name: string; kind: 'fill' | 'line'; data: GeoJSON.FeatureCollection<GeoJSON.Geometry, Props> };
type Legend = {
  title: string;
  lines?: boolean;
  items?: [string, string][];
  gradient?: { colors: string[]; min: string; max: string };
};
type Spec = { bounds: L.LatLngBoundsLiteral; layers: Layer[]; legends: Legend[] };

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);

export const basemaps = () => ({
  Claro: L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    { maxNativeZoom: 16, maxZoom: 18, attribution: 'Tiles &copy; Esri' },
  ),
  Ruas: L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }),
});

const popupHtml = (p: Props) => {
  const rows = p.r
    .map(([k, v]) => `<tr><th scope="row">${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`)
    .join('');
  return `<strong class="popup-title">${escapeHtml(p.t)}</strong>${rows ? `<table>${rows}</table>` : ''}`;
};

const legendHtml = (legends: Legend[]) =>
  legends
    .map((legend) => {
      const title = legend.title ? `<span class="legend-title">${escapeHtml(legend.title)}</span>` : '';
      if (legend.gradient) {
        const g = legend.gradient;
        return `<div class="legend-group">${title}<span class="legend-gradient"><span>${g.min}</span><i style="background:linear-gradient(to right, ${g.colors.join(', ')})"></i><span>${g.max}</span></span></div>`;
      }
      const items = (legend.items ?? [])
        .map(
          ([color, label]) =>
            `<li><i class="${legend.lines ? 'line' : 'swatch'}" style="background:${color}"></i>${escapeHtml(label)}</li>`,
        )
        .join('');
      return `<div class="legend-group">${title}<ul>${items}</ul></div>`;
    })
    .join('');

async function init(el: HTMLElement) {
  const canvas = el.querySelector<HTMLElement>('.map-canvas')!;
  const legend = el.querySelector<HTMLElement>('.map-legend')!;
  const status = el.querySelector<HTMLElement>('.map-status')!;
  try {
    const response = await fetch(el.dataset.src!);
    if (!response.ok) throw new Error(String(response.status));
    const spec: Spec = await response.json();

    const map = L.map(canvas, { scrollWheelZoom: false });
    const bases = basemaps();
    bases.Claro.addTo(map);
    const overlays: Record<string, L.Layer> = {};

    for (const layer of spec.layers) {
      const fill = layer.kind === 'fill';
      const base = (f?: Feature): L.PathOptions =>
        fill
          ? { color: '#555555', weight: 0.6, fillColor: f!.properties.c, fillOpacity: 0.75 }
          : { color: f!.properties.c, weight: 3, opacity: 0.95 };
      const geo: L.GeoJSON = L.geoJSON(layer.data, {
        style: (f) => base(f as Feature),
        onEachFeature: (f, lyr) => {
          const props = (f as Feature).properties;
          lyr.bindTooltip(escapeHtml(props.t), { sticky: true });
          if (props.r.length > 0) lyr.bindPopup(popupHtml(props), { maxWidth: 320 });
          if (fill) {
            lyr.on('mouseover', () => (lyr as L.Path).setStyle({ weight: 2.5, color: '#111111' }));
            lyr.on('mouseout', () => geo.resetStyle(lyr as L.Path));
          }
        },
      }).addTo(map);
      overlays[layer.name] = geo;
    }

    L.control.layers(bases, spec.layers.length > 1 ? overlays : undefined, { position: 'topright' }).addTo(map);
    L.control.scale({ imperial: false }).addTo(map);
    map.fitBounds(spec.bounds, { padding: [12, 12] });
    // A roda do mouse só dá zoom depois de um clique, para não prender a rolagem da página.
    map.on('click', () => map.scrollWheelZoom.enable());
    map.on('mouseout', () => map.scrollWheelZoom.disable());

    legend.innerHTML = legendHtml(spec.legends);
    status.remove();
  } catch {
    status.textContent = 'Não foi possível carregar o mapa. Recarregue a página para tentar de novo.';
  }
}

// Só carrega cada mapa quando ele se aproxima da área visível.
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      init(entry.target as HTMLElement);
    }
  },
  { rootMargin: '300px' },
);
document.querySelectorAll<HTMLElement>('.mapview').forEach((el) => observer.observe(el));
