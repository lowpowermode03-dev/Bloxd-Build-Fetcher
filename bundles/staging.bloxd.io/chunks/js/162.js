export const id = 162;
export const ids = [162, 163, 201];
export const modules = {
  7926: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI.g,
      f: () => XI,
      i: () => AI.k
    });
    var AI = eI(7931);
    const XI = [!1, !0].flatMap((II => ["terrain", "liquid", "model", "sky"].map((LI => ({
      strict: II,
      program: LI
    })))))
  },
  42080: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      ShaderPackPage: () => HI,
      harnessShaderPackMode: () => BI,
      setHarnessUrlShaderPack: () => JI,
      shaderPackPage: () => cI
    });
    var AI = eI(121),
      XI = (eI(5700), eI(5717)),
      aI = eI(5704),
      KI = (eI(7926), eI(5691)),
      SI = eI(1059),
      fI = eI(10150),
      GI = eI(5681),
      uI = eI(5715);
    eI(10120);
    const yI = {
        status: "active",
        pack: {
          name: "Low Preset",
          builtIn: "low",
          preset: "low",
          fromTestArm: !0
        }
      },
      TI = {
        status: "none"
      };
    class HI {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
      }
      preload() {
        if (null === this.stored) {
          if ((0, KI.i)(AI.featureFlags.settings.canUseShaderPacks) && !(0, uI.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), vI().then((II => {
            II && (0, SI.h)(null)
          })), this.stored;
          this.prefetchHint() && !(0, SI.e)() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, KI.g)(AI.featureFlags.settings.canUseShaderPacks)
      }
      async loadActive() {
        const II = await this.load();
        return "active" !== II.status ? null : void 0 === II.pack.builtIn ? II.pack : null
      }
      async loadActivePreset() {
        const II = await this.load();
        return "active" === II.status ? II.pack : null
      }
      loadAhead() {
        return this.loadOnce()
      }
      load() {
        return !this.taken && (0, aI.b)() && (this.stored = null, this.pagePack = null, this.resolved = null), this.taken = !0, this.loadOnce().then((II => "active" === II.status && (0, GI.shaderPackPresetTestDroppedHere)(II.pack) ? TI : II))
      }
      hasNone() {
        var II;
        return "none" === (null === (II = this.resolved) || void 0 === II ? void 0 : II.status)
      }
      presetLabel(II) {
        var LI, eI;
        return II && "active" === (null === (LI = this.resolved) || void 0 === LI ? void 0 : LI.status) ? null !== (eI = this.resolved.pack.preset) && void 0 !== eI ? eI : "custom" : "none"
      }
      block(II) {
        this.resolved = {
          status: "blocked",
          messageKey: II,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      loadOnce() {
        if (null === this.pagePack) {
          const II = this.read().catch((II => (console.error("Failed to load the shader pack", II), TI))).then((LI => (this.pagePack === II && (this.resolved = LI), LI)));
          this.pagePack = II
        }
        return this.pagePack
      }
      compiler() {
        return this.compiling ??= Promise.all([eI.e(104), eI.e(197), eI.e(198), eI.e(205)]).then((() => eI(54610))).then((II => (II.prefetchCompiler(), II))), this.compiling
      }
      async readStored() {
        const II = await vI();
        if (!II) return II;
        const LI = null !== (0, XI.q)(II);
        void 0 === II.preset || LI || eI.e(337).then((() => eI(43830))).catch((() => {}));
        return (LI ? eI.e(206).then((() => eI(10144))).then((II => {
          let {
            reconcileStoredShaderPackHint: LI
          } = II;
          return () => LI(null)
        })) : this.compiler().then((II => II.reconcileHint))).then((async II => (await this.pagePack, II()))).catch((II => {
          console.error("Failed to correct the shader pack hint", II)
        })), II
      }
      async read() {
        const II = await this.preload();
        if (!II) return (0, uI.shaderPackPresetV2LowHere)() ? yI : null !== null ? null : TI;
        const LI = (0, XI.q)(II);
        if (null === LI) return (await this.compiler()).compilePagePack(II);
        if (!await (0, XI.r)(II)) return TI;
        const {
          name: eI
        } = II.manifest;
        return {
          status: "active",
          pack: {
            name: eI,
            builtIn: LI,
            ...II.preset && {
              preset: II.preset,
              presetCopy: II
            }
          }
        }
      }
    }
    async function vI() {
      if (!(0, KI.k)(AI.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const II = await (0, fI.g)(!0);
        return II || (0, SI.h)("none"), await (0, uI.startShaderPackPresetV2)(II), II
      } catch (II) {
        return console.error("Failed to read the stored shader pack", II), (0, SI.h)(null), null
      }
    }
    const cI = new HI;

    function JI(II, LI) {}

    function BI() {
      return null
    }
  },
  10150: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI,
      g: () => aI
    });
    var AI = eI(42);
    const XI = "shaderPack";
    async function aI() {
      var II;
      let LI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (II = await AI.d.getItem(XI, LI)) && void 0 !== II ? II : null
    }
  },
  10120: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      shaderPackTextures: () => SI
    });
    var AI = eI(7931);
    let XI = null,
      aI = null;

    function KI() {
      return aI ??= Promise.all([eI.e(100), eI.e(175)]).then((() => eI(43825))).then((II => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: LI,
          textureNameToIndex: eI,
          textureAnimationData: aI
        } = II;
        return XI ??= (0, AI.h)(eI, aI, LI), XI
      })), aI
    }

    function SI() {
      if (null === XI) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return XI
    }
  },
  7931: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      f: () => KI,
      g: () => AI,
      h: () => cI,
      i: () => yI,
      k: () => XI,
      l: () => aI,
      m: () => GI,
      p: () => uI,
      r: () => TI
    });
    const AI = 5;

    function XI(II) {
      return II === AI
    }

    function aI(II) {
      return [...II.features]
    }
    const KI = 262144,
      SI = 256,
      fI = 256;

    function GI(II) {
      if ("object" !== typeof II || null === II || Array.isArray(II)) return "The pack has no files.";
      const LI = [];
      for (const [eI, AI] of Object.entries(II)) {
        if ("string" !== typeof AI) return `${eI} isn't text.`;
        LI.push({
          path: eI,
          source: AI
        })
      }
      return LI.sort(((II, LI) => yI(II.path, LI.path))),
        function(II) {
          if (0 === II.length) return "The pack has no .wgsl files.";
          if (II.length > SI) return `The pack has more than ${SI} .wgsl files.`;
          const LI = new Set;
          for (const {
              path: eI
            }
            of II) {
            const II = HI(eI);
            if (null !== II) return II;
            if (LI.has(eI)) return `The pack has two files at ${eI}.`;
            LI.add(eI)
          }
          return TI(II) > KI ? `The pack's .wgsl files are over ${KI/1024} KB in total.` : null
        }(LI) ?? LI
    }

    function uI(II) {
      const LI = {};
      for (const eI of II) LI[eI.path] = eI.source;
      return LI
    }

    function yI(II, LI) {
      return II < LI ? -1 : II > LI ? 1 : 0
    }

    function TI(II) {
      const LI = new TextEncoder;
      let eI = 0;
      for (const {
          source: AI
        }
        of II) eI += LI.encode(AI).byteLength;
      return eI
    }

    function HI(II) {
      if (!II.toLowerCase().endsWith(".wgsl")) return `${II} isn't a .wgsl file.`;
      if (II.length > fI) return `A file path is over ${fI} characters.`;
      if (II.includes("\\") || /[\u0000-\u001f]/.test(II)) return `${II} isn't a valid file path.`;
      return II.split("/").some((II => "" === II || "." === II || ".." === II)) ? `${II} isn't a valid file path.` : null
    }
    const vI = /^(.*)\[rot\[([1-4])$/;

    function cI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const AI = new Map;
      LI.forEach(((II, LI) => {
        let {
          numAnimStates: eI,
          animStartIdx: XI
        } = II;
        for (let aI = 1; aI < eI; aI++) AI.set(XI + aI - 1, LI)
      }));
      const XI = Object.entries(II),
        aI = new Map;
      for (const [cI, JI] of XI) {
        const II = vI.exec(cI);
        "1" === II?.[2] && aI.set(II[1], JI + 1)
      }
      const KI = II => {
          const LI = vI.exec(II);
          return LI && aI.has(LI[1]) ? {
            root: LI[1],
            rotation: Number(LI[2]) - 1
          } : null
        },
        SI = new Set(XI.map((II => {
          let [LI] = II;
          return KI(LI)?.root ?? LI
        }))),
        fI = (II, eI) => {
          const AI = II.replace(/_?0$/, "");
          return (LI[eI]?.numAnimStates ?? 0) > 1 && !SI.has(AI) ? AI : II
        },
        GI = new Map;
      for (const [vI, cI] of XI) GI.set(cI, fI(KI(vI)?.root ?? vI, cI));
      const uI = XI.reduce(((II, LI) => {
          let [, eI] = LI;
          return Math.max(II, eI + 1)
        }), 0),
        yI = Array.from({
          length: uI
        }, ((II, LI) => ({
          id: LI + 1,
          rotation: 0
        }))),
        TI = new Map,
        HI = new Map;
      for (const [vI, cI] of XI) {
        const II = KI(vI),
          LI = AI.get(cI);
        if (void 0 !== LI) {
          const eI = GI.get(LI);
          HI.set(vI, {
            name: vI,
            texture: eI,
            kind: "frame"
          }), II && !HI.has(II.root) && HI.set(II.root, {
            name: II.root,
            texture: eI,
            kind: "frame"
          });
          continue
        }
        const eI = GI.get(cI),
          XI = II?.root ?? vI;
        if (eI !== XI && HI.set(XI, {
            name: XI,
            texture: eI,
            kind: "frame"
          }), II) {
          const LI = aI.get(II.root);
          yI[cI] = {
            id: LI,
            rotation: II.rotation
          }, TI.set(eI, LI), HI.set(vI, {
            name: vI,
            texture: eI,
            kind: "rotation"
          })
        } else TI.set(eI, cI + 1)
      }
      for (const vI of TI.keys()) HI.delete(vI);
      for (const [vI, cI] of eI) {
        const II = TI.get(cI);
        void 0 === II || TI.has(vI) || (TI.set(vI, II), HI.delete(vI))
      }
      return {
        named: [...TI].sort(((II, LI) => {
          let [eI] = II, [AI] = LI;
          return eI < AI ? -1 : eI > AI ? 1 : 0
        })).map((II => {
          let [LI, eI] = II;
          return {
            name: LI,
            id: eI
          }
        })),
        aliases: [...HI.values()],
        layers: yI
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);