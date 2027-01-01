export const id = 316;
export const ids = [316];
export const modules = {
  42341: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      rasterNametag: () => gC
    });
    var IC = zC(42348),
      wC = zC(42356),
      cC = zC(42428);
    async function gC(CC) {
      var FC;
      await cC.h.load();
      const zC = {
          name: CC.name,
          info: null,
          colour: null !== (FC = CC.nameColour) && void 0 !== FC ? FC : "default",
          ranks: CC.ranks,
          effects: [],
          health: null,
          Sk: null,
          hideNameSeed: null,
          player: !CC.isYou && void 0 === CC.relation
        },
        gC = document.createElement("canvas");
      gC.getContext("2d", {
        willReadFrequently: !0
      });
      const [yC, kC] = (0, wC.c)((0, wC.g)(IC.b.Nametag, zC), gC, !0);
      return 0 === yC || 0 === kC ? null : {
        src: gC.toDataURL("image/png"),
        width: yC,
        height: kC
      }
    }
  },
  42361: (CC, FC, zC) => {
    function IC(CC, FC, zC) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(CC, FC).getContext("2d", zC);
      const IC = document.createElement("canvas");
      return IC.width = CC, IC.height = FC, IC.getContext("2d", zC)
    }

    function wC(CC, FC) {
      return CC.getContext("2d", FC)
    }
    zC.d(FC, {
      d: () => wC,
      h: () => IC
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);