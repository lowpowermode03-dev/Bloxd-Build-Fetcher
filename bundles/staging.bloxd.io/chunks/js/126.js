export const id = 126;
export const ids = [126];
export const modules = {
  44879: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am,
      g: () => Dm
    });
    var dm = Um(17);
    let xm = !1;

    function Am() {
      return xm
    }

    function Dm(mm) {
      xm !== mm && (xm = mm, dm.l.Oh("replayViewer|videoExportChanged"))
    }
  },
  44909: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm
    });
    let dm = null;

    function xm() {
      return dm ??= Um.e(78).then((() => Um(56222))).then((mm => {
        let {
          TEXTURE_NAMES: Hm
        } = mm;
        return Hm
      }), (mm => {
        throw dm = null, mm
      })), dm
    }
  },
  10930: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      i: () => Am,
      l: () => xm
    });
    let dm = "/";

    function xm(mm) {
      dm = mm
    }

    function Am() {
      return dm
    }
    let Dm = !1;
    async function Bm(mm, Hm) {
      if (!Dm) {
        Dm = !0;
        try {
          const [{
            reloadBloxd: dm
          }, {
            NotificationProvider: xm
          }] = await Promise.all([Promise.resolve().then((() => Um(2438))), Promise.resolve().then((() => Um(1814)))]);
          if (!mm || !0 === await xm.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void dm(Hm)
        } catch (dm) {
          console.error("Leaving the replay failed", dm)
        }
        Dm = !1
      }
    }
  },
  43027: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => bm,
      f: () => Fm,
      h: () => am,
      k: () => hm
    });
    var dm = Um(151),
      xm = Um(1111),
      Am = Um(1200),
      Dm = Um(25);
    const Bm = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Pm = "playSessionGameNameWithVariation",
      Lm = "wasMatchmakePlayer";

    function Fm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dm.i;
      (0, Am.f)(mm, Bm)
    }

    function hm() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dm.i).setItem(Lm, !0)
    }

    function bm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dm.i;
      return (0, Am.b)(mm, Bm)
    }

    function am(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dm.i;
      const Um = (0, Am.b)(Hm, Bm),
        Fm = function(mm) {
          const Hm = mm.getItem(Pm);
          return "string" !== typeof Hm ? null : Hm
        }(Hm),
        hm = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dm.i).getItem(Lm)
        }(Hm);
      let bm;
      return bm = null !== Um && null !== Fm && (0, Am.e)(Hm, Bm) && function(mm, Hm, Um) {
          const xm = (0, dm.Db)(mm),
            Am = (0, dm.Db)(Hm),
            Dm = (0, dm.xb)(mm),
            Bm = (0, dm.xb)(Hm);
          return !(xm !== Am || !Um) || xm === Am && Dm === Bm
        }(Fm, mm, hm) ? Um : (0, xm.e)(), (0, Am.h)(Hm, Bm, bm), Hm.setItem(Pm, mm),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dm.i).removeItem(Lm)
        }(Hm), bm
    }
  },
  44969: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => bm,
      f: () => Bm,
      g: () => Fm,
      k: () => Dm,
      m: () => Pm,
      n: () => hm
    });
    var dm = Um(6484);
    let xm = null,
      Am = null;

    function Dm(mm, Hm) {
      return xm = mm, Am = null, Pm(Hm), () => {
        xm === mm && (xm = null, Am = null)
      }
    }

    function Bm() {
      return null === Am ? null : {
        ...Am
      }
    }

    function Pm(mm) {
      var Hm;
      null !== (Hm = xm) && void 0 !== Hm && Hm(mm) && (Am = {
        ...mm
      })
    }
    const Lm = 1;

    function Fm() {
      return function(mm, Hm) {
        return null === mm ? Hm : null === Hm ? mm : Math.min(mm, Hm)
      }("undefined" === typeof location ? null : function(mm) {
        const Hm = new URLSearchParams(mm).get("renderDistanceMax");
        if (null === Hm || !/^\d{1,2}$/.test(Hm)) return null;
        const Um = Number(Hm);
        return Um >= 1 && Um <= 64 ? Um : null
      }(location.search), (0, dm.l)() ? Lm : null)
    }

    function hm(mm, Hm) {
      return null === Hm ? mm : {
        horizontal: Math.min(mm.horizontal, Hm),
        vertical: mm.vertical
      }
    }

    function bm(mm, Hm) {
      return null === Hm ? mm : hm(null !== mm && void 0 !== mm ? mm : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, Hm)
    }
  },
  8582: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Pm,
      e: () => Am,
      f: () => Bm
    });
    var dm = Um(4938),
      xm = Um(8588);

    function Am(mm) {
      let {
        action: Hm,
        flags: Um
      } = mm;
      return "mid-fire" === Hm && 0 !== (Um & dm.d.AltLeftClick)
    }
    const Dm = new Set;

    function Bm(mm) {
      return Dm.add(mm), () => {
        Dm.delete(mm)
      }
    }

    function Pm(mm) {
      const Hm = xm.e[255 & mm];
      if (void 0 === Hm) return;
      const Um = mm >>> 8 & 255,
        Am = {
          action: Hm,
          down: 0 !== (Um & dm.d.Down),
          flags: Um,
          press: mm >>> 16
        };
      for (const dm of Dm) dm(Am)
    }
  },
  45e3: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm,
      f: () => Am
    });
    let dm = null;

    function xm(mm, Hm) {
      dm = {
        conn: mm,
        reason: Hm
      }
    }

    function Am(mm) {
      var Hm;
      const Um = (null === (Hm = dm) || void 0 === Hm ? void 0 : Hm.conn) === mm ? dm.reason : null;
      return dm = null, Um
    }
  },
  42483: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Fm,
      d: () => Pm,
      f: () => Bm,
      g: () => Lm
    });
    var dm = Um(2714);
    let xm = null,
      Am = 0;
    const Dm = new Set;

    function Bm() {
      return xm
    }

    function Pm() {
      return Am
    }

    function Lm(mm) {
      xm = mm, Am++, (0, dm.d)();
      for (const Hm of Dm) Hm()
    }

    function Fm(mm) {
      Dm.add(mm)
    }
  },
  45104: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am,
      f: () => xm
    });
    let dm = {
      fire: () => {},
      close: () => {}
    };

    function xm(mm) {
      dm = mm
    }

    function Am() {
      return dm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);