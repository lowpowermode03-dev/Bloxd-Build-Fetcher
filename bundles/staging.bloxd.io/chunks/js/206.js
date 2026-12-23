export const id = 206;
export const ids = [206];
export const modules = {
  54396: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      compilePagePack: () => dV,
      prefetchCompiler: () => yV,
      reconcileHint: () => IV
    });
    var kV = FV(10375),
      iV = FV(10411),
      lV = FV(10393),
      fV = FV(10405),
      KV = FV(10409);

    function yV() {
      (0, kV.loadPageShaderPackCompiler)()
    }
    async function IV() {
      const VV = await (0, kV.loadPageShaderPackCompiler)();
      await (VV ? (0, iV.reconcileStoredShaderPackHint)(VV) : (0, iV.forgetShaderPackActiveHint)())
    }
    async function dV(VV) {
      var GV;
      const FV = await (0, kV.loadPageShaderPackCompiler)();
      if (!FV) return {
        status: "none"
      };
      const yV = await (0, KV.withCurrentPreset)(VV, FV);
      let IV = null;
      const dV = () => IV ??= FV.eW((0, iV.storedShaderPackFiles)(yV), (0, lV.shaderPackTextures)()),
        XV = await (0, fV.e)(yV, FV, dV),
        MV = (0, iV.storedPackOutcome)(XV, FV);
      if ("none" === MV.kind || void 0 !== (null === (GV = VV.validation) || void 0 === GV ? void 0 : GV.failedInGame)) return {
        status: "none"
      };
      const LV = dV();
      if ("blocked" === MV.kind) return {
        status: "blocked",
        messageKey: MV.messageKey,
        variants: 0 === LV.errors.length ? LV.variants : null
      };
      if (LV.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", LV.errors), {
        status: "none"
      };
      const {
        name: jV,
        keepCircleShadows: RV
      } = XV.manifest, eV = (0, KV.shippedPresetOf)(XV);
      return {
        status: "active",
        pack: {
          name: jV,
          variants: LV.variants,
          keepCircleShadows: !0 === RV,
          ...eV && {
            preset: eV,
            presetCopy: XV
          }
        }
      }
    }
  },
  10405: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      e: () => LV,
      h: () => XV
    });
    var kV = FV(5868),
      iV = FV(10409),
      lV = FV(10411),
      fV = FV(10393),
      KV = FV(817);
    const yV = 100,
      IV = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function dV(VV) {
      var GV;
      const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
        kV = VV.errors.length > 0 && 0 === VV.moreErrors && VV.errors.every((VV => null !== VV.file && IV.some((GV => VV.message.includes(GV))) && FV.some((GV => GV.file === VV.file && GV.line === VV.line))));
      return kV ? {
        forWarnings: kV,
        errors: FV,
        warnings: []
      } : {
        forWarnings: kV,
        errors: VV.errors,
        warnings: FV
      }
    }

    function XV(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
      return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
    }
    async function MV(VV, GV, FV, iV) {
      if (GV.errors.length > 0) return jV(VV, GV.errors, GV);
      const lV = await
      function(VV) {
        return (0, KV.b)(VV, "validate the shader pack")
      }(iV);
      if (!lV) return null;
      if (void 0 !== FV && (0, kV.w)(FV)) return jV(VV, [], GV);
      const fV = await async function(VV) {
        try {
          return await VV.requestDevice()
        } catch (GV) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", GV), null
        }
      }(lV);
      if (!fV) return null;
      let yV = !1;
      fV.lost.then((() => {
        yV = !0
      }));
      try {
        const FV = await Promise.all(GV.validationModules.map((GV => async function(VV, GV, FV) {
          GV.pushErrorScope("validation");
          const kV = GV.createShaderModule({
              code: FV.code
            }),
            iV = GV.popErrorScope(),
            {
              messages: lV
            } = await kV.getCompilationInfo(),
            fV = lV.filter((VV => "error" === VV.type)).map((GV => VV.mapValidationMessage(FV, GV))),
            KV = await iV;
          KV && 0 === fV.length && fV.push({
            file: null,
            line: 0,
            message: KV.message,
            variants: [FV.key]
          });
          return fV
        }(VV, fV, GV))));
        return yV ? null : jV(VV, VV.wW(FV.flat()), GV)
      } catch (IV) {
        return console.error("Couldn't validate the shader pack on WebGPU.", IV), null
      } finally {
        fV.destroy()
      }
    }
    async function LV(VV, GV) {
      var FV, kV;
      let yV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => GV.eW((0, lV.storedShaderPackFiles)(VV), (0, fV.shaderPackTextures)());
      if (!(0, lV.shaderPackNeedsCheck)(VV, GV) || (0, lV.isOtherApiVersion)(VV) || null !== (FV = VV.validation) && void 0 !== FV && FV.failedInGame) return VV;
      const IV = await MV(GV, yV(), (0, iV.shippedPresetOf)(VV), (0, KV.F)());
      if (!IV) return VV;
      const dV = !1 === (null === (kV = VV.validation) || void 0 === kV ? void 0 : kV.ok) && !VV.validation.fromRecheck,
        XV = {
          ...VV,
          validation: dV ? IV : {
            ...IV,
            fromRecheck: !0
          }
        };
      return await (0, lV.replaceShaderPack)(VV, XV, GV) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), XV
    }

    function jV(VV, GV, FV) {
      return {
        headerVersion: (0, lV.pageShaderPackValidationVersion)(VV),
        ok: 0 === GV.length,
        errors: GV.slice(0, yV),
        moreErrors: Math.max(0, GV.length - yV),
        offInStrict: FV.offInStrict,
        warnings: FV.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);