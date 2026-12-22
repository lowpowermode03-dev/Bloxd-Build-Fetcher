export const id = 307;
export const ids = [307];
export const modules = {
  41627: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      rasterNametag: () => ZF
    });
    var EF = yF(41634),
      VF = yF(41636),
      UF = yF(41704);
    async function ZF(FF) {
      var LF;
      await UF.m.load();
      const yF = {
          name: FF.name,
          info: null,
          colour: null !== (LF = FF.nameColour) && void 0 !== LF ? LF : "default",
          ranks: FF.ranks,
          effects: [],
          health: null,
          sN: null,
          hideNameSeed: null,
          player: !FF.isYou && void 0 === FF.relation
        },
        ZF = document.createElement("canvas");
      ZF.getContext("2d", {
        willReadFrequently: !0
      });
      const [pF, uF] = (0, VF.c)((0, VF.g)(EF.b.Nametag, yF), ZF, !0);
      return 0 === pF || 0 === uF ? null : {
        src: ZF.toDataURL("image/png"),
        width: pF,
        height: uF
      }
    }
  },
  41643: (FF, LF, yF) => {
    function EF(FF, LF, yF) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(FF, LF).getContext("2d", yF);
      const EF = document.createElement("canvas");
      return EF.width = FF, EF.height = LF, EF.getContext("2d", yF)
    }

    function VF(FF, LF) {
      return FF.getContext("2d", LF)
    }
    yF.d(LF, {
      b: () => VF,
      e: () => EF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);