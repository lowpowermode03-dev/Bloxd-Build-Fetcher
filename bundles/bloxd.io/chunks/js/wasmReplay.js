export const id = 93;
export const ids = [93];
export const modules = {
  65964: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/bloxd_wasm_replay_bg.359553f59dc998c09b49.wasm"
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
  },
  65956: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      BloxdReplayWasmError: () => LC,
      loadReplayModule: () => rC,
      markReplayTrapped: () => CF,
      replayMemoryBytes: () => oC,
      unloadReplayModule: () => AC
    });
    var IC = {};
    zC.r(IC), zC.d(IC, {
      bFC: () => wC,
      Yn: () => BC,
      EC: () => cC,
      default: () => TC,
      initSync: () => hC,
      LC: () => gC,
      e_: () => yC,
      ZFC: () => kC
    });
    class wC {
      __destroy_into_raw() {
        this.__wbg_generation !== vC && nC("bFC");
        const CC = this.__wbg_ptr;
        return this.__wbg_ptr = 0, MC.unregister(this), CC
      }
      free() {
        if (this.__wbg_generation !== vC) return void(this.__wbg_ptr = 0);
        const CC = this.__destroy_into_raw();
        DC.gVKG(CC, 0)
      }
      DFC(CC, FC, zC, IC, wC, cC) {
        this.__wbg_generation !== vC && nC("bFC"), DC.iohF(this.__wbg_ptr, CC, FC, zC, IC, wC, cC)
      }
      close() {
        this.__wbg_generation !== vC && nC("bFC"), DC.F694(this.__wbg_ptr)
      }
      crop(CC, FC) {
        this.__wbg_generation !== vC && nC("bFC"), DC.VLlP(this.__wbg_ptr, CC, FC)
      }
      dFC(CC, FC) {
        this.__wbg_generation !== vC && nC("bFC"), DC.YdGW(this.__wbg_ptr, CC, FC)
      }
      TFC() {
        this.__wbg_generation !== vC && nC("bFC");
        return DC.xOXF(this.__wbg_ptr) >>> 0
      }
      hFC() {
        this.__wbg_generation !== vC && nC("bFC");
        return DC.a4Sx(this.__wbg_ptr) >>> 0
      }
      BFC() {
        this.__wbg_generation !== vC && nC("bFC");
        return DC.Zlbi(this.__wbg_ptr) >>> 0
      }
      XFC() {
        this.__wbg_generation !== vC && nC("bFC");
        return DC.FjR5(this.__wbg_ptr) >>> 0
      }
      qFC(CC, FC) {
        this.__wbg_generation !== vC && nC("bFC"), DC.Nd4F(this.__wbg_ptr, CC, FC)
      }
      constructor() {
        const CC = DC.m6rA();
        return this.__wbg_ptr = CC, this.__wbg_generation = vC, MC.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== vC && nC("bFC"), DC.gaIk(this.__wbg_ptr)
      }
      aFC() {
        this.__wbg_generation !== vC && nC("bFC");
        return DC.PWeR(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== vC && nC("bFC"), DC.zkgl(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== vC && nC("bFC"), DC.u0f8(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== vC && nC("bFC");
        return DC.iCnz(this.__wbg_ptr) >>> 0
      }
      mFC() {
        this.__wbg_generation !== vC && nC("bFC"), DC.yzut(this.__wbg_ptr)
      }
      seek(CC, FC) {
        this.__wbg_generation !== vC && nC("bFC"), DC.A1yy(this.__wbg_ptr, CC, FC)
      }
      lFC(CC) {
        this.__wbg_generation !== vC && nC("bFC"), DC.HHZX(this.__wbg_ptr, CC)
      }
      EFC(CC) {
        this.__wbg_generation !== vC && nC("bFC");
        const FC = aC(CC, DC.mCR5, DC.cnu0),
          zC = uC;
        DC.kBQJ(this.__wbg_ptr, FC, zC)
      }
      uFC(CC, FC) {
        this.__wbg_generation !== vC && nC("bFC");
        const zC = VC(FC, DC.mCR5),
          IC = uC;
        DC.omcX(this.__wbg_ptr, CC, zC, IC)
      }
      QFC(CC, FC) {
        this.__wbg_generation !== vC && nC("bFC"), DC.tXQ5(this.__wbg_ptr, CC, FC)
      }
      LFC(CC) {
        this.__wbg_generation !== vC && nC("bFC"), DC.O4cp(this.__wbg_ptr, CC)
      }
      stage(CC) {
        this.__wbg_generation !== vC && nC("bFC");
        return DC.fxu0(this.__wbg_ptr, CC) >>> 0
      }
      step(CC, FC) {
        this.__wbg_generation !== vC && nC("bFC");
        return DC.irO1(this.__wbg_ptr, CC, FC) >>> 0
      }
    }

    function cC(CC, FC) {
      const zC = aC(CC, DC.mCR5, DC.cnu0),
        IC = uC,
        wC = DC.GQmE(zC, IC, FC);
      if (wC[1]) throw HC(wC[0])
    }

    function gC() {
      DC.rr3v()
    }

    function yC() {
      return DC.PWvm() >>> 0
    }

    function kC() {
      return HC(DC.Bblo())
    }

    function GC() {
      return {
        __proto__: null,
        CNGT: {
          __proto__: null,
          OrsG: function(CC, FC) {
            return NC(Error(JC(CC, FC)))
          },
          FUGU: function() {
            return NC(DC.memory)
          },
          S1kL: function(CC, FC) {
            throw new Error(JC(CC, FC))
          },
          S6Kd: function(CC, FC) {
            console.error(JC(CC, FC))
          },
          jMwh: function() {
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
        FC === vC && void 0 !== DC && CC(zC)
      }))
    }

    function nC(CC) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${CC} was used after its instance was recycled (__wbg_reset)`)
    }
    let MC = pC((CC => DC.gVKG(CC, 1)));

    function NC(CC) {
      WC === PC.length && PC.push(PC.length + 1);
      const FC = WC;
      return WC = PC[FC], PC[FC] = CC, FC
    }

    function iC(CC) {
      CC < 1028 || (PC[CC] = WC, WC = CC)
    }
    let tC = null;

    function JC(CC, FC) {
      return xC(CC >>> 0, FC)
    }
    let fC = null;

    function UC() {
      return null !== fC && 0 !== fC.byteLength || (fC = new Uint8Array(DC.memory.buffer)), fC
    }

    function SC(CC) {
      return PC[CC]
    }
    let PC = new Array(1024).fill(void 0);
    PC.push(void 0, null, !0, !1);
    let WC = PC.length;

    function VC(CC, FC) {
      const zC = FC(8 * CC.length, 8) >>> 0;
      return (null !== tC && 0 !== tC.byteLength || (tC = new Float64Array(DC.memory.buffer)), tC).set(CC, zC / 8), uC = CC.length, zC
    }

    function aC(CC, FC, zC) {
      if (void 0 === zC) {
        const zC = ZC.encode(CC),
          IC = FC(zC.length, 1) >>> 0;
        return UC().subarray(IC, IC + zC.length).set(zC), uC = zC.length, IC
      }
      let IC = CC.length,
        wC = FC(IC, 1) >>> 0;
      const cC = UC();
      let gC = 0;
      for (; gC < IC; gC++) {
        const FC = CC.charCodeAt(gC);
        if (FC > 127) break;
        cC[wC + gC] = FC
      }
      if (gC !== IC) {
        0 !== gC && (CC = CC.slice(gC)), wC = zC(wC, IC, IC = gC + 3 * CC.length, 1) >>> 0;
        const FC = UC().subarray(wC + gC, wC + IC);
        gC += ZC.encodeInto(CC, FC).written, wC = zC(wC, IC, gC, 1) >>> 0
      }
      return uC = gC, wC
    }

    function HC(CC) {
      const FC = SC(CC);
      return iC(CC), FC
    }
    let RC = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    RC.decode();
    const OC = 2146435072;
    let bC = 0;

    function xC(CC, FC) {
      return bC += FC, bC >= OC && (RC = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), RC.decode(), bC = FC), RC.decode(UC().subarray(CC, CC + FC))
    }
    const ZC = new TextEncoder;
    "encodeInto" in ZC || (ZC.encodeInto = function(CC, FC) {
      const zC = ZC.encode(CC);
      return FC.set(zC), {
        read: CC.length,
        written: zC.length
      }
    });
    let EC, QC, DC, uC = 0;

    function qC(CC, FC) {
      return QC = CC, DC = CC.exports, EC = FC, tC = null, fC = null, DC.jtAn(), DC
    }
    async function dC(CC, FC) {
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

    function hC(CC) {
      if (void 0 !== DC) return DC;
      void 0 !== CC && (Object.getPrototypeOf(CC) === Object.prototype ? ({
        module: CC
      } = CC) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const FC = GC();
      CC instanceof WebAssembly.Module || (CC = new WebAssembly.Module(CC));
      return qC(new WebAssembly.Instance(CC, FC), CC)
    }
    async function TC(CC) {
      if (void 0 !== DC) return DC;
      void 0 !== CC && (Object.getPrototypeOf(CC) === Object.prototype ? ({
        module_or_path: CC
      } = CC) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const FC = GC();
      ("string" === typeof CC || "function" === typeof Request && CC instanceof Request || "function" === typeof URL && CC instanceof URL) && (CC = fetch(CC));
      const {
        instance: zC,
        module: IC
      } = await dC(await CC, FC);
      return qC(zC, IC)
    }

    function BC() {
      DC = void 0, QC = void 0, tC = null, fC = null, PC = new Array(1024).fill(void 0), PC.push(void 0, null, !0, !1), WC = PC.length, vC++, MC = pC((CC => DC.gVKG(CC, 1)))
    }
    var XC = zC(4229),
      mC = zC(11352);
    class LC extends Error {
      stage;
      constructor(CC, FC) {
        super((0, XC.t)(CC, FC), {
          cause: FC
        }), this.name = "BloxdReplayWasmError", this.stage = CC
      }
    }
    let lC = null,
      eC = null,
      sC = Promise.resolve(),
      jC = 0,
      KC = null,
      YC = null;

    function rC() {
      if (YC) return Promise.reject(YC);
      if (eC) return eC;
      const CC = jC,
        FC = sC,
        wC = (async () => {
          let wC;
          await FC, lC ??= (0, XC.u)(new zC.U(zC(65964)), (0, mC.e)("bloxd_wasm_replay", "optional"));
          try {
            wC = await lC
          } catch (cC) {
            throw lC = null, new LC((0, XC.C)(cC), cC)
          }
          if (CC !== jC) throw new LC("instantiate", new Error("unloaded while loading"));
          try {
            await TC({
              module_or_path: wC
            })
          } catch (cC) {
            throw BC(), new LC("instantiate", cC)
          }
          if (CC !== jC) throw BC(), new LC("instantiate", new Error("unloaded while loading"));
          return KC = kC(), IC
        })();
      return eC = wC, sC = wC.catch((() => {})), wC.catch((() => {
        eC === wC && (eC = null)
      })), wC
    }

    function AC() {
      YC || FF()
    }

    function oC() {
      return KC?.buffer.byteLength ?? 0
    }

    function CF(CC) {
      return YC || (YC = new LC("call", CC), FF()), YC
    }

    function FF() {
      jC++, BC(), eC = null, KC = null
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);