/* Sổ lô: dữ liệu và cách tính. Lưu trong trình duyệt của máy đang dùng. */
const PHAN = [["NPK 13-5-7", 13], ["NPK 16-16-8", 16], ["NPK 19-19-19", 19], ["Ure 46%", 46], ["Hữu cơ vi sinh", null], ["Loại khác", null]];
const MUC = ["Hộ tự khai", "Có chứng từ", "Đã đối chiếu tại lô", "Hợp tác xã xác minh"];
const LOAI = {bon: "Bón phân", phun: "Phun thuốc", giong: "Giống, cây con", viec: "Công việc", thu: "Thu hoạch", khong: "Không phát sinh"};
const EF = .01, GWP = 273;
const co2 = n => n * EF * 44 / 28 * GWP;
const nay = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10) };
const ngay = s => String(s).split("-").reverse().join("/");
const so = (n, d = 0) => Number(n).toLocaleString(LANG === "en" ? "en-GB" : "vi-VN", {maximumFractionDigits: d}), tien = n => so(n) + (LANG === "en" ? " VND" : " đ");
/* sổ mẫu: 2 lô ví dụ ở Phong Hải (vị trí minh họa) và 10 lô ở Nghĩa Đô */
const MAU = () => { const y = +nay().slice(0, 4) - (nay().slice(5) < "10-01" ? 1 : 0), B = (id, lo, d, t, n, kg, tien, lv = 1) => ({id, lo, k: "bon", d: y + "-" + d, t, n, kg, tien, lv, ai: "Tự nhập"});
  return {v: 2, mau: true, lo: [
    {id: "PH-012", ten: "Lô Đồi Sau", ha: .5, nam: 2018, dat: "Sổ đỏ", share: true, g: [[22.479486, 104.11233], [22.479628, 104.112802], [22.47921, 104.113131], [22.478791, 104.112944], [22.478925, 104.112463]]},
    {id: "PH-013", ten: "Lô Suối", ha: 1.2, nam: 2021, dat: "Hợp đồng giao khoán", share: false, g: [[22.478396, 104.113456], [22.478576, 104.114269], [22.477979, 104.114705], [22.477383, 104.114383], [22.477506, 104.113607]]},
    ...LO_VT.map(({vt, ...l}) => ({...l, share: l.id === "PSP004"}))].map(l => ({...l, ha: +dienTich(l.g).toFixed(2)})),
  ghi: [
    B("a1", "PH-012", "03-12", "NPK 13-5-7", 13, 100, 1500000), B("a2", "PH-012", "08-20", "NPK 13-5-7", 13, 100, 1500000),
    {id: "a3", lo: "PH-012", k: "thu", d: y + "-09-25", t: "Hợp tác xã", kg: 350, lv: 0, ai: "Có người giúp"},
    {id: "a5", lo: "PH-012", k: "viec", d: y + "-06-10", t: "Làm cỏ", kg: 2, dv: "Gia đình", lv: 0, ai: "Tự nhập"},
    B("a4", "PH-013", "04-02", "Hữu cơ vi sinh", null, 250, 1250000, 0),
    B("b1", "PSP004", "03-15", "NPK 13-5-7", 13, 250, 3500000, 1), B("b2", "PSP004", "09-12", "NPK 16-16-8", 16, 250, 3875000, 2),
    {id: "b3", lo: "PSP004", k: "phun", d: y + "-06-02", t: "Thuốc sinh học", kg: 1, dv: "lít", cl: 7, lv: 1, ai: "Tự nhập"},
    {id: "b4", lo: "PSP004", k: "thu", d: y + "-05-20", t: "Doanh nghiệp", kg: 350, lv: 1, ai: "Tự nhập"},
    B("b5", "PSP001", "03-18", "NPK 16-16-8", 16, 200, 3100000, 0), B("b6", "PSP007", "03-20", "Hữu cơ vi sinh", null, 500, 3000000, 0)]} };
const KHO = "lo-xanh-so-1";
const docSo = () => { try { const s = JSON.parse(localStorage.getItem(KHO)); if (s && Array.isArray(s.lo) && Array.isArray(s.ghi) && (s.v === 2 || !s.mau)) return s } catch {} return MAU() };
const luuSo = s => { try { localStorage.setItem(KHO, JSON.stringify(s)); return true } catch { return false } };
const namCo = (s, lo) => [...new Set(s.ghi.filter(g => g.lo === lo).map(g => g.d.slice(0, 4)))].sort().reverse();
/* tổng của một lô trong một năm */
const tinhLo = (s, lo, y) => { const L = s.lo.find(l => l.id === lo), G = s.ghi.filter(g => g.lo === lo && g.d.startsWith(y)), B = G.filter(g => g.k === "bon");
  const N = B.reduce((a, g) => a + (g.n == null ? 0 : g.kg * g.n / 100), 0), tienVT = G.filter(g => g.k !== "thu").reduce((a, g) => a + (g.tien || 0), 0);
  return {L, G, lan: B.length, kg: B.reduce((a, g) => a + g.kg, 0), N, Nha: N / L.ha, tien: tienVT, tienHa: tienVT / L.ha, E: co2(N), Eha: co2(N) / L.ha, thieuN: B.filter(g => g.n == null).length, thieuTien: G.filter(g => (g.k === "bon" || g.k === "phun") && !g.tien).length, vo: G.filter(g => g.k === "thu").reduce((a, g) => a + g.kg, 0)} };
/* kin = bản cho hợp tác xã: bỏ tên lô và tiền */
const donVi = g => g.k === "phun" ? g.dv || "" : g.k === "giong" ? "cây" : g.k === "viec" ? "ngày công" : g.kg ? "kg" : "";
const bangCsv = (s, los, kin) => "\ufeff" + [["Mã lô", "Tên lô", "Diện tích (ha)", "Năm trồng", "Ngày", "Loại ghi", "Tên", "Khối lượng", "Đơn vị", "% đạm", "Tiền (đồng)", "Mức tin cậy", "Cách nhập"].map(tr), ...s.ghi.filter(g => los.includes(g.lo)).sort((a, b) => a.d.localeCompare(b.d)).map(g => { const L = s.lo.find(l => l.id === g.lo); return [L.id, L.ten, so(L.ha, 2), L.nam, ngay(g.d), tr(LOAI[g.k]), tr(g.t || ""), g.kg ?? "", tr(donVi(g)), g.n ?? "", g.tien || "", tr(MUC[g.lv]), tr(g.ai || "")] })].map(r => r.filter((_, i) => !kin || (i !== 1 && i !== 10)).map(c => `"${String(c).replace(/"/g, '""').replace(/^([=+\-@])/, "'$1")}"`).join(";")).join("\r\n");
