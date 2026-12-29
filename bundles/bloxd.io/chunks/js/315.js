export const id = 315;
export const ids = [315];
export const modules = {
  42176: (hh, bh, Bh) => {
    function xh() {
      return Bh(42179)
    }

    function Vh() {
      return Bh(42181)
    }

    function kh(hh) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(hh)
    }
    Bh.d(bh, {
      c: () => kh,
      d: () => xh,
      f: () => Vh
    })
  },
  42179: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  42181: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);