/* eslint-disable no-underscore-dangle */

const SAMPLE_DATA = [
  {
    name: 'Medline Industries',
    phone: '1-800-633-5463',
    product_categories: 'Wound Care, Infection Prevention, Vascular Access',
    website: 'https://www.medline.com',
  },
  {
    name: 'Cardinal Health',
    phone: '1-800-234-8701',
    product_categories: 'Medical Devices, Surgical Products, IV Solutions',
    website: 'https://www.cardinalhealth.com',
  },
  {
    name: 'Owens & Minor',
    phone: '1-800-627-1560',
    product_categories: 'Medical Supplies, Surgical Products',
    website: 'https://www.owens-minor.com',
  },
  {
    name: 'Henry Schein Dental',
    phone: '1-800-372-4346',
    product_categories: 'Restorative Materials, Impression Materials, Preventive Care',
    website: 'https://www.henryschein.com',
  },
  {
    name: 'Patterson Dental',
    phone: '1-800-328-5536',
    product_categories: 'Dental Supplies, Equipment, Digital Solutions',
    website: 'https://www.pattersondental.com',
  },
  {
    name: 'Benco Dental',
    phone: '1-800-462-3626',
    product_categories: 'Dental Supplies, Practice Management',
    website: 'https://www.benco.com',
  },
];

function renderDistributors(block, items, bridge) {
  block.textContent = '';

  const wrapper = document.createElement('div');
  wrapper.className = 'distributor-wrapper';

  // Division selector
  const selectorRow = document.createElement('div');
  selectorRow.className = 'division-selector';

  const label = document.createElement('span');
  label.className = 'selector-label';
  label.textContent = 'Division';
  selectorRow.appendChild(label);

  const btnGroup = document.createElement('div');
  btnGroup.className = 'btn-group';

  ['All', 'Medical', 'Dental'].forEach((div) => {
    const btn = document.createElement('button');
    btn.className = 'division-btn';
    btn.textContent = div;
    if (div === 'All') btn.classList.add('active');
    btn.addEventListener('click', () => {
      btnGroup.querySelectorAll('.division-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      filterAndRender(div, items, listEl, bridge);
    });
    btnGroup.appendChild(btn);
  });

  selectorRow.appendChild(btnGroup);
  wrapper.appendChild(selectorRow);

  // Distributor list
  const listEl = document.createElement('div');
  listEl.className = 'distributor-list';
  wrapper.appendChild(listEl);

  block.appendChild(wrapper);
  filterAndRender('All', items, listEl, bridge);
}

function inferDivision(distributor) {
  const cats = (distributor.product_categories || '').toLowerCase();
  const name = (distributor.name || '').toLowerCase();
  if (cats.includes('dental') || name.includes('dental')) return 'Dental';
  return 'Medical';
}

function filterAndRender(division, items, listEl, bridge) {
  listEl.textContent = '';
  const filtered = division === 'All'
    ? items
    : items.filter((d) => inferDivision(d) === division);

  if (filtered.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = `No distributors found for ${division}.`;
    listEl.appendChild(empty);
    return;
  }

  filtered.forEach((dist) => {
    const card = document.createElement('div');
    card.className = 'distributor-card';

    const info = document.createElement('div');
    info.className = 'card-info';

    const nameEl = document.createElement('h3');
    nameEl.className = 'card-title';
    nameEl.textContent = dist.name;
    info.appendChild(nameEl);

    const phoneEl = document.createElement('p');
    phoneEl.className = 'card-phone';
    phoneEl.textContent = dist.phone;
    info.appendChild(phoneEl);

    if (dist.product_categories) {
      const catEl = document.createElement('p');
      catEl.className = 'card-categories';
      catEl.textContent = dist.product_categories;
      info.appendChild(catEl);
    }

    card.appendChild(info);

    const actions = document.createElement('div');
    actions.className = 'card-actions';

    if (dist.website) {
      const link = document.createElement('button');
      link.className = 'cta-link';
      link.textContent = 'Visit Website';
      link.addEventListener('click', () => {
        window.open(dist.website, '_blank');
      });
      actions.appendChild(link);
    }

    card.appendChild(actions);
    listEl.appendChild(card);
  });
}

export default async function decorate(block, bridge) {
  let items;

  if (bridge) {
    bridge.applyHostStyles();
    const isPreview = bridge.hostContext?.preview === true;
    if (isPreview) {
      items = SAMPLE_DATA;
    } else {
      const { structuredContent } = await bridge.toolResult;
      items = structuredContent?.items || [];
    }
  } else {
    items = SAMPLE_DATA;
  }

  renderDistributors(block, items, bridge);

  if (bridge) {
    bridge.reportSize(block.offsetWidth, block.offsetHeight);
    const ro = new ResizeObserver(() => {
      clearTimeout(ro._t);
      ro._t = setTimeout(() => bridge.reportSize(block.offsetWidth, block.offsetHeight), 150);
    });
    ro.observe(block);
  }
}
