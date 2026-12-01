// One shared pointer position for the cursor follower, the hero tilt and the 3D crystal.
export const pointer = { x: -1, y: -1, seen: false };

let installed = false;
export function installPointer() {
  if (installed || typeof window === 'undefined') return;
  installed = true;
  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.seen = true;
    },
    { passive: true },
  );
}
