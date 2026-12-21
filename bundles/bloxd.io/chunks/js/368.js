export const id = 368;
export const ids = [368];
export const modules = {
  54475: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      _KTXTextureLoader: () => eE
    });
    var uE = XE(42898);
    class OE {
      constructor(EE, mE) {
        if (this.data = EE, this.isInvalid = !1, !OE.IsValid(EE)) return this.isInvalid = !0, void uE.d.Error("texture missing KTX identifier");
        const XE = Uint32Array.BYTES_PER_ELEMENT,
          pE = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * XE),
          lE = 67305985 === pE.getUint32(0, !0);
        return this.glType = pE.getUint32(1 * XE, lE), this.glTypeSize = pE.getUint32(2 * XE, lE), this.glFormat = pE.getUint32(3 * XE, lE), this.glInternalFormat = pE.getUint32(4 * XE, lE), this.glBaseInternalFormat = pE.getUint32(5 * XE, lE), this.pixelWidth = pE.getUint32(6 * XE, lE), this.pixelHeight = pE.getUint32(7 * XE, lE), this.pixelDepth = pE.getUint32(8 * XE, lE), this.numberOfArrayElements = pE.getUint32(9 * XE, lE), this.numberOfFaces = pE.getUint32(10 * XE, lE), this.numberOfMipmapLevels = pE.getUint32(11 * XE, lE), this.bytesOfKeyValueData = pE.getUint32(12 * XE, lE), 0 !== this.glType ? (uE.d.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (uE.d.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (uE.d.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== mE ? (uE.d.Error("number of faces expected" + mE + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = OE.COMPRESSED_2D))
      }
      uploadLevels(EE, mE) {
        switch (this.loadType) {
          case OE.COMPRESSED_2D:
            this._upload2DCompressedLevels(EE, mE);
          case OE.TEX_2D:
          case OE.COMPRESSED_3D:
          case OE.TEX_3D:
        }
      }
      _upload2DCompressedLevels(EE, mE) {
        let XE = OE.HEADER_LEN + this.bytesOfKeyValueData,
          uE = this.pixelWidth,
          pE = this.pixelHeight;
        const lE = mE ? this.numberOfMipmapLevels : 1;
        for (let OE = 0; OE < lE; OE++) {
          const mE = new Int32Array(this.data.buffer, this.data.byteOffset + XE, 1)[0];
          XE += 4;
          for (let lE = 0; lE < this.numberOfFaces; lE++) {
            const UE = new Uint8Array(this.data.buffer, this.data.byteOffset + XE, mE);
            EE.LJ()._uploadCompressedDataToTextureDirectly(EE, EE.format, uE, pE, UE, lE, OE), XE += mE, XE += 3 - (mE + 3) % 4
          }
          uE = Math.max(1, .5 * uE), pE = Math.max(1, .5 * pE)
        }
      }
      static IsValid(EE) {
        if (EE.byteLength >= 12) {
          const mE = new Uint8Array(EE.buffer, EE.byteOffset, 12);
          if (171 === mE[0] && 75 === mE[1] && 84 === mE[2] && 88 === mE[3] && 32 === mE[4] && 49 === mE[5] && 49 === mE[6] && 187 === mE[7] && 13 === mE[8] && 10 === mE[9] && 26 === mE[10] && 10 === mE[11]) return !0
        }
        return !1
      }
    }
    OE.HEADER_LEN = 64, OE.COMPRESSED_2D = 0, OE.COMPRESSED_3D = 1, OE.TEX_2D = 2, OE.TEX_3D = 3;
    class pE {
      constructor(EE) {
        this._pendingActions = new Array, this._workerInfos = EE.map((EE => ({
          workerPromise: Promise.resolve(EE),
          idle: !0
        })))
      }
      dispose() {
        for (const EE of this._workerInfos) EE.workerPromise.then((EE => {
          EE.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(EE) {
        this._executeOnIdleWorker(EE) || this._pendingActions.push(EE)
      }
      _executeOnIdleWorker(EE) {
        for (const mE of this._workerInfos)
          if (mE.idle) return this._execute(mE, EE), !0;
        return !1
      }
      _execute(EE, mE) {
        EE.idle = !1, EE.workerPromise.then((XE => {
          mE(XE, (() => {
            const mE = this._pendingActions.shift();
            mE ? this._execute(EE, mE) : EE.idle = !0
          }))
        }))
      }
    }
    class lE extends pE {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lE.DefaultOptions;
        super([]), this._maxWorkers = EE, this._createWorkerAsync = mE, this._options = XE
      }
      push(EE) {
        if (!this._executeOnIdleWorker(EE))
          if (this._workerInfos.length < this._maxWorkers) {
            const mE = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(mE), this._execute(mE, EE)
          } else this._pendingActions.push(EE)
      }
      _execute(EE, mE) {
        EE.timeoutId && (clearTimeout(EE.timeoutId), delete EE.timeoutId), super._execute(EE, ((XE, uE) => {
          mE(XE, (() => {
            uE(), EE.idle && (EE.timeoutId = setTimeout((() => {
              EE.workerPromise.then((EE => {
                EE.terminate()
              }));
              const mE = this._workerInfos.indexOf(EE); - 1 !== mE && this._workerInfos.splice(mE, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    lE.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var UE, DE, qE, CE = XE(43166);

    function IE(EE, mE) {
      const XE = mE?.jsDecoderModule || KTX2DECODER;
      EE && (EE.wasmBaseUrl && (XE.Transcoder.WasmBaseUrl = EE.wasmBaseUrl), EE.wasmUASTCToASTC && (XE.LiteTranscoder_UASTC_ASTC.WasmModuleURL = EE.wasmUASTCToASTC), EE.wasmUASTCToBC7 && (XE.LiteTranscoder_UASTC_BC7.WasmModuleURL = EE.wasmUASTCToBC7), EE.wasmUASTCToRGBA_UNORM && (XE.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = EE.wasmUASTCToRGBA_UNORM), EE.wasmUASTCToRGBA_SRGB && (XE.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = EE.wasmUASTCToRGBA_SRGB), EE.wasmUASTCToR8_UNORM && (XE.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = EE.wasmUASTCToR8_UNORM), EE.wasmUASTCToRG8_UNORM && (XE.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = EE.wasmUASTCToRG8_UNORM), EE.jsMSCTranscoder && (XE.MSCTranscoder.JSModuleURL = EE.jsMSCTranscoder), EE.wasmMSCTranscoder && (XE.MSCTranscoder.WasmModuleURL = EE.wasmMSCTranscoder), EE.wasmZSTDDecoder && (XE.ZSTDDecoder.WasmModuleURL = EE.wasmZSTDDecoder)), mE && (mE.wasmUASTCToASTC && (XE.LiteTranscoder_UASTC_ASTC.WasmBinary = mE.wasmUASTCToASTC), mE.wasmUASTCToBC7 && (XE.LiteTranscoder_UASTC_BC7.WasmBinary = mE.wasmUASTCToBC7), mE.wasmUASTCToRGBA_UNORM && (XE.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = mE.wasmUASTCToRGBA_UNORM), mE.wasmUASTCToRGBA_SRGB && (XE.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = mE.wasmUASTCToRGBA_SRGB), mE.wasmUASTCToR8_UNORM && (XE.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = mE.wasmUASTCToR8_UNORM), mE.wasmUASTCToRG8_UNORM && (XE.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = mE.wasmUASTCToRG8_UNORM), mE.jsMSCTranscoder && (XE.MSCTranscoder.JSModule = mE.jsMSCTranscoder), mE.wasmMSCTranscoder && (XE.MSCTranscoder.WasmBinary = mE.wasmMSCTranscoder), mE.wasmZSTDDecoder && (XE.ZSTDDecoder.WasmBinary = mE.wasmZSTDDecoder))
    }

    function cE(EE) {
      let mE;
      "undefined" === typeof EE && "undefined" !== typeof KTX2DECODER && (EE = KTX2DECODER), onmessage = XE => {
        if (XE.data) switch (XE.data.action) {
          case "init": {
            const uE = XE.data.urls;
            uE && (uE.jsDecoderModule && "undefined" === typeof EE && (importScripts(uE.jsDecoderModule), EE = KTX2DECODER), IE(uE)), XE.data.wasmBinaries && IE(void 0, {
              ...XE.data.wasmBinaries,
              jsDecoderModule: EE
            }), mE = new EE.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            EE.KTX2Decoder.DefaultDecoderOptions = XE.data.options;
            break;
          case "decode":
            mE.decode(XE.data.data, XE.data.caps, XE.data.options).then((EE => {
              const mE = [];
              for (let XE = 0; XE < EE.mipmaps.length; ++XE) {
                const uE = EE.mipmaps[XE];
                uE && uE.data && mE.push(uE.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: EE
              }, mE)
            })).catch((EE => {
              postMessage({
                action: "decoded",
                success: !1,
                iD: EE
              })
            }))
        }
      }
    }! function(EE) {
      EE[EE.ETC1S = 0] = "ETC1S", EE[EE.UASTC4x4 = 1] = "UASTC4x4", EE[EE.RGBA32 = 2] = "RGBA32"
    }(UE || (UE = {})),
    function(EE) {
      EE[EE.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", EE[EE.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", EE[EE.BC7_RGBA = 1] = "BC7_RGBA", EE[EE.BC3_RGBA = 2] = "BC3_RGBA", EE[EE.BC1_RGB = 3] = "BC1_RGB", EE[EE.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", EE[EE.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", EE[EE.ETC2_RGBA = 6] = "ETC2_RGBA", EE[EE.ETC1_RGB = 7] = "ETC1_RGB", EE[EE.RGBA32 = 8] = "RGBA32", EE[EE.R8 = 9] = "R8", EE[EE.RG8 = 10] = "RG8"
    }(DE || (DE = {})),
    function(EE) {
      EE[EE.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", EE[EE.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", EE[EE.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", EE[EE.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", EE[EE.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", EE[EE.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", EE[EE.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", EE[EE.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", EE[EE.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", EE[EE.RGBA8Format = 32856] = "RGBA8Format", EE[EE.R8Format = 33321] = "R8Format", EE[EE.RG8Format = 33323] = "RG8Format"
    }(qE || (qE = {}));
    class LE {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(EE) {
        if (LE._WorkerPoolPromise || LE._DecoderModulePromise) return;
        const mE = {
          wasmBaseUrl: CE.g.ScriptBaseUrl,
          jsDecoderModule: CE.g.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: CE.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: CE.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: CE.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: CE.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: CE.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: CE.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: CE.g.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: CE.g.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: CE.g.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        EE && "function" === typeof Worker && "undefined" !== typeof URL ? LE._WorkerPoolPromise = new Promise((XE => {
          const uE = `${IE}(${cE})()`,
            OE = URL.createObjectURL(new Blob([uE], {
              type: "application/javascript"
            }));
          XE(new lE(EE, (async () => await async function(EE, mE, XE) {
            return await new Promise(((uE, OE) => {
              const pE = mE => {
                  EE.removeEventListener("error", pE), EE.removeEventListener("message", lE), OE(mE)
                },
                lE = mE => {
                  "init" === mE.data.action && (EE.removeEventListener("error", pE), EE.removeEventListener("message", lE), uE(EE))
                };
              EE.addEventListener("error", pE), EE.addEventListener("message", lE), EE.postMessage({
                action: "init",
                urls: XE,
                wasmBinaries: mE
              })
            }))
          }(new Worker(OE), void 0, mE))))
        })) : "undefined" === typeof LE._KTX2DecoderModule ? LE._DecoderModulePromise = CE.g.LoadBabylonScriptAsync(mE.jsDecoderModule).then((() => (LE._KTX2DecoderModule = KTX2DECODER, LE._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, LE._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, IE(mE, LE._KTX2DecoderModule), new LE._KTX2DecoderModule.KTX2Decoder))) : (LE._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, LE._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, LE._DecoderModulePromise = Promise.resolve(new LE._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LE.DefaultNumWorkers;
        this._engine = EE;
        const XE = "object" === typeof mE && mE.workerPool || LE.WorkerPool;
        if (XE) LE._WorkerPoolPromise = Promise.resolve(XE);
        else {
          "object" === typeof mE ? LE._KTX2DecoderModule = mE?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (LE._KTX2DecoderModule = KTX2DECODER);
          const EE = "number" === typeof mE ? mE : mE.numWorkers ?? LE.DefaultNumWorkers;
          LE._Initialize(EE)
        }
      }
      async _uploadAsync(EE, mE, XE) {
        const uE = await this._decodeAsync(EE, XE);
        this._createTexture(uE, mE, XE)
      }
      async _decodeAsync(EE, mE) {
        const XE = this._engine.getCaps(),
          uE = {
            astc: !!XE.astc,
            bptc: !!XE.bptc,
            s3tc: !!XE.s3tc,
            pvrtc: !!XE.pvrtc,
            etc2: !!XE.etc2,
            etc1: !!XE.etc1
          };
        if (LE._WorkerPoolPromise) {
          const XE = await LE._WorkerPoolPromise;
          return await new Promise(((OE, pE) => {
            XE.push(((XE, lE) => {
              const UE = EE => {
                  XE.removeEventListener("error", UE), XE.removeEventListener("message", DE), pE(EE), lE()
                },
                DE = EE => {
                  "decoded" === EE.data.action && (XE.removeEventListener("error", UE), XE.removeEventListener("message", DE), EE.data.success ? OE(EE.data.decodedData) : pE({
                    message: EE.data.iD
                  }), lE())
                };
              XE.addEventListener("error", UE), XE.addEventListener("message", DE), XE.postMessage({
                action: "setDefaultDecoderOptions",
                options: LE.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const qE = new Uint8Array(EE.byteLength);
              qE.set(new Uint8Array(EE.buffer, EE.byteOffset, EE.byteLength)), XE.postMessage({
                action: "decode",
                data: qE,
                caps: uE,
                options: mE
              }, [qE.buffer])
            }))
          }))
        }
        if (LE._DecoderModulePromise) {
          const uE = await LE._DecoderModulePromise;
          return LE.DefaultDecoderOptions.isDirty && (LE._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = LE.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((OE, pE) => {
            uE.decode(EE, XE, mE).then((EE => {
              OE(EE)
            })).catch((EE => {
              pE({
                message: EE
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(EE, mE, XE) {
        if ((EE.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, mE), XE && (XE.transcodedFormat = EE.transcodedFormat, XE.isInGammaSpace = EE.isInGammaSpace, XE.hasAlpha = EE.hasAlpha, XE.transcoderName = EE.transcoderName);
        let uE = !0;
        switch (EE.transcodedFormat) {
          case 32856:
            mE.type = 0, mE.format = 5;
            break;
          case 33321:
            mE.type = 0, mE.format = 6;
            break;
          case 33323:
            mE.type = 0, mE.format = 7;
            break;
          default:
            mE.format = EE.transcodedFormat, uE = !1
        }
        if (mE._gammaSpace = EE.isInGammaSpace, mE.generateMipMaps = EE.mipmaps.length > 1, mE.width = EE.mipmaps[0].width, mE.height = EE.mipmaps[0].height, EE.errors) throw new Error("KTX2 container - could not transcode the data. " + EE.errors);
        for (let OE = 0; OE < EE.mipmaps.length; ++OE) {
          const XE = EE.mipmaps[OE];
          if (!XE || !XE.data) throw new Error("KTX2 container - could not transcode one of the image");
          uE ? (mE.width = XE.width, mE.height = XE.height, this._engine._uploadDataToTextureDirectly(mE, XE.data, 0, OE, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(mE, EE.transcodedFormat, XE.width, XE.height, XE.data, 0, OE)
        }
        mE._extension = ".ktx2", mE.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(EE) {
        if (EE.byteLength >= 12) {
          const mE = new Uint8Array(EE.buffer, EE.byteOffset, 12);
          if (171 === mE[0] && 75 === mE[1] && 84 === mE[2] && 88 === mE[3] && 32 === mE[4] && 50 === mE[5] && 48 === mE[6] && 187 === mE[7] && 13 === mE[8] && 10 === mE[9] && 26 === mE[10] && 10 === mE[11]) return !0
        }
        return !1
      }
    }

    function ME(EE) {
      switch (EE) {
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
    LE.URLConfig = {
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
    }, LE.DefaultNumWorkers = LE.GetDefaultNumWorkers(), LE.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(EE) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== EE && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = EE, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(EE) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== EE && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = EE, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(EE) {
        this._forceRGBA !== EE && (this._forceRGBA = EE, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(EE) {
        this._forceR8 !== EE && (this._forceR8 = EE, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(EE) {
        this._forceRG8 !== EE && (this._forceRG8 = EE, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(EE) {
        this._bypassTranscoders !== EE && (this._bypassTranscoders = EE, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const EE = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (EE.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (EE.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (EE.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (EE.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (EE.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (EE.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [DE.BC1_RGB, DE.BC3_RGBA],
            yes: {
              transcodeFormat: DE.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = EE, EE
      }
    };
    class eE {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(EE, mE, XE, uE) {
        if (Array.isArray(EE)) return;
        mE._invertVScale = !mE.invertY;
        const pE = mE.LJ(),
          lE = new OE(EE, 6),
          UE = ME(lE.glInternalFormat);
        null !== UE ? (mE.format = UE, mE._useSRGBBuffer = pE._getUseSRGBBuffer(!0, !mE.generateMipMaps), mE._gammaSpace = !0) : mE.format = lE.glInternalFormat;
        const DE = lE.numberOfMipmapLevels > 1 && mE.generateMipMaps;
        pE._unpackFlipY(!0), lE.uploadLevels(mE, mE.generateMipMaps), mE.width = lE.pixelWidth, mE.height = lE.pixelHeight, pE._setCubeMapTextureParams(mE, DE, lE.numberOfMipmapLevels - 1), mE.isReady = !0, mE.onLoadedObservable.notifyObservers(mE), mE.onLoadedObservable.clear(), uE && uE()
      }
      loadData(EE, mE, XE, pE) {
        if (OE.IsValid(EE)) {
          mE._invertVScale = !mE.invertY;
          const uE = new OE(EE, 1),
            pE = ME(uE.glInternalFormat);
          null !== pE ? (mE.format = pE, mE._useSRGBBuffer = mE.LJ()._getUseSRGBBuffer(!0, !mE.generateMipMaps), mE._gammaSpace = !0) : mE.format = uE.glInternalFormat, XE(uE.pixelWidth, uE.pixelHeight, mE.generateMipMaps, !0, (() => {
            uE.uploadLevels(mE, mE.generateMipMaps)
          }), uE.isInvalid)
        } else if (LE.IsValid(EE)) {
          new LE(mE.LJ())._uploadAsync(EE, mE, pE).then((() => {
            XE(mE.width, mE.height, mE.generateMipMaps, !0, (() => {}), !1)
          }), (EE => {
            uE.d.Warn(`Failed to load KTX2 texture data: ${EE.message}`), XE(0, 0, !1, !1, (() => {}), !0)
          }))
        } else uE.d.Error("texture missing KTX identifier"), XE(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);