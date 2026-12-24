export const id = 373;
export const ids = [373];
export const modules = {
  55182: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      _BasisTextureLoader: () => Yi
    });
    var ei, Ri = Ui(43552),
      Wi = Ui(43288),
      mi = Ui(55189),
      li = Ui(43258);

    function Gi() {
      const ii = 0,
        ui = 1,
        Ui = 2,
        ei = 3,
        Ri = 6,
        Wi = 8,
        mi = 9,
        li = 10,
        Gi = 14;
      let Ii = null;

      function vi(ii, ui, Ui, ei, Ri) {
        const Wi = ii.getImageTranscodedSizeInBytes(ui, Ui, ei);
        let mi = new Uint8Array(Wi);
        if (!ii.transcodeImage(mi, ui, Ui, ei, 1, 0)) return null;
        if (Ri) {
          mi = function(ii, ui, Ui, ei) {
            const Ri = new Uint16Array(4),
              Wi = new Uint16Array(Ui * ei),
              mi = Ui / 4,
              li = ei / 4;
            for (let Gi = 0; Gi < li; Gi++)
              for (let ei = 0; ei < mi; ei++) {
                const li = ui + 8 * (Gi * mi + ei);
                Ri[0] = ii[li] | ii[li + 1] << 8, Ri[1] = ii[li + 2] | ii[li + 3] << 8, Ri[2] = (2 * (31 & Ri[0]) + 1 * (31 & Ri[1])) / 3 | (2 * (2016 & Ri[0]) + 1 * (2016 & Ri[1])) / 3 & 2016 | (2 * (63488 & Ri[0]) + 1 * (63488 & Ri[1])) / 3 & 63488, Ri[3] = (2 * (31 & Ri[1]) + 1 * (31 & Ri[0])) / 3 | (2 * (2016 & Ri[1]) + 1 * (2016 & Ri[0])) / 3 & 2016 | (2 * (63488 & Ri[1]) + 1 * (63488 & Ri[0])) / 3 & 63488;
                for (let ui = 0; ui < 4; ui++) {
                  const mi = ii[li + 4 + ui];
                  let Ii = (4 * Gi + ui) * Ui + 4 * ei;
                  Wi[Ii++] = Ri[3 & mi], Wi[Ii++] = Ri[mi >> 2 & 3], Wi[Ii++] = Ri[mi >> 4 & 3], Wi[Ii] = Ri[mi >> 6 & 3]
                }
              }
            return Wi
          }(mi, 0, ii.getImageWidth(ui, Ui) + 3 & -4, ii.getImageHeight(ui, Ui) + 3 & -4)
        }
        return mi
      }
      onmessage = Si => {
        if ("init" === Si.data.action) {
          if (Si.data.url) try {
            importScripts(Si.data.url)
          } catch (Pi) {
            postMessage({
              action: "error",
              error: Pi
            })
          }
          Ii || (Ii = BASIS({
            wasmBinary: Si.data.wasmBinary
          })), null !== Ii && Ii.then((ii => {
            BASIS = ii, ii.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === Si.data.action) {
          const Ii = Si.data.config,
            Pi = Si.data.imageData,
            Di = new BASIS.BasisFile(Pi),
            Zi = function(ii) {
              const ui = ii.getHasAlpha(),
                Ui = ii.getNumImages(),
                ei = [];
              for (let Ri = 0; Ri < Ui; Ri++) {
                const ui = {
                    levels: []
                  },
                  Ui = ii.getNumLevels(Ri);
                for (let ei = 0; ei < Ui; ei++) {
                  const Ui = {
                    width: ii.getImageWidth(Ri, ei),
                    height: ii.getImageHeight(Ri, ei)
                  };
                  ui.levels.push(Ui)
                }
                ei.push(ui)
              }
              return {
                hasAlpha: ui,
                images: ei
              }
            }(Di);
          let Xi = Si.data.ignoreSupportedFormats ? null : function(Ii, vi) {
              let Si = null;
              Ii.supportedCompressionFormats && (Si = Ii.supportedCompressionFormats.astc ? li : Ii.supportedCompressionFormats.bc7 ? Ri : Ii.supportedCompressionFormats.s3tc ? vi.hasAlpha ? ei : Ui : Ii.supportedCompressionFormats.pvrtc ? vi.hasAlpha ? mi : Wi : Ii.supportedCompressionFormats.etc2 ? ui : Ii.supportedCompressionFormats.etc1 ? ii : Gi);
              return Si
            }(Si.data.config, Zi),
            Qi = !1;
          null === Xi && (Qi = !0, Xi = Zi.hasAlpha ? ei : Ui);
          let zi = !0;
          Di.startTranscoding() || (zi = !1);
          const Yi = [];
          for (let ii = 0; ii < Zi.images.length && zi; ii++) {
            const ui = Zi.images[ii];
            if (void 0 === Ii.loadSingleImage || Ii.loadSingleImage === ii) {
              let Ui = ui.levels.length;
              !1 === Ii.loadMipmapLevels && (Ui = 1);
              for (let ei = 0; ei < Ui; ei++) {
                const Ui = ui.levels[ei],
                  Ri = vi(Di, ii, ei, Xi, Qi);
                if (!Ri) {
                  zi = !1;
                  break
                }
                Ui.transcodedPixels = Ri, Yi.push(Ui.transcodedPixels.buffer)
              }
            }
          }
          Di.close(), Di.delete(), Qi && (Xi = -1), zi ? postMessage({
            action: "transcode",
            success: zi,
            id: Si.data.id,
            fileInfo: Zi,
            format: Xi
          }, Yi) : postMessage({
            action: "transcode",
            success: zi,
            id: Si.data.id
          })
        }
      }
    }! function(ii) {
      ii[ii.cTFETC1 = 0] = "cTFETC1", ii[ii.cTFETC2 = 1] = "cTFETC2", ii[ii.cTFBC1 = 2] = "cTFBC1", ii[ii.cTFBC3 = 3] = "cTFBC3", ii[ii.cTFBC4 = 4] = "cTFBC4", ii[ii.cTFBC5 = 5] = "cTFBC5", ii[ii.cTFBC7 = 6] = "cTFBC7", ii[ii.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", ii[ii.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", ii[ii.cTFASTC_4x4 = 10] = "cTFASTC_4x4", ii[ii.cTFATC_RGB = 11] = "cTFATC_RGB", ii[ii.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", ii[ii.cTFRGBA32 = 13] = "cTFRGBA32", ii[ii.cTFRGB565 = 14] = "cTFRGB565", ii[ii.cTFBGR565 = 15] = "cTFBGR565", ii[ii.cTFRGBA4444 = 16] = "cTFRGBA4444", ii[ii.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", ii[ii.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", ii[ii.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", ii[ii.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", ii[ii.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(ei || (ei = {}));
    const Ii = {
      JSModuleURL: `${Ri.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${Ri.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let vi = null,
      Si = null,
      Pi = 0;
    const Di = async () => (vi || (vi = new Promise(((ii, ui) => {
      Si ? ii(Si) : Ri.f.LoadFileAsync(Ri.f.GetBabylonScriptURL(Ii.WasmModuleURL)).then((Ui => {
        if ("function" !== typeof URL) return ui("Basis transcoder requires an environment with a URL constructor");
        const ei = URL.createObjectURL(new Blob([`(${Gi})()`], {
          type: "application/javascript"
        }));
        Si = new Worker(ei), async function(ii, ui, Ui) {
          return await new Promise(((ei, Wi) => {
            const mi = ui => {
              "init" === ui.data.action ? (ii.removeEventListener("message", mi), ei(ii)) : "error" === ui.data.action && Wi(ui.data.error || "error initializing worker")
            };
            ii.addEventListener("message", mi), ii.postMessage({
              action: "init",
              url: Ui ? Ri.f.GetBabylonScriptURL(Ui) : void 0,
              wasmBinary: ui
            }, [ui])
          }))
        }(Si, Ui, Ii.JSModuleURL).then(ii, ui)
      })).catch(ui)
    }))), await vi), Zi = async (ii, ui) => {
      const Ui = ii instanceof ArrayBuffer ? new Uint8Array(ii) : ii;
      return await new Promise(((ii, ei) => {
        Di().then((() => {
          const Ri = Pi++,
            Wi = ui => {
              "transcode" === ui.data.action && ui.data.id === Ri && (Si.removeEventListener("message", Wi), ui.data.success ? ii(ui.data) : ei("Transcode is not supported on this device"))
            };
          Si.addEventListener("message", Wi);
          const mi = new Uint8Array(Ui.byteLength);
          mi.set(new Uint8Array(Ui.buffer, Ui.byteOffset, Ui.byteLength)), Si.postMessage({
            action: "transcode",
            id: Ri,
            imageData: mi,
            config: ui,
            ignoreSupportedFormats: false
          }, [mi.buffer])
        }), (ii => {
          ei(ii)
        }))
      }))
    }, Xi = (ii, ui) => {
      let Ui = ui._gl?.TEXTURE_2D;
      ii.isCube && (Ui = ui._gl?.TEXTURE_CUBE_MAP), ui._bindTextureDirectly(Ui, ii, !0)
    }, Qi = (ii, ui) => {
      const Ui = ii.FX();
      for (let Ri = 0; Ri < ui.fileInfo.images.length; Ri++) {
        const Gi = ui.fileInfo.images[Ri].levels[0];
        if (ii._invertVScale = ii.invertY, -1 === ui.format || ui.format === ei.cTFRGB565)
          if (ii.type = 10, ii.format = 4, !Ui._features.basisNeedsPOT || Math.log2(Gi.width) % 1 === 0 && Math.log2(Gi.height) % 1 === 0) ii._invertVScale = !ii.invertY, ii.width = Gi.width + 3 & -4, ii.height = Gi.height + 3 & -4, ii.samplingMode = 2, Xi(ii, Ui), Ui._uploadDataToTextureDirectly(ii, new Uint16Array(Gi.transcodedPixels.buffer), Ri, 0, 4, !0);
          else {
            const ui = new li.d(Ui, 2);
            ii._invertVScale = ii.invertY, ui.type = 10, ui.format = 4, ui.width = Gi.width + 3 & -4, ui.height = Gi.height + 3 & -4, Xi(ui, Ui), Ui._uploadDataToTextureDirectly(ui, new Uint16Array(Gi.transcodedPixels.buffer), Ri, 0, 4, !0), Ui._rescaleTexture(ui, ii, Ui.scenes[0], Ui._getInternalFormat(4), (() => {
              Ui._releaseTexture(ui), Xi(ii, Ui)
            }))
          }
        else {
          ii.width = Gi.width, ii.height = Gi.height, ii.generateMipMaps = ui.fileInfo.images[Ri].levels.length > 1;
          const ei = zi.GetInternalFormatFromBasisFormat(ui.format, Ui);
          ii.format = ei, Xi(ii, Ui);
          const li = ui.fileInfo.images[Ri].levels;
          for (let ui = 0; ui < li.length; ui++) {
            const Wi = li[ui];
            Ui._uploadCompressedDataToTextureDirectly(ii, ei, Wi.width, Wi.height, Wi.transcodedPixels, Ri, ui)
          }!Ui._features.basisNeedsPOT || Math.log2(ii.width) % 1 === 0 && Math.log2(ii.height) % 1 === 0 || (Wi.d.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), ii._cachedWrapU = mi.e.CLAMP_ADDRESSMODE, ii._cachedWrapV = mi.e.CLAMP_ADDRESSMODE)
        }
      }
    }, zi = {
      JSModuleURL: Ii.JSModuleURL,
      WasmModuleURL: Ii.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (ii, ui) => {
        let Ui;
        switch (ii) {
          case ei.cTFETC1:
            Ui = 36196;
            break;
          case ei.cTFBC1:
            Ui = 33776;
            break;
          case ei.cTFBC4:
            Ui = 33779;
            break;
          case ei.cTFASTC_4x4:
            Ui = 37808;
            break;
          case ei.cTFETC2:
            Ui = 37496;
            break;
          case ei.cTFBC7:
            Ui = 36492
        }
        if (void 0 === Ui) throw "The chosen Basis transcoder format is not currently supported";
        return Ui
      },
      TranscodeAsync: Zi,
      LoadTextureFromTranscodeResult: Qi
    };
    class Yi {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ii, ui, Ui, ei, Wi) {
        if (Array.isArray(ii)) return;
        const mi = ui.FX().getCaps(),
          li = {
            supportedCompressionFormats: {
              etc1: !!mi.etc1,
              s3tc: !!mi.s3tc,
              pvrtc: !!mi.pvrtc,
              etc2: !!mi.etc2,
              astc: !!mi.astc,
              bc7: !!mi.bptc
            }
          };
        Zi(ii, li).then((ii => {
          const Ui = ii.fileInfo.images[0].levels.length > 1 && ui.generateMipMaps;
          Qi(ui, ii), ui.FX()._setCubeMapTextureParams(ui, Ui), ui.isReady = !0, ui.onLoadedObservable.notifyObservers(ui), ui.onLoadedObservable.clear(), ei && ei()
        })).catch((ii => {
          Ri.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), ui.isReady = !0, Wi && Wi(ii)
        }))
      }
      loadData(ii, ui, Ui) {
        const ei = ui.FX().getCaps(),
          Wi = {
            supportedCompressionFormats: {
              etc1: !!ei.etc1,
              s3tc: !!ei.s3tc,
              pvrtc: !!ei.pvrtc,
              etc2: !!ei.etc2,
              astc: !!ei.astc,
              bc7: !!ei.bptc
            }
          };
        Zi(ii, Wi).then((ii => {
          const ei = ii.fileInfo.images[0].levels[0],
            Ri = ii.fileInfo.images[0].levels.length > 1 && ui.generateMipMaps;
          Ui(ei.width, ei.height, Ri, -1 !== ii.format, (() => {
            Qi(ui, ii)
          }))
        })).catch((ii => {
          Ri.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Ri.f.Warn(`Failed to transcode Basis file: ${ii}`), Ui(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);