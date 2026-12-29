export const id = 380;
export const ids = [380];
export const modules = {
  55706: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      _KTXTextureLoader: () => th
    });
    var xh = Bh(43759);
    class Vh {
      constructor(hh, bh) {
        if (this.data = hh, this.isInvalid = !1, !Vh.IsValid(hh)) return this.isInvalid = !0, void xh.c.Error("texture missing KTX identifier");
        const Bh = Uint32Array.BYTES_PER_ELEMENT,
          kh = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Bh),
          Oh = 67305985 === kh.getUint32(0, !0);
        return this.glType = kh.getUint32(1 * Bh, Oh), this.glTypeSize = kh.getUint32(2 * Bh, Oh), this.glFormat = kh.getUint32(3 * Bh, Oh), this.glInternalFormat = kh.getUint32(4 * Bh, Oh), this.glBaseInternalFormat = kh.getUint32(5 * Bh, Oh), this.pixelWidth = kh.getUint32(6 * Bh, Oh), this.pixelHeight = kh.getUint32(7 * Bh, Oh), this.pixelDepth = kh.getUint32(8 * Bh, Oh), this.numberOfArrayElements = kh.getUint32(9 * Bh, Oh), this.numberOfFaces = kh.getUint32(10 * Bh, Oh), this.numberOfMipmapLevels = kh.getUint32(11 * Bh, Oh), this.bytesOfKeyValueData = kh.getUint32(12 * Bh, Oh), 0 !== this.glType ? (xh.c.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (xh.c.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (xh.c.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== bh ? (xh.c.Error("number of faces expected" + bh + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = Vh.COMPRESSED_2D))
      }
      uploadLevels(hh, bh) {
        switch (this.loadType) {
          case Vh.COMPRESSED_2D:
            this._upload2DCompressedLevels(hh, bh);
          case Vh.TEX_2D:
          case Vh.COMPRESSED_3D:
          case Vh.TEX_3D:
        }
      }
      _upload2DCompressedLevels(hh, bh) {
        let Bh = Vh.HEADER_LEN + this.bytesOfKeyValueData,
          xh = this.pixelWidth,
          kh = this.pixelHeight;
        const Oh = bh ? this.numberOfMipmapLevels : 1;
        for (let Vh = 0; Vh < Oh; Vh++) {
          const bh = new Int32Array(this.data.buffer, this.data.byteOffset + Bh, 1)[0];
          Bh += 4;
          for (let Oh = 0; Oh < this.numberOfFaces; Oh++) {
            const vh = new Uint8Array(this.data.buffer, this.data.byteOffset + Bh, bh);
            hh.NK()._uploadCompressedDataToTextureDirectly(hh, hh.format, xh, kh, vh, Oh, Vh), Bh += bh, Bh += 3 - (bh + 3) % 4
          }
          xh = Math.max(1, .5 * xh), kh = Math.max(1, .5 * kh)
        }
      }
      static IsValid(hh) {
        if (hh.byteLength >= 12) {
          const bh = new Uint8Array(hh.buffer, hh.byteOffset, 12);
          if (171 === bh[0] && 75 === bh[1] && 84 === bh[2] && 88 === bh[3] && 32 === bh[4] && 49 === bh[5] && 49 === bh[6] && 187 === bh[7] && 13 === bh[8] && 10 === bh[9] && 26 === bh[10] && 10 === bh[11]) return !0
        }
        return !1
      }
    }
    Vh.HEADER_LEN = 64, Vh.COMPRESSED_2D = 0, Vh.COMPRESSED_3D = 1, Vh.TEX_2D = 2, Vh.TEX_3D = 3;
    class kh {
      constructor(hh) {
        this._pendingActions = new Array, this._workerInfos = hh.map((hh => ({
          workerPromise: Promise.resolve(hh),
          idle: !0
        })))
      }
      dispose() {
        for (const hh of this._workerInfos) hh.workerPromise.then((hh => {
          hh.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(hh) {
        this._executeOnIdleWorker(hh) || this._pendingActions.push(hh)
      }
      _executeOnIdleWorker(hh) {
        for (const bh of this._workerInfos)
          if (bh.idle) return this._execute(bh, hh), !0;
        return !1
      }
      _execute(hh, bh) {
        hh.idle = !1, hh.workerPromise.then((Bh => {
          bh(Bh, (() => {
            const bh = this._pendingActions.shift();
            bh ? this._execute(hh, bh) : hh.idle = !0
          }))
        }))
      }
    }
    class Oh extends kh {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Oh.DefaultOptions;
        super([]), this._maxWorkers = hh, this._createWorkerAsync = bh, this._options = Bh
      }
      push(hh) {
        if (!this._executeOnIdleWorker(hh))
          if (this._workerInfos.length < this._maxWorkers) {
            const bh = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(bh), this._execute(bh, hh)
          } else this._pendingActions.push(hh)
      }
      _execute(hh, bh) {
        hh.timeoutId && (clearTimeout(hh.timeoutId), delete hh.timeoutId), super._execute(hh, ((Bh, xh) => {
          bh(Bh, (() => {
            xh(), hh.idle && (hh.timeoutId = setTimeout((() => {
              hh.workerPromise.then((hh => {
                hh.terminate()
              }));
              const bh = this._workerInfos.indexOf(hh); - 1 !== bh && this._workerInfos.splice(bh, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    Oh.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var vh, Zh, Rh, nh = Bh(43999);

    function oh(hh, bh) {
      const Bh = bh?.jsDecoderModule || KTX2DECODER;
      hh && (hh.wasmBaseUrl && (Bh.Transcoder.WasmBaseUrl = hh.wasmBaseUrl), hh.wasmUASTCToASTC && (Bh.LiteTranscoder_UASTC_ASTC.WasmModuleURL = hh.wasmUASTCToASTC), hh.wasmUASTCToBC7 && (Bh.LiteTranscoder_UASTC_BC7.WasmModuleURL = hh.wasmUASTCToBC7), hh.wasmUASTCToRGBA_UNORM && (Bh.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = hh.wasmUASTCToRGBA_UNORM), hh.wasmUASTCToRGBA_SRGB && (Bh.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = hh.wasmUASTCToRGBA_SRGB), hh.wasmUASTCToR8_UNORM && (Bh.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = hh.wasmUASTCToR8_UNORM), hh.wasmUASTCToRG8_UNORM && (Bh.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = hh.wasmUASTCToRG8_UNORM), hh.jsMSCTranscoder && (Bh.MSCTranscoder.JSModuleURL = hh.jsMSCTranscoder), hh.wasmMSCTranscoder && (Bh.MSCTranscoder.WasmModuleURL = hh.wasmMSCTranscoder), hh.wasmZSTDDecoder && (Bh.ZSTDDecoder.WasmModuleURL = hh.wasmZSTDDecoder)), bh && (bh.wasmUASTCToASTC && (Bh.LiteTranscoder_UASTC_ASTC.WasmBinary = bh.wasmUASTCToASTC), bh.wasmUASTCToBC7 && (Bh.LiteTranscoder_UASTC_BC7.WasmBinary = bh.wasmUASTCToBC7), bh.wasmUASTCToRGBA_UNORM && (Bh.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = bh.wasmUASTCToRGBA_UNORM), bh.wasmUASTCToRGBA_SRGB && (Bh.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = bh.wasmUASTCToRGBA_SRGB), bh.wasmUASTCToR8_UNORM && (Bh.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = bh.wasmUASTCToR8_UNORM), bh.wasmUASTCToRG8_UNORM && (Bh.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = bh.wasmUASTCToRG8_UNORM), bh.jsMSCTranscoder && (Bh.MSCTranscoder.JSModule = bh.jsMSCTranscoder), bh.wasmMSCTranscoder && (Bh.MSCTranscoder.WasmBinary = bh.wasmMSCTranscoder), bh.wasmZSTDDecoder && (Bh.ZSTDDecoder.WasmBinary = bh.wasmZSTDDecoder))
    }

    function Wh(hh) {
      let bh;
      "undefined" === typeof hh && "undefined" !== typeof KTX2DECODER && (hh = KTX2DECODER), onmessage = Bh => {
        if (Bh.data) switch (Bh.data.action) {
          case "init": {
            const xh = Bh.data.urls;
            xh && (xh.jsDecoderModule && "undefined" === typeof hh && (importScripts(xh.jsDecoderModule), hh = KTX2DECODER), oh(xh)), Bh.data.wasmBinaries && oh(void 0, {
              ...Bh.data.wasmBinaries,
              jsDecoderModule: hh
            }), bh = new hh.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            hh.KTX2Decoder.DefaultDecoderOptions = Bh.data.options;
            break;
          case "decode":
            bh.decode(Bh.data.data, Bh.data.caps, Bh.data.options).then((hh => {
              const bh = [];
              for (let Bh = 0; Bh < hh.mipmaps.length; ++Bh) {
                const xh = hh.mipmaps[Bh];
                xh && xh.data && bh.push(xh.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: hh
              }, bh)
            })).catch((hh => {
              postMessage({
                action: "decoded",
                success: !1,
                kv: hh
              })
            }))
        }
      }
    }! function(hh) {
      hh[hh.ETC1S = 0] = "ETC1S", hh[hh.UASTC4x4 = 1] = "UASTC4x4", hh[hh.RGBA32 = 2] = "RGBA32"
    }(vh || (vh = {})),
    function(hh) {
      hh[hh.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", hh[hh.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", hh[hh.BC7_RGBA = 1] = "BC7_RGBA", hh[hh.BC3_RGBA = 2] = "BC3_RGBA", hh[hh.BC1_RGB = 3] = "BC1_RGB", hh[hh.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", hh[hh.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", hh[hh.ETC2_RGBA = 6] = "ETC2_RGBA", hh[hh.ETC1_RGB = 7] = "ETC1_RGB", hh[hh.RGBA32 = 8] = "RGBA32", hh[hh.R8 = 9] = "R8", hh[hh.RG8 = 10] = "RG8"
    }(Zh || (Zh = {})),
    function(hh) {
      hh[hh.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", hh[hh.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", hh[hh.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", hh[hh.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", hh[hh.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", hh[hh.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", hh[hh.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", hh[hh.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", hh[hh.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", hh[hh.RGBA8Format = 32856] = "RGBA8Format", hh[hh.R8Format = 33321] = "R8Format", hh[hh.RG8Format = 33323] = "RG8Format"
    }(Rh || (Rh = {}));
    class Th {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(hh) {
        if (Th._WorkerPoolPromise || Th._DecoderModulePromise) return;
        const bh = {
          wasmBaseUrl: nh.h.ScriptBaseUrl,
          jsDecoderModule: nh.h.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: nh.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: nh.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: nh.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: nh.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: nh.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: nh.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: nh.h.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: nh.h.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: nh.h.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        hh && "function" === typeof Worker && "undefined" !== typeof URL ? Th._WorkerPoolPromise = new Promise((Bh => {
          const xh = `${oh}(${Wh})()`,
            Vh = URL.createObjectURL(new Blob([xh], {
              type: "application/javascript"
            }));
          Bh(new Oh(hh, (async () => await async function(hh, bh, Bh) {
            return await new Promise(((xh, Vh) => {
              const kh = bh => {
                  hh.removeEventListener("error", kh), hh.removeEventListener("message", Oh), Vh(bh)
                },
                Oh = bh => {
                  "init" === bh.data.action && (hh.removeEventListener("error", kh), hh.removeEventListener("message", Oh), xh(hh))
                };
              hh.addEventListener("error", kh), hh.addEventListener("message", Oh), hh.postMessage({
                action: "init",
                urls: Bh,
                wasmBinaries: bh
              })
            }))
          }(new Worker(Vh), void 0, bh))))
        })) : "undefined" === typeof Th._KTX2DecoderModule ? Th._DecoderModulePromise = nh.h.LoadBabylonScriptAsync(bh.jsDecoderModule).then((() => (Th._KTX2DecoderModule = KTX2DECODER, Th._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Th._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, oh(bh, Th._KTX2DecoderModule), new Th._KTX2DecoderModule.KTX2Decoder))) : (Th._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Th._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Th._DecoderModulePromise = Promise.resolve(new Th._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Th.DefaultNumWorkers;
        this._engine = hh;
        const Bh = "object" === typeof bh && bh.workerPool || Th.WorkerPool;
        if (Bh) Th._WorkerPoolPromise = Promise.resolve(Bh);
        else {
          "object" === typeof bh ? Th._KTX2DecoderModule = bh?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (Th._KTX2DecoderModule = KTX2DECODER);
          const hh = "number" === typeof bh ? bh : bh.numWorkers ?? Th.DefaultNumWorkers;
          Th._Initialize(hh)
        }
      }
      async _uploadAsync(hh, bh, Bh) {
        const xh = await this._decodeAsync(hh, Bh);
        this._createTexture(xh, bh, Bh)
      }
      async _decodeAsync(hh, bh) {
        const Bh = this._engine.getCaps(),
          xh = {
            astc: !!Bh.astc,
            bptc: !!Bh.bptc,
            s3tc: !!Bh.s3tc,
            pvrtc: !!Bh.pvrtc,
            etc2: !!Bh.etc2,
            etc1: !!Bh.etc1
          };
        if (Th._WorkerPoolPromise) {
          const Bh = await Th._WorkerPoolPromise;
          return await new Promise(((Vh, kh) => {
            Bh.push(((Bh, Oh) => {
              const vh = hh => {
                  Bh.removeEventListener("error", vh), Bh.removeEventListener("message", Zh), kh(hh), Oh()
                },
                Zh = hh => {
                  "decoded" === hh.data.action && (Bh.removeEventListener("error", vh), Bh.removeEventListener("message", Zh), hh.data.success ? Vh(hh.data.decodedData) : kh({
                    message: hh.data.kv
                  }), Oh())
                };
              Bh.addEventListener("error", vh), Bh.addEventListener("message", Zh), Bh.postMessage({
                action: "setDefaultDecoderOptions",
                options: Th.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const Rh = new Uint8Array(hh.byteLength);
              Rh.set(new Uint8Array(hh.buffer, hh.byteOffset, hh.byteLength)), Bh.postMessage({
                action: "decode",
                data: Rh,
                caps: xh,
                options: bh
              }, [Rh.buffer])
            }))
          }))
        }
        if (Th._DecoderModulePromise) {
          const xh = await Th._DecoderModulePromise;
          return Th.DefaultDecoderOptions.isDirty && (Th._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Th.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((Vh, kh) => {
            xh.decode(hh, Bh, bh).then((hh => {
              Vh(hh)
            })).catch((hh => {
              kh({
                message: hh
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(hh, bh, Bh) {
        if ((hh.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, bh), Bh && (Bh.transcodedFormat = hh.transcodedFormat, Bh.isInGammaSpace = hh.isInGammaSpace, Bh.hasAlpha = hh.hasAlpha, Bh.transcoderName = hh.transcoderName);
        let xh = !0;
        switch (hh.transcodedFormat) {
          case 32856:
            bh.type = 0, bh.format = 5;
            break;
          case 33321:
            bh.type = 0, bh.format = 6;
            break;
          case 33323:
            bh.type = 0, bh.format = 7;
            break;
          default:
            bh.format = hh.transcodedFormat, xh = !1
        }
        if (bh._gammaSpace = hh.isInGammaSpace, bh.generateMipMaps = hh.mipmaps.length > 1, bh.width = hh.mipmaps[0].width, bh.height = hh.mipmaps[0].height, hh.errors) throw new Error("KTX2 container - could not transcode the data. " + hh.errors);
        for (let Vh = 0; Vh < hh.mipmaps.length; ++Vh) {
          const Bh = hh.mipmaps[Vh];
          if (!Bh || !Bh.data) throw new Error("KTX2 container - could not transcode one of the image");
          xh ? (bh.width = Bh.width, bh.height = Bh.height, this._engine._uploadDataToTextureDirectly(bh, Bh.data, 0, Vh, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(bh, hh.transcodedFormat, Bh.width, Bh.height, Bh.data, 0, Vh)
        }
        bh._extension = ".ktx2", bh.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(hh) {
        if (hh.byteLength >= 12) {
          const bh = new Uint8Array(hh.buffer, hh.byteOffset, 12);
          if (171 === bh[0] && 75 === bh[1] && 84 === bh[2] && 88 === bh[3] && 32 === bh[4] && 50 === bh[5] && 48 === bh[6] && 187 === bh[7] && 13 === bh[8] && 10 === bh[9] && 26 === bh[10] && 10 === bh[11]) return !0
        }
        return !1
      }
    }

    function Hh(hh) {
      switch (hh) {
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
    Th.URLConfig = {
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
    }, Th.DefaultNumWorkers = Th.GetDefaultNumWorkers(), Th.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(hh) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== hh && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = hh, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(hh) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== hh && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = hh, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(hh) {
        this._forceRGBA !== hh && (this._forceRGBA = hh, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(hh) {
        this._forceR8 !== hh && (this._forceR8 = hh, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(hh) {
        this._forceRG8 !== hh && (this._forceRG8 = hh, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(hh) {
        this._bypassTranscoders !== hh && (this._bypassTranscoders = hh, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const hh = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (hh.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (hh.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (hh.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (hh.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (hh.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (hh.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [Zh.BC1_RGB, Zh.BC3_RGBA],
            yes: {
              transcodeFormat: Zh.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = hh, hh
      }
    };
    class th {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(hh, bh, Bh, xh) {
        if (Array.isArray(hh)) return;
        bh._invertVScale = !bh.invertY;
        const kh = bh.NK(),
          Oh = new Vh(hh, 6),
          vh = Hh(Oh.glInternalFormat);
        null !== vh ? (bh.format = vh, bh._useSRGBBuffer = kh._getUseSRGBBuffer(!0, !bh.generateMipMaps), bh._gammaSpace = !0) : bh.format = Oh.glInternalFormat;
        const Zh = Oh.numberOfMipmapLevels > 1 && bh.generateMipMaps;
        kh._unpackFlipY(!0), Oh.uploadLevels(bh, bh.generateMipMaps), bh.width = Oh.pixelWidth, bh.height = Oh.pixelHeight, kh._setCubeMapTextureParams(bh, Zh, Oh.numberOfMipmapLevels - 1), bh.isReady = !0, bh.onLoadedObservable.notifyObservers(bh), bh.onLoadedObservable.clear(), xh && xh()
      }
      loadData(hh, bh, Bh, kh) {
        if (Vh.IsValid(hh)) {
          bh._invertVScale = !bh.invertY;
          const xh = new Vh(hh, 1),
            kh = Hh(xh.glInternalFormat);
          null !== kh ? (bh.format = kh, bh._useSRGBBuffer = bh.NK()._getUseSRGBBuffer(!0, !bh.generateMipMaps), bh._gammaSpace = !0) : bh.format = xh.glInternalFormat, Bh(xh.pixelWidth, xh.pixelHeight, bh.generateMipMaps, !0, (() => {
            xh.uploadLevels(bh, bh.generateMipMaps)
          }), xh.isInvalid)
        } else if (Th.IsValid(hh)) {
          new Th(bh.NK())._uploadAsync(hh, bh, kh).then((() => {
            Bh(bh.width, bh.height, bh.generateMipMaps, !0, (() => {}), !1)
          }), (hh => {
            xh.c.Warn(`Failed to load KTX2 texture data: ${hh.message}`), Bh(0, 0, !1, !1, (() => {}), !0)
          }))
        } else xh.c.Error("texture missing KTX identifier"), Bh(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);