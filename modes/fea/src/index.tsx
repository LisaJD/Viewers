import i18n from 'i18next';
import {
  cornerstone,
  extensionDependencies as basicExtensionDependencies,
  isValidMode as basicIsValidMode,
  NON_IMAGE_MODALITIES,
  ohif,
  sopClassHandlers as basicSopClassHandlers,
} from '@ohif/mode-basic';
import { id } from './id';
import initToolGroups from './initToolGroups';
import toolbarButtons from './toolbarButtons';

const extensionDependencies = {
  ...basicExtensionDependencies,
  '@ohif/extension-fea': '3.12.0-beta.113',
};

const feaRoute = {
  path: 'template',
  layoutTemplate: () => ({
    id: ohif.layout,
    props: {
      leftPanels: [ohif.thumbnailList],
      leftPanelResizable: true,
      rightPanels: ['@ohif/extension-fea.panelModule.feaPanel'],
      rightPanelResizable: true,
      viewports: [
        {
          namespace: cornerstone.viewport,
          displaySetsToDisplay: [ohif.sopClassHandler],
        },
      ],
    },
  }),
};

function modeFactory({ modeConfiguration }) {
  return {
    id,
    routeName: 'fea',
    displayName: i18n.t('Modes:FEA Overlay'),
    onModeEnter: ({ servicesManager, extensionManager, commandsManager }: withAppTypes) => {
      const { measurementService, toolbarService, toolGroupService, syncGroupService } =
        servicesManager.services;

      measurementService.clearMeasurements();
      syncGroupService.destroy();
      toolGroupService.destroy();

      initToolGroups(extensionManager, toolGroupService, commandsManager);

      toolbarService.register(toolbarButtons);
      toolbarService.updateSection(toolbarService.sections.primary, [
        'WindowLevel',
        'Pan',
        'Zoom',
      ]);
    },
    onModeExit: ({ servicesManager }: withAppTypes) => {
      const {
        toolGroupService,
        syncGroupService,
        cornerstoneViewportService,
        uiDialogService,
        uiModalService,
      } = servicesManager.services;

      uiDialogService.hideAll();
      uiModalService.hide();
      toolGroupService.destroy();
      syncGroupService.destroy();
      cornerstoneViewportService.destroy();
    },
    validationTags: {
      study: [],
      series: [],
    },
    isValidMode: basicIsValidMode,
    routes: [feaRoute],
    extensions: extensionDependencies,
    hangingProtocol: 'default',
    sopClassHandlers: basicSopClassHandlers,
    toolbarButtons,
    nonModeModalities: NON_IMAGE_MODALITIES,
  };
}

const mode = {
  id,
  modeFactory,
  extensionDependencies,
};

export default mode;
