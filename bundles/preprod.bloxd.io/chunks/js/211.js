export const id = 211;
export const ids = [211];
export const modules = {
  55629: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      compilePagePack: () => DU,
      prefetchCompiler: () => sU,
      reconcileHint: () => hU
    });
    var EU = aU(11217),
      cU = aU(11263),
      XU = aU(11237),
      dU = aU(11252),
      HU = aU(11259);

    function sU() {
      (0, EU.loadPageShaderPackCompiler)()
    }
    async function hU() {
      const UU = await (0, EU.loadPageShaderPackCompiler)();
      await (UU ? (0, cU.reconcileStoredShaderPackHint)(UU) : (0, cU.forgetShaderPackActiveHint)())
    }
    async function DU(UU) {
      var pU;
      const aU = await (0, EU.loadPageShaderPackCompiler)();
      if (!aU) return {
        status: "none"
      };
      const sU = await (0, HU.withCurrentPreset)(UU, aU);
      let hU = null;
      const DU = () => hU ??= aU.yN((0, cU.storedShaderPackFiles)(sU), (0, XU.shaderPackTextures)()),
        vU = await (0, dU.e)(sU, aU, DU),
        AU = (0, cU.storedPackOutcome)(vU, aU);
      if ("none" === AU.kind || void 0 !== (null === (pU = UU.validation) || void 0 === pU ? void 0 : pU.failedInGame)) return {
        status: "none"
      };
      const nU = DU();
      if ("blocked" === AU.kind) return {
        status: "blocked",
        messageKey: AU.messageKey,
        variants: 0 === nU.errors.length ? nU.variants : null
      };
      if (nU.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", nU.errors), {
        status: "none"
      };
      const {
        name: MU,
        keepCircleShadows: KU
      } = vU.manifest, VU = (0, HU.shippedPresetOf)(vU);
      return {
        status: "active",
        pack: {
          name: MU,
          variants: nU.variants,
          keepCircleShadows: !0 === KU,
          ...VU && {
            preset: VU,
            presetCopy: vU
          }
        }
      }
    }
  },
  11252: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => DU,
      e: () => nU,
      g: () => vU
    });
    var EU = aU(6620),
      cU = aU(11259),
      XU = aU(11263),
      dU = aU(11237),
      HU = aU(829);
    const sU = 100,
      hU = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function DU(UU) {
      var pU;
      const aU = null !== (pU = UU.warnings) && void 0 !== pU ? pU : [],
        EU = UU.errors.length > 0 && 0 === UU.moreErrors && UU.errors.every((UU => null !== UU.file && hU.some((pU => UU.message.includes(pU))) && aU.some((pU => pU.file === UU.file && pU.line === UU.line))));
      return EU ? {
        forWarnings: EU,
        errors: aU,
        warnings: []
      } : {
        forWarnings: EU,
        errors: UU.errors,
        warnings: aU
      }
    }

    function vU(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, HU.E)();
      return AU(UU, UU.yN(pU, (0, dU.shaderPackTextures)()), aU, EU)
    }
    async function AU(UU, pU, aU, cU) {
      if (pU.errors.length > 0) return MU(UU, pU.errors, pU);
      const XU = await KU(cU);
      if (!XU) return null;
      if (void 0 !== aU && (0, EU.s)(aU)) return MU(UU, [], pU);
      const dU = await VU(XU);
      if (!dU) return null;
      let HU = !1;
      dU.lost.then((() => {
        HU = !0
      }));
      try {
        const aU = await Promise.all(pU.validationModules.map((pU => bU(UU, dU, pU))));
        return HU ? null : MU(UU, UU.kN(aU.flat()), pU)
      } catch (sU) {
        return console.error("Couldn't validate the shader pack on WebGPU.", sU), null
      } finally {
        dU.destroy()
      }
    }
    async function nU(UU, pU) {
      var aU, EU;
      let sU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => pU.yN((0, XU.storedShaderPackFiles)(UU), (0, dU.shaderPackTextures)());
      if (!(0, XU.shaderPackNeedsCheck)(UU, pU) || (0, XU.isOtherApiVersion)(UU) || null !== (aU = UU.validation) && void 0 !== aU && aU.failedInGame) return UU;
      const hU = await AU(pU, sU(), (0, cU.shippedPresetOf)(UU), (0, HU.E)());
      if (!hU) return UU;
      const DU = !1 === (null === (EU = UU.validation) || void 0 === EU ? void 0 : EU.ok) && !UU.validation.fromRecheck,
        vU = {
          ...UU,
          validation: DU ? hU : {
            ...hU,
            fromRecheck: !0
          }
        };
      return await (0, XU.replaceShaderPack)(UU, vU, pU) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), vU
    }

    function MU(UU, pU, aU) {
      return {
        headerVersion: (0, XU.pageShaderPackValidationVersion)(UU),
        ok: 0 === pU.length,
        errors: pU.slice(0, sU),
        moreErrors: Math.max(0, pU.length - sU),
        offInStrict: aU.offInStrict,
        warnings: aU.warnings
      }
    }

    function KU(UU) {
      return (0, HU.d)(UU, "validate the shader pack")
    }
    async function VU(UU) {
      try {
        return await UU.requestDevice()
      } catch (pU) {
        return console.error("Couldn't get a WebGPU device to validate the shader pack.", pU), null
      }
    }
    async function bU(UU, pU, aU) {
      pU.pushErrorScope("validation");
      const EU = pU.createShaderModule({
          code: aU.code
        }),
        cU = pU.popErrorScope(),
        {
          messages: XU
        } = await EU.getCompilationInfo(),
        dU = XU.filter((UU => "error" === UU.type)).map((pU => UU.mapValidationMessage(aU, pU))),
        HU = await cU;
      return HU && 0 === dU.length && dU.push({
        file: null,
        line: 0,
        message: HU.message,
        variants: [aU.key]
      }), dU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);