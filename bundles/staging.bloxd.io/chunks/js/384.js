export const id = 384;
export const ids = [384];
export const modules = {
  56240: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      _KTXTextureLoader: () => VU
    });
    var EU = aU(44317);
    class cU {
      constructor(UU, pU) {
        if (this.data = UU, this.isInvalid = !1, !cU.IsValid(UU)) return this.isInvalid = !0, void EU.b.Error("texture missing KTX identifier");
        const aU = Uint32Array.BYTES_PER_ELEMENT,
          XU = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * aU),
          dU = 67305985 === XU.getUint32(0, !0);
        return this.glType = XU.getUint32(1 * aU, dU), this.glTypeSize = XU.getUint32(2 * aU, dU), this.glFormat = XU.getUint32(3 * aU, dU), this.glInternalFormat = XU.getUint32(4 * aU, dU), this.glBaseInternalFormat = XU.getUint32(5 * aU, dU), this.pixelWidth = XU.getUint32(6 * aU, dU), this.pixelHeight = XU.getUint32(7 * aU, dU), this.pixelDepth = XU.getUint32(8 * aU, dU), this.numberOfArrayElements = XU.getUint32(9 * aU, dU), this.numberOfFaces = XU.getUint32(10 * aU, dU), this.numberOfMipmapLevels = XU.getUint32(11 * aU, dU), this.bytesOfKeyValueData = XU.getUint32(12 * aU, dU), 0 !== this.glType ? (EU.b.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (EU.b.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (EU.b.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== pU ? (EU.b.Error("number of faces expected" + pU + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = cU.COMPRESSED_2D))
      }
      uploadLevels(UU, pU) {
        switch (this.loadType) {
          case cU.COMPRESSED_2D:
            this._upload2DCompressedLevels(UU, pU);
          case cU.TEX_2D:
          case cU.COMPRESSED_3D:
          case cU.TEX_3D:
        }
      }
      _upload2DCompressedLevels(UU, pU) {
        let aU = cU.HEADER_LEN + this.bytesOfKeyValueData,
          EU = this.pixelWidth,
          XU = this.pixelHeight;
        const dU = pU ? this.numberOfMipmapLevels : 1;
        for (let cU = 0; cU < dU; cU++) {
          const pU = new Int32Array(this.data.buffer, this.data.byteOffset + aU, 1)[0];
          aU += 4;
          for (let dU = 0; dU < this.numberOfFaces; dU++) {
            const HU = new Uint8Array(this.data.buffer, this.data.byteOffset + aU, pU);
            UU.KV()._uploadCompressedDataToTextureDirectly(UU, UU.format, EU, XU, HU, dU, cU), aU += pU, aU += 3 - (pU + 3) % 4
          }
          EU = Math.max(1, .5 * EU), XU = Math.max(1, .5 * XU)
        }
      }
      static IsValid(UU) {
        if (UU.byteLength >= 12) {
          const pU = new Uint8Array(UU.buffer, UU.byteOffset, 12);
          if (171 === pU[0] && 75 === pU[1] && 84 === pU[2] && 88 === pU[3] && 32 === pU[4] && 49 === pU[5] && 49 === pU[6] && 187 === pU[7] && 13 === pU[8] && 10 === pU[9] && 26 === pU[10] && 10 === pU[11]) return !0
        }
        return !1
      }
    }
    cU.HEADER_LEN = 64, cU.COMPRESSED_2D = 0, cU.COMPRESSED_3D = 1, cU.TEX_2D = 2, cU.TEX_3D = 3;
    class XU {
      constructor(UU) {
        this._pendingActions = new Array, this._workerInfos = UU.map((UU => ({
          workerPromise: Promise.resolve(UU),
          idle: !0
        })))
      }
      dispose() {
        for (const UU of this._workerInfos) UU.workerPromise.then((UU => {
          UU.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(UU) {
        this._executeOnIdleWorker(UU) || this._pendingActions.push(UU)
      }
      _executeOnIdleWorker(UU) {
        for (const pU of this._workerInfos)
          if (pU.idle) return this._execute(pU, UU), !0;
        return !1
      }
      _execute(UU, pU) {
        UU.idle = !1, UU.workerPromise.then((aU => {
          pU(aU, (() => {
            const pU = this._pendingActions.shift();
            pU ? this._execute(UU, pU) : UU.idle = !0
          }))
        }))
      }
    }
    class dU extends XU {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dU.DefaultOptions;
        super([]), this._maxWorkers = UU, this._createWorkerAsync = pU, this._options = aU
      }
      push(UU) {
        if (!this._executeOnIdleWorker(UU))
          if (this._workerInfos.length < this._maxWorkers) {
            const pU = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(pU), this._execute(pU, UU)
          } else this._pendingActions.push(UU)
      }
      _execute(UU, pU) {
        UU.timeoutId && (clearTimeout(UU.timeoutId), delete UU.timeoutId), super._execute(UU, ((aU, EU) => {
          pU(aU, (() => {
            EU(), UU.idle && (UU.timeoutId = setTimeout((() => {
              UU.workerPromise.then((UU => {
                UU.terminate()
              }));
              const pU = this._workerInfos.indexOf(UU); - 1 !== pU && this._workerInfos.splice(pU, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    dU.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var HU, sU, hU, DU = aU(44573);

    function vU(UU, pU) {
      const aU = pU?.jsDecoderModule || KTX2DECODER;
      UU && (UU.wasmBaseUrl && (aU.Transcoder.WasmBaseUrl = UU.wasmBaseUrl), UU.wasmUASTCToASTC && (aU.LiteTranscoder_UASTC_ASTC.WasmModuleURL = UU.wasmUASTCToASTC), UU.wasmUASTCToBC7 && (aU.LiteTranscoder_UASTC_BC7.WasmModuleURL = UU.wasmUASTCToBC7), UU.wasmUASTCToRGBA_UNORM && (aU.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = UU.wasmUASTCToRGBA_UNORM), UU.wasmUASTCToRGBA_SRGB && (aU.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = UU.wasmUASTCToRGBA_SRGB), UU.wasmUASTCToR8_UNORM && (aU.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = UU.wasmUASTCToR8_UNORM), UU.wasmUASTCToRG8_UNORM && (aU.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = UU.wasmUASTCToRG8_UNORM), UU.jsMSCTranscoder && (aU.MSCTranscoder.JSModuleURL = UU.jsMSCTranscoder), UU.wasmMSCTranscoder && (aU.MSCTranscoder.WasmModuleURL = UU.wasmMSCTranscoder), UU.wasmZSTDDecoder && (aU.ZSTDDecoder.WasmModuleURL = UU.wasmZSTDDecoder)), pU && (pU.wasmUASTCToASTC && (aU.LiteTranscoder_UASTC_ASTC.WasmBinary = pU.wasmUASTCToASTC), pU.wasmUASTCToBC7 && (aU.LiteTranscoder_UASTC_BC7.WasmBinary = pU.wasmUASTCToBC7), pU.wasmUASTCToRGBA_UNORM && (aU.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = pU.wasmUASTCToRGBA_UNORM), pU.wasmUASTCToRGBA_SRGB && (aU.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = pU.wasmUASTCToRGBA_SRGB), pU.wasmUASTCToR8_UNORM && (aU.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = pU.wasmUASTCToR8_UNORM), pU.wasmUASTCToRG8_UNORM && (aU.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = pU.wasmUASTCToRG8_UNORM), pU.jsMSCTranscoder && (aU.MSCTranscoder.JSModule = pU.jsMSCTranscoder), pU.wasmMSCTranscoder && (aU.MSCTranscoder.WasmBinary = pU.wasmMSCTranscoder), pU.wasmZSTDDecoder && (aU.ZSTDDecoder.WasmBinary = pU.wasmZSTDDecoder))
    }

    function AU(UU) {
      let pU;
      "undefined" === typeof UU && "undefined" !== typeof KTX2DECODER && (UU = KTX2DECODER), onmessage = aU => {
        if (aU.data) switch (aU.data.action) {
          case "init": {
            const EU = aU.data.urls;
            EU && (EU.jsDecoderModule && "undefined" === typeof UU && (importScripts(EU.jsDecoderModule), UU = KTX2DECODER), vU(EU)), aU.data.wasmBinaries && vU(void 0, {
              ...aU.data.wasmBinaries,
              jsDecoderModule: UU
            }), pU = new UU.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            UU.KTX2Decoder.DefaultDecoderOptions = aU.data.options;
            break;
          case "decode":
            pU.decode(aU.data.data, aU.data.caps, aU.data.options).then((UU => {
              const pU = [];
              for (let aU = 0; aU < UU.mipmaps.length; ++aU) {
                const EU = UU.mipmaps[aU];
                EU && EU.data && pU.push(EU.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: UU
              }, pU)
            })).catch((UU => {
              postMessage({
                action: "decoded",
                success: !1,
                KH: UU
              })
            }))
        }
      }
    }
    async function nU(UU, pU, aU) {
        return await new Promise(((EU, cU) => {
          const XU = pU => {
              UU.removeEventListener("error", XU), UU.removeEventListener("message", dU), cU(pU)
            },
            dU = pU => {
              "init" === pU.data.action && (UU.removeEventListener("error", XU), UU.removeEventListener("message", dU), EU(UU))
            };
          UU.addEventListener("error", XU), UU.addEventListener("message", dU), UU.postMessage({
            action: "init",
            urls: aU,
            wasmBinaries: pU
          })
        }))
      }! function(UU) {
        UU[UU.ETC1S = 0] = "ETC1S", UU[UU.UASTC4x4 = 1] = "UASTC4x4", UU[UU.RGBA32 = 2] = "RGBA32"
      }(HU || (HU = {})),
      function(UU) {
        UU[UU.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", UU[UU.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", UU[UU.BC7_RGBA = 1] = "BC7_RGBA", UU[UU.BC3_RGBA = 2] = "BC3_RGBA", UU[UU.BC1_RGB = 3] = "BC1_RGB", UU[UU.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", UU[UU.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", UU[UU.ETC2_RGBA = 6] = "ETC2_RGBA", UU[UU.ETC1_RGB = 7] = "ETC1_RGB", UU[UU.RGBA32 = 8] = "RGBA32", UU[UU.R8 = 9] = "R8", UU[UU.RG8 = 10] = "RG8"
      }(sU || (sU = {})),
      function(UU) {
        UU[UU.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", UU[UU.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", UU[UU.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", UU[UU.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", UU[UU.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", UU[UU.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", UU[UU.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", UU[UU.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", UU[UU.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", UU[UU.RGBA8Format = 32856] = "RGBA8Format", UU[UU.R8Format = 33321] = "R8Format", UU[UU.RG8Format = 33323] = "RG8Format"
      }(hU || (hU = {}));
    class MU {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(UU) {
        if (MU._WorkerPoolPromise || MU._DecoderModulePromise) return;
        const pU = {
          wasmBaseUrl: DU.g.ScriptBaseUrl,
          jsDecoderModule: DU.g.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: DU.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: DU.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: DU.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: DU.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: DU.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: DU.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: DU.g.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: DU.g.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: DU.g.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        UU && "function" === typeof Worker && "undefined" !== typeof URL ? MU._WorkerPoolPromise = new Promise((aU => {
          const EU = `${vU}(${AU})()`,
            cU = URL.createObjectURL(new Blob([EU], {
              type: "application/javascript"
            }));
          aU(new dU(UU, (async () => await nU(new Worker(cU), void 0, pU))))
        })) : "undefined" === typeof MU._KTX2DecoderModule ? MU._DecoderModulePromise = DU.g.LoadBabylonScriptAsync(pU.jsDecoderModule).then((() => (MU._KTX2DecoderModule = KTX2DECODER, MU._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, MU._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, vU(pU, MU._KTX2DecoderModule), new MU._KTX2DecoderModule.KTX2Decoder))) : (MU._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, MU._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, MU._DecoderModulePromise = Promise.resolve(new MU._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MU.DefaultNumWorkers;
        this._engine = UU;
        const aU = "object" === typeof pU && pU.workerPool || MU.WorkerPool;
        if (aU) MU._WorkerPoolPromise = Promise.resolve(aU);
        else {
          "object" === typeof pU ? MU._KTX2DecoderModule = pU?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (MU._KTX2DecoderModule = KTX2DECODER);
          const UU = "number" === typeof pU ? pU : pU.numWorkers ?? MU.DefaultNumWorkers;
          MU._Initialize(UU)
        }
      }
      async _uploadAsync(UU, pU, aU) {
        const EU = await this._decodeAsync(UU, aU);
        this._createTexture(EU, pU, aU)
      }
      async _decodeAsync(UU, pU) {
        const aU = this._engine.getCaps(),
          EU = {
            astc: !!aU.astc,
            bptc: !!aU.bptc,
            s3tc: !!aU.s3tc,
            pvrtc: !!aU.pvrtc,
            etc2: !!aU.etc2,
            etc1: !!aU.etc1
          };
        if (MU._WorkerPoolPromise) {
          const aU = await MU._WorkerPoolPromise;
          return await new Promise(((cU, XU) => {
            aU.push(((aU, dU) => {
              const HU = UU => {
                  aU.removeEventListener("error", HU), aU.removeEventListener("message", sU), XU(UU), dU()
                },
                sU = UU => {
                  "decoded" === UU.data.action && (aU.removeEventListener("error", HU), aU.removeEventListener("message", sU), UU.data.success ? cU(UU.data.decodedData) : XU({
                    message: UU.data.KH
                  }), dU())
                };
              aU.addEventListener("error", HU), aU.addEventListener("message", sU), aU.postMessage({
                action: "setDefaultDecoderOptions",
                options: MU.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const hU = new Uint8Array(UU.byteLength);
              hU.set(new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength)), aU.postMessage({
                action: "decode",
                data: hU,
                caps: EU,
                options: pU
              }, [hU.buffer])
            }))
          }))
        }
        if (MU._DecoderModulePromise) {
          const EU = await MU._DecoderModulePromise;
          return MU.DefaultDecoderOptions.isDirty && (MU._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = MU.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((cU, XU) => {
            EU.decode(UU, aU, pU).then((UU => {
              cU(UU)
            })).catch((UU => {
              XU({
                message: UU
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(UU, pU, aU) {
        if ((UU.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, pU), aU && (aU.transcodedFormat = UU.transcodedFormat, aU.isInGammaSpace = UU.isInGammaSpace, aU.hasAlpha = UU.hasAlpha, aU.transcoderName = UU.transcoderName);
        let EU = !0;
        switch (UU.transcodedFormat) {
          case 32856:
            pU.type = 0, pU.format = 5;
            break;
          case 33321:
            pU.type = 0, pU.format = 6;
            break;
          case 33323:
            pU.type = 0, pU.format = 7;
            break;
          default:
            pU.format = UU.transcodedFormat, EU = !1
        }
        if (pU._gammaSpace = UU.isInGammaSpace, pU.generateMipMaps = UU.mipmaps.length > 1, pU.width = UU.mipmaps[0].width, pU.height = UU.mipmaps[0].height, UU.errors) throw new Error("KTX2 container - could not transcode the data. " + UU.errors);
        for (let cU = 0; cU < UU.mipmaps.length; ++cU) {
          const aU = UU.mipmaps[cU];
          if (!aU || !aU.data) throw new Error("KTX2 container - could not transcode one of the image");
          EU ? (pU.width = aU.width, pU.height = aU.height, this._engine._uploadDataToTextureDirectly(pU, aU.data, 0, cU, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(pU, UU.transcodedFormat, aU.width, aU.height, aU.data, 0, cU)
        }
        pU._extension = ".ktx2", pU.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(UU) {
        if (UU.byteLength >= 12) {
          const pU = new Uint8Array(UU.buffer, UU.byteOffset, 12);
          if (171 === pU[0] && 75 === pU[1] && 84 === pU[2] && 88 === pU[3] && 32 === pU[4] && 50 === pU[5] && 48 === pU[6] && 187 === pU[7] && 13 === pU[8] && 10 === pU[9] && 26 === pU[10] && 10 === pU[11]) return !0
        }
        return !1
      }
    }

    function KU(UU) {
      switch (UU) {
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
    MU.URLConfig = {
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
    }, MU.DefaultNumWorkers = MU.GetDefaultNumWorkers(), MU.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(UU) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== UU && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = UU, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(UU) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== UU && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = UU, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(UU) {
        this._forceRGBA !== UU && (this._forceRGBA = UU, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(UU) {
        this._forceR8 !== UU && (this._forceR8 = UU, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(UU) {
        this._forceRG8 !== UU && (this._forceRG8 = UU, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(UU) {
        this._bypassTranscoders !== UU && (this._bypassTranscoders = UU, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const UU = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (UU.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (UU.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (UU.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (UU.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (UU.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (UU.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [sU.BC1_RGB, sU.BC3_RGBA],
            yes: {
              transcodeFormat: sU.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = UU, UU
      }
    };
    class VU {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(UU, pU, aU, EU) {
        if (Array.isArray(UU)) return;
        pU._invertVScale = !pU.invertY;
        const XU = pU.KV(),
          dU = new cU(UU, 6),
          HU = KU(dU.glInternalFormat);
        null !== HU ? (pU.format = HU, pU._useSRGBBuffer = XU._getUseSRGBBuffer(!0, !pU.generateMipMaps), pU._gammaSpace = !0) : pU.format = dU.glInternalFormat;
        const sU = dU.numberOfMipmapLevels > 1 && pU.generateMipMaps;
        XU._unpackFlipY(!0), dU.uploadLevels(pU, pU.generateMipMaps), pU.width = dU.pixelWidth, pU.height = dU.pixelHeight, XU._setCubeMapTextureParams(pU, sU, dU.numberOfMipmapLevels - 1), pU.isReady = !0, pU.onLoadedObservable.notifyObservers(pU), pU.onLoadedObservable.clear(), EU && EU()
      }
      loadData(UU, pU, aU, XU) {
        if (cU.IsValid(UU)) {
          pU._invertVScale = !pU.invertY;
          const EU = new cU(UU, 1),
            XU = KU(EU.glInternalFormat);
          null !== XU ? (pU.format = XU, pU._useSRGBBuffer = pU.KV()._getUseSRGBBuffer(!0, !pU.generateMipMaps), pU._gammaSpace = !0) : pU.format = EU.glInternalFormat, aU(EU.pixelWidth, EU.pixelHeight, pU.generateMipMaps, !0, (() => {
            EU.uploadLevels(pU, pU.generateMipMaps)
          }), EU.isInvalid)
        } else if (MU.IsValid(UU)) {
          new MU(pU.KV())._uploadAsync(UU, pU, XU).then((() => {
            aU(pU.width, pU.height, pU.generateMipMaps, !0, (() => {}), !1)
          }), (UU => {
            EU.b.Warn(`Failed to load KTX2 texture data: ${UU.message}`), aU(0, 0, !1, !1, (() => {}), !0)
          }))
        } else EU.b.Error("texture missing KTX identifier"), aU(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);