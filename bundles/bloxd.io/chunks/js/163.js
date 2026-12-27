export const id = 163;
export const ids = [163, 166, 205];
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
  44397: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => KZ,
      installListedShaderPack: () => CZ
    });
    var aZ = QZ(10789),
      sZ = QZ(8604),
      GZ = QZ(1514),
      pZ = QZ(10843),
      yZ = QZ(8598),
      rZ = QZ(6251),
      NZ = QZ(6261),
      gZ = QZ(10893),
      IZ = QZ(10875);
    async function CZ(ZZ) {
      const fZ = await (0, pZ.loadPageShaderPackCompiler)();
      if (null === fZ) return {
        kind: "failed",
        reason: "compiler"
      };
      const QZ = await KZ(ZZ, fZ);
      return "failed" === QZ.kind ? QZ : await (0, gZ.saveShaderPack)(QZ.stored, fZ) ? ((0, rZ.g)(), (0, NZ.noteShaderPackPresetV2Changed)(), QZ) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function KZ(ZZ, fZ) {
      const QZ = await async function(ZZ) {
        let {
          packId: fZ,
          sourceHash: QZ
        } = ZZ;
        try {
          const ZZ = await fetch(`${GZ.clientSideServerUrls.s3Url}/${(0,aZ.P)(fZ,QZ)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ZZ.ok) return console.error(`Failed to download shader pack ${fZ} (${ZZ.status})`), null;
          const sZ = await ZZ.json();
          return "object" !== typeof sZ || null === sZ ? (console.error(`Shader pack ${fZ}'s source isn't an object`), null) : sZ
        } catch (sZ) {
          return console.error(`Failed to download shader pack ${fZ}`, sZ), null
        }
      }(ZZ);
      if (null === QZ) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: pZ,
        keepCircleShadows: rZ
      } = QZ;
      if (!(0, yZ.k)(pZ)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const NZ = (0, sZ.v)(QZ.files);
      if ("string" === typeof NZ) return console.error(`A listed shader pack breaks the pack rules: ${NZ}`), {
        kind: "failed",
        reason: "invalid"
      };
      const CZ = await (0, IZ.i)(fZ, NZ);
      if (!1 === (null === CZ || void 0 === CZ ? void 0 : CZ.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const KZ = {
        manifest: (0, aZ.m)(ZZ, {
          apiVersion: pZ,
          keepCircleShadows: rZ
        }),
        files: NZ
      };
      return {
        kind: "loaded",
        stored: (0, gZ.toStoredShaderPack)(KZ, CZ, {
          packId: ZZ.packId,
          sourceHash: ZZ.sourceHash
        })
      }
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
  10875: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => gZ,
      e: () => KZ,
      i: () => IZ
    });
    var aZ = QZ(6268),
      sZ = QZ(10884),
      GZ = QZ(10893),
      pZ = QZ(10859),
      yZ = QZ(781);
    const rZ = 100,
      NZ = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function gZ(ZZ) {
      var fZ;
      const QZ = null !== (fZ = ZZ.warnings) && void 0 !== fZ ? fZ : [],
        aZ = ZZ.errors.length > 0 && 0 === ZZ.moreErrors && ZZ.errors.every((ZZ => null !== ZZ.file && NZ.some((fZ => ZZ.message.includes(fZ))) && QZ.some((fZ => fZ.file === ZZ.file && fZ.line === ZZ.line))));
      return aZ ? {
        forWarnings: aZ,
        errors: QZ,
        warnings: []
      } : {
        forWarnings: aZ,
        errors: ZZ.errors,
        warnings: QZ
      }
    }

    function IZ(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yZ.B)();
      return CZ(ZZ, ZZ.bY(fZ, (0, pZ.shaderPackTextures)()), QZ, aZ)
    }
    async function CZ(ZZ, fZ, QZ, sZ) {
      if (fZ.errors.length > 0) return vZ(ZZ, fZ.errors, fZ);
      const GZ = await
      function(ZZ) {
        return (0, yZ.b)(ZZ, "validate the shader pack")
      }(sZ);
      if (!GZ) return null;
      if (void 0 !== QZ && (0, aZ.p)(QZ)) return vZ(ZZ, [], fZ);
      const pZ = await async function(ZZ) {
        try {
          return await ZZ.requestDevice()
        } catch (fZ) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", fZ), null
        }
      }(GZ);
      if (!pZ) return null;
      let rZ = !1;
      pZ.lost.then((() => {
        rZ = !0
      }));
      try {
        const QZ = await Promise.all(fZ.validationModules.map((fZ => async function(ZZ, fZ, QZ) {
          fZ.pushErrorScope("validation");
          const aZ = fZ.createShaderModule({
              code: QZ.code
            }),
            sZ = fZ.popErrorScope(),
            {
              messages: GZ
            } = await aZ.getCompilationInfo(),
            pZ = GZ.filter((ZZ => "error" === ZZ.type)).map((fZ => ZZ.mapValidationMessage(QZ, fZ))),
            yZ = await sZ;
          yZ && 0 === pZ.length && pZ.push({
            file: null,
            line: 0,
            message: yZ.message,
            variants: [QZ.key]
          });
          return pZ
        }(ZZ, pZ, fZ))));
        return rZ ? null : vZ(ZZ, ZZ.EY(QZ.flat()), fZ)
      } catch (NZ) {
        return console.error("Couldn't validate the shader pack on WebGPU.", NZ), null
      } finally {
        pZ.destroy()
      }
    }
    async function KZ(ZZ, fZ) {
      var QZ, aZ;
      let rZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => fZ.bY((0, GZ.storedShaderPackFiles)(ZZ), (0, pZ.shaderPackTextures)());
      if (!(0, GZ.shaderPackNeedsCheck)(ZZ, fZ) || (0, GZ.isOtherApiVersion)(ZZ) || null !== (QZ = ZZ.validation) && void 0 !== QZ && QZ.failedInGame) return ZZ;
      const NZ = await CZ(fZ, rZ(), (0, sZ.shippedPresetOf)(ZZ), (0, yZ.B)());
      if (!NZ) return ZZ;
      const gZ = !1 === (null === (aZ = ZZ.validation) || void 0 === aZ ? void 0 : aZ.ok) && !ZZ.validation.fromRecheck,
        IZ = {
          ...ZZ,
          validation: gZ ? NZ : {
            ...NZ,
            fromRecheck: !0
          }
        };
      return await (0, GZ.replaceShaderPack)(ZZ, IZ, fZ) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IZ
    }

    function vZ(ZZ, fZ, QZ) {
      return {
        headerVersion: (0, GZ.pageShaderPackValidationVersion)(ZZ),
        ok: 0 === fZ.length,
        errors: fZ.slice(0, rZ),
        moreErrors: Math.max(0, fZ.length - rZ),
        offInStrict: QZ.offInStrict,
        warnings: QZ.warnings
      }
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