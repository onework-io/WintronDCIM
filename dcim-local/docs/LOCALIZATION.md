# Bilingual interface

The application supports Traditional Chinese (`zh`) and English (`en`) across monitoring, assets, work orders, energy management, GenAI, administration and help.

- Public English entry: `https://onework-io.github.io/WintronDCIM/?lang=en`
- Public Chinese entry: `https://onework-io.github.io/WintronDCIM/?lang=zh`
- Switch languages with the header selector or Appearance & language. Preferences are saved in this browser. Switching does not reload the workspace or reset selection and workflow state.

## Presentation and data

`src/i18n/en.json` contains the English catalog; `en.extra.json` contains composed labels and report phrases. Chinese source strings remain stable identifiers. Templates use numbered placeholders, and more specific templates take precedence.

The local JSX runtime translates native text children and accessible labels, titles, placeholders and option labels through React context. It does not mutate the DOM after rendering. Handlers, refs, keys, identifiers and explicit option values are preserved. Implicit string option values retain their original value. Form inputs and user-authored free text are not rewritten. The language context must not be prebundled independently of its provider; Vite excludes the application runtime from dependency optimization.

CSV exports are parsed and serialized cell by cell, preserving quoted fields. HTML reports translate text nodes without changing markup. JSON backups retain canonical records so that import and restore remain compatible. Downloads follow the selected language. Equipment IDs, units, raw telemetry and workflow state codes are never translated.

## English queries

`shared/query-language.mjs` maps supported English intents to the existing deterministic, read-only query engine. It supports zone/rack scoping, work orders, inspections, sensors, temperature/humidity thresholds, power ranking, PUE, monthly energy and demand-management questions. The language layer does not execute commands. Unsupported time windows and mutations retain the original guards.

## Validation

Run `npm test` and `npm run build:pages`. Localization tests cover English/Chinese query equivalence, scope, mutation guards, numeric interpolation and decision analysis without state changes. Browser checks should cover every navigation page, language switching during an open workflow, modal forms, charts, 3D annotations and downloads. Use a fresh browser context to avoid changing existing demonstration records.

For future strings, add a full sentence or numbered template to the catalog rather than relying on term substitution. Keep editable data separate from interface labels.
