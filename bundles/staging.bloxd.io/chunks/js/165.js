export const id = 165;
export const ids = [165, 167, 206, 207, 210];
export const modules = {
  8871: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK.e,
      e: () => aK,
      h: () => pK.m
    });
    var pK = iK(8877);
    const aK = [!1, !0].flatMap((KK => ["terrain", "liquid", "model", "sky"].map((wK => ({
      strict: KK,
      program: wK
    })))))
  },
  11236: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      forgetOwnShaderPack: () => qK,
      forgetShaderPackActiveHint: () => OK,
      isOtherApiVersion: () => CK,
      isShaderPackActive: () => NK,
      loadOwnShaderPack: () => YK,
      pageShaderPackValidationVersion: () => DK,
      reconcileStoredShaderPackHint: () => MK,
      removeShaderPack: () => HK,
      removeShaderPackIf: () => hK,
      replaceShaderPack: () => gK,
      restoreOwnShaderPack: () => uK,
      saveShaderPack: () => cK,
      shaderPackNeedsCheck: () => JK,
      storedPackOutcome: () => bK,
      storedShaderPackFiles: () => jK,
      switchShaderPack: () => PK,
      toStoredShaderPack: () => sK
    });
    var pK = iK(8877),
      aK = iK(8871),
      AK = iK(36),
      XK = iK(6479),
      VK = iK(1055),
      rK = iK(6438),
      QK = iK(11239),
      WK = iK(11216);
    const UK = "shaderPackOwn";
    let vK = null;

    function sK(KK, wK, iK) {
      return {
        manifest: KK.manifest,
        files: (0, pK.x)(KK.files),
        validation: wK,
        ...iK && {
          listing: iK
        }
      }
    }

    function jK(KK) {
      return Object.keys(KK.files).map((wK => ({
        path: wK,
        source: KK.files[wK]
      })))
    }
    let tK = Promise.resolve();

    function RK(KK) {
      const wK = tK.then(KK);
      return tK = wK.catch((() => {})), wK
    }

    function cK(KK, wK) {
      return RK((async () => {
        const iK = await IK(KK, wK);
        return iK && void 0 === KK.preset && await AK.c.removeItem(UK), iK
      }))
    }

    function PK(KK, wK) {
      return RK((async () => {
        const iK = await (0, QK.g)(!0);
        return !(null !== iK && void 0 === iK.preset && !await AK.c.setItem(UK, iK)) && (null === KK ? (await LK(), !0) : IK(KK, wK))
      }))
    }

    function uK(KK) {
      return RK((async () => {
        var wK;
        const iK = null !== (wK = await AK.c.getItem(UK)) && void 0 !== wK ? wK : null;
        return null !== iK && await IK(iK, KK) ? (await AK.c.removeItem(UK), iK) : null
      }))
    }
    async function YK() {
      var KK;
      return null !== (KK = await AK.c.getItem(UK)) && void 0 !== KK ? KK : null
    }

    function qK() {
      return RK((async () => {
        await AK.c.removeItem(UK)
      }))
    }

    function gK(KK, wK, iK) {
      return RK((async () => JSON.stringify(await (0, QK.g)()) === JSON.stringify(KK) && (null === wK ? (await LK(), !0) : IK(wK, iK))))
    }
    async function IK(KK, wK) {
      const iK = await AK.c.setItem(QK.e, KK);
      return iK && dK(KK, wK), iK
    }
    async function LK() {
      await AK.c.removeItem(QK.e), (0, VK.i)(null)
    }

    function HK() {
      return RK(LK)
    }

    function hK(KK) {
      return RK((async () => {
        const wK = await (0, QK.g)(!0);
        return !(null === wK || !KK(wK)) && (await LK(), !0)
      }))
    }

    function NK(KK, wK) {
      return "active" === bK(KK, wK).kind
    }

    function bK(KK, wK) {
      var iK;
      if (null === KK) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, XK.i)(KK)) return {
        kind: "active"
      };
      if (CK(KK)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (iK = KK.validation) || void 0 === iK ? void 0 : iK.ok) && (KK.validation.failedInGame || !KK.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === wK) return {
        kind: "none",
        reason: "noCompiler"
      };
      const pK = JK(KK, wK);
      return !pK && KK.validation.ok ? {
        kind: "active"
      } : void 0 !== KK.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: pK ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function CK(KK) {
      return !(0, aK.h)(KK.manifest.apiVersion)
    }

    function DK(KK) {
      return vK ??= KK.rM((0, WK.shaderPackTextures)()), vK
    }

    function JK(KK, wK) {
      var iK;
      return (null === (iK = KK.validation) || void 0 === iK ? void 0 : iK.headerVersion) !== DK(wK)
    }

    function MK(KK) {
      return RK((async () => {
        const wK = await (0, QK.g)(!0);
        (null !== KK || null !== wK && null !== (0, XK.k)(wK)) && dK(wK, KK)
      }))
    }

    function OK() {
      return RK((async () => {
        (0, VK.i)(null)
      }))
    }

    function dK(KK, wK) {
      null !== KK && NK(KK, wK) && !(0, rK.shaderPackPresetTestStopsForcing)(KK) ? (0, VK.i)(null !== (0, XK.k)(KK) ? "builtIn" : "active") : (0, VK.i)(null)
    }
  },
  11239: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK,
      g: () => AK
    });
    var pK = iK(36);
    const aK = "shaderPack";
    async function AK() {
      var KK;
      let wK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (KK = await pK.c.getItem(aK, wK)) && void 0 !== KK ? KK : null
    }
  },
  11216: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      shaderPackTextures: () => VK
    });
    var pK = iK(8877);
    let aK = null,
      AK = null;

    function XK() {
      return AK ??= Promise.all([iK.e(102), iK.e(178)]).then((() => iK(44337))).then((KK => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: wK,
          textureNameToIndex: iK,
          textureAnimationData: AK
        } = KK;
        return aK ??= (0, pK.h)(iK, AK, wK), aK
      })), AK
    }

    function VK() {
      if (null === aK) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return aK
    }
  },
  8877: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => vK,
      c: () => VK,
      d: () => XK,
      e: () => pK,
      h: () => tK,
      i: () => UK,
      m: () => aK,
      q: () => AK,
      t: () => QK,
      x: () => WK
    });
    const pK = 5;

    function aK(KK) {
      return KK === pK
    }

    function AK(KK) {
      return [...KK.features]
    }
    const XK = 262144,
      VK = 256,
      rK = 256;

    function QK(KK) {
      if ("object" !== typeof KK || null === KK || Array.isArray(KK)) return "The pack has no files.";
      const wK = [];
      for (const [iK, pK] of Object.entries(KK)) {
        if ("string" !== typeof pK) return `${iK} isn't text.`;
        wK.push({
          path: iK,
          source: pK
        })
      }
      return wK.sort(((KK, wK) => UK(KK.path, wK.path))),
        function(KK) {
          if (0 === KK.length) return "The pack has no .wgsl files.";
          if (KK.length > VK) return `The pack has more than ${VK} .wgsl files.`;
          const wK = new Set;
          for (const {
              path: iK
            }
            of KK) {
            const KK = sK(iK);
            if (null !== KK) return KK;
            if (wK.has(iK)) return `The pack has two files at ${iK}.`;
            wK.add(iK)
          }
          return vK(KK) > XK ? `The pack's .wgsl files are over ${XK/1024} KB in total.` : null
        }(wK) ?? wK
    }

    function WK(KK) {
      const wK = {};
      for (const iK of KK) wK[iK.path] = iK.source;
      return wK
    }

    function UK(KK, wK) {
      return KK < wK ? -1 : KK > wK ? 1 : 0
    }

    function vK(KK) {
      const wK = new TextEncoder;
      let iK = 0;
      for (const {
          source: pK
        }
        of KK) iK += wK.encode(pK).byteLength;
      return iK
    }

    function sK(KK) {
      if (!KK.toLowerCase().endsWith(".wgsl")) return `${KK} isn't a .wgsl file.`;
      if (KK.length > rK) return `A file path is over ${rK} characters.`;
      if (KK.includes("\\") || /[\u0000-\u001f]/.test(KK)) return `${KK} isn't a valid file path.`;
      return KK.split("/").some((KK => "" === KK || "." === KK || ".." === KK)) ? `${KK} isn't a valid file path.` : null
    }
    const jK = /^(.*)\[rot\[([1-4])$/;

    function tK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const pK = new Map;
      wK.forEach(((KK, wK) => {
        let {
          numAnimStates: iK,
          animStartIdx: aK
        } = KK;
        for (let AK = 1; AK < iK; AK++) pK.set(aK + AK - 1, wK)
      }));
      const aK = Object.entries(KK),
        AK = new Map;
      for (const [tK, RK] of aK) {
        const KK = jK.exec(tK);
        "1" === KK?.[2] && AK.set(KK[1], RK + 1)
      }
      const XK = KK => {
          const wK = jK.exec(KK);
          return wK && AK.has(wK[1]) ? {
            root: wK[1],
            rotation: Number(wK[2]) - 1
          } : null
        },
        VK = new Set(aK.map((KK => {
          let [wK] = KK;
          return XK(wK)?.root ?? wK
        }))),
        rK = (KK, iK) => {
          const pK = KK.replace(/_?0$/, "");
          return (wK[iK]?.numAnimStates ?? 0) > 1 && !VK.has(pK) ? pK : KK
        },
        QK = new Map;
      for (const [jK, tK] of aK) QK.set(tK, rK(XK(jK)?.root ?? jK, tK));
      const WK = aK.reduce(((KK, wK) => {
          let [, iK] = wK;
          return Math.max(KK, iK + 1)
        }), 0),
        UK = Array.from({
          length: WK
        }, ((KK, wK) => ({
          id: wK + 1,
          rotation: 0
        }))),
        vK = new Map,
        sK = new Map;
      for (const [jK, tK] of aK) {
        const KK = XK(jK),
          wK = pK.get(tK);
        if (void 0 !== wK) {
          const iK = QK.get(wK);
          sK.set(jK, {
            name: jK,
            texture: iK,
            kind: "frame"
          }), KK && !sK.has(KK.root) && sK.set(KK.root, {
            name: KK.root,
            texture: iK,
            kind: "frame"
          });
          continue
        }
        const iK = QK.get(tK),
          aK = KK?.root ?? jK;
        if (iK !== aK && sK.set(aK, {
            name: aK,
            texture: iK,
            kind: "frame"
          }), KK) {
          const wK = AK.get(KK.root);
          UK[tK] = {
            id: wK,
            rotation: KK.rotation
          }, vK.set(iK, wK), sK.set(jK, {
            name: jK,
            texture: iK,
            kind: "rotation"
          })
        } else vK.set(iK, tK + 1)
      }
      for (const jK of vK.keys()) sK.delete(jK);
      for (const [jK, tK] of iK) {
        const KK = vK.get(tK);
        void 0 === KK || vK.has(jK) || (vK.set(jK, KK), sK.delete(jK))
      }
      return {
        named: [...vK].sort(((KK, wK) => {
          let [iK] = KK, [pK] = wK;
          return iK < pK ? -1 : iK > pK ? 1 : 0
        })).map((KK => {
          let [wK, iK] = KK;
          return {
            name: wK,
            id: iK
          }
        })),
        aliases: [...sK.values()],
        layers: UK
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);