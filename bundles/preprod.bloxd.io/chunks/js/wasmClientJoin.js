export const id = 81;
export const ids = [81];
export const modules = {
  43974: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      i: () => dV
    });
    const kV = new TextDecoder;

    function iV(VV) {
      const GV = new lV(VV),
        FV = GV.value();
      if (GV.at !== VV.length) throw new Error(`msgpack: ${VV.length-GV.at} bytes after the value`);
      return FV
    }
    class lV {
      constructor(VV) {
        this.bytes = VV, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(VV.buffer, VV.byteOffset, VV.byteLength)
      }
      value() {
        const VV = this.u8();
        if (VV <= 127) return VV;
        if (VV >= 224) return VV - 256;
        if (VV >= 128 && VV <= 143) return this.map(15 & VV);
        if (VV >= 144 && VV <= 159) return this.array(15 & VV);
        if (VV >= 160 && VV <= 191) return this.str(31 & VV);
        switch (VV) {
          case 192:
            return null;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            return this.bin(this.u8());
          case 197:
            return this.bin(this.u16());
          case 198:
            return this.bin(this.u32());
          case 199:
            return this.ext(this.u8());
          case 200:
            return this.ext(this.u16());
          case 201:
            return this.ext(this.u32());
          case 202:
            return this.view.getFloat32(this.take(4), !1);
          case 203:
            return this.view.getFloat64(this.take(8), !1);
          case 204:
            return this.u8();
          case 205:
            return this.u16();
          case 206:
            return this.u32();
          case 207:
            return this.int64(!1);
          case 208:
            return this.view.getInt8(this.take(1));
          case 209:
            return this.view.getInt16(this.take(2), !1);
          case 210:
            return this.view.getInt32(this.take(4), !1);
          case 211:
            return this.int64(!0);
          case 212:
            return this.ext(1);
          case 213:
            return this.ext(2);
          case 214:
            return this.ext(4);
          case 215:
            return this.ext(8);
          case 216:
            return this.ext(16);
          case 217:
            return this.str(this.u8());
          case 218:
            return this.str(this.u16());
          case 219:
            return this.str(this.u32());
          case 220:
            return this.array(this.u16());
          case 221:
            return this.array(this.u32());
          case 222:
            return this.map(this.u16());
          case 223:
            return this.map(this.u32());
          default:
            throw new Error(`msgpack: unknown byte 0x${VV.toString(16)} at ${this.at-1}`)
        }
      }
      take(VV) {
        const GV = this.at;
        if (GV + VV > this.bytes.length) throw new Error(`msgpack: ${VV} bytes past the end at ${GV}`);
        return this.at = GV + VV, GV
      }
      u8() {
        return this.view.getUint8(this.take(1))
      }
      u16() {
        return this.view.getUint16(this.take(2), !1)
      }
      u32() {
        return this.view.getUint32(this.take(4), !1)
      }
      int64(VV) {
        const GV = this.take(8);
        return VV ? this.view.getBigInt64(GV, !1) : this.view.getBigUint64(GV, !1)
      }
      str(VV) {
        const GV = this.take(VV),
          FV = this.bytes;
        if (VV < 16) {
          let iV = "";
          for (let lV = GV; lV < GV + VV; lV++) {
            const fV = FV[lV];
            if (fV >= 128) return kV.decode(FV.subarray(GV, GV + VV));
            iV += String.fromCharCode(fV)
          }
          return iV
        }
        return kV.decode(FV.subarray(GV, GV + VV))
      }
      bin(VV) {
        const GV = this.take(VV);
        return this.bytes.subarray(GV, GV + VV)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(VV) {
        this.enter();
        const GV = [];
        for (let FV = 0; FV < VV; FV++) GV.push(this.value());
        return this.depth--, GV
      }
      map(VV) {
        this.enter();
        const GV = {};
        for (let FV = 0; FV < VV; FV++) {
          const VV = this.value(),
            FV = this.value();
          GV["__proto__" === VV ? "__proto_" : String(VV)] = FV
        }
        return this.depth--, GV
      }
      ext(VV) {
        const GV = this.view.getInt8(this.take(1)),
          FV = this.take(VV);
        if (0 !== GV) {
          if (-1 === GV) {
            if (1 === VV) return new Date(NaN);
            if (4 === VV) return new Date(1e3 * this.view.getUint32(FV, !1));
            if (8 === VV) {
              const VV = this.view.getUint32(FV, !1),
                GV = VV >>> 2,
                kV = 4294967296 * (3 & VV) + this.view.getUint32(FV + 4, !1);
              return new Date(1e3 * kV + GV / 1e6)
            }
            if (12 === VV) {
              const VV = this.view.getUint32(FV, !1),
                GV = 4294967296 * this.view.getInt32(FV + 4, !1) + this.view.getUint32(FV + 8, !1);
              return new Date(1e3 * GV + VV / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${GV} of ${VV} bytes`)
        }
      }
    }
    const fV = new TextEncoder,
      KV = -(2n ** 63n),
      yV = 2n ** 63n - 1n,
      IV = 2n ** 64n - 1n;

    function dV(VV) {
      const GV = new XV;
      return GV.value(VV, 0), GV.bytes()
    }
    class XV {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(VV, GV) {
        if (GV > 512) throw new Error("msgpack: nested too deep");
        switch (typeof VV) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(VV ? 195 : 194);
          case "number":
            return void this.number(VV);
          case "bigint":
            return void this.bigint(VV);
          case "string":
            return void this.string(VV);
          case "object":
            if (null === VV) this.u8(192);
            else if (VV instanceof Uint8Array) this.head(VV.length, 196, -1, 197, 198), this.room(VV.length), this.buf.set(VV, this.at), this.at += VV.length;
            else if (Array.isArray(VV)) {
              this.head(VV.length, 220, 144, 220, 221);
              for (const FV of VV) this.value(FV, GV + 1)
            } else {
              var FV, kV;
              if (Object.getPrototypeOf(VV) !== Object.prototype && null !== Object.getPrototypeOf(VV)) throw new Error(`msgpack: can't encode a ${null!==(FV=null===(kV=VV.constructor)||void 0===kV?void 0:kV.name)&&void 0!==FV?FV:"object"}`);
              {
                const FV = Object.keys(VV);
                this.head(FV.length, 222, 128, 222, 223);
                for (const kV of FV) this.string(kV), this.value(VV[kV], GV + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof VV)
        }
      }
      number(VV) {
        Number.isInteger(VV) && VV >= -2147483648 && VV <= 4294967295 ? VV >= 0 ? VV < 128 ? this.u8(VV) : VV < 256 ? (this.u8(204), this.u8(VV)) : VV < 65536 ? (this.u8(205), this.u16(VV)) : (this.u8(206), this.u32(VV)) : VV >= -32 ? this.u8(VV + 256) : VV >= -128 ? (this.u8(208), this.u8(VV + 256)) : VV >= -32768 ? (this.u8(209), this.u16(VV + 65536)) : (this.u8(210), this.u32(VV >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, VV, !1), this.at += 8)
      }
      bigint(VV) {
        const GV = VV >= KV && VV <= yV;
        if (!GV && (VV < 0n || VV > IV)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(GV ? 211 : 207), this.room(8), GV ? this.view.setBigInt64(this.at, VV, !1) : this.view.setBigUint64(this.at, VV, !1), this.at += 8
      }
      string(VV) {
        const GV = fV.encode(VV);
        this.head(GV.length, 217, 160, 218, 219), this.room(GV.length), this.buf.set(GV, this.at), this.at += GV.length
      }
      head(VV, GV, FV, kV, iV) {
        FV >= 0 && VV < (160 === FV ? 32 : 16) ? this.u8(FV | VV) : GV !== kV && VV < 256 ? (this.u8(GV), this.u8(VV)) : VV < 65536 ? (this.u8(kV), this.u16(VV)) : (this.u8(iV), this.u32(VV))
      }
      room(VV) {
        if (this.at + VV <= this.buf.length) return;
        let GV = 2 * this.buf.length;
        for (; GV < this.at + VV;) GV *= 2;
        const FV = new Uint8Array(GV);
        FV.set(this.buf.subarray(0, this.at)), this.buf = FV, this.view = new DataView(FV.buffer)
      }
      u8(VV) {
        this.room(1), this.buf[this.at++] = VV
      }
      u16(VV) {
        this.room(2), this.view.setUint16(this.at, VV, !1), this.at += 2
      }
      u32(VV) {
        this.room(4), this.view.setUint32(this.at, VV, !1), this.at += 4
      }
    }
  },
  55206: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      joinRoom: () => XV,
      leaveHeldSeat: () => gV,
      resumeRoom: () => LV
    });
    var kV = FV(453),
      iV = FV(1591),
      lV = FV(9662),
      fV = FV(43974),
      KV = FV(7861),
      yV = FV(41835),
      IV = FV(44160);
    const dV = Uint8Array.of(13, ...(0, fV.i)(kV.h));
    async function XV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await MV(VV, GV, FV)
      } catch (iV) {
        var kV;
        const lV = await (null === (kV = GV.optionsAfterRefusal) || void 0 === kV ? void 0 : kV.call(GV, iV));
        if (!lV) throw iV;
        return MV(VV, {
          ...GV,
          joinOptions: lV
        }, {
          ...FV,
          early: void 0
        })
      }
    }
    async function MV(VV, GV, FV) {
      var kV, lV;
      const {
        signal: fV
      } = FV, KV = () => (0, IV.e)(GV.endpoint, GV.roomName, GV.joinOptions, FV), {
        early: yV
      } = FV, dV = yV ? null !== (kV = await yV.take(fV)) && void 0 !== kV ? kV : await yV.reserveInstead(KV, fV) : await KV();
      return (0, iV.t)(fV), null === (lV = VV.seatTaken) || void 0 === lV || lV.call(VV, dV), eV(VV, GV.endpoint, dV, FV, !1)
    }
    async function LV(VV, GV, FV, kV) {
      let lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const fV = await (0, IV.d)(GV, FV, kV, lV);
      return (0, iV.t)(lV.signal), eV(VV, GV, fV, lV, !0)
    }

    function jV(VV, GV, FV) {
      const kV = (0, IV.h)(VV, GV);
      return FV.createSocket ? FV.createSocket(kV) : new WebSocket(kV)
    }

    function RV(VV, GV, FV) {
      var kV;
      let iV = !1;
      return (null !== (kV = VV.setTimer) && void 0 !== kV ? kV : (VV, GV) => {
        setTimeout(VV, GV)
      })((() => {
        iV || GV()
      }), FV), () => {
        iV = !0
      }
    }
    async function eV(VV, GV, FV, kV, fV) {
      const {
        signal: IV
      } = kV, XV = jV(GV, FV, kV);
      let MV = !1,
        LV = null,
        eV = null;
      const gV = [];
      let YV = !1,
        wV = !1;
      const oV = VV => {
        var GV;
        wV = !0, null === (GV = eV) || void 0 === GV || GV.reject(new yV.c("the room socket closed before the resume", "closed", VV.code))
      };
      fV && XV.addEventListener("close", oV);
      const OV = (VV, GV) => {
          var FV;
          if (VV === (fV ? KV.P.Resumed : KV.P.Activated)) YV = !0, null === (FV = eV) || void 0 === FV || FV.resolve();
          else if (!fV || VV !== KV.P.ResumeRefused && VV !== KV.P.Activated)
            if (VV === KV.P.Error) {
              var kV;
              null === (kV = eV) || void 0 === kV || kV.reject(new yV.c(`the room refused the join (code ${GV})`, "roomError", GV))
            } else {
              var iV;
              null === (iV = eV) || void 0 === iV || iV.reject(new yV.c("the room socket closed before the join", "closed", GV, null, MV))
            }
          else {
            var lV;
            null === (lV = eV) || void 0 === lV || lV.reject(new yV.n("the core refused the resume: it held no game"))
          }
        },
        tV = VV.onConnection(((VV, GV, FV) => {
          null === LV ? gV.push([VV, GV, FV]) : VV === LV && OV(GV, FV)
        })),
        qV = VV.attachSocket(XV);
      if (null === qV) throw tV(), new yV.c("the core could not take the room socket", "attach");
      var AV;
      (LV = qV, fV) && (null === (AV = kV.onAttached) || void 0 === AV || AV.call(kV));
      const TV = fV ? null : new lV.b((() => {
        var GV, FV;
        null === (GV = VV.flushNet) || void 0 === GV || GV.call(VV), null === (FV = eV) || void 0 === FV || FV.reject(new lV.f(MV ? "socket" : "socket_unopened"))
      }));
      XV.addEventListener("open", (() => {
        MV = !0, null === TV || void 0 === TV || TV.socketOpened()
      }), {
        once: !0
      });
      let cV = !1;
      const pV = () => {
        if (cV) return;
        if (cV = !0, tV(), fV && (XV.removeEventListener("close", oV), !YV && !(null !== IV && void 0 !== IV && IV.aborted && (0, iV.g)(IV) instanceof yV.o))) return void(wV || VV.closeSocket(qV));
        YV && VV.leaveRoom(qV) || VV.sendRaw(qV, yV.i) ? RV(kV, (() => {
          VV.closeSocket(qV)
        }), yV.d) : VV.closeSocket(qV)
      };
      try {
        await new Promise(((GV, FV) => {
          const kV = () => {
            var GV;
            fV && (null === (GV = VV.flushNet) || void 0 === GV || GV.call(VV));
            FV((0, iV.g)(IV))
          };
          null === IV || void 0 === IV || IV.addEventListener("abort", kV, {
            once: !0
          }), eV = {
            resolve: () => {
              null === IV || void 0 === IV || IV.removeEventListener("abort", kV), GV()
            },
            reject: VV => {
              null === IV || void 0 === IV || IV.removeEventListener("abort", kV), FV(VV)
            }
          };
          for (const [VV, iV, lV] of gV.splice(0)) VV === LV && OV(iV, lV)
        })), null === TV || void 0 === TV || TV.answered()
      } catch (aV) {
        throw pV(), aV
      } finally {
        null === TV || void 0 === TV || TV.stop()
      }
      fV && XV.removeEventListener("close", oV);
      return {
        conn: qV,
        seat: FV,
        leave: pV,
        detach: () => {
          cV = !0, tV()
        },
        endJoinAd: () => !cV && VV.sendRaw(qV, dV)
      }
    }
    async function gV(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const iV = jV(VV, await (0, IV.d)(VV, GV, FV, kV), kV);
        iV.binaryType = "arraybuffer", await new Promise((VV => {
          const GV = RV(kV, (() => {
            iV.close(), VV()
          }), yV.d);
          iV.addEventListener("open", (() => {
            iV.send(yV.i)
          })), iV.addEventListener("close", (() => {
            GV(), VV()
          }))
        }))
      } catch (iV) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", iV)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);