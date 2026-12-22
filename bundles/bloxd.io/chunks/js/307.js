export const id = 307;
export const ids = [307];
export const modules = {
  41494: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      rasterNametag: () => KI
    });
    var AI = eI(41503),
      XI = eI(41510),
      aI = eI(41598);
    async function KI(II) {
      var LI;
      await aI.j.load();
      const eI = {
          name: II.name,
          info: null,
          colour: null !== (LI = II.nameColour) && void 0 !== LI ? LI : "default",
          ranks: II.ranks,
          effects: [],
          health: null,
          ku: null,
          hideNameSeed: null,
          player: !II.isYou && void 0 === II.relation
        },
        KI = document.createElement("canvas");
      KI.getContext("2d", {
        willReadFrequently: !0
      });
      const [SI, fI] = (0, XI.e)((0, XI.i)(AI.e.Nametag, eI), KI, !0);
      return 0 === SI || 0 === fI ? null : {
        src: KI.toDataURL("image/png"),
        width: SI,
        height: fI
      }
    }
  },
  41517: (II, LI, eI) => {
    function AI(II, LI, eI) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(II, LI).getContext("2d", eI);
      const AI = document.createElement("canvas");
      return AI.width = II, AI.height = LI, AI.getContext("2d", eI)
    }

    function XI(II, LI) {
      return II.getContext("2d", LI)
    }
    eI.d(LI, {
      e: () => XI,
      f: () => AI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);