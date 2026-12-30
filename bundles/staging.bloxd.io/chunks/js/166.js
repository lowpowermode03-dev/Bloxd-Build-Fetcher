export const id = 166;
export const ids = [166, 167, 206];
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
  42738: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      ShaderPackPage: () => mw,
      harnessShaderPackMode: () => Mw,
      setHarnessUrlShaderPack: () => tw,
      shaderPackPage: () => Yw
    });
    var sw = xw(106),
      Kw = (xw(6402), xw(6421)),
      ow = xw(6407),
      vw = (xw(8742), xw(6396)),
      Ow = xw(1133),
      Ww = xw(11024),
      Sw = xw(6384),
      Cw = xw(6419);
    xw(11e3);
    const Hw = {
        status: "active",
        pack: {
          name: "Low Preset",
          builtIn: "low",
          preset: "low",
          fromTestArm: !0
        }
      },
      bw = {
        status: "none"
      };
    class mw {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
      }
      preload() {
        if (null === this.stored) {
          if ((0, vw.g)(sw.featureFlags.settings.canUseShaderPacks) && !(0, Cw.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), Dw().then((ww => {
            ww && (0, Ow.i)(null)
          })), this.stored;
          this.prefetchHint() && !(0, Ow.g)() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, vw.e)(sw.featureFlags.settings.canUseShaderPacks)
      }
      async loadActivePreset() {
        const ww = await this.load();
        return "active" === ww.status ? ww.pack : null
      }
      loadAhead() {
        return this.loadOnce()
      }
      load() {
        return !this.taken && (0, ow.b)() && (this.stored = null, this.pagePack = null, this.resolved = null), this.taken = !0, this.loadOnce().then((ww => "active" === ww.status && (0, Sw.shaderPackPresetTestDroppedHere)(ww.pack) ? bw : ww))
      }
      hasNone() {
        var ww;
        return "none" === (null === (ww = this.resolved) || void 0 === ww ? void 0 : ww.status)
      }
      presetLabel(ww) {
        var dw, xw;
        return ww && "active" === (null === (dw = this.resolved) || void 0 === dw ? void 0 : dw.status) ? null !== (xw = this.resolved.pack.preset) && void 0 !== xw ? xw : "custom" : "none"
      }
      block(ww) {
        this.resolved = {
          status: "blocked",
          messageKey: ww,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      loadOnce() {
        if (null === this.pagePack) {
          const ww = this.read().catch((ww => (console.error("Failed to load the shader pack", ww), bw))).then((dw => (this.pagePack === ww && (this.resolved = dw), dw)));
          this.pagePack = ww
        }
        return this.pagePack
      }
      compiler() {
        return this.compiling ??= Promise.all([xw.e(106), xw.e(202), xw.e(203), xw.e(209)]).then((() => xw(55063))).then((ww => (ww.prefetchCompiler(), ww))), this.compiling
      }
      async readStored() {
        const ww = await Dw();
        if (!ww) return ww;
        const dw = null !== (0, Kw.l)(ww);
        void 0 === ww.preset || dw || xw.e(341).then((() => xw(44376))).catch((() => {}));
        return (dw ? xw.e(210).then((() => xw(11021))).then((ww => {
          let {
            reconcileStoredShaderPackHint: dw
          } = ww;
          return () => dw(null)
        })) : this.compiler().then((ww => ww.reconcileHint))).then((async ww => (await this.pagePack, ww()))).catch((ww => {
          console.error("Failed to correct the shader pack hint", ww)
        })), ww
      }
      async read() {
        const ww = await this.preload();
        if (!ww) return (0, Cw.shaderPackPresetV2LowHere)() ? Hw : null !== null ? null : bw;
        const dw = (0, Kw.l)(ww);
        if (null === dw) return (await this.compiler()).compilePagePack(ww);
        if (!await (0, Kw.p)(ww)) return bw;
        const {
          name: xw
        } = ww.manifest;
        return {
          status: "active",
          pack: {
            name: xw,
            builtIn: dw,
            ...ww.preset && {
              preset: ww.preset,
              presetCopy: ww
            }
          }
        }
      }
    }
    async function Dw() {
      if (!(0, vw.j)(sw.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const ww = await (0, Ww.e)(!0);
        return ww || (0, Ow.i)("none"), await (0, Cw.startShaderPackPresetV2)(ww), ww
      } catch (ww) {
        return console.error("Failed to read the stored shader pack", ww), (0, Ow.i)(null), null
      }
    }
    const Yw = new mw;

    function tw(ww, dw) {}

    function Mw() {
      return null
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