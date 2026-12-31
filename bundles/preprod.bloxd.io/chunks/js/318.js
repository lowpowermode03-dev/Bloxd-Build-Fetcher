export const id = 318;
export const ids = [318];
export const modules = {
  45046: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU
    });
    var EU = aU(851);
    const cU = (XU = function(UU) {
      const pU = new URLSearchParams(UU).get("wasmFill");
      return "any" === pU || "cores" === pU ? pU : null
    }("undefined" === typeof window ? "" : window.location.search), dU = EU.b.wasm_fill_any_cores_v1, null !== XU ? "any" === XU : "any_cores" === dU);
    var XU, dU
  },
  42682: (UU, pU, aU) => {
    function EU() {
      return aU(42688)
    }

    function cU() {
      return aU(42693)
    }

    function XU(UU) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(UU)
    }
    aU.d(pU, {
      d: () => XU,
      e: () => EU,
      h: () => cU
    })
  },
  42688: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  42693: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);