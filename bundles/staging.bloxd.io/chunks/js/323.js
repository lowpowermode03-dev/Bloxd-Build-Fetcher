export const id = 323;
export const ids = [323];
export const modules = {
  44052: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      reportLowDroppedToClassic: () => HI,
      reportShaderPackCouldntRun: () => yI,
      reportShaderPackFailedInGame: () => TI,
      reportShaderPackSession: () => vI
    });
    var AI = eI(707),
      XI = eI(894),
      aI = eI(1895),
      KI = eI(2337),
      SI = eI(1905),
      fI = eI(42087),
      GI = eI(1187),
      uI = eI(42080);

    function yI(II) {
      (0, KI.reportClientError)("matchmake_failed", II, AI.o[AI.o.SHADER_PACK])
    }

    function TI() {
      yI("shaderPack:failedToCompile"), uI.shaderPackPage.loadActivePreset().then((async II => {
        if (null !== II && void 0 !== II && II.presetCopy) {
          const {
            turnOffFailedPreset: LI
          } = await eI.e(197).then((() => eI(10140)));
          await LI(II.presetCopy)
        } else if (null !== II && void 0 !== II && II.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: II
          } = await Promise.resolve().then((() => eI(5715)));
          II()
        }
      })).catch((II => {
        console.error("Failed to turn off the shader pack preset", II)
      }))
    }

    function HI() {
      yI("shaderPack:lowDroppedToClassic"), uI.shaderPackPage.loadActivePreset().then((async II => {
        if (null !== II && void 0 !== II && II.presetCopy) {
          const {
            turnOffFailedPreset: LI
          } = await eI.e(197).then((() => eI(10140)));
          await LI(II.presetCopy)
        } else if (null !== II && void 0 !== II && II.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: II
          } = await Promise.resolve().then((() => eI(5715)));
          II()
        }
      })).catch((II => {
        console.error("Failed to turn off the Low WebGL2 dropped", II)
      }))
    }
    async function vI(II, LI) {
      var eI;
      const AI = null === (eI = await uI.shaderPackPage.preload()) || void 0 === eI ? void 0 : eI.listing,
        KI = (0, fI.e)();
      AI && null !== KI && await SI.b.reportShaderPackSession(II, {
        packId: AI.packId,
        sourceHash: AI.sourceHash,
        game: (0, aI.e)(LI, XI.E, "other"),
        playSessionId: KI,
        visitSessionId: (0, GI.getVisitSessionId)()
      })
    }
  },
  42087: (II, LI, eI) => {
    eI.d(LI, {
      e: () => TI,
      f: () => uI,
      h: () => HI,
      i: () => yI
    });
    var AI = eI(441),
      XI = eI(1091),
      aI = eI(1194),
      KI = eI(42);
    const SI = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      fI = "playSessionGameNameWithVariation",
      GI = "wasMatchmakePlayer";

    function uI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KI.j;
      (0, aI.l)(II, SI)
    }

    function yI() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KI.j).setItem(GI, !0)
    }

    function TI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KI.j;
      return (0, aI.e)(II, SI)
    }

    function HI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KI.j;
      const eI = (0, aI.e)(LI, SI),
        uI = function(II) {
          const LI = II.getItem(fI);
          return "string" !== typeof LI ? null : LI
        }(LI),
        yI = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KI.j).getItem(GI)
        }(LI);
      let TI;
      return TI = null !== eI && null !== uI && (0, aI.i)(LI, SI) && function(II, LI, eI) {
          const XI = (0, AI.Ib)(II),
            aI = (0, AI.Ib)(LI),
            KI = (0, AI.Fb)(II),
            SI = (0, AI.Fb)(LI);
          return !(XI !== aI || !eI) || XI === aI && KI === SI
        }(uI, II, yI) ? eI : (0, XI.e)(), (0, aI.m)(LI, SI, TI), LI.setItem(fI, II),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KI.j).removeItem(GI)
        }(LI), TI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);