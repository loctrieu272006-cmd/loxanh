/* Bản đồ lô: ảnh nền có sẵn trong web, nên xem được cả khi không tải được bản đồ bên ngoài.
   Khi chạy trên web riêng (GitHub Pages), ảnh Esri nét hơn sẽ tự phủ lên trên. */
const chieu = ([la, lo]) => [(lo + 180) / 360, (1 - Math.asinh(Math.tan(la * Math.PI / 180)) / Math.PI) / 2];
const giaiChieu = ([x, y]) => [+(Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) * 180 / Math.PI).toFixed(6), +(x * 360 - 180).toFixed(6)];
/* diện tích (ha) của một ranh lô */
const dienTich = g => { if (g.length < 3) return 0; const k = Math.cos(g[0][0] * Math.PI / 180) * 111320, q = g.map(([a, b]) => [(b - g[0][1]) * k, (a - g[0][0]) * 110740]); return Math.abs(q.reduce((s, p, i) => { const n = q[(i + 1) % q.length]; return s + p[0] * n[1] - n[0] * p[1] }, 0)) / 2e4 };
const tam = g => [g.reduce((a, p) => a + p[0], 0) / g.length, g.reduce((a, p) => a + p[1], 0) / g.length];
const trongRanh = ([la, lo], g) => g.reduce((c, a, i) => { const b = g[(i + g.length - 1) % g.length]; return (a[0] > la) !== (b[0] > la) && lo < (b[1] - a[1]) * (la - a[0]) / (b[0] - a[0]) + a[1] ? !c : c }, false);
const catCheo = g => { const s = (a, b, c) => Math.sign((b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1])), n = g.length; for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) { if (!i && j === n - 1) continue; const [a, b, c, d] = [g[i], g[i + 1], g[j], g[(j + 1) % n]]; if (s(a, b, c) * s(a, b, d) < 0 && s(c, d, a) * s(c, d, b) < 0) return true } return false };
const xaCua = p => Object.keys(RANH).find(k => trongRanh(p, RANH[k]));

/* o = khung chứa; h = {lo(): danh sách lô, chon(), mau(l), nhan(l), ve(): ranh đang vẽ hoặc null, onChon(id), onDiem(p), onKeo(i, p)} */
const BanDo = (o, h, xem) => {
  o.innerHTML = `<div class="nen"></div><div class="o-anh"></div><svg></svg><i class="tam"></i><div class="thuoc"></div>`;
  const [nen, oAnh, svg, , thuoc] = o.children, Z = xem || {c: chieu([22.4785, 104.115]), z: 12}, anh = {}, o1 = new Map();
  const mo = (() => { try { return self === top && location.protocol !== "file:" } catch { return false } })();
  for (const k in NEN) { const i = new Image(); i.src = NEN[k].anh; i.alt = ""; i.draggable = false; anh[k] = i; nen.append(i) }
  const W = () => 256 * 2 ** Z.z, kt = () => [o.clientWidth, o.clientHeight];
  const man = p => { const [x, y] = chieu(p), [w, t] = kt(), s = W(); return [(x - Z.c[0]) * s + w / 2, (y - Z.c[1]) * s + t / 2] };
  const dat = (x, y) => { const [w, t] = kt(), s = W(); return giaiChieu([Z.c[0] + (x - w / 2) / s, Z.c[1] + (y - t / 2) / s]) };
  const duong = g => g.map((p, i) => { const [x, y] = man(p); return (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1) }).join("");
  let toi = null;
  const ve = () => { const [w, t] = kt(); if (!w) return; const s = W();
    for (const k in NEN) { const b = NEN[k].b, [x0, y0] = man([b[2], b[1]]), [x1, y1] = man([b[0], b[3]]), e = anh[k]; e.style.cssText = `left:${x0}px;top:${y0}px;width:${x1 - x0}px;height:${y1 - y0}px` }
    if (mo) { const z = Math.min(18, Math.round(Z.z)), a = s / 2 ** z, L = Z.c[0] * s - w / 2, T = Z.c[1] * s - t / 2, can = new Set();
      for (let x = Math.floor(L / a); x * a < L + w; x++) for (let y = Math.floor(T / a); y * a < T + t; y++) { const k = `${z}/${y}/${x}`; can.add(k); let i = o1.get(k); if (!i) { i = new Image(); i.alt = ""; i.draggable = false; i.onload = () => { i.classList.add("ok"); const c = document.querySelector(".esri"); if (c) c.hidden = false }; i.src = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/" + k; o1.set(k, i); oAnh.append(i) } i.style.cssText = `left:${x * a - L}px;top:${y * a - T}px;width:${a + .5}px;height:${a + .5}px` }
      for (const [k, i] of o1) if (!can.has(k)) { i.remove(); o1.delete(k) } }
    const c = h.chon(), V = h.ve(), D = h.lo().slice().sort((a, b) => (a.id === c) - (b.id === c));
    let q = Object.values(RANH).map(r => `<path class="xa" d="${duong(r)}Z"/>`).join("");
    for (const l of D) { const P = l.g || (l.c ? [l.c] : null); if (!P) continue; const [x, y] = man(tam(P)), nho = !l.g || Z.z < 14.5, on = l.id === c && !V;
      if (x < -300 || y < -300 || x > w + 300 || y > t + 300) continue;
      q += `<g data-l="${h.esc(l.id)}" class="lo${on ? " on" : ""}" tabindex="0" role="button" aria-pressed="${on}" aria-label="${h.esc(h.nhan(l))}">${l.g ? `<path d="${duong(l.g)}Z" fill="${h.mau(l)}"/>` : ""}${nho ? `<path class="ghim" d="M${x} ${y}c-5-10-13-16-13-25a13 13 0 0 1 26 0c0 9-8 15-13 25z" fill="${h.mau(l)}"/><circle cx="${x}" cy="${y - 25}" r="4.5" fill="#fff"/>` : ""}${Z.z >= 14.5 || on ? `<text x="${x}" y="${nho ? y + 17 : y + 5}">${h.esc(l.ten)}</text>` : ""}</g>` }
    if (V) { q += V.length > 1 ? `<path class="moi" d="${duong(V)}${V.length > 2 ? "Z" : ""}"/>` : ""; V.forEach((p, i) => { const [x, y] = man(p); q += `<g data-g="${i}" class="goc"><circle cx="${x}" cy="${y}" r="20" fill="transparent"/><circle cx="${x}" cy="${y}" r="9"/><text x="${x}" y="${y - 14}">${i + 1}</text></g>` }) }
    if (toi) { const [x, y] = man(toi.p), r = toi.r * s / (40075017 * Math.cos(toi.p[0] * Math.PI / 180)); q += `<g class="toi"><circle cx="${x}" cy="${y}" r="${Math.max(r, 12)}" opacity=".25"/><circle cx="${x}" cy="${y}" r="8" stroke="#fff" stroke-width="3"/></g>` }
    svg.setAttribute("viewBox", `0 0 ${w} ${t}`); svg.innerHTML = q; o.classList.toggle("dang-ve", !!V);
    const m = 40075017 * Math.cos(dat(w / 2, t / 2)[0] * Math.PI / 180) / s, dd = [5e3, 2e3, 1e3, 500, 200, 100, 50, 20, 10, 5].find(d => d / m <= 110) || 5; thuoc.innerHTML = `<i style="width:${dd / m}px"></i>${dd < 1e3 ? dd + " m" : dd / 1e3 + " km"}` };
  let cho = 0; const sau = () => { cho ||= requestAnimationFrame(() => { cho = 0; ve() }) };
  const phong = (d, x, y) => { const [w, t] = kt(); x ??= w / 2; y ??= t / 2; const s = W(), a = [Z.c[0] + (x - w / 2) / s, Z.c[1] + (y - t / 2) / s]; Z.z = Math.min(18.5, Math.max(10.5, Z.z + d)); const n = W(); Z.c = [a[0] - (x - w / 2) / n, a[1] - (y - t / 2) / n]; sau() };
  const vua = P => { const [w, t] = kt(), q = P.map(chieu), X = q.map(p => p[0]), Y = q.map(p => p[1]), a = [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; Z.c = [(a[0] + a[2]) / 2, (a[1] + a[3]) / 2]; Z.z = Math.min(17, Math.max(10.5, Math.log2(Math.min((w - 70) / 256 / (a[2] - a[0] || 1e-9), (t - 90) / 256 / (a[3] - a[1] || 1e-9))))); ve() };
  /* đưa về một xã, ảnh nền phủ kín khung */
  const phu = k => { const b = NEN[k].b, [x0, y0] = chieu([b[2], b[1]]), [x1, y1] = chieu([b[0], b[3]]), [w, t] = kt(); Z.c = [(x0 + x1) / 2, (y0 + y1) / 2]; Z.z = Math.log2(Math.max(w / 256 / (x1 - x0), t / 256 / (y1 - y0))); ve() };
  /* kéo, chụm hai ngón, chạm */
  const T = new Map(); let k = null;
  const vt = e => { const r = o.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] };
  o.onpointerdown = e => { if (e.button) return; T.set(e.pointerId, vt(e)); try { o.setPointerCapture(e.pointerId) } catch {} if (T.size === 1) k = {a: vt(e), c: [...Z.c], g: e.target.closest("[data-g]")?.dataset.g, l: e.target.closest("[data-l]")?.dataset.l, d: false}; else if (k) k.d = true };
  o.onpointermove = e => { if (!T.has(e.pointerId)) return; const m = vt(e), cu = T.get(e.pointerId);
    if (T.size === 2) { const x = [...T.entries()].find(([i]) => i !== e.pointerId)[1], d0 = Math.hypot(cu[0] - x[0], cu[1] - x[1]), d1 = Math.hypot(m[0] - x[0], m[1] - x[1]); T.set(e.pointerId, m); if (d0 > 8 && d1 > 8) phong(Math.log2(d1 / d0), (m[0] + x[0]) / 2, (m[1] + x[1]) / 2); return }
    T.set(e.pointerId, m); if (!k) return; if (Math.hypot(m[0] - k.a[0], m[1] - k.a[1]) > 6) k.d = true; if (!k.d) return;
    if (k.g != null && h.ve()) { h.onKeo(+k.g, dat(...m)); sau() } else { Z.c = [Z.c[0] - (m[0] - cu[0]) / W(), Z.c[1] - (m[1] - cu[1]) / W()]; sau() } };
  o.onpointerup = e => { const m = T.get(e.pointerId); T.delete(e.pointerId); if (T.size || !k) return; const x = k; k = null; if (x.d) { if (x.g != null) h.onKeo(+x.g, null); return } if (h.ve()) { if (x.g == null && m) h.onDiem(dat(...m)) } else if (x.l) h.onChon(x.l) };
  o.onpointercancel = e => { T.delete(e.pointerId); k = null };
  o.addEventListener("wheel", e => { if (!e.ctrlKey && !o.contains(document.activeElement)) return; e.preventDefault(); phong(Math.max(-.6, Math.min(.6, -e.deltaY / 240)), ...vt(e)) }, {passive: false});
  o.onkeydown = e => { const l = e.target.closest?.("[data-l]"); if (l && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); h.onChon(l.dataset.l); return } const d = {ArrowLeft: [-60, 0], ArrowRight: [60, 0], ArrowUp: [0, -60], ArrowDown: [0, 60]}[e.key]; if (d) { e.preventDefault(); Z.c = [Z.c[0] + d[0] / W(), Z.c[1] + d[1] / W()]; sau() } else if (e.key === "+" || e.key === "=") phong(.6); else if (e.key === "-") phong(-.6) };
  new ResizeObserver(sau).observe(o); ve();
  return {ve, phong, vua, phu, xem: Z, tam: () => giaiChieu(Z.c), toi: (p, z = 17) => { Z.c = chieu(p); Z.z = z; ve() }, viTri: (p, r) => { toi = {p, r}; ve() }};
};
