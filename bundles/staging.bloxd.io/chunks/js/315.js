export const id = 315;
export const ids = [315];
export const modules = {
  42263: (ww, dw, xw) => {
    function sw() {
      return xw(42265)
    }

    function Kw() {
      return xw(42272)
    }

    function ow(ww) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ww)
    }
    xw.d(dw, {
      b: () => ow,
      f: () => sw,
      j: () => Kw
    })
  },
  42265: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  42272: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);