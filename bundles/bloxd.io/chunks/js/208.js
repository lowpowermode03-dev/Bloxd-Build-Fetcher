export const id = 208;
export const ids = [208];
export const modules = {
  54531: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      compilePagePack: () => dt,
      prefetchCompiler: () => Yt,
      reconcileHint: () => Dt
    });
    var kt = Bt(10617),
      St = Bt(10652),
      Nt = Bt(10638),
      gt = Bt(10647),
      Lt = Bt(10649);

    function Yt() {
      (0, kt.loadPageShaderPackCompiler)()
    }
    async function Dt() {
      const tt = await (0, kt.loadPageShaderPackCompiler)();
      await (tt ? (0, St.reconcileStoredShaderPackHint)(tt) : (0, St.forgetShaderPackActiveHint)())
    }
    async function dt(tt) {
      var rt;
      const Bt = await (0, kt.loadPageShaderPackCompiler)();
      if (!Bt) return {
        status: "none"
      };
      const Yt = await (0, Lt.withCurrentPreset)(tt, Bt);
      let Dt = null;
      const dt = () => Dt ??= Bt.RJ((0, St.storedShaderPackFiles)(Yt), (0, Nt.shaderPackTextures)()),
        xt = await (0, gt.f)(Yt, Bt, dt),
        nt = (0, St.storedPackOutcome)(xt, Bt);
      if ("none" === nt.kind || void 0 !== (null === (rt = tt.validation) || void 0 === rt ? void 0 : rt.failedInGame)) return {
        status: "none"
      };
      const Ut = dt();
      if ("blocked" === nt.kind) return {
        status: "blocked",
        messageKey: nt.messageKey,
        variants: 0 === Ut.errors.length ? Ut.variants : null
      };
      if (Ut.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", Ut.errors), {
        status: "none"
      };
      const {
        name: Mt,
        keepCircleShadows: it
      } = xt.manifest, Wt = (0, Lt.shippedPresetOf)(xt);
      return {
        status: "active",
        pack: {
          name: Mt,
          variants: Ut.variants,
          keepCircleShadows: !0 === it,
          ...Wt && {
            preset: Wt,
            presetCopy: xt
          }
        }
      }
    }
  },
  10647: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt,
      f: () => Ut,
      i: () => xt
    });
    var kt = Bt(6035),
      St = Bt(10649),
      Nt = Bt(10652),
      gt = Bt(10638),
      Lt = Bt(814);
    const Yt = 100,
      Dt = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function dt(tt) {
      var rt;
      const Bt = null !== (rt = tt.warnings) && void 0 !== rt ? rt : [],
        kt = tt.errors.length > 0 && 0 === tt.moreErrors && tt.errors.every((tt => null !== tt.file && Dt.some((rt => tt.message.includes(rt))) && Bt.some((rt => rt.file === tt.file && rt.line === tt.line))));
      return kt ? {
        forWarnings: kt,
        errors: Bt,
        warnings: []
      } : {
        forWarnings: kt,
        errors: tt.errors,
        warnings: Bt
      }
    }

    function xt(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Lt.y)();
      return nt(tt, tt.RJ(rt, (0, gt.shaderPackTextures)()), Bt, kt)
    }
    async function nt(tt, rt, Bt, St) {
      if (rt.errors.length > 0) return Mt(tt, rt.errors, rt);
      const Nt = await
      function(tt) {
        return (0, Lt.e)(tt, "validate the shader pack")
      }(St);
      if (!Nt) return null;
      if (void 0 !== Bt && (0, kt.z)(Bt)) return Mt(tt, [], rt);
      const gt = await async function(tt) {
        try {
          return await tt.requestDevice()
        } catch (rt) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", rt), null
        }
      }(Nt);
      if (!gt) return null;
      let Yt = !1;
      gt.lost.then((() => {
        Yt = !0
      }));
      try {
        const Bt = await Promise.all(rt.validationModules.map((rt => async function(tt, rt, Bt) {
          rt.pushErrorScope("validation");
          const kt = rt.createShaderModule({
              code: Bt.code
            }),
            St = rt.popErrorScope(),
            {
              messages: Nt
            } = await kt.getCompilationInfo(),
            gt = Nt.filter((tt => "error" === tt.type)).map((rt => tt.mapValidationMessage(Bt, rt))),
            Lt = await St;
          Lt && 0 === gt.length && gt.push({
            file: null,
            line: 0,
            message: Lt.message,
            variants: [Bt.key]
          });
          return gt
        }(tt, gt, rt))));
        return Yt ? null : Mt(tt, tt.Yq(Bt.flat()), rt)
      } catch (Dt) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Dt), null
      } finally {
        gt.destroy()
      }
    }
    async function Ut(tt, rt) {
      var Bt, kt;
      let Yt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => rt.RJ((0, Nt.storedShaderPackFiles)(tt), (0, gt.shaderPackTextures)());
      if (!(0, Nt.shaderPackNeedsCheck)(tt, rt) || (0, Nt.isOtherApiVersion)(tt) || null !== (Bt = tt.validation) && void 0 !== Bt && Bt.failedInGame) return tt;
      const Dt = await nt(rt, Yt(), (0, St.shippedPresetOf)(tt), (0, Lt.y)());
      if (!Dt) return tt;
      const dt = !1 === (null === (kt = tt.validation) || void 0 === kt ? void 0 : kt.ok) && !tt.validation.fromRecheck,
        xt = {
          ...tt,
          validation: dt ? Dt : {
            ...Dt,
            fromRecheck: !0
          }
        };
      return await (0, Nt.replaceShaderPack)(tt, xt, rt) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), xt
    }

    function Mt(tt, rt, Bt) {
      return {
        headerVersion: (0, Nt.pageShaderPackValidationVersion)(tt),
        ok: 0 === rt.length,
        errors: rt.slice(0, Yt),
        moreErrors: Math.max(0, rt.length - Yt),
        offInStrict: Bt.offInStrict,
        warnings: Bt.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);