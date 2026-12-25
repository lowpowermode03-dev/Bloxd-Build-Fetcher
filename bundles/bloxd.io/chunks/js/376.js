export const id = 376;
export const ids = [376];
export const modules = {
  55065: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      _KTXTextureLoader: () => it
    });
    var kt = Bt(43394);
    class St {
      constructor(tt, rt) {
        if (this.data = tt, this.isInvalid = !1, !St.IsValid(tt)) return this.isInvalid = !0, void kt.d.Error("texture missing KTX identifier");
        const Bt = Uint32Array.BYTES_PER_ELEMENT,
          Nt = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Bt),
          gt = 67305985 === Nt.getUint32(0, !0);
        return this.glType = Nt.getUint32(1 * Bt, gt), this.glTypeSize = Nt.getUint32(2 * Bt, gt), this.glFormat = Nt.getUint32(3 * Bt, gt), this.glInternalFormat = Nt.getUint32(4 * Bt, gt), this.glBaseInternalFormat = Nt.getUint32(5 * Bt, gt), this.pixelWidth = Nt.getUint32(6 * Bt, gt), this.pixelHeight = Nt.getUint32(7 * Bt, gt), this.pixelDepth = Nt.getUint32(8 * Bt, gt), this.numberOfArrayElements = Nt.getUint32(9 * Bt, gt), this.numberOfFaces = Nt.getUint32(10 * Bt, gt), this.numberOfMipmapLevels = Nt.getUint32(11 * Bt, gt), this.bytesOfKeyValueData = Nt.getUint32(12 * Bt, gt), 0 !== this.glType ? (kt.d.Error("only compressed formats currently supported"), void(this.isInvalid = !0)) : (this.numberOfMipmapLevels = Math.max(1, this.numberOfMipmapLevels), 0 === this.pixelHeight || 0 !== this.pixelDepth ? (kt.d.Error("only 2D textures currently supported"), void(this.isInvalid = !0)) : 0 !== this.numberOfArrayElements ? (kt.d.Error("texture arrays not currently supported"), void(this.isInvalid = !0)) : this.numberOfFaces !== rt ? (kt.d.Error("number of faces expected" + rt + ", but found " + this.numberOfFaces), void(this.isInvalid = !0)) : void(this.loadType = St.COMPRESSED_2D))
      }
      uploadLevels(tt, rt) {
        switch (this.loadType) {
          case St.COMPRESSED_2D:
            this._upload2DCompressedLevels(tt, rt);
          case St.TEX_2D:
          case St.COMPRESSED_3D:
          case St.TEX_3D:
        }
      }
      _upload2DCompressedLevels(tt, rt) {
        let Bt = St.HEADER_LEN + this.bytesOfKeyValueData,
          kt = this.pixelWidth,
          Nt = this.pixelHeight;
        const gt = rt ? this.numberOfMipmapLevels : 1;
        for (let St = 0; St < gt; St++) {
          const rt = new Int32Array(this.data.buffer, this.data.byteOffset + Bt, 1)[0];
          Bt += 4;
          for (let gt = 0; gt < this.numberOfFaces; gt++) {
            const Lt = new Uint8Array(this.data.buffer, this.data.byteOffset + Bt, rt);
            tt.eW()._uploadCompressedDataToTextureDirectly(tt, tt.format, kt, Nt, Lt, gt, St), Bt += rt, Bt += 3 - (rt + 3) % 4
          }
          kt = Math.max(1, .5 * kt), Nt = Math.max(1, .5 * Nt)
        }
      }
      static IsValid(tt) {
        if (tt.byteLength >= 12) {
          const rt = new Uint8Array(tt.buffer, tt.byteOffset, 12);
          if (171 === rt[0] && 75 === rt[1] && 84 === rt[2] && 88 === rt[3] && 32 === rt[4] && 49 === rt[5] && 49 === rt[6] && 187 === rt[7] && 13 === rt[8] && 10 === rt[9] && 26 === rt[10] && 10 === rt[11]) return !0
        }
        return !1
      }
    }
    St.HEADER_LEN = 64, St.COMPRESSED_2D = 0, St.COMPRESSED_3D = 1, St.TEX_2D = 2, St.TEX_3D = 3;
    class Nt {
      constructor(tt) {
        this._pendingActions = new Array, this._workerInfos = tt.map((tt => ({
          workerPromise: Promise.resolve(tt),
          idle: !0
        })))
      }
      dispose() {
        for (const tt of this._workerInfos) tt.workerPromise.then((tt => {
          tt.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(tt) {
        this._executeOnIdleWorker(tt) || this._pendingActions.push(tt)
      }
      _executeOnIdleWorker(tt) {
        for (const rt of this._workerInfos)
          if (rt.idle) return this._execute(rt, tt), !0;
        return !1
      }
      _execute(tt, rt) {
        tt.idle = !1, tt.workerPromise.then((Bt => {
          rt(Bt, (() => {
            const rt = this._pendingActions.shift();
            rt ? this._execute(tt, rt) : tt.idle = !0
          }))
        }))
      }
    }
    class gt extends Nt {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gt.DefaultOptions;
        super([]), this._maxWorkers = tt, this._createWorkerAsync = rt, this._options = Bt
      }
      push(tt) {
        if (!this._executeOnIdleWorker(tt))
          if (this._workerInfos.length < this._maxWorkers) {
            const rt = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(rt), this._execute(rt, tt)
          } else this._pendingActions.push(tt)
      }
      _execute(tt, rt) {
        tt.timeoutId && (clearTimeout(tt.timeoutId), delete tt.timeoutId), super._execute(tt, ((Bt, kt) => {
          rt(Bt, (() => {
            kt(), tt.idle && (tt.timeoutId = setTimeout((() => {
              tt.workerPromise.then((tt => {
                tt.terminate()
              }));
              const rt = this._workerInfos.indexOf(tt); - 1 !== rt && this._workerInfos.splice(rt, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    gt.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    };
    var Lt, Yt, Dt, dt = Bt(43616);

    function xt(tt, rt) {
      const Bt = rt?.jsDecoderModule || KTX2DECODER;
      tt && (tt.wasmBaseUrl && (Bt.Transcoder.WasmBaseUrl = tt.wasmBaseUrl), tt.wasmUASTCToASTC && (Bt.LiteTranscoder_UASTC_ASTC.WasmModuleURL = tt.wasmUASTCToASTC), tt.wasmUASTCToBC7 && (Bt.LiteTranscoder_UASTC_BC7.WasmModuleURL = tt.wasmUASTCToBC7), tt.wasmUASTCToRGBA_UNORM && (Bt.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL = tt.wasmUASTCToRGBA_UNORM), tt.wasmUASTCToRGBA_SRGB && (Bt.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL = tt.wasmUASTCToRGBA_SRGB), tt.wasmUASTCToR8_UNORM && (Bt.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL = tt.wasmUASTCToR8_UNORM), tt.wasmUASTCToRG8_UNORM && (Bt.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL = tt.wasmUASTCToRG8_UNORM), tt.jsMSCTranscoder && (Bt.MSCTranscoder.JSModuleURL = tt.jsMSCTranscoder), tt.wasmMSCTranscoder && (Bt.MSCTranscoder.WasmModuleURL = tt.wasmMSCTranscoder), tt.wasmZSTDDecoder && (Bt.ZSTDDecoder.WasmModuleURL = tt.wasmZSTDDecoder)), rt && (rt.wasmUASTCToASTC && (Bt.LiteTranscoder_UASTC_ASTC.WasmBinary = rt.wasmUASTCToASTC), rt.wasmUASTCToBC7 && (Bt.LiteTranscoder_UASTC_BC7.WasmBinary = rt.wasmUASTCToBC7), rt.wasmUASTCToRGBA_UNORM && (Bt.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary = rt.wasmUASTCToRGBA_UNORM), rt.wasmUASTCToRGBA_SRGB && (Bt.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary = rt.wasmUASTCToRGBA_SRGB), rt.wasmUASTCToR8_UNORM && (Bt.LiteTranscoder_UASTC_R8_UNORM.WasmBinary = rt.wasmUASTCToR8_UNORM), rt.wasmUASTCToRG8_UNORM && (Bt.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary = rt.wasmUASTCToRG8_UNORM), rt.jsMSCTranscoder && (Bt.MSCTranscoder.JSModule = rt.jsMSCTranscoder), rt.wasmMSCTranscoder && (Bt.MSCTranscoder.WasmBinary = rt.wasmMSCTranscoder), rt.wasmZSTDDecoder && (Bt.ZSTDDecoder.WasmBinary = rt.wasmZSTDDecoder))
    }

    function nt(tt) {
      let rt;
      "undefined" === typeof tt && "undefined" !== typeof KTX2DECODER && (tt = KTX2DECODER), onmessage = Bt => {
        if (Bt.data) switch (Bt.data.action) {
          case "init": {
            const kt = Bt.data.urls;
            kt && (kt.jsDecoderModule && "undefined" === typeof tt && (importScripts(kt.jsDecoderModule), tt = KTX2DECODER), xt(kt)), Bt.data.wasmBinaries && xt(void 0, {
              ...Bt.data.wasmBinaries,
              jsDecoderModule: tt
            }), rt = new tt.KTX2Decoder, postMessage({
              action: "init"
            });
            break
          }
          case "setDefaultDecoderOptions":
            tt.KTX2Decoder.DefaultDecoderOptions = Bt.data.options;
            break;
          case "decode":
            rt.decode(Bt.data.data, Bt.data.caps, Bt.data.options).then((tt => {
              const rt = [];
              for (let Bt = 0; Bt < tt.mipmaps.length; ++Bt) {
                const kt = tt.mipmaps[Bt];
                kt && kt.data && rt.push(kt.data.buffer)
              }
              postMessage({
                action: "decoded",
                success: !0,
                decodedData: tt
              }, rt)
            })).catch((tt => {
              postMessage({
                action: "decoded",
                success: !1,
                Lx: tt
              })
            }))
        }
      }
    }! function(tt) {
      tt[tt.ETC1S = 0] = "ETC1S", tt[tt.UASTC4x4 = 1] = "UASTC4x4", tt[tt.RGBA32 = 2] = "RGBA32"
    }(Lt || (Lt = {})),
    function(tt) {
      tt[tt.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", tt[tt.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", tt[tt.BC7_RGBA = 1] = "BC7_RGBA", tt[tt.BC3_RGBA = 2] = "BC3_RGBA", tt[tt.BC1_RGB = 3] = "BC1_RGB", tt[tt.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", tt[tt.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB", tt[tt.ETC2_RGBA = 6] = "ETC2_RGBA", tt[tt.ETC1_RGB = 7] = "ETC1_RGB", tt[tt.RGBA32 = 8] = "RGBA32", tt[tt.R8 = 9] = "R8", tt[tt.RG8 = 10] = "RG8"
    }(Yt || (Yt = {})),
    function(tt) {
      tt[tt.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", tt[tt.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", tt[tt.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", tt[tt.COMPRESSED_RGBA_S3TC_DXT5_EXT = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT", tt[tt.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG", tt[tt.COMPRESSED_RGB_PVRTC_4BPPV1_IMG = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG", tt[tt.COMPRESSED_RGBA8_ETC2_EAC = 37496] = "COMPRESSED_RGBA8_ETC2_EAC", tt[tt.COMPRESSED_RGB8_ETC2 = 37492] = "COMPRESSED_RGB8_ETC2", tt[tt.COMPRESSED_RGB_ETC1_WEBGL = 36196] = "COMPRESSED_RGB_ETC1_WEBGL", tt[tt.RGBA8Format = 32856] = "RGBA8Format", tt[tt.R8Format = 33321] = "R8Format", tt[tt.RG8Format = 33323] = "RG8Format"
    }(Dt || (Dt = {}));
    class Ut {
      static GetDefaultNumWorkers() {
        return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
      }
      static _Initialize(tt) {
        if (Ut._WorkerPoolPromise || Ut._DecoderModulePromise) return;
        const rt = {
          wasmBaseUrl: dt.f.ScriptBaseUrl,
          jsDecoderModule: dt.f.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
          wasmUASTCToASTC: dt.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
          wasmUASTCToBC7: dt.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
          wasmUASTCToRGBA_UNORM: dt.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
          wasmUASTCToRGBA_SRGB: dt.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
          wasmUASTCToR8_UNORM: dt.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
          wasmUASTCToRG8_UNORM: dt.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
          jsMSCTranscoder: dt.f.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
          wasmMSCTranscoder: dt.f.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
          wasmZSTDDecoder: dt.f.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
        };
        tt && "function" === typeof Worker && "undefined" !== typeof URL ? Ut._WorkerPoolPromise = new Promise((Bt => {
          const kt = `${xt}(${nt})()`,
            St = URL.createObjectURL(new Blob([kt], {
              type: "application/javascript"
            }));
          Bt(new gt(tt, (async () => await async function(tt, rt, Bt) {
            return await new Promise(((kt, St) => {
              const Nt = rt => {
                  tt.removeEventListener("error", Nt), tt.removeEventListener("message", gt), St(rt)
                },
                gt = rt => {
                  "init" === rt.data.action && (tt.removeEventListener("error", Nt), tt.removeEventListener("message", gt), kt(tt))
                };
              tt.addEventListener("error", Nt), tt.addEventListener("message", gt), tt.postMessage({
                action: "init",
                urls: Bt,
                wasmBinaries: rt
              })
            }))
          }(new Worker(St), void 0, rt))))
        })) : "undefined" === typeof Ut._KTX2DecoderModule ? Ut._DecoderModulePromise = dt.f.LoadBabylonScriptAsync(rt.jsDecoderModule).then((() => (Ut._KTX2DecoderModule = KTX2DECODER, Ut._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Ut._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, xt(rt, Ut._KTX2DecoderModule), new Ut._KTX2DecoderModule.KTX2Decoder))) : (Ut._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread = !1, Ut._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread = !0, Ut._DecoderModulePromise = Promise.resolve(new Ut._KTX2DecoderModule.KTX2Decoder))
      }
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ut.DefaultNumWorkers;
        this._engine = tt;
        const Bt = "object" === typeof rt && rt.workerPool || Ut.WorkerPool;
        if (Bt) Ut._WorkerPoolPromise = Promise.resolve(Bt);
        else {
          "object" === typeof rt ? Ut._KTX2DecoderModule = rt?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (Ut._KTX2DecoderModule = KTX2DECODER);
          const tt = "number" === typeof rt ? rt : rt.numWorkers ?? Ut.DefaultNumWorkers;
          Ut._Initialize(tt)
        }
      }
      async _uploadAsync(tt, rt, Bt) {
        const kt = await this._decodeAsync(tt, Bt);
        this._createTexture(kt, rt, Bt)
      }
      async _decodeAsync(tt, rt) {
        const Bt = this._engine.getCaps(),
          kt = {
            astc: !!Bt.astc,
            bptc: !!Bt.bptc,
            s3tc: !!Bt.s3tc,
            pvrtc: !!Bt.pvrtc,
            etc2: !!Bt.etc2,
            etc1: !!Bt.etc1
          };
        if (Ut._WorkerPoolPromise) {
          const Bt = await Ut._WorkerPoolPromise;
          return await new Promise(((St, Nt) => {
            Bt.push(((Bt, gt) => {
              const Lt = tt => {
                  Bt.removeEventListener("error", Lt), Bt.removeEventListener("message", Yt), Nt(tt), gt()
                },
                Yt = tt => {
                  "decoded" === tt.data.action && (Bt.removeEventListener("error", Lt), Bt.removeEventListener("message", Yt), tt.data.success ? St(tt.data.decodedData) : Nt({
                    message: tt.data.Lx
                  }), gt())
                };
              Bt.addEventListener("error", Lt), Bt.addEventListener("message", Yt), Bt.postMessage({
                action: "setDefaultDecoderOptions",
                options: Ut.DefaultDecoderOptions._getKTX2DecoderOptions()
              });
              const Dt = new Uint8Array(tt.byteLength);
              Dt.set(new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength)), Bt.postMessage({
                action: "decode",
                data: Dt,
                caps: kt,
                options: rt
              }, [Dt.buffer])
            }))
          }))
        }
        if (Ut._DecoderModulePromise) {
          const kt = await Ut._DecoderModulePromise;
          return Ut.DefaultDecoderOptions.isDirty && (Ut._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Ut.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((St, Nt) => {
            kt.decode(tt, Bt, rt).then((tt => {
              St(tt)
            })).catch((tt => {
              Nt({
                message: tt
              })
            }))
          }))
        }
        throw new Error("KTX2 decoder module is not available")
      }
      _createTexture(tt, rt, Bt) {
        if ((tt.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
        this._engine._bindTextureDirectly(3553, rt), Bt && (Bt.transcodedFormat = tt.transcodedFormat, Bt.isInGammaSpace = tt.isInGammaSpace, Bt.hasAlpha = tt.hasAlpha, Bt.transcoderName = tt.transcoderName);
        let kt = !0;
        switch (tt.transcodedFormat) {
          case 32856:
            rt.type = 0, rt.format = 5;
            break;
          case 33321:
            rt.type = 0, rt.format = 6;
            break;
          case 33323:
            rt.type = 0, rt.format = 7;
            break;
          default:
            rt.format = tt.transcodedFormat, kt = !1
        }
        if (rt._gammaSpace = tt.isInGammaSpace, rt.generateMipMaps = tt.mipmaps.length > 1, rt.width = tt.mipmaps[0].width, rt.height = tt.mipmaps[0].height, tt.errors) throw new Error("KTX2 container - could not transcode the data. " + tt.errors);
        for (let St = 0; St < tt.mipmaps.length; ++St) {
          const Bt = tt.mipmaps[St];
          if (!Bt || !Bt.data) throw new Error("KTX2 container - could not transcode one of the image");
          kt ? (rt.width = Bt.width, rt.height = Bt.height, this._engine._uploadDataToTextureDirectly(rt, Bt.data, 0, St, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(rt, tt.transcodedFormat, Bt.width, Bt.height, Bt.data, 0, St)
        }
        rt._extension = ".ktx2", rt.isReady = !0, this._engine._bindTextureDirectly(3553, null)
      }
      static IsValid(tt) {
        if (tt.byteLength >= 12) {
          const rt = new Uint8Array(tt.buffer, tt.byteOffset, 12);
          if (171 === rt[0] && 75 === rt[1] && 84 === rt[2] && 88 === rt[3] && 32 === rt[4] && 50 === rt[5] && 48 === rt[6] && 187 === rt[7] && 13 === rt[8] && 10 === rt[9] && 26 === rt[10] && 10 === rt[11]) return !0
        }
        return !1
      }
    }

    function Mt(tt) {
      switch (tt) {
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
    Ut.URLConfig = {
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
    }, Ut.DefaultNumWorkers = Ut.GetDefaultNumWorkers(), Ut.DefaultDecoderOptions = new class {
      constructor() {
        this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
      }
      get isDirty() {
        return this._isDirty
      }
      get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
        return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
      }
      set useRGBAIfASTCBC7NotAvailableWhenUASTC(tt) {
        this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== tt && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = tt, this._isDirty = !0)
      }
      get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
        return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
      }
      set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(tt) {
        this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== tt && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = tt, this._isDirty = !0)
      }
      get forceRGBA() {
        return this._forceRGBA
      }
      set forceRGBA(tt) {
        this._forceRGBA !== tt && (this._forceRGBA = tt, this._isDirty = !0)
      }
      get forceR8() {
        return this._forceR8
      }
      set forceR8(tt) {
        this._forceR8 !== tt && (this._forceR8 = tt, this._isDirty = !0)
      }
      get forceRG8() {
        return this._forceRG8
      }
      set forceRG8(tt) {
        this._forceRG8 !== tt && (this._forceRG8 = tt, this._isDirty = !0)
      }
      get bypassTranscoders() {
        return this._bypassTranscoders
      }
      set bypassTranscoders(tt) {
        this._bypassTranscoders !== tt && (this._bypassTranscoders = tt, this._isDirty = !0)
      }
      _getKTX2DecoderOptions() {
        if (!this._isDirty) return this._ktx2DecoderOptions;
        this._isDirty = !1;
        const tt = {};
        return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (tt.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (tt.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (tt.forceR8 = this._forceR8), void 0 !== this._forceRG8 && (tt.forceRG8 = this._forceRG8), void 0 !== this._bypassTranscoders && (tt.bypassTranscoders = this._bypassTranscoders), this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC && (tt.transcodeFormatDecisionTree = {
          UASTC: {
            transcodeFormat: [Yt.BC1_RGB, Yt.BC3_RGBA],
            yes: {
              transcodeFormat: Yt.RGBA32,
              engineFormat: 32856,
              roundToMultiple4: !1
            }
          }
        }), this._ktx2DecoderOptions = tt, tt
      }
    };
    class it {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(tt, rt, Bt, kt) {
        if (Array.isArray(tt)) return;
        rt._invertVScale = !rt.invertY;
        const Nt = rt.eW(),
          gt = new St(tt, 6),
          Lt = Mt(gt.glInternalFormat);
        null !== Lt ? (rt.format = Lt, rt._useSRGBBuffer = Nt._getUseSRGBBuffer(!0, !rt.generateMipMaps), rt._gammaSpace = !0) : rt.format = gt.glInternalFormat;
        const Yt = gt.numberOfMipmapLevels > 1 && rt.generateMipMaps;
        Nt._unpackFlipY(!0), gt.uploadLevels(rt, rt.generateMipMaps), rt.width = gt.pixelWidth, rt.height = gt.pixelHeight, Nt._setCubeMapTextureParams(rt, Yt, gt.numberOfMipmapLevels - 1), rt.isReady = !0, rt.onLoadedObservable.notifyObservers(rt), rt.onLoadedObservable.clear(), kt && kt()
      }
      loadData(tt, rt, Bt, Nt) {
        if (St.IsValid(tt)) {
          rt._invertVScale = !rt.invertY;
          const kt = new St(tt, 1),
            Nt = Mt(kt.glInternalFormat);
          null !== Nt ? (rt.format = Nt, rt._useSRGBBuffer = rt.eW()._getUseSRGBBuffer(!0, !rt.generateMipMaps), rt._gammaSpace = !0) : rt.format = kt.glInternalFormat, Bt(kt.pixelWidth, kt.pixelHeight, rt.generateMipMaps, !0, (() => {
            kt.uploadLevels(rt, rt.generateMipMaps)
          }), kt.isInvalid)
        } else if (Ut.IsValid(tt)) {
          new Ut(rt.eW())._uploadAsync(tt, rt, Nt).then((() => {
            Bt(rt.width, rt.height, rt.generateMipMaps, !0, (() => {}), !1)
          }), (tt => {
            kt.d.Warn(`Failed to load KTX2 texture data: ${tt.message}`), Bt(0, 0, !1, !1, (() => {}), !0)
          }))
        } else kt.d.Error("texture missing KTX identifier"), Bt(0, 0, !1, !1, (() => {}), !0)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);