export const id = 81;
export const ids = [81];
export const modules = {
  43934: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI,
      e: () => uI
    });
    const AI = new TextDecoder;

    function XI(II) {
      const LI = new aI(II),
        eI = LI.value();
      if (LI.at !== II.length) throw new Error(`msgpack: ${II.length-LI.at} bytes after the value`);
      return eI
    }
    class aI {
      constructor(II) {
        this.bytes = II, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(II.buffer, II.byteOffset, II.byteLength)
      }
      value() {
        const II = this.u8();
        if (II <= 127) return II;
        if (II >= 224) return II - 256;
        if (II >= 128 && II <= 143) return this.map(15 & II);
        if (II >= 144 && II <= 159) return this.array(15 & II);
        if (II >= 160 && II <= 191) return this.str(31 & II);
        switch (II) {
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
            throw new Error(`msgpack: unknown byte 0x${II.toString(16)} at ${this.at-1}`)
        }
      }
      take(II) {
        const LI = this.at;
        if (LI + II > this.bytes.length) throw new Error(`msgpack: ${II} bytes past the end at ${LI}`);
        return this.at = LI + II, LI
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
      int64(II) {
        const LI = this.take(8);
        return II ? this.view.getBigInt64(LI, !1) : this.view.getBigUint64(LI, !1)
      }
      str(II) {
        const LI = this.take(II),
          eI = this.bytes;
        if (II < 16) {
          let XI = "";
          for (let aI = LI; aI < LI + II; aI++) {
            const KI = eI[aI];
            if (KI >= 128) return AI.decode(eI.subarray(LI, LI + II));
            XI += String.fromCharCode(KI)
          }
          return XI
        }
        return AI.decode(eI.subarray(LI, LI + II))
      }
      bin(II) {
        const LI = this.take(II);
        return this.bytes.subarray(LI, LI + II)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(II) {
        this.enter();
        const LI = [];
        for (let eI = 0; eI < II; eI++) LI.push(this.value());
        return this.depth--, LI
      }
      map(II) {
        this.enter();
        const LI = {};
        for (let eI = 0; eI < II; eI++) {
          const II = this.value(),
            eI = this.value();
          LI["__proto__" === II ? "__proto_" : String(II)] = eI
        }
        return this.depth--, LI
      }
      ext(II) {
        const LI = this.view.getInt8(this.take(1)),
          eI = this.take(II);
        if (0 !== LI) {
          if (-1 === LI) {
            if (1 === II) return new Date(NaN);
            if (4 === II) return new Date(1e3 * this.view.getUint32(eI, !1));
            if (8 === II) {
              const II = this.view.getUint32(eI, !1),
                LI = II >>> 2,
                AI = 4294967296 * (3 & II) + this.view.getUint32(eI + 4, !1);
              return new Date(1e3 * AI + LI / 1e6)
            }
            if (12 === II) {
              const II = this.view.getUint32(eI, !1),
                LI = 4294967296 * this.view.getInt32(eI + 4, !1) + this.view.getUint32(eI + 8, !1);
              return new Date(1e3 * LI + II / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${LI} of ${II} bytes`)
        }
      }
    }
    const KI = new TextEncoder,
      SI = -(2n ** 63n),
      fI = 2n ** 63n - 1n,
      GI = 2n ** 64n - 1n;

    function uI(II) {
      const LI = new yI;
      return LI.value(II, 0), LI.bytes()
    }
    class yI {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(II, LI) {
        if (LI > 512) throw new Error("msgpack: nested too deep");
        switch (typeof II) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(II ? 195 : 194);
          case "number":
            return void this.number(II);
          case "bigint":
            return void this.bigint(II);
          case "string":
            return void this.string(II);
          case "object":
            if (null === II) this.u8(192);
            else if (II instanceof Uint8Array) this.head(II.length, 196, -1, 197, 198), this.room(II.length), this.buf.set(II, this.at), this.at += II.length;
            else if (Array.isArray(II)) {
              this.head(II.length, 220, 144, 220, 221);
              for (const eI of II) this.value(eI, LI + 1)
            } else {
              var eI, AI;
              if (Object.getPrototypeOf(II) !== Object.prototype && null !== Object.getPrototypeOf(II)) throw new Error(`msgpack: can't encode a ${null!==(eI=null===(AI=II.constructor)||void 0===AI?void 0:AI.name)&&void 0!==eI?eI:"object"}`);
              {
                const eI = Object.keys(II);
                this.head(eI.length, 222, 128, 222, 223);
                for (const AI of eI) this.string(AI), this.value(II[AI], LI + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof II)
        }
      }
      number(II) {
        Number.isInteger(II) && II >= -2147483648 && II <= 4294967295 ? II >= 0 ? II < 128 ? this.u8(II) : II < 256 ? (this.u8(204), this.u8(II)) : II < 65536 ? (this.u8(205), this.u16(II)) : (this.u8(206), this.u32(II)) : II >= -32 ? this.u8(II + 256) : II >= -128 ? (this.u8(208), this.u8(II + 256)) : II >= -32768 ? (this.u8(209), this.u16(II + 65536)) : (this.u8(210), this.u32(II >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, II, !1), this.at += 8)
      }
      bigint(II) {
        const LI = II >= SI && II <= fI;
        if (!LI && (II < 0n || II > GI)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(LI ? 211 : 207), this.room(8), LI ? this.view.setBigInt64(this.at, II, !1) : this.view.setBigUint64(this.at, II, !1), this.at += 8
      }
      string(II) {
        const LI = KI.encode(II);
        this.head(LI.length, 217, 160, 218, 219), this.room(LI.length), this.buf.set(LI, this.at), this.at += LI.length
      }
      head(II, LI, eI, AI, XI) {
        eI >= 0 && II < (160 === eI ? 32 : 16) ? this.u8(eI | II) : LI !== AI && II < 256 ? (this.u8(LI), this.u8(II)) : II < 65536 ? (this.u8(AI), this.u16(II)) : (this.u8(XI), this.u32(II))
      }
      room(II) {
        if (this.at + II <= this.buf.length) return;
        let LI = 2 * this.buf.length;
        for (; LI < this.at + II;) LI *= 2;
        const eI = new Uint8Array(LI);
        eI.set(this.buf.subarray(0, this.at)), this.buf = eI, this.view = new DataView(eI.buffer)
      }
      u8(II) {
        this.room(1), this.buf[this.at++] = II
      }
      u16(II) {
        this.room(2), this.view.setUint16(this.at, II, !1), this.at += 2
      }
      u32(II) {
        this.room(4), this.view.setUint32(this.at, II, !1), this.at += 4
      }
    }
  },
  55449: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      joinRoom: () => yI,
      leaveHeldSeat: () => BI,
      resumeRoom: () => HI
    });
    var AI = eI(707),
      XI = eI(1464),
      aI = eI(9409),
      KI = eI(43934),
      SI = eI(7670),
      fI = eI(41820),
      GI = eI(44124);
    const uI = Uint8Array.of(13, ...(0, KI.e)(AI.g));
    async function yI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await TI(II, LI, eI)
      } catch (XI) {
        var AI;
        const aI = await (null === (AI = LI.optionsAfterRefusal) || void 0 === AI ? void 0 : AI.call(LI, XI));
        if (!aI) throw XI;
        return TI(II, {
          ...LI,
          joinOptions: aI
        }, {
          ...eI,
          early: void 0
        })
      }
    }
    async function TI(II, LI, eI) {
      var AI, aI;
      const {
        signal: KI
      } = eI, SI = () => (0, GI.j)(LI.endpoint, LI.roomName, LI.joinOptions, eI), {
        early: fI
      } = eI, uI = fI ? null !== (AI = await fI.take(KI)) && void 0 !== AI ? AI : await fI.reserveInstead(SI, KI) : await SI();
      return (0, XI.r)(KI), null === (aI = II.seatTaken) || void 0 === aI || aI.call(II, uI), JI(II, LI.endpoint, uI, eI, !1)
    }
    async function HI(II, LI, eI, AI) {
      let aI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const KI = await (0, GI.h)(LI, eI, AI, aI);
      return (0, XI.r)(aI.signal), JI(II, LI, KI, aI, !0)
    }

    function vI(II, LI, eI) {
      const AI = (0, GI.m)(II, LI);
      return eI.createSocket ? eI.createSocket(AI) : new WebSocket(AI)
    }

    function cI(II, LI, eI) {
      var AI;
      let XI = !1;
      return (null !== (AI = II.setTimer) && void 0 !== AI ? AI : (II, LI) => {
        setTimeout(II, LI)
      })((() => {
        XI || LI()
      }), eI), () => {
        XI = !0
      }
    }
    async function JI(II, LI, eI, AI, KI) {
      const {
        signal: GI
      } = AI, yI = vI(LI, eI, AI);
      let TI = !1,
        HI = null,
        JI = null;
      const BI = [];
      let hI = !1,
        pI = !1;
      const zI = II => {
        var LI;
        pI = !0, null === (LI = JI) || void 0 === LI || LI.reject(new fI.d("the room socket closed before the resume", "closed", II.code))
      };
      KI && yI.addEventListener("close", zI);
      const dI = (II, LI) => {
          var eI;
          if (II === (KI ? SI.R.Resumed : SI.R.Activated)) hI = !0, null === (eI = JI) || void 0 === eI || eI.resolve();
          else if (!KI || II !== SI.R.ResumeRefused && II !== SI.R.Activated)
            if (II === SI.R.Error) {
              var AI;
              null === (AI = JI) || void 0 === AI || AI.reject(new fI.d(`the room refused the join (code ${LI})`, "roomError", LI))
            } else {
              var XI;
              null === (XI = JI) || void 0 === XI || XI.reject(new fI.d("the room socket closed before the join", "closed", LI, null, TI))
            }
          else {
            var aI;
            null === (aI = JI) || void 0 === aI || aI.reject(new fI.q("the core refused the resume: it held no game"))
          }
        },
        CI = II.onConnection(((II, LI, eI) => {
          null === HI ? BI.push([II, LI, eI]) : II === HI && dI(LI, eI)
        })),
        wI = II.attachSocket(yI);
      if (null === wI) throw CI(), new fI.d("the core could not take the room socket", "attach");
      var mI;
      (HI = wI, KI) && (null === (mI = AI.onAttached) || void 0 === mI || mI.call(AI));
      const UI = KI ? null : new aI.e((() => {
        var LI, eI;
        null === (LI = II.flushNet) || void 0 === LI || LI.call(II), null === (eI = JI) || void 0 === eI || eI.reject(new aI.i(TI ? "socket" : "socket_unopened"))
      }));
      yI.addEventListener("open", (() => {
        TI = !0, null === UI || void 0 === UI || UI.socketOpened()
      }), {
        once: !0
      });
      let sI = !1;
      const WI = () => {
        if (sI) return;
        if (sI = !0, CI(), KI && (yI.removeEventListener("close", zI), !hI && !(null !== GI && void 0 !== GI && GI.aborted && (0, XI.f)(GI) instanceof fI.s))) return void(pI || II.closeSocket(wI));
        hI && II.leaveRoom(wI) || II.sendRaw(wI, fI.l) ? cI(AI, (() => {
          II.closeSocket(wI)
        }), fI.h) : II.closeSocket(wI)
      };
      try {
        await new Promise(((LI, eI) => {
          const AI = () => {
            var LI;
            KI && (null === (LI = II.flushNet) || void 0 === LI || LI.call(II));
            eI((0, XI.f)(GI))
          };
          null === GI || void 0 === GI || GI.addEventListener("abort", AI, {
            once: !0
          }), JI = {
            resolve: () => {
              null === GI || void 0 === GI || GI.removeEventListener("abort", AI), LI()
            },
            reject: II => {
              null === GI || void 0 === GI || GI.removeEventListener("abort", AI), eI(II)
            }
          };
          for (const [II, XI, aI] of BI.splice(0)) II === HI && dI(XI, aI)
        })), null === UI || void 0 === UI || UI.answered()
      } catch (FI) {
        throw WI(), FI
      } finally {
        null === UI || void 0 === UI || UI.stop()
      }
      KI && yI.removeEventListener("close", zI);
      return {
        conn: wI,
        seat: eI,
        leave: WI,
        detach: () => {
          sI = !0, CI()
        },
        endJoinAd: () => !sI && II.sendRaw(wI, uI)
      }
    }
    async function BI(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const XI = vI(II, await (0, GI.h)(II, LI, eI, AI), AI);
        XI.binaryType = "arraybuffer", await new Promise((II => {
          const LI = cI(AI, (() => {
            XI.close(), II()
          }), fI.h);
          XI.addEventListener("open", (() => {
            XI.send(fI.l)
          })), XI.addEventListener("close", (() => {
            LI(), II()
          }))
        }))
      } catch (XI) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", XI)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);