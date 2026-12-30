export const id = 380;
export const ids = [380];
export const modules = {
  55620: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      _KTXTextureLoader: () => Yw
    });
    var sw = xw(43799);
    class Kw {
      constructor(ww, dw) {
        if (this.data = ww, this.isInvalid = !1, !Kw.IsValid(ww)) return this.isInvalid = !0, void sw.d.Error("texture missing KTX identifier");
        const xw = Uint32Array.BYTES_PER_ELEMENT,
          ow = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * xw),
          vw = 67305985 === ow.getUint32(0, !0);
        return this.glType = ow.getUint32(1 * xw, vw), this.glTypeSize = ow.getUint32(2 * xw, vw), this.glFormat = ow.getUint32(3 * xw, vw), this.glInternalFormat = ow.getUint32(4 * xw, vw), this.glBaseInternalFormat = ow.getUint32(5 * xw, vw), this.pixelWidth = ow.getUint32(6 * xw, vw), this.pixelHeight = ow.getUint32(7 * xw, vw), this.pixelDepth = ow.getUint32(8 * xw, vw), this.numberOfArrayElements = ow.getUint32(9 * xw, vw), this.numberOfFaces = ow.getUint32(10 * xw, vw), this.numberOfMipmapLevels = ow.getUint32(11 * xw, vw), this.bytesOfKeyValueData = ow.getUint32(12 * xw, vw), 0 !== this.glType ? (sw.d.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (sw.d.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (sw.d.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== dw ? (sw.d.Error("number of faces expected" + dw + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = Kw.COMPRESSED_2D))
      }
      uploadLevels(ww, dw) {
        switch (this.loadType) {
          case Kw.COMPRESSED_2D:
            this._upload2DCompressedLevels(ww, dw);
          case Kw.TEX_2D:
          case Kw.COMPRESSED_3D:
          case Kw.TEX_3D:
        }
      }
      _upload2DCompressedLevels(ww, dw) {
        let xw = Kw.HEADER_LEN + this.bytesOfKeyValueData,
          sw = this.pixelWidth,
          ow = this.pixelHeight;
        const vw = dw ? this.numberOfMipmapLevels : 1;
        for (let Kw = 0; Kw < vw; Kw++) {
          const dw = new Int32Array(this.data.buffer, this.data.byteOffset + xw, 1)[0];
          xw += 4;
          for (let vw = 0; vw < this.numberOfFaces; vw++) {
            const Ow = new Uint8Array(this.data.buffer, this.data.byteOffset + xw, dw);
            ww.RY()._uploadCompressedDataToTextureDirectly(ww, ww.format, sw, ow, Ow, vw, Kw), xw += dw, xw += 3 - (dw + 3) % 4
          }
          sw = Math.max(1, .5 * sw), ow = Math.max(1, .5 * ow)
        }
      }
      static IsValid(ww) {
        if (ww.byteLength >= 12) {
          const dw = new Uint8Array(ww.buffer, ww.byteOffset, 12);
          if (171 === dw[0] && 75 === dw[1] && 84 === dw[2] && 88 === dw[3] && 32 === dw[4] && 49 === dw[5] && 49 === dw[6] && 187 === dw[7] && 13 === dw[8] && 10 === dw[9] && 26 === dw[10] && 10 === dw[11]) return !0
        }
        return !1
      }
    }
    Kw.HEADER_LEN = 64, Kw.COMPRESSED_2D = 0, Kw.COMPRESSED_3D = 1, Kw.TEX_2D = 2, Kw.TEX_3D = 3;
    class ow {
      constructor(ww) {
        this._pendingActions = new Array, this._workerInfos = ww.map((ww => ({
          workerPromise: Promise.resolve(ww),
          idle: !0
        })))
      }
      dispose() {
        for (const ww of this._workerInfos) ww.workerPromise.then((ww => {
          ww.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(ww) {
        this._executeOnIdleWorker(ww) || this._pendingActions.push(ww)
      }
      _executeOnIdleWorker(ww) {
        for (const dw of this._workerInfos)
          if (dw.idle) return this._execute(dw, ww), !0;
        return !1
      }
      _execute(ww, dw) {
        ww.idle = !1, ww.workerPromise.then((xw => {
          dw(xw, (() => {
            const dw = this._pendingActions.shift();
            dw ? this._execute(ww, dw) : ww.idle = !0
          }))
        }))
      }
    }
    class vw extends ow {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vw.DefaultOptions;
        super([]), this._maxWorkers = ww, this._createWorkerAsync = dw, this._options = xw
      }
      push(ww) {
        if (!this._executeOnIdleWorker(ww))
          if (this._workerInfos.length < this._maxWorkers) {
            const dw = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(dw), this._execute(dw, ww)
          } else this._pendingActions.push(ww)
      }
      _execute(ww, dw) {
        ww.timeoutId && (clearTimeout(ww.timeoutId), delete ww.timeoutId), super._execute(ww, ((xw, sw) => {
          dw(xw, (() => {
            sw(), ww.idle && (ww.timeoutId = setTimeout((() => {
              ww.workerPromise.then((ww => {
                ww.terminate()
              }));
              const dw = this._workerInfos.indexOf(ww); - 1 !== dw && this._workerInfos.splice(dw, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    vw.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var Ow, Ww, Sw, Cw = xw(44048);

    function Hw(ww, dw) {
      const xw = dw?.jsDecoderModule || KTX2DECODER;
      ww && (ww.wasmBaseUrl && (xw.Transcoder.WasmBaseUrl = ww.wasmBaseUrl), ww.wasmUASTCToASTC && (xw.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ww.wasmUASTCToASTC), ww.wasmUASTCToBC7 && (xw.LiteTranscoder_UASTC_BC7.WasmModuleURL = ww.wasmUASTCToBC7), ww.wasmUASTCToRGBA_UNORM && (xw.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = ww.wasmUASTCToRGBA_UNORM), ww.wasmUASTCToRGBA_SRGB && (xw.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = ww.wasmUASTCToRGBA_SRGB), ww.wasmUASTCToR8_UNORM && (xw.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = ww.wasmUASTCToR8_UNORM), ww.wasmUASTCToRG8_UNORM && (xw.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = ww.wasmUASTCToRG8_UNORM), ww.jsMSCTranscoder && (xw.MSCTranscoder.JSModuleURL = ww.jsMSCTranscoder), ww.wasmMSCTranscoder && (xw.MSCTranscoder.WasmModuleURL = ww.wasmMSCTranscoder), ww.wasmZSTDDecoder && (xw.ZSTDDecoder.WasmModuleURL = ww.wasmZSTDDecoder)), dw && (dw.wasmUASTCToASTC && (xw.LiteTranscoder_UASTC_ASTC.WasmBinary = dw.wasmUASTCToASTC), dw.wasmUASTCToBC7 && (xw.LiteTranscoder_UASTC_BC7.WasmBinary = dw.wasmUASTCToBC7), dw.wasmUASTCToRGBA_UNORM && (xw.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = dw.wasmUASTCToRGBA_UNORM), dw.wasmUASTCToRGBA_SRGB && (xw.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = dw.wasmUASTCToRGBA_SRGB), dw.wasmUASTCToR8_UNORM && (xw.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = dw.wasmUASTCToR8_UNORM), dw.wasmUASTCToRG8_UNORM && (xw.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = dw.wasmUASTCToRG8_UNORM), dw.jsMSCTranscoder && (xw.MSCTranscoder.JSModule = dw.jsMSCTranscoder), dw.wasmMSCTranscoder && (xw.MSCTranscoder.WasmBinary = dw.wasmMSCTranscoder), dw.wasmZSTDDecoder && (xw.ZSTDDecoder.WasmBinary = dw.wasmZSTDDecoder))
    }

    function bw(ww) {
      let dw;
      "undefined" === typeof ww && "undefined" !== typeof KTX2DECODER && (ww = KTX2DECODER), onmessage = xw => {
        if (xw.data) switch (xw.data.action) {
          case "init": {
            const sw = xw.data.urls;
            sw && (sw.jsDecoderModule && "undefined" === typeof ww && (importScripts(sw.jsDecoderModule), ww = KTX2DECODER), Hw(sw)), xw.data.wasmBinaries && Hw(void 0, {
              ...xw.data.wasmBinaries,
              jsDecoderModule: ww
            }), dw = new ww.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            ww.KTX2Decoder.DefaultDecoderOptions = xw.data.options;
            break;
          case "decode":
            dw.decode(xw.data.data, xw.data.caps, xw.data.options).then((ww => {
              const dw = [];
              for (let xw = 0; xw < ww.mipmaps.length; ++xw) {
                const sw = ww.mipmaps[xw];
                sw && sw.data && dw.push(sw.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: ww
              }, dw)
            })).catch((ww => {
              postMessage({
                action: "decoded",
                success: !1,
                yO: ww
              })
            }))
        }
      }
    }! function(ww) {
      ww[ww.ETC1S = 0] = "ETC1S", ww[ww.UASTC4x4 = 1] = "UASTC4x4", ww[ww.RGBA32 = 2] = "RGBA32"
    }(Ow || (Ow = {})),
    function(ww) {
      ww[ww.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", ww[ww.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", ww[ww.BC7_RGBA = 1] = "BC7_RGBA", ww[ww.BC3_RGBA = 2] = "BC3_RGBA", ww[ww.BC1_RGB = 3] = "BC1_RGB", ww[ww.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", ww[ww.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", ww[ww.ETC2_RGBA = 6] = "ETC2_RGBA", ww[ww.ETC1_RGB = 7] = "ETC1_RGB", ww[ww.RGBA32 = 8] = "RGBA32", ww[ww.R8 = 9] = "R8", ww[ww.RG8 = 10] = "RG8"
    }(Ww || (Ww = {})),
    function(ww) {
      ww[ww.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", ww[ww.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", ww[ww.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", ww[ww.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", ww[ww.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", ww[ww.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", ww[ww.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", ww[ww.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", ww[ww.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", ww[ww.RGBA8Format = 32856] = "RGBA8Format", ww[ww.R8Format = 33321] = "R8Format", ww[ww.RG8Format = 33323] = "RG8Format"
    }(Sw || (Sw = {}));
    class mw {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(ww) {
        if (mw._WorkerPoolPromise || mw._DecoderModulePromise) return;
        const dw = {
          wasmBaseUrl: Cw.d.ScriptBaseUrl,
          jsDecoderModule: Cw.d.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: Cw.d.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: Cw.d.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: Cw.d.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: Cw.d.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: Cw.d.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: Cw.d.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: Cw.d.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: Cw.d.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: Cw.d.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        ww && "function" === typeof Worker && "undefined" !== typeof URL ? mw._WorkerPoolPromise = new Promise((xw => {
          const sw = `${Hw}(${bw})()`,
            Kw = URL.createObjectURL(new Blob([sw], {
              type: "application/javascript"
            }));
          xw(new vw(ww, (async () => await async function(ww, dw, xw) {
            return await new Promise(((sw, Kw) => {
              const ow = dw => {
                  ww.removeEventListener("error", ow), ww.removeEventListener("message", vw), Kw(dw)
                },
                vw = dw => {
                  "init" === dw.data.action && (ww.removeEventListener("error", ow), ww.removeEventListener("message", vw), sw(ww))
                };
              ww.addEventListener("error", ow), ww.addEventListener("message", vw), ww.postMessage({
                action: "init",
                urls: xw,
                wasmBinaries: dw
              })
            }))
          }(new Worker(Kw), void 0, dw))))
        })) : "undefined" === typeof mw._KTX2DecoderModule ? mw._DecoderModulePromise = Cw.d.LoadBabylonScriptAsync(dw.jsDecoderModule).then((() => (mw._KTX2DecoderModule = KTX2DECODER, mw._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, mw._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Hw(dw, mw._KTX2DecoderModule), new mw._KTX2DecoderModule.KTX2Decoder))) : (mw._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, mw._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, mw._DecoderModulePromise = Promise.resolve(new mw._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mw.DefaultNumWorkers;
        this._engine = ww;
        const xw = "object" === typeof dw && dw.workerPool || mw.WorkerPool;
        if (xw) mw._WorkerPoolPromise = Promise.resolve(xw);
        else {
          "object" === typeof dw ? mw._KTX2DecoderModule = dw?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (mw._KTX2DecoderModule = KTX2DECODER);
          const ww = "number" === typeof dw ? dw : dw.numWorkers ?? mw.DefaultNumWorkers;
          mw._Initialize(ww)
        }
      }
      async _uploadAsync(ww, dw, xw) {
        const sw = await this._decodeAsync(ww, xw);
        this._createTexture(sw, dw, xw)
      }
      async _decodeAsync(ww, dw) {
        const xw = this._engine.getCaps(),
          sw = {
            astc: !!xw.astc,
            bptc: !!xw.bptc,
            s3tc: !!xw.s3tc,
            pvrtc: !!xw.pvrtc,
            etc2: !!xw.etc2,
            etc1: !!xw.etc1
          };
        if (mw._WorkerPoolPromise) {
          const xw = await mw._WorkerPoolPromise;
          return await new Promise(((Kw, ow) => {
            xw.push(((xw, vw) => {
              const Ow = ww => {
                  xw.removeEventListener("error", Ow), xw.removeEventListener("message", Ww), ow(ww), vw()
                },
                Ww = ww => {
                  "decoded" === ww.data.action && (xw.removeEventListener("error", Ow), xw.removeEventListener("message", Ww), ww.data.success ? Kw(ww.data.decodedData) : ow({
                    message: ww.data.yO
                  }), vw())
                };
              xw.addEventListener("error", Ow), xw.addEventListener("message", Ww), xw.postMessage({
                action: "setDefaultDecoderOptions",
                options: mw.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const Sw = new Uint8Array(ww.byteLength);
              Sw.set(new Uint8Array(ww.buffer, ww.byteOffset, ww.byteLength)), xw.postMessage({
                action: "decode",
                data: Sw,
                caps: sw,
                options: dw
              }, [Sw.buffer])
            }))
          }))
        }
        if (mw._DecoderModulePromise) {
          const sw = await mw._DecoderModulePromise;
          return mw.DefaultDecoderOptions.isDirty && (mw._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = mw.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((Kw, ow) => {
            sw.decode(ww, xw, dw).then((ww => {
              Kw(ww)
            })).catch((ww => {
              ow({
                message: ww
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(ww, dw, xw) {
        if ((ww.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, dw), xw && (xw.transcodedFormat = ww.transcodedFormat, xw.isInGammaSpace = ww.isInGammaSpace, xw.hasAlpha = ww.hasAlpha, xw.transcoderName = ww.transcoderName);
        let sw = !0;
        switch (ww.transcodedFormat) {
          case 32856:
            dw.type = 0, dw.format = 5;
            break;
          case 33321:
            dw.type = 0, dw.format = 6;
            break;
          case 33323:
            dw.type = 0, dw.format = 7;
            break;
          default:
            dw.format = ww.transcodedFormat, sw = !1
        }
        if (dw._gammaSpace = ww.isInGammaSpace, dw.generateMipMaps = ww.mipmaps.length > 1, dw.width = ww.mipmaps[0].width, dw.height = ww.mipmaps[0].height, ww.errors) throw new Error("KTX2 container - could not transcode the data. " + ww.errors);
        for (let Kw = 0; Kw < ww.mipmaps.length; ++Kw) {
          const xw = ww.mipmaps[Kw];
          if (!xw || !xw.data) throw new Error("KTX2 container - could not transcode one of the image");
          sw ? (dw.width = xw.width, dw.height = xw.height, this._engine._uploadDataToTextureDirectly(dw, xw.data, 0, Kw, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(dw, ww.transcodedFormat, xw.width, xw.height, xw.data, 0, Kw)
        }
        dw._extension = ".ktx2", dw.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(ww) {
        if (ww.byteLength >= 12) {
          const dw = new Uint8Array(ww.buffer, ww.byteOffset, 12);
          if (171 === dw[0] && 75 === dw[1] && 84 === dw[2] && 88 === dw[3] && 32 === dw[4] && 50 === dw[5] && 48 === dw[6] && 187 === dw[7] && 13 === dw[8] && 10 === dw[9] && 26 === dw[10] && 10 === dw[11]) return !0
        }
        return !1
      }
    }

    function Dw(ww) {
      switch (ww) {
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
    mw.URLConfig = {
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
    }, mw.DefaultNumWorkers = mw.GetDefaultNumWorkers(), mw.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(ww) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== ww && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = ww, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(ww) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== ww && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = ww, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(ww) {
        this._forceRGBA !== ww && (this._forceRGBA = ww, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(ww) {
        this._forceR8 !== ww && (this._forceR8 = ww, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(ww) {
        this._forceRG8 !== ww && (this._forceRG8 = ww, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(ww) {
        this._bypassTranscoders !== ww && (this._bypassTranscoders = ww, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const ww = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (ww.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (ww.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (ww.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (ww.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (ww.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (ww.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [Ww.BC1_RGB, Ww.BC3_RGBA],
            yes: {
              transcodeFormat: Ww.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = ww, ww
      }
    };
    class Yw {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ww, dw, xw, sw) {
        if (Array.isArray(ww)) return;
        dw._invertVScale = !dw.invertY;
        const ow = dw.RY(),
          vw = new Kw(ww, 6),
          Ow = Dw(vw.glInternalFormat);
        null !== Ow ? (dw.format = Ow, dw._useSRGBBuffer = ow._getUseSRGBBuffer(!0, !dw.generateMipMaps), dw._gammaSpace = !0) : dw.format = vw.glInternalFormat;
        const Ww = vw.numberOfMipmapLevels > 1 && dw.generateMipMaps;
        ow._unpackFlipY(!0), vw.uploadLevels(dw, dw.generateMipMaps), dw.width = vw.pixelWidth, dw.height = vw.pixelHeight, ow._setCubeMapTextureParams(dw, Ww, vw.numberOfMipmapLevels - 1), dw.isReady = !0, dw.onLoadedObservable.notifyObservers(dw), dw.onLoadedObservable.clear(), sw && sw()
      }
      loadData(ww, dw, xw, ow) {
        if (Kw.IsValid(ww)) {
          dw._invertVScale = !dw.invertY;
          const sw = new Kw(ww, 1),
            ow = Dw(sw.glInternalFormat);
          null !== ow ? (dw.format = ow, dw._useSRGBBuffer = dw.RY()._getUseSRGBBuffer(!0, !dw.generateMipMaps), dw._gammaSpace = !0) : dw.format = sw.glInternalFormat, xw(sw.pixelWidth, sw.pixelHeight, dw.generateMipMaps, !0, (() => {
            sw.uploadLevels(dw, dw.generateMipMaps)
          }), sw.isInvalid)
        } else if (mw.IsValid(ww)) {
          new mw(dw.RY())._uploadAsync(ww, dw, ow).then((() => {
            xw(dw.width, dw.height, dw.generateMipMaps, !0, (() => {}), !1)
          }), (ww => {
            sw.d.Warn(`Failed to load KTX2 texture data: ${ww.message}`), xw(0, 0, !1, !1, (() => {}), !0)
          }))
        } else sw.d.Error("texture missing KTX identifier"), xw(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);