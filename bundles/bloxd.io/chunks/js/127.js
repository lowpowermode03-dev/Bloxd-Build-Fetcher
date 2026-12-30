export const id = 127;
export const ids = [127];
export const modules = {
  44517: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Om,
      d: () => nm
    });
    var am = Qm(23);
    let Xm = !1;

    function Om() {
      return Xm
    }

    function nm(mm) {
      Xm !== mm && (Xm = mm, am.k.LK("replayViewer|videoExportChanged"))
    }
  },
  44544: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm
    });
    let am = null;

    function Xm() {
      return am ??= Qm.e(78).then((() => Qm(55979))).then((mm => {
        let {
          TEXTURE_NAMES: xm
        } = mm;
        return xm
      }), (mm => {
        throw am = null, mm
      })), am
    }
  },
  10917: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      f: () => Om,
      j: () => Xm
    });
    let am = "/";

    function Xm(mm) {
      am = mm
    }

    function Om() {
      return am
    }
    let nm = !1;
    async function gm(mm, xm) {
      if (!nm) {
        nm = !0;
        try {
          const [{
            reloadBloxd: am
          }, {
            NotificationProvider: Xm
          }] = await Promise.all([Promise.resolve().then((() => Qm(2403))), Promise.resolve().then((() => Qm(1805)))]);
          if (!mm || !0 === await Xm.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void am(xm)
        } catch (am) {
          console.error("Leaving the replay failed", am)
        }
        nm = !1
      }
    }
  },
  42596: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => em,
      g: () => Km,
      i: () => Fm,
      m: () => ym
    });
    var am = Qm(135),
      Xm = Qm(1108),
      Om = Qm(1197),
      nm = Qm(32);
    const gm = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Ym = "playSessionGameNameWithVariation",
      cm = "wasMatchmakePlayer";

    function Km() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i;
      (0, Om.i)(mm, gm)
    }

    function ym() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i).setItem(cm, !0)
    }

    function em() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i;
      return (0, Om.c)(mm, gm)
    }

    function Fm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nm.i;
      const Qm = (0, Om.c)(xm, gm),
        Km = function(mm) {
          const xm = mm.getItem(Ym);
          return "string" !== typeof xm ? null : xm
        }(xm),
        ym = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i).getItem(cm)
        }(xm);
      let em;
      return em = null !== Qm && null !== Km && (0, Om.e)(xm, gm) && function(mm, xm, Qm) {
          const Xm = (0, am.qb)(mm),
            Om = (0, am.qb)(xm),
            nm = (0, am.ob)(mm),
            gm = (0, am.ob)(xm);
          return !(Xm !== Om || !Qm) || Xm === Om && nm === gm
        }(Km, mm, ym) ? Qm : (0, Xm.g)(), (0, Om.k)(xm, gm, em), xm.setItem(Ym, mm),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i).removeItem(cm)
        }(xm), em
    }
  },
  44594: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => em,
      c: () => gm,
      g: () => Km,
      h: () => nm,
      i: () => Ym,
      m: () => ym
    });
    var am = Qm(6571);
    let Xm = null,
      Om = null;

    function nm(mm, xm) {
      return Xm = mm, Om = null, Ym(xm), () => {
        Xm === mm && (Xm = null, Om = null)
      }
    }

    function gm() {
      return null === Om ? null : {
        ...Om
      }
    }

    function Ym(mm) {
      var xm;
      null !== (xm = Xm) && void 0 !== xm && xm(mm) && (Om = {
        ...mm
      })
    }
    const cm = 1;

    function Km() {
      return function(mm, xm) {
        return null === mm ? xm : null === xm ? mm : Math.min(mm, xm)
      }("undefined" === typeof location ? null : function(mm) {
        const xm = new URLSearchParams(mm).get("renderDistanceMax");
        if (null === xm || !/^\d{1,2}$/.test(xm)) return null;
        const Qm = Number(xm);
        return Qm >= 1 && Qm <= 64 ? Qm : null
      }(location.search), (0, am.l)() ? cm : null)
    }

    function ym(mm, xm) {
      return null === xm ? mm : {
        horizontal: Math.min(mm.horizontal, xm),
        vertical: mm.vertical
      }
    }

    function em(mm, xm) {
      return null === xm ? mm : ym(null !== mm && void 0 !== mm ? mm : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, xm)
    }
  },
  8541: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Ym,
      d: () => Om,
      f: () => gm
    });
    var am = Qm(5031),
      Xm = Qm(8546);

    function Om(mm) {
      let {
        action: xm,
        flags: Qm
      } = mm;
      return "mid-fire" === xm && 0 !== (Qm & am.c.AltLeftClick)
    }
    const nm = new Set;

    function gm(mm) {
      return nm.add(mm), () => {
        nm.delete(mm)
      }
    }

    function Ym(mm) {
      const xm = Xm.e[255 & mm];
      if (void 0 === xm) return;
      const Qm = mm >>> 8 & 255,
        Om = {
          action: xm,
          down: 0 !== (Qm & am.c.Down),
          flags: Qm,
          press: mm >>> 16
        };
      for (const am of nm) am(Om)
    }
  },
  44618: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm,
      f: () => Om
    });
    let am = null;

    function Xm(mm, xm) {
      am = {
        conn: mm,
        reason: xm
      }
    }

    function Om(mm) {
      var xm;
      const Qm = (null === (xm = am) || void 0 === xm ? void 0 : xm.conn) === mm ? am.reason : null;
      return am = null, Qm
    }
  },
  42097: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Km,
      f: () => Ym,
      h: () => gm,
      j: () => cm
    });
    var am = Qm(2705);
    let Xm = null,
      Om = 0;
    const nm = new Set;

    function gm() {
      return Xm
    }

    function Ym() {
      return Om
    }

    function cm(mm) {
      Xm = mm, Om++, (0, am.e)();
      for (const xm of nm) xm()
    }

    function Km(mm) {
      nm.add(mm)
    }
  },
  44723: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      d: () => Xm
    });
    let am = {
      fire: () => {},
      close: () => {}
    };

    function Xm(mm) {
      am = mm
    }

    function Om() {
      return am
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);