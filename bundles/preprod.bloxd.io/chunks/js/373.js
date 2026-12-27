export const id = 373;
export const ids = [373];
export const modules = {
  55538: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      _BasisTextureLoader: () => hZ
    });
    var aZ, sZ = QZ(44107),
      GZ = QZ(43838),
      pZ = QZ(55546),
      yZ = QZ(43814);

    function rZ() {
      const ZZ = 0,
        fZ = 1,
        QZ = 2,
        aZ = 3,
        sZ = 6,
        GZ = 8,
        pZ = 9,
        yZ = 10,
        rZ = 14;
      let NZ = null;

      function gZ(ZZ, fZ, QZ, aZ, sZ) {
        const GZ = ZZ.getImageTranscodedSizeInBytes(fZ, QZ, aZ);
        let pZ = new Uint8Array(GZ);
        if (!ZZ.transcodeImage(pZ, fZ, QZ, aZ, 1, 0)) return null;
        if (sZ) {
          pZ = function(ZZ, fZ, QZ, aZ) {
            const sZ = new Uint16Array(4),
              GZ = new Uint16Array(QZ * aZ),
              pZ = QZ / 4,
              yZ = aZ / 4;
            for (let rZ = 0; rZ < yZ; rZ++)
              for (let aZ = 0; aZ < pZ; aZ++) {
                const yZ = fZ + 8 * (rZ * pZ + aZ);
                sZ[0] = ZZ[yZ] | ZZ[yZ + 1] << 8, sZ[1] = ZZ[yZ + 2] | ZZ[yZ + 3] << 8, sZ[2] = (2 * (31 & sZ[0]) + 1 * (31 & sZ[1])) / 3 | (2 * (2016 & sZ[0]) + 1 * (2016 & sZ[1])) / 3 & 2016 | (2 * (63488 & sZ[0]) + 1 * (63488 & sZ[1])) / 3 & 63488, sZ[3] = (2 * (31 & sZ[1]) + 1 * (31 & sZ[0])) / 3 | (2 * (2016 & sZ[1]) + 1 * (2016 & sZ[0])) / 3 & 2016 | (2 * (63488 & sZ[1]) + 1 * (63488 & sZ[0])) / 3 & 63488;
                for (let fZ = 0; fZ < 4; fZ++) {
                  const pZ = ZZ[yZ + 4 + fZ];
                  let NZ = (4 * rZ + fZ) * QZ + 4 * aZ;
                  GZ[NZ++] = sZ[3 & pZ], GZ[NZ++] = sZ[pZ >> 2 & 3], GZ[NZ++] = sZ[pZ >> 4 & 3], GZ[NZ] = sZ[pZ >> 6 & 3]
                }
              }
            return GZ
          }(pZ, 0, ZZ.getImageWidth(fZ, QZ) + 3 & -4, ZZ.getImageHeight(fZ, QZ) + 3 & -4)
        }
        return pZ
      }
      onmessage = IZ => {
        if ("init" === IZ.data.action) {
          if (IZ.data.url) try {
            importScripts(IZ.data.url)
          } catch (CZ) {
            postMessage({
              action: "error",
              error: CZ
            })
          }
          NZ || (NZ = BASIS({
            wasmBinary: IZ.data.wasmBinary
          })), null !== NZ && NZ.then((ZZ => {
            BASIS = ZZ, ZZ.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === IZ.data.action) {
          const NZ = IZ.data.config,
            CZ = IZ.data.imageData,
            KZ = new BASIS.BasisFile(CZ),
            vZ = function(ZZ) {
              const fZ = ZZ.getHasAlpha(),
                QZ = ZZ.getNumImages(),
                aZ = [];
              for (let sZ = 0; sZ < QZ; sZ++) {
                const fZ = {
                    levels: []
                  },
                  QZ = ZZ.getNumLevels(sZ);
                for (let aZ = 0; aZ < QZ; aZ++) {
                  const QZ = {
                    width: ZZ.getImageWidth(sZ, aZ),
                    height: ZZ.getImageHeight(sZ, aZ)
                  };
                  fZ.levels.push(QZ)
                }
                aZ.push(fZ)
              }
              return {
                hasAlpha: fZ,
                images: aZ
              }
            }(KZ);
          let uZ = IZ.data.ignoreSupportedFormats ? null : function(NZ, gZ) {
              let IZ = null;
              NZ.supportedCompressionFormats && (IZ = NZ.supportedCompressionFormats.astc ? yZ : NZ.supportedCompressionFormats.bc7 ? sZ : NZ.supportedCompressionFormats.s3tc ? gZ.hasAlpha ? aZ : QZ : NZ.supportedCompressionFormats.pvrtc ? gZ.hasAlpha ? pZ : GZ : NZ.supportedCompressionFormats.etc2 ? fZ : NZ.supportedCompressionFormats.etc1 ? ZZ : rZ);
              return IZ
            }(IZ.data.config, vZ),
            qZ = !1;
          null === uZ && (qZ = !0, uZ = vZ.hasAlpha ? aZ : QZ);
          let zZ = !0;
          KZ.startTranscoding() || (zZ = !1);
          const hZ = [];
          for (let ZZ = 0; ZZ < vZ.images.length && zZ; ZZ++) {
            const fZ = vZ.images[ZZ];
            if (void 0 === NZ.loadSingleImage || NZ.loadSingleImage === ZZ) {
              let QZ = fZ.levels.length;
              !1 === NZ.loadMipmapLevels && (QZ = 1);
              for (let aZ = 0; aZ < QZ; aZ++) {
                const QZ = fZ.levels[aZ],
                  sZ = gZ(KZ, ZZ, aZ, uZ, qZ);
                if (!sZ) {
                  zZ = !1;
                  break
                }
                QZ.transcodedPixels = sZ, hZ.push(QZ.transcodedPixels.buffer)
              }
            }
          }
          KZ.close(), KZ.delete(), qZ && (uZ = -1), zZ ? postMessage({
            action: "transcode",
            success: zZ,
            id: IZ.data.id,
            fileInfo: vZ,
            format: uZ
          }, hZ) : postMessage({
            action: "transcode",
            success: zZ,
            id: IZ.data.id
          })
        }
      }
    }! function(ZZ) {
      ZZ[ZZ.cTFETC1 = 0] = "cTFETC1", ZZ[ZZ.cTFETC2 = 1] = "cTFETC2", ZZ[ZZ.cTFBC1 = 2] = "cTFBC1", ZZ[ZZ.cTFBC3 = 3] = "cTFBC3", ZZ[ZZ.cTFBC4 = 4] = "cTFBC4", ZZ[ZZ.cTFBC5 = 5] = "cTFBC5", ZZ[ZZ.cTFBC7 = 6] = "cTFBC7", ZZ[ZZ.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", ZZ[ZZ.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", ZZ[ZZ.cTFASTC_4x4 = 10] = "cTFASTC_4x4", ZZ[ZZ.cTFATC_RGB = 11] = "cTFATC_RGB", ZZ[ZZ.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", ZZ[ZZ.cTFRGBA32 = 13] = "cTFRGBA32", ZZ[ZZ.cTFRGB565 = 14] = "cTFRGB565", ZZ[ZZ.cTFBGR565 = 15] = "cTFBGR565", ZZ[ZZ.cTFRGBA4444 = 16] = "cTFRGBA4444", ZZ[ZZ.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", ZZ[ZZ.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", ZZ[ZZ.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", ZZ[ZZ.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", ZZ[ZZ.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(aZ || (aZ = {}));
    const NZ = {
      JSModuleURL: `${sZ.e._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${sZ.e._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let gZ = null,
      IZ = null,
      CZ = 0;
    const KZ = async () => (gZ || (gZ = new Promise(((ZZ, fZ) => {
      IZ ? ZZ(IZ) : sZ.e.LoadFileAsync(sZ.e.GetBabylonScriptURL(NZ.WasmModuleURL)).then((QZ => {
        if ("function" !== typeof URL) return fZ("Basis transcoder requires an environment with a URL constructor");
        const aZ = URL.createObjectURL(new Blob([`(${rZ})()`], {
          type: "application/javascript"
        }));
        IZ = new Worker(aZ), async function(ZZ, fZ, QZ) {
          return await new Promise(((aZ, GZ) => {
            const pZ = fZ => {
              "init" === fZ.data.action ? (ZZ.removeEventListener("message", pZ), aZ(ZZ)) : "error" === fZ.data.action && GZ(fZ.data.error || "error initializing worker")
            };
            ZZ.addEventListener("message", pZ), ZZ.postMessage({
              action: "init",
              url: QZ ? sZ.e.GetBabylonScriptURL(QZ) : void 0,
              wasmBinary: fZ
            }, [fZ])
          }))
        }(IZ, QZ, NZ.JSModuleURL).then(ZZ, fZ)
      })).catch(fZ)
    }))), await gZ), vZ = async (ZZ, fZ) => {
      const QZ = ZZ instanceof ArrayBuffer ? new Uint8Array(ZZ) : ZZ;
      return await new Promise(((ZZ, aZ) => {
        KZ().then((() => {
          const sZ = CZ++,
            GZ = fZ => {
              "transcode" === fZ.data.action && fZ.data.id === sZ && (IZ.removeEventListener("message", GZ), fZ.data.success ? ZZ(fZ.data) : aZ("Transcode is not supported on this device"))
            };
          IZ.addEventListener("message", GZ);
          const pZ = new Uint8Array(QZ.byteLength);
          pZ.set(new Uint8Array(QZ.buffer, QZ.byteOffset, QZ.byteLength)), IZ.postMessage({
            action: "transcode",
            id: sZ,
            imageData: pZ,
            config: fZ,
            ignoreSupportedFormats: false
          }, [pZ.buffer])
        }), (ZZ => {
          aZ(ZZ)
        }))
      }))
    }, uZ = (ZZ, fZ) => {
      let QZ = fZ._gl?.TEXTURE_2D;
      ZZ.isCube && (QZ = fZ._gl?.TEXTURE_CUBE_MAP), fZ._bindTextureDirectly(QZ, ZZ, !0)
    }, qZ = (ZZ, fZ) => {
      const QZ = ZZ.qJ();
      for (let sZ = 0; sZ < fZ.fileInfo.images.length; sZ++) {
        const rZ = fZ.fileInfo.images[sZ].levels[0];
        if (ZZ._invertVScale = ZZ.invertY, -1 === fZ.format || fZ.format === aZ.cTFRGB565)
          if (ZZ.type = 10, ZZ.format = 4, !QZ._features.basisNeedsPOT || Math.log2(rZ.width) % 1 === 0 && Math.log2(rZ.height) % 1 === 0) ZZ._invertVScale = !ZZ.invertY, ZZ.width = rZ.width + 3 & -4, ZZ.height = rZ.height + 3 & -4, ZZ.samplingMode = 2, uZ(ZZ, QZ), QZ._uploadDataToTextureDirectly(ZZ, new Uint16Array(rZ.transcodedPixels.buffer), sZ, 0, 4, !0);
          else {
            const fZ = new yZ.b(QZ, 2);
            ZZ._invertVScale = ZZ.invertY, fZ.type = 10, fZ.format = 4, fZ.width = rZ.width + 3 & -4, fZ.height = rZ.height + 3 & -4, uZ(fZ, QZ), QZ._uploadDataToTextureDirectly(fZ, new Uint16Array(rZ.transcodedPixels.buffer), sZ, 0, 4, !0), QZ._rescaleTexture(fZ, ZZ, QZ.scenes[0], QZ._getInternalFormat(4), (() => {
              QZ._releaseTexture(fZ), uZ(ZZ, QZ)
            }))
          }
        else {
          ZZ.width = rZ.width, ZZ.height = rZ.height, ZZ.generateMipMaps = fZ.fileInfo.images[sZ].levels.length > 1;
          const aZ = zZ.GetInternalFormatFromBasisFormat(fZ.format, QZ);
          ZZ.format = aZ, uZ(ZZ, QZ);
          const yZ = fZ.fileInfo.images[sZ].levels;
          for (let fZ = 0; fZ < yZ.length; fZ++) {
            const GZ = yZ[fZ];
            QZ._uploadCompressedDataToTextureDirectly(ZZ, aZ, GZ.width, GZ.height, GZ.transcodedPixels, sZ, fZ)
          }!QZ._features.basisNeedsPOT || Math.log2(ZZ.width) % 1 === 0 && Math.log2(ZZ.height) % 1 === 0 || (GZ.b.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), ZZ._cachedWrapU = pZ.b.CLAMP_ADDRESSMODE, ZZ._cachedWrapV = pZ.b.CLAMP_ADDRESSMODE)
        }
      }
    }, zZ = {
      JSModuleURL: NZ.JSModuleURL,
      WasmModuleURL: NZ.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (ZZ, fZ) => {
        let QZ;
        switch (ZZ) {
          case aZ.cTFETC1:
            QZ = 36196;
            break;
          case aZ.cTFBC1:
            QZ = 33776;
            break;
          case aZ.cTFBC4:
            QZ = 33779;
            break;
          case aZ.cTFASTC_4x4:
            QZ = 37808;
            break;
          case aZ.cTFETC2:
            QZ = 37496;
            break;
          case aZ.cTFBC7:
            QZ = 36492
        }
        if (void 0 === QZ) throw "The chosen Basis transcoder format is not currently supported";
        return QZ
      },
      TranscodeAsync: vZ,
      LoadTextureFromTranscodeResult: qZ
    };
    class hZ {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ZZ, fZ, QZ, aZ, GZ) {
        if (Array.isArray(ZZ)) return;
        const pZ = fZ.qJ().getCaps(),
          yZ = {
            supportedCompressionFormats: {
              etc1: !!pZ.etc1,
              s3tc: !!pZ.s3tc,
              pvrtc: !!pZ.pvrtc,
              etc2: !!pZ.etc2,
              astc: !!pZ.astc,
              bc7: !!pZ.bptc
            }
          };
        vZ(ZZ, yZ).then((ZZ => {
          const QZ = ZZ.fileInfo.images[0].levels.length > 1 && fZ.generateMipMaps;
          qZ(fZ, ZZ), fZ.qJ()._setCubeMapTextureParams(fZ, QZ), fZ.isReady = !0, fZ.onLoadedObservable.notifyObservers(fZ), fZ.onLoadedObservable.clear(), aZ && aZ()
        })).catch((ZZ => {
          sZ.e.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), fZ.isReady = !0, GZ && GZ(ZZ)
        }))
      }
      loadData(ZZ, fZ, QZ) {
        const aZ = fZ.qJ().getCaps(),
          GZ = {
            supportedCompressionFormats: {
              etc1: !!aZ.etc1,
              s3tc: !!aZ.s3tc,
              pvrtc: !!aZ.pvrtc,
              etc2: !!aZ.etc2,
              astc: !!aZ.astc,
              bc7: !!aZ.bptc
            }
          };
        vZ(ZZ, GZ).then((ZZ => {
          const aZ = ZZ.fileInfo.images[0].levels[0],
            sZ = ZZ.fileInfo.images[0].levels.length > 1 && fZ.generateMipMaps;
          QZ(aZ.width, aZ.height, sZ, -1 !== ZZ.format, (() => {
            qZ(fZ, ZZ)
          }))
        })).catch((ZZ => {
          sZ.e.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), sZ.e.Warn(`Failed to transcode Basis file: ${ZZ}`), QZ(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);