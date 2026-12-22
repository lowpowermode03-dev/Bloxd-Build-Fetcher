export const id = 375;
export const ids = [375];
export const modules = {
  55025: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      _KTXTextureLoader: () => Xk
    });
    var Qk = Gk(43376);
    class hk {
      constructor(kk, mk) {
        if (this.data = kk, this.isInvalid = !1, !hk.IsValid(kk)) return this.isInvalid = !0, void Qk.c.Error("texture missing KTX identifier");
        const Gk = Uint32Array.BYTES_PER_ELEMENT,
          ck = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Gk),
          xk = 67305985 === ck.getUint32(0, !0);
        return this.glType = ck.getUint32(1 * Gk, xk), this.glTypeSize = ck.getUint32(2 * Gk, xk), this.glFormat = ck.getUint32(3 * Gk, xk), this.glInternalFormat = ck.getUint32(4 * Gk, xk), this.glBaseInternalFormat = ck.getUint32(5 * Gk, xk), this.pixelWidth = ck.getUint32(6 * Gk, xk), this.pixelHeight = ck.getUint32(7 * Gk, xk), this.pixelDepth = ck.getUint32(8 * Gk, xk), this.numberOfArrayElements = ck.getUint32(9 * Gk, xk), this.numberOfFaces = ck.getUint32(10 * Gk, xk), this.numberOfMipmapLevels = ck.getUint32(11 * Gk, xk), this.bytesOfKeyValueData = ck.getUint32(12 * Gk, xk), 0 !== this.glType ? (Qk.c.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (Qk.c.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (Qk.c.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== mk ? (Qk.c.Error("number of faces expected" + mk + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = hk.COMPRESSED_2D))
      }
      uploadLevels(kk, mk) {
        switch (this.loadType) {
          case hk.COMPRESSED_2D:
            this._upload2DCompressedLevels(kk, mk);
          case hk.TEX_2D:
          case hk.COMPRESSED_3D:
          case hk.TEX_3D:
        }
      }
      _upload2DCompressedLevels(kk, mk) {
        let Gk = hk.HEADER_LEN + this.bytesOfKeyValueData,
          Qk = this.pixelWidth,
          ck = this.pixelHeight;
        const xk = mk ? this.numberOfMipmapLevels : 1;
        for (let hk = 0; hk < xk; hk++) {
          const mk = new Int32Array(this.data.buffer, this.data.byteOffset + Gk, 1)[0];
          Gk += 4;
          for (let xk = 0; xk < this.numberOfFaces; xk++) {
            const Hk = new Uint8Array(this.data.buffer, this.data.byteOffset + Gk, mk);
            kk.rU()._uploadCompressedDataToTextureDirectly(kk, kk.format, Qk, ck, Hk, xk, hk), Gk += mk, Gk += 3 - (mk + 3) % 4
          }
          Qk = Math.max(1, .5 * Qk), ck = Math.max(1, .5 * ck)
        }
      }
      static IsValid(kk) {
        if (kk.byteLength >= 12) {
          const mk = new Uint8Array(kk.buffer, kk.byteOffset, 12);
          if (171 === mk[0] && 75 === mk[1] && 84 === mk[2] && 88 === mk[3] && 32 === mk[4] && 49 === mk[5] && 49 === mk[6] && 187 === mk[7] && 13 === mk[8] && 10 === mk[9] && 26 === mk[10] && 10 === mk[11]) return !0
        }
        return !1
      }
    }
    hk.HEADER_LEN = 64, hk.COMPRESSED_2D = 0, hk.COMPRESSED_3D = 1, hk.TEX_2D = 2, hk.TEX_3D = 3;
    class ck {
      constructor(kk) {
        this._pendingActions = new Array, this._workerInfos = kk.map((kk => ({
          workerPromise: Promise.resolve(kk),
          idle: !0
        })))
      }
      dispose() {
        for (const kk of this._workerInfos) kk.workerPromise.then((kk => {
          kk.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(kk) {
        this._executeOnIdleWorker(kk) || this._pendingActions.push(kk)
      }
      _executeOnIdleWorker(kk) {
        for (const mk of this._workerInfos)
          if (mk.idle) return this._execute(mk, kk), !0;
        return !1
      }
      _execute(kk, mk) {
        kk.idle = !1, kk.workerPromise.then((Gk => {
          mk(Gk, (() => {
            const mk = this._pendingActions.shift();
            mk ? this._execute(kk, mk) : kk.idle = !0
          }))
        }))
      }
    }
    class xk extends ck {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xk.DefaultOptions;
        super([]), this._maxWorkers = kk, this._createWorkerAsync = mk, this._options = Gk
      }
      push(kk) {
        if (!this._executeOnIdleWorker(kk))
          if (this._workerInfos.length < this._maxWorkers) {
            const mk = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(mk), this._execute(mk, kk)
          } else this._pendingActions.push(kk)
      }
      _execute(kk, mk) {
        kk.timeoutId && (clearTimeout(kk.timeoutId), delete kk.timeoutId), super._execute(kk, ((Gk, Qk) => {
          mk(Gk, (() => {
            Qk(), kk.idle && (kk.timeoutId = setTimeout((() => {
              kk.workerPromise.then((kk => {
                kk.terminate()
              }));
              const mk = this._workerInfos.indexOf(kk); - 1 !== mk && this._workerInfos.splice(mk, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    xk.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var Hk, Jk, dk, Zk = Gk(43628);

    function jk(kk, mk) {
      const Gk = mk?.jsDecoderModule || KTX2DECODER;
      kk && (kk.wasmBaseUrl && (Gk.Transcoder.WasmBaseUrl = kk.wasmBaseUrl), kk.wasmUASTCToASTC && (Gk.LiteTranscoder_UASTC_ASTC.WasmModuleURL = kk.wasmUASTCToASTC), kk.wasmUASTCToBC7 && (Gk.LiteTranscoder_UASTC_BC7.WasmModuleURL = kk.wasmUASTCToBC7), kk.wasmUASTCToRGBA_UNORM && (Gk.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = kk.wasmUASTCToRGBA_UNORM), kk.wasmUASTCToRGBA_SRGB && (Gk.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = kk.wasmUASTCToRGBA_SRGB), kk.wasmUASTCToR8_UNORM && (Gk.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = kk.wasmUASTCToR8_UNORM), kk.wasmUASTCToRG8_UNORM && (Gk.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = kk.wasmUASTCToRG8_UNORM), kk.jsMSCTranscoder && (Gk.MSCTranscoder.JSModuleURL = kk.jsMSCTranscoder), kk.wasmMSCTranscoder && (Gk.MSCTranscoder.WasmModuleURL = kk.wasmMSCTranscoder), kk.wasmZSTDDecoder && (Gk.ZSTDDecoder.WasmModuleURL = kk.wasmZSTDDecoder)), mk && (mk.wasmUASTCToASTC && (Gk.LiteTranscoder_UASTC_ASTC.WasmBinary = mk.wasmUASTCToASTC), mk.wasmUASTCToBC7 && (Gk.LiteTranscoder_UASTC_BC7.WasmBinary = mk.wasmUASTCToBC7), mk.wasmUASTCToRGBA_UNORM && (Gk.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = mk.wasmUASTCToRGBA_UNORM), mk.wasmUASTCToRGBA_SRGB && (Gk.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = mk.wasmUASTCToRGBA_SRGB), mk.wasmUASTCToR8_UNORM && (Gk.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = mk.wasmUASTCToR8_UNORM), mk.wasmUASTCToRG8_UNORM && (Gk.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = mk.wasmUASTCToRG8_UNORM), mk.jsMSCTranscoder && (Gk.MSCTranscoder.JSModule = mk.jsMSCTranscoder), mk.wasmMSCTranscoder && (Gk.MSCTranscoder.WasmBinary = mk.wasmMSCTranscoder), mk.wasmZSTDDecoder && (Gk.ZSTDDecoder.WasmBinary = mk.wasmZSTDDecoder))
    }

    function Mk(kk) {
      let mk;
      "undefined" === typeof kk && "undefined" !== typeof KTX2DECODER && (kk = KTX2DECODER), onmessage = Gk => {
        if (Gk.data) switch (Gk.data.action) {
          case "init": {
            const Qk = Gk.data.urls;
            Qk && (Qk.jsDecoderModule && "undefined" === typeof kk && (importScripts(Qk.jsDecoderModule), kk = KTX2DECODER), jk(Qk)), Gk.data.wasmBinaries && jk(void 0, {
              ...Gk.data.wasmBinaries,
              jsDecoderModule: kk
            }), mk = new kk.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            kk.KTX2Decoder.DefaultDecoderOptions = Gk.data.options;
            break;
          case "decode":
            mk.decode(Gk.data.data, Gk.data.caps, Gk.data.options).then((kk => {
              const mk = [];
              for (let Gk = 0; Gk < kk.mipmaps.length; ++Gk) {
                const Qk = kk.mipmaps[Gk];
                Qk && Qk.data && mk.push(Qk.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: kk
              }, mk)
            })).catch((kk => {
              postMessage({
                action: "decoded",
                success: !1,
                ej: kk
              })
            }))
        }
      }
    }! function(kk) {
      kk[kk.ETC1S = 0] = "ETC1S", kk[kk.UASTC4x4 = 1] = "UASTC4x4", kk[kk.RGBA32 = 2] = "RGBA32"
    }(Hk || (Hk = {})),
    function(kk) {
      kk[kk.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", kk[kk.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", kk[kk.BC7_RGBA = 1] = "BC7_RGBA", kk[kk.BC3_RGBA = 2] = "BC3_RGBA", kk[kk.BC1_RGB = 3] = "BC1_RGB", kk[kk.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", kk[kk.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", kk[kk.ETC2_RGBA = 6] = "ETC2_RGBA", kk[kk.ETC1_RGB = 7] = "ETC1_RGB", kk[kk.RGBA32 = 8] = "RGBA32", kk[kk.R8 = 9] = "R8", kk[kk.RG8 = 10] = "RG8"
    }(Jk || (Jk = {})),
    function(kk) {
      kk[kk.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", kk[kk.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", kk[kk.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", kk[kk.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", kk[kk.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", kk[kk.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", kk[kk.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", kk[kk.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", kk[kk.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", kk[kk.RGBA8Format = 32856] = "RGBA8Format", kk[kk.R8Format = 33321] = "R8Format", kk[kk.RG8Format = 33323] = "RG8Format"
    }(dk || (dk = {}));
    class nk {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(kk) {
        if (nk._WorkerPoolPromise || nk._DecoderModulePromise) return;
        const mk = {
          wasmBaseUrl: Zk.f.ScriptBaseUrl,
          jsDecoderModule: Zk.f.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: Zk.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: Zk.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: Zk.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: Zk.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: Zk.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: Zk.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: Zk.f.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: Zk.f.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: Zk.f.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        kk && "function" === typeof Worker && "undefined" !== typeof URL ? nk._WorkerPoolPromise = new Promise((Gk => {
          const Qk = `${jk}(${Mk})()`,
            hk = URL.createObjectURL(new Blob([Qk], {
              type: "application/javascript"
            }));
          Gk(new xk(kk, (async () => await async function(kk, mk, Gk) {
            return await new Promise(((Qk, hk) => {
              const ck = mk => {
                  kk.removeEventListener("error", ck), kk.removeEventListener("message", xk), hk(mk)
                },
                xk = mk => {
                  "init" === mk.data.action && (kk.removeEventListener("error", ck), kk.removeEventListener("message", xk), Qk(kk))
                };
              kk.addEventListener("error", ck), kk.addEventListener("message", xk), kk.postMessage({
                action: "init",
                urls: Gk,
                wasmBinaries: mk
              })
            }))
          }(new Worker(hk), void 0, mk))))
        })) : "undefined" === typeof nk._KTX2DecoderModule ? nk._DecoderModulePromise = Zk.f.LoadBabylonScriptAsync(mk.jsDecoderModule).then((() => (nk._KTX2DecoderModule = KTX2DECODER, nk._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, nk._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, jk(mk, nk._KTX2DecoderModule), new nk._KTX2DecoderModule.KTX2Decoder))) : (nk._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, nk._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, nk._DecoderModulePromise = Promise.resolve(new nk._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nk.DefaultNumWorkers;
        this._engine = kk;
        const Gk = "object" === typeof mk && mk.workerPool || nk.WorkerPool;
        if (Gk) nk._WorkerPoolPromise = Promise.resolve(Gk);
        else {
          "object" === typeof mk ? nk._KTX2DecoderModule = mk?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (nk._KTX2DecoderModule = KTX2DECODER);
          const kk = "number" === typeof mk ? mk : mk.numWorkers ?? nk.DefaultNumWorkers;
          nk._Initialize(kk)
        }
      }
      async _uploadAsync(kk, mk, Gk) {
        const Qk = await this._decodeAsync(kk, Gk);
        this._createTexture(Qk, mk, Gk)
      }
      async _decodeAsync(kk, mk) {
        const Gk = this._engine.getCaps(),
          Qk = {
            astc: !!Gk.astc,
            bptc: !!Gk.bptc,
            s3tc: !!Gk.s3tc,
            pvrtc: !!Gk.pvrtc,
            etc2: !!Gk.etc2,
            etc1: !!Gk.etc1
          };
        if (nk._WorkerPoolPromise) {
          const Gk = await nk._WorkerPoolPromise;
          return await new Promise(((hk, ck) => {
            Gk.push(((Gk, xk) => {
              const Hk = kk => {
                  Gk.removeEventListener("error", Hk), Gk.removeEventListener("message", Jk), ck(kk), xk()
                },
                Jk = kk => {
                  "decoded" === kk.data.action && (Gk.removeEventListener("error", Hk), Gk.removeEventListener("message", Jk), kk.data.success ? hk(kk.data.decodedData) : ck({
                    message: kk.data.ej
                  }), xk())
                };
              Gk.addEventListener("error", Hk), Gk.addEventListener("message", Jk), Gk.postMessage({
                action: "setDefaultDecoderOptions",
                options: nk.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const dk = new Uint8Array(kk.byteLength);
              dk.set(new Uint8Array(kk.buffer, kk.byteOffset, kk.byteLength)), Gk.postMessage({
                action: "decode",
                data: dk,
                caps: Qk,
                options: mk
              }, [dk.buffer])
            }))
          }))
        }
        if (nk._DecoderModulePromise) {
          const Qk = await nk._DecoderModulePromise;
          return nk.DefaultDecoderOptions.isDirty && (nk._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = nk.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((hk, ck) => {
            Qk.decode(kk, Gk, mk).then((kk => {
              hk(kk)
            })).catch((kk => {
              ck({
                message: kk
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(kk, mk, Gk) {
        if ((kk.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, mk), Gk && (Gk.transcodedFormat = kk.transcodedFormat, Gk.isInGammaSpace = kk.isInGammaSpace, Gk.hasAlpha = kk.hasAlpha, Gk.transcoderName = kk.transcoderName);
        let Qk = !0;
        switch (kk.transcodedFormat) {
          case 32856:
            mk.type = 0, mk.format = 5;
            break;
          case 33321:
            mk.type = 0, mk.format = 6;
            break;
          case 33323:
            mk.type = 0, mk.format = 7;
            break;
          default:
            mk.format = kk.transcodedFormat, Qk = !1
        }
        if (mk._gammaSpace = kk.isInGammaSpace, mk.generateMipMaps = kk.mipmaps.length > 1, mk.width = kk.mipmaps[0].width, mk.height = kk.mipmaps[0].height, kk.errors) throw new Error("KTX2 container - could not transcode the data. " + kk.errors);
        for (let hk = 0; hk < kk.mipmaps.length; ++hk) {
          const Gk = kk.mipmaps[hk];
          if (!Gk || !Gk.data) throw new Error("KTX2 container - could not transcode one of the image");
          Qk ? (mk.width = Gk.width, mk.height = Gk.height, this._engine._uploadDataToTextureDirectly(mk, Gk.data, 0, hk, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(mk, kk.transcodedFormat, Gk.width, Gk.height, Gk.data, 0, hk)
        }
        mk._extension = ".ktx2", mk.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(kk) {
        if (kk.byteLength >= 12) {
          const mk = new Uint8Array(kk.buffer, kk.byteOffset, 12);
          if (171 === mk[0] && 75 === mk[1] && 84 === mk[2] && 88 === mk[3] && 32 === mk[4] && 50 === mk[5] && 48 === mk[6] && 187 === mk[7] && 13 === mk[8] && 10 === mk[9] && 26 === mk[10] && 10 === mk[11]) return !0
        }
        return !1
      }
    }

    function ek(kk) {
      switch (kk) {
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
    nk.URLConfig = {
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
    }, nk.DefaultNumWorkers = nk.GetDefaultNumWorkers(), nk.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(kk) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== kk && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = kk, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(kk) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== kk && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = kk, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(kk) {
        this._forceRGBA !== kk && (this._forceRGBA = kk, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(kk) {
        this._forceR8 !== kk && (this._forceR8 = kk, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(kk) {
        this._forceRG8 !== kk && (this._forceRG8 = kk, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(kk) {
        this._bypassTranscoders !== kk && (this._bypassTranscoders = kk, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const kk = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (kk.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (kk.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (kk.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (kk.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (kk.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (kk.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [Jk.BC1_RGB, Jk.BC3_RGBA],
            yes: {
              transcodeFormat: Jk.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = kk, kk
      }
    };
    class Xk {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(kk, mk, Gk, Qk) {
        if (Array.isArray(kk)) return;
        mk._invertVScale = !mk.invertY;
        const ck = mk.rU(),
          xk = new hk(kk, 6),
          Hk = ek(xk.glInternalFormat);
        null !== Hk ? (mk.format = Hk, mk._useSRGBBuffer = ck._getUseSRGBBuffer(!0, !mk.generateMipMaps), mk._gammaSpace = !0) : mk.format = xk.glInternalFormat;
        const Jk = xk.numberOfMipmapLevels > 1 && mk.generateMipMaps;
        ck._unpackFlipY(!0), xk.uploadLevels(mk, mk.generateMipMaps), mk.width = xk.pixelWidth, mk.height = xk.pixelHeight, ck._setCubeMapTextureParams(mk, Jk, xk.numberOfMipmapLevels - 1), mk.isReady = !0, mk.onLoadedObservable.notifyObservers(mk), mk.onLoadedObservable.clear(), Qk && Qk()
      }
      loadData(kk, mk, Gk, ck) {
        if (hk.IsValid(kk)) {
          mk._invertVScale = !mk.invertY;
          const Qk = new hk(kk, 1),
            ck = ek(Qk.glInternalFormat);
          null !== ck ? (mk.format = ck, mk._useSRGBBuffer = mk.rU()._getUseSRGBBuffer(!0, !mk.generateMipMaps), mk._gammaSpace = !0) : mk.format = Qk.glInternalFormat, Gk(Qk.pixelWidth, Qk.pixelHeight, mk.generateMipMaps, !0, (() => {
            Qk.uploadLevels(mk, mk.generateMipMaps)
          }), Qk.isInvalid)
        } else if (nk.IsValid(kk)) {
          new nk(mk.rU())._uploadAsync(kk, mk, ck).then((() => {
            Gk(mk.width, mk.height, mk.generateMipMaps, !0, (() => {}), !1)
          }), (kk => {
            Qk.c.Warn(`Failed to load KTX2 texture data: ${kk.message}`), Gk(0, 0, !1, !1, (() => {}), !0)
          }))
        } else Qk.c.Error("texture missing KTX identifier"), Gk(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);