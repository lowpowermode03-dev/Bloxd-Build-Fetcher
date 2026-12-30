export const id = 379;
export const ids = [379];
export const modules = {
  55935: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      _BasisTextureLoader: () => eD
    });
    var cD, mD = aD(44355),
      kD = aD(44106),
      TD = aD(55942),
      vD = aD(44072);

    function nD() {
      const DD = 0,
        ED = 1,
        aD = 2,
        cD = 3,
        mD = 6,
        kD = 8,
        TD = 9,
        vD = 10,
        nD = 14;
      let sD = null;

      function ID(DD, ED, aD, cD, mD) {
        const kD = DD.getImageTranscodedSizeInBytes(ED, aD, cD);
        let TD = new Uint8Array(kD);
        if (!DD.transcodeImage(TD, ED, aD, cD, 1, 0)) return null;
        if (mD) {
          TD = function(DD, ED, aD, cD) {
            const mD = new Uint16Array(4),
              kD = new Uint16Array(aD * cD),
              TD = aD / 4,
              vD = cD / 4;
            for (let nD = 0; nD < vD; nD++)
              for (let cD = 0; cD < TD; cD++) {
                const vD = ED + 8 * (nD * TD + cD);
                mD[0] = DD[vD] | DD[vD + 1] << 8, mD[1] = DD[vD + 2] | DD[vD + 3] << 8, mD[2] = (2 * (31 & mD[0]) + 1 * (31 & mD[1])) / 3 | (2 * (2016 & mD[0]) + 1 * (2016 & mD[1])) / 3 & 2016 | (2 * (63488 & mD[0]) + 1 * (63488 & mD[1])) / 3 & 63488, mD[3] = (2 * (31 & mD[1]) + 1 * (31 & mD[0])) / 3 | (2 * (2016 & mD[1]) + 1 * (2016 & mD[0])) / 3 & 2016 | (2 * (63488 & mD[1]) + 1 * (63488 & mD[0])) / 3 & 63488;
                for (let ED = 0; ED < 4; ED++) {
                  const TD = DD[vD + 4 + ED];
                  let sD = (4 * nD + ED) * aD + 4 * cD;
                  kD[sD++] = mD[3 & TD], kD[sD++] = mD[TD >> 2 & 3], kD[sD++] = mD[TD >> 4 & 3], kD[sD] = mD[TD >> 6 & 3]
                }
              }
            return kD
          }(TD, 0, DD.getImageWidth(ED, aD) + 3 & -4, DD.getImageHeight(ED, aD) + 3 & -4)
        }
        return TD
      }
      onmessage = uD => {
        if ("init" === uD.data.action) {
          if (uD.data.url) try {
            importScripts(uD.data.url)
          } catch (yD) {
            postMessage({
              action: "error",
              error: yD
            })
          }
          sD || (sD = BASIS({
            wasmBinary: uD.data.wasmBinary
          })), null !== sD && sD.then((DD => {
            BASIS = DD, DD.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === uD.data.action) {
          const sD = uD.data.config,
            yD = uD.data.imageData,
            SD = new BASIS.BasisFile(yD),
            CD = function(DD) {
              const ED = DD.getHasAlpha(),
                aD = DD.getNumImages(),
                cD = [];
              for (let mD = 0; mD < aD; mD++) {
                const ED = {
                    levels: []
                  },
                  aD = DD.getNumLevels(mD);
                for (let cD = 0; cD < aD; cD++) {
                  const aD = {
                    width: DD.getImageWidth(mD, cD),
                    height: DD.getImageHeight(mD, cD)
                  };
                  ED.levels.push(aD)
                }
                cD.push(ED)
              }
              return {
                hasAlpha: ED,
                images: cD
              }
            }(SD);
          let FD = uD.data.ignoreSupportedFormats ? null : function(sD, ID) {
              let uD = null;
              sD.supportedCompressionFormats && (uD = sD.supportedCompressionFormats.astc ? vD : sD.supportedCompressionFormats.bc7 ? mD : sD.supportedCompressionFormats.s3tc ? ID.hasAlpha ? cD : aD : sD.supportedCompressionFormats.pvrtc ? ID.hasAlpha ? TD : kD : sD.supportedCompressionFormats.etc2 ? ED : sD.supportedCompressionFormats.etc1 ? DD : nD);
              return uD
            }(uD.data.config, CD),
            jD = !1;
          null === FD && (jD = !0, FD = CD.hasAlpha ? cD : aD);
          let VD = !0;
          SD.startTranscoding() || (VD = !1);
          const eD = [];
          for (let DD = 0; DD < CD.images.length && VD; DD++) {
            const ED = CD.images[DD];
            if (void 0 === sD.loadSingleImage || sD.loadSingleImage === DD) {
              let aD = ED.levels.length;
              !1 === sD.loadMipmapLevels && (aD = 1);
              for (let cD = 0; cD < aD; cD++) {
                const aD = ED.levels[cD],
                  mD = ID(SD, DD, cD, FD, jD);
                if (!mD) {
                  VD = !1;
                  break
                }
                aD.transcodedPixels = mD, eD.push(aD.transcodedPixels.buffer)
              }
            }
          }
          SD.close(), SD.delete(), jD && (FD = -1), VD ? postMessage({
            action: "transcode",
            success: VD,
            id: uD.data.id,
            fileInfo: CD,
            format: FD
          }, eD) : postMessage({
            action: "transcode",
            success: VD,
            id: uD.data.id
          })
        }
      }
    }! function(DD) {
      DD[DD.cTFETC1 = 0] = "cTFETC1", DD[DD.cTFETC2 = 1] = "cTFETC2", DD[DD.cTFBC1 = 2] = "cTFBC1", DD[DD.cTFBC3 = 3] = "cTFBC3", DD[DD.cTFBC4 = 4] = "cTFBC4", DD[DD.cTFBC5 = 5] = "cTFBC5", DD[DD.cTFBC7 = 6] = "cTFBC7", DD[DD.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", DD[DD.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", DD[DD.cTFASTC_4x4 = 10] = "cTFASTC_4x4", DD[DD.cTFATC_RGB = 11] = "cTFATC_RGB", DD[DD.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", DD[DD.cTFRGBA32 = 13] = "cTFRGBA32", DD[DD.cTFRGB565 = 14] = "cTFRGB565", DD[DD.cTFBGR565 = 15] = "cTFBGR565", DD[DD.cTFRGBA4444 = 16] = "cTFRGBA4444", DD[DD.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", DD[DD.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", DD[DD.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", DD[DD.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", DD[DD.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(cD || (cD = {}));
    const sD = {
      JSModuleURL: `${mD.e._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${mD.e._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let ID = null,
      uD = null,
      yD = 0;
    const SD = async () => (ID || (ID = new Promise(((DD, ED) => {
      uD ? DD(uD) : mD.e.LoadFileAsync(mD.e.GetBabylonScriptURL(sD.WasmModuleURL)).then((aD => {
        if ("function" !== typeof URL) return ED("Basis transcoder requires an environment with a URL constructor");
        const cD = URL.createObjectURL(new Blob([`(${nD})()`], {
          type: "application/javascript"
        }));
        uD = new Worker(cD), async function(DD, ED, aD) {
          return await new Promise(((cD, kD) => {
            const TD = ED => {
              "init" === ED.data.action ? (DD.removeEventListener("message", TD), cD(DD)) : "error" === ED.data.action && kD(ED.data.error || "error initializing worker")
            };
            DD.addEventListener("message", TD), DD.postMessage({
              action: "init",
              url: aD ? mD.e.GetBabylonScriptURL(aD) : void 0,
              wasmBinary: ED
            }, [ED])
          }))
        }(uD, aD, sD.JSModuleURL).then(DD, ED)
      })).catch(ED)
    }))), await ID), CD = async (DD, ED) => {
      const aD = DD instanceof ArrayBuffer ? new Uint8Array(DD) : DD;
      return await new Promise(((DD, cD) => {
        SD().then((() => {
          const mD = yD++,
            kD = ED => {
              "transcode" === ED.data.action && ED.data.id === mD && (uD.removeEventListener("message", kD), ED.data.success ? DD(ED.data) : cD("Transcode is not supported on this device"))
            };
          uD.addEventListener("message", kD);
          const TD = new Uint8Array(aD.byteLength);
          TD.set(new Uint8Array(aD.buffer, aD.byteOffset, aD.byteLength)), uD.postMessage({
            action: "transcode",
            id: mD,
            imageData: TD,
            config: ED,
            ignoreSupportedFormats: false
          }, [TD.buffer])
        }), (DD => {
          cD(DD)
        }))
      }))
    }, FD = (DD, ED) => {
      let aD = ED._gl?.TEXTURE_2D;
      DD.isCube && (aD = ED._gl?.TEXTURE_CUBE_MAP), ED._bindTextureDirectly(aD, DD, !0)
    }, jD = (DD, ED) => {
      const aD = DD.bV();
      for (let mD = 0; mD < ED.fileInfo.images.length; mD++) {
        const nD = ED.fileInfo.images[mD].levels[0];
        if (DD._invertVScale = DD.invertY, -1 === ED.format || ED.format === cD.cTFRGB565)
          if (DD.type = 10, DD.format = 4, !aD._features.basisNeedsPOT || Math.log2(nD.width) % 1 === 0 && Math.log2(nD.height) % 1 === 0) DD._invertVScale = !DD.invertY, DD.width = nD.width + 3 & -4, DD.height = nD.height + 3 & -4, DD.samplingMode = 2, FD(DD, aD), aD._uploadDataToTextureDirectly(DD, new Uint16Array(nD.transcodedPixels.buffer), mD, 0, 4, !0);
          else {
            const ED = new vD.d(aD, 2);
            DD._invertVScale = DD.invertY, ED.type = 10, ED.format = 4, ED.width = nD.width + 3 & -4, ED.height = nD.height + 3 & -4, FD(ED, aD), aD._uploadDataToTextureDirectly(ED, new Uint16Array(nD.transcodedPixels.buffer), mD, 0, 4, !0), aD._rescaleTexture(ED, DD, aD.scenes[0], aD._getInternalFormat(4), (() => {
              aD._releaseTexture(ED), FD(DD, aD)
            }))
          }
        else {
          DD.width = nD.width, DD.height = nD.height, DD.generateMipMaps = ED.fileInfo.images[mD].levels.length > 1;
          const cD = VD.GetInternalFormatFromBasisFormat(ED.format, aD);
          DD.format = cD, FD(DD, aD);
          const vD = ED.fileInfo.images[mD].levels;
          for (let ED = 0; ED < vD.length; ED++) {
            const kD = vD[ED];
            aD._uploadCompressedDataToTextureDirectly(DD, cD, kD.width, kD.height, kD.transcodedPixels, mD, ED)
          }!aD._features.basisNeedsPOT || Math.log2(DD.width) % 1 === 0 && Math.log2(DD.height) % 1 === 0 || (kD.b.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), DD._cachedWrapU = TD.e.CLAMP_ADDRESSMODE, DD._cachedWrapV = TD.e.CLAMP_ADDRESSMODE)
        }
      }
    }, VD = {
      JSModuleURL: sD.JSModuleURL,
      WasmModuleURL: sD.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (DD, ED) => {
        let aD;
        switch (DD) {
          case cD.cTFETC1:
            aD = 36196;
            break;
          case cD.cTFBC1:
            aD = 33776;
            break;
          case cD.cTFBC4:
            aD = 33779;
            break;
          case cD.cTFASTC_4x4:
            aD = 37808;
            break;
          case cD.cTFETC2:
            aD = 37496;
            break;
          case cD.cTFBC7:
            aD = 36492
        }
        if (void 0 === aD) throw "The chosen Basis transcoder format is not currently supported";
        return aD
      },
      TranscodeAsync: CD,
      LoadTextureFromTranscodeResult: jD
    };
    class eD {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(DD, ED, aD, cD, kD) {
        if (Array.isArray(DD)) return;
        const TD = ED.bV().getCaps(),
          vD = {
            supportedCompressionFormats: {
              etc1: !!TD.etc1,
              s3tc: !!TD.s3tc,
              pvrtc: !!TD.pvrtc,
              etc2: !!TD.etc2,
              astc: !!TD.astc,
              bc7: !!TD.bptc
            }
          };
        CD(DD, vD).then((DD => {
          const aD = DD.fileInfo.images[0].levels.length > 1 && ED.generateMipMaps;
          jD(ED, DD), ED.bV()._setCubeMapTextureParams(ED, aD), ED.isReady = !0, ED.onLoadedObservable.notifyObservers(ED), ED.onLoadedObservable.clear(), cD && cD()
        })).catch((DD => {
          mD.e.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), ED.isReady = !0, kD && kD(DD)
        }))
      }
      loadData(DD, ED, aD) {
        const cD = ED.bV().getCaps(),
          kD = {
            supportedCompressionFormats: {
              etc1: !!cD.etc1,
              s3tc: !!cD.s3tc,
              pvrtc: !!cD.pvrtc,
              etc2: !!cD.etc2,
              astc: !!cD.astc,
              bc7: !!cD.bptc
            }
          };
        CD(DD, kD).then((DD => {
          const cD = DD.fileInfo.images[0].levels[0],
            mD = DD.fileInfo.images[0].levels.length > 1 && ED.generateMipMaps;
          aD(cD.width, cD.height, mD, -1 !== DD.format, (() => {
            jD(ED, DD)
          }))
        })).catch((DD => {
          mD.e.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), mD.e.Warn(`Failed to transcode Basis file: ${DD}`), aD(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);