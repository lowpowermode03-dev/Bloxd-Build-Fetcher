export const id = 382;
export const ids = [382];
export const modules = {
  55559: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      _KTXTextureLoader: () => Vm
    });
    var am = Qm(43756);
    class Xm {
      constructor(mm, xm) {
        if (this.data = mm, this.isInvalid = !1, !Xm.IsValid(mm)) return this.isInvalid = !0, void am.c.Error("texture missing KTX identifier");
        const Qm = Uint32Array.BYTES_PER_ELEMENT,
          Om = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Qm),
          nm = 67305985 === Om.getUint32(0, !0);
        return this.glType = Om.getUint32(1 * Qm, nm), this.glTypeSize = Om.getUint32(2 * Qm, nm), this.glFormat = Om.getUint32(3 * Qm, nm), this.glInternalFormat = Om.getUint32(4 * Qm, nm), this.glBaseInternalFormat = Om.getUint32(5 * Qm, nm), this.pixelWidth = Om.getUint32(6 * Qm, nm), this.pixelHeight = Om.getUint32(7 * Qm, nm), this.pixelDepth = Om.getUint32(8 * Qm, nm), this.numberOfArrayElements = Om.getUint32(9 * Qm, nm), this.numberOfFaces = Om.getUint32(10 * Qm, nm), this.numberOfMipmapLevels = Om.getUint32(11 * Qm, nm), this.bytesOfKeyValueData = Om.getUint32(12 * Qm, nm), 0 !== this.glType ? (am.c.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (am.c.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (am.c.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== xm ? (am.c.Error("number of faces expected" + xm + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = Xm.COMPRESSED_2D))
      }
      uploadLevels(mm, xm) {
        switch (this.loadType) {
          case Xm.COMPRESSED_2D:
            this._upload2DCompressedLevels(mm, xm);
          case Xm.TEX_2D:
          case Xm.COMPRESSED_3D:
          case Xm.TEX_3D:
        }
      }
      _upload2DCompressedLevels(mm, xm) {
        let Qm = Xm.HEADER_LEN + this.bytesOfKeyValueData,
          am = this.pixelWidth,
          Om = this.pixelHeight;
        const nm = xm ? this.numberOfMipmapLevels : 1;
        for (let Xm = 0; Xm < nm; Xm++) {
          const xm = new Int32Array(this.data.buffer, this.data.byteOffset + Qm, 1)[0];
          Qm += 4;
          for (let nm = 0; nm < this.numberOfFaces; nm++) {
            const gm = new Uint8Array(this.data.buffer, this.data.byteOffset + Qm, xm);
            mm.mD()._uploadCompressedDataToTextureDirectly(mm, mm.format, am, Om, gm, nm, Xm), Qm += xm, Qm += 3 - (xm + 3) % 4
          }
          am = Math.max(1, .5 * am), Om = Math.max(1, .5 * Om)
        }
      }
      static IsValid(mm) {
        if (mm.byteLength >= 12) {
          const xm = new Uint8Array(mm.buffer, mm.byteOffset, 12);
          if (171 === xm[0] && 75 === xm[1] && 84 === xm[2] && 88 === xm[3] && 32 === xm[4] && 49 === xm[5] && 49 === xm[6] && 187 === xm[7] && 13 === xm[8] && 10 === xm[9] && 26 === xm[10] && 10 === xm[11]) return !0
        }
        return !1
      }
    }
    Xm.HEADER_LEN = 64, Xm.COMPRESSED_2D = 0, Xm.COMPRESSED_3D = 1, Xm.TEX_2D = 2, Xm.TEX_3D = 3;
    class Om {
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
        for (const xm of this._workerInfos)
          if (xm.idle) return this._execute(xm, mm), !0;
        return !1
      }
      _execute(mm, xm) {
        mm.idle = !1, mm.workerPromise.then((Qm => {
          xm(Qm, (() => {
            const xm = this._pendingActions.shift();
            xm ? this._execute(mm, xm) : mm.idle = !0
          }))
        }))
      }
    }
    class nm extends Om {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nm.DefaultOptions;
        super([]), this._maxWorkers = mm, this._createWorkerAsync = xm, this._options = Qm
      }
      push(mm) {
        if (!this._executeOnIdleWorker(mm))
          if (this._workerInfos.length < this._maxWorkers) {
            const xm = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(xm), this._execute(xm, mm)
          } else this._pendingActions.push(mm)
      }
      _execute(mm, xm) {
        mm.timeoutId && (clearTimeout(mm.timeoutId), delete mm.timeoutId), super._execute(mm, ((Qm, am) => {
          xm(Qm, (() => {
            am(), mm.idle && (mm.timeoutId = setTimeout((() => {
              mm.workerPromise.then((mm => {
                mm.terminate()
              }));
              const xm = this._workerInfos.indexOf(mm); - 1 !== xm && this._workerInfos.splice(xm, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    nm.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var gm, Ym, cm, Km = Qm(44001);

    function ym(mm, xm) {
      const Qm = xm?.jsDecoderModule || KTX2DECODER;
      mm && (mm.wasmBaseUrl && (Qm.Transcoder.WasmBaseUrl = mm.wasmBaseUrl), mm.wasmUASTCToASTC && (Qm.LiteTranscoder_UASTC_ASTC.WasmModuleURL = mm.wasmUASTCToASTC), mm.wasmUASTCToBC7 && (Qm.LiteTranscoder_UASTC_BC7.WasmModuleURL = mm.wasmUASTCToBC7), mm.wasmUASTCToRGBA_UNORM && (Qm.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = mm.wasmUASTCToRGBA_UNORM), mm.wasmUASTCToRGBA_SRGB && (Qm.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = mm.wasmUASTCToRGBA_SRGB), mm.wasmUASTCToR8_UNORM && (Qm.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = mm.wasmUASTCToR8_UNORM), mm.wasmUASTCToRG8_UNORM && (Qm.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = mm.wasmUASTCToRG8_UNORM), mm.jsMSCTranscoder && (Qm.MSCTranscoder.JSModuleURL = mm.jsMSCTranscoder), mm.wasmMSCTranscoder && (Qm.MSCTranscoder.WasmModuleURL = mm.wasmMSCTranscoder), mm.wasmZSTDDecoder && (Qm.ZSTDDecoder.WasmModuleURL = mm.wasmZSTDDecoder)), xm && (xm.wasmUASTCToASTC && (Qm.LiteTranscoder_UASTC_ASTC.WasmBinary = xm.wasmUASTCToASTC), xm.wasmUASTCToBC7 && (Qm.LiteTranscoder_UASTC_BC7.WasmBinary = xm.wasmUASTCToBC7), xm.wasmUASTCToRGBA_UNORM && (Qm.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = xm.wasmUASTCToRGBA_UNORM), xm.wasmUASTCToRGBA_SRGB && (Qm.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = xm.wasmUASTCToRGBA_SRGB), xm.wasmUASTCToR8_UNORM && (Qm.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = xm.wasmUASTCToR8_UNORM), xm.wasmUASTCToRG8_UNORM && (Qm.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = xm.wasmUASTCToRG8_UNORM), xm.jsMSCTranscoder && (Qm.MSCTranscoder.JSModule = xm.jsMSCTranscoder), xm.wasmMSCTranscoder && (Qm.MSCTranscoder.WasmBinary = xm.wasmMSCTranscoder), xm.wasmZSTDDecoder && (Qm.ZSTDDecoder.WasmBinary = xm.wasmZSTDDecoder))
    }

    function em(mm) {
      let xm;
      "undefined" === typeof mm && "undefined" !== typeof KTX2DECODER && (mm = KTX2DECODER), onmessage = Qm => {
        if (Qm.data) switch (Qm.data.action) {
          case "init": {
            const am = Qm.data.urls;
            am && (am.jsDecoderModule && "undefined" === typeof mm && (importScripts(am.jsDecoderModule), mm = KTX2DECODER), ym(am)), Qm.data.wasmBinaries && ym(void 0, {
              ...Qm.data.wasmBinaries,
              jsDecoderModule: mm
            }), xm = new mm.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            mm.KTX2Decoder.DefaultDecoderOptions = Qm.data.options;
            break;
          case "decode":
            xm.decode(Qm.data.data, Qm.data.caps, Qm.data.options).then((mm => {
              const xm = [];
              for (let Qm = 0; Qm < mm.mipmaps.length; ++Qm) {
                const am = mm.mipmaps[Qm];
                am && am.data && xm.push(am.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: mm
              }, xm)
            })).catch((mm => {
              postMessage({
                action: "decoded",
                success: !1,
                DK: mm
              })
            }))
        }
      }
    }! function(mm) {
      mm[mm.ETC1S = 0] = "ETC1S", mm[mm.UASTC4x4 = 1] = "UASTC4x4", mm[mm.RGBA32 = 2] = "RGBA32"
    }(gm || (gm = {})),
    function(mm) {
      mm[mm.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", mm[mm.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", mm[mm.BC7_RGBA = 1] = "BC7_RGBA", mm[mm.BC3_RGBA = 2] = "BC3_RGBA", mm[mm.BC1_RGB = 3] = "BC1_RGB", mm[mm.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", mm[mm.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", mm[mm.ETC2_RGBA = 6] = "ETC2_RGBA", mm[mm.ETC1_RGB = 7] = "ETC1_RGB", mm[mm.RGBA32 = 8] = "RGBA32", mm[mm.R8 = 9] = "R8", mm[mm.RG8 = 10] = "RG8"
    }(Ym || (Ym = {})),
    function(mm) {
      mm[mm.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", mm[mm.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", mm[mm.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", mm[mm.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", mm[mm.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", mm[mm.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", mm[mm.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", mm[mm.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", mm[mm.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", mm[mm.RGBA8Format = 32856] = "RGBA8Format", mm[mm.R8Format = 33321] = "R8Format", mm[mm.RG8Format = 33323] = "RG8Format"
    }(cm || (cm = {}));
    class Fm {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(mm) {
        if (Fm._WorkerPoolPromise || Fm._DecoderModulePromise) return;
        const xm = {
          wasmBaseUrl: Km.f.ScriptBaseUrl,
          jsDecoderModule: Km.f.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: Km.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: Km.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: Km.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: Km.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: Km.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: Km.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: Km.f.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: Km.f.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: Km.f.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        mm && "function" === typeof Worker && "undefined" !== typeof URL ? Fm._WorkerPoolPromise = new Promise((Qm => {
          const am = `${ym}(${em})()`,
            Xm = URL.createObjectURL(new Blob([am], {
              type: "application/javascript"
            }));
          Qm(new nm(mm, (async () => await async function(mm, xm, Qm) {
            return await new Promise(((am, Xm) => {
              const Om = xm => {
                  mm.removeEventListener("error", Om), mm.removeEventListener("message", nm), Xm(xm)
                },
                nm = xm => {
                  "init" === xm.data.action && (mm.removeEventListener("error", Om), mm.removeEventListener("message", nm), am(mm))
                };
              mm.addEventListener("error", Om), mm.addEventListener("message", nm), mm.postMessage({
                action: "init",
                urls: Qm,
                wasmBinaries: xm
              })
            }))
          }(new Worker(Xm), void 0, xm))))
        })) : "undefined" === typeof Fm._KTX2DecoderModule ? Fm._DecoderModulePromise = Km.f.LoadBabylonScriptAsync(xm.jsDecoderModule).then((() => (Fm._KTX2DecoderModule = KTX2DECODER, Fm._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Fm._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, ym(xm, Fm._KTX2DecoderModule), new Fm._KTX2DecoderModule.KTX2Decoder))) : (Fm._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Fm._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Fm._DecoderModulePromise = Promise.resolve(new Fm._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fm.DefaultNumWorkers;
        this._engine = mm;
        const Qm = "object" === typeof xm && xm.workerPool || Fm.WorkerPool;
        if (Qm) Fm._WorkerPoolPromise = Promise.resolve(Qm);
        else {
          "object" === typeof xm ? Fm._KTX2DecoderModule = xm?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (Fm._KTX2DecoderModule = KTX2DECODER);
          const mm = "number" === typeof xm ? xm : xm.numWorkers ?? Fm.DefaultNumWorkers;
          Fm._Initialize(mm)
        }
      }
      async _uploadAsync(mm, xm, Qm) {
        const am = await this._decodeAsync(mm, Qm);
        this._createTexture(am, xm, Qm)
      }
      async _decodeAsync(mm, xm) {
        const Qm = this._engine.getCaps(),
          am = {
            astc: !!Qm.astc,
            bptc: !!Qm.bptc,
            s3tc: !!Qm.s3tc,
            pvrtc: !!Qm.pvrtc,
            etc2: !!Qm.etc2,
            etc1: !!Qm.etc1
          };
        if (Fm._WorkerPoolPromise) {
          const Qm = await Fm._WorkerPoolPromise;
          return await new Promise(((Xm, Om) => {
            Qm.push(((Qm, nm) => {
              const gm = mm => {
                  Qm.removeEventListener("error", gm), Qm.removeEventListener("message", Ym), Om(mm), nm()
                },
                Ym = mm => {
                  "decoded" === mm.data.action && (Qm.removeEventListener("error", gm), Qm.removeEventListener("message", Ym), mm.data.success ? Xm(mm.data.decodedData) : Om({
                    message: mm.data.DK
                  }), nm())
                };
              Qm.addEventListener("error", gm), Qm.addEventListener("message", Ym), Qm.postMessage({
                action: "setDefaultDecoderOptions",
                options: Fm.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const cm = new Uint8Array(mm.byteLength);
              cm.set(new Uint8Array(mm.buffer, mm.byteOffset, mm.byteLength)), Qm.postMessage({
                action: "decode",
                data: cm,
                caps: am,
                options: xm
              }, [cm.buffer])
            }))
          }))
        }
        if (Fm._DecoderModulePromise) {
          const am = await Fm._DecoderModulePromise;
          return Fm.DefaultDecoderOptions.isDirty && (Fm._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Fm.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((Xm, Om) => {
            am.decode(mm, Qm, xm).then((mm => {
              Xm(mm)
            })).catch((mm => {
              Om({
                message: mm
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(mm, xm, Qm) {
        if ((mm.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, xm), Qm && (Qm.transcodedFormat = mm.transcodedFormat, Qm.isInGammaSpace = mm.isInGammaSpace, Qm.hasAlpha = mm.hasAlpha, Qm.transcoderName = mm.transcoderName);
        let am = !0;
        switch (mm.transcodedFormat) {
          case 32856:
            xm.type = 0, xm.format = 5;
            break;
          case 33321:
            xm.type = 0, xm.format = 6;
            break;
          case 33323:
            xm.type = 0, xm.format = 7;
            break;
          default:
            xm.format = mm.transcodedFormat, am = !1
        }
        if (xm._gammaSpace = mm.isInGammaSpace, xm.generateMipMaps = mm.mipmaps.length > 1, xm.width = mm.mipmaps[0].width, xm.height = mm.mipmaps[0].height, mm.errors) throw new Error("KTX2 container - could not transcode the data. " + mm.errors);
        for (let Xm = 0; Xm < mm.mipmaps.length; ++Xm) {
          const Qm = mm.mipmaps[Xm];
          if (!Qm || !Qm.data) throw new Error("KTX2 container - could not transcode one of the image");
          am ? (xm.width = Qm.width, xm.height = Qm.height, this._engine._uploadDataToTextureDirectly(xm, Qm.data, 0, Xm, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(xm, mm.transcodedFormat, Qm.width, Qm.height, Qm.data, 0, Xm)
        }
        xm._extension = ".ktx2", xm.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(mm) {
        if (mm.byteLength >= 12) {
          const xm = new Uint8Array(mm.buffer, mm.byteOffset, 12);
          if (171 === xm[0] && 75 === xm[1] && 84 === xm[2] && 88 === xm[3] && 32 === xm[4] && 50 === xm[5] && 48 === xm[6] && 187 === xm[7] && 13 === xm[8] && 10 === xm[9] && 26 === xm[10] && 10 === xm[11]) return !0
        }
        return !1
      }
    }

    function bm(mm) {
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
    Fm.URLConfig = {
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
    }, Fm.DefaultNumWorkers = Fm.GetDefaultNumWorkers(), Fm.DefaultDecoderOptions = new class {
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
            transcodeFormat: [Ym.BC1_RGB, Ym.BC3_RGBA],
            yes: {
              transcodeFormat: Ym.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = mm, mm
      }
    };
    class Vm {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(mm, xm, Qm, am) {
        if (Array.isArray(mm)) return;
        xm._invertVScale = !xm.invertY;
        const Om = xm.mD(),
          nm = new Xm(mm, 6),
          gm = bm(nm.glInternalFormat);
        null !== gm ? (xm.format = gm, xm._useSRGBBuffer = Om._getUseSRGBBuffer(!0, !xm.generateMipMaps), xm._gammaSpace = !0) : xm.format = nm.glInternalFormat;
        const Ym = nm.numberOfMipmapLevels > 1 && xm.generateMipMaps;
        Om._unpackFlipY(!0), nm.uploadLevels(xm, xm.generateMipMaps), xm.width = nm.pixelWidth, xm.height = nm.pixelHeight, Om._setCubeMapTextureParams(xm, Ym, nm.numberOfMipmapLevels - 1), xm.isReady = !0, xm.onLoadedObservable.notifyObservers(xm), xm.onLoadedObservable.clear(), am && am()
      }
      loadData(mm, xm, Qm, Om) {
        if (Xm.IsValid(mm)) {
          xm._invertVScale = !xm.invertY;
          const am = new Xm(mm, 1),
            Om = bm(am.glInternalFormat);
          null !== Om ? (xm.format = Om, xm._useSRGBBuffer = xm.mD()._getUseSRGBBuffer(!0, !xm.generateMipMaps), xm._gammaSpace = !0) : xm.format = am.glInternalFormat, Qm(am.pixelWidth, am.pixelHeight, xm.generateMipMaps, !0, (() => {
            am.uploadLevels(xm, xm.generateMipMaps)
          }), am.isInvalid)
        } else if (Fm.IsValid(mm)) {
          new Fm(xm.mD())._uploadAsync(mm, xm, Om).then((() => {
            Qm(xm.width, xm.height, xm.generateMipMaps, !0, (() => {}), !1)
          }), (mm => {
            am.c.Warn(`Failed to load KTX2 texture data: ${mm.message}`), Qm(0, 0, !1, !1, (() => {}), !0)
          }))
        } else am.c.Error("texture missing KTX identifier"), Qm(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);