export const id = 191;
export const ids = [191];
export const modules = {
  38471: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      compilePagePack: () => CE,
      prefetchCompiler: () => DE,
      reconcileHint: () => qE
    });
    var uE = XE(10098),
      OE = XE(10127),
      pE = XE(5810),
      lE = XE(10115),
      UE = XE(10120);

    function DE() {
      (0, uE.loadPageShaderPackCompiler)()
    }
    async function qE() {
      const EE = await (0, uE.loadPageShaderPackCompiler)();
      await (EE ? (0, OE.reconcileStoredShaderPackHint)(EE) : (0, OE.forgetShaderPackActiveHint)())
    }
    async function CE(EE) {
      var mE;
      const XE = await (0, uE.loadPageShaderPackCompiler)();
      if (!XE) return {
        status: "none"
      };
      const DE = await (0, UE.withCurrentPreset)(EE, XE);
      let qE = null;
      const CE = () => qE ??= XE.WG((0, OE.storedShaderPackFiles)(DE), (0, pE.shaderPackTextures)()),
        IE = await (0, lE.i)(DE, XE, CE),
        cE = (0, OE.storedPackOutcome)(IE, XE);
      if ("none" === cE.kind || void 0 !== (null === (mE = EE.validation) || void 0 === mE ? void 0 : mE.failedInGame)) return {
        status: "none"
      };
      const LE = CE();
      if ("blocked" === cE.kind) return {
        status: "blocked",
        messageKey: cE.messageKey,
        variants: 0 === LE.errors.length ? LE.variants : null
      };
      if (LE.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", LE.errors), {
        status: "none"
      };
      const {
        name: ME,
        keepCircleShadows: eE
      } = IE.manifest, AE = (0, UE.shippedPresetOf)(IE);
      return {
        status: "active",
        pack: {
          name: ME,
          variants: LE.variants,
          keepCircleShadows: !0 === eE,
          ...AE && {
            preset: AE,
            presetCopy: IE
          }
        }
      }
    }
  },
  10115: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => CE,
      i: () => LE,
      m: () => IE
    });
    var uE = XE(5741),
      OE = XE(10120),
      pE = XE(10127),
      lE = XE(5810),
      UE = XE(803);
    const DE = 100,
      qE = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function CE(EE) {
      var mE;
      const XE = null !== (mE = EE.warnings) && void 0 !== mE ? mE : [],
        uE = EE.errors.length > 0 && 0 === EE.moreErrors && EE.errors.every((EE => null !== EE.file && qE.some((mE => EE.message.includes(mE))) && XE.some((mE => mE.file === EE.file && mE.line === EE.line))));
      return uE ? {
        forWarnings: uE,
        errors: XE,
        warnings: []
      } : {
        forWarnings: uE,
        errors: EE.errors,
        warnings: XE
      }
    }

    function IE(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, UE.w)();
      return cE(EE, EE.WG(mE, (0, lE.shaderPackTextures)()), XE, uE)
    }
    async function cE(EE, mE, XE, OE) {
      if (mE.errors.length > 0) return ME(EE, mE.errors, mE);
      const pE = await
      function(EE) {
        return (0, UE.e)(EE, "validate the shader pack")
      }(OE);
      if (!pE) return null;
      if (void 0 !== XE && (0, uE.t)(XE)) return ME(EE, [], mE);
      const lE = await async function(EE) {
        try {
          return await EE.requestDevice()
        } catch (mE) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", mE), null
        }
      }(pE);
      if (!lE) return null;
      let DE = !1;
      lE.lost.then((() => {
        DE = !0
      }));
      try {
        const XE = await Promise.all(mE.validationModules.map((mE => async function(EE, mE, XE) {
          mE.pushErrorScope("validation");
          const uE = mE.createShaderModule({
              code: XE.code
            }),
            OE = mE.popErrorScope(),
            {
              messages: pE
            } = await uE.getCompilationInfo(),
            lE = pE.filter((EE => "error" === EE.type)).map((mE => EE.mapValidationMessage(XE, mE))),
            UE = await OE;
          UE && 0 === lE.length && lE.push({
            file: null,
            line: 0,
            message: UE.message,
            variants: [XE.key]
          });
          return lE
        }(EE, lE, mE))));
        return DE ? null : ME(EE, EE.xG(XE.flat()), mE)
      } catch (qE) {
        return console.error("Couldn't validate the shader pack on WebGPU.", qE), null
      } finally {
        lE.destroy()
      }
    }
    async function LE(EE, mE) {
      var XE, uE;
      let DE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => mE.WG((0, pE.storedShaderPackFiles)(EE), (0, lE.shaderPackTextures)());
      if (!(0, pE.shaderPackNeedsCheck)(EE, mE) || (0, pE.isOtherApiVersion)(EE) || null !== (XE = EE.validation) && void 0 !== XE && XE.failedInGame) return EE;
      const qE = await cE(mE, DE(), (0, OE.shippedPresetOf)(EE), (0, UE.w)());
      if (!qE) return EE;
      const CE = !1 === (null === (uE = EE.validation) || void 0 === uE ? void 0 : uE.ok) && !EE.validation.fromRecheck,
        IE = {
          ...EE,
          validation: CE ? qE : {
            ...qE,
            fromRecheck: !0
          }
        };
      return await (0, pE.replaceShaderPack)(EE, IE, mE) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IE
    }

    function ME(EE, mE, XE) {
      return {
        headerVersion: (0, pE.pageShaderPackValidationVersion)(EE),
        ok: 0 === mE.length,
        errors: mE.slice(0, DE),
        moreErrors: Math.max(0, mE.length - DE),
        offInStrict: XE.offInStrict,
        warnings: XE.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);