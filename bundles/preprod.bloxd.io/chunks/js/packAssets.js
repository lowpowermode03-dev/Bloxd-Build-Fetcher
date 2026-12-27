export const id = 62;
export const ids = [62, 299];
export const modules = {
  40076: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      packDisplayName: () => uZ,
      packModelMessage: () => qZ,
      packModelSummary: () => hZ,
      refusedPackModels: () => zZ
    });
    var aZ = QZ(6615),
      sZ = QZ(6619);
    const GZ = "DRACO",
      pZ = 0,
      yZ = 1,
      rZ = 0,
      NZ = 1,
      gZ = 32768;

    function IZ(ZZ) {
      const fZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength);
      let QZ = 0;
      const aZ = () => {
          if (QZ >= ZZ.byteLength) throw new RangeError("past the stream");
          return ZZ[QZ++]
        },
        sZ = () => {
          if (QZ + 4 > ZZ.byteLength) throw new RangeError("past the stream");
          const aZ = fZ.getUint32(QZ, !0);
          return QZ += 4, aZ
        },
        IZ = () => {
          let ZZ = 0;
          for (let fZ = 0; fZ < 35; fZ += 7) {
            const QZ = aZ();
            if (ZZ += (127 & QZ) * 2 ** fZ, 0 === (128 & QZ)) return ZZ
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let ZZ = 0; ZZ < GZ.length; ZZ++)
          if (aZ() !== GZ.charCodeAt(ZZ)) return null;
        const fZ = aZ(),
          CZ = aZ(),
          KZ = aZ(),
          vZ = aZ(),
          uZ = aZ() | aZ() << 8;
        if (2 !== fZ) return null;
        0 !== (uZ & gZ) && function(ZZ, fZ, QZ) {
          const aZ = () => {
              fZ(QZ())
            },
            sZ = () => {
              let QZ = 1,
                sZ = !0;
              for (; QZ > 0;) {
                QZ--, sZ || aZ(), sZ = !1;
                const GZ = ZZ();
                for (let QZ = 0; QZ < GZ; QZ++) aZ(), fZ(ZZ());
                QZ += ZZ()
              }
            },
            GZ = ZZ();
          for (let pZ = 0; pZ < GZ; pZ++) ZZ(), sZ();
          sZ()
        }(IZ, (fZ => {
          if (QZ + fZ > ZZ.byteLength) throw new RangeError("past the stream");
          QZ += fZ
        }), aZ);
        const qZ = CZ < 2 ? sZ : IZ;
        if (KZ === pZ) return {
          faces: 0,
          vertices: sZ(),
          minor: CZ
        };
        if (KZ !== yZ) return null;
        if (vZ === rZ) {
          return {
            faces: qZ(),
            vertices: qZ(),
            minor: CZ
          }
        }
        if (vZ !== NZ) return null;
        aZ(), CZ < 2 && IZ();
        const zZ = IZ();
        return {
          faces: IZ(),
          vertices: zZ,
          minor: CZ
        }
      } catch {
        return null
      }
    }

    function CZ(ZZ, fZ, QZ) {
      var aZ, sZ;
      if (null === (aZ = null === (sZ = ZZ.extensionsUsed) || void 0 === sZ ? void 0 : sZ.includes("KHR_draco_mesh_compression")) || void 0 === aZ || !aZ) return null;
      for (const uZ of null !== (GZ = ZZ.meshes) && void 0 !== GZ ? GZ : []) {
        var GZ;
        for (const aZ of uZ.primitives) {
          var pZ, yZ, rZ, NZ, gZ, CZ;
          const sZ = null === (pZ = aZ.extensions) || void 0 === pZ ? void 0 : pZ.KHR_draco_mesh_compression;
          if ("object" !== typeof sZ || null === sZ) continue;
          const GZ = null === (yZ = ZZ.bufferViews) || void 0 === yZ ? void 0 : yZ[sZ.bufferView];
          if (null === fZ || void 0 === GZ) return KZ;
          const uZ = null !== (rZ = GZ.byteOffset) && void 0 !== rZ ? rZ : 0,
            qZ = IZ(fZ.subarray(uZ, uZ + GZ.byteLength));
          if (null === qZ && !QZ) continue;
          const zZ = null !== (NZ = ZZ.accessors) && void 0 !== NZ ? NZ : [],
            hZ = null === (gZ = zZ[aZ.attributes.POSITION]) || void 0 === gZ ? void 0 : gZ.count,
            oZ = void 0 === aZ.indices ? 0 : null === (CZ = zZ[aZ.indices]) || void 0 === CZ ? void 0 : CZ.count;
          if (null === qZ || void 0 === hZ || void 0 === oZ || 3 * qZ.faces !== oZ || qZ.vertices > hZ) return KZ;
          if (QZ && qZ.minor < 2) return vZ
        }
      }
      return null
    }
    const KZ = "has a Draco stream whose counts don't match its accessors",
      vZ = "has a Draco stream too old to decode: export it again";

    function uZ(ZZ) {
      var fZ;
      return null !== (fZ = ZZ.name) && void 0 !== fZ ? fZ : ZZ.fromFolderName || ZZ.id
    }

    function qZ(ZZ, fZ, QZ) {
      return `Texture pack "${ZZ}": model "${fZ}" was not loaded because it ${QZ}. The default model is used instead.`
    }

    function zZ(ZZ, fZ, QZ) {
      let {
        strictDraco: GZ = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const pZ = {};
      for (const [yZ, rZ] of Object.entries(fZ)) {
        let fZ;
        if (rZ.startsWith("data:")) try {
          const ZZ = new Uint8Array((0, sZ.p)(rZ));
          if (fZ = (0, aZ.c)(ZZ), null === fZ) {
            const {
              json: QZ,
              bin: aZ
            } = (0, sZ.u)(ZZ);
            fZ = CZ(QZ, aZ, GZ)
          }
        } catch {
          fZ = "is not a binary glTF 2.0 file"
        } else fZ = "loads data from outside the file";
        fZ && (pZ[yZ] = fZ, QZ && console.warn(qZ(ZZ, yZ, fZ)))
      }
      return pZ
    }

    function hZ(ZZ, fZ) {
      const QZ = Object.keys(fZ);
      if (0 === QZ.length) return null;
      if (1 === QZ.length) return qZ(ZZ, QZ[0], fZ[QZ[0]]);
      const aZ = QZ.map((ZZ => `"${ZZ}" ${fZ[ZZ]}`)).join("; ");
      return `Texture pack "${ZZ}": ${QZ.length} models were not loaded (${aZ}). The default models are used instead.`
    }
  },
  67091: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      packAssets: () => hZ
    });
    var aZ = QZ(3085),
      sZ = QZ(3064),
      GZ = QZ(6606),
      pZ = QZ(40076),
      yZ = QZ(6646),
      rZ = QZ(6675);

    function NZ(ZZ, fZ, QZ, aZ) {
      const sZ = `${(0,yZ.b)(ZZ,fZ)}|sheets${QZ}`;
      return aZ === rZ.c ? sZ : `${sZ}|layers${aZ}`
    }
    var gZ = QZ(6684),
      IZ = QZ(6591),
      CZ = QZ(6580),
      KZ = QZ(6651);
    var vZ = QZ(55961);
    const uZ = 256;
    let qZ = null,
      zZ = null;

    function hZ(ZZ) {
      var fZ;
      let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rZ.c;
      if ((null === (fZ = qZ) || void 0 === fZ ? void 0 : fZ.pack) === ZZ.pack && qZ.maxLayerWidth === QZ) return qZ.assets;
      const hZ = (0, vZ.e)(ZZ.pack, (0, vZ.h)(ZZ));
      if (null === hZ || !(0, sZ.k)(hZ)) return Promise.resolve(null);
      const nZ = async function(ZZ, fZ, QZ) {
        var vZ;
        const qZ = null !== (vZ = ZZ.textureOverrides) && void 0 !== vZ ? vZ : {},
          {
            id: hZ,
            version: nZ
          } = ZZ.metaData,
          JZ = fZ && hZ !== aZ.r.CUSTOM,
          cZ = {};
        JZ && (zZ = cZ);
        let bZ, AZ, WZ = JZ ? await async function(ZZ, fZ, QZ, aZ) {
          const sZ = NZ(ZZ, fZ, QZ, rZ.c),
            GZ = NZ(ZZ, fZ, QZ, aZ),
            pZ = await (0, yZ.h)((ZZ => ZZ === sZ || ZZ === GZ));
          return null !== pZ && (aZ === rZ.c || pZ.blockAtlasWidth <= aZ) ? pZ : null
        }(hZ, nZ, uZ, QZ): null;
        if (null === WZ) {
          const {
            blockMetadata: ZZ,
            getDefaultTexture: fZ,
            textureNameToIndex: GZ
          } = await (0, sZ.q)(), pZ = (0, IZ.e)(ZZ, ((ZZ, QZ) => ({
            url: oZ(qZ, fZ, ZZ, "block" === QZ ? CZ.e.BLOCK : CZ.e.ITEM)
          }))), rZ = await
          function(ZZ, fZ, QZ, aZ, sZ, GZ) {
            return (0, KZ.c)((pZ => pZ.WasmTextureWorker.generateRequired(ZZ, fZ, QZ, aZ, sZ, GZ)))
          }(ZZ, GZ, pZ, hZ === aZ.e, QZ, uZ), gZ = rZ.assets;
          WZ = {
            ...gZ,
            averageColors: {}
          }, bZ = rZ.averageColors(), JZ && (AZ = bZ.then((async ZZ => {
            null !== ZZ && zZ === cZ && await
            function(ZZ, fZ, QZ, aZ, sZ) {
              return (0, yZ.o)(NZ(ZZ, fZ, aZ, sZ), QZ)
            }(hZ, nZ, {
              ...gZ,
              averageColors: ZZ
            }, uZ, rZ.layerCap)
          })))
        }
        return function(ZZ, fZ) {
          var QZ, aZ;
          let sZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Promise.resolve((rZ = ZZ.averageColors, 0 === Object.keys(null !== rZ && void 0 !== rZ ? rZ : {}).length ? null : ZZ.averageColors)),
            yZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Promise.resolve();
          var rZ;
          const NZ = null !== (QZ = fZ.textureOverrides) && void 0 !== QZ ? QZ : {},
            IZ = null !== (aZ = fZ.modelOverrides) && void 0 !== aZ ? aZ : {},
            CZ = 0 === Object.keys(IZ).length ? {} : (0, pZ.refusedPackModels)((0, pZ.packDisplayName)(fZ.metaData), IZ, !0, {
              strictDraco: !0
            }),
            {
              animatedBlockTextures: KZ,
              rotatedBlockTextures: vZ
            } = ZZ,
            uZ = (0, GZ.e)((ZZ => void 0 === CZ[ZZ] && IZ[ZZ] || null)),
            qZ = ZZ => {
              var fZ, QZ;
              return null !== (fZ = null !== (QZ = KZ[ZZ]) && void 0 !== QZ ? QZ : vZ[ZZ]) && void 0 !== fZ ? fZ : null
            };
          return {
            terrain: {
              atlasSheets: ZZ.blockAtlasArr,
              texture: qZ
            },
            sheetPixels: [...ZZ.blockAtlasPixels],
            heldUntil: yZ,
            sheetLayout: ZZ.imagesPerAtlas,
            sheetWidth: ZZ.blockAtlasWidth,
            armourAtlasUrl: ZZ.armourAtlas,
            texture: ZZ => {
              var fZ, QZ;
              return null !== (fZ = null !== (QZ = qZ(ZZ)) && void 0 !== QZ ? QZ : (0, gZ.d)(NZ, ZZ)) && void 0 !== fZ ? fZ : null
            },
            model: uZ,
            averageColours: sZ
          }
        }(WZ, ZZ, bZ, AZ)
      }(hZ, null === ZZ.gameSource, QZ), JZ = {
        pack: ZZ.pack,
        maxLayerWidth: QZ,
        assets: nZ
      };
      return qZ = JZ, nZ.catch((() => {
        qZ === JZ && (qZ = null)
      })), nZ
    }

    function oZ(ZZ, fZ, aZ, sZ) {
      const GZ = (0, gZ.c)(ZZ, aZ);
      if (GZ) return GZ;
      try {
        return fZ(aZ, sZ).url
      } catch {
        return QZ(6729)
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);