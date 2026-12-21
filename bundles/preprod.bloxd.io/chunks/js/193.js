export const id = 193;
export const ids = [193];
export const modules = {
  10127: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      forgetOwnShaderPack: () => yE,
      forgetShaderPackActiveHint: () => fE,
      isOtherApiVersion: () => iE,
      isShaderPackActive: () => QE,
      loadOwnShaderPack: () => TE,
      pageShaderPackValidationVersion: () => sE,
      reconcileStoredShaderPackHint: () => BE,
      removeShaderPack: () => jE,
      removeShaderPackIf: () => zE,
      replaceShaderPack: () => bE,
      restoreOwnShaderPack: () => JE,
      saveShaderPack: () => PE,
      shaderPackNeedsCheck: () => RE,
      storedPackOutcome: () => SE,
      storedShaderPackFiles: () => ME,
      switchShaderPack: () => oE,
      toStoredShaderPack: () => LE
    });
    var uE = XE(5769),
      OE = XE(5766),
      pE = XE(51),
      lE = XE(5741),
      UE = XE(1120),
      DE = XE(5782),
      qE = XE(5777),
      CE = XE(5810);
    const IE = "shaderPackOwn";
    let cE = null;

    function LE(EE, mE, XE) {
      return {
        manifest: EE.manifest,
        files: (0, uE.w)(EE.files),
        validation: mE,
        ...XE && {
          listing: XE
        }
      }
    }

    function ME(EE) {
      return Object.keys(EE.files).map((mE => ({
        path: mE,
        source: EE.files[mE]
      })))
    }
    let eE = Promise.resolve();

    function AE(EE) {
      const mE = eE.then(EE);
      return eE = mE.catch((() => {})), mE
    }

    function PE(EE, mE) {
      return AE((async () => {
        const XE = await HE(EE, mE);
        return XE && void 0 === EE.preset && await pE.e.removeItem(IE), XE
      }))
    }

    function oE(EE, mE) {
      return AE((async () => {
        const XE = await (0, qE.e)(!0);
        return !(null !== XE && void 0 === XE.preset && !await pE.e.setItem(IE, XE)) && (null === EE ? (await hE(), !0) : HE(EE, mE))
      }))
    }

    function JE(EE) {
      return AE((async () => {
        var mE;
        const XE = null !== (mE = await pE.e.getItem(IE)) && void 0 !== mE ? mE : null;
        return null !== XE && await HE(XE, EE) ? (await pE.e.removeItem(IE), XE) : null
      }))
    }
    async function TE() {
      var EE;
      return null !== (EE = await pE.e.getItem(IE)) && void 0 !== EE ? EE : null
    }

    function yE() {
      return AE((async () => {
        await pE.e.removeItem(IE)
      }))
    }

    function bE(EE, mE, XE) {
      return AE((async () => JSON.stringify(await (0, qE.e)()) === JSON.stringify(EE) && (null === mE ? (await hE(), !0) : HE(mE, XE))))
    }
    async function HE(EE, mE) {
      const XE = await pE.e.setItem(qE.d, EE);
      return XE && KE(EE, mE), XE
    }
    async function hE() {
      await pE.e.removeItem(qE.d), (0, UE.j)(null)
    }

    function jE() {
      return AE(hE)
    }

    function zE(EE) {
      return AE((async () => {
        const mE = await (0, qE.e)(!0);
        return !(null === mE || !EE(mE)) && (await hE(), !0)
      }))
    }

    function QE(EE, mE) {
      return "active" === SE(EE, mE).kind
    }

    function SE(EE, mE) {
      var XE;
      if (null === EE) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, lE.h)(EE)) return {
        kind: "active"
      };
      if (iE(EE)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (XE = EE.validation) || void 0 === XE ? void 0 : XE.ok) && (EE.validation.failedInGame || !EE.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === mE) return {
        kind: "none",
        reason: "noCompiler"
      };
      const uE = RE(EE, mE);
      return !uE && EE.validation.ok ? {
        kind: "active"
      } : void 0 !== EE.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: uE ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function iE(EE) {
      return !(0, OE.f)(EE.manifest.apiVersion)
    }

    function sE(EE) {
      return cE ??= EE.wG((0, CE.shaderPackTextures)()), cE
    }

    function RE(EE, mE) {
      var XE;
      return (null === (XE = EE.validation) || void 0 === XE ? void 0 : XE.headerVersion) !== sE(mE)
    }

    function BE(EE) {
      return AE((async () => {
        const mE = await (0, qE.e)(!0);
        (null !== EE || null !== mE && null !== (0, lE.i)(mE)) && KE(mE, EE)
      }))
    }

    function fE() {
      return AE((async () => {
        (0, UE.j)(null)
      }))
    }

    function KE(EE, mE) {
      null !== EE && QE(EE, mE) && !(0, DE.shaderPackPresetTestStopsForcing)(EE) ? (0, UE.j)(null !== (0, lE.i)(EE) ? "builtIn" : "active") : (0, UE.j)(null)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);