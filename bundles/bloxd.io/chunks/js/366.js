export const id = 366;
export const ids = [366];
export const modules = {
  55085: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Px,
      f: () => fm,
      ChangeSet: () => hm,
      j: () => sx,
      m: () => lm,
      o: () => Ux,
      s: () => Wm,
      u: () => Gm,
      x: () => Ox,
      C: () => lx,
      B: () => Mx,
      G: () => wx,
      J: () => Ax,
      K: () => Hm,
      L: () => Vm,
      O: () => Zx,
      Q: () => Tm,
      U: () => dm,
      Y: () => Nx,
      $: () => xQ,
      bb: () => Sm,
      db: () => QQ,
      eb: () => rm
    });
    let am = [],
      Xm = [];

    function Om(mm) {
      if (mm < 768) return !1;
      for (let xm = 0, Qm = am.length;;) {
        let Om = xm + Qm >> 1;
        if (mm < am[Om]) Qm = Om;
        else {
          if (!(mm >= Xm[Om])) return !0;
          xm = Om + 1
        }
        if (xm == Qm) return !1
      }
    }

    function nm(mm) {
      return mm >= 127462 && mm <= 127487
    }(() => {
      let mm = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((mm => mm ? parseInt(mm, 36) : 1));
      for (let xm = 0, Qm = 0; xm < mm.length; xm++)(xm % 2 ? Xm : am).push(Qm += mm[xm])
    })();
    const gm = 8205;

    function Ym(mm, xm) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? cm : Km)(mm, xm, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function cm(mm, xm, Qm) {
      if (xm == mm.length) return xm;
      xm && em(mm.charCodeAt(xm)) && Fm(mm.charCodeAt(xm - 1)) && xm--;
      let am = ym(mm, xm);
      for (xm += bm(am); xm < mm.length;) {
        let Xm = ym(mm, xm);
        if (am == gm || Xm == gm || Qm && Om(Xm)) xm += bm(Xm), am = Xm;
        else {
          if (!nm(Xm)) break;
          {
            let Qm = 0,
              am = xm - 2;
            for (; am >= 0 && nm(ym(mm, am));) Qm++, am -= 2;
            if (Qm % 2 == 0) break;
            xm += 2
          }
        }
      }
      return xm
    }

    function Km(mm, xm, Qm) {
      for (; xm > 0;) {
        let am = cm(mm, xm - 2, Qm);
        if (am < xm) return am;
        xm--
      }
      return 0
    }

    function ym(mm, xm) {
      let Qm = mm.charCodeAt(xm);
      if (!Fm(Qm) || xm + 1 == mm.length) return Qm;
      let am = mm.charCodeAt(xm + 1);
      return em(am) ? am - 56320 + (Qm - 55296 << 10) + 65536 : Qm
    }

    function em(mm) {
      return mm >= 56320 && mm < 57344
    }

    function Fm(mm) {
      return mm >= 55296 && mm < 56320
    }

    function bm(mm) {
      return mm < 65536 ? 1 : 2
    }
    class Vm {
      lineAt(mm) {
        if (mm < 0 || mm > this.length) throw new RangeError(`Invalid position ${mm} in document of length ${this.length}`);
        return this.lineInner(mm, !1, 1, 0)
      }
      line(mm) {
        if (mm < 1 || mm > this.lines) throw new RangeError(`Invalid line number ${mm} in ${this.lines}-line document`);
        return this.lineInner(mm, !0, 1, 0)
      }
      replace(mm, xm, Qm) {
        [mm, xm] = om(this, mm, xm);
        let am = [];
        return this.decompose(0, mm, am, 2), Qm.length && Qm.decompose(0, Qm.length, am, 3), this.decompose(xm, this.length, am, 1), um.from(am, this.length - (xm - mm) + Qm.length)
      }
      append(mm) {
        return this.replace(this.length, this.length, mm)
      }
      slice(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [mm, xm] = om(this, mm, xm);
        let Qm = [];
        return this.decompose(mm, xm, Qm, 0), um.from(Qm, xm - mm)
      }
      eq(mm) {
        if (mm == this) return !0;
        if (mm.length != this.length || mm.lines != this.lines) return !1;
        let xm = this.scanIdentical(mm, 1),
          Qm = this.length - this.scanIdentical(mm, -1),
          am = new Jm(this),
          Xm = new Jm(mm);
        for (let Om = xm, nm = xm;;) {
          if (am.next(Om), Xm.next(Om), Om = 0, am.lineBreak != Xm.lineBreak || am.done != Xm.done || am.value != Xm.value) return !1;
          if (nm += am.value.length, am.done || nm >= Qm) return !0
        }
      }
      iter() {
        return new Jm(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new Am(this, mm, xm)
      }
      iterLines(mm, xm) {
        let Qm;
        if (null == mm) Qm = this.iter();
        else {
          null == xm && (xm = this.lines + 1);
          let am = this.line(mm).from;
          Qm = this.iterRange(am, Math.max(am, xm == this.lines + 1 ? this.length : xm <= 1 ? 0 : this.line(xm - 1).to))
        }
        return new Zm(Qm)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let mm = [];
        return this.flatten(mm), mm
      }
      constructor() {}
      static of (mm) {
        if (0 == mm.length) throw new RangeError("A document must have at least one line");
        return 1 != mm.length || mm[0] ? mm.length <= 32 ? new Dm(mm) : um.from(Dm.split(mm, [])) : Vm.empty
      }
    }
    class Dm extends Vm {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(mm) {
          let xm = -1;
          for (let Qm of mm) xm += Qm.length + 1;
          return xm
        }(mm);
        super(), this.text = mm, this.length = xm
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(mm, xm, Qm, am) {
        for (let Xm = 0;; Xm++) {
          let Om = this.text[Xm],
            nm = am + Om.length;
          if ((xm ? Qm : nm) >= mm) return new km(am, nm, Qm, Om);
          am = nm + 1, Qm++
        }
      }
      decompose(mm, xm, Qm, am) {
        let Xm = mm <= 0 && xm >= this.length ? this : new Dm(tm(this.text, mm, xm), Math.min(xm, this.length) - Math.max(0, mm));
        if (1 & am) {
          let mm = Qm.pop(),
            xm = Pm(Xm.text, mm.text.slice(), 0, Xm.length);
          if (xm.length <= 32) Qm.push(new Dm(xm, mm.length + Xm.length));
          else {
            let mm = xm.length >> 1;
            Qm.push(new Dm(xm.slice(0, mm)), new Dm(xm.slice(mm)))
          }
        } else Qm.push(Xm)
      }
      replace(mm, xm, Qm) {
        if (!(Qm instanceof Dm)) return super.replace(mm, xm, Qm);
        [mm, xm] = om(this, mm, xm);
        let am = Pm(this.text, Pm(Qm.text, tm(this.text, 0, mm)), xm),
          Xm = this.length + Qm.length - (xm - mm);
        return am.length <= 32 ? new Dm(am, Xm) : um.from(Dm.split(am, []), Xm)
      }
      sliceString(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [mm, xm] = om(this, mm, xm);
        let am = "";
        for (let Xm = 0, Om = 0; Xm <= xm && Om < this.text.length; Om++) {
          let nm = this.text[Om],
            gm = Xm + nm.length;
          Xm > mm && Om && (am += Qm), mm < gm && xm > Xm && (am += nm.slice(Math.max(0, mm - Xm), xm - Xm)), Xm = gm + 1
        }
        return am
      }
      flatten(mm) {
        for (let xm of this.text) mm.push(xm)
      }
      scanIdentical() {
        return 0
      }
      static split(mm, xm) {
        let Qm = [],
          am = -1;
        for (let Xm of mm) Qm.push(Xm), am += Xm.length + 1, 32 == Qm.length && (xm.push(new Dm(Qm, am)), Qm = [], am = -1);
        return am > -1 && xm.push(new Dm(Qm, am)), xm
      }
    }
    class um extends Vm {
      constructor(mm, xm) {
        super(), this.children = mm, this.length = xm, this.lines = 0;
        for (let Qm of mm) this.lines += Qm.lines
      }
      lineInner(mm, xm, Qm, am) {
        for (let Xm = 0;; Xm++) {
          let Om = this.children[Xm],
            nm = am + Om.length,
            gm = Qm + Om.lines - 1;
          if ((xm ? gm : nm) >= mm) return Om.lineInner(mm, xm, Qm, am);
          am = nm + 1, Qm = gm + 1
        }
      }
      decompose(mm, xm, Qm, am) {
        for (let Xm = 0, Om = 0; Om <= xm && Xm < this.children.length; Xm++) {
          let nm = this.children[Xm],
            gm = Om + nm.length;
          if (mm <= gm && xm >= Om) {
            let Xm = am & ((Om <= mm ? 1 : 0) | (gm >= xm ? 2 : 0));
            Om >= mm && gm <= xm && !Xm ? Qm.push(nm) : nm.decompose(mm - Om, xm - Om, Qm, Xm)
          }
          Om = gm + 1
        }
      }
      replace(mm, xm, Qm) {
        if ([mm, xm] = om(this, mm, xm), Qm.lines < this.lines)
          for (let am = 0, Xm = 0; am < this.children.length; am++) {
            let Om = this.children[am],
              nm = Xm + Om.length;
            if (mm >= Xm && xm <= nm) {
              let gm = Om.replace(mm - Xm, xm - Xm, Qm),
                Ym = this.lines - Om.lines + gm.lines;
              if (gm.lines < Ym >> 4 && gm.lines > Ym >> 6) {
                let Xm = this.children.slice();
                return Xm[am] = gm, new um(Xm, this.length - (xm - mm) + Qm.length)
              }
              return super.replace(Xm, nm, gm)
            }
            Xm = nm + 1
          }
        return super.replace(mm, xm, Qm)
      }
      sliceString(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [mm, xm] = om(this, mm, xm);
        let am = "";
        for (let Xm = 0, Om = 0; Xm < this.children.length && Om <= xm; Xm++) {
          let nm = this.children[Xm],
            gm = Om + nm.length;
          Om > mm && Xm && (am += Qm), mm < gm && xm > Om && (am += nm.sliceString(mm - Om, xm - Om, Qm)), Om = gm + 1
        }
        return am
      }
      flatten(mm) {
        for (let xm of this.children) xm.flatten(mm)
      }
      scanIdentical(mm, xm) {
        if (!(mm instanceof um)) return 0;
        let Qm = 0,
          [am, Xm, Om, nm] = xm > 0 ? [0, 0, this.children.length, mm.children.length] : [this.children.length - 1, mm.children.length - 1, -1, -1];
        for (;; am += xm, Xm += xm) {
          if (am == Om || Xm == nm) return Qm;
          let gm = this.children[am],
            Ym = mm.children[Xm];
          if (gm != Ym) return Qm + gm.scanIdentical(Ym, xm);
          Qm += gm.length + 1
        }
      }
      static from(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm.reduce(((mm, xm) => mm + xm.length + 1), -1),
          Qm = 0;
        for (let em of mm) Qm += em.lines;
        if (Qm < 32) {
          let Qm = [];
          for (let xm of mm) xm.flatten(Qm);
          return new Dm(Qm, xm)
        }
        let am = Math.max(32, Qm >> 5),
          Xm = am << 1,
          Om = am >> 1,
          nm = [],
          gm = 0,
          Ym = -1,
          cm = [];

        function Km(mm) {
          let xm;
          if (mm.lines > Xm && mm instanceof um)
            for (let Qm of mm.children) Km(Qm);
          else mm.lines > Om && (gm > Om || !gm) ? (ym(), nm.push(mm)) : mm instanceof Dm && gm && (xm = cm[cm.length - 1]) instanceof Dm && mm.lines + xm.lines <= 32 ? (gm += mm.lines, Ym += mm.length + 1, cm[cm.length - 1] = new Dm(xm.text.concat(mm.text), xm.length + 1 + mm.length)) : (gm + mm.lines > am && ym(), gm += mm.lines, Ym += mm.length + 1, cm.push(mm))
        }

        function ym() {
          0 != gm && (nm.push(1 == cm.length ? cm[0] : um.from(cm, Ym)), Ym = -1, gm = cm.length = 0)
        }
        for (let em of mm) Km(em);
        return ym(), 1 == nm.length ? nm[0] : new um(nm, xm)
      }
    }

    function Pm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let Xm = 0, Om = 0, nm = !0; Om < mm.length && Xm <= am; Om++) {
        let gm = mm[Om],
          Ym = Xm + gm.length;
        Ym >= Qm && (Ym > am && (gm = gm.slice(0, am - Xm)), Xm < Qm && (gm = gm.slice(Qm - Xm)), nm ? (xm[xm.length - 1] += gm, nm = !1) : xm.push(gm)), Xm = Ym + 1
      }
      return xm
    }

    function tm(mm, xm, Qm) {
      return Pm(mm, [""], xm, Qm)
    }
    Vm.empty = new Dm([""], 0);
    class Jm {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = xm, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [mm], this.offsets = [xm > 0 ? 1 : (mm instanceof Dm ? mm.text.length : mm.children.length) << 1]
      }
      nextInner(mm, xm) {
        for (this.done = this.lineBreak = !1;;) {
          let Qm = this.nodes.length - 1,
            am = this.nodes[Qm],
            Xm = this.offsets[Qm],
            Om = Xm >> 1,
            nm = am instanceof Dm ? am.text.length : am.children.length;
          if (Om == (xm > 0 ? nm : 0)) {
            if (0 == Qm) return this.done = !0, this.value = "", this;
            xm > 0 && this.offsets[Qm - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & Xm) == (xm > 0 ? 0 : 1)) {
            if (this.offsets[Qm] += xm, 0 == mm) return this.lineBreak = !0, this.value = "\n", this;
            mm--
          } else if (am instanceof Dm) {
            let Xm = am.text[Om + (xm < 0 ? -1 : 0)];
            if (this.offsets[Qm] += xm, Xm.length > Math.max(0, mm)) return this.value = 0 == mm ? Xm : xm > 0 ? Xm.slice(mm) : Xm.slice(0, Xm.length - mm), this;
            mm -= Xm.length
          } else {
            let Xm = am.children[Om + (xm < 0 ? -1 : 0)];
            mm > Xm.length ? (mm -= Xm.length, this.offsets[Qm] += xm) : (xm < 0 && this.offsets[Qm]--, this.nodes.push(Xm), this.offsets.push(xm > 0 ? 1 : (Xm instanceof Dm ? Xm.text.length : Xm.children.length) << 1))
          }
        }
      }
      next() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return mm < 0 && (this.nextInner(-mm, -this.dir), mm = this.value.length), this.nextInner(mm, this.dir)
      }
    }
    class Am {
      constructor(mm, xm, Qm) {
        this.value = "", this.done = !1, this.cursor = new Jm(mm, xm > Qm ? -1 : 1), this.pos = xm > Qm ? mm.length : 0, this.from = Math.min(xm, Qm), this.to = Math.max(xm, Qm)
      }
      nextInner(mm, xm) {
        if (xm < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        mm += Math.max(0, xm < 0 ? this.pos - this.to : this.from - this.pos);
        let Qm = xm < 0 ? this.pos - this.from : this.to - this.pos;
        mm > Qm && (mm = Qm), Qm -= mm;
        let {
          value: am
        } = this.cursor.next(mm);
        return this.pos += (am.length + mm) * xm, this.value = am.length <= Qm ? am : xm < 0 ? am.slice(am.length - Qm) : am.slice(0, Qm), this.done = !this.value, this
      }
      next() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return mm < 0 ? mm = Math.max(mm, this.from - this.pos) : mm > 0 && (mm = Math.min(mm, this.to - this.pos)), this.nextInner(mm, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class Zm {
      constructor(mm) {
        this.inner = mm, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: xm,
            lineBreak: Qm,
            value: am
          } = this.inner.next(mm);
        return xm && this.afterBreak ? (this.value = "", this.afterBreak = !1) : xm ? (this.done = !0, this.value = "") : Qm ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = am, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (Vm.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, Jm.prototype[Symbol.iterator] = Am.prototype[Symbol.iterator] = Zm.prototype[Symbol.iterator] = function() {
      return this
    });
    class km {
      constructor(mm, xm, Qm, am) {
        this.from = mm, this.to = xm, this.number = Qm, this.text = am
      }
      get length() {
        return this.to - this.from
      }
    }

    function om(mm, xm, Qm) {
      return [xm = Math.max(0, Math.min(mm.length, xm)), Math.max(xm, Math.min(mm.length, Qm))]
    }

    function Sm(mm, xm) {
      return Ym(mm, xm, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Tm(mm, xm) {
      let Qm = mm.charCodeAt(xm);
      if (!((am = Qm) >= 55296 && am < 56320) || xm + 1 == mm.length) return Qm;
      var am;
      let Xm = mm.charCodeAt(xm + 1);
      return function(mm) {
        return mm >= 56320 && mm < 57344
      }(Xm) ? Xm - 56320 + (Qm - 55296 << 10) + 65536 : Qm
    }

    function rm(mm) {
      return mm <= 65535 ? String.fromCharCode(mm) : (mm -= 65536, String.fromCharCode(55296 + (mm >> 10), 56320 + (1023 & mm)))
    }

    function dm(mm) {
      return mm < 65536 ? 1 : 2
    }
    const sm = /\r\n?|\n/;
    var Gm = function(mm) {
      return mm[mm.Simple = 0] = "Simple", mm[mm.TrackDel = 1] = "TrackDel", mm[mm.TrackBefore = 2] = "TrackBefore", mm[mm.TrackAfter = 3] = "TrackAfter", mm
    }(Gm || (Gm = {}));
    class fm {
      constructor(mm) {
        this.sections = mm
      }
      get length() {
        let mm = 0;
        for (let xm = 0; xm < this.sections.length; xm += 2) mm += this.sections[xm];
        return mm
      }
      get newLength() {
        let mm = 0;
        for (let xm = 0; xm < this.sections.length; xm += 2) {
          let Qm = this.sections[xm + 1];
          mm += Qm < 0 ? this.sections[xm] : Qm
        }
        return mm
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(mm) {
        for (let xm = 0, Qm = 0, am = 0; xm < this.sections.length;) {
          let Xm = this.sections[xm++],
            Om = this.sections[xm++];
          Om < 0 ? (mm(Qm, am, Xm), am += Xm) : am += Om, Qm += Xm
        }
      }
      iterChangedRanges(mm) {
        wm(this, mm, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let mm = [];
        for (let xm = 0; xm < this.sections.length;) {
          let Qm = this.sections[xm++],
            am = this.sections[xm++];
          am < 0 ? mm.push(Qm, am) : mm.push(am, Qm)
        }
        return new fm(mm)
      }
      composeDesc(mm) {
        return this.empty ? mm : mm.empty ? this : Em(this, mm)
      }
      mapDesc(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return mm.empty ? this : Im(this, mm, xm)
      }
      mapPos(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Gm.Simple,
          am = 0,
          Xm = 0;
        for (let Om = 0; Om < this.sections.length;) {
          let nm = this.sections[Om++],
            gm = this.sections[Om++],
            Ym = am + nm;
          if (gm < 0) {
            if (Ym > mm) return Xm + (mm - am);
            Xm += nm
          } else {
            if (Qm != Gm.Simple && Ym >= mm && (Qm == Gm.TrackDel && am < mm && Ym > mm || Qm == Gm.TrackBefore && am < mm || Qm == Gm.TrackAfter && Ym > mm)) return null;
            if (Ym > mm || Ym == mm && xm < 0 && !nm) return mm == am || xm < 0 ? Xm : Xm + gm;
            Xm += gm
          }
          am = Ym
        }
        if (mm > am) throw new RangeError(`Position ${mm} is out of range for changeset of length ${am}`);
        return Xm
      }
      touchesRange(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
        for (let Qm = 0, am = 0; Qm < this.sections.length && am <= xm;) {
          let Xm = am + this.sections[Qm++];
          if (this.sections[Qm++] >= 0 && am <= xm && Xm >= mm) return !(am < mm && Xm > xm) || "cover";
          am = Xm
        }
        return !1
      }
      toString() {
        let mm = "";
        for (let xm = 0; xm < this.sections.length;) {
          let Qm = this.sections[xm++],
            am = this.sections[xm++];
          mm += (mm ? " " : "") + Qm + (am >= 0 ? ":" + am : "")
        }
        return mm
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(mm) {
        if (!Array.isArray(mm) || mm.length % 2 || mm.some((mm => "number" != typeof mm))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new fm(mm)
      }
      static create(mm) {
        return new fm(mm)
      }
    }
    class hm extends fm {
      constructor(mm, xm) {
        super(mm), this.inserted = xm
      }
      apply(mm) {
        if (this.length != mm.length) throw new RangeError("Applying change set to a document with the wrong length");
        return wm(this, ((xm, Qm, am, Xm, Om) => mm = mm.replace(am, am + (Qm - xm), Om)), !1), mm
      }
      mapDesc(mm) {
        return Im(this, mm, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(mm) {
        let xm = this.sections.slice(),
          Qm = [];
        for (let am = 0, Xm = 0; am < xm.length; am += 2) {
          let Om = xm[am],
            nm = xm[am + 1];
          if (nm >= 0) {
            xm[am] = nm, xm[am + 1] = Om;
            let gm = am >> 1;
            for (; Qm.length < gm;) Qm.push(Vm.empty);
            Qm.push(Om ? mm.slice(Xm, Xm + Om) : Vm.empty)
          }
          Xm += Om
        }
        return new hm(xm, Qm)
      }
      compose(mm) {
        return this.empty ? mm : mm.empty ? this : Em(this, mm, !0)
      }
      map(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return mm.empty ? this : Im(this, mm, xm, !0)
      }
      iterChanges(mm) {
        wm(this, mm, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return fm.create(this.sections)
      }
      filter(mm) {
        let xm = [],
          Qm = [],
          am = [],
          Xm = new Bm(this);
        mm: for (let Om = 0, nm = 0;;) {
          let gm = Om == mm.length ? 1e9 : mm[Om++];
          for (; nm < gm || nm == gm && 0 == Xm.len;) {
            if (Xm.done) break mm;
            let mm = Math.min(Xm.len, gm - nm);
            Um(am, mm, -1);
            let Om = -1 == Xm.ins ? -1 : 0 == Xm.off ? Xm.ins : 0;
            Um(xm, mm, Om), Om > 0 && Nm(Qm, xm, Xm.text), Xm.forward(mm), nm += mm
          }
          let Ym = mm[Om++];
          for (; nm < Ym;) {
            if (Xm.done) break mm;
            let mm = Math.min(Xm.len, Ym - nm);
            Um(xm, mm, -1), Um(am, mm, -1 == Xm.ins ? -1 : 0 == Xm.off ? Xm.ins : 0), Xm.forward(mm), nm += mm
          }
        }
        return {
          changes: new hm(xm, Qm),
          filtered: fm.create(am)
        }
      }
      toJSON() {
        let mm = [];
        for (let xm = 0; xm < this.sections.length; xm += 2) {
          let Qm = this.sections[xm],
            am = this.sections[xm + 1];
          am < 0 ? mm.push(Qm) : 0 == am ? mm.push([Qm]) : mm.push([Qm].concat(this.inserted[xm >> 1].toJSON()))
        }
        return mm
      }
      static of (mm, xm, Qm) {
        let am = [],
          Xm = [],
          Om = 0,
          nm = null;

        function gm() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !am.length) return;
          Om < xm && Um(am, xm - Om, -1);
          let mm = new hm(am, Xm);
          nm = nm ? nm.compose(mm.map(nm)) : mm, am = [], Xm = [], Om = 0
        }
        return function mm(Ym) {
          if (Array.isArray(Ym))
            for (let xm of Ym) mm(xm);
          else if (Ym instanceof hm) {
            if (Ym.length != xm) throw new RangeError(`Mismatched change set length (got ${Ym.length}, expected ${xm})`);
            gm(), nm = nm ? nm.compose(Ym.map(nm)) : Ym
          } else {
            let {
              from: mm,
              to: nm = mm,
              insert: cm
            } = Ym;
            if (mm > nm || mm < 0 || nm > xm) throw new RangeError(`Invalid change range ${mm} to ${nm} (in doc of length ${xm})`);
            let Km = cm ? "string" == typeof cm ? Vm.of(cm.split(Qm || sm)) : cm : Vm.empty,
              ym = Km.length;
            if (mm == nm && 0 == ym) return;
            mm < Om && gm(), mm > Om && Um(am, mm - Om, -1), Um(am, nm - mm, ym), Nm(Xm, am, Km), Om = nm
          }
        }(mm), gm(!nm), nm
      }
      static empty(mm) {
        return new hm(mm ? [mm, -1] : [], [])
      }
      static fromJSON(mm) {
        if (!Array.isArray(mm)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let xm = [],
          Qm = [];
        for (let am = 0; am < mm.length; am++) {
          let Xm = mm[am];
          if ("number" == typeof Xm) xm.push(Xm, -1);
          else {
            if (!Array.isArray(Xm) || "number" != typeof Xm[0] || Xm.some(((mm, xm) => xm && "string" != typeof mm))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == Xm.length) xm.push(Xm[0], 0);
            else {
              for (; Qm.length < am;) Qm.push(Vm.empty);
              Qm[am] = Vm.of(Xm.slice(1)), xm.push(Xm[0], Qm[am].length)
            }
          }
        }
        return new hm(xm, Qm)
      }
      static createSet(mm, xm) {
        return new hm(mm, xm)
      }
    }

    function Um(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == xm && Qm <= 0) return;
      let Xm = mm.length - 2;
      Xm >= 0 && Qm <= 0 && Qm == mm[Xm + 1] ? mm[Xm] += xm : Xm >= 0 && 0 == xm && 0 == mm[Xm] ? mm[Xm + 1] += Qm : am ? (mm[Xm] += xm, mm[Xm + 1] += Qm) : mm.push(xm, Qm)
    }

    function Nm(mm, xm, Qm) {
      if (0 == Qm.length) return;
      let am = xm.length - 2 >> 1;
      if (am < mm.length) mm[mm.length - 1] = mm[mm.length - 1].append(Qm);
      else {
        for (; mm.length < am;) mm.push(Vm.empty);
        mm.push(Qm)
      }
    }

    function wm(mm, xm, Qm) {
      let am = mm.inserted;
      for (let Xm = 0, Om = 0, nm = 0; nm < mm.sections.length;) {
        let gm = mm.sections[nm++],
          Ym = mm.sections[nm++];
        if (Ym < 0) Xm += gm, Om += gm;
        else {
          let cm = Xm,
            Km = Om,
            ym = Vm.empty;
          for (; cm += gm, Km += Ym, Ym && am && (ym = ym.append(am[nm - 2 >> 1])), !(Qm || nm == mm.sections.length || mm.sections[nm + 1] < 0);) gm = mm.sections[nm++], Ym = mm.sections[nm++];
          xm(Xm, cm, Om, Km, ym), Xm = cm, Om = Km
        }
      }
    }

    function Im(mm, xm, Qm) {
      let am = [],
        Xm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        Om = new Bm(mm),
        nm = new Bm(xm),
        gm = 0;
      for (let Ym = -1;;) {
        if (++gm > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (Om.done && nm.len || nm.done && Om.len) throw new Error("Mismatched change set lengths");
        if (-1 == Om.ins && -1 == nm.ins) {
          let mm = Math.min(Om.len, nm.len);
          Um(am, mm, -1), Om.forward(mm), nm.forward(mm)
        } else if (nm.ins >= 0 && (Om.ins < 0 || Ym == Om.i || 0 == Om.off && (nm.len < Om.len || nm.len == Om.len && !Qm))) {
          let mm = nm.len;
          for (Um(am, nm.ins, -1); mm;) {
            if (++gm > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let xm = Math.min(Om.len, mm);
            Om.ins >= 0 && Ym < Om.i && Om.len <= xm && (Um(am, 0, Om.ins), Xm && Nm(Xm, am, Om.text), Ym = Om.i), Om.forward(xm), mm -= xm
          }
          nm.next()
        } else {
          if (!(Om.ins >= 0)) {
            if (Om.done && nm.done) return Xm ? hm.createSet(am, Xm) : fm.create(am);
            throw new Error("Mismatched change set lengths")
          } {
            let mm = 0,
              xm = Om.len;
            for (; xm;) {
              if (++gm > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == nm.ins) {
                let Qm = Math.min(xm, nm.len);
                mm += Qm, xm -= Qm, nm.forward(Qm)
              } else {
                if (!(0 == nm.ins && nm.len < xm)) break;
                xm -= nm.len, nm.next()
              }
            }
            Um(am, mm, Ym < Om.i ? Om.ins : 0), Xm && Ym < Om.i && Nm(Xm, am, Om.text), Ym = Om.i, Om.forward(Om.len - xm)
          }
        }
      }
    }

    function Em(mm, xm) {
      let Qm = [],
        am = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        Xm = new Bm(mm),
        Om = new Bm(xm),
        nm = 0;
      for (let gm = !1;;) {
        if (++nm > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (Xm.done && Om.done) return am ? hm.createSet(Qm, am) : fm.create(Qm);
        if (0 == Xm.ins) Um(Qm, Xm.len, 0, gm), Xm.next();
        else if (0 != Om.len || Om.done) {
          if (Xm.done || Om.done) throw new Error("Mismatched change set lengths");
          {
            let mm = Math.min(Xm.len2, Om.len),
              xm = Qm.length;
            if (-1 == Xm.ins) {
              let xm = -1 == Om.ins ? -1 : Om.off ? 0 : Om.ins;
              Um(Qm, mm, xm, gm), am && xm && Nm(am, Qm, Om.text)
            } else - 1 == Om.ins ? (Um(Qm, Xm.off ? 0 : Xm.len, mm, gm), am && Nm(am, Qm, Xm.textBit(mm))) : (Um(Qm, Xm.off ? 0 : Xm.len, Om.off ? 0 : Om.ins, gm), am && !Om.off && Nm(am, Qm, Om.text));
            gm = (Xm.ins > mm || Om.ins >= 0 && Om.len > mm) && (gm || Qm.length > xm), Xm.forward2(mm), Om.forward(mm)
          }
        } else Um(Qm, 0, Om.ins, gm), am && Nm(am, Qm, Om.text), Om.next()
      }
    }
    class Bm {
      constructor(mm) {
        this.set = mm, this.i = 0, this.next()
      }
      next() {
        let {
          sections: mm
        } = this.set;
        this.i < mm.length ? (this.len = mm[this.i++], this.ins = mm[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: mm
        } = this.set, xm = this.i - 2 >> 1;
        return xm >= mm.length ? Vm.empty : mm[xm]
      }
      textBit(mm) {
        let {
          inserted: xm
        } = this.set, Qm = this.i - 2 >> 1;
        return Qm >= xm.length && !mm ? Vm.empty : xm[Qm].slice(this.off, null == mm ? void 0 : this.off + mm)
      }
      forward(mm) {
        mm == this.len ? this.next() : (this.len -= mm, this.off += mm)
      }
      forward2(mm) {
        -1 == this.ins ? this.forward(mm) : mm == this.ins ? this.next() : (this.ins -= mm, this.off += mm)
      }
    }
    class pm {
      constructor(mm, xm, Qm) {
        this.from = mm, this.to = xm, this.flags = Qm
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
        let mm = 7 & this.flags;
        return 7 == mm ? null : mm
      }
      get goalColumn() {
        let mm = this.flags >> 6;
        return 16777215 == mm ? void 0 : mm
      }
      map(mm) {
        let xm, Qm, am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? xm = Qm = mm.mapPos(this.from, am) : (xm = mm.mapPos(this.from, 1), Qm = mm.mapPos(this.to, -1)), xm == this.from && Qm == this.to ? this : new pm(xm, Qm, this.flags)
      }
      extend(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm,
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (mm <= this.anchor && xm >= this.anchor) return lm.range(mm, xm, void 0, void 0, Qm);
        let am = Math.abs(mm - this.anchor) > Math.abs(xm - this.anchor) ? mm : xm;
        return lm.range(this.anchor, am, void 0, void 0, Qm)
      }
      eq(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == mm.anchor && this.head == mm.head && this.goalColumn == mm.goalColumn && (!xm || !this.empty || this.assoc == mm.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(mm) {
        if (!mm || "number" != typeof mm.anchor || "number" != typeof mm.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return lm.range(mm.anchor, mm.head)
      }
      static create(mm, xm, Qm) {
        return new pm(mm, xm, Qm)
      }
    }
    class lm {
      constructor(mm, xm) {
        this.iy = mm, this.mainIndex = xm
      }
      map(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return mm.empty ? this : lm.create(this.iy.map((Qm => Qm.map(mm, xm))), this.mainIndex)
      }
      eq(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.iy.length != mm.iy.length || this.mainIndex != mm.mainIndex) return !1;
        for (let Qm = 0; Qm < this.iy.length; Qm++)
          if (!this.iy[Qm].eq(mm.iy[Qm], xm)) return !1;
        return !0
      }
      get main() {
        return this.iy[this.mainIndex]
      }
      asSingle() {
        return 1 == this.iy.length ? this : new lm([this.main], 0)
      }
      addRange(mm) {
        let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return lm.create([mm].concat(this.iy), xm ? 0 : this.mainIndex + 1)
      }
      replaceRange(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          Qm = this.iy.slice();
        return Qm[xm] = mm, lm.create(Qm, this.mainIndex)
      }
      toJSON() {
        return {
          iy: this.iy.map((mm => mm.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(mm) {
        if (!mm || !Array.isArray(mm.iy) || "number" != typeof mm.main || mm.main >= mm.iy.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new lm(mm.iy.map((mm => pm.fromJSON(mm))), mm.main)
      }
      static single(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
        return new lm([lm.range(mm, xm)], 0)
      }
      static create(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == mm.length) throw new RangeError("A selection needs at least one range");
        for (let Qm = 0, am = 0; am < mm.length; am++) {
          let Xm = mm[am];
          if (Xm.empty ? Xm.from <= Qm : Xm.from < Qm) return lm.normalized(mm.slice(), xm);
          Qm = Xm.to
        }
        return new lm(mm, xm)
      }
      static cursor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qm = arguments.length > 2 ? arguments[2] : void 0,
          am = arguments.length > 3 ? arguments[3] : void 0;
        return pm.create(mm, mm, (0 == xm ? 0 : xm < 0 ? 8 : 16) | (null == Qm ? 7 : Math.min(6, Qm)) | (null !== am && void 0 !== am ? am : 16777215) << 6)
      }
      static range(mm, xm, Qm, am, Xm) {
        let Om = (null !== Qm && void 0 !== Qm ? Qm : 16777215) << 6 | (null == am ? 7 : Math.min(6, am));
        return Xm || mm == xm || (Xm = xm < mm ? 1 : -1), xm < mm ? pm.create(xm, mm, 48 | Om) : pm.create(mm, xm, (Xm ? Xm < 0 ? 8 : 16 : 0) | Om)
      }
      static normalized(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qm = mm[xm];
        mm.sort(((mm, xm) => mm.from - xm.from)), xm = mm.indexOf(Qm);
        for (let am = 1; am < mm.length; am++) {
          let Qm = mm[am],
            Xm = mm[am - 1];
          if (Qm.empty ? Qm.from <= Xm.to : Qm.from < Xm.to) {
            let Om = Xm.from,
              nm = Math.max(Qm.to, Xm.to);
            am <= xm && xm--, mm.splice(--am, 2, Qm.anchor > Qm.head ? lm.range(nm, Om) : lm.range(Om, nm))
          }
        }
        return new lm(mm, xm)
      }
    }

    function Mm(mm, xm) {
      for (let Qm of mm.iy)
        if (Qm.to > xm) throw new RangeError("Selection points outside of document")
    }
    let im = 0;
    class Wm {
      constructor(mm, xm, Qm, am, Xm) {
        this.combine = mm, this.compareInput = xm, this.compare = Qm, this.isStatic = am, this.id = im++, this.default = mm([]), this.extensions = "function" == typeof Xm ? Xm(this) : Xm
      }
      get reader() {
        return this
      }
      static define() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new Wm(mm.combine || (mm => mm), mm.compareInput || ((mm, xm) => mm === xm), mm.compare || (mm.combine ? (mm, xm) => mm === xm : jm), !!mm.static, mm.enables)
      }
      of(mm) {
        return new qm([], this, 0, mm)
      }
      compute(mm, xm) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new qm(mm, this, 1, xm)
      }
      computeN(mm, xm) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new qm(mm, this, 2, xm)
      }
      from(mm, xm) {
        return xm || (xm = mm => mm), this.compute([mm], (Qm => xm(Qm.field(mm))))
      }
    }

    function jm(mm, xm) {
      return mm == xm || mm.length == xm.length && mm.every(((mm, Qm) => mm === xm[Qm]))
    }
    class qm {
      constructor(mm, xm, Qm, am) {
        this.dependencies = mm, this.facet = xm, this.type = Qm, this.value = am, this.id = im++
      }
      dynamicSlot(mm) {
        var xm;
        let Qm = this.value,
          am = this.facet.compareInput,
          Xm = this.id,
          Om = mm[Xm] >> 1,
          nm = 2 == this.type,
          gm = !1,
          Ym = !1,
          cm = [];
        for (let Km of this.dependencies) "doc" == Km ? gm = !0 : "selection" == Km ? Ym = !0 : 0 == (1 & (null !== (xm = mm[Km.id]) && void 0 !== xm ? xm : 1)) && cm.push(mm[Km.id]);
        return {
          create: mm => (mm.values[Om] = Qm(mm), 1),
          update(mm, xm) {
            if (gm && xm.docChanged || Ym && (xm.docChanged || xm.selection) || Lm(mm, cm)) {
              let xm = Qm(mm);
              if (nm ? !zm(xm, mm.values[Om], am) : !am(xm, mm.values[Om])) return mm.values[Om] = xm, 1
            }
            return 0
          },
          reconfigure: (mm, xm) => {
            let gm, Ym = xm.config.address[Xm];
            if (null != Ym) {
              let Xm = Kx(xm, Ym);
              if (this.dependencies.every((Qm => Qm instanceof Wm ? xm.facet(Qm) === mm.facet(Qm) : !(Qm instanceof Hm) || xm.field(Qm, !1) == mm.field(Qm, !1))) || (nm ? zm(gm = Qm(mm), Xm, am) : am(gm = Qm(mm), Xm))) return mm.values[Om] = Xm, 0
            } else gm = Qm(mm);
            return mm.values[Om] = gm, 1
          }
        }
      }
    }

    function zm(mm, xm, Qm) {
      if (mm.length != xm.length) return !1;
      for (let am = 0; am < mm.length; am++)
        if (!Qm(mm[am], xm[am])) return !1;
      return !0
    }

    function Lm(mm, xm) {
      let Qm = !1;
      for (let am of xm) 1 & cx(mm, am) && (Qm = !0);
      return Qm
    }

    function Cm(mm, xm, Qm) {
      let am = Qm.map((xm => mm[xm.id])),
        Xm = Qm.map((mm => mm.type)),
        Om = am.filter((mm => !(1 & mm))),
        nm = mm[xm.id] >> 1;

      function gm(mm) {
        let Qm = [];
        for (let xm = 0; xm < am.length; xm++) {
          let Om = Kx(mm, am[xm]);
          if (2 == Xm[xm])
            for (let mm of Om) Qm.push(mm);
          else Qm.push(Om)
        }
        return xm.combine(Qm)
      }
      return {
        create(mm) {
          for (let xm of am) cx(mm, xm);
          return mm.values[nm] = gm(mm), 1
        },
        update(mm, Qm) {
          if (!Lm(mm, Om)) return 0;
          let am = gm(mm);
          return xm.compare(am, mm.values[nm]) ? 0 : (mm.values[nm] = am, 1)
        },
        reconfigure(mm, Xm) {
          let Om = Lm(mm, am),
            Ym = Xm.config.facets[xm.id],
            cm = Xm.facet(xm);
          if (Ym && !Om && jm(Qm, Ym)) return mm.values[nm] = cm, 0;
          let Km = gm(mm);
          return xm.compare(Km, cm) ? (mm.values[nm] = cm, 0) : (mm.values[nm] = Km, 1)
        }
      }
    }
    const Rm = Wm.define({
      static: !0
    });
    class Hm {
      constructor(mm, xm, Qm, am, Xm) {
        this.id = mm, this.createF = xm, this.updateF = Qm, this.compareF = am, this.spec = Xm, this.provides = void 0
      }
      static define(mm) {
        let xm = new Hm(im++, mm.create, mm.update, mm.compare || ((mm, xm) => mm === xm), mm);
        return mm.provide && (xm.provides = mm.provide(xm)), xm
      }
      create(mm) {
        let xm = mm.facet(Rm).find((mm => mm.field == this));
        return ((null === xm || void 0 === xm ? void 0 : xm.create) || this.createF)(mm)
      }
      slot(mm) {
        let xm = mm[this.id] >> 1;
        return {
          create: mm => (mm.values[xm] = this.create(mm), 1),
          update: (mm, Qm) => {
            let am = mm.values[xm],
              Xm = this.updateF(am, Qm);
            return this.compareF(am, Xm) ? 0 : (mm.values[xm] = Xm, 1)
          },
          reconfigure: (mm, Qm) => {
            let am, Xm = mm.facet(Rm),
              Om = Qm.facet(Rm);
            return (am = Xm.find((mm => mm.field == this))) && am != Om.find((mm => mm.field == this)) ? (mm.values[xm] = am.create(mm), 1) : null != Qm.config.address[this.id] ? (mm.values[xm] = Qm.field(this), 0) : (mm.values[xm] = this.create(mm), 1)
          }
        }
      }
      init(mm) {
        return [this, Rm.of({
          field: this,
          create: mm
        })]
      }
      get extension() {
        return this
      }
    }
    const mx = 4,
      xx = 3,
      Qx = 2,
      ax = 1;

    function Xx(mm) {
      return xm => new nx(xm, mm)
    }
    const Ox = {
      highest: Xx(0),
      high: Xx(ax),
      default: Xx(Qx),
      low: Xx(xx),
      lowest: Xx(mx)
    };
    class nx {
      constructor(mm, xm) {
        this.inner = mm, this.prec = xm
      }
    }
    class gx {
      of(mm) {
        return new Yx(this, mm)
      }
      reconfigure(mm) {
        return gx.reconfigure.of({
          compartment: this,
          extension: mm
        })
      }
      get(mm) {
        return mm.config.compartments.get(this)
      }
    }
    class Yx {
      constructor(mm, xm) {
        this.compartment = mm, this.inner = xm
      }
    }
    class vx {
      constructor(mm, xm, Qm, am, Xm, Om) {
        for (this.base = mm, this.compartments = xm, this.dynamicSlots = Qm, this.address = am, this.staticValues = Xm, this.facets = Om, this.statusTemplate = []; this.statusTemplate.length < Qm.length;) this.statusTemplate.push(0)
      }
      staticFacet(mm) {
        let xm = this.address[mm.id];
        return null == xm ? mm.default : this.staticValues[xm >> 1]
      }
      static resolve(mm, xm, Qm) {
        let am = [],
          Xm = Object.create(null),
          Om = new Map;
        for (let ym of function(mm, xm, Qm) {
            let am = [
                [],
                [],
                [],
                [],
                []
              ],
              Xm = new Map;

            function Om(mm, nm) {
              let gm = Xm.get(mm);
              if (null != gm) {
                if (gm <= nm) return;
                let xm = am[gm].indexOf(mm);
                xm > -1 && am[gm].splice(xm, 1), mm instanceof Yx && Qm.delete(mm.compartment)
              }
              if (Xm.set(mm, nm), Array.isArray(mm))
                for (let xm of mm) Om(xm, nm);
              else if (mm instanceof Yx) {
                if (Qm.has(mm.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let am = xm.get(mm.compartment) || mm.inner;
                Qm.set(mm.compartment, am), Om(am, nm)
              } else if (mm instanceof nx) Om(mm.inner, mm.prec);
              else if (mm instanceof Hm) am[nm].push(mm), mm.provides && Om(mm.provides, nm);
              else if (mm instanceof qm) am[nm].push(mm), mm.facet.extensions && Om(mm.facet.extensions, Qx);
              else {
                let xm = mm.extension;
                if (!xm) throw new Error(`Unrecognized extension value in extension set (${mm}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                Om(xm, nm)
              }
            }
            return Om(mm, Qx), am.reduce(((mm, xm) => mm.concat(xm)))
          }(mm, xm, Om)) ym instanceof Hm ? am.push(ym) : (Xm[ym.facet.id] || (Xm[ym.facet.id] = [])).push(ym);
        let nm = Object.create(null),
          gm = [],
          Ym = [];
        for (let ym of am) nm[ym.id] = Ym.length << 1, Ym.push((mm => ym.slot(mm)));
        let cm = null === Qm || void 0 === Qm ? void 0 : Qm.config.facets;
        for (let ym in Xm) {
          let mm = Xm[ym],
            xm = mm[0].facet,
            am = cm && cm[ym] || [];
          if (mm.every((mm => 0 == mm.type)))
            if (nm[xm.id] = gm.length << 1 | 1, jm(am, mm)) gm.push(Qm.facet(xm));
            else {
              let am = xm.combine(mm.map((mm => mm.value)));
              gm.push(Qm && xm.compare(am, Qm.facet(xm)) ? Qm.facet(xm) : am)
            }
          else {
            for (let xm of mm) 0 == xm.type ? (nm[xm.id] = gm.length << 1 | 1, gm.push(xm.value)) : (nm[xm.id] = Ym.length << 1, Ym.push((mm => xm.dynamicSlot(mm))));
            nm[xm.id] = Ym.length << 1, Ym.push((Qm => Cm(Qm, xm, mm)))
          }
        }
        let Km = Ym.map((mm => mm(nm)));
        return new vx(mm, Om, Km, nm, gm, Xm)
      }
    }

    function cx(mm, xm) {
      if (1 & xm) return 2;
      let Qm = xm >> 1,
        am = mm.status[Qm];
      if (4 == am) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & am) return am;
      mm.status[Qm] = 4;
      let Xm = mm.computeSlot(mm, mm.config.dynamicSlots[Qm]);
      return mm.status[Qm] = 2 | Xm
    }

    function Kx(mm, xm) {
      return 1 & xm ? mm.config.staticValues[xm >> 1] : mm.values[xm >> 1]
    }
    const yx = Wm.define(),
      ex = Wm.define({
        combine: mm => mm.some((mm => mm)),
        static: !0
      }),
      Fx = Wm.define({
        combine: mm => mm.length ? mm[0] : void 0,
        static: !0
      }),
      bx = Wm.define(),
      Vx = Wm.define(),
      Dx = Wm.define(),
      ux = Wm.define({
        combine: mm => !!mm.length && mm[0]
      });
    class Px {
      constructor(mm, xm) {
        this.type = mm, this.value = xm
      }
      static define() {
        return new tx
      }
    }
    class tx {
      of(mm) {
        return new Px(this, mm)
      }
    }
    class Jx {
      constructor(mm) {
        this.map = mm
      }
      of(mm) {
        return new Ax(this, mm)
      }
    }
    class Ax {
      constructor(mm, xm) {
        this.type = mm, this.value = xm
      }
      map(mm) {
        let xm = this.type.map(this.value, mm);
        return void 0 === xm ? void 0 : xm == this.value ? this : new Ax(this.type, xm)
      }
      is(mm) {
        return this.type == mm
      }
      static define() {
        return new Jx((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (mm => mm))
      }
      static mapEffects(mm, xm) {
        if (!mm.length) return mm;
        let Qm = [];
        for (let am of mm) {
          let mm = am.map(xm);
          mm && Qm.push(mm)
        }
        return Qm
      }
    }
    Ax.reconfigure = Ax.define(), Ax.appendConfig = Ax.define();
    class Zx {
      constructor(mm, xm, Qm, am, Xm, Om) {
        this.startState = mm, this.changes = xm, this.selection = Qm, this.effects = am, this.annotations = Xm, this.scrollIntoView = Om, this._doc = null, this._state = null, Qm && Mm(Qm, xm.newLength), Xm.some((mm => mm.type == Zx.time)) || (this.annotations = Xm.concat(Zx.time.of(Date.now())))
      }
      static create(mm, xm, Qm, am, Xm, Om) {
        return new Zx(mm, xm, Qm, am, Xm, Om)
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
      annotation(mm) {
        for (let xm of this.annotations)
          if (xm.type == mm) return xm.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(mm) {
        let xm = this.annotation(Zx.userEvent);
        return !(!xm || !(xm == mm || xm.length > mm.length && xm.slice(0, mm.length) == mm && "." == xm[mm.length]))
      }
    }

    function kx(mm, xm) {
      let Qm = [];
      for (let am = 0, Xm = 0;;) {
        let Om, nm;
        if (am < mm.length && (Xm == xm.length || xm[Xm] >= mm[am])) Om = mm[am++], nm = mm[am++];
        else {
          if (!(Xm < xm.length)) return Qm;
          Om = xm[Xm++], nm = xm[Xm++]
        }!Qm.length || Qm[Qm.length - 1] < Om ? Qm.push(Om, nm) : Qm[Qm.length - 1] < nm && (Qm[Qm.length - 1] = nm)
      }
    }

    function ox(mm, xm, Qm) {
      var am;
      let Xm, Om, nm;
      return Qm ? (Xm = xm.changes, Om = hm.empty(xm.changes.length), nm = mm.changes.compose(xm.changes)) : (Xm = xm.changes.map(mm.changes), Om = mm.changes.mapDesc(xm.changes, !0), nm = mm.changes.compose(Xm)), {
        changes: nm,
        selection: xm.selection ? xm.selection.map(Om) : null === (am = mm.selection) || void 0 === am ? void 0 : am.map(Xm),
        effects: Ax.mapEffects(mm.effects, Xm).concat(Ax.mapEffects(xm.effects, Om)),
        annotations: mm.annotations.length ? mm.annotations.concat(xm.annotations) : xm.annotations,
        scrollIntoView: mm.scrollIntoView || xm.scrollIntoView
      }
    }

    function Sx(mm, xm, Qm) {
      let am = xm.selection,
        Xm = dx(xm.annotations);
      return xm.userEvent && (Xm = Xm.concat(Zx.userEvent.of(xm.userEvent))), {
        changes: xm.changes instanceof hm ? xm.changes : hm.of(xm.changes || [], Qm, mm.facet(Fx)),
        selection: am && (am instanceof lm ? am : lm.single(am.anchor, am.head)),
        effects: dx(xm.effects),
        annotations: Xm,
        scrollIntoView: !!xm.scrollIntoView
      }
    }

    function Tx(mm, xm, Qm) {
      let am = Sx(mm, xm.length ? xm[0] : {}, mm.doc.length);
      xm.length && !1 === xm[0].filter && (Qm = !1);
      for (let Om = 1; Om < xm.length; Om++) {
        !1 === xm[Om].filter && (Qm = !1);
        let Xm = !!xm[Om].sequential;
        am = ox(am, Sx(mm, xm[Om], Xm ? am.changes.newLength : mm.doc.length), Xm)
      }
      let Xm = Zx.create(mm, am.changes, am.selection, am.effects, am.annotations, am.scrollIntoView);
      return function(mm) {
        let xm = mm.startState,
          Qm = xm.facet(Dx),
          am = mm;
        for (let Xm = Qm.length - 1; Xm >= 0; Xm--) {
          let Om = Qm[Xm](mm);
          Om && Object.keys(Om).length && (am = ox(am, Sx(xm, Om, mm.changes.newLength), !0))
        }
        return am == mm ? mm : Zx.create(xm, mm.changes, mm.selection, am.effects, am.annotations, am.scrollIntoView)
      }(Qm ? function(mm) {
        let xm = mm.startState,
          Qm = !0;
        for (let Xm of xm.facet(bx)) {
          let xm = Xm(mm);
          if (!1 === xm) {
            Qm = !1;
            break
          }
          Array.isArray(xm) && (Qm = !0 === Qm ? xm : kx(Qm, xm))
        }
        if (!0 !== Qm) {
          let am, Xm;
          if (!1 === Qm) Xm = mm.changes.invertedDesc, am = hm.empty(xm.doc.length);
          else {
            let xm = mm.changes.filter(Qm);
            am = xm.changes, Xm = xm.filtered.mapDesc(xm.changes).invertedDesc
          }
          mm = Zx.create(xm, am, mm.selection && mm.selection.map(Xm), Ax.mapEffects(mm.effects, Xm), mm.annotations, mm.scrollIntoView)
        }
        let am = xm.facet(Vx);
        for (let Xm = am.length - 1; Xm >= 0; Xm--) {
          let Qm = am[Xm](mm);
          mm = Qm instanceof Zx ? Qm : Array.isArray(Qm) && 1 == Qm.length && Qm[0] instanceof Zx ? Qm[0] : Tx(xm, dx(Qm), !1)
        }
        return mm
      }(Xm) : Xm)
    }
    Zx.time = Px.define(), Zx.userEvent = Px.define(), Zx.addToHistory = Px.define(), Zx.remote = Px.define();
    const rx = [];

    function dx(mm) {
      return null == mm ? rx : Array.isArray(mm) ? mm : [mm]
    }
    var sx = function(mm) {
      return mm[mm.Word = 0] = "Word", mm[mm.Space = 1] = "Space", mm[mm.Other = 2] = "Other", mm
    }(sx || (sx = {}));
    const Gx = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let fx;
    try {
      fx = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (aQ) {}

    function hx(mm) {
      return xm => {
        if (!/\S/.test(xm)) return sx.Space;
        if (function(mm) {
            if (fx) return fx.test(mm);
            for (let xm = 0; xm < mm.length; xm++) {
              let Qm = mm[xm];
              if (/\w/.test(Qm) || Qm > "\x80" && (Qm.toUpperCase() != Qm.toLowerCase() || Gx.test(Qm))) return !0
            }
            return !1
          }(xm)) return sx.Word;
        for (let Qm = 0; Qm < mm.length; Qm++)
          if (xm.indexOf(mm[Qm]) > -1) return sx.Word;
        return sx.Other
      }
    }
    class Ux {
      constructor(mm, xm, Qm, am, Xm, Om) {
        this.config = mm, this.doc = xm, this.selection = Qm, this.values = am, this.status = mm.statusTemplate.slice(), this.computeSlot = Xm, Om && (Om._state = this);
        for (let nm = 0; nm < this.config.dynamicSlots.length; nm++) cx(this, nm << 1);
        this.computeSlot = null
      }
      field(mm) {
        let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Qm = this.config.address[mm.id];
        if (null != Qm) return cx(this, Qm), Kx(this, Qm);
        if (xm) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
        return Tx(this, xm, !0)
      }
      applyTransaction(mm) {
        let xm, Qm = this.config,
          {
            base: am,
            compartments: Xm
          } = Qm;
        for (let nm of mm.effects) nm.is(gx.reconfigure) ? (Qm && (Xm = new Map, Qm.compartments.forEach(((mm, xm) => Xm.set(xm, mm))), Qm = null), Xm.set(nm.value.compartment, nm.value.extension)) : nm.is(Ax.reconfigure) ? (Qm = null, am = nm.value) : nm.is(Ax.appendConfig) && (Qm = null, am = dx(am).concat(nm.value));
        if (Qm) xm = mm.startState.values.slice();
        else {
          Qm = vx.resolve(am, Xm, this), xm = new Ux(Qm, this.doc, this.selection, Qm.dynamicSlots.map((() => null)), ((mm, xm) => xm.reconfigure(mm, this)), null).values
        }
        let Om = mm.startState.facet(ex) ? mm.newSelection : mm.newSelection.asSingle();
        new Ux(Qm, mm.newDoc, Om, xm, ((xm, Qm) => Qm.update(xm, mm)), mm)
      }
      replaceSelection(mm) {
        return "string" == typeof mm && (mm = this.toText(mm)), this.changeByRange((xm => ({
          changes: {
            from: xm.from,
            to: xm.to,
            insert: mm
          },
          range: lm.cursor(xm.from + mm.length)
        })))
      }
      changeByRange(mm) {
        let xm = this.selection,
          Qm = mm(xm.iy[0]),
          am = this.changes(Qm.changes),
          Xm = [Qm.range],
          Om = dx(Qm.effects);
        for (let nm = 1; nm < xm.iy.length; nm++) {
          let Qm = mm(xm.iy[nm]),
            gm = this.changes(Qm.changes),
            Ym = gm.map(am);
          for (let mm = 0; mm < nm; mm++) Xm[mm] = Xm[mm].map(Ym);
          let cm = am.mapDesc(gm, !0);
          Xm.push(Qm.range.map(cm)), am = am.compose(Ym), Om = Ax.mapEffects(Om, Ym).concat(Ax.mapEffects(dx(Qm.effects), cm))
        }
        return {
          changes: am,
          selection: lm.create(Xm, xm.mainIndex),
          effects: Om
        }
      }
      changes() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return mm instanceof hm ? mm : hm.of(mm, this.doc.length, this.facet(Ux.lineSeparator))
      }
      toText(mm) {
        return Vm.of(mm.split(this.facet(Ux.lineSeparator) || sm))
      }
      sliceDoc() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(mm, xm, this.lineBreak)
      }
      facet(mm) {
        let xm = this.config.address[mm.id];
        return null == xm ? mm.default : (cx(this, xm), Kx(this, xm))
      }
      toJSON(mm) {
        let xm = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (mm)
          for (let Qm in mm) {
            let am = mm[Qm];
            am instanceof Hm && null != this.config.address[am.id] && (xm[Qm] = am.spec.toJSON(this.field(mm[Qm]), this))
          }
        return xm
      }
      static fromJSON(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Qm = arguments.length > 2 ? arguments[2] : void 0;
        if (!mm || "string" != typeof mm.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let am = [];
        if (Qm)
          for (let Xm in Qm)
            if (Object.prototype.hasOwnProperty.call(mm, Xm)) {
              let xm = Qm[Xm],
                Om = mm[Xm];
              am.push(xm.init((mm => xm.spec.fromJSON(Om, mm))))
            } return Ux.create({
          doc: mm.doc,
          selection: lm.fromJSON(mm.selection),
          extensions: xm.extensions ? am.concat([xm.extensions]) : am
        })
      }
      static create() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          xm = vx.resolve(mm.extensions || [], new Map),
          Qm = mm.doc instanceof Vm ? mm.doc : Vm.of((mm.doc || "").split(xm.staticFacet(Ux.lineSeparator) || sm)),
          am = mm.selection ? mm.selection instanceof lm ? mm.selection : lm.single(mm.selection.anchor, mm.selection.head) : lm.single(0);
        return Mm(am, Qm.length), xm.staticFacet(ex) || (am = am.asSingle()), new Ux(xm, Qm, am, xm.dynamicSlots.map((() => null)), ((mm, xm) => xm.create(mm)), null)
      }
      get tabSize() {
        return this.facet(Ux.tabSize)
      }
      get lineBreak() {
        return this.facet(Ux.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(ux)
      }
      phrase(mm) {
        for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
        for (let Xm of this.facet(Ux.phrases))
          if (Object.prototype.hasOwnProperty.call(Xm, mm)) {
            mm = Xm[mm];
            break
          } return Qm.length && (mm = mm.replace(/\$(\$|\d*)/g, ((mm, xm) => {
          if ("$" == xm) return "$";
          let am = +(xm || 1);
          return !am || am > Qm.length ? mm : Qm[am - 1]
        }))), mm
      }
      languageDataAt(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          am = [];
        for (let Xm of this.facet(yx))
          for (let Om of Xm(this, xm, Qm)) Object.prototype.hasOwnProperty.call(Om, mm) && am.push(Om[mm]);
        return am
      }
      charCategorizer(mm) {
        let xm = this.languageDataAt("wordChars", mm);
        return hx(xm.length ? xm[0] : "")
      }
      wordAt(mm) {
        let {
          text: xm,
          from: Qm,
          length: am
        } = this.doc.lineAt(mm), Xm = this.charCategorizer(mm), Om = mm - Qm, nm = mm - Qm;
        for (; Om > 0;) {
          let mm = Sm(xm, Om, !1);
          if (Xm(xm.slice(mm, Om)) != sx.Word) break;
          Om = mm
        }
        for (; nm < am;) {
          let mm = Sm(xm, nm);
          if (Xm(xm.slice(nm, mm)) != sx.Word) break;
          nm = mm
        }
        return Om == nm ? null : lm.range(Om + Qm, nm + Qm)
      }
    }

    function Nx(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        am = {};
      for (let Xm of mm)
        for (let mm of Object.keys(Xm)) {
          let xm = Xm[mm],
            Om = am[mm];
          if (void 0 === Om) am[mm] = xm;
          else if (Om === xm || void 0 === xm);
          else {
            if (!Object.hasOwnProperty.call(Qm, mm)) throw new Error("Config merge conflict for field " + mm);
            am[mm] = Qm[mm](Om, xm)
          }
        }
      for (let Xm in xm) void 0 === am[Xm] && (am[Xm] = xm[Xm]);
      return am
    }
    Ux.allowMultipleSelections = ex, Ux.tabSize = Wm.define({
      combine: mm => mm.length ? mm[0] : 4
    }), Ux.lineSeparator = Fx, Ux.readOnly = ux, Ux.phrases = Wm.define({
      compare(mm, xm) {
        let Qm = Object.keys(mm),
          am = Object.keys(xm);
        return Qm.length == am.length && Qm.every((Qm => mm[Qm] == xm[Qm]))
      }
    }), Ux.languageData = yx, Ux.changeFilter = bx, Ux.transactionFilter = Vx, Ux.transactionExtender = Dx, gx.reconfigure = Ax.define();
    class wx {
      eq(mm) {
        return this == mm
      }
      range(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
        return Ex.create(mm, xm, this)
      }
    }

    function Ix(mm, xm) {
      return mm == xm || mm.constructor == xm.constructor && mm.eq(xm)
    }
    wx.prototype.startSide = wx.prototype.endSide = 0, wx.prototype.point = !1, wx.prototype.mapMode = Gm.TrackDel;
    class Ex {
      constructor(mm, xm, Qm) {
        this.from = mm, this.to = xm, this.value = Qm
      }
      static create(mm, xm, Qm) {
        return new Ex(mm, xm, Qm)
      }
    }

    function Bx(mm, xm) {
      return mm.from - xm.from || mm.value.startSide - xm.value.startSide
    }
    class px {
      constructor(mm, xm, Qm, am) {
        this.from = mm, this.to = xm, this.value = Qm, this.maxPoint = am
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Xm = Qm ? this.to : this.from;
        for (let Om = am, nm = Xm.length;;) {
          if (Om == nm) return Om;
          let am = Om + nm >> 1,
            gm = Xm[am] - mm || (Qm ? this.value[am].endSide : this.value[am].startSide) - xm;
          if (am == Om) return gm >= 0 ? Om : nm;
          gm >= 0 ? nm = am : Om = am + 1
        }
      }
      between(mm, xm, Qm, am) {
        for (let Xm = this.findIndex(xm, -1e9, !0), Om = this.findIndex(Qm, 1e9, !1, Xm); Xm < Om; Xm++)
          if (!1 === am(this.from[Xm] + mm, this.to[Xm] + mm, this.value[Xm])) return !1
      }
      map(mm, xm) {
        let Qm = [],
          am = [],
          Xm = [],
          Om = -1,
          nm = -1;
        for (let gm = 0; gm < this.value.length; gm++) {
          let Ym, cm, Km = this.value[gm],
            ym = this.from[gm] + mm,
            em = this.to[gm] + mm;
          if (ym == em) {
            let mm = xm.mapPos(ym, Km.startSide, Km.mapMode);
            if (null == mm) continue;
            if (Ym = cm = mm, Km.startSide != Km.endSide && (cm = xm.mapPos(ym, Km.endSide), cm < Ym)) continue
          } else if (Ym = xm.mapPos(ym, Km.startSide), cm = xm.mapPos(em, Km.endSide), Ym > cm || Ym == cm && Km.startSide > 0 && Km.endSide <= 0) continue;
          (cm - Ym || Km.endSide - Km.startSide) < 0 || (Om < 0 && (Om = Ym), Km.point && (nm = Math.max(nm, cm - Ym)), Qm.push(Km), am.push(Ym - Om), Xm.push(cm - Om))
        }
        return {
          mapped: Qm.length ? new px(am, Xm, Qm, nm) : null,
          pos: Om
        }
      }
    }
    class lx {
      constructor(mm, xm, Qm, am) {
        this.chunkPos = mm, this.chunk = xm, this.nextLayer = Qm, this.maxPoint = am
      }
      static create(mm, xm, Qm, am) {
        return new lx(mm, xm, Qm, am)
      }
      get length() {
        let mm = this.chunk.length - 1;
        return mm < 0 ? 0 : Math.max(this.chunkEnd(mm), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let mm = this.nextLayer.size;
        for (let xm of this.chunk) mm += xm.value.length;
        return mm
      }
      chunkEnd(mm) {
        return this.chunkPos[mm] + this.chunk[mm].length
      }
      update(mm) {
        let {
          add: xm = [],
          sort: Qm = !1,
          filterFrom: am = 0,
          filterTo: Xm = this.length
        } = mm, Om = mm.filter;
        if (0 == xm.length && !Om) return this;
        if (Qm && (xm = xm.slice().sort(Bx)), this.isEmpty) return xm.length ? lx.of(xm) : this;
        let nm = new Wx(this, null, -1).goto(0),
          gm = 0,
          Ym = [],
          cm = new Mx;
        for (; nm.value || gm < xm.length;)
          if (gm < xm.length && (nm.from - xm[gm].from || nm.startSide - xm[gm].value.startSide) >= 0) {
            let mm = xm[gm++];
            cm.addInner(mm.from, mm.to, mm.value) || Ym.push(mm)
          } else 1 == nm.rangeIndex && nm.chunkIndex < this.chunk.length && (gm == xm.length || this.chunkEnd(nm.chunkIndex) < xm[gm].from) && (!Om || am > this.chunkEnd(nm.chunkIndex) || Xm < this.chunkPos[nm.chunkIndex]) && cm.addChunk(this.chunkPos[nm.chunkIndex], this.chunk[nm.chunkIndex]) ? nm.nextChunk() : ((!Om || am > nm.to || Xm < nm.from || Om(nm.from, nm.to, nm.value)) && (cm.addInner(nm.from, nm.to, nm.value) || Ym.push(Ex.create(nm.from, nm.to, nm.value))), nm.next());
        return cm.finishInner(this.nextLayer.isEmpty && !Ym.length ? lx.empty : this.nextLayer.update({
          add: Ym,
          filter: Om,
          filterFrom: am,
          filterTo: Xm
        }))
      }
      map(mm) {
        if (mm.empty || this.isEmpty) return this;
        let xm = [],
          Qm = [],
          am = -1;
        for (let Om = 0; Om < this.chunk.length; Om++) {
          let Xm = this.chunkPos[Om],
            nm = this.chunk[Om],
            gm = mm.touchesRange(Xm, Xm + nm.length);
          if (!1 === gm) am = Math.max(am, nm.maxPoint), xm.push(nm), Qm.push(mm.mapPos(Xm));
          else if (!0 === gm) {
            let {
              mapped: Om,
              pos: gm
            } = nm.map(Xm, mm);
            Om && (am = Math.max(am, Om.maxPoint), xm.push(Om), Qm.push(gm))
          }
        }
        let Xm = this.nextLayer.map(mm);
        return 0 == xm.length ? Xm : new lx(Qm, xm, Xm || lx.empty, am)
      }
      between(mm, xm, Qm) {
        if (!this.isEmpty) {
          for (let am = 0; am < this.chunk.length; am++) {
            let Xm = this.chunkPos[am],
              Om = this.chunk[am];
            if (xm >= Xm && mm <= Xm + Om.length && !1 === Om.between(Xm, mm - Xm, xm - Xm, Qm)) return
          }
          this.nextLayer.between(mm, xm, Qm)
        }
      }
      iter() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return jx.from([this]).goto(mm)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return jx.from(mm).goto(xm)
      }
      static compare(mm, xm, Qm, am) {
        let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Om = mm.filter((mm => mm.maxPoint > 0 || !mm.isEmpty && mm.maxPoint >= Xm)),
          nm = xm.filter((mm => mm.maxPoint > 0 || !mm.isEmpty && mm.maxPoint >= Xm)),
          gm = ix(Om, nm, Qm),
          Ym = new zx(Om, gm, Xm),
          cm = new zx(nm, gm, Xm);
        Qm.iterGaps(((mm, xm, Qm) => Lx(Ym, mm, cm, xm, Qm, am))), Qm.empty && 0 == Qm.length && Lx(Ym, 0, cm, 0, 0, am)
      }
      static eq(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          am = arguments.length > 3 ? arguments[3] : void 0;
        null == am && (am = 999999999);
        let Xm = mm.filter((mm => !mm.isEmpty && xm.indexOf(mm) < 0)),
          Om = xm.filter((xm => !xm.isEmpty && mm.indexOf(xm) < 0));
        if (Xm.length != Om.length) return !1;
        if (!Xm.length) return !0;
        let nm = ix(Xm, Om),
          gm = new zx(Xm, nm, 0).goto(Qm),
          Ym = new zx(Om, nm, 0).goto(Qm);
        for (;;) {
          if (gm.to != Ym.to || !Cx(gm.active, Ym.active) || gm.point && (!Ym.point || !Ix(gm.point, Ym.point))) return !1;
          if (gm.to > am) return !0;
          gm.next(), Ym.next()
        }
      }
      static spans(mm, xm, Qm, am) {
        let Xm = new zx(mm, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(xm),
          Om = xm,
          nm = Xm.openStart;
        for (;;) {
          let mm = Math.min(Xm.to, Qm);
          if (Xm.point) {
            let Qm = Xm.activeForPoint(Xm.to),
              gm = Xm.pointFrom < xm ? Qm.length + 1 : Xm.point.startSide < 0 ? Qm.length : Math.min(Qm.length, nm);
            am.point(Om, mm, Xm.point, Qm, gm, Xm.pointRank), nm = Math.min(Xm.openEnd(mm), Qm.length)
          } else mm > Om && (am.span(Om, mm, Xm.active, nm), nm = Xm.openEnd(mm));
          if (Xm.to > Qm) return nm + (Xm.point && Xm.to > Qm ? 1 : 0);
          Om = Xm.to, Xm.next()
        }
      }
      static of (mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qm = new Mx;
        for (let am of mm instanceof Ex ? [mm] : xm ? function(mm) {
            if (mm.length > 1)
              for (let xm = mm[0], Qm = 1; Qm < mm.length; Qm++) {
                let am = mm[Qm];
                if (Bx(xm, am) > 0) return mm.slice().sort(Bx);
                xm = am
              }
            return mm
          }(mm) : mm) Qm.add(am.from, am.to, am.value);
        return Qm.finish()
      }
      static join(mm) {
        if (!mm.length) return lx.empty;
        let xm = mm[mm.length - 1];
        for (let Qm = mm.length - 2; Qm >= 0; Qm--)
          for (let am = mm[Qm]; am != lx.empty; am = am.nextLayer) xm = new lx(am.chunkPos, am.chunk, xm, Math.max(am.maxPoint, xm.maxPoint));
        return xm
      }
    }
    lx.empty = new lx([], [], null, -1), lx.empty.nextLayer = lx.empty;
    class Mx {
      finishChunk(mm) {
        this.chunks.push(new px(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, mm && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(mm, xm, Qm) {
        this.addInner(mm, xm, Qm) || (this.nextLayer || (this.nextLayer = new Mx)).add(mm, xm, Qm)
      }
      addInner(mm, xm, Qm) {
        let am = mm - this.lastTo || Qm.startSide - this.last.endSide;
        if (am <= 0 && (mm - this.lastFrom || Qm.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(am < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = mm), this.from.push(mm - this.chunkStart), this.to.push(xm - this.chunkStart), this.last = Qm, this.lastFrom = mm, this.lastTo = xm, this.value.push(Qm), Qm.point && (this.maxPoint = Math.max(this.maxPoint, xm - mm)), !0)
      }
      addChunk(mm, xm) {
        if ((mm - this.lastTo || xm.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, xm.maxPoint), this.chunks.push(xm), this.chunkPos.push(mm);
        let Qm = xm.value.length - 1;
        return this.last = xm.value[Qm], this.lastFrom = xm.from[Qm] + mm, this.lastTo = xm.to[Qm] + mm, !0
      }
      finish() {
        return this.finishInner(lx.empty)
      }
      finishInner(mm) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return mm;
        let xm = lx.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(mm) : mm, this.setMaxPoint);
        return this.from = null, xm
      }
    }

    function ix(mm, xm, Qm) {
      let am = new Map;
      for (let Om of mm)
        for (let mm = 0; mm < Om.chunk.length; mm++) Om.chunk[mm].maxPoint <= 0 && am.set(Om.chunk[mm], Om.chunkPos[mm]);
      let Xm = new Set;
      for (let Om of xm)
        for (let mm = 0; mm < Om.chunk.length; mm++) {
          let xm = am.get(Om.chunk[mm]);
          null == xm || (Qm ? Qm.mapPos(xm) : xm) != Om.chunkPos[mm] || (null === Qm || void 0 === Qm ? void 0 : Qm.touchesRange(xm, xm + Om.chunk[mm].length)) || Xm.add(Om.chunk[mm])
        }
      return Xm
    }
    class Wx {
      constructor(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = mm, this.skip = xm, this.minPoint = Qm, this.rank = am
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(mm, xm, !1), this
      }
      gotoInner(mm, xm, Qm) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let xm = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(xm) || this.layer.chunkEnd(this.chunkIndex) < mm || xm.maxPoint < this.minPoint)) break;
          this.chunkIndex++, Qm = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let am = this.layer.chunk[this.chunkIndex].findIndex(mm - this.layer.chunkPos[this.chunkIndex], xm, !0);
          (!Qm || this.rangeIndex < am) && this.setRangeIndex(am)
        }
        this.next()
      }
      forward(mm, xm) {
        (this.to - mm || this.endSide - xm) < 0 && this.gotoInner(mm, xm, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let mm = this.layer.chunkPos[this.chunkIndex],
              xm = this.layer.chunk[this.chunkIndex],
              Qm = mm + xm.from[this.rangeIndex];
            if (this.from = Qm, this.to = mm + xm.to[this.rangeIndex], this.value = xm.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
          }
        }
      }
      setRangeIndex(mm) {
        if (mm == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = mm
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(mm) {
        return this.from - mm.from || this.startSide - mm.startSide || this.rank - mm.rank || this.to - mm.to || this.endSide - mm.endSide
      }
    }
    class jx {
      constructor(mm) {
        this.heap = mm
      }
      static from(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          am = [];
        for (let Xm = 0; Xm < mm.length; Xm++)
          for (let Om = mm[Xm]; !Om.isEmpty; Om = Om.nextLayer) Om.maxPoint >= Qm && am.push(new Wx(Om, xm, Qm, Xm));
        return 1 == am.length ? am[0] : new jx(am)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let Qm of this.heap) Qm.goto(mm, xm);
        for (let Qm = this.heap.length >> 1; Qm >= 0; Qm--) qx(this.heap, Qm);
        return this.next(), this
      }
      forward(mm, xm) {
        for (let Qm of this.heap) Qm.forward(mm, xm);
        for (let Qm = this.heap.length >> 1; Qm >= 0; Qm--) qx(this.heap, Qm);
        (this.to - mm || this.value.endSide - xm) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let mm = this.heap[0];
          this.from = mm.from, this.to = mm.to, this.value = mm.value, this.rank = mm.rank, mm.value && mm.next(), qx(this.heap, 0)
        }
      }
    }

    function qx(mm, xm) {
      for (let Qm = mm[xm];;) {
        let am = 1 + (xm << 1);
        if (am >= mm.length) break;
        let Xm = mm[am];
        if (am + 1 < mm.length && Xm.compare(mm[am + 1]) >= 0 && (Xm = mm[am + 1], am++), Qm.compare(Xm) < 0) break;
        mm[am] = Qm, mm[xm] = Xm, xm = am
      }
    }
    class zx {
      constructor(mm, xm, Qm) {
        this.minPoint = Qm, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = jx.from(mm, xm, Qm)
      }
      goto(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(mm, xm), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = mm, this.endSide = xm, this.openStart = -1, this.next(), this
      }
      forward(mm, xm) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - mm || this.active[this.minActive].endSide - xm) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(mm, xm)
      }
      removeActive(mm) {
        Rx(this.active, mm), Rx(this.activeTo, mm), Rx(this.activeRank, mm), this.minActive = mQ(this.active, this.activeTo)
      }
      addActive(mm) {
        let xm = 0,
          {
            value: Qm,
            to: am,
            rank: Xm
          } = this.cursor;
        for (; xm < this.activeRank.length && (Xm - this.activeRank[xm] || am - this.activeTo[xm]) > 0;) xm++;
        Hx(this.active, xm, Qm), Hx(this.activeTo, xm, am), Hx(this.activeRank, xm, Xm), mm && Hx(mm, xm, this.cursor.from), this.minActive = mQ(this.active, this.activeTo)
      }
      next() {
        let mm = this.to,
          xm = this.point;
        this.point = null;
        let Qm = this.openStart < 0 ? [] : null;
        for (;;) {
          let am = this.minActive;
          if (am > -1 && (this.activeTo[am] - this.cursor.from || this.active[am].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[am] > mm) {
              this.to = this.activeTo[am], this.endSide = this.active[am].endSide;
              break
            }
            this.removeActive(am), Qm && Rx(Qm, am)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > mm) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let mm = this.cursor.value;
              if (mm.point) {
                if (!(xm && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = mm, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = mm.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(Qm), this.cursor.next()
            }
          }
        }
        if (Qm) {
          this.openStart = 0;
          for (let xm = Qm.length - 1; xm >= 0 && Qm[xm] < mm; xm--) this.openStart++
        }
      }
      activeForPoint(mm) {
        if (!this.active.length) return this.active;
        let xm = [];
        for (let Qm = this.active.length - 1; Qm >= 0 && !(this.activeRank[Qm] < this.pointRank); Qm--)(this.activeTo[Qm] > mm || this.activeTo[Qm] == mm && this.active[Qm].endSide >= this.point.endSide) && xm.push(this.active[Qm]);
        return xm.reverse()
      }
      openEnd(mm) {
        let xm = 0;
        for (let Qm = this.activeTo.length - 1; Qm >= 0 && this.activeTo[Qm] > mm; Qm--) xm++;
        return xm
      }
    }

    function Lx(mm, xm, Qm, am, Xm, Om) {
      mm.goto(xm), Qm.goto(am);
      let nm = am + Xm,
        gm = am,
        Ym = am - xm,
        cm = !!Om.boundChange;
      for (let Km = !1;;) {
        let xm = mm.to + Ym - Qm.to,
          am = xm || mm.endSide - Qm.endSide,
          Xm = am < 0 ? mm.to + Ym : Qm.to,
          ym = Math.min(Xm, nm);
        if (mm.point || Qm.point ? (mm.point && Qm.point && Ix(mm.point, Qm.point) && Cx(mm.activeForPoint(mm.to), Qm.activeForPoint(Qm.to)) || Om.comparePoint(gm, ym, mm.point, Qm.point), Km = !1) : (Km && Om.boundChange(gm), ym > gm && !Cx(mm.active, Qm.active) && Om.compareRange(gm, ym, mm.active, Qm.active), cm && ym < nm && (xm || mm.openEnd(Xm) != Qm.openEnd(Xm)) && (Km = !0)), Xm > nm) break;
        gm = Xm, am <= 0 && mm.next(), am >= 0 && Qm.next()
      }
    }

    function Cx(mm, xm) {
      if (mm.length != xm.length) return !1;
      for (let Qm = 0; Qm < mm.length; Qm++)
        if (mm[Qm] != xm[Qm] && !Ix(mm[Qm], xm[Qm])) return !1;
      return !0
    }

    function Rx(mm, xm) {
      for (let Qm = xm, am = mm.length - 1; Qm < am; Qm++) mm[Qm] = mm[Qm + 1];
      mm.pop()
    }

    function Hx(mm, xm, Qm) {
      for (let am = mm.length - 1; am >= xm; am--) mm[am + 1] = mm[am];
      mm[xm] = Qm
    }

    function mQ(mm, xm) {
      let Qm = -1,
        am = 1e9;
      for (let Xm = 0; Xm < xm.length; Xm++)(xm[Xm] - am || mm[Xm].endSide - mm[Qm].endSide) < 0 && (Qm = Xm, am = xm[Xm]);
      return Qm
    }

    function xQ(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mm.length,
        am = 0;
      for (let Xm = 0; Xm < Qm && Xm < mm.length;) 9 == mm.charCodeAt(Xm) ? (am += xm - am % xm, Xm++) : (am++, Xm = Sm(mm, Xm));
      return am
    }

    function QQ(mm, xm, Qm, am) {
      for (let Xm = 0, Om = 0;;) {
        if (Om >= xm) return Xm;
        if (Xm == mm.length) break;
        Om += 9 == mm.charCodeAt(Xm) ? Qm - Om % Qm : 1, Xm = Sm(mm, Xm)
      }
      return !0 === am ? -1 : mm.length
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);