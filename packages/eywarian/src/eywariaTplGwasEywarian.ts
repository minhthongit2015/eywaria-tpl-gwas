// The narrow subpath, not the package root: the root index reaches the agent
// and tool runtimes, which drag the MCP SDK and its Node-only dependencies
// into a browser bundle that never runs any of them - and the build fails on
// `child_process` rather than on anything this app wrote.
import { defineEywarian } from '@eywaria/eywarian-core/define';
import {
  eywariaTplGwasEywarianAPI,
  type EywariaTplGwasEywarianAPI,
} from './EywariaTplGwasEywarianAPI.js';

export interface EywariaTplGwasPrivateFields {
  templateId: string;
}

export const eywariaTplGwasRuntimeSummary = {
  id: 'eywaria-tpl-gwas',
  name: 'Eywaria Google Sheet',
  description: 'Sheets add-on that inspects the active range without reading unrelated files.',
} as const;

export const eywariaTplGwasDef = defineEywarian<
  EywariaTplGwasPrivateFields,
  EywariaTplGwasEywarianAPI
>({
  id: eywariaTplGwasRuntimeSummary.id,
  info: {
    name: eywariaTplGwasRuntimeSummary.name,
    description: eywariaTplGwasRuntimeSummary.description,
  },
  privateFields: {
    templateId: eywariaTplGwasRuntimeSummary.id,
  },
  api: eywariaTplGwasEywarianAPI,
  taskHandler: {
    // Not `async`: the contract returns a promise, and `Promise.resolve` says so
    // without claiming an await this handler does not have.
    handle(task) {
      return Promise.resolve({
        type: 'text' as const,
        data: `${eywariaTplGwasRuntimeSummary.id} received task: ${task.id}`,
      });
    },
  },
});
