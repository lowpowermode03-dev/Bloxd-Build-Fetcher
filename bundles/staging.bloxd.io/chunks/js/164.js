export const id = 164;
export const ids = [164, 166, 205, 206, 209];
export const modules = {
  8598: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ.h,
      h: () => sZ,
      k: () => aZ.q
    });
    var aZ = QZ(8604);
    const sZ = [!1, !0].flatMap((ZZ => ["terrain", "liquid", "model", "sky"].map((fZ => ({
      strict: ZZ,
      program: fZ
    })))))
  },
  10893: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      forgetOwnShaderPack: () => JZ,
      forgetShaderPackActiveHint: () => tZ,
      isOtherApiVersion: () => MZ,
      isShaderPackActive: () => LZ,
      loadOwnShaderPack: () => nZ,
      pageShaderPackValidationVersion: () => XZ,
      reconcileStoredShaderPackHint: () => EZ,
      removeShaderPack: () => WZ,
      removeShaderPackIf: () => SZ,
      replaceShaderPack: () => cZ,
      restoreOwnShaderPack: () => oZ,
      saveShaderPack: () => zZ,
      shaderPackNeedsCheck: () => dZ,
      storedPackOutcome: () => eZ,
      storedShaderPackFiles: () => vZ,
      switchShaderPack: () => hZ,
      toStoredShaderPack: () => KZ
    });
    var aZ = QZ(8604),
      sZ = QZ(8598),
      GZ = QZ(34),
      pZ = QZ(6268),
      yZ = QZ(1093),
      rZ = QZ(6233),
      NZ = QZ(10897),
      gZ = QZ(10859);
    const IZ = "shaderPackOwn";
    let CZ = null;

    function KZ(ZZ, fZ, QZ) {
      return {
        manifest: ZZ.manifest,
        files: (0, aZ.y)(ZZ.files),
        validation: fZ,
        ...QZ && {
          listing: QZ
        }
      }
    }

    function vZ(ZZ) {
      return Object.keys(ZZ.files).map((fZ => ({
        path: fZ,
        source: ZZ.files[fZ]
      })))
    }
    let uZ = Promise.resolve();

    function qZ(ZZ) {
      const fZ = uZ.then(ZZ);
      return uZ = fZ.catch((() => {})), fZ
    }

    function zZ(ZZ, fZ) {
      return qZ((async () => {
        const QZ = await bZ(ZZ, fZ);
        return QZ && void 0 === ZZ.preset && await GZ.g.removeItem(IZ), QZ
      }))
    }

    function hZ(ZZ, fZ) {
      return qZ((async () => {
        const QZ = await (0, NZ.c)(!0);
        return !(null !== QZ && void 0 === QZ.preset && !await GZ.g.setItem(IZ, QZ)) && (null === ZZ ? (await AZ(), !0) : bZ(ZZ, fZ))
      }))
    }

    function oZ(ZZ) {
      return qZ((async () => {
        var fZ;
        const QZ = null !== (fZ = await GZ.g.getItem(IZ)) && void 0 !== fZ ? fZ : null;
        return null !== QZ && await bZ(QZ, ZZ) ? (await GZ.g.removeItem(IZ), QZ) : null
      }))
    }
    async function nZ() {
      var ZZ;
      return null !== (ZZ = await GZ.g.getItem(IZ)) && void 0 !== ZZ ? ZZ : null
    }

    function JZ() {
      return qZ((async () => {
        await GZ.g.removeItem(IZ)
      }))
    }

    function cZ(ZZ, fZ, QZ) {
      return qZ((async () => JSON.stringify(await (0, NZ.c)()) === JSON.stringify(ZZ) && (null === fZ ? (await AZ(), !0) : bZ(fZ, QZ))))
    }
    async function bZ(ZZ, fZ) {
      const QZ = await GZ.g.setItem(NZ.b, ZZ);
      return QZ && iZ(ZZ, fZ), QZ
    }
    async function AZ() {
      await GZ.g.removeItem(NZ.b), (0, yZ.h)(null)
    }

    function WZ() {
      return qZ(AZ)
    }

    function SZ(ZZ) {
      return qZ((async () => {
        const fZ = await (0, NZ.c)(!0);
        return !(null === fZ || !ZZ(fZ)) && (await AZ(), !0)
      }))
    }

    function LZ(ZZ, fZ) {
      return "active" === eZ(ZZ, fZ).kind
    }

    function eZ(ZZ, fZ) {
      var QZ;
      if (null === ZZ) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, pZ.j)(ZZ)) return {
        kind: "active"
      };
      if (MZ(ZZ)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (QZ = ZZ.validation) || void 0 === QZ ? void 0 : QZ.ok) && (ZZ.validation.failedInGame || !ZZ.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === fZ) return {
        kind: "none",
        reason: "noCompiler"
      };
      const aZ = dZ(ZZ, fZ);
      return !aZ && ZZ.validation.ok ? {
        kind: "active"
      } : void 0 !== ZZ.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: aZ ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function MZ(ZZ) {
      return !(0, sZ.k)(ZZ.manifest.apiVersion)
    }

    function XZ(ZZ) {
      return CZ ??= ZZ.GV((0, gZ.shaderPackTextures)()), CZ
    }

    function dZ(ZZ, fZ) {
      var QZ;
      return (null === (QZ = ZZ.validation) || void 0 === QZ ? void 0 : QZ.headerVersion) !== XZ(fZ)
    }

    function EZ(ZZ) {
      return qZ((async () => {
        const fZ = await (0, NZ.c)(!0);
        (null !== ZZ || null !== fZ && null !== (0, pZ.k)(fZ)) && iZ(fZ, ZZ)
      }))
    }

    function tZ() {
      return qZ((async () => {
        (0, yZ.h)(null)
      }))
    }

    function iZ(ZZ, fZ) {
      null !== ZZ && LZ(ZZ, fZ) && !(0, rZ.shaderPackPresetTestStopsForcing)(ZZ) ? (0, yZ.h)(null !== (0, pZ.k)(ZZ) ? "builtIn" : "active") : (0, yZ.h)(null)
    }
  },
  10897: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ,
      c: () => GZ
    });
    var aZ = QZ(34);
    const sZ = "shaderPack";
    async function GZ() {
      var ZZ;
      let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (ZZ = await aZ.g.getItem(sZ, fZ)) && void 0 !== ZZ ? ZZ : null
    }
  },
  10859: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      shaderPackTextures: () => yZ
    });
    var aZ = QZ(8604);
    let sZ = null,
      GZ = null;

    function pZ() {
      return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: fZ,
          textureNameToIndex: QZ,
          textureAnimationData: GZ
        } = ZZ;
        return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
      })), GZ
    }

    function yZ() {
      if (null === sZ) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return sZ
    }
  },
  8604: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      e: () => pZ,
      h: () => aZ,
      l: () => uZ,
      m: () => IZ,
      q: () => sZ,
      s: () => GZ,
      v: () => NZ,
      y: () => gZ,
      z: () => CZ
    });
    const aZ = 5;

    function sZ(ZZ) {
      return ZZ === aZ
    }

    function GZ(ZZ) {
      return [...ZZ.features]
    }
    const pZ = 262144,
      yZ = 256,
      rZ = 256;

    function NZ(ZZ) {
      if ("object" !== typeof ZZ || null === ZZ || Array.isArray(ZZ)) return "The pack has no files.";
      const fZ = [];
      for (const [QZ, aZ] of Object.entries(ZZ)) {
        if ("string" !== typeof aZ) return `${QZ} isn't text.`;
        fZ.push({
          path: QZ,
          source: aZ
        })
      }
      return fZ.sort(((ZZ, fZ) => IZ(ZZ.path, fZ.path))),
        function(ZZ) {
          if (0 === ZZ.length) return "The pack has no .wgsl files.";
          if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
          const fZ = new Set;
          for (const {
              path: QZ
            }
            of ZZ) {
            const ZZ = KZ(QZ);
            if (null !== ZZ) return ZZ;
            if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
            fZ.add(QZ)
          }
          return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
        }(fZ) ?? fZ
    }

    function gZ(ZZ) {
      const fZ = {};
      for (const QZ of ZZ) fZ[QZ.path] = QZ.source;
      return fZ
    }

    function IZ(ZZ, fZ) {
      return ZZ < fZ ? -1 : ZZ > fZ ? 1 : 0
    }

    function CZ(ZZ) {
      const fZ = new TextEncoder;
      let QZ = 0;
      for (const {
          source: aZ
        }
        of ZZ) QZ += fZ.encode(aZ).byteLength;
      return QZ
    }

    function KZ(ZZ) {
      if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
      if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
      if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
      return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
    }
    const vZ = /^(.*)\[rot\[([1-4])$/;

    function uZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const aZ = new Map;
      fZ.forEach(((ZZ, fZ) => {
        let {
          numAnimStates: QZ,
          animStartIdx: sZ
        } = ZZ;
        for (let GZ = 1; GZ < QZ; GZ++) aZ.set(sZ + GZ - 1, fZ)
      }));
      const sZ = Object.entries(ZZ),
        GZ = new Map;
      for (const [uZ, qZ] of sZ) {
        const ZZ = vZ.exec(uZ);
        "1" === ZZ?.[2] && GZ.set(ZZ[1], qZ + 1)
      }
      const pZ = ZZ => {
          const fZ = vZ.exec(ZZ);
          return fZ && GZ.has(fZ[1]) ? {
            root: fZ[1],
            rotation: Number(fZ[2]) - 1
          } : null
        },
        yZ = new Set(sZ.map((ZZ => {
          let [fZ] = ZZ;
          return pZ(fZ)?.root ?? fZ
        }))),
        rZ = (ZZ, QZ) => {
          const aZ = ZZ.replace(/_?0$/, "");
          return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
        },
        NZ = new Map;
      for (const [vZ, uZ] of sZ) NZ.set(uZ, rZ(pZ(vZ)?.root ?? vZ, uZ));
      const gZ = sZ.reduce(((ZZ, fZ) => {
          let [, QZ] = fZ;
          return Math.max(ZZ, QZ + 1)
        }), 0),
        IZ = Array.from({
          length: gZ
        }, ((ZZ, fZ) => ({
          id: fZ + 1,
          rotation: 0
        }))),
        CZ = new Map,
        KZ = new Map;
      for (const [vZ, uZ] of sZ) {
        const ZZ = pZ(vZ),
          fZ = aZ.get(uZ);
        if (void 0 !== fZ) {
          const QZ = NZ.get(fZ);
          KZ.set(vZ, {
            name: vZ,
            texture: QZ,
            kind: "frame"
          }), ZZ && !KZ.has(ZZ.root) && KZ.set(ZZ.root, {
            name: ZZ.root,
            texture: QZ,
            kind: "frame"
          });
          continue
        }
        const QZ = NZ.get(uZ),
          sZ = ZZ?.root ?? vZ;
        if (QZ !== sZ && KZ.set(sZ, {
            name: sZ,
            texture: QZ,
            kind: "frame"
          }), ZZ) {
          const fZ = GZ.get(ZZ.root);
          IZ[uZ] = {
            id: fZ,
            rotation: ZZ.rotation
          }, CZ.set(QZ, fZ), KZ.set(vZ, {
            name: vZ,
            texture: QZ,
            kind: "rotation"
          })
        } else CZ.set(QZ, uZ + 1)
      }
      for (const vZ of CZ.keys()) KZ.delete(vZ);
      for (const [vZ, uZ] of QZ) {
        const ZZ = CZ.get(uZ);
        void 0 === ZZ || CZ.has(vZ) || (CZ.set(vZ, ZZ), KZ.delete(vZ))
      }
      return {
        named: [...CZ].sort(((ZZ, fZ) => {
          let [QZ] = ZZ, [aZ] = fZ;
          return QZ < aZ ? -1 : QZ > aZ ? 1 : 0
        })).map((ZZ => {
          let [fZ, QZ] = ZZ;
          return {
            name: fZ,
            id: QZ
          }
        })),
        aliases: [...KZ.values()],
        layers: IZ
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);