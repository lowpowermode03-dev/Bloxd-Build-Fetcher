export const id = 348;
export const ids = [348];
export const modules = {
  44758: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm,
      i: () => Bm,
      m: () => Dm
    });
    var dm = Um(44766),
      xm = Um(8570),
      Am = Um(44771);

    function Dm(mm) {
      return mm.payloadKind === xm.xc.Msgpack ? (0, dm.d)(mm.payload) : void 0
    }

    function Bm(mm, Hm) {
      if (Hm.payloadKind === xm.xc.Bytes || Hm.payloadKind === xm.xc.MsgpackBin) return (0, Am.e)(mm, Hm.payload)
    }

    function Pm(mm) {
      return null !== mm && "object" === typeof mm
    }
  },
  44779: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => hm,
      e: () => bm,
      g: () => am,
      h: () => Fm,
      j: () => lm
    });
    var dm = Um(8570),
      xm = Um(42680);
    const Am = new Map,
      Dm = new Set,
      Bm = new Set;
    let Pm = 0,
      Lm = 0;

    function Fm(mm, Hm) {
      let Um = Am.get(mm);
      return Um || (Um = new Set, Am.set(mm, Um)), Um.add(Hm), () => {
        Um.delete(Hm)
      }
    }

    function hm() {
      return 0 !== Pm
    }

    function bm(mm) {
      return Dm.add(mm), () => {
        Dm.delete(mm)
      }
    }

    function am(mm) {
      return Bm.add(mm), () => {
        Bm.delete(mm)
      }
    }
    const km = "A raw message listener threw";

    function Rm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dm;
      for (const dm of Hm) try {
        dm()
      } catch (Um) {
        mm ? (0, xm.l)(Um, km) : console.error(km, Um)
      }
    }
    const lm = {
      fire: function(mm) {
        if ("connection" === mm.type) {
          const Hm = mm.phase === dm.I.Activated && mm.conn !== Pm && mm.conn > Lm,
            Um = (mm.phase === dm.I.Left || mm.phase === dm.I.Closed) && mm.conn === Pm;
          return void(Hm || Um ? (Pm = Hm ? mm.conn : 0, Rm(!0)) : mm.phase === dm.I.Resumed && 0 !== Pm && mm.conn > Lm && (Pm = mm.conn, Rm(!0, Bm)))
        }
        const Hm = Am.get(mm.BB);
        if (Hm && mm.conn === Pm && 0 !== Pm)
          for (const dm of Hm) try {
            dm(mm)
          } catch (Um) {
            (0, xm.l)(Um, km)
          }
      },
      close: function(mm) {
        Lm = Math.max(Lm, mm, Pm), 0 !== Pm && (Pm = 0, Rm(!1))
      }
    }
  },
  44766: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm,
      e: () => Fm
    });
    const dm = new TextDecoder;

    function xm(mm) {
      const Hm = new Am(mm),
        Um = Hm.value();
      if (Hm.at !== mm.length) throw new Error(`msgpack: ${mm.length-Hm.at} bytes after the value`);
      return Um
    }
    class Am {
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
        const Hm = this.at;
        if (Hm + mm > this.bytes.length) throw new Error(`msgpack: ${mm} bytes past the end at ${Hm}`);
        return this.at = Hm + mm, Hm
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
        const Hm = this.take(8);
        return mm ? this.view.getBigInt64(Hm, !1) : this.view.getBigUint64(Hm, !1)
      }
      str(mm) {
        const Hm = this.take(mm),
          Um = this.bytes;
        if (mm < 16) {
          let xm = "";
          for (let Am = Hm; Am < Hm + mm; Am++) {
            const Dm = Um[Am];
            if (Dm >= 128) return dm.decode(Um.subarray(Hm, Hm + mm));
            xm += String.fromCharCode(Dm)
          }
          return xm
        }
        return dm.decode(Um.subarray(Hm, Hm + mm))
      }
      bin(mm) {
        const Hm = this.take(mm);
        return this.bytes.subarray(Hm, Hm + mm)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(mm) {
        this.enter();
        const Hm = [];
        for (let Um = 0; Um < mm; Um++) Hm.push(this.value());
        return this.depth--, Hm
      }
      map(mm) {
        this.enter();
        const Hm = {};
        for (let Um = 0; Um < mm; Um++) {
          const mm = this.value(),
            Um = this.value();
          Hm["__proto__" === mm ? "__proto_" : String(mm)] = Um
        }
        return this.depth--, Hm
      }
      ext(mm) {
        const Hm = this.view.getInt8(this.take(1)),
          Um = this.take(mm);
        if (0 !== Hm) {
          if (-1 === Hm) {
            if (1 === mm) return new Date(NaN);
            if (4 === mm) return new Date(1e3 * this.view.getUint32(Um, !1));
            if (8 === mm) {
              const mm = this.view.getUint32(Um, !1),
                Hm = mm >>> 2,
                dm = 4294967296 * (3 & mm) + this.view.getUint32(Um + 4, !1);
              return new Date(1e3 * dm + Hm / 1e6)
            }
            if (12 === mm) {
              const mm = this.view.getUint32(Um, !1),
                Hm = 4294967296 * this.view.getInt32(Um + 4, !1) + this.view.getUint32(Um + 8, !1);
              return new Date(1e3 * Hm + mm / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Hm} of ${mm} bytes`)
        }
      }
    }
    const Dm = new TextEncoder,
      Bm = -(2n ** 63n),
      Pm = 2n ** 63n - 1n,
      Lm = 2n ** 64n - 1n;

    function Fm(mm) {
      const Hm = new hm;
      return Hm.value(mm, 0), Hm.bytes()
    }
    class hm {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(mm, Hm) {
        if (Hm > 512) throw new Error("msgpack: nested too deep");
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
              for (const Um of mm) this.value(Um, Hm + 1)
            } else {
              var Um, dm;
              if (Object.getPrototypeOf(mm) !== Object.prototype && null !== Object.getPrototypeOf(mm)) throw new Error(`msgpack: can't encode a ${null!==(Um=null===(dm=mm.constructor)||void 0===dm?void 0:dm.name)&&void 0!==Um?Um:"object"}`);
              {
                const Um = Object.keys(mm);
                this.head(Um.length, 222, 128, 222, 223);
                for (const dm of Um) this.string(dm), this.value(mm[dm], Hm + 1)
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
        const Hm = mm >= Bm && mm <= Pm;
        if (!Hm && (mm < 0n || mm > Lm)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Hm ? 211 : 207), this.room(8), Hm ? this.view.setBigInt64(this.at, mm, !1) : this.view.setBigUint64(this.at, mm, !1), this.at += 8
      }
      string(mm) {
        const Hm = Dm.encode(mm);
        this.head(Hm.length, 217, 160, 218, 219), this.room(Hm.length), this.buf.set(Hm, this.at), this.at += Hm.length
      }
      head(mm, Hm, Um, dm, xm) {
        Um >= 0 && mm < (160 === Um ? 32 : 16) ? this.u8(Um | mm) : Hm !== dm && mm < 256 ? (this.u8(Hm), this.u8(mm)) : mm < 65536 ? (this.u8(dm), this.u16(mm)) : (this.u8(xm), this.u32(mm))
      }
      room(mm) {
        if (this.at + mm <= this.buf.length) return;
        let Hm = 2 * this.buf.length;
        for (; Hm < this.at + mm;) Hm *= 2;
        const Um = new Uint8Array(Hm);
        Um.set(this.buf.subarray(0, this.at)), this.buf = Um, this.view = new DataView(Um.buffer)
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
  44771: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm
    });
    var dm = Um(44753);
    const xm = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class Am {
      constructor(mm) {
        this.buf = mm, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let mm = this.u8(),
          Hm = 127 & mm,
          Um = 128;
        for (; 128 & mm;) {
          if (Um > 2 ** 63) throw new RangeError("avro: varint too long");
          mm = this.u8(), Hm += (127 & mm) * Um, Um *= 128
        }
        return Hm % 2 === 1 ? -(Hm + 1) / 2 : Hm / 2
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
          Hm = this.take(mm),
          Um = Hm + mm;
        if (mm <= 32) {
          let mm = "";
          for (let dm = Hm; dm < Um; dm++) {
            const Am = this.buf[dm];
            if (Am >= 128) return xm.decode(this.buf.subarray(Hm, Um));
            mm += String.fromCharCode(Am)
          }
          return mm
        }
        return xm.decode(this.buf.subarray(Hm, Um))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(mm) {
        const Hm = this.take(mm);
        return this.buf.slice(Hm, Hm + mm)
      }
      index(mm) {
        const Hm = this.long();
        if (!(Hm >= 0 && Hm < mm)) throw new RangeError(`avro: index ${Hm} of ${mm}`);
        return Hm
      }
      ih(mm) {
        const Hm = [];
        for (let Um = this.long(); 0 !== Um; Um = this.long()) {
          Um = this.block(Um);
          for (let dm = 0; dm < Um; dm++) Hm.push(mm(this))
        }
        return Hm
      }
      map(mm) {
        const Hm = {};
        for (let Um = this.long(); 0 !== Um; Um = this.long()) {
          Um = this.block(Um);
          for (let dm = 0; dm < Um; dm++) {
            Hm[this.str()] = mm(this)
          }
        }
        return Hm
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(mm) {
        let Hm = mm;
        if (Hm < 0 && (Hm = -Hm, this.long()), Hm > this.buf.length - this.at) throw new RangeError(`avro: block of ${Hm} items in ${this.buf.length-this.at} bytes`);
        return Hm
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
        const Hm = this.at;
        if (mm > this.buf.length - Hm) throw new RangeError("avro: truncated");
        return this.at = Hm + mm, Hm
      }
    }

    function Dm(mm, Hm) {
      const Um = new Am(Hm),
        xm = (0, dm.mb)(mm, Um);
      return Um.end(), xm
    }
  },
  44753: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Lm,
      B: () => Dm,
      F: () => tm,
      G: () => xm,
      H: () => Bm,
      L: () => am,
      P: () => cm,
      R: () => qm,
      T: () => Km,
      U: () => Fm,
      X: () => hm,
      Z: () => Xm,
      _: () => km,
      cb: () => sm,
      d: () => Mm,
      g: () => lm,
      gb: () => Rm,
      jb: () => Pm,
      k: () => Im,
      l: () => Nm,
      m: () => Qm,
      mb: () => jm,
      p: () => dm,
      t: () => Am,
      x: () => pm,
      z: () => bm
    });
    const dm = 2,
      xm = 12,
      Am = 27,
      Dm = 40,
      Bm = 52,
      Pm = 59,
      Lm = 63,
      Fm = 83,
      hm = 84,
      bm = 89,
      am = 91,
      km = 93,
      Rm = 94,
      lm = 95,
      Im = 97,
      Nm = 101,
      sm = 102,
      pm = 73,
      Mm = 16,
      Km = 86,
      Qm = 60,
      qm = 17,
      cm = 56,
      Xm = 100,
      tm = 81;

    function jm(mm, Hm) {
      switch (mm) {
        case dm:
          return function(mm) {
            return {
              wU: Gm(mm),
              Hd: mm.float(),
              Ud: mm.long()
            }
          }(Hm);
        case xm:
          return function(mm) {
            return {
              hx: zm(mm),
              bx: zm(mm)
            }
          }(Hm);
        case Am:
          return function(mm) {
            return {
              Fm: mm.bool(),
              hm: zm(mm)
            }
          }(Hm);
        case Dm:
          return Hm.str();
        case Bm:
          return function(mm) {
            return {
              id: mm.long(),
              Kx: BH(mm)
            }
          }(Hm);
        case Pm:
          return function(mm) {
            return {
              Gd: zm(mm),
              wd: LH(mm)
            }
          }(Hm);
        case Lm:
          return Hm.str();
        case Fm:
        case hm:
          return Hm.long();
        case bm:
          return function(mm) {
            return {
              oD: mm.long(),
              zD: mm.bool(),
              JD: mm.float()
            }
          }(Hm);
        case am:
          return Hm.long();
        case km:
          return function(mm) {
            return {
              SA: mm.bool(),
              rA: bH(mm)
            }
          }(Hm);
        case Rm:
          return function(mm) {
            return {
              id: mm.str(),
              position: hH(mm),
              Ix: aH(mm),
              style: rm(mm),
              Mx: mm.bool()
            }
          }(Hm);
        case lm:
          return function(mm) {
            return {
              id: zm(mm)
            }
          }(Hm);
        case Im:
          return function(mm) {
            return {
              Ad: mm.long(),
              Dd: mm.str(),
              Bd: AH(mm),
              Pd: AH(mm),
              Ld: zm(mm),
              Fd: zm(mm),
              hd: zm(mm),
              bd: zm(mm),
              kd: zm(mm),
              Rd: AH(mm),
              ld: AH(mm),
              Id: zm(mm),
              Nd: zm(mm),
              sd: zm(mm)
            }
          }(Hm);
        case Nm:
          return Hm.str();
        case sm:
          return Hm.long();
        case pm:
          return function(mm) {
            return {
              BD: mm.long(),
              PD: mm.str(),
              LD: mm.float()
            }
          }(Hm);
        case Mm:
          return function(mm) {
            return {
              gA: mm.bool(),
              yA: zm(mm),
              EA: mm.str(),
              VA: RH(mm),
              WA: RH(mm),
              OA: mm.bool(),
              GA: mm.long(),
              wA: lH(mm)
            }
          }(Hm);
        case Km:
          return function(mm) {
            return {
              Lm: zm(mm)
            }
          }(Hm);
        case Qm:
          return function(mm) {
            return {
              hU: mm.str(),
              bU: mm.str(),
              aU: IH(mm),
              kU: mm.str(),
              RU: im(mm),
              lU: mm.float()
            }
          }(Hm);
        case qm:
          return function(mm) {
            return {
              hU: mm.str(),
              bU: mm.str(),
              aU: IH(mm)
            }
          }(Hm);
        case cm:
          return function(mm) {
            return mm.ih(NH)
          }(Hm);
        case Xm:
          return function(mm) {
            return {
              RD: pH(mm),
              MD: Em(mm)
            }
          }(Hm);
        case tm:
          return function(mm) {
            return {
              DH: mm.bool(),
              BH: zm(mm),
              PH: KH(mm),
              hH: SH(mm),
              mU: mm.bool()
            }
          }(Hm);
        default:
          throw new Error(`no reader for to-client message ${mm}`)
      }
    }

    function Zm(mm) {
      return {
        entityName: mm.str()
      }
    }

    function Cm(mm) {
      const Hm = mm.index(4);
      return 0 === Hm ? mm.str() : 1 === Hm ? mm.long() : 2 === Hm ? mm.bool() : Zm(mm)
    }

    function nm(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return mm.map(Cm)
      }(mm)
    }

    function om(mm) {
      return {
        translationKey: mm.str(),
        params: nm(mm)
      }
    }

    function zm(mm) {
      return 0 === mm.index(2) ? null : mm.str()
    }

    function Jm(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          color: zm(mm),
          colour: zm(mm),
          fontSize: zm(mm)
        }
      }(mm)
    }

    function um(mm) {
      return {
        icon: mm.str(),
        style: Jm(mm)
      }
    }

    function Tm(mm) {
      const Hm = mm.index(3);
      return 0 === Hm ? {
        string: mm.str()
      } : 1 === Hm ? {
        styledEntityName: Zm(mm)
      } : {
        styledTranslatedText: om(mm)
      }
    }

    function em(mm) {
      const Hm = mm.index(3);
      return 0 === Hm ? null : 1 === Hm ? mm.str() : mm.long()
    }

    function Sm(mm) {
      return 0 === mm.index(2) ? null : mm.float()
    }

    function rm(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          color: zm(mm),
          colour: zm(mm),
          fontWeight: em(mm),
          fontStyle: zm(mm),
          fontSize: zm(mm),
          opacity: Sm(mm)
        }
      }(mm)
    }

    function gm(mm) {
      return {
        str: Tm(mm),
        style: rm(mm),
        clickableUrl: zm(mm)
      }
    }

    function ym(mm) {
      return mm.str()
    }

    function Em(mm) {
      return mm.ih(ym)
    }

    function Vm(mm) {
      return 0 === mm.index(2) ? null : Em(mm)
    }

    function Wm(mm) {
      return {
        type: mm.str(),
        progress: mm.float(),
        width: zm(mm),
        height: zm(mm),
        colours: Vm(mm),
        backgroundColour: zm(mm)
      }
    }

    function Om(mm) {
      return {
        type: mm.str(),
        action: mm.str(),
        style: rm(mm)
      }
    }

    function fm(mm) {
      const Hm = mm.index(7);
      return 0 === Hm ? {
        string: mm.str()
      } : 1 === Hm ? {
        entityName: Zm(mm)
      } : 2 === Hm ? {
        translatedText: om(mm)
      } : 3 === Hm ? {
        styledIcon: um(mm)
      } : 4 === Hm ? {
        YU: gm(mm)
      } : 5 === Hm ? {
        styledProgressBar: Wm(mm)
      } : {
        styledKeyBinding: Om(mm)
      }
    }

    function Gm(mm) {
      return mm.ih(fm)
    }
    const wm = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function Ym(mm) {
      return wm[mm.index(5)]
    }

    function im(mm) {
      return 0 === mm.index(2) ? null : mm.double()
    }

    function mH(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          Xx: im(mm),
          jx: mm.double(),
          Zx: mm.double(),
          Cx: mm.bool(),
          description: Gm(mm),
          nx: mm.str(),
          scale: im(mm),
          rotation: im(mm)
        }
      }(mm)
    }

    function HH(mm) {
      return 0 === mm.index(2) ? null : mm.bool()
    }

    function UH(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          zx: mm.double(),
          icon: mm.str(),
          label: Gm(mm),
          Jx: mm.bool(),
          scale: im(mm),
          rotation: im(mm),
          ux: HH(mm)
        }
      }(mm)
    }

    function dH(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          Xx: im(mm),
          Sx: mm.double(),
          gx: mm.double(),
          yx: mm.double(),
          gravity: mm.double(),
          Ex: mm.double(),
          Vx: mm.double(),
          Wx: mm.double(),
          Cx: mm.bool(),
          description: Gm(mm),
          icon: zm(mm)
        }
      }(mm)
    }

    function xH(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          speed: mm.double(),
          Gx: mm.double(),
          label: Gm(mm),
          icon: zm(mm),
          scale: im(mm),
          rotation: im(mm)
        }
      }(mm)
    }

    function AH(mm) {
      return 0 === mm.index(2) ? null : mm.long()
    }

    function DH(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          Yx: mm.long(),
          ix: mm.double(),
          mA: mm.double(),
          HA: AH(mm),
          label: Gm(mm),
          icon: zm(mm)
        }
      }(mm)
    }

    function BH(mm) {
      return {
        type: Ym(mm),
        progressBar: mH(mm),
        timedClick: UH(mm),
        gravityBar: dH(mm),
        precisionBar: xH(mm),
        rhythmClick: DH(mm)
      }
    }
    const PH = ["playerGone", "rateLimited"];

    function LH(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return PH[mm.index(2)]
      }(mm)
    }

    function FH(mm) {
      return mm.float()
    }

    function hH(mm) {
      return mm.ih(FH)
    }

    function bH(mm) {
      return 0 === mm.index(2) ? null : hH(mm)
    }

    function aH(mm) {
      return 0 === mm.index(2) ? null : Gm(mm)
    }

    function kH(mm) {
      return mm.long()
    }

    function RH(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return mm.ih(kH)
      }(mm)
    }

    function lH(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          UU: mm.str(),
          PU: mm.long()
        }
      }(mm)
    }

    function IH(mm) {
      const Hm = mm.index(3);
      return 0 === Hm ? null : 1 === Hm ? mm.str() : om(mm)
    }

    function NH(mm) {
      return {
        mx: mm.str(),
        Hx: mm.str(),
        Ux: mm.str()
      }
    }

    function sH(mm) {
      return {
        lD: mm.str(),
        ND: zm(mm),
        sD: zm(mm),
        pD: Em(mm)
      }
    }

    function pH(mm) {
      return mm.ih(sH)
    }

    function MH(mm) {
      return {
        FH: mm.str(),
        x: mm.long(),
        y: mm.long(),
        z: mm.long()
      }
    }

    function KH(mm) {
      return mm.ih(MH)
    }

    function QH(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          nH: mm.float(),
          oH: mm.long(),
          zH: mm.long()
        }
      }(mm)
    }

    function qH(mm) {
      return {
        blockName: mm.str(),
        qH: mm.bool(),
        cH: mm.bool(),
        vH: mm.bool(),
        XH: mm.float(),
        tH: mm.float(),
        jH: mm.long(),
        ZH: QH(mm)
      }
    }

    function cH(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return mm.ih(qH)
      }(mm)
    }

    function vH(mm) {
      return {
        pH: mm.str(),
        KH: cH(mm)
      }
    }

    function XH(mm) {
      return {
        blockName: mm.str(),
        frequency: mm.float()
      }
    }

    function tH(mm) {
      return mm.ih(XH)
    }

    function jH(mm) {
      return {
        TH: mm.str(),
        eH: mm.str(),
        frequency: mm.float(),
        SH: tH(mm)
      }
    }

    function ZH(mm) {
      return mm.ih(jH)
    }

    function CH(mm) {
      return {
        blockName: mm.str(),
        radius: mm.long(),
        EH: mm.long(),
        kH: mm.long(),
        RH: mm.long(),
        VH: mm.float()
      }
    }

    function nH(mm) {
      return mm.ih(CH)
    }

    function oH(mm) {
      return {
        kH: mm.long(),
        RH: mm.long(),
        lH: mm.long(),
        IH: mm.bool(),
        NH: vH(mm),
        JH: ZH(mm),
        gH: nH(mm)
      }
    }

    function zH(mm) {
      return mm.ih(oH)
    }

    function JH(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          name: mm.str(),
          GH: zm(mm)
        }
      }(mm)
    }

    function uH(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          terrain: JH(mm),
          wH: nH(mm)
        }
      }(mm)
    }

    function TH(mm) {
      return {
        x: mm.long(),
        z: mm.long()
      }
    }

    function eH(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return mm.ih(TH)
      }(mm)
    }

    function SH(mm) {
      return 0 === mm.index(2) ? null : function(mm) {
        return {
          layers: zH(mm),
          WH: uH(mm),
          YH: eH(mm)
        }
      }(mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);