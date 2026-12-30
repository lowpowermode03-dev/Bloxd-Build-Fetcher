export const id = 364;
export const ids = [364];
export const modules = {
  55280: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => uw,
      e: () => JK,
      ChangeSet: () => MK,
      h: () => Dw,
      i: () => xK,
      m: () => dw,
      p: () => SK,
      t: () => DK,
      w: () => aw,
      B: () => yw,
      x: () => zw,
      C: () => ew,
      E: () => gw,
      H: () => nK,
      J: () => tK,
      K: () => Iw,
      L: () => hK,
      P: () => bK,
      R: () => fw,
      U: () => wi,
      X: () => HK,
      $: () => ii,
      cb: () => NK
    });
    let pK = [],
      aK = [];

    function AK(KK) {
      if (KK < 768) return !1;
      for (let wK = 0, iK = pK.length;;) {
        let AK = wK + iK >> 1;
        if (KK < pK[AK]) iK = AK;
        else {
          if (!(KK >= aK[AK])) return !0;
          wK = AK + 1
        }
        if (wK == iK) return !1
      }
    }

    function XK(KK) {
      return KK >= 127462 && KK <= 127487
    }(() => {
      let KK = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((KK => KK ? parseInt(KK, 36) : 1));
      for (let wK = 0, iK = 0; wK < KK.length; wK++)(wK % 2 ? aK : pK).push(iK += KK[wK])
    })();
    const VK = 8205;

    function rK(KK, wK) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? QK : WK)(KK, wK, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function QK(KK, wK, iK) {
      if (wK == KK.length) return wK;
      wK && vK(KK.charCodeAt(wK)) && sK(KK.charCodeAt(wK - 1)) && wK--;
      let pK = UK(KK, wK);
      for (wK += jK(pK); wK < KK.length;) {
        let aK = UK(KK, wK);
        if (pK == VK || aK == VK || iK && AK(aK)) wK += jK(aK), pK = aK;
        else {
          if (!XK(aK)) break;
          {
            let iK = 0,
              pK = wK - 2;
            for (; pK >= 0 && XK(UK(KK, pK));) iK++, pK -= 2;
            if (iK % 2 == 0) break;
            wK += 2
          }
        }
      }
      return wK
    }

    function WK(KK, wK, iK) {
      for (; wK > 0;) {
        let pK = QK(KK, wK - 2, iK);
        if (pK < wK) return pK;
        wK--
      }
      return 0
    }

    function UK(KK, wK) {
      let iK = KK.charCodeAt(wK);
      if (!sK(iK) || wK + 1 == KK.length) return iK;
      let pK = KK.charCodeAt(wK + 1);
      return vK(pK) ? pK - 56320 + (iK - 55296 << 10) + 65536 : iK
    }

    function vK(KK) {
      return KK >= 56320 && KK < 57344
    }

    function sK(KK) {
      return KK >= 55296 && KK < 56320
    }

    function jK(KK) {
      return KK < 65536 ? 1 : 2
    }
    class tK {
      lineAt(KK) {
        if (KK < 0 || KK > this.length) throw new RangeError(`Invalid position ${KK} in document of length ${this.length}`);
        return this.lineInner(KK, !1, 1, 0)
      }
      line(KK) {
        if (KK < 1 || KK > this.lines) throw new RangeError(`Invalid line number ${KK} in ${this.lines}-line document`);
        return this.lineInner(KK, !0, 1, 0)
      }
      replace(KK, wK, iK) {
        [KK, wK] = LK(this, KK, wK);
        let pK = [];
        return this.decompose(0, KK, pK, 2), iK.length && iK.decompose(0, iK.length, pK, 3), this.decompose(wK, this.length, pK, 1), cK.from(pK, this.length - (wK - KK) + iK.length)
      }
      append(KK) {
        return this.replace(this.length, this.length, KK)
      }
      slice(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [KK, wK] = LK(this, KK, wK);
        let iK = [];
        return this.decompose(KK, wK, iK, 0), cK.from(iK, wK - KK)
      }
      eq(KK) {
        if (KK == this) return !0;
        if (KK.length != this.length || KK.lines != this.lines) return !1;
        let wK = this.scanIdentical(KK, 1),
          iK = this.length - this.scanIdentical(KK, -1),
          pK = new YK(this),
          aK = new YK(KK);
        for (let AK = wK, XK = wK;;) {
          if (pK.next(AK), aK.next(AK), AK = 0, pK.lineBreak != aK.lineBreak || pK.done != aK.done || pK.value != aK.value) return !1;
          if (XK += pK.value.length, pK.done || XK >= iK) return !0
        }
      }
      iter() {
        return new YK(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new qK(this, KK, wK)
      }
      iterLines(KK, wK) {
        let iK;
        if (null == KK) iK = this.iter();
        else {
          null == wK && (wK = this.lines + 1);
          let pK = this.line(KK).from;
          iK = this.iterRange(pK, Math.max(pK, wK == this.lines + 1 ? this.length : wK <= 1 ? 0 : this.line(wK - 1).to))
        }
        return new gK(iK)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let KK = [];
        return this.flatten(KK), KK
      }
      constructor() {}
      static of (KK) {
        if (0 == KK.length) throw new RangeError("A document must have at least one line");
        return 1 != KK.length || KK[0] ? KK.length <= 32 ? new RK(KK) : cK.from(RK.split(KK, [])) : tK.empty
      }
    }
    class RK extends tK {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(KK) {
          let wK = -1;
          for (let iK of KK) wK += iK.length + 1;
          return wK
        }(KK);
        super(), this.text = KK, this.length = wK
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(KK, wK, iK, pK) {
        for (let aK = 0;; aK++) {
          let AK = this.text[aK],
            XK = pK + AK.length;
          if ((wK ? iK : XK) >= KK) return new IK(pK, XK, iK, AK);
          pK = XK + 1, iK++
        }
      }
      decompose(KK, wK, iK, pK) {
        let aK = KK <= 0 && wK >= this.length ? this : new RK(uK(this.text, KK, wK), Math.min(wK, this.length) - Math.max(0, KK));
        if (1 & pK) {
          let KK = iK.pop(),
            wK = PK(aK.text, KK.text.slice(), 0, aK.length);
          if (wK.length <= 32) iK.push(new RK(wK, KK.length + aK.length));
          else {
            let KK = wK.length >> 1;
            iK.push(new RK(wK.slice(0, KK)), new RK(wK.slice(KK)))
          }
        } else iK.push(aK)
      }
      replace(KK, wK, iK) {
        if (!(iK instanceof RK)) return super.replace(KK, wK, iK);
        [KK, wK] = LK(this, KK, wK);
        let pK = PK(this.text, PK(iK.text, uK(this.text, 0, KK)), wK),
          aK = this.length + iK.length - (wK - KK);
        return pK.length <= 32 ? new RK(pK, aK) : cK.from(RK.split(pK, []), aK)
      }
      sliceString(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [KK, wK] = LK(this, KK, wK);
        let pK = "";
        for (let aK = 0, AK = 0; aK <= wK && AK < this.text.length; AK++) {
          let XK = this.text[AK],
            VK = aK + XK.length;
          aK > KK && AK && (pK += iK), KK < VK && wK > aK && (pK += XK.slice(Math.max(0, KK - aK), wK - aK)), aK = VK + 1
        }
        return pK
      }
      flatten(KK) {
        for (let wK of this.text) KK.push(wK)
      }
      scanIdentical() {
        return 0
      }
      static split(KK, wK) {
        let iK = [],
          pK = -1;
        for (let aK of KK) iK.push(aK), pK += aK.length + 1, 32 == iK.length && (wK.push(new RK(iK, pK)), iK = [], pK = -1);
        return pK > -1 && wK.push(new RK(iK, pK)), wK
      }
    }
    class cK extends tK {
      constructor(KK, wK) {
        super(), this.children = KK, this.length = wK, this.lines = 0;
        for (let iK of KK) this.lines += iK.lines
      }
      lineInner(KK, wK, iK, pK) {
        for (let aK = 0;; aK++) {
          let AK = this.children[aK],
            XK = pK + AK.length,
            VK = iK + AK.lines - 1;
          if ((wK ? VK : XK) >= KK) return AK.lineInner(KK, wK, iK, pK);
          pK = XK + 1, iK = VK + 1
        }
      }
      decompose(KK, wK, iK, pK) {
        for (let aK = 0, AK = 0; AK <= wK && aK < this.children.length; aK++) {
          let XK = this.children[aK],
            VK = AK + XK.length;
          if (KK <= VK && wK >= AK) {
            let aK = pK & ((AK <= KK ? 1 : 0) | (VK >= wK ? 2 : 0));
            AK >= KK && VK <= wK && !aK ? iK.push(XK) : XK.decompose(KK - AK, wK - AK, iK, aK)
          }
          AK = VK + 1
        }
      }
      replace(KK, wK, iK) {
        if ([KK, wK] = LK(this, KK, wK), iK.lines < this.lines)
          for (let pK = 0, aK = 0; pK < this.children.length; pK++) {
            let AK = this.children[pK],
              XK = aK + AK.length;
            if (KK >= aK && wK <= XK) {
              let VK = AK.replace(KK - aK, wK - aK, iK),
                rK = this.lines - AK.lines + VK.lines;
              if (VK.lines < rK >> 4 && VK.lines > rK >> 6) {
                let aK = this.children.slice();
                return aK[pK] = VK, new cK(aK, this.length - (wK - KK) + iK.length)
              }
              return super.replace(aK, XK, VK)
            }
            aK = XK + 1
          }
        return super.replace(KK, wK, iK)
      }
      sliceString(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [KK, wK] = LK(this, KK, wK);
        let pK = "";
        for (let aK = 0, AK = 0; aK < this.children.length && AK <= wK; aK++) {
          let XK = this.children[aK],
            VK = AK + XK.length;
          AK > KK && aK && (pK += iK), KK < VK && wK > AK && (pK += XK.sliceString(KK - AK, wK - AK, iK)), AK = VK + 1
        }
        return pK
      }
      flatten(KK) {
        for (let wK of this.children) wK.flatten(KK)
      }
      scanIdentical(KK, wK) {
        if (!(KK instanceof cK)) return 0;
        let iK = 0,
          [pK, aK, AK, XK] = wK > 0 ? [0, 0, this.children.length, KK.children.length] : [this.children.length - 1, KK.children.length - 1, -1, -1];
        for (;; pK += wK, aK += wK) {
          if (pK == AK || aK == XK) return iK;
          let VK = this.children[pK],
            rK = KK.children[aK];
          if (VK != rK) return iK + VK.scanIdentical(rK, wK);
          iK += VK.length + 1
        }
      }
      static from(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK.reduce(((KK, wK) => KK + wK.length + 1), -1),
          iK = 0;
        for (let vK of KK) iK += vK.lines;
        if (iK < 32) {
          let iK = [];
          for (let wK of KK) wK.flatten(iK);
          return new RK(iK, wK)
        }
        let pK = Math.max(32, iK >> 5),
          aK = pK << 1,
          AK = pK >> 1,
          XK = [],
          VK = 0,
          rK = -1,
          QK = [];

        function WK(KK) {
          let wK;
          if (KK.lines > aK && KK instanceof cK)
            for (let iK of KK.children) WK(iK);
          else KK.lines > AK && (VK > AK || !VK) ? (UK(), XK.push(KK)) : KK instanceof RK && VK && (wK = QK[QK.length - 1]) instanceof RK && KK.lines + wK.lines <= 32 ? (VK += KK.lines, rK += KK.length + 1, QK[QK.length - 1] = new RK(wK.text.concat(KK.text), wK.length + 1 + KK.length)) : (VK + KK.lines > pK && UK(), VK += KK.lines, rK += KK.length + 1, QK.push(KK))
        }

        function UK() {
          0 != VK && (XK.push(1 == QK.length ? QK[0] : cK.from(QK, rK)), rK = -1, VK = QK.length = 0)
        }
        for (let vK of KK) WK(vK);
        return UK(), 1 == XK.length ? XK[0] : new cK(XK, wK)
      }
    }

    function PK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let aK = 0, AK = 0, XK = !0; AK < KK.length && aK <= pK; AK++) {
        let VK = KK[AK],
          rK = aK + VK.length;
        rK >= iK && (rK > pK && (VK = VK.slice(0, pK - aK)), aK < iK && (VK = VK.slice(iK - aK)), XK ? (wK[wK.length - 1] += VK, XK = !1) : wK.push(VK)), aK = rK + 1
      }
      return wK
    }

    function uK(KK, wK, iK) {
      return PK(KK, [""], wK, iK)
    }
    tK.empty = new RK([""], 0);
    class YK {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = wK, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [KK], this.offsets = [wK > 0 ? 1 : (KK instanceof RK ? KK.text.length : KK.children.length) << 1]
      }
      nextInner(KK, wK) {
        for (this.done = this.lineBreak = !1;;) {
          let iK = this.nodes.length - 1,
            pK = this.nodes[iK],
            aK = this.offsets[iK],
            AK = aK >> 1,
            XK = pK instanceof RK ? pK.text.length : pK.children.length;
          if (AK == (wK > 0 ? XK : 0)) {
            if (0 == iK) return this.done = !0, this.value = "", this;
            wK > 0 && this.offsets[iK - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & aK) == (wK > 0 ? 0 : 1)) {
            if (this.offsets[iK] += wK, 0 == KK) return this.lineBreak = !0, this.value = "\n", this;
            KK--
          } else if (pK instanceof RK) {
            let aK = pK.text[AK + (wK < 0 ? -1 : 0)];
            if (this.offsets[iK] += wK, aK.length > Math.max(0, KK)) return this.value = 0 == KK ? aK : wK > 0 ? aK.slice(KK) : aK.slice(0, aK.length - KK), this;
            KK -= aK.length
          } else {
            let aK = pK.children[AK + (wK < 0 ? -1 : 0)];
            KK > aK.length ? (KK -= aK.length, this.offsets[iK] += wK) : (wK < 0 && this.offsets[iK]--, this.nodes.push(aK), this.offsets.push(wK > 0 ? 1 : (aK instanceof RK ? aK.text.length : aK.children.length) << 1))
          }
        }
      }
      next() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return KK < 0 && (this.nextInner(-KK, -this.dir), KK = this.value.length), this.nextInner(KK, this.dir)
      }
    }
    class qK {
      constructor(KK, wK, iK) {
        this.value = "", this.done = !1, this.cursor = new YK(KK, wK > iK ? -1 : 1), this.pos = wK > iK ? KK.length : 0, this.from = Math.min(wK, iK), this.to = Math.max(wK, iK)
      }
      nextInner(KK, wK) {
        if (wK < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        KK += Math.max(0, wK < 0 ? this.pos - this.to : this.from - this.pos);
        let iK = wK < 0 ? this.pos - this.from : this.to - this.pos;
        KK > iK && (KK = iK), iK -= KK;
        let {
          value: pK
        } = this.cursor.next(KK);
        return this.pos += (pK.length + KK) * wK, this.value = pK.length <= iK ? pK : wK < 0 ? pK.slice(pK.length - iK) : pK.slice(0, iK), this.done = !this.value, this
      }
      next() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return KK < 0 ? KK = Math.max(KK, this.from - this.pos) : KK > 0 && (KK = Math.min(KK, this.to - this.pos)), this.nextInner(KK, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class gK {
      constructor(KK) {
        this.inner = KK, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: wK,
            lineBreak: iK,
            value: pK
          } = this.inner.next(KK);
        return wK && this.afterBreak ? (this.value = "", this.afterBreak = !1) : wK ? (this.done = !0, this.value = "") : iK ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = pK, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (tK.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, YK.prototype[Symbol.iterator] = qK.prototype[Symbol.iterator] = gK.prototype[Symbol.iterator] = function() {
      return this
    });
    class IK {
      constructor(KK, wK, iK, pK) {
        this.from = KK, this.to = wK, this.number = iK, this.text = pK
      }
      get length() {
        return this.to - this.from
      }
    }

    function LK(KK, wK, iK) {
      return [wK = Math.max(0, Math.min(KK.length, wK)), Math.max(wK, Math.min(KK.length, iK))]
    }

    function HK(KK, wK) {
      return rK(KK, wK, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function hK(KK, wK) {
      let iK = KK.charCodeAt(wK);
      if (!((pK = iK) >= 55296 && pK < 56320) || wK + 1 == KK.length) return iK;
      var pK;
      let aK = KK.charCodeAt(wK + 1);
      return function(KK) {
        return KK >= 56320 && KK < 57344
      }(aK) ? aK - 56320 + (iK - 55296 << 10) + 65536 : iK
    }

    function NK(KK) {
      return KK <= 65535 ? String.fromCharCode(KK) : (KK -= 65536, String.fromCharCode(55296 + (KK >> 10), 56320 + (1023 & KK)))
    }

    function bK(KK) {
      return KK < 65536 ? 1 : 2
    }
    const CK = /\r\n?|\n/;
    var DK = function(KK) {
      return KK[KK.Simple = 0] = "Simple", KK[KK.TrackDel = 1] = "TrackDel", KK[KK.TrackBefore = 2] = "TrackBefore", KK[KK.TrackAfter = 3] = "TrackAfter", KK
    }(DK || (DK = {}));
    class JK {
      constructor(KK) {
        this.sections = KK
      }
      get length() {
        let KK = 0;
        for (let wK = 0; wK < this.sections.length; wK += 2) KK += this.sections[wK];
        return KK
      }
      get newLength() {
        let KK = 0;
        for (let wK = 0; wK < this.sections.length; wK += 2) {
          let iK = this.sections[wK + 1];
          KK += iK < 0 ? this.sections[wK] : iK
        }
        return KK
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(KK) {
        for (let wK = 0, iK = 0, pK = 0; wK < this.sections.length;) {
          let aK = this.sections[wK++],
            AK = this.sections[wK++];
          AK < 0 ? (KK(iK, pK, aK), pK += aK) : pK += AK, iK += aK
        }
      }
      iterChangedRanges(KK) {
        fK(this, KK, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let KK = [];
        for (let wK = 0; wK < this.sections.length;) {
          let iK = this.sections[wK++],
            pK = this.sections[wK++];
          pK < 0 ? KK.push(iK, pK) : KK.push(pK, iK)
        }
        return new JK(KK)
      }
      composeDesc(KK) {
        return this.empty ? KK : KK.empty ? this : oK(this, KK)
      }
      mapDesc(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return KK.empty ? this : eK(this, KK, wK)
      }
      mapPos(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DK.Simple,
          pK = 0,
          aK = 0;
        for (let AK = 0; AK < this.sections.length;) {
          let XK = this.sections[AK++],
            VK = this.sections[AK++],
            rK = pK + XK;
          if (VK < 0) {
            if (rK > KK) return aK + (KK - pK);
            aK += XK
          } else {
            if (iK != DK.Simple && rK >= KK && (iK == DK.TrackDel && pK < KK && rK > KK || iK == DK.TrackBefore && pK < KK || iK == DK.TrackAfter && rK > KK)) return null;
            if (rK > KK || rK == KK && wK < 0 && !XK) return KK == pK || wK < 0 ? aK : aK + VK;
            aK += VK
          }
          pK = rK
        }
        if (KK > pK) throw new RangeError(`Position ${KK} is out of range for changeset of length ${pK}`);
        return aK
      }
      touchesRange(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK;
        for (let iK = 0, pK = 0; iK < this.sections.length && pK <= wK;) {
          let aK = pK + this.sections[iK++];
          if (this.sections[iK++] >= 0 && pK <= wK && aK >= KK) return !(pK < KK && aK > wK) || "cover";
          pK = aK
        }
        return !1
      }
      toString() {
        let KK = "";
        for (let wK = 0; wK < this.sections.length;) {
          let iK = this.sections[wK++],
            pK = this.sections[wK++];
          KK += (KK ? " " : "") + iK + (pK >= 0 ? ":" + pK : "")
        }
        return KK
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(KK) {
        if (!Array.isArray(KK) || KK.length % 2 || KK.some((KK => "number" != typeof KK))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new JK(KK)
      }
      static create(KK) {
        return new JK(KK)
      }
    }
    class MK extends JK {
      constructor(KK, wK) {
        super(KK), this.inserted = wK
      }
      apply(KK) {
        if (this.length != KK.length) throw new RangeError("Applying change set to a document with the wrong length");
        return fK(this, ((wK, iK, pK, aK, AK) => KK = KK.replace(pK, pK + (iK - wK), AK)), !1), KK
      }
      mapDesc(KK) {
        return eK(this, KK, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(KK) {
        let wK = this.sections.slice(),
          iK = [];
        for (let pK = 0, aK = 0; pK < wK.length; pK += 2) {
          let AK = wK[pK],
            XK = wK[pK + 1];
          if (XK >= 0) {
            wK[pK] = XK, wK[pK + 1] = AK;
            let VK = pK >> 1;
            for (; iK.length < VK;) iK.push(tK.empty);
            iK.push(AK ? KK.slice(aK, aK + AK) : tK.empty)
          }
          aK += AK
        }
        return new MK(wK, iK)
      }
      compose(KK) {
        return this.empty ? KK : KK.empty ? this : oK(this, KK, !0)
      }
      map(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return KK.empty ? this : eK(this, KK, wK, !0)
      }
      iterChanges(KK) {
        fK(this, KK, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return JK.create(this.sections)
      }
      filter(KK) {
        let wK = [],
          iK = [],
          pK = [],
          aK = new FK(this);
        KK: for (let AK = 0, XK = 0;;) {
          let VK = AK == KK.length ? 1e9 : KK[AK++];
          for (; XK < VK || XK == VK && 0 == aK.len;) {
            if (aK.done) break KK;
            let KK = Math.min(aK.len, VK - XK);
            OK(pK, KK, -1);
            let AK = -1 == aK.ins ? -1 : 0 == aK.off ? aK.ins : 0;
            OK(wK, KK, AK), AK > 0 && dK(iK, wK, aK.text), aK.forward(KK), XK += KK
          }
          let rK = KK[AK++];
          for (; XK < rK;) {
            if (aK.done) break KK;
            let KK = Math.min(aK.len, rK - XK);
            OK(wK, KK, -1), OK(pK, KK, -1 == aK.ins ? -1 : 0 == aK.off ? aK.ins : 0), aK.forward(KK), XK += KK
          }
        }
        return {
          changes: new MK(wK, iK),
          filtered: JK.create(pK)
        }
      }
      toJSON() {
        let KK = [];
        for (let wK = 0; wK < this.sections.length; wK += 2) {
          let iK = this.sections[wK],
            pK = this.sections[wK + 1];
          pK < 0 ? KK.push(iK) : 0 == pK ? KK.push([iK]) : KK.push([iK].concat(this.inserted[wK >> 1].toJSON()))
        }
        return KK
      }
      static of (KK, wK, iK) {
        let pK = [],
          aK = [],
          AK = 0,
          XK = null;

        function VK() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !pK.length) return;
          AK < wK && OK(pK, wK - AK, -1);
          let KK = new MK(pK, aK);
          XK = XK ? XK.compose(KK.map(XK)) : KK, pK = [], aK = [], AK = 0
        }
        return function KK(rK) {
          if (Array.isArray(rK))
            for (let wK of rK) KK(wK);
          else if (rK instanceof MK) {
            if (rK.length != wK) throw new RangeError(`Mismatched change set length (got ${rK.length}, expected ${wK})`);
            VK(), XK = XK ? XK.compose(rK.map(XK)) : rK
          } else {
            let {
              from: KK,
              to: XK = KK,
              insert: QK
            } = rK;
            if (KK > XK || KK < 0 || XK > wK) throw new RangeError(`Invalid change range ${KK} to ${XK} (in doc of length ${wK})`);
            let WK = QK ? "string" == typeof QK ? tK.of(QK.split(iK || CK)) : QK : tK.empty,
              UK = WK.length;
            if (KK == XK && 0 == UK) return;
            KK < AK && VK(), KK > AK && OK(pK, KK - AK, -1), OK(pK, XK - KK, UK), dK(aK, pK, WK), AK = XK
          }
        }(KK), VK(!XK), XK
      }
      static empty(KK) {
        return new MK(KK ? [KK, -1] : [], [])
      }
      static fromJSON(KK) {
        if (!Array.isArray(KK)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let wK = [],
          iK = [];
        for (let pK = 0; pK < KK.length; pK++) {
          let aK = KK[pK];
          if ("number" == typeof aK) wK.push(aK, -1);
          else {
            if (!Array.isArray(aK) || "number" != typeof aK[0] || aK.some(((KK, wK) => wK && "string" != typeof KK))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == aK.length) wK.push(aK[0], 0);
            else {
              for (; iK.length < pK;) iK.push(tK.empty);
              iK[pK] = tK.of(aK.slice(1)), wK.push(aK[0], iK[pK].length)
            }
          }
        }
        return new MK(wK, iK)
      }
      static createSet(KK, wK) {
        return new MK(KK, wK)
      }
    }

    function OK(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == wK && iK <= 0) return;
      let aK = KK.length - 2;
      aK >= 0 && iK <= 0 && iK == KK[aK + 1] ? KK[aK] += wK : aK >= 0 && 0 == wK && 0 == KK[aK] ? KK[aK + 1] += iK : pK ? (KK[aK] += wK, KK[aK + 1] += iK) : KK.push(wK, iK)
    }

    function dK(KK, wK, iK) {
      if (0 == iK.length) return;
      let pK = wK.length - 2 >> 1;
      if (pK < KK.length) KK[KK.length - 1] = KK[KK.length - 1].append(iK);
      else {
        for (; KK.length < pK;) KK.push(tK.empty);
        KK.push(iK)
      }
    }

    function fK(KK, wK, iK) {
      let pK = KK.inserted;
      for (let aK = 0, AK = 0, XK = 0; XK < KK.sections.length;) {
        let VK = KK.sections[XK++],
          rK = KK.sections[XK++];
        if (rK < 0) aK += VK, AK += VK;
        else {
          let QK = aK,
            WK = AK,
            UK = tK.empty;
          for (; QK += VK, WK += rK, rK && pK && (UK = UK.append(pK[XK - 2 >> 1])), !(iK || XK == KK.sections.length || KK.sections[XK + 1] < 0);) VK = KK.sections[XK++], rK = KK.sections[XK++];
          wK(aK, QK, AK, WK, UK), aK = QK, AK = WK
        }
      }
    }

    function eK(KK, wK, iK) {
      let pK = [],
        aK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        AK = new FK(KK),
        XK = new FK(wK),
        VK = 0;
      for (let rK = -1;;) {
        if (++VK > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (AK.done && XK.len || XK.done && AK.len) throw new Error("Mismatched change set lengths");
        if (-1 == AK.ins && -1 == XK.ins) {
          let KK = Math.min(AK.len, XK.len);
          OK(pK, KK, -1), AK.forward(KK), XK.forward(KK)
        } else if (XK.ins >= 0 && (AK.ins < 0 || rK == AK.i || 0 == AK.off && (XK.len < AK.len || XK.len == AK.len && !iK))) {
          let KK = XK.len;
          for (OK(pK, XK.ins, -1); KK;) {
            if (++VK > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let wK = Math.min(AK.len, KK);
            AK.ins >= 0 && rK < AK.i && AK.len <= wK && (OK(pK, 0, AK.ins), aK && dK(aK, pK, AK.text), rK = AK.i), AK.forward(wK), KK -= wK
          }
          XK.next()
        } else {
          if (!(AK.ins >= 0)) {
            if (AK.done && XK.done) return aK ? MK.createSet(pK, aK) : JK.create(pK);
            throw new Error("Mismatched change set lengths")
          } {
            let KK = 0,
              wK = AK.len;
            for (; wK;) {
              if (++VK > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == XK.ins) {
                let iK = Math.min(wK, XK.len);
                KK += iK, wK -= iK, XK.forward(iK)
              } else {
                if (!(0 == XK.ins && XK.len < wK)) break;
                wK -= XK.len, XK.next()
              }
            }
            OK(pK, KK, rK < AK.i ? AK.ins : 0), aK && rK < AK.i && dK(aK, pK, AK.text), rK = AK.i, AK.forward(AK.len - wK)
          }
        }
      }
    }

    function oK(KK, wK) {
      let iK = [],
        pK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        aK = new FK(KK),
        AK = new FK(wK),
        XK = 0;
      for (let VK = !1;;) {
        if (++XK > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (aK.done && AK.done) return pK ? MK.createSet(iK, pK) : JK.create(iK);
        if (0 == aK.ins) OK(iK, aK.len, 0, VK), aK.next();
        else if (0 != AK.len || AK.done) {
          if (aK.done || AK.done) throw new Error("Mismatched change set lengths");
          {
            let KK = Math.min(aK.len2, AK.len),
              wK = iK.length;
            if (-1 == aK.ins) {
              let wK = -1 == AK.ins ? -1 : AK.off ? 0 : AK.ins;
              OK(iK, KK, wK, VK), pK && wK && dK(pK, iK, AK.text)
            } else - 1 == AK.ins ? (OK(iK, aK.off ? 0 : aK.len, KK, VK), pK && dK(pK, iK, aK.textBit(KK))) : (OK(iK, aK.off ? 0 : aK.len, AK.off ? 0 : AK.ins, VK), pK && !AK.off && dK(pK, iK, AK.text));
            VK = (aK.ins > KK || AK.ins >= 0 && AK.len > KK) && (VK || iK.length > wK), aK.forward2(KK), AK.forward(KK)
          }
        } else OK(iK, 0, AK.ins, VK), pK && dK(pK, iK, AK.text), AK.next()
      }
    }
    class FK {
      constructor(KK) {
        this.set = KK, this.i = 0, this.next()
      }
      next() {
        let {
          sections: KK
        } = this.set;
        this.i < KK.length ? (this.len = KK[this.i++], this.ins = KK[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: KK
        } = this.set, wK = this.i - 2 >> 1;
        return wK >= KK.length ? tK.empty : KK[wK]
      }
      textBit(KK) {
        let {
          inserted: wK
        } = this.set, iK = this.i - 2 >> 1;
        return iK >= wK.length && !KK ? tK.empty : wK[iK].slice(this.off, null == KK ? void 0 : this.off + KK)
      }
      forward(KK) {
        KK == this.len ? this.next() : (this.len -= KK, this.off += KK)
      }
      forward2(KK) {
        -1 == this.ins ? this.forward(KK) : KK == this.ins ? this.next() : (this.ins -= KK, this.off += KK)
      }
    }
    class ZK {
      constructor(KK, wK, iK) {
        this.from = KK, this.to = wK, this.flags = iK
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
        let KK = 7 & this.flags;
        return 7 == KK ? null : KK
      }
      get goalColumn() {
        let KK = this.flags >> 6;
        return 16777215 == KK ? void 0 : KK
      }
      map(KK) {
        let wK, iK, pK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? wK = iK = KK.mapPos(this.from, pK) : (wK = KK.mapPos(this.from, 1), iK = KK.mapPos(this.to, -1)), wK == this.from && iK == this.to ? this : new ZK(wK, iK, this.flags)
      }
      extend(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK,
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (KK <= this.anchor && wK >= this.anchor) return xK.range(KK, wK, void 0, void 0, iK);
        let pK = Math.abs(KK - this.anchor) > Math.abs(wK - this.anchor) ? KK : wK;
        return xK.range(this.anchor, pK, void 0, void 0, iK)
      }
      eq(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == KK.anchor && this.head == KK.head && this.goalColumn == KK.goalColumn && (!wK || !this.empty || this.assoc == KK.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(KK) {
        if (!KK || "number" != typeof KK.anchor || "number" != typeof KK.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return xK.range(KK.anchor, KK.head)
      }
      static create(KK, wK, iK) {
        return new ZK(KK, wK, iK)
      }
    }
    class xK {
      constructor(KK, wK) {
        this.bv = KK, this.mainIndex = wK
      }
      map(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return KK.empty ? this : xK.create(this.bv.map((iK => iK.map(KK, wK))), this.mainIndex)
      }
      eq(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.bv.length != KK.bv.length || this.mainIndex != KK.mainIndex) return !1;
        for (let iK = 0; iK < this.bv.length; iK++)
          if (!this.bv[iK].eq(KK.bv[iK], wK)) return !1;
        return !0
      }
      get main() {
        return this.bv[this.mainIndex]
      }
      asSingle() {
        return 1 == this.bv.length ? this : new xK([this.main], 0)
      }
      addRange(KK) {
        let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return xK.create([KK].concat(this.bv), wK ? 0 : this.mainIndex + 1)
      }
      replaceRange(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          iK = this.bv.slice();
        return iK[wK] = KK, xK.create(iK, this.mainIndex)
      }
      toJSON() {
        return {
          bv: this.bv.map((KK => KK.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(KK) {
        if (!KK || !Array.isArray(KK.bv) || "number" != typeof KK.main || KK.main >= KK.bv.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new xK(KK.bv.map((KK => ZK.fromJSON(KK))), KK.main)
      }
      static single(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK;
        return new xK([xK.range(KK, wK)], 0)
      }
      static create(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == KK.length) throw new RangeError("A selection needs at least one range");
        for (let iK = 0, pK = 0; pK < KK.length; pK++) {
          let aK = KK[pK];
          if (aK.empty ? aK.from <= iK : aK.from < iK) return xK.normalized(KK.slice(), wK);
          iK = aK.to
        }
        return new xK(KK, wK)
      }
      static cursor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iK = arguments.length > 2 ? arguments[2] : void 0,
          pK = arguments.length > 3 ? arguments[3] : void 0;
        return ZK.create(KK, KK, (0 == wK ? 0 : wK < 0 ? 8 : 16) | (null == iK ? 7 : Math.min(6, iK)) | (null !== pK && void 0 !== pK ? pK : 16777215) << 6)
      }
      static range(KK, wK, iK, pK, aK) {
        let AK = (null !== iK && void 0 !== iK ? iK : 16777215) << 6 | (null == pK ? 7 : Math.min(6, pK));
        return aK || KK == wK || (aK = wK < KK ? 1 : -1), wK < KK ? ZK.create(wK, KK, 48 | AK) : ZK.create(KK, wK, (aK ? aK < 0 ? 8 : 16 : 0) | AK)
      }
      static normalized(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iK = KK[wK];
        KK.sort(((KK, wK) => KK.from - wK.from)), wK = KK.indexOf(iK);
        for (let pK = 1; pK < KK.length; pK++) {
          let iK = KK[pK],
            aK = KK[pK - 1];
          if (iK.empty ? iK.from <= aK.to : iK.from < aK.to) {
            let AK = aK.from,
              XK = Math.max(iK.to, aK.to);
            pK <= wK && wK--, KK.splice(--pK, 2, iK.anchor > iK.head ? xK.range(XK, AK) : xK.range(AK, XK))
          }
        }
        return new xK(KK, wK)
      }
    }

    function yK(KK, wK) {
      for (let iK of KK.bv)
        if (iK.to > wK) throw new RangeError("Selection points outside of document")
    }
    let zK = 0;
    class SK {
      constructor(KK, wK, iK, pK, aK) {
        this.combine = KK, this.compareInput = wK, this.compare = iK, this.isStatic = pK, this.id = zK++, this.default = KK([]), this.extensions = "function" == typeof aK ? aK(this) : aK
      }
      get reader() {
        return this
      }
      static define() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new SK(KK.combine || (KK => KK), KK.compareInput || ((KK, wK) => KK === wK), KK.compare || (KK.combine ? (KK, wK) => KK === wK : mK), !!KK.static, KK.enables)
      }
      of(KK) {
        return new TK([], this, 0, KK)
      }
      compute(KK, wK) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new TK(KK, this, 1, wK)
      }
      computeN(KK, wK) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new TK(KK, this, 2, wK)
      }
      from(KK, wK) {
        return wK || (wK = KK => KK), this.compute([KK], (iK => wK(iK.field(KK))))
      }
    }

    function mK(KK, wK) {
      return KK == wK || KK.length == wK.length && KK.every(((KK, iK) => KK === wK[iK]))
    }
    class TK {
      constructor(KK, wK, iK, pK) {
        this.dependencies = KK, this.facet = wK, this.type = iK, this.value = pK, this.id = zK++
      }
      dynamicSlot(KK) {
        var wK;
        let iK = this.value,
          pK = this.facet.compareInput,
          aK = this.id,
          AK = KK[aK] >> 1,
          XK = 2 == this.type,
          VK = !1,
          rK = !1,
          QK = [];
        for (let WK of this.dependencies) "doc" == WK ? VK = !0 : "selection" == WK ? rK = !0 : 0 == (1 & (null !== (wK = KK[WK.id]) && void 0 !== wK ? wK : 1)) && QK.push(KK[WK.id]);
        return {
          create: KK => (KK.values[AK] = iK(KK), 1),
          update(KK, wK) {
            if (VK && wK.docChanged || rK && (wK.docChanged || wK.selection) || EK(KK, QK)) {
              let wK = iK(KK);
              if (XK ? !GK(wK, KK.values[AK], pK) : !pK(wK, KK.values[AK])) return KK.values[AK] = wK, 1
            }
            return 0
          },
          reconfigure: (KK, wK) => {
            let VK, rK = wK.config.address[aK];
            if (null != rK) {
              let aK = Ww(wK, rK);
              if (this.dependencies.every((iK => iK instanceof SK ? wK.facet(iK) === KK.facet(iK) : !(iK instanceof nK) || wK.field(iK, !1) == KK.field(iK, !1))) || (XK ? GK(VK = iK(KK), aK, pK) : pK(VK = iK(KK), aK))) return KK.values[AK] = aK, 0
            } else VK = iK(KK);
            return KK.values[AK] = VK, 1
          }
        }
      }
    }

    function GK(KK, wK, iK) {
      if (KK.length != wK.length) return !1;
      for (let pK = 0; pK < KK.length; pK++)
        if (!iK(KK[pK], wK[pK])) return !1;
      return !0
    }

    function EK(KK, wK) {
      let iK = !1;
      for (let pK of wK) 1 & Qw(KK, pK) && (iK = !0);
      return iK
    }

    function kK(KK, wK, iK) {
      let pK = iK.map((wK => KK[wK.id])),
        aK = iK.map((KK => KK.type)),
        AK = pK.filter((KK => !(1 & KK))),
        XK = KK[wK.id] >> 1;

      function VK(KK) {
        let iK = [];
        for (let wK = 0; wK < pK.length; wK++) {
          let AK = Ww(KK, pK[wK]);
          if (2 == aK[wK])
            for (let KK of AK) iK.push(KK);
          else iK.push(AK)
        }
        return wK.combine(iK)
      }
      return {
        create(KK) {
          for (let wK of pK) Qw(KK, wK);
          return KK.values[XK] = VK(KK), 1
        },
        update(KK, iK) {
          if (!EK(KK, AK)) return 0;
          let pK = VK(KK);
          return wK.compare(pK, KK.values[XK]) ? 0 : (KK.values[XK] = pK, 1)
        },
        reconfigure(KK, aK) {
          let AK = EK(KK, pK),
            rK = aK.config.facets[wK.id],
            QK = aK.facet(wK);
          if (rK && !AK && mK(iK, rK)) return KK.values[XK] = QK, 0;
          let WK = VK(KK);
          return wK.compare(WK, QK) ? (KK.values[XK] = QK, 0) : (KK.values[XK] = WK, 1)
        }
      }
    }
    const lK = SK.define({
      static: !0
    });
    class nK {
      constructor(KK, wK, iK, pK, aK) {
        this.id = KK, this.createF = wK, this.updateF = iK, this.compareF = pK, this.spec = aK, this.provides = void 0
      }
      static define(KK) {
        let wK = new nK(zK++, KK.create, KK.update, KK.compare || ((KK, wK) => KK === wK), KK);
        return KK.provide && (wK.provides = KK.provide(wK)), wK
      }
      create(KK) {
        let wK = KK.facet(lK).find((KK => KK.field == this));
        return ((null === wK || void 0 === wK ? void 0 : wK.create) || this.createF)(KK)
      }
      slot(KK) {
        let wK = KK[this.id] >> 1;
        return {
          create: KK => (KK.values[wK] = this.create(KK), 1),
          update: (KK, iK) => {
            let pK = KK.values[wK],
              aK = this.updateF(pK, iK);
            return this.compareF(pK, aK) ? 0 : (KK.values[wK] = aK, 1)
          },
          reconfigure: (KK, iK) => {
            let pK, aK = KK.facet(lK),
              AK = iK.facet(lK);
            return (pK = aK.find((KK => KK.field == this))) && pK != AK.find((KK => KK.field == this)) ? (KK.values[wK] = pK.create(KK), 1) : null != iK.config.address[this.id] ? (KK.values[wK] = iK.field(this), 0) : (KK.values[wK] = this.create(KK), 1)
          }
        }
      }
      init(KK) {
        return [this, lK.of({
          field: this,
          create: KK
        })]
      }
      get extension() {
        return this
      }
    }
    const BK = 4,
      Kw = 3,
      ww = 2,
      iw = 1;

    function pw(KK) {
      return wK => new Aw(wK, KK)
    }
    const aw = {
      highest: pw(0),
      high: pw(iw),
      default: pw(ww),
      low: pw(Kw),
      lowest: pw(BK)
    };
    class Aw {
      constructor(KK, wK) {
        this.inner = KK, this.prec = wK
      }
    }
    class Xw {
      of(KK) {
        return new Vw(this, KK)
      }
      reconfigure(KK) {
        return Xw.reconfigure.of({
          compartment: this,
          extension: KK
        })
      }
      get(KK) {
        return KK.config.compartments.get(this)
      }
    }
    class Vw {
      constructor(KK, wK) {
        this.compartment = KK, this.inner = wK
      }
    }
    class rw {
      constructor(KK, wK, iK, pK, aK, AK) {
        for (this.base = KK, this.compartments = wK, this.dynamicSlots = iK, this.address = pK, this.staticValues = aK, this.facets = AK, this.statusTemplate = []; this.statusTemplate.length < iK.length;) this.statusTemplate.push(0)
      }
      staticFacet(KK) {
        let wK = this.address[KK.id];
        return null == wK ? KK.default : this.staticValues[wK >> 1]
      }
      static resolve(KK, wK, iK) {
        let pK = [],
          aK = Object.create(null),
          AK = new Map;
        for (let UK of function(KK, wK, iK) {
            let pK = [
                [],
                [],
                [],
                [],
                []
              ],
              aK = new Map;

            function AK(KK, XK) {
              let VK = aK.get(KK);
              if (null != VK) {
                if (VK <= XK) return;
                let wK = pK[VK].indexOf(KK);
                wK > -1 && pK[VK].splice(wK, 1), KK instanceof Vw && iK.delete(KK.compartment)
              }
              if (aK.set(KK, XK), Array.isArray(KK))
                for (let wK of KK) AK(wK, XK);
              else if (KK instanceof Vw) {
                if (iK.has(KK.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let pK = wK.get(KK.compartment) || KK.inner;
                iK.set(KK.compartment, pK), AK(pK, XK)
              } else if (KK instanceof Aw) AK(KK.inner, KK.prec);
              else if (KK instanceof nK) pK[XK].push(KK), KK.provides && AK(KK.provides, XK);
              else if (KK instanceof TK) pK[XK].push(KK), KK.facet.extensions && AK(KK.facet.extensions, ww);
              else {
                let wK = KK.extension;
                if (!wK) throw new Error(`Unrecognized extension value in extension set (${KK}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                AK(wK, XK)
              }
            }
            return AK(KK, ww), pK.reduce(((KK, wK) => KK.concat(wK)))
          }(KK, wK, AK)) UK instanceof nK ? pK.push(UK) : (aK[UK.facet.id] || (aK[UK.facet.id] = [])).push(UK);
        let XK = Object.create(null),
          VK = [],
          rK = [];
        for (let UK of pK) XK[UK.id] = rK.length << 1, rK.push((KK => UK.slot(KK)));
        let QK = null === iK || void 0 === iK ? void 0 : iK.config.facets;
        for (let UK in aK) {
          let KK = aK[UK],
            wK = KK[0].facet,
            pK = QK && QK[UK] || [];
          if (KK.every((KK => 0 == KK.type)))
            if (XK[wK.id] = VK.length << 1 | 1, mK(pK, KK)) VK.push(iK.facet(wK));
            else {
              let pK = wK.combine(KK.map((KK => KK.value)));
              VK.push(iK && wK.compare(pK, iK.facet(wK)) ? iK.facet(wK) : pK)
            }
          else {
            for (let wK of KK) 0 == wK.type ? (XK[wK.id] = VK.length << 1 | 1, VK.push(wK.value)) : (XK[wK.id] = rK.length << 1, rK.push((KK => wK.dynamicSlot(KK))));
            XK[wK.id] = rK.length << 1, rK.push((iK => kK(iK, wK, KK)))
          }
        }
        let WK = rK.map((KK => KK(XK)));
        return new rw(KK, AK, WK, XK, VK, aK)
      }
    }

    function Qw(KK, wK) {
      if (1 & wK) return 2;
      let iK = wK >> 1,
        pK = KK.status[iK];
      if (4 == pK) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & pK) return pK;
      KK.status[iK] = 4;
      let aK = KK.computeSlot(KK, KK.config.dynamicSlots[iK]);
      return KK.status[iK] = 2 | aK
    }

    function Ww(KK, wK) {
      return 1 & wK ? KK.config.staticValues[wK >> 1] : KK.values[wK >> 1]
    }
    const Uw = SK.define(),
      vw = SK.define({
        combine: KK => KK.some((KK => KK)),
        static: !0
      }),
      sw = SK.define({
        combine: KK => KK.length ? KK[0] : void 0,
        static: !0
      }),
      jw = SK.define(),
      tw = SK.define(),
      Rw = SK.define(),
      Pw = SK.define({
        combine: KK => !!KK.length && KK[0]
      });
    class uw {
      constructor(KK, wK) {
        this.type = KK, this.value = wK
      }
      static define() {
        return new Yw
      }
    }
    class Yw {
      of(KK) {
        return new uw(this, KK)
      }
    }
    class qw {
      constructor(KK) {
        this.map = KK
      }
      of(KK) {
        return new gw(this, KK)
      }
    }
    class gw {
      constructor(KK, wK) {
        this.type = KK, this.value = wK
      }
      map(KK) {
        let wK = this.type.map(this.value, KK);
        return void 0 === wK ? void 0 : wK == this.value ? this : new gw(this.type, wK)
      }
      is(KK) {
        return this.type == KK
      }
      static define() {
        return new qw((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (KK => KK))
      }
      static mapEffects(KK, wK) {
        if (!KK.length) return KK;
        let iK = [];
        for (let pK of KK) {
          let KK = pK.map(wK);
          KK && iK.push(KK)
        }
        return iK
      }
    }
    gw.reconfigure = gw.define(), gw.appendConfig = gw.define();
    class Iw {
      constructor(KK, wK, iK, pK, aK, AK) {
        this.startState = KK, this.changes = wK, this.selection = iK, this.effects = pK, this.annotations = aK, this.scrollIntoView = AK, this._doc = null, this._state = null, iK && yK(iK, wK.newLength), aK.some((KK => KK.type == Iw.time)) || (this.annotations = aK.concat(Iw.time.of(Date.now())))
      }
      static create(KK, wK, iK, pK, aK, AK) {
        return new Iw(KK, wK, iK, pK, aK, AK)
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
      annotation(KK) {
        for (let wK of this.annotations)
          if (wK.type == KK) return wK.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(KK) {
        let wK = this.annotation(Iw.userEvent);
        return !(!wK || !(wK == KK || wK.length > KK.length && wK.slice(0, KK.length) == KK && "." == wK[KK.length]))
      }
    }

    function Lw(KK, wK) {
      let iK = [];
      for (let pK = 0, aK = 0;;) {
        let AK, XK;
        if (pK < KK.length && (aK == wK.length || wK[aK] >= KK[pK])) AK = KK[pK++], XK = KK[pK++];
        else {
          if (!(aK < wK.length)) return iK;
          AK = wK[aK++], XK = wK[aK++]
        }!iK.length || iK[iK.length - 1] < AK ? iK.push(AK, XK) : iK[iK.length - 1] < XK && (iK[iK.length - 1] = XK)
      }
    }

    function Hw(KK, wK, iK) {
      var pK;
      let aK, AK, XK;
      return iK ? (aK = wK.changes, AK = MK.empty(wK.changes.length), XK = KK.changes.compose(wK.changes)) : (aK = wK.changes.map(KK.changes), AK = KK.changes.mapDesc(wK.changes, !0), XK = KK.changes.compose(aK)), {
        changes: XK,
        selection: wK.selection ? wK.selection.map(AK) : null === (pK = KK.selection) || void 0 === pK ? void 0 : pK.map(aK),
        effects: gw.mapEffects(KK.effects, aK).concat(gw.mapEffects(wK.effects, AK)),
        annotations: KK.annotations.length ? KK.annotations.concat(wK.annotations) : wK.annotations,
        scrollIntoView: KK.scrollIntoView || wK.scrollIntoView
      }
    }

    function hw(KK, wK, iK) {
      let pK = wK.selection,
        aK = Cw(wK.annotations);
      return wK.userEvent && (aK = aK.concat(Iw.userEvent.of(wK.userEvent))), {
        changes: wK.changes instanceof MK ? wK.changes : MK.of(wK.changes || [], iK, KK.facet(sw)),
        selection: pK && (pK instanceof xK ? pK : xK.single(pK.anchor, pK.head)),
        effects: Cw(wK.effects),
        annotations: aK,
        scrollIntoView: !!wK.scrollIntoView
      }
    }

    function Nw(KK, wK, iK) {
      let pK = hw(KK, wK.length ? wK[0] : {}, KK.doc.length);
      wK.length && !1 === wK[0].filter && (iK = !1);
      for (let AK = 1; AK < wK.length; AK++) {
        !1 === wK[AK].filter && (iK = !1);
        let aK = !!wK[AK].sequential;
        pK = Hw(pK, hw(KK, wK[AK], aK ? pK.changes.newLength : KK.doc.length), aK)
      }
      let aK = Iw.create(KK, pK.changes, pK.selection, pK.effects, pK.annotations, pK.scrollIntoView);
      return function(KK) {
        let wK = KK.startState,
          iK = wK.facet(Rw),
          pK = KK;
        for (let aK = iK.length - 1; aK >= 0; aK--) {
          let AK = iK[aK](KK);
          AK && Object.keys(AK).length && (pK = Hw(pK, hw(wK, AK, KK.changes.newLength), !0))
        }
        return pK == KK ? KK : Iw.create(wK, KK.changes, KK.selection, pK.effects, pK.annotations, pK.scrollIntoView)
      }(iK ? function(KK) {
        let wK = KK.startState,
          iK = !0;
        for (let aK of wK.facet(jw)) {
          let wK = aK(KK);
          if (!1 === wK) {
            iK = !1;
            break
          }
          Array.isArray(wK) && (iK = !0 === iK ? wK : Lw(iK, wK))
        }
        if (!0 !== iK) {
          let pK, aK;
          if (!1 === iK) aK = KK.changes.invertedDesc, pK = MK.empty(wK.doc.length);
          else {
            let wK = KK.changes.filter(iK);
            pK = wK.changes, aK = wK.filtered.mapDesc(wK.changes).invertedDesc
          }
          KK = Iw.create(wK, pK, KK.selection && KK.selection.map(aK), gw.mapEffects(KK.effects, aK), KK.annotations, KK.scrollIntoView)
        }
        let pK = wK.facet(tw);
        for (let aK = pK.length - 1; aK >= 0; aK--) {
          let iK = pK[aK](KK);
          KK = iK instanceof Iw ? iK : Array.isArray(iK) && 1 == iK.length && iK[0] instanceof Iw ? iK[0] : Nw(wK, Cw(iK), !1)
        }
        return KK
      }(aK) : aK)
    }
    Iw.time = uw.define(), Iw.userEvent = uw.define(), Iw.addToHistory = uw.define(), Iw.remote = uw.define();
    const bw = [];

    function Cw(KK) {
      return null == KK ? bw : Array.isArray(KK) ? KK : [KK]
    }
    var Dw = function(KK) {
      return KK[KK.Word = 0] = "Word", KK[KK.Space = 1] = "Space", KK[KK.Other = 2] = "Other", KK
    }(Dw || (Dw = {}));
    const Jw = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let Mw;
    try {
      Mw = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (ai) {}

    function Ow(KK) {
      return wK => {
        if (!/\S/.test(wK)) return Dw.Space;
        if (function(KK) {
            if (Mw) return Mw.test(KK);
            for (let wK = 0; wK < KK.length; wK++) {
              let iK = KK[wK];
              if (/\w/.test(iK) || iK > "\x80" && (iK.toUpperCase() != iK.toLowerCase() || Jw.test(iK))) return !0
            }
            return !1
          }(wK)) return Dw.Word;
        for (let iK = 0; iK < KK.length; iK++)
          if (wK.indexOf(KK[iK]) > -1) return Dw.Word;
        return Dw.Other
      }
    }
    class dw {
      constructor(KK, wK, iK, pK, aK, AK) {
        this.config = KK, this.doc = wK, this.selection = iK, this.values = pK, this.status = KK.statusTemplate.slice(), this.computeSlot = aK, AK && (AK._state = this);
        for (let XK = 0; XK < this.config.dynamicSlots.length; XK++) Qw(this, XK << 1);
        this.computeSlot = null
      }
      field(KK) {
        let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          iK = this.config.address[KK.id];
        if (null != iK) return Qw(this, iK), Ww(this, iK);
        if (wK) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
        return Nw(this, wK, !0)
      }
      applyTransaction(KK) {
        let wK, iK = this.config,
          {
            base: pK,
            compartments: aK
          } = iK;
        for (let XK of KK.effects) XK.is(Xw.reconfigure) ? (iK && (aK = new Map, iK.compartments.forEach(((KK, wK) => aK.set(wK, KK))), iK = null), aK.set(XK.value.compartment, XK.value.extension)) : XK.is(gw.reconfigure) ? (iK = null, pK = XK.value) : XK.is(gw.appendConfig) && (iK = null, pK = Cw(pK).concat(XK.value));
        if (iK) wK = KK.startState.values.slice();
        else {
          iK = rw.resolve(pK, aK, this), wK = new dw(iK, this.doc, this.selection, iK.dynamicSlots.map((() => null)), ((KK, wK) => wK.reconfigure(KK, this)), null).values
        }
        let AK = KK.startState.facet(vw) ? KK.newSelection : KK.newSelection.asSingle();
        new dw(iK, KK.newDoc, AK, wK, ((wK, iK) => iK.update(wK, KK)), KK)
      }
      replaceSelection(KK) {
        return "string" == typeof KK && (KK = this.toText(KK)), this.changeByRange((wK => ({
          changes: {
            from: wK.from,
            to: wK.to,
            insert: KK
          },
          range: xK.cursor(wK.from + KK.length)
        })))
      }
      changeByRange(KK) {
        let wK = this.selection,
          iK = KK(wK.bv[0]),
          pK = this.changes(iK.changes),
          aK = [iK.range],
          AK = Cw(iK.effects);
        for (let XK = 1; XK < wK.bv.length; XK++) {
          let iK = KK(wK.bv[XK]),
            VK = this.changes(iK.changes),
            rK = VK.map(pK);
          for (let KK = 0; KK < XK; KK++) aK[KK] = aK[KK].map(rK);
          let QK = pK.mapDesc(VK, !0);
          aK.push(iK.range.map(QK)), pK = pK.compose(rK), AK = gw.mapEffects(AK, rK).concat(gw.mapEffects(Cw(iK.effects), QK))
        }
        return {
          changes: pK,
          selection: xK.create(aK, wK.mainIndex),
          effects: AK
        }
      }
      changes() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return KK instanceof MK ? KK : MK.of(KK, this.doc.length, this.facet(dw.lineSeparator))
      }
      toText(KK) {
        return tK.of(KK.split(this.facet(dw.lineSeparator) || CK))
      }
      sliceDoc() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(KK, wK, this.lineBreak)
      }
      facet(KK) {
        let wK = this.config.address[KK.id];
        return null == wK ? KK.default : (Qw(this, wK), Ww(this, wK))
      }
      toJSON(KK) {
        let wK = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (KK)
          for (let iK in KK) {
            let pK = KK[iK];
            pK instanceof nK && null != this.config.address[pK.id] && (wK[iK] = pK.spec.toJSON(this.field(KK[iK]), this))
          }
        return wK
      }
      static fromJSON(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          iK = arguments.length > 2 ? arguments[2] : void 0;
        if (!KK || "string" != typeof KK.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let pK = [];
        if (iK)
          for (let aK in iK)
            if (Object.prototype.hasOwnProperty.call(KK, aK)) {
              let wK = iK[aK],
                AK = KK[aK];
              pK.push(wK.init((KK => wK.spec.fromJSON(AK, KK))))
            } return dw.create({
          doc: KK.doc,
          selection: xK.fromJSON(KK.selection),
          extensions: wK.extensions ? pK.concat([wK.extensions]) : pK
        })
      }
      static create() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          wK = rw.resolve(KK.extensions || [], new Map),
          iK = KK.doc instanceof tK ? KK.doc : tK.of((KK.doc || "").split(wK.staticFacet(dw.lineSeparator) || CK)),
          pK = KK.selection ? KK.selection instanceof xK ? KK.selection : xK.single(KK.selection.anchor, KK.selection.head) : xK.single(0);
        return yK(pK, iK.length), wK.staticFacet(vw) || (pK = pK.asSingle()), new dw(wK, iK, pK, wK.dynamicSlots.map((() => null)), ((KK, wK) => wK.create(KK)), null)
      }
      get tabSize() {
        return this.facet(dw.tabSize)
      }
      get lineBreak() {
        return this.facet(dw.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(Pw)
      }
      phrase(KK) {
        for (var wK = arguments.length, iK = new Array(wK > 1 ? wK - 1 : 0), pK = 1; pK < wK; pK++) iK[pK - 1] = arguments[pK];
        for (let aK of this.facet(dw.phrases))
          if (Object.prototype.hasOwnProperty.call(aK, KK)) {
            KK = aK[KK];
            break
          } return iK.length && (KK = KK.replace(/\$(\$|\d*)/g, ((KK, wK) => {
          if ("$" == wK) return "$";
          let pK = +(wK || 1);
          return !pK || pK > iK.length ? KK : iK[pK - 1]
        }))), KK
      }
      languageDataAt(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          pK = [];
        for (let aK of this.facet(Uw))
          for (let AK of aK(this, wK, iK)) Object.prototype.hasOwnProperty.call(AK, KK) && pK.push(AK[KK]);
        return pK
      }
      charCategorizer(KK) {
        let wK = this.languageDataAt("wordChars", KK);
        return Ow(wK.length ? wK[0] : "")
      }
      wordAt(KK) {
        let {
          text: wK,
          from: iK,
          length: pK
        } = this.doc.lineAt(KK), aK = this.charCategorizer(KK), AK = KK - iK, XK = KK - iK;
        for (; AK > 0;) {
          let KK = HK(wK, AK, !1);
          if (aK(wK.slice(KK, AK)) != Dw.Word) break;
          AK = KK
        }
        for (; XK < pK;) {
          let KK = HK(wK, XK);
          if (aK(wK.slice(XK, KK)) != Dw.Word) break;
          XK = KK
        }
        return AK == XK ? null : xK.range(AK + iK, XK + iK)
      }
    }

    function fw(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        pK = {};
      for (let aK of KK)
        for (let KK of Object.keys(aK)) {
          let wK = aK[KK],
            AK = pK[KK];
          if (void 0 === AK) pK[KK] = wK;
          else if (AK === wK || void 0 === wK);
          else {
            if (!Object.hasOwnProperty.call(iK, KK)) throw new Error("Config merge conflict for field " + KK);
            pK[KK] = iK[KK](AK, wK)
          }
        }
      for (let aK in wK) void 0 === pK[aK] && (pK[aK] = wK[aK]);
      return pK
    }
    dw.allowMultipleSelections = vw, dw.tabSize = SK.define({
      combine: KK => KK.length ? KK[0] : 4
    }), dw.lineSeparator = sw, dw.readOnly = Pw, dw.phrases = SK.define({
      compare(KK, wK) {
        let iK = Object.keys(KK),
          pK = Object.keys(wK);
        return iK.length == pK.length && iK.every((iK => KK[iK] == wK[iK]))
      }
    }), dw.languageData = Uw, dw.changeFilter = jw, dw.transactionFilter = tw, dw.transactionExtender = Rw, Xw.reconfigure = gw.define();
    class ew {
      eq(KK) {
        return this == KK
      }
      range(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK;
        return Fw.create(KK, wK, this)
      }
    }

    function ow(KK, wK) {
      return KK == wK || KK.constructor == wK.constructor && KK.eq(wK)
    }
    ew.prototype.startSide = ew.prototype.endSide = 0, ew.prototype.point = !1, ew.prototype.mapMode = DK.TrackDel;
    class Fw {
      constructor(KK, wK, iK) {
        this.from = KK, this.to = wK, this.value = iK
      }
      static create(KK, wK, iK) {
        return new Fw(KK, wK, iK)
      }
    }

    function Zw(KK, wK) {
      return KK.from - wK.from || KK.value.startSide - wK.value.startSide
    }
    class xw {
      constructor(KK, wK, iK, pK) {
        this.from = KK, this.to = wK, this.value = iK, this.maxPoint = pK
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aK = iK ? this.to : this.from;
        for (let AK = pK, XK = aK.length;;) {
          if (AK == XK) return AK;
          let pK = AK + XK >> 1,
            VK = aK[pK] - KK || (iK ? this.value[pK].endSide : this.value[pK].startSide) - wK;
          if (pK == AK) return VK >= 0 ? AK : XK;
          VK >= 0 ? XK = pK : AK = pK + 1
        }
      }
      between(KK, wK, iK, pK) {
        for (let aK = this.findIndex(wK, -1e9, !0), AK = this.findIndex(iK, 1e9, !1, aK); aK < AK; aK++)
          if (!1 === pK(this.from[aK] + KK, this.to[aK] + KK, this.value[aK])) return !1
      }
      map(KK, wK) {
        let iK = [],
          pK = [],
          aK = [],
          AK = -1,
          XK = -1;
        for (let VK = 0; VK < this.value.length; VK++) {
          let rK, QK, WK = this.value[VK],
            UK = this.from[VK] + KK,
            vK = this.to[VK] + KK;
          if (UK == vK) {
            let KK = wK.mapPos(UK, WK.startSide, WK.mapMode);
            if (null == KK) continue;
            if (rK = QK = KK, WK.startSide != WK.endSide && (QK = wK.mapPos(UK, WK.endSide), QK < rK)) continue
          } else if (rK = wK.mapPos(UK, WK.startSide), QK = wK.mapPos(vK, WK.endSide), rK > QK || rK == QK && WK.startSide > 0 && WK.endSide <= 0) continue;
          (QK - rK || WK.endSide - WK.startSide) < 0 || (AK < 0 && (AK = rK), WK.point && (XK = Math.max(XK, QK - rK)), iK.push(WK), pK.push(rK - AK), aK.push(QK - AK))
        }
        return {
          mapped: iK.length ? new xw(pK, aK, iK, XK) : null,
          pos: AK
        }
      }
    }
    class yw {
      constructor(KK, wK, iK, pK) {
        this.chunkPos = KK, this.chunk = wK, this.nextLayer = iK, this.maxPoint = pK
      }
      static create(KK, wK, iK, pK) {
        return new yw(KK, wK, iK, pK)
      }
      get length() {
        let KK = this.chunk.length - 1;
        return KK < 0 ? 0 : Math.max(this.chunkEnd(KK), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let KK = this.nextLayer.size;
        for (let wK of this.chunk) KK += wK.value.length;
        return KK
      }
      chunkEnd(KK) {
        return this.chunkPos[KK] + this.chunk[KK].length
      }
      update(KK) {
        let {
          add: wK = [],
          sort: iK = !1,
          filterFrom: pK = 0,
          filterTo: aK = this.length
        } = KK, AK = KK.filter;
        if (0 == wK.length && !AK) return this;
        if (iK && (wK = wK.slice().sort(Zw)), this.isEmpty) return wK.length ? yw.of(wK) : this;
        let XK = new mw(this, null, -1).goto(0),
          VK = 0,
          rK = [],
          QK = new zw;
        for (; XK.value || VK < wK.length;)
          if (VK < wK.length && (XK.from - wK[VK].from || XK.startSide - wK[VK].value.startSide) >= 0) {
            let KK = wK[VK++];
            QK.addInner(KK.from, KK.to, KK.value) || rK.push(KK)
          } else 1 == XK.rangeIndex && XK.chunkIndex < this.chunk.length && (VK == wK.length || this.chunkEnd(XK.chunkIndex) < wK[VK].from) && (!AK || pK > this.chunkEnd(XK.chunkIndex) || aK < this.chunkPos[XK.chunkIndex]) && QK.addChunk(this.chunkPos[XK.chunkIndex], this.chunk[XK.chunkIndex]) ? XK.nextChunk() : ((!AK || pK > XK.to || aK < XK.from || AK(XK.from, XK.to, XK.value)) && (QK.addInner(XK.from, XK.to, XK.value) || rK.push(Fw.create(XK.from, XK.to, XK.value))), XK.next());
        return QK.finishInner(this.nextLayer.isEmpty && !rK.length ? yw.empty : this.nextLayer.update({
          add: rK,
          filter: AK,
          filterFrom: pK,
          filterTo: aK
        }))
      }
      map(KK) {
        if (KK.empty || this.isEmpty) return this;
        let wK = [],
          iK = [],
          pK = -1;
        for (let AK = 0; AK < this.chunk.length; AK++) {
          let aK = this.chunkPos[AK],
            XK = this.chunk[AK],
            VK = KK.touchesRange(aK, aK + XK.length);
          if (!1 === VK) pK = Math.max(pK, XK.maxPoint), wK.push(XK), iK.push(KK.mapPos(aK));
          else if (!0 === VK) {
            let {
              mapped: AK,
              pos: VK
            } = XK.map(aK, KK);
            AK && (pK = Math.max(pK, AK.maxPoint), wK.push(AK), iK.push(VK))
          }
        }
        let aK = this.nextLayer.map(KK);
        return 0 == wK.length ? aK : new yw(iK, wK, aK || yw.empty, pK)
      }
      between(KK, wK, iK) {
        if (!this.isEmpty) {
          for (let pK = 0; pK < this.chunk.length; pK++) {
            let aK = this.chunkPos[pK],
              AK = this.chunk[pK];
            if (wK >= aK && KK <= aK + AK.length && !1 === AK.between(aK, KK - aK, wK - aK, iK)) return
          }
          this.nextLayer.between(KK, wK, iK)
        }
      }
      iter() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return Tw.from([this]).goto(KK)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Tw.from(KK).goto(wK)
      }
      static compare(KK, wK, iK, pK) {
        let aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          AK = KK.filter((KK => KK.maxPoint > 0 || !KK.isEmpty && KK.maxPoint >= aK)),
          XK = wK.filter((KK => KK.maxPoint > 0 || !KK.isEmpty && KK.maxPoint >= aK)),
          VK = Sw(AK, XK, iK),
          rK = new Ew(AK, VK, aK),
          QK = new Ew(XK, VK, aK);
        iK.iterGaps(((KK, wK, iK) => kw(rK, KK, QK, wK, iK, pK))), iK.empty && 0 == iK.length && kw(rK, 0, QK, 0, 0, pK)
      }
      static eq(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pK = arguments.length > 3 ? arguments[3] : void 0;
        null == pK && (pK = 999999999);
        let aK = KK.filter((KK => !KK.isEmpty && wK.indexOf(KK) < 0)),
          AK = wK.filter((wK => !wK.isEmpty && KK.indexOf(wK) < 0));
        if (aK.length != AK.length) return !1;
        if (!aK.length) return !0;
        let XK = Sw(aK, AK),
          VK = new Ew(aK, XK, 0).goto(iK),
          rK = new Ew(AK, XK, 0).goto(iK);
        for (;;) {
          if (VK.to != rK.to || !lw(VK.active, rK.active) || VK.point && (!rK.point || !ow(VK.point, rK.point))) return !1;
          if (VK.to > pK) return !0;
          VK.next(), rK.next()
        }
      }
      static spans(KK, wK, iK, pK) {
        let aK = new Ew(KK, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(wK),
          AK = wK,
          XK = aK.openStart;
        for (;;) {
          let KK = Math.min(aK.to, iK);
          if (aK.point) {
            let iK = aK.activeForPoint(aK.to),
              VK = aK.pointFrom < wK ? iK.length + 1 : aK.point.startSide < 0 ? iK.length : Math.min(iK.length, XK);
            pK.point(AK, KK, aK.point, iK, VK, aK.pointRank), XK = Math.min(aK.openEnd(KK), iK.length)
          } else KK > AK && (pK.span(AK, KK, aK.active, XK), XK = aK.openEnd(KK));
          if (aK.to > iK) return XK + (aK.point && aK.to > iK ? 1 : 0);
          AK = aK.to, aK.next()
        }
      }
      static of (KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iK = new zw;
        for (let pK of KK instanceof Fw ? [KK] : wK ? function(KK) {
            if (KK.length > 1)
              for (let wK = KK[0], iK = 1; iK < KK.length; iK++) {
                let pK = KK[iK];
                if (Zw(wK, pK) > 0) return KK.slice().sort(Zw);
                wK = pK
              }
            return KK
          }(KK) : KK) iK.add(pK.from, pK.to, pK.value);
        return iK.finish()
      }
      static join(KK) {
        if (!KK.length) return yw.empty;
        let wK = KK[KK.length - 1];
        for (let iK = KK.length - 2; iK >= 0; iK--)
          for (let pK = KK[iK]; pK != yw.empty; pK = pK.nextLayer) wK = new yw(pK.chunkPos, pK.chunk, wK, Math.max(pK.maxPoint, wK.maxPoint));
        return wK
      }
    }
    yw.empty = new yw([], [], null, -1), yw.empty.nextLayer = yw.empty;
    class zw {
      finishChunk(KK) {
        this.chunks.push(new xw(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, KK && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(KK, wK, iK) {
        this.addInner(KK, wK, iK) || (this.nextLayer || (this.nextLayer = new zw)).add(KK, wK, iK)
      }
      addInner(KK, wK, iK) {
        let pK = KK - this.lastTo || iK.startSide - this.last.endSide;
        if (pK <= 0 && (KK - this.lastFrom || iK.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(pK < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = KK), this.from.push(KK - this.chunkStart), this.to.push(wK - this.chunkStart), this.last = iK, this.lastFrom = KK, this.lastTo = wK, this.value.push(iK), iK.point && (this.maxPoint = Math.max(this.maxPoint, wK - KK)), !0)
      }
      addChunk(KK, wK) {
        if ((KK - this.lastTo || wK.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, wK.maxPoint), this.chunks.push(wK), this.chunkPos.push(KK);
        let iK = wK.value.length - 1;
        return this.last = wK.value[iK], this.lastFrom = wK.from[iK] + KK, this.lastTo = wK.to[iK] + KK, !0
      }
      finish() {
        return this.finishInner(yw.empty)
      }
      finishInner(KK) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return KK;
        let wK = yw.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(KK) : KK, this.setMaxPoint);
        return this.from = null, wK
      }
    }

    function Sw(KK, wK, iK) {
      let pK = new Map;
      for (let AK of KK)
        for (let KK = 0; KK < AK.chunk.length; KK++) AK.chunk[KK].maxPoint <= 0 && pK.set(AK.chunk[KK], AK.chunkPos[KK]);
      let aK = new Set;
      for (let AK of wK)
        for (let KK = 0; KK < AK.chunk.length; KK++) {
          let wK = pK.get(AK.chunk[KK]);
          null == wK || (iK ? iK.mapPos(wK) : wK) != AK.chunkPos[KK] || (null === iK || void 0 === iK ? void 0 : iK.touchesRange(wK, wK + AK.chunk[KK].length)) || aK.add(AK.chunk[KK])
        }
      return aK
    }
    class mw {
      constructor(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = KK, this.skip = wK, this.minPoint = iK, this.rank = pK
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(KK, wK, !1), this
      }
      gotoInner(KK, wK, iK) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let wK = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(wK) || this.layer.chunkEnd(this.chunkIndex) < KK || wK.maxPoint < this.minPoint)) break;
          this.chunkIndex++, iK = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let pK = this.layer.chunk[this.chunkIndex].findIndex(KK - this.layer.chunkPos[this.chunkIndex], wK, !0);
          (!iK || this.rangeIndex < pK) && this.setRangeIndex(pK)
        }
        this.next()
      }
      forward(KK, wK) {
        (this.to - KK || this.endSide - wK) < 0 && this.gotoInner(KK, wK, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let KK = this.layer.chunkPos[this.chunkIndex],
              wK = this.layer.chunk[this.chunkIndex],
              iK = KK + wK.from[this.rangeIndex];
            if (this.from = iK, this.to = KK + wK.to[this.rangeIndex], this.value = wK.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
          }
        }
      }
      setRangeIndex(KK) {
        if (KK == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = KK
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(KK) {
        return this.from - KK.from || this.startSide - KK.startSide || this.rank - KK.rank || this.to - KK.to || this.endSide - KK.endSide
      }
    }
    class Tw {
      constructor(KK) {
        this.heap = KK
      }
      static from(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          pK = [];
        for (let aK = 0; aK < KK.length; aK++)
          for (let AK = KK[aK]; !AK.isEmpty; AK = AK.nextLayer) AK.maxPoint >= iK && pK.push(new mw(AK, wK, iK, aK));
        return 1 == pK.length ? pK[0] : new Tw(pK)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let iK of this.heap) iK.goto(KK, wK);
        for (let iK = this.heap.length >> 1; iK >= 0; iK--) Gw(this.heap, iK);
        return this.next(), this
      }
      forward(KK, wK) {
        for (let iK of this.heap) iK.forward(KK, wK);
        for (let iK = this.heap.length >> 1; iK >= 0; iK--) Gw(this.heap, iK);
        (this.to - KK || this.value.endSide - wK) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let KK = this.heap[0];
          this.from = KK.from, this.to = KK.to, this.value = KK.value, this.rank = KK.rank, KK.value && KK.next(), Gw(this.heap, 0)
        }
      }
    }

    function Gw(KK, wK) {
      for (let iK = KK[wK];;) {
        let pK = 1 + (wK << 1);
        if (pK >= KK.length) break;
        let aK = KK[pK];
        if (pK + 1 < KK.length && aK.compare(KK[pK + 1]) >= 0 && (aK = KK[pK + 1], pK++), iK.compare(aK) < 0) break;
        KK[pK] = iK, KK[wK] = aK, wK = pK
      }
    }
    class Ew {
      constructor(KK, wK, iK) {
        this.minPoint = iK, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = Tw.from(KK, wK, iK)
      }
      goto(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(KK, wK), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = KK, this.endSide = wK, this.openStart = -1, this.next(), this
      }
      forward(KK, wK) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - KK || this.active[this.minActive].endSide - wK) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(KK, wK)
      }
      removeActive(KK) {
        nw(this.active, KK), nw(this.activeTo, KK), nw(this.activeRank, KK), this.minActive = Ki(this.active, this.activeTo)
      }
      addActive(KK) {
        let wK = 0,
          {
            value: iK,
            to: pK,
            rank: aK
          } = this.cursor;
        for (; wK < this.activeRank.length && (aK - this.activeRank[wK] || pK - this.activeTo[wK]) > 0;) wK++;
        Bw(this.active, wK, iK), Bw(this.activeTo, wK, pK), Bw(this.activeRank, wK, aK), KK && Bw(KK, wK, this.cursor.from), this.minActive = Ki(this.active, this.activeTo)
      }
      next() {
        let KK = this.to,
          wK = this.point;
        this.point = null;
        let iK = this.openStart < 0 ? [] : null;
        for (;;) {
          let pK = this.minActive;
          if (pK > -1 && (this.activeTo[pK] - this.cursor.from || this.active[pK].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[pK] > KK) {
              this.to = this.activeTo[pK], this.endSide = this.active[pK].endSide;
              break
            }
            this.removeActive(pK), iK && nw(iK, pK)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > KK) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let KK = this.cursor.value;
              if (KK.point) {
                if (!(wK && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = KK, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = KK.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(iK), this.cursor.next()
            }
          }
        }
        if (iK) {
          this.openStart = 0;
          for (let wK = iK.length - 1; wK >= 0 && iK[wK] < KK; wK--) this.openStart++
        }
      }
      activeForPoint(KK) {
        if (!this.active.length) return this.active;
        let wK = [];
        for (let iK = this.active.length - 1; iK >= 0 && !(this.activeRank[iK] < this.pointRank); iK--)(this.activeTo[iK] > KK || this.activeTo[iK] == KK && this.active[iK].endSide >= this.point.endSide) && wK.push(this.active[iK]);
        return wK.reverse()
      }
      openEnd(KK) {
        let wK = 0;
        for (let iK = this.activeTo.length - 1; iK >= 0 && this.activeTo[iK] > KK; iK--) wK++;
        return wK
      }
    }

    function kw(KK, wK, iK, pK, aK, AK) {
      KK.goto(wK), iK.goto(pK);
      let XK = pK + aK,
        VK = pK,
        rK = pK - wK,
        QK = !!AK.boundChange;
      for (let WK = !1;;) {
        let wK = KK.to + rK - iK.to,
          pK = wK || KK.endSide - iK.endSide,
          aK = pK < 0 ? KK.to + rK : iK.to,
          UK = Math.min(aK, XK);
        if (KK.point || iK.point ? (KK.point && iK.point && ow(KK.point, iK.point) && lw(KK.activeForPoint(KK.to), iK.activeForPoint(iK.to)) || AK.comparePoint(VK, UK, KK.point, iK.point), WK = !1) : (WK && AK.boundChange(VK), UK > VK && !lw(KK.active, iK.active) && AK.compareRange(VK, UK, KK.active, iK.active), QK && UK < XK && (wK || KK.openEnd(aK) != iK.openEnd(aK)) && (WK = !0)), aK > XK) break;
        VK = aK, pK <= 0 && KK.next(), pK >= 0 && iK.next()
      }
    }

    function lw(KK, wK) {
      if (KK.length != wK.length) return !1;
      for (let iK = 0; iK < KK.length; iK++)
        if (KK[iK] != wK[iK] && !ow(KK[iK], wK[iK])) return !1;
      return !0
    }

    function nw(KK, wK) {
      for (let iK = wK, pK = KK.length - 1; iK < pK; iK++) KK[iK] = KK[iK + 1];
      KK.pop()
    }

    function Bw(KK, wK, iK) {
      for (let pK = KK.length - 1; pK >= wK; pK--) KK[pK + 1] = KK[pK];
      KK[wK] = iK
    }

    function Ki(KK, wK) {
      let iK = -1,
        pK = 1e9;
      for (let aK = 0; aK < wK.length; aK++)(wK[aK] - pK || KK[aK].endSide - KK[iK].endSide) < 0 && (iK = aK, pK = wK[aK]);
      return iK
    }

    function wi(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KK.length,
        pK = 0;
      for (let aK = 0; aK < iK && aK < KK.length;) 9 == KK.charCodeAt(aK) ? (pK += wK - pK % wK, aK++) : (pK++, aK = HK(KK, aK));
      return pK
    }

    function ii(KK, wK, iK, pK) {
      for (let aK = 0, AK = 0;;) {
        if (AK >= wK) return aK;
        if (aK == KK.length) break;
        AK += 9 == KK.charCodeAt(aK) ? iK - AK % iK : 1, aK = HK(KK, aK)
      }
      return !0 === pK ? -1 : KK.length
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);