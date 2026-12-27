export const id = 92;
export const ids = [92];
export const modules = {
  66016: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/bloxd_wasm_replay_bg.69ab9c17883f6658dbb9.wasm"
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
  },
  66012: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      BloxdReplayWasmError: () => UZ,
      loadReplayModule: () => TZ,
      markReplayTrapped: () => lZ,
      replayMemoryBytes: () => mZ,
      unloadReplayModule: () => RZ
    });
    var aZ = {};
    QZ.r(aZ), QZ.d(aZ, {
      lZZ: () => sZ,
      YK: () => iZ,
      xf: () => GZ,
      default: () => tZ,
      initSync: () => EZ,
      XQ: () => pZ,
      O4: () => yZ,
      xZZ: () => rZ
    });
    class sZ {
      __destroy_into_raw() {
        this.__wbg_generation !== gZ && CZ("lZZ");
        const ZZ = this.__wbg_ptr;
        return this.__wbg_ptr = 0, KZ.unregister(this), ZZ
      }
      free() {
        if (this.__wbg_generation !== gZ) return void(this.__wbg_ptr = 0);
        const ZZ = this.__destroy_into_raw();
        MZ.gw3P(ZZ, 0)
      }
      BZZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
        this.__wbg_generation !== gZ && CZ("lZZ"), MZ.T5dd(this.__wbg_ptr, ZZ, fZ, QZ, aZ, sZ, GZ)
      }
      close() {
        this.__wbg_generation !== gZ && CZ("lZZ"), MZ.JWOr(this.__wbg_ptr)
      }
      crop(ZZ, fZ) {
        this.__wbg_generation !== gZ && CZ("lZZ"), MZ.VCuZ(this.__wbg_ptr, ZZ, fZ)
      }
      QfZ(ZZ, fZ) {
        this.__wbg_generation !== gZ && CZ("lZZ"), MZ.qJW3(this.__wbg_ptr, ZZ, fZ)
      }
      sfZ() {
        this.__wbg_generation !== gZ && CZ("lZZ");
        return MZ.F6j6(this.__wbg_ptr) >>> 0
      }
      afZ() {
        this.__wbg_generation !== gZ && CZ("lZZ");
        return MZ.H2sb(this.__wbg_ptr) >>> 0
      }
      GfZ() {
        this.__wbg_generation !== gZ && CZ("lZZ");
        return MZ.F3ST(this.__wbg_ptr) >>> 0
      }
      pfZ() {
        this.__wbg_generation !== gZ && CZ("lZZ");
        return MZ.uKO0(this.__wbg_ptr) >>> 0
      }
      ffZ(ZZ, fZ) {
        this.__wbg_generation !== gZ && CZ("lZZ"), MZ.w8mJ(this.__wbg_ptr, ZZ, fZ)
      }
      constructor() {
        const ZZ = MZ.izkS();
        return this.__wbg_ptr = ZZ, this.__wbg_generation = gZ, KZ.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== gZ && CZ("lZZ"), MZ.ysTx(this.__wbg_ptr)
      }
      TZZ() {
        this.__wbg_generation !== gZ && CZ("lZZ");
        return MZ.Oxc6(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== gZ && CZ("lZZ"), MZ.YGm3(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== gZ && CZ("lZZ"), MZ.Kspd(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== gZ && CZ("lZZ");
        return MZ.Mwoj(this.__wbg_ptr) >>> 0
      }
      yfZ() {
        this.__wbg_generation !== gZ && CZ("lZZ"), MZ.S6sZ(this.__wbg_ptr)
      }
      seek(ZZ, fZ) {
        this.__wbg_generation !== gZ && CZ("lZZ"), MZ.vcQ7(this.__wbg_ptr, ZZ, fZ)
      }
      NfZ(ZZ) {
        this.__wbg_generation !== gZ && CZ("lZZ"), MZ.XBsT(this.__wbg_ptr, ZZ)
      }
      wZZ(ZZ) {
        this.__wbg_generation !== gZ && CZ("lZZ");
        const fZ = JZ(ZZ, MZ.rKHY, MZ.EdKa),
          QZ = XZ;
        MZ.mEbE(this.__wbg_ptr, fZ, QZ)
      }
      ZfZ(ZZ, fZ) {
        this.__wbg_generation !== gZ && CZ("lZZ");
        const QZ = function(ZZ, fZ) {
            const QZ = fZ(8 * ZZ.length, 8) >>> 0;
            return function() {
              null !== uZ && 0 !== uZ.byteLength || (uZ = new Float64Array(MZ.memory.buffer));
              return uZ
            }().set(ZZ, QZ / 8), XZ = ZZ.length, QZ
          }(fZ, MZ.rKHY),
          aZ = XZ;
        MZ.b98W(this.__wbg_ptr, ZZ, QZ, aZ)
      }
      jZZ(ZZ, fZ) {
        this.__wbg_generation !== gZ && CZ("lZZ"), MZ.frMb(this.__wbg_ptr, ZZ, fZ)
      }
      rfZ(ZZ) {
        this.__wbg_generation !== gZ && CZ("lZZ"), MZ.CRcv(this.__wbg_ptr, ZZ)
      }
      stage(ZZ) {
        this.__wbg_generation !== gZ && CZ("lZZ");
        return MZ.BnZn(this.__wbg_ptr, ZZ) >>> 0
      }
      step(ZZ, fZ) {
        this.__wbg_generation !== gZ && CZ("lZZ");
        return MZ.P1Ex(this.__wbg_ptr, ZZ, fZ) >>> 0
      }
    }

    function GZ(ZZ, fZ) {
      const QZ = JZ(ZZ, MZ.rKHY, MZ.EdKa),
        aZ = XZ,
        sZ = MZ.xP3A(QZ, aZ, fZ);
      if (sZ[1]) throw cZ(sZ[0])
    }

    function pZ() {
      MZ.buWN()
    }

    function yZ() {
      return MZ.NBm7() >>> 0
    }

    function rZ() {
      return cZ(MZ.fKDl())
    }

    function NZ() {
      return {
        __proto__: null,
        nfPD: {
          __proto__: null,
          y4M1: function(ZZ, fZ) {
            return vZ(Error(qZ(ZZ, fZ)))
          },
          rGQn: function() {
            return vZ(MZ.memory)
          },
          YLTW: function(ZZ, fZ) {
            throw new Error(qZ(ZZ, fZ))
          },
          qDK0: function(ZZ, fZ) {
            console.error(qZ(ZZ, fZ))
          },
          WBRH: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (sZ.prototype[Symbol.dispose] = sZ.prototype.free);
    let gZ = 0;

    function IZ(ZZ) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const fZ = gZ;
      return new FinalizationRegistry((QZ => {
        fZ === gZ && void 0 !== MZ && ZZ(QZ)
      }))
    }

    function CZ(ZZ) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${ZZ} was used after its instance was recycled (__wbg_reset)`)
    }
    let KZ = IZ((ZZ => MZ.gw3P(ZZ, 1)));

    function vZ(ZZ) {
      nZ === oZ.length && oZ.push(oZ.length + 1);
      const fZ = nZ;
      return nZ = oZ[fZ], oZ[fZ] = ZZ, fZ
    }
    let uZ = null;

    function qZ(ZZ, fZ) {
      return function(ZZ, fZ) {
        WZ += fZ, WZ >= AZ && (bZ = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), bZ.decode(), WZ = fZ);
        return bZ.decode(hZ().subarray(ZZ, ZZ + fZ))
      }(ZZ >>> 0, fZ)
    }
    let zZ = null;

    function hZ() {
      return null !== zZ && 0 !== zZ.byteLength || (zZ = new Uint8Array(MZ.memory.buffer)), zZ
    }
    let oZ = new Array(1024).fill(void 0);
    oZ.push(void 0, null, !0, !1);
    let nZ = oZ.length;

    function JZ(ZZ, fZ, QZ) {
      if (void 0 === QZ) {
        const QZ = SZ.encode(ZZ),
          aZ = fZ(QZ.length, 1) >>> 0;
        return hZ().subarray(aZ, aZ + QZ.length).set(QZ), XZ = QZ.length, aZ
      }
      let aZ = ZZ.length,
        sZ = fZ(aZ, 1) >>> 0;
      const GZ = hZ();
      let pZ = 0;
      for (; pZ < aZ; pZ++) {
        const fZ = ZZ.charCodeAt(pZ);
        if (fZ > 127) break;
        GZ[sZ + pZ] = fZ
      }
      if (pZ !== aZ) {
        0 !== pZ && (ZZ = ZZ.slice(pZ)), sZ = QZ(sZ, aZ, aZ = pZ + 3 * ZZ.length, 1) >>> 0;
        const fZ = hZ().subarray(sZ + pZ, sZ + aZ);
        pZ += SZ.encodeInto(ZZ, fZ).written, sZ = QZ(sZ, aZ, pZ, 1) >>> 0
      }
      return XZ = pZ, sZ
    }

    function cZ(ZZ) {
      const fZ = function(ZZ) {
        return oZ[ZZ]
      }(ZZ);
      return function(ZZ) {
        ZZ < 1028 || (oZ[ZZ] = nZ, nZ = ZZ)
      }(ZZ), fZ
    }
    let bZ = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    bZ.decode();
    const AZ = 2146435072;
    let WZ = 0;
    const SZ = new TextEncoder;
    "encodeInto" in SZ || (SZ.encodeInto = function(ZZ, fZ) {
      const QZ = SZ.encode(ZZ);
      return fZ.set(QZ), {
        read: ZZ.length,
        written: QZ.length
      }
    });
    let LZ, eZ, MZ, XZ = 0;

    function dZ(ZZ, fZ) {
      return eZ = ZZ, MZ = ZZ.exports, LZ = fZ, uZ = null, zZ = null, MZ.KWy2(), MZ
    }

    function EZ(ZZ) {
      if (void 0 !== MZ) return MZ;
      void 0 !== ZZ && (Object.getPrototypeOf(ZZ) === Object.prototype ? ({
        module: ZZ
      } = ZZ) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const fZ = NZ();
      ZZ instanceof WebAssembly.Module || (ZZ = new WebAssembly.Module(ZZ));
      return dZ(new WebAssembly.Instance(ZZ, fZ), ZZ)
    }
    async function tZ(ZZ) {
      if (void 0 !== MZ) return MZ;
      void 0 !== ZZ && (Object.getPrototypeOf(ZZ) === Object.prototype ? ({
        module_or_path: ZZ
      } = ZZ) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const fZ = NZ();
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
      return dZ(QZ, aZ)
    }

    function iZ() {
      MZ = void 0, eZ = void 0, uZ = null, zZ = null, oZ = new Array(1024).fill(void 0), oZ.push(void 0, null, !0, !1), nZ = oZ.length, gZ++, KZ = IZ((ZZ => MZ.gw3P(ZZ, 1)))
    }
    var HZ = QZ(3420),
      PZ = QZ(10848);
    class UZ extends Error {
      stage;
      constructor(ZZ, fZ) {
        super((0, HZ.r)(ZZ, fZ), {
          cause: fZ
        }), this.name = "BloxdReplayWasmError", this.stage = ZZ
      }
    }
    let kZ = null,
      VZ = null,
      DZ = Promise.resolve(),
      YZ = 0,
      OZ = null,
      FZ = null;

    function TZ() {
      if (FZ) return Promise.reject(FZ);
      if (VZ) return VZ;
      const ZZ = YZ,
        fZ = DZ,
        sZ = (async () => {
          let sZ;
          await fZ, kZ ??= (0, HZ.u)(new QZ.U(QZ(66016)), (0, PZ.e)("bloxd_wasm_replay", "optional"));
          try {
            sZ = await kZ
          } catch (GZ) {
            throw kZ = null, new UZ((0, HZ.w)(GZ), GZ)
          }
          if (ZZ !== YZ) throw new UZ("instantiate", new Error("unloaded while loading"));
          try {
            await tZ({
              module_or_path: sZ
            })
          } catch (GZ) {
            throw iZ(), new UZ("instantiate", GZ)
          }
          if (ZZ !== YZ) throw iZ(), new UZ("instantiate", new Error("unloaded while loading"));
          return OZ = rZ(), aZ
        })();
      return VZ = sZ, DZ = sZ.catch((() => {})), sZ.catch((() => {
        VZ === sZ && (VZ = null)
      })), sZ
    }

    function RZ() {
      FZ || xZ()
    }

    function mZ() {
      return OZ?.buffer.byteLength ?? 0
    }

    function lZ(ZZ) {
      return FZ || (FZ = new UZ("call", ZZ), xZ()), FZ
    }

    function xZ() {
      YZ++, iZ(), VZ = null, OZ = null
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);