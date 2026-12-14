import { describe, expect, it } from 'vitest';
import { eywarianId } from '@eywaria/eywarian-core';
import { eywariaTplGwasCoreAPI } from '@eywaria-tpl-gwas/core';
import {
  eywariaTplGwasDef,
  eywariaTplGwasEywarianAPI,
  eywariaTplGwasRuntimeSummary,
} from '@eywaria-tpl-gwas/eywarian';
import type { WorkspaceAddonContext } from '@eywaria-libs/google-workspace-addon';

describe('eywariaTplGwas definition', () => {
  it('should declare a stable id and a described identity', () => {
    expect(eywariaTplGwasDef.id).toBe(eywarianId(eywariaTplGwasRuntimeSummary.id));
    expect(eywariaTplGwasDef.info.name).toBeTruthy();
    expect(eywariaTplGwasDef.info.description).toBeTruthy();
  });

  it('should hand the server the same API object the definition carries', () => {
    expect(eywariaTplGwasDef.api).toBe(eywariaTplGwasEywarianAPI);
  });

  it('should render cards through the same core instance the add-on renders from', () => {
    // `satisfies`, not a bare literal: `hostApp` and `platform` are unions, and
    // a widened `string` is the reason this fixture stopped type-checking.
    const context = {
      hostApp: 'SHEETS',
      platform: 'WEB',
      parameters: {},
      formInputs: {},
    } satisfies WorkspaceAddonContext;

    expect(eywariaTplGwasEywarianAPI.core.createHomeCard(context)).toEqual(
      eywariaTplGwasCoreAPI.createHomeCard(context),
    );
  });
});
