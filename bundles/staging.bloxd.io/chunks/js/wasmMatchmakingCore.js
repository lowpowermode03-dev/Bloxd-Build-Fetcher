export const id = 88;
export const ids = [88];
export const modules = {
  39146: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => XV,
      e: () => MV,
      f: () => dV,
      h: () => jV
    });
    var kV = FV(76),
      iV = FV(5661),
      lV = FV(21),
      fV = FV(2645),
      KV = FV(1832),
      yV = FV(1858),
      IV = FV(1966);

    function dV() {
      const [VV, GV] = (0, kV.useState)(KV.C);
      return (0, kV.useEffect)((() => {
        const VV = () => {
          GV((0, KV.C)())
        };
        return VV(), (0, yV.e)(VV)
      }), []), VV
    }

    function XV() {
      return null === (0, KV.C)() && lV.e.get("clientEscMenuOptions").showChat
    }

    function MV() {
      return (0, lV.l)(["clientEscMenuOptions"]), dV(), XV()
    }

    function LV(VV) {
      fV.gameBridge.send("setServerCookie", {
        key: iV.d,
        value: String(VV)
      })
    }

    function jV() {
      const VV = !MV();
      (0, kV.useEffect)((() => {
        LV(VV)
      }), [VV]), (0, IV.d)("gameConnectionResumed", (() => {
        LV(VV)
      }))
    }
  },
  42121: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV,
      h: () => fV,
      l: () => yV,
      o: () => IV
    });
    let kV = 0;
    const iV = new Set;

    function lV() {
      for (const VV of [...iV]) VV()
    }

    function fV(VV) {
      let GV = !0;
      kV++, 1 === kV && lV();
      const FV = () => {
        GV && (GV = !1, null === VV || void 0 === VV || VV.removeEventListener("abort", FV), kV--, 0 === kV && lV())
      };
      return null !== VV && void 0 !== VV && VV.aborted ? FV() : null === VV || void 0 === VV || VV.addEventListener("abort", FV, {
        once: !0
      }), FV
    }

    function KV(VV, GV) {
      const FV = fV(GV);
      return VV.then(FV, FV), VV
    }

    function yV() {
      return kV > 0
    }

    function IV(VV) {
      return iV.add(VV), () => {
        iV.delete(VV)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);