export const id = 205;
export const ids = [205];
export const modules = {
  54610: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      compilePagePack: () => uI,
      prefetchCompiler: () => fI,
      reconcileHint: () => GI
    });
    var AI = eI(10102),
      XI = eI(10144),
      aI = eI(10120),
      KI = eI(10136),
      SI = eI(10140);

    function fI() {
      (0, AI.loadPageShaderPackCompiler)()
    }
    async function GI() {
      const II = await (0, AI.loadPageShaderPackCompiler)();
      await (II ? (0, XI.reconcileStoredShaderPackHint)(II) : (0, XI.forgetShaderPackActiveHint)())
    }
    async function uI(II) {
      var LI;
      const eI = await (0, AI.loadPageShaderPackCompiler)();
      if (!eI) return {
        status: "none"
      };
      const fI = await (0, SI.withCurrentPreset)(II, eI);
      let GI = null;
      const uI = () => GI ??= eI.Bx((0, XI.storedShaderPackFiles)(fI), (0, aI.shaderPackTextures)()),
        yI = await (0, KI.e)(fI, eI, uI),
        TI = (0, XI.storedPackOutcome)(yI, eI);
      if ("none" === TI.kind || void 0 !== (null === (LI = II.validation) || void 0 === LI ? void 0 : LI.failedInGame)) return {
        status: "none"
      };
      const HI = uI();
      if ("blocked" === TI.kind) return {
        status: "blocked",
        messageKey: TI.messageKey,
        variants: 0 === HI.errors.length ? HI.variants : null
      };
      if (HI.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", HI.errors), {
        status: "none"
      };
      const {
        name: vI,
        keepCircleShadows: cI
      } = yI.manifest, JI = (0, SI.shippedPresetOf)(yI);
      return {
        status: "active",
        pack: {
          name: vI,
          variants: HI.variants,
          keepCircleShadows: !0 === cI,
          ...JI && {
            preset: JI,
            presetCopy: yI
          }
        }
      }
    }
  },
  10136: (II, LI, eI) => {
    eI.d(LI, {
      d: () => uI,
      e: () => HI,
      i: () => yI
    });
    var AI = eI(5717),
      XI = eI(10140),
      aI = eI(10144),
      KI = eI(10120),
      SI = eI(769);
    const fI = 100,
      GI = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function uI(II) {
      var LI;
      const eI = null !== (LI = II.warnings) && void 0 !== LI ? LI : [],
        AI = II.errors.length > 0 && 0 === II.moreErrors && II.errors.every((II => null !== II.file && GI.some((LI => II.message.includes(LI))) && eI.some((LI => LI.file === II.file && LI.line === II.line))));
      return AI ? {
        forWarnings: AI,
        errors: eI,
        warnings: []
      } : {
        forWarnings: AI,
        errors: II.errors,
        warnings: eI
      }
    }

    function yI(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, SI.u)();
      return TI(II, II.Bx(LI, (0, KI.shaderPackTextures)()), eI, AI)
    }
    async function TI(II, LI, eI, XI) {
      if (LI.errors.length > 0) return vI(II, LI.errors, LI);
      const aI = await
      function(II) {
        return (0, SI.b)(II, "validate the shader pack")
      }(XI);
      if (!aI) return null;
      if (void 0 !== eI && (0, AI.z)(eI)) return vI(II, [], LI);
      const KI = await async function(II) {
        try {
          return await II.requestDevice()
        } catch (LI) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", LI), null
        }
      }(aI);
      if (!KI) return null;
      let fI = !1;
      KI.lost.then((() => {
        fI = !0
      }));
      try {
        const eI = await Promise.all(LI.validationModules.map((LI => async function(II, LI, eI) {
          LI.pushErrorScope("validation");
          const AI = LI.createShaderModule({
              code: eI.code
            }),
            XI = LI.popErrorScope(),
            {
              messages: aI
            } = await AI.getCompilationInfo(),
            KI = aI.filter((II => "error" === II.type)).map((LI => II.mapValidationMessage(eI, LI))),
            SI = await XI;
          SI && 0 === KI.length && KI.push({
            file: null,
            line: 0,
            message: SI.message,
            variants: [eI.key]
          });
          return KI
        }(II, KI, LI))));
        return fI ? null : vI(II, II.Cx(eI.flat()), LI)
      } catch (GI) {
        return console.error("Couldn't validate the shader pack on WebGPU.", GI), null
      } finally {
        KI.destroy()
      }
    }
    async function HI(II, LI) {
      var eI, AI;
      let fI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => LI.Bx((0, aI.storedShaderPackFiles)(II), (0, KI.shaderPackTextures)());
      if (!(0, aI.shaderPackNeedsCheck)(II, LI) || (0, aI.isOtherApiVersion)(II) || null !== (eI = II.validation) && void 0 !== eI && eI.failedInGame) return II;
      const GI = await TI(LI, fI(), (0, XI.shippedPresetOf)(II), (0, SI.u)());
      if (!GI) return II;
      const uI = !1 === (null === (AI = II.validation) || void 0 === AI ? void 0 : AI.ok) && !II.validation.fromRecheck,
        yI = {
          ...II,
          validation: uI ? GI : {
            ...GI,
            fromRecheck: !0
          }
        };
      return await (0, aI.replaceShaderPack)(II, yI, LI) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), yI
    }

    function vI(II, LI, eI) {
      return {
        headerVersion: (0, aI.pageShaderPackValidationVersion)(II),
        ok: 0 === LI.length,
        errors: LI.slice(0, fI),
        moreErrors: Math.max(0, LI.length - fI),
        offInStrict: eI.offInStrict,
        warnings: eI.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);