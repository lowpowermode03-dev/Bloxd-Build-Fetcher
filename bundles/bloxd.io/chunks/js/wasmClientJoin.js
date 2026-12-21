export const id = 81;
export const ids = [81];
export const modules = {
  43559: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => OE,
      f: () => CE
    });
    const uE = new TextDecoder;

    function OE(EE) {
      const mE = new pE(EE),
        XE = mE.value();
      if (mE.at !== EE.length) throw new Error(`msgpack: ${EE.length-mE.at} bytes after the value`);
      return XE
    }
    class pE {
      constructor(EE) {
        this.bytes = EE, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(EE.buffer, EE.byteOffset, EE.byteLength)
      }
      value() {
        const EE = this.u8();
        if (EE <= 127) return EE;
        if (EE >= 224) return EE - 256;
        if (EE >= 128 && EE <= 143) return this.map(15 & EE);
        if (EE >= 144 && EE <= 159) return this.array(15 & EE);
        if (EE >= 160 && EE <= 191) return this.str(31 & EE);
        switch (EE) {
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
            throw new Error(`msgpack: unknown byte 0x${EE.toString(16)} at ${this.at-1}`)
        }
      }
      take(EE) {
        const mE = this.at;
        if (mE + EE > this.bytes.length) throw new Error(`msgpack: ${EE} bytes past the end at ${mE}`);
        return this.at = mE + EE, mE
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
      int64(EE) {
        const mE = this.take(8);
        return EE ? this.view.getBigInt64(mE, !1) : this.view.getBigUint64(mE, !1)
      }
      str(EE) {
        const mE = this.take(EE),
          XE = this.bytes;
        if (EE < 16) {
          let OE = "";
          for (let pE = mE; pE < mE + EE; pE++) {
            const lE = XE[pE];
            if (lE >= 128) return uE.decode(XE.subarray(mE, mE + EE));
            OE += String.fromCharCode(lE)
          }
          return OE
        }
        return uE.decode(XE.subarray(mE, mE + EE))
      }
      bin(EE) {
        const mE = this.take(EE);
        return this.bytes.subarray(mE, mE + EE)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(EE) {
        this.enter();
        const mE = [];
        for (let XE = 0; XE < EE; XE++) mE.push(this.value());
        return this.depth--, mE
      }
      map(EE) {
        this.enter();
        const mE = {};
        for (let XE = 0; XE < EE; XE++) {
          const EE = this.value(),
            XE = this.value();
          mE["__proto__" === EE ? "__proto_" : String(EE)] = XE
        }
        return this.depth--, mE
      }
      ext(EE) {
        const mE = this.view.getInt8(this.take(1)),
          XE = this.take(EE);
        if (0 !== mE) {
          if (-1 === mE) {
            if (1 === EE) return new Date(NaN);
            if (4 === EE) return new Date(1e3 * this.view.getUint32(XE, !1));
            if (8 === EE) {
              const EE = this.view.getUint32(XE, !1),
                mE = EE >>> 2,
                uE = 4294967296 * (3 & EE) + this.view.getUint32(XE + 4, !1);
              return new Date(1e3 * uE + mE / 1e6)
            }
            if (12 === EE) {
              const EE = this.view.getUint32(XE, !1),
                mE = 4294967296 * this.view.getInt32(XE + 4, !1) + this.view.getUint32(XE + 8, !1);
              return new Date(1e3 * mE + EE / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${mE} of ${EE} bytes`)
        }
      }
    }
    const lE = new TextEncoder,
      UE = -(2n ** 63n),
      DE = 2n ** 63n - 1n,
      qE = 2n ** 64n - 1n;

    function CE(EE) {
      const mE = new IE;
      return mE.value(EE, 0), mE.bytes()
    }
    class IE {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(EE, mE) {
        if (mE > 512) throw new Error("msgpack: nested too deep");
        switch (typeof EE) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(EE ? 195 : 194);
          case "number":
            return void this.number(EE);
          case "bigint":
            return void this.bigint(EE);
          case "string":
            return void this.string(EE);
          case "object":
            if (null === EE) this.u8(192);
            else if (EE instanceof Uint8Array) this.head(EE.length, 196, -1, 197, 198), this.room(EE.length), this.buf.set(EE, this.at), this.at += EE.length;
            else if (Array.isArray(EE)) {
              this.head(EE.length, 220, 144, 220, 221);
              for (const XE of EE) this.value(XE, mE + 1)
            } else {
              var XE, uE;
              if (Object.getPrototypeOf(EE) !== Object.prototype && null !== Object.getPrototypeOf(EE)) throw new Error(`msgpack: can't encode a ${null!==(XE=null===(uE=EE.constructor)||void 0===uE?void 0:uE.name)&&void 0!==XE?XE:"object"}`);
              {
                const XE = Object.keys(EE);
                this.head(XE.length, 222, 128, 222, 223);
                for (const uE of XE) this.string(uE), this.value(EE[uE], mE + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof EE)
        }
      }
      number(EE) {
        Number.isInteger(EE) && EE >= -2147483648 && EE <= 4294967295 ? EE >= 0 ? EE < 128 ? this.u8(EE) : EE < 256 ? (this.u8(204), this.u8(EE)) : EE < 65536 ? (this.u8(205), this.u16(EE)) : (this.u8(206), this.u32(EE)) : EE >= -32 ? this.u8(EE + 256) : EE >= -128 ? (this.u8(208), this.u8(EE + 256)) : EE >= -32768 ? (this.u8(209), this.u16(EE + 65536)) : (this.u8(210), this.u32(EE >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, EE, !1), this.at += 8)
      }
      bigint(EE) {
        const mE = EE >= UE && EE <= DE;
        if (!mE && (EE < 0n || EE > qE)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(mE ? 211 : 207), this.room(8), mE ? this.view.setBigInt64(this.at, EE, !1) : this.view.setBigUint64(this.at, EE, !1), this.at += 8
      }
      string(EE) {
        const mE = lE.encode(EE);
        this.head(mE.length, 217, 160, 218, 219), this.room(mE.length), this.buf.set(mE, this.at), this.at += mE.length
      }
      head(EE, mE, XE, uE, OE) {
        XE >= 0 && EE < (160 === XE ? 32 : 16) ? this.u8(XE | EE) : mE !== uE && EE < 256 ? (this.u8(mE), this.u8(EE)) : EE < 65536 ? (this.u8(uE), this.u16(EE)) : (this.u8(OE), this.u32(EE))
      }
      room(EE) {
        if (this.at + EE <= this.buf.length) return;
        let mE = 2 * this.buf.length;
        for (; mE < this.at + EE;) mE *= 2;
        const XE = new Uint8Array(mE);
        XE.set(this.buf.subarray(0, this.at)), this.buf = XE, this.view = new DataView(XE.buffer)
      }
      u8(EE) {
        this.room(1), this.buf[this.at++] = EE
      }
      u16(EE) {
        this.room(2), this.view.setUint16(this.at, EE, !1), this.at += 2
      }
      u32(EE) {
        this.room(4), this.view.setUint32(this.at, EE, !1), this.at += 4
      }
    }
  },
  54766: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      joinRoom: () => IE,
      leaveHeldSeat: () => PE,
      resumeRoom: () => LE
    });
    var uE = XE(739),
      OE = XE(1562),
      pE = XE(9602),
      lE = XE(43559),
      UE = XE(7843),
      DE = XE(41430),
      qE = XE(43738);
    const CE = Uint8Array.of(13, ...(0, lE.f)(uE.h));
    async function IE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await cE(EE, mE, XE)
      } catch (OE) {
        var uE;
        const pE = await (null === (uE = mE.optionsAfterRefusal) || void 0 === uE ? void 0 : uE.call(mE, OE));
        if (!pE) throw OE;
        return cE(EE, {
          ...mE,
          joinOptions: pE
        }, {
          ...XE,
          early: void 0
        })
      }
    }
    async function cE(EE, mE, XE) {
      var uE, pE;
      const {
        signal: lE
      } = XE, UE = () => (0, qE.j)(mE.endpoint, mE.roomName, mE.joinOptions, XE), {
        early: DE
      } = XE, CE = DE ? null !== (uE = await DE.take(lE)) && void 0 !== uE ? uE : await DE.reserveInstead(UE, lE) : await UE();
      return (0, OE.x)(lE), null === (pE = EE.seatTaken) || void 0 === pE || pE.call(EE, CE), AE(EE, mE.endpoint, CE, XE, !1)
    }
    async function LE(EE, mE, XE, uE) {
      let pE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const lE = await (0, qE.g)(mE, XE, uE, pE);
      return (0, OE.x)(pE.signal), AE(EE, mE, lE, pE, !0)
    }

    function ME(EE, mE, XE) {
      const uE = (0, qE.n)(EE, mE);
      return XE.createSocket ? XE.createSocket(uE) : new WebSocket(uE)
    }

    function eE(EE, mE, XE) {
      var uE;
      let OE = !1;
      return (null !== (uE = EE.setTimer) && void 0 !== uE ? uE : (EE, mE) => {
        setTimeout(EE, mE)
      })((() => {
        OE || mE()
      }), XE), () => {
        OE = !0
      }
    }
    async function AE(EE, mE, XE, uE, lE) {
      const {
        signal: qE
      } = uE, IE = ME(mE, XE, uE);
      let cE = !1,
        LE = null,
        AE = null;
      const PE = [];
      let oE = !1,
        JE = !1;
      const TE = EE => {
        var mE;
        JE = !0, null === (mE = AE) || void 0 === mE || mE.reject(new DE.e("the room socket closed before the resume", "closed", EE.code))
      };
      lE && IE.addEventListener("close", TE);
      const yE = (EE, mE) => {
          var XE;
          if (EE === (lE ? UE.R.Resumed : UE.R.Activated)) oE = !0, null === (XE = AE) || void 0 === XE || XE.resolve();
          else if (!lE || EE !== UE.R.ResumeRefused && EE !== UE.R.Activated)
            if (EE === UE.R.Error) {
              var uE;
              null === (uE = AE) || void 0 === uE || uE.reject(new DE.e(`the room refused the join (code ${mE})`, "roomError", mE))
            } else {
              var OE;
              null === (OE = AE) || void 0 === OE || OE.reject(new DE.e("the room socket closed before the join", "closed", mE, null, cE))
            }
          else {
            var pE;
            null === (pE = AE) || void 0 === pE || pE.reject(new DE.p("the core refused the resume: it held no game"))
          }
        },
        bE = EE.onConnection(((EE, mE, XE) => {
          null === LE ? PE.push([EE, mE, XE]) : EE === LE && yE(mE, XE)
        })),
        HE = EE.attachSocket(IE);
      if (null === HE) throw bE(), new DE.e("the core could not take the room socket", "attach");
      var hE;
      (LE = HE, lE) && (null === (hE = uE.onAttached) || void 0 === hE || hE.call(uE));
      const jE = lE ? null : new pE.b((() => {
        var mE, XE;
        null === (mE = EE.flushNet) || void 0 === mE || mE.call(EE), null === (XE = AE) || void 0 === XE || XE.reject(new pE.d(cE ? "socket" : "socket_unopened"))
      }));
      IE.addEventListener("open", (() => {
        cE = !0, null === jE || void 0 === jE || jE.socketOpened()
      }), {
        once: !0
      });
      let zE = !1;
      const QE = () => {
        if (zE) return;
        if (zE = !0, bE(), lE && (IE.removeEventListener("close", TE), !oE && !(null !== qE && void 0 !== qE && qE.aborted && (0, OE.h)(qE) instanceof DE.s))) return void(JE || EE.closeSocket(HE));
        oE && EE.leaveRoom(HE) || EE.sendRaw(HE, DE.l) ? eE(uE, (() => {
          EE.closeSocket(HE)
        }), DE.g) : EE.closeSocket(HE)
      };
      try {
        await new Promise(((mE, XE) => {
          const uE = () => {
            var mE;
            lE && (null === (mE = EE.flushNet) || void 0 === mE || mE.call(EE));
            XE((0, OE.h)(qE))
          };
          null === qE || void 0 === qE || qE.addEventListener("abort", uE, {
            once: !0
          }), AE = {
            resolve: () => {
              null === qE || void 0 === qE || qE.removeEventListener("abort", uE), mE()
            },
            reject: EE => {
              null === qE || void 0 === qE || qE.removeEventListener("abort", uE), XE(EE)
            }
          };
          for (const [EE, OE, pE] of PE.splice(0)) EE === LE && yE(OE, pE)
        })), null === jE || void 0 === jE || jE.answered()
      } catch (SE) {
        throw QE(), SE
      } finally {
        null === jE || void 0 === jE || jE.stop()
      }
      lE && IE.removeEventListener("close", TE);
      return {
        conn: HE,
        seat: XE,
        leave: QE,
        detach: () => {
          zE = !0, bE()
        },
        endJoinAd: () => !zE && EE.sendRaw(HE, CE)
      }
    }
    async function PE(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const OE = ME(EE, await (0, qE.g)(EE, mE, XE, uE), uE);
        OE.binaryType = "arraybuffer", await new Promise((EE => {
          const mE = eE(uE, (() => {
            OE.close(), EE()
          }), DE.g);
          OE.addEventListener("open", (() => {
            OE.send(DE.l)
          })), OE.addEventListener("close", (() => {
            mE(), EE()
          }))
        }))
      } catch (OE) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", OE)
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);