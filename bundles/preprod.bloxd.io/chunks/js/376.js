export const id = 376;
export const ids = [376];
export const modules = {
  55217: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      _KTXTextureLoader: () => Xi
    });
    var ei = Ui(43288);
    class Ri {
      constructor(ii, ui) {
        if (this.data = ii, this.isInvalid = !1, !Ri.IsValid(ii)) return this.isInvalid = !0, void ei.d.Error("texture missing KTX identifier");
        const Ui = Uint32Array.BYTES_PER_ELEMENT,
          Wi = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Ui),
          mi = 67305985 === Wi.getUint32(0, !0);
        return this.glType = Wi.getUint32(1 * Ui, mi), this.glTypeSize = Wi.getUint32(2 * Ui, mi), this.glFormat = Wi.getUint32(3 * Ui, mi), this.glInternalFormat = Wi.getUint32(4 * Ui, mi), this.glBaseInternalFormat = Wi.getUint32(5 * Ui, mi), this.pixelWidth = Wi.getUint32(6 * Ui, mi), this.pixelHeight = Wi.getUint32(7 * Ui, mi), this.pixelDepth = Wi.getUint32(8 * Ui, mi), this.numberOfArrayElements = Wi.getUint32(9 * Ui, mi), this.numberOfFaces = Wi.getUint32(10 * Ui, mi), this.numberOfMipmapLevels = Wi.getUint32(11 * Ui, mi), this.bytesOfKeyValueData = Wi.getUint32(12 * Ui, mi), 0 !== this.glType ? (ei.d.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (ei.d.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (ei.d.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== ui ? (ei.d.Error("number of faces expected" + ui + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = Ri.COMPRESSED_2D))
      }
      uploadLevels(ii, ui) {
        switch (this.loadType) {
          case Ri.COMPRESSED_2D:
            this._upload2DCompressedLevels(ii, ui);
          case Ri.TEX_2D:
          case Ri.COMPRESSED_3D:
          case Ri.TEX_3D:
        }
      }
      _upload2DCompressedLevels(ii, ui) {
        let Ui = Ri.HEADER_LEN + this.bytesOfKeyValueData,
          ei = this.pixelWidth,
          Wi = this.pixelHeight;
        const mi = ui ? this.numberOfMipmapLevels : 1;
        for (let Ri = 0; Ri < mi; Ri++) {
          const ui = new Int32Array(this.data.buffer, this.data.byteOffset + Ui, 1)[0];
          Ui += 4;
          for (let mi = 0; mi < this.numberOfFaces; mi++) {
            const li = new Uint8Array(this.data.buffer, this.data.byteOffset + Ui, ui);
            ii.FX()._uploadCompressedDataToTextureDirectly(ii, ii.format, ei, Wi, li, mi, Ri), Ui += ui, Ui += 3 - (ui + 3) % 4
          }
          ei = Math.max(1, .5 * ei), Wi = Math.max(1, .5 * Wi)
        }
      }
      static IsValid(ii) {
        if (ii.byteLength >= 12) {
          const ui = new Uint8Array(ii.buffer, ii.byteOffset, 12);
          if (171 === ui[0] && 75 === ui[1] && 84 === ui[2] && 88 === ui[3] && 32 === ui[4] && 49 === ui[5] && 49 === ui[6] && 187 === ui[7] && 13 === ui[8] && 10 === ui[9] && 26 === ui[10] && 10 === ui[11]) return !0
        }
        return !1
      }
    }
    Ri.HEADER_LEN = 64, Ri.COMPRESSED_2D = 0, Ri.COMPRESSED_3D = 1, Ri.TEX_2D = 2, Ri.TEX_3D = 3;
    class Wi {
      constructor(ii) {
        this._pendingActions = new Array, this._workerInfos = ii.map((ii => ({
          workerPromise: Promise.resolve(ii),
          idle: !0
        })))
      }
      dispose() {
        for (const ii of this._workerInfos) ii.workerPromise.then((ii => {
          ii.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(ii) {
        this._executeOnIdleWorker(ii) || this._pendingActions.push(ii)
      }
      _executeOnIdleWorker(ii) {
        for (const ui of this._workerInfos)
          if (ui.idle) return this._execute(ui, ii), !0;
        return !1
      }
      _execute(ii, ui) {
        ii.idle = !1, ii.workerPromise.then((Ui => {
          ui(Ui, (() => {
            const ui = this._pendingActions.shift();
            ui ? this._execute(ii, ui) : ii.idle = !0
          }))
        }))
      }
    }
    class mi extends Wi {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mi.DefaultOptions;
        super([]), this._maxWorkers = ii, this._createWorkerAsync = ui, this._options = Ui
      }
      push(ii) {
        if (!this._executeOnIdleWorker(ii))
          if (this._workerInfos.length < this._maxWorkers) {
            const ui = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(ui), this._execute(ui, ii)
          } else this._pendingActions.push(ii)
      }
      _execute(ii, ui) {
        ii.timeoutId && (clearTimeout(ii.timeoutId), delete ii.timeoutId), super._execute(ii, ((Ui, ei) => {
          ui(Ui, (() => {
            ei(), ii.idle && (ii.timeoutId = setTimeout((() => {
              ii.workerPromise.then((ii => {
                ii.terminate()
              }));
              const ui = this._workerInfos.indexOf(ii); - 1 !== ui && this._workerInfos.splice(ui, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    mi.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var li, Gi, Ii, vi = Ui(43552);

    function Si(ii, ui) {
      const Ui = ui?.jsDecoderModule || KTX2DECODER;
      ii && (ii.wasmBaseUrl && (Ui.Transcoder.WasmBaseUrl = ii.wasmBaseUrl), ii.wasmUASTCToASTC && (Ui.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ii.wasmUASTCToASTC), ii.wasmUASTCToBC7 && (Ui.LiteTranscoder_UASTC_BC7.WasmModuleURL = ii.wasmUASTCToBC7), ii.wasmUASTCToRGBA_UNORM && (Ui.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = ii.wasmUASTCToRGBA_UNORM), ii.wasmUASTCToRGBA_SRGB && (Ui.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = ii.wasmUASTCToRGBA_SRGB), ii.wasmUASTCToR8_UNORM && (Ui.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = ii.wasmUASTCToR8_UNORM), ii.wasmUASTCToRG8_UNORM && (Ui.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = ii.wasmUASTCToRG8_UNORM), ii.jsMSCTranscoder && (Ui.MSCTranscoder.JSModuleURL = ii.jsMSCTranscoder), ii.wasmMSCTranscoder && (Ui.MSCTranscoder.WasmModuleURL = ii.wasmMSCTranscoder), ii.wasmZSTDDecoder && (Ui.ZSTDDecoder.WasmModuleURL = ii.wasmZSTDDecoder)), ui && (ui.wasmUASTCToASTC && (Ui.LiteTranscoder_UASTC_ASTC.WasmBinary = ui.wasmUASTCToASTC), ui.wasmUASTCToBC7 && (Ui.LiteTranscoder_UASTC_BC7.WasmBinary = ui.wasmUASTCToBC7), ui.wasmUASTCToRGBA_UNORM && (Ui.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = ui.wasmUASTCToRGBA_UNORM), ui.wasmUASTCToRGBA_SRGB && (Ui.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = ui.wasmUASTCToRGBA_SRGB), ui.wasmUASTCToR8_UNORM && (Ui.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = ui.wasmUASTCToR8_UNORM), ui.wasmUASTCToRG8_UNORM && (Ui.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = ui.wasmUASTCToRG8_UNORM), ui.jsMSCTranscoder && (Ui.MSCTranscoder.JSModule = ui.jsMSCTranscoder), ui.wasmMSCTranscoder && (Ui.MSCTranscoder.WasmBinary = ui.wasmMSCTranscoder), ui.wasmZSTDDecoder && (Ui.ZSTDDecoder.WasmBinary = ui.wasmZSTDDecoder))
    }

    function Pi(ii) {
      let ui;
      "undefined" === typeof ii && "undefined" !== typeof KTX2DECODER && (ii = KTX2DECODER), onmessage = Ui => {
        if (Ui.data) switch (Ui.data.action) {
          case "init": {
            const ei = Ui.data.urls;
            ei && (ei.jsDecoderModule && "undefined" === typeof ii && (importScripts(ei.jsDecoderModule), ii = KTX2DECODER), Si(ei)), Ui.data.wasmBinaries && Si(void 0, {
              ...Ui.data.wasmBinaries,
              jsDecoderModule: ii
            }), ui = new ii.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            ii.KTX2Decoder.DefaultDecoderOptions = Ui.data.options;
            break;
          case "decode":
            ui.decode(Ui.data.data, Ui.data.caps, Ui.data.options).then((ii => {
              const ui = [];
              for (let Ui = 0; Ui < ii.mipmaps.length; ++Ui) {
                const ei = ii.mipmaps[Ui];
                ei && ei.data && ui.push(ei.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: ii
              }, ui)
            })).catch((ii => {
              postMessage({
                action: "decoded",
                success: !1,
                Bv: ii
              })
            }))
        }
      }
    }! function(ii) {
      ii[ii.ETC1S = 0] = "ETC1S", ii[ii.UASTC4x4 = 1] = "UASTC4x4", ii[ii.RGBA32 = 2] = "RGBA32"
    }(li || (li = {})),
    function(ii) {
      ii[ii.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", ii[ii.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", ii[ii.BC7_RGBA = 1] = "BC7_RGBA", ii[ii.BC3_RGBA = 2] = "BC3_RGBA", ii[ii.BC1_RGB = 3] = "BC1_RGB", ii[ii.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", ii[ii.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", ii[ii.ETC2_RGBA = 6] = "ETC2_RGBA", ii[ii.ETC1_RGB = 7] = "ETC1_RGB", ii[ii.RGBA32 = 8] = "RGBA32", ii[ii.R8 = 9] = "R8", ii[ii.RG8 = 10] = "RG8"
    }(Gi || (Gi = {})),
    function(ii) {
      ii[ii.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", ii[ii.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", ii[ii.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", ii[ii.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", ii[ii.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", ii[ii.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", ii[ii.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", ii[ii.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", ii[ii.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", ii[ii.RGBA8Format = 32856] = "RGBA8Format", ii[ii.R8Format = 33321] = "R8Format", ii[ii.RG8Format = 33323] = "RG8Format"
    }(Ii || (Ii = {}));
    class Di {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(ii) {
        if (Di._WorkerPoolPromise || Di._DecoderModulePromise) return;
        const ui = {
          wasmBaseUrl: vi.f.ScriptBaseUrl,
          jsDecoderModule: vi.f.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: vi.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: vi.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: vi.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: vi.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: vi.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: vi.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: vi.f.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: vi.f.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: vi.f.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        ii && "function" === typeof Worker && "undefined" !== typeof URL ? Di._WorkerPoolPromise = new Promise((Ui => {
          const ei = `${Si}(${Pi})()`,
            Ri = URL.createObjectURL(new Blob([ei], {
              type: "application/javascript"
            }));
          Ui(new mi(ii, (async () => await async function(ii, ui, Ui) {
            return await new Promise(((ei, Ri) => {
              const Wi = ui => {
                  ii.removeEventListener("error", Wi), ii.removeEventListener("message", mi), Ri(ui)
                },
                mi = ui => {
                  "init" === ui.data.action && (ii.removeEventListener("error", Wi), ii.removeEventListener("message", mi), ei(ii))
                };
              ii.addEventListener("error", Wi), ii.addEventListener("message", mi), ii.postMessage({
                action: "init",
                urls: Ui,
                wasmBinaries: ui
              })
            }))
          }(new Worker(Ri), void 0, ui))))
        })) : "undefined" === typeof Di._KTX2DecoderModule ? Di._DecoderModulePromise = vi.f.LoadBabylonScriptAsync(ui.jsDecoderModule).then((() => (Di._KTX2DecoderModule = KTX2DECODER, Di._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Di._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Si(ui, Di._KTX2DecoderModule), new Di._KTX2DecoderModule.KTX2Decoder))) : (Di._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Di._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Di._DecoderModulePromise = Promise.resolve(new Di._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Di.DefaultNumWorkers;
        this._engine = ii;
        const Ui = "object" === typeof ui && ui.workerPool || Di.WorkerPool;
        if (Ui) Di._WorkerPoolPromise = Promise.resolve(Ui);
        else {
          "object" === typeof ui ? Di._KTX2DecoderModule = ui?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (Di._KTX2DecoderModule = KTX2DECODER);
          const ii = "number" === typeof ui ? ui : ui.numWorkers ?? Di.DefaultNumWorkers;
          Di._Initialize(ii)
        }
      }
      async _uploadAsync(ii, ui, Ui) {
        const ei = await this._decodeAsync(ii, Ui);
        this._createTexture(ei, ui, Ui)
      }
      async _decodeAsync(ii, ui) {
        const Ui = this._engine.getCaps(),
          ei = {
            astc: !!Ui.astc,
            bptc: !!Ui.bptc,
            s3tc: !!Ui.s3tc,
            pvrtc: !!Ui.pvrtc,
            etc2: !!Ui.etc2,
            etc1: !!Ui.etc1
          };
        if (Di._WorkerPoolPromise) {
          const Ui = await Di._WorkerPoolPromise;
          return await new Promise(((Ri, Wi) => {
            Ui.push(((Ui, mi) => {
              const li = ii => {
                  Ui.removeEventListener("error", li), Ui.removeEventListener("message", Gi), Wi(ii), mi()
                },
                Gi = ii => {
                  "decoded" === ii.data.action && (Ui.removeEventListener("error", li), Ui.removeEventListener("message", Gi), ii.data.success ? Ri(ii.data.decodedData) : Wi({
                    message: ii.data.Bv
                  }), mi())
                };
              Ui.addEventListener("error", li), Ui.addEventListener("message", Gi), Ui.postMessage({
                action: "setDefaultDecoderOptions",
                options: Di.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const Ii = new Uint8Array(ii.byteLength);
              Ii.set(new Uint8Array(ii.buffer, ii.byteOffset, ii.byteLength)), Ui.postMessage({
                action: "decode",
                data: Ii,
                caps: ei,
                options: ui
              }, [Ii.buffer])
            }))
          }))
        }
        if (Di._DecoderModulePromise) {
          const ei = await Di._DecoderModulePromise;
          return Di.DefaultDecoderOptions.isDirty && (Di._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Di.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((Ri, Wi) => {
            ei.decode(ii, Ui, ui).then((ii => {
              Ri(ii)
            })).catch((ii => {
              Wi({
                message: ii
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(ii, ui, Ui) {
        if ((ii.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, ui), Ui && (Ui.transcodedFormat = ii.transcodedFormat, Ui.isInGammaSpace = ii.isInGammaSpace, Ui.hasAlpha = ii.hasAlpha, Ui.transcoderName = ii.transcoderName);
        let ei = !0;
        switch (ii.transcodedFormat) {
          case 32856:
            ui.type = 0, ui.format = 5;
            break;
          case 33321:
            ui.type = 0, ui.format = 6;
            break;
          case 33323:
            ui.type = 0, ui.format = 7;
            break;
          default:
            ui.format = ii.transcodedFormat, ei = !1
        }
        if (ui._gammaSpace = ii.isInGammaSpace, ui.generateMipMaps = ii.mipmaps.length > 1, ui.width = ii.mipmaps[0].width, ui.height = ii.mipmaps[0].height, ii.errors) throw new Error("KTX2 container - could not transcode the data. " + ii.errors);
        for (let Ri = 0; Ri < ii.mipmaps.length; ++Ri) {
          const Ui = ii.mipmaps[Ri];
          if (!Ui || !Ui.data) throw new Error("KTX2 container - could not transcode one of the image");
          ei ? (ui.width = Ui.width, ui.height = Ui.height, this._engine._uploadDataToTextureDirectly(ui, Ui.data, 0, Ri, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(ui, ii.transcodedFormat, Ui.width, Ui.height, Ui.data, 0, Ri)
        }
        ui._extension = ".ktx2", ui.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(ii) {
        if (ii.byteLength >= 12) {
          const ui = new Uint8Array(ii.buffer, ii.byteOffset, 12);
          if (171 === ui[0] && 75 === ui[1] && 84 === ui[2] && 88 === ui[3] && 32 === ui[4] && 50 === ui[5] && 48 === ui[6] && 187 === ui[7] && 13 === ui[8] && 10 === ui[9] && 26 === ui[10] && 10 === ui[11]) return !0
        }
        return !1
      }
    }

    function Zi(ii) {
      switch (ii) {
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
    Di.URLConfig = {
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
    }, Di.DefaultNumWorkers = Di.GetDefaultNumWorkers(), Di.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(ii) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== ii && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = ii, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(ii) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== ii && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = ii, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(ii) {
        this._forceRGBA !== ii && (this._forceRGBA = ii, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(ii) {
        this._forceR8 !== ii && (this._forceR8 = ii, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(ii) {
        this._forceRG8 !== ii && (this._forceRG8 = ii, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(ii) {
        this._bypassTranscoders !== ii && (this._bypassTranscoders = ii, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const ii = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (ii.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (ii.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (ii.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (ii.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (ii.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (ii.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [Gi.BC1_RGB, Gi.BC3_RGBA],
            yes: {
              transcodeFormat: Gi.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = ii, ii
      }
    };
    class Xi {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ii, ui, Ui, ei) {
        if (Array.isArray(ii)) return;
        ui._invertVScale = !ui.invertY;
        const Wi = ui.FX(),
          mi = new Ri(ii, 6),
          li = Zi(mi.glInternalFormat);
        null !== li ? (ui.format = li, ui._useSRGBBuffer = Wi._getUseSRGBBuffer(!0, !ui.generateMipMaps), ui._gammaSpace = !0) : ui.format = mi.glInternalFormat;
        const Gi = mi.numberOfMipmapLevels > 1 && ui.generateMipMaps;
        Wi._unpackFlipY(!0), mi.uploadLevels(ui, ui.generateMipMaps), ui.width = mi.pixelWidth, ui.height = mi.pixelHeight, Wi._setCubeMapTextureParams(ui, Gi, mi.numberOfMipmapLevels - 1), ui.isReady = !0, ui.onLoadedObservable.notifyObservers(ui), ui.onLoadedObservable.clear(), ei && ei()
      }
      loadData(ii, ui, Ui, Wi) {
        if (Ri.IsValid(ii)) {
          ui._invertVScale = !ui.invertY;
          const ei = new Ri(ii, 1),
            Wi = Zi(ei.glInternalFormat);
          null !== Wi ? (ui.format = Wi, ui._useSRGBBuffer = ui.FX()._getUseSRGBBuffer(!0, !ui.generateMipMaps), ui._gammaSpace = !0) : ui.format = ei.glInternalFormat, Ui(ei.pixelWidth, ei.pixelHeight, ui.generateMipMaps, !0, (() => {
            ei.uploadLevels(ui, ui.generateMipMaps)
          }), ei.isInvalid)
        } else if (Di.IsValid(ii)) {
          new Di(ui.FX())._uploadAsync(ii, ui, Wi).then((() => {
            Ui(ui.width, ui.height, ui.generateMipMaps, !0, (() => {}), !1)
          }), (ii => {
            ei.d.Warn(`Failed to load KTX2 texture data: ${ii.message}`), Ui(0, 0, !1, !1, (() => {}), !0)
          }))
        } else ei.d.Error("texture missing KTX identifier"), Ui(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);