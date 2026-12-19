(() => {
  'use strict';
  const form = document.querySelector('#evidence');
  const panel = document.querySelector('#result');
  const verdict = document.querySelector('#verdict');
  const meaning = document.querySelector('#meaning');
  const issues = document.querySelector('#issues');
  function render() {
    const { status, verdict: title, meaning: summary, issues: open } =
      window.GoLiveCheck.evaluate(Object.fromEntries(new FormData(form)));
    panel.dataset.status = status;
    verdict.textContent = title;
    meaning.textContent = summary;
    issues.replaceChildren(...(open.length ? open : ['None in this example.']).map(text => {
      const item = document.createElement('li');
      item.textContent = text;
      return item;
    }));
  }
  form.addEventListener('change', render);
  form.addEventListener('reset', () => setTimeout(render, 0));
  render();
})();
