export const id = 306;
export const ids = [306];
export const modules = {
  41519: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      rasterNametag: () => fV
    });
    var kV = FV(41527),
      iV = FV(41531),
      lV = FV(41602);
    async function fV(VV) {
      var GV;
      await lV.i.load();
      const FV = {
          name: VV.name,
          info: null,
          colour: null !== (GV = VV.nameColour) && void 0 !== GV ? GV : "default",
          ranks: VV.ranks,
          effects: [],
          health: null,
          By: null,
          hideNameSeed: null,
          player: !VV.isYou && void 0 === VV.relation
        },
        fV = document.createElement("canvas");
      fV.getContext("2d", {
        willReadFrequently: !0
      });
      const [KV, yV] = (0, iV.d)((0, iV.f)(kV.c.Nametag, FV), fV, !0);
      return 0 === KV || 0 === yV ? null : {
        src: fV.toDataURL("image/png"),
        width: KV,
        height: yV
      }
    }
  },
  41535: (VV, GV, FV) => {
    function kV(VV, GV, FV) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(VV, GV).getContext("2d", FV);
      const kV = document.createElement("canvas");
      return kV.width = VV, kV.height = GV, kV.getContext("2d", FV)
    }

    function iV(VV, GV) {
      return VV.getContext("2d", GV)
    }
    FV.d(GV, {
      b: () => iV,
      d: () => kV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);