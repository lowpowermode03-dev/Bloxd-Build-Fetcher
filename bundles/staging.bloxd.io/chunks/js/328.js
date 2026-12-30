export const id = 328;
export const ids = [328];
export const modules = {
  44886: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      reportLowDroppedToClassic: () => am,
      reportShaderPackCouldntRun: () => hm,
      reportShaderPackFailedInGame: () => bm,
      reportShaderPackSession: () => km
    });
    var dm = Um(454),
      xm = Um(906),
      Am = Um(1976),
      Dm = Um(2483),
      Bm = Um(1988),
      Pm = Um(43027),
      Lm = Um(1197),
      Fm = Um(43023);

    function hm(mm) {
      (0, Dm.reportClientError)("matchmake_failed", mm, dm.n[dm.n.SHADER_PACK])
    }

    function bm() {
      hm("shaderPack:failedToCompile"), Fm.shaderPackPage.loadActivePreset().then((async mm => {
        if (null !== mm && void 0 !== mm && mm.presetCopy) {
          const {
            turnOffFailedPreset: Hm
          } = await Um.e(202).then((() => Um(11102)));
          await Hm(mm.presetCopy)
        } else if (null !== mm && void 0 !== mm && mm.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: mm
          } = await Promise.resolve().then((() => Um(6431)));
          mm()
        }
      })).catch((mm => {
        console.error("Failed to turn off the shader pack preset", mm)
      }))
    }

    function am() {
      hm("shaderPack:lowDroppedToClassic"), Fm.shaderPackPage.loadActivePreset().then((async mm => {
        if (null !== mm && void 0 !== mm && mm.presetCopy) {
          const {
            turnOffFailedPreset: Hm
          } = await Um.e(202).then((() => Um(11102)));
          await Hm(mm.presetCopy)
        } else if (null !== mm && void 0 !== mm && mm.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: mm
          } = await Promise.resolve().then((() => Um(6431)));
          mm()
        }
      })).catch((mm => {
        console.error("Failed to turn off the Low WebGL2 dropped", mm)
      }))
    }
    async function km(mm, Hm) {
      var Um;
      const dm = null === (Um = await Fm.shaderPackPage.preload()) || void 0 === Um ? void 0 : Um.listing,
        Dm = (0, Pm.d)();
      dm && null !== Dm && await Bm.d.reportShaderPackSession(mm, {
        packId: dm.packId,
        sourceHash: dm.sourceHash,
        game: (0, Am.g)(Hm, xm.H, "other"),
        playSessionId: Dm,
        visitSessionId: (0, Lm.f)()
      })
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
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);