export const id = 364;
export const ids = [364];
export const modules = {
  55379: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => sH,
      e: () => nm,
      ChangeSet: () => om,
      i: () => ZH,
      j: () => gm,
      m: () => zH,
      o: () => Vm,
      p: () => Cm,
      t: () => AH,
      A: () => gH,
      x: () => yH,
      C: () => uH,
      E: () => KH,
      H: () => im,
      I: () => Rm,
      L: () => QH,
      N: () => Xm,
      R: () => jm,
      V: () => JH,
      W: () => HU,
      _: () => cm,
      bb: () => UU,
      cb: () => tm
    });
    let dm = [],
      xm = [];

    function Am(mm) {
      if (mm < 768) return !1;
      for (let Hm = 0, Um = dm.length;;) {
        let Am = Hm + Um >> 1;
        if (mm < dm[Am]) Um = Am;
        else {
          if (!(mm >= xm[Am])) return !0;
          Hm = Am + 1
        }
        if (Hm == Um) return !1
      }
    }

    function Dm(mm) {
      return mm >= 127462 && mm <= 127487
    }(() => {
      let mm = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((mm => mm ? parseInt(mm, 36) : 1));
      for (let Hm = 0, Um = 0; Hm < mm.length; Hm++)(Hm % 2 ? xm : dm).push(Um += mm[Hm])
    })();
    const Bm = 8205;

    function Pm(mm, Hm) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Lm : Fm)(mm, Hm, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Lm(mm, Hm, Um) {
      if (Hm == mm.length) return Hm;
      Hm && bm(mm.charCodeAt(Hm)) && am(mm.charCodeAt(Hm - 1)) && Hm--;
      let dm = hm(mm, Hm);
      for (Hm += km(dm); Hm < mm.length;) {
        let xm = hm(mm, Hm);
        if (dm == Bm || xm == Bm || Um && Am(xm)) Hm += km(xm), dm = xm;
        else {
          if (!Dm(xm)) break;
          {
            let Um = 0,
              dm = Hm - 2;
            for (; dm >= 0 && Dm(hm(mm, dm));) Um++, dm -= 2;
            if (Um % 2 == 0) break;
            Hm += 2
          }
        }
      }
      return Hm
    }

    function Fm(mm, Hm, Um) {
      for (; Hm > 0;) {
        let dm = Lm(mm, Hm - 2, Um);
        if (dm < Hm) return dm;
        Hm--
      }
      return 0
    }

    function hm(mm, Hm) {
      let Um = mm.charCodeAt(Hm);
      if (!am(Um) || Hm + 1 == mm.length) return Um;
      let dm = mm.charCodeAt(Hm + 1);
      return bm(dm) ? dm - 56320 + (Um - 55296 << 10) + 65536 : Um
    }

    function bm(mm) {
      return mm >= 56320 && mm < 57344
    }

    function am(mm) {
      return mm >= 55296 && mm < 56320
    }

    function km(mm) {
      return mm < 65536 ? 1 : 2
    }
    class Rm {
      lineAt(mm) {
        if (mm < 0 || mm > this.length) throw new RangeError(`Invalid position ${mm} in document of length ${this.length}`);
        return this.lineInner(mm, !1, 1, 0)
      }
      line(mm) {
        if (mm < 1 || mm > this.lines) throw new RangeError(`Invalid line number ${mm} in ${this.lines}-line document`);
        return this.lineInner(mm, !0, 1, 0)
      }
      replace(mm, Hm, Um) {
        [mm, Hm] = qm(this, mm, Hm);
        let dm = [];
        return this.decompose(0, mm, dm, 2), Um.length && Um.decompose(0, Um.length, dm, 3), this.decompose(Hm, this.length, dm, 1), Im.from(dm, this.length - (Hm - mm) + Um.length)
      }
      append(mm) {
        return this.replace(this.length, this.length, mm)
      }
      slice(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [mm, Hm] = qm(this, mm, Hm);
        let Um = [];
        return this.decompose(mm, Hm, Um, 0), Im.from(Um, Hm - mm)
      }
      eq(mm) {
        if (mm == this) return !0;
        if (mm.length != this.length || mm.lines != this.lines) return !1;
        let Hm = this.scanIdentical(mm, 1),
          Um = this.length - this.scanIdentical(mm, -1),
          dm = new pm(this),
          xm = new pm(mm);
        for (let Am = Hm, Dm = Hm;;) {
          if (dm.next(Am), xm.next(Am), Am = 0, dm.lineBreak != xm.lineBreak || dm.done != xm.done || dm.value != xm.value) return !1;
          if (Dm += dm.value.length, dm.done || Dm >= Um) return !0
        }
      }
      iter() {
        return new pm(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new Mm(this, mm, Hm)
      }
      iterLines(mm, Hm) {
        let Um;
        if (null == mm) Um = this.iter();
        else {
          null == Hm && (Hm = this.lines + 1);
          let dm = this.line(mm).from;
          Um = this.iterRange(dm, Math.max(dm, Hm == this.lines + 1 ? this.length : Hm <= 1 ? 0 : this.line(Hm - 1).to))
        }
        return new Km(Um)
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
        return 1 != mm.length || mm[0] ? mm.length <= 32 ? new lm(mm) : Im.from(lm.split(mm, [])) : Rm.empty
      }
    }
    class lm extends Rm {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(mm) {
          let Hm = -1;
          for (let Um of mm) Hm += Um.length + 1;
          return Hm
        }(mm);
        super(), this.text = mm, this.length = Hm
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(mm, Hm, Um, dm) {
        for (let xm = 0;; xm++) {
          let Am = this.text[xm],
            Dm = dm + Am.length;
          if ((Hm ? Um : Dm) >= mm) return new Qm(dm, Dm, Um, Am);
          dm = Dm + 1, Um++
        }
      }
      decompose(mm, Hm, Um, dm) {
        let xm = mm <= 0 && Hm >= this.length ? this : new lm(sm(this.text, mm, Hm), Math.min(Hm, this.length) - Math.max(0, mm));
        if (1 & dm) {
          let mm = Um.pop(),
            Hm = Nm(xm.text, mm.text.slice(), 0, xm.length);
          if (Hm.length <= 32) Um.push(new lm(Hm, mm.length + xm.length));
          else {
            let mm = Hm.length >> 1;
            Um.push(new lm(Hm.slice(0, mm)), new lm(Hm.slice(mm)))
          }
        } else Um.push(xm)
      }
      replace(mm, Hm, Um) {
        if (!(Um instanceof lm)) return super.replace(mm, Hm, Um);
        [mm, Hm] = qm(this, mm, Hm);
        let dm = Nm(this.text, Nm(Um.text, sm(this.text, 0, mm)), Hm),
          xm = this.length + Um.length - (Hm - mm);
        return dm.length <= 32 ? new lm(dm, xm) : Im.from(lm.split(dm, []), xm)
      }
      sliceString(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [mm, Hm] = qm(this, mm, Hm);
        let dm = "";
        for (let xm = 0, Am = 0; xm <= Hm && Am < this.text.length; Am++) {
          let Dm = this.text[Am],
            Bm = xm + Dm.length;
          xm > mm && Am && (dm += Um), mm < Bm && Hm > xm && (dm += Dm.slice(Math.max(0, mm - xm), Hm - xm)), xm = Bm + 1
        }
        return dm
      }
      flatten(mm) {
        for (let Hm of this.text) mm.push(Hm)
      }
      scanIdentical() {
        return 0
      }
      static split(mm, Hm) {
        let Um = [],
          dm = -1;
        for (let xm of mm) Um.push(xm), dm += xm.length + 1, 32 == Um.length && (Hm.push(new lm(Um, dm)), Um = [], dm = -1);
        return dm > -1 && Hm.push(new lm(Um, dm)), Hm
      }
    }
    class Im extends Rm {
      constructor(mm, Hm) {
        super(), this.children = mm, this.length = Hm, this.lines = 0;
        for (let Um of mm) this.lines += Um.lines
      }
      lineInner(mm, Hm, Um, dm) {
        for (let xm = 0;; xm++) {
          let Am = this.children[xm],
            Dm = dm + Am.length,
            Bm = Um + Am.lines - 1;
          if ((Hm ? Bm : Dm) >= mm) return Am.lineInner(mm, Hm, Um, dm);
          dm = Dm + 1, Um = Bm + 1
        }
      }
      decompose(mm, Hm, Um, dm) {
        for (let xm = 0, Am = 0; Am <= Hm && xm < this.children.length; xm++) {
          let Dm = this.children[xm],
            Bm = Am + Dm.length;
          if (mm <= Bm && Hm >= Am) {
            let xm = dm & ((Am <= mm ? 1 : 0) | (Bm >= Hm ? 2 : 0));
            Am >= mm && Bm <= Hm && !xm ? Um.push(Dm) : Dm.decompose(mm - Am, Hm - Am, Um, xm)
          }
          Am = Bm + 1
        }
      }
      replace(mm, Hm, Um) {
        if ([mm, Hm] = qm(this, mm, Hm), Um.lines < this.lines)
          for (let dm = 0, xm = 0; dm < this.children.length; dm++) {
            let Am = this.children[dm],
              Dm = xm + Am.length;
            if (mm >= xm && Hm <= Dm) {
              let Bm = Am.replace(mm - xm, Hm - xm, Um),
                Pm = this.lines - Am.lines + Bm.lines;
              if (Bm.lines < Pm >> 4 && Bm.lines > Pm >> 6) {
                let xm = this.children.slice();
                return xm[dm] = Bm, new Im(xm, this.length - (Hm - mm) + Um.length)
              }
              return super.replace(xm, Dm, Bm)
            }
            xm = Dm + 1
          }
        return super.replace(mm, Hm, Um)
      }
      sliceString(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [mm, Hm] = qm(this, mm, Hm);
        let dm = "";
        for (let xm = 0, Am = 0; xm < this.children.length && Am <= Hm; xm++) {
          let Dm = this.children[xm],
            Bm = Am + Dm.length;
          Am > mm && xm && (dm += Um), mm < Bm && Hm > Am && (dm += Dm.sliceString(mm - Am, Hm - Am, Um)), Am = Bm + 1
        }
        return dm
      }
      flatten(mm) {
        for (let Hm of this.children) Hm.flatten(mm)
      }
      scanIdentical(mm, Hm) {
        if (!(mm instanceof Im)) return 0;
        let Um = 0,
          [dm, xm, Am, Dm] = Hm > 0 ? [0, 0, this.children.length, mm.children.length] : [this.children.length - 1, mm.children.length - 1, -1, -1];
        for (;; dm += Hm, xm += Hm) {
          if (dm == Am || xm == Dm) return Um;
          let Bm = this.children[dm],
            Pm = mm.children[xm];
          if (Bm != Pm) return Um + Bm.scanIdentical(Pm, Hm);
          Um += Bm.length + 1
        }
      }
      static from(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm.reduce(((mm, Hm) => mm + Hm.length + 1), -1),
          Um = 0;
        for (let bm of mm) Um += bm.lines;
        if (Um < 32) {
          let Um = [];
          for (let Hm of mm) Hm.flatten(Um);
          return new lm(Um, Hm)
        }
        let dm = Math.max(32, Um >> 5),
          xm = dm << 1,
          Am = dm >> 1,
          Dm = [],
          Bm = 0,
          Pm = -1,
          Lm = [];

        function Fm(mm) {
          let Hm;
          if (mm.lines > xm && mm instanceof Im)
            for (let Um of mm.children) Fm(Um);
          else mm.lines > Am && (Bm > Am || !Bm) ? (hm(), Dm.push(mm)) : mm instanceof lm && Bm && (Hm = Lm[Lm.length - 1]) instanceof lm && mm.lines + Hm.lines <= 32 ? (Bm += mm.lines, Pm += mm.length + 1, Lm[Lm.length - 1] = new lm(Hm.text.concat(mm.text), Hm.length + 1 + mm.length)) : (Bm + mm.lines > dm && hm(), Bm += mm.lines, Pm += mm.length + 1, Lm.push(mm))
        }

        function hm() {
          0 != Bm && (Dm.push(1 == Lm.length ? Lm[0] : Im.from(Lm, Pm)), Pm = -1, Bm = Lm.length = 0)
        }
        for (let bm of mm) Fm(bm);
        return hm(), 1 == Dm.length ? Dm[0] : new Im(Dm, Hm)
      }
    }

    function Nm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let xm = 0, Am = 0, Dm = !0; Am < mm.length && xm <= dm; Am++) {
        let Bm = mm[Am],
          Pm = xm + Bm.length;
        Pm >= Um && (Pm > dm && (Bm = Bm.slice(0, dm - xm)), xm < Um && (Bm = Bm.slice(Um - xm)), Dm ? (Hm[Hm.length - 1] += Bm, Dm = !1) : Hm.push(Bm)), xm = Pm + 1
      }
      return Hm
    }

    function sm(mm, Hm, Um) {
      return Nm(mm, [""], Hm, Um)
    }
    Rm.empty = new lm([""], 0);
    class pm {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = Hm, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [mm], this.offsets = [Hm > 0 ? 1 : (mm instanceof lm ? mm.text.length : mm.children.length) << 1]
      }
      nextInner(mm, Hm) {
        for (this.done = this.lineBreak = !1;;) {
          let Um = this.nodes.length - 1,
            dm = this.nodes[Um],
            xm = this.offsets[Um],
            Am = xm >> 1,
            Dm = dm instanceof lm ? dm.text.length : dm.children.length;
          if (Am == (Hm > 0 ? Dm : 0)) {
            if (0 == Um) return this.done = !0, this.value = "", this;
            Hm > 0 && this.offsets[Um - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & xm) == (Hm > 0 ? 0 : 1)) {
            if (this.offsets[Um] += Hm, 0 == mm) return this.lineBreak = !0, this.value = "\n", this;
            mm--
          } else if (dm instanceof lm) {
            let xm = dm.text[Am + (Hm < 0 ? -1 : 0)];
            if (this.offsets[Um] += Hm, xm.length > Math.max(0, mm)) return this.value = 0 == mm ? xm : Hm > 0 ? xm.slice(mm) : xm.slice(0, xm.length - mm), this;
            mm -= xm.length
          } else {
            let xm = dm.children[Am + (Hm < 0 ? -1 : 0)];
            mm > xm.length ? (mm -= xm.length, this.offsets[Um] += Hm) : (Hm < 0 && this.offsets[Um]--, this.nodes.push(xm), this.offsets.push(Hm > 0 ? 1 : (xm instanceof lm ? xm.text.length : xm.children.length) << 1))
          }
        }
      }
      next() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return mm < 0 && (this.nextInner(-mm, -this.dir), mm = this.value.length), this.nextInner(mm, this.dir)
      }
    }
    class Mm {
      constructor(mm, Hm, Um) {
        this.value = "", this.done = !1, this.cursor = new pm(mm, Hm > Um ? -1 : 1), this.pos = Hm > Um ? mm.length : 0, this.from = Math.min(Hm, Um), this.to = Math.max(Hm, Um)
      }
      nextInner(mm, Hm) {
        if (Hm < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        mm += Math.max(0, Hm < 0 ? this.pos - this.to : this.from - this.pos);
        let Um = Hm < 0 ? this.pos - this.from : this.to - this.pos;
        mm > Um && (mm = Um), Um -= mm;
        let {
          value: dm
        } = this.cursor.next(mm);
        return this.pos += (dm.length + mm) * Hm, this.value = dm.length <= Um ? dm : Hm < 0 ? dm.slice(dm.length - Um) : dm.slice(0, Um), this.done = !this.value, this
      }
      next() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return mm < 0 ? mm = Math.max(mm, this.from - this.pos) : mm > 0 && (mm = Math.min(mm, this.to - this.pos)), this.nextInner(mm, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class Km {
      constructor(mm) {
        this.inner = mm, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: Hm,
            lineBreak: Um,
            value: dm
          } = this.inner.next(mm);
        return Hm && this.afterBreak ? (this.value = "", this.afterBreak = !1) : Hm ? (this.done = !0, this.value = "") : Um ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = dm, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (Rm.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, pm.prototype[Symbol.iterator] = Mm.prototype[Symbol.iterator] = Km.prototype[Symbol.iterator] = function() {
      return this
    });
    class Qm {
      constructor(mm, Hm, Um, dm) {
        this.from = mm, this.to = Hm, this.number = Um, this.text = dm
      }
      get length() {
        return this.to - this.from
      }
    }

    function qm(mm, Hm, Um) {
      return [Hm = Math.max(0, Math.min(mm.length, Hm)), Math.max(Hm, Math.min(mm.length, Um))]
    }

    function cm(mm, Hm) {
      return Pm(mm, Hm, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Xm(mm, Hm) {
      let Um = mm.charCodeAt(Hm);
      if (!((dm = Um) >= 55296 && dm < 56320) || Hm + 1 == mm.length) return Um;
      var dm;
      let xm = mm.charCodeAt(Hm + 1);
      return function(mm) {
        return mm >= 56320 && mm < 57344
      }(xm) ? xm - 56320 + (Um - 55296 << 10) + 65536 : Um
    }

    function tm(mm) {
      return mm <= 65535 ? String.fromCharCode(mm) : (mm -= 65536, String.fromCharCode(55296 + (mm >> 10), 56320 + (1023 & mm)))
    }

    function jm(mm) {
      return mm < 65536 ? 1 : 2
    }
    const Zm = /\r\n?|\n/;
    var Cm = function(mm) {
      return mm[mm.Simple = 0] = "Simple", mm[mm.TrackDel = 1] = "TrackDel", mm[mm.TrackBefore = 2] = "TrackBefore", mm[mm.TrackAfter = 3] = "TrackAfter", mm
    }(Cm || (Cm = {}));
    class nm {
      constructor(mm) {
        this.sections = mm
      }
      get length() {
        let mm = 0;
        for (let Hm = 0; Hm < this.sections.length; Hm += 2) mm += this.sections[Hm];
        return mm
      }
      get newLength() {
        let mm = 0;
        for (let Hm = 0; Hm < this.sections.length; Hm += 2) {
          let Um = this.sections[Hm + 1];
          mm += Um < 0 ? this.sections[Hm] : Um
        }
        return mm
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(mm) {
        for (let Hm = 0, Um = 0, dm = 0; Hm < this.sections.length;) {
          let xm = this.sections[Hm++],
            Am = this.sections[Hm++];
          Am < 0 ? (mm(Um, dm, xm), dm += xm) : dm += Am, Um += xm
        }
      }
      iterChangedRanges(mm) {
        um(this, mm, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let mm = [];
        for (let Hm = 0; Hm < this.sections.length;) {
          let Um = this.sections[Hm++],
            dm = this.sections[Hm++];
          dm < 0 ? mm.push(Um, dm) : mm.push(dm, Um)
        }
        return new nm(mm)
      }
      composeDesc(mm) {
        return this.empty ? mm : mm.empty ? this : em(this, mm)
      }
      mapDesc(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return mm.empty ? this : Tm(this, mm, Hm)
      }
      mapPos(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cm.Simple,
          dm = 0,
          xm = 0;
        for (let Am = 0; Am < this.sections.length;) {
          let Dm = this.sections[Am++],
            Bm = this.sections[Am++],
            Pm = dm + Dm;
          if (Bm < 0) {
            if (Pm > mm) return xm + (mm - dm);
            xm += Dm
          } else {
            if (Um != Cm.Simple && Pm >= mm && (Um == Cm.TrackDel && dm < mm && Pm > mm || Um == Cm.TrackBefore && dm < mm || Um == Cm.TrackAfter && Pm > mm)) return null;
            if (Pm > mm || Pm == mm && Hm < 0 && !Dm) return mm == dm || Hm < 0 ? xm : xm + Bm;
            xm += Bm
          }
          dm = Pm
        }
        if (mm > dm) throw new RangeError(`Position ${mm} is out of range for changeset of length ${dm}`);
        return xm
      }
      touchesRange(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
        for (let Um = 0, dm = 0; Um < this.sections.length && dm <= Hm;) {
          let xm = dm + this.sections[Um++];
          if (this.sections[Um++] >= 0 && dm <= Hm && xm >= mm) return !(dm < mm && xm > Hm) || "cover";
          dm = xm
        }
        return !1
      }
      toString() {
        let mm = "";
        for (let Hm = 0; Hm < this.sections.length;) {
          let Um = this.sections[Hm++],
            dm = this.sections[Hm++];
          mm += (mm ? " " : "") + Um + (dm >= 0 ? ":" + dm : "")
        }
        return mm
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(mm) {
        if (!Array.isArray(mm) || mm.length % 2 || mm.some((mm => "number" != typeof mm))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new nm(mm)
      }
      static create(mm) {
        return new nm(mm)
      }
    }
    class om extends nm {
      constructor(mm, Hm) {
        super(mm), this.inserted = Hm
      }
      apply(mm) {
        if (this.length != mm.length) throw new RangeError("Applying change set to a document with the wrong length");
        return um(this, ((Hm, Um, dm, xm, Am) => mm = mm.replace(dm, dm + (Um - Hm), Am)), !1), mm
      }
      mapDesc(mm) {
        return Tm(this, mm, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(mm) {
        let Hm = this.sections.slice(),
          Um = [];
        for (let dm = 0, xm = 0; dm < Hm.length; dm += 2) {
          let Am = Hm[dm],
            Dm = Hm[dm + 1];
          if (Dm >= 0) {
            Hm[dm] = Dm, Hm[dm + 1] = Am;
            let Bm = dm >> 1;
            for (; Um.length < Bm;) Um.push(Rm.empty);
            Um.push(Am ? mm.slice(xm, xm + Am) : Rm.empty)
          }
          xm += Am
        }
        return new om(Hm, Um)
      }
      compose(mm) {
        return this.empty ? mm : mm.empty ? this : em(this, mm, !0)
      }
      map(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return mm.empty ? this : Tm(this, mm, Hm, !0)
      }
      iterChanges(mm) {
        um(this, mm, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return nm.create(this.sections)
      }
      filter(mm) {
        let Hm = [],
          Um = [],
          dm = [],
          xm = new Sm(this);
        mm: for (let Am = 0, Dm = 0;;) {
          let Bm = Am == mm.length ? 1e9 : mm[Am++];
          for (; Dm < Bm || Dm == Bm && 0 == xm.len;) {
            if (xm.done) break mm;
            let mm = Math.min(xm.len, Bm - Dm);
            zm(dm, mm, -1);
            let Am = -1 == xm.ins ? -1 : 0 == xm.off ? xm.ins : 0;
            zm(Hm, mm, Am), Am > 0 && Jm(Um, Hm, xm.text), xm.forward(mm), Dm += mm
          }
          let Pm = mm[Am++];
          for (; Dm < Pm;) {
            if (xm.done) break mm;
            let mm = Math.min(xm.len, Pm - Dm);
            zm(Hm, mm, -1), zm(dm, mm, -1 == xm.ins ? -1 : 0 == xm.off ? xm.ins : 0), xm.forward(mm), Dm += mm
          }
        }
        return {
          changes: new om(Hm, Um),
          filtered: nm.create(dm)
        }
      }
      toJSON() {
        let mm = [];
        for (let Hm = 0; Hm < this.sections.length; Hm += 2) {
          let Um = this.sections[Hm],
            dm = this.sections[Hm + 1];
          dm < 0 ? mm.push(Um) : 0 == dm ? mm.push([Um]) : mm.push([Um].concat(this.inserted[Hm >> 1].toJSON()))
        }
        return mm
      }
      static of (mm, Hm, Um) {
        let dm = [],
          xm = [],
          Am = 0,
          Dm = null;

        function Bm() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !dm.length) return;
          Am < Hm && zm(dm, Hm - Am, -1);
          let mm = new om(dm, xm);
          Dm = Dm ? Dm.compose(mm.map(Dm)) : mm, dm = [], xm = [], Am = 0
        }
        return function mm(Pm) {
          if (Array.isArray(Pm))
            for (let Hm of Pm) mm(Hm);
          else if (Pm instanceof om) {
            if (Pm.length != Hm) throw new RangeError(`Mismatched change set length (got ${Pm.length}, expected ${Hm})`);
            Bm(), Dm = Dm ? Dm.compose(Pm.map(Dm)) : Pm
          } else {
            let {
              from: mm,
              to: Dm = mm,
              insert: Lm
            } = Pm;
            if (mm > Dm || mm < 0 || Dm > Hm) throw new RangeError(`Invalid change range ${mm} to ${Dm} (in doc of length ${Hm})`);
            let Fm = Lm ? "string" == typeof Lm ? Rm.of(Lm.split(Um || Zm)) : Lm : Rm.empty,
              hm = Fm.length;
            if (mm == Dm && 0 == hm) return;
            mm < Am && Bm(), mm > Am && zm(dm, mm - Am, -1), zm(dm, Dm - mm, hm), Jm(xm, dm, Fm), Am = Dm
          }
        }(mm), Bm(!Dm), Dm
      }
      static empty(mm) {
        return new om(mm ? [mm, -1] : [], [])
      }
      static fromJSON(mm) {
        if (!Array.isArray(mm)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let Hm = [],
          Um = [];
        for (let dm = 0; dm < mm.length; dm++) {
          let xm = mm[dm];
          if ("number" == typeof xm) Hm.push(xm, -1);
          else {
            if (!Array.isArray(xm) || "number" != typeof xm[0] || xm.some(((mm, Hm) => Hm && "string" != typeof mm))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == xm.length) Hm.push(xm[0], 0);
            else {
              for (; Um.length < dm;) Um.push(Rm.empty);
              Um[dm] = Rm.of(xm.slice(1)), Hm.push(xm[0], Um[dm].length)
            }
          }
        }
        return new om(Hm, Um)
      }
      static createSet(mm, Hm) {
        return new om(mm, Hm)
      }
    }

    function zm(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == Hm && Um <= 0) return;
      let xm = mm.length - 2;
      xm >= 0 && Um <= 0 && Um == mm[xm + 1] ? mm[xm] += Hm : xm >= 0 && 0 == Hm && 0 == mm[xm] ? mm[xm + 1] += Um : dm ? (mm[xm] += Hm, mm[xm + 1] += Um) : mm.push(Hm, Um)
    }

    function Jm(mm, Hm, Um) {
      if (0 == Um.length) return;
      let dm = Hm.length - 2 >> 1;
      if (dm < mm.length) mm[mm.length - 1] = mm[mm.length - 1].append(Um);
      else {
        for (; mm.length < dm;) mm.push(Rm.empty);
        mm.push(Um)
      }
    }

    function um(mm, Hm, Um) {
      let dm = mm.inserted;
      for (let xm = 0, Am = 0, Dm = 0; Dm < mm.sections.length;) {
        let Bm = mm.sections[Dm++],
          Pm = mm.sections[Dm++];
        if (Pm < 0) xm += Bm, Am += Bm;
        else {
          let Lm = xm,
            Fm = Am,
            hm = Rm.empty;
          for (; Lm += Bm, Fm += Pm, Pm && dm && (hm = hm.append(dm[Dm - 2 >> 1])), !(Um || Dm == mm.sections.length || mm.sections[Dm + 1] < 0);) Bm = mm.sections[Dm++], Pm = mm.sections[Dm++];
          Hm(xm, Lm, Am, Fm, hm), xm = Lm, Am = Fm
        }
      }
    }

    function Tm(mm, Hm, Um) {
      let dm = [],
        xm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        Am = new Sm(mm),
        Dm = new Sm(Hm),
        Bm = 0;
      for (let Pm = -1;;) {
        if (++Bm > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (Am.done && Dm.len || Dm.done && Am.len) throw new Error("Mismatched change set lengths");
        if (-1 == Am.ins && -1 == Dm.ins) {
          let mm = Math.min(Am.len, Dm.len);
          zm(dm, mm, -1), Am.forward(mm), Dm.forward(mm)
        } else if (Dm.ins >= 0 && (Am.ins < 0 || Pm == Am.i || 0 == Am.off && (Dm.len < Am.len || Dm.len == Am.len && !Um))) {
          let mm = Dm.len;
          for (zm(dm, Dm.ins, -1); mm;) {
            if (++Bm > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let Hm = Math.min(Am.len, mm);
            Am.ins >= 0 && Pm < Am.i && Am.len <= Hm && (zm(dm, 0, Am.ins), xm && Jm(xm, dm, Am.text), Pm = Am.i), Am.forward(Hm), mm -= Hm
          }
          Dm.next()
        } else {
          if (!(Am.ins >= 0)) {
            if (Am.done && Dm.done) return xm ? om.createSet(dm, xm) : nm.create(dm);
            throw new Error("Mismatched change set lengths")
          } {
            let mm = 0,
              Hm = Am.len;
            for (; Hm;) {
              if (++Bm > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == Dm.ins) {
                let Um = Math.min(Hm, Dm.len);
                mm += Um, Hm -= Um, Dm.forward(Um)
              } else {
                if (!(0 == Dm.ins && Dm.len < Hm)) break;
                Hm -= Dm.len, Dm.next()
              }
            }
            zm(dm, mm, Pm < Am.i ? Am.ins : 0), xm && Pm < Am.i && Jm(xm, dm, Am.text), Pm = Am.i, Am.forward(Am.len - Hm)
          }
        }
      }
    }

    function em(mm, Hm) {
      let Um = [],
        dm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        xm = new Sm(mm),
        Am = new Sm(Hm),
        Dm = 0;
      for (let Bm = !1;;) {
        if (++Dm > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (xm.done && Am.done) return dm ? om.createSet(Um, dm) : nm.create(Um);
        if (0 == xm.ins) zm(Um, xm.len, 0, Bm), xm.next();
        else if (0 != Am.len || Am.done) {
          if (xm.done || Am.done) throw new Error("Mismatched change set lengths");
          {
            let mm = Math.min(xm.len2, Am.len),
              Hm = Um.length;
            if (-1 == xm.ins) {
              let Hm = -1 == Am.ins ? -1 : Am.off ? 0 : Am.ins;
              zm(Um, mm, Hm, Bm), dm && Hm && Jm(dm, Um, Am.text)
            } else - 1 == Am.ins ? (zm(Um, xm.off ? 0 : xm.len, mm, Bm), dm && Jm(dm, Um, xm.textBit(mm))) : (zm(Um, xm.off ? 0 : xm.len, Am.off ? 0 : Am.ins, Bm), dm && !Am.off && Jm(dm, Um, Am.text));
            Bm = (xm.ins > mm || Am.ins >= 0 && Am.len > mm) && (Bm || Um.length > Hm), xm.forward2(mm), Am.forward(mm)
          }
        } else zm(Um, 0, Am.ins, Bm), dm && Jm(dm, Um, Am.text), Am.next()
      }
    }
    class Sm {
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
        } = this.set, Hm = this.i - 2 >> 1;
        return Hm >= mm.length ? Rm.empty : mm[Hm]
      }
      textBit(mm) {
        let {
          inserted: Hm
        } = this.set, Um = this.i - 2 >> 1;
        return Um >= Hm.length && !mm ? Rm.empty : Hm[Um].slice(this.off, null == mm ? void 0 : this.off + mm)
      }
      forward(mm) {
        mm == this.len ? this.next() : (this.len -= mm, this.off += mm)
      }
      forward2(mm) {
        -1 == this.ins ? this.forward(mm) : mm == this.ins ? this.next() : (this.ins -= mm, this.off += mm)
      }
    }
    class rm {
      constructor(mm, Hm, Um) {
        this.from = mm, this.to = Hm, this.flags = Um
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
        let Hm, Um, dm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? Hm = Um = mm.mapPos(this.from, dm) : (Hm = mm.mapPos(this.from, 1), Um = mm.mapPos(this.to, -1)), Hm == this.from && Um == this.to ? this : new rm(Hm, Um, this.flags)
      }
      extend(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm,
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (mm <= this.anchor && Hm >= this.anchor) return gm.range(mm, Hm, void 0, void 0, Um);
        let dm = Math.abs(mm - this.anchor) > Math.abs(Hm - this.anchor) ? mm : Hm;
        return gm.range(this.anchor, dm, void 0, void 0, Um)
      }
      eq(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == mm.anchor && this.head == mm.head && this.goalColumn == mm.goalColumn && (!Hm || !this.empty || this.assoc == mm.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(mm) {
        if (!mm || "number" != typeof mm.anchor || "number" != typeof mm.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return gm.range(mm.anchor, mm.head)
      }
      static create(mm, Hm, Um) {
        return new rm(mm, Hm, Um)
      }
    }
    class gm {
      constructor(mm, Hm) {
        this.ub = mm, this.mainIndex = Hm
      }
      map(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return mm.empty ? this : gm.create(this.ub.map((Um => Um.map(mm, Hm))), this.mainIndex)
      }
      eq(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.ub.length != mm.ub.length || this.mainIndex != mm.mainIndex) return !1;
        for (let Um = 0; Um < this.ub.length; Um++)
          if (!this.ub[Um].eq(mm.ub[Um], Hm)) return !1;
        return !0
      }
      get main() {
        return this.ub[this.mainIndex]
      }
      asSingle() {
        return 1 == this.ub.length ? this : new gm([this.main], 0)
      }
      addRange(mm) {
        let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return gm.create([mm].concat(this.ub), Hm ? 0 : this.mainIndex + 1)
      }
      replaceRange(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          Um = this.ub.slice();
        return Um[Hm] = mm, gm.create(Um, this.mainIndex)
      }
      toJSON() {
        return {
          ub: this.ub.map((mm => mm.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(mm) {
        if (!mm || !Array.isArray(mm.ub) || "number" != typeof mm.main || mm.main >= mm.ub.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new gm(mm.ub.map((mm => rm.fromJSON(mm))), mm.main)
      }
      static single(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
        return new gm([gm.range(mm, Hm)], 0)
      }
      static create(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == mm.length) throw new RangeError("A selection needs at least one range");
        for (let Um = 0, dm = 0; dm < mm.length; dm++) {
          let xm = mm[dm];
          if (xm.empty ? xm.from <= Um : xm.from < Um) return gm.normalized(mm.slice(), Hm);
          Um = xm.to
        }
        return new gm(mm, Hm)
      }
      static cursor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Um = arguments.length > 2 ? arguments[2] : void 0,
          dm = arguments.length > 3 ? arguments[3] : void 0;
        return rm.create(mm, mm, (0 == Hm ? 0 : Hm < 0 ? 8 : 16) | (null == Um ? 7 : Math.min(6, Um)) | (null !== dm && void 0 !== dm ? dm : 16777215) << 6)
      }
      static range(mm, Hm, Um, dm, xm) {
        let Am = (null !== Um && void 0 !== Um ? Um : 16777215) << 6 | (null == dm ? 7 : Math.min(6, dm));
        return xm || mm == Hm || (xm = Hm < mm ? 1 : -1), Hm < mm ? rm.create(Hm, mm, 48 | Am) : rm.create(mm, Hm, (xm ? xm < 0 ? 8 : 16 : 0) | Am)
      }
      static normalized(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Um = mm[Hm];
        mm.sort(((mm, Hm) => mm.from - Hm.from)), Hm = mm.indexOf(Um);
        for (let dm = 1; dm < mm.length; dm++) {
          let Um = mm[dm],
            xm = mm[dm - 1];
          if (Um.empty ? Um.from <= xm.to : Um.from < xm.to) {
            let Am = xm.from,
              Dm = Math.max(Um.to, xm.to);
            dm <= Hm && Hm--, mm.splice(--dm, 2, Um.anchor > Um.head ? gm.range(Dm, Am) : gm.range(Am, Dm))
          }
        }
        return new gm(mm, Hm)
      }
    }

    function ym(mm, Hm) {
      for (let Um of mm.ub)
        if (Um.to > Hm) throw new RangeError("Selection points outside of document")
    }
    let Em = 0;
    class Vm {
      constructor(mm, Hm, Um, dm, xm) {
        this.combine = mm, this.compareInput = Hm, this.compare = Um, this.isStatic = dm, this.id = Em++, this.default = mm([]), this.extensions = "function" == typeof xm ? xm(this) : xm
      }
      get reader() {
        return this
      }
      static define() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new Vm(mm.combine || (mm => mm), mm.compareInput || ((mm, Hm) => mm === Hm), mm.compare || (mm.combine ? (mm, Hm) => mm === Hm : Wm), !!mm.static, mm.enables)
      }
      of(mm) {
        return new Om([], this, 0, mm)
      }
      compute(mm, Hm) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Om(mm, this, 1, Hm)
      }
      computeN(mm, Hm) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Om(mm, this, 2, Hm)
      }
      from(mm, Hm) {
        return Hm || (Hm = mm => mm), this.compute([mm], (Um => Hm(Um.field(mm))))
      }
    }

    function Wm(mm, Hm) {
      return mm == Hm || mm.length == Hm.length && mm.every(((mm, Um) => mm === Hm[Um]))
    }
    class Om {
      constructor(mm, Hm, Um, dm) {
        this.dependencies = mm, this.facet = Hm, this.type = Um, this.value = dm, this.id = Em++
      }
      dynamicSlot(mm) {
        var Hm;
        let Um = this.value,
          dm = this.facet.compareInput,
          xm = this.id,
          Am = mm[xm] >> 1,
          Dm = 2 == this.type,
          Bm = !1,
          Pm = !1,
          Lm = [];
        for (let Fm of this.dependencies) "doc" == Fm ? Bm = !0 : "selection" == Fm ? Pm = !0 : 0 == (1 & (null !== (Hm = mm[Fm.id]) && void 0 !== Hm ? Hm : 1)) && Lm.push(mm[Fm.id]);
        return {
          create: mm => (mm.values[Am] = Um(mm), 1),
          update(mm, Hm) {
            if (Bm && Hm.docChanged || Pm && (Hm.docChanged || Hm.selection) || Gm(mm, Lm)) {
              let Hm = Um(mm);
              if (Dm ? !fm(Hm, mm.values[Am], dm) : !dm(Hm, mm.values[Am])) return mm.values[Am] = Hm, 1
            }
            return 0
          },
          reconfigure: (mm, Hm) => {
            let Bm, Pm = Hm.config.address[xm];
            if (null != Pm) {
              let xm = hH(Hm, Pm);
              if (this.dependencies.every((Um => Um instanceof Vm ? Hm.facet(Um) === mm.facet(Um) : !(Um instanceof im) || Hm.field(Um, !1) == mm.field(Um, !1))) || (Dm ? fm(Bm = Um(mm), xm, dm) : dm(Bm = Um(mm), xm))) return mm.values[Am] = xm, 0
            } else Bm = Um(mm);
            return mm.values[Am] = Bm, 1
          }
        }
      }
    }

    function fm(mm, Hm, Um) {
      if (mm.length != Hm.length) return !1;
      for (let dm = 0; dm < mm.length; dm++)
        if (!Um(mm[dm], Hm[dm])) return !1;
      return !0
    }

    function Gm(mm, Hm) {
      let Um = !1;
      for (let dm of Hm) 1 & FH(mm, dm) && (Um = !0);
      return Um
    }

    function wm(mm, Hm, Um) {
      let dm = Um.map((Hm => mm[Hm.id])),
        xm = Um.map((mm => mm.type)),
        Am = dm.filter((mm => !(1 & mm))),
        Dm = mm[Hm.id] >> 1;

      function Bm(mm) {
        let Um = [];
        for (let Hm = 0; Hm < dm.length; Hm++) {
          let Am = hH(mm, dm[Hm]);
          if (2 == xm[Hm])
            for (let mm of Am) Um.push(mm);
          else Um.push(Am)
        }
        return Hm.combine(Um)
      }
      return {
        create(mm) {
          for (let Hm of dm) FH(mm, Hm);
          return mm.values[Dm] = Bm(mm), 1
        },
        update(mm, Um) {
          if (!Gm(mm, Am)) return 0;
          let dm = Bm(mm);
          return Hm.compare(dm, mm.values[Dm]) ? 0 : (mm.values[Dm] = dm, 1)
        },
        reconfigure(mm, xm) {
          let Am = Gm(mm, dm),
            Pm = xm.config.facets[Hm.id],
            Lm = xm.facet(Hm);
          if (Pm && !Am && Wm(Um, Pm)) return mm.values[Dm] = Lm, 0;
          let Fm = Bm(mm);
          return Hm.compare(Fm, Lm) ? (mm.values[Dm] = Lm, 0) : (mm.values[Dm] = Fm, 1)
        }
      }
    }
    const Ym = Vm.define({
      static: !0
    });
    class im {
      constructor(mm, Hm, Um, dm, xm) {
        this.id = mm, this.createF = Hm, this.updateF = Um, this.compareF = dm, this.spec = xm, this.provides = void 0
      }
      static define(mm) {
        let Hm = new im(Em++, mm.create, mm.update, mm.compare || ((mm, Hm) => mm === Hm), mm);
        return mm.provide && (Hm.provides = mm.provide(Hm)), Hm
      }
      create(mm) {
        let Hm = mm.facet(Ym).find((mm => mm.field == this));
        return ((null === Hm || void 0 === Hm ? void 0 : Hm.create) || this.createF)(mm)
      }
      slot(mm) {
        let Hm = mm[this.id] >> 1;
        return {
          create: mm => (mm.values[Hm] = this.create(mm), 1),
          update: (mm, Um) => {
            let dm = mm.values[Hm],
              xm = this.updateF(dm, Um);
            return this.compareF(dm, xm) ? 0 : (mm.values[Hm] = xm, 1)
          },
          reconfigure: (mm, Um) => {
            let dm, xm = mm.facet(Ym),
              Am = Um.facet(Ym);
            return (dm = xm.find((mm => mm.field == this))) && dm != Am.find((mm => mm.field == this)) ? (mm.values[Hm] = dm.create(mm), 1) : null != Um.config.address[this.id] ? (mm.values[Hm] = Um.field(this), 0) : (mm.values[Hm] = this.create(mm), 1)
          }
        }
      }
      init(mm) {
        return [this, Ym.of({
          field: this,
          create: mm
        })]
      }
      get extension() {
        return this
      }
    }
    const mH = 4,
      HH = 3,
      UH = 2,
      dH = 1;

    function xH(mm) {
      return Hm => new DH(Hm, mm)
    }
    const AH = {
      highest: xH(0),
      high: xH(dH),
      default: xH(UH),
      low: xH(HH),
      lowest: xH(mH)
    };
    class DH {
      constructor(mm, Hm) {
        this.inner = mm, this.prec = Hm
      }
    }
    class BH {
      of(mm) {
        return new PH(this, mm)
      }
      reconfigure(mm) {
        return BH.reconfigure.of({
          compartment: this,
          extension: mm
        })
      }
      get(mm) {
        return mm.config.compartments.get(this)
      }
    }
    class PH {
      constructor(mm, Hm) {
        this.compartment = mm, this.inner = Hm
      }
    }
    class LH {
      constructor(mm, Hm, Um, dm, xm, Am) {
        for (this.base = mm, this.compartments = Hm, this.dynamicSlots = Um, this.address = dm, this.staticValues = xm, this.facets = Am, this.statusTemplate = []; this.statusTemplate.length < Um.length;) this.statusTemplate.push(0)
      }
      staticFacet(mm) {
        let Hm = this.address[mm.id];
        return null == Hm ? mm.default : this.staticValues[Hm >> 1]
      }
      static resolve(mm, Hm, Um) {
        let dm = [],
          xm = Object.create(null),
          Am = new Map;
        for (let hm of function(mm, Hm, Um) {
            let dm = [
                [],
                [],
                [],
                [],
                []
              ],
              xm = new Map;

            function Am(mm, Dm) {
              let Bm = xm.get(mm);
              if (null != Bm) {
                if (Bm <= Dm) return;
                let Hm = dm[Bm].indexOf(mm);
                Hm > -1 && dm[Bm].splice(Hm, 1), mm instanceof PH && Um.delete(mm.compartment)
              }
              if (xm.set(mm, Dm), Array.isArray(mm))
                for (let Hm of mm) Am(Hm, Dm);
              else if (mm instanceof PH) {
                if (Um.has(mm.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let dm = Hm.get(mm.compartment) || mm.inner;
                Um.set(mm.compartment, dm), Am(dm, Dm)
              } else if (mm instanceof DH) Am(mm.inner, mm.prec);
              else if (mm instanceof im) dm[Dm].push(mm), mm.provides && Am(mm.provides, Dm);
              else if (mm instanceof Om) dm[Dm].push(mm), mm.facet.extensions && Am(mm.facet.extensions, UH);
              else {
                let Hm = mm.extension;
                if (!Hm) throw new Error(`Unrecognized extension value in extension set (${mm}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                Am(Hm, Dm)
              }
            }
            return Am(mm, UH), dm.reduce(((mm, Hm) => mm.concat(Hm)))
          }(mm, Hm, Am)) hm instanceof im ? dm.push(hm) : (xm[hm.facet.id] || (xm[hm.facet.id] = [])).push(hm);
        let Dm = Object.create(null),
          Bm = [],
          Pm = [];
        for (let hm of dm) Dm[hm.id] = Pm.length << 1, Pm.push((mm => hm.slot(mm)));
        let Lm = null === Um || void 0 === Um ? void 0 : Um.config.facets;
        for (let hm in xm) {
          let mm = xm[hm],
            Hm = mm[0].facet,
            dm = Lm && Lm[hm] || [];
          if (mm.every((mm => 0 == mm.type)))
            if (Dm[Hm.id] = Bm.length << 1 | 1, Wm(dm, mm)) Bm.push(Um.facet(Hm));
            else {
              let dm = Hm.combine(mm.map((mm => mm.value)));
              Bm.push(Um && Hm.compare(dm, Um.facet(Hm)) ? Um.facet(Hm) : dm)
            }
          else {
            for (let Hm of mm) 0 == Hm.type ? (Dm[Hm.id] = Bm.length << 1 | 1, Bm.push(Hm.value)) : (Dm[Hm.id] = Pm.length << 1, Pm.push((mm => Hm.dynamicSlot(mm))));
            Dm[Hm.id] = Pm.length << 1, Pm.push((Um => wm(Um, Hm, mm)))
          }
        }
        let Fm = Pm.map((mm => mm(Dm)));
        return new LH(mm, Am, Fm, Dm, Bm, xm)
      }
    }

    function FH(mm, Hm) {
      if (1 & Hm) return 2;
      let Um = Hm >> 1,
        dm = mm.status[Um];
      if (4 == dm) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & dm) return dm;
      mm.status[Um] = 4;
      let xm = mm.computeSlot(mm, mm.config.dynamicSlots[Um]);
      return mm.status[Um] = 2 | xm
    }

    function hH(mm, Hm) {
      return 1 & Hm ? mm.config.staticValues[Hm >> 1] : mm.values[Hm >> 1]
    }
    const bH = Vm.define(),
      aH = Vm.define({
        combine: mm => mm.some((mm => mm)),
        static: !0
      }),
      kH = Vm.define({
        combine: mm => mm.length ? mm[0] : void 0,
        static: !0
      }),
      RH = Vm.define(),
      lH = Vm.define(),
      IH = Vm.define(),
      NH = Vm.define({
        combine: mm => !!mm.length && mm[0]
      });
    class sH {
      constructor(mm, Hm) {
        this.type = mm, this.value = Hm
      }
      static define() {
        return new pH
      }
    }
    class pH {
      of(mm) {
        return new sH(this, mm)
      }
    }
    class MH {
      constructor(mm) {
        this.map = mm
      }
      of(mm) {
        return new KH(this, mm)
      }
    }
    class KH {
      constructor(mm, Hm) {
        this.type = mm, this.value = Hm
      }
      map(mm) {
        let Hm = this.type.map(this.value, mm);
        return void 0 === Hm ? void 0 : Hm == this.value ? this : new KH(this.type, Hm)
      }
      is(mm) {
        return this.type == mm
      }
      static define() {
        return new MH((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (mm => mm))
      }
      static mapEffects(mm, Hm) {
        if (!mm.length) return mm;
        let Um = [];
        for (let dm of mm) {
          let mm = dm.map(Hm);
          mm && Um.push(mm)
        }
        return Um
      }
    }
    KH.reconfigure = KH.define(), KH.appendConfig = KH.define();
    class QH {
      constructor(mm, Hm, Um, dm, xm, Am) {
        this.startState = mm, this.changes = Hm, this.selection = Um, this.effects = dm, this.annotations = xm, this.scrollIntoView = Am, this._doc = null, this._state = null, Um && ym(Um, Hm.newLength), xm.some((mm => mm.type == QH.time)) || (this.annotations = xm.concat(QH.time.of(Date.now())))
      }
      static create(mm, Hm, Um, dm, xm, Am) {
        return new QH(mm, Hm, Um, dm, xm, Am)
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
        for (let Hm of this.annotations)
          if (Hm.type == mm) return Hm.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(mm) {
        let Hm = this.annotation(QH.userEvent);
        return !(!Hm || !(Hm == mm || Hm.length > mm.length && Hm.slice(0, mm.length) == mm && "." == Hm[mm.length]))
      }
    }

    function qH(mm, Hm) {
      let Um = [];
      for (let dm = 0, xm = 0;;) {
        let Am, Dm;
        if (dm < mm.length && (xm == Hm.length || Hm[xm] >= mm[dm])) Am = mm[dm++], Dm = mm[dm++];
        else {
          if (!(xm < Hm.length)) return Um;
          Am = Hm[xm++], Dm = Hm[xm++]
        }!Um.length || Um[Um.length - 1] < Am ? Um.push(Am, Dm) : Um[Um.length - 1] < Dm && (Um[Um.length - 1] = Dm)
      }
    }

    function cH(mm, Hm, Um) {
      var dm;
      let xm, Am, Dm;
      return Um ? (xm = Hm.changes, Am = om.empty(Hm.changes.length), Dm = mm.changes.compose(Hm.changes)) : (xm = Hm.changes.map(mm.changes), Am = mm.changes.mapDesc(Hm.changes, !0), Dm = mm.changes.compose(xm)), {
        changes: Dm,
        selection: Hm.selection ? Hm.selection.map(Am) : null === (dm = mm.selection) || void 0 === dm ? void 0 : dm.map(xm),
        effects: KH.mapEffects(mm.effects, xm).concat(KH.mapEffects(Hm.effects, Am)),
        annotations: mm.annotations.length ? mm.annotations.concat(Hm.annotations) : Hm.annotations,
        scrollIntoView: mm.scrollIntoView || Hm.scrollIntoView
      }
    }

    function vH(mm, Hm, Um) {
      let dm = Hm.selection,
        xm = jH(Hm.annotations);
      return Hm.userEvent && (xm = xm.concat(QH.userEvent.of(Hm.userEvent))), {
        changes: Hm.changes instanceof om ? Hm.changes : om.of(Hm.changes || [], Um, mm.facet(kH)),
        selection: dm && (dm instanceof gm ? dm : gm.single(dm.anchor, dm.head)),
        effects: jH(Hm.effects),
        annotations: xm,
        scrollIntoView: !!Hm.scrollIntoView
      }
    }

    function XH(mm, Hm, Um) {
      let dm = vH(mm, Hm.length ? Hm[0] : {}, mm.doc.length);
      Hm.length && !1 === Hm[0].filter && (Um = !1);
      for (let Am = 1; Am < Hm.length; Am++) {
        !1 === Hm[Am].filter && (Um = !1);
        let xm = !!Hm[Am].sequential;
        dm = cH(dm, vH(mm, Hm[Am], xm ? dm.changes.newLength : mm.doc.length), xm)
      }
      let xm = QH.create(mm, dm.changes, dm.selection, dm.effects, dm.annotations, dm.scrollIntoView);
      return function(mm) {
        let Hm = mm.startState,
          Um = Hm.facet(IH),
          dm = mm;
        for (let xm = Um.length - 1; xm >= 0; xm--) {
          let Am = Um[xm](mm);
          Am && Object.keys(Am).length && (dm = cH(dm, vH(Hm, Am, mm.changes.newLength), !0))
        }
        return dm == mm ? mm : QH.create(Hm, mm.changes, mm.selection, dm.effects, dm.annotations, dm.scrollIntoView)
      }(Um ? function(mm) {
        let Hm = mm.startState,
          Um = !0;
        for (let xm of Hm.facet(RH)) {
          let Hm = xm(mm);
          if (!1 === Hm) {
            Um = !1;
            break
          }
          Array.isArray(Hm) && (Um = !0 === Um ? Hm : qH(Um, Hm))
        }
        if (!0 !== Um) {
          let dm, xm;
          if (!1 === Um) xm = mm.changes.invertedDesc, dm = om.empty(Hm.doc.length);
          else {
            let Hm = mm.changes.filter(Um);
            dm = Hm.changes, xm = Hm.filtered.mapDesc(Hm.changes).invertedDesc
          }
          mm = QH.create(Hm, dm, mm.selection && mm.selection.map(xm), KH.mapEffects(mm.effects, xm), mm.annotations, mm.scrollIntoView)
        }
        let dm = Hm.facet(lH);
        for (let xm = dm.length - 1; xm >= 0; xm--) {
          let Um = dm[xm](mm);
          mm = Um instanceof QH ? Um : Array.isArray(Um) && 1 == Um.length && Um[0] instanceof QH ? Um[0] : XH(Hm, jH(Um), !1)
        }
        return mm
      }(xm) : xm)
    }
    QH.time = sH.define(), QH.userEvent = sH.define(), QH.addToHistory = sH.define(), QH.remote = sH.define();
    const tH = [];

    function jH(mm) {
      return null == mm ? tH : Array.isArray(mm) ? mm : [mm]
    }
    var ZH = function(mm) {
      return mm[mm.Word = 0] = "Word", mm[mm.Space = 1] = "Space", mm[mm.Other = 2] = "Other", mm
    }(ZH || (ZH = {}));
    const CH = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let nH;
    try {
      nH = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (dU) {}

    function oH(mm) {
      return Hm => {
        if (!/\S/.test(Hm)) return ZH.Space;
        if (function(mm) {
            if (nH) return nH.test(mm);
            for (let Hm = 0; Hm < mm.length; Hm++) {
              let Um = mm[Hm];
              if (/\w/.test(Um) || Um > "\x80" && (Um.toUpperCase() != Um.toLowerCase() || CH.test(Um))) return !0
            }
            return !1
          }(Hm)) return ZH.Word;
        for (let Um = 0; Um < mm.length; Um++)
          if (Hm.indexOf(mm[Um]) > -1) return ZH.Word;
        return ZH.Other
      }
    }
    class zH {
      constructor(mm, Hm, Um, dm, xm, Am) {
        this.config = mm, this.doc = Hm, this.selection = Um, this.values = dm, this.status = mm.statusTemplate.slice(), this.computeSlot = xm, Am && (Am._state = this);
        for (let Dm = 0; Dm < this.config.dynamicSlots.length; Dm++) FH(this, Dm << 1);
        this.computeSlot = null
      }
      field(mm) {
        let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Um = this.config.address[mm.id];
        if (null != Um) return FH(this, Um), hH(this, Um);
        if (Hm) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
        return XH(this, Hm, !0)
      }
      applyTransaction(mm) {
        let Hm, Um = this.config,
          {
            base: dm,
            compartments: xm
          } = Um;
        for (let Dm of mm.effects) Dm.is(BH.reconfigure) ? (Um && (xm = new Map, Um.compartments.forEach(((mm, Hm) => xm.set(Hm, mm))), Um = null), xm.set(Dm.value.compartment, Dm.value.extension)) : Dm.is(KH.reconfigure) ? (Um = null, dm = Dm.value) : Dm.is(KH.appendConfig) && (Um = null, dm = jH(dm).concat(Dm.value));
        if (Um) Hm = mm.startState.values.slice();
        else {
          Um = LH.resolve(dm, xm, this), Hm = new zH(Um, this.doc, this.selection, Um.dynamicSlots.map((() => null)), ((mm, Hm) => Hm.reconfigure(mm, this)), null).values
        }
        let Am = mm.startState.facet(aH) ? mm.newSelection : mm.newSelection.asSingle();
        new zH(Um, mm.newDoc, Am, Hm, ((Hm, Um) => Um.update(Hm, mm)), mm)
      }
      replaceSelection(mm) {
        return "string" == typeof mm && (mm = this.toText(mm)), this.changeByRange((Hm => ({
          changes: {
            from: Hm.from,
            to: Hm.to,
            insert: mm
          },
          range: gm.cursor(Hm.from + mm.length)
        })))
      }
      changeByRange(mm) {
        let Hm = this.selection,
          Um = mm(Hm.ub[0]),
          dm = this.changes(Um.changes),
          xm = [Um.range],
          Am = jH(Um.effects);
        for (let Dm = 1; Dm < Hm.ub.length; Dm++) {
          let Um = mm(Hm.ub[Dm]),
            Bm = this.changes(Um.changes),
            Pm = Bm.map(dm);
          for (let mm = 0; mm < Dm; mm++) xm[mm] = xm[mm].map(Pm);
          let Lm = dm.mapDesc(Bm, !0);
          xm.push(Um.range.map(Lm)), dm = dm.compose(Pm), Am = KH.mapEffects(Am, Pm).concat(KH.mapEffects(jH(Um.effects), Lm))
        }
        return {
          changes: dm,
          selection: gm.create(xm, Hm.mainIndex),
          effects: Am
        }
      }
      changes() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return mm instanceof om ? mm : om.of(mm, this.doc.length, this.facet(zH.lineSeparator))
      }
      toText(mm) {
        return Rm.of(mm.split(this.facet(zH.lineSeparator) || Zm))
      }
      sliceDoc() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(mm, Hm, this.lineBreak)
      }
      facet(mm) {
        let Hm = this.config.address[mm.id];
        return null == Hm ? mm.default : (FH(this, Hm), hH(this, Hm))
      }
      toJSON(mm) {
        let Hm = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (mm)
          for (let Um in mm) {
            let dm = mm[Um];
            dm instanceof im && null != this.config.address[dm.id] && (Hm[Um] = dm.spec.toJSON(this.field(mm[Um]), this))
          }
        return Hm
      }
      static fromJSON(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Um = arguments.length > 2 ? arguments[2] : void 0;
        if (!mm || "string" != typeof mm.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let dm = [];
        if (Um)
          for (let xm in Um)
            if (Object.prototype.hasOwnProperty.call(mm, xm)) {
              let Hm = Um[xm],
                Am = mm[xm];
              dm.push(Hm.init((mm => Hm.spec.fromJSON(Am, mm))))
            } return zH.create({
          doc: mm.doc,
          selection: gm.fromJSON(mm.selection),
          extensions: Hm.extensions ? dm.concat([Hm.extensions]) : dm
        })
      }
      static create() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Hm = LH.resolve(mm.extensions || [], new Map),
          Um = mm.doc instanceof Rm ? mm.doc : Rm.of((mm.doc || "").split(Hm.staticFacet(zH.lineSeparator) || Zm)),
          dm = mm.selection ? mm.selection instanceof gm ? mm.selection : gm.single(mm.selection.anchor, mm.selection.head) : gm.single(0);
        return ym(dm, Um.length), Hm.staticFacet(aH) || (dm = dm.asSingle()), new zH(Hm, Um, dm, Hm.dynamicSlots.map((() => null)), ((mm, Hm) => Hm.create(mm)), null)
      }
      get tabSize() {
        return this.facet(zH.tabSize)
      }
      get lineBreak() {
        return this.facet(zH.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(NH)
      }
      phrase(mm) {
        for (var Hm = arguments.length, Um = new Array(Hm > 1 ? Hm - 1 : 0), dm = 1; dm < Hm; dm++) Um[dm - 1] = arguments[dm];
        for (let xm of this.facet(zH.phrases))
          if (Object.prototype.hasOwnProperty.call(xm, mm)) {
            mm = xm[mm];
            break
          } return Um.length && (mm = mm.replace(/\$(\$|\d*)/g, ((mm, Hm) => {
          if ("$" == Hm) return "$";
          let dm = +(Hm || 1);
          return !dm || dm > Um.length ? mm : Um[dm - 1]
        }))), mm
      }
      languageDataAt(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          dm = [];
        for (let xm of this.facet(bH))
          for (let Am of xm(this, Hm, Um)) Object.prototype.hasOwnProperty.call(Am, mm) && dm.push(Am[mm]);
        return dm
      }
      charCategorizer(mm) {
        let Hm = this.languageDataAt("wordChars", mm);
        return oH(Hm.length ? Hm[0] : "")
      }
      wordAt(mm) {
        let {
          text: Hm,
          from: Um,
          length: dm
        } = this.doc.lineAt(mm), xm = this.charCategorizer(mm), Am = mm - Um, Dm = mm - Um;
        for (; Am > 0;) {
          let mm = cm(Hm, Am, !1);
          if (xm(Hm.slice(mm, Am)) != ZH.Word) break;
          Am = mm
        }
        for (; Dm < dm;) {
          let mm = cm(Hm, Dm);
          if (xm(Hm.slice(Dm, mm)) != ZH.Word) break;
          Dm = mm
        }
        return Am == Dm ? null : gm.range(Am + Um, Dm + Um)
      }
    }

    function JH(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        dm = {};
      for (let xm of mm)
        for (let mm of Object.keys(xm)) {
          let Hm = xm[mm],
            Am = dm[mm];
          if (void 0 === Am) dm[mm] = Hm;
          else if (Am === Hm || void 0 === Hm);
          else {
            if (!Object.hasOwnProperty.call(Um, mm)) throw new Error("Config merge conflict for field " + mm);
            dm[mm] = Um[mm](Am, Hm)
          }
        }
      for (let xm in Hm) void 0 === dm[xm] && (dm[xm] = Hm[xm]);
      return dm
    }
    zH.allowMultipleSelections = aH, zH.tabSize = Vm.define({
      combine: mm => mm.length ? mm[0] : 4
    }), zH.lineSeparator = kH, zH.readOnly = NH, zH.phrases = Vm.define({
      compare(mm, Hm) {
        let Um = Object.keys(mm),
          dm = Object.keys(Hm);
        return Um.length == dm.length && Um.every((Um => mm[Um] == Hm[Um]))
      }
    }), zH.languageData = bH, zH.changeFilter = RH, zH.transactionFilter = lH, zH.transactionExtender = IH, BH.reconfigure = KH.define();
    class uH {
      eq(mm) {
        return this == mm
      }
      range(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
        return eH.create(mm, Hm, this)
      }
    }

    function TH(mm, Hm) {
      return mm == Hm || mm.constructor == Hm.constructor && mm.eq(Hm)
    }
    uH.prototype.startSide = uH.prototype.endSide = 0, uH.prototype.point = !1, uH.prototype.mapMode = Cm.TrackDel;
    class eH {
      constructor(mm, Hm, Um) {
        this.from = mm, this.to = Hm, this.value = Um
      }
      static create(mm, Hm, Um) {
        return new eH(mm, Hm, Um)
      }
    }

    function SH(mm, Hm) {
      return mm.from - Hm.from || mm.value.startSide - Hm.value.startSide
    }
    class rH {
      constructor(mm, Hm, Um, dm) {
        this.from = mm, this.to = Hm, this.value = Um, this.maxPoint = dm
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          xm = Um ? this.to : this.from;
        for (let Am = dm, Dm = xm.length;;) {
          if (Am == Dm) return Am;
          let dm = Am + Dm >> 1,
            Bm = xm[dm] - mm || (Um ? this.value[dm].endSide : this.value[dm].startSide) - Hm;
          if (dm == Am) return Bm >= 0 ? Am : Dm;
          Bm >= 0 ? Dm = dm : Am = dm + 1
        }
      }
      between(mm, Hm, Um, dm) {
        for (let xm = this.findIndex(Hm, -1e9, !0), Am = this.findIndex(Um, 1e9, !1, xm); xm < Am; xm++)
          if (!1 === dm(this.from[xm] + mm, this.to[xm] + mm, this.value[xm])) return !1
      }
      map(mm, Hm) {
        let Um = [],
          dm = [],
          xm = [],
          Am = -1,
          Dm = -1;
        for (let Bm = 0; Bm < this.value.length; Bm++) {
          let Pm, Lm, Fm = this.value[Bm],
            hm = this.from[Bm] + mm,
            bm = this.to[Bm] + mm;
          if (hm == bm) {
            let mm = Hm.mapPos(hm, Fm.startSide, Fm.mapMode);
            if (null == mm) continue;
            if (Pm = Lm = mm, Fm.startSide != Fm.endSide && (Lm = Hm.mapPos(hm, Fm.endSide), Lm < Pm)) continue
          } else if (Pm = Hm.mapPos(hm, Fm.startSide), Lm = Hm.mapPos(bm, Fm.endSide), Pm > Lm || Pm == Lm && Fm.startSide > 0 && Fm.endSide <= 0) continue;
          (Lm - Pm || Fm.endSide - Fm.startSide) < 0 || (Am < 0 && (Am = Pm), Fm.point && (Dm = Math.max(Dm, Lm - Pm)), Um.push(Fm), dm.push(Pm - Am), xm.push(Lm - Am))
        }
        return {
          mapped: Um.length ? new rH(dm, xm, Um, Dm) : null,
          pos: Am
        }
      }
    }
    class gH {
      constructor(mm, Hm, Um, dm) {
        this.chunkPos = mm, this.chunk = Hm, this.nextLayer = Um, this.maxPoint = dm
      }
      static create(mm, Hm, Um, dm) {
        return new gH(mm, Hm, Um, dm)
      }
      get length() {
        let mm = this.chunk.length - 1;
        return mm < 0 ? 0 : Math.max(this.chunkEnd(mm), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let mm = this.nextLayer.size;
        for (let Hm of this.chunk) mm += Hm.value.length;
        return mm
      }
      chunkEnd(mm) {
        return this.chunkPos[mm] + this.chunk[mm].length
      }
      update(mm) {
        let {
          add: Hm = [],
          sort: Um = !1,
          filterFrom: dm = 0,
          filterTo: xm = this.length
        } = mm, Am = mm.filter;
        if (0 == Hm.length && !Am) return this;
        if (Um && (Hm = Hm.slice().sort(SH)), this.isEmpty) return Hm.length ? gH.of(Hm) : this;
        let Dm = new VH(this, null, -1).goto(0),
          Bm = 0,
          Pm = [],
          Lm = new yH;
        for (; Dm.value || Bm < Hm.length;)
          if (Bm < Hm.length && (Dm.from - Hm[Bm].from || Dm.startSide - Hm[Bm].value.startSide) >= 0) {
            let mm = Hm[Bm++];
            Lm.addInner(mm.from, mm.to, mm.value) || Pm.push(mm)
          } else 1 == Dm.rangeIndex && Dm.chunkIndex < this.chunk.length && (Bm == Hm.length || this.chunkEnd(Dm.chunkIndex) < Hm[Bm].from) && (!Am || dm > this.chunkEnd(Dm.chunkIndex) || xm < this.chunkPos[Dm.chunkIndex]) && Lm.addChunk(this.chunkPos[Dm.chunkIndex], this.chunk[Dm.chunkIndex]) ? Dm.nextChunk() : ((!Am || dm > Dm.to || xm < Dm.from || Am(Dm.from, Dm.to, Dm.value)) && (Lm.addInner(Dm.from, Dm.to, Dm.value) || Pm.push(eH.create(Dm.from, Dm.to, Dm.value))), Dm.next());
        return Lm.finishInner(this.nextLayer.isEmpty && !Pm.length ? gH.empty : this.nextLayer.update({
          add: Pm,
          filter: Am,
          filterFrom: dm,
          filterTo: xm
        }))
      }
      map(mm) {
        if (mm.empty || this.isEmpty) return this;
        let Hm = [],
          Um = [],
          dm = -1;
        for (let Am = 0; Am < this.chunk.length; Am++) {
          let xm = this.chunkPos[Am],
            Dm = this.chunk[Am],
            Bm = mm.touchesRange(xm, xm + Dm.length);
          if (!1 === Bm) dm = Math.max(dm, Dm.maxPoint), Hm.push(Dm), Um.push(mm.mapPos(xm));
          else if (!0 === Bm) {
            let {
              mapped: Am,
              pos: Bm
            } = Dm.map(xm, mm);
            Am && (dm = Math.max(dm, Am.maxPoint), Hm.push(Am), Um.push(Bm))
          }
        }
        let xm = this.nextLayer.map(mm);
        return 0 == Hm.length ? xm : new gH(Um, Hm, xm || gH.empty, dm)
      }
      between(mm, Hm, Um) {
        if (!this.isEmpty) {
          for (let dm = 0; dm < this.chunk.length; dm++) {
            let xm = this.chunkPos[dm],
              Am = this.chunk[dm];
            if (Hm >= xm && mm <= xm + Am.length && !1 === Am.between(xm, mm - xm, Hm - xm, Um)) return
          }
          this.nextLayer.between(mm, Hm, Um)
        }
      }
      iter() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return WH.from([this]).goto(mm)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return WH.from(mm).goto(Hm)
      }
      static compare(mm, Hm, Um, dm) {
        let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Am = mm.filter((mm => mm.maxPoint > 0 || !mm.isEmpty && mm.maxPoint >= xm)),
          Dm = Hm.filter((mm => mm.maxPoint > 0 || !mm.isEmpty && mm.maxPoint >= xm)),
          Bm = EH(Am, Dm, Um),
          Pm = new fH(Am, Bm, xm),
          Lm = new fH(Dm, Bm, xm);
        Um.iterGaps(((mm, Hm, Um) => GH(Pm, mm, Lm, Hm, Um, dm))), Um.empty && 0 == Um.length && GH(Pm, 0, Lm, 0, 0, dm)
      }
      static eq(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dm = arguments.length > 3 ? arguments[3] : void 0;
        null == dm && (dm = 999999999);
        let xm = mm.filter((mm => !mm.isEmpty && Hm.indexOf(mm) < 0)),
          Am = Hm.filter((Hm => !Hm.isEmpty && mm.indexOf(Hm) < 0));
        if (xm.length != Am.length) return !1;
        if (!xm.length) return !0;
        let Dm = EH(xm, Am),
          Bm = new fH(xm, Dm, 0).goto(Um),
          Pm = new fH(Am, Dm, 0).goto(Um);
        for (;;) {
          if (Bm.to != Pm.to || !wH(Bm.active, Pm.active) || Bm.point && (!Pm.point || !TH(Bm.point, Pm.point))) return !1;
          if (Bm.to > dm) return !0;
          Bm.next(), Pm.next()
        }
      }
      static spans(mm, Hm, Um, dm) {
        let xm = new fH(mm, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(Hm),
          Am = Hm,
          Dm = xm.openStart;
        for (;;) {
          let mm = Math.min(xm.to, Um);
          if (xm.point) {
            let Um = xm.activeForPoint(xm.to),
              Bm = xm.pointFrom < Hm ? Um.length + 1 : xm.point.startSide < 0 ? Um.length : Math.min(Um.length, Dm);
            dm.point(Am, mm, xm.point, Um, Bm, xm.pointRank), Dm = Math.min(xm.openEnd(mm), Um.length)
          } else mm > Am && (dm.span(Am, mm, xm.active, Dm), Dm = xm.openEnd(mm));
          if (xm.to > Um) return Dm + (xm.point && xm.to > Um ? 1 : 0);
          Am = xm.to, xm.next()
        }
      }
      static of (mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Um = new yH;
        for (let dm of mm instanceof eH ? [mm] : Hm ? function(mm) {
            if (mm.length > 1)
              for (let Hm = mm[0], Um = 1; Um < mm.length; Um++) {
                let dm = mm[Um];
                if (SH(Hm, dm) > 0) return mm.slice().sort(SH);
                Hm = dm
              }
            return mm
          }(mm) : mm) Um.add(dm.from, dm.to, dm.value);
        return Um.finish()
      }
      static join(mm) {
        if (!mm.length) return gH.empty;
        let Hm = mm[mm.length - 1];
        for (let Um = mm.length - 2; Um >= 0; Um--)
          for (let dm = mm[Um]; dm != gH.empty; dm = dm.nextLayer) Hm = new gH(dm.chunkPos, dm.chunk, Hm, Math.max(dm.maxPoint, Hm.maxPoint));
        return Hm
      }
    }
    gH.empty = new gH([], [], null, -1), gH.empty.nextLayer = gH.empty;
    class yH {
      finishChunk(mm) {
        this.chunks.push(new rH(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, mm && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(mm, Hm, Um) {
        this.addInner(mm, Hm, Um) || (this.nextLayer || (this.nextLayer = new yH)).add(mm, Hm, Um)
      }
      addInner(mm, Hm, Um) {
        let dm = mm - this.lastTo || Um.startSide - this.last.endSide;
        if (dm <= 0 && (mm - this.lastFrom || Um.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(dm < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = mm), this.from.push(mm - this.chunkStart), this.to.push(Hm - this.chunkStart), this.last = Um, this.lastFrom = mm, this.lastTo = Hm, this.value.push(Um), Um.point && (this.maxPoint = Math.max(this.maxPoint, Hm - mm)), !0)
      }
      addChunk(mm, Hm) {
        if ((mm - this.lastTo || Hm.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, Hm.maxPoint), this.chunks.push(Hm), this.chunkPos.push(mm);
        let Um = Hm.value.length - 1;
        return this.last = Hm.value[Um], this.lastFrom = Hm.from[Um] + mm, this.lastTo = Hm.to[Um] + mm, !0
      }
      finish() {
        return this.finishInner(gH.empty)
      }
      finishInner(mm) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return mm;
        let Hm = gH.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(mm) : mm, this.setMaxPoint);
        return this.from = null, Hm
      }
    }

    function EH(mm, Hm, Um) {
      let dm = new Map;
      for (let Am of mm)
        for (let mm = 0; mm < Am.chunk.length; mm++) Am.chunk[mm].maxPoint <= 0 && dm.set(Am.chunk[mm], Am.chunkPos[mm]);
      let xm = new Set;
      for (let Am of Hm)
        for (let mm = 0; mm < Am.chunk.length; mm++) {
          let Hm = dm.get(Am.chunk[mm]);
          null == Hm || (Um ? Um.mapPos(Hm) : Hm) != Am.chunkPos[mm] || (null === Um || void 0 === Um ? void 0 : Um.touchesRange(Hm, Hm + Am.chunk[mm].length)) || xm.add(Am.chunk[mm])
        }
      return xm
    }
    class VH {
      constructor(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = mm, this.skip = Hm, this.minPoint = Um, this.rank = dm
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(mm, Hm, !1), this
      }
      gotoInner(mm, Hm, Um) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let Hm = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(Hm) || this.layer.chunkEnd(this.chunkIndex) < mm || Hm.maxPoint < this.minPoint)) break;
          this.chunkIndex++, Um = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let dm = this.layer.chunk[this.chunkIndex].findIndex(mm - this.layer.chunkPos[this.chunkIndex], Hm, !0);
          (!Um || this.rangeIndex < dm) && this.setRangeIndex(dm)
        }
        this.next()
      }
      forward(mm, Hm) {
        (this.to - mm || this.endSide - Hm) < 0 && this.gotoInner(mm, Hm, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let mm = this.layer.chunkPos[this.chunkIndex],
              Hm = this.layer.chunk[this.chunkIndex],
              Um = mm + Hm.from[this.rangeIndex];
            if (this.from = Um, this.to = mm + Hm.to[this.rangeIndex], this.value = Hm.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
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
    class WH {
      constructor(mm) {
        this.heap = mm
      }
      static from(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          dm = [];
        for (let xm = 0; xm < mm.length; xm++)
          for (let Am = mm[xm]; !Am.isEmpty; Am = Am.nextLayer) Am.maxPoint >= Um && dm.push(new VH(Am, Hm, Um, xm));
        return 1 == dm.length ? dm[0] : new WH(dm)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let Um of this.heap) Um.goto(mm, Hm);
        for (let Um = this.heap.length >> 1; Um >= 0; Um--) OH(this.heap, Um);
        return this.next(), this
      }
      forward(mm, Hm) {
        for (let Um of this.heap) Um.forward(mm, Hm);
        for (let Um = this.heap.length >> 1; Um >= 0; Um--) OH(this.heap, Um);
        (this.to - mm || this.value.endSide - Hm) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let mm = this.heap[0];
          this.from = mm.from, this.to = mm.to, this.value = mm.value, this.rank = mm.rank, mm.value && mm.next(), OH(this.heap, 0)
        }
      }
    }

    function OH(mm, Hm) {
      for (let Um = mm[Hm];;) {
        let dm = 1 + (Hm << 1);
        if (dm >= mm.length) break;
        let xm = mm[dm];
        if (dm + 1 < mm.length && xm.compare(mm[dm + 1]) >= 0 && (xm = mm[dm + 1], dm++), Um.compare(xm) < 0) break;
        mm[dm] = Um, mm[Hm] = xm, Hm = dm
      }
    }
    class fH {
      constructor(mm, Hm, Um) {
        this.minPoint = Um, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = WH.from(mm, Hm, Um)
      }
      goto(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(mm, Hm), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = mm, this.endSide = Hm, this.openStart = -1, this.next(), this
      }
      forward(mm, Hm) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - mm || this.active[this.minActive].endSide - Hm) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(mm, Hm)
      }
      removeActive(mm) {
        YH(this.active, mm), YH(this.activeTo, mm), YH(this.activeRank, mm), this.minActive = mU(this.active, this.activeTo)
      }
      addActive(mm) {
        let Hm = 0,
          {
            value: Um,
            to: dm,
            rank: xm
          } = this.cursor;
        for (; Hm < this.activeRank.length && (xm - this.activeRank[Hm] || dm - this.activeTo[Hm]) > 0;) Hm++;
        iH(this.active, Hm, Um), iH(this.activeTo, Hm, dm), iH(this.activeRank, Hm, xm), mm && iH(mm, Hm, this.cursor.from), this.minActive = mU(this.active, this.activeTo)
      }
      next() {
        let mm = this.to,
          Hm = this.point;
        this.point = null;
        let Um = this.openStart < 0 ? [] : null;
        for (;;) {
          let dm = this.minActive;
          if (dm > -1 && (this.activeTo[dm] - this.cursor.from || this.active[dm].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[dm] > mm) {
              this.to = this.activeTo[dm], this.endSide = this.active[dm].endSide;
              break
            }
            this.removeActive(dm), Um && YH(Um, dm)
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
                if (!(Hm && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = mm, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = mm.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(Um), this.cursor.next()
            }
          }
        }
        if (Um) {
          this.openStart = 0;
          for (let Hm = Um.length - 1; Hm >= 0 && Um[Hm] < mm; Hm--) this.openStart++
        }
      }
      activeForPoint(mm) {
        if (!this.active.length) return this.active;
        let Hm = [];
        for (let Um = this.active.length - 1; Um >= 0 && !(this.activeRank[Um] < this.pointRank); Um--)(this.activeTo[Um] > mm || this.activeTo[Um] == mm && this.active[Um].endSide >= this.point.endSide) && Hm.push(this.active[Um]);
        return Hm.reverse()
      }
      openEnd(mm) {
        let Hm = 0;
        for (let Um = this.activeTo.length - 1; Um >= 0 && this.activeTo[Um] > mm; Um--) Hm++;
        return Hm
      }
    }

    function GH(mm, Hm, Um, dm, xm, Am) {
      mm.goto(Hm), Um.goto(dm);
      let Dm = dm + xm,
        Bm = dm,
        Pm = dm - Hm,
        Lm = !!Am.boundChange;
      for (let Fm = !1;;) {
        let Hm = mm.to + Pm - Um.to,
          dm = Hm || mm.endSide - Um.endSide,
          xm = dm < 0 ? mm.to + Pm : Um.to,
          hm = Math.min(xm, Dm);
        if (mm.point || Um.point ? (mm.point && Um.point && TH(mm.point, Um.point) && wH(mm.activeForPoint(mm.to), Um.activeForPoint(Um.to)) || Am.comparePoint(Bm, hm, mm.point, Um.point), Fm = !1) : (Fm && Am.boundChange(Bm), hm > Bm && !wH(mm.active, Um.active) && Am.compareRange(Bm, hm, mm.active, Um.active), Lm && hm < Dm && (Hm || mm.openEnd(xm) != Um.openEnd(xm)) && (Fm = !0)), xm > Dm) break;
        Bm = xm, dm <= 0 && mm.next(), dm >= 0 && Um.next()
      }
    }

    function wH(mm, Hm) {
      if (mm.length != Hm.length) return !1;
      for (let Um = 0; Um < mm.length; Um++)
        if (mm[Um] != Hm[Um] && !TH(mm[Um], Hm[Um])) return !1;
      return !0
    }

    function YH(mm, Hm) {
      for (let Um = Hm, dm = mm.length - 1; Um < dm; Um++) mm[Um] = mm[Um + 1];
      mm.pop()
    }

    function iH(mm, Hm, Um) {
      for (let dm = mm.length - 1; dm >= Hm; dm--) mm[dm + 1] = mm[dm];
      mm[Hm] = Um
    }

    function mU(mm, Hm) {
      let Um = -1,
        dm = 1e9;
      for (let xm = 0; xm < Hm.length; xm++)(Hm[xm] - dm || mm[xm].endSide - mm[Um].endSide) < 0 && (Um = xm, dm = Hm[xm]);
      return Um
    }

    function HU(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mm.length,
        dm = 0;
      for (let xm = 0; xm < Um && xm < mm.length;) 9 == mm.charCodeAt(xm) ? (dm += Hm - dm % Hm, xm++) : (dm++, xm = cm(mm, xm));
      return dm
    }

    function UU(mm, Hm, Um, dm) {
      for (let xm = 0, Am = 0;;) {
        if (Am >= Hm) return xm;
        if (xm == mm.length) break;
        Am += 9 == mm.charCodeAt(xm) ? Um - Am % Um : 1, xm = cm(mm, xm)
      }
      return !0 === dm ? -1 : mm.length
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);