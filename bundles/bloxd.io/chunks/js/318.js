export const id = 318;
export const ids = [318];
export const modules = {
  44800: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC
    });
    var IC = zC(895);
    const wC = (cC = function(CC) {
      const FC = new URLSearchParams(CC).get("wasmFill");
      return "any" === FC || "cores" === FC ? FC : null
    }("undefined" === typeof window ? "" : window.location.search), gC = IC.d.wasm_fill_any_cores_v1, null !== cC ? "any" === cC : "any_cores" === gC);
    var cC, gC
  },
  42447: (CC, FC, zC) => {
    function IC() {
      return zC(42454)
    }

    function wC() {
      return zC(42457)
    }

    function cC(CC) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(CC)
    }
    zC.d(FC, {
      c: () => cC,
      e: () => IC,
      g: () => wC
    })
  },
  42454: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  42457: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);