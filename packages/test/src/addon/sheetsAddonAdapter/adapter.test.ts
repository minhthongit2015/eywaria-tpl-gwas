import { describe, expect, it } from 'vitest';
import { sheetsAddonAdapter } from '@eywaria-tpl-gwas/addon/adapters';

describe('sheetsAddonAdapter', () => {
  it('normalizes a raw Apps Script event before core ever sees it', () => {
    const card = sheetsAddonAdapter.onHomepage({
      commonEventObject: { hostApp: 'SHEETS', platform: 'WEB' },
    });

    expect(card.title).toBe('Eywaria Google Sheet');
    expect(card.subtitle).toContain('active spreadsheet');
  });

  it('passes a selection snapshot straight through to the selection card', () => {
    const card = sheetsAddonAdapter.onSelection({
      spreadsheetTitle: 'Budget',
      sheetTitle: 'Forecast',
      rangeA1: 'A1:B2',
      rowCount: 2,
      columnCount: 2,
      sampleValues: [['Month', 'Revenue']],
    });

    expect(card.subtitle).toBe('Forecast!A1:B2');
  });
});
