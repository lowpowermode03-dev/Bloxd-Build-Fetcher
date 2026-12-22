export const id = 160;
export const ids = [160, 163, 201];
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
  43836: (II, LI, eI) => {
    eI.d(LI, {
      d: () => HI,
      installListedShaderPack: () => TI
    });
    var AI = eI(7750),
      XI = eI(7931),
      aI = eI(1451),
      KI = eI(10102),
      SI = eI(7926),
      fI = eI(5704),
      GI = eI(5715),
      uI = eI(10144),
      yI = eI(10136);
    async function TI(II) {
      const LI = await (0, KI.loadPageShaderPackCompiler)();
      if (null === LI) return {
        kind: "failed",
        reason: "compiler"
      };
      const eI = await HI(II, LI);
      return "failed" === eI.kind ? eI : await (0, uI.saveShaderPack)(eI.stored, LI) ? ((0, fI.d)(), (0, GI.noteShaderPackPresetV2Changed)(), eI) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function HI(II, LI) {
      const eI = await async function(II) {
        let {
          packId: LI,
          sourceHash: eI
        } = II;
        try {
          const II = await fetch(`${aI.clientSideServerUrls.s3Url}/${(0,AI.R)(LI,eI)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!II.ok) return console.error(`Failed to download shader pack ${LI} (${II.status})`), null;
          const XI = await II.json();
          return "object" !== typeof XI || null === XI ? (console.error(`Shader pack ${LI}'s source isn't an object`), null) : XI
        } catch (XI) {
          return console.error(`Failed to download shader pack ${LI}`, XI), null
        }
      }(II);
      if (null === eI) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: KI,
        keepCircleShadows: fI
      } = eI;
      if (!(0, SI.i)(KI)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const GI = (0, XI.m)(eI.files);
      if ("string" === typeof GI) return console.error(`A listed shader pack breaks the pack rules: ${GI}`), {
        kind: "failed",
        reason: "invalid"
      };
      const TI = await (0, yI.i)(LI, GI);
      if (!1 === (null === TI || void 0 === TI ? void 0 : TI.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const HI = {
        manifest: (0, AI.p)(II, {
          apiVersion: KI,
          keepCircleShadows: fI
        }),
        files: GI
      };
      return {
        kind: "loaded",
        stored: (0, uI.toStoredShaderPack)(HI, TI, {
          packId: II.packId,
          sourceHash: II.sourceHash
        })
      }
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
  10136: (II, LI, eI) => {
    eI.d(LI, {
      d: () => uI,
      e: () => HI,
      i: () => yI
    });
    var AI = eI(5717),
      XI = eI(10140),
      aI = eI(10144),
      KI = eI(10120),
      SI = eI(769);
    const fI = 100,
      GI = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function uI(II) {
      var LI;
      const eI = null !== (LI = II.warnings) && void 0 !== LI ? LI : [],
        AI = II.errors.length > 0 && 0 === II.moreErrors && II.errors.every((II => null !== II.file && GI.some((LI => II.message.includes(LI))) && eI.some((LI => LI.file === II.file && LI.line === II.line))));
      return AI ? {
        forWarnings: AI,
        errors: eI,
        warnings: []
      } : {
        forWarnings: AI,
        errors: II.errors,
        warnings: eI
      }
    }

    function yI(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, SI.u)();
      return TI(II, II.Bx(LI, (0, KI.shaderPackTextures)()), eI, AI)
    }
    async function TI(II, LI, eI, XI) {
      if (LI.errors.length > 0) return vI(II, LI.errors, LI);
      const aI = await
      function(II) {
        return (0, SI.b)(II, "validate the shader pack")
      }(XI);
      if (!aI) return null;
      if (void 0 !== eI && (0, AI.z)(eI)) return vI(II, [], LI);
      const KI = await async function(II) {
        try {
          return await II.requestDevice()
        } catch (LI) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", LI), null
        }
      }(aI);
      if (!KI) return null;
      let fI = !1;
      KI.lost.then((() => {
        fI = !0
      }));
      try {
        const eI = await Promise.all(LI.validationModules.map((LI => async function(II, LI, eI) {
          LI.pushErrorScope("validation");
          const AI = LI.createShaderModule({
              code: eI.code
            }),
            XI = LI.popErrorScope(),
            {
              messages: aI
            } = await AI.getCompilationInfo(),
            KI = aI.filter((II => "error" === II.type)).map((LI => II.mapValidationMessage(eI, LI))),
            SI = await XI;
          SI && 0 === KI.length && KI.push({
            file: null,
            line: 0,
            message: SI.message,
            variants: [eI.key]
          });
          return KI
        }(II, KI, LI))));
        return fI ? null : vI(II, II.Cx(eI.flat()), LI)
      } catch (GI) {
        return console.error("Couldn't validate the shader pack on WebGPU.", GI), null
      } finally {
        KI.destroy()
      }
    }
    async function HI(II, LI) {
      var eI, AI;
      let fI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => LI.Bx((0, aI.storedShaderPackFiles)(II), (0, KI.shaderPackTextures)());
      if (!(0, aI.shaderPackNeedsCheck)(II, LI) || (0, aI.isOtherApiVersion)(II) || null !== (eI = II.validation) && void 0 !== eI && eI.failedInGame) return II;
      const GI = await TI(LI, fI(), (0, XI.shippedPresetOf)(II), (0, SI.u)());
      if (!GI) return II;
      const uI = !1 === (null === (AI = II.validation) || void 0 === AI ? void 0 : AI.ok) && !II.validation.fromRecheck,
        yI = {
          ...II,
          validation: uI ? GI : {
            ...GI,
            fromRecheck: !0
          }
        };
      return await (0, aI.replaceShaderPack)(II, yI, LI) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), yI
    }

    function vI(II, LI, eI) {
      return {
        headerVersion: (0, aI.pageShaderPackValidationVersion)(II),
        ok: 0 === LI.length,
        errors: LI.slice(0, fI),
        moreErrors: Math.max(0, LI.length - fI),
        offInStrict: eI.offInStrict,
        warnings: eI.warnings
      }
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