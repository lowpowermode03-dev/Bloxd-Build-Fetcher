export const id = 360;
export const ids = [360];
export const modules = {
  54598: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Zr,
      f: () => Ft,
      ChangeSet: () => pt,
      j: () => yr,
      m: () => qt,
      o: () => sr,
      r: () => ot,
      v: () => yt,
      y: () => Nr,
      F: () => qr,
      B: () => zr,
      H: () => Vr,
      I: () => wr,
      M: () => Et,
      O: () => it,
      Q: () => hr,
      S: () => Pt,
      T: () => bt,
      U: () => Cr,
      V: () => rB,
      Z: () => jt,
      _: () => BB,
      bb: () => ct
    });
    let kt = [],
      St = [];

    function Nt(tt) {
      if (tt < 768) return !1;
      for (let rt = 0, Bt = kt.length;;) {
        let Nt = rt + Bt >> 1;
        if (tt < kt[Nt]) Bt = Nt;
        else {
          if (!(tt >= St[Nt])) return !0;
          rt = Nt + 1
        }
        if (rt == Bt) return !1
      }
    }

    function gt(tt) {
      return tt >= 127462 && tt <= 127487
    }(() => {
      let tt = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((tt => tt ? parseInt(tt, 36) : 1));
      for (let rt = 0, Bt = 0; rt < tt.length; rt++)(rt % 2 ? St : kt).push(Bt += tt[rt])
    })();
    const Lt = 8205;

    function Yt(tt, rt) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Dt : dt)(tt, rt, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Dt(tt, rt, Bt) {
      if (rt == tt.length) return rt;
      rt && nt(tt.charCodeAt(rt)) && Ut(tt.charCodeAt(rt - 1)) && rt--;
      let kt = xt(tt, rt);
      for (rt += Mt(kt); rt < tt.length;) {
        let St = xt(tt, rt);
        if (kt == Lt || St == Lt || Bt && Nt(St)) rt += Mt(St), kt = St;
        else {
          if (!gt(St)) break;
          {
            let Bt = 0,
              kt = rt - 2;
            for (; kt >= 0 && gt(xt(tt, kt));) Bt++, kt -= 2;
            if (Bt % 2 == 0) break;
            rt += 2
          }
        }
      }
      return rt
    }

    function dt(tt, rt, Bt) {
      for (; rt > 0;) {
        let kt = Dt(tt, rt - 2, Bt);
        if (kt < rt) return kt;
        rt--
      }
      return 0
    }

    function xt(tt, rt) {
      let Bt = tt.charCodeAt(rt);
      if (!Ut(Bt) || rt + 1 == tt.length) return Bt;
      let kt = tt.charCodeAt(rt + 1);
      return nt(kt) ? kt - 56320 + (Bt - 55296 << 10) + 65536 : Bt
    }

    function nt(tt) {
      return tt >= 56320 && tt < 57344
    }

    function Ut(tt) {
      return tt >= 55296 && tt < 56320
    }

    function Mt(tt) {
      return tt < 65536 ? 1 : 2
    }
    class it {
      lineAt(tt) {
        if (tt < 0 || tt > this.length) throw new RangeError(`Invalid position ${tt} in document of length ${this.length}`);
        return this.lineInner(tt, !1, 1, 0)
      }
      line(tt) {
        if (tt < 1 || tt > this.lines) throw new RangeError(`Invalid line number ${tt} in ${this.lines}-line document`);
        return this.lineInner(tt, !0, 1, 0)
      }
      replace(tt, rt, Bt) {
        [tt, rt] = Ot(this, tt, rt);
        let kt = [];
        return this.decompose(0, tt, kt, 2), Bt.length && Bt.decompose(0, Bt.length, kt, 3), this.decompose(rt, this.length, kt, 1), ft.from(kt, this.length - (rt - tt) + Bt.length)
      }
      append(tt) {
        return this.replace(this.length, this.length, tt)
      }
      slice(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [tt, rt] = Ot(this, tt, rt);
        let Bt = [];
        return this.decompose(tt, rt, Bt, 0), ft.from(Bt, rt - tt)
      }
      eq(tt) {
        if (tt == this) return !0;
        if (tt.length != this.length || tt.lines != this.lines) return !1;
        let rt = this.scanIdentical(tt, 1),
          Bt = this.length - this.scanIdentical(tt, -1),
          kt = new Xt(this),
          St = new Xt(tt);
        for (let Nt = rt, gt = rt;;) {
          if (kt.next(Nt), St.next(Nt), Nt = 0, kt.lineBreak != St.lineBreak || kt.done != St.done || kt.value != St.value) return !1;
          if (gt += kt.value.length, kt.done || gt >= Bt) return !0
        }
      }
      iter() {
        return new Xt(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new Qt(this, tt, rt)
      }
      iterLines(tt, rt) {
        let Bt;
        if (null == tt) Bt = this.iter();
        else {
          null == rt && (rt = this.lines + 1);
          let kt = this.line(tt).from;
          Bt = this.iterRange(kt, Math.max(kt, rt == this.lines + 1 ? this.length : rt <= 1 ? 0 : this.line(rt - 1).to))
        }
        return new wt(Bt)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let tt = [];
        return this.flatten(tt), tt
      }
      constructor() {}
      static of (tt) {
        if (0 == tt.length) throw new RangeError("A document must have at least one line");
        return 1 != tt.length || tt[0] ? tt.length <= 32 ? new Wt(tt) : ft.from(Wt.split(tt, [])) : it.empty
      }
    }
    class Wt extends it {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(tt) {
          let rt = -1;
          for (let Bt of tt) rt += Bt.length + 1;
          return rt
        }(tt);
        super(), this.text = tt, this.length = rt
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(tt, rt, Bt, kt) {
        for (let St = 0;; St++) {
          let Nt = this.text[St],
            gt = kt + Nt.length;
          if ((rt ? Bt : gt) >= tt) return new ht(kt, gt, Bt, Nt);
          kt = gt + 1, Bt++
        }
      }
      decompose(tt, rt, Bt, kt) {
        let St = tt <= 0 && rt >= this.length ? this : new Wt(Zt(this.text, tt, rt), Math.min(rt, this.length) - Math.max(0, tt));
        if (1 & kt) {
          let tt = Bt.pop(),
            rt = Kt(St.text, tt.text.slice(), 0, St.length);
          if (rt.length <= 32) Bt.push(new Wt(rt, tt.length + St.length));
          else {
            let tt = rt.length >> 1;
            Bt.push(new Wt(rt.slice(0, tt)), new Wt(rt.slice(tt)))
          }
        } else Bt.push(St)
      }
      replace(tt, rt, Bt) {
        if (!(Bt instanceof Wt)) return super.replace(tt, rt, Bt);
        [tt, rt] = Ot(this, tt, rt);
        let kt = Kt(this.text, Kt(Bt.text, Zt(this.text, 0, tt)), rt),
          St = this.length + Bt.length - (rt - tt);
        return kt.length <= 32 ? new Wt(kt, St) : ft.from(Wt.split(kt, []), St)
      }
      sliceString(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [tt, rt] = Ot(this, tt, rt);
        let kt = "";
        for (let St = 0, Nt = 0; St <= rt && Nt < this.text.length; Nt++) {
          let gt = this.text[Nt],
            Lt = St + gt.length;
          St > tt && Nt && (kt += Bt), tt < Lt && rt > St && (kt += gt.slice(Math.max(0, tt - St), rt - St)), St = Lt + 1
        }
        return kt
      }
      flatten(tt) {
        for (let rt of this.text) tt.push(rt)
      }
      scanIdentical() {
        return 0
      }
      static split(tt, rt) {
        let Bt = [],
          kt = -1;
        for (let St of tt) Bt.push(St), kt += St.length + 1, 32 == Bt.length && (rt.push(new Wt(Bt, kt)), Bt = [], kt = -1);
        return kt > -1 && rt.push(new Wt(Bt, kt)), rt
      }
    }
    class ft extends it {
      constructor(tt, rt) {
        super(), this.children = tt, this.length = rt, this.lines = 0;
        for (let Bt of tt) this.lines += Bt.lines
      }
      lineInner(tt, rt, Bt, kt) {
        for (let St = 0;; St++) {
          let Nt = this.children[St],
            gt = kt + Nt.length,
            Lt = Bt + Nt.lines - 1;
          if ((rt ? Lt : gt) >= tt) return Nt.lineInner(tt, rt, Bt, kt);
          kt = gt + 1, Bt = Lt + 1
        }
      }
      decompose(tt, rt, Bt, kt) {
        for (let St = 0, Nt = 0; Nt <= rt && St < this.children.length; St++) {
          let gt = this.children[St],
            Lt = Nt + gt.length;
          if (tt <= Lt && rt >= Nt) {
            let St = kt & ((Nt <= tt ? 1 : 0) | (Lt >= rt ? 2 : 0));
            Nt >= tt && Lt <= rt && !St ? Bt.push(gt) : gt.decompose(tt - Nt, rt - Nt, Bt, St)
          }
          Nt = Lt + 1
        }
      }
      replace(tt, rt, Bt) {
        if ([tt, rt] = Ot(this, tt, rt), Bt.lines < this.lines)
          for (let kt = 0, St = 0; kt < this.children.length; kt++) {
            let Nt = this.children[kt],
              gt = St + Nt.length;
            if (tt >= St && rt <= gt) {
              let Lt = Nt.replace(tt - St, rt - St, Bt),
                Yt = this.lines - Nt.lines + Lt.lines;
              if (Lt.lines < Yt >> 4 && Lt.lines > Yt >> 6) {
                let St = this.children.slice();
                return St[kt] = Lt, new ft(St, this.length - (rt - tt) + Bt.length)
              }
              return super.replace(St, gt, Lt)
            }
            St = gt + 1
          }
        return super.replace(tt, rt, Bt)
      }
      sliceString(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [tt, rt] = Ot(this, tt, rt);
        let kt = "";
        for (let St = 0, Nt = 0; St < this.children.length && Nt <= rt; St++) {
          let gt = this.children[St],
            Lt = Nt + gt.length;
          Nt > tt && St && (kt += Bt), tt < Lt && rt > Nt && (kt += gt.sliceString(tt - Nt, rt - Nt, Bt)), Nt = Lt + 1
        }
        return kt
      }
      flatten(tt) {
        for (let rt of this.children) rt.flatten(tt)
      }
      scanIdentical(tt, rt) {
        if (!(tt instanceof ft)) return 0;
        let Bt = 0,
          [kt, St, Nt, gt] = rt > 0 ? [0, 0, this.children.length, tt.children.length] : [this.children.length - 1, tt.children.length - 1, -1, -1];
        for (;; kt += rt, St += rt) {
          if (kt == Nt || St == gt) return Bt;
          let Lt = this.children[kt],
            Yt = tt.children[St];
          if (Lt != Yt) return Bt + Lt.scanIdentical(Yt, rt);
          Bt += Lt.length + 1
        }
      }
      static from(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.reduce(((tt, rt) => tt + rt.length + 1), -1),
          Bt = 0;
        for (let nt of tt) Bt += nt.lines;
        if (Bt < 32) {
          let Bt = [];
          for (let rt of tt) rt.flatten(Bt);
          return new Wt(Bt, rt)
        }
        let kt = Math.max(32, Bt >> 5),
          St = kt << 1,
          Nt = kt >> 1,
          gt = [],
          Lt = 0,
          Yt = -1,
          Dt = [];

        function dt(tt) {
          let rt;
          if (tt.lines > St && tt instanceof ft)
            for (let Bt of tt.children) dt(Bt);
          else tt.lines > Nt && (Lt > Nt || !Lt) ? (xt(), gt.push(tt)) : tt instanceof Wt && Lt && (rt = Dt[Dt.length - 1]) instanceof Wt && tt.lines + rt.lines <= 32 ? (Lt += tt.lines, Yt += tt.length + 1, Dt[Dt.length - 1] = new Wt(rt.text.concat(tt.text), rt.length + 1 + tt.length)) : (Lt + tt.lines > kt && xt(), Lt += tt.lines, Yt += tt.length + 1, Dt.push(tt))
        }

        function xt() {
          0 != Lt && (gt.push(1 == Dt.length ? Dt[0] : ft.from(Dt, Yt)), Yt = -1, Lt = Dt.length = 0)
        }
        for (let nt of tt) dt(nt);
        return xt(), 1 == gt.length ? gt[0] : new ft(gt, rt)
      }
    }

    function Kt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let St = 0, Nt = 0, gt = !0; Nt < tt.length && St <= kt; Nt++) {
        let Lt = tt[Nt],
          Yt = St + Lt.length;
        Yt >= Bt && (Yt > kt && (Lt = Lt.slice(0, kt - St)), St < Bt && (Lt = Lt.slice(Bt - St)), gt ? (rt[rt.length - 1] += Lt, gt = !1) : rt.push(Lt)), St = Yt + 1
      }
      return rt
    }

    function Zt(tt, rt, Bt) {
      return Kt(tt, [""], rt, Bt)
    }
    it.empty = new Wt([""], 0);
    class Xt {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = rt, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [tt], this.offsets = [rt > 0 ? 1 : (tt instanceof Wt ? tt.text.length : tt.children.length) << 1]
      }
      nextInner(tt, rt) {
        for (this.done = this.lineBreak = !1;;) {
          let Bt = this.nodes.length - 1,
            kt = this.nodes[Bt],
            St = this.offsets[Bt],
            Nt = St >> 1,
            gt = kt instanceof Wt ? kt.text.length : kt.children.length;
          if (Nt == (rt > 0 ? gt : 0)) {
            if (0 == Bt) return this.done = !0, this.value = "", this;
            rt > 0 && this.offsets[Bt - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & St) == (rt > 0 ? 0 : 1)) {
            if (this.offsets[Bt] += rt, 0 == tt) return this.lineBreak = !0, this.value = "\n", this;
            tt--
          } else if (kt instanceof Wt) {
            let St = kt.text[Nt + (rt < 0 ? -1 : 0)];
            if (this.offsets[Bt] += rt, St.length > Math.max(0, tt)) return this.value = 0 == tt ? St : rt > 0 ? St.slice(tt) : St.slice(0, St.length - tt), this;
            tt -= St.length
          } else {
            let St = kt.children[Nt + (rt < 0 ? -1 : 0)];
            tt > St.length ? (tt -= St.length, this.offsets[Bt] += rt) : (rt < 0 && this.offsets[Bt]--, this.nodes.push(St), this.offsets.push(rt > 0 ? 1 : (St instanceof Wt ? St.text.length : St.children.length) << 1))
          }
        }
      }
      next() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return tt < 0 && (this.nextInner(-tt, -this.dir), tt = this.value.length), this.nextInner(tt, this.dir)
      }
    }
    class Qt {
      constructor(tt, rt, Bt) {
        this.value = "", this.done = !1, this.cursor = new Xt(tt, rt > Bt ? -1 : 1), this.pos = rt > Bt ? tt.length : 0, this.from = Math.min(rt, Bt), this.to = Math.max(rt, Bt)
      }
      nextInner(tt, rt) {
        if (rt < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        tt += Math.max(0, rt < 0 ? this.pos - this.to : this.from - this.pos);
        let Bt = rt < 0 ? this.pos - this.from : this.to - this.pos;
        tt > Bt && (tt = Bt), Bt -= tt;
        let {
          value: kt
        } = this.cursor.next(tt);
        return this.pos += (kt.length + tt) * rt, this.value = kt.length <= Bt ? kt : rt < 0 ? kt.slice(kt.length - Bt) : kt.slice(0, Bt), this.done = !this.value, this
      }
      next() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return tt < 0 ? tt = Math.max(tt, this.from - this.pos) : tt > 0 && (tt = Math.min(tt, this.to - this.pos)), this.nextInner(tt, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class wt {
      constructor(tt) {
        this.inner = tt, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: rt,
            lineBreak: Bt,
            value: kt
          } = this.inner.next(tt);
        return rt && this.afterBreak ? (this.value = "", this.afterBreak = !1) : rt ? (this.done = !0, this.value = "") : Bt ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = kt, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (it.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, Xt.prototype[Symbol.iterator] = Qt.prototype[Symbol.iterator] = wt.prototype[Symbol.iterator] = function() {
      return this
    });
    class ht {
      constructor(tt, rt, Bt, kt) {
        this.from = tt, this.to = rt, this.number = Bt, this.text = kt
      }
      get length() {
        return this.to - this.from
      }
    }

    function Ot(tt, rt, Bt) {
      return [rt = Math.max(0, Math.min(tt.length, rt)), Math.max(rt, Math.min(tt.length, Bt))]
    }

    function jt(tt, rt) {
      return Yt(tt, rt, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Pt(tt, rt) {
      let Bt = tt.charCodeAt(rt);
      if (!((kt = Bt) >= 55296 && kt < 56320) || rt + 1 == tt.length) return Bt;
      var kt;
      let St = tt.charCodeAt(rt + 1);
      return function(tt) {
        return tt >= 56320 && tt < 57344
      }(St) ? St - 56320 + (Bt - 55296 << 10) + 65536 : Bt
    }

    function ct(tt) {
      return tt <= 65535 ? String.fromCharCode(tt) : (tt -= 65536, String.fromCharCode(55296 + (tt >> 10), 56320 + (1023 & tt)))
    }

    function bt(tt) {
      return tt < 65536 ? 1 : 2
    }
    const mt = /\r\n?|\n/;
    var yt = function(tt) {
      return tt[tt.Simple = 0] = "Simple", tt[tt.TrackDel = 1] = "TrackDel", tt[tt.TrackBefore = 2] = "TrackBefore", tt[tt.TrackAfter = 3] = "TrackAfter", tt
    }(yt || (yt = {}));
    class Ft {
      constructor(tt) {
        this.sections = tt
      }
      get length() {
        let tt = 0;
        for (let rt = 0; rt < this.sections.length; rt += 2) tt += this.sections[rt];
        return tt
      }
      get newLength() {
        let tt = 0;
        for (let rt = 0; rt < this.sections.length; rt += 2) {
          let Bt = this.sections[rt + 1];
          tt += Bt < 0 ? this.sections[rt] : Bt
        }
        return tt
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(tt) {
        for (let rt = 0, Bt = 0, kt = 0; rt < this.sections.length;) {
          let St = this.sections[rt++],
            Nt = this.sections[rt++];
          Nt < 0 ? (tt(Bt, kt, St), kt += St) : kt += Nt, Bt += St
        }
      }
      iterChangedRanges(tt) {
        Vt(this, tt, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let tt = [];
        for (let rt = 0; rt < this.sections.length;) {
          let Bt = this.sections[rt++],
            kt = this.sections[rt++];
          kt < 0 ? tt.push(Bt, kt) : tt.push(kt, Bt)
        }
        return new Ft(tt)
      }
      composeDesc(tt) {
        return this.empty ? tt : tt.empty ? this : ut(this, tt)
      }
      mapDesc(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return tt.empty ? this : Tt(this, tt, rt)
      }
      mapPos(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yt.Simple,
          kt = 0,
          St = 0;
        for (let Nt = 0; Nt < this.sections.length;) {
          let gt = this.sections[Nt++],
            Lt = this.sections[Nt++],
            Yt = kt + gt;
          if (Lt < 0) {
            if (Yt > tt) return St + (tt - kt);
            St += gt
          } else {
            if (Bt != yt.Simple && Yt >= tt && (Bt == yt.TrackDel && kt < tt && Yt > tt || Bt == yt.TrackBefore && kt < tt || Bt == yt.TrackAfter && Yt > tt)) return null;
            if (Yt > tt || Yt == tt && rt < 0 && !gt) return tt == kt || rt < 0 ? St : St + Lt;
            St += Lt
          }
          kt = Yt
        }
        if (tt > kt) throw new RangeError(`Position ${tt} is out of range for changeset of length ${kt}`);
        return St
      }
      touchesRange(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        for (let Bt = 0, kt = 0; Bt < this.sections.length && kt <= rt;) {
          let St = kt + this.sections[Bt++];
          if (this.sections[Bt++] >= 0 && kt <= rt && St >= tt) return !(kt < tt && St > rt) || "cover";
          kt = St
        }
        return !1
      }
      toString() {
        let tt = "";
        for (let rt = 0; rt < this.sections.length;) {
          let Bt = this.sections[rt++],
            kt = this.sections[rt++];
          tt += (tt ? " " : "") + Bt + (kt >= 0 ? ":" + kt : "")
        }
        return tt
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(tt) {
        if (!Array.isArray(tt) || tt.length % 2 || tt.some((tt => "number" != typeof tt))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new Ft(tt)
      }
      static create(tt) {
        return new Ft(tt)
      }
    }
    class pt extends Ft {
      constructor(tt, rt) {
        super(tt), this.inserted = rt
      }
      apply(tt) {
        if (this.length != tt.length) throw new RangeError("Applying change set to a document with the wrong length");
        return Vt(this, ((rt, Bt, kt, St, Nt) => tt = tt.replace(kt, kt + (Bt - rt), Nt)), !1), tt
      }
      mapDesc(tt) {
        return Tt(this, tt, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(tt) {
        let rt = this.sections.slice(),
          Bt = [];
        for (let kt = 0, St = 0; kt < rt.length; kt += 2) {
          let Nt = rt[kt],
            gt = rt[kt + 1];
          if (gt >= 0) {
            rt[kt] = gt, rt[kt + 1] = Nt;
            let Lt = kt >> 1;
            for (; Bt.length < Lt;) Bt.push(it.empty);
            Bt.push(Nt ? tt.slice(St, St + Nt) : it.empty)
          }
          St += Nt
        }
        return new pt(rt, Bt)
      }
      compose(tt) {
        return this.empty ? tt : tt.empty ? this : ut(this, tt, !0)
      }
      map(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return tt.empty ? this : Tt(this, tt, rt, !0)
      }
      iterChanges(tt) {
        Vt(this, tt, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return Ft.create(this.sections)
      }
      filter(tt) {
        let rt = [],
          Bt = [],
          kt = [],
          St = new Jt(this);
        tt: for (let Nt = 0, gt = 0;;) {
          let Lt = Nt == tt.length ? 1e9 : tt[Nt++];
          for (; gt < Lt || gt == Lt && 0 == St.len;) {
            if (St.done) break tt;
            let tt = Math.min(St.len, Lt - gt);
            st(kt, tt, -1);
            let Nt = -1 == St.ins ? -1 : 0 == St.off ? St.ins : 0;
            st(rt, tt, Nt), Nt > 0 && Ct(Bt, rt, St.text), St.forward(tt), gt += tt
          }
          let Yt = tt[Nt++];
          for (; gt < Yt;) {
            if (St.done) break tt;
            let tt = Math.min(St.len, Yt - gt);
            st(rt, tt, -1), st(kt, tt, -1 == St.ins ? -1 : 0 == St.off ? St.ins : 0), St.forward(tt), gt += tt
          }
        }
        return {
          changes: new pt(rt, Bt),
          filtered: Ft.create(kt)
        }
      }
      toJSON() {
        let tt = [];
        for (let rt = 0; rt < this.sections.length; rt += 2) {
          let Bt = this.sections[rt],
            kt = this.sections[rt + 1];
          kt < 0 ? tt.push(Bt) : 0 == kt ? tt.push([Bt]) : tt.push([Bt].concat(this.inserted[rt >> 1].toJSON()))
        }
        return tt
      }
      static of (tt, rt, Bt) {
        let kt = [],
          St = [],
          Nt = 0,
          gt = null;

        function Lt() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !kt.length) return;
          Nt < rt && st(kt, rt - Nt, -1);
          let tt = new pt(kt, St);
          gt = gt ? gt.compose(tt.map(gt)) : tt, kt = [], St = [], Nt = 0
        }
        return function tt(Yt) {
          if (Array.isArray(Yt))
            for (let rt of Yt) tt(rt);
          else if (Yt instanceof pt) {
            if (Yt.length != rt) throw new RangeError(`Mismatched change set length (got ${Yt.length}, expected ${rt})`);
            Lt(), gt = gt ? gt.compose(Yt.map(gt)) : Yt
          } else {
            let {
              from: tt,
              to: gt = tt,
              insert: Dt
            } = Yt;
            if (tt > gt || tt < 0 || gt > rt) throw new RangeError(`Invalid change range ${tt} to ${gt} (in doc of length ${rt})`);
            let dt = Dt ? "string" == typeof Dt ? it.of(Dt.split(Bt || mt)) : Dt : it.empty,
              xt = dt.length;
            if (tt == gt && 0 == xt) return;
            tt < Nt && Lt(), tt > Nt && st(kt, tt - Nt, -1), st(kt, gt - tt, xt), Ct(St, kt, dt), Nt = gt
          }
        }(tt), Lt(!gt), gt
      }
      static empty(tt) {
        return new pt(tt ? [tt, -1] : [], [])
      }
      static fromJSON(tt) {
        if (!Array.isArray(tt)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let rt = [],
          Bt = [];
        for (let kt = 0; kt < tt.length; kt++) {
          let St = tt[kt];
          if ("number" == typeof St) rt.push(St, -1);
          else {
            if (!Array.isArray(St) || "number" != typeof St[0] || St.some(((tt, rt) => rt && "string" != typeof tt))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == St.length) rt.push(St[0], 0);
            else {
              for (; Bt.length < kt;) Bt.push(it.empty);
              Bt[kt] = it.of(St.slice(1)), rt.push(St[0], Bt[kt].length)
            }
          }
        }
        return new pt(rt, Bt)
      }
      static createSet(tt, rt) {
        return new pt(tt, rt)
      }
    }

    function st(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == rt && Bt <= 0) return;
      let St = tt.length - 2;
      St >= 0 && Bt <= 0 && Bt == tt[St + 1] ? tt[St] += rt : St >= 0 && 0 == rt && 0 == tt[St] ? tt[St + 1] += Bt : kt ? (tt[St] += rt, tt[St + 1] += Bt) : tt.push(rt, Bt)
    }

    function Ct(tt, rt, Bt) {
      if (0 == Bt.length) return;
      let kt = rt.length - 2 >> 1;
      if (kt < tt.length) tt[tt.length - 1] = tt[tt.length - 1].append(Bt);
      else {
        for (; tt.length < kt;) tt.push(it.empty);
        tt.push(Bt)
      }
    }

    function Vt(tt, rt, Bt) {
      let kt = tt.inserted;
      for (let St = 0, Nt = 0, gt = 0; gt < tt.sections.length;) {
        let Lt = tt.sections[gt++],
          Yt = tt.sections[gt++];
        if (Yt < 0) St += Lt, Nt += Lt;
        else {
          let Dt = St,
            dt = Nt,
            xt = it.empty;
          for (; Dt += Lt, dt += Yt, Yt && kt && (xt = xt.append(kt[gt - 2 >> 1])), !(Bt || gt == tt.sections.length || tt.sections[gt + 1] < 0);) Lt = tt.sections[gt++], Yt = tt.sections[gt++];
          rt(St, Dt, Nt, dt, xt), St = Dt, Nt = dt
        }
      }
    }

    function Tt(tt, rt, Bt) {
      let kt = [],
        St = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        Nt = new Jt(tt),
        gt = new Jt(rt),
        Lt = 0;
      for (let Yt = -1;;) {
        if (++Lt > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (Nt.done && gt.len || gt.done && Nt.len) throw new Error("Mismatched change set lengths");
        if (-1 == Nt.ins && -1 == gt.ins) {
          let tt = Math.min(Nt.len, gt.len);
          st(kt, tt, -1), Nt.forward(tt), gt.forward(tt)
        } else if (gt.ins >= 0 && (Nt.ins < 0 || Yt == Nt.i || 0 == Nt.off && (gt.len < Nt.len || gt.len == Nt.len && !Bt))) {
          let tt = gt.len;
          for (st(kt, gt.ins, -1); tt;) {
            if (++Lt > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let rt = Math.min(Nt.len, tt);
            Nt.ins >= 0 && Yt < Nt.i && Nt.len <= rt && (st(kt, 0, Nt.ins), St && Ct(St, kt, Nt.text), Yt = Nt.i), Nt.forward(rt), tt -= rt
          }
          gt.next()
        } else {
          if (!(Nt.ins >= 0)) {
            if (Nt.done && gt.done) return St ? pt.createSet(kt, St) : Ft.create(kt);
            throw new Error("Mismatched change set lengths")
          } {
            let tt = 0,
              rt = Nt.len;
            for (; rt;) {
              if (++Lt > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == gt.ins) {
                let Bt = Math.min(rt, gt.len);
                tt += Bt, rt -= Bt, gt.forward(Bt)
              } else {
                if (!(0 == gt.ins && gt.len < rt)) break;
                rt -= gt.len, gt.next()
              }
            }
            st(kt, tt, Yt < Nt.i ? Nt.ins : 0), St && Yt < Nt.i && Ct(St, kt, Nt.text), Yt = Nt.i, Nt.forward(Nt.len - rt)
          }
        }
      }
    }

    function ut(tt, rt) {
      let Bt = [],
        kt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        St = new Jt(tt),
        Nt = new Jt(rt),
        gt = 0;
      for (let Lt = !1;;) {
        if (++gt > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (St.done && Nt.done) return kt ? pt.createSet(Bt, kt) : Ft.create(Bt);
        if (0 == St.ins) st(Bt, St.len, 0, Lt), St.next();
        else if (0 != Nt.len || Nt.done) {
          if (St.done || Nt.done) throw new Error("Mismatched change set lengths");
          {
            let tt = Math.min(St.len2, Nt.len),
              rt = Bt.length;
            if (-1 == St.ins) {
              let rt = -1 == Nt.ins ? -1 : Nt.off ? 0 : Nt.ins;
              st(Bt, tt, rt, Lt), kt && rt && Ct(kt, Bt, Nt.text)
            } else - 1 == Nt.ins ? (st(Bt, St.off ? 0 : St.len, tt, Lt), kt && Ct(kt, Bt, St.textBit(tt))) : (st(Bt, St.off ? 0 : St.len, Nt.off ? 0 : Nt.ins, Lt), kt && !Nt.off && Ct(kt, Bt, Nt.text));
            Lt = (St.ins > tt || Nt.ins >= 0 && Nt.len > tt) && (Lt || Bt.length > rt), St.forward2(tt), Nt.forward(tt)
          }
        } else st(Bt, 0, Nt.ins, Lt), kt && Ct(kt, Bt, Nt.text), Nt.next()
      }
    }
    class Jt {
      constructor(tt) {
        this.set = tt, this.i = 0, this.next()
      }
      next() {
        let {
          sections: tt
        } = this.set;
        this.i < tt.length ? (this.len = tt[this.i++], this.ins = tt[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: tt
        } = this.set, rt = this.i - 2 >> 1;
        return rt >= tt.length ? it.empty : tt[rt]
      }
      textBit(tt) {
        let {
          inserted: rt
        } = this.set, Bt = this.i - 2 >> 1;
        return Bt >= rt.length && !tt ? it.empty : rt[Bt].slice(this.off, null == tt ? void 0 : this.off + tt)
      }
      forward(tt) {
        tt == this.len ? this.next() : (this.len -= tt, this.off += tt)
      }
      forward2(tt) {
        -1 == this.ins ? this.forward(tt) : tt == this.ins ? this.next() : (this.ins -= tt, this.off += tt)
      }
    }
    class At {
      constructor(tt, rt, Bt) {
        this.from = tt, this.to = rt, this.flags = Bt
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
        let tt = 7 & this.flags;
        return 7 == tt ? null : tt
      }
      get goalColumn() {
        let tt = this.flags >> 6;
        return 16777215 == tt ? void 0 : tt
      }
      map(tt) {
        let rt, Bt, kt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? rt = Bt = tt.mapPos(this.from, kt) : (rt = tt.mapPos(this.from, 1), Bt = tt.mapPos(this.to, -1)), rt == this.from && Bt == this.to ? this : new At(rt, Bt, this.flags)
      }
      extend(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt,
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (tt <= this.anchor && rt >= this.anchor) return qt.range(tt, rt, void 0, void 0, Bt);
        let kt = Math.abs(tt - this.anchor) > Math.abs(rt - this.anchor) ? tt : rt;
        return qt.range(this.anchor, kt, void 0, void 0, Bt)
      }
      eq(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == tt.anchor && this.head == tt.head && this.goalColumn == tt.goalColumn && (!rt || !this.empty || this.assoc == tt.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(tt) {
        if (!tt || "number" != typeof tt.anchor || "number" != typeof tt.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return qt.range(tt.anchor, tt.head)
      }
      static create(tt, rt, Bt) {
        return new At(tt, rt, Bt)
      }
    }
    class qt {
      constructor(tt, rt) {
        this.Kn = tt, this.mainIndex = rt
      }
      map(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return tt.empty ? this : qt.create(this.Kn.map((Bt => Bt.map(tt, rt))), this.mainIndex)
      }
      eq(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.Kn.length != tt.Kn.length || this.mainIndex != tt.mainIndex) return !1;
        for (let Bt = 0; Bt < this.Kn.length; Bt++)
          if (!this.Kn[Bt].eq(tt.Kn[Bt], rt)) return !1;
        return !0
      }
      get main() {
        return this.Kn[this.mainIndex]
      }
      asSingle() {
        return 1 == this.Kn.length ? this : new qt([this.main], 0)
      }
      addRange(tt) {
        let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return qt.create([tt].concat(this.Kn), rt ? 0 : this.mainIndex + 1)
      }
      replaceRange(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          Bt = this.Kn.slice();
        return Bt[rt] = tt, qt.create(Bt, this.mainIndex)
      }
      toJSON() {
        return {
          Kn: this.Kn.map((tt => tt.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(tt) {
        if (!tt || !Array.isArray(tt.Kn) || "number" != typeof tt.main || tt.main >= tt.Kn.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new qt(tt.Kn.map((tt => At.fromJSON(tt))), tt.main)
      }
      static single(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        return new qt([qt.range(tt, rt)], 0)
      }
      static create(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == tt.length) throw new RangeError("A selection needs at least one range");
        for (let Bt = 0, kt = 0; kt < tt.length; kt++) {
          let St = tt[kt];
          if (St.empty ? St.from <= Bt : St.from < Bt) return qt.normalized(tt.slice(), rt);
          Bt = St.to
        }
        return new qt(tt, rt)
      }
      static cursor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bt = arguments.length > 2 ? arguments[2] : void 0,
          kt = arguments.length > 3 ? arguments[3] : void 0;
        return At.create(tt, tt, (0 == rt ? 0 : rt < 0 ? 8 : 16) | (null == Bt ? 7 : Math.min(6, Bt)) | (null !== kt && void 0 !== kt ? kt : 16777215) << 6)
      }
      static range(tt, rt, Bt, kt, St) {
        let Nt = (null !== Bt && void 0 !== Bt ? Bt : 16777215) << 6 | (null == kt ? 7 : Math.min(6, kt));
        return St || tt == rt || (St = rt < tt ? 1 : -1), rt < tt ? At.create(rt, tt, 48 | Nt) : At.create(tt, rt, (St ? St < 0 ? 8 : 16 : 0) | Nt)
      }
      static normalized(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bt = tt[rt];
        tt.sort(((tt, rt) => tt.from - rt.from)), rt = tt.indexOf(Bt);
        for (let kt = 1; kt < tt.length; kt++) {
          let Bt = tt[kt],
            St = tt[kt - 1];
          if (Bt.empty ? Bt.from <= St.to : Bt.from < St.to) {
            let Nt = St.from,
              gt = Math.max(Bt.to, St.to);
            kt <= rt && rt--, tt.splice(--kt, 2, Bt.anchor > Bt.head ? qt.range(gt, Nt) : qt.range(Nt, gt))
          }
        }
        return new qt(tt, rt)
      }
    }

    function zt(tt, rt) {
      for (let Bt of tt.Kn)
        if (Bt.to > rt) throw new RangeError("Selection points outside of document")
    }
    let lt = 0;
    class ot {
      constructor(tt, rt, Bt, kt, St) {
        this.combine = tt, this.compareInput = rt, this.compare = Bt, this.isStatic = kt, this.id = lt++, this.default = tt([]), this.extensions = "function" == typeof St ? St(this) : St
      }
      get reader() {
        return this
      }
      static define() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new ot(tt.combine || (tt => tt), tt.compareInput || ((tt, rt) => tt === rt), tt.compare || (tt.combine ? (tt, rt) => tt === rt : et), !!tt.static, tt.enables)
      }
      of(tt) {
        return new Ht([], this, 0, tt)
      }
      compute(tt, rt) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Ht(tt, this, 1, rt)
      }
      computeN(tt, rt) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Ht(tt, this, 2, rt)
      }
      from(tt, rt) {
        return rt || (rt = tt => tt), this.compute([tt], (Bt => rt(Bt.field(tt))))
      }
    }

    function et(tt, rt) {
      return tt == rt || tt.length == rt.length && tt.every(((tt, Bt) => tt === rt[Bt]))
    }
    class Ht {
      constructor(tt, rt, Bt, kt) {
        this.dependencies = tt, this.facet = rt, this.type = Bt, this.value = kt, this.id = lt++
      }
      dynamicSlot(tt) {
        var rt;
        let Bt = this.value,
          kt = this.facet.compareInput,
          St = this.id,
          Nt = tt[St] >> 1,
          gt = 2 == this.type,
          Lt = !1,
          Yt = !1,
          Dt = [];
        for (let dt of this.dependencies) "doc" == dt ? Lt = !0 : "selection" == dt ? Yt = !0 : 0 == (1 & (null !== (rt = tt[dt.id]) && void 0 !== rt ? rt : 1)) && Dt.push(tt[dt.id]);
        return {
          create: tt => (tt.values[Nt] = Bt(tt), 1),
          update(tt, rt) {
            if (Lt && rt.docChanged || Yt && (rt.docChanged || rt.selection) || It(tt, Dt)) {
              let rt = Bt(tt);
              if (gt ? !vt(rt, tt.values[Nt], kt) : !kt(rt, tt.values[Nt])) return tt.values[Nt] = rt, 1
            }
            return 0
          },
          reconfigure: (tt, rt) => {
            let Lt, Yt = rt.config.address[St];
            if (null != Yt) {
              let St = xr(rt, Yt);
              if (this.dependencies.every((Bt => Bt instanceof ot ? rt.facet(Bt) === tt.facet(Bt) : !(Bt instanceof Et) || rt.field(Bt, !1) == tt.field(Bt, !1))) || (gt ? vt(Lt = Bt(tt), St, kt) : kt(Lt = Bt(tt), St))) return tt.values[Nt] = St, 0
            } else Lt = Bt(tt);
            return tt.values[Nt] = Lt, 1
          }
        }
      }
    }

    function vt(tt, rt, Bt) {
      if (tt.length != rt.length) return !1;
      for (let kt = 0; kt < tt.length; kt++)
        if (!Bt(tt[kt], rt[kt])) return !1;
      return !0
    }

    function It(tt, rt) {
      let Bt = !1;
      for (let kt of rt) 1 & dr(tt, kt) && (Bt = !0);
      return Bt
    }

    function Gt(tt, rt, Bt) {
      let kt = Bt.map((rt => tt[rt.id])),
        St = Bt.map((tt => tt.type)),
        Nt = kt.filter((tt => !(1 & tt))),
        gt = tt[rt.id] >> 1;

      function Lt(tt) {
        let Bt = [];
        for (let rt = 0; rt < kt.length; rt++) {
          let Nt = xr(tt, kt[rt]);
          if (2 == St[rt])
            for (let tt of Nt) Bt.push(tt);
          else Bt.push(Nt)
        }
        return rt.combine(Bt)
      }
      return {
        create(tt) {
          for (let rt of kt) dr(tt, rt);
          return tt.values[gt] = Lt(tt), 1
        },
        update(tt, Bt) {
          if (!It(tt, Nt)) return 0;
          let kt = Lt(tt);
          return rt.compare(kt, tt.values[gt]) ? 0 : (tt.values[gt] = kt, 1)
        },
        reconfigure(tt, St) {
          let Nt = It(tt, kt),
            Yt = St.config.facets[rt.id],
            Dt = St.facet(rt);
          if (Yt && !Nt && et(Bt, Yt)) return tt.values[gt] = Dt, 0;
          let dt = Lt(tt);
          return rt.compare(dt, Dt) ? (tt.values[gt] = Dt, 0) : (tt.values[gt] = dt, 1)
        }
      }
    }
    const Rt = ot.define({
      static: !0
    });
    class Et {
      constructor(tt, rt, Bt, kt, St) {
        this.id = tt, this.createF = rt, this.updateF = Bt, this.compareF = kt, this.spec = St, this.provides = void 0
      }
      static define(tt) {
        let rt = new Et(lt++, tt.create, tt.update, tt.compare || ((tt, rt) => tt === rt), tt);
        return tt.provide && (rt.provides = tt.provide(rt)), rt
      }
      create(tt) {
        let rt = tt.facet(Rt).find((tt => tt.field == this));
        return ((null === rt || void 0 === rt ? void 0 : rt.create) || this.createF)(tt)
      }
      slot(tt) {
        let rt = tt[this.id] >> 1;
        return {
          create: tt => (tt.values[rt] = this.create(tt), 1),
          update: (tt, Bt) => {
            let kt = tt.values[rt],
              St = this.updateF(kt, Bt);
            return this.compareF(kt, St) ? 0 : (tt.values[rt] = St, 1)
          },
          reconfigure: (tt, Bt) => {
            let kt, St = tt.facet(Rt),
              Nt = Bt.facet(Rt);
            return (kt = St.find((tt => tt.field == this))) && kt != Nt.find((tt => tt.field == this)) ? (tt.values[rt] = kt.create(tt), 1) : null != Bt.config.address[this.id] ? (tt.values[rt] = Bt.field(this), 0) : (tt.values[rt] = this.create(tt), 1)
          }
        }
      }
      init(tt) {
        return [this, Rt.of({
          field: this,
          create: tt
        })]
      }
      get extension() {
        return this
      }
    }
    const tr = 4,
      rr = 3,
      Br = 2,
      kr = 1;

    function Sr(tt) {
      return rt => new gr(rt, tt)
    }
    const Nr = {
      highest: Sr(0),
      high: Sr(kr),
      default: Sr(Br),
      low: Sr(rr),
      lowest: Sr(tr)
    };
    class gr {
      constructor(tt, rt) {
        this.inner = tt, this.prec = rt
      }
    }
    class Lr {
      of(tt) {
        return new Yr(this, tt)
      }
      reconfigure(tt) {
        return Lr.reconfigure.of({
          compartment: this,
          extension: tt
        })
      }
      get(tt) {
        return tt.config.compartments.get(this)
      }
    }
    class Yr {
      constructor(tt, rt) {
        this.compartment = tt, this.inner = rt
      }
    }
    class Dr {
      constructor(tt, rt, Bt, kt, St, Nt) {
        for (this.base = tt, this.compartments = rt, this.dynamicSlots = Bt, this.address = kt, this.staticValues = St, this.facets = Nt, this.statusTemplate = []; this.statusTemplate.length < Bt.length;) this.statusTemplate.push(0)
      }
      staticFacet(tt) {
        let rt = this.address[tt.id];
        return null == rt ? tt.default : this.staticValues[rt >> 1]
      }
      static resolve(tt, rt, Bt) {
        let kt = [],
          St = Object.create(null),
          Nt = new Map;
        for (let xt of function(tt, rt, Bt) {
            let kt = [
                [],
                [],
                [],
                [],
                []
              ],
              St = new Map;

            function Nt(tt, gt) {
              let Lt = St.get(tt);
              if (null != Lt) {
                if (Lt <= gt) return;
                let rt = kt[Lt].indexOf(tt);
                rt > -1 && kt[Lt].splice(rt, 1), tt instanceof Yr && Bt.delete(tt.compartment)
              }
              if (St.set(tt, gt), Array.isArray(tt))
                for (let rt of tt) Nt(rt, gt);
              else if (tt instanceof Yr) {
                if (Bt.has(tt.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let kt = rt.get(tt.compartment) || tt.inner;
                Bt.set(tt.compartment, kt), Nt(kt, gt)
              } else if (tt instanceof gr) Nt(tt.inner, tt.prec);
              else if (tt instanceof Et) kt[gt].push(tt), tt.provides && Nt(tt.provides, gt);
              else if (tt instanceof Ht) kt[gt].push(tt), tt.facet.extensions && Nt(tt.facet.extensions, Br);
              else {
                let rt = tt.extension;
                if (!rt) throw new Error(`Unrecognized extension value in extension set (${tt}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                Nt(rt, gt)
              }
            }
            return Nt(tt, Br), kt.reduce(((tt, rt) => tt.concat(rt)))
          }(tt, rt, Nt)) xt instanceof Et ? kt.push(xt) : (St[xt.facet.id] || (St[xt.facet.id] = [])).push(xt);
        let gt = Object.create(null),
          Lt = [],
          Yt = [];
        for (let xt of kt) gt[xt.id] = Yt.length << 1, Yt.push((tt => xt.slot(tt)));
        let Dt = null === Bt || void 0 === Bt ? void 0 : Bt.config.facets;
        for (let xt in St) {
          let tt = St[xt],
            rt = tt[0].facet,
            kt = Dt && Dt[xt] || [];
          if (tt.every((tt => 0 == tt.type)))
            if (gt[rt.id] = Lt.length << 1 | 1, et(kt, tt)) Lt.push(Bt.facet(rt));
            else {
              let kt = rt.combine(tt.map((tt => tt.value)));
              Lt.push(Bt && rt.compare(kt, Bt.facet(rt)) ? Bt.facet(rt) : kt)
            }
          else {
            for (let rt of tt) 0 == rt.type ? (gt[rt.id] = Lt.length << 1 | 1, Lt.push(rt.value)) : (gt[rt.id] = Yt.length << 1, Yt.push((tt => rt.dynamicSlot(tt))));
            gt[rt.id] = Yt.length << 1, Yt.push((Bt => Gt(Bt, rt, tt)))
          }
        }
        let dt = Yt.map((tt => tt(gt)));
        return new Dr(tt, Nt, dt, gt, Lt, St)
      }
    }

    function dr(tt, rt) {
      if (1 & rt) return 2;
      let Bt = rt >> 1,
        kt = tt.status[Bt];
      if (4 == kt) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & kt) return kt;
      tt.status[Bt] = 4;
      let St = tt.computeSlot(tt, tt.config.dynamicSlots[Bt]);
      return tt.status[Bt] = 2 | St
    }

    function xr(tt, rt) {
      return 1 & rt ? tt.config.staticValues[rt >> 1] : tt.values[rt >> 1]
    }
    const nr = ot.define(),
      Ur = ot.define({
        combine: tt => tt.some((tt => tt)),
        static: !0
      }),
      Mr = ot.define({
        combine: tt => tt.length ? tt[0] : void 0,
        static: !0
      }),
      ir = ot.define(),
      Wr = ot.define(),
      fr = ot.define(),
      Kr = ot.define({
        combine: tt => !!tt.length && tt[0]
      });
    class Zr {
      constructor(tt, rt) {
        this.type = tt, this.value = rt
      }
      static define() {
        return new Xr
      }
    }
    class Xr {
      of(tt) {
        return new Zr(this, tt)
      }
    }
    class Qr {
      constructor(tt) {
        this.map = tt
      }
      of(tt) {
        return new wr(this, tt)
      }
    }
    class wr {
      constructor(tt, rt) {
        this.type = tt, this.value = rt
      }
      map(tt) {
        let rt = this.type.map(this.value, tt);
        return void 0 === rt ? void 0 : rt == this.value ? this : new wr(this.type, rt)
      }
      is(tt) {
        return this.type == tt
      }
      static define() {
        return new Qr((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (tt => tt))
      }
      static mapEffects(tt, rt) {
        if (!tt.length) return tt;
        let Bt = [];
        for (let kt of tt) {
          let tt = kt.map(rt);
          tt && Bt.push(tt)
        }
        return Bt
      }
    }
    wr.reconfigure = wr.define(), wr.appendConfig = wr.define();
    class hr {
      constructor(tt, rt, Bt, kt, St, Nt) {
        this.startState = tt, this.changes = rt, this.selection = Bt, this.effects = kt, this.annotations = St, this.scrollIntoView = Nt, this._doc = null, this._state = null, Bt && zt(Bt, rt.newLength), St.some((tt => tt.type == hr.time)) || (this.annotations = St.concat(hr.time.of(Date.now())))
      }
      static create(tt, rt, Bt, kt, St, Nt) {
        return new hr(tt, rt, Bt, kt, St, Nt)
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
      annotation(tt) {
        for (let rt of this.annotations)
          if (rt.type == tt) return rt.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(tt) {
        let rt = this.annotation(hr.userEvent);
        return !(!rt || !(rt == tt || rt.length > tt.length && rt.slice(0, tt.length) == tt && "." == rt[tt.length]))
      }
    }

    function Or(tt, rt) {
      let Bt = [];
      for (let kt = 0, St = 0;;) {
        let Nt, gt;
        if (kt < tt.length && (St == rt.length || rt[St] >= tt[kt])) Nt = tt[kt++], gt = tt[kt++];
        else {
          if (!(St < rt.length)) return Bt;
          Nt = rt[St++], gt = rt[St++]
        }!Bt.length || Bt[Bt.length - 1] < Nt ? Bt.push(Nt, gt) : Bt[Bt.length - 1] < gt && (Bt[Bt.length - 1] = gt)
      }
    }

    function jr(tt, rt, Bt) {
      var kt;
      let St, Nt, gt;
      return Bt ? (St = rt.changes, Nt = pt.empty(rt.changes.length), gt = tt.changes.compose(rt.changes)) : (St = rt.changes.map(tt.changes), Nt = tt.changes.mapDesc(rt.changes, !0), gt = tt.changes.compose(St)), {
        changes: gt,
        selection: rt.selection ? rt.selection.map(Nt) : null === (kt = tt.selection) || void 0 === kt ? void 0 : kt.map(St),
        effects: wr.mapEffects(tt.effects, St).concat(wr.mapEffects(rt.effects, Nt)),
        annotations: tt.annotations.length ? tt.annotations.concat(rt.annotations) : rt.annotations,
        scrollIntoView: tt.scrollIntoView || rt.scrollIntoView
      }
    }

    function Pr(tt, rt, Bt) {
      let kt = rt.selection,
        St = mr(rt.annotations);
      return rt.userEvent && (St = St.concat(hr.userEvent.of(rt.userEvent))), {
        changes: rt.changes instanceof pt ? rt.changes : pt.of(rt.changes || [], Bt, tt.facet(Mr)),
        selection: kt && (kt instanceof qt ? kt : qt.single(kt.anchor, kt.head)),
        effects: mr(rt.effects),
        annotations: St,
        scrollIntoView: !!rt.scrollIntoView
      }
    }

    function cr(tt, rt, Bt) {
      let kt = Pr(tt, rt.length ? rt[0] : {}, tt.doc.length);
      rt.length && !1 === rt[0].filter && (Bt = !1);
      for (let Nt = 1; Nt < rt.length; Nt++) {
        !1 === rt[Nt].filter && (Bt = !1);
        let St = !!rt[Nt].sequential;
        kt = jr(kt, Pr(tt, rt[Nt], St ? kt.changes.newLength : tt.doc.length), St)
      }
      let St = hr.create(tt, kt.changes, kt.selection, kt.effects, kt.annotations, kt.scrollIntoView);
      return function(tt) {
        let rt = tt.startState,
          Bt = rt.facet(fr),
          kt = tt;
        for (let St = Bt.length - 1; St >= 0; St--) {
          let Nt = Bt[St](tt);
          Nt && Object.keys(Nt).length && (kt = jr(kt, Pr(rt, Nt, tt.changes.newLength), !0))
        }
        return kt == tt ? tt : hr.create(rt, tt.changes, tt.selection, kt.effects, kt.annotations, kt.scrollIntoView)
      }(Bt ? function(tt) {
        let rt = tt.startState,
          Bt = !0;
        for (let St of rt.facet(ir)) {
          let rt = St(tt);
          if (!1 === rt) {
            Bt = !1;
            break
          }
          Array.isArray(rt) && (Bt = !0 === Bt ? rt : Or(Bt, rt))
        }
        if (!0 !== Bt) {
          let kt, St;
          if (!1 === Bt) St = tt.changes.invertedDesc, kt = pt.empty(rt.doc.length);
          else {
            let rt = tt.changes.filter(Bt);
            kt = rt.changes, St = rt.filtered.mapDesc(rt.changes).invertedDesc
          }
          tt = hr.create(rt, kt, tt.selection && tt.selection.map(St), wr.mapEffects(tt.effects, St), tt.annotations, tt.scrollIntoView)
        }
        let kt = rt.facet(Wr);
        for (let St = kt.length - 1; St >= 0; St--) {
          let Bt = kt[St](tt);
          tt = Bt instanceof hr ? Bt : Array.isArray(Bt) && 1 == Bt.length && Bt[0] instanceof hr ? Bt[0] : cr(rt, mr(Bt), !1)
        }
        return tt
      }(St) : St)
    }
    hr.time = Zr.define(), hr.userEvent = Zr.define(), hr.addToHistory = Zr.define(), hr.remote = Zr.define();
    const br = [];

    function mr(tt) {
      return null == tt ? br : Array.isArray(tt) ? tt : [tt]
    }
    var yr = function(tt) {
      return tt[tt.Word = 0] = "Word", tt[tt.Space = 1] = "Space", tt[tt.Other = 2] = "Other", tt
    }(yr || (yr = {}));
    const Fr = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let pr;
    try {
      pr = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (kB) {}

    function ar(tt) {
      return rt => {
        if (!/\S/.test(rt)) return yr.Space;
        if (function(tt) {
            if (pr) return pr.test(tt);
            for (let rt = 0; rt < tt.length; rt++) {
              let Bt = tt[rt];
              if (/\w/.test(Bt) || Bt > "\x80" && (Bt.toUpperCase() != Bt.toLowerCase() || Fr.test(Bt))) return !0
            }
            return !1
          }(rt)) return yr.Word;
        for (let Bt = 0; Bt < tt.length; Bt++)
          if (rt.indexOf(tt[Bt]) > -1) return yr.Word;
        return yr.Other
      }
    }
    class sr {
      constructor(tt, rt, Bt, kt, St, Nt) {
        this.config = tt, this.doc = rt, this.selection = Bt, this.values = kt, this.status = tt.statusTemplate.slice(), this.computeSlot = St, Nt && (Nt._state = this);
        for (let gt = 0; gt < this.config.dynamicSlots.length; gt++) dr(this, gt << 1);
        this.computeSlot = null
      }
      field(tt) {
        let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Bt = this.config.address[tt.id];
        if (null != Bt) return dr(this, Bt), xr(this, Bt);
        if (rt) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
        return cr(this, rt, !0)
      }
      applyTransaction(tt) {
        let rt, Bt = this.config,
          {
            base: kt,
            compartments: St
          } = Bt;
        for (let gt of tt.effects) gt.is(Lr.reconfigure) ? (Bt && (St = new Map, Bt.compartments.forEach(((tt, rt) => St.set(rt, tt))), Bt = null), St.set(gt.value.compartment, gt.value.extension)) : gt.is(wr.reconfigure) ? (Bt = null, kt = gt.value) : gt.is(wr.appendConfig) && (Bt = null, kt = mr(kt).concat(gt.value));
        if (Bt) rt = tt.startState.values.slice();
        else {
          Bt = Dr.resolve(kt, St, this), rt = new sr(Bt, this.doc, this.selection, Bt.dynamicSlots.map((() => null)), ((tt, rt) => rt.reconfigure(tt, this)), null).values
        }
        let Nt = tt.startState.facet(Ur) ? tt.newSelection : tt.newSelection.asSingle();
        new sr(Bt, tt.newDoc, Nt, rt, ((rt, Bt) => Bt.update(rt, tt)), tt)
      }
      replaceSelection(tt) {
        return "string" == typeof tt && (tt = this.toText(tt)), this.changeByRange((rt => ({
          changes: {
            from: rt.from,
            to: rt.to,
            insert: tt
          },
          range: qt.cursor(rt.from + tt.length)
        })))
      }
      changeByRange(tt) {
        let rt = this.selection,
          Bt = tt(rt.Kn[0]),
          kt = this.changes(Bt.changes),
          St = [Bt.range],
          Nt = mr(Bt.effects);
        for (let gt = 1; gt < rt.Kn.length; gt++) {
          let Bt = tt(rt.Kn[gt]),
            Lt = this.changes(Bt.changes),
            Yt = Lt.map(kt);
          for (let tt = 0; tt < gt; tt++) St[tt] = St[tt].map(Yt);
          let Dt = kt.mapDesc(Lt, !0);
          St.push(Bt.range.map(Dt)), kt = kt.compose(Yt), Nt = wr.mapEffects(Nt, Yt).concat(wr.mapEffects(mr(Bt.effects), Dt))
        }
        return {
          changes: kt,
          selection: qt.create(St, rt.mainIndex),
          effects: Nt
        }
      }
      changes() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return tt instanceof pt ? tt : pt.of(tt, this.doc.length, this.facet(sr.lineSeparator))
      }
      toText(tt) {
        return it.of(tt.split(this.facet(sr.lineSeparator) || mt))
      }
      sliceDoc() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(tt, rt, this.lineBreak)
      }
      facet(tt) {
        let rt = this.config.address[tt.id];
        return null == rt ? tt.default : (dr(this, rt), xr(this, rt))
      }
      toJSON(tt) {
        let rt = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (tt)
          for (let Bt in tt) {
            let kt = tt[Bt];
            kt instanceof Et && null != this.config.address[kt.id] && (rt[Bt] = kt.spec.toJSON(this.field(tt[Bt]), this))
          }
        return rt
      }
      static fromJSON(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Bt = arguments.length > 2 ? arguments[2] : void 0;
        if (!tt || "string" != typeof tt.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let kt = [];
        if (Bt)
          for (let St in Bt)
            if (Object.prototype.hasOwnProperty.call(tt, St)) {
              let rt = Bt[St],
                Nt = tt[St];
              kt.push(rt.init((tt => rt.spec.fromJSON(Nt, tt))))
            } return sr.create({
          doc: tt.doc,
          selection: qt.fromJSON(tt.selection),
          extensions: rt.extensions ? kt.concat([rt.extensions]) : kt
        })
      }
      static create() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          rt = Dr.resolve(tt.extensions || [], new Map),
          Bt = tt.doc instanceof it ? tt.doc : it.of((tt.doc || "").split(rt.staticFacet(sr.lineSeparator) || mt)),
          kt = tt.selection ? tt.selection instanceof qt ? tt.selection : qt.single(tt.selection.anchor, tt.selection.head) : qt.single(0);
        return zt(kt, Bt.length), rt.staticFacet(Ur) || (kt = kt.asSingle()), new sr(rt, Bt, kt, rt.dynamicSlots.map((() => null)), ((tt, rt) => rt.create(tt)), null)
      }
      get tabSize() {
        return this.facet(sr.tabSize)
      }
      get lineBreak() {
        return this.facet(sr.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(Kr)
      }
      phrase(tt) {
        for (var rt = arguments.length, Bt = new Array(rt > 1 ? rt - 1 : 0), kt = 1; kt < rt; kt++) Bt[kt - 1] = arguments[kt];
        for (let St of this.facet(sr.phrases))
          if (Object.prototype.hasOwnProperty.call(St, tt)) {
            tt = St[tt];
            break
          } return Bt.length && (tt = tt.replace(/\$(\$|\d*)/g, ((tt, rt) => {
          if ("$" == rt) return "$";
          let kt = +(rt || 1);
          return !kt || kt > Bt.length ? tt : Bt[kt - 1]
        }))), tt
      }
      languageDataAt(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          kt = [];
        for (let St of this.facet(nr))
          for (let Nt of St(this, rt, Bt)) Object.prototype.hasOwnProperty.call(Nt, tt) && kt.push(Nt[tt]);
        return kt
      }
      charCategorizer(tt) {
        let rt = this.languageDataAt("wordChars", tt);
        return ar(rt.length ? rt[0] : "")
      }
      wordAt(tt) {
        let {
          text: rt,
          from: Bt,
          length: kt
        } = this.doc.lineAt(tt), St = this.charCategorizer(tt), Nt = tt - Bt, gt = tt - Bt;
        for (; Nt > 0;) {
          let tt = jt(rt, Nt, !1);
          if (St(rt.slice(tt, Nt)) != yr.Word) break;
          Nt = tt
        }
        for (; gt < kt;) {
          let tt = jt(rt, gt);
          if (St(rt.slice(gt, tt)) != yr.Word) break;
          gt = tt
        }
        return Nt == gt ? null : qt.range(Nt + Bt, gt + Bt)
      }
    }

    function Cr(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        kt = {};
      for (let St of tt)
        for (let tt of Object.keys(St)) {
          let rt = St[tt],
            Nt = kt[tt];
          if (void 0 === Nt) kt[tt] = rt;
          else if (Nt === rt || void 0 === rt);
          else {
            if (!Object.hasOwnProperty.call(Bt, tt)) throw new Error("Config merge conflict for field " + tt);
            kt[tt] = Bt[tt](Nt, rt)
          }
        }
      for (let St in rt) void 0 === kt[St] && (kt[St] = rt[St]);
      return kt
    }
    sr.allowMultipleSelections = Ur, sr.tabSize = ot.define({
      combine: tt => tt.length ? tt[0] : 4
    }), sr.lineSeparator = Mr, sr.readOnly = Kr, sr.phrases = ot.define({
      compare(tt, rt) {
        let Bt = Object.keys(tt),
          kt = Object.keys(rt);
        return Bt.length == kt.length && Bt.every((Bt => tt[Bt] == rt[Bt]))
      }
    }), sr.languageData = nr, sr.changeFilter = ir, sr.transactionFilter = Wr, sr.transactionExtender = fr, Lr.reconfigure = wr.define();
    class Vr {
      eq(tt) {
        return this == tt
      }
      range(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        return ur.create(tt, rt, this)
      }
    }

    function Tr(tt, rt) {
      return tt == rt || tt.constructor == rt.constructor && tt.eq(rt)
    }
    Vr.prototype.startSide = Vr.prototype.endSide = 0, Vr.prototype.point = !1, Vr.prototype.mapMode = yt.TrackDel;
    class ur {
      constructor(tt, rt, Bt) {
        this.from = tt, this.to = rt, this.value = Bt
      }
      static create(tt, rt, Bt) {
        return new ur(tt, rt, Bt)
      }
    }

    function Jr(tt, rt) {
      return tt.from - rt.from || tt.value.startSide - rt.value.startSide
    }
    class Ar {
      constructor(tt, rt, Bt, kt) {
        this.from = tt, this.to = rt, this.value = Bt, this.maxPoint = kt
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          St = Bt ? this.to : this.from;
        for (let Nt = kt, gt = St.length;;) {
          if (Nt == gt) return Nt;
          let kt = Nt + gt >> 1,
            Lt = St[kt] - tt || (Bt ? this.value[kt].endSide : this.value[kt].startSide) - rt;
          if (kt == Nt) return Lt >= 0 ? Nt : gt;
          Lt >= 0 ? gt = kt : Nt = kt + 1
        }
      }
      between(tt, rt, Bt, kt) {
        for (let St = this.findIndex(rt, -1e9, !0), Nt = this.findIndex(Bt, 1e9, !1, St); St < Nt; St++)
          if (!1 === kt(this.from[St] + tt, this.to[St] + tt, this.value[St])) return !1
      }
      map(tt, rt) {
        let Bt = [],
          kt = [],
          St = [],
          Nt = -1,
          gt = -1;
        for (let Lt = 0; Lt < this.value.length; Lt++) {
          let Yt, Dt, dt = this.value[Lt],
            xt = this.from[Lt] + tt,
            nt = this.to[Lt] + tt;
          if (xt == nt) {
            let tt = rt.mapPos(xt, dt.startSide, dt.mapMode);
            if (null == tt) continue;
            if (Yt = Dt = tt, dt.startSide != dt.endSide && (Dt = rt.mapPos(xt, dt.endSide), Dt < Yt)) continue
          } else if (Yt = rt.mapPos(xt, dt.startSide), Dt = rt.mapPos(nt, dt.endSide), Yt > Dt || Yt == Dt && dt.startSide > 0 && dt.endSide <= 0) continue;
          (Dt - Yt || dt.endSide - dt.startSide) < 0 || (Nt < 0 && (Nt = Yt), dt.point && (gt = Math.max(gt, Dt - Yt)), Bt.push(dt), kt.push(Yt - Nt), St.push(Dt - Nt))
        }
        return {
          mapped: Bt.length ? new Ar(kt, St, Bt, gt) : null,
          pos: Nt
        }
      }
    }
    class qr {
      constructor(tt, rt, Bt, kt) {
        this.chunkPos = tt, this.chunk = rt, this.nextLayer = Bt, this.maxPoint = kt
      }
      static create(tt, rt, Bt, kt) {
        return new qr(tt, rt, Bt, kt)
      }
      get length() {
        let tt = this.chunk.length - 1;
        return tt < 0 ? 0 : Math.max(this.chunkEnd(tt), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let tt = this.nextLayer.size;
        for (let rt of this.chunk) tt += rt.value.length;
        return tt
      }
      chunkEnd(tt) {
        return this.chunkPos[tt] + this.chunk[tt].length
      }
      update(tt) {
        let {
          add: rt = [],
          sort: Bt = !1,
          filterFrom: kt = 0,
          filterTo: St = this.length
        } = tt, Nt = tt.filter;
        if (0 == rt.length && !Nt) return this;
        if (Bt && (rt = rt.slice().sort(Jr)), this.isEmpty) return rt.length ? qr.of(rt) : this;
        let gt = new or(this, null, -1).goto(0),
          Lt = 0,
          Yt = [],
          Dt = new zr;
        for (; gt.value || Lt < rt.length;)
          if (Lt < rt.length && (gt.from - rt[Lt].from || gt.startSide - rt[Lt].value.startSide) >= 0) {
            let tt = rt[Lt++];
            Dt.addInner(tt.from, tt.to, tt.value) || Yt.push(tt)
          } else 1 == gt.rangeIndex && gt.chunkIndex < this.chunk.length && (Lt == rt.length || this.chunkEnd(gt.chunkIndex) < rt[Lt].from) && (!Nt || kt > this.chunkEnd(gt.chunkIndex) || St < this.chunkPos[gt.chunkIndex]) && Dt.addChunk(this.chunkPos[gt.chunkIndex], this.chunk[gt.chunkIndex]) ? gt.nextChunk() : ((!Nt || kt > gt.to || St < gt.from || Nt(gt.from, gt.to, gt.value)) && (Dt.addInner(gt.from, gt.to, gt.value) || Yt.push(ur.create(gt.from, gt.to, gt.value))), gt.next());
        return Dt.finishInner(this.nextLayer.isEmpty && !Yt.length ? qr.empty : this.nextLayer.update({
          add: Yt,
          filter: Nt,
          filterFrom: kt,
          filterTo: St
        }))
      }
      map(tt) {
        if (tt.empty || this.isEmpty) return this;
        let rt = [],
          Bt = [],
          kt = -1;
        for (let Nt = 0; Nt < this.chunk.length; Nt++) {
          let St = this.chunkPos[Nt],
            gt = this.chunk[Nt],
            Lt = tt.touchesRange(St, St + gt.length);
          if (!1 === Lt) kt = Math.max(kt, gt.maxPoint), rt.push(gt), Bt.push(tt.mapPos(St));
          else if (!0 === Lt) {
            let {
              mapped: Nt,
              pos: Lt
            } = gt.map(St, tt);
            Nt && (kt = Math.max(kt, Nt.maxPoint), rt.push(Nt), Bt.push(Lt))
          }
        }
        let St = this.nextLayer.map(tt);
        return 0 == rt.length ? St : new qr(Bt, rt, St || qr.empty, kt)
      }
      between(tt, rt, Bt) {
        if (!this.isEmpty) {
          for (let kt = 0; kt < this.chunk.length; kt++) {
            let St = this.chunkPos[kt],
              Nt = this.chunk[kt];
            if (rt >= St && tt <= St + Nt.length && !1 === Nt.between(St, tt - St, rt - St, Bt)) return
          }
          this.nextLayer.between(tt, rt, Bt)
        }
      }
      iter() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return er.from([this]).goto(tt)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return er.from(tt).goto(rt)
      }
      static compare(tt, rt, Bt, kt) {
        let St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Nt = tt.filter((tt => tt.maxPoint > 0 || !tt.isEmpty && tt.maxPoint >= St)),
          gt = rt.filter((tt => tt.maxPoint > 0 || !tt.isEmpty && tt.maxPoint >= St)),
          Lt = lr(Nt, gt, Bt),
          Yt = new vr(Nt, Lt, St),
          Dt = new vr(gt, Lt, St);
        Bt.iterGaps(((tt, rt, Bt) => Ir(Yt, tt, Dt, rt, Bt, kt))), Bt.empty && 0 == Bt.length && Ir(Yt, 0, Dt, 0, 0, kt)
      }
      static eq(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kt = arguments.length > 3 ? arguments[3] : void 0;
        null == kt && (kt = 999999999);
        let St = tt.filter((tt => !tt.isEmpty && rt.indexOf(tt) < 0)),
          Nt = rt.filter((rt => !rt.isEmpty && tt.indexOf(rt) < 0));
        if (St.length != Nt.length) return !1;
        if (!St.length) return !0;
        let gt = lr(St, Nt),
          Lt = new vr(St, gt, 0).goto(Bt),
          Yt = new vr(Nt, gt, 0).goto(Bt);
        for (;;) {
          if (Lt.to != Yt.to || !Gr(Lt.active, Yt.active) || Lt.point && (!Yt.point || !Tr(Lt.point, Yt.point))) return !1;
          if (Lt.to > kt) return !0;
          Lt.next(), Yt.next()
        }
      }
      static spans(tt, rt, Bt, kt) {
        let St = new vr(tt, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(rt),
          Nt = rt,
          gt = St.openStart;
        for (;;) {
          let tt = Math.min(St.to, Bt);
          if (St.point) {
            let Bt = St.activeForPoint(St.to),
              Lt = St.pointFrom < rt ? Bt.length + 1 : St.point.startSide < 0 ? Bt.length : Math.min(Bt.length, gt);
            kt.point(Nt, tt, St.point, Bt, Lt, St.pointRank), gt = Math.min(St.openEnd(tt), Bt.length)
          } else tt > Nt && (kt.span(Nt, tt, St.active, gt), gt = St.openEnd(tt));
          if (St.to > Bt) return gt + (St.point && St.to > Bt ? 1 : 0);
          Nt = St.to, St.next()
        }
      }
      static of (tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Bt = new zr;
        for (let kt of tt instanceof ur ? [tt] : rt ? function(tt) {
            if (tt.length > 1)
              for (let rt = tt[0], Bt = 1; Bt < tt.length; Bt++) {
                let kt = tt[Bt];
                if (Jr(rt, kt) > 0) return tt.slice().sort(Jr);
                rt = kt
              }
            return tt
          }(tt) : tt) Bt.add(kt.from, kt.to, kt.value);
        return Bt.finish()
      }
      static join(tt) {
        if (!tt.length) return qr.empty;
        let rt = tt[tt.length - 1];
        for (let Bt = tt.length - 2; Bt >= 0; Bt--)
          for (let kt = tt[Bt]; kt != qr.empty; kt = kt.nextLayer) rt = new qr(kt.chunkPos, kt.chunk, rt, Math.max(kt.maxPoint, rt.maxPoint));
        return rt
      }
    }
    qr.empty = new qr([], [], null, -1), qr.empty.nextLayer = qr.empty;
    class zr {
      finishChunk(tt) {
        this.chunks.push(new Ar(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, tt && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(tt, rt, Bt) {
        this.addInner(tt, rt, Bt) || (this.nextLayer || (this.nextLayer = new zr)).add(tt, rt, Bt)
      }
      addInner(tt, rt, Bt) {
        let kt = tt - this.lastTo || Bt.startSide - this.last.endSide;
        if (kt <= 0 && (tt - this.lastFrom || Bt.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(kt < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = tt), this.from.push(tt - this.chunkStart), this.to.push(rt - this.chunkStart), this.last = Bt, this.lastFrom = tt, this.lastTo = rt, this.value.push(Bt), Bt.point && (this.maxPoint = Math.max(this.maxPoint, rt - tt)), !0)
      }
      addChunk(tt, rt) {
        if ((tt - this.lastTo || rt.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, rt.maxPoint), this.chunks.push(rt), this.chunkPos.push(tt);
        let Bt = rt.value.length - 1;
        return this.last = rt.value[Bt], this.lastFrom = rt.from[Bt] + tt, this.lastTo = rt.to[Bt] + tt, !0
      }
      finish() {
        return this.finishInner(qr.empty)
      }
      finishInner(tt) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return tt;
        let rt = qr.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(tt) : tt, this.setMaxPoint);
        return this.from = null, rt
      }
    }

    function lr(tt, rt, Bt) {
      let kt = new Map;
      for (let Nt of tt)
        for (let tt = 0; tt < Nt.chunk.length; tt++) Nt.chunk[tt].maxPoint <= 0 && kt.set(Nt.chunk[tt], Nt.chunkPos[tt]);
      let St = new Set;
      for (let Nt of rt)
        for (let tt = 0; tt < Nt.chunk.length; tt++) {
          let rt = kt.get(Nt.chunk[tt]);
          null == rt || (Bt ? Bt.mapPos(rt) : rt) != Nt.chunkPos[tt] || (null === Bt || void 0 === Bt ? void 0 : Bt.touchesRange(rt, rt + Nt.chunk[tt].length)) || St.add(Nt.chunk[tt])
        }
      return St
    }
    class or {
      constructor(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = tt, this.skip = rt, this.minPoint = Bt, this.rank = kt
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(tt, rt, !1), this
      }
      gotoInner(tt, rt, Bt) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let rt = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(rt) || this.layer.chunkEnd(this.chunkIndex) < tt || rt.maxPoint < this.minPoint)) break;
          this.chunkIndex++, Bt = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let kt = this.layer.chunk[this.chunkIndex].findIndex(tt - this.layer.chunkPos[this.chunkIndex], rt, !0);
          (!Bt || this.rangeIndex < kt) && this.setRangeIndex(kt)
        }
        this.next()
      }
      forward(tt, rt) {
        (this.to - tt || this.endSide - rt) < 0 && this.gotoInner(tt, rt, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let tt = this.layer.chunkPos[this.chunkIndex],
              rt = this.layer.chunk[this.chunkIndex],
              Bt = tt + rt.from[this.rangeIndex];
            if (this.from = Bt, this.to = tt + rt.to[this.rangeIndex], this.value = rt.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
          }
        }
      }
      setRangeIndex(tt) {
        if (tt == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = tt
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(tt) {
        return this.from - tt.from || this.startSide - tt.startSide || this.rank - tt.rank || this.to - tt.to || this.endSide - tt.endSide
      }
    }
    class er {
      constructor(tt) {
        this.heap = tt
      }
      static from(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          kt = [];
        for (let St = 0; St < tt.length; St++)
          for (let Nt = tt[St]; !Nt.isEmpty; Nt = Nt.nextLayer) Nt.maxPoint >= Bt && kt.push(new or(Nt, rt, Bt, St));
        return 1 == kt.length ? kt[0] : new er(kt)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let Bt of this.heap) Bt.goto(tt, rt);
        for (let Bt = this.heap.length >> 1; Bt >= 0; Bt--) Hr(this.heap, Bt);
        return this.next(), this
      }
      forward(tt, rt) {
        for (let Bt of this.heap) Bt.forward(tt, rt);
        for (let Bt = this.heap.length >> 1; Bt >= 0; Bt--) Hr(this.heap, Bt);
        (this.to - tt || this.value.endSide - rt) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let tt = this.heap[0];
          this.from = tt.from, this.to = tt.to, this.value = tt.value, this.rank = tt.rank, tt.value && tt.next(), Hr(this.heap, 0)
        }
      }
    }

    function Hr(tt, rt) {
      for (let Bt = tt[rt];;) {
        let kt = 1 + (rt << 1);
        if (kt >= tt.length) break;
        let St = tt[kt];
        if (kt + 1 < tt.length && St.compare(tt[kt + 1]) >= 0 && (St = tt[kt + 1], kt++), Bt.compare(St) < 0) break;
        tt[kt] = Bt, tt[rt] = St, rt = kt
      }
    }
    class vr {
      constructor(tt, rt, Bt) {
        this.minPoint = Bt, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = er.from(tt, rt, Bt)
      }
      goto(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(tt, rt), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = tt, this.endSide = rt, this.openStart = -1, this.next(), this
      }
      forward(tt, rt) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - tt || this.active[this.minActive].endSide - rt) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(tt, rt)
      }
      removeActive(tt) {
        Rr(this.active, tt), Rr(this.activeTo, tt), Rr(this.activeRank, tt), this.minActive = tB(this.active, this.activeTo)
      }
      addActive(tt) {
        let rt = 0,
          {
            value: Bt,
            to: kt,
            rank: St
          } = this.cursor;
        for (; rt < this.activeRank.length && (St - this.activeRank[rt] || kt - this.activeTo[rt]) > 0;) rt++;
        Er(this.active, rt, Bt), Er(this.activeTo, rt, kt), Er(this.activeRank, rt, St), tt && Er(tt, rt, this.cursor.from), this.minActive = tB(this.active, this.activeTo)
      }
      next() {
        let tt = this.to,
          rt = this.point;
        this.point = null;
        let Bt = this.openStart < 0 ? [] : null;
        for (;;) {
          let kt = this.minActive;
          if (kt > -1 && (this.activeTo[kt] - this.cursor.from || this.active[kt].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[kt] > tt) {
              this.to = this.activeTo[kt], this.endSide = this.active[kt].endSide;
              break
            }
            this.removeActive(kt), Bt && Rr(Bt, kt)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > tt) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let tt = this.cursor.value;
              if (tt.point) {
                if (!(rt && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = tt, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = tt.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(Bt), this.cursor.next()
            }
          }
        }
        if (Bt) {
          this.openStart = 0;
          for (let rt = Bt.length - 1; rt >= 0 && Bt[rt] < tt; rt--) this.openStart++
        }
      }
      activeForPoint(tt) {
        if (!this.active.length) return this.active;
        let rt = [];
        for (let Bt = this.active.length - 1; Bt >= 0 && !(this.activeRank[Bt] < this.pointRank); Bt--)(this.activeTo[Bt] > tt || this.activeTo[Bt] == tt && this.active[Bt].endSide >= this.point.endSide) && rt.push(this.active[Bt]);
        return rt.reverse()
      }
      openEnd(tt) {
        let rt = 0;
        for (let Bt = this.activeTo.length - 1; Bt >= 0 && this.activeTo[Bt] > tt; Bt--) rt++;
        return rt
      }
    }

    function Ir(tt, rt, Bt, kt, St, Nt) {
      tt.goto(rt), Bt.goto(kt);
      let gt = kt + St,
        Lt = kt,
        Yt = kt - rt,
        Dt = !!Nt.boundChange;
      for (let dt = !1;;) {
        let rt = tt.to + Yt - Bt.to,
          kt = rt || tt.endSide - Bt.endSide,
          St = kt < 0 ? tt.to + Yt : Bt.to,
          xt = Math.min(St, gt);
        if (tt.point || Bt.point ? (tt.point && Bt.point && Tr(tt.point, Bt.point) && Gr(tt.activeForPoint(tt.to), Bt.activeForPoint(Bt.to)) || Nt.comparePoint(Lt, xt, tt.point, Bt.point), dt = !1) : (dt && Nt.boundChange(Lt), xt > Lt && !Gr(tt.active, Bt.active) && Nt.compareRange(Lt, xt, tt.active, Bt.active), Dt && xt < gt && (rt || tt.openEnd(St) != Bt.openEnd(St)) && (dt = !0)), St > gt) break;
        Lt = St, kt <= 0 && tt.next(), kt >= 0 && Bt.next()
      }
    }

    function Gr(tt, rt) {
      if (tt.length != rt.length) return !1;
      for (let Bt = 0; Bt < tt.length; Bt++)
        if (tt[Bt] != rt[Bt] && !Tr(tt[Bt], rt[Bt])) return !1;
      return !0
    }

    function Rr(tt, rt) {
      for (let Bt = rt, kt = tt.length - 1; Bt < kt; Bt++) tt[Bt] = tt[Bt + 1];
      tt.pop()
    }

    function Er(tt, rt, Bt) {
      for (let kt = tt.length - 1; kt >= rt; kt--) tt[kt + 1] = tt[kt];
      tt[rt] = Bt
    }

    function tB(tt, rt) {
      let Bt = -1,
        kt = 1e9;
      for (let St = 0; St < rt.length; St++)(rt[St] - kt || tt[St].endSide - tt[Bt].endSide) < 0 && (Bt = St, kt = rt[St]);
      return Bt
    }

    function rB(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt.length,
        kt = 0;
      for (let St = 0; St < Bt && St < tt.length;) 9 == tt.charCodeAt(St) ? (kt += rt - kt % rt, St++) : (kt++, St = jt(tt, St));
      return kt
    }

    function BB(tt, rt, Bt, kt) {
      for (let St = 0, Nt = 0;;) {
        if (Nt >= rt) return St;
        if (St == tt.length) break;
        Nt += 9 == tt.charCodeAt(St) ? Bt - Nt % Bt : 1, St = jt(tt, St)
      }
      return !0 === kt ? -1 : tt.length
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);