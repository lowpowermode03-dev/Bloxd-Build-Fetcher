export const id = 202;
export const ids = [201, 202, 206];
export const modules = {
  10144: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      forgetOwnShaderPack: () => dI,
      forgetShaderPackActiveHint: () => MI,
      isOtherApiVersion: () => lI,
      isShaderPackActive: () => WI,
      loadOwnShaderPack: () => zI,
      pageShaderPackValidationVersion: () => nI,
      reconcileStoredShaderPackHint: () => OI,
      removeShaderPack: () => UI,
      removeShaderPackIf: () => sI,
      replaceShaderPack: () => CI,
      restoreOwnShaderPack: () => pI,
      saveShaderPack: () => BI,
      shaderPackNeedsCheck: () => DI,
      storedPackOutcome: () => FI,
      storedShaderPackFiles: () => vI,
      switchShaderPack: () => hI,
      toStoredShaderPack: () => HI
    });
    var AI = eI(7931),
      XI = eI(7926),
      aI = eI(42),
      KI = eI(5717),
      SI = eI(1059),
      fI = eI(5681),
      GI = eI(10150),
      uI = eI(10120);
    const yI = "shaderPackOwn";
    let TI = null;

    function HI(II, LI, eI) {
      return {
        manifest: II.manifest,
        files: (0, AI.p)(II.files),
        validation: LI,
        ...eI && {
          listing: eI
        }
      }
    }

    function vI(II) {
      return Object.keys(II.files).map((LI => ({
        path: LI,
        source: II.files[LI]
      })))
    }
    let cI = Promise.resolve();

    function JI(II) {
      const LI = cI.then(II);
      return cI = LI.catch((() => {})), LI
    }

    function BI(II, LI) {
      return JI((async () => {
        const eI = await wI(II, LI);
        return eI && void 0 === II.preset && await aI.d.removeItem(yI), eI
      }))
    }

    function hI(II, LI) {
      return JI((async () => {
        const eI = await (0, GI.g)(!0);
        return !(null !== eI && void 0 === eI.preset && !await aI.d.setItem(yI, eI)) && (null === II ? (await mI(), !0) : wI(II, LI))
      }))
    }

    function pI(II) {
      return JI((async () => {
        var LI;
        const eI = null !== (LI = await aI.d.getItem(yI)) && void 0 !== LI ? LI : null;
        return null !== eI && await wI(eI, II) ? (await aI.d.removeItem(yI), eI) : null
      }))
    }
    async function zI() {
      var II;
      return null !== (II = await aI.d.getItem(yI)) && void 0 !== II ? II : null
    }

    function dI() {
      return JI((async () => {
        await aI.d.removeItem(yI)
      }))
    }

    function CI(II, LI, eI) {
      return JI((async () => JSON.stringify(await (0, GI.g)()) === JSON.stringify(II) && (null === LI ? (await mI(), !0) : wI(LI, eI))))
    }
    async function wI(II, LI) {
      const eI = await aI.d.setItem(GI.d, II);
      return eI && NI(II, LI), eI
    }
    async function mI() {
      await aI.d.removeItem(GI.d), (0, SI.h)(null)
    }

    function UI() {
      return JI(mI)
    }

    function sI(II) {
      return JI((async () => {
        const LI = await (0, GI.g)(!0);
        return !(null === LI || !II(LI)) && (await mI(), !0)
      }))
    }

    function WI(II, LI) {
      return "active" === FI(II, LI).kind
    }

    function FI(II, LI) {
      var eI;
      if (null === II) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, KI.m)(II)) return {
        kind: "active"
      };
      if (lI(II)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (eI = II.validation) || void 0 === eI ? void 0 : eI.ok) && (II.validation.failedInGame || !II.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === LI) return {
        kind: "none",
        reason: "noCompiler"
      };
      const AI = DI(II, LI);
      return !AI && II.validation.ok ? {
        kind: "active"
      } : void 0 !== II.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: AI ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function lI(II) {
      return !(0, XI.i)(II.manifest.apiVersion)
    }

    function nI(II) {
      return TI ??= II.kN((0, uI.shaderPackTextures)()), TI
    }

    function DI(II, LI) {
      var eI;
      return (null === (eI = II.validation) || void 0 === eI ? void 0 : eI.headerVersion) !== nI(LI)
    }

    function OI(II) {
      return JI((async () => {
        const LI = await (0, GI.g)(!0);
        (null !== II || null !== LI && null !== (0, KI.q)(LI)) && NI(LI, II)
      }))
    }

    function MI() {
      return JI((async () => {
        (0, SI.h)(null)
      }))
    }

    function NI(II, LI) {
      null !== II && WI(II, LI) && !(0, fI.shaderPackPresetTestStopsForcing)(II) ? (0, SI.h)(null !== (0, KI.q)(II) ? "builtIn" : "active") : (0, SI.h)(null)
    }
  },
  10120: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      shaderPackTextures: () => SI
    });
    var AI = eI(7931);
    let XI = null,
      aI = null;

    function KI() {
      return aI ??= Promise.all([eI.e(100), eI.e(175)]).then((() => eI(43825))).then((II => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: LI,
          textureNameToIndex: eI,
          textureAnimationData: aI
        } = II;
        return XI ??= (0, AI.h)(eI, aI, LI), XI
      })), aI
    }

    function SI() {
      if (null === XI) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return XI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);