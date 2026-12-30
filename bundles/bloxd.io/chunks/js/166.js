export const id = 166;
export const ids = [166, 168, 207, 208, 211];
export const modules = {
  8816: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD.j,
      e: () => mD,
      i: () => cD.t
    });
    var cD = aD(8818);
    const mD = [!1, !0].flatMap((DD => ["terrain", "liquid", "model", "sky"].map((ED => ({
      strict: DD,
      program: ED
    })))))
  },
  11122: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      forgetOwnShaderPack: () => wD,
      forgetShaderPackActiveHint: () => BD,
      isOtherApiVersion: () => HD,
      isShaderPackActive: () => tD,
      loadOwnShaderPack: () => WD,
      pageShaderPackValidationVersion: () => QD,
      reconcileStoredShaderPackHint: () => qD,
      removeShaderPack: () => ND,
      removeShaderPackIf: () => GD,
      replaceShaderPack: () => MD,
      restoreOwnShaderPack: () => bD,
      saveShaderPack: () => VD,
      shaderPackNeedsCheck: () => rD,
      storedPackOutcome: () => KD,
      storedShaderPackFiles: () => CD,
      switchShaderPack: () => eD,
      toStoredShaderPack: () => SD
    });
    var cD = aD(8818),
      mD = aD(8816),
      kD = aD(44),
      TD = aD(6507),
      vD = aD(1080),
      nD = aD(6470),
      sD = aD(11129),
      ID = aD(11104);
    const uD = "shaderPackOwn";
    let yD = null;

    function SD(DD, ED, aD) {
      return {
        manifest: DD.manifest,
        files: (0, cD.B)(DD.files),
        validation: ED,
        ...aD && {
          listing: aD
        }
      }
    }

    function CD(DD) {
      return Object.keys(DD.files).map((ED => ({
        path: ED,
        source: DD.files[ED]
      })))
    }
    let FD = Promise.resolve();

    function jD(DD) {
      const ED = FD.then(DD);
      return FD = ED.catch((() => {})), ED
    }

    function VD(DD, ED) {
      return jD((async () => {
        const aD = await AD(DD, ED);
        return aD && void 0 === DD.preset && await kD.d.removeItem(uD), aD
      }))
    }

    function eD(DD, ED) {
      return jD((async () => {
        const aD = await (0, sD.g)(!0);
        return !(null !== aD && void 0 === aD.preset && !await kD.d.setItem(uD, aD)) && (null === DD ? (await PD(), !0) : AD(DD, ED))
      }))
    }

    function bD(DD) {
      return jD((async () => {
        var ED;
        const aD = null !== (ED = await kD.d.getItem(uD)) && void 0 !== ED ? ED : null;
        return null !== aD && await AD(aD, DD) ? (await kD.d.removeItem(uD), aD) : null
      }))
    }
    async function WD() {
      var DD;
      return null !== (DD = await kD.d.getItem(uD)) && void 0 !== DD ? DD : null
    }

    function wD() {
      return jD((async () => {
        await kD.d.removeItem(uD)
      }))
    }

    function MD(DD, ED, aD) {
      return jD((async () => JSON.stringify(await (0, sD.g)()) === JSON.stringify(DD) && (null === ED ? (await PD(), !0) : AD(ED, aD))))
    }
    async function AD(DD, ED) {
      const aD = await kD.d.setItem(sD.d, DD);
      return aD && JD(DD, ED), aD
    }
    async function PD() {
      await kD.d.removeItem(sD.d), (0, vD.i)(null)
    }

    function ND() {
      return jD(PD)
    }

    function GD(DD) {
      return jD((async () => {
        const ED = await (0, sD.g)(!0);
        return !(null === ED || !DD(ED)) && (await PD(), !0)
      }))
    }

    function tD(DD, ED) {
      return "active" === KD(DD, ED).kind
    }

    function KD(DD, ED) {
      var aD;
      if (null === DD) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, TD.n)(DD)) return {
        kind: "active"
      };
      if (HD(DD)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (aD = DD.validation) || void 0 === aD ? void 0 : aD.ok) && (DD.validation.failedInGame || !DD.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === ED) return {
        kind: "none",
        reason: "noCompiler"
      };
      const cD = rD(DD, ED);
      return !cD && DD.validation.ok ? {
        kind: "active"
      } : void 0 !== DD.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: cD ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function HD(DD) {
      return !(0, mD.i)(DD.manifest.apiVersion)
    }

    function QD(DD) {
      return yD ??= DD.Aq((0, ID.shaderPackTextures)()), yD
    }

    function rD(DD, ED) {
      var aD;
      return (null === (aD = DD.validation) || void 0 === aD ? void 0 : aD.headerVersion) !== QD(ED)
    }

    function qD(DD) {
      return jD((async () => {
        const ED = await (0, sD.g)(!0);
        (null !== DD || null !== ED && null !== (0, TD.o)(ED)) && JD(ED, DD)
      }))
    }

    function BD() {
      return jD((async () => {
        (0, vD.i)(null)
      }))
    }

    function JD(DD, ED) {
      null !== DD && tD(DD, ED) && !(0, nD.shaderPackPresetTestStopsForcing)(DD) ? (0, vD.i)(null !== (0, TD.o)(DD) ? "builtIn" : "active") : (0, vD.i)(null)
    }
  },
  11129: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD,
      g: () => kD
    });
    var cD = aD(44);
    const mD = "shaderPack";
    async function kD() {
      var DD;
      let ED = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (DD = await cD.d.getItem(mD, ED)) && void 0 !== DD ? DD : null
    }
  },
  11104: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      shaderPackTextures: () => vD
    });
    var cD = aD(8818);
    let mD = null,
      kD = null;

    function TD() {
      return kD ??= Promise.all([aD.e(103), aD.e(102), aD.e(179)]).then((() => aD(44672))).then((DD => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: ED,
          textureNameToIndex: aD,
          textureAnimationData: kD
        } = DD;
        return mD ??= (0, cD.n)(aD, kD, ED), mD
      })), kD
    }

    function vD() {
      if (null === mD) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return mD
    }
  },
  8818: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => ID,
      D: () => yD,
      d: () => vD,
      f: () => TD,
      j: () => cD,
      n: () => FD,
      p: () => uD,
      t: () => mD,
      w: () => kD,
      y: () => sD
    });
    const cD = 5;

    function mD(DD) {
      return DD === cD
    }

    function kD(DD) {
      return [...DD.features]
    }
    const TD = 262144,
      vD = 256,
      nD = 256;

    function sD(DD) {
      if ("object" !== typeof DD || null === DD || Array.isArray(DD)) return "The pack has no files.";
      const ED = [];
      for (const [aD, cD] of Object.entries(DD)) {
        if ("string" !== typeof cD) return `${aD} isn't text.`;
        ED.push({
          path: aD,
          source: cD
        })
      }
      return ED.sort(((DD, ED) => uD(DD.path, ED.path))),
        function(DD) {
          if (0 === DD.length) return "The pack has no .wgsl files.";
          if (DD.length > vD) return `The pack has more than ${vD} .wgsl files.`;
          const ED = new Set;
          for (const {
              path: aD
            }
            of DD) {
            const DD = SD(aD);
            if (null !== DD) return DD;
            if (ED.has(aD)) return `The pack has two files at ${aD}.`;
            ED.add(aD)
          }
          return yD(DD) > TD ? `The pack's .wgsl files are over ${TD/1024} KB in total.` : null
        }(ED) ?? ED
    }

    function ID(DD) {
      const ED = {};
      for (const aD of DD) ED[aD.path] = aD.source;
      return ED
    }

    function uD(DD, ED) {
      return DD < ED ? -1 : DD > ED ? 1 : 0
    }

    function yD(DD) {
      const ED = new TextEncoder;
      let aD = 0;
      for (const {
          source: cD
        }
        of DD) aD += ED.encode(cD).byteLength;
      return aD
    }

    function SD(DD) {
      if (!DD.toLowerCase().endsWith(".wgsl")) return `${DD} isn't a .wgsl file.`;
      if (DD.length > nD) return `A file path is over ${nD} characters.`;
      if (DD.includes("\\") || /[\u0000-\u001f]/.test(DD)) return `${DD} isn't a valid file path.`;
      return DD.split("/").some((DD => "" === DD || "." === DD || ".." === DD)) ? `${DD} isn't a valid file path.` : null
    }
    const CD = /^(.*)\[rot\[([1-4])$/;

    function FD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const cD = new Map;
      ED.forEach(((DD, ED) => {
        let {
          numAnimStates: aD,
          animStartIdx: mD
        } = DD;
        for (let kD = 1; kD < aD; kD++) cD.set(mD + kD - 1, ED)
      }));
      const mD = Object.entries(DD),
        kD = new Map;
      for (const [FD, jD] of mD) {
        const DD = CD.exec(FD);
        "1" === DD?.[2] && kD.set(DD[1], jD + 1)
      }
      const TD = DD => {
          const ED = CD.exec(DD);
          return ED && kD.has(ED[1]) ? {
            root: ED[1],
            rotation: Number(ED[2]) - 1
          } : null
        },
        vD = new Set(mD.map((DD => {
          let [ED] = DD;
          return TD(ED)?.root ?? ED
        }))),
        nD = (DD, aD) => {
          const cD = DD.replace(/_?0$/, "");
          return (ED[aD]?.numAnimStates ?? 0) > 1 && !vD.has(cD) ? cD : DD
        },
        sD = new Map;
      for (const [CD, FD] of mD) sD.set(FD, nD(TD(CD)?.root ?? CD, FD));
      const ID = mD.reduce(((DD, ED) => {
          let [, aD] = ED;
          return Math.max(DD, aD + 1)
        }), 0),
        uD = Array.from({
          length: ID
        }, ((DD, ED) => ({
          id: ED + 1,
          rotation: 0
        }))),
        yD = new Map,
        SD = new Map;
      for (const [CD, FD] of mD) {
        const DD = TD(CD),
          ED = cD.get(FD);
        if (void 0 !== ED) {
          const aD = sD.get(ED);
          SD.set(CD, {
            name: CD,
            texture: aD,
            kind: "frame"
          }), DD && !SD.has(DD.root) && SD.set(DD.root, {
            name: DD.root,
            texture: aD,
            kind: "frame"
          });
          continue
        }
        const aD = sD.get(FD),
          mD = DD?.root ?? CD;
        if (aD !== mD && SD.set(mD, {
            name: mD,
            texture: aD,
            kind: "frame"
          }), DD) {
          const ED = kD.get(DD.root);
          uD[FD] = {
            id: ED,
            rotation: DD.rotation
          }, yD.set(aD, ED), SD.set(CD, {
            name: CD,
            texture: aD,
            kind: "rotation"
          })
        } else yD.set(aD, FD + 1)
      }
      for (const CD of yD.keys()) SD.delete(CD);
      for (const [CD, FD] of aD) {
        const DD = yD.get(FD);
        void 0 === DD || yD.has(CD) || (yD.set(CD, DD), SD.delete(CD))
      }
      return {
        named: [...yD].sort(((DD, ED) => {
          let [aD] = DD, [cD] = ED;
          return aD < cD ? -1 : aD > cD ? 1 : 0
        })).map((DD => {
          let [ED, aD] = DD;
          return {
            name: ED,
            id: aD
          }
        })),
        aliases: [...SD.values()],
        layers: uD
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);