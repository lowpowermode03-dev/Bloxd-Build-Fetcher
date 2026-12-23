export const id = 322;
export const ids = [322];
export const modules = {
  44111: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      reportLowDroppedToClassic: () => LV,
      reportShaderPackCouldntRun: () => XV,
      reportShaderPackFailedInGame: () => MV,
      reportShaderPackSession: () => jV
    });
    var kV = FV(453),
      iV = FV(940),
      lV = FV(2008),
      fV = FV(2461),
      KV = FV(2019),
      yV = FV(42107),
      IV = FV(1257),
      dV = FV(42096);

    function XV(VV) {
      (0, fV.reportClientError)("matchmake_failed", VV, kV.o[kV.o.SHADER_PACK])
    }

    function MV() {
      XV("shaderPack:failedToCompile"), dV.shaderPackPage.loadActivePreset().then((async VV => {
        if (null !== VV && void 0 !== VV && VV.presetCopy) {
          const {
            turnOffFailedPreset: GV
          } = await FV.e(198).then((() => FV(10409)));
          await GV(VV.presetCopy)
        } else if (null !== VV && void 0 !== VV && VV.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: VV
          } = await Promise.resolve().then((() => FV(5860)));
          VV()
        }
      })).catch((VV => {
        console.error("Failed to turn off the shader pack preset", VV)
      }))
    }

    function LV() {
      XV("shaderPack:lowDroppedToClassic"), dV.shaderPackPage.loadActivePreset().then((async VV => {
        if (null !== VV && void 0 !== VV && VV.presetCopy) {
          const {
            turnOffFailedPreset: GV
          } = await FV.e(198).then((() => FV(10409)));
          await GV(VV.presetCopy)
        } else if (null !== VV && void 0 !== VV && VV.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: VV
          } = await Promise.resolve().then((() => FV(5860)));
          VV()
        }
      })).catch((VV => {
        console.error("Failed to turn off the Low WebGL2 dropped", VV)
      }))
    }
    async function jV(VV, GV) {
      var FV;
      const kV = null === (FV = await dV.shaderPackPage.preload()) || void 0 === FV ? void 0 : FV.listing,
        fV = (0, yV.b)();
      kV && null !== fV && await KV.e.reportShaderPackSession(VV, {
        packId: kV.packId,
        sourceHash: kV.sourceHash,
        game: (0, lV.g)(GV, iV.H, "other"),
        playSessionId: fV,
        visitSessionId: (0, IV.getVisitSessionId)()
      })
    }
  },
  42107: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => MV,
      c: () => dV,
      f: () => LV,
      j: () => XV
    });
    var kV = FV(169),
      iV = FV(1164),
      lV = FV(1263),
      fV = FV(36);
    const KV = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      yV = "playSessionGameNameWithVariation",
      IV = "wasMatchmakePlayer";

    function dV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m;
      (0, lV.j)(VV, KV)
    }

    function XV() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m).setItem(IV, !0)
    }

    function MV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m;
      return (0, lV.c)(VV, KV)
    }

    function LV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fV.m;
      const FV = (0, lV.c)(GV, KV),
        dV = function(VV) {
          const GV = VV.getItem(yV);
          return "string" !== typeof GV ? null : GV
        }(GV),
        XV = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m).getItem(IV)
        }(GV);
      let MV;
      return MV = null !== FV && null !== dV && (0, lV.g)(GV, KV) && function(VV, GV, FV) {
          const iV = (0, kV.Ab)(VV),
            lV = (0, kV.Ab)(GV),
            fV = (0, kV.vb)(VV),
            KV = (0, kV.vb)(GV);
          return !(iV !== lV || !FV) || iV === lV && fV === KV
        }(dV, VV, XV) ? FV : (0, iV.e)(), (0, lV.n)(GV, KV, MV), GV.setItem(yV, VV),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m).removeItem(IV)
        }(GV), MV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);