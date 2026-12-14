import { describe, expect, it } from 'vitest';
import { eywariaTplGwasCoreAPI } from '@eywaria-tpl-gwas/core';

describe('eywariaTplGwasCoreAPI', () => {
  it('offers the Sheets-specific homepage when the host is Sheets', () => {
    const card = eywariaTplGwasCoreAPI.createHomeCard({
      hostApp: 'SHEETS',
      platform: 'WEB',
      parameters: {},
      formInputs: {},
    });

    expect(card.title).toBe('Eywaria Google Sheet');
    expect(card.subtitle).toContain('active spreadsheet');
  });

  it('tells the reader to open Sheets when the add-on is opened elsewhere', () => {
    const card = eywariaTplGwasCoreAPI.createHomeCard({
      hostApp: 'DRIVE',
      platform: 'WEB',
      parameters: {},
      formInputs: {},
    });

    expect(card.subtitle).toBe('Open in Sheets');
  });

  it('renders the selection metadata the platform adapter supplies', () => {
    const card = eywariaTplGwasCoreAPI.createSelectionCard({
      spreadsheetTitle: 'Budget',
      sheetTitle: 'Forecast',
      rangeA1: 'A1:B2',
      rowCount: 2,
      columnCount: 2,
      sampleValues: [
        ['Month', 'Revenue'],
        ['January', '100'],
      ],
    });

    expect(card.title).toBe('Budget');
    expect(card.subtitle).toBe('Forecast!A1:B2');
    expect(card.sections[0]?.widgets).toHaveLength(3);
  });

  it('says the selection is empty rather than rendering a blank widget', () => {
    const card = eywariaTplGwasCoreAPI.createSelectionCard({
      spreadsheetTitle: 'Budget',
      sheetTitle: 'Forecast',
      rangeA1: 'A1',
      rowCount: 1,
      columnCount: 1,
      sampleValues: [],
    });

    expect(JSON.stringify(card.sections)).toContain('The selection is empty.');
  });

  it('escapes cell text, because a cell is user input rendered into a card', () => {
    const card = eywariaTplGwasCoreAPI.createSelectionCard({
      spreadsheetTitle: 'Budget',
      sheetTitle: 'Forecast',
      rangeA1: 'A1',
      rowCount: 1,
      columnCount: 1,
      sampleValues: [['<script>alert(1)</script>']],
    });

    expect(JSON.stringify(card.sections)).not.toContain('<script>');
  });
});
