export const id = 348;
export const ids = [348];
export const modules = {
  44414: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Zh,
      c: () => vh,
      f: () => Oh
    });
    var xh = Bh(44417),
      Vh = Bh(8389),
      kh = Bh(44424);

    function Oh(hh) {
      return hh.payloadKind === Vh.Bc.Msgpack ? (0, xh.e)(hh.payload) : void 0
    }

    function vh(hh, bh) {
      if (bh.payloadKind === Vh.Bc.Bytes || bh.payloadKind === Vh.Bc.MsgpackBin) return (0, kh.e)(hh, bh.payload)
    }

    function Zh(hh) {
      return null !== hh && "object" === typeof hh
    }
  },
  44431: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => oh,
      d: () => Wh,
      e: () => Th,
      f: () => nh,
      j: () => fh
    });
    var xh = Bh(8389),
      Vh = Bh(42340);
    const kh = new Map,
      Oh = new Set,
      vh = new Set;
    let Zh = 0,
      Rh = 0;

    function nh(hh, bh) {
      let Bh = kh.get(hh);
      return Bh || (Bh = new Set, kh.set(hh, Bh)), Bh.add(bh), () => {
        Bh.delete(bh)
      }
    }

    function oh() {
      return 0 !== Zh
    }

    function Wh(hh) {
      return Oh.add(hh), () => {
        Oh.delete(hh)
      }
    }

    function Th(hh) {
      return vh.add(hh), () => {
        vh.delete(hh)
      }
    }
    const Hh = "A raw message listener threw";

    function th(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Oh;
      for (const xh of bh) try {
        xh()
      } catch (Bh) {
        hh ? (0, Vh.m)(Bh, Hh) : console.error(Hh, Bh)
      }
    }
    const fh = {
      fire: function(hh) {
        if ("connection" === hh.type) {
          const bh = hh.phase === xh.T.Activated && hh.conn !== Zh && hh.conn > Rh,
            Bh = (hh.phase === xh.T.Left || hh.phase === xh.T.Closed) && hh.conn === Zh;
          return void(bh || Bh ? (Zh = bh ? hh.conn : 0, th(!0)) : hh.phase === xh.T.Resumed && 0 !== Zh && hh.conn > Rh && (Zh = hh.conn, th(!0, vh)))
        }
        const bh = kh.get(hh.kv);
        if (bh && hh.conn === Zh && 0 !== Zh)
          for (const xh of bh) try {
            xh(hh)
          } catch (Bh) {
            (0, Vh.m)(Bh, Hh)
          }
      },
      close: function(hh) {
        Rh = Math.max(Rh, hh, Zh), 0 !== Zh && (Zh = 0, th(!1))
      }
    }
  },
  44417: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh,
      i: () => nh
    });
    const xh = new TextDecoder;

    function Vh(hh) {
      const bh = new kh(hh),
        Bh = bh.value();
      if (bh.at !== hh.length) throw new Error(`msgpack: ${hh.length-bh.at} bytes after the value`);
      return Bh
    }
    class kh {
      constructor(hh) {
        this.bytes = hh, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(hh.buffer, hh.byteOffset, hh.byteLength)
      }
      value() {
        const hh = this.u8();
        if (hh <= 127) return hh;
        if (hh >= 224) return hh - 256;
        if (hh >= 128 && hh <= 143) return this.map(15 & hh);
        if (hh >= 144 && hh <= 159) return this.array(15 & hh);
        if (hh >= 160 && hh <= 191) return this.str(31 & hh);
        switch (hh) {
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
            throw new Error(`msgpack: unknown byte 0x${hh.toString(16)} at ${this.at-1}`)
        }
      }
      take(hh) {
        const bh = this.at;
        if (bh + hh > this.bytes.length) throw new Error(`msgpack: ${hh} bytes past the end at ${bh}`);
        return this.at = bh + hh, bh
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
      int64(hh) {
        const bh = this.take(8);
        return hh ? this.view.getBigInt64(bh, !1) : this.view.getBigUint64(bh, !1)
      }
      str(hh) {
        const bh = this.take(hh),
          Bh = this.bytes;
        if (hh < 16) {
          let Vh = "";
          for (let kh = bh; kh < bh + hh; kh++) {
            const Oh = Bh[kh];
            if (Oh >= 128) return xh.decode(Bh.subarray(bh, bh + hh));
            Vh += String.fromCharCode(Oh)
          }
          return Vh
        }
        return xh.decode(Bh.subarray(bh, bh + hh))
      }
      bin(hh) {
        const bh = this.take(hh);
        return this.bytes.subarray(bh, bh + hh)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(hh) {
        this.enter();
        const bh = [];
        for (let Bh = 0; Bh < hh; Bh++) bh.push(this.value());
        return this.depth--, bh
      }
      map(hh) {
        this.enter();
        const bh = {};
        for (let Bh = 0; Bh < hh; Bh++) {
          const hh = this.value(),
            Bh = this.value();
          bh["__proto__" === hh ? "__proto_" : String(hh)] = Bh
        }
        return this.depth--, bh
      }
      ext(hh) {
        const bh = this.view.getInt8(this.take(1)),
          Bh = this.take(hh);
        if (0 !== bh) {
          if (-1 === bh) {
            if (1 === hh) return new Date(NaN);
            if (4 === hh) return new Date(1e3 * this.view.getUint32(Bh, !1));
            if (8 === hh) {
              const hh = this.view.getUint32(Bh, !1),
                bh = hh >>> 2,
                xh = 4294967296 * (3 & hh) + this.view.getUint32(Bh + 4, !1);
              return new Date(1e3 * xh + bh / 1e6)
            }
            if (12 === hh) {
              const hh = this.view.getUint32(Bh, !1),
                bh = 4294967296 * this.view.getInt32(Bh + 4, !1) + this.view.getUint32(Bh + 8, !1);
              return new Date(1e3 * bh + hh / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${bh} of ${hh} bytes`)
        }
      }
    }
    const Oh = new TextEncoder,
      vh = -(2n ** 63n),
      Zh = 2n ** 63n - 1n,
      Rh = 2n ** 64n - 1n;

    function nh(hh) {
      const bh = new oh;
      return bh.value(hh, 0), bh.bytes()
    }
    class oh {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(hh, bh) {
        if (bh > 512) throw new Error("msgpack: nested too deep");
        switch (typeof hh) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(hh ? 195 : 194);
          case "number":
            return void this.number(hh);
          case "bigint":
            return void this.bigint(hh);
          case "string":
            return void this.string(hh);
          case "object":
            if (null === hh) this.u8(192);
            else if (hh instanceof Uint8Array) this.head(hh.length, 196, -1, 197, 198), this.room(hh.length), this.buf.set(hh, this.at), this.at += hh.length;
            else if (Array.isArray(hh)) {
              this.head(hh.length, 220, 144, 220, 221);
              for (const Bh of hh) this.value(Bh, bh + 1)
            } else {
              var Bh, xh;
              if (Object.getPrototypeOf(hh) !== Object.prototype && null !== Object.getPrototypeOf(hh)) throw new Error(`msgpack: can't encode a ${null!==(Bh=null===(xh=hh.constructor)||void 0===xh?void 0:xh.name)&&void 0!==Bh?Bh:"object"}`);
              {
                const Bh = Object.keys(hh);
                this.head(Bh.length, 222, 128, 222, 223);
                for (const xh of Bh) this.string(xh), this.value(hh[xh], bh + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof hh)
        }
      }
      number(hh) {
        Number.isInteger(hh) && hh >= -2147483648 && hh <= 4294967295 ? hh >= 0 ? hh < 128 ? this.u8(hh) : hh < 256 ? (this.u8(204), this.u8(hh)) : hh < 65536 ? (this.u8(205), this.u16(hh)) : (this.u8(206), this.u32(hh)) : hh >= -32 ? this.u8(hh + 256) : hh >= -128 ? (this.u8(208), this.u8(hh + 256)) : hh >= -32768 ? (this.u8(209), this.u16(hh + 65536)) : (this.u8(210), this.u32(hh >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, hh, !1), this.at += 8)
      }
      bigint(hh) {
        const bh = hh >= vh && hh <= Zh;
        if (!bh && (hh < 0n || hh > Rh)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(bh ? 211 : 207), this.room(8), bh ? this.view.setBigInt64(this.at, hh, !1) : this.view.setBigUint64(this.at, hh, !1), this.at += 8
      }
      string(hh) {
        const bh = Oh.encode(hh);
        this.head(bh.length, 217, 160, 218, 219), this.room(bh.length), this.buf.set(bh, this.at), this.at += bh.length
      }
      head(hh, bh, Bh, xh, Vh) {
        Bh >= 0 && hh < (160 === Bh ? 32 : 16) ? this.u8(Bh | hh) : bh !== xh && hh < 256 ? (this.u8(bh), this.u8(hh)) : hh < 65536 ? (this.u8(xh), this.u16(hh)) : (this.u8(Vh), this.u32(hh))
      }
      room(hh) {
        if (this.at + hh <= this.buf.length) return;
        let bh = 2 * this.buf.length;
        for (; bh < this.at + hh;) bh *= 2;
        const Bh = new Uint8Array(bh);
        Bh.set(this.buf.subarray(0, this.at)), this.buf = Bh, this.view = new DataView(Bh.buffer)
      }
      u8(hh) {
        this.room(1), this.buf[this.at++] = hh
      }
      u16(hh) {
        this.room(2), this.view.setUint16(this.at, hh, !1), this.at += 2
      }
      u32(hh) {
        this.room(4), this.view.setUint32(this.at, hh, !1), this.at += 4
      }
    }
  },
  44424: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh
    });
    var xh = Bh(44411);
    const Vh = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class kh {
      constructor(hh) {
        this.buf = hh, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let hh = this.u8(),
          bh = 127 & hh,
          Bh = 128;
        for (; 128 & hh;) {
          if (Bh > 2 ** 63) throw new RangeError("avro: varint too long");
          hh = this.u8(), bh += (127 & hh) * Bh, Bh *= 128
        }
        return bh % 2 === 1 ? -(bh + 1) / 2 : bh / 2
      }
      float() {
        const hh = this.take(4);
        return this.floats().getFloat32(hh, !0)
      }
      double() {
        const hh = this.take(8);
        return this.floats().getFloat64(hh, !0)
      }
      str() {
        const hh = this.size(),
          bh = this.take(hh),
          Bh = bh + hh;
        if (hh <= 32) {
          let hh = "";
          for (let xh = bh; xh < Bh; xh++) {
            const kh = this.buf[xh];
            if (kh >= 128) return Vh.decode(this.buf.subarray(bh, Bh));
            hh += String.fromCharCode(kh)
          }
          return hh
        }
        return Vh.decode(this.buf.subarray(bh, Bh))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(hh) {
        const bh = this.take(hh);
        return this.buf.slice(bh, bh + hh)
      }
      index(hh) {
        const bh = this.long();
        if (!(bh >= 0 && bh < hh)) throw new RangeError(`avro: index ${bh} of ${hh}`);
        return bh
      }
      oW(hh) {
        const bh = [];
        for (let Bh = this.long(); 0 !== Bh; Bh = this.long()) {
          Bh = this.block(Bh);
          for (let xh = 0; xh < Bh; xh++) bh.push(hh(this))
        }
        return bh
      }
      map(hh) {
        const bh = {};
        for (let Bh = this.long(); 0 !== Bh; Bh = this.long()) {
          Bh = this.block(Bh);
          for (let xh = 0; xh < Bh; xh++) {
            bh[this.str()] = hh(this)
          }
        }
        return bh
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(hh) {
        let bh = hh;
        if (bh < 0 && (bh = -bh, this.long()), bh > this.buf.length - this.at) throw new RangeError(`avro: block of ${bh} items in ${this.buf.length-this.at} bytes`);
        return bh
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const hh = this.long();
        if (hh < 0) throw new RangeError(`avro: length ${hh}`);
        return hh
      }
      u8() {
        const hh = this.buf[this.at];
        if (void 0 === hh) throw new RangeError("avro: truncated");
        return this.at++, hh
      }
      take(hh) {
        const bh = this.at;
        if (hh > this.buf.length - bh) throw new RangeError("avro: truncated");
        return this.at = bh + hh, bh
      }
    }

    function Oh(hh, bh) {
      const Bh = new kh(bh),
        Vh = (0, xh.mb)(hh, Bh);
      return Bh.end(), Vh
    }
  },
  44411: (hh, bh, Bh) => {
    Bh.d(bh, {
      D: () => Vh,
      H: () => vh,
      L: () => Th,
      N: () => Qh,
      P: () => Yh,
      T: () => Ch,
      X: () => nh,
      Z: () => oh,
      bb: () => Lh,
      db: () => Hh,
      e: () => lh,
      eb: () => mh,
      f: () => fh,
      fb: () => th,
      i: () => Xh,
      ib: () => Zh,
      j: () => Kh,
      k: () => ih,
      l: () => xh,
      mb: () => dh,
      o: () => kh,
      s: () => wh,
      w: () => Wh,
      x: () => Rh,
      y: () => Oh,
      z: () => ph
    });
    const xh = 2,
      Vh = 12,
      kh = 27,
      Oh = 40,
      vh = 52,
      Zh = 59,
      Rh = 63,
      nh = 83,
      oh = 84,
      Wh = 89,
      Th = 91,
      Hh = 93,
      th = 94,
      fh = 95,
      Xh = 97,
      Kh = 101,
      mh = 102,
      wh = 73,
      lh = 16,
      Ch = 86,
      ih = 60,
      Yh = 17,
      Qh = 56,
      Lh = 100,
      ph = 81;

    function dh(hh, bh) {
      switch (hh) {
        case xh:
          return function(hh) {
            return {
              hx: Uh(hh),
              Vx: hh.float(),
              kx: hh.long()
            }
          }(bh);
        case Vh:
          return function(hh) {
            return {
              XV: Nh(hh),
              KV: Nh(hh)
            }
          }(bh);
        case kh:
          return function(hh) {
            return {
              nh: hh.bool(),
              Wh: Nh(hh)
            }
          }(bh);
        case Oh:
          return bh.str();
        case vh:
          return function(hh) {
            return {
              id: hh.long(),
              QV: Ob(hh)
            }
          }(bh);
        case Zh:
          return function(hh) {
            return {
              kV: Nh(hh),
              OV: Zb(hh)
            }
          }(bh);
        case Rh:
          return bh.str();
        case nh:
        case oh:
          return bh.long();
        case Wh:
          return function(hh) {
            return {
              JO: hh.long(),
              SO: hh.bool(),
              aO: hh.float()
            }
          }(bh);
        case Th:
          return bh.long();
        case Hh:
          return function(hh) {
            return {
              ck: hh.bool(),
              Dk: ob(hh)
            }
          }(bh);
        case th:
          return function(hh) {
            return {
              id: hh.str(),
              position: nb(hh),
              CV: Wb(hh),
              style: ch(hh),
              YV: hh.bool()
            }
          }(bh);
        case fh:
          return function(hh) {
            return {
              id: Nh(hh)
            }
          }(bh);
        case Xh:
          return function(hh) {
            return {
              Zx: hh.long(),
              Rx: hh.str(),
              nx: Vb(hh),
              ox: Vb(hh),
              Wx: Nh(hh),
              Tx: Nh(hh),
              Hx: Nh(hh),
              Xx: Nh(hh),
              Kx: Nh(hh),
              mx: Vb(hh),
              wx: Vb(hh),
              lx: Nh(hh),
              Cx: Nh(hh),
              ix: Nh(hh)
            }
          }(bh);
        case Kh:
          return bh.str();
        case mh:
          return bh.long();
        case wh:
          return function(hh) {
            return {
              kO: hh.long(),
              OO: hh.str(),
              vO: hh.float()
            }
          }(bh);
        case lh:
          return function(hh) {
            return {
              jk: hh.bool(),
              ek: Nh(hh),
              Gk: hh.str(),
              yk: Hb(hh),
              Pk: Hb(hh),
              rk: hh.bool(),
              Uk: hh.long(),
              Ak: tb(hh)
            }
          }(bh);
        case Ch:
          return function(hh) {
            return {
              Rh: Nh(hh)
            }
          }(bh);
        case ih:
          return function(hh) {
            return {
              WB: hh.str(),
              TB: hh.str(),
              HB: fb(hh),
              tB: hh.str(),
              fB: Eh(hh),
              XB: hh.float()
            }
          }(bh);
        case Yh:
          return function(hh) {
            return {
              WB: hh.str(),
              TB: hh.str(),
              HB: fb(hh)
            }
          }(bh);
        case Qh:
          return function(hh) {
            return hh.oW(Xb)
          }(bh);
        case Lh:
          return function(hh) {
            return {
              WO: mb(hh),
              KO: eh(hh)
            }
          }(bh);
        case ph:
          return function(hh) {
            return {
              Zb: hh.bool(),
              Rb: Nh(hh),
              nb: lb(hh),
              Wb: zb(hh),
              bB: hh.bool()
            }
          }(bh);
        default:
          throw new Error(`no reader for to-client message ${hh}`)
      }
    }

    function Ih(hh) {
      return {
        entityName: hh.str()
      }
    }

    function Jh(hh) {
      const bh = hh.index(4);
      return 0 === bh ? hh.str() : 1 === bh ? hh.long() : 2 === bh ? hh.bool() : Ih(hh)
    }

    function Sh(hh) {
      return 0 === hh.index(2) ? null : function(hh) {
        return hh.map(Jh)
      }(hh)
    }

    function ah(hh) {
      return {
        translationKey: hh.str(),
        params: Sh(hh)
      }
    }

    function Nh(hh) {
      return 0 === hh.index(2) ? null : hh.str()
    }

    function gh(hh) {
      return 0 === hh.index(2) ? null : function(hh) {
        return {
          color: Nh(hh),
          colour: Nh(hh),
          fontSize: Nh(hh)
        }
      }(hh)
    }

    function Fh(hh) {
      return {
        icon: hh.str(),
        style: gh(hh)
      }
    }

    function sh(hh) {
      const bh = hh.index(3);
      return 0 === bh ? {
        string: hh.str()
      } : 1 === bh ? {
        styledEntityName: Ih(hh)
      } : {
        styledTranslatedText: ah(hh)
      }
    }

    function qh(hh) {
      const bh = hh.index(3);
      return 0 === bh ? null : 1 === bh ? hh.str() : hh.long()
    }

    function zh(hh) {
      return 0 === hh.index(2) ? null : hh.float()
    }

    function ch(hh) {
      return 0 === hh.index(2) ? null : function(hh) {
        return {
          color: Nh(hh),
          colour: Nh(hh),
          fontWeight: qh(hh),
          fontStyle: Nh(hh),
          fontSize: Nh(hh),
          opacity: zh(hh)
        }
      }(hh)
    }

    function Dh(hh) {
      return {
        str: sh(hh),
        style: ch(hh),
        clickableUrl: Nh(hh)
      }
    }

    function jh(hh) {
      return hh.str()
    }

    function eh(hh) {
      return hh.oW(jh)
    }

    function Gh(hh) {
      return 0 === hh.index(2) ? null : eh(hh)
    }

    function yh(hh) {
      return {
        type: hh.str(),
        progress: hh.float(),
        width: Nh(hh),
        height: Nh(hh),
        colours: Gh(hh),
        backgroundColour: Nh(hh)
      }
    }

    function Ph(hh) {
      return {
        type: hh.str(),
        action: hh.str(),
        style: ch(hh)
      }
    }

    function rh(hh) {
      const bh = hh.index(7);
      return 0 === bh ? {
        string: hh.str()
      } : 1 === bh ? {
        entityName: Ih(hh)
      } : 2 === bh ? {
        translatedText: ah(hh)
      } : 3 === bh ? {
        styledIcon: Fh(hh)
      } : 4 === bh ? {
        bx: Dh(hh)
      } : 5 === bh ? {
        styledProgressBar: yh(hh)
      } : {
        styledKeyBinding: Ph(hh)
      }
    }

    function Uh(hh) {
      return hh.oW(rh)
    }
    const Ah = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function Mh(hh) {
      return Ah[hh.index(5)]
    }

    function Eh(hh) {
      return 0 === hh.index(2) ? null : hh.double()
    }

    function uh(hh) {
      return 0 === hh.index(2) ? null : function(hh) {
        return {
          IV: Eh(hh),
          JV: hh.double(),
          SV: hh.double(),
          aV: hh.bool(),
          description: Uh(hh),
          NV: hh.str(),
          scale: Eh(hh),
          rotation: Eh(hh)
        }
      }(hh)
    }

    function hb(hh) {
      return 0 === hh.index(2) ? null : hh.bool()
    }

    function bb(hh) {
      return 0 === hh.index(2) ? null : function(hh) {
        return {
          FV: hh.double(),
          icon: hh.str(),
          label: Uh(hh),
          sV: hh.bool(),
          scale: Eh(hh),
          rotation: Eh(hh),
          qV: hb(hh)
        }
      }(hh)
    }

    function Bb(hh) {
      return 0 === hh.index(2) ? null : function(hh) {
        return {
          IV: Eh(hh),
          cV: hh.double(),
          DV: hh.double(),
          jV: hh.double(),
          gravity: hh.double(),
          eV: hh.double(),
          GV: hh.double(),
          yV: hh.double(),
          aV: hh.bool(),
          description: Uh(hh),
          icon: Nh(hh)
        }
      }(hh)
    }

    function xb(hh) {
      return 0 === hh.index(2) ? null : function(hh) {
        return {
          speed: hh.double(),
          rV: hh.double(),
          label: Uh(hh),
          icon: Nh(hh),
          scale: Eh(hh),
          rotation: Eh(hh)
        }
      }(hh)
    }

    function Vb(hh) {
      return 0 === hh.index(2) ? null : hh.long()
    }

    function kb(hh) {
      return 0 === hh.index(2) ? null : function(hh) {
        return {
          MV: hh.long(),
          EV: hh.double(),
          uV: hh.double(),
          hk: Vb(hh),
          label: Uh(hh),
          icon: Nh(hh)
        }
      }(hh)
    }

    function Ob(hh) {
      return {
        type: Mh(hh),
        progressBar: uh(hh),
        timedClick: bb(hh),
        gravityBar: Bb(hh),
        precisionBar: xb(hh),
        rhythmClick: kb(hh)
      }
    }
    const vb = ["playerGone", "rateLimited"];

    function Zb(hh) {
      return 0 === hh.index(2) ? null : function(hh) {
        return vb[hh.index(2)]
      }(hh)
    }

    function Rb(hh) {
      return hh.float()
    }

    function nb(hh) {
      return hh.oW(Rb)
    }

    function ob(hh) {
      return 0 === hh.index(2) ? null : nb(hh)
    }

    function Wb(hh) {
      return 0 === hh.index(2) ? null : Uh(hh)
    }

    function Tb(hh) {
      return hh.long()
    }

    function Hb(hh) {
      return 0 === hh.index(2) ? null : function(hh) {
        return hh.oW(Tb)
      }(hh)
    }

    function tb(hh) {
      return 0 === hh.index(2) ? null : function(hh) {
        return {
          xB: hh.str(),
          RB: hh.long()
        }
      }(hh)
    }

    function fb(hh) {
      const bh = hh.index(3);
      return 0 === bh ? null : 1 === bh ? hh.str() : ah(hh)
    }

    function Xb(hh) {
      return {
        ZV: hh.str(),
        RV: hh.str(),
        nV: hh.str()
      }
    }

    function Kb(hh) {
      return {
        HO: hh.str(),
        tO: Nh(hh),
        fO: Nh(hh),
        XO: eh(hh)
      }
    }

    function mb(hh) {
      return hh.oW(Kb)
    }

    function wb(hh) {
      return {
        ob: hh.str(),
        x: hh.long(),
        y: hh.long(),
        z: hh.long()
      }
    }

    function lb(hh) {
      return hh.oW(wb)
    }

    function Cb(hh) {
      return 0 === hh.index(2) ? null : function(hh) {
        return {
          Nb: hh.float(),
          gb: hh.long(),
          Fb: hh.long()
        }
      }(hh)
    }

    function ib(hh) {
      return {
        blockName: hh.str(),
        Yb: hh.bool(),
        Qb: hh.bool(),
        Lb: hh.bool(),
        pb: hh.float(),
        Ib: hh.float(),
        Jb: hh.long(),
        Sb: Cb(hh)
      }
    }

    function Yb(hh) {
      return 0 === hh.index(2) ? null : function(hh) {
        return hh.oW(ib)
      }(hh)
    }

    function Qb(hh) {
      return {
        lb: hh.str(),
        Cb: Yb(hh)
      }
    }

    function Lb(hh) {
      return {
        blockName: hh.str(),
        frequency: hh.float()
      }
    }

    function pb(hh) {
      return hh.oW(Lb)
    }

    function db(hh) {
      return {
        zb: hh.str(),
        cb: hh.str(),
        frequency: hh.float(),
        Db: pb(hh)
      }
    }

    function Ib(hh) {
      return hh.oW(db)
    }

    function Jb(hh) {
      return {
        blockName: hh.str(),
        radius: hh.long(),
        yb: hh.long(),
        tb: hh.long(),
        fb: hh.long(),
        Pb: hh.float()
      }
    }

    function Sb(hh) {
      return hh.oW(Jb)
    }

    function ab(hh) {
      return {
        tb: hh.long(),
        fb: hh.long(),
        Xb: hh.long(),
        Kb: hh.bool(),
        mb: Qb(hh),
        sb: Ib(hh),
        eb: Sb(hh)
      }
    }

    function Nb(hh) {
      return hh.oW(ab)
    }

    function gb(hh) {
      return 0 === hh.index(2) ? null : function(hh) {
        return {
          name: hh.str(),
          Mb: Nh(hh)
        }
      }(hh)
    }

    function Fb(hh) {
      return 0 === hh.index(2) ? null : function(hh) {
        return {
          terrain: gb(hh),
          Eb: Sb(hh)
        }
      }(hh)
    }

    function sb(hh) {
      return {
        x: hh.long(),
        z: hh.long()
      }
    }

    function qb(hh) {
      return 0 === hh.index(2) ? null : function(hh) {
        return hh.oW(sb)
      }(hh)
    }

    function zb(hh) {
      return 0 === hh.index(2) ? null : function(hh) {
        return {
          layers: Nb(hh),
          rb: Fb(hh),
          ub: qb(hh)
        }
      }(hh)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);