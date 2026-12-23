export const id = 164;
export const ids = [164, 165, 202];
export const modules = {
  8120: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV.l,
      f: () => iV,
      h: () => kV.q
    });
    var kV = FV(8124);
    const iV = [!1, !0].flatMap((VV => ["terrain", "liquid", "model", "sky"].map((GV => ({
      strict: VV,
      program: GV
    })))))
  },
  42096: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      ShaderPackPage: () => LV,
      harnessShaderPackMode: () => gV,
      setHarnessUrlShaderPack: () => eV,
      shaderPackPage: () => RV
    });
    var kV = FV(116),
      iV = (FV(5841), FV(5868)),
      lV = FV(5846),
      fV = (FV(8120), FV(5834)),
      KV = FV(1114),
      yV = FV(10419),
      IV = FV(5822),
      dV = FV(5860);
    FV(10393);
    const XV = {
        status: "active",
        pack: {
          name: "Low Preset",
          builtIn: "low",
          preset: "low",
          fromTestArm: !0
        }
      },
      MV = {
        status: "none"
      };
    class LV {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
      }
      preload() {
        if (null === this.stored) {
          if ((0, fV.g)(kV.featureFlags.settings.canUseShaderPacks) && !(0, dV.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), jV().then((VV => {
            VV && (0, KV.i)(null)
          })), this.stored;
          this.prefetchHint() && !(0, KV.f)() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, fV.f)(kV.featureFlags.settings.canUseShaderPacks)
      }
      async loadActivePreset() {
        const VV = await this.load();
        return "active" === VV.status ? VV.pack : null
      }
      loadAhead() {
        return this.loadOnce()
      }
      load() {
        return !this.taken && (0, lV.d)() && (this.stored = null, this.pagePack = null, this.resolved = null), this.taken = !0, this.loadOnce().then((VV => "active" === VV.status && (0, IV.shaderPackPresetTestDroppedHere)(VV.pack) ? MV : VV))
      }
      hasNone() {
        var VV;
        return "none" === (null === (VV = this.resolved) || void 0 === VV ? void 0 : VV.status)
      }
      presetLabel(VV) {
        var GV, FV;
        return VV && "active" === (null === (GV = this.resolved) || void 0 === GV ? void 0 : GV.status) ? null !== (FV = this.resolved.pack.preset) && void 0 !== FV ? FV : "custom" : "none"
      }
      block(VV) {
        this.resolved = {
          status: "blocked",
          messageKey: VV,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      loadOnce() {
        if (null === this.pagePack) {
          const VV = this.read().catch((VV => (console.error("Failed to load the shader pack", VV), MV))).then((GV => (this.pagePack === VV && (this.resolved = GV), GV)));
          this.pagePack = VV
        }
        return this.pagePack
      }
      compiler() {
        return this.compiling ??= Promise.all([FV.e(104), FV.e(198), FV.e(199), FV.e(206)]).then((() => FV(54396))).then((VV => (VV.prefetchCompiler(), VV))), this.compiling
      }
      async readStored() {
        const VV = await jV();
        if (!VV) return VV;
        const GV = null !== (0, iV.s)(VV);
        void 0 === VV.preset || GV || FV.e(336).then((() => FV(43870))).catch((() => {}));
        return (GV ? FV.e(207).then((() => FV(10411))).then((VV => {
          let {
            reconcileStoredShaderPackHint: GV
          } = VV;
          return () => GV(null)
        })) : this.compiler().then((VV => VV.reconcileHint))).then((async VV => (await this.pagePack, VV()))).catch((VV => {
          console.error("Failed to correct the shader pack hint", VV)
        })), VV
      }
      async read() {
        const VV = await this.preload();
        if (!VV) return (0, dV.shaderPackPresetV2LowHere)() ? XV : null !== null ? null : MV;
        const GV = (0, iV.s)(VV);
        if (null === GV) return (await this.compiler()).compilePagePack(VV);
        if (!await (0, iV.t)(VV)) return MV;
        const {
          name: FV
        } = VV.manifest;
        return {
          status: "active",
          pack: {
            name: FV,
            builtIn: GV,
            ...VV.preset && {
              preset: VV.preset,
              presetCopy: VV
            }
          }
        }
      }
    }
    async function jV() {
      if (!(0, fV.j)(kV.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const VV = await (0, yV.i)(!0);
        return VV || (0, KV.i)("none"), await (0, dV.startShaderPackPresetV2)(VV), VV
      } catch (VV) {
        return console.error("Failed to read the stored shader pack", VV), (0, KV.i)(null), null
      }
    }
    const RV = new LV;

    function eV(VV, GV) {}

    function gV() {
      return null
    }
  },
  10419: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      i: () => lV
    });
    var kV = FV(36);
    const iV = "shaderPack";
    async function lV() {
      var VV;
      let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (VV = await kV.g.getItem(iV, GV)) && void 0 !== VV ? VV : null
    }
  },
  10393: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      shaderPackTextures: () => KV
    });
    var kV = FV(8124);
    let iV = null,
      lV = null;

    function fV() {
      return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: GV,
          textureNameToIndex: FV,
          textureAnimationData: lV
        } = VV;
        return iV ??= (0, kV.o)(FV, lV, GV), iV
      })), lV
    }

    function KV() {
      if (null === iV) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return iV
    }
  },
  8124: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      h: () => fV,
      l: () => kV,
      o: () => RV,
      p: () => XV,
      q: () => iV,
      t: () => lV,
      u: () => IV,
      v: () => dV,
      y: () => MV
    });
    const kV = 5;

    function iV(VV) {
      return VV === kV
    }

    function lV(VV) {
      return [...VV.features]
    }
    const fV = 262144,
      KV = 256,
      yV = 256;

    function IV(VV) {
      if ("object" !== typeof VV || null === VV || Array.isArray(VV)) return "The pack has no files.";
      const GV = [];
      for (const [FV, kV] of Object.entries(VV)) {
        if ("string" !== typeof kV) return `${FV} isn't text.`;
        GV.push({
          path: FV,
          source: kV
        })
      }
      return GV.sort(((VV, GV) => XV(VV.path, GV.path))),
        function(VV) {
          if (0 === VV.length) return "The pack has no .wgsl files.";
          if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
          const GV = new Set;
          for (const {
              path: FV
            }
            of VV) {
            const VV = LV(FV);
            if (null !== VV) return VV;
            if (GV.has(FV)) return `The pack has two files at ${FV}.`;
            GV.add(FV)
          }
          return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
        }(GV) ?? GV
    }

    function dV(VV) {
      const GV = {};
      for (const FV of VV) GV[FV.path] = FV.source;
      return GV
    }

    function XV(VV, GV) {
      return VV < GV ? -1 : VV > GV ? 1 : 0
    }

    function MV(VV) {
      const GV = new TextEncoder;
      let FV = 0;
      for (const {
          source: kV
        }
        of VV) FV += GV.encode(kV).byteLength;
      return FV
    }

    function LV(VV) {
      if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
      if (VV.length > yV) return `A file path is over ${yV} characters.`;
      if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
      return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
    }
    const jV = /^(.*)\[rot\[([1-4])$/;

    function RV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const kV = new Map;
      GV.forEach(((VV, GV) => {
        let {
          numAnimStates: FV,
          animStartIdx: iV
        } = VV;
        for (let lV = 1; lV < FV; lV++) kV.set(iV + lV - 1, GV)
      }));
      const iV = Object.entries(VV),
        lV = new Map;
      for (const [RV, eV] of iV) {
        const VV = jV.exec(RV);
        "1" === VV?.[2] && lV.set(VV[1], eV + 1)
      }
      const fV = VV => {
          const GV = jV.exec(VV);
          return GV && lV.has(GV[1]) ? {
            root: GV[1],
            rotation: Number(GV[2]) - 1
          } : null
        },
        KV = new Set(iV.map((VV => {
          let [GV] = VV;
          return fV(GV)?.root ?? GV
        }))),
        yV = (VV, FV) => {
          const kV = VV.replace(/_?0$/, "");
          return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
        },
        IV = new Map;
      for (const [jV, RV] of iV) IV.set(RV, yV(fV(jV)?.root ?? jV, RV));
      const dV = iV.reduce(((VV, GV) => {
          let [, FV] = GV;
          return Math.max(VV, FV + 1)
        }), 0),
        XV = Array.from({
          length: dV
        }, ((VV, GV) => ({
          id: GV + 1,
          rotation: 0
        }))),
        MV = new Map,
        LV = new Map;
      for (const [jV, RV] of iV) {
        const VV = fV(jV),
          GV = kV.get(RV);
        if (void 0 !== GV) {
          const FV = IV.get(GV);
          LV.set(jV, {
            name: jV,
            texture: FV,
            kind: "frame"
          }), VV && !LV.has(VV.root) && LV.set(VV.root, {
            name: VV.root,
            texture: FV,
            kind: "frame"
          });
          continue
        }
        const FV = IV.get(RV),
          iV = VV?.root ?? jV;
        if (FV !== iV && LV.set(iV, {
            name: iV,
            texture: FV,
            kind: "frame"
          }), VV) {
          const GV = lV.get(VV.root);
          XV[RV] = {
            id: GV,
            rotation: VV.rotation
          }, MV.set(FV, GV), LV.set(jV, {
            name: jV,
            texture: FV,
            kind: "rotation"
          })
        } else MV.set(FV, RV + 1)
      }
      for (const jV of MV.keys()) LV.delete(jV);
      for (const [jV, RV] of FV) {
        const VV = MV.get(RV);
        void 0 === VV || MV.has(jV) || (MV.set(jV, VV), LV.delete(jV))
      }
      return {
        named: [...MV].sort(((VV, GV) => {
          let [FV] = VV, [kV] = GV;
          return FV < kV ? -1 : FV > kV ? 1 : 0
        })).map((VV => {
          let [GV, FV] = VV;
          return {
            name: GV,
            id: FV
          }
        })),
        aliases: [...LV.values()],
        layers: XV
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);