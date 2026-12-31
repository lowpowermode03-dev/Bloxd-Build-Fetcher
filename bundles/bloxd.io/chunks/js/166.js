export const id = 166;
export const ids = [166, 167, 208];
export const modules = {
  8898: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU.i,
      f: () => cU,
      j: () => EU.m
    });
    var EU = aU(8907);
    const cU = [!1, !0].flatMap((UU => ["terrain", "liquid", "model", "sky"].map((pU => ({
      strict: UU,
      program: pU
    })))))
  },
  43220: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      ShaderPackPage: () => nU,
      harnessShaderPackMode: () => bU,
      setHarnessUrlShaderPack: () => VU,
      shaderPackPage: () => KU
    });
    var EU = aU(106),
      cU = (aU(6598), aU(6620)),
      XU = aU(6604),
      dU = (aU(8898), aU(6593)),
      HU = aU(1135),
      sU = aU(11270),
      hU = aU(6586),
      DU = aU(6617);
    aU(11237);
    const vU = {
        status: "active",
        pack: {
          name: "Low Preset",
          builtIn: "low",
          preset: "low",
          fromTestArm: !0
        }
      },
      AU = {
        status: "none"
      };
    class nU {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
      }
      preload() {
        if (null === this.stored) {
          if ((0, dU.l)(EU.featureFlags.settings.canUseShaderPacks) && !(0, DU.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), MU().then((UU => {
            UU && (0, HU.f)(null)
          })), this.stored;
          this.prefetchHint() && !(0, HU.e)() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, dU.i)(EU.featureFlags.settings.canUseShaderPacks)
      }
      async loadActivePreset() {
        const UU = await this.load();
        return "active" === UU.status ? UU.pack : null
      }
      loadAhead() {
        return this.loadOnce()
      }
      load() {
        return !this.taken && (0, XU.c)() && (this.stored = null, this.pagePack = null, this.resolved = null), this.taken = !0, this.loadOnce().then((UU => "active" === UU.status && (0, hU.shaderPackPresetTestDroppedHere)(UU.pack) ? AU : UU))
      }
      hasNone() {
        var UU;
        return "none" === (null === (UU = this.resolved) || void 0 === UU ? void 0 : UU.status)
      }
      presetLabel(UU) {
        var pU, aU;
        return UU && "active" === (null === (pU = this.resolved) || void 0 === pU ? void 0 : pU.status) ? null !== (aU = this.resolved.pack.preset) && void 0 !== aU ? aU : "custom" : "none"
      }
      block(UU) {
        this.resolved = {
          status: "blocked",
          messageKey: UU,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      loadOnce() {
        if (null === this.pagePack) {
          const UU = this.read().catch((UU => (console.error("Failed to load the shader pack", UU), AU))).then((pU => (this.pagePack === UU && (this.resolved = pU), pU)));
          this.pagePack = UU
        }
        return this.pagePack
      }
      compiler() {
        return this.compiling ??= Promise.all([aU.e(107), aU.e(204), aU.e(205), aU.e(211)]).then((() => aU(55629))).then((UU => (UU.prefetchCompiler(), UU))), this.compiling
      }
      async readStored() {
        const UU = await MU();
        if (!UU) return UU;
        const pU = null !== (0, cU.o)(UU);
        void 0 === UU.preset || pU || aU.e(345).then((() => aU(44853))).catch((() => {}));
        return (pU ? aU.e(212).then((() => aU(11263))).then((UU => {
          let {
            reconcileStoredShaderPackHint: pU
          } = UU;
          return () => pU(null)
        })) : this.compiler().then((UU => UU.reconcileHint))).then((async UU => (await this.pagePack, UU()))).catch((UU => {
          console.error("Failed to correct the shader pack hint", UU)
        })), UU
      }
      async read() {
        const UU = await this.preload();
        if (!UU) return (0, DU.shaderPackPresetV2LowHere)() ? vU : null !== null ? null : AU;
        const pU = (0, cU.o)(UU);
        if (null === pU) return (await this.compiler()).compilePagePack(UU);
        if (!await (0, cU.p)(UU)) return AU;
        const {
          name: aU
        } = UU.manifest;
        return {
          status: "active",
          pack: {
            name: aU,
            builtIn: pU,
            ...UU.preset && {
              preset: UU.preset,
              presetCopy: UU
            }
          }
        }
      }
    }
    async function MU() {
      if (!(0, dU.o)(EU.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const UU = await (0, sU.e)(!0);
        return UU || (0, HU.f)("none"), await (0, DU.startShaderPackPresetV2)(UU), UU
      } catch (UU) {
        return console.error("Failed to read the stored shader pack", UU), (0, HU.f)(null), null
      }
    }
    const KU = new nU;

    function VU(UU, pU) {}

    function bU() {
      return null
    }
  },
  11270: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU,
      e: () => XU
    });
    var EU = aU(43);
    const cU = "shaderPack";
    async function XU() {
      var UU;
      let pU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (UU = await EU.f.getItem(cU, pU)) && void 0 !== UU ? UU : null
    }
  },
  11237: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      shaderPackTextures: () => HU
    });
    var EU = aU(8907);
    let cU = null,
      XU = null;

    function dU() {
      return XU ??= Promise.all([aU.e(103), aU.e(102), aU.e(179)]).then((() => aU(44849))).then((UU => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: pU,
          textureNameToIndex: aU,
          textureAnimationData: XU
        } = UU;
        return cU ??= (0, EU.k)(aU, XU, pU), cU
      })), XU
    }

    function HU() {
      if (null === cU) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return cU
    }
  },
  8907: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => nU,
      d: () => HU,
      e: () => dU,
      i: () => EU,
      k: () => VU,
      l: () => AU,
      m: () => cU,
      q: () => XU,
      u: () => DU,
      x: () => vU
    });
    const EU = 5;

    function cU(UU) {
      return UU === EU
    }

    function XU(UU) {
      return [...UU.features]
    }
    const dU = 262144,
      HU = 256,
      sU = 256;

    function hU(UU) {
      if (0 === UU.length) return "The pack has no .wgsl files.";
      if (UU.length > HU) return `The pack has more than ${HU} .wgsl files.`;
      const pU = new Set;
      for (const {
          path: aU
        }
        of UU) {
        const UU = MU(aU);
        if (null !== UU) return UU;
        if (pU.has(aU)) return `The pack has two files at ${aU}.`;
        pU.add(aU)
      }
      return nU(UU) > dU ? `The pack's .wgsl files are over ${dU/1024} KB in total.` : null
    }

    function DU(UU) {
      if ("object" !== typeof UU || null === UU || Array.isArray(UU)) return "The pack has no files.";
      const pU = [];
      for (const [aU, EU] of Object.entries(UU)) {
        if ("string" !== typeof EU) return `${aU} isn't text.`;
        pU.push({
          path: aU,
          source: EU
        })
      }
      return pU.sort(((UU, pU) => AU(UU.path, pU.path))), hU(pU) ?? pU
    }

    function vU(UU) {
      const pU = {};
      for (const aU of UU) pU[aU.path] = aU.source;
      return pU
    }

    function AU(UU, pU) {
      return UU < pU ? -1 : UU > pU ? 1 : 0
    }

    function nU(UU) {
      const pU = new TextEncoder;
      let aU = 0;
      for (const {
          source: EU
        }
        of UU) aU += pU.encode(EU).byteLength;
      return aU
    }

    function MU(UU) {
      if (!UU.toLowerCase().endsWith(".wgsl")) return `${UU} isn't a .wgsl file.`;
      if (UU.length > sU) return `A file path is over ${sU} characters.`;
      if (UU.includes("\\") || /[\u0000-\u001f]/.test(UU)) return `${UU} isn't a valid file path.`;
      return UU.split("/").some((UU => "" === UU || "." === UU || ".." === UU)) ? `${UU} isn't a valid file path.` : null
    }
    const KU = /^(.*)\[rot\[([1-4])$/;

    function VU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const EU = new Map;
      pU.forEach(((UU, pU) => {
        let {
          numAnimStates: aU,
          animStartIdx: cU
        } = UU;
        for (let XU = 1; XU < aU; XU++) EU.set(cU + XU - 1, pU)
      }));
      const cU = Object.entries(UU),
        XU = new Map;
      for (const [MU, VU] of cU) {
        const UU = KU.exec(MU);
        "1" === UU?.[2] && XU.set(UU[1], VU + 1)
      }
      const dU = UU => {
          const pU = KU.exec(UU);
          return pU && XU.has(pU[1]) ? {
            root: pU[1],
            rotation: Number(pU[2]) - 1
          } : null
        },
        HU = new Set(cU.map((UU => {
          let [pU] = UU;
          return dU(pU)?.root ?? pU
        }))),
        sU = (UU, aU) => {
          const EU = UU.replace(/_?0$/, "");
          return (pU[aU]?.numAnimStates ?? 0) > 1 && !HU.has(EU) ? EU : UU
        },
        hU = new Map;
      for (const [MU, KU] of cU) hU.set(KU, sU(dU(MU)?.root ?? MU, KU));
      const DU = cU.reduce(((UU, pU) => {
          let [, aU] = pU;
          return Math.max(UU, aU + 1)
        }), 0),
        vU = Array.from({
          length: DU
        }, ((UU, pU) => ({
          id: pU + 1,
          rotation: 0
        }))),
        AU = new Map,
        nU = new Map;
      for (const [MU, KU] of cU) {
        const UU = dU(MU),
          pU = EU.get(KU);
        if (void 0 !== pU) {
          const aU = hU.get(pU);
          nU.set(MU, {
            name: MU,
            texture: aU,
            kind: "frame"
          }), UU && !nU.has(UU.root) && nU.set(UU.root, {
            name: UU.root,
            texture: aU,
            kind: "frame"
          });
          continue
        }
        const aU = hU.get(KU),
          cU = UU?.root ?? MU;
        if (aU !== cU && nU.set(cU, {
            name: cU,
            texture: aU,
            kind: "frame"
          }), UU) {
          const pU = XU.get(UU.root);
          vU[KU] = {
            id: pU,
            rotation: UU.rotation
          }, AU.set(aU, pU), nU.set(MU, {
            name: MU,
            texture: aU,
            kind: "rotation"
          })
        } else AU.set(aU, KU + 1)
      }
      for (const MU of AU.keys()) nU.delete(MU);
      for (const [MU, KU] of aU) {
        const UU = AU.get(KU);
        void 0 === UU || AU.has(MU) || (AU.set(MU, UU), nU.delete(MU))
      }
      return {
        named: [...AU].sort(((UU, pU) => {
          let [aU] = UU, [EU] = pU;
          return aU < EU ? -1 : aU > EU ? 1 : 0
        })).map((UU => {
          let [pU, aU] = UU;
          return {
            name: pU,
            id: aU
          }
        })),
        aliases: [...nU.values()],
        layers: vU
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);