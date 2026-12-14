import {
  escapeCardText,
  type CardDefinition,
  type WorkspaceAddonContext,
} from '@eywaria-libs/google-workspace-addon';

export interface SheetSelectionSnapshot {
  spreadsheetTitle: string;
  sheetTitle: string;
  rangeA1: string;
  rowCount: number;
  columnCount: number;
  sampleValues: readonly (readonly string[])[];
}

export interface EywariaTplGwasCoreAPI {
  /** @eywariaEffect read */
  createHomeCard(context: WorkspaceAddonContext): CardDefinition;
  /** @eywariaEffect read */
  createSelectionCard(selection: SheetSelectionSnapshot): CardDefinition;
}

class EywariaTplGwasCoreAPIImpl implements EywariaTplGwasCoreAPI {
  createHomeCard(context: WorkspaceAddonContext): CardDefinition {
    return {
      title: 'Eywaria Google Sheet',
      subtitle:
        context.hostApp === 'SHEETS' ? 'Ready for the active spreadsheet' : 'Open in Sheets',
      sections: [
        {
          header: 'Active selection',
          widgets: [
            {
              type: 'text',
              text: 'Inspect the active range without requesting access to unrelated spreadsheets.',
            },
            {
              type: 'button',
              label: 'Inspect selection',
              functionName: 'onInspectSelection',
            },
          ],
        },
      ],
    };
  }

  createSelectionCard(selection: SheetSelectionSnapshot): CardDefinition {
    const sample = selection.sampleValues
      .map((row) => row.map((value) => escapeCardText(value)).join(' | '))
      .join('<br>');

    return {
      title: selection.spreadsheetTitle,
      subtitle: `${selection.sheetTitle}!${selection.rangeA1}`,
      sections: [
        {
          header: 'Selection',
          widgets: [
            {
              type: 'text',
              text: `${selection.rowCount} row(s) × ${selection.columnCount} column(s)`,
            },
            {
              type: 'text',
              text: sample === '' ? 'The selection is empty.' : sample,
            },
            {
              type: 'button',
              label: 'Refresh selection',
              functionName: 'onInspectSelection',
            },
          ],
        },
      ],
    };
  }
}

export const eywariaTplGwasCoreAPI: EywariaTplGwasCoreAPI = new EywariaTplGwasCoreAPIImpl();
