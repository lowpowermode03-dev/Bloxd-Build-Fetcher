export const id = 376;
export const ids = [376];
export const modules = {
  55574: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      _KTXTextureLoader: () => uZ
    });
    var aZ = QZ(43838);
    class sZ {
      constructor(ZZ, fZ) {
        if (this.data = ZZ, this.isInvalid = !1, !sZ.IsValid(ZZ)) return this.isInvalid = !0, void aZ.b.Error("texture missing KTX identifier");
        const QZ = Uint32Array.BYTES_PER_ELEMENT,
          GZ = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * QZ),
          pZ = 67305985 === GZ.getUint32(0, !0);
        return this.glType = GZ.getUint32(1 * QZ, pZ), this.glTypeSize = GZ.getUint32(2 * QZ, pZ), this.glFormat = GZ.getUint32(3 * QZ, pZ), this.glInternalFormat = GZ.getUint32(4 * QZ, pZ), this.glBaseInternalFormat = GZ.getUint32(5 * QZ, pZ), this.pixelWidth = GZ.getUint32(6 * QZ, pZ), this.pixelHeight = GZ.getUint32(7 * QZ, pZ), this.pixelDepth = GZ.getUint32(8 * QZ, pZ), this.numberOfArrayElements = GZ.getUint32(9 * QZ, pZ), this.numberOfFaces = GZ.getUint32(10 * QZ, pZ), this.numberOfMipmapLevels = GZ.getUint32(11 * QZ, pZ), this.bytesOfKeyValueData = GZ.getUint32(12 * QZ, pZ), 0 !== this.glType ? (aZ.b.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (aZ.b.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (aZ.b.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== fZ ? (aZ.b.Error("number of faces expected" + fZ + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = sZ.COMPRESSED_2D))
      }
      uploadLevels(ZZ, fZ) {
        switch (this.loadType) {
          case sZ.COMPRESSED_2D:
            this._upload2DCompressedLevels(ZZ, fZ);
          case sZ.TEX_2D:
          case sZ.COMPRESSED_3D:
          case sZ.TEX_3D:
        }
      }
      _upload2DCompressedLevels(ZZ, fZ) {
        let QZ = sZ.HEADER_LEN + this.bytesOfKeyValueData,
          aZ = this.pixelWidth,
          GZ = this.pixelHeight;
        const pZ = fZ ? this.numberOfMipmapLevels : 1;
        for (let sZ = 0; sZ < pZ; sZ++) {
          const fZ = new Int32Array(this.data.buffer, this.data.byteOffset + QZ, 1)[0];
          QZ += 4;
          for (let pZ = 0; pZ < this.numberOfFaces; pZ++) {
            const yZ = new Uint8Array(this.data.buffer, this.data.byteOffset + QZ, fZ);
            ZZ.qJ()._uploadCompressedDataToTextureDirectly(ZZ, ZZ.format, aZ, GZ, yZ, pZ, sZ), QZ += fZ, QZ += 3 - (fZ + 3) % 4
          }
          aZ = Math.max(1, .5 * aZ), GZ = Math.max(1, .5 * GZ)
        }
      }
      static IsValid(ZZ) {
        if (ZZ.byteLength >= 12) {
          const fZ = new Uint8Array(ZZ.buffer, ZZ.byteOffset, 12);
          if (171 === fZ[0] && 75 === fZ[1] && 84 === fZ[2] && 88 === fZ[3] && 32 === fZ[4] && 49 === fZ[5] && 49 === fZ[6] && 187 === fZ[7] && 13 === fZ[8] && 10 === fZ[9] && 26 === fZ[10] && 10 === fZ[11]) return !0
        }
        return !1
      }
    }
    sZ.HEADER_LEN = 64, sZ.COMPRESSED_2D = 0, sZ.COMPRESSED_3D = 1, sZ.TEX_2D = 2, sZ.TEX_3D = 3;
    class GZ {
      constructor(ZZ) {
        this._pendingActions = new Array, this._workerInfos = ZZ.map((ZZ => ({
          workerPromise: Promise.resolve(ZZ),
          idle: !0
        })))
      }
      dispose() {
        for (const ZZ of this._workerInfos) ZZ.workerPromise.then((ZZ => {
          ZZ.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(ZZ) {
        this._executeOnIdleWorker(ZZ) || this._pendingActions.push(ZZ)
      }
      _executeOnIdleWorker(ZZ) {
        for (const fZ of this._workerInfos)
          if (fZ.idle) return this._execute(fZ, ZZ), !0;
        return !1
      }
      _execute(ZZ, fZ) {
        ZZ.idle = !1, ZZ.workerPromise.then((QZ => {
          fZ(QZ, (() => {
            const fZ = this._pendingActions.shift();
            fZ ? this._execute(ZZ, fZ) : ZZ.idle = !0
          }))
        }))
      }
    }
    class pZ extends GZ {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pZ.DefaultOptions;
        super([]), this._maxWorkers = ZZ, this._createWorkerAsync = fZ, this._options = QZ
      }
      push(ZZ) {
        if (!this._executeOnIdleWorker(ZZ))
          if (this._workerInfos.length < this._maxWorkers) {
            const fZ = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(fZ), this._execute(fZ, ZZ)
          } else this._pendingActions.push(ZZ)
      }
      _execute(ZZ, fZ) {
        ZZ.timeoutId && (clearTimeout(ZZ.timeoutId), delete ZZ.timeoutId), super._execute(ZZ, ((QZ, aZ) => {
          fZ(QZ, (() => {
            aZ(), ZZ.idle && (ZZ.timeoutId = setTimeout((() => {
              ZZ.workerPromise.then((ZZ => {
                ZZ.terminate()
              }));
              const fZ = this._workerInfos.indexOf(ZZ); - 1 !== fZ && this._workerInfos.splice(fZ, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    pZ.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var yZ, rZ, NZ, gZ = QZ(44107);

    function IZ(ZZ, fZ) {
      const QZ = fZ?.jsDecoderModule || KTX2DECODER;
      ZZ && (ZZ.wasmBaseUrl && (QZ.Transcoder.WasmBaseUrl = ZZ.wasmBaseUrl), ZZ.wasmUASTCToASTC && (QZ.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ZZ.wasmUASTCToASTC), ZZ.wasmUASTCToBC7 && (QZ.LiteTranscoder_UASTC_BC7.WasmModuleURL = ZZ.wasmUASTCToBC7), ZZ.wasmUASTCToRGBA_UNORM && (QZ.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = ZZ.wasmUASTCToRGBA_UNORM), ZZ.wasmUASTCToRGBA_SRGB && (QZ.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = ZZ.wasmUASTCToRGBA_SRGB), ZZ.wasmUASTCToR8_UNORM && (QZ.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = ZZ.wasmUASTCToR8_UNORM), ZZ.wasmUASTCToRG8_UNORM && (QZ.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = ZZ.wasmUASTCToRG8_UNORM), ZZ.jsMSCTranscoder && (QZ.MSCTranscoder.JSModuleURL = ZZ.jsMSCTranscoder), ZZ.wasmMSCTranscoder && (QZ.MSCTranscoder.WasmModuleURL = ZZ.wasmMSCTranscoder), ZZ.wasmZSTDDecoder && (QZ.ZSTDDecoder.WasmModuleURL = ZZ.wasmZSTDDecoder)), fZ && (fZ.wasmUASTCToASTC && (QZ.LiteTranscoder_UASTC_ASTC.WasmBinary = fZ.wasmUASTCToASTC), fZ.wasmUASTCToBC7 && (QZ.LiteTranscoder_UASTC_BC7.WasmBinary = fZ.wasmUASTCToBC7), fZ.wasmUASTCToRGBA_UNORM && (QZ.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = fZ.wasmUASTCToRGBA_UNORM), fZ.wasmUASTCToRGBA_SRGB && (QZ.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = fZ.wasmUASTCToRGBA_SRGB), fZ.wasmUASTCToR8_UNORM && (QZ.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = fZ.wasmUASTCToR8_UNORM), fZ.wasmUASTCToRG8_UNORM && (QZ.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = fZ.wasmUASTCToRG8_UNORM), fZ.jsMSCTranscoder && (QZ.MSCTranscoder.JSModule = fZ.jsMSCTranscoder), fZ.wasmMSCTranscoder && (QZ.MSCTranscoder.WasmBinary = fZ.wasmMSCTranscoder), fZ.wasmZSTDDecoder && (QZ.ZSTDDecoder.WasmBinary = fZ.wasmZSTDDecoder))
    }

    function CZ(ZZ) {
      let fZ;
      "undefined" === typeof ZZ && "undefined" !== typeof KTX2DECODER && (ZZ = KTX2DECODER), onmessage = QZ => {
        if (QZ.data) switch (QZ.data.action) {
          case "init": {
            const aZ = QZ.data.urls;
            aZ && (aZ.jsDecoderModule && "undefined" === typeof ZZ && (importScripts(aZ.jsDecoderModule), ZZ = KTX2DECODER), IZ(aZ)), QZ.data.wasmBinaries && IZ(void 0, {
              ...QZ.data.wasmBinaries,
              jsDecoderModule: ZZ
            }), fZ = new ZZ.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            ZZ.KTX2Decoder.DefaultDecoderOptions = QZ.data.options;
            break;
          case "decode":
            fZ.decode(QZ.data.data, QZ.data.caps, QZ.data.options).then((ZZ => {
              const fZ = [];
              for (let QZ = 0; QZ < ZZ.mipmaps.length; ++QZ) {
                const aZ = ZZ.mipmaps[QZ];
                aZ && aZ.data && fZ.push(aZ.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: ZZ
              }, fZ)
            })).catch((ZZ => {
              postMessage({
                action: "decoded",
                success: !1,
                hg: ZZ
              })
            }))
        }
      }
    }! function(ZZ) {
      ZZ[ZZ.ETC1S = 0] = "ETC1S", ZZ[ZZ.UASTC4x4 = 1] = "UASTC4x4", ZZ[ZZ.RGBA32 = 2] = "RGBA32"
    }(yZ || (yZ = {})),
    function(ZZ) {
      ZZ[ZZ.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", ZZ[ZZ.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", ZZ[ZZ.BC7_RGBA = 1] = "BC7_RGBA", ZZ[ZZ.BC3_RGBA = 2] = "BC3_RGBA", ZZ[ZZ.BC1_RGB = 3] = "BC1_RGB", ZZ[ZZ.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", ZZ[ZZ.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", ZZ[ZZ.ETC2_RGBA = 6] = "ETC2_RGBA", ZZ[ZZ.ETC1_RGB = 7] = "ETC1_RGB", ZZ[ZZ.RGBA32 = 8] = "RGBA32", ZZ[ZZ.R8 = 9] = "R8", ZZ[ZZ.RG8 = 10] = "RG8"
    }(rZ || (rZ = {})),
    function(ZZ) {
      ZZ[ZZ.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", ZZ[ZZ.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", ZZ[ZZ.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", ZZ[ZZ.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", ZZ[ZZ.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", ZZ[ZZ.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", ZZ[ZZ.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", ZZ[ZZ.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", ZZ[ZZ.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", ZZ[ZZ.RGBA8Format = 32856] = "RGBA8Format", ZZ[ZZ.R8Format = 33321] = "R8Format", ZZ[ZZ.RG8Format = 33323] = "RG8Format"
    }(NZ || (NZ = {}));
    class KZ {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(ZZ) {
        if (KZ._WorkerPoolPromise || KZ._DecoderModulePromise) return;
        const fZ = {
          wasmBaseUrl: gZ.e.ScriptBaseUrl,
          jsDecoderModule: gZ.e.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: gZ.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: gZ.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: gZ.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: gZ.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: gZ.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: gZ.e.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: gZ.e.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: gZ.e.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: gZ.e.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        ZZ && "function" === typeof Worker && "undefined" !== typeof URL ? KZ._WorkerPoolPromise = new Promise((QZ => {
          const aZ = `${IZ}(${CZ})()`,
            sZ = URL.createObjectURL(new Blob([aZ], {
              type: "application/javascript"
            }));
          QZ(new pZ(ZZ, (async () => await async function(ZZ, fZ, QZ) {
            return await new Promise(((aZ, sZ) => {
              const GZ = fZ => {
                  ZZ.removeEventListener("error", GZ), ZZ.removeEventListener("message", pZ), sZ(fZ)
                },
                pZ = fZ => {
                  "init" === fZ.data.action && (ZZ.removeEventListener("error", GZ), ZZ.removeEventListener("message", pZ), aZ(ZZ))
                };
              ZZ.addEventListener("error", GZ), ZZ.addEventListener("message", pZ), ZZ.postMessage({
                action: "init",
                urls: QZ,
                wasmBinaries: fZ
              })
            }))
          }(new Worker(sZ), void 0, fZ))))
        })) : "undefined" === typeof KZ._KTX2DecoderModule ? KZ._DecoderModulePromise = gZ.e.LoadBabylonScriptAsync(fZ.jsDecoderModule).then((() => (KZ._KTX2DecoderModule = KTX2DECODER, KZ._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, KZ._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, IZ(fZ, KZ._KTX2DecoderModule), new KZ._KTX2DecoderModule.KTX2Decoder))) : (KZ._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, KZ._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, KZ._DecoderModulePromise = Promise.resolve(new KZ._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KZ.DefaultNumWorkers;
        this._engine = ZZ;
        const QZ = "object" === typeof fZ && fZ.workerPool || KZ.WorkerPool;
        if (QZ) KZ._WorkerPoolPromise = Promise.resolve(QZ);
        else {
          "object" === typeof fZ ? KZ._KTX2DecoderModule = fZ?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (KZ._KTX2DecoderModule = KTX2DECODER);
          const ZZ = "number" === typeof fZ ? fZ : fZ.numWorkers ?? KZ.DefaultNumWorkers;
          KZ._Initialize(ZZ)
        }
      }
      async _uploadAsync(ZZ, fZ, QZ) {
        const aZ = await this._decodeAsync(ZZ, QZ);
        this._createTexture(aZ, fZ, QZ)
      }
      async _decodeAsync(ZZ, fZ) {
        const QZ = this._engine.getCaps(),
          aZ = {
            astc: !!QZ.astc,
            bptc: !!QZ.bptc,
            s3tc: !!QZ.s3tc,
            pvrtc: !!QZ.pvrtc,
            etc2: !!QZ.etc2,
            etc1: !!QZ.etc1
          };
        if (KZ._WorkerPoolPromise) {
          const QZ = await KZ._WorkerPoolPromise;
          return await new Promise(((sZ, GZ) => {
            QZ.push(((QZ, pZ) => {
              const yZ = ZZ => {
                  QZ.removeEventListener("error", yZ), QZ.removeEventListener("message", rZ), GZ(ZZ), pZ()
                },
                rZ = ZZ => {
                  "decoded" === ZZ.data.action && (QZ.removeEventListener("error", yZ), QZ.removeEventListener("message", rZ), ZZ.data.success ? sZ(ZZ.data.decodedData) : GZ({
                    message: ZZ.data.hg
                  }), pZ())
                };
              QZ.addEventListener("error", yZ), QZ.addEventListener("message", rZ), QZ.postMessage({
                action: "setDefaultDecoderOptions",
                options: KZ.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const NZ = new Uint8Array(ZZ.byteLength);
              NZ.set(new Uint8Array(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength)), QZ.postMessage({
                action: "decode",
                data: NZ,
                caps: aZ,
                options: fZ
              }, [NZ.buffer])
            }))
          }))
        }
        if (KZ._DecoderModulePromise) {
          const aZ = await KZ._DecoderModulePromise;
          return KZ.DefaultDecoderOptions.isDirty && (KZ._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = KZ.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((sZ, GZ) => {
            aZ.decode(ZZ, QZ, fZ).then((ZZ => {
              sZ(ZZ)
            })).catch((ZZ => {
              GZ({
                message: ZZ
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(ZZ, fZ, QZ) {
        if ((ZZ.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, fZ), QZ && (QZ.transcodedFormat = ZZ.transcodedFormat, QZ.isInGammaSpace = ZZ.isInGammaSpace, QZ.hasAlpha = ZZ.hasAlpha, QZ.transcoderName = ZZ.transcoderName);
        let aZ = !0;
        switch (ZZ.transcodedFormat) {
          case 32856:
            fZ.type = 0, fZ.format = 5;
            break;
          case 33321:
            fZ.type = 0, fZ.format = 6;
            break;
          case 33323:
            fZ.type = 0, fZ.format = 7;
            break;
          default:
            fZ.format = ZZ.transcodedFormat, aZ = !1
        }
        if (fZ._gammaSpace = ZZ.isInGammaSpace, fZ.generateMipMaps = ZZ.mipmaps.length > 1, fZ.width = ZZ.mipmaps[0].width, fZ.height = ZZ.mipmaps[0].height, ZZ.errors) throw new Error("KTX2 container - could not transcode the data. " + ZZ.errors);
        for (let sZ = 0; sZ < ZZ.mipmaps.length; ++sZ) {
          const QZ = ZZ.mipmaps[sZ];
          if (!QZ || !QZ.data) throw new Error("KTX2 container - could not transcode one of the image");
          aZ ? (fZ.width = QZ.width, fZ.height = QZ.height, this._engine._uploadDataToTextureDirectly(fZ, QZ.data, 0, sZ, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(fZ, ZZ.transcodedFormat, QZ.width, QZ.height, QZ.data, 0, sZ)
        }
        fZ._extension = ".ktx2", fZ.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(ZZ) {
        if (ZZ.byteLength >= 12) {
          const fZ = new Uint8Array(ZZ.buffer, ZZ.byteOffset, 12);
          if (171 === fZ[0] && 75 === fZ[1] && 84 === fZ[2] && 88 === fZ[3] && 32 === fZ[4] && 50 === fZ[5] && 48 === fZ[6] && 187 === fZ[7] && 13 === fZ[8] && 10 === fZ[9] && 26 === fZ[10] && 10 === fZ[11]) return !0
        }
        return !1
      }
    }

    function vZ(ZZ) {
      switch (ZZ) {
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
    KZ.URLConfig = {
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
    }, KZ.DefaultNumWorkers = KZ.GetDefaultNumWorkers(), KZ.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(ZZ) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== ZZ && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = ZZ, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(ZZ) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== ZZ && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = ZZ, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(ZZ) {
        this._forceRGBA !== ZZ && (this._forceRGBA = ZZ, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(ZZ) {
        this._forceR8 !== ZZ && (this._forceR8 = ZZ, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(ZZ) {
        this._forceRG8 !== ZZ && (this._forceRG8 = ZZ, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(ZZ) {
        this._bypassTranscoders !== ZZ && (this._bypassTranscoders = ZZ, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const ZZ = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (ZZ.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (ZZ.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (ZZ.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (ZZ.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (ZZ.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (ZZ.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [rZ.BC1_RGB, rZ.BC3_RGBA],
            yes: {
              transcodeFormat: rZ.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = ZZ, ZZ
      }
    };
    class uZ {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ZZ, fZ, QZ, aZ) {
        if (Array.isArray(ZZ)) return;
        fZ._invertVScale = !fZ.invertY;
        const GZ = fZ.qJ(),
          pZ = new sZ(ZZ, 6),
          yZ = vZ(pZ.glInternalFormat);
        null !== yZ ? (fZ.format = yZ, fZ._useSRGBBuffer = GZ._getUseSRGBBuffer(!0, !fZ.generateMipMaps), fZ._gammaSpace = !0) : fZ.format = pZ.glInternalFormat;
        const rZ = pZ.numberOfMipmapLevels > 1 && fZ.generateMipMaps;
        GZ._unpackFlipY(!0), pZ.uploadLevels(fZ, fZ.generateMipMaps), fZ.width = pZ.pixelWidth, fZ.height = pZ.pixelHeight, GZ._setCubeMapTextureParams(fZ, rZ, pZ.numberOfMipmapLevels - 1), fZ.isReady = !0, fZ.onLoadedObservable.notifyObservers(fZ), fZ.onLoadedObservable.clear(), aZ && aZ()
      }
      loadData(ZZ, fZ, QZ, GZ) {
        if (sZ.IsValid(ZZ)) {
          fZ._invertVScale = !fZ.invertY;
          const aZ = new sZ(ZZ, 1),
            GZ = vZ(aZ.glInternalFormat);
          null !== GZ ? (fZ.format = GZ, fZ._useSRGBBuffer = fZ.qJ()._getUseSRGBBuffer(!0, !fZ.generateMipMaps), fZ._gammaSpace = !0) : fZ.format = aZ.glInternalFormat, QZ(aZ.pixelWidth, aZ.pixelHeight, fZ.generateMipMaps, !0, (() => {
            aZ.uploadLevels(fZ, fZ.generateMipMaps)
          }), aZ.isInvalid)
        } else if (KZ.IsValid(ZZ)) {
          new KZ(fZ.qJ())._uploadAsync(ZZ, fZ, GZ).then((() => {
            QZ(fZ.width, fZ.height, fZ.generateMipMaps, !0, (() => {}), !1)
          }), (ZZ => {
            aZ.b.Warn(`Failed to load KTX2 texture data: ${ZZ.message}`), QZ(0, 0, !1, !1, (() => {}), !0)
          }))
        } else aZ.b.Error("texture missing KTX identifier"), QZ(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);