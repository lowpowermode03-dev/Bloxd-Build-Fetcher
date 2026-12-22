export const id = 344;
export const ids = [344];
export const modules = {
  44080: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF,
      g: () => pF,
      i: () => ZF
    });
    var EF = yF(44086),
      VF = yF(7751),
      UF = yF(44090);

    function ZF(FF) {
      return FF.payloadKind === VF.Lc.Msgpack ? (0, EF.d)(FF.payload) : void 0
    }

    function pF(FF, LF) {
      if (LF.payloadKind === VF.Lc.Bytes || LF.payloadKind === VF.Lc.MsgpackBin) return (0, UF.e)(FF, LF.payload)
    }

    function uF(FF) {
      return null !== FF && "object" === typeof FF
    }
  },
  44092: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => rF,
      h: () => AF,
      k: () => CF,
      l: () => NF,
      p: () => eF
    });
    var EF = yF(7751),
      VF = yF(41883);
    const UF = new Map,
      ZF = new Set,
      pF = new Set;
    let uF = 0,
      HF = 0;

    function NF(FF, LF) {
      let yF = UF.get(FF);
      return yF || (yF = new Set, UF.set(FF, yF)), yF.add(LF), () => {
        yF.delete(LF)
      }
    }

    function rF() {
      return 0 !== uF
    }

    function AF(FF) {
      return ZF.add(FF), () => {
        ZF.delete(FF)
      }
    }

    function CF(FF) {
      return pF.add(FF), () => {
        pF.delete(FF)
      }
    }
    const JF = "A raw message listener threw";

    function GF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZF;
      for (const EF of LF) try {
        EF()
      } catch (yF) {
        FF ? (0, VF.p)(yF, JF) : console.error(JF, yF)
      }
    }
    const eF = {
      fire: function(FF) {
        if ("connection" === FF.type) {
          const LF = FF.phase === EF.Q.Activated && FF.conn !== uF && FF.conn > HF,
            yF = (FF.phase === EF.Q.Left || FF.phase === EF.Q.Closed) && FF.conn === uF;
          return void(LF || yF ? (uF = LF ? FF.conn : 0, GF(!0)) : FF.phase === EF.Q.Resumed && 0 !== uF && FF.conn > HF && (uF = FF.conn, GF(!0, pF)))
        }
        const LF = UF.get(FF.xN);
        if (LF && FF.conn === uF && 0 !== uF)
          for (const EF of LF) try {
            EF(FF)
          } catch (yF) {
            (0, VF.p)(yF, JF)
          }
      },
      close: function(FF) {
        HF = Math.max(HF, FF, uF), 0 !== uF && (uF = 0, GF(!1))
      }
    }
  },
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
  44090: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => ZF
    });
    var EF = yF(44074);
    const VF = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class UF {
      constructor(FF) {
        this.buf = FF, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let FF = this.u8(),
          LF = 127 & FF,
          yF = 128;
        for (; 128 & FF;) {
          if (yF > 2 ** 63) throw new RangeError("avro: varint too long");
          FF = this.u8(), LF += (127 & FF) * yF, yF *= 128
        }
        return LF % 2 === 1 ? -(LF + 1) / 2 : LF / 2
      }
      float() {
        const FF = this.take(4);
        return this.floats().getFloat32(FF, !0)
      }
      double() {
        const FF = this.take(8);
        return this.floats().getFloat64(FF, !0)
      }
      str() {
        const FF = this.size(),
          LF = this.take(FF),
          yF = LF + FF;
        if (FF <= 32) {
          let FF = "";
          for (let EF = LF; EF < yF; EF++) {
            const UF = this.buf[EF];
            if (UF >= 128) return VF.decode(this.buf.subarray(LF, yF));
            FF += String.fromCharCode(UF)
          }
          return FF
        }
        return VF.decode(this.buf.subarray(LF, yF))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(FF) {
        const LF = this.take(FF);
        return this.buf.slice(LF, LF + FF)
      }
      index(FF) {
        const LF = this.long();
        if (!(LF >= 0 && LF < FF)) throw new RangeError(`avro: index ${LF} of ${FF}`);
        return LF
      }
      Gr(FF) {
        const LF = [];
        for (let yF = this.long(); 0 !== yF; yF = this.long()) {
          yF = this.block(yF);
          for (let EF = 0; EF < yF; EF++) LF.push(FF(this))
        }
        return LF
      }
      map(FF) {
        const LF = {};
        for (let yF = this.long(); 0 !== yF; yF = this.long()) {
          yF = this.block(yF);
          for (let EF = 0; EF < yF; EF++) {
            LF[this.str()] = FF(this)
          }
        }
        return LF
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(FF) {
        let LF = FF;
        if (LF < 0 && (LF = -LF, this.long()), LF > this.buf.length - this.at) throw new RangeError(`avro: block of ${LF} items in ${this.buf.length-this.at} bytes`);
        return LF
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const FF = this.long();
        if (FF < 0) throw new RangeError(`avro: length ${FF}`);
        return FF
      }
      u8() {
        const FF = this.buf[this.at];
        if (void 0 === FF) throw new RangeError("avro: truncated");
        return this.at++, FF
      }
      take(FF) {
        const LF = this.at;
        if (FF > this.buf.length - LF) throw new RangeError("avro: truncated");
        return this.at = LF + FF, LF
      }
    }

    function ZF(FF, LF) {
      const yF = new UF(LF),
        VF = (0, EF.ib)(FF, yF);
      return yF.end(), VF
    }
  },
  44074: (FF, LF, yF) => {
    yF.d(LF, {
      B: () => tF,
      D: () => VF,
      G: () => pF,
      K: () => CF,
      O: () => gF,
      P: () => qF,
      S: () => aF,
      W: () => NF,
      Z: () => rF,
      _: () => fF,
      b: () => wF,
      bb: () => JF,
      eb: () => QF,
      f: () => eF,
      fb: () => GF,
      g: () => bF,
      gb: () => uF,
      h: () => vF,
      ib: () => XF,
      k: () => RF,
      m: () => EF,
      n: () => UF,
      o: () => MF,
      s: () => AF,
      w: () => HF,
      z: () => ZF
    });
    const EF = 2,
      VF = 12,
      UF = 27,
      ZF = 40,
      pF = 52,
      uF = 59,
      HF = 63,
      NF = 83,
      rF = 84,
      AF = 89,
      CF = 91,
      JF = 93,
      GF = 94,
      eF = 95,
      bF = 97,
      vF = 101,
      QF = 102,
      MF = 73,
      wF = 16,
      aF = 86,
      RF = 60,
      qF = 17,
      gF = 56,
      fF = 100,
      tF = 81;

    function XF(FF, LF) {
      switch (FF) {
        case EF:
          return function(FF) {
            return {
              JU: YF(FF),
              GU: FF.float(),
              eU: FF.long()
            }
          }(LF);
        case VF:
          return function(FF) {
            return {
              bU: DF(FF),
              vU: DF(FF)
            }
          }(LF);
        case UF:
          return function(FF) {
            return {
              xF: FF.bool(),
              TF: DF(FF)
            }
          }(LF);
        case ZF:
          return LF.str();
        case pF:
          return function(FF) {
            return {
              id: FF.long(),
              WV: ZL(FF)
            }
          }(LF);
        case uF:
          return function(FF) {
            return {
              zU: DF(FF),
              BU: uL(FF)
            }
          }(LF);
        case HF:
          return LF.str();
        case NF:
        case rF:
          return LF.long();
        case AF:
          return function(FF) {
            return {
              gE: FF.long(),
              fE: FF.bool(),
              tE: FF.float()
            }
          }(LF);
        case CF:
          return LF.long();
        case JF:
          return function(FF) {
            return {
              qL: FF.bool(),
              gL: rL(FF)
            }
          }(LF);
        case GF:
          return function(FF) {
            return {
              id: FF.str(),
              position: NL(FF),
              ME: AL(FF),
              style: zF(FF),
              qE: FF.bool()
            }
          }(LF);
        case eF:
          return function(FF) {
            return {
              id: DF(FF)
            }
          }(LF);
        case bF:
          return function(FF) {
            return {
              sL: FF.long(),
              lL: FF.str(),
              OL: VL(FF),
              jL: VL(FF),
              YL: DF(FF),
              xL: DF(FF),
              TL: DF(FF),
              iL: DF(FF),
              dL: DF(FF),
              Fy: VL(FF),
              Ly: VL(FF),
              yy: DF(FF),
              Ey: DF(FF),
              Vy: DF(FF)
            }
          }(LF);
        case vF:
          return LF.str();
        case QF:
          return LF.long();
        case MF:
          return function(FF) {
            return {
              rU: FF.long(),
              AU: FF.str(),
              CU: FF.float()
            }
          }(LF);
        case wF:
          return function(FF) {
            return {
              fL: FF.bool(),
              tL: DF(FF),
              XL: FF.str(),
              kL: JL(FF),
              PL: JL(FF),
              nL: FF.bool(),
              IL: FF.long(),
              DL: GL(FF)
            }
          }(LF);
        case aF:
          return function(FF) {
            return {
              FF: DF(FF)
            }
          }(LF);
        case RF:
          return function(FF) {
            return {
              qF: FF.str(),
              gF: FF.str(),
              fF: eL(FF),
              tF: FF.str(),
              XF: iF(FF),
              kF: FF.float()
            }
          }(LF);
        case qF:
          return function(FF) {
            return {
              qF: FF.str(),
              gF: FF.str(),
              fF: eL(FF)
            }
          }(LF);
        case gF:
          return function(FF) {
            return FF.Gr(bL)
          }(LF);
        case fF:
          return function(FF) {
            return {
              cE: QL(FF),
              sE: sF(FF)
            }
          }(LF);
        case tF:
          return function(FF) {
            return {
              Jy: FF.bool(),
              Gy: DF(FF),
              ey: wL(FF),
              Qy: cL(FF),
              rE: FF.bool()
            }
          }(LF);
        default:
          throw new Error(`no reader for to-client message ${FF}`)
      }
    }

    function kF(FF) {
      return {
        entityName: FF.str()
      }
    }

    function PF(FF) {
      const LF = FF.index(4);
      return 0 === LF ? FF.str() : 1 === LF ? FF.long() : 2 === LF ? FF.bool() : kF(FF)
    }

    function nF(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return FF.map(PF)
      }(FF)
    }

    function IF(FF) {
      return {
        translationKey: FF.str(),
        params: nF(FF)
      }
    }

    function DF(FF) {
      return 0 === FF.index(2) ? null : FF.str()
    }

    function WF(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          color: DF(FF),
          colour: DF(FF),
          fontSize: DF(FF)
        }
      }(FF)
    }

    function KF(FF) {
      return {
        icon: FF.str(),
        style: WF(FF)
      }
    }

    function cF(FF) {
      const LF = FF.index(3);
      return 0 === LF ? {
        string: FF.str()
      } : 1 === LF ? {
        styledEntityName: kF(FF)
      } : {
        styledTranslatedText: IF(FF)
      }
    }

    function mF(FF) {
      const LF = FF.index(3);
      return 0 === LF ? null : 1 === LF ? FF.str() : FF.long()
    }

    function hF(FF) {
      return 0 === FF.index(2) ? null : FF.float()
    }

    function zF(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          color: DF(FF),
          colour: DF(FF),
          fontWeight: mF(FF),
          fontStyle: DF(FF),
          fontSize: DF(FF),
          opacity: hF(FF)
        }
      }(FF)
    }

    function BF(FF) {
      return {
        str: cF(FF),
        style: zF(FF),
        clickableUrl: DF(FF)
      }
    }

    function oF(FF) {
      return FF.str()
    }

    function sF(FF) {
      return FF.Gr(oF)
    }

    function SF(FF) {
      return 0 === FF.index(2) ? null : sF(FF)
    }

    function lF(FF) {
      return {
        type: FF.str(),
        progress: FF.float(),
        width: DF(FF),
        height: DF(FF),
        colours: SF(FF),
        backgroundColour: DF(FF)
      }
    }

    function OF(FF) {
      return {
        type: FF.str(),
        action: FF.str(),
        style: zF(FF)
      }
    }

    function jF(FF) {
      const LF = FF.index(7);
      return 0 === LF ? {
        string: FF.str()
      } : 1 === LF ? {
        entityName: kF(FF)
      } : 2 === LF ? {
        translatedText: IF(FF)
      } : 3 === LF ? {
        styledIcon: KF(FF)
      } : 4 === LF ? {
        wE: BF(FF)
      } : 5 === LF ? {
        styledProgressBar: lF(FF)
      } : {
        styledKeyBinding: OF(FF)
      }
    }

    function YF(FF) {
      return FF.Gr(jF)
    }
    const xF = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function TF(FF) {
      return xF[FF.index(5)]
    }

    function iF(FF) {
      return 0 === FF.index(2) ? null : FF.double()
    }

    function dF(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          hV: iF(FF),
          zV: FF.double(),
          BV: FF.double(),
          oV: FF.bool(),
          description: YF(FF),
          sV: FF.str(),
          scale: iF(FF),
          rotation: iF(FF)
        }
      }(FF)
    }

    function FL(FF) {
      return 0 === FF.index(2) ? null : FF.bool()
    }

    function LL(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          lV: FF.double(),
          icon: FF.str(),
          label: YF(FF),
          OV: FF.bool(),
          scale: iF(FF),
          rotation: iF(FF),
          jV: FL(FF)
        }
      }(FF)
    }

    function yL(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          hV: iF(FF),
          xV: FF.double(),
          TV: FF.double(),
          iV: FF.double(),
          gravity: FF.double(),
          dV: FF.double(),
          FU: FF.double(),
          LU: FF.double(),
          oV: FF.bool(),
          description: YF(FF),
          icon: DF(FF)
        }
      }(FF)
    }

    function EL(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          speed: FF.double(),
          EU: FF.double(),
          label: YF(FF),
          icon: DF(FF),
          scale: iF(FF),
          rotation: iF(FF)
        }
      }(FF)
    }

    function VL(FF) {
      return 0 === FF.index(2) ? null : FF.long()
    }

    function UL(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          UU: FF.long(),
          ZU: FF.double(),
          pU: FF.double(),
          uU: VL(FF),
          label: YF(FF),
          icon: DF(FF)
        }
      }(FF)
    }

    function ZL(FF) {
      return {
        type: TF(FF),
        progressBar: dF(FF),
        timedClick: LL(FF),
        gravityBar: yL(FF),
        precisionBar: EL(FF),
        rhythmClick: UL(FF)
      }
    }
    const pL = ["playerGone", "rateLimited"];

    function uL(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return pL[FF.index(2)]
      }(FF)
    }

    function HL(FF) {
      return FF.float()
    }

    function NL(FF) {
      return FF.Gr(HL)
    }

    function rL(FF) {
      return 0 === FF.index(2) ? null : NL(FF)
    }

    function AL(FF) {
      return 0 === FF.index(2) ? null : YF(FF)
    }

    function CL(FF) {
      return FF.long()
    }

    function JL(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return FF.Gr(CL)
      }(FF)
    }

    function GL(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          KL: FF.str(),
          cL: FF.long()
        }
      }(FF)
    }

    function eL(FF) {
      const LF = FF.index(3);
      return 0 === LF ? null : 1 === LF ? FF.str() : IF(FF)
    }

    function bL(FF) {
      return {
        sF: FF.str(),
        SF: FF.str(),
        lF: FF.str()
      }
    }

    function vL(FF) {
      return {
        mE: FF.str(),
        hE: DF(FF),
        zE: DF(FF),
        oE: sF(FF)
      }
    }

    function QL(FF) {
      return FF.Gr(vL)
    }

    function ML(FF) {
      return {
        vy: FF.str(),
        x: FF.long(),
        y: FF.long(),
        z: FF.long()
      }
    }

    function wL(FF) {
      return FF.Gr(ML)
    }

    function aL(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          Sy: FF.float(),
          ly: FF.long(),
          Oy: FF.long()
        }
      }(FF)
    }

    function RL(FF) {
      return {
        blockName: FF.str(),
        Dy: FF.bool(),
        Wy: FF.bool(),
        Ky: FF.bool(),
        my: FF.float(),
        hy: FF.float(),
        zy: FF.long(),
        By: aL(FF)
      }
    }

    function qL(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return FF.Gr(RL)
      }(FF)
    }

    function gL(FF) {
      return {
        Py: FF.str(),
        ny: qL(FF)
      }
    }

    function fL(FF) {
      return {
        blockName: FF.str(),
        frequency: FF.float()
      }
    }

    function tL(FF) {
      return FF.Gr(fL)
    }

    function XL(FF) {
      return {
        xy: FF.str(),
        Ty: FF.str(),
        frequency: FF.float(),
        iy: tL(FF)
      }
    }

    function kL(FF) {
      return FF.Gr(XL)
    }

    function PL(FF) {
      return {
        blockName: FF.str(),
        radius: FF.long(),
        EE: FF.long(),
        Ry: FF.long(),
        qy: FF.long(),
        VE: FF.float()
      }
    }

    function nL(FF) {
      return FF.Gr(PL)
    }

    function IL(FF) {
      return {
        Ry: FF.long(),
        qy: FF.long(),
        gy: FF.long(),
        ty: FF.bool(),
        Xy: gL(FF),
        jy: kL(FF),
        LE: nL(FF)
      }
    }

    function DL(FF) {
      return FF.Gr(IL)
    }

    function WL(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          name: FF.str(),
          uE: DF(FF)
        }
      }(FF)
    }

    function KL(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          terrain: WL(FF),
          NE: nL(FF)
        }
      }(FF)
    }

    function cL(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          layers: DL(FF),
          UE: KL(FF)
        }
      }(FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);