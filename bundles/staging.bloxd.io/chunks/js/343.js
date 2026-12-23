export const id = 343;
export const ids = [343];
export const modules = {
  43970: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yV,
      h: () => KV,
      i: () => fV
    });
    var kV = FV(43974),
      iV = FV(7861),
      lV = FV(43977);

    function fV(VV) {
      return VV.payloadKind === iV.vc.Msgpack ? (0, kV.e)(VV.payload) : void 0
    }

    function KV(VV, GV) {
      if (GV.payloadKind === iV.vc.Bytes || GV.payloadKind === iV.vc.MsgpackBin) return (0, lV.b)(VV, GV.payload)
    }

    function yV(VV) {
      return null !== VV && "object" === typeof VV
    }
  },
  43980: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => XV,
      i: () => MV,
      l: () => LV,
      o: () => dV,
      s: () => eV
    });
    var kV = FV(7861),
      iV = FV(41782);
    const lV = new Map,
      fV = new Set,
      KV = new Set;
    let yV = 0,
      IV = 0;

    function dV(VV, GV) {
      let FV = lV.get(VV);
      return FV || (FV = new Set, lV.set(VV, FV)), FV.add(GV), () => {
        FV.delete(GV)
      }
    }

    function XV() {
      return 0 !== yV
    }

    function MV(VV) {
      return fV.add(VV), () => {
        fV.delete(VV)
      }
    }

    function LV(VV) {
      return KV.add(VV), () => {
        KV.delete(VV)
      }
    }
    const jV = "A raw message listener threw";

    function RV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fV;
      for (const kV of GV) try {
        kV()
      } catch (FV) {
        VV ? (0, iV.p)(FV, jV) : console.error(jV, FV)
      }
    }
    const eV = {
      fire: function(VV) {
        if ("connection" === VV.type) {
          const GV = VV.phase === kV.P.Activated && VV.conn !== yV && VV.conn > IV,
            FV = (VV.phase === kV.P.Left || VV.phase === kV.P.Closed) && VV.conn === yV;
          return void(GV || FV ? (yV = GV ? VV.conn : 0, RV(!0)) : VV.phase === kV.P.Resumed && 0 !== yV && VV.conn > IV && (yV = VV.conn, RV(!0, KV)))
        }
        const GV = lV.get(VV.Nd);
        if (GV && VV.conn === yV && 0 !== yV)
          for (const kV of GV) try {
            kV(VV)
          } catch (FV) {
            (0, iV.p)(FV, jV)
          }
      },
      close: function(VV) {
        IV = Math.max(IV, VV, yV), 0 !== yV && (yV = 0, RV(!1))
      }
    }
  },
  43974: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      i: () => dV
    });
    const kV = new TextDecoder;

    function iV(VV) {
      const GV = new lV(VV),
        FV = GV.value();
      if (GV.at !== VV.length) throw new Error(`msgpack: ${VV.length-GV.at} bytes after the value`);
      return FV
    }
    class lV {
      constructor(VV) {
        this.bytes = VV, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(VV.buffer, VV.byteOffset, VV.byteLength)
      }
      value() {
        const VV = this.u8();
        if (VV <= 127) return VV;
        if (VV >= 224) return VV - 256;
        if (VV >= 128 && VV <= 143) return this.map(15 & VV);
        if (VV >= 144 && VV <= 159) return this.array(15 & VV);
        if (VV >= 160 && VV <= 191) return this.str(31 & VV);
        switch (VV) {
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
            throw new Error(`msgpack: unknown byte 0x${VV.toString(16)} at ${this.at-1}`)
        }
      }
      take(VV) {
        const GV = this.at;
        if (GV + VV > this.bytes.length) throw new Error(`msgpack: ${VV} bytes past the end at ${GV}`);
        return this.at = GV + VV, GV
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
      int64(VV) {
        const GV = this.take(8);
        return VV ? this.view.getBigInt64(GV, !1) : this.view.getBigUint64(GV, !1)
      }
      str(VV) {
        const GV = this.take(VV),
          FV = this.bytes;
        if (VV < 16) {
          let iV = "";
          for (let lV = GV; lV < GV + VV; lV++) {
            const fV = FV[lV];
            if (fV >= 128) return kV.decode(FV.subarray(GV, GV + VV));
            iV += String.fromCharCode(fV)
          }
          return iV
        }
        return kV.decode(FV.subarray(GV, GV + VV))
      }
      bin(VV) {
        const GV = this.take(VV);
        return this.bytes.subarray(GV, GV + VV)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(VV) {
        this.enter();
        const GV = [];
        for (let FV = 0; FV < VV; FV++) GV.push(this.value());
        return this.depth--, GV
      }
      map(VV) {
        this.enter();
        const GV = {};
        for (let FV = 0; FV < VV; FV++) {
          const VV = this.value(),
            FV = this.value();
          GV["__proto__" === VV ? "__proto_" : String(VV)] = FV
        }
        return this.depth--, GV
      }
      ext(VV) {
        const GV = this.view.getInt8(this.take(1)),
          FV = this.take(VV);
        if (0 !== GV) {
          if (-1 === GV) {
            if (1 === VV) return new Date(NaN);
            if (4 === VV) return new Date(1e3 * this.view.getUint32(FV, !1));
            if (8 === VV) {
              const VV = this.view.getUint32(FV, !1),
                GV = VV >>> 2,
                kV = 4294967296 * (3 & VV) + this.view.getUint32(FV + 4, !1);
              return new Date(1e3 * kV + GV / 1e6)
            }
            if (12 === VV) {
              const VV = this.view.getUint32(FV, !1),
                GV = 4294967296 * this.view.getInt32(FV + 4, !1) + this.view.getUint32(FV + 8, !1);
              return new Date(1e3 * GV + VV / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${GV} of ${VV} bytes`)
        }
      }
    }
    const fV = new TextEncoder,
      KV = -(2n ** 63n),
      yV = 2n ** 63n - 1n,
      IV = 2n ** 64n - 1n;

    function dV(VV) {
      const GV = new XV;
      return GV.value(VV, 0), GV.bytes()
    }
    class XV {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(VV, GV) {
        if (GV > 512) throw new Error("msgpack: nested too deep");
        switch (typeof VV) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(VV ? 195 : 194);
          case "number":
            return void this.number(VV);
          case "bigint":
            return void this.bigint(VV);
          case "string":
            return void this.string(VV);
          case "object":
            if (null === VV) this.u8(192);
            else if (VV instanceof Uint8Array) this.head(VV.length, 196, -1, 197, 198), this.room(VV.length), this.buf.set(VV, this.at), this.at += VV.length;
            else if (Array.isArray(VV)) {
              this.head(VV.length, 220, 144, 220, 221);
              for (const FV of VV) this.value(FV, GV + 1)
            } else {
              var FV, kV;
              if (Object.getPrototypeOf(VV) !== Object.prototype && null !== Object.getPrototypeOf(VV)) throw new Error(`msgpack: can't encode a ${null!==(FV=null===(kV=VV.constructor)||void 0===kV?void 0:kV.name)&&void 0!==FV?FV:"object"}`);
              {
                const FV = Object.keys(VV);
                this.head(FV.length, 222, 128, 222, 223);
                for (const kV of FV) this.string(kV), this.value(VV[kV], GV + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof VV)
        }
      }
      number(VV) {
        Number.isInteger(VV) && VV >= -2147483648 && VV <= 4294967295 ? VV >= 0 ? VV < 128 ? this.u8(VV) : VV < 256 ? (this.u8(204), this.u8(VV)) : VV < 65536 ? (this.u8(205), this.u16(VV)) : (this.u8(206), this.u32(VV)) : VV >= -32 ? this.u8(VV + 256) : VV >= -128 ? (this.u8(208), this.u8(VV + 256)) : VV >= -32768 ? (this.u8(209), this.u16(VV + 65536)) : (this.u8(210), this.u32(VV >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, VV, !1), this.at += 8)
      }
      bigint(VV) {
        const GV = VV >= KV && VV <= yV;
        if (!GV && (VV < 0n || VV > IV)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(GV ? 211 : 207), this.room(8), GV ? this.view.setBigInt64(this.at, VV, !1) : this.view.setBigUint64(this.at, VV, !1), this.at += 8
      }
      string(VV) {
        const GV = fV.encode(VV);
        this.head(GV.length, 217, 160, 218, 219), this.room(GV.length), this.buf.set(GV, this.at), this.at += GV.length
      }
      head(VV, GV, FV, kV, iV) {
        FV >= 0 && VV < (160 === FV ? 32 : 16) ? this.u8(FV | VV) : GV !== kV && VV < 256 ? (this.u8(GV), this.u8(VV)) : VV < 65536 ? (this.u8(kV), this.u16(VV)) : (this.u8(iV), this.u32(VV))
      }
      room(VV) {
        if (this.at + VV <= this.buf.length) return;
        let GV = 2 * this.buf.length;
        for (; GV < this.at + VV;) GV *= 2;
        const FV = new Uint8Array(GV);
        FV.set(this.buf.subarray(0, this.at)), this.buf = FV, this.view = new DataView(FV.buffer)
      }
      u8(VV) {
        this.room(1), this.buf[this.at++] = VV
      }
      u16(VV) {
        this.room(2), this.view.setUint16(this.at, VV, !1), this.at += 2
      }
      u32(VV) {
        this.room(4), this.view.setUint32(this.at, VV, !1), this.at += 4
      }
    }
  },
  43977: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV
    });
    var kV = FV(43966);
    const iV = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class lV {
      constructor(VV) {
        this.buf = VV, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let VV = this.u8(),
          GV = 127 & VV,
          FV = 128;
        for (; 128 & VV;) {
          if (FV > 2 ** 63) throw new RangeError("avro: varint too long");
          VV = this.u8(), GV += (127 & VV) * FV, FV *= 128
        }
        return GV % 2 === 1 ? -(GV + 1) / 2 : GV / 2
      }
      float() {
        const VV = this.take(4);
        return this.floats().getFloat32(VV, !0)
      }
      double() {
        const VV = this.take(8);
        return this.floats().getFloat64(VV, !0)
      }
      str() {
        const VV = this.size(),
          GV = this.take(VV),
          FV = GV + VV;
        if (VV <= 32) {
          let VV = "";
          for (let kV = GV; kV < FV; kV++) {
            const lV = this.buf[kV];
            if (lV >= 128) return iV.decode(this.buf.subarray(GV, FV));
            VV += String.fromCharCode(lV)
          }
          return VV
        }
        return iV.decode(this.buf.subarray(GV, FV))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(VV) {
        const GV = this.take(VV);
        return this.buf.slice(GV, GV + VV)
      }
      index(VV) {
        const GV = this.long();
        if (!(GV >= 0 && GV < VV)) throw new RangeError(`avro: index ${GV} of ${VV}`);
        return GV
      }
      TX(VV) {
        const GV = [];
        for (let FV = this.long(); 0 !== FV; FV = this.long()) {
          FV = this.block(FV);
          for (let kV = 0; kV < FV; kV++) GV.push(VV(this))
        }
        return GV
      }
      map(VV) {
        const GV = {};
        for (let FV = this.long(); 0 !== FV; FV = this.long()) {
          FV = this.block(FV);
          for (let kV = 0; kV < FV; kV++) {
            GV[this.str()] = VV(this)
          }
        }
        return GV
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(VV) {
        let GV = VV;
        if (GV < 0 && (GV = -GV, this.long()), GV > this.buf.length - this.at) throw new RangeError(`avro: block of ${GV} items in ${this.buf.length-this.at} bytes`);
        return GV
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const VV = this.long();
        if (VV < 0) throw new RangeError(`avro: length ${VV}`);
        return VV
      }
      u8() {
        const VV = this.buf[this.at];
        if (void 0 === VV) throw new RangeError("avro: truncated");
        return this.at++, VV
      }
      take(VV) {
        const GV = this.at;
        if (VV > this.buf.length - GV) throw new RangeError("avro: truncated");
        return this.at = GV + VV, GV
      }
    }

    function fV(VV, GV) {
      const FV = new lV(GV),
        iV = (0, kV.cb)(VV, FV);
      return FV.end(), iV
    }
  },
  43966: (VV, GV, FV) => {
    FV.d(GV, {
      $: () => yV,
      C: () => pV,
      E: () => iV,
      F: () => KV,
      I: () => LV,
      L: () => TV,
      O: () => AV,
      P: () => tV,
      R: () => dV,
      S: () => XV,
      T: () => cV,
      W: () => jV,
      X: () => wV,
      Y: () => RV,
      cb: () => aV,
      d: () => OV,
      g: () => eV,
      k: () => gV,
      m: () => YV,
      o: () => qV,
      p: () => kV,
      r: () => lV,
      v: () => oV,
      w: () => MV,
      x: () => IV,
      z: () => fV
    });
    const kV = 2,
      iV = 12,
      lV = 27,
      fV = 40,
      KV = 52,
      yV = 59,
      IV = 63,
      dV = 83,
      XV = 84,
      MV = 89,
      LV = 91,
      jV = 93,
      RV = 94,
      eV = 95,
      gV = 97,
      YV = 101,
      wV = 102,
      oV = 73,
      OV = 16,
      tV = 86,
      qV = 60,
      AV = 17,
      TV = 56,
      cV = 100,
      pV = 81;

    function aV(VV, GV) {
      switch (VV) {
        case kV:
          return function(VV) {
            return {
              Ei: NV(VV),
              Zi: VV.float(),
              Wi: VV.long()
            }
          }(GV);
        case iV:
          return function(VV) {
            return {
              rG: UV(VV),
              ZG: UV(VV)
            }
          }(GV);
        case lV:
          return function(VV) {
            return {
              ml: VV.bool(),
              Dl: UV(VV)
            }
          }(GV);
        case fV:
          return GV.str();
        case KV:
          return function(VV) {
            return {
              id: VV.long(),
              xi: fG(VV)
            }
          }(GV);
        case yV:
          return function(VV) {
            return {
              eG: UV(VV),
              gG: yG(VV)
            }
          }(GV);
        case IV:
          return GV.str();
        case dV:
        case XV:
          return GV.long();
        case MV:
          return function(VV) {
            return {
              IV: VV.long(),
              dV: VV.bool(),
              XV: VV.float()
            }
          }(GV);
        case LV:
          return GV.long();
        case jV:
          return function(VV) {
            return {
              GV: VV.bool(),
              FV: XG(VV)
            }
          }(GV);
        case RV:
          return function(VV) {
            return {
              id: VV.str(),
              position: dG(VV),
              Ql: MG(VV),
              style: WV(VV),
              Gf: VV.bool()
            }
          }(GV);
        case eV:
          return function(VV) {
            return {
              id: UV(VV)
            }
          }(GV);
        case gV:
          return function(VV) {
            return {
              Cl: VV.long(),
              Ul: VV.str(),
              Jl: iG(VV),
              El: iG(VV),
              ul: UV(VV),
              rl: UV(VV),
              Zl: UV(VV),
              Wl: UV(VV),
              vl: UV(VV),
              Sl: iG(VV),
              Pl: iG(VV),
              Hl: UV(VV),
              nl: UV(VV),
              xl: UV(VV)
            }
          }(GV);
        case YV:
          return GV.str();
        case wV:
          return GV.long();
        case oV:
          return function(VV) {
            return {
              hk: VV.long(),
              Qk: VV.str(),
              Vi: VV.float()
            }
          }(GV);
        case OV:
          return function(VV) {
            return {
              WG: VV.bool(),
              vG: UV(VV),
              SG: VV.str(),
              PG: jG(VV),
              HG: jG(VV),
              nG: VV.bool(),
              xG: VV.long(),
              sG: RG(VV)
            }
          }(GV);
        case tV:
          return function(VV) {
            return {
              VV: UV(VV)
            }
          }(GV);
        case qV:
          return function(VV) {
            return {
              kV: VV.str(),
              iV: VV.str(),
              lV: eG(VV),
              fV: VV.str(),
              KV: hV(VV),
              yV: VV.float()
            }
          }(GV);
        case AV:
          return function(VV) {
            return {
              kV: VV.str(),
              iV: VV.str(),
              lV: eG(VV)
            }
          }(GV);
        case TV:
          return function(VV) {
            return VV.TX(gG)
          }(GV);
        case cV:
          return function(VV) {
            return {
              tV: wG(VV),
              pV: PV(VV)
            }
          }(GV);
        case pV:
          return function(VV) {
            return {
              AF: VV.bool(),
              TF: UV(VV),
              cF: OG(VV),
              aF: uG(VV),
              jk: VV.bool()
            }
          }(GV);
        default:
          throw new Error(`no reader for to-client message ${VV}`)
      }
    }

    function BV(VV) {
      return {
        entityName: VV.str()
      }
    }

    function mV(VV) {
      const GV = VV.index(4);
      return 0 === GV ? VV.str() : 1 === GV ? VV.long() : 2 === GV ? VV.bool() : BV(VV)
    }

    function DV(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return VV.map(mV)
      }(VV)
    }

    function CV(VV) {
      return {
        translationKey: VV.str(),
        params: DV(VV)
      }
    }

    function UV(VV) {
      return 0 === VV.index(2) ? null : VV.str()
    }

    function JV(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          color: UV(VV),
          colour: UV(VV),
          fontSize: UV(VV)
        }
      }(VV)
    }

    function EV(VV) {
      return {
        icon: VV.str(),
        style: JV(VV)
      }
    }

    function uV(VV) {
      const GV = VV.index(3);
      return 0 === GV ? {
        string: VV.str()
      } : 1 === GV ? {
        styledEntityName: BV(VV)
      } : {
        styledTranslatedText: CV(VV)
      }
    }

    function rV(VV) {
      const GV = VV.index(3);
      return 0 === GV ? null : 1 === GV ? VV.str() : VV.long()
    }

    function ZV(VV) {
      return 0 === VV.index(2) ? null : VV.float()
    }

    function WV(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          color: UV(VV),
          colour: UV(VV),
          fontWeight: rV(VV),
          fontStyle: UV(VV),
          fontSize: UV(VV),
          opacity: ZV(VV)
        }
      }(VV)
    }

    function vV(VV) {
      return {
        str: uV(VV),
        style: WV(VV),
        clickableUrl: UV(VV)
      }
    }

    function SV(VV) {
      return VV.str()
    }

    function PV(VV) {
      return VV.TX(SV)
    }

    function HV(VV) {
      return 0 === VV.index(2) ? null : PV(VV)
    }

    function nV(VV) {
      return {
        type: VV.str(),
        progress: VV.float(),
        width: UV(VV),
        height: UV(VV),
        colours: HV(VV),
        backgroundColour: UV(VV)
      }
    }

    function xV(VV) {
      return {
        type: VV.str(),
        action: VV.str(),
        style: WV(VV)
      }
    }

    function sV(VV) {
      const GV = VV.index(7);
      return 0 === GV ? {
        string: VV.str()
      } : 1 === GV ? {
        entityName: BV(VV)
      } : 2 === GV ? {
        translatedText: CV(VV)
      } : 3 === GV ? {
        styledIcon: EV(VV)
      } : 4 === GV ? {
        ui: vV(VV)
      } : 5 === GV ? {
        styledProgressBar: nV(VV)
      } : {
        styledKeyBinding: xV(VV)
      }
    }

    function NV(VV) {
      return VV.TX(sV)
    }
    const zV = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function bV(VV) {
      return zV[VV.index(5)]
    }

    function hV(VV) {
      return 0 === VV.index(2) ? null : VV.double()
    }

    function QV(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          bi: hV(VV),
          Qi: VV.double(),
          Vl: VV.double(),
          Gl: VV.bool(),
          description: NV(VV),
          Fl: VV.str(),
          scale: hV(VV),
          rotation: hV(VV)
        }
      }(VV)
    }

    function VG(VV) {
      return 0 === VV.index(2) ? null : VV.bool()
    }

    function GG(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          il: VV.double(),
          icon: VV.str(),
          label: NV(VV),
          fl: VV.bool(),
          scale: hV(VV),
          rotation: hV(VV),
          Kl: VG(VV)
        }
      }(VV)
    }

    function FG(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          bi: hV(VV),
          Il: VV.double(),
          dl: VV.double(),
          Xl: VV.double(),
          gravity: VV.double(),
          Ml: VV.double(),
          Ll: VV.double(),
          jl: VV.double(),
          Gl: VV.bool(),
          description: NV(VV),
          icon: UV(VV)
        }
      }(VV)
    }

    function kG(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          speed: VV.double(),
          el: VV.double(),
          label: NV(VV),
          icon: UV(VV),
          scale: hV(VV),
          rotation: hV(VV)
        }
      }(VV)
    }

    function iG(VV) {
      return 0 === VV.index(2) ? null : VV.long()
    }

    function lG(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          Yl: VV.long(),
          wl: VV.double(),
          ol: VV.double(),
          Ol: iG(VV),
          label: NV(VV),
          icon: UV(VV)
        }
      }(VV)
    }

    function fG(VV) {
      return {
        type: bV(VV),
        progressBar: QV(VV),
        timedClick: GG(VV),
        gravityBar: FG(VV),
        precisionBar: kG(VV),
        rhythmClick: lG(VV)
      }
    }
    const KG = ["playerGone", "rateLimited"];

    function yG(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return KG[VV.index(2)]
      }(VV)
    }

    function IG(VV) {
      return VV.float()
    }

    function dG(VV) {
      return VV.TX(IG)
    }

    function XG(VV) {
      return 0 === VV.index(2) ? null : dG(VV)
    }

    function MG(VV) {
      return 0 === VV.index(2) ? null : NV(VV)
    }

    function LG(VV) {
      return VV.long()
    }

    function jG(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return VV.TX(LG)
      }(VV)
    }

    function RG(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          LV: VV.str(),
          wV: VV.long()
        }
      }(VV)
    }

    function eG(VV) {
      const GV = VV.index(3);
      return 0 === GV ? null : 1 === GV ? VV.str() : CV(VV)
    }

    function gG(VV) {
      return {
        yi: VV.str(),
        Ii: VV.str(),
        di: VV.str()
      }
    }

    function YG(VV) {
      return {
        qV: VV.str(),
        AV: UV(VV),
        TV: UV(VV),
        cV: PV(VV)
      }
    }

    function wG(VV) {
      return VV.TX(YG)
    }

    function oG(VV) {
      return {
        pF: VV.str(),
        x: VV.long(),
        y: VV.long(),
        z: VV.long()
      }
    }

    function OG(VV) {
      return VV.TX(oG)
    }

    function tG(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          zF: VV.float(),
          bF: VV.long(),
          hF: VV.long()
        }
      }(VV)
    }

    function qG(VV) {
      return {
        blockName: VV.str(),
        vF: VV.bool(),
        SF: VV.bool(),
        PF: VV.bool(),
        HF: VV.float(),
        nF: VV.float(),
        xF: VV.long(),
        sF: tG(VV)
      }
    }

    function AG(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return VV.TX(qG)
      }(VV)
    }

    function TG(VV) {
      return {
        rF: VV.str(),
        ZF: AG(VV)
      }
    }

    function cG(VV) {
      return {
        blockName: VV.str(),
        frequency: VV.float()
      }
    }

    function pG(VV) {
      return VV.TX(cG)
    }

    function aG(VV) {
      return {
        Gk: VV.str(),
        Fk: VV.str(),
        frequency: VV.float(),
        kk: pG(VV)
      }
    }

    function BG(VV) {
      return VV.TX(aG)
    }

    function mG(VV) {
      return {
        blockName: VV.str(),
        radius: VV.long(),
        Kk: VV.long(),
        DF: VV.long(),
        CF: VV.long(),
        yk: VV.float()
      }
    }

    function DG(VV) {
      return VV.TX(mG)
    }

    function CG(VV) {
      return {
        DF: VV.long(),
        CF: VV.long(),
        UF: VV.long(),
        JF: VV.bool(),
        EF: TG(VV),
        QF: BG(VV),
        lk: DG(VV)
      }
    }

    function UG(VV) {
      return VV.TX(CG)
    }

    function JG(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          name: VV.str(),
          Mk: UV(VV)
        }
      }(VV)
    }

    function EG(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          terrain: JG(VV),
          Lk: DG(VV)
        }
      }(VV)
    }

    function uG(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          layers: UG(VV),
          Ik: EG(VV)
        }
      }(VV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);