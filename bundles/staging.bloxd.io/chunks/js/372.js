export const id = 372;
export const ids = [372];
export const modules = {
  55030: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      _BasisTextureLoader: () => vF
    });
    var EF, VF = yF(43680),
      UF = yF(43426),
      ZF = yF(55039),
      pF = yF(43403);

    function uF() {
      const FF = 0,
        LF = 1,
        yF = 2,
        EF = 3,
        VF = 6,
        UF = 8,
        ZF = 9,
        pF = 10,
        uF = 14;
      let HF = null;

      function NF(FF, LF, yF, EF, VF) {
        const UF = FF.getImageTranscodedSizeInBytes(LF, yF, EF);
        let ZF = new Uint8Array(UF);
        if (!FF.transcodeImage(ZF, LF, yF, EF, 1, 0)) return null;
        if (VF) {
          ZF = function(FF, LF, yF, EF) {
            const VF = new Uint16Array(4),
              UF = new Uint16Array(yF * EF),
              ZF = yF / 4,
              pF = EF / 4;
            for (let uF = 0; uF < pF; uF++)
              for (let EF = 0; EF < ZF; EF++) {
                const pF = LF + 8 * (uF * ZF + EF);
                VF[0] = FF[pF] | FF[pF + 1] << 8, VF[1] = FF[pF + 2] | FF[pF + 3] << 8, VF[2] = (2 * (31 & VF[0]) + 1 * (31 & VF[1])) / 3 | (2 * (2016 & VF[0]) + 1 * (2016 & VF[1])) / 3 & 2016 | (2 * (63488 & VF[0]) + 1 * (63488 & VF[1])) / 3 & 63488, VF[3] = (2 * (31 & VF[1]) + 1 * (31 & VF[0])) / 3 | (2 * (2016 & VF[1]) + 1 * (2016 & VF[0])) / 3 & 2016 | (2 * (63488 & VF[1]) + 1 * (63488 & VF[0])) / 3 & 63488;
                for (let LF = 0; LF < 4; LF++) {
                  const ZF = FF[pF + 4 + LF];
                  let HF = (4 * uF + LF) * yF + 4 * EF;
                  UF[HF++] = VF[3 & ZF], UF[HF++] = VF[ZF >> 2 & 3], UF[HF++] = VF[ZF >> 4 & 3], UF[HF] = VF[ZF >> 6 & 3]
                }
              }
            return UF
          }(ZF, 0, FF.getImageWidth(LF, yF) + 3 & -4, FF.getImageHeight(LF, yF) + 3 & -4)
        }
        return ZF
      }
      onmessage = rF => {
        if ("init" === rF.data.action) {
          if (rF.data.url) try {
            importScripts(rF.data.url)
          } catch (AF) {
            postMessage({
              action: "error",
              error: AF
            })
          }
          HF || (HF = BASIS({
            wasmBinary: rF.data.wasmBinary
          })), null !== HF && HF.then((FF => {
            BASIS = FF, FF.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === rF.data.action) {
          const HF = rF.data.config,
            AF = rF.data.imageData,
            CF = new BASIS.BasisFile(AF),
            JF = function(FF) {
              const LF = FF.getHasAlpha(),
                yF = FF.getNumImages(),
                EF = [];
              for (let VF = 0; VF < yF; VF++) {
                const LF = {
                    levels: []
                  },
                  yF = FF.getNumLevels(VF);
                for (let EF = 0; EF < yF; EF++) {
                  const yF = {
                    width: FF.getImageWidth(VF, EF),
                    height: FF.getImageHeight(VF, EF)
                  };
                  LF.levels.push(yF)
                }
                EF.push(LF)
              }
              return {
                hasAlpha: LF,
                images: EF
              }
            }(CF);
          let GF = rF.data.ignoreSupportedFormats ? null : function(HF, NF) {
              let rF = null;
              HF.supportedCompressionFormats && (rF = HF.supportedCompressionFormats.astc ? pF : HF.supportedCompressionFormats.bc7 ? VF : HF.supportedCompressionFormats.s3tc ? NF.hasAlpha ? EF : yF : HF.supportedCompressionFormats.pvrtc ? NF.hasAlpha ? ZF : UF : HF.supportedCompressionFormats.etc2 ? LF : HF.supportedCompressionFormats.etc1 ? FF : uF);
              return rF
            }(rF.data.config, JF),
            eF = !1;
          null === GF && (eF = !0, GF = JF.hasAlpha ? EF : yF);
          let bF = !0;
          CF.startTranscoding() || (bF = !1);
          const vF = [];
          for (let FF = 0; FF < JF.images.length && bF; FF++) {
            const LF = JF.images[FF];
            if (void 0 === HF.loadSingleImage || HF.loadSingleImage === FF) {
              let yF = LF.levels.length;
              !1 === HF.loadMipmapLevels && (yF = 1);
              for (let EF = 0; EF < yF; EF++) {
                const yF = LF.levels[EF],
                  VF = NF(CF, FF, EF, GF, eF);
                if (!VF) {
                  bF = !1;
                  break
                }
                yF.transcodedPixels = VF, vF.push(yF.transcodedPixels.buffer)
              }
            }
          }
          CF.close(), CF.delete(), eF && (GF = -1), bF ? postMessage({
            action: "transcode",
            success: bF,
            id: rF.data.id,
            fileInfo: JF,
            format: GF
          }, vF) : postMessage({
            action: "transcode",
            success: bF,
            id: rF.data.id
          })
        }
      }
    }! function(FF) {
      FF[FF.cTFETC1 = 0] = "cTFETC1", FF[FF.cTFETC2 = 1] = "cTFETC2", FF[FF.cTFBC1 = 2] = "cTFBC1", FF[FF.cTFBC3 = 3] = "cTFBC3", FF[FF.cTFBC4 = 4] = "cTFBC4", FF[FF.cTFBC5 = 5] = "cTFBC5", FF[FF.cTFBC7 = 6] = "cTFBC7", FF[FF.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", FF[FF.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", FF[FF.cTFASTC_4x4 = 10] = "cTFASTC_4x4", FF[FF.cTFATC_RGB = 11] = "cTFATC_RGB", FF[FF.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", FF[FF.cTFRGBA32 = 13] = "cTFRGBA32", FF[FF.cTFRGB565 = 14] = "cTFRGB565", FF[FF.cTFBGR565 = 15] = "cTFBGR565", FF[FF.cTFRGBA4444 = 16] = "cTFRGBA4444", FF[FF.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", FF[FF.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", FF[FF.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", FF[FF.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", FF[FF.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(EF || (EF = {}));
    const HF = {
      JSModuleURL: `${VF.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${VF.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let NF = null,
      rF = null,
      AF = 0;
    const CF = async () => (NF || (NF = new Promise(((FF, LF) => {
      rF ? FF(rF) : VF.f.LoadFileAsync(VF.f.GetBabylonScriptURL(HF.WasmModuleURL)).then((yF => {
        if ("function" !== typeof URL) return LF("Basis transcoder requires an environment with a URL constructor");
        const EF = URL.createObjectURL(new Blob([`(${uF})()`], {
          type: "application/javascript"
        }));
        rF = new Worker(EF), async function(FF, LF, yF) {
          return await new Promise(((EF, UF) => {
            const ZF = LF => {
              "init" === LF.data.action ? (FF.removeEventListener("message", ZF), EF(FF)) : "error" === LF.data.action && UF(LF.data.error || "error initializing worker")
            };
            FF.addEventListener("message", ZF), FF.postMessage({
              action: "init",
              url: yF ? VF.f.GetBabylonScriptURL(yF) : void 0,
              wasmBinary: LF
            }, [LF])
          }))
        }(rF, yF, HF.JSModuleURL).then(FF, LF)
      })).catch(LF)
    }))), await NF), JF = async (FF, LF) => {
      const yF = FF instanceof ArrayBuffer ? new Uint8Array(FF) : FF;
      return await new Promise(((FF, EF) => {
        CF().then((() => {
          const VF = AF++,
            UF = LF => {
              "transcode" === LF.data.action && LF.data.id === VF && (rF.removeEventListener("message", UF), LF.data.success ? FF(LF.data) : EF("Transcode is not supported on this device"))
            };
          rF.addEventListener("message", UF);
          const ZF = new Uint8Array(yF.byteLength);
          ZF.set(new Uint8Array(yF.buffer, yF.byteOffset, yF.byteLength)), rF.postMessage({
            action: "transcode",
            id: VF,
            imageData: ZF,
            config: LF,
            ignoreSupportedFormats: false
          }, [ZF.buffer])
        }), (FF => {
          EF(FF)
        }))
      }))
    }, GF = (FF, LF) => {
      let yF = LF._gl?.TEXTURE_2D;
      FF.isCube && (yF = LF._gl?.TEXTURE_CUBE_MAP), LF._bindTextureDirectly(yF, FF, !0)
    }, eF = (FF, LF) => {
      const yF = FF.pG();
      for (let VF = 0; VF < LF.fileInfo.images.length; VF++) {
        const uF = LF.fileInfo.images[VF].levels[0];
        if (FF._invertVScale = FF.invertY, -1 === LF.format || LF.format === EF.cTFRGB565)
          if (FF.type = 10, FF.format = 4, !yF._features.basisNeedsPOT || Math.log2(uF.width) % 1 === 0 && Math.log2(uF.height) % 1 === 0) FF._invertVScale = !FF.invertY, FF.width = uF.width + 3 & -4, FF.height = uF.height + 3 & -4, FF.samplingMode = 2, GF(FF, yF), yF._uploadDataToTextureDirectly(FF, new Uint16Array(uF.transcodedPixels.buffer), VF, 0, 4, !0);
          else {
            const LF = new pF.c(yF, 2);
            FF._invertVScale = FF.invertY, LF.type = 10, LF.format = 4, LF.width = uF.width + 3 & -4, LF.height = uF.height + 3 & -4, GF(LF, yF), yF._uploadDataToTextureDirectly(LF, new Uint16Array(uF.transcodedPixels.buffer), VF, 0, 4, !0), yF._rescaleTexture(LF, FF, yF.scenes[0], yF._getInternalFormat(4), (() => {
              yF._releaseTexture(LF), GF(FF, yF)
            }))
          }
        else {
          FF.width = uF.width, FF.height = uF.height, FF.generateMipMaps = LF.fileInfo.images[VF].levels.length > 1;
          const EF = bF.GetInternalFormatFromBasisFormat(LF.format, yF);
          FF.format = EF, GF(FF, yF);
          const pF = LF.fileInfo.images[VF].levels;
          for (let LF = 0; LF < pF.length; LF++) {
            const UF = pF[LF];
            yF._uploadCompressedDataToTextureDirectly(FF, EF, UF.width, UF.height, UF.transcodedPixels, VF, LF)
          }!yF._features.basisNeedsPOT || Math.log2(FF.width) % 1 === 0 && Math.log2(FF.height) % 1 === 0 || (UF.b.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), FF._cachedWrapU = ZF.c.CLAMP_ADDRESSMODE, FF._cachedWrapV = ZF.c.CLAMP_ADDRESSMODE)
        }
      }
    }, bF = {
      JSModuleURL: HF.JSModuleURL,
      WasmModuleURL: HF.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (FF, LF) => {
        let yF;
        switch (FF) {
          case EF.cTFETC1:
            yF = 36196;
            break;
          case EF.cTFBC1:
            yF = 33776;
            break;
          case EF.cTFBC4:
            yF = 33779;
            break;
          case EF.cTFASTC_4x4:
            yF = 37808;
            break;
          case EF.cTFETC2:
            yF = 37496;
            break;
          case EF.cTFBC7:
            yF = 36492
        }
        if (void 0 === yF) throw "The chosen Basis transcoder format is not currently supported";
        return yF
      },
      TranscodeAsync: JF,
      LoadTextureFromTranscodeResult: eF
    };
    class vF {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(FF, LF, yF, EF, UF) {
        if (Array.isArray(FF)) return;
        const ZF = LF.pG().getCaps(),
          pF = {
            supportedCompressionFormats: {
              etc1: !!ZF.etc1,
              s3tc: !!ZF.s3tc,
              pvrtc: !!ZF.pvrtc,
              etc2: !!ZF.etc2,
              astc: !!ZF.astc,
              bc7: !!ZF.bptc
            }
          };
        JF(FF, pF).then((FF => {
          const yF = FF.fileInfo.images[0].levels.length > 1 && LF.generateMipMaps;
          eF(LF, FF), LF.pG()._setCubeMapTextureParams(LF, yF), LF.isReady = !0, LF.onLoadedObservable.notifyObservers(LF), LF.onLoadedObservable.clear(), EF && EF()
        })).catch((FF => {
          VF.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), LF.isReady = !0, UF && UF(FF)
        }))
      }
      loadData(FF, LF, yF) {
        const EF = LF.pG().getCaps(),
          UF = {
            supportedCompressionFormats: {
              etc1: !!EF.etc1,
              s3tc: !!EF.s3tc,
              pvrtc: !!EF.pvrtc,
              etc2: !!EF.etc2,
              astc: !!EF.astc,
              bc7: !!EF.bptc
            }
          };
        JF(FF, UF).then((FF => {
          const EF = FF.fileInfo.images[0].levels[0],
            VF = FF.fileInfo.images[0].levels.length > 1 && LF.generateMipMaps;
          yF(EF.width, EF.height, VF, -1 !== FF.format, (() => {
            eF(LF, FF)
          }))
        })).catch((FF => {
          VF.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), VF.f.Warn(`Failed to transcode Basis file: ${FF}`), yF(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);