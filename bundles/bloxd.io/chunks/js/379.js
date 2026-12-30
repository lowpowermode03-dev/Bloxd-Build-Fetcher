export const id = 379;
export const ids = [379];
export const modules = {
  55522: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      _BasisTextureLoader: () => Pm
    });
    var am, Xm = Qm(44001),
      Om = Qm(43756),
      nm = Qm(55524),
      gm = Qm(43734);

    function Ym() {
      const mm = 0,
        xm = 1,
        Qm = 2,
        am = 3,
        Xm = 6,
        Om = 8,
        nm = 9,
        gm = 10,
        Ym = 14;
      let cm = null;

      function Km(mm, xm, Qm, am, Xm) {
        const Om = mm.getImageTranscodedSizeInBytes(xm, Qm, am);
        let nm = new Uint8Array(Om);
        if (!mm.transcodeImage(nm, xm, Qm, am, 1, 0)) return null;
        if (Xm) {
          nm = function(mm, xm, Qm, am) {
            const Xm = new Uint16Array(4),
              Om = new Uint16Array(Qm * am),
              nm = Qm / 4,
              gm = am / 4;
            for (let Ym = 0; Ym < gm; Ym++)
              for (let am = 0; am < nm; am++) {
                const gm = xm + 8 * (Ym * nm + am);
                Xm[0] = mm[gm] | mm[gm + 1] << 8, Xm[1] = mm[gm + 2] | mm[gm + 3] << 8, Xm[2] = (2 * (31 & Xm[0]) + 1 * (31 & Xm[1])) / 3 | (2 * (2016 & Xm[0]) + 1 * (2016 & Xm[1])) / 3 & 2016 | (2 * (63488 & Xm[0]) + 1 * (63488 & Xm[1])) / 3 & 63488, Xm[3] = (2 * (31 & Xm[1]) + 1 * (31 & Xm[0])) / 3 | (2 * (2016 & Xm[1]) + 1 * (2016 & Xm[0])) / 3 & 2016 | (2 * (63488 & Xm[1]) + 1 * (63488 & Xm[0])) / 3 & 63488;
                for (let xm = 0; xm < 4; xm++) {
                  const nm = mm[gm + 4 + xm];
                  let cm = (4 * Ym + xm) * Qm + 4 * am;
                  Om[cm++] = Xm[3 & nm], Om[cm++] = Xm[nm >> 2 & 3], Om[cm++] = Xm[nm >> 4 & 3], Om[cm] = Xm[nm >> 6 & 3]
                }
              }
            return Om
          }(nm, 0, mm.getImageWidth(xm, Qm) + 3 & -4, mm.getImageHeight(xm, Qm) + 3 & -4)
        }
        return nm
      }
      onmessage = ym => {
        if ("init" === ym.data.action) {
          if (ym.data.url) try {
            importScripts(ym.data.url)
          } catch (em) {
            postMessage({
              action: "error",
              error: em
            })
          }
          cm || (cm = BASIS({
            wasmBinary: ym.data.wasmBinary
          })), null !== cm && cm.then((mm => {
            BASIS = mm, mm.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === ym.data.action) {
          const cm = ym.data.config,
            em = ym.data.imageData,
            Fm = new BASIS.BasisFile(em),
            bm = function(mm) {
              const xm = mm.getHasAlpha(),
                Qm = mm.getNumImages(),
                am = [];
              for (let Xm = 0; Xm < Qm; Xm++) {
                const xm = {
                    levels: []
                  },
                  Qm = mm.getNumLevels(Xm);
                for (let am = 0; am < Qm; am++) {
                  const Qm = {
                    width: mm.getImageWidth(Xm, am),
                    height: mm.getImageHeight(Xm, am)
                  };
                  xm.levels.push(Qm)
                }
                am.push(xm)
              }
              return {
                hasAlpha: xm,
                images: am
              }
            }(Fm);
          let Vm = ym.data.ignoreSupportedFormats ? null : function(cm, Km) {
              let ym = null;
              cm.supportedCompressionFormats && (ym = cm.supportedCompressionFormats.astc ? gm : cm.supportedCompressionFormats.bc7 ? Xm : cm.supportedCompressionFormats.s3tc ? Km.hasAlpha ? am : Qm : cm.supportedCompressionFormats.pvrtc ? Km.hasAlpha ? nm : Om : cm.supportedCompressionFormats.etc2 ? xm : cm.supportedCompressionFormats.etc1 ? mm : Ym);
              return ym
            }(ym.data.config, bm),
            Dm = !1;
          null === Vm && (Dm = !0, Vm = bm.hasAlpha ? am : Qm);
          let um = !0;
          Fm.startTranscoding() || (um = !1);
          const Pm = [];
          for (let mm = 0; mm < bm.images.length && um; mm++) {
            const xm = bm.images[mm];
            if (void 0 === cm.loadSingleImage || cm.loadSingleImage === mm) {
              let Qm = xm.levels.length;
              !1 === cm.loadMipmapLevels && (Qm = 1);
              for (let am = 0; am < Qm; am++) {
                const Qm = xm.levels[am],
                  Xm = Km(Fm, mm, am, Vm, Dm);
                if (!Xm) {
                  um = !1;
                  break
                }
                Qm.transcodedPixels = Xm, Pm.push(Qm.transcodedPixels.buffer)
              }
            }
          }
          Fm.close(), Fm.delete(), Dm && (Vm = -1), um ? postMessage({
            action: "transcode",
            success: um,
            id: ym.data.id,
            fileInfo: bm,
            format: Vm
          }, Pm) : postMessage({
            action: "transcode",
            success: um,
            id: ym.data.id
          })
        }
      }
    }! function(mm) {
      mm[mm.cTFETC1 = 0] = "cTFETC1", mm[mm.cTFETC2 = 1] = "cTFETC2", mm[mm.cTFBC1 = 2] = "cTFBC1", mm[mm.cTFBC3 = 3] = "cTFBC3", mm[mm.cTFBC4 = 4] = "cTFBC4", mm[mm.cTFBC5 = 5] = "cTFBC5", mm[mm.cTFBC7 = 6] = "cTFBC7", mm[mm.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", mm[mm.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", mm[mm.cTFASTC_4x4 = 10] = "cTFASTC_4x4", mm[mm.cTFATC_RGB = 11] = "cTFATC_RGB", mm[mm.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", mm[mm.cTFRGBA32 = 13] = "cTFRGBA32", mm[mm.cTFRGB565 = 14] = "cTFRGB565", mm[mm.cTFBGR565 = 15] = "cTFBGR565", mm[mm.cTFRGBA4444 = 16] = "cTFRGBA4444", mm[mm.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", mm[mm.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", mm[mm.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", mm[mm.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", mm[mm.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(am || (am = {}));
    const cm = {
      JSModuleURL: `${Xm.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${Xm.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let Km = null,
      ym = null,
      em = 0;
    const Fm = async () => (Km || (Km = new Promise(((mm, xm) => {
      ym ? mm(ym) : Xm.f.LoadFileAsync(Xm.f.GetBabylonScriptURL(cm.WasmModuleURL)).then((Qm => {
        if ("function" !== typeof URL) return xm("Basis transcoder requires an environment with a URL constructor");
        const am = URL.createObjectURL(new Blob([`(${Ym})()`], {
          type: "application/javascript"
        }));
        ym = new Worker(am), async function(mm, xm, Qm) {
          return await new Promise(((am, Om) => {
            const nm = xm => {
              "init" === xm.data.action ? (mm.removeEventListener("message", nm), am(mm)) : "error" === xm.data.action && Om(xm.data.error || "error initializing worker")
            };
            mm.addEventListener("message", nm), mm.postMessage({
              action: "init",
              url: Qm ? Xm.f.GetBabylonScriptURL(Qm) : void 0,
              wasmBinary: xm
            }, [xm])
          }))
        }(ym, Qm, cm.JSModuleURL).then(mm, xm)
      })).catch(xm)
    }))), await Km), bm = async (mm, xm) => {
      const Qm = mm instanceof ArrayBuffer ? new Uint8Array(mm) : mm;
      return await new Promise(((mm, am) => {
        Fm().then((() => {
          const Xm = em++,
            Om = xm => {
              "transcode" === xm.data.action && xm.data.id === Xm && (ym.removeEventListener("message", Om), xm.data.success ? mm(xm.data) : am("Transcode is not supported on this device"))
            };
          ym.addEventListener("message", Om);
          const nm = new Uint8Array(Qm.byteLength);
          nm.set(new Uint8Array(Qm.buffer, Qm.byteOffset, Qm.byteLength)), ym.postMessage({
            action: "transcode",
            id: Xm,
            imageData: nm,
            config: xm,
            ignoreSupportedFormats: false
          }, [nm.buffer])
        }), (mm => {
          am(mm)
        }))
      }))
    }, Vm = (mm, xm) => {
      let Qm = xm._gl?.TEXTURE_2D;
      mm.isCube && (Qm = xm._gl?.TEXTURE_CUBE_MAP), xm._bindTextureDirectly(Qm, mm, !0)
    }, Dm = (mm, xm) => {
      const Qm = mm.mD();
      for (let Xm = 0; Xm < xm.fileInfo.images.length; Xm++) {
        const Ym = xm.fileInfo.images[Xm].levels[0];
        if (mm._invertVScale = mm.invertY, -1 === xm.format || xm.format === am.cTFRGB565)
          if (mm.type = 10, mm.format = 4, !Qm._features.basisNeedsPOT || Math.log2(Ym.width) % 1 === 0 && Math.log2(Ym.height) % 1 === 0) mm._invertVScale = !mm.invertY, mm.width = Ym.width + 3 & -4, mm.height = Ym.height + 3 & -4, mm.samplingMode = 2, Vm(mm, Qm), Qm._uploadDataToTextureDirectly(mm, new Uint16Array(Ym.transcodedPixels.buffer), Xm, 0, 4, !0);
          else {
            const xm = new gm.c(Qm, 2);
            mm._invertVScale = mm.invertY, xm.type = 10, xm.format = 4, xm.width = Ym.width + 3 & -4, xm.height = Ym.height + 3 & -4, Vm(xm, Qm), Qm._uploadDataToTextureDirectly(xm, new Uint16Array(Ym.transcodedPixels.buffer), Xm, 0, 4, !0), Qm._rescaleTexture(xm, mm, Qm.scenes[0], Qm._getInternalFormat(4), (() => {
              Qm._releaseTexture(xm), Vm(mm, Qm)
            }))
          }
        else {
          mm.width = Ym.width, mm.height = Ym.height, mm.generateMipMaps = xm.fileInfo.images[Xm].levels.length > 1;
          const am = um.GetInternalFormatFromBasisFormat(xm.format, Qm);
          mm.format = am, Vm(mm, Qm);
          const gm = xm.fileInfo.images[Xm].levels;
          for (let xm = 0; xm < gm.length; xm++) {
            const Om = gm[xm];
            Qm._uploadCompressedDataToTextureDirectly(mm, am, Om.width, Om.height, Om.transcodedPixels, Xm, xm)
          }!Qm._features.basisNeedsPOT || Math.log2(mm.width) % 1 === 0 && Math.log2(mm.height) % 1 === 0 || (Om.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), mm._cachedWrapU = nm.d.CLAMP_ADDRESSMODE, mm._cachedWrapV = nm.d.CLAMP_ADDRESSMODE)
        }
      }
    }, um = {
      JSModuleURL: cm.JSModuleURL,
      WasmModuleURL: cm.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (mm, xm) => {
        let Qm;
        switch (mm) {
          case am.cTFETC1:
            Qm = 36196;
            break;
          case am.cTFBC1:
            Qm = 33776;
            break;
          case am.cTFBC4:
            Qm = 33779;
            break;
          case am.cTFASTC_4x4:
            Qm = 37808;
            break;
          case am.cTFETC2:
            Qm = 37496;
            break;
          case am.cTFBC7:
            Qm = 36492
        }
        if (void 0 === Qm) throw "The chosen Basis transcoder format is not currently supported";
        return Qm
      },
      TranscodeAsync: bm,
      LoadTextureFromTranscodeResult: Dm
    };
    class Pm {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(mm, xm, Qm, am, Om) {
        if (Array.isArray(mm)) return;
        const nm = xm.mD().getCaps(),
          gm = {
            supportedCompressionFormats: {
              etc1: !!nm.etc1,
              s3tc: !!nm.s3tc,
              pvrtc: !!nm.pvrtc,
              etc2: !!nm.etc2,
              astc: !!nm.astc,
              bc7: !!nm.bptc
            }
          };
        bm(mm, gm).then((mm => {
          const Qm = mm.fileInfo.images[0].levels.length > 1 && xm.generateMipMaps;
          Dm(xm, mm), xm.mD()._setCubeMapTextureParams(xm, Qm), xm.isReady = !0, xm.onLoadedObservable.notifyObservers(xm), xm.onLoadedObservable.clear(), am && am()
        })).catch((mm => {
          Xm.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), xm.isReady = !0, Om && Om(mm)
        }))
      }
      loadData(mm, xm, Qm) {
        const am = xm.mD().getCaps(),
          Om = {
            supportedCompressionFormats: {
              etc1: !!am.etc1,
              s3tc: !!am.s3tc,
              pvrtc: !!am.pvrtc,
              etc2: !!am.etc2,
              astc: !!am.astc,
              bc7: !!am.bptc
            }
          };
        bm(mm, Om).then((mm => {
          const am = mm.fileInfo.images[0].levels[0],
            Xm = mm.fileInfo.images[0].levels.length > 1 && xm.generateMipMaps;
          Qm(am.width, am.height, Xm, -1 !== mm.format, (() => {
            Dm(xm, mm)
          }))
        })).catch((mm => {
          Xm.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Xm.f.Warn(`Failed to transcode Basis file: ${mm}`), Qm(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);