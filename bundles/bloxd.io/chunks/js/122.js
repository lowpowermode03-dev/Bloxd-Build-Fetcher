export const id = 122;
export const ids = [122];
export const modules = {
  43682: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE,
      f: () => lE
    });
    var uE = XE(33);
    let OE = !1;

    function pE() {
      return OE
    }

    function lE(EE) {
      OE !== EE && (OE = EE, uE.n.DI("replayViewer|videoExportChanged"))
    }
  },
  39070: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      g: () => pE,
      j: () => OE
    });
    let uE = "/";

    function OE(EE) {
      uE = EE
    }

    function pE() {
      return uE
    }
    let lE = !1;
    async function UE(EE, mE) {
      if (!lE) {
        lE = !0;
        try {
          const [{
            reloadBloxd: uE
          }, {
            NotificationProvider: OE
          }] = await Promise.all([Promise.resolve().then((() => XE(2391))), Promise.resolve().then((() => XE(1850)))]);
          if (!EE || !0 === await OE.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void uE(mE)
        } catch (uE) {
          console.error("Leaving the replay failed", uE)
        }
        lE = !1
      }
    }
  },
  41697: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => cE,
      g: () => CE,
      j: () => LE,
      n: () => IE
    });
    var uE = XE(460),
      OE = XE(1163),
      pE = XE(1250),
      lE = XE(51);
    const UE = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      DE = "playSessionGameNameWithVariation",
      qE = "wasMatchmakePlayer";

    function CE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j;
      (0, pE.f)(EE, UE)
    }

    function IE() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j).setItem(qE, !0)
    }

    function cE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j;
      return (0, pE.c)(EE, UE)
    }

    function LE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lE.j;
      const XE = (0, pE.c)(mE, UE),
        CE = function(EE) {
          const mE = EE.getItem(DE);
          return "string" !== typeof mE ? null : mE
        }(mE),
        IE = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j).getItem(qE)
        }(mE);
      let cE;
      return cE = null !== XE && null !== CE && (0, pE.d)(mE, UE) && function(EE, mE, XE) {
          const OE = (0, uE.Ab)(EE),
            pE = (0, uE.Ab)(mE),
            lE = (0, uE.ub)(EE),
            UE = (0, uE.ub)(mE);
          return !(OE !== pE || !XE) || OE === pE && lE === UE
        }(CE, EE, IE) ? XE : (0, OE.f)(), (0, pE.g)(mE, UE, cE), mE.setItem(DE, EE),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j).removeItem(qE)
        }(mE), cE
    }
  },
  43741: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => cE,
      e: () => UE,
      g: () => CE,
      h: () => lE,
      l: () => DE,
      p: () => IE
    });
    var uE = XE(5828);
    let OE = null,
      pE = null;

    function lE(EE, mE) {
      return OE = EE, pE = null, DE(mE), () => {
        OE === EE && (OE = null, pE = null)
      }
    }

    function UE() {
      return null === pE ? null : {
        ...pE
      }
    }

    function DE(EE) {
      var mE;
      null !== (mE = OE) && void 0 !== mE && mE(EE) && (pE = {
        ...EE
      })
    }
    const qE = 1;

    function CE() {
      return function(EE, mE) {
        return null === EE ? mE : null === mE ? EE : Math.min(EE, mE)
      }("undefined" === typeof location ? null : function(EE) {
        const mE = new URLSearchParams(EE).get("renderDistanceMax");
        if (null === mE || !/^\d{1,2}$/.test(mE)) return null;
        const XE = Number(mE);
        return XE >= 1 && XE <= 64 ? XE : null
      }(location.search), (0, uE.j)() ? qE : null)
    }

    function IE(EE, mE) {
      return null === mE ? EE : {
        horizontal: Math.min(EE.horizontal, mE),
        vertical: EE.vertical
      }
    }

    function cE(EE, mE) {
      return null === mE ? EE : IE(null !== EE && void 0 !== EE ? EE : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, mE)
    }
  },
  7858: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE,
      f: () => pE,
      i: () => UE
    });
    var uE = XE(4218),
      OE = XE(7861);

    function pE(EE) {
      let {
        action: mE,
        flags: XE
      } = EE;
      return "mid-fire" === mE && 0 !== (XE & uE.e.AltLeftClick)
    }
    const lE = new Set;

    function UE(EE) {
      return lE.add(EE), () => {
        lE.delete(EE)
      }
    }

    function DE(EE) {
      const mE = OE.d[255 & EE];
      if (void 0 === mE) return;
      const XE = EE >>> 8 & 255,
        pE = {
          action: mE,
          down: 0 !== (XE & uE.e.Down),
          flags: XE,
          press: EE >>> 16
        };
      for (const uE of lE) uE(pE)
    }
  },
  43767: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE,
      e: () => pE
    });
    let uE = null;

    function OE(EE, mE) {
      uE = {
        conn: EE,
        reason: mE
      }
    }

    function pE(EE) {
      var mE;
      const XE = (null === (mE = uE) || void 0 === mE ? void 0 : mE.conn) === EE ? uE.reason : null;
      return uE = null, XE
    }
  },
  41223: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => CE,
      g: () => DE,
      h: () => UE,
      i: () => qE
    });
    var uE = XE(2642);
    let OE = null,
      pE = 0;
    const lE = new Set;

    function UE() {
      return OE
    }

    function DE() {
      return pE
    }

    function qE(EE) {
      OE = EE, pE++, (0, uE.d)();
      for (const mE of lE) mE()
    }

    function CE(EE) {
      lE.add(EE)
    }
  },
  43856: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      e: () => OE
    });
    let uE = {
      fire: () => {},
      close: () => {}
    };

    function OE(EE) {
      uE = EE
    }

    function pE() {
      return uE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);