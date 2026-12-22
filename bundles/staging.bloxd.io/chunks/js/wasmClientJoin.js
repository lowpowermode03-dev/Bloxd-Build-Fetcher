export const id = 81;
export const ids = [81];
export const modules = {
  44004: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => hk,
      h: () => Zk
    });
    const Qk = new TextDecoder;

    function hk(kk) {
      const mk = new ck(kk),
        Gk = mk.value();
      if (mk.at !== kk.length) throw new Error(`msgpack: ${kk.length-mk.at} bytes after the value`);
      return Gk
    }
    class ck {
      constructor(kk) {
        this.bytes = kk, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(kk.buffer, kk.byteOffset, kk.byteLength)
      }
      value() {
        const kk = this.u8();
        if (kk <= 127) return kk;
        if (kk >= 224) return kk - 256;
        if (kk >= 128 && kk <= 143) return this.map(15 & kk);
        if (kk >= 144 && kk <= 159) return this.array(15 & kk);
        if (kk >= 160 && kk <= 191) return this.str(31 & kk);
        switch (kk) {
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
            throw new Error(`msgpack: unknown byte 0x${kk.toString(16)} at ${this.at-1}`)
        }
      }
      take(kk) {
        const mk = this.at;
        if (mk + kk > this.bytes.length) throw new Error(`msgpack: ${kk} bytes past the end at ${mk}`);
        return this.at = mk + kk, mk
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
      int64(kk) {
        const mk = this.take(8);
        return kk ? this.view.getBigInt64(mk, !1) : this.view.getBigUint64(mk, !1)
      }
      str(kk) {
        const mk = this.take(kk),
          Gk = this.bytes;
        if (kk < 16) {
          let hk = "";
          for (let ck = mk; ck < mk + kk; ck++) {
            const xk = Gk[ck];
            if (xk >= 128) return Qk.decode(Gk.subarray(mk, mk + kk));
            hk += String.fromCharCode(xk)
          }
          return hk
        }
        return Qk.decode(Gk.subarray(mk, mk + kk))
      }
      bin(kk) {
        const mk = this.take(kk);
        return this.bytes.subarray(mk, mk + kk)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(kk) {
        this.enter();
        const mk = [];
        for (let Gk = 0; Gk < kk; Gk++) mk.push(this.value());
        return this.depth--, mk
      }
      map(kk) {
        this.enter();
        const mk = {};
        for (let Gk = 0; Gk < kk; Gk++) {
          const kk = this.value(),
            Gk = this.value();
          mk["__proto__" === kk ? "__proto_" : String(kk)] = Gk
        }
        return this.depth--, mk
      }
      ext(kk) {
        const mk = this.view.getInt8(this.take(1)),
          Gk = this.take(kk);
        if (0 !== mk) {
          if (-1 === mk) {
            if (1 === kk) return new Date(NaN);
            if (4 === kk) return new Date(1e3 * this.view.getUint32(Gk, !1));
            if (8 === kk) {
              const kk = this.view.getUint32(Gk, !1),
                mk = kk >>> 2,
                Qk = 4294967296 * (3 & kk) + this.view.getUint32(Gk + 4, !1);
              return new Date(1e3 * Qk + mk / 1e6)
            }
            if (12 === kk) {
              const kk = this.view.getUint32(Gk, !1),
                mk = 4294967296 * this.view.getInt32(Gk + 4, !1) + this.view.getUint32(Gk + 8, !1);
              return new Date(1e3 * mk + kk / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${mk} of ${kk} bytes`)
        }
      }
    }
    const xk = new TextEncoder,
      Hk = -(2n ** 63n),
      Jk = 2n ** 63n - 1n,
      dk = 2n ** 64n - 1n;

    function Zk(kk) {
      const mk = new jk;
      return mk.value(kk, 0), mk.bytes()
    }
    class jk {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(kk, mk) {
        if (mk > 512) throw new Error("msgpack: nested too deep");
        switch (typeof kk) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(kk ? 195 : 194);
          case "number":
            return void this.number(kk);
          case "bigint":
            return void this.bigint(kk);
          case "string":
            return void this.string(kk);
          case "object":
            if (null === kk) this.u8(192);
            else if (kk instanceof Uint8Array) this.head(kk.length, 196, -1, 197, 198), this.room(kk.length), this.buf.set(kk, this.at), this.at += kk.length;
            else if (Array.isArray(kk)) {
              this.head(kk.length, 220, 144, 220, 221);
              for (const Gk of kk) this.value(Gk, mk + 1)
            } else {
              var Gk, Qk;
              if (Object.getPrototypeOf(kk) !== Object.prototype && null !== Object.getPrototypeOf(kk)) throw new Error(`msgpack: can't encode a ${null!==(Gk=null===(Qk=kk.constructor)||void 0===Qk?void 0:Qk.name)&&void 0!==Gk?Gk:"object"}`);
              {
                const Gk = Object.keys(kk);
                this.head(Gk.length, 222, 128, 222, 223);
                for (const Qk of Gk) this.string(Qk), this.value(kk[Qk], mk + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof kk)
        }
      }
      number(kk) {
        Number.isInteger(kk) && kk >= -2147483648 && kk <= 4294967295 ? kk >= 0 ? kk < 128 ? this.u8(kk) : kk < 256 ? (this.u8(204), this.u8(kk)) : kk < 65536 ? (this.u8(205), this.u16(kk)) : (this.u8(206), this.u32(kk)) : kk >= -32 ? this.u8(kk + 256) : kk >= -128 ? (this.u8(208), this.u8(kk + 256)) : kk >= -32768 ? (this.u8(209), this.u16(kk + 65536)) : (this.u8(210), this.u32(kk >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, kk, !1), this.at += 8)
      }
      bigint(kk) {
        const mk = kk >= Hk && kk <= Jk;
        if (!mk && (kk < 0n || kk > dk)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(mk ? 211 : 207), this.room(8), mk ? this.view.setBigInt64(this.at, kk, !1) : this.view.setBigUint64(this.at, kk, !1), this.at += 8
      }
      string(kk) {
        const mk = xk.encode(kk);
        this.head(mk.length, 217, 160, 218, 219), this.room(mk.length), this.buf.set(mk, this.at), this.at += mk.length
      }
      head(kk, mk, Gk, Qk, hk) {
        Gk >= 0 && kk < (160 === Gk ? 32 : 16) ? this.u8(Gk | kk) : mk !== Qk && kk < 256 ? (this.u8(mk), this.u8(kk)) : kk < 65536 ? (this.u8(Qk), this.u16(kk)) : (this.u8(hk), this.u32(kk))
      }
      room(kk) {
        if (this.at + kk <= this.buf.length) return;
        let mk = 2 * this.buf.length;
        for (; mk < this.at + kk;) mk *= 2;
        const Gk = new Uint8Array(mk);
        Gk.set(this.buf.subarray(0, this.at)), this.buf = Gk, this.view = new DataView(Gk.buffer)
      }
      u8(kk) {
        this.room(1), this.buf[this.at++] = kk
      }
      u16(kk) {
        this.room(2), this.view.setUint16(this.at, kk, !1), this.at += 2
      }
      u32(kk) {
        this.room(4), this.view.setUint32(this.at, kk, !1), this.at += 4
      }
    }
  },
  55334: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      joinRoom: () => jk,
      leaveHeldSeat: () => gk,
      resumeRoom: () => nk
    });
    var Qk = Gk(730),
      hk = Gk(1450),
      ck = Gk(9605),
      xk = Gk(44004),
      Hk = Gk(7786),
      Jk = Gk(41796),
      dk = Gk(44178);
    const Zk = Uint8Array.of(13, ...(0, xk.h)(Qk.c));
    async function jk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await Mk(kk, mk, Gk)
      } catch (hk) {
        var Qk;
        const ck = await (null === (Qk = mk.optionsAfterRefusal) || void 0 === Qk ? void 0 : Qk.call(mk, hk));
        if (!ck) throw hk;
        return Mk(kk, {
          ...mk,
          joinOptions: ck
        }, {
          ...Gk,
          early: void 0
        })
      }
    }
    async function Mk(kk, mk, Gk) {
      var Qk, ck;
      const {
        signal: xk
      } = Gk, Hk = () => (0, dk.j)(mk.endpoint, mk.roomName, mk.joinOptions, Gk), {
        early: Jk
      } = Gk, Zk = Jk ? null !== (Qk = await Jk.take(xk)) && void 0 !== Qk ? Qk : await Jk.reserveInstead(Hk, xk) : await Hk();
      return (0, hk.y)(xk), null === (ck = kk.seatTaken) || void 0 === ck || ck.call(kk, Zk), Uk(kk, mk.endpoint, Zk, Gk, !1)
    }
    async function nk(kk, mk, Gk, Qk) {
      let ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const xk = await (0, dk.f)(mk, Gk, Qk, ck);
      return (0, hk.y)(ck.signal), Uk(kk, mk, xk, ck, !0)
    }

    function ek(kk, mk, Gk) {
      const Qk = (0, dk.l)(kk, mk);
      return Gk.createSocket ? Gk.createSocket(Qk) : new WebSocket(Qk)
    }

    function Xk(kk, mk, Gk) {
      var Qk;
      let hk = !1;
      return (null !== (Qk = kk.setTimer) && void 0 !== Qk ? Qk : (kk, mk) => {
        setTimeout(kk, mk)
      })((() => {
        hk || mk()
      }), Gk), () => {
        hk = !0
      }
    }
    async function Uk(kk, mk, Gk, Qk, xk) {
      const {
        signal: dk
      } = Qk, jk = ek(mk, Gk, Qk);
      let Mk = !1,
        nk = null,
        Uk = null;
      const gk = [];
      let lk = !1,
        pk = !1;
      const qk = kk => {
        var mk;
        pk = !0, null === (mk = Uk) || void 0 === mk || mk.reject(new Jk.b("the room socket closed before the resume", "closed", kk.code))
      };
      xk && jk.addEventListener("close", qk);
      const Ck = (kk, mk) => {
          var Gk;
          if (kk === (xk ? Hk.X.Resumed : Hk.X.Activated)) lk = !0, null === (Gk = Uk) || void 0 === Gk || Gk.resolve();
          else if (!xk || kk !== Hk.X.ResumeRefused && kk !== Hk.X.Activated)
            if (kk === Hk.X.Error) {
              var Qk;
              null === (Qk = Uk) || void 0 === Qk || Qk.reject(new Jk.b(`the room refused the join (code ${mk})`, "roomError", mk))
            } else {
              var hk;
              null === (hk = Uk) || void 0 === hk || hk.reject(new Jk.b("the room socket closed before the join", "closed", mk, null, Mk))
            }
          else {
            var ck;
            null === (ck = Uk) || void 0 === ck || ck.reject(new Jk.j("the core refused the resume: it held no game"))
          }
        },
        Rk = kk.onConnection(((kk, mk, Gk) => {
          null === nk ? gk.push([kk, mk, Gk]) : kk === nk && Ck(mk, Gk)
        })),
        Pk = kk.attachSocket(jk);
      if (null === Pk) throw Rk(), new Jk.b("the core could not take the room socket", "attach");
      var Lk;
      (nk = Pk, xk) && (null === (Lk = Qk.onAttached) || void 0 === Lk || Lk.call(Qk));
      const ik = xk ? null : new ck.d((() => {
        var mk, Gk;
        null === (mk = kk.flushNet) || void 0 === mk || mk.call(kk), null === (Gk = Uk) || void 0 === Gk || Gk.reject(new ck.e(Mk ? "socket" : "socket_unopened"))
      }));
      jk.addEventListener("open", (() => {
        Mk = !0, null === ik || void 0 === ik || ik.socketOpened()
      }), {
        once: !0
      });
      let Ik = !1;
      const Tk = () => {
        if (Ik) return;
        if (Ik = !0, Rk(), xk && (jk.removeEventListener("close", qk), !lk && !(null !== dk && void 0 !== dk && dk.aborted && (0, hk.i)(dk) instanceof Jk.l))) return void(pk || kk.closeSocket(Pk));
        lk && kk.leaveRoom(Pk) || kk.sendRaw(Pk, Jk.f) ? Xk(Qk, (() => {
          kk.closeSocket(Pk)
        }), Jk.d) : kk.closeSocket(Pk)
      };
      try {
        await new Promise(((mk, Gk) => {
          const Qk = () => {
            var mk;
            xk && (null === (mk = kk.flushNet) || void 0 === mk || mk.call(kk));
            Gk((0, hk.i)(dk))
          };
          null === dk || void 0 === dk || dk.addEventListener("abort", Qk, {
            once: !0
          }), Uk = {
            resolve: () => {
              null === dk || void 0 === dk || dk.removeEventListener("abort", Qk), mk()
            },
            reject: kk => {
              null === dk || void 0 === dk || dk.removeEventListener("abort", Qk), Gk(kk)
            }
          };
          for (const [kk, hk, ck] of gk.splice(0)) kk === nk && Ck(hk, ck)
        })), null === ik || void 0 === ik || ik.answered()
      } catch (vk) {
        throw Tk(), vk
      } finally {
        null === ik || void 0 === ik || ik.stop()
      }
      xk && jk.removeEventListener("close", qk);
      return {
        conn: Pk,
        seat: Gk,
        leave: Tk,
        detach: () => {
          Ik = !0, Rk()
        },
        endJoinAd: () => !Ik && kk.sendRaw(Pk, Zk)
      }
    }
    async function gk(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const hk = ek(kk, await (0, dk.f)(kk, mk, Gk, Qk), Qk);
        hk.binaryType = "arraybuffer", await new Promise((kk => {
          const mk = Xk(Qk, (() => {
            hk.close(), kk()
          }), Jk.d);
          hk.addEventListener("open", (() => {
            hk.send(Jk.f)
          })), hk.addEventListener("close", (() => {
            mk(), kk()
          }))
        }))
      } catch (hk) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", hk)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);