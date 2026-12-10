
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

    let width = viewport.clientWidth;
    let height = viewport.clientHeight;

    let rafId;
    let pointer = null;

    const smoothness = 0.035;

    const wrap = (value, size) => {
      return size > 0
        ? ((value % size) + size) % size
        : 0;
    };

    const updateSize = () => {
      const newWidth = viewport.clientWidth;
      const newHeight = viewport.clientHeight;

      if (!newWidth || !newHeight) return;

      width = newWidth;
      height = newHeight;
    };

    // SMOOTH INFINITE RENDER
    const render = () => {
      const position = positionRef.current;
      const target = targetRef.current;

      const dx = target.x - position.x;
      const dy = target.y - position.y;

      position.x += dx * smoothness;
      position.y += dy * smoothness;

      // Avoid tiny floating-point movement
      if (Math.abs(dx) < 0.01) {
        position.x = target.x;
      }

      if (Math.abs(dy) < 0.01) {
        position.y = target.y;
      }

      // Wrap only for rendering
      const renderX = wrap(position.x, width);
      const renderY = wrap(position.y, height);

      world.style.transform =
        `translate3d(${renderX - width}px, ${renderY - height}px, 0)`;

      rafId = requestAnimationFrame(render);
    };

    // MOUSE WHEEL + TRACKPAD
    const onWheel = (e) => {
      e.preventDefault();

      targetRef.current.x -= e.deltaX;
      targetRef.current.y -= e.deltaY;
    };

    // DRAG START
    const onPointerDown = (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") {
        return;
      }

      if (e.target.closest(".read-more-btn")) {
        return;
      }

      pointer = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
      };

      viewport.setPointerCapture(e.pointerId);
    };

    // DRAG MOVE
    const onPointerMove = (e) => {
      if (!pointer || pointer.id !== e.pointerId) {
        return;
      }

      const dx = e.clientX - pointer.x;
      const dy = e.clientY - pointer.y;

      targetRef.current.x += dx;
      targetRef.current.y += dy;

      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    // DRAG END
    const onPointerUp = (e) => {
      if (pointer && pointer.id === e.pointerId) {
        pointer = null;
      }
    };

    updateSize();

    window.addEventListener("resize", updateSize);

    viewport.addEventListener("wheel", onWheel, {
      passive: false,
    });

    viewport.addEventListener("pointerdown", onPointerDown);
    viewport.addEventListener("pointermove", onPointerMove);
    viewport.addEventListener("pointerup", onPointerUp);
    viewport.addEventListener("pointercancel", onPointerUp);

    rafId = requestAnimationFrame(render);

    // CLEANUP
    return () => {
      cancelAnimationFrame(rafId);

      window.removeEventListener("resize", updateSize);

      viewport.removeEventListener("wheel", onWheel);
      viewport.removeEventListener("pointerdown", onPointerDown);
      viewport.removeEventListener("pointermove", onPointerMove);
      viewport.removeEventListener("pointerup", onPointerUp);
      viewport.removeEventListener("pointercancel", onPointerUp);

      pointer = null;
    };
  }, [enabled]);

  return {
    viewportRef,
    worldRef,
  };
}
