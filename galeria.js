const panels = Array.from(document.querySelectorAll('.acordeon > .panel'));

for (const selectedPanel of panels) {
  selectedPanel.addEventListener('click', () => {
    const shouldExpand = selectedPanel.getAttribute('aria-pressed') !== 'true';

    for (const panel of panels) {
      panel.setAttribute('aria-pressed', String(panel === selectedPanel && shouldExpand));
    }
  });
}
