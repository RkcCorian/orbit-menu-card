// Orbit Menu Card — standalone HACS frontend resource, MIT.
export const VERSION = '0.1.8';
export const TRANSLATIONS = {
  en: {
    cardDescription: 'Anchored radial select and action menu',
    valueRange: 'Value must be between {min} and {max}',
    modeInvalid: 'mode: select, menu, menu-open or pin',
    layoutInvalid: 'layout: auto, circle, fan or arc',
    pinRequiresEntity: 'PIN requires an alarm_control_panel entity',
    pinDelete: 'Delete',
    pinDisarm: 'Disarm alarm',
    positionInvalid: 'Invalid menu position',
    pinLengthInteger: 'PIN length must be an integer',
    mainLabelPositionInvalid: 'main_label_position must be right or bottom',
    mainButtonStyleInvalid: 'main_button_style must be orbit or theme',
    itemButtonStyleInvalid: 'item_button_style must be orbit or theme',
    itemCount: 'Provide 1–12 items',
    selectEntityInvalid: 'Select entity must be input_select.* or select.*',
    itemIdsUnique: 'Item ids must be unique',
    selectValuesUnique: 'Select values must be unique',
    openAnimationInvalid: 'Invalid opening animation',
    closeAnimationInvalid: 'Invalid closing animation',
    defaultMenuName: 'Menu',
    defaultItemName: 'Item {number}',
    noSpace: 'Not enough space. Reduce button sizes or the number of items.',
    addressMissing: 'No address was provided',
    localPathInvalid: 'Navigation requires a local path beginning with /',
    httpOnly: 'Only HTTP/HTTPS links are allowed',
    closeMenu: 'Close menu',
    pinInput: 'PIN, {length} digits',
    pinProgress: 'PIN: {entered} of {length} digits entered',
    pinLengthPrompt: 'Enter {length} digits',
    alarmUnavailable: 'Alarm is unavailable',
    alarmDisarmed: 'Alarm disarmed',
    checkingCode: 'Checking code…',
    disarmUnconfirmed: 'Disarm was not confirmed. Check the code and alarm state.',
    disarmFailed: 'Could not disarm. Check the code and alarm state.',
    selectUnavailable: 'The selector is currently unavailable',
    optionMissing: 'Value is not among the entity options',
    actionFailed: 'Could not perform the action',
    confirmation: 'Perform this action?',
    entityNotFound: 'Entity not found',
    haDisconnected: 'Home Assistant is not connected',
    entityUnavailable: 'Entity is unavailable',
    serviceFormat: 'Specify domain.service',
    actionUnsupported: 'Unsupported action: {action}',
    editor: {
      sectionGeneral: 'General',
      sectionMainButton: 'Main button',
      sectionMenuButtons: 'Menu buttons',
      sectionMenuItems: 'Menu items',
      sectionLayoutPosition: 'Layout & position',
      sectionAnimations: 'Animations',
      sectionBackgroundEffects: 'Background & effects',
      sectionPinAlarm: 'PIN & alarm',
      expandSection: 'Expand {section}',
      collapseSection: 'Collapse {section}',
      fieldCardName: 'Card name',
      fieldMainIcon: 'Main icon',
      fieldOperatingMode: 'Operating mode',
      fieldMainEntity: 'Main entity',
      fieldAlarmEntity: 'Alarm entity',
      fieldSelected: 'Initial selection',
      selectedHint: 'Initial value for local select mode when no entity is configured.',
      sectionSettings: 'Menu settings',
      sectionPin: 'PIN options',
      sectionItems: 'Items and actions',
      fieldName: 'Main button name',
      fieldMainLabelFontSize: 'Main label font size (px)',
      fieldItemLabelFontSize: 'Menu item label font size (px)',
      fieldMainLabelPosition: 'Main label position',
      fieldMainButtonStyle: 'Main button style',
      fieldItemButtonStyle: 'Menu button style',
      fieldMainThemeButtonWidth: 'Main button width (px)',
      fieldMainThemeButtonHeight: 'Main button height (px)',
      fieldItemThemeButtonWidth: 'Menu button width (px)',
      fieldItemThemeButtonHeight: 'Menu button height (px)',
      mainButtonStyleHint: 'Theme style places the label inside the button.',
      itemButtonStyleHint: 'Theme style places each item label inside its button.',
      buttonStyle: {orbit: 'Orbit', theme: 'Theme Button'},
      mainLabelPosition: {right: 'Right of the icon', bottom: 'Below the icon'},
      fieldIcon: 'Main button icon',
      fieldMode: 'Behavior',
      fieldLayout: 'Layout',
      fieldEntity: 'Selector / alarm entity',
      fieldPosition: 'Menu position',
      fieldX: 'Position X (% of screen)',
      fieldY: 'Position Y (% of screen)',
      fieldPinLength: 'PIN length (4–8)',
      fieldPinLocked: 'Icon: alarm armed',
      fieldPinUnlocked: 'Icon: alarm disarmed',
      fieldPinUnavailable: 'Icon: unavailable',
      fieldRadius: 'Radius (px)',
      fieldButtonSize: 'Main button size (px)',
      fieldItemSize: 'Item size (px)',
      fieldOpacity: 'Backdrop dim (0–1)',
      fieldBlur: 'Backdrop blur (px)',
      fieldOpenAnimation: 'Opening animation',
      fieldCloseAnimation: 'Closing animation',
      fieldDuration: 'Animation duration (ms)',
      fieldStagger: 'Delay between items (ms)',
      fieldAutoSubmit: 'Automatically submit a full PIN',
      fieldSound: 'PIN result sound',
      fieldLabels: 'Show item labels',
      fieldItems: 'Items and actions (JSON)',
      fieldItemsHint: 'Keep item names and action values in your preferred language. Use select for a local choice or input_select/select; menu closes after an action; menu-open stays open.',
      invalidJson: 'Invalid JSON. Check the items and actions syntax.',
      autoSubmitHint: 'Submit as soon as the configured number of digits is entered.',
      soundHint: 'Play a short sound after PIN feedback.',
      labelsHint: 'Show each menu item name with its icon.',
      nameHint: 'This is the card’s main button label.',
      mode: {select: 'Select', menu: 'Menu and close', 'menu-open': 'Menu stays open', pin: 'Alarm PIN'},
      layout: {auto: 'Automatic', circle: 'Circle', fan: 'Fan', arc: 'Arc'},
      position: {trigger: 'At trigger', center: 'Center', custom: 'Coordinates', 'top-left': 'Top left', 'top-right': 'Top right', 'bottom-left': 'Bottom left', 'bottom-right': 'Bottom right'},
      animation: {burst: 'Together', clockwise: 'Clockwise', counterclockwise: 'Counterclockwise', 'spiral-clockwise': 'Clockwise spiral', 'spiral-counterclockwise': 'Counterclockwise spiral', reverse: 'Reverse opening'}
    }
  },
  de: {
    cardDescription: 'Verankertes radiales Auswahl- und Aktionsmenü',
    valueRange: 'Der Wert muss zwischen {min} und {max} liegen',
    modeInvalid: 'mode: select, menu, menu-open oder pin',
    layoutInvalid: 'layout: auto, circle, fan oder arc',
    pinRequiresEntity: 'PIN erfordert eine alarm_control_panel-Entität',
    pinDelete: 'Löschen',
    pinDisarm: 'Alarm unscharf schalten',
    positionInvalid: 'Ungültige Menüposition',
    pinLengthInteger: 'Die PIN-Länge muss eine ganze Zahl sein',
    mainLabelPositionInvalid: 'main_label_position muss right oder bottom sein',
    mainButtonStyleInvalid: 'main_button_style muss orbit oder theme sein',
    itemButtonStyleInvalid: 'item_button_style muss orbit oder theme sein',
    itemCount: 'Gib 1–12 Menüpunkte an',
    selectEntityInvalid: 'Die Entität muss input_select.* oder select.* sein',
    itemIdsUnique: 'Die IDs der Menüpunkte müssen eindeutig sein',
    selectValuesUnique: 'Die Auswahlwerte müssen eindeutig sein',
    openAnimationInvalid: 'Ungültige Öffnungsanimation',
    closeAnimationInvalid: 'Ungültige Schließanimation',
    defaultMenuName: 'Menü',
    defaultItemName: 'Menüpunkt {number}',
    noSpace: 'Nicht genug Platz. Verkleinere die Schaltflächen oder reduziere die Anzahl der Menüpunkte.',
    addressMissing: 'Keine Adresse angegeben',
    localPathInvalid: 'Die Navigation benötigt einen lokalen Pfad, der mit / beginnt',
    httpOnly: 'Nur HTTP-/HTTPS-Links sind erlaubt',
    closeMenu: 'Menü schließen',
    pinInput: 'PIN, {length} Ziffern',
    pinProgress: 'PIN: {entered} von {length} Ziffern eingegeben',
    pinLengthPrompt: 'Gib {length} Ziffern ein',
    alarmUnavailable: 'Die Alarmanlage ist nicht verfügbar',
    alarmDisarmed: 'Alarmanlage unscharf',
    checkingCode: 'Code wird geprüft …',
    disarmUnconfirmed: 'Das Unscharfschalten wurde nicht bestätigt. Prüfe den Code und den Alarmstatus.',
    disarmFailed: 'Unscharfschalten fehlgeschlagen. Prüfe den Code und den Alarmstatus.',
    selectUnavailable: 'Der Selektor ist derzeit nicht verfügbar',
    optionMissing: 'Der Wert ist nicht in den Optionen der Entität enthalten',
    actionFailed: 'Die Aktion konnte nicht ausgeführt werden',
    confirmation: 'Aktion ausführen?',
    entityNotFound: 'Entität nicht gefunden',
    haDisconnected: 'Home Assistant ist nicht verbunden',
    entityUnavailable: 'Entität ist nicht verfügbar',
    serviceFormat: 'Gib domain.service an',
    actionUnsupported: 'Nicht unterstützte Aktion: {action}',
    editor: {
      sectionGeneral: 'Allgemein',
      sectionMainButton: 'Hauptschaltfläche',
      sectionMenuButtons: 'Menüschaltflächen',
      sectionMenuItems: 'Menüpunkte',
      sectionLayoutPosition: 'Anordnung & Position',
      sectionAnimations: 'Animationen',
      sectionBackgroundEffects: 'Hintergrund & Effekte',
      sectionPinAlarm: 'PIN & Alarm',
      expandSection: 'Abschnitt {section} ausklappen',
      collapseSection: 'Abschnitt {section} einklappen',
      fieldCardName: 'Kartenname',
      fieldMainIcon: 'Hauptsymbol',
      fieldOperatingMode: 'Betriebsmodus',
      fieldMainEntity: 'Selektor-Entität',
      fieldAlarmEntity: 'Alarm-Entität',
      fieldSelected: 'Anfangsauswahl',
      selectedHint: 'Anfangswert im lokalen Auswahlmodus ohne konfigurierte Entität.',
      sectionSettings: 'Menüeinstellungen',
      sectionPin: 'PIN-Optionen',
      sectionItems: 'Menüpunkte und Aktionen',
      fieldName: 'Name der Hauptschaltfläche',
      fieldMainLabelFontSize: 'Schriftgröße Hauptbeschriftung (px)',
      fieldItemLabelFontSize: 'Schriftgröße Menübeschriftungen (px)',
      fieldMainLabelPosition: 'Position der Hauptbeschriftung',
      fieldMainButtonStyle: 'Stil des Hauptbuttons',
      fieldItemButtonStyle: 'Stil der Menübuttons',
      fieldMainThemeButtonWidth: 'Breite Hauptbutton (px)',
      fieldMainThemeButtonHeight: 'Höhe Hauptbutton (px)',
      fieldItemThemeButtonWidth: 'Breite Menübuttons (px)',
      fieldItemThemeButtonHeight: 'Höhe Menübuttons (px)',
      mainButtonStyleHint: 'Im Theme-Stil befindet sich die Beschriftung innerhalb der Schaltfläche.',
      itemButtonStyleHint: 'Im Theme-Stil befindet sich die Beschriftung innerhalb der Schaltfläche.',
      buttonStyle: {orbit: 'Orbit', theme: 'Theme Button'},
      mainLabelPosition: {right: 'Rechts neben dem Icon', bottom: 'Unterhalb des Icons'},
      fieldIcon: 'Symbol der Hauptschaltfläche',
      fieldMode: 'Verhalten',
      fieldLayout: 'Anordnung',
      fieldEntity: 'Selektor-/Alarm-Entität',
      fieldPosition: 'Menüposition',
      fieldX: 'Position X (% des Bildschirms)',
      fieldY: 'Position Y (% des Bildschirms)',
      fieldPinLength: 'PIN-Länge (4–8)',
      fieldPinLocked: 'Symbol: Alarm scharf',
      fieldPinUnlocked: 'Symbol: Alarm unscharf',
      fieldPinUnavailable: 'Symbol: nicht verfügbar',
      fieldRadius: 'Radius (px)',
      fieldButtonSize: 'Größe der Hauptschaltfläche (px)',
      fieldItemSize: 'Größe der Menüpunkte (px)',
      fieldOpacity: 'Hintergrundabdunklung (0–1)',
      fieldBlur: 'Hintergrundunschärfe (px)',
      fieldOpenAnimation: 'Öffnungsanimation',
      fieldCloseAnimation: 'Schließanimation',
      fieldDuration: 'Animationsdauer (ms)',
      fieldStagger: 'Verzögerung zwischen Menüpunkten (ms)',
      fieldAutoSubmit: 'Vollständige PIN automatisch senden',
      fieldSound: 'Signalton für PIN-Ergebnis',
      fieldLabels: 'Beschriftungen der Menüpunkte anzeigen',
      fieldItems: 'Menüpunkte und Aktionen (JSON)',
      fieldItemsHint: 'Namen und Aktionswerte bleiben unverändert. „select“ wählt lokal oder über input_select/select; „menu“ schließt nach der Aktion, „menu-open“ bleibt geöffnet.',
      invalidJson: 'Ungültiges JSON. Prüfe die Syntax der Menüpunkte und Aktionen.',
      autoSubmitHint: 'Senden, sobald die konfigurierte Anzahl an Ziffern eingegeben wurde.',
      soundHint: 'Kurzer Signalton nach der PIN-Rückmeldung.',
      labelsHint: 'Den Namen jedes Menüpunktes zusammen mit dem Symbol anzeigen.',
      nameHint: 'Dieser Name wird unter der Hauptschaltfläche angezeigt.',
      mode: {select: 'Auswahl', menu: 'Menü mit Schließen', 'menu-open': 'Menü bleibt geöffnet', pin: 'Alarm-PIN'},
      layout: {auto: 'Automatisch', circle: 'Kreis', fan: 'Fächer', arc: 'Bogen'},
      position: {trigger: 'An der Schaltfläche', center: 'Mitte', custom: 'Koordinaten', 'top-left': 'Oben links', 'top-right': 'Oben rechts', 'bottom-left': 'Unten links', 'bottom-right': 'Unten rechts'},
      animation: {burst: 'Gleichzeitig', clockwise: 'Im Uhrzeigersinn', counterclockwise: 'Gegen den Uhrzeigersinn', 'spiral-clockwise': 'Spirale im Uhrzeigersinn', 'spiral-counterclockwise': 'Spirale gegen den Uhrzeigersinn', reverse: 'Umgekehrt zur Öffnung'}
    }
  }
};

export function detectLanguage(hass) {
  const language = hass?.locale?.language || hass?.language || '';
  return /^de(?:-|$)/i.test(language) ? 'de' : 'en';
}

export function translate(language, key, values = {}) {
  const parts = key.split('.');
  const lookup = (dictionary) => parts.reduce((value, part) => value?.[part], dictionary);
  const selected = /^de(?:-|$)/i.test(language) ? 'de' : 'en';
  const template = lookup(TRANSLATIONS[selected]) ?? lookup(TRANSLATIONS.en) ?? key;
  return typeof template === 'string' ? template.replace(/\{(\w+)\}/g, (_, name) => String(values[name] ?? `{${name}}`)) : key;
}
const number = (v, fallback, min, max, language = 'en') => {
  const n = v === undefined ? fallback : Number(v);
  if (!Number.isFinite(n) || n < min || n > max) throw new Error(translate(language, 'valueRange', {min, max}));
  return n;
};
export function normalizeConfig(raw, language = 'en') {
  const mode = raw.mode || 'menu';
  const layout = raw.layout || 'auto';
  const mainLabelPosition = raw.main_label_position || 'right';
  const mainButtonStyle = raw.main_button_style || 'orbit';
  const itemButtonStyle = raw.item_button_style || 'orbit';
  if (!['select', 'menu', 'menu-open', 'pin'].includes(mode)) throw new Error(translate(language, 'modeInvalid'));
  if (!['auto', 'circle', 'fan', 'arc'].includes(layout)) throw new Error(translate(language, 'layoutInvalid'));
  if (!['right', 'bottom'].includes(mainLabelPosition)) throw new Error(translate(language, 'mainLabelPositionInvalid'));
  if (!['orbit', 'theme'].includes(mainButtonStyle)) throw new Error(translate(language, 'mainButtonStyleInvalid'));
  if (!['orbit', 'theme'].includes(itemButtonStyle)) throw new Error(translate(language, 'itemButtonStyleInvalid'));
  if(mode==='pin'){if(!/^alarm_control_panel\.[a-z0-9_]+$/.test(raw.entity||''))throw new Error(translate(language, 'pinRequiresEntity'));raw={...raw,items:[...Array.from({length:10},(_,i)=>({id:String(i),value:String(i),name:String(i),icon:'mdi:numeric-'+i})),{id:'erase',name:translate(language,'pinDelete'),icon:'mdi:backspace-outline'},{id:'submit',name:translate(language,'pinDisarm'),icon:'mdi:shield-check-outline'}],show_labels:false};}
  const position=raw.menu_position?.preset||(mode==='pin'?'center':'trigger');if(!['trigger','center','top-left','top-right','bottom-left','bottom-right','custom'].includes(position))throw new Error(translate(language, 'positionInvalid'));
  const pinLength=number(raw.pin?.length,4,4,8,language);if(!Number.isInteger(pinLength))throw new Error(translate(language, 'pinLengthInteger'));
  if (!Array.isArray(raw.items) || raw.items.length < 1 || raw.items.length > 12) throw new Error(translate(language, 'itemCount'));
  if (raw.entity && mode === 'select' && !/^(input_select|select)\./.test(raw.entity)) throw new Error(translate(language, 'selectEntityInvalid'));
  const items = raw.items.map((item, i) => ({...item, id:String(item.id ?? item.value ?? i), value:String(item.value ?? item.name ?? i), name:String(item.name ?? item.value ?? translate(language,'defaultItemName',{number:i+1})), icon:item.icon || 'mdi:circle-outline'}));
  if (new Set(items.map(i => i.id)).size !== items.length) throw new Error(translate(language, 'itemIdsUnique'));
  if (mode === 'select' && new Set(items.map(i => i.value)).size !== items.length) throw new Error(translate(language, 'selectValuesUnique'));
  const flights=['burst','clockwise','counterclockwise','spiral-clockwise','spiral-counterclockwise'];
  if(raw.animation?.open&&!flights.includes(raw.animation.open))throw new Error(translate(language, 'openAnimationInvalid'));
  if(raw.animation?.close&&!['reverse',...flights].includes(raw.animation.close))throw new Error(translate(language, 'closeAnimationInvalid'));
  return {...raw, mode, layout, main_label_position:mainLabelPosition, main_button_style:mainButtonStyle, item_button_style:itemButtonStyle, items, name:raw.name || translate(language, 'defaultMenuName'), icon:raw.icon || 'mdi:dots-grid',
    radius:number(raw.radius,mode==='pin'?260:160,90,480,language), button_size:number(raw.button_size,72,40,120,language), item_size:number(raw.item_size,60,40,100,language),
    main_theme_button_width:number(raw.main_theme_button_width,180,80,480,language),main_theme_button_height:number(raw.main_theme_button_height,90,40,320,language),
    item_theme_button_width:number(raw.item_theme_button_width,180,80,480,language),item_theme_button_height:number(raw.item_theme_button_height,90,40,320,language),
    main_label_font_size:number(raw.main_label_font_size,18,8,40,language),item_label_font_size:number(raw.item_label_font_size,17,8,40,language),
    show_labels:raw.show_labels !== false,
    menu_position:{preset:position,x:number(raw.menu_position?.x,50,0,100,language),y:number(raw.menu_position?.y,50,0,100,language)},pin:{length:pinLength,auto_submit:raw.pin?.auto_submit!==false,sound:raw.pin?.sound!==false,icons:{locked:raw.pin?.icons?.locked||'mdi:shield-lock-outline',unlocked:raw.pin?.icons?.unlocked||'mdi:shield-off-outline',unavailable:raw.pin?.icons?.unavailable||'mdi:shield-alert-outline'}},
    backdrop:{opacity:number(raw.backdrop?.opacity,.45,0,1,language),blur:number(raw.backdrop?.blur,8,0,24,language)},
    animation:{open:raw.animation?.open||'clockwise',close:raw.animation?.close||'reverse',duration:number(raw.animation?.duration,260,0,1000,language),stagger:number(raw.animation?.stagger,24,0,120,language)}};
}

export function menuAnchor(position,trigger,width,height){
  const preset=position.preset;if(preset==='trigger')return trigger;
  const x=preset==='custom'?position.x/100:preset.includes('left')?.25:preset.includes('right')?.75:.5;
  const y=preset==='custom'?position.y/100:preset.startsWith('top')?.25:preset.startsWith('bottom')?.75:.5;
  return {x:x*width,y:y*height};
}
export function pinStateIcon(state,icons){return !state||['unknown','unavailable'].includes(state)?icons.unavailable:state==='disarmed'?icons.unlocked:icons.locked;}
export function pinEdit(value,key,length){if(key==='erase')return value.slice(0,-1);if(/^\d$/.test(key)&&value.length<length)return value+key;return value;}
// Angles in degrees with identical edge-to-edge gaps: side-by-side rectangles need more angle than stacked ones.
function equalGapAngles(start,sweep,radius,boxes,closed) {
  const at=degrees=>({x:Math.cos(degrees*Math.PI/180)*radius,y:Math.sin(degrees*Math.PI/180)*radius});
  const gapBetween=(p,a,q,b)=>Math.hypot(Math.max(0,Math.abs(p.x-q.x)-(a.width+b.width)/2),Math.max(0,Math.abs(p.y-q.y)-(a.height+b.height)/2));
  const place=gap=>{
    const angles=[start];
    for(let i=0;i<(closed?boxes.length:boxes.length-1);i++){
      const from=angles[i],previous=at(from),next=boxes[(i+1)%boxes.length];
      let low=0,high=180;
      if(gapBetween(previous,boxes[i],at(from+high),next)<gap)return null;
      for(let step=0;step<24;step++){const middle=(low+high)/2;if(gapBetween(previous,boxes[i],at(from+middle),next)<gap)low=middle;else high=middle;}
      if(from+high-start>sweep+1e-3)return null;
      angles.push(from+high);
    }
    return angles;
  };
  let low=6,high=2*radius,best=place(low);
  if(!best)return null;
  for(let step=0;step<24;step++){const middle=(low+high)/2,angles=place(middle);if(angles){low=middle;best=angles;}else high=middle;}
  return best.slice(0,boxes.length);
}
export function radialLayout({x,y,width,height,count,radius=160,itemSize=60,buttonSize=72,buttonBounds,itemBounds=[],mainButtonStyle='orbit',itemButtonStyle='orbit',labels=true,labelHeights=[],layout='auto',language='en'}) {
  const margin=12, labelWidth=labels?128:itemSize, boxWidth=Math.max(itemSize,labelWidth), labelHeight=labels?Math.max(0,...labelHeights):0, boxHeight=itemSize+(labels?Math.max(36,8+labelHeight):0);
  const rectangular=mainButtonStyle==='theme'||itemButtonStyle==='theme';
  const mainBox=mainButtonStyle==='theme'&&buttonBounds?buttonBounds:{width:buttonSize,height:buttonSize};
  const boxes=Array.from({length:count},(_,i)=>itemButtonStyle==='theme'&&itemBounds[i]?itemBounds[i]:{width:boxWidth,height:boxHeight});
  const toward=Math.atan2(height/2-y,width/2-x)*180/Math.PI;
  const equalGap=itemButtonStyle==='theme'&&count>1;
  const kinds=layout!=='auto'?[layout]:equalGap?['circle','free']:['circle','fan','arc'];
  const fits=(p,box)=>p.x-box.width/2>=margin&&p.x+box.width/2<=width-margin&&p.y-box.height/2>=margin&&p.y+box.height/2<=height-margin
    &&(Math.abs(p.x-x)>=(mainBox.width+box.width)/2+12||Math.abs(p.y-y)>=(mainBox.height+box.height)/2+12);
  // Contiguous angle ranges at radius r where a button stays on screen and clear of the trigger, widest first.
  const freeSectors=r=>{
    const largest={width:Math.max(...boxes.map(box=>box.width)),height:Math.max(...boxes.map(box=>box.height))};
    const open=Array.from({length:720},(_,i)=>fits({x:x+Math.cos(i*Math.PI/360)*r,y:y+Math.sin(i*Math.PI/360)*r},largest));
    const blocked=open.indexOf(false),sectors=[];
    if(blocked<0)return sectors;
    for(let i=1,first=null;i<=720;i++){
      if(open[(blocked+i)%720]){first??=i;continue;}
      if(first!==null)sectors.push({start:((blocked+first)/2+180)%360-180,sweep:(i-1-first)/2});
      first=null;
    }
    return sectors.sort((a,b)=>b.sweep-a.sweep);
  };
  const usable=(points)=>rectangular
    ?points.every((p,i)=>fits(p,boxes[i]))
      &&points.every((p,i)=>points.slice(i+1).every((q,j)=>Math.abs(p.x-q.x)>=(boxes[i].width+boxes[i+j+1].width)/2+6||Math.abs(p.y-q.y)>=(boxes[i].height+boxes[i+j+1].height)/2+6))
    :points.every(p=>p.x-boxWidth/2>=margin&&p.x+boxWidth/2<=width-margin&&p.y-itemSize/2>=margin&&p.y+boxHeight-itemSize/2<=height-margin)&&points.every((p,i)=>points.slice(i+1).every(q=>Math.abs(p.x-q.x)>=boxWidth+6||Math.abs(p.y-q.y)>=boxHeight+6))&&points.every(p=>Math.hypot(p.x-x,p.y-y)>=(buttonSize+itemSize)/2+12);
  for (const kind of kinds) {
    for(const span of (kind==='circle'?[360]:kind==='fan'?[180,160]:kind==='arc'?[90,80,70,60]:[0])) {
    for(let r=radius;r<=Math.max(width,height);r+=12) {
      // Rotate inward without moving the actual trigger anchor.
      const orientations=kind==='circle'?[-90]:Array.from({length:73},(_,i)=>toward+(i===0?0:Math.ceil(i/2)*5*(i%2?1:-1)));
      const sectors=kind==='free'?freeSectors(r):orientations.map(center=>({start:kind==='circle'||count===1?center:center-span/2,sweep:span}));
      for(const {start,sweep} of sectors) {
        const pointAt=degrees=>{const angle=degrees*Math.PI/180;return {x:x+Math.cos(angle)*r,y:y+Math.sin(angle)*r,angle:degrees};};
        let angles;
        if(equalGap){
          // Arc ends are fixed, so reject them before the costlier gap search.
          if(kind!=='circle'&&!(fits(pointAt(start),boxes[0])&&fits(pointAt(start+sweep),boxes[count-1])))continue;
          angles=equalGapAngles(start,sweep,r,boxes,kind==='circle');
          if(!angles)continue;
        }else angles=Array.from({length:count},(_,i)=>kind==='circle'?start+i*360/count:count===1?start:start+i*sweep/(count-1));
        const points=angles.map(pointAt);
        if(usable(points)) return {kind:kind!=='free'?kind:sweep>90?'fan':'arc',radius:r,points,anchor:{x,y}};
      }
    }
  }
  }
  throw new Error(translate(language, 'noSpace'));
}
export function safeUrl(path,external=false,language='en') {
  if(typeof path!=='string'||!path.trim()) throw new Error(translate(language, 'addressMissing'));
  if(!external) {if(!path.startsWith('/')||path.startsWith('//'))throw new Error(translate(language, 'localPathInvalid'));return path;}
  const url=new URL(path,globalThis.location?.href||'https://example.invalid');
  if(!['http:','https:'].includes(url.protocol))throw new Error(translate(language, 'httpOnly'));
  return url.href;
}
// Decoration uses exactly the same anchor, radius and angles as the buttons.
export function orbitDecoration(geometry,{button_size=72,item_size=60,show_labels=true,itemButtonStyle='orbit',itemBounds=[],itemRadii=[],itemRects=[],connectorAnchor,anchorRadius=button_size/2}={}) {
  const {anchor,radius,points,kind}=geometry;
  const at=(angle,r)=>({x:anchor.x+Math.cos(angle)*r,y:anchor.y+Math.sin(angle)*r});
  const center=connectorAnchor||anchor,spokeDots=[],connectors=[],orbitDots=[];
  const legacyOrbit=itemButtonStyle!=='theme';
  const rayBounds=(bounds,borderRadius,angle)=>{
    const halfWidth=bounds.width/2,halfHeight=bounds.height/2,r=Math.min(Math.max(0,borderRadius),halfWidth,halfHeight),dx=Math.cos(angle),dy=Math.sin(angle),hits=[];
    if(dx){const t=Math.sign(dx)*halfWidth/dx,y=t*dy;if(t>=0&&Math.abs(y)<=halfHeight-r)hits.push(t);}
    if(dy){const t=Math.sign(dy)*halfHeight/dy,x=t*dx;if(t>=0&&Math.abs(x)<=halfWidth-r)hits.push(t);}
    if(r)for(const sx of [-1,1])for(const sy of [-1,1]){
      const cx=sx*(halfWidth-r),cy=sy*(halfHeight-r),dot=dx*cx+dy*cy,disc=dot*dot-(cx*cx+cy*cy-r*r);
      if(disc<0)continue;
      const t=dot+Math.sqrt(disc),x=t*dx,y=t*dy;
      if(t>=0&&sx*x>=sx*cx-1e-8&&sy*y>=sy*cy-1e-8)hits.push(t);
    }
    return hits.length?Math.min(...hits):Math.min(halfWidth/Math.abs(dx||1),halfHeight/Math.abs(dy||1));
  };
  for(let i=0;i<points.length;i++){
    if(legacyOrbit){
      const angle=points[i].angle*Math.PI/180,start=button_size/2+12,end=radius-item_size/2-12,count=Math.max(0,Math.floor((end-start)/9)),dots=[];
      for(let j=0;j<=count&&end>=start;j++)dots.push(at(angle,count?start+j*(end-start)/count:start));
      connectors.push({start:at(angle,button_size/2),end:at(angle,radius-item_size/2),dots});spokeDots.push(...dots);continue;
    }
    const bounds=itemRects[i]||{x:points[i].x-(itemBounds[i]?.width||item_size)/2,y:points[i].y-(itemBounds[i]?.height||item_size)/2,width:itemBounds[i]?.width||item_size,height:itemBounds[i]?.height||item_size};
    const itemCenter={x:bounds.x+bounds.width/2,y:bounds.y+bounds.height/2},dx=itemCenter.x-center.x,dy=itemCenter.y-center.y,distance=Math.hypot(dx,dy);
    if(!distance){connectors.push({start:center,end:center,dots:[]});continue;}
    const ux=dx/distance,uy=dy/distance,angle=Math.atan2(dy,dx);
    const itemEdge=rayBounds(bounds,itemRadii[i]||0,angle+Math.PI),startDistance=anchorRadius+12,endDistance=distance-itemEdge-12;
    const start={x:center.x+ux*anchorRadius,y:center.y+uy*anchorRadius},end={x:itemCenter.x-ux*itemEdge,y:itemCenter.y-uy*itemEdge},dots=[];
    if(endDistance>=startDistance){
      const count=Math.max(0,Math.floor((endDistance-startDistance)/9));
      for(let j=0;j<=count;j++){const r=count?startDistance+j*(endDistance-startDistance)/count:startDistance;dots.push({x:center.x+ux*r,y:center.y+uy*r});}
    }
    connectors.push({start,end,dots});spokeDots.push(...dots);
  }
  const angles=points.map(p=>p.angle*Math.PI/180);
  for(let i=0;i<angles.length-(kind==='circle'?0:1);i++){const next=i+1<angles.length?angles[i+1]:angles[0]+2*Math.PI;orbitDots.push(at((angles[i]+next)/2,radius));}
  const labelGaps=show_labels&&itemButtonStyle!=='theme';
  return {arc:{start:kind==='circle'?0:angles[0],end:kind==='circle'?Math.PI*2:angles.at(-1)},connectors,spokeDots:labelGaps?spokeDots.filter(dot=>!points.some(p=>dot.x>=p.x-67&&dot.x<=p.x+67&&dot.y>=p.y+item_size/2+5&&dot.y<=p.y+item_size/2+53)):spokeDots,orbitDots};
}
export function resolveFlight(name,openingName='clockwise') {
  if(name==='reverse'){const flips={burst:'burst',clockwise:'counterclockwise',counterclockwise:'clockwise','spiral-clockwise':'spiral-counterclockwise','spiral-counterclockwise':'spiral-clockwise'};return flips[openingName];}
  return name;
}
export function flightFrames(point,anchor,{opening=true,spiral=false,direction=1,basePoint=point,startScale=1,startOpacity=1,angularBounds}={}) {
  const dx=point.x-anchor.x,dy=point.y-anchor.y,frames=[];
  let sweep=Math.PI*2;if(angularBounds){let base=Math.atan2(dy,dx);while(base<angularBounds.start)base+=Math.PI*2;while(base>angularBounds.end)base-=Math.PI*2;const negative=opening?direction>0:direction<0;sweep=Math.max(0,negative?base-angularBounds.start:angularBounds.end-base);}
  for(let i=0;i<=32;i++){const t=i/32,r=opening?t:1-t,angle=spiral?direction*(opening?t-1:t)*sweep:0;
    const x=anchor.x+(dx*Math.cos(angle)-dy*Math.sin(angle))*r,y=anchor.y+(dx*Math.sin(angle)+dy*Math.cos(angle))*r;
    const scale=opening?.22+.78*t:startScale*(1-.78*t);
    frames.push({transform:`translate(-50%,-50%) translate(${x-basePoint.x}px,${y-basePoint.y}px) scale(${scale})`,opacity:opening?t:startOpacity*(1-t),offset:t});}
  return frames;
}
const element=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;};
const icon=(name)=>{const node=element('ha-icon');node.setAttribute('icon',name);return node;};
const dispatch=(node,name,detail)=>node.dispatchEvent(new CustomEvent(name,{detail,bubbles:true,composed:true}));
const Base=globalThis.HTMLElement||class {};
const sharedCss=`*{box-sizing:border-box}button{font:inherit;cursor:pointer;color:#dceef5;background:#092b38;border:2px solid #48c7ef;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:var(--ha-card-box-shadow,0 2px 6px rgba(0,0,0,.35))}button:hover{background:#15485a}button:focus-visible{outline:3px solid #dceef5;outline-offset:4px}button:disabled{cursor:wait;opacity:.6}ha-icon{--mdc-icon-size:30px;color:#dceef5;pointer-events:none}button.selected{background:#48c7ef;color:#062734}button.selected ha-icon{color:#062734}`;
const themeButtonCss=`.theme-button{--theme-button-label-margin-top:8px;box-sizing:border-box;min-width:0;border:var(--ha-card-border-width,1px) solid var(--divider-color,transparent);border-radius:var(--ha-card-border-radius,12px);background:var(--ha-card-background,var(--card-background-color,transparent));box-shadow:var(--ha-card-box-shadow,none);color:var(--primary-text-color,inherit)}.theme-button:hover{background:var(--ha-card-background,var(--card-background-color,transparent))}.theme-button ha-icon{--mdc-icon-size:20px;width:20px;height:20px;color:var(--icon-color,var(--primary-text-color,currentColor))}.theme-button.selected{background:var(--ha-card-background,var(--card-background-color,transparent));color:var(--primary-text-color,inherit);outline:2px solid var(--primary-color,currentColor)}.theme-button.selected ha-icon{color:var(--icon-color,var(--primary-text-color,currentColor))}.card.main-theme .trigger{box-sizing:border-box;width:min(var(--main-theme-button-width,180px),100%);height:var(--main-theme-button-height,90px);min-height:var(--main-theme-button-height,90px);max-height:var(--main-theme-button-height,90px);min-width:0;max-width:100%;flex:0 0 auto;transform:none;padding:8px 12px;gap:0;flex-direction:column;white-space:normal}.card.main-theme .trigger ha-icon{--mdc-icon-size:20px;width:20px;height:20px}.items .item.theme-button{box-sizing:border-box;width:min(var(--item-theme-button-width,180px),calc(100vw - 24px));height:var(--item-theme-button-height,90px);min-height:var(--item-theme-button-height,90px);max-height:var(--item-theme-button-height,90px);min-width:0;max-width:calc(100vw - 24px);flex:0 0 auto;padding:8px 12px;gap:0;flex-direction:column;white-space:normal}.items .item.theme-button ha-icon{--mdc-icon-size:20px;width:20px;height:20px}.items .item.theme-button .label{margin-top:var(--theme-button-label-margin-top)}`;
const themeHoverCss=`.items .item.theme-button{transition:background-color 160ms ease}@media(hover:hover) and (pointer:fine){.items .item.theme-button:hover{background:color-mix(in srgb,var(--ha-card-background,var(--card-background-color,transparent)) 88%,var(--primary-color,#48c7ef))}}@media(prefers-reduced-motion:reduce){.items .item.theme-button{transition:none!important}}`;
const cardCss=sharedCss+themeButtonCss+themeHoverCss+`:host{display:block;min-width:0;font-family:var(--primary-font-family,Roboto,sans-serif)}:host(.main-label-bottom){width:100%;min-width:0}.card{position:relative;width:260px;max-width:100%;box-sizing:border-box;display:flex;flex-direction:column;align-items:stretch;justify-content:center;padding:12px;background:transparent;min-height:96px}ha-card.card{border:0;border-radius:0;box-shadow:none;background:transparent}.card.main-theme{width:100%;min-width:0;min-height:0;padding:0}.main-group{display:flex;align-items:center;gap:12px;width:100%;min-width:0}.label-right .main-group{flex-direction:row}.label-right .name{flex:1;text-align:left}.label-bottom{width:100%;height:auto;min-height:0;align-items:center;justify-content:center}.label-bottom .main-group{flex-direction:column;align-items:center;justify-content:center;gap:8px}.label-bottom .name{flex:none;width:100%;text-align:center}.trigger{flex:0 0 var(--size);width:var(--size);height:var(--size)}.name{min-width:0;overflow-wrap:anywhere;color:var(--primary-text-color,#dceef5);font-size:var(--main-label-font-size,18px);line-height:1.25}.main-theme .main-group{justify-content:center}.main-theme .name{display:none}.main-theme .button-name{width:100%;margin-top:var(--theme-button-label-margin-top);font-size:var(--main-label-font-size,var(--card-primary-font-size,18px));font-weight:var(--card-primary-font-weight,500);line-height:1.25;overflow-wrap:anywhere;text-align:center}.error{font-size:14px;color:#ffbd44;max-width:38ch}.hidden{visibility:hidden}`;
const overlayCss=sharedCss+themeButtonCss+themeHoverCss+`.pin-field{position:absolute;transform:translate(-50%,-50%);display:flex;gap:8px;z-index:4;padding:6px;background:#062734;border-radius:12px;outline:none}.pin-slot{display:flex;align-items:center;justify-content:center;width:40px;height:40px;border:1px solid #276079;border-radius:7px;background:#092b38;color:#dceef5;font:26px monospace}.pin-slot.active,.pin-slot.filled{border-color:#48c7ef}.pin-field:focus-visible{outline:1px solid #48c7ef;outline-offset:5px}.pin-success .item,.pin-error .item{opacity:1;border-color:var(--result);box-shadow:0 0 16px color-mix(in srgb,var(--result) 25%,transparent)}.pin-success .item ha-icon,.pin-error .item ha-icon{color:var(--result)}.pin-success .pin-slot,.pin-error .pin-slot{border-color:var(--result);color:var(--result);background:color-mix(in srgb,var(--result) 14%,#092b38)}.pin-success .pin-field,.pin-error .pin-field{outline-color:var(--result)}.pin-error .pin-field{animation:pin-shake .4s ease}.pin-success .pin-field{animation:pin-pulse .6s ease}.pin-success .status{color:#49d98a}.pin-error .status{color:#ff6675}@keyframes pin-shake{0%,100%{transform:translate(-50%,-50%)}20%,60%{transform:translate(calc(-50% - 8px),-50%)}40%,80%{transform:translate(calc(-50% + 8px),-50%)}}@keyframes pin-pulse{50%{transform:translate(-50%,-50%) scale(1.06)}}@media(prefers-reduced-motion:reduce){.pin-field{animation:none!important}}:host{position:fixed;inset:0;font-family:var(--primary-font-family,Roboto,sans-serif)}dialog{position:fixed;inset:0;margin:0;padding:0;border:0;width:100vw;height:100vh;max-width:none;max-height:none;background:transparent;color:#dceef5;overflow:hidden;touch-action:none}dialog::backdrop{background:rgba(0,0,0,var(--dim));backdrop-filter:blur(var(--blur));-webkit-backdrop-filter:blur(var(--blur))}.anchor,.item{position:absolute;transform:translate(-50%,-50%)}.anchor[hidden]{display:none}.anchor{width:var(--size);height:var(--size);z-index:3}.item{width:var(--item-size);height:var(--item-size);z-index:2;will-change:transform,opacity}.label{position:absolute;top:calc(100% + 8px);left:50%;transform:translateX(-50%);width:128px;text-align:center;color:#dceef5;font-size:var(--item-label-font-size,17px);line-height:1.25;pointer-events:none;overflow-wrap:anywhere}.item.theme-button{width:min(160px,calc(100vw - 24px));height:auto;min-height:var(--item-size);min-width:0;padding:12px;flex-direction:column;white-space:normal}.item.theme-button .label{position:static;top:auto;left:auto;transform:none;width:100%;color:var(--primary-text-color,inherit);font-size:var(--item-label-font-size,var(--card-primary-font-size,17px));font-weight:var(--card-primary-font-weight,500);line-height:1.25;pointer-events:none;overflow-wrap:anywhere}.orbit{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:.9;transition:opacity var(--duration) ease}.status{position:absolute;left:24px;bottom:24px;color:#ffbd44;background:#062734;padding:12px 18px;border-radius:12px;max-width:min(600px,90vw);font-size:16px}.enter .item{transform:translate(-50%,-50%) translate(var(--from-x),var(--from-y)) scale(.22);opacity:0}.enter .orbit,.leaving .orbit{opacity:0}@media(prefers-reduced-motion:reduce){.item,.orbit{transition:none!important}}`;
const themeLabelCss=`.card.main-theme .button-name,.items .item.theme-button .label{line-height:normal}`;
class OrbitOverlay extends Base {
  constructor(){super();this.attachShadow({mode:'open'});}
  open(owner) {
    this.owner=owner;const c=owner.config;
    this.shadowRoot.append(element('style','',overlayCss+themeLabelCss));this.dialog=element('dialog','enter');
    this.dialog.setAttribute('aria-label',c.name);this.dialog.setAttribute('aria-modal','true');
    this.dialog.style.setProperty('--dim',c.backdrop.opacity);this.dialog.style.setProperty('--blur',`${c.backdrop.blur}px`);
    this.dialog.style.setProperty('--size',`${c.button_size}px`);this.dialog.style.setProperty('--item-size',`${c.item_size}px`);if(c.item_button_style==='theme'){this.dialog.style.setProperty('--item-theme-button-width',`${c.item_theme_button_width}px`);this.dialog.style.setProperty('--item-theme-button-height',`${c.item_theme_button_height}px`);}if(owner._rawConfig?.item_label_font_size!==undefined)this.dialog.style.setProperty('--item-label-font-size',`${c.item_label_font_size}px`);this.dialog.style.setProperty('--duration',`${c.animation.duration}ms`);
    if(c.item_button_style==='theme'){
      const themeStyle=globalThis.getComputedStyle?.(owner.trigger);
      for(const property of ['--ha-card-background','--ha-card-border-radius','--ha-card-border-width','--ha-card-box-shadow','--icon-color','--card-primary-font-size','--card-primary-font-weight','--card-background-color','--primary-text-color','--divider-color','--primary-color']){
        const value=themeStyle?.getPropertyValue(property).trim();if(value)this.dialog.style.setProperty(property,value);
      }
    }
    this.group=element('div','items');if(c.mode==='select'){this.group.setAttribute('role','radiogroup');this.group.setAttribute('aria-label',c.name);}this.dialog.append(this.group);this.anchor=element('button','anchor');this.anchor.type='button';this.anchor.hidden=c.mode==='pin';this.anchor.append(icon('mdi:close'));
    this.anchor.setAttribute('aria-label',translate(owner.language,'closeMenu'));this.anchor.addEventListener('click',()=>this.close());this.dialog.append(this.anchor);
    if(c.mode==='pin'){
      this.code='';this.pinField=element('div','pin-field');this.pinField.tabIndex=0;this.pinField.setAttribute('role','group');this.pinField.setAttribute('aria-label',translate(owner.language,'pinInput',{length:c.pin.length}));
      this.pinSlots=Array.from({length:c.pin.length},()=>{const slot=element('span','pin-slot');slot.setAttribute('aria-hidden','true');this.pinField.append(slot);return slot;});this.dialog.append(this.pinField);
    }
    this.dialog.addEventListener('click',e=>{if(e.target===this.dialog)this.close();});
    this.dialog.addEventListener('cancel',e=>{e.preventDefault();this.close();});
    this.dialog.addEventListener('wheel',e=>e.preventDefault(),{passive:false});
    this.dialog.addEventListener('keydown',e=>this.onKey(e));
    this.shadowRoot.append(this.dialog);this.dialog.showModal();this.position();
    owner.trigger.classList.add('hidden');owner.trigger.setAttribute('aria-expanded','true');
    requestAnimationFrame(()=>requestAnimationFrame(()=>{if(!this.isConnected||this.closing)return;this.dialog.classList.remove('enter');this.play(true);(this.pinField||this.anchor).focus();}));
    this.resize=()=>{if(this.closing)return;try{this.position();}catch(e){this.showError(e.message);this.close();}};
    window.addEventListener('resize',this.resize);window.visualViewport?.addEventListener('resize',this.resize);
    if(globalThis.ResizeObserver){this.resizeObserver=new ResizeObserver(this.resize);this.resizeObserver.observe(owner);this.resizeObserver.observe(owner.trigger);}
  }
  position() {
    this.animations?.forEach(a=>a.cancel());this.animations=[];
    const owner=this.owner,c=owner.config,rect=owner.trigger.getBoundingClientRect();
    this.origin={x:rect.x+rect.width/2,y:rect.y+rect.height/2};const {x,y}=menuAnchor(c.menu_position,this.origin,window.innerWidth,window.innerHeight);
    const focused=this.shadowRoot.activeElement?.dataset?.item;
    this.dialog.querySelectorAll('.item,.orbit').forEach(n=>n.remove());
    this.buttons=c.items.map(item=>{
      const b=element('button','item');b.type='button';if(c.item_button_style==='theme')b.classList.add('theme-button');b.disabled=owner.pending;b.dataset.item=item.id;b.setAttribute('aria-label',item.name);b.style.left='0px';b.style.top='0px';b.append(icon(item.icon));
      if(c.mode==='select'){b.setAttribute('role','radio');b.setAttribute('aria-checked',String(owner.currentValue()===item.value));}
      if(owner.currentValue()===item.value&&c.mode==='select')b.classList.add('selected');
      if(c.show_labels)b.append(element('span','label',item.name));
      b.addEventListener('click',()=>c.mode==='pin'?this.pinKey(item.id):owner.choose(item,this));this.group.append(b);return b;
    });
    const labelHeights=this.buttons.map(button=>button.querySelector('.label')?.scrollHeight||0);
    const itemBounds=c.item_button_style==='theme'?this.buttons.map(button=>{const rect=button.getBoundingClientRect();return {width:button.offsetWidth||rect.width,height:button.offsetHeight||rect.height};}):[];
    const buttonBounds=c.main_button_style==='theme'&&c.mode!=='pin'?{width:rect.width,height:rect.height}:undefined;
    this.geometry=radialLayout({x,y,width:window.innerWidth,height:window.innerHeight,count:c.items.length,radius:c.radius,itemSize:c.item_size,buttonSize:c.mode==='pin'?Math.max(240,c.pin.length*48):c.button_size,buttonBounds,itemBounds,mainButtonStyle:c.main_button_style,itemButtonStyle:c.item_button_style,labels:c.show_labels,labelHeights,layout:c.layout,language:owner.language});
    this.anchor.style.left=`${this.origin.x}px`;this.anchor.style.top=`${this.origin.y}px`;
    if(this.pinField){this.pinField.style.left=`${x}px`;this.pinField.style.top=`${y}px`;}
    this.buttons.forEach((b,i)=>{const p=this.geometry.points[i];b.style.left=`${p.x}px`;b.style.top=`${p.y}px`;b.style.setProperty('--from-x',`${this.origin.x-p.x}px`);b.style.setProperty('--from-y',`${this.origin.y-p.y}px`);b.style.setProperty('--delay',`${i*c.animation.stagger}ms`);});
    this.drawDecoration();
    if(focused)this.buttons.find(b=>b.dataset.item===focused)?.focus();
  }
  play(opening){
    const c=this.owner.config,positions=this.buttons.map(b=>{const rect=b.getBoundingClientRect();return {x:rect.x+rect.width/2,y:rect.y+rect.height/2,scale:Math.min(1,rect.width/c.item_size),opacity:Number(getComputedStyle(b).opacity)};});
    this.animations?.forEach(a=>a.cancel());this.animations=[];
    if(matchMedia('(prefers-reduced-motion: reduce)').matches||!c.animation.duration)return Promise.resolve();
    const preset=resolveFlight(opening?c.animation.open:c.animation.close,c.animation.open),backward=preset.includes('counterclockwise');
    this.buttons.forEach((b,i)=>{if(typeof b.animate!=='function')return;
      const target=this.geometry.points[i],point=opening?target:positions[i];
      const frames=flightFrames(point,this.origin,{opening,spiral:preset.startsWith('spiral-'),direction:backward?-1:1,basePoint:target,startScale:point.scale||1,startOpacity:point.opacity??1,angularBounds:this.geometry.kind==='circle'||c.menu_position.preset!=='trigger'?undefined:{start:this.geometry.points[0].angle*Math.PI/180,end:this.geometry.points.at(-1).angle*Math.PI/180}});
      const order=backward?this.buttons.length-1-i:i,delay=preset==='burst'?0:order*c.animation.stagger;
      const a=b.animate(frames,{duration:c.animation.duration,delay,easing:opening?'cubic-bezier(.18,.8,.25,1)':'ease-in',fill:'both'});this.animations.push(a);
    });
    const flights=[...this.animations];if(c.item_button_style==='theme'&&flights.length)this.trackDecoration(flights);return Promise.all(flights.map(a=>a.finished.catch(()=>{}))).then(()=>{if(opening)flights.forEach(a=>a.cancel());});
  }
  trackDecoration(flights){
    const redraw=()=>{this.drawDecoration();if(flights.some(animation=>animation.playState==='running'||animation.playState==='pending'))this.decorationFrame=requestAnimationFrame(redraw);};
    this.decorationFrame=requestAnimationFrame(redraw);
  }
  drawDecoration(){
    let canvas=this.dialog.querySelector('.orbit');if(!canvas){canvas=element('canvas','orbit');canvas.setAttribute('aria-hidden','true');this.dialog.prepend(canvas);}
    const ratio=Math.min(window.devicePixelRatio||1,3),pixelWidth=Math.ceil(window.innerWidth*ratio),pixelHeight=Math.ceil(window.innerHeight*ratio);
    if(canvas.width!==pixelWidth)canvas.width=pixelWidth;if(canvas.height!==pixelHeight)canvas.height=pixelHeight;
    const ctx=canvas.getContext('2d');if(!ctx)return;if(ctx.setTransform)ctx.setTransform(ratio,0,0,ratio,0,0);else ctx.scale(ratio,ratio);ctx.clearRect?.(0,0,canvas.width/ratio,canvas.height/ratio);
    const c=this.owner.config,g=this.geometry,canvasRect=canvas.getBoundingClientRect(),offsetX=canvasRect.left??canvasRect.x??0,offsetY=canvasRect.top??canvasRect.y??0,localGeometry={...g,anchor:{x:g.anchor.x-offsetX,y:g.anchor.y-offsetY},points:g.points.map(point=>({...point,x:point.x-offsetX,y:point.y-offsetY}))};
    const renderedRects=this.buttons.map(button=>{const rect=button.getBoundingClientRect();return {x:rect.left-offsetX,y:rect.top-offsetY,width:rect.width,height:rect.height};});
    const radii=this.buttons.map((button,index)=>{const style=globalThis.getComputedStyle?.(button),value=style?.borderTopLeftRadius||style?.getPropertyValue('--ha-card-border-radius'),radius=Number.parseFloat(value),baseWidth=button.offsetWidth||renderedRects[index].width,baseHeight=button.offsetHeight||renderedRects[index].height,scale=Math.min(renderedRects[index].width/baseWidth,renderedRects[index].height/baseHeight);return Number.isFinite(radius)?radius*scale:0;});
    const anchorRect=this.anchor.getBoundingClientRect(),connectorAnchor={x:anchorRect.left+anchorRect.width/2-offsetX,y:anchorRect.top+anchorRect.height/2-offsetY};
    const d=orbitDecoration(localGeometry,{button_size:c.button_size,item_size:c.item_size,show_labels:c.show_labels,itemButtonStyle:c.item_button_style,itemRects:renderedRects,itemRadii:radii,connectorAnchor,anchorRadius:anchorRect.width/2});ctx.strokeStyle=this.feedbackState==='success'?'#49d98a':this.feedbackState==='error'?'#ff6675':'#276079';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(localGeometry.anchor.x,localGeometry.anchor.y,g.radius,d.arc.start,d.arc.end);ctx.stroke();
    ctx.fillStyle=this.feedbackState==='success'?'#49d98a':this.feedbackState==='error'?'#ff6675':'#48c7ef';for(const dot of d.spokeDots){ctx.beginPath();ctx.arc(dot.x,dot.y,1.7,0,Math.PI*2);ctx.fill();}
    for(const dot of d.orbitDots){ctx.beginPath();ctx.arc(dot.x,dot.y,3.2,0,Math.PI*2);ctx.fill();}
    if(c.item_button_style==='theme'){
      const composite=ctx.globalCompositeOperation;ctx.globalCompositeOperation='destination-out';
      renderedRects.forEach((rect,index)=>{
        const padding=2,x=rect.x-padding,y=rect.y-padding,width=rect.width+padding*2,height=rect.height+padding*2,r=Math.min(radii[index]+padding,width/2,height/2);
        ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+width-r,y);ctx.quadraticCurveTo(x+width,y,x+width,y+r);ctx.lineTo(x+width,y+height-r);ctx.quadraticCurveTo(x+width,y+height,x+width-r,y+height);ctx.lineTo(x+r,y+height);ctx.quadraticCurveTo(x,y+height,x,y+height-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath();ctx.fill();
      });
      ctx.globalCompositeOperation=composite||'source-over';
    }
  }
  renderPin(){this.pinSlots?.forEach((slot,i)=>{slot.textContent=i<this.code.length?'*':'';slot.classList.toggle('filled',i<this.code.length);slot.classList.toggle('active',i===this.code.length);});this.pinField?.setAttribute('aria-label',translate(this.owner.language,'pinProgress',{entered:this.code.length,length:this.owner.config.pin.length}));}
  unlockSound(){if(!this.owner.config.pin.sound||this.audio)return;try{const Audio=globalThis.AudioContext||globalThis.webkitAudioContext;if(Audio){this.audio=new Audio();this.audio.resume().catch(()=>{});}}catch{}}
  tone(success){if(!this.audio||this.audio.state!=='running')return;try{const start=this.audio.currentTime;const notes=success?[660,880]:[220,165];notes.forEach((frequency,i)=>{const oscillator=this.audio.createOscillator(),gain=this.audio.createGain(),time=start+i*.13;oscillator.type='sine';oscillator.frequency.value=frequency;gain.gain.setValueAtTime(0,time);gain.gain.linearRampToValueAtTime(.08,time+.015);gain.gain.exponentialRampToValueAtTime(.001,time+.16);oscillator.connect(gain);gain.connect(this.audio.destination);oscillator.start(time);oscillator.stop(time+.17);});}catch{}}
  async pinResult(success,messageKey){if(!this.isConnected||this.closing)return;clearTimeout(this.pinTimer);this.animations?.forEach(a=>a.cancel());this.awaitingDisarm=false;this.busy(true);this.feedbackState=success?'success':'error';this.dialog.classList.remove('pin-success','pin-error');this.dialog.classList.add('pin-'+this.feedbackState);this.drawFeedback();this.showMessage(messageKey);this.tone(success);
    await new Promise(resolve=>{this.feedbackResolve=resolve;this.feedbackTimer=setTimeout(resolve,success?750:650);});this.feedbackResolve=null;
    if(!this.isConnected||this.closing)return;if(success){await this.close();}else{this.code='';this.renderPin();this.dialog.classList.remove('pin-error');this.feedbackState=null;this.drawFeedback();this.owner.pending=false;this.owner.update();this.busy(false);this.pinField.focus();}
  }
  drawFeedback(){this.dialog.querySelector('.orbit')?.remove();this.drawDecoration();}
  pinKey(key){  if(this.owner.pending||this.closing)return;this.unlockSound();if(key==='submit'){this.owner.submitPin(this);return;}this.dialog.querySelector('.status')?.remove();this.statusKey=null;this.code=pinEdit(this.code,key,this.owner.config.pin.length);this.renderPin();if(this.owner.config.pin.auto_submit&&this.code.length===this.owner.config.pin.length)this.owner.submitPin(this);}
  onKey(e){if(this.owner.config.mode==='pin'&&(/^\d$/.test(e.key)||['Backspace','Delete','Enter'].includes(e.key))){e.preventDefault();this.pinKey(e.key==='Enter'?'submit':['Backspace','Delete'].includes(e.key)?'erase':e.key);return;}
if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','Home','End'].includes(e.key))return;e.preventDefault();const index=this.buttons.indexOf(this.shadowRoot.activeElement);let next=index;if(e.key==='Home')next=0;else if(e.key==='End')next=this.buttons.length-1;else {const forward=['ArrowRight','ArrowDown'].includes(e.key);next=index<0?(forward?0:this.buttons.length-1):(index+(forward?1:-1)+this.buttons.length)%this.buttons.length;}this.buttons[next].focus();}
  showError(message){this.statusKey=null;let node=this.dialog.querySelector('.status');if(!node){node=element('div','status');node.setAttribute('role','alert');this.dialog.append(node);}node.textContent=message;}
  showMessage(key,values={}){this.statusKey=key;this.statusValues=values;this.showError(translate(this.owner.language,key,values));this.statusKey=key;}
  refreshLanguage(){this.dialog.setAttribute('aria-label',this.owner.config.name);this.anchor.setAttribute('aria-label',translate(this.owner.language,'closeMenu'));if(this.pinField){this.renderPin();this.position();}if(this.statusKey)this.showMessage(this.statusKey,this.statusValues);}
  busy(flag){this.buttons?.forEach(b=>b.disabled=flag);}
  async close(immediate=false){if(this.closing)return;this.closing=true;const flight=immediate?Promise.resolve():this.play(false);this.dialog?.classList.add('leaving');if(!immediate)await flight;this.animations?.forEach(a=>a.cancel());this.dialog?.close();this.cleanup();const owner=this.owner;const active=owner.overlay===this;this.remove();if(active){owner.overlay=null;owner.trigger.classList.remove('hidden');owner.trigger.setAttribute('aria-expanded','false');if(owner.isConnected)owner.trigger.focus();}}
  cleanup(){if(this.owner?.config.mode==='pin'){this.owner.pending=false;this.owner.update();}clearTimeout(this.pinTimer);clearTimeout(this.feedbackTimer);this.feedbackResolve?.();this.audio?.close().catch(()=>{});this.code='';this.renderPin();this.animations?.forEach(a=>a.cancel());if(this.decorationFrame!==undefined)cancelAnimationFrame(this.decorationFrame);this.resizeObserver?.disconnect();window.removeEventListener('resize',this.resize);window.visualViewport?.removeEventListener('resize',this.resize);}
  disconnectedCallback(){this.cleanup();if(this.owner?.overlay===this&&this.owner?.trigger){this.owner.trigger.classList.remove('hidden');this.owner.trigger.setAttribute('aria-expanded','false');}if(this.owner?.overlay===this)this.owner.overlay=null;}
}
export class OrbitMenuCard extends Base {
  constructor(){super();this.attachShadow({mode:'open'});this.selected=null;this.pending=false;this.language='en';}
  static getConfigElement(){return document.createElement('orbit-menu-card-editor');}
  static getStubConfig(){return {type:'custom:orbit-menu-card',mode:'menu',items:[{icon:'mdi:home-outline',tap_action:{action:'navigate',navigation_path:'/lovelace'}}]};}
  setConfig(raw){this.overlay?.close(true);this._rawConfig=structuredClone(raw);this.config=normalizeConfig(this._rawConfig,this.language);this.render();}
  set hass(h){const nextLanguage=detectLanguage(h),changed=nextLanguage!==this.language;this._hass=h;if(changed){this.language=nextLanguage;if(this._rawConfig){this.config=normalizeConfig(this._rawConfig,this.language);this.update();this.overlay?.refreshLanguage();}}else this.update();if(this.config&&this.overlay?.awaitingDisarm&&h.states[this.config.entity]?.state==='disarmed'){this.overlay.awaitingDisarm=false;this.overlay.pinResult(true,'alarmDisarmed');}}
  connectedCallback(){if(this.config)this.render();}
  disconnectedCallback(){this.overlay?.close(true);}
  currentValue(){return this.config?.entity?this._hass?.states[this.config.entity]?.state:this.selected??this.config?.selected??null;}
  render(){if(!this.config)return;this.classList.toggle('main-label-bottom',this.config.main_label_position==='bottom');this.shadowRoot.replaceChildren(element('style','',cardCss+themeLabelCss));const card=element('ha-card','card');card.classList.add(`label-${this.config.main_label_position}`);if(this.config.main_button_style==='theme'){card.classList.add('main-theme');card.style.setProperty('--main-theme-button-width',`${this.config.main_theme_button_width}px`);card.style.setProperty('--main-theme-button-height',`${this.config.main_theme_button_height}px`);}card.style.setProperty('--size',`${this.config.button_size}px`);if(this._rawConfig?.main_label_font_size!==undefined)card.style.setProperty('--main-label-font-size',`${this.config.main_label_font_size}px`);this.trigger=element('button','trigger');if(this.config.main_button_style==='theme')this.trigger.classList.add('theme-button');this.trigger.type='button';this.trigger.setAttribute('aria-haspopup','dialog');this.trigger.setAttribute('aria-expanded','false');this.trigger.addEventListener('click',()=>this.open());this.buttonName=element('span','button-name');this.label=element('span','name');this.error=element('div','error');this.error.setAttribute('role','alert');const group=element('div','main-group');group.append(this.trigger,this.label);card.append(group,this.error);this.shadowRoot.append(card);this.update();}
  update(){if(!this.trigger||!this.config)return;const item=this.config.mode==='select'?this.config.items.find(i=>i.value===this.currentValue()):null;const state=this.config.mode==='pin'?this._hass?.states[this.config.entity]?.state:null;const name=item?.name||this.config.name;this.trigger.replaceChildren(icon(this.config.mode==='pin'?pinStateIcon(state,this.config.pin.icons):item?.icon||this.config.icon));if(this.config.main_button_style==='theme'){this.buttonName.textContent=name;this.trigger.append(this.buttonName);this.label.textContent='';}else this.label.textContent=name;this.trigger.setAttribute('aria-label',item?`${this.config.name}: ${item.name}`:this.config.name);this.trigger.classList.toggle('selected',!!item);this.trigger.disabled=this.pending;}
  open(){if(this.overlay||this.pending)return;this.error.textContent='';const portal=document.createElement('orbit-menu-overlay');this.overlay=portal;document.body.append(portal);try{portal.open(this);}catch(e){portal.cleanup();portal.remove();this.overlay=null;this.trigger.classList.remove('hidden');this.error.textContent=e.message;}}
  async submitPin(overlay){
    if(this.pending||overlay.closing)return;if(overlay.code.length!==this.config.pin.length){overlay.showMessage('pinLengthPrompt',{length:this.config.pin.length});return;}
    this.pending=true;overlay.busy(true);overlay.unlockSound();overlay.dialog.querySelector('.status')?.remove();
    const entity=this._hass?.states[this.config.entity];if(!entity||['unavailable','unknown'].includes(entity.state)){overlay.code='';await overlay.pinResult(false,'alarmUnavailable');return;}
    const code=overlay.code;overlay.code='';
    try{
      await this._hass.callService('alarm_control_panel','alarm_disarm',{entity_id:this.config.entity,code});if(!overlay.isConnected||overlay.closing)return;
      if(this._hass.states[this.config.entity]?.state==='disarmed'){await overlay.pinResult(true,'alarmDisarmed');}
      else{overlay.awaitingDisarm=true;overlay.showMessage('checkingCode');overlay.pinTimer=setTimeout(()=>{if(overlay.isConnected&&!overlay.closing)overlay.pinResult(false,'disarmUnconfirmed');},10000);}
    }catch{if(overlay.isConnected&&!overlay.closing)await overlay.pinResult(false,'disarmFailed');}
  }
  async choose(item,overlay){if(this.pending)return;this.pending=true;overlay.dialog?.querySelector('.status')?.remove();overlay.busy(true);const closes=this.config.mode!=='menu-open';if(closes)await overlay.close();try{
    if(this.config.mode==='select'){
      if(this.config.entity){const entity=this._hass?.states[this.config.entity];if(!entity||['unknown','unavailable'].includes(entity.state))throw new Error(translate(this.language,'selectUnavailable'));if(!entity.attributes?.options?.includes(item.value))throw new Error(translate(this.language,'optionMissing'));await this._hass.callService(this.config.entity.split('.')[0],'select_option',{entity_id:this.config.entity,option:item.value});}
      else this.selected=item.value;
      dispatch(this,'orbit-select',{value:item.value,item_id:item.id,entity:this.config.entity});
    }else await this.action(item);
    this.error.textContent='';
  }catch(e){const message=e.message||translate(this.language,'actionFailed');this.error.textContent=message;if(!closes)overlay.showError(message);dispatch(this,'orbit-error',{message});}
    finally{this.pending=false;this.update();if(!closes&&overlay.isConnected)overlay.busy(false);}
  }
  async action(item){const action=item.tap_action||{action:item.entity?'more-info':'none'};const kind=action.action;const entity=action.entity||item.entity;
    if(action.confirmation){const text=typeof action.confirmation==='object'?action.confirmation.text:translate(this.language,'confirmation');if(!window.confirm(text||translate(this.language,'confirmation')))return;}
    if(kind==='none')return;
    if(kind==='navigate'){const path=safeUrl(action.navigation_path,false,this.language);history.pushState(null,'',path);window.dispatchEvent(new Event('location-changed'));return;}
    if(kind==='url'){const url=safeUrl(action.url_path,true,this.language);window.open(url,'_blank','noopener,noreferrer');return;}
    if(kind==='more-info'){if(!entity||!this._hass?.states[entity])throw new Error(translate(this.language,'entityNotFound'));dispatch(this,'hass-more-info',{entityId:entity});return;}
    if(kind==='fire-dom-event'){const detail={...action};delete detail.action;dispatch(this,'ll-custom',detail);return;}
    if(!this._hass)throw new Error(translate(this.language,'haDisconnected'));
    if(kind==='toggle'){if(!entity||!this._hass.states[entity]||['unknown','unavailable'].includes(this._hass.states[entity].state))throw new Error(translate(this.language,'entityUnavailable'));await this._hass.callService('homeassistant','toggle',{entity_id:entity});return;}
    if(['perform-action','call-service'].includes(kind)){const service=action.perform_action||action.service;if(!/^\w+\.\w+$/.test(service||''))throw new Error(translate(this.language,'serviceFormat'));const [domain,name]=service.split('.');await this._hass.callService(domain,name,action.data||action.service_data||{},action.target);return;}
    throw new Error(translate(this.language,'actionUnsupported',{action:kind}));
  }
  getCardSize(){return 1;}
}
class OrbitMenuEditor extends Base {
  constructor(){super();this.attachShadow({mode:'open'});this.language='en';this.expandedSections=new Set(['general']);}
  setConfig(config){this.rememberExpandedSections();this.config=structuredClone(config);this.render();}
  set hass(h){const language=detectLanguage(h);if(language!==this.language){this.rememberExpandedSections();this.language=language;this.render();}this._hass=h;}
  rememberExpandedSections(){for(const section of this.sectionElements||[]){if(section.details.open)this.expandedSections.add(section.id);else this.expandedSections.delete(section.id);}}
  pathValue(object,path){return path.split('.').reduce((value,key)=>value?.[key],object);}
  render(){
    if(!this.config)return;
    const tr=(key,values)=>translate(this.language,`editor.${key}`,values);
    const css=`:host{display:block;min-width:0;color:var(--primary-text-color)}.sections{display:grid;gap:12px}details{min-width:0;border:1px solid var(--divider-color);border-radius:var(--ha-card-border-radius,8px);background:var(--ha-card-background,var(--card-background-color,transparent));overflow:hidden}summary{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:48px;padding:12px 16px;cursor:pointer;list-style:none;font-weight:600;touch-action:manipulation}summary::-webkit-details-marker{display:none}summary::after{content:'+';font-size:20px;line-height:1}details[open] summary::after{content:'-'}summary:focus-visible{outline:2px solid var(--primary-color,currentColor);outline-offset:-3px}.section-content{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0 16px;padding:0 16px 12px}label{display:flex;flex-direction:column;gap:8px;min-width:0;margin:12px 0;color:var(--primary-text-color);font:inherit}input:not([type=checkbox]),select,textarea{box-sizing:border-box;width:100%;min-width:0;font:inherit;padding:10px;color:var(--primary-text-color);background:var(--card-background-color,transparent);border:1px solid var(--divider-color);border-radius:8px}input[type=checkbox]{width:22px;height:22px;accent-color:var(--primary-color);cursor:pointer}textarea{grid-column:1/-1;min-height:220px;font-family:monospace}.hint{color:var(--secondary-text-color);font-size:14px}.error{margin-top:12px;color:var(--error-color,#ffbd44)}[hidden]{display:none!important}@media(max-width:520px){.section-content{grid-template-columns:minmax(0,1fr);padding-right:12px;padding-left:12px}summary{padding:12px}}`;
    this.defaults=normalizeConfig(this.config,this.language);this.fields=[];this.sectionElements=[];
    const sections=element('div','sections');this.shadowRoot.replaceChildren(element('style','',css),sections);
    const sectionSpecs=[
      {id:'general',title:'sectionGeneral',fields:[
        {path:'name',label:'fieldCardName',type:'text',hint:'nameHint'},
        {path:'icon',label:'fieldMainIcon',type:'text'},
        {path:'mode',label:'fieldOperatingMode',type:'select',options:['select','menu','menu-open','pin'],group:'mode'},
        {path:'entity',label:'fieldMainEntity',type:'text',modes:['select']},
        {path:'selected',label:'fieldSelected',type:'text',modes:['select'],hint:'selectedHint'}
      ]},
      {id:'main-button',title:'sectionMainButton',fields:[
        {path:'main_button_style',label:'fieldMainButtonStyle',type:'select',options:['orbit','theme'],group:'buttonStyle',hint:'mainButtonStyleHint'},
        {path:'main_label_position',label:'fieldMainLabelPosition',type:'select',options:['right','bottom'],group:'mainLabelPosition'},
        {path:'main_label_font_size',label:'fieldMainLabelFontSize',type:'number'},
        {path:'button_size',label:'fieldButtonSize',type:'number',style:{path:'main_button_style',value:'orbit'}},
        {path:'main_theme_button_width',label:'fieldMainThemeButtonWidth',type:'number',style:{path:'main_button_style',value:'theme'}},
        {path:'main_theme_button_height',label:'fieldMainThemeButtonHeight',type:'number',style:{path:'main_button_style',value:'theme'}}
      ]},
      {id:'menu-buttons',title:'sectionMenuButtons',fields:[
        {path:'item_button_style',label:'fieldItemButtonStyle',type:'select',options:['orbit','theme'],group:'buttonStyle',hint:'itemButtonStyleHint'},
        {path:'item_label_font_size',label:'fieldItemLabelFontSize',type:'number',modes:['select','menu','menu-open']},
        {path:'item_size',label:'fieldItemSize',type:'number',style:{path:'item_button_style',value:'orbit'}},
        {path:'item_theme_button_width',label:'fieldItemThemeButtonWidth',type:'number',style:{path:'item_button_style',value:'theme'}},
        {path:'item_theme_button_height',label:'fieldItemThemeButtonHeight',type:'number',style:{path:'item_button_style',value:'theme'}},
        {path:'show_labels',label:'fieldLabels',type:'checkbox',hint:'labelsHint',modes:['select','menu','menu-open']}
      ]},
      {id:'menu-items',title:'sectionMenuItems',modes:['select','menu','menu-open'],items:true},
      {id:'layout-position',title:'sectionLayoutPosition',fields:[
        {path:'layout',label:'fieldLayout',type:'select',options:['auto','circle','fan','arc'],group:'layout'},
        {path:'radius',label:'fieldRadius',type:'number'},
        {path:'menu_position.preset',label:'fieldPosition',type:'select',options:['trigger','center','top-left','top-right','bottom-left','bottom-right','custom'],group:'position'},
        {path:'menu_position.x',label:'fieldX',type:'number',position:'custom'},
        {path:'menu_position.y',label:'fieldY',type:'number',position:'custom'}
      ]},
      {id:'animations',title:'sectionAnimations',fields:[
        {path:'animation.open',label:'fieldOpenAnimation',type:'select',options:['burst','clockwise','counterclockwise','spiral-clockwise','spiral-counterclockwise'],group:'animation'},
        {path:'animation.close',label:'fieldCloseAnimation',type:'select',options:['reverse','burst','clockwise','counterclockwise','spiral-clockwise','spiral-counterclockwise'],group:'animation'},
        {path:'animation.duration',label:'fieldDuration',type:'number'},
        {path:'animation.stagger',label:'fieldStagger',type:'number'}
      ]},
      {id:'background-effects',title:'sectionBackgroundEffects',fields:[
        {path:'backdrop.opacity',label:'fieldOpacity',type:'number'},
        {path:'backdrop.blur',label:'fieldBlur',type:'number'}
      ]},
      {id:'pin-alarm',title:'sectionPinAlarm',modes:['pin'],fields:[
        {path:'entity',label:'fieldAlarmEntity',type:'text'},
        {path:'pin.length',label:'fieldPinLength',type:'number'},
        {path:'pin.icons.locked',label:'fieldPinLocked',type:'text'},
        {path:'pin.icons.unlocked',label:'fieldPinUnlocked',type:'text'},
        {path:'pin.icons.unavailable',label:'fieldPinUnavailable',type:'text'},
        {path:'pin.auto_submit',label:'fieldAutoSubmit',type:'checkbox',hint:'autoSubmitHint'},
        {path:'pin.sound',label:'fieldSound',type:'checkbox',hint:'soundHint'}
      ]}
    ];
    for(const spec of sectionSpecs){
      const details=element('details','editor-section');details.dataset.section=spec.id;details.open=this.expandedSections.has(spec.id);
      const title=tr(spec.title),summary=element('summary','',title);summary.setAttribute('aria-expanded',String(details.open));summary.setAttribute('aria-label',tr(details.open?'collapseSection':'expandSection',{section:title}));
      const content=element('div','section-content');details.append(summary,content);details.addEventListener('toggle',()=>{if(details.open)this.expandedSections.add(spec.id);else this.expandedSections.delete(spec.id);summary.setAttribute('aria-expanded',String(details.open));summary.setAttribute('aria-label',tr(details.open?'collapseSection':'expandSection',{section:title}));});
      if(spec.items)this.renderItemsField(content,tr);for(const field of spec.fields||[])this.renderField(content,field,tr);
      this.sectionElements.push({id:spec.id,details,modes:spec.modes});sections.append(details);
    }
    this.error=element('div','error');this.error.setAttribute('role','alert');this.shadowRoot.append(this.error);this.updateVisibility();
  }
  renderField(container,field,tr){
    const label=element('label','field',tr(field.label)),input=element(field.type==='select'?'select':'input');
    input.dataset.configPath=field.path;input.setAttribute('data-config-path',field.path);
    if(field.type==='checkbox')input.type='checkbox';else if(field.type!=='select')input.type=field.type;
    if(field.options)for(const value of field.options){const option=element('option','',tr(`${field.group}.${value}`));option.value=value;input.append(option);}
    const value=this.pathValue(this.config,field.path)??this.pathValue(this.defaults,field.path)??'';
    if(field.type==='checkbox')input.checked=Boolean(value);else input.value=value;
    if(field.type==='number'){
      input.step=['main_label_font_size','item_label_font_size'].includes(field.path)?'.5':field.path==='backdrop.opacity'?'.05':'1';
      if(['main_label_font_size','item_label_font_size'].includes(field.path)){input.min='8';input.max='40';}
      if(field.path==='pin.length'){input.min='4';input.max='8';}
      if(field.path.endsWith('_theme_button_width')){input.min='80';input.max='480';}
      if(field.path.endsWith('_theme_button_height')){input.min='40';input.max='320';}
      if(field.path==='menu_position.x'||field.path==='menu_position.y'){input.min='0';input.max='100';}
    }
    if(field.hint){input.title=tr(field.hint);label.title=tr(field.hint);label.append(element('span','hint',tr(field.hint)));}
    input.addEventListener('change',()=>this.updatePath(field.path,field.type==='checkbox'?input.checked:field.type==='number'?Number(input.value):input.value));
    label.append(input);container.append(label);this.fields.push({node:label,field});
  }
  renderItemsField(container,tr){
    const label=element('label','field items-field',tr('fieldItems')),textarea=element('textarea');textarea.dataset.configPath='items';textarea.setAttribute('aria-label',tr('fieldItems'));textarea.title=tr('fieldItemsHint');label.title=tr('fieldItemsHint');label.append(element('span','hint',tr('fieldItemsHint')));
    textarea.value=JSON.stringify(this.config.items??this.defaults.items,null,2);textarea.addEventListener('change',()=>{try{this.emit({...structuredClone(this.config),items:JSON.parse(textarea.value)});}catch(e){this.error.textContent=e instanceof SyntaxError?tr('invalidJson'):e.message;}});label.append(textarea);container.append(label);
  }
  updatePath(path,value){
    const next=structuredClone(this.config),keys=path.split('.');let target=next;for(const key of keys.slice(0,-1))target=target[key]??={};target[keys.at(-1)]=value;
    if(path==='entity'&&!value)delete next.entity;this.emit(next);
  }
  updateVisibility(){
    if(!this.config)return;const mode=this.config.mode||'menu',mainStyle=this.config.main_button_style||'orbit',itemStyle=this.config.item_button_style||'orbit';
    for(const section of this.sectionElements||[])section.details.hidden=!!section.modes&&!section.modes.includes(mode);
    for(const {node,field} of this.fields||[]){
      const modesVisible=!field.modes||field.modes.includes(mode),styleVisible=!field.style||this.config[field.style.path]===field.style.value||(!this.config[field.style.path]&&field.style.value===(field.style.path==='main_button_style'?mainStyle:itemStyle)),positionVisible=!field.position||this.config.menu_position?.preset==='custom';
      node.hidden=!(modesVisible&&styleVisible&&positionVisible);
    }
  }
  emit(config){
    try{normalizeConfig(config,this.language);this.config=config;this.error.textContent='';this.updateVisibility();dispatch(this,'config-changed',{config});}
    catch(e){if(config.mode!==this.config.mode&&['select','menu','menu-open','pin'].includes(config.mode)){this.config=config;this.updateVisibility();}this.error.textContent=e.message;}
  }
}
if(globalThis.customElements){
  if(!customElements.get('orbit-menu-overlay'))customElements.define('orbit-menu-overlay',OrbitOverlay);
  if(!customElements.get('orbit-menu-card'))customElements.define('orbit-menu-card',OrbitMenuCard);
  if(!customElements.get('orbit-menu-card-editor'))customElements.define('orbit-menu-card-editor',OrbitMenuEditor);
  window.customCards=window.customCards||[];
  if(!window.customCards.some(c=>c.type==='orbit-menu-card'))window.customCards.push({type:'orbit-menu-card',name:'Orbit Menu',description:translate(detectLanguage(window.hass),'cardDescription'),preview:true});
}
