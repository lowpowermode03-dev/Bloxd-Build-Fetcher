export const id = 380;
export const ids = [380];
export const modules = {
  55841: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      _KTXTextureLoader: () => Rm
    });
    var dm = Um(44114);
    class xm {
      constructor(mm, Hm) {
        if (this.data = mm, this.isInvalid = !1, !xm.IsValid(mm)) return this.isInvalid = !0, void dm.c.Error("texture missing KTX identifier");
        const Um = Uint32Array.BYTES_PER_ELEMENT,
          Am = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Um),
          Dm = 67305985 === Am.getUint32(0, !0);
        return this.glType = Am.getUint32(1 * Um, Dm), this.glTypeSize = Am.getUint32(2 * Um, Dm), this.glFormat = Am.getUint32(3 * Um, Dm), this.glInternalFormat = Am.getUint32(4 * Um, Dm), this.glBaseInternalFormat = Am.getUint32(5 * Um, Dm), this.pixelWidth = Am.getUint32(6 * Um, Dm), this.pixelHeight = Am.getUint32(7 * Um, Dm), this.pixelDepth = Am.getUint32(8 * Um, Dm), this.numberOfArrayElements = Am.getUint32(9 * Um, Dm), this.numberOfFaces = Am.getUint32(10 * Um, Dm), this.numberOfMipmapLevels = Am.getUint32(11 * Um, Dm), this.bytesOfKeyValueData = Am.getUint32(12 * Um, Dm), 0 !== this.glType ? (dm.c.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (dm.c.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (dm.c.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== Hm ? (dm.c.Error("number of faces expected" + Hm + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = xm.COMPRESSED_2D))
      }
      uploadLevels(mm, Hm) {
        switch (this.loadType) {
          case xm.COMPRESSED_2D:
            this._upload2DCompressedLevels(mm, Hm);
          case xm.TEX_2D:
          case xm.COMPRESSED_3D:
          case xm.TEX_3D:
        }
      }
      _upload2DCompressedLevels(mm, Hm) {
        let Um = xm.HEADER_LEN + this.bytesOfKeyValueData,
          dm = this.pixelWidth,
          Am = this.pixelHeight;
        const Dm = Hm ? this.numberOfMipmapLevels : 1;
        for (let xm = 0; xm < Dm; xm++) {
          const Hm = new Int32Array(this.data.buffer, this.data.byteOffset + Um, 1)[0];
          Um += 4;
          for (let Dm = 0; Dm < this.numberOfFaces; Dm++) {
            const Bm = new Uint8Array(this.data.buffer, this.data.byteOffset + Um, Hm);
            mm.JR()._uploadCompressedDataToTextureDirectly(mm, mm.format, dm, Am, Bm, Dm, xm), Um += Hm, Um += 3 - (Hm + 3) % 4
          }
          dm = Math.max(1, .5 * dm), Am = Math.max(1, .5 * Am)
        }
      }
      static IsValid(mm) {
        if (mm.byteLength >= 12) {
          const Hm = new Uint8Array(mm.buffer, mm.byteOffset, 12);
          if (171 === Hm[0] && 75 === Hm[1] && 84 === Hm[2] && 88 === Hm[3] && 32 === Hm[4] && 49 === Hm[5] && 49 === Hm[6] && 187 === Hm[7] && 13 === Hm[8] && 10 === Hm[9] && 26 === Hm[10] && 10 === Hm[11]) return !0
        }
        return !1
      }
    }
    xm.HEADER_LEN = 64, xm.COMPRESSED_2D = 0, xm.COMPRESSED_3D = 1, xm.TEX_2D = 2, xm.TEX_3D = 3;
    class Am {
      constructor(mm) {
        this._pendingActions = new Array, this._workerInfos = mm.map((mm => ({
          workerPromise: Promise.resolve(mm),
          idle: !0
        })))
      }
      dispose() {
        for (const mm of this._workerInfos) mm.workerPromise.then((mm => {
          mm.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(mm) {
        this._executeOnIdleWorker(mm) || this._pendingActions.push(mm)
      }
      _executeOnIdleWorker(mm) {
        for (const Hm of this._workerInfos)
          if (Hm.idle) return this._execute(Hm, mm), !0;
        return !1
      }
      _execute(mm, Hm) {
        mm.idle = !1, mm.workerPromise.then((Um => {
          Hm(Um, (() => {
            const Hm = this._pendingActions.shift();
            Hm ? this._execute(mm, Hm) : mm.idle = !0
          }))
        }))
      }
    }
    class Dm extends Am {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Dm.DefaultOptions;
        super([]), this._maxWorkers = mm, this._createWorkerAsync = Hm, this._options = Um
      }
      push(mm) {
        if (!this._executeOnIdleWorker(mm))
          if (this._workerInfos.length < this._maxWorkers) {
            const Hm = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Hm), this._execute(Hm, mm)
          } else this._pendingActions.push(mm)
      }
      _execute(mm, Hm) {
        mm.timeoutId && (clearTimeout(mm.timeoutId), delete mm.timeoutId), super._execute(mm, ((Um, dm) => {
          Hm(Um, (() => {
            dm(), mm.idle && (mm.timeoutId = setTimeout((() => {
              mm.workerPromise.then((mm => {
                mm.terminate()
              }));
              const Hm = this._workerInfos.indexOf(mm); - 1 !== Hm && this._workerInfos.splice(Hm, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    Dm.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var Bm, Pm, Lm, Fm = Um(44330);

    function hm(mm, Hm) {
      const Um = Hm?.jsDecoderModule || KTX2DECODER;
      mm && (mm.wasmBaseUrl && (Um.Transcoder.WasmBaseUrl = mm.wasmBaseUrl), mm.wasmUASTCToASTC && (Um.LiteTranscoder_UASTC_ASTC.WasmModuleURL = mm.wasmUASTCToASTC), mm.wasmUASTCToBC7 && (Um.LiteTranscoder_UASTC_BC7.WasmModuleURL = mm.wasmUASTCToBC7), mm.wasmUASTCToRGBA_UNORM && (Um.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = mm.wasmUASTCToRGBA_UNORM), mm.wasmUASTCToRGBA_SRGB && (Um.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = mm.wasmUASTCToRGBA_SRGB), mm.wasmUASTCToR8_UNORM && (Um.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = mm.wasmUASTCToR8_UNORM), mm.wasmUASTCToRG8_UNORM && (Um.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = mm.wasmUASTCToRG8_UNORM), mm.jsMSCTranscoder && (Um.MSCTranscoder.JSModuleURL = mm.jsMSCTranscoder), mm.wasmMSCTranscoder && (Um.MSCTranscoder.WasmModuleURL = mm.wasmMSCTranscoder), mm.wasmZSTDDecoder && (Um.ZSTDDecoder.WasmModuleURL = mm.wasmZSTDDecoder)), Hm && (Hm.wasmUASTCToASTC && (Um.LiteTranscoder_UASTC_ASTC.WasmBinary = Hm.wasmUASTCToASTC), Hm.wasmUASTCToBC7 && (Um.LiteTranscoder_UASTC_BC7.WasmBinary = Hm.wasmUASTCToBC7), Hm.wasmUASTCToRGBA_UNORM && (Um.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = Hm.wasmUASTCToRGBA_UNORM), Hm.wasmUASTCToRGBA_SRGB && (Um.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = Hm.wasmUASTCToRGBA_SRGB), Hm.wasmUASTCToR8_UNORM && (Um.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = Hm.wasmUASTCToR8_UNORM), Hm.wasmUASTCToRG8_UNORM && (Um.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = Hm.wasmUASTCToRG8_UNORM), Hm.jsMSCTranscoder && (Um.MSCTranscoder.JSModule = Hm.jsMSCTranscoder), Hm.wasmMSCTranscoder && (Um.MSCTranscoder.WasmBinary = Hm.wasmMSCTranscoder), Hm.wasmZSTDDecoder && (Um.ZSTDDecoder.WasmBinary = Hm.wasmZSTDDecoder))
    }

    function bm(mm) {
      let Hm;
      "undefined" === typeof mm && "undefined" !== typeof KTX2DECODER && (mm = KTX2DECODER), onmessage = Um => {
        if (Um.data) switch (Um.data.action) {
          case "init": {
            const dm = Um.data.urls;
            dm && (dm.jsDecoderModule && "undefined" === typeof mm && (importScripts(dm.jsDecoderModule), mm = KTX2DECODER), hm(dm)), Um.data.wasmBinaries && hm(void 0, {
              ...Um.data.wasmBinaries,
              jsDecoderModule: mm
            }), Hm = new mm.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            mm.KTX2Decoder.DefaultDecoderOptions = Um.data.options;
            break;
          case "decode":
            Hm.decode(Um.data.data, Um.data.caps, Um.data.options).then((mm => {
              const Hm = [];
              for (let Um = 0; Um < mm.mipmaps.length; ++Um) {
                const dm = mm.mipmaps[Um];
                dm && dm.data && Hm.push(dm.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: mm
              }, Hm)
            })).catch((mm => {
              postMessage({
                action: "decoded",
                success: !1,
                BB: mm
              })
            }))
        }
      }
    }! function(mm) {
      mm[mm.ETC1S = 0] = "ETC1S", mm[mm.UASTC4x4 = 1] = "UASTC4x4", mm[mm.RGBA32 = 2] = "RGBA32"
    }(Bm || (Bm = {})),
    function(mm) {
      mm[mm.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", mm[mm.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", mm[mm.BC7_RGBA = 1] = "BC7_RGBA", mm[mm.BC3_RGBA = 2] = "BC3_RGBA", mm[mm.BC1_RGB = 3] = "BC1_RGB", mm[mm.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", mm[mm.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", mm[mm.ETC2_RGBA = 6] = "ETC2_RGBA", mm[mm.ETC1_RGB = 7] = "ETC1_RGB", mm[mm.RGBA32 = 8] = "RGBA32", mm[mm.R8 = 9] = "R8", mm[mm.RG8 = 10] = "RG8"
    }(Pm || (Pm = {})),
    function(mm) {
      mm[mm.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", mm[mm.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", mm[mm.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", mm[mm.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", mm[mm.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", mm[mm.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", mm[mm.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", mm[mm.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", mm[mm.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", mm[mm.RGBA8Format = 32856] = "RGBA8Format", mm[mm.R8Format = 33321] = "R8Format", mm[mm.RG8Format = 33323] = "RG8Format"
    }(Lm || (Lm = {}));
    class am {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(mm) {
        if (am._WorkerPoolPromise || am._DecoderModulePromise) return;
        const Hm = {
          wasmBaseUrl: Fm.g.ScriptBaseUrl,
          jsDecoderModule: Fm.g.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: Fm.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: Fm.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: Fm.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: Fm.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: Fm.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: Fm.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: Fm.g.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: Fm.g.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: Fm.g.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        mm && "function" === typeof Worker && "undefined" !== typeof URL ? am._WorkerPoolPromise = new Promise((Um => {
          const dm = `${hm}(${bm})()`,
            xm = URL.createObjectURL(new Blob([dm], {
              type: "application/javascript"
            }));
          Um(new Dm(mm, (async () => await async function(mm, Hm, Um) {
            return await new Promise(((dm, xm) => {
              const Am = Hm => {
                  mm.removeEventListener("error", Am), mm.removeEventListener("message", Dm), xm(Hm)
                },
                Dm = Hm => {
                  "init" === Hm.data.action && (mm.removeEventListener("error", Am), mm.removeEventListener("message", Dm), dm(mm))
                };
              mm.addEventListener("error", Am), mm.addEventListener("message", Dm), mm.postMessage({
                action: "init",
                urls: Um,
                wasmBinaries: Hm
              })
            }))
          }(new Worker(xm), void 0, Hm))))
        })) : "undefined" === typeof am._KTX2DecoderModule ? am._DecoderModulePromise = Fm.g.LoadBabylonScriptAsync(Hm.jsDecoderModule).then((() => (am._KTX2DecoderModule = KTX2DECODER, am._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, am._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, hm(Hm, am._KTX2DecoderModule), new am._KTX2DecoderModule.KTX2Decoder))) : (am._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, am._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, am._DecoderModulePromise = Promise.resolve(new am._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : am.DefaultNumWorkers;
        this._engine = mm;
        const Um = "object" === typeof Hm && Hm.workerPool || am.WorkerPool;
        if (Um) am._WorkerPoolPromise = Promise.resolve(Um);
        else {
          "object" === typeof Hm ? am._KTX2DecoderModule = Hm?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (am._KTX2DecoderModule = KTX2DECODER);
          const mm = "number" === typeof Hm ? Hm : Hm.numWorkers ?? am.DefaultNumWorkers;
          am._Initialize(mm)
        }
      }
      async _uploadAsync(mm, Hm, Um) {
        const dm = await this._decodeAsync(mm, Um);
        this._createTexture(dm, Hm, Um)
      }
      async _decodeAsync(mm, Hm) {
        const Um = this._engine.getCaps(),
          dm = {
            astc: !!Um.astc,
            bptc: !!Um.bptc,
            s3tc: !!Um.s3tc,
            pvrtc: !!Um.pvrtc,
            etc2: !!Um.etc2,
            etc1: !!Um.etc1
          };
        if (am._WorkerPoolPromise) {
          const Um = await am._WorkerPoolPromise;
          return await new Promise(((xm, Am) => {
            Um.push(((Um, Dm) => {
              const Bm = mm => {
                  Um.removeEventListener("error", Bm), Um.removeEventListener("message", Pm), Am(mm), Dm()
                },
                Pm = mm => {
                  "decoded" === mm.data.action && (Um.removeEventListener("error", Bm), Um.removeEventListener("message", Pm), mm.data.success ? xm(mm.data.decodedData) : Am({
                    message: mm.data.BB
                  }), Dm())
                };
              Um.addEventListener("error", Bm), Um.addEventListener("message", Pm), Um.postMessage({
                action: "setDefaultDecoderOptions",
                options: am.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const Lm = new Uint8Array(mm.byteLength);
              Lm.set(new Uint8Array(mm.buffer, mm.byteOffset, mm.byteLength)), Um.postMessage({
                action: "decode",
                data: Lm,
                caps: dm,
                options: Hm
              }, [Lm.buffer])
            }))
          }))
        }
        if (am._DecoderModulePromise) {
          const dm = await am._DecoderModulePromise;
          return am.DefaultDecoderOptions.isDirty && (am._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = am.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((xm, Am) => {
            dm.decode(mm, Um, Hm).then((mm => {
              xm(mm)
            })).catch((mm => {
              Am({
                message: mm
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(mm, Hm, Um) {
        if ((mm.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, Hm), Um && (Um.transcodedFormat = mm.transcodedFormat, Um.isInGammaSpace = mm.isInGammaSpace, Um.hasAlpha = mm.hasAlpha, Um.transcoderName = mm.transcoderName);
        let dm = !0;
        switch (mm.transcodedFormat) {
          case 32856:
            Hm.type = 0, Hm.format = 5;
            break;
          case 33321:
            Hm.type = 0, Hm.format = 6;
            break;
          case 33323:
            Hm.type = 0, Hm.format = 7;
            break;
          default:
            Hm.format = mm.transcodedFormat, dm = !1
        }
        if (Hm._gammaSpace = mm.isInGammaSpace, Hm.generateMipMaps = mm.mipmaps.length > 1, Hm.width = mm.mipmaps[0].width, Hm.height = mm.mipmaps[0].height, mm.errors) throw new Error("KTX2 container - could not transcode the data. " + mm.errors);
        for (let xm = 0; xm < mm.mipmaps.length; ++xm) {
          const Um = mm.mipmaps[xm];
          if (!Um || !Um.data) throw new Error("KTX2 container - could not transcode one of the image");
          dm ? (Hm.width = Um.width, Hm.height = Um.height, this._engine._uploadDataToTextureDirectly(Hm, Um.data, 0, xm, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(Hm, mm.transcodedFormat, Um.width, Um.height, Um.data, 0, xm)
        }
        Hm._extension = ".ktx2", Hm.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(mm) {
        if (mm.byteLength >= 12) {
          const Hm = new Uint8Array(mm.buffer, mm.byteOffset, 12);
          if (171 === Hm[0] && 75 === Hm[1] && 84 === Hm[2] && 88 === Hm[3] && 32 === Hm[4] && 50 === Hm[5] && 48 === Hm[6] && 187 === Hm[7] && 13 === Hm[8] && 10 === Hm[9] && 26 === Hm[10] && 10 === Hm[11]) return !0
        }
        return !1
      }
    }

    function km(mm) {
      switch (mm) {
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
    am.URLConfig = {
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
    }, am.DefaultNumWorkers = am.GetDefaultNumWorkers(), am.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(mm) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== mm && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = mm, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(mm) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== mm && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = mm, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(mm) {
        this._forceRGBA !== mm && (this._forceRGBA = mm, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(mm) {
        this._forceR8 !== mm && (this._forceR8 = mm, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(mm) {
        this._forceRG8 !== mm && (this._forceRG8 = mm, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(mm) {
        this._bypassTranscoders !== mm && (this._bypassTranscoders = mm, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const mm = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (mm.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (mm.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (mm.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (mm.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (mm.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (mm.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [Pm.BC1_RGB, Pm.BC3_RGBA],
            yes: {
              transcodeFormat: Pm.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = mm, mm
      }
    };
    class Rm {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(mm, Hm, Um, dm) {
        if (Array.isArray(mm)) return;
        Hm._invertVScale = !Hm.invertY;
        const Am = Hm.JR(),
          Dm = new xm(mm, 6),
          Bm = km(Dm.glInternalFormat);
        null !== Bm ? (Hm.format = Bm, Hm._useSRGBBuffer = Am._getUseSRGBBuffer(!0, !Hm.generateMipMaps), Hm._gammaSpace = !0) : Hm.format = Dm.glInternalFormat;
        const Pm = Dm.numberOfMipmapLevels > 1 && Hm.generateMipMaps;
        Am._unpackFlipY(!0), Dm.uploadLevels(Hm, Hm.generateMipMaps), Hm.width = Dm.pixelWidth, Hm.height = Dm.pixelHeight, Am._setCubeMapTextureParams(Hm, Pm, Dm.numberOfMipmapLevels - 1), Hm.isReady = !0, Hm.onLoadedObservable.notifyObservers(Hm), Hm.onLoadedObservable.clear(), dm && dm()
      }
      loadData(mm, Hm, Um, Am) {
        if (xm.IsValid(mm)) {
          Hm._invertVScale = !Hm.invertY;
          const dm = new xm(mm, 1),
            Am = km(dm.glInternalFormat);
          null !== Am ? (Hm.format = Am, Hm._useSRGBBuffer = Hm.JR()._getUseSRGBBuffer(!0, !Hm.generateMipMaps), Hm._gammaSpace = !0) : Hm.format = dm.glInternalFormat, Um(dm.pixelWidth, dm.pixelHeight, Hm.generateMipMaps, !0, (() => {
            dm.uploadLevels(Hm, Hm.generateMipMaps)
          }), dm.isInvalid)
        } else if (am.IsValid(mm)) {
          new am(Hm.JR())._uploadAsync(mm, Hm, Am).then((() => {
            Um(Hm.width, Hm.height, Hm.generateMipMaps, !0, (() => {}), !1)
          }), (mm => {
            dm.c.Warn(`Failed to load KTX2 texture data: ${mm.message}`), Um(0, 0, !1, !1, (() => {}), !0)
          }))
        } else dm.c.Error("texture missing KTX identifier"), Um(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);