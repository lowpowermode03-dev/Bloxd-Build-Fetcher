export const id = 162;
export const ids = [162, 163, 201];
export const modules = {
  8050: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Qk.h,
      f: () => hk,
      i: () => Qk.o
    });
    var Qk = Gk(8058);
    const hk = [!1, !0].flatMap((kk => ["terrain", "liquid", "model", "sky"].map((mk => ({
      strict: kk,
      program: mk
    })))))
  },
  42072: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      ShaderPackPage: () => nk,
      harnessShaderPackMode: () => gk,
      setHarnessUrlShaderPack: () => Uk,
      shaderPackPage: () => Xk
    });
    var Qk = Gk(110),
      hk = (Gk(5861), Gk(5878)),
      ck = Gk(5865),
      xk = (Gk(8050), Gk(5853)),
      Hk = Gk(1062),
      Jk = Gk(10389),
      dk = Gk(5844),
      Zk = Gk(5869);
    Gk(10371);
    const jk = {
        status: "active",
        pack: {
          name: "Low Preset",
          builtIn: "low",
          preset: "low",
          fromTestArm: !0
        }
      },
      Mk = {
        status: "none"
      };
    class nk {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
      }
      preload() {
        if (null === this.stored) {
          if ((0, xk.i)(Qk.featureFlags.settings.canUseShaderPacks) && !(0, Zk.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), ek().then((kk => {
            kk && (0, Hk.g)(null)
          })), this.stored;
          this.prefetchHint() && !(0, Hk.e)() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, xk.f)(Qk.featureFlags.settings.canUseShaderPacks)
      }
      async loadActive() {
        const kk = await this.load();
        return "active" !== kk.status ? null : void 0 === kk.pack.builtIn ? kk.pack : null
      }
      async loadActivePreset() {
        const kk = await this.load();
        return "active" === kk.status ? kk.pack : null
      }
      loadAhead() {
        return this.loadOnce()
      }
      load() {
        return !this.taken && (0, ck.b)() && (this.stored = null, this.pagePack = null, this.resolved = null), this.taken = !0, this.loadOnce().then((kk => "active" === kk.status && (0, dk.shaderPackPresetTestDroppedHere)(kk.pack) ? Mk : kk))
      }
      hasNone() {
        var kk;
        return "none" === (null === (kk = this.resolved) || void 0 === kk ? void 0 : kk.status)
      }
      presetLabel(kk) {
        var mk, Gk;
        return kk && "active" === (null === (mk = this.resolved) || void 0 === mk ? void 0 : mk.status) ? null !== (Gk = this.resolved.pack.preset) && void 0 !== Gk ? Gk : "custom" : "none"
      }
      block(kk) {
        this.resolved = {
          status: "blocked",
          messageKey: kk,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      loadOnce() {
        if (null === this.pagePack) {
          const kk = this.read().catch((kk => (console.error("Failed to load the shader pack", kk), Mk))).then((mk => (this.pagePack === kk && (this.resolved = mk), mk)));
          this.pagePack = kk
        }
        return this.pagePack
      }
      compiler() {
        return this.compiling ??= Promise.all([Gk.e(104), Gk.e(197), Gk.e(198), Gk.e(205)]).then((() => Gk(54529))).then((kk => (kk.prefetchCompiler(), kk))), this.compiling
      }
      async readStored() {
        const kk = await ek();
        if (!kk) return kk;
        const mk = null !== (0, hk.k)(kk);
        void 0 === kk.preset || mk || Gk.e(337).then((() => Gk(43911))).catch((() => {}));
        return (mk ? Gk.e(206).then((() => Gk(10383))).then((kk => {
          let {
            reconcileStoredShaderPackHint: mk
          } = kk;
          return () => mk(null)
        })) : this.compiler().then((kk => kk.reconcileHint))).then((async kk => (await this.pagePack, kk()))).catch((kk => {
          console.error("Failed to correct the shader pack hint", kk)
        })), kk
      }
      async read() {
        const kk = await this.preload();
        if (!kk) return (0, Zk.shaderPackPresetV2LowHere)() ? jk : null !== null ? null : Mk;
        const mk = (0, hk.k)(kk);
        if (null === mk) return (await this.compiler()).compilePagePack(kk);
        if (!await (0, hk.l)(kk)) return Mk;
        const {
          name: Gk
        } = kk.manifest;
        return {
          status: "active",
          pack: {
            name: Gk,
            builtIn: mk,
            ...kk.preset && {
              preset: kk.preset,
              presetCopy: kk
            }
          }
        }
      }
    }
    async function ek() {
      if (!(0, xk.m)(Qk.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const kk = await (0, Jk.g)(!0);
        return kk || (0, Hk.g)("none"), await (0, Zk.startShaderPackPresetV2)(kk), kk
      } catch (kk) {
        return console.error("Failed to read the stored shader pack", kk), (0, Hk.g)(null), null
      }
    }
    const Xk = new nk;

    function Uk(kk, mk) {}

    function gk() {
      return null
    }
  },
  10389: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      g: () => ck
    });
    var Qk = Gk(39);
    const hk = "shaderPack";
    async function ck() {
      var kk;
      let mk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (kk = await Qk.f.getItem(hk, mk)) && void 0 !== kk ? kk : null
    }
  },
  10371: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk,
      shaderPackTextures: () => Hk
    });
    var Qk = Gk(8058);
    let hk = null,
      ck = null;

    function xk() {
      return ck ??= Promise.all([Gk.e(100), Gk.e(175)]).then((() => Gk(43909))).then((kk => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: mk,
          textureNameToIndex: Gk,
          textureAnimationData: ck
        } = kk;
        return hk ??= (0, Qk.i)(Gk, ck, mk), hk
      })), ck
    }

    function Hk() {
      if (null === hk) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return hk
    }
  },
  8058: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      f: () => xk,
      h: () => Qk,
      i: () => Xk,
      m: () => jk,
      o: () => hk,
      s: () => ck,
      v: () => dk,
      x: () => Zk,
      z: () => Mk
    });
    const Qk = 5;

    function hk(kk) {
      return kk === Qk
    }

    function ck(kk) {
      return [...kk.features]
    }
    const xk = 262144,
      Hk = 256,
      Jk = 256;

    function dk(kk) {
      if ("object" !== typeof kk || null === kk || Array.isArray(kk)) return "The pack has no files.";
      const mk = [];
      for (const [Gk, Qk] of Object.entries(kk)) {
        if ("string" !== typeof Qk) return `${Gk} isn't text.`;
        mk.push({
          path: Gk,
          source: Qk
        })
      }
      return mk.sort(((kk, mk) => jk(kk.path, mk.path))),
        function(kk) {
          if (0 === kk.length) return "The pack has no .wgsl files.";
          if (kk.length > Hk) return `The pack has more than ${Hk} .wgsl files.`;
          const mk = new Set;
          for (const {
              path: Gk
            }
            of kk) {
            const kk = nk(Gk);
            if (null !== kk) return kk;
            if (mk.has(Gk)) return `The pack has two files at ${Gk}.`;
            mk.add(Gk)
          }
          return Mk(kk) > xk ? `The pack's .wgsl files are over ${xk/1024} KB in total.` : null
        }(mk) ?? mk
    }

    function Zk(kk) {
      const mk = {};
      for (const Gk of kk) mk[Gk.path] = Gk.source;
      return mk
    }

    function jk(kk, mk) {
      return kk < mk ? -1 : kk > mk ? 1 : 0
    }

    function Mk(kk) {
      const mk = new TextEncoder;
      let Gk = 0;
      for (const {
          source: Qk
        }
        of kk) Gk += mk.encode(Qk).byteLength;
      return Gk
    }

    function nk(kk) {
      if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
      if (kk.length > Jk) return `A file path is over ${Jk} characters.`;
      if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
      return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
    }
    const ek = /^(.*)\[rot\[([1-4])$/;

    function Xk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const Qk = new Map;
      mk.forEach(((kk, mk) => {
        let {
          numAnimStates: Gk,
          animStartIdx: hk
        } = kk;
        for (let ck = 1; ck < Gk; ck++) Qk.set(hk + ck - 1, mk)
      }));
      const hk = Object.entries(kk),
        ck = new Map;
      for (const [Xk, Uk] of hk) {
        const kk = ek.exec(Xk);
        "1" === kk?.[2] && ck.set(kk[1], Uk + 1)
      }
      const xk = kk => {
          const mk = ek.exec(kk);
          return mk && ck.has(mk[1]) ? {
            root: mk[1],
            rotation: Number(mk[2]) - 1
          } : null
        },
        Hk = new Set(hk.map((kk => {
          let [mk] = kk;
          return xk(mk)?.root ?? mk
        }))),
        Jk = (kk, Gk) => {
          const Qk = kk.replace(/_?0$/, "");
          return (mk[Gk]?.numAnimStates ?? 0) > 1 && !Hk.has(Qk) ? Qk : kk
        },
        dk = new Map;
      for (const [ek, Xk] of hk) dk.set(Xk, Jk(xk(ek)?.root ?? ek, Xk));
      const Zk = hk.reduce(((kk, mk) => {
          let [, Gk] = mk;
          return Math.max(kk, Gk + 1)
        }), 0),
        jk = Array.from({
          length: Zk
        }, ((kk, mk) => ({
          id: mk + 1,
          rotation: 0
        }))),
        Mk = new Map,
        nk = new Map;
      for (const [ek, Xk] of hk) {
        const kk = xk(ek),
          mk = Qk.get(Xk);
        if (void 0 !== mk) {
          const Gk = dk.get(mk);
          nk.set(ek, {
            name: ek,
            texture: Gk,
            kind: "frame"
          }), kk && !nk.has(kk.root) && nk.set(kk.root, {
            name: kk.root,
            texture: Gk,
            kind: "frame"
          });
          continue
        }
        const Gk = dk.get(Xk),
          hk = kk?.root ?? ek;
        if (Gk !== hk && nk.set(hk, {
            name: hk,
            texture: Gk,
            kind: "frame"
          }), kk) {
          const mk = ck.get(kk.root);
          jk[Xk] = {
            id: mk,
            rotation: kk.rotation
          }, Mk.set(Gk, mk), nk.set(ek, {
            name: ek,
            texture: Gk,
            kind: "rotation"
          })
        } else Mk.set(Gk, Xk + 1)
      }
      for (const ek of Mk.keys()) nk.delete(ek);
      for (const [ek, Xk] of Gk) {
        const kk = Mk.get(Xk);
        void 0 === kk || Mk.has(ek) || (Mk.set(ek, kk), nk.delete(ek))
      }
      return {
        named: [...Mk].sort(((kk, mk) => {
          let [Gk] = kk, [Qk] = mk;
          return Gk < Qk ? -1 : Gk > Qk ? 1 : 0
        })).map((kk => {
          let [mk, Gk] = kk;
          return {
            name: mk,
            id: Gk
          }
        })),
        aliases: [...nk.values()],
        layers: jk
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);