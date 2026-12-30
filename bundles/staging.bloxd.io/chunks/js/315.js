export const id = 315;
export const ids = [315];
export const modules = {
  42488: (mm, Hm, Um) => {
    function dm() {
      return Um(42496)
    }

    function xm() {
      return Um(42504)
    }

    function Am(mm) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(mm)
    }
    Um.d(Hm, {
      e: () => Am,
      h: () => dm,
      l: () => xm
    })
  },
  42496: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  42504: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);