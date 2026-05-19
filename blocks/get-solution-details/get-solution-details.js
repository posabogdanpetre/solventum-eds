// Sample data for standalone/preview mode.
// In production, data comes dynamically from bridge.toolResult (single solution object).
const SAMPLE_DATA = {
  name: 'Ambient Documentation & Speech Recognition',
  description: 'AI-powered medical dictation software that helps clinicians focus on delivering care, not just documenting it.',
  category: 'Health Information & Technology',
  image_url: 'https://www.solventum.com/content/dam/public/language-masters/en/entp/image/2026/getty-id-1438404344-rt-entp-en.jpg',
  key_features: [
    'AI-powered medical dictation',
    'Real-time speech recognition',
    'Clinical workflow integration',
    'Reduced documentation burden',
    'Improved clinician focus on patient care',
  ],
  related_products: ['Clinical Documentation Integrity'],
  url: 'https://www.solventum.com/en-us/home/health-information-technology/ambient-documentation-speech-recognition/',
};

export default async function decorate(block, bridge) {
  let solution;

  if (bridge) {
    bridge.applyHostStyles();
    const isPreview = bridge.hostContext?.preview === true;
    if (isPreview) {
      solution = SAMPLE_DATA;
    } else {
      // structuredContent is the solution object directly (flat, not wrapped in an array key)
      const { structuredContent } = await bridge.toolResult;
      solution = structuredContent || {};
    }
  } else {
    solution = SAMPLE_DATA;
  }

  block.textContent = '';
  renderSolution(block, solution, bridge);

  if (bridge) {
    bridge.reportSize(block.offsetWidth, block.offsetHeight);
    const ro = new ResizeObserver(() => {
      clearTimeout(ro._t);
      ro._t = setTimeout(() => bridge.reportSize(block.offsetWidth, block.offsetHeight), 150);
    });
    ro.observe(block);
  }
}

function renderSolution(block, solution, bridge) {
  const card = document.createElement('div');
  card.className = 'detail-card';

  // Hero image
  if (solution.image_url) {
    const imgWrap = document.createElement('div');
    imgWrap.className = 'detail-hero';
    const img = document.createElement('img');
    img.src = solution.image_url;
    img.alt = solution.name || 'Solution image';
    imgWrap.appendChild(img);
    card.appendChild(imgWrap);
  }

  // Info section
  const info = document.createElement('div');
  info.className = 'detail-info';

  // Category chip
  if (solution.category) {
    const chip = document.createElement('span');
    chip.className = 'category-chip';
    chip.textContent = solution.category;
    info.appendChild(chip);
  }

  // Name
  if (solution.name) {
    const heading = document.createElement('h3');
    heading.className = 'detail-name';
    heading.textContent = solution.name;
    info.appendChild(heading);
  }

  // Description
  if (solution.description) {
    const desc = document.createElement('p');
    desc.className = 'detail-desc';
    desc.textContent = solution.description;
    info.appendChild(desc);
  }

  // Key features
  if (solution.key_features && solution.key_features.length > 0) {
    const featLabel = document.createElement('span');
    featLabel.className = 'features-label';
    featLabel.textContent = 'Key Features';
    info.appendChild(featLabel);

    const ul = document.createElement('ul');
    ul.className = 'features-list';
    solution.key_features.forEach((feat) => {
      const li = document.createElement('li');
      li.textContent = feat;
      ul.appendChild(li);
    });
    info.appendChild(ul);
  }

  // Related products
  if (solution.related_products && solution.related_products.length > 0) {
    const relWrap = document.createElement('div');
    relWrap.className = 'related-wrap';
    const relLabel = document.createElement('span');
    relLabel.className = 'related-label';
    relLabel.textContent = 'Related: ';
    relWrap.appendChild(relLabel);

    solution.related_products.forEach((prod, i) => {
      if (bridge) {
        const link = document.createElement('button');
        link.className = 'related-chip';
        link.textContent = prod;
        link.addEventListener('click', () => {
          bridge.sendMessage(`Use get-solution-details to get details for "${prod}"`);
        });
        relWrap.appendChild(link);
      } else {
        const span = document.createElement('span');
        span.className = 'related-chip';
        span.textContent = prod;
        relWrap.appendChild(span);
      }
      if (i < solution.related_products.length - 1) {
        relWrap.appendChild(document.createTextNode(' '));
      }
    });
    info.appendChild(relWrap);
  }

  // CTA button
  const cta = document.createElement('button');
  cta.className = 'cta-btn';
  cta.textContent = 'Visit Solution Page';
  cta.addEventListener('click', () => {
    window.open(solution.url || 'https://www.solventum.com', '_blank');
  });
  info.appendChild(cta);

  card.appendChild(info);
  block.appendChild(card);
}
