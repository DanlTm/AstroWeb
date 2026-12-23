// Liquid glass: bends what is behind the edges of every .glass element, like a real lens.
// Only Chromium can use an SVG filter as backdrop. Other browsers keep the CSS glass.
const EDGE = 26; // width in px of the curved edge
const BEND = 34; // how many px the edge moves the background

/** Image where red and green say how much each pixel moves in x and y. */
function lensMap(w: number, h: number, radius: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  const image = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - w / 2;
      const py = y + 0.5 - h / 2;
      const qx = Math.abs(px) - w / 2 + radius;
      const qy = Math.abs(py) - h / 2 + radius;
      const corner = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
      const inside = radius - corner - Math.min(Math.max(qx, qy), 0);
      const bend = Math.max(0, 1 - inside / EDGE) ** 2;
      const nx = corner ? Math.max(qx, 0) / corner : Number(qx > qy);
      const ny = corner ? Math.max(qy, 0) / corner : Number(qx <= qy);
      image.data.set([128 - 127 * bend * nx * Math.sign(px), 128 - 127 * bend * ny * Math.sign(py), 128, 255], (y * w + x) * 4);
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

/** Each color bends a little differently, so the edge shows a thin rainbow. */
function lensFilter(id: string, w: number, h: number, radius: number) {
  const colors = [1, 0.9, 0.8].map((k, i) => {
    const keep = [0, 1, 2].map((c) => [0, 1, 2, 3, 4].map((n) => Number(n === i && c === i)).join(" ")).join(" ");
    return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${2 * BEND * k}" xChannelSelector="R" yChannelSelector="G"/>
      <feColorMatrix values="${keep} 0 0 0 1 0" result="c${i}"/>`;
  });
  return `<filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}" color-interpolation-filters="sRGB">
    <feImage href="${lensMap(w, h, radius)}" x="0" y="0" width="${w}" height="${h}" result="map"/>${colors.join("")}
    <feBlend in="c0" in2="c1" mode="screen" result="c01"/><feBlend in="c01" in2="c2" mode="screen"/></filter>`;
}

const brands = (navigator as { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands;
if (brands?.some((b) => b.brand === "Chromium")) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("style", "position:absolute;width:0;height:0");
  document.body.append(svg);
  document.querySelectorAll<HTMLElement>(".glass").forEach((el, i) => {
    const holder = svg.appendChild(document.createElementNS(svg.namespaceURI, "g")) as SVGGElement;
    new ResizeObserver(() => {
      const [w, h] = [el.offsetWidth, el.offsetHeight];
      if (!w || !h) return;
      holder.innerHTML = lensFilter(`glass-${i}`, w, h, Math.min(parseFloat(getComputedStyle(el).borderRadius), h / 2));
      el.style.backdropFilter = `url(#glass-${i}) blur(var(--glass-blur, 1px)) var(--glass-light)`;
    }).observe(el);
  });
}
