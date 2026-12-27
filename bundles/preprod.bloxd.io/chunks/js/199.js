export const id = 199;
export const ids = [199];
export const modules = {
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
  55050: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      followListingUpdates: () => vZ
    });
    var aZ = QZ(155),
      sZ = QZ(20),
      GZ = QZ(1957),
      pZ = QZ(1428),
      yZ = QZ(10843),
      rZ = QZ(8598),
      NZ = QZ(6251),
      gZ = QZ(44397),
      IZ = QZ(10893),
      CZ = QZ(10897);
    const KZ = ["apiVersion", "invalid", "errors"];
    async function vZ(ZZ, fZ) {
      const QZ = await pZ.userContextManager.getCurrentUserContext(),
        vZ = await GZ.c.getShaderPackVersions(QZ, [fZ.packId]),
        uZ = function(ZZ, fZ, QZ) {
          var aZ;
          if (void 0 === QZ || "unlisted" === QZ.status) return {
            kind: "none"
          };
          if ("banned" === QZ.status) return {
            kind: "remove"
          };
          if (!(0, rZ.k)(QZ.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: sZ,
            name: GZ,
            ownerName: pZ,
            description: yZ
          } = QZ;
          return sZ !== fZ.sourceHash && sZ !== fZ.rejectedSourceHash ? {
            kind: "update",
            sourceHash: sZ,
            name: GZ,
            ownerName: pZ,
            description: yZ
          } : GZ !== ZZ.manifest.name || pZ !== ZZ.manifest.author || (yZ || null) !== (null !== (aZ = ZZ.manifest.description) && void 0 !== aZ ? aZ : null) ? {
            kind: "rename",
            name: GZ,
            ownerName: pZ,
            description: yZ
          } : {
            kind: "none"
          }
        }(ZZ, fZ, (0, aZ.e)(vZ, fZ.packId));
      if ("update" === uZ.kind && "landingPage" !== sZ.e.get("gameState")) return !1;
      const qZ = "update" === uZ.kind || "rename" === uZ.kind,
        zZ = qZ ? await (0, yZ.loadPageShaderPackCompiler)() : null;
      if (qZ && null === zZ) return console.warn(`Didn't follow shader pack ${fZ.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const hZ = await async function(ZZ, fZ, QZ, aZ) {
        switch (QZ.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...ZZ, manifest: {
                ...ZZ.manifest,
                name: QZ.name,
                author: QZ.ownerName,
                description: QZ.description || null
              }
            };
          case "update": {
            if (null === aZ) return;
            const {
              sourceHash: sZ,
              name: GZ,
              ownerName: pZ,
              description: yZ
            } = QZ, rZ = await (0, gZ.c)({
              packId: fZ.packId,
              sourceHash: sZ,
              name: GZ,
              ownerName: pZ,
              description: yZ
            }, aZ);
            if ("loaded" === rZ.kind && null !== rZ.stored.validation) return rZ.stored;
            const NZ = "failed" === rZ.kind ? rZ.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${fZ.packId}: ${NZ}`), "failed" === rZ.kind && KZ.includes(rZ.reason) ? {
              ...ZZ,
              listing: {
                ...fZ,
                rejectedSourceHash: sZ
              }
            } : void 0
          }
        }
      }(ZZ, fZ, uZ, zZ);
      return void 0 === hZ || (await (0, IZ.replaceShaderPack)(ZZ, hZ, zZ) ? (null !== hZ && hZ.files === ZZ.files || (0, NZ.g)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, CZ.c)()) === JSON.stringify(ZZ)))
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
  10789: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      D: () => yZ,
      F: () => pZ,
      I: () => aZ,
      J: () => CZ,
      L: () => gZ,
      P: () => JZ,
      T: () => IZ,
      X: () => NZ,
      b: () => uZ,
      f: () => zZ,
      h: () => qZ,
      j: () => KZ,
      l: () => nZ,
      m: () => vZ,
      q: () => bZ,
      t: () => rZ,
      u: () => sZ,
      x: () => cZ,
      z: () => GZ
    });
    const aZ = ["forest", "desert", "water", "night", "cave"];
    const sZ = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      GZ = ["popular", "updated", "newest"],
      pZ = 3,
      yZ = 32,
      rZ = 300;

    function NZ(ZZ, fZ) {
      return ZZ.slice(0, fZ).replace(/[\uD800-\uDBFF]$/, "")
    }
    const gZ = 64,
      IZ = 512,
      CZ = 18e5;

    function KZ(ZZ) {
      const fZ = ZZ,
        QZ = null === fZ || void 0 === fZ ? void 0 : fZ.files;
      return "number" === typeof(null === fZ || void 0 === fZ ? void 0 : fZ.apiVersion) && "string" === typeof fZ.name && (null === fZ.author || "string" === typeof fZ.author) && (void 0 === fZ.keepCircleShadows || "boolean" === typeof fZ.keepCircleShadows) && "object" === typeof QZ && null !== QZ && Object.values(QZ).every((ZZ => "string" === typeof ZZ))
    }

    function vZ(ZZ, fZ) {
      return {
        apiVersion: fZ.apiVersion,
        name: ZZ.name,
        author: ZZ.ownerName,
        description: ZZ.description || null,
        keepCircleShadows: !0 === fZ.keepCircleShadows
      }
    }
    const uZ = "Bloxdhub",
      qZ = "https://bloxdhub.com/shaders";

    function zZ(ZZ) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ZZ)}`
    }
    const hZ = "Screenshot generation failed.",
      oZ = "Its screenshots couldn't be generated:";

    function nZ(ZZ) {
      var fZ;
      return ZZ === hZ || null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.startsWith(oZ)) && void 0 !== fZ && fZ
    }

    function JZ(ZZ, fZ) {
      return `shaderPacks/${ZZ}/${fZ}.json`
    }

    function cZ(ZZ, fZ, QZ, aZ) {
      return null === fZ.renderId ? bZ(ZZ, fZ.baselineVersion, QZ, aZ) : `${ZZ}/${function(ZZ,fZ,QZ,aZ){return`shaderPacks/${ZZ}/${fZ}/${QZ}-${aZ}.webp`}(fZ.packId,fZ.renderId,QZ,aZ)}`
    }

    function bZ(ZZ, fZ, QZ, aZ) {
      return `${ZZ}/${function(ZZ,fZ,QZ){return`shaderPacks/baseline/${ZZ}/${fZ}-${QZ}.webp`}(fZ,QZ,aZ)}`
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);