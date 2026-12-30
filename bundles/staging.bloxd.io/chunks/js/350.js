export const id = 350;
export const ids = [350];
export const modules = {
  44409: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Ym,
      f: () => gm,
      j: () => nm
    });
    var am = Qm(44412),
      Xm = Qm(8528),
      Om = Qm(44421);

    function nm(mm) {
      return mm.payloadKind === Xm.oc.Msgpack ? (0, am.d)(mm.payload) : void 0
    }

    function gm(mm, xm) {
      if (xm.payloadKind === Xm.oc.Bytes || xm.payloadKind === Xm.oc.MsgpackBin) return (0, Om.e)(mm, xm.payload)
    }

    function Ym(mm) {
      return null !== mm && "object" === typeof mm
    }
  },
  44428: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => ym,
      e: () => em,
      i: () => Fm,
      k: () => Km,
      l: () => Dm
    });
    var am = Qm(8528),
      Xm = Qm(42277);
    const Om = new Map,
      nm = new Set,
      gm = new Set;
    let Ym = 0,
      cm = 0;

    function Km(mm, xm) {
      let Qm = Om.get(mm);
      return Qm || (Qm = new Set, Om.set(mm, Qm)), Qm.add(xm), () => {
        Qm.delete(xm)
      }
    }

    function ym() {
      return 0 !== Ym
    }

    function em(mm) {
      return nm.add(mm), () => {
        nm.delete(mm)
      }
    }

    function Fm(mm) {
      return gm.add(mm), () => {
        gm.delete(mm)
      }
    }
    const bm = "A raw message listener threw";

    function Vm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nm;
      for (const am of xm) try {
        am()
      } catch (Qm) {
        mm ? (0, Xm.o)(Qm, bm) : console.error(bm, Qm)
      }
    }
    const Dm = {
      fire: function(mm) {
        if ("connection" === mm.type) {
          const xm = mm.phase === am.N.Activated && mm.conn !== Ym && mm.conn > cm,
            Qm = (mm.phase === am.N.Left || mm.phase === am.N.Closed) && mm.conn === Ym;
          return void(xm || Qm ? (Ym = xm ? mm.conn : 0, Vm(!0)) : mm.phase === am.N.Resumed && 0 !== Ym && mm.conn > cm && (Ym = mm.conn, Vm(!0, gm)))
        }
        const xm = Om.get(mm.DK);
        if (xm && mm.conn === Ym && 0 !== Ym)
          for (const am of xm) try {
            am(mm)
          } catch (Qm) {
            (0, Xm.o)(Qm, bm)
          }
      },
      close: function(mm) {
        cm = Math.max(cm, mm, Ym), 0 !== Ym && (Ym = 0, Vm(!1))
      }
    }
  },
  44412: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm,
      h: () => Km
    });
    const am = new TextDecoder;

    function Xm(mm) {
      const xm = new Om(mm),
        Qm = xm.value();
      if (xm.at !== mm.length) throw new Error(`msgpack: ${mm.length-xm.at} bytes after the value`);
      return Qm
    }
    class Om {
      constructor(mm) {
        this.bytes = mm, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(mm.buffer, mm.byteOffset, mm.byteLength)
      }
      value() {
        const mm = this.u8();
        if (mm <= 127) return mm;
        if (mm >= 224) return mm - 256;
        if (mm >= 128 && mm <= 143) return this.map(15 & mm);
        if (mm >= 144 && mm <= 159) return this.array(15 & mm);
        if (mm >= 160 && mm <= 191) return this.str(31 & mm);
        switch (mm) {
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
            throw new Error(`msgpack: unknown byte 0x${mm.toString(16)} at ${this.at-1}`)
        }
      }
      take(mm) {
        const xm = this.at;
        if (xm + mm > this.bytes.length) throw new Error(`msgpack: ${mm} bytes past the end at ${xm}`);
        return this.at = xm + mm, xm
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
      int64(mm) {
        const xm = this.take(8);
        return mm ? this.view.getBigInt64(xm, !1) : this.view.getBigUint64(xm, !1)
      }
      str(mm) {
        const xm = this.take(mm),
          Qm = this.bytes;
        if (mm < 16) {
          let Xm = "";
          for (let Om = xm; Om < xm + mm; Om++) {
            const nm = Qm[Om];
            if (nm >= 128) return am.decode(Qm.subarray(xm, xm + mm));
            Xm += String.fromCharCode(nm)
          }
          return Xm
        }
        return am.decode(Qm.subarray(xm, xm + mm))
      }
      bin(mm) {
        const xm = this.take(mm);
        return this.bytes.subarray(xm, xm + mm)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(mm) {
        this.enter();
        const xm = [];
        for (let Qm = 0; Qm < mm; Qm++) xm.push(this.value());
        return this.depth--, xm
      }
      map(mm) {
        this.enter();
        const xm = {};
        for (let Qm = 0; Qm < mm; Qm++) {
          const mm = this.value(),
            Qm = this.value();
          xm["__proto__" === mm ? "__proto_" : String(mm)] = Qm
        }
        return this.depth--, xm
      }
      ext(mm) {
        const xm = this.view.getInt8(this.take(1)),
          Qm = this.take(mm);
        if (0 !== xm) {
          if (-1 === xm) {
            if (1 === mm) return new Date(NaN);
            if (4 === mm) return new Date(1e3 * this.view.getUint32(Qm, !1));
            if (8 === mm) {
              const mm = this.view.getUint32(Qm, !1),
                xm = mm >>> 2,
                am = 4294967296 * (3 & mm) + this.view.getUint32(Qm + 4, !1);
              return new Date(1e3 * am + xm / 1e6)
            }
            if (12 === mm) {
              const mm = this.view.getUint32(Qm, !1),
                xm = 4294967296 * this.view.getInt32(Qm + 4, !1) + this.view.getUint32(Qm + 8, !1);
              return new Date(1e3 * xm + mm / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${xm} of ${mm} bytes`)
        }
      }
    }
    const nm = new TextEncoder,
      gm = -(2n ** 63n),
      Ym = 2n ** 63n - 1n,
      cm = 2n ** 64n - 1n;

    function Km(mm) {
      const xm = new ym;
      return xm.value(mm, 0), xm.bytes()
    }
    class ym {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(mm, xm) {
        if (xm > 512) throw new Error("msgpack: nested too deep");
        switch (typeof mm) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(mm ? 195 : 194);
          case "number":
            return void this.number(mm);
          case "bigint":
            return void this.bigint(mm);
          case "string":
            return void this.string(mm);
          case "object":
            if (null === mm) this.u8(192);
            else if (mm instanceof Uint8Array) this.head(mm.length, 196, -1, 197, 198), this.room(mm.length), this.buf.set(mm, this.at), this.at += mm.length;
            else if (Array.isArray(mm)) {
              this.head(mm.length, 220, 144, 220, 221);
              for (const Qm of mm) this.value(Qm, xm + 1)
            } else {
              var Qm, am;
              if (Object.getPrototypeOf(mm) !== Object.prototype && null !== Object.getPrototypeOf(mm)) throw new Error(`msgpack: can't encode a ${null!==(Qm=null===(am=mm.constructor)||void 0===am?void 0:am.name)&&void 0!==Qm?Qm:"object"}`);
              {
                const Qm = Object.keys(mm);
                this.head(Qm.length, 222, 128, 222, 223);
                for (const am of Qm) this.string(am), this.value(mm[am], xm + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof mm)
        }
      }
      number(mm) {
        Number.isInteger(mm) && mm >= -2147483648 && mm <= 4294967295 ? mm >= 0 ? mm < 128 ? this.u8(mm) : mm < 256 ? (this.u8(204), this.u8(mm)) : mm < 65536 ? (this.u8(205), this.u16(mm)) : (this.u8(206), this.u32(mm)) : mm >= -32 ? this.u8(mm + 256) : mm >= -128 ? (this.u8(208), this.u8(mm + 256)) : mm >= -32768 ? (this.u8(209), this.u16(mm + 65536)) : (this.u8(210), this.u32(mm >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, mm, !1), this.at += 8)
      }
      bigint(mm) {
        const xm = mm >= gm && mm <= Ym;
        if (!xm && (mm < 0n || mm > cm)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(xm ? 211 : 207), this.room(8), xm ? this.view.setBigInt64(this.at, mm, !1) : this.view.setBigUint64(this.at, mm, !1), this.at += 8
      }
      string(mm) {
        const xm = nm.encode(mm);
        this.head(xm.length, 217, 160, 218, 219), this.room(xm.length), this.buf.set(xm, this.at), this.at += xm.length
      }
      head(mm, xm, Qm, am, Xm) {
        Qm >= 0 && mm < (160 === Qm ? 32 : 16) ? this.u8(Qm | mm) : xm !== am && mm < 256 ? (this.u8(xm), this.u8(mm)) : mm < 65536 ? (this.u8(am), this.u16(mm)) : (this.u8(Xm), this.u32(mm))
      }
      room(mm) {
        if (this.at + mm <= this.buf.length) return;
        let xm = 2 * this.buf.length;
        for (; xm < this.at + mm;) xm *= 2;
        const Qm = new Uint8Array(xm);
        Qm.set(this.buf.subarray(0, this.at)), this.buf = Qm, this.view = new DataView(Qm.buffer)
      }
      u8(mm) {
        this.room(1), this.buf[this.at++] = mm
      }
      u16(mm) {
        this.room(2), this.view.setUint16(this.at, mm, !1), this.at += 2
      }
      u32(mm) {
        this.room(4), this.view.setUint32(this.at, mm, !1), this.at += 4
      }
    }
  },
  44421: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm
    });
    var am = Qm(44401);
    const Xm = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class Om {
      constructor(mm) {
        this.buf = mm, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let mm = this.u8(),
          xm = 127 & mm,
          Qm = 128;
        for (; 128 & mm;) {
          if (Qm > 2 ** 63) throw new RangeError("avro: varint too long");
          mm = this.u8(), xm += (127 & mm) * Qm, Qm *= 128
        }
        return xm % 2 === 1 ? -(xm + 1) / 2 : xm / 2
      }
      float() {
        const mm = this.take(4);
        return this.floats().getFloat32(mm, !0)
      }
      double() {
        const mm = this.take(8);
        return this.floats().getFloat64(mm, !0)
      }
      str() {
        const mm = this.size(),
          xm = this.take(mm),
          Qm = xm + mm;
        if (mm <= 32) {
          let mm = "";
          for (let am = xm; am < Qm; am++) {
            const Om = this.buf[am];
            if (Om >= 128) return Xm.decode(this.buf.subarray(xm, Qm));
            mm += String.fromCharCode(Om)
          }
          return mm
        }
        return Xm.decode(this.buf.subarray(xm, Qm))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(mm) {
        const xm = this.take(mm);
        return this.buf.slice(xm, xm + mm)
      }
      index(mm) {
        const xm = this.long();
        if (!(xm >= 0 && xm < mm)) throw new RangeError(`avro: index ${xm} of ${mm}`);
        return xm
      }
      xy(mm) {
        const xm = [];
        for (let Qm = this.long(); 0 !== Qm; Qm = this.long()) {
          Qm = this.block(Qm);
          for (let am = 0; am < Qm; am++) xm.push(mm(this))
        }
        return xm
      }
      map(mm) {
        const xm = {};
        for (let Qm = this.long(); 0 !== Qm; Qm = this.long()) {
          Qm = this.block(Qm);
          for (let am = 0; am < Qm; am++) {
            xm[this.str()] = mm(this)
          }
        }
        return xm
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(mm) {
        let xm = mm;
        if (xm < 0 && (xm = -xm, this.long()), xm > this.buf.length - this.at) throw new RangeError(`avro: block of ${xm} items in ${this.buf.length-this.at} bytes`);
        return xm
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const mm = this.long();
        if (mm < 0) throw new RangeError(`avro: length ${mm}`);
        return mm
      }
      u8() {
        const mm = this.buf[this.at];
        if (void 0 === mm) throw new RangeError("avro: truncated");
        return this.at++, mm
      }
      take(mm) {
        const xm = this.at;
        if (mm > this.buf.length - xm) throw new RangeError("avro: truncated");
        return this.at = xm + mm, xm
      }
    }

    function nm(mm, xm) {
      const Qm = new Om(xm),
        Xm = (0, am.bb)(mm, Qm);
      return Qm.end(), Xm
    }
  },
  44401: (mm, xm, Qm) => {
    Qm.d(xm, {
      $: () => Ym,
      B: () => Fm,
      F: () => Sm,
      G: () => om,
      J: () => Zm,
      L: () => Km,
      M: () => ym,
      Q: () => Tm,
      U: () => bm,
      W: () => tm,
      Y: () => Vm,
      bb: () => dm,
      c: () => Am,
      e: () => Dm,
      i: () => um,
      k: () => Pm,
      l: () => km,
      m: () => am,
      n: () => Om,
      o: () => Jm,
      s: () => em,
      t: () => cm,
      w: () => nm,
      x: () => rm,
      y: () => Xm,
      z: () => gm
    });
    const am = 2,
      Xm = 12,
      Om = 27,
      nm = 40,
      gm = 52,
      Ym = 59,
      cm = 63,
      Km = 83,
      ym = 84,
      em = 89,
      Fm = 91,
      bm = 93,
      Vm = 94,
      Dm = 95,
      um = 97,
      Pm = 101,
      tm = 102,
      Jm = 73,
      Am = 16,
      Zm = 86,
      km = 60,
      om = 17,
      Sm = 56,
      Tm = 100,
      rm = 81;

    function dm(mm, xm) {
      switch (mm) {
        case am:
          return function(mm) {
            return {
              EQ: Lm(mm),
              BQ: mm.float(),
              pQ: mm.long()
            }
          }(xm);
        case Xm:
          return function(mm) {
            return {
              Ca: Um(mm),
              Ra: Um(mm)
            }
          }(xm);
        case Om:
          return function(mm) {
            return {
              Ha: mm.bool(),
              mX: Um(mm)
            }
          }(xm);
        case nm:
          return xm.str();
        case gm:
          return function(mm) {
            return {
              id: mm.long(),
              MO: gx(mm)
            }
          }(xm);
        case Ym:
          return function(mm) {
            return {
              ya: Um(mm),
              ea: vx(mm)
            }
          }(xm);
        case cm:
          return xm.str();
        case Km:
        case ym:
          return xm.long();
        case em:
          return function(mm) {
            return {
              Xm: mm.long(),
              Om: mm.bool(),
              nm: mm.float()
            }
          }(xm);
        case Fm:
          return xm.long();
        case bm:
          return function(mm) {
            return {
              tm: mm.bool(),
              Jm: yx(mm)
            }
          }(xm);
        case Vm:
          return function(mm) {
            return {
              id: mm.str(),
              position: Kx(mm),
              Am: ex(mm),
              style: pm(mm),
              Sm: mm.bool()
            }
          }(xm);
        case Dm:
          return function(mm) {
            return {
              id: Um(mm)
            }
          }(xm);
        case um:
          return function(mm) {
            return {
              tn: mm.long(),
              Jn: mm.str(),
              Zn: Ox(mm),
              kn: Ox(mm),
              Sn: Um(mm),
              Tn: Um(mm),
              rn: Um(mm),
              dn: Um(mm),
              sn: Um(mm),
              Gn: Ox(mm),
              hn: Ox(mm),
              Un: Um(mm),
              Nn: Um(mm),
              wn: Um(mm)
            }
          }(xm);
        case Pm:
          return xm.str();
        case tm:
          return xm.long();
        case Jm:
          return function(mm) {
            return {
              lQ: mm.long(),
              MQ: mm.str(),
              iQ: mm.float()
            }
          }(xm);
        case Am:
          return function(mm) {
            return {
              TQ: mm.bool(),
              rQ: Um(mm),
              dQ: mm.str(),
              sQ: bx(mm),
              GQ: bx(mm),
              fQ: mm.bool(),
              hQ: mm.long(),
              UQ: Vx(mm)
            }
          }(xm);
        case Zm:
          return function(mm) {
            return {
              sO: Um(mm)
            }
          }(xm);
        case km:
          return function(mm) {
            return {
              Hm: mm.str(),
              mx: mm.str(),
              Qx: Dx(mm),
              Xx: mm.str(),
              Ox: Hm(mm),
              nx: mm.float()
            }
          }(xm);
        case om:
          return function(mm) {
            return {
              Hm: mm.str(),
              mx: mm.str(),
              Qx: Dx(mm)
            }
          }(xm);
        case Sm:
          return function(mm) {
            return mm.xy(ux)
          }(xm);
        case Tm:
          return function(mm) {
            return {
              KX: tx(mm),
              VX: im(mm)
            }
          }(xm);
        case rm:
          return function(mm) {
            return {
              Fx: mm.bool(),
              bx: Um(mm),
              Vx: Ax(mm),
              ux: Bx(mm),
              eQ: mm.bool()
            }
          }(xm);
        default:
          throw new Error(`no reader for to-client message ${mm}`)
      }
    }

    function sm(mm) {
      return {
        entityName: mm.str()
      }
    }

    function Gm(mm) {
      const xm = mm.index(4);
      return 0 === xm ? mm.str() : 1 === xm ? mm.long() : 2 === xm ? mm.bool() : sm(mm)
    }

    function fm(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return mm.map(Gm)
      }(mm)
    }

    function hm(mm) {
      return {
        translationKey: mm.str(),
        params: fm(mm)
      }
    }

    function Um(mm) {
      return 0 === mm.index(2) ? null : mm.str()
    }

    function Nm(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          color: Um(mm),
          colour: Um(mm),
          fontSize: Um(mm)
        }
      }(mm)
    }

    function wm(mm) {
      return {
        icon: mm.str(),
        style: Nm(mm)
      }
    }

    function Im(mm) {
      const xm = mm.index(3);
      return 0 === xm ? {
        string: mm.str()
      } : 1 === xm ? {
        styledEntityName: sm(mm)
      } : {
        styledTranslatedText: hm(mm)
      }
    }

    function Em(mm) {
      const xm = mm.index(3);
      return 0 === xm ? null : 1 === xm ? mm.str() : mm.long()
    }

    function Bm(mm) {
      return 0 === mm.index(2) ? null : mm.float()
    }

    function pm(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          color: Um(mm),
          colour: Um(mm),
          fontWeight: Em(mm),
          fontStyle: Um(mm),
          fontSize: Um(mm),
          opacity: Bm(mm)
        }
      }(mm)
    }

    function lm(mm) {
      return {
        str: Im(mm),
        style: pm(mm),
        clickableUrl: Um(mm)
      }
    }

    function Mm(mm) {
      return mm.str()
    }

    function im(mm) {
      return mm.xy(Mm)
    }

    function Wm(mm) {
      return 0 === mm.index(2) ? null : im(mm)
    }

    function jm(mm) {
      return {
        type: mm.str(),
        progress: mm.float(),
        width: Um(mm),
        height: Um(mm),
        colours: Wm(mm),
        backgroundColour: Um(mm)
      }
    }

    function qm(mm) {
      return {
        type: mm.str(),
        action: mm.str(),
        style: pm(mm)
      }
    }

    function zm(mm) {
      const xm = mm.index(7);
      return 0 === xm ? {
        string: mm.str()
      } : 1 === xm ? {
        entityName: sm(mm)
      } : 2 === xm ? {
        translatedText: hm(mm)
      } : 3 === xm ? {
        styledIcon: wm(mm)
      } : 4 === xm ? {
        Zm: lm(mm)
      } : 5 === xm ? {
        styledProgressBar: jm(mm)
      } : {
        styledKeyBinding: qm(mm)
      }
    }

    function Lm(mm) {
      return mm.xy(zm)
    }
    const Cm = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function Rm(mm) {
      return Cm[mm.index(5)]
    }

    function Hm(mm) {
      return 0 === mm.index(2) ? null : mm.double()
    }

    function mx(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          qO: Hm(mm),
          zO: mm.double(),
          LO: mm.double(),
          CO: mm.bool(),
          description: Lm(mm),
          RO: mm.str(),
          scale: Hm(mm),
          rotation: Hm(mm)
        }
      }(mm)
    }

    function xx(mm) {
      return 0 === mm.index(2) ? null : mm.bool()
    }

    function Qx(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          mn: mm.double(),
          icon: mm.str(),
          label: Lm(mm),
          xn: mm.bool(),
          scale: Hm(mm),
          rotation: Hm(mm),
          Qn: xx(mm)
        }
      }(mm)
    }

    function ax(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          qO: Hm(mm),
          nn: mm.double(),
          gn: mm.double(),
          Yn: mm.double(),
          gravity: mm.double(),
          vn: mm.double(),
          cn: mm.double(),
          Kn: mm.double(),
          CO: mm.bool(),
          description: Lm(mm),
          icon: Um(mm)
        }
      }(mm)
    }

    function Xx(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          speed: mm.double(),
          Fn: mm.double(),
          label: Lm(mm),
          icon: Um(mm),
          scale: Hm(mm),
          rotation: Hm(mm)
        }
      }(mm)
    }

    function Ox(mm) {
      return 0 === mm.index(2) ? null : mm.long()
    }

    function nx(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          Vn: mm.long(),
          Dn: mm.double(),
          un: mm.double(),
          Pn: Ox(mm),
          label: Lm(mm),
          icon: Um(mm)
        }
      }(mm)
    }

    function gx(mm) {
      return {
        type: Rm(mm),
        progressBar: mx(mm),
        timedClick: Qx(mm),
        gravityBar: ax(mm),
        precisionBar: Xx(mm),
        rhythmClick: nx(mm)
      }
    }
    const Yx = ["playerGone", "rateLimited"];

    function vx(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return Yx[mm.index(2)]
      }(mm)
    }

    function cx(mm) {
      return mm.float()
    }

    function Kx(mm) {
      return mm.xy(cx)
    }

    function yx(mm) {
      return 0 === mm.index(2) ? null : Kx(mm)
    }

    function ex(mm) {
      return 0 === mm.index(2) ? null : Lm(mm)
    }

    function Fx(mm) {
      return mm.long()
    }

    function bx(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return mm.xy(Fx)
      }(mm)
    }

    function Vx(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          wQ: mm.str(),
          IQ: mm.long()
        }
      }(mm)
    }

    function Dx(mm) {
      const xm = mm.index(3);
      return 0 === xm ? null : 1 === xm ? mm.str() : hm(mm)
    }

    function ux(mm) {
      return {
        LQ: mm.str(),
        CQ: mm.str(),
        RQ: mm.str()
      }
    }

    function Px(mm) {
      return {
        yX: mm.str(),
        eX: Um(mm),
        FX: Um(mm),
        bX: im(mm)
      }
    }

    function tx(mm) {
      return mm.xy(Px)
    }

    function Jx(mm) {
      return {
        Dx: mm.str(),
        x: mm.long(),
        y: mm.long(),
        z: mm.long()
      }
    }

    function Ax(mm) {
      return mm.xy(Jx)
    }

    function Zx(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          Wx: mm.float(),
          jx: mm.long(),
          qx: mm.long()
        }
      }(mm)
    }

    function kx(mm) {
      return {
        blockName: mm.str(),
        Nx: mm.bool(),
        wx: mm.bool(),
        Ix: mm.bool(),
        Ex: mm.float(),
        Bx: mm.float(),
        lx: mm.long(),
        Mx: Zx(mm)
      }
    }

    function ox(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return mm.xy(kx)
      }(mm)
    }

    function Sx(mm) {
      return {
        Gx: mm.str(),
        hx: ox(mm)
      }
    }

    function Tx(mm) {
      return {
        blockName: mm.str(),
        frequency: mm.float()
      }
    }

    function rx(mm) {
      return mm.xy(Tx)
    }

    function dx(mm) {
      return {
        Cx: mm.str(),
        Rx: mm.str(),
        frequency: mm.float(),
        Hx: rx(mm)
      }
    }

    function sx(mm) {
      return mm.xy(dx)
    }

    function Gx(mm) {
      return {
        blockName: mm.str(),
        radius: mm.long(),
        aQ: mm.long(),
        Ax: mm.long(),
        Zx: mm.long(),
        OQ: mm.float()
      }
    }

    function fx(mm) {
      return mm.xy(Gx)
    }

    function hx(mm) {
      return {
        Ax: mm.long(),
        Zx: mm.long(),
        kx: mm.long(),
        ox: mm.bool(),
        Sx: Sx(mm),
        zx: sx(mm),
        xQ: fx(mm)
      }
    }

    function Ux(mm) {
      return mm.xy(hx)
    }

    function Nx(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          name: mm.str(),
          vQ: Um(mm)
        }
      }(mm)
    }

    function wx(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          terrain: Nx(mm),
          cQ: fx(mm)
        }
      }(mm)
    }

    function Ix(mm) {
      return {
        x: mm.long(),
        z: mm.long()
      }
    }

    function Ex(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return mm.xy(Ix)
      }(mm)
    }

    function Bx(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          layers: Ux(mm),
          nQ: wx(mm),
          KQ: Ex(mm)
        }
      }(mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);