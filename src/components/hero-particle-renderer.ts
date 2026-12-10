import {
  BufferGeometry,
  Camera,
  Float32BufferAttribute,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from "three";
import { createParticles } from "./hero-particle-field";

const lightRadius = 160;

const vertexShader = /* glsl */ `
  attribute float radius;
  attribute vec4 tint;
  uniform vec2 viewport;
  uniform vec2 pointer;
  uniform float strength;
  uniform float reach;
  uniform float pixelRatio;
  varying vec4 particleColor;
  varying float edge;

  void main() {
    vec2 toPointer = pointer - position.xy;
    vec2 offset = toPointer / reach;
    float falloff = max(0.0, 1.0 - dot(offset, offset));
    float light = strength * falloff * falloff;
    vec2 drawnPosition = position.xy + toPointer * (0.10 * light);
    vec2 clip = drawnPosition / viewport * 2.0 - 1.0;
    gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);

    float diameter = 2.0 * radius * pixelRatio;
    gl_PointSize = diameter + 1.0;
    edge = 0.5 * diameter / gl_PointSize;

    vec3 color = mix(tint.rgb, vec3(0.83, 0.90, 1.0), 0.62 * light);
    // Keep the response inside the visible wave as it fades into the background.
    float visible = smoothstep(0.0, 0.16, tint.a);
    float opacity = mix(tint.a, 1.0, 0.68 * light * visible);
    particleColor = vec4(color, opacity);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec4 particleColor;
  varying float edge;

  void main() {
    float distanceFromCenter = length(gl_PointCoord - 0.5);
    float feather = 0.5 - edge;
    float coverage = 1.0 - smoothstep(max(0.0, edge - feather), 0.5, distanceFromCenter);
    gl_FragColor = vec4(particleColor.rgb, particleColor.a * coverage);
  }
`;

export function createWebGLParticles(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", { alpha: true, powerPreference: "low-power" });
  if (!context) return null;

  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  const camera = new Camera();
  const scene = new Scene();
  const uniforms = {
    viewport: { value: new Vector2() },
    pointer: { value: new Vector2() },
    strength: { value: 0 },
    reach: { value: lightRadius },
    pixelRatio: { value: 1 },
  };
  const material = new ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true, depthTest: false, depthWrite: false });
  const points = new Points(new BufferGeometry(), material);
  points.frustumCulled = false;
  scene.add(points);

  return {
    resize(width: number, height: number, pixelRatio: number) {
      const positions: number[] = [];
      const radii: number[] = [];
      const colors: number[] = [];
      for (const { x, y, radius, color: [red, green, blue, opacity] } of createParticles(width, height)) {
        positions.push(x, y, 0);
        radii.push(radius);
        colors.push(red / 255, green / 255, blue / 255, opacity);
      }

      points.geometry.dispose();
      points.geometry = new BufferGeometry();
      points.geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
      points.geometry.setAttribute("radius", new Float32BufferAttribute(radii, 1));
      points.geometry.setAttribute("tint", new Float32BufferAttribute(colors, 4));
      uniforms.viewport.value.set(width, height);
      uniforms.reach.value = Math.min(lightRadius, width * 0.28);
      uniforms.pixelRatio.value = pixelRatio;
      renderer.setDrawingBufferSize(width, height, pixelRatio);
      uniforms.strength.value = 0;
      renderer.render(scene, camera);
    },
    draw(x: number, y: number, strength: number) {
      uniforms.pointer.value.set(x, y);
      uniforms.strength.value = strength;
      renderer.render(scene, camera);
    },
    dispose() {
      points.geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
