export const id = 209;
export const ids = [208, 209, 212];
export const modules = {
  11263: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      forgetOwnShaderPack: () => fU,
      forgetShaderPackActiveHint: () => uU,
      isOtherApiVersion: () => ZU,
      isShaderPackActive: () => PU,
      loadOwnShaderPack: () => TU,
      pageShaderPackValidationVersion: () => xU,
      reconcileStoredShaderPackHint: () => BU,
      removeShaderPack: () => RU,
      removeShaderPackIf: () => FU,
      replaceShaderPack: () => WU,
      restoreOwnShaderPack: () => rU,
      saveShaderPack: () => bU,
      shaderPackNeedsCheck: () => zU,
      storedPackOutcome: () => IU,
      storedShaderPackFiles: () => MU,
      switchShaderPack: () => CU,
      toStoredShaderPack: () => nU
    });
    var EU = aU(8907),
      cU = aU(8898),
      XU = aU(43),
      dU = aU(6620),
      HU = aU(1135),
      sU = aU(6586),
      hU = aU(11270),
      DU = aU(11237);
    const vU = "shaderPackOwn";
    let AU = null;

    function nU(UU, pU, aU) {
      return {
        manifest: UU.manifest,
        files: (0, EU.x)(UU.files),
        validation: pU,
        ...aU && {
          listing: aU
        }
      }
    }

    function MU(UU) {
      return Object.keys(UU.files).map((pU => ({
        path: pU,
        source: UU.files[pU]
      })))
    }
    let KU = Promise.resolve();

    function VU(UU) {
      const pU = KU.then(UU);
      return KU = pU.catch((() => {})), pU
    }

    function bU(UU, pU) {
      return VU((async () => {
        const aU = await qU(UU, pU);
        return aU && void 0 === UU.preset && await XU.f.removeItem(vU), aU
      }))
    }

    function CU(UU, pU) {
      return VU((async () => {
        const aU = await (0, hU.e)(!0);
        return !(null !== aU && void 0 === aU.preset && !await XU.f.setItem(vU, aU)) && (null === UU ? (await lU(), !0) : qU(UU, pU))
      }))
    }

    function rU(UU) {
      return VU((async () => {
        var pU;
        const aU = null !== (pU = await XU.f.getItem(vU)) && void 0 !== pU ? pU : null;
        return null !== aU && await qU(aU, UU) ? (await XU.f.removeItem(vU), aU) : null
      }))
    }
    async function TU() {
      var UU;
      return null !== (UU = await XU.f.getItem(vU)) && void 0 !== UU ? UU : null
    }

    function fU() {
      return VU((async () => {
        await XU.f.removeItem(vU)
      }))
    }

    function WU(UU, pU, aU) {
      return VU((async () => JSON.stringify(await (0, hU.e)()) === JSON.stringify(UU) && (null === pU ? (await lU(), !0) : qU(pU, aU))))
    }
    async function qU(UU, pU) {
      const aU = await XU.f.setItem(hU.c, UU);
      return aU && YU(UU, pU), aU
    }
    async function lU() {
      await XU.f.removeItem(hU.c), (0, HU.f)(null)
    }

    function RU() {
      return VU(lU)
    }

    function FU(UU) {
      return VU((async () => {
        const pU = await (0, hU.e)(!0);
        return !(null === pU || !UU(pU)) && (await lU(), !0)
      }))
    }

    function PU(UU, pU) {
      return "active" === IU(UU, pU).kind
    }

    function IU(UU, pU) {
      var aU;
      if (null === UU) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, dU.k)(UU)) return {
        kind: "active"
      };
      if (ZU(UU)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (aU = UU.validation) || void 0 === aU ? void 0 : aU.ok) && (UU.validation.failedInGame || !UU.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === pU) return {
        kind: "none",
        reason: "noCompiler"
      };
      const EU = zU(UU, pU);
      return !EU && UU.validation.ok ? {
        kind: "active"
      } : void 0 !== UU.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: EU ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function ZU(UU) {
      return !(0, cU.j)(UU.manifest.apiVersion)
    }

    function xU(UU) {
      return AU ??= UU.vx((0, DU.shaderPackTextures)()), AU
    }

    function zU(UU, pU) {
      var aU;
      return (null === (aU = UU.validation) || void 0 === aU ? void 0 : aU.headerVersion) !== xU(pU)
    }

    function BU(UU) {
      return VU((async () => {
        const pU = await (0, hU.e)(!0);
        (null !== UU || null !== pU && null !== (0, dU.o)(pU)) && YU(pU, UU)
      }))
    }

    function uU() {
      return VU((async () => {
        (0, HU.f)(null)
      }))
    }

    function YU(UU, pU) {
      null !== UU && PU(UU, pU) && !(0, sU.shaderPackPresetTestStopsForcing)(UU) ? (0, HU.f)(null !== (0, dU.o)(UU) ? "builtIn" : "active") : (0, HU.f)(null)
    }
  },
  11237: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      shaderPackTextures: () => HU
    });
    var EU = aU(8907);
    let cU = null,
      XU = null;

    function dU() {
      return XU ??= Promise.all([aU.e(103), aU.e(102), aU.e(179)]).then((() => aU(44849))).then((UU => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: pU,
          textureNameToIndex: aU,
          textureAnimationData: XU
        } = UU;
        return cU ??= (0, EU.k)(aU, XU, pU), cU
      })), XU
    }

    function HU() {
      if (null === cU) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return cU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);