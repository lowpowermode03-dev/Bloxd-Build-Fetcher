export const id = 209;
export const ids = [209];
export const modules = {
  55063: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      compilePagePack: () => Cw,
      prefetchCompiler: () => Ww,
      reconcileHint: () => Sw
    });
    var sw = xw(10986),
      Kw = xw(11021),
      ow = xw(11e3),
      vw = xw(11009),
      Ow = xw(11018);

    function Ww() {
      (0, sw.loadPageShaderPackCompiler)()
    }
    async function Sw() {
      const ww = await (0, sw.loadPageShaderPackCompiler)();
      await (ww ? (0, Kw.reconcileStoredShaderPackHint)(ww) : (0, Kw.forgetShaderPackActiveHint)())
    }
    async function Cw(ww) {
      var dw;
      const xw = await (0, sw.loadPageShaderPackCompiler)();
      if (!xw) return {
        status: "none"
      };
      const Ww = await (0, Ow.withCurrentPreset)(ww, xw);
      let Sw = null;
      const Cw = () => Sw ??= xw.mG((0, Kw.storedShaderPackFiles)(Ww), (0, ow.shaderPackTextures)()),
        Hw = await (0, vw.f)(Ww, xw, Cw),
        bw = (0, Kw.storedPackOutcome)(Hw, xw);
      if ("none" === bw.kind || void 0 !== (null === (dw = ww.validation) || void 0 === dw ? void 0 : dw.failedInGame)) return {
        status: "none"
      };
      const mw = Cw();
      if ("blocked" === bw.kind) return {
        status: "blocked",
        messageKey: bw.messageKey,
        variants: 0 === mw.errors.length ? mw.variants : null
      };
      if (mw.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", mw.errors), {
        status: "none"
      };
      const {
        name: Dw,
        keepCircleShadows: Yw
      } = Hw.manifest, tw = (0, Ow.shippedPresetOf)(Hw);
      return {
        status: "active",
        pack: {
          name: Dw,
          variants: mw.variants,
          keepCircleShadows: !0 === Yw,
          ...tw && {
            preset: tw,
            presetCopy: Hw
          }
        }
      }
    }
  },
  11009: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Cw,
      f: () => mw,
      j: () => Hw
    });
    var sw = xw(6421),
      Kw = xw(11018),
      ow = xw(11021),
      vw = xw(11e3),
      Ow = xw(842);
    const Ww = 100,
      Sw = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Cw(ww) {
      var dw;
      const xw = null !== (dw = ww.warnings) && void 0 !== dw ? dw : [],
        sw = ww.errors.length > 0 && 0 === ww.moreErrors && ww.errors.every((ww => null !== ww.file && Sw.some((dw => ww.message.includes(dw))) && xw.some((dw => dw.file === ww.file && dw.line === ww.line))));
      return sw ? {
        forWarnings: sw,
        errors: xw,
        warnings: []
      } : {
        forWarnings: sw,
        errors: ww.errors,
        warnings: xw
      }
    }

    function Hw(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ow.t)();
      return bw(ww, ww.mG(dw, (0, vw.shaderPackTextures)()), xw, sw)
    }
    async function bw(ww, dw, xw, Kw) {
      if (dw.errors.length > 0) return Dw(ww, dw.errors, dw);
      const ow = await
      function(ww) {
        return (0, Ow.b)(ww, "validate the shader pack")
      }(Kw);
      if (!ow) return null;
      if (void 0 !== xw && (0, sw.v)(xw)) return Dw(ww, [], dw);
      const vw = await async function(ww) {
        try {
          return await ww.requestDevice()
        } catch (dw) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", dw), null
        }
      }(ow);
      if (!vw) return null;
      let Ww = !1;
      vw.lost.then((() => {
        Ww = !0
      }));
      try {
        const xw = await Promise.all(dw.validationModules.map((dw => async function(ww, dw, xw) {
          dw.pushErrorScope("validation");
          const sw = dw.createShaderModule({
              code: xw.code
            }),
            Kw = dw.popErrorScope(),
            {
              messages: ow
            } = await sw.getCompilationInfo(),
            vw = ow.filter((ww => "error" === ww.type)).map((dw => ww.mapValidationMessage(xw, dw))),
            Ow = await Kw;
          Ow && 0 === vw.length && vw.push({
            file: null,
            line: 0,
            message: Ow.message,
            variants: [xw.key]
          });
          return vw
        }(ww, vw, dw))));
        return Ww ? null : Dw(ww, ww.YG(xw.flat()), dw)
      } catch (Sw) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Sw), null
      } finally {
        vw.destroy()
      }
    }
    async function mw(ww, dw) {
      var xw, sw;
      let Ww = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => dw.mG((0, ow.storedShaderPackFiles)(ww), (0, vw.shaderPackTextures)());
      if (!(0, ow.shaderPackNeedsCheck)(ww, dw) || (0, ow.isOtherApiVersion)(ww) || null !== (xw = ww.validation) && void 0 !== xw && xw.failedInGame) return ww;
      const Sw = await bw(dw, Ww(), (0, Kw.shippedPresetOf)(ww), (0, Ow.t)());
      if (!Sw) return ww;
      const Cw = !1 === (null === (sw = ww.validation) || void 0 === sw ? void 0 : sw.ok) && !ww.validation.fromRecheck,
        Hw = {
          ...ww,
          validation: Cw ? Sw : {
            ...Sw,
            fromRecheck: !0
          }
        };
      return await (0, ow.replaceShaderPack)(ww, Hw, dw) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Hw
    }

    function Dw(ww, dw, xw) {
      return {
        headerVersion: (0, ow.pageShaderPackValidationVersion)(ww),
        ok: 0 === dw.length,
        errors: dw.slice(0, Ww),
        moreErrors: Math.max(0, dw.length - Ww),
        offInStrict: xw.offInStrict,
        warnings: xw.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);