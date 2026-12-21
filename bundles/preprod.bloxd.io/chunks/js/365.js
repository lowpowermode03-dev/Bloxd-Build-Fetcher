export const id = 365;
export const ids = [365];
export const modules = {
  54445: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      _BasisTextureLoader: () => oE
    });
    var uE, OE = XE(43166),
      pE = XE(42898),
      lE = XE(54449),
      UE = XE(42868);

    function DE() {
      const EE = 0,
        mE = 1,
        XE = 2,
        uE = 3,
        OE = 6,
        pE = 8,
        lE = 9,
        UE = 10,
        DE = 14;
      let qE = null;

      function CE(EE, mE, XE, uE, OE) {
        const pE = EE.getImageTranscodedSizeInBytes(mE, XE, uE);
        let lE = new Uint8Array(pE);
        if (!EE.transcodeImage(lE, mE, XE, uE, 1, 0)) return null;
        if (OE) {
          lE = function(EE, mE, XE, uE) {
            const OE = new Uint16Array(4),
              pE = new Uint16Array(XE * uE),
              lE = XE / 4,
              UE = uE / 4;
            for (let DE = 0; DE < UE; DE++)
              for (let uE = 0; uE < lE; uE++) {
                const UE = mE + 8 * (DE * lE + uE);
                OE[0] = EE[UE] | EE[UE + 1] << 8, OE[1] = EE[UE + 2] | EE[UE + 3] << 8, OE[2] = (2 * (31 & OE[0]) + 1 * (31 & OE[1])) / 3 | (2 * (2016 & OE[0]) + 1 * (2016 & OE[1])) / 3 & 2016 | (2 * (63488 & OE[0]) + 1 * (63488 & OE[1])) / 3 & 63488, OE[3] = (2 * (31 & OE[1]) + 1 * (31 & OE[0])) / 3 | (2 * (2016 & OE[1]) + 1 * (2016 & OE[0])) / 3 & 2016 | (2 * (63488 & OE[1]) + 1 * (63488 & OE[0])) / 3 & 63488;
                for (let mE = 0; mE < 4; mE++) {
                  const lE = EE[UE + 4 + mE];
                  let qE = (4 * DE + mE) * XE + 4 * uE;
                  pE[qE++] = OE[3 & lE], pE[qE++] = OE[lE >> 2 & 3], pE[qE++] = OE[lE >> 4 & 3], pE[qE] = OE[lE >> 6 & 3]
                }
              }
            return pE
          }(lE, 0, EE.getImageWidth(mE, XE) + 3 & -4, EE.getImageHeight(mE, XE) + 3 & -4)
        }
        return lE
      }
      onmessage = IE => {
        if ("init" === IE.data.action) {
          if (IE.data.url) try {
            importScripts(IE.data.url)
          } catch (cE) {
            postMessage({
              action: "error",
              error: cE
            })
          }
          qE || (qE = BASIS({
            wasmBinary: IE.data.wasmBinary
          })), null !== qE && qE.then((EE => {
            BASIS = EE, EE.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === IE.data.action) {
          const qE = IE.data.config,
            cE = IE.data.imageData,
            LE = new BASIS.BasisFile(cE),
            ME = function(EE) {
              const mE = EE.getHasAlpha(),
                XE = EE.getNumImages(),
                uE = [];
              for (let OE = 0; OE < XE; OE++) {
                const mE = {
                    levels: []
                  },
                  XE = EE.getNumLevels(OE);
                for (let uE = 0; uE < XE; uE++) {
                  const XE = {
                    width: EE.getImageWidth(OE, uE),
                    height: EE.getImageHeight(OE, uE)
                  };
                  mE.levels.push(XE)
                }
                uE.push(mE)
              }
              return {
                hasAlpha: mE,
                images: uE
              }
            }(LE);
          let eE = IE.data.ignoreSupportedFormats ? null : function(qE, CE) {
              let IE = null;
              qE.supportedCompressionFormats && (IE = qE.supportedCompressionFormats.astc ? UE : qE.supportedCompressionFormats.bc7 ? OE : qE.supportedCompressionFormats.s3tc ? CE.hasAlpha ? uE : XE : qE.supportedCompressionFormats.pvrtc ? CE.hasAlpha ? lE : pE : qE.supportedCompressionFormats.etc2 ? mE : qE.supportedCompressionFormats.etc1 ? EE : DE);
              return IE
            }(IE.data.config, ME),
            AE = !1;
          null === eE && (AE = !0, eE = ME.hasAlpha ? uE : XE);
          let PE = !0;
          LE.startTranscoding() || (PE = !1);
          const oE = [];
          for (let EE = 0; EE < ME.images.length && PE; EE++) {
            const mE = ME.images[EE];
            if (void 0 === qE.loadSingleImage || qE.loadSingleImage === EE) {
              let XE = mE.levels.length;
              !1 === qE.loadMipmapLevels && (XE = 1);
              for (let uE = 0; uE < XE; uE++) {
                const XE = mE.levels[uE],
                  OE = CE(LE, EE, uE, eE, AE);
                if (!OE) {
                  PE = !1;
                  break
                }
                XE.transcodedPixels = OE, oE.push(XE.transcodedPixels.buffer)
              }
            }
          }
          LE.close(), LE.delete(), AE && (eE = -1), PE ? postMessage({
            action: "transcode",
            success: PE,
            id: IE.data.id,
            fileInfo: ME,
            format: eE
          }, oE) : postMessage({
            action: "transcode",
            success: PE,
            id: IE.data.id
          })
        }
      }
    }! function(EE) {
      EE[EE.cTFETC1 = 0] = "cTFETC1", EE[EE.cTFETC2 = 1] = "cTFETC2", EE[EE.cTFBC1 = 2] = "cTFBC1", EE[EE.cTFBC3 = 3] = "cTFBC3", EE[EE.cTFBC4 = 4] = "cTFBC4", EE[EE.cTFBC5 = 5] = "cTFBC5", EE[EE.cTFBC7 = 6] = "cTFBC7", EE[EE.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", EE[EE.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", EE[EE.cTFASTC_4x4 = 10] = "cTFASTC_4x4", EE[EE.cTFATC_RGB = 11] = "cTFATC_RGB", EE[EE.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", EE[EE.cTFRGBA32 = 13] = "cTFRGBA32", EE[EE.cTFRGB565 = 14] = "cTFRGB565", EE[EE.cTFBGR565 = 15] = "cTFBGR565", EE[EE.cTFRGBA4444 = 16] = "cTFRGBA4444", EE[EE.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", EE[EE.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", EE[EE.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", EE[EE.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", EE[EE.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(uE || (uE = {}));
    const qE = {
      JSModuleURL: `${OE.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${OE.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let CE = null,
      IE = null,
      cE = 0;
    const LE = async () => (CE || (CE = new Promise(((EE, mE) => {
      IE ? EE(IE) : OE.g.LoadFileAsync(OE.g.GetBabylonScriptURL(qE.WasmModuleURL)).then((XE => {
        if ("function" !== typeof URL) return mE("Basis transcoder requires an environment with a URL constructor");
        const uE = URL.createObjectURL(new Blob([`(${DE})()`], {
          type: "application/javascript"
        }));
        IE = new Worker(uE), async function(EE, mE, XE) {
          return await new Promise(((uE, pE) => {
            const lE = mE => {
              "init" === mE.data.action ? (EE.removeEventListener("message", lE), uE(EE)) : "error" === mE.data.action && pE(mE.data.error || "error initializing worker")
            };
            EE.addEventListener("message", lE), EE.postMessage({
              action: "init",
              url: XE ? OE.g.GetBabylonScriptURL(XE) : void 0,
              wasmBinary: mE
            }, [mE])
          }))
        }(IE, XE, qE.JSModuleURL).then(EE, mE)
      })).catch(mE)
    }))), await CE), ME = async (EE, mE) => {
      const XE = EE instanceof ArrayBuffer ? new Uint8Array(EE) : EE;
      return await new Promise(((EE, uE) => {
        LE().then((() => {
          const OE = cE++,
            pE = mE => {
              "transcode" === mE.data.action && mE.data.id === OE && (IE.removeEventListener("message", pE), mE.data.success ? EE(mE.data) : uE("Transcode is not supported on this device"))
            };
          IE.addEventListener("message", pE);
          const lE = new Uint8Array(XE.byteLength);
          lE.set(new Uint8Array(XE.buffer, XE.byteOffset, XE.byteLength)), IE.postMessage({
            action: "transcode",
            id: OE,
            imageData: lE,
            config: mE,
            ignoreSupportedFormats: false
          }, [lE.buffer])
        }), (EE => {
          uE(EE)
        }))
      }))
    }, eE = (EE, mE) => {
      let XE = mE._gl?.TEXTURE_2D;
      EE.isCube && (XE = mE._gl?.TEXTURE_CUBE_MAP), mE._bindTextureDirectly(XE, EE, !0)
    }, AE = (EE, mE) => {
      const XE = EE.LJ();
      for (let OE = 0; OE < mE.fileInfo.images.length; OE++) {
        const DE = mE.fileInfo.images[OE].levels[0];
        if (EE._invertVScale = EE.invertY, -1 === mE.format || mE.format === uE.cTFRGB565)
          if (EE.type = 10, EE.format = 4, !XE._features.basisNeedsPOT || Math.log2(DE.width) % 1 === 0 && Math.log2(DE.height) % 1 === 0) EE._invertVScale = !EE.invertY, EE.width = DE.width + 3 & -4, EE.height = DE.height + 3 & -4, EE.samplingMode = 2, eE(EE, XE), XE._uploadDataToTextureDirectly(EE, new Uint16Array(DE.transcodedPixels.buffer), OE, 0, 4, !0);
          else {
            const mE = new UE.c(XE, 2);
            EE._invertVScale = EE.invertY, mE.type = 10, mE.format = 4, mE.width = DE.width + 3 & -4, mE.height = DE.height + 3 & -4, eE(mE, XE), XE._uploadDataToTextureDirectly(mE, new Uint16Array(DE.transcodedPixels.buffer), OE, 0, 4, !0), XE._rescaleTexture(mE, EE, XE.scenes[0], XE._getInternalFormat(4), (() => {
              XE._releaseTexture(mE), eE(EE, XE)
            }))
          }
        else {
          EE.width = DE.width, EE.height = DE.height, EE.generateMipMaps = mE.fileInfo.images[OE].levels.length > 1;
          const uE = PE.GetInternalFormatFromBasisFormat(mE.format, XE);
          EE.format = uE, eE(EE, XE);
          const UE = mE.fileInfo.images[OE].levels;
          for (let mE = 0; mE < UE.length; mE++) {
            const pE = UE[mE];
            XE._uploadCompressedDataToTextureDirectly(EE, uE, pE.width, pE.height, pE.transcodedPixels, OE, mE)
          }!XE._features.basisNeedsPOT || Math.log2(EE.width) % 1 === 0 && Math.log2(EE.height) % 1 === 0 || (pE.d.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), EE._cachedWrapU = lE.e.CLAMP_ADDRESSMODE, EE._cachedWrapV = lE.e.CLAMP_ADDRESSMODE)
        }
      }
    }, PE = {
      JSModuleURL: qE.JSModuleURL,
      WasmModuleURL: qE.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (EE, mE) => {
        let XE;
        switch (EE) {
          case uE.cTFETC1:
            XE = 36196;
            break;
          case uE.cTFBC1:
            XE = 33776;
            break;
          case uE.cTFBC4:
            XE = 33779;
            break;
          case uE.cTFASTC_4x4:
            XE = 37808;
            break;
          case uE.cTFETC2:
            XE = 37496;
            break;
          case uE.cTFBC7:
            XE = 36492
        }
        if (void 0 === XE) throw "The chosen Basis transcoder format is not currently supported";
        return XE
      },
      TranscodeAsync: ME,
      LoadTextureFromTranscodeResult: AE
    };
    class oE {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(EE, mE, XE, uE, pE) {
        if (Array.isArray(EE)) return;
        const lE = mE.LJ().getCaps(),
          UE = {
            supportedCompressionFormats: {
              etc1: !!lE.etc1,
              s3tc: !!lE.s3tc,
              pvrtc: !!lE.pvrtc,
              etc2: !!lE.etc2,
              astc: !!lE.astc,
              bc7: !!lE.bptc
            }
          };
        ME(EE, UE).then((EE => {
          const XE = EE.fileInfo.images[0].levels.length > 1 && mE.generateMipMaps;
          AE(mE, EE), mE.LJ()._setCubeMapTextureParams(mE, XE), mE.isReady = !0, mE.onLoadedObservable.notifyObservers(mE), mE.onLoadedObservable.clear(), uE && uE()
        })).catch((EE => {
          OE.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), mE.isReady = !0, pE && pE(EE)
        }))
      }
      loadData(EE, mE, XE) {
        const uE = mE.LJ().getCaps(),
          pE = {
            supportedCompressionFormats: {
              etc1: !!uE.etc1,
              s3tc: !!uE.s3tc,
              pvrtc: !!uE.pvrtc,
              etc2: !!uE.etc2,
              astc: !!uE.astc,
              bc7: !!uE.bptc
            }
          };
        ME(EE, pE).then((EE => {
          const uE = EE.fileInfo.images[0].levels[0],
            OE = EE.fileInfo.images[0].levels.length > 1 && mE.generateMipMaps;
          XE(uE.width, uE.height, OE, -1 !== EE.format, (() => {
            AE(mE, EE)
          }))
        })).catch((EE => {
          OE.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), OE.g.Warn(`Failed to transcode Basis file: ${EE}`), XE(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);