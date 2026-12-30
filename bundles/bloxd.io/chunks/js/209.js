export const id = 209;
export const ids = [209];
export const modules = {
  55296: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      compilePagePack: () => Fm,
      prefetchCompiler: () => Pm,
      reconcileHint: () => Lm
    });
    var dm = Um(11061),
      xm = Um(11107),
      Am = Um(11078),
      Dm = Um(11093),
      Bm = Um(11102);

    function Pm() {
      (0, dm.loadPageShaderPackCompiler)()
    }
    async function Lm() {
      const mm = await (0, dm.loadPageShaderPackCompiler)();
      await (mm ? (0, xm.reconcileStoredShaderPackHint)(mm) : (0, xm.forgetShaderPackActiveHint)())
    }
    async function Fm(mm) {
      var Hm;
      const Um = await (0, dm.loadPageShaderPackCompiler)();
      if (!Um) return {
        status: "none"
      };
      const Pm = await (0, Bm.withCurrentPreset)(mm, Um);
      let Lm = null;
      const Fm = () => Lm ??= Um.GV((0, xm.storedShaderPackFiles)(Pm), (0, Am.shaderPackTextures)()),
        hm = await (0, Dm.f)(Pm, Um, Fm),
        bm = (0, xm.storedPackOutcome)(hm, Um);
      if ("none" === bm.kind || void 0 !== (null === (Hm = mm.validation) || void 0 === Hm ? void 0 : Hm.failedInGame)) return {
        status: "none"
      };
      const am = Fm();
      if ("blocked" === bm.kind) return {
        status: "blocked",
        messageKey: bm.messageKey,
        variants: 0 === am.errors.length ? am.variants : null
      };
      if (am.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", am.errors), {
        status: "none"
      };
      const {
        name: km,
        keepCircleShadows: Rm
      } = hm.manifest, lm = (0, Bm.shippedPresetOf)(hm);
      return {
        status: "active",
        pack: {
          name: km,
          variants: am.variants,
          keepCircleShadows: !0 === Rm,
          ...lm && {
            preset: lm,
            presetCopy: hm
          }
        }
      }
    }
  },
  11093: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Fm,
      f: () => am,
      i: () => hm
    });
    var dm = Um(6435),
      xm = Um(11102),
      Am = Um(11107),
      Dm = Um(11078),
      Bm = Um(807);
    const Pm = 100,
      Lm = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Fm(mm) {
      var Hm;
      const Um = null !== (Hm = mm.warnings) && void 0 !== Hm ? Hm : [],
        dm = mm.errors.length > 0 && 0 === mm.moreErrors && mm.errors.every((mm => null !== mm.file && Lm.some((Hm => mm.message.includes(Hm))) && Um.some((Hm => Hm.file === mm.file && Hm.line === mm.line))));
      return dm ? {
        forWarnings: dm,
        errors: Um,
        warnings: []
      } : {
        forWarnings: dm,
        errors: mm.errors,
        warnings: Um
      }
    }

    function hm(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Bm.y)();
      return bm(mm, mm.GV(Hm, (0, Dm.shaderPackTextures)()), Um, dm)
    }
    async function bm(mm, Hm, Um, xm) {
      if (Hm.errors.length > 0) return km(mm, Hm.errors, Hm);
      const Am = await
      function(mm) {
        return (0, Bm.b)(mm, "validate the shader pack")
      }(xm);
      if (!Am) return null;
      if (void 0 !== Um && (0, dm.s)(Um)) return km(mm, [], Hm);
      const Dm = await async function(mm) {
        try {
          return await mm.requestDevice()
        } catch (Hm) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Hm), null
        }
      }(Am);
      if (!Dm) return null;
      let Pm = !1;
      Dm.lost.then((() => {
        Pm = !0
      }));
      try {
        const Um = await Promise.all(Hm.validationModules.map((Hm => async function(mm, Hm, Um) {
          Hm.pushErrorScope("validation");
          const dm = Hm.createShaderModule({
              code: Um.code
            }),
            xm = Hm.popErrorScope(),
            {
              messages: Am
            } = await dm.getCompilationInfo(),
            Dm = Am.filter((mm => "error" === mm.type)).map((Hm => mm.mapValidationMessage(Um, Hm))),
            Bm = await xm;
          Bm && 0 === Dm.length && Dm.push({
            file: null,
            line: 0,
            message: Bm.message,
            variants: [Um.key]
          });
          return Dm
        }(mm, Dm, Hm))));
        return Pm ? null : km(mm, mm.YV(Um.flat()), Hm)
      } catch (Lm) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Lm), null
      } finally {
        Dm.destroy()
      }
    }
    async function am(mm, Hm) {
      var Um, dm;
      let Pm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Hm.GV((0, Am.storedShaderPackFiles)(mm), (0, Dm.shaderPackTextures)());
      if (!(0, Am.shaderPackNeedsCheck)(mm, Hm) || (0, Am.isOtherApiVersion)(mm) || null !== (Um = mm.validation) && void 0 !== Um && Um.failedInGame) return mm;
      const Lm = await bm(Hm, Pm(), (0, xm.shippedPresetOf)(mm), (0, Bm.y)());
      if (!Lm) return mm;
      const Fm = !1 === (null === (dm = mm.validation) || void 0 === dm ? void 0 : dm.ok) && !mm.validation.fromRecheck,
        hm = {
          ...mm,
          validation: Fm ? Lm : {
            ...Lm,
            fromRecheck: !0
          }
        };
      return await (0, Am.replaceShaderPack)(mm, hm, Hm) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), hm
    }

    function km(mm, Hm, Um) {
      return {
        headerVersion: (0, Am.pageShaderPackValidationVersion)(mm),
        ok: 0 === Hm.length,
        errors: Hm.slice(0, Pm),
        moreErrors: Math.max(0, Hm.length - Pm),
        offInStrict: Um.offInStrict,
        warnings: Um.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);