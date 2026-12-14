# Eywaria Google Sheet

## Purpose

This scaffold creates a Sheets add-on that inspects the active selection. The Apps Script adapter is thin; reusable behavior stays in the core package.

## Package Boundaries

| Package | Responsibility |
| --- | --- |
| `addon` | Apps Script globals, manifest, CardService rendering, the Sheets event adapter, and the bundle. |
| `core` | Host-neutral Sheets card capabilities, exposed as one core API instance. |
| `eywarian` | `defineEywarian()`, and the API proxy that exposes the core API under its `core` branch. |
| `client` | Eywaria transport, connection lifecycle, and registration of the definition it is handed. |
| `test` | Every test file in the workspace; no production package ships its own. |

## Runtime Flow

```text
Google host -> Apps Script callback -> addon adapter -> core -> card definition -> CardService
```

## Where the Eywaria connection lives

Apps Script V8 has no WebSocket, so the deployed add-on cannot hold an Eywaria connection. The
definition is therefore registered by a Node-side companion process — the local dev harness today, a
hosted worker in production — through `packages/client`. That is why event normalization moved out
of `client` and into the add-on package: `client` owns connection lifecycle and nothing else, which
is the boundary that keeps a connection out of a runtime that cannot support one.

The definition and the add-on render from the _same_ exported core API instance, so a card the
server asks for through `eywarian.api.core` is the card a user sees.

## Constraints

- Apps Script V8 is not Node: bundled runtime code must not contain Node built-ins or ESM imports.
- Callback entrypoints are synchronous and return card arrays or action responses.
- OAuth scopes stay explicit and minimal.
- The add-on package uses esbuild to emit the Apps Script bundle; the other packages emit nothing and
  are consumed from source through their `development` export condition.
- Packages consume canonical `@eywaria-libs/google-workspace-addon` from the Pandora parent workspace; no template-local clone is allowed.
