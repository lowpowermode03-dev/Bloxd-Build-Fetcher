export const id = 201;
export const ids = [201];
export const modules = {
  55079: (ww, dw, xw) => {
    xw.d(dw, {
      startHarnessShaderPack: () => Hw
    });
    var sw = xw(10936),
      Kw = xw(8748),
      ow = xw(6436),
      vw = xw(10986),
      Ow = xw(8742),
      Ww = xw(42738),
      Sw = xw(11e3),
      Cw = xw(11009);
    async function Hw(ww, dw) {
      const {
        stored: xw,
        info: Hw
      } = await async function(ww, dw) {
        const xw = await async function(ww) {
          const dw = await fetch(ww);
          if (!dw.ok) throw new Error(`Couldn't fetch the shader pack at ${ww}: HTTP ${dw.status}`);
          const xw = await dw.json();
          if (!(0, sw.i)(xw)) throw new Error(`The shader pack at ${ww} isn't a shader pack listing source`);
          return xw
        }(ww);
        if (!(0, Ow.l)(xw.apiVersion)) throw new Error(`The pack is for shader pack API version ${xw.apiVersion}; this build runs version ${Ow.e}`);
        const Ww = {
            manifest: {
              apiVersion: xw.apiVersion,
              name: xw.name,
              author: xw.author,
              description: null,
              keepCircleShadows: !0 === xw.keepCircleShadows
            },
            files: xw.files,
            validation: null
          },
          Hw = {
            url: ww,
            name: xw.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          bw = (0, Kw.u)(xw.files);
        if ("string" === typeof bw) return Hw.errors = [{
          file: null,
          line: 0,
          message: bw
        }], {
          stored: Ww,
          info: Hw
        };
        const mw = await (0, vw.loadPageShaderPackCompiler)();
        if (!mw) throw new Error("The shader pack compiler couldn't load");
        const Dw = await (0, Cw.j)(mw, bw);
        if (!Dw) throw new Error("No WebGPU device could validate the shader pack");
        if (Hw.errors = [...Dw.errors], Dw.ok) {
          const ww = mw.mG(bw, (0, Sw.shaderPackTextures)());
          Hw.features = (0, Kw.s)(ww), Hw.runsInMode = (0, ow.m)(ww.variants, dw), Hw.programsInMode = ow.d.filter((xw => (0, ow.m)(ww.variants.filter((ww => ww.key.program === xw)), dw)))
        }
        return {
          stored: {
            ...Ww,
            validation: Dw
          },
          info: Hw
        }
      }(ww, dw), [bw] = Hw.errors;
      if (bw) {
        const ww = null === bw.file ? "" : `${bw.file}:${bw.line}: `,
          dw = Hw.errors.length > 1 ? ` (${Hw.errors.length-1} more)` : "";
        return {
          info: Hw,
          problem: `The shader pack doesn't compile: ${ww}${bw.message}${dw}`
        }
      }
      return Hw.runsInMode ? ((0, Ww.setHarnessUrlShaderPack)(xw, dw), {
        info: Hw,
        problem: null
      }) : {
        info: Hw,
        problem: `The shader pack runs nothing in ${dw} mode`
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
  },
  10936: (ww, dw, xw) => {
    xw.d(dw, {
      D: () => Ow,
      F: () => vw,
      G: () => sw,
      I: () => bw,
      M: () => Cw,
      P: () => Nw,
      T: () => Hw,
      W: () => Sw,
      d: () => Yw,
      e: () => Mw,
      h: () => tw,
      i: () => mw,
      j: () => Iw,
      l: () => Dw,
      o: () => yw,
      s: () => Ww,
      v: () => Kw,
      y: () => Pw,
      z: () => ow
    });
    const sw = ["forest", "desert", "water", "night", "cave"];
    const Kw = {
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
      ow = ["popular", "updated", "newest"],
      vw = 3,
      Ow = 32,
      Ww = 300;

    function Sw(ww, dw) {
      return ww.slice(0, dw).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Cw = 64,
      Hw = 512,
      bw = 18e5;

    function mw(ww) {
      const dw = ww,
        xw = null === dw || void 0 === dw ? void 0 : dw.files;
      return "number" === typeof(null === dw || void 0 === dw ? void 0 : dw.apiVersion) && "string" === typeof dw.name && (null === dw.author || "string" === typeof dw.author) && (void 0 === dw.keepCircleShadows || "boolean" === typeof dw.keepCircleShadows) && "object" === typeof xw && null !== xw && Object.values(xw).every((ww => "string" === typeof ww))
    }

    function Dw(ww, dw) {
      return {
        apiVersion: dw.apiVersion,
        name: ww.name,
        author: ww.ownerName,
        description: ww.description || null,
        keepCircleShadows: !0 === dw.keepCircleShadows
      }
    }
    const Yw = "Bloxdhub",
      tw = "https://bloxdhub.com/shaders";

    function Mw(ww) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ww)}`
    }
    const nw = "Screenshot generation failed.",
      Vw = "Its screenshots couldn't be generated:";

    function Iw(ww) {
      var dw;
      return ww === nw || null !== (dw = null === ww || void 0 === ww ? void 0 : ww.startsWith(Vw)) && void 0 !== dw && dw
    }

    function Nw(ww, dw) {
      return `shaderPacks/${ww}/${dw}.json`
    }

    function Pw(ww, dw, xw, sw) {
      return null === dw.renderId ? yw(ww, dw.baselineVersion, xw, sw) : `${ww}/${function(ww,dw,xw,sw){return`shaderPacks/${ww}/${dw}/${xw}-${sw}.webp`}(dw.packId,dw.renderId,xw,sw)}`
    }

    function yw(ww, dw, xw, sw) {
      return `${ww}/${function(ww,dw,xw){return`shaderPacks/baseline/${ww}/${dw}-${xw}.webp`}(dw,xw,sw)}`
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);