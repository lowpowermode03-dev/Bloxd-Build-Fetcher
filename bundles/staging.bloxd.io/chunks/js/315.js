export const id = 315;
export const ids = [315];
export const modules = {
  42372: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      rasterNametag: () => TD
    });
    var cD = aD(42379),
      mD = aD(42386),
      kD = aD(42456);
    async function TD(DD) {
      var ED;
      await kD.i.load();
      const aD = {
          name: DD.name,
          info: null,
          colour: null !== (ED = DD.nameColour) && void 0 !== ED ? ED : "default",
          ranks: DD.ranks,
          effects: [],
          health: null,
          Pv: null,
          hideNameSeed: null,
          player: !DD.isYou && void 0 === DD.relation
        },
        TD = document.createElement("canvas");
      TD.getContext("2d", {
        willReadFrequently: !0
      });
      const [vD, nD] = (0, mD.b)((0, mD.d)(cD.b.Nametag, aD), TD, !0);
      return 0 === vD || 0 === nD ? null : {
        src: TD.toDataURL("image/png"),
        width: vD,
        height: nD
      }
    }
  },
  42388: (DD, ED, aD) => {
    function cD(DD, ED, aD) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(DD, ED).getContext("2d", aD);
      const cD = document.createElement("canvas");
      return cD.width = DD, cD.height = ED, cD.getContext("2d", aD)
    }

    function mD(DD, ED) {
      return DD.getContext("2d", ED)
    }
    aD.d(ED, {
      c: () => mD,
      g: () => cD
    })
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);