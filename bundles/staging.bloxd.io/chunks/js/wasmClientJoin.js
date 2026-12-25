export const id = 82;
export const ids = [82];
export const modules = {
  44007: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      d: () => dt
    });
    const kt = new TextDecoder;

    function St(tt) {
      const rt = new Nt(tt),
        Bt = rt.value();
      if (rt.at !== tt.length) throw new Error(`msgpack: ${tt.length-rt.at} bytes after the value`);
      return Bt
    }
    class Nt {
      constructor(tt) {
        this.bytes = tt, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(tt.buffer, tt.byteOffset, tt.byteLength)
      }
      value() {
        const tt = this.u8();
        if (tt <= 127) return tt;
        if (tt >= 224) return tt - 256;
        if (tt >= 128 && tt <= 143) return this.map(15 & tt);
        if (tt >= 144 && tt <= 159) return this.array(15 & tt);
        if (tt >= 160 && tt <= 191) return this.str(31 & tt);
        switch (tt) {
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
            throw new Error(`msgpack: unknown byte 0x${tt.toString(16)} at ${this.at-1}`)
        }
      }
      take(tt) {
        const rt = this.at;
        if (rt + tt > this.bytes.length) throw new Error(`msgpack: ${tt} bytes past the end at ${rt}`);
        return this.at = rt + tt, rt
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
      int64(tt) {
        const rt = this.take(8);
        return tt ? this.view.getBigInt64(rt, !1) : this.view.getBigUint64(rt, !1)
      }
      str(tt) {
        const rt = this.take(tt),
          Bt = this.bytes;
        if (tt < 16) {
          let St = "";
          for (let Nt = rt; Nt < rt + tt; Nt++) {
            const gt = Bt[Nt];
            if (gt >= 128) return kt.decode(Bt.subarray(rt, rt + tt));
            St += String.fromCharCode(gt)
          }
          return St
        }
        return kt.decode(Bt.subarray(rt, rt + tt))
      }
      bin(tt) {
        const rt = this.take(tt);
        return this.bytes.subarray(rt, rt + tt)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(tt) {
        this.enter();
        const rt = [];
        for (let Bt = 0; Bt < tt; Bt++) rt.push(this.value());
        return this.depth--, rt
      }
      map(tt) {
        this.enter();
        const rt = {};
        for (let Bt = 0; Bt < tt; Bt++) {
          const tt = this.value(),
            Bt = this.value();
          rt["__proto__" === tt ? "__proto_" : String(tt)] = Bt
        }
        return this.depth--, rt
      }
      ext(tt) {
        const rt = this.view.getInt8(this.take(1)),
          Bt = this.take(tt);
        if (0 !== rt) {
          if (-1 === rt) {
            if (1 === tt) return new Date(NaN);
            if (4 === tt) return new Date(1e3 * this.view.getUint32(Bt, !1));
            if (8 === tt) {
              const tt = this.view.getUint32(Bt, !1),
                rt = tt >>> 2,
                kt = 4294967296 * (3 & tt) + this.view.getUint32(Bt + 4, !1);
              return new Date(1e3 * kt + rt / 1e6)
            }
            if (12 === tt) {
              const tt = this.view.getUint32(Bt, !1),
                rt = 4294967296 * this.view.getInt32(Bt + 4, !1) + this.view.getUint32(Bt + 8, !1);
              return new Date(1e3 * rt + tt / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${rt} of ${tt} bytes`)
        }
      }
    }
    const gt = new TextEncoder,
      Lt = -(2n ** 63n),
      Yt = 2n ** 63n - 1n,
      Dt = 2n ** 64n - 1n;

    function dt(tt) {
      const rt = new xt;
      return rt.value(tt, 0), rt.bytes()
    }
    class xt {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(tt, rt) {
        if (rt > 512) throw new Error("msgpack: nested too deep");
        switch (typeof tt) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(tt ? 195 : 194);
          case "number":
            return void this.number(tt);
          case "bigint":
            return void this.bigint(tt);
          case "string":
            return void this.string(tt);
          case "object":
            if (null === tt) this.u8(192);
            else if (tt instanceof Uint8Array) this.head(tt.length, 196, -1, 197, 198), this.room(tt.length), this.buf.set(tt, this.at), this.at += tt.length;
            else if (Array.isArray(tt)) {
              this.head(tt.length, 220, 144, 220, 221);
              for (const Bt of tt) this.value(Bt, rt + 1)
            } else {
              var Bt, kt;
              if (Object.getPrototypeOf(tt) !== Object.prototype && null !== Object.getPrototypeOf(tt)) throw new Error(`msgpack: can't encode a ${null!==(Bt=null===(kt=tt.constructor)||void 0===kt?void 0:kt.name)&&void 0!==Bt?Bt:"object"}`);
              {
                const Bt = Object.keys(tt);
                this.head(Bt.length, 222, 128, 222, 223);
                for (const kt of Bt) this.string(kt), this.value(tt[kt], rt + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof tt)
        }
      }
      number(tt) {
        Number.isInteger(tt) && tt >= -2147483648 && tt <= 4294967295 ? tt >= 0 ? tt < 128 ? this.u8(tt) : tt < 256 ? (this.u8(204), this.u8(tt)) : tt < 65536 ? (this.u8(205), this.u16(tt)) : (this.u8(206), this.u32(tt)) : tt >= -32 ? this.u8(tt + 256) : tt >= -128 ? (this.u8(208), this.u8(tt + 256)) : tt >= -32768 ? (this.u8(209), this.u16(tt + 65536)) : (this.u8(210), this.u32(tt >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, tt, !1), this.at += 8)
      }
      bigint(tt) {
        const rt = tt >= Lt && tt <= Yt;
        if (!rt && (tt < 0n || tt > Dt)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(rt ? 211 : 207), this.room(8), rt ? this.view.setBigInt64(this.at, tt, !1) : this.view.setBigUint64(this.at, tt, !1), this.at += 8
      }
      string(tt) {
        const rt = gt.encode(tt);
        this.head(rt.length, 217, 160, 218, 219), this.room(rt.length), this.buf.set(rt, this.at), this.at += rt.length
      }
      head(tt, rt, Bt, kt, St) {
        Bt >= 0 && tt < (160 === Bt ? 32 : 16) ? this.u8(Bt | tt) : rt !== kt && tt < 256 ? (this.u8(rt), this.u8(tt)) : tt < 65536 ? (this.u8(kt), this.u16(tt)) : (this.u8(St), this.u32(tt))
      }
      room(tt) {
        if (this.at + tt <= this.buf.length) return;
        let rt = 2 * this.buf.length;
        for (; rt < this.at + tt;) rt *= 2;
        const Bt = new Uint8Array(rt);
        Bt.set(this.buf.subarray(0, this.at)), this.buf = Bt, this.view = new DataView(Bt.buffer)
      }
      u8(tt) {
        this.room(1), this.buf[this.at++] = tt
      }
      u16(tt) {
        this.room(2), this.view.setUint16(this.at, tt, !1), this.at += 2
      }
      u32(tt) {
        this.room(4), this.view.setUint32(this.at, tt, !1), this.at += 4
      }
    }
  },
  55376: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      joinRoom: () => xt,
      leaveHeldSeat: () => ft,
      resumeRoom: () => Ut
    });
    var kt = Bt(459),
      St = Bt(1487),
      Nt = Bt(9859),
      gt = Bt(44007),
      Lt = Bt(8087),
      Yt = Bt(41982),
      Dt = Bt(44203);
    const dt = Uint8Array.of(13, ...(0, gt.d)(kt.f));
    async function xt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await nt(tt, rt, Bt)
      } catch (St) {
        var kt;
        const Nt = await (null === (kt = rt.optionsAfterRefusal) || void 0 === kt ? void 0 : kt.call(rt, St));
        if (!Nt) throw St;
        return nt(tt, {
          ...rt,
          joinOptions: Nt
        }, {
          ...Bt,
          early: void 0
        })
      }
    }
    async function nt(tt, rt, Bt) {
      var kt, Nt;
      const {
        signal: gt
      } = Bt, Lt = () => (0, Dt.h)(rt.endpoint, rt.roomName, rt.joinOptions, Bt), {
        early: Yt
      } = Bt, dt = Yt ? null !== (kt = await Yt.take(gt)) && void 0 !== kt ? kt : await Yt.reserveInstead(Lt, gt) : await Lt();
      return (0, St.s)(gt), null === (Nt = tt.seatTaken) || void 0 === Nt || Nt.call(tt, dt), Wt(tt, rt.endpoint, dt, Bt, !1)
    }
    async function Ut(tt, rt, Bt, kt) {
      let Nt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const gt = await (0, Dt.e)(rt, Bt, kt, Nt);
      return (0, St.s)(Nt.signal), Wt(tt, rt, gt, Nt, !0)
    }

    function Mt(tt, rt, Bt) {
      const kt = (0, Dt.k)(tt, rt);
      return Bt.createSocket ? Bt.createSocket(kt) : new WebSocket(kt)
    }

    function it(tt, rt, Bt) {
      var kt;
      let St = !1;
      return (null !== (kt = tt.setTimer) && void 0 !== kt ? kt : (tt, rt) => {
        setTimeout(tt, rt)
      })((() => {
        St || rt()
      }), Bt), () => {
        St = !0
      }
    }
    async function Wt(tt, rt, Bt, kt, gt) {
      const {
        signal: Dt
      } = kt, xt = Mt(rt, Bt, kt);
      let nt = !1,
        Ut = null,
        Wt = null;
      const ft = [];
      let Kt = !1,
        Zt = !1;
      const Xt = tt => {
        var rt;
        Zt = !0, null === (rt = Wt) || void 0 === rt || rt.reject(new Yt.b("the room socket closed before the resume", "closed", tt.code))
      };
      gt && xt.addEventListener("close", Xt);
      const Qt = (tt, rt) => {
          var Bt;
          if (tt === (gt ? Lt.O.Resumed : Lt.O.Activated)) Kt = !0, null === (Bt = Wt) || void 0 === Bt || Bt.resolve();
          else if (!gt || tt !== Lt.O.ResumeRefused && tt !== Lt.O.Activated)
            if (tt === Lt.O.Error) {
              var kt;
              null === (kt = Wt) || void 0 === kt || kt.reject(new Yt.b(`the room refused the join (code ${rt})`, "roomError", rt))
            } else {
              var St;
              null === (St = Wt) || void 0 === St || St.reject(new Yt.b("the room socket closed before the join", "closed", rt, null, nt))
            }
          else {
            var Nt;
            null === (Nt = Wt) || void 0 === Nt || Nt.reject(new Yt.o("the core refused the resume: it held no game"))
          }
        },
        wt = tt.onConnection(((tt, rt, Bt) => {
          null === Ut ? ft.push([tt, rt, Bt]) : tt === Ut && Qt(rt, Bt)
        })),
        ht = tt.attachSocket(xt);
      if (null === ht) throw wt(), new Yt.b("the core could not take the room socket", "attach");
      var Ot;
      (Ut = ht, gt) && (null === (Ot = kt.onAttached) || void 0 === Ot || Ot.call(kt));
      const jt = gt ? null : new Nt.e((() => {
        var rt, Bt;
        null === (rt = tt.flushNet) || void 0 === rt || rt.call(tt), null === (Bt = Wt) || void 0 === Bt || Bt.reject(new Nt.f(nt ? "socket" : "socket_unopened"))
      }));
      xt.addEventListener("open", (() => {
        nt = !0, null === jt || void 0 === jt || jt.socketOpened()
      }), {
        once: !0
      });
      let Pt = !1;
      const ct = () => {
        if (Pt) return;
        if (Pt = !0, wt(), gt && (xt.removeEventListener("close", Xt), !Kt && !(null !== Dt && void 0 !== Dt && Dt.aborted && (0, St.g)(Dt) instanceof Yt.p))) return void(Zt || tt.closeSocket(ht));
        Kt && tt.leaveRoom(ht) || tt.sendRaw(ht, Yt.k) ? it(kt, (() => {
          tt.closeSocket(ht)
        }), Yt.e) : tt.closeSocket(ht)
      };
      try {
        await new Promise(((rt, Bt) => {
          const kt = () => {
            var rt;
            gt && (null === (rt = tt.flushNet) || void 0 === rt || rt.call(tt));
            Bt((0, St.g)(Dt))
          };
          null === Dt || void 0 === Dt || Dt.addEventListener("abort", kt, {
            once: !0
          }), Wt = {
            resolve: () => {
              null === Dt || void 0 === Dt || Dt.removeEventListener("abort", kt), rt()
            },
            reject: tt => {
              null === Dt || void 0 === Dt || Dt.removeEventListener("abort", kt), Bt(tt)
            }
          };
          for (const [tt, St, Nt] of ft.splice(0)) tt === Ut && Qt(St, Nt)
        })), null === jt || void 0 === jt || jt.answered()
      } catch (bt) {
        throw ct(), bt
      } finally {
        null === jt || void 0 === jt || jt.stop()
      }
      gt && xt.removeEventListener("close", Xt);
      return {
        conn: ht,
        seat: Bt,
        leave: ct,
        detach: () => {
          Pt = !0, wt()
        },
        endJoinAd: () => !Pt && tt.sendRaw(ht, dt)
      }
    }
    async function ft(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const St = Mt(tt, await (0, Dt.e)(tt, rt, Bt, kt), kt);
        St.binaryType = "arraybuffer", await new Promise((tt => {
          const rt = it(kt, (() => {
            St.close(), tt()
          }), Yt.e);
          St.addEventListener("open", (() => {
            St.send(Yt.k)
          })), St.addEventListener("close", (() => {
            rt(), tt()
          }))
        }))
      } catch (St) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", St)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);