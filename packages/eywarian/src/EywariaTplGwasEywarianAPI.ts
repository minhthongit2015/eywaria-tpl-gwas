import { materializeAPI } from '@eywaria/eywaria-core/communication/api';
import { eywariaTplGwasCoreAPI, type EywariaTplGwasCoreAPI } from '@eywaria-tpl-gwas/core';

/**
 * The contract this add-on exposes to the Eywaria ecosystem through `eywarian.api`.
 *
 * Core-owned capabilities live on the short `core` branch and are the *same*
 * instance the Apps Script callbacks render from — the proxy wraps it rather
 * than reimplementing it, so a card the server asks for is the card a user sees.
 */
export interface EywariaTplGwasEywarianAPI {
  core: EywariaTplGwasCoreAPI;
}

/*
  materializeAPI, not APIProxy.wrap: this definition is registered across LiteRPC, whose walk reads
  a value's own enumerable properties only. A class instance keeps
  its methods on a prototype, so `APIProxy.wrap` publishes an api that arrives empty — it registers,
  resolves, and offers nothing, with nothing reporting it. See `eywaria/technical-docs/architecture/
  live-objects-over-literpc.md`.
*/
export const eywariaTplGwasEywarianAPI = materializeAPI<EywariaTplGwasEywarianAPI>({
  core: eywariaTplGwasCoreAPI,
});
