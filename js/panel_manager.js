// Panel Window Management: Resize, Minimize, Maximize & Restore
// Ensures the 3D scene is never permanently hidden behind any UI panel.

export function initPanelManager(onCanvasResize) {
  const rightPanel = document.getElementById('right-panel');
  const rightRestorePill = document.getElementById('right-restore-pill');
  const rightResizer = document.getElementById('right-resizer');
  const stepStrip = document.getElementById('step-strip');
  const circuitPanel = document.getElementById('circuit-panel');
  const chatPanel = document.getElementById('chatbot-panel');

  function setRightWidth(px) {
    const clamped = Math.max(310, Math.min(Math.round(window.innerWidth * 0.80), px));
    document.documentElement.style.setProperty('--right-panel-w', `${clamped}px`);
    if (onCanvasResize) onCanvasResize();
  }

  // Right Workspace Console: Minimize, Maximize, Drag-Resize
  document.getElementById('btn-min-right').addEventListener('click', () => {
    rightPanel.classList.add('hidden');
    rightPanel.classList.remove('maximized');
    document.body.classList.add('right-minimized');
    rightRestorePill.classList.remove('hidden');
    if (onCanvasResize) onCanvasResize();
  });

  rightRestorePill.addEventListener('click', () => {
    rightPanel.classList.remove('hidden');
    document.body.classList.remove('right-minimized');
    rightRestorePill.classList.add('hidden');
    if (onCanvasResize) onCanvasResize();
  });

  document.getElementById('btn-max-right').addEventListener('click', (e) => {
    const isMax = rightPanel.classList.toggle('maximized');
    e.target.textContent = isMax ? '❐' : '□';
    document.documentElement.style.setProperty('--right-panel-w', isMax ? 'min(880px, 78vw)' : (rightPanel.dataset.customW || '470px'));
    if (onCanvasResize) onCanvasResize();
  });

  // Left-edge drag resizer on Right Panel
  let resizingRight = false;
  rightResizer.addEventListener('pointerdown', (e) => {
    resizingRight = true;
    rightPanel.classList.remove('maximized');
    document.getElementById('btn-max-right').textContent = '□';
    rightResizer.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  window.addEventListener('pointermove', (e) => {
    if (!resizingRight) return;
    const newW = window.innerWidth - e.clientX;
    rightPanel.dataset.customW = `${Math.max(310, Math.min(Math.round(window.innerWidth * 0.8), newW))}px`;
    setRightWidth(newW);
  });
  window.addEventListener('pointerup', () => {
    resizingRight = false;
  });

  // Helper for floating left panels + chatbot (Minimize, Maximize, Corner Resize)
  function wireFloatingPanel(panel, minBtnId, maxBtnId, onToggleCollapse) {
    const minBtn = document.getElementById(minBtnId);
    const maxBtn = document.getElementById(maxBtnId);
    if (minBtn) {
      minBtn.addEventListener('click', () => {
        const col = panel.classList.toggle('collapsed');
        panel.classList.remove('maximized');
        minBtn.textContent = col ? '+' : '−';
        if (maxBtn) maxBtn.textContent = '□';
        if (onToggleCollapse) onToggleCollapse(col);
      });
    }
    if (maxBtn) {
      maxBtn.addEventListener('click', () => {
        panel.classList.remove('collapsed');
        if (minBtn) minBtn.textContent = '−';
        const isMax = panel.classList.toggle('maximized');
        maxBtn.textContent = isMax ? '❐' : '□';
        if (onToggleCollapse) onToggleCollapse(false);
      });
    }
  }

  wireFloatingPanel(stepStrip, 'btn-min-strip', 'btn-max-strip', (collapsed) => {
    // Shift circuit panel up when step-strip is minimized so there's zero wasted space!
    if (circuitPanel) {
      circuitPanel.style.top = collapsed ? '122px' : `${stepStrip.offsetTop + stepStrip.offsetHeight + 10}px`;
    }
  });
  wireFloatingPanel(circuitPanel, 'btn-min-circuit', 'btn-max-circuit');
  wireFloatingPanel(chatPanel, 'btn-min-chat', 'btn-max-chat');

  // Corner Drag-Resize for step-strip, circuit-panel, chatbot-panel
  let activeResize = null;
  document.querySelectorAll('.resize-corner[data-resize]').forEach(handle => {
    handle.addEventListener('pointerdown', (e) => {
      const target = document.getElementById(handle.dataset.resize);
      if (!target) return;
      target.classList.remove('maximized');
      const rect = target.getBoundingClientRect();
      activeResize = {
        el: target,
        startX: e.clientX,
        startY: e.clientY,
        startW: rect.width,
        startH: rect.height
      };
      handle.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
  });

  window.addEventListener('pointermove', (e) => {
    if (!activeResize) return;
    const dw = e.clientX - activeResize.startX;
    const dh = e.clientY - activeResize.startY;
    const nw = Math.max(240, Math.min(window.innerWidth * 0.65, activeResize.startW + dw));
    const nh = Math.max(110, Math.min(window.innerHeight * 0.80, activeResize.startH + dh));
    activeResize.el.style.width = `${nw}px`;
    if (activeResize.el.id === 'chatbot-panel') {
      activeResize.el.style.height = `${nh}px`;
    } else if (activeResize.el.id === 'step-strip' && circuitPanel) {
      circuitPanel.style.top = `${activeResize.el.offsetTop + activeResize.el.offsetHeight + 10}px`;
    }
  });

  window.addEventListener('pointerup', () => {
    activeResize = null;
  });

  return {
    resetRightPanel() {
      rightPanel.classList.remove('hidden', 'maximized');
      document.body.classList.remove('right-minimized');
      rightRestorePill.classList.add('hidden');
      document.getElementById('btn-max-right').textContent = '□';
      if (onCanvasResize) onCanvasResize();
    },
    syncCircuitPosition() {
      if (!stepStrip.classList.contains('hidden') && !circuitPanel.classList.contains('hidden')) {
        circuitPanel.style.top = `${stepStrip.offsetTop + stepStrip.offsetHeight + 10}px`;
      }
    }
  };
}
