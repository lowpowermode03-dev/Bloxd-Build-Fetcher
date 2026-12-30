export const id = 165;
export const ids = [165, 167, 206, 207, 210];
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
  11021: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      forgetOwnShaderPack: () => Nw,
      forgetShaderPackActiveHint: () => jw,
      isOtherApiVersion: () => Uw,
      isShaderPackActive: () => pw,
      loadOwnShaderPack: () => Iw,
      pageShaderPackValidationVersion: () => iw,
      reconcileStoredShaderPackHint: () => Aw,
      removeShaderPack: () => fw,
      removeShaderPackIf: () => Jw,
      replaceShaderPack: () => Pw,
      restoreOwnShaderPack: () => Vw,
      saveShaderPack: () => Mw,
      shaderPackNeedsCheck: () => aw,
      storedPackOutcome: () => Tw,
      storedShaderPackFiles: () => Dw,
      switchShaderPack: () => nw,
      toStoredShaderPack: () => mw
    });
    var sw = xw(8748),
      Kw = xw(8742),
      ow = xw(30),
      vw = xw(6421),
      Ow = xw(1133),
      Ww = xw(6384),
      Sw = xw(11024),
      Cw = xw(11e3);
    const Hw = "shaderPackOwn";
    let bw = null;

    function mw(ww, dw, xw) {
      return {
        manifest: ww.manifest,
        files: (0, sw.w)(ww.files),
        validation: dw,
        ...xw && {
          listing: xw
        }
      }
    }

    function Dw(ww) {
      return Object.keys(ww.files).map((dw => ({
        path: dw,
        source: ww.files[dw]
      })))
    }
    let Yw = Promise.resolve();

    function tw(ww) {
      const dw = Yw.then(ww);
      return Yw = dw.catch((() => {})), dw
    }

    function Mw(ww, dw) {
      return tw((async () => {
        const xw = await yw(ww, dw);
        return xw && void 0 === ww.preset && await ow.h.removeItem(Hw), xw
      }))
    }

    function nw(ww, dw) {
      return tw((async () => {
        const xw = await (0, Sw.e)(!0);
        return !(null !== xw && void 0 === xw.preset && !await ow.h.setItem(Hw, xw)) && (null === ww ? (await Ew(), !0) : yw(ww, dw))
      }))
    }

    function Vw(ww) {
      return tw((async () => {
        var dw;
        const xw = null !== (dw = await ow.h.getItem(Hw)) && void 0 !== dw ? dw : null;
        return null !== xw && await yw(xw, ww) ? (await ow.h.removeItem(Hw), xw) : null
      }))
    }
    async function Iw() {
      var ww;
      return null !== (ww = await ow.h.getItem(Hw)) && void 0 !== ww ? ww : null
    }

    function Nw() {
      return tw((async () => {
        await ow.h.removeItem(Hw)
      }))
    }

    function Pw(ww, dw, xw) {
      return tw((async () => JSON.stringify(await (0, Sw.e)()) === JSON.stringify(ww) && (null === dw ? (await Ew(), !0) : yw(dw, xw))))
    }
    async function yw(ww, dw) {
      const xw = await ow.h.setItem(Sw.c, ww);
      return xw && hw(ww, dw), xw
    }
    async function Ew() {
      await ow.h.removeItem(Sw.c), (0, Ow.i)(null)
    }

    function fw() {
      return tw(Ew)
    }

    function Jw(ww) {
      return tw((async () => {
        const dw = await (0, Sw.e)(!0);
        return !(null === dw || !ww(dw)) && (await Ew(), !0)
      }))
    }

    function pw(ww, dw) {
      return "active" === Tw(ww, dw).kind
    }

    function Tw(ww, dw) {
      var xw;
      if (null === ww) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, vw.k)(ww)) return {
        kind: "active"
      };
      if (Uw(ww)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (xw = ww.validation) || void 0 === xw ? void 0 : xw.ok) && (ww.validation.failedInGame || !ww.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === dw) return {
        kind: "none",
        reason: "noCompiler"
      };
      const sw = aw(ww, dw);
      return !sw && ww.validation.ok ? {
        kind: "active"
      } : void 0 !== ww.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: sw ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Uw(ww) {
      return !(0, Kw.l)(ww.manifest.apiVersion)
    }

    function iw(ww) {
      return bw ??= ww.Mq((0, Cw.shaderPackTextures)()), bw
    }

    function aw(ww, dw) {
      var xw;
      return (null === (xw = ww.validation) || void 0 === xw ? void 0 : xw.headerVersion) !== iw(dw)
    }

    function Aw(ww) {
      return tw((async () => {
        const dw = await (0, Sw.e)(!0);
        (null !== ww || null !== dw && null !== (0, vw.l)(dw)) && hw(dw, ww)
      }))
    }

    function jw() {
      return tw((async () => {
        (0, Ow.i)(null)
      }))
    }

    function hw(ww, dw) {
      null !== ww && pw(ww, dw) && !(0, Ww.shaderPackPresetTestStopsForcing)(ww) ? (0, Ow.i)(null !== (0, vw.l)(ww) ? "builtIn" : "active") : (0, Ow.i)(null)
    }
  },
  11024: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      e: () => ow
    });
    var sw = xw(30);
    const Kw = "shaderPack";
    async function ow() {
      var ww;
      let dw = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (ww = await sw.h.getItem(Kw, dw)) && void 0 !== ww ? ww : null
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