export const id = 345;
export const ids = [345];
export const modules = {
  43950: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      h: () => li,
      l: () => mi
    });
    var ei = Ui(43952),
      Ri = Ui(8120),
      Wi = Ui(43957);

    function mi(ii) {
      return ii.payloadKind === Ri.Jc.Msgpack ? (0, ei.c)(ii.payload) : void 0
    }

    function li(ii, ui) {
      if (ui.payloadKind === Ri.Jc.Bytes || ui.payloadKind === Ri.Jc.MsgpackBin) return (0, Wi.e)(ii, ui.payload)
    }

    function Gi(ii) {
      return null !== ii && "object" === typeof ii
    }
  },
  43964: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Si,
      f: () => Pi,
      j: () => Di,
      l: () => vi,
      n: () => Qi
    });
    var ei = Ui(8120),
      Ri = Ui(41884);
    const Wi = new Map,
      mi = new Set,
      li = new Set;
    let Gi = 0,
      Ii = 0;

    function vi(ii, ui) {
      let Ui = Wi.get(ii);
      return Ui || (Ui = new Set, Wi.set(ii, Ui)), Ui.add(ui), () => {
        Ui.delete(ui)
      }
    }

    function Si() {
      return 0 !== Gi
    }

    function Pi(ii) {
      return mi.add(ii), () => {
        mi.delete(ii)
      }
    }

    function Di(ii) {
      return li.add(ii), () => {
        li.delete(ii)
      }
    }
    const Zi = "A raw message listener threw";

    function Xi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mi;
      for (const ei of ui) try {
        ei()
      } catch (Ui) {
        ii ? (0, Ri.l)(Ui, Zi) : console.error(Zi, Ui)
      }
    }
    const Qi = {
      fire: function(ii) {
        if ("connection" === ii.type) {
          const ui = ii.phase === ei.W.Activated && ii.conn !== Gi && ii.conn > Ii,
            Ui = (ii.phase === ei.W.Left || ii.phase === ei.W.Closed) && ii.conn === Gi;
          return void(ui || Ui ? (Gi = ui ? ii.conn : 0, Xi(!0)) : ii.phase === ei.W.Resumed && 0 !== Gi && ii.conn > Ii && (Gi = ii.conn, Xi(!0, li)))
        }
        const ui = Wi.get(ii.Bv);
        if (ui && ii.conn === Gi && 0 !== Gi)
          for (const ei of ui) try {
            ei(ii)
          } catch (Ui) {
            (0, Ri.l)(Ui, Zi)
          }
      },
      close: function(ii) {
        Ii = Math.max(Ii, ii, Gi), 0 !== Gi && (Gi = 0, Xi(!1))
      }
    }
  },
  43952: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ri,
      d: () => vi
    });
    const ei = new TextDecoder;

    function Ri(ii) {
      const ui = new Wi(ii),
        Ui = ui.value();
      if (ui.at !== ii.length) throw new Error(`msgpack: ${ii.length-ui.at} bytes after the value`);
      return Ui
    }
    class Wi {
      constructor(ii) {
        this.bytes = ii, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(ii.buffer, ii.byteOffset, ii.byteLength)
      }
      value() {
        const ii = this.u8();
        if (ii <= 127) return ii;
        if (ii >= 224) return ii - 256;
        if (ii >= 128 && ii <= 143) return this.map(15 & ii);
        if (ii >= 144 && ii <= 159) return this.array(15 & ii);
        if (ii >= 160 && ii <= 191) return this.str(31 & ii);
        switch (ii) {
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
            throw new Error(`msgpack: unknown byte 0x${ii.toString(16)} at ${this.at-1}`)
        }
      }
      take(ii) {
        const ui = this.at;
        if (ui + ii > this.bytes.length) throw new Error(`msgpack: ${ii} bytes past the end at ${ui}`);
        return this.at = ui + ii, ui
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
      int64(ii) {
        const ui = this.take(8);
        return ii ? this.view.getBigInt64(ui, !1) : this.view.getBigUint64(ui, !1)
      }
      str(ii) {
        const ui = this.take(ii),
          Ui = this.bytes;
        if (ii < 16) {
          let Ri = "";
          for (let Wi = ui; Wi < ui + ii; Wi++) {
            const mi = Ui[Wi];
            if (mi >= 128) return ei.decode(Ui.subarray(ui, ui + ii));
            Ri += String.fromCharCode(mi)
          }
          return Ri
        }
        return ei.decode(Ui.subarray(ui, ui + ii))
      }
      bin(ii) {
        const ui = this.take(ii);
        return this.bytes.subarray(ui, ui + ii)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ii) {
        this.enter();
        const ui = [];
        for (let Ui = 0; Ui < ii; Ui++) ui.push(this.value());
        return this.depth--, ui
      }
      map(ii) {
        this.enter();
        const ui = {};
        for (let Ui = 0; Ui < ii; Ui++) {
          const ii = this.value(),
            Ui = this.value();
          ui["__proto__" === ii ? "__proto_" : String(ii)] = Ui
        }
        return this.depth--, ui
      }
      ext(ii) {
        const ui = this.view.getInt8(this.take(1)),
          Ui = this.take(ii);
        if (0 !== ui) {
          if (-1 === ui) {
            if (1 === ii) return new Date(NaN);
            if (4 === ii) return new Date(1e3 * this.view.getUint32(Ui, !1));
            if (8 === ii) {
              const ii = this.view.getUint32(Ui, !1),
                ui = ii >>> 2,
                ei = 4294967296 * (3 & ii) + this.view.getUint32(Ui + 4, !1);
              return new Date(1e3 * ei + ui / 1e6)
            }
            if (12 === ii) {
              const ii = this.view.getUint32(Ui, !1),
                ui = 4294967296 * this.view.getInt32(Ui + 4, !1) + this.view.getUint32(Ui + 8, !1);
              return new Date(1e3 * ui + ii / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${ui} of ${ii} bytes`)
        }
      }
    }
    const mi = new TextEncoder,
      li = -(2n ** 63n),
      Gi = 2n ** 63n - 1n,
      Ii = 2n ** 64n - 1n;

    function vi(ii) {
      const ui = new Si;
      return ui.value(ii, 0), ui.bytes()
    }
    class Si {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ii, ui) {
        if (ui > 512) throw new Error("msgpack: nested too deep");
        switch (typeof ii) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(ii ? 195 : 194);
          case "number":
            return void this.number(ii);
          case "bigint":
            return void this.bigint(ii);
          case "string":
            return void this.string(ii);
          case "object":
            if (null === ii) this.u8(192);
            else if (ii instanceof Uint8Array) this.head(ii.length, 196, -1, 197, 198), this.room(ii.length), this.buf.set(ii, this.at), this.at += ii.length;
            else if (Array.isArray(ii)) {
              this.head(ii.length, 220, 144, 220, 221);
              for (const Ui of ii) this.value(Ui, ui + 1)
            } else {
              var Ui, ei;
              if (Object.getPrototypeOf(ii) !== Object.prototype && null !== Object.getPrototypeOf(ii)) throw new Error(`msgpack: can't encode a ${null!==(Ui=null===(ei=ii.constructor)||void 0===ei?void 0:ei.name)&&void 0!==Ui?Ui:"object"}`);
              {
                const Ui = Object.keys(ii);
                this.head(Ui.length, 222, 128, 222, 223);
                for (const ei of Ui) this.string(ei), this.value(ii[ei], ui + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof ii)
        }
      }
      number(ii) {
        Number.isInteger(ii) && ii >= -2147483648 && ii <= 4294967295 ? ii >= 0 ? ii < 128 ? this.u8(ii) : ii < 256 ? (this.u8(204), this.u8(ii)) : ii < 65536 ? (this.u8(205), this.u16(ii)) : (this.u8(206), this.u32(ii)) : ii >= -32 ? this.u8(ii + 256) : ii >= -128 ? (this.u8(208), this.u8(ii + 256)) : ii >= -32768 ? (this.u8(209), this.u16(ii + 65536)) : (this.u8(210), this.u32(ii >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, ii, !1), this.at += 8)
      }
      bigint(ii) {
        const ui = ii >= li && ii <= Gi;
        if (!ui && (ii < 0n || ii > Ii)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(ui ? 211 : 207), this.room(8), ui ? this.view.setBigInt64(this.at, ii, !1) : this.view.setBigUint64(this.at, ii, !1), this.at += 8
      }
      string(ii) {
        const ui = mi.encode(ii);
        this.head(ui.length, 217, 160, 218, 219), this.room(ui.length), this.buf.set(ui, this.at), this.at += ui.length
      }
      head(ii, ui, Ui, ei, Ri) {
        Ui >= 0 && ii < (160 === Ui ? 32 : 16) ? this.u8(Ui | ii) : ui !== ei && ii < 256 ? (this.u8(ui), this.u8(ii)) : ii < 65536 ? (this.u8(ei), this.u16(ii)) : (this.u8(Ri), this.u32(ii))
      }
      room(ii) {
        if (this.at + ii <= this.buf.length) return;
        let ui = 2 * this.buf.length;
        for (; ui < this.at + ii;) ui *= 2;
        const Ui = new Uint8Array(ui);
        Ui.set(this.buf.subarray(0, this.at)), this.buf = Ui, this.view = new DataView(Ui.buffer)
      }
      u8(ii) {
        this.room(1), this.buf[this.at++] = ii
      }
      u16(ii) {
        this.room(2), this.view.setUint16(this.at, ii, !1), this.at += 2
      }
      u32(ii) {
        this.room(4), this.view.setUint32(this.at, ii, !1), this.at += 4
      }
    }
  },
  43957: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi
    });
    var ei = Ui(43943);
    const Ri = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class Wi {
      constructor(ii) {
        this.buf = ii, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let ii = this.u8(),
          ui = 127 & ii,
          Ui = 128;
        for (; 128 & ii;) {
          if (Ui > 2 ** 63) throw new RangeError("avro: varint too long");
          ii = this.u8(), ui += (127 & ii) * Ui, Ui *= 128
        }
        return ui % 2 === 1 ? -(ui + 1) / 2 : ui / 2
      }
      float() {
        const ii = this.take(4);
        return this.floats().getFloat32(ii, !0)
      }
      double() {
        const ii = this.take(8);
        return this.floats().getFloat64(ii, !0)
      }
      str() {
        const ii = this.size(),
          ui = this.take(ii),
          Ui = ui + ii;
        if (ii <= 32) {
          let ii = "";
          for (let ei = ui; ei < Ui; ei++) {
            const Wi = this.buf[ei];
            if (Wi >= 128) return Ri.decode(this.buf.subarray(ui, Ui));
            ii += String.fromCharCode(Wi)
          }
          return ii
        }
        return Ri.decode(this.buf.subarray(ui, Ui))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(ii) {
        const ui = this.take(ii);
        return this.buf.slice(ui, ui + ii)
      }
      index(ii) {
        const ui = this.long();
        if (!(ui >= 0 && ui < ii)) throw new RangeError(`avro: index ${ui} of ${ii}`);
        return ui
      }
      hS(ii) {
        const ui = [];
        for (let Ui = this.long(); 0 !== Ui; Ui = this.long()) {
          Ui = this.block(Ui);
          for (let ei = 0; ei < Ui; ei++) ui.push(ii(this))
        }
        return ui
      }
      map(ii) {
        const ui = {};
        for (let Ui = this.long(); 0 !== Ui; Ui = this.long()) {
          Ui = this.block(Ui);
          for (let ei = 0; ei < Ui; ei++) {
            ui[this.str()] = ii(this)
          }
        }
        return ui
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(ii) {
        let ui = ii;
        if (ui < 0 && (ui = -ui, this.long()), ui > this.buf.length - this.at) throw new RangeError(`avro: block of ${ui} items in ${this.buf.length-this.at} bytes`);
        return ui
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const ii = this.long();
        if (ii < 0) throw new RangeError(`avro: length ${ii}`);
        return ii
      }
      u8() {
        const ii = this.buf[this.at];
        if (void 0 === ii) throw new RangeError("avro: truncated");
        return this.at++, ii
      }
      take(ii) {
        const ui = this.at;
        if (ii > this.buf.length - ui) throw new RangeError("avro: truncated");
        return this.at = ui + ii, ui
      }
    }

    function mi(ii, ui) {
      const Ui = new Wi(ui),
        Ri = (0, ei.jb)(ii, Ui);
      return Ui.end(), Ri
    }
  },
  43943: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => mi,
      D: () => ki,
      F: () => Ri,
      G: () => li,
      I: () => Di,
      M: () => gi,
      O: () => qi,
      S: () => ti,
      W: () => vi,
      Z: () => Si,
      _: () => ri,
      ab: () => Zi,
      b: () => Oi,
      d: () => Qi,
      db: () => di,
      fb: () => Xi,
      gb: () => Gi,
      h: () => zi,
      j: () => Yi,
      jb: () => ji,
      n: () => Ti,
      q: () => ei,
      r: () => Wi,
      t: () => si,
      u: () => Pi,
      x: () => Ii
    });
    const ei = 2,
      Ri = 12,
      Wi = 27,
      mi = 40,
      li = 52,
      Gi = 59,
      Ii = 63,
      vi = 83,
      Si = 84,
      Pi = 89,
      Di = 91,
      Zi = 93,
      Xi = 94,
      Qi = 95,
      zi = 97,
      Yi = 101,
      di = 102,
      si = 73,
      Oi = 16,
      ti = 86,
      Ti = 60,
      qi = 17,
      gi = 56,
      ri = 100,
      ki = 81;

    function ji(ii, ui) {
      switch (ii) {
        case ei:
          return function(ii) {
            return {
              HR: Bi(ii),
              ER: ii.float(),
              fR: ii.long()
            }
          }(ui);
        case Ri:
          return function(ii) {
            return {
              qi: fi(ii),
              gi: fi(ii)
            }
          }(ui);
        case Wi:
          return function(ii) {
            return {
              kW: ii.bool(),
              jW: fi(ii)
            }
          }(ui);
        case mi:
          return ui.str();
        case li:
          return function(ii) {
            return {
              id: ii.long(),
              nW: Gu(ii)
            }
          }(ui);
        case Gi:
          return function(ii) {
            return {
              hW: fi(ii),
              gW: vu(ii)
            }
          }(ui);
        case Ii:
          return ui.str();
        case vi:
        case Si:
          return ui.long();
        case Pi:
          return function(ii) {
            return {
              dR: ii.long(),
              sR: ii.bool(),
              tR: ii.float()
            }
          }(ui);
        case Di:
          return ui.long();
        case Zi:
          return function(ii) {
            return {
              kR: ii.bool(),
              Mu: Du(ii)
            }
          }(ui);
        case Xi:
          return function(ii) {
            return {
              id: ii.str(),
              position: Pu(ii),
              te: Zu(ii),
              style: Fi(ii),
              ge: ii.bool()
            }
          }(ui);
        case Qi:
          return function(ii) {
            return {
              id: fi(ii)
            }
          }(ui);
        case zi:
          return function(ii) {
            return {
              kU: ii.long(),
              jU: ii.str(),
              nU: mu(ii),
              VU: mu(ii),
              HU: fi(ii),
              EU: fi(ii),
              fU: fi(ii),
              NU: fi(ii),
              yU: fi(ii),
              KU: mu(ii),
              cU: mu(ii),
              oU: fi(ii),
              FU: fi(ii),
              xU: fi(ii)
            }
          }(ui);
        case Yi:
          return ui.str();
        case di:
          return ui.long();
        case si:
          return function(ii) {
            return {
              eU: ii.long(),
              RU: ii.str(),
              WU: ii.float()
            }
          }(ui);
        case Oi:
          return function(ii) {
            return {
              CU: ii.bool(),
              ie: fi(ii),
              ue: ii.str(),
              Ue: Qu(ii),
              ee: Qu(ii),
              Re: ii.bool(),
              Ge: ii.long(),
              Ie: zu(ii)
            }
          }(ui);
        case ti:
          return function(ii) {
            return {
              Gm: fi(ii)
            }
          }(ui);
        case Ti:
          return function(ii) {
            return {
              tU: ii.str(),
              TU: ii.str(),
              qU: Yu(ii),
              hU: ii.str(),
              gU: iu(ii),
              rU: ii.float()
            }
          }(ui);
        case qi:
          return function(ii) {
            return {
              tU: ii.str(),
              TU: ii.str(),
              qU: Yu(ii)
            }
          }(ui);
        case gi:
          return function(ii) {
            return ii.hS(du)
          }(ui);
        case ri:
          return function(ii) {
            return {
              KR: Ou(ii),
              aR: Ai(ii)
            }
          }(ui);
        case ki:
          return function(ii) {
            return {
              Mi: ii.bool(),
              bi: fi(ii),
              Ji: Tu(ii),
              Bi: cu(ii),
              yu: ii.bool()
            }
          }(ui);
        default:
          throw new Error(`no reader for to-client message ${ii}`)
      }
    }

    function ni(ii) {
      return {
        entityName: ii.str()
      }
    }

    function Vi(ii) {
      const ui = ii.index(4);
      return 0 === ui ? ii.str() : 1 === ui ? ii.long() : 2 === ui ? ii.bool() : ni(ii)
    }

    function Hi(ii) {
      return 0 === ii.index(2) ? null : function(ii) {
        return ii.map(Vi)
      }(ii)
    }

    function Ei(ii) {
      return {
        translationKey: ii.str(),
        params: Hi(ii)
      }
    }

    function fi(ii) {
      return 0 === ii.index(2) ? null : ii.str()
    }

    function Ni(ii) {
      return 0 === ii.index(2) ? null : function(ii) {
        return {
          color: fi(ii),
          colour: fi(ii),
          fontSize: fi(ii)
        }
      }(ii)
    }

    function yi(ii) {
      return {
        icon: ii.str(),
        style: Ni(ii)
      }
    }

    function Ki(ii) {
      const ui = ii.index(3);
      return 0 === ui ? {
        string: ii.str()
      } : 1 === ui ? {
        styledEntityName: ni(ii)
      } : {
        styledTranslatedText: Ei(ii)
      }
    }

    function ci(ii) {
      const ui = ii.index(3);
      return 0 === ui ? null : 1 === ui ? ii.str() : ii.long()
    }

    function oi(ii) {
      return 0 === ii.index(2) ? null : ii.float()
    }

    function Fi(ii) {
      return 0 === ii.index(2) ? null : function(ii) {
        return {
          color: fi(ii),
          colour: fi(ii),
          fontWeight: ci(ii),
          fontStyle: fi(ii),
          fontSize: fi(ii),
          opacity: oi(ii)
        }
      }(ii)
    }

    function xi(ii) {
      return {
        str: Ki(ii),
        style: Fi(ii),
        clickableUrl: fi(ii)
      }
    }

    function ai(ii) {
      return ii.str()
    }

    function Ai(ii) {
      return ii.hS(ai)
    }

    function Mi(ii) {
      return 0 === ii.index(2) ? null : Ai(ii)
    }

    function bi(ii) {
      return {
        type: ii.str(),
        progress: ii.float(),
        width: fi(ii),
        height: fi(ii),
        colours: Mi(ii),
        backgroundColour: fi(ii)
      }
    }

    function Ji(ii) {
      return {
        type: ii.str(),
        action: ii.str(),
        style: Fi(ii)
      }
    }

    function wi(ii) {
      const ui = ii.index(7);
      return 0 === ui ? {
        string: ii.str()
      } : 1 === ui ? {
        entityName: ni(ii)
      } : 2 === ui ? {
        translatedText: Ei(ii)
      } : 3 === ui ? {
        styledIcon: yi(ii)
      } : 4 === ui ? {
        Te: xi(ii)
      } : 5 === ui ? {
        styledProgressBar: bi(ii)
      } : {
        styledKeyBinding: Ji(ii)
      }
    }

    function Bi(ii) {
      return ii.hS(wi)
    }
    const Li = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function Ci(ii) {
      return Li[ii.index(5)]
    }

    function iu(ii) {
      return 0 === ii.index(2) ? null : ii.double()
    }

    function uu(ii) {
      return 0 === ii.index(2) ? null : function(ii) {
        return {
          fW: iu(ii),
          NW: ii.double(),
          yW: ii.double(),
          KW: ii.bool(),
          description: Bi(ii),
          cW: ii.str(),
          scale: iu(ii),
          rotation: iu(ii)
        }
      }(ii)
    }

    function Uu(ii) {
      return 0 === ii.index(2) ? null : ii.bool()
    }

    function eu(ii) {
      return 0 === ii.index(2) ? null : function(ii) {
        return {
          FW: ii.double(),
          icon: ii.str(),
          label: Bi(ii),
          xW: ii.bool(),
          scale: iu(ii),
          rotation: iu(ii),
          aW: Uu(ii)
        }
      }(ii)
    }

    function Ru(ii) {
      return 0 === ii.index(2) ? null : function(ii) {
        return {
          fW: iu(ii),
          MW: ii.double(),
          bW: ii.double(),
          JW: ii.double(),
          gravity: ii.double(),
          wW: ii.double(),
          BW: ii.double(),
          pW: ii.double(),
          KW: ii.bool(),
          description: Bi(ii),
          icon: fi(ii)
        }
      }(ii)
    }

    function Wu(ii) {
      return 0 === ii.index(2) ? null : function(ii) {
        return {
          speed: ii.double(),
          im: ii.double(),
          label: Bi(ii),
          icon: fi(ii),
          scale: iu(ii),
          rotation: iu(ii)
        }
      }(ii)
    }

    function mu(ii) {
      return 0 === ii.index(2) ? null : ii.long()
    }

    function lu(ii) {
      return 0 === ii.index(2) ? null : function(ii) {
        return {
          Um: ii.long(),
          Rm: ii.double(),
          Wm: ii.double(),
          lm: mu(ii),
          label: Bi(ii),
          icon: fi(ii)
        }
      }(ii)
    }

    function Gu(ii) {
      return {
        type: Ci(ii),
        progressBar: uu(ii),
        timedClick: eu(ii),
        gravityBar: Ru(ii),
        precisionBar: Wu(ii),
        rhythmClick: lu(ii)
      }
    }
    const Iu = ["playerGone", "rateLimited"];

    function vu(ii) {
      return 0 === ii.index(2) ? null : function(ii) {
        return Iu[ii.index(2)]
      }(ii)
    }

    function Su(ii) {
      return ii.float()
    }

    function Pu(ii) {
      return ii.hS(Su)
    }

    function Du(ii) {
      return 0 === ii.index(2) ? null : Pu(ii)
    }

    function Zu(ii) {
      return 0 === ii.index(2) ? null : Bi(ii)
    }

    function Xu(ii) {
      return ii.long()
    }

    function Qu(ii) {
      return 0 === ii.index(2) ? null : function(ii) {
        return ii.hS(Xu)
      }(ii)
    }

    function zu(ii) {
      return 0 === ii.index(2) ? null : function(ii) {
        return {
          Pe: ii.str(),
          De: ii.long()
        }
      }(ii)
    }

    function Yu(ii) {
      const ui = ii.index(3);
      return 0 === ui ? null : 1 === ui ? ii.str() : Ei(ii)
    }

    function du(ii) {
      return {
        mU: ii.str(),
        lU: ii.str(),
        GU: ii.str()
      }
    }

    function su(ii) {
      return {
        cR: ii.str(),
        oR: fi(ii),
        FR: fi(ii),
        xR: Ai(ii)
      }
    }

    function Ou(ii) {
      return ii.hS(su)
    }

    function tu(ii) {
      return {
        wi: ii.str(),
        x: ii.long(),
        y: ii.long(),
        z: ii.long()
      }
    }

    function Tu(ii) {
      return ii.hS(tu)
    }

    function qu(ii) {
      return 0 === ii.index(2) ? null : function(ii) {
        return {
          zu: ii.float(),
          Yu: ii.long(),
          du: ii.long()
        }
      }(ii)
    }

    function hu(ii) {
      return {
        blockName: ii.str(),
        Iu: ii.bool(),
        vu: ii.bool(),
        Su: ii.bool(),
        Pu: ii.float(),
        Du: ii.float(),
        Zu: ii.long(),
        Xu: qu(ii)
      }
    }

    function gu(ii) {
      return 0 === ii.index(2) ? null : function(ii) {
        return ii.hS(hu)
      }(ii)
    }

    function ru(ii) {
      return {
        mu: ii.str(),
        lu: gu(ii)
      }
    }

    function ku(ii) {
      return {
        blockName: ii.str(),
        frequency: ii.float()
      }
    }

    function ju(ii) {
      return ii.hS(ku)
    }

    function nu(ii) {
      return {
        tu: ii.str(),
        Tu: ii.str(),
        frequency: ii.float(),
        qu: ju(ii)
      }
    }

    function Vu(ii) {
      return ii.hS(nu)
    }

    function Hu(ii) {
      return {
        blockName: ii.str(),
        radius: ii.long(),
        ku: ii.long(),
        iu: ii.long(),
        uu: ii.long(),
        ju: ii.float()
      }
    }

    function Eu(ii) {
      return ii.hS(Hu)
    }

    function fu(ii) {
      return {
        iu: ii.long(),
        uu: ii.long(),
        Uu: ii.long(),
        eu: ii.bool(),
        Ru: ru(ii),
        su: Vu(ii),
        gu: Eu(ii)
      }
    }

    function Nu(ii) {
      return ii.hS(fu)
    }

    function yu(ii) {
      return 0 === ii.index(2) ? null : function(ii) {
        return {
          name: ii.str(),
          Eu: fi(ii)
        }
      }(ii)
    }

    function Ku(ii) {
      return 0 === ii.index(2) ? null : function(ii) {
        return {
          terrain: yu(ii),
          fu: Eu(ii)
        }
      }(ii)
    }

    function cu(ii) {
      return 0 === ii.index(2) ? null : function(ii) {
        return {
          layers: Nu(ii),
          nu: Ku(ii)
        }
      }(ii)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);