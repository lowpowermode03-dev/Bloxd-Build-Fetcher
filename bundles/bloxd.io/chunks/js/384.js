export const id = 384;
export const ids = [384];
export const modules = {
  55818: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      _KTXTextureLoader: () => tC
    });
    var IC = zC(44084);
    class wC {
      constructor(CC, FC) {
        if (this.data = CC, this.isInvalid = !1, !wC.IsValid(CC)) return this.isInvalid = !0, void IC.c.Error("texture missing KTX identifier");
        const zC = Uint32Array.BYTES_PER_ELEMENT,
          cC = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * zC),
          gC = 67305985 === cC.getUint32(0, !0);
        return this.glType = cC.getUint32(1 * zC, gC), this.glTypeSize = cC.getUint32(2 * zC, gC), this.glFormat = cC.getUint32(3 * zC, gC), this.glInternalFormat = cC.getUint32(4 * zC, gC), this.glBaseInternalFormat = cC.getUint32(5 * zC, gC), this.pixelWidth = cC.getUint32(6 * zC, gC), this.pixelHeight = cC.getUint32(7 * zC, gC), this.pixelDepth = cC.getUint32(8 * zC, gC), this.numberOfArrayElements = cC.getUint32(9 * zC, gC), this.numberOfFaces = cC.getUint32(10 * zC, gC), this.numberOfMipmapLevels = cC.getUint32(11 * zC, gC), this.bytesOfKeyValueData = cC.getUint32(12 * zC, gC), 0 !== this.glType ? (IC.c.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (IC.c.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (IC.c.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== FC ? (IC.c.Error("number of faces expected" + FC + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = wC.COMPRESSED_2D))
      }
      uploadLevels(CC, FC) {
        switch (this.loadType) {
          case wC.COMPRESSED_2D:
            this._upload2DCompressedLevels(CC, FC);
          case wC.TEX_2D:
          case wC.COMPRESSED_3D:
          case wC.TEX_3D:
        }
      }
      _upload2DCompressedLevels(CC, FC) {
        let zC = wC.HEADER_LEN + this.bytesOfKeyValueData,
          IC = this.pixelWidth,
          cC = this.pixelHeight;
        const gC = FC ? this.numberOfMipmapLevels : 1;
        for (let wC = 0; wC < gC; wC++) {
          const FC = new Int32Array(this.data.buffer, this.data.byteOffset + zC, 1)[0];
          zC += 4;
          for (let gC = 0; gC < this.numberOfFaces; gC++) {
            const yC = new Uint8Array(this.data.buffer, this.data.byteOffset + zC, FC);
            CC.AJ()._uploadCompressedDataToTextureDirectly(CC, CC.format, IC, cC, yC, gC, wC), zC += FC, zC += 3 - (FC + 3) % 4
          }
          IC = Math.max(1, .5 * IC), cC = Math.max(1, .5 * cC)
        }
      }
      static IsValid(CC) {
        if (CC.byteLength >= 12) {
          const FC = new Uint8Array(CC.buffer, CC.byteOffset, 12);
          if (171 === FC[0] && 75 === FC[1] && 84 === FC[2] && 88 === FC[3] && 32 === FC[4] && 49 === FC[5] && 49 === FC[6] && 187 === FC[7] && 13 === FC[8] && 10 === FC[9] && 26 === FC[10] && 10 === FC[11]) return !0
        }
        return !1
      }
    }
    wC.HEADER_LEN = 64, wC.COMPRESSED_2D = 0, wC.COMPRESSED_3D = 1, wC.TEX_2D = 2, wC.TEX_3D = 3;
    class cC {
      constructor(CC) {
        this._pendingActions = new Array, this._workerInfos = CC.map((CC => ({
          workerPromise: Promise.resolve(CC),
          idle: !0
        })))
      }
      dispose() {
        for (const CC of this._workerInfos) CC.workerPromise.then((CC => {
          CC.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(CC) {
        this._executeOnIdleWorker(CC) || this._pendingActions.push(CC)
      }
      _executeOnIdleWorker(CC) {
        for (const FC of this._workerInfos)
          if (FC.idle) return this._execute(FC, CC), !0;
        return !1
      }
      _execute(CC, FC) {
        CC.idle = !1, CC.workerPromise.then((zC => {
          FC(zC, (() => {
            const FC = this._pendingActions.shift();
            FC ? this._execute(CC, FC) : CC.idle = !0
          }))
        }))
      }
    }
    class gC extends cC {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gC.DefaultOptions;
        super([]), this._maxWorkers = CC, this._createWorkerAsync = FC, this._options = zC
      }
      push(CC) {
        if (!this._executeOnIdleWorker(CC))
          if (this._workerInfos.length < this._maxWorkers) {
            const FC = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(FC), this._execute(FC, CC)
          } else this._pendingActions.push(CC)
      }
      _execute(CC, FC) {
        CC.timeoutId && (clearTimeout(CC.timeoutId), delete CC.timeoutId), super._execute(CC, ((zC, IC) => {
          FC(zC, (() => {
            IC(), CC.idle && (CC.timeoutId = setTimeout((() => {
              CC.workerPromise.then((CC => {
                CC.terminate()
              }));
              const FC = this._workerInfos.indexOf(CC); - 1 !== FC && this._workerInfos.splice(FC, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    gC.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var yC, kC, GC, vC = zC(44350);

    function pC(CC, FC) {
      const zC = FC?.jsDecoderModule || KTX2DECODER;
      CC && (CC.wasmBaseUrl && (zC.Transcoder.WasmBaseUrl = CC.wasmBaseUrl), CC.wasmUASTCToASTC && (zC.LiteTranscoder_UASTC_ASTC.WasmModuleURL = CC.wasmUASTCToASTC), CC.wasmUASTCToBC7 && (zC.LiteTranscoder_UASTC_BC7.WasmModuleURL = CC.wasmUASTCToBC7), CC.wasmUASTCToRGBA_UNORM && (zC.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = CC.wasmUASTCToRGBA_UNORM), CC.wasmUASTCToRGBA_SRGB && (zC.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = CC.wasmUASTCToRGBA_SRGB), CC.wasmUASTCToR8_UNORM && (zC.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = CC.wasmUASTCToR8_UNORM), CC.wasmUASTCToRG8_UNORM && (zC.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = CC.wasmUASTCToRG8_UNORM), CC.jsMSCTranscoder && (zC.MSCTranscoder.JSModuleURL = CC.jsMSCTranscoder), CC.wasmMSCTranscoder && (zC.MSCTranscoder.WasmModuleURL = CC.wasmMSCTranscoder), CC.wasmZSTDDecoder && (zC.ZSTDDecoder.WasmModuleURL = CC.wasmZSTDDecoder)), FC && (FC.wasmUASTCToASTC && (zC.LiteTranscoder_UASTC_ASTC.WasmBinary = FC.wasmUASTCToASTC), FC.wasmUASTCToBC7 && (zC.LiteTranscoder_UASTC_BC7.WasmBinary = FC.wasmUASTCToBC7), FC.wasmUASTCToRGBA_UNORM && (zC.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = FC.wasmUASTCToRGBA_UNORM), FC.wasmUASTCToRGBA_SRGB && (zC.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = FC.wasmUASTCToRGBA_SRGB), FC.wasmUASTCToR8_UNORM && (zC.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = FC.wasmUASTCToR8_UNORM), FC.wasmUASTCToRG8_UNORM && (zC.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = FC.wasmUASTCToRG8_UNORM), FC.jsMSCTranscoder && (zC.MSCTranscoder.JSModule = FC.jsMSCTranscoder), FC.wasmMSCTranscoder && (zC.MSCTranscoder.WasmBinary = FC.wasmMSCTranscoder), FC.wasmZSTDDecoder && (zC.ZSTDDecoder.WasmBinary = FC.wasmZSTDDecoder))
    }

    function nC(CC) {
      let FC;
      "undefined" === typeof CC && "undefined" !== typeof KTX2DECODER && (CC = KTX2DECODER), onmessage = zC => {
        if (zC.data) switch (zC.data.action) {
          case "init": {
            const IC = zC.data.urls;
            IC && (IC.jsDecoderModule && "undefined" === typeof CC && (importScripts(IC.jsDecoderModule), CC = KTX2DECODER), pC(IC)), zC.data.wasmBinaries && pC(void 0, {
              ...zC.data.wasmBinaries,
              jsDecoderModule: CC
            }), FC = new CC.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            CC.KTX2Decoder.DefaultDecoderOptions = zC.data.options;
            break;
          case "decode":
            FC.decode(zC.data.data, zC.data.caps, zC.data.options).then((CC => {
              const FC = [];
              for (let zC = 0; zC < CC.mipmaps.length; ++zC) {
                const IC = CC.mipmaps[zC];
                IC && IC.data && FC.push(IC.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: CC
              }, FC)
            })).catch((CC => {
              postMessage({
                action: "decoded",
                success: !1,
                ty: CC
              })
            }))
        }
      }
    }
    async function MC(CC, FC, zC) {
        return await new Promise(((IC, wC) => {
          const cC = FC => {
              CC.removeEventListener("error", cC), CC.removeEventListener("message", gC), wC(FC)
            },
            gC = FC => {
              "init" === FC.data.action && (CC.removeEventListener("error", cC), CC.removeEventListener("message", gC), IC(CC))
            };
          CC.addEventListener("error", cC), CC.addEventListener("message", gC), CC.postMessage({
            action: "init",
            urls: zC,
            wasmBinaries: FC
          })
        }))
      }! function(CC) {
        CC[CC.ETC1S = 0] = "ETC1S", CC[CC.UASTC4x4 = 1] = "UASTC4x4", CC[CC.RGBA32 = 2] = "RGBA32"
      }(yC || (yC = {})),
      function(CC) {
        CC[CC.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", CC[CC.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", CC[CC.BC7_RGBA = 1] = "BC7_RGBA", CC[CC.BC3_RGBA = 2] = "BC3_RGBA", CC[CC.BC1_RGB = 3] = "BC1_RGB", CC[CC.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", CC[CC.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", CC[CC.ETC2_RGBA = 6] = "ETC2_RGBA", CC[CC.ETC1_RGB = 7] = "ETC1_RGB", CC[CC.RGBA32 = 8] = "RGBA32", CC[CC.R8 = 9] = "R8", CC[CC.RG8 = 10] = "RG8"
      }(kC || (kC = {})),
      function(CC) {
        CC[CC.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", CC[CC.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", CC[CC.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", CC[CC.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", CC[CC.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", CC[CC.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", CC[CC.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", CC[CC.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", CC[CC.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", CC[CC.RGBA8Format = 32856] = "RGBA8Format", CC[CC.R8Format = 33321] = "R8Format", CC[CC.RG8Format = 33323] = "RG8Format"
      }(GC || (GC = {}));
    class NC {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(CC) {
        if (NC._WorkerPoolPromise || NC._DecoderModulePromise) return;
        const FC = {
          wasmBaseUrl: vC.g.ScriptBaseUrl,
          jsDecoderModule: vC.g.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: vC.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: vC.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: vC.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: vC.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: vC.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: vC.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: vC.g.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: vC.g.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: vC.g.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        CC && "function" === typeof Worker && "undefined" !== typeof URL ? NC._WorkerPoolPromise = new Promise((zC => {
          const IC = `${pC}(${nC})()`,
            wC = URL.createObjectURL(new Blob([IC], {
              type: "application/javascript"
            }));
          zC(new gC(CC, (async () => await MC(new Worker(wC), void 0, FC))))
        })) : "undefined" === typeof NC._KTX2DecoderModule ? NC._DecoderModulePromise = vC.g.LoadBabylonScriptAsync(FC.jsDecoderModule).then((() => (NC._KTX2DecoderModule = KTX2DECODER, NC._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, NC._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, pC(FC, NC._KTX2DecoderModule), new NC._KTX2DecoderModule.KTX2Decoder))) : (NC._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, NC._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, NC._DecoderModulePromise = Promise.resolve(new NC._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NC.DefaultNumWorkers;
        this._engine = CC;
        const zC = "object" === typeof FC && FC.workerPool || NC.WorkerPool;
        if (zC) NC._WorkerPoolPromise = Promise.resolve(zC);
        else {
          "object" === typeof FC ? NC._KTX2DecoderModule = FC?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (NC._KTX2DecoderModule = KTX2DECODER);
          const CC = "number" === typeof FC ? FC : FC.numWorkers ?? NC.DefaultNumWorkers;
          NC._Initialize(CC)
        }
      }
      async _uploadAsync(CC, FC, zC) {
        const IC = await this._decodeAsync(CC, zC);
        this._createTexture(IC, FC, zC)
      }
      async _decodeAsync(CC, FC) {
        const zC = this._engine.getCaps(),
          IC = {
            astc: !!zC.astc,
            bptc: !!zC.bptc,
            s3tc: !!zC.s3tc,
            pvrtc: !!zC.pvrtc,
            etc2: !!zC.etc2,
            etc1: !!zC.etc1
          };
        if (NC._WorkerPoolPromise) {
          const zC = await NC._WorkerPoolPromise;
          return await new Promise(((wC, cC) => {
            zC.push(((zC, gC) => {
              const yC = CC => {
                  zC.removeEventListener("error", yC), zC.removeEventListener("message", kC), cC(CC), gC()
                },
                kC = CC => {
                  "decoded" === CC.data.action && (zC.removeEventListener("error", yC), zC.removeEventListener("message", kC), CC.data.success ? wC(CC.data.decodedData) : cC({
                    message: CC.data.ty
                  }), gC())
                };
              zC.addEventListener("error", yC), zC.addEventListener("message", kC), zC.postMessage({
                action: "setDefaultDecoderOptions",
                options: NC.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const GC = new Uint8Array(CC.byteLength);
              GC.set(new Uint8Array(CC.buffer, CC.byteOffset, CC.byteLength)), zC.postMessage({
                action: "decode",
                data: GC,
                caps: IC,
                options: FC
              }, [GC.buffer])
            }))
          }))
        }
        if (NC._DecoderModulePromise) {
          const IC = await NC._DecoderModulePromise;
          return NC.DefaultDecoderOptions.isDirty && (NC._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = NC.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((wC, cC) => {
            IC.decode(CC, zC, FC).then((CC => {
              wC(CC)
            })).catch((CC => {
              cC({
                message: CC
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(CC, FC, zC) {
        if ((CC.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, FC), zC && (zC.transcodedFormat = CC.transcodedFormat, zC.isInGammaSpace = CC.isInGammaSpace, zC.hasAlpha = CC.hasAlpha, zC.transcoderName = CC.transcoderName);
        let IC = !0;
        switch (CC.transcodedFormat) {
          case 32856:
            FC.type = 0, FC.format = 5;
            break;
          case 33321:
            FC.type = 0, FC.format = 6;
            break;
          case 33323:
            FC.type = 0, FC.format = 7;
            break;
          default:
            FC.format = CC.transcodedFormat, IC = !1
        }
        if (FC._gammaSpace = CC.isInGammaSpace, FC.generateMipMaps = CC.mipmaps.length > 1, FC.width = CC.mipmaps[0].width, FC.height = CC.mipmaps[0].height, CC.errors) throw new Error("KTX2 container - could not transcode the data. " + CC.errors);
        for (let wC = 0; wC < CC.mipmaps.length; ++wC) {
          const zC = CC.mipmaps[wC];
          if (!zC || !zC.data) throw new Error("KTX2 container - could not transcode one of the image");
          IC ? (FC.width = zC.width, FC.height = zC.height, this._engine._uploadDataToTextureDirectly(FC, zC.data, 0, wC, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(FC, CC.transcodedFormat, zC.width, zC.height, zC.data, 0, wC)
        }
        FC._extension = ".ktx2", FC.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(CC) {
        if (CC.byteLength >= 12) {
          const FC = new Uint8Array(CC.buffer, CC.byteOffset, 12);
          if (171 === FC[0] && 75 === FC[1] && 84 === FC[2] && 88 === FC[3] && 32 === FC[4] && 50 === FC[5] && 48 === FC[6] && 187 === FC[7] && 13 === FC[8] && 10 === FC[9] && 26 === FC[10] && 10 === FC[11]) return !0
        }
        return !1
      }
    }

    function iC(CC) {
      switch (CC) {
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
    NC.URLConfig = {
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
    }, NC.DefaultNumWorkers = NC.GetDefaultNumWorkers(), NC.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(CC) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== CC && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = CC, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(CC) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== CC && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = CC, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(CC) {
        this._forceRGBA !== CC && (this._forceRGBA = CC, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(CC) {
        this._forceR8 !== CC && (this._forceR8 = CC, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(CC) {
        this._forceRG8 !== CC && (this._forceRG8 = CC, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(CC) {
        this._bypassTranscoders !== CC && (this._bypassTranscoders = CC, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const CC = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (CC.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (CC.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (CC.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (CC.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (CC.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (CC.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [kC.BC1_RGB, kC.BC3_RGBA],
            yes: {
              transcodeFormat: kC.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = CC, CC
      }
    };
    class tC {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(CC, FC, zC, IC) {
        if (Array.isArray(CC)) return;
        FC._invertVScale = !FC.invertY;
        const cC = FC.AJ(),
          gC = new wC(CC, 6),
          yC = iC(gC.glInternalFormat);
        null !== yC ? (FC.format = yC, FC._useSRGBBuffer = cC._getUseSRGBBuffer(!0, !FC.generateMipMaps), FC._gammaSpace = !0) : FC.format = gC.glInternalFormat;
        const kC = gC.numberOfMipmapLevels > 1 && FC.generateMipMaps;
        cC._unpackFlipY(!0), gC.uploadLevels(FC, FC.generateMipMaps), FC.width = gC.pixelWidth, FC.height = gC.pixelHeight, cC._setCubeMapTextureParams(FC, kC, gC.numberOfMipmapLevels - 1), FC.isReady = !0, FC.onLoadedObservable.notifyObservers(FC), FC.onLoadedObservable.clear(), IC && IC()
      }
      loadData(CC, FC, zC, cC) {
        if (wC.IsValid(CC)) {
          FC._invertVScale = !FC.invertY;
          const IC = new wC(CC, 1),
            cC = iC(IC.glInternalFormat);
          null !== cC ? (FC.format = cC, FC._useSRGBBuffer = FC.AJ()._getUseSRGBBuffer(!0, !FC.generateMipMaps), FC._gammaSpace = !0) : FC.format = IC.glInternalFormat, zC(IC.pixelWidth, IC.pixelHeight, FC.generateMipMaps, !0, (() => {
            IC.uploadLevels(FC, FC.generateMipMaps)
          }), IC.isInvalid)
        } else if (NC.IsValid(CC)) {
          new NC(FC.AJ())._uploadAsync(CC, FC, cC).then((() => {
            zC(FC.width, FC.height, FC.generateMipMaps, !0, (() => {}), !1)
          }), (CC => {
            IC.c.Warn(`Failed to load KTX2 texture data: ${CC.message}`), zC(0, 0, !1, !1, (() => {}), !0)
          }))
        } else IC.c.Error("texture missing KTX identifier"), zC(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);