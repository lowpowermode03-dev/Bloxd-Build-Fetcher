export const id = 211;
export const ids = [211];
export const modules = {
  55268: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      compilePagePack: () => vC,
      prefetchCompiler: () => kC,
      reconcileHint: () => GC
    });
    var IC = zC(11343),
      wC = zC(11392),
      cC = zC(11363),
      gC = zC(11376),
      yC = zC(11384);

    function kC() {
      (0, IC.loadPageShaderPackCompiler)()
    }
    async function GC() {
      const CC = await (0, IC.loadPageShaderPackCompiler)();
      await (CC ? (0, wC.reconcileStoredShaderPackHint)(CC) : (0, wC.forgetShaderPackActiveHint)())
    }
    async function vC(CC) {
      var FC;
      const zC = await (0, IC.loadPageShaderPackCompiler)();
      if (!zC) return {
        status: "none"
      };
      const kC = await (0, yC.withCurrentPreset)(CC, zC);
      let GC = null;
      const vC = () => GC ??= zC.qB((0, wC.storedShaderPackFiles)(kC), (0, cC.shaderPackTextures)()),
        pC = await (0, gC.g)(kC, zC, vC),
        nC = (0, wC.storedPackOutcome)(pC, zC);
      if ("none" === nC.kind || void 0 !== (null === (FC = CC.validation) || void 0 === FC ? void 0 : FC.failedInGame)) return {
        status: "none"
      };
      const MC = vC();
      if ("blocked" === nC.kind) return {
        status: "blocked",
        messageKey: nC.messageKey,
        variants: 0 === MC.errors.length ? MC.variants : null
      };
      if (MC.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", MC.errors), {
        status: "none"
      };
      const {
        name: NC,
        keepCircleShadows: iC
      } = pC.manifest, tC = (0, yC.shippedPresetOf)(pC);
      return {
        status: "active",
        pack: {
          name: NC,
          variants: MC.variants,
          keepCircleShadows: !0 === iC,
          ...tC && {
            preset: tC,
            presetCopy: pC
          }
        }
      }
    }
  },
  11376: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => vC,
      g: () => MC,
      h: () => pC
    });
    var IC = zC(6623),
      wC = zC(11384),
      cC = zC(11392),
      gC = zC(11363),
      yC = zC(871);
    const kC = 100,
      GC = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function vC(CC) {
      var FC;
      const zC = null !== (FC = CC.warnings) && void 0 !== FC ? FC : [],
        IC = CC.errors.length > 0 && 0 === CC.moreErrors && CC.errors.every((CC => null !== CC.file && GC.some((FC => CC.message.includes(FC))) && zC.some((FC => FC.file === CC.file && FC.line === CC.line))));
      return IC ? {
        forWarnings: IC,
        errors: zC,
        warnings: []
      } : {
        forWarnings: IC,
        errors: CC.errors,
        warnings: zC
      }
    }

    function pC(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yC.O)();
      return nC(CC, CC.qB(FC, (0, gC.shaderPackTextures)()), zC, IC)
    }
    async function nC(CC, FC, zC, wC) {
      if (FC.errors.length > 0) return NC(CC, FC.errors, FC);
      const cC = await iC(wC);
      if (!cC) return null;
      if (void 0 !== zC && (0, IC.v)(zC)) return NC(CC, [], FC);
      const gC = await tC(cC);
      if (!gC) return null;
      let yC = !1;
      gC.lost.then((() => {
        yC = !0
      }));
      try {
        const zC = await Promise.all(FC.validationModules.map((FC => JC(CC, gC, FC))));
        return yC ? null : NC(CC, CC.jB(zC.flat()), FC)
      } catch (kC) {
        return console.error("Couldn't validate the shader pack on WebGPU.", kC), null
      } finally {
        gC.destroy()
      }
    }
    async function MC(CC, FC) {
      var zC, IC;
      let kC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => FC.qB((0, cC.storedShaderPackFiles)(CC), (0, gC.shaderPackTextures)());
      if (!(0, cC.shaderPackNeedsCheck)(CC, FC) || (0, cC.isOtherApiVersion)(CC) || null !== (zC = CC.validation) && void 0 !== zC && zC.failedInGame) return CC;
      const GC = await nC(FC, kC(), (0, wC.shippedPresetOf)(CC), (0, yC.O)());
      if (!GC) return CC;
      const vC = !1 === (null === (IC = CC.validation) || void 0 === IC ? void 0 : IC.ok) && !CC.validation.fromRecheck,
        pC = {
          ...CC,
          validation: vC ? GC : {
            ...GC,
            fromRecheck: !0
          }
        };
      return await (0, cC.replaceShaderPack)(CC, pC, FC) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), pC
    }

    function NC(CC, FC, zC) {
      return {
        headerVersion: (0, cC.pageShaderPackValidationVersion)(CC),
        ok: 0 === FC.length,
        errors: FC.slice(0, kC),
        moreErrors: Math.max(0, FC.length - kC),
        offInStrict: zC.offInStrict,
        warnings: zC.warnings
      }
    }

    function iC(CC) {
      return (0, yC.e)(CC, "validate the shader pack")
    }
    async function tC(CC) {
      try {
        return await CC.requestDevice()
      } catch (FC) {
        return console.error("Couldn't get a WebGPU device to validate the shader pack.", FC), null
      }
    }
    async function JC(CC, FC, zC) {
      FC.pushErrorScope("validation");
      const IC = FC.createShaderModule({
          code: zC.code
        }),
        wC = FC.popErrorScope(),
        {
          messages: cC
        } = await IC.getCompilationInfo(),
        gC = cC.filter((CC => "error" === CC.type)).map((FC => CC.mapValidationMessage(zC, FC))),
        yC = await wC;
      return yC && 0 === gC.length && gC.push({
        file: null,
        line: 0,
        message: yC.message,
        variants: [zC.key]
      }), gC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);