export const id = 121;
export const ids = [121];
export const modules = {
  44102: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV,
      f: () => fV
    });
    var kV = FV(27);
    let iV = !1;

    function lV() {
      return iV
    }

    function fV(VV) {
      iV !== VV && (iV = VV, kV.i.wX("replayViewer|videoExportChanged"))
    }
  },
  10234: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV,
      f: () => lV,
      h: () => iV
    });
    let kV = "/";

    function iV(VV) {
      kV = VV
    }

    function lV() {
      return kV
    }
    let fV = !1;
    async function KV(VV, GV) {
      if (!fV) {
        fV = !0;
        try {
          const [{
            reloadBloxd: kV
          }, {
            NotificationProvider: iV
          }] = await Promise.all([Promise.resolve().then((() => FV(2423))), Promise.resolve().then((() => FV(1863)))]);
          if (!VV || !0 === await iV.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void kV(GV)
        } catch (kV) {
          console.error("Leaving the replay failed", kV)
        }
        fV = !1
      }
    }
  },
  42107: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => MV,
      c: () => dV,
      f: () => LV,
      j: () => XV
    });
    var kV = FV(169),
      iV = FV(1164),
      lV = FV(1263),
      fV = FV(36);
    const KV = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      yV = "playSessionGameNameWithVariation",
      IV = "wasMatchmakePlayer";

    function dV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m;
      (0, lV.j)(VV, KV)
    }

    function XV() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m).setItem(IV, !0)
    }

    function MV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m;
      return (0, lV.c)(VV, KV)
    }

    function LV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fV.m;
      const FV = (0, lV.c)(GV, KV),
        dV = function(VV) {
          const GV = VV.getItem(yV);
          return "string" !== typeof GV ? null : GV
        }(GV),
        XV = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m).getItem(IV)
        }(GV);
      let MV;
      return MV = null !== FV && null !== dV && (0, lV.g)(GV, KV) && function(VV, GV, FV) {
          const iV = (0, kV.Ab)(VV),
            lV = (0, kV.Ab)(GV),
            fV = (0, kV.vb)(VV),
            KV = (0, kV.vb)(GV);
          return !(iV !== lV || !FV) || iV === lV && fV === KV
        }(dV, VV, XV) ? FV : (0, iV.e)(), (0, lV.n)(GV, KV, MV), GV.setItem(yV, VV),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m).removeItem(IV)
        }(GV), MV
    }
  },
  44163: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => MV,
      e: () => KV,
      i: () => dV,
      j: () => fV,
      m: () => yV,
      o: () => XV
    });
    var kV = FV(5913);
    let iV = null,
      lV = null;

    function fV(VV, GV) {
      return iV = VV, lV = null, yV(GV), () => {
        iV === VV && (iV = null, lV = null)
      }
    }

    function KV() {
      return null === lV ? null : {
        ...lV
      }
    }

    function yV(VV) {
      var GV;
      null !== (GV = iV) && void 0 !== GV && GV(VV) && (lV = {
        ...VV
      })
    }
    const IV = 1;

    function dV() {
      return function(VV, GV) {
        return null === VV ? GV : null === GV ? VV : Math.min(VV, GV)
      }("undefined" === typeof location ? null : function(VV) {
        const GV = new URLSearchParams(VV).get("renderDistanceMax");
        if (null === GV || !/^\d{1,2}$/.test(GV)) return null;
        const FV = Number(GV);
        return FV >= 1 && FV <= 64 ? FV : null
      }(location.search), (0, kV.l)() ? IV : null)
    }

    function XV(VV, GV) {
      return null === GV ? VV : {
        horizontal: Math.min(VV.horizontal, GV),
        vertical: VV.vertical
      }
    }

    function MV(VV, GV) {
      return null === GV ? VV : XV(null !== VV && void 0 !== VV ? VV : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, GV)
    }
  },
  7876: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV,
      f: () => lV,
      h: () => KV
    });
    var kV = FV(4268),
      iV = FV(7885);

    function lV(VV) {
      let {
        action: GV,
        flags: FV
      } = VV;
      return "mid-fire" === GV && 0 !== (FV & kV.b.AltLeftClick)
    }
    const fV = new Set;

    function KV(VV) {
      return fV.add(VV), () => {
        fV.delete(VV)
      }
    }

    function yV(VV) {
      const GV = iV.e[255 & VV];
      if (void 0 === GV) return;
      const FV = VV >>> 8 & 255,
        lV = {
          action: GV,
          down: 0 !== (FV & kV.b.Down),
          flags: FV,
          press: VV >>> 16
        };
      for (const kV of fV) kV(lV)
    }
  },
  44188: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV,
      d: () => lV
    });
    let kV = null;

    function iV(VV, GV) {
      kV = {
        conn: VV,
        reason: GV
      }
    }

    function lV(VV) {
      var GV;
      const FV = (null === (GV = kV) || void 0 === GV ? void 0 : GV.conn) === VV ? kV.reason : null;
      return kV = null, FV
    }
  },
  41607: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => dV,
      f: () => yV,
      g: () => KV,
      j: () => IV
    });
    var kV = FV(2657);
    let iV = null,
      lV = 0;
    const fV = new Set;

    function KV() {
      return iV
    }

    function yV() {
      return lV
    }

    function IV(VV) {
      iV = VV, lV++, (0, kV.c)();
      for (const GV of fV) GV()
    }

    function dV(VV) {
      fV.add(VV)
    }
  },
  44264: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV,
      e: () => iV
    });
    let kV = {
      fire: () => {},
      close: () => {}
    };

    function iV(VV) {
      kV = VV
    }

    function lV() {
      return kV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);