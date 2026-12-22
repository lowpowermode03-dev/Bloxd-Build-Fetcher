export const id = 359;
export const ids = [359];
export const modules = {
  54586: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => pm,
      c: () => Dk,
      ChangeSet: () => ak,
      g: () => um,
      k: () => Bk,
      l: () => Em,
      o: () => Vk,
      p: () => uk,
      q: () => cm,
      w: () => Nm,
      u: () => Wm,
      y: () => Om,
      C: () => om,
      G: () => sk,
      K: () => Xk,
      L: () => Rm,
      O: () => Ik,
      S: () => vk,
      U: () => Ym,
      W: () => GG,
      X: () => ik,
      Z: () => QG,
      _: () => Tk
    });
    let Qk = [],
      hk = [];

    function ck(kk) {
      if (kk < 768) return !1;
      for (let mk = 0, Gk = Qk.length;;) {
        let ck = mk + Gk >> 1;
        if (kk < Qk[ck]) Gk = ck;
        else {
          if (!(kk >= hk[ck])) return !0;
          mk = ck + 1
        }
        if (mk == Gk) return !1
      }
    }

    function xk(kk) {
      return kk >= 127462 && kk <= 127487
    }(() => {
      let kk = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((kk => kk ? parseInt(kk, 36) : 1));
      for (let mk = 0, Gk = 0; mk < kk.length; mk++)(mk % 2 ? hk : Qk).push(Gk += kk[mk])
    })();
    const Hk = 8205;

    function Jk(kk, mk) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? dk : Zk)(kk, mk, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function dk(kk, mk, Gk) {
      if (mk == kk.length) return mk;
      mk && Mk(kk.charCodeAt(mk)) && nk(kk.charCodeAt(mk - 1)) && mk--;
      let Qk = jk(kk, mk);
      for (mk += ek(Qk); mk < kk.length;) {
        let hk = jk(kk, mk);
        if (Qk == Hk || hk == Hk || Gk && ck(hk)) mk += ek(hk), Qk = hk;
        else {
          if (!xk(hk)) break;
          {
            let Gk = 0,
              Qk = mk - 2;
            for (; Qk >= 0 && xk(jk(kk, Qk));) Gk++, Qk -= 2;
            if (Gk % 2 == 0) break;
            mk += 2
          }
        }
      }
      return mk
    }

    function Zk(kk, mk, Gk) {
      for (; mk > 0;) {
        let Qk = dk(kk, mk - 2, Gk);
        if (Qk < mk) return Qk;
        mk--
      }
      return 0
    }

    function jk(kk, mk) {
      let Gk = kk.charCodeAt(mk);
      if (!nk(Gk) || mk + 1 == kk.length) return Gk;
      let Qk = kk.charCodeAt(mk + 1);
      return Mk(Qk) ? Qk - 56320 + (Gk - 55296 << 10) + 65536 : Gk
    }

    function Mk(kk) {
      return kk >= 56320 && kk < 57344
    }

    function nk(kk) {
      return kk >= 55296 && kk < 56320
    }

    function ek(kk) {
      return kk < 65536 ? 1 : 2
    }
    class Xk {
      lineAt(kk) {
        if (kk < 0 || kk > this.length) throw new RangeError(`Invalid position ${kk} in document of length ${this.length}`);
        return this.lineInner(kk, !1, 1, 0)
      }
      line(kk) {
        if (kk < 1 || kk > this.lines) throw new RangeError(`Invalid line number ${kk} in ${this.lines}-line document`);
        return this.lineInner(kk, !0, 1, 0)
      }
      replace(kk, mk, Gk) {
        [kk, mk] = Lk(this, kk, mk);
        let Qk = [];
        return this.decompose(0, kk, Qk, 2), Gk.length && Gk.decompose(0, Gk.length, Qk, 3), this.decompose(mk, this.length, Qk, 1), gk.from(Qk, this.length - (mk - kk) + Gk.length)
      }
      append(kk) {
        return this.replace(this.length, this.length, kk)
      }
      slice(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [kk, mk] = Lk(this, kk, mk);
        let Gk = [];
        return this.decompose(kk, mk, Gk, 0), gk.from(Gk, mk - kk)
      }
      eq(kk) {
        if (kk == this) return !0;
        if (kk.length != this.length || kk.lines != this.lines) return !1;
        let mk = this.scanIdentical(kk, 1),
          Gk = this.length - this.scanIdentical(kk, -1),
          Qk = new qk(this),
          hk = new qk(kk);
        for (let ck = mk, xk = mk;;) {
          if (Qk.next(ck), hk.next(ck), ck = 0, Qk.lineBreak != hk.lineBreak || Qk.done != hk.done || Qk.value != hk.value) return !1;
          if (xk += Qk.value.length, Qk.done || xk >= Gk) return !0
        }
      }
      iter() {
        return new qk(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new Ck(this, kk, mk)
      }
      iterLines(kk, mk) {
        let Gk;
        if (null == kk) Gk = this.iter();
        else {
          null == mk && (mk = this.lines + 1);
          let Qk = this.line(kk).from;
          Gk = this.iterRange(Qk, Math.max(Qk, mk == this.lines + 1 ? this.length : mk <= 1 ? 0 : this.line(mk - 1).to))
        }
        return new Rk(Gk)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let kk = [];
        return this.flatten(kk), kk
      }
      constructor() {}
      static of (kk) {
        if (0 == kk.length) throw new RangeError("A document must have at least one line");
        return 1 != kk.length || kk[0] ? kk.length <= 32 ? new Uk(kk) : gk.from(Uk.split(kk, [])) : Xk.empty
      }
    }
    class Uk extends Xk {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(kk) {
          let mk = -1;
          for (let Gk of kk) mk += Gk.length + 1;
          return mk
        }(kk);
        super(), this.text = kk, this.length = mk
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(kk, mk, Gk, Qk) {
        for (let hk = 0;; hk++) {
          let ck = this.text[hk],
            xk = Qk + ck.length;
          if ((mk ? Gk : xk) >= kk) return new Pk(Qk, xk, Gk, ck);
          Qk = xk + 1, Gk++
        }
      }
      decompose(kk, mk, Gk, Qk) {
        let hk = kk <= 0 && mk >= this.length ? this : new Uk(pk(this.text, kk, mk), Math.min(mk, this.length) - Math.max(0, kk));
        if (1 & Qk) {
          let kk = Gk.pop(),
            mk = lk(hk.text, kk.text.slice(), 0, hk.length);
          if (mk.length <= 32) Gk.push(new Uk(mk, kk.length + hk.length));
          else {
            let kk = mk.length >> 1;
            Gk.push(new Uk(mk.slice(0, kk)), new Uk(mk.slice(kk)))
          }
        } else Gk.push(hk)
      }
      replace(kk, mk, Gk) {
        if (!(Gk instanceof Uk)) return super.replace(kk, mk, Gk);
        [kk, mk] = Lk(this, kk, mk);
        let Qk = lk(this.text, lk(Gk.text, pk(this.text, 0, kk)), mk),
          hk = this.length + Gk.length - (mk - kk);
        return Qk.length <= 32 ? new Uk(Qk, hk) : gk.from(Uk.split(Qk, []), hk)
      }
      sliceString(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [kk, mk] = Lk(this, kk, mk);
        let Qk = "";
        for (let hk = 0, ck = 0; hk <= mk && ck < this.text.length; ck++) {
          let xk = this.text[ck],
            Hk = hk + xk.length;
          hk > kk && ck && (Qk += Gk), kk < Hk && mk > hk && (Qk += xk.slice(Math.max(0, kk - hk), mk - hk)), hk = Hk + 1
        }
        return Qk
      }
      flatten(kk) {
        for (let mk of this.text) kk.push(mk)
      }
      scanIdentical() {
        return 0
      }
      static split(kk, mk) {
        let Gk = [],
          Qk = -1;
        for (let hk of kk) Gk.push(hk), Qk += hk.length + 1, 32 == Gk.length && (mk.push(new Uk(Gk, Qk)), Gk = [], Qk = -1);
        return Qk > -1 && mk.push(new Uk(Gk, Qk)), mk
      }
    }
    class gk extends Xk {
      constructor(kk, mk) {
        super(), this.children = kk, this.length = mk, this.lines = 0;
        for (let Gk of kk) this.lines += Gk.lines
      }
      lineInner(kk, mk, Gk, Qk) {
        for (let hk = 0;; hk++) {
          let ck = this.children[hk],
            xk = Qk + ck.length,
            Hk = Gk + ck.lines - 1;
          if ((mk ? Hk : xk) >= kk) return ck.lineInner(kk, mk, Gk, Qk);
          Qk = xk + 1, Gk = Hk + 1
        }
      }
      decompose(kk, mk, Gk, Qk) {
        for (let hk = 0, ck = 0; ck <= mk && hk < this.children.length; hk++) {
          let xk = this.children[hk],
            Hk = ck + xk.length;
          if (kk <= Hk && mk >= ck) {
            let hk = Qk & ((ck <= kk ? 1 : 0) | (Hk >= mk ? 2 : 0));
            ck >= kk && Hk <= mk && !hk ? Gk.push(xk) : xk.decompose(kk - ck, mk - ck, Gk, hk)
          }
          ck = Hk + 1
        }
      }
      replace(kk, mk, Gk) {
        if ([kk, mk] = Lk(this, kk, mk), Gk.lines < this.lines)
          for (let Qk = 0, hk = 0; Qk < this.children.length; Qk++) {
            let ck = this.children[Qk],
              xk = hk + ck.length;
            if (kk >= hk && mk <= xk) {
              let Hk = ck.replace(kk - hk, mk - hk, Gk),
                Jk = this.lines - ck.lines + Hk.lines;
              if (Hk.lines < Jk >> 4 && Hk.lines > Jk >> 6) {
                let hk = this.children.slice();
                return hk[Qk] = Hk, new gk(hk, this.length - (mk - kk) + Gk.length)
              }
              return super.replace(hk, xk, Hk)
            }
            hk = xk + 1
          }
        return super.replace(kk, mk, Gk)
      }
      sliceString(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [kk, mk] = Lk(this, kk, mk);
        let Qk = "";
        for (let hk = 0, ck = 0; hk < this.children.length && ck <= mk; hk++) {
          let xk = this.children[hk],
            Hk = ck + xk.length;
          ck > kk && hk && (Qk += Gk), kk < Hk && mk > ck && (Qk += xk.sliceString(kk - ck, mk - ck, Gk)), ck = Hk + 1
        }
        return Qk
      }
      flatten(kk) {
        for (let mk of this.children) mk.flatten(kk)
      }
      scanIdentical(kk, mk) {
        if (!(kk instanceof gk)) return 0;
        let Gk = 0,
          [Qk, hk, ck, xk] = mk > 0 ? [0, 0, this.children.length, kk.children.length] : [this.children.length - 1, kk.children.length - 1, -1, -1];
        for (;; Qk += mk, hk += mk) {
          if (Qk == ck || hk == xk) return Gk;
          let Hk = this.children[Qk],
            Jk = kk.children[hk];
          if (Hk != Jk) return Gk + Hk.scanIdentical(Jk, mk);
          Gk += Hk.length + 1
        }
      }
      static from(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.reduce(((kk, mk) => kk + mk.length + 1), -1),
          Gk = 0;
        for (let Mk of kk) Gk += Mk.lines;
        if (Gk < 32) {
          let Gk = [];
          for (let mk of kk) mk.flatten(Gk);
          return new Uk(Gk, mk)
        }
        let Qk = Math.max(32, Gk >> 5),
          hk = Qk << 1,
          ck = Qk >> 1,
          xk = [],
          Hk = 0,
          Jk = -1,
          dk = [];

        function Zk(kk) {
          let mk;
          if (kk.lines > hk && kk instanceof gk)
            for (let Gk of kk.children) Zk(Gk);
          else kk.lines > ck && (Hk > ck || !Hk) ? (jk(), xk.push(kk)) : kk instanceof Uk && Hk && (mk = dk[dk.length - 1]) instanceof Uk && kk.lines + mk.lines <= 32 ? (Hk += kk.lines, Jk += kk.length + 1, dk[dk.length - 1] = new Uk(mk.text.concat(kk.text), mk.length + 1 + kk.length)) : (Hk + kk.lines > Qk && jk(), Hk += kk.lines, Jk += kk.length + 1, dk.push(kk))
        }

        function jk() {
          0 != Hk && (xk.push(1 == dk.length ? dk[0] : gk.from(dk, Jk)), Jk = -1, Hk = dk.length = 0)
        }
        for (let Mk of kk) Zk(Mk);
        return jk(), 1 == xk.length ? xk[0] : new gk(xk, mk)
      }
    }

    function lk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let hk = 0, ck = 0, xk = !0; ck < kk.length && hk <= Qk; ck++) {
        let Hk = kk[ck],
          Jk = hk + Hk.length;
        Jk >= Gk && (Jk > Qk && (Hk = Hk.slice(0, Qk - hk)), hk < Gk && (Hk = Hk.slice(Gk - hk)), xk ? (mk[mk.length - 1] += Hk, xk = !1) : mk.push(Hk)), hk = Jk + 1
      }
      return mk
    }

    function pk(kk, mk, Gk) {
      return lk(kk, [""], mk, Gk)
    }
    Xk.empty = new Uk([""], 0);
    class qk {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = mk, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [kk], this.offsets = [mk > 0 ? 1 : (kk instanceof Uk ? kk.text.length : kk.children.length) << 1]
      }
      nextInner(kk, mk) {
        for (this.done = this.lineBreak = !1;;) {
          let Gk = this.nodes.length - 1,
            Qk = this.nodes[Gk],
            hk = this.offsets[Gk],
            ck = hk >> 1,
            xk = Qk instanceof Uk ? Qk.text.length : Qk.children.length;
          if (ck == (mk > 0 ? xk : 0)) {
            if (0 == Gk) return this.done = !0, this.value = "", this;
            mk > 0 && this.offsets[Gk - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & hk) == (mk > 0 ? 0 : 1)) {
            if (this.offsets[Gk] += mk, 0 == kk) return this.lineBreak = !0, this.value = "\n", this;
            kk--
          } else if (Qk instanceof Uk) {
            let hk = Qk.text[ck + (mk < 0 ? -1 : 0)];
            if (this.offsets[Gk] += mk, hk.length > Math.max(0, kk)) return this.value = 0 == kk ? hk : mk > 0 ? hk.slice(kk) : hk.slice(0, hk.length - kk), this;
            kk -= hk.length
          } else {
            let hk = Qk.children[ck + (mk < 0 ? -1 : 0)];
            kk > hk.length ? (kk -= hk.length, this.offsets[Gk] += mk) : (mk < 0 && this.offsets[Gk]--, this.nodes.push(hk), this.offsets.push(mk > 0 ? 1 : (hk instanceof Uk ? hk.text.length : hk.children.length) << 1))
          }
        }
      }
      next() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return kk < 0 && (this.nextInner(-kk, -this.dir), kk = this.value.length), this.nextInner(kk, this.dir)
      }
    }
    class Ck {
      constructor(kk, mk, Gk) {
        this.value = "", this.done = !1, this.cursor = new qk(kk, mk > Gk ? -1 : 1), this.pos = mk > Gk ? kk.length : 0, this.from = Math.min(mk, Gk), this.to = Math.max(mk, Gk)
      }
      nextInner(kk, mk) {
        if (mk < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        kk += Math.max(0, mk < 0 ? this.pos - this.to : this.from - this.pos);
        let Gk = mk < 0 ? this.pos - this.from : this.to - this.pos;
        kk > Gk && (kk = Gk), Gk -= kk;
        let {
          value: Qk
        } = this.cursor.next(kk);
        return this.pos += (Qk.length + kk) * mk, this.value = Qk.length <= Gk ? Qk : mk < 0 ? Qk.slice(Qk.length - Gk) : Qk.slice(0, Gk), this.done = !this.value, this
      }
      next() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return kk < 0 ? kk = Math.max(kk, this.from - this.pos) : kk > 0 && (kk = Math.min(kk, this.to - this.pos)), this.nextInner(kk, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class Rk {
      constructor(kk) {
        this.inner = kk, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: mk,
            lineBreak: Gk,
            value: Qk
          } = this.inner.next(kk);
        return mk && this.afterBreak ? (this.value = "", this.afterBreak = !1) : mk ? (this.done = !0, this.value = "") : Gk ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = Qk, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (Xk.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, qk.prototype[Symbol.iterator] = Ck.prototype[Symbol.iterator] = Rk.prototype[Symbol.iterator] = function() {
      return this
    });
    class Pk {
      constructor(kk, mk, Gk, Qk) {
        this.from = kk, this.to = mk, this.number = Gk, this.text = Qk
      }
      get length() {
        return this.to - this.from
      }
    }

    function Lk(kk, mk, Gk) {
      return [mk = Math.max(0, Math.min(kk.length, mk)), Math.max(mk, Math.min(kk.length, Gk))]
    }

    function ik(kk, mk) {
      return Jk(kk, mk, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Ik(kk, mk) {
      let Gk = kk.charCodeAt(mk);
      if (!((Qk = Gk) >= 55296 && Qk < 56320) || mk + 1 == kk.length) return Gk;
      var Qk;
      let hk = kk.charCodeAt(mk + 1);
      return function(kk) {
        return kk >= 56320 && kk < 57344
      }(hk) ? hk - 56320 + (Gk - 55296 << 10) + 65536 : Gk
    }

    function Tk(kk) {
      return kk <= 65535 ? String.fromCharCode(kk) : (kk -= 65536, String.fromCharCode(55296 + (kk >> 10), 56320 + (1023 & kk)))
    }

    function vk(kk) {
      return kk < 65536 ? 1 : 2
    }
    const Sk = /\r\n?|\n/;
    var uk = function(kk) {
      return kk[kk.Simple = 0] = "Simple", kk[kk.TrackDel = 1] = "TrackDel", kk[kk.TrackBefore = 2] = "TrackBefore", kk[kk.TrackAfter = 3] = "TrackAfter", kk
    }(uk || (uk = {}));
    class Dk {
      constructor(kk) {
        this.sections = kk
      }
      get length() {
        let kk = 0;
        for (let mk = 0; mk < this.sections.length; mk += 2) kk += this.sections[mk];
        return kk
      }
      get newLength() {
        let kk = 0;
        for (let mk = 0; mk < this.sections.length; mk += 2) {
          let Gk = this.sections[mk + 1];
          kk += Gk < 0 ? this.sections[mk] : Gk
        }
        return kk
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(kk) {
        for (let mk = 0, Gk = 0, Qk = 0; mk < this.sections.length;) {
          let hk = this.sections[mk++],
            ck = this.sections[mk++];
          ck < 0 ? (kk(Gk, Qk, hk), Qk += hk) : Qk += ck, Gk += hk
        }
      }
      iterChangedRanges(kk) {
        Yk(this, kk, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let kk = [];
        for (let mk = 0; mk < this.sections.length;) {
          let Gk = this.sections[mk++],
            Qk = this.sections[mk++];
          Qk < 0 ? kk.push(Gk, Qk) : kk.push(Qk, Gk)
        }
        return new Dk(kk)
      }
      composeDesc(kk) {
        return this.empty ? kk : kk.empty ? this : Kk(this, kk)
      }
      mapDesc(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return kk.empty ? this : Ok(this, kk, mk)
      }
      mapPos(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uk.Simple,
          Qk = 0,
          hk = 0;
        for (let ck = 0; ck < this.sections.length;) {
          let xk = this.sections[ck++],
            Hk = this.sections[ck++],
            Jk = Qk + xk;
          if (Hk < 0) {
            if (Jk > kk) return hk + (kk - Qk);
            hk += xk
          } else {
            if (Gk != uk.Simple && Jk >= kk && (Gk == uk.TrackDel && Qk < kk && Jk > kk || Gk == uk.TrackBefore && Qk < kk || Gk == uk.TrackAfter && Jk > kk)) return null;
            if (Jk > kk || Jk == kk && mk < 0 && !xk) return kk == Qk || mk < 0 ? hk : hk + Hk;
            hk += Hk
          }
          Qk = Jk
        }
        if (kk > Qk) throw new RangeError(`Position ${kk} is out of range for changeset of length ${Qk}`);
        return hk
      }
      touchesRange(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        for (let Gk = 0, Qk = 0; Gk < this.sections.length && Qk <= mk;) {
          let hk = Qk + this.sections[Gk++];
          if (this.sections[Gk++] >= 0 && Qk <= mk && hk >= kk) return !(Qk < kk && hk > mk) || "cover";
          Qk = hk
        }
        return !1
      }
      toString() {
        let kk = "";
        for (let mk = 0; mk < this.sections.length;) {
          let Gk = this.sections[mk++],
            Qk = this.sections[mk++];
          kk += (kk ? " " : "") + Gk + (Qk >= 0 ? ":" + Qk : "")
        }
        return kk
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(kk) {
        if (!Array.isArray(kk) || kk.length % 2 || kk.some((kk => "number" != typeof kk))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new Dk(kk)
      }
      static create(kk) {
        return new Dk(kk)
      }
    }
    class ak extends Dk {
      constructor(kk, mk) {
        super(kk), this.inserted = mk
      }
      apply(kk) {
        if (this.length != kk.length) throw new RangeError("Applying change set to a document with the wrong length");
        return Yk(this, ((mk, Gk, Qk, hk, ck) => kk = kk.replace(Qk, Qk + (Gk - mk), ck)), !1), kk
      }
      mapDesc(kk) {
        return Ok(this, kk, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(kk) {
        let mk = this.sections.slice(),
          Gk = [];
        for (let Qk = 0, hk = 0; Qk < mk.length; Qk += 2) {
          let ck = mk[Qk],
            xk = mk[Qk + 1];
          if (xk >= 0) {
            mk[Qk] = xk, mk[Qk + 1] = ck;
            let Hk = Qk >> 1;
            for (; Gk.length < Hk;) Gk.push(Xk.empty);
            Gk.push(ck ? kk.slice(hk, hk + ck) : Xk.empty)
          }
          hk += ck
        }
        return new ak(mk, Gk)
      }
      compose(kk) {
        return this.empty ? kk : kk.empty ? this : Kk(this, kk, !0)
      }
      map(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return kk.empty ? this : Ok(this, kk, mk, !0)
      }
      iterChanges(kk) {
        Yk(this, kk, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return Dk.create(this.sections)
      }
      filter(kk) {
        let mk = [],
          Gk = [],
          Qk = [],
          hk = new bk(this);
        kk: for (let ck = 0, xk = 0;;) {
          let Hk = ck == kk.length ? 1e9 : kk[ck++];
          for (; xk < Hk || xk == Hk && 0 == hk.len;) {
            if (hk.done) break kk;
            let kk = Math.min(hk.len, Hk - xk);
            wk(Qk, kk, -1);
            let ck = -1 == hk.ins ? -1 : 0 == hk.off ? hk.ins : 0;
            wk(mk, kk, ck), ck > 0 && Ek(Gk, mk, hk.text), hk.forward(kk), xk += kk
          }
          let Jk = kk[ck++];
          for (; xk < Jk;) {
            if (hk.done) break kk;
            let kk = Math.min(hk.len, Jk - xk);
            wk(mk, kk, -1), wk(Qk, kk, -1 == hk.ins ? -1 : 0 == hk.off ? hk.ins : 0), hk.forward(kk), xk += kk
          }
        }
        return {
          changes: new ak(mk, Gk),
          filtered: Dk.create(Qk)
        }
      }
      toJSON() {
        let kk = [];
        for (let mk = 0; mk < this.sections.length; mk += 2) {
          let Gk = this.sections[mk],
            Qk = this.sections[mk + 1];
          Qk < 0 ? kk.push(Gk) : 0 == Qk ? kk.push([Gk]) : kk.push([Gk].concat(this.inserted[mk >> 1].toJSON()))
        }
        return kk
      }
      static of (kk, mk, Gk) {
        let Qk = [],
          hk = [],
          ck = 0,
          xk = null;

        function Hk() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !Qk.length) return;
          ck < mk && wk(Qk, mk - ck, -1);
          let kk = new ak(Qk, hk);
          xk = xk ? xk.compose(kk.map(xk)) : kk, Qk = [], hk = [], ck = 0
        }
        return function kk(Jk) {
          if (Array.isArray(Jk))
            for (let mk of Jk) kk(mk);
          else if (Jk instanceof ak) {
            if (Jk.length != mk) throw new RangeError(`Mismatched change set length (got ${Jk.length}, expected ${mk})`);
            Hk(), xk = xk ? xk.compose(Jk.map(xk)) : Jk
          } else {
            let {
              from: kk,
              to: xk = kk,
              insert: dk
            } = Jk;
            if (kk > xk || kk < 0 || xk > mk) throw new RangeError(`Invalid change range ${kk} to ${xk} (in doc of length ${mk})`);
            let Zk = dk ? "string" == typeof dk ? Xk.of(dk.split(Gk || Sk)) : dk : Xk.empty,
              jk = Zk.length;
            if (kk == xk && 0 == jk) return;
            kk < ck && Hk(), kk > ck && wk(Qk, kk - ck, -1), wk(Qk, xk - kk, jk), Ek(hk, Qk, Zk), ck = xk
          }
        }(kk), Hk(!xk), xk
      }
      static empty(kk) {
        return new ak(kk ? [kk, -1] : [], [])
      }
      static fromJSON(kk) {
        if (!Array.isArray(kk)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let mk = [],
          Gk = [];
        for (let Qk = 0; Qk < kk.length; Qk++) {
          let hk = kk[Qk];
          if ("number" == typeof hk) mk.push(hk, -1);
          else {
            if (!Array.isArray(hk) || "number" != typeof hk[0] || hk.some(((kk, mk) => mk && "string" != typeof kk))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == hk.length) mk.push(hk[0], 0);
            else {
              for (; Gk.length < Qk;) Gk.push(Xk.empty);
              Gk[Qk] = Xk.of(hk.slice(1)), mk.push(hk[0], Gk[Qk].length)
            }
          }
        }
        return new ak(mk, Gk)
      }
      static createSet(kk, mk) {
        return new ak(kk, mk)
      }
    }

    function wk(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == mk && Gk <= 0) return;
      let hk = kk.length - 2;
      hk >= 0 && Gk <= 0 && Gk == kk[hk + 1] ? kk[hk] += mk : hk >= 0 && 0 == mk && 0 == kk[hk] ? kk[hk + 1] += Gk : Qk ? (kk[hk] += mk, kk[hk + 1] += Gk) : kk.push(mk, Gk)
    }

    function Ek(kk, mk, Gk) {
      if (0 == Gk.length) return;
      let Qk = mk.length - 2 >> 1;
      if (Qk < kk.length) kk[kk.length - 1] = kk[kk.length - 1].append(Gk);
      else {
        for (; kk.length < Qk;) kk.push(Xk.empty);
        kk.push(Gk)
      }
    }

    function Yk(kk, mk, Gk) {
      let Qk = kk.inserted;
      for (let hk = 0, ck = 0, xk = 0; xk < kk.sections.length;) {
        let Hk = kk.sections[xk++],
          Jk = kk.sections[xk++];
        if (Jk < 0) hk += Hk, ck += Hk;
        else {
          let dk = hk,
            Zk = ck,
            jk = Xk.empty;
          for (; dk += Hk, Zk += Jk, Jk && Qk && (jk = jk.append(Qk[xk - 2 >> 1])), !(Gk || xk == kk.sections.length || kk.sections[xk + 1] < 0);) Hk = kk.sections[xk++], Jk = kk.sections[xk++];
          mk(hk, dk, ck, Zk, jk), hk = dk, ck = Zk
        }
      }
    }

    function Ok(kk, mk, Gk) {
      let Qk = [],
        hk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        ck = new bk(kk),
        xk = new bk(mk),
        Hk = 0;
      for (let Jk = -1;;) {
        if (++Hk > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (ck.done && xk.len || xk.done && ck.len) throw new Error("Mismatched change set lengths");
        if (-1 == ck.ins && -1 == xk.ins) {
          let kk = Math.min(ck.len, xk.len);
          wk(Qk, kk, -1), ck.forward(kk), xk.forward(kk)
        } else if (xk.ins >= 0 && (ck.ins < 0 || Jk == ck.i || 0 == ck.off && (xk.len < ck.len || xk.len == ck.len && !Gk))) {
          let kk = xk.len;
          for (wk(Qk, xk.ins, -1); kk;) {
            if (++Hk > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let mk = Math.min(ck.len, kk);
            ck.ins >= 0 && Jk < ck.i && ck.len <= mk && (wk(Qk, 0, ck.ins), hk && Ek(hk, Qk, ck.text), Jk = ck.i), ck.forward(mk), kk -= mk
          }
          xk.next()
        } else {
          if (!(ck.ins >= 0)) {
            if (ck.done && xk.done) return hk ? ak.createSet(Qk, hk) : Dk.create(Qk);
            throw new Error("Mismatched change set lengths")
          } {
            let kk = 0,
              mk = ck.len;
            for (; mk;) {
              if (++Hk > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == xk.ins) {
                let Gk = Math.min(mk, xk.len);
                kk += Gk, mk -= Gk, xk.forward(Gk)
              } else {
                if (!(0 == xk.ins && xk.len < mk)) break;
                mk -= xk.len, xk.next()
              }
            }
            wk(Qk, kk, Jk < ck.i ? ck.ins : 0), hk && Jk < ck.i && Ek(hk, Qk, ck.text), Jk = ck.i, ck.forward(ck.len - mk)
          }
        }
      }
    }

    function Kk(kk, mk) {
      let Gk = [],
        Qk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        hk = new bk(kk),
        ck = new bk(mk),
        xk = 0;
      for (let Hk = !1;;) {
        if (++xk > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (hk.done && ck.done) return Qk ? ak.createSet(Gk, Qk) : Dk.create(Gk);
        if (0 == hk.ins) wk(Gk, hk.len, 0, Hk), hk.next();
        else if (0 != ck.len || ck.done) {
          if (hk.done || ck.done) throw new Error("Mismatched change set lengths");
          {
            let kk = Math.min(hk.len2, ck.len),
              mk = Gk.length;
            if (-1 == hk.ins) {
              let mk = -1 == ck.ins ? -1 : ck.off ? 0 : ck.ins;
              wk(Gk, kk, mk, Hk), Qk && mk && Ek(Qk, Gk, ck.text)
            } else - 1 == ck.ins ? (wk(Gk, hk.off ? 0 : hk.len, kk, Hk), Qk && Ek(Qk, Gk, hk.textBit(kk))) : (wk(Gk, hk.off ? 0 : hk.len, ck.off ? 0 : ck.ins, Hk), Qk && !ck.off && Ek(Qk, Gk, ck.text));
            Hk = (hk.ins > kk || ck.ins >= 0 && ck.len > kk) && (Hk || Gk.length > mk), hk.forward2(kk), ck.forward(kk)
          }
        } else wk(Gk, 0, ck.ins, Hk), Qk && Ek(Qk, Gk, ck.text), ck.next()
      }
    }
    class bk {
      constructor(kk) {
        this.set = kk, this.i = 0, this.next()
      }
      next() {
        let {
          sections: kk
        } = this.set;
        this.i < kk.length ? (this.len = kk[this.i++], this.ins = kk[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: kk
        } = this.set, mk = this.i - 2 >> 1;
        return mk >= kk.length ? Xk.empty : kk[mk]
      }
      textBit(kk) {
        let {
          inserted: mk
        } = this.set, Gk = this.i - 2 >> 1;
        return Gk >= mk.length && !kk ? Xk.empty : mk[Gk].slice(this.off, null == kk ? void 0 : this.off + kk)
      }
      forward(kk) {
        kk == this.len ? this.next() : (this.len -= kk, this.off += kk)
      }
      forward2(kk) {
        -1 == this.ins ? this.forward(kk) : kk == this.ins ? this.next() : (this.ins -= kk, this.off += kk)
      }
    }
    class tk {
      constructor(kk, mk, Gk) {
        this.from = kk, this.to = mk, this.flags = Gk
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
        let kk = 7 & this.flags;
        return 7 == kk ? null : kk
      }
      get goalColumn() {
        let kk = this.flags >> 6;
        return 16777215 == kk ? void 0 : kk
      }
      map(kk) {
        let mk, Gk, Qk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? mk = Gk = kk.mapPos(this.from, Qk) : (mk = kk.mapPos(this.from, 1), Gk = kk.mapPos(this.to, -1)), mk == this.from && Gk == this.to ? this : new tk(mk, Gk, this.flags)
      }
      extend(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk,
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (kk <= this.anchor && mk >= this.anchor) return Bk.range(kk, mk, void 0, void 0, Gk);
        let Qk = Math.abs(kk - this.anchor) > Math.abs(mk - this.anchor) ? kk : mk;
        return Bk.range(this.anchor, Qk, void 0, void 0, Gk)
      }
      eq(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == kk.anchor && this.head == kk.head && this.goalColumn == kk.goalColumn && (!mk || !this.empty || this.assoc == kk.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(kk) {
        if (!kk || "number" != typeof kk.anchor || "number" != typeof kk.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return Bk.range(kk.anchor, kk.head)
      }
      static create(kk, mk, Gk) {
        return new tk(kk, mk, Gk)
      }
    }
    class Bk {
      constructor(kk, mk) {
        this.RM = kk, this.mainIndex = mk
      }
      map(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return kk.empty ? this : Bk.create(this.RM.map((Gk => Gk.map(kk, mk))), this.mainIndex)
      }
      eq(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.RM.length != kk.RM.length || this.mainIndex != kk.mainIndex) return !1;
        for (let Gk = 0; Gk < this.RM.length; Gk++)
          if (!this.RM[Gk].eq(kk.RM[Gk], mk)) return !1;
        return !0
      }
      get main() {
        return this.RM[this.mainIndex]
      }
      asSingle() {
        return 1 == this.RM.length ? this : new Bk([this.main], 0)
      }
      addRange(kk) {
        let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return Bk.create([kk].concat(this.RM), mk ? 0 : this.mainIndex + 1)
      }
      replaceRange(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          Gk = this.RM.slice();
        return Gk[mk] = kk, Bk.create(Gk, this.mainIndex)
      }
      toJSON() {
        return {
          RM: this.RM.map((kk => kk.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(kk) {
        if (!kk || !Array.isArray(kk.RM) || "number" != typeof kk.main || kk.main >= kk.RM.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new Bk(kk.RM.map((kk => tk.fromJSON(kk))), kk.main)
      }
      static single(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        return new Bk([Bk.range(kk, mk)], 0)
      }
      static create(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == kk.length) throw new RangeError("A selection needs at least one range");
        for (let Gk = 0, Qk = 0; Qk < kk.length; Qk++) {
          let hk = kk[Qk];
          if (hk.empty ? hk.from <= Gk : hk.from < Gk) return Bk.normalized(kk.slice(), mk);
          Gk = hk.to
        }
        return new Bk(kk, mk)
      }
      static cursor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gk = arguments.length > 2 ? arguments[2] : void 0,
          Qk = arguments.length > 3 ? arguments[3] : void 0;
        return tk.create(kk, kk, (0 == mk ? 0 : mk < 0 ? 8 : 16) | (null == Gk ? 7 : Math.min(6, Gk)) | (null !== Qk && void 0 !== Qk ? Qk : 16777215) << 6)
      }
      static range(kk, mk, Gk, Qk, hk) {
        let ck = (null !== Gk && void 0 !== Gk ? Gk : 16777215) << 6 | (null == Qk ? 7 : Math.min(6, Qk));
        return hk || kk == mk || (hk = mk < kk ? 1 : -1), mk < kk ? tk.create(mk, kk, 48 | ck) : tk.create(kk, mk, (hk ? hk < 0 ? 8 : 16 : 0) | ck)
      }
      static normalized(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gk = kk[mk];
        kk.sort(((kk, mk) => kk.from - mk.from)), mk = kk.indexOf(Gk);
        for (let Qk = 1; Qk < kk.length; Qk++) {
          let Gk = kk[Qk],
            hk = kk[Qk - 1];
          if (Gk.empty ? Gk.from <= hk.to : Gk.from < hk.to) {
            let ck = hk.from,
              xk = Math.max(Gk.to, hk.to);
            Qk <= mk && mk--, kk.splice(--Qk, 2, Gk.anchor > Gk.head ? Bk.range(xk, ck) : Bk.range(ck, xk))
          }
        }
        return new Bk(kk, mk)
      }
    }

    function Nk(kk, mk) {
      for (let Gk of kk.RM)
        if (Gk.to > mk) throw new RangeError("Selection points outside of document")
    }
    let Wk = 0;
    class Vk {
      constructor(kk, mk, Gk, Qk, hk) {
        this.combine = kk, this.compareInput = mk, this.compare = Gk, this.isStatic = Qk, this.id = Wk++, this.default = kk([]), this.extensions = "function" == typeof hk ? hk(this) : hk
      }
      get reader() {
        return this
      }
      static define() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new Vk(kk.combine || (kk => kk), kk.compareInput || ((kk, mk) => kk === mk), kk.compare || (kk.combine ? (kk, mk) => kk === mk : zk), !!kk.static, kk.enables)
      }
      of(kk) {
        return new Ak([], this, 0, kk)
      }
      compute(kk, mk) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Ak(kk, this, 1, mk)
      }
      computeN(kk, mk) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Ak(kk, this, 2, mk)
      }
      from(kk, mk) {
        return mk || (mk = kk => kk), this.compute([kk], (Gk => mk(Gk.field(kk))))
      }
    }

    function zk(kk, mk) {
      return kk == mk || kk.length == mk.length && kk.every(((kk, Gk) => kk === mk[Gk]))
    }
    class Ak {
      constructor(kk, mk, Gk, Qk) {
        this.dependencies = kk, this.facet = mk, this.type = Gk, this.value = Qk, this.id = Wk++
      }
      dynamicSlot(kk) {
        var mk;
        let Gk = this.value,
          Qk = this.facet.compareInput,
          hk = this.id,
          ck = kk[hk] >> 1,
          xk = 2 == this.type,
          Hk = !1,
          Jk = !1,
          dk = [];
        for (let Zk of this.dependencies) "doc" == Zk ? Hk = !0 : "selection" == Zk ? Jk = !0 : 0 == (1 & (null !== (mk = kk[Zk.id]) && void 0 !== mk ? mk : 1)) && dk.push(kk[Zk.id]);
        return {
          create: kk => (kk.values[ck] = Gk(kk), 1),
          update(kk, mk) {
            if (Hk && mk.docChanged || Jk && (mk.docChanged || mk.selection) || Fk(kk, dk)) {
              let mk = Gk(kk);
              if (xk ? !yk(mk, kk.values[ck], Qk) : !Qk(mk, kk.values[ck])) return kk.values[ck] = mk, 1
            }
            return 0
          },
          reconfigure: (kk, mk) => {
            let Hk, Jk = mk.config.address[hk];
            if (null != Jk) {
              let hk = jm(mk, Jk);
              if (this.dependencies.every((Gk => Gk instanceof Vk ? mk.facet(Gk) === kk.facet(Gk) : !(Gk instanceof sk) || mk.field(Gk, !1) == kk.field(Gk, !1))) || (xk ? yk(Hk = Gk(kk), hk, Qk) : Qk(Hk = Gk(kk), hk))) return kk.values[ck] = hk, 0
            } else Hk = Gk(kk);
            return kk.values[ck] = Hk, 1
          }
        }
      }
    }

    function yk(kk, mk, Gk) {
      if (kk.length != mk.length) return !1;
      for (let Qk = 0; Qk < kk.length; Qk++)
        if (!Gk(kk[Qk], mk[Qk])) return !1;
      return !0
    }

    function Fk(kk, mk) {
      let Gk = !1;
      for (let Qk of mk) 1 & Zm(kk, Qk) && (Gk = !0);
      return Gk
    }

    function fk(kk, mk, Gk) {
      let Qk = Gk.map((mk => kk[mk.id])),
        hk = Gk.map((kk => kk.type)),
        ck = Qk.filter((kk => !(1 & kk))),
        xk = kk[mk.id] >> 1;

      function Hk(kk) {
        let Gk = [];
        for (let mk = 0; mk < Qk.length; mk++) {
          let ck = jm(kk, Qk[mk]);
          if (2 == hk[mk])
            for (let kk of ck) Gk.push(kk);
          else Gk.push(ck)
        }
        return mk.combine(Gk)
      }
      return {
        create(kk) {
          for (let mk of Qk) Zm(kk, mk);
          return kk.values[xk] = Hk(kk), 1
        },
        update(kk, Gk) {
          if (!Fk(kk, ck)) return 0;
          let Qk = Hk(kk);
          return mk.compare(Qk, kk.values[xk]) ? 0 : (kk.values[xk] = Qk, 1)
        },
        reconfigure(kk, hk) {
          let ck = Fk(kk, Qk),
            Jk = hk.config.facets[mk.id],
            dk = hk.facet(mk);
          if (Jk && !ck && zk(Gk, Jk)) return kk.values[xk] = dk, 0;
          let Zk = Hk(kk);
          return mk.compare(Zk, dk) ? (kk.values[xk] = dk, 0) : (kk.values[xk] = Zk, 1)
        }
      }
    }
    const rk = Vk.define({
      static: !0
    });
    class sk {
      constructor(kk, mk, Gk, Qk, hk) {
        this.id = kk, this.createF = mk, this.updateF = Gk, this.compareF = Qk, this.spec = hk, this.provides = void 0
      }
      static define(kk) {
        let mk = new sk(Wk++, kk.create, kk.update, kk.compare || ((kk, mk) => kk === mk), kk);
        return kk.provide && (mk.provides = kk.provide(mk)), mk
      }
      create(kk) {
        let mk = kk.facet(rk).find((kk => kk.field == this));
        return ((null === mk || void 0 === mk ? void 0 : mk.create) || this.createF)(kk)
      }
      slot(kk) {
        let mk = kk[this.id] >> 1;
        return {
          create: kk => (kk.values[mk] = this.create(kk), 1),
          update: (kk, Gk) => {
            let Qk = kk.values[mk],
              hk = this.updateF(Qk, Gk);
            return this.compareF(Qk, hk) ? 0 : (kk.values[mk] = hk, 1)
          },
          reconfigure: (kk, Gk) => {
            let Qk, hk = kk.facet(rk),
              ck = Gk.facet(rk);
            return (Qk = hk.find((kk => kk.field == this))) && Qk != ck.find((kk => kk.field == this)) ? (kk.values[mk] = Qk.create(kk), 1) : null != Gk.config.address[this.id] ? (kk.values[mk] = Gk.field(this), 0) : (kk.values[mk] = this.create(kk), 1)
          }
        }
      }
      init(kk) {
        return [this, rk.of({
          field: this,
          create: kk
        })]
      }
      get extension() {
        return this
      }
    }
    const km = 4,
      mm = 3,
      Gm = 2,
      Qm = 1;

    function hm(kk) {
      return mk => new xm(mk, kk)
    }
    const cm = {
      highest: hm(0),
      high: hm(Qm),
      default: hm(Gm),
      low: hm(mm),
      lowest: hm(km)
    };
    class xm {
      constructor(kk, mk) {
        this.inner = kk, this.prec = mk
      }
    }
    class Hm {
      of(kk) {
        return new Jm(this, kk)
      }
      reconfigure(kk) {
        return Hm.reconfigure.of({
          compartment: this,
          extension: kk
        })
      }
      get(kk) {
        return kk.config.compartments.get(this)
      }
    }
    class Jm {
      constructor(kk, mk) {
        this.compartment = kk, this.inner = mk
      }
    }
    class dm {
      constructor(kk, mk, Gk, Qk, hk, ck) {
        for (this.base = kk, this.compartments = mk, this.dynamicSlots = Gk, this.address = Qk, this.staticValues = hk, this.facets = ck, this.statusTemplate = []; this.statusTemplate.length < Gk.length;) this.statusTemplate.push(0)
      }
      staticFacet(kk) {
        let mk = this.address[kk.id];
        return null == mk ? kk.default : this.staticValues[mk >> 1]
      }
      static resolve(kk, mk, Gk) {
        let Qk = [],
          hk = Object.create(null),
          ck = new Map;
        for (let jk of function(kk, mk, Gk) {
            let Qk = [
                [],
                [],
                [],
                [],
                []
              ],
              hk = new Map;

            function ck(kk, xk) {
              let Hk = hk.get(kk);
              if (null != Hk) {
                if (Hk <= xk) return;
                let mk = Qk[Hk].indexOf(kk);
                mk > -1 && Qk[Hk].splice(mk, 1), kk instanceof Jm && Gk.delete(kk.compartment)
              }
              if (hk.set(kk, xk), Array.isArray(kk))
                for (let mk of kk) ck(mk, xk);
              else if (kk instanceof Jm) {
                if (Gk.has(kk.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let Qk = mk.get(kk.compartment) || kk.inner;
                Gk.set(kk.compartment, Qk), ck(Qk, xk)
              } else if (kk instanceof xm) ck(kk.inner, kk.prec);
              else if (kk instanceof sk) Qk[xk].push(kk), kk.provides && ck(kk.provides, xk);
              else if (kk instanceof Ak) Qk[xk].push(kk), kk.facet.extensions && ck(kk.facet.extensions, Gm);
              else {
                let mk = kk.extension;
                if (!mk) throw new Error(`Unrecognized extension value in extension set (${kk}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                ck(mk, xk)
              }
            }
            return ck(kk, Gm), Qk.reduce(((kk, mk) => kk.concat(mk)))
          }(kk, mk, ck)) jk instanceof sk ? Qk.push(jk) : (hk[jk.facet.id] || (hk[jk.facet.id] = [])).push(jk);
        let xk = Object.create(null),
          Hk = [],
          Jk = [];
        for (let jk of Qk) xk[jk.id] = Jk.length << 1, Jk.push((kk => jk.slot(kk)));
        let dk = null === Gk || void 0 === Gk ? void 0 : Gk.config.facets;
        for (let jk in hk) {
          let kk = hk[jk],
            mk = kk[0].facet,
            Qk = dk && dk[jk] || [];
          if (kk.every((kk => 0 == kk.type)))
            if (xk[mk.id] = Hk.length << 1 | 1, zk(Qk, kk)) Hk.push(Gk.facet(mk));
            else {
              let Qk = mk.combine(kk.map((kk => kk.value)));
              Hk.push(Gk && mk.compare(Qk, Gk.facet(mk)) ? Gk.facet(mk) : Qk)
            }
          else {
            for (let mk of kk) 0 == mk.type ? (xk[mk.id] = Hk.length << 1 | 1, Hk.push(mk.value)) : (xk[mk.id] = Jk.length << 1, Jk.push((kk => mk.dynamicSlot(kk))));
            xk[mk.id] = Jk.length << 1, Jk.push((Gk => fk(Gk, mk, kk)))
          }
        }
        let Zk = Jk.map((kk => kk(xk)));
        return new dm(kk, ck, Zk, xk, Hk, hk)
      }
    }

    function Zm(kk, mk) {
      if (1 & mk) return 2;
      let Gk = mk >> 1,
        Qk = kk.status[Gk];
      if (4 == Qk) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & Qk) return Qk;
      kk.status[Gk] = 4;
      let hk = kk.computeSlot(kk, kk.config.dynamicSlots[Gk]);
      return kk.status[Gk] = 2 | hk
    }

    function jm(kk, mk) {
      return 1 & mk ? kk.config.staticValues[mk >> 1] : kk.values[mk >> 1]
    }
    const Mm = Vk.define(),
      nm = Vk.define({
        combine: kk => kk.some((kk => kk)),
        static: !0
      }),
      em = Vk.define({
        combine: kk => kk.length ? kk[0] : void 0,
        static: !0
      }),
      Xm = Vk.define(),
      Um = Vk.define(),
      gm = Vk.define(),
      lm = Vk.define({
        combine: kk => !!kk.length && kk[0]
      });
    class pm {
      constructor(kk, mk) {
        this.type = kk, this.value = mk
      }
      static define() {
        return new qm
      }
    }
    class qm {
      of(kk) {
        return new pm(this, kk)
      }
    }
    class Cm {
      constructor(kk) {
        this.map = kk
      }
      of(kk) {
        return new om(this, kk)
      }
    }
    class om {
      constructor(kk, mk) {
        this.type = kk, this.value = mk
      }
      map(kk) {
        let mk = this.type.map(this.value, kk);
        return void 0 === mk ? void 0 : mk == this.value ? this : new om(this.type, mk)
      }
      is(kk) {
        return this.type == kk
      }
      static define() {
        return new Cm((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (kk => kk))
      }
      static mapEffects(kk, mk) {
        if (!kk.length) return kk;
        let Gk = [];
        for (let Qk of kk) {
          let kk = Qk.map(mk);
          kk && Gk.push(kk)
        }
        return Gk
      }
    }
    om.reconfigure = om.define(), om.appendConfig = om.define();
    class Rm {
      constructor(kk, mk, Gk, Qk, hk, ck) {
        this.startState = kk, this.changes = mk, this.selection = Gk, this.effects = Qk, this.annotations = hk, this.scrollIntoView = ck, this._doc = null, this._state = null, Gk && Nk(Gk, mk.newLength), hk.some((kk => kk.type == Rm.time)) || (this.annotations = hk.concat(Rm.time.of(Date.now())))
      }
      static create(kk, mk, Gk, Qk, hk, ck) {
        return new Rm(kk, mk, Gk, Qk, hk, ck)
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
      annotation(kk) {
        for (let mk of this.annotations)
          if (mk.type == kk) return mk.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(kk) {
        let mk = this.annotation(Rm.userEvent);
        return !(!mk || !(mk == kk || mk.length > kk.length && mk.slice(0, kk.length) == kk && "." == mk[kk.length]))
      }
    }

    function Pm(kk, mk) {
      let Gk = [];
      for (let Qk = 0, hk = 0;;) {
        let ck, xk;
        if (Qk < kk.length && (hk == mk.length || mk[hk] >= kk[Qk])) ck = kk[Qk++], xk = kk[Qk++];
        else {
          if (!(hk < mk.length)) return Gk;
          ck = mk[hk++], xk = mk[hk++]
        }!Gk.length || Gk[Gk.length - 1] < ck ? Gk.push(ck, xk) : Gk[Gk.length - 1] < xk && (Gk[Gk.length - 1] = xk)
      }
    }

    function Lm(kk, mk, Gk) {
      var Qk;
      let hk, ck, xk;
      return Gk ? (hk = mk.changes, ck = ak.empty(mk.changes.length), xk = kk.changes.compose(mk.changes)) : (hk = mk.changes.map(kk.changes), ck = kk.changes.mapDesc(mk.changes, !0), xk = kk.changes.compose(hk)), {
        changes: xk,
        selection: mk.selection ? mk.selection.map(ck) : null === (Qk = kk.selection) || void 0 === Qk ? void 0 : Qk.map(hk),
        effects: om.mapEffects(kk.effects, hk).concat(om.mapEffects(mk.effects, ck)),
        annotations: kk.annotations.length ? kk.annotations.concat(mk.annotations) : mk.annotations,
        scrollIntoView: kk.scrollIntoView || mk.scrollIntoView
      }
    }

    function im(kk, mk, Gk) {
      let Qk = mk.selection,
        hk = Sm(mk.annotations);
      return mk.userEvent && (hk = hk.concat(Rm.userEvent.of(mk.userEvent))), {
        changes: mk.changes instanceof ak ? mk.changes : ak.of(mk.changes || [], Gk, kk.facet(em)),
        selection: Qk && (Qk instanceof Bk ? Qk : Bk.single(Qk.anchor, Qk.head)),
        effects: Sm(mk.effects),
        annotations: hk,
        scrollIntoView: !!mk.scrollIntoView
      }
    }

    function Im(kk, mk, Gk) {
      let Qk = im(kk, mk.length ? mk[0] : {}, kk.doc.length);
      mk.length && !1 === mk[0].filter && (Gk = !1);
      for (let ck = 1; ck < mk.length; ck++) {
        !1 === mk[ck].filter && (Gk = !1);
        let hk = !!mk[ck].sequential;
        Qk = Lm(Qk, im(kk, mk[ck], hk ? Qk.changes.newLength : kk.doc.length), hk)
      }
      let hk = Rm.create(kk, Qk.changes, Qk.selection, Qk.effects, Qk.annotations, Qk.scrollIntoView);
      return function(kk) {
        let mk = kk.startState,
          Gk = mk.facet(gm),
          Qk = kk;
        for (let hk = Gk.length - 1; hk >= 0; hk--) {
          let ck = Gk[hk](kk);
          ck && Object.keys(ck).length && (Qk = Lm(Qk, im(mk, ck, kk.changes.newLength), !0))
        }
        return Qk == kk ? kk : Rm.create(mk, kk.changes, kk.selection, Qk.effects, Qk.annotations, Qk.scrollIntoView)
      }(Gk ? function(kk) {
        let mk = kk.startState,
          Gk = !0;
        for (let hk of mk.facet(Xm)) {
          let mk = hk(kk);
          if (!1 === mk) {
            Gk = !1;
            break
          }
          Array.isArray(mk) && (Gk = !0 === Gk ? mk : Pm(Gk, mk))
        }
        if (!0 !== Gk) {
          let Qk, hk;
          if (!1 === Gk) hk = kk.changes.invertedDesc, Qk = ak.empty(mk.doc.length);
          else {
            let mk = kk.changes.filter(Gk);
            Qk = mk.changes, hk = mk.filtered.mapDesc(mk.changes).invertedDesc
          }
          kk = Rm.create(mk, Qk, kk.selection && kk.selection.map(hk), om.mapEffects(kk.effects, hk), kk.annotations, kk.scrollIntoView)
        }
        let Qk = mk.facet(Um);
        for (let hk = Qk.length - 1; hk >= 0; hk--) {
          let Gk = Qk[hk](kk);
          kk = Gk instanceof Rm ? Gk : Array.isArray(Gk) && 1 == Gk.length && Gk[0] instanceof Rm ? Gk[0] : Im(mk, Sm(Gk), !1)
        }
        return kk
      }(hk) : hk)
    }
    Rm.time = pm.define(), Rm.userEvent = pm.define(), Rm.addToHistory = pm.define(), Rm.remote = pm.define();
    const Tm = [];

    function Sm(kk) {
      return null == kk ? Tm : Array.isArray(kk) ? kk : [kk]
    }
    var um = function(kk) {
      return kk[kk.Word = 0] = "Word", kk[kk.Space = 1] = "Space", kk[kk.Other = 2] = "Other", kk
    }(um || (um = {}));
    const Dm = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let am;
    try {
      am = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (hG) {}

    function wm(kk) {
      return mk => {
        if (!/\S/.test(mk)) return um.Space;
        if (function(kk) {
            if (am) return am.test(kk);
            for (let mk = 0; mk < kk.length; mk++) {
              let Gk = kk[mk];
              if (/\w/.test(Gk) || Gk > "\x80" && (Gk.toUpperCase() != Gk.toLowerCase() || Dm.test(Gk))) return !0
            }
            return !1
          }(mk)) return um.Word;
        for (let Gk = 0; Gk < kk.length; Gk++)
          if (mk.indexOf(kk[Gk]) > -1) return um.Word;
        return um.Other
      }
    }
    class Em {
      constructor(kk, mk, Gk, Qk, hk, ck) {
        this.config = kk, this.doc = mk, this.selection = Gk, this.values = Qk, this.status = kk.statusTemplate.slice(), this.computeSlot = hk, ck && (ck._state = this);
        for (let xk = 0; xk < this.config.dynamicSlots.length; xk++) Zm(this, xk << 1);
        this.computeSlot = null
      }
      field(kk) {
        let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Gk = this.config.address[kk.id];
        if (null != Gk) return Zm(this, Gk), jm(this, Gk);
        if (mk) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
        return Im(this, mk, !0)
      }
      applyTransaction(kk) {
        let mk, Gk = this.config,
          {
            base: Qk,
            compartments: hk
          } = Gk;
        for (let xk of kk.effects) xk.is(Hm.reconfigure) ? (Gk && (hk = new Map, Gk.compartments.forEach(((kk, mk) => hk.set(mk, kk))), Gk = null), hk.set(xk.value.compartment, xk.value.extension)) : xk.is(om.reconfigure) ? (Gk = null, Qk = xk.value) : xk.is(om.appendConfig) && (Gk = null, Qk = Sm(Qk).concat(xk.value));
        if (Gk) mk = kk.startState.values.slice();
        else {
          Gk = dm.resolve(Qk, hk, this), mk = new Em(Gk, this.doc, this.selection, Gk.dynamicSlots.map((() => null)), ((kk, mk) => mk.reconfigure(kk, this)), null).values
        }
        let ck = kk.startState.facet(nm) ? kk.newSelection : kk.newSelection.asSingle();
        new Em(Gk, kk.newDoc, ck, mk, ((mk, Gk) => Gk.update(mk, kk)), kk)
      }
      replaceSelection(kk) {
        return "string" == typeof kk && (kk = this.toText(kk)), this.changeByRange((mk => ({
          changes: {
            from: mk.from,
            to: mk.to,
            insert: kk
          },
          range: Bk.cursor(mk.from + kk.length)
        })))
      }
      changeByRange(kk) {
        let mk = this.selection,
          Gk = kk(mk.RM[0]),
          Qk = this.changes(Gk.changes),
          hk = [Gk.range],
          ck = Sm(Gk.effects);
        for (let xk = 1; xk < mk.RM.length; xk++) {
          let Gk = kk(mk.RM[xk]),
            Hk = this.changes(Gk.changes),
            Jk = Hk.map(Qk);
          for (let kk = 0; kk < xk; kk++) hk[kk] = hk[kk].map(Jk);
          let dk = Qk.mapDesc(Hk, !0);
          hk.push(Gk.range.map(dk)), Qk = Qk.compose(Jk), ck = om.mapEffects(ck, Jk).concat(om.mapEffects(Sm(Gk.effects), dk))
        }
        return {
          changes: Qk,
          selection: Bk.create(hk, mk.mainIndex),
          effects: ck
        }
      }
      changes() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return kk instanceof ak ? kk : ak.of(kk, this.doc.length, this.facet(Em.lineSeparator))
      }
      toText(kk) {
        return Xk.of(kk.split(this.facet(Em.lineSeparator) || Sk))
      }
      sliceDoc() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(kk, mk, this.lineBreak)
      }
      facet(kk) {
        let mk = this.config.address[kk.id];
        return null == mk ? kk.default : (Zm(this, mk), jm(this, mk))
      }
      toJSON(kk) {
        let mk = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (kk)
          for (let Gk in kk) {
            let Qk = kk[Gk];
            Qk instanceof sk && null != this.config.address[Qk.id] && (mk[Gk] = Qk.spec.toJSON(this.field(kk[Gk]), this))
          }
        return mk
      }
      static fromJSON(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Gk = arguments.length > 2 ? arguments[2] : void 0;
        if (!kk || "string" != typeof kk.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let Qk = [];
        if (Gk)
          for (let hk in Gk)
            if (Object.prototype.hasOwnProperty.call(kk, hk)) {
              let mk = Gk[hk],
                ck = kk[hk];
              Qk.push(mk.init((kk => mk.spec.fromJSON(ck, kk))))
            } return Em.create({
          doc: kk.doc,
          selection: Bk.fromJSON(kk.selection),
          extensions: mk.extensions ? Qk.concat([mk.extensions]) : Qk
        })
      }
      static create() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          mk = dm.resolve(kk.extensions || [], new Map),
          Gk = kk.doc instanceof Xk ? kk.doc : Xk.of((kk.doc || "").split(mk.staticFacet(Em.lineSeparator) || Sk)),
          Qk = kk.selection ? kk.selection instanceof Bk ? kk.selection : Bk.single(kk.selection.anchor, kk.selection.head) : Bk.single(0);
        return Nk(Qk, Gk.length), mk.staticFacet(nm) || (Qk = Qk.asSingle()), new Em(mk, Gk, Qk, mk.dynamicSlots.map((() => null)), ((kk, mk) => mk.create(kk)), null)
      }
      get tabSize() {
        return this.facet(Em.tabSize)
      }
      get lineBreak() {
        return this.facet(Em.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(lm)
      }
      phrase(kk) {
        for (var mk = arguments.length, Gk = new Array(mk > 1 ? mk - 1 : 0), Qk = 1; Qk < mk; Qk++) Gk[Qk - 1] = arguments[Qk];
        for (let hk of this.facet(Em.phrases))
          if (Object.prototype.hasOwnProperty.call(hk, kk)) {
            kk = hk[kk];
            break
          } return Gk.length && (kk = kk.replace(/\$(\$|\d*)/g, ((kk, mk) => {
          if ("$" == mk) return "$";
          let Qk = +(mk || 1);
          return !Qk || Qk > Gk.length ? kk : Gk[Qk - 1]
        }))), kk
      }
      languageDataAt(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Qk = [];
        for (let hk of this.facet(Mm))
          for (let ck of hk(this, mk, Gk)) Object.prototype.hasOwnProperty.call(ck, kk) && Qk.push(ck[kk]);
        return Qk
      }
      charCategorizer(kk) {
        let mk = this.languageDataAt("wordChars", kk);
        return wm(mk.length ? mk[0] : "")
      }
      wordAt(kk) {
        let {
          text: mk,
          from: Gk,
          length: Qk
        } = this.doc.lineAt(kk), hk = this.charCategorizer(kk), ck = kk - Gk, xk = kk - Gk;
        for (; ck > 0;) {
          let kk = ik(mk, ck, !1);
          if (hk(mk.slice(kk, ck)) != um.Word) break;
          ck = kk
        }
        for (; xk < Qk;) {
          let kk = ik(mk, xk);
          if (hk(mk.slice(xk, kk)) != um.Word) break;
          xk = kk
        }
        return ck == xk ? null : Bk.range(ck + Gk, xk + Gk)
      }
    }

    function Ym(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Qk = {};
      for (let hk of kk)
        for (let kk of Object.keys(hk)) {
          let mk = hk[kk],
            ck = Qk[kk];
          if (void 0 === ck) Qk[kk] = mk;
          else if (ck === mk || void 0 === mk);
          else {
            if (!Object.hasOwnProperty.call(Gk, kk)) throw new Error("Config merge conflict for field " + kk);
            Qk[kk] = Gk[kk](ck, mk)
          }
        }
      for (let hk in mk) void 0 === Qk[hk] && (Qk[hk] = mk[hk]);
      return Qk
    }
    Em.allowMultipleSelections = nm, Em.tabSize = Vk.define({
      combine: kk => kk.length ? kk[0] : 4
    }), Em.lineSeparator = em, Em.readOnly = lm, Em.phrases = Vk.define({
      compare(kk, mk) {
        let Gk = Object.keys(kk),
          Qk = Object.keys(mk);
        return Gk.length == Qk.length && Gk.every((Gk => kk[Gk] == mk[Gk]))
      }
    }), Em.languageData = Mm, Em.changeFilter = Xm, Em.transactionFilter = Um, Em.transactionExtender = gm, Hm.reconfigure = om.define();
    class Om {
      eq(kk) {
        return this == kk
      }
      range(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        return bm.create(kk, mk, this)
      }
    }

    function Km(kk, mk) {
      return kk == mk || kk.constructor == mk.constructor && kk.eq(mk)
    }
    Om.prototype.startSide = Om.prototype.endSide = 0, Om.prototype.point = !1, Om.prototype.mapMode = uk.TrackDel;
    class bm {
      constructor(kk, mk, Gk) {
        this.from = kk, this.to = mk, this.value = Gk
      }
      static create(kk, mk, Gk) {
        return new bm(kk, mk, Gk)
      }
    }

    function tm(kk, mk) {
      return kk.from - mk.from || kk.value.startSide - mk.value.startSide
    }
    class Bm {
      constructor(kk, mk, Gk, Qk) {
        this.from = kk, this.to = mk, this.value = Gk, this.maxPoint = Qk
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          hk = Gk ? this.to : this.from;
        for (let ck = Qk, xk = hk.length;;) {
          if (ck == xk) return ck;
          let Qk = ck + xk >> 1,
            Hk = hk[Qk] - kk || (Gk ? this.value[Qk].endSide : this.value[Qk].startSide) - mk;
          if (Qk == ck) return Hk >= 0 ? ck : xk;
          Hk >= 0 ? xk = Qk : ck = Qk + 1
        }
      }
      between(kk, mk, Gk, Qk) {
        for (let hk = this.findIndex(mk, -1e9, !0), ck = this.findIndex(Gk, 1e9, !1, hk); hk < ck; hk++)
          if (!1 === Qk(this.from[hk] + kk, this.to[hk] + kk, this.value[hk])) return !1
      }
      map(kk, mk) {
        let Gk = [],
          Qk = [],
          hk = [],
          ck = -1,
          xk = -1;
        for (let Hk = 0; Hk < this.value.length; Hk++) {
          let Jk, dk, Zk = this.value[Hk],
            jk = this.from[Hk] + kk,
            Mk = this.to[Hk] + kk;
          if (jk == Mk) {
            let kk = mk.mapPos(jk, Zk.startSide, Zk.mapMode);
            if (null == kk) continue;
            if (Jk = dk = kk, Zk.startSide != Zk.endSide && (dk = mk.mapPos(jk, Zk.endSide), dk < Jk)) continue
          } else if (Jk = mk.mapPos(jk, Zk.startSide), dk = mk.mapPos(Mk, Zk.endSide), Jk > dk || Jk == dk && Zk.startSide > 0 && Zk.endSide <= 0) continue;
          (dk - Jk || Zk.endSide - Zk.startSide) < 0 || (ck < 0 && (ck = Jk), Zk.point && (xk = Math.max(xk, dk - Jk)), Gk.push(Zk), Qk.push(Jk - ck), hk.push(dk - ck))
        }
        return {
          mapped: Gk.length ? new Bm(Qk, hk, Gk, xk) : null,
          pos: ck
        }
      }
    }
    class Nm {
      constructor(kk, mk, Gk, Qk) {
        this.chunkPos = kk, this.chunk = mk, this.nextLayer = Gk, this.maxPoint = Qk
      }
      static create(kk, mk, Gk, Qk) {
        return new Nm(kk, mk, Gk, Qk)
      }
      get length() {
        let kk = this.chunk.length - 1;
        return kk < 0 ? 0 : Math.max(this.chunkEnd(kk), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let kk = this.nextLayer.size;
        for (let mk of this.chunk) kk += mk.value.length;
        return kk
      }
      chunkEnd(kk) {
        return this.chunkPos[kk] + this.chunk[kk].length
      }
      update(kk) {
        let {
          add: mk = [],
          sort: Gk = !1,
          filterFrom: Qk = 0,
          filterTo: hk = this.length
        } = kk, ck = kk.filter;
        if (0 == mk.length && !ck) return this;
        if (Gk && (mk = mk.slice().sort(tm)), this.isEmpty) return mk.length ? Nm.of(mk) : this;
        let xk = new zm(this, null, -1).goto(0),
          Hk = 0,
          Jk = [],
          dk = new Wm;
        for (; xk.value || Hk < mk.length;)
          if (Hk < mk.length && (xk.from - mk[Hk].from || xk.startSide - mk[Hk].value.startSide) >= 0) {
            let kk = mk[Hk++];
            dk.addInner(kk.from, kk.to, kk.value) || Jk.push(kk)
          } else 1 == xk.rangeIndex && xk.chunkIndex < this.chunk.length && (Hk == mk.length || this.chunkEnd(xk.chunkIndex) < mk[Hk].from) && (!ck || Qk > this.chunkEnd(xk.chunkIndex) || hk < this.chunkPos[xk.chunkIndex]) && dk.addChunk(this.chunkPos[xk.chunkIndex], this.chunk[xk.chunkIndex]) ? xk.nextChunk() : ((!ck || Qk > xk.to || hk < xk.from || ck(xk.from, xk.to, xk.value)) && (dk.addInner(xk.from, xk.to, xk.value) || Jk.push(bm.create(xk.from, xk.to, xk.value))), xk.next());
        return dk.finishInner(this.nextLayer.isEmpty && !Jk.length ? Nm.empty : this.nextLayer.update({
          add: Jk,
          filter: ck,
          filterFrom: Qk,
          filterTo: hk
        }))
      }
      map(kk) {
        if (kk.empty || this.isEmpty) return this;
        let mk = [],
          Gk = [],
          Qk = -1;
        for (let ck = 0; ck < this.chunk.length; ck++) {
          let hk = this.chunkPos[ck],
            xk = this.chunk[ck],
            Hk = kk.touchesRange(hk, hk + xk.length);
          if (!1 === Hk) Qk = Math.max(Qk, xk.maxPoint), mk.push(xk), Gk.push(kk.mapPos(hk));
          else if (!0 === Hk) {
            let {
              mapped: ck,
              pos: Hk
            } = xk.map(hk, kk);
            ck && (Qk = Math.max(Qk, ck.maxPoint), mk.push(ck), Gk.push(Hk))
          }
        }
        let hk = this.nextLayer.map(kk);
        return 0 == mk.length ? hk : new Nm(Gk, mk, hk || Nm.empty, Qk)
      }
      between(kk, mk, Gk) {
        if (!this.isEmpty) {
          for (let Qk = 0; Qk < this.chunk.length; Qk++) {
            let hk = this.chunkPos[Qk],
              ck = this.chunk[Qk];
            if (mk >= hk && kk <= hk + ck.length && !1 === ck.between(hk, kk - hk, mk - hk, Gk)) return
          }
          this.nextLayer.between(kk, mk, Gk)
        }
      }
      iter() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return Am.from([this]).goto(kk)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Am.from(kk).goto(mk)
      }
      static compare(kk, mk, Gk, Qk) {
        let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          ck = kk.filter((kk => kk.maxPoint > 0 || !kk.isEmpty && kk.maxPoint >= hk)),
          xk = mk.filter((kk => kk.maxPoint > 0 || !kk.isEmpty && kk.maxPoint >= hk)),
          Hk = Vm(ck, xk, Gk),
          Jk = new Fm(ck, Hk, hk),
          dk = new Fm(xk, Hk, hk);
        Gk.iterGaps(((kk, mk, Gk) => fm(Jk, kk, dk, mk, Gk, Qk))), Gk.empty && 0 == Gk.length && fm(Jk, 0, dk, 0, 0, Qk)
      }
      static eq(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Qk = arguments.length > 3 ? arguments[3] : void 0;
        null == Qk && (Qk = 999999999);
        let hk = kk.filter((kk => !kk.isEmpty && mk.indexOf(kk) < 0)),
          ck = mk.filter((mk => !mk.isEmpty && kk.indexOf(mk) < 0));
        if (hk.length != ck.length) return !1;
        if (!hk.length) return !0;
        let xk = Vm(hk, ck),
          Hk = new Fm(hk, xk, 0).goto(Gk),
          Jk = new Fm(ck, xk, 0).goto(Gk);
        for (;;) {
          if (Hk.to != Jk.to || !rm(Hk.active, Jk.active) || Hk.point && (!Jk.point || !Km(Hk.point, Jk.point))) return !1;
          if (Hk.to > Qk) return !0;
          Hk.next(), Jk.next()
        }
      }
      static spans(kk, mk, Gk, Qk) {
        let hk = new Fm(kk, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(mk),
          ck = mk,
          xk = hk.openStart;
        for (;;) {
          let kk = Math.min(hk.to, Gk);
          if (hk.point) {
            let Gk = hk.activeForPoint(hk.to),
              Hk = hk.pointFrom < mk ? Gk.length + 1 : hk.point.startSide < 0 ? Gk.length : Math.min(Gk.length, xk);
            Qk.point(ck, kk, hk.point, Gk, Hk, hk.pointRank), xk = Math.min(hk.openEnd(kk), Gk.length)
          } else kk > ck && (Qk.span(ck, kk, hk.active, xk), xk = hk.openEnd(kk));
          if (hk.to > Gk) return xk + (hk.point && hk.to > Gk ? 1 : 0);
          ck = hk.to, hk.next()
        }
      }
      static of (kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gk = new Wm;
        for (let Qk of kk instanceof bm ? [kk] : mk ? function(kk) {
            if (kk.length > 1)
              for (let mk = kk[0], Gk = 1; Gk < kk.length; Gk++) {
                let Qk = kk[Gk];
                if (tm(mk, Qk) > 0) return kk.slice().sort(tm);
                mk = Qk
              }
            return kk
          }(kk) : kk) Gk.add(Qk.from, Qk.to, Qk.value);
        return Gk.finish()
      }
      static join(kk) {
        if (!kk.length) return Nm.empty;
        let mk = kk[kk.length - 1];
        for (let Gk = kk.length - 2; Gk >= 0; Gk--)
          for (let Qk = kk[Gk]; Qk != Nm.empty; Qk = Qk.nextLayer) mk = new Nm(Qk.chunkPos, Qk.chunk, mk, Math.max(Qk.maxPoint, mk.maxPoint));
        return mk
      }
    }
    Nm.empty = new Nm([], [], null, -1), Nm.empty.nextLayer = Nm.empty;
    class Wm {
      finishChunk(kk) {
        this.chunks.push(new Bm(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, kk && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(kk, mk, Gk) {
        this.addInner(kk, mk, Gk) || (this.nextLayer || (this.nextLayer = new Wm)).add(kk, mk, Gk)
      }
      addInner(kk, mk, Gk) {
        let Qk = kk - this.lastTo || Gk.startSide - this.last.endSide;
        if (Qk <= 0 && (kk - this.lastFrom || Gk.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(Qk < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = kk), this.from.push(kk - this.chunkStart), this.to.push(mk - this.chunkStart), this.last = Gk, this.lastFrom = kk, this.lastTo = mk, this.value.push(Gk), Gk.point && (this.maxPoint = Math.max(this.maxPoint, mk - kk)), !0)
      }
      addChunk(kk, mk) {
        if ((kk - this.lastTo || mk.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, mk.maxPoint), this.chunks.push(mk), this.chunkPos.push(kk);
        let Gk = mk.value.length - 1;
        return this.last = mk.value[Gk], this.lastFrom = mk.from[Gk] + kk, this.lastTo = mk.to[Gk] + kk, !0
      }
      finish() {
        return this.finishInner(Nm.empty)
      }
      finishInner(kk) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return kk;
        let mk = Nm.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(kk) : kk, this.setMaxPoint);
        return this.from = null, mk
      }
    }

    function Vm(kk, mk, Gk) {
      let Qk = new Map;
      for (let ck of kk)
        for (let kk = 0; kk < ck.chunk.length; kk++) ck.chunk[kk].maxPoint <= 0 && Qk.set(ck.chunk[kk], ck.chunkPos[kk]);
      let hk = new Set;
      for (let ck of mk)
        for (let kk = 0; kk < ck.chunk.length; kk++) {
          let mk = Qk.get(ck.chunk[kk]);
          null == mk || (Gk ? Gk.mapPos(mk) : mk) != ck.chunkPos[kk] || (null === Gk || void 0 === Gk ? void 0 : Gk.touchesRange(mk, mk + ck.chunk[kk].length)) || hk.add(ck.chunk[kk])
        }
      return hk
    }
    class zm {
      constructor(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = kk, this.skip = mk, this.minPoint = Gk, this.rank = Qk
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(kk, mk, !1), this
      }
      gotoInner(kk, mk, Gk) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let mk = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(mk) || this.layer.chunkEnd(this.chunkIndex) < kk || mk.maxPoint < this.minPoint)) break;
          this.chunkIndex++, Gk = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let Qk = this.layer.chunk[this.chunkIndex].findIndex(kk - this.layer.chunkPos[this.chunkIndex], mk, !0);
          (!Gk || this.rangeIndex < Qk) && this.setRangeIndex(Qk)
        }
        this.next()
      }
      forward(kk, mk) {
        (this.to - kk || this.endSide - mk) < 0 && this.gotoInner(kk, mk, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let kk = this.layer.chunkPos[this.chunkIndex],
              mk = this.layer.chunk[this.chunkIndex],
              Gk = kk + mk.from[this.rangeIndex];
            if (this.from = Gk, this.to = kk + mk.to[this.rangeIndex], this.value = mk.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
          }
        }
      }
      setRangeIndex(kk) {
        if (kk == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = kk
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(kk) {
        return this.from - kk.from || this.startSide - kk.startSide || this.rank - kk.rank || this.to - kk.to || this.endSide - kk.endSide
      }
    }
    class Am {
      constructor(kk) {
        this.heap = kk
      }
      static from(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Qk = [];
        for (let hk = 0; hk < kk.length; hk++)
          for (let ck = kk[hk]; !ck.isEmpty; ck = ck.nextLayer) ck.maxPoint >= Gk && Qk.push(new zm(ck, mk, Gk, hk));
        return 1 == Qk.length ? Qk[0] : new Am(Qk)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let Gk of this.heap) Gk.goto(kk, mk);
        for (let Gk = this.heap.length >> 1; Gk >= 0; Gk--) ym(this.heap, Gk);
        return this.next(), this
      }
      forward(kk, mk) {
        for (let Gk of this.heap) Gk.forward(kk, mk);
        for (let Gk = this.heap.length >> 1; Gk >= 0; Gk--) ym(this.heap, Gk);
        (this.to - kk || this.value.endSide - mk) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let kk = this.heap[0];
          this.from = kk.from, this.to = kk.to, this.value = kk.value, this.rank = kk.rank, kk.value && kk.next(), ym(this.heap, 0)
        }
      }
    }

    function ym(kk, mk) {
      for (let Gk = kk[mk];;) {
        let Qk = 1 + (mk << 1);
        if (Qk >= kk.length) break;
        let hk = kk[Qk];
        if (Qk + 1 < kk.length && hk.compare(kk[Qk + 1]) >= 0 && (hk = kk[Qk + 1], Qk++), Gk.compare(hk) < 0) break;
        kk[Qk] = Gk, kk[mk] = hk, mk = Qk
      }
    }
    class Fm {
      constructor(kk, mk, Gk) {
        this.minPoint = Gk, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = Am.from(kk, mk, Gk)
      }
      goto(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(kk, mk), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = kk, this.endSide = mk, this.openStart = -1, this.next(), this
      }
      forward(kk, mk) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - kk || this.active[this.minActive].endSide - mk) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(kk, mk)
      }
      removeActive(kk) {
        sm(this.active, kk), sm(this.activeTo, kk), sm(this.activeRank, kk), this.minActive = mG(this.active, this.activeTo)
      }
      addActive(kk) {
        let mk = 0,
          {
            value: Gk,
            to: Qk,
            rank: hk
          } = this.cursor;
        for (; mk < this.activeRank.length && (hk - this.activeRank[mk] || Qk - this.activeTo[mk]) > 0;) mk++;
        kG(this.active, mk, Gk), kG(this.activeTo, mk, Qk), kG(this.activeRank, mk, hk), kk && kG(kk, mk, this.cursor.from), this.minActive = mG(this.active, this.activeTo)
      }
      next() {
        let kk = this.to,
          mk = this.point;
        this.point = null;
        let Gk = this.openStart < 0 ? [] : null;
        for (;;) {
          let Qk = this.minActive;
          if (Qk > -1 && (this.activeTo[Qk] - this.cursor.from || this.active[Qk].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[Qk] > kk) {
              this.to = this.activeTo[Qk], this.endSide = this.active[Qk].endSide;
              break
            }
            this.removeActive(Qk), Gk && sm(Gk, Qk)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > kk) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let kk = this.cursor.value;
              if (kk.point) {
                if (!(mk && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = kk, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = kk.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(Gk), this.cursor.next()
            }
          }
        }
        if (Gk) {
          this.openStart = 0;
          for (let mk = Gk.length - 1; mk >= 0 && Gk[mk] < kk; mk--) this.openStart++
        }
      }
      activeForPoint(kk) {
        if (!this.active.length) return this.active;
        let mk = [];
        for (let Gk = this.active.length - 1; Gk >= 0 && !(this.activeRank[Gk] < this.pointRank); Gk--)(this.activeTo[Gk] > kk || this.activeTo[Gk] == kk && this.active[Gk].endSide >= this.point.endSide) && mk.push(this.active[Gk]);
        return mk.reverse()
      }
      openEnd(kk) {
        let mk = 0;
        for (let Gk = this.activeTo.length - 1; Gk >= 0 && this.activeTo[Gk] > kk; Gk--) mk++;
        return mk
      }
    }

    function fm(kk, mk, Gk, Qk, hk, ck) {
      kk.goto(mk), Gk.goto(Qk);
      let xk = Qk + hk,
        Hk = Qk,
        Jk = Qk - mk,
        dk = !!ck.boundChange;
      for (let Zk = !1;;) {
        let mk = kk.to + Jk - Gk.to,
          Qk = mk || kk.endSide - Gk.endSide,
          hk = Qk < 0 ? kk.to + Jk : Gk.to,
          jk = Math.min(hk, xk);
        if (kk.point || Gk.point ? (kk.point && Gk.point && Km(kk.point, Gk.point) && rm(kk.activeForPoint(kk.to), Gk.activeForPoint(Gk.to)) || ck.comparePoint(Hk, jk, kk.point, Gk.point), Zk = !1) : (Zk && ck.boundChange(Hk), jk > Hk && !rm(kk.active, Gk.active) && ck.compareRange(Hk, jk, kk.active, Gk.active), dk && jk < xk && (mk || kk.openEnd(hk) != Gk.openEnd(hk)) && (Zk = !0)), hk > xk) break;
        Hk = hk, Qk <= 0 && kk.next(), Qk >= 0 && Gk.next()
      }
    }

    function rm(kk, mk) {
      if (kk.length != mk.length) return !1;
      for (let Gk = 0; Gk < kk.length; Gk++)
        if (kk[Gk] != mk[Gk] && !Km(kk[Gk], mk[Gk])) return !1;
      return !0
    }

    function sm(kk, mk) {
      for (let Gk = mk, Qk = kk.length - 1; Gk < Qk; Gk++) kk[Gk] = kk[Gk + 1];
      kk.pop()
    }

    function kG(kk, mk, Gk) {
      for (let Qk = kk.length - 1; Qk >= mk; Qk--) kk[Qk + 1] = kk[Qk];
      kk[mk] = Gk
    }

    function mG(kk, mk) {
      let Gk = -1,
        Qk = 1e9;
      for (let hk = 0; hk < mk.length; hk++)(mk[hk] - Qk || kk[hk].endSide - kk[Gk].endSide) < 0 && (Gk = hk, Qk = mk[hk]);
      return Gk
    }

    function GG(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kk.length,
        Qk = 0;
      for (let hk = 0; hk < Gk && hk < kk.length;) 9 == kk.charCodeAt(hk) ? (Qk += mk - Qk % mk, hk++) : (Qk++, hk = ik(kk, hk));
      return Qk
    }

    function QG(kk, mk, Gk, Qk) {
      for (let hk = 0, ck = 0;;) {
        if (ck >= mk) return hk;
        if (hk == kk.length) break;
        ck += 9 == kk.charCodeAt(hk) ? Gk - ck % Gk : 1, hk = ik(kk, hk)
      }
      return !0 === Qk ? -1 : kk.length
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);