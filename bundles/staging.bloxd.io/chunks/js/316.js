export const id = 316;
export const ids = [316];
export const modules = {
  43686: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      reportLowDroppedToClassic: () => LE,
      reportShaderPackCouldntRun: () => IE,
      reportShaderPackFailedInGame: () => cE,
      reportShaderPackSession: () => ME
    });
    var uE = XE(739),
      OE = XE(937),
      pE = XE(2027),
      lE = XE(2433),
      UE = XE(2032),
      DE = XE(41697),
      qE = XE(1246),
      CE = XE(5726);

    function IE(EE) {
      (0, lE.reportClientError)("matchmake_failed", EE, uE.o[uE.o.SHADER_PACK])
    }

    function cE() {
      IE("shaderPack:failedToCompile"), CE.shaderPackPage.loadActivePreset().then((async EE => {
        if (null !== EE && void 0 !== EE && EE.presetCopy) {
          const {
            turnOffFailedPreset: mE
          } = await XE.e(185).then((() => XE(10120)));
          await mE(EE.presetCopy)
        } else if (null !== EE && void 0 !== EE && EE.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: EE
          } = await Promise.resolve().then((() => XE(5801)));
          EE()
        }
      })).catch((EE => {
        console.error("Failed to turn off the shader pack preset", EE)
      }))
    }

    function LE() {
      IE("shaderPack:lowDroppedToClassic"), CE.shaderPackPage.loadActivePreset().then((async EE => {
        if (null !== EE && void 0 !== EE && EE.presetCopy) {
          const {
            turnOffFailedPreset: mE
          } = await XE.e(185).then((() => XE(10120)));
          await mE(EE.presetCopy)
        } else if (null !== EE && void 0 !== EE && EE.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: EE
          } = await Promise.resolve().then((() => XE(5801)));
          EE()
        }
      })).catch((EE => {
        console.error("Failed to turn off the Low WebGL2 dropped", EE)
      }))
    }
    async function ME(EE, mE) {
      var XE;
      const uE = null === (XE = await CE.shaderPackPage.preload()) || void 0 === XE ? void 0 : XE.listing,
        lE = (0, DE.c)();
      uE && null !== lE && await UE.b.reportShaderPackSession(EE, {
        packId: uE.packId,
        sourceHash: uE.sourceHash,
        game: (0, pE.e)(mE, OE.C, "other"),
        playSessionId: lE,
        visitSessionId: (0, qE.getVisitSessionId)()
      })
    }
  },
  41697: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => cE,
      g: () => CE,
      j: () => LE,
      n: () => IE
    });
    var uE = XE(460),
      OE = XE(1163),
      pE = XE(1250),
      lE = XE(51);
    const UE = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      DE = "playSessionGameNameWithVariation",
      qE = "wasMatchmakePlayer";

    function CE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j;
      (0, pE.f)(EE, UE)
    }

    function IE() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j).setItem(qE, !0)
    }

    function cE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j;
      return (0, pE.c)(EE, UE)
    }

    function LE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lE.j;
      const XE = (0, pE.c)(mE, UE),
        CE = function(EE) {
          const mE = EE.getItem(DE);
          return "string" !== typeof mE ? null : mE
        }(mE),
        IE = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j).getItem(qE)
        }(mE);
      let cE;
      return cE = null !== XE && null !== CE && (0, pE.d)(mE, UE) && function(EE, mE, XE) {
          const OE = (0, uE.Ab)(EE),
            pE = (0, uE.Ab)(mE),
            lE = (0, uE.ub)(EE),
            UE = (0, uE.ub)(mE);
          return !(OE !== pE || !XE) || OE === pE && lE === UE
        }(CE, EE, IE) ? XE : (0, OE.f)(), (0, pE.g)(mE, UE, cE), mE.setItem(DE, EE),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j).removeItem(qE)
        }(mE), cE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);