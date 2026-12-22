export const id = 205;
export const ids = [205];
export const modules = {
  54529: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      compilePagePack: () => Zk,
      prefetchCompiler: () => Jk,
      reconcileHint: () => dk
    });
    var Qk = Gk(10349),
      hk = Gk(10383),
      ck = Gk(10371),
      xk = Gk(10378),
      Hk = Gk(10381);

    function Jk() {
      (0, Qk.loadPageShaderPackCompiler)()
    }
    async function dk() {
      const kk = await (0, Qk.loadPageShaderPackCompiler)();
      await (kk ? (0, hk.reconcileStoredShaderPackHint)(kk) : (0, hk.forgetShaderPackActiveHint)())
    }
    async function Zk(kk) {
      var mk;
      const Gk = await (0, Qk.loadPageShaderPackCompiler)();
      if (!Gk) return {
        status: "none"
      };
      const Jk = await (0, Hk.withCurrentPreset)(kk, Gk);
      let dk = null;
      const Zk = () => dk ??= Gk.JN((0, hk.storedShaderPackFiles)(Jk), (0, ck.shaderPackTextures)()),
        jk = await (0, xk.g)(Jk, Gk, Zk),
        Mk = (0, hk.storedPackOutcome)(jk, Gk);
      if ("none" === Mk.kind || void 0 !== (null === (mk = kk.validation) || void 0 === mk ? void 0 : mk.failedInGame)) return {
        status: "none"
      };
      const nk = Zk();
      if ("blocked" === Mk.kind) return {
        status: "blocked",
        messageKey: Mk.messageKey,
        variants: 0 === nk.errors.length ? nk.variants : null
      };
      if (nk.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", nk.errors), {
        status: "none"
      };
      const {
        name: ek,
        keepCircleShadows: Xk
      } = jk.manifest, Uk = (0, Hk.shippedPresetOf)(jk);
      return {
        status: "active",
        pack: {
          name: ek,
          variants: nk.variants,
          keepCircleShadows: !0 === Xk,
          ...Uk && {
            preset: Uk,
            presetCopy: jk
          }
        }
      }
    }
  },
  10378: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Zk,
      g: () => nk,
      i: () => jk
    });
    var Qk = Gk(5878),
      hk = Gk(10381),
      ck = Gk(10383),
      xk = Gk(10371),
      Hk = Gk(787);
    const Jk = 100,
      dk = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Zk(kk) {
      var mk;
      const Gk = null !== (mk = kk.warnings) && void 0 !== mk ? mk : [],
        Qk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && dk.some((mk => kk.message.includes(mk))) && Gk.some((mk => mk.file === kk.file && mk.line === kk.line))));
      return Qk ? {
        forWarnings: Qk,
        errors: Gk,
        warnings: []
      } : {
        forWarnings: Qk,
        errors: kk.errors,
        warnings: Gk
      }
    }

    function jk(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Hk.v)();
      return Mk(kk, kk.JN(mk, (0, xk.shaderPackTextures)()), Gk, Qk)
    }
    async function Mk(kk, mk, Gk, hk) {
      if (mk.errors.length > 0) return ek(kk, mk.errors, mk);
      const ck = await
      function(kk) {
        return (0, Hk.c)(kk, "validate the shader pack")
      }(hk);
      if (!ck) return null;
      if (void 0 !== Gk && (0, Qk.o)(Gk)) return ek(kk, [], mk);
      const xk = await async function(kk) {
        try {
          return await kk.requestDevice()
        } catch (mk) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", mk), null
        }
      }(ck);
      if (!xk) return null;
      let Jk = !1;
      xk.lost.then((() => {
        Jk = !0
      }));
      try {
        const Gk = await Promise.all(mk.validationModules.map((mk => async function(kk, mk, Gk) {
          mk.pushErrorScope("validation");
          const Qk = mk.createShaderModule({
              code: Gk.code
            }),
            hk = mk.popErrorScope(),
            {
              messages: ck
            } = await Qk.getCompilationInfo(),
            xk = ck.filter((kk => "error" === kk.type)).map((mk => kk.mapValidationMessage(Gk, mk))),
            Hk = await hk;
          Hk && 0 === xk.length && xk.push({
            file: null,
            line: 0,
            message: Hk.message,
            variants: [Gk.key]
          });
          return xk
        }(kk, xk, mk))));
        return Jk ? null : ek(kk, kk.lN(Gk.flat()), mk)
      } catch (dk) {
        return console.error("Couldn't validate the shader pack on WebGPU.", dk), null
      } finally {
        xk.destroy()
      }
    }
    async function nk(kk, mk) {
      var Gk, Qk;
      let Jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => mk.JN((0, ck.storedShaderPackFiles)(kk), (0, xk.shaderPackTextures)());
      if (!(0, ck.shaderPackNeedsCheck)(kk, mk) || (0, ck.isOtherApiVersion)(kk) || null !== (Gk = kk.validation) && void 0 !== Gk && Gk.failedInGame) return kk;
      const dk = await Mk(mk, Jk(), (0, hk.shippedPresetOf)(kk), (0, Hk.v)());
      if (!dk) return kk;
      const Zk = !1 === (null === (Qk = kk.validation) || void 0 === Qk ? void 0 : Qk.ok) && !kk.validation.fromRecheck,
        jk = {
          ...kk,
          validation: Zk ? dk : {
            ...dk,
            fromRecheck: !0
          }
        };
      return await (0, ck.replaceShaderPack)(kk, jk, mk) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jk
    }

    function ek(kk, mk, Gk) {
      return {
        headerVersion: (0, ck.pageShaderPackValidationVersion)(kk),
        ok: 0 === mk.length,
        errors: mk.slice(0, Jk),
        moreErrors: Math.max(0, mk.length - Jk),
        offInStrict: Gk.offInStrict,
        warnings: Gk.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);