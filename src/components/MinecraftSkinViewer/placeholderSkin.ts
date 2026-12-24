/** A flat mannequin with a "?" face. It deliberately resembles nobody's skin. */
export function placeholderSkin(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const g = canvas.getContext('2d')!;
  const fill = (colour: string, x: number, y: number, w: number, h: number) => {
    g.fillStyle = colour;
    g.fillRect(x, y, w, h);
  };
  // Base layer areas of a 64x64 skin; the overlay areas stay transparent.
  fill('#4a3575', 0, 0, 32, 16); // head
  fill('#3a2a5e', 0, 16, 56, 16); // right leg, body, right arm
  fill('#3a2a5e', 16, 48, 32, 16); // left leg, left arm
  // "?" on the front of the head (8,8 to 16,16).
  for (const [x, y, w, h] of [[10, 9, 4, 1], [13, 10, 1, 2], [12, 12, 1, 1], [11, 12, 1, 2], [11, 15, 1, 1]]) {
    fill('#f4f4f7', x, y, w, h);
  }
  return canvas;
}
