export const id = 372;
export const ids = [372];
export const modules = {
  55123: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      _BasisTextureLoader: () => hI
    });
    var AI, XI = eI(43543),
      aI = eI(43305),
      KI = eI(55129),
      SI = eI(43275);

    function fI() {
      const II = 0,
        LI = 1,
        eI = 2,
        AI = 3,
        XI = 6,
        aI = 8,
        KI = 9,
        SI = 10,
        fI = 14;
      let GI = null;

      function uI(II, LI, eI, AI, XI) {
        const aI = II.getImageTranscodedSizeInBytes(LI, eI, AI);
        let KI = new Uint8Array(aI);
        if (!II.transcodeImage(KI, LI, eI, AI, 1, 0)) return null;
        if (XI) {
          KI = function(II, LI, eI, AI) {
            const XI = new Uint16Array(4),
              aI = new Uint16Array(eI * AI),
              KI = eI / 4,
              SI = AI / 4;
            for (let fI = 0; fI < SI; fI++)
              for (let AI = 0; AI < KI; AI++) {
                const SI = LI + 8 * (fI * KI + AI);
                XI[0] = II[SI] | II[SI + 1] << 8, XI[1] = II[SI + 2] | II[SI + 3] << 8, XI[2] = (2 * (31 & XI[0]) + 1 * (31 & XI[1])) / 3 | (2 * (2016 & XI[0]) + 1 * (2016 & XI[1])) / 3 & 2016 | (2 * (63488 & XI[0]) + 1 * (63488 & XI[1])) / 3 & 63488, XI[3] = (2 * (31 & XI[1]) + 1 * (31 & XI[0])) / 3 | (2 * (2016 & XI[1]) + 1 * (2016 & XI[0])) / 3 & 2016 | (2 * (63488 & XI[1]) + 1 * (63488 & XI[0])) / 3 & 63488;
                for (let LI = 0; LI < 4; LI++) {
                  const KI = II[SI + 4 + LI];
                  let GI = (4 * fI + LI) * eI + 4 * AI;
                  aI[GI++] = XI[3 & KI], aI[GI++] = XI[KI >> 2 & 3], aI[GI++] = XI[KI >> 4 & 3], aI[GI] = XI[KI >> 6 & 3]
                }
              }
            return aI
          }(KI, 0, II.getImageWidth(LI, eI) + 3 & -4, II.getImageHeight(LI, eI) + 3 & -4)
        }
        return KI
      }
      onmessage = yI => {
        if ("init" === yI.data.action) {
          if (yI.data.url) try {
            importScripts(yI.data.url)
          } catch (TI) {
            postMessage({
              action: "error",
              error: TI
            })
          }
          GI || (GI = BASIS({
            wasmBinary: yI.data.wasmBinary
          })), null !== GI && GI.then((II => {
            BASIS = II, II.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === yI.data.action) {
          const GI = yI.data.config,
            TI = yI.data.imageData,
            HI = new BASIS.BasisFile(TI),
            vI = function(II) {
              const LI = II.getHasAlpha(),
                eI = II.getNumImages(),
                AI = [];
              for (let XI = 0; XI < eI; XI++) {
                const LI = {
                    levels: []
                  },
                  eI = II.getNumLevels(XI);
                for (let AI = 0; AI < eI; AI++) {
                  const eI = {
                    width: II.getImageWidth(XI, AI),
                    height: II.getImageHeight(XI, AI)
                  };
                  LI.levels.push(eI)
                }
                AI.push(LI)
              }
              return {
                hasAlpha: LI,
                images: AI
              }
            }(HI);
          let cI = yI.data.ignoreSupportedFormats ? null : function(GI, uI) {
              let yI = null;
              GI.supportedCompressionFormats && (yI = GI.supportedCompressionFormats.astc ? SI : GI.supportedCompressionFormats.bc7 ? XI : GI.supportedCompressionFormats.s3tc ? uI.hasAlpha ? AI : eI : GI.supportedCompressionFormats.pvrtc ? uI.hasAlpha ? KI : aI : GI.supportedCompressionFormats.etc2 ? LI : GI.supportedCompressionFormats.etc1 ? II : fI);
              return yI
            }(yI.data.config, vI),
            JI = !1;
          null === cI && (JI = !0, cI = vI.hasAlpha ? AI : eI);
          let BI = !0;
          HI.startTranscoding() || (BI = !1);
          const hI = [];
          for (let II = 0; II < vI.images.length && BI; II++) {
            const LI = vI.images[II];
            if (void 0 === GI.loadSingleImage || GI.loadSingleImage === II) {
              let eI = LI.levels.length;
              !1 === GI.loadMipmapLevels && (eI = 1);
              for (let AI = 0; AI < eI; AI++) {
                const eI = LI.levels[AI],
                  XI = uI(HI, II, AI, cI, JI);
                if (!XI) {
                  BI = !1;
                  break
                }
                eI.transcodedPixels = XI, hI.push(eI.transcodedPixels.buffer)
              }
            }
          }
          HI.close(), HI.delete(), JI && (cI = -1), BI ? postMessage({
            action: "transcode",
            success: BI,
            id: yI.data.id,
            fileInfo: vI,
            format: cI
          }, hI) : postMessage({
            action: "transcode",
            success: BI,
            id: yI.data.id
          })
        }
      }
    }! function(II) {
      II[II.cTFETC1 = 0] = "cTFETC1", II[II.cTFETC2 = 1] = "cTFETC2", II[II.cTFBC1 = 2] = "cTFBC1", II[II.cTFBC3 = 3] = "cTFBC3", II[II.cTFBC4 = 4] = "cTFBC4", II[II.cTFBC5 = 5] = "cTFBC5", II[II.cTFBC7 = 6] = "cTFBC7", II[II.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", II[II.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", II[II.cTFASTC_4x4 = 10] = "cTFASTC_4x4", II[II.cTFATC_RGB = 11] = "cTFATC_RGB", II[II.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", II[II.cTFRGBA32 = 13] = "cTFRGBA32", II[II.cTFRGB565 = 14] = "cTFRGB565", II[II.cTFBGR565 = 15] = "cTFBGR565", II[II.cTFRGBA4444 = 16] = "cTFRGBA4444", II[II.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", II[II.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", II[II.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", II[II.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", II[II.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(AI || (AI = {}));
    const GI = {
      JSModuleURL: `${XI.i._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${XI.i._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let uI = null,
      yI = null,
      TI = 0;
    const HI = async () => (uI || (uI = new Promise(((II, LI) => {
      yI ? II(yI) : XI.i.LoadFileAsync(XI.i.GetBabylonScriptURL(GI.WasmModuleURL)).then((eI => {
        if ("function" !== typeof URL) return LI("Basis transcoder requires an environment with a URL constructor");
        const AI = URL.createObjectURL(new Blob([`(${fI})()`], {
          type: "application/javascript"
        }));
        yI = new Worker(AI), async function(II, LI, eI) {
          return await new Promise(((AI, aI) => {
            const KI = LI => {
              "init" === LI.data.action ? (II.removeEventListener("message", KI), AI(II)) : "error" === LI.data.action && aI(LI.data.error || "error initializing worker")
            };
            II.addEventListener("message", KI), II.postMessage({
              action: "init",
              url: eI ? XI.i.GetBabylonScriptURL(eI) : void 0,
              wasmBinary: LI
            }, [LI])
          }))
        }(yI, eI, GI.JSModuleURL).then(II, LI)
      })).catch(LI)
    }))), await uI), vI = async (II, LI) => {
      const eI = II instanceof ArrayBuffer ? new Uint8Array(II) : II;
      return await new Promise(((II, AI) => {
        HI().then((() => {
          const XI = TI++,
            aI = LI => {
              "transcode" === LI.data.action && LI.data.id === XI && (yI.removeEventListener("message", aI), LI.data.success ? II(LI.data) : AI("Transcode is not supported on this device"))
            };
          yI.addEventListener("message", aI);
          const KI = new Uint8Array(eI.byteLength);
          KI.set(new Uint8Array(eI.buffer, eI.byteOffset, eI.byteLength)), yI.postMessage({
            action: "transcode",
            id: XI,
            imageData: KI,
            config: LI,
            ignoreSupportedFormats: false
          }, [KI.buffer])
        }), (II => {
          AI(II)
        }))
      }))
    }, cI = (II, LI) => {
      let eI = LI._gl?.TEXTURE_2D;
      II.isCube && (eI = LI._gl?.TEXTURE_CUBE_MAP), LI._bindTextureDirectly(eI, II, !0)
    }, JI = (II, LI) => {
      const eI = II.RJ();
      for (let XI = 0; XI < LI.fileInfo.images.length; XI++) {
        const fI = LI.fileInfo.images[XI].levels[0];
        if (II._invertVScale = II.invertY, -1 === LI.format || LI.format === AI.cTFRGB565)
          if (II.type = 10, II.format = 4, !eI._features.basisNeedsPOT || Math.log2(fI.width) % 1 === 0 && Math.log2(fI.height) % 1 === 0) II._invertVScale = !II.invertY, II.width = fI.width + 3 & -4, II.height = fI.height + 3 & -4, II.samplingMode = 2, cI(II, eI), eI._uploadDataToTextureDirectly(II, new Uint16Array(fI.transcodedPixels.buffer), XI, 0, 4, !0);
          else {
            const LI = new SI.b(eI, 2);
            II._invertVScale = II.invertY, LI.type = 10, LI.format = 4, LI.width = fI.width + 3 & -4, LI.height = fI.height + 3 & -4, cI(LI, eI), eI._uploadDataToTextureDirectly(LI, new Uint16Array(fI.transcodedPixels.buffer), XI, 0, 4, !0), eI._rescaleTexture(LI, II, eI.scenes[0], eI._getInternalFormat(4), (() => {
              eI._releaseTexture(LI), cI(II, eI)
            }))
          }
        else {
          II.width = fI.width, II.height = fI.height, II.generateMipMaps = LI.fileInfo.images[XI].levels.length > 1;
          const AI = BI.GetInternalFormatFromBasisFormat(LI.format, eI);
          II.format = AI, cI(II, eI);
          const SI = LI.fileInfo.images[XI].levels;
          for (let LI = 0; LI < SI.length; LI++) {
            const aI = SI[LI];
            eI._uploadCompressedDataToTextureDirectly(II, AI, aI.width, aI.height, aI.transcodedPixels, XI, LI)
          }!eI._features.basisNeedsPOT || Math.log2(II.width) % 1 === 0 && Math.log2(II.height) % 1 === 0 || (aI.b.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), II._cachedWrapU = KI.b.CLAMP_ADDRESSMODE, II._cachedWrapV = KI.b.CLAMP_ADDRESSMODE)
        }
      }
    }, BI = {
      JSModuleURL: GI.JSModuleURL,
      WasmModuleURL: GI.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (II, LI) => {
        let eI;
        switch (II) {
          case AI.cTFETC1:
            eI = 36196;
            break;
          case AI.cTFBC1:
            eI = 33776;
            break;
          case AI.cTFBC4:
            eI = 33779;
            break;
          case AI.cTFASTC_4x4:
            eI = 37808;
            break;
          case AI.cTFETC2:
            eI = 37496;
            break;
          case AI.cTFBC7:
            eI = 36492
        }
        if (void 0 === eI) throw "The chosen Basis transcoder format is not currently supported";
        return eI
      },
      TranscodeAsync: vI,
      LoadTextureFromTranscodeResult: JI
    };
    class hI {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(II, LI, eI, AI, aI) {
        if (Array.isArray(II)) return;
        const KI = LI.RJ().getCaps(),
          SI = {
            supportedCompressionFormats: {
              etc1: !!KI.etc1,
              s3tc: !!KI.s3tc,
              pvrtc: !!KI.pvrtc,
              etc2: !!KI.etc2,
              astc: !!KI.astc,
              bc7: !!KI.bptc
            }
          };
        vI(II, SI).then((II => {
          const eI = II.fileInfo.images[0].levels.length > 1 && LI.generateMipMaps;
          JI(LI, II), LI.RJ()._setCubeMapTextureParams(LI, eI), LI.isReady = !0, LI.onLoadedObservable.notifyObservers(LI), LI.onLoadedObservable.clear(), AI && AI()
        })).catch((II => {
          XI.i.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), LI.isReady = !0, aI && aI(II)
        }))
      }
      loadData(II, LI, eI) {
        const AI = LI.RJ().getCaps(),
          aI = {
            supportedCompressionFormats: {
              etc1: !!AI.etc1,
              s3tc: !!AI.s3tc,
              pvrtc: !!AI.pvrtc,
              etc2: !!AI.etc2,
              astc: !!AI.astc,
              bc7: !!AI.bptc
            }
          };
        vI(II, aI).then((II => {
          const AI = II.fileInfo.images[0].levels[0],
            XI = II.fileInfo.images[0].levels.length > 1 && LI.generateMipMaps;
          eI(AI.width, AI.height, XI, -1 !== II.format, (() => {
            JI(LI, II)
          }))
        })).catch((II => {
          XI.i.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), XI.i.Warn(`Failed to transcode Basis file: ${II}`), eI(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);