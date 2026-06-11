// Canvas Assignment Sync - host-side glue.
// All sync logic lives in index.html (the iframe), which has access to the same
// PluginAPI bridge (including executeNodeScript on desktop). This file just wires
// up the buttons that open the Canvas panel so syncing is one click away.

function openCanvasPanel() {
  PluginAPI.showIndexHtmlAsView();
}

PluginAPI.registerHeaderButton({
  label: 'Canvas',
  icon: 'school',
  onClick: openCanvasPanel,
});

PluginAPI.registerSidePanelButton({
  label: 'Canvas',
  icon: 'school',
  onClick: openCanvasPanel,
});
