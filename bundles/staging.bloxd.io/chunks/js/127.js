export const id = 127;
export const ids = [127];
export const modules = {
  44825: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      h: () => gC
    });
    var IC = zC(37);
    let wC = !1;

    function cC() {
      return wC
    }

    function gC(CC) {
      wC !== CC && (wC = CC, IC.k.sp("replayViewer|videoExportChanged"))
    }
  },
  44863: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC
    });
    let IC = null;

    function wC() {
      return IC ??= zC.e(78).then((() => zC(56194))).then((CC => {
        let {
          TEXTURE_NAMES: FC
        } = CC;
        return FC
      }), (CC => {
        throw IC = null, CC
      })), IC
    }
  },
  11172: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC,
      g: () => cC,
      i: () => wC
    });
    let IC = "/";

    function wC(CC) {
      IC = CC
    }

    function cC() {
      return IC
    }
    let gC = !1;
    async function yC(CC, FC) {
      if (!gC) {
        gC = !0;
        try {
          const [{
            reloadBloxd: IC
          }, {
            NotificationProvider: wC
          }] = await Promise.all([Promise.resolve().then((() => zC(2470))), Promise.resolve().then((() => zC(1874)))]);
          if (!CC || !0 === await wC.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void IC(FC)
        } catch (IC) {
          console.error("Leaving the replay failed", IC)
        }
        gC = !1
      }
    }
  },
  42964: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => tC,
      i: () => vC,
      m: () => JC,
      p: () => nC
    });
    var IC = zC(169),
      wC = zC(1221),
      cC = zC(1316),
      gC = zC(53);
    const yC = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      kC = "playSessionGameNameWithVariation",
      GC = "wasMatchmakePlayer";

    function vC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gC.m;
      (0, cC.i)(CC, yC)
    }

    function pC(CC, FC, zC) {
      const wC = (0, IC.Ab)(CC),
        cC = (0, IC.Ab)(FC),
        gC = (0, IC.xb)(CC),
        yC = (0, IC.xb)(FC);
      return !(wC !== cC || !zC) || wC === cC && gC === yC
    }

    function nC() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gC.m).setItem(GC, !0)
    }

    function MC() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gC.m).removeItem(GC)
    }

    function NC() {
      return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gC.m).getItem(GC)
    }

    function iC(CC) {
      const FC = CC.getItem(kC);
      return "string" !== typeof FC ? null : FC
    }

    function tC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gC.m;
      return (0, cC.d)(CC, yC)
    }

    function JC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gC.m;
      const zC = (0, cC.d)(FC, yC),
        IC = iC(FC),
        GC = NC(FC);
      let vC;
      return vC = null !== zC && null !== IC && (0, cC.h)(FC, yC) && pC(IC, CC, GC) ? zC : (0, wC.h)(), (0, cC.m)(FC, yC, vC), FC.setItem(kC, CC), MC(FC), vC
    }
  },
  44926: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => NC,
      f: () => yC,
      g: () => nC,
      h: () => gC,
      l: () => kC,
      m: () => MC
    });
    var IC = zC(6678);
    let wC = null,
      cC = null;

    function gC(CC, FC) {
      return wC = CC, cC = null, kC(FC), () => {
        wC === CC && (wC = null, cC = null)
      }
    }

    function yC() {
      return null === cC ? null : {
        ...cC
      }
    }

    function kC(CC) {
      var FC;
      null !== (FC = wC) && void 0 !== FC && FC(CC) && (cC = {
        ...CC
      })
    }

    function GC(CC) {
      const FC = new URLSearchParams(CC).get("renderDistanceMax");
      if (null === FC || !/^\d{1,2}$/.test(FC)) return null;
      const zC = Number(FC);
      return zC >= 1 && zC <= 64 ? zC : null
    }
    const vC = 1;

    function pC(CC, FC) {
      return null === CC ? FC : null === FC ? CC : Math.min(CC, FC)
    }

    function nC() {
      return pC("undefined" === typeof location ? null : GC(location.search), (0, IC.l)() ? vC : null)
    }

    function MC(CC, FC) {
      return null === FC ? CC : {
        horizontal: Math.min(CC.horizontal, FC),
        vertical: CC.vertical
      }
    }

    function NC(CC, FC) {
      return null === FC ? CC : MC(null !== CC && void 0 !== CC ? CC : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, FC)
    }
  },
  8717: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC,
      d: () => cC,
      h: () => yC
    });
    var IC = zC(5071),
      wC = zC(8724);

    function cC(CC) {
      let {
        action: FC,
        flags: zC
      } = CC;
      return "mid-fire" === FC && 0 !== (zC & IC.e.AltLeftClick)
    }
    const gC = new Set;

    function yC(CC) {
      return gC.add(CC), () => {
        gC.delete(CC)
      }
    }

    function kC(CC) {
      const FC = wC.c[255 & CC];
      if (void 0 === FC) return;
      const zC = CC >>> 8 & 255,
        cC = {
          action: FC,
          down: 0 !== (zC & IC.e.Down),
          flags: zC,
          press: CC >>> 16
        };
      for (const IC of gC) IC(cC)
    }
  },
  44945: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC,
      e: () => cC
    });
    let IC = null;

    function wC(CC, FC) {
      IC = {
        conn: CC,
        reason: FC
      }
    }

    function cC(CC) {
      var FC;
      const zC = (null === (FC = IC) || void 0 === FC ? void 0 : FC.conn) === CC ? IC.reason : null;
      return IC = null, zC
    }
  },
  42445: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => vC,
      e: () => kC,
      f: () => yC,
      j: () => GC
    });
    var IC = zC(2757);
    let wC = null,
      cC = 0;
    const gC = new Set;

    function yC() {
      return wC
    }

    function kC() {
      return cC
    }

    function GC(CC) {
      wC = CC, cC++, (0, IC.e)();
      for (const FC of gC) FC()
    }

    function vC(CC) {
      gC.add(CC)
    }
  },
  45054: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => cC,
      c: () => wC
    });
    let IC = {
      fire: () => {},
      close: () => {}
    };

    function wC(CC) {
      IC = CC
    }

    function cC() {
      return IC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);