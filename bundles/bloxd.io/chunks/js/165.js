export const id = 165;
export const ids = [165, 167, 208, 209, 212];
export const modules = {
  8946: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => IC.k,
      h: () => wC,
      k: () => IC.p
    });
    var IC = zC(8952);
    const wC = [!1, !0].flatMap((CC => ["terrain", "liquid", "model", "sky"].map((FC => ({
      strict: CC,
      program: FC
    })))))
  },
  11392: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      forgetOwnShaderPack: () => PC,
      forgetShaderPackActiveHint: () => DC,
      isOtherApiVersion: () => xC,
      isShaderPackActive: () => OC,
      loadOwnShaderPack: () => SC,
      pageShaderPackValidationVersion: () => ZC,
      reconcileStoredShaderPackHint: () => QC,
      removeShaderPack: () => HC,
      removeShaderPackIf: () => RC,
      replaceShaderPack: () => WC,
      restoreOwnShaderPack: () => UC,
      saveShaderPack: () => JC,
      shaderPackNeedsCheck: () => EC,
      storedPackOutcome: () => bC,
      storedShaderPackFiles: () => NC,
      switchShaderPack: () => fC,
      toStoredShaderPack: () => MC
    });
    var IC = zC(8952),
      wC = zC(8946),
      cC = zC(53),
      gC = zC(6623),
      yC = zC(1173),
      kC = zC(6584),
      GC = zC(11401),
      vC = zC(11363);
    const pC = "shaderPackOwn";
    let nC = null;

    function MC(CC, FC, zC) {
      return {
        manifest: CC.manifest,
        files: (0, IC.w)(CC.files),
        validation: FC,
        ...zC && {
          listing: zC
        }
      }
    }

    function NC(CC) {
      return Object.keys(CC.files).map((FC => ({
        path: FC,
        source: CC.files[FC]
      })))
    }
    let iC = Promise.resolve();

    function tC(CC) {
      const FC = iC.then(CC);
      return iC = FC.catch((() => {})), FC
    }

    function JC(CC, FC) {
      return tC((async () => {
        const zC = await VC(CC, FC);
        return zC && void 0 === CC.preset && await cC.h.removeItem(pC), zC
      }))
    }

    function fC(CC, FC) {
      return tC((async () => {
        const zC = await (0, GC.e)(!0);
        return !(null !== zC && void 0 === zC.preset && !await cC.h.setItem(pC, zC)) && (null === CC ? (await aC(), !0) : VC(CC, FC))
      }))
    }

    function UC(CC) {
      return tC((async () => {
        var FC;
        const zC = null !== (FC = await cC.h.getItem(pC)) && void 0 !== FC ? FC : null;
        return null !== zC && await VC(zC, CC) ? (await cC.h.removeItem(pC), zC) : null
      }))
    }
    async function SC() {
      var CC;
      return null !== (CC = await cC.h.getItem(pC)) && void 0 !== CC ? CC : null
    }

    function PC() {
      return tC((async () => {
        await cC.h.removeItem(pC)
      }))
    }

    function WC(CC, FC, zC) {
      return tC((async () => JSON.stringify(await (0, GC.e)()) === JSON.stringify(CC) && (null === FC ? (await aC(), !0) : VC(FC, zC))))
    }
    async function VC(CC, FC) {
      const zC = await cC.h.setItem(GC.c, CC);
      return zC && uC(CC, FC), zC
    }
    async function aC() {
      await cC.h.removeItem(GC.c), (0, yC.i)(null)
    }

    function HC() {
      return tC(aC)
    }

    function RC(CC) {
      return tC((async () => {
        const FC = await (0, GC.e)(!0);
        return !(null === FC || !CC(FC)) && (await aC(), !0)
      }))
    }

    function OC(CC, FC) {
      return "active" === bC(CC, FC).kind
    }

    function bC(CC, FC) {
      var zC;
      if (null === CC) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, gC.k)(CC)) return {
        kind: "active"
      };
      if (xC(CC)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (zC = CC.validation) || void 0 === zC ? void 0 : zC.ok) && (CC.validation.failedInGame || !CC.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === FC) return {
        kind: "none",
        reason: "noCompiler"
      };
      const IC = EC(CC, FC);
      return !IC && CC.validation.ok ? {
        kind: "active"
      } : void 0 !== CC.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: IC ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function xC(CC) {
      return !(0, wC.k)(CC.manifest.apiVersion)
    }

    function ZC(CC) {
      return nC ??= CC.JQ((0, vC.shaderPackTextures)()), nC
    }

    function EC(CC, FC) {
      var zC;
      return (null === (zC = CC.validation) || void 0 === zC ? void 0 : zC.headerVersion) !== ZC(FC)
    }

    function QC(CC) {
      return tC((async () => {
        const FC = await (0, GC.e)(!0);
        (null !== CC || null !== FC && null !== (0, gC.o)(FC)) && uC(FC, CC)
      }))
    }

    function DC() {
      return tC((async () => {
        (0, yC.i)(null)
      }))
    }

    function uC(CC, FC) {
      null !== CC && OC(CC, FC) && !(0, kC.shaderPackPresetTestStopsForcing)(CC) ? (0, yC.i)(null !== (0, gC.o)(CC) ? "builtIn" : "active") : (0, yC.i)(null)
    }
  },
  11401: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      e: () => cC
    });
    var IC = zC(53);
    const wC = "shaderPack";
    async function cC() {
      var CC;
      let FC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (CC = await IC.h.getItem(wC, FC)) && void 0 !== CC ? CC : null
    }
  },
  11363: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      shaderPackTextures: () => yC
    });
    var IC = zC(8952);
    let wC = null,
      cC = null;

    function gC() {
      return cC ??= Promise.all([zC.e(103), zC.e(102), zC.e(179)]).then((() => zC(44631))).then((CC => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: FC,
          textureNameToIndex: zC,
          textureAnimationData: cC
        } = CC;
        return wC ??= (0, IC.l)(zC, cC, FC), wC
      })), cC
    }

    function yC() {
      if (null === wC) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return wC
    }
  },
  8952: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      g: () => gC,
      k: () => IC,
      l: () => tC,
      n: () => nC,
      p: () => wC,
      q: () => cC,
      s: () => vC,
      w: () => pC,
      y: () => MC
    });
    const IC = 5;

    function wC(CC) {
      return CC === IC
    }

    function cC(CC) {
      return [...CC.features]
    }
    const gC = 262144,
      yC = 256,
      kC = 256;

    function GC(CC) {
      if (0 === CC.length) return "The pack has no .wgsl files.";
      if (CC.length > yC) return `The pack has more than ${yC} .wgsl files.`;
      const FC = new Set;
      for (const {
          path: zC
        }
        of CC) {
        const CC = NC(zC);
        if (null !== CC) return CC;
        if (FC.has(zC)) return `The pack has two files at ${zC}.`;
        FC.add(zC)
      }
      return MC(CC) > gC ? `The pack's .wgsl files are over ${gC/1024} KB in total.` : null
    }

    function vC(CC) {
      if ("object" !== typeof CC || null === CC || Array.isArray(CC)) return "The pack has no files.";
      const FC = [];
      for (const [zC, IC] of Object.entries(CC)) {
        if ("string" !== typeof IC) return `${zC} isn't text.`;
        FC.push({
          path: zC,
          source: IC
        })
      }
      return FC.sort(((CC, FC) => nC(CC.path, FC.path))), GC(FC) ?? FC
    }

    function pC(CC) {
      const FC = {};
      for (const zC of CC) FC[zC.path] = zC.source;
      return FC
    }

    function nC(CC, FC) {
      return CC < FC ? -1 : CC > FC ? 1 : 0
    }

    function MC(CC) {
      const FC = new TextEncoder;
      let zC = 0;
      for (const {
          source: IC
        }
        of CC) zC += FC.encode(IC).byteLength;
      return zC
    }

    function NC(CC) {
      if (!CC.toLowerCase().endsWith(".wgsl")) return `${CC} isn't a .wgsl file.`;
      if (CC.length > kC) return `A file path is over ${kC} characters.`;
      if (CC.includes("\\") || /[\u0000-\u001f]/.test(CC)) return `${CC} isn't a valid file path.`;
      return CC.split("/").some((CC => "" === CC || "." === CC || ".." === CC)) ? `${CC} isn't a valid file path.` : null
    }
    const iC = /^(.*)\[rot\[([1-4])$/;

    function tC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const IC = new Map;
      FC.forEach(((CC, FC) => {
        let {
          numAnimStates: zC,
          animStartIdx: wC
        } = CC;
        for (let cC = 1; cC < zC; cC++) IC.set(wC + cC - 1, FC)
      }));
      const wC = Object.entries(CC),
        cC = new Map;
      for (const [NC, tC] of wC) {
        const CC = iC.exec(NC);
        "1" === CC?.[2] && cC.set(CC[1], tC + 1)
      }
      const gC = CC => {
          const FC = iC.exec(CC);
          return FC && cC.has(FC[1]) ? {
            root: FC[1],
            rotation: Number(FC[2]) - 1
          } : null
        },
        yC = new Set(wC.map((CC => {
          let [FC] = CC;
          return gC(FC)?.root ?? FC
        }))),
        kC = (CC, zC) => {
          const IC = CC.replace(/_?0$/, "");
          return (FC[zC]?.numAnimStates ?? 0) > 1 && !yC.has(IC) ? IC : CC
        },
        GC = new Map;
      for (const [NC, iC] of wC) GC.set(iC, kC(gC(NC)?.root ?? NC, iC));
      const vC = wC.reduce(((CC, FC) => {
          let [, zC] = FC;
          return Math.max(CC, zC + 1)
        }), 0),
        pC = Array.from({
          length: vC
        }, ((CC, FC) => ({
          id: FC + 1,
          rotation: 0
        }))),
        nC = new Map,
        MC = new Map;
      for (const [NC, iC] of wC) {
        const CC = gC(NC),
          FC = IC.get(iC);
        if (void 0 !== FC) {
          const zC = GC.get(FC);
          MC.set(NC, {
            name: NC,
            texture: zC,
            kind: "frame"
          }), CC && !MC.has(CC.root) && MC.set(CC.root, {
            name: CC.root,
            texture: zC,
            kind: "frame"
          });
          continue
        }
        const zC = GC.get(iC),
          wC = CC?.root ?? NC;
        if (zC !== wC && MC.set(wC, {
            name: wC,
            texture: zC,
            kind: "frame"
          }), CC) {
          const FC = cC.get(CC.root);
          pC[iC] = {
            id: FC,
            rotation: CC.rotation
          }, nC.set(zC, FC), MC.set(NC, {
            name: NC,
            texture: zC,
            kind: "rotation"
          })
        } else nC.set(zC, iC + 1)
      }
      for (const NC of nC.keys()) MC.delete(NC);
      for (const [NC, iC] of zC) {
        const CC = nC.get(iC);
        void 0 === CC || nC.has(NC) || (nC.set(NC, CC), MC.delete(NC))
      }
      return {
        named: [...nC].sort(((CC, FC) => {
          let [zC] = CC, [IC] = FC;
          return zC < IC ? -1 : zC > IC ? 1 : 0
        })).map((CC => {
          let [FC, zC] = CC;
          return {
            name: FC,
            id: zC
          }
        })),
        aliases: [...MC.values()],
        layers: pC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);