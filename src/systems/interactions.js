export function createInteractionSystem() {
  const interactables = [];
  return {
    add(object, callback) { interactables.push({ object, callback }); },
    getAll() { return [...interactables]; }
  };
}
