export const id = 377;
export const ids = [377];
export const modules = {
  55671: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      _BasisTextureLoader: () => Kh
    });
    var xh, Vh = Bh(43999),
      kh = Bh(43759),
      Oh = Bh(55679),
      vh = Bh(43736);

    function Zh() {
      const hh = 0,
        bh = 1,
        Bh = 2,
        xh = 3,
        Vh = 6,
        kh = 8,
        Oh = 9,
        vh = 10,
        Zh = 14;
      let Rh = null;

      function nh(hh, bh, Bh, xh, Vh) {
        const kh = hh.getImageTranscodedSizeInBytes(bh, Bh, xh);
        let Oh = new Uint8Array(kh);
        if (!hh.transcodeImage(Oh, bh, Bh, xh, 1, 0)) return null;
        if (Vh) {
          Oh = function(hh, bh, Bh, xh) {
            const Vh = new Uint16Array(4),
              kh = new Uint16Array(Bh * xh),
              Oh = Bh / 4,
              vh = xh / 4;
            for (let Zh = 0; Zh < vh; Zh++)
              for (let xh = 0; xh < Oh; xh++) {
                const vh = bh + 8 * (Zh * Oh + xh);
                Vh[0] = hh[vh] | hh[vh + 1] << 8, Vh[1] = hh[vh + 2] | hh[vh + 3] << 8, Vh[2] = (2 * (31 & Vh[0]) + 1 * (31 & Vh[1])) / 3 | (2 * (2016 & Vh[0]) + 1 * (2016 & Vh[1])) / 3 & 2016 | (2 * (63488 & Vh[0]) + 1 * (63488 & Vh[1])) / 3 & 63488, Vh[3] = (2 * (31 & Vh[1]) + 1 * (31 & Vh[0])) / 3 | (2 * (2016 & Vh[1]) + 1 * (2016 & Vh[0])) / 3 & 2016 | (2 * (63488 & Vh[1]) + 1 * (63488 & Vh[0])) / 3 & 63488;
                for (let bh = 0; bh < 4; bh++) {
                  const Oh = hh[vh + 4 + bh];
                  let Rh = (4 * Zh + bh) * Bh + 4 * xh;
                  kh[Rh++] = Vh[3 & Oh], kh[Rh++] = Vh[Oh >> 2 & 3], kh[Rh++] = Vh[Oh >> 4 & 3], kh[Rh] = Vh[Oh >> 6 & 3]
                }
              }
            return kh
          }(Oh, 0, hh.getImageWidth(bh, Bh) + 3 & -4, hh.getImageHeight(bh, Bh) + 3 & -4)
        }
        return Oh
      }
      onmessage = oh => {
        if ("init" === oh.data.action) {
          if (oh.data.url) try {
            importScripts(oh.data.url)
          } catch (Wh) {
            postMessage({
              action: "error",
              error: Wh
            })
          }
          Rh || (Rh = BASIS({
            wasmBinary: oh.data.wasmBinary
          })), null !== Rh && Rh.then((hh => {
            BASIS = hh, hh.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === oh.data.action) {
          const Rh = oh.data.config,
            Wh = oh.data.imageData,
            Th = new BASIS.BasisFile(Wh),
            Hh = function(hh) {
              const bh = hh.getHasAlpha(),
                Bh = hh.getNumImages(),
                xh = [];
              for (let Vh = 0; Vh < Bh; Vh++) {
                const bh = {
                    levels: []
                  },
                  Bh = hh.getNumLevels(Vh);
                for (let xh = 0; xh < Bh; xh++) {
                  const Bh = {
                    width: hh.getImageWidth(Vh, xh),
                    height: hh.getImageHeight(Vh, xh)
                  };
                  bh.levels.push(Bh)
                }
                xh.push(bh)
              }
              return {
                hasAlpha: bh,
                images: xh
              }
            }(Th);
          let th = oh.data.ignoreSupportedFormats ? null : function(Rh, nh) {
              let oh = null;
              Rh.supportedCompressionFormats && (oh = Rh.supportedCompressionFormats.astc ? vh : Rh.supportedCompressionFormats.bc7 ? Vh : Rh.supportedCompressionFormats.s3tc ? nh.hasAlpha ? xh : Bh : Rh.supportedCompressionFormats.pvrtc ? nh.hasAlpha ? Oh : kh : Rh.supportedCompressionFormats.etc2 ? bh : Rh.supportedCompressionFormats.etc1 ? hh : Zh);
              return oh
            }(oh.data.config, Hh),
            fh = !1;
          null === th && (fh = !0, th = Hh.hasAlpha ? xh : Bh);
          let Xh = !0;
          Th.startTranscoding() || (Xh = !1);
          const Kh = [];
          for (let hh = 0; hh < Hh.images.length && Xh; hh++) {
            const bh = Hh.images[hh];
            if (void 0 === Rh.loadSingleImage || Rh.loadSingleImage === hh) {
              let Bh = bh.levels.length;
              !1 === Rh.loadMipmapLevels && (Bh = 1);
              for (let xh = 0; xh < Bh; xh++) {
                const Bh = bh.levels[xh],
                  Vh = nh(Th, hh, xh, th, fh);
                if (!Vh) {
                  Xh = !1;
                  break
                }
                Bh.transcodedPixels = Vh, Kh.push(Bh.transcodedPixels.buffer)
              }
            }
          }
          Th.close(), Th.delete(), fh && (th = -1), Xh ? postMessage({
            action: "transcode",
            success: Xh,
            id: oh.data.id,
            fileInfo: Hh,
            format: th
          }, Kh) : postMessage({
            action: "transcode",
            success: Xh,
            id: oh.data.id
          })
        }
      }
    }! function(hh) {
      hh[hh.cTFETC1 = 0] = "cTFETC1", hh[hh.cTFETC2 = 1] = "cTFETC2", hh[hh.cTFBC1 = 2] = "cTFBC1", hh[hh.cTFBC3 = 3] = "cTFBC3", hh[hh.cTFBC4 = 4] = "cTFBC4", hh[hh.cTFBC5 = 5] = "cTFBC5", hh[hh.cTFBC7 = 6] = "cTFBC7", hh[hh.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", hh[hh.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", hh[hh.cTFASTC_4x4 = 10] = "cTFASTC_4x4", hh[hh.cTFATC_RGB = 11] = "cTFATC_RGB", hh[hh.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", hh[hh.cTFRGBA32 = 13] = "cTFRGBA32", hh[hh.cTFRGB565 = 14] = "cTFRGB565", hh[hh.cTFBGR565 = 15] = "cTFBGR565", hh[hh.cTFRGBA4444 = 16] = "cTFRGBA4444", hh[hh.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", hh[hh.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", hh[hh.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", hh[hh.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", hh[hh.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(xh || (xh = {}));
    const Rh = {
      JSModuleURL: `${Vh.h._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${Vh.h._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let nh = null,
      oh = null,
      Wh = 0;
    const Th = async () => (nh || (nh = new Promise(((hh, bh) => {
      oh ? hh(oh) : Vh.h.LoadFileAsync(Vh.h.GetBabylonScriptURL(Rh.WasmModuleURL)).then((Bh => {
        if ("function" !== typeof URL) return bh("Basis transcoder requires an environment with a URL constructor");
        const xh = URL.createObjectURL(new Blob([`(${Zh})()`], {
          type: "application/javascript"
        }));
        oh = new Worker(xh), async function(hh, bh, Bh) {
          return await new Promise(((xh, kh) => {
            const Oh = bh => {
              "init" === bh.data.action ? (hh.removeEventListener("message", Oh), xh(hh)) : "error" === bh.data.action && kh(bh.data.error || "error initializing worker")
            };
            hh.addEventListener("message", Oh), hh.postMessage({
              action: "init",
              url: Bh ? Vh.h.GetBabylonScriptURL(Bh) : void 0,
              wasmBinary: bh
            }, [bh])
          }))
        }(oh, Bh, Rh.JSModuleURL).then(hh, bh)
      })).catch(bh)
    }))), await nh), Hh = async (hh, bh) => {
      const Bh = hh instanceof ArrayBuffer ? new Uint8Array(hh) : hh;
      return await new Promise(((hh, xh) => {
        Th().then((() => {
          const Vh = Wh++,
            kh = bh => {
              "transcode" === bh.data.action && bh.data.id === Vh && (oh.removeEventListener("message", kh), bh.data.success ? hh(bh.data) : xh("Transcode is not supported on this device"))
            };
          oh.addEventListener("message", kh);
          const Oh = new Uint8Array(Bh.byteLength);
          Oh.set(new Uint8Array(Bh.buffer, Bh.byteOffset, Bh.byteLength)), oh.postMessage({
            action: "transcode",
            id: Vh,
            imageData: Oh,
            config: bh,
            ignoreSupportedFormats: false
          }, [Oh.buffer])
        }), (hh => {
          xh(hh)
        }))
      }))
    }, th = (hh, bh) => {
      let Bh = bh._gl?.TEXTURE_2D;
      hh.isCube && (Bh = bh._gl?.TEXTURE_CUBE_MAP), bh._bindTextureDirectly(Bh, hh, !0)
    }, fh = (hh, bh) => {
      const Bh = hh.NK();
      for (let Vh = 0; Vh < bh.fileInfo.images.length; Vh++) {
        const Zh = bh.fileInfo.images[Vh].levels[0];
        if (hh._invertVScale = hh.invertY, -1 === bh.format || bh.format === xh.cTFRGB565)
          if (hh.type = 10, hh.format = 4, !Bh._features.basisNeedsPOT || Math.log2(Zh.width) % 1 === 0 && Math.log2(Zh.height) % 1 === 0) hh._invertVScale = !hh.invertY, hh.width = Zh.width + 3 & -4, hh.height = Zh.height + 3 & -4, hh.samplingMode = 2, th(hh, Bh), Bh._uploadDataToTextureDirectly(hh, new Uint16Array(Zh.transcodedPixels.buffer), Vh, 0, 4, !0);
          else {
            const bh = new vh.c(Bh, 2);
            hh._invertVScale = hh.invertY, bh.type = 10, bh.format = 4, bh.width = Zh.width + 3 & -4, bh.height = Zh.height + 3 & -4, th(bh, Bh), Bh._uploadDataToTextureDirectly(bh, new Uint16Array(Zh.transcodedPixels.buffer), Vh, 0, 4, !0), Bh._rescaleTexture(bh, hh, Bh.scenes[0], Bh._getInternalFormat(4), (() => {
              Bh._releaseTexture(bh), th(hh, Bh)
            }))
          }
        else {
          hh.width = Zh.width, hh.height = Zh.height, hh.generateMipMaps = bh.fileInfo.images[Vh].levels.length > 1;
          const xh = Xh.GetInternalFormatFromBasisFormat(bh.format, Bh);
          hh.format = xh, th(hh, Bh);
          const vh = bh.fileInfo.images[Vh].levels;
          for (let bh = 0; bh < vh.length; bh++) {
            const kh = vh[bh];
            Bh._uploadCompressedDataToTextureDirectly(hh, xh, kh.width, kh.height, kh.transcodedPixels, Vh, bh)
          }!Bh._features.basisNeedsPOT || Math.log2(hh.width) % 1 === 0 && Math.log2(hh.height) % 1 === 0 || (kh.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), hh._cachedWrapU = Oh.b.CLAMP_ADDRESSMODE, hh._cachedWrapV = Oh.b.CLAMP_ADDRESSMODE)
        }
      }
    }, Xh = {
      JSModuleURL: Rh.JSModuleURL,
      WasmModuleURL: Rh.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (hh, bh) => {
        let Bh;
        switch (hh) {
          case xh.cTFETC1:
            Bh = 36196;
            break;
          case xh.cTFBC1:
            Bh = 33776;
            break;
          case xh.cTFBC4:
            Bh = 33779;
            break;
          case xh.cTFASTC_4x4:
            Bh = 37808;
            break;
          case xh.cTFETC2:
            Bh = 37496;
            break;
          case xh.cTFBC7:
            Bh = 36492
        }
        if (void 0 === Bh) throw "The chosen Basis transcoder format is not currently supported";
        return Bh
      },
      TranscodeAsync: Hh,
      LoadTextureFromTranscodeResult: fh
    };
    class Kh {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(hh, bh, Bh, xh, kh) {
        if (Array.isArray(hh)) return;
        const Oh = bh.NK().getCaps(),
          vh = {
            supportedCompressionFormats: {
              etc1: !!Oh.etc1,
              s3tc: !!Oh.s3tc,
              pvrtc: !!Oh.pvrtc,
              etc2: !!Oh.etc2,
              astc: !!Oh.astc,
              bc7: !!Oh.bptc
            }
          };
        Hh(hh, vh).then((hh => {
          const Bh = hh.fileInfo.images[0].levels.length > 1 && bh.generateMipMaps;
          fh(bh, hh), bh.NK()._setCubeMapTextureParams(bh, Bh), bh.isReady = !0, bh.onLoadedObservable.notifyObservers(bh), bh.onLoadedObservable.clear(), xh && xh()
        })).catch((hh => {
          Vh.h.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), bh.isReady = !0, kh && kh(hh)
        }))
      }
      loadData(hh, bh, Bh) {
        const xh = bh.NK().getCaps(),
          kh = {
            supportedCompressionFormats: {
              etc1: !!xh.etc1,
              s3tc: !!xh.s3tc,
              pvrtc: !!xh.pvrtc,
              etc2: !!xh.etc2,
              astc: !!xh.astc,
              bc7: !!xh.bptc
            }
          };
        Hh(hh, kh).then((hh => {
          const xh = hh.fileInfo.images[0].levels[0],
            Vh = hh.fileInfo.images[0].levels.length > 1 && bh.generateMipMaps;
          Bh(xh.width, xh.height, Vh, -1 !== hh.format, (() => {
            fh(bh, hh)
          }))
        })).catch((hh => {
          Vh.h.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Vh.h.Warn(`Failed to transcode Basis file: ${hh}`), Bh(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);