# Orbit Menu Card

An anchored radial control for Home Assistant dashboards. Satellites fly out of the original button and return to it. A full-screen dimmed, blurred backdrop leaves the dashboard layout untouched.

Three behaviors, one component:

- `select`: choose a value, close the menu, and show the chosen icon/name on the trigger. Bind an existing `input_select` or `select` entity for persistence, or omit `entity` for a local choice lasting until the card is recreated.
- `menu`: execute a dashboard action and close.
- `menu-open`: execute an action and remain open. Navigation can naturally destroy the card when leaving the page.

`auto` chooses a circle, inward fan, or narrower corner arc without moving the trigger. Escape, the trigger, or the backdrop closes the menu. Keyboard arrows, Home and End navigate options; reduced motion is respected. Designed and tested for desktop.

## Install with HACS

Add `Mesteriis/orbit-menu-card` as a custom repository, category **Dashboard**, and download. If HACS does not register the resource automatically, add `/hacsfiles/orbit-menu-card/orbit-menu-card.js` as a JavaScript module under Dashboard Resources. Reload the browser.

## Configuration

```yaml
type: custom:orbit-menu-card
name: Navigation
icon: mdi:dots-grid
main_label_position: right
mode: menu
layout: auto
radius: 160
button_size: 72
item_size: 60
show_labels: true
backdrop:
  opacity: 0.45
  blur: 8
animation:
  open: clockwise
  close: reverse
  duration: 260
  stagger: 24
items:
  - name: Rooms
    icon: mdi:sofa-outline
    tap_action:
      action: navigate
      navigation_path: /lovelace/rooms
  - name: Scenes
    icon: mdi:palette-outline
    entity: scene.relax
    tap_action:
      action: perform-action
      perform_action: scene.turn_on
      target:
        entity_id: scene.relax
```

For a selector:

```yaml
type: custom:orbit-menu-card
name: House mode
mode: select
entity: input_select.house_mode # optional; must already exist
items:
  - name: Home
    value: Home # exactly match entity options
    icon: mdi:home-outline
  - name: Away
    value: Away
    icon: mdi:home-export-outline
```

For repeated actions use `mode: menu-open` with the same `items` format. All three modes are available in the visual editor. Item/action details can be edited as JSON there or as dashboard YAML.

### Parameters

| Parameter | Default | Range / values |
|---|---|---|
| `mode` | `menu` | `select`, `menu`, `menu-open` |
| `main_label_position` | `right` | `right`, `bottom` |
| `main_button_style` | `orbit` | `orbit`, `theme` |
| `item_button_style` | `orbit` | `orbit`, `theme` |
| `main_theme_button_width` | 180 | 80–480 px; theme style only |
| `main_theme_button_height` | 90 | 40–320 px; theme style only |
| `item_theme_button_width` | 180 | 80–480 px; theme style only |
| `item_theme_button_height` | 90 | 40–320 px; theme style only |
| `main_label_font_size` | 18 | 8–40 px |
| `item_label_font_size` | 17 | 8–40 px |
| `layout` | `auto` | `auto`, `circle`, `fan`, `arc` |
| `radius` | 160 | 90–480 px preferred radius; auto may expand to prevent overlap |
| `button_size` | 72 | 40–120 px |
| `item_size` | 60 | 40–100 px |
| `backdrop.opacity` | 0.45 | 0–1 |
| `backdrop.blur` | 8 | 0–24 px |
| `animation.open` | `clockwise` | see presets below |
| `animation.close` | `reverse` | presets or `reverse` |
| `animation.duration` | 260 | 0–1000 ms |
| `animation.stagger` | 24 | 0–120 ms |
| `show_labels` | true | boolean |
| `selected` | unset | initial local selection value |

`main_label_position` controls the main label placement. The default `right` keeps it to the right of the icon; set it to `bottom` to place the label below the icon. In bottom mode, the button and the full label (including multiple lines) are centered together horizontally and vertically. The label wraps to fit different button sizes and available card width. Buttons use Home Assistant's `--ha-card-box-shadow` theme variable when available, with a subtle built-in shadow fallback.

`main_label_font_size` and `item_label_font_size` independently set the main button label and satellite label sizes in CSS pixels. Both accept finite values from 8 to 40. When omitted, the existing styles remain unchanged: 18px for the main label and 17px for satellite labels.

```yaml
main_label_font_size: 16
item_label_font_size: 14
```

### Visual editor

The visual editor groups settings into collapsible **General**, **Main button**, **Menu buttons**, **Menu items**, **Layout & position**, **Animations**, **Background & effects**, and **PIN & alarm** sections. General is expanded initially. Section expansion is remembered only for the current editor session and is not written to YAML. The editor follows the Home Assistant language, with English fallback.

Style-specific dimensions appear only for the active Orbit or Theme button style; common label and visual settings remain available. Menu items are shown for select, menu, and menu-open modes, while PIN controls appear only in PIN mode. Custom X/Y position fields appear only for the custom position preset. Hiding fields does not remove or reset their configured values, and unrelated or unknown YAML keys are preserved when the editor emits changes.

`main_button_style` and `item_button_style` independently select the existing circular `orbit` appearance or a rounded rectangular `theme` appearance. Theme buttons put their icon above the label inside the button, with 8px vertical padding, a 20px icon, and an 8px top margin on the label. Theme satellites get a subtle, smooth, theme-colored hover highlight on mouse/hover-capable devices; keyboard focus remains visible, and reduced-motion preferences disable the transition. Configured dimensions use border-box sizing without scale transforms. A button can become narrower to fit its card or viewport, but its configured height remains fixed. Buttons use Home Assistant theme variables for the background, radius, border, shadow, icon color, and typography (`--ha-card-background`, `--ha-card-border-radius`, `--ha-card-border-width`, `--ha-card-box-shadow`, `--icon-color`, `--card-primary-font-size`, and `--card-primary-font-weight`). CSS fallbacks are used when a theme does not define a variable. Explicit label font size options override the theme typography size; when omitted, theme buttons use the theme's primary font size. The `main_label_position` option is retained; in theme style the label remains inside the button, and `bottom` centers that complete button in the card.

```yaml
main_button_style: theme
item_button_style: theme
main_theme_button_width: 180
main_theme_button_height: 90
item_theme_button_width: 180
item_theme_button_height: 90
main_label_position: bottom
main_label_font_size: 20
item_label_font_size: 16
```

The four `*_theme_button_width` and `*_theme_button_height` settings control the actual rectangular button bounds, independently for the main and satellite buttons. They apply only to `theme` style; the Orbit style continues using `button_size` and `item_size`. Widths are limited to 80–480px and heights to 40–320px. Dimensions are CSS pixels and are not multiplied by `button_size`; device-pixel screenshots can show larger pixel counts according to the display scale factor. Width may contract to fit a narrow card or viewport, while height remains the configured CSS-pixel value. The radial layout uses the rendered rectangular bounds for viewport checks and collision avoidance. Set enough height for the chosen label font and any multiline text; very long labels or many large buttons may require reducing dimensions or item count. `show_labels: false` continues to hide satellite labels.

Right layout:
```yaml
main_label_position: right
```

Bottom layout:
```yaml
type: custom:orbit-menu-card
name: Navigation
main_label_position: bottom
mode: menu
items:
  - name: Rooms
    icon: mdi:sofa-outline
    tap_action:
      action: navigate
      navigation_path: /lovelace/rooms
```

Provide 1–12 items with unique `id` values (derived from `value` or position if omitted). Select values must be unique. If forced layouts cannot fit, an explicit error is displayed. Auto layout is recommended near screen edges.

Actions: `navigate`, `url` (HTTP/HTTPS), `more-info`, `toggle`, `perform-action`, legacy `call-service`, `fire-dom-event`, and `none`. `confirmation` is supported via a browser confirmation dialog. Local navigation requires an absolute dashboard path beginning with `/`. Service failures are surfaced without changing a bound selector optimistically. No entities, credentials, or backend integrations are created.

### Flight animations

Choose `burst`, `clockwise`, `counterclockwise`, `spiral-clockwise` or `spiral-counterclockwise` independently for `animation.open` and `animation.close`. Closing also accepts `reverse`, which reverses the opening direction and order. `duration` sets travel time and `stagger` sets the interval between buttons. Spirals make a full turn for a circle; near edges their sweep stays within the available fan/arc sector. Escape can interrupt an opening animation and return buttons from their current positions. Reduced-motion disables flights.

## Development

Dependency-free ES module. Run `npm run check` with Node.js 20+. Tests cover anchored edge/corner placement, collision boundaries, three modes, service forwarding, unsafe links and configuration bounds. Orbit connectors retain their external-label interruption; theme connectors use the rendered rounded-rectangle bounds and keep labels inside the buttons, with a consistent 12px clearance at both button edges. Browser validation is also required for animation, focus and backdrop behavior.

MIT license. Uses Home Assistant's native `ha-icon` component. Orbit lines, dots and connectors are drawn in JavaScript on a high-DPI canvas from the exact button coordinates. No decorative raster or external assets are used; installation requires a single resource.

## Menu position and alarm PIN (v0.1.5)

`menu_position.preset`: `trigger` (default), `center`, `top-left`, `top-right`, `bottom-left`, `bottom-right`, or `custom`. Corner presets use 25/75 percent of the viewport. Custom `x`/`y` are percentages (0–100). The trigger keeps its layout position; satellites fly from it to the chosen orbit. Automatic circle/fan/arc fitting still applies. Forced positions that cannot fit report an explicit error.

```yaml
menu_position:
  preset: custom
  x: 60
  y: 45
```

Alarm keypad:
```yaml
type: custom:orbit-menu-card
name: Снять охрану
icon: mdi:shield-lock-outline
mode: pin
entity: alarm_control_panel.your_alarm
menu_position:
  preset: center
pin:
  length: 6
```

PIN mode provides digits 0–9, erase and submit; physical keyboard digits, Backspace and Enter also work. The center field displays stars and length must be an integer from 4 to 8. PIN mode defaults to a centered orbit; the close button is hidden. Click the backdrop or press Escape to close. PIN mode defaults to a larger 260px radius, configurable through `radius`. The card layout never moves.

The correct PIN is never configured in frontend YAML. Home Assistant's alarm integration must enforce the code server-side. The card sends it only as `code` to `alarm_control_panel.alarm_disarm` for the configured entity. It clears the transient input on submit/close and waits for a real `disarmed` state before successful closure; a ten-second timeout reports no confirmation. This is a numeric keypad, not a frontend authentication gate. Do not configure a code-less alarm if PIN protection is required. No PIN is logged, persisted or emitted as a DOM event.

### PIN feedback and state icons (v0.1.7)

PIN shows one square cell per digit. `pin.auto_submit` defaults to true: full input submits once, pending input is locked. `pin.sound` defaults to true: short synthesized success/error tones after a user gesture (browser audio policy may suppress them). Confirmed disarmed turns the orbit green and pulses cells before closing; rejected action/timeout turns it red, shakes cells, then clears them for retry. Reduced motion disables shake/pulse. No PIN is logged or emitted.

`pin.icons.locked`, `pin.icons.unlocked`, `pin.icons.unavailable` override the trigger icons. Defaults: shield-lock-outline, shield-off-outline, shield-alert-outline. Trigger tracks the authoritative alarm state.

## Languages

The visual editor and built-in card interface are available in English and German. The card automatically follows Home Assistant's frontend language, preferring `hass.locale.language` and falling back to `hass.language`. German (`de`, `de-DE`, `de-AT`, `de-CH`) selects German; every other language uses English. Language changes are applied immediately without reloading the page. Untranslated strings fall back to English. User-configured names, labels, entities, services and YAML values are never translated.

**Deutsch:** Die Sprache des Editors und der eingebauten Oberfläche richtet sich automatisch nach der Home-Assistant-Sprache. Wähle Deutsch in den Home-Assistant-Einstellungen; der Editor und die Bedienoberfläche wechseln ohne Neuladen. Vorhandene YAML-Schlüssel bleiben unverändert. Selbst festgelegte Namen und Werte, etwa die Beschriftung „Wohnzimmer“, werden nicht übersetzt.
