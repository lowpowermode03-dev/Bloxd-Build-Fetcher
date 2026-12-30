export const id = 209;
export const ids = [209];
export const modules = {
  55200: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      compilePagePack: () => WK,
      prefetchCompiler: () => rK,
      reconcileHint: () => QK
    });
    var pK = iK(11204),
      aK = iK(11236),
      AK = iK(11216),
      XK = iK(11225),
      VK = iK(11228);

    function rK() {
      (0, pK.loadPageShaderPackCompiler)()
    }
    async function QK() {
      const KK = await (0, pK.loadPageShaderPackCompiler)();
      await (KK ? (0, aK.reconcileStoredShaderPackHint)(KK) : (0, aK.forgetShaderPackActiveHint)())
    }
    async function WK(KK) {
      var wK;
      const iK = await (0, pK.loadPageShaderPackCompiler)();
      if (!iK) return {
        status: "none"
      };
      const rK = await (0, VK.withCurrentPreset)(KK, iK);
      let QK = null;
      const WK = () => QK ??= iK.Tm((0, aK.storedShaderPackFiles)(rK), (0, AK.shaderPackTextures)()),
        UK = await (0, XK.f)(rK, iK, WK),
        vK = (0, aK.storedPackOutcome)(UK, iK);
      if ("none" === vK.kind || void 0 !== (null === (wK = KK.validation) || void 0 === wK ? void 0 : wK.failedInGame)) return {
        status: "none"
      };
      const sK = WK();
      if ("blocked" === vK.kind) return {
        status: "blocked",
        messageKey: vK.messageKey,
        variants: 0 === sK.errors.length ? sK.variants : null
      };
      if (sK.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", sK.errors), {
        status: "none"
      };
      const {
        name: jK,
        keepCircleShadows: tK
      } = UK.manifest, RK = (0, VK.shippedPresetOf)(UK);
      return {
        status: "active",
        pack: {
          name: jK,
          variants: sK.variants,
          keepCircleShadows: !0 === tK,
          ...RK && {
            preset: RK,
            presetCopy: UK
          }
        }
      }
    }
  },
  11225: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => WK,
      f: () => sK,
      h: () => UK
    });
    var pK = iK(6479),
      aK = iK(11228),
      AK = iK(11236),
      XK = iK(11216),
      VK = iK(739);
    const rK = 100,
      QK = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function WK(KK) {
      var wK;
      const iK = null !== (wK = KK.warnings) && void 0 !== wK ? wK : [],
        pK = KK.errors.length > 0 && 0 === KK.moreErrors && KK.errors.every((KK => null !== KK.file && QK.some((wK => KK.message.includes(wK))) && iK.some((wK => wK.file === KK.file && wK.line === KK.line))));
      return pK ? {
        forWarnings: pK,
        errors: iK,
        warnings: []
      } : {
        forWarnings: pK,
        errors: KK.errors,
        warnings: iK
      }
    }

    function UK(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, VK.y)();
      return vK(KK, KK.Tm(wK, (0, XK.shaderPackTextures)()), iK, pK)
    }
    async function vK(KK, wK, iK, aK) {
      if (wK.errors.length > 0) return jK(KK, wK.errors, wK);
      const AK = await
      function(KK) {
        return (0, VK.b)(KK, "validate the shader pack")
      }(aK);
      if (!AK) return null;
      if (void 0 !== iK && (0, pK.s)(iK)) return jK(KK, [], wK);
      const XK = await async function(KK) {
        try {
          return await KK.requestDevice()
        } catch (wK) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", wK), null
        }
      }(AK);
      if (!XK) return null;
      let rK = !1;
      XK.lost.then((() => {
        rK = !0
      }));
      try {
        const iK = await Promise.all(wK.validationModules.map((wK => async function(KK, wK, iK) {
          wK.pushErrorScope("validation");
          const pK = wK.createShaderModule({
              code: iK.code
            }),
            aK = wK.popErrorScope(),
            {
              messages: AK
            } = await pK.getCompilationInfo(),
            XK = AK.filter((KK => "error" === KK.type)).map((wK => KK.mapValidationMessage(iK, wK))),
            VK = await aK;
          VK && 0 === XK.length && XK.push({
            file: null,
            line: 0,
            message: VK.message,
            variants: [iK.key]
          });
          return XK
        }(KK, XK, wK))));
        return rK ? null : jK(KK, KK.XT(iK.flat()), wK)
      } catch (QK) {
        return console.error("Couldn't validate the shader pack on WebGPU.", QK), null
      } finally {
        XK.destroy()
      }
    }
    async function sK(KK, wK) {
      var iK, pK;
      let rK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => wK.Tm((0, AK.storedShaderPackFiles)(KK), (0, XK.shaderPackTextures)());
      if (!(0, AK.shaderPackNeedsCheck)(KK, wK) || (0, AK.isOtherApiVersion)(KK) || null !== (iK = KK.validation) && void 0 !== iK && iK.failedInGame) return KK;
      const QK = await vK(wK, rK(), (0, aK.shippedPresetOf)(KK), (0, VK.y)());
      if (!QK) return KK;
      const WK = !1 === (null === (pK = KK.validation) || void 0 === pK ? void 0 : pK.ok) && !KK.validation.fromRecheck,
        UK = {
          ...KK,
          validation: WK ? QK : {
            ...QK,
            fromRecheck: !0
          }
        };
      return await (0, AK.replaceShaderPack)(KK, UK, wK) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), UK
    }

    function jK(KK, wK, iK) {
      return {
        headerVersion: (0, AK.pageShaderPackValidationVersion)(KK),
        ok: 0 === wK.length,
        errors: wK.slice(0, rK),
        moreErrors: Math.max(0, wK.length - rK),
        offInStrict: iK.offInStrict,
        warnings: iK.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);