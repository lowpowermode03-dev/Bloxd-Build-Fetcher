export const id = 126;
export const ids = [126];
export const modules = {
  44573: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK,
      c: () => XK
    });
    var pK = iK(29);
    let aK = !1;

    function AK() {
      return aK
    }

    function XK(KK) {
      aK !== KK && (aK = KK, pK.m.OU("replayViewer|videoExportChanged"))
    }
  },
  44613: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK
    });
    let pK = null;

    function aK() {
      return pK ??= iK.e(78).then((() => iK(56186))).then((KK => {
        let {
          TEXTURE_NAMES: wK
        } = KK;
        return wK
      }), (KK => {
        throw pK = null, KK
      })), pK
    }
  },
  11045: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK,
      e: () => AK,
      g: () => aK
    });
    let pK = "/";

    function aK(KK) {
      pK = KK
    }

    function AK() {
      return pK
    }
    let XK = !1;
    async function VK(KK, wK) {
      if (!XK) {
        XK = !0;
        try {
          const [{
            reloadBloxd: pK
          }, {
            NotificationProvider: aK
          }] = await Promise.all([Promise.resolve().then((() => iK(2477))), Promise.resolve().then((() => iK(1854)))]);
          if (!KK || !0 === await aK.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void pK(wK)
        } catch (pK) {
          console.error("Leaving the replay failed", pK)
        }
        XK = !1
      }
    }
  },
  42668: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => vK,
      f: () => WK,
      g: () => sK,
      h: () => UK
    });
    var pK = iK(146),
      aK = iK(1105),
      AK = iK(1197),
      XK = iK(36);
    const VK = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      rK = "playSessionGameNameWithVariation",
      QK = "wasMatchmakePlayer";

    function WK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XK.g;
      (0, AK.j)(KK, VK)
    }

    function UK() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XK.g).setItem(QK, !0)
    }

    function vK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XK.g;
      return (0, AK.c)(KK, VK)
    }

    function sK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XK.g;
      const iK = (0, AK.c)(wK, VK),
        WK = function(KK) {
          const wK = KK.getItem(rK);
          return "string" !== typeof wK ? null : wK
        }(wK),
        UK = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XK.g).getItem(QK)
        }(wK);
      let vK;
      return vK = null !== iK && null !== WK && (0, AK.f)(wK, VK) && function(KK, wK, iK) {
          const aK = (0, pK.yb)(KK),
            AK = (0, pK.yb)(wK),
            XK = (0, pK.tb)(KK),
            VK = (0, pK.tb)(wK);
          return !(aK !== AK || !iK) || aK === AK && XK === VK
        }(WK, KK, UK) ? iK : (0, aK.d)(), (0, AK.n)(wK, VK, vK), wK.setItem(rK, KK),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XK.g).removeItem(QK)
        }(wK), vK
    }
  },
  44665: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => vK,
      h: () => VK,
      j: () => WK,
      k: () => XK,
      m: () => rK,
      p: () => UK
    });
    var pK = iK(6520);
    let aK = null,
      AK = null;

    function XK(KK, wK) {
      return aK = KK, AK = null, rK(wK), () => {
        aK === KK && (aK = null, AK = null)
      }
    }

    function VK() {
      return null === AK ? null : {
        ...AK
      }
    }

    function rK(KK) {
      var wK;
      null !== (wK = aK) && void 0 !== wK && wK(KK) && (AK = {
        ...KK
      })
    }
    const QK = 1;

    function WK() {
      return function(KK, wK) {
        return null === KK ? wK : null === wK ? KK : Math.min(KK, wK)
      }("undefined" === typeof location ? null : function(KK) {
        const wK = new URLSearchParams(KK).get("renderDistanceMax");
        if (null === wK || !/^\d{1,2}$/.test(wK)) return null;
        const iK = Number(wK);
        return iK >= 1 && iK <= 64 ? iK : null
      }(location.search), (0, pK.j)() ? QK : null)
    }

    function UK(KK, wK) {
      return null === wK ? KK : {
        horizontal: Math.min(KK.horizontal, wK),
        vertical: KK.vertical
      }
    }

    function vK(KK, wK) {
      return null === wK ? KK : UK(null !== KK && void 0 !== KK ? KK : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, wK)
    }
  },
  8654: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK,
      e: () => AK,
      i: () => VK
    });
    var pK = iK(4964),
      aK = iK(8660);

    function AK(KK) {
      let {
        action: wK,
        flags: iK
      } = KK;
      return "mid-fire" === wK && 0 !== (iK & pK.c.AltLeftClick)
    }
    const XK = new Set;

    function VK(KK) {
      return XK.add(KK), () => {
        XK.delete(KK)
      }
    }

    function rK(KK) {
      const wK = aK.e[255 & KK];
      if (void 0 === wK) return;
      const iK = KK >>> 8 & 255,
        AK = {
          action: wK,
          down: 0 !== (iK & pK.c.Down),
          flags: iK,
          press: KK >>> 16
        };
      for (const pK of XK) pK(AK)
    }
  },
  44685: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => aK,
      g: () => AK
    });
    let pK = null;

    function aK(KK, wK) {
      pK = {
        conn: KK,
        reason: wK
      }
    }

    function AK(KK) {
      var wK;
      const iK = (null === (wK = pK) || void 0 === wK ? void 0 : wK.conn) === KK ? pK.reason : null;
      return pK = null, iK
    }
  },
  42161: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      h: () => rK,
      l: () => VK,
      o: () => QK
    });
    var pK = iK(2751);
    let aK = null,
      AK = 0;
    const XK = new Set;

    function VK() {
      return aK
    }

    function rK() {
      return AK
    }

    function QK(KK) {
      aK = KK, AK++, (0, pK.b)();
      for (const wK of XK) wK()
    }

    function WK(KK) {
      XK.add(KK)
    }
  },
  44796: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK,
      i: () => aK
    });
    let pK = {
      fire: () => {},
      close: () => {}
    };

    function aK(KK) {
      pK = KK
    }

    function AK() {
      return pK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);