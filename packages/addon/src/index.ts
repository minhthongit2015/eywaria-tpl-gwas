import {
  createCardUpdateResponse,
  createErrorCard,
  executeAddonCallback,
  renderWorkspaceCard,
  type WorkspaceAddonEvent,
} from '@eywaria-libs/google-workspace-addon';
import { sheetsAddonAdapter } from './adapters/sheetsAddonAdapter.js';
import type { SheetSelectionSnapshot } from '@eywaria-tpl-gwas/core';

const SAMPLE_ROW_LIMIT = 10;
const SAMPLE_COLUMN_LIMIT = 5;

export function onSheetsHomepage(event: WorkspaceAddonEvent): GoogleAppsScript.Card_Service.Card[] {
  return executeAddonCallback(
    () => [renderWorkspaceCard(CardService, sheetsAddonAdapter.onHomepage(event))],
    (error) => [renderWorkspaceCard(CardService, createErrorCard('Eywaria Google Sheet', error))],
  );
}

export function onInspectSelection(): GoogleAppsScript.Card_Service.ActionResponse {
  return executeAddonCallback(
    () => createCardUpdateResponse(CardService, sheetsAddonAdapter.onSelection(readSelection())),
    (error) =>
      createCardUpdateResponse(CardService, createErrorCard('Eywaria Google Sheet', error)),
  );
}

function readSelection(): SheetSelectionSnapshot {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = spreadsheet.getActiveSheet();
  const range = sheet.getActiveRange();
  if (range === null) throw new Error('Select at least one cell and try again.');

  const sampledRange = range.offset(
    0,
    0,
    Math.min(range.getNumRows(), SAMPLE_ROW_LIMIT),
    Math.min(range.getNumColumns(), SAMPLE_COLUMN_LIMIT),
  );
  const sampleValues = sampledRange
    .getDisplayValues()
    .map((row) => row.map((value) => value.slice(0, 120)));

  return {
    spreadsheetTitle: spreadsheet.getName(),
    sheetTitle: sheet.getName(),
    rangeA1: range.getA1Notation(),
    rowCount: range.getNumRows(),
    columnCount: range.getNumColumns(),
    sampleValues,
  };
}
