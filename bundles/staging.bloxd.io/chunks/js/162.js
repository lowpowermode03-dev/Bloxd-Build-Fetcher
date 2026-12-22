export const id = 162;
export const ids = [162, 163, 201];
export const modules = {
  8013: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF.j,
      i: () => VF,
      m: () => EF.r
    });
    var EF = yF(8022);
    const VF = [!1, !0].flatMap((FF => ["terrain", "liquid", "model", "sky"].map((LF => ({
      strict: FF,
      program: LF
    })))))
  },
  42202: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      ShaderPackPage: () => CF,
      harnessShaderPackMode: () => bF,
      setHarnessUrlShaderPack: () => eF,
      shaderPackPage: () => GF
    });
    var EF = yF(104),
      VF = (yF(5826), yF(5856)),
      UF = yF(5835),
      ZF = (yF(8013), yF(5824)),
      pF = yF(1017),
      uF = yF(10338),
      HF = yF(5813),
      NF = yF(5848);
    yF(10313);
    const rF = {
        status: "active",
        pack: {
          name: "Low Preset",
          builtIn: "low",
          preset: "low",
          fromTestArm: !0
        }
      },
      AF = {
        status: "none"
      };
    class CF {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
      }
      preload() {
        if (null === this.stored) {
          if ((0, ZF.h)(EF.featureFlags.settings.canUseShaderPacks) && !(0, NF.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), JF().then((FF => {
            FF && (0, pF.i)(null)
          })), this.stored;
          this.prefetchHint() && !(0, pF.e)() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, ZF.e)(EF.featureFlags.settings.canUseShaderPacks)
      }
      async loadActive() {
        const FF = await this.load();
        return "active" !== FF.status ? null : void 0 === FF.pack.builtIn ? FF.pack : null
      }
      async loadActivePreset() {
        const FF = await this.load();
        return "active" === FF.status ? FF.pack : null
      }
      loadAhead() {
        return this.loadOnce()
      }
      load() {
        return !this.taken && (0, UF.d)() && (this.stored = null, this.pagePack = null, this.resolved = null), this.taken = !0, this.loadOnce().then((FF => "active" === FF.status && (0, HF.shaderPackPresetTestDroppedHere)(FF.pack) ? AF : FF))
      }
      hasNone() {
        var FF;
        return "none" === (null === (FF = this.resolved) || void 0 === FF ? void 0 : FF.status)
      }
      presetLabel(FF) {
        var LF, yF;
        return FF && "active" === (null === (LF = this.resolved) || void 0 === LF ? void 0 : LF.status) ? null !== (yF = this.resolved.pack.preset) && void 0 !== yF ? yF : "custom" : "none"
      }
      block(FF) {
        this.resolved = {
          status: "blocked",
          messageKey: FF,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      loadOnce() {
        if (null === this.pagePack) {
          const FF = this.read().catch((FF => (console.error("Failed to load the shader pack", FF), AF))).then((LF => (this.pagePack === FF && (this.resolved = LF), LF)));
          this.pagePack = FF
        }
        return this.pagePack
      }
      compiler() {
        return this.compiling ??= Promise.all([yF.e(104), yF.e(197), yF.e(198), yF.e(205)]).then((() => yF(54538))).then((FF => (FF.prefetchCompiler(), FF))), this.compiling
      }
      async readStored() {
        const FF = await JF();
        if (!FF) return FF;
        const LF = null !== (0, VF.m)(FF);
        void 0 === FF.preset || LF || yF.e(337).then((() => yF(43992))).catch((() => {}));
        return (LF ? yF.e(206).then((() => yF(10329))).then((FF => {
          let {
            reconcileStoredShaderPackHint: LF
          } = FF;
          return () => LF(null)
        })) : this.compiler().then((FF => FF.reconcileHint))).then((async FF => (await this.pagePack, FF()))).catch((FF => {
          console.error("Failed to correct the shader pack hint", FF)
        })), FF
      }
      async read() {
        const FF = await this.preload();
        if (!FF) return (0, NF.shaderPackPresetV2LowHere)() ? rF : null !== null ? null : AF;
        const LF = (0, VF.m)(FF);
        if (null === LF) return (await this.compiler()).compilePagePack(FF);
        if (!await (0, VF.n)(FF)) return AF;
        const {
          name: yF
        } = FF.manifest;
        return {
          status: "active",
          pack: {
            name: yF,
            builtIn: LF,
            ...FF.preset && {
              preset: FF.preset,
              presetCopy: FF
            }
          }
        }
      }
    }
    async function JF() {
      if (!(0, ZF.k)(EF.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const FF = await (0, uF.h)(!0);
        return FF || (0, pF.i)("none"), await (0, NF.startShaderPackPresetV2)(FF), FF
      } catch (FF) {
        return console.error("Failed to read the stored shader pack", FF), (0, pF.i)(null), null
      }
    }
    const GF = new CF;

    function eF(FF, LF) {}

    function bF() {
      return null
    }
  },
  10338: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF,
      h: () => UF
    });
    var EF = yF(36);
    const VF = "shaderPack";
    async function UF() {
      var FF;
      let LF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (FF = await EF.f.getItem(VF, LF)) && void 0 !== FF ? FF : null
    }
  },
  10313: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      shaderPackTextures: () => pF
    });
    var EF = yF(8022);
    let VF = null,
      UF = null;

    function ZF() {
      return UF ??= Promise.all([yF.e(100), yF.e(175)]).then((() => yF(43989))).then((FF => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: LF,
          textureNameToIndex: yF,
          textureAnimationData: UF
        } = FF;
        return VF ??= (0, EF.m)(yF, UF, LF), VF
      })), UF
    }

    function pF() {
      if (null === VF) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return VF
    }
  },
  8022: (FF, LF, yF) => {
    yF.d(LF, {
      B: () => AF,
      e: () => pF,
      f: () => ZF,
      j: () => EF,
      m: () => GF,
      o: () => rF,
      r: () => VF,
      u: () => UF,
      v: () => HF,
      x: () => NF
    });
    const EF = 5;

    function VF(FF) {
      return FF === EF
    }

    function UF(FF) {
      return [...FF.features]
    }
    const ZF = 262144,
      pF = 256,
      uF = 256;

    function HF(FF) {
      if ("object" !== typeof FF || null === FF || Array.isArray(FF)) return "The pack has no files.";
      const LF = [];
      for (const [yF, EF] of Object.entries(FF)) {
        if ("string" !== typeof EF) return `${yF} isn't text.`;
        LF.push({
          path: yF,
          source: EF
        })
      }
      return LF.sort(((FF, LF) => rF(FF.path, LF.path))),
        function(FF) {
          if (0 === FF.length) return "The pack has no .wgsl files.";
          if (FF.length > pF) return `The pack has more than ${pF} .wgsl files.`;
          const LF = new Set;
          for (const {
              path: yF
            }
            of FF) {
            const FF = CF(yF);
            if (null !== FF) return FF;
            if (LF.has(yF)) return `The pack has two files at ${yF}.`;
            LF.add(yF)
          }
          return AF(FF) > ZF ? `The pack's .wgsl files are over ${ZF/1024} KB in total.` : null
        }(LF) ?? LF
    }

    function NF(FF) {
      const LF = {};
      for (const yF of FF) LF[yF.path] = yF.source;
      return LF
    }

    function rF(FF, LF) {
      return FF < LF ? -1 : FF > LF ? 1 : 0
    }

    function AF(FF) {
      const LF = new TextEncoder;
      let yF = 0;
      for (const {
          source: EF
        }
        of FF) yF += LF.encode(EF).byteLength;
      return yF
    }

    function CF(FF) {
      if (!FF.toLowerCase().endsWith(".wgsl")) return `${FF} isn't a .wgsl file.`;
      if (FF.length > uF) return `A file path is over ${uF} characters.`;
      if (FF.includes("\\") || /[\u0000-\u001f]/.test(FF)) return `${FF} isn't a valid file path.`;
      return FF.split("/").some((FF => "" === FF || "." === FF || ".." === FF)) ? `${FF} isn't a valid file path.` : null
    }
    const JF = /^(.*)\[rot\[([1-4])$/;

    function GF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const EF = new Map;
      LF.forEach(((FF, LF) => {
        let {
          numAnimStates: yF,
          animStartIdx: VF
        } = FF;
        for (let UF = 1; UF < yF; UF++) EF.set(VF + UF - 1, LF)
      }));
      const VF = Object.entries(FF),
        UF = new Map;
      for (const [GF, eF] of VF) {
        const FF = JF.exec(GF);
        "1" === FF?.[2] && UF.set(FF[1], eF + 1)
      }
      const ZF = FF => {
          const LF = JF.exec(FF);
          return LF && UF.has(LF[1]) ? {
            root: LF[1],
            rotation: Number(LF[2]) - 1
          } : null
        },
        pF = new Set(VF.map((FF => {
          let [LF] = FF;
          return ZF(LF)?.root ?? LF
        }))),
        uF = (FF, yF) => {
          const EF = FF.replace(/_?0$/, "");
          return (LF[yF]?.numAnimStates ?? 0) > 1 && !pF.has(EF) ? EF : FF
        },
        HF = new Map;
      for (const [JF, GF] of VF) HF.set(GF, uF(ZF(JF)?.root ?? JF, GF));
      const NF = VF.reduce(((FF, LF) => {
          let [, yF] = LF;
          return Math.max(FF, yF + 1)
        }), 0),
        rF = Array.from({
          length: NF
        }, ((FF, LF) => ({
          id: LF + 1,
          rotation: 0
        }))),
        AF = new Map,
        CF = new Map;
      for (const [JF, GF] of VF) {
        const FF = ZF(JF),
          LF = EF.get(GF);
        if (void 0 !== LF) {
          const yF = HF.get(LF);
          CF.set(JF, {
            name: JF,
            texture: yF,
            kind: "frame"
          }), FF && !CF.has(FF.root) && CF.set(FF.root, {
            name: FF.root,
            texture: yF,
            kind: "frame"
          });
          continue
        }
        const yF = HF.get(GF),
          VF = FF?.root ?? JF;
        if (yF !== VF && CF.set(VF, {
            name: VF,
            texture: yF,
            kind: "frame"
          }), FF) {
          const LF = UF.get(FF.root);
          rF[GF] = {
            id: LF,
            rotation: FF.rotation
          }, AF.set(yF, LF), CF.set(JF, {
            name: JF,
            texture: yF,
            kind: "rotation"
          })
        } else AF.set(yF, GF + 1)
      }
      for (const JF of AF.keys()) CF.delete(JF);
      for (const [JF, GF] of yF) {
        const FF = AF.get(GF);
        void 0 === FF || AF.has(JF) || (AF.set(JF, FF), CF.delete(JF))
      }
      return {
        named: [...AF].sort(((FF, LF) => {
          let [yF] = FF, [EF] = LF;
          return yF < EF ? -1 : yF > EF ? 1 : 0
        })).map((FF => {
          let [LF, yF] = FF;
          return {
            name: LF,
            id: yF
          }
        })),
        aliases: [...CF.values()],
        layers: rF
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);