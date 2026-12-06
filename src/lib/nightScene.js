// Draws the street illustration for "Seeing in the dark". It is a drawing, not a photo and not a result.
// Right of the divider: the daytime street with segmentation colours laid over it (what a model should output).
// Left of the divider: the same street darkened, with grain (sensor noise) and a lamp glow.

// Cityscapes palette: the standard colours researchers use for each label in street scenes.
const PALETTE = {
  sky: '#4682b4',
  building: '#464646',
  road: '#804080',
  walk: '#f423e8',
  car: '#00008e',
  person: '#dc143c',
  veg: '#6b8e23',
  pole: '#999999',
};

// One setting per darkness level, L0 (day) to L4 (darkest).
export const DARKNESS = [0, 0.5, 0.68, 0.8, 0.9];
export const GRAIN = [0, 220, 440, 660, 880];

function roundRect(x, X, Y, W, H, r) {
  x.beginPath();
  if (x.roundRect) x.roundRect(X, Y, W, H, r);
  else x.rect(X, Y, W, H);
  x.fill();
}

/** Paints the street on canvas c. With mask = true each object is painted in its label colour instead. */
function paintScene(c, W, H, mask) {
  const x = c.getContext('2d');
  const col = (k, base) => (mask ? PALETTE[k] : base);
  x.fillStyle = col('sky', '#6f8fb0');
  x.fillRect(0, 0, W, H * 0.55);
  [[0, 0.18, 0.2], [0.17, 0.08, 0.16], [0.31, 0.26, 0.22], [0.52, 0.14, 0.18], [0.68, 0.22, 0.2], [0.86, 0.12, 0.16]].forEach(
    ([bx, by, bw]) => {
      x.fillStyle = col('building', '#8a847c');
      x.fillRect(bx * W, by * H, bw * W, H * 0.6 - by * H);
      if (!mask) {
        x.fillStyle = '#c9c1b2';
        for (let i = 0; i < 6; i++)
          for (let j = 0; j < 4; j++)
            x.fillRect(bx * W + 10 + (j * (bw * W - 20)) / 4, by * H + 12 + i * H * 0.06, (bw * W - 20) / 4 - 8, H * 0.028);
      }
    }
  );
  x.fillStyle = col('veg', '#5d7a3a');
  [[0.1, 0.55], [0.62, 0.55]].forEach(([tx, ty]) => {
    x.beginPath();
    x.arc(tx * W, ty * H - H * 0.07, H * 0.09, 0, 7);
    x.fill();
  });
  x.fillStyle = col('walk', '#b9b2a6');
  x.fillRect(0, H * 0.58, W, H * 0.08);
  x.fillStyle = col('road', '#55525a');
  x.fillRect(0, H * 0.66, W, H * 0.34);
  if (!mask) {
    x.fillStyle = '#e8e2d4';
    for (let i = 0; i < 8; i++) x.fillRect((i * W) / 7.5, H * 0.82, W / 16, 5);
  }
  x.fillStyle = col('pole', '#6a6660');
  x.fillRect(W * 0.47, H * 0.2, 5, H * 0.42);
  x.fillStyle = col('car', '#2d4f8a');
  roundRect(x, W * 0.22, H * 0.66, W * 0.24, H * 0.12, 8);
  roundRect(x, W * 0.26, H * 0.6, W * 0.14, H * 0.08, 8);
  if (!mask) {
    x.fillStyle = '#16161a';
    x.beginPath();
    x.arc(W * 0.27, H * 0.79, H * 0.035, 0, 7);
    x.arc(W * 0.41, H * 0.79, H * 0.035, 0, 7);
    x.fill();
  }
  x.fillStyle = col('person', '#b35a3c');
  x.beginPath();
  x.arc(W * 0.72, H * 0.5, H * 0.028, 0, 7);
  x.fill();
  x.fillRect(W * 0.72 - H * 0.022, H * 0.52, H * 0.044, H * 0.12);
}

/**
 * Creates a drawer for one canvas. The street and its label version are painted once per size
 * into off-screen canvases, so moving the divider only copies pictures, which is fast.
 */
export function createNightScene(canvas) {
  let day = null;
  let labels = null;
  let sw = 0;
  let sh = 0;

  /** split = divider position from 0 to 100, level = 0 to 4. Returns the divider position in pixels. */
  return function draw(split, level) {
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    if (W < 2 || H < 2) return 0;
    const d = Math.min(window.devicePixelRatio || 1, 1.5); // sharper on good screens, but capped to save work
    canvas.width = Math.round(W * d);
    canvas.height = Math.round(H * d);
    const x = canvas.getContext('2d');
    x.setTransform(d, 0, 0, d, 0, 0);
    if (W !== sw || H !== sh) {
      sw = W;
      sh = H;
      day = document.createElement('canvas');
      day.width = W;
      day.height = H;
      paintScene(day, W, H, false);
      labels = document.createElement('canvas');
      labels.width = W;
      labels.height = H;
      paintScene(labels, W, H, true);
    }
    const s = (split / 100) * W;
    // Whole frame: the day scene with the labels at 55% on top.
    x.drawImage(day, 0, 0);
    x.globalAlpha = 0.55;
    x.drawImage(labels, 0, 0);
    x.globalAlpha = 1;
    // Left part only: the day scene again, then darkened, grain and the lamp.
    x.save();
    x.beginPath();
    x.rect(0, 0, s, H);
    x.clip();
    x.drawImage(day, 0, 0);
    x.fillStyle = `rgba(3,4,10,${DARKNESS[level]})`;
    x.fillRect(0, 0, W, H);
    let g = 7; // fixed seed, so the grain does not flicker as the divider moves
    for (let i = 0; i < GRAIN[level]; i++) {
      g = (g * 16807) % 2147483647;
      const px = ((g % 1000) / 1000) * s;
      g = (g * 16807) % 2147483647;
      const py = ((g % 1000) / 1000) * H;
      x.fillStyle = `rgba(255,255,255,${(g % 80) / 1000})`;
      x.fillRect(px, py, 1.5, 1.5);
    }
    if (level) {
      x.fillStyle = 'rgba(255,210,140,.35)';
      x.beginPath();
      x.arc(W * 0.47 + 2, H * 0.2, H * 0.07, 0, 7);
      x.fill();
    }
    x.restore();
    return s;
  };
}
