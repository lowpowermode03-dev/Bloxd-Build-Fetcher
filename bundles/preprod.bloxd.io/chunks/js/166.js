export const id = 166;
export const ids = [166, 167, 206];
export const modules = {
  8612: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh.g,
      i: () => Vh,
      k: () => xh.n
    });
    var xh = Bh(8616);
    const Vh = [!1, !0].flatMap((hh => ["terrain", "liquid", "model", "sky"].map((bh => ({
      strict: hh,
      program: bh
    })))))
  },
  42699: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      ShaderPackPage: () => Th,
      harnessShaderPackMode: () => Xh,
      setHarnessUrlShaderPack: () => fh,
      shaderPackPage: () => th
    });
    var xh = Bh(87),
      Vh = (Bh(6290), Bh(6306)),
      kh = Bh(6292),
      Oh = (Bh(8612), Bh(6288)),
      vh = Bh(1052),
      Zh = Bh(10922),
      Rh = Bh(6275),
      nh = Bh(6304);
    Bh(10894);
    const oh = {
        status: "active",
        pack: {
          name: "Low Preset",
          builtIn: "low",
          preset: "low",
          fromTestArm: !0
        }
      },
      Wh = {
        status: "none"
      };
    class Th {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
      }
      preload() {
        if (null === this.stored) {
          if ((0, Oh.k)(xh.featureFlags.settings.canUseShaderPacks) && !(0, nh.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), Hh().then((hh => {
            hh && (0, vh.j)(null)
          })), this.stored;
          this.prefetchHint() && !(0, vh.g)() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, Oh.i)(xh.featureFlags.settings.canUseShaderPacks)
      }
      async loadActivePreset() {
        const hh = await this.load();
        return "active" === hh.status ? hh.pack : null
      }
      loadAhead() {
        return this.loadOnce()
      }
      load() {
        return !this.taken && (0, kh.c)() && (this.stored = null, this.pagePack = null, this.resolved = null), this.taken = !0, this.loadOnce().then((hh => "active" === hh.status && (0, Rh.shaderPackPresetTestDroppedHere)(hh.pack) ? Wh : hh))
      }
      hasNone() {
        var hh;
        return "none" === (null === (hh = this.resolved) || void 0 === hh ? void 0 : hh.status)
      }
      presetLabel(hh) {
        var bh, Bh;
        return hh && "active" === (null === (bh = this.resolved) || void 0 === bh ? void 0 : bh.status) ? null !== (Bh = this.resolved.pack.preset) && void 0 !== Bh ? Bh : "custom" : "none"
      }
      block(hh) {
        this.resolved = {
          status: "blocked",
          messageKey: hh,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      loadOnce() {
        if (null === this.pagePack) {
          const hh = this.read().catch((hh => (console.error("Failed to load the shader pack", hh), Wh))).then((bh => (this.pagePack === hh && (this.resolved = bh), bh)));
          this.pagePack = hh
        }
        return this.pagePack
      }
      compiler() {
        return this.compiling ??= Promise.all([Bh.e(106), Bh.e(202), Bh.e(203), Bh.e(209)]).then((() => Bh(55163))).then((hh => (hh.prefetchCompiler(), hh))), this.compiling
      }
      async readStored() {
        const hh = await Hh();
        if (!hh) return hh;
        const bh = null !== (0, Vh.o)(hh);
        void 0 === hh.preset || bh || Bh.e(341).then((() => Bh(44324))).catch((() => {}));
        return (bh ? Bh.e(210).then((() => Bh(10913))).then((hh => {
          let {
            reconcileStoredShaderPackHint: bh
          } = hh;
          return () => bh(null)
        })) : this.compiler().then((hh => hh.reconcileHint))).then((async hh => (await this.pagePack, hh()))).catch((hh => {
          console.error("Failed to correct the shader pack hint", hh)
        })), hh
      }
      async read() {
        const hh = await this.preload();
        if (!hh) return (0, nh.shaderPackPresetV2LowHere)() ? oh : null !== null ? null : Wh;
        const bh = (0, Vh.o)(hh);
        if (null === bh) return (await this.compiler()).compilePagePack(hh);
        if (!await (0, Vh.q)(hh)) return Wh;
        const {
          name: Bh
        } = hh.manifest;
        return {
          status: "active",
          pack: {
            name: Bh,
            builtIn: bh,
            ...hh.preset && {
              preset: hh.preset,
              presetCopy: hh
            }
          }
        }
      }
    }
    async function Hh() {
      if (!(0, Oh.n)(xh.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const hh = await (0, Zh.e)(!0);
        return hh || (0, vh.j)("none"), await (0, nh.startShaderPackPresetV2)(hh), hh
      } catch (hh) {
        return console.error("Failed to read the stored shader pack", hh), (0, vh.j)(null), null
      }
    }
    const th = new Th;

    function fh(hh, bh) {}

    function Xh() {
      return null
    }
  },
  10922: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh,
      e: () => kh
    });
    var xh = Bh(34);
    const Vh = "shaderPack";
    async function kh() {
      var hh;
      let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (hh = await xh.c.getItem(Vh, bh)) && void 0 !== hh ? hh : null
    }
  },
  10894: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      shaderPackTextures: () => vh
    });
    var xh = Bh(8616);
    let Vh = null,
      kh = null;

    function Oh() {
      return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: bh,
          textureNameToIndex: Bh,
          textureAnimationData: kh
        } = hh;
        return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
      })), kh
    }

    function vh() {
      if (null === Vh) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Vh
    }
  },
  8616: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      d: () => Oh,
      g: () => xh,
      h: () => th,
      k: () => oh,
      n: () => Vh,
      o: () => kh,
      s: () => Rh,
      t: () => nh,
      x: () => Wh
    });
    const xh = 5;

    function Vh(hh) {
      return hh === xh
    }

    function kh(hh) {
      return [...hh.features]
    }
    const Oh = 262144,
      vh = 256,
      Zh = 256;

    function Rh(hh) {
      if ("object" !== typeof hh || null === hh || Array.isArray(hh)) return "The pack has no files.";
      const bh = [];
      for (const [Bh, xh] of Object.entries(hh)) {
        if ("string" !== typeof xh) return `${Bh} isn't text.`;
        bh.push({
          path: Bh,
          source: xh
        })
      }
      return bh.sort(((hh, bh) => oh(hh.path, bh.path))),
        function(hh) {
          if (0 === hh.length) return "The pack has no .wgsl files.";
          if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
          const bh = new Set;
          for (const {
              path: Bh
            }
            of hh) {
            const hh = Th(Bh);
            if (null !== hh) return hh;
            if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
            bh.add(Bh)
          }
          return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
        }(bh) ?? bh
    }

    function nh(hh) {
      const bh = {};
      for (const Bh of hh) bh[Bh.path] = Bh.source;
      return bh
    }

    function oh(hh, bh) {
      return hh < bh ? -1 : hh > bh ? 1 : 0
    }

    function Wh(hh) {
      const bh = new TextEncoder;
      let Bh = 0;
      for (const {
          source: xh
        }
        of hh) Bh += bh.encode(xh).byteLength;
      return Bh
    }

    function Th(hh) {
      if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
      if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
      if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
      return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
    }
    const Hh = /^(.*)\[rot\[([1-4])$/;

    function th(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const xh = new Map;
      bh.forEach(((hh, bh) => {
        let {
          numAnimStates: Bh,
          animStartIdx: Vh
        } = hh;
        for (let kh = 1; kh < Bh; kh++) xh.set(Vh + kh - 1, bh)
      }));
      const Vh = Object.entries(hh),
        kh = new Map;
      for (const [th, fh] of Vh) {
        const hh = Hh.exec(th);
        "1" === hh?.[2] && kh.set(hh[1], fh + 1)
      }
      const Oh = hh => {
          const bh = Hh.exec(hh);
          return bh && kh.has(bh[1]) ? {
            root: bh[1],
            rotation: Number(bh[2]) - 1
          } : null
        },
        vh = new Set(Vh.map((hh => {
          let [bh] = hh;
          return Oh(bh)?.root ?? bh
        }))),
        Zh = (hh, Bh) => {
          const xh = hh.replace(/_?0$/, "");
          return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
        },
        Rh = new Map;
      for (const [Hh, th] of Vh) Rh.set(th, Zh(Oh(Hh)?.root ?? Hh, th));
      const nh = Vh.reduce(((hh, bh) => {
          let [, Bh] = bh;
          return Math.max(hh, Bh + 1)
        }), 0),
        oh = Array.from({
          length: nh
        }, ((hh, bh) => ({
          id: bh + 1,
          rotation: 0
        }))),
        Wh = new Map,
        Th = new Map;
      for (const [Hh, th] of Vh) {
        const hh = Oh(Hh),
          bh = xh.get(th);
        if (void 0 !== bh) {
          const Bh = Rh.get(bh);
          Th.set(Hh, {
            name: Hh,
            texture: Bh,
            kind: "frame"
          }), hh && !Th.has(hh.root) && Th.set(hh.root, {
            name: hh.root,
            texture: Bh,
            kind: "frame"
          });
          continue
        }
        const Bh = Rh.get(th),
          Vh = hh?.root ?? Hh;
        if (Bh !== Vh && Th.set(Vh, {
            name: Vh,
            texture: Bh,
            kind: "frame"
          }), hh) {
          const bh = kh.get(hh.root);
          oh[th] = {
            id: bh,
            rotation: hh.rotation
          }, Wh.set(Bh, bh), Th.set(Hh, {
            name: Hh,
            texture: Bh,
            kind: "rotation"
          })
        } else Wh.set(Bh, th + 1)
      }
      for (const Hh of Wh.keys()) Th.delete(Hh);
      for (const [Hh, th] of Bh) {
        const hh = Wh.get(th);
        void 0 === hh || Wh.has(Hh) || (Wh.set(Hh, hh), Th.delete(Hh))
      }
      return {
        named: [...Wh].sort(((hh, bh) => {
          let [Bh] = hh, [xh] = bh;
          return Bh < xh ? -1 : Bh > xh ? 1 : 0
        })).map((hh => {
          let [bh, Bh] = hh;
          return {
            name: bh,
            id: Bh
          }
        })),
        aliases: [...Th.values()],
        layers: oh
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);