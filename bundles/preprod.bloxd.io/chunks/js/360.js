export const id = 360;
export const ids = [360];
export const modules = {
  55100: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => hf,
      g: () => dZ,
      ChangeSet: () => EZ,
      h: () => Xf,
      k: () => DZ,
      n: () => Hf,
      q: () => FZ,
      u: () => XZ,
      w: () => sf,
      B: () => Of,
      A: () => Ff,
      C: () => Uf,
      E: () => Jf,
      G: () => jZ,
      H: () => uZ,
      K: () => bf,
      L: () => SZ,
      N: () => eZ,
      O: () => Pf,
      S: () => QQ,
      T: () => WZ,
      X: () => aQ,
      $: () => LZ
    });
    let aZ = [],
      sZ = [];

    function GZ(ZZ) {
      if (ZZ < 768) return !1;
      for (let fZ = 0, QZ = aZ.length;;) {
        let GZ = fZ + QZ >> 1;
        if (ZZ < aZ[GZ]) QZ = GZ;
        else {
          if (!(ZZ >= sZ[GZ])) return !0;
          fZ = GZ + 1
        }
        if (fZ == QZ) return !1
      }
    }

    function pZ(ZZ) {
      return ZZ >= 127462 && ZZ <= 127487
    }(() => {
      let ZZ = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((ZZ => ZZ ? parseInt(ZZ, 36) : 1));
      for (let fZ = 0, QZ = 0; fZ < ZZ.length; fZ++)(fZ % 2 ? sZ : aZ).push(QZ += ZZ[fZ])
    })();
    const yZ = 8205;

    function rZ(ZZ, fZ) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? NZ : gZ)(ZZ, fZ, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function NZ(ZZ, fZ, QZ) {
      if (fZ == ZZ.length) return fZ;
      fZ && CZ(ZZ.charCodeAt(fZ)) && KZ(ZZ.charCodeAt(fZ - 1)) && fZ--;
      let aZ = IZ(ZZ, fZ);
      for (fZ += vZ(aZ); fZ < ZZ.length;) {
        let sZ = IZ(ZZ, fZ);
        if (aZ == yZ || sZ == yZ || QZ && GZ(sZ)) fZ += vZ(sZ), aZ = sZ;
        else {
          if (!pZ(sZ)) break;
          {
            let QZ = 0,
              aZ = fZ - 2;
            for (; aZ >= 0 && pZ(IZ(ZZ, aZ));) QZ++, aZ -= 2;
            if (QZ % 2 == 0) break;
            fZ += 2
          }
        }
      }
      return fZ
    }

    function gZ(ZZ, fZ, QZ) {
      for (; fZ > 0;) {
        let aZ = NZ(ZZ, fZ - 2, QZ);
        if (aZ < fZ) return aZ;
        fZ--
      }
      return 0
    }

    function IZ(ZZ, fZ) {
      let QZ = ZZ.charCodeAt(fZ);
      if (!KZ(QZ) || fZ + 1 == ZZ.length) return QZ;
      let aZ = ZZ.charCodeAt(fZ + 1);
      return CZ(aZ) ? aZ - 56320 + (QZ - 55296 << 10) + 65536 : QZ
    }

    function CZ(ZZ) {
      return ZZ >= 56320 && ZZ < 57344
    }

    function KZ(ZZ) {
      return ZZ >= 55296 && ZZ < 56320
    }

    function vZ(ZZ) {
      return ZZ < 65536 ? 1 : 2
    }
    class uZ {
      lineAt(ZZ) {
        if (ZZ < 0 || ZZ > this.length) throw new RangeError(`Invalid position ${ZZ} in document of length ${this.length}`);
        return this.lineInner(ZZ, !1, 1, 0)
      }
      line(ZZ) {
        if (ZZ < 1 || ZZ > this.lines) throw new RangeError(`Invalid line number ${ZZ} in ${this.lines}-line document`);
        return this.lineInner(ZZ, !0, 1, 0)
      }
      replace(ZZ, fZ, QZ) {
        [ZZ, fZ] = AZ(this, ZZ, fZ);
        let aZ = [];
        return this.decompose(0, ZZ, aZ, 2), QZ.length && QZ.decompose(0, QZ.length, aZ, 3), this.decompose(fZ, this.length, aZ, 1), zZ.from(aZ, this.length - (fZ - ZZ) + QZ.length)
      }
      append(ZZ) {
        return this.replace(this.length, this.length, ZZ)
      }
      slice(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [ZZ, fZ] = AZ(this, ZZ, fZ);
        let QZ = [];
        return this.decompose(ZZ, fZ, QZ, 0), zZ.from(QZ, fZ - ZZ)
      }
      eq(ZZ) {
        if (ZZ == this) return !0;
        if (ZZ.length != this.length || ZZ.lines != this.lines) return !1;
        let fZ = this.scanIdentical(ZZ, 1),
          QZ = this.length - this.scanIdentical(ZZ, -1),
          aZ = new nZ(this),
          sZ = new nZ(ZZ);
        for (let GZ = fZ, pZ = fZ;;) {
          if (aZ.next(GZ), sZ.next(GZ), GZ = 0, aZ.lineBreak != sZ.lineBreak || aZ.done != sZ.done || aZ.value != sZ.value) return !1;
          if (pZ += aZ.value.length, aZ.done || pZ >= QZ) return !0
        }
      }
      iter() {
        return new nZ(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new JZ(this, ZZ, fZ)
      }
      iterLines(ZZ, fZ) {
        let QZ;
        if (null == ZZ) QZ = this.iter();
        else {
          null == fZ && (fZ = this.lines + 1);
          let aZ = this.line(ZZ).from;
          QZ = this.iterRange(aZ, Math.max(aZ, fZ == this.lines + 1 ? this.length : fZ <= 1 ? 0 : this.line(fZ - 1).to))
        }
        return new cZ(QZ)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let ZZ = [];
        return this.flatten(ZZ), ZZ
      }
      constructor() {}
      static of (ZZ) {
        if (0 == ZZ.length) throw new RangeError("A document must have at least one line");
        return 1 != ZZ.length || ZZ[0] ? ZZ.length <= 32 ? new qZ(ZZ) : zZ.from(qZ.split(ZZ, [])) : uZ.empty
      }
    }
    class qZ extends uZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ZZ) {
          let fZ = -1;
          for (let QZ of ZZ) fZ += QZ.length + 1;
          return fZ
        }(ZZ);
        super(), this.text = ZZ, this.length = fZ
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(ZZ, fZ, QZ, aZ) {
        for (let sZ = 0;; sZ++) {
          let GZ = this.text[sZ],
            pZ = aZ + GZ.length;
          if ((fZ ? QZ : pZ) >= ZZ) return new bZ(aZ, pZ, QZ, GZ);
          aZ = pZ + 1, QZ++
        }
      }
      decompose(ZZ, fZ, QZ, aZ) {
        let sZ = ZZ <= 0 && fZ >= this.length ? this : new qZ(oZ(this.text, ZZ, fZ), Math.min(fZ, this.length) - Math.max(0, ZZ));
        if (1 & aZ) {
          let ZZ = QZ.pop(),
            fZ = hZ(sZ.text, ZZ.text.slice(), 0, sZ.length);
          if (fZ.length <= 32) QZ.push(new qZ(fZ, ZZ.length + sZ.length));
          else {
            let ZZ = fZ.length >> 1;
            QZ.push(new qZ(fZ.slice(0, ZZ)), new qZ(fZ.slice(ZZ)))
          }
        } else QZ.push(sZ)
      }
      replace(ZZ, fZ, QZ) {
        if (!(QZ instanceof qZ)) return super.replace(ZZ, fZ, QZ);
        [ZZ, fZ] = AZ(this, ZZ, fZ);
        let aZ = hZ(this.text, hZ(QZ.text, oZ(this.text, 0, ZZ)), fZ),
          sZ = this.length + QZ.length - (fZ - ZZ);
        return aZ.length <= 32 ? new qZ(aZ, sZ) : zZ.from(qZ.split(aZ, []), sZ)
      }
      sliceString(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ZZ, fZ] = AZ(this, ZZ, fZ);
        let aZ = "";
        for (let sZ = 0, GZ = 0; sZ <= fZ && GZ < this.text.length; GZ++) {
          let pZ = this.text[GZ],
            yZ = sZ + pZ.length;
          sZ > ZZ && GZ && (aZ += QZ), ZZ < yZ && fZ > sZ && (aZ += pZ.slice(Math.max(0, ZZ - sZ), fZ - sZ)), sZ = yZ + 1
        }
        return aZ
      }
      flatten(ZZ) {
        for (let fZ of this.text) ZZ.push(fZ)
      }
      scanIdentical() {
        return 0
      }
      static split(ZZ, fZ) {
        let QZ = [],
          aZ = -1;
        for (let sZ of ZZ) QZ.push(sZ), aZ += sZ.length + 1, 32 == QZ.length && (fZ.push(new qZ(QZ, aZ)), QZ = [], aZ = -1);
        return aZ > -1 && fZ.push(new qZ(QZ, aZ)), fZ
      }
    }
    class zZ extends uZ {
      constructor(ZZ, fZ) {
        super(), this.children = ZZ, this.length = fZ, this.lines = 0;
        for (let QZ of ZZ) this.lines += QZ.lines
      }
      lineInner(ZZ, fZ, QZ, aZ) {
        for (let sZ = 0;; sZ++) {
          let GZ = this.children[sZ],
            pZ = aZ + GZ.length,
            yZ = QZ + GZ.lines - 1;
          if ((fZ ? yZ : pZ) >= ZZ) return GZ.lineInner(ZZ, fZ, QZ, aZ);
          aZ = pZ + 1, QZ = yZ + 1
        }
      }
      decompose(ZZ, fZ, QZ, aZ) {
        for (let sZ = 0, GZ = 0; GZ <= fZ && sZ < this.children.length; sZ++) {
          let pZ = this.children[sZ],
            yZ = GZ + pZ.length;
          if (ZZ <= yZ && fZ >= GZ) {
            let sZ = aZ & ((GZ <= ZZ ? 1 : 0) | (yZ >= fZ ? 2 : 0));
            GZ >= ZZ && yZ <= fZ && !sZ ? QZ.push(pZ) : pZ.decompose(ZZ - GZ, fZ - GZ, QZ, sZ)
          }
          GZ = yZ + 1
        }
      }
      replace(ZZ, fZ, QZ) {
        if ([ZZ, fZ] = AZ(this, ZZ, fZ), QZ.lines < this.lines)
          for (let aZ = 0, sZ = 0; aZ < this.children.length; aZ++) {
            let GZ = this.children[aZ],
              pZ = sZ + GZ.length;
            if (ZZ >= sZ && fZ <= pZ) {
              let yZ = GZ.replace(ZZ - sZ, fZ - sZ, QZ),
                rZ = this.lines - GZ.lines + yZ.lines;
              if (yZ.lines < rZ >> 4 && yZ.lines > rZ >> 6) {
                let sZ = this.children.slice();
                return sZ[aZ] = yZ, new zZ(sZ, this.length - (fZ - ZZ) + QZ.length)
              }
              return super.replace(sZ, pZ, yZ)
            }
            sZ = pZ + 1
          }
        return super.replace(ZZ, fZ, QZ)
      }
      sliceString(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ZZ, fZ] = AZ(this, ZZ, fZ);
        let aZ = "";
        for (let sZ = 0, GZ = 0; sZ < this.children.length && GZ <= fZ; sZ++) {
          let pZ = this.children[sZ],
            yZ = GZ + pZ.length;
          GZ > ZZ && sZ && (aZ += QZ), ZZ < yZ && fZ > GZ && (aZ += pZ.sliceString(ZZ - GZ, fZ - GZ, QZ)), GZ = yZ + 1
        }
        return aZ
      }
      flatten(ZZ) {
        for (let fZ of this.children) fZ.flatten(ZZ)
      }
      scanIdentical(ZZ, fZ) {
        if (!(ZZ instanceof zZ)) return 0;
        let QZ = 0,
          [aZ, sZ, GZ, pZ] = fZ > 0 ? [0, 0, this.children.length, ZZ.children.length] : [this.children.length - 1, ZZ.children.length - 1, -1, -1];
        for (;; aZ += fZ, sZ += fZ) {
          if (aZ == GZ || sZ == pZ) return QZ;
          let yZ = this.children[aZ],
            rZ = ZZ.children[sZ];
          if (yZ != rZ) return QZ + yZ.scanIdentical(rZ, fZ);
          QZ += yZ.length + 1
        }
      }
      static from(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZZ.reduce(((ZZ, fZ) => ZZ + fZ.length + 1), -1),
          QZ = 0;
        for (let CZ of ZZ) QZ += CZ.lines;
        if (QZ < 32) {
          let QZ = [];
          for (let fZ of ZZ) fZ.flatten(QZ);
          return new qZ(QZ, fZ)
        }
        let aZ = Math.max(32, QZ >> 5),
          sZ = aZ << 1,
          GZ = aZ >> 1,
          pZ = [],
          yZ = 0,
          rZ = -1,
          NZ = [];

        function gZ(ZZ) {
          let fZ;
          if (ZZ.lines > sZ && ZZ instanceof zZ)
            for (let QZ of ZZ.children) gZ(QZ);
          else ZZ.lines > GZ && (yZ > GZ || !yZ) ? (IZ(), pZ.push(ZZ)) : ZZ instanceof qZ && yZ && (fZ = NZ[NZ.length - 1]) instanceof qZ && ZZ.lines + fZ.lines <= 32 ? (yZ += ZZ.lines, rZ += ZZ.length + 1, NZ[NZ.length - 1] = new qZ(fZ.text.concat(ZZ.text), fZ.length + 1 + ZZ.length)) : (yZ + ZZ.lines > aZ && IZ(), yZ += ZZ.lines, rZ += ZZ.length + 1, NZ.push(ZZ))
        }

        function IZ() {
          0 != yZ && (pZ.push(1 == NZ.length ? NZ[0] : zZ.from(NZ, rZ)), rZ = -1, yZ = NZ.length = 0)
        }
        for (let CZ of ZZ) gZ(CZ);
        return IZ(), 1 == pZ.length ? pZ[0] : new zZ(pZ, fZ)
      }
    }

    function hZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let sZ = 0, GZ = 0, pZ = !0; GZ < ZZ.length && sZ <= aZ; GZ++) {
        let yZ = ZZ[GZ],
          rZ = sZ + yZ.length;
        rZ >= QZ && (rZ > aZ && (yZ = yZ.slice(0, aZ - sZ)), sZ < QZ && (yZ = yZ.slice(QZ - sZ)), pZ ? (fZ[fZ.length - 1] += yZ, pZ = !1) : fZ.push(yZ)), sZ = rZ + 1
      }
      return fZ
    }

    function oZ(ZZ, fZ, QZ) {
      return hZ(ZZ, [""], fZ, QZ)
    }
    uZ.empty = new qZ([""], 0);
    class nZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = fZ, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [ZZ], this.offsets = [fZ > 0 ? 1 : (ZZ instanceof qZ ? ZZ.text.length : ZZ.children.length) << 1]
      }
      nextInner(ZZ, fZ) {
        for (this.done = this.lineBreak = !1;;) {
          let QZ = this.nodes.length - 1,
            aZ = this.nodes[QZ],
            sZ = this.offsets[QZ],
            GZ = sZ >> 1,
            pZ = aZ instanceof qZ ? aZ.text.length : aZ.children.length;
          if (GZ == (fZ > 0 ? pZ : 0)) {
            if (0 == QZ) return this.done = !0, this.value = "", this;
            fZ > 0 && this.offsets[QZ - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & sZ) == (fZ > 0 ? 0 : 1)) {
            if (this.offsets[QZ] += fZ, 0 == ZZ) return this.lineBreak = !0, this.value = "\n", this;
            ZZ--
          } else if (aZ instanceof qZ) {
            let sZ = aZ.text[GZ + (fZ < 0 ? -1 : 0)];
            if (this.offsets[QZ] += fZ, sZ.length > Math.max(0, ZZ)) return this.value = 0 == ZZ ? sZ : fZ > 0 ? sZ.slice(ZZ) : sZ.slice(0, sZ.length - ZZ), this;
            ZZ -= sZ.length
          } else {
            let sZ = aZ.children[GZ + (fZ < 0 ? -1 : 0)];
            ZZ > sZ.length ? (ZZ -= sZ.length, this.offsets[QZ] += fZ) : (fZ < 0 && this.offsets[QZ]--, this.nodes.push(sZ), this.offsets.push(fZ > 0 ? 1 : (sZ instanceof qZ ? sZ.text.length : sZ.children.length) << 1))
          }
        }
      }
      next() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ZZ < 0 && (this.nextInner(-ZZ, -this.dir), ZZ = this.value.length), this.nextInner(ZZ, this.dir)
      }
    }
    class JZ {
      constructor(ZZ, fZ, QZ) {
        this.value = "", this.done = !1, this.cursor = new nZ(ZZ, fZ > QZ ? -1 : 1), this.pos = fZ > QZ ? ZZ.length : 0, this.from = Math.min(fZ, QZ), this.to = Math.max(fZ, QZ)
      }
      nextInner(ZZ, fZ) {
        if (fZ < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        ZZ += Math.max(0, fZ < 0 ? this.pos - this.to : this.from - this.pos);
        let QZ = fZ < 0 ? this.pos - this.from : this.to - this.pos;
        ZZ > QZ && (ZZ = QZ), QZ -= ZZ;
        let {
          value: aZ
        } = this.cursor.next(ZZ);
        return this.pos += (aZ.length + ZZ) * fZ, this.value = aZ.length <= QZ ? aZ : fZ < 0 ? aZ.slice(aZ.length - QZ) : aZ.slice(0, QZ), this.done = !this.value, this
      }
      next() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ZZ < 0 ? ZZ = Math.max(ZZ, this.from - this.pos) : ZZ > 0 && (ZZ = Math.min(ZZ, this.to - this.pos)), this.nextInner(ZZ, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class cZ {
      constructor(ZZ) {
        this.inner = ZZ, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: fZ,
            lineBreak: QZ,
            value: aZ
          } = this.inner.next(ZZ);
        return fZ && this.afterBreak ? (this.value = "", this.afterBreak = !1) : fZ ? (this.done = !0, this.value = "") : QZ ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = aZ, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (uZ.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, nZ.prototype[Symbol.iterator] = JZ.prototype[Symbol.iterator] = cZ.prototype[Symbol.iterator] = function() {
      return this
    });
    class bZ {
      constructor(ZZ, fZ, QZ, aZ) {
        this.from = ZZ, this.to = fZ, this.number = QZ, this.text = aZ
      }
      get length() {
        return this.to - this.from
      }
    }

    function AZ(ZZ, fZ, QZ) {
      return [fZ = Math.max(0, Math.min(ZZ.length, fZ)), Math.max(fZ, Math.min(ZZ.length, QZ))]
    }

    function WZ(ZZ, fZ) {
      return rZ(ZZ, fZ, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function SZ(ZZ, fZ) {
      let QZ = ZZ.charCodeAt(fZ);
      if (!((aZ = QZ) >= 55296 && aZ < 56320) || fZ + 1 == ZZ.length) return QZ;
      var aZ;
      let sZ = ZZ.charCodeAt(fZ + 1);
      return function(ZZ) {
        return ZZ >= 56320 && ZZ < 57344
      }(sZ) ? sZ - 56320 + (QZ - 55296 << 10) + 65536 : QZ
    }

    function LZ(ZZ) {
      return ZZ <= 65535 ? String.fromCharCode(ZZ) : (ZZ -= 65536, String.fromCharCode(55296 + (ZZ >> 10), 56320 + (1023 & ZZ)))
    }

    function eZ(ZZ) {
      return ZZ < 65536 ? 1 : 2
    }
    const MZ = /\r\n?|\n/;
    var XZ = function(ZZ) {
      return ZZ[ZZ.Simple = 0] = "Simple", ZZ[ZZ.TrackDel = 1] = "TrackDel", ZZ[ZZ.TrackBefore = 2] = "TrackBefore", ZZ[ZZ.TrackAfter = 3] = "TrackAfter", ZZ
    }(XZ || (XZ = {}));
    class dZ {
      constructor(ZZ) {
        this.sections = ZZ
      }
      get length() {
        let ZZ = 0;
        for (let fZ = 0; fZ < this.sections.length; fZ += 2) ZZ += this.sections[fZ];
        return ZZ
      }
      get newLength() {
        let ZZ = 0;
        for (let fZ = 0; fZ < this.sections.length; fZ += 2) {
          let QZ = this.sections[fZ + 1];
          ZZ += QZ < 0 ? this.sections[fZ] : QZ
        }
        return ZZ
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(ZZ) {
        for (let fZ = 0, QZ = 0, aZ = 0; fZ < this.sections.length;) {
          let sZ = this.sections[fZ++],
            GZ = this.sections[fZ++];
          GZ < 0 ? (ZZ(QZ, aZ, sZ), aZ += sZ) : aZ += GZ, QZ += sZ
        }
      }
      iterChangedRanges(ZZ) {
        HZ(this, ZZ, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let ZZ = [];
        for (let fZ = 0; fZ < this.sections.length;) {
          let QZ = this.sections[fZ++],
            aZ = this.sections[fZ++];
          aZ < 0 ? ZZ.push(QZ, aZ) : ZZ.push(aZ, QZ)
        }
        return new dZ(ZZ)
      }
      composeDesc(ZZ) {
        return this.empty ? ZZ : ZZ.empty ? this : UZ(this, ZZ)
      }
      mapDesc(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ZZ.empty ? this : PZ(this, ZZ, fZ)
      }
      mapPos(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XZ.Simple,
          aZ = 0,
          sZ = 0;
        for (let GZ = 0; GZ < this.sections.length;) {
          let pZ = this.sections[GZ++],
            yZ = this.sections[GZ++],
            rZ = aZ + pZ;
          if (yZ < 0) {
            if (rZ > ZZ) return sZ + (ZZ - aZ);
            sZ += pZ
          } else {
            if (QZ != XZ.Simple && rZ >= ZZ && (QZ == XZ.TrackDel && aZ < ZZ && rZ > ZZ || QZ == XZ.TrackBefore && aZ < ZZ || QZ == XZ.TrackAfter && rZ > ZZ)) return null;
            if (rZ > ZZ || rZ == ZZ && fZ < 0 && !pZ) return ZZ == aZ || fZ < 0 ? sZ : sZ + yZ;
            sZ += yZ
          }
          aZ = rZ
        }
        if (ZZ > aZ) throw new RangeError(`Position ${ZZ} is out of range for changeset of length ${aZ}`);
        return sZ
      }
      touchesRange(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZZ;
        for (let QZ = 0, aZ = 0; QZ < this.sections.length && aZ <= fZ;) {
          let sZ = aZ + this.sections[QZ++];
          if (this.sections[QZ++] >= 0 && aZ <= fZ && sZ >= ZZ) return !(aZ < ZZ && sZ > fZ) || "cover";
          aZ = sZ
        }
        return !1
      }
      toString() {
        let ZZ = "";
        for (let fZ = 0; fZ < this.sections.length;) {
          let QZ = this.sections[fZ++],
            aZ = this.sections[fZ++];
          ZZ += (ZZ ? " " : "") + QZ + (aZ >= 0 ? ":" + aZ : "")
        }
        return ZZ
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(ZZ) {
        if (!Array.isArray(ZZ) || ZZ.length % 2 || ZZ.some((ZZ => "number" != typeof ZZ))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new dZ(ZZ)
      }
      static create(ZZ) {
        return new dZ(ZZ)
      }
    }
    class EZ extends dZ {
      constructor(ZZ, fZ) {
        super(ZZ), this.inserted = fZ
      }
      apply(ZZ) {
        if (this.length != ZZ.length) throw new RangeError("Applying change set to a document with the wrong length");
        return HZ(this, ((fZ, QZ, aZ, sZ, GZ) => ZZ = ZZ.replace(aZ, aZ + (QZ - fZ), GZ)), !1), ZZ
      }
      mapDesc(ZZ) {
        return PZ(this, ZZ, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(ZZ) {
        let fZ = this.sections.slice(),
          QZ = [];
        for (let aZ = 0, sZ = 0; aZ < fZ.length; aZ += 2) {
          let GZ = fZ[aZ],
            pZ = fZ[aZ + 1];
          if (pZ >= 0) {
            fZ[aZ] = pZ, fZ[aZ + 1] = GZ;
            let yZ = aZ >> 1;
            for (; QZ.length < yZ;) QZ.push(uZ.empty);
            QZ.push(GZ ? ZZ.slice(sZ, sZ + GZ) : uZ.empty)
          }
          sZ += GZ
        }
        return new EZ(fZ, QZ)
      }
      compose(ZZ) {
        return this.empty ? ZZ : ZZ.empty ? this : UZ(this, ZZ, !0)
      }
      map(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ZZ.empty ? this : PZ(this, ZZ, fZ, !0)
      }
      iterChanges(ZZ) {
        HZ(this, ZZ, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return dZ.create(this.sections)
      }
      filter(ZZ) {
        let fZ = [],
          QZ = [],
          aZ = [],
          sZ = new kZ(this);
        ZZ: for (let GZ = 0, pZ = 0;;) {
          let yZ = GZ == ZZ.length ? 1e9 : ZZ[GZ++];
          for (; pZ < yZ || pZ == yZ && 0 == sZ.len;) {
            if (sZ.done) break ZZ;
            let ZZ = Math.min(sZ.len, yZ - pZ);
            tZ(aZ, ZZ, -1);
            let GZ = -1 == sZ.ins ? -1 : 0 == sZ.off ? sZ.ins : 0;
            tZ(fZ, ZZ, GZ), GZ > 0 && iZ(QZ, fZ, sZ.text), sZ.forward(ZZ), pZ += ZZ
          }
          let rZ = ZZ[GZ++];
          for (; pZ < rZ;) {
            if (sZ.done) break ZZ;
            let ZZ = Math.min(sZ.len, rZ - pZ);
            tZ(fZ, ZZ, -1), tZ(aZ, ZZ, -1 == sZ.ins ? -1 : 0 == sZ.off ? sZ.ins : 0), sZ.forward(ZZ), pZ += ZZ
          }
        }
        return {
          changes: new EZ(fZ, QZ),
          filtered: dZ.create(aZ)
        }
      }
      toJSON() {
        let ZZ = [];
        for (let fZ = 0; fZ < this.sections.length; fZ += 2) {
          let QZ = this.sections[fZ],
            aZ = this.sections[fZ + 1];
          aZ < 0 ? ZZ.push(QZ) : 0 == aZ ? ZZ.push([QZ]) : ZZ.push([QZ].concat(this.inserted[fZ >> 1].toJSON()))
        }
        return ZZ
      }
      static of (ZZ, fZ, QZ) {
        let aZ = [],
          sZ = [],
          GZ = 0,
          pZ = null;

        function yZ() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !aZ.length) return;
          GZ < fZ && tZ(aZ, fZ - GZ, -1);
          let ZZ = new EZ(aZ, sZ);
          pZ = pZ ? pZ.compose(ZZ.map(pZ)) : ZZ, aZ = [], sZ = [], GZ = 0
        }
        return function ZZ(rZ) {
          if (Array.isArray(rZ))
            for (let fZ of rZ) ZZ(fZ);
          else if (rZ instanceof EZ) {
            if (rZ.length != fZ) throw new RangeError(`Mismatched change set length (got ${rZ.length}, expected ${fZ})`);
            yZ(), pZ = pZ ? pZ.compose(rZ.map(pZ)) : rZ
          } else {
            let {
              from: ZZ,
              to: pZ = ZZ,
              insert: NZ
            } = rZ;
            if (ZZ > pZ || ZZ < 0 || pZ > fZ) throw new RangeError(`Invalid change range ${ZZ} to ${pZ} (in doc of length ${fZ})`);
            let gZ = NZ ? "string" == typeof NZ ? uZ.of(NZ.split(QZ || MZ)) : NZ : uZ.empty,
              IZ = gZ.length;
            if (ZZ == pZ && 0 == IZ) return;
            ZZ < GZ && yZ(), ZZ > GZ && tZ(aZ, ZZ - GZ, -1), tZ(aZ, pZ - ZZ, IZ), iZ(sZ, aZ, gZ), GZ = pZ
          }
        }(ZZ), yZ(!pZ), pZ
      }
      static empty(ZZ) {
        return new EZ(ZZ ? [ZZ, -1] : [], [])
      }
      static fromJSON(ZZ) {
        if (!Array.isArray(ZZ)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let fZ = [],
          QZ = [];
        for (let aZ = 0; aZ < ZZ.length; aZ++) {
          let sZ = ZZ[aZ];
          if ("number" == typeof sZ) fZ.push(sZ, -1);
          else {
            if (!Array.isArray(sZ) || "number" != typeof sZ[0] || sZ.some(((ZZ, fZ) => fZ && "string" != typeof ZZ))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == sZ.length) fZ.push(sZ[0], 0);
            else {
              for (; QZ.length < aZ;) QZ.push(uZ.empty);
              QZ[aZ] = uZ.of(sZ.slice(1)), fZ.push(sZ[0], QZ[aZ].length)
            }
          }
        }
        return new EZ(fZ, QZ)
      }
      static createSet(ZZ, fZ) {
        return new EZ(ZZ, fZ)
      }
    }

    function tZ(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == fZ && QZ <= 0) return;
      let sZ = ZZ.length - 2;
      sZ >= 0 && QZ <= 0 && QZ == ZZ[sZ + 1] ? ZZ[sZ] += fZ : sZ >= 0 && 0 == fZ && 0 == ZZ[sZ] ? ZZ[sZ + 1] += QZ : aZ ? (ZZ[sZ] += fZ, ZZ[sZ + 1] += QZ) : ZZ.push(fZ, QZ)
    }

    function iZ(ZZ, fZ, QZ) {
      if (0 == QZ.length) return;
      let aZ = fZ.length - 2 >> 1;
      if (aZ < ZZ.length) ZZ[ZZ.length - 1] = ZZ[ZZ.length - 1].append(QZ);
      else {
        for (; ZZ.length < aZ;) ZZ.push(uZ.empty);
        ZZ.push(QZ)
      }
    }

    function HZ(ZZ, fZ, QZ) {
      let aZ = ZZ.inserted;
      for (let sZ = 0, GZ = 0, pZ = 0; pZ < ZZ.sections.length;) {
        let yZ = ZZ.sections[pZ++],
          rZ = ZZ.sections[pZ++];
        if (rZ < 0) sZ += yZ, GZ += yZ;
        else {
          let NZ = sZ,
            gZ = GZ,
            IZ = uZ.empty;
          for (; NZ += yZ, gZ += rZ, rZ && aZ && (IZ = IZ.append(aZ[pZ - 2 >> 1])), !(QZ || pZ == ZZ.sections.length || ZZ.sections[pZ + 1] < 0);) yZ = ZZ.sections[pZ++], rZ = ZZ.sections[pZ++];
          fZ(sZ, NZ, GZ, gZ, IZ), sZ = NZ, GZ = gZ
        }
      }
    }

    function PZ(ZZ, fZ, QZ) {
      let aZ = [],
        sZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        GZ = new kZ(ZZ),
        pZ = new kZ(fZ),
        yZ = 0;
      for (let rZ = -1;;) {
        if (++yZ > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (GZ.done && pZ.len || pZ.done && GZ.len) throw new Error("Mismatched change set lengths");
        if (-1 == GZ.ins && -1 == pZ.ins) {
          let ZZ = Math.min(GZ.len, pZ.len);
          tZ(aZ, ZZ, -1), GZ.forward(ZZ), pZ.forward(ZZ)
        } else if (pZ.ins >= 0 && (GZ.ins < 0 || rZ == GZ.i || 0 == GZ.off && (pZ.len < GZ.len || pZ.len == GZ.len && !QZ))) {
          let ZZ = pZ.len;
          for (tZ(aZ, pZ.ins, -1); ZZ;) {
            if (++yZ > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let fZ = Math.min(GZ.len, ZZ);
            GZ.ins >= 0 && rZ < GZ.i && GZ.len <= fZ && (tZ(aZ, 0, GZ.ins), sZ && iZ(sZ, aZ, GZ.text), rZ = GZ.i), GZ.forward(fZ), ZZ -= fZ
          }
          pZ.next()
        } else {
          if (!(GZ.ins >= 0)) {
            if (GZ.done && pZ.done) return sZ ? EZ.createSet(aZ, sZ) : dZ.create(aZ);
            throw new Error("Mismatched change set lengths")
          } {
            let ZZ = 0,
              fZ = GZ.len;
            for (; fZ;) {
              if (++yZ > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == pZ.ins) {
                let QZ = Math.min(fZ, pZ.len);
                ZZ += QZ, fZ -= QZ, pZ.forward(QZ)
              } else {
                if (!(0 == pZ.ins && pZ.len < fZ)) break;
                fZ -= pZ.len, pZ.next()
              }
            }
            tZ(aZ, ZZ, rZ < GZ.i ? GZ.ins : 0), sZ && rZ < GZ.i && iZ(sZ, aZ, GZ.text), rZ = GZ.i, GZ.forward(GZ.len - fZ)
          }
        }
      }
    }

    function UZ(ZZ, fZ) {
      let QZ = [],
        aZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        sZ = new kZ(ZZ),
        GZ = new kZ(fZ),
        pZ = 0;
      for (let yZ = !1;;) {
        if (++pZ > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (sZ.done && GZ.done) return aZ ? EZ.createSet(QZ, aZ) : dZ.create(QZ);
        if (0 == sZ.ins) tZ(QZ, sZ.len, 0, yZ), sZ.next();
        else if (0 != GZ.len || GZ.done) {
          if (sZ.done || GZ.done) throw new Error("Mismatched change set lengths");
          {
            let ZZ = Math.min(sZ.len2, GZ.len),
              fZ = QZ.length;
            if (-1 == sZ.ins) {
              let fZ = -1 == GZ.ins ? -1 : GZ.off ? 0 : GZ.ins;
              tZ(QZ, ZZ, fZ, yZ), aZ && fZ && iZ(aZ, QZ, GZ.text)
            } else - 1 == GZ.ins ? (tZ(QZ, sZ.off ? 0 : sZ.len, ZZ, yZ), aZ && iZ(aZ, QZ, sZ.textBit(ZZ))) : (tZ(QZ, sZ.off ? 0 : sZ.len, GZ.off ? 0 : GZ.ins, yZ), aZ && !GZ.off && iZ(aZ, QZ, GZ.text));
            yZ = (sZ.ins > ZZ || GZ.ins >= 0 && GZ.len > ZZ) && (yZ || QZ.length > fZ), sZ.forward2(ZZ), GZ.forward(ZZ)
          }
        } else tZ(QZ, 0, GZ.ins, yZ), aZ && iZ(aZ, QZ, GZ.text), GZ.next()
      }
    }
    class kZ {
      constructor(ZZ) {
        this.set = ZZ, this.i = 0, this.next()
      }
      next() {
        let {
          sections: ZZ
        } = this.set;
        this.i < ZZ.length ? (this.len = ZZ[this.i++], this.ins = ZZ[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: ZZ
        } = this.set, fZ = this.i - 2 >> 1;
        return fZ >= ZZ.length ? uZ.empty : ZZ[fZ]
      }
      textBit(ZZ) {
        let {
          inserted: fZ
        } = this.set, QZ = this.i - 2 >> 1;
        return QZ >= fZ.length && !ZZ ? uZ.empty : fZ[QZ].slice(this.off, null == ZZ ? void 0 : this.off + ZZ)
      }
      forward(ZZ) {
        ZZ == this.len ? this.next() : (this.len -= ZZ, this.off += ZZ)
      }
      forward2(ZZ) {
        -1 == this.ins ? this.forward(ZZ) : ZZ == this.ins ? this.next() : (this.ins -= ZZ, this.off += ZZ)
      }
    }
    class VZ {
      constructor(ZZ, fZ, QZ) {
        this.from = ZZ, this.to = fZ, this.flags = QZ
      }
      get anchor() {
        return 32 & this.flags ? this.to : this.from
      }
      get head() {
        return 32 & this.flags ? this.from : this.to
      }
      get empty() {
        return this.from == this.to
      }
      get assoc() {
        return 8 & this.flags ? -1 : 16 & this.flags ? 1 : 0
      }
      get bidiLevel() {
        let ZZ = 7 & this.flags;
        return 7 == ZZ ? null : ZZ
      }
      get goalColumn() {
        let ZZ = this.flags >> 6;
        return 16777215 == ZZ ? void 0 : ZZ
      }
      map(ZZ) {
        let fZ, QZ, aZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? fZ = QZ = ZZ.mapPos(this.from, aZ) : (fZ = ZZ.mapPos(this.from, 1), QZ = ZZ.mapPos(this.to, -1)), fZ == this.from && QZ == this.to ? this : new VZ(fZ, QZ, this.flags)
      }
      extend(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZZ,
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (ZZ <= this.anchor && fZ >= this.anchor) return DZ.range(ZZ, fZ, void 0, void 0, QZ);
        let aZ = Math.abs(ZZ - this.anchor) > Math.abs(fZ - this.anchor) ? ZZ : fZ;
        return DZ.range(this.anchor, aZ, void 0, void 0, QZ)
      }
      eq(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == ZZ.anchor && this.head == ZZ.head && this.goalColumn == ZZ.goalColumn && (!fZ || !this.empty || this.assoc == ZZ.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(ZZ) {
        if (!ZZ || "number" != typeof ZZ.anchor || "number" != typeof ZZ.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return DZ.range(ZZ.anchor, ZZ.head)
      }
      static create(ZZ, fZ, QZ) {
        return new VZ(ZZ, fZ, QZ)
      }
    }
    class DZ {
      constructor(ZZ, fZ) {
        this.PC = ZZ, this.mainIndex = fZ
      }
      map(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return ZZ.empty ? this : DZ.create(this.PC.map((QZ => QZ.map(ZZ, fZ))), this.mainIndex)
      }
      eq(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.PC.length != ZZ.PC.length || this.mainIndex != ZZ.mainIndex) return !1;
        for (let QZ = 0; QZ < this.PC.length; QZ++)
          if (!this.PC[QZ].eq(ZZ.PC[QZ], fZ)) return !1;
        return !0
      }
      get main() {
        return this.PC[this.mainIndex]
      }
      asSingle() {
        return 1 == this.PC.length ? this : new DZ([this.main], 0)
      }
      addRange(ZZ) {
        let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return DZ.create([ZZ].concat(this.PC), fZ ? 0 : this.mainIndex + 1)
      }
      replaceRange(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          QZ = this.PC.slice();
        return QZ[fZ] = ZZ, DZ.create(QZ, this.mainIndex)
      }
      toJSON() {
        return {
          PC: this.PC.map((ZZ => ZZ.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(ZZ) {
        if (!ZZ || !Array.isArray(ZZ.PC) || "number" != typeof ZZ.main || ZZ.main >= ZZ.PC.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new DZ(ZZ.PC.map((ZZ => VZ.fromJSON(ZZ))), ZZ.main)
      }
      static single(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZZ;
        return new DZ([DZ.range(ZZ, fZ)], 0)
      }
      static create(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == ZZ.length) throw new RangeError("A selection needs at least one range");
        for (let QZ = 0, aZ = 0; aZ < ZZ.length; aZ++) {
          let sZ = ZZ[aZ];
          if (sZ.empty ? sZ.from <= QZ : sZ.from < QZ) return DZ.normalized(ZZ.slice(), fZ);
          QZ = sZ.to
        }
        return new DZ(ZZ, fZ)
      }
      static cursor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          QZ = arguments.length > 2 ? arguments[2] : void 0,
          aZ = arguments.length > 3 ? arguments[3] : void 0;
        return VZ.create(ZZ, ZZ, (0 == fZ ? 0 : fZ < 0 ? 8 : 16) | (null == QZ ? 7 : Math.min(6, QZ)) | (null !== aZ && void 0 !== aZ ? aZ : 16777215) << 6)
      }
      static range(ZZ, fZ, QZ, aZ, sZ) {
        let GZ = (null !== QZ && void 0 !== QZ ? QZ : 16777215) << 6 | (null == aZ ? 7 : Math.min(6, aZ));
        return sZ || ZZ == fZ || (sZ = fZ < ZZ ? 1 : -1), fZ < ZZ ? VZ.create(fZ, ZZ, 48 | GZ) : VZ.create(ZZ, fZ, (sZ ? sZ < 0 ? 8 : 16 : 0) | GZ)
      }
      static normalized(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          QZ = ZZ[fZ];
        ZZ.sort(((ZZ, fZ) => ZZ.from - fZ.from)), fZ = ZZ.indexOf(QZ);
        for (let aZ = 1; aZ < ZZ.length; aZ++) {
          let QZ = ZZ[aZ],
            sZ = ZZ[aZ - 1];
          if (QZ.empty ? QZ.from <= sZ.to : QZ.from < sZ.to) {
            let GZ = sZ.from,
              pZ = Math.max(QZ.to, sZ.to);
            aZ <= fZ && fZ--, ZZ.splice(--aZ, 2, QZ.anchor > QZ.head ? DZ.range(pZ, GZ) : DZ.range(GZ, pZ))
          }
        }
        return new DZ(ZZ, fZ)
      }
    }

    function YZ(ZZ, fZ) {
      for (let QZ of ZZ.PC)
        if (QZ.to > fZ) throw new RangeError("Selection points outside of document")
    }
    let OZ = 0;
    class FZ {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        this.combine = ZZ, this.compareInput = fZ, this.compare = QZ, this.isStatic = aZ, this.id = OZ++, this.default = ZZ([]), this.extensions = "function" == typeof sZ ? sZ(this) : sZ
      }
      get reader() {
        return this
      }
      static define() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new FZ(ZZ.combine || (ZZ => ZZ), ZZ.compareInput || ((ZZ, fZ) => ZZ === fZ), ZZ.compare || (ZZ.combine ? (ZZ, fZ) => ZZ === fZ : TZ), !!ZZ.static, ZZ.enables)
      }
      of(ZZ) {
        return new RZ([], this, 0, ZZ)
      }
      compute(ZZ, fZ) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new RZ(ZZ, this, 1, fZ)
      }
      computeN(ZZ, fZ) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new RZ(ZZ, this, 2, fZ)
      }
      from(ZZ, fZ) {
        return fZ || (fZ = ZZ => ZZ), this.compute([ZZ], (QZ => fZ(QZ.field(ZZ))))
      }
    }

    function TZ(ZZ, fZ) {
      return ZZ == fZ || ZZ.length == fZ.length && ZZ.every(((ZZ, QZ) => ZZ === fZ[QZ]))
    }
    class RZ {
      constructor(ZZ, fZ, QZ, aZ) {
        this.dependencies = ZZ, this.facet = fZ, this.type = QZ, this.value = aZ, this.id = OZ++
      }
      dynamicSlot(ZZ) {
        var fZ;
        let QZ = this.value,
          aZ = this.facet.compareInput,
          sZ = this.id,
          GZ = ZZ[sZ] >> 1,
          pZ = 2 == this.type,
          yZ = !1,
          rZ = !1,
          NZ = [];
        for (let gZ of this.dependencies) "doc" == gZ ? yZ = !0 : "selection" == gZ ? rZ = !0 : 0 == (1 & (null !== (fZ = ZZ[gZ.id]) && void 0 !== fZ ? fZ : 1)) && NZ.push(ZZ[gZ.id]);
        return {
          create: ZZ => (ZZ.values[GZ] = QZ(ZZ), 1),
          update(ZZ, fZ) {
            if (yZ && fZ.docChanged || rZ && (fZ.docChanged || fZ.selection) || lZ(ZZ, NZ)) {
              let fZ = QZ(ZZ);
              if (pZ ? !mZ(fZ, ZZ.values[GZ], aZ) : !aZ(fZ, ZZ.values[GZ])) return ZZ.values[GZ] = fZ, 1
            }
            return 0
          },
          reconfigure: (ZZ, fZ) => {
            let yZ, rZ = fZ.config.address[sZ];
            if (null != rZ) {
              let sZ = gf(fZ, rZ);
              if (this.dependencies.every((QZ => QZ instanceof FZ ? fZ.facet(QZ) === ZZ.facet(QZ) : !(QZ instanceof jZ) || fZ.field(QZ, !1) == ZZ.field(QZ, !1))) || (pZ ? mZ(yZ = QZ(ZZ), sZ, aZ) : aZ(yZ = QZ(ZZ), sZ))) return ZZ.values[GZ] = sZ, 0
            } else yZ = QZ(ZZ);
            return ZZ.values[GZ] = yZ, 1
          }
        }
      }
    }

    function mZ(ZZ, fZ, QZ) {
      if (ZZ.length != fZ.length) return !1;
      for (let aZ = 0; aZ < ZZ.length; aZ++)
        if (!QZ(ZZ[aZ], fZ[aZ])) return !1;
      return !0
    }

    function lZ(ZZ, fZ) {
      let QZ = !1;
      for (let aZ of fZ) 1 & Nf(ZZ, aZ) && (QZ = !0);
      return QZ
    }

    function xZ(ZZ, fZ, QZ) {
      let aZ = QZ.map((fZ => ZZ[fZ.id])),
        sZ = QZ.map((ZZ => ZZ.type)),
        GZ = aZ.filter((ZZ => !(1 & ZZ))),
        pZ = ZZ[fZ.id] >> 1;

      function yZ(ZZ) {
        let QZ = [];
        for (let fZ = 0; fZ < aZ.length; fZ++) {
          let GZ = gf(ZZ, aZ[fZ]);
          if (2 == sZ[fZ])
            for (let ZZ of GZ) QZ.push(ZZ);
          else QZ.push(GZ)
        }
        return fZ.combine(QZ)
      }
      return {
        create(ZZ) {
          for (let fZ of aZ) Nf(ZZ, fZ);
          return ZZ.values[pZ] = yZ(ZZ), 1
        },
        update(ZZ, QZ) {
          if (!lZ(ZZ, GZ)) return 0;
          let aZ = yZ(ZZ);
          return fZ.compare(aZ, ZZ.values[pZ]) ? 0 : (ZZ.values[pZ] = aZ, 1)
        },
        reconfigure(ZZ, sZ) {
          let GZ = lZ(ZZ, aZ),
            rZ = sZ.config.facets[fZ.id],
            NZ = sZ.facet(fZ);
          if (rZ && !GZ && TZ(QZ, rZ)) return ZZ.values[pZ] = NZ, 0;
          let gZ = yZ(ZZ);
          return fZ.compare(gZ, NZ) ? (ZZ.values[pZ] = NZ, 0) : (ZZ.values[pZ] = gZ, 1)
        }
      }
    }
    const wZ = FZ.define({
      static: !0
    });
    class jZ {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        this.id = ZZ, this.createF = fZ, this.updateF = QZ, this.compareF = aZ, this.spec = sZ, this.provides = void 0
      }
      static define(ZZ) {
        let fZ = new jZ(OZ++, ZZ.create, ZZ.update, ZZ.compare || ((ZZ, fZ) => ZZ === fZ), ZZ);
        return ZZ.provide && (fZ.provides = ZZ.provide(fZ)), fZ
      }
      create(ZZ) {
        let fZ = ZZ.facet(wZ).find((ZZ => ZZ.field == this));
        return ((null === fZ || void 0 === fZ ? void 0 : fZ.create) || this.createF)(ZZ)
      }
      slot(ZZ) {
        let fZ = ZZ[this.id] >> 1;
        return {
          create: ZZ => (ZZ.values[fZ] = this.create(ZZ), 1),
          update: (ZZ, QZ) => {
            let aZ = ZZ.values[fZ],
              sZ = this.updateF(aZ, QZ);
            return this.compareF(aZ, sZ) ? 0 : (ZZ.values[fZ] = sZ, 1)
          },
          reconfigure: (ZZ, QZ) => {
            let aZ, sZ = ZZ.facet(wZ),
              GZ = QZ.facet(wZ);
            return (aZ = sZ.find((ZZ => ZZ.field == this))) && aZ != GZ.find((ZZ => ZZ.field == this)) ? (ZZ.values[fZ] = aZ.create(ZZ), 1) : null != QZ.config.address[this.id] ? (ZZ.values[fZ] = QZ.field(this), 0) : (ZZ.values[fZ] = this.create(ZZ), 1)
          }
        }
      }
      init(ZZ) {
        return [this, wZ.of({
          field: this,
          create: ZZ
        })]
      }
      get extension() {
        return this
      }
    }
    const BZ = 4,
      Zf = 3,
      ff = 2,
      Qf = 1;

    function af(ZZ) {
      return fZ => new Gf(fZ, ZZ)
    }
    const sf = {
      highest: af(0),
      high: af(Qf),
      default: af(ff),
      low: af(Zf),
      lowest: af(BZ)
    };
    class Gf {
      constructor(ZZ, fZ) {
        this.inner = ZZ, this.prec = fZ
      }
    }
    class pf {
      of(ZZ) {
        return new yf(this, ZZ)
      }
      reconfigure(ZZ) {
        return pf.reconfigure.of({
          compartment: this,
          extension: ZZ
        })
      }
      get(ZZ) {
        return ZZ.config.compartments.get(this)
      }
    }
    class yf {
      constructor(ZZ, fZ) {
        this.compartment = ZZ, this.inner = fZ
      }
    }
    class rf {
      constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
        for (this.base = ZZ, this.compartments = fZ, this.dynamicSlots = QZ, this.address = aZ, this.staticValues = sZ, this.facets = GZ, this.statusTemplate = []; this.statusTemplate.length < QZ.length;) this.statusTemplate.push(0)
      }
      staticFacet(ZZ) {
        let fZ = this.address[ZZ.id];
        return null == fZ ? ZZ.default : this.staticValues[fZ >> 1]
      }
      static resolve(ZZ, fZ, QZ) {
        let aZ = [],
          sZ = Object.create(null),
          GZ = new Map;
        for (let IZ of function(ZZ, fZ, QZ) {
            let aZ = [
                [],
                [],
                [],
                [],
                []
              ],
              sZ = new Map;

            function GZ(ZZ, pZ) {
              let yZ = sZ.get(ZZ);
              if (null != yZ) {
                if (yZ <= pZ) return;
                let fZ = aZ[yZ].indexOf(ZZ);
                fZ > -1 && aZ[yZ].splice(fZ, 1), ZZ instanceof yf && QZ.delete(ZZ.compartment)
              }
              if (sZ.set(ZZ, pZ), Array.isArray(ZZ))
                for (let fZ of ZZ) GZ(fZ, pZ);
              else if (ZZ instanceof yf) {
                if (QZ.has(ZZ.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let aZ = fZ.get(ZZ.compartment) || ZZ.inner;
                QZ.set(ZZ.compartment, aZ), GZ(aZ, pZ)
              } else if (ZZ instanceof Gf) GZ(ZZ.inner, ZZ.prec);
              else if (ZZ instanceof jZ) aZ[pZ].push(ZZ), ZZ.provides && GZ(ZZ.provides, pZ);
              else if (ZZ instanceof RZ) aZ[pZ].push(ZZ), ZZ.facet.extensions && GZ(ZZ.facet.extensions, ff);
              else {
                let fZ = ZZ.extension;
                if (!fZ) throw new Error(`Unrecognized extension value in extension set (${ZZ}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                GZ(fZ, pZ)
              }
            }
            return GZ(ZZ, ff), aZ.reduce(((ZZ, fZ) => ZZ.concat(fZ)))
          }(ZZ, fZ, GZ)) IZ instanceof jZ ? aZ.push(IZ) : (sZ[IZ.facet.id] || (sZ[IZ.facet.id] = [])).push(IZ);
        let pZ = Object.create(null),
          yZ = [],
          rZ = [];
        for (let IZ of aZ) pZ[IZ.id] = rZ.length << 1, rZ.push((ZZ => IZ.slot(ZZ)));
        let NZ = null === QZ || void 0 === QZ ? void 0 : QZ.config.facets;
        for (let IZ in sZ) {
          let ZZ = sZ[IZ],
            fZ = ZZ[0].facet,
            aZ = NZ && NZ[IZ] || [];
          if (ZZ.every((ZZ => 0 == ZZ.type)))
            if (pZ[fZ.id] = yZ.length << 1 | 1, TZ(aZ, ZZ)) yZ.push(QZ.facet(fZ));
            else {
              let aZ = fZ.combine(ZZ.map((ZZ => ZZ.value)));
              yZ.push(QZ && fZ.compare(aZ, QZ.facet(fZ)) ? QZ.facet(fZ) : aZ)
            }
          else {
            for (let fZ of ZZ) 0 == fZ.type ? (pZ[fZ.id] = yZ.length << 1 | 1, yZ.push(fZ.value)) : (pZ[fZ.id] = rZ.length << 1, rZ.push((ZZ => fZ.dynamicSlot(ZZ))));
            pZ[fZ.id] = rZ.length << 1, rZ.push((QZ => xZ(QZ, fZ, ZZ)))
          }
        }
        let gZ = rZ.map((ZZ => ZZ(pZ)));
        return new rf(ZZ, GZ, gZ, pZ, yZ, sZ)
      }
    }

    function Nf(ZZ, fZ) {
      if (1 & fZ) return 2;
      let QZ = fZ >> 1,
        aZ = ZZ.status[QZ];
      if (4 == aZ) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & aZ) return aZ;
      ZZ.status[QZ] = 4;
      let sZ = ZZ.computeSlot(ZZ, ZZ.config.dynamicSlots[QZ]);
      return ZZ.status[QZ] = 2 | sZ
    }

    function gf(ZZ, fZ) {
      return 1 & fZ ? ZZ.config.staticValues[fZ >> 1] : ZZ.values[fZ >> 1]
    }
    const If = FZ.define(),
      Cf = FZ.define({
        combine: ZZ => ZZ.some((ZZ => ZZ)),
        static: !0
      }),
      Kf = FZ.define({
        combine: ZZ => ZZ.length ? ZZ[0] : void 0,
        static: !0
      }),
      vf = FZ.define(),
      uf = FZ.define(),
      qf = FZ.define(),
      zf = FZ.define({
        combine: ZZ => !!ZZ.length && ZZ[0]
      });
    class hf {
      constructor(ZZ, fZ) {
        this.type = ZZ, this.value = fZ
      }
      static define() {
        return new of
      }
    }
    class of {
      of(ZZ) {
        return new hf(this, ZZ)
      }
    }
    class nf {
      constructor(ZZ) {
        this.map = ZZ
      }
      of(ZZ) {
        return new Jf(this, ZZ)
      }
    }
    class Jf {
      constructor(ZZ, fZ) {
        this.type = ZZ, this.value = fZ
      }
      map(ZZ) {
        let fZ = this.type.map(this.value, ZZ);
        return void 0 === fZ ? void 0 : fZ == this.value ? this : new Jf(this.type, fZ)
      }
      is(ZZ) {
        return this.type == ZZ
      }
      static define() {
        return new nf((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (ZZ => ZZ))
      }
      static mapEffects(ZZ, fZ) {
        if (!ZZ.length) return ZZ;
        let QZ = [];
        for (let aZ of ZZ) {
          let ZZ = aZ.map(fZ);
          ZZ && QZ.push(ZZ)
        }
        return QZ
      }
    }
    Jf.reconfigure = Jf.define(), Jf.appendConfig = Jf.define();
    class bf {
      constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
        this.startState = ZZ, this.changes = fZ, this.selection = QZ, this.effects = aZ, this.annotations = sZ, this.scrollIntoView = GZ, this._doc = null, this._state = null, QZ && YZ(QZ, fZ.newLength), sZ.some((ZZ => ZZ.type == bf.time)) || (this.annotations = sZ.concat(bf.time.of(Date.now())))
      }
      static create(ZZ, fZ, QZ, aZ, sZ, GZ) {
        return new bf(ZZ, fZ, QZ, aZ, sZ, GZ)
      }
      get newDoc() {
        return this._doc || (this._doc = this.changes.apply(this.startState.doc))
      }
      get newSelection() {
        return this.selection || this.startState.selection.map(this.changes)
      }
      get state() {
        return this._state || this.startState.applyTransaction(this), this._state
      }
      annotation(ZZ) {
        for (let fZ of this.annotations)
          if (fZ.type == ZZ) return fZ.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(ZZ) {
        let fZ = this.annotation(bf.userEvent);
        return !(!fZ || !(fZ == ZZ || fZ.length > ZZ.length && fZ.slice(0, ZZ.length) == ZZ && "." == fZ[ZZ.length]))
      }
    }

    function Af(ZZ, fZ) {
      let QZ = [];
      for (let aZ = 0, sZ = 0;;) {
        let GZ, pZ;
        if (aZ < ZZ.length && (sZ == fZ.length || fZ[sZ] >= ZZ[aZ])) GZ = ZZ[aZ++], pZ = ZZ[aZ++];
        else {
          if (!(sZ < fZ.length)) return QZ;
          GZ = fZ[sZ++], pZ = fZ[sZ++]
        }!QZ.length || QZ[QZ.length - 1] < GZ ? QZ.push(GZ, pZ) : QZ[QZ.length - 1] < pZ && (QZ[QZ.length - 1] = pZ)
      }
    }

    function Wf(ZZ, fZ, QZ) {
      var aZ;
      let sZ, GZ, pZ;
      return QZ ? (sZ = fZ.changes, GZ = EZ.empty(fZ.changes.length), pZ = ZZ.changes.compose(fZ.changes)) : (sZ = fZ.changes.map(ZZ.changes), GZ = ZZ.changes.mapDesc(fZ.changes, !0), pZ = ZZ.changes.compose(sZ)), {
        changes: pZ,
        selection: fZ.selection ? fZ.selection.map(GZ) : null === (aZ = ZZ.selection) || void 0 === aZ ? void 0 : aZ.map(sZ),
        effects: Jf.mapEffects(ZZ.effects, sZ).concat(Jf.mapEffects(fZ.effects, GZ)),
        annotations: ZZ.annotations.length ? ZZ.annotations.concat(fZ.annotations) : fZ.annotations,
        scrollIntoView: ZZ.scrollIntoView || fZ.scrollIntoView
      }
    }

    function Sf(ZZ, fZ, QZ) {
      let aZ = fZ.selection,
        sZ = Mf(fZ.annotations);
      return fZ.userEvent && (sZ = sZ.concat(bf.userEvent.of(fZ.userEvent))), {
        changes: fZ.changes instanceof EZ ? fZ.changes : EZ.of(fZ.changes || [], QZ, ZZ.facet(Kf)),
        selection: aZ && (aZ instanceof DZ ? aZ : DZ.single(aZ.anchor, aZ.head)),
        effects: Mf(fZ.effects),
        annotations: sZ,
        scrollIntoView: !!fZ.scrollIntoView
      }
    }

    function Lf(ZZ, fZ, QZ) {
      let aZ = Sf(ZZ, fZ.length ? fZ[0] : {}, ZZ.doc.length);
      fZ.length && !1 === fZ[0].filter && (QZ = !1);
      for (let GZ = 1; GZ < fZ.length; GZ++) {
        !1 === fZ[GZ].filter && (QZ = !1);
        let sZ = !!fZ[GZ].sequential;
        aZ = Wf(aZ, Sf(ZZ, fZ[GZ], sZ ? aZ.changes.newLength : ZZ.doc.length), sZ)
      }
      let sZ = bf.create(ZZ, aZ.changes, aZ.selection, aZ.effects, aZ.annotations, aZ.scrollIntoView);
      return function(ZZ) {
        let fZ = ZZ.startState,
          QZ = fZ.facet(qf),
          aZ = ZZ;
        for (let sZ = QZ.length - 1; sZ >= 0; sZ--) {
          let GZ = QZ[sZ](ZZ);
          GZ && Object.keys(GZ).length && (aZ = Wf(aZ, Sf(fZ, GZ, ZZ.changes.newLength), !0))
        }
        return aZ == ZZ ? ZZ : bf.create(fZ, ZZ.changes, ZZ.selection, aZ.effects, aZ.annotations, aZ.scrollIntoView)
      }(QZ ? function(ZZ) {
        let fZ = ZZ.startState,
          QZ = !0;
        for (let sZ of fZ.facet(vf)) {
          let fZ = sZ(ZZ);
          if (!1 === fZ) {
            QZ = !1;
            break
          }
          Array.isArray(fZ) && (QZ = !0 === QZ ? fZ : Af(QZ, fZ))
        }
        if (!0 !== QZ) {
          let aZ, sZ;
          if (!1 === QZ) sZ = ZZ.changes.invertedDesc, aZ = EZ.empty(fZ.doc.length);
          else {
            let fZ = ZZ.changes.filter(QZ);
            aZ = fZ.changes, sZ = fZ.filtered.mapDesc(fZ.changes).invertedDesc
          }
          ZZ = bf.create(fZ, aZ, ZZ.selection && ZZ.selection.map(sZ), Jf.mapEffects(ZZ.effects, sZ), ZZ.annotations, ZZ.scrollIntoView)
        }
        let aZ = fZ.facet(uf);
        for (let sZ = aZ.length - 1; sZ >= 0; sZ--) {
          let QZ = aZ[sZ](ZZ);
          ZZ = QZ instanceof bf ? QZ : Array.isArray(QZ) && 1 == QZ.length && QZ[0] instanceof bf ? QZ[0] : Lf(fZ, Mf(QZ), !1)
        }
        return ZZ
      }(sZ) : sZ)
    }
    bf.time = hf.define(), bf.userEvent = hf.define(), bf.addToHistory = hf.define(), bf.remote = hf.define();
    const ef = [];

    function Mf(ZZ) {
      return null == ZZ ? ef : Array.isArray(ZZ) ? ZZ : [ZZ]
    }
    var Xf = function(ZZ) {
      return ZZ[ZZ.Word = 0] = "Word", ZZ[ZZ.Space = 1] = "Space", ZZ[ZZ.Other = 2] = "Other", ZZ
    }(Xf || (Xf = {}));
    const df = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let Ef;
    try {
      Ef = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (sQ) {}

    function tf(ZZ) {
      return fZ => {
        if (!/\S/.test(fZ)) return Xf.Space;
        if (function(ZZ) {
            if (Ef) return Ef.test(ZZ);
            for (let fZ = 0; fZ < ZZ.length; fZ++) {
              let QZ = ZZ[fZ];
              if (/\w/.test(QZ) || QZ > "\x80" && (QZ.toUpperCase() != QZ.toLowerCase() || df.test(QZ))) return !0
            }
            return !1
          }(fZ)) return Xf.Word;
        for (let QZ = 0; QZ < ZZ.length; QZ++)
          if (fZ.indexOf(ZZ[QZ]) > -1) return Xf.Word;
        return Xf.Other
      }
    }
    class Hf {
      constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
        this.config = ZZ, this.doc = fZ, this.selection = QZ, this.values = aZ, this.status = ZZ.statusTemplate.slice(), this.computeSlot = sZ, GZ && (GZ._state = this);
        for (let pZ = 0; pZ < this.config.dynamicSlots.length; pZ++) Nf(this, pZ << 1);
        this.computeSlot = null
      }
      field(ZZ) {
        let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          QZ = this.config.address[ZZ.id];
        if (null != QZ) return Nf(this, QZ), gf(this, QZ);
        if (fZ) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
        return Lf(this, fZ, !0)
      }
      applyTransaction(ZZ) {
        let fZ, QZ = this.config,
          {
            base: aZ,
            compartments: sZ
          } = QZ;
        for (let pZ of ZZ.effects) pZ.is(pf.reconfigure) ? (QZ && (sZ = new Map, QZ.compartments.forEach(((ZZ, fZ) => sZ.set(fZ, ZZ))), QZ = null), sZ.set(pZ.value.compartment, pZ.value.extension)) : pZ.is(Jf.reconfigure) ? (QZ = null, aZ = pZ.value) : pZ.is(Jf.appendConfig) && (QZ = null, aZ = Mf(aZ).concat(pZ.value));
        if (QZ) fZ = ZZ.startState.values.slice();
        else {
          QZ = rf.resolve(aZ, sZ, this), fZ = new Hf(QZ, this.doc, this.selection, QZ.dynamicSlots.map((() => null)), ((ZZ, fZ) => fZ.reconfigure(ZZ, this)), null).values
        }
        let GZ = ZZ.startState.facet(Cf) ? ZZ.newSelection : ZZ.newSelection.asSingle();
        new Hf(QZ, ZZ.newDoc, GZ, fZ, ((fZ, QZ) => QZ.update(fZ, ZZ)), ZZ)
      }
      replaceSelection(ZZ) {
        return "string" == typeof ZZ && (ZZ = this.toText(ZZ)), this.changeByRange((fZ => ({
          changes: {
            from: fZ.from,
            to: fZ.to,
            insert: ZZ
          },
          range: DZ.cursor(fZ.from + ZZ.length)
        })))
      }
      changeByRange(ZZ) {
        let fZ = this.selection,
          QZ = ZZ(fZ.PC[0]),
          aZ = this.changes(QZ.changes),
          sZ = [QZ.range],
          GZ = Mf(QZ.effects);
        for (let pZ = 1; pZ < fZ.PC.length; pZ++) {
          let QZ = ZZ(fZ.PC[pZ]),
            yZ = this.changes(QZ.changes),
            rZ = yZ.map(aZ);
          for (let ZZ = 0; ZZ < pZ; ZZ++) sZ[ZZ] = sZ[ZZ].map(rZ);
          let NZ = aZ.mapDesc(yZ, !0);
          sZ.push(QZ.range.map(NZ)), aZ = aZ.compose(rZ), GZ = Jf.mapEffects(GZ, rZ).concat(Jf.mapEffects(Mf(QZ.effects), NZ))
        }
        return {
          changes: aZ,
          selection: DZ.create(sZ, fZ.mainIndex),
          effects: GZ
        }
      }
      changes() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return ZZ instanceof EZ ? ZZ : EZ.of(ZZ, this.doc.length, this.facet(Hf.lineSeparator))
      }
      toText(ZZ) {
        return uZ.of(ZZ.split(this.facet(Hf.lineSeparator) || MZ))
      }
      sliceDoc() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(ZZ, fZ, this.lineBreak)
      }
      facet(ZZ) {
        let fZ = this.config.address[ZZ.id];
        return null == fZ ? ZZ.default : (Nf(this, fZ), gf(this, fZ))
      }
      toJSON(ZZ) {
        let fZ = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (ZZ)
          for (let QZ in ZZ) {
            let aZ = ZZ[QZ];
            aZ instanceof jZ && null != this.config.address[aZ.id] && (fZ[QZ] = aZ.spec.toJSON(this.field(ZZ[QZ]), this))
          }
        return fZ
      }
      static fromJSON(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          QZ = arguments.length > 2 ? arguments[2] : void 0;
        if (!ZZ || "string" != typeof ZZ.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let aZ = [];
        if (QZ)
          for (let sZ in QZ)
            if (Object.prototype.hasOwnProperty.call(ZZ, sZ)) {
              let fZ = QZ[sZ],
                GZ = ZZ[sZ];
              aZ.push(fZ.init((ZZ => fZ.spec.fromJSON(GZ, ZZ))))
            } return Hf.create({
          doc: ZZ.doc,
          selection: DZ.fromJSON(ZZ.selection),
          extensions: fZ.extensions ? aZ.concat([fZ.extensions]) : aZ
        })
      }
      static create() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          fZ = rf.resolve(ZZ.extensions || [], new Map),
          QZ = ZZ.doc instanceof uZ ? ZZ.doc : uZ.of((ZZ.doc || "").split(fZ.staticFacet(Hf.lineSeparator) || MZ)),
          aZ = ZZ.selection ? ZZ.selection instanceof DZ ? ZZ.selection : DZ.single(ZZ.selection.anchor, ZZ.selection.head) : DZ.single(0);
        return YZ(aZ, QZ.length), fZ.staticFacet(Cf) || (aZ = aZ.asSingle()), new Hf(fZ, QZ, aZ, fZ.dynamicSlots.map((() => null)), ((ZZ, fZ) => fZ.create(ZZ)), null)
      }
      get tabSize() {
        return this.facet(Hf.tabSize)
      }
      get lineBreak() {
        return this.facet(Hf.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(zf)
      }
      phrase(ZZ) {
        for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
        for (let sZ of this.facet(Hf.phrases))
          if (Object.prototype.hasOwnProperty.call(sZ, ZZ)) {
            ZZ = sZ[ZZ];
            break
          } return QZ.length && (ZZ = ZZ.replace(/\$(\$|\d*)/g, ((ZZ, fZ) => {
          if ("$" == fZ) return "$";
          let aZ = +(fZ || 1);
          return !aZ || aZ > QZ.length ? ZZ : QZ[aZ - 1]
        }))), ZZ
      }
      languageDataAt(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          aZ = [];
        for (let sZ of this.facet(If))
          for (let GZ of sZ(this, fZ, QZ)) Object.prototype.hasOwnProperty.call(GZ, ZZ) && aZ.push(GZ[ZZ]);
        return aZ
      }
      charCategorizer(ZZ) {
        let fZ = this.languageDataAt("wordChars", ZZ);
        return tf(fZ.length ? fZ[0] : "")
      }
      wordAt(ZZ) {
        let {
          text: fZ,
          from: QZ,
          length: aZ
        } = this.doc.lineAt(ZZ), sZ = this.charCategorizer(ZZ), GZ = ZZ - QZ, pZ = ZZ - QZ;
        for (; GZ > 0;) {
          let ZZ = WZ(fZ, GZ, !1);
          if (sZ(fZ.slice(ZZ, GZ)) != Xf.Word) break;
          GZ = ZZ
        }
        for (; pZ < aZ;) {
          let ZZ = WZ(fZ, pZ);
          if (sZ(fZ.slice(pZ, ZZ)) != Xf.Word) break;
          pZ = ZZ
        }
        return GZ == pZ ? null : DZ.range(GZ + QZ, pZ + QZ)
      }
    }

    function Pf(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        aZ = {};
      for (let sZ of ZZ)
        for (let ZZ of Object.keys(sZ)) {
          let fZ = sZ[ZZ],
            GZ = aZ[ZZ];
          if (void 0 === GZ) aZ[ZZ] = fZ;
          else if (GZ === fZ || void 0 === fZ);
          else {
            if (!Object.hasOwnProperty.call(QZ, ZZ)) throw new Error("Config merge conflict for field " + ZZ);
            aZ[ZZ] = QZ[ZZ](GZ, fZ)
          }
        }
      for (let sZ in fZ) void 0 === aZ[sZ] && (aZ[sZ] = fZ[sZ]);
      return aZ
    }
    Hf.allowMultipleSelections = Cf, Hf.tabSize = FZ.define({
      combine: ZZ => ZZ.length ? ZZ[0] : 4
    }), Hf.lineSeparator = Kf, Hf.readOnly = zf, Hf.phrases = FZ.define({
      compare(ZZ, fZ) {
        let QZ = Object.keys(ZZ),
          aZ = Object.keys(fZ);
        return QZ.length == aZ.length && QZ.every((QZ => ZZ[QZ] == fZ[QZ]))
      }
    }), Hf.languageData = If, Hf.changeFilter = vf, Hf.transactionFilter = uf, Hf.transactionExtender = qf, pf.reconfigure = Jf.define();
    class Uf {
      eq(ZZ) {
        return this == ZZ
      }
      range(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZZ;
        return Vf.create(ZZ, fZ, this)
      }
    }

    function kf(ZZ, fZ) {
      return ZZ == fZ || ZZ.constructor == fZ.constructor && ZZ.eq(fZ)
    }
    Uf.prototype.startSide = Uf.prototype.endSide = 0, Uf.prototype.point = !1, Uf.prototype.mapMode = XZ.TrackDel;
    class Vf {
      constructor(ZZ, fZ, QZ) {
        this.from = ZZ, this.to = fZ, this.value = QZ
      }
      static create(ZZ, fZ, QZ) {
        return new Vf(ZZ, fZ, QZ)
      }
    }

    function Df(ZZ, fZ) {
      return ZZ.from - fZ.from || ZZ.value.startSide - fZ.value.startSide
    }
    class Yf {
      constructor(ZZ, fZ, QZ, aZ) {
        this.from = ZZ, this.to = fZ, this.value = QZ, this.maxPoint = aZ
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sZ = QZ ? this.to : this.from;
        for (let GZ = aZ, pZ = sZ.length;;) {
          if (GZ == pZ) return GZ;
          let aZ = GZ + pZ >> 1,
            yZ = sZ[aZ] - ZZ || (QZ ? this.value[aZ].endSide : this.value[aZ].startSide) - fZ;
          if (aZ == GZ) return yZ >= 0 ? GZ : pZ;
          yZ >= 0 ? pZ = aZ : GZ = aZ + 1
        }
      }
      between(ZZ, fZ, QZ, aZ) {
        for (let sZ = this.findIndex(fZ, -1e9, !0), GZ = this.findIndex(QZ, 1e9, !1, sZ); sZ < GZ; sZ++)
          if (!1 === aZ(this.from[sZ] + ZZ, this.to[sZ] + ZZ, this.value[sZ])) return !1
      }
      map(ZZ, fZ) {
        let QZ = [],
          aZ = [],
          sZ = [],
          GZ = -1,
          pZ = -1;
        for (let yZ = 0; yZ < this.value.length; yZ++) {
          let rZ, NZ, gZ = this.value[yZ],
            IZ = this.from[yZ] + ZZ,
            CZ = this.to[yZ] + ZZ;
          if (IZ == CZ) {
            let ZZ = fZ.mapPos(IZ, gZ.startSide, gZ.mapMode);
            if (null == ZZ) continue;
            if (rZ = NZ = ZZ, gZ.startSide != gZ.endSide && (NZ = fZ.mapPos(IZ, gZ.endSide), NZ < rZ)) continue
          } else if (rZ = fZ.mapPos(IZ, gZ.startSide), NZ = fZ.mapPos(CZ, gZ.endSide), rZ > NZ || rZ == NZ && gZ.startSide > 0 && gZ.endSide <= 0) continue;
          (NZ - rZ || gZ.endSide - gZ.startSide) < 0 || (GZ < 0 && (GZ = rZ), gZ.point && (pZ = Math.max(pZ, NZ - rZ)), QZ.push(gZ), aZ.push(rZ - GZ), sZ.push(NZ - GZ))
        }
        return {
          mapped: QZ.length ? new Yf(aZ, sZ, QZ, pZ) : null,
          pos: GZ
        }
      }
    }
    class Of {
      constructor(ZZ, fZ, QZ, aZ) {
        this.chunkPos = ZZ, this.chunk = fZ, this.nextLayer = QZ, this.maxPoint = aZ
      }
      static create(ZZ, fZ, QZ, aZ) {
        return new Of(ZZ, fZ, QZ, aZ)
      }
      get length() {
        let ZZ = this.chunk.length - 1;
        return ZZ < 0 ? 0 : Math.max(this.chunkEnd(ZZ), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let ZZ = this.nextLayer.size;
        for (let fZ of this.chunk) ZZ += fZ.value.length;
        return ZZ
      }
      chunkEnd(ZZ) {
        return this.chunkPos[ZZ] + this.chunk[ZZ].length
      }
      update(ZZ) {
        let {
          add: fZ = [],
          sort: QZ = !1,
          filterFrom: aZ = 0,
          filterTo: sZ = this.length
        } = ZZ, GZ = ZZ.filter;
        if (0 == fZ.length && !GZ) return this;
        if (QZ && (fZ = fZ.slice().sort(Df)), this.isEmpty) return fZ.length ? Of.of(fZ) : this;
        let pZ = new Rf(this, null, -1).goto(0),
          yZ = 0,
          rZ = [],
          NZ = new Ff;
        for (; pZ.value || yZ < fZ.length;)
          if (yZ < fZ.length && (pZ.from - fZ[yZ].from || pZ.startSide - fZ[yZ].value.startSide) >= 0) {
            let ZZ = fZ[yZ++];
            NZ.addInner(ZZ.from, ZZ.to, ZZ.value) || rZ.push(ZZ)
          } else 1 == pZ.rangeIndex && pZ.chunkIndex < this.chunk.length && (yZ == fZ.length || this.chunkEnd(pZ.chunkIndex) < fZ[yZ].from) && (!GZ || aZ > this.chunkEnd(pZ.chunkIndex) || sZ < this.chunkPos[pZ.chunkIndex]) && NZ.addChunk(this.chunkPos[pZ.chunkIndex], this.chunk[pZ.chunkIndex]) ? pZ.nextChunk() : ((!GZ || aZ > pZ.to || sZ < pZ.from || GZ(pZ.from, pZ.to, pZ.value)) && (NZ.addInner(pZ.from, pZ.to, pZ.value) || rZ.push(Vf.create(pZ.from, pZ.to, pZ.value))), pZ.next());
        return NZ.finishInner(this.nextLayer.isEmpty && !rZ.length ? Of.empty : this.nextLayer.update({
          add: rZ,
          filter: GZ,
          filterFrom: aZ,
          filterTo: sZ
        }))
      }
      map(ZZ) {
        if (ZZ.empty || this.isEmpty) return this;
        let fZ = [],
          QZ = [],
          aZ = -1;
        for (let GZ = 0; GZ < this.chunk.length; GZ++) {
          let sZ = this.chunkPos[GZ],
            pZ = this.chunk[GZ],
            yZ = ZZ.touchesRange(sZ, sZ + pZ.length);
          if (!1 === yZ) aZ = Math.max(aZ, pZ.maxPoint), fZ.push(pZ), QZ.push(ZZ.mapPos(sZ));
          else if (!0 === yZ) {
            let {
              mapped: GZ,
              pos: yZ
            } = pZ.map(sZ, ZZ);
            GZ && (aZ = Math.max(aZ, GZ.maxPoint), fZ.push(GZ), QZ.push(yZ))
          }
        }
        let sZ = this.nextLayer.map(ZZ);
        return 0 == fZ.length ? sZ : new Of(QZ, fZ, sZ || Of.empty, aZ)
      }
      between(ZZ, fZ, QZ) {
        if (!this.isEmpty) {
          for (let aZ = 0; aZ < this.chunk.length; aZ++) {
            let sZ = this.chunkPos[aZ],
              GZ = this.chunk[aZ];
            if (fZ >= sZ && ZZ <= sZ + GZ.length && !1 === GZ.between(sZ, ZZ - sZ, fZ - sZ, QZ)) return
          }
          this.nextLayer.between(ZZ, fZ, QZ)
        }
      }
      iter() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return mf.from([this]).goto(ZZ)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return mf.from(ZZ).goto(fZ)
      }
      static compare(ZZ, fZ, QZ, aZ) {
        let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          GZ = ZZ.filter((ZZ => ZZ.maxPoint > 0 || !ZZ.isEmpty && ZZ.maxPoint >= sZ)),
          pZ = fZ.filter((ZZ => ZZ.maxPoint > 0 || !ZZ.isEmpty && ZZ.maxPoint >= sZ)),
          yZ = Tf(GZ, pZ, QZ),
          rZ = new xf(GZ, yZ, sZ),
          NZ = new xf(pZ, yZ, sZ);
        QZ.iterGaps(((ZZ, fZ, QZ) => wf(rZ, ZZ, NZ, fZ, QZ, aZ))), QZ.empty && 0 == QZ.length && wf(rZ, 0, NZ, 0, 0, aZ)
      }
      static eq(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          aZ = arguments.length > 3 ? arguments[3] : void 0;
        null == aZ && (aZ = 999999999);
        let sZ = ZZ.filter((ZZ => !ZZ.isEmpty && fZ.indexOf(ZZ) < 0)),
          GZ = fZ.filter((fZ => !fZ.isEmpty && ZZ.indexOf(fZ) < 0));
        if (sZ.length != GZ.length) return !1;
        if (!sZ.length) return !0;
        let pZ = Tf(sZ, GZ),
          yZ = new xf(sZ, pZ, 0).goto(QZ),
          rZ = new xf(GZ, pZ, 0).goto(QZ);
        for (;;) {
          if (yZ.to != rZ.to || !jf(yZ.active, rZ.active) || yZ.point && (!rZ.point || !kf(yZ.point, rZ.point))) return !1;
          if (yZ.to > aZ) return !0;
          yZ.next(), rZ.next()
        }
      }
      static spans(ZZ, fZ, QZ, aZ) {
        let sZ = new xf(ZZ, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(fZ),
          GZ = fZ,
          pZ = sZ.openStart;
        for (;;) {
          let ZZ = Math.min(sZ.to, QZ);
          if (sZ.point) {
            let QZ = sZ.activeForPoint(sZ.to),
              yZ = sZ.pointFrom < fZ ? QZ.length + 1 : sZ.point.startSide < 0 ? QZ.length : Math.min(QZ.length, pZ);
            aZ.point(GZ, ZZ, sZ.point, QZ, yZ, sZ.pointRank), pZ = Math.min(sZ.openEnd(ZZ), QZ.length)
          } else ZZ > GZ && (aZ.span(GZ, ZZ, sZ.active, pZ), pZ = sZ.openEnd(ZZ));
          if (sZ.to > QZ) return pZ + (sZ.point && sZ.to > QZ ? 1 : 0);
          GZ = sZ.to, sZ.next()
        }
      }
      static of (ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          QZ = new Ff;
        for (let aZ of ZZ instanceof Vf ? [ZZ] : fZ ? function(ZZ) {
            if (ZZ.length > 1)
              for (let fZ = ZZ[0], QZ = 1; QZ < ZZ.length; QZ++) {
                let aZ = ZZ[QZ];
                if (Df(fZ, aZ) > 0) return ZZ.slice().sort(Df);
                fZ = aZ
              }
            return ZZ
          }(ZZ) : ZZ) QZ.add(aZ.from, aZ.to, aZ.value);
        return QZ.finish()
      }
      static join(ZZ) {
        if (!ZZ.length) return Of.empty;
        let fZ = ZZ[ZZ.length - 1];
        for (let QZ = ZZ.length - 2; QZ >= 0; QZ--)
          for (let aZ = ZZ[QZ]; aZ != Of.empty; aZ = aZ.nextLayer) fZ = new Of(aZ.chunkPos, aZ.chunk, fZ, Math.max(aZ.maxPoint, fZ.maxPoint));
        return fZ
      }
    }
    Of.empty = new Of([], [], null, -1), Of.empty.nextLayer = Of.empty;
    class Ff {
      finishChunk(ZZ) {
        this.chunks.push(new Yf(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, ZZ && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(ZZ, fZ, QZ) {
        this.addInner(ZZ, fZ, QZ) || (this.nextLayer || (this.nextLayer = new Ff)).add(ZZ, fZ, QZ)
      }
      addInner(ZZ, fZ, QZ) {
        let aZ = ZZ - this.lastTo || QZ.startSide - this.last.endSide;
        if (aZ <= 0 && (ZZ - this.lastFrom || QZ.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(aZ < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = ZZ), this.from.push(ZZ - this.chunkStart), this.to.push(fZ - this.chunkStart), this.last = QZ, this.lastFrom = ZZ, this.lastTo = fZ, this.value.push(QZ), QZ.point && (this.maxPoint = Math.max(this.maxPoint, fZ - ZZ)), !0)
      }
      addChunk(ZZ, fZ) {
        if ((ZZ - this.lastTo || fZ.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, fZ.maxPoint), this.chunks.push(fZ), this.chunkPos.push(ZZ);
        let QZ = fZ.value.length - 1;
        return this.last = fZ.value[QZ], this.lastFrom = fZ.from[QZ] + ZZ, this.lastTo = fZ.to[QZ] + ZZ, !0
      }
      finish() {
        return this.finishInner(Of.empty)
      }
      finishInner(ZZ) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return ZZ;
        let fZ = Of.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(ZZ) : ZZ, this.setMaxPoint);
        return this.from = null, fZ
      }
    }

    function Tf(ZZ, fZ, QZ) {
      let aZ = new Map;
      for (let GZ of ZZ)
        for (let ZZ = 0; ZZ < GZ.chunk.length; ZZ++) GZ.chunk[ZZ].maxPoint <= 0 && aZ.set(GZ.chunk[ZZ], GZ.chunkPos[ZZ]);
      let sZ = new Set;
      for (let GZ of fZ)
        for (let ZZ = 0; ZZ < GZ.chunk.length; ZZ++) {
          let fZ = aZ.get(GZ.chunk[ZZ]);
          null == fZ || (QZ ? QZ.mapPos(fZ) : fZ) != GZ.chunkPos[ZZ] || (null === QZ || void 0 === QZ ? void 0 : QZ.touchesRange(fZ, fZ + GZ.chunk[ZZ].length)) || sZ.add(GZ.chunk[ZZ])
        }
      return sZ
    }
    class Rf {
      constructor(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = ZZ, this.skip = fZ, this.minPoint = QZ, this.rank = aZ
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(ZZ, fZ, !1), this
      }
      gotoInner(ZZ, fZ, QZ) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let fZ = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(fZ) || this.layer.chunkEnd(this.chunkIndex) < ZZ || fZ.maxPoint < this.minPoint)) break;
          this.chunkIndex++, QZ = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let aZ = this.layer.chunk[this.chunkIndex].findIndex(ZZ - this.layer.chunkPos[this.chunkIndex], fZ, !0);
          (!QZ || this.rangeIndex < aZ) && this.setRangeIndex(aZ)
        }
        this.next()
      }
      forward(ZZ, fZ) {
        (this.to - ZZ || this.endSide - fZ) < 0 && this.gotoInner(ZZ, fZ, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let ZZ = this.layer.chunkPos[this.chunkIndex],
              fZ = this.layer.chunk[this.chunkIndex],
              QZ = ZZ + fZ.from[this.rangeIndex];
            if (this.from = QZ, this.to = ZZ + fZ.to[this.rangeIndex], this.value = fZ.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
          }
        }
      }
      setRangeIndex(ZZ) {
        if (ZZ == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = ZZ
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(ZZ) {
        return this.from - ZZ.from || this.startSide - ZZ.startSide || this.rank - ZZ.rank || this.to - ZZ.to || this.endSide - ZZ.endSide
      }
    }
    class mf {
      constructor(ZZ) {
        this.heap = ZZ
      }
      static from(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          aZ = [];
        for (let sZ = 0; sZ < ZZ.length; sZ++)
          for (let GZ = ZZ[sZ]; !GZ.isEmpty; GZ = GZ.nextLayer) GZ.maxPoint >= QZ && aZ.push(new Rf(GZ, fZ, QZ, sZ));
        return 1 == aZ.length ? aZ[0] : new mf(aZ)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let QZ of this.heap) QZ.goto(ZZ, fZ);
        for (let QZ = this.heap.length >> 1; QZ >= 0; QZ--) lf(this.heap, QZ);
        return this.next(), this
      }
      forward(ZZ, fZ) {
        for (let QZ of this.heap) QZ.forward(ZZ, fZ);
        for (let QZ = this.heap.length >> 1; QZ >= 0; QZ--) lf(this.heap, QZ);
        (this.to - ZZ || this.value.endSide - fZ) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let ZZ = this.heap[0];
          this.from = ZZ.from, this.to = ZZ.to, this.value = ZZ.value, this.rank = ZZ.rank, ZZ.value && ZZ.next(), lf(this.heap, 0)
        }
      }
    }

    function lf(ZZ, fZ) {
      for (let QZ = ZZ[fZ];;) {
        let aZ = 1 + (fZ << 1);
        if (aZ >= ZZ.length) break;
        let sZ = ZZ[aZ];
        if (aZ + 1 < ZZ.length && sZ.compare(ZZ[aZ + 1]) >= 0 && (sZ = ZZ[aZ + 1], aZ++), QZ.compare(sZ) < 0) break;
        ZZ[aZ] = QZ, ZZ[fZ] = sZ, fZ = aZ
      }
    }
    class xf {
      constructor(ZZ, fZ, QZ) {
        this.minPoint = QZ, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = mf.from(ZZ, fZ, QZ)
      }
      goto(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(ZZ, fZ), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = ZZ, this.endSide = fZ, this.openStart = -1, this.next(), this
      }
      forward(ZZ, fZ) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - ZZ || this.active[this.minActive].endSide - fZ) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(ZZ, fZ)
      }
      removeActive(ZZ) {
        Bf(this.active, ZZ), Bf(this.activeTo, ZZ), Bf(this.activeRank, ZZ), this.minActive = fQ(this.active, this.activeTo)
      }
      addActive(ZZ) {
        let fZ = 0,
          {
            value: QZ,
            to: aZ,
            rank: sZ
          } = this.cursor;
        for (; fZ < this.activeRank.length && (sZ - this.activeRank[fZ] || aZ - this.activeTo[fZ]) > 0;) fZ++;
        ZQ(this.active, fZ, QZ), ZQ(this.activeTo, fZ, aZ), ZQ(this.activeRank, fZ, sZ), ZZ && ZQ(ZZ, fZ, this.cursor.from), this.minActive = fQ(this.active, this.activeTo)
      }
      next() {
        let ZZ = this.to,
          fZ = this.point;
        this.point = null;
        let QZ = this.openStart < 0 ? [] : null;
        for (;;) {
          let aZ = this.minActive;
          if (aZ > -1 && (this.activeTo[aZ] - this.cursor.from || this.active[aZ].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[aZ] > ZZ) {
              this.to = this.activeTo[aZ], this.endSide = this.active[aZ].endSide;
              break
            }
            this.removeActive(aZ), QZ && Bf(QZ, aZ)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > ZZ) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let ZZ = this.cursor.value;
              if (ZZ.point) {
                if (!(fZ && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = ZZ, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = ZZ.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(QZ), this.cursor.next()
            }
          }
        }
        if (QZ) {
          this.openStart = 0;
          for (let fZ = QZ.length - 1; fZ >= 0 && QZ[fZ] < ZZ; fZ--) this.openStart++
        }
      }
      activeForPoint(ZZ) {
        if (!this.active.length) return this.active;
        let fZ = [];
        for (let QZ = this.active.length - 1; QZ >= 0 && !(this.activeRank[QZ] < this.pointRank); QZ--)(this.activeTo[QZ] > ZZ || this.activeTo[QZ] == ZZ && this.active[QZ].endSide >= this.point.endSide) && fZ.push(this.active[QZ]);
        return fZ.reverse()
      }
      openEnd(ZZ) {
        let fZ = 0;
        for (let QZ = this.activeTo.length - 1; QZ >= 0 && this.activeTo[QZ] > ZZ; QZ--) fZ++;
        return fZ
      }
    }

    function wf(ZZ, fZ, QZ, aZ, sZ, GZ) {
      ZZ.goto(fZ), QZ.goto(aZ);
      let pZ = aZ + sZ,
        yZ = aZ,
        rZ = aZ - fZ,
        NZ = !!GZ.boundChange;
      for (let gZ = !1;;) {
        let fZ = ZZ.to + rZ - QZ.to,
          aZ = fZ || ZZ.endSide - QZ.endSide,
          sZ = aZ < 0 ? ZZ.to + rZ : QZ.to,
          IZ = Math.min(sZ, pZ);
        if (ZZ.point || QZ.point ? (ZZ.point && QZ.point && kf(ZZ.point, QZ.point) && jf(ZZ.activeForPoint(ZZ.to), QZ.activeForPoint(QZ.to)) || GZ.comparePoint(yZ, IZ, ZZ.point, QZ.point), gZ = !1) : (gZ && GZ.boundChange(yZ), IZ > yZ && !jf(ZZ.active, QZ.active) && GZ.compareRange(yZ, IZ, ZZ.active, QZ.active), NZ && IZ < pZ && (fZ || ZZ.openEnd(sZ) != QZ.openEnd(sZ)) && (gZ = !0)), sZ > pZ) break;
        yZ = sZ, aZ <= 0 && ZZ.next(), aZ >= 0 && QZ.next()
      }
    }

    function jf(ZZ, fZ) {
      if (ZZ.length != fZ.length) return !1;
      for (let QZ = 0; QZ < ZZ.length; QZ++)
        if (ZZ[QZ] != fZ[QZ] && !kf(ZZ[QZ], fZ[QZ])) return !1;
      return !0
    }

    function Bf(ZZ, fZ) {
      for (let QZ = fZ, aZ = ZZ.length - 1; QZ < aZ; QZ++) ZZ[QZ] = ZZ[QZ + 1];
      ZZ.pop()
    }

    function ZQ(ZZ, fZ, QZ) {
      for (let aZ = ZZ.length - 1; aZ >= fZ; aZ--) ZZ[aZ + 1] = ZZ[aZ];
      ZZ[fZ] = QZ
    }

    function fQ(ZZ, fZ) {
      let QZ = -1,
        aZ = 1e9;
      for (let sZ = 0; sZ < fZ.length; sZ++)(fZ[sZ] - aZ || ZZ[sZ].endSide - ZZ[QZ].endSide) < 0 && (QZ = sZ, aZ = fZ[sZ]);
      return QZ
    }

    function QQ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZZ.length,
        aZ = 0;
      for (let sZ = 0; sZ < QZ && sZ < ZZ.length;) 9 == ZZ.charCodeAt(sZ) ? (aZ += fZ - aZ % fZ, sZ++) : (aZ++, sZ = WZ(ZZ, sZ));
      return aZ
    }

    function aQ(ZZ, fZ, QZ, aZ) {
      for (let sZ = 0, GZ = 0;;) {
        if (GZ >= fZ) return sZ;
        if (sZ == ZZ.length) break;
        GZ += 9 == ZZ.charCodeAt(sZ) ? QZ - GZ % QZ : 1, sZ = WZ(ZZ, sZ)
      }
      return !0 === aZ ? -1 : ZZ.length
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);