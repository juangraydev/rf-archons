const sections = {
  news: {
    label: 'News and events',
    file: 'public/news/news.json',
    template: [{ id: 1, category: 'NEWS', date: '', title: '', summary: '', details: '' }],
  },
  guilds: {
    label: 'Guilds',
    file: 'public/guilds/guilds.json',
    template: [{ id: 1, name: '', race: '', members: 0, leader: '', emblemType: 'crown' }],
  },
  streamers: {
    label: 'Streamers',
    file: 'public/streamers/streamers.json',
    template: [{ id: 1, name: '', live: false, viewers: '', platform: '', race: '', color: 'from-orange-600 to-red-700', initials: '' }],
  },
  crafting: {
    label: 'Crafting recipes',
    file: 'public/crafting/crafting.json',
    template: [{ id: 'recipe-1', name: '', category: '', rarity: '', successRate: '', npc: '', race: '', tips: '', materials: [{ item: '', qty: '' }] }],
  },
  drops: {
    label: 'Drop list',
    file: 'public/droplist/droplist.json',
    template: [{ id: 'monster-1', monster: '', type: '', zone: '', level: 1, respawn: '', drops: [{ name: '', rate: '', tier: '' }] }],
  },
  server: {
    label: 'Server rates and features',
    file: 'app/data/server.json',
    template: {
      content: { heroBadge: '', heroDescription: '', serverType: '', serverTypeDetail: '', heading: '', headingHighlight: '', description: '', footerDescription: '', footerTagline: '', metaDescription: '' },
      rates: [{ label: '', value: '', sub: '' }],
      checklist: [{ title: '', items: [''] }],
    },
  },
  settings: {
    label: 'Public links and colors',
    file: 'app/data/settings.json',
    template: {
      links: { discord: null, gamecpLogin: null, gamecpRegister: null, downloadsEnabled: null, googleDrive: null, mega: null, mediafire: null, facebook: '', website: '' },
      theme: { accent: null, highlight: null },
      logo: { heroScale: 100, effect: 'glow' },
      site: { name: 'RF Ragnarok', tagline: 'Classic RF Online Experience', tabTitle: 'RF Ragnarok | Rising Force Online' },
      music: { enabled: true, autoplay: true, loop: true, volume: 100 },
      hero: { particles: 'embers', particleCount: 28, title: 'OLD-SCHOOL', titleHighlight: 'PVP RETURNS', downloadButton: 'DOWNLOAD CLIENT', discordButton: 'JOIN DISCORD', showBadge: true, showStatusBar: true, overlayDarkness: 100 },
    },
  },
};

const images = {
  logo: { label: 'Logo', file: 'public/Images/logo.png', format: 'png' },
  favicon: { label: 'Tab icon (PNG, square)', file: 'public/Images/favicon.png', format: 'png' },
  ost: { label: 'Background music (MP3, max 30 MB)', file: 'public/Music/ost.mp3', format: 'mp3', kind: 'audio' },
  background: { label: 'Hero background', file: 'public/Images/section1-background.webp', format: 'webp' },
  bellato: { label: 'Bellato race', file: 'public/Images/bcc.webp', format: 'webp' },
  cora: { label: 'Cora race', file: 'public/Images/ccc.webp', format: 'webp' },
  accretia: { label: 'Accretia race', file: 'public/Images/acc.webp', format: 'webp' },
  races: { label: 'Three races banner', file: 'public/Images/race.webp', format: 'webp' },
};

const choices = {
  effect: ['glow', 'none', 'shadow', 'neon', 'halo', 'aura', 'pulse', 'float'],
  particles: ['embers', 'fireflies', 'snowfall', 'stardust', 'rain', 'none'],
};

function validate(template, value, path = '') {
  if (template === null) {
    if (path === 'links.downloadsEnabled') {
      if (value !== null && typeof value !== 'boolean') throw new Error(`${path} must be true, false, or inherited`);
    } else if (value !== null && typeof value !== 'string') {
      throw new Error(`${path} must be text or inherited`);
    }
    return;
  }
  if (Array.isArray(template)) {
    if (!Array.isArray(value) || value.length > 1000) throw new Error(`${path} must be a list of at most 1000 items`);
    value.forEach((item, index) => validate(template[0], item, `${path}[${index}]`));
  } else if (typeof template === 'object') {
    if (!value || Array.isArray(value) || typeof value !== 'object') throw new Error(`${path} must be an object`);
    if (Object.keys(value).length !== Object.keys(template).length || Object.keys(template).some((key) => !Object.hasOwn(value, key))) {
      throw new Error(`${path || 'Data'} has missing or unexpected fields`);
    }
    for (const key of Object.keys(template)) validate(template[key], value[key], path ? `${path}.${key}` : key);
  } else if (typeof value !== typeof template || (typeof value === 'string' && value.length > 20000) || (typeof value === 'number' && (!Number.isSafeInteger(value) || value < 0))) {
    throw new Error(`${path} has an invalid value`);
  }
}

function validateSection(id, value) {
  const section = sections[id];
  if (!section) throw new Error('Unknown section');
  validate(section.template, value);
  if (Array.isArray(value)) {
    const ids = new Set();
    for (const item of value) {
      if (!item.id || ids.has(item.id)) throw new Error('Every entry must have a unique non-empty ID');
      ids.add(item.id);
    }
  }
  if (id === 'news' && value.some((entry) => !['NEWS', 'EVENTS', 'UPDATES'].includes(entry.category))) {
    throw new Error('News category must be NEWS, EVENTS, or UPDATES');
  }
  if (id === 'guilds' && value.some((entry) => !['crown', 'flame', 'shield', 'zap', 'skull', 'crosshair', 'star', 'swords'].includes(entry.emblemType))) {
    throw new Error('Invalid guild emblem');
  }
  if (id === 'settings') {
    for (const [key, link] of Object.entries(value.links)) {
      if (key === 'downloadsEnabled' || link === null || link === '') continue;
      let parsed;
      try { parsed = new URL(link); } catch { throw new Error(`${key} must be an http or https URL`); }
      if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error(`${key} must be an http or https URL`);
    }
    for (const [key, color] of Object.entries(value.theme)) {
      if (color !== null && !/^#[0-9a-f]{6}$/i.test(color)) throw new Error(`${key} must be a six-digit hex color or inherited`);
    }
    if (value.logo.heroScale < 25 || value.logo.heroScale > 200) throw new Error('heroScale must be between 25 and 200');
    if (!choices.effect.includes(value.logo.effect)) throw new Error('Invalid logo effect');
    if (!choices.particles.includes(value.hero.particles)) throw new Error('Invalid particle effect');
    if (value.hero.particleCount > 80) throw new Error('particleCount must be between 0 and 80');
    if (value.hero.overlayDarkness > 200) throw new Error('overlayDarkness must be between 0 and 200');
    if (value.music.volume > 100) throw new Error('volume must be between 0 and 100');
  }
}

export { sections, images, choices, validateSection };