export const id = 165;
export const ids = [165, 167, 208, 209, 212];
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
  11263: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      forgetOwnShaderPack: () => fU,
      forgetShaderPackActiveHint: () => uU,
      isOtherApiVersion: () => ZU,
      isShaderPackActive: () => PU,
      loadOwnShaderPack: () => TU,
      pageShaderPackValidationVersion: () => xU,
      reconcileStoredShaderPackHint: () => BU,
      removeShaderPack: () => RU,
      removeShaderPackIf: () => FU,
      replaceShaderPack: () => WU,
      restoreOwnShaderPack: () => rU,
      saveShaderPack: () => bU,
      shaderPackNeedsCheck: () => zU,
      storedPackOutcome: () => IU,
      storedShaderPackFiles: () => MU,
      switchShaderPack: () => CU,
      toStoredShaderPack: () => nU
    });
    var EU = aU(8907),
      cU = aU(8898),
      XU = aU(43),
      dU = aU(6620),
      HU = aU(1135),
      sU = aU(6586),
      hU = aU(11270),
      DU = aU(11237);
    const vU = "shaderPackOwn";
    let AU = null;

    function nU(UU, pU, aU) {
      return {
        manifest: UU.manifest,
        files: (0, EU.x)(UU.files),
        validation: pU,
        ...aU && {
          listing: aU
        }
      }
    }

    function MU(UU) {
      return Object.keys(UU.files).map((pU => ({
        path: pU,
        source: UU.files[pU]
      })))
    }
    let KU = Promise.resolve();

    function VU(UU) {
      const pU = KU.then(UU);
      return KU = pU.catch((() => {})), pU
    }

    function bU(UU, pU) {
      return VU((async () => {
        const aU = await qU(UU, pU);
        return aU && void 0 === UU.preset && await XU.f.removeItem(vU), aU
      }))
    }

    function CU(UU, pU) {
      return VU((async () => {
        const aU = await (0, hU.e)(!0);
        return !(null !== aU && void 0 === aU.preset && !await XU.f.setItem(vU, aU)) && (null === UU ? (await lU(), !0) : qU(UU, pU))
      }))
    }

    function rU(UU) {
      return VU((async () => {
        var pU;
        const aU = null !== (pU = await XU.f.getItem(vU)) && void 0 !== pU ? pU : null;
        return null !== aU && await qU(aU, UU) ? (await XU.f.removeItem(vU), aU) : null
      }))
    }
    async function TU() {
      var UU;
      return null !== (UU = await XU.f.getItem(vU)) && void 0 !== UU ? UU : null
    }

    function fU() {
      return VU((async () => {
        await XU.f.removeItem(vU)
      }))
    }

    function WU(UU, pU, aU) {
      return VU((async () => JSON.stringify(await (0, hU.e)()) === JSON.stringify(UU) && (null === pU ? (await lU(), !0) : qU(pU, aU))))
    }
    async function qU(UU, pU) {
      const aU = await XU.f.setItem(hU.c, UU);
      return aU && YU(UU, pU), aU
    }
    async function lU() {
      await XU.f.removeItem(hU.c), (0, HU.f)(null)
    }

    function RU() {
      return VU(lU)
    }

    function FU(UU) {
      return VU((async () => {
        const pU = await (0, hU.e)(!0);
        return !(null === pU || !UU(pU)) && (await lU(), !0)
      }))
    }

    function PU(UU, pU) {
      return "active" === IU(UU, pU).kind
    }

    function IU(UU, pU) {
      var aU;
      if (null === UU) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, dU.k)(UU)) return {
        kind: "active"
      };
      if (ZU(UU)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (aU = UU.validation) || void 0 === aU ? void 0 : aU.ok) && (UU.validation.failedInGame || !UU.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === pU) return {
        kind: "none",
        reason: "noCompiler"
      };
      const EU = zU(UU, pU);
      return !EU && UU.validation.ok ? {
        kind: "active"
      } : void 0 !== UU.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: EU ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function ZU(UU) {
      return !(0, cU.j)(UU.manifest.apiVersion)
    }

    function xU(UU) {
      return AU ??= UU.vx((0, DU.shaderPackTextures)()), AU
    }

    function zU(UU, pU) {
      var aU;
      return (null === (aU = UU.validation) || void 0 === aU ? void 0 : aU.headerVersion) !== xU(pU)
    }

    function BU(UU) {
      return VU((async () => {
        const pU = await (0, hU.e)(!0);
        (null !== UU || null !== pU && null !== (0, dU.o)(pU)) && YU(pU, UU)
      }))
    }

    function uU() {
      return VU((async () => {
        (0, HU.f)(null)
      }))
    }

    function YU(UU, pU) {
      null !== UU && PU(UU, pU) && !(0, sU.shaderPackPresetTestStopsForcing)(UU) ? (0, HU.f)(null !== (0, dU.o)(UU) ? "builtIn" : "active") : (0, HU.f)(null)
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