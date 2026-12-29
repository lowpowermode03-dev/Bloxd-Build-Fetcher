export const id = 209;
export const ids = [209];
export const modules = {
  55163: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      compilePagePack: () => nh,
      prefetchCompiler: () => Zh,
      reconcileHint: () => Rh
    });
    var xh = Bh(10883),
      Vh = Bh(10913),
      kh = Bh(10894),
      Oh = Bh(10905),
      vh = Bh(10911);

    function Zh() {
      (0, xh.loadPageShaderPackCompiler)()
    }
    async function Rh() {
      const hh = await (0, xh.loadPageShaderPackCompiler)();
      await (hh ? (0, Vh.reconcileStoredShaderPackHint)(hh) : (0, Vh.forgetShaderPackActiveHint)())
    }
    async function nh(hh) {
      var bh;
      const Bh = await (0, xh.loadPageShaderPackCompiler)();
      if (!Bh) return {
        status: "none"
      };
      const Zh = await (0, vh.withCurrentPreset)(hh, Bh);
      let Rh = null;
      const nh = () => Rh ??= Bh.rG((0, Vh.storedShaderPackFiles)(Zh), (0, kh.shaderPackTextures)()),
        oh = await (0, Oh.h)(Zh, Bh, nh),
        Wh = (0, Vh.storedPackOutcome)(oh, Bh);
      if ("none" === Wh.kind || void 0 !== (null === (bh = hh.validation) || void 0 === bh ? void 0 : bh.failedInGame)) return {
        status: "none"
      };
      const Th = nh();
      if ("blocked" === Wh.kind) return {
        status: "blocked",
        messageKey: Wh.messageKey,
        variants: 0 === Th.errors.length ? Th.variants : null
      };
      if (Th.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", Th.errors), {
        status: "none"
      };
      const {
        name: Hh,
        keepCircleShadows: th
      } = oh.manifest, fh = (0, vh.shippedPresetOf)(oh);
      return {
        status: "active",
        pack: {
          name: Hh,
          variants: Th.variants,
          keepCircleShadows: !0 === th,
          ...fh && {
            preset: fh,
            presetCopy: oh
          }
        }
      }
    }
  },
  10905: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => nh,
      h: () => Th,
      i: () => oh
    });
    var xh = Bh(6306),
      Vh = Bh(10911),
      kh = Bh(10913),
      Oh = Bh(10894),
      vh = Bh(765);
    const Zh = 100,
      Rh = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function nh(hh) {
      var bh;
      const Bh = null !== (bh = hh.warnings) && void 0 !== bh ? bh : [],
        xh = hh.errors.length > 0 && 0 === hh.moreErrors && hh.errors.every((hh => null !== hh.file && Rh.some((bh => hh.message.includes(bh))) && Bh.some((bh => bh.file === hh.file && bh.line === hh.line))));
      return xh ? {
        forWarnings: xh,
        errors: Bh,
        warnings: []
      } : {
        forWarnings: xh,
        errors: hh.errors,
        warnings: Bh
      }
    }

    function oh(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vh.E)();
      return Wh(hh, hh.rG(bh, (0, Oh.shaderPackTextures)()), Bh, xh)
    }
    async function Wh(hh, bh, Bh, Vh) {
      if (bh.errors.length > 0) return Hh(hh, bh.errors, bh);
      const kh = await
      function(hh) {
        return (0, vh.e)(hh, "validate the shader pack")
      }(Vh);
      if (!kh) return null;
      if (void 0 !== Bh && (0, xh.u)(Bh)) return Hh(hh, [], bh);
      const Oh = await async function(hh) {
        try {
          return await hh.requestDevice()
        } catch (bh) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", bh), null
        }
      }(kh);
      if (!Oh) return null;
      let Zh = !1;
      Oh.lost.then((() => {
        Zh = !0
      }));
      try {
        const Bh = await Promise.all(bh.validationModules.map((bh => async function(hh, bh, Bh) {
          bh.pushErrorScope("validation");
          const xh = bh.createShaderModule({
              code: Bh.code
            }),
            Vh = bh.popErrorScope(),
            {
              messages: kh
            } = await xh.getCompilationInfo(),
            Oh = kh.filter((hh => "error" === hh.type)).map((bh => hh.mapValidationMessage(Bh, bh))),
            vh = await Vh;
          vh && 0 === Oh.length && Oh.push({
            file: null,
            line: 0,
            message: vh.message,
            variants: [Bh.key]
          });
          return Oh
        }(hh, Oh, bh))));
        return Zh ? null : Hh(hh, hh.uG(Bh.flat()), bh)
      } catch (Rh) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Rh), null
      } finally {
        Oh.destroy()
      }
    }
    async function Th(hh, bh) {
      var Bh, xh;
      let Zh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => bh.rG((0, kh.storedShaderPackFiles)(hh), (0, Oh.shaderPackTextures)());
      if (!(0, kh.shaderPackNeedsCheck)(hh, bh) || (0, kh.isOtherApiVersion)(hh) || null !== (Bh = hh.validation) && void 0 !== Bh && Bh.failedInGame) return hh;
      const Rh = await Wh(bh, Zh(), (0, Vh.shippedPresetOf)(hh), (0, vh.E)());
      if (!Rh) return hh;
      const nh = !1 === (null === (xh = hh.validation) || void 0 === xh ? void 0 : xh.ok) && !hh.validation.fromRecheck,
        oh = {
          ...hh,
          validation: nh ? Rh : {
            ...Rh,
            fromRecheck: !0
          }
        };
      return await (0, kh.replaceShaderPack)(hh, oh, bh) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), oh
    }

    function Hh(hh, bh, Bh) {
      return {
        headerVersion: (0, kh.pageShaderPackValidationVersion)(hh),
        ok: 0 === bh.length,
        errors: bh.slice(0, Zh),
        moreErrors: Math.max(0, bh.length - Zh),
        offInStrict: Bh.offInStrict,
        warnings: Bh.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);