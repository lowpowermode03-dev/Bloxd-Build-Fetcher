export const id = 161;
export const ids = [161, 163, 201, 202, 206];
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
  10329: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      forgetOwnShaderPack: () => wF,
      forgetShaderPackActiveHint: () => DF,
      isOtherApiVersion: () => kF,
      isShaderPackActive: () => tF,
      loadOwnShaderPack: () => MF,
      pageShaderPackValidationVersion: () => PF,
      reconcileStoredShaderPackHint: () => IF,
      removeShaderPack: () => gF,
      removeShaderPackIf: () => fF,
      replaceShaderPack: () => aF,
      restoreOwnShaderPack: () => QF,
      saveShaderPack: () => bF,
      shaderPackNeedsCheck: () => nF,
      storedPackOutcome: () => XF,
      storedShaderPackFiles: () => JF,
      switchShaderPack: () => vF,
      toStoredShaderPack: () => CF
    });
    var EF = yF(8022),
      VF = yF(8013),
      UF = yF(36),
      ZF = yF(5856),
      pF = yF(1017),
      uF = yF(5813),
      HF = yF(10338),
      NF = yF(10313);
    const rF = "shaderPackOwn";
    let AF = null;

    function CF(FF, LF, yF) {
      return {
        manifest: FF.manifest,
        files: (0, EF.x)(FF.files),
        validation: LF,
        ...yF && {
          listing: yF
        }
      }
    }

    function JF(FF) {
      return Object.keys(FF.files).map((LF => ({
        path: LF,
        source: FF.files[LF]
      })))
    }
    let GF = Promise.resolve();

    function eF(FF) {
      const LF = GF.then(FF);
      return GF = LF.catch((() => {})), LF
    }

    function bF(FF, LF) {
      return eF((async () => {
        const yF = await RF(FF, LF);
        return yF && void 0 === FF.preset && await UF.f.removeItem(rF), yF
      }))
    }

    function vF(FF, LF) {
      return eF((async () => {
        const yF = await (0, HF.h)(!0);
        return !(null !== yF && void 0 === yF.preset && !await UF.f.setItem(rF, yF)) && (null === FF ? (await qF(), !0) : RF(FF, LF))
      }))
    }

    function QF(FF) {
      return eF((async () => {
        var LF;
        const yF = null !== (LF = await UF.f.getItem(rF)) && void 0 !== LF ? LF : null;
        return null !== yF && await RF(yF, FF) ? (await UF.f.removeItem(rF), yF) : null
      }))
    }
    async function MF() {
      var FF;
      return null !== (FF = await UF.f.getItem(rF)) && void 0 !== FF ? FF : null
    }

    function wF() {
      return eF((async () => {
        await UF.f.removeItem(rF)
      }))
    }

    function aF(FF, LF, yF) {
      return eF((async () => JSON.stringify(await (0, HF.h)()) === JSON.stringify(FF) && (null === LF ? (await qF(), !0) : RF(LF, yF))))
    }
    async function RF(FF, LF) {
      const yF = await UF.f.setItem(HF.e, FF);
      return yF && WF(FF, LF), yF
    }
    async function qF() {
      await UF.f.removeItem(HF.e), (0, pF.i)(null)
    }

    function gF() {
      return eF(qF)
    }

    function fF(FF) {
      return eF((async () => {
        const LF = await (0, HF.h)(!0);
        return !(null === LF || !FF(LF)) && (await qF(), !0)
      }))
    }

    function tF(FF, LF) {
      return "active" === XF(FF, LF).kind
    }

    function XF(FF, LF) {
      var yF;
      if (null === FF) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, ZF.l)(FF)) return {
        kind: "active"
      };
      if (kF(FF)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (yF = FF.validation) || void 0 === yF ? void 0 : yF.ok) && (FF.validation.failedInGame || !FF.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === LF) return {
        kind: "none",
        reason: "noCompiler"
      };
      const EF = nF(FF, LF);
      return !EF && FF.validation.ok ? {
        kind: "active"
      } : void 0 !== FF.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: EF ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function kF(FF) {
      return !(0, VF.m)(FF.manifest.apiVersion)
    }

    function PF(FF) {
      return AF ??= FF.YK((0, NF.shaderPackTextures)()), AF
    }

    function nF(FF, LF) {
      var yF;
      return (null === (yF = FF.validation) || void 0 === yF ? void 0 : yF.headerVersion) !== PF(LF)
    }

    function IF(FF) {
      return eF((async () => {
        const LF = await (0, HF.h)(!0);
        (null !== FF || null !== LF && null !== (0, ZF.m)(LF)) && WF(LF, FF)
      }))
    }

    function DF() {
      return eF((async () => {
        (0, pF.i)(null)
      }))
    }

    function WF(FF, LF) {
      null !== FF && tF(FF, LF) && !(0, uF.shaderPackPresetTestStopsForcing)(FF) ? (0, pF.i)(null !== (0, ZF.m)(FF) ? "builtIn" : "active") : (0, pF.i)(null)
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