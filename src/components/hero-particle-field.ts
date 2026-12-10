type Particle = {
  x: number;
  y: number;
  radius: number;
  color: [red: number, green: number, blue: number, opacity: number];
};

const TAU = 2 * Math.PI;

export function createParticles(width: number, height: number): Particle[] {
  const compact = width < 768;
  const rows = compact ? 68 : 85;
  const horizon = height * (compact ? 0.23 : 0.235);
  const particles: Particle[] = [];

  for (let row = 0; row < rows; row++) {
    // Perspective compresses rows at the horizon and opens the grid toward the bottom.
    const depth = Math.expm1(2.1 * row / (rows - 1)) / Math.expm1(2.1);
    const spacing = Math.max(width / 240, compact ? 4.6 + 11 * depth : 6.2 + 13.5 * depth);
    const columns = Math.ceil((width / 2 + 45) / spacing);
    const spread = Math.max(width, 390);
    const radius = compact ? 0.48 + 1.8 * depth : 0.62 + 2.29 * depth;
    const fadeIn = Math.min(1, 0.32 + depth * 8);
    const fadeOut = Math.min(1, (1 - depth) / 0.14);

    for (let column = -columns; column <= columns; column++) {
      const baseX = width / 2 + column * spacing;
      const across = baseX / spread;
      const phase = across * TAU - depth * 5.5;
      const wave = Math.sin(phase);
      const bend = Math.sin(phase + Math.PI / 2);
      const x = baseX + bend * (compact ? 12 : 26) * (0.25 + 0.75 * depth);
      if (x < -4 || x > width + 4) continue;

      const y = horizon + depth * (height - horizon) + wave * (compact ? 12 : 25);
      const blue = Math.max(0, Math.min(1, across + 0.12 * wave));
      const red = Math.round(163 - 51 * blue);
      const green = Math.round(150 + 5 * blue);
      const opacity = (0.19 + 0.36 * depth + 0.09 * Math.sin(depth * 13 - phase)) * fadeIn * fadeOut;
      particles.push({ x, y, radius, color: [red, green, Math.round(238 - 10 * blue), opacity] });
    }
  }

  return particles;
}

