export const id = 352;
export const ids = [352];
export const modules = {
  53995: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => om,
      g: () => RE,
      ChangeSet: () => BE,
      i: () => im,
      m: () => wE,
      o: () => fm,
      s: () => nE,
      v: () => sE,
      x: () => Om,
      E: () => wm,
      B: () => Gm,
      F: () => gm,
      H: () => ym,
      I: () => aE,
      L: () => eE,
      P: () => bm,
      Q: () => zE,
      R: () => SE,
      T: () => Km,
      U: () => mX,
      V: () => jE,
      X: () => XX,
      $: () => QE
    });
    let uE = [],
      OE = [];

    function pE(EE) {
      if (EE < 768) return !1;
      for (let mE = 0, XE = uE.length;;) {
        let pE = mE + XE >> 1;
        if (EE < uE[pE]) XE = pE;
        else {
          if (!(EE >= OE[pE])) return !0;
          mE = pE + 1
        }
        if (mE == XE) return !1
      }
    }

    function lE(EE) {
      return EE >= 127462 && EE <= 127487
    }(() => {
      let EE = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((EE => EE ? parseInt(EE, 36) : 1));
      for (let mE = 0, XE = 0; mE < EE.length; mE++)(mE % 2 ? OE : uE).push(XE += EE[mE])
    })();
    const UE = 8205;

    function DE(EE, mE) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? qE : CE)(EE, mE, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function qE(EE, mE, XE) {
      if (mE == EE.length) return mE;
      mE && cE(EE.charCodeAt(mE)) && LE(EE.charCodeAt(mE - 1)) && mE--;
      let uE = IE(EE, mE);
      for (mE += ME(uE); mE < EE.length;) {
        let OE = IE(EE, mE);
        if (uE == UE || OE == UE || XE && pE(OE)) mE += ME(OE), uE = OE;
        else {
          if (!lE(OE)) break;
          {
            let XE = 0,
              uE = mE - 2;
            for (; uE >= 0 && lE(IE(EE, uE));) XE++, uE -= 2;
            if (XE % 2 == 0) break;
            mE += 2
          }
        }
      }
      return mE
    }

    function CE(EE, mE, XE) {
      for (; mE > 0;) {
        let uE = qE(EE, mE - 2, XE);
        if (uE < mE) return uE;
        mE--
      }
      return 0
    }

    function IE(EE, mE) {
      let XE = EE.charCodeAt(mE);
      if (!LE(XE) || mE + 1 == EE.length) return XE;
      let uE = EE.charCodeAt(mE + 1);
      return cE(uE) ? uE - 56320 + (XE - 55296 << 10) + 65536 : XE
    }

    function cE(EE) {
      return EE >= 56320 && EE < 57344
    }

    function LE(EE) {
      return EE >= 55296 && EE < 56320
    }

    function ME(EE) {
      return EE < 65536 ? 1 : 2
    }
    class eE {
      lineAt(EE) {
        if (EE < 0 || EE > this.length) throw new RangeError(`Invalid position ${EE} in document of length ${this.length}`);
        return this.lineInner(EE, !1, 1, 0)
      }
      line(EE) {
        if (EE < 1 || EE > this.lines) throw new RangeError(`Invalid line number ${EE} in ${this.lines}-line document`);
        return this.lineInner(EE, !0, 1, 0)
      }
      replace(EE, mE, XE) {
        [EE, mE] = hE(this, EE, mE);
        let uE = [];
        return this.decompose(0, EE, uE, 2), XE.length && XE.decompose(0, XE.length, uE, 3), this.decompose(mE, this.length, uE, 1), PE.from(uE, this.length - (mE - EE) + XE.length)
      }
      append(EE) {
        return this.replace(this.length, this.length, EE)
      }
      slice(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [EE, mE] = hE(this, EE, mE);
        let XE = [];
        return this.decompose(EE, mE, XE, 0), PE.from(XE, mE - EE)
      }
      eq(EE) {
        if (EE == this) return !0;
        if (EE.length != this.length || EE.lines != this.lines) return !1;
        let mE = this.scanIdentical(EE, 1),
          XE = this.length - this.scanIdentical(EE, -1),
          uE = new TE(this),
          OE = new TE(EE);
        for (let pE = mE, lE = mE;;) {
          if (uE.next(pE), OE.next(pE), pE = 0, uE.lineBreak != OE.lineBreak || uE.done != OE.done || uE.value != OE.value) return !1;
          if (lE += uE.value.length, uE.done || lE >= XE) return !0
        }
      }
      iter() {
        return new TE(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new yE(this, EE, mE)
      }
      iterLines(EE, mE) {
        let XE;
        if (null == EE) XE = this.iter();
        else {
          null == mE && (mE = this.lines + 1);
          let uE = this.line(EE).from;
          XE = this.iterRange(uE, Math.max(uE, mE == this.lines + 1 ? this.length : mE <= 1 ? 0 : this.line(mE - 1).to))
        }
        return new bE(XE)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let EE = [];
        return this.flatten(EE), EE
      }
      constructor() {}
      static of (EE) {
        if (0 == EE.length) throw new RangeError("A document must have at least one line");
        return 1 != EE.length || EE[0] ? EE.length <= 32 ? new AE(EE) : PE.from(AE.split(EE, [])) : eE.empty
      }
    }
    class AE extends eE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(EE) {
          let mE = -1;
          for (let XE of EE) mE += XE.length + 1;
          return mE
        }(EE);
        super(), this.text = EE, this.length = mE
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(EE, mE, XE, uE) {
        for (let OE = 0;; OE++) {
          let pE = this.text[OE],
            lE = uE + pE.length;
          if ((mE ? XE : lE) >= EE) return new HE(uE, lE, XE, pE);
          uE = lE + 1, XE++
        }
      }
      decompose(EE, mE, XE, uE) {
        let OE = EE <= 0 && mE >= this.length ? this : new AE(JE(this.text, EE, mE), Math.min(mE, this.length) - Math.max(0, EE));
        if (1 & uE) {
          let EE = XE.pop(),
            mE = oE(OE.text, EE.text.slice(), 0, OE.length);
          if (mE.length <= 32) XE.push(new AE(mE, EE.length + OE.length));
          else {
            let EE = mE.length >> 1;
            XE.push(new AE(mE.slice(0, EE)), new AE(mE.slice(EE)))
          }
        } else XE.push(OE)
      }
      replace(EE, mE, XE) {
        if (!(XE instanceof AE)) return super.replace(EE, mE, XE);
        [EE, mE] = hE(this, EE, mE);
        let uE = oE(this.text, oE(XE.text, JE(this.text, 0, EE)), mE),
          OE = this.length + XE.length - (mE - EE);
        return uE.length <= 32 ? new AE(uE, OE) : PE.from(AE.split(uE, []), OE)
      }
      sliceString(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [EE, mE] = hE(this, EE, mE);
        let uE = "";
        for (let OE = 0, pE = 0; OE <= mE && pE < this.text.length; pE++) {
          let lE = this.text[pE],
            UE = OE + lE.length;
          OE > EE && pE && (uE += XE), EE < UE && mE > OE && (uE += lE.slice(Math.max(0, EE - OE), mE - OE)), OE = UE + 1
        }
        return uE
      }
      flatten(EE) {
        for (let mE of this.text) EE.push(mE)
      }
      scanIdentical() {
        return 0
      }
      static split(EE, mE) {
        let XE = [],
          uE = -1;
        for (let OE of EE) XE.push(OE), uE += OE.length + 1, 32 == XE.length && (mE.push(new AE(XE, uE)), XE = [], uE = -1);
        return uE > -1 && mE.push(new AE(XE, uE)), mE
      }
    }
    class PE extends eE {
      constructor(EE, mE) {
        super(), this.children = EE, this.length = mE, this.lines = 0;
        for (let XE of EE) this.lines += XE.lines
      }
      lineInner(EE, mE, XE, uE) {
        for (let OE = 0;; OE++) {
          let pE = this.children[OE],
            lE = uE + pE.length,
            UE = XE + pE.lines - 1;
          if ((mE ? UE : lE) >= EE) return pE.lineInner(EE, mE, XE, uE);
          uE = lE + 1, XE = UE + 1
        }
      }
      decompose(EE, mE, XE, uE) {
        for (let OE = 0, pE = 0; pE <= mE && OE < this.children.length; OE++) {
          let lE = this.children[OE],
            UE = pE + lE.length;
          if (EE <= UE && mE >= pE) {
            let OE = uE & ((pE <= EE ? 1 : 0) | (UE >= mE ? 2 : 0));
            pE >= EE && UE <= mE && !OE ? XE.push(lE) : lE.decompose(EE - pE, mE - pE, XE, OE)
          }
          pE = UE + 1
        }
      }
      replace(EE, mE, XE) {
        if ([EE, mE] = hE(this, EE, mE), XE.lines < this.lines)
          for (let uE = 0, OE = 0; uE < this.children.length; uE++) {
            let pE = this.children[uE],
              lE = OE + pE.length;
            if (EE >= OE && mE <= lE) {
              let UE = pE.replace(EE - OE, mE - OE, XE),
                DE = this.lines - pE.lines + UE.lines;
              if (UE.lines < DE >> 4 && UE.lines > DE >> 6) {
                let OE = this.children.slice();
                return OE[uE] = UE, new PE(OE, this.length - (mE - EE) + XE.length)
              }
              return super.replace(OE, lE, UE)
            }
            OE = lE + 1
          }
        return super.replace(EE, mE, XE)
      }
      sliceString(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [EE, mE] = hE(this, EE, mE);
        let uE = "";
        for (let OE = 0, pE = 0; OE < this.children.length && pE <= mE; OE++) {
          let lE = this.children[OE],
            UE = pE + lE.length;
          pE > EE && OE && (uE += XE), EE < UE && mE > pE && (uE += lE.sliceString(EE - pE, mE - pE, XE)), pE = UE + 1
        }
        return uE
      }
      flatten(EE) {
        for (let mE of this.children) mE.flatten(EE)
      }
      scanIdentical(EE, mE) {
        if (!(EE instanceof PE)) return 0;
        let XE = 0,
          [uE, OE, pE, lE] = mE > 0 ? [0, 0, this.children.length, EE.children.length] : [this.children.length - 1, EE.children.length - 1, -1, -1];
        for (;; uE += mE, OE += mE) {
          if (uE == pE || OE == lE) return XE;
          let UE = this.children[uE],
            DE = EE.children[OE];
          if (UE != DE) return XE + UE.scanIdentical(DE, mE);
          XE += UE.length + 1
        }
      }
      static from(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE.reduce(((EE, mE) => EE + mE.length + 1), -1),
          XE = 0;
        for (let cE of EE) XE += cE.lines;
        if (XE < 32) {
          let XE = [];
          for (let mE of EE) mE.flatten(XE);
          return new AE(XE, mE)
        }
        let uE = Math.max(32, XE >> 5),
          OE = uE << 1,
          pE = uE >> 1,
          lE = [],
          UE = 0,
          DE = -1,
          qE = [];

        function CE(EE) {
          let mE;
          if (EE.lines > OE && EE instanceof PE)
            for (let XE of EE.children) CE(XE);
          else EE.lines > pE && (UE > pE || !UE) ? (IE(), lE.push(EE)) : EE instanceof AE && UE && (mE = qE[qE.length - 1]) instanceof AE && EE.lines + mE.lines <= 32 ? (UE += EE.lines, DE += EE.length + 1, qE[qE.length - 1] = new AE(mE.text.concat(EE.text), mE.length + 1 + EE.length)) : (UE + EE.lines > uE && IE(), UE += EE.lines, DE += EE.length + 1, qE.push(EE))
        }

        function IE() {
          0 != UE && (lE.push(1 == qE.length ? qE[0] : PE.from(qE, DE)), DE = -1, UE = qE.length = 0)
        }
        for (let cE of EE) CE(cE);
        return IE(), 1 == lE.length ? lE[0] : new PE(lE, mE)
      }
    }

    function oE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let OE = 0, pE = 0, lE = !0; pE < EE.length && OE <= uE; pE++) {
        let UE = EE[pE],
          DE = OE + UE.length;
        DE >= XE && (DE > uE && (UE = UE.slice(0, uE - OE)), OE < XE && (UE = UE.slice(XE - OE)), lE ? (mE[mE.length - 1] += UE, lE = !1) : mE.push(UE)), OE = DE + 1
      }
      return mE
    }

    function JE(EE, mE, XE) {
      return oE(EE, [""], mE, XE)
    }
    eE.empty = new AE([""], 0);
    class TE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = mE, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [EE], this.offsets = [mE > 0 ? 1 : (EE instanceof AE ? EE.text.length : EE.children.length) << 1]
      }
      nextInner(EE, mE) {
        for (this.done = this.lineBreak = !1;;) {
          let XE = this.nodes.length - 1,
            uE = this.nodes[XE],
            OE = this.offsets[XE],
            pE = OE >> 1,
            lE = uE instanceof AE ? uE.text.length : uE.children.length;
          if (pE == (mE > 0 ? lE : 0)) {
            if (0 == XE) return this.done = !0, this.value = "", this;
            mE > 0 && this.offsets[XE - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & OE) == (mE > 0 ? 0 : 1)) {
            if (this.offsets[XE] += mE, 0 == EE) return this.lineBreak = !0, this.value = "\n", this;
            EE--
          } else if (uE instanceof AE) {
            let OE = uE.text[pE + (mE < 0 ? -1 : 0)];
            if (this.offsets[XE] += mE, OE.length > Math.max(0, EE)) return this.value = 0 == EE ? OE : mE > 0 ? OE.slice(EE) : OE.slice(0, OE.length - EE), this;
            EE -= OE.length
          } else {
            let OE = uE.children[pE + (mE < 0 ? -1 : 0)];
            EE > OE.length ? (EE -= OE.length, this.offsets[XE] += mE) : (mE < 0 && this.offsets[XE]--, this.nodes.push(OE), this.offsets.push(mE > 0 ? 1 : (OE instanceof AE ? OE.text.length : OE.children.length) << 1))
          }
        }
      }
      next() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return EE < 0 && (this.nextInner(-EE, -this.dir), EE = this.value.length), this.nextInner(EE, this.dir)
      }
    }
    class yE {
      constructor(EE, mE, XE) {
        this.value = "", this.done = !1, this.cursor = new TE(EE, mE > XE ? -1 : 1), this.pos = mE > XE ? EE.length : 0, this.from = Math.min(mE, XE), this.to = Math.max(mE, XE)
      }
      nextInner(EE, mE) {
        if (mE < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        EE += Math.max(0, mE < 0 ? this.pos - this.to : this.from - this.pos);
        let XE = mE < 0 ? this.pos - this.from : this.to - this.pos;
        EE > XE && (EE = XE), XE -= EE;
        let {
          value: uE
        } = this.cursor.next(EE);
        return this.pos += (uE.length + EE) * mE, this.value = uE.length <= XE ? uE : mE < 0 ? uE.slice(uE.length - XE) : uE.slice(0, XE), this.done = !this.value, this
      }
      next() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return EE < 0 ? EE = Math.max(EE, this.from - this.pos) : EE > 0 && (EE = Math.min(EE, this.to - this.pos)), this.nextInner(EE, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class bE {
      constructor(EE) {
        this.inner = EE, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: mE,
            lineBreak: XE,
            value: uE
          } = this.inner.next(EE);
        return mE && this.afterBreak ? (this.value = "", this.afterBreak = !1) : mE ? (this.done = !0, this.value = "") : XE ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = uE, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (eE.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, TE.prototype[Symbol.iterator] = yE.prototype[Symbol.iterator] = bE.prototype[Symbol.iterator] = function() {
      return this
    });
    class HE {
      constructor(EE, mE, XE, uE) {
        this.from = EE, this.to = mE, this.number = XE, this.text = uE
      }
      get length() {
        return this.to - this.from
      }
    }

    function hE(EE, mE, XE) {
      return [mE = Math.max(0, Math.min(EE.length, mE)), Math.max(mE, Math.min(EE.length, XE))]
    }

    function jE(EE, mE) {
      return DE(EE, mE, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function zE(EE, mE) {
      let XE = EE.charCodeAt(mE);
      if (!((uE = XE) >= 55296 && uE < 56320) || mE + 1 == EE.length) return XE;
      var uE;
      let OE = EE.charCodeAt(mE + 1);
      return function(EE) {
        return EE >= 56320 && EE < 57344
      }(OE) ? OE - 56320 + (XE - 55296 << 10) + 65536 : XE
    }

    function QE(EE) {
      return EE <= 65535 ? String.fromCharCode(EE) : (EE -= 65536, String.fromCharCode(55296 + (EE >> 10), 56320 + (1023 & EE)))
    }

    function SE(EE) {
      return EE < 65536 ? 1 : 2
    }
    const iE = /\r\n?|\n/;
    var sE = function(EE) {
      return EE[EE.Simple = 0] = "Simple", EE[EE.TrackDel = 1] = "TrackDel", EE[EE.TrackBefore = 2] = "TrackBefore", EE[EE.TrackAfter = 3] = "TrackAfter", EE
    }(sE || (sE = {}));
    class RE {
      constructor(EE) {
        this.sections = EE
      }
      get length() {
        let EE = 0;
        for (let mE = 0; mE < this.sections.length; mE += 2) EE += this.sections[mE];
        return EE
      }
      get newLength() {
        let EE = 0;
        for (let mE = 0; mE < this.sections.length; mE += 2) {
          let XE = this.sections[mE + 1];
          EE += XE < 0 ? this.sections[mE] : XE
        }
        return EE
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(EE) {
        for (let mE = 0, XE = 0, uE = 0; mE < this.sections.length;) {
          let OE = this.sections[mE++],
            pE = this.sections[mE++];
          pE < 0 ? (EE(XE, uE, OE), uE += OE) : uE += pE, XE += OE
        }
      }
      iterChangedRanges(EE) {
        gE(this, EE, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let EE = [];
        for (let mE = 0; mE < this.sections.length;) {
          let XE = this.sections[mE++],
            uE = this.sections[mE++];
          uE < 0 ? EE.push(XE, uE) : EE.push(uE, XE)
        }
        return new RE(EE)
      }
      composeDesc(EE) {
        return this.empty ? EE : EE.empty ? this : xE(this, EE)
      }
      mapDesc(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return EE.empty ? this : WE(this, EE, mE)
      }
      mapPos(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sE.Simple,
          uE = 0,
          OE = 0;
        for (let pE = 0; pE < this.sections.length;) {
          let lE = this.sections[pE++],
            UE = this.sections[pE++],
            DE = uE + lE;
          if (UE < 0) {
            if (DE > EE) return OE + (EE - uE);
            OE += lE
          } else {
            if (XE != sE.Simple && DE >= EE && (XE == sE.TrackDel && uE < EE && DE > EE || XE == sE.TrackBefore && uE < EE || XE == sE.TrackAfter && DE > EE)) return null;
            if (DE > EE || DE == EE && mE < 0 && !lE) return EE == uE || mE < 0 ? OE : OE + UE;
            OE += UE
          }
          uE = DE
        }
        if (EE > uE) throw new RangeError(`Position ${EE} is out of range for changeset of length ${uE}`);
        return OE
      }
      touchesRange(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE;
        for (let XE = 0, uE = 0; XE < this.sections.length && uE <= mE;) {
          let OE = uE + this.sections[XE++];
          if (this.sections[XE++] >= 0 && uE <= mE && OE >= EE) return !(uE < EE && OE > mE) || "cover";
          uE = OE
        }
        return !1
      }
      toString() {
        let EE = "";
        for (let mE = 0; mE < this.sections.length;) {
          let XE = this.sections[mE++],
            uE = this.sections[mE++];
          EE += (EE ? " " : "") + XE + (uE >= 0 ? ":" + uE : "")
        }
        return EE
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(EE) {
        if (!Array.isArray(EE) || EE.length % 2 || EE.some((EE => "number" != typeof EE))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new RE(EE)
      }
      static create(EE) {
        return new RE(EE)
      }
    }
    class BE extends RE {
      constructor(EE, mE) {
        super(EE), this.inserted = mE
      }
      apply(EE) {
        if (this.length != EE.length) throw new RangeError("Applying change set to a document with the wrong length");
        return gE(this, ((mE, XE, uE, OE, pE) => EE = EE.replace(uE, uE + (XE - mE), pE)), !1), EE
      }
      mapDesc(EE) {
        return WE(this, EE, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(EE) {
        let mE = this.sections.slice(),
          XE = [];
        for (let uE = 0, OE = 0; uE < mE.length; uE += 2) {
          let pE = mE[uE],
            lE = mE[uE + 1];
          if (lE >= 0) {
            mE[uE] = lE, mE[uE + 1] = pE;
            let UE = uE >> 1;
            for (; XE.length < UE;) XE.push(eE.empty);
            XE.push(pE ? EE.slice(OE, OE + pE) : eE.empty)
          }
          OE += pE
        }
        return new BE(mE, XE)
      }
      compose(EE) {
        return this.empty ? EE : EE.empty ? this : xE(this, EE, !0)
      }
      map(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return EE.empty ? this : WE(this, EE, mE, !0)
      }
      iterChanges(EE) {
        gE(this, EE, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return RE.create(this.sections)
      }
      filter(EE) {
        let mE = [],
          XE = [],
          uE = [],
          OE = new NE(this);
        EE: for (let pE = 0, lE = 0;;) {
          let UE = pE == EE.length ? 1e9 : EE[pE++];
          for (; lE < UE || lE == UE && 0 == OE.len;) {
            if (OE.done) break EE;
            let EE = Math.min(OE.len, UE - lE);
            fE(uE, EE, -1);
            let pE = -1 == OE.ins ? -1 : 0 == OE.off ? OE.ins : 0;
            fE(mE, EE, pE), pE > 0 && KE(XE, mE, OE.text), OE.forward(EE), lE += EE
          }
          let DE = EE[pE++];
          for (; lE < DE;) {
            if (OE.done) break EE;
            let EE = Math.min(OE.len, DE - lE);
            fE(mE, EE, -1), fE(uE, EE, -1 == OE.ins ? -1 : 0 == OE.off ? OE.ins : 0), OE.forward(EE), lE += EE
          }
        }
        return {
          changes: new BE(mE, XE),
          filtered: RE.create(uE)
        }
      }
      toJSON() {
        let EE = [];
        for (let mE = 0; mE < this.sections.length; mE += 2) {
          let XE = this.sections[mE],
            uE = this.sections[mE + 1];
          uE < 0 ? EE.push(XE) : 0 == uE ? EE.push([XE]) : EE.push([XE].concat(this.inserted[mE >> 1].toJSON()))
        }
        return EE
      }
      static of (EE, mE, XE) {
        let uE = [],
          OE = [],
          pE = 0,
          lE = null;

        function UE() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !uE.length) return;
          pE < mE && fE(uE, mE - pE, -1);
          let EE = new BE(uE, OE);
          lE = lE ? lE.compose(EE.map(lE)) : EE, uE = [], OE = [], pE = 0
        }
        return function EE(DE) {
          if (Array.isArray(DE))
            for (let mE of DE) EE(mE);
          else if (DE instanceof BE) {
            if (DE.length != mE) throw new RangeError(`Mismatched change set length (got ${DE.length}, expected ${mE})`);
            UE(), lE = lE ? lE.compose(DE.map(lE)) : DE
          } else {
            let {
              from: EE,
              to: lE = EE,
              insert: qE
            } = DE;
            if (EE > lE || EE < 0 || lE > mE) throw new RangeError(`Invalid change range ${EE} to ${lE} (in doc of length ${mE})`);
            let CE = qE ? "string" == typeof qE ? eE.of(qE.split(XE || iE)) : qE : eE.empty,
              IE = CE.length;
            if (EE == lE && 0 == IE) return;
            EE < pE && UE(), EE > pE && fE(uE, EE - pE, -1), fE(uE, lE - EE, IE), KE(OE, uE, CE), pE = lE
          }
        }(EE), UE(!lE), lE
      }
      static empty(EE) {
        return new BE(EE ? [EE, -1] : [], [])
      }
      static fromJSON(EE) {
        if (!Array.isArray(EE)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let mE = [],
          XE = [];
        for (let uE = 0; uE < EE.length; uE++) {
          let OE = EE[uE];
          if ("number" == typeof OE) mE.push(OE, -1);
          else {
            if (!Array.isArray(OE) || "number" != typeof OE[0] || OE.some(((EE, mE) => mE && "string" != typeof EE))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == OE.length) mE.push(OE[0], 0);
            else {
              for (; XE.length < uE;) XE.push(eE.empty);
              XE[uE] = eE.of(OE.slice(1)), mE.push(OE[0], XE[uE].length)
            }
          }
        }
        return new BE(mE, XE)
      }
      static createSet(EE, mE) {
        return new BE(EE, mE)
      }
    }

    function fE(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == mE && XE <= 0) return;
      let OE = EE.length - 2;
      OE >= 0 && XE <= 0 && XE == EE[OE + 1] ? EE[OE] += mE : OE >= 0 && 0 == mE && 0 == EE[OE] ? EE[OE + 1] += XE : uE ? (EE[OE] += mE, EE[OE + 1] += XE) : EE.push(mE, XE)
    }

    function KE(EE, mE, XE) {
      if (0 == XE.length) return;
      let uE = mE.length - 2 >> 1;
      if (uE < EE.length) EE[EE.length - 1] = EE[EE.length - 1].append(XE);
      else {
        for (; EE.length < uE;) EE.push(eE.empty);
        EE.push(XE)
      }
    }

    function gE(EE, mE, XE) {
      let uE = EE.inserted;
      for (let OE = 0, pE = 0, lE = 0; lE < EE.sections.length;) {
        let UE = EE.sections[lE++],
          DE = EE.sections[lE++];
        if (DE < 0) OE += UE, pE += UE;
        else {
          let qE = OE,
            CE = pE,
            IE = eE.empty;
          for (; qE += UE, CE += DE, DE && uE && (IE = IE.append(uE[lE - 2 >> 1])), !(XE || lE == EE.sections.length || EE.sections[lE + 1] < 0);) UE = EE.sections[lE++], DE = EE.sections[lE++];
          mE(OE, qE, pE, CE, IE), OE = qE, pE = CE
        }
      }
    }

    function WE(EE, mE, XE) {
      let uE = [],
        OE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        pE = new NE(EE),
        lE = new NE(mE),
        UE = 0;
      for (let DE = -1;;) {
        if (++UE > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (pE.done && lE.len || lE.done && pE.len) throw new Error("Mismatched change set lengths");
        if (-1 == pE.ins && -1 == lE.ins) {
          let EE = Math.min(pE.len, lE.len);
          fE(uE, EE, -1), pE.forward(EE), lE.forward(EE)
        } else if (lE.ins >= 0 && (pE.ins < 0 || DE == pE.i || 0 == pE.off && (lE.len < pE.len || lE.len == pE.len && !XE))) {
          let EE = lE.len;
          for (fE(uE, lE.ins, -1); EE;) {
            if (++UE > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let mE = Math.min(pE.len, EE);
            pE.ins >= 0 && DE < pE.i && pE.len <= mE && (fE(uE, 0, pE.ins), OE && KE(OE, uE, pE.text), DE = pE.i), pE.forward(mE), EE -= mE
          }
          lE.next()
        } else {
          if (!(pE.ins >= 0)) {
            if (pE.done && lE.done) return OE ? BE.createSet(uE, OE) : RE.create(uE);
            throw new Error("Mismatched change set lengths")
          } {
            let EE = 0,
              mE = pE.len;
            for (; mE;) {
              if (++UE > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == lE.ins) {
                let XE = Math.min(mE, lE.len);
                EE += XE, mE -= XE, lE.forward(XE)
              } else {
                if (!(0 == lE.ins && lE.len < mE)) break;
                mE -= lE.len, lE.next()
              }
            }
            fE(uE, EE, DE < pE.i ? pE.ins : 0), OE && DE < pE.i && KE(OE, uE, pE.text), DE = pE.i, pE.forward(pE.len - mE)
          }
        }
      }
    }

    function xE(EE, mE) {
      let XE = [],
        uE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        OE = new NE(EE),
        pE = new NE(mE),
        lE = 0;
      for (let UE = !1;;) {
        if (++lE > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (OE.done && pE.done) return uE ? BE.createSet(XE, uE) : RE.create(XE);
        if (0 == OE.ins) fE(XE, OE.len, 0, UE), OE.next();
        else if (0 != pE.len || pE.done) {
          if (OE.done || pE.done) throw new Error("Mismatched change set lengths");
          {
            let EE = Math.min(OE.len2, pE.len),
              mE = XE.length;
            if (-1 == OE.ins) {
              let mE = -1 == pE.ins ? -1 : pE.off ? 0 : pE.ins;
              fE(XE, EE, mE, UE), uE && mE && KE(uE, XE, pE.text)
            } else - 1 == pE.ins ? (fE(XE, OE.off ? 0 : OE.len, EE, UE), uE && KE(uE, XE, OE.textBit(EE))) : (fE(XE, OE.off ? 0 : OE.len, pE.off ? 0 : pE.ins, UE), uE && !pE.off && KE(uE, XE, pE.text));
            UE = (OE.ins > EE || pE.ins >= 0 && pE.len > EE) && (UE || XE.length > mE), OE.forward2(EE), pE.forward(EE)
          }
        } else fE(XE, 0, pE.ins, UE), uE && KE(uE, XE, pE.text), pE.next()
      }
    }
    class NE {
      constructor(EE) {
        this.set = EE, this.i = 0, this.next()
      }
      next() {
        let {
          sections: EE
        } = this.set;
        this.i < EE.length ? (this.len = EE[this.i++], this.ins = EE[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: EE
        } = this.set, mE = this.i - 2 >> 1;
        return mE >= EE.length ? eE.empty : EE[mE]
      }
      textBit(EE) {
        let {
          inserted: mE
        } = this.set, XE = this.i - 2 >> 1;
        return XE >= mE.length && !EE ? eE.empty : mE[XE].slice(this.off, null == EE ? void 0 : this.off + EE)
      }
      forward(EE) {
        EE == this.len ? this.next() : (this.len -= EE, this.off += EE)
      }
      forward2(EE) {
        -1 == this.ins ? this.forward(EE) : EE == this.ins ? this.next() : (this.ins -= EE, this.off += EE)
      }
    }
    class FE {
      constructor(EE, mE, XE) {
        this.from = EE, this.to = mE, this.flags = XE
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
        let EE = 7 & this.flags;
        return 7 == EE ? null : EE
      }
      get goalColumn() {
        let EE = this.flags >> 6;
        return 16777215 == EE ? void 0 : EE
      }
      map(EE) {
        let mE, XE, uE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? mE = XE = EE.mapPos(this.from, uE) : (mE = EE.mapPos(this.from, 1), XE = EE.mapPos(this.to, -1)), mE == this.from && XE == this.to ? this : new FE(mE, XE, this.flags)
      }
      extend(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE,
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (EE <= this.anchor && mE >= this.anchor) return wE.range(EE, mE, void 0, void 0, XE);
        let uE = Math.abs(EE - this.anchor) > Math.abs(mE - this.anchor) ? EE : mE;
        return wE.range(this.anchor, uE, void 0, void 0, XE)
      }
      eq(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == EE.anchor && this.head == EE.head && this.goalColumn == EE.goalColumn && (!mE || !this.empty || this.assoc == EE.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(EE) {
        if (!EE || "number" != typeof EE.anchor || "number" != typeof EE.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return wE.range(EE.anchor, EE.head)
      }
      static create(EE, mE, XE) {
        return new FE(EE, mE, XE)
      }
    }
    class wE {
      constructor(EE, mE) {
        this.Dc = EE, this.mainIndex = mE
      }
      map(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return EE.empty ? this : wE.create(this.Dc.map((XE => XE.map(EE, mE))), this.mainIndex)
      }
      eq(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.Dc.length != EE.Dc.length || this.mainIndex != EE.mainIndex) return !1;
        for (let XE = 0; XE < this.Dc.length; XE++)
          if (!this.Dc[XE].eq(EE.Dc[XE], mE)) return !1;
        return !0
      }
      get main() {
        return this.Dc[this.mainIndex]
      }
      asSingle() {
        return 1 == this.Dc.length ? this : new wE([this.main], 0)
      }
      addRange(EE) {
        let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return wE.create([EE].concat(this.Dc), mE ? 0 : this.mainIndex + 1)
      }
      replaceRange(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          XE = this.Dc.slice();
        return XE[mE] = EE, wE.create(XE, this.mainIndex)
      }
      toJSON() {
        return {
          Dc: this.Dc.map((EE => EE.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(EE) {
        if (!EE || !Array.isArray(EE.Dc) || "number" != typeof EE.main || EE.main >= EE.Dc.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new wE(EE.Dc.map((EE => FE.fromJSON(EE))), EE.main)
      }
      static single(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE;
        return new wE([wE.range(EE, mE)], 0)
      }
      static create(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == EE.length) throw new RangeError("A selection needs at least one range");
        for (let XE = 0, uE = 0; uE < EE.length; uE++) {
          let OE = EE[uE];
          if (OE.empty ? OE.from <= XE : OE.from < XE) return wE.normalized(EE.slice(), mE);
          XE = OE.to
        }
        return new wE(EE, mE)
      }
      static cursor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          XE = arguments.length > 2 ? arguments[2] : void 0,
          uE = arguments.length > 3 ? arguments[3] : void 0;
        return FE.create(EE, EE, (0 == mE ? 0 : mE < 0 ? 8 : 16) | (null == XE ? 7 : Math.min(6, XE)) | (null !== uE && void 0 !== uE ? uE : 16777215) << 6)
      }
      static range(EE, mE, XE, uE, OE) {
        let pE = (null !== XE && void 0 !== XE ? XE : 16777215) << 6 | (null == uE ? 7 : Math.min(6, uE));
        return OE || EE == mE || (OE = mE < EE ? 1 : -1), mE < EE ? FE.create(mE, EE, 48 | pE) : FE.create(EE, mE, (OE ? OE < 0 ? 8 : 16 : 0) | pE)
      }
      static normalized(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          XE = EE[mE];
        EE.sort(((EE, mE) => EE.from - mE.from)), mE = EE.indexOf(XE);
        for (let uE = 1; uE < EE.length; uE++) {
          let XE = EE[uE],
            OE = EE[uE - 1];
          if (XE.empty ? XE.from <= OE.to : XE.from < OE.to) {
            let pE = OE.from,
              lE = Math.max(XE.to, OE.to);
            uE <= mE && mE--, EE.splice(--uE, 2, XE.anchor > XE.head ? wE.range(lE, pE) : wE.range(pE, lE))
          }
        }
        return new wE(EE, mE)
      }
    }

    function GE(EE, mE) {
      for (let XE of EE.Dc)
        if (XE.to > mE) throw new RangeError("Selection points outside of document")
    }
    let vE = 0;
    class nE {
      constructor(EE, mE, XE, uE, OE) {
        this.combine = EE, this.compareInput = mE, this.compare = XE, this.isStatic = uE, this.id = vE++, this.default = EE([]), this.extensions = "function" == typeof OE ? OE(this) : OE
      }
      get reader() {
        return this
      }
      static define() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new nE(EE.combine || (EE => EE), EE.compareInput || ((EE, mE) => EE === mE), EE.compare || (EE.combine ? (EE, mE) => EE === mE : VE), !!EE.static, EE.enables)
      }
      of(EE) {
        return new YE([], this, 0, EE)
      }
      compute(EE, mE) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new YE(EE, this, 1, mE)
      }
      computeN(EE, mE) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new YE(EE, this, 2, mE)
      }
      from(EE, mE) {
        return mE || (mE = EE => EE), this.compute([EE], (XE => mE(XE.field(EE))))
      }
    }

    function VE(EE, mE) {
      return EE == mE || EE.length == mE.length && EE.every(((EE, XE) => EE === mE[XE]))
    }
    class YE {
      constructor(EE, mE, XE, uE) {
        this.dependencies = EE, this.facet = mE, this.type = XE, this.value = uE, this.id = vE++
      }
      dynamicSlot(EE) {
        var mE;
        let XE = this.value,
          uE = this.facet.compareInput,
          OE = this.id,
          pE = EE[OE] >> 1,
          lE = 2 == this.type,
          UE = !1,
          DE = !1,
          qE = [];
        for (let CE of this.dependencies) "doc" == CE ? UE = !0 : "selection" == CE ? DE = !0 : 0 == (1 & (null !== (mE = EE[CE.id]) && void 0 !== mE ? mE : 1)) && qE.push(EE[CE.id]);
        return {
          create: EE => (EE.values[pE] = XE(EE), 1),
          update(EE, mE) {
            if (UE && mE.docChanged || DE && (mE.docChanged || mE.selection) || rE(EE, qE)) {
              let mE = XE(EE);
              if (lE ? !kE(mE, EE.values[pE], uE) : !uE(mE, EE.values[pE])) return EE.values[pE] = mE, 1
            }
            return 0
          },
          reconfigure: (EE, mE) => {
            let UE, DE = mE.config.address[OE];
            if (null != DE) {
              let OE = Cm(mE, DE);
              if (this.dependencies.every((XE => XE instanceof nE ? mE.facet(XE) === EE.facet(XE) : !(XE instanceof aE) || mE.field(XE, !1) == EE.field(XE, !1))) || (lE ? kE(UE = XE(EE), OE, uE) : uE(UE = XE(EE), OE))) return EE.values[pE] = OE, 0
            } else UE = XE(EE);
            return EE.values[pE] = UE, 1
          }
        }
      }
    }

    function kE(EE, mE, XE) {
      if (EE.length != mE.length) return !1;
      for (let uE = 0; uE < EE.length; uE++)
        if (!XE(EE[uE], mE[uE])) return !1;
      return !0
    }

    function rE(EE, mE) {
      let XE = !1;
      for (let uE of mE) 1 & qm(EE, uE) && (XE = !0);
      return XE
    }

    function ZE(EE, mE, XE) {
      let uE = XE.map((mE => EE[mE.id])),
        OE = XE.map((EE => EE.type)),
        pE = uE.filter((EE => !(1 & EE))),
        lE = EE[mE.id] >> 1;

      function UE(EE) {
        let XE = [];
        for (let mE = 0; mE < uE.length; mE++) {
          let pE = Cm(EE, uE[mE]);
          if (2 == OE[mE])
            for (let EE of pE) XE.push(EE);
          else XE.push(pE)
        }
        return mE.combine(XE)
      }
      return {
        create(EE) {
          for (let mE of uE) qm(EE, mE);
          return EE.values[lE] = UE(EE), 1
        },
        update(EE, XE) {
          if (!rE(EE, pE)) return 0;
          let uE = UE(EE);
          return mE.compare(uE, EE.values[lE]) ? 0 : (EE.values[lE] = uE, 1)
        },
        reconfigure(EE, OE) {
          let pE = rE(EE, uE),
            DE = OE.config.facets[mE.id],
            qE = OE.facet(mE);
          if (DE && !pE && VE(XE, DE)) return EE.values[lE] = qE, 0;
          let CE = UE(EE);
          return mE.compare(CE, qE) ? (EE.values[lE] = qE, 0) : (EE.values[lE] = CE, 1)
        }
      }
    }
    const dE = nE.define({
      static: !0
    });
    class aE {
      constructor(EE, mE, XE, uE, OE) {
        this.id = EE, this.createF = mE, this.updateF = XE, this.compareF = uE, this.spec = OE, this.provides = void 0
      }
      static define(EE) {
        let mE = new aE(vE++, EE.create, EE.update, EE.compare || ((EE, mE) => EE === mE), EE);
        return EE.provide && (mE.provides = EE.provide(mE)), mE
      }
      create(EE) {
        let mE = EE.facet(dE).find((EE => EE.field == this));
        return ((null === mE || void 0 === mE ? void 0 : mE.create) || this.createF)(EE)
      }
      slot(EE) {
        let mE = EE[this.id] >> 1;
        return {
          create: EE => (EE.values[mE] = this.create(EE), 1),
          update: (EE, XE) => {
            let uE = EE.values[mE],
              OE = this.updateF(uE, XE);
            return this.compareF(uE, OE) ? 0 : (EE.values[mE] = OE, 1)
          },
          reconfigure: (EE, XE) => {
            let uE, OE = EE.facet(dE),
              pE = XE.facet(dE);
            return (uE = OE.find((EE => EE.field == this))) && uE != pE.find((EE => EE.field == this)) ? (EE.values[mE] = uE.create(EE), 1) : null != XE.config.address[this.id] ? (EE.values[mE] = XE.field(this), 0) : (EE.values[mE] = this.create(EE), 1)
          }
        }
      }
      init(EE) {
        return [this, dE.of({
          field: this,
          create: EE
        })]
      }
      get extension() {
        return this
      }
    }
    const tE = 4,
      Em = 3,
      mm = 2,
      Xm = 1;

    function um(EE) {
      return mE => new pm(mE, EE)
    }
    const Om = {
      highest: um(0),
      high: um(Xm),
      default: um(mm),
      low: um(Em),
      lowest: um(tE)
    };
    class pm {
      constructor(EE, mE) {
        this.inner = EE, this.prec = mE
      }
    }
    class lm {
      of(EE) {
        return new Um(this, EE)
      }
      reconfigure(EE) {
        return lm.reconfigure.of({
          compartment: this,
          extension: EE
        })
      }
      get(EE) {
        return EE.config.compartments.get(this)
      }
    }
    class Um {
      constructor(EE, mE) {
        this.compartment = EE, this.inner = mE
      }
    }
    class Dm {
      constructor(EE, mE, XE, uE, OE, pE) {
        for (this.base = EE, this.compartments = mE, this.dynamicSlots = XE, this.address = uE, this.staticValues = OE, this.facets = pE, this.statusTemplate = []; this.statusTemplate.length < XE.length;) this.statusTemplate.push(0)
      }
      staticFacet(EE) {
        let mE = this.address[EE.id];
        return null == mE ? EE.default : this.staticValues[mE >> 1]
      }
      static resolve(EE, mE, XE) {
        let uE = [],
          OE = Object.create(null),
          pE = new Map;
        for (let IE of function(EE, mE, XE) {
            let uE = [
                [],
                [],
                [],
                [],
                []
              ],
              OE = new Map;

            function pE(EE, lE) {
              let UE = OE.get(EE);
              if (null != UE) {
                if (UE <= lE) return;
                let mE = uE[UE].indexOf(EE);
                mE > -1 && uE[UE].splice(mE, 1), EE instanceof Um && XE.delete(EE.compartment)
              }
              if (OE.set(EE, lE), Array.isArray(EE))
                for (let mE of EE) pE(mE, lE);
              else if (EE instanceof Um) {
                if (XE.has(EE.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let uE = mE.get(EE.compartment) || EE.inner;
                XE.set(EE.compartment, uE), pE(uE, lE)
              } else if (EE instanceof pm) pE(EE.inner, EE.prec);
              else if (EE instanceof aE) uE[lE].push(EE), EE.provides && pE(EE.provides, lE);
              else if (EE instanceof YE) uE[lE].push(EE), EE.facet.extensions && pE(EE.facet.extensions, mm);
              else {
                let mE = EE.extension;
                if (!mE) throw new Error(`Unrecognized extension value in extension set (${EE}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                pE(mE, lE)
              }
            }
            return pE(EE, mm), uE.reduce(((EE, mE) => EE.concat(mE)))
          }(EE, mE, pE)) IE instanceof aE ? uE.push(IE) : (OE[IE.facet.id] || (OE[IE.facet.id] = [])).push(IE);
        let lE = Object.create(null),
          UE = [],
          DE = [];
        for (let IE of uE) lE[IE.id] = DE.length << 1, DE.push((EE => IE.slot(EE)));
        let qE = null === XE || void 0 === XE ? void 0 : XE.config.facets;
        for (let IE in OE) {
          let EE = OE[IE],
            mE = EE[0].facet,
            uE = qE && qE[IE] || [];
          if (EE.every((EE => 0 == EE.type)))
            if (lE[mE.id] = UE.length << 1 | 1, VE(uE, EE)) UE.push(XE.facet(mE));
            else {
              let uE = mE.combine(EE.map((EE => EE.value)));
              UE.push(XE && mE.compare(uE, XE.facet(mE)) ? XE.facet(mE) : uE)
            }
          else {
            for (let mE of EE) 0 == mE.type ? (lE[mE.id] = UE.length << 1 | 1, UE.push(mE.value)) : (lE[mE.id] = DE.length << 1, DE.push((EE => mE.dynamicSlot(EE))));
            lE[mE.id] = DE.length << 1, DE.push((XE => ZE(XE, mE, EE)))
          }
        }
        let CE = DE.map((EE => EE(lE)));
        return new Dm(EE, pE, CE, lE, UE, OE)
      }
    }

    function qm(EE, mE) {
      if (1 & mE) return 2;
      let XE = mE >> 1,
        uE = EE.status[XE];
      if (4 == uE) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & uE) return uE;
      EE.status[XE] = 4;
      let OE = EE.computeSlot(EE, EE.config.dynamicSlots[XE]);
      return EE.status[XE] = 2 | OE
    }

    function Cm(EE, mE) {
      return 1 & mE ? EE.config.staticValues[mE >> 1] : EE.values[mE >> 1]
    }
    const Im = nE.define(),
      cm = nE.define({
        combine: EE => EE.some((EE => EE)),
        static: !0
      }),
      Lm = nE.define({
        combine: EE => EE.length ? EE[0] : void 0,
        static: !0
      }),
      Mm = nE.define(),
      em = nE.define(),
      Am = nE.define(),
      Pm = nE.define({
        combine: EE => !!EE.length && EE[0]
      });
    class om {
      constructor(EE, mE) {
        this.type = EE, this.value = mE
      }
      static define() {
        return new Jm
      }
    }
    class Jm {
      of(EE) {
        return new om(this, EE)
      }
    }
    class Tm {
      constructor(EE) {
        this.map = EE
      }
      of(EE) {
        return new ym(this, EE)
      }
    }
    class ym {
      constructor(EE, mE) {
        this.type = EE, this.value = mE
      }
      map(EE) {
        let mE = this.type.map(this.value, EE);
        return void 0 === mE ? void 0 : mE == this.value ? this : new ym(this.type, mE)
      }
      is(EE) {
        return this.type == EE
      }
      static define() {
        return new Tm((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (EE => EE))
      }
      static mapEffects(EE, mE) {
        if (!EE.length) return EE;
        let XE = [];
        for (let uE of EE) {
          let EE = uE.map(mE);
          EE && XE.push(EE)
        }
        return XE
      }
    }
    ym.reconfigure = ym.define(), ym.appendConfig = ym.define();
    class bm {
      constructor(EE, mE, XE, uE, OE, pE) {
        this.startState = EE, this.changes = mE, this.selection = XE, this.effects = uE, this.annotations = OE, this.scrollIntoView = pE, this._doc = null, this._state = null, XE && GE(XE, mE.newLength), OE.some((EE => EE.type == bm.time)) || (this.annotations = OE.concat(bm.time.of(Date.now())))
      }
      static create(EE, mE, XE, uE, OE, pE) {
        return new bm(EE, mE, XE, uE, OE, pE)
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
      annotation(EE) {
        for (let mE of this.annotations)
          if (mE.type == EE) return mE.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(EE) {
        let mE = this.annotation(bm.userEvent);
        return !(!mE || !(mE == EE || mE.length > EE.length && mE.slice(0, EE.length) == EE && "." == mE[EE.length]))
      }
    }

    function Hm(EE, mE) {
      let XE = [];
      for (let uE = 0, OE = 0;;) {
        let pE, lE;
        if (uE < EE.length && (OE == mE.length || mE[OE] >= EE[uE])) pE = EE[uE++], lE = EE[uE++];
        else {
          if (!(OE < mE.length)) return XE;
          pE = mE[OE++], lE = mE[OE++]
        }!XE.length || XE[XE.length - 1] < pE ? XE.push(pE, lE) : XE[XE.length - 1] < lE && (XE[XE.length - 1] = lE)
      }
    }

    function hm(EE, mE, XE) {
      var uE;
      let OE, pE, lE;
      return XE ? (OE = mE.changes, pE = BE.empty(mE.changes.length), lE = EE.changes.compose(mE.changes)) : (OE = mE.changes.map(EE.changes), pE = EE.changes.mapDesc(mE.changes, !0), lE = EE.changes.compose(OE)), {
        changes: lE,
        selection: mE.selection ? mE.selection.map(pE) : null === (uE = EE.selection) || void 0 === uE ? void 0 : uE.map(OE),
        effects: ym.mapEffects(EE.effects, OE).concat(ym.mapEffects(mE.effects, pE)),
        annotations: EE.annotations.length ? EE.annotations.concat(mE.annotations) : mE.annotations,
        scrollIntoView: EE.scrollIntoView || mE.scrollIntoView
      }
    }

    function jm(EE, mE, XE) {
      let uE = mE.selection,
        OE = Sm(mE.annotations);
      return mE.userEvent && (OE = OE.concat(bm.userEvent.of(mE.userEvent))), {
        changes: mE.changes instanceof BE ? mE.changes : BE.of(mE.changes || [], XE, EE.facet(Lm)),
        selection: uE && (uE instanceof wE ? uE : wE.single(uE.anchor, uE.head)),
        effects: Sm(mE.effects),
        annotations: OE,
        scrollIntoView: !!mE.scrollIntoView
      }
    }

    function zm(EE, mE, XE) {
      let uE = jm(EE, mE.length ? mE[0] : {}, EE.doc.length);
      mE.length && !1 === mE[0].filter && (XE = !1);
      for (let pE = 1; pE < mE.length; pE++) {
        !1 === mE[pE].filter && (XE = !1);
        let OE = !!mE[pE].sequential;
        uE = hm(uE, jm(EE, mE[pE], OE ? uE.changes.newLength : EE.doc.length), OE)
      }
      let OE = bm.create(EE, uE.changes, uE.selection, uE.effects, uE.annotations, uE.scrollIntoView);
      return function(EE) {
        let mE = EE.startState,
          XE = mE.facet(Am),
          uE = EE;
        for (let OE = XE.length - 1; OE >= 0; OE--) {
          let pE = XE[OE](EE);
          pE && Object.keys(pE).length && (uE = hm(uE, jm(mE, pE, EE.changes.newLength), !0))
        }
        return uE == EE ? EE : bm.create(mE, EE.changes, EE.selection, uE.effects, uE.annotations, uE.scrollIntoView)
      }(XE ? function(EE) {
        let mE = EE.startState,
          XE = !0;
        for (let OE of mE.facet(Mm)) {
          let mE = OE(EE);
          if (!1 === mE) {
            XE = !1;
            break
          }
          Array.isArray(mE) && (XE = !0 === XE ? mE : Hm(XE, mE))
        }
        if (!0 !== XE) {
          let uE, OE;
          if (!1 === XE) OE = EE.changes.invertedDesc, uE = BE.empty(mE.doc.length);
          else {
            let mE = EE.changes.filter(XE);
            uE = mE.changes, OE = mE.filtered.mapDesc(mE.changes).invertedDesc
          }
          EE = bm.create(mE, uE, EE.selection && EE.selection.map(OE), ym.mapEffects(EE.effects, OE), EE.annotations, EE.scrollIntoView)
        }
        let uE = mE.facet(em);
        for (let OE = uE.length - 1; OE >= 0; OE--) {
          let XE = uE[OE](EE);
          EE = XE instanceof bm ? XE : Array.isArray(XE) && 1 == XE.length && XE[0] instanceof bm ? XE[0] : zm(mE, Sm(XE), !1)
        }
        return EE
      }(OE) : OE)
    }
    bm.time = om.define(), bm.userEvent = om.define(), bm.addToHistory = om.define(), bm.remote = om.define();
    const Qm = [];

    function Sm(EE) {
      return null == EE ? Qm : Array.isArray(EE) ? EE : [EE]
    }
    var im = function(EE) {
      return EE[EE.Word = 0] = "Word", EE[EE.Space = 1] = "Space", EE[EE.Other = 2] = "Other", EE
    }(im || (im = {}));
    const sm = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let Rm;
    try {
      Rm = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (uX) {}

    function Bm(EE) {
      return mE => {
        if (!/\S/.test(mE)) return im.Space;
        if (function(EE) {
            if (Rm) return Rm.test(EE);
            for (let mE = 0; mE < EE.length; mE++) {
              let XE = EE[mE];
              if (/\w/.test(XE) || XE > "\x80" && (XE.toUpperCase() != XE.toLowerCase() || sm.test(XE))) return !0
            }
            return !1
          }(mE)) return im.Word;
        for (let XE = 0; XE < EE.length; XE++)
          if (mE.indexOf(EE[XE]) > -1) return im.Word;
        return im.Other
      }
    }
    class fm {
      constructor(EE, mE, XE, uE, OE, pE) {
        this.config = EE, this.doc = mE, this.selection = XE, this.values = uE, this.status = EE.statusTemplate.slice(), this.computeSlot = OE, pE && (pE._state = this);
        for (let lE = 0; lE < this.config.dynamicSlots.length; lE++) qm(this, lE << 1);
        this.computeSlot = null
      }
      field(EE) {
        let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          XE = this.config.address[EE.id];
        if (null != XE) return qm(this, XE), Cm(this, XE);
        if (mE) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
        return zm(this, mE, !0)
      }
      applyTransaction(EE) {
        let mE, XE = this.config,
          {
            base: uE,
            compartments: OE
          } = XE;
        for (let lE of EE.effects) lE.is(lm.reconfigure) ? (XE && (OE = new Map, XE.compartments.forEach(((EE, mE) => OE.set(mE, EE))), XE = null), OE.set(lE.value.compartment, lE.value.extension)) : lE.is(ym.reconfigure) ? (XE = null, uE = lE.value) : lE.is(ym.appendConfig) && (XE = null, uE = Sm(uE).concat(lE.value));
        if (XE) mE = EE.startState.values.slice();
        else {
          XE = Dm.resolve(uE, OE, this), mE = new fm(XE, this.doc, this.selection, XE.dynamicSlots.map((() => null)), ((EE, mE) => mE.reconfigure(EE, this)), null).values
        }
        let pE = EE.startState.facet(cm) ? EE.newSelection : EE.newSelection.asSingle();
        new fm(XE, EE.newDoc, pE, mE, ((mE, XE) => XE.update(mE, EE)), EE)
      }
      replaceSelection(EE) {
        return "string" == typeof EE && (EE = this.toText(EE)), this.changeByRange((mE => ({
          changes: {
            from: mE.from,
            to: mE.to,
            insert: EE
          },
          range: wE.cursor(mE.from + EE.length)
        })))
      }
      changeByRange(EE) {
        let mE = this.selection,
          XE = EE(mE.Dc[0]),
          uE = this.changes(XE.changes),
          OE = [XE.range],
          pE = Sm(XE.effects);
        for (let lE = 1; lE < mE.Dc.length; lE++) {
          let XE = EE(mE.Dc[lE]),
            UE = this.changes(XE.changes),
            DE = UE.map(uE);
          for (let EE = 0; EE < lE; EE++) OE[EE] = OE[EE].map(DE);
          let qE = uE.mapDesc(UE, !0);
          OE.push(XE.range.map(qE)), uE = uE.compose(DE), pE = ym.mapEffects(pE, DE).concat(ym.mapEffects(Sm(XE.effects), qE))
        }
        return {
          changes: uE,
          selection: wE.create(OE, mE.mainIndex),
          effects: pE
        }
      }
      changes() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return EE instanceof BE ? EE : BE.of(EE, this.doc.length, this.facet(fm.lineSeparator))
      }
      toText(EE) {
        return eE.of(EE.split(this.facet(fm.lineSeparator) || iE))
      }
      sliceDoc() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(EE, mE, this.lineBreak)
      }
      facet(EE) {
        let mE = this.config.address[EE.id];
        return null == mE ? EE.default : (qm(this, mE), Cm(this, mE))
      }
      toJSON(EE) {
        let mE = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (EE)
          for (let XE in EE) {
            let uE = EE[XE];
            uE instanceof aE && null != this.config.address[uE.id] && (mE[XE] = uE.spec.toJSON(this.field(EE[XE]), this))
          }
        return mE
      }
      static fromJSON(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          XE = arguments.length > 2 ? arguments[2] : void 0;
        if (!EE || "string" != typeof EE.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let uE = [];
        if (XE)
          for (let OE in XE)
            if (Object.prototype.hasOwnProperty.call(EE, OE)) {
              let mE = XE[OE],
                pE = EE[OE];
              uE.push(mE.init((EE => mE.spec.fromJSON(pE, EE))))
            } return fm.create({
          doc: EE.doc,
          selection: wE.fromJSON(EE.selection),
          extensions: mE.extensions ? uE.concat([mE.extensions]) : uE
        })
      }
      static create() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          mE = Dm.resolve(EE.extensions || [], new Map),
          XE = EE.doc instanceof eE ? EE.doc : eE.of((EE.doc || "").split(mE.staticFacet(fm.lineSeparator) || iE)),
          uE = EE.selection ? EE.selection instanceof wE ? EE.selection : wE.single(EE.selection.anchor, EE.selection.head) : wE.single(0);
        return GE(uE, XE.length), mE.staticFacet(cm) || (uE = uE.asSingle()), new fm(mE, XE, uE, mE.dynamicSlots.map((() => null)), ((EE, mE) => mE.create(EE)), null)
      }
      get tabSize() {
        return this.facet(fm.tabSize)
      }
      get lineBreak() {
        return this.facet(fm.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(Pm)
      }
      phrase(EE) {
        for (var mE = arguments.length, XE = new Array(mE > 1 ? mE - 1 : 0), uE = 1; uE < mE; uE++) XE[uE - 1] = arguments[uE];
        for (let OE of this.facet(fm.phrases))
          if (Object.prototype.hasOwnProperty.call(OE, EE)) {
            EE = OE[EE];
            break
          } return XE.length && (EE = EE.replace(/\$(\$|\d*)/g, ((EE, mE) => {
          if ("$" == mE) return "$";
          let uE = +(mE || 1);
          return !uE || uE > XE.length ? EE : XE[uE - 1]
        }))), EE
      }
      languageDataAt(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          uE = [];
        for (let OE of this.facet(Im))
          for (let pE of OE(this, mE, XE)) Object.prototype.hasOwnProperty.call(pE, EE) && uE.push(pE[EE]);
        return uE
      }
      charCategorizer(EE) {
        let mE = this.languageDataAt("wordChars", EE);
        return Bm(mE.length ? mE[0] : "")
      }
      wordAt(EE) {
        let {
          text: mE,
          from: XE,
          length: uE
        } = this.doc.lineAt(EE), OE = this.charCategorizer(EE), pE = EE - XE, lE = EE - XE;
        for (; pE > 0;) {
          let EE = jE(mE, pE, !1);
          if (OE(mE.slice(EE, pE)) != im.Word) break;
          pE = EE
        }
        for (; lE < uE;) {
          let EE = jE(mE, lE);
          if (OE(mE.slice(lE, EE)) != im.Word) break;
          lE = EE
        }
        return pE == lE ? null : wE.range(pE + XE, lE + XE)
      }
    }

    function Km(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        uE = {};
      for (let OE of EE)
        for (let EE of Object.keys(OE)) {
          let mE = OE[EE],
            pE = uE[EE];
          if (void 0 === pE) uE[EE] = mE;
          else if (pE === mE || void 0 === mE);
          else {
            if (!Object.hasOwnProperty.call(XE, EE)) throw new Error("Config merge conflict for field " + EE);
            uE[EE] = XE[EE](pE, mE)
          }
        }
      for (let OE in mE) void 0 === uE[OE] && (uE[OE] = mE[OE]);
      return uE
    }
    fm.allowMultipleSelections = cm, fm.tabSize = nE.define({
      combine: EE => EE.length ? EE[0] : 4
    }), fm.lineSeparator = Lm, fm.readOnly = Pm, fm.phrases = nE.define({
      compare(EE, mE) {
        let XE = Object.keys(EE),
          uE = Object.keys(mE);
        return XE.length == uE.length && XE.every((XE => EE[XE] == mE[XE]))
      }
    }), fm.languageData = Im, fm.changeFilter = Mm, fm.transactionFilter = em, fm.transactionExtender = Am, lm.reconfigure = ym.define();
    class gm {
      eq(EE) {
        return this == EE
      }
      range(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE;
        return xm.create(EE, mE, this)
      }
    }

    function Wm(EE, mE) {
      return EE == mE || EE.constructor == mE.constructor && EE.eq(mE)
    }
    gm.prototype.startSide = gm.prototype.endSide = 0, gm.prototype.point = !1, gm.prototype.mapMode = sE.TrackDel;
    class xm {
      constructor(EE, mE, XE) {
        this.from = EE, this.to = mE, this.value = XE
      }
      static create(EE, mE, XE) {
        return new xm(EE, mE, XE)
      }
    }

    function Nm(EE, mE) {
      return EE.from - mE.from || EE.value.startSide - mE.value.startSide
    }
    class Fm {
      constructor(EE, mE, XE, uE) {
        this.from = EE, this.to = mE, this.value = XE, this.bXE = uE
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          OE = XE ? this.to : this.from;
        for (let pE = uE, lE = OE.length;;) {
          if (pE == lE) return pE;
          let uE = pE + lE >> 1,
            UE = OE[uE] - EE || (XE ? this.value[uE].endSide : this.value[uE].startSide) - mE;
          if (uE == pE) return UE >= 0 ? pE : lE;
          UE >= 0 ? lE = uE : pE = uE + 1
        }
      }
      between(EE, mE, XE, uE) {
        for (let OE = this.findIndex(mE, -1e9, !0), pE = this.findIndex(XE, 1e9, !1, OE); OE < pE; OE++)
          if (!1 === uE(this.from[OE] + EE, this.to[OE] + EE, this.value[OE])) return !1
      }
      map(EE, mE) {
        let XE = [],
          uE = [],
          OE = [],
          pE = -1,
          lE = -1;
        for (let UE = 0; UE < this.value.length; UE++) {
          let DE, qE, CE = this.value[UE],
            IE = this.from[UE] + EE,
            cE = this.to[UE] + EE;
          if (IE == cE) {
            let EE = mE.mapPos(IE, CE.startSide, CE.mapMode);
            if (null == EE) continue;
            if (DE = qE = EE, CE.startSide != CE.endSide && (qE = mE.mapPos(IE, CE.endSide), qE < DE)) continue
          } else if (DE = mE.mapPos(IE, CE.startSide), qE = mE.mapPos(cE, CE.endSide), DE > qE || DE == qE && CE.startSide > 0 && CE.endSide <= 0) continue;
          (qE - DE || CE.endSide - CE.startSide) < 0 || (pE < 0 && (pE = DE), CE.point && (lE = Math.max(lE, qE - DE)), XE.push(CE), uE.push(DE - pE), OE.push(qE - pE))
        }
        return {
          mapped: XE.length ? new Fm(uE, OE, XE, lE) : null,
          pos: pE
        }
      }
    }
    class wm {
      constructor(EE, mE, XE, uE) {
        this.chunkPos = EE, this.chunk = mE, this.nextLayer = XE, this.bXE = uE
      }
      static create(EE, mE, XE, uE) {
        return new wm(EE, mE, XE, uE)
      }
      get length() {
        let EE = this.chunk.length - 1;
        return EE < 0 ? 0 : Math.max(this.chunkEnd(EE), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let EE = this.nextLayer.size;
        for (let mE of this.chunk) EE += mE.value.length;
        return EE
      }
      chunkEnd(EE) {
        return this.chunkPos[EE] + this.chunk[EE].length
      }
      update(EE) {
        let {
          add: mE = [],
          sort: XE = !1,
          filterFrom: uE = 0,
          filterTo: OE = this.length
        } = EE, pE = EE.filter;
        if (0 == mE.length && !pE) return this;
        if (XE && (mE = mE.slice().sort(Nm)), this.isEmpty) return mE.length ? wm.of(mE) : this;
        let lE = new Vm(this, null, -1).goto(0),
          UE = 0,
          DE = [],
          qE = new Gm;
        for (; lE.value || UE < mE.length;)
          if (UE < mE.length && (lE.from - mE[UE].from || lE.startSide - mE[UE].value.startSide) >= 0) {
            let EE = mE[UE++];
            qE.addInner(EE.from, EE.to, EE.value) || DE.push(EE)
          } else 1 == lE.rangeIndex && lE.chunkIndex < this.chunk.length && (UE == mE.length || this.chunkEnd(lE.chunkIndex) < mE[UE].from) && (!pE || uE > this.chunkEnd(lE.chunkIndex) || OE < this.chunkPos[lE.chunkIndex]) && qE.addChunk(this.chunkPos[lE.chunkIndex], this.chunk[lE.chunkIndex]) ? lE.nextChunk() : ((!pE || uE > lE.to || OE < lE.from || pE(lE.from, lE.to, lE.value)) && (qE.addInner(lE.from, lE.to, lE.value) || DE.push(xm.create(lE.from, lE.to, lE.value))), lE.next());
        return qE.finishInner(this.nextLayer.isEmpty && !DE.length ? wm.empty : this.nextLayer.update({
          add: DE,
          filter: pE,
          filterFrom: uE,
          filterTo: OE
        }))
      }
      map(EE) {
        if (EE.empty || this.isEmpty) return this;
        let mE = [],
          XE = [],
          uE = -1;
        for (let pE = 0; pE < this.chunk.length; pE++) {
          let OE = this.chunkPos[pE],
            lE = this.chunk[pE],
            UE = EE.touchesRange(OE, OE + lE.length);
          if (!1 === UE) uE = Math.max(uE, lE.bXE), mE.push(lE), XE.push(EE.mapPos(OE));
          else if (!0 === UE) {
            let {
              mapped: pE,
              pos: UE
            } = lE.map(OE, EE);
            pE && (uE = Math.max(uE, pE.bXE), mE.push(pE), XE.push(UE))
          }
        }
        let OE = this.nextLayer.map(EE);
        return 0 == mE.length ? OE : new wm(XE, mE, OE || wm.empty, uE)
      }
      between(EE, mE, XE) {
        if (!this.isEmpty) {
          for (let uE = 0; uE < this.chunk.length; uE++) {
            let OE = this.chunkPos[uE],
              pE = this.chunk[uE];
            if (mE >= OE && EE <= OE + pE.length && !1 === pE.between(OE, EE - OE, mE - OE, XE)) return
          }
          this.nextLayer.between(EE, mE, XE)
        }
      }
      iter() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return Ym.from([this]).goto(EE)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Ym.from(EE).goto(mE)
      }
      static compare(EE, mE, XE, uE) {
        let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          pE = EE.filter((EE => EE.bXE > 0 || !EE.isEmpty && EE.bXE >= OE)),
          lE = mE.filter((EE => EE.bXE > 0 || !EE.isEmpty && EE.bXE >= OE)),
          UE = nm(pE, lE, XE),
          DE = new rm(pE, UE, OE),
          qE = new rm(lE, UE, OE);
        XE.iterGaps(((EE, mE, XE) => Zm(DE, EE, qE, mE, XE, uE))), XE.empty && 0 == XE.length && Zm(DE, 0, qE, 0, 0, uE)
      }
      static eq(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          uE = arguments.length > 3 ? arguments[3] : void 0;
        null == uE && (uE = 999999999);
        let OE = EE.filter((EE => !EE.isEmpty && mE.indexOf(EE) < 0)),
          pE = mE.filter((mE => !mE.isEmpty && EE.indexOf(mE) < 0));
        if (OE.length != pE.length) return !1;
        if (!OE.length) return !0;
        let lE = nm(OE, pE),
          UE = new rm(OE, lE, 0).goto(XE),
          DE = new rm(pE, lE, 0).goto(XE);
        for (;;) {
          if (UE.to != DE.to || !dm(UE.active, DE.active) || UE.point && (!DE.point || !Wm(UE.point, DE.point))) return !1;
          if (UE.to > uE) return !0;
          UE.next(), DE.next()
        }
      }
      static spans(EE, mE, XE, uE) {
        let OE = new rm(EE, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(mE),
          pE = mE,
          lE = OE.openStart;
        for (;;) {
          let EE = Math.min(OE.to, XE);
          if (OE.point) {
            let XE = OE.activeForPoint(OE.to),
              UE = OE.pointFrom < mE ? XE.length + 1 : OE.point.startSide < 0 ? XE.length : Math.min(XE.length, lE);
            uE.point(pE, EE, OE.point, XE, UE, OE.pointRank), lE = Math.min(OE.openEnd(EE), XE.length)
          } else EE > pE && (uE.span(pE, EE, OE.active, lE), lE = OE.openEnd(EE));
          if (OE.to > XE) return lE + (OE.point && OE.to > XE ? 1 : 0);
          pE = OE.to, OE.next()
        }
      }
      static of (EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          XE = new Gm;
        for (let uE of EE instanceof xm ? [EE] : mE ? function(EE) {
            if (EE.length > 1)
              for (let mE = EE[0], XE = 1; XE < EE.length; XE++) {
                let uE = EE[XE];
                if (Nm(mE, uE) > 0) return EE.slice().sort(Nm);
                mE = uE
              }
            return EE
          }(EE) : EE) XE.add(uE.from, uE.to, uE.value);
        return XE.finish()
      }
      static join(EE) {
        if (!EE.length) return wm.empty;
        let mE = EE[EE.length - 1];
        for (let XE = EE.length - 2; XE >= 0; XE--)
          for (let uE = EE[XE]; uE != wm.empty; uE = uE.nextLayer) mE = new wm(uE.chunkPos, uE.chunk, mE, Math.max(uE.bXE, mE.bXE));
        return mE
      }
    }
    wm.empty = new wm([], [], null, -1), wm.empty.nextLayer = wm.empty;
    class Gm {
      finishChunk(EE) {
        this.chunks.push(new Fm(this.from, this.to, this.value, this.bXE)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.bXE), this.bXE = -1, EE && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.bXE = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(EE, mE, XE) {
        this.addInner(EE, mE, XE) || (this.nextLayer || (this.nextLayer = new Gm)).add(EE, mE, XE)
      }
      addInner(EE, mE, XE) {
        let uE = EE - this.lastTo || XE.startSide - this.last.endSide;
        if (uE <= 0 && (EE - this.lastFrom || XE.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(uE < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = EE), this.from.push(EE - this.chunkStart), this.to.push(mE - this.chunkStart), this.last = XE, this.lastFrom = EE, this.lastTo = mE, this.value.push(XE), XE.point && (this.bXE = Math.max(this.bXE, mE - EE)), !0)
      }
      addChunk(EE, mE) {
        if ((EE - this.lastTo || mE.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, mE.bXE), this.chunks.push(mE), this.chunkPos.push(EE);
        let XE = mE.value.length - 1;
        return this.last = mE.value[XE], this.lastFrom = mE.from[XE] + EE, this.lastTo = mE.to[XE] + EE, !0
      }
      finish() {
        return this.finishInner(wm.empty)
      }
      finishInner(EE) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return EE;
        let mE = wm.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(EE) : EE, this.setMaxPoint);
        return this.from = null, mE
      }
    }

    function nm(EE, mE, XE) {
      let uE = new Map;
      for (let pE of EE)
        for (let EE = 0; EE < pE.chunk.length; EE++) pE.chunk[EE].bXE <= 0 && uE.set(pE.chunk[EE], pE.chunkPos[EE]);
      let OE = new Set;
      for (let pE of mE)
        for (let EE = 0; EE < pE.chunk.length; EE++) {
          let mE = uE.get(pE.chunk[EE]);
          null == mE || (XE ? XE.mapPos(mE) : mE) != pE.chunkPos[EE] || (null === XE || void 0 === XE ? void 0 : XE.touchesRange(mE, mE + pE.chunk[EE].length)) || OE.add(pE.chunk[EE])
        }
      return OE
    }
    class Vm {
      constructor(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = EE, this.skip = mE, this.HXE = XE, this.rank = uE
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(EE, mE, !1), this
      }
      gotoInner(EE, mE, XE) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let mE = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(mE) || this.layer.chunkEnd(this.chunkIndex) < EE || mE.bXE < this.HXE)) break;
          this.chunkIndex++, XE = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let uE = this.layer.chunk[this.chunkIndex].findIndex(EE - this.layer.chunkPos[this.chunkIndex], mE, !0);
          (!XE || this.rangeIndex < uE) && this.setRangeIndex(uE)
        }
        this.next()
      }
      forward(EE, mE) {
        (this.to - EE || this.endSide - mE) < 0 && this.gotoInner(EE, mE, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let EE = this.layer.chunkPos[this.chunkIndex],
              mE = this.layer.chunk[this.chunkIndex],
              XE = EE + mE.from[this.rangeIndex];
            if (this.from = XE, this.to = EE + mE.to[this.rangeIndex], this.value = mE.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.HXE < 0 || this.value.point && this.to - this.from >= this.HXE) break
          }
        }
      }
      setRangeIndex(EE) {
        if (EE == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = EE
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(EE) {
        return this.from - EE.from || this.startSide - EE.startSide || this.rank - EE.rank || this.to - EE.to || this.endSide - EE.endSide
      }
    }
    class Ym {
      constructor(EE) {
        this.heap = EE
      }
      static from(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          uE = [];
        for (let OE = 0; OE < EE.length; OE++)
          for (let pE = EE[OE]; !pE.isEmpty; pE = pE.nextLayer) pE.bXE >= XE && uE.push(new Vm(pE, mE, XE, OE));
        return 1 == uE.length ? uE[0] : new Ym(uE)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let XE of this.heap) XE.goto(EE, mE);
        for (let XE = this.heap.length >> 1; XE >= 0; XE--) km(this.heap, XE);
        return this.next(), this
      }
      forward(EE, mE) {
        for (let XE of this.heap) XE.forward(EE, mE);
        for (let XE = this.heap.length >> 1; XE >= 0; XE--) km(this.heap, XE);
        (this.to - EE || this.value.endSide - mE) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let EE = this.heap[0];
          this.from = EE.from, this.to = EE.to, this.value = EE.value, this.rank = EE.rank, EE.value && EE.next(), km(this.heap, 0)
        }
      }
    }

    function km(EE, mE) {
      for (let XE = EE[mE];;) {
        let uE = 1 + (mE << 1);
        if (uE >= EE.length) break;
        let OE = EE[uE];
        if (uE + 1 < EE.length && OE.compare(EE[uE + 1]) >= 0 && (OE = EE[uE + 1], uE++), XE.compare(OE) < 0) break;
        EE[uE] = XE, EE[mE] = OE, mE = uE
      }
    }
    class rm {
      constructor(EE, mE, XE) {
        this.HXE = XE, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = Ym.from(EE, mE, XE)
      }
      goto(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(EE, mE), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = EE, this.endSide = mE, this.openStart = -1, this.next(), this
      }
      forward(EE, mE) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - EE || this.active[this.minActive].endSide - mE) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(EE, mE)
      }
      removeActive(EE) {
        am(this.active, EE), am(this.activeTo, EE), am(this.activeRank, EE), this.minActive = EX(this.active, this.activeTo)
      }
      addActive(EE) {
        let mE = 0,
          {
            value: XE,
            to: uE,
            rank: OE
          } = this.cursor;
        for (; mE < this.activeRank.length && (OE - this.activeRank[mE] || uE - this.activeTo[mE]) > 0;) mE++;
        tm(this.active, mE, XE), tm(this.activeTo, mE, uE), tm(this.activeRank, mE, OE), EE && tm(EE, mE, this.cursor.from), this.minActive = EX(this.active, this.activeTo)
      }
      next() {
        let EE = this.to,
          mE = this.point;
        this.point = null;
        let XE = this.openStart < 0 ? [] : null;
        for (;;) {
          let uE = this.minActive;
          if (uE > -1 && (this.activeTo[uE] - this.cursor.from || this.active[uE].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[uE] > EE) {
              this.to = this.activeTo[uE], this.endSide = this.active[uE].endSide;
              break
            }
            this.removeActive(uE), XE && am(XE, uE)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > EE) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let EE = this.cursor.value;
              if (EE.point) {
                if (!(mE && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = EE, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = EE.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(XE), this.cursor.next()
            }
          }
        }
        if (XE) {
          this.openStart = 0;
          for (let mE = XE.length - 1; mE >= 0 && XE[mE] < EE; mE--) this.openStart++
        }
      }
      activeForPoint(EE) {
        if (!this.active.length) return this.active;
        let mE = [];
        for (let XE = this.active.length - 1; XE >= 0 && !(this.activeRank[XE] < this.pointRank); XE--)(this.activeTo[XE] > EE || this.activeTo[XE] == EE && this.active[XE].endSide >= this.point.endSide) && mE.push(this.active[XE]);
        return mE.reverse()
      }
      openEnd(EE) {
        let mE = 0;
        for (let XE = this.activeTo.length - 1; XE >= 0 && this.activeTo[XE] > EE; XE--) mE++;
        return mE
      }
    }

    function Zm(EE, mE, XE, uE, OE, pE) {
      EE.goto(mE), XE.goto(uE);
      let lE = uE + OE,
        UE = uE,
        DE = uE - mE,
        qE = !!pE.boundChange;
      for (let CE = !1;;) {
        let mE = EE.to + DE - XE.to,
          uE = mE || EE.endSide - XE.endSide,
          OE = uE < 0 ? EE.to + DE : XE.to,
          IE = Math.min(OE, lE);
        if (EE.point || XE.point ? (EE.point && XE.point && Wm(EE.point, XE.point) && dm(EE.activeForPoint(EE.to), XE.activeForPoint(XE.to)) || pE.comparePoint(UE, IE, EE.point, XE.point), CE = !1) : (CE && pE.boundChange(UE), IE > UE && !dm(EE.active, XE.active) && pE.compareRange(UE, IE, EE.active, XE.active), qE && IE < lE && (mE || EE.openEnd(OE) != XE.openEnd(OE)) && (CE = !0)), OE > lE) break;
        UE = OE, uE <= 0 && EE.next(), uE >= 0 && XE.next()
      }
    }

    function dm(EE, mE) {
      if (EE.length != mE.length) return !1;
      for (let XE = 0; XE < EE.length; XE++)
        if (EE[XE] != mE[XE] && !Wm(EE[XE], mE[XE])) return !1;
      return !0
    }

    function am(EE, mE) {
      for (let XE = mE, uE = EE.length - 1; XE < uE; XE++) EE[XE] = EE[XE + 1];
      EE.pop()
    }

    function tm(EE, mE, XE) {
      for (let uE = EE.length - 1; uE >= mE; uE--) EE[uE + 1] = EE[uE];
      EE[mE] = XE
    }

    function EX(EE, mE) {
      let XE = -1,
        uE = 1e9;
      for (let OE = 0; OE < mE.length; OE++)(mE[OE] - uE || EE[OE].endSide - EE[XE].endSide) < 0 && (XE = OE, uE = mE[OE]);
      return XE
    }

    function mX(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EE.length,
        uE = 0;
      for (let OE = 0; OE < XE && OE < EE.length;) 9 == EE.charCodeAt(OE) ? (uE += mE - uE % mE, OE++) : (uE++, OE = jE(EE, OE));
      return uE
    }

    function XX(EE, mE, XE, uE) {
      for (let OE = 0, pE = 0;;) {
        if (pE >= mE) return OE;
        if (OE == EE.length) break;
        pE += 9 == EE.charCodeAt(OE) ? XE - pE % XE : 1, OE = jE(EE, OE)
      }
      return !0 === uE ? -1 : EE.length
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);