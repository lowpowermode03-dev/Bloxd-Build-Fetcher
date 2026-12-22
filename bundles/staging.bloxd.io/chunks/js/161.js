export const id = 161;
export const ids = [161, 163, 201, 202, 206];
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
  10144: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      forgetOwnShaderPack: () => dI,
      forgetShaderPackActiveHint: () => MI,
      isOtherApiVersion: () => lI,
      isShaderPackActive: () => WI,
      loadOwnShaderPack: () => zI,
      pageShaderPackValidationVersion: () => nI,
      reconcileStoredShaderPackHint: () => OI,
      removeShaderPack: () => UI,
      removeShaderPackIf: () => sI,
      replaceShaderPack: () => CI,
      restoreOwnShaderPack: () => pI,
      saveShaderPack: () => BI,
      shaderPackNeedsCheck: () => DI,
      storedPackOutcome: () => FI,
      storedShaderPackFiles: () => vI,
      switchShaderPack: () => hI,
      toStoredShaderPack: () => HI
    });
    var AI = eI(7931),
      XI = eI(7926),
      aI = eI(42),
      KI = eI(5717),
      SI = eI(1059),
      fI = eI(5681),
      GI = eI(10150),
      uI = eI(10120);
    const yI = "shaderPackOwn";
    let TI = null;

    function HI(II, LI, eI) {
      return {
        manifest: II.manifest,
        files: (0, AI.p)(II.files),
        validation: LI,
        ...eI && {
          listing: eI
        }
      }
    }

    function vI(II) {
      return Object.keys(II.files).map((LI => ({
        path: LI,
        source: II.files[LI]
      })))
    }
    let cI = Promise.resolve();

    function JI(II) {
      const LI = cI.then(II);
      return cI = LI.catch((() => {})), LI
    }

    function BI(II, LI) {
      return JI((async () => {
        const eI = await wI(II, LI);
        return eI && void 0 === II.preset && await aI.d.removeItem(yI), eI
      }))
    }

    function hI(II, LI) {
      return JI((async () => {
        const eI = await (0, GI.g)(!0);
        return !(null !== eI && void 0 === eI.preset && !await aI.d.setItem(yI, eI)) && (null === II ? (await mI(), !0) : wI(II, LI))
      }))
    }

    function pI(II) {
      return JI((async () => {
        var LI;
        const eI = null !== (LI = await aI.d.getItem(yI)) && void 0 !== LI ? LI : null;
        return null !== eI && await wI(eI, II) ? (await aI.d.removeItem(yI), eI) : null
      }))
    }
    async function zI() {
      var II;
      return null !== (II = await aI.d.getItem(yI)) && void 0 !== II ? II : null
    }

    function dI() {
      return JI((async () => {
        await aI.d.removeItem(yI)
      }))
    }

    function CI(II, LI, eI) {
      return JI((async () => JSON.stringify(await (0, GI.g)()) === JSON.stringify(II) && (null === LI ? (await mI(), !0) : wI(LI, eI))))
    }
    async function wI(II, LI) {
      const eI = await aI.d.setItem(GI.d, II);
      return eI && NI(II, LI), eI
    }
    async function mI() {
      await aI.d.removeItem(GI.d), (0, SI.h)(null)
    }

    function UI() {
      return JI(mI)
    }

    function sI(II) {
      return JI((async () => {
        const LI = await (0, GI.g)(!0);
        return !(null === LI || !II(LI)) && (await mI(), !0)
      }))
    }

    function WI(II, LI) {
      return "active" === FI(II, LI).kind
    }

    function FI(II, LI) {
      var eI;
      if (null === II) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, KI.m)(II)) return {
        kind: "active"
      };
      if (lI(II)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (eI = II.validation) || void 0 === eI ? void 0 : eI.ok) && (II.validation.failedInGame || !II.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === LI) return {
        kind: "none",
        reason: "noCompiler"
      };
      const AI = DI(II, LI);
      return !AI && II.validation.ok ? {
        kind: "active"
      } : void 0 !== II.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: AI ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function lI(II) {
      return !(0, XI.i)(II.manifest.apiVersion)
    }

    function nI(II) {
      return TI ??= II.kN((0, uI.shaderPackTextures)()), TI
    }

    function DI(II, LI) {
      var eI;
      return (null === (eI = II.validation) || void 0 === eI ? void 0 : eI.headerVersion) !== nI(LI)
    }

    function OI(II) {
      return JI((async () => {
        const LI = await (0, GI.g)(!0);
        (null !== II || null !== LI && null !== (0, KI.q)(LI)) && NI(LI, II)
      }))
    }

    function MI() {
      return JI((async () => {
        (0, SI.h)(null)
      }))
    }

    function NI(II, LI) {
      null !== II && WI(II, LI) && !(0, fI.shaderPackPresetTestStopsForcing)(II) ? (0, SI.h)(null !== (0, KI.q)(II) ? "builtIn" : "active") : (0, SI.h)(null)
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