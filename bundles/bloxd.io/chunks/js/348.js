export const id = 348;
export const ids = [348];
export const modules = {
  44471: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ww,
      d: () => Ow,
      f: () => vw
    });
    var sw = xw(44478),
      Kw = xw(8524),
      ow = xw(44480);

    function vw(ww) {
      return ww.payloadKind === Kw.Cc.Msgpack ? (0, sw.c)(ww.payload) : void 0
    }

    function Ow(ww, dw) {
      if (dw.payloadKind === Kw.Cc.Bytes || dw.payloadKind === Kw.Cc.MsgpackBin) return (0, ow.d)(ww, dw.payload)
    }

    function Ww(ww) {
      return null !== ww && "object" === typeof ww
    }
  },
  44487: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Hw,
      h: () => bw,
      j: () => mw,
      l: () => Cw,
      o: () => tw
    });
    var sw = xw(8524),
      Kw = xw(42417);
    const ow = new Map,
      vw = new Set,
      Ow = new Set;
    let Ww = 0,
      Sw = 0;

    function Cw(ww, dw) {
      let xw = ow.get(ww);
      return xw || (xw = new Set, ow.set(ww, xw)), xw.add(dw), () => {
        xw.delete(dw)
      }
    }

    function Hw() {
      return 0 !== Ww
    }

    function bw(ww) {
      return vw.add(ww), () => {
        vw.delete(ww)
      }
    }

    function mw(ww) {
      return Ow.add(ww), () => {
        Ow.delete(ww)
      }
    }
    const Dw = "A raw message listener threw";

    function Yw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vw;
      for (const sw of dw) try {
        sw()
      } catch (xw) {
        ww ? (0, Kw.q)(xw, Dw) : console.error(Dw, xw)
      }
    }
    const tw = {
      fire: function(ww) {
        if ("connection" === ww.type) {
          const dw = ww.phase === sw.U.Activated && ww.conn !== Ww && ww.conn > Sw,
            xw = (ww.phase === sw.U.Left || ww.phase === sw.U.Closed) && ww.conn === Ww;
          return void(dw || xw ? (Ww = dw ? ww.conn : 0, Yw(!0)) : ww.phase === sw.U.Resumed && 0 !== Ww && ww.conn > Sw && (Ww = ww.conn, Yw(!0, Ow)))
        }
        const dw = ow.get(ww.yO);
        if (dw && ww.conn === Ww && 0 !== Ww)
          for (const sw of dw) try {
            sw(ww)
          } catch (xw) {
            (0, Kw.q)(xw, Dw)
          }
      },
      close: function(ww) {
        Sw = Math.max(Sw, ww, Ww), 0 !== Ww && (Ww = 0, Yw(!1))
      }
    }
  },
  44478: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      g: () => Cw
    });
    const sw = new TextDecoder;

    function Kw(ww) {
      const dw = new ow(ww),
        xw = dw.value();
      if (dw.at !== ww.length) throw new Error(`msgpack: ${ww.length-dw.at} bytes after the value`);
      return xw
    }
    class ow {
      constructor(ww) {
        this.bytes = ww, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(ww.buffer, ww.byteOffset, ww.byteLength)
      }
      value() {
        const ww = this.u8();
        if (ww <= 127) return ww;
        if (ww >= 224) return ww - 256;
        if (ww >= 128 && ww <= 143) return this.map(15 & ww);
        if (ww >= 144 && ww <= 159) return this.array(15 & ww);
        if (ww >= 160 && ww <= 191) return this.str(31 & ww);
        switch (ww) {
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
            throw new Error(`msgpack: unknown byte 0x${ww.toString(16)} at ${this.at-1}`)
        }
      }
      take(ww) {
        const dw = this.at;
        if (dw + ww > this.bytes.length) throw new Error(`msgpack: ${ww} bytes past the end at ${dw}`);
        return this.at = dw + ww, dw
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
      int64(ww) {
        const dw = this.take(8);
        return ww ? this.view.getBigInt64(dw, !1) : this.view.getBigUint64(dw, !1)
      }
      str(ww) {
        const dw = this.take(ww),
          xw = this.bytes;
        if (ww < 16) {
          let Kw = "";
          for (let ow = dw; ow < dw + ww; ow++) {
            const vw = xw[ow];
            if (vw >= 128) return sw.decode(xw.subarray(dw, dw + ww));
            Kw += String.fromCharCode(vw)
          }
          return Kw
        }
        return sw.decode(xw.subarray(dw, dw + ww))
      }
      bin(ww) {
        const dw = this.take(ww);
        return this.bytes.subarray(dw, dw + ww)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ww) {
        this.enter();
        const dw = [];
        for (let xw = 0; xw < ww; xw++) dw.push(this.value());
        return this.depth--, dw
      }
      map(ww) {
        this.enter();
        const dw = {};
        for (let xw = 0; xw < ww; xw++) {
          const ww = this.value(),
            xw = this.value();
          dw["__proto__" === ww ? "__proto_" : String(ww)] = xw
        }
        return this.depth--, dw
      }
      ext(ww) {
        const dw = this.view.getInt8(this.take(1)),
          xw = this.take(ww);
        if (0 !== dw) {
          if (-1 === dw) {
            if (1 === ww) return new Date(NaN);
            if (4 === ww) return new Date(1e3 * this.view.getUint32(xw, !1));
            if (8 === ww) {
              const ww = this.view.getUint32(xw, !1),
                dw = ww >>> 2,
                sw = 4294967296 * (3 & ww) + this.view.getUint32(xw + 4, !1);
              return new Date(1e3 * sw + dw / 1e6)
            }
            if (12 === ww) {
              const ww = this.view.getUint32(xw, !1),
                dw = 4294967296 * this.view.getInt32(xw + 4, !1) + this.view.getUint32(xw + 8, !1);
              return new Date(1e3 * dw + ww / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${dw} of ${ww} bytes`)
        }
      }
    }
    const vw = new TextEncoder,
      Ow = -(2n ** 63n),
      Ww = 2n ** 63n - 1n,
      Sw = 2n ** 64n - 1n;

    function Cw(ww) {
      const dw = new Hw;
      return dw.value(ww, 0), dw.bytes()
    }
    class Hw {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ww, dw) {
        if (dw > 512) throw new Error("msgpack: nested too deep");
        switch (typeof ww) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(ww ? 195 : 194);
          case "number":
            return void this.number(ww);
          case "bigint":
            return void this.bigint(ww);
          case "string":
            return void this.string(ww);
          case "object":
            if (null === ww) this.u8(192);
            else if (ww instanceof Uint8Array) this.head(ww.length, 196, -1, 197, 198), this.room(ww.length), this.buf.set(ww, this.at), this.at += ww.length;
            else if (Array.isArray(ww)) {
              this.head(ww.length, 220, 144, 220, 221);
              for (const xw of ww) this.value(xw, dw + 1)
            } else {
              var xw, sw;
              if (Object.getPrototypeOf(ww) !== Object.prototype && null !== Object.getPrototypeOf(ww)) throw new Error(`msgpack: can't encode a ${null!==(xw=null===(sw=ww.constructor)||void 0===sw?void 0:sw.name)&&void 0!==xw?xw:"object"}`);
              {
                const xw = Object.keys(ww);
                this.head(xw.length, 222, 128, 222, 223);
                for (const sw of xw) this.string(sw), this.value(ww[sw], dw + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof ww)
        }
      }
      number(ww) {
        Number.isInteger(ww) && ww >= -2147483648 && ww <= 4294967295 ? ww >= 0 ? ww < 128 ? this.u8(ww) : ww < 256 ? (this.u8(204), this.u8(ww)) : ww < 65536 ? (this.u8(205), this.u16(ww)) : (this.u8(206), this.u32(ww)) : ww >= -32 ? this.u8(ww + 256) : ww >= -128 ? (this.u8(208), this.u8(ww + 256)) : ww >= -32768 ? (this.u8(209), this.u16(ww + 65536)) : (this.u8(210), this.u32(ww >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, ww, !1), this.at += 8)
      }
      bigint(ww) {
        const dw = ww >= Ow && ww <= Ww;
        if (!dw && (ww < 0n || ww > Sw)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(dw ? 211 : 207), this.room(8), dw ? this.view.setBigInt64(this.at, ww, !1) : this.view.setBigUint64(this.at, ww, !1), this.at += 8
      }
      string(ww) {
        const dw = vw.encode(ww);
        this.head(dw.length, 217, 160, 218, 219), this.room(dw.length), this.buf.set(dw, this.at), this.at += dw.length
      }
      head(ww, dw, xw, sw, Kw) {
        xw >= 0 && ww < (160 === xw ? 32 : 16) ? this.u8(xw | ww) : dw !== sw && ww < 256 ? (this.u8(dw), this.u8(ww)) : ww < 65536 ? (this.u8(sw), this.u16(ww)) : (this.u8(Kw), this.u32(ww))
      }
      room(ww) {
        if (this.at + ww <= this.buf.length) return;
        let dw = 2 * this.buf.length;
        for (; dw < this.at + ww;) dw *= 2;
        const xw = new Uint8Array(dw);
        xw.set(this.buf.subarray(0, this.at)), this.buf = xw, this.view = new DataView(xw.buffer)
      }
      u8(ww) {
        this.room(1), this.buf[this.at++] = ww
      }
      u16(ww) {
        this.room(2), this.view.setUint16(this.at, ww, !1), this.at += 2
      }
      u32(ww) {
        this.room(4), this.view.setUint32(this.at, ww, !1), this.at += 4
      }
    }
  },
  44480: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw
    });
    var sw = xw(44466);
    const Kw = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class ow {
      constructor(ww) {
        this.buf = ww, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let ww = this.u8(),
          dw = 127 & ww,
          xw = 128;
        for (; 128 & ww;) {
          if (xw > 2 ** 63) throw new RangeError("avro: varint too long");
          ww = this.u8(), dw += (127 & ww) * xw, xw *= 128
        }
        return dw % 2 === 1 ? -(dw + 1) / 2 : dw / 2
      }
      float() {
        const ww = this.take(4);
        return this.floats().getFloat32(ww, !0)
      }
      double() {
        const ww = this.take(8);
        return this.floats().getFloat64(ww, !0)
      }
      str() {
        const ww = this.size(),
          dw = this.take(ww),
          xw = dw + ww;
        if (ww <= 32) {
          let ww = "";
          for (let sw = dw; sw < xw; sw++) {
            const ow = this.buf[sw];
            if (ow >= 128) return Kw.decode(this.buf.subarray(dw, xw));
            ww += String.fromCharCode(ow)
          }
          return ww
        }
        return Kw.decode(this.buf.subarray(dw, xw))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(ww) {
        const dw = this.take(ww);
        return this.buf.slice(dw, dw + ww)
      }
      index(ww) {
        const dw = this.long();
        if (!(dw >= 0 && dw < ww)) throw new RangeError(`avro: index ${dw} of ${ww}`);
        return dw
      }
      Pb(ww) {
        const dw = [];
        for (let xw = this.long(); 0 !== xw; xw = this.long()) {
          xw = this.block(xw);
          for (let sw = 0; sw < xw; sw++) dw.push(ww(this))
        }
        return dw
      }
      map(ww) {
        const dw = {};
        for (let xw = this.long(); 0 !== xw; xw = this.long()) {
          xw = this.block(xw);
          for (let sw = 0; sw < xw; sw++) {
            dw[this.str()] = ww(this)
          }
        }
        return dw
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(ww) {
        let dw = ww;
        if (dw < 0 && (dw = -dw, this.long()), dw > this.buf.length - this.at) throw new RangeError(`avro: block of ${dw} items in ${this.buf.length-this.at} bytes`);
        return dw
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const ww = this.long();
        if (ww < 0) throw new RangeError(`avro: length ${ww}`);
        return ww
      }
      u8() {
        const ww = this.buf[this.at];
        if (void 0 === ww) throw new RangeError("avro: truncated");
        return this.at++, ww
      }
      take(ww) {
        const dw = this.at;
        if (ww > this.buf.length - dw) throw new RangeError("avro: truncated");
        return this.at = dw + ww, dw
      }
    }

    function vw(ww, dw) {
      const xw = new ow(dw),
        Kw = (0, sw.kb)(ww, xw);
      return xw.end(), Kw
    }
  },
  44466: (ww, dw, xw) => {
    xw.d(dw, {
      A: () => pw,
      E: () => Kw,
      H: () => Ow,
      I: () => mw,
      K: () => fw,
      M: () => Ew,
      Q: () => Pw,
      S: () => Cw,
      V: () => Hw,
      Z: () => Jw,
      ab: () => Dw,
      b: () => Nw,
      bb: () => Vw,
      d: () => tw,
      db: () => Yw,
      e: () => Mw,
      f: () => nw,
      hb: () => Ww,
      i: () => yw,
      kb: () => Tw,
      m: () => sw,
      o: () => ow,
      s: () => Iw,
      t: () => bw,
      x: () => Sw,
      y: () => vw
    });
    const sw = 2,
      Kw = 12,
      ow = 27,
      vw = 40,
      Ow = 52,
      Ww = 59,
      Sw = 63,
      Cw = 83,
      Hw = 84,
      bw = 89,
      mw = 91,
      Dw = 93,
      Yw = 94,
      tw = 95,
      Mw = 97,
      nw = 101,
      Vw = 102,
      Iw = 73,
      Nw = 16,
      Pw = 86,
      yw = 60,
      Ew = 17,
      fw = 56,
      Jw = 100,
      pw = 81;

    function Tw(ww, dw) {
      switch (ww) {
        case sw:
          return function(ww) {
            return {
              Ss: Xw(ww),
              bs: ww.float(),
              Ds: ww.long()
            }
          }(dw);
        case Kw:
          return function(ww) {
            return {
              JK: jw(ww),
              pK: jw(ww)
            }
          }(dw);
        case ow:
          return function(ww) {
            return {
              Hw: ww.bool(),
              bw: jw(ww)
            }
          }(dw);
        case vw:
          return dw.str();
        case Ow:
          return function(ww) {
            return {
              id: ww.long(),
              hK: Od(ww)
            }
          }(dw);
        case Ww:
          return function(ww) {
            return {
              YK: jw(ww),
              tK: Sd(ww)
            }
          }(dw);
        case Sw:
          return dw.str();
        case Cw:
        case Hw:
          return dw.long();
        case bw:
          return function(ww) {
            return {
              Bv: ww.long(),
              Lv: ww.bool(),
              gv: ww.float()
            }
          }(dw);
        case mw:
          return dw.long();
        case Dw:
          return function(ww) {
            return {
              Ov: ww.bool(),
              Wv: bd(ww)
            }
          }(dw);
        case Yw:
          return function(ww) {
            return {
              id: ww.str(),
              position: Hd(ww),
              aK: md(ww),
              style: kw(ww),
              jK: ww.bool()
            }
          }(dw);
        case tw:
          return function(ww) {
            return {
              id: jw(ww)
            }
          }(dw);
        case Mw:
          return function(ww) {
            return {
              Ms: ww.long(),
              Vs: ww.str(),
              Is: od(ww),
              Ns: od(ww),
              Ps: jw(ww),
              ys: jw(ww),
              Es: jw(ww),
              ps: jw(ww),
              Ts: jw(ww),
              Us: od(ww),
              hs: od(ww),
              qs: jw(ww),
              rs: jw(ww),
              ls: jw(ww)
            }
          }(dw);
        case nw:
          return dw.str();
        case Vw:
          return dw.long();
        case Iw:
          return function(ww) {
            return {
              Ev: ww.long(),
              fv: ww.str(),
              Jv: ww.float()
            }
          }(dw);
        case Nw:
          return function(ww) {
            return {
              Sv: ww.bool(),
              Cv: jw(ww),
              Hv: ww.str(),
              bv: Yd(ww),
              mv: Yd(ww),
              Dv: ww.bool(),
              Yv: ww.long(),
              tv: td(ww)
            }
          }(dw);
        case Pw:
          return function(ww) {
            return {
              Cw: jw(ww)
            }
          }(dw);
        case yw:
          return function(ww) {
            return {
              Mx: ww.str(),
              nx: ww.str(),
              Vx: cd(ww),
              Ix: ww.str(),
              Nx: gw(ww),
              Px: ww.float()
            }
          }(dw);
        case Ew:
          return function(ww) {
            return {
              Mx: ww.str(),
              nx: ww.str(),
              Vx: cd(ww)
            }
          }(dw);
        case fw:
          return function(ww) {
            return ww.Pb(Md)
          }(dw);
        case Jw:
          return function(ww) {
            return {
              av: Vd(ww),
              uv: zw(ww)
            }
          }(dw);
        case pw:
          return function(ww) {
            return {
              od: ww.bool(),
              vd: jw(ww),
              Od: Nd(ww),
              Sd: Qd(ww),
              ox: ww.bool()
            }
          }(dw);
        default:
          throw new Error(`no reader for to-client message ${ww}`)
      }
    }

    function Uw(ww) {
      return {
        entityName: ww.str()
      }
    }

    function iw(ww) {
      const dw = ww.index(4);
      return 0 === dw ? ww.str() : 1 === dw ? ww.long() : 2 === dw ? ww.bool() : Uw(ww)
    }

    function aw(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return ww.map(iw)
      }(ww)
    }

    function Aw(ww) {
      return {
        translationKey: ww.str(),
        params: aw(ww)
      }
    }

    function jw(ww) {
      return 0 === ww.index(2) ? null : ww.str()
    }

    function hw(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          color: jw(ww),
          colour: jw(ww),
          fontSize: jw(ww)
        }
      }(ww)
    }

    function qw(ww) {
      return {
        icon: ww.str(),
        style: hw(ww)
      }
    }

    function uw(ww) {
      const dw = ww.index(3);
      return 0 === dw ? {
        string: ww.str()
      } : 1 === dw ? {
        styledEntityName: Uw(ww)
      } : {
        styledTranslatedText: Aw(ww)
      }
    }

    function rw(ww) {
      const dw = ww.index(3);
      return 0 === dw ? null : 1 === dw ? ww.str() : ww.long()
    }

    function lw(ww) {
      return 0 === ww.index(2) ? null : ww.float()
    }

    function kw(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          color: jw(ww),
          colour: jw(ww),
          fontWeight: rw(ww),
          fontStyle: jw(ww),
          fontSize: jw(ww),
          opacity: lw(ww)
        }
      }(ww)
    }

    function Qw(ww) {
      return {
        str: uw(ww),
        style: kw(ww),
        clickableUrl: jw(ww)
      }
    }

    function Rw(ww) {
      return ww.str()
    }

    function zw(ww) {
      return ww.Pb(Rw)
    }

    function ew(ww) {
      return 0 === ww.index(2) ? null : zw(ww)
    }

    function Gw(ww) {
      return {
        type: ww.str(),
        progress: ww.float(),
        width: jw(ww),
        height: jw(ww),
        colours: ew(ww),
        backgroundColour: jw(ww)
      }
    }

    function Fw(ww) {
      return {
        type: ww.str(),
        action: ww.str(),
        style: kw(ww)
      }
    }

    function Zw(ww) {
      const dw = ww.index(7);
      return 0 === dw ? {
        string: ww.str()
      } : 1 === dw ? {
        entityName: Uw(ww)
      } : 2 === dw ? {
        translatedText: Aw(ww)
      } : 3 === dw ? {
        styledIcon: qw(ww)
      } : 4 === dw ? {
        Cs: Qw(ww)
      } : 5 === dw ? {
        styledProgressBar: Gw(ww)
      } : {
        styledKeyBinding: Fw(ww)
      }
    }

    function Xw(ww) {
      return ww.Pb(Zw)
    }
    const Bw = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function Lw(ww) {
      return Bw[ww.index(5)]
    }

    function gw(ww) {
      return 0 === ww.index(2) ? null : ww.double()
    }

    function wd(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          lK: gw(ww),
          kK: ww.double(),
          QK: ww.double(),
          RK: ww.bool(),
          description: Xw(ww),
          zK: ww.str(),
          scale: gw(ww),
          rotation: gw(ww)
        }
      }(ww)
    }

    function dd(ww) {
      return 0 === ww.index(2) ? null : ww.bool()
    }

    function xd(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          GK: ww.double(),
          icon: ww.str(),
          label: Xw(ww),
          FK: ww.bool(),
          scale: gw(ww),
          rotation: gw(ww),
          ZK: dd(ww)
        }
      }(ww)
    }

    function sd(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          lK: gw(ww),
          BK: ww.double(),
          LK: ww.double(),
          gK: ww.double(),
          gravity: ww.double(),
          wo: ww.double(),
          xo: ww.double(),
          Ko: ww.double(),
          RK: ww.bool(),
          description: Xw(ww),
          icon: jw(ww)
        }
      }(ww)
    }

    function Kd(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          speed: ww.double(),
          vo: ww.double(),
          label: Xw(ww),
          icon: jw(ww),
          scale: gw(ww),
          rotation: gw(ww)
        }
      }(ww)
    }

    function od(ww) {
      return 0 === ww.index(2) ? null : ww.long()
    }

    function vd(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          Wo: ww.long(),
          Co: ww.double(),
          Ho: ww.double(),
          bo: od(ww),
          label: Xw(ww),
          icon: jw(ww)
        }
      }(ww)
    }

    function Od(ww) {
      return {
        type: Lw(ww),
        progressBar: wd(ww),
        timedClick: xd(ww),
        gravityBar: sd(ww),
        precisionBar: Kd(ww),
        rhythmClick: vd(ww)
      }
    }
    const Wd = ["playerGone", "rateLimited"];

    function Sd(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return Wd[ww.index(2)]
      }(ww)
    }

    function Cd(ww) {
      return ww.float()
    }

    function Hd(ww) {
      return ww.Pb(Cd)
    }

    function bd(ww) {
      return 0 === ww.index(2) ? null : Hd(ww)
    }

    function md(ww) {
      return 0 === ww.index(2) ? null : Xw(ww)
    }

    function Dd(ww) {
      return ww.long()
    }

    function Yd(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return ww.Pb(Dd)
      }(ww)
    }

    function td(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          Ox: ww.str(),
          mx: ww.long()
        }
      }(ww)
    }

    function cd(ww) {
      const dw = ww.index(3);
      return 0 === dw ? null : 1 === dw ? ww.str() : Aw(ww)
    }

    function Md(ww) {
      return {
        MK: ww.str(),
        nK: ww.str(),
        VK: ww.str()
      }
    }

    function nd(ww) {
      return {
        Av: ww.str(),
        jv: jw(ww),
        hv: jw(ww),
        qv: zw(ww)
      }
    }

    function Vd(ww) {
      return ww.Pb(nd)
    }

    function Id(ww) {
      return {
        Wd: ww.str(),
        x: ww.long(),
        y: ww.long(),
        z: ww.long()
      }
    }

    function Nd(ww) {
      return ww.Pb(Id)
    }

    function Pd(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          jd: ww.float(),
          hd: ww.long(),
          qd: ww.long()
        }
      }(ww)
    }

    function yd(ww) {
      return {
        blockName: ww.str(),
        yd: ww.bool(),
        Ed: ww.bool(),
        fd: ww.bool(),
        Jd: ww.float(),
        pd: ww.float(),
        Td: ww.long(),
        Ud: Pd(ww)
      }
    }

    function Ed(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return ww.Pb(yd)
      }(ww)
    }

    function fd(ww) {
      return {
        Id: ww.str(),
        Nd: Ed(ww)
      }
    }

    function Jd(ww) {
      return {
        blockName: ww.str(),
        frequency: ww.float()
      }
    }

    function pd(ww) {
      return ww.Pb(Jd)
    }

    function Td(ww) {
      return {
        ld: ww.str(),
        kd: ww.str(),
        frequency: ww.float(),
        Qd: pd(ww)
      }
    }

    function Ud(ww) {
      return ww.Pb(Td)
    }

    function Ad(ww) {
      return {
        blockName: ww.str(),
        radius: ww.long(),
        Gd: ww.long(),
        bd: ww.long(),
        Dd: ww.long(),
        Fd: ww.float()
      }
    }

    function jd(ww) {
      return ww.Pb(Ad)
    }

    function hd(ww) {
      return {
        bd: ww.long(),
        Dd: ww.long(),
        Yd: ww.long(),
        Md: ww.bool(),
        nd: fd(ww),
        ud: Ud(ww),
        zd: jd(ww)
      }
    }

    function qd(ww) {
      return ww.Pb(hd)
    }

    function ud(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          name: ww.str(),
          Ld: jw(ww)
        }
      }(ww)
    }

    function rd(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          terrain: ud(ww),
          gd: jd(ww)
        }
      }(ww)
    }

    function ld(ww) {
      return {
        x: ww.long(),
        z: ww.long()
      }
    }

    function kd(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return ww.Pb(ld)
      }(ww)
    }

    function Qd(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          layers: qd(ww),
          Zd: rd(ww),
          wx: kd(ww)
        }
      }(ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);