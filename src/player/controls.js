export function createPlayerControls() {
  const keys = new Set();
  window.addEventListener('keydown', event => keys.add(event.key.toLowerCase()));
  window.addEventListener('keyup', event => keys.delete(event.key.toLowerCase()));
  return {
    getDirection() {
      const x = (keys.has('d') || keys.has('arrowright') ? 1 : 0) - (keys.has('a') || keys.has('arrowleft') ? 1 : 0);
      const z = (keys.has('s') || keys.has('arrowdown') ? 1 : 0) - (keys.has('w') || keys.has('arrowup') ? 1 : 0);
      const length = Math.hypot(x, z) || 1;
      return { x: x / length, z: z / length };
    }
  };
}
