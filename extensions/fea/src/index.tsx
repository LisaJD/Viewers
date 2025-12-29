import { Types } from '@ohif/core';
import { id } from './id';
import getPanelModule from './getPanelModule';

/**
 * Minimal extension to host the FEA placeholder panel.
 */
const feaExtension: Types.Extensions.Extension = {
  id,
  getPanelModule,
};

export default feaExtension;
