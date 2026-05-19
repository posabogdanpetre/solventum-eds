// Sample data for standalone/preview mode.
// In production, data comes dynamically from bridge.toolResult.
const SAMPLE_DATA = [
  {
    category: 'Health Information & Technology',
    description: 'AI-powered medical dictation software that helps clinicians focus on delivering care, not just documenting it.',
    image_url: 'https://www.solventum.com/content/dam/public/language-masters/en/entp/image/2026/getty-id-1438404344-rt-entp-en.jpg',
    name: 'Ambient Documentation & Speech Recognition',
    url: 'https://www.solventum.com/en-us/home/health-information-technology/ambient-documentation-speech-recognition/',
  },
  {
    category: 'Oral Care',
    description: 'Comprehensive portfolio of clinically validated dental products including restorative materials, impression materials, and preventive care solutions.',
    image_url: 'https://www.solventum.com/content/dam/public/language-masters/en/entp/image/2024/ocsd-dentist1-gbl-extended-WIP.png',
    name: 'Dental Solutions',
    url: 'https://www.solventum.com/en-us/home/oral-care/dental-solutions/',
  },
  {
    category: 'Filtration & Engineering',
    description: 'Advanced purification and filtration solutions for biopharmaceutical, manufacturing, commercial water, and residential water applications.',
    image_url: 'https://www.solventum.com/content/dam/public/language-masters/en/entp/image/2023/spsd-manufacturingprofessional1-gbl.png',
    name: 'Purification & Filtration',
    url: 'https://www.solventum.com/en-us/home/purification-filtration/',
  },
  {
    category: 'Medical',
    description: 'Reliable vascular access solutions including IV dressings and disinfecting port protectors to help secure and protect IV sites.',
    image_url: 'https://www.solventum.com/content/dam/public/language-masters/en/msb/image/2024-2/iv-care-web-antimicrobial-hero-image-ms-ipss-en-us.jpg',
    name: 'IV Site Management',
    url: 'https://www.solventum.com/en-us/home/medical/iv-site-management/',
  },
  {
    category: 'Health Information & Technology',
    description: 'Health information technology solution for improving clinical documentation accuracy, coding compliance, and revenue cycle performance.',
    image_url: 'https://www.solventum.com/content/dam/public/language-masters/en/entp/image/2025/primary-care-doctor-with-patient-3-global-campaign-ms-en.png',
    name: 'Clinical Documentation Integrity',
    url: 'https://www.solventum.com/en-us/home/health-information-technology/clinical-documentation-integrity/',
  },
];

function renderItems(block, items, bridge) {
  const track = document.createElement('div');
  track.className = 'carousel-track';

  items.slice(0, 5).forEach((item) => {
    const card = document.createElement('div');
    card.className = 'card';

    const img = document.createElement('img');
    img.src = item.image_url || '';
    img.alt = item.name || '';
    img.loading = 'lazy';
    card.appendChild(img);

    const body = document.createElement('div');
    body.className = 'card-body';

    const badge = document.createElement('span');
    badge.className = 'card-badge';
    badge.textContent = item.category || '';
    body.appendChild(badge);

    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = item.name || '';
    body.appendChild(title);

    const desc = document.createElement('p');
    desc.className = 'card-desc';
    desc.textContent = item.description || '';
    body.appendChild(desc);

    card.appendChild(body);

    const btn = document.createElement('button');
    btn.className = 'cta-btn';
    btn.textContent = 'Learn More';
    if (bridge) {
      btn.addEventListener('click', () => {
        bridge.sendMessage(`Use get-solution-details to get details for "${item.name}"`);
      });
    } else {
      btn.addEventListener('click', () => {
        window.open(item.url || 'https://www.solventum.com', '_blank');
      });
    }
    card.appendChild(btn);

    track.appendChild(card);
  });

  block.appendChild(track);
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

  block.textContent = '';
  renderItems(block, items, bridge);

  if (bridge) {
    bridge.reportSize(block.offsetWidth, block.offsetHeight);
    const ro = new ResizeObserver(() => {
      clearTimeout(ro._t);
      ro._t = setTimeout(() => bridge.reportSize(block.offsetWidth, block.offsetHeight), 150);
    });
    ro.observe(block);
  }
}
