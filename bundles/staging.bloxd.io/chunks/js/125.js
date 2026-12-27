export const id = 125;
export const ids = [125];
export const modules = {
  44601: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ,
      e: () => pZ
    });
    var aZ = QZ(23);
    let sZ = !1;

    function GZ() {
      return sZ
    }

    function pZ(ZZ) {
      sZ !== ZZ && (sZ = ZZ, aZ.l.jI("replayViewer|videoExportChanged"))
    }
  },
  44638: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ
    });
    let aZ = null;

    function sZ() {
      return aZ ??= QZ.e(77).then((() => QZ(55992))).then((ZZ => {
        let {
          TEXTURE_NAMES: fZ
        } = ZZ;
        return fZ
      }), (ZZ => {
        throw aZ = null, ZZ
      })), aZ
    }
  },
  10698: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ,
      c: () => GZ,
      g: () => sZ
    });
    let aZ = "/";

    function sZ(ZZ) {
      aZ = ZZ
    }

    function GZ() {
      return aZ
    }
    let pZ = !1;
    async function yZ(ZZ, fZ) {
      if (!pZ) {
        pZ = !0;
        try {
          const [{
            reloadBloxd: aZ
          }, {
            NotificationProvider: sZ
          }] = await Promise.all([Promise.resolve().then((() => QZ(2333))), Promise.resolve().then((() => QZ(1782)))]);
          if (!ZZ || !0 === await sZ.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void aZ(fZ)
        } catch (aZ) {
          console.error("Leaving the replay failed", aZ)
        }
        pZ = !1
      }
    }
  },
  42741: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => CZ,
      h: () => gZ,
      l: () => KZ,
      m: () => IZ
    });
    var aZ = QZ(167),
      sZ = QZ(1144),
      GZ = QZ(1235),
      pZ = QZ(34);
    const yZ = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      rZ = "playSessionGameNameWithVariation",
      NZ = "wasMatchmakePlayer";

    function gZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m;
      (0, GZ.e)(ZZ, yZ)
    }

    function IZ() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m).setItem(NZ, !0)
    }

    function CZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m;
      return (0, GZ.b)(ZZ, yZ)
    }

    function KZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pZ.m;
      const QZ = (0, GZ.b)(fZ, yZ),
        gZ = function(ZZ) {
          const fZ = ZZ.getItem(rZ);
          return "string" !== typeof fZ ? null : fZ
        }(fZ),
        IZ = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m).getItem(NZ)
        }(fZ);
      let CZ;
      return CZ = null !== QZ && null !== gZ && (0, GZ.c)(fZ, yZ) && function(ZZ, fZ, QZ) {
          const sZ = (0, aZ.Lb)(ZZ),
            GZ = (0, aZ.Lb)(fZ),
            pZ = (0, aZ.Fb)(ZZ),
            yZ = (0, aZ.Fb)(fZ);
          return !(sZ !== GZ || !QZ) || sZ === GZ && pZ === yZ
        }(gZ, ZZ, IZ) ? QZ : (0, sZ.d)(), (0, GZ.h)(fZ, yZ, CZ), fZ.setItem(rZ, ZZ),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m).removeItem(NZ)
        }(fZ), CZ
    }
  },
  44703: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => CZ,
      f: () => yZ,
      i: () => gZ,
      l: () => pZ,
      m: () => rZ,
      n: () => IZ
    });
    var aZ = QZ(6303);
    let sZ = null,
      GZ = null;

    function pZ(ZZ, fZ) {
      return sZ = ZZ, GZ = null, rZ(fZ), () => {
        sZ === ZZ && (sZ = null, GZ = null)
      }
    }

    function yZ() {
      return null === GZ ? null : {
        ...GZ
      }
    }

    function rZ(ZZ) {
      var fZ;
      null !== (fZ = sZ) && void 0 !== fZ && fZ(ZZ) && (GZ = {
        ...ZZ
      })
    }
    const NZ = 1;

    function gZ() {
      return function(ZZ, fZ) {
        return null === ZZ ? fZ : null === fZ ? ZZ : Math.min(ZZ, fZ)
      }("undefined" === typeof location ? null : function(ZZ) {
        const fZ = new URLSearchParams(ZZ).get("renderDistanceMax");
        if (null === fZ || !/^\d{1,2}$/.test(fZ)) return null;
        const QZ = Number(fZ);
        return QZ >= 1 && QZ <= 64 ? QZ : null
      }(location.search), (0, aZ.k)() ? NZ : null)
    }

    function IZ(ZZ, fZ) {
      return null === fZ ? ZZ : {
        horizontal: Math.min(ZZ.horizontal, fZ),
        vertical: ZZ.vertical
      }
    }

    function CZ(ZZ, fZ) {
      return null === fZ ? ZZ : IZ(null !== ZZ && void 0 !== ZZ ? ZZ : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, fZ)
    }
  },
  8389: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      d: () => GZ,
      h: () => yZ
    });
    var aZ = QZ(4543),
      sZ = QZ(8393);

    function GZ(ZZ) {
      let {
        action: fZ,
        flags: QZ
      } = ZZ;
      return "mid-fire" === fZ && 0 !== (QZ & aZ.e.AltLeftClick)
    }
    const pZ = new Set;

    function yZ(ZZ) {
      return pZ.add(ZZ), () => {
        pZ.delete(ZZ)
      }
    }

    function rZ(ZZ) {
      const fZ = sZ.d[255 & ZZ];
      if (void 0 === fZ) return;
      const QZ = ZZ >>> 8 & 255,
        GZ = {
          action: fZ,
          down: 0 !== (QZ & aZ.e.Down),
          flags: QZ,
          press: ZZ >>> 16
        };
      for (const aZ of pZ) aZ(GZ)
    }
  },
  44724: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      e: () => GZ
    });
    let aZ = null;

    function sZ(ZZ, fZ) {
      aZ = {
        conn: ZZ,
        reason: fZ
      }
    }

    function GZ(ZZ) {
      var fZ;
      const QZ = (null === (fZ = aZ) || void 0 === fZ ? void 0 : fZ.conn) === ZZ ? aZ.reason : null;
      return aZ = null, QZ
    }
  },
  42208: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => gZ,
      f: () => rZ,
      i: () => yZ,
      m: () => NZ
    });
    var aZ = QZ(2648);
    let sZ = null,
      GZ = 0;
    const pZ = new Set;

    function yZ() {
      return sZ
    }

    function rZ() {
      return GZ
    }

    function NZ(ZZ) {
      sZ = ZZ, GZ++, (0, aZ.d)();
      for (const fZ of pZ) fZ()
    }

    function gZ(ZZ) {
      pZ.add(ZZ)
    }
  },
  44822: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => GZ,
      f: () => sZ
    });
    let aZ = {
      fire: () => {},
      close: () => {}
    };

    function sZ(ZZ) {
      aZ = ZZ
    }

    function GZ() {
      return aZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);