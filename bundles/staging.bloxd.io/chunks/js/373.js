export const id = 373;
export const ids = [373];
export const modules = {
  55036: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      _BasisTextureLoader: () => Kt
    });
    var kt, St = Bt(43616),
      Nt = Bt(43394),
      gt = Bt(55039),
      Lt = Bt(43362);

    function Yt() {
      const tt = 0,
        rt = 1,
        Bt = 2,
        kt = 3,
        St = 6,
        Nt = 8,
        gt = 9,
        Lt = 10,
        Yt = 14;
      let Dt = null;

      function dt(tt, rt, Bt, kt, St) {
        const Nt = tt.getImageTranscodedSizeInBytes(rt, Bt, kt);
        let gt = new Uint8Array(Nt);
        if (!tt.transcodeImage(gt, rt, Bt, kt, 1, 0)) return null;
        if (St) {
          gt = function(tt, rt, Bt, kt) {
            const St = new Uint16Array(4),
              Nt = new Uint16Array(Bt * kt),
              gt = Bt / 4,
              Lt = kt / 4;
            for (let Yt = 0; Yt < Lt; Yt++)
              for (let kt = 0; kt < gt; kt++) {
                const Lt = rt + 8 * (Yt * gt + kt);
                St[0] = tt[Lt] | tt[Lt + 1] << 8, St[1] = tt[Lt + 2] | tt[Lt + 3] << 8, St[2] = (2 * (31 & St[0]) + 1 * (31 & St[1])) / 3 | (2 * (2016 & St[0]) + 1 * (2016 & St[1])) / 3 & 2016 | (2 * (63488 & St[0]) + 1 * (63488 & St[1])) / 3 & 63488, St[3] = (2 * (31 & St[1]) + 1 * (31 & St[0])) / 3 | (2 * (2016 & St[1]) + 1 * (2016 & St[0])) / 3 & 2016 | (2 * (63488 & St[1]) + 1 * (63488 & St[0])) / 3 & 63488;
                for (let rt = 0; rt < 4; rt++) {
                  const gt = tt[Lt + 4 + rt];
                  let Dt = (4 * Yt + rt) * Bt + 4 * kt;
                  Nt[Dt++] = St[3 & gt], Nt[Dt++] = St[gt >> 2 & 3], Nt[Dt++] = St[gt >> 4 & 3], Nt[Dt] = St[gt >> 6 & 3]
                }
              }
            return Nt
          }(gt, 0, tt.getImageWidth(rt, Bt) + 3 & -4, tt.getImageHeight(rt, Bt) + 3 & -4)
        }
        return gt
      }
      onmessage = xt => {
        if ("init" === xt.data.action) {
          if (xt.data.url) try {
            importScripts(xt.data.url)
          } catch (nt) {
            postMessage({
              action: "error",
              error: nt
            })
          }
          Dt || (Dt = BASIS({
            wasmBinary: xt.data.wasmBinary
          })), null !== Dt && Dt.then((tt => {
            BASIS = tt, tt.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === xt.data.action) {
          const Dt = xt.data.config,
            nt = xt.data.imageData,
            Ut = new BASIS.BasisFile(nt),
            Mt = function(tt) {
              const rt = tt.getHasAlpha(),
                Bt = tt.getNumImages(),
                kt = [];
              for (let St = 0; St < Bt; St++) {
                const rt = {
                    levels: []
                  },
                  Bt = tt.getNumLevels(St);
                for (let kt = 0; kt < Bt; kt++) {
                  const Bt = {
                    width: tt.getImageWidth(St, kt),
                    height: tt.getImageHeight(St, kt)
                  };
                  rt.levels.push(Bt)
                }
                kt.push(rt)
              }
              return {
                hasAlpha: rt,
                images: kt
              }
            }(Ut);
          let it = xt.data.ignoreSupportedFormats ? null : function(Dt, dt) {
              let xt = null;
              Dt.supportedCompressionFormats && (xt = Dt.supportedCompressionFormats.astc ? Lt : Dt.supportedCompressionFormats.bc7 ? St : Dt.supportedCompressionFormats.s3tc ? dt.hasAlpha ? kt : Bt : Dt.supportedCompressionFormats.pvrtc ? dt.hasAlpha ? gt : Nt : Dt.supportedCompressionFormats.etc2 ? rt : Dt.supportedCompressionFormats.etc1 ? tt : Yt);
              return xt
            }(xt.data.config, Mt),
            Wt = !1;
          null === it && (Wt = !0, it = Mt.hasAlpha ? kt : Bt);
          let ft = !0;
          Ut.startTranscoding() || (ft = !1);
          const Kt = [];
          for (let tt = 0; tt < Mt.images.length && ft; tt++) {
            const rt = Mt.images[tt];
            if (void 0 === Dt.loadSingleImage || Dt.loadSingleImage === tt) {
              let Bt = rt.levels.length;
              !1 === Dt.loadMipmapLevels && (Bt = 1);
              for (let kt = 0; kt < Bt; kt++) {
                const Bt = rt.levels[kt],
                  St = dt(Ut, tt, kt, it, Wt);
                if (!St) {
                  ft = !1;
                  break
                }
                Bt.transcodedPixels = St, Kt.push(Bt.transcodedPixels.buffer)
              }
            }
          }
          Ut.close(), Ut.delete(), Wt && (it = -1), ft ? postMessage({
            action: "transcode",
            success: ft,
            id: xt.data.id,
            fileInfo: Mt,
            format: it
          }, Kt) : postMessage({
            action: "transcode",
            success: ft,
            id: xt.data.id
          })
        }
      }
    }! function(tt) {
      tt[tt.cTFETC1 = 0] = "cTFETC1", tt[tt.cTFETC2 = 1] = "cTFETC2", tt[tt.cTFBC1 = 2] = "cTFBC1", tt[tt.cTFBC3 = 3] = "cTFBC3", tt[tt.cTFBC4 = 4] = "cTFBC4", tt[tt.cTFBC5 = 5] = "cTFBC5", tt[tt.cTFBC7 = 6] = "cTFBC7", tt[tt.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", tt[tt.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", tt[tt.cTFASTC_4x4 = 10] = "cTFASTC_4x4", tt[tt.cTFATC_RGB = 11] = "cTFATC_RGB", tt[tt.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", tt[tt.cTFRGBA32 = 13] = "cTFRGBA32", tt[tt.cTFRGB565 = 14] = "cTFRGB565", tt[tt.cTFBGR565 = 15] = "cTFBGR565", tt[tt.cTFRGBA4444 = 16] = "cTFRGBA4444", tt[tt.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", tt[tt.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", tt[tt.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", tt[tt.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", tt[tt.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(kt || (kt = {}));
    const Dt = {
      JSModuleURL: `${St.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${St.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let dt = null,
      xt = null,
      nt = 0;
    const Ut = async () => (dt || (dt = new Promise(((tt, rt) => {
      xt ? tt(xt) : St.f.LoadFileAsync(St.f.GetBabylonScriptURL(Dt.WasmModuleURL)).then((Bt => {
        if ("function" !== typeof URL) return rt("Basis transcoder requires an environment with a URL constructor");
        const kt = URL.createObjectURL(new Blob([`(${Yt})()`], {
          type: "application/javascript"
        }));
        xt = new Worker(kt), async function(tt, rt, Bt) {
          return await new Promise(((kt, Nt) => {
            const gt = rt => {
              "init" === rt.data.action ? (tt.removeEventListener("message", gt), kt(tt)) : "error" === rt.data.action && Nt(rt.data.error || "error initializing worker")
            };
            tt.addEventListener("message", gt), tt.postMessage({
              action: "init",
              url: Bt ? St.f.GetBabylonScriptURL(Bt) : void 0,
              wasmBinary: rt
            }, [rt])
          }))
        }(xt, Bt, Dt.JSModuleURL).then(tt, rt)
      })).catch(rt)
    }))), await dt), Mt = async (tt, rt) => {
      const Bt = tt instanceof ArrayBuffer ? new Uint8Array(tt) : tt;
      return await new Promise(((tt, kt) => {
        Ut().then((() => {
          const St = nt++,
            Nt = rt => {
              "transcode" === rt.data.action && rt.data.id === St && (xt.removeEventListener("message", Nt), rt.data.success ? tt(rt.data) : kt("Transcode is not supported on this device"))
            };
          xt.addEventListener("message", Nt);
          const gt = new Uint8Array(Bt.byteLength);
          gt.set(new Uint8Array(Bt.buffer, Bt.byteOffset, Bt.byteLength)), xt.postMessage({
            action: "transcode",
            id: St,
            imageData: gt,
            config: rt,
            ignoreSupportedFormats: false
          }, [gt.buffer])
        }), (tt => {
          kt(tt)
        }))
      }))
    }, it = (tt, rt) => {
      let Bt = rt._gl?.TEXTURE_2D;
      tt.isCube && (Bt = rt._gl?.TEXTURE_CUBE_MAP), rt._bindTextureDirectly(Bt, tt, !0)
    }, Wt = (tt, rt) => {
      const Bt = tt.eW();
      for (let St = 0; St < rt.fileInfo.images.length; St++) {
        const Yt = rt.fileInfo.images[St].levels[0];
        if (tt._invertVScale = tt.invertY, -1 === rt.format || rt.format === kt.cTFRGB565)
          if (tt.type = 10, tt.format = 4, !Bt._features.basisNeedsPOT || Math.log2(Yt.width) % 1 === 0 && Math.log2(Yt.height) % 1 === 0) tt._invertVScale = !tt.invertY, tt.width = Yt.width + 3 & -4, tt.height = Yt.height + 3 & -4, tt.samplingMode = 2, it(tt, Bt), Bt._uploadDataToTextureDirectly(tt, new Uint16Array(Yt.transcodedPixels.buffer), St, 0, 4, !0);
          else {
            const rt = new Lt.d(Bt, 2);
            tt._invertVScale = tt.invertY, rt.type = 10, rt.format = 4, rt.width = Yt.width + 3 & -4, rt.height = Yt.height + 3 & -4, it(rt, Bt), Bt._uploadDataToTextureDirectly(rt, new Uint16Array(Yt.transcodedPixels.buffer), St, 0, 4, !0), Bt._rescaleTexture(rt, tt, Bt.scenes[0], Bt._getInternalFormat(4), (() => {
              Bt._releaseTexture(rt), it(tt, Bt)
            }))
          }
        else {
          tt.width = Yt.width, tt.height = Yt.height, tt.generateMipMaps = rt.fileInfo.images[St].levels.length > 1;
          const kt = ft.GetInternalFormatFromBasisFormat(rt.format, Bt);
          tt.format = kt, it(tt, Bt);
          const Lt = rt.fileInfo.images[St].levels;
          for (let rt = 0; rt < Lt.length; rt++) {
            const Nt = Lt[rt];
            Bt._uploadCompressedDataToTextureDirectly(tt, kt, Nt.width, Nt.height, Nt.transcodedPixels, St, rt)
          }!Bt._features.basisNeedsPOT || Math.log2(tt.width) % 1 === 0 && Math.log2(tt.height) % 1 === 0 || (Nt.d.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), tt._cachedWrapU = gt.b.CLAMP_ADDRESSMODE, tt._cachedWrapV = gt.b.CLAMP_ADDRESSMODE)
        }
      }
    }, ft = {
      JSModuleURL: Dt.JSModuleURL,
      WasmModuleURL: Dt.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (tt, rt) => {
        let Bt;
        switch (tt) {
          case kt.cTFETC1:
            Bt = 36196;
            break;
          case kt.cTFBC1:
            Bt = 33776;
            break;
          case kt.cTFBC4:
            Bt = 33779;
            break;
          case kt.cTFASTC_4x4:
            Bt = 37808;
            break;
          case kt.cTFETC2:
            Bt = 37496;
            break;
          case kt.cTFBC7:
            Bt = 36492
        }
        if (void 0 === Bt) throw "The chosen Basis transcoder format is not currently supported";
        return Bt
      },
      TranscodeAsync: Mt,
      LoadTextureFromTranscodeResult: Wt
    };
    class Kt {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(tt, rt, Bt, kt, Nt) {
        if (Array.isArray(tt)) return;
        const gt = rt.eW().getCaps(),
          Lt = {
            supportedCompressionFormats: {
              etc1: !!gt.etc1,
              s3tc: !!gt.s3tc,
              pvrtc: !!gt.pvrtc,
              etc2: !!gt.etc2,
              astc: !!gt.astc,
              bc7: !!gt.bptc
            }
          };
        Mt(tt, Lt).then((tt => {
          const Bt = tt.fileInfo.images[0].levels.length > 1 && rt.generateMipMaps;
          Wt(rt, tt), rt.eW()._setCubeMapTextureParams(rt, Bt), rt.isReady = !0, rt.onLoadedObservable.notifyObservers(rt), rt.onLoadedObservable.clear(), kt && kt()
        })).catch((tt => {
          St.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), rt.isReady = !0, Nt && Nt(tt)
        }))
      }
      loadData(tt, rt, Bt) {
        const kt = rt.eW().getCaps(),
          Nt = {
            supportedCompressionFormats: {
              etc1: !!kt.etc1,
              s3tc: !!kt.s3tc,
              pvrtc: !!kt.pvrtc,
              etc2: !!kt.etc2,
              astc: !!kt.astc,
              bc7: !!kt.bptc
            }
          };
        Mt(tt, Nt).then((tt => {
          const kt = tt.fileInfo.images[0].levels[0],
            St = tt.fileInfo.images[0].levels.length > 1 && rt.generateMipMaps;
          Bt(kt.width, kt.height, St, -1 !== tt.format, (() => {
            Wt(rt, tt)
          }))
        })).catch((tt => {
          St.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), St.f.Warn(`Failed to transcode Basis file: ${tt}`), Bt(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);