export const id = 345;
export const ids = [345];
export const modules = {
  44005: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Yt,
      e: () => Lt,
      f: () => gt
    });
    var kt = Bt(44007),
      St = Bt(8087),
      Nt = Bt(44012);

    function gt(tt) {
      return tt.payloadKind === St.oc.Msgpack ? (0, kt.c)(tt.payload) : void 0
    }

    function Lt(tt, rt) {
      if (rt.payloadKind === St.oc.Bytes || rt.payloadKind === St.oc.MsgpackBin) return (0, Nt.d)(tt, rt.payload)
    }

    function Yt(tt) {
      return null !== tt && "object" === typeof tt
    }
  },
  44019: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => xt,
      c: () => nt,
      e: () => Ut,
      h: () => dt,
      i: () => Wt
    });
    var kt = Bt(8087),
      St = Bt(41927);
    const Nt = new Map,
      gt = new Set,
      Lt = new Set;
    let Yt = 0,
      Dt = 0;

    function dt(tt, rt) {
      let Bt = Nt.get(tt);
      return Bt || (Bt = new Set, Nt.set(tt, Bt)), Bt.add(rt), () => {
        Bt.delete(rt)
      }
    }

    function xt() {
      return 0 !== Yt
    }

    function nt(tt) {
      return gt.add(tt), () => {
        gt.delete(tt)
      }
    }

    function Ut(tt) {
      return Lt.add(tt), () => {
        Lt.delete(tt)
      }
    }
    const Mt = "A raw message listener threw";

    function it(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gt;
      for (const kt of rt) try {
        kt()
      } catch (Bt) {
        tt ? (0, St.j)(Bt, Mt) : console.error(Mt, Bt)
      }
    }
    const Wt = {
      fire: function(tt) {
        if ("connection" === tt.type) {
          const rt = tt.phase === kt.O.Activated && tt.conn !== Yt && tt.conn > Dt,
            Bt = (tt.phase === kt.O.Left || tt.phase === kt.O.Closed) && tt.conn === Yt;
          return void(rt || Bt ? (Yt = rt ? tt.conn : 0, it(!0)) : tt.phase === kt.O.Resumed && 0 !== Yt && tt.conn > Dt && (Yt = tt.conn, it(!0, Lt)))
        }
        const rt = Nt.get(tt.Lx);
        if (rt && tt.conn === Yt && 0 !== Yt)
          for (const kt of rt) try {
            kt(tt)
          } catch (Bt) {
            (0, St.j)(Bt, Mt)
          }
      },
      close: function(tt) {
        Dt = Math.max(Dt, tt, Yt), 0 !== Yt && (Yt = 0, it(!1))
      }
    }
  },
  44007: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      d: () => dt
    });
    const kt = new TextDecoder;

    function St(tt) {
      const rt = new Nt(tt),
        Bt = rt.value();
      if (rt.at !== tt.length) throw new Error(`msgpack: ${tt.length-rt.at} bytes after the value`);
      return Bt
    }
    class Nt {
      constructor(tt) {
        this.bytes = tt, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(tt.buffer, tt.byteOffset, tt.byteLength)
      }
      value() {
        const tt = this.u8();
        if (tt <= 127) return tt;
        if (tt >= 224) return tt - 256;
        if (tt >= 128 && tt <= 143) return this.map(15 & tt);
        if (tt >= 144 && tt <= 159) return this.array(15 & tt);
        if (tt >= 160 && tt <= 191) return this.str(31 & tt);
        switch (tt) {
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
            throw new Error(`msgpack: unknown byte 0x${tt.toString(16)} at ${this.at-1}`)
        }
      }
      take(tt) {
        const rt = this.at;
        if (rt + tt > this.bytes.length) throw new Error(`msgpack: ${tt} bytes past the end at ${rt}`);
        return this.at = rt + tt, rt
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
      int64(tt) {
        const rt = this.take(8);
        return tt ? this.view.getBigInt64(rt, !1) : this.view.getBigUint64(rt, !1)
      }
      str(tt) {
        const rt = this.take(tt),
          Bt = this.bytes;
        if (tt < 16) {
          let St = "";
          for (let Nt = rt; Nt < rt + tt; Nt++) {
            const gt = Bt[Nt];
            if (gt >= 128) return kt.decode(Bt.subarray(rt, rt + tt));
            St += String.fromCharCode(gt)
          }
          return St
        }
        return kt.decode(Bt.subarray(rt, rt + tt))
      }
      bin(tt) {
        const rt = this.take(tt);
        return this.bytes.subarray(rt, rt + tt)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(tt) {
        this.enter();
        const rt = [];
        for (let Bt = 0; Bt < tt; Bt++) rt.push(this.value());
        return this.depth--, rt
      }
      map(tt) {
        this.enter();
        const rt = {};
        for (let Bt = 0; Bt < tt; Bt++) {
          const tt = this.value(),
            Bt = this.value();
          rt["__proto__" === tt ? "__proto_" : String(tt)] = Bt
        }
        return this.depth--, rt
      }
      ext(tt) {
        const rt = this.view.getInt8(this.take(1)),
          Bt = this.take(tt);
        if (0 !== rt) {
          if (-1 === rt) {
            if (1 === tt) return new Date(NaN);
            if (4 === tt) return new Date(1e3 * this.view.getUint32(Bt, !1));
            if (8 === tt) {
              const tt = this.view.getUint32(Bt, !1),
                rt = tt >>> 2,
                kt = 4294967296 * (3 & tt) + this.view.getUint32(Bt + 4, !1);
              return new Date(1e3 * kt + rt / 1e6)
            }
            if (12 === tt) {
              const tt = this.view.getUint32(Bt, !1),
                rt = 4294967296 * this.view.getInt32(Bt + 4, !1) + this.view.getUint32(Bt + 8, !1);
              return new Date(1e3 * rt + tt / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${rt} of ${tt} bytes`)
        }
      }
    }
    const gt = new TextEncoder,
      Lt = -(2n ** 63n),
      Yt = 2n ** 63n - 1n,
      Dt = 2n ** 64n - 1n;

    function dt(tt) {
      const rt = new xt;
      return rt.value(tt, 0), rt.bytes()
    }
    class xt {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(tt, rt) {
        if (rt > 512) throw new Error("msgpack: nested too deep");
        switch (typeof tt) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(tt ? 195 : 194);
          case "number":
            return void this.number(tt);
          case "bigint":
            return void this.bigint(tt);
          case "string":
            return void this.string(tt);
          case "object":
            if (null === tt) this.u8(192);
            else if (tt instanceof Uint8Array) this.head(tt.length, 196, -1, 197, 198), this.room(tt.length), this.buf.set(tt, this.at), this.at += tt.length;
            else if (Array.isArray(tt)) {
              this.head(tt.length, 220, 144, 220, 221);
              for (const Bt of tt) this.value(Bt, rt + 1)
            } else {
              var Bt, kt;
              if (Object.getPrototypeOf(tt) !== Object.prototype && null !== Object.getPrototypeOf(tt)) throw new Error(`msgpack: can't encode a ${null!==(Bt=null===(kt=tt.constructor)||void 0===kt?void 0:kt.name)&&void 0!==Bt?Bt:"object"}`);
              {
                const Bt = Object.keys(tt);
                this.head(Bt.length, 222, 128, 222, 223);
                for (const kt of Bt) this.string(kt), this.value(tt[kt], rt + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof tt)
        }
      }
      number(tt) {
        Number.isInteger(tt) && tt >= -2147483648 && tt <= 4294967295 ? tt >= 0 ? tt < 128 ? this.u8(tt) : tt < 256 ? (this.u8(204), this.u8(tt)) : tt < 65536 ? (this.u8(205), this.u16(tt)) : (this.u8(206), this.u32(tt)) : tt >= -32 ? this.u8(tt + 256) : tt >= -128 ? (this.u8(208), this.u8(tt + 256)) : tt >= -32768 ? (this.u8(209), this.u16(tt + 65536)) : (this.u8(210), this.u32(tt >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, tt, !1), this.at += 8)
      }
      bigint(tt) {
        const rt = tt >= Lt && tt <= Yt;
        if (!rt && (tt < 0n || tt > Dt)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(rt ? 211 : 207), this.room(8), rt ? this.view.setBigInt64(this.at, tt, !1) : this.view.setBigUint64(this.at, tt, !1), this.at += 8
      }
      string(tt) {
        const rt = gt.encode(tt);
        this.head(rt.length, 217, 160, 218, 219), this.room(rt.length), this.buf.set(rt, this.at), this.at += rt.length
      }
      head(tt, rt, Bt, kt, St) {
        Bt >= 0 && tt < (160 === Bt ? 32 : 16) ? this.u8(Bt | tt) : rt !== kt && tt < 256 ? (this.u8(rt), this.u8(tt)) : tt < 65536 ? (this.u8(kt), this.u16(tt)) : (this.u8(St), this.u32(tt))
      }
      room(tt) {
        if (this.at + tt <= this.buf.length) return;
        let rt = 2 * this.buf.length;
        for (; rt < this.at + tt;) rt *= 2;
        const Bt = new Uint8Array(rt);
        Bt.set(this.buf.subarray(0, this.at)), this.buf = Bt, this.view = new DataView(Bt.buffer)
      }
      u8(tt) {
        this.room(1), this.buf[this.at++] = tt
      }
      u16(tt) {
        this.room(2), this.view.setUint16(this.at, tt, !1), this.at += 2
      }
      u32(tt) {
        this.room(4), this.view.setUint32(this.at, tt, !1), this.at += 4
      }
    }
  },
  44012: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt
    });
    var kt = Bt(44e3);
    const St = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class Nt {
      constructor(tt) {
        this.buf = tt, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let tt = this.u8(),
          rt = 127 & tt,
          Bt = 128;
        for (; 128 & tt;) {
          if (Bt > 2 ** 63) throw new RangeError("avro: varint too long");
          tt = this.u8(), rt += (127 & tt) * Bt, Bt *= 128
        }
        return rt % 2 === 1 ? -(rt + 1) / 2 : rt / 2
      }
      float() {
        const tt = this.take(4);
        return this.floats().getFloat32(tt, !0)
      }
      double() {
        const tt = this.take(8);
        return this.floats().getFloat64(tt, !0)
      }
      str() {
        const tt = this.size(),
          rt = this.take(tt),
          Bt = rt + tt;
        if (tt <= 32) {
          let tt = "";
          for (let kt = rt; kt < Bt; kt++) {
            const Nt = this.buf[kt];
            if (Nt >= 128) return St.decode(this.buf.subarray(rt, Bt));
            tt += String.fromCharCode(Nt)
          }
          return tt
        }
        return St.decode(this.buf.subarray(rt, Bt))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(tt) {
        const rt = this.take(tt);
        return this.buf.slice(rt, rt + tt)
      }
      index(tt) {
        const rt = this.long();
        if (!(rt >= 0 && rt < tt)) throw new RangeError(`avro: index ${rt} of ${tt}`);
        return rt
      }
      Jx(tt) {
        const rt = [];
        for (let Bt = this.long(); 0 !== Bt; Bt = this.long()) {
          Bt = this.block(Bt);
          for (let kt = 0; kt < Bt; kt++) rt.push(tt(this))
        }
        return rt
      }
      map(tt) {
        const rt = {};
        for (let Bt = this.long(); 0 !== Bt; Bt = this.long()) {
          Bt = this.block(Bt);
          for (let kt = 0; kt < Bt; kt++) {
            rt[this.str()] = tt(this)
          }
        }
        return rt
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(tt) {
        let rt = tt;
        if (rt < 0 && (rt = -rt, this.long()), rt > this.buf.length - this.at) throw new RangeError(`avro: block of ${rt} items in ${this.buf.length-this.at} bytes`);
        return rt
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const tt = this.long();
        if (tt < 0) throw new RangeError(`avro: length ${tt}`);
        return tt
      }
      u8() {
        const tt = this.buf[this.at];
        if (void 0 === tt) throw new RangeError("avro: truncated");
        return this.at++, tt
      }
      take(tt) {
        const rt = this.at;
        if (tt > this.buf.length - rt) throw new RangeError("avro: truncated");
        return this.at = rt + tt, rt
      }
    }

    function gt(tt, rt) {
      const Bt = new Nt(rt),
        St = (0, kt.ub)(tt, Bt);
      return Bt.end(), St
    }
  },
  44e3: (tt, rt, Bt) => {
    Bt.d(rt, {
      A: () => nt,
      E: () => Dt,
      F: () => gt,
      H: () => ct,
      K: () => St,
      L: () => Lt,
      P: () => Ut,
      T: () => jt,
      X: () => Ot,
      _: () => wt,
      bb: () => dt,
      cb: () => xt,
      e: () => Qt,
      eb: () => Pt,
      fb: () => Mt,
      i: () => Wt,
      jb: () => Zt,
      m: () => ft,
      nb: () => it,
      q: () => Kt,
      qb: () => Yt,
      r: () => ht,
      s: () => kt,
      ub: () => bt,
      w: () => Nt,
      x: () => Xt
    });
    const kt = 2,
      St = 12,
      Nt = 27,
      gt = 40,
      Lt = 52,
      Yt = 59,
      Dt = 63,
      dt = 83,
      xt = 84,
      nt = 89,
      Ut = 91,
      Mt = 93,
      it = 94,
      Wt = 95,
      ft = 97,
      Kt = 101,
      Zt = 102,
      Xt = 73,
      Qt = 16,
      wt = 86,
      ht = 60,
      Ot = 17,
      jt = 56,
      Pt = 100,
      ct = 81;

    function bt(tt, rt) {
      switch (tt) {
        case kt:
          return function(tt) {
            return {
              aS: It(tt),
              sS: tt.float(),
              CS: tt.long()
            }
          }(rt);
        case St:
          return function(tt) {
            return {
              Ot: st(tt),
              jt: st(tt)
            }
          }(rt);
        case Nt:
          return function(tt) {
            return {
              sN: tt.bool(),
              CN: st(tt)
            }
          }(rt);
        case gt:
          return rt.str();
        case Lt:
          return function(tt) {
            return {
              id: tt.long(),
              VN: Lr(tt)
            }
          }(rt);
        case Yt:
          return function(tt) {
            return {
              FN: st(tt),
              pN: Dr(tt)
            }
          }(rt);
        case Dt:
          return rt.str();
        case dt:
        case xt:
          return rt.long();
        case nt:
          return function(tt) {
            return {
              QS: tt.long(),
              wS: tt.bool(),
              hS: tt.float()
            }
          }(rt);
        case Ut:
          return rt.long();
        case Mt:
          return function(tt) {
            return {
              mS: tt.bool(),
              Rr: nr(tt)
            }
          }(rt);
        case it:
          return function(tt) {
            return {
              id: tt.str(),
              position: xr(tt),
              Pk: Ur(tt),
              style: At(tt),
              yk: tt.bool()
            }
          }(rt);
        case Wt:
          return function(tt) {
            return {
              id: st(tt)
            }
          }(rt);
        case ft:
          return function(tt) {
            return {
              VB: tt.long(),
              TB: tt.str(),
              uB: Nr(tt),
              JB: Nr(tt),
              AB: st(tt),
              qB: st(tt),
              zB: st(tt),
              lB: st(tt),
              oB: st(tt),
              eB: Nr(tt),
              HB: Nr(tt),
              vB: st(tt),
              IB: st(tt),
              GB: st(tt)
            }
          }(rt);
        case Kt:
          return rt.str();
        case Zt:
          return rt.long();
        case Xt:
          return function(tt) {
            return {
              DB: tt.long(),
              dB: tt.str(),
              xB: tt.float()
            }
          }(rt);
        case Qt:
          return function(tt) {
            return {
              Lk: tt.bool(),
              Yk: st(tt),
              Dk: tt.str(),
              dk: ir(tt),
              xk: ir(tt),
              nk: tt.bool(),
              Uk: tt.long(),
              Mk: Wr(tt)
            }
          }(rt);
        case wt:
          return function(tt) {
            return {
              Ug: st(tt)
            }
          }(rt);
        case ht:
          return function(tt) {
            return {
              yB: tt.str(),
              FB: tt.str(),
              pB: fr(tt),
              aB: tt.str(),
              sB: Et(tt),
              CB: tt.float()
            }
          }(rt);
        case Ot:
          return function(tt) {
            return {
              yB: tt.str(),
              FB: tt.str(),
              pB: fr(tt)
            }
          }(rt);
        case jt:
          return function(tt) {
            return tt.Jx(Kr)
          }(rt);
        case Pt:
          return function(tt) {
            return {
              qS: Xr(tt),
              HS: lt(tt)
            }
          }(rt);
        case ct:
          return function(tt) {
            return {
              vt: tt.bool(),
              Gt: st(tt),
              Rt: wr(tt),
              tr: Tr(tt),
              qr: tt.bool()
            }
          }(rt);
        default:
          throw new Error(`no reader for to-client message ${tt}`)
      }
    }

    function mt(tt) {
      return {
        entityName: tt.str()
      }
    }

    function yt(tt) {
      const rt = tt.index(4);
      return 0 === rt ? tt.str() : 1 === rt ? tt.long() : 2 === rt ? tt.bool() : mt(tt)
    }

    function Ft(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return tt.map(yt)
      }(tt)
    }

    function pt(tt) {
      return {
        translationKey: tt.str(),
        params: Ft(tt)
      }
    }

    function st(tt) {
      return 0 === tt.index(2) ? null : tt.str()
    }

    function Ct(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          color: st(tt),
          colour: st(tt),
          fontSize: st(tt)
        }
      }(tt)
    }

    function Vt(tt) {
      return {
        icon: tt.str(),
        style: Ct(tt)
      }
    }

    function Tt(tt) {
      const rt = tt.index(3);
      return 0 === rt ? {
        string: tt.str()
      } : 1 === rt ? {
        styledEntityName: mt(tt)
      } : {
        styledTranslatedText: pt(tt)
      }
    }

    function ut(tt) {
      const rt = tt.index(3);
      return 0 === rt ? null : 1 === rt ? tt.str() : tt.long()
    }

    function Jt(tt) {
      return 0 === tt.index(2) ? null : tt.float()
    }

    function At(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          color: st(tt),
          colour: st(tt),
          fontWeight: ut(tt),
          fontStyle: st(tt),
          fontSize: st(tt),
          opacity: Jt(tt)
        }
      }(tt)
    }

    function qt(tt) {
      return {
        str: Tt(tt),
        style: At(tt),
        clickableUrl: st(tt)
      }
    }

    function zt(tt) {
      return tt.str()
    }

    function lt(tt) {
      return tt.Jx(zt)
    }

    function ot(tt) {
      return 0 === tt.index(2) ? null : lt(tt)
    }

    function et(tt) {
      return {
        type: tt.str(),
        progress: tt.float(),
        width: st(tt),
        height: st(tt),
        colours: ot(tt),
        backgroundColour: st(tt)
      }
    }

    function Ht(tt) {
      return {
        type: tt.str(),
        action: tt.str(),
        style: At(tt)
      }
    }

    function vt(tt) {
      const rt = tt.index(7);
      return 0 === rt ? {
        string: tt.str()
      } : 1 === rt ? {
        entityName: mt(tt)
      } : 2 === rt ? {
        translatedText: pt(tt)
      } : 3 === rt ? {
        styledIcon: Vt(tt)
      } : 4 === rt ? {
        ck: qt(tt)
      } : 5 === rt ? {
        styledProgressBar: et(tt)
      } : {
        styledKeyBinding: Ht(tt)
      }
    }

    function It(tt) {
      return tt.Jx(vt)
    }
    const Gt = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function Rt(tt) {
      return Gt[tt.index(5)]
    }

    function Et(tt) {
      return 0 === tt.index(2) ? null : tt.double()
    }

    function tr(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          qN: Et(tt),
          zN: tt.double(),
          lN: tt.double(),
          oN: tt.bool(),
          description: It(tt),
          eN: tt.str(),
          scale: Et(tt),
          rotation: Et(tt)
        }
      }(tt)
    }

    function rr(tt) {
      return 0 === tt.index(2) ? null : tt.bool()
    }

    function Br(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          vN: tt.double(),
          icon: tt.str(),
          label: It(tt),
          GN: tt.bool(),
          scale: Et(tt),
          rotation: Et(tt),
          RN: rr(tt)
        }
      }(tt)
    }

    function kr(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          qN: Et(tt),
          tg: tt.double(),
          rg: tt.double(),
          Bg: tt.double(),
          gravity: tt.double(),
          kg: tt.double(),
          Sg: tt.double(),
          Ng: tt.double(),
          oN: tt.bool(),
          description: It(tt),
          icon: st(tt)
        }
      }(tt)
    }

    function Sr(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          speed: tt.double(),
          Lg: tt.double(),
          label: It(tt),
          icon: st(tt),
          scale: Et(tt),
          rotation: Et(tt)
        }
      }(tt)
    }

    function Nr(tt) {
      return 0 === tt.index(2) ? null : tt.long()
    }

    function gr(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          Dg: tt.long(),
          dg: tt.double(),
          xg: tt.double(),
          ng: Nr(tt),
          label: It(tt),
          icon: st(tt)
        }
      }(tt)
    }

    function Lr(tt) {
      return {
        type: Rt(tt),
        progressBar: tr(tt),
        timedClick: Br(tt),
        gravityBar: kr(tt),
        precisionBar: Sr(tt),
        rhythmClick: gr(tt)
      }
    }
    const Yr = ["playerGone", "rateLimited"];

    function Dr(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return Yr[tt.index(2)]
      }(tt)
    }

    function dr(tt) {
      return tt.float()
    }

    function xr(tt) {
      return tt.Jx(dr)
    }

    function nr(tt) {
      return 0 === tt.index(2) ? null : xr(tt)
    }

    function Ur(tt) {
      return 0 === tt.index(2) ? null : It(tt)
    }

    function Mr(tt) {
      return tt.long()
    }

    function ir(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return tt.Jx(Mr)
      }(tt)
    }

    function Wr(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          Wk: tt.str(),
          fk: tt.long()
        }
      }(tt)
    }

    function fr(tt) {
      const rt = tt.index(3);
      return 0 === rt ? null : 1 === rt ? tt.str() : pt(tt)
    }

    function Kr(tt) {
      return {
        nB: tt.str(),
        UB: tt.str(),
        iB: tt.str()
      }
    }

    function Zr(tt) {
      return {
        zS: tt.str(),
        lS: st(tt),
        oS: st(tt),
        eS: lt(tt)
      }
    }

    function Xr(tt) {
      return tt.Jx(Zr)
    }

    function Qr(tt) {
      return {
        Et: tt.str(),
        x: tt.long(),
        y: tt.long(),
        z: tt.long()
      }
    }

    function wr(tt) {
      return tt.Jx(Qr)
    }

    function hr(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          wr: tt.float(),
          hr: tt.long(),
          jr: tt.long()
        }
      }(tt)
    }

    function Or(tt) {
      return {
        blockName: tt.str(),
        Ur: tt.bool(),
        Mr: tt.bool(),
        ir: tt.bool(),
        Wr: tt.float(),
        Kr: tt.float(),
        Zr: tt.long(),
        Xr: hr(tt)
      }
    }

    function jr(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return tt.Jx(Or)
      }(tt)
    }

    function Pr(tt) {
      return {
        Dr: tt.str(),
        dr: jr(tt)
      }
    }

    function cr(tt) {
      return {
        blockName: tt.str(),
        frequency: tt.float()
      }
    }

    function br(tt) {
      return tt.Jx(cr)
    }

    function mr(tt) {
      return {
        br: tt.str(),
        mr: tt.str(),
        frequency: tt.float(),
        yr: br(tt)
      }
    }

    function yr(tt) {
      return tt.Jx(mr)
    }

    function Fr(tt) {
      return {
        blockName: tt.str(),
        radius: tt.long(),
        sr: tt.long(),
        kr: tt.long(),
        Sr: tt.long(),
        Cr: tt.float()
      }
    }

    function pr(tt) {
      return tt.Jx(Fr)
    }

    function ar(tt) {
      return {
        kr: tt.long(),
        Sr: tt.long(),
        Nr: tt.long(),
        gr: tt.bool(),
        Lr: Pr(tt),
        Pr: yr(tt),
        pr: pr(tt)
      }
    }

    function sr(tt) {
      return tt.Jx(ar)
    }

    function Cr(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          name: tt.str(),
          Jr: st(tt)
        }
      }(tt)
    }

    function Vr(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          terrain: Cr(tt),
          Ar: pr(tt)
        }
      }(tt)
    }

    function Tr(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          layers: sr(tt),
          Vr: Vr(tt)
        }
      }(tt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);