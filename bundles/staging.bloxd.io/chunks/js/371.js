export const id = 371;
export const ids = [371];
export const modules = {
  54858: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      _BasisTextureLoader: () => YV
    });
    var kV, iV = FV(43599),
      lV = FV(43335),
      fV = FV(54860),
      KV = FV(43315);

    function yV() {
      const VV = 0,
        GV = 1,
        FV = 2,
        kV = 3,
        iV = 6,
        lV = 8,
        fV = 9,
        KV = 10,
        yV = 14;
      let IV = null;

      function dV(VV, GV, FV, kV, iV) {
        const lV = VV.getImageTranscodedSizeInBytes(GV, FV, kV);
        let fV = new Uint8Array(lV);
        if (!VV.transcodeImage(fV, GV, FV, kV, 1, 0)) return null;
        if (iV) {
          fV = function(VV, GV, FV, kV) {
            const iV = new Uint16Array(4),
              lV = new Uint16Array(FV * kV),
              fV = FV / 4,
              KV = kV / 4;
            for (let yV = 0; yV < KV; yV++)
              for (let kV = 0; kV < fV; kV++) {
                const KV = GV + 8 * (yV * fV + kV);
                iV[0] = VV[KV] | VV[KV + 1] << 8, iV[1] = VV[KV + 2] | VV[KV + 3] << 8, iV[2] = (2 * (31 & iV[0]) + 1 * (31 & iV[1])) / 3 | (2 * (2016 & iV[0]) + 1 * (2016 & iV[1])) / 3 & 2016 | (2 * (63488 & iV[0]) + 1 * (63488 & iV[1])) / 3 & 63488, iV[3] = (2 * (31 & iV[1]) + 1 * (31 & iV[0])) / 3 | (2 * (2016 & iV[1]) + 1 * (2016 & iV[0])) / 3 & 2016 | (2 * (63488 & iV[1]) + 1 * (63488 & iV[0])) / 3 & 63488;
                for (let GV = 0; GV < 4; GV++) {
                  const fV = VV[KV + 4 + GV];
                  let IV = (4 * yV + GV) * FV + 4 * kV;
                  lV[IV++] = iV[3 & fV], lV[IV++] = iV[fV >> 2 & 3], lV[IV++] = iV[fV >> 4 & 3], lV[IV] = iV[fV >> 6 & 3]
                }
              }
            return lV
          }(fV, 0, VV.getImageWidth(GV, FV) + 3 & -4, VV.getImageHeight(GV, FV) + 3 & -4)
        }
        return fV
      }
      onmessage = XV => {
        if ("init" === XV.data.action) {
          if (XV.data.url) try {
            importScripts(XV.data.url)
          } catch (MV) {
            postMessage({
              action: "error",
              error: MV
            })
          }
          IV || (IV = BASIS({
            wasmBinary: XV.data.wasmBinary
          })), null !== IV && IV.then((VV => {
            BASIS = VV, VV.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === XV.data.action) {
          const IV = XV.data.config,
            MV = XV.data.imageData,
            LV = new BASIS.BasisFile(MV),
            jV = function(VV) {
              const GV = VV.getHasAlpha(),
                FV = VV.getNumImages(),
                kV = [];
              for (let iV = 0; iV < FV; iV++) {
                const GV = {
                    levels: []
                  },
                  FV = VV.getNumLevels(iV);
                for (let kV = 0; kV < FV; kV++) {
                  const FV = {
                    width: VV.getImageWidth(iV, kV),
                    height: VV.getImageHeight(iV, kV)
                  };
                  GV.levels.push(FV)
                }
                kV.push(GV)
              }
              return {
                hasAlpha: GV,
                images: kV
              }
            }(LV);
          let RV = XV.data.ignoreSupportedFormats ? null : function(IV, dV) {
              let XV = null;
              IV.supportedCompressionFormats && (XV = IV.supportedCompressionFormats.astc ? KV : IV.supportedCompressionFormats.bc7 ? iV : IV.supportedCompressionFormats.s3tc ? dV.hasAlpha ? kV : FV : IV.supportedCompressionFormats.pvrtc ? dV.hasAlpha ? fV : lV : IV.supportedCompressionFormats.etc2 ? GV : IV.supportedCompressionFormats.etc1 ? VV : yV);
              return XV
            }(XV.data.config, jV),
            eV = !1;
          null === RV && (eV = !0, RV = jV.hasAlpha ? kV : FV);
          let gV = !0;
          LV.startTranscoding() || (gV = !1);
          const YV = [];
          for (let VV = 0; VV < jV.images.length && gV; VV++) {
            const GV = jV.images[VV];
            if (void 0 === IV.loadSingleImage || IV.loadSingleImage === VV) {
              let FV = GV.levels.length;
              !1 === IV.loadMipmapLevels && (FV = 1);
              for (let kV = 0; kV < FV; kV++) {
                const FV = GV.levels[kV],
                  iV = dV(LV, VV, kV, RV, eV);
                if (!iV) {
                  gV = !1;
                  break
                }
                FV.transcodedPixels = iV, YV.push(FV.transcodedPixels.buffer)
              }
            }
          }
          LV.close(), LV.delete(), eV && (RV = -1), gV ? postMessage({
            action: "transcode",
            success: gV,
            id: XV.data.id,
            fileInfo: jV,
            format: RV
          }, YV) : postMessage({
            action: "transcode",
            success: gV,
            id: XV.data.id
          })
        }
      }
    }! function(VV) {
      VV[VV.cTFETC1 = 0] = "cTFETC1", VV[VV.cTFETC2 = 1] = "cTFETC2", VV[VV.cTFBC1 = 2] = "cTFBC1", VV[VV.cTFBC3 = 3] = "cTFBC3", VV[VV.cTFBC4 = 4] = "cTFBC4", VV[VV.cTFBC5 = 5] = "cTFBC5", VV[VV.cTFBC7 = 6] = "cTFBC7", VV[VV.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", VV[VV.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", VV[VV.cTFASTC_4x4 = 10] = "cTFASTC_4x4", VV[VV.cTFATC_RGB = 11] = "cTFATC_RGB", VV[VV.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", VV[VV.cTFRGBA32 = 13] = "cTFRGBA32", VV[VV.cTFRGB565 = 14] = "cTFRGB565", VV[VV.cTFBGR565 = 15] = "cTFBGR565", VV[VV.cTFRGBA4444 = 16] = "cTFRGBA4444", VV[VV.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", VV[VV.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", VV[VV.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", VV[VV.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", VV[VV.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(kV || (kV = {}));
    const IV = {
      JSModuleURL: `${iV.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${iV.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let dV = null,
      XV = null,
      MV = 0;
    const LV = async () => (dV || (dV = new Promise(((VV, GV) => {
      XV ? VV(XV) : iV.f.LoadFileAsync(iV.f.GetBabylonScriptURL(IV.WasmModuleURL)).then((FV => {
        if ("function" !== typeof URL) return GV("Basis transcoder requires an environment with a URL constructor");
        const kV = URL.createObjectURL(new Blob([`(${yV})()`], {
          type: "application/javascript"
        }));
        XV = new Worker(kV), async function(VV, GV, FV) {
          return await new Promise(((kV, lV) => {
            const fV = GV => {
              "init" === GV.data.action ? (VV.removeEventListener("message", fV), kV(VV)) : "error" === GV.data.action && lV(GV.data.error || "error initializing worker")
            };
            VV.addEventListener("message", fV), VV.postMessage({
              action: "init",
              url: FV ? iV.f.GetBabylonScriptURL(FV) : void 0,
              wasmBinary: GV
            }, [GV])
          }))
        }(XV, FV, IV.JSModuleURL).then(VV, GV)
      })).catch(GV)
    }))), await dV), jV = async (VV, GV) => {
      const FV = VV instanceof ArrayBuffer ? new Uint8Array(VV) : VV;
      return await new Promise(((VV, kV) => {
        LV().then((() => {
          const iV = MV++,
            lV = GV => {
              "transcode" === GV.data.action && GV.data.id === iV && (XV.removeEventListener("message", lV), GV.data.success ? VV(GV.data) : kV("Transcode is not supported on this device"))
            };
          XV.addEventListener("message", lV);
          const fV = new Uint8Array(FV.byteLength);
          fV.set(new Uint8Array(FV.buffer, FV.byteOffset, FV.byteLength)), XV.postMessage({
            action: "transcode",
            id: iV,
            imageData: fV,
            config: GV,
            ignoreSupportedFormats: false
          }, [fV.buffer])
        }), (VV => {
          kV(VV)
        }))
      }))
    }, RV = (VV, GV) => {
      let FV = GV._gl?.TEXTURE_2D;
      VV.isCube && (FV = GV._gl?.TEXTURE_CUBE_MAP), GV._bindTextureDirectly(FV, VV, !0)
    }, eV = (VV, GV) => {
      const FV = VV.JR();
      for (let iV = 0; iV < GV.fileInfo.images.length; iV++) {
        const yV = GV.fileInfo.images[iV].levels[0];
        if (VV._invertVScale = VV.invertY, -1 === GV.format || GV.format === kV.cTFRGB565)
          if (VV.type = 10, VV.format = 4, !FV._features.basisNeedsPOT || Math.log2(yV.width) % 1 === 0 && Math.log2(yV.height) % 1 === 0) VV._invertVScale = !VV.invertY, VV.width = yV.width + 3 & -4, VV.height = yV.height + 3 & -4, VV.samplingMode = 2, RV(VV, FV), FV._uploadDataToTextureDirectly(VV, new Uint16Array(yV.transcodedPixels.buffer), iV, 0, 4, !0);
          else {
            const GV = new KV.d(FV, 2);
            VV._invertVScale = VV.invertY, GV.type = 10, GV.format = 4, GV.width = yV.width + 3 & -4, GV.height = yV.height + 3 & -4, RV(GV, FV), FV._uploadDataToTextureDirectly(GV, new Uint16Array(yV.transcodedPixels.buffer), iV, 0, 4, !0), FV._rescaleTexture(GV, VV, FV.scenes[0], FV._getInternalFormat(4), (() => {
              FV._releaseTexture(GV), RV(VV, FV)
            }))
          }
        else {
          VV.width = yV.width, VV.height = yV.height, VV.generateMipMaps = GV.fileInfo.images[iV].levels.length > 1;
          const kV = gV.GetInternalFormatFromBasisFormat(GV.format, FV);
          VV.format = kV, RV(VV, FV);
          const KV = GV.fileInfo.images[iV].levels;
          for (let GV = 0; GV < KV.length; GV++) {
            const lV = KV[GV];
            FV._uploadCompressedDataToTextureDirectly(VV, kV, lV.width, lV.height, lV.transcodedPixels, iV, GV)
          }!FV._features.basisNeedsPOT || Math.log2(VV.width) % 1 === 0 && Math.log2(VV.height) % 1 === 0 || (lV.e.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), VV._cachedWrapU = fV.c.CLAMP_ADDRESSMODE, VV._cachedWrapV = fV.c.CLAMP_ADDRESSMODE)
        }
      }
    }, gV = {
      JSModuleURL: IV.JSModuleURL,
      WasmModuleURL: IV.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (VV, GV) => {
        let FV;
        switch (VV) {
          case kV.cTFETC1:
            FV = 36196;
            break;
          case kV.cTFBC1:
            FV = 33776;
            break;
          case kV.cTFBC4:
            FV = 33779;
            break;
          case kV.cTFASTC_4x4:
            FV = 37808;
            break;
          case kV.cTFETC2:
            FV = 37496;
            break;
          case kV.cTFBC7:
            FV = 36492
        }
        if (void 0 === FV) throw "The chosen Basis transcoder format is not currently supported";
        return FV
      },
      TranscodeAsync: jV,
      LoadTextureFromTranscodeResult: eV
    };
    class YV {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(VV, GV, FV, kV, lV) {
        if (Array.isArray(VV)) return;
        const fV = GV.JR().getCaps(),
          KV = {
            supportedCompressionFormats: {
              etc1: !!fV.etc1,
              s3tc: !!fV.s3tc,
              pvrtc: !!fV.pvrtc,
              etc2: !!fV.etc2,
              astc: !!fV.astc,
              bc7: !!fV.bptc
            }
          };
        jV(VV, KV).then((VV => {
          const FV = VV.fileInfo.images[0].levels.length > 1 && GV.generateMipMaps;
          eV(GV, VV), GV.JR()._setCubeMapTextureParams(GV, FV), GV.isReady = !0, GV.onLoadedObservable.notifyObservers(GV), GV.onLoadedObservable.clear(), kV && kV()
        })).catch((VV => {
          iV.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), GV.isReady = !0, lV && lV(VV)
        }))
      }
      loadData(VV, GV, FV) {
        const kV = GV.JR().getCaps(),
          lV = {
            supportedCompressionFormats: {
              etc1: !!kV.etc1,
              s3tc: !!kV.s3tc,
              pvrtc: !!kV.pvrtc,
              etc2: !!kV.etc2,
              astc: !!kV.astc,
              bc7: !!kV.bptc
            }
          };
        jV(VV, lV).then((VV => {
          const kV = VV.fileInfo.images[0].levels[0],
            iV = VV.fileInfo.images[0].levels.length > 1 && GV.generateMipMaps;
          FV(kV.width, kV.height, iV, -1 !== VV.format, (() => {
            eV(GV, VV)
          }))
        })).catch((VV => {
          iV.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), iV.f.Warn(`Failed to transcode Basis file: ${VV}`), FV(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);