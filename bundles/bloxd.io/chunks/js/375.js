export const id = 375;
export const ids = [375];
export const modules = {
  55060: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      _KTXTextureLoader: () => GF
    });
    var EF = yF(43426);
    class VF {
      constructor(FF, LF) {
        if (this.data = FF, this.isInvalid = !1, !VF.IsValid(FF)) return this.isInvalid = !0, void EF.b.Error("texture missing KTX identifier");
        const yF = Uint32Array.BYTES_PER_ELEMENT,
          UF = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * yF),
          ZF = 67305985 === UF.getUint32(0, !0);
        return this.glType = UF.getUint32(1 * yF, ZF), this.glTypeSize = UF.getUint32(2 * yF, ZF), this.glFormat = UF.getUint32(3 * yF, ZF), this.glInternalFormat = UF.getUint32(4 * yF, ZF), this.glBaseInternalFormat = UF.getUint32(5 * yF, ZF), this.pixelWidth = UF.getUint32(6 * yF, ZF), this.pixelHeight = UF.getUint32(7 * yF, ZF), this.pixelDepth = UF.getUint32(8 * yF, ZF), this.numberOfArrayElements = UF.getUint32(9 * yF, ZF), this.numberOfFaces = UF.getUint32(10 * yF, ZF), this.numberOfMipmapLevels = UF.getUint32(11 * yF, ZF), this.bytesOfKeyValueData = UF.getUint32(12 * yF, ZF), 0 !== this.glType ? (EF.b.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (EF.b.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (EF.b.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== LF ? (EF.b.Error("number of faces expected" + LF + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = VF.COMPRESSED_2D))
      }
      uploadLevels(FF, LF) {
        switch (this.loadType) {
          case VF.COMPRESSED_2D:
            this._upload2DCompressedLevels(FF, LF);
          case VF.TEX_2D:
          case VF.COMPRESSED_3D:
          case VF.TEX_3D:
        }
      }
      _upload2DCompressedLevels(FF, LF) {
        let yF = VF.HEADER_LEN + this.bytesOfKeyValueData,
          EF = this.pixelWidth,
          UF = this.pixelHeight;
        const ZF = LF ? this.numberOfMipmapLevels : 1;
        for (let VF = 0; VF < ZF; VF++) {
          const LF = new Int32Array(this.data.buffer, this.data.byteOffset + yF, 1)[0];
          yF += 4;
          for (let ZF = 0; ZF < this.numberOfFaces; ZF++) {
            const pF = new Uint8Array(this.data.buffer, this.data.byteOffset + yF, LF);
            FF.pG()._uploadCompressedDataToTextureDirectly(FF, FF.format, EF, UF, pF, ZF, VF), yF += LF, yF += 3 - (LF + 3) % 4
          }
          EF = Math.max(1, .5 * EF), UF = Math.max(1, .5 * UF)
        }
      }
      static IsValid(FF) {
        if (FF.byteLength >= 12) {
          const LF = new Uint8Array(FF.buffer, FF.byteOffset, 12);
          if (171 === LF[0] && 75 === LF[1] && 84 === LF[2] && 88 === LF[3] && 32 === LF[4] && 49 === LF[5] && 49 === LF[6] && 187 === LF[7] && 13 === LF[8] && 10 === LF[9] && 26 === LF[10] && 10 === LF[11]) return !0
        }
        return !1
      }
    }
    VF.HEADER_LEN = 64, VF.COMPRESSED_2D = 0, VF.COMPRESSED_3D = 1, VF.TEX_2D = 2, VF.TEX_3D = 3;
    class UF {
      constructor(FF) {
        this._pendingActions = new Array, this._workerInfos = FF.map((FF => ({
          workerPromise: Promise.resolve(FF),
          idle: !0
        })))
      }
      dispose() {
        for (const FF of this._workerInfos) FF.workerPromise.then((FF => {
          FF.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(FF) {
        this._executeOnIdleWorker(FF) || this._pendingActions.push(FF)
      }
      _executeOnIdleWorker(FF) {
        for (const LF of this._workerInfos)
          if (LF.idle) return this._execute(LF, FF), !0;
        return !1
      }
      _execute(FF, LF) {
        FF.idle = !1, FF.workerPromise.then((yF => {
          LF(yF, (() => {
            const LF = this._pendingActions.shift();
            LF ? this._execute(FF, LF) : FF.idle = !0
          }))
        }))
      }
    }
    class ZF extends UF {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZF.DefaultOptions;
        super([]), this._maxWorkers = FF, this._createWorkerAsync = LF, this._options = yF
      }
      push(FF) {
        if (!this._executeOnIdleWorker(FF))
          if (this._workerInfos.length < this._maxWorkers) {
            const LF = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(LF), this._execute(LF, FF)
          } else this._pendingActions.push(FF)
      }
      _execute(FF, LF) {
        FF.timeoutId && (clearTimeout(FF.timeoutId), delete FF.timeoutId), super._execute(FF, ((yF, EF) => {
          LF(yF, (() => {
            EF(), FF.idle && (FF.timeoutId = setTimeout((() => {
              FF.workerPromise.then((FF => {
                FF.terminate()
              }));
              const LF = this._workerInfos.indexOf(FF); - 1 !== LF && this._workerInfos.splice(LF, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    ZF.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var pF, uF, HF, NF = yF(43680);

    function rF(FF, LF) {
      const yF = LF?.jsDecoderModule || KTX2DECODER;
      FF && (FF.wasmBaseUrl && (yF.Transcoder.WasmBaseUrl = FF.wasmBaseUrl), FF.wasmUASTCToASTC && (yF.LiteTranscoder_UASTC_ASTC.WasmModuleURL = FF.wasmUASTCToASTC), FF.wasmUASTCToBC7 && (yF.LiteTranscoder_UASTC_BC7.WasmModuleURL = FF.wasmUASTCToBC7), FF.wasmUASTCToRGBA_UNORM && (yF.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = FF.wasmUASTCToRGBA_UNORM), FF.wasmUASTCToRGBA_SRGB && (yF.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = FF.wasmUASTCToRGBA_SRGB), FF.wasmUASTCToR8_UNORM && (yF.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = FF.wasmUASTCToR8_UNORM), FF.wasmUASTCToRG8_UNORM && (yF.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = FF.wasmUASTCToRG8_UNORM), FF.jsMSCTranscoder && (yF.MSCTranscoder.JSModuleURL = FF.jsMSCTranscoder), FF.wasmMSCTranscoder && (yF.MSCTranscoder.WasmModuleURL = FF.wasmMSCTranscoder), FF.wasmZSTDDecoder && (yF.ZSTDDecoder.WasmModuleURL = FF.wasmZSTDDecoder)), LF && (LF.wasmUASTCToASTC && (yF.LiteTranscoder_UASTC_ASTC.WasmBinary = LF.wasmUASTCToASTC), LF.wasmUASTCToBC7 && (yF.LiteTranscoder_UASTC_BC7.WasmBinary = LF.wasmUASTCToBC7), LF.wasmUASTCToRGBA_UNORM && (yF.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = LF.wasmUASTCToRGBA_UNORM), LF.wasmUASTCToRGBA_SRGB && (yF.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = LF.wasmUASTCToRGBA_SRGB), LF.wasmUASTCToR8_UNORM && (yF.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = LF.wasmUASTCToR8_UNORM), LF.wasmUASTCToRG8_UNORM && (yF.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = LF.wasmUASTCToRG8_UNORM), LF.jsMSCTranscoder && (yF.MSCTranscoder.JSModule = LF.jsMSCTranscoder), LF.wasmMSCTranscoder && (yF.MSCTranscoder.WasmBinary = LF.wasmMSCTranscoder), LF.wasmZSTDDecoder && (yF.ZSTDDecoder.WasmBinary = LF.wasmZSTDDecoder))
    }

    function AF(FF) {
      let LF;
      "undefined" === typeof FF && "undefined" !== typeof KTX2DECODER && (FF = KTX2DECODER), onmessage = yF => {
        if (yF.data) switch (yF.data.action) {
          case "init": {
            const EF = yF.data.urls;
            EF && (EF.jsDecoderModule && "undefined" === typeof FF && (importScripts(EF.jsDecoderModule), FF = KTX2DECODER), rF(EF)), yF.data.wasmBinaries && rF(void 0, {
              ...yF.data.wasmBinaries,
              jsDecoderModule: FF
            }), LF = new FF.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            FF.KTX2Decoder.DefaultDecoderOptions = yF.data.options;
            break;
          case "decode":
            LF.decode(yF.data.data, yF.data.caps, yF.data.options).then((FF => {
              const LF = [];
              for (let yF = 0; yF < FF.mipmaps.length; ++yF) {
                const EF = FF.mipmaps[yF];
                EF && EF.data && LF.push(EF.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: FF
              }, LF)
            })).catch((FF => {
              postMessage({
                action: "decoded",
                success: !1,
                xN: FF
              })
            }))
        }
      }
    }! function(FF) {
      FF[FF.ETC1S = 0] = "ETC1S", FF[FF.UASTC4x4 = 1] = "UASTC4x4", FF[FF.RGBA32 = 2] = "RGBA32"
    }(pF || (pF = {})),
    function(FF) {
      FF[FF.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", FF[FF.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", FF[FF.BC7_RGBA = 1] = "BC7_RGBA", FF[FF.BC3_RGBA = 2] = "BC3_RGBA", FF[FF.BC1_RGB = 3] = "BC1_RGB", FF[FF.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", FF[FF.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", FF[FF.ETC2_RGBA = 6] = "ETC2_RGBA", FF[FF.ETC1_RGB = 7] = "ETC1_RGB", FF[FF.RGBA32 = 8] = "RGBA32", FF[FF.R8 = 9] = "R8", FF[FF.RG8 = 10] = "RG8"
    }(uF || (uF = {})),
    function(FF) {
      FF[FF.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", FF[FF.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", FF[FF.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", FF[FF.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", FF[FF.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", FF[FF.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", FF[FF.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", FF[FF.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", FF[FF.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", FF[FF.RGBA8Format = 32856] = "RGBA8Format", FF[FF.R8Format = 33321] = "R8Format", FF[FF.RG8Format = 33323] = "RG8Format"
    }(HF || (HF = {}));
    class CF {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(FF) {
        if (CF._WorkerPoolPromise || CF._DecoderModulePromise) return;
        const LF = {
          wasmBaseUrl: NF.f.ScriptBaseUrl,
          jsDecoderModule: NF.f.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: NF.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: NF.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: NF.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: NF.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: NF.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: NF.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: NF.f.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: NF.f.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: NF.f.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        FF && "function" === typeof Worker && "undefined" !== typeof URL ? CF._WorkerPoolPromise = new Promise((yF => {
          const EF = `${rF}(${AF})()`,
            VF = URL.createObjectURL(new Blob([EF], {
              type: "application/javascript"
            }));
          yF(new ZF(FF, (async () => await async function(FF, LF, yF) {
            return await new Promise(((EF, VF) => {
              const UF = LF => {
                  FF.removeEventListener("error", UF), FF.removeEventListener("message", ZF), VF(LF)
                },
                ZF = LF => {
                  "init" === LF.data.action && (FF.removeEventListener("error", UF), FF.removeEventListener("message", ZF), EF(FF))
                };
              FF.addEventListener("error", UF), FF.addEventListener("message", ZF), FF.postMessage({
                action: "init",
                urls: yF,
                wasmBinaries: LF
              })
            }))
          }(new Worker(VF), void 0, LF))))
        })) : "undefined" === typeof CF._KTX2DecoderModule ? CF._DecoderModulePromise = NF.f.LoadBabylonScriptAsync(LF.jsDecoderModule).then((() => (CF._KTX2DecoderModule = KTX2DECODER, CF._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, CF._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, rF(LF, CF._KTX2DecoderModule), new CF._KTX2DecoderModule.KTX2Decoder))) : (CF._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, CF._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, CF._DecoderModulePromise = Promise.resolve(new CF._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CF.DefaultNumWorkers;
        this._engine = FF;
        const yF = "object" === typeof LF && LF.workerPool || CF.WorkerPool;
        if (yF) CF._WorkerPoolPromise = Promise.resolve(yF);
        else {
          "object" === typeof LF ? CF._KTX2DecoderModule = LF?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (CF._KTX2DecoderModule = KTX2DECODER);
          const FF = "number" === typeof LF ? LF : LF.numWorkers ?? CF.DefaultNumWorkers;
          CF._Initialize(FF)
        }
      }
      async _uploadAsync(FF, LF, yF) {
        const EF = await this._decodeAsync(FF, yF);
        this._createTexture(EF, LF, yF)
      }
      async _decodeAsync(FF, LF) {
        const yF = this._engine.getCaps(),
          EF = {
            astc: !!yF.astc,
            bptc: !!yF.bptc,
            s3tc: !!yF.s3tc,
            pvrtc: !!yF.pvrtc,
            etc2: !!yF.etc2,
            etc1: !!yF.etc1
          };
        if (CF._WorkerPoolPromise) {
          const yF = await CF._WorkerPoolPromise;
          return await new Promise(((VF, UF) => {
            yF.push(((yF, ZF) => {
              const pF = FF => {
                  yF.removeEventListener("error", pF), yF.removeEventListener("message", uF), UF(FF), ZF()
                },
                uF = FF => {
                  "decoded" === FF.data.action && (yF.removeEventListener("error", pF), yF.removeEventListener("message", uF), FF.data.success ? VF(FF.data.decodedData) : UF({
                    message: FF.data.xN
                  }), ZF())
                };
              yF.addEventListener("error", pF), yF.addEventListener("message", uF), yF.postMessage({
                action: "setDefaultDecoderOptions",
                options: CF.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const HF = new Uint8Array(FF.byteLength);
              HF.set(new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength)), yF.postMessage({
                action: "decode",
                data: HF,
                caps: EF,
                options: LF
              }, [HF.buffer])
            }))
          }))
        }
        if (CF._DecoderModulePromise) {
          const EF = await CF._DecoderModulePromise;
          return CF.DefaultDecoderOptions.isDirty && (CF._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = CF.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((VF, UF) => {
            EF.decode(FF, yF, LF).then((FF => {
              VF(FF)
            })).catch((FF => {
              UF({
                message: FF
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(FF, LF, yF) {
        if ((FF.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, LF), yF && (yF.transcodedFormat = FF.transcodedFormat, yF.isInGammaSpace = FF.isInGammaSpace, yF.hasAlpha = FF.hasAlpha, yF.transcoderName = FF.transcoderName);
        let EF = !0;
        switch (FF.transcodedFormat) {
          case 32856:
            LF.type = 0, LF.format = 5;
            break;
          case 33321:
            LF.type = 0, LF.format = 6;
            break;
          case 33323:
            LF.type = 0, LF.format = 7;
            break;
          default:
            LF.format = FF.transcodedFormat, EF = !1
        }
        if (LF._gammaSpace = FF.isInGammaSpace, LF.generateMipMaps = FF.mipmaps.length > 1, LF.width = FF.mipmaps[0].width, LF.height = FF.mipmaps[0].height, FF.errors) throw new Error("KTX2 container - could not transcode the data. " + FF.errors);
        for (let VF = 0; VF < FF.mipmaps.length; ++VF) {
          const yF = FF.mipmaps[VF];
          if (!yF || !yF.data) throw new Error("KTX2 container - could not transcode one of the image");
          EF ? (LF.width = yF.width, LF.height = yF.height, this._engine._uploadDataToTextureDirectly(LF, yF.data, 0, VF, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(LF, FF.transcodedFormat, yF.width, yF.height, yF.data, 0, VF)
        }
        LF._extension = ".ktx2", LF.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(FF) {
        if (FF.byteLength >= 12) {
          const LF = new Uint8Array(FF.buffer, FF.byteOffset, 12);
          if (171 === LF[0] && 75 === LF[1] && 84 === LF[2] && 88 === LF[3] && 32 === LF[4] && 50 === LF[5] && 48 === LF[6] && 187 === LF[7] && 13 === LF[8] && 10 === LF[9] && 26 === LF[10] && 10 === LF[11]) return !0
        }
        return !1
      }
    }

    function JF(FF) {
      switch (FF) {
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
    CF.URLConfig = {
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
    }, CF.DefaultNumWorkers = CF.GetDefaultNumWorkers(), CF.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(FF) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== FF && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = FF, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(FF) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== FF && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = FF, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(FF) {
        this._forceRGBA !== FF && (this._forceRGBA = FF, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(FF) {
        this._forceR8 !== FF && (this._forceR8 = FF, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(FF) {
        this._forceRG8 !== FF && (this._forceRG8 = FF, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(FF) {
        this._bypassTranscoders !== FF && (this._bypassTranscoders = FF, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const FF = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (FF.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (FF.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (FF.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (FF.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (FF.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (FF.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [uF.BC1_RGB, uF.BC3_RGBA],
            yes: {
              transcodeFormat: uF.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = FF, FF
      }
    };
    class GF {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(FF, LF, yF, EF) {
        if (Array.isArray(FF)) return;
        LF._invertVScale = !LF.invertY;
        const UF = LF.pG(),
          ZF = new VF(FF, 6),
          pF = JF(ZF.glInternalFormat);
        null !== pF ? (LF.format = pF, LF._useSRGBBuffer = UF._getUseSRGBBuffer(!0, !LF.generateMipMaps), LF._gammaSpace = !0) : LF.format = ZF.glInternalFormat;
        const uF = ZF.numberOfMipmapLevels > 1 && LF.generateMipMaps;
        UF._unpackFlipY(!0), ZF.uploadLevels(LF, LF.generateMipMaps), LF.width = ZF.pixelWidth, LF.height = ZF.pixelHeight, UF._setCubeMapTextureParams(LF, uF, ZF.numberOfMipmapLevels - 1), LF.isReady = !0, LF.onLoadedObservable.notifyObservers(LF), LF.onLoadedObservable.clear(), EF && EF()
      }
      loadData(FF, LF, yF, UF) {
        if (VF.IsValid(FF)) {
          LF._invertVScale = !LF.invertY;
          const EF = new VF(FF, 1),
            UF = JF(EF.glInternalFormat);
          null !== UF ? (LF.format = UF, LF._useSRGBBuffer = LF.pG()._getUseSRGBBuffer(!0, !LF.generateMipMaps), LF._gammaSpace = !0) : LF.format = EF.glInternalFormat, yF(EF.pixelWidth, EF.pixelHeight, LF.generateMipMaps, !0, (() => {
            EF.uploadLevels(LF, LF.generateMipMaps)
          }), EF.isInvalid)
        } else if (CF.IsValid(FF)) {
          new CF(LF.pG())._uploadAsync(FF, LF, UF).then((() => {
            yF(LF.width, LF.height, LF.generateMipMaps, !0, (() => {}), !1)
          }), (FF => {
            EF.b.Warn(`Failed to load KTX2 texture data: ${FF.message}`), yF(0, 0, !1, !1, (() => {}), !0)
          }))
        } else EF.b.Error("texture missing KTX identifier"), yF(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);