import { useEffect, useRef } from "react";
import { createParticles } from "./hero-particle-field";

type Point = { x: number; y: number };
type CreateRenderer = typeof import("./hero-particle-renderer").createWebGLParticles;

function mountParticles(layer: HTMLDivElement, createWebGLParticles?: CreateRenderer) {
  const hero = layer.parentElement;
  if (!hero) return;

  const canvas = document.createElement("canvas");
  let renderer: ReturnType<CreateRenderer> = null;
  try {
    renderer = createWebGLParticles?.(canvas) ?? null;
  } catch {
    // Some browsers expose WebGL2 but cannot initialize a renderer.
  }
  const surface = renderer ? canvas : document.createElement("canvas");
  const fallback = renderer ? null : surface.getContext("2d");
  layer.append(surface);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const hover = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
  let pointer: Point | undefined;
  let center: Point | undefined;
  let strength = 0;
  let frame = 0;
  let previousTime = 0;

  function render() {
    renderer?.draw(center?.x ?? 0, center?.y ?? 0, strength);
  }

  function animate(time: number) {
    frame = 0;
    const elapsed = previousTime ? Math.min(time - previousTime, 32) : 16;
    previousTime = time;

    if (pointer) {
      const follow = 1 - Math.exp(-elapsed / 32);
      center ??= { ...pointer };
      center.x += (pointer.x - center.x) * follow;
      center.y += (pointer.y - center.y) * follow;
      if (Math.abs(pointer.x - center.x) < 0.2) center.x = pointer.x;
      if (Math.abs(pointer.y - center.y) < 0.2) center.y = pointer.y;
      strength += (1 - strength) * (1 - Math.exp(-elapsed / 55));
      if (strength > 0.995) strength = 1;
      if (strength < 1 || center.x !== pointer.x || center.y !== pointer.y) schedule();
    } else if (center) {
      strength *= Math.exp(-elapsed / 68);
      if (strength > 0.005) {
        schedule();
      } else {
        center = undefined;
        strength = 0;
      }
    }

    render();
    if (!frame) previousTime = 0;
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(animate);
  }

  function move(event: PointerEvent) {
    if (!renderer || event.pointerType !== "mouse" || reducedMotion.matches || !hover.matches) return;
    const rect = layer.getBoundingClientRect();
    pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    schedule();
  }

  function leave() {
    pointer = undefined;
    if (center || frame) schedule();
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    strength = 0;
    pointer = undefined;
    center = undefined;
  }

  function stop() {
    reset();
    render();
  }

  const observer = new ResizeObserver(([{ contentRect: { width, height } }]) => {
    if (!width || !height) return;
    reset();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(5_000_000 / (width * height)));
    if (renderer) {
      renderer.resize(width, height, pixelRatio);
    } else if (fallback) {
      surface.width = Math.ceil(width * pixelRatio);
      surface.height = Math.ceil(height * pixelRatio);
      fallback.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      for (const { x, y, radius, color: [red, green, blue, opacity] } of createParticles(width, height)) {
        fallback.fillStyle = `rgba(${red}, ${green}, ${blue}, ${opacity})`;
        fallback.beginPath();
        fallback.arc(x, y, radius, 0, 2 * Math.PI);
        fallback.fill();
      }
    }
  });

  observer.observe(layer);
  canvas.addEventListener("webglcontextrestored", stop);
  hero.addEventListener("pointermove", move, { passive: true });
  hero.addEventListener("pointerleave", leave);
  hero.addEventListener("pointercancel", leave);
  window.addEventListener("scroll", leave, { passive: true });
  window.addEventListener("blur", stop);
  reducedMotion.addEventListener("change", stop);
  hover.addEventListener("change", stop);

  return () => {
    observer.disconnect();
    canvas.removeEventListener("webglcontextrestored", stop);
    hero.removeEventListener("pointermove", move);
    hero.removeEventListener("pointerleave", leave);
    hero.removeEventListener("pointercancel", leave);
    window.removeEventListener("scroll", leave);
    window.removeEventListener("blur", stop);
    reducedMotion.removeEventListener("change", stop);
    hover.removeEventListener("change", stop);
    reset();
    renderer?.dispose();
    surface.remove();
  };
}

export function HeroParticles() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    if (!layer) return;

    let active = true;
    let cleanup: (() => void) | undefined;
    void import("./hero-particle-renderer").then(
      ({ createWebGLParticles }) => { if (active) cleanup = mountParticles(layer, createWebGLParticles); },
      () => { if (active) cleanup = mountParticles(layer); },
    );

    return () => {
      active = false;
      cleanup?.();
    };
  }, []);

  return <div ref={ref} className="hero-particles" aria-hidden="true" />;
}
