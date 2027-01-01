export const id = 332;
export const ids = [332];
export const modules = {
  44834: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      reportLowDroppedToClassic: () => MC,
      reportShaderPackCouldntRun: () => pC,
      reportShaderPackFailedInGame: () => nC,
      reportShaderPackSession: () => NC
    });
    var IC = zC(453),
      wC = zC(984),
      cC = zC(2040),
      gC = zC(2511),
      yC = zC(2052),
      kC = zC(42964),
      GC = zC(1312),
      vC = zC(42955);

    function pC(CC) {
      (0, gC.reportClientError)("matchmake_failed", CC, IC.l[IC.l.SHADER_PACK])
    }

    function nC() {
      pC("shaderPack:failedToCompile"), vC.shaderPackPage.loadActivePreset().then((async CC => {
        if (null !== CC && void 0 !== CC && CC.presetCopy) {
          const {
            turnOffFailedPreset: FC
          } = await zC.e(204).then((() => zC(11384)));
          await FC(CC.presetCopy)
        } else if (null !== CC && void 0 !== CC && CC.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: CC
          } = await Promise.resolve().then((() => zC(6619)));
          CC()
        }
      })).catch((CC => {
        console.error("Failed to turn off the shader pack preset", CC)
      }))
    }

    function MC() {
      pC("shaderPack:lowDroppedToClassic"), vC.shaderPackPage.loadActivePreset().then((async CC => {
        if (null !== CC && void 0 !== CC && CC.presetCopy) {
          const {
            turnOffFailedPreset: FC
          } = await zC.e(204).then((() => zC(11384)));
          await FC(CC.presetCopy)
        } else if (null !== CC && void 0 !== CC && CC.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: CC
          } = await Promise.resolve().then((() => zC(6619)));
          CC()
        }
      })).catch((CC => {
        console.error("Failed to turn off the Low WebGL2 dropped", CC)
      }))
    }
    async function NC(CC, FC) {
      var zC;
      const IC = null === (zC = await vC.shaderPackPage.preload()) || void 0 === zC ? void 0 : zC.listing,
        gC = (0, kC.e)();
      IC && null !== gC && await yC.d.reportShaderPackSession(CC, {
        packId: IC.packId,
        sourceHash: IC.sourceHash,
        game: (0, cC.i)(FC, wC.K, "other"),
        playSessionId: gC,
        visitSessionId: (0, GC.j)()
      })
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
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);