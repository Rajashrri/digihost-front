
import { useEffect, useRef } from "react";

export function useInfinitePortfolio(enabled = true) {
  const viewportRef = useRef(null);
  const worldRef = useRef(null);

  const positionRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return;

    const viewport = viewportRef.current;
    const world = worldRef.current;

    if (!viewport || !world) return;

    let rafId = null;
    let pointer = null;
    let lastTime = 0;

    let tileWidth = 0;
    let tileHeight = 0;

    const position = positionRef.current;
    const target = targetRef.current;

    // Smoothness: higher = faster response
    const smoothing = 0.04;

    const wrap = (value, size) => {
      if (!size) return 0;
      return ((value % size) + size) % size;
    };

    // Measure actual tile dimensions
    const updateSize = () => {
      const tile = world.querySelector(".portfolio-tile");

      if (!tile) return;

      const newWidth = tile.offsetWidth;
      const newHeight = tile.offsetHeight;

      if (!newWidth || !newHeight) return;

      tileWidth = newWidth;
      tileHeight = newHeight;

      // Keep current position inside new boundaries
      position.x = wrap(position.x, tileWidth);
      position.y = wrap(position.y, tileHeight);

      target.x = position.x;
      target.y = position.y;
    };

    // Animation loop
    const render = (time) => {
      if (!lastTime) lastTime = time;

      const delta = Math.min(time - lastTime, 32);
      lastTime = time;

      const ease =
        1 - Math.pow(1 - smoothing, delta / 16.667);

      const dx = target.x - position.x;
      const dy = target.y - position.y;

      position.x += dx * ease;
      position.y += dy * ease;

      // Stop tiny floating point movements
      if (Math.abs(dx) < 0.015) {
        position.x = target.x;
      }

      if (Math.abs(dy) < 0.015) {
        position.y = target.y;
      }

      // Normalize both positions together
      if (tileWidth && Math.abs(position.x) > tileWidth * 2) {
        const offset =
          Math.trunc(position.x / tileWidth) * tileWidth;

        position.x -= offset;
        target.x -= offset;
      }

      if (tileHeight && Math.abs(position.y) > tileHeight * 2) {
        const offset =
          Math.trunc(position.y / tileHeight) * tileHeight;

        position.y -= offset;
        target.y -= offset;
      }

      const renderX = wrap(position.x, tileWidth);
      const renderY = wrap(position.y, tileHeight);

      const x = renderX - tileWidth;
      const y = renderY - tileHeight;

      // Update transform only when necessary
      const transform =
        `translate3d(${x}px, ${y}px, 0)`;

      if (world.style.transform !== transform) {
        world.style.transform = transform;
      }

      rafId = requestAnimationFrame(render);
    };

    // Wheel
    const onWheel = (e) => {
      e.preventDefault();

      let dx = e.deltaX;
      let dy = e.deltaY;

      if (e.deltaMode === 1) {
        dx *= 16;
        dy *= 16;
      } else if (e.deltaMode === 2) {
        dx *= viewport.clientWidth;
        dy *= viewport.clientHeight;
      }

      target.x -= dx;
      target.y -= dy;
    };

    // Drag start
    const onPointerDown = (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;

      if (e.target.closest(".read-more-btn")) return;

      pointer = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
      };

      viewport.setPointerCapture(e.pointerId);
    };

    // Drag movement
    const onPointerMove = (e) => {
      if (!pointer || pointer.id !== e.pointerId) return;

      const dx = e.clientX - pointer.x;
      const dy = e.clientY - pointer.y;

      target.x += dx;
      target.y += dy;

      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    // Drag end
    const onPointerUp = (e) => {
      if (!pointer || pointer.id !== e.pointerId) return;

      pointer = null;

      if (viewport.hasPointerCapture(e.pointerId)) {
        viewport.releasePointerCapture(e.pointerId);
      }
    };

    // Reset timing when tab becomes active
    const onVisibilityChange = () => {
      lastTime = 0;
    };

    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);

    resizeObserver.observe(viewport);
    resizeObserver.observe(world);

    viewport.addEventListener("wheel", onWheel, {
      passive: false,
    });

    viewport.addEventListener("pointerdown", onPointerDown);
    viewport.addEventListener("pointermove", onPointerMove);
    viewport.addEventListener("pointerup", onPointerUp);
    viewport.addEventListener("pointercancel", onPointerUp);
    viewport.addEventListener("lostpointercapture", onPointerUp);

    document.addEventListener(
      "visibilitychange",
      onVisibilityChange
    );

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);

      resizeObserver.disconnect();

      viewport.removeEventListener("wheel", onWheel);
      viewport.removeEventListener("pointerdown", onPointerDown);
      viewport.removeEventListener("pointermove", onPointerMove);
      viewport.removeEventListener("pointerup", onPointerUp);
      viewport.removeEventListener("pointercancel", onPointerUp);
      viewport.removeEventListener("lostpointercapture", onPointerUp);

      document.removeEventListener(
        "visibilitychange",
        onVisibilityChange
      );

      if (pointer && viewport.hasPointerCapture(pointer.id)) {
        viewport.releasePointerCapture(pointer.id);
      }

      pointer = null;
      lastTime = 0;
    };
  }, [enabled]);

  return {
    viewportRef,
    worldRef,
  };
}
