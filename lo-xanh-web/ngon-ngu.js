/* Ngôn ngữ. Chữ trong trang viết bằng tiếng Việt; bản tiếng Anh nằm ở tieng-anh.js.
   tr(chữ) tra từ điển; T(việt, anh) dùng cho câu có số hoặc tên riêng. Đánh dấu data-u cho chữ người dùng nhập. */
const NN = "lo-xanh-ngon-ngu";
let LANG = (() => { try { return localStorage.getItem(NN) === "en" ? "en" : "vi" } catch { return "vi" } })();
const tr = s => LANG === "en" ? EN[s] ?? s : s;
const T = (vi, en) => LANG === "en" ? en : vi;
const dich = goc => { if (LANG !== "en") return; const doiChu = n => { if (n.parentElement?.closest("[data-u],textarea,script,style")) return; const k = n.data.trim().replace(/\s+/g, " "); if (k && EN[k] != null) n.data = n.data.replace(/^(\s*)[\s\S]*?(\s*)$/, (_, a, b) => a + EN[k] + b) };
  if (goc.nodeType === 3) return doiChu(goc); if (goc.nodeType !== 1) return;
  const w = document.createTreeWalker(goc, 4); while (w.nextNode()) doiChu(w.currentNode);
  for (const e of [goc, ...goc.querySelectorAll("[alt],[aria-label],[placeholder],[title]")]) for (const a of ["alt", "aria-label", "placeholder", "title"]) { const v = e.getAttribute(a); if (v && EN[v] != null) e.setAttribute(a, EN[v]) } };
new MutationObserver(m => { if (LANG === "en") for (const x of m) x.addedNodes.forEach(dich) }).observe(document.body, {childList: true, subtree: true});
