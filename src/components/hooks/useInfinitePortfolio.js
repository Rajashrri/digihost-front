
import { useEffect, useRef } from "react";

export function useInfinitePortfolio(enabled = true) {
  const viewportRef = useRef(null);
  const worldRef = useRef(null);

  const positionRef = useRef({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    if (!enabled) return;

    const viewport = viewportRef.current;
    const world = worldRef.current;

    if (!viewport || !world) return;

    let width = viewport.clientWidth;
    let height = viewport.clientHeight;

    let rafId;
    let pointer = null;

    const wrap = (value, size) => {
      return size ? ((value % size) + size) % size : 0;
    };

    const updateSize = () => {
      width = viewport.clientWidth;
      height = viewport.clientHeight;
    };

    const render = () => {
      const { x, y } = positionRef.current;

      world.style.transform =
        `translate3d(${x - width}px, ${y - height}px, 0)`;

      rafId = requestAnimationFrame(render);
    };

    const onPointerDown = (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;

      // Don't start dragging from the Read More button.
      if (e.target.closest(".read-more-btn")) return;

      pointer = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
      };

      viewport.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e) => {
      if (!pointer || pointer.id !== e.pointerId) return;

      const dx = e.clientX - pointer.x;
      const dy = e.clientY - pointer.y;

      positionRef.current.x = wrap(
        positionRef.current.x + dx,
        width
      );

      positionRef.current.y = wrap(
        positionRef.current.y + dy,
        height
      );

      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const onPointerUp = (e) => {
      if (pointer && pointer.id === e.pointerId) {
        pointer = null;
      }
    };

    updateSize();

    window.addEventListener("resize", updateSize);

    viewport.addEventListener("pointerdown", onPointerDown);
    viewport.addEventListener("pointermove", onPointerMove);
    viewport.addEventListener("pointerup", onPointerUp);
    viewport.addEventListener("pointercancel", onPointerUp);

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);

      window.removeEventListener("resize", updateSize);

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
