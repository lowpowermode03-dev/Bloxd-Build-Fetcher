export const id = 344;
export const ids = [344];
export const modules = {
  43926: (II, LI, eI) => {
    eI.d(LI, {
      b: () => fI,
      c: () => SI,
      e: () => KI
    });
    var AI = eI(43934),
      XI = eI(7670),
      aI = eI(43937);

    function KI(II) {
      return II.payloadKind === XI.oc.Msgpack ? (0, AI.b)(II.payload) : void 0
    }

    function SI(II, LI) {
      if (LI.payloadKind === XI.oc.Bytes || LI.payloadKind === XI.oc.MsgpackBin) return (0, aI.b)(II, LI.payload)
    }

    function fI(II) {
      return null !== II && "object" === typeof II
    }
  },
  43942: (II, LI, eI) => {
    eI.d(LI, {
      e: () => yI,
      i: () => TI,
      j: () => HI,
      n: () => uI,
      r: () => JI
    });
    var AI = eI(7670),
      XI = eI(41772);
    const aI = new Map,
      KI = new Set,
      SI = new Set;
    let fI = 0,
      GI = 0;

    function uI(II, LI) {
      let eI = aI.get(II);
      return eI || (eI = new Set, aI.set(II, eI)), eI.add(LI), () => {
        eI.delete(LI)
      }
    }

    function yI() {
      return 0 !== fI
    }

    function TI(II) {
      return KI.add(II), () => {
        KI.delete(II)
      }
    }

    function HI(II) {
      return SI.add(II), () => {
        SI.delete(II)
      }
    }
    const vI = "A raw message listener threw";

    function cI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KI;
      for (const AI of LI) try {
        AI()
      } catch (eI) {
        II ? (0, XI.n)(eI, vI) : console.error(vI, eI)
      }
    }
    const JI = {
      fire: function(II) {
        if ("connection" === II.type) {
          const LI = II.phase === AI.R.Activated && II.conn !== fI && II.conn > GI,
            eI = (II.phase === AI.R.Left || II.phase === AI.R.Closed) && II.conn === fI;
          return void(LI || eI ? (fI = LI ? II.conn : 0, cI(!0)) : II.phase === AI.R.Resumed && 0 !== fI && II.conn > GI && (fI = II.conn, cI(!0, SI)))
        }
        const LI = aI.get(II.Xy);
        if (LI && II.conn === fI && 0 !== fI)
          for (const AI of LI) try {
            AI(II)
          } catch (eI) {
            (0, XI.n)(eI, vI)
          }
      },
      close: function(II) {
        GI = Math.max(GI, II, fI), 0 !== fI && (fI = 0, cI(!1))
      }
    }
  },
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
  43937: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI
    });
    var AI = eI(43921);
    const XI = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class aI {
      constructor(II) {
        this.buf = II, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let II = this.u8(),
          LI = 127 & II,
          eI = 128;
        for (; 128 & II;) {
          if (eI > 2 ** 63) throw new RangeError("avro: varint too long");
          II = this.u8(), LI += (127 & II) * eI, eI *= 128
        }
        return LI % 2 === 1 ? -(LI + 1) / 2 : LI / 2
      }
      float() {
        const II = this.take(4);
        return this.floats().getFloat32(II, !0)
      }
      double() {
        const II = this.take(8);
        return this.floats().getFloat64(II, !0)
      }
      str() {
        const II = this.size(),
          LI = this.take(II),
          eI = LI + II;
        if (II <= 32) {
          let II = "";
          for (let AI = LI; AI < eI; AI++) {
            const aI = this.buf[AI];
            if (aI >= 128) return XI.decode(this.buf.subarray(LI, eI));
            II += String.fromCharCode(aI)
          }
          return II
        }
        return XI.decode(this.buf.subarray(LI, eI))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(II) {
        const LI = this.take(II);
        return this.buf.slice(LI, LI + II)
      }
      index(II) {
        const LI = this.long();
        if (!(LI >= 0 && LI < II)) throw new RangeError(`avro: index ${LI} of ${II}`);
        return LI
      }
      Fy(II) {
        const LI = [];
        for (let eI = this.long(); 0 !== eI; eI = this.long()) {
          eI = this.block(eI);
          for (let AI = 0; AI < eI; AI++) LI.push(II(this))
        }
        return LI
      }
      map(II) {
        const LI = {};
        for (let eI = this.long(); 0 !== eI; eI = this.long()) {
          eI = this.block(eI);
          for (let AI = 0; AI < eI; AI++) {
            LI[this.str()] = II(this)
          }
        }
        return LI
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(II) {
        let LI = II;
        if (LI < 0 && (LI = -LI, this.long()), LI > this.buf.length - this.at) throw new RangeError(`avro: block of ${LI} items in ${this.buf.length-this.at} bytes`);
        return LI
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const II = this.long();
        if (II < 0) throw new RangeError(`avro: length ${II}`);
        return II
      }
      u8() {
        const II = this.buf[this.at];
        if (void 0 === II) throw new RangeError("avro: truncated");
        return this.at++, II
      }
      take(II) {
        const LI = this.at;
        if (II > this.buf.length - LI) throw new RangeError("avro: truncated");
        return this.at = LI + II, LI
      }
    }

    function KI(II, LI) {
      const eI = new aI(LI),
        XI = (0, AI.kb)(II, eI);
      return eI.end(), XI
    }
  },
  43921: (II, LI, eI) => {
    eI.d(LI, {
      C: () => XI,
      F: () => SI,
      I: () => HI,
      M: () => UI,
      P: () => mI,
      T: () => CI,
      V: () => uI,
      W: () => yI,
      _: () => sI,
      ab: () => vI,
      c: () => dI,
      cb: () => pI,
      e: () => JI,
      fb: () => cI,
      i: () => BI,
      ib: () => fI,
      j: () => hI,
      kb: () => FI,
      n: () => wI,
      o: () => AI,
      p: () => aI,
      q: () => zI,
      u: () => TI,
      v: () => GI,
      x: () => KI,
      y: () => WI
    });
    const AI = 2,
      XI = 12,
      aI = 27,
      KI = 40,
      SI = 52,
      fI = 59,
      GI = 63,
      uI = 83,
      yI = 84,
      TI = 89,
      HI = 91,
      vI = 93,
      cI = 94,
      JI = 95,
      BI = 97,
      hI = 101,
      pI = 102,
      zI = 73,
      dI = 16,
      CI = 86,
      wI = 60,
      mI = 17,
      UI = 56,
      sI = 100,
      WI = 81;

    function FI(II, LI) {
      switch (II) {
        case AI:
          return function(II) {
            return {
              Ta: gI(II),
              Ha: II.float(),
              va: II.long()
            }
          }(LI);
        case XI:
          return function(II) {
            return {
              ca: MI(II),
              Ja: MI(II)
            }
          }(LI);
        case aI:
          return function(II) {
            return {
              gI: II.bool(),
              bI: MI(II)
            }
          }(LI);
        case KI:
          return LI.str();
        case SI:
          return function(II) {
            return {
              id: II.long(),
              OX: KL(II)
            }
          }(LI);
        case fI:
          return function(II) {
            return {
              ia: MI(II),
              Va: fL(II)
            }
          }(LI);
        case GI:
          return LI.str();
        case uI:
        case yI:
          return LI.long();
        case TI:
          return function(II) {
            return {
              UA: II.long(),
              sA: II.bool(),
              WA: II.float()
            }
          }(LI);
        case HI:
          return LI.long();
        case vI:
          return function(II) {
            return {
              UL: II.bool(),
              sL: yL(II)
            }
          }(LI);
        case cI:
          return function(II) {
            return {
              id: II.str(),
              position: uL(II),
              zA: TL(II),
              style: VI(II),
              mA: II.bool()
            }
          }(LI);
        case JI:
          return function(II) {
            return {
              id: MI(II)
            }
          }(LI);
        case BI:
          return function(II) {
            return {
              rL: II.long(),
              RL: II.str(),
              qL: XL(II),
              tL: XL(II),
              gL: MI(II),
              PL: MI(II),
              bL: MI(II),
              kL: MI(II),
              oL: MI(II),
              Ie: XL(II),
              Le: XL(II),
              ee: MI(II),
              Ae: MI(II),
              Xe: MI(II)
            }
          }(LI);
        case hI:
          return LI.str();
        case pI:
          return LI.long();
        case zI:
          return function(II) {
            return {
              Ga: II.long(),
              ua: II.str(),
              ya: II.float()
            }
          }(LI);
        case dI:
          return function(II) {
            return {
              WL: II.bool(),
              FL: MI(II),
              lL: II.str(),
              nL: vL(II),
              DL: vL(II),
              OL: II.bool(),
              ML: II.long(),
              NL: cL(II)
            }
          }(LI);
        case CI:
          return function(II) {
            return {
              II: MI(II)
            }
          }(LI);
        case wI:
          return function(II) {
            return {
              mI: II.str(),
              UI: II.str(),
              sI: JL(II),
              WI: II.str(),
              FI: kI(II),
              lI: II.float()
            }
          }(LI);
        case mI:
          return function(II) {
            return {
              mI: II.str(),
              UI: II.str(),
              sI: JL(II)
            }
          }(LI);
        case UI:
          return function(II) {
            return II.Fy(BL)
          }(LI);
        case sI:
          return function(II) {
            return {
              jA: pL(II),
              xA: YI(II)
            }
          }(LI);
        case WI:
          return function(II) {
            return {
              He: II.bool(),
              ce: MI(II),
              Je: dL(II),
              he: jL(II),
              yA: II.bool()
            }
          }(LI);
        default:
          throw new Error(`no reader for to-client message ${II}`)
      }
    }

    function lI(II) {
      return {
        entityName: II.str()
      }
    }

    function nI(II) {
      const LI = II.index(4);
      return 0 === LI ? II.str() : 1 === LI ? II.long() : 2 === LI ? II.bool() : lI(II)
    }

    function DI(II) {
      return 0 === II.index(2) ? null : function(II) {
        return II.map(nI)
      }(II)
    }

    function OI(II) {
      return {
        translationKey: II.str(),
        params: DI(II)
      }
    }

    function MI(II) {
      return 0 === II.index(2) ? null : II.str()
    }

    function NI(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          color: MI(II),
          colour: MI(II),
          fontSize: MI(II)
        }
      }(II)
    }

    function ZI(II) {
      return {
        icon: II.str(),
        style: NI(II)
      }
    }

    function jI(II) {
      const LI = II.index(3);
      return 0 === LI ? {
        string: II.str()
      } : 1 === LI ? {
        styledEntityName: lI(II)
      } : {
        styledTranslatedText: OI(II)
      }
    }

    function QI(II) {
      const LI = II.index(3);
      return 0 === LI ? null : 1 === LI ? II.str() : II.long()
    }

    function iI(II) {
      return 0 === II.index(2) ? null : II.float()
    }

    function VI(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          color: MI(II),
          colour: MI(II),
          fontWeight: QI(II),
          fontStyle: MI(II),
          fontSize: MI(II),
          opacity: iI(II)
        }
      }(II)
    }

    function EI(II) {
      return {
        str: jI(II),
        style: VI(II),
        clickableUrl: MI(II)
      }
    }

    function xI(II) {
      return II.str()
    }

    function YI(II) {
      return II.Fy(xI)
    }

    function rI(II) {
      return 0 === II.index(2) ? null : YI(II)
    }

    function RI(II) {
      return {
        type: II.str(),
        progress: II.float(),
        width: MI(II),
        height: MI(II),
        colours: rI(II),
        backgroundColour: MI(II)
      }
    }

    function qI(II) {
      return {
        type: II.str(),
        action: II.str(),
        style: VI(II)
      }
    }

    function tI(II) {
      const LI = II.index(7);
      return 0 === LI ? {
        string: II.str()
      } : 1 === LI ? {
        entityName: lI(II)
      } : 2 === LI ? {
        translatedText: OI(II)
      } : 3 === LI ? {
        styledIcon: ZI(II)
      } : 4 === LI ? {
        dA: EI(II)
      } : 5 === LI ? {
        styledProgressBar: RI(II)
      } : {
        styledKeyBinding: qI(II)
      }
    }

    function gI(II) {
      return II.Fy(tI)
    }
    const PI = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function bI(II) {
      return PI[II.index(5)]
    }

    function kI(II) {
      return 0 === II.index(2) ? null : II.double()
    }

    function oI(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          jX: kI(II),
          QX: II.double(),
          iX: II.double(),
          VX: II.bool(),
          description: gI(II),
          EX: II.str(),
          scale: kI(II),
          rotation: kI(II)
        }
      }(II)
    }

    function IL(II) {
      return 0 === II.index(2) ? null : II.bool()
    }

    function LL(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          YX: II.double(),
          icon: II.str(),
          label: gI(II),
          rX: II.bool(),
          scale: kI(II),
          rotation: kI(II),
          RX: IL(II)
        }
      }(II)
    }

    function eL(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          jX: kI(II),
          tX: II.double(),
          gX: II.double(),
          PX: II.double(),
          gravity: II.double(),
          bX: II.double(),
          kX: II.double(),
          oX: II.double(),
          VX: II.bool(),
          description: gI(II),
          icon: MI(II)
        }
      }(II)
    }

    function AL(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          speed: II.double(),
          La: II.double(),
          label: gI(II),
          icon: MI(II),
          scale: kI(II),
          rotation: kI(II)
        }
      }(II)
    }

    function XL(II) {
      return 0 === II.index(2) ? null : II.long()
    }

    function aL(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          Aa: II.long(),
          Xa: II.double(),
          aa: II.double(),
          Ka: XL(II),
          label: gI(II),
          icon: MI(II)
        }
      }(II)
    }

    function KL(II) {
      return {
        type: bI(II),
        progressBar: oI(II),
        timedClick: LL(II),
        gravityBar: eL(II),
        precisionBar: AL(II),
        rhythmClick: aL(II)
      }
    }
    const SL = ["playerGone", "rateLimited"];

    function fL(II) {
      return 0 === II.index(2) ? null : function(II) {
        return SL[II.index(2)]
      }(II)
    }

    function GL(II) {
      return II.float()
    }

    function uL(II) {
      return II.Fy(GL)
    }

    function yL(II) {
      return 0 === II.index(2) ? null : uL(II)
    }

    function TL(II) {
      return 0 === II.index(2) ? null : gI(II)
    }

    function HL(II) {
      return II.long()
    }

    function vL(II) {
      return 0 === II.index(2) ? null : function(II) {
        return II.Fy(HL)
      }(II)
    }

    function cL(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          jL: II.str(),
          QL: II.long()
        }
      }(II)
    }

    function JL(II) {
      const LI = II.index(3);
      return 0 === LI ? null : 1 === LI ? II.str() : OI(II)
    }

    function BL(II) {
      return {
        YI: II.str(),
        rI: II.str(),
        RI: II.str()
      }
    }

    function hL(II) {
      return {
        QA: II.str(),
        iA: MI(II),
        VA: MI(II),
        EA: YI(II)
      }
    }

    function pL(II) {
      return II.Fy(hL)
    }

    function zL(II) {
      return {
        Be: II.str(),
        x: II.long(),
        y: II.long(),
        z: II.long()
      }
    }

    function dL(II) {
      return II.Fy(zL)
    }

    function CL(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          Ye: II.float(),
          Re: II.long(),
          qe: II.long()
        }
      }(II)
    }

    function wL(II) {
      return {
        blockName: II.str(),
        Ne: II.bool(),
        Ze: II.bool(),
        je: II.bool(),
        Qe: II.float(),
        ie: II.float(),
        Ve: II.long(),
        Ee: CL(II)
      }
    }

    function mL(II) {
      return 0 === II.index(2) ? null : function(II) {
        return II.Fy(wL)
      }(II)
    }

    function UL(II) {
      return {
        De: II.str(),
        Oe: mL(II)
      }
    }

    function sL(II) {
      return {
        blockName: II.str(),
        frequency: II.float()
      }
    }

    function WL(II) {
      return II.Fy(sL)
    }

    function FL(II) {
      return {
        Pe: II.str(),
        ke: II.str(),
        frequency: II.float(),
        oe: WL(II)
      }
    }

    function lL(II) {
      return II.Fy(FL)
    }

    function nL(II) {
      return {
        blockName: II.str(),
        radius: II.long(),
        AA: II.long(),
        de: II.long(),
        Ce: II.long(),
        XA: II.float()
      }
    }

    function DL(II) {
      return II.Fy(nL)
    }

    function OL(II) {
      return {
        de: II.long(),
        Ce: II.long(),
        Ue: II.long(),
        se: II.bool(),
        Fe: UL(II),
        te: lL(II),
        LA: DL(II)
      }
    }

    function ML(II) {
      return II.Fy(OL)
    }

    function NL(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          name: II.str(),
          GA: MI(II)
        }
      }(II)
    }

    function ZL(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          terrain: NL(II),
          uA: DL(II)
        }
      }(II)
    }

    function jL(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          layers: ML(II),
          aA: ZL(II)
        }
      }(II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);