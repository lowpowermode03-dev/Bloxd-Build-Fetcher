export const id = 127;
export const ids = [127];
export const modules = {
  44927: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => kD,
      e: () => TD
    });
    var cD = aD(28);
    let mD = !1;

    function kD() {
      return mD
    }

    function TD(DD) {
      mD !== DD && (mD = DD, cD.l.Ou("replayViewer|videoExportChanged"))
    }
  },
  44959: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD
    });
    let cD = null;

    function mD() {
      return cD ??= aD.e(78).then((() => aD(56386))).then((DD => {
        let {
          TEXTURE_NAMES: ED
        } = DD;
        return ED
      }), (DD => {
        throw cD = null, DD
      })), cD
    }
  },
  10939: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD,
      f: () => kD,
      j: () => mD
    });
    let cD = "/";

    function mD(DD) {
      cD = DD
    }

    function kD() {
      return cD
    }
    let TD = !1;
    async function vD(DD, ED) {
      if (!TD) {
        TD = !0;
        try {
          const [{
            reloadBloxd: cD
          }, {
            NotificationProvider: mD
          }] = await Promise.all([Promise.resolve().then((() => aD(2478))), Promise.resolve().then((() => aD(1870)))]);
          if (!DD || !0 === await mD.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void cD(ED)
        } catch (cD) {
          console.error("Leaving the replay failed", cD)
        }
        TD = !1
      }
    }
  },
  42972: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => yD,
      i: () => ID,
      j: () => SD,
      n: () => uD
    });
    var cD = aD(148),
      mD = aD(1135),
      kD = aD(1260),
      TD = aD(44);
    const vD = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      nD = "playSessionGameNameWithVariation",
      sD = "wasMatchmakePlayer";

    function ID() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TD.j;
      (0, kD.i)(DD, vD)
    }

    function uD() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TD.j).setItem(sD, !0)
    }

    function yD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TD.j;
      return (0, kD.c)(DD, vD)
    }

    function SD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TD.j;
      const aD = (0, kD.c)(ED, vD),
        ID = function(DD) {
          const ED = DD.getItem(nD);
          return "string" !== typeof ED ? null : ED
        }(ED),
        uD = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TD.j).getItem(sD)
        }(ED);
      let yD;
      return yD = null !== aD && null !== ID && (0, kD.e)(ED, vD) && function(DD, ED, aD) {
          const mD = (0, cD.Gb)(DD),
            kD = (0, cD.Gb)(ED),
            TD = (0, cD.Ab)(DD),
            vD = (0, cD.Ab)(ED);
          return !(mD !== kD || !aD) || mD === kD && TD === vD
        }(ID, DD, uD) ? aD : (0, mD.e)(), (0, kD.l)(ED, vD, yD), ED.setItem(nD, DD),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TD.j).removeItem(sD)
        }(ED), yD
    }
  },
  45015: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => yD,
      e: () => vD,
      h: () => ID,
      k: () => TD,
      o: () => nD,
      q: () => uD
    });
    var cD = aD(6563);
    let mD = null,
      kD = null;

    function TD(DD, ED) {
      return mD = DD, kD = null, nD(ED), () => {
        mD === DD && (mD = null, kD = null)
      }
    }

    function vD() {
      return null === kD ? null : {
        ...kD
      }
    }

    function nD(DD) {
      var ED;
      null !== (ED = mD) && void 0 !== ED && ED(DD) && (kD = {
        ...DD
      })
    }
    const sD = 1;

    function ID() {
      return function(DD, ED) {
        return null === DD ? ED : null === ED ? DD : Math.min(DD, ED)
      }("undefined" === typeof location ? null : function(DD) {
        const ED = new URLSearchParams(DD).get("renderDistanceMax");
        if (null === ED || !/^\d{1,2}$/.test(ED)) return null;
        const aD = Number(ED);
        return aD >= 1 && aD <= 64 ? aD : null
      }(location.search), (0, cD.m)() ? sD : null)
    }

    function uD(DD, ED) {
      return null === ED ? DD : {
        horizontal: Math.min(DD.horizontal, ED),
        vertical: DD.vertical
      }
    }

    function yD(DD, ED) {
      return null === ED ? DD : uD(null !== DD && void 0 !== DD ? DD : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, ED)
    }
  },
  8582: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => nD,
      f: () => kD,
      h: () => vD
    });
    var cD = aD(4936),
      mD = aD(8590);

    function kD(DD) {
      let {
        action: ED,
        flags: aD
      } = DD;
      return "mid-fire" === ED && 0 !== (aD & cD.b.AltLeftClick)
    }
    const TD = new Set;

    function vD(DD) {
      return TD.add(DD), () => {
        TD.delete(DD)
      }
    }

    function nD(DD) {
      const ED = mD.c[255 & DD];
      if (void 0 === ED) return;
      const aD = DD >>> 8 & 255,
        kD = {
          action: ED,
          down: 0 !== (aD & cD.b.Down),
          flags: aD,
          press: DD >>> 16
        };
      for (const cD of TD) cD(kD)
    }
  },
  45043: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD,
      h: () => kD
    });
    let cD = null;

    function mD(DD, ED) {
      cD = {
        conn: DD,
        reason: ED
      }
    }

    function kD(DD) {
      var ED;
      const aD = (null === (ED = cD) || void 0 === ED ? void 0 : ED.conn) === DD ? cD.reason : null;
      return cD = null, aD
    }
  },
  42472: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => ID,
      d: () => nD,
      h: () => vD,
      i: () => sD
    });
    var cD = aD(2779);
    let mD = null,
      kD = 0;
    const TD = new Set;

    function vD() {
      return mD
    }

    function nD() {
      return kD
    }

    function sD(DD) {
      mD = DD, kD++, (0, cD.e)();
      for (const ED of TD) ED()
    }

    function ID(DD) {
      TD.add(DD)
    }
  },
  45148: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      h: () => mD
    });
    let cD = {
      fire: () => {},
      close: () => {}
    };

    function mD(DD) {
      cD = DD
    }

    function kD() {
      return cD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);