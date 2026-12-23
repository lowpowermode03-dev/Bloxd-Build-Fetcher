export const id = 374;
export const ids = [374];
export const modules = {
  54895: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      _KTXTextureLoader: () => RV
    });
    var kV = FV(43335);
    class iV {
      constructor(VV, GV) {
        if (this.data = VV, this.isInvalid = !1, !iV.IsValid(VV)) return this.isInvalid = !0, void kV.e.Error("texture missing KTX identifier");
        const FV = Uint32Array.BYTES_PER_ELEMENT,
          lV = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * FV),
          fV = 67305985 === lV.getUint32(0, !0);
        return this.glType = lV.getUint32(1 * FV, fV), this.glTypeSize = lV.getUint32(2 * FV, fV), this.glFormat = lV.getUint32(3 * FV, fV), this.glInternalFormat = lV.getUint32(4 * FV, fV), this.glBaseInternalFormat = lV.getUint32(5 * FV, fV), this.pixelWidth = lV.getUint32(6 * FV, fV), this.pixelHeight = lV.getUint32(7 * FV, fV), this.pixelDepth = lV.getUint32(8 * FV, fV), this.numberOfArrayElements = lV.getUint32(9 * FV, fV), this.numberOfFaces = lV.getUint32(10 * FV, fV), this.numberOfMipmapLevels = lV.getUint32(11 * FV, fV), this.bytesOfKeyValueData = lV.getUint32(12 * FV, fV), 0 !== this.glType ? (kV.e.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (kV.e.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (kV.e.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== GV ? (kV.e.Error("number of faces expected" + GV + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = iV.COMPRESSED_2D))
      }
      uploadLevels(VV, GV) {
        switch (this.loadType) {
          case iV.COMPRESSED_2D:
            this._upload2DCompressedLevels(VV, GV);
          case iV.TEX_2D:
          case iV.COMPRESSED_3D:
          case iV.TEX_3D:
        }
      }
      _upload2DCompressedLevels(VV, GV) {
        let FV = iV.HEADER_LEN + this.bytesOfKeyValueData,
          kV = this.pixelWidth,
          lV = this.pixelHeight;
        const fV = GV ? this.numberOfMipmapLevels : 1;
        for (let iV = 0; iV < fV; iV++) {
          const GV = new Int32Array(this.data.buffer, this.data.byteOffset + FV, 1)[0];
          FV += 4;
          for (let fV = 0; fV < this.numberOfFaces; fV++) {
            const KV = new Uint8Array(this.data.buffer, this.data.byteOffset + FV, GV);
            VV.JR()._uploadCompressedDataToTextureDirectly(VV, VV.format, kV, lV, KV, fV, iV), FV += GV, FV += 3 - (GV + 3) % 4
          }
          kV = Math.max(1, .5 * kV), lV = Math.max(1, .5 * lV)
        }
      }
      static IsValid(VV) {
        if (VV.byteLength >= 12) {
          const GV = new Uint8Array(VV.buffer, VV.byteOffset, 12);
          if (171 === GV[0] && 75 === GV[1] && 84 === GV[2] && 88 === GV[3] && 32 === GV[4] && 49 === GV[5] && 49 === GV[6] && 187 === GV[7] && 13 === GV[8] && 10 === GV[9] && 26 === GV[10] && 10 === GV[11]) return !0
        }
        return !1
      }
    }
    iV.HEADER_LEN = 64, iV.COMPRESSED_2D = 0, iV.COMPRESSED_3D = 1, iV.TEX_2D = 2, iV.TEX_3D = 3;
    class lV {
      constructor(VV) {
        this._pendingActions = new Array, this._workerInfos = VV.map((VV => ({
          workerPromise: Promise.resolve(VV),
          idle: !0
        })))
      }
      dispose() {
        for (const VV of this._workerInfos) VV.workerPromise.then((VV => {
          VV.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(VV) {
        this._executeOnIdleWorker(VV) || this._pendingActions.push(VV)
      }
      _executeOnIdleWorker(VV) {
        for (const GV of this._workerInfos)
          if (GV.idle) return this._execute(GV, VV), !0;
        return !1
      }
      _execute(VV, GV) {
        VV.idle = !1, VV.workerPromise.then((FV => {
          GV(FV, (() => {
            const GV = this._pendingActions.shift();
            GV ? this._execute(VV, GV) : VV.idle = !0
          }))
        }))
      }
    }
    class fV extends lV {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fV.DefaultOptions;
        super([]), this._maxWorkers = VV, this._createWorkerAsync = GV, this._options = FV
      }
      push(VV) {
        if (!this._executeOnIdleWorker(VV))
          if (this._workerInfos.length < this._maxWorkers) {
            const GV = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(GV), this._execute(GV, VV)
          } else this._pendingActions.push(VV)
      }
      _execute(VV, GV) {
        VV.timeoutId && (clearTimeout(VV.timeoutId), delete VV.timeoutId), super._execute(VV, ((FV, kV) => {
          GV(FV, (() => {
            kV(), VV.idle && (VV.timeoutId = setTimeout((() => {
              VV.workerPromise.then((VV => {
                VV.terminate()
              }));
              const GV = this._workerInfos.indexOf(VV); - 1 !== GV && this._workerInfos.splice(GV, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    fV.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var KV, yV, IV, dV = FV(43599);

    function XV(VV, GV) {
      const FV = GV?.jsDecoderModule || KTX2DECODER;
      VV && (VV.wasmBaseUrl && (FV.Transcoder.WasmBaseUrl = VV.wasmBaseUrl), VV.wasmUASTCToASTC && (FV.LiteTranscoder_UASTC_ASTC.WasmModuleURL = VV.wasmUASTCToASTC), VV.wasmUASTCToBC7 && (FV.LiteTranscoder_UASTC_BC7.WasmModuleURL = VV.wasmUASTCToBC7), VV.wasmUASTCToRGBA_UNORM && (FV.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = VV.wasmUASTCToRGBA_UNORM), VV.wasmUASTCToRGBA_SRGB && (FV.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = VV.wasmUASTCToRGBA_SRGB), VV.wasmUASTCToR8_UNORM && (FV.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = VV.wasmUASTCToR8_UNORM), VV.wasmUASTCToRG8_UNORM && (FV.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = VV.wasmUASTCToRG8_UNORM), VV.jsMSCTranscoder && (FV.MSCTranscoder.JSModuleURL = VV.jsMSCTranscoder), VV.wasmMSCTranscoder && (FV.MSCTranscoder.WasmModuleURL = VV.wasmMSCTranscoder), VV.wasmZSTDDecoder && (FV.ZSTDDecoder.WasmModuleURL = VV.wasmZSTDDecoder)), GV && (GV.wasmUASTCToASTC && (FV.LiteTranscoder_UASTC_ASTC.WasmBinary = GV.wasmUASTCToASTC), GV.wasmUASTCToBC7 && (FV.LiteTranscoder_UASTC_BC7.WasmBinary = GV.wasmUASTCToBC7), GV.wasmUASTCToRGBA_UNORM && (FV.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = GV.wasmUASTCToRGBA_UNORM), GV.wasmUASTCToRGBA_SRGB && (FV.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = GV.wasmUASTCToRGBA_SRGB), GV.wasmUASTCToR8_UNORM && (FV.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = GV.wasmUASTCToR8_UNORM), GV.wasmUASTCToRG8_UNORM && (FV.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = GV.wasmUASTCToRG8_UNORM), GV.jsMSCTranscoder && (FV.MSCTranscoder.JSModule = GV.jsMSCTranscoder), GV.wasmMSCTranscoder && (FV.MSCTranscoder.WasmBinary = GV.wasmMSCTranscoder), GV.wasmZSTDDecoder && (FV.ZSTDDecoder.WasmBinary = GV.wasmZSTDDecoder))
    }

    function MV(VV) {
      let GV;
      "undefined" === typeof VV && "undefined" !== typeof KTX2DECODER && (VV = KTX2DECODER), onmessage = FV => {
        if (FV.data) switch (FV.data.action) {
          case "init": {
            const kV = FV.data.urls;
            kV && (kV.jsDecoderModule && "undefined" === typeof VV && (importScripts(kV.jsDecoderModule), VV = KTX2DECODER), XV(kV)), FV.data.wasmBinaries && XV(void 0, {
              ...FV.data.wasmBinaries,
              jsDecoderModule: VV
            }), GV = new VV.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            VV.KTX2Decoder.DefaultDecoderOptions = FV.data.options;
            break;
          case "decode":
            GV.decode(FV.data.data, FV.data.caps, FV.data.options).then((VV => {
              const GV = [];
              for (let FV = 0; FV < VV.mipmaps.length; ++FV) {
                const kV = VV.mipmaps[FV];
                kV && kV.data && GV.push(kV.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: VV
              }, GV)
            })).catch((VV => {
              postMessage({
                action: "decoded",
                success: !1,
                Nd: VV
              })
            }))
        }
      }
    }! function(VV) {
      VV[VV.ETC1S = 0] = "ETC1S", VV[VV.UASTC4x4 = 1] = "UASTC4x4", VV[VV.RGBA32 = 2] = "RGBA32"
    }(KV || (KV = {})),
    function(VV) {
      VV[VV.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", VV[VV.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", VV[VV.BC7_RGBA = 1] = "BC7_RGBA", VV[VV.BC3_RGBA = 2] = "BC3_RGBA", VV[VV.BC1_RGB = 3] = "BC1_RGB", VV[VV.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", VV[VV.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", VV[VV.ETC2_RGBA = 6] = "ETC2_RGBA", VV[VV.ETC1_RGB = 7] = "ETC1_RGB", VV[VV.RGBA32 = 8] = "RGBA32", VV[VV.R8 = 9] = "R8", VV[VV.RG8 = 10] = "RG8"
    }(yV || (yV = {})),
    function(VV) {
      VV[VV.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", VV[VV.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", VV[VV.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", VV[VV.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", VV[VV.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", VV[VV.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", VV[VV.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", VV[VV.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", VV[VV.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", VV[VV.RGBA8Format = 32856] = "RGBA8Format", VV[VV.R8Format = 33321] = "R8Format", VV[VV.RG8Format = 33323] = "RG8Format"
    }(IV || (IV = {}));
    class LV {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(VV) {
        if (LV._WorkerPoolPromise || LV._DecoderModulePromise) return;
        const GV = {
          wasmBaseUrl: dV.f.ScriptBaseUrl,
          jsDecoderModule: dV.f.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: dV.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: dV.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: dV.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: dV.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: dV.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: dV.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: dV.f.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: dV.f.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: dV.f.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        VV && "function" === typeof Worker && "undefined" !== typeof URL ? LV._WorkerPoolPromise = new Promise((FV => {
          const kV = `${XV}(${MV})()`,
            iV = URL.createObjectURL(new Blob([kV], {
              type: "application/javascript"
            }));
          FV(new fV(VV, (async () => await async function(VV, GV, FV) {
            return await new Promise(((kV, iV) => {
              const lV = GV => {
                  VV.removeEventListener("error", lV), VV.removeEventListener("message", fV), iV(GV)
                },
                fV = GV => {
                  "init" === GV.data.action && (VV.removeEventListener("error", lV), VV.removeEventListener("message", fV), kV(VV))
                };
              VV.addEventListener("error", lV), VV.addEventListener("message", fV), VV.postMessage({
                action: "init",
                urls: FV,
                wasmBinaries: GV
              })
            }))
          }(new Worker(iV), void 0, GV))))
        })) : "undefined" === typeof LV._KTX2DecoderModule ? LV._DecoderModulePromise = dV.f.LoadBabylonScriptAsync(GV.jsDecoderModule).then((() => (LV._KTX2DecoderModule = KTX2DECODER, LV._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, LV._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, XV(GV, LV._KTX2DecoderModule), new LV._KTX2DecoderModule.KTX2Decoder))) : (LV._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, LV._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, LV._DecoderModulePromise = Promise.resolve(new LV._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LV.DefaultNumWorkers;
        this._engine = VV;
        const FV = "object" === typeof GV && GV.workerPool || LV.WorkerPool;
        if (FV) LV._WorkerPoolPromise = Promise.resolve(FV);
        else {
          "object" === typeof GV ? LV._KTX2DecoderModule = GV?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (LV._KTX2DecoderModule = KTX2DECODER);
          const VV = "number" === typeof GV ? GV : GV.numWorkers ?? LV.DefaultNumWorkers;
          LV._Initialize(VV)
        }
      }
      async _uploadAsync(VV, GV, FV) {
        const kV = await this._decodeAsync(VV, FV);
        this._createTexture(kV, GV, FV)
      }
      async _decodeAsync(VV, GV) {
        const FV = this._engine.getCaps(),
          kV = {
            astc: !!FV.astc,
            bptc: !!FV.bptc,
            s3tc: !!FV.s3tc,
            pvrtc: !!FV.pvrtc,
            etc2: !!FV.etc2,
            etc1: !!FV.etc1
          };
        if (LV._WorkerPoolPromise) {
          const FV = await LV._WorkerPoolPromise;
          return await new Promise(((iV, lV) => {
            FV.push(((FV, fV) => {
              const KV = VV => {
                  FV.removeEventListener("error", KV), FV.removeEventListener("message", yV), lV(VV), fV()
                },
                yV = VV => {
                  "decoded" === VV.data.action && (FV.removeEventListener("error", KV), FV.removeEventListener("message", yV), VV.data.success ? iV(VV.data.decodedData) : lV({
                    message: VV.data.Nd
                  }), fV())
                };
              FV.addEventListener("error", KV), FV.addEventListener("message", yV), FV.postMessage({
                action: "setDefaultDecoderOptions",
                options: LV.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const IV = new Uint8Array(VV.byteLength);
              IV.set(new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength)), FV.postMessage({
                action: "decode",
                data: IV,
                caps: kV,
                options: GV
              }, [IV.buffer])
            }))
          }))
        }
        if (LV._DecoderModulePromise) {
          const kV = await LV._DecoderModulePromise;
          return LV.DefaultDecoderOptions.isDirty && (LV._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = LV.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((iV, lV) => {
            kV.decode(VV, FV, GV).then((VV => {
              iV(VV)
            })).catch((VV => {
              lV({
                message: VV
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(VV, GV, FV) {
        if ((VV.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, GV), FV && (FV.transcodedFormat = VV.transcodedFormat, FV.isInGammaSpace = VV.isInGammaSpace, FV.hasAlpha = VV.hasAlpha, FV.transcoderName = VV.transcoderName);
        let kV = !0;
        switch (VV.transcodedFormat) {
          case 32856:
            GV.type = 0, GV.format = 5;
            break;
          case 33321:
            GV.type = 0, GV.format = 6;
            break;
          case 33323:
            GV.type = 0, GV.format = 7;
            break;
          default:
            GV.format = VV.transcodedFormat, kV = !1
        }
        if (GV._gammaSpace = VV.isInGammaSpace, GV.generateMipMaps = VV.mipmaps.length > 1, GV.width = VV.mipmaps[0].width, GV.height = VV.mipmaps[0].height, VV.errors) throw new Error("KTX2 container - could not transcode the data. " + VV.errors);
        for (let iV = 0; iV < VV.mipmaps.length; ++iV) {
          const FV = VV.mipmaps[iV];
          if (!FV || !FV.data) throw new Error("KTX2 container - could not transcode one of the image");
          kV ? (GV.width = FV.width, GV.height = FV.height, this._engine._uploadDataToTextureDirectly(GV, FV.data, 0, iV, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(GV, VV.transcodedFormat, FV.width, FV.height, FV.data, 0, iV)
        }
        GV._extension = ".ktx2", GV.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(VV) {
        if (VV.byteLength >= 12) {
          const GV = new Uint8Array(VV.buffer, VV.byteOffset, 12);
          if (171 === GV[0] && 75 === GV[1] && 84 === GV[2] && 88 === GV[3] && 32 === GV[4] && 50 === GV[5] && 48 === GV[6] && 187 === GV[7] && 13 === GV[8] && 10 === GV[9] && 26 === GV[10] && 10 === GV[11]) return !0
        }
        return !1
      }
    }

    function jV(VV) {
      switch (VV) {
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
    LV.URLConfig = {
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
    }, LV.DefaultNumWorkers = LV.GetDefaultNumWorkers(), LV.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(VV) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== VV && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = VV, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(VV) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== VV && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = VV, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(VV) {
        this._forceRGBA !== VV && (this._forceRGBA = VV, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(VV) {
        this._forceR8 !== VV && (this._forceR8 = VV, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(VV) {
        this._forceRG8 !== VV && (this._forceRG8 = VV, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(VV) {
        this._bypassTranscoders !== VV && (this._bypassTranscoders = VV, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const VV = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (VV.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (VV.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (VV.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (VV.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (VV.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (VV.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [yV.BC1_RGB, yV.BC3_RGBA],
            yes: {
              transcodeFormat: yV.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = VV, VV
      }
    };
    class RV {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(VV, GV, FV, kV) {
        if (Array.isArray(VV)) return;
        GV._invertVScale = !GV.invertY;
        const lV = GV.JR(),
          fV = new iV(VV, 6),
          KV = jV(fV.glInternalFormat);
        null !== KV ? (GV.format = KV, GV._useSRGBBuffer = lV._getUseSRGBBuffer(!0, !GV.generateMipMaps), GV._gammaSpace = !0) : GV.format = fV.glInternalFormat;
        const yV = fV.numberOfMipmapLevels > 1 && GV.generateMipMaps;
        lV._unpackFlipY(!0), fV.uploadLevels(GV, GV.generateMipMaps), GV.width = fV.pixelWidth, GV.height = fV.pixelHeight, lV._setCubeMapTextureParams(GV, yV, fV.numberOfMipmapLevels - 1), GV.isReady = !0, GV.onLoadedObservable.notifyObservers(GV), GV.onLoadedObservable.clear(), kV && kV()
      }
      loadData(VV, GV, FV, lV) {
        if (iV.IsValid(VV)) {
          GV._invertVScale = !GV.invertY;
          const kV = new iV(VV, 1),
            lV = jV(kV.glInternalFormat);
          null !== lV ? (GV.format = lV, GV._useSRGBBuffer = GV.JR()._getUseSRGBBuffer(!0, !GV.generateMipMaps), GV._gammaSpace = !0) : GV.format = kV.glInternalFormat, FV(kV.pixelWidth, kV.pixelHeight, GV.generateMipMaps, !0, (() => {
            kV.uploadLevels(GV, GV.generateMipMaps)
          }), kV.isInvalid)
        } else if (LV.IsValid(VV)) {
          new LV(GV.JR())._uploadAsync(VV, GV, lV).then((() => {
            FV(GV.width, GV.height, GV.generateMipMaps, !0, (() => {}), !1)
          }), (VV => {
            kV.e.Warn(`Failed to load KTX2 texture data: ${VV.message}`), FV(0, 0, !1, !1, (() => {}), !0)
          }))
        } else kV.e.Error("texture missing KTX identifier"), FV(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);