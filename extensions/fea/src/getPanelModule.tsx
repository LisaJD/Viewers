import React from 'react';

const PanelPlaceholder: React.FC = () => {
  return (
    <div className="p-4 space-y-2 text-white">
      <h3 className="text-lg font-semibold">FEA Overlay (Preview)</h3>
      <p className="text-sm text-gray-300">
        Placeholder panel for finite element overlay controls (loader, opacity, probe, ROI stats).
      </p>
      <p className="text-xs text-gray-400">
        Bolt 1 adds the shell only; functional controls will land in later bolts.
      </p>
    </div>
  );
};

export default function getPanelModule() {
  return [
    {
      name: 'feaPanel',
      iconName: 'list-bullets',
      iconLabel: 'FEA',
      label: 'FEA',
      component: PanelPlaceholder,
    },
  ];
}
