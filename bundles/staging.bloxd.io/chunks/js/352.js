export const id = 352;
export const ids = [352];
export const modules = {
  44945: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => sU,
      f: () => HU,
      h: () => dU
    });
    var EU = aU(44951),
      cU = aU(8668),
      XU = aU(44958);

    function dU(UU) {
      return UU.payloadKind === cU.Fc.Msgpack ? (0, EU.e)(UU.payload) : void 0
    }

    function HU(UU, pU) {
      if (pU.payloadKind === cU.Fc.Bytes || pU.payloadKind === cU.Fc.MsgpackBin) return (0, XU.b)(UU, pU.payload)
    }

    function sU(UU) {
      return null !== UU && "object" === typeof UU
    }
  },
  44963: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => vU,
      i: () => AU,
      l: () => nU,
      p: () => DU,
      r: () => VU
    });
    var EU = aU(8668),
      cU = aU(42873);
    const XU = new Map,
      dU = new Set,
      HU = new Set;
    let sU = 0,
      hU = 0;

    function DU(UU, pU) {
      let aU = XU.get(UU);
      return aU || (aU = new Set, XU.set(UU, aU)), aU.add(pU), () => {
        aU.delete(pU)
      }
    }

    function vU() {
      return 0 !== sU
    }

    function AU(UU) {
      return dU.add(UU), () => {
        dU.delete(UU)
      }
    }

    function nU(UU) {
      return HU.add(UU), () => {
        HU.delete(UU)
      }
    }
    const MU = "A raw message listener threw";

    function KU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dU;
      for (const EU of pU) try {
        EU()
      } catch (aU) {
        UU ? (0, cU.m)(aU, MU) : console.error(MU, aU)
      }
    }
    const VU = {
      fire: function(UU) {
        if ("connection" === UU.type) {
          const pU = UU.phase === EU.X.Activated && UU.conn !== sU && UU.conn > hU,
            aU = (UU.phase === EU.X.Left || UU.phase === EU.X.Closed) && UU.conn === sU;
          return void(pU || aU ? (sU = pU ? UU.conn : 0, KU(!0)) : UU.phase === EU.X.Resumed && 0 !== sU && UU.conn > hU && (sU = UU.conn, KU(!0, HU)))
        }
        const pU = XU.get(UU.KH);
        if (pU && UU.conn === sU && 0 !== sU)
          for (const EU of pU) try {
            EU(UU)
          } catch (aU) {
            (0, cU.m)(aU, MU)
          }
      },
      close: function(UU) {
        hU = Math.max(hU, UU, sU), 0 !== sU && (sU = 0, KU(!1))
      }
    }
  },
  44951: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      g: () => DU
    });
    const EU = new TextDecoder;

    function cU(UU) {
      const pU = new XU(UU),
        aU = pU.value();
      if (pU.at !== UU.length) throw new Error(`msgpack: ${UU.length-pU.at} bytes after the value`);
      return aU
    }
    class XU {
      constructor(UU) {
        this.bytes = UU, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(UU.buffer, UU.byteOffset, UU.byteLength)
      }
      value() {
        const UU = this.u8();
        if (UU <= 127) return UU;
        if (UU >= 224) return UU - 256;
        if (UU >= 128 && UU <= 143) return this.map(15 & UU);
        if (UU >= 144 && UU <= 159) return this.array(15 & UU);
        if (UU >= 160 && UU <= 191) return this.str(31 & UU);
        switch (UU) {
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
            throw new Error(`msgpack: unknown byte 0x${UU.toString(16)} at ${this.at-1}`)
        }
      }
      take(UU) {
        const pU = this.at;
        if (pU + UU > this.bytes.length) throw new Error(`msgpack: ${UU} bytes past the end at ${pU}`);
        return this.at = pU + UU, pU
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
      int64(UU) {
        const pU = this.take(8);
        return UU ? this.view.getBigInt64(pU, !1) : this.view.getBigUint64(pU, !1)
      }
      str(UU) {
        const pU = this.take(UU),
          aU = this.bytes;
        if (UU < 16) {
          let cU = "";
          for (let XU = pU; XU < pU + UU; XU++) {
            const dU = aU[XU];
            if (dU >= 128) return EU.decode(aU.subarray(pU, pU + UU));
            cU += String.fromCharCode(dU)
          }
          return cU
        }
        return EU.decode(aU.subarray(pU, pU + UU))
      }
      bin(UU) {
        const pU = this.take(UU);
        return this.bytes.subarray(pU, pU + UU)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(UU) {
        this.enter();
        const pU = [];
        for (let aU = 0; aU < UU; aU++) pU.push(this.value());
        return this.depth--, pU
      }
      map(UU) {
        this.enter();
        const pU = {};
        for (let aU = 0; aU < UU; aU++) {
          const UU = this.value(),
            aU = this.value();
          pU["__proto__" === UU ? "__proto_" : String(UU)] = aU
        }
        return this.depth--, pU
      }
      ext(UU) {
        const pU = this.view.getInt8(this.take(1)),
          aU = this.take(UU);
        if (0 !== pU) {
          if (-1 === pU) {
            if (1 === UU) return new Date(NaN);
            if (4 === UU) return new Date(1e3 * this.view.getUint32(aU, !1));
            if (8 === UU) {
              const UU = this.view.getUint32(aU, !1),
                pU = UU >>> 2,
                EU = 4294967296 * (3 & UU) + this.view.getUint32(aU + 4, !1);
              return new Date(1e3 * EU + pU / 1e6)
            }
            if (12 === UU) {
              const UU = this.view.getUint32(aU, !1),
                pU = 4294967296 * this.view.getInt32(aU + 4, !1) + this.view.getUint32(aU + 8, !1);
              return new Date(1e3 * pU + UU / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${pU} of ${UU} bytes`)
        }
      }
    }
    const dU = new TextEncoder,
      HU = -(2n ** 63n),
      sU = 2n ** 63n - 1n,
      hU = 2n ** 64n - 1n;

    function DU(UU) {
      const pU = new vU;
      return pU.value(UU, 0), pU.bytes()
    }
    class vU {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(UU, pU) {
        if (pU > 512) throw new Error("msgpack: nested too deep");
        switch (typeof UU) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(UU ? 195 : 194);
          case "number":
            return void this.number(UU);
          case "bigint":
            return void this.bigint(UU);
          case "string":
            return void this.string(UU);
          case "object":
            if (null === UU) this.u8(192);
            else if (UU instanceof Uint8Array) this.head(UU.length, 196, -1, 197, 198), this.room(UU.length), this.buf.set(UU, this.at), this.at += UU.length;
            else if (Array.isArray(UU)) {
              this.head(UU.length, 220, 144, 220, 221);
              for (const aU of UU) this.value(aU, pU + 1)
            } else {
              var aU, EU;
              if (Object.getPrototypeOf(UU) !== Object.prototype && null !== Object.getPrototypeOf(UU)) throw new Error(`msgpack: can't encode a ${null!==(aU=null===(EU=UU.constructor)||void 0===EU?void 0:EU.name)&&void 0!==aU?aU:"object"}`);
              {
                const aU = Object.keys(UU);
                this.head(aU.length, 222, 128, 222, 223);
                for (const EU of aU) this.string(EU), this.value(UU[EU], pU + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof UU)
        }
      }
      number(UU) {
        Number.isInteger(UU) && UU >= -2147483648 && UU <= 4294967295 ? UU >= 0 ? UU < 128 ? this.u8(UU) : UU < 256 ? (this.u8(204), this.u8(UU)) : UU < 65536 ? (this.u8(205), this.u16(UU)) : (this.u8(206), this.u32(UU)) : UU >= -32 ? this.u8(UU + 256) : UU >= -128 ? (this.u8(208), this.u8(UU + 256)) : UU >= -32768 ? (this.u8(209), this.u16(UU + 65536)) : (this.u8(210), this.u32(UU >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, UU, !1), this.at += 8)
      }
      bigint(UU) {
        const pU = UU >= HU && UU <= sU;
        if (!pU && (UU < 0n || UU > hU)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(pU ? 211 : 207), this.room(8), pU ? this.view.setBigInt64(this.at, UU, !1) : this.view.setBigUint64(this.at, UU, !1), this.at += 8
      }
      string(UU) {
        const pU = dU.encode(UU);
        this.head(pU.length, 217, 160, 218, 219), this.room(pU.length), this.buf.set(pU, this.at), this.at += pU.length
      }
      head(UU, pU, aU, EU, cU) {
        aU >= 0 && UU < (160 === aU ? 32 : 16) ? this.u8(aU | UU) : pU !== EU && UU < 256 ? (this.u8(pU), this.u8(UU)) : UU < 65536 ? (this.u8(EU), this.u16(UU)) : (this.u8(cU), this.u32(UU))
      }
      room(UU) {
        if (this.at + UU <= this.buf.length) return;
        let pU = 2 * this.buf.length;
        for (; pU < this.at + UU;) pU *= 2;
        const aU = new Uint8Array(pU);
        aU.set(this.buf.subarray(0, this.at)), this.buf = aU, this.view = new DataView(aU.buffer)
      }
      u8(UU) {
        this.room(1), this.buf[this.at++] = UU
      }
      u16(UU) {
        this.room(2), this.view.setUint16(this.at, UU, !1), this.at += 2
      }
      u32(UU) {
        this.room(4), this.view.setUint32(this.at, UU, !1), this.at += 4
      }
    }
  },
  44958: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU
    });
    var EU = aU(44940);
    const cU = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class XU {
      constructor(UU) {
        this.buf = UU, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let UU = this.u8(),
          pU = 127 & UU,
          aU = 128;
        for (; 128 & UU;) {
          if (aU > 2 ** 63) throw new RangeError("avro: varint too long");
          UU = this.u8(), pU += (127 & UU) * aU, aU *= 128
        }
        return pU % 2 === 1 ? -(pU + 1) / 2 : pU / 2
      }
      float() {
        const UU = this.take(4);
        return this.floats().getFloat32(UU, !0)
      }
      double() {
        const UU = this.take(8);
        return this.floats().getFloat64(UU, !0)
      }
      str() {
        const UU = this.size(),
          pU = this.take(UU),
          aU = pU + UU;
        if (UU <= 32) {
          let UU = "";
          for (let EU = pU; EU < aU; EU++) {
            const XU = this.buf[EU];
            if (XU >= 128) return cU.decode(this.buf.subarray(pU, aU));
            UU += String.fromCharCode(XU)
          }
          return UU
        }
        return cU.decode(this.buf.subarray(pU, aU))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(UU) {
        const pU = this.take(UU);
        return this.buf.slice(pU, pU + UU)
      }
      index(UU) {
        const pU = this.long();
        if (!(pU >= 0 && pU < UU)) throw new RangeError(`avro: index ${pU} of ${UU}`);
        return pU
      }
      cA(UU) {
        const pU = [];
        for (let aU = this.long(); 0 !== aU; aU = this.long()) {
          aU = this.block(aU);
          for (let EU = 0; EU < aU; EU++) pU.push(UU(this))
        }
        return pU
      }
      map(UU) {
        const pU = {};
        for (let aU = this.long(); 0 !== aU; aU = this.long()) {
          aU = this.block(aU);
          for (let EU = 0; EU < aU; EU++) {
            pU[this.str()] = UU(this)
          }
        }
        return pU
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(UU) {
        let pU = UU;
        if (pU < 0 && (pU = -pU, this.long()), pU > this.buf.length - this.at) throw new RangeError(`avro: block of ${pU} items in ${this.buf.length-this.at} bytes`);
        return pU
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const UU = this.long();
        if (UU < 0) throw new RangeError(`avro: length ${UU}`);
        return UU
      }
      u8() {
        const UU = this.buf[this.at];
        if (void 0 === UU) throw new RangeError("avro: truncated");
        return this.at++, UU
      }
      take(UU) {
        const pU = this.at;
        if (UU > this.buf.length - pU) throw new RangeError("avro: truncated");
        return this.at = pU + UU, pU
      }
    }

    function dU(UU, pU) {
      const aU = new XU(pU),
        cU = (0, EU.ob)(UU, aU);
      return aU.end(), cU
    }
  },
  44940: (UU, pU, aU) => {
    aU.d(pU, {
      C: () => dU,
      F: () => PU,
      I: () => cU,
      L: () => HU,
      P: () => nU,
      S: () => RU,
      W: () => lU,
      Z: () => WU,
      b: () => fU,
      bb: () => DU,
      c: () => VU,
      db: () => vU,
      eb: () => FU,
      f: () => bU,
      fb: () => MU,
      gb: () => rU,
      i: () => CU,
      k: () => qU,
      kb: () => KU,
      lb: () => sU,
      n: () => EU,
      ob: () => IU,
      r: () => XU,
      u: () => TU,
      v: () => AU,
      z: () => hU
    });
    const EU = 2,
      cU = 12,
      XU = 27,
      dU = 40,
      HU = 52,
      sU = 59,
      hU = 63,
      DU = 83,
      vU = 84,
      AU = 89,
      nU = 91,
      MU = 93,
      KU = 94,
      VU = 95,
      bU = 97,
      CU = 101,
      rU = 102,
      TU = 73,
      fU = 16,
      WU = 86,
      qU = 60,
      lU = 17,
      RU = 56,
      FU = 100,
      PU = 81;

    function IU(UU, pU) {
      switch (UU) {
        case EU:
          return OU(pU);
        case cU:
          return Up(pU);
        case XU:
          return pp(pU);
        case dU:
          return pU.str();
        case HU:
          return Cp(pU);
        case sU:
          return Wp(pU);
        case hU:
          return pU.str();
        case DU:
        case vU:
          return pU.long();
        case AU:
          return qp(pU);
        case nU:
          return pU.long();
        case MU:
          return Pp(pU);
        case KU:
          return Zp(pU);
        case VU:
          return xp(pU);
        case bU:
          return zp(pU);
        case CU:
          return pU.str();
        case rU:
          return pU.long();
        case TU:
          return Bp(pU);
        case fU:
          return ip(pU);
        case WU:
          return jp(pU);
        case qU:
          return Qp(pU);
        case lU:
          return tp(pU);
        case RU:
          return yp(pU);
        case FU:
          return gp(pU);
        case PU:
          return Wa(pU);
        default:
          throw new Error(`no reader for to-client message ${UU}`)
      }
    }

    function ZU(UU) {
      return {
        entityName: UU.str()
      }
    }

    function xU(UU) {
      const pU = UU.index(4);
      return 0 === pU ? UU.str() : 1 === pU ? UU.long() : 2 === pU ? UU.bool() : ZU(UU)
    }

    function zU(UU) {
      return UU.map(xU)
    }

    function BU(UU) {
      return 0 === UU.index(2) ? null : zU(UU)
    }

    function uU(UU) {
      return {
        translationKey: UU.str(),
        params: BU(UU)
      }
    }

    function YU(UU) {
      return 0 === UU.index(2) ? null : UU.str()
    }

    function NU(UU) {
      return {
        color: YU(UU),
        colour: YU(UU),
        fontSize: YU(UU)
      }
    }

    function LU(UU) {
      return 0 === UU.index(2) ? null : NU(UU)
    }

    function GU(UU) {
      return {
        icon: UU.str(),
        style: LU(UU)
      }
    }

    function SU(UU) {
      const pU = UU.index(3);
      return 0 === pU ? {
        string: UU.str()
      } : 1 === pU ? {
        styledEntityName: ZU(UU)
      } : {
        styledTranslatedText: uU(UU)
      }
    }

    function iU(UU) {
      const pU = UU.index(3);
      return 0 === pU ? null : 1 === pU ? UU.str() : UU.long()
    }

    function jU(UU) {
      return 0 === UU.index(2) ? null : UU.float()
    }

    function eU(UU) {
      return {
        color: YU(UU),
        colour: YU(UU),
        fontWeight: iU(UU),
        fontStyle: YU(UU),
        fontSize: YU(UU),
        opacity: jU(UU)
      }
    }

    function QU(UU) {
      return 0 === UU.index(2) ? null : eU(UU)
    }

    function tU(UU) {
      return {
        str: SU(UU),
        style: QU(UU),
        clickableUrl: YU(UU)
      }
    }

    function JU(UU) {
      return UU.str()
    }

    function yU(UU) {
      return UU.cA(JU)
    }

    function kU(UU) {
      return 0 === UU.index(2) ? null : yU(UU)
    }

    function oU(UU) {
      return {
        type: UU.str(),
        progress: UU.float(),
        width: YU(UU),
        height: YU(UU),
        colours: kU(UU),
        backgroundColour: YU(UU)
      }
    }

    function gU(UU) {
      return {
        type: UU.str(),
        action: UU.str(),
        style: QU(UU)
      }
    }

    function mU(UU) {
      const pU = UU.index(7);
      return 0 === pU ? {
        string: UU.str()
      } : 1 === pU ? {
        entityName: ZU(UU)
      } : 2 === pU ? {
        translatedText: uU(UU)
      } : 3 === pU ? {
        styledIcon: GU(UU)
      } : 4 === pU ? {
        Ep: tU(UU)
      } : 5 === pU ? {
        styledProgressBar: oU(UU)
      } : {
        styledKeyBinding: gU(UU)
      }
    }

    function wU(UU) {
      return UU.cA(mU)
    }

    function OU(UU) {
      return {
        ap: wU(UU),
        Xp: UU.float(),
        dp: UU.long()
      }
    }

    function Up(UU) {
      return {
        VE: YU(UU),
        bE: YU(UU)
      }
    }

    function pp(UU) {
      return {
        Mp: UU.bool(),
        Kp: YU(UU)
      }
    }
    const ap = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function Ep(UU) {
      return ap[UU.index(5)]
    }

    function cp(UU) {
      return 0 === UU.index(2) ? null : UU.double()
    }

    function Xp(UU) {
      return {
        RX: cp(UU),
        FX: UU.double(),
        PX: UU.double(),
        IX: UU.bool(),
        description: wU(UU),
        ZX: UU.str(),
        scale: cp(UU),
        rotation: cp(UU)
      }
    }

    function dp(UU) {
      return 0 === UU.index(2) ? null : Xp(UU)
    }

    function Hp(UU) {
      return 0 === UU.index(2) ? null : UU.bool()
    }

    function sp(UU) {
      return {
        zX: UU.double(),
        icon: UU.str(),
        label: wU(UU),
        BX: UU.bool(),
        scale: cp(UU),
        rotation: cp(UU),
        uX: Hp(UU)
      }
    }

    function hp(UU) {
      return 0 === UU.index(2) ? null : sp(UU)
    }

    function Dp(UU) {
      return {
        RX: cp(UU),
        NX: UU.double(),
        LX: UU.double(),
        GX: UU.double(),
        gravity: UU.double(),
        SX: UU.double(),
        iX: UU.double(),
        jX: UU.double(),
        IX: UU.bool(),
        description: wU(UU),
        icon: YU(UU)
      }
    }

    function vp(UU) {
      return 0 === UU.index(2) ? null : Dp(UU)
    }

    function Ap(UU) {
      return {
        speed: UU.double(),
        QX: UU.double(),
        label: wU(UU),
        icon: YU(UU),
        scale: cp(UU),
        rotation: cp(UU)
      }
    }

    function np(UU) {
      return 0 === UU.index(2) ? null : Ap(UU)
    }

    function Mp(UU) {
      return 0 === UU.index(2) ? null : UU.long()
    }

    function Kp(UU) {
      return {
        JX: UU.long(),
        yX: UU.double(),
        kX: UU.double(),
        oX: Mp(UU),
        label: wU(UU),
        icon: YU(UU)
      }
    }

    function Vp(UU) {
      return 0 === UU.index(2) ? null : Kp(UU)
    }

    function bp(UU) {
      return {
        type: Ep(UU),
        progressBar: dp(UU),
        timedClick: hp(UU),
        gravityBar: vp(UU),
        precisionBar: np(UU),
        rhythmClick: Vp(UU)
      }
    }

    function Cp(UU) {
      return {
        id: UU.long(),
        fX: bp(UU)
      }
    }
    const rp = ["playerGone", "rateLimited"];

    function Tp(UU) {
      return rp[UU.index(2)]
    }

    function fp(UU) {
      return 0 === UU.index(2) ? null : Tp(UU)
    }

    function Wp(UU) {
      return {
        Vp: YU(UU),
        bp: fp(UU)
      }
    }

    function qp(UU) {
      return {
        ja: UU.long(),
        ea: UU.bool(),
        Qa: UU.float()
      }
    }

    function lp(UU) {
      return UU.float()
    }

    function Rp(UU) {
      return UU.cA(lp)
    }

    function Fp(UU) {
      return 0 === UU.index(2) ? null : Rp(UU)
    }

    function Pp(UU) {
      return {
        dU: UU.bool(),
        HU: Fp(UU)
      }
    }

    function Ip(UU) {
      return 0 === UU.index(2) ? null : wU(UU)
    }

    function Zp(UU) {
      return {
        id: UU.str(),
        position: Rp(UU),
        ta: Ip(UU),
        style: QU(UU),
        ya: UU.bool()
      }
    }

    function xp(UU) {
      return {
        id: YU(UU)
      }
    }

    function zp(UU) {
      return {
        Pp: UU.long(),
        Ip: UU.str(),
        Zp: Mp(UU),
        xp: Mp(UU),
        zp: YU(UU),
        Bp: YU(UU),
        Yp: YU(UU),
        Np: YU(UU),
        Lp: YU(UU),
        Gp: Mp(UU),
        Sp: Mp(UU),
        jp: YU(UU),
        ep: YU(UU),
        Qp: YU(UU)
      }
    }

    function Bp(UU) {
      return {
        XE: UU.long(),
        dE: UU.str(),
        sE: UU.float()
      }
    }

    function Yp(UU) {
      return UU.long()
    }

    function Np(UU) {
      return UU.cA(Yp)
    }

    function Lp(UU) {
      return 0 === UU.index(2) ? null : Np(UU)
    }

    function Gp(UU) {
      return {
        ma: UU.str(),
        EE: UU.long()
      }
    }

    function Sp(UU) {
      return 0 === UU.index(2) ? null : Gp(UU)
    }

    function ip(UU) {
      return {
        vd: UU.bool(),
        Ad: YU(UU),
        nd: UU.str(),
        Md: Lp(UU),
        Kd: Lp(UU),
        Vd: UU.bool(),
        bd: UU.long(),
        Cd: Sp(UU)
      }
    }

    function jp(UU) {
      return {
        WE: YU(UU)
      }
    }

    function ep(UU) {
      const pU = UU.index(3);
      return 0 === pU ? null : 1 === pU ? UU.str() : uU(UU)
    }

    function Qp(UU) {
      return {
        za: UU.str(),
        Ba: UU.str(),
        ua: ep(UU),
        Ya: UU.str(),
        Na: cp(UU),
        La: UU.float()
      }
    }

    function tp(UU) {
      return {
        za: UU.str(),
        Ba: UU.str(),
        ua: ep(UU)
      }
    }

    function Jp(UU) {
      return {
        CX: UU.str(),
        rX: UU.str(),
        TX: UU.str()
      }
    }

    function yp(UU) {
      return UU.cA(Jp)
    }

    function kp(UU) {
      return {
        dd: UU.str(),
        Hd: YU(UU),
        sd: YU(UU),
        hd: yU(UU)
      }
    }

    function op(UU) {
      return UU.cA(kp)
    }

    function gp(UU) {
      return {
        Xd: op(UU),
        Dd: yU(UU)
      }
    }

    function mp(UU) {
      return {
        Fc: UU.str(),
        x: UU.long(),
        y: UU.long(),
        z: UU.long()
      }
    }

    function wp(UU) {
      return UU.cA(mp)
    }

    function Op(UU) {
      return {
        mc: UU.float(),
        wc: UU.long(),
        Oc: UU.long()
      }
    }

    function Ua(UU) {
      return 0 === UU.index(2) ? null : Op(UU)
    }

    function pa(UU) {
      return {
        blockName: UU.str(),
        jc: UU.bool(),
        Qc: UU.bool(),
        tc: UU.bool(),
        Jc: UU.float(),
        yc: UU.float(),
        kc: UU.long(),
        oc: Ua(UU)
      }
    }

    function aa(UU) {
      return UU.cA(pa)
    }

    function Ea(UU) {
      return 0 === UU.index(2) ? null : aa(UU)
    }

    function ca(UU) {
      return {
        Lc: UU.str(),
        Gc: Ea(UU)
      }
    }

    function Xa(UU) {
      return {
        blockName: UU.str(),
        frequency: UU.float()
      }
    }

    function da(UU) {
      return UU.cA(Xa)
    }

    function Ha(UU) {
      return {
        aX: UU.str(),
        EX: UU.str(),
        frequency: UU.float(),
        cX: da(UU)
      }
    }

    function sa(UU) {
      return UU.cA(Ha)
    }

    function ha(UU) {
      return {
        blockName: UU.str(),
        radius: UU.long(),
        sX: UU.long(),
        xc: UU.long(),
        zc: UU.long(),
        hX: UU.float()
      }
    }

    function Da(UU) {
      return UU.cA(ha)
    }

    function va(UU) {
      return {
        xc: UU.long(),
        zc: UU.long(),
        Bc: UU.long(),
        uc: UU.bool(),
        Yc: ca(UU),
        UX: sa(UU),
        dX: Da(UU)
      }
    }

    function Aa(UU) {
      return UU.cA(va)
    }

    function na(UU) {
      return {
        name: UU.str(),
        nX: YU(UU)
      }
    }

    function Ma(UU) {
      return 0 === UU.index(2) ? null : na(UU)
    }

    function Ka(UU) {
      return {
        terrain: Ma(UU),
        MX: Da(UU)
      }
    }

    function Va(UU) {
      return 0 === UU.index(2) ? null : Ka(UU)
    }

    function ba(UU) {
      return {
        x: UU.long(),
        z: UU.long()
      }
    }

    function Ca(UU) {
      return UU.cA(ba)
    }

    function ra(UU) {
      return 0 === UU.index(2) ? null : Ca(UU)
    }

    function Ta(UU) {
      return {
        layers: Aa(UU),
        DX: Va(UU),
        KX: ra(UU)
      }
    }

    function fa(UU) {
      return 0 === UU.index(2) ? null : Ta(UU)
    }

    function Wa(UU) {
      return {
        qc: UU.bool(),
        lc: YU(UU),
        Rc: wp(UU),
        Pc: fa(UU),
        bX: UU.bool()
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);