export const id = 164;
export const ids = [164, 167, 208];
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
  44857: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => nU,
      installListedShaderPack: () => AU
    });
    var EU = aU(11153),
      cU = aU(8907),
      XU = aU(1577),
      dU = aU(11217),
      HU = aU(8898),
      sU = aU(6604),
      hU = aU(6617),
      DU = aU(11263),
      vU = aU(11252);
    async function AU(UU) {
      const pU = await (0, dU.loadPageShaderPackCompiler)();
      if (null === pU) return {
        kind: "failed",
        reason: "compiler"
      };
      const aU = await nU(UU, pU);
      return "failed" === aU.kind ? aU : await (0, DU.saveShaderPack)(aU.stored, pU) ? ((0, sU.d)(), (0, hU.noteShaderPackPresetV2Changed)(), aU) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function nU(UU, pU) {
      const aU = await MU(UU);
      if (null === aU) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: XU,
        keepCircleShadows: dU
      } = aU;
      if (!(0, HU.j)(XU)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const sU = (0, cU.u)(aU.files);
      if ("string" === typeof sU) return console.error(`A listed shader pack breaks the pack rules: ${sU}`), {
        kind: "failed",
        reason: "invalid"
      };
      const hU = await (0, vU.g)(pU, sU);
      if (!1 === (null === hU || void 0 === hU ? void 0 : hU.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const AU = {
        manifest: (0, EU.t)(UU, {
          apiVersion: XU,
          keepCircleShadows: dU
        }),
        files: sU
      };
      return {
        kind: "loaded",
        stored: (0, DU.toStoredShaderPack)(AU, hU, {
          packId: UU.packId,
          sourceHash: UU.sourceHash
        })
      }
    }
    async function MU(UU) {
      let {
        packId: pU,
        sourceHash: aU
      } = UU;
      try {
        const UU = await fetch(`${XU.clientSideServerUrls.s3Url}/${(0,EU.Q)(pU,aU)}`, {
          headers: {
            Accept: "application/json"
          }
        });
        if (!UU.ok) return console.error(`Failed to download shader pack ${pU} (${UU.status})`), null;
        const cU = await UU.json();
        return "object" !== typeof cU || null === cU ? (console.error(`Shader pack ${pU}'s source isn't an object`), null) : cU
      } catch (cU) {
        return console.error(`Failed to download shader pack ${pU}`, cU), null
      }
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
  11252: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => DU,
      e: () => nU,
      g: () => vU
    });
    var EU = aU(6620),
      cU = aU(11259),
      XU = aU(11263),
      dU = aU(11237),
      HU = aU(829);
    const sU = 100,
      hU = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function DU(UU) {
      var pU;
      const aU = null !== (pU = UU.warnings) && void 0 !== pU ? pU : [],
        EU = UU.errors.length > 0 && 0 === UU.moreErrors && UU.errors.every((UU => null !== UU.file && hU.some((pU => UU.message.includes(pU))) && aU.some((pU => pU.file === UU.file && pU.line === UU.line))));
      return EU ? {
        forWarnings: EU,
        errors: aU,
        warnings: []
      } : {
        forWarnings: EU,
        errors: UU.errors,
        warnings: aU
      }
    }

    function vU(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, HU.E)();
      return AU(UU, UU.yN(pU, (0, dU.shaderPackTextures)()), aU, EU)
    }
    async function AU(UU, pU, aU, cU) {
      if (pU.errors.length > 0) return MU(UU, pU.errors, pU);
      const XU = await KU(cU);
      if (!XU) return null;
      if (void 0 !== aU && (0, EU.s)(aU)) return MU(UU, [], pU);
      const dU = await VU(XU);
      if (!dU) return null;
      let HU = !1;
      dU.lost.then((() => {
        HU = !0
      }));
      try {
        const aU = await Promise.all(pU.validationModules.map((pU => bU(UU, dU, pU))));
        return HU ? null : MU(UU, UU.kN(aU.flat()), pU)
      } catch (sU) {
        return console.error("Couldn't validate the shader pack on WebGPU.", sU), null
      } finally {
        dU.destroy()
      }
    }
    async function nU(UU, pU) {
      var aU, EU;
      let sU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => pU.yN((0, XU.storedShaderPackFiles)(UU), (0, dU.shaderPackTextures)());
      if (!(0, XU.shaderPackNeedsCheck)(UU, pU) || (0, XU.isOtherApiVersion)(UU) || null !== (aU = UU.validation) && void 0 !== aU && aU.failedInGame) return UU;
      const hU = await AU(pU, sU(), (0, cU.shippedPresetOf)(UU), (0, HU.E)());
      if (!hU) return UU;
      const DU = !1 === (null === (EU = UU.validation) || void 0 === EU ? void 0 : EU.ok) && !UU.validation.fromRecheck,
        vU = {
          ...UU,
          validation: DU ? hU : {
            ...hU,
            fromRecheck: !0
          }
        };
      return await (0, XU.replaceShaderPack)(UU, vU, pU) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), vU
    }

    function MU(UU, pU, aU) {
      return {
        headerVersion: (0, XU.pageShaderPackValidationVersion)(UU),
        ok: 0 === pU.length,
        errors: pU.slice(0, sU),
        moreErrors: Math.max(0, pU.length - sU),
        offInStrict: aU.offInStrict,
        warnings: aU.warnings
      }
    }

    function KU(UU) {
      return (0, HU.d)(UU, "validate the shader pack")
    }
    async function VU(UU) {
      try {
        return await UU.requestDevice()
      } catch (pU) {
        return console.error("Couldn't get a WebGPU device to validate the shader pack.", pU), null
      }
    }
    async function bU(UU, pU, aU) {
      pU.pushErrorScope("validation");
      const EU = pU.createShaderModule({
          code: aU.code
        }),
        cU = pU.popErrorScope(),
        {
          messages: XU
        } = await EU.getCompilationInfo(),
        dU = XU.filter((UU => "error" === UU.type)).map((pU => UU.mapValidationMessage(aU, pU))),
        HU = await cU;
      return HU && 0 === dU.length && dU.push({
        file: null,
        line: 0,
        message: HU.message,
        variants: [aU.key]
      }), dU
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