'use strict';

const navigation = document.getElementById('navigation');
const editor = document.getElementById('editor');
const title = document.getElementById('title');
const description = document.getElementById('description');
const message = document.getElementById('message');
let schema;
let current;
let dirty = false;
let saving = false;
let loadSequence = 0;

function element(tag, text) {
  const result = document.createElement(tag);
  if (text !== undefined) result.textContent = text;
  return result;
}

function button(text, action) {
  const result = element('button', text);
  result.type = 'button';
  result.addEventListener('click', action);
  return result;
}

function friendly(name) {
  return name.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase());
}

async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    let detail = `Request failed (${response.status})`;
    try { detail = (await response.json()).error || detail; } catch { /* Response was not JSON. */ }
    throw new Error(detail);
  }
  return response;
}

function updateNavigation() {
  for (const item of navigation.querySelectorAll('button')) {
    if (item.dataset.section === current) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  }
}

function renderValue(parent, name, template, get, set, path = '') {
  const fieldPath = path ? `${path}.${name}` : name;
  const value = get();
  if (Array.isArray(template)) {
    const group = element('fieldset');
    group.append(element('legend', friendly(name)));
    value.forEach((item, index) => {
      const wrapper = element('fieldset');
      wrapper.append(element('legend', `${friendly(name)} ${index + 1}`));
      renderValue(wrapper, 'item', template[0], () => value[index], (next) => { value[index] = next; }, fieldPath);
      wrapper.append(button('Remove', () => { value.splice(index, 1); dirty = true; renderCurrent(); }));
      group.append(wrapper);
    });
    group.append(button(`Add ${friendly(name)}`, () => {
      const next = structuredClone(template[0]);
      if (next && typeof next === 'object' && !Array.isArray(next) && 'id' in next) {
        next.id = typeof next.id === 'number'
          ? Math.max(0, ...value.map((entry) => entry.id || 0)) + 1
          : crypto.randomUUID();
      }
      value.push(next);
      dirty = true;
      renderCurrent();
    }));
    parent.append(group);
    return;
  }
  if (template && typeof template === 'object') {
    const group = element('fieldset');
    group.append(element('legend', friendly(name)));
    for (const key of Object.keys(template)) {
      renderValue(group, key, template[key], () => value[key], (next) => { value[key] = next; }, fieldPath);
    }
    parent.append(group);
    return;
  }
  const label = element('label', friendly(name));
  const field = element('div');
  let inheritLabel;
  let colorLabel;
  const choices = current === 'news' && name === 'category'
    ? ['NEWS', 'EVENTS', 'UPDATES']
    : current === 'settings' && (name === 'effect' || name === 'particles')
      ? schema.choices[name]
      : current === 'guilds' && name === 'emblemType'
      ? ['crown', 'flame', 'shield', 'zap', 'skull', 'crosshair', 'star', 'swords']
      : null;
  if (choices) {
    const select = element('select');
    for (const choice of choices.includes(value) ? choices : [value, ...choices]) {
      const option = element('option', choice);
      option.value = choice;
      select.append(option);
    }
    select.value = value;
    select.addEventListener('change', () => { set(select.value); dirty = true; });
    label.append(select);
  } else if (template === null && name === 'downloadsEnabled') {
    const select = element('select');
    for (const [optionValue, text] of [['inherit', 'Use deployment setting'], ['true', 'Enabled'], ['false', 'Disabled']]) {
      const option = element('option', text);
      option.value = optionValue;
      select.append(option);
    }
    select.value = value === null ? 'inherit' : String(value);
    select.addEventListener('change', () => { set(select.value === 'inherit' ? null : select.value === 'true'); dirty = true; });
    label.append(select);
  } else {
    let input;
    if (typeof template === 'boolean') {
      input = element('input');
      input.type = 'checkbox';
      input.checked = value;
      input.addEventListener('change', () => { set(input.checked); dirty = true; });
    } else {
      input = element(['summary', 'details', 'tips', 'description'].includes(name) ? 'textarea' : 'input');
      if (typeof template === 'number') input.type = 'number';
      if (input.type === 'number') { input.min = '0'; input.step = '1'; }
      input.value = value === null ? '' : value;
      input.addEventListener('input', () => { set(typeof template === 'number' ? Number(input.value) : input.value); dirty = true; });
      if (name === 'heroScale' || name === 'volume') {
        const range = name === 'volume' ? [0, 100] : [25, 200];
        input.min = String(range[0]);
        input.max = String(range[1]);
        const slider = element('input');
        slider.type = 'range';
        slider.min = String(range[0]);
        slider.max = String(range[1]);
        slider.step = '5';
        slider.value = value;
        slider.setAttribute('aria-label', name === 'volume' ? 'Music volume percent' : 'Hero logo size percent');
        slider.addEventListener('input', () => { input.value = slider.value; set(Number(slider.value)); dirty = true; });
        input.addEventListener('input', () => { slider.value = input.value; });
        colorLabel = element('label', name === 'volume' ? 'Music volume (%)' : 'Hero logo size (%, 100 = default)');
        colorLabel.append(slider);
      }
      if (template === null) {
        const inherit = element('input');
        const isColor = name === 'accent' || name === 'highlight';
        inherit.type = 'checkbox';
        inherit.checked = value === null;
        input.disabled = inherit.checked;
        inheritLabel = element('label', isColor ? 'Use original color' : 'Use deployment setting');
        inheritLabel.prepend(inherit);
        let picker;
        if (isColor) {
          picker = element('input');
          picker.type = 'color';
          picker.value = value || (name === 'accent' ? '#f97316' : '#fbbf24');
          picker.disabled = inherit.checked;
          colorLabel = element('label', `Choose ${friendly(name)} color`);
          colorLabel.append(picker);
          picker.addEventListener('input', () => { input.value = picker.value; set(picker.value); dirty = true; });
          input.addEventListener('input', () => { if (/^#[0-9a-f]{6}$/i.test(input.value)) picker.value = input.value; });
        }
        inherit.addEventListener('change', () => {
          input.disabled = inherit.checked;
          if (picker) picker.disabled = inherit.checked;
          if (!inherit.checked && !input.value && picker) input.value = picker.value;
          set(inherit.checked ? null : input.value);
          dirty = true;
        });
      }
    }
    label.append(input);
  }
  field.append(label);
  if (colorLabel) field.append(colorLabel);
  if (inheritLabel) field.append(inheritLabel);
  parent.append(field);
}

const themePresets = [
  ['Original orange', '#f97316', '#fbbf24'],
  ['Crimson', '#dc2626', '#f59e0b'],
  ['Royal blue', '#2563eb', '#38bdf8'],
  ['Emerald', '#059669', '#a3e635'],
  ['Violet', '#7c3aed', '#e879f9'],
  ['Rose', '#e11d48', '#fb923c'],
  ['Teal', '#0d9488', '#facc15'],
  ['Bronze', '#93401f', '#563920'],
];

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  let h;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return [(h * 60 + 360) % 360, s, l];
}

function hslToHex(h, s, l) {
  const a = s * Math.min(l, 1 - l);
  const channel = (n) => {
    const k = (n + h / 30) % 12;
    return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
  };
  return `#${[channel(0), channel(8), channel(4)].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

async function colorsFromLogo() {
  const response = await request(`/api/images/logo?t=${Date.now()}`);
  const bitmap = await createImageBitmap(await response.blob());
  const size = 64;
  const canvas = element('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.drawImage(bitmap, 0, 0, size, size);
  const pixels = context.getImageData(0, 0, size, size).data;
  const buckets = Array.from({ length: 12 }, () => ({ weight: 0, hue: 0, sin: 0, cos: 0 }));
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] < 128) continue;
    const [h, s, l] = rgbToHsl(pixels[i], pixels[i + 1], pixels[i + 2]);
    if (s < 0.25 || l < 0.15 || l > 0.9) continue;
    const bucket = buckets[Math.floor(h / 30) % 12];
    const weight = s * (1 - Math.abs(2 * l - 1));
    bucket.weight += weight;
    bucket.sin += Math.sin(h * Math.PI / 180) * weight;
    bucket.cos += Math.cos(h * Math.PI / 180) * weight;
  }
  const ranked = buckets
    .map((bucket) => ({ ...bucket, hue: (Math.atan2(bucket.sin, bucket.cos) * 180 / Math.PI + 360) % 360 }))
    .filter((bucket) => bucket.weight > 0)
    .sort((a, b) => b.weight - a.weight);
  if (!ranked.length) throw new Error('The logo has no distinct colors. Choose a preset or pick colors manually.');
  const accentHue = ranked[0].hue;
  const second = ranked.slice(1).find((bucket) => {
    const diff = Math.abs(bucket.hue - accentHue);
    return Math.min(diff, 360 - diff) >= 20 && bucket.weight > ranked[0].weight * 0.15;
  });
  return {
    accent: hslToHex(accentHue, 0.75, 0.5),
    highlight: hslToHex(second ? second.hue : (accentHue + 25) % 360, 0.85, 0.58),
  };
}

function applyTheme(accent, highlight, text) {
  data.theme.accent = accent;
  data.theme.highlight = highlight;
  dirty = true;
  renderCurrent();
  message.textContent = `${text} Review the colors, then save changes.`;
}

function renderThemeTools() {
  const group = element('fieldset');
  group.append(element('legend', 'Color presets and logo colors'));
  group.append(button('Match colors to logo', async () => {
    try {
      message.textContent = 'Reading logo colors...';
      const { accent, highlight } = await colorsFromLogo();
      applyTheme(accent, highlight, 'Colors taken from the logo.');
    } catch (error) { message.textContent = error.message; }
  }));
  for (const [name, accent, highlight] of themePresets) {
    const preset = button(name, () => applyTheme(accent, highlight, `${name} preset applied.`));
    preset.style.borderLeft = `1.5rem solid ${accent}`;
    preset.style.borderRight = `1.5rem solid ${highlight}`;
    group.append(preset);
  }
  group.append(button('Use original colors', () => applyTheme(null, null, 'Original colors restored.')));
  editor.prepend(group);
}

let data;
let revision;
function renderCurrent() {
  editor.replaceChildren();
  const definition = schema.sections[current];
  if (!definition) return;
  renderValue(editor, definition.label, definition.template, () => data, (next) => { data = next; }, current);
  if (current === 'settings') renderThemeTools();
  const actions = element('div');
  actions.className = 'actions';
  actions.append(button('Save changes', async () => {
    if (saving) return;
    try {
      saving = true;
      editor.inert = true;
      message.textContent = 'Saving...';
      const response = await request(`/api/sections/${current}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'If-Match': revision },
        body: JSON.stringify(data),
      });
      revision = (await response.json()).revision;
      dirty = false;
      message.textContent = 'Saved. Rebuild and redeploy to publish.';
    } catch (error) { message.textContent = error.message; }
    finally { saving = false; editor.inert = false; }
  }));
  editor.append(actions);
}

async function openSection(id) {
  if (saving) return;
  if (dirty && !confirm('Discard unsaved changes?')) return;
  dirty = false;
  const sequence = ++loadSequence;
  current = id;
  updateNavigation();
  title.textContent = schema.sections[id].label;
  description.textContent = id === 'settings'
    ? 'Leave a value inherited to use the deployment setting. Colors change the orange and amber accents; race colors and artwork remain unchanged.'
    : 'Edit fields, add or remove entries, then save. Changes remain local until you redeploy.';
  editor.replaceChildren();
  message.textContent = 'Loading...';
  try {
    const response = await request(`/api/sections/${id}`);
    const result = await response.json();
    if (sequence !== loadSequence) return;
    data = result.data;
    revision = result.revision;
    message.textContent = '';
    renderCurrent();
  } catch (error) { if (sequence === loadSequence) message.textContent = error.message; }
}

async function openImages() {
  if (saving) return;
  if (dirty && !confirm('Discard unsaved changes?')) return;
  dirty = false;
  const sequence = ++loadSequence;
  current = 'images';
  updateNavigation();
  title.textContent = 'Images and music';
  description.textContent = 'Replace an image with the same format (PNG or WebP; max 20 MB and 40 megapixels) or the background music with an MP3 (max 30 MB). The existing project file will be overwritten.';
  message.textContent = '';
  editor.replaceChildren();
  for (const [id, info] of Object.entries(schema.images)) {
    const card = element('fieldset');
    card.className = 'image-card';
    card.append(element('legend', info.label));
    const isAudio = info.kind === 'audio';
    const mime = isAudio ? 'audio/mpeg' : `image/${info.format}`;
    const preview = element(isAudio ? 'audio' : 'img');
    if (isAudio) { preview.controls = true; preview.preload = 'none'; } else preview.alt = info.label;
    card.append(preview);
    const input = element('input');
    input.type = 'file';
    input.accept = mime;
    card.append(input);
    let imageRevision;
    async function refresh() {
      const response = await request(`/api/images/${id}`);
      imageRevision = response.headers.get('etag').replaceAll('"', '');
      const blob = await response.blob();
      if (preview.src.startsWith('blob:')) URL.revokeObjectURL(preview.src);
      preview.src = URL.createObjectURL(blob);
    }
    card.append(button(isAudio ? 'Replace music' : 'Replace image', async () => {
      if (saving) return;
      if (!input.files.length) { message.textContent = isAudio ? 'Choose an MP3 first.' : 'Choose an image first.'; return; }
      if (!confirm(`Overwrite ${info.label}?`)) return;
      try {
        saving = true;
        editor.inert = true;
        message.textContent = 'Uploading...';
        await request(`/api/images/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': mime, 'If-Match': imageRevision },
          body: input.files[0],
        });
        input.value = '';
        await refresh();
        message.textContent = id === 'logo'
          ? 'Image saved. To recolor the site from it, open Public links and colors and choose Match colors to logo. Rebuild and redeploy to publish.'
          : `${isAudio ? 'Music' : 'Image'} saved. Rebuild and redeploy to publish.`;
      } catch (error) { message.textContent = error.message; }
      finally { saving = false; editor.inert = false; }
    }));
    editor.append(card);
    try { await refresh(); } catch (error) { if (sequence === loadSequence) message.textContent = error.message; }
    if (sequence !== loadSequence) return;
  }
}

window.addEventListener('beforeunload', (event) => {
  if (dirty) { event.preventDefault(); event.returnValue = ''; }
});

async function start() {
  try {
    schema = await (await request('/api/schema')).json();
    for (const [id, info] of Object.entries(schema.sections)) {
      const item = button(info.label, () => openSection(id));
      item.dataset.section = id;
      navigation.append(item);
    }
    const imageButton = button('Images and music', openImages);
    imageButton.dataset.section = 'images';
    navigation.append(imageButton);
    await openSection('news');
  } catch (error) { title.textContent = 'Unable to load admin'; message.textContent = error.message; }
}

start();
