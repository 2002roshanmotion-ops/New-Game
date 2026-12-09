export function createMenu({ status }) {
  window.addEventListener('keydown', event => {
    if (event.key.toLowerCase() === 'h' && status) {
      status.hidden = !status.hidden;
    }
  });
}
