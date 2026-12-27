export const id = 345;
export const ids = [345];
export const modules = {
  44481: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ,
      g: () => yZ,
      i: () => pZ
    });
    var aZ = QZ(44488),
      sZ = QZ(8383),
      GZ = QZ(44497);

    function pZ(ZZ) {
      return ZZ.payloadKind === sZ.Rc.Msgpack ? (0, aZ.d)(ZZ.payload) : void 0
    }

    function yZ(ZZ, fZ) {
      if (fZ.payloadKind === sZ.Rc.Bytes || fZ.payloadKind === sZ.Rc.MsgpackBin) return (0, GZ.b)(ZZ, fZ.payload)
    }

    function rZ(ZZ) {
      return null !== ZZ && "object" === typeof ZZ
    }
  },
  44501: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => IZ,
      g: () => CZ,
      k: () => KZ,
      n: () => gZ,
      o: () => qZ
    });
    var aZ = QZ(8383),
      sZ = QZ(42407);
    const GZ = new Map,
      pZ = new Set,
      yZ = new Set;
    let rZ = 0,
      NZ = 0;

    function gZ(ZZ, fZ) {
      let QZ = GZ.get(ZZ);
      return QZ || (QZ = new Set, GZ.set(ZZ, QZ)), QZ.add(fZ), () => {
        QZ.delete(fZ)
      }
    }

    function IZ() {
      return 0 !== rZ
    }

    function CZ(ZZ) {
      return pZ.add(ZZ), () => {
        pZ.delete(ZZ)
      }
    }

    function KZ(ZZ) {
      return yZ.add(ZZ), () => {
        yZ.delete(ZZ)
      }
    }
    const vZ = "A raw message listener threw";

    function uZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pZ;
      for (const aZ of fZ) try {
        aZ()
      } catch (QZ) {
        ZZ ? (0, sZ.p)(QZ, vZ) : console.error(vZ, QZ)
      }
    }
    const qZ = {
      fire: function(ZZ) {
        if ("connection" === ZZ.type) {
          const fZ = ZZ.phase === aZ.X.Activated && ZZ.conn !== rZ && ZZ.conn > NZ,
            QZ = (ZZ.phase === aZ.X.Left || ZZ.phase === aZ.X.Closed) && ZZ.conn === rZ;
          return void(fZ || QZ ? (rZ = fZ ? ZZ.conn : 0, uZ(!0)) : ZZ.phase === aZ.X.Resumed && 0 !== rZ && ZZ.conn > NZ && (rZ = ZZ.conn, uZ(!0, yZ)))
        }
        const fZ = GZ.get(ZZ.hg);
        if (fZ && ZZ.conn === rZ && 0 !== rZ)
          for (const aZ of fZ) try {
            aZ(ZZ)
          } catch (QZ) {
            (0, sZ.p)(QZ, vZ)
          }
      },
      close: function(ZZ) {
        NZ = Math.max(NZ, ZZ, rZ), 0 !== rZ && (rZ = 0, uZ(!1))
      }
    }
  },
  44488: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      h: () => gZ
    });
    const aZ = new TextDecoder;

    function sZ(ZZ) {
      const fZ = new GZ(ZZ),
        QZ = fZ.value();
      if (fZ.at !== ZZ.length) throw new Error(`msgpack: ${ZZ.length-fZ.at} bytes after the value`);
      return QZ
    }
    class GZ {
      constructor(ZZ) {
        this.bytes = ZZ, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength)
      }
      value() {
        const ZZ = this.u8();
        if (ZZ <= 127) return ZZ;
        if (ZZ >= 224) return ZZ - 256;
        if (ZZ >= 128 && ZZ <= 143) return this.map(15 & ZZ);
        if (ZZ >= 144 && ZZ <= 159) return this.array(15 & ZZ);
        if (ZZ >= 160 && ZZ <= 191) return this.str(31 & ZZ);
        switch (ZZ) {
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
            throw new Error(`msgpack: unknown byte 0x${ZZ.toString(16)} at ${this.at-1}`)
        }
      }
      take(ZZ) {
        const fZ = this.at;
        if (fZ + ZZ > this.bytes.length) throw new Error(`msgpack: ${ZZ} bytes past the end at ${fZ}`);
        return this.at = fZ + ZZ, fZ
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
      int64(ZZ) {
        const fZ = this.take(8);
        return ZZ ? this.view.getBigInt64(fZ, !1) : this.view.getBigUint64(fZ, !1)
      }
      str(ZZ) {
        const fZ = this.take(ZZ),
          QZ = this.bytes;
        if (ZZ < 16) {
          let sZ = "";
          for (let GZ = fZ; GZ < fZ + ZZ; GZ++) {
            const pZ = QZ[GZ];
            if (pZ >= 128) return aZ.decode(QZ.subarray(fZ, fZ + ZZ));
            sZ += String.fromCharCode(pZ)
          }
          return sZ
        }
        return aZ.decode(QZ.subarray(fZ, fZ + ZZ))
      }
      bin(ZZ) {
        const fZ = this.take(ZZ);
        return this.bytes.subarray(fZ, fZ + ZZ)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ZZ) {
        this.enter();
        const fZ = [];
        for (let QZ = 0; QZ < ZZ; QZ++) fZ.push(this.value());
        return this.depth--, fZ
      }
      map(ZZ) {
        this.enter();
        const fZ = {};
        for (let QZ = 0; QZ < ZZ; QZ++) {
          const ZZ = this.value(),
            QZ = this.value();
          fZ["__proto__" === ZZ ? "__proto_" : String(ZZ)] = QZ
        }
        return this.depth--, fZ
      }
      ext(ZZ) {
        const fZ = this.view.getInt8(this.take(1)),
          QZ = this.take(ZZ);
        if (0 !== fZ) {
          if (-1 === fZ) {
            if (1 === ZZ) return new Date(NaN);
            if (4 === ZZ) return new Date(1e3 * this.view.getUint32(QZ, !1));
            if (8 === ZZ) {
              const ZZ = this.view.getUint32(QZ, !1),
                fZ = ZZ >>> 2,
                aZ = 4294967296 * (3 & ZZ) + this.view.getUint32(QZ + 4, !1);
              return new Date(1e3 * aZ + fZ / 1e6)
            }
            if (12 === ZZ) {
              const ZZ = this.view.getUint32(QZ, !1),
                fZ = 4294967296 * this.view.getInt32(QZ + 4, !1) + this.view.getUint32(QZ + 8, !1);
              return new Date(1e3 * fZ + ZZ / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${fZ} of ${ZZ} bytes`)
        }
      }
    }
    const pZ = new TextEncoder,
      yZ = -(2n ** 63n),
      rZ = 2n ** 63n - 1n,
      NZ = 2n ** 64n - 1n;

    function gZ(ZZ) {
      const fZ = new IZ;
      return fZ.value(ZZ, 0), fZ.bytes()
    }
    class IZ {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ZZ, fZ) {
        if (fZ > 512) throw new Error("msgpack: nested too deep");
        switch (typeof ZZ) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(ZZ ? 195 : 194);
          case "number":
            return void this.number(ZZ);
          case "bigint":
            return void this.bigint(ZZ);
          case "string":
            return void this.string(ZZ);
          case "object":
            if (null === ZZ) this.u8(192);
            else if (ZZ instanceof Uint8Array) this.head(ZZ.length, 196, -1, 197, 198), this.room(ZZ.length), this.buf.set(ZZ, this.at), this.at += ZZ.length;
            else if (Array.isArray(ZZ)) {
              this.head(ZZ.length, 220, 144, 220, 221);
              for (const QZ of ZZ) this.value(QZ, fZ + 1)
            } else {
              var QZ, aZ;
              if (Object.getPrototypeOf(ZZ) !== Object.prototype && null !== Object.getPrototypeOf(ZZ)) throw new Error(`msgpack: can't encode a ${null!==(QZ=null===(aZ=ZZ.constructor)||void 0===aZ?void 0:aZ.name)&&void 0!==QZ?QZ:"object"}`);
              {
                const QZ = Object.keys(ZZ);
                this.head(QZ.length, 222, 128, 222, 223);
                for (const aZ of QZ) this.string(aZ), this.value(ZZ[aZ], fZ + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof ZZ)
        }
      }
      number(ZZ) {
        Number.isInteger(ZZ) && ZZ >= -2147483648 && ZZ <= 4294967295 ? ZZ >= 0 ? ZZ < 128 ? this.u8(ZZ) : ZZ < 256 ? (this.u8(204), this.u8(ZZ)) : ZZ < 65536 ? (this.u8(205), this.u16(ZZ)) : (this.u8(206), this.u32(ZZ)) : ZZ >= -32 ? this.u8(ZZ + 256) : ZZ >= -128 ? (this.u8(208), this.u8(ZZ + 256)) : ZZ >= -32768 ? (this.u8(209), this.u16(ZZ + 65536)) : (this.u8(210), this.u32(ZZ >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, ZZ, !1), this.at += 8)
      }
      bigint(ZZ) {
        const fZ = ZZ >= yZ && ZZ <= rZ;
        if (!fZ && (ZZ < 0n || ZZ > NZ)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(fZ ? 211 : 207), this.room(8), fZ ? this.view.setBigInt64(this.at, ZZ, !1) : this.view.setBigUint64(this.at, ZZ, !1), this.at += 8
      }
      string(ZZ) {
        const fZ = pZ.encode(ZZ);
        this.head(fZ.length, 217, 160, 218, 219), this.room(fZ.length), this.buf.set(fZ, this.at), this.at += fZ.length
      }
      head(ZZ, fZ, QZ, aZ, sZ) {
        QZ >= 0 && ZZ < (160 === QZ ? 32 : 16) ? this.u8(QZ | ZZ) : fZ !== aZ && ZZ < 256 ? (this.u8(fZ), this.u8(ZZ)) : ZZ < 65536 ? (this.u8(aZ), this.u16(ZZ)) : (this.u8(sZ), this.u32(ZZ))
      }
      room(ZZ) {
        if (this.at + ZZ <= this.buf.length) return;
        let fZ = 2 * this.buf.length;
        for (; fZ < this.at + ZZ;) fZ *= 2;
        const QZ = new Uint8Array(fZ);
        QZ.set(this.buf.subarray(0, this.at)), this.buf = QZ, this.view = new DataView(QZ.buffer)
      }
      u8(ZZ) {
        this.room(1), this.buf[this.at++] = ZZ
      }
      u16(ZZ) {
        this.room(2), this.view.setUint16(this.at, ZZ, !1), this.at += 2
      }
      u32(ZZ) {
        this.room(4), this.view.setUint32(this.at, ZZ, !1), this.at += 4
      }
    }
  },
  44497: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ
    });
    var aZ = QZ(44476);
    const sZ = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class GZ {
      constructor(ZZ) {
        this.buf = ZZ, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let ZZ = this.u8(),
          fZ = 127 & ZZ,
          QZ = 128;
        for (; 128 & ZZ;) {
          if (QZ > 2 ** 63) throw new RangeError("avro: varint too long");
          ZZ = this.u8(), fZ += (127 & ZZ) * QZ, QZ *= 128
        }
        return fZ % 2 === 1 ? -(fZ + 1) / 2 : fZ / 2
      }
      float() {
        const ZZ = this.take(4);
        return this.floats().getFloat32(ZZ, !0)
      }
      double() {
        const ZZ = this.take(8);
        return this.floats().getFloat64(ZZ, !0)
      }
      str() {
        const ZZ = this.size(),
          fZ = this.take(ZZ),
          QZ = fZ + ZZ;
        if (ZZ <= 32) {
          let ZZ = "";
          for (let aZ = fZ; aZ < QZ; aZ++) {
            const GZ = this.buf[aZ];
            if (GZ >= 128) return sZ.decode(this.buf.subarray(fZ, QZ));
            ZZ += String.fromCharCode(GZ)
          }
          return ZZ
        }
        return sZ.decode(this.buf.subarray(fZ, QZ))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(ZZ) {
        const fZ = this.take(ZZ);
        return this.buf.slice(fZ, fZ + ZZ)
      }
      index(ZZ) {
        const fZ = this.long();
        if (!(fZ >= 0 && fZ < ZZ)) throw new RangeError(`avro: index ${fZ} of ${ZZ}`);
        return fZ
      }
      aC(ZZ) {
        const fZ = [];
        for (let QZ = this.long(); 0 !== QZ; QZ = this.long()) {
          QZ = this.block(QZ);
          for (let aZ = 0; aZ < QZ; aZ++) fZ.push(ZZ(this))
        }
        return fZ
      }
      map(ZZ) {
        const fZ = {};
        for (let QZ = this.long(); 0 !== QZ; QZ = this.long()) {
          QZ = this.block(QZ);
          for (let aZ = 0; aZ < QZ; aZ++) {
            fZ[this.str()] = ZZ(this)
          }
        }
        return fZ
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(ZZ) {
        let fZ = ZZ;
        if (fZ < 0 && (fZ = -fZ, this.long()), fZ > this.buf.length - this.at) throw new RangeError(`avro: block of ${fZ} items in ${this.buf.length-this.at} bytes`);
        return fZ
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const ZZ = this.long();
        if (ZZ < 0) throw new RangeError(`avro: length ${ZZ}`);
        return ZZ
      }
      u8() {
        const ZZ = this.buf[this.at];
        if (void 0 === ZZ) throw new RangeError("avro: truncated");
        return this.at++, ZZ
      }
      take(ZZ) {
        const fZ = this.at;
        if (ZZ > this.buf.length - fZ) throw new RangeError("avro: truncated");
        return this.at = fZ + ZZ, fZ
      }
    }

    function pZ(ZZ, fZ) {
      const QZ = new GZ(fZ),
        sZ = (0, aZ.mb)(ZZ, QZ);
      return QZ.end(), sZ
    }
  },
  44476: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => LZ,
      D: () => sZ,
      F: () => yZ,
      J: () => KZ,
      L: () => WZ,
      P: () => AZ,
      S: () => cZ,
      T: () => gZ,
      X: () => IZ,
      Z: () => SZ,
      ab: () => vZ,
      b: () => JZ,
      c: () => qZ,
      d: () => zZ,
      eb: () => oZ,
      fb: () => uZ,
      g: () => hZ,
      i: () => bZ,
      jb: () => rZ,
      m: () => aZ,
      mb: () => eZ,
      n: () => GZ,
      r: () => nZ,
      t: () => CZ,
      w: () => NZ,
      z: () => pZ
    });
    const aZ = 2,
      sZ = 12,
      GZ = 27,
      pZ = 40,
      yZ = 52,
      rZ = 59,
      NZ = 63,
      gZ = 83,
      IZ = 84,
      CZ = 89,
      KZ = 91,
      vZ = 93,
      uZ = 94,
      qZ = 95,
      zZ = 97,
      hZ = 101,
      oZ = 102,
      nZ = 73,
      JZ = 16,
      cZ = 86,
      bZ = 60,
      AZ = 17,
      WZ = 56,
      SZ = 100,
      LZ = 81;

    function eZ(ZZ, fZ) {
      switch (ZZ) {
        case aZ:
          return function(ZZ) {
            return {
              mQ: lZ(ZZ),
              lQ: ZZ.float(),
              xQ: ZZ.long()
            }
          }(fZ);
        case sZ:
          return function(ZZ) {
            return {
              HG: tZ(ZZ),
              PG: tZ(ZZ)
            }
          }(fZ);
        case GZ:
          return function(ZZ) {
            return {
              yf: ZZ.bool(),
              rf: tZ(ZZ)
            }
          }(fZ);
        case pZ:
          return fZ.str();
        case yZ:
          return function(ZZ) {
            return {
              id: ZZ.long(),
              qQ: pf(ZZ)
            }
          }(fZ);
        case rZ:
          return function(ZZ) {
            return {
              Ia: tZ(ZZ),
              Ca: rf(ZZ)
            }
          }(fZ);
        case NZ:
          return fZ.str();
        case gZ:
        case IZ:
          return fZ.long();
        case CZ:
          return function(ZZ) {
            return {
              Qa: ZZ.long(),
              aa: ZZ.bool(),
              sa: ZZ.float()
            }
          }(fZ);
        case KZ:
          return fZ.long();
        case vZ:
          return function(ZZ) {
            return {
              qa: ZZ.bool(),
              za: If(ZZ)
            }
          }(fZ);
        case uZ:
          return function(ZZ) {
            return {
              id: ZZ.str(),
              position: gf(ZZ),
              vf: Cf(ZZ),
              style: VZ(ZZ),
              hf: ZZ.bool()
            }
          }(fZ);
        case qZ:
          return function(ZZ) {
            return {
              id: tZ(ZZ)
            }
          }(fZ);
        case zZ:
          return function(ZZ) {
            return {
              kf: ZZ.long(),
              Vf: ZZ.str(),
              Df: sf(ZZ),
              Yf: sf(ZZ),
              Of: tZ(ZZ),
              Ff: tZ(ZZ),
              Tf: tZ(ZZ),
              Rf: tZ(ZZ),
              mf: tZ(ZZ),
              lf: sf(ZZ),
              wf: sf(ZZ),
              jf: tZ(ZZ),
              Bf: tZ(ZZ),
              ZQ: tZ(ZZ)
            }
          }(fZ);
        case hZ:
          return fZ.str();
        case oZ:
          return fZ.long();
        case nZ:
          return function(ZZ) {
            return {
              pQ: ZZ.long(),
              yQ: ZZ.str(),
              rQ: ZZ.float()
            }
          }(fZ);
        case JZ:
          return function(ZZ) {
            return {
              Us: ZZ.bool(),
              ks: tZ(ZZ),
              Vs: ZZ.str(),
              Ds: vf(ZZ),
              Ys: vf(ZZ),
              Os: ZZ.bool(),
              Fs: ZZ.long(),
              Ts: uf(ZZ)
            }
          }(fZ);
        case cZ:
          return function(ZZ) {
            return {
              Ep: tZ(ZZ)
            }
          }(fZ);
        case bZ:
          return function(ZZ) {
            return {
              vZ: ZZ.str(),
              uZ: ZZ.str(),
              qZ: qf(ZZ),
              zZ: ZZ.str(),
              hZ: jZ(ZZ),
              oZ: ZZ.float()
            }
          }(fZ);
        case AZ:
          return function(ZZ) {
            return {
              vZ: ZZ.str(),
              uZ: ZZ.str(),
              qZ: qf(ZZ)
            }
          }(fZ);
        case WZ:
          return function(ZZ) {
            return ZZ.aC(zf)
          }(fZ);
        case SZ:
          return function(ZZ) {
            return {
              Ms: of(ZZ),
              Ps: OZ(ZZ)
            }
          }(fZ);
        case LZ:
          return function(ZZ) {
            return {
              Ea: ZZ.bool(),
              ta: tZ(ZZ),
              ia: Jf(ZZ),
              Pa: kf(ZZ),
              es: ZZ.bool()
            }
          }(fZ);
        default:
          throw new Error(`no reader for to-client message ${ZZ}`)
      }
    }

    function MZ(ZZ) {
      return {
        entityName: ZZ.str()
      }
    }

    function XZ(ZZ) {
      const fZ = ZZ.index(4);
      return 0 === fZ ? ZZ.str() : 1 === fZ ? ZZ.long() : 2 === fZ ? ZZ.bool() : MZ(ZZ)
    }

    function dZ(ZZ) {
      return 0 === ZZ.index(2) ? null : function(ZZ) {
        return ZZ.map(XZ)
      }(ZZ)
    }

    function EZ(ZZ) {
      return {
        translationKey: ZZ.str(),
        params: dZ(ZZ)
      }
    }

    function tZ(ZZ) {
      return 0 === ZZ.index(2) ? null : ZZ.str()
    }

    function iZ(ZZ) {
      return 0 === ZZ.index(2) ? null : function(ZZ) {
        return {
          color: tZ(ZZ),
          colour: tZ(ZZ),
          fontSize: tZ(ZZ)
        }
      }(ZZ)
    }

    function HZ(ZZ) {
      return {
        icon: ZZ.str(),
        style: iZ(ZZ)
      }
    }

    function PZ(ZZ) {
      const fZ = ZZ.index(3);
      return 0 === fZ ? {
        string: ZZ.str()
      } : 1 === fZ ? {
        styledEntityName: MZ(ZZ)
      } : {
        styledTranslatedText: EZ(ZZ)
      }
    }

    function UZ(ZZ) {
      const fZ = ZZ.index(3);
      return 0 === fZ ? null : 1 === fZ ? ZZ.str() : ZZ.long()
    }

    function kZ(ZZ) {
      return 0 === ZZ.index(2) ? null : ZZ.float()
    }

    function VZ(ZZ) {
      return 0 === ZZ.index(2) ? null : function(ZZ) {
        return {
          color: tZ(ZZ),
          colour: tZ(ZZ),
          fontWeight: UZ(ZZ),
          fontStyle: tZ(ZZ),
          fontSize: tZ(ZZ),
          opacity: kZ(ZZ)
        }
      }(ZZ)
    }

    function DZ(ZZ) {
      return {
        str: PZ(ZZ),
        style: VZ(ZZ),
        clickableUrl: tZ(ZZ)
      }
    }

    function YZ(ZZ) {
      return ZZ.str()
    }

    function OZ(ZZ) {
      return ZZ.aC(YZ)
    }

    function FZ(ZZ) {
      return 0 === ZZ.index(2) ? null : OZ(ZZ)
    }

    function TZ(ZZ) {
      return {
        type: ZZ.str(),
        progress: ZZ.float(),
        width: tZ(ZZ),
        height: tZ(ZZ),
        colours: FZ(ZZ),
        backgroundColour: tZ(ZZ)
      }
    }

    function RZ(ZZ) {
      return {
        type: ZZ.str(),
        action: ZZ.str(),
        style: VZ(ZZ)
      }
    }

    function mZ(ZZ) {
      const fZ = ZZ.index(7);
      return 0 === fZ ? {
        string: ZZ.str()
      } : 1 === fZ ? {
        entityName: MZ(ZZ)
      } : 2 === fZ ? {
        translatedText: EZ(ZZ)
      } : 3 === fZ ? {
        styledIcon: HZ(ZZ)
      } : 4 === fZ ? {
        uf: DZ(ZZ)
      } : 5 === fZ ? {
        styledProgressBar: TZ(ZZ)
      } : {
        styledKeyBinding: RZ(ZZ)
      }
    }

    function lZ(ZZ) {
      return ZZ.aC(mZ)
    }
    const xZ = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function wZ(ZZ) {
      return xZ[ZZ.index(5)]
    }

    function jZ(ZZ) {
      return 0 === ZZ.index(2) ? null : ZZ.double()
    }

    function BZ(ZZ) {
      return 0 === ZZ.index(2) ? null : function(ZZ) {
        return {
          nQ: jZ(ZZ),
          JQ: ZZ.double(),
          cQ: ZZ.double(),
          bQ: ZZ.bool(),
          description: lZ(ZZ),
          AQ: ZZ.str(),
          scale: jZ(ZZ),
          rotation: jZ(ZZ)
        }
      }(ZZ)
    }

    function Zf(ZZ) {
      return 0 === ZZ.index(2) ? null : ZZ.bool()
    }

    function ff(ZZ) {
      return 0 === ZZ.index(2) ? null : function(ZZ) {
        return {
          SQ: ZZ.double(),
          icon: ZZ.str(),
          label: lZ(ZZ),
          LQ: ZZ.bool(),
          scale: jZ(ZZ),
          rotation: jZ(ZZ),
          eQ: Zf(ZZ)
        }
      }(ZZ)
    }

    function Qf(ZZ) {
      return 0 === ZZ.index(2) ? null : function(ZZ) {
        return {
          nQ: jZ(ZZ),
          dQ: ZZ.double(),
          EQ: ZZ.double(),
          tQ: ZZ.double(),
          gravity: ZZ.double(),
          iQ: ZZ.double(),
          UQ: ZZ.double(),
          kQ: ZZ.double(),
          bQ: ZZ.bool(),
          description: lZ(ZZ),
          icon: tZ(ZZ)
        }
      }(ZZ)
    }

    function af(ZZ) {
      return 0 === ZZ.index(2) ? null : function(ZZ) {
        return {
          speed: ZZ.double(),
          DQ: ZZ.double(),
          label: lZ(ZZ),
          icon: tZ(ZZ),
          scale: jZ(ZZ),
          rotation: jZ(ZZ)
        }
      }(ZZ)
    }

    function sf(ZZ) {
      return 0 === ZZ.index(2) ? null : ZZ.long()
    }

    function Gf(ZZ) {
      return 0 === ZZ.index(2) ? null : function(ZZ) {
        return {
          OQ: ZZ.long(),
          FQ: ZZ.double(),
          TQ: ZZ.double(),
          RQ: sf(ZZ),
          label: lZ(ZZ),
          icon: tZ(ZZ)
        }
      }(ZZ)
    }

    function pf(ZZ) {
      return {
        type: wZ(ZZ),
        progressBar: BZ(ZZ),
        timedClick: ff(ZZ),
        gravityBar: Qf(ZZ),
        precisionBar: af(ZZ),
        rhythmClick: Gf(ZZ)
      }
    }
    const yf = ["playerGone", "rateLimited"];

    function rf(ZZ) {
      return 0 === ZZ.index(2) ? null : function(ZZ) {
        return yf[ZZ.index(2)]
      }(ZZ)
    }

    function Nf(ZZ) {
      return ZZ.float()
    }

    function gf(ZZ) {
      return ZZ.aC(Nf)
    }

    function If(ZZ) {
      return 0 === ZZ.index(2) ? null : gf(ZZ)
    }

    function Cf(ZZ) {
      return 0 === ZZ.index(2) ? null : lZ(ZZ)
    }

    function Kf(ZZ) {
      return ZZ.long()
    }

    function vf(ZZ) {
      return 0 === ZZ.index(2) ? null : function(ZZ) {
        return ZZ.aC(Kf)
      }(ZZ)
    }

    function uf(ZZ) {
      return 0 === ZZ.index(2) ? null : function(ZZ) {
        return {
          yZ: ZZ.str(),
          KZ: ZZ.long()
        }
      }(ZZ)
    }

    function qf(ZZ) {
      const fZ = ZZ.index(3);
      return 0 === fZ ? null : 1 === fZ ? ZZ.str() : EZ(ZZ)
    }

    function zf(ZZ) {
      return {
        nZ: ZZ.str(),
        JZ: ZZ.str(),
        cZ: ZZ.str()
      }
    }

    function hf(ZZ) {
      return {
        Xs: ZZ.str(),
        ds: tZ(ZZ),
        Es: tZ(ZZ),
        Hs: OZ(ZZ)
      }
    }

    function of(ZZ) {
      return ZZ.aC(hf)
    }

    function nf(ZZ) {
      return {
        Ha: ZZ.str(),
        x: ZZ.long(),
        y: ZZ.long(),
        z: ZZ.long()
      }
    }

    function Jf(ZZ) {
      return ZZ.aC(nf)
    }

    function bf(ZZ) {
      return 0 === ZZ.index(2) ? null : function(ZZ) {
        return {
          ps: ZZ.float(),
          ys: ZZ.long(),
          rs: ZZ.long()
        }
      }(ZZ)
    }

    function Af(ZZ) {
      return {
        blockName: ZZ.str(),
        xa: ZZ.bool(),
        wa: ZZ.bool(),
        ja: ZZ.bool(),
        Ba: ZZ.float(),
        Zs: ZZ.float(),
        Qs: ZZ.long(),
        ss: bf(ZZ)
      }
    }

    function Wf(ZZ) {
      return 0 === ZZ.index(2) ? null : function(ZZ) {
        return ZZ.aC(Af)
      }(ZZ)
    }

    function Sf(ZZ) {
      return {
        Ra: ZZ.str(),
        ma: Wf(ZZ)
      }
    }

    function Lf(ZZ) {
      return {
        blockName: ZZ.str(),
        frequency: ZZ.float()
      }
    }

    function ef(ZZ) {
      return ZZ.aC(Lf)
    }

    function Mf(ZZ) {
      return {
        Is: ZZ.str(),
        Cs: ZZ.str(),
        frequency: ZZ.float(),
        Ks: ef(ZZ)
      }
    }

    function Xf(ZZ) {
      return ZZ.aC(Mf)
    }

    function df(ZZ) {
      return {
        blockName: ZZ.str(),
        radius: ZZ.long(),
        hs: ZZ.long(),
        Va: ZZ.long(),
        Da: ZZ.long(),
        os: ZZ.float()
      }
    }

    function Ef(ZZ) {
      return ZZ.aC(df)
    }

    function tf(ZZ) {
      return {
        Va: ZZ.long(),
        Da: ZZ.long(),
        Ya: ZZ.long(),
        Oa: ZZ.bool(),
        Fa: Sf(ZZ),
        Ns: Xf(ZZ),
        qs: Ef(ZZ)
      }
    }

    function Hf(ZZ) {
      return ZZ.aC(tf)
    }

    function Pf(ZZ) {
      return 0 === ZZ.index(2) ? null : function(ZZ) {
        return {
          name: ZZ.str(),
          Ss: tZ(ZZ)
        }
      }(ZZ)
    }

    function Uf(ZZ) {
      return 0 === ZZ.index(2) ? null : function(ZZ) {
        return {
          terrain: Pf(ZZ),
          Ls: Ef(ZZ)
        }
      }(ZZ)
    }

    function kf(ZZ) {
      return 0 === ZZ.index(2) ? null : function(ZZ) {
        return {
          layers: Hf(ZZ),
          cs: Uf(ZZ)
        }
      }(ZZ)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);