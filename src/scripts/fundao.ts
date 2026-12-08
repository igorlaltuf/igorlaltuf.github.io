// Mapa das linhas de ônibus que passam pelo campus do Fundão (UFRJ).
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { basemaps } from './mapview';

type Line = { linha: string; sentido: 'ida' | 'volta' | 'circular'; coords: [number, number][] };

const root = document.querySelector<HTMLElement>('#fundao')!;
const canvas = root.querySelector<HTMLElement>('.map-canvas')!;
const status = root.querySelector<HTMLElement>('.map-status')!;
const lineSelect = root.querySelector<HTMLSelectElement>('#linha')!;
const directionSelect = root.querySelector<HTMLSelectElement>('#sentido')!;
const locateButton = root.querySelector<HTMLButtonElement>('#localizar')!;
const message = root.querySelector<HTMLElement>('#mensagem')!;

const labels = { ida: 'Ida', volta: 'Volta', circular: 'Circular' };

async function start() {
  let lines: Line[];
  try {
    const response = await fetch(root.dataset.src!);
    if (!response.ok) throw new Error(String(response.status));
    lines = (await response.json()).linhas;
  } catch {
    status.textContent = 'Não foi possível carregar as linhas. Recarregue a página para tentar de novo.';
    return;
  }

  const map = L.map(canvas);
  const bases = basemaps();
  bases.Ruas.addTo(map);
  L.control.layers(bases, undefined, { position: 'topright' }).addTo(map);
  L.control.scale({ imperial: false }).addTo(map);
  status.remove();

  const numbers = [...new Set(lines.map((l) => l.linha))];
  lineSelect.replaceChildren(...numbers.map((n) => new Option(n, n)));

  let route: L.Polyline | undefined;
  let ends: L.LayerGroup | undefined;

  const draw = () => {
    const line = lines.find((l) => l.linha === lineSelect.value && l.sentido === directionSelect.value);
    if (!line) return;
    route?.remove();
    ends?.remove();
    const points = line.coords.map(([lng, lat]) => [lat, lng] as L.LatLngTuple);
    route = L.polyline(points, { color: '#1d4ed8', weight: 5, opacity: 0.85 }).addTo(map);
    ends = L.layerGroup([
      L.circleMarker(points[0], { radius: 7, color: '#ffffff', weight: 2, fillColor: '#15803d', fillOpacity: 1 }).bindTooltip(
        'Início do trajeto',
      ),
      L.circleMarker(points[points.length - 1], {
        radius: 7,
        color: '#ffffff',
        weight: 2,
        fillColor: '#b91c1c',
        fillOpacity: 1,
      }).bindTooltip('Fim do trajeto'),
    ]).addTo(map);
    map.fitBounds(route.getBounds(), { padding: [24, 24] });
  };

  const fillDirections = () => {
    const available = lines.filter((l) => l.linha === lineSelect.value).map((l) => l.sentido);
    directionSelect.replaceChildren(...available.map((s) => new Option(labels[s], s)));
    draw();
  };

  lineSelect.addEventListener('change', fillDirections);
  directionSelect.addEventListener('change', draw);
  lineSelect.value = numbers.includes('485') ? '485' : numbers[0];
  fillDirections();

  let me: L.CircleMarker | undefined;
  locateButton.addEventListener('click', () => {
    if (!('geolocation' in navigator)) {
      message.textContent = 'Este navegador não informa a localização.';
      return;
    }
    message.textContent = 'Buscando sua localização…';
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const here: L.LatLngTuple = [position.coords.latitude, position.coords.longitude];
        me?.remove();
        me = L.circleMarker(here, { radius: 8, color: '#ffffff', weight: 2, fillColor: '#f59e0b', fillOpacity: 1 })
          .bindTooltip('Você está aqui')
          .addTo(map);
        map.setView(here, 15);
        message.textContent = 'O ponto laranja mostra onde você está.';
      },
      () => {
        message.textContent = 'Não foi possível obter a localização. Verifique a permissão do navegador.';
      },
    );
  });
}

start();
