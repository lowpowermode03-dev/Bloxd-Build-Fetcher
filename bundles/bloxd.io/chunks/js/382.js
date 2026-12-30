export const id = 382;
export const ids = [382];
export const modules = {
  55973: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      _KTXTextureLoader: () => FD
    });
    var cD = aD(44106);
    class mD {
      constructor(DD, ED) {
        if (this.data = DD, this.isInvalid = !1, !mD.IsValid(DD)) return this.isInvalid = !0, void cD.b.Error("texture missing KTX identifier");
        const aD = Uint32Array.BYTES_PER_ELEMENT,
          kD = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * aD),
          TD = 67305985 === kD.getUint32(0, !0);
        return this.glType = kD.getUint32(1 * aD, TD), this.glTypeSize = kD.getUint32(2 * aD, TD), this.glFormat = kD.getUint32(3 * aD, TD), this.glInternalFormat = kD.getUint32(4 * aD, TD), this.glBaseInternalFormat = kD.getUint32(5 * aD, TD), this.pixelWidth = kD.getUint32(6 * aD, TD), this.pixelHeight = kD.getUint32(7 * aD, TD), this.pixelDepth = kD.getUint32(8 * aD, TD), this.numberOfArrayElements = kD.getUint32(9 * aD, TD), this.numberOfFaces = kD.getUint32(10 * aD, TD), this.numberOfMipmapLevels = kD.getUint32(11 * aD, TD), this.bytesOfKeyValueData = kD.getUint32(12 * aD, TD), 0 !== this.glType ? (cD.b.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (cD.b.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (cD.b.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== ED ? (cD.b.Error("number of faces expected" + ED + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = mD.COMPRESSED_2D))
      }
      uploadLevels(DD, ED) {
        switch (this.loadType) {
          case mD.COMPRESSED_2D:
            this._upload2DCompressedLevels(DD, ED);
          case mD.TEX_2D:
          case mD.COMPRESSED_3D:
          case mD.TEX_3D:
        }
      }
      _upload2DCompressedLevels(DD, ED) {
        let aD = mD.HEADER_LEN + this.bytesOfKeyValueData,
          cD = this.pixelWidth,
          kD = this.pixelHeight;
        const TD = ED ? this.numberOfMipmapLevels : 1;
        for (let mD = 0; mD < TD; mD++) {
          const ED = new Int32Array(this.data.buffer, this.data.byteOffset + aD, 1)[0];
          aD += 4;
          for (let TD = 0; TD < this.numberOfFaces; TD++) {
            const vD = new Uint8Array(this.data.buffer, this.data.byteOffset + aD, ED);
            DD.bV()._uploadCompressedDataToTextureDirectly(DD, DD.format, cD, kD, vD, TD, mD), aD += ED, aD += 3 - (ED + 3) % 4
          }
          cD = Math.max(1, .5 * cD), kD = Math.max(1, .5 * kD)
        }
      }
      static IsValid(DD) {
        if (DD.byteLength >= 12) {
          const ED = new Uint8Array(DD.buffer, DD.byteOffset, 12);
          if (171 === ED[0] && 75 === ED[1] && 84 === ED[2] && 88 === ED[3] && 32 === ED[4] && 49 === ED[5] && 49 === ED[6] && 187 === ED[7] && 13 === ED[8] && 10 === ED[9] && 26 === ED[10] && 10 === ED[11]) return !0
        }
        return !1
      }
    }
    mD.HEADER_LEN = 64, mD.COMPRESSED_2D = 0, mD.COMPRESSED_3D = 1, mD.TEX_2D = 2, mD.TEX_3D = 3;
    class kD {
      constructor(DD) {
        this._pendingActions = new Array, this._workerInfos = DD.map((DD => ({
          workerPromise: Promise.resolve(DD),
          idle: !0
        })))
      }
      dispose() {
        for (const DD of this._workerInfos) DD.workerPromise.then((DD => {
          DD.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(DD) {
        this._executeOnIdleWorker(DD) || this._pendingActions.push(DD)
      }
      _executeOnIdleWorker(DD) {
        for (const ED of this._workerInfos)
          if (ED.idle) return this._execute(ED, DD), !0;
        return !1
      }
      _execute(DD, ED) {
        DD.idle = !1, DD.workerPromise.then((aD => {
          ED(aD, (() => {
            const ED = this._pendingActions.shift();
            ED ? this._execute(DD, ED) : DD.idle = !0
          }))
        }))
      }
    }
    class TD extends kD {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TD.DefaultOptions;
        super([]), this._maxWorkers = DD, this._createWorkerAsync = ED, this._options = aD
      }
      push(DD) {
        if (!this._executeOnIdleWorker(DD))
          if (this._workerInfos.length < this._maxWorkers) {
            const ED = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(ED), this._execute(ED, DD)
          } else this._pendingActions.push(DD)
      }
      _execute(DD, ED) {
        DD.timeoutId && (clearTimeout(DD.timeoutId), delete DD.timeoutId), super._execute(DD, ((aD, cD) => {
          ED(aD, (() => {
            cD(), DD.idle && (DD.timeoutId = setTimeout((() => {
              DD.workerPromise.then((DD => {
                DD.terminate()
              }));
              const ED = this._workerInfos.indexOf(DD); - 1 !== ED && this._workerInfos.splice(ED, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    TD.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var vD, nD, sD, ID = aD(44355);

    function uD(DD, ED) {
      const aD = ED?.jsDecoderModule || KTX2DECODER;
      DD && (DD.wasmBaseUrl && (aD.Transcoder.WasmBaseUrl = DD.wasmBaseUrl), DD.wasmUASTCToASTC && (aD.LiteTranscoder_UASTC_ASTC.WasmModuleURL = DD.wasmUASTCToASTC), DD.wasmUASTCToBC7 && (aD.LiteTranscoder_UASTC_BC7.WasmModuleURL = DD.wasmUASTCToBC7), DD.wasmUASTCToRGBA_UNORM && (aD.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = DD.wasmUASTCToRGBA_UNORM), DD.wasmUASTCToRGBA_SRGB && (aD.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = DD.wasmUASTCToRGBA_SRGB), DD.wasmUASTCToR8_UNORM && (aD.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = DD.wasmUASTCToR8_UNORM), DD.wasmUASTCToRG8_UNORM && (aD.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = DD.wasmUASTCToRG8_UNORM), DD.jsMSCTranscoder && (aD.MSCTranscoder.JSModuleURL = DD.jsMSCTranscoder), DD.wasmMSCTranscoder && (aD.MSCTranscoder.WasmModuleURL = DD.wasmMSCTranscoder), DD.wasmZSTDDecoder && (aD.ZSTDDecoder.WasmModuleURL = DD.wasmZSTDDecoder)), ED && (ED.wasmUASTCToASTC && (aD.LiteTranscoder_UASTC_ASTC.WasmBinary = ED.wasmUASTCToASTC), ED.wasmUASTCToBC7 && (aD.LiteTranscoder_UASTC_BC7.WasmBinary = ED.wasmUASTCToBC7), ED.wasmUASTCToRGBA_UNORM && (aD.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = ED.wasmUASTCToRGBA_UNORM), ED.wasmUASTCToRGBA_SRGB && (aD.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = ED.wasmUASTCToRGBA_SRGB), ED.wasmUASTCToR8_UNORM && (aD.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = ED.wasmUASTCToR8_UNORM), ED.wasmUASTCToRG8_UNORM && (aD.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = ED.wasmUASTCToRG8_UNORM), ED.jsMSCTranscoder && (aD.MSCTranscoder.JSModule = ED.jsMSCTranscoder), ED.wasmMSCTranscoder && (aD.MSCTranscoder.WasmBinary = ED.wasmMSCTranscoder), ED.wasmZSTDDecoder && (aD.ZSTDDecoder.WasmBinary = ED.wasmZSTDDecoder))
    }

    function yD(DD) {
      let ED;
      "undefined" === typeof DD && "undefined" !== typeof KTX2DECODER && (DD = KTX2DECODER), onmessage = aD => {
        if (aD.data) switch (aD.data.action) {
          case "init": {
            const cD = aD.data.urls;
            cD && (cD.jsDecoderModule && "undefined" === typeof DD && (importScripts(cD.jsDecoderModule), DD = KTX2DECODER), uD(cD)), aD.data.wasmBinaries && uD(void 0, {
              ...aD.data.wasmBinaries,
              jsDecoderModule: DD
            }), ED = new DD.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            DD.KTX2Decoder.DefaultDecoderOptions = aD.data.options;
            break;
          case "decode":
            ED.decode(aD.data.data, aD.data.caps, aD.data.options).then((DD => {
              const ED = [];
              for (let aD = 0; aD < DD.mipmaps.length; ++aD) {
                const cD = DD.mipmaps[aD];
                cD && cD.data && ED.push(cD.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: DD
              }, ED)
            })).catch((DD => {
              postMessage({
                action: "decoded",
                success: !1,
                eu: DD
              })
            }))
        }
      }
    }! function(DD) {
      DD[DD.ETC1S = 0] = "ETC1S", DD[DD.UASTC4x4 = 1] = "UASTC4x4", DD[DD.RGBA32 = 2] = "RGBA32"
    }(vD || (vD = {})),
    function(DD) {
      DD[DD.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", DD[DD.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", DD[DD.BC7_RGBA = 1] = "BC7_RGBA", DD[DD.BC3_RGBA = 2] = "BC3_RGBA", DD[DD.BC1_RGB = 3] = "BC1_RGB", DD[DD.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", DD[DD.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", DD[DD.ETC2_RGBA = 6] = "ETC2_RGBA", DD[DD.ETC1_RGB = 7] = "ETC1_RGB", DD[DD.RGBA32 = 8] = "RGBA32", DD[DD.R8 = 9] = "R8", DD[DD.RG8 = 10] = "RG8"
    }(nD || (nD = {})),
    function(DD) {
      DD[DD.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", DD[DD.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", DD[DD.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", DD[DD.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", DD[DD.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", DD[DD.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", DD[DD.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", DD[DD.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", DD[DD.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", DD[DD.RGBA8Format = 32856] = "RGBA8Format", DD[DD.R8Format = 33321] = "R8Format", DD[DD.RG8Format = 33323] = "RG8Format"
    }(sD || (sD = {}));
    class SD {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(DD) {
        if (SD._WorkerPoolPromise || SD._DecoderModulePromise) return;
        const ED = {
          wasmBaseUrl: ID.e.ScriptBaseUrl,
          jsDecoderModule: ID.e.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: ID.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: ID.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: ID.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: ID.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: ID.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: ID.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: ID.e.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: ID.e.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: ID.e.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        DD && "function" === typeof Worker && "undefined" !== typeof URL ? SD._WorkerPoolPromise = new Promise((aD => {
          const cD = `${uD}(${yD})()`,
            mD = URL.createObjectURL(new Blob([cD], {
              type: "application/javascript"
            }));
          aD(new TD(DD, (async () => await async function(DD, ED, aD) {
            return await new Promise(((cD, mD) => {
              const kD = ED => {
                  DD.removeEventListener("error", kD), DD.removeEventListener("message", TD), mD(ED)
                },
                TD = ED => {
                  "init" === ED.data.action && (DD.removeEventListener("error", kD), DD.removeEventListener("message", TD), cD(DD))
                };
              DD.addEventListener("error", kD), DD.addEventListener("message", TD), DD.postMessage({
                action: "init",
                urls: aD,
                wasmBinaries: ED
              })
            }))
          }(new Worker(mD), void 0, ED))))
        })) : "undefined" === typeof SD._KTX2DecoderModule ? SD._DecoderModulePromise = ID.e.LoadBabylonScriptAsync(ED.jsDecoderModule).then((() => (SD._KTX2DecoderModule = KTX2DECODER, SD._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, SD._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, uD(ED, SD._KTX2DecoderModule), new SD._KTX2DecoderModule.KTX2Decoder))) : (SD._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, SD._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, SD._DecoderModulePromise = Promise.resolve(new SD._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SD.DefaultNumWorkers;
        this._engine = DD;
        const aD = "object" === typeof ED && ED.workerPool || SD.WorkerPool;
        if (aD) SD._WorkerPoolPromise = Promise.resolve(aD);
        else {
          "object" === typeof ED ? SD._KTX2DecoderModule = ED?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (SD._KTX2DecoderModule = KTX2DECODER);
          const DD = "number" === typeof ED ? ED : ED.numWorkers ?? SD.DefaultNumWorkers;
          SD._Initialize(DD)
        }
      }
      async _uploadAsync(DD, ED, aD) {
        const cD = await this._decodeAsync(DD, aD);
        this._createTexture(cD, ED, aD)
      }
      async _decodeAsync(DD, ED) {
        const aD = this._engine.getCaps(),
          cD = {
            astc: !!aD.astc,
            bptc: !!aD.bptc,
            s3tc: !!aD.s3tc,
            pvrtc: !!aD.pvrtc,
            etc2: !!aD.etc2,
            etc1: !!aD.etc1
          };
        if (SD._WorkerPoolPromise) {
          const aD = await SD._WorkerPoolPromise;
          return await new Promise(((mD, kD) => {
            aD.push(((aD, TD) => {
              const vD = DD => {
                  aD.removeEventListener("error", vD), aD.removeEventListener("message", nD), kD(DD), TD()
                },
                nD = DD => {
                  "decoded" === DD.data.action && (aD.removeEventListener("error", vD), aD.removeEventListener("message", nD), DD.data.success ? mD(DD.data.decodedData) : kD({
                    message: DD.data.eu
                  }), TD())
                };
              aD.addEventListener("error", vD), aD.addEventListener("message", nD), aD.postMessage({
                action: "setDefaultDecoderOptions",
                options: SD.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const sD = new Uint8Array(DD.byteLength);
              sD.set(new Uint8Array(DD.buffer, DD.byteOffset, DD.byteLength)), aD.postMessage({
                action: "decode",
                data: sD,
                caps: cD,
                options: ED
              }, [sD.buffer])
            }))
          }))
        }
        if (SD._DecoderModulePromise) {
          const cD = await SD._DecoderModulePromise;
          return SD.DefaultDecoderOptions.isDirty && (SD._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = SD.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((mD, kD) => {
            cD.decode(DD, aD, ED).then((DD => {
              mD(DD)
            })).catch((DD => {
              kD({
                message: DD
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(DD, ED, aD) {
        if ((DD.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, ED), aD && (aD.transcodedFormat = DD.transcodedFormat, aD.isInGammaSpace = DD.isInGammaSpace, aD.hasAlpha = DD.hasAlpha, aD.transcoderName = DD.transcoderName);
        let cD = !0;
        switch (DD.transcodedFormat) {
          case 32856:
            ED.type = 0, ED.format = 5;
            break;
          case 33321:
            ED.type = 0, ED.format = 6;
            break;
          case 33323:
            ED.type = 0, ED.format = 7;
            break;
          default:
            ED.format = DD.transcodedFormat, cD = !1
        }
        if (ED._gammaSpace = DD.isInGammaSpace, ED.generateMipMaps = DD.mipmaps.length > 1, ED.width = DD.mipmaps[0].width, ED.height = DD.mipmaps[0].height, DD.errors) throw new Error("KTX2 container - could not transcode the data. " + DD.errors);
        for (let mD = 0; mD < DD.mipmaps.length; ++mD) {
          const aD = DD.mipmaps[mD];
          if (!aD || !aD.data) throw new Error("KTX2 container - could not transcode one of the image");
          cD ? (ED.width = aD.width, ED.height = aD.height, this._engine._uploadDataToTextureDirectly(ED, aD.data, 0, mD, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(ED, DD.transcodedFormat, aD.width, aD.height, aD.data, 0, mD)
        }
        ED._extension = ".ktx2", ED.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(DD) {
        if (DD.byteLength >= 12) {
          const ED = new Uint8Array(DD.buffer, DD.byteOffset, 12);
          if (171 === ED[0] && 75 === ED[1] && 84 === ED[2] && 88 === ED[3] && 32 === ED[4] && 50 === ED[5] && 48 === ED[6] && 187 === ED[7] && 13 === ED[8] && 10 === ED[9] && 26 === ED[10] && 10 === ED[11]) return !0
        }
        return !1
      }
    }

    function CD(DD) {
      switch (DD) {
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
    SD.URLConfig = {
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
    }, SD.DefaultNumWorkers = SD.GetDefaultNumWorkers(), SD.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(DD) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== DD && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = DD, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(DD) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== DD && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = DD, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(DD) {
        this._forceRGBA !== DD && (this._forceRGBA = DD, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(DD) {
        this._forceR8 !== DD && (this._forceR8 = DD, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(DD) {
        this._forceRG8 !== DD && (this._forceRG8 = DD, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(DD) {
        this._bypassTranscoders !== DD && (this._bypassTranscoders = DD, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const DD = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (DD.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (DD.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (DD.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (DD.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (DD.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (DD.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [nD.BC1_RGB, nD.BC3_RGBA],
            yes: {
              transcodeFormat: nD.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = DD, DD
      }
    };
    class FD {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(DD, ED, aD, cD) {
        if (Array.isArray(DD)) return;
        ED._invertVScale = !ED.invertY;
        const kD = ED.bV(),
          TD = new mD(DD, 6),
          vD = CD(TD.glInternalFormat);
        null !== vD ? (ED.format = vD, ED._useSRGBBuffer = kD._getUseSRGBBuffer(!0, !ED.generateMipMaps), ED._gammaSpace = !0) : ED.format = TD.glInternalFormat;
        const nD = TD.numberOfMipmapLevels > 1 && ED.generateMipMaps;
        kD._unpackFlipY(!0), TD.uploadLevels(ED, ED.generateMipMaps), ED.width = TD.pixelWidth, ED.height = TD.pixelHeight, kD._setCubeMapTextureParams(ED, nD, TD.numberOfMipmapLevels - 1), ED.isReady = !0, ED.onLoadedObservable.notifyObservers(ED), ED.onLoadedObservable.clear(), cD && cD()
      }
      loadData(DD, ED, aD, kD) {
        if (mD.IsValid(DD)) {
          ED._invertVScale = !ED.invertY;
          const cD = new mD(DD, 1),
            kD = CD(cD.glInternalFormat);
          null !== kD ? (ED.format = kD, ED._useSRGBBuffer = ED.bV()._getUseSRGBBuffer(!0, !ED.generateMipMaps), ED._gammaSpace = !0) : ED.format = cD.glInternalFormat, aD(cD.pixelWidth, cD.pixelHeight, ED.generateMipMaps, !0, (() => {
            cD.uploadLevels(ED, ED.generateMipMaps)
          }), cD.isInvalid)
        } else if (SD.IsValid(DD)) {
          new SD(ED.bV())._uploadAsync(DD, ED, kD).then((() => {
            aD(ED.width, ED.height, ED.generateMipMaps, !0, (() => {}), !1)
          }), (DD => {
            cD.b.Warn(`Failed to load KTX2 texture data: ${DD.message}`), aD(0, 0, !1, !1, (() => {}), !0)
          }))
        } else cD.b.Error("texture missing KTX identifier"), aD(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);