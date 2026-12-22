export const id = 202;
export const ids = [201, 202, 206];
export const modules = {
  10329: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      forgetOwnShaderPack: () => wF,
      forgetShaderPackActiveHint: () => DF,
      isOtherApiVersion: () => kF,
      isShaderPackActive: () => tF,
      loadOwnShaderPack: () => MF,
      pageShaderPackValidationVersion: () => PF,
      reconcileStoredShaderPackHint: () => IF,
      removeShaderPack: () => gF,
      removeShaderPackIf: () => fF,
      replaceShaderPack: () => aF,
      restoreOwnShaderPack: () => QF,
      saveShaderPack: () => bF,
      shaderPackNeedsCheck: () => nF,
      storedPackOutcome: () => XF,
      storedShaderPackFiles: () => JF,
      switchShaderPack: () => vF,
      toStoredShaderPack: () => CF
    });
    var EF = yF(8022),
      VF = yF(8013),
      UF = yF(36),
      ZF = yF(5856),
      pF = yF(1017),
      uF = yF(5813),
      HF = yF(10338),
      NF = yF(10313);
    const rF = "shaderPackOwn";
    let AF = null;

    function CF(FF, LF, yF) {
      return {
        manifest: FF.manifest,
        files: (0, EF.x)(FF.files),
        validation: LF,
        ...yF && {
          listing: yF
        }
      }
    }

    function JF(FF) {
      return Object.keys(FF.files).map((LF => ({
        path: LF,
        source: FF.files[LF]
      })))
    }
    let GF = Promise.resolve();

    function eF(FF) {
      const LF = GF.then(FF);
      return GF = LF.catch((() => {})), LF
    }

    function bF(FF, LF) {
      return eF((async () => {
        const yF = await RF(FF, LF);
        return yF && void 0 === FF.preset && await UF.f.removeItem(rF), yF
      }))
    }

    function vF(FF, LF) {
      return eF((async () => {
        const yF = await (0, HF.h)(!0);
        return !(null !== yF && void 0 === yF.preset && !await UF.f.setItem(rF, yF)) && (null === FF ? (await qF(), !0) : RF(FF, LF))
      }))
    }

    function QF(FF) {
      return eF((async () => {
        var LF;
        const yF = null !== (LF = await UF.f.getItem(rF)) && void 0 !== LF ? LF : null;
        return null !== yF && await RF(yF, FF) ? (await UF.f.removeItem(rF), yF) : null
      }))
    }
    async function MF() {
      var FF;
      return null !== (FF = await UF.f.getItem(rF)) && void 0 !== FF ? FF : null
    }

    function wF() {
      return eF((async () => {
        await UF.f.removeItem(rF)
      }))
    }

    function aF(FF, LF, yF) {
      return eF((async () => JSON.stringify(await (0, HF.h)()) === JSON.stringify(FF) && (null === LF ? (await qF(), !0) : RF(LF, yF))))
    }
    async function RF(FF, LF) {
      const yF = await UF.f.setItem(HF.e, FF);
      return yF && WF(FF, LF), yF
    }
    async function qF() {
      await UF.f.removeItem(HF.e), (0, pF.i)(null)
    }

    function gF() {
      return eF(qF)
    }

    function fF(FF) {
      return eF((async () => {
        const LF = await (0, HF.h)(!0);
        return !(null === LF || !FF(LF)) && (await qF(), !0)
      }))
    }

    function tF(FF, LF) {
      return "active" === XF(FF, LF).kind
    }

    function XF(FF, LF) {
      var yF;
      if (null === FF) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, ZF.l)(FF)) return {
        kind: "active"
      };
      if (kF(FF)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (yF = FF.validation) || void 0 === yF ? void 0 : yF.ok) && (FF.validation.failedInGame || !FF.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === LF) return {
        kind: "none",
        reason: "noCompiler"
      };
      const EF = nF(FF, LF);
      return !EF && FF.validation.ok ? {
        kind: "active"
      } : void 0 !== FF.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: EF ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function kF(FF) {
      return !(0, VF.m)(FF.manifest.apiVersion)
    }

    function PF(FF) {
      return AF ??= FF.YK((0, NF.shaderPackTextures)()), AF
    }

    function nF(FF, LF) {
      var yF;
      return (null === (yF = FF.validation) || void 0 === yF ? void 0 : yF.headerVersion) !== PF(LF)
    }

    function IF(FF) {
      return eF((async () => {
        const LF = await (0, HF.h)(!0);
        (null !== FF || null !== LF && null !== (0, ZF.m)(LF)) && WF(LF, FF)
      }))
    }

    function DF() {
      return eF((async () => {
        (0, pF.i)(null)
      }))
    }

    function WF(FF, LF) {
      null !== FF && tF(FF, LF) && !(0, uF.shaderPackPresetTestStopsForcing)(FF) ? (0, pF.i)(null !== (0, ZF.m)(FF) ? "builtIn" : "active") : (0, pF.i)(null)
    }
  },
  10313: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      shaderPackTextures: () => pF
    });
    var EF = yF(8022);
    let VF = null,
      UF = null;

    function ZF() {
      return UF ??= Promise.all([yF.e(100), yF.e(175)]).then((() => yF(43989))).then((FF => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: LF,
          textureNameToIndex: yF,
          textureAnimationData: UF
        } = FF;
        return VF ??= (0, EF.m)(yF, UF, LF), VF
      })), UF
    }

    function pF() {
      if (null === VF) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return VF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);