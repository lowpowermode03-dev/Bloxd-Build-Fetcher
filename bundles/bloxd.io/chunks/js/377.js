export const id = 377;
export const ids = [377];
export const modules = {
  55730: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      _BasisTextureLoader: () => PK
    });
    var pK, aK = iK(44026),
      AK = iK(43770),
      XK = iK(55738),
      VK = iK(43744);

    function rK() {
      const KK = 0,
        wK = 1,
        iK = 2,
        pK = 3,
        aK = 6,
        AK = 8,
        XK = 9,
        VK = 10,
        rK = 14;
      let QK = null;

      function WK(KK, wK, iK, pK, aK) {
        const AK = KK.getImageTranscodedSizeInBytes(wK, iK, pK);
        let XK = new Uint8Array(AK);
        if (!KK.transcodeImage(XK, wK, iK, pK, 1, 0)) return null;
        if (aK) {
          XK = function(KK, wK, iK, pK) {
            const aK = new Uint16Array(4),
              AK = new Uint16Array(iK * pK),
              XK = iK / 4,
              VK = pK / 4;
            for (let rK = 0; rK < VK; rK++)
              for (let pK = 0; pK < XK; pK++) {
                const VK = wK + 8 * (rK * XK + pK);
                aK[0] = KK[VK] | KK[VK + 1] << 8, aK[1] = KK[VK + 2] | KK[VK + 3] << 8, aK[2] = (2 * (31 & aK[0]) + 1 * (31 & aK[1])) / 3 | (2 * (2016 & aK[0]) + 1 * (2016 & aK[1])) / 3 & 2016 | (2 * (63488 & aK[0]) + 1 * (63488 & aK[1])) / 3 & 63488, aK[3] = (2 * (31 & aK[1]) + 1 * (31 & aK[0])) / 3 | (2 * (2016 & aK[1]) + 1 * (2016 & aK[0])) / 3 & 2016 | (2 * (63488 & aK[1]) + 1 * (63488 & aK[0])) / 3 & 63488;
                for (let wK = 0; wK < 4; wK++) {
                  const XK = KK[VK + 4 + wK];
                  let QK = (4 * rK + wK) * iK + 4 * pK;
                  AK[QK++] = aK[3 & XK], AK[QK++] = aK[XK >> 2 & 3], AK[QK++] = aK[XK >> 4 & 3], AK[QK] = aK[XK >> 6 & 3]
                }
              }
            return AK
          }(XK, 0, KK.getImageWidth(wK, iK) + 3 & -4, KK.getImageHeight(wK, iK) + 3 & -4)
        }
        return XK
      }
      onmessage = UK => {
        if ("init" === UK.data.action) {
          if (UK.data.url) try {
            importScripts(UK.data.url)
          } catch (vK) {
            postMessage({
              action: "error",
              error: vK
            })
          }
          QK || (QK = BASIS({
            wasmBinary: UK.data.wasmBinary
          })), null !== QK && QK.then((KK => {
            BASIS = KK, KK.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === UK.data.action) {
          const QK = UK.data.config,
            vK = UK.data.imageData,
            sK = new BASIS.BasisFile(vK),
            jK = function(KK) {
              const wK = KK.getHasAlpha(),
                iK = KK.getNumImages(),
                pK = [];
              for (let aK = 0; aK < iK; aK++) {
                const wK = {
                    levels: []
                  },
                  iK = KK.getNumLevels(aK);
                for (let pK = 0; pK < iK; pK++) {
                  const iK = {
                    width: KK.getImageWidth(aK, pK),
                    height: KK.getImageHeight(aK, pK)
                  };
                  wK.levels.push(iK)
                }
                pK.push(wK)
              }
              return {
                hasAlpha: wK,
                images: pK
              }
            }(sK);
          let tK = UK.data.ignoreSupportedFormats ? null : function(QK, WK) {
              let UK = null;
              QK.supportedCompressionFormats && (UK = QK.supportedCompressionFormats.astc ? VK : QK.supportedCompressionFormats.bc7 ? aK : QK.supportedCompressionFormats.s3tc ? WK.hasAlpha ? pK : iK : QK.supportedCompressionFormats.pvrtc ? WK.hasAlpha ? XK : AK : QK.supportedCompressionFormats.etc2 ? wK : QK.supportedCompressionFormats.etc1 ? KK : rK);
              return UK
            }(UK.data.config, jK),
            RK = !1;
          null === tK && (RK = !0, tK = jK.hasAlpha ? pK : iK);
          let cK = !0;
          sK.startTranscoding() || (cK = !1);
          const PK = [];
          for (let KK = 0; KK < jK.images.length && cK; KK++) {
            const wK = jK.images[KK];
            if (void 0 === QK.loadSingleImage || QK.loadSingleImage === KK) {
              let iK = wK.levels.length;
              !1 === QK.loadMipmapLevels && (iK = 1);
              for (let pK = 0; pK < iK; pK++) {
                const iK = wK.levels[pK],
                  aK = WK(sK, KK, pK, tK, RK);
                if (!aK) {
                  cK = !1;
                  break
                }
                iK.transcodedPixels = aK, PK.push(iK.transcodedPixels.buffer)
              }
            }
          }
          sK.close(), sK.delete(), RK && (tK = -1), cK ? postMessage({
            action: "transcode",
            success: cK,
            id: UK.data.id,
            fileInfo: jK,
            format: tK
          }, PK) : postMessage({
            action: "transcode",
            success: cK,
            id: UK.data.id
          })
        }
      }
    }! function(KK) {
      KK[KK.cTFETC1 = 0] = "cTFETC1", KK[KK.cTFETC2 = 1] = "cTFETC2", KK[KK.cTFBC1 = 2] = "cTFBC1", KK[KK.cTFBC3 = 3] = "cTFBC3", KK[KK.cTFBC4 = 4] = "cTFBC4", KK[KK.cTFBC5 = 5] = "cTFBC5", KK[KK.cTFBC7 = 6] = "cTFBC7", KK[KK.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", KK[KK.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", KK[KK.cTFASTC_4x4 = 10] = "cTFASTC_4x4", KK[KK.cTFATC_RGB = 11] = "cTFATC_RGB", KK[KK.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", KK[KK.cTFRGBA32 = 13] = "cTFRGBA32", KK[KK.cTFRGB565 = 14] = "cTFRGB565", KK[KK.cTFBGR565 = 15] = "cTFBGR565", KK[KK.cTFRGBA4444 = 16] = "cTFRGBA4444", KK[KK.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", KK[KK.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", KK[KK.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", KK[KK.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", KK[KK.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(pK || (pK = {}));
    const QK = {
      JSModuleURL: `${aK.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${aK.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let WK = null,
      UK = null,
      vK = 0;
    const sK = async () => (WK || (WK = new Promise(((KK, wK) => {
      UK ? KK(UK) : aK.g.LoadFileAsync(aK.g.GetBabylonScriptURL(QK.WasmModuleURL)).then((iK => {
        if ("function" !== typeof URL) return wK("Basis transcoder requires an environment with a URL constructor");
        const pK = URL.createObjectURL(new Blob([`(${rK})()`], {
          type: "application/javascript"
        }));
        UK = new Worker(pK), async function(KK, wK, iK) {
          return await new Promise(((pK, AK) => {
            const XK = wK => {
              "init" === wK.data.action ? (KK.removeEventListener("message", XK), pK(KK)) : "error" === wK.data.action && AK(wK.data.error || "error initializing worker")
            };
            KK.addEventListener("message", XK), KK.postMessage({
              action: "init",
              url: iK ? aK.g.GetBabylonScriptURL(iK) : void 0,
              wasmBinary: wK
            }, [wK])
          }))
        }(UK, iK, QK.JSModuleURL).then(KK, wK)
      })).catch(wK)
    }))), await WK), jK = async (KK, wK) => {
      const iK = KK instanceof ArrayBuffer ? new Uint8Array(KK) : KK;
      return await new Promise(((KK, pK) => {
        sK().then((() => {
          const aK = vK++,
            AK = wK => {
              "transcode" === wK.data.action && wK.data.id === aK && (UK.removeEventListener("message", AK), wK.data.success ? KK(wK.data) : pK("Transcode is not supported on this device"))
            };
          UK.addEventListener("message", AK);
          const XK = new Uint8Array(iK.byteLength);
          XK.set(new Uint8Array(iK.buffer, iK.byteOffset, iK.byteLength)), UK.postMessage({
            action: "transcode",
            id: aK,
            imageData: XK,
            config: wK,
            ignoreSupportedFormats: false
          }, [XK.buffer])
        }), (KK => {
          pK(KK)
        }))
      }))
    }, tK = (KK, wK) => {
      let iK = wK._gl?.TEXTURE_2D;
      KK.isCube && (iK = wK._gl?.TEXTURE_CUBE_MAP), wK._bindTextureDirectly(iK, KK, !0)
    }, RK = (KK, wK) => {
      const iK = KK.RY();
      for (let aK = 0; aK < wK.fileInfo.images.length; aK++) {
        const rK = wK.fileInfo.images[aK].levels[0];
        if (KK._invertVScale = KK.invertY, -1 === wK.format || wK.format === pK.cTFRGB565)
          if (KK.type = 10, KK.format = 4, !iK._features.basisNeedsPOT || Math.log2(rK.width) % 1 === 0 && Math.log2(rK.height) % 1 === 0) KK._invertVScale = !KK.invertY, KK.width = rK.width + 3 & -4, KK.height = rK.height + 3 & -4, KK.samplingMode = 2, tK(KK, iK), iK._uploadDataToTextureDirectly(KK, new Uint16Array(rK.transcodedPixels.buffer), aK, 0, 4, !0);
          else {
            const wK = new VK.c(iK, 2);
            KK._invertVScale = KK.invertY, wK.type = 10, wK.format = 4, wK.width = rK.width + 3 & -4, wK.height = rK.height + 3 & -4, tK(wK, iK), iK._uploadDataToTextureDirectly(wK, new Uint16Array(rK.transcodedPixels.buffer), aK, 0, 4, !0), iK._rescaleTexture(wK, KK, iK.scenes[0], iK._getInternalFormat(4), (() => {
              iK._releaseTexture(wK), tK(KK, iK)
            }))
          }
        else {
          KK.width = rK.width, KK.height = rK.height, KK.generateMipMaps = wK.fileInfo.images[aK].levels.length > 1;
          const pK = cK.GetInternalFormatFromBasisFormat(wK.format, iK);
          KK.format = pK, tK(KK, iK);
          const VK = wK.fileInfo.images[aK].levels;
          for (let wK = 0; wK < VK.length; wK++) {
            const AK = VK[wK];
            iK._uploadCompressedDataToTextureDirectly(KK, pK, AK.width, AK.height, AK.transcodedPixels, aK, wK)
          }!iK._features.basisNeedsPOT || Math.log2(KK.width) % 1 === 0 && Math.log2(KK.height) % 1 === 0 || (AK.d.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), KK._cachedWrapU = XK.d.CLAMP_ADDRESSMODE, KK._cachedWrapV = XK.d.CLAMP_ADDRESSMODE)
        }
      }
    }, cK = {
      JSModuleURL: QK.JSModuleURL,
      WasmModuleURL: QK.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (KK, wK) => {
        let iK;
        switch (KK) {
          case pK.cTFETC1:
            iK = 36196;
            break;
          case pK.cTFBC1:
            iK = 33776;
            break;
          case pK.cTFBC4:
            iK = 33779;
            break;
          case pK.cTFASTC_4x4:
            iK = 37808;
            break;
          case pK.cTFETC2:
            iK = 37496;
            break;
          case pK.cTFBC7:
            iK = 36492
        }
        if (void 0 === iK) throw "The chosen Basis transcoder format is not currently supported";
        return iK
      },
      TranscodeAsync: jK,
      LoadTextureFromTranscodeResult: RK
    };
    class PK {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(KK, wK, iK, pK, AK) {
        if (Array.isArray(KK)) return;
        const XK = wK.RY().getCaps(),
          VK = {
            supportedCompressionFormats: {
              etc1: !!XK.etc1,
              s3tc: !!XK.s3tc,
              pvrtc: !!XK.pvrtc,
              etc2: !!XK.etc2,
              astc: !!XK.astc,
              bc7: !!XK.bptc
            }
          };
        jK(KK, VK).then((KK => {
          const iK = KK.fileInfo.images[0].levels.length > 1 && wK.generateMipMaps;
          RK(wK, KK), wK.RY()._setCubeMapTextureParams(wK, iK), wK.isReady = !0, wK.onLoadedObservable.notifyObservers(wK), wK.onLoadedObservable.clear(), pK && pK()
        })).catch((KK => {
          aK.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), wK.isReady = !0, AK && AK(KK)
        }))
      }
      loadData(KK, wK, iK) {
        const pK = wK.RY().getCaps(),
          AK = {
            supportedCompressionFormats: {
              etc1: !!pK.etc1,
              s3tc: !!pK.s3tc,
              pvrtc: !!pK.pvrtc,
              etc2: !!pK.etc2,
              astc: !!pK.astc,
              bc7: !!pK.bptc
            }
          };
        jK(KK, AK).then((KK => {
          const pK = KK.fileInfo.images[0].levels[0],
            aK = KK.fileInfo.images[0].levels.length > 1 && wK.generateMipMaps;
          iK(pK.width, pK.height, aK, -1 !== KK.format, (() => {
            RK(wK, KK)
          }))
        })).catch((KK => {
          aK.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), aK.g.Warn(`Failed to transcode Basis file: ${KK}`), iK(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);