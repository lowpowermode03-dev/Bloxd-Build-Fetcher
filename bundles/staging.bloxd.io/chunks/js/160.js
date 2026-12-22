export const id = 160;
export const ids = [160, 163, 201];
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
  43999: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => CF,
      installListedShaderPack: () => AF
    });
    var EF = yF(7857),
      VF = yF(8022),
      UF = yF(1484),
      ZF = yF(10297),
      pF = yF(8013),
      uF = yF(5835),
      HF = yF(5848),
      NF = yF(10329),
      rF = yF(10322);
    async function AF(FF) {
      const LF = await (0, ZF.loadPageShaderPackCompiler)();
      if (null === LF) return {
        kind: "failed",
        reason: "compiler"
      };
      const yF = await CF(FF, LF);
      return "failed" === yF.kind ? yF : await (0, NF.saveShaderPack)(yF.stored, LF) ? ((0, uF.h)(), (0, HF.noteShaderPackPresetV2Changed)(), yF) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function CF(FF, LF) {
      const yF = await async function(FF) {
        let {
          packId: LF,
          sourceHash: yF
        } = FF;
        try {
          const FF = await fetch(`${UF.clientSideServerUrls.s3Url}/${(0,EF.T)(LF,yF)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!FF.ok) return console.error(`Failed to download shader pack ${LF} (${FF.status})`), null;
          const VF = await FF.json();
          return "object" !== typeof VF || null === VF ? (console.error(`Shader pack ${LF}'s source isn't an object`), null) : VF
        } catch (VF) {
          return console.error(`Failed to download shader pack ${LF}`, VF), null
        }
      }(FF);
      if (null === yF) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: ZF,
        keepCircleShadows: uF
      } = yF;
      if (!(0, pF.m)(ZF)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const HF = (0, VF.v)(yF.files);
      if ("string" === typeof HF) return console.error(`A listed shader pack breaks the pack rules: ${HF}`), {
        kind: "failed",
        reason: "invalid"
      };
      const AF = await (0, rF.h)(LF, HF);
      if (!1 === (null === AF || void 0 === AF ? void 0 : AF.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const CF = {
        manifest: (0, EF.q)(FF, {
          apiVersion: ZF,
          keepCircleShadows: uF
        }),
        files: HF
      };
      return {
        kind: "loaded",
        stored: (0, NF.toStoredShaderPack)(CF, AF, {
          packId: FF.packId,
          sourceHash: FF.sourceHash
        })
      }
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
  10322: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => NF,
      f: () => CF,
      h: () => rF
    });
    var EF = yF(5856),
      VF = yF(10326),
      UF = yF(10329),
      ZF = yF(10313),
      pF = yF(740);
    const uF = 100,
      HF = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function NF(FF) {
      var LF;
      const yF = null !== (LF = FF.warnings) && void 0 !== LF ? LF : [],
        EF = FF.errors.length > 0 && 0 === FF.moreErrors && FF.errors.every((FF => null !== FF.file && HF.some((LF => FF.message.includes(LF))) && yF.some((LF => LF.file === FF.file && LF.line === FF.line))));
      return EF ? {
        forWarnings: EF,
        errors: yF,
        warnings: []
      } : {
        forWarnings: EF,
        errors: FF.errors,
        warnings: yF
      }
    }

    function rF(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, pF.y)();
      return AF(FF, FF.mY(LF, (0, ZF.shaderPackTextures)()), yF, EF)
    }
    async function AF(FF, LF, yF, VF) {
      if (LF.errors.length > 0) return JF(FF, LF.errors, LF);
      const UF = await
      function(FF) {
        return (0, pF.d)(FF, "validate the shader pack")
      }(VF);
      if (!UF) return null;
      if (void 0 !== yF && (0, EF.s)(yF)) return JF(FF, [], LF);
      const ZF = await async function(FF) {
        try {
          return await FF.requestDevice()
        } catch (LF) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", LF), null
        }
      }(UF);
      if (!ZF) return null;
      let uF = !1;
      ZF.lost.then((() => {
        uF = !0
      }));
      try {
        const yF = await Promise.all(LF.validationModules.map((LF => async function(FF, LF, yF) {
          LF.pushErrorScope("validation");
          const EF = LF.createShaderModule({
              code: yF.code
            }),
            VF = LF.popErrorScope(),
            {
              messages: UF
            } = await EF.getCompilationInfo(),
            ZF = UF.filter((FF => "error" === FF.type)).map((LF => FF.mapValidationMessage(yF, LF))),
            pF = await VF;
          pF && 0 === ZF.length && ZF.push({
            file: null,
            line: 0,
            message: pF.message,
            variants: [yF.key]
          });
          return ZF
        }(FF, ZF, LF))));
        return uF ? null : JF(FF, FF.TY(yF.flat()), LF)
      } catch (HF) {
        return console.error("Couldn't validate the shader pack on WebGPU.", HF), null
      } finally {
        ZF.destroy()
      }
    }
    async function CF(FF, LF) {
      var yF, EF;
      let uF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => LF.mY((0, UF.storedShaderPackFiles)(FF), (0, ZF.shaderPackTextures)());
      if (!(0, UF.shaderPackNeedsCheck)(FF, LF) || (0, UF.isOtherApiVersion)(FF) || null !== (yF = FF.validation) && void 0 !== yF && yF.failedInGame) return FF;
      const HF = await AF(LF, uF(), (0, VF.shippedPresetOf)(FF), (0, pF.y)());
      if (!HF) return FF;
      const NF = !1 === (null === (EF = FF.validation) || void 0 === EF ? void 0 : EF.ok) && !FF.validation.fromRecheck,
        rF = {
          ...FF,
          validation: NF ? HF : {
            ...HF,
            fromRecheck: !0
          }
        };
      return await (0, UF.replaceShaderPack)(FF, rF, LF) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), rF
    }

    function JF(FF, LF, yF) {
      return {
        headerVersion: (0, UF.pageShaderPackValidationVersion)(FF),
        ok: 0 === LF.length,
        errors: LF.slice(0, uF),
        moreErrors: Math.max(0, LF.length - uF),
        offInStrict: yF.offInStrict,
        warnings: yF.warnings
      }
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