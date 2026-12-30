export const id = 313;
export const ids = [313];
export const modules = {
  42074: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      rasterNametag: () => XK
    });
    var pK = iK(42080),
      aK = iK(42084),
      AK = iK(42159);
    async function XK(KK) {
      var wK;
      await AK.m.load();
      const iK = {
          name: KK.name,
          info: null,
          colour: null !== (wK = KK.nameColour) && void 0 !== wK ? wK : "default",
          ranks: KK.ranks,
          effects: [],
          health: null,
          DV: null,
          hideNameSeed: null,
          player: !KK.isYou && void 0 === KK.relation
        },
        XK = document.createElement("canvas");
      XK.getContext("2d", {
        willReadFrequently: !0
      });
      const [VK, rK] = (0, aK.d)((0, aK.h)(pK.d.Nametag, iK), XK, !0);
      return 0 === VK || 0 === rK ? null : {
        src: XK.toDataURL("image/png"),
        width: VK,
        height: rK
      }
    }
  },
  42090: (KK, wK, iK) => {
    function pK(KK, wK, iK) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(KK, wK).getContext("2d", iK);
      const pK = document.createElement("canvas");
      return pK.width = KK, pK.height = wK, pK.getContext("2d", iK)
    }

    function aK(KK, wK) {
      return KK.getContext("2d", wK)
    }
    iK.d(wK, {
      e: () => aK,
      g: () => pK
    })
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);