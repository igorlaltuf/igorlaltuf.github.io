// Tabelas com busca e paginação, carregadas de um JSON em public/data/.
type Table = { cols: string[]; rows: (string | number)[][] };

const fmt = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 });
const plain = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

async function init(el: HTMLElement) {
  const status = el.querySelector<HTMLElement>('.table-status')!;
  let table: Table;
  try {
    const response = await fetch(el.dataset.src!);
    if (!response.ok) throw new Error(String(response.status));
    table = await response.json();
  } catch {
    status.textContent = 'Não foi possível carregar a tabela. Recarregue a página para tentar de novo.';
    return;
  }

  const pageSize = Number(el.dataset.pageSize ?? 10);
  const highlight = el.dataset.highlight ?? '';
  const ranked = el.dataset.ranked === 'true';
  // Guarda a posição original de cada linha: é a colocação no ranking.
  const all = table.rows.map((cells, i) => ({ cells, position: i + 1, key: plain(cells.join(' ')) }));
  const isHighlight = (row: (typeof all)[number]) => highlight !== '' && String(row.cells[0]).startsWith(highlight);
  const numeric = table.cols.map((_, c) => all.every((row) => typeof row.cells[c] === 'number'));

  const search = el.querySelector<HTMLInputElement>('input[type="search"]');
  const jump = el.querySelector<HTMLButtonElement>('.jump');
  const wrap = el.querySelector<HTMLElement>('.table-wrap')!;
  const pager = el.querySelector<HTMLElement>('.pager')!;
  let page = 0;
  let rows = all;

  const head = [...(ranked ? ['Posição'] : []), ...table.cols]
    .map((col, i) => `<th scope="col"${i > 0 && numeric[i - (ranked ? 1 : 0)] ? ' class="num"' : ''}>${col}</th>`)
    .join('');

  const render = () => {
    const pages = Math.max(1, Math.ceil(rows.length / pageSize));
    page = Math.min(page, pages - 1);
    const body = rows
      .slice(page * pageSize, (page + 1) * pageSize)
      .map((row) => {
        const cells = row.cells
          .map((cell, c) =>
            c === 0
              ? `<th scope="row">${cell}</th>`
              : `<td${numeric[c] ? ' class="num"' : ''}>${typeof cell === 'number' ? fmt.format(cell) : cell}</td>`,
          )
          .join('');
        const position = ranked ? `<td class="num pos">${row.position}º</td>` : '';
        return `<tr${isHighlight(row) ? ' class="highlight"' : ''}>${position}${cells}</tr>`;
      })
      .join('');
    wrap.innerHTML =
      rows.length > 0
        ? `<table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`
        : '<p class="empty">Nenhum município encontrado.</p>';
    pager.hidden = all.length <= pageSize;
    pager.querySelector('.count')!.textContent =
      rows.length > 0
        ? `${page * pageSize + 1}–${Math.min((page + 1) * pageSize, rows.length)} de ${fmt.format(rows.length)}`
        : '';
    pager.querySelector<HTMLButtonElement>('.prev')!.disabled = page === 0;
    pager.querySelector<HTMLButtonElement>('.next')!.disabled = page >= pages - 1;
  };

  search?.addEventListener('input', () => {
    const term = plain(search.value.trim());
    rows = term ? all.filter((row) => row.key.includes(term)) : all;
    page = 0;
    render();
  });
  pager.querySelector('.prev')!.addEventListener('click', () => {
    page -= 1;
    render();
  });
  pager.querySelector('.next')!.addEventListener('click', () => {
    page += 1;
    render();
  });
  jump?.addEventListener('click', () => {
    if (search) search.value = '';
    rows = all;
    page = Math.floor(all.findIndex(isHighlight) / pageSize);
    render();
  });
  if (jump) jump.hidden = !all.some(isHighlight);

  status.remove();
  render();
}

document.querySelectorAll<HTMLElement>('.datatable').forEach(init);
