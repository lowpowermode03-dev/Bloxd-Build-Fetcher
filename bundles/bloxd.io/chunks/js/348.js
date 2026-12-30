export const id = 348;
export const ids = [348];
export const modules = {
  44436: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => rK,
      g: () => VK,
      i: () => XK
    });
    var pK = iK(44443),
      aK = iK(8638),
      AK = iK(44447);

    function XK(KK) {
      return KK.payloadKind === aK.Gc.Msgpack ? (0, pK.e)(KK.payload) : void 0
    }

    function VK(KK, wK) {
      if (wK.payloadKind === aK.Gc.Bytes || wK.payloadKind === aK.Gc.MsgpackBin) return (0, AK.c)(KK, wK.payload)
    }

    function rK(KK) {
      return null !== KK && "object" === typeof KK
    }
  },
  44453: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => UK,
      c: () => vK,
      f: () => sK,
      g: () => WK,
      k: () => RK
    });
    var pK = iK(8638),
      aK = iK(42339);
    const AK = new Map,
      XK = new Set,
      VK = new Set;
    let rK = 0,
      QK = 0;

    function WK(KK, wK) {
      let iK = AK.get(KK);
      return iK || (iK = new Set, AK.set(KK, iK)), iK.add(wK), () => {
        iK.delete(wK)
      }
    }

    function UK() {
      return 0 !== rK
    }

    function vK(KK) {
      return XK.add(KK), () => {
        XK.delete(KK)
      }
    }

    function sK(KK) {
      return VK.add(KK), () => {
        VK.delete(KK)
      }
    }
    const jK = "A raw message listener threw";

    function tK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XK;
      for (const pK of wK) try {
        pK()
      } catch (iK) {
        KK ? (0, aK.p)(iK, jK) : console.error(jK, iK)
      }
    }
    const RK = {
      fire: function(KK) {
        if ("connection" === KK.type) {
          const wK = KK.phase === pK.K.Activated && KK.conn !== rK && KK.conn > QK,
            iK = (KK.phase === pK.K.Left || KK.phase === pK.K.Closed) && KK.conn === rK;
          return void(wK || iK ? (rK = wK ? KK.conn : 0, tK(!0)) : KK.phase === pK.K.Resumed && 0 !== rK && KK.conn > QK && (rK = KK.conn, tK(!0, VK)))
        }
        const wK = AK.get(KK.EX);
        if (wK && KK.conn === rK && 0 !== rK)
          for (const pK of wK) try {
            pK(KK)
          } catch (iK) {
            (0, aK.p)(iK, jK)
          }
      },
      close: function(KK) {
        QK = Math.max(QK, KK, rK), 0 !== rK && (rK = 0, tK(!1))
      }
    }
  },
  44443: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK,
      h: () => WK
    });
    const pK = new TextDecoder;

    function aK(KK) {
      const wK = new AK(KK),
        iK = wK.value();
      if (wK.at !== KK.length) throw new Error(`msgpack: ${KK.length-wK.at} bytes after the value`);
      return iK
    }
    class AK {
      constructor(KK) {
        this.bytes = KK, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(KK.buffer, KK.byteOffset, KK.byteLength)
      }
      value() {
        const KK = this.u8();
        if (KK <= 127) return KK;
        if (KK >= 224) return KK - 256;
        if (KK >= 128 && KK <= 143) return this.map(15 & KK);
        if (KK >= 144 && KK <= 159) return this.array(15 & KK);
        if (KK >= 160 && KK <= 191) return this.str(31 & KK);
        switch (KK) {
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
            throw new Error(`msgpack: unknown byte 0x${KK.toString(16)} at ${this.at-1}`)
        }
      }
      take(KK) {
        const wK = this.at;
        if (wK + KK > this.bytes.length) throw new Error(`msgpack: ${KK} bytes past the end at ${wK}`);
        return this.at = wK + KK, wK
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
      int64(KK) {
        const wK = this.take(8);
        return KK ? this.view.getBigInt64(wK, !1) : this.view.getBigUint64(wK, !1)
      }
      str(KK) {
        const wK = this.take(KK),
          iK = this.bytes;
        if (KK < 16) {
          let aK = "";
          for (let AK = wK; AK < wK + KK; AK++) {
            const XK = iK[AK];
            if (XK >= 128) return pK.decode(iK.subarray(wK, wK + KK));
            aK += String.fromCharCode(XK)
          }
          return aK
        }
        return pK.decode(iK.subarray(wK, wK + KK))
      }
      bin(KK) {
        const wK = this.take(KK);
        return this.bytes.subarray(wK, wK + KK)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(KK) {
        this.enter();
        const wK = [];
        for (let iK = 0; iK < KK; iK++) wK.push(this.value());
        return this.depth--, wK
      }
      map(KK) {
        this.enter();
        const wK = {};
        for (let iK = 0; iK < KK; iK++) {
          const KK = this.value(),
            iK = this.value();
          wK["__proto__" === KK ? "__proto_" : String(KK)] = iK
        }
        return this.depth--, wK
      }
      ext(KK) {
        const wK = this.view.getInt8(this.take(1)),
          iK = this.take(KK);
        if (0 !== wK) {
          if (-1 === wK) {
            if (1 === KK) return new Date(NaN);
            if (4 === KK) return new Date(1e3 * this.view.getUint32(iK, !1));
            if (8 === KK) {
              const KK = this.view.getUint32(iK, !1),
                wK = KK >>> 2,
                pK = 4294967296 * (3 & KK) + this.view.getUint32(iK + 4, !1);
              return new Date(1e3 * pK + wK / 1e6)
            }
            if (12 === KK) {
              const KK = this.view.getUint32(iK, !1),
                wK = 4294967296 * this.view.getInt32(iK + 4, !1) + this.view.getUint32(iK + 8, !1);
              return new Date(1e3 * wK + KK / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${wK} of ${KK} bytes`)
        }
      }
    }
    const XK = new TextEncoder,
      VK = -(2n ** 63n),
      rK = 2n ** 63n - 1n,
      QK = 2n ** 64n - 1n;

    function WK(KK) {
      const wK = new UK;
      return wK.value(KK, 0), wK.bytes()
    }
    class UK {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(KK, wK) {
        if (wK > 512) throw new Error("msgpack: nested too deep");
        switch (typeof KK) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(KK ? 195 : 194);
          case "number":
            return void this.number(KK);
          case "bigint":
            return void this.bigint(KK);
          case "string":
            return void this.string(KK);
          case "object":
            if (null === KK) this.u8(192);
            else if (KK instanceof Uint8Array) this.head(KK.length, 196, -1, 197, 198), this.room(KK.length), this.buf.set(KK, this.at), this.at += KK.length;
            else if (Array.isArray(KK)) {
              this.head(KK.length, 220, 144, 220, 221);
              for (const iK of KK) this.value(iK, wK + 1)
            } else {
              var iK, pK;
              if (Object.getPrototypeOf(KK) !== Object.prototype && null !== Object.getPrototypeOf(KK)) throw new Error(`msgpack: can't encode a ${null!==(iK=null===(pK=KK.constructor)||void 0===pK?void 0:pK.name)&&void 0!==iK?iK:"object"}`);
              {
                const iK = Object.keys(KK);
                this.head(iK.length, 222, 128, 222, 223);
                for (const pK of iK) this.string(pK), this.value(KK[pK], wK + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof KK)
        }
      }
      number(KK) {
        Number.isInteger(KK) && KK >= -2147483648 && KK <= 4294967295 ? KK >= 0 ? KK < 128 ? this.u8(KK) : KK < 256 ? (this.u8(204), this.u8(KK)) : KK < 65536 ? (this.u8(205), this.u16(KK)) : (this.u8(206), this.u32(KK)) : KK >= -32 ? this.u8(KK + 256) : KK >= -128 ? (this.u8(208), this.u8(KK + 256)) : KK >= -32768 ? (this.u8(209), this.u16(KK + 65536)) : (this.u8(210), this.u32(KK >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, KK, !1), this.at += 8)
      }
      bigint(KK) {
        const wK = KK >= VK && KK <= rK;
        if (!wK && (KK < 0n || KK > QK)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(wK ? 211 : 207), this.room(8), wK ? this.view.setBigInt64(this.at, KK, !1) : this.view.setBigUint64(this.at, KK, !1), this.at += 8
      }
      string(KK) {
        const wK = XK.encode(KK);
        this.head(wK.length, 217, 160, 218, 219), this.room(wK.length), this.buf.set(wK, this.at), this.at += wK.length
      }
      head(KK, wK, iK, pK, aK) {
        iK >= 0 && KK < (160 === iK ? 32 : 16) ? this.u8(iK | KK) : wK !== pK && KK < 256 ? (this.u8(wK), this.u8(KK)) : KK < 65536 ? (this.u8(pK), this.u16(KK)) : (this.u8(aK), this.u32(KK))
      }
      room(KK) {
        if (this.at + KK <= this.buf.length) return;
        let wK = 2 * this.buf.length;
        for (; wK < this.at + KK;) wK *= 2;
        const iK = new Uint8Array(wK);
        iK.set(this.buf.subarray(0, this.at)), this.buf = iK, this.view = new DataView(iK.buffer)
      }
      u8(KK) {
        this.room(1), this.buf[this.at++] = KK
      }
      u16(KK) {
        this.room(2), this.view.setUint16(this.at, KK, !1), this.at += 2
      }
      u32(KK) {
        this.room(4), this.view.setUint32(this.at, KK, !1), this.at += 4
      }
    }
  },
  44447: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK
    });
    var pK = iK(44434);
    const aK = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class AK {
      constructor(KK) {
        this.buf = KK, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let KK = this.u8(),
          wK = 127 & KK,
          iK = 128;
        for (; 128 & KK;) {
          if (iK > 2 ** 63) throw new RangeError("avro: varint too long");
          KK = this.u8(), wK += (127 & KK) * iK, iK *= 128
        }
        return wK % 2 === 1 ? -(wK + 1) / 2 : wK / 2
      }
      float() {
        const KK = this.take(4);
        return this.floats().getFloat32(KK, !0)
      }
      double() {
        const KK = this.take(8);
        return this.floats().getFloat64(KK, !0)
      }
      str() {
        const KK = this.size(),
          wK = this.take(KK),
          iK = wK + KK;
        if (KK <= 32) {
          let KK = "";
          for (let pK = wK; pK < iK; pK++) {
            const AK = this.buf[pK];
            if (AK >= 128) return aK.decode(this.buf.subarray(wK, iK));
            KK += String.fromCharCode(AK)
          }
          return KK
        }
        return aK.decode(this.buf.subarray(wK, iK))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(KK) {
        const wK = this.take(KK);
        return this.buf.slice(wK, wK + KK)
      }
      index(KK) {
        const wK = this.long();
        if (!(wK >= 0 && wK < KK)) throw new RangeError(`avro: index ${wK} of ${KK}`);
        return wK
      }
      FU(KK) {
        const wK = [];
        for (let iK = this.long(); 0 !== iK; iK = this.long()) {
          iK = this.block(iK);
          for (let pK = 0; pK < iK; pK++) wK.push(KK(this))
        }
        return wK
      }
      map(KK) {
        const wK = {};
        for (let iK = this.long(); 0 !== iK; iK = this.long()) {
          iK = this.block(iK);
          for (let pK = 0; pK < iK; pK++) {
            wK[this.str()] = KK(this)
          }
        }
        return wK
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(KK) {
        let wK = KK;
        if (wK < 0 && (wK = -wK, this.long()), wK > this.buf.length - this.at) throw new RangeError(`avro: block of ${wK} items in ${this.buf.length-this.at} bytes`);
        return wK
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const KK = this.long();
        if (KK < 0) throw new RangeError(`avro: length ${KK}`);
        return KK
      }
      u8() {
        const KK = this.buf[this.at];
        if (void 0 === KK) throw new RangeError("avro: truncated");
        return this.at++, KK
      }
      take(KK) {
        const wK = this.at;
        if (KK > this.buf.length - wK) throw new RangeError("avro: truncated");
        return this.at = wK + KK, wK
      }
    }

    function XK(KK, wK) {
      const iK = new AK(wK),
        aK = (0, pK.tb)(KK, iK);
      return iK.end(), aK
    }
  },
  44434: (KK, wK, iK) => {
    iK.d(wK, {
      B: () => QK,
      F: () => XK,
      H: () => NK,
      L: () => aK,
      O: () => VK,
      R: () => sK,
      S: () => HK,
      T: () => LK,
      X: () => gK,
      Z: () => WK,
      bb: () => UK,
      d: () => qK,
      e: () => RK,
      f: () => cK,
      fb: () => hK,
      j: () => PK,
      jb: () => jK,
      lb: () => uK,
      m: () => IK,
      ob: () => tK,
      p: () => pK,
      s: () => AK,
      sb: () => rK,
      t: () => YK,
      tb: () => bK,
      x: () => vK
    });
    const pK = 2,
      aK = 12,
      AK = 27,
      XK = 40,
      VK = 52,
      rK = 59,
      QK = 63,
      WK = 83,
      UK = 84,
      vK = 89,
      sK = 91,
      jK = 93,
      tK = 94,
      RK = 95,
      cK = 97,
      PK = 101,
      uK = 102,
      YK = 73,
      qK = 16,
      gK = 86,
      IK = 60,
      LK = 17,
      HK = 56,
      hK = 100,
      NK = 81;

    function bK(KK, wK) {
      switch (KK) {
        case pK:
          return function(KK) {
            return {
              Bi: EK(KK),
              pp: KK.float(),
              ap: KK.long()
            }
          }(wK);
        case aK:
          return function(KK) {
            return {
              Qa: OK(KK),
              Wa: OK(KK)
            }
          }(wK);
        case AK:
          return function(KK) {
            return {
              QK: KK.bool(),
              WK: OK(KK)
            }
          }(wK);
        case XK:
          return wK.str();
        case VK:
          return function(KK) {
            return {
              id: KK.long(),
              ca: Xw(KK)
            }
          }(wK);
        case rK:
          return function(KK) {
            return {
              lp: OK(KK),
              np: rw(KK)
            }
          }(wK);
        case QK:
          return wK.str();
        case WK:
        case UK:
          return wK.long();
        case vK:
          return function(KK) {
            return {
              qX: KK.long(),
              gX: KK.bool(),
              IX: KK.float()
            }
          }(wK);
        case sK:
          return wK.long();
        case jK:
          return function(KK) {
            return {
              DA: KK.bool(),
              JA: Uw(KK)
            }
          }(wK);
        case tK:
          return function(KK) {
            return {
              id: KK.str(),
              position: Ww(KK),
              ja: vw(KK),
              style: ZK(KK),
              Ra: KK.bool()
            }
          }(wK);
        case RK:
          return function(KK) {
            return {
              id: OK(KK)
            }
          }(wK);
        case cK:
          return function(KK) {
            return {
              Vp: KK.long(),
              rp: KK.str(),
              Qp: aw(KK),
              Wp: aw(KK),
              Up: OK(KK),
              vp: OK(KK),
              sp: OK(KK),
              jp: OK(KK),
              tp: OK(KK),
              Rp: aw(KK),
              cp: aw(KK),
              Pp: OK(KK),
              Yp: OK(KK),
              qp: OK(KK)
            }
          }(wK);
        case PK:
          return wK.str();
        case uK:
          return wK.long();
        case YK:
          return function(KK) {
            return {
              lA: KK.long(),
              nA: KK.str(),
              BA: KK.float()
            }
          }(wK);
        case qK:
          return function(KK) {
            return {
              MA: KK.bool(),
              OA: OK(KK),
              dA: KK.str(),
              eA: jw(KK),
              oA: jw(KK),
              FA: KK.bool(),
              ZA: KK.long(),
              xA: tw(KK)
            }
          }(wK);
        case gK:
          return function(KK) {
            return {
              rK: OK(KK)
            }
          }(wK);
        case IK:
          return function(KK) {
            return {
              Wi: KK.str(),
              Ui: KK.str(),
              si: Rw(KK),
              ji: KK.str(),
              ti: nK(KK),
              Ri: KK.float()
            }
          }(wK);
        case LK:
          return function(KK) {
            return {
              Wi: KK.str(),
              Ui: KK.str(),
              si: Rw(KK)
            }
          }(wK);
        case HK:
          return function(KK) {
            return KK.FU(Pw)
          }(wK);
        case hK:
          return function(KK) {
            return {
              aX: Yw(KK),
              QX: zK(KK)
            }
          }(wK);
        case NK:
          return function(KK) {
            return {
              pw: KK.bool(),
              aw: OK(KK),
              Aw: gw(KK),
              Vw: Zw(KK),
              nw: KK.bool()
            }
          }(wK);
        default:
          throw new Error(`no reader for to-client message ${KK}`)
      }
    }

    function CK(KK) {
      return {
        entityName: KK.str()
      }
    }

    function DK(KK) {
      const wK = KK.index(4);
      return 0 === wK ? KK.str() : 1 === wK ? KK.long() : 2 === wK ? KK.bool() : CK(KK)
    }

    function JK(KK) {
      return 0 === KK.index(2) ? null : function(KK) {
        return KK.map(DK)
      }(KK)
    }

    function MK(KK) {
      return {
        translationKey: KK.str(),
        params: JK(KK)
      }
    }

    function OK(KK) {
      return 0 === KK.index(2) ? null : KK.str()
    }

    function dK(KK) {
      return 0 === KK.index(2) ? null : function(KK) {
        return {
          color: OK(KK),
          colour: OK(KK),
          fontSize: OK(KK)
        }
      }(KK)
    }

    function fK(KK) {
      return {
        icon: KK.str(),
        style: dK(KK)
      }
    }

    function eK(KK) {
      const wK = KK.index(3);
      return 0 === wK ? {
        string: KK.str()
      } : 1 === wK ? {
        styledEntityName: CK(KK)
      } : {
        styledTranslatedText: MK(KK)
      }
    }

    function oK(KK) {
      const wK = KK.index(3);
      return 0 === wK ? null : 1 === wK ? KK.str() : KK.long()
    }

    function FK(KK) {
      return 0 === KK.index(2) ? null : KK.float()
    }

    function ZK(KK) {
      return 0 === KK.index(2) ? null : function(KK) {
        return {
          color: OK(KK),
          colour: OK(KK),
          fontWeight: oK(KK),
          fontStyle: OK(KK),
          fontSize: OK(KK),
          opacity: FK(KK)
        }
      }(KK)
    }

    function xK(KK) {
      return {
        str: eK(KK),
        style: ZK(KK),
        clickableUrl: OK(KK)
      }
    }

    function yK(KK) {
      return KK.str()
    }

    function zK(KK) {
      return KK.FU(yK)
    }

    function SK(KK) {
      return 0 === KK.index(2) ? null : zK(KK)
    }

    function mK(KK) {
      return {
        type: KK.str(),
        progress: KK.float(),
        width: OK(KK),
        height: OK(KK),
        colours: SK(KK),
        backgroundColour: OK(KK)
      }
    }

    function TK(KK) {
      return {
        type: KK.str(),
        action: KK.str(),
        style: ZK(KK)
      }
    }

    function GK(KK) {
      const wK = KK.index(7);
      return 0 === wK ? {
        string: KK.str()
      } : 1 === wK ? {
        entityName: CK(KK)
      } : 2 === wK ? {
        translatedText: MK(KK)
      } : 3 === wK ? {
        styledIcon: fK(KK)
      } : 4 === wK ? {
        Kp: xK(KK)
      } : 5 === wK ? {
        styledProgressBar: mK(KK)
      } : {
        styledKeyBinding: TK(KK)
      }
    }

    function EK(KK) {
      return KK.FU(GK)
    }
    const kK = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function lK(KK) {
      return kK[KK.index(5)]
    }

    function nK(KK) {
      return 0 === KK.index(2) ? null : KK.double()
    }

    function BK(KK) {
      return 0 === KK.index(2) ? null : function(KK) {
        return {
          qa: nK(KK),
          ga: KK.double(),
          Ia: KK.double(),
          La: KK.bool(),
          description: EK(KK),
          Ha: KK.str(),
          scale: nK(KK),
          rotation: nK(KK)
        }
      }(KK)
    }

    function Kw(KK) {
      return 0 === KK.index(2) ? null : KK.bool()
    }

    function ww(KK) {
      return 0 === KK.index(2) ? null : function(KK) {
        return {
          Na: KK.double(),
          icon: KK.str(),
          label: EK(KK),
          ba: KK.bool(),
          scale: nK(KK),
          rotation: nK(KK),
          Ca: Kw(KK)
        }
      }(KK)
    }

    function iw(KK) {
      return 0 === KK.index(2) ? null : function(KK) {
        return {
          qa: nK(KK),
          Ja: KK.double(),
          Ma: KK.double(),
          Oa: KK.double(),
          gravity: KK.double(),
          da: KK.double(),
          fa: KK.double(),
          ea: KK.double(),
          La: KK.bool(),
          description: EK(KK),
          icon: OK(KK)
        }
      }(KK)
    }

    function pw(KK) {
      return 0 === KK.index(2) ? null : function(KK) {
        return {
          speed: KK.double(),
          Fa: KK.double(),
          label: EK(KK),
          icon: OK(KK),
          scale: nK(KK),
          rotation: nK(KK)
        }
      }(KK)
    }

    function aw(KK) {
      return 0 === KK.index(2) ? null : KK.long()
    }

    function Aw(KK) {
      return 0 === KK.index(2) ? null : function(KK) {
        return {
          ya: KK.long(),
          za: KK.double(),
          Sa: KK.double(),
          ma: aw(KK),
          label: EK(KK),
          icon: OK(KK)
        }
      }(KK)
    }

    function Xw(KK) {
      return {
        type: lK(KK),
        progressBar: BK(KK),
        timedClick: ww(KK),
        gravityBar: iw(KK),
        precisionBar: pw(KK),
        rhythmClick: Aw(KK)
      }
    }
    const Vw = ["playerGone", "rateLimited"];

    function rw(KK) {
      return 0 === KK.index(2) ? null : function(KK) {
        return Vw[KK.index(2)]
      }(KK)
    }

    function Qw(KK) {
      return KK.float()
    }

    function Ww(KK) {
      return KK.FU(Qw)
    }

    function Uw(KK) {
      return 0 === KK.index(2) ? null : Ww(KK)
    }

    function vw(KK) {
      return 0 === KK.index(2) ? null : EK(KK)
    }

    function sw(KK) {
      return KK.long()
    }

    function jw(KK) {
      return 0 === KK.index(2) ? null : function(KK) {
        return KK.FU(sw)
      }(KK)
    }

    function tw(KK) {
      return 0 === KK.index(2) ? null : function(KK) {
        return {
          Ki: KK.str(),
          Vi: KK.long()
        }
      }(KK)
    }

    function Rw(KK) {
      const wK = KK.index(3);
      return 0 === wK ? null : 1 === wK ? KK.str() : MK(KK)
    }

    function Pw(KK) {
      return {
        Ka: KK.str(),
        wa: KK.str(),
        ia: KK.str()
      }
    }

    function uw(KK) {
      return {
        AX: KK.str(),
        XX: OK(KK),
        VX: OK(KK),
        rX: zK(KK)
      }
    }

    function Yw(KK) {
      return KK.FU(uw)
    }

    function qw(KK) {
      return {
        Xw: KK.str(),
        x: KK.long(),
        y: KK.long(),
        z: KK.long()
      }
    }

    function gw(KK) {
      return KK.FU(qw)
    }

    function Iw(KK) {
      return 0 === KK.index(2) ? null : function(KK) {
        return {
          Dw: KK.float(),
          Jw: KK.long(),
          Mw: KK.long()
        }
      }(KK)
    }

    function Lw(KK) {
      return {
        blockName: KK.str(),
        gw: KK.bool(),
        Iw: KK.bool(),
        Lw: KK.bool(),
        Hw: KK.float(),
        hw: KK.float(),
        Nw: KK.long(),
        bw: Iw(KK)
      }
    }

    function Hw(KK) {
      return 0 === KK.index(2) ? null : function(KK) {
        return KK.FU(Lw)
      }(KK)
    }

    function hw(KK) {
      return {
        uw: KK.str(),
        Yw: Hw(KK)
      }
    }

    function Nw(KK) {
      return {
        blockName: KK.str(),
        frequency: KK.float()
      }
    }

    function bw(KK) {
      return KK.FU(Nw)
    }

    function Cw(KK) {
      return {
        fw: KK.str(),
        ew: KK.str(),
        frequency: KK.float(),
        ow: bw(KK)
      }
    }

    function Dw(KK) {
      return KK.FU(Cw)
    }

    function Jw(KK) {
      return {
        blockName: KK.str(),
        radius: KK.long(),
        yw: KK.long(),
        Ww: KK.long(),
        Uw: KK.long(),
        zw: KK.float()
      }
    }

    function Mw(KK) {
      return KK.FU(Jw)
    }

    function Ow(KK) {
      return {
        Ww: KK.long(),
        Uw: KK.long(),
        jw: KK.long(),
        tw: KK.bool(),
        Rw: hw(KK),
        Ow: Dw(KK),
        Zw: Mw(KK)
      }
    }

    function dw(KK) {
      return KK.FU(Ow)
    }

    function fw(KK) {
      return 0 === KK.index(2) ? null : function(KK) {
        return {
          name: KK.str(),
          Gw: OK(KK)
        }
      }(KK)
    }

    function ew(KK) {
      return 0 === KK.index(2) ? null : function(KK) {
        return {
          terrain: fw(KK),
          Ew: Mw(KK)
        }
      }(KK)
    }

    function ow(KK) {
      return {
        x: KK.long(),
        z: KK.long()
      }
    }

    function Fw(KK) {
      return 0 === KK.index(2) ? null : function(KK) {
        return KK.FU(ow)
      }(KK)
    }

    function Zw(KK) {
      return 0 === KK.index(2) ? null : function(KK) {
        return {
          layers: dw(KK),
          Sw: ew(KK),
          kw: Fw(KK)
        }
      }(KK)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);