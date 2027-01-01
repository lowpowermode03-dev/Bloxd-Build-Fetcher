export const id = 92;
export const ids = [92];
export const modules = {
  65951: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/bloxd_wasm_recorder_bg.703ba448ab2c5833518b.wasm"
  },
  65947: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      BloxdRecorderWasmError: () => mC,
      RECORDER_MODULE_ID: () => XC,
      loadRecorderModule: () => eC,
      markRecorderTrapped: () => jC,
      prefetchRecorderModule: () => sC,
      recorderMemoryBytes: () => YC,
      unloadRecorderModule: () => KC
    });
    var IC = {};
    zC.r(IC), zC.d(IC, {
      VFC: () => wC,
      Yn: () => hC,
      EC: () => cC,
      default: () => dC,
      initSync: () => qC,
      LC: () => gC,
      e_: () => yC,
      PFC: () => kC
    });
    class wC {
      __destroy_into_raw() {
        this.__wbg_generation !== vC && nC("VFC");
        const CC = this.__wbg_ptr;
        return this.__wbg_ptr = 0, MC.unregister(this), CC
      }
      free() {
        if (this.__wbg_generation !== vC) return void(this.__wbg_ptr = 0);
        const CC = this.__destroy_into_raw();
        EC.SpQc(CC, 0)
      }
      busy() {
        this.__wbg_generation !== vC && nC("VFC");
        return 0 !== EC.xzxT(this.__wbg_ptr)
      }
      command(CC, FC) {
        this.__wbg_generation !== vC && nC("VFC");
        return 0 !== EC.yuXa(this.__wbg_ptr, CC, FC)
      }
      WFC(CC) {
        this.__wbg_generation !== vC && nC("VFC");
        return EC.ziaN(this.__wbg_ptr, CC) >>> 0
      }
      UFC() {
        this.__wbg_generation !== vC && nC("VFC"), EC.nEza(this.__wbg_ptr)
      }
      fFC() {
        this.__wbg_generation !== vC && nC("VFC");
        return EC.nuzH(this.__wbg_ptr) >>> 0
      }
      JFC() {
        this.__wbg_generation !== vC && nC("VFC");
        return EC.QTFc(this.__wbg_ptr)
      }
      HFC() {
        this.__wbg_generation !== vC && nC("VFC");
        return EC.MHkS(this.__wbg_ptr) >>> 0
      }
      OFC() {
        this.__wbg_generation !== vC && nC("VFC");
        return EC.Dtp6(this.__wbg_ptr) >>> 0
      }
      feed(CC) {
        this.__wbg_generation !== vC && nC("VFC");
        return EC.iXQR(this.__wbg_ptr, CC) >>> 0
      }
      constructor() {
        const CC = EC.DA8h();
        return this.__wbg_ptr = CC, this.__wbg_generation = vC, MC.register(this, this.__wbg_ptr, this), this
      }
      aFC() {
        this.__wbg_generation !== vC && nC("VFC");
        return EC.TW1y(this.__wbg_ptr) >>> 0
      }
      vzC() {
        this.__wbg_generation !== vC && nC("VFC");
        return EC.Tdkg(this.__wbg_ptr) >>> 0
      }
      tFC(CC, FC, zC) {
        this.__wbg_generation !== vC && nC("VFC");
        return 0 !== EC.sHwi(this.__wbg_ptr, CC, FC, zC)
      }
      stage(CC) {
        this.__wbg_generation !== vC && nC("VFC");
        return EC.mOQ6(this.__wbg_ptr, CC) >>> 0
      }
      step() {
        this.__wbg_generation !== vC && nC("VFC");
        return EC.DBjS(this.__wbg_ptr) >>> 0
      }
    }

    function cC(CC, FC) {
      const zC = WC(CC, EC.R6bw, EC.QtDe),
        IC = QC,
        wC = EC.b20S(zC, IC, FC);
      if (wC[1]) throw VC(wC[0])
    }

    function gC() {
      EC.TLtp()
    }

    function yC() {
      return EC.s5km() >>> 0
    }

    function kC() {
      return VC(EC.rWEA())
    }

    function GC() {
      return {
        __proto__: null,
        Y1hl: {
          __proto__: null,
          DwfX: function(CC, FC) {
            return NC(Error(tC(CC, FC)))
          },
          SusK: function() {
            return NC(EC.memory)
          },
          vsIu: function(CC, FC) {
            throw new Error(tC(CC, FC))
          },
          OH0c: function(CC, FC) {
            console.error(tC(CC, FC))
          },
          fSZs: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (wC.prototype[Symbol.dispose] = wC.prototype.free);
    let vC = 0;

    function pC(CC) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const FC = vC;
      return new FinalizationRegistry((zC => {
        FC === vC && void 0 !== EC && CC(zC)
      }))
    }

    function nC(CC) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${CC} was used after its instance was recycled (__wbg_reset)`)
    }
    let MC = pC((CC => EC.SpQc(CC, 1)));

    function NC(CC) {
      PC === SC.length && SC.push(SC.length + 1);
      const FC = PC;
      return PC = SC[FC], SC[FC] = CC, FC
    }

    function iC(CC) {
      CC < 1028 || (SC[CC] = PC, PC = CC)
    }

    function tC(CC, FC) {
      return OC(CC >>> 0, FC)
    }
    let JC = null;

    function fC() {
      return null !== JC && 0 !== JC.byteLength || (JC = new Uint8Array(EC.memory.buffer)), JC
    }

    function UC(CC) {
      return SC[CC]
    }
    let SC = new Array(1024).fill(void 0);
    SC.push(void 0, null, !0, !1);
    let PC = SC.length;

    function WC(CC, FC, zC) {
      if (void 0 === zC) {
        const zC = bC.encode(CC),
          IC = FC(zC.length, 1) >>> 0;
        return fC().subarray(IC, IC + zC.length).set(zC), QC = zC.length, IC
      }
      let IC = CC.length,
        wC = FC(IC, 1) >>> 0;
      const cC = fC();
      let gC = 0;
      for (; gC < IC; gC++) {
        const FC = CC.charCodeAt(gC);
        if (FC > 127) break;
        cC[wC + gC] = FC
      }
      if (gC !== IC) {
        0 !== gC && (CC = CC.slice(gC)), wC = zC(wC, IC, IC = gC + 3 * CC.length, 1) >>> 0;
        const FC = fC().subarray(wC + gC, wC + IC);
        gC += bC.encodeInto(CC, FC).written, wC = zC(wC, IC, gC, 1) >>> 0
      }
      return QC = gC, wC
    }

    function VC(CC) {
      const FC = UC(CC);
      return iC(CC), FC
    }
    let aC = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    aC.decode();
    const HC = 2146435072;
    let RC = 0;

    function OC(CC, FC) {
      return RC += FC, RC >= HC && (aC = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), aC.decode(), RC = FC), aC.decode(fC().subarray(CC, CC + FC))
    }
    const bC = new TextEncoder;
    "encodeInto" in bC || (bC.encodeInto = function(CC, FC) {
      const zC = bC.encode(CC);
      return FC.set(zC), {
        read: CC.length,
        written: zC.length
      }
    });
    let xC, ZC, EC, QC = 0;

    function DC(CC, FC) {
      return ZC = CC, EC = CC.exports, xC = FC, JC = null, EC.Vj1J(), EC
    }
    async function uC(CC, FC) {
      if ("function" === typeof Response && CC instanceof Response) {
        if (!CC.ok) throw new Error(`failed to fetch Wasm: ${CC.status} ${CC.statusText} fetching '${CC.url}'`);
        if ("function" === typeof WebAssembly.instantiateStreaming) try {
          return await WebAssembly.instantiateStreaming(CC, FC)
        } catch (zC) {
          if (! function(CC) {
              switch (CC) {
                case "basic":
                case "cors":
                case "default":
                  return !0
              }
              return !1
            }(CC.type) || "application/wasm" === CC.headers.get("Content-Type")) throw zC;
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", zC)
        }
        const IC = await CC.arrayBuffer();
        return await WebAssembly.instantiate(IC, FC)
      } {
        const zC = await WebAssembly.instantiate(CC, FC);
        return zC instanceof WebAssembly.Instance ? {
          instance: zC,
          module: CC
        } : zC
      }
    }

    function qC(CC) {
      if (void 0 !== EC) return EC;
      void 0 !== CC && (Object.getPrototypeOf(CC) === Object.prototype ? ({
        module: CC
      } = CC) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const FC = GC();
      CC instanceof WebAssembly.Module || (CC = new WebAssembly.Module(CC));
      return DC(new WebAssembly.Instance(CC, FC), CC)
    }
    async function dC(CC) {
      if (void 0 !== EC) return EC;
      void 0 !== CC && (Object.getPrototypeOf(CC) === Object.prototype ? ({
        module_or_path: CC
      } = CC) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const FC = GC();
      ("string" === typeof CC || "function" === typeof Request && CC instanceof Request || "function" === typeof URL && CC instanceof URL) && (CC = fetch(CC));
      const {
        instance: zC,
        module: IC
      } = await uC(await CC, FC);
      return DC(zC, IC)
    }

    function hC() {
      EC = void 0, ZC = void 0, JC = null, SC = new Array(1024).fill(void 0), SC.push(void 0, null, !0, !1), PC = SC.length, vC++, MC = pC((CC => EC.SpQc(CC, 1)))
    }
    var TC = zC(4229),
      BC = zC(11352);
    const XC = 2;
    class mC extends Error {
      stage;
      constructor(CC, FC) {
        super((0, TC.t)(CC, FC), {
          cause: FC
        }), this.name = "BloxdRecorderWasmError", this.stage = CC
      }
    }
    let LC = null;
    const lC = function(CC) {
      let FC = null,
        zC = null,
        IC = null,
        wC = null;
      const cC = async () => {
        let zC = null;
        try {
          return zC = FC ??= (0, TC.u)(CC.url(), (0, BC.e)(CC.name, "optional")), await zC
        } catch (IC) {
          throw FC === zC && (FC = null), CC.error((0, TC.C)(IC), IC)
        }
      };
      return {
        load: () => {
          if (wC) return Promise.reject(wC);
          if (zC) return zC;
          const FC = (async () => {
            const FC = await cC();
            try {
              await CC.init(FC)
            } catch (zC) {
              throw CC.error("instantiate", zC)
            }
            return CC.bindings
          })();
          zC = FC, IC = FC;
          const gC = () => {
            IC === FC && (IC = null)
          };
          return FC.then(gC, (() => {
            gC(), zC === FC && (zC = null)
          })), FC
        },
        prefetch: async () => {
          wC || zC || await cC()
        },
        markTrapped: FC => (wC ??= CC.error("call", FC), wC),
        unload: () => {
          wC || !CC.reset || IC || (CC.reset(), zC = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new zC.U(zC(65951)),
      init: async CC => {
        await dC({
          module_or_path: CC
        }), LC = kC()
      },
      bindings: IC,
      error: (CC, FC) => new mC(CC, FC),
      reset: () => {
        hC(), LC = null
      }
    });

    function eC() {
      return lC.load()
    }

    function sC() {
      return lC.prefetch()
    }

    function jC(CC) {
      return lC.markTrapped(CC)
    }

    function KC() {
      lC.unload()
    }

    function YC() {
      return LC?.buffer.byteLength ?? 0
    }
  },
  11352: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC
    });
    var IC = zC(4229);
    const wC = {
      bloxd_wasm: () => "aeeaeaa597b200ee14b600391feefdfa9da87a7e3535dd5c581fa3febfe43892",
      bloxd_wasm_client: () => "d0c1e52cb534ac51de760c990dde6cf5a74244de2e228cc5a3a05c29ef7dc430",
      bloxd_wasm_workers: () => "735ae4efbba45215ea74f42cdb17e3708882aebbca40ff3482932acce2c214d4",
      bloxd_wasm_models: () => "13418edd6d8e412fea48baf002bf5b9b5f1c75cde18a1d14a3cc6edd42113c83",
      bloxd_wasm_webgpu: () => "6204341f4722b299297a9c59c13c483cd650379f51a99545da4beb595f1250ca",
      bloxd_wasm_webgl: () => "98707d5493f3445dec59f4e7027bc66e0ce50fbf4559f3e50680169255dab261",
      bloxd_wasm_webgl1: () => "3e314163de91428b6236f0ce05d724bc446277b69c37113f8c5ef85c6740f4fb",
      bloxd_wasm_replay: () => "16b9a0b5fa0f19299fb41e5dc8f94f75946b903b9f187d0a3aaf507fb916817b",
      bloxd_wasm_recorder: () => "b296d003195b9603696cca9cfa7792818833d76adff504076e1a92a0cfde6d74",
      bloxd_wasm_anim: () => "07b8e182a189145d76dcf96b16afcc52898db48deac969917376a188e0db4ef4",
      bloxd_wasm_textures: () => "6c5ff4a856f656f6ebe588cba1c900a1c2b004962dc0488747674013958f0528",
      bloxd_wasm_shader_pack: () => "634cb6fc7731215775dc40383dc153328ca9487336512a3f152da895bac9207a"
    };
    var cC = zC(8458);

    function gC(CC, FC) {
      const zC = Object.prototype.hasOwnProperty.call(wC, CC) ? wC[CC]() : void 0;
      if (void 0 !== zC) return {
        sha256: zC,
        onMismatch: () => {
          (0, cC.o)(CC, FC)
        },
        onReloaded: () => {
          (0, cC.o)(CC, "reload")
        }
      };
      throw new IC.f(`${CC} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);