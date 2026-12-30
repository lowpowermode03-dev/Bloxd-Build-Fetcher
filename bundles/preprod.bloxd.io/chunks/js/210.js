export const id = 210;
export const ids = [210];
export const modules = {
  55e3: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      compilePagePack: () => Km,
      prefetchCompiler: () => Ym,
      reconcileHint: () => cm
    });
    var am = Qm(11064),
      Xm = Qm(11093),
      Om = Qm(11074),
      nm = Qm(11082),
      gm = Qm(11086);

    function Ym() {
      (0, am.loadPageShaderPackCompiler)()
    }
    async function cm() {
      const mm = await (0, am.loadPageShaderPackCompiler)();
      await (mm ? (0, Xm.reconcileStoredShaderPackHint)(mm) : (0, Xm.forgetShaderPackActiveHint)())
    }
    async function Km(mm) {
      var xm;
      const Qm = await (0, am.loadPageShaderPackCompiler)();
      if (!Qm) return {
        status: "none"
      };
      const Ym = await (0, gm.withCurrentPreset)(mm, Qm);
      let cm = null;
      const Km = () => cm ??= Qm.jB((0, Xm.storedShaderPackFiles)(Ym), (0, Om.shaderPackTextures)()),
        ym = await (0, nm.e)(Ym, Qm, Km),
        em = (0, Xm.storedPackOutcome)(ym, Qm);
      if ("none" === em.kind || void 0 !== (null === (xm = mm.validation) || void 0 === xm ? void 0 : xm.failedInGame)) return {
        status: "none"
      };
      const Fm = Km();
      if ("blocked" === em.kind) return {
        status: "blocked",
        messageKey: em.messageKey,
        variants: 0 === Fm.errors.length ? Fm.variants : null
      };
      if (Fm.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", Fm.errors), {
        status: "none"
      };
      const {
        name: bm,
        keepCircleShadows: Vm
      } = ym.manifest, Dm = (0, gm.shippedPresetOf)(ym);
      return {
        status: "active",
        pack: {
          name: bm,
          variants: Fm.variants,
          keepCircleShadows: !0 === Vm,
          ...Dm && {
            preset: Dm,
            presetCopy: ym
          }
        }
      }
    }
  },
  11082: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Km,
      e: () => Fm,
      g: () => ym
    });
    var am = Qm(6520),
      Xm = Qm(11086),
      Om = Qm(11093),
      nm = Qm(11074),
      gm = Qm(774);
    const Ym = 100,
      cm = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Km(mm) {
      var xm;
      const Qm = null !== (xm = mm.warnings) && void 0 !== xm ? xm : [],
        am = mm.errors.length > 0 && 0 === mm.moreErrors && mm.errors.every((mm => null !== mm.file && cm.some((xm => mm.message.includes(xm))) && Qm.some((xm => xm.file === mm.file && xm.line === mm.line))));
      return am ? {
        forWarnings: am,
        errors: Qm,
        warnings: []
      } : {
        forWarnings: am,
        errors: mm.errors,
        warnings: Qm
      }
    }

    function ym(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gm.I)();
      return em(mm, mm.jB(xm, (0, nm.shaderPackTextures)()), Qm, am)
    }
    async function em(mm, xm, Qm, Xm) {
      if (xm.errors.length > 0) return bm(mm, xm.errors, xm);
      const Om = await
      function(mm) {
        return (0, gm.c)(mm, "validate the shader pack")
      }(Xm);
      if (!Om) return null;
      if (void 0 !== Qm && (0, am.x)(Qm)) return bm(mm, [], xm);
      const nm = await async function(mm) {
        try {
          return await mm.requestDevice()
        } catch (xm) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", xm), null
        }
      }(Om);
      if (!nm) return null;
      let Ym = !1;
      nm.lost.then((() => {
        Ym = !0
      }));
      try {
        const Qm = await Promise.all(xm.validationModules.map((xm => async function(mm, xm, Qm) {
          xm.pushErrorScope("validation");
          const am = xm.createShaderModule({
              code: Qm.code
            }),
            Xm = xm.popErrorScope(),
            {
              messages: Om
            } = await am.getCompilationInfo(),
            nm = Om.filter((mm => "error" === mm.type)).map((xm => mm.mapValidationMessage(Qm, xm))),
            gm = await Xm;
          gm && 0 === nm.length && nm.push({
            file: null,
            line: 0,
            message: gm.message,
            variants: [Qm.key]
          });
          return nm
        }(mm, nm, xm))));
        return Ym ? null : bm(mm, mm.qB(Qm.flat()), xm)
      } catch (cm) {
        return console.error("Couldn't validate the shader pack on WebGPU.", cm), null
      } finally {
        nm.destroy()
      }
    }
    async function Fm(mm, xm) {
      var Qm, am;
      let Ym = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => xm.jB((0, Om.storedShaderPackFiles)(mm), (0, nm.shaderPackTextures)());
      if (!(0, Om.shaderPackNeedsCheck)(mm, xm) || (0, Om.isOtherApiVersion)(mm) || null !== (Qm = mm.validation) && void 0 !== Qm && Qm.failedInGame) return mm;
      const cm = await em(xm, Ym(), (0, Xm.shippedPresetOf)(mm), (0, gm.I)());
      if (!cm) return mm;
      const Km = !1 === (null === (am = mm.validation) || void 0 === am ? void 0 : am.ok) && !mm.validation.fromRecheck,
        ym = {
          ...mm,
          validation: Km ? cm : {
            ...cm,
            fromRecheck: !0
          }
        };
      return await (0, Om.replaceShaderPack)(mm, ym, xm) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), ym
    }

    function bm(mm, xm, Qm) {
      return {
        headerVersion: (0, Om.pageShaderPackValidationVersion)(mm),
        ok: 0 === xm.length,
        errors: xm.slice(0, Ym),
        moreErrors: Math.max(0, xm.length - Ym),
        offInStrict: Qm.offInStrict,
        warnings: Qm.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);