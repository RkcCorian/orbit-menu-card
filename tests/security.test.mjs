import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';

const source = readFileSync(new URL('../orbit-menu-card.js', import.meta.url), 'utf8');
const packageJson = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const registry = new Map();

class FakeElement {
  constructor(tagName = '') {
    this.tagName = tagName;
    this.children = [];
    this.attributes = new Map();
    this.listeners = new Map();
    this.dataset = {};
    this.classes = new Set();
    this.classList = {
      add: (...names) => names.forEach(name => this.classes.add(name)),
      remove: (...names) => names.forEach(name => this.classes.delete(name)),
      contains: name => this.classes.has(name),
      toggle: (name, force) => {
        const enabled = force === undefined ? !this.classes.has(name) : force;
        if (enabled) this.classes.add(name);
        else this.classes.delete(name);
        return enabled;
      }
    };
    this.styleValues = new Map();
    this.style = {
      setProperty: (name, value) => this.styleValues.set(name, String(value)),
      getPropertyValue: name => this.styleValues.get(name) || ''
    };
    this.htmlWrites = 0;
    this._textContent = '';
  }
  set textContent(value) { this._textContent = String(value); }
  get textContent() { return this._textContent; }
  set innerHTML(value) { this.htmlWrites++; this._textContent = String(value); }
  append(...nodes) { nodes.forEach(node => { node.parentElement = this; }); this.children.push(...nodes); }
  replaceChildren(...nodes) { nodes.forEach(node => { node.parentElement = this; }); this.children = nodes; }
  prepend(...nodes) { nodes.forEach(node => { node.parentElement = this; }); this.children.unshift(...nodes); }
  setAttribute(name, value) { this.attributes.set(name, String(value)); }
  addEventListener(name, listener) { this.listeners.set(name, listener); }
  querySelector(selector) { return this.children.find(node => node.className === selector.slice(1)) || null; }
  querySelectorAll() { return []; }
  get scrollHeight() { return this._textContent ? 21 * this._textContent.split('\n').length : 0; }
  themeDimension(name) {
    for (let node = this; node; node = node.parentElement) {
      const value = node.style?.getPropertyValue(name);
      if (value) return Number.parseFloat(value);
    }
    return undefined;
  }
  getBoundingClientRect() {
    if (this._rect) return this._rect;
    if (this.classList.contains('theme-button')) {
      const label = this.children.find(node => node.className === 'label' || node.className === 'button-name');
      return {
        x: 900, y: 500,
        width: this.themeDimension('--item-theme-button-width') || this.themeDimension('--main-theme-button-width') || 150,
        height: this.themeDimension('--item-theme-button-height') || this.themeDimension('--main-theme-button-height') || 70 + (label?.scrollHeight || 0)
      };
    }
    return {x: 900, y: 500, width: 72, height: 72};
  }
  get offsetWidth() { return this.getBoundingClientRect().width; }
  get offsetHeight() { return this.getBoundingClientRect().height; }
  getContext() {
    return {scale() {}, beginPath() {}, arc() {}, stroke() {}, fill() {}};
  }
  showModal() {}
  close() {}
  focus() {}
}

class FakeHTMLElement {
  constructor() { this.classList = new FakeElement('host').classList; }
  attachShadow() {
    this.shadowRoot = new FakeElement('shadow-root');
    return this.shadowRoot;
  }
  dispatchEvent(event) { this.lastEvent = event; return true; }
  remove() {}
}

class FakeCustomEvent {
  constructor(type, options) { this.type = type; this.detail = options.detail; }
}

function replaceGlobals(values) {
  const previous = new Map();
  for (const [name, value] of Object.entries(values)) {
    previous.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, {configurable: true, writable: true, value});
  }
  return () => {
    for (const [name, descriptor] of previous) {
      if (descriptor) Object.defineProperty(globalThis, name, descriptor);
      else delete globalThis[name];
    }
  };
}

const restoreImportGlobals = replaceGlobals({
  HTMLElement: FakeHTMLElement,
  CustomEvent: FakeCustomEvent,
  customElements: {
    define(name, constructor) { registry.set(name, constructor); },
    get(name) { return registry.get(name); }
  },
  window: {customCards: []}
});
const cardModule = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);
restoreImportGlobals();

const {
  OrbitMenuCard, detectLanguage, normalizeConfig, radialLayout, safeUrl, translate, TRANSLATIONS
} = cardModule;
const OrbitOverlay = registry.get('orbit-menu-overlay');
const OrbitEditor = registry.get('orbit-menu-card-editor');
const withGlobals = async (values, callback) => {
  const restore = replaceGlobals(values);
  try { return await callback(); }
  finally { restore(); }
};
const flattenNodes = (node) => [node, ...(node.children || []).flatMap(flattenNodes)];
const editorInputFor = (editor, path) => flattenNodes(editor.shadowRoot).find(node => node.dataset?.configPath === path);

test('production resource has no direct network clients or dynamic imports', () => {
  for (const pattern of [
    /\bfetch\s*\(/,
    /\bXMLHttpRequest\b/,
    /\bsendBeacon\b/,
    /\bEventSource\b/,
    /\bWebSocket\b/,
    /\bimport\s*\(/,
    /\bdocument\.createElement\(\s*['"](?:script|link)['"]\s*\)/,
    /@import\s+(?:url\()?['"]?https?:\/\//i
  ]) assert.doesNotMatch(source, pattern);
  assert.equal(packageJson.dependencies, undefined);
  assert.equal(packageJson.devDependencies, undefined);
});

test('production resource does not persist or log browser data', () => {
  for (const pattern of [
    /\b(?:localStorage|sessionStorage|indexedDB)\b/,
    /\bdocument\s*\.\s*cookie\b/,
    /\bconsole\s*\.\s*(?:log|info|warn|error|debug|trace)\s*\(/
  ]) assert.doesNotMatch(source, pattern);
});

test('production resource avoids dynamic code execution and HTML parsing sinks', () => {
  for (const pattern of [
    /\beval\s*\(/,
    /\bnew\s+Function\s*\(/,
    /\b(?:innerHTML|outerHTML)\s*=/,
    /\binsertAdjacentHTML\s*\(/,
    /\bdocument\s*\.\s*write\s*\(/
  ]) assert.doesNotMatch(source, pattern);
});

test('URL actions allow configured HTTP(S), reject executable schemes, and open only on invocation', async () => {
  assert.equal(safeUrl('https://example.test/path', true), 'https://example.test/path');
  assert.equal(safeUrl('http://example.test/path', true), 'http://example.test/path');
  for (const url of ['javascript:alert(1)', 'data:text/html,hi', 'file:///secret']) {
    assert.throws(() => safeUrl(url, true));
  }
  assert.throws(() => safeUrl('//example.test/path'));

  const opened = [];
  await withGlobals({window: {open: (...args) => opened.push(args)}}, async () => {
    await OrbitMenuCard.prototype.action.call({language: 'en'}, {
      tap_action: {action: 'url', url_path: 'https://example.test/path'}
    });
  });
  assert.deepEqual(opened, [['https://example.test/path', '_blank', 'noopener,noreferrer']]);
});

test('initialization does not call services; confirmed user action uses configured service and target', async () => {
  const calls = [], confirmations = [];
  const config = {
    mode: 'menu-open',
    items: [{
      name: 'Turn on test light',
      tap_action: {
        action: 'perform-action',
        perform_action: 'light.turn_on',
        data: {brightness: 80},
        target: {entity_id: 'light.test'},
        confirmation: {text: 'Turn on this light?'}
      }
    }]
  };

  await withGlobals({
    document: {createElement: tagName => new FakeElement(tagName)},
    window: {
      customCards: [],
      confirm: text => { confirmations.push(text); return confirmations.length > 1; }
    }
  }, async () => {
    const card = new OrbitMenuCard();
    card._hass = {callService: async (...args) => calls.push(args)};
    card.setConfig(config);
    assert.deepEqual(calls, []);

    const overlay = {
      dialog: {querySelector: () => null},
      busy() {},
      showError() {},
      isConnected: true
    };
    await card.choose(card.config.items[0], overlay);
    assert.deepEqual(calls, []);
    await card.choose(card.config.items[0], overlay);
  });

  assert.deepEqual(confirmations, ['Turn on this light?', 'Turn on this light?']);
  assert.deepEqual(calls, [['light', 'turn_on', {brightness: 80}, {entity_id: 'light.test'}]]);
});

test('configured labels and localized strings are rendered as text', async () => {
  const payload = '<img src=x onerror="alert(1)"><script>alert(2)</script>';
  await withGlobals({document: {createElement: tagName => new FakeElement(tagName)}}, async () => {
    const card = new OrbitMenuCard();
    card.selected = 'selected';
    card.setConfig({
      mode: 'select',
      name: payload,
      selected: 'selected',
      items: [{name: payload, value: 'selected'}]
    });
    assert.equal(card.label.textContent, payload);
    assert.equal(card.trigger.attributes.get('aria-label'), `${payload}: ${payload}`);
    assert.equal(card.label.htmlWrites, 0);

    const original = TRANSLATIONS.de.editor.fieldOperatingMode;
    TRANSLATIONS.de.editor.fieldOperatingMode = payload;
    try {
      const editor = new OrbitEditor();
      editor.hass = {locale: {language: 'de'}};
      editor.setConfig({mode: 'menu', items: [{name: 'Safe', value: 'safe'}]});
      const label = flattenNodes(editor.shadowRoot).find(node => node.textContent === payload);
      assert.ok(label);
      assert.equal(label.htmlWrites, 0);
    } finally {
      TRANSLATIONS.de.editor.fieldOperatingMode = original;
    }
  });
});

test('editor persists main label position and exposes the localized choices', async () => {
  await withGlobals({document: {createElement: tagName => new FakeElement(tagName)}}, async () => {
    for (const [language, labelText, rightText, bottomText] of [
      ['en', 'Main label position', 'Right of the icon', 'Below the icon'],
      ['de', 'Position der Hauptbeschriftung', 'Rechts neben dem Icon', 'Unterhalb des Icons']
    ]) {
      const editor = new OrbitEditor();
      editor.hass = {locale: {language}};
      editor.setConfig({mode: 'menu', main_label_position: 'right', items: [{name: 'Custom', value: 'custom'}]});
      const label = flattenNodes(editor.shadowRoot).find(node => node.textContent === labelText);
      const select = label.children.find(node => node.tagName === 'select');
      assert.deepEqual(select.children.map(option => [option.value, option.textContent]), [
        ['right', rightText], ['bottom', bottomText]
      ]);
      assert.equal(select.value, 'right');
      select.value = 'bottom';
      select.listeners.get('change')();
      assert.equal(editor.lastEvent.type, 'config-changed');
      assert.equal(editor.lastEvent.detail.config.main_label_position, 'bottom');
    }
  });
});

test('editor persists independent button styles and explains theme labels in both languages', async () => {
  await withGlobals({document: {createElement: tagName => new FakeElement(tagName)}}, async () => {
    for (const [language, mainText, itemText] of [
      ['en', 'Main button style', 'Menu button style'],
      ['de', 'Stil des Hauptbuttons', 'Stil der Menübuttons']
    ]) {
      const editor = new OrbitEditor();
      editor.hass = {locale: {language}};
      editor.setConfig({mode: 'menu', items: [{name: 'Custom', value: 'custom'}]});
      const selectFor = text => {
        const label = flattenNodes(editor.shadowRoot).find(node => node.textContent === text);
        assert.ok(label);
        return label.children.find(node => node.tagName === 'select');
      };
      const mainSelect = selectFor(mainText), itemSelect = selectFor(itemText);
      assert.deepEqual(mainSelect.children.map(option => [option.value, option.textContent]), [
        ['orbit', 'Orbit'], ['theme', 'Theme Button']
      ]);
      assert.deepEqual(itemSelect.children.map(option => [option.value, option.textContent]), [
        ['orbit', 'Orbit'], ['theme', 'Theme Button']
      ]);
      assert.match(mainSelect.parentNode?.title || flattenNodes(editor.shadowRoot).find(node => node.children.includes(mainSelect)).title, /inside the button|innerhalb der Schaltfläche/);
      mainSelect.value = 'theme';
      mainSelect.listeners.get('change')();
      assert.equal(editor.lastEvent.detail.config.main_button_style, 'theme');
      itemSelect.value = 'theme';
      itemSelect.listeners.get('change')();
      assert.equal(editor.lastEvent.detail.config.main_button_style, 'theme');
      assert.equal(editor.lastEvent.detail.config.item_button_style, 'theme');
    }
  });
});

test('editor persists four independently configurable theme dimensions', async () => {
  await withGlobals({document: {createElement: tagName => new FakeElement(tagName)}}, async () => {
    for (const [language, labels] of [
      ['en', ['Main button width (px)', 'Main button height (px)', 'Menu button width (px)', 'Menu button height (px)']],
      ['de', ['Breite Hauptbutton (px)', 'Höhe Hauptbutton (px)', 'Breite Menübuttons (px)', 'Höhe Menübuttons (px)']]
    ]) {
      const editor = new OrbitEditor();
      editor.hass = {locale: {language}};
      editor.setConfig({mode: 'menu', items: [{name: 'Item', value: 'item'}]});
      const inputs = labels.map(text => {
        const label = flattenNodes(editor.shadowRoot).find(node => node.textContent === text);
        assert.ok(label);
        return label.children.find(node => node.tagName === 'input');
      });
      assert.deepEqual(inputs.map(input => input.value), [180, 90, 180, 90]);
      assert.deepEqual(inputs.map(input => [input.min, input.max]), [
        ['80', '480'], ['40', '320'], ['80', '480'], ['40', '320']
      ]);
      for (const [index, value] of [220, 110, 240, 100].entries()) {
        inputs[index].value = String(value);
        inputs[index].listeners.get('change')();
      }
      assert.deepEqual([
        editor.lastEvent.detail.config.main_theme_button_width,
        editor.lastEvent.detail.config.main_theme_button_height,
        editor.lastEvent.detail.config.item_theme_button_width,
        editor.lastEvent.detail.config.item_theme_button_height
      ], [220, 110, 240, 100]);
    }
  });
});

test('editor groups fields into localized collapsible sections and remembers expansion in memory', async () => {
  await withGlobals({document: {createElement: tagName => new FakeElement(tagName)}}, async () => {
    for (const [language, headings, generalCollapse, generalExpand, mainExpand] of [
      ['en', ['General', 'Main button', 'Menu buttons', 'Menu items', 'Layout & position', 'Animations', 'Background & effects', 'PIN & alarm'], 'Collapse General', 'Expand General', 'Expand Main button'],
      ['de', ['Allgemein', 'Hauptschaltfläche', 'Menüschaltflächen', 'Menüpunkte', 'Anordnung & Position', 'Animationen', 'Hintergrund & Effekte', 'PIN & Alarm'], 'Abschnitt Allgemein einklappen', 'Abschnitt Allgemein ausklappen', 'Abschnitt Hauptschaltfläche ausklappen']
    ]) {
      const editor = new OrbitEditor();
      editor.hass = {locale: {language}};
      editor.setConfig({mode: 'menu', items: [{name: 'Room', icon: 'mdi:home', tap_action: {action: 'none'}}]});
      const sections = flattenNodes(editor.shadowRoot).filter(node => node.tagName === 'details');
      assert.deepEqual(sections.map(section => section.children[0].textContent), headings);
      assert.equal(sections[0].open, true);
      assert.equal(sections[0].children[0].attributes.get('aria-label'), generalCollapse);
      sections[0].open = false;
      sections[0].listeners.get('toggle')();
      assert.equal(editor.expandedSections.has('general'), false);
      assert.equal(sections[0].children[0].attributes.get('aria-label'), generalExpand);
      editor.setConfig({mode: 'menu', items: [{name: 'Room', icon: 'mdi:home', tap_action: {action: 'none'}}]});
      assert.equal(flattenNodes(editor.shadowRoot).filter(node => node.tagName === 'details')[0].open, false);
      assert.equal(flattenNodes(editor.shadowRoot).filter(node => node.tagName === 'details')[1].children[0].attributes.get('aria-label'), mainExpand);
      editor.hass = {locale: {language: language === 'en' ? 'de-DE' : 'en-US'}};
      const localizedGeneral = flattenNodes(editor.shadowRoot).filter(node => node.tagName === 'details')[0];
      assert.equal(localizedGeneral.open, false);
      assert.equal(localizedGeneral.children[0].attributes.get('aria-label'), translate(editor.language, 'editor.expandSection', {section: translate(editor.language, 'editor.sectionGeneral')}));
    }
  });
});

test('editor dynamically shows style-specific fields without discarding hidden values or unknown keys', async () => {
  await withGlobals({document: {createElement: tagName => new FakeElement(tagName)}}, async () => {
    const editor = new OrbitEditor();
    editor.setConfig({mode: 'menu', main_button_style: 'orbit', item_button_style: 'orbit', button_size: 88, main_theme_button_width: 260, main_theme_button_height: 120, item_size: 76, item_theme_button_width: 240, item_theme_button_height: 110, retained: {custom: true}, items: [{name: 'Item'}]});
    const mainStyle = editorInputFor(editor, 'main_button_style');
    const itemStyle = editorInputFor(editor, 'item_button_style');
    assert.equal(editorInputFor(editor, 'button_size').parentElement.hidden, false);
    assert.equal(editorInputFor(editor, 'main_theme_button_width').parentElement.hidden, true);
    assert.equal(editorInputFor(editor, 'item_size').parentElement.hidden, false);
    assert.equal(editorInputFor(editor, 'item_theme_button_width').parentElement.hidden, true);
    assert.equal(editorInputFor(editor, 'menu_position.x').parentElement.hidden, true);
    mainStyle.value = 'theme';
    mainStyle.listeners.get('change')();
    itemStyle.value = 'theme';
    itemStyle.listeners.get('change')();
    assert.equal(editorInputFor(editor, 'button_size').parentElement.hidden, true);
    assert.equal(editorInputFor(editor, 'main_theme_button_width').parentElement.hidden, false);
    assert.equal(editorInputFor(editor, 'item_size').parentElement.hidden, true);
    assert.equal(editorInputFor(editor, 'item_theme_button_width').parentElement.hidden, false);
    assert.deepEqual([editor.config.button_size, editor.config.main_theme_button_width, editor.config.main_theme_button_height, editor.config.item_size, editor.config.item_theme_button_width, editor.config.item_theme_button_height], [88, 260, 120, 76, 240, 110]);
    assert.deepEqual(editor.config.retained, {custom: true});
    mainStyle.value = 'orbit';
    mainStyle.listeners.get('change')();
    assert.equal(editor.config.main_theme_button_width, 260);
    assert.equal(editor.config.button_size, 88);
    const position = editorInputFor(editor, 'menu_position.preset');
    position.value = 'custom';
    position.listeners.get('change')();
    assert.equal(editorInputFor(editor, 'menu_position.x').parentElement.hidden, false);
    editorInputFor(editor, 'menu_position.x').value = '72';
    editorInputFor(editor, 'menu_position.x').listeners.get('change')();
    position.value = 'center';
    position.listeners.get('change')();
    assert.equal(editorInputFor(editor, 'menu_position.x').parentElement.hidden, true);
    assert.equal(editor.config.menu_position.x, 72);
  });
});

test('editor mode changes retain mode-specific values and only show relevant sections', async () => {
  await withGlobals({document: {createElement: tagName => new FakeElement(tagName)}}, async () => {
    const editor = new OrbitEditor();
    editor.setConfig({mode: 'menu', entity: 'alarm_control_panel.house', pin: {length: 6, sound: false}, items: [{name: 'Door', entity: 'lock.front', tap_action: {action: 'toggle'}}], extension_option: 'keep'});
    const section = id => editor.sectionElements.find(entry => entry.id === id).details;
    assert.equal(section('menu-items').hidden, false);
    assert.equal(section('pin-alarm').hidden, true);
    assert.equal(editorInputFor(editor, 'entity').parentElement.hidden, true);
    editorInputFor(editor, 'mode').value = 'pin';
    editorInputFor(editor, 'mode').listeners.get('change')();
    assert.equal(section('pin-alarm').hidden, false);
    assert.equal(section('menu-items').hidden, true);
    assert.equal(editorInputFor(editor, 'pin.length').value, 6);
    assert.equal(editorInputFor(editor, 'show_labels').parentElement.hidden, true);
    assert.equal(editorInputFor(editor, 'item_label_font_size').parentElement.hidden, true);
    const alarmEntity = flattenNodes(section('pin-alarm')).find(node => node.dataset?.configPath === 'entity');
    assert.equal(alarmEntity.value, 'alarm_control_panel.house');
    assert.equal(alarmEntity.parentElement.hidden, false);
    assert.equal(editorInputFor(editor, 'entity').parentElement.hidden, true);
    editorInputFor(editor, 'mode').value = 'menu';
    editorInputFor(editor, 'mode').listeners.get('change')();
    assert.equal(section('pin-alarm').hidden, true);
    assert.equal(section('menu-items').hidden, false);
    assert.equal(editor.config.pin.length, 6);
    assert.equal(editor.config.pin.sound, false);
    assert.equal(editor.config.items[0].tap_action.action, 'toggle');
    assert.equal(editor.config.extension_option, 'keep');
    editorInputFor(editor, 'mode').value = 'select';
    const lastValidEvent = editor.lastEvent;
    editorInputFor(editor, 'mode').listeners.get('change')();
    assert.equal(section('menu-items').hidden, false);
    assert.equal(editorInputFor(editor, 'selected').parentElement.hidden, false);
    assert.equal(editorInputFor(editor, 'entity').parentElement.hidden, false);
    assert.equal(editor.lastEvent, lastValidEvent);
    const selectorEntity = editorInputFor(editor, 'entity');
    selectorEntity.value = 'input_select.house';
    selectorEntity.listeners.get('change')();
    assert.equal(editor.lastEvent.detail.config.mode, 'select');
    assert.equal(editor.lastEvent.detail.config.entity, 'input_select.house');
    assert.equal(editor.lastEvent.detail.config.pin.length, 6);
  });
});

test('editor exposes effective independent font sizes and rejects invalid values', async () => {
  await withGlobals({document: {createElement: tagName => new FakeElement(tagName)}}, async () => {
    for (const [language, mainText, itemText] of [
      ['en', 'Main label font size (px)', 'Menu item label font size (px)'],
      ['de', 'Schriftgröße Hauptbeschriftung (px)', 'Schriftgröße Menübeschriftungen (px)']
    ]) {
      const editor = new OrbitEditor();
      editor.hass = {locale: {language}};
      editor.setConfig({mode: 'menu', items: [{name: 'Custom', value: 'custom'}]});
      const findInput = text => {
        const label = flattenNodes(editor.shadowRoot).find(node => node.textContent === text);
        assert.ok(label, `missing localized editor label: ${text}`);
        return label.children.find(node => node.tagName === 'input');
      };
      const mainInput = findInput(mainText), itemInput = findInput(itemText);
      assert.equal(mainInput.value, 18);
      assert.equal(itemInput.value, 17);
      assert.equal(mainInput.min, '8');
      assert.equal(mainInput.max, '40');
      assert.equal(itemInput.min, '8');
      assert.equal(itemInput.max, '40');

      mainInput.value = '24';
      mainInput.listeners.get('change')();
      assert.equal(editor.lastEvent.detail.config.main_label_font_size, 24);
      itemInput.value = '12';
      itemInput.listeners.get('change')();
      assert.equal(editor.lastEvent.detail.config.main_label_font_size, 24);
      assert.equal(editor.lastEvent.detail.config.item_label_font_size, 12);

      const previousConfig = editor.config;
      mainInput.value = '41';
      mainInput.listeners.get('change')();
      assert.equal(editor.config, previousConfig);
      assert.match(editor.error.textContent, /8 and 40|8 und 40/);
    }
  });
});

test('main label layouts center the whole responsive group and preserve the rendered trigger origin', async () => {
  await withGlobals({
    document: {createElement: tagName => new FakeElement(tagName)},
    window: {innerWidth: 1920, innerHeight: 1080}
  }, async () => {
    const multilineLabel = 'A long main label\nthat wraps across several lines';
    for (const [buttonSize, fontSize] of [[40, 8], [120, 40]]) {
      const card = new OrbitMenuCard();
      card.setConfig({
        mode: 'menu',
        main_label_position: 'bottom',
        button_size: buttonSize,
        main_label_font_size: fontSize,
        item_label_font_size: fontSize,
        name: multilineLabel,
        items: [{name: 'Item', value: 'item'}]
      });
      const cardNode = card.shadowRoot.children[1];
      const group = cardNode.children[0];
      const css = card.shadowRoot.children[0].textContent;
      assert.equal(card.classList.contains('main-label-bottom'), true);
      assert.equal(cardNode.classList.contains('label-bottom'), true);
      assert.equal(group.className, 'main-group');
      assert.deepEqual(group.children, [card.trigger, card.label]);
      assert.equal(card.label.textContent, multilineLabel);
      assert.equal(cardNode.style.getPropertyValue('--size'), `${buttonSize}px`);
      assert.equal(cardNode.style.getPropertyValue('--main-label-font-size'), `${fontSize}px`);
      assert.equal(card.config.item_label_font_size, fontSize);
      assert.match(css, /\.label-bottom\{[^}]*align-items:center;justify-content:center/);
      assert.match(css, /:host\(\.main-label-bottom\)\{width:100%;min-width:0\}/);
      assert.doesNotMatch(css, /:host\(\.main-label-bottom\)\{[^}]*height:100%|\.label-bottom\{[^}]*height:100%/);
      assert.match(css, /\.label-bottom\{width:100%;height:auto;min-height:0;align-items:center;justify-content:center\}/);
      assert.match(css, /\.label-bottom \.main-group\{[^}]*flex-direction:column;align-items:center;justify-content:center;gap:8px/);
      assert.match(css, /\.label-bottom \.name\{[^}]*width:100%;[^}]*text-align:center/);
      assert.match(css, /\.name\{[^}]*overflow-wrap:anywhere/);
      assert.doesNotMatch(css, /\.name\{[^}]*overflow:hidden|\.name\{[^}]*max-height:/);

      card.trigger.getBoundingClientRect = () => ({x: 31, y: 57, width: 112, height: 68});
      const overlay = Object.assign(Object.create(OrbitOverlay.prototype), {
        owner: card,
        animations: [],
        anchor: new FakeElement('button'),
        dialog: new FakeElement('dialog'),
        group: new FakeElement('div'),
        shadowRoot: new FakeElement('shadow-root'),
        drawDecoration() {}
      });
      overlay.position();
      assert.deepEqual(overlay.origin, {x: 87, y: 91});
      assert.deepEqual(overlay.geometry.anchor, overlay.origin);
      assert.equal(overlay.anchor.style.left, '87px');
      assert.equal(overlay.anchor.style.top, '91px');
    }

    const right = new OrbitMenuCard();
    right.setConfig({mode: 'menu', items: [{name: 'Item', value: 'item'}]});
    const rightNode = right.shadowRoot.children[1];
    assert.equal(right.config.main_label_position, 'right');
    assert.equal(rightNode.classList.contains('label-right'), true);
    assert.equal(rightNode.style.getPropertyValue('--main-label-font-size'), '');
    assert.match(right.shadowRoot.children[0].textContent, /\.label-right \.main-group\{flex-direction:row\}/);
    assert.match(right.shadowRoot.children[0].textContent, /\.label-right \.name\{flex:1;text-align:left\}/);
  });
});

test('theme main button keeps its label inside and explicit font size overrides theme typography', async () => {
  await withGlobals({document: {createElement: tagName => new FakeElement(tagName)}}, async () => {
    for (const position of ['right', 'bottom']) {
      const card = new OrbitMenuCard();
      card.setConfig({
        mode: 'menu',
        main_button_style: 'theme',
        main_label_position: position,
        main_theme_button_width: 220,
        main_theme_button_height: 110,
        main_label_font_size: 26,
        name: 'Main label',
        items: [{name: 'Item', value: 'item'}]
      });
      const cardNode = card.shadowRoot.children[1];
      const css = card.shadowRoot.children[0].textContent;
      assert.equal(card.config.main_button_style, 'theme');
      assert.equal(cardNode.tagName, 'ha-card');
      assert.equal(cardNode.classList.contains('main-theme'), true);
      assert.equal(card.trigger.classList.contains('theme-button'), true);
      assert.equal(card.buttonName.textContent, 'Main label');
      assert.equal(card.label.textContent, '');
      assert.equal(cardNode.style.getPropertyValue('--main-label-font-size'), '26px');
      assert.equal(cardNode.style.getPropertyValue('--main-theme-button-width'), '220px');
      assert.equal(cardNode.style.getPropertyValue('--main-theme-button-height'), '110px');
      assert.match(css, /--ha-card-background/);
      assert.match(css, /--ha-card-border-radius/);
      assert.match(css, /--ha-card-border-width/);
      assert.match(css, /--ha-card-box-shadow/);
      assert.match(css, /--icon-color/);
      assert.match(css, /--card-primary-font-size/);
      assert.match(css, /--card-primary-font-weight/);
      assert.match(css, /\.main-theme \.button-name\{[^}]*var\(--main-label-font-size,var\(--card-primary-font-size,18px\)\)/);
    }
    const orbit = new OrbitMenuCard();
    orbit.setConfig({mode: 'menu', items: [{name: 'Item', value: 'item'}]});
    assert.equal(orbit.trigger.classList.contains('theme-button'), false);
    assert.equal(orbit.label.textContent, 'Menu');
    assert.equal(orbit.shadowRoot.children[1].style.getPropertyValue('--main-label-font-size'), '');
  });
});

test('theme dimensions use fixed independent heights and preserve Orbit circular sizing', async () => {
  await withGlobals({document: {createElement: tagName => new FakeElement(tagName)}}, async () => {
    const card = new OrbitMenuCard();
    card.setConfig({
      mode: 'menu',
      main_button_style: 'theme',
      item_button_style: 'theme',
      main_theme_button_width: 220,
      main_theme_button_height: 92,
      item_theme_button_width: 200,
      item_theme_button_height: 92,
      items: [{name: 'Long\nmultiline label', value: 'item'}]
    });
    const cardCss = card.shadowRoot.children[0].textContent;
    const cardNode = card.shadowRoot.children[1];
    assert.equal(cardNode.tagName, 'ha-card');
    assert.equal(cardNode.style.getPropertyValue('--main-theme-button-width'), '220px');
    assert.equal(cardNode.style.getPropertyValue('--main-theme-button-height'), '92px');
    assert.match(cardCss, /ha-card\.card\{[^}]*background:transparent\}/);
    assert.match(cardCss, /\.card\{[^}]*padding:12px;background:transparent;min-height:96px\}/);
    assert.match(cardCss, /\.card\.main-theme\{width:100%;min-width:0;min-height:0;padding:0\}/);
    assert.match(cardCss, /\.card\.main-theme \.trigger\{box-sizing:border-box;width:min\(var\(--main-theme-button-width,180px\),100%\);height:var\(--main-theme-button-height,90px\);min-height:var\(--main-theme-button-height,90px\);max-height:var\(--main-theme-button-height,90px\);min-width:0;max-width:100%;flex:0 0 auto;transform:none/);
    assert.doesNotMatch(cardCss, /\.card\.main-theme \.trigger\{[^}]*scale\(/);
    assert.doesNotMatch(cardCss, /aspect-ratio:/);
    assert.doesNotMatch(cardCss, /:host\(\.main-label-bottom\)\{[^}]*height:100%/);
    assert.match(cardCss, /\.card\.main-theme \.trigger ha-icon\{--mdc-icon-size:20px;width:20px;height:20px\}/);
    assert.match(cardCss, /\.items \.item\.theme-button\{box-sizing:border-box;width:min\(var\(--item-theme-button-width,180px\),calc\(100vw - 24px\)\);height:var\(--item-theme-button-height,90px\);min-height:var\(--item-theme-button-height,90px\);max-height:var\(--item-theme-button-height,90px\);min-width:0;max-width:calc\(100vw - 24px\);flex:0 0 auto;padding:8px 12px;gap:0/);
    assert.match(cardCss, /\.items \.item\.theme-button ha-icon\{--mdc-icon-size:20px;width:20px;height:20px\}/);
    assert.match(cardCss, /\.main-theme \.main-group\{justify-content:center\}/);
    assert.match(cardCss, /\.main-theme \.button-name\{[^}]*text-align:center/);
    assert.match(cardCss, /button\{[^}]*border-radius:50%/);
    assert.match(cardCss, /\.trigger\{flex:0 0 var\(--size\);width:var\(--size\);height:var\(--size\)\}/);
  });
});

test('main and satellite theme labels use one 8px margin with no flex gap', async () => {
  const themeCss = source.match(/const themeButtonCss=`([^`]*)`;/)?.[1];
  assert.ok(themeCss);
  assert.equal((themeCss.match(/--theme-button-label-margin-top:8px/g) || []).length, 1);
  assert.match(themeCss, /\.card\.main-theme \.trigger\{[^}]*gap:0/);
  assert.match(themeCss, /\.items \.item\.theme-button\{[^}]*gap:0/);
  assert.match(themeCss, /\.items \.item\.theme-button \.label\{margin-top:var\(--theme-button-label-margin-top\)\}/);
  assert.doesNotMatch(themeCss, /gap:var\(--theme-button-label-margin-top\)|(?:^|[;{])margin-top:8px/);
  assert.doesNotMatch(themeCss, /\.theme-button ha-icon\{[^}]*margin/);

  await withGlobals({document: {createElement: tagName => new FakeElement(tagName)}}, async () => {
    const card = new OrbitMenuCard();
    card.setConfig({mode: 'menu', main_button_style: 'theme', item_button_style: 'theme', items: [{name: 'Item', value: 'item'}]});
    assert.match(card.shadowRoot.children[0].textContent, /\.main-theme \.button-name\{[^}]*margin-top:var\(--theme-button-label-margin-top\)/);
    assert.equal(card.trigger.classList.contains('theme-button'), true);
  });
});

test('theme labels use reference normal line-height while Orbit labels stay unchanged', () => {
  const labelCss = source.match(/const themeLabelCss=`([^`]*)`;/)?.[1];
  assert.equal(labelCss, '.card.main-theme .button-name,.items .item.theme-button .label{line-height:normal}');
  assert.match(source, /element\('style','',cardCss\+themeLabelCss\)/);
  assert.match(source, /element\('style','',overlayCss\+themeLabelCss\)/);
  assert.match(source, /\.name\{[^}]*line-height:1\.25/);
  assert.match(source, /\.label\{[^}]*line-height:1\.25/);
});

test('satellite font size and multiline label measurements feed the radial layout', async () => {
  await withGlobals({
    document: {createElement: tagName => new FakeElement(tagName)},
    requestAnimationFrame() {},
    getComputedStyle: () => ({
      getPropertyValue: property => ({
        '--ha-card-background': 'rgb(250, 250, 250)',
        '--ha-card-border-radius': '14px',
        '--ha-card-border-width': '1px',
        '--ha-card-box-shadow': '0 2px 6px #0003',
        '--icon-color': 'rgb(40, 60, 80)',
        '--card-primary-font-size': '16px',
        '--card-primary-font-weight': '600',
        '--primary-text-color': 'rgb(20, 30, 40)',
        '--divider-color': 'rgb(200, 200, 200)'
      })[property] || ''
    }),
    window: {
      innerWidth: 1920,
      innerHeight: 1080,
      devicePixelRatio: 1,
      addEventListener() {},
      removeEventListener() {},
      visualViewport: null
    }
  }, async () => {
    const card = new OrbitMenuCard();
    const items = Array.from({length: 8}, (_, index) => ({
      id: String(index),
      name: index === 0 ? 'First line\nSecond line' : `Menu item ${index}`,
      value: String(index)
    }));
    card.setConfig({mode: 'menu', main_button_style: 'theme', item_button_style: 'theme', main_theme_button_width: 210, main_theme_button_height: 100, item_theme_button_width: 200, item_theme_button_height: 105, item_label_font_size: 32, items});
    card.trigger.getBoundingClientRect = () => ({x: 831, y: 486, width: 210, height: 100});
    const overlay = new OrbitOverlay();
    overlay.drawDecoration = () => {};
    overlay.open(card);

    assert.equal(overlay.dialog.style.getPropertyValue('--item-label-font-size'), '32px');
    assert.equal(overlay.dialog.style.getPropertyValue('--item-theme-button-width'), '200px');
    assert.equal(overlay.dialog.style.getPropertyValue('--item-theme-button-height'), '105px');
    assert.equal(overlay.dialog.style.getPropertyValue('--ha-card-background'), 'rgb(250, 250, 250)');
    assert.equal(overlay.dialog.style.getPropertyValue('--ha-card-border-radius'), '14px');
    assert.equal(overlay.dialog.style.getPropertyValue('--ha-card-box-shadow'), '0 2px 6px #0003');
    assert.equal(overlay.dialog.style.getPropertyValue('--icon-color'), 'rgb(40, 60, 80)');
    assert.ok(overlay.buttons.every(button => button.classList.contains('theme-button')));
    assert.deepEqual([overlay.buttons[0].offsetWidth, overlay.buttons[0].offsetHeight], [200, 105]);
    assert.equal(overlay.buttons[0].querySelector('.label').scrollHeight, 42);
    assert.deepEqual(overlay.origin, {x: 936, y: 536});
    assert.equal(overlay.anchor.style.left, '936px');
    assert.equal(overlay.anchor.style.top, '536px');
    assert.match(overlay.shadowRoot.children[0].textContent, /\.item\.theme-button\{[^}]*flex-direction:column/);
    assert.match(overlay.shadowRoot.children[0].textContent, /\.item\.theme-button \.label\{[^}]*var\(--item-label-font-size,var\(--card-primary-font-size,17px\)\)/);
    assert.match(overlay.shadowRoot.children[0].textContent, /\.item\.theme-button \.label\{[^}]*overflow-wrap:anywhere/);
    assert.deepEqual(overlay.geometry, radialLayout({
      x: 936,
      y: 536,
      width: 1920,
      height: 1080,
      count: 8,
      radius: 160,
      itemSize: 60,
      buttonSize: 72,
      buttonBounds: {width: 210, height: 100},
      itemBounds: overlay.buttons.map(button => ({width: button.offsetWidth, height: button.offsetHeight})),
      mainButtonStyle: 'theme',
      itemButtonStyle: 'theme',
      labels: true,
      labelHeights: overlay.buttons.map(button => button.querySelector('.label')?.scrollHeight || 0),
      layout: 'auto',
      language: 'en'
    }));
  });
});

test('overlay remeasures the card and trigger when ResizeObserver reports layout changes', async () => {
  const observers = [];
  class FakeResizeObserver {
    constructor(callback) { this.callback = callback; this.targets = []; observers.push(this); }
    observe(target) { this.targets.push(target); }
    disconnect() { this.disconnected = true; }
  }
  await withGlobals({
    document: {createElement: tagName => new FakeElement(tagName)},
    requestAnimationFrame() {},
    ResizeObserver: FakeResizeObserver,
    window: {
      innerWidth: 1000,
      innerHeight: 800,
      devicePixelRatio: 1,
      addEventListener() {},
      removeEventListener() {},
      visualViewport: null
    }
  }, async () => {
    const card = new OrbitMenuCard();
    card.setConfig({mode: 'menu', items: [{name: 'Item', value: 'item'}]});
    card.trigger.getBoundingClientRect = () => ({x: 100, y: 100, width: 72, height: 72});
    const overlay = new OrbitOverlay();
    overlay.drawDecoration = () => {};
    overlay.open(card);

    assert.deepEqual(observers[0].targets, [card, card.trigger]);
    let positions = 0;
    const position = overlay.position.bind(overlay);
    overlay.position = () => { positions++; position(); };
    observers[0].callback();
    assert.equal(positions, 1);
    await overlay.close(true);
    assert.equal(observers[0].disconnected, true);
  });
});

test('theme connector canvas converts rendered viewport bounds to CSS pixels at device scale', async () => {
  const arcs = [], transforms = [], fills = [], composites = [];
  let composite = 'source-over';
  const context = {
    setTransform: (...values) => transforms.push(values),
    clearRect() {},
    beginPath() {},
    arc: (...values) => arcs.push(values),
    moveTo() {},
    lineTo() {},
    quadraticCurveTo() {},
    closePath() {},
    stroke() {},
    fill() { fills.push(composite); }
  };
  Object.defineProperty(context, 'globalCompositeOperation', {get: () => composite, set: value => {composite = value; composites.push(value);}});
  await withGlobals({
    document: {
      createElement(tagName) {
        const element = new FakeElement(tagName);
        if (tagName === 'canvas') {
          element.getContext = () => context;
          element.getBoundingClientRect = () => ({x: 20, y: 30, left: 20, top: 30, width: 800, height: 600});
        }
        return element;
      }
    },
    getComputedStyle: () => ({borderTopLeftRadius: '10px', getPropertyValue: () => ''}),
    window: {innerWidth: 800, innerHeight: 600, devicePixelRatio: 2}
  }, () => {
    const overlay = new OrbitOverlay();
    overlay.owner = {config: {button_size: 72, item_size: 60, show_labels: true, item_button_style: 'theme'}};
    overlay.dialog = new FakeElement('dialog');
    overlay.geometry = {anchor: {x: 136, y: 136}, radius: 200, kind: 'arc', points: [{x: 400, y: 136, angle: 0}]};
    overlay.anchor = new FakeElement('button');
    overlay.anchor._rect = {x: 100, y: 100, left: 100, top: 100, width: 72, height: 72};
    const button = new FakeElement('button');
    button.classList.add('theme-button');
    button._rect = {x: 310, y: 96, left: 310, top: 96, width: 180, height: 80};
    overlay.buttons = [button];
    overlay.drawDecoration();

    assert.deepEqual(transforms[0], [2, 0, 0, 2, 0, 0]);
    assert.deepEqual([overlay.dialog.children[0].width, overlay.dialog.children[0].height], [1600, 1200]);
    const connectorDots = arcs.filter(([, , radius]) => radius === 1.7);
    assert.ok(connectorDots.length > 0);
    const lastDot = connectorDots.at(-1);
    assert.ok(lastDot[0] + lastDot[2] <= 310 - 20 + 1e-8);
    assert.ok(Math.abs(lastDot[1] - (136 - 30)) < 1e-8);
    assert.equal(fills.at(-1), 'destination-out');
    assert.deepEqual(composites, ['destination-out', 'source-over']);
    assert.match(source, /\.theme-button\{[^}]*background:var\(--ha-card-background,var\(--card-background-color,transparent\)\)/);
    assert.match(source, /\.orbit\{[^}]*opacity:\.9/);

    const orbit = new OrbitOverlay();
    orbit.owner = {config: {button_size: 72, item_size: 60, show_labels: true, item_button_style: 'orbit'}};
    orbit.dialog = new FakeElement('dialog');
    orbit.geometry = overlay.geometry;
    orbit.anchor = overlay.anchor;
    orbit.buttons = [button];
    const beforeOrbit = composites.length;
    orbit.drawDecoration();
    assert.equal(composites.length, beforeOrbit);
  });
});

test('theme connector canvas redraws throughout active opening and closing flights', async () => {
  const frames = [];
  await withGlobals({
    requestAnimationFrame(callback) { frames.push(callback); return frames.length; }
  }, () => {
    const overlay = new OrbitOverlay();
    let redraws = 0;
    overlay.drawDecoration = () => { redraws++; };
    const animation = {playState: 'running'};
    overlay.trackDecoration([animation]);
    frames.shift()();
    animation.playState = 'finished';
    frames.shift()();
    assert.equal(redraws, 2);
    assert.equal(frames.length, 0);
  });
});

test('PIN is not a frontend credential, is sent only to HA, and is omitted from events', async () => {
  const config = normalizeConfig({mode: 'pin', entity: 'alarm_control_panel.test'});
  assert.equal(Object.hasOwn(config.pin, 'code'), false);
  assert.equal(Object.hasOwn(OrbitMenuCard.getStubConfig(), 'pin'), false);

  const calls = [], events = [], feedback = [];
  const overlay = {
    code: '0427',
    dialog: {querySelector: () => null},
    unlockSound() {},
    busy() {},
    pinResult: async (...args) => feedback.push(args),
    isConnected: true
  };
  const card = {
    pending: false,
    config: {pin: {length: 4}, entity: 'alarm_control_panel.test'},
    _hass: {
      states: {'alarm_control_panel.test': {state: 'disarmed'}},
      callService: async (...args) => calls.push(args)
    },
    dispatchEvent: event => events.push(event),
    update() {}
  };
  await OrbitMenuCard.prototype.submitPin.call(card, overlay);

  assert.equal(overlay.code, '');
  assert.deepEqual(calls, [[
    'alarm_control_panel', 'alarm_disarm',
    {entity_id: 'alarm_control_panel.test', code: '0427'}
  ]]);
  assert.deepEqual(events, []);
  assert.deepEqual(feedback, [[true, 'alarmDisarmed']]);
});

test('cancelling the PIN keypad clears its transient buffer', async () => {
  await withGlobals({
    document: {createElement: tagName => new FakeElement(tagName)},
    requestAnimationFrame() {},
    window: {
      innerWidth: 1920,
      innerHeight: 1080,
      devicePixelRatio: 1,
      addEventListener() {},
      removeEventListener() {},
      visualViewport: null
    }
  }, async () => {
    const card = {
      config: normalizeConfig({mode: 'pin', entity: 'alarm_control_panel.test'}),
      pending: true,
      isConnected: false,
      update() {},
      currentValue() { return null; },
      trigger: Object.assign(new FakeElement('button'), {
        getBoundingClientRect: () => ({x: 900, y: 500, width: 72, height: 72})
      })
    };
    const overlay = new OrbitOverlay();
    overlay.play = () => Promise.resolve();
    card.overlay = overlay;
    overlay.open(card);
    overlay.code = '7319';
    let prevented = false;
    overlay.dialog.listeners.get('cancel')({preventDefault() { prevented = true; }});
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(prevented, true);
    assert.equal(overlay.code, '');
    assert.equal(card.pending, false);
    assert.equal(card.overlay, null);
  });
});

test('localization detection and fallback retain supported behavior', () => {
  for (const language of ['de', 'de-DE', 'de-AT', 'de-CH']) {
    assert.equal(detectLanguage({locale: {language}}), 'de');
  }
  assert.equal(translate('de', 'editor.fieldMode'), 'Verhalten');
  assert.equal(translate('fr', 'editor.fieldMode'), 'Behavior');
  const original = TRANSLATIONS.de.editor.fieldMode;
  delete TRANSLATIONS.de.editor.fieldMode;
  try { assert.equal(translate('de', 'editor.fieldMode'), 'Behavior'); }
  finally { TRANSLATIONS.de.editor.fieldMode = original; }
});
