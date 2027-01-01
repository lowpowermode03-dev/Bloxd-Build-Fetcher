export const id = 381;
export const ids = [381];
export const modules = {
  55786: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      _BasisTextureLoader: () => UC
    });
    var IC, wC = zC(44350),
      cC = zC(44084),
      gC = zC(55788),
      yC = zC(44064);

    function kC() {
      const CC = 0,
        FC = 1,
        zC = 2,
        IC = 3,
        wC = 6,
        cC = 8,
        gC = 9,
        yC = 10,
        kC = 14;
      let GC = null;

      function vC(GC, vC) {
        let pC = null;
        return GC.supportedCompressionFormats && (pC = GC.supportedCompressionFormats.astc ? yC : GC.supportedCompressionFormats.bc7 ? wC : GC.supportedCompressionFormats.s3tc ? vC.hasAlpha ? IC : zC : GC.supportedCompressionFormats.pvrtc ? vC.hasAlpha ? gC : cC : GC.supportedCompressionFormats.etc2 ? FC : GC.supportedCompressionFormats.etc1 ? CC : kC), pC
      }

      function pC(CC) {
        const FC = CC.getHasAlpha(),
          zC = CC.getNumImages(),
          IC = [];
        for (let wC = 0; wC < zC; wC++) {
          const FC = {
              levels: []
            },
            zC = CC.getNumLevels(wC);
          for (let IC = 0; IC < zC; IC++) {
            const zC = {
              width: CC.getImageWidth(wC, IC),
              height: CC.getImageHeight(wC, IC)
            };
            FC.levels.push(zC)
          }
          IC.push(FC)
        }
        return {
          hasAlpha: FC,
          images: IC
        }
      }

      function nC(CC, FC, zC, IC, wC) {
        const cC = CC.getImageTranscodedSizeInBytes(FC, zC, IC);
        let gC = new Uint8Array(cC);
        if (!CC.transcodeImage(gC, FC, zC, IC, 1, 0)) return null;
        if (wC) {
          gC = MC(gC, 0, CC.getImageWidth(FC, zC) + 3 & -4, CC.getImageHeight(FC, zC) + 3 & -4)
        }
        return gC
      }

      function MC(CC, FC, zC, IC) {
        const wC = new Uint16Array(4),
          cC = new Uint16Array(zC * IC),
          gC = zC / 4,
          yC = IC / 4;
        for (let kC = 0; kC < yC; kC++)
          for (let IC = 0; IC < gC; IC++) {
            const yC = FC + 8 * (kC * gC + IC);
            wC[0] = CC[yC] | CC[yC + 1] << 8, wC[1] = CC[yC + 2] | CC[yC + 3] << 8, wC[2] = (2 * (31 & wC[0]) + 1 * (31 & wC[1])) / 3 | (2 * (2016 & wC[0]) + 1 * (2016 & wC[1])) / 3 & 2016 | (2 * (63488 & wC[0]) + 1 * (63488 & wC[1])) / 3 & 63488, wC[3] = (2 * (31 & wC[1]) + 1 * (31 & wC[0])) / 3 | (2 * (2016 & wC[1]) + 1 * (2016 & wC[0])) / 3 & 2016 | (2 * (63488 & wC[1]) + 1 * (63488 & wC[0])) / 3 & 63488;
            for (let FC = 0; FC < 4; FC++) {
              const gC = CC[yC + 4 + FC];
              let GC = (4 * kC + FC) * zC + 4 * IC;
              cC[GC++] = wC[3 & gC], cC[GC++] = wC[gC >> 2 & 3], cC[GC++] = wC[gC >> 4 & 3], cC[GC] = wC[gC >> 6 & 3]
            }
          }
        return cC
      }
      onmessage = CC => {
        if ("init" === CC.data.action) {
          if (CC.data.url) try {
            importScripts(CC.data.url)
          } catch (FC) {
            postMessage({
              action: "error",
              error: FC
            })
          }
          GC || (GC = BASIS({
            wasmBinary: CC.data.wasmBinary
          })), null !== GC && GC.then((CC => {
            BASIS = CC, CC.initializeBasis(), postMessage({
              action: "init"
            })
          }))
        } else if ("transcode" === CC.data.action) {
          const FC = CC.data.config,
            wC = CC.data.imageData,
            cC = new BASIS.BasisFile(wC),
            gC = pC(cC);
          let yC = CC.data.ignoreSupportedFormats ? null : vC(CC.data.config, gC),
            kC = !1;
          null === yC && (kC = !0, yC = gC.hasAlpha ? IC : zC);
          let GC = !0;
          cC.startTranscoding() || (GC = !1);
          const MC = [];
          for (let CC = 0; CC < gC.images.length && GC; CC++) {
            const zC = gC.images[CC];
            if (void 0 === FC.loadSingleImage || FC.loadSingleImage === CC) {
              let IC = zC.levels.length;
              !1 === FC.loadMipmapLevels && (IC = 1);
              for (let FC = 0; FC < IC; FC++) {
                const IC = zC.levels[FC],
                  wC = nC(cC, CC, FC, yC, kC);
                if (!wC) {
                  GC = !1;
                  break
                }
                IC.transcodedPixels = wC, MC.push(IC.transcodedPixels.buffer)
              }
            }
          }
          cC.close(), cC.delete(), kC && (yC = -1), GC ? postMessage({
            action: "transcode",
            success: GC,
            id: CC.data.id,
            fileInfo: gC,
            format: yC
          }, MC) : postMessage({
            action: "transcode",
            success: GC,
            id: CC.data.id
          })
        }
      }
    }
    async function GC(CC, FC, zC) {
      return await new Promise(((IC, cC) => {
        const gC = FC => {
          "init" === FC.data.action ? (CC.removeEventListener("message", gC), IC(CC)) : "error" === FC.data.action && cC(FC.data.error || "error initializing worker")
        };
        CC.addEventListener("message", gC), CC.postMessage({
          action: "init",
          url: zC ? wC.g.GetBabylonScriptURL(zC) : void 0,
          wasmBinary: FC
        }, [FC])
      }))
    }! function(CC) {
      CC[CC.cTFETC1 = 0] = "cTFETC1", CC[CC.cTFETC2 = 1] = "cTFETC2", CC[CC.cTFBC1 = 2] = "cTFBC1", CC[CC.cTFBC3 = 3] = "cTFBC3", CC[CC.cTFBC4 = 4] = "cTFBC4", CC[CC.cTFBC5 = 5] = "cTFBC5", CC[CC.cTFBC7 = 6] = "cTFBC7", CC[CC.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", CC[CC.cTFPVRTC1_4_RGBA = 9] = "cTFPVRTC1_4_RGBA", CC[CC.cTFASTC_4x4 = 10] = "cTFASTC_4x4", CC[CC.cTFATC_RGB = 11] = "cTFATC_RGB", CC[CC.cTFATC_RGBA_INTERPOLATED_ALPHA = 12] = "cTFATC_RGBA_INTERPOLATED_ALPHA", CC[CC.cTFRGBA32 = 13] = "cTFRGBA32", CC[CC.cTFRGB565 = 14] = "cTFRGB565", CC[CC.cTFBGR565 = 15] = "cTFBGR565", CC[CC.cTFRGBA4444 = 16] = "cTFRGBA4444", CC[CC.cTFFXT1_RGB = 17] = "cTFFXT1_RGB", CC[CC.cTFPVRTC2_4_RGB = 18] = "cTFPVRTC2_4_RGB", CC[CC.cTFPVRTC2_4_RGBA = 19] = "cTFPVRTC2_4_RGBA", CC[CC.cTFETC2_EAC_R11 = 20] = "cTFETC2_EAC_R11", CC[CC.cTFETC2_EAC_RG11 = 21] = "cTFETC2_EAC_RG11"
    }(IC || (IC = {}));
    const vC = {
      JSModuleURL: `${wC.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
      WasmModuleURL: `${wC.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
    };
    let pC = null,
      nC = null,
      MC = 0;
    const NC = async () => (pC || (pC = new Promise(((CC, FC) => {
      nC ? CC(nC) : wC.g.LoadFileAsync(wC.g.GetBabylonScriptURL(vC.WasmModuleURL)).then((zC => {
        if ("function" !== typeof URL) return FC("Basis transcoder requires an environment with a URL constructor");
        const IC = URL.createObjectURL(new Blob([`(${kC})()`], {
          type: "application/javascript"
        }));
        nC = new Worker(IC), GC(nC, zC, vC.JSModuleURL).then(CC, FC)
      })).catch(FC)
    }))), await pC), iC = async (CC, FC) => {
      const zC = CC instanceof ArrayBuffer ? new Uint8Array(CC) : CC;
      return await new Promise(((CC, IC) => {
        NC().then((() => {
          const wC = MC++,
            cC = FC => {
              "transcode" === FC.data.action && FC.data.id === wC && (nC.removeEventListener("message", cC), FC.data.success ? CC(FC.data) : IC("Transcode is not supported on this device"))
            };
          nC.addEventListener("message", cC);
          const gC = new Uint8Array(zC.byteLength);
          gC.set(new Uint8Array(zC.buffer, zC.byteOffset, zC.byteLength)), nC.postMessage({
            action: "transcode",
            id: wC,
            imageData: gC,
            config: FC,
            ignoreSupportedFormats: false
          }, [gC.buffer])
        }), (CC => {
          IC(CC)
        }))
      }))
    }, tC = (CC, FC) => {
      let zC = FC._gl?.TEXTURE_2D;
      CC.isCube && (zC = FC._gl?.TEXTURE_CUBE_MAP), FC._bindTextureDirectly(zC, CC, !0)
    }, JC = (CC, FC) => {
      const zC = CC.AJ();
      for (let wC = 0; wC < FC.fileInfo.images.length; wC++) {
        const kC = FC.fileInfo.images[wC].levels[0];
        if (CC._invertVScale = CC.invertY, -1 === FC.format || FC.format === IC.cTFRGB565)
          if (CC.type = 10, CC.format = 4, !zC._features.basisNeedsPOT || Math.log2(kC.width) % 1 === 0 && Math.log2(kC.height) % 1 === 0) CC._invertVScale = !CC.invertY, CC.width = kC.width + 3 & -4, CC.height = kC.height + 3 & -4, CC.samplingMode = 2, tC(CC, zC), zC._uploadDataToTextureDirectly(CC, new Uint16Array(kC.transcodedPixels.buffer), wC, 0, 4, !0);
          else {
            const FC = new yC.b(zC, 2);
            CC._invertVScale = CC.invertY, FC.type = 10, FC.format = 4, FC.width = kC.width + 3 & -4, FC.height = kC.height + 3 & -4, tC(FC, zC), zC._uploadDataToTextureDirectly(FC, new Uint16Array(kC.transcodedPixels.buffer), wC, 0, 4, !0), zC._rescaleTexture(FC, CC, zC.scenes[0], zC._getInternalFormat(4), (() => {
              zC._releaseTexture(FC), tC(CC, zC)
            }))
          }
        else {
          CC.width = kC.width, CC.height = kC.height, CC.generateMipMaps = FC.fileInfo.images[wC].levels.length > 1;
          const IC = fC.GetInternalFormatFromBasisFormat(FC.format, zC);
          CC.format = IC, tC(CC, zC);
          const yC = FC.fileInfo.images[wC].levels;
          for (let FC = 0; FC < yC.length; FC++) {
            const cC = yC[FC];
            zC._uploadCompressedDataToTextureDirectly(CC, IC, cC.width, cC.height, cC.transcodedPixels, wC, FC)
          }!zC._features.basisNeedsPOT || Math.log2(CC.width) % 1 === 0 && Math.log2(CC.height) % 1 === 0 || (cC.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."), CC._cachedWrapU = gC.b.CLAMP_ADDRESSMODE, CC._cachedWrapV = gC.b.CLAMP_ADDRESSMODE)
        }
      }
    }, fC = {
      JSModuleURL: vC.JSModuleURL,
      WasmModuleURL: vC.WasmModuleURL,
      GetInternalFormatFromBasisFormat: (CC, FC) => {
        let zC;
        switch (CC) {
          case IC.cTFETC1:
            zC = 36196;
            break;
          case IC.cTFBC1:
            zC = 33776;
            break;
          case IC.cTFBC4:
            zC = 33779;
            break;
          case IC.cTFASTC_4x4:
            zC = 37808;
            break;
          case IC.cTFETC2:
            zC = 37496;
            break;
          case IC.cTFBC7:
            zC = 36492
        }
        if (void 0 === zC) throw "The chosen Basis transcoder format is not currently supported";
        return zC
      },
      TranscodeAsync: iC,
      LoadTextureFromTranscodeResult: JC
    };
    class UC {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(CC, FC, zC, IC, cC) {
        if (Array.isArray(CC)) return;
        const gC = FC.AJ().getCaps(),
          yC = {
            supportedCompressionFormats: {
              etc1: !!gC.etc1,
              s3tc: !!gC.s3tc,
              pvrtc: !!gC.pvrtc,
              etc2: !!gC.etc2,
              astc: !!gC.astc,
              bc7: !!gC.bptc
            }
          };
        iC(CC, yC).then((CC => {
          const zC = CC.fileInfo.images[0].levels.length > 1 && FC.generateMipMaps;
          JC(FC, CC), FC.AJ()._setCubeMapTextureParams(FC, zC), FC.isReady = !0, FC.onLoadedObservable.notifyObservers(FC), FC.onLoadedObservable.clear(), IC && IC()
        })).catch((CC => {
          wC.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), FC.isReady = !0, cC && cC(CC)
        }))
      }
      loadData(CC, FC, zC) {
        const IC = FC.AJ().getCaps(),
          cC = {
            supportedCompressionFormats: {
              etc1: !!IC.etc1,
              s3tc: !!IC.s3tc,
              pvrtc: !!IC.pvrtc,
              etc2: !!IC.etc2,
              astc: !!IC.astc,
              bc7: !!IC.bptc
            }
          };
        iC(CC, cC).then((CC => {
          const IC = CC.fileInfo.images[0].levels[0],
            wC = CC.fileInfo.images[0].levels.length > 1 && FC.generateMipMaps;
          zC(IC.width, IC.height, wC, -1 !== CC.format, (() => {
            JC(FC, CC)
          }))
        })).catch((CC => {
          wC.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), wC.g.Warn(`Failed to transcode Basis file: ${CC}`), zC(0, 0, !1, !1, (() => {}), !0)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);