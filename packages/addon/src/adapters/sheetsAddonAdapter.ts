import {
  normalizeWorkspaceAddonEvent,
  type CardDefinition,
  type WorkspaceAddonEvent,
} from '@eywaria-libs/google-workspace-addon';
import {
  eywariaTplGwasCoreAPI,
  type EywariaTplGwasCoreAPI,
  type SheetSelectionSnapshot,
} from '@eywaria-tpl-gwas/core';

/**
 * The Apps Script event adapter.
 *
 * It lives in the entry package because that is where runtime adapters belong:
 * translating a host event into the shape `core` reads is platform work, not
 * connection work. `packages/client` owns the Eywaria connection and nothing else.
 */
export interface SheetsAddonAdapter {
  onHomepage(event: WorkspaceAddonEvent): CardDefinition;
  onSelection(selection: SheetSelectionSnapshot): CardDefinition;
}

class SheetsAddonAdapterImpl implements SheetsAddonAdapter {
  constructor(private readonly core: EywariaTplGwasCoreAPI) {}

  onHomepage(event: WorkspaceAddonEvent): CardDefinition {
    return this.core.createHomeCard(normalizeWorkspaceAddonEvent(event));
  }

  onSelection(selection: SheetSelectionSnapshot): CardDefinition {
    return this.core.createSelectionCard(selection);
  }
}

export const sheetsAddonAdapter: SheetsAddonAdapter = new SheetsAddonAdapterImpl(
  eywariaTplGwasCoreAPI,
);
