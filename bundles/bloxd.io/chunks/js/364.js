export const id = 364;
export const ids = [364];
export const modules = {
  55245: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Kb,
      f: () => Sh,
      ChangeSet: () => ah,
      g: () => Ib,
      j: () => Dh,
      k: () => Nb,
      m: () => Gh,
      p: () => Jh,
      q: () => Vb,
      t: () => Db,
      s: () => jb,
      v: () => Fb,
      z: () => lb,
      B: () => Eh,
      C: () => th,
      F: () => Cb,
      H: () => Lh,
      K: () => dh,
      N: () => gb,
      Q: () => hB,
      T: () => Qh,
      W: () => bB,
      X: () => ph
    });
    let xh = [],
      Vh = [];

    function kh(hh) {
      if (hh < 768) return !1;
      for (let bh = 0, Bh = xh.length;;) {
        let kh = bh + Bh >> 1;
        if (hh < xh[kh]) Bh = kh;
        else {
          if (!(hh >= Vh[kh])) return !0;
          bh = kh + 1
        }
        if (bh == Bh) return !1
      }
    }

    function Oh(hh) {
      return hh >= 127462 && hh <= 127487
    }(() => {
      let hh = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((hh => hh ? parseInt(hh, 36) : 1));
      for (let bh = 0, Bh = 0; bh < hh.length; bh++)(bh % 2 ? Vh : xh).push(Bh += hh[bh])
    })();
    const vh = 8205;

    function Zh(hh, bh) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Rh : nh)(hh, bh, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Rh(hh, bh, Bh) {
      if (bh == hh.length) return bh;
      bh && Wh(hh.charCodeAt(bh)) && Th(hh.charCodeAt(bh - 1)) && bh--;
      let xh = oh(hh, bh);
      for (bh += Hh(xh); bh < hh.length;) {
        let Vh = oh(hh, bh);
        if (xh == vh || Vh == vh || Bh && kh(Vh)) bh += Hh(Vh), xh = Vh;
        else {
          if (!Oh(Vh)) break;
          {
            let Bh = 0,
              xh = bh - 2;
            for (; xh >= 0 && Oh(oh(hh, xh));) Bh++, xh -= 2;
            if (Bh % 2 == 0) break;
            bh += 2
          }
        }
      }
      return bh
    }

    function nh(hh, bh, Bh) {
      for (; bh > 0;) {
        let xh = Rh(hh, bh - 2, Bh);
        if (xh < bh) return xh;
        bh--
      }
      return 0
    }

    function oh(hh, bh) {
      let Bh = hh.charCodeAt(bh);
      if (!Th(Bh) || bh + 1 == hh.length) return Bh;
      let xh = hh.charCodeAt(bh + 1);
      return Wh(xh) ? xh - 56320 + (Bh - 55296 << 10) + 65536 : Bh
    }

    function Wh(hh) {
      return hh >= 56320 && hh < 57344
    }

    function Th(hh) {
      return hh >= 55296 && hh < 56320
    }

    function Hh(hh) {
      return hh < 65536 ? 1 : 2
    }
    class th {
      lineAt(hh) {
        if (hh < 0 || hh > this.length) throw new RangeError(`Invalid position ${hh} in document of length ${this.length}`);
        return this.lineInner(hh, !1, 1, 0)
      }
      line(hh) {
        if (hh < 1 || hh > this.lines) throw new RangeError(`Invalid line number ${hh} in ${this.lines}-line document`);
        return this.lineInner(hh, !0, 1, 0)
      }
      replace(hh, bh, Bh) {
        [hh, bh] = Yh(this, hh, bh);
        let xh = [];
        return this.decompose(0, hh, xh, 2), Bh.length && Bh.decompose(0, Bh.length, xh, 3), this.decompose(bh, this.length, xh, 1), Xh.from(xh, this.length - (bh - hh) + Bh.length)
      }
      append(hh) {
        return this.replace(this.length, this.length, hh)
      }
      slice(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [hh, bh] = Yh(this, hh, bh);
        let Bh = [];
        return this.decompose(hh, bh, Bh, 0), Xh.from(Bh, bh - hh)
      }
      eq(hh) {
        if (hh == this) return !0;
        if (hh.length != this.length || hh.lines != this.lines) return !1;
        let bh = this.scanIdentical(hh, 1),
          Bh = this.length - this.scanIdentical(hh, -1),
          xh = new wh(this),
          Vh = new wh(hh);
        for (let kh = bh, Oh = bh;;) {
          if (xh.next(kh), Vh.next(kh), kh = 0, xh.lineBreak != Vh.lineBreak || xh.done != Vh.done || xh.value != Vh.value) return !1;
          if (Oh += xh.value.length, xh.done || Oh >= Bh) return !0
        }
      }
      iter() {
        return new wh(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new lh(this, hh, bh)
      }
      iterLines(hh, bh) {
        let Bh;
        if (null == hh) Bh = this.iter();
        else {
          null == bh && (bh = this.lines + 1);
          let xh = this.line(hh).from;
          Bh = this.iterRange(xh, Math.max(xh, bh == this.lines + 1 ? this.length : bh <= 1 ? 0 : this.line(bh - 1).to))
        }
        return new Ch(Bh)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let hh = [];
        return this.flatten(hh), hh
      }
      constructor() {}
      static of (hh) {
        if (0 == hh.length) throw new RangeError("A document must have at least one line");
        return 1 != hh.length || hh[0] ? hh.length <= 32 ? new fh(hh) : Xh.from(fh.split(hh, [])) : th.empty
      }
    }
    class fh extends th {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(hh) {
          let bh = -1;
          for (let Bh of hh) bh += Bh.length + 1;
          return bh
        }(hh);
        super(), this.text = hh, this.length = bh
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(hh, bh, Bh, xh) {
        for (let Vh = 0;; Vh++) {
          let kh = this.text[Vh],
            Oh = xh + kh.length;
          if ((bh ? Bh : Oh) >= hh) return new ih(xh, Oh, Bh, kh);
          xh = Oh + 1, Bh++
        }
      }
      decompose(hh, bh, Bh, xh) {
        let Vh = hh <= 0 && bh >= this.length ? this : new fh(mh(this.text, hh, bh), Math.min(bh, this.length) - Math.max(0, hh));
        if (1 & xh) {
          let hh = Bh.pop(),
            bh = Kh(Vh.text, hh.text.slice(), 0, Vh.length);
          if (bh.length <= 32) Bh.push(new fh(bh, hh.length + Vh.length));
          else {
            let hh = bh.length >> 1;
            Bh.push(new fh(bh.slice(0, hh)), new fh(bh.slice(hh)))
          }
        } else Bh.push(Vh)
      }
      replace(hh, bh, Bh) {
        if (!(Bh instanceof fh)) return super.replace(hh, bh, Bh);
        [hh, bh] = Yh(this, hh, bh);
        let xh = Kh(this.text, Kh(Bh.text, mh(this.text, 0, hh)), bh),
          Vh = this.length + Bh.length - (bh - hh);
        return xh.length <= 32 ? new fh(xh, Vh) : Xh.from(fh.split(xh, []), Vh)
      }
      sliceString(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [hh, bh] = Yh(this, hh, bh);
        let xh = "";
        for (let Vh = 0, kh = 0; Vh <= bh && kh < this.text.length; kh++) {
          let Oh = this.text[kh],
            vh = Vh + Oh.length;
          Vh > hh && kh && (xh += Bh), hh < vh && bh > Vh && (xh += Oh.slice(Math.max(0, hh - Vh), bh - Vh)), Vh = vh + 1
        }
        return xh
      }
      flatten(hh) {
        for (let bh of this.text) hh.push(bh)
      }
      scanIdentical() {
        return 0
      }
      static split(hh, bh) {
        let Bh = [],
          xh = -1;
        for (let Vh of hh) Bh.push(Vh), xh += Vh.length + 1, 32 == Bh.length && (bh.push(new fh(Bh, xh)), Bh = [], xh = -1);
        return xh > -1 && bh.push(new fh(Bh, xh)), bh
      }
    }
    class Xh extends th {
      constructor(hh, bh) {
        super(), this.children = hh, this.length = bh, this.lines = 0;
        for (let Bh of hh) this.lines += Bh.lines
      }
      lineInner(hh, bh, Bh, xh) {
        for (let Vh = 0;; Vh++) {
          let kh = this.children[Vh],
            Oh = xh + kh.length,
            vh = Bh + kh.lines - 1;
          if ((bh ? vh : Oh) >= hh) return kh.lineInner(hh, bh, Bh, xh);
          xh = Oh + 1, Bh = vh + 1
        }
      }
      decompose(hh, bh, Bh, xh) {
        for (let Vh = 0, kh = 0; kh <= bh && Vh < this.children.length; Vh++) {
          let Oh = this.children[Vh],
            vh = kh + Oh.length;
          if (hh <= vh && bh >= kh) {
            let Vh = xh & ((kh <= hh ? 1 : 0) | (vh >= bh ? 2 : 0));
            kh >= hh && vh <= bh && !Vh ? Bh.push(Oh) : Oh.decompose(hh - kh, bh - kh, Bh, Vh)
          }
          kh = vh + 1
        }
      }
      replace(hh, bh, Bh) {
        if ([hh, bh] = Yh(this, hh, bh), Bh.lines < this.lines)
          for (let xh = 0, Vh = 0; xh < this.children.length; xh++) {
            let kh = this.children[xh],
              Oh = Vh + kh.length;
            if (hh >= Vh && bh <= Oh) {
              let vh = kh.replace(hh - Vh, bh - Vh, Bh),
                Zh = this.lines - kh.lines + vh.lines;
              if (vh.lines < Zh >> 4 && vh.lines > Zh >> 6) {
                let Vh = this.children.slice();
                return Vh[xh] = vh, new Xh(Vh, this.length - (bh - hh) + Bh.length)
              }
              return super.replace(Vh, Oh, vh)
            }
            Vh = Oh + 1
          }
        return super.replace(hh, bh, Bh)
      }
      sliceString(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [hh, bh] = Yh(this, hh, bh);
        let xh = "";
        for (let Vh = 0, kh = 0; Vh < this.children.length && kh <= bh; Vh++) {
          let Oh = this.children[Vh],
            vh = kh + Oh.length;
          kh > hh && Vh && (xh += Bh), hh < vh && bh > kh && (xh += Oh.sliceString(hh - kh, bh - kh, Bh)), kh = vh + 1
        }
        return xh
      }
      flatten(hh) {
        for (let bh of this.children) bh.flatten(hh)
      }
      scanIdentical(hh, bh) {
        if (!(hh instanceof Xh)) return 0;
        let Bh = 0,
          [xh, Vh, kh, Oh] = bh > 0 ? [0, 0, this.children.length, hh.children.length] : [this.children.length - 1, hh.children.length - 1, -1, -1];
        for (;; xh += bh, Vh += bh) {
          if (xh == kh || Vh == Oh) return Bh;
          let vh = this.children[xh],
            Zh = hh.children[Vh];
          if (vh != Zh) return Bh + vh.scanIdentical(Zh, bh);
          Bh += vh.length + 1
        }
      }
      static from(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh.reduce(((hh, bh) => hh + bh.length + 1), -1),
          Bh = 0;
        for (let Wh of hh) Bh += Wh.lines;
        if (Bh < 32) {
          let Bh = [];
          for (let bh of hh) bh.flatten(Bh);
          return new fh(Bh, bh)
        }
        let xh = Math.max(32, Bh >> 5),
          Vh = xh << 1,
          kh = xh >> 1,
          Oh = [],
          vh = 0,
          Zh = -1,
          Rh = [];

        function nh(hh) {
          let bh;
          if (hh.lines > Vh && hh instanceof Xh)
            for (let Bh of hh.children) nh(Bh);
          else hh.lines > kh && (vh > kh || !vh) ? (oh(), Oh.push(hh)) : hh instanceof fh && vh && (bh = Rh[Rh.length - 1]) instanceof fh && hh.lines + bh.lines <= 32 ? (vh += hh.lines, Zh += hh.length + 1, Rh[Rh.length - 1] = new fh(bh.text.concat(hh.text), bh.length + 1 + hh.length)) : (vh + hh.lines > xh && oh(), vh += hh.lines, Zh += hh.length + 1, Rh.push(hh))
        }

        function oh() {
          0 != vh && (Oh.push(1 == Rh.length ? Rh[0] : Xh.from(Rh, Zh)), Zh = -1, vh = Rh.length = 0)
        }
        for (let Wh of hh) nh(Wh);
        return oh(), 1 == Oh.length ? Oh[0] : new Xh(Oh, bh)
      }
    }

    function Kh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let Vh = 0, kh = 0, Oh = !0; kh < hh.length && Vh <= xh; kh++) {
        let vh = hh[kh],
          Zh = Vh + vh.length;
        Zh >= Bh && (Zh > xh && (vh = vh.slice(0, xh - Vh)), Vh < Bh && (vh = vh.slice(Bh - Vh)), Oh ? (bh[bh.length - 1] += vh, Oh = !1) : bh.push(vh)), Vh = Zh + 1
      }
      return bh
    }

    function mh(hh, bh, Bh) {
      return Kh(hh, [""], bh, Bh)
    }
    th.empty = new fh([""], 0);
    class wh {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = bh, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [hh], this.offsets = [bh > 0 ? 1 : (hh instanceof fh ? hh.text.length : hh.children.length) << 1]
      }
      nextInner(hh, bh) {
        for (this.done = this.lineBreak = !1;;) {
          let Bh = this.nodes.length - 1,
            xh = this.nodes[Bh],
            Vh = this.offsets[Bh],
            kh = Vh >> 1,
            Oh = xh instanceof fh ? xh.text.length : xh.children.length;
          if (kh == (bh > 0 ? Oh : 0)) {
            if (0 == Bh) return this.done = !0, this.value = "", this;
            bh > 0 && this.offsets[Bh - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & Vh) == (bh > 0 ? 0 : 1)) {
            if (this.offsets[Bh] += bh, 0 == hh) return this.lineBreak = !0, this.value = "\n", this;
            hh--
          } else if (xh instanceof fh) {
            let Vh = xh.text[kh + (bh < 0 ? -1 : 0)];
            if (this.offsets[Bh] += bh, Vh.length > Math.max(0, hh)) return this.value = 0 == hh ? Vh : bh > 0 ? Vh.slice(hh) : Vh.slice(0, Vh.length - hh), this;
            hh -= Vh.length
          } else {
            let Vh = xh.children[kh + (bh < 0 ? -1 : 0)];
            hh > Vh.length ? (hh -= Vh.length, this.offsets[Bh] += bh) : (bh < 0 && this.offsets[Bh]--, this.nodes.push(Vh), this.offsets.push(bh > 0 ? 1 : (Vh instanceof fh ? Vh.text.length : Vh.children.length) << 1))
          }
        }
      }
      next() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return hh < 0 && (this.nextInner(-hh, -this.dir), hh = this.value.length), this.nextInner(hh, this.dir)
      }
    }
    class lh {
      constructor(hh, bh, Bh) {
        this.value = "", this.done = !1, this.cursor = new wh(hh, bh > Bh ? -1 : 1), this.pos = bh > Bh ? hh.length : 0, this.from = Math.min(bh, Bh), this.to = Math.max(bh, Bh)
      }
      nextInner(hh, bh) {
        if (bh < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        hh += Math.max(0, bh < 0 ? this.pos - this.to : this.from - this.pos);
        let Bh = bh < 0 ? this.pos - this.from : this.to - this.pos;
        hh > Bh && (hh = Bh), Bh -= hh;
        let {
          value: xh
        } = this.cursor.next(hh);
        return this.pos += (xh.length + hh) * bh, this.value = xh.length <= Bh ? xh : bh < 0 ? xh.slice(xh.length - Bh) : xh.slice(0, Bh), this.done = !this.value, this
      }
      next() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return hh < 0 ? hh = Math.max(hh, this.from - this.pos) : hh > 0 && (hh = Math.min(hh, this.to - this.pos)), this.nextInner(hh, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class Ch {
      constructor(hh) {
        this.inner = hh, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: bh,
            lineBreak: Bh,
            value: xh
          } = this.inner.next(hh);
        return bh && this.afterBreak ? (this.value = "", this.afterBreak = !1) : bh ? (this.done = !0, this.value = "") : Bh ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = xh, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (th.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, wh.prototype[Symbol.iterator] = lh.prototype[Symbol.iterator] = Ch.prototype[Symbol.iterator] = function() {
      return this
    });
    class ih {
      constructor(hh, bh, Bh, xh) {
        this.from = hh, this.to = bh, this.number = Bh, this.text = xh
      }
      get length() {
        return this.to - this.from
      }
    }

    function Yh(hh, bh, Bh) {
      return [bh = Math.max(0, Math.min(hh.length, bh)), Math.max(bh, Math.min(hh.length, Bh))]
    }

    function Qh(hh, bh) {
      return Zh(hh, bh, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Lh(hh, bh) {
      let Bh = hh.charCodeAt(bh);
      if (!((xh = Bh) >= 55296 && xh < 56320) || bh + 1 == hh.length) return Bh;
      var xh;
      let Vh = hh.charCodeAt(bh + 1);
      return function(hh) {
        return hh >= 56320 && hh < 57344
      }(Vh) ? Vh - 56320 + (Bh - 55296 << 10) + 65536 : Bh
    }

    function ph(hh) {
      return hh <= 65535 ? String.fromCharCode(hh) : (hh -= 65536, String.fromCharCode(55296 + (hh >> 10), 56320 + (1023 & hh)))
    }

    function dh(hh) {
      return hh < 65536 ? 1 : 2
    }
    const Ih = /\r\n?|\n/;
    var Jh = function(hh) {
      return hh[hh.Simple = 0] = "Simple", hh[hh.TrackDel = 1] = "TrackDel", hh[hh.TrackBefore = 2] = "TrackBefore", hh[hh.TrackAfter = 3] = "TrackAfter", hh
    }(Jh || (Jh = {}));
    class Sh {
      constructor(hh) {
        this.sections = hh
      }
      get length() {
        let hh = 0;
        for (let bh = 0; bh < this.sections.length; bh += 2) hh += this.sections[bh];
        return hh
      }
      get newLength() {
        let hh = 0;
        for (let bh = 0; bh < this.sections.length; bh += 2) {
          let Bh = this.sections[bh + 1];
          hh += Bh < 0 ? this.sections[bh] : Bh
        }
        return hh
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(hh) {
        for (let bh = 0, Bh = 0, xh = 0; bh < this.sections.length;) {
          let Vh = this.sections[bh++],
            kh = this.sections[bh++];
          kh < 0 ? (hh(Bh, xh, Vh), xh += Vh) : xh += kh, Bh += Vh
        }
      }
      iterChangedRanges(hh) {
        Fh(this, hh, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let hh = [];
        for (let bh = 0; bh < this.sections.length;) {
          let Bh = this.sections[bh++],
            xh = this.sections[bh++];
          xh < 0 ? hh.push(Bh, xh) : hh.push(xh, Bh)
        }
        return new Sh(hh)
      }
      composeDesc(hh) {
        return this.empty ? hh : hh.empty ? this : qh(this, hh)
      }
      mapDesc(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return hh.empty ? this : sh(this, hh, bh)
      }
      mapPos(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Jh.Simple,
          xh = 0,
          Vh = 0;
        for (let kh = 0; kh < this.sections.length;) {
          let Oh = this.sections[kh++],
            vh = this.sections[kh++],
            Zh = xh + Oh;
          if (vh < 0) {
            if (Zh > hh) return Vh + (hh - xh);
            Vh += Oh
          } else {
            if (Bh != Jh.Simple && Zh >= hh && (Bh == Jh.TrackDel && xh < hh && Zh > hh || Bh == Jh.TrackBefore && xh < hh || Bh == Jh.TrackAfter && Zh > hh)) return null;
            if (Zh > hh || Zh == hh && bh < 0 && !Oh) return hh == xh || bh < 0 ? Vh : Vh + vh;
            Vh += vh
          }
          xh = Zh
        }
        if (hh > xh) throw new RangeError(`Position ${hh} is out of range for changeset of length ${xh}`);
        return Vh
      }
      touchesRange(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh;
        for (let Bh = 0, xh = 0; Bh < this.sections.length && xh <= bh;) {
          let Vh = xh + this.sections[Bh++];
          if (this.sections[Bh++] >= 0 && xh <= bh && Vh >= hh) return !(xh < hh && Vh > bh) || "cover";
          xh = Vh
        }
        return !1
      }
      toString() {
        let hh = "";
        for (let bh = 0; bh < this.sections.length;) {
          let Bh = this.sections[bh++],
            xh = this.sections[bh++];
          hh += (hh ? " " : "") + Bh + (xh >= 0 ? ":" + xh : "")
        }
        return hh
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(hh) {
        if (!Array.isArray(hh) || hh.length % 2 || hh.some((hh => "number" != typeof hh))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new Sh(hh)
      }
      static create(hh) {
        return new Sh(hh)
      }
    }
    class ah extends Sh {
      constructor(hh, bh) {
        super(hh), this.inserted = bh
      }
      apply(hh) {
        if (this.length != hh.length) throw new RangeError("Applying change set to a document with the wrong length");
        return Fh(this, ((bh, Bh, xh, Vh, kh) => hh = hh.replace(xh, xh + (Bh - bh), kh)), !1), hh
      }
      mapDesc(hh) {
        return sh(this, hh, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(hh) {
        let bh = this.sections.slice(),
          Bh = [];
        for (let xh = 0, Vh = 0; xh < bh.length; xh += 2) {
          let kh = bh[xh],
            Oh = bh[xh + 1];
          if (Oh >= 0) {
            bh[xh] = Oh, bh[xh + 1] = kh;
            let vh = xh >> 1;
            for (; Bh.length < vh;) Bh.push(th.empty);
            Bh.push(kh ? hh.slice(Vh, Vh + kh) : th.empty)
          }
          Vh += kh
        }
        return new ah(bh, Bh)
      }
      compose(hh) {
        return this.empty ? hh : hh.empty ? this : qh(this, hh, !0)
      }
      map(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return hh.empty ? this : sh(this, hh, bh, !0)
      }
      iterChanges(hh) {
        Fh(this, hh, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return Sh.create(this.sections)
      }
      filter(hh) {
        let bh = [],
          Bh = [],
          xh = [],
          Vh = new zh(this);
        hh: for (let kh = 0, Oh = 0;;) {
          let vh = kh == hh.length ? 1e9 : hh[kh++];
          for (; Oh < vh || Oh == vh && 0 == Vh.len;) {
            if (Vh.done) break hh;
            let hh = Math.min(Vh.len, vh - Oh);
            Nh(xh, hh, -1);
            let kh = -1 == Vh.ins ? -1 : 0 == Vh.off ? Vh.ins : 0;
            Nh(bh, hh, kh), kh > 0 && gh(Bh, bh, Vh.text), Vh.forward(hh), Oh += hh
          }
          let Zh = hh[kh++];
          for (; Oh < Zh;) {
            if (Vh.done) break hh;
            let hh = Math.min(Vh.len, Zh - Oh);
            Nh(bh, hh, -1), Nh(xh, hh, -1 == Vh.ins ? -1 : 0 == Vh.off ? Vh.ins : 0), Vh.forward(hh), Oh += hh
          }
        }
        return {
          changes: new ah(bh, Bh),
          filtered: Sh.create(xh)
        }
      }
      toJSON() {
        let hh = [];
        for (let bh = 0; bh < this.sections.length; bh += 2) {
          let Bh = this.sections[bh],
            xh = this.sections[bh + 1];
          xh < 0 ? hh.push(Bh) : 0 == xh ? hh.push([Bh]) : hh.push([Bh].concat(this.inserted[bh >> 1].toJSON()))
        }
        return hh
      }
      static of (hh, bh, Bh) {
        let xh = [],
          Vh = [],
          kh = 0,
          Oh = null;

        function vh() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !xh.length) return;
          kh < bh && Nh(xh, bh - kh, -1);
          let hh = new ah(xh, Vh);
          Oh = Oh ? Oh.compose(hh.map(Oh)) : hh, xh = [], Vh = [], kh = 0
        }
        return function hh(Zh) {
          if (Array.isArray(Zh))
            for (let bh of Zh) hh(bh);
          else if (Zh instanceof ah) {
            if (Zh.length != bh) throw new RangeError(`Mismatched change set length (got ${Zh.length}, expected ${bh})`);
            vh(), Oh = Oh ? Oh.compose(Zh.map(Oh)) : Zh
          } else {
            let {
              from: hh,
              to: Oh = hh,
              insert: Rh
            } = Zh;
            if (hh > Oh || hh < 0 || Oh > bh) throw new RangeError(`Invalid change range ${hh} to ${Oh} (in doc of length ${bh})`);
            let nh = Rh ? "string" == typeof Rh ? th.of(Rh.split(Bh || Ih)) : Rh : th.empty,
              oh = nh.length;
            if (hh == Oh && 0 == oh) return;
            hh < kh && vh(), hh > kh && Nh(xh, hh - kh, -1), Nh(xh, Oh - hh, oh), gh(Vh, xh, nh), kh = Oh
          }
        }(hh), vh(!Oh), Oh
      }
      static empty(hh) {
        return new ah(hh ? [hh, -1] : [], [])
      }
      static fromJSON(hh) {
        if (!Array.isArray(hh)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let bh = [],
          Bh = [];
        for (let xh = 0; xh < hh.length; xh++) {
          let Vh = hh[xh];
          if ("number" == typeof Vh) bh.push(Vh, -1);
          else {
            if (!Array.isArray(Vh) || "number" != typeof Vh[0] || Vh.some(((hh, bh) => bh && "string" != typeof hh))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == Vh.length) bh.push(Vh[0], 0);
            else {
              for (; Bh.length < xh;) Bh.push(th.empty);
              Bh[xh] = th.of(Vh.slice(1)), bh.push(Vh[0], Bh[xh].length)
            }
          }
        }
        return new ah(bh, Bh)
      }
      static createSet(hh, bh) {
        return new ah(hh, bh)
      }
    }

    function Nh(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == bh && Bh <= 0) return;
      let Vh = hh.length - 2;
      Vh >= 0 && Bh <= 0 && Bh == hh[Vh + 1] ? hh[Vh] += bh : Vh >= 0 && 0 == bh && 0 == hh[Vh] ? hh[Vh + 1] += Bh : xh ? (hh[Vh] += bh, hh[Vh + 1] += Bh) : hh.push(bh, Bh)
    }

    function gh(hh, bh, Bh) {
      if (0 == Bh.length) return;
      let xh = bh.length - 2 >> 1;
      if (xh < hh.length) hh[hh.length - 1] = hh[hh.length - 1].append(Bh);
      else {
        for (; hh.length < xh;) hh.push(th.empty);
        hh.push(Bh)
      }
    }

    function Fh(hh, bh, Bh) {
      let xh = hh.inserted;
      for (let Vh = 0, kh = 0, Oh = 0; Oh < hh.sections.length;) {
        let vh = hh.sections[Oh++],
          Zh = hh.sections[Oh++];
        if (Zh < 0) Vh += vh, kh += vh;
        else {
          let Rh = Vh,
            nh = kh,
            oh = th.empty;
          for (; Rh += vh, nh += Zh, Zh && xh && (oh = oh.append(xh[Oh - 2 >> 1])), !(Bh || Oh == hh.sections.length || hh.sections[Oh + 1] < 0);) vh = hh.sections[Oh++], Zh = hh.sections[Oh++];
          bh(Vh, Rh, kh, nh, oh), Vh = Rh, kh = nh
        }
      }
    }

    function sh(hh, bh, Bh) {
      let xh = [],
        Vh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        kh = new zh(hh),
        Oh = new zh(bh),
        vh = 0;
      for (let Zh = -1;;) {
        if (++vh > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (kh.done && Oh.len || Oh.done && kh.len) throw new Error("Mismatched change set lengths");
        if (-1 == kh.ins && -1 == Oh.ins) {
          let hh = Math.min(kh.len, Oh.len);
          Nh(xh, hh, -1), kh.forward(hh), Oh.forward(hh)
        } else if (Oh.ins >= 0 && (kh.ins < 0 || Zh == kh.i || 0 == kh.off && (Oh.len < kh.len || Oh.len == kh.len && !Bh))) {
          let hh = Oh.len;
          for (Nh(xh, Oh.ins, -1); hh;) {
            if (++vh > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let bh = Math.min(kh.len, hh);
            kh.ins >= 0 && Zh < kh.i && kh.len <= bh && (Nh(xh, 0, kh.ins), Vh && gh(Vh, xh, kh.text), Zh = kh.i), kh.forward(bh), hh -= bh
          }
          Oh.next()
        } else {
          if (!(kh.ins >= 0)) {
            if (kh.done && Oh.done) return Vh ? ah.createSet(xh, Vh) : Sh.create(xh);
            throw new Error("Mismatched change set lengths")
          } {
            let hh = 0,
              bh = kh.len;
            for (; bh;) {
              if (++vh > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == Oh.ins) {
                let Bh = Math.min(bh, Oh.len);
                hh += Bh, bh -= Bh, Oh.forward(Bh)
              } else {
                if (!(0 == Oh.ins && Oh.len < bh)) break;
                bh -= Oh.len, Oh.next()
              }
            }
            Nh(xh, hh, Zh < kh.i ? kh.ins : 0), Vh && Zh < kh.i && gh(Vh, xh, kh.text), Zh = kh.i, kh.forward(kh.len - bh)
          }
        }
      }
    }

    function qh(hh, bh) {
      let Bh = [],
        xh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        Vh = new zh(hh),
        kh = new zh(bh),
        Oh = 0;
      for (let vh = !1;;) {
        if (++Oh > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (Vh.done && kh.done) return xh ? ah.createSet(Bh, xh) : Sh.create(Bh);
        if (0 == Vh.ins) Nh(Bh, Vh.len, 0, vh), Vh.next();
        else if (0 != kh.len || kh.done) {
          if (Vh.done || kh.done) throw new Error("Mismatched change set lengths");
          {
            let hh = Math.min(Vh.len2, kh.len),
              bh = Bh.length;
            if (-1 == Vh.ins) {
              let bh = -1 == kh.ins ? -1 : kh.off ? 0 : kh.ins;
              Nh(Bh, hh, bh, vh), xh && bh && gh(xh, Bh, kh.text)
            } else - 1 == kh.ins ? (Nh(Bh, Vh.off ? 0 : Vh.len, hh, vh), xh && gh(xh, Bh, Vh.textBit(hh))) : (Nh(Bh, Vh.off ? 0 : Vh.len, kh.off ? 0 : kh.ins, vh), xh && !kh.off && gh(xh, Bh, kh.text));
            vh = (Vh.ins > hh || kh.ins >= 0 && kh.len > hh) && (vh || Bh.length > bh), Vh.forward2(hh), kh.forward(hh)
          }
        } else Nh(Bh, 0, kh.ins, vh), xh && gh(xh, Bh, kh.text), kh.next()
      }
    }
    class zh {
      constructor(hh) {
        this.set = hh, this.i = 0, this.next()
      }
      next() {
        let {
          sections: hh
        } = this.set;
        this.i < hh.length ? (this.len = hh[this.i++], this.ins = hh[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: hh
        } = this.set, bh = this.i - 2 >> 1;
        return bh >= hh.length ? th.empty : hh[bh]
      }
      textBit(hh) {
        let {
          inserted: bh
        } = this.set, Bh = this.i - 2 >> 1;
        return Bh >= bh.length && !hh ? th.empty : bh[Bh].slice(this.off, null == hh ? void 0 : this.off + hh)
      }
      forward(hh) {
        hh == this.len ? this.next() : (this.len -= hh, this.off += hh)
      }
      forward2(hh) {
        -1 == this.ins ? this.forward(hh) : hh == this.ins ? this.next() : (this.ins -= hh, this.off += hh)
      }
    }
    class ch {
      constructor(hh, bh, Bh) {
        this.from = hh, this.to = bh, this.flags = Bh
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
        let hh = 7 & this.flags;
        return 7 == hh ? null : hh
      }
      get goalColumn() {
        let hh = this.flags >> 6;
        return 16777215 == hh ? void 0 : hh
      }
      map(hh) {
        let bh, Bh, xh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? bh = Bh = hh.mapPos(this.from, xh) : (bh = hh.mapPos(this.from, 1), Bh = hh.mapPos(this.to, -1)), bh == this.from && Bh == this.to ? this : new ch(bh, Bh, this.flags)
      }
      extend(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh,
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (hh <= this.anchor && bh >= this.anchor) return Dh.range(hh, bh, void 0, void 0, Bh);
        let xh = Math.abs(hh - this.anchor) > Math.abs(bh - this.anchor) ? hh : bh;
        return Dh.range(this.anchor, xh, void 0, void 0, Bh)
      }
      eq(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == hh.anchor && this.head == hh.head && this.goalColumn == hh.goalColumn && (!bh || !this.empty || this.assoc == hh.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(hh) {
        if (!hh || "number" != typeof hh.anchor || "number" != typeof hh.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return Dh.range(hh.anchor, hh.head)
      }
      static create(hh, bh, Bh) {
        return new ch(hh, bh, Bh)
      }
    }
    class Dh {
      constructor(hh, bh) {
        this.eW = hh, this.mainIndex = bh
      }
      map(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return hh.empty ? this : Dh.create(this.eW.map((Bh => Bh.map(hh, bh))), this.mainIndex)
      }
      eq(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.eW.length != hh.eW.length || this.mainIndex != hh.mainIndex) return !1;
        for (let Bh = 0; Bh < this.eW.length; Bh++)
          if (!this.eW[Bh].eq(hh.eW[Bh], bh)) return !1;
        return !0
      }
      get main() {
        return this.eW[this.mainIndex]
      }
      asSingle() {
        return 1 == this.eW.length ? this : new Dh([this.main], 0)
      }
      addRange(hh) {
        let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return Dh.create([hh].concat(this.eW), bh ? 0 : this.mainIndex + 1)
      }
      replaceRange(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          Bh = this.eW.slice();
        return Bh[bh] = hh, Dh.create(Bh, this.mainIndex)
      }
      toJSON() {
        return {
          eW: this.eW.map((hh => hh.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(hh) {
        if (!hh || !Array.isArray(hh.eW) || "number" != typeof hh.main || hh.main >= hh.eW.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new Dh(hh.eW.map((hh => ch.fromJSON(hh))), hh.main)
      }
      static single(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh;
        return new Dh([Dh.range(hh, bh)], 0)
      }
      static create(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == hh.length) throw new RangeError("A selection needs at least one range");
        for (let Bh = 0, xh = 0; xh < hh.length; xh++) {
          let Vh = hh[xh];
          if (Vh.empty ? Vh.from <= Bh : Vh.from < Bh) return Dh.normalized(hh.slice(), bh);
          Bh = Vh.to
        }
        return new Dh(hh, bh)
      }
      static cursor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bh = arguments.length > 2 ? arguments[2] : void 0,
          xh = arguments.length > 3 ? arguments[3] : void 0;
        return ch.create(hh, hh, (0 == bh ? 0 : bh < 0 ? 8 : 16) | (null == Bh ? 7 : Math.min(6, Bh)) | (null !== xh && void 0 !== xh ? xh : 16777215) << 6)
      }
      static range(hh, bh, Bh, xh, Vh) {
        let kh = (null !== Bh && void 0 !== Bh ? Bh : 16777215) << 6 | (null == xh ? 7 : Math.min(6, xh));
        return Vh || hh == bh || (Vh = bh < hh ? 1 : -1), bh < hh ? ch.create(bh, hh, 48 | kh) : ch.create(hh, bh, (Vh ? Vh < 0 ? 8 : 16 : 0) | kh)
      }
      static normalized(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bh = hh[bh];
        hh.sort(((hh, bh) => hh.from - bh.from)), bh = hh.indexOf(Bh);
        for (let xh = 1; xh < hh.length; xh++) {
          let Bh = hh[xh],
            Vh = hh[xh - 1];
          if (Bh.empty ? Bh.from <= Vh.to : Bh.from < Vh.to) {
            let kh = Vh.from,
              Oh = Math.max(Bh.to, Vh.to);
            xh <= bh && bh--, hh.splice(--xh, 2, Bh.anchor > Bh.head ? Dh.range(Oh, kh) : Dh.range(kh, Oh))
          }
        }
        return new Dh(hh, bh)
      }
    }

    function jh(hh, bh) {
      for (let Bh of hh.eW)
        if (Bh.to > bh) throw new RangeError("Selection points outside of document")
    }
    let eh = 0;
    class Gh {
      constructor(hh, bh, Bh, xh, Vh) {
        this.combine = hh, this.compareInput = bh, this.compare = Bh, this.isStatic = xh, this.id = eh++, this.default = hh([]), this.extensions = "function" == typeof Vh ? Vh(this) : Vh
      }
      get reader() {
        return this
      }
      static define() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new Gh(hh.combine || (hh => hh), hh.compareInput || ((hh, bh) => hh === bh), hh.compare || (hh.combine ? (hh, bh) => hh === bh : yh), !!hh.static, hh.enables)
      }
      of(hh) {
        return new Ph([], this, 0, hh)
      }
      compute(hh, bh) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Ph(hh, this, 1, bh)
      }
      computeN(hh, bh) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Ph(hh, this, 2, bh)
      }
      from(hh, bh) {
        return bh || (bh = hh => hh), this.compute([hh], (Bh => bh(Bh.field(hh))))
      }
    }

    function yh(hh, bh) {
      return hh == bh || hh.length == bh.length && hh.every(((hh, Bh) => hh === bh[Bh]))
    }
    class Ph {
      constructor(hh, bh, Bh, xh) {
        this.dependencies = hh, this.facet = bh, this.type = Bh, this.value = xh, this.id = eh++
      }
      dynamicSlot(hh) {
        var bh;
        let Bh = this.value,
          xh = this.facet.compareInput,
          Vh = this.id,
          kh = hh[Vh] >> 1,
          Oh = 2 == this.type,
          vh = !1,
          Zh = !1,
          Rh = [];
        for (let nh of this.dependencies) "doc" == nh ? vh = !0 : "selection" == nh ? Zh = !0 : 0 == (1 & (null !== (bh = hh[nh.id]) && void 0 !== bh ? bh : 1)) && Rh.push(hh[nh.id]);
        return {
          create: hh => (hh.values[kh] = Bh(hh), 1),
          update(hh, bh) {
            if (vh && bh.docChanged || Zh && (bh.docChanged || bh.selection) || Uh(hh, Rh)) {
              let bh = Bh(hh);
              if (Oh ? !rh(bh, hh.values[kh], xh) : !xh(bh, hh.values[kh])) return hh.values[kh] = bh, 1
            }
            return 0
          },
          reconfigure: (hh, bh) => {
            let vh, Zh = bh.config.address[Vh];
            if (null != Zh) {
              let Vh = nb(bh, Zh);
              if (this.dependencies.every((Bh => Bh instanceof Gh ? bh.facet(Bh) === hh.facet(Bh) : !(Bh instanceof Eh) || bh.field(Bh, !1) == hh.field(Bh, !1))) || (Oh ? rh(vh = Bh(hh), Vh, xh) : xh(vh = Bh(hh), Vh))) return hh.values[kh] = Vh, 0
            } else vh = Bh(hh);
            return hh.values[kh] = vh, 1
          }
        }
      }
    }

    function rh(hh, bh, Bh) {
      if (hh.length != bh.length) return !1;
      for (let xh = 0; xh < hh.length; xh++)
        if (!Bh(hh[xh], bh[xh])) return !1;
      return !0
    }

    function Uh(hh, bh) {
      let Bh = !1;
      for (let xh of bh) 1 & Rb(hh, xh) && (Bh = !0);
      return Bh
    }

    function Ah(hh, bh, Bh) {
      let xh = Bh.map((bh => hh[bh.id])),
        Vh = Bh.map((hh => hh.type)),
        kh = xh.filter((hh => !(1 & hh))),
        Oh = hh[bh.id] >> 1;

      function vh(hh) {
        let Bh = [];
        for (let bh = 0; bh < xh.length; bh++) {
          let kh = nb(hh, xh[bh]);
          if (2 == Vh[bh])
            for (let hh of kh) Bh.push(hh);
          else Bh.push(kh)
        }
        return bh.combine(Bh)
      }
      return {
        create(hh) {
          for (let bh of xh) Rb(hh, bh);
          return hh.values[Oh] = vh(hh), 1
        },
        update(hh, Bh) {
          if (!Uh(hh, kh)) return 0;
          let xh = vh(hh);
          return bh.compare(xh, hh.values[Oh]) ? 0 : (hh.values[Oh] = xh, 1)
        },
        reconfigure(hh, Vh) {
          let kh = Uh(hh, xh),
            Zh = Vh.config.facets[bh.id],
            Rh = Vh.facet(bh);
          if (Zh && !kh && yh(Bh, Zh)) return hh.values[Oh] = Rh, 0;
          let nh = vh(hh);
          return bh.compare(nh, Rh) ? (hh.values[Oh] = Rh, 0) : (hh.values[Oh] = nh, 1)
        }
      }
    }
    const Mh = Gh.define({
      static: !0
    });
    class Eh {
      constructor(hh, bh, Bh, xh, Vh) {
        this.id = hh, this.createF = bh, this.updateF = Bh, this.compareF = xh, this.spec = Vh, this.provides = void 0
      }
      static define(hh) {
        let bh = new Eh(eh++, hh.create, hh.update, hh.compare || ((hh, bh) => hh === bh), hh);
        return hh.provide && (bh.provides = hh.provide(bh)), bh
      }
      create(hh) {
        let bh = hh.facet(Mh).find((hh => hh.field == this));
        return ((null === bh || void 0 === bh ? void 0 : bh.create) || this.createF)(hh)
      }
      slot(hh) {
        let bh = hh[this.id] >> 1;
        return {
          create: hh => (hh.values[bh] = this.create(hh), 1),
          update: (hh, Bh) => {
            let xh = hh.values[bh],
              Vh = this.updateF(xh, Bh);
            return this.compareF(xh, Vh) ? 0 : (hh.values[bh] = Vh, 1)
          },
          reconfigure: (hh, Bh) => {
            let xh, Vh = hh.facet(Mh),
              kh = Bh.facet(Mh);
            return (xh = Vh.find((hh => hh.field == this))) && xh != kh.find((hh => hh.field == this)) ? (hh.values[bh] = xh.create(hh), 1) : null != Bh.config.address[this.id] ? (hh.values[bh] = Bh.field(this), 0) : (hh.values[bh] = this.create(hh), 1)
          }
        }
      }
      init(hh) {
        return [this, Mh.of({
          field: this,
          create: hh
        })]
      }
      get extension() {
        return this
      }
    }
    const uh = 4,
      hb = 3,
      bb = 2,
      Bb = 1;

    function xb(hh) {
      return bh => new kb(bh, hh)
    }
    const Vb = {
      highest: xb(0),
      high: xb(Bb),
      default: xb(bb),
      low: xb(hb),
      lowest: xb(uh)
    };
    class kb {
      constructor(hh, bh) {
        this.inner = hh, this.prec = bh
      }
    }
    class Ob {
      of(hh) {
        return new vb(this, hh)
      }
      reconfigure(hh) {
        return Ob.reconfigure.of({
          compartment: this,
          extension: hh
        })
      }
      get(hh) {
        return hh.config.compartments.get(this)
      }
    }
    class vb {
      constructor(hh, bh) {
        this.compartment = hh, this.inner = bh
      }
    }
    class Zb {
      constructor(hh, bh, Bh, xh, Vh, kh) {
        for (this.base = hh, this.compartments = bh, this.dynamicSlots = Bh, this.address = xh, this.staticValues = Vh, this.facets = kh, this.statusTemplate = []; this.statusTemplate.length < Bh.length;) this.statusTemplate.push(0)
      }
      staticFacet(hh) {
        let bh = this.address[hh.id];
        return null == bh ? hh.default : this.staticValues[bh >> 1]
      }
      static resolve(hh, bh, Bh) {
        let xh = [],
          Vh = Object.create(null),
          kh = new Map;
        for (let oh of function(hh, bh, Bh) {
            let xh = [
                [],
                [],
                [],
                [],
                []
              ],
              Vh = new Map;

            function kh(hh, Oh) {
              let vh = Vh.get(hh);
              if (null != vh) {
                if (vh <= Oh) return;
                let bh = xh[vh].indexOf(hh);
                bh > -1 && xh[vh].splice(bh, 1), hh instanceof vb && Bh.delete(hh.compartment)
              }
              if (Vh.set(hh, Oh), Array.isArray(hh))
                for (let bh of hh) kh(bh, Oh);
              else if (hh instanceof vb) {
                if (Bh.has(hh.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let xh = bh.get(hh.compartment) || hh.inner;
                Bh.set(hh.compartment, xh), kh(xh, Oh)
              } else if (hh instanceof kb) kh(hh.inner, hh.prec);
              else if (hh instanceof Eh) xh[Oh].push(hh), hh.provides && kh(hh.provides, Oh);
              else if (hh instanceof Ph) xh[Oh].push(hh), hh.facet.extensions && kh(hh.facet.extensions, bb);
              else {
                let bh = hh.extension;
                if (!bh) throw new Error(`Unrecognized extension value in extension set (${hh}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                kh(bh, Oh)
              }
            }
            return kh(hh, bb), xh.reduce(((hh, bh) => hh.concat(bh)))
          }(hh, bh, kh)) oh instanceof Eh ? xh.push(oh) : (Vh[oh.facet.id] || (Vh[oh.facet.id] = [])).push(oh);
        let Oh = Object.create(null),
          vh = [],
          Zh = [];
        for (let oh of xh) Oh[oh.id] = Zh.length << 1, Zh.push((hh => oh.slot(hh)));
        let Rh = null === Bh || void 0 === Bh ? void 0 : Bh.config.facets;
        for (let oh in Vh) {
          let hh = Vh[oh],
            bh = hh[0].facet,
            xh = Rh && Rh[oh] || [];
          if (hh.every((hh => 0 == hh.type)))
            if (Oh[bh.id] = vh.length << 1 | 1, yh(xh, hh)) vh.push(Bh.facet(bh));
            else {
              let xh = bh.combine(hh.map((hh => hh.value)));
              vh.push(Bh && bh.compare(xh, Bh.facet(bh)) ? Bh.facet(bh) : xh)
            }
          else {
            for (let bh of hh) 0 == bh.type ? (Oh[bh.id] = vh.length << 1 | 1, vh.push(bh.value)) : (Oh[bh.id] = Zh.length << 1, Zh.push((hh => bh.dynamicSlot(hh))));
            Oh[bh.id] = Zh.length << 1, Zh.push((Bh => Ah(Bh, bh, hh)))
          }
        }
        let nh = Zh.map((hh => hh(Oh)));
        return new Zb(hh, kh, nh, Oh, vh, Vh)
      }
    }

    function Rb(hh, bh) {
      if (1 & bh) return 2;
      let Bh = bh >> 1,
        xh = hh.status[Bh];
      if (4 == xh) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & xh) return xh;
      hh.status[Bh] = 4;
      let Vh = hh.computeSlot(hh, hh.config.dynamicSlots[Bh]);
      return hh.status[Bh] = 2 | Vh
    }

    function nb(hh, bh) {
      return 1 & bh ? hh.config.staticValues[bh >> 1] : hh.values[bh >> 1]
    }
    const ob = Gh.define(),
      Wb = Gh.define({
        combine: hh => hh.some((hh => hh)),
        static: !0
      }),
      Tb = Gh.define({
        combine: hh => hh.length ? hh[0] : void 0,
        static: !0
      }),
      Hb = Gh.define(),
      tb = Gh.define(),
      fb = Gh.define(),
      Xb = Gh.define({
        combine: hh => !!hh.length && hh[0]
      });
    class Kb {
      constructor(hh, bh) {
        this.type = hh, this.value = bh
      }
      static define() {
        return new mb
      }
    }
    class mb {
      of(hh) {
        return new Kb(this, hh)
      }
    }
    class wb {
      constructor(hh) {
        this.map = hh
      }
      of(hh) {
        return new lb(this, hh)
      }
    }
    class lb {
      constructor(hh, bh) {
        this.type = hh, this.value = bh
      }
      map(hh) {
        let bh = this.type.map(this.value, hh);
        return void 0 === bh ? void 0 : bh == this.value ? this : new lb(this.type, bh)
      }
      is(hh) {
        return this.type == hh
      }
      static define() {
        return new wb((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (hh => hh))
      }
      static mapEffects(hh, bh) {
        if (!hh.length) return hh;
        let Bh = [];
        for (let xh of hh) {
          let hh = xh.map(bh);
          hh && Bh.push(hh)
        }
        return Bh
      }
    }
    lb.reconfigure = lb.define(), lb.appendConfig = lb.define();
    class Cb {
      constructor(hh, bh, Bh, xh, Vh, kh) {
        this.startState = hh, this.changes = bh, this.selection = Bh, this.effects = xh, this.annotations = Vh, this.scrollIntoView = kh, this._doc = null, this._state = null, Bh && jh(Bh, bh.newLength), Vh.some((hh => hh.type == Cb.time)) || (this.annotations = Vh.concat(Cb.time.of(Date.now())))
      }
      static create(hh, bh, Bh, xh, Vh, kh) {
        return new Cb(hh, bh, Bh, xh, Vh, kh)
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
      annotation(hh) {
        for (let bh of this.annotations)
          if (bh.type == hh) return bh.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(hh) {
        let bh = this.annotation(Cb.userEvent);
        return !(!bh || !(bh == hh || bh.length > hh.length && bh.slice(0, hh.length) == hh && "." == bh[hh.length]))
      }
    }

    function ib(hh, bh) {
      let Bh = [];
      for (let xh = 0, Vh = 0;;) {
        let kh, Oh;
        if (xh < hh.length && (Vh == bh.length || bh[Vh] >= hh[xh])) kh = hh[xh++], Oh = hh[xh++];
        else {
          if (!(Vh < bh.length)) return Bh;
          kh = bh[Vh++], Oh = bh[Vh++]
        }!Bh.length || Bh[Bh.length - 1] < kh ? Bh.push(kh, Oh) : Bh[Bh.length - 1] < Oh && (Bh[Bh.length - 1] = Oh)
      }
    }

    function Yb(hh, bh, Bh) {
      var xh;
      let Vh, kh, Oh;
      return Bh ? (Vh = bh.changes, kh = ah.empty(bh.changes.length), Oh = hh.changes.compose(bh.changes)) : (Vh = bh.changes.map(hh.changes), kh = hh.changes.mapDesc(bh.changes, !0), Oh = hh.changes.compose(Vh)), {
        changes: Oh,
        selection: bh.selection ? bh.selection.map(kh) : null === (xh = hh.selection) || void 0 === xh ? void 0 : xh.map(Vh),
        effects: lb.mapEffects(hh.effects, Vh).concat(lb.mapEffects(bh.effects, kh)),
        annotations: hh.annotations.length ? hh.annotations.concat(bh.annotations) : bh.annotations,
        scrollIntoView: hh.scrollIntoView || bh.scrollIntoView
      }
    }

    function Qb(hh, bh, Bh) {
      let xh = bh.selection,
        Vh = db(bh.annotations);
      return bh.userEvent && (Vh = Vh.concat(Cb.userEvent.of(bh.userEvent))), {
        changes: bh.changes instanceof ah ? bh.changes : ah.of(bh.changes || [], Bh, hh.facet(Tb)),
        selection: xh && (xh instanceof Dh ? xh : Dh.single(xh.anchor, xh.head)),
        effects: db(bh.effects),
        annotations: Vh,
        scrollIntoView: !!bh.scrollIntoView
      }
    }

    function Lb(hh, bh, Bh) {
      let xh = Qb(hh, bh.length ? bh[0] : {}, hh.doc.length);
      bh.length && !1 === bh[0].filter && (Bh = !1);
      for (let kh = 1; kh < bh.length; kh++) {
        !1 === bh[kh].filter && (Bh = !1);
        let Vh = !!bh[kh].sequential;
        xh = Yb(xh, Qb(hh, bh[kh], Vh ? xh.changes.newLength : hh.doc.length), Vh)
      }
      let Vh = Cb.create(hh, xh.changes, xh.selection, xh.effects, xh.annotations, xh.scrollIntoView);
      return function(hh) {
        let bh = hh.startState,
          Bh = bh.facet(fb),
          xh = hh;
        for (let Vh = Bh.length - 1; Vh >= 0; Vh--) {
          let kh = Bh[Vh](hh);
          kh && Object.keys(kh).length && (xh = Yb(xh, Qb(bh, kh, hh.changes.newLength), !0))
        }
        return xh == hh ? hh : Cb.create(bh, hh.changes, hh.selection, xh.effects, xh.annotations, xh.scrollIntoView)
      }(Bh ? function(hh) {
        let bh = hh.startState,
          Bh = !0;
        for (let Vh of bh.facet(Hb)) {
          let bh = Vh(hh);
          if (!1 === bh) {
            Bh = !1;
            break
          }
          Array.isArray(bh) && (Bh = !0 === Bh ? bh : ib(Bh, bh))
        }
        if (!0 !== Bh) {
          let xh, Vh;
          if (!1 === Bh) Vh = hh.changes.invertedDesc, xh = ah.empty(bh.doc.length);
          else {
            let bh = hh.changes.filter(Bh);
            xh = bh.changes, Vh = bh.filtered.mapDesc(bh.changes).invertedDesc
          }
          hh = Cb.create(bh, xh, hh.selection && hh.selection.map(Vh), lb.mapEffects(hh.effects, Vh), hh.annotations, hh.scrollIntoView)
        }
        let xh = bh.facet(tb);
        for (let Vh = xh.length - 1; Vh >= 0; Vh--) {
          let Bh = xh[Vh](hh);
          hh = Bh instanceof Cb ? Bh : Array.isArray(Bh) && 1 == Bh.length && Bh[0] instanceof Cb ? Bh[0] : Lb(bh, db(Bh), !1)
        }
        return hh
      }(Vh) : Vh)
    }
    Cb.time = Kb.define(), Cb.userEvent = Kb.define(), Cb.addToHistory = Kb.define(), Cb.remote = Kb.define();
    const pb = [];

    function db(hh) {
      return null == hh ? pb : Array.isArray(hh) ? hh : [hh]
    }
    var Ib = function(hh) {
      return hh[hh.Word = 0] = "Word", hh[hh.Space = 1] = "Space", hh[hh.Other = 2] = "Other", hh
    }(Ib || (Ib = {}));
    const Jb = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let Sb;
    try {
      Sb = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (BB) {}

    function ab(hh) {
      return bh => {
        if (!/\S/.test(bh)) return Ib.Space;
        if (function(hh) {
            if (Sb) return Sb.test(hh);
            for (let bh = 0; bh < hh.length; bh++) {
              let Bh = hh[bh];
              if (/\w/.test(Bh) || Bh > "\x80" && (Bh.toUpperCase() != Bh.toLowerCase() || Jb.test(Bh))) return !0
            }
            return !1
          }(bh)) return Ib.Word;
        for (let Bh = 0; Bh < hh.length; Bh++)
          if (bh.indexOf(hh[Bh]) > -1) return Ib.Word;
        return Ib.Other
      }
    }
    class Nb {
      constructor(hh, bh, Bh, xh, Vh, kh) {
        this.config = hh, this.doc = bh, this.selection = Bh, this.values = xh, this.status = hh.statusTemplate.slice(), this.computeSlot = Vh, kh && (kh._state = this);
        for (let Oh = 0; Oh < this.config.dynamicSlots.length; Oh++) Rb(this, Oh << 1);
        this.computeSlot = null
      }
      field(hh) {
        let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Bh = this.config.address[hh.id];
        if (null != Bh) return Rb(this, Bh), nb(this, Bh);
        if (bh) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
        return Lb(this, bh, !0)
      }
      applyTransaction(hh) {
        let bh, Bh = this.config,
          {
            base: xh,
            compartments: Vh
          } = Bh;
        for (let Oh of hh.effects) Oh.is(Ob.reconfigure) ? (Bh && (Vh = new Map, Bh.compartments.forEach(((hh, bh) => Vh.set(bh, hh))), Bh = null), Vh.set(Oh.value.compartment, Oh.value.extension)) : Oh.is(lb.reconfigure) ? (Bh = null, xh = Oh.value) : Oh.is(lb.appendConfig) && (Bh = null, xh = db(xh).concat(Oh.value));
        if (Bh) bh = hh.startState.values.slice();
        else {
          Bh = Zb.resolve(xh, Vh, this), bh = new Nb(Bh, this.doc, this.selection, Bh.dynamicSlots.map((() => null)), ((hh, bh) => bh.reconfigure(hh, this)), null).values
        }
        let kh = hh.startState.facet(Wb) ? hh.newSelection : hh.newSelection.asSingle();
        new Nb(Bh, hh.newDoc, kh, bh, ((bh, Bh) => Bh.update(bh, hh)), hh)
      }
      replaceSelection(hh) {
        return "string" == typeof hh && (hh = this.toText(hh)), this.changeByRange((bh => ({
          changes: {
            from: bh.from,
            to: bh.to,
            insert: hh
          },
          range: Dh.cursor(bh.from + hh.length)
        })))
      }
      changeByRange(hh) {
        let bh = this.selection,
          Bh = hh(bh.eW[0]),
          xh = this.changes(Bh.changes),
          Vh = [Bh.range],
          kh = db(Bh.effects);
        for (let Oh = 1; Oh < bh.eW.length; Oh++) {
          let Bh = hh(bh.eW[Oh]),
            vh = this.changes(Bh.changes),
            Zh = vh.map(xh);
          for (let hh = 0; hh < Oh; hh++) Vh[hh] = Vh[hh].map(Zh);
          let Rh = xh.mapDesc(vh, !0);
          Vh.push(Bh.range.map(Rh)), xh = xh.compose(Zh), kh = lb.mapEffects(kh, Zh).concat(lb.mapEffects(db(Bh.effects), Rh))
        }
        return {
          changes: xh,
          selection: Dh.create(Vh, bh.mainIndex),
          effects: kh
        }
      }
      changes() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return hh instanceof ah ? hh : ah.of(hh, this.doc.length, this.facet(Nb.lineSeparator))
      }
      toText(hh) {
        return th.of(hh.split(this.facet(Nb.lineSeparator) || Ih))
      }
      sliceDoc() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(hh, bh, this.lineBreak)
      }
      facet(hh) {
        let bh = this.config.address[hh.id];
        return null == bh ? hh.default : (Rb(this, bh), nb(this, bh))
      }
      toJSON(hh) {
        let bh = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (hh)
          for (let Bh in hh) {
            let xh = hh[Bh];
            xh instanceof Eh && null != this.config.address[xh.id] && (bh[Bh] = xh.spec.toJSON(this.field(hh[Bh]), this))
          }
        return bh
      }
      static fromJSON(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Bh = arguments.length > 2 ? arguments[2] : void 0;
        if (!hh || "string" != typeof hh.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let xh = [];
        if (Bh)
          for (let Vh in Bh)
            if (Object.prototype.hasOwnProperty.call(hh, Vh)) {
              let bh = Bh[Vh],
                kh = hh[Vh];
              xh.push(bh.init((hh => bh.spec.fromJSON(kh, hh))))
            } return Nb.create({
          doc: hh.doc,
          selection: Dh.fromJSON(hh.selection),
          extensions: bh.extensions ? xh.concat([bh.extensions]) : xh
        })
      }
      static create() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          bh = Zb.resolve(hh.extensions || [], new Map),
          Bh = hh.doc instanceof th ? hh.doc : th.of((hh.doc || "").split(bh.staticFacet(Nb.lineSeparator) || Ih)),
          xh = hh.selection ? hh.selection instanceof Dh ? hh.selection : Dh.single(hh.selection.anchor, hh.selection.head) : Dh.single(0);
        return jh(xh, Bh.length), bh.staticFacet(Wb) || (xh = xh.asSingle()), new Nb(bh, Bh, xh, bh.dynamicSlots.map((() => null)), ((hh, bh) => bh.create(hh)), null)
      }
      get tabSize() {
        return this.facet(Nb.tabSize)
      }
      get lineBreak() {
        return this.facet(Nb.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(Xb)
      }
      phrase(hh) {
        for (var bh = arguments.length, Bh = new Array(bh > 1 ? bh - 1 : 0), xh = 1; xh < bh; xh++) Bh[xh - 1] = arguments[xh];
        for (let Vh of this.facet(Nb.phrases))
          if (Object.prototype.hasOwnProperty.call(Vh, hh)) {
            hh = Vh[hh];
            break
          } return Bh.length && (hh = hh.replace(/\$(\$|\d*)/g, ((hh, bh) => {
          if ("$" == bh) return "$";
          let xh = +(bh || 1);
          return !xh || xh > Bh.length ? hh : Bh[xh - 1]
        }))), hh
      }
      languageDataAt(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          xh = [];
        for (let Vh of this.facet(ob))
          for (let kh of Vh(this, bh, Bh)) Object.prototype.hasOwnProperty.call(kh, hh) && xh.push(kh[hh]);
        return xh
      }
      charCategorizer(hh) {
        let bh = this.languageDataAt("wordChars", hh);
        return ab(bh.length ? bh[0] : "")
      }
      wordAt(hh) {
        let {
          text: bh,
          from: Bh,
          length: xh
        } = this.doc.lineAt(hh), Vh = this.charCategorizer(hh), kh = hh - Bh, Oh = hh - Bh;
        for (; kh > 0;) {
          let hh = Qh(bh, kh, !1);
          if (Vh(bh.slice(hh, kh)) != Ib.Word) break;
          kh = hh
        }
        for (; Oh < xh;) {
          let hh = Qh(bh, Oh);
          if (Vh(bh.slice(Oh, hh)) != Ib.Word) break;
          Oh = hh
        }
        return kh == Oh ? null : Dh.range(kh + Bh, Oh + Bh)
      }
    }

    function gb(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        xh = {};
      for (let Vh of hh)
        for (let hh of Object.keys(Vh)) {
          let bh = Vh[hh],
            kh = xh[hh];
          if (void 0 === kh) xh[hh] = bh;
          else if (kh === bh || void 0 === bh);
          else {
            if (!Object.hasOwnProperty.call(Bh, hh)) throw new Error("Config merge conflict for field " + hh);
            xh[hh] = Bh[hh](kh, bh)
          }
        }
      for (let Vh in bh) void 0 === xh[Vh] && (xh[Vh] = bh[Vh]);
      return xh
    }
    Nb.allowMultipleSelections = Wb, Nb.tabSize = Gh.define({
      combine: hh => hh.length ? hh[0] : 4
    }), Nb.lineSeparator = Tb, Nb.readOnly = Xb, Nb.phrases = Gh.define({
      compare(hh, bh) {
        let Bh = Object.keys(hh),
          xh = Object.keys(bh);
        return Bh.length == xh.length && Bh.every((Bh => hh[Bh] == bh[Bh]))
      }
    }), Nb.languageData = ob, Nb.changeFilter = Hb, Nb.transactionFilter = tb, Nb.transactionExtender = fb, Ob.reconfigure = lb.define();
    class Fb {
      eq(hh) {
        return this == hh
      }
      range(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh;
        return qb.create(hh, bh, this)
      }
    }

    function sb(hh, bh) {
      return hh == bh || hh.constructor == bh.constructor && hh.eq(bh)
    }
    Fb.prototype.startSide = Fb.prototype.endSide = 0, Fb.prototype.point = !1, Fb.prototype.mapMode = Jh.TrackDel;
    class qb {
      constructor(hh, bh, Bh) {
        this.from = hh, this.to = bh, this.value = Bh
      }
      static create(hh, bh, Bh) {
        return new qb(hh, bh, Bh)
      }
    }

    function zb(hh, bh) {
      return hh.from - bh.from || hh.value.startSide - bh.value.startSide
    }
    class cb {
      constructor(hh, bh, Bh, xh) {
        this.from = hh, this.to = bh, this.value = Bh, this.maxPoint = xh
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Vh = Bh ? this.to : this.from;
        for (let kh = xh, Oh = Vh.length;;) {
          if (kh == Oh) return kh;
          let xh = kh + Oh >> 1,
            vh = Vh[xh] - hh || (Bh ? this.value[xh].endSide : this.value[xh].startSide) - bh;
          if (xh == kh) return vh >= 0 ? kh : Oh;
          vh >= 0 ? Oh = xh : kh = xh + 1
        }
      }
      between(hh, bh, Bh, xh) {
        for (let Vh = this.findIndex(bh, -1e9, !0), kh = this.findIndex(Bh, 1e9, !1, Vh); Vh < kh; Vh++)
          if (!1 === xh(this.from[Vh] + hh, this.to[Vh] + hh, this.value[Vh])) return !1
      }
      map(hh, bh) {
        let Bh = [],
          xh = [],
          Vh = [],
          kh = -1,
          Oh = -1;
        for (let vh = 0; vh < this.value.length; vh++) {
          let Zh, Rh, nh = this.value[vh],
            oh = this.from[vh] + hh,
            Wh = this.to[vh] + hh;
          if (oh == Wh) {
            let hh = bh.mapPos(oh, nh.startSide, nh.mapMode);
            if (null == hh) continue;
            if (Zh = Rh = hh, nh.startSide != nh.endSide && (Rh = bh.mapPos(oh, nh.endSide), Rh < Zh)) continue
          } else if (Zh = bh.mapPos(oh, nh.startSide), Rh = bh.mapPos(Wh, nh.endSide), Zh > Rh || Zh == Rh && nh.startSide > 0 && nh.endSide <= 0) continue;
          (Rh - Zh || nh.endSide - nh.startSide) < 0 || (kh < 0 && (kh = Zh), nh.point && (Oh = Math.max(Oh, Rh - Zh)), Bh.push(nh), xh.push(Zh - kh), Vh.push(Rh - kh))
        }
        return {
          mapped: Bh.length ? new cb(xh, Vh, Bh, Oh) : null,
          pos: kh
        }
      }
    }
    class Db {
      constructor(hh, bh, Bh, xh) {
        this.chunkPos = hh, this.chunk = bh, this.nextLayer = Bh, this.maxPoint = xh
      }
      static create(hh, bh, Bh, xh) {
        return new Db(hh, bh, Bh, xh)
      }
      get length() {
        let hh = this.chunk.length - 1;
        return hh < 0 ? 0 : Math.max(this.chunkEnd(hh), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let hh = this.nextLayer.size;
        for (let bh of this.chunk) hh += bh.value.length;
        return hh
      }
      chunkEnd(hh) {
        return this.chunkPos[hh] + this.chunk[hh].length
      }
      update(hh) {
        let {
          add: bh = [],
          sort: Bh = !1,
          filterFrom: xh = 0,
          filterTo: Vh = this.length
        } = hh, kh = hh.filter;
        if (0 == bh.length && !kh) return this;
        if (Bh && (bh = bh.slice().sort(zb)), this.isEmpty) return bh.length ? Db.of(bh) : this;
        let Oh = new Gb(this, null, -1).goto(0),
          vh = 0,
          Zh = [],
          Rh = new jb;
        for (; Oh.value || vh < bh.length;)
          if (vh < bh.length && (Oh.from - bh[vh].from || Oh.startSide - bh[vh].value.startSide) >= 0) {
            let hh = bh[vh++];
            Rh.addInner(hh.from, hh.to, hh.value) || Zh.push(hh)
          } else 1 == Oh.rangeIndex && Oh.chunkIndex < this.chunk.length && (vh == bh.length || this.chunkEnd(Oh.chunkIndex) < bh[vh].from) && (!kh || xh > this.chunkEnd(Oh.chunkIndex) || Vh < this.chunkPos[Oh.chunkIndex]) && Rh.addChunk(this.chunkPos[Oh.chunkIndex], this.chunk[Oh.chunkIndex]) ? Oh.nextChunk() : ((!kh || xh > Oh.to || Vh < Oh.from || kh(Oh.from, Oh.to, Oh.value)) && (Rh.addInner(Oh.from, Oh.to, Oh.value) || Zh.push(qb.create(Oh.from, Oh.to, Oh.value))), Oh.next());
        return Rh.finishInner(this.nextLayer.isEmpty && !Zh.length ? Db.empty : this.nextLayer.update({
          add: Zh,
          filter: kh,
          filterFrom: xh,
          filterTo: Vh
        }))
      }
      map(hh) {
        if (hh.empty || this.isEmpty) return this;
        let bh = [],
          Bh = [],
          xh = -1;
        for (let kh = 0; kh < this.chunk.length; kh++) {
          let Vh = this.chunkPos[kh],
            Oh = this.chunk[kh],
            vh = hh.touchesRange(Vh, Vh + Oh.length);
          if (!1 === vh) xh = Math.max(xh, Oh.maxPoint), bh.push(Oh), Bh.push(hh.mapPos(Vh));
          else if (!0 === vh) {
            let {
              mapped: kh,
              pos: vh
            } = Oh.map(Vh, hh);
            kh && (xh = Math.max(xh, kh.maxPoint), bh.push(kh), Bh.push(vh))
          }
        }
        let Vh = this.nextLayer.map(hh);
        return 0 == bh.length ? Vh : new Db(Bh, bh, Vh || Db.empty, xh)
      }
      between(hh, bh, Bh) {
        if (!this.isEmpty) {
          for (let xh = 0; xh < this.chunk.length; xh++) {
            let Vh = this.chunkPos[xh],
              kh = this.chunk[xh];
            if (bh >= Vh && hh <= Vh + kh.length && !1 === kh.between(Vh, hh - Vh, bh - Vh, Bh)) return
          }
          this.nextLayer.between(hh, bh, Bh)
        }
      }
      iter() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return yb.from([this]).goto(hh)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return yb.from(hh).goto(bh)
      }
      static compare(hh, bh, Bh, xh) {
        let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          kh = hh.filter((hh => hh.maxPoint > 0 || !hh.isEmpty && hh.maxPoint >= Vh)),
          Oh = bh.filter((hh => hh.maxPoint > 0 || !hh.isEmpty && hh.maxPoint >= Vh)),
          vh = eb(kh, Oh, Bh),
          Zh = new rb(kh, vh, Vh),
          Rh = new rb(Oh, vh, Vh);
        Bh.iterGaps(((hh, bh, Bh) => Ub(Zh, hh, Rh, bh, Bh, xh))), Bh.empty && 0 == Bh.length && Ub(Zh, 0, Rh, 0, 0, xh)
      }
      static eq(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          xh = arguments.length > 3 ? arguments[3] : void 0;
        null == xh && (xh = 999999999);
        let Vh = hh.filter((hh => !hh.isEmpty && bh.indexOf(hh) < 0)),
          kh = bh.filter((bh => !bh.isEmpty && hh.indexOf(bh) < 0));
        if (Vh.length != kh.length) return !1;
        if (!Vh.length) return !0;
        let Oh = eb(Vh, kh),
          vh = new rb(Vh, Oh, 0).goto(Bh),
          Zh = new rb(kh, Oh, 0).goto(Bh);
        for (;;) {
          if (vh.to != Zh.to || !Ab(vh.active, Zh.active) || vh.point && (!Zh.point || !sb(vh.point, Zh.point))) return !1;
          if (vh.to > xh) return !0;
          vh.next(), Zh.next()
        }
      }
      static spans(hh, bh, Bh, xh) {
        let Vh = new rb(hh, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(bh),
          kh = bh,
          Oh = Vh.openStart;
        for (;;) {
          let hh = Math.min(Vh.to, Bh);
          if (Vh.point) {
            let Bh = Vh.activeForPoint(Vh.to),
              vh = Vh.pointFrom < bh ? Bh.length + 1 : Vh.point.startSide < 0 ? Bh.length : Math.min(Bh.length, Oh);
            xh.point(kh, hh, Vh.point, Bh, vh, Vh.pointRank), Oh = Math.min(Vh.openEnd(hh), Bh.length)
          } else hh > kh && (xh.span(kh, hh, Vh.active, Oh), Oh = Vh.openEnd(hh));
          if (Vh.to > Bh) return Oh + (Vh.point && Vh.to > Bh ? 1 : 0);
          kh = Vh.to, Vh.next()
        }
      }
      static of (hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Bh = new jb;
        for (let xh of hh instanceof qb ? [hh] : bh ? function(hh) {
            if (hh.length > 1)
              for (let bh = hh[0], Bh = 1; Bh < hh.length; Bh++) {
                let xh = hh[Bh];
                if (zb(bh, xh) > 0) return hh.slice().sort(zb);
                bh = xh
              }
            return hh
          }(hh) : hh) Bh.add(xh.from, xh.to, xh.value);
        return Bh.finish()
      }
      static join(hh) {
        if (!hh.length) return Db.empty;
        let bh = hh[hh.length - 1];
        for (let Bh = hh.length - 2; Bh >= 0; Bh--)
          for (let xh = hh[Bh]; xh != Db.empty; xh = xh.nextLayer) bh = new Db(xh.chunkPos, xh.chunk, bh, Math.max(xh.maxPoint, bh.maxPoint));
        return bh
      }
    }
    Db.empty = new Db([], [], null, -1), Db.empty.nextLayer = Db.empty;
    class jb {
      finishChunk(hh) {
        this.chunks.push(new cb(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, hh && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(hh, bh, Bh) {
        this.addInner(hh, bh, Bh) || (this.nextLayer || (this.nextLayer = new jb)).add(hh, bh, Bh)
      }
      addInner(hh, bh, Bh) {
        let xh = hh - this.lastTo || Bh.startSide - this.last.endSide;
        if (xh <= 0 && (hh - this.lastFrom || Bh.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(xh < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = hh), this.from.push(hh - this.chunkStart), this.to.push(bh - this.chunkStart), this.last = Bh, this.lastFrom = hh, this.lastTo = bh, this.value.push(Bh), Bh.point && (this.maxPoint = Math.max(this.maxPoint, bh - hh)), !0)
      }
      addChunk(hh, bh) {
        if ((hh - this.lastTo || bh.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, bh.maxPoint), this.chunks.push(bh), this.chunkPos.push(hh);
        let Bh = bh.value.length - 1;
        return this.last = bh.value[Bh], this.lastFrom = bh.from[Bh] + hh, this.lastTo = bh.to[Bh] + hh, !0
      }
      finish() {
        return this.finishInner(Db.empty)
      }
      finishInner(hh) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return hh;
        let bh = Db.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(hh) : hh, this.setMaxPoint);
        return this.from = null, bh
      }
    }

    function eb(hh, bh, Bh) {
      let xh = new Map;
      for (let kh of hh)
        for (let hh = 0; hh < kh.chunk.length; hh++) kh.chunk[hh].maxPoint <= 0 && xh.set(kh.chunk[hh], kh.chunkPos[hh]);
      let Vh = new Set;
      for (let kh of bh)
        for (let hh = 0; hh < kh.chunk.length; hh++) {
          let bh = xh.get(kh.chunk[hh]);
          null == bh || (Bh ? Bh.mapPos(bh) : bh) != kh.chunkPos[hh] || (null === Bh || void 0 === Bh ? void 0 : Bh.touchesRange(bh, bh + kh.chunk[hh].length)) || Vh.add(kh.chunk[hh])
        }
      return Vh
    }
    class Gb {
      constructor(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = hh, this.skip = bh, this.minPoint = Bh, this.rank = xh
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(hh, bh, !1), this
      }
      gotoInner(hh, bh, Bh) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let bh = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(bh) || this.layer.chunkEnd(this.chunkIndex) < hh || bh.maxPoint < this.minPoint)) break;
          this.chunkIndex++, Bh = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let xh = this.layer.chunk[this.chunkIndex].findIndex(hh - this.layer.chunkPos[this.chunkIndex], bh, !0);
          (!Bh || this.rangeIndex < xh) && this.setRangeIndex(xh)
        }
        this.next()
      }
      forward(hh, bh) {
        (this.to - hh || this.endSide - bh) < 0 && this.gotoInner(hh, bh, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let hh = this.layer.chunkPos[this.chunkIndex],
              bh = this.layer.chunk[this.chunkIndex],
              Bh = hh + bh.from[this.rangeIndex];
            if (this.from = Bh, this.to = hh + bh.to[this.rangeIndex], this.value = bh.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
          }
        }
      }
      setRangeIndex(hh) {
        if (hh == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = hh
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(hh) {
        return this.from - hh.from || this.startSide - hh.startSide || this.rank - hh.rank || this.to - hh.to || this.endSide - hh.endSide
      }
    }
    class yb {
      constructor(hh) {
        this.heap = hh
      }
      static from(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          xh = [];
        for (let Vh = 0; Vh < hh.length; Vh++)
          for (let kh = hh[Vh]; !kh.isEmpty; kh = kh.nextLayer) kh.maxPoint >= Bh && xh.push(new Gb(kh, bh, Bh, Vh));
        return 1 == xh.length ? xh[0] : new yb(xh)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let Bh of this.heap) Bh.goto(hh, bh);
        for (let Bh = this.heap.length >> 1; Bh >= 0; Bh--) Pb(this.heap, Bh);
        return this.next(), this
      }
      forward(hh, bh) {
        for (let Bh of this.heap) Bh.forward(hh, bh);
        for (let Bh = this.heap.length >> 1; Bh >= 0; Bh--) Pb(this.heap, Bh);
        (this.to - hh || this.value.endSide - bh) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let hh = this.heap[0];
          this.from = hh.from, this.to = hh.to, this.value = hh.value, this.rank = hh.rank, hh.value && hh.next(), Pb(this.heap, 0)
        }
      }
    }

    function Pb(hh, bh) {
      for (let Bh = hh[bh];;) {
        let xh = 1 + (bh << 1);
        if (xh >= hh.length) break;
        let Vh = hh[xh];
        if (xh + 1 < hh.length && Vh.compare(hh[xh + 1]) >= 0 && (Vh = hh[xh + 1], xh++), Bh.compare(Vh) < 0) break;
        hh[xh] = Bh, hh[bh] = Vh, bh = xh
      }
    }
    class rb {
      constructor(hh, bh, Bh) {
        this.minPoint = Bh, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = yb.from(hh, bh, Bh)
      }
      goto(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(hh, bh), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = hh, this.endSide = bh, this.openStart = -1, this.next(), this
      }
      forward(hh, bh) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - hh || this.active[this.minActive].endSide - bh) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(hh, bh)
      }
      removeActive(hh) {
        Mb(this.active, hh), Mb(this.activeTo, hh), Mb(this.activeRank, hh), this.minActive = ub(this.active, this.activeTo)
      }
      addActive(hh) {
        let bh = 0,
          {
            value: Bh,
            to: xh,
            rank: Vh
          } = this.cursor;
        for (; bh < this.activeRank.length && (Vh - this.activeRank[bh] || xh - this.activeTo[bh]) > 0;) bh++;
        Eb(this.active, bh, Bh), Eb(this.activeTo, bh, xh), Eb(this.activeRank, bh, Vh), hh && Eb(hh, bh, this.cursor.from), this.minActive = ub(this.active, this.activeTo)
      }
      next() {
        let hh = this.to,
          bh = this.point;
        this.point = null;
        let Bh = this.openStart < 0 ? [] : null;
        for (;;) {
          let xh = this.minActive;
          if (xh > -1 && (this.activeTo[xh] - this.cursor.from || this.active[xh].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[xh] > hh) {
              this.to = this.activeTo[xh], this.endSide = this.active[xh].endSide;
              break
            }
            this.removeActive(xh), Bh && Mb(Bh, xh)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > hh) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let hh = this.cursor.value;
              if (hh.point) {
                if (!(bh && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = hh, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = hh.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(Bh), this.cursor.next()
            }
          }
        }
        if (Bh) {
          this.openStart = 0;
          for (let bh = Bh.length - 1; bh >= 0 && Bh[bh] < hh; bh--) this.openStart++
        }
      }
      activeForPoint(hh) {
        if (!this.active.length) return this.active;
        let bh = [];
        for (let Bh = this.active.length - 1; Bh >= 0 && !(this.activeRank[Bh] < this.pointRank); Bh--)(this.activeTo[Bh] > hh || this.activeTo[Bh] == hh && this.active[Bh].endSide >= this.point.endSide) && bh.push(this.active[Bh]);
        return bh.reverse()
      }
      openEnd(hh) {
        let bh = 0;
        for (let Bh = this.activeTo.length - 1; Bh >= 0 && this.activeTo[Bh] > hh; Bh--) bh++;
        return bh
      }
    }

    function Ub(hh, bh, Bh, xh, Vh, kh) {
      hh.goto(bh), Bh.goto(xh);
      let Oh = xh + Vh,
        vh = xh,
        Zh = xh - bh,
        Rh = !!kh.boundChange;
      for (let nh = !1;;) {
        let bh = hh.to + Zh - Bh.to,
          xh = bh || hh.endSide - Bh.endSide,
          Vh = xh < 0 ? hh.to + Zh : Bh.to,
          oh = Math.min(Vh, Oh);
        if (hh.point || Bh.point ? (hh.point && Bh.point && sb(hh.point, Bh.point) && Ab(hh.activeForPoint(hh.to), Bh.activeForPoint(Bh.to)) || kh.comparePoint(vh, oh, hh.point, Bh.point), nh = !1) : (nh && kh.boundChange(vh), oh > vh && !Ab(hh.active, Bh.active) && kh.compareRange(vh, oh, hh.active, Bh.active), Rh && oh < Oh && (bh || hh.openEnd(Vh) != Bh.openEnd(Vh)) && (nh = !0)), Vh > Oh) break;
        vh = Vh, xh <= 0 && hh.next(), xh >= 0 && Bh.next()
      }
    }

    function Ab(hh, bh) {
      if (hh.length != bh.length) return !1;
      for (let Bh = 0; Bh < hh.length; Bh++)
        if (hh[Bh] != bh[Bh] && !sb(hh[Bh], bh[Bh])) return !1;
      return !0
    }

    function Mb(hh, bh) {
      for (let Bh = bh, xh = hh.length - 1; Bh < xh; Bh++) hh[Bh] = hh[Bh + 1];
      hh.pop()
    }

    function Eb(hh, bh, Bh) {
      for (let xh = hh.length - 1; xh >= bh; xh--) hh[xh + 1] = hh[xh];
      hh[bh] = Bh
    }

    function ub(hh, bh) {
      let Bh = -1,
        xh = 1e9;
      for (let Vh = 0; Vh < bh.length; Vh++)(bh[Vh] - xh || hh[Vh].endSide - hh[Bh].endSide) < 0 && (Bh = Vh, xh = bh[Vh]);
      return Bh
    }

    function hB(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hh.length,
        xh = 0;
      for (let Vh = 0; Vh < Bh && Vh < hh.length;) 9 == hh.charCodeAt(Vh) ? (xh += bh - xh % bh, Vh++) : (xh++, Vh = Qh(hh, Vh));
      return xh
    }

    function bB(hh, bh, Bh, xh) {
      for (let Vh = 0, kh = 0;;) {
        if (kh >= bh) return Vh;
        if (Vh == hh.length) break;
        kh += 9 == hh.charCodeAt(Vh) ? Bh - kh % Bh : 1, Vh = Qh(hh, Vh)
      }
      return !0 === xh ? -1 : hh.length
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);