export const id = 308;
export const ids = [308];
export const modules = {
  41610: (VV, GV, FV) => {
    function kV() {
      return FV(41617)
    }

    function iV() {
      return FV(41624)
    }

    function lV(VV) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(VV)
    }
    FV.d(GV, {
      d: () => lV,
      h: () => kV,
      j: () => iV
    })
  },
  41617: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41624: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);