export const id = 358;
export const ids = [358];
export const modules = {
  54460: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => YG,
      e: () => DV,
      ChangeSet: () => CV,
      h: () => BG,
      k: () => vV,
      n: () => UG,
      p: () => HV,
      q: () => mV,
      u: () => iG,
      z: () => vG,
      y: () => SG,
      B: () => EG,
      C: () => OG,
      F: () => hV,
      J: () => RV,
      N: () => tG,
      R: () => cV,
      T: () => aV,
      U: () => JG,
      Y: () => VF,
      $: () => TV,
      db: () => GF,
      gb: () => pV
    });
    let kV = [],
      iV = [];

    function lV(VV) {
      if (VV < 768) return !1;
      for (let GV = 0, FV = kV.length;;) {
        let lV = GV + FV >> 1;
        if (VV < kV[lV]) FV = lV;
        else {
          if (!(VV >= iV[lV])) return !0;
          GV = lV + 1
        }
        if (GV == FV) return !1
      }
    }

    function fV(VV) {
      return VV >= 127462 && VV <= 127487
    }(() => {
      let VV = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((VV => VV ? parseInt(VV, 36) : 1));
      for (let GV = 0, FV = 0; GV < VV.length; GV++)(GV % 2 ? iV : kV).push(FV += VV[GV])
    })();
    const KV = 8205;

    function yV(VV, GV) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? IV : dV)(VV, GV, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function IV(VV, GV, FV) {
      if (GV == VV.length) return GV;
      GV && MV(VV.charCodeAt(GV)) && LV(VV.charCodeAt(GV - 1)) && GV--;
      let kV = XV(VV, GV);
      for (GV += jV(kV); GV < VV.length;) {
        let iV = XV(VV, GV);
        if (kV == KV || iV == KV || FV && lV(iV)) GV += jV(iV), kV = iV;
        else {
          if (!fV(iV)) break;
          {
            let FV = 0,
              kV = GV - 2;
            for (; kV >= 0 && fV(XV(VV, kV));) FV++, kV -= 2;
            if (FV % 2 == 0) break;
            GV += 2
          }
        }
      }
      return GV
    }

    function dV(VV, GV, FV) {
      for (; GV > 0;) {
        let kV = IV(VV, GV - 2, FV);
        if (kV < GV) return kV;
        GV--
      }
      return 0
    }

    function XV(VV, GV) {
      let FV = VV.charCodeAt(GV);
      if (!LV(FV) || GV + 1 == VV.length) return FV;
      let kV = VV.charCodeAt(GV + 1);
      return MV(kV) ? kV - 56320 + (FV - 55296 << 10) + 65536 : FV
    }

    function MV(VV) {
      return VV >= 56320 && VV < 57344
    }

    function LV(VV) {
      return VV >= 55296 && VV < 56320
    }

    function jV(VV) {
      return VV < 65536 ? 1 : 2
    }
    class RV {
      lineAt(VV) {
        if (VV < 0 || VV > this.length) throw new RangeError(`Invalid position ${VV} in document of length ${this.length}`);
        return this.lineInner(VV, !1, 1, 0)
      }
      line(VV) {
        if (VV < 1 || VV > this.lines) throw new RangeError(`Invalid line number ${VV} in ${this.lines}-line document`);
        return this.lineInner(VV, !0, 1, 0)
      }
      replace(VV, GV, FV) {
        [VV, GV] = AV(this, VV, GV);
        let kV = [];
        return this.decompose(0, VV, kV, 2), FV.length && FV.decompose(0, FV.length, kV, 3), this.decompose(GV, this.length, kV, 1), gV.from(kV, this.length - (GV - VV) + FV.length)
      }
      append(VV) {
        return this.replace(this.length, this.length, VV)
      }
      slice(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [VV, GV] = AV(this, VV, GV);
        let FV = [];
        return this.decompose(VV, GV, FV, 0), gV.from(FV, GV - VV)
      }
      eq(VV) {
        if (VV == this) return !0;
        if (VV.length != this.length || VV.lines != this.lines) return !1;
        let GV = this.scanIdentical(VV, 1),
          FV = this.length - this.scanIdentical(VV, -1),
          kV = new oV(this),
          iV = new oV(VV);
        for (let lV = GV, fV = GV;;) {
          if (kV.next(lV), iV.next(lV), lV = 0, kV.lineBreak != iV.lineBreak || kV.done != iV.done || kV.value != iV.value) return !1;
          if (fV += kV.value.length, kV.done || fV >= FV) return !0
        }
      }
      iter() {
        return new oV(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new OV(this, VV, GV)
      }
      iterLines(VV, GV) {
        let FV;
        if (null == VV) FV = this.iter();
        else {
          null == GV && (GV = this.lines + 1);
          let kV = this.line(VV).from;
          FV = this.iterRange(kV, Math.max(kV, GV == this.lines + 1 ? this.length : GV <= 1 ? 0 : this.line(GV - 1).to))
        }
        return new tV(FV)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let VV = [];
        return this.flatten(VV), VV
      }
      constructor() {}
      static of (VV) {
        if (0 == VV.length) throw new RangeError("A document must have at least one line");
        return 1 != VV.length || VV[0] ? VV.length <= 32 ? new eV(VV) : gV.from(eV.split(VV, [])) : RV.empty
      }
    }
    class eV extends RV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(VV) {
          let GV = -1;
          for (let FV of VV) GV += FV.length + 1;
          return GV
        }(VV);
        super(), this.text = VV, this.length = GV
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(VV, GV, FV, kV) {
        for (let iV = 0;; iV++) {
          let lV = this.text[iV],
            fV = kV + lV.length;
          if ((GV ? FV : fV) >= VV) return new qV(kV, fV, FV, lV);
          kV = fV + 1, FV++
        }
      }
      decompose(VV, GV, FV, kV) {
        let iV = VV <= 0 && GV >= this.length ? this : new eV(wV(this.text, VV, GV), Math.min(GV, this.length) - Math.max(0, VV));
        if (1 & kV) {
          let VV = FV.pop(),
            GV = YV(iV.text, VV.text.slice(), 0, iV.length);
          if (GV.length <= 32) FV.push(new eV(GV, VV.length + iV.length));
          else {
            let VV = GV.length >> 1;
            FV.push(new eV(GV.slice(0, VV)), new eV(GV.slice(VV)))
          }
        } else FV.push(iV)
      }
      replace(VV, GV, FV) {
        if (!(FV instanceof eV)) return super.replace(VV, GV, FV);
        [VV, GV] = AV(this, VV, GV);
        let kV = YV(this.text, YV(FV.text, wV(this.text, 0, VV)), GV),
          iV = this.length + FV.length - (GV - VV);
        return kV.length <= 32 ? new eV(kV, iV) : gV.from(eV.split(kV, []), iV)
      }
      sliceString(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [VV, GV] = AV(this, VV, GV);
        let kV = "";
        for (let iV = 0, lV = 0; iV <= GV && lV < this.text.length; lV++) {
          let fV = this.text[lV],
            KV = iV + fV.length;
          iV > VV && lV && (kV += FV), VV < KV && GV > iV && (kV += fV.slice(Math.max(0, VV - iV), GV - iV)), iV = KV + 1
        }
        return kV
      }
      flatten(VV) {
        for (let GV of this.text) VV.push(GV)
      }
      scanIdentical() {
        return 0
      }
      static split(VV, GV) {
        let FV = [],
          kV = -1;
        for (let iV of VV) FV.push(iV), kV += iV.length + 1, 32 == FV.length && (GV.push(new eV(FV, kV)), FV = [], kV = -1);
        return kV > -1 && GV.push(new eV(FV, kV)), GV
      }
    }
    class gV extends RV {
      constructor(VV, GV) {
        super(), this.children = VV, this.length = GV, this.lines = 0;
        for (let FV of VV) this.lines += FV.lines
      }
      lineInner(VV, GV, FV, kV) {
        for (let iV = 0;; iV++) {
          let lV = this.children[iV],
            fV = kV + lV.length,
            KV = FV + lV.lines - 1;
          if ((GV ? KV : fV) >= VV) return lV.lineInner(VV, GV, FV, kV);
          kV = fV + 1, FV = KV + 1
        }
      }
      decompose(VV, GV, FV, kV) {
        for (let iV = 0, lV = 0; lV <= GV && iV < this.children.length; iV++) {
          let fV = this.children[iV],
            KV = lV + fV.length;
          if (VV <= KV && GV >= lV) {
            let iV = kV & ((lV <= VV ? 1 : 0) | (KV >= GV ? 2 : 0));
            lV >= VV && KV <= GV && !iV ? FV.push(fV) : fV.decompose(VV - lV, GV - lV, FV, iV)
          }
          lV = KV + 1
        }
      }
      replace(VV, GV, FV) {
        if ([VV, GV] = AV(this, VV, GV), FV.lines < this.lines)
          for (let kV = 0, iV = 0; kV < this.children.length; kV++) {
            let lV = this.children[kV],
              fV = iV + lV.length;
            if (VV >= iV && GV <= fV) {
              let KV = lV.replace(VV - iV, GV - iV, FV),
                yV = this.lines - lV.lines + KV.lines;
              if (KV.lines < yV >> 4 && KV.lines > yV >> 6) {
                let iV = this.children.slice();
                return iV[kV] = KV, new gV(iV, this.length - (GV - VV) + FV.length)
              }
              return super.replace(iV, fV, KV)
            }
            iV = fV + 1
          }
        return super.replace(VV, GV, FV)
      }
      sliceString(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [VV, GV] = AV(this, VV, GV);
        let kV = "";
        for (let iV = 0, lV = 0; iV < this.children.length && lV <= GV; iV++) {
          let fV = this.children[iV],
            KV = lV + fV.length;
          lV > VV && iV && (kV += FV), VV < KV && GV > lV && (kV += fV.sliceString(VV - lV, GV - lV, FV)), lV = KV + 1
        }
        return kV
      }
      flatten(VV) {
        for (let GV of this.children) GV.flatten(VV)
      }
      scanIdentical(VV, GV) {
        if (!(VV instanceof gV)) return 0;
        let FV = 0,
          [kV, iV, lV, fV] = GV > 0 ? [0, 0, this.children.length, VV.children.length] : [this.children.length - 1, VV.children.length - 1, -1, -1];
        for (;; kV += GV, iV += GV) {
          if (kV == lV || iV == fV) return FV;
          let KV = this.children[kV],
            yV = VV.children[iV];
          if (KV != yV) return FV + KV.scanIdentical(yV, GV);
          FV += KV.length + 1
        }
      }
      static from(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV.reduce(((VV, GV) => VV + GV.length + 1), -1),
          FV = 0;
        for (let MV of VV) FV += MV.lines;
        if (FV < 32) {
          let FV = [];
          for (let GV of VV) GV.flatten(FV);
          return new eV(FV, GV)
        }
        let kV = Math.max(32, FV >> 5),
          iV = kV << 1,
          lV = kV >> 1,
          fV = [],
          KV = 0,
          yV = -1,
          IV = [];

        function dV(VV) {
          let GV;
          if (VV.lines > iV && VV instanceof gV)
            for (let FV of VV.children) dV(FV);
          else VV.lines > lV && (KV > lV || !KV) ? (XV(), fV.push(VV)) : VV instanceof eV && KV && (GV = IV[IV.length - 1]) instanceof eV && VV.lines + GV.lines <= 32 ? (KV += VV.lines, yV += VV.length + 1, IV[IV.length - 1] = new eV(GV.text.concat(VV.text), GV.length + 1 + VV.length)) : (KV + VV.lines > kV && XV(), KV += VV.lines, yV += VV.length + 1, IV.push(VV))
        }

        function XV() {
          0 != KV && (fV.push(1 == IV.length ? IV[0] : gV.from(IV, yV)), yV = -1, KV = IV.length = 0)
        }
        for (let MV of VV) dV(MV);
        return XV(), 1 == fV.length ? fV[0] : new gV(fV, GV)
      }
    }

    function YV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let iV = 0, lV = 0, fV = !0; lV < VV.length && iV <= kV; lV++) {
        let KV = VV[lV],
          yV = iV + KV.length;
        yV >= FV && (yV > kV && (KV = KV.slice(0, kV - iV)), iV < FV && (KV = KV.slice(FV - iV)), fV ? (GV[GV.length - 1] += KV, fV = !1) : GV.push(KV)), iV = yV + 1
      }
      return GV
    }

    function wV(VV, GV, FV) {
      return YV(VV, [""], GV, FV)
    }
    RV.empty = new eV([""], 0);
    class oV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = GV, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [VV], this.offsets = [GV > 0 ? 1 : (VV instanceof eV ? VV.text.length : VV.children.length) << 1]
      }
      nextInner(VV, GV) {
        for (this.done = this.lineBreak = !1;;) {
          let FV = this.nodes.length - 1,
            kV = this.nodes[FV],
            iV = this.offsets[FV],
            lV = iV >> 1,
            fV = kV instanceof eV ? kV.text.length : kV.children.length;
          if (lV == (GV > 0 ? fV : 0)) {
            if (0 == FV) return this.done = !0, this.value = "", this;
            GV > 0 && this.offsets[FV - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & iV) == (GV > 0 ? 0 : 1)) {
            if (this.offsets[FV] += GV, 0 == VV) return this.lineBreak = !0, this.value = "\n", this;
            VV--
          } else if (kV instanceof eV) {
            let iV = kV.text[lV + (GV < 0 ? -1 : 0)];
            if (this.offsets[FV] += GV, iV.length > Math.max(0, VV)) return this.value = 0 == VV ? iV : GV > 0 ? iV.slice(VV) : iV.slice(0, iV.length - VV), this;
            VV -= iV.length
          } else {
            let iV = kV.children[lV + (GV < 0 ? -1 : 0)];
            VV > iV.length ? (VV -= iV.length, this.offsets[FV] += GV) : (GV < 0 && this.offsets[FV]--, this.nodes.push(iV), this.offsets.push(GV > 0 ? 1 : (iV instanceof eV ? iV.text.length : iV.children.length) << 1))
          }
        }
      }
      next() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return VV < 0 && (this.nextInner(-VV, -this.dir), VV = this.value.length), this.nextInner(VV, this.dir)
      }
    }
    class OV {
      constructor(VV, GV, FV) {
        this.value = "", this.done = !1, this.cursor = new oV(VV, GV > FV ? -1 : 1), this.pos = GV > FV ? VV.length : 0, this.from = Math.min(GV, FV), this.to = Math.max(GV, FV)
      }
      nextInner(VV, GV) {
        if (GV < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        VV += Math.max(0, GV < 0 ? this.pos - this.to : this.from - this.pos);
        let FV = GV < 0 ? this.pos - this.from : this.to - this.pos;
        VV > FV && (VV = FV), FV -= VV;
        let {
          value: kV
        } = this.cursor.next(VV);
        return this.pos += (kV.length + VV) * GV, this.value = kV.length <= FV ? kV : GV < 0 ? kV.slice(kV.length - FV) : kV.slice(0, FV), this.done = !this.value, this
      }
      next() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return VV < 0 ? VV = Math.max(VV, this.from - this.pos) : VV > 0 && (VV = Math.min(VV, this.to - this.pos)), this.nextInner(VV, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class tV {
      constructor(VV) {
        this.inner = VV, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: GV,
            lineBreak: FV,
            value: kV
          } = this.inner.next(VV);
        return GV && this.afterBreak ? (this.value = "", this.afterBreak = !1) : GV ? (this.done = !0, this.value = "") : FV ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = kV, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (RV.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, oV.prototype[Symbol.iterator] = OV.prototype[Symbol.iterator] = tV.prototype[Symbol.iterator] = function() {
      return this
    });
    class qV {
      constructor(VV, GV, FV, kV) {
        this.from = VV, this.to = GV, this.number = FV, this.text = kV
      }
      get length() {
        return this.to - this.from
      }
    }

    function AV(VV, GV, FV) {
      return [GV = Math.max(0, Math.min(VV.length, GV)), Math.max(GV, Math.min(VV.length, FV))]
    }

    function TV(VV, GV) {
      return yV(VV, GV, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function cV(VV, GV) {
      let FV = VV.charCodeAt(GV);
      if (!((kV = FV) >= 55296 && kV < 56320) || GV + 1 == VV.length) return FV;
      var kV;
      let iV = VV.charCodeAt(GV + 1);
      return function(VV) {
        return VV >= 56320 && VV < 57344
      }(iV) ? iV - 56320 + (FV - 55296 << 10) + 65536 : FV
    }

    function pV(VV) {
      return VV <= 65535 ? String.fromCharCode(VV) : (VV -= 65536, String.fromCharCode(55296 + (VV >> 10), 56320 + (1023 & VV)))
    }

    function aV(VV) {
      return VV < 65536 ? 1 : 2
    }
    const BV = /\r\n?|\n/;
    var mV = function(VV) {
      return VV[VV.Simple = 0] = "Simple", VV[VV.TrackDel = 1] = "TrackDel", VV[VV.TrackBefore = 2] = "TrackBefore", VV[VV.TrackAfter = 3] = "TrackAfter", VV
    }(mV || (mV = {}));
    class DV {
      constructor(VV) {
        this.sections = VV
      }
      get length() {
        let VV = 0;
        for (let GV = 0; GV < this.sections.length; GV += 2) VV += this.sections[GV];
        return VV
      }
      get newLength() {
        let VV = 0;
        for (let GV = 0; GV < this.sections.length; GV += 2) {
          let FV = this.sections[GV + 1];
          VV += FV < 0 ? this.sections[GV] : FV
        }
        return VV
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(VV) {
        for (let GV = 0, FV = 0, kV = 0; GV < this.sections.length;) {
          let iV = this.sections[GV++],
            lV = this.sections[GV++];
          lV < 0 ? (VV(FV, kV, iV), kV += iV) : kV += lV, FV += iV
        }
      }
      iterChangedRanges(VV) {
        EV(this, VV, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let VV = [];
        for (let GV = 0; GV < this.sections.length;) {
          let FV = this.sections[GV++],
            kV = this.sections[GV++];
          kV < 0 ? VV.push(FV, kV) : VV.push(kV, FV)
        }
        return new DV(VV)
      }
      composeDesc(VV) {
        return this.empty ? VV : VV.empty ? this : rV(this, VV)
      }
      mapDesc(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return VV.empty ? this : uV(this, VV, GV)
      }
      mapPos(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mV.Simple,
          kV = 0,
          iV = 0;
        for (let lV = 0; lV < this.sections.length;) {
          let fV = this.sections[lV++],
            KV = this.sections[lV++],
            yV = kV + fV;
          if (KV < 0) {
            if (yV > VV) return iV + (VV - kV);
            iV += fV
          } else {
            if (FV != mV.Simple && yV >= VV && (FV == mV.TrackDel && kV < VV && yV > VV || FV == mV.TrackBefore && kV < VV || FV == mV.TrackAfter && yV > VV)) return null;
            if (yV > VV || yV == VV && GV < 0 && !fV) return VV == kV || GV < 0 ? iV : iV + KV;
            iV += KV
          }
          kV = yV
        }
        if (VV > kV) throw new RangeError(`Position ${VV} is out of range for changeset of length ${kV}`);
        return iV
      }
      touchesRange(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
        for (let FV = 0, kV = 0; FV < this.sections.length && kV <= GV;) {
          let iV = kV + this.sections[FV++];
          if (this.sections[FV++] >= 0 && kV <= GV && iV >= VV) return !(kV < VV && iV > GV) || "cover";
          kV = iV
        }
        return !1
      }
      toString() {
        let VV = "";
        for (let GV = 0; GV < this.sections.length;) {
          let FV = this.sections[GV++],
            kV = this.sections[GV++];
          VV += (VV ? " " : "") + FV + (kV >= 0 ? ":" + kV : "")
        }
        return VV
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(VV) {
        if (!Array.isArray(VV) || VV.length % 2 || VV.some((VV => "number" != typeof VV))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new DV(VV)
      }
      static create(VV) {
        return new DV(VV)
      }
    }
    class CV extends DV {
      constructor(VV, GV) {
        super(VV), this.inserted = GV
      }
      apply(VV) {
        if (this.length != VV.length) throw new RangeError("Applying change set to a document with the wrong length");
        return EV(this, ((GV, FV, kV, iV, lV) => VV = VV.replace(kV, kV + (FV - GV), lV)), !1), VV
      }
      mapDesc(VV) {
        return uV(this, VV, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(VV) {
        let GV = this.sections.slice(),
          FV = [];
        for (let kV = 0, iV = 0; kV < GV.length; kV += 2) {
          let lV = GV[kV],
            fV = GV[kV + 1];
          if (fV >= 0) {
            GV[kV] = fV, GV[kV + 1] = lV;
            let KV = kV >> 1;
            for (; FV.length < KV;) FV.push(RV.empty);
            FV.push(lV ? VV.slice(iV, iV + lV) : RV.empty)
          }
          iV += lV
        }
        return new CV(GV, FV)
      }
      compose(VV) {
        return this.empty ? VV : VV.empty ? this : rV(this, VV, !0)
      }
      map(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return VV.empty ? this : uV(this, VV, GV, !0)
      }
      iterChanges(VV) {
        EV(this, VV, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return DV.create(this.sections)
      }
      filter(VV) {
        let GV = [],
          FV = [],
          kV = [],
          iV = new ZV(this);
        VV: for (let lV = 0, fV = 0;;) {
          let KV = lV == VV.length ? 1e9 : VV[lV++];
          for (; fV < KV || fV == KV && 0 == iV.len;) {
            if (iV.done) break VV;
            let VV = Math.min(iV.len, KV - fV);
            UV(kV, VV, -1);
            let lV = -1 == iV.ins ? -1 : 0 == iV.off ? iV.ins : 0;
            UV(GV, VV, lV), lV > 0 && JV(FV, GV, iV.text), iV.forward(VV), fV += VV
          }
          let yV = VV[lV++];
          for (; fV < yV;) {
            if (iV.done) break VV;
            let VV = Math.min(iV.len, yV - fV);
            UV(GV, VV, -1), UV(kV, VV, -1 == iV.ins ? -1 : 0 == iV.off ? iV.ins : 0), iV.forward(VV), fV += VV
          }
        }
        return {
          changes: new CV(GV, FV),
          filtered: DV.create(kV)
        }
      }
      toJSON() {
        let VV = [];
        for (let GV = 0; GV < this.sections.length; GV += 2) {
          let FV = this.sections[GV],
            kV = this.sections[GV + 1];
          kV < 0 ? VV.push(FV) : 0 == kV ? VV.push([FV]) : VV.push([FV].concat(this.inserted[GV >> 1].toJSON()))
        }
        return VV
      }
      static of (VV, GV, FV) {
        let kV = [],
          iV = [],
          lV = 0,
          fV = null;

        function KV() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !kV.length) return;
          lV < GV && UV(kV, GV - lV, -1);
          let VV = new CV(kV, iV);
          fV = fV ? fV.compose(VV.map(fV)) : VV, kV = [], iV = [], lV = 0
        }
        return function VV(yV) {
          if (Array.isArray(yV))
            for (let GV of yV) VV(GV);
          else if (yV instanceof CV) {
            if (yV.length != GV) throw new RangeError(`Mismatched change set length (got ${yV.length}, expected ${GV})`);
            KV(), fV = fV ? fV.compose(yV.map(fV)) : yV
          } else {
            let {
              from: VV,
              to: fV = VV,
              insert: IV
            } = yV;
            if (VV > fV || VV < 0 || fV > GV) throw new RangeError(`Invalid change range ${VV} to ${fV} (in doc of length ${GV})`);
            let dV = IV ? "string" == typeof IV ? RV.of(IV.split(FV || BV)) : IV : RV.empty,
              XV = dV.length;
            if (VV == fV && 0 == XV) return;
            VV < lV && KV(), VV > lV && UV(kV, VV - lV, -1), UV(kV, fV - VV, XV), JV(iV, kV, dV), lV = fV
          }
        }(VV), KV(!fV), fV
      }
      static empty(VV) {
        return new CV(VV ? [VV, -1] : [], [])
      }
      static fromJSON(VV) {
        if (!Array.isArray(VV)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let GV = [],
          FV = [];
        for (let kV = 0; kV < VV.length; kV++) {
          let iV = VV[kV];
          if ("number" == typeof iV) GV.push(iV, -1);
          else {
            if (!Array.isArray(iV) || "number" != typeof iV[0] || iV.some(((VV, GV) => GV && "string" != typeof VV))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == iV.length) GV.push(iV[0], 0);
            else {
              for (; FV.length < kV;) FV.push(RV.empty);
              FV[kV] = RV.of(iV.slice(1)), GV.push(iV[0], FV[kV].length)
            }
          }
        }
        return new CV(GV, FV)
      }
      static createSet(VV, GV) {
        return new CV(VV, GV)
      }
    }

    function UV(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == GV && FV <= 0) return;
      let iV = VV.length - 2;
      iV >= 0 && FV <= 0 && FV == VV[iV + 1] ? VV[iV] += GV : iV >= 0 && 0 == GV && 0 == VV[iV] ? VV[iV + 1] += FV : kV ? (VV[iV] += GV, VV[iV + 1] += FV) : VV.push(GV, FV)
    }

    function JV(VV, GV, FV) {
      if (0 == FV.length) return;
      let kV = GV.length - 2 >> 1;
      if (kV < VV.length) VV[VV.length - 1] = VV[VV.length - 1].append(FV);
      else {
        for (; VV.length < kV;) VV.push(RV.empty);
        VV.push(FV)
      }
    }

    function EV(VV, GV, FV) {
      let kV = VV.inserted;
      for (let iV = 0, lV = 0, fV = 0; fV < VV.sections.length;) {
        let KV = VV.sections[fV++],
          yV = VV.sections[fV++];
        if (yV < 0) iV += KV, lV += KV;
        else {
          let IV = iV,
            dV = lV,
            XV = RV.empty;
          for (; IV += KV, dV += yV, yV && kV && (XV = XV.append(kV[fV - 2 >> 1])), !(FV || fV == VV.sections.length || VV.sections[fV + 1] < 0);) KV = VV.sections[fV++], yV = VV.sections[fV++];
          GV(iV, IV, lV, dV, XV), iV = IV, lV = dV
        }
      }
    }

    function uV(VV, GV, FV) {
      let kV = [],
        iV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        lV = new ZV(VV),
        fV = new ZV(GV),
        KV = 0;
      for (let yV = -1;;) {
        if (++KV > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (lV.done && fV.len || fV.done && lV.len) throw new Error("Mismatched change set lengths");
        if (-1 == lV.ins && -1 == fV.ins) {
          let VV = Math.min(lV.len, fV.len);
          UV(kV, VV, -1), lV.forward(VV), fV.forward(VV)
        } else if (fV.ins >= 0 && (lV.ins < 0 || yV == lV.i || 0 == lV.off && (fV.len < lV.len || fV.len == lV.len && !FV))) {
          let VV = fV.len;
          for (UV(kV, fV.ins, -1); VV;) {
            if (++KV > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let GV = Math.min(lV.len, VV);
            lV.ins >= 0 && yV < lV.i && lV.len <= GV && (UV(kV, 0, lV.ins), iV && JV(iV, kV, lV.text), yV = lV.i), lV.forward(GV), VV -= GV
          }
          fV.next()
        } else {
          if (!(lV.ins >= 0)) {
            if (lV.done && fV.done) return iV ? CV.createSet(kV, iV) : DV.create(kV);
            throw new Error("Mismatched change set lengths")
          } {
            let VV = 0,
              GV = lV.len;
            for (; GV;) {
              if (++KV > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == fV.ins) {
                let FV = Math.min(GV, fV.len);
                VV += FV, GV -= FV, fV.forward(FV)
              } else {
                if (!(0 == fV.ins && fV.len < GV)) break;
                GV -= fV.len, fV.next()
              }
            }
            UV(kV, VV, yV < lV.i ? lV.ins : 0), iV && yV < lV.i && JV(iV, kV, lV.text), yV = lV.i, lV.forward(lV.len - GV)
          }
        }
      }
    }

    function rV(VV, GV) {
      let FV = [],
        kV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        iV = new ZV(VV),
        lV = new ZV(GV),
        fV = 0;
      for (let KV = !1;;) {
        if (++fV > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (iV.done && lV.done) return kV ? CV.createSet(FV, kV) : DV.create(FV);
        if (0 == iV.ins) UV(FV, iV.len, 0, KV), iV.next();
        else if (0 != lV.len || lV.done) {
          if (iV.done || lV.done) throw new Error("Mismatched change set lengths");
          {
            let VV = Math.min(iV.len2, lV.len),
              GV = FV.length;
            if (-1 == iV.ins) {
              let GV = -1 == lV.ins ? -1 : lV.off ? 0 : lV.ins;
              UV(FV, VV, GV, KV), kV && GV && JV(kV, FV, lV.text)
            } else - 1 == lV.ins ? (UV(FV, iV.off ? 0 : iV.len, VV, KV), kV && JV(kV, FV, iV.textBit(VV))) : (UV(FV, iV.off ? 0 : iV.len, lV.off ? 0 : lV.ins, KV), kV && !lV.off && JV(kV, FV, lV.text));
            KV = (iV.ins > VV || lV.ins >= 0 && lV.len > VV) && (KV || FV.length > GV), iV.forward2(VV), lV.forward(VV)
          }
        } else UV(FV, 0, lV.ins, KV), kV && JV(kV, FV, lV.text), lV.next()
      }
    }
    class ZV {
      constructor(VV) {
        this.set = VV, this.i = 0, this.next()
      }
      next() {
        let {
          sections: VV
        } = this.set;
        this.i < VV.length ? (this.len = VV[this.i++], this.ins = VV[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: VV
        } = this.set, GV = this.i - 2 >> 1;
        return GV >= VV.length ? RV.empty : VV[GV]
      }
      textBit(VV) {
        let {
          inserted: GV
        } = this.set, FV = this.i - 2 >> 1;
        return FV >= GV.length && !VV ? RV.empty : GV[FV].slice(this.off, null == VV ? void 0 : this.off + VV)
      }
      forward(VV) {
        VV == this.len ? this.next() : (this.len -= VV, this.off += VV)
      }
      forward2(VV) {
        -1 == this.ins ? this.forward(VV) : VV == this.ins ? this.next() : (this.ins -= VV, this.off += VV)
      }
    }
    class WV {
      constructor(VV, GV, FV) {
        this.from = VV, this.to = GV, this.flags = FV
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
        let VV = 7 & this.flags;
        return 7 == VV ? null : VV
      }
      get goalColumn() {
        let VV = this.flags >> 6;
        return 16777215 == VV ? void 0 : VV
      }
      map(VV) {
        let GV, FV, kV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? GV = FV = VV.mapPos(this.from, kV) : (GV = VV.mapPos(this.from, 1), FV = VV.mapPos(this.to, -1)), GV == this.from && FV == this.to ? this : new WV(GV, FV, this.flags)
      }
      extend(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV,
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (VV <= this.anchor && GV >= this.anchor) return vV.range(VV, GV, void 0, void 0, FV);
        let kV = Math.abs(VV - this.anchor) > Math.abs(GV - this.anchor) ? VV : GV;
        return vV.range(this.anchor, kV, void 0, void 0, FV)
      }
      eq(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == VV.anchor && this.head == VV.head && this.goalColumn == VV.goalColumn && (!GV || !this.empty || this.assoc == VV.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(VV) {
        if (!VV || "number" != typeof VV.anchor || "number" != typeof VV.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return vV.range(VV.anchor, VV.head)
      }
      static create(VV, GV, FV) {
        return new WV(VV, GV, FV)
      }
    }
    class vV {
      constructor(VV, GV) {
        this.ranges = VV, this.mainIndex = GV
      }
      map(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return VV.empty ? this : vV.create(this.ranges.map((FV => FV.map(VV, GV))), this.mainIndex)
      }
      eq(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.ranges.length != VV.ranges.length || this.mainIndex != VV.mainIndex) return !1;
        for (let FV = 0; FV < this.ranges.length; FV++)
          if (!this.ranges[FV].eq(VV.ranges[FV], GV)) return !1;
        return !0
      }
      get main() {
        return this.ranges[this.mainIndex]
      }
      asSingle() {
        return 1 == this.ranges.length ? this : new vV([this.main], 0)
      }
      addRange(VV) {
        let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return vV.create([VV].concat(this.ranges), GV ? 0 : this.mainIndex + 1)
      }
      replaceRange(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          FV = this.ranges.slice();
        return FV[GV] = VV, vV.create(FV, this.mainIndex)
      }
      toJSON() {
        return {
          ranges: this.ranges.map((VV => VV.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(VV) {
        if (!VV || !Array.isArray(VV.ranges) || "number" != typeof VV.main || VV.main >= VV.ranges.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new vV(VV.ranges.map((VV => WV.fromJSON(VV))), VV.main)
      }
      static single(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
        return new vV([vV.range(VV, GV)], 0)
      }
      static create(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == VV.length) throw new RangeError("A selection needs at least one range");
        for (let FV = 0, kV = 0; kV < VV.length; kV++) {
          let iV = VV[kV];
          if (iV.empty ? iV.from <= FV : iV.from < FV) return vV.normalized(VV.slice(), GV);
          FV = iV.to
        }
        return new vV(VV, GV)
      }
      static cursor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FV = arguments.length > 2 ? arguments[2] : void 0,
          kV = arguments.length > 3 ? arguments[3] : void 0;
        return WV.create(VV, VV, (0 == GV ? 0 : GV < 0 ? 8 : 16) | (null == FV ? 7 : Math.min(6, FV)) | (null !== kV && void 0 !== kV ? kV : 16777215) << 6)
      }
      static range(VV, GV, FV, kV, iV) {
        let lV = (null !== FV && void 0 !== FV ? FV : 16777215) << 6 | (null == kV ? 7 : Math.min(6, kV));
        return iV || VV == GV || (iV = GV < VV ? 1 : -1), GV < VV ? WV.create(GV, VV, 48 | lV) : WV.create(VV, GV, (iV ? iV < 0 ? 8 : 16 : 0) | lV)
      }
      static normalized(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FV = VV[GV];
        VV.sort(((VV, GV) => VV.from - GV.from)), GV = VV.indexOf(FV);
        for (let kV = 1; kV < VV.length; kV++) {
          let FV = VV[kV],
            iV = VV[kV - 1];
          if (FV.empty ? FV.from <= iV.to : FV.from < iV.to) {
            let lV = iV.from,
              fV = Math.max(FV.to, iV.to);
            kV <= GV && GV--, VV.splice(--kV, 2, FV.anchor > FV.head ? vV.range(fV, lV) : vV.range(lV, fV))
          }
        }
        return new vV(VV, GV)
      }
    }

    function SV(VV, GV) {
      for (let FV of VV.ranges)
        if (FV.to > GV) throw new RangeError("Selection points outside of document")
    }
    let PV = 0;
    class HV {
      constructor(VV, GV, FV, kV, iV) {
        this.combine = VV, this.compareInput = GV, this.compare = FV, this.isStatic = kV, this.id = PV++, this.default = VV([]), this.extensions = "function" == typeof iV ? iV(this) : iV
      }
      get reader() {
        return this
      }
      static define() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new HV(VV.combine || (VV => VV), VV.compareInput || ((VV, GV) => VV === GV), VV.compare || (VV.combine ? (VV, GV) => VV === GV : nV), !!VV.static, VV.enables)
      }
      of(VV) {
        return new xV([], this, 0, VV)
      }
      compute(VV, GV) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new xV(VV, this, 1, GV)
      }
      computeN(VV, GV) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new xV(VV, this, 2, GV)
      }
      from(VV, GV) {
        return GV || (GV = VV => VV), this.compute([VV], (FV => GV(FV.field(VV))))
      }
    }

    function nV(VV, GV) {
      return VV == GV || VV.length == GV.length && VV.every(((VV, FV) => VV === GV[FV]))
    }
    class xV {
      constructor(VV, GV, FV, kV) {
        this.dependencies = VV, this.facet = GV, this.type = FV, this.value = kV, this.id = PV++
      }
      dynamicSlot(VV) {
        var GV;
        let FV = this.value,
          kV = this.facet.compareInput,
          iV = this.id,
          lV = VV[iV] >> 1,
          fV = 2 == this.type,
          KV = !1,
          yV = !1,
          IV = [];
        for (let dV of this.dependencies) "doc" == dV ? KV = !0 : "selection" == dV ? yV = !0 : 0 == (1 & (null !== (GV = VV[dV.id]) && void 0 !== GV ? GV : 1)) && IV.push(VV[dV.id]);
        return {
          create: VV => (VV.values[lV] = FV(VV), 1),
          update(VV, GV) {
            if (KV && GV.docChanged || yV && (GV.docChanged || GV.selection) || NV(VV, IV)) {
              let GV = FV(VV);
              if (fV ? !sV(GV, VV.values[lV], kV) : !kV(GV, VV.values[lV])) return VV.values[lV] = GV, 1
            }
            return 0
          },
          reconfigure: (VV, GV) => {
            let KV, yV = GV.config.address[iV];
            if (null != yV) {
              let iV = dG(GV, yV);
              if (this.dependencies.every((FV => FV instanceof HV ? GV.facet(FV) === VV.facet(FV) : !(FV instanceof hV) || GV.field(FV, !1) == VV.field(FV, !1))) || (fV ? sV(KV = FV(VV), iV, kV) : kV(KV = FV(VV), iV))) return VV.values[lV] = iV, 0
            } else KV = FV(VV);
            return VV.values[lV] = KV, 1
          }
        }
      }
    }

    function sV(VV, GV, FV) {
      if (VV.length != GV.length) return !1;
      for (let kV = 0; kV < VV.length; kV++)
        if (!FV(VV[kV], GV[kV])) return !1;
      return !0
    }

    function NV(VV, GV) {
      let FV = !1;
      for (let kV of GV) 1 & IG(VV, kV) && (FV = !0);
      return FV
    }

    function zV(VV, GV, FV) {
      let kV = FV.map((GV => VV[GV.id])),
        iV = FV.map((VV => VV.type)),
        lV = kV.filter((VV => !(1 & VV))),
        fV = VV[GV.id] >> 1;

      function KV(VV) {
        let FV = [];
        for (let GV = 0; GV < kV.length; GV++) {
          let lV = dG(VV, kV[GV]);
          if (2 == iV[GV])
            for (let VV of lV) FV.push(VV);
          else FV.push(lV)
        }
        return GV.combine(FV)
      }
      return {
        create(VV) {
          for (let GV of kV) IG(VV, GV);
          return VV.values[fV] = KV(VV), 1
        },
        update(VV, FV) {
          if (!NV(VV, lV)) return 0;
          let kV = KV(VV);
          return GV.compare(kV, VV.values[fV]) ? 0 : (VV.values[fV] = kV, 1)
        },
        reconfigure(VV, iV) {
          let lV = NV(VV, kV),
            yV = iV.config.facets[GV.id],
            IV = iV.facet(GV);
          if (yV && !lV && nV(FV, yV)) return VV.values[fV] = IV, 0;
          let dV = KV(VV);
          return GV.compare(dV, IV) ? (VV.values[fV] = IV, 0) : (VV.values[fV] = dV, 1)
        }
      }
    }
    const bV = HV.define({
      static: !0
    });
    class hV {
      constructor(VV, GV, FV, kV, iV) {
        this.id = VV, this.createF = GV, this.updateF = FV, this.compareF = kV, this.spec = iV, this.provides = void 0
      }
      static define(VV) {
        let GV = new hV(PV++, VV.create, VV.update, VV.compare || ((VV, GV) => VV === GV), VV);
        return VV.provide && (GV.provides = VV.provide(GV)), GV
      }
      create(VV) {
        let GV = VV.facet(bV).find((VV => VV.field == this));
        return ((null === GV || void 0 === GV ? void 0 : GV.create) || this.createF)(VV)
      }
      slot(VV) {
        let GV = VV[this.id] >> 1;
        return {
          create: VV => (VV.values[GV] = this.create(VV), 1),
          update: (VV, FV) => {
            let kV = VV.values[GV],
              iV = this.updateF(kV, FV);
            return this.compareF(kV, iV) ? 0 : (VV.values[GV] = iV, 1)
          },
          reconfigure: (VV, FV) => {
            let kV, iV = VV.facet(bV),
              lV = FV.facet(bV);
            return (kV = iV.find((VV => VV.field == this))) && kV != lV.find((VV => VV.field == this)) ? (VV.values[GV] = kV.create(VV), 1) : null != FV.config.address[this.id] ? (VV.values[GV] = FV.field(this), 0) : (VV.values[GV] = this.create(VV), 1)
          }
        }
      }
      init(VV) {
        return [this, bV.of({
          field: this,
          create: VV
        })]
      }
      get extension() {
        return this
      }
    }
    const QV = 4,
      VG = 3,
      GG = 2,
      FG = 1;

    function kG(VV) {
      return GV => new lG(GV, VV)
    }
    const iG = {
      highest: kG(0),
      high: kG(FG),
      default: kG(GG),
      low: kG(VG),
      lowest: kG(QV)
    };
    class lG {
      constructor(VV, GV) {
        this.inner = VV, this.prec = GV
      }
    }
    class fG {
      of(VV) {
        return new KG(this, VV)
      }
      reconfigure(VV) {
        return fG.reconfigure.of({
          compartment: this,
          extension: VV
        })
      }
      get(VV) {
        return VV.config.compartments.get(this)
      }
    }
    class KG {
      constructor(VV, GV) {
        this.compartment = VV, this.inner = GV
      }
    }
    class yG {
      constructor(VV, GV, FV, kV, iV, lV) {
        for (this.base = VV, this.compartments = GV, this.dynamicSlots = FV, this.address = kV, this.staticValues = iV, this.facets = lV, this.statusTemplate = []; this.statusTemplate.length < FV.length;) this.statusTemplate.push(0)
      }
      staticFacet(VV) {
        let GV = this.address[VV.id];
        return null == GV ? VV.default : this.staticValues[GV >> 1]
      }
      static resolve(VV, GV, FV) {
        let kV = [],
          iV = Object.create(null),
          lV = new Map;
        for (let XV of function(VV, GV, FV) {
            let kV = [
                [],
                [],
                [],
                [],
                []
              ],
              iV = new Map;

            function lV(VV, fV) {
              let KV = iV.get(VV);
              if (null != KV) {
                if (KV <= fV) return;
                let GV = kV[KV].indexOf(VV);
                GV > -1 && kV[KV].splice(GV, 1), VV instanceof KG && FV.delete(VV.compartment)
              }
              if (iV.set(VV, fV), Array.isArray(VV))
                for (let GV of VV) lV(GV, fV);
              else if (VV instanceof KG) {
                if (FV.has(VV.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let kV = GV.get(VV.compartment) || VV.inner;
                FV.set(VV.compartment, kV), lV(kV, fV)
              } else if (VV instanceof lG) lV(VV.inner, VV.prec);
              else if (VV instanceof hV) kV[fV].push(VV), VV.provides && lV(VV.provides, fV);
              else if (VV instanceof xV) kV[fV].push(VV), VV.facet.extensions && lV(VV.facet.extensions, GG);
              else {
                let GV = VV.extension;
                if (!GV) throw new Error(`Unrecognized extension value in extension set (${VV}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                lV(GV, fV)
              }
            }
            return lV(VV, GG), kV.reduce(((VV, GV) => VV.concat(GV)))
          }(VV, GV, lV)) XV instanceof hV ? kV.push(XV) : (iV[XV.facet.id] || (iV[XV.facet.id] = [])).push(XV);
        let fV = Object.create(null),
          KV = [],
          yV = [];
        for (let XV of kV) fV[XV.id] = yV.length << 1, yV.push((VV => XV.slot(VV)));
        let IV = null === FV || void 0 === FV ? void 0 : FV.config.facets;
        for (let XV in iV) {
          let VV = iV[XV],
            GV = VV[0].facet,
            kV = IV && IV[XV] || [];
          if (VV.every((VV => 0 == VV.type)))
            if (fV[GV.id] = KV.length << 1 | 1, nV(kV, VV)) KV.push(FV.facet(GV));
            else {
              let kV = GV.combine(VV.map((VV => VV.value)));
              KV.push(FV && GV.compare(kV, FV.facet(GV)) ? FV.facet(GV) : kV)
            }
          else {
            for (let GV of VV) 0 == GV.type ? (fV[GV.id] = KV.length << 1 | 1, KV.push(GV.value)) : (fV[GV.id] = yV.length << 1, yV.push((VV => GV.dynamicSlot(VV))));
            fV[GV.id] = yV.length << 1, yV.push((FV => zV(FV, GV, VV)))
          }
        }
        let dV = yV.map((VV => VV(fV)));
        return new yG(VV, lV, dV, fV, KV, iV)
      }
    }

    function IG(VV, GV) {
      if (1 & GV) return 2;
      let FV = GV >> 1,
        kV = VV.status[FV];
      if (4 == kV) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & kV) return kV;
      VV.status[FV] = 4;
      let iV = VV.computeSlot(VV, VV.config.dynamicSlots[FV]);
      return VV.status[FV] = 2 | iV
    }

    function dG(VV, GV) {
      return 1 & GV ? VV.config.staticValues[GV >> 1] : VV.values[GV >> 1]
    }
    const XG = HV.define(),
      MG = HV.define({
        combine: VV => VV.some((VV => VV)),
        static: !0
      }),
      LG = HV.define({
        combine: VV => VV.length ? VV[0] : void 0,
        static: !0
      }),
      jG = HV.define(),
      RG = HV.define(),
      eG = HV.define(),
      gG = HV.define({
        combine: VV => !!VV.length && VV[0]
      });
    class YG {
      constructor(VV, GV) {
        this.type = VV, this.value = GV
      }
      static define() {
        return new wG
      }
    }
    class wG {
      of(VV) {
        return new YG(this, VV)
      }
    }
    class oG {
      constructor(VV) {
        this.map = VV
      }
      of(VV) {
        return new OG(this, VV)
      }
    }
    class OG {
      constructor(VV, GV) {
        this.type = VV, this.value = GV
      }
      map(VV) {
        let GV = this.type.map(this.value, VV);
        return void 0 === GV ? void 0 : GV == this.value ? this : new OG(this.type, GV)
      }
      is(VV) {
        return this.type == VV
      }
      static define() {
        return new oG((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (VV => VV))
      }
      static mapEffects(VV, GV) {
        if (!VV.length) return VV;
        let FV = [];
        for (let kV of VV) {
          let VV = kV.map(GV);
          VV && FV.push(VV)
        }
        return FV
      }
    }
    OG.reconfigure = OG.define(), OG.appendConfig = OG.define();
    class tG {
      constructor(VV, GV, FV, kV, iV, lV) {
        this.startState = VV, this.changes = GV, this.selection = FV, this.effects = kV, this.annotations = iV, this.scrollIntoView = lV, this._doc = null, this._state = null, FV && SV(FV, GV.newLength), iV.some((VV => VV.type == tG.time)) || (this.annotations = iV.concat(tG.time.of(Date.now())))
      }
      static create(VV, GV, FV, kV, iV, lV) {
        return new tG(VV, GV, FV, kV, iV, lV)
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
      annotation(VV) {
        for (let GV of this.annotations)
          if (GV.type == VV) return GV.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(VV) {
        let GV = this.annotation(tG.userEvent);
        return !(!GV || !(GV == VV || GV.length > VV.length && GV.slice(0, VV.length) == VV && "." == GV[VV.length]))
      }
    }

    function qG(VV, GV) {
      let FV = [];
      for (let kV = 0, iV = 0;;) {
        let lV, fV;
        if (kV < VV.length && (iV == GV.length || GV[iV] >= VV[kV])) lV = VV[kV++], fV = VV[kV++];
        else {
          if (!(iV < GV.length)) return FV;
          lV = GV[iV++], fV = GV[iV++]
        }!FV.length || FV[FV.length - 1] < lV ? FV.push(lV, fV) : FV[FV.length - 1] < fV && (FV[FV.length - 1] = fV)
      }
    }

    function AG(VV, GV, FV) {
      var kV;
      let iV, lV, fV;
      return FV ? (iV = GV.changes, lV = CV.empty(GV.changes.length), fV = VV.changes.compose(GV.changes)) : (iV = GV.changes.map(VV.changes), lV = VV.changes.mapDesc(GV.changes, !0), fV = VV.changes.compose(iV)), {
        changes: fV,
        selection: GV.selection ? GV.selection.map(lV) : null === (kV = VV.selection) || void 0 === kV ? void 0 : kV.map(iV),
        effects: OG.mapEffects(VV.effects, iV).concat(OG.mapEffects(GV.effects, lV)),
        annotations: VV.annotations.length ? VV.annotations.concat(GV.annotations) : GV.annotations,
        scrollIntoView: VV.scrollIntoView || GV.scrollIntoView
      }
    }

    function TG(VV, GV, FV) {
      let kV = GV.selection,
        iV = aG(GV.annotations);
      return GV.userEvent && (iV = iV.concat(tG.userEvent.of(GV.userEvent))), {
        changes: GV.changes instanceof CV ? GV.changes : CV.of(GV.changes || [], FV, VV.facet(LG)),
        selection: kV && (kV instanceof vV ? kV : vV.single(kV.anchor, kV.head)),
        effects: aG(GV.effects),
        annotations: iV,
        scrollIntoView: !!GV.scrollIntoView
      }
    }

    function cG(VV, GV, FV) {
      let kV = TG(VV, GV.length ? GV[0] : {}, VV.doc.length);
      GV.length && !1 === GV[0].filter && (FV = !1);
      for (let lV = 1; lV < GV.length; lV++) {
        !1 === GV[lV].filter && (FV = !1);
        let iV = !!GV[lV].sequential;
        kV = AG(kV, TG(VV, GV[lV], iV ? kV.changes.newLength : VV.doc.length), iV)
      }
      let iV = tG.create(VV, kV.changes, kV.selection, kV.effects, kV.annotations, kV.scrollIntoView);
      return function(VV) {
        let GV = VV.startState,
          FV = GV.facet(eG),
          kV = VV;
        for (let iV = FV.length - 1; iV >= 0; iV--) {
          let lV = FV[iV](VV);
          lV && Object.keys(lV).length && (kV = AG(kV, TG(GV, lV, VV.changes.newLength), !0))
        }
        return kV == VV ? VV : tG.create(GV, VV.changes, VV.selection, kV.effects, kV.annotations, kV.scrollIntoView)
      }(FV ? function(VV) {
        let GV = VV.startState,
          FV = !0;
        for (let iV of GV.facet(jG)) {
          let GV = iV(VV);
          if (!1 === GV) {
            FV = !1;
            break
          }
          Array.isArray(GV) && (FV = !0 === FV ? GV : qG(FV, GV))
        }
        if (!0 !== FV) {
          let kV, iV;
          if (!1 === FV) iV = VV.changes.invertedDesc, kV = CV.empty(GV.doc.length);
          else {
            let GV = VV.changes.filter(FV);
            kV = GV.changes, iV = GV.filtered.mapDesc(GV.changes).invertedDesc
          }
          VV = tG.create(GV, kV, VV.selection && VV.selection.map(iV), OG.mapEffects(VV.effects, iV), VV.annotations, VV.scrollIntoView)
        }
        let kV = GV.facet(RG);
        for (let iV = kV.length - 1; iV >= 0; iV--) {
          let FV = kV[iV](VV);
          VV = FV instanceof tG ? FV : Array.isArray(FV) && 1 == FV.length && FV[0] instanceof tG ? FV[0] : cG(GV, aG(FV), !1)
        }
        return VV
      }(iV) : iV)
    }
    tG.time = YG.define(), tG.userEvent = YG.define(), tG.addToHistory = YG.define(), tG.remote = YG.define();
    const pG = [];

    function aG(VV) {
      return null == VV ? pG : Array.isArray(VV) ? VV : [VV]
    }
    var BG = function(VV) {
      return VV[VV.Word = 0] = "Word", VV[VV.Space = 1] = "Space", VV[VV.Other = 2] = "Other", VV
    }(BG || (BG = {}));
    const mG = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let DG;
    try {
      DG = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (FF) {}

    function CG(VV) {
      return GV => {
        if (!/\S/.test(GV)) return BG.Space;
        if (function(VV) {
            if (DG) return DG.test(VV);
            for (let GV = 0; GV < VV.length; GV++) {
              let FV = VV[GV];
              if (/\w/.test(FV) || FV > "\x80" && (FV.toUpperCase() != FV.toLowerCase() || mG.test(FV))) return !0
            }
            return !1
          }(GV)) return BG.Word;
        for (let FV = 0; FV < VV.length; FV++)
          if (GV.indexOf(VV[FV]) > -1) return BG.Word;
        return BG.Other
      }
    }
    class UG {
      constructor(VV, GV, FV, kV, iV, lV) {
        this.config = VV, this.doc = GV, this.selection = FV, this.values = kV, this.status = VV.statusTemplate.slice(), this.computeSlot = iV, lV && (lV._state = this);
        for (let fV = 0; fV < this.config.dynamicSlots.length; fV++) IG(this, fV << 1);
        this.computeSlot = null
      }
      field(VV) {
        let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FV = this.config.address[VV.id];
        if (null != FV) return IG(this, FV), dG(this, FV);
        if (GV) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
        return cG(this, GV, !0)
      }
      applyTransaction(VV) {
        let GV, FV = this.config,
          {
            base: kV,
            compartments: iV
          } = FV;
        for (let fV of VV.effects) fV.is(fG.reconfigure) ? (FV && (iV = new Map, FV.compartments.forEach(((VV, GV) => iV.set(GV, VV))), FV = null), iV.set(fV.value.compartment, fV.value.extension)) : fV.is(OG.reconfigure) ? (FV = null, kV = fV.value) : fV.is(OG.appendConfig) && (FV = null, kV = aG(kV).concat(fV.value));
        if (FV) GV = VV.startState.values.slice();
        else {
          FV = yG.resolve(kV, iV, this), GV = new UG(FV, this.doc, this.selection, FV.dynamicSlots.map((() => null)), ((VV, GV) => GV.reconfigure(VV, this)), null).values
        }
        let lV = VV.startState.facet(MG) ? VV.newSelection : VV.newSelection.asSingle();
        new UG(FV, VV.newDoc, lV, GV, ((GV, FV) => FV.update(GV, VV)), VV)
      }
      replaceSelection(VV) {
        return "string" == typeof VV && (VV = this.toText(VV)), this.changeByRange((GV => ({
          changes: {
            from: GV.from,
            to: GV.to,
            insert: VV
          },
          range: vV.cursor(GV.from + VV.length)
        })))
      }
      changeByRange(VV) {
        let GV = this.selection,
          FV = VV(GV.ranges[0]),
          kV = this.changes(FV.changes),
          iV = [FV.range],
          lV = aG(FV.effects);
        for (let fV = 1; fV < GV.ranges.length; fV++) {
          let FV = VV(GV.ranges[fV]),
            KV = this.changes(FV.changes),
            yV = KV.map(kV);
          for (let VV = 0; VV < fV; VV++) iV[VV] = iV[VV].map(yV);
          let IV = kV.mapDesc(KV, !0);
          iV.push(FV.range.map(IV)), kV = kV.compose(yV), lV = OG.mapEffects(lV, yV).concat(OG.mapEffects(aG(FV.effects), IV))
        }
        return {
          changes: kV,
          selection: vV.create(iV, GV.mainIndex),
          effects: lV
        }
      }
      changes() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return VV instanceof CV ? VV : CV.of(VV, this.doc.length, this.facet(UG.lineSeparator))
      }
      toText(VV) {
        return RV.of(VV.split(this.facet(UG.lineSeparator) || BV))
      }
      sliceDoc() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(VV, GV, this.lineBreak)
      }
      facet(VV) {
        let GV = this.config.address[VV.id];
        return null == GV ? VV.default : (IG(this, GV), dG(this, GV))
      }
      toJSON(VV) {
        let GV = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (VV)
          for (let FV in VV) {
            let kV = VV[FV];
            kV instanceof hV && null != this.config.address[kV.id] && (GV[FV] = kV.spec.toJSON(this.field(VV[FV]), this))
          }
        return GV
      }
      static fromJSON(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FV = arguments.length > 2 ? arguments[2] : void 0;
        if (!VV || "string" != typeof VV.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let kV = [];
        if (FV)
          for (let iV in FV)
            if (Object.prototype.hasOwnProperty.call(VV, iV)) {
              let GV = FV[iV],
                lV = VV[iV];
              kV.push(GV.init((VV => GV.spec.fromJSON(lV, VV))))
            } return UG.create({
          doc: VV.doc,
          selection: vV.fromJSON(VV.selection),
          extensions: GV.extensions ? kV.concat([GV.extensions]) : kV
        })
      }
      static create() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          GV = yG.resolve(VV.extensions || [], new Map),
          FV = VV.doc instanceof RV ? VV.doc : RV.of((VV.doc || "").split(GV.staticFacet(UG.lineSeparator) || BV)),
          kV = VV.selection ? VV.selection instanceof vV ? VV.selection : vV.single(VV.selection.anchor, VV.selection.head) : vV.single(0);
        return SV(kV, FV.length), GV.staticFacet(MG) || (kV = kV.asSingle()), new UG(GV, FV, kV, GV.dynamicSlots.map((() => null)), ((VV, GV) => GV.create(VV)), null)
      }
      get tabSize() {
        return this.facet(UG.tabSize)
      }
      get lineBreak() {
        return this.facet(UG.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(gG)
      }
      phrase(VV) {
        for (var GV = arguments.length, FV = new Array(GV > 1 ? GV - 1 : 0), kV = 1; kV < GV; kV++) FV[kV - 1] = arguments[kV];
        for (let iV of this.facet(UG.phrases))
          if (Object.prototype.hasOwnProperty.call(iV, VV)) {
            VV = iV[VV];
            break
          } return FV.length && (VV = VV.replace(/\$(\$|\d*)/g, ((VV, GV) => {
          if ("$" == GV) return "$";
          let kV = +(GV || 1);
          return !kV || kV > FV.length ? VV : FV[kV - 1]
        }))), VV
      }
      languageDataAt(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          kV = [];
        for (let iV of this.facet(XG))
          for (let lV of iV(this, GV, FV)) Object.prototype.hasOwnProperty.call(lV, VV) && kV.push(lV[VV]);
        return kV
      }
      charCategorizer(VV) {
        let GV = this.languageDataAt("wordChars", VV);
        return CG(GV.length ? GV[0] : "")
      }
      wordAt(VV) {
        let {
          text: GV,
          from: FV,
          length: kV
        } = this.doc.lineAt(VV), iV = this.charCategorizer(VV), lV = VV - FV, fV = VV - FV;
        for (; lV > 0;) {
          let VV = TV(GV, lV, !1);
          if (iV(GV.slice(VV, lV)) != BG.Word) break;
          lV = VV
        }
        for (; fV < kV;) {
          let VV = TV(GV, fV);
          if (iV(GV.slice(fV, VV)) != BG.Word) break;
          fV = VV
        }
        return lV == fV ? null : vV.range(lV + FV, fV + FV)
      }
    }

    function JG(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        kV = {};
      for (let iV of VV)
        for (let VV of Object.keys(iV)) {
          let GV = iV[VV],
            lV = kV[VV];
          if (void 0 === lV) kV[VV] = GV;
          else if (lV === GV || void 0 === GV);
          else {
            if (!Object.hasOwnProperty.call(FV, VV)) throw new Error("Config merge conflict for field " + VV);
            kV[VV] = FV[VV](lV, GV)
          }
        }
      for (let iV in GV) void 0 === kV[iV] && (kV[iV] = GV[iV]);
      return kV
    }
    UG.allowMultipleSelections = MG, UG.tabSize = HV.define({
      combine: VV => VV.length ? VV[0] : 4
    }), UG.lineSeparator = LG, UG.readOnly = gG, UG.phrases = HV.define({
      compare(VV, GV) {
        let FV = Object.keys(VV),
          kV = Object.keys(GV);
        return FV.length == kV.length && FV.every((FV => VV[FV] == GV[FV]))
      }
    }), UG.languageData = XG, UG.changeFilter = jG, UG.transactionFilter = RG, UG.transactionExtender = eG, fG.reconfigure = OG.define();
    class EG {
      eq(VV) {
        return this == VV
      }
      range(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
        return rG.create(VV, GV, this)
      }
    }

    function uG(VV, GV) {
      return VV == GV || VV.constructor == GV.constructor && VV.eq(GV)
    }
    EG.prototype.startSide = EG.prototype.endSide = 0, EG.prototype.point = !1, EG.prototype.mapMode = mV.TrackDel;
    class rG {
      constructor(VV, GV, FV) {
        this.from = VV, this.to = GV, this.value = FV
      }
      static create(VV, GV, FV) {
        return new rG(VV, GV, FV)
      }
    }

    function ZG(VV, GV) {
      return VV.from - GV.from || VV.value.startSide - GV.value.startSide
    }
    class WG {
      constructor(VV, GV, FV, kV) {
        this.from = VV, this.to = GV, this.value = FV, this.maxPoint = kV
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          iV = FV ? this.to : this.from;
        for (let lV = kV, fV = iV.length;;) {
          if (lV == fV) return lV;
          let kV = lV + fV >> 1,
            KV = iV[kV] - VV || (FV ? this.value[kV].endSide : this.value[kV].startSide) - GV;
          if (kV == lV) return KV >= 0 ? lV : fV;
          KV >= 0 ? fV = kV : lV = kV + 1
        }
      }
      between(VV, GV, FV, kV) {
        for (let iV = this.findIndex(GV, -1e9, !0), lV = this.findIndex(FV, 1e9, !1, iV); iV < lV; iV++)
          if (!1 === kV(this.from[iV] + VV, this.to[iV] + VV, this.value[iV])) return !1
      }
      map(VV, GV) {
        let FV = [],
          kV = [],
          iV = [],
          lV = -1,
          fV = -1;
        for (let KV = 0; KV < this.value.length; KV++) {
          let yV, IV, dV = this.value[KV],
            XV = this.from[KV] + VV,
            MV = this.to[KV] + VV;
          if (XV == MV) {
            let VV = GV.mapPos(XV, dV.startSide, dV.mapMode);
            if (null == VV) continue;
            if (yV = IV = VV, dV.startSide != dV.endSide && (IV = GV.mapPos(XV, dV.endSide), IV < yV)) continue
          } else if (yV = GV.mapPos(XV, dV.startSide), IV = GV.mapPos(MV, dV.endSide), yV > IV || yV == IV && dV.startSide > 0 && dV.endSide <= 0) continue;
          (IV - yV || dV.endSide - dV.startSide) < 0 || (lV < 0 && (lV = yV), dV.point && (fV = Math.max(fV, IV - yV)), FV.push(dV), kV.push(yV - lV), iV.push(IV - lV))
        }
        return {
          mapped: FV.length ? new WG(kV, iV, FV, fV) : null,
          pos: lV
        }
      }
    }
    class vG {
      constructor(VV, GV, FV, kV) {
        this.chunkPos = VV, this.chunk = GV, this.nextLayer = FV, this.maxPoint = kV
      }
      static create(VV, GV, FV, kV) {
        return new vG(VV, GV, FV, kV)
      }
      get length() {
        let VV = this.chunk.length - 1;
        return VV < 0 ? 0 : Math.max(this.chunkEnd(VV), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let VV = this.nextLayer.size;
        for (let GV of this.chunk) VV += GV.value.length;
        return VV
      }
      chunkEnd(VV) {
        return this.chunkPos[VV] + this.chunk[VV].length
      }
      update(VV) {
        let {
          add: GV = [],
          sort: FV = !1,
          filterFrom: kV = 0,
          filterTo: iV = this.length
        } = VV, lV = VV.filter;
        if (0 == GV.length && !lV) return this;
        if (FV && (GV = GV.slice().sort(ZG)), this.isEmpty) return GV.length ? vG.of(GV) : this;
        let fV = new HG(this, null, -1).goto(0),
          KV = 0,
          yV = [],
          IV = new SG;
        for (; fV.value || KV < GV.length;)
          if (KV < GV.length && (fV.from - GV[KV].from || fV.startSide - GV[KV].value.startSide) >= 0) {
            let VV = GV[KV++];
            IV.addInner(VV.from, VV.to, VV.value) || yV.push(VV)
          } else 1 == fV.rangeIndex && fV.chunkIndex < this.chunk.length && (KV == GV.length || this.chunkEnd(fV.chunkIndex) < GV[KV].from) && (!lV || kV > this.chunkEnd(fV.chunkIndex) || iV < this.chunkPos[fV.chunkIndex]) && IV.addChunk(this.chunkPos[fV.chunkIndex], this.chunk[fV.chunkIndex]) ? fV.nextChunk() : ((!lV || kV > fV.to || iV < fV.from || lV(fV.from, fV.to, fV.value)) && (IV.addInner(fV.from, fV.to, fV.value) || yV.push(rG.create(fV.from, fV.to, fV.value))), fV.next());
        return IV.finishInner(this.nextLayer.isEmpty && !yV.length ? vG.empty : this.nextLayer.update({
          add: yV,
          filter: lV,
          filterFrom: kV,
          filterTo: iV
        }))
      }
      map(VV) {
        if (VV.empty || this.isEmpty) return this;
        let GV = [],
          FV = [],
          kV = -1;
        for (let lV = 0; lV < this.chunk.length; lV++) {
          let iV = this.chunkPos[lV],
            fV = this.chunk[lV],
            KV = VV.touchesRange(iV, iV + fV.length);
          if (!1 === KV) kV = Math.max(kV, fV.maxPoint), GV.push(fV), FV.push(VV.mapPos(iV));
          else if (!0 === KV) {
            let {
              mapped: lV,
              pos: KV
            } = fV.map(iV, VV);
            lV && (kV = Math.max(kV, lV.maxPoint), GV.push(lV), FV.push(KV))
          }
        }
        let iV = this.nextLayer.map(VV);
        return 0 == GV.length ? iV : new vG(FV, GV, iV || vG.empty, kV)
      }
      between(VV, GV, FV) {
        if (!this.isEmpty) {
          for (let kV = 0; kV < this.chunk.length; kV++) {
            let iV = this.chunkPos[kV],
              lV = this.chunk[kV];
            if (GV >= iV && VV <= iV + lV.length && !1 === lV.between(iV, VV - iV, GV - iV, FV)) return
          }
          this.nextLayer.between(VV, GV, FV)
        }
      }
      iter() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return nG.from([this]).goto(VV)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return nG.from(VV).goto(GV)
      }
      static compare(VV, GV, FV, kV) {
        let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          lV = VV.filter((VV => VV.maxPoint > 0 || !VV.isEmpty && VV.maxPoint >= iV)),
          fV = GV.filter((VV => VV.maxPoint > 0 || !VV.isEmpty && VV.maxPoint >= iV)),
          KV = PG(lV, fV, FV),
          yV = new sG(lV, KV, iV),
          IV = new sG(fV, KV, iV);
        FV.iterGaps(((VV, GV, FV) => NG(yV, VV, IV, GV, FV, kV))), FV.empty && 0 == FV.length && NG(yV, 0, IV, 0, 0, kV)
      }
      static eq(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kV = arguments.length > 3 ? arguments[3] : void 0;
        null == kV && (kV = 999999999);
        let iV = VV.filter((VV => !VV.isEmpty && GV.indexOf(VV) < 0)),
          lV = GV.filter((GV => !GV.isEmpty && VV.indexOf(GV) < 0));
        if (iV.length != lV.length) return !1;
        if (!iV.length) return !0;
        let fV = PG(iV, lV),
          KV = new sG(iV, fV, 0).goto(FV),
          yV = new sG(lV, fV, 0).goto(FV);
        for (;;) {
          if (KV.to != yV.to || !zG(KV.active, yV.active) || KV.point && (!yV.point || !uG(KV.point, yV.point))) return !1;
          if (KV.to > kV) return !0;
          KV.next(), yV.next()
        }
      }
      static spans(VV, GV, FV, kV) {
        let iV = new sG(VV, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(GV),
          lV = GV,
          fV = iV.openStart;
        for (;;) {
          let VV = Math.min(iV.to, FV);
          if (iV.point) {
            let FV = iV.activeForPoint(iV.to),
              KV = iV.pointFrom < GV ? FV.length + 1 : iV.point.startSide < 0 ? FV.length : Math.min(FV.length, fV);
            kV.point(lV, VV, iV.point, FV, KV, iV.pointRank), fV = Math.min(iV.openEnd(VV), FV.length)
          } else VV > lV && (kV.span(lV, VV, iV.active, fV), fV = iV.openEnd(VV));
          if (iV.to > FV) return fV + (iV.point && iV.to > FV ? 1 : 0);
          lV = iV.to, iV.next()
        }
      }
      static of (VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FV = new SG;
        for (let kV of VV instanceof rG ? [VV] : GV ? function(VV) {
            if (VV.length > 1)
              for (let GV = VV[0], FV = 1; FV < VV.length; FV++) {
                let kV = VV[FV];
                if (ZG(GV, kV) > 0) return VV.slice().sort(ZG);
                GV = kV
              }
            return VV
          }(VV) : VV) FV.add(kV.from, kV.to, kV.value);
        return FV.finish()
      }
      static join(VV) {
        if (!VV.length) return vG.empty;
        let GV = VV[VV.length - 1];
        for (let FV = VV.length - 2; FV >= 0; FV--)
          for (let kV = VV[FV]; kV != vG.empty; kV = kV.nextLayer) GV = new vG(kV.chunkPos, kV.chunk, GV, Math.max(kV.maxPoint, GV.maxPoint));
        return GV
      }
    }
    vG.empty = new vG([], [], null, -1), vG.empty.nextLayer = vG.empty;
    class SG {
      finishChunk(VV) {
        this.chunks.push(new WG(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, VV && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(VV, GV, FV) {
        this.addInner(VV, GV, FV) || (this.nextLayer || (this.nextLayer = new SG)).add(VV, GV, FV)
      }
      addInner(VV, GV, FV) {
        let kV = VV - this.lastTo || FV.startSide - this.last.endSide;
        if (kV <= 0 && (VV - this.lastFrom || FV.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(kV < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = VV), this.from.push(VV - this.chunkStart), this.to.push(GV - this.chunkStart), this.last = FV, this.lastFrom = VV, this.lastTo = GV, this.value.push(FV), FV.point && (this.maxPoint = Math.max(this.maxPoint, GV - VV)), !0)
      }
      addChunk(VV, GV) {
        if ((VV - this.lastTo || GV.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, GV.maxPoint), this.chunks.push(GV), this.chunkPos.push(VV);
        let FV = GV.value.length - 1;
        return this.last = GV.value[FV], this.lastFrom = GV.from[FV] + VV, this.lastTo = GV.to[FV] + VV, !0
      }
      finish() {
        return this.finishInner(vG.empty)
      }
      finishInner(VV) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return VV;
        let GV = vG.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(VV) : VV, this.setMaxPoint);
        return this.from = null, GV
      }
    }

    function PG(VV, GV, FV) {
      let kV = new Map;
      for (let lV of VV)
        for (let VV = 0; VV < lV.chunk.length; VV++) lV.chunk[VV].maxPoint <= 0 && kV.set(lV.chunk[VV], lV.chunkPos[VV]);
      let iV = new Set;
      for (let lV of GV)
        for (let VV = 0; VV < lV.chunk.length; VV++) {
          let GV = kV.get(lV.chunk[VV]);
          null == GV || (FV ? FV.mapPos(GV) : GV) != lV.chunkPos[VV] || (null === FV || void 0 === FV ? void 0 : FV.touchesRange(GV, GV + lV.chunk[VV].length)) || iV.add(lV.chunk[VV])
        }
      return iV
    }
    class HG {
      constructor(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = VV, this.skip = GV, this.minPoint = FV, this.rank = kV
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(VV, GV, !1), this
      }
      gotoInner(VV, GV, FV) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let GV = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(GV) || this.layer.chunkEnd(this.chunkIndex) < VV || GV.maxPoint < this.minPoint)) break;
          this.chunkIndex++, FV = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let kV = this.layer.chunk[this.chunkIndex].findIndex(VV - this.layer.chunkPos[this.chunkIndex], GV, !0);
          (!FV || this.rangeIndex < kV) && this.setRangeIndex(kV)
        }
        this.next()
      }
      forward(VV, GV) {
        (this.to - VV || this.endSide - GV) < 0 && this.gotoInner(VV, GV, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let VV = this.layer.chunkPos[this.chunkIndex],
              GV = this.layer.chunk[this.chunkIndex],
              FV = VV + GV.from[this.rangeIndex];
            if (this.from = FV, this.to = VV + GV.to[this.rangeIndex], this.value = GV.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
          }
        }
      }
      setRangeIndex(VV) {
        if (VV == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = VV
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(VV) {
        return this.from - VV.from || this.startSide - VV.startSide || this.rank - VV.rank || this.to - VV.to || this.endSide - VV.endSide
      }
    }
    class nG {
      constructor(VV) {
        this.heap = VV
      }
      static from(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          kV = [];
        for (let iV = 0; iV < VV.length; iV++)
          for (let lV = VV[iV]; !lV.isEmpty; lV = lV.nextLayer) lV.maxPoint >= FV && kV.push(new HG(lV, GV, FV, iV));
        return 1 == kV.length ? kV[0] : new nG(kV)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let FV of this.heap) FV.goto(VV, GV);
        for (let FV = this.heap.length >> 1; FV >= 0; FV--) xG(this.heap, FV);
        return this.next(), this
      }
      forward(VV, GV) {
        for (let FV of this.heap) FV.forward(VV, GV);
        for (let FV = this.heap.length >> 1; FV >= 0; FV--) xG(this.heap, FV);
        (this.to - VV || this.value.endSide - GV) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let VV = this.heap[0];
          this.from = VV.from, this.to = VV.to, this.value = VV.value, this.rank = VV.rank, VV.value && VV.next(), xG(this.heap, 0)
        }
      }
    }

    function xG(VV, GV) {
      for (let FV = VV[GV];;) {
        let kV = 1 + (GV << 1);
        if (kV >= VV.length) break;
        let iV = VV[kV];
        if (kV + 1 < VV.length && iV.compare(VV[kV + 1]) >= 0 && (iV = VV[kV + 1], kV++), FV.compare(iV) < 0) break;
        VV[kV] = FV, VV[GV] = iV, GV = kV
      }
    }
    class sG {
      constructor(VV, GV, FV) {
        this.minPoint = FV, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = nG.from(VV, GV, FV)
      }
      goto(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(VV, GV), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = VV, this.endSide = GV, this.openStart = -1, this.next(), this
      }
      forward(VV, GV) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - VV || this.active[this.minActive].endSide - GV) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(VV, GV)
      }
      removeActive(VV) {
        bG(this.active, VV), bG(this.activeTo, VV), bG(this.activeRank, VV), this.minActive = QG(this.active, this.activeTo)
      }
      addActive(VV) {
        let GV = 0,
          {
            value: FV,
            to: kV,
            rank: iV
          } = this.cursor;
        for (; GV < this.activeRank.length && (iV - this.activeRank[GV] || kV - this.activeTo[GV]) > 0;) GV++;
        hG(this.active, GV, FV), hG(this.activeTo, GV, kV), hG(this.activeRank, GV, iV), VV && hG(VV, GV, this.cursor.from), this.minActive = QG(this.active, this.activeTo)
      }
      next() {
        let VV = this.to,
          GV = this.point;
        this.point = null;
        let FV = this.openStart < 0 ? [] : null;
        for (;;) {
          let kV = this.minActive;
          if (kV > -1 && (this.activeTo[kV] - this.cursor.from || this.active[kV].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[kV] > VV) {
              this.to = this.activeTo[kV], this.endSide = this.active[kV].endSide;
              break
            }
            this.removeActive(kV), FV && bG(FV, kV)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > VV) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let VV = this.cursor.value;
              if (VV.point) {
                if (!(GV && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = VV, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = VV.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(FV), this.cursor.next()
            }
          }
        }
        if (FV) {
          this.openStart = 0;
          for (let GV = FV.length - 1; GV >= 0 && FV[GV] < VV; GV--) this.openStart++
        }
      }
      activeForPoint(VV) {
        if (!this.active.length) return this.active;
        let GV = [];
        for (let FV = this.active.length - 1; FV >= 0 && !(this.activeRank[FV] < this.pointRank); FV--)(this.activeTo[FV] > VV || this.activeTo[FV] == VV && this.active[FV].endSide >= this.point.endSide) && GV.push(this.active[FV]);
        return GV.reverse()
      }
      openEnd(VV) {
        let GV = 0;
        for (let FV = this.activeTo.length - 1; FV >= 0 && this.activeTo[FV] > VV; FV--) GV++;
        return GV
      }
    }

    function NG(VV, GV, FV, kV, iV, lV) {
      VV.goto(GV), FV.goto(kV);
      let fV = kV + iV,
        KV = kV,
        yV = kV - GV,
        IV = !!lV.boundChange;
      for (let dV = !1;;) {
        let GV = VV.to + yV - FV.to,
          kV = GV || VV.endSide - FV.endSide,
          iV = kV < 0 ? VV.to + yV : FV.to,
          XV = Math.min(iV, fV);
        if (VV.point || FV.point ? (VV.point && FV.point && uG(VV.point, FV.point) && zG(VV.activeForPoint(VV.to), FV.activeForPoint(FV.to)) || lV.comparePoint(KV, XV, VV.point, FV.point), dV = !1) : (dV && lV.boundChange(KV), XV > KV && !zG(VV.active, FV.active) && lV.compareRange(KV, XV, VV.active, FV.active), IV && XV < fV && (GV || VV.openEnd(iV) != FV.openEnd(iV)) && (dV = !0)), iV > fV) break;
        KV = iV, kV <= 0 && VV.next(), kV >= 0 && FV.next()
      }
    }

    function zG(VV, GV) {
      if (VV.length != GV.length) return !1;
      for (let FV = 0; FV < VV.length; FV++)
        if (VV[FV] != GV[FV] && !uG(VV[FV], GV[FV])) return !1;
      return !0
    }

    function bG(VV, GV) {
      for (let FV = GV, kV = VV.length - 1; FV < kV; FV++) VV[FV] = VV[FV + 1];
      VV.pop()
    }

    function hG(VV, GV, FV) {
      for (let kV = VV.length - 1; kV >= GV; kV--) VV[kV + 1] = VV[kV];
      VV[GV] = FV
    }

    function QG(VV, GV) {
      let FV = -1,
        kV = 1e9;
      for (let iV = 0; iV < GV.length; iV++)(GV[iV] - kV || VV[iV].endSide - VV[FV].endSide) < 0 && (FV = iV, kV = GV[iV]);
      return FV
    }

    function VF(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VV.length,
        kV = 0;
      for (let iV = 0; iV < FV && iV < VV.length;) 9 == VV.charCodeAt(iV) ? (kV += GV - kV % GV, iV++) : (kV++, iV = TV(VV, iV));
      return kV
    }

    function GF(VV, GV, FV, kV) {
      for (let iV = 0, lV = 0;;) {
        if (lV >= GV) return iV;
        if (iV == VV.length) break;
        lV += 9 == VV.charCodeAt(iV) ? FV - lV % FV : 1, iV = TV(VV, iV)
      }
      return !0 === kV ? -1 : VV.length
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);