export const id = 380;
export const ids = [380];
export const modules = {
  55761: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      _KTXTextureLoader: () => tK
    });
    var pK = iK(43770);
    class aK {
      constructor(KK, wK) {
        if (this.data = KK, this.isInvalid = !1, !aK.IsValid(KK)) return this.isInvalid = !0, void pK.d.Error("texture missing KTX identifier");
        const iK = Uint32Array.BYTES_PER_ELEMENT,
          AK = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * iK),
          XK = 67305985 === AK.getUint32(0, !0);
        return this.glType = AK.getUint32(1 * iK, XK), this.glTypeSize = AK.getUint32(2 * iK, XK), this.glFormat = AK.getUint32(3 * iK, XK), this.glInternalFormat = AK.getUint32(4 * iK, XK), this.glBaseInternalFormat = AK.getUint32(5 * iK, XK), this.pixelWidth = AK.getUint32(6 * iK, XK), this.pixelHeight = AK.getUint32(7 * iK, XK), this.pixelDepth = AK.getUint32(8 * iK, XK), this.numberOfArrayElements = AK.getUint32(9 * iK, XK), this.numberOfFaces = AK.getUint32(10 * iK, XK), this.numberOfMipmapLevels = AK.getUint32(11 * iK, XK), this.bytesOfKeyValueData = AK.getUint32(12 * iK, XK), 0 !== this.glType ? (pK.d.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (pK.d.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (pK.d.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== wK ? (pK.d.Error("number of faces expected" + wK + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = aK.COMPRESSED_2D))
      }
      uploadLevels(KK, wK) {
        switch (this.loadType) {
          case aK.COMPRESSED_2D:
            this._upload2DCompressedLevels(KK, wK);
          case aK.TEX_2D:
          case aK.COMPRESSED_3D:
          case aK.TEX_3D:
        }
      }
      _upload2DCompressedLevels(KK, wK) {
        let iK = aK.HEADER_LEN + this.bytesOfKeyValueData,
          pK = this.pixelWidth,
          AK = this.pixelHeight;
        const XK = wK ? this.numberOfMipmapLevels : 1;
        for (let aK = 0; aK < XK; aK++) {
          const wK = new Int32Array(this.data.buffer, this.data.byteOffset + iK, 1)[0];
          iK += 4;
          for (let XK = 0; XK < this.numberOfFaces; XK++) {
            const VK = new Uint8Array(this.data.buffer, this.data.byteOffset + iK, wK);
            KK.RY()._uploadCompressedDataToTextureDirectly(KK, KK.format, pK, AK, VK, XK, aK), iK += wK, iK += 3 - (wK + 3) % 4
          }
          pK = Math.max(1, .5 * pK), AK = Math.max(1, .5 * AK)
        }
      }
      static IsValid(KK) {
        if (KK.byteLength >= 12) {
          const wK = new Uint8Array(KK.buffer, KK.byteOffset, 12);
          if (171 === wK[0] && 75 === wK[1] && 84 === wK[2] && 88 === wK[3] && 32 === wK[4] && 49 === wK[5] && 49 === wK[6] && 187 === wK[7] && 13 === wK[8] && 10 === wK[9] && 26 === wK[10] && 10 === wK[11]) return !0
        }
        return !1
      }
    }
    aK.HEADER_LEN = 64, aK.COMPRESSED_2D = 0, aK.COMPRESSED_3D = 1, aK.TEX_2D = 2, aK.TEX_3D = 3;
    class AK {
      constructor(KK) {
        this._pendingActions = new Array, this._workerInfos = KK.map((KK => ({
          workerPromise: Promise.resolve(KK),
          idle: !0
        })))
      }
      dispose() {
        for (const KK of this._workerInfos) KK.workerPromise.then((KK => {
          KK.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(KK) {
        this._executeOnIdleWorker(KK) || this._pendingActions.push(KK)
      }
      _executeOnIdleWorker(KK) {
        for (const wK of this._workerInfos)
          if (wK.idle) return this._execute(wK, KK), !0;
        return !1
      }
      _execute(KK, wK) {
        KK.idle = !1, KK.workerPromise.then((iK => {
          wK(iK, (() => {
            const wK = this._pendingActions.shift();
            wK ? this._execute(KK, wK) : KK.idle = !0
          }))
        }))
      }
    }
    class XK extends AK {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XK.DefaultOptions;
        super([]), this._maxWorkers = KK, this._createWorkerAsync = wK, this._options = iK
      }
      push(KK) {
        if (!this._executeOnIdleWorker(KK))
          if (this._workerInfos.length < this._maxWorkers) {
            const wK = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(wK), this._execute(wK, KK)
          } else this._pendingActions.push(KK)
      }
      _execute(KK, wK) {
        KK.timeoutId && (clearTimeout(KK.timeoutId), delete KK.timeoutId), super._execute(KK, ((iK, pK) => {
          wK(iK, (() => {
            pK(), KK.idle && (KK.timeoutId = setTimeout((() => {
              KK.workerPromise.then((KK => {
                KK.terminate()
              }));
              const wK = this._workerInfos.indexOf(KK); - 1 !== wK && this._workerInfos.splice(wK, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    XK.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var VK, rK, QK, WK = iK(44026);

    function UK(KK, wK) {
      const iK = wK?.jsDecoderModule || KTX2DECODER;
      KK && (KK.wasmBaseUrl && (iK.Transcoder.WasmBaseUrl = KK.wasmBaseUrl), KK.wasmUASTCToASTC && (iK.LiteTranscoder_UASTC_ASTC.WasmModuleURL = KK.wasmUASTCToASTC), KK.wasmUASTCToBC7 && (iK.LiteTranscoder_UASTC_BC7.WasmModuleURL = KK.wasmUASTCToBC7), KK.wasmUASTCToRGBA_UNORM && (iK.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = KK.wasmUASTCToRGBA_UNORM), KK.wasmUASTCToRGBA_SRGB && (iK.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = KK.wasmUASTCToRGBA_SRGB), KK.wasmUASTCToR8_UNORM && (iK.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = KK.wasmUASTCToR8_UNORM), KK.wasmUASTCToRG8_UNORM && (iK.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = KK.wasmUASTCToRG8_UNORM), KK.jsMSCTranscoder && (iK.MSCTranscoder.JSModuleURL = KK.jsMSCTranscoder), KK.wasmMSCTranscoder && (iK.MSCTranscoder.WasmModuleURL = KK.wasmMSCTranscoder), KK.wasmZSTDDecoder && (iK.ZSTDDecoder.WasmModuleURL = KK.wasmZSTDDecoder)), wK && (wK.wasmUASTCToASTC && (iK.LiteTranscoder_UASTC_ASTC.WasmBinary = wK.wasmUASTCToASTC), wK.wasmUASTCToBC7 && (iK.LiteTranscoder_UASTC_BC7.WasmBinary = wK.wasmUASTCToBC7), wK.wasmUASTCToRGBA_UNORM && (iK.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = wK.wasmUASTCToRGBA_UNORM), wK.wasmUASTCToRGBA_SRGB && (iK.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = wK.wasmUASTCToRGBA_SRGB), wK.wasmUASTCToR8_UNORM && (iK.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = wK.wasmUASTCToR8_UNORM), wK.wasmUASTCToRG8_UNORM && (iK.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = wK.wasmUASTCToRG8_UNORM), wK.jsMSCTranscoder && (iK.MSCTranscoder.JSModule = wK.jsMSCTranscoder), wK.wasmMSCTranscoder && (iK.MSCTranscoder.WasmBinary = wK.wasmMSCTranscoder), wK.wasmZSTDDecoder && (iK.ZSTDDecoder.WasmBinary = wK.wasmZSTDDecoder))
    }

    function vK(KK) {
      let wK;
      "undefined" === typeof KK && "undefined" !== typeof KTX2DECODER && (KK = KTX2DECODER), onmessage = iK => {
        if (iK.data) switch (iK.data.action) {
          case "init": {
            const pK = iK.data.urls;
            pK && (pK.jsDecoderModule && "undefined" === typeof KK && (importScripts(pK.jsDecoderModule), KK = KTX2DECODER), UK(pK)), iK.data.wasmBinaries && UK(void 0, {
              ...iK.data.wasmBinaries,
              jsDecoderModule: KK
            }), wK = new KK.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            KK.KTX2Decoder.DefaultDecoderOptions = iK.data.options;
            break;
          case "decode":
            wK.decode(iK.data.data, iK.data.caps, iK.data.options).then((KK => {
              const wK = [];
              for (let iK = 0; iK < KK.mipmaps.length; ++iK) {
                const pK = KK.mipmaps[iK];
                pK && pK.data && wK.push(pK.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: KK
              }, wK)
            })).catch((KK => {
              postMessage({
                action: "decoded",
                success: !1,
                EX: KK
              })
            }))
        }
      }
    }! function(KK) {
      KK[KK.ETC1S = 0] = "ETC1S", KK[KK.UASTC4x4 = 1] = "UASTC4x4", KK[KK.RGBA32 = 2] = "RGBA32"
    }(VK || (VK = {})),
    function(KK) {
      KK[KK.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", KK[KK.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", KK[KK.BC7_RGBA = 1] = "BC7_RGBA", KK[KK.BC3_RGBA = 2] = "BC3_RGBA", KK[KK.BC1_RGB = 3] = "BC1_RGB", KK[KK.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", KK[KK.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", KK[KK.ETC2_RGBA = 6] = "ETC2_RGBA", KK[KK.ETC1_RGB = 7] = "ETC1_RGB", KK[KK.RGBA32 = 8] = "RGBA32", KK[KK.R8 = 9] = "R8", KK[KK.RG8 = 10] = "RG8"
    }(rK || (rK = {})),
    function(KK) {
      KK[KK.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", KK[KK.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", KK[KK.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", KK[KK.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", KK[KK.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", KK[KK.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", KK[KK.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", KK[KK.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", KK[KK.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", KK[KK.RGBA8Format = 32856] = "RGBA8Format", KK[KK.R8Format = 33321] = "R8Format", KK[KK.RG8Format = 33323] = "RG8Format"
    }(QK || (QK = {}));
    class sK {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(KK) {
        if (sK._WorkerPoolPromise || sK._DecoderModulePromise) return;
        const wK = {
          wasmBaseUrl: WK.g.ScriptBaseUrl,
          jsDecoderModule: WK.g.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: WK.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: WK.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: WK.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: WK.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: WK.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: WK.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: WK.g.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: WK.g.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: WK.g.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        KK && "function" === typeof Worker && "undefined" !== typeof URL ? sK._WorkerPoolPromise = new Promise((iK => {
          const pK = `${UK}(${vK})()`,
            aK = URL.createObjectURL(new Blob([pK], {
              type: "application/javascript"
            }));
          iK(new XK(KK, (async () => await async function(KK, wK, iK) {
            return await new Promise(((pK, aK) => {
              const AK = wK => {
                  KK.removeEventListener("error", AK), KK.removeEventListener("message", XK), aK(wK)
                },
                XK = wK => {
                  "init" === wK.data.action && (KK.removeEventListener("error", AK), KK.removeEventListener("message", XK), pK(KK))
                };
              KK.addEventListener("error", AK), KK.addEventListener("message", XK), KK.postMessage({
                action: "init",
                urls: iK,
                wasmBinaries: wK
              })
            }))
          }(new Worker(aK), void 0, wK))))
        })) : "undefined" === typeof sK._KTX2DecoderModule ? sK._DecoderModulePromise = WK.g.LoadBabylonScriptAsync(wK.jsDecoderModule).then((() => (sK._KTX2DecoderModule = KTX2DECODER, sK._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, sK._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, UK(wK, sK._KTX2DecoderModule), new sK._KTX2DecoderModule.KTX2Decoder))) : (sK._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, sK._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, sK._DecoderModulePromise = Promise.resolve(new sK._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sK.DefaultNumWorkers;
        this._engine = KK;
        const iK = "object" === typeof wK && wK.workerPool || sK.WorkerPool;
        if (iK) sK._WorkerPoolPromise = Promise.resolve(iK);
        else {
          "object" === typeof wK ? sK._KTX2DecoderModule = wK?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (sK._KTX2DecoderModule = KTX2DECODER);
          const KK = "number" === typeof wK ? wK : wK.numWorkers ?? sK.DefaultNumWorkers;
          sK._Initialize(KK)
        }
      }
      async _uploadAsync(KK, wK, iK) {
        const pK = await this._decodeAsync(KK, iK);
        this._createTexture(pK, wK, iK)
      }
      async _decodeAsync(KK, wK) {
        const iK = this._engine.getCaps(),
          pK = {
            astc: !!iK.astc,
            bptc: !!iK.bptc,
            s3tc: !!iK.s3tc,
            pvrtc: !!iK.pvrtc,
            etc2: !!iK.etc2,
            etc1: !!iK.etc1
          };
        if (sK._WorkerPoolPromise) {
          const iK = await sK._WorkerPoolPromise;
          return await new Promise(((aK, AK) => {
            iK.push(((iK, XK) => {
              const VK = KK => {
                  iK.removeEventListener("error", VK), iK.removeEventListener("message", rK), AK(KK), XK()
                },
                rK = KK => {
                  "decoded" === KK.data.action && (iK.removeEventListener("error", VK), iK.removeEventListener("message", rK), KK.data.success ? aK(KK.data.decodedData) : AK({
                    message: KK.data.EX
                  }), XK())
                };
              iK.addEventListener("error", VK), iK.addEventListener("message", rK), iK.postMessage({
                action: "setDefaultDecoderOptions",
                options: sK.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const QK = new Uint8Array(KK.byteLength);
              QK.set(new Uint8Array(KK.buffer, KK.byteOffset, KK.byteLength)), iK.postMessage({
                action: "decode",
                data: QK,
                caps: pK,
                options: wK
              }, [QK.buffer])
            }))
          }))
        }
        if (sK._DecoderModulePromise) {
          const pK = await sK._DecoderModulePromise;
          return sK.DefaultDecoderOptions.isDirty && (sK._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = sK.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((aK, AK) => {
            pK.decode(KK, iK, wK).then((KK => {
              aK(KK)
            })).catch((KK => {
              AK({
                message: KK
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(KK, wK, iK) {
        if ((KK.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, wK), iK && (iK.transcodedFormat = KK.transcodedFormat, iK.isInGammaSpace = KK.isInGammaSpace, iK.hasAlpha = KK.hasAlpha, iK.transcoderName = KK.transcoderName);
        let pK = !0;
        switch (KK.transcodedFormat) {
          case 32856:
            wK.type = 0, wK.format = 5;
            break;
          case 33321:
            wK.type = 0, wK.format = 6;
            break;
          case 33323:
            wK.type = 0, wK.format = 7;
            break;
          default:
            wK.format = KK.transcodedFormat, pK = !1
        }
        if (wK._gammaSpace = KK.isInGammaSpace, wK.generateMipMaps = KK.mipmaps.length > 1, wK.width = KK.mipmaps[0].width, wK.height = KK.mipmaps[0].height, KK.errors) throw new Error("KTX2 container - could not transcode the data. " + KK.errors);
        for (let aK = 0; aK < KK.mipmaps.length; ++aK) {
          const iK = KK.mipmaps[aK];
          if (!iK || !iK.data) throw new Error("KTX2 container - could not transcode one of the image");
          pK ? (wK.width = iK.width, wK.height = iK.height, this._engine._uploadDataToTextureDirectly(wK, iK.data, 0, aK, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(wK, KK.transcodedFormat, iK.width, iK.height, iK.data, 0, aK)
        }
        wK._extension = ".ktx2", wK.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(KK) {
        if (KK.byteLength >= 12) {
          const wK = new Uint8Array(KK.buffer, KK.byteOffset, 12);
          if (171 === wK[0] && 75 === wK[1] && 84 === wK[2] && 88 === wK[3] && 32 === wK[4] && 50 === wK[5] && 48 === wK[6] && 187 === wK[7] && 13 === wK[8] && 10 === wK[9] && 26 === wK[10] && 10 === wK[11]) return !0
        }
        return !1
      }
    }

    function jK(KK) {
      switch (KK) {
        case 35916:
          return 33776;
        case 35918:
          return 33778;
        case 35919:
          return 33779;
        case 37493:
          return 37492;
        case 37497:
          return 37496;
        case 37495:
          return 37494;
        case 37840:
          return 37808;
        case 37841:
          return 37809;
        case 37842:
          return 37810;
        case 37843:
          return 37811;
        case 37844:
          return 37812;
        case 37845:
          return 37813;
        case 37846:
          return 37814;
        case 37847:
          return 37815;
        case 37848:
          return 37816;
        case 37849:
          return 37817;
        case 37850:
          return 37818;
        case 37851:
          return 37819;
        case 37852:
          return 37820;
        case 37853:
          return 37821;
        case 36493:
          return 36492
      }
      return null
    }
    sK.URLConfig = {
      jsDecoderModule: "https://cdn.babylonjs.com/babylon.ktx2Decoder.js",
      wasmUASTCToASTC: null,
      wasmUASTCToBC7: null,
      wasmUASTCToRGBA_UNORM: null,
      wasmUASTCToRGBA_SRGB: null,
      wasmUASTCToR8_UNORM: null,
      wasmUASTCToRG8_UNORM: null,
      jsMSCTranscoder: null,
      wasmMSCTranscoder: null,
      wasmZSTDDecoder: null
    }, sK.DefaultNumWorkers = sK.GetDefaultNumWorkers(), sK.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(KK) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== KK && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = KK, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(KK) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== KK && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = KK, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(KK) {
        this._forceRGBA !== KK && (this._forceRGBA = KK, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(KK) {
        this._forceR8 !== KK && (this._forceR8 = KK, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(KK) {
        this._forceRG8 !== KK && (this._forceRG8 = KK, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(KK) {
        this._bypassTranscoders !== KK && (this._bypassTranscoders = KK, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const KK = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (KK.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (KK.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (KK.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (KK.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (KK.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (KK.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [rK.BC1_RGB, rK.BC3_RGBA],
            yes: {
              transcodeFormat: rK.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = KK, KK
      }
    };
    class tK {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(KK, wK, iK, pK) {
        if (Array.isArray(KK)) return;
        wK._invertVScale = !wK.invertY;
        const AK = wK.RY(),
          XK = new aK(KK, 6),
          VK = jK(XK.glInternalFormat);
        null !== VK ? (wK.format = VK, wK._useSRGBBuffer = AK._getUseSRGBBuffer(!0, !wK.generateMipMaps), wK._gammaSpace = !0) : wK.format = XK.glInternalFormat;
        const rK = XK.numberOfMipmapLevels > 1 && wK.generateMipMaps;
        AK._unpackFlipY(!0), XK.uploadLevels(wK, wK.generateMipMaps), wK.width = XK.pixelWidth, wK.height = XK.pixelHeight, AK._setCubeMapTextureParams(wK, rK, XK.numberOfMipmapLevels - 1), wK.isReady = !0, wK.onLoadedObservable.notifyObservers(wK), wK.onLoadedObservable.clear(), pK && pK()
      }
      loadData(KK, wK, iK, AK) {
        if (aK.IsValid(KK)) {
          wK._invertVScale = !wK.invertY;
          const pK = new aK(KK, 1),
            AK = jK(pK.glInternalFormat);
          null !== AK ? (wK.format = AK, wK._useSRGBBuffer = wK.RY()._getUseSRGBBuffer(!0, !wK.generateMipMaps), wK._gammaSpace = !0) : wK.format = pK.glInternalFormat, iK(pK.pixelWidth, pK.pixelHeight, wK.generateMipMaps, !0, (() => {
            pK.uploadLevels(wK, wK.generateMipMaps)
          }), pK.isInvalid)
        } else if (sK.IsValid(KK)) {
          new sK(wK.RY())._uploadAsync(KK, wK, AK).then((() => {
            iK(wK.width, wK.height, wK.generateMipMaps, !0, (() => {}), !1)
          }), (KK => {
            pK.d.Warn(`Failed to load KTX2 texture data: ${KK.message}`), iK(0, 0, !1, !1, (() => {}), !0)
          }))
        } else pK.d.Error("texture missing KTX identifier"), iK(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);