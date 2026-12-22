export const id = 139;
export const ids = [139];
export const modules = {
  54538: (kk, mk, Gk) => {
    Gk.d(mk, {
      startHarnessShaderPack: () => jk
    });
    var Qk = Gk(7872),
      hk = Gk(8058),
      ck = Gk(5892),
      xk = Gk(10349),
      Hk = Gk(8050),
      Jk = Gk(42072),
      dk = Gk(10371),
      Zk = Gk(10378);
    async function jk(kk, mk) {
      const {
        stored: Gk,
        info: jk
      } = await async function(kk, mk) {
        const Gk = await async function(kk) {
          const mk = await fetch(kk);
          if (!mk.ok) throw new Error(`Couldn't fetch the shader pack at ${kk}: HTTP ${mk.status}`);
          const Gk = await mk.json();
          if (!(0, Qk.l)(Gk)) throw new Error(`The shader pack at ${kk} isn't a shader pack listing source`);
          return Gk
        }(kk);
        if (!(0, Hk.i)(Gk.apiVersion)) throw new Error(`The pack is for shader pack API version ${Gk.apiVersion}; this build runs version ${Hk.c}`);
        const Jk = {
            manifest: {
              apiVersion: Gk.apiVersion,
              name: Gk.name,
              author: Gk.author,
              description: null,
              keepCircleShadows: !0 === Gk.keepCircleShadows
            },
            files: Gk.files,
            validation: null
          },
          jk = {
            url: kk,
            name: Gk.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          Mk = (0, hk.v)(Gk.files);
        if ("string" === typeof Mk) return jk.errors = [{
          file: null,
          line: 0,
          message: Mk
        }], {
          stored: Jk,
          info: jk
        };
        const nk = await (0, xk.loadPageShaderPackCompiler)();
        if (!nk) throw new Error("The shader pack compiler couldn't load");
        const ek = await (0, Zk.i)(nk, Mk);
        if (!ek) throw new Error("No WebGPU device could validate the shader pack");
        if (jk.errors = [...ek.errors], ek.ok) {
          const kk = nk.JN(Mk, (0, dk.shaderPackTextures)());
          jk.features = (0, hk.s)(kk), jk.runsInMode = (0, ck.o)(kk.variants, mk), jk.programsInMode = ck.c.filter((Gk => (0, ck.o)(kk.variants.filter((kk => kk.key.program === Gk)), mk)))
        }
        return {
          stored: {
            ...Jk,
            validation: ek
          },
          info: jk
        }
      }(kk, mk), [Mk] = jk.errors;
      if (Mk) {
        const kk = null === Mk.file ? "" : `${Mk.file}:${Mk.line}: `,
          mk = jk.errors.length > 1 ? ` (${jk.errors.length-1} more)` : "";
        return {
          info: jk,
          problem: `The shader pack doesn't compile: ${kk}${Mk.message}${mk}`
        }
      }
      return jk.runsInMode ? ((0, Jk.setHarnessUrlShaderPack)(Gk, mk), {
        info: jk,
        problem: null
      }) : {
        info: jk,
        problem: `The shader pack runs nothing in ${mk} mode`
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
  },
  7872: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => hk,
      E: () => Rk,
      H: () => ck,
      K: () => Hk,
      O: () => xk,
      Q: () => Qk,
      S: () => Mk,
      T: () => Zk,
      X: () => Ck,
      Y: () => jk,
      _: () => dk,
      e: () => Xk,
      f: () => gk,
      h: () => Uk,
      l: () => nk,
      o: () => qk,
      r: () => ek,
      s: () => Pk,
      w: () => Jk
    });
    const Qk = ["forest", "desert", "water", "night", "cave"];
    const hk = {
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
      ck = ["popular", "updated", "newest"],
      xk = 3,
      Hk = 32,
      Jk = 300;

    function dk(kk, mk) {
      return kk.slice(0, mk).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Zk = 64,
      jk = 512,
      Mk = 18e5;

    function nk(kk) {
      const mk = kk,
        Gk = null === mk || void 0 === mk ? void 0 : mk.files;
      return "number" === typeof(null === mk || void 0 === mk ? void 0 : mk.apiVersion) && "string" === typeof mk.name && (null === mk.author || "string" === typeof mk.author) && (void 0 === mk.keepCircleShadows || "boolean" === typeof mk.keepCircleShadows) && "object" === typeof Gk && null !== Gk && Object.values(Gk).every((kk => "string" === typeof kk))
    }

    function ek(kk, mk) {
      return {
        apiVersion: mk.apiVersion,
        name: kk.name,
        author: kk.ownerName,
        description: kk.description || null,
        keepCircleShadows: !0 === mk.keepCircleShadows
      }
    }
    const Xk = "Bloxdhub",
      Uk = "https://bloxdhub.com/shaders";

    function gk(kk) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
    }
    const lk = "Screenshot generation failed.",
      pk = "Its screenshots couldn't be generated:";

    function qk(kk) {
      var mk;
      return kk === lk || null !== (mk = null === kk || void 0 === kk ? void 0 : kk.startsWith(pk)) && void 0 !== mk && mk
    }

    function Ck(kk, mk) {
      return `shaderPacks/${kk}/${mk}.json`
    }

    function Rk(kk, mk, Gk, Qk) {
      return null === mk.renderId ? Pk(kk, mk.baselineVersion, Gk, Qk) : `${kk}/${function(kk,mk,Gk,Qk){return`shaderPacks/${kk}/${mk}/${Gk}-${Qk}.webp`}(mk.packId,mk.renderId,Gk,Qk)}`
    }

    function Pk(kk, mk, Gk, Qk) {
      return `${kk}/${function(kk,mk,Gk){return`shaderPacks/baseline/${kk}/${mk}-${Gk}.webp`}(mk,Gk,Qk)}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);