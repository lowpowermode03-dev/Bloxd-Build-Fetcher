export const id = 166;
export const ids = [166, 167, 204];
export const modules = {
  8330: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt.g,
      f: () => St,
      i: () => kt.l
    });
    var kt = Bt(8334);
    const St = [!1, !0].flatMap((tt => ["terrain", "liquid", "model", "sky"].map((rt => ({
      strict: tt,
      program: rt
    })))))
  },
  42281: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      ShaderPackPage: () => Ut,
      harnessShaderPackMode: () => ft,
      setHarnessUrlShaderPack: () => Wt,
      shaderPackPage: () => it
    });
    var kt = Bt(112),
      St = (Bt(6008), Bt(6035)),
      Nt = Bt(6014),
      gt = (Bt(8330), Bt(6002)),
      Lt = Bt(1073),
      Yt = Bt(10657),
      Dt = Bt(5990),
      dt = Bt(6027);
    Bt(10638);
    const xt = {
        status: "active",
        pack: {
          name: "Low Preset",
          builtIn: "low",
          preset: "low",
          fromTestArm: !0
        }
      },
      nt = {
        status: "none"
      };
    class Ut {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
      }
      preload() {
        if (null === this.stored) {
          if ((0, gt.m)(kt.featureFlags.settings.canUseShaderPacks) && !(0, dt.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), Mt().then((tt => {
            tt && (0, Lt.f)(null)
          })), this.stored;
          this.prefetchHint() && !(0, Lt.c)() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, gt.i)(kt.featureFlags.settings.canUseShaderPacks)
      }
      async loadActivePreset() {
        const tt = await this.load();
        return "active" === tt.status ? tt.pack : null
      }
      loadAhead() {
        return this.loadOnce()
      }
      load() {
        return !this.taken && (0, Nt.b)() && (this.stored = null, this.pagePack = null, this.resolved = null), this.taken = !0, this.loadOnce().then((tt => "active" === tt.status && (0, Dt.shaderPackPresetTestDroppedHere)(tt.pack) ? nt : tt))
      }
      hasNone() {
        var tt;
        return "none" === (null === (tt = this.resolved) || void 0 === tt ? void 0 : tt.status)
      }
      presetLabel(tt) {
        var rt, Bt;
        return tt && "active" === (null === (rt = this.resolved) || void 0 === rt ? void 0 : rt.status) ? null !== (Bt = this.resolved.pack.preset) && void 0 !== Bt ? Bt : "custom" : "none"
      }
      block(tt) {
        this.resolved = {
          status: "blocked",
          messageKey: tt,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      loadOnce() {
        if (null === this.pagePack) {
          const tt = this.read().catch((tt => (console.error("Failed to load the shader pack", tt), nt))).then((rt => (this.pagePack === tt && (this.resolved = rt), rt)));
          this.pagePack = tt
        }
        return this.pagePack
      }
      compiler() {
        return this.compiling ??= Promise.all([Bt.e(105), Bt.e(200), Bt.e(201), Bt.e(208)]).then((() => Bt(54531))).then((tt => (tt.prefetchCompiler(), tt))), this.compiling
      }
      async readStored() {
        const tt = await Mt();
        if (!tt) return tt;
        const rt = null !== (0, St.q)(tt);
        void 0 === tt.preset || rt || Bt.e(338).then((() => Bt(43902))).catch((() => {}));
        return (rt ? Bt.e(209).then((() => Bt(10652))).then((tt => {
          let {
            reconcileStoredShaderPackHint: rt
          } = tt;
          return () => rt(null)
        })) : this.compiler().then((tt => tt.reconcileHint))).then((async tt => (await this.pagePack, tt()))).catch((tt => {
          console.error("Failed to correct the shader pack hint", tt)
        })), tt
      }
      async read() {
        const tt = await this.preload();
        if (!tt) return (0, dt.shaderPackPresetV2LowHere)() ? xt : null !== null ? null : nt;
        const rt = (0, St.q)(tt);
        if (null === rt) return (await this.compiler()).compilePagePack(tt);
        if (!await (0, St.s)(tt)) return nt;
        const {
          name: Bt
        } = tt.manifest;
        return {
          status: "active",
          pack: {
            name: Bt,
            builtIn: rt,
            ...tt.preset && {
              preset: tt.preset,
              presetCopy: tt
            }
          }
        }
      }
    }
    async function Mt() {
      if (!(0, gt.o)(kt.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const tt = await (0, Yt.g)(!0);
        return tt || (0, Lt.f)("none"), await (0, dt.startShaderPackPresetV2)(tt), tt
      } catch (tt) {
        return console.error("Failed to read the stored shader pack", tt), (0, Lt.f)(null), null
      }
    }
    const it = new Ut;

    function Wt(tt, rt) {}

    function ft() {
      return null
    }
  },
  10657: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      g: () => Nt
    });
    var kt = Bt(31);
    const St = "shaderPack";
    async function Nt() {
      var tt;
      let rt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (tt = await kt.e.getItem(St, rt)) && void 0 !== tt ? tt : null
    }
  },
  10638: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt,
      shaderPackTextures: () => Lt
    });
    var kt = Bt(8334);
    let St = null,
      Nt = null;

    function gt() {
      return Nt ??= Promise.all([Bt.e(101), Bt.e(178)]).then((() => Bt(43893))).then((tt => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: rt,
          textureNameToIndex: Bt,
          textureAnimationData: Nt
        } = tt;
        return St ??= (0, kt.h)(Bt, Nt, rt), St
      })), Nt
    }

    function Lt() {
      if (null === St) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return St
    }
  },
  8334: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt,
      e: () => gt,
      g: () => kt,
      h: () => it,
      k: () => xt,
      l: () => St,
      m: () => Nt,
      o: () => Dt,
      p: () => dt,
      q: () => nt
    });
    const kt = 5;

    function St(tt) {
      return tt === kt
    }

    function Nt(tt) {
      return [...tt.features]
    }
    const gt = 262144,
      Lt = 256,
      Yt = 256;

    function Dt(tt) {
      if ("object" !== typeof tt || null === tt || Array.isArray(tt)) return "The pack has no files.";
      const rt = [];
      for (const [Bt, kt] of Object.entries(tt)) {
        if ("string" !== typeof kt) return `${Bt} isn't text.`;
        rt.push({
          path: Bt,
          source: kt
        })
      }
      return rt.sort(((tt, rt) => xt(tt.path, rt.path))),
        function(tt) {
          if (0 === tt.length) return "The pack has no .wgsl files.";
          if (tt.length > Lt) return `The pack has more than ${Lt} .wgsl files.`;
          const rt = new Set;
          for (const {
              path: Bt
            }
            of tt) {
            const tt = Ut(Bt);
            if (null !== tt) return tt;
            if (rt.has(Bt)) return `The pack has two files at ${Bt}.`;
            rt.add(Bt)
          }
          return nt(tt) > gt ? `The pack's .wgsl files are over ${gt/1024} KB in total.` : null
        }(rt) ?? rt
    }

    function dt(tt) {
      const rt = {};
      for (const Bt of tt) rt[Bt.path] = Bt.source;
      return rt
    }

    function xt(tt, rt) {
      return tt < rt ? -1 : tt > rt ? 1 : 0
    }

    function nt(tt) {
      const rt = new TextEncoder;
      let Bt = 0;
      for (const {
          source: kt
        }
        of tt) Bt += rt.encode(kt).byteLength;
      return Bt
    }

    function Ut(tt) {
      if (!tt.toLowerCase().endsWith(".wgsl")) return `${tt} isn't a .wgsl file.`;
      if (tt.length > Yt) return `A file path is over ${Yt} characters.`;
      if (tt.includes("\\") || /[\u0000-\u001f]/.test(tt)) return `${tt} isn't a valid file path.`;
      return tt.split("/").some((tt => "" === tt || "." === tt || ".." === tt)) ? `${tt} isn't a valid file path.` : null
    }
    const Mt = /^(.*)\[rot\[([1-4])$/;

    function it(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const kt = new Map;
      rt.forEach(((tt, rt) => {
        let {
          numAnimStates: Bt,
          animStartIdx: St
        } = tt;
        for (let Nt = 1; Nt < Bt; Nt++) kt.set(St + Nt - 1, rt)
      }));
      const St = Object.entries(tt),
        Nt = new Map;
      for (const [it, Wt] of St) {
        const tt = Mt.exec(it);
        "1" === tt?.[2] && Nt.set(tt[1], Wt + 1)
      }
      const gt = tt => {
          const rt = Mt.exec(tt);
          return rt && Nt.has(rt[1]) ? {
            root: rt[1],
            rotation: Number(rt[2]) - 1
          } : null
        },
        Lt = new Set(St.map((tt => {
          let [rt] = tt;
          return gt(rt)?.root ?? rt
        }))),
        Yt = (tt, Bt) => {
          const kt = tt.replace(/_?0$/, "");
          return (rt[Bt]?.numAnimStates ?? 0) > 1 && !Lt.has(kt) ? kt : tt
        },
        Dt = new Map;
      for (const [Mt, it] of St) Dt.set(it, Yt(gt(Mt)?.root ?? Mt, it));
      const dt = St.reduce(((tt, rt) => {
          let [, Bt] = rt;
          return Math.max(tt, Bt + 1)
        }), 0),
        xt = Array.from({
          length: dt
        }, ((tt, rt) => ({
          id: rt + 1,
          rotation: 0
        }))),
        nt = new Map,
        Ut = new Map;
      for (const [Mt, it] of St) {
        const tt = gt(Mt),
          rt = kt.get(it);
        if (void 0 !== rt) {
          const Bt = Dt.get(rt);
          Ut.set(Mt, {
            name: Mt,
            texture: Bt,
            kind: "frame"
          }), tt && !Ut.has(tt.root) && Ut.set(tt.root, {
            name: tt.root,
            texture: Bt,
            kind: "frame"
          });
          continue
        }
        const Bt = Dt.get(it),
          St = tt?.root ?? Mt;
        if (Bt !== St && Ut.set(St, {
            name: St,
            texture: Bt,
            kind: "frame"
          }), tt) {
          const rt = Nt.get(tt.root);
          xt[it] = {
            id: rt,
            rotation: tt.rotation
          }, nt.set(Bt, rt), Ut.set(Mt, {
            name: Mt,
            texture: Bt,
            kind: "rotation"
          })
        } else nt.set(Bt, it + 1)
      }
      for (const Mt of nt.keys()) Ut.delete(Mt);
      for (const [Mt, it] of Bt) {
        const tt = nt.get(it);
        void 0 === tt || nt.has(Mt) || (nt.set(Mt, tt), Ut.delete(Mt))
      }
      return {
        named: [...nt].sort(((tt, rt) => {
          let [Bt] = tt, [kt] = rt;
          return Bt < kt ? -1 : Bt > kt ? 1 : 0
        })).map((tt => {
          let [rt, Bt] = tt;
          return {
            name: rt,
            id: Bt
          }
        })),
        aliases: [...Ut.values()],
        layers: xt
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);