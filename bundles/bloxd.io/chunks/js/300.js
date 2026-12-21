export const id = 300;
export const ids = [300];
export const modules = {
  41143: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      rasterNametag: () => lE
    });
    var uE = XE(41148),
      OE = XE(41151),
      pE = XE(41221);
    async function lE(EE) {
      var mE;
      await pE.n.load();
      const XE = {
          name: EE.name,
          info: null,
          colour: null !== (mE = EE.nameColour) && void 0 !== mE ? mE : "default",
          ranks: EE.ranks,
          effects: [],
          health: null,
          YD: null,
          hideNameSeed: null,
          player: !EE.isYou && void 0 === EE.relation
        },
        lE = document.createElement("canvas");
      lE.getContext("2d", {
        willReadFrequently: !0
      });
      const [UE, DE] = (0, OE.d)((0, OE.h)(uE.e.Nametag, XE), lE, !0);
      return 0 === UE || 0 === DE ? null : {
        src: lE.toDataURL("image/png"),
        width: UE,
        height: DE
      }
    }
  },
  41155: (EE, mE, XE) => {
    function uE(EE, mE, XE) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(EE, mE).getContext("2d", XE);
      const uE = document.createElement("canvas");
      return uE.width = EE, uE.height = mE, uE.getContext("2d", XE)
    }

    function OE(EE, mE) {
      return EE.getContext("2d", mE)
    }
    XE.d(mE, {
      d: () => OE,
      h: () => uE
    })
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);