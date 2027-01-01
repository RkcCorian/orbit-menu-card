# Security

## Assumptions and trust boundaries

Orbit Menu Card runs in the Home Assistant frontend. It is not an authentication boundary and does not replace Home Assistant authorization or the server-side security of an integration. Dashboard YAML and users allowed to edit dashboards are trusted to configure the actions the card can perform. Anyone who can configure a card can add actions that call Home Assistant services.

## Privacy and network behavior

The card does not implement telemetry or direct network clients. Home Assistant service calls use the frontend's existing Home Assistant connection. A configured `url` action may open the configured HTTP/HTTPS address when a user selects it; the card does not attach entity state or PIN data to that URL. Use HTTPS when accessing Home Assistant over untrusted networks.

The card does not intentionally persist or log entity state, configuration secrets, or PINs. It uses Home Assistant entity state only to render the configured card behavior.

## PIN handling

The alarm PIN is entered transiently in the browser and sent as the `code` parameter to `alarm_control_panel.alarm_disarm` for the configured alarm entity. The input is masked and cleared after submission or keypad closure. Do not put an alarm code in dashboard YAML. The alarm integration must validate the code server-side; the keypad itself is only a user interface, not frontend authentication.

## Security regression tests

Run `npm run check` with Node.js 20+. `tests/security.test.mjs` uses Node's built-in test runner to check for unexpected network APIs, browser persistence and logging, dynamic code/HTML sinks, unsafe URL schemes, action confirmation/targets, literal text rendering, and PIN cleanup and handling.

The API and sink checks are intentionally narrow static scans of the production resource. They can flag matching text in comments or strings and cannot prove the absence of obfuscated or indirect behavior. Behavioral tests cover selected card paths but do not replace browser testing in Home Assistant or review of changes to the card's service, URL, and PIN flows.

## Reporting a vulnerability

Please report vulnerabilities privately through [GitHub Security Advisories](https://github.com/Mesteriis/orbit-menu-card/security/advisories/new). If private advisories are unavailable, contact the repository maintainers privately before public disclosure. Do not include live PINs, access tokens, or private Home Assistant addresses in a report.
