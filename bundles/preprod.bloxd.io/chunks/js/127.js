export const id = 127;
export const ids = [127];
export const modules = {
  45082: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      i: () => dU
    });
    var EU = aU(31);
    let cU = !1;

    function XU() {
      return cU
    }

    function dU(UU) {
      cU !== UU && (cU = UU, EU.n.Ov("replayViewer|videoExportChanged"))
    }
  },
  45114: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    let EU = null;

    function cU() {
      return EU ??= aU.e(78).then((() => aU(56658))).then((UU => {
        let {
          TEXTURE_NAMES: pU
        } = UU;
        return pU
      }), (UU => {
        throw EU = null, UU
      })), EU
    }
  },
  11066: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU,
      g: () => XU,
      j: () => cU
    });
    let EU = "/";

    function cU(UU) {
      EU = UU
    }

    function XU() {
      return EU
    }
    let dU = !1;
    async function HU(UU, pU) {
      if (!dU) {
        dU = !0;
        try {
          const [{
            reloadBloxd: EU
          }, {
            NotificationProvider: cU
          }] = await Promise.all([Promise.resolve().then((() => aU(2485))), Promise.resolve().then((() => aU(1897)))]);
          if (!UU || !0 === await cU.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void EU(pU)
        } catch (EU) {
          console.error("Leaving the replay failed", EU)
        }
        dU = !1
      }
    }
  },
  43231: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => VU,
      f: () => DU,
      g: () => bU,
      k: () => AU
    });
    var EU = aU(153),
      cU = aU(1177),
      XU = aU(1282),
      dU = aU(43);
    const HU = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      sU = "playSessionGameNameWithVariation",
      hU = "wasMatchmakePlayer";

    function DU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j;
      (0, XU.i)(UU, HU)
    }

    function vU(UU, pU, aU) {
      const cU = (0, EU.Mb)(UU),
        XU = (0, EU.Mb)(pU),
        dU = (0, EU.Gb)(UU),
        HU = (0, EU.Gb)(pU);
      return !(cU !== XU || !aU) || cU === XU && dU === HU
    }

    function AU() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j).setItem(hU, !0)
    }

    function nU() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j).removeItem(hU)
    }

    function MU() {
      return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j).getItem(hU)
    }

    function KU(UU) {
      const pU = UU.getItem(sU);
      return "string" !== typeof pU ? null : pU
    }

    function VU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j;
      return (0, XU.e)(UU, HU)
    }

    function bU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dU.j;
      const aU = (0, XU.e)(pU, HU),
        EU = KU(pU),
        hU = MU(pU);
      let DU;
      return DU = null !== aU && null !== EU && (0, XU.f)(pU, HU) && vU(EU, UU, hU) ? aU : (0, cU.d)(), (0, XU.j)(pU, HU, DU), pU.setItem(sU, UU), nU(pU), DU
    }
  },
  45168: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => MU,
      f: () => HU,
      i: () => AU,
      l: () => dU,
      n: () => sU,
      q: () => nU
    });
    var EU = aU(6684);
    let cU = null,
      XU = null;

    function dU(UU, pU) {
      return cU = UU, XU = null, sU(pU), () => {
        cU === UU && (cU = null, XU = null)
      }
    }

    function HU() {
      return null === XU ? null : {
        ...XU
      }
    }

    function sU(UU) {
      var pU;
      null !== (pU = cU) && void 0 !== pU && pU(UU) && (XU = {
        ...UU
      })
    }

    function hU(UU) {
      const pU = new URLSearchParams(UU).get("renderDistanceMax");
      if (null === pU || !/^\d{1,2}$/.test(pU)) return null;
      const aU = Number(pU);
      return aU >= 1 && aU <= 64 ? aU : null
    }
    const DU = 1;

    function vU(UU, pU) {
      return null === UU ? pU : null === pU ? UU : Math.min(UU, pU)
    }

    function AU() {
      return vU("undefined" === typeof location ? null : hU(location.search), (0, EU.k)() ? DU : null)
    }

    function nU(UU, pU) {
      return null === pU ? UU : {
        horizontal: Math.min(UU.horizontal, pU),
        vertical: UU.vertical
      }
    }

    function MU(UU, pU) {
      return null === pU ? UU : nU(null !== UU && void 0 !== UU ? UU : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, pU)
    }
  },
  8678: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => sU,
      f: () => XU,
      i: () => HU
    });
    var EU = aU(5061),
      cU = aU(8684);

    function XU(UU) {
      let {
        action: pU,
        flags: aU
      } = UU;
      return "mid-fire" === pU && 0 !== (aU & EU.d.AltLeftClick)
    }
    const dU = new Set;

    function HU(UU) {
      return dU.add(UU), () => {
        dU.delete(UU)
      }
    }

    function sU(UU) {
      const pU = cU.c[255 & UU];
      if (void 0 === pU) return;
      const aU = UU >>> 8 & 255,
        XU = {
          action: pU,
          down: 0 !== (aU & EU.d.Down),
          flags: aU,
          press: UU >>> 16
        };
      for (const EU of dU) EU(XU)
    }
  },
  45185: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU,
      e: () => XU
    });
    let EU = null;

    function cU(UU, pU) {
      EU = {
        conn: UU,
        reason: pU
      }
    }

    function XU(UU) {
      var pU;
      const aU = (null === (pU = EU) || void 0 === pU ? void 0 : pU.conn) === UU ? EU.reason : null;
      return EU = null, aU
    }
  },
  42680: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => DU,
      g: () => sU,
      h: () => HU,
      l: () => hU
    });
    var EU = aU(2770);
    let cU = null,
      XU = 0;
    const dU = new Set;

    function HU() {
      return cU
    }

    function sU() {
      return XU
    }

    function hU(UU) {
      cU = UU, XU++, (0, EU.c)();
      for (const pU of dU) pU()
    }

    function DU(UU) {
      dU.add(UU)
    }
  },
  45298: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      g: () => cU
    });
    let EU = {
      fire: () => {},
      close: () => {}
    };

    function cU(UU) {
      EU = UU
    }

    function XU() {
      return EU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);