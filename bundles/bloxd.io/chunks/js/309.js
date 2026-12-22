export const id = 309;
export const ids = [309];
export const modules = {
  41608: (II, LI, eI) => {
    function AI() {
      return eI(41616)
    }

    function XI() {
      return eI(41624)
    }

    function aI(II) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(II)
    }
    eI.d(LI, {
      c: () => aI,
      g: () => AI,
      k: () => XI
    })
  },
  41616: (II, LI, eI) => {
    II.exports = eI.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41624: (II, LI, eI) => {
    II.exports = eI.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);