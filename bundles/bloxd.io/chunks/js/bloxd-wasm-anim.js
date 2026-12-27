export const id = 4;
export const ids = [4];
export const modules = {
  45855: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/bloxd_wasm_anim_bg.46c26257478e20fbffab.wasm"
  },
  45848: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      BloxdAnimWasmError: () => iZ,
      compileAnimationPackInWasm: () => kZ
    });
    var aZ = {};

    function sZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
      const pZ = hZ(ZZ, LZ.BTyy),
        yZ = eZ,
        rZ = hZ(fZ, LZ.BTyy),
        NZ = eZ,
        gZ = hZ(QZ, LZ.BTyy),
        IZ = eZ,
        CZ = hZ(aZ, LZ.BTyy),
        vZ = eZ,
        uZ = hZ(sZ, LZ.BTyy),
        qZ = eZ;
      var oZ = zZ(GZ) ? 0 : function(ZZ, fZ) {
          const QZ = fZ(1 * ZZ.length, 1) >>> 0;
          return KZ().set(ZZ, QZ / 1), eZ = ZZ.length, QZ
        }(GZ, LZ.BTyy),
        JZ = eZ;
      const cZ = LZ.g0Dx(pZ, yZ, rZ, NZ, gZ, IZ, CZ, vZ, uZ, qZ, oZ, JZ);
      if (cZ[3]) throw nZ(cZ[2]);
      var bZ, AZ, WZ = (bZ = cZ[0], AZ = cZ[1], bZ >>>= 0, KZ().subarray(bZ / 1, bZ / 1 + AZ)).slice();
      return LZ.Dthu(cZ[0], 1 * cZ[1], 1), WZ
    }

    function GZ(ZZ, fZ) {
      const QZ = oZ(ZZ, LZ.BTyy, LZ.p5XO),
        aZ = eZ,
        sZ = LZ.iyus(QZ, aZ, fZ);
      if (sZ[1]) throw nZ(sZ[0])
    }

    function pZ() {
      LZ.IqdL()
    }

    function yZ() {
      return {
        __proto__: null,
        Bhek: {
          __proto__: null,
          SWlt: function(ZZ, fZ) {
            return rZ(Error(IZ(ZZ, fZ)))
          },
          A2x3: function(ZZ, fZ) {
            const QZ = vZ(fZ),
              aZ = "string" === typeof QZ ? QZ : void 0;
            var sZ = zZ(aZ) ? 0 : oZ(aZ, LZ.BTyy, LZ.p5XO),
              GZ = eZ;
            gZ().setInt32(ZZ + 4, GZ, !0), gZ().setInt32(ZZ + 0, sZ, !0)
          },
          oMp7: function(ZZ, fZ) {
            throw new Error(IZ(ZZ, fZ))
          },
          COuN: function(ZZ, fZ) {
            console.error(IZ(ZZ, fZ))
          },
          DgOo: function(ZZ) {
            nZ(ZZ)
          }
        }
      }
    }

    function rZ(ZZ) {
      qZ === uZ.length && uZ.push(uZ.length + 1);
      const fZ = qZ;
      return qZ = uZ[fZ], uZ[fZ] = ZZ, fZ
    }
    QZ.r(aZ), QZ.d(aZ, {
      eZZ: () => sZ,
      xf: () => GZ,
      default: () => dZ,
      initSync: () => XZ,
      XQ: () => pZ
    });
    let NZ = null;

    function gZ() {
      return null !== NZ && NZ.buffer === LZ.memory.buffer || (NZ = new DataView(LZ.memory.buffer)), NZ
    }

    function IZ(ZZ, fZ) {
      return function(ZZ, fZ) {
        bZ += fZ, bZ >= cZ && (JZ = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), JZ.decode(), bZ = fZ);
        return JZ.decode(KZ().subarray(ZZ, ZZ + fZ))
      }(ZZ >>> 0, fZ)
    }
    let CZ = null;

    function KZ() {
      return null !== CZ && 0 !== CZ.byteLength || (CZ = new Uint8Array(LZ.memory.buffer)), CZ
    }

    function vZ(ZZ) {
      return uZ[ZZ]
    }
    let uZ = new Array(1024).fill(void 0);
    uZ.push(void 0, null, !0, !1);
    let qZ = uZ.length;

    function zZ(ZZ) {
      return void 0 === ZZ || null === ZZ
    }

    function hZ(ZZ, fZ) {
      const QZ = fZ(4 * ZZ.length, 4) >>> 0,
        aZ = gZ();
      for (let sZ = 0; sZ < ZZ.length; sZ++) aZ.setUint32(QZ + 4 * sZ, rZ(ZZ[sZ]), !0);
      return eZ = ZZ.length, QZ
    }

    function oZ(ZZ, fZ, QZ) {
      if (void 0 === QZ) {
        const QZ = AZ.encode(ZZ),
          aZ = fZ(QZ.length, 1) >>> 0;
        return KZ().subarray(aZ, aZ + QZ.length).set(QZ), eZ = QZ.length, aZ
      }
      let aZ = ZZ.length,
        sZ = fZ(aZ, 1) >>> 0;
      const GZ = KZ();
      let pZ = 0;
      for (; pZ < aZ; pZ++) {
        const fZ = ZZ.charCodeAt(pZ);
        if (fZ > 127) break;
        GZ[sZ + pZ] = fZ
      }
      if (pZ !== aZ) {
        0 !== pZ && (ZZ = ZZ.slice(pZ)), sZ = QZ(sZ, aZ, aZ = pZ + 3 * ZZ.length, 1) >>> 0;
        const fZ = KZ().subarray(sZ + pZ, sZ + aZ);
        pZ += AZ.encodeInto(ZZ, fZ).written, sZ = QZ(sZ, aZ, pZ, 1) >>> 0
      }
      return eZ = pZ, sZ
    }

    function nZ(ZZ) {
      const fZ = vZ(ZZ);
      return function(ZZ) {
        ZZ < 1028 || (uZ[ZZ] = qZ, qZ = ZZ)
      }(ZZ), fZ
    }
    let JZ = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    JZ.decode();
    const cZ = 2146435072;
    let bZ = 0;
    const AZ = new TextEncoder;
    "encodeInto" in AZ || (AZ.encodeInto = function(ZZ, fZ) {
      const QZ = AZ.encode(ZZ);
      return fZ.set(QZ), {
        read: ZZ.length,
        written: QZ.length
      }
    });
    let WZ, SZ, LZ, eZ = 0;

    function MZ(ZZ, fZ) {
      return SZ = ZZ, LZ = ZZ.exports, WZ = fZ, NZ = null, CZ = null, LZ.PqkM(), LZ
    }

    function XZ(ZZ) {
      if (void 0 !== LZ) return LZ;
      void 0 !== ZZ && (Object.getPrototypeOf(ZZ) === Object.prototype ? ({
        module: ZZ
      } = ZZ) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const fZ = yZ();
      ZZ instanceof WebAssembly.Module || (ZZ = new WebAssembly.Module(ZZ));
      return MZ(new WebAssembly.Instance(ZZ, fZ), ZZ)
    }
    async function dZ(ZZ) {
      if (void 0 !== LZ) return LZ;
      void 0 !== ZZ && (Object.getPrototypeOf(ZZ) === Object.prototype ? ({
        module_or_path: ZZ
      } = ZZ) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const fZ = yZ();
      ("string" === typeof ZZ || "function" === typeof Request && ZZ instanceof Request || "function" === typeof URL && ZZ instanceof URL) && (ZZ = fetch(ZZ));
      const {
        instance: QZ,
        module: aZ
      } = await async function(ZZ, fZ) {
        if ("function" === typeof Response && ZZ instanceof Response) {
          if (!ZZ.ok) throw new Error(`failed to fetch Wasm: ${ZZ.status} ${ZZ.statusText} fetching '${ZZ.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ZZ, fZ)
          } catch (QZ) {
            if (! function(ZZ) {
                switch (ZZ) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ZZ.type) || "application/wasm" === ZZ.headers.get("Content-Type")) throw QZ;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", QZ)
          }
          const aZ = await ZZ.arrayBuffer();
          return await WebAssembly.instantiate(aZ, fZ)
        } {
          const QZ = await WebAssembly.instantiate(ZZ, fZ);
          return QZ instanceof WebAssembly.Instance ? {
            instance: QZ,
            module: ZZ
          } : QZ
        }
      }(await ZZ, fZ);
      return MZ(QZ, aZ)
    }
    var EZ = QZ(3420),
      tZ = QZ(10848);
    class iZ extends Error {
      stage;
      constructor(ZZ, fZ) {
        super((0, EZ.r)(ZZ, fZ), {
          cause: fZ
        }), this.name = "BloxdAnimWasmError", this.stage = ZZ
      }
    }
    let HZ = null,
      PZ = null;

    function UZ() {
      if (PZ) throw PZ
    }
    async function kZ(ZZ, fZ, sZ) {
      UZ();
      const GZ = await (HZ ??= (async () => {
        let ZZ;
        try {
          ZZ = await (0, EZ.u)(new QZ.U(QZ(45855)), (0, tZ.e)("bloxd_wasm_anim", "optional"))
        } catch (fZ) {
          throw new iZ((0, EZ.w)(fZ), fZ)
        }
        try {
          await dZ({
            module_or_path: ZZ
          })
        } catch (fZ) {
          throw new iZ("instantiate", fZ)
        }
        return aZ
      })(), HZ.catch((() => {
        HZ = null
      })), HZ);
      UZ();
      try {
        return GZ.eZZ(Object.entries(ZZ).flat(), [...fZ.mobTypes], [...fZ.vehicleTypes], [...fZ.mobAiStates], [...fZ.playerPoses], "builtIns" in sZ ? sZ.builtIns : void 0)
      } catch (pZ) {
        const ZZ = new iZ("call", pZ);
        throw pZ instanceof WebAssembly.RuntimeError && (PZ = ZZ), ZZ
      }
    }
  },
  10848: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ
    });
    var aZ = QZ(3420);
    const sZ = {
      bloxd_wasm: () => "caa608396c8713548fbee8c29eca1e89d158f93c91387b98316a0e3bd5e622f7",
      bloxd_wasm_client: () => "227b6033f90ad701e7716d760b9899e39e169ea43d59169be86b702d5f6f6fa1",
      bloxd_wasm_workers: () => "13d1b5bd74498a4f4658b13f1b15cd24229c4c121a65725b967801f2c222a35f",
      bloxd_wasm_models: () => "f7bdd875d7da1ffc88bffad5ab9bf1739a92fa2f4c41b4eccce212df5421fa3f",
      bloxd_wasm_webgpu: () => "4b5bef39f1af9abd9e4474b48e532ae9079dd9eb1229f2d00c7c9f5a8af35e93",
      bloxd_wasm_webgl: () => "7cf8853d09e725cf5cdca0347af4ea7f9acd42044f665d3ed7ba89e2d266279d",
      bloxd_wasm_webgl1: () => "f4adeeb98fa60142263662f49db9e949d5ecf80c7391d0668c03d87c773bf35a",
      bloxd_wasm_replay: () => "de6678c325b6ad1335c5fd78d00fa910ddca668b800c09525a00cb58c1ed141a",
      bloxd_wasm_recorder: () => "fe24e1d9a8376a4aceb2be117f2a693e4097d1c8244ec248d1a59bc71014051a",
      bloxd_wasm_anim: () => "6496e2359def597aa67f0598f7cff6c46d4d24974702936dac36bfab25870b34",
      bloxd_wasm_textures: () => "be9c33776a389a8ba8ce19aa39e46af820ace291db1215d79d6fee9a8669fd61",
      bloxd_wasm_shader_pack: () => "1e290de9bd3b6b98b58140f12feb69bcbbe4db3d3b3ab968e9f56555e5c54009"
    };
    var GZ = QZ(8099);

    function pZ(ZZ, fZ) {
      const QZ = Object.prototype.hasOwnProperty.call(sZ, ZZ) ? sZ[ZZ]() : void 0;
      if (void 0 !== QZ) return {
        sha256: QZ,
        onMismatch: () => {
          (0, GZ.p)(ZZ, fZ)
        },
        onReloaded: () => {
          (0, GZ.p)(ZZ, "reload")
        }
      };
      throw new aZ.h(`${ZZ} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);