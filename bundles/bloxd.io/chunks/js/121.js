export const id = 121;
export const ids = [121];
export const modules = {
  44046: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI,
      e: () => KI
    });
    var AI = eI(29);
    let XI = !1;

    function aI() {
      return XI
    }

    function KI(II) {
      XI !== II && (XI = II, AI.i.zy("replayViewer|videoExportChanged"))
    }
  },
  9971: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI,
      f: () => aI,
      j: () => XI
    });
    let AI = "/";

    function XI(II) {
      AI = II
    }

    function aI() {
      return AI
    }
    let KI = !1;
    async function SI(II, LI) {
      if (!KI) {
        KI = !0;
        try {
          const [{
            reloadBloxd: AI
          }, {
            NotificationProvider: XI
          }] = await Promise.all([Promise.resolve().then((() => eI(2294))), Promise.resolve().then((() => eI(1736)))]);
          if (!II || !0 === await XI.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void AI(LI)
        } catch (AI) {
          console.error("Leaving the replay failed", AI)
        }
        KI = !1
      }
    }
  },
  42087: (II, LI, eI) => {
    eI.d(LI, {
      e: () => TI,
      f: () => uI,
      h: () => HI,
      i: () => yI
    });
    var AI = eI(441),
      XI = eI(1091),
      aI = eI(1194),
      KI = eI(42);
    const SI = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      fI = "playSessionGameNameWithVariation",
      GI = "wasMatchmakePlayer";

    function uI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KI.j;
      (0, aI.l)(II, SI)
    }

    function yI() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KI.j).setItem(GI, !0)
    }

    function TI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KI.j;
      return (0, aI.e)(II, SI)
    }

    function HI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KI.j;
      const eI = (0, aI.e)(LI, SI),
        uI = function(II) {
          const LI = II.getItem(fI);
          return "string" !== typeof LI ? null : LI
        }(LI),
        yI = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KI.j).getItem(GI)
        }(LI);
      let TI;
      return TI = null !== eI && null !== uI && (0, aI.i)(LI, SI) && function(II, LI, eI) {
          const XI = (0, AI.Ib)(II),
            aI = (0, AI.Ib)(LI),
            KI = (0, AI.Fb)(II),
            SI = (0, AI.Fb)(LI);
          return !(XI !== aI || !eI) || XI === aI && KI === SI
        }(uI, II, yI) ? eI : (0, XI.e)(), (0, aI.m)(LI, SI, TI), LI.setItem(fI, II),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KI.j).removeItem(GI)
        }(LI), TI
    }
  },
  44127: (II, LI, eI) => {
    eI.d(LI, {
      c: () => TI,
      d: () => SI,
      h: () => uI,
      j: () => KI,
      n: () => fI,
      q: () => yI
    });
    var AI = eI(5763);
    let XI = null,
      aI = null;

    function KI(II, LI) {
      return XI = II, aI = null, fI(LI), () => {
        XI === II && (XI = null, aI = null)
      }
    }

    function SI() {
      return null === aI ? null : {
        ...aI
      }
    }

    function fI(II) {
      var LI;
      null !== (LI = XI) && void 0 !== LI && LI(II) && (aI = {
        ...II
      })
    }
    const GI = 1;

    function uI() {
      return function(II, LI) {
        return null === II ? LI : null === LI ? II : Math.min(II, LI)
      }("undefined" === typeof location ? null : function(II) {
        const LI = new URLSearchParams(II).get("renderDistanceMax");
        if (null === LI || !/^\d{1,2}$/.test(LI)) return null;
        const eI = Number(LI);
        return eI >= 1 && eI <= 64 ? eI : null
      }(location.search), (0, AI.m)() ? GI : null)
    }

    function yI(II, LI) {
      return null === LI ? II : {
        horizontal: Math.min(II.horizontal, LI),
        vertical: II.vertical
      }
    }

    function TI(II, LI) {
      return null === LI ? II : yI(null !== II && void 0 !== II ? II : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, LI)
    }
  },
  7681: (II, LI, eI) => {
    eI.d(LI, {
      d: () => fI,
      h: () => aI,
      i: () => SI
    });
    var AI = eI(4100),
      XI = eI(7688);

    function aI(II) {
      let {
        action: LI,
        flags: eI
      } = II;
      return "mid-fire" === LI && 0 !== (eI & AI.c.AltLeftClick)
    }
    const KI = new Set;

    function SI(II) {
      return KI.add(II), () => {
        KI.delete(II)
      }
    }

    function fI(II) {
      const LI = XI.e[255 & II];
      if (void 0 === LI) return;
      const eI = II >>> 8 & 255,
        aI = {
          action: LI,
          down: 0 !== (eI & AI.c.Down),
          flags: eI,
          press: II >>> 16
        };
      for (const AI of KI) AI(aI)
    }
  },
  44149: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      g: () => aI
    });
    let AI = null;

    function XI(II, LI) {
      AI = {
        conn: II,
        reason: LI
      }
    }

    function aI(II) {
      var LI;
      const eI = (null === (LI = AI) || void 0 === LI ? void 0 : LI.conn) === II ? AI.reason : null;
      return AI = null, eI
    }
  },
  41602: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI,
      g: () => fI,
      j: () => SI,
      k: () => GI
    });
    var AI = eI(2544);
    let XI = null,
      aI = 0;
    const KI = new Set;

    function SI() {
      return XI
    }

    function fI() {
      return aI
    }

    function GI(II) {
      XI = II, aI++, (0, AI.c)();
      for (const LI of KI) LI()
    }

    function uI(II) {
      KI.add(II)
    }
  },
  44238: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI,
      f: () => XI
    });
    let AI = {
      fire: () => {},
      close: () => {}
    };

    function XI(II) {
      AI = II
    }

    function aI() {
      return AI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);