export const id = 375;
export const ids = [375];
export const modules = {
  55158: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      _KTXTextureLoader: () => cI
    });
    var AI = eI(43305);
    class XI {
      constructor(II, LI) {
        if (this.data = II, this.isInvalid = !1, !XI.IsValid(II)) return this.isInvalid = !0, void AI.b.Error("texture missing KTX identifier");
        const eI = Uint32Array.BYTES_PER_ELEMENT,
          aI = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * eI),
          KI = 67305985 === aI.getUint32(0, !0);
        return this.glType = aI.getUint32(1 * eI, KI), this.glTypeSize = aI.getUint32(2 * eI, KI), this.glFormat = aI.getUint32(3 * eI, KI), this.glInternalFormat = aI.getUint32(4 * eI, KI), this.glBaseInternalFormat = aI.getUint32(5 * eI, KI), this.pixelWidth = aI.getUint32(6 * eI, KI), this.pixelHeight = aI.getUint32(7 * eI, KI), this.pixelDepth = aI.getUint32(8 * eI, KI), this.numberOfArrayElements = aI.getUint32(9 * eI, KI), this.numberOfFaces = aI.getUint32(10 * eI, KI), this.numberOfMipmapLevels = aI.getUint32(11 * eI, KI), this.bytesOfKeyValueData = aI.getUint32(12 * eI, KI), 0 !== this.glType ? (AI.b.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (AI.b.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (AI.b.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== LI ? (AI.b.Error("number of faces expected" + LI + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = XI.COMPRESSED_2D))
      }
      uploadLevels(II, LI) {
        switch (this.loadType) {
          case XI.COMPRESSED_2D:
            this._upload2DCompressedLevels(II, LI);
          case XI.TEX_2D:
          case XI.COMPRESSED_3D:
          case XI.TEX_3D:
        }
      }
      _upload2DCompressedLevels(II, LI) {
        let eI = XI.HEADER_LEN + this.bytesOfKeyValueData,
          AI = this.pixelWidth,
          aI = this.pixelHeight;
        const KI = LI ? this.numberOfMipmapLevels : 1;
        for (let XI = 0; XI < KI; XI++) {
          const LI = new Int32Array(this.data.buffer, this.data.byteOffset + eI, 1)[0];
          eI += 4;
          for (let KI = 0; KI < this.numberOfFaces; KI++) {
            const SI = new Uint8Array(this.data.buffer, this.data.byteOffset + eI, LI);
            II.RJ()._uploadCompressedDataToTextureDirectly(II, II.format, AI, aI, SI, KI, XI), eI += LI, eI += 3 - (LI + 3) % 4
          }
          AI = Math.max(1, .5 * AI), aI = Math.max(1, .5 * aI)
        }
      }
      static IsValid(II) {
        if (II.byteLength >= 12) {
          const LI = new Uint8Array(II.buffer, II.byteOffset, 12);
          if (171 === LI[0] && 75 === LI[1] && 84 === LI[2] && 88 === LI[3] && 32 === LI[4] && 49 === LI[5] && 49 === LI[6] && 187 === LI[7] && 13 === LI[8] && 10 === LI[9] && 26 === LI[10] && 10 === LI[11]) return !0
        }
        return !1
      }
    }
    XI.HEADER_LEN = 64, XI.COMPRESSED_2D = 0, XI.COMPRESSED_3D = 1, XI.TEX_2D = 2, XI.TEX_3D = 3;
    class aI {
      constructor(II) {
        this._pendingActions = new Array, this._workerInfos = II.map((II => ({
          workerPromise: Promise.resolve(II),
          idle: !0
        })))
      }
      dispose() {
        for (const II of this._workerInfos) II.workerPromise.then((II => {
          II.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(II) {
        this._executeOnIdleWorker(II) || this._pendingActions.push(II)
      }
      _executeOnIdleWorker(II) {
        for (const LI of this._workerInfos)
          if (LI.idle) return this._execute(LI, II), !0;
        return !1
      }
      _execute(II, LI) {
        II.idle = !1, II.workerPromise.then((eI => {
          LI(eI, (() => {
            const LI = this._pendingActions.shift();
            LI ? this._execute(II, LI) : II.idle = !0
          }))
        }))
      }
    }
    class KI extends aI {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KI.DefaultOptions;
        super([]), this._maxWorkers = II, this._createWorkerAsync = LI, this._options = eI
      }
      push(II) {
        if (!this._executeOnIdleWorker(II))
          if (this._workerInfos.length < this._maxWorkers) {
            const LI = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(LI), this._execute(LI, II)
          } else this._pendingActions.push(II)
      }
      _execute(II, LI) {
        II.timeoutId && (clearTimeout(II.timeoutId), delete II.timeoutId), super._execute(II, ((eI, AI) => {
          LI(eI, (() => {
            AI(), II.idle && (II.timeoutId = setTimeout((() => {
              II.workerPromise.then((II => {
                II.terminate()
              }));
              const LI = this._workerInfos.indexOf(II); - 1 !== LI && this._workerInfos.splice(LI, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    KI.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var SI, fI, GI, uI = eI(43543);

    function yI(II, LI) {
      const eI = LI?.jsDecoderModule || KTX2DECODER;
      II && (II.wasmBaseUrl && (eI.Transcoder.WasmBaseUrl = II.wasmBaseUrl), II.wasmUASTCToASTC && (eI.LiteTranscoder_UASTC_ASTC.WasmModuleURL = II.wasmUASTCToASTC), II.wasmUASTCToBC7 && (eI.LiteTranscoder_UASTC_BC7.WasmModuleURL = II.wasmUASTCToBC7), II.wasmUASTCToRGBA_UNORM && (eI.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = II.wasmUASTCToRGBA_UNORM), II.wasmUASTCToRGBA_SRGB && (eI.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = II.wasmUASTCToRGBA_SRGB), II.wasmUASTCToR8_UNORM && (eI.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = II.wasmUASTCToR8_UNORM), II.wasmUASTCToRG8_UNORM && (eI.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = II.wasmUASTCToRG8_UNORM), II.jsMSCTranscoder && (eI.MSCTranscoder.JSModuleURL = II.jsMSCTranscoder), II.wasmMSCTranscoder && (eI.MSCTranscoder.WasmModuleURL = II.wasmMSCTranscoder), II.wasmZSTDDecoder && (eI.ZSTDDecoder.WasmModuleURL = II.wasmZSTDDecoder)), LI && (LI.wasmUASTCToASTC && (eI.LiteTranscoder_UASTC_ASTC.WasmBinary = LI.wasmUASTCToASTC), LI.wasmUASTCToBC7 && (eI.LiteTranscoder_UASTC_BC7.WasmBinary = LI.wasmUASTCToBC7), LI.wasmUASTCToRGBA_UNORM && (eI.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = LI.wasmUASTCToRGBA_UNORM), LI.wasmUASTCToRGBA_SRGB && (eI.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = LI.wasmUASTCToRGBA_SRGB), LI.wasmUASTCToR8_UNORM && (eI.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = LI.wasmUASTCToR8_UNORM), LI.wasmUASTCToRG8_UNORM && (eI.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = LI.wasmUASTCToRG8_UNORM), LI.jsMSCTranscoder && (eI.MSCTranscoder.JSModule = LI.jsMSCTranscoder), LI.wasmMSCTranscoder && (eI.MSCTranscoder.WasmBinary = LI.wasmMSCTranscoder), LI.wasmZSTDDecoder && (eI.ZSTDDecoder.WasmBinary = LI.wasmZSTDDecoder))
    }

    function TI(II) {
      let LI;
      "undefined" === typeof II && "undefined" !== typeof KTX2DECODER && (II = KTX2DECODER), onmessage = eI => {
        if (eI.data) switch (eI.data.action) {
          case "init": {
            const AI = eI.data.urls;
            AI && (AI.jsDecoderModule && "undefined" === typeof II && (importScripts(AI.jsDecoderModule), II = KTX2DECODER), yI(AI)), eI.data.wasmBinaries && yI(void 0, {
              ...eI.data.wasmBinaries,
              jsDecoderModule: II
            }), LI = new II.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            II.KTX2Decoder.DefaultDecoderOptions = eI.data.options;
            break;
          case "decode":
            LI.decode(eI.data.data, eI.data.caps, eI.data.options).then((II => {
              const LI = [];
              for (let eI = 0; eI < II.mipmaps.length; ++eI) {
                const AI = II.mipmaps[eI];
                AI && AI.data && LI.push(AI.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: II
              }, LI)
            })).catch((II => {
              postMessage({
                action: "decoded",
                success: !1,
                Xy: II
              })
            }))
        }
      }
    }! function(II) {
      II[II.ETC1S = 0] = "ETC1S", II[II.UASTC4x4 = 1] = "UASTC4x4", II[II.RGBA32 = 2] = "RGBA32"
    }(SI || (SI = {})),
    function(II) {
      II[II.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", II[II.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", II[II.BC7_RGBA = 1] = "BC7_RGBA", II[II.BC3_RGBA = 2] = "BC3_RGBA", II[II.BC1_RGB = 3] = "BC1_RGB", II[II.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", II[II.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", II[II.ETC2_RGBA = 6] = "ETC2_RGBA", II[II.ETC1_RGB = 7] = "ETC1_RGB", II[II.RGBA32 = 8] = "RGBA32", II[II.R8 = 9] = "R8", II[II.RG8 = 10] = "RG8"
    }(fI || (fI = {})),
    function(II) {
      II[II.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", II[II.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", II[II.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", II[II.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", II[II.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", II[II.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", II[II.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", II[II.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", II[II.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", II[II.RGBA8Format = 32856] = "RGBA8Format", II[II.R8Format = 33321] = "R8Format", II[II.RG8Format = 33323] = "RG8Format"
    }(GI || (GI = {}));
    class HI {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(II) {
        if (HI._WorkerPoolPromise || HI._DecoderModulePromise) return;
        const LI = {
          wasmBaseUrl: uI.i.ScriptBaseUrl,
          jsDecoderModule: uI.i.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: uI.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: uI.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: uI.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: uI.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: uI.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: uI.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: uI.i.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: uI.i.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: uI.i.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        II && "function" === typeof Worker && "undefined" !== typeof URL ? HI._WorkerPoolPromise = new Promise((eI => {
          const AI = `${yI}(${TI})()`,
            XI = URL.createObjectURL(new Blob([AI], {
              type: "application/javascript"
            }));
          eI(new KI(II, (async () => await async function(II, LI, eI) {
            return await new Promise(((AI, XI) => {
              const aI = LI => {
                  II.removeEventListener("error", aI), II.removeEventListener("message", KI), XI(LI)
                },
                KI = LI => {
                  "init" === LI.data.action && (II.removeEventListener("error", aI), II.removeEventListener("message", KI), AI(II))
                };
              II.addEventListener("error", aI), II.addEventListener("message", KI), II.postMessage({
                action: "init",
                urls: eI,
                wasmBinaries: LI
              })
            }))
          }(new Worker(XI), void 0, LI))))
        })) : "undefined" === typeof HI._KTX2DecoderModule ? HI._DecoderModulePromise = uI.i.LoadBabylonScriptAsync(LI.jsDecoderModule).then((() => (HI._KTX2DecoderModule = KTX2DECODER, HI._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, HI._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, yI(LI, HI._KTX2DecoderModule), new HI._KTX2DecoderModule.KTX2Decoder))) : (HI._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, HI._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, HI._DecoderModulePromise = Promise.resolve(new HI._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HI.DefaultNumWorkers;
        this._engine = II;
        const eI = "object" === typeof LI && LI.workerPool || HI.WorkerPool;
        if (eI) HI._WorkerPoolPromise = Promise.resolve(eI);
        else {
          "object" === typeof LI ? HI._KTX2DecoderModule = LI?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (HI._KTX2DecoderModule = KTX2DECODER);
          const II = "number" === typeof LI ? LI : LI.numWorkers ?? HI.DefaultNumWorkers;
          HI._Initialize(II)
        }
      }
      async _uploadAsync(II, LI, eI) {
        const AI = await this._decodeAsync(II, eI);
        this._createTexture(AI, LI, eI)
      }
      async _decodeAsync(II, LI) {
        const eI = this._engine.getCaps(),
          AI = {
            astc: !!eI.astc,
            bptc: !!eI.bptc,
            s3tc: !!eI.s3tc,
            pvrtc: !!eI.pvrtc,
            etc2: !!eI.etc2,
            etc1: !!eI.etc1
          };
        if (HI._WorkerPoolPromise) {
          const eI = await HI._WorkerPoolPromise;
          return await new Promise(((XI, aI) => {
            eI.push(((eI, KI) => {
              const SI = II => {
                  eI.removeEventListener("error", SI), eI.removeEventListener("message", fI), aI(II), KI()
                },
                fI = II => {
                  "decoded" === II.data.action && (eI.removeEventListener("error", SI), eI.removeEventListener("message", fI), II.data.success ? XI(II.data.decodedData) : aI({
                    message: II.data.Xy
                  }), KI())
                };
              eI.addEventListener("error", SI), eI.addEventListener("message", fI), eI.postMessage({
                action: "setDefaultDecoderOptions",
                options: HI.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const GI = new Uint8Array(II.byteLength);
              GI.set(new Uint8Array(II.buffer, II.byteOffset, II.byteLength)), eI.postMessage({
                action: "decode",
                data: GI,
                caps: AI,
                options: LI
              }, [GI.buffer])
            }))
          }))
        }
        if (HI._DecoderModulePromise) {
          const AI = await HI._DecoderModulePromise;
          return HI.DefaultDecoderOptions.isDirty && (HI._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = HI.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((XI, aI) => {
            AI.decode(II, eI, LI).then((II => {
              XI(II)
            })).catch((II => {
              aI({
                message: II
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(II, LI, eI) {
        if ((II.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, LI), eI && (eI.transcodedFormat = II.transcodedFormat, eI.isInGammaSpace = II.isInGammaSpace, eI.hasAlpha = II.hasAlpha, eI.transcoderName = II.transcoderName);
        let AI = !0;
        switch (II.transcodedFormat) {
          case 32856:
            LI.type = 0, LI.format = 5;
            break;
          case 33321:
            LI.type = 0, LI.format = 6;
            break;
          case 33323:
            LI.type = 0, LI.format = 7;
            break;
          default:
            LI.format = II.transcodedFormat, AI = !1
        }
        if (LI._gammaSpace = II.isInGammaSpace, LI.generateMipMaps = II.mipmaps.length > 1, LI.width = II.mipmaps[0].width, LI.height = II.mipmaps[0].height, II.errors) throw new Error("KTX2 container - could not transcode the data. " + II.errors);
        for (let XI = 0; XI < II.mipmaps.length; ++XI) {
          const eI = II.mipmaps[XI];
          if (!eI || !eI.data) throw new Error("KTX2 container - could not transcode one of the image");
          AI ? (LI.width = eI.width, LI.height = eI.height, this._engine._uploadDataToTextureDirectly(LI, eI.data, 0, XI, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(LI, II.transcodedFormat, eI.width, eI.height, eI.data, 0, XI)
        }
        LI._extension = ".ktx2", LI.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(II) {
        if (II.byteLength >= 12) {
          const LI = new Uint8Array(II.buffer, II.byteOffset, 12);
          if (171 === LI[0] && 75 === LI[1] && 84 === LI[2] && 88 === LI[3] && 32 === LI[4] && 50 === LI[5] && 48 === LI[6] && 187 === LI[7] && 13 === LI[8] && 10 === LI[9] && 26 === LI[10] && 10 === LI[11]) return !0
        }
        return !1
      }
    }

    function vI(II) {
      switch (II) {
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
    HI.URLConfig = {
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
    }, HI.DefaultNumWorkers = HI.GetDefaultNumWorkers(), HI.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(II) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== II && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = II, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(II) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== II && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = II, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(II) {
        this._forceRGBA !== II && (this._forceRGBA = II, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(II) {
        this._forceR8 !== II && (this._forceR8 = II, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(II) {
        this._forceRG8 !== II && (this._forceRG8 = II, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(II) {
        this._bypassTranscoders !== II && (this._bypassTranscoders = II, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const II = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (II.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (II.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (II.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (II.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (II.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (II.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [fI.BC1_RGB, fI.BC3_RGBA],
            yes: {
              transcodeFormat: fI.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = II, II
      }
    };
    class cI {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(II, LI, eI, AI) {
        if (Array.isArray(II)) return;
        LI._invertVScale = !LI.invertY;
        const aI = LI.RJ(),
          KI = new XI(II, 6),
          SI = vI(KI.glInternalFormat);
        null !== SI ? (LI.format = SI, LI._useSRGBBuffer = aI._getUseSRGBBuffer(!0, !LI.generateMipMaps), LI._gammaSpace = !0) : LI.format = KI.glInternalFormat;
        const fI = KI.numberOfMipmapLevels > 1 && LI.generateMipMaps;
        aI._unpackFlipY(!0), KI.uploadLevels(LI, LI.generateMipMaps), LI.width = KI.pixelWidth, LI.height = KI.pixelHeight, aI._setCubeMapTextureParams(LI, fI, KI.numberOfMipmapLevels - 1), LI.isReady = !0, LI.onLoadedObservable.notifyObservers(LI), LI.onLoadedObservable.clear(), AI && AI()
      }
      loadData(II, LI, eI, aI) {
        if (XI.IsValid(II)) {
          LI._invertVScale = !LI.invertY;
          const AI = new XI(II, 1),
            aI = vI(AI.glInternalFormat);
          null !== aI ? (LI.format = aI, LI._useSRGBBuffer = LI.RJ()._getUseSRGBBuffer(!0, !LI.generateMipMaps), LI._gammaSpace = !0) : LI.format = AI.glInternalFormat, eI(AI.pixelWidth, AI.pixelHeight, LI.generateMipMaps, !0, (() => {
            AI.uploadLevels(LI, LI.generateMipMaps)
          }), AI.isInvalid)
        } else if (HI.IsValid(II)) {
          new HI(LI.RJ())._uploadAsync(II, LI, aI).then((() => {
            eI(LI.width, LI.height, LI.generateMipMaps, !0, (() => {}), !1)
          }), (II => {
            AI.b.Warn(`Failed to load KTX2 texture data: ${II.message}`), eI(0, 0, !1, !1, (() => {}), !0)
          }))
        } else AI.b.Error("texture missing KTX identifier"), eI(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);