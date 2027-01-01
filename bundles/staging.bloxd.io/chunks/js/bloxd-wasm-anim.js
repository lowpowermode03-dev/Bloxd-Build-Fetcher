export const id = 4;
export const ids = [4];
export const modules = {
  45998: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/bloxd_wasm_anim_bg.78d79c91b717dbdbcafd.wasm"
  },
  45991: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      BloxdAnimWasmError: () => BC,
      compileAnimationPackInWasm: () => lC
    });
    var IC = {};

    function wC(CC, FC, zC, IC, wC, cC) {
      const gC = PC(CC, EC.Md3T),
        yC = QC,
        kC = PC(FC, EC.Md3T),
        GC = QC,
        pC = PC(zC, EC.Md3T),
        nC = QC,
        MC = PC(IC, EC.Md3T),
        NC = QC,
        iC = PC(wC, EC.Md3T),
        tC = QC;
      var JC = UC(cC) ? 0 : SC(cC, EC.Md3T),
        fC = QC;
      const WC = EC.OX0q(gC, yC, kC, GC, pC, nC, MC, NC, iC, tC, JC, fC);
      if (WC[3]) throw VC(WC[2]);
      var aC = vC(WC[0], WC[1]).slice();
      return EC.in5L(WC[0], 1 * WC[1], 1), aC
    }

    function cC(CC, FC) {
      const zC = WC(CC, EC.Md3T, EC.oXsr),
        IC = QC,
        wC = EC.xH8b(zC, IC, FC);
      if (wC[1]) throw VC(wC[0])
    }

    function gC() {
      EC.drlu()
    }

    function yC() {
      return {
        __proto__: null,
        LRss: {
          __proto__: null,
          Wkqz: function(CC, FC) {
            return kC(Error(MC(CC, FC)))
          },
          lE1T: function(CC, FC) {
            const zC = tC(FC),
              IC = "string" === typeof zC ? zC : void 0;
            var wC = UC(IC) ? 0 : WC(IC, EC.Md3T, EC.oXsr),
              cC = QC;
            nC().setInt32(CC + 4, cC, !0), nC().setInt32(CC + 0, wC, !0)
          },
          VE9R: function(CC, FC) {
            throw new Error(MC(CC, FC))
          },
          NXWx: function(CC, FC) {
            console.error(MC(CC, FC))
          },
          hjdw: function(CC) {
            VC(CC)
          }
        }
      }
    }

    function kC(CC) {
      fC === JC.length && JC.push(JC.length + 1);
      const FC = fC;
      return fC = JC[FC], JC[FC] = CC, FC
    }

    function GC(CC) {
      CC < 1028 || (JC[CC] = fC, fC = CC)
    }

    function vC(CC, FC) {
      return CC >>>= 0, iC().subarray(CC / 1, CC / 1 + FC)
    }
    zC.r(IC), zC.d(IC, {
      gFC: () => wC,
      EC: () => cC,
      default: () => dC,
      initSync: () => qC,
      LC: () => gC
    });
    let pC = null;

    function nC() {
      return null !== pC && pC.buffer === EC.memory.buffer || (pC = new DataView(EC.memory.buffer)), pC
    }

    function MC(CC, FC) {
      return OC(CC >>> 0, FC)
    }
    let NC = null;

    function iC() {
      return null !== NC && 0 !== NC.byteLength || (NC = new Uint8Array(EC.memory.buffer)), NC
    }

    function tC(CC) {
      return JC[CC]
    }
    let JC = new Array(1024).fill(void 0);
    JC.push(void 0, null, !0, !1);
    let fC = JC.length;

    function UC(CC) {
      return void 0 === CC || null === CC
    }

    function SC(CC, FC) {
      const zC = FC(1 * CC.length, 1) >>> 0;
      return iC().set(CC, zC / 1), QC = CC.length, zC
    }

    function PC(CC, FC) {
      const zC = FC(4 * CC.length, 4) >>> 0,
        IC = nC();
      for (let wC = 0; wC < CC.length; wC++) IC.setUint32(zC + 4 * wC, kC(CC[wC]), !0);
      return QC = CC.length, zC
    }

    function WC(CC, FC, zC) {
      if (void 0 === zC) {
        const zC = bC.encode(CC),
          IC = FC(zC.length, 1) >>> 0;
        return iC().subarray(IC, IC + zC.length).set(zC), QC = zC.length, IC
      }
      let IC = CC.length,
        wC = FC(IC, 1) >>> 0;
      const cC = iC();
      let gC = 0;
      for (; gC < IC; gC++) {
        const FC = CC.charCodeAt(gC);
        if (FC > 127) break;
        cC[wC + gC] = FC
      }
      if (gC !== IC) {
        0 !== gC && (CC = CC.slice(gC)), wC = zC(wC, IC, IC = gC + 3 * CC.length, 1) >>> 0;
        const FC = iC().subarray(wC + gC, wC + IC);
        gC += bC.encodeInto(CC, FC).written, wC = zC(wC, IC, gC, 1) >>> 0
      }
      return QC = gC, wC
    }

    function VC(CC) {
      const FC = tC(CC);
      return GC(CC), FC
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
      }), aC.decode(), RC = FC), aC.decode(iC().subarray(CC, CC + FC))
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
      return ZC = CC, EC = CC.exports, xC = FC, pC = null, NC = null, EC.IlX0(), EC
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
      const FC = yC();
      CC instanceof WebAssembly.Module || (CC = new WebAssembly.Module(CC));
      return DC(new WebAssembly.Instance(CC, FC), CC)
    }
    async function dC(CC) {
      if (void 0 !== EC) return EC;
      void 0 !== CC && (Object.getPrototypeOf(CC) === Object.prototype ? ({
        module_or_path: CC
      } = CC) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const FC = yC();
      ("string" === typeof CC || "function" === typeof Request && CC instanceof Request || "function" === typeof URL && CC instanceof URL) && (CC = fetch(CC));
      const {
        instance: zC,
        module: IC
      } = await uC(await CC, FC);
      return DC(zC, IC)
    }
    var hC = zC(4229),
      TC = zC(11352);
    class BC extends Error {
      stage;
      constructor(CC, FC) {
        super((0, hC.t)(CC, FC), {
          cause: FC
        }), this.name = "BloxdAnimWasmError", this.stage = CC
      }
    }
    let XC = null,
      mC = null;

    function LC() {
      if (mC) throw mC
    }
    async function lC(CC, FC, wC) {
      LC();
      const cC = await (XC ??= (async () => {
        let CC;
        try {
          CC = await (0, hC.u)(new zC.U(zC(45998)), (0, TC.e)("bloxd_wasm_anim", "optional"))
        } catch (FC) {
          throw new BC((0, hC.C)(FC), FC)
        }
        try {
          await dC({
            module_or_path: CC
          })
        } catch (FC) {
          throw new BC("instantiate", FC)
        }
        return IC
      })(), XC.catch((() => {
        XC = null
      })), XC);
      LC();
      try {
        return cC.gFC(Object.entries(CC).flat(), [...FC.mobTypes], [...FC.vehicleTypes], [...FC.mobAiStates], [...FC.playerPoses], "builtIns" in wC ? wC.builtIns : void 0)
      } catch (gC) {
        const CC = new BC("call", gC);
        throw gC instanceof WebAssembly.RuntimeError && (mC = CC), CC
      }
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