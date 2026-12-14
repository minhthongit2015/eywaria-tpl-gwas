# Eywaria Google Sheet

Apps Script V8 add-on that inspects the active selection in Google Sheets.

The Eywaria icon source is `assets/Eywaria-Logo.png`. Google requires
`addOns.common.logoUrl` to be a public HTTPS URL, so host this exact asset and
update the manifest before deployment.

## Local verification

```shell
pnpm install --frozen-lockfile
pnpm typecheck
pnpm test
pnpm lint
pnpm format:check
pnpm build
```

The deployable files are generated in `packages/addon/dist/`. Only that package emits anything — the
others are consumed from source through their `development` export condition, which is what the
esbuild bundle resolves.

## Packages

| Package | Owns |
| --- | --- |
| `addon` | Apps Script globals, the manifest, CardService rendering, the Sheets event adapter, the bundle |
| `core` | Host-neutral Sheets card capabilities and the single exported `eywariaTplGwasCoreAPI` |
| `eywarian` | `defineEywarian`, the materialized API the Eywaria server reaches, and this app’s handle on the ecosystem (agents, brains, tools, peers) |
| `client` | Eywaria transport, connection lifecycle, and definition registration |
| `test` | Every test in the workspace; no production package ships its own |

**Apps Script V8 has no WebSocket**, so the deployed add-on cannot hold an Eywaria connection. The
definition is registered by a Node-side companion process — the local dev harness today, a hosted
worker in production — through `packages/client`. That is why the host event adapter lives in
`packages/addon` and not in `client`: `client` owns connection lifecycle and nothing else.

The add-on and the Eywaria definition render from the _same_ core API instance, so a card the server
asks for is the card a user sees.

## Test in Google Sheets

1. Create a project at [script.google.com](https://script.google.com).
2. Copy its **Script ID** from **Project Settings**.
3. Copy `packages/addon/.clasp.json.example` to `packages/addon/.clasp.json`.
4. Replace `REPLACE_WITH_APPS_SCRIPT_PROJECT_ID` with the Script ID.
5. Run:

```shell
pnpm clasp:login
pnpm build
pnpm clasp:push
cd packages/addon
pnpm exec clasp open-script
```

6. In Apps Script, select **Deploy → Test deployments → Install**.
7. Open or refresh a spreadsheet, select a range, and open the add-on side panel.

Expected behavior:

- The `Eywaria Google Sheet` card opens.
- Selecting `Inspect selection` displays the active range.
- The preview is bounded to 10 rows by 5 columns.

## Development loop

After installing the test deployment once, start the complete development loop from the app root:

```shell
pnpm dev
```

`dev` performs an initial build, watches the source, and runs `clasp push --watch` in parallel. After a successful rebuild, refresh the spreadsheet; rebuilding, pushing, or publishing manually is not required.

The local `packages/addon/.clasp.json` must exist before using this command. To rebuild without uploading to Google, use:

```shell
pnpm dev:local
```

## Agent checklist

- Keep `.clasp.json` local; never commit its Script ID.
- Pass all local verification commands before pushing.
- Prefer `pnpm dev`; it builds and pushes each successful change automatically.
- Test with real values, empty cells, and selections larger than 10 by 5.
- Inspect **Executions** in Apps Script for runtime errors.

Google reference: [Test and debug Apps Script add-ons](https://developers.google.com/workspace/add-ons/how-tos/testing-workspace-addons).

## Registering with Eywaria

An Eywaria server admits only programs someone registered, and this one is an **app** eywarian: an
application people use. It holds no key — a bundle is not a place a secret can live — and reaches
the system only through a person who signs in to it, never further than that person. Its eywarian
id is the id its definition declares (`eywarian:<id>`), and it is the `clientId` its sign-in names.

It is declared in `eywaria.registration.json` at this project's root, with the origins its dev
server is reached at — set `eywarianId` to its definition's id and the origins to its ports when you
rename it. A native app (Capacitor, Tauri) lists its webview's origins; one with no browser origin
lists none.

- **Locally**, the development Eywaria server applies every manifest of the container on start;
  after a database reset or a new manifest, run
  `devhub run @eywaria/registry-cli eywaria-registry -- apply`.
- **Anywhere else**, run `eywaria-registry apply --endpoint <wss url>` signed in with your own key, or
  register it on the console's Eywarians page.

A sign-in from an origin it does not list is refused `EYWARIAN_ORIGIN_REFUSED`.

## Users, permissions and data from Eywaria

Eywaria is its user system; it writes none of it. Every call is decided as the signed-in person AND
this app's layer, and the server refuses whatever they do not hold — so hiding a control the person
lacks (in a SolidJS app, `useCaller()` and `useEywarianAccess(id)` from
`@eywaria/eywaria-client-solidjs`) is a convenience, not the protection. Its tables come from its store:
`(await eywaria.store()).table(name, spec)` is the signed-in person's own; data every user shares
is in the app's, `eywaria.store({ for: 'app' })`. People see their access on every eywarian at the Eywaria console's
`/account/access`. The guide, with worked examples:
`eywaria/technical-docs/best-practices/eywarian-authoring.md` in the Pandora container.
