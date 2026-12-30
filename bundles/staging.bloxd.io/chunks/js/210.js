export const id = 210;
export const ids = [210];
export const modules = {
  55448: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      compilePagePack: () => ID,
      prefetchCompiler: () => nD,
      reconcileHint: () => sD
    });
    var cD = aD(11084),
      mD = aD(11122),
      kD = aD(11104),
      TD = aD(11109),
      vD = aD(11115);

    function nD() {
      (0, cD.loadPageShaderPackCompiler)()
    }
    async function sD() {
      const DD = await (0, cD.loadPageShaderPackCompiler)();
      await (DD ? (0, mD.reconcileStoredShaderPackHint)(DD) : (0, mD.forgetShaderPackActiveHint)())
    }
    async function ID(DD) {
      var ED;
      const aD = await (0, cD.loadPageShaderPackCompiler)();
      if (!aD) return {
        status: "none"
      };
      const nD = await (0, vD.withCurrentPreset)(DD, aD);
      let sD = null;
      const ID = () => sD ??= aD.gR((0, mD.storedShaderPackFiles)(nD), (0, kD.shaderPackTextures)()),
        uD = await (0, TD.e)(nD, aD, ID),
        yD = (0, mD.storedPackOutcome)(uD, aD);
      if ("none" === yD.kind || void 0 !== (null === (ED = DD.validation) || void 0 === ED ? void 0 : ED.failedInGame)) return {
        status: "none"
      };
      const SD = ID();
      if ("blocked" === yD.kind) return {
        status: "blocked",
        messageKey: yD.messageKey,
        variants: 0 === SD.errors.length ? SD.variants : null
      };
      if (SD.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", SD.errors), {
        status: "none"
      };
      const {
        name: CD,
        keepCircleShadows: FD
      } = uD.manifest, jD = (0, vD.shippedPresetOf)(uD);
      return {
        status: "active",
        pack: {
          name: CD,
          variants: SD.variants,
          keepCircleShadows: !0 === FD,
          ...jD && {
            preset: jD,
            presetCopy: uD
          }
        }
      }
    }
  },
  11109: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => ID,
      e: () => SD,
      g: () => uD
    });
    var cD = aD(6507),
      mD = aD(11115),
      kD = aD(11122),
      TD = aD(11104),
      vD = aD(765);
    const nD = 100,
      sD = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function ID(DD) {
      var ED;
      const aD = null !== (ED = DD.warnings) && void 0 !== ED ? ED : [],
        cD = DD.errors.length > 0 && 0 === DD.moreErrors && DD.errors.every((DD => null !== DD.file && sD.some((ED => DD.message.includes(ED))) && aD.some((ED => ED.file === DD.file && ED.line === DD.line))));
      return cD ? {
        forWarnings: cD,
        errors: aD,
        warnings: []
      } : {
        forWarnings: cD,
        errors: DD.errors,
        warnings: aD
      }
    }

    function uD(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vD.t)();
      return yD(DD, DD.gR(ED, (0, TD.shaderPackTextures)()), aD, cD)
    }
    async function yD(DD, ED, aD, mD) {
      if (ED.errors.length > 0) return CD(DD, ED.errors, ED);
      const kD = await
      function(DD) {
        return (0, vD.e)(DD, "validate the shader pack")
      }(mD);
      if (!kD) return null;
      if (void 0 !== aD && (0, cD.x)(aD)) return CD(DD, [], ED);
      const TD = await async function(DD) {
        try {
          return await DD.requestDevice()
        } catch (ED) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", ED), null
        }
      }(kD);
      if (!TD) return null;
      let nD = !1;
      TD.lost.then((() => {
        nD = !0
      }));
      try {
        const aD = await Promise.all(ED.validationModules.map((ED => async function(DD, ED, aD) {
          ED.pushErrorScope("validation");
          const cD = ED.createShaderModule({
              code: aD.code
            }),
            mD = ED.popErrorScope(),
            {
              messages: kD
            } = await cD.getCompilationInfo(),
            TD = kD.filter((DD => "error" === DD.type)).map((ED => DD.mapValidationMessage(aD, ED))),
            vD = await mD;
          vD && 0 === TD.length && TD.push({
            file: null,
            line: 0,
            message: vD.message,
            variants: [aD.key]
          });
          return TD
        }(DD, TD, ED))));
        return nD ? null : CD(DD, DD.BX(aD.flat()), ED)
      } catch (sD) {
        return console.error("Couldn't validate the shader pack on WebGPU.", sD), null
      } finally {
        TD.destroy()
      }
    }
    async function SD(DD, ED) {
      var aD, cD;
      let nD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ED.gR((0, kD.storedShaderPackFiles)(DD), (0, TD.shaderPackTextures)());
      if (!(0, kD.shaderPackNeedsCheck)(DD, ED) || (0, kD.isOtherApiVersion)(DD) || null !== (aD = DD.validation) && void 0 !== aD && aD.failedInGame) return DD;
      const sD = await yD(ED, nD(), (0, mD.shippedPresetOf)(DD), (0, vD.t)());
      if (!sD) return DD;
      const ID = !1 === (null === (cD = DD.validation) || void 0 === cD ? void 0 : cD.ok) && !DD.validation.fromRecheck,
        uD = {
          ...DD,
          validation: ID ? sD : {
            ...sD,
            fromRecheck: !0
          }
        };
      return await (0, kD.replaceShaderPack)(DD, uD, ED) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), uD
    }

    function CD(DD, ED, aD) {
      return {
        headerVersion: (0, kD.pageShaderPackValidationVersion)(DD),
        ok: 0 === ED.length,
        errors: ED.slice(0, nD),
        moreErrors: Math.max(0, ED.length - nD),
        offInStrict: aD.offInStrict,
        warnings: aD.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);