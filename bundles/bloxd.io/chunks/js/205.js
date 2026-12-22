export const id = 205;
export const ids = [205];
export const modules = {
  54538: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      compilePagePack: () => NF,
      prefetchCompiler: () => uF,
      reconcileHint: () => HF
    });
    var EF = yF(10297),
      VF = yF(10329),
      UF = yF(10313),
      ZF = yF(10322),
      pF = yF(10326);

    function uF() {
      (0, EF.loadPageShaderPackCompiler)()
    }
    async function HF() {
      const FF = await (0, EF.loadPageShaderPackCompiler)();
      await (FF ? (0, VF.reconcileStoredShaderPackHint)(FF) : (0, VF.forgetShaderPackActiveHint)())
    }
    async function NF(FF) {
      var LF;
      const yF = await (0, EF.loadPageShaderPackCompiler)();
      if (!yF) return {
        status: "none"
      };
      const uF = await (0, pF.withCurrentPreset)(FF, yF);
      let HF = null;
      const NF = () => HF ??= yF.mY((0, VF.storedShaderPackFiles)(uF), (0, UF.shaderPackTextures)()),
        rF = await (0, ZF.f)(uF, yF, NF),
        AF = (0, VF.storedPackOutcome)(rF, yF);
      if ("none" === AF.kind || void 0 !== (null === (LF = FF.validation) || void 0 === LF ? void 0 : LF.failedInGame)) return {
        status: "none"
      };
      const CF = NF();
      if ("blocked" === AF.kind) return {
        status: "blocked",
        messageKey: AF.messageKey,
        variants: 0 === CF.errors.length ? CF.variants : null
      };
      if (CF.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", CF.errors), {
        status: "none"
      };
      const {
        name: JF,
        keepCircleShadows: GF
      } = rF.manifest, eF = (0, pF.shippedPresetOf)(rF);
      return {
        status: "active",
        pack: {
          name: JF,
          variants: CF.variants,
          keepCircleShadows: !0 === GF,
          ...eF && {
            preset: eF,
            presetCopy: rF
          }
        }
      }
    }
  },
  10322: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => NF,
      f: () => CF,
      h: () => rF
    });
    var EF = yF(5856),
      VF = yF(10326),
      UF = yF(10329),
      ZF = yF(10313),
      pF = yF(740);
    const uF = 100,
      HF = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function NF(FF) {
      var LF;
      const yF = null !== (LF = FF.warnings) && void 0 !== LF ? LF : [],
        EF = FF.errors.length > 0 && 0 === FF.moreErrors && FF.errors.every((FF => null !== FF.file && HF.some((LF => FF.message.includes(LF))) && yF.some((LF => LF.file === FF.file && LF.line === FF.line))));
      return EF ? {
        forWarnings: EF,
        errors: yF,
        warnings: []
      } : {
        forWarnings: EF,
        errors: FF.errors,
        warnings: yF
      }
    }

    function rF(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, pF.y)();
      return AF(FF, FF.mY(LF, (0, ZF.shaderPackTextures)()), yF, EF)
    }
    async function AF(FF, LF, yF, VF) {
      if (LF.errors.length > 0) return JF(FF, LF.errors, LF);
      const UF = await
      function(FF) {
        return (0, pF.d)(FF, "validate the shader pack")
      }(VF);
      if (!UF) return null;
      if (void 0 !== yF && (0, EF.s)(yF)) return JF(FF, [], LF);
      const ZF = await async function(FF) {
        try {
          return await FF.requestDevice()
        } catch (LF) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", LF), null
        }
      }(UF);
      if (!ZF) return null;
      let uF = !1;
      ZF.lost.then((() => {
        uF = !0
      }));
      try {
        const yF = await Promise.all(LF.validationModules.map((LF => async function(FF, LF, yF) {
          LF.pushErrorScope("validation");
          const EF = LF.createShaderModule({
              code: yF.code
            }),
            VF = LF.popErrorScope(),
            {
              messages: UF
            } = await EF.getCompilationInfo(),
            ZF = UF.filter((FF => "error" === FF.type)).map((LF => FF.mapValidationMessage(yF, LF))),
            pF = await VF;
          pF && 0 === ZF.length && ZF.push({
            file: null,
            line: 0,
            message: pF.message,
            variants: [yF.key]
          });
          return ZF
        }(FF, ZF, LF))));
        return uF ? null : JF(FF, FF.TY(yF.flat()), LF)
      } catch (HF) {
        return console.error("Couldn't validate the shader pack on WebGPU.", HF), null
      } finally {
        ZF.destroy()
      }
    }
    async function CF(FF, LF) {
      var yF, EF;
      let uF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => LF.mY((0, UF.storedShaderPackFiles)(FF), (0, ZF.shaderPackTextures)());
      if (!(0, UF.shaderPackNeedsCheck)(FF, LF) || (0, UF.isOtherApiVersion)(FF) || null !== (yF = FF.validation) && void 0 !== yF && yF.failedInGame) return FF;
      const HF = await AF(LF, uF(), (0, VF.shippedPresetOf)(FF), (0, pF.y)());
      if (!HF) return FF;
      const NF = !1 === (null === (EF = FF.validation) || void 0 === EF ? void 0 : EF.ok) && !FF.validation.fromRecheck,
        rF = {
          ...FF,
          validation: NF ? HF : {
            ...HF,
            fromRecheck: !0
          }
        };
      return await (0, UF.replaceShaderPack)(FF, rF, LF) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), rF
    }

    function JF(FF, LF, yF) {
      return {
        headerVersion: (0, UF.pageShaderPackValidationVersion)(FF),
        ok: 0 === LF.length,
        errors: LF.slice(0, uF),
        moreErrors: Math.max(0, LF.length - uF),
        offInStrict: yF.offInStrict,
        warnings: yF.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);