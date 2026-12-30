export const id = 330;
export const ids = [330];
export const modules = {
  44931: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      reportLowDroppedToClassic: () => SD,
      reportShaderPackCouldntRun: () => uD,
      reportShaderPackFailedInGame: () => yD,
      reportShaderPackSession: () => CD
    });
    var cD = aD(412),
      mD = aD(875),
      kD = aD(2053),
      TD = aD(2536),
      vD = aD(2062),
      nD = aD(42972),
      sD = aD(1254),
      ID = aD(42967);

    function uD(DD) {
      (0, TD.reportClientError)("matchmake_failed", DD, cD.p[cD.p.SHADER_PACK])
    }

    function yD() {
      uD("shaderPack:failedToCompile"), ID.shaderPackPage.loadActivePreset().then((async DD => {
        if (null !== DD && void 0 !== DD && DD.presetCopy) {
          const {
            turnOffFailedPreset: ED
          } = await aD.e(203).then((() => aD(11115)));
          await ED(DD.presetCopy)
        } else if (null !== DD && void 0 !== DD && DD.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: DD
          } = await Promise.resolve().then((() => aD(6503)));
          DD()
        }
      })).catch((DD => {
        console.error("Failed to turn off the shader pack preset", DD)
      }))
    }

    function SD() {
      uD("shaderPack:lowDroppedToClassic"), ID.shaderPackPage.loadActivePreset().then((async DD => {
        if (null !== DD && void 0 !== DD && DD.presetCopy) {
          const {
            turnOffFailedPreset: ED
          } = await aD.e(203).then((() => aD(11115)));
          await ED(DD.presetCopy)
        } else if (null !== DD && void 0 !== DD && DD.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: DD
          } = await Promise.resolve().then((() => aD(6503)));
          DD()
        }
      })).catch((DD => {
        console.error("Failed to turn off the Low WebGL2 dropped", DD)
      }))
    }
    async function CD(DD, ED) {
      var aD;
      const cD = null === (aD = await ID.shaderPackPage.preload()) || void 0 === aD ? void 0 : aD.listing,
        TD = (0, nD.e)();
      cD && null !== TD && await vD.b.reportShaderPackSession(DD, {
        packId: cD.packId,
        sourceHash: cD.sourceHash,
        game: (0, kD.d)(ED, mD.L, "other"),
        playSessionId: TD,
        visitSessionId: (0, sD.j)()
      })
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
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);