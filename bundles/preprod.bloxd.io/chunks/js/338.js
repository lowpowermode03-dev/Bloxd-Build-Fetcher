export const id = 338;
export const ids = [338];
export const modules = {
  43553: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => DE,
      f: () => UE,
      g: () => lE
    });
    var uE = XE(43559),
      OE = XE(7843),
      pE = XE(43562);

    function lE(EE) {
      return EE.payloadKind === OE.xc.Msgpack ? (0, uE.e)(EE.payload) : void 0
    }

    function UE(EE, mE) {
      if (mE.payloadKind === OE.xc.Bytes || mE.payloadKind === OE.xc.MsgpackBin) return (0, pE.e)(EE, mE.payload)
    }

    function DE(EE) {
      return null !== EE && "object" === typeof EE
    }
  },
  43571: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => IE,
      g: () => cE,
      k: () => LE,
      o: () => CE,
      q: () => AE
    });
    var uE = XE(7843),
      OE = XE(41392);
    const pE = new Map,
      lE = new Set,
      UE = new Set;
    let DE = 0,
      qE = 0;

    function CE(EE, mE) {
      let XE = pE.get(EE);
      return XE || (XE = new Set, pE.set(EE, XE)), XE.add(mE), () => {
        XE.delete(mE)
      }
    }

    function IE() {
      return 0 !== DE
    }

    function cE(EE) {
      return lE.add(EE), () => {
        lE.delete(EE)
      }
    }

    function LE(EE) {
      return UE.add(EE), () => {
        UE.delete(EE)
      }
    }
    const ME = "A raw message listener threw";

    function eE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lE;
      for (const uE of mE) try {
        uE()
      } catch (XE) {
        EE ? (0, OE.l)(XE, ME) : console.error(ME, XE)
      }
    }
    const AE = {
      fire: function(EE) {
        if ("connection" === EE.type) {
          const mE = EE.phase === uE.R.Activated && EE.conn !== DE && EE.conn > qE,
            XE = (EE.phase === uE.R.Left || EE.phase === uE.R.Closed) && EE.conn === DE;
          return void(mE || XE ? (DE = mE ? EE.conn : 0, eE(!0)) : EE.phase === uE.R.Resumed && 0 !== DE && EE.conn > qE && (DE = EE.conn, eE(!0, UE)))
        }
        const mE = pE.get(EE.iD);
        if (mE && EE.conn === DE && 0 !== DE)
          for (const uE of mE) try {
            uE(EE)
          } catch (XE) {
            (0, OE.l)(XE, ME)
          }
      },
      close: function(EE) {
        qE = Math.max(qE, EE, DE), 0 !== DE && (DE = 0, eE(!1))
      }
    }
  },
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
  43562: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE
    });
    var uE = XE(43546);
    const OE = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class pE {
      constructor(EE) {
        this.buf = EE, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let EE = this.u8(),
          mE = 127 & EE,
          XE = 128;
        for (; 128 & EE;) {
          if (XE > 2 ** 63) throw new RangeError("avro: varint too long");
          EE = this.u8(), mE += (127 & EE) * XE, XE *= 128
        }
        return mE % 2 === 1 ? -(mE + 1) / 2 : mE / 2
      }
      float() {
        const EE = this.take(4);
        return this.floats().getFloat32(EE, !0)
      }
      double() {
        const EE = this.take(8);
        return this.floats().getFloat64(EE, !0)
      }
      str() {
        const EE = this.size(),
          mE = this.take(EE),
          XE = mE + EE;
        if (EE <= 32) {
          let EE = "";
          for (let uE = mE; uE < XE; uE++) {
            const pE = this.buf[uE];
            if (pE >= 128) return OE.decode(this.buf.subarray(mE, XE));
            EE += String.fromCharCode(pE)
          }
          return EE
        }
        return OE.decode(this.buf.subarray(mE, XE))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(EE) {
        const mE = this.take(EE);
        return this.buf.slice(mE, mE + EE)
      }
      index(EE) {
        const mE = this.long();
        if (!(mE >= 0 && mE < EE)) throw new RangeError(`avro: index ${mE} of ${EE}`);
        return mE
      }
      MI(EE) {
        const mE = [];
        for (let XE = this.long(); 0 !== XE; XE = this.long()) {
          XE = this.block(XE);
          for (let uE = 0; uE < XE; uE++) mE.push(EE(this))
        }
        return mE
      }
      map(EE) {
        const mE = {};
        for (let XE = this.long(); 0 !== XE; XE = this.long()) {
          XE = this.block(XE);
          for (let uE = 0; uE < XE; uE++) {
            mE[this.str()] = EE(this)
          }
        }
        return mE
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(EE) {
        let mE = EE;
        if (mE < 0 && (mE = -mE, this.long()), mE > this.buf.length - this.at) throw new RangeError(`avro: block of ${mE} items in ${this.buf.length-this.at} bytes`);
        return mE
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const EE = this.long();
        if (EE < 0) throw new RangeError(`avro: length ${EE}`);
        return EE
      }
      u8() {
        const EE = this.buf[this.at];
        if (void 0 === EE) throw new RangeError("avro: truncated");
        return this.at++, EE
      }
      take(EE) {
        const mE = this.at;
        if (EE > this.buf.length - mE) throw new RangeError("avro: truncated");
        return this.at = mE + EE, mE
      }
    }

    function lE(EE, mE) {
      const XE = new pE(mE),
        OE = (0, uE.sb)(EE, XE);
      return XE.end(), OE
    }
  },
  43546: (EE, mE, XE) => {
    XE.d(mE, {
      D: () => lE,
      H: () => QE,
      I: () => OE,
      K: () => UE,
      L: () => LE,
      P: () => jE,
      T: () => hE,
      W: () => bE,
      Z: () => CE,
      b: () => yE,
      bb: () => IE,
      db: () => zE,
      e: () => AE,
      gb: () => ME,
      h: () => PE,
      jb: () => JE,
      l: () => oE,
      lb: () => eE,
      o: () => HE,
      ob: () => DE,
      q: () => uE,
      sb: () => SE,
      t: () => pE,
      v: () => TE,
      y: () => cE,
      z: () => qE
    });
    const uE = 2,
      OE = 12,
      pE = 27,
      lE = 40,
      UE = 52,
      DE = 59,
      qE = 63,
      CE = 83,
      IE = 84,
      cE = 89,
      LE = 91,
      ME = 93,
      eE = 94,
      AE = 95,
      PE = 97,
      oE = 101,
      JE = 102,
      TE = 73,
      yE = 16,
      bE = 86,
      HE = 60,
      hE = 17,
      jE = 56,
      zE = 100,
      QE = 81;

    function SE(EE, mE) {
      switch (EE) {
        case uE:
          return function(EE) {
            return {
              WE: rE(EE),
              FE: EE.float(),
              wE: EE.long()
            }
          }(mE);
        case OE:
          return function(EE) {
            return {
              rE: fE(EE),
              ZE: fE(EE)
            }
          }(mE);
        case pE:
          return function(EE) {
            return {
              kp: EE.bool(),
              rp: fE(EE)
            }
          }(mE);
        case lE:
          return mE.str();
        case UE:
          return function(EE) {
            return {
              id: EE.long(),
              xu: lm(EE)
            }
          }(mE);
        case DE:
          return function(EE) {
            return {
              um: fE(EE),
              Om: Dm(EE)
            }
          }(mE);
        case qE:
          return mE.str();
        case CE:
        case IE:
          return mE.long();
        case cE:
          return function(EE) {
            return {
              dE: EE.long(),
              aE: EE.bool(),
              tE: EE.float()
            }
          }(mE);
        case LE:
          return mE.long();
        case ME:
          return function(EE) {
            return {
              Lp: EE.bool(),
              Mp: Im(EE)
            }
          }(mE);
        case eE:
          return function(EE) {
            return {
              id: EE.str(),
              position: Cm(EE),
              np: cm(EE),
              style: FE(EE),
              Yp: EE.bool()
            }
          }(mE);
        case AE:
          return function(EE) {
            return {
              id: fE(EE)
            }
          }(mE);
        case PE:
          return function(EE) {
            return {
              qE: EE.long(),
              CE: EE.str(),
              IE: Om(EE),
              cE: Om(EE),
              LE: fE(EE),
              ME: fE(EE),
              eE: fE(EE),
              AE: fE(EE),
              PE: fE(EE),
              oE: Om(EE),
              JE: Om(EE),
              TE: fE(EE),
              yE: fE(EE),
              bE: fE(EE)
            }
          }(mE);
        case oE:
          return mE.str();
        case JE:
          return mE.long();
        case TE:
          return function(EE) {
            return {
              sE: EE.long(),
              RE: EE.str(),
              fE: EE.float()
            }
          }(mE);
        case yE:
          return function(EE) {
            return {
              Rm: EE.bool(),
              Bm: fE(EE),
              fm: EE.str(),
              Km: Mm(EE),
              gm: Mm(EE),
              Wm: EE.bool(),
              xm: EE.long(),
              Nm: em(EE)
            }
          }(mE);
        case bE:
          return function(EE) {
            return {
              fO: fE(EE)
            }
          }(mE);
        case HE:
          return function(EE) {
            return {
              GE: EE.str(),
              vE: EE.str(),
              nE: Am(EE),
              VE: EE.str(),
              YE: aE(EE),
              kE: EE.float()
            }
          }(mE);
        case hE:
          return function(EE) {
            return {
              GE: EE.str(),
              vE: EE.str(),
              nE: Am(EE)
            }
          }(mE);
        case jE:
          return function(EE) {
            return EE.MI(Pm)
          }(mE);
        case zE:
          return function(EE) {
            return {
              hE: Jm(EE),
              iE: vE(EE)
            }
          }(mE);
        case QE:
          return function(EE) {
            return {
              km: EE.bool(),
              rm: fE(EE),
              Zm: ym(EE),
              am: Wm(EE),
              WX: EE.bool()
            }
          }(mE);
        default:
          throw new Error(`no reader for to-client message ${EE}`)
      }
    }

    function iE(EE) {
      return {
        entityName: EE.str()
      }
    }

    function sE(EE) {
      const mE = EE.index(4);
      return 0 === mE ? EE.str() : 1 === mE ? EE.long() : 2 === mE ? EE.bool() : iE(EE)
    }

    function RE(EE) {
      return 0 === EE.index(2) ? null : function(EE) {
        return EE.map(sE)
      }(EE)
    }

    function BE(EE) {
      return {
        translationKey: EE.str(),
        params: RE(EE)
      }
    }

    function fE(EE) {
      return 0 === EE.index(2) ? null : EE.str()
    }

    function KE(EE) {
      return 0 === EE.index(2) ? null : function(EE) {
        return {
          color: fE(EE),
          colour: fE(EE),
          fontSize: fE(EE)
        }
      }(EE)
    }

    function gE(EE) {
      return {
        icon: EE.str(),
        style: KE(EE)
      }
    }

    function WE(EE) {
      const mE = EE.index(3);
      return 0 === mE ? {
        string: EE.str()
      } : 1 === mE ? {
        styledEntityName: iE(EE)
      } : {
        styledTranslatedText: BE(EE)
      }
    }

    function xE(EE) {
      const mE = EE.index(3);
      return 0 === mE ? null : 1 === mE ? EE.str() : EE.long()
    }

    function NE(EE) {
      return 0 === EE.index(2) ? null : EE.float()
    }

    function FE(EE) {
      return 0 === EE.index(2) ? null : function(EE) {
        return {
          color: fE(EE),
          colour: fE(EE),
          fontWeight: xE(EE),
          fontStyle: fE(EE),
          fontSize: fE(EE),
          opacity: NE(EE)
        }
      }(EE)
    }

    function wE(EE) {
      return {
        str: WE(EE),
        style: FE(EE),
        clickableUrl: fE(EE)
      }
    }

    function GE(EE) {
      return EE.str()
    }

    function vE(EE) {
      return EE.MI(GE)
    }

    function nE(EE) {
      return 0 === EE.index(2) ? null : vE(EE)
    }

    function VE(EE) {
      return {
        type: EE.str(),
        progress: EE.float(),
        width: fE(EE),
        height: fE(EE),
        colours: nE(EE),
        backgroundColour: fE(EE)
      }
    }

    function YE(EE) {
      return {
        type: EE.str(),
        action: EE.str(),
        style: FE(EE)
      }
    }

    function kE(EE) {
      const mE = EE.index(7);
      return 0 === mE ? {
        string: EE.str()
      } : 1 === mE ? {
        entityName: iE(EE)
      } : 2 === mE ? {
        translatedText: BE(EE)
      } : 3 === mE ? {
        styledIcon: gE(EE)
      } : 4 === mE ? {
        xE: wE(EE)
      } : 5 === mE ? {
        styledProgressBar: VE(EE)
      } : {
        styledKeyBinding: YE(EE)
      }
    }

    function rE(EE) {
      return EE.MI(kE)
    }
    const ZE = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function dE(EE) {
      return ZE[EE.index(5)]
    }

    function aE(EE) {
      return 0 === EE.index(2) ? null : EE.double()
    }

    function tE(EE) {
      return 0 === EE.index(2) ? null : function(EE) {
        return {
          vu: aE(EE),
          nu: EE.double(),
          Vu: EE.double(),
          Yu: EE.bool(),
          description: rE(EE),
          ku: EE.str(),
          scale: aE(EE),
          rotation: aE(EE)
        }
      }(EE)
    }

    function Em(EE) {
      return 0 === EE.index(2) ? null : EE.bool()
    }

    function mm(EE) {
      return 0 === EE.index(2) ? null : function(EE) {
        return {
          Zu: EE.double(),
          icon: EE.str(),
          label: rE(EE),
          du: EE.bool(),
          scale: aE(EE),
          rotation: aE(EE),
          au: Em(EE)
        }
      }(EE)
    }

    function Xm(EE) {
      return 0 === EE.index(2) ? null : function(EE) {
        return {
          vu: aE(EE),
          EO: EE.double(),
          mO: EE.double(),
          XO: EE.double(),
          gravity: EE.double(),
          uO: EE.double(),
          OO: EE.double(),
          pO: EE.double(),
          Yu: EE.bool(),
          description: rE(EE),
          icon: fE(EE)
        }
      }(EE)
    }

    function um(EE) {
      return 0 === EE.index(2) ? null : function(EE) {
        return {
          speed: EE.double(),
          UO: EE.double(),
          label: rE(EE),
          icon: fE(EE),
          scale: aE(EE),
          rotation: aE(EE)
        }
      }(EE)
    }

    function Om(EE) {
      return 0 === EE.index(2) ? null : EE.long()
    }

    function pm(EE) {
      return 0 === EE.index(2) ? null : function(EE) {
        return {
          qO: EE.long(),
          CO: EE.double(),
          IO: EE.double(),
          cO: Om(EE),
          label: rE(EE),
          icon: fE(EE)
        }
      }(EE)
    }

    function lm(EE) {
      return {
        type: dE(EE),
        progressBar: tE(EE),
        timedClick: mm(EE),
        gravityBar: Xm(EE),
        precisionBar: um(EE),
        rhythmClick: pm(EE)
      }
    }
    const Um = ["playerGone", "rateLimited"];

    function Dm(EE) {
      return 0 === EE.index(2) ? null : function(EE) {
        return Um[EE.index(2)]
      }(EE)
    }

    function qm(EE) {
      return EE.float()
    }

    function Cm(EE) {
      return EE.MI(qm)
    }

    function Im(EE) {
      return 0 === EE.index(2) ? null : Cm(EE)
    }

    function cm(EE) {
      return 0 === EE.index(2) ? null : rE(EE)
    }

    function Lm(EE) {
      return EE.long()
    }

    function Mm(EE) {
      return 0 === EE.index(2) ? null : function(EE) {
        return EE.MI(Lm)
      }(EE)
    }

    function em(EE) {
      return 0 === EE.index(2) ? null : function(EE) {
        return {
          wm: EE.str(),
          Gm: EE.long()
        }
      }(EE)
    }

    function Am(EE) {
      const mE = EE.index(3);
      return 0 === mE ? null : 1 === mE ? EE.str() : BE(EE)
    }

    function Pm(EE) {
      return {
        nm: EE.str(),
        Vm: EE.str(),
        Ym: EE.str()
      }
    }

    function om(EE) {
      return {
        jE: EE.str(),
        zE: fE(EE),
        QE: fE(EE),
        SE: vE(EE)
      }
    }

    function Jm(EE) {
      return EE.MI(om)
    }

    function Tm(EE) {
      return {
        dm: EE.str(),
        x: EE.long(),
        y: EE.long(),
        z: EE.long()
      }
    }

    function ym(EE) {
      return EE.MI(Tm)
    }

    function bm(EE) {
      return 0 === EE.index(2) ? null : function(EE) {
        return {
          oX: EE.float(),
          JX: EE.long(),
          TX: EE.long()
        }
      }(EE)
    }

    function Hm(EE) {
      return {
        blockName: EE.str(),
        CX: EE.bool(),
        IX: EE.bool(),
        cX: EE.bool(),
        LX: EE.float(),
        MX: EE.float(),
        eX: EE.long(),
        AX: bm(EE)
      }
    }

    function hm(EE) {
      return 0 === EE.index(2) ? null : function(EE) {
        return EE.MI(Hm)
      }(EE)
    }

    function jm(EE) {
      return {
        UX: EE.str(),
        DX: hm(EE)
      }
    }

    function zm(EE) {
      return {
        blockName: EE.str(),
        frequency: EE.float()
      }
    }

    function Qm(EE) {
      return EE.MI(zm)
    }

    function Sm(EE) {
      return {
        HX: EE.str(),
        hX: EE.str(),
        frequency: EE.float(),
        jX: Qm(EE)
      }
    }

    function im(EE) {
      return EE.MI(Sm)
    }

    function sm(EE) {
      return {
        blockName: EE.str(),
        radius: EE.long(),
        iX: EE.long(),
        mX: EE.long(),
        XX: EE.long(),
        sX: EE.float()
      }
    }

    function Rm(EE) {
      return EE.MI(sm)
    }

    function Bm(EE) {
      return {
        mX: EE.long(),
        XX: EE.long(),
        uX: EE.long(),
        OX: EE.bool(),
        pX: jm(EE),
        yX: im(EE),
        QX: Rm(EE)
      }
    }

    function fm(EE) {
      return EE.MI(Bm)
    }

    function Km(EE) {
      return 0 === EE.index(2) ? null : function(EE) {
        return {
          name: EE.str(),
          KX: fE(EE)
        }
      }(EE)
    }

    function gm(EE) {
      return 0 === EE.index(2) ? null : function(EE) {
        return {
          terrain: Km(EE),
          gX: Rm(EE)
        }
      }(EE)
    }

    function Wm(EE) {
      return 0 === EE.index(2) ? null : function(EE) {
        return {
          layers: fm(EE),
          RX: gm(EE)
        }
      }(EE)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);