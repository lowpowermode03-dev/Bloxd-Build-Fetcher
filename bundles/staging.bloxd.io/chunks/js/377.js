export const id = 377;
export const ids = [377];
export const modules = {
  55796: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      _BasisTextureLoader: () => Nm
    });
    var dm, xm = Um(44330),
      Am = Um(44114),
      Dm = Um(55804),
      Bm = Um(44079);

    function Pm() {
      const mm = 0,
        Hm = 1,
        Um = 2,
        dm = 3,
        xm = 6,
        Am = 8,
        Dm = 9,
        Bm = 10,
        Pm = 14;
      let Lm = null;

      function Fm(mm, Hm, Um, dm, xm) {
        const Am = mm.getImageTranscodedSizeInBytes(Hm, Um, dm);
        let Dm = new Uint8Array(Am);
        if (!mm.transcodeImage(Dm, Hm, Um, dm, 1, 0)) return null;
        if (xm) {
          Dm = function(mm, Hm, Um, dm) {
            const xm = new Uint16Array(4),
              Am = new Uint16Array(Um * dm),
              Dm = Um / 4,
              Bm = dm / 4;
            for (let Pm = 0; Pm < Bm; Pm++)
              for (let dm = 0; dm < Dm; dm++) {
                const Bm = Hm + 8 * (Pm * Dm + dm);
                xm[0] = mm[Bm] | mm[Bm + 1] << 8, xm[1] = mm[Bm + 2] | mm[Bm + 3] << 8, xm[2] = (2 * (31 & xm[0]) + 1 * (31 & xm[1])) / 3 | (2 * (2016 & xm[0]) + 1 * (2016 & xm[1])) / 3 & 2016 | (2 * (63488 & xm[0]) + 1 * (63488 & xm[1])) / 3 & 63488, xm[3] = (2 * (31 & xm[1]) + 1 * (31 & xm[0])) / 3 | (2 * (2016 & xm[1]) + 1 * (2016 & xm[0])) / 3 & 2016 | (2 * (63488 & xm[1]) + 1 * (63488 & xm[0])) / 3 & 63488;
                for (let Hm = 0; Hm < 4; Hm++) {
                  const Dm = mm[Bm + 4 + Hm];
                  let Lm = (4 * Pm + Hm) * Um + 4 * dm;
                  Am[Lm++] = xm[3 & Dm], Am[Lm++] = xm[Dm >> 2 & 3], Am[Lm++] = xm[Dm >> 4 & 3], Am[Lm] = xm[Dm >> 6 & 3]
                }
              }
            return Am
          }(Dm, 0, mm.getImageWidth(Hm, Um) + 3 & -4, mm.getImageHeight(Hm, Um) + 3 & -4)
        }
        return Dm
      }
      onmessage = hm => {
        if ("init" === hm.data.action) {
          if (hm.data.url) try {
            importScripts(hm.data.url)
          } catch (bm) {
            postMessage({
              action: "error",
              error: bm
            })
          }
          Lm || (Lm = BASIS({
            wasmBinary: hm.data.wasmBinary
          })), null !== Lm && Lm.then((mm => {
            BASIS = mm, mm.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === hm.data.action) {
          const Lm = hm.data.config,
            bm = hm.data.imageData,
            am = new BASIS.BasisFile(bm),
            km = function(mm) {
              const Hm = mm.getHasAlpha(),
                Um = mm.getNumImages(),
                dm = [];
              for (let xm = 0; xm < Um; xm++) {
                const Hm = {
                    levels: []
                  },
                  Um = mm.getNumLevels(xm);
                for (let dm = 0; dm < Um; dm++) {
                  const Um = {
                    width: mm.getImageWidth(xm, dm),
                    height: mm.getImageHeight(xm, dm)
                  };
                  Hm.levels.push(Um)
                }
                dm.push(Hm)
              }
              return {
                hasAlpha: Hm,
                images: dm
              }
            }(am);
          let Rm = hm.data.ignoreSupportedFormats ? null : function(Lm, Fm) {
              let hm = null;
              Lm.supportedCompressionFormats && (hm = Lm.supportedCompressionFormats.astc ? Bm : Lm.supportedCompressionFormats.bc7 ? xm : Lm.supportedCompressionFormats.s3tc ? Fm.hasAlpha ? dm : Um : Lm.supportedCompressionFormats.pvrtc ? Fm.hasAlpha ? Dm : Am : Lm.supportedCompressionFormats.etc2 ? Hm : Lm.supportedCompressionFormats.etc1 ? mm : Pm);
              return hm
            }(hm.data.config, km),
            lm = !1;
          null === Rm && (lm = !0, Rm = km.hasAlpha ? dm : Um);
          let Im = !0;
          am.startTranscoding() || (Im = !1);
          const Nm = [];
          for (let mm = 0; mm < km.images.length && Im; mm++) {
            const Hm = km.images[mm];
            if (void 0 === Lm.loadSingleImage || Lm.loadSingleImage === mm) {
              let Um = Hm.levels.length;
              !1 === Lm.loadMipmapLevels && (Um = 1);
              for (let dm = 0; dm < Um; dm++) {
                const Um = Hm.levels[dm],
                  xm = Fm(am, mm, dm, Rm, lm);
                if (!xm) {
                  Im = !1;
                  break
                }
                Um.transcodedPixels = xm, Nm.push(Um.transcodedPixels.buffer)
              }
            }
          }
          am.close(), am.delete(), lm && (Rm = -1), Im ? postMessage({
            action: "transcode",
            success: Im,
            id: hm.data.id,
            fileInfo: km,
            format: Rm
          }, Nm) : postMessage({
            action: "transcode",
            success: Im,
            id: hm.data.id
          })
        }
      }
    }! function(mm) {
      mm[mm.cTFETC1 = 0] = "cTFETC1", mm[mm.cTFETC2 = 1] = "cTFETC2", mm[mm.cTFBC1 = 2] = "cTFBC1", mm[mm.cTFBC3 = 3] = "cTFBC3", mm[mm.cTFBC4 = 4] = "cTFBC4", mm[mm.cTFBC5 = 5] = "cTFBC5", mm[mm.cTFBC7 = 6] = "cTFBC7", mm[mm.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", mm[mm.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", mm[mm.cTFASTC_4x4 = 10] = "cTFASTC_4x4", mm[mm.cTFATC_RGB = 11] = "cTFATC_RGB", mm[mm.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", mm[mm.cTFRGBA32 = 13] = "cTFRGBA32", mm[mm.cTFRGB565 = 14] = "cTFRGB565", mm[mm.cTFBGR565 = 15] = "cTFBGR565", mm[mm.cTFRGBA4444 = 16] = "cTFRGBA4444", mm[mm.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", mm[mm.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", mm[mm.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", mm[mm.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", mm[mm.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(dm || (dm = {}));
    const Lm = {
      JSModuleURL: `${xm.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${xm.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let Fm = null,
      hm = null,
      bm = 0;
    const am = async () => (Fm || (Fm = new Promise(((mm, Hm) => {
      hm ? mm(hm) : xm.g.LoadFileAsync(xm.g.GetBabylonScriptURL(Lm.WasmModuleURL)).then((Um => {
        if ("function" !== typeof URL) return Hm("Basis transcoder requires an environment with a URL constructor");
        const dm = URL.createObjectURL(new Blob([`(${Pm})()`], {
          type: "application/javascript"
        }));
        hm = new Worker(dm), async function(mm, Hm, Um) {
          return await new Promise(((dm, Am) => {
            const Dm = Hm => {
              "init" === Hm.data.action ? (mm.removeEventListener("message", Dm), dm(mm)) : "error" === Hm.data.action && Am(Hm.data.error || "error initializing worker")
            };
            mm.addEventListener("message", Dm), mm.postMessage({
              action: "init",
              url: Um ? xm.g.GetBabylonScriptURL(Um) : void 0,
              wasmBinary: Hm
            }, [Hm])
          }))
        }(hm, Um, Lm.JSModuleURL).then(mm, Hm)
      })).catch(Hm)
    }))), await Fm), km = async (mm, Hm) => {
      const Um = mm instanceof ArrayBuffer ? new Uint8Array(mm) : mm;
      return await new Promise(((mm, dm) => {
        am().then((() => {
          const xm = bm++,
            Am = Hm => {
              "transcode" === Hm.data.action && Hm.data.id === xm && (hm.removeEventListener("message", Am), Hm.data.success ? mm(Hm.data) : dm("Transcode is not supported on this device"))
            };
          hm.addEventListener("message", Am);
          const Dm = new Uint8Array(Um.byteLength);
          Dm.set(new Uint8Array(Um.buffer, Um.byteOffset, Um.byteLength)), hm.postMessage({
            action: "transcode",
            id: xm,
            imageData: Dm,
            config: Hm,
            ignoreSupportedFormats: false
          }, [Dm.buffer])
        }), (mm => {
          dm(mm)
        }))
      }))
    }, Rm = (mm, Hm) => {
      let Um = Hm._gl?.TEXTURE_2D;
      mm.isCube && (Um = Hm._gl?.TEXTURE_CUBE_MAP), Hm._bindTextureDirectly(Um, mm, !0)
    }, lm = (mm, Hm) => {
      const Um = mm.JR();
      for (let xm = 0; xm < Hm.fileInfo.images.length; xm++) {
        const Pm = Hm.fileInfo.images[xm].levels[0];
        if (mm._invertVScale = mm.invertY, -1 === Hm.format || Hm.format === dm.cTFRGB565)
          if (mm.type = 10, mm.format = 4, !Um._features.basisNeedsPOT || Math.log2(Pm.width) % 1 === 0 && Math.log2(Pm.height) % 1 === 0) mm._invertVScale = !mm.invertY, mm.width = Pm.width + 3 & -4, mm.height = Pm.height + 3 & -4, mm.samplingMode = 2, Rm(mm, Um), Um._uploadDataToTextureDirectly(mm, new Uint16Array(Pm.transcodedPixels.buffer), xm, 0, 4, !0);
          else {
            const Hm = new Bm.e(Um, 2);
            mm._invertVScale = mm.invertY, Hm.type = 10, Hm.format = 4, Hm.width = Pm.width + 3 & -4, Hm.height = Pm.height + 3 & -4, Rm(Hm, Um), Um._uploadDataToTextureDirectly(Hm, new Uint16Array(Pm.transcodedPixels.buffer), xm, 0, 4, !0), Um._rescaleTexture(Hm, mm, Um.scenes[0], Um._getInternalFormat(4), (() => {
              Um._releaseTexture(Hm), Rm(mm, Um)
            }))
          }
        else {
          mm.width = Pm.width, mm.height = Pm.height, mm.generateMipMaps = Hm.fileInfo.images[xm].levels.length > 1;
          const dm = Im.GetInternalFormatFromBasisFormat(Hm.format, Um);
          mm.format = dm, Rm(mm, Um);
          const Bm = Hm.fileInfo.images[xm].levels;
          for (let Hm = 0; Hm < Bm.length; Hm++) {
            const Am = Bm[Hm];
            Um._uploadCompressedDataToTextureDirectly(mm, dm, Am.width, Am.height, Am.transcodedPixels, xm, Hm)
          }!Um._features.basisNeedsPOT || Math.log2(mm.width) % 1 === 0 && Math.log2(mm.height) % 1 === 0 || (Am.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), mm._cachedWrapU = Dm.c.CLAMP_ADDRESSMODE, mm._cachedWrapV = Dm.c.CLAMP_ADDRESSMODE)
        }
      }
    }, Im = {
      JSModuleURL: Lm.JSModuleURL,
      WasmModuleURL: Lm.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (mm, Hm) => {
        let Um;
        switch (mm) {
          case dm.cTFETC1:
            Um = 36196;
            break;
          case dm.cTFBC1:
            Um = 33776;
            break;
          case dm.cTFBC4:
            Um = 33779;
            break;
          case dm.cTFASTC_4x4:
            Um = 37808;
            break;
          case dm.cTFETC2:
            Um = 37496;
            break;
          case dm.cTFBC7:
            Um = 36492
        }
        if (void 0 === Um) throw "The chosen Basis transcoder format is not currently supported";
        return Um
      },
      TranscodeAsync: km,
      LoadTextureFromTranscodeResult: lm
    };
    class Nm {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(mm, Hm, Um, dm, Am) {
        if (Array.isArray(mm)) return;
        const Dm = Hm.JR().getCaps(),
          Bm = {
            supportedCompressionFormats: {
              etc1: !!Dm.etc1,
              s3tc: !!Dm.s3tc,
              pvrtc: !!Dm.pvrtc,
              etc2: !!Dm.etc2,
              astc: !!Dm.astc,
              bc7: !!Dm.bptc
            }
          };
        km(mm, Bm).then((mm => {
          const Um = mm.fileInfo.images[0].levels.length > 1 && Hm.generateMipMaps;
          lm(Hm, mm), Hm.JR()._setCubeMapTextureParams(Hm, Um), Hm.isReady = !0, Hm.onLoadedObservable.notifyObservers(Hm), Hm.onLoadedObservable.clear(), dm && dm()
        })).catch((mm => {
          xm.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Hm.isReady = !0, Am && Am(mm)
        }))
      }
      loadData(mm, Hm, Um) {
        const dm = Hm.JR().getCaps(),
          Am = {
            supportedCompressionFormats: {
              etc1: !!dm.etc1,
              s3tc: !!dm.s3tc,
              pvrtc: !!dm.pvrtc,
              etc2: !!dm.etc2,
              astc: !!dm.astc,
              bc7: !!dm.bptc
            }
          };
        km(mm, Am).then((mm => {
          const dm = mm.fileInfo.images[0].levels[0],
            xm = mm.fileInfo.images[0].levels.length > 1 && Hm.generateMipMaps;
          Um(dm.width, dm.height, xm, -1 !== mm.format, (() => {
            lm(Hm, mm)
          }))
        })).catch((mm => {
          xm.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), xm.g.Warn(`Failed to transcode Basis file: ${mm}`), Um(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);