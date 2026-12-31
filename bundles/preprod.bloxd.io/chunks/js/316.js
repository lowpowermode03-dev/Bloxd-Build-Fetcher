export const id = 316;
export const ids = [316];
export const modules = {
  42580: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      rasterNametag: () => dU
    });
    var EU = aU(42582),
      cU = aU(42588),
      XU = aU(42668);
    async function dU(UU) {
      var pU;
      await XU.i.load();
      const aU = {
          name: UU.name,
          info: null,
          colour: null !== (pU = UU.nameColour) && void 0 !== pU ? pU : "default",
          ranks: UU.ranks,
          effects: [],
          health: null,
          bs: null,
          hideNameSeed: null,
          player: !UU.isYou && void 0 === UU.relation
        },
        dU = document.createElement("canvas");
      dU.getContext("2d", {
        willReadFrequently: !0
      });
      const [HU, sU] = (0, cU.e)((0, cU.f)(EU.d.Nametag, aU), dU, !0);
      return 0 === HU || 0 === sU ? null : {
        src: dU.toDataURL("image/png"),
        width: HU,
        height: sU
      }
    }
  },
  42591: (UU, pU, aU) => {
    function EU(UU, pU, aU) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(UU, pU).getContext("2d", aU);
      const EU = document.createElement("canvas");
      return EU.width = UU, EU.height = pU, EU.getContext("2d", aU)
    }

    function cU(UU, pU) {
      return UU.getContext("2d", pU)
    }
    aU.d(pU, {
      b: () => cU,
      f: () => EU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);