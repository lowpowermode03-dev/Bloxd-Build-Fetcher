export const id = 81;
export const ids = [81];
export const modules = {
  44086: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF,
      h: () => NF
    });
    const EF = new TextDecoder;

    function VF(FF) {
      const LF = new UF(FF),
        yF = LF.value();
      if (LF.at !== FF.length) throw new Error(`msgpack: ${FF.length-LF.at} bytes after the value`);
      return yF
    }
    class UF {
      constructor(FF) {
        this.bytes = FF, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(FF.buffer, FF.byteOffset, FF.byteLength)
      }
      value() {
        const FF = this.u8();
        if (FF <= 127) return FF;
        if (FF >= 224) return FF - 256;
        if (FF >= 128 && FF <= 143) return this.map(15 & FF);
        if (FF >= 144 && FF <= 159) return this.array(15 & FF);
        if (FF >= 160 && FF <= 191) return this.str(31 & FF);
        switch (FF) {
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
            throw new Error(`msgpack: unknown byte 0x${FF.toString(16)} at ${this.at-1}`)
        }
      }
      take(FF) {
        const LF = this.at;
        if (LF + FF > this.bytes.length) throw new Error(`msgpack: ${FF} bytes past the end at ${LF}`);
        return this.at = LF + FF, LF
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
      int64(FF) {
        const LF = this.take(8);
        return FF ? this.view.getBigInt64(LF, !1) : this.view.getBigUint64(LF, !1)
      }
      str(FF) {
        const LF = this.take(FF),
          yF = this.bytes;
        if (FF < 16) {
          let VF = "";
          for (let UF = LF; UF < LF + FF; UF++) {
            const ZF = yF[UF];
            if (ZF >= 128) return EF.decode(yF.subarray(LF, LF + FF));
            VF += String.fromCharCode(ZF)
          }
          return VF
        }
        return EF.decode(yF.subarray(LF, LF + FF))
      }
      bin(FF) {
        const LF = this.take(FF);
        return this.bytes.subarray(LF, LF + FF)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(FF) {
        this.enter();
        const LF = [];
        for (let yF = 0; yF < FF; yF++) LF.push(this.value());
        return this.depth--, LF
      }
      map(FF) {
        this.enter();
        const LF = {};
        for (let yF = 0; yF < FF; yF++) {
          const FF = this.value(),
            yF = this.value();
          LF["__proto__" === FF ? "__proto_" : String(FF)] = yF
        }
        return this.depth--, LF
      }
      ext(FF) {
        const LF = this.view.getInt8(this.take(1)),
          yF = this.take(FF);
        if (0 !== LF) {
          if (-1 === LF) {
            if (1 === FF) return new Date(NaN);
            if (4 === FF) return new Date(1e3 * this.view.getUint32(yF, !1));
            if (8 === FF) {
              const FF = this.view.getUint32(yF, !1),
                LF = FF >>> 2,
                EF = 4294967296 * (3 & FF) + this.view.getUint32(yF + 4, !1);
              return new Date(1e3 * EF + LF / 1e6)
            }
            if (12 === FF) {
              const FF = this.view.getUint32(yF, !1),
                LF = 4294967296 * this.view.getInt32(yF + 4, !1) + this.view.getUint32(yF + 8, !1);
              return new Date(1e3 * LF + FF / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${LF} of ${FF} bytes`)
        }
      }
    }
    const ZF = new TextEncoder,
      pF = -(2n ** 63n),
      uF = 2n ** 63n - 1n,
      HF = 2n ** 64n - 1n;

    function NF(FF) {
      const LF = new rF;
      return LF.value(FF, 0), LF.bytes()
    }
    class rF {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(FF, LF) {
        if (LF > 512) throw new Error("msgpack: nested too deep");
        switch (typeof FF) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(FF ? 195 : 194);
          case "number":
            return void this.number(FF);
          case "bigint":
            return void this.bigint(FF);
          case "string":
            return void this.string(FF);
          case "object":
            if (null === FF) this.u8(192);
            else if (FF instanceof Uint8Array) this.head(FF.length, 196, -1, 197, 198), this.room(FF.length), this.buf.set(FF, this.at), this.at += FF.length;
            else if (Array.isArray(FF)) {
              this.head(FF.length, 220, 144, 220, 221);
              for (const yF of FF) this.value(yF, LF + 1)
            } else {
              var yF, EF;
              if (Object.getPrototypeOf(FF) !== Object.prototype && null !== Object.getPrototypeOf(FF)) throw new Error(`msgpack: can't encode a ${null!==(yF=null===(EF=FF.constructor)||void 0===EF?void 0:EF.name)&&void 0!==yF?yF:"object"}`);
              {
                const yF = Object.keys(FF);
                this.head(yF.length, 222, 128, 222, 223);
                for (const EF of yF) this.string(EF), this.value(FF[EF], LF + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof FF)
        }
      }
      number(FF) {
        Number.isInteger(FF) && FF >= -2147483648 && FF <= 4294967295 ? FF >= 0 ? FF < 128 ? this.u8(FF) : FF < 256 ? (this.u8(204), this.u8(FF)) : FF < 65536 ? (this.u8(205), this.u16(FF)) : (this.u8(206), this.u32(FF)) : FF >= -32 ? this.u8(FF + 256) : FF >= -128 ? (this.u8(208), this.u8(FF + 256)) : FF >= -32768 ? (this.u8(209), this.u16(FF + 65536)) : (this.u8(210), this.u32(FF >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, FF, !1), this.at += 8)
      }
      bigint(FF) {
        const LF = FF >= pF && FF <= uF;
        if (!LF && (FF < 0n || FF > HF)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(LF ? 211 : 207), this.room(8), LF ? this.view.setBigInt64(this.at, FF, !1) : this.view.setBigUint64(this.at, FF, !1), this.at += 8
      }
      string(FF) {
        const LF = ZF.encode(FF);
        this.head(LF.length, 217, 160, 218, 219), this.room(LF.length), this.buf.set(LF, this.at), this.at += LF.length
      }
      head(FF, LF, yF, EF, VF) {
        yF >= 0 && FF < (160 === yF ? 32 : 16) ? this.u8(yF | FF) : LF !== EF && FF < 256 ? (this.u8(LF), this.u8(FF)) : FF < 65536 ? (this.u8(EF), this.u16(FF)) : (this.u8(VF), this.u32(FF))
      }
      room(FF) {
        if (this.at + FF <= this.buf.length) return;
        let LF = 2 * this.buf.length;
        for (; LF < this.at + FF;) LF *= 2;
        const yF = new Uint8Array(LF);
        yF.set(this.buf.subarray(0, this.at)), this.buf = yF, this.view = new DataView(yF.buffer)
      }
      u8(FF) {
        this.room(1), this.buf[this.at++] = FF
      }
      u16(FF) {
        this.room(2), this.view.setUint16(this.at, FF, !1), this.at += 2
      }
      u32(FF) {
        this.room(4), this.view.setUint32(this.at, FF, !1), this.at += 4
      }
    }
  },
  55357: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      joinRoom: () => rF,
      leaveHeldSeat: () => bF,
      resumeRoom: () => CF
    });
    var EF = yF(683),
      VF = yF(1494),
      UF = yF(9539),
      ZF = yF(44086),
      pF = yF(7751),
      uF = yF(41926),
      HF = yF(44249);
    const NF = Uint8Array.of(13, ...(0, ZF.h)(EF.h));
    async function rF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await AF(FF, LF, yF)
      } catch (VF) {
        var EF;
        const UF = await (null === (EF = LF.optionsAfterRefusal) || void 0 === EF ? void 0 : EF.call(LF, VF));
        if (!UF) throw VF;
        return AF(FF, {
          ...LF,
          joinOptions: UF
        }, {
          ...yF,
          early: void 0
        })
      }
    }
    async function AF(FF, LF, yF) {
      var EF, UF;
      const {
        signal: ZF
      } = yF, pF = () => (0, HF.i)(LF.endpoint, LF.roomName, LF.joinOptions, yF), {
        early: uF
      } = yF, NF = uF ? null !== (EF = await uF.take(ZF)) && void 0 !== EF ? EF : await uF.reserveInstead(pF, ZF) : await pF();
      return (0, VF.y)(ZF), null === (UF = FF.seatTaken) || void 0 === UF || UF.call(FF, NF), eF(FF, LF.endpoint, NF, yF, !1)
    }
    async function CF(FF, LF, yF, EF) {
      let UF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const ZF = await (0, HF.f)(LF, yF, EF, UF);
      return (0, VF.y)(UF.signal), eF(FF, LF, ZF, UF, !0)
    }

    function JF(FF, LF, yF) {
      const EF = (0, HF.k)(FF, LF);
      return yF.createSocket ? yF.createSocket(EF) : new WebSocket(EF)
    }

    function GF(FF, LF, yF) {
      var EF;
      let VF = !1;
      return (null !== (EF = FF.setTimer) && void 0 !== EF ? EF : (FF, LF) => {
        setTimeout(FF, LF)
      })((() => {
        VF || LF()
      }), yF), () => {
        VF = !0
      }
    }
    async function eF(FF, LF, yF, EF, ZF) {
      const {
        signal: HF
      } = EF, rF = JF(LF, yF, EF);
      let AF = !1,
        CF = null,
        eF = null;
      const bF = [];
      let vF = !1,
        QF = !1;
      const MF = FF => {
        var LF;
        QF = !0, null === (LF = eF) || void 0 === LF || LF.reject(new uF.e("the room socket closed before the resume", "closed", FF.code))
      };
      ZF && rF.addEventListener("close", MF);
      const wF = (FF, LF) => {
          var yF;
          if (FF === (ZF ? pF.Q.Resumed : pF.Q.Activated)) vF = !0, null === (yF = eF) || void 0 === yF || yF.resolve();
          else if (!ZF || FF !== pF.Q.ResumeRefused && FF !== pF.Q.Activated)
            if (FF === pF.Q.Error) {
              var EF;
              null === (EF = eF) || void 0 === EF || EF.reject(new uF.e(`the room refused the join (code ${LF})`, "roomError", LF))
            } else {
              var VF;
              null === (VF = eF) || void 0 === VF || VF.reject(new uF.e("the room socket closed before the join", "closed", LF, null, AF))
            }
          else {
            var UF;
            null === (UF = eF) || void 0 === UF || UF.reject(new uF.p("the core refused the resume: it held no game"))
          }
        },
        aF = FF.onConnection(((FF, LF, yF) => {
          null === CF ? bF.push([FF, LF, yF]) : FF === CF && wF(LF, yF)
        })),
        RF = FF.attachSocket(rF);
      if (null === RF) throw aF(), new uF.e("the core could not take the room socket", "attach");
      var qF;
      (CF = RF, ZF) && (null === (qF = EF.onAttached) || void 0 === qF || qF.call(EF));
      const gF = ZF ? null : new UF.c((() => {
        var LF, yF;
        null === (LF = FF.flushNet) || void 0 === LF || LF.call(FF), null === (yF = eF) || void 0 === yF || yF.reject(new UF.g(AF ? "socket" : "socket_unopened"))
      }));
      rF.addEventListener("open", (() => {
        AF = !0, null === gF || void 0 === gF || gF.socketOpened()
      }), {
        once: !0
      });
      let fF = !1;
      const tF = () => {
        if (fF) return;
        if (fF = !0, aF(), ZF && (rF.removeEventListener("close", MF), !vF && !(null !== HF && void 0 !== HF && HF.aborted && (0, VF.f)(HF) instanceof uF.t))) return void(QF || FF.closeSocket(RF));
        vF && FF.leaveRoom(RF) || FF.sendRaw(RF, uF.m) ? GF(EF, (() => {
          FF.closeSocket(RF)
        }), uF.f) : FF.closeSocket(RF)
      };
      try {
        await new Promise(((LF, yF) => {
          const EF = () => {
            var LF;
            ZF && (null === (LF = FF.flushNet) || void 0 === LF || LF.call(FF));
            yF((0, VF.f)(HF))
          };
          null === HF || void 0 === HF || HF.addEventListener("abort", EF, {
            once: !0
          }), eF = {
            resolve: () => {
              null === HF || void 0 === HF || HF.removeEventListener("abort", EF), LF()
            },
            reject: FF => {
              null === HF || void 0 === HF || HF.removeEventListener("abort", EF), yF(FF)
            }
          };
          for (const [FF, VF, UF] of bF.splice(0)) FF === CF && wF(VF, UF)
        })), null === gF || void 0 === gF || gF.answered()
      } catch (XF) {
        throw tF(), XF
      } finally {
        null === gF || void 0 === gF || gF.stop()
      }
      ZF && rF.removeEventListener("close", MF);
      return {
        conn: RF,
        seat: yF,
        leave: tF,
        detach: () => {
          fF = !0, aF()
        },
        endJoinAd: () => !fF && FF.sendRaw(RF, NF)
      }
    }
    async function bF(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const VF = JF(FF, await (0, HF.f)(FF, LF, yF, EF), EF);
        VF.binaryType = "arraybuffer", await new Promise((FF => {
          const LF = GF(EF, (() => {
            VF.close(), FF()
          }), uF.f);
          VF.addEventListener("open", (() => {
            VF.send(uF.m)
          })), VF.addEventListener("close", (() => {
            LF(), FF()
          }))
        }))
      } catch (VF) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", VF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);