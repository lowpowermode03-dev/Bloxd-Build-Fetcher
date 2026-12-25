export const id = 144;
export const ids = [144];
export const modules = {
  54542: (tt, rt, Bt) => {
    Bt.d(rt, {
      startHarnessShaderPack: () => xt
    });
    var kt = Bt(8179),
      St = Bt(8334),
      Nt = Bt(6052),
      gt = Bt(10617),
      Lt = Bt(8330),
      Yt = Bt(42281),
      Dt = Bt(10638),
      dt = Bt(10647);
    async function xt(tt, rt) {
      const {
        stored: Bt,
        info: xt
      } = await async function(tt, rt) {
        const Bt = await async function(tt) {
          const rt = await fetch(tt);
          if (!rt.ok) throw new Error(`Couldn't fetch the shader pack at ${tt}: HTTP ${rt.status}`);
          const Bt = await rt.json();
          if (!(0, kt.i)(Bt)) throw new Error(`The shader pack at ${tt} isn't a shader pack listing source`);
          return Bt
        }(tt);
        if (!(0, Lt.i)(Bt.apiVersion)) throw new Error(`The pack is for shader pack API version ${Bt.apiVersion}; this build runs version ${Lt.b}`);
        const Yt = {
            manifest: {
              apiVersion: Bt.apiVersion,
              name: Bt.name,
              author: Bt.author,
              description: null,
              keepCircleShadows: !0 === Bt.keepCircleShadows
            },
            files: Bt.files,
            validation: null
          },
          xt = {
            url: tt,
            name: Bt.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          nt = (0, St.o)(Bt.files);
        if ("string" === typeof nt) return xt.errors = [{
          file: null,
          line: 0,
          message: nt
        }], {
          stored: Yt,
          info: xt
        };
        const Ut = await (0, gt.loadPageShaderPackCompiler)();
        if (!Ut) throw new Error("The shader pack compiler couldn't load");
        const Mt = await (0, dt.i)(Ut, nt);
        if (!Mt) throw new Error("No WebGPU device could validate the shader pack");
        if (xt.errors = [...Mt.errors], Mt.ok) {
          const tt = Ut.RJ(nt, (0, Dt.shaderPackTextures)());
          xt.features = (0, St.m)(tt), xt.runsInMode = (0, Nt.s)(tt.variants, rt), xt.programsInMode = Nt.d.filter((Bt => (0, Nt.s)(tt.variants.filter((tt => tt.key.program === Bt)), rt)))
        }
        return {
          stored: {
            ...Yt,
            validation: Mt
          },
          info: xt
        }
      }(tt, rt), [nt] = xt.errors;
      if (nt) {
        const tt = null === nt.file ? "" : `${nt.file}:${nt.line}: `,
          rt = xt.errors.length > 1 ? ` (${xt.errors.length-1} more)` : "";
        return {
          info: xt,
          problem: `The shader pack doesn't compile: ${tt}${nt.message}${rt}`
        }
      }
      return xt.runsInMode ? ((0, Yt.setHarnessUrlShaderPack)(Bt, rt), {
        info: xt,
        problem: null
      }) : {
        info: xt,
        problem: `The shader pack runs nothing in ${rt} mode`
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
  },
  8179: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => Nt,
      F: () => Lt,
      J: () => gt,
      M: () => kt,
      P: () => nt,
      Q: () => dt,
      R: () => Qt,
      T: () => xt,
      V: () => Dt,
      b: () => it,
      e: () => ft,
      h: () => Wt,
      i: () => Ut,
      k: () => Xt,
      l: () => Mt,
      p: () => ht,
      s: () => Yt,
      w: () => St,
      z: () => wt
    });
    const kt = ["forest", "desert", "water", "night", "cave"];
    const St = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      Nt = ["popular", "updated", "newest"],
      gt = 3,
      Lt = 32,
      Yt = 300;

    function Dt(tt, rt) {
      return tt.slice(0, rt).replace(/[\uD800-\uDBFF]$/, "")
    }
    const dt = 64,
      xt = 512,
      nt = 18e5;

    function Ut(tt) {
      const rt = tt,
        Bt = null === rt || void 0 === rt ? void 0 : rt.files;
      return "number" === typeof(null === rt || void 0 === rt ? void 0 : rt.apiVersion) && "string" === typeof rt.name && (null === rt.author || "string" === typeof rt.author) && (void 0 === rt.keepCircleShadows || "boolean" === typeof rt.keepCircleShadows) && "object" === typeof Bt && null !== Bt && Object.values(Bt).every((tt => "string" === typeof tt))
    }

    function Mt(tt, rt) {
      return {
        apiVersion: rt.apiVersion,
        name: tt.name,
        author: tt.ownerName,
        description: tt.description || null,
        keepCircleShadows: !0 === rt.keepCircleShadows
      }
    }
    const it = "Bloxdhub",
      Wt = "https://bloxdhub.com/shaders";

    function ft(tt) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(tt)}`
    }
    const Kt = "Screenshot generation failed.",
      Zt = "Its screenshots couldn't be generated:";

    function Xt(tt) {
      var rt;
      return tt === Kt || null !== (rt = null === tt || void 0 === tt ? void 0 : tt.startsWith(Zt)) && void 0 !== rt && rt
    }

    function Qt(tt, rt) {
      return `shaderPacks/${tt}/${rt}.json`
    }

    function wt(tt, rt, Bt, kt) {
      return null === rt.renderId ? ht(tt, rt.baselineVersion, Bt, kt) : `${tt}/${function(tt,rt,Bt,kt){return`shaderPacks/${tt}/${rt}/${Bt}-${kt}.webp`}(rt.packId,rt.renderId,Bt,kt)}`
    }

    function ht(tt, rt, Bt, kt) {
      return `${tt}/${function(tt,rt,Bt){return`shaderPacks/baseline/${tt}/${rt}-${Bt}.webp`}(rt,Bt,kt)}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);