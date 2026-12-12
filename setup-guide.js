(() => {
  const guide = document.querySelector('[data-setup-guide]');
  if (!guide) return;
  const tabs = [...guide.querySelectorAll('[role="tab"]')];
  const panels = [...guide.querySelectorAll('[role="tabpanel"]')];
  const dots = [...guide.querySelectorAll('.guide-dots i')];
  const next = guide.querySelector('[data-guide-next]');
  const live = guide.querySelector('[data-guide-live]');
  const names = ['Save the model file', 'Install the Android app', 'Open the app and chat'];
  let current = 0;
  function showStep(index, focus = false) {
    current = (index + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === current));
      tab.tabIndex = i === current ? 0 : -1;
    });
    panels.forEach((panel, i) => {
      panel.hidden = i !== current;
      panel.setAttribute('aria-hidden', String(i !== current));
      if (i === current) {
        panel.classList.remove('guide-panel-enter');
        void panel.offsetWidth;
        panel.classList.add('guide-panel-enter');
      }
    });
    dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
    live.textContent = `Step ${current + 1} of ${tabs.length}`;
    next.textContent = current === tabs.length - 1 ? 'Start again ↑' : 'Next step →';
    if (focus) tabs[current].focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => showStep(index));
    tab.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); showStep(current + 1, true); }
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); showStep(current - 1, true); }
      if (event.key === 'Home') { event.preventDefault(); showStep(0, true); }
      if (event.key === 'End') { event.preventDefault(); showStep(tabs.length - 1, true); }
    });
  });
  next.addEventListener('click', () => showStep(current + 1));
  showStep(0);
})();
