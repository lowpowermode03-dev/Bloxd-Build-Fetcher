export const id = 330;
export const ids = [330];
export const modules = {
  44522: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      reportLowDroppedToClassic: () => Fm,
      reportShaderPackCouldntRun: () => ym,
      reportShaderPackFailedInGame: () => em,
      reportShaderPackSession: () => bm
    });
    var am = Qm(433),
      Xm = Qm(896),
      Om = Qm(1985),
      nm = Qm(2469),
      gm = Qm(1994),
      Ym = Qm(42596),
      cm = Qm(1189),
      Km = Qm(42585);

    function ym(mm) {
      (0, nm.reportClientError)("matchmake_failed", mm, am.k[am.k.SHADER_PACK])
    }

    function em() {
      ym("shaderPack:failedToCompile"), Km.shaderPackPage.loadActivePreset().then((async mm => {
        if (null !== mm && void 0 !== mm && mm.presetCopy) {
          const {
            turnOffFailedPreset: xm
          } = await Qm.e(203).then((() => Qm(11086)));
          await xm(mm.presetCopy)
        } else if (null !== mm && void 0 !== mm && mm.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: mm
          } = await Promise.resolve().then((() => Qm(6511)));
          mm()
        }
      })).catch((mm => {
        console.error("Failed to turn off the shader pack preset", mm)
      }))
    }

    function Fm() {
      ym("shaderPack:lowDroppedToClassic"), Km.shaderPackPage.loadActivePreset().then((async mm => {
        if (null !== mm && void 0 !== mm && mm.presetCopy) {
          const {
            turnOffFailedPreset: xm
          } = await Qm.e(203).then((() => Qm(11086)));
          await xm(mm.presetCopy)
        } else if (null !== mm && void 0 !== mm && mm.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: mm
          } = await Promise.resolve().then((() => Qm(6511)));
          mm()
        }
      })).catch((mm => {
        console.error("Failed to turn off the Low WebGL2 dropped", mm)
      }))
    }
    async function bm(mm, xm) {
      var Qm;
      const am = null === (Qm = await Km.shaderPackPage.preload()) || void 0 === Qm ? void 0 : Qm.listing,
        nm = (0, Ym.e)();
      am && null !== nm && await gm.b.reportShaderPackSession(mm, {
        packId: am.packId,
        sourceHash: am.sourceHash,
        game: (0, Om.i)(xm, Xm.K, "other"),
        playSessionId: nm,
        visitSessionId: (0, cm.g)()
      })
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
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);