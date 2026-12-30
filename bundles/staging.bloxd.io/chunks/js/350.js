export const id = 350;
export const ids = [350];
export const modules = {
  44790: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => nD,
      f: () => vD,
      j: () => TD
    });
    var cD = aD(44792),
      mD = aD(8576),
      kD = aD(44795);

    function TD(DD) {
      return DD.payloadKind === mD.Jc.Msgpack ? (0, cD.c)(DD.payload) : void 0
    }

    function vD(DD, ED) {
      if (ED.payloadKind === mD.Jc.Bytes || ED.payloadKind === mD.Jc.MsgpackBin) return (0, kD.d)(DD, ED.payload)
    }

    function nD(DD) {
      return null !== DD && "object" === typeof DD
    }
  },
  44804: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => uD,
      e: () => yD,
      f: () => SD,
      j: () => ID,
      m: () => jD
    });
    var cD = aD(8576),
      mD = aD(42634);
    const kD = new Map,
      TD = new Set,
      vD = new Set;
    let nD = 0,
      sD = 0;

    function ID(DD, ED) {
      let aD = kD.get(DD);
      return aD || (aD = new Set, kD.set(DD, aD)), aD.add(ED), () => {
        aD.delete(ED)
      }
    }

    function uD() {
      return 0 !== nD
    }

    function yD(DD) {
      return TD.add(DD), () => {
        TD.delete(DD)
      }
    }

    function SD(DD) {
      return vD.add(DD), () => {
        vD.delete(DD)
      }
    }
    const CD = "A raw message listener threw";

    function FD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TD;
      for (const cD of ED) try {
        cD()
      } catch (aD) {
        DD ? (0, mD.p)(aD, CD) : console.error(CD, aD)
      }
    }
    const jD = {
      fire: function(DD) {
        if ("connection" === DD.type) {
          const ED = DD.phase === cD.S.Activated && DD.conn !== nD && DD.conn > sD,
            aD = (DD.phase === cD.S.Left || DD.phase === cD.S.Closed) && DD.conn === nD;
          return void(ED || aD ? (nD = ED ? DD.conn : 0, FD(!0)) : DD.phase === cD.S.Resumed && 0 !== nD && DD.conn > sD && (nD = DD.conn, FD(!0, vD)))
        }
        const ED = kD.get(DD.eu);
        if (ED && DD.conn === nD && 0 !== nD)
          for (const cD of ED) try {
            cD(DD)
          } catch (aD) {
            (0, mD.p)(aD, CD)
          }
      },
      close: function(DD) {
        sD = Math.max(sD, DD, nD), 0 !== nD && (nD = 0, FD(!1))
      }
    }
  },
  44792: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD,
      d: () => ID
    });
    const cD = new TextDecoder;

    function mD(DD) {
      const ED = new kD(DD),
        aD = ED.value();
      if (ED.at !== DD.length) throw new Error(`msgpack: ${DD.length-ED.at} bytes after the value`);
      return aD
    }
    class kD {
      constructor(DD) {
        this.bytes = DD, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(DD.buffer, DD.byteOffset, DD.byteLength)
      }
      value() {
        const DD = this.u8();
        if (DD <= 127) return DD;
        if (DD >= 224) return DD - 256;
        if (DD >= 128 && DD <= 143) return this.map(15 & DD);
        if (DD >= 144 && DD <= 159) return this.array(15 & DD);
        if (DD >= 160 && DD <= 191) return this.str(31 & DD);
        switch (DD) {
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
            throw new Error(`msgpack: unknown byte 0x${DD.toString(16)} at ${this.at-1}`)
        }
      }
      take(DD) {
        const ED = this.at;
        if (ED + DD > this.bytes.length) throw new Error(`msgpack: ${DD} bytes past the end at ${ED}`);
        return this.at = ED + DD, ED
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
      int64(DD) {
        const ED = this.take(8);
        return DD ? this.view.getBigInt64(ED, !1) : this.view.getBigUint64(ED, !1)
      }
      str(DD) {
        const ED = this.take(DD),
          aD = this.bytes;
        if (DD < 16) {
          let mD = "";
          for (let kD = ED; kD < ED + DD; kD++) {
            const TD = aD[kD];
            if (TD >= 128) return cD.decode(aD.subarray(ED, ED + DD));
            mD += String.fromCharCode(TD)
          }
          return mD
        }
        return cD.decode(aD.subarray(ED, ED + DD))
      }
      bin(DD) {
        const ED = this.take(DD);
        return this.bytes.subarray(ED, ED + DD)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(DD) {
        this.enter();
        const ED = [];
        for (let aD = 0; aD < DD; aD++) ED.push(this.value());
        return this.depth--, ED
      }
      map(DD) {
        this.enter();
        const ED = {};
        for (let aD = 0; aD < DD; aD++) {
          const DD = this.value(),
            aD = this.value();
          ED["__proto__" === DD ? "__proto_" : String(DD)] = aD
        }
        return this.depth--, ED
      }
      ext(DD) {
        const ED = this.view.getInt8(this.take(1)),
          aD = this.take(DD);
        if (0 !== ED) {
          if (-1 === ED) {
            if (1 === DD) return new Date(NaN);
            if (4 === DD) return new Date(1e3 * this.view.getUint32(aD, !1));
            if (8 === DD) {
              const DD = this.view.getUint32(aD, !1),
                ED = DD >>> 2,
                cD = 4294967296 * (3 & DD) + this.view.getUint32(aD + 4, !1);
              return new Date(1e3 * cD + ED / 1e6)
            }
            if (12 === DD) {
              const DD = this.view.getUint32(aD, !1),
                ED = 4294967296 * this.view.getInt32(aD + 4, !1) + this.view.getUint32(aD + 8, !1);
              return new Date(1e3 * ED + DD / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${ED} of ${DD} bytes`)
        }
      }
    }
    const TD = new TextEncoder,
      vD = -(2n ** 63n),
      nD = 2n ** 63n - 1n,
      sD = 2n ** 64n - 1n;

    function ID(DD) {
      const ED = new uD;
      return ED.value(DD, 0), ED.bytes()
    }
    class uD {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(DD, ED) {
        if (ED > 512) throw new Error("msgpack: nested too deep");
        switch (typeof DD) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(DD ? 195 : 194);
          case "number":
            return void this.number(DD);
          case "bigint":
            return void this.bigint(DD);
          case "string":
            return void this.string(DD);
          case "object":
            if (null === DD) this.u8(192);
            else if (DD instanceof Uint8Array) this.head(DD.length, 196, -1, 197, 198), this.room(DD.length), this.buf.set(DD, this.at), this.at += DD.length;
            else if (Array.isArray(DD)) {
              this.head(DD.length, 220, 144, 220, 221);
              for (const aD of DD) this.value(aD, ED + 1)
            } else {
              var aD, cD;
              if (Object.getPrototypeOf(DD) !== Object.prototype && null !== Object.getPrototypeOf(DD)) throw new Error(`msgpack: can't encode a ${null!==(aD=null===(cD=DD.constructor)||void 0===cD?void 0:cD.name)&&void 0!==aD?aD:"object"}`);
              {
                const aD = Object.keys(DD);
                this.head(aD.length, 222, 128, 222, 223);
                for (const cD of aD) this.string(cD), this.value(DD[cD], ED + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof DD)
        }
      }
      number(DD) {
        Number.isInteger(DD) && DD >= -2147483648 && DD <= 4294967295 ? DD >= 0 ? DD < 128 ? this.u8(DD) : DD < 256 ? (this.u8(204), this.u8(DD)) : DD < 65536 ? (this.u8(205), this.u16(DD)) : (this.u8(206), this.u32(DD)) : DD >= -32 ? this.u8(DD + 256) : DD >= -128 ? (this.u8(208), this.u8(DD + 256)) : DD >= -32768 ? (this.u8(209), this.u16(DD + 65536)) : (this.u8(210), this.u32(DD >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, DD, !1), this.at += 8)
      }
      bigint(DD) {
        const ED = DD >= vD && DD <= nD;
        if (!ED && (DD < 0n || DD > sD)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(ED ? 211 : 207), this.room(8), ED ? this.view.setBigInt64(this.at, DD, !1) : this.view.setBigUint64(this.at, DD, !1), this.at += 8
      }
      string(DD) {
        const ED = TD.encode(DD);
        this.head(ED.length, 217, 160, 218, 219), this.room(ED.length), this.buf.set(ED, this.at), this.at += ED.length
      }
      head(DD, ED, aD, cD, mD) {
        aD >= 0 && DD < (160 === aD ? 32 : 16) ? this.u8(aD | DD) : ED !== cD && DD < 256 ? (this.u8(ED), this.u8(DD)) : DD < 65536 ? (this.u8(cD), this.u16(DD)) : (this.u8(mD), this.u32(DD))
      }
      room(DD) {
        if (this.at + DD <= this.buf.length) return;
        let ED = 2 * this.buf.length;
        for (; ED < this.at + DD;) ED *= 2;
        const aD = new Uint8Array(ED);
        aD.set(this.buf.subarray(0, this.at)), this.buf = aD, this.view = new DataView(aD.buffer)
      }
      u8(DD) {
        this.room(1), this.buf[this.at++] = DD
      }
      u16(DD) {
        this.room(2), this.view.setUint16(this.at, DD, !1), this.at += 2
      }
      u32(DD) {
        this.room(4), this.view.setUint32(this.at, DD, !1), this.at += 4
      }
    }
  },
  44795: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD
    });
    var cD = aD(44781);
    const mD = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class kD {
      constructor(DD) {
        this.buf = DD, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let DD = this.u8(),
          ED = 127 & DD,
          aD = 128;
        for (; 128 & DD;) {
          if (aD > 2 ** 63) throw new RangeError("avro: varint too long");
          DD = this.u8(), ED += (127 & DD) * aD, aD *= 128
        }
        return ED % 2 === 1 ? -(ED + 1) / 2 : ED / 2
      }
      float() {
        const DD = this.take(4);
        return this.floats().getFloat32(DD, !0)
      }
      double() {
        const DD = this.take(8);
        return this.floats().getFloat64(DD, !0)
      }
      str() {
        const DD = this.size(),
          ED = this.take(DD),
          aD = ED + DD;
        if (DD <= 32) {
          let DD = "";
          for (let cD = ED; cD < aD; cD++) {
            const kD = this.buf[cD];
            if (kD >= 128) return mD.decode(this.buf.subarray(ED, aD));
            DD += String.fromCharCode(kD)
          }
          return DD
        }
        return mD.decode(this.buf.subarray(ED, aD))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(DD) {
        const ED = this.take(DD);
        return this.buf.slice(ED, ED + DD)
      }
      index(DD) {
        const ED = this.long();
        if (!(ED >= 0 && ED < DD)) throw new RangeError(`avro: index ${ED} of ${DD}`);
        return ED
      }
      ky(DD) {
        const ED = [];
        for (let aD = this.long(); 0 !== aD; aD = this.long()) {
          aD = this.block(aD);
          for (let cD = 0; cD < aD; cD++) ED.push(DD(this))
        }
        return ED
      }
      map(DD) {
        const ED = {};
        for (let aD = this.long(); 0 !== aD; aD = this.long()) {
          aD = this.block(aD);
          for (let cD = 0; cD < aD; cD++) {
            ED[this.str()] = DD(this)
          }
        }
        return ED
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(DD) {
        let ED = DD;
        if (ED < 0 && (ED = -ED, this.long()), ED > this.buf.length - this.at) throw new RangeError(`avro: block of ${ED} items in ${this.buf.length-this.at} bytes`);
        return ED
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const DD = this.long();
        if (DD < 0) throw new RangeError(`avro: length ${DD}`);
        return DD
      }
      u8() {
        const DD = this.buf[this.at];
        if (void 0 === DD) throw new RangeError("avro: truncated");
        return this.at++, DD
      }
      take(DD) {
        const ED = this.at;
        if (DD > this.buf.length - ED) throw new RangeError("avro: truncated");
        return this.at = ED + DD, ED
      }
    }

    function TD(DD, ED) {
      const aD = new kD(ED),
        mD = (0, cD.mb)(DD, aD);
      return aD.end(), mD
    }
  },
  44781: (DD, ED, aD) => {
    aD.d(ED, {
      $: () => GD,
      A: () => sD,
      D: () => TD,
      H: () => tD,
      I: () => mD,
      K: () => vD,
      M: () => SD,
      P: () => ND,
      S: () => PD,
      W: () => MD,
      X: () => ID,
      Z: () => uD,
      ab: () => CD,
      b: () => wD,
      d: () => jD,
      db: () => bD,
      fb: () => FD,
      g: () => VD,
      ib: () => nD,
      k: () => eD,
      mb: () => KD,
      o: () => AD,
      s: () => cD,
      t: () => kD,
      v: () => WD,
      w: () => yD
    });
    const cD = 2,
      mD = 12,
      kD = 27,
      TD = 40,
      vD = 52,
      nD = 59,
      sD = 63,
      ID = 83,
      uD = 84,
      yD = 89,
      SD = 91,
      CD = 93,
      FD = 94,
      jD = 95,
      VD = 97,
      eD = 101,
      bD = 102,
      WD = 73,
      wD = 16,
      MD = 86,
      AD = 60,
      PD = 17,
      ND = 56,
      GD = 100,
      tD = 81;

    function KD(DD, ED) {
      switch (DD) {
        case cD:
          return function(DD) {
            return {
              ta: pD(DD),
              Ka: DD.float(),
              Ha: DD.long()
            }
          }(ED);
        case mD:
          return function(DD) {
            return {
              zc: BD(DD),
              fc: BD(DD)
            }
          }(ED);
        case kD:
          return function(DD) {
            return {
              lc: DD.bool(),
              hc: BD(DD)
            }
          }(ED);
        case TD:
          return ED.str();
        case vD:
          return function(DD) {
            return {
              id: DD.long(),
              Lk: TE(DD)
            }
          }(ED);
        case nD:
          return function(DD) {
            return {
              Ec: BD(DD),
              mc: nE(DD)
            }
          }(ED);
        case sD:
          return ED.str();
        case ID:
        case uD:
          return ED.long();
        case yD:
          return function(DD) {
            return {
              cD: DD.long(),
              mD: DD.bool(),
              kD: DD.float()
            }
          }(ED);
        case SD:
          return ED.long();
        case CD:
          return function(DD) {
            return {
              eD: DD.bool(),
              bD: uE(DD)
            }
          }(ED);
        case FD:
          return function(DD) {
            return {
              id: DD.str(),
              position: IE(DD),
              WD: yE(DD),
              style: xD(DD),
              PD: DD.bool()
            }
          }(ED);
        case jD:
          return function(DD) {
            return {
              id: BD(DD)
            }
          }(ED);
        case VD:
          return function(DD) {
            return {
              ST: DD.long(),
              CT: DD.str(),
              FT: mE(DD),
              jT: mE(DD),
              VT: BD(DD),
              eT: BD(DD),
              bT: BD(DD),
              WT: BD(DD),
              wT: BD(DD),
              MT: mE(DD),
              AT: mE(DD),
              PT: BD(DD),
              NT: BD(DD),
              GT: BD(DD)
            }
          }(ED);
        case eD:
          return ED.str();
        case bD:
          return ED.long();
        case WD:
          return function(DD) {
            return {
              Qa: DD.long(),
              ra: DD.str(),
              qa: DD.float()
            }
          }(ED);
        case wD:
          return function(DD) {
            return {
              ja: DD.bool(),
              Va: BD(DD),
              ea: DD.str(),
              ba: CE(DD),
              Wa: CE(DD),
              wa: DD.bool(),
              Ma: DD.long(),
              Aa: FE(DD)
            }
          }(ED);
        case MD:
          return function(DD) {
            return {
              Gk: BD(DD)
            }
          }(ED);
        case AD:
          return function(DD) {
            return {
              OD: DD.str(),
              dD: DD.str(),
              DE: jE(DD),
              EE: DD.str(),
              aE: OD(DD),
              cE: DD.float()
            }
          }(ED);
        case PD:
          return function(DD) {
            return {
              OD: DD.str(),
              dD: DD.str(),
              DE: jE(DD)
            }
          }(ED);
        case ND:
          return function(DD) {
            return DD.ky(VE)
          }(ED);
        case GD:
          return function(DD) {
            return {
              Tm: bE(DD),
              ym: fD(DD)
            }
          }(ED);
        case tD:
          return function(DD) {
            return {
              sE: DD.bool(),
              IE: BD(DD),
              uE: wE(DD),
              SE: LE(DD),
              ca: DD.bool()
            }
          }(ED);
        default:
          throw new Error(`no reader for to-client message ${DD}`)
      }
    }

    function HD(DD) {
      return {
        entityName: DD.str()
      }
    }

    function QD(DD) {
      const ED = DD.index(4);
      return 0 === ED ? DD.str() : 1 === ED ? DD.long() : 2 === ED ? DD.bool() : HD(DD)
    }

    function rD(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return DD.map(QD)
      }(DD)
    }

    function qD(DD) {
      return {
        translationKey: DD.str(),
        params: rD(DD)
      }
    }

    function BD(DD) {
      return 0 === DD.index(2) ? null : DD.str()
    }

    function JD(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          color: BD(DD),
          colour: BD(DD),
          fontSize: BD(DD)
        }
      }(DD)
    }

    function RD(DD) {
      return {
        icon: DD.str(),
        style: JD(DD)
      }
    }

    function XD(DD) {
      const ED = DD.index(3);
      return 0 === ED ? {
        string: DD.str()
      } : 1 === ED ? {
        styledEntityName: HD(DD)
      } : {
        styledTranslatedText: qD(DD)
      }
    }

    function oD(DD) {
      const ED = DD.index(3);
      return 0 === ED ? null : 1 === ED ? DD.str() : DD.long()
    }

    function LD(DD) {
      return 0 === DD.index(2) ? null : DD.float()
    }

    function xD(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          color: BD(DD),
          colour: BD(DD),
          fontWeight: oD(DD),
          fontStyle: BD(DD),
          fontSize: BD(DD),
          opacity: LD(DD)
        }
      }(DD)
    }

    function iD(DD) {
      return {
        str: XD(DD),
        style: xD(DD),
        clickableUrl: BD(DD)
      }
    }

    function zD(DD) {
      return DD.str()
    }

    function fD(DD) {
      return DD.ky(zD)
    }

    function lD(DD) {
      return 0 === DD.index(2) ? null : fD(DD)
    }

    function hD(DD) {
      return {
        type: DD.str(),
        progress: DD.float(),
        width: BD(DD),
        height: BD(DD),
        colours: lD(DD),
        backgroundColour: BD(DD)
      }
    }

    function YD(DD) {
      return {
        type: DD.str(),
        action: DD.str(),
        style: xD(DD)
      }
    }

    function UD(DD) {
      const ED = DD.index(7);
      return 0 === ED ? {
        string: DD.str()
      } : 1 === ED ? {
        entityName: HD(DD)
      } : 2 === ED ? {
        translatedText: qD(DD)
      } : 3 === ED ? {
        styledIcon: RD(DD)
      } : 4 === ED ? {
        wD: iD(DD)
      } : 5 === ED ? {
        styledProgressBar: hD(DD)
      } : {
        styledKeyBinding: YD(DD)
      }
    }

    function pD(DD) {
      return DD.ky(UD)
    }
    const gD = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function ZD(DD) {
      return gD[DD.index(5)]
    }

    function OD(DD) {
      return 0 === DD.index(2) ? null : DD.double()
    }

    function dD(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          fk: OD(DD),
          lk: DD.double(),
          hk: DD.double(),
          Yk: DD.bool(),
          description: pD(DD),
          Uk: DD.str(),
          scale: OD(DD),
          rotation: OD(DD)
        }
      }(DD)
    }

    function DE(DD) {
      return 0 === DD.index(2) ? null : DD.bool()
    }

    function EE(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          gk: DD.double(),
          icon: DD.str(),
          label: pD(DD),
          Zk: DD.bool(),
          scale: OD(DD),
          rotation: OD(DD),
          Ok: DE(DD)
        }
      }(DD)
    }

    function aE(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          fk: OD(DD),
          DT: DD.double(),
          ET: DD.double(),
          aT: DD.double(),
          gravity: DD.double(),
          cT: DD.double(),
          mT: DD.double(),
          kT: DD.double(),
          Yk: DD.bool(),
          description: pD(DD),
          icon: BD(DD)
        }
      }(DD)
    }

    function cE(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          speed: DD.double(),
          vT: DD.double(),
          label: pD(DD),
          icon: BD(DD),
          scale: OD(DD),
          rotation: OD(DD)
        }
      }(DD)
    }

    function mE(DD) {
      return 0 === DD.index(2) ? null : DD.long()
    }

    function kE(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          sT: DD.long(),
          IT: DD.double(),
          uT: DD.double(),
          yT: mE(DD),
          label: pD(DD),
          icon: BD(DD)
        }
      }(DD)
    }

    function TE(DD) {
      return {
        type: ZD(DD),
        progressBar: dD(DD),
        timedClick: EE(DD),
        gravityBar: aE(DD),
        precisionBar: cE(DD),
        rhythmClick: kE(DD)
      }
    }
    const vE = ["playerGone", "rateLimited"];

    function nE(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return vE[DD.index(2)]
      }(DD)
    }

    function sE(DD) {
      return DD.float()
    }

    function IE(DD) {
      return DD.ky(sE)
    }

    function uE(DD) {
      return 0 === DD.index(2) ? null : IE(DD)
    }

    function yE(DD) {
      return 0 === DD.index(2) ? null : pD(DD)
    }

    function SE(DD) {
      return DD.long()
    }

    function CE(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return DD.ky(SE)
      }(DD)
    }

    function FE(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          Na: DD.str(),
          Ga: DD.long()
        }
      }(DD)
    }

    function jE(DD) {
      const ED = DD.index(3);
      return 0 === ED ? null : 1 === ED ? DD.str() : qD(DD)
    }

    function VE(DD) {
      return {
        oa: DD.str(),
        La: DD.str(),
        xa: DD.str()
      }
    }

    function eE(DD) {
      return {
        nm: DD.str(),
        sm: BD(DD),
        Im: BD(DD),
        um: fD(DD)
      }
    }

    function bE(DD) {
      return DD.ky(eE)
    }

    function WE(DD) {
      return {
        yE: DD.str(),
        x: DD.long(),
        y: DD.long(),
        z: DD.long()
      }
    }

    function wE(DD) {
      return DD.ky(WE)
    }

    function ME(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          RE: DD.float(),
          XE: DD.long(),
          oE: DD.long()
        }
      }(DD)
    }

    function AE(DD) {
      return {
        blockName: DD.str(),
        NE: DD.bool(),
        GE: DD.bool(),
        tE: DD.bool(),
        KE: DD.float(),
        QE: DD.float(),
        rE: DD.long(),
        qE: ME(DD)
      }
    }

    function PE(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return DD.ky(AE)
      }(DD)
    }

    function NE(DD) {
      return {
        ME: DD.str(),
        AE: PE(DD)
      }
    }

    function GE(DD) {
      return {
        blockName: DD.str(),
        frequency: DD.float()
      }
    }

    function tE(DD) {
      return DD.ky(GE)
    }

    function KE(DD) {
      return {
        iE: DD.str(),
        zE: DD.str(),
        frequency: DD.float(),
        fE: tE(DD)
      }
    }

    function HE(DD) {
      return DD.ky(KE)
    }

    function QE(DD) {
      return {
        blockName: DD.str(),
        radius: DD.long(),
        UE: DD.long(),
        jE: DD.long(),
        VE: DD.long(),
        pE: DD.float()
      }
    }

    function rE(DD) {
      return DD.ky(QE)
    }

    function qE(DD) {
      return {
        jE: DD.long(),
        VE: DD.long(),
        eE: DD.long(),
        bE: DD.bool(),
        WE: NE(DD),
        LE: HE(DD),
        hE: rE(DD)
      }
    }

    function BE(DD) {
      return DD.ky(qE)
    }

    function JE(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          name: DD.str(),
          dE: BD(DD)
        }
      }(DD)
    }

    function RE(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          terrain: JE(DD),
          Da: rE(DD)
        }
      }(DD)
    }

    function XE(DD) {
      return {
        x: DD.long(),
        z: DD.long()
      }
    }

    function oE(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return DD.ky(XE)
      }(DD)
    }

    function LE(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          layers: BE(DD),
          gE: RE(DD),
          Ea: oE(DD)
        }
      }(DD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);