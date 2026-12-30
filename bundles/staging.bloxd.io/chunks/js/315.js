export const id = 315;
export const ids = [315];
export const modules = {
  42168: (KK, wK, iK) => {
    function pK() {
      return iK(42176)
    }

    function aK() {
      return iK(42182)
    }

    function AK(KK) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(KK)
    }
    iK.d(wK, {
      e: () => AK,
      i: () => pK,
      k: () => aK
    })
  },
  42176: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  42182: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);