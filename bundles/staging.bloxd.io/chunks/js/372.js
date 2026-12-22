export const id = 372;
export const ids = [372];
export const modules = {
  54998: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      _BasisTextureLoader: () => lk
    });
    var Qk, hk = Gk(43628),
      ck = Gk(43376),
      xk = Gk(55e3),
      Hk = Gk(43342);

    function Jk() {
      const kk = 0,
        mk = 1,
        Gk = 2,
        Qk = 3,
        hk = 6,
        ck = 8,
        xk = 9,
        Hk = 10,
        Jk = 14;
      let dk = null;

      function Zk(kk, mk, Gk, Qk, hk) {
        const ck = kk.getImageTranscodedSizeInBytes(mk, Gk, Qk);
        let xk = new Uint8Array(ck);
        if (!kk.transcodeImage(xk, mk, Gk, Qk, 1, 0)) return null;
        if (hk) {
          xk = function(kk, mk, Gk, Qk) {
            const hk = new Uint16Array(4),
              ck = new Uint16Array(Gk * Qk),
              xk = Gk / 4,
              Hk = Qk / 4;
            for (let Jk = 0; Jk < Hk; Jk++)
              for (let Qk = 0; Qk < xk; Qk++) {
                const Hk = mk + 8 * (Jk * xk + Qk);
                hk[0] = kk[Hk] | kk[Hk + 1] << 8, hk[1] = kk[Hk + 2] | kk[Hk + 3] << 8, hk[2] = (2 * (31 & hk[0]) + 1 * (31 & hk[1])) / 3 | (2 * (2016 & hk[0]) + 1 * (2016 & hk[1])) / 3 & 2016 | (2 * (63488 & hk[0]) + 1 * (63488 & hk[1])) / 3 & 63488, hk[3] = (2 * (31 & hk[1]) + 1 * (31 & hk[0])) / 3 | (2 * (2016 & hk[1]) + 1 * (2016 & hk[0])) / 3 & 2016 | (2 * (63488 & hk[1]) + 1 * (63488 & hk[0])) / 3 & 63488;
                for (let mk = 0; mk < 4; mk++) {
                  const xk = kk[Hk + 4 + mk];
                  let dk = (4 * Jk + mk) * Gk + 4 * Qk;
                  ck[dk++] = hk[3 & xk], ck[dk++] = hk[xk >> 2 & 3], ck[dk++] = hk[xk >> 4 & 3], ck[dk] = hk[xk >> 6 & 3]
                }
              }
            return ck
          }(xk, 0, kk.getImageWidth(mk, Gk) + 3 & -4, kk.getImageHeight(mk, Gk) + 3 & -4)
        }
        return xk
      }
      onmessage = jk => {
        if ("init" === jk.data.action) {
          if (jk.data.url) try {
            importScripts(jk.data.url)
          } catch (Mk) {
            postMessage({
              action: "error",
              error: Mk
            })
          }
          dk || (dk = BASIS({
            wasmBinary: jk.data.wasmBinary
          })), null !== dk && dk.then((kk => {
            BASIS = kk, kk.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === jk.data.action) {
          const dk = jk.data.config,
            Mk = jk.data.imageData,
            nk = new BASIS.BasisFile(Mk),
            ek = function(kk) {
              const mk = kk.getHasAlpha(),
                Gk = kk.getNumImages(),
                Qk = [];
              for (let hk = 0; hk < Gk; hk++) {
                const mk = {
                    levels: []
                  },
                  Gk = kk.getNumLevels(hk);
                for (let Qk = 0; Qk < Gk; Qk++) {
                  const Gk = {
                    width: kk.getImageWidth(hk, Qk),
                    height: kk.getImageHeight(hk, Qk)
                  };
                  mk.levels.push(Gk)
                }
                Qk.push(mk)
              }
              return {
                hasAlpha: mk,
                images: Qk
              }
            }(nk);
          let Xk = jk.data.ignoreSupportedFormats ? null : function(dk, Zk) {
              let jk = null;
              dk.supportedCompressionFormats && (jk = dk.supportedCompressionFormats.astc ? Hk : dk.supportedCompressionFormats.bc7 ? hk : dk.supportedCompressionFormats.s3tc ? Zk.hasAlpha ? Qk : Gk : dk.supportedCompressionFormats.pvrtc ? Zk.hasAlpha ? xk : ck : dk.supportedCompressionFormats.etc2 ? mk : dk.supportedCompressionFormats.etc1 ? kk : Jk);
              return jk
            }(jk.data.config, ek),
            Uk = !1;
          null === Xk && (Uk = !0, Xk = ek.hasAlpha ? Qk : Gk);
          let gk = !0;
          nk.startTranscoding() || (gk = !1);
          const lk = [];
          for (let kk = 0; kk < ek.images.length && gk; kk++) {
            const mk = ek.images[kk];
            if (void 0 === dk.loadSingleImage || dk.loadSingleImage === kk) {
              let Gk = mk.levels.length;
              !1 === dk.loadMipmapLevels && (Gk = 1);
              for (let Qk = 0; Qk < Gk; Qk++) {
                const Gk = mk.levels[Qk],
                  hk = Zk(nk, kk, Qk, Xk, Uk);
                if (!hk) {
                  gk = !1;
                  break
                }
                Gk.transcodedPixels = hk, lk.push(Gk.transcodedPixels.buffer)
              }
            }
          }
          nk.close(), nk.delete(), Uk && (Xk = -1), gk ? postMessage({
            action: "transcode",
            success: gk,
            id: jk.data.id,
            fileInfo: ek,
            format: Xk
          }, lk) : postMessage({
            action: "transcode",
            success: gk,
            id: jk.data.id
          })
        }
      }
    }! function(kk) {
      kk[kk.cTFETC1 = 0] = "cTFETC1", kk[kk.cTFETC2 = 1] = "cTFETC2", kk[kk.cTFBC1 = 2] = "cTFBC1", kk[kk.cTFBC3 = 3] = "cTFBC3", kk[kk.cTFBC4 = 4] = "cTFBC4", kk[kk.cTFBC5 = 5] = "cTFBC5", kk[kk.cTFBC7 = 6] = "cTFBC7", kk[kk.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", kk[kk.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", kk[kk.cTFASTC_4x4 = 10] = "cTFASTC_4x4", kk[kk.cTFATC_RGB = 11] = "cTFATC_RGB", kk[kk.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", kk[kk.cTFRGBA32 = 13] = "cTFRGBA32", kk[kk.cTFRGB565 = 14] = "cTFRGB565", kk[kk.cTFBGR565 = 15] = "cTFBGR565", kk[kk.cTFRGBA4444 = 16] = "cTFRGBA4444", kk[kk.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", kk[kk.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", kk[kk.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", kk[kk.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", kk[kk.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(Qk || (Qk = {}));
    const dk = {
      JSModuleURL: `${hk.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${hk.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let Zk = null,
      jk = null,
      Mk = 0;
    const nk = async () => (Zk || (Zk = new Promise(((kk, mk) => {
      jk ? kk(jk) : hk.f.LoadFileAsync(hk.f.GetBabylonScriptURL(dk.WasmModuleURL)).then((Gk => {
        if ("function" !== typeof URL) return mk("Basis transcoder requires an environment with a URL constructor");
        const Qk = URL.createObjectURL(new Blob([`(${Jk})()`], {
          type: "application/javascript"
        }));
        jk = new Worker(Qk), async function(kk, mk, Gk) {
          return await new Promise(((Qk, ck) => {
            const xk = mk => {
              "init" === mk.data.action ? (kk.removeEventListener("message", xk), Qk(kk)) : "error" === mk.data.action && ck(mk.data.error || "error initializing worker")
            };
            kk.addEventListener("message", xk), kk.postMessage({
              action: "init",
              url: Gk ? hk.f.GetBabylonScriptURL(Gk) : void 0,
              wasmBinary: mk
            }, [mk])
          }))
        }(jk, Gk, dk.JSModuleURL).then(kk, mk)
      })).catch(mk)
    }))), await Zk), ek = async (kk, mk) => {
      const Gk = kk instanceof ArrayBuffer ? new Uint8Array(kk) : kk;
      return await new Promise(((kk, Qk) => {
        nk().then((() => {
          const hk = Mk++,
            ck = mk => {
              "transcode" === mk.data.action && mk.data.id === hk && (jk.removeEventListener("message", ck), mk.data.success ? kk(mk.data) : Qk("Transcode is not supported on this device"))
            };
          jk.addEventListener("message", ck);
          const xk = new Uint8Array(Gk.byteLength);
          xk.set(new Uint8Array(Gk.buffer, Gk.byteOffset, Gk.byteLength)), jk.postMessage({
            action: "transcode",
            id: hk,
            imageData: xk,
            config: mk,
            ignoreSupportedFormats: false
          }, [xk.buffer])
        }), (kk => {
          Qk(kk)
        }))
      }))
    }, Xk = (kk, mk) => {
      let Gk = mk._gl?.TEXTURE_2D;
      kk.isCube && (Gk = mk._gl?.TEXTURE_CUBE_MAP), mk._bindTextureDirectly(Gk, kk, !0)
    }, Uk = (kk, mk) => {
      const Gk = kk.rU();
      for (let hk = 0; hk < mk.fileInfo.images.length; hk++) {
        const Jk = mk.fileInfo.images[hk].levels[0];
        if (kk._invertVScale = kk.invertY, -1 === mk.format || mk.format === Qk.cTFRGB565)
          if (kk.type = 10, kk.format = 4, !Gk._features.basisNeedsPOT || Math.log2(Jk.width) % 1 === 0 && Math.log2(Jk.height) % 1 === 0) kk._invertVScale = !kk.invertY, kk.width = Jk.width + 3 & -4, kk.height = Jk.height + 3 & -4, kk.samplingMode = 2, Xk(kk, Gk), Gk._uploadDataToTextureDirectly(kk, new Uint16Array(Jk.transcodedPixels.buffer), hk, 0, 4, !0);
          else {
            const mk = new Hk.d(Gk, 2);
            kk._invertVScale = kk.invertY, mk.type = 10, mk.format = 4, mk.width = Jk.width + 3 & -4, mk.height = Jk.height + 3 & -4, Xk(mk, Gk), Gk._uploadDataToTextureDirectly(mk, new Uint16Array(Jk.transcodedPixels.buffer), hk, 0, 4, !0), Gk._rescaleTexture(mk, kk, Gk.scenes[0], Gk._getInternalFormat(4), (() => {
              Gk._releaseTexture(mk), Xk(kk, Gk)
            }))
          }
        else {
          kk.width = Jk.width, kk.height = Jk.height, kk.generateMipMaps = mk.fileInfo.images[hk].levels.length > 1;
          const Qk = gk.GetInternalFormatFromBasisFormat(mk.format, Gk);
          kk.format = Qk, Xk(kk, Gk);
          const Hk = mk.fileInfo.images[hk].levels;
          for (let mk = 0; mk < Hk.length; mk++) {
            const ck = Hk[mk];
            Gk._uploadCompressedDataToTextureDirectly(kk, Qk, ck.width, ck.height, ck.transcodedPixels, hk, mk)
          }!Gk._features.basisNeedsPOT || Math.log2(kk.width) % 1 === 0 && Math.log2(kk.height) % 1 === 0 || (ck.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), kk._cachedWrapU = xk.d.CLAMP_ADDRESSMODE, kk._cachedWrapV = xk.d.CLAMP_ADDRESSMODE)
        }
      }
    }, gk = {
      JSModuleURL: dk.JSModuleURL,
      WasmModuleURL: dk.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (kk, mk) => {
        let Gk;
        switch (kk) {
          case Qk.cTFETC1:
            Gk = 36196;
            break;
          case Qk.cTFBC1:
            Gk = 33776;
            break;
          case Qk.cTFBC4:
            Gk = 33779;
            break;
          case Qk.cTFASTC_4x4:
            Gk = 37808;
            break;
          case Qk.cTFETC2:
            Gk = 37496;
            break;
          case Qk.cTFBC7:
            Gk = 36492
        }
        if (void 0 === Gk) throw "The chosen Basis transcoder format is not currently supported";
        return Gk
      },
      TranscodeAsync: ek,
      LoadTextureFromTranscodeResult: Uk
    };
    class lk {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(kk, mk, Gk, Qk, ck) {
        if (Array.isArray(kk)) return;
        const xk = mk.rU().getCaps(),
          Hk = {
            supportedCompressionFormats: {
              etc1: !!xk.etc1,
              s3tc: !!xk.s3tc,
              pvrtc: !!xk.pvrtc,
              etc2: !!xk.etc2,
              astc: !!xk.astc,
              bc7: !!xk.bptc
            }
          };
        ek(kk, Hk).then((kk => {
          const Gk = kk.fileInfo.images[0].levels.length > 1 && mk.generateMipMaps;
          Uk(mk, kk), mk.rU()._setCubeMapTextureParams(mk, Gk), mk.isReady = !0, mk.onLoadedObservable.notifyObservers(mk), mk.onLoadedObservable.clear(), Qk && Qk()
        })).catch((kk => {
          hk.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), mk.isReady = !0, ck && ck(kk)
        }))
      }
      loadData(kk, mk, Gk) {
        const Qk = mk.rU().getCaps(),
          ck = {
            supportedCompressionFormats: {
              etc1: !!Qk.etc1,
              s3tc: !!Qk.s3tc,
              pvrtc: !!Qk.pvrtc,
              etc2: !!Qk.etc2,
              astc: !!Qk.astc,
              bc7: !!Qk.bptc
            }
          };
        ek(kk, ck).then((kk => {
          const Qk = kk.fileInfo.images[0].levels[0],
            hk = kk.fileInfo.images[0].levels.length > 1 && mk.generateMipMaps;
          Gk(Qk.width, Qk.height, hk, -1 !== kk.format, (() => {
            Uk(mk, kk)
          }))
        })).catch((kk => {
          hk.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), hk.f.Warn(`Failed to transcode Basis file: ${kk}`), Gk(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);