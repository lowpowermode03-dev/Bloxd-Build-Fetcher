export const id = 201;
export const ids = [201];
export const modules = {
  55182: (hh, bh, Bh) => {
    Bh.d(bh, {
      startHarnessShaderPack: () => oh
    });
    var xh = Bh(10820),
      Vh = Bh(8616),
      kh = Bh(6322),
      Oh = Bh(10883),
      vh = Bh(8612),
      Zh = Bh(42699),
      Rh = Bh(10894),
      nh = Bh(10905);
    async function oh(hh, bh) {
      const {
        stored: Bh,
        info: oh
      } = await async function(hh, bh) {
        const Bh = await async function(hh) {
          const bh = await fetch(hh);
          if (!bh.ok) throw new Error(`Couldn't fetch the shader pack at ${hh}: HTTP ${bh.status}`);
          const Bh = await bh.json();
          if (!(0, xh.g)(Bh)) throw new Error(`The shader pack at ${hh} isn't a shader pack listing source`);
          return Bh
        }(hh);
        if (!(0, vh.k)(Bh.apiVersion)) throw new Error(`The pack is for shader pack API version ${Bh.apiVersion}; this build runs version ${vh.e}`);
        const Zh = {
            manifest: {
              apiVersion: Bh.apiVersion,
              name: Bh.name,
              author: Bh.author,
              description: null,
              keepCircleShadows: !0 === Bh.keepCircleShadows
            },
            files: Bh.files,
            validation: null
          },
          oh = {
            url: hh,
            name: Bh.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          Wh = (0, Vh.s)(Bh.files);
        if ("string" === typeof Wh) return oh.errors = [{
          file: null,
          line: 0,
          message: Wh
        }], {
          stored: Zh,
          info: oh
        };
        const Th = await (0, Oh.loadPageShaderPackCompiler)();
        if (!Th) throw new Error("The shader pack compiler couldn't load");
        const Hh = await (0, nh.i)(Th, Wh);
        if (!Hh) throw new Error("No WebGPU device could validate the shader pack");
        if (oh.errors = [...Hh.errors], Hh.ok) {
          const hh = Th.rG(Wh, (0, Rh.shaderPackTextures)());
          oh.features = (0, Vh.o)(hh), oh.runsInMode = (0, kh.p)(hh.variants, bh), oh.programsInMode = kh.d.filter((Bh => (0, kh.p)(hh.variants.filter((hh => hh.key.program === Bh)), bh)))
        }
        return {
          stored: {
            ...Zh,
            validation: Hh
          },
          info: oh
        }
      }(hh, bh), [Wh] = oh.errors;
      if (Wh) {
        const hh = null === Wh.file ? "" : `${Wh.file}:${Wh.line}: `,
          bh = oh.errors.length > 1 ? ` (${oh.errors.length-1} more)` : "";
        return {
          info: oh,
          problem: `The shader pack doesn't compile: ${hh}${Wh.message}${bh}`
        }
      }
      return oh.runsInMode ? ((0, Zh.setHarnessUrlShaderPack)(Bh, bh), {
        info: oh,
        problem: null
      }) : {
        info: oh,
        problem: `The shader pack runs nothing in ${bh} mode`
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
  },
  10820: (hh, bh, Bh) => {
    Bh.d(bh, {
      C: () => Wh,
      F: () => nh,
      G: () => lh,
      I: () => oh,
      L: () => Rh,
      d: () => th,
      e: () => Xh,
      f: () => fh,
      g: () => Th,
      j: () => wh,
      l: () => Hh,
      m: () => ih,
      n: () => Zh,
      o: () => Vh,
      r: () => Ch,
      t: () => kh,
      v: () => vh,
      x: () => Oh,
      z: () => xh
    });
    const xh = ["forest", "desert", "water", "night", "cave"];
    const Vh = {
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
      kh = ["popular", "updated", "newest"],
      Oh = 3,
      vh = 32,
      Zh = 300;

    function Rh(hh, bh) {
      return hh.slice(0, bh).replace(/[\uD800-\uDBFF]$/, "")
    }
    const nh = 64,
      oh = 512,
      Wh = 18e5;

    function Th(hh) {
      const bh = hh,
        Bh = null === bh || void 0 === bh ? void 0 : bh.files;
      return "number" === typeof(null === bh || void 0 === bh ? void 0 : bh.apiVersion) && "string" === typeof bh.name && (null === bh.author || "string" === typeof bh.author) && (void 0 === bh.keepCircleShadows || "boolean" === typeof bh.keepCircleShadows) && "object" === typeof Bh && null !== Bh && Object.values(Bh).every((hh => "string" === typeof hh))
    }

    function Hh(hh, bh) {
      return {
        apiVersion: bh.apiVersion,
        name: hh.name,
        author: hh.ownerName,
        description: hh.description || null,
        keepCircleShadows: !0 === bh.keepCircleShadows
      }
    }
    const th = "Bloxdhub",
      fh = "https://bloxdhub.com/shaders";

    function Xh(hh) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(hh)}`
    }
    const Kh = "Screenshot generation failed.",
      mh = "Its screenshots couldn't be generated:";

    function wh(hh) {
      var bh;
      return hh === Kh || null !== (bh = null === hh || void 0 === hh ? void 0 : hh.startsWith(mh)) && void 0 !== bh && bh
    }

    function lh(hh, bh) {
      return `shaderPacks/${hh}/${bh}.json`
    }

    function Ch(hh, bh, Bh, xh) {
      return null === bh.renderId ? ih(hh, bh.baselineVersion, Bh, xh) : `${hh}/${function(hh,bh,Bh,xh){return`shaderPacks/${hh}/${bh}/${Bh}-${xh}.webp`}(bh.packId,bh.renderId,Bh,xh)}`
    }

    function ih(hh, bh, Bh, xh) {
      return `${hh}/${function(hh,bh,Bh){return`shaderPacks/baseline/${hh}/${bh}-${Bh}.webp`}(bh,Bh,xh)}`
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);