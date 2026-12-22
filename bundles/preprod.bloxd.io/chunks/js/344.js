export const id = 344;
export const ids = [344];
export const modules = {
  44002: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Jk,
      d: () => Hk,
      h: () => xk
    });
    var Qk = Gk(44004),
      hk = Gk(7786),
      ck = Gk(44008);

    function xk(kk) {
      return kk.payloadKind === hk.Dc.Msgpack ? (0, Qk.e)(kk.payload) : void 0
    }

    function Hk(kk, mk) {
      if (mk.payloadKind === hk.Dc.Bytes || mk.payloadKind === hk.Dc.MsgpackBin) return (0, ck.c)(kk, mk.payload)
    }

    function Jk(kk) {
      return null !== kk && "object" === typeof kk
    }
  },
  44010: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => jk,
      h: () => Mk,
      l: () => nk,
      p: () => Zk,
      t: () => Uk
    });
    var Qk = Gk(7786),
      hk = Gk(41746);
    const ck = new Map,
      xk = new Set,
      Hk = new Set;
    let Jk = 0,
      dk = 0;

    function Zk(kk, mk) {
      let Gk = ck.get(kk);
      return Gk || (Gk = new Set, ck.set(kk, Gk)), Gk.add(mk), () => {
        Gk.delete(mk)
      }
    }

    function jk() {
      return 0 !== Jk
    }

    function Mk(kk) {
      return xk.add(kk), () => {
        xk.delete(kk)
      }
    }

    function nk(kk) {
      return Hk.add(kk), () => {
        Hk.delete(kk)
      }
    }
    const ek = "A raw message listener threw";

    function Xk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xk;
      for (const Qk of mk) try {
        Qk()
      } catch (Gk) {
        kk ? (0, hk.o)(Gk, ek) : console.error(ek, Gk)
      }
    }
    const Uk = {
      fire: function(kk) {
        if ("connection" === kk.type) {
          const mk = kk.phase === Qk.X.Activated && kk.conn !== Jk && kk.conn > dk,
            Gk = (kk.phase === Qk.X.Left || kk.phase === Qk.X.Closed) && kk.conn === Jk;
          return void(mk || Gk ? (Jk = mk ? kk.conn : 0, Xk(!0)) : kk.phase === Qk.X.Resumed && 0 !== Jk && kk.conn > dk && (Jk = kk.conn, Xk(!0, Hk)))
        }
        const mk = ck.get(kk.ej);
        if (mk && kk.conn === Jk && 0 !== Jk)
          for (const Qk of mk) try {
            Qk(kk)
          } catch (Gk) {
            (0, hk.o)(Gk, ek)
          }
      },
      close: function(kk) {
        dk = Math.max(dk, kk, Jk), 0 !== Jk && (Jk = 0, Xk(!1))
      }
    }
  },
  44004: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => hk,
      h: () => Zk
    });
    const Qk = new TextDecoder;

    function hk(kk) {
      const mk = new ck(kk),
        Gk = mk.value();
      if (mk.at !== kk.length) throw new Error(`msgpack: ${kk.length-mk.at} bytes after the value`);
      return Gk
    }
    class ck {
      constructor(kk) {
        this.bytes = kk, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(kk.buffer, kk.byteOffset, kk.byteLength)
      }
      value() {
        const kk = this.u8();
        if (kk <= 127) return kk;
        if (kk >= 224) return kk - 256;
        if (kk >= 128 && kk <= 143) return this.map(15 & kk);
        if (kk >= 144 && kk <= 159) return this.array(15 & kk);
        if (kk >= 160 && kk <= 191) return this.str(31 & kk);
        switch (kk) {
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
            throw new Error(`msgpack: unknown byte 0x${kk.toString(16)} at ${this.at-1}`)
        }
      }
      take(kk) {
        const mk = this.at;
        if (mk + kk > this.bytes.length) throw new Error(`msgpack: ${kk} bytes past the end at ${mk}`);
        return this.at = mk + kk, mk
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
      int64(kk) {
        const mk = this.take(8);
        return kk ? this.view.getBigInt64(mk, !1) : this.view.getBigUint64(mk, !1)
      }
      str(kk) {
        const mk = this.take(kk),
          Gk = this.bytes;
        if (kk < 16) {
          let hk = "";
          for (let ck = mk; ck < mk + kk; ck++) {
            const xk = Gk[ck];
            if (xk >= 128) return Qk.decode(Gk.subarray(mk, mk + kk));
            hk += String.fromCharCode(xk)
          }
          return hk
        }
        return Qk.decode(Gk.subarray(mk, mk + kk))
      }
      bin(kk) {
        const mk = this.take(kk);
        return this.bytes.subarray(mk, mk + kk)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(kk) {
        this.enter();
        const mk = [];
        for (let Gk = 0; Gk < kk; Gk++) mk.push(this.value());
        return this.depth--, mk
      }
      map(kk) {
        this.enter();
        const mk = {};
        for (let Gk = 0; Gk < kk; Gk++) {
          const kk = this.value(),
            Gk = this.value();
          mk["__proto__" === kk ? "__proto_" : String(kk)] = Gk
        }
        return this.depth--, mk
      }
      ext(kk) {
        const mk = this.view.getInt8(this.take(1)),
          Gk = this.take(kk);
        if (0 !== mk) {
          if (-1 === mk) {
            if (1 === kk) return new Date(NaN);
            if (4 === kk) return new Date(1e3 * this.view.getUint32(Gk, !1));
            if (8 === kk) {
              const kk = this.view.getUint32(Gk, !1),
                mk = kk >>> 2,
                Qk = 4294967296 * (3 & kk) + this.view.getUint32(Gk + 4, !1);
              return new Date(1e3 * Qk + mk / 1e6)
            }
            if (12 === kk) {
              const kk = this.view.getUint32(Gk, !1),
                mk = 4294967296 * this.view.getInt32(Gk + 4, !1) + this.view.getUint32(Gk + 8, !1);
              return new Date(1e3 * mk + kk / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${mk} of ${kk} bytes`)
        }
      }
    }
    const xk = new TextEncoder,
      Hk = -(2n ** 63n),
      Jk = 2n ** 63n - 1n,
      dk = 2n ** 64n - 1n;

    function Zk(kk) {
      const mk = new jk;
      return mk.value(kk, 0), mk.bytes()
    }
    class jk {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(kk, mk) {
        if (mk > 512) throw new Error("msgpack: nested too deep");
        switch (typeof kk) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(kk ? 195 : 194);
          case "number":
            return void this.number(kk);
          case "bigint":
            return void this.bigint(kk);
          case "string":
            return void this.string(kk);
          case "object":
            if (null === kk) this.u8(192);
            else if (kk instanceof Uint8Array) this.head(kk.length, 196, -1, 197, 198), this.room(kk.length), this.buf.set(kk, this.at), this.at += kk.length;
            else if (Array.isArray(kk)) {
              this.head(kk.length, 220, 144, 220, 221);
              for (const Gk of kk) this.value(Gk, mk + 1)
            } else {
              var Gk, Qk;
              if (Object.getPrototypeOf(kk) !== Object.prototype && null !== Object.getPrototypeOf(kk)) throw new Error(`msgpack: can't encode a ${null!==(Gk=null===(Qk=kk.constructor)||void 0===Qk?void 0:Qk.name)&&void 0!==Gk?Gk:"object"}`);
              {
                const Gk = Object.keys(kk);
                this.head(Gk.length, 222, 128, 222, 223);
                for (const Qk of Gk) this.string(Qk), this.value(kk[Qk], mk + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof kk)
        }
      }
      number(kk) {
        Number.isInteger(kk) && kk >= -2147483648 && kk <= 4294967295 ? kk >= 0 ? kk < 128 ? this.u8(kk) : kk < 256 ? (this.u8(204), this.u8(kk)) : kk < 65536 ? (this.u8(205), this.u16(kk)) : (this.u8(206), this.u32(kk)) : kk >= -32 ? this.u8(kk + 256) : kk >= -128 ? (this.u8(208), this.u8(kk + 256)) : kk >= -32768 ? (this.u8(209), this.u16(kk + 65536)) : (this.u8(210), this.u32(kk >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, kk, !1), this.at += 8)
      }
      bigint(kk) {
        const mk = kk >= Hk && kk <= Jk;
        if (!mk && (kk < 0n || kk > dk)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(mk ? 211 : 207), this.room(8), mk ? this.view.setBigInt64(this.at, kk, !1) : this.view.setBigUint64(this.at, kk, !1), this.at += 8
      }
      string(kk) {
        const mk = xk.encode(kk);
        this.head(mk.length, 217, 160, 218, 219), this.room(mk.length), this.buf.set(mk, this.at), this.at += mk.length
      }
      head(kk, mk, Gk, Qk, hk) {
        Gk >= 0 && kk < (160 === Gk ? 32 : 16) ? this.u8(Gk | kk) : mk !== Qk && kk < 256 ? (this.u8(mk), this.u8(kk)) : kk < 65536 ? (this.u8(Qk), this.u16(kk)) : (this.u8(hk), this.u32(kk))
      }
      room(kk) {
        if (this.at + kk <= this.buf.length) return;
        let mk = 2 * this.buf.length;
        for (; mk < this.at + kk;) mk *= 2;
        const Gk = new Uint8Array(mk);
        Gk.set(this.buf.subarray(0, this.at)), this.buf = Gk, this.view = new DataView(Gk.buffer)
      }
      u8(kk) {
        this.room(1), this.buf[this.at++] = kk
      }
      u16(kk) {
        this.room(2), this.view.setUint16(this.at, kk, !1), this.at += 2
      }
      u32(kk) {
        this.room(4), this.view.setUint32(this.at, kk, !1), this.at += 4
      }
    }
  },
  44008: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk
    });
    var Qk = Gk(43995);
    const hk = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class ck {
      constructor(kk) {
        this.buf = kk, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let kk = this.u8(),
          mk = 127 & kk,
          Gk = 128;
        for (; 128 & kk;) {
          if (Gk > 2 ** 63) throw new RangeError("avro: varint too long");
          kk = this.u8(), mk += (127 & kk) * Gk, Gk *= 128
        }
        return mk % 2 === 1 ? -(mk + 1) / 2 : mk / 2
      }
      float() {
        const kk = this.take(4);
        return this.floats().getFloat32(kk, !0)
      }
      double() {
        const kk = this.take(8);
        return this.floats().getFloat64(kk, !0)
      }
      str() {
        const kk = this.size(),
          mk = this.take(kk),
          Gk = mk + kk;
        if (kk <= 32) {
          let kk = "";
          for (let Qk = mk; Qk < Gk; Qk++) {
            const ck = this.buf[Qk];
            if (ck >= 128) return hk.decode(this.buf.subarray(mk, Gk));
            kk += String.fromCharCode(ck)
          }
          return kk
        }
        return hk.decode(this.buf.subarray(mk, Gk))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(kk) {
        const mk = this.take(kk);
        return this.buf.slice(mk, mk + kk)
      }
      index(kk) {
        const mk = this.long();
        if (!(mk >= 0 && mk < kk)) throw new RangeError(`avro: index ${mk} of ${kk}`);
        return mk
      }
      aj(kk) {
        const mk = [];
        for (let Gk = this.long(); 0 !== Gk; Gk = this.long()) {
          Gk = this.block(Gk);
          for (let Qk = 0; Qk < Gk; Qk++) mk.push(kk(this))
        }
        return mk
      }
      map(kk) {
        const mk = {};
        for (let Gk = this.long(); 0 !== Gk; Gk = this.long()) {
          Gk = this.block(Gk);
          for (let Qk = 0; Qk < Gk; Qk++) {
            mk[this.str()] = kk(this)
          }
        }
        return mk
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(kk) {
        let mk = kk;
        if (mk < 0 && (mk = -mk, this.long()), mk > this.buf.length - this.at) throw new RangeError(`avro: block of ${mk} items in ${this.buf.length-this.at} bytes`);
        return mk
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const kk = this.long();
        if (kk < 0) throw new RangeError(`avro: length ${kk}`);
        return kk
      }
      u8() {
        const kk = this.buf[this.at];
        if (void 0 === kk) throw new RangeError("avro: truncated");
        return this.at++, kk
      }
      take(kk) {
        const mk = this.at;
        if (kk > this.buf.length - mk) throw new RangeError("avro: truncated");
        return this.at = mk + kk, mk
      }
    }

    function xk(kk, mk) {
      const Gk = new ck(mk),
        hk = (0, Qk.db)(kk, Gk);
      return Gk.end(), hk
    }
  },
  43995: (kk, mk, Gk) => {
    Gk.d(mk, {
      $: () => pk,
      C: () => xk,
      E: () => Tk,
      F: () => hk,
      H: () => Hk,
      I: () => nk,
      L: () => ik,
      O: () => Lk,
      P: () => Rk,
      Q: () => Zk,
      T: () => jk,
      V: () => Ik,
      Y: () => ek,
      ab: () => Xk,
      cb: () => Jk,
      db: () => vk,
      e: () => Ck,
      g: () => Uk,
      i: () => gk,
      j: () => lk,
      m: () => Pk,
      n: () => Qk,
      o: () => ck,
      r: () => qk,
      v: () => Mk,
      y: () => dk
    });
    const Qk = 2,
      hk = 12,
      ck = 27,
      xk = 40,
      Hk = 52,
      Jk = 59,
      dk = 63,
      Zk = 83,
      jk = 84,
      Mk = 89,
      nk = 91,
      ek = 93,
      Xk = 94,
      Uk = 95,
      gk = 97,
      lk = 101,
      pk = 102,
      qk = 73,
      Ck = 16,
      Rk = 86,
      Pk = 60,
      Lk = 17,
      ik = 56,
      Ik = 100,
      Tk = 81;

    function vk(kk, mk) {
      switch (kk) {
        case Qk:
          return function(kk) {
            return {
              Cc: Fk(kk),
              oc: kk.float(),
              Rc: kk.long()
            }
          }(mk);
        case hk:
          return function(kk) {
            return {
              Pc: wk(kk),
              Lc: wk(kk)
            }
          }(mk);
        case ck:
          return function(kk) {
            return {
              Fk: kk.bool(),
              fk: wk(kk)
            }
          }(mk);
        case xk:
          return mk.str();
        case Hk:
          return function(kk) {
            return {
              id: kk.long(),
              Oh: Hm(kk)
            }
          }(mk);
        case Jk:
          return function(kk) {
            return {
              Fc: wk(kk),
              fc: dm(kk)
            }
          }(mk);
        case dk:
          return mk.str();
        case Zk:
        case jk:
          return mk.long();
        case Mk:
          return function(kk) {
            return {
              iQ: kk.long(),
              IQ: kk.bool(),
              TQ: kk.float()
            }
          }(mk);
        case nk:
          return mk.long();
        case ek:
          return function(kk) {
            return {
              Im: kk.bool(),
              Tm: Mm(kk)
            }
          }(mk);
        case Xk:
          return function(kk) {
            return {
              id: kk.str(),
              position: jm(kk),
              qQ: nm(kk),
              style: tk(kk),
              LQ: kk.bool()
            }
          }(mk);
        case Uk:
          return function(kk) {
            return {
              id: wk(kk)
            }
          }(mk);
        case gk:
          return function(kk) {
            return {
              Am: kk.long(),
              ym: kk.str(),
              Fm: cm(kk),
              fm: cm(kk),
              rm: wk(kk),
              sm: wk(kk),
              kG: wk(kk),
              mG: wk(kk),
              GG: wk(kk),
              QG: cm(kk),
              hG: cm(kk),
              cG: wk(kk),
              xG: wk(kk),
              HG: wk(kk)
            }
          }(mk);
        case lk:
          return mk.str();
        case pk:
          return mk.long();
        case qk:
          return function(kk) {
            return {
              gc: kk.long(),
              lc: kk.str(),
              qc: kk.float()
            }
          }(mk);
        case Ck:
          return function(kk) {
            return {
              Sm: kk.bool(),
              um: wk(kk),
              Dm: kk.str(),
              am: Xm(kk),
              wm: Xm(kk),
              Em: kk.bool(),
              Ym: kk.long(),
              Om: Um(kk)
            }
          }(mk);
        case Rk:
          return function(kk) {
            return {
              kk: wk(kk)
            }
          }(mk);
        case Pk:
          return function(kk) {
            return {
              Lk: kk.str(),
              ik: kk.str(),
              Ik: gm(kk),
              Tk: kk.str(),
              vk: sk(kk),
              Sk: kk.float()
            }
          }(mk);
        case Lk:
          return function(kk) {
            return {
              Lk: kk.str(),
              ik: kk.str(),
              Ik: gm(kk)
            }
          }(mk);
        case ik:
          return function(kk) {
            return kk.aj(lm)
          }(mk);
        case Ik:
          return function(kk) {
            return {
              OQ: qm(kk),
              NQ: Wk(kk)
            }
          }(mk);
        case Tk:
          return function(kk) {
            return {
              UG: kk.bool(),
              gG: wk(kk),
              lG: om(kk),
              qG: Km(kk),
              ZQ: kk.bool()
            }
          }(mk);
        default:
          throw new Error(`no reader for to-client message ${kk}`)
      }
    }

    function Sk(kk) {
      return {
        entityName: kk.str()
      }
    }

    function uk(kk) {
      const mk = kk.index(4);
      return 0 === mk ? kk.str() : 1 === mk ? kk.long() : 2 === mk ? kk.bool() : Sk(kk)
    }

    function Dk(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return kk.map(uk)
      }(kk)
    }

    function ak(kk) {
      return {
        translationKey: kk.str(),
        params: Dk(kk)
      }
    }

    function wk(kk) {
      return 0 === kk.index(2) ? null : kk.str()
    }

    function Ek(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          color: wk(kk),
          colour: wk(kk),
          fontSize: wk(kk)
        }
      }(kk)
    }

    function Yk(kk) {
      return {
        icon: kk.str(),
        style: Ek(kk)
      }
    }

    function Ok(kk) {
      const mk = kk.index(3);
      return 0 === mk ? {
        string: kk.str()
      } : 1 === mk ? {
        styledEntityName: Sk(kk)
      } : {
        styledTranslatedText: ak(kk)
      }
    }

    function Kk(kk) {
      const mk = kk.index(3);
      return 0 === mk ? null : 1 === mk ? kk.str() : kk.long()
    }

    function bk(kk) {
      return 0 === kk.index(2) ? null : kk.float()
    }

    function tk(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          color: wk(kk),
          colour: wk(kk),
          fontWeight: Kk(kk),
          fontStyle: wk(kk),
          fontSize: wk(kk),
          opacity: bk(kk)
        }
      }(kk)
    }

    function Bk(kk) {
      return {
        str: Ok(kk),
        style: tk(kk),
        clickableUrl: wk(kk)
      }
    }

    function Nk(kk) {
      return kk.str()
    }

    function Wk(kk) {
      return kk.aj(Nk)
    }

    function Vk(kk) {
      return 0 === kk.index(2) ? null : Wk(kk)
    }

    function zk(kk) {
      return {
        type: kk.str(),
        progress: kk.float(),
        width: wk(kk),
        height: wk(kk),
        colours: Vk(kk),
        backgroundColour: wk(kk)
      }
    }

    function Ak(kk) {
      return {
        type: kk.str(),
        action: kk.str(),
        style: tk(kk)
      }
    }

    function yk(kk) {
      const mk = kk.index(7);
      return 0 === mk ? {
        string: kk.str()
      } : 1 === mk ? {
        entityName: Sk(kk)
      } : 2 === mk ? {
        translatedText: ak(kk)
      } : 3 === mk ? {
        styledIcon: Yk(kk)
      } : 4 === mk ? {
        CQ: Bk(kk)
      } : 5 === mk ? {
        styledProgressBar: zk(kk)
      } : {
        styledKeyBinding: Ak(kk)
      }
    }

    function Fk(kk) {
      return kk.aj(yk)
    }
    const fk = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function rk(kk) {
      return fk[kk.index(5)]
    }

    function sk(kk) {
      return 0 === kk.index(2) ? null : kk.double()
    }

    function km(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          Nh: sk(kk),
          Wh: kk.double(),
          Vh: kk.double(),
          zh: kk.bool(),
          description: Fk(kk),
          Ah: kk.str(),
          scale: sk(kk),
          rotation: sk(kk)
        }
      }(kk)
    }

    function mm(kk) {
      return 0 === kk.index(2) ? null : kk.bool()
    }

    function Gm(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          Fh: kk.double(),
          icon: kk.str(),
          label: Fk(kk),
          fh: kk.bool(),
          scale: sk(kk),
          rotation: sk(kk),
          rh: mm(kk)
        }
      }(kk)
    }

    function Qm(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          Nh: sk(kk),
          kc: kk.double(),
          mc: kk.double(),
          Gc: kk.double(),
          gravity: kk.double(),
          Qc: kk.double(),
          hc: kk.double(),
          xc: kk.double(),
          zh: kk.bool(),
          description: Fk(kk),
          icon: wk(kk)
        }
      }(kk)
    }

    function hm(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          speed: kk.double(),
          Jc: kk.double(),
          label: Fk(kk),
          icon: wk(kk),
          scale: sk(kk),
          rotation: sk(kk)
        }
      }(kk)
    }

    function cm(kk) {
      return 0 === kk.index(2) ? null : kk.long()
    }

    function xm(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          Zc: kk.long(),
          jc: kk.double(),
          Mc: kk.double(),
          nc: cm(kk),
          label: Fk(kk),
          icon: wk(kk)
        }
      }(kk)
    }

    function Hm(kk) {
      return {
        type: rk(kk),
        progressBar: km(kk),
        timedClick: Gm(kk),
        gravityBar: Qm(kk),
        precisionBar: hm(kk),
        rhythmClick: xm(kk)
      }
    }
    const Jm = ["playerGone", "rateLimited"];

    function dm(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return Jm[kk.index(2)]
      }(kk)
    }

    function Zm(kk) {
      return kk.float()
    }

    function jm(kk) {
      return kk.aj(Zm)
    }

    function Mm(kk) {
      return 0 === kk.index(2) ? null : jm(kk)
    }

    function nm(kk) {
      return 0 === kk.index(2) ? null : Fk(kk)
    }

    function em(kk) {
      return kk.long()
    }

    function Xm(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return kk.aj(em)
      }(kk)
    }

    function Um(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          bm: kk.str(),
          tm: kk.long()
        }
      }(kk)
    }

    function gm(kk) {
      const mk = kk.index(3);
      return 0 === mk ? null : 1 === mk ? kk.str() : ak(kk)
    }

    function lm(kk) {
      return {
        Wk: kk.str(),
        Vk: kk.str(),
        zk: kk.str()
      }
    }

    function pm(kk) {
      return {
        KQ: kk.str(),
        bQ: wk(kk),
        tQ: wk(kk),
        BQ: Wk(kk)
      }
    }

    function qm(kk) {
      return kk.aj(pm)
    }

    function Cm(kk) {
      return {
        pG: kk.str(),
        x: kk.long(),
        y: kk.long(),
        z: kk.long()
      }
    }

    function om(kk) {
      return kk.aj(Cm)
    }

    function Rm(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          WG: kk.float(),
          VG: kk.long(),
          zG: kk.long()
        }
      }(kk)
    }

    function Pm(kk) {
      return {
        blockName: kk.str(),
        aG: kk.bool(),
        wG: kk.bool(),
        YG: kk.bool(),
        OG: kk.float(),
        KG: kk.float(),
        bG: kk.long(),
        tG: Rm(kk)
      }
    }

    function Lm(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return kk.aj(Pm)
      }(kk)
    }

    function im(kk) {
      return {
        SG: kk.str(),
        uG: Lm(kk)
      }
    }

    function Im(kk) {
      return {
        blockName: kk.str(),
        frequency: kk.float()
      }
    }

    function Tm(kk) {
      return kk.aj(Im)
    }

    function Sm(kk) {
      return {
        FG: kk.str(),
        fG: kk.str(),
        frequency: kk.float(),
        rG: Tm(kk)
      }
    }

    function um(kk) {
      return kk.aj(Sm)
    }

    function Dm(kk) {
      return {
        blockName: kk.str(),
        radius: kk.long(),
        GQ: kk.long(),
        PG: kk.long(),
        LG: kk.long(),
        QQ: kk.float()
      }
    }

    function am(kk) {
      return kk.aj(Dm)
    }

    function wm(kk) {
      return {
        PG: kk.long(),
        LG: kk.long(),
        iG: kk.long(),
        IG: kk.bool(),
        TG: im(kk),
        AG: um(kk),
        kQ: am(kk)
      }
    }

    function Em(kk) {
      return kk.aj(wm)
    }

    function Ym(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          name: kk.str(),
          JQ: wk(kk)
        }
      }(kk)
    }

    function Om(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          terrain: Ym(kk),
          dQ: am(kk)
        }
      }(kk)
    }

    function Km(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          layers: Em(kk),
          hQ: Om(kk)
        }
      }(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);