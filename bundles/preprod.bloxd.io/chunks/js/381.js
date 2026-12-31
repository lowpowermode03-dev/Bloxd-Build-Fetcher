export const id = 381;
export const ids = [381];
export const modules = {
  56205: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      _BasisTextureLoader: () => rU
    });
    var EU, cU = aU(44573),
      XU = aU(44317),
      dU = aU(56211),
      HU = aU(44292);

    function sU() {
      const UU = 0,
        pU = 1,
        aU = 2,
        EU = 3,
        cU = 6,
        XU = 8,
        dU = 9,
        HU = 10,
        sU = 14;
      let hU = null;

      function DU(hU, DU) {
        let vU = null;
        return hU.supportedCompressionFormats && (vU = hU.supportedCompressionFormats.astc ? HU : hU.supportedCompressionFormats.bc7 ? cU : hU.supportedCompressionFormats.s3tc ? DU.hasAlpha ? EU : aU : hU.supportedCompressionFormats.pvrtc ? DU.hasAlpha ? dU : XU : hU.supportedCompressionFormats.etc2 ? pU : hU.supportedCompressionFormats.etc1 ? UU : sU), vU
      }

      function vU(UU) {
        const pU = UU.getHasAlpha(),
          aU = UU.getNumImages(),
          EU = [];
        for (let cU = 0; cU < aU; cU++) {
          const pU = {
              levels: []
            },
            aU = UU.getNumLevels(cU);
          for (let EU = 0; EU < aU; EU++) {
            const aU = {
              width: UU.getImageWidth(cU, EU),
              height: UU.getImageHeight(cU, EU)
            };
            pU.levels.push(aU)
          }
          EU.push(pU)
        }
        return {
          hasAlpha: pU,
          images: EU
        }
      }

      function AU(UU, pU, aU, EU, cU) {
        const XU = UU.getImageTranscodedSizeInBytes(pU, aU, EU);
        let dU = new Uint8Array(XU);
        if (!UU.transcodeImage(dU, pU, aU, EU, 1, 0)) return null;
        if (cU) {
          dU = nU(dU, 0, UU.getImageWidth(pU, aU) + 3 & -4, UU.getImageHeight(pU, aU) + 3 & -4)
        }
        return dU
      }

      function nU(UU, pU, aU, EU) {
        const cU = new Uint16Array(4),
          XU = new Uint16Array(aU * EU),
          dU = aU / 4,
          HU = EU / 4;
        for (let sU = 0; sU < HU; sU++)
          for (let EU = 0; EU < dU; EU++) {
            const HU = pU + 8 * (sU * dU + EU);
            cU[0] = UU[HU] | UU[HU + 1] << 8, cU[1] = UU[HU + 2] | UU[HU + 3] << 8, cU[2] = (2 * (31 & cU[0]) + 1 * (31 & cU[1])) / 3 | (2 * (2016 & cU[0]) + 1 * (2016 & cU[1])) / 3 & 2016 | (2 * (63488 & cU[0]) + 1 * (63488 & cU[1])) / 3 & 63488, cU[3] = (2 * (31 & cU[1]) + 1 * (31 & cU[0])) / 3 | (2 * (2016 & cU[1]) + 1 * (2016 & cU[0])) / 3 & 2016 | (2 * (63488 & cU[1]) + 1 * (63488 & cU[0])) / 3 & 63488;
            for (let pU = 0; pU < 4; pU++) {
              const dU = UU[HU + 4 + pU];
              let hU = (4 * sU + pU) * aU + 4 * EU;
              XU[hU++] = cU[3 & dU], XU[hU++] = cU[dU >> 2 & 3], XU[hU++] = cU[dU >> 4 & 3], XU[hU] = cU[dU >> 6 & 3]
            }
          }
        return XU
      }
      onmessage = UU => {
        if ("init" === UU.data.action) {
          if (UU.data.url) try {
            importScripts(UU.data.url)
          } catch (pU) {
            postMessage({
              action: "error",
              error: pU
            })
          }
          hU || (hU = BASIS({
            wasmBinary: UU.data.wasmBinary
          })), null !== hU && hU.then((UU => {
            BASIS = UU, UU.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === UU.data.action) {
          const pU = UU.data.config,
            cU = UU.data.imageData,
            XU = new BASIS.BasisFile(cU),
            dU = vU(XU);
          let HU = UU.data.ignoreSupportedFormats ? null : DU(UU.data.config, dU),
            sU = !1;
          null === HU && (sU = !0, HU = dU.hasAlpha ? EU : aU);
          let hU = !0;
          XU.startTranscoding() || (hU = !1);
          const nU = [];
          for (let UU = 0; UU < dU.images.length && hU; UU++) {
            const aU = dU.images[UU];
            if (void 0 === pU.loadSingleImage || pU.loadSingleImage === UU) {
              let EU = aU.levels.length;
              !1 === pU.loadMipmapLevels && (EU = 1);
              for (let pU = 0; pU < EU; pU++) {
                const EU = aU.levels[pU],
                  cU = AU(XU, UU, pU, HU, sU);
                if (!cU) {
                  hU = !1;
                  break
                }
                EU.transcodedPixels = cU, nU.push(EU.transcodedPixels.buffer)
              }
            }
          }
          XU.close(), XU.delete(), sU && (HU = -1), hU ? postMessage({
            action: "transcode",
            success: hU,
            id: UU.data.id,
            fileInfo: dU,
            format: HU
          }, nU) : postMessage({
            action: "transcode",
            success: hU,
            id: UU.data.id
          })
        }
      }
    }
    async function hU(UU, pU, aU) {
      return await new Promise(((EU, XU) => {
        const dU = pU => {
          "init" === pU.data.action ? (UU.removeEventListener("message", dU), EU(UU)) : "error" === pU.data.action && XU(pU.data.error || "error initializing worker")
        };
        UU.addEventListener("message", dU), UU.postMessage({
          action: "init",
          url: aU ? cU.g.GetBabylonScriptURL(aU) : void 0,
          wasmBinary: pU
        }, [pU])
      }))
    }! function(UU) {
      UU[UU.cTFETC1 = 0] = "cTFETC1", UU[UU.cTFETC2 = 1] = "cTFETC2", UU[UU.cTFBC1 = 2] = "cTFBC1", UU[UU.cTFBC3 = 3] = "cTFBC3", UU[UU.cTFBC4 = 4] = "cTFBC4", UU[UU.cTFBC5 = 5] = "cTFBC5", UU[UU.cTFBC7 = 6] = "cTFBC7", UU[UU.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", UU[UU.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", UU[UU.cTFASTC_4x4 = 10] = "cTFASTC_4x4", UU[UU.cTFATC_RGB = 11] = "cTFATC_RGB", UU[UU.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", UU[UU.cTFRGBA32 = 13] = "cTFRGBA32", UU[UU.cTFRGB565 = 14] = "cTFRGB565", UU[UU.cTFBGR565 = 15] = "cTFBGR565", UU[UU.cTFRGBA4444 = 16] = "cTFRGBA4444", UU[UU.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", UU[UU.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", UU[UU.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", UU[UU.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", UU[UU.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(EU || (EU = {}));
    const DU = {
      JSModuleURL: `${cU.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${cU.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let vU = null,
      AU = null,
      nU = 0;
    const MU = async () => (vU || (vU = new Promise(((UU, pU) => {
      AU ? UU(AU) : cU.g.LoadFileAsync(cU.g.GetBabylonScriptURL(DU.WasmModuleURL)).then((aU => {
        if ("function" !== typeof URL) return pU("Basis transcoder requires an environment with a URL constructor");
        const EU = URL.createObjectURL(new Blob([`(${sU})()`], {
          type: "application/javascript"
        }));
        AU = new Worker(EU), hU(AU, aU, DU.JSModuleURL).then(UU, pU)
      })).catch(pU)
    }))), await vU), KU = async (UU, pU) => {
      const aU = UU instanceof ArrayBuffer ? new Uint8Array(UU) : UU;
      return await new Promise(((UU, EU) => {
        MU().then((() => {
          const cU = nU++,
            XU = pU => {
              "transcode" === pU.data.action && pU.data.id === cU && (AU.removeEventListener("message", XU), pU.data.success ? UU(pU.data) : EU("Transcode is not supported on this device"))
            };
          AU.addEventListener("message", XU);
          const dU = new Uint8Array(aU.byteLength);
          dU.set(new Uint8Array(aU.buffer, aU.byteOffset, aU.byteLength)), AU.postMessage({
            action: "transcode",
            id: cU,
            imageData: dU,
            config: pU,
            ignoreSupportedFormats: false
          }, [dU.buffer])
        }), (UU => {
          EU(UU)
        }))
      }))
    }, VU = (UU, pU) => {
      let aU = pU._gl?.TEXTURE_2D;
      UU.isCube && (aU = pU._gl?.TEXTURE_CUBE_MAP), pU._bindTextureDirectly(aU, UU, !0)
    }, bU = (UU, pU) => {
      const aU = UU.KV();
      for (let cU = 0; cU < pU.fileInfo.images.length; cU++) {
        const sU = pU.fileInfo.images[cU].levels[0];
        if (UU._invertVScale = UU.invertY, -1 === pU.format || pU.format === EU.cTFRGB565)
          if (UU.type = 10, UU.format = 4, !aU._features.basisNeedsPOT || Math.log2(sU.width) % 1 === 0 && Math.log2(sU.height) % 1 === 0) UU._invertVScale = !UU.invertY, UU.width = sU.width + 3 & -4, UU.height = sU.height + 3 & -4, UU.samplingMode = 2, VU(UU, aU), aU._uploadDataToTextureDirectly(UU, new Uint16Array(sU.transcodedPixels.buffer), cU, 0, 4, !0);
          else {
            const pU = new HU.e(aU, 2);
            UU._invertVScale = UU.invertY, pU.type = 10, pU.format = 4, pU.width = sU.width + 3 & -4, pU.height = sU.height + 3 & -4, VU(pU, aU), aU._uploadDataToTextureDirectly(pU, new Uint16Array(sU.transcodedPixels.buffer), cU, 0, 4, !0), aU._rescaleTexture(pU, UU, aU.scenes[0], aU._getInternalFormat(4), (() => {
              aU._releaseTexture(pU), VU(UU, aU)
            }))
          }
        else {
          UU.width = sU.width, UU.height = sU.height, UU.generateMipMaps = pU.fileInfo.images[cU].levels.length > 1;
          const EU = CU.GetInternalFormatFromBasisFormat(pU.format, aU);
          UU.format = EU, VU(UU, aU);
          const HU = pU.fileInfo.images[cU].levels;
          for (let pU = 0; pU < HU.length; pU++) {
            const XU = HU[pU];
            aU._uploadCompressedDataToTextureDirectly(UU, EU, XU.width, XU.height, XU.transcodedPixels, cU, pU)
          }!aU._features.basisNeedsPOT || Math.log2(UU.width) % 1 === 0 && Math.log2(UU.height) % 1 === 0 || (XU.b.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), UU._cachedWrapU = dU.e.CLAMP_ADDRESSMODE, UU._cachedWrapV = dU.e.CLAMP_ADDRESSMODE)
        }
      }
    }, CU = {
      JSModuleURL: DU.JSModuleURL,
      WasmModuleURL: DU.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (UU, pU) => {
        let aU;
        switch (UU) {
          case EU.cTFETC1:
            aU = 36196;
            break;
          case EU.cTFBC1:
            aU = 33776;
            break;
          case EU.cTFBC4:
            aU = 33779;
            break;
          case EU.cTFASTC_4x4:
            aU = 37808;
            break;
          case EU.cTFETC2:
            aU = 37496;
            break;
          case EU.cTFBC7:
            aU = 36492
        }
        if (void 0 === aU) throw "The chosen Basis transcoder format is not currently supported";
        return aU
      },
      TranscodeAsync: KU,
      LoadTextureFromTranscodeResult: bU
    };
    class rU {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(UU, pU, aU, EU, XU) {
        if (Array.isArray(UU)) return;
        const dU = pU.KV().getCaps(),
          HU = {
            supportedCompressionFormats: {
              etc1: !!dU.etc1,
              s3tc: !!dU.s3tc,
              pvrtc: !!dU.pvrtc,
              etc2: !!dU.etc2,
              astc: !!dU.astc,
              bc7: !!dU.bptc
            }
          };
        KU(UU, HU).then((UU => {
          const aU = UU.fileInfo.images[0].levels.length > 1 && pU.generateMipMaps;
          bU(pU, UU), pU.KV()._setCubeMapTextureParams(pU, aU), pU.isReady = !0, pU.onLoadedObservable.notifyObservers(pU), pU.onLoadedObservable.clear(), EU && EU()
        })).catch((UU => {
          cU.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), pU.isReady = !0, XU && XU(UU)
        }))
      }
      loadData(UU, pU, aU) {
        const EU = pU.KV().getCaps(),
          XU = {
            supportedCompressionFormats: {
              etc1: !!EU.etc1,
              s3tc: !!EU.s3tc,
              pvrtc: !!EU.pvrtc,
              etc2: !!EU.etc2,
              astc: !!EU.astc,
              bc7: !!EU.bptc
            }
          };
        KU(UU, XU).then((UU => {
          const EU = UU.fileInfo.images[0].levels[0],
            cU = UU.fileInfo.images[0].levels.length > 1 && pU.generateMipMaps;
          aU(EU.width, EU.height, cU, -1 !== UU.format, (() => {
            bU(pU, UU)
          }))
        })).catch((UU => {
          cU.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), cU.g.Warn(`Failed to transcode Basis file: ${UU}`), aU(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);