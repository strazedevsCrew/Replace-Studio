'use strict';

(() => {
  const title = document.querySelector('.title-logo');
  const titleSvg = title.querySelector('svg');
  const titleSize = titleSvg.viewBox.baseVal.width;
  const logo = titleSvg.querySelector('path');
  const outline = new Path2D(logo.getAttribute('d'));
  const fillRule = logo.getAttribute('fill-rule');
  const { x: left, y: top, width, height } = logo.getBBox();
  const centerX = left + width / 2;
  const centerY = top + height / 2;
  const glyphs = '.:+*#/{}%&@';
  function createGlyphLogo(canvas, spacing) {
    const context = canvas.getContext('2d');
    if (!context) return null;

    const cells = [];
    const stepX = 5 * spacing;
    const stepY = 7 * spacing;
    const columns = Math.floor(width / (2 * stepX));
    const rows = Math.floor(height / (2 * stepY));
    for (let row = -rows; row <= rows; row++) {
      for (let column = -columns; column <= columns; column++) {
        const x = column * stepX;
        const y = row * stepY;
        if (!context.isPointInPath(outline, centerX + x, centerY + y, fillRule)) continue;
        const noise = Math.sin((x + 180) * 12.9898 + (y + 180) * 78.233) * 43758.5453;
        const grain = noise - Math.floor(noise);
        const glyph = glyphs[Math.floor((.42 + grain * .38) * glyphs.length)];
        cells.push({ x, y, glyph, grain });
      }
    }

    return (size, pixels, color) => {
      if (canvas.width !== pixels || canvas.height !== pixels) canvas.width = canvas.height = pixels;
      const scale = pixels / size;
      context.setTransform(scale, 0, 0, scale, pixels / 2, pixels / 2);
      context.clearRect(-size / 2, -size / 2, size, size);
      context.font = `${8 * spacing}px Consolas, monospace`;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillStyle = color;
      for (const { x, y, glyph, grain } of cells) {
        context.globalAlpha = .62 + grain * .14;
        context.fillText(glyph, x, y);
      }
    };
  }

  const titleCanvas = title.querySelector('canvas');
  // Use a coarser grid so the glyphs remain visible at title-bar scale.
  const drawTitle = createGlyphLogo(titleCanvas, 2.5);
  if (!drawTitle) return;

  function refreshTitle() {
    const pixels = Math.round(title.clientWidth * devicePixelRatio);
    if (!pixels) return;
    drawTitle(titleSize, pixels, getComputedStyle(title).color);
    titleCanvas.hidden = false;
    title.classList.add('has-glyphs');
  }
  requestAnimationFrame(refreshTitle);
  window.addEventListener('preferences-applied', refreshTitle);
  window.addEventListener('resize', refreshTitle);
  matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => queueMicrotask(refreshTitle));
})();
