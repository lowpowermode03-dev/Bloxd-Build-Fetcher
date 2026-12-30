export const id = 164;
export const ids = [164, 167, 206];
export const modules = {
  8742: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw.h,
      i: () => Kw,
      l: () => sw.o
    });
    var sw = xw(8748);
    const Kw = [!1, !0].flatMap((ww => ["terrain", "liquid", "model", "sky"].map((dw => ({
      strict: ww,
      program: dw
    })))))
  },
  44380: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => mw,
      installListedShaderPack: () => bw
    });
    var sw = xw(10936),
      Kw = xw(8748),
      ow = xw(1584),
      vw = xw(10986),
      Ow = xw(8742),
      Ww = xw(6407),
      Sw = xw(6419),
      Cw = xw(11021),
      Hw = xw(11009);
    async function bw(ww) {
      const dw = await (0, vw.loadPageShaderPackCompiler)();
      if (null === dw) return {
        kind: "failed",
        reason: "compiler"
      };
      const xw = await mw(ww, dw);
      return "failed" === xw.kind ? xw : await (0, Cw.saveShaderPack)(xw.stored, dw) ? ((0, Ww.c)(), (0, Sw.noteShaderPackPresetV2Changed)(), xw) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function mw(ww, dw) {
      const xw = await async function(ww) {
        let {
          packId: dw,
          sourceHash: xw
        } = ww;
        try {
          const ww = await fetch(`${ow.clientSideServerUrls.s3Url}/${(0,sw.P)(dw,xw)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ww.ok) return console.error(`Failed to download shader pack ${dw} (${ww.status})`), null;
          const Kw = await ww.json();
          return "object" !== typeof Kw || null === Kw ? (console.error(`Shader pack ${dw}'s source isn't an object`), null) : Kw
        } catch (Kw) {
          return console.error(`Failed to download shader pack ${dw}`, Kw), null
        }
      }(ww);
      if (null === xw) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: vw,
        keepCircleShadows: Ww
      } = xw;
      if (!(0, Ow.l)(vw)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Sw = (0, Kw.u)(xw.files);
      if ("string" === typeof Sw) return console.error(`A listed shader pack breaks the pack rules: ${Sw}`), {
        kind: "failed",
        reason: "invalid"
      };
      const bw = await (0, Hw.j)(dw, Sw);
      if (!1 === (null === bw || void 0 === bw ? void 0 : bw.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const mw = {
        manifest: (0, sw.l)(ww, {
          apiVersion: vw,
          keepCircleShadows: Ww
        }),
        files: Sw
      };
      return {
        kind: "loaded",
        stored: (0, Cw.toStoredShaderPack)(mw, bw, {
          packId: ww.packId,
          sourceHash: ww.sourceHash
        })
      }
    }
  },
  11e3: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      shaderPackTextures: () => Ow
    });
    var sw = xw(8748);
    let Kw = null,
      ow = null;

    function vw() {
      return ow ??= Promise.all([xw.e(102), xw.e(178)]).then((() => xw(44371))).then((ww => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: dw,
          textureNameToIndex: xw,
          textureAnimationData: ow
        } = ww;
        return Kw ??= (0, sw.l)(xw, ow, dw), Kw
      })), ow
    }

    function Ow() {
      if (null === Kw) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Kw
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
  8748: (ww, dw, xw) => {
    xw.d(dw, {
      A: () => bw,
      b: () => Ow,
      f: () => vw,
      h: () => sw,
      l: () => Yw,
      m: () => Hw,
      o: () => Kw,
      s: () => ow,
      u: () => Sw,
      w: () => Cw
    });
    const sw = 5;

    function Kw(ww) {
      return ww === sw
    }

    function ow(ww) {
      return [...ww.features]
    }
    const vw = 262144,
      Ow = 256,
      Ww = 256;

    function Sw(ww) {
      if ("object" !== typeof ww || null === ww || Array.isArray(ww)) return "The pack has no files.";
      const dw = [];
      for (const [xw, sw] of Object.entries(ww)) {
        if ("string" !== typeof sw) return `${xw} isn't text.`;
        dw.push({
          path: xw,
          source: sw
        })
      }
      return dw.sort(((ww, dw) => Hw(ww.path, dw.path))),
        function(ww) {
          if (0 === ww.length) return "The pack has no .wgsl files.";
          if (ww.length > Ow) return `The pack has more than ${Ow} .wgsl files.`;
          const dw = new Set;
          for (const {
              path: xw
            }
            of ww) {
            const ww = mw(xw);
            if (null !== ww) return ww;
            if (dw.has(xw)) return `The pack has two files at ${xw}.`;
            dw.add(xw)
          }
          return bw(ww) > vw ? `The pack's .wgsl files are over ${vw/1024} KB in total.` : null
        }(dw) ?? dw
    }

    function Cw(ww) {
      const dw = {};
      for (const xw of ww) dw[xw.path] = xw.source;
      return dw
    }

    function Hw(ww, dw) {
      return ww < dw ? -1 : ww > dw ? 1 : 0
    }

    function bw(ww) {
      const dw = new TextEncoder;
      let xw = 0;
      for (const {
          source: sw
        }
        of ww) xw += dw.encode(sw).byteLength;
      return xw
    }

    function mw(ww) {
      if (!ww.toLowerCase().endsWith(".wgsl")) return `${ww} isn't a .wgsl file.`;
      if (ww.length > Ww) return `A file path is over ${Ww} characters.`;
      if (ww.includes("\\") || /[\u0000-\u001f]/.test(ww)) return `${ww} isn't a valid file path.`;
      return ww.split("/").some((ww => "" === ww || "." === ww || ".." === ww)) ? `${ww} isn't a valid file path.` : null
    }
    const Dw = /^(.*)\[rot\[([1-4])$/;

    function Yw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const sw = new Map;
      dw.forEach(((ww, dw) => {
        let {
          numAnimStates: xw,
          animStartIdx: Kw
        } = ww;
        for (let ow = 1; ow < xw; ow++) sw.set(Kw + ow - 1, dw)
      }));
      const Kw = Object.entries(ww),
        ow = new Map;
      for (const [Yw, tw] of Kw) {
        const ww = Dw.exec(Yw);
        "1" === ww?.[2] && ow.set(ww[1], tw + 1)
      }
      const vw = ww => {
          const dw = Dw.exec(ww);
          return dw && ow.has(dw[1]) ? {
            root: dw[1],
            rotation: Number(dw[2]) - 1
          } : null
        },
        Ow = new Set(Kw.map((ww => {
          let [dw] = ww;
          return vw(dw)?.root ?? dw
        }))),
        Ww = (ww, xw) => {
          const sw = ww.replace(/_?0$/, "");
          return (dw[xw]?.numAnimStates ?? 0) > 1 && !Ow.has(sw) ? sw : ww
        },
        Sw = new Map;
      for (const [Dw, Yw] of Kw) Sw.set(Yw, Ww(vw(Dw)?.root ?? Dw, Yw));
      const Cw = Kw.reduce(((ww, dw) => {
          let [, xw] = dw;
          return Math.max(ww, xw + 1)
        }), 0),
        Hw = Array.from({
          length: Cw
        }, ((ww, dw) => ({
          id: dw + 1,
          rotation: 0
        }))),
        bw = new Map,
        mw = new Map;
      for (const [Dw, Yw] of Kw) {
        const ww = vw(Dw),
          dw = sw.get(Yw);
        if (void 0 !== dw) {
          const xw = Sw.get(dw);
          mw.set(Dw, {
            name: Dw,
            texture: xw,
            kind: "frame"
          }), ww && !mw.has(ww.root) && mw.set(ww.root, {
            name: ww.root,
            texture: xw,
            kind: "frame"
          });
          continue
        }
        const xw = Sw.get(Yw),
          Kw = ww?.root ?? Dw;
        if (xw !== Kw && mw.set(Kw, {
            name: Kw,
            texture: xw,
            kind: "frame"
          }), ww) {
          const dw = ow.get(ww.root);
          Hw[Yw] = {
            id: dw,
            rotation: ww.rotation
          }, bw.set(xw, dw), mw.set(Dw, {
            name: Dw,
            texture: xw,
            kind: "rotation"
          })
        } else bw.set(xw, Yw + 1)
      }
      for (const Dw of bw.keys()) mw.delete(Dw);
      for (const [Dw, Yw] of xw) {
        const ww = bw.get(Yw);
        void 0 === ww || bw.has(Dw) || (bw.set(Dw, ww), mw.delete(Dw))
      }
      return {
        named: [...bw].sort(((ww, dw) => {
          let [xw] = ww, [sw] = dw;
          return xw < sw ? -1 : xw > sw ? 1 : 0
        })).map((ww => {
          let [dw, xw] = ww;
          return {
            name: dw,
            id: xw
          }
        })),
        aliases: [...mw.values()],
        layers: Hw
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);