export const id = 352;
export const ids = [352];
export const modules = {
  44704: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC,
      g: () => yC,
      k: () => gC
    });
    var IC = zC(44712),
      wC = zC(8707),
      cC = zC(44718);

    function gC(CC) {
      return CC.payloadKind === wC.Ec.Msgpack ? (0, IC.b)(CC.payload) : void 0
    }

    function yC(CC, FC) {
      if (FC.payloadKind === wC.Ec.Bytes || FC.payloadKind === wC.Ec.MsgpackBin) return (0, cC.e)(CC, FC.payload)
    }

    function kC(CC) {
      return null !== CC && "object" === typeof CC
    }
  },
  44725: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => pC,
      e: () => nC,
      g: () => MC,
      j: () => vC,
      m: () => tC
    });
    var IC = zC(8707),
      wC = zC(42602);
    const cC = new Map,
      gC = new Set,
      yC = new Set;
    let kC = 0,
      GC = 0;

    function vC(CC, FC) {
      let zC = cC.get(CC);
      return zC || (zC = new Set, cC.set(CC, zC)), zC.add(FC), () => {
        zC.delete(FC)
      }
    }

    function pC() {
      return 0 !== kC
    }

    function nC(CC) {
      return gC.add(CC), () => {
        gC.delete(CC)
      }
    }

    function MC(CC) {
      return yC.add(CC), () => {
        yC.delete(CC)
      }
    }
    const NC = "A raw message listener threw";

    function iC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gC;
      for (const IC of FC) try {
        IC()
      } catch (zC) {
        CC ? (0, wC.m)(zC, NC) : console.error(NC, zC)
      }
    }
    const tC = {
      fire: function(CC) {
        if ("connection" === CC.type) {
          const FC = CC.phase === IC.S.Activated && CC.conn !== kC && CC.conn > GC,
            zC = (CC.phase === IC.S.Left || CC.phase === IC.S.Closed) && CC.conn === kC;
          return void(FC || zC ? (kC = FC ? CC.conn : 0, iC(!0)) : CC.phase === IC.S.Resumed && 0 !== kC && CC.conn > GC && (kC = CC.conn, iC(!0, yC)))
        }
        const FC = cC.get(CC.ty);
        if (FC && CC.conn === kC && 0 !== kC)
          for (const IC of FC) try {
            IC(CC)
          } catch (zC) {
            (0, wC.m)(zC, NC)
          }
      },
      close: function(CC) {
        GC = Math.max(GC, CC, kC), 0 !== kC && (kC = 0, iC(!1))
      }
    }
  },
  44712: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      c: () => vC
    });
    const IC = new TextDecoder;

    function wC(CC) {
      const FC = new cC(CC),
        zC = FC.value();
      if (FC.at !== CC.length) throw new Error(`msgpack: ${CC.length-FC.at} bytes after the value`);
      return zC
    }
    class cC {
      constructor(CC) {
        this.bytes = CC, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(CC.buffer, CC.byteOffset, CC.byteLength)
      }
      value() {
        const CC = this.u8();
        if (CC <= 127) return CC;
        if (CC >= 224) return CC - 256;
        if (CC >= 128 && CC <= 143) return this.map(15 & CC);
        if (CC >= 144 && CC <= 159) return this.array(15 & CC);
        if (CC >= 160 && CC <= 191) return this.str(31 & CC);
        switch (CC) {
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
            throw new Error(`msgpack: unknown byte 0x${CC.toString(16)} at ${this.at-1}`)
        }
      }
      take(CC) {
        const FC = this.at;
        if (FC + CC > this.bytes.length) throw new Error(`msgpack: ${CC} bytes past the end at ${FC}`);
        return this.at = FC + CC, FC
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
      int64(CC) {
        const FC = this.take(8);
        return CC ? this.view.getBigInt64(FC, !1) : this.view.getBigUint64(FC, !1)
      }
      str(CC) {
        const FC = this.take(CC),
          zC = this.bytes;
        if (CC < 16) {
          let wC = "";
          for (let cC = FC; cC < FC + CC; cC++) {
            const gC = zC[cC];
            if (gC >= 128) return IC.decode(zC.subarray(FC, FC + CC));
            wC += String.fromCharCode(gC)
          }
          return wC
        }
        return IC.decode(zC.subarray(FC, FC + CC))
      }
      bin(CC) {
        const FC = this.take(CC);
        return this.bytes.subarray(FC, FC + CC)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(CC) {
        this.enter();
        const FC = [];
        for (let zC = 0; zC < CC; zC++) FC.push(this.value());
        return this.depth--, FC
      }
      map(CC) {
        this.enter();
        const FC = {};
        for (let zC = 0; zC < CC; zC++) {
          const CC = this.value(),
            zC = this.value();
          FC["__proto__" === CC ? "__proto_" : String(CC)] = zC
        }
        return this.depth--, FC
      }
      ext(CC) {
        const FC = this.view.getInt8(this.take(1)),
          zC = this.take(CC);
        if (0 !== FC) {
          if (-1 === FC) {
            if (1 === CC) return new Date(NaN);
            if (4 === CC) return new Date(1e3 * this.view.getUint32(zC, !1));
            if (8 === CC) {
              const CC = this.view.getUint32(zC, !1),
                FC = CC >>> 2,
                IC = 4294967296 * (3 & CC) + this.view.getUint32(zC + 4, !1);
              return new Date(1e3 * IC + FC / 1e6)
            }
            if (12 === CC) {
              const CC = this.view.getUint32(zC, !1),
                FC = 4294967296 * this.view.getInt32(zC + 4, !1) + this.view.getUint32(zC + 8, !1);
              return new Date(1e3 * FC + CC / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${FC} of ${CC} bytes`)
        }
      }
    }
    const gC = new TextEncoder,
      yC = -(2n ** 63n),
      kC = 2n ** 63n - 1n,
      GC = 2n ** 64n - 1n;

    function vC(CC) {
      const FC = new pC;
      return FC.value(CC, 0), FC.bytes()
    }
    class pC {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(CC, FC) {
        if (FC > 512) throw new Error("msgpack: nested too deep");
        switch (typeof CC) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(CC ? 195 : 194);
          case "number":
            return void this.number(CC);
          case "bigint":
            return void this.bigint(CC);
          case "string":
            return void this.string(CC);
          case "object":
            if (null === CC) this.u8(192);
            else if (CC instanceof Uint8Array) this.head(CC.length, 196, -1, 197, 198), this.room(CC.length), this.buf.set(CC, this.at), this.at += CC.length;
            else if (Array.isArray(CC)) {
              this.head(CC.length, 220, 144, 220, 221);
              for (const zC of CC) this.value(zC, FC + 1)
            } else {
              var zC, IC;
              if (Object.getPrototypeOf(CC) !== Object.prototype && null !== Object.getPrototypeOf(CC)) throw new Error(`msgpack: can't encode a ${null!==(zC=null===(IC=CC.constructor)||void 0===IC?void 0:IC.name)&&void 0!==zC?zC:"object"}`);
              {
                const zC = Object.keys(CC);
                this.head(zC.length, 222, 128, 222, 223);
                for (const IC of zC) this.string(IC), this.value(CC[IC], FC + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof CC)
        }
      }
      number(CC) {
        Number.isInteger(CC) && CC >= -2147483648 && CC <= 4294967295 ? CC >= 0 ? CC < 128 ? this.u8(CC) : CC < 256 ? (this.u8(204), this.u8(CC)) : CC < 65536 ? (this.u8(205), this.u16(CC)) : (this.u8(206), this.u32(CC)) : CC >= -32 ? this.u8(CC + 256) : CC >= -128 ? (this.u8(208), this.u8(CC + 256)) : CC >= -32768 ? (this.u8(209), this.u16(CC + 65536)) : (this.u8(210), this.u32(CC >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, CC, !1), this.at += 8)
      }
      bigint(CC) {
        const FC = CC >= yC && CC <= kC;
        if (!FC && (CC < 0n || CC > GC)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(FC ? 211 : 207), this.room(8), FC ? this.view.setBigInt64(this.at, CC, !1) : this.view.setBigUint64(this.at, CC, !1), this.at += 8
      }
      string(CC) {
        const FC = gC.encode(CC);
        this.head(FC.length, 217, 160, 218, 219), this.room(FC.length), this.buf.set(FC, this.at), this.at += FC.length
      }
      head(CC, FC, zC, IC, wC) {
        zC >= 0 && CC < (160 === zC ? 32 : 16) ? this.u8(zC | CC) : FC !== IC && CC < 256 ? (this.u8(FC), this.u8(CC)) : CC < 65536 ? (this.u8(IC), this.u16(CC)) : (this.u8(wC), this.u32(CC))
      }
      room(CC) {
        if (this.at + CC <= this.buf.length) return;
        let FC = 2 * this.buf.length;
        for (; FC < this.at + CC;) FC *= 2;
        const zC = new Uint8Array(FC);
        zC.set(this.buf.subarray(0, this.at)), this.buf = zC, this.view = new DataView(zC.buffer)
      }
      u8(CC) {
        this.room(1), this.buf[this.at++] = CC
      }
      u16(CC) {
        this.room(2), this.view.setUint16(this.at, CC, !1), this.at += 2
      }
      u32(CC) {
        this.room(4), this.view.setUint32(this.at, CC, !1), this.at += 4
      }
    }
  },
  44718: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC
    });
    var IC = zC(44700);
    const wC = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class cC {
      constructor(CC) {
        this.buf = CC, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let CC = this.u8(),
          FC = 127 & CC,
          zC = 128;
        for (; 128 & CC;) {
          if (zC > 2 ** 63) throw new RangeError("avro: varint too long");
          CC = this.u8(), FC += (127 & CC) * zC, zC *= 128
        }
        return FC % 2 === 1 ? -(FC + 1) / 2 : FC / 2
      }
      float() {
        const CC = this.take(4);
        return this.floats().getFloat32(CC, !0)
      }
      double() {
        const CC = this.take(8);
        return this.floats().getFloat64(CC, !0)
      }
      str() {
        const CC = this.size(),
          FC = this.take(CC),
          zC = FC + CC;
        if (CC <= 32) {
          let CC = "";
          for (let IC = FC; IC < zC; IC++) {
            const cC = this.buf[IC];
            if (cC >= 128) return wC.decode(this.buf.subarray(FC, zC));
            CC += String.fromCharCode(cC)
          }
          return CC
        }
        return wC.decode(this.buf.subarray(FC, zC))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(CC) {
        const FC = this.take(CC);
        return this.buf.slice(FC, FC + CC)
      }
      index(CC) {
        const FC = this.long();
        if (!(FC >= 0 && FC < CC)) throw new RangeError(`avro: index ${FC} of ${CC}`);
        return FC
      }
      Ap(CC) {
        const FC = [];
        for (let zC = this.long(); 0 !== zC; zC = this.long()) {
          zC = this.block(zC);
          for (let IC = 0; IC < zC; IC++) FC.push(CC(this))
        }
        return FC
      }
      map(CC) {
        const FC = {};
        for (let zC = this.long(); 0 !== zC; zC = this.long()) {
          zC = this.block(zC);
          for (let IC = 0; IC < zC; IC++) {
            FC[this.str()] = CC(this)
          }
        }
        return FC
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(CC) {
        let FC = CC;
        if (FC < 0 && (FC = -FC, this.long()), FC > this.buf.length - this.at) throw new RangeError(`avro: block of ${FC} items in ${this.buf.length-this.at} bytes`);
        return FC
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const CC = this.long();
        if (CC < 0) throw new RangeError(`avro: length ${CC}`);
        return CC
      }
      u8() {
        const CC = this.buf[this.at];
        if (void 0 === CC) throw new RangeError("avro: truncated");
        return this.at++, CC
      }
      take(CC) {
        const FC = this.at;
        if (CC > this.buf.length - FC) throw new RangeError("avro: truncated");
        return this.at = FC + CC, FC
      }
    }

    function gC(CC, FC) {
      const zC = new cC(FC),
        wC = (0, IC.pb)(CC, zC);
      return zC.end(), wC
    }
  },
  44700: (CC, FC, zC) => {
    zC.d(FC, {
      B: () => GC,
      C: () => gC,
      G: () => OC,
      K: () => wC,
      L: () => yC,
      N: () => MC,
      R: () => HC,
      U: () => aC,
      X: () => WC,
      Z: () => vC,
      ab: () => pC,
      cb: () => RC,
      e: () => PC,
      eb: () => NC,
      hb: () => UC,
      i: () => tC,
      ib: () => iC,
      m: () => JC,
      mb: () => kC,
      o: () => fC,
      pb: () => bC,
      r: () => VC,
      u: () => IC,
      v: () => cC,
      w: () => SC,
      z: () => nC
    });
    const IC = 2,
      wC = 12,
      cC = 27,
      gC = 40,
      yC = 52,
      kC = 59,
      GC = 63,
      vC = 83,
      pC = 84,
      nC = 89,
      MC = 91,
      NC = 93,
      iC = 94,
      tC = 95,
      JC = 97,
      fC = 101,
      UC = 102,
      SC = 73,
      PC = 16,
      WC = 86,
      VC = 60,
      aC = 17,
      HC = 56,
      RC = 100,
      OC = 81;

    function bC(CC, FC) {
      switch (CC) {
        case IC:
          return oC(FC);
        case wC:
          return CF(FC);
        case cC:
          return FF(FC);
        case gC:
          return FC.str();
        case yC:
          return fF(FC);
        case kC:
          return WF(FC);
        case GC:
          return FC.str();
        case vC:
        case pC:
          return FC.long();
        case nC:
          return VF(FC);
        case MC:
          return FC.long();
        case NC:
          return OF(FC);
        case iC:
          return xF(FC);
        case tC:
          return ZF(FC);
        case JC:
          return EF(FC);
        case fC:
          return FC.str();
        case UC:
          return FC.long();
        case SC:
          return QF(FC);
        case PC:
          return TF(FC);
        case WC:
          return BF(FC);
        case VC:
          return mF(FC);
        case aC:
          return LF(FC);
        case HC:
          return eF(FC);
        case RC:
          return KF(FC);
        case OC:
          return Pz(FC);
        default:
          throw new Error(`no reader for to-client message ${CC}`)
      }
    }

    function xC(CC) {
      return {
        entityName: CC.str()
      }
    }

    function ZC(CC) {
      const FC = CC.index(4);
      return 0 === FC ? CC.str() : 1 === FC ? CC.long() : 2 === FC ? CC.bool() : xC(CC)
    }

    function EC(CC) {
      return CC.map(ZC)
    }

    function QC(CC) {
      return 0 === CC.index(2) ? null : EC(CC)
    }

    function DC(CC) {
      return {
        translationKey: CC.str(),
        params: QC(CC)
      }
    }

    function uC(CC) {
      return 0 === CC.index(2) ? null : CC.str()
    }

    function qC(CC) {
      return {
        color: uC(CC),
        colour: uC(CC),
        fontSize: uC(CC)
      }
    }

    function dC(CC) {
      return 0 === CC.index(2) ? null : qC(CC)
    }

    function hC(CC) {
      return {
        icon: CC.str(),
        style: dC(CC)
      }
    }

    function TC(CC) {
      const FC = CC.index(3);
      return 0 === FC ? {
        string: CC.str()
      } : 1 === FC ? {
        styledEntityName: xC(CC)
      } : {
        styledTranslatedText: DC(CC)
      }
    }

    function BC(CC) {
      const FC = CC.index(3);
      return 0 === FC ? null : 1 === FC ? CC.str() : CC.long()
    }

    function XC(CC) {
      return 0 === CC.index(2) ? null : CC.float()
    }

    function mC(CC) {
      return {
        color: uC(CC),
        colour: uC(CC),
        fontWeight: BC(CC),
        fontStyle: uC(CC),
        fontSize: uC(CC),
        opacity: XC(CC)
      }
    }

    function LC(CC) {
      return 0 === CC.index(2) ? null : mC(CC)
    }

    function lC(CC) {
      return {
        str: TC(CC),
        style: LC(CC),
        clickableUrl: uC(CC)
      }
    }

    function eC(CC) {
      return CC.str()
    }

    function sC(CC) {
      return CC.Ap(eC)
    }

    function jC(CC) {
      return 0 === CC.index(2) ? null : sC(CC)
    }

    function KC(CC) {
      return {
        type: CC.str(),
        progress: CC.float(),
        width: uC(CC),
        height: uC(CC),
        colours: jC(CC),
        backgroundColour: uC(CC)
      }
    }

    function YC(CC) {
      return {
        type: CC.str(),
        action: CC.str(),
        style: LC(CC)
      }
    }

    function rC(CC) {
      const FC = CC.index(7);
      return 0 === FC ? {
        string: CC.str()
      } : 1 === FC ? {
        entityName: xC(CC)
      } : 2 === FC ? {
        translatedText: DC(CC)
      } : 3 === FC ? {
        styledIcon: hC(CC)
      } : 4 === FC ? {
        yF: lC(CC)
      } : 5 === FC ? {
        styledProgressBar: KC(CC)
      } : {
        styledKeyBinding: YC(CC)
      }
    }

    function AC(CC) {
      return CC.Ap(rC)
    }

    function oC(CC) {
      return {
        gF: AC(CC),
        GF: CC.float(),
        vF: CC.long()
      }
    }

    function CF(CC) {
      return {
        JI: uC(CC),
        fI: uC(CC)
      }
    }

    function FF(CC) {
      return {
        fF: CC.bool(),
        UF: uC(CC)
      }
    }
    const zF = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function IF(CC) {
      return zF[CC.index(5)]
    }

    function wF(CC) {
      return 0 === CC.index(2) ? null : CC.double()
    }

    function cF(CC) {
      return {
        bc: wF(CC),
        xc: CC.double(),
        Zc: CC.double(),
        Ec: CC.bool(),
        description: AC(CC),
        Qc: CC.str(),
        scale: wF(CC),
        rotation: wF(CC)
      }
    }

    function gF(CC) {
      return 0 === CC.index(2) ? null : cF(CC)
    }

    function yF(CC) {
      return 0 === CC.index(2) ? null : CC.bool()
    }

    function kF(CC) {
      return {
        uc: CC.double(),
        icon: CC.str(),
        label: AC(CC),
        qc: CC.bool(),
        scale: wF(CC),
        rotation: wF(CC),
        dc: yF(CC)
      }
    }

    function GF(CC) {
      return 0 === CC.index(2) ? null : kF(CC)
    }

    function vF(CC) {
      return {
        bc: wF(CC),
        Tc: CC.double(),
        Bc: CC.double(),
        Xc: CC.double(),
        gravity: CC.double(),
        mc: CC.double(),
        Lc: CC.double(),
        lc: CC.double(),
        Ec: CC.bool(),
        description: AC(CC),
        icon: uC(CC)
      }
    }

    function pF(CC) {
      return 0 === CC.index(2) ? null : vF(CC)
    }

    function nF(CC) {
      return {
        speed: CC.double(),
        jc: CC.double(),
        label: AC(CC),
        icon: uC(CC),
        scale: wF(CC),
        rotation: wF(CC)
      }
    }

    function MF(CC) {
      return 0 === CC.index(2) ? null : nF(CC)
    }

    function NF(CC) {
      return 0 === CC.index(2) ? null : CC.long()
    }

    function iF(CC) {
      return {
        Yc: CC.long(),
        rc: CC.double(),
        Ac: CC.double(),
        oc: NF(CC),
        label: AC(CC),
        icon: uC(CC)
      }
    }

    function tF(CC) {
      return 0 === CC.index(2) ? null : iF(CC)
    }

    function JF(CC) {
      return {
        type: IF(CC),
        progressBar: gF(CC),
        timedClick: GF(CC),
        gravityBar: pF(CC),
        precisionBar: MF(CC),
        rhythmClick: tF(CC)
      }
    }

    function fF(CC) {
      return {
        id: CC.long(),
        Vc: JF(CC)
      }
    }
    const UF = ["playerGone", "rateLimited"];

    function SF(CC) {
      return UF[CC.index(2)]
    }

    function PF(CC) {
      return 0 === CC.index(2) ? null : SF(CC)
    }

    function WF(CC) {
      return {
        SF: uC(CC),
        PF: PF(CC)
      }
    }

    function VF(CC) {
      return {
        Lz: CC.long(),
        lz: CC.bool(),
        ez: CC.float()
      }
    }

    function aF(CC) {
      return CC.float()
    }

    function HF(CC) {
      return CC.Ap(aF)
    }

    function RF(CC) {
      return 0 === CC.index(2) ? null : HF(CC)
    }

    function OF(CC) {
      return {
        gC: CC.bool(),
        yC: RF(CC)
      }
    }

    function bF(CC) {
      return 0 === CC.index(2) ? null : AC(CC)
    }

    function xF(CC) {
      return {
        id: CC.str(),
        position: HF(CC),
        sz: bF(CC),
        style: LC(CC),
        Kz: CC.bool()
      }
    }

    function ZF(CC) {
      return {
        id: uC(CC)
      }
    }

    function EF(CC) {
      return {
        QF: CC.long(),
        DF: CC.str(),
        uF: NF(CC),
        qF: NF(CC),
        dF: uC(CC),
        hF: uC(CC),
        TF: uC(CC),
        BF: uC(CC),
        XF: uC(CC),
        mF: NF(CC),
        LF: NF(CC),
        lF: uC(CC),
        eF: uC(CC),
        sF: uC(CC)
      }
    }

    function QF(CC) {
      return {
        yI: CC.long(),
        kI: CC.str(),
        GI: CC.float()
      }
    }

    function DF(CC) {
      return CC.long()
    }

    function uF(CC) {
      return CC.Ap(DF)
    }

    function qF(CC) {
      return 0 === CC.index(2) ? null : uF(CC)
    }

    function dF(CC) {
      return {
        oz: CC.str(),
        cI: CC.long()
      }
    }

    function hF(CC) {
      return 0 === CC.index(2) ? null : dF(CC)
    }

    function TF(CC) {
      return {
        Ng: CC.bool(),
        ig: uC(CC),
        tg: CC.str(),
        Jg: qF(CC),
        fg: qF(CC),
        Ug: CC.bool(),
        Sg: CC.long(),
        Pg: hF(CC)
      }
    }

    function BF(CC) {
      return {
        aI: uC(CC)
      }
    }

    function XF(CC) {
      const FC = CC.index(3);
      return 0 === FC ? null : 1 === FC ? CC.str() : DC(CC)
    }

    function mF(CC) {
      return {
        Dz: CC.str(),
        uz: CC.str(),
        qz: XF(CC),
        dz: CC.str(),
        hz: wF(CC),
        Tz: CC.float()
      }
    }

    function LF(CC) {
      return {
        Dz: CC.str(),
        uz: CC.str(),
        qz: XF(CC)
      }
    }

    function lF(CC) {
      return {
        Sc: CC.str(),
        Pc: CC.str(),
        Wc: CC.str()
      }
    }

    function eF(CC) {
      return CC.Ap(lF)
    }

    function sF(CC) {
      return {
        Gg: CC.str(),
        vg: uC(CC),
        pg: uC(CC),
        ng: sC(CC)
      }
    }

    function jF(CC) {
      return CC.Ap(sF)
    }

    function KF(CC) {
      return {
        kg: jF(CC),
        Mg: sC(CC)
      }
    }

    function YF(CC) {
      return {
        Rw: CC.str(),
        x: CC.long(),
        y: CC.long(),
        z: CC.long()
      }
    }

    function rF(CC) {
      return CC.Ap(YF)
    }

    function AF(CC) {
      return {
        Yw: CC.float(),
        rw: CC.long(),
        Aw: CC.long()
      }
    }

    function oF(CC) {
      return 0 === CC.index(2) ? null : AF(CC)
    }

    function Cz(CC) {
      return {
        blockName: CC.str(),
        Bw: CC.bool(),
        Xw: CC.bool(),
        mw: CC.bool(),
        Lw: CC.float(),
        lw: CC.float(),
        ew: CC.long(),
        jw: oF(CC)
      }
    }

    function Fz(CC) {
      return CC.Ap(Cz)
    }

    function zz(CC) {
      return 0 === CC.index(2) ? null : Fz(CC)
    }

    function Iz(CC) {
      return {
        dw: CC.str(),
        hw: zz(CC)
      }
    }

    function wz(CC) {
      return {
        blockName: CC.str(),
        frequency: CC.float()
      }
    }

    function cz(CC) {
      return CC.Ap(wz)
    }

    function gz(CC) {
      return {
        Fc: CC.str(),
        zc: CC.str(),
        frequency: CC.float(),
        Ic: cz(CC)
      }
    }

    function yz(CC) {
      return CC.Ap(gz)
    }

    function kz(CC) {
      return {
        blockName: CC.str(),
        radius: CC.long(),
        kc: CC.long(),
        Zw: CC.long(),
        Ew: CC.long(),
        Gc: CC.float()
      }
    }

    function Gz(CC) {
      return CC.Ap(kz)
    }

    function vz(CC) {
      return {
        Zw: CC.long(),
        Ew: CC.long(),
        Qw: CC.long(),
        Dw: CC.bool(),
        uw: Iz(CC),
        ow: yz(CC),
        gc: Gz(CC)
      }
    }

    function pz(CC) {
      return CC.Ap(vz)
    }

    function nz(CC) {
      return {
        name: CC.str(),
        Nc: uC(CC)
      }
    }

    function Mz(CC) {
      return 0 === CC.index(2) ? null : nz(CC)
    }

    function Nz(CC) {
      return {
        terrain: Mz(CC),
        tc: Gz(CC)
      }
    }

    function iz(CC) {
      return 0 === CC.index(2) ? null : Nz(CC)
    }

    function tz(CC) {
      return {
        x: CC.long(),
        z: CC.long()
      }
    }

    function Jz(CC) {
      return CC.Ap(tz)
    }

    function fz(CC) {
      return 0 === CC.index(2) ? null : Jz(CC)
    }

    function Uz(CC) {
      return {
        layers: pz(CC),
        vc: iz(CC),
        Jc: fz(CC)
      }
    }

    function Sz(CC) {
      return 0 === CC.index(2) ? null : Uz(CC)
    }

    function Pz(CC) {
      return {
        Vw: CC.bool(),
        aw: uC(CC),
        Hw: rF(CC),
        Ow: Sz(CC),
        Uc: CC.bool()
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);