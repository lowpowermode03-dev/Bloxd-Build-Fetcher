export const id = 208;
export const ids = [208];
export const modules = {
  54673: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      compilePagePack: () => vi,
      prefetchCompiler: () => Gi,
      reconcileHint: () => Ii
    });
    var ei = Ui(10607),
      Ri = Ui(10652),
      Wi = Ui(10630),
      mi = Ui(10641),
      li = Ui(10646);

    function Gi() {
      (0, ei.loadPageShaderPackCompiler)()
    }
    async function Ii() {
      const ii = await (0, ei.loadPageShaderPackCompiler)();
      await (ii ? (0, Ri.reconcileStoredShaderPackHint)(ii) : (0, Ri.forgetShaderPackActiveHint)())
    }
    async function vi(ii) {
      var ui;
      const Ui = await (0, ei.loadPageShaderPackCompiler)();
      if (!Ui) return {
        status: "none"
      };
      const Gi = await (0, li.withCurrentPreset)(ii, Ui);
      let Ii = null;
      const vi = () => Ii ??= Ui.JF((0, Ri.storedShaderPackFiles)(Gi), (0, Wi.shaderPackTextures)()),
        Si = await (0, mi.g)(Gi, Ui, vi),
        Pi = (0, Ri.storedPackOutcome)(Si, Ui);
      if ("none" === Pi.kind || void 0 !== (null === (ui = ii.validation) || void 0 === ui ? void 0 : ui.failedInGame)) return {
        status: "none"
      };
      const Di = vi();
      if ("blocked" === Pi.kind) return {
        status: "blocked",
        messageKey: Pi.messageKey,
        variants: 0 === Di.errors.length ? Di.variants : null
      };
      if (Di.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", Di.errors), {
        status: "none"
      };
      const {
        name: Zi,
        keepCircleShadows: Xi
      } = Si.manifest, Qi = (0, li.shippedPresetOf)(Si);
      return {
        status: "active",
        pack: {
          name: Zi,
          variants: Di.variants,
          keepCircleShadows: !0 === Xi,
          ...Qi && {
            preset: Qi,
            presetCopy: Si
          }
        }
      }
    }
  },
  10641: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => vi,
      g: () => Di,
      i: () => Si
    });
    var ei = Ui(6174),
      Ri = Ui(10646),
      Wi = Ui(10652),
      mi = Ui(10630),
      li = Ui(792);
    const Gi = 100,
      Ii = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function vi(ii) {
      var ui;
      const Ui = null !== (ui = ii.warnings) && void 0 !== ui ? ui : [],
        ei = ii.errors.length > 0 && 0 === ii.moreErrors && ii.errors.every((ii => null !== ii.file && Ii.some((ui => ii.message.includes(ui))) && Ui.some((ui => ui.file === ii.file && ui.line === ii.line))));
      return ei ? {
        forWarnings: ei,
        errors: Ui,
        warnings: []
      } : {
        forWarnings: ei,
        errors: ii.errors,
        warnings: Ui
      }
    }

    function Si(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, li.z)();
      return Pi(ii, ii.JF(ui, (0, mi.shaderPackTextures)()), Ui, ei)
    }
    async function Pi(ii, ui, Ui, Ri) {
      if (ui.errors.length > 0) return Zi(ii, ui.errors, ui);
      const Wi = await
      function(ii) {
        return (0, li.d)(ii, "validate the shader pack")
      }(Ri);
      if (!Wi) return null;
      if (void 0 !== Ui && (0, ei.y)(Ui)) return Zi(ii, [], ui);
      const mi = await async function(ii) {
        try {
          return await ii.requestDevice()
        } catch (ui) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", ui), null
        }
      }(Wi);
      if (!mi) return null;
      let Gi = !1;
      mi.lost.then((() => {
        Gi = !0
      }));
      try {
        const Ui = await Promise.all(ui.validationModules.map((ui => async function(ii, ui, Ui) {
          ui.pushErrorScope("validation");
          const ei = ui.createShaderModule({
              code: Ui.code
            }),
            Ri = ui.popErrorScope(),
            {
              messages: Wi
            } = await ei.getCompilationInfo(),
            mi = Wi.filter((ii => "error" === ii.type)).map((ui => ii.mapValidationMessage(Ui, ui))),
            li = await Ri;
          li && 0 === mi.length && mi.push({
            file: null,
            line: 0,
            message: li.message,
            variants: [Ui.key]
          });
          return mi
        }(ii, mi, ui))));
        return Gi ? null : Zi(ii, ii.Rx(Ui.flat()), ui)
      } catch (Ii) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Ii), null
      } finally {
        mi.destroy()
      }
    }
    async function Di(ii, ui) {
      var Ui, ei;
      let Gi = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ui.JF((0, Wi.storedShaderPackFiles)(ii), (0, mi.shaderPackTextures)());
      if (!(0, Wi.shaderPackNeedsCheck)(ii, ui) || (0, Wi.isOtherApiVersion)(ii) || null !== (Ui = ii.validation) && void 0 !== Ui && Ui.failedInGame) return ii;
      const Ii = await Pi(ui, Gi(), (0, Ri.shippedPresetOf)(ii), (0, li.z)());
      if (!Ii) return ii;
      const vi = !1 === (null === (ei = ii.validation) || void 0 === ei ? void 0 : ei.ok) && !ii.validation.fromRecheck,
        Si = {
          ...ii,
          validation: vi ? Ii : {
            ...Ii,
            fromRecheck: !0
          }
        };
      return await (0, Wi.replaceShaderPack)(ii, Si, ui) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Si
    }

    function Zi(ii, ui, Ui) {
      return {
        headerVersion: (0, Wi.pageShaderPackValidationVersion)(ii),
        ok: 0 === ui.length,
        errors: ui.slice(0, Gi),
        moreErrors: Math.max(0, ui.length - Gi),
        offInStrict: Ui.offInStrict,
        warnings: Ui.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);