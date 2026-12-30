export const id = 377;
export const ids = [377];
export const modules = {
  55583: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      _BasisTextureLoader: () => nw
    });
    var sw, Kw = xw(44048),
      ow = xw(43799),
      vw = xw(55591),
      Ow = xw(43775);

    function Ww() {
      const ww = 0,
        dw = 1,
        xw = 2,
        sw = 3,
        Kw = 6,
        ow = 8,
        vw = 9,
        Ow = 10,
        Ww = 14;
      let Sw = null;

      function Cw(ww, dw, xw, sw, Kw) {
        const ow = ww.getImageTranscodedSizeInBytes(dw, xw, sw);
        let vw = new Uint8Array(ow);
        if (!ww.transcodeImage(vw, dw, xw, sw, 1, 0)) return null;
        if (Kw) {
          vw = function(ww, dw, xw, sw) {
            const Kw = new Uint16Array(4),
              ow = new Uint16Array(xw * sw),
              vw = xw / 4,
              Ow = sw / 4;
            for (let Ww = 0; Ww < Ow; Ww++)
              for (let sw = 0; sw < vw; sw++) {
                const Ow = dw + 8 * (Ww * vw + sw);
                Kw[0] = ww[Ow] | ww[Ow + 1] << 8, Kw[1] = ww[Ow + 2] | ww[Ow + 3] << 8, Kw[2] = (2 * (31 & Kw[0]) + 1 * (31 & Kw[1])) / 3 | (2 * (2016 & Kw[0]) + 1 * (2016 & Kw[1])) / 3 & 2016 | (2 * (63488 & Kw[0]) + 1 * (63488 & Kw[1])) / 3 & 63488, Kw[3] = (2 * (31 & Kw[1]) + 1 * (31 & Kw[0])) / 3 | (2 * (2016 & Kw[1]) + 1 * (2016 & Kw[0])) / 3 & 2016 | (2 * (63488 & Kw[1]) + 1 * (63488 & Kw[0])) / 3 & 63488;
                for (let dw = 0; dw < 4; dw++) {
                  const vw = ww[Ow + 4 + dw];
                  let Sw = (4 * Ww + dw) * xw + 4 * sw;
                  ow[Sw++] = Kw[3 & vw], ow[Sw++] = Kw[vw >> 2 & 3], ow[Sw++] = Kw[vw >> 4 & 3], ow[Sw] = Kw[vw >> 6 & 3]
                }
              }
            return ow
          }(vw, 0, ww.getImageWidth(dw, xw) + 3 & -4, ww.getImageHeight(dw, xw) + 3 & -4)
        }
        return vw
      }
      onmessage = Hw => {
        if ("init" === Hw.data.action) {
          if (Hw.data.url) try {
            importScripts(Hw.data.url)
          } catch (bw) {
            postMessage({
              action: "error",
              error: bw
            })
          }
          Sw || (Sw = BASIS({
            wasmBinary: Hw.data.wasmBinary
          })), null !== Sw && Sw.then((ww => {
            BASIS = ww, ww.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === Hw.data.action) {
          const Sw = Hw.data.config,
            bw = Hw.data.imageData,
            mw = new BASIS.BasisFile(bw),
            Dw = function(ww) {
              const dw = ww.getHasAlpha(),
                xw = ww.getNumImages(),
                sw = [];
              for (let Kw = 0; Kw < xw; Kw++) {
                const dw = {
                    levels: []
                  },
                  xw = ww.getNumLevels(Kw);
                for (let sw = 0; sw < xw; sw++) {
                  const xw = {
                    width: ww.getImageWidth(Kw, sw),
                    height: ww.getImageHeight(Kw, sw)
                  };
                  dw.levels.push(xw)
                }
                sw.push(dw)
              }
              return {
                hasAlpha: dw,
                images: sw
              }
            }(mw);
          let Yw = Hw.data.ignoreSupportedFormats ? null : function(Sw, Cw) {
              let Hw = null;
              Sw.supportedCompressionFormats && (Hw = Sw.supportedCompressionFormats.astc ? Ow : Sw.supportedCompressionFormats.bc7 ? Kw : Sw.supportedCompressionFormats.s3tc ? Cw.hasAlpha ? sw : xw : Sw.supportedCompressionFormats.pvrtc ? Cw.hasAlpha ? vw : ow : Sw.supportedCompressionFormats.etc2 ? dw : Sw.supportedCompressionFormats.etc1 ? ww : Ww);
              return Hw
            }(Hw.data.config, Dw),
            tw = !1;
          null === Yw && (tw = !0, Yw = Dw.hasAlpha ? sw : xw);
          let Mw = !0;
          mw.startTranscoding() || (Mw = !1);
          const nw = [];
          for (let ww = 0; ww < Dw.images.length && Mw; ww++) {
            const dw = Dw.images[ww];
            if (void 0 === Sw.loadSingleImage || Sw.loadSingleImage === ww) {
              let xw = dw.levels.length;
              !1 === Sw.loadMipmapLevels && (xw = 1);
              for (let sw = 0; sw < xw; sw++) {
                const xw = dw.levels[sw],
                  Kw = Cw(mw, ww, sw, Yw, tw);
                if (!Kw) {
                  Mw = !1;
                  break
                }
                xw.transcodedPixels = Kw, nw.push(xw.transcodedPixels.buffer)
              }
            }
          }
          mw.close(), mw.delete(), tw && (Yw = -1), Mw ? postMessage({
            action: "transcode",
            success: Mw,
            id: Hw.data.id,
            fileInfo: Dw,
            format: Yw
          }, nw) : postMessage({
            action: "transcode",
            success: Mw,
            id: Hw.data.id
          })
        }
      }
    }! function(ww) {
      ww[ww.cTFETC1 = 0] = "cTFETC1", ww[ww.cTFETC2 = 1] = "cTFETC2", ww[ww.cTFBC1 = 2] = "cTFBC1", ww[ww.cTFBC3 = 3] = "cTFBC3", ww[ww.cTFBC4 = 4] = "cTFBC4", ww[ww.cTFBC5 = 5] = "cTFBC5", ww[ww.cTFBC7 = 6] = "cTFBC7", ww[ww.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", ww[ww.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", ww[ww.cTFASTC_4x4 = 10] = "cTFASTC_4x4", ww[ww.cTFATC_RGB = 11] = "cTFATC_RGB", ww[ww.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", ww[ww.cTFRGBA32 = 13] = "cTFRGBA32", ww[ww.cTFRGB565 = 14] = "cTFRGB565", ww[ww.cTFBGR565 = 15] = "cTFBGR565", ww[ww.cTFRGBA4444 = 16] = "cTFRGBA4444", ww[ww.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", ww[ww.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", ww[ww.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", ww[ww.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", ww[ww.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(sw || (sw = {}));
    const Sw = {
      JSModuleURL: `${Kw.d._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${Kw.d._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let Cw = null,
      Hw = null,
      bw = 0;
    const mw = async () => (Cw || (Cw = new Promise(((ww, dw) => {
      Hw ? ww(Hw) : Kw.d.LoadFileAsync(Kw.d.GetBabylonScriptURL(Sw.WasmModuleURL)).then((xw => {
        if ("function" !== typeof URL) return dw("Basis transcoder requires an environment with a URL constructor");
        const sw = URL.createObjectURL(new Blob([`(${Ww})()`], {
          type: "application/javascript"
        }));
        Hw = new Worker(sw), async function(ww, dw, xw) {
          return await new Promise(((sw, ow) => {
            const vw = dw => {
              "init" === dw.data.action ? (ww.removeEventListener("message", vw), sw(ww)) : "error" === dw.data.action && ow(dw.data.error || "error initializing worker")
            };
            ww.addEventListener("message", vw), ww.postMessage({
              action: "init",
              url: xw ? Kw.d.GetBabylonScriptURL(xw) : void 0,
              wasmBinary: dw
            }, [dw])
          }))
        }(Hw, xw, Sw.JSModuleURL).then(ww, dw)
      })).catch(dw)
    }))), await Cw), Dw = async (ww, dw) => {
      const xw = ww instanceof ArrayBuffer ? new Uint8Array(ww) : ww;
      return await new Promise(((ww, sw) => {
        mw().then((() => {
          const Kw = bw++,
            ow = dw => {
              "transcode" === dw.data.action && dw.data.id === Kw && (Hw.removeEventListener("message", ow), dw.data.success ? ww(dw.data) : sw("Transcode is not supported on this device"))
            };
          Hw.addEventListener("message", ow);
          const vw = new Uint8Array(xw.byteLength);
          vw.set(new Uint8Array(xw.buffer, xw.byteOffset, xw.byteLength)), Hw.postMessage({
            action: "transcode",
            id: Kw,
            imageData: vw,
            config: dw,
            ignoreSupportedFormats: false
          }, [vw.buffer])
        }), (ww => {
          sw(ww)
        }))
      }))
    }, Yw = (ww, dw) => {
      let xw = dw._gl?.TEXTURE_2D;
      ww.isCube && (xw = dw._gl?.TEXTURE_CUBE_MAP), dw._bindTextureDirectly(xw, ww, !0)
    }, tw = (ww, dw) => {
      const xw = ww.RY();
      for (let Kw = 0; Kw < dw.fileInfo.images.length; Kw++) {
        const Ww = dw.fileInfo.images[Kw].levels[0];
        if (ww._invertVScale = ww.invertY, -1 === dw.format || dw.format === sw.cTFRGB565)
          if (ww.type = 10, ww.format = 4, !xw._features.basisNeedsPOT || Math.log2(Ww.width) % 1 === 0 && Math.log2(Ww.height) % 1 === 0) ww._invertVScale = !ww.invertY, ww.width = Ww.width + 3 & -4, ww.height = Ww.height + 3 & -4, ww.samplingMode = 2, Yw(ww, xw), xw._uploadDataToTextureDirectly(ww, new Uint16Array(Ww.transcodedPixels.buffer), Kw, 0, 4, !0);
          else {
            const dw = new Ow.e(xw, 2);
            ww._invertVScale = ww.invertY, dw.type = 10, dw.format = 4, dw.width = Ww.width + 3 & -4, dw.height = Ww.height + 3 & -4, Yw(dw, xw), xw._uploadDataToTextureDirectly(dw, new Uint16Array(Ww.transcodedPixels.buffer), Kw, 0, 4, !0), xw._rescaleTexture(dw, ww, xw.scenes[0], xw._getInternalFormat(4), (() => {
              xw._releaseTexture(dw), Yw(ww, xw)
            }))
          }
        else {
          ww.width = Ww.width, ww.height = Ww.height, ww.generateMipMaps = dw.fileInfo.images[Kw].levels.length > 1;
          const sw = Mw.GetInternalFormatFromBasisFormat(dw.format, xw);
          ww.format = sw, Yw(ww, xw);
          const Ow = dw.fileInfo.images[Kw].levels;
          for (let dw = 0; dw < Ow.length; dw++) {
            const ow = Ow[dw];
            xw._uploadCompressedDataToTextureDirectly(ww, sw, ow.width, ow.height, ow.transcodedPixels, Kw, dw)
          }!xw._features.basisNeedsPOT || Math.log2(ww.width) % 1 === 0 && Math.log2(ww.height) % 1 === 0 || (ow.d.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), ww._cachedWrapU = vw.e.CLAMP_ADDRESSMODE, ww._cachedWrapV = vw.e.CLAMP_ADDRESSMODE)
        }
      }
    }, Mw = {
      JSModuleURL: Sw.JSModuleURL,
      WasmModuleURL: Sw.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (ww, dw) => {
        let xw;
        switch (ww) {
          case sw.cTFETC1:
            xw = 36196;
            break;
          case sw.cTFBC1:
            xw = 33776;
            break;
          case sw.cTFBC4:
            xw = 33779;
            break;
          case sw.cTFASTC_4x4:
            xw = 37808;
            break;
          case sw.cTFETC2:
            xw = 37496;
            break;
          case sw.cTFBC7:
            xw = 36492
        }
        if (void 0 === xw) throw "The chosen Basis transcoder format is not currently supported";
        return xw
      },
      TranscodeAsync: Dw,
      LoadTextureFromTranscodeResult: tw
    };
    class nw {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ww, dw, xw, sw, ow) {
        if (Array.isArray(ww)) return;
        const vw = dw.RY().getCaps(),
          Ow = {
            supportedCompressionFormats: {
              etc1: !!vw.etc1,
              s3tc: !!vw.s3tc,
              pvrtc: !!vw.pvrtc,
              etc2: !!vw.etc2,
              astc: !!vw.astc,
              bc7: !!vw.bptc
            }
          };
        Dw(ww, Ow).then((ww => {
          const xw = ww.fileInfo.images[0].levels.length > 1 && dw.generateMipMaps;
          tw(dw, ww), dw.RY()._setCubeMapTextureParams(dw, xw), dw.isReady = !0, dw.onLoadedObservable.notifyObservers(dw), dw.onLoadedObservable.clear(), sw && sw()
        })).catch((ww => {
          Kw.d.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), dw.isReady = !0, ow && ow(ww)
        }))
      }
      loadData(ww, dw, xw) {
        const sw = dw.RY().getCaps(),
          ow = {
            supportedCompressionFormats: {
              etc1: !!sw.etc1,
              s3tc: !!sw.s3tc,
              pvrtc: !!sw.pvrtc,
              etc2: !!sw.etc2,
              astc: !!sw.astc,
              bc7: !!sw.bptc
            }
          };
        Dw(ww, ow).then((ww => {
          const sw = ww.fileInfo.images[0].levels[0],
            Kw = ww.fileInfo.images[0].levels.length > 1 && dw.generateMipMaps;
          xw(sw.width, sw.height, Kw, -1 !== ww.format, (() => {
            tw(dw, ww)
          }))
        })).catch((ww => {
          Kw.d.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Kw.d.Warn(`Failed to transcode Basis file: ${ww}`), xw(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);