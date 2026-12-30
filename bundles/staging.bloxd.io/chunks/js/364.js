export const id = 364;
export const ids = [364];
export const modules = {
  55133: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => nd,
      e: () => aw,
      ChangeSet: () => Aw,
      i: () => Ud,
      k: () => Qw,
      l: () => qd,
      m: () => ew,
      p: () => iw,
      r: () => od,
      x: () => zd,
      u: () => ed,
      z: () => rd,
      B: () => Nd,
      F: () => gw,
      H: () => Yw,
      J: () => Pd,
      K: () => Jw,
      O: () => Tw,
      Q: () => ud,
      T: () => sx,
      V: () => fw,
      Y: () => Kx,
      Z: () => pw
    });
    let sw = [],
      Kw = [];

    function ow(ww) {
      if (ww < 768) return !1;
      for (let dw = 0, xw = sw.length;;) {
        let ow = dw + xw >> 1;
        if (ww < sw[ow]) xw = ow;
        else {
          if (!(ww >= Kw[ow])) return !0;
          dw = ow + 1
        }
        if (dw == xw) return !1
      }
    }

    function vw(ww) {
      return ww >= 127462 && ww <= 127487
    }(() => {
      let ww = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((ww => ww ? parseInt(ww, 36) : 1));
      for (let dw = 0, xw = 0; dw < ww.length; dw++)(dw % 2 ? Kw : sw).push(xw += ww[dw])
    })();
    const Ow = 8205;

    function Ww(ww, dw) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Sw : Cw)(ww, dw, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Sw(ww, dw, xw) {
      if (dw == ww.length) return dw;
      dw && bw(ww.charCodeAt(dw)) && mw(ww.charCodeAt(dw - 1)) && dw--;
      let sw = Hw(ww, dw);
      for (dw += Dw(sw); dw < ww.length;) {
        let Kw = Hw(ww, dw);
        if (sw == Ow || Kw == Ow || xw && ow(Kw)) dw += Dw(Kw), sw = Kw;
        else {
          if (!vw(Kw)) break;
          {
            let xw = 0,
              sw = dw - 2;
            for (; sw >= 0 && vw(Hw(ww, sw));) xw++, sw -= 2;
            if (xw % 2 == 0) break;
            dw += 2
          }
        }
      }
      return dw
    }

    function Cw(ww, dw, xw) {
      for (; dw > 0;) {
        let sw = Sw(ww, dw - 2, xw);
        if (sw < dw) return sw;
        dw--
      }
      return 0
    }

    function Hw(ww, dw) {
      let xw = ww.charCodeAt(dw);
      if (!mw(xw) || dw + 1 == ww.length) return xw;
      let sw = ww.charCodeAt(dw + 1);
      return bw(sw) ? sw - 56320 + (xw - 55296 << 10) + 65536 : xw
    }

    function bw(ww) {
      return ww >= 56320 && ww < 57344
    }

    function mw(ww) {
      return ww >= 55296 && ww < 56320
    }

    function Dw(ww) {
      return ww < 65536 ? 1 : 2
    }
    class Yw {
      lineAt(ww) {
        if (ww < 0 || ww > this.length) throw new RangeError(`Invalid position ${ww} in document of length ${this.length}`);
        return this.lineInner(ww, !1, 1, 0)
      }
      line(ww) {
        if (ww < 1 || ww > this.lines) throw new RangeError(`Invalid line number ${ww} in ${this.lines}-line document`);
        return this.lineInner(ww, !0, 1, 0)
      }
      replace(ww, dw, xw) {
        [ww, dw] = Ew(this, ww, dw);
        let sw = [];
        return this.decompose(0, ww, sw, 2), xw.length && xw.decompose(0, xw.length, sw, 3), this.decompose(dw, this.length, sw, 1), Mw.from(sw, this.length - (dw - ww) + xw.length)
      }
      append(ww) {
        return this.replace(this.length, this.length, ww)
      }
      slice(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [ww, dw] = Ew(this, ww, dw);
        let xw = [];
        return this.decompose(ww, dw, xw, 0), Mw.from(xw, dw - ww)
      }
      eq(ww) {
        if (ww == this) return !0;
        if (ww.length != this.length || ww.lines != this.lines) return !1;
        let dw = this.scanIdentical(ww, 1),
          xw = this.length - this.scanIdentical(ww, -1),
          sw = new Iw(this),
          Kw = new Iw(ww);
        for (let ow = dw, vw = dw;;) {
          if (sw.next(ow), Kw.next(ow), ow = 0, sw.lineBreak != Kw.lineBreak || sw.done != Kw.done || sw.value != Kw.value) return !1;
          if (vw += sw.value.length, sw.done || vw >= xw) return !0
        }
      }
      iter() {
        return new Iw(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new Nw(this, ww, dw)
      }
      iterLines(ww, dw) {
        let xw;
        if (null == ww) xw = this.iter();
        else {
          null == dw && (dw = this.lines + 1);
          let sw = this.line(ww).from;
          xw = this.iterRange(sw, Math.max(sw, dw == this.lines + 1 ? this.length : dw <= 1 ? 0 : this.line(dw - 1).to))
        }
        return new Pw(xw)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let ww = [];
        return this.flatten(ww), ww
      }
      constructor() {}
      static of (ww) {
        if (0 == ww.length) throw new RangeError("A document must have at least one line");
        return 1 != ww.length || ww[0] ? ww.length <= 32 ? new tw(ww) : Mw.from(tw.split(ww, [])) : Yw.empty
      }
    }
    class tw extends Yw {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ww) {
          let dw = -1;
          for (let xw of ww) dw += xw.length + 1;
          return dw
        }(ww);
        super(), this.text = ww, this.length = dw
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(ww, dw, xw, sw) {
        for (let Kw = 0;; Kw++) {
          let ow = this.text[Kw],
            vw = sw + ow.length;
          if ((dw ? xw : vw) >= ww) return new yw(sw, vw, xw, ow);
          sw = vw + 1, xw++
        }
      }
      decompose(ww, dw, xw, sw) {
        let Kw = ww <= 0 && dw >= this.length ? this : new tw(Vw(this.text, ww, dw), Math.min(dw, this.length) - Math.max(0, ww));
        if (1 & sw) {
          let ww = xw.pop(),
            dw = nw(Kw.text, ww.text.slice(), 0, Kw.length);
          if (dw.length <= 32) xw.push(new tw(dw, ww.length + Kw.length));
          else {
            let ww = dw.length >> 1;
            xw.push(new tw(dw.slice(0, ww)), new tw(dw.slice(ww)))
          }
        } else xw.push(Kw)
      }
      replace(ww, dw, xw) {
        if (!(xw instanceof tw)) return super.replace(ww, dw, xw);
        [ww, dw] = Ew(this, ww, dw);
        let sw = nw(this.text, nw(xw.text, Vw(this.text, 0, ww)), dw),
          Kw = this.length + xw.length - (dw - ww);
        return sw.length <= 32 ? new tw(sw, Kw) : Mw.from(tw.split(sw, []), Kw)
      }
      sliceString(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ww, dw] = Ew(this, ww, dw);
        let sw = "";
        for (let Kw = 0, ow = 0; Kw <= dw && ow < this.text.length; ow++) {
          let vw = this.text[ow],
            Ow = Kw + vw.length;
          Kw > ww && ow && (sw += xw), ww < Ow && dw > Kw && (sw += vw.slice(Math.max(0, ww - Kw), dw - Kw)), Kw = Ow + 1
        }
        return sw
      }
      flatten(ww) {
        for (let dw of this.text) ww.push(dw)
      }
      scanIdentical() {
        return 0
      }
      static split(ww, dw) {
        let xw = [],
          sw = -1;
        for (let Kw of ww) xw.push(Kw), sw += Kw.length + 1, 32 == xw.length && (dw.push(new tw(xw, sw)), xw = [], sw = -1);
        return sw > -1 && dw.push(new tw(xw, sw)), dw
      }
    }
    class Mw extends Yw {
      constructor(ww, dw) {
        super(), this.children = ww, this.length = dw, this.lines = 0;
        for (let xw of ww) this.lines += xw.lines
      }
      lineInner(ww, dw, xw, sw) {
        for (let Kw = 0;; Kw++) {
          let ow = this.children[Kw],
            vw = sw + ow.length,
            Ow = xw + ow.lines - 1;
          if ((dw ? Ow : vw) >= ww) return ow.lineInner(ww, dw, xw, sw);
          sw = vw + 1, xw = Ow + 1
        }
      }
      decompose(ww, dw, xw, sw) {
        for (let Kw = 0, ow = 0; ow <= dw && Kw < this.children.length; Kw++) {
          let vw = this.children[Kw],
            Ow = ow + vw.length;
          if (ww <= Ow && dw >= ow) {
            let Kw = sw & ((ow <= ww ? 1 : 0) | (Ow >= dw ? 2 : 0));
            ow >= ww && Ow <= dw && !Kw ? xw.push(vw) : vw.decompose(ww - ow, dw - ow, xw, Kw)
          }
          ow = Ow + 1
        }
      }
      replace(ww, dw, xw) {
        if ([ww, dw] = Ew(this, ww, dw), xw.lines < this.lines)
          for (let sw = 0, Kw = 0; sw < this.children.length; sw++) {
            let ow = this.children[sw],
              vw = Kw + ow.length;
            if (ww >= Kw && dw <= vw) {
              let Ow = ow.replace(ww - Kw, dw - Kw, xw),
                Ww = this.lines - ow.lines + Ow.lines;
              if (Ow.lines < Ww >> 4 && Ow.lines > Ww >> 6) {
                let Kw = this.children.slice();
                return Kw[sw] = Ow, new Mw(Kw, this.length - (dw - ww) + xw.length)
              }
              return super.replace(Kw, vw, Ow)
            }
            Kw = vw + 1
          }
        return super.replace(ww, dw, xw)
      }
      sliceString(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ww, dw] = Ew(this, ww, dw);
        let sw = "";
        for (let Kw = 0, ow = 0; Kw < this.children.length && ow <= dw; Kw++) {
          let vw = this.children[Kw],
            Ow = ow + vw.length;
          ow > ww && Kw && (sw += xw), ww < Ow && dw > ow && (sw += vw.sliceString(ww - ow, dw - ow, xw)), ow = Ow + 1
        }
        return sw
      }
      flatten(ww) {
        for (let dw of this.children) dw.flatten(ww)
      }
      scanIdentical(ww, dw) {
        if (!(ww instanceof Mw)) return 0;
        let xw = 0,
          [sw, Kw, ow, vw] = dw > 0 ? [0, 0, this.children.length, ww.children.length] : [this.children.length - 1, ww.children.length - 1, -1, -1];
        for (;; sw += dw, Kw += dw) {
          if (sw == ow || Kw == vw) return xw;
          let Ow = this.children[sw],
            Ww = ww.children[Kw];
          if (Ow != Ww) return xw + Ow.scanIdentical(Ww, dw);
          xw += Ow.length + 1
        }
      }
      static from(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww.reduce(((ww, dw) => ww + dw.length + 1), -1),
          xw = 0;
        for (let bw of ww) xw += bw.lines;
        if (xw < 32) {
          let xw = [];
          for (let dw of ww) dw.flatten(xw);
          return new tw(xw, dw)
        }
        let sw = Math.max(32, xw >> 5),
          Kw = sw << 1,
          ow = sw >> 1,
          vw = [],
          Ow = 0,
          Ww = -1,
          Sw = [];

        function Cw(ww) {
          let dw;
          if (ww.lines > Kw && ww instanceof Mw)
            for (let xw of ww.children) Cw(xw);
          else ww.lines > ow && (Ow > ow || !Ow) ? (Hw(), vw.push(ww)) : ww instanceof tw && Ow && (dw = Sw[Sw.length - 1]) instanceof tw && ww.lines + dw.lines <= 32 ? (Ow += ww.lines, Ww += ww.length + 1, Sw[Sw.length - 1] = new tw(dw.text.concat(ww.text), dw.length + 1 + ww.length)) : (Ow + ww.lines > sw && Hw(), Ow += ww.lines, Ww += ww.length + 1, Sw.push(ww))
        }

        function Hw() {
          0 != Ow && (vw.push(1 == Sw.length ? Sw[0] : Mw.from(Sw, Ww)), Ww = -1, Ow = Sw.length = 0)
        }
        for (let bw of ww) Cw(bw);
        return Hw(), 1 == vw.length ? vw[0] : new Mw(vw, dw)
      }
    }

    function nw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let Kw = 0, ow = 0, vw = !0; ow < ww.length && Kw <= sw; ow++) {
        let Ow = ww[ow],
          Ww = Kw + Ow.length;
        Ww >= xw && (Ww > sw && (Ow = Ow.slice(0, sw - Kw)), Kw < xw && (Ow = Ow.slice(xw - Kw)), vw ? (dw[dw.length - 1] += Ow, vw = !1) : dw.push(Ow)), Kw = Ww + 1
      }
      return dw
    }

    function Vw(ww, dw, xw) {
      return nw(ww, [""], dw, xw)
    }
    Yw.empty = new tw([""], 0);
    class Iw {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = dw, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [ww], this.offsets = [dw > 0 ? 1 : (ww instanceof tw ? ww.text.length : ww.children.length) << 1]
      }
      nextInner(ww, dw) {
        for (this.done = this.lineBreak = !1;;) {
          let xw = this.nodes.length - 1,
            sw = this.nodes[xw],
            Kw = this.offsets[xw],
            ow = Kw >> 1,
            vw = sw instanceof tw ? sw.text.length : sw.children.length;
          if (ow == (dw > 0 ? vw : 0)) {
            if (0 == xw) return this.done = !0, this.value = "", this;
            dw > 0 && this.offsets[xw - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & Kw) == (dw > 0 ? 0 : 1)) {
            if (this.offsets[xw] += dw, 0 == ww) return this.lineBreak = !0, this.value = "\n", this;
            ww--
          } else if (sw instanceof tw) {
            let Kw = sw.text[ow + (dw < 0 ? -1 : 0)];
            if (this.offsets[xw] += dw, Kw.length > Math.max(0, ww)) return this.value = 0 == ww ? Kw : dw > 0 ? Kw.slice(ww) : Kw.slice(0, Kw.length - ww), this;
            ww -= Kw.length
          } else {
            let Kw = sw.children[ow + (dw < 0 ? -1 : 0)];
            ww > Kw.length ? (ww -= Kw.length, this.offsets[xw] += dw) : (dw < 0 && this.offsets[xw]--, this.nodes.push(Kw), this.offsets.push(dw > 0 ? 1 : (Kw instanceof tw ? Kw.text.length : Kw.children.length) << 1))
          }
        }
      }
      next() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ww < 0 && (this.nextInner(-ww, -this.dir), ww = this.value.length), this.nextInner(ww, this.dir)
      }
    }
    class Nw {
      constructor(ww, dw, xw) {
        this.value = "", this.done = !1, this.cursor = new Iw(ww, dw > xw ? -1 : 1), this.pos = dw > xw ? ww.length : 0, this.from = Math.min(dw, xw), this.to = Math.max(dw, xw)
      }
      nextInner(ww, dw) {
        if (dw < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        ww += Math.max(0, dw < 0 ? this.pos - this.to : this.from - this.pos);
        let xw = dw < 0 ? this.pos - this.from : this.to - this.pos;
        ww > xw && (ww = xw), xw -= ww;
        let {
          value: sw
        } = this.cursor.next(ww);
        return this.pos += (sw.length + ww) * dw, this.value = sw.length <= xw ? sw : dw < 0 ? sw.slice(sw.length - xw) : sw.slice(0, xw), this.done = !this.value, this
      }
      next() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ww < 0 ? ww = Math.max(ww, this.from - this.pos) : ww > 0 && (ww = Math.min(ww, this.to - this.pos)), this.nextInner(ww, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class Pw {
      constructor(ww) {
        this.inner = ww, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: dw,
            lineBreak: xw,
            value: sw
          } = this.inner.next(ww);
        return dw && this.afterBreak ? (this.value = "", this.afterBreak = !1) : dw ? (this.done = !0, this.value = "") : xw ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = sw, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (Yw.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, Iw.prototype[Symbol.iterator] = Nw.prototype[Symbol.iterator] = Pw.prototype[Symbol.iterator] = function() {
      return this
    });
    class yw {
      constructor(ww, dw, xw, sw) {
        this.from = ww, this.to = dw, this.number = xw, this.text = sw
      }
      get length() {
        return this.to - this.from
      }
    }

    function Ew(ww, dw, xw) {
      return [dw = Math.max(0, Math.min(ww.length, dw)), Math.max(dw, Math.min(ww.length, xw))]
    }

    function fw(ww, dw) {
      return Ww(ww, dw, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Jw(ww, dw) {
      let xw = ww.charCodeAt(dw);
      if (!((sw = xw) >= 55296 && sw < 56320) || dw + 1 == ww.length) return xw;
      var sw;
      let Kw = ww.charCodeAt(dw + 1);
      return function(ww) {
        return ww >= 56320 && ww < 57344
      }(Kw) ? Kw - 56320 + (xw - 55296 << 10) + 65536 : xw
    }

    function pw(ww) {
      return ww <= 65535 ? String.fromCharCode(ww) : (ww -= 65536, String.fromCharCode(55296 + (ww >> 10), 56320 + (1023 & ww)))
    }

    function Tw(ww) {
      return ww < 65536 ? 1 : 2
    }
    const Uw = /\r\n?|\n/;
    var iw = function(ww) {
      return ww[ww.Simple = 0] = "Simple", ww[ww.TrackDel = 1] = "TrackDel", ww[ww.TrackBefore = 2] = "TrackBefore", ww[ww.TrackAfter = 3] = "TrackAfter", ww
    }(iw || (iw = {}));
    class aw {
      constructor(ww) {
        this.sections = ww
      }
      get length() {
        let ww = 0;
        for (let dw = 0; dw < this.sections.length; dw += 2) ww += this.sections[dw];
        return ww
      }
      get newLength() {
        let ww = 0;
        for (let dw = 0; dw < this.sections.length; dw += 2) {
          let xw = this.sections[dw + 1];
          ww += xw < 0 ? this.sections[dw] : xw
        }
        return ww
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(ww) {
        for (let dw = 0, xw = 0, sw = 0; dw < this.sections.length;) {
          let Kw = this.sections[dw++],
            ow = this.sections[dw++];
          ow < 0 ? (ww(xw, sw, Kw), sw += Kw) : sw += ow, xw += Kw
        }
      }
      iterChangedRanges(ww) {
        qw(this, ww, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let ww = [];
        for (let dw = 0; dw < this.sections.length;) {
          let xw = this.sections[dw++],
            sw = this.sections[dw++];
          sw < 0 ? ww.push(xw, sw) : ww.push(sw, xw)
        }
        return new aw(ww)
      }
      composeDesc(ww) {
        return this.empty ? ww : ww.empty ? this : rw(this, ww)
      }
      mapDesc(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ww.empty ? this : uw(this, ww, dw)
      }
      mapPos(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : iw.Simple,
          sw = 0,
          Kw = 0;
        for (let ow = 0; ow < this.sections.length;) {
          let vw = this.sections[ow++],
            Ow = this.sections[ow++],
            Ww = sw + vw;
          if (Ow < 0) {
            if (Ww > ww) return Kw + (ww - sw);
            Kw += vw
          } else {
            if (xw != iw.Simple && Ww >= ww && (xw == iw.TrackDel && sw < ww && Ww > ww || xw == iw.TrackBefore && sw < ww || xw == iw.TrackAfter && Ww > ww)) return null;
            if (Ww > ww || Ww == ww && dw < 0 && !vw) return ww == sw || dw < 0 ? Kw : Kw + Ow;
            Kw += Ow
          }
          sw = Ww
        }
        if (ww > sw) throw new RangeError(`Position ${ww} is out of range for changeset of length ${sw}`);
        return Kw
      }
      touchesRange(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
        for (let xw = 0, sw = 0; xw < this.sections.length && sw <= dw;) {
          let Kw = sw + this.sections[xw++];
          if (this.sections[xw++] >= 0 && sw <= dw && Kw >= ww) return !(sw < ww && Kw > dw) || "cover";
          sw = Kw
        }
        return !1
      }
      toString() {
        let ww = "";
        for (let dw = 0; dw < this.sections.length;) {
          let xw = this.sections[dw++],
            sw = this.sections[dw++];
          ww += (ww ? " " : "") + xw + (sw >= 0 ? ":" + sw : "")
        }
        return ww
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(ww) {
        if (!Array.isArray(ww) || ww.length % 2 || ww.some((ww => "number" != typeof ww))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new aw(ww)
      }
      static create(ww) {
        return new aw(ww)
      }
    }
    class Aw extends aw {
      constructor(ww, dw) {
        super(ww), this.inserted = dw
      }
      apply(ww) {
        if (this.length != ww.length) throw new RangeError("Applying change set to a document with the wrong length");
        return qw(this, ((dw, xw, sw, Kw, ow) => ww = ww.replace(sw, sw + (xw - dw), ow)), !1), ww
      }
      mapDesc(ww) {
        return uw(this, ww, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(ww) {
        let dw = this.sections.slice(),
          xw = [];
        for (let sw = 0, Kw = 0; sw < dw.length; sw += 2) {
          let ow = dw[sw],
            vw = dw[sw + 1];
          if (vw >= 0) {
            dw[sw] = vw, dw[sw + 1] = ow;
            let Ow = sw >> 1;
            for (; xw.length < Ow;) xw.push(Yw.empty);
            xw.push(ow ? ww.slice(Kw, Kw + ow) : Yw.empty)
          }
          Kw += ow
        }
        return new Aw(dw, xw)
      }
      compose(ww) {
        return this.empty ? ww : ww.empty ? this : rw(this, ww, !0)
      }
      map(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ww.empty ? this : uw(this, ww, dw, !0)
      }
      iterChanges(ww) {
        qw(this, ww, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return aw.create(this.sections)
      }
      filter(ww) {
        let dw = [],
          xw = [],
          sw = [],
          Kw = new lw(this);
        ww: for (let ow = 0, vw = 0;;) {
          let Ow = ow == ww.length ? 1e9 : ww[ow++];
          for (; vw < Ow || vw == Ow && 0 == Kw.len;) {
            if (Kw.done) break ww;
            let ww = Math.min(Kw.len, Ow - vw);
            jw(sw, ww, -1);
            let ow = -1 == Kw.ins ? -1 : 0 == Kw.off ? Kw.ins : 0;
            jw(dw, ww, ow), ow > 0 && hw(xw, dw, Kw.text), Kw.forward(ww), vw += ww
          }
          let Ww = ww[ow++];
          for (; vw < Ww;) {
            if (Kw.done) break ww;
            let ww = Math.min(Kw.len, Ww - vw);
            jw(dw, ww, -1), jw(sw, ww, -1 == Kw.ins ? -1 : 0 == Kw.off ? Kw.ins : 0), Kw.forward(ww), vw += ww
          }
        }
        return {
          changes: new Aw(dw, xw),
          filtered: aw.create(sw)
        }
      }
      toJSON() {
        let ww = [];
        for (let dw = 0; dw < this.sections.length; dw += 2) {
          let xw = this.sections[dw],
            sw = this.sections[dw + 1];
          sw < 0 ? ww.push(xw) : 0 == sw ? ww.push([xw]) : ww.push([xw].concat(this.inserted[dw >> 1].toJSON()))
        }
        return ww
      }
      static of (ww, dw, xw) {
        let sw = [],
          Kw = [],
          ow = 0,
          vw = null;

        function Ow() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !sw.length) return;
          ow < dw && jw(sw, dw - ow, -1);
          let ww = new Aw(sw, Kw);
          vw = vw ? vw.compose(ww.map(vw)) : ww, sw = [], Kw = [], ow = 0
        }
        return function ww(Ww) {
          if (Array.isArray(Ww))
            for (let dw of Ww) ww(dw);
          else if (Ww instanceof Aw) {
            if (Ww.length != dw) throw new RangeError(`Mismatched change set length (got ${Ww.length}, expected ${dw})`);
            Ow(), vw = vw ? vw.compose(Ww.map(vw)) : Ww
          } else {
            let {
              from: ww,
              to: vw = ww,
              insert: Sw
            } = Ww;
            if (ww > vw || ww < 0 || vw > dw) throw new RangeError(`Invalid change range ${ww} to ${vw} (in doc of length ${dw})`);
            let Cw = Sw ? "string" == typeof Sw ? Yw.of(Sw.split(xw || Uw)) : Sw : Yw.empty,
              Hw = Cw.length;
            if (ww == vw && 0 == Hw) return;
            ww < ow && Ow(), ww > ow && jw(sw, ww - ow, -1), jw(sw, vw - ww, Hw), hw(Kw, sw, Cw), ow = vw
          }
        }(ww), Ow(!vw), vw
      }
      static empty(ww) {
        return new Aw(ww ? [ww, -1] : [], [])
      }
      static fromJSON(ww) {
        if (!Array.isArray(ww)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let dw = [],
          xw = [];
        for (let sw = 0; sw < ww.length; sw++) {
          let Kw = ww[sw];
          if ("number" == typeof Kw) dw.push(Kw, -1);
          else {
            if (!Array.isArray(Kw) || "number" != typeof Kw[0] || Kw.some(((ww, dw) => dw && "string" != typeof ww))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == Kw.length) dw.push(Kw[0], 0);
            else {
              for (; xw.length < sw;) xw.push(Yw.empty);
              xw[sw] = Yw.of(Kw.slice(1)), dw.push(Kw[0], xw[sw].length)
            }
          }
        }
        return new Aw(dw, xw)
      }
      static createSet(ww, dw) {
        return new Aw(ww, dw)
      }
    }

    function jw(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == dw && xw <= 0) return;
      let Kw = ww.length - 2;
      Kw >= 0 && xw <= 0 && xw == ww[Kw + 1] ? ww[Kw] += dw : Kw >= 0 && 0 == dw && 0 == ww[Kw] ? ww[Kw + 1] += xw : sw ? (ww[Kw] += dw, ww[Kw + 1] += xw) : ww.push(dw, xw)
    }

    function hw(ww, dw, xw) {
      if (0 == xw.length) return;
      let sw = dw.length - 2 >> 1;
      if (sw < ww.length) ww[ww.length - 1] = ww[ww.length - 1].append(xw);
      else {
        for (; ww.length < sw;) ww.push(Yw.empty);
        ww.push(xw)
      }
    }

    function qw(ww, dw, xw) {
      let sw = ww.inserted;
      for (let Kw = 0, ow = 0, vw = 0; vw < ww.sections.length;) {
        let Ow = ww.sections[vw++],
          Ww = ww.sections[vw++];
        if (Ww < 0) Kw += Ow, ow += Ow;
        else {
          let Sw = Kw,
            Cw = ow,
            Hw = Yw.empty;
          for (; Sw += Ow, Cw += Ww, Ww && sw && (Hw = Hw.append(sw[vw - 2 >> 1])), !(xw || vw == ww.sections.length || ww.sections[vw + 1] < 0);) Ow = ww.sections[vw++], Ww = ww.sections[vw++];
          dw(Kw, Sw, ow, Cw, Hw), Kw = Sw, ow = Cw
        }
      }
    }

    function uw(ww, dw, xw) {
      let sw = [],
        Kw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        ow = new lw(ww),
        vw = new lw(dw),
        Ow = 0;
      for (let Ww = -1;;) {
        if (++Ow > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (ow.done && vw.len || vw.done && ow.len) throw new Error("Mismatched change set lengths");
        if (-1 == ow.ins && -1 == vw.ins) {
          let ww = Math.min(ow.len, vw.len);
          jw(sw, ww, -1), ow.forward(ww), vw.forward(ww)
        } else if (vw.ins >= 0 && (ow.ins < 0 || Ww == ow.i || 0 == ow.off && (vw.len < ow.len || vw.len == ow.len && !xw))) {
          let ww = vw.len;
          for (jw(sw, vw.ins, -1); ww;) {
            if (++Ow > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let dw = Math.min(ow.len, ww);
            ow.ins >= 0 && Ww < ow.i && ow.len <= dw && (jw(sw, 0, ow.ins), Kw && hw(Kw, sw, ow.text), Ww = ow.i), ow.forward(dw), ww -= dw
          }
          vw.next()
        } else {
          if (!(ow.ins >= 0)) {
            if (ow.done && vw.done) return Kw ? Aw.createSet(sw, Kw) : aw.create(sw);
            throw new Error("Mismatched change set lengths")
          } {
            let ww = 0,
              dw = ow.len;
            for (; dw;) {
              if (++Ow > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == vw.ins) {
                let xw = Math.min(dw, vw.len);
                ww += xw, dw -= xw, vw.forward(xw)
              } else {
                if (!(0 == vw.ins && vw.len < dw)) break;
                dw -= vw.len, vw.next()
              }
            }
            jw(sw, ww, Ww < ow.i ? ow.ins : 0), Kw && Ww < ow.i && hw(Kw, sw, ow.text), Ww = ow.i, ow.forward(ow.len - dw)
          }
        }
      }
    }

    function rw(ww, dw) {
      let xw = [],
        sw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        Kw = new lw(ww),
        ow = new lw(dw),
        vw = 0;
      for (let Ow = !1;;) {
        if (++vw > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (Kw.done && ow.done) return sw ? Aw.createSet(xw, sw) : aw.create(xw);
        if (0 == Kw.ins) jw(xw, Kw.len, 0, Ow), Kw.next();
        else if (0 != ow.len || ow.done) {
          if (Kw.done || ow.done) throw new Error("Mismatched change set lengths");
          {
            let ww = Math.min(Kw.len2, ow.len),
              dw = xw.length;
            if (-1 == Kw.ins) {
              let dw = -1 == ow.ins ? -1 : ow.off ? 0 : ow.ins;
              jw(xw, ww, dw, Ow), sw && dw && hw(sw, xw, ow.text)
            } else - 1 == ow.ins ? (jw(xw, Kw.off ? 0 : Kw.len, ww, Ow), sw && hw(sw, xw, Kw.textBit(ww))) : (jw(xw, Kw.off ? 0 : Kw.len, ow.off ? 0 : ow.ins, Ow), sw && !ow.off && hw(sw, xw, ow.text));
            Ow = (Kw.ins > ww || ow.ins >= 0 && ow.len > ww) && (Ow || xw.length > dw), Kw.forward2(ww), ow.forward(ww)
          }
        } else jw(xw, 0, ow.ins, Ow), sw && hw(sw, xw, ow.text), ow.next()
      }
    }
    class lw {
      constructor(ww) {
        this.set = ww, this.i = 0, this.next()
      }
      next() {
        let {
          sections: ww
        } = this.set;
        this.i < ww.length ? (this.len = ww[this.i++], this.ins = ww[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: ww
        } = this.set, dw = this.i - 2 >> 1;
        return dw >= ww.length ? Yw.empty : ww[dw]
      }
      textBit(ww) {
        let {
          inserted: dw
        } = this.set, xw = this.i - 2 >> 1;
        return xw >= dw.length && !ww ? Yw.empty : dw[xw].slice(this.off, null == ww ? void 0 : this.off + ww)
      }
      forward(ww) {
        ww == this.len ? this.next() : (this.len -= ww, this.off += ww)
      }
      forward2(ww) {
        -1 == this.ins ? this.forward(ww) : ww == this.ins ? this.next() : (this.ins -= ww, this.off += ww)
      }
    }
    class kw {
      constructor(ww, dw, xw) {
        this.from = ww, this.to = dw, this.flags = xw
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
        let ww = 7 & this.flags;
        return 7 == ww ? null : ww
      }
      get goalColumn() {
        let ww = this.flags >> 6;
        return 16777215 == ww ? void 0 : ww
      }
      map(ww) {
        let dw, xw, sw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? dw = xw = ww.mapPos(this.from, sw) : (dw = ww.mapPos(this.from, 1), xw = ww.mapPos(this.to, -1)), dw == this.from && xw == this.to ? this : new kw(dw, xw, this.flags)
      }
      extend(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww,
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (ww <= this.anchor && dw >= this.anchor) return Qw.range(ww, dw, void 0, void 0, xw);
        let sw = Math.abs(ww - this.anchor) > Math.abs(dw - this.anchor) ? ww : dw;
        return Qw.range(this.anchor, sw, void 0, void 0, xw)
      }
      eq(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == ww.anchor && this.head == ww.head && this.goalColumn == ww.goalColumn && (!dw || !this.empty || this.assoc == ww.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(ww) {
        if (!ww || "number" != typeof ww.anchor || "number" != typeof ww.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return Qw.range(ww.anchor, ww.head)
      }
      static create(ww, dw, xw) {
        return new kw(ww, dw, xw)
      }
    }
    class Qw {
      constructor(ww, dw) {
        this.Fb = ww, this.mainIndex = dw
      }
      map(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return ww.empty ? this : Qw.create(this.Fb.map((xw => xw.map(ww, dw))), this.mainIndex)
      }
      eq(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.Fb.length != ww.Fb.length || this.mainIndex != ww.mainIndex) return !1;
        for (let xw = 0; xw < this.Fb.length; xw++)
          if (!this.Fb[xw].eq(ww.Fb[xw], dw)) return !1;
        return !0
      }
      get main() {
        return this.Fb[this.mainIndex]
      }
      asSingle() {
        return 1 == this.Fb.length ? this : new Qw([this.main], 0)
      }
      addRange(ww) {
        let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return Qw.create([ww].concat(this.Fb), dw ? 0 : this.mainIndex + 1)
      }
      replaceRange(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          xw = this.Fb.slice();
        return xw[dw] = ww, Qw.create(xw, this.mainIndex)
      }
      toJSON() {
        return {
          Fb: this.Fb.map((ww => ww.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(ww) {
        if (!ww || !Array.isArray(ww.Fb) || "number" != typeof ww.main || ww.main >= ww.Fb.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new Qw(ww.Fb.map((ww => kw.fromJSON(ww))), ww.main)
      }
      static single(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
        return new Qw([Qw.range(ww, dw)], 0)
      }
      static create(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == ww.length) throw new RangeError("A selection needs at least one range");
        for (let xw = 0, sw = 0; sw < ww.length; sw++) {
          let Kw = ww[sw];
          if (Kw.empty ? Kw.from <= xw : Kw.from < xw) return Qw.normalized(ww.slice(), dw);
          xw = Kw.to
        }
        return new Qw(ww, dw)
      }
      static cursor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xw = arguments.length > 2 ? arguments[2] : void 0,
          sw = arguments.length > 3 ? arguments[3] : void 0;
        return kw.create(ww, ww, (0 == dw ? 0 : dw < 0 ? 8 : 16) | (null == xw ? 7 : Math.min(6, xw)) | (null !== sw && void 0 !== sw ? sw : 16777215) << 6)
      }
      static range(ww, dw, xw, sw, Kw) {
        let ow = (null !== xw && void 0 !== xw ? xw : 16777215) << 6 | (null == sw ? 7 : Math.min(6, sw));
        return Kw || ww == dw || (Kw = dw < ww ? 1 : -1), dw < ww ? kw.create(dw, ww, 48 | ow) : kw.create(ww, dw, (Kw ? Kw < 0 ? 8 : 16 : 0) | ow)
      }
      static normalized(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xw = ww[dw];
        ww.sort(((ww, dw) => ww.from - dw.from)), dw = ww.indexOf(xw);
        for (let sw = 1; sw < ww.length; sw++) {
          let xw = ww[sw],
            Kw = ww[sw - 1];
          if (xw.empty ? xw.from <= Kw.to : xw.from < Kw.to) {
            let ow = Kw.from,
              vw = Math.max(xw.to, Kw.to);
            sw <= dw && dw--, ww.splice(--sw, 2, xw.anchor > xw.head ? Qw.range(vw, ow) : Qw.range(ow, vw))
          }
        }
        return new Qw(ww, dw)
      }
    }

    function Rw(ww, dw) {
      for (let xw of ww.Fb)
        if (xw.to > dw) throw new RangeError("Selection points outside of document")
    }
    let zw = 0;
    class ew {
      constructor(ww, dw, xw, sw, Kw) {
        this.combine = ww, this.compareInput = dw, this.compare = xw, this.isStatic = sw, this.id = zw++, this.default = ww([]), this.extensions = "function" == typeof Kw ? Kw(this) : Kw
      }
      get reader() {
        return this
      }
      static define() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new ew(ww.combine || (ww => ww), ww.compareInput || ((ww, dw) => ww === dw), ww.compare || (ww.combine ? (ww, dw) => ww === dw : Gw), !!ww.static, ww.enables)
      }
      of(ww) {
        return new Fw([], this, 0, ww)
      }
      compute(ww, dw) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Fw(ww, this, 1, dw)
      }
      computeN(ww, dw) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Fw(ww, this, 2, dw)
      }
      from(ww, dw) {
        return dw || (dw = ww => ww), this.compute([ww], (xw => dw(xw.field(ww))))
      }
    }

    function Gw(ww, dw) {
      return ww == dw || ww.length == dw.length && ww.every(((ww, xw) => ww === dw[xw]))
    }
    class Fw {
      constructor(ww, dw, xw, sw) {
        this.dependencies = ww, this.facet = dw, this.type = xw, this.value = sw, this.id = zw++
      }
      dynamicSlot(ww) {
        var dw;
        let xw = this.value,
          sw = this.facet.compareInput,
          Kw = this.id,
          ow = ww[Kw] >> 1,
          vw = 2 == this.type,
          Ow = !1,
          Ww = !1,
          Sw = [];
        for (let Cw of this.dependencies) "doc" == Cw ? Ow = !0 : "selection" == Cw ? Ww = !0 : 0 == (1 & (null !== (dw = ww[Cw.id]) && void 0 !== dw ? dw : 1)) && Sw.push(ww[Cw.id]);
        return {
          create: ww => (ww.values[ow] = xw(ww), 1),
          update(ww, dw) {
            if (Ow && dw.docChanged || Ww && (dw.docChanged || dw.selection) || Xw(ww, Sw)) {
              let dw = xw(ww);
              if (vw ? !Zw(dw, ww.values[ow], sw) : !sw(dw, ww.values[ow])) return ww.values[ow] = dw, 1
            }
            return 0
          },
          reconfigure: (ww, dw) => {
            let Ow, Ww = dw.config.address[Kw];
            if (null != Ww) {
              let Kw = Hd(dw, Ww);
              if (this.dependencies.every((xw => xw instanceof ew ? dw.facet(xw) === ww.facet(xw) : !(xw instanceof gw) || dw.field(xw, !1) == ww.field(xw, !1))) || (vw ? Zw(Ow = xw(ww), Kw, sw) : sw(Ow = xw(ww), Kw))) return ww.values[ow] = Kw, 0
            } else Ow = xw(ww);
            return ww.values[ow] = Ow, 1
          }
        }
      }
    }

    function Zw(ww, dw, xw) {
      if (ww.length != dw.length) return !1;
      for (let sw = 0; sw < ww.length; sw++)
        if (!xw(ww[sw], dw[sw])) return !1;
      return !0
    }

    function Xw(ww, dw) {
      let xw = !1;
      for (let sw of dw) 1 & Cd(ww, sw) && (xw = !0);
      return xw
    }

    function Bw(ww, dw, xw) {
      let sw = xw.map((dw => ww[dw.id])),
        Kw = xw.map((ww => ww.type)),
        ow = sw.filter((ww => !(1 & ww))),
        vw = ww[dw.id] >> 1;

      function Ow(ww) {
        let xw = [];
        for (let dw = 0; dw < sw.length; dw++) {
          let ow = Hd(ww, sw[dw]);
          if (2 == Kw[dw])
            for (let ww of ow) xw.push(ww);
          else xw.push(ow)
        }
        return dw.combine(xw)
      }
      return {
        create(ww) {
          for (let dw of sw) Cd(ww, dw);
          return ww.values[vw] = Ow(ww), 1
        },
        update(ww, xw) {
          if (!Xw(ww, ow)) return 0;
          let sw = Ow(ww);
          return dw.compare(sw, ww.values[vw]) ? 0 : (ww.values[vw] = sw, 1)
        },
        reconfigure(ww, Kw) {
          let ow = Xw(ww, sw),
            Ww = Kw.config.facets[dw.id],
            Sw = Kw.facet(dw);
          if (Ww && !ow && Gw(xw, Ww)) return ww.values[vw] = Sw, 0;
          let Cw = Ow(ww);
          return dw.compare(Cw, Sw) ? (ww.values[vw] = Sw, 0) : (ww.values[vw] = Cw, 1)
        }
      }
    }
    const Lw = ew.define({
      static: !0
    });
    class gw {
      constructor(ww, dw, xw, sw, Kw) {
        this.id = ww, this.createF = dw, this.updateF = xw, this.compareF = sw, this.spec = Kw, this.provides = void 0
      }
      static define(ww) {
        let dw = new gw(zw++, ww.create, ww.update, ww.compare || ((ww, dw) => ww === dw), ww);
        return ww.provide && (dw.provides = ww.provide(dw)), dw
      }
      create(ww) {
        let dw = ww.facet(Lw).find((ww => ww.field == this));
        return ((null === dw || void 0 === dw ? void 0 : dw.create) || this.createF)(ww)
      }
      slot(ww) {
        let dw = ww[this.id] >> 1;
        return {
          create: ww => (ww.values[dw] = this.create(ww), 1),
          update: (ww, xw) => {
            let sw = ww.values[dw],
              Kw = this.updateF(sw, xw);
            return this.compareF(sw, Kw) ? 0 : (ww.values[dw] = Kw, 1)
          },
          reconfigure: (ww, xw) => {
            let sw, Kw = ww.facet(Lw),
              ow = xw.facet(Lw);
            return (sw = Kw.find((ww => ww.field == this))) && sw != ow.find((ww => ww.field == this)) ? (ww.values[dw] = sw.create(ww), 1) : null != xw.config.address[this.id] ? (ww.values[dw] = xw.field(this), 0) : (ww.values[dw] = this.create(ww), 1)
          }
        }
      }
      init(ww) {
        return [this, Lw.of({
          field: this,
          create: ww
        })]
      }
      get extension() {
        return this
      }
    }
    const wd = 4,
      dd = 3,
      xd = 2,
      sd = 1;

    function Kd(ww) {
      return dw => new vd(dw, ww)
    }
    const od = {
      highest: Kd(0),
      high: Kd(sd),
      default: Kd(xd),
      low: Kd(dd),
      lowest: Kd(wd)
    };
    class vd {
      constructor(ww, dw) {
        this.inner = ww, this.prec = dw
      }
    }
    class Od {
      of(ww) {
        return new Wd(this, ww)
      }
      reconfigure(ww) {
        return Od.reconfigure.of({
          compartment: this,
          extension: ww
        })
      }
      get(ww) {
        return ww.config.compartments.get(this)
      }
    }
    class Wd {
      constructor(ww, dw) {
        this.compartment = ww, this.inner = dw
      }
    }
    class Sd {
      constructor(ww, dw, xw, sw, Kw, ow) {
        for (this.base = ww, this.compartments = dw, this.dynamicSlots = xw, this.address = sw, this.staticValues = Kw, this.facets = ow, this.statusTemplate = []; this.statusTemplate.length < xw.length;) this.statusTemplate.push(0)
      }
      staticFacet(ww) {
        let dw = this.address[ww.id];
        return null == dw ? ww.default : this.staticValues[dw >> 1]
      }
      static resolve(ww, dw, xw) {
        let sw = [],
          Kw = Object.create(null),
          ow = new Map;
        for (let Hw of function(ww, dw, xw) {
            let sw = [
                [],
                [],
                [],
                [],
                []
              ],
              Kw = new Map;

            function ow(ww, vw) {
              let Ow = Kw.get(ww);
              if (null != Ow) {
                if (Ow <= vw) return;
                let dw = sw[Ow].indexOf(ww);
                dw > -1 && sw[Ow].splice(dw, 1), ww instanceof Wd && xw.delete(ww.compartment)
              }
              if (Kw.set(ww, vw), Array.isArray(ww))
                for (let dw of ww) ow(dw, vw);
              else if (ww instanceof Wd) {
                if (xw.has(ww.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let sw = dw.get(ww.compartment) || ww.inner;
                xw.set(ww.compartment, sw), ow(sw, vw)
              } else if (ww instanceof vd) ow(ww.inner, ww.prec);
              else if (ww instanceof gw) sw[vw].push(ww), ww.provides && ow(ww.provides, vw);
              else if (ww instanceof Fw) sw[vw].push(ww), ww.facet.extensions && ow(ww.facet.extensions, xd);
              else {
                let dw = ww.extension;
                if (!dw) throw new Error(`Unrecognized extension value in extension set (${ww}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                ow(dw, vw)
              }
            }
            return ow(ww, xd), sw.reduce(((ww, dw) => ww.concat(dw)))
          }(ww, dw, ow)) Hw instanceof gw ? sw.push(Hw) : (Kw[Hw.facet.id] || (Kw[Hw.facet.id] = [])).push(Hw);
        let vw = Object.create(null),
          Ow = [],
          Ww = [];
        for (let Hw of sw) vw[Hw.id] = Ww.length << 1, Ww.push((ww => Hw.slot(ww)));
        let Sw = null === xw || void 0 === xw ? void 0 : xw.config.facets;
        for (let Hw in Kw) {
          let ww = Kw[Hw],
            dw = ww[0].facet,
            sw = Sw && Sw[Hw] || [];
          if (ww.every((ww => 0 == ww.type)))
            if (vw[dw.id] = Ow.length << 1 | 1, Gw(sw, ww)) Ow.push(xw.facet(dw));
            else {
              let sw = dw.combine(ww.map((ww => ww.value)));
              Ow.push(xw && dw.compare(sw, xw.facet(dw)) ? xw.facet(dw) : sw)
            }
          else {
            for (let dw of ww) 0 == dw.type ? (vw[dw.id] = Ow.length << 1 | 1, Ow.push(dw.value)) : (vw[dw.id] = Ww.length << 1, Ww.push((ww => dw.dynamicSlot(ww))));
            vw[dw.id] = Ww.length << 1, Ww.push((xw => Bw(xw, dw, ww)))
          }
        }
        let Cw = Ww.map((ww => ww(vw)));
        return new Sd(ww, ow, Cw, vw, Ow, Kw)
      }
    }

    function Cd(ww, dw) {
      if (1 & dw) return 2;
      let xw = dw >> 1,
        sw = ww.status[xw];
      if (4 == sw) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & sw) return sw;
      ww.status[xw] = 4;
      let Kw = ww.computeSlot(ww, ww.config.dynamicSlots[xw]);
      return ww.status[xw] = 2 | Kw
    }

    function Hd(ww, dw) {
      return 1 & dw ? ww.config.staticValues[dw >> 1] : ww.values[dw >> 1]
    }
    const bd = ew.define(),
      md = ew.define({
        combine: ww => ww.some((ww => ww)),
        static: !0
      }),
      Dd = ew.define({
        combine: ww => ww.length ? ww[0] : void 0,
        static: !0
      }),
      Yd = ew.define(),
      td = ew.define(),
      cd = ew.define(),
      Md = ew.define({
        combine: ww => !!ww.length && ww[0]
      });
    class nd {
      constructor(ww, dw) {
        this.type = ww, this.value = dw
      }
      static define() {
        return new Vd
      }
    }
    class Vd {
      of(ww) {
        return new nd(this, ww)
      }
    }
    class Id {
      constructor(ww) {
        this.map = ww
      }
      of(ww) {
        return new Nd(this, ww)
      }
    }
    class Nd {
      constructor(ww, dw) {
        this.type = ww, this.value = dw
      }
      map(ww) {
        let dw = this.type.map(this.value, ww);
        return void 0 === dw ? void 0 : dw == this.value ? this : new Nd(this.type, dw)
      }
      is(ww) {
        return this.type == ww
      }
      static define() {
        return new Id((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (ww => ww))
      }
      static mapEffects(ww, dw) {
        if (!ww.length) return ww;
        let xw = [];
        for (let sw of ww) {
          let ww = sw.map(dw);
          ww && xw.push(ww)
        }
        return xw
      }
    }
    Nd.reconfigure = Nd.define(), Nd.appendConfig = Nd.define();
    class Pd {
      constructor(ww, dw, xw, sw, Kw, ow) {
        this.startState = ww, this.changes = dw, this.selection = xw, this.effects = sw, this.annotations = Kw, this.scrollIntoView = ow, this._doc = null, this._state = null, xw && Rw(xw, dw.newLength), Kw.some((ww => ww.type == Pd.time)) || (this.annotations = Kw.concat(Pd.time.of(Date.now())))
      }
      static create(ww, dw, xw, sw, Kw, ow) {
        return new Pd(ww, dw, xw, sw, Kw, ow)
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
      annotation(ww) {
        for (let dw of this.annotations)
          if (dw.type == ww) return dw.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(ww) {
        let dw = this.annotation(Pd.userEvent);
        return !(!dw || !(dw == ww || dw.length > ww.length && dw.slice(0, ww.length) == ww && "." == dw[ww.length]))
      }
    }

    function yd(ww, dw) {
      let xw = [];
      for (let sw = 0, Kw = 0;;) {
        let ow, vw;
        if (sw < ww.length && (Kw == dw.length || dw[Kw] >= ww[sw])) ow = ww[sw++], vw = ww[sw++];
        else {
          if (!(Kw < dw.length)) return xw;
          ow = dw[Kw++], vw = dw[Kw++]
        }!xw.length || xw[xw.length - 1] < ow ? xw.push(ow, vw) : xw[xw.length - 1] < vw && (xw[xw.length - 1] = vw)
      }
    }

    function Ed(ww, dw, xw) {
      var sw;
      let Kw, ow, vw;
      return xw ? (Kw = dw.changes, ow = Aw.empty(dw.changes.length), vw = ww.changes.compose(dw.changes)) : (Kw = dw.changes.map(ww.changes), ow = ww.changes.mapDesc(dw.changes, !0), vw = ww.changes.compose(Kw)), {
        changes: vw,
        selection: dw.selection ? dw.selection.map(ow) : null === (sw = ww.selection) || void 0 === sw ? void 0 : sw.map(Kw),
        effects: Nd.mapEffects(ww.effects, Kw).concat(Nd.mapEffects(dw.effects, ow)),
        annotations: ww.annotations.length ? ww.annotations.concat(dw.annotations) : dw.annotations,
        scrollIntoView: ww.scrollIntoView || dw.scrollIntoView
      }
    }

    function fd(ww, dw, xw) {
      let sw = dw.selection,
        Kw = Td(dw.annotations);
      return dw.userEvent && (Kw = Kw.concat(Pd.userEvent.of(dw.userEvent))), {
        changes: dw.changes instanceof Aw ? dw.changes : Aw.of(dw.changes || [], xw, ww.facet(Dd)),
        selection: sw && (sw instanceof Qw ? sw : Qw.single(sw.anchor, sw.head)),
        effects: Td(dw.effects),
        annotations: Kw,
        scrollIntoView: !!dw.scrollIntoView
      }
    }

    function Jd(ww, dw, xw) {
      let sw = fd(ww, dw.length ? dw[0] : {}, ww.doc.length);
      dw.length && !1 === dw[0].filter && (xw = !1);
      for (let ow = 1; ow < dw.length; ow++) {
        !1 === dw[ow].filter && (xw = !1);
        let Kw = !!dw[ow].sequential;
        sw = Ed(sw, fd(ww, dw[ow], Kw ? sw.changes.newLength : ww.doc.length), Kw)
      }
      let Kw = Pd.create(ww, sw.changes, sw.selection, sw.effects, sw.annotations, sw.scrollIntoView);
      return function(ww) {
        let dw = ww.startState,
          xw = dw.facet(cd),
          sw = ww;
        for (let Kw = xw.length - 1; Kw >= 0; Kw--) {
          let ow = xw[Kw](ww);
          ow && Object.keys(ow).length && (sw = Ed(sw, fd(dw, ow, ww.changes.newLength), !0))
        }
        return sw == ww ? ww : Pd.create(dw, ww.changes, ww.selection, sw.effects, sw.annotations, sw.scrollIntoView)
      }(xw ? function(ww) {
        let dw = ww.startState,
          xw = !0;
        for (let Kw of dw.facet(Yd)) {
          let dw = Kw(ww);
          if (!1 === dw) {
            xw = !1;
            break
          }
          Array.isArray(dw) && (xw = !0 === xw ? dw : yd(xw, dw))
        }
        if (!0 !== xw) {
          let sw, Kw;
          if (!1 === xw) Kw = ww.changes.invertedDesc, sw = Aw.empty(dw.doc.length);
          else {
            let dw = ww.changes.filter(xw);
            sw = dw.changes, Kw = dw.filtered.mapDesc(dw.changes).invertedDesc
          }
          ww = Pd.create(dw, sw, ww.selection && ww.selection.map(Kw), Nd.mapEffects(ww.effects, Kw), ww.annotations, ww.scrollIntoView)
        }
        let sw = dw.facet(td);
        for (let Kw = sw.length - 1; Kw >= 0; Kw--) {
          let xw = sw[Kw](ww);
          ww = xw instanceof Pd ? xw : Array.isArray(xw) && 1 == xw.length && xw[0] instanceof Pd ? xw[0] : Jd(dw, Td(xw), !1)
        }
        return ww
      }(Kw) : Kw)
    }
    Pd.time = nd.define(), Pd.userEvent = nd.define(), Pd.addToHistory = nd.define(), Pd.remote = nd.define();
    const pd = [];

    function Td(ww) {
      return null == ww ? pd : Array.isArray(ww) ? ww : [ww]
    }
    var Ud = function(ww) {
      return ww[ww.Word = 0] = "Word", ww[ww.Space = 1] = "Space", ww[ww.Other = 2] = "Other", ww
    }(Ud || (Ud = {}));
    const Ad = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let jd;
    try {
      jd = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (ox) {}

    function hd(ww) {
      return dw => {
        if (!/\S/.test(dw)) return Ud.Space;
        if (function(ww) {
            if (jd) return jd.test(ww);
            for (let dw = 0; dw < ww.length; dw++) {
              let xw = ww[dw];
              if (/\w/.test(xw) || xw > "\x80" && (xw.toUpperCase() != xw.toLowerCase() || Ad.test(xw))) return !0
            }
            return !1
          }(dw)) return Ud.Word;
        for (let xw = 0; xw < ww.length; xw++)
          if (dw.indexOf(ww[xw]) > -1) return Ud.Word;
        return Ud.Other
      }
    }
    class qd {
      constructor(ww, dw, xw, sw, Kw, ow) {
        this.config = ww, this.doc = dw, this.selection = xw, this.values = sw, this.status = ww.statusTemplate.slice(), this.computeSlot = Kw, ow && (ow._state = this);
        for (let vw = 0; vw < this.config.dynamicSlots.length; vw++) Cd(this, vw << 1);
        this.computeSlot = null
      }
      field(ww) {
        let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          xw = this.config.address[ww.id];
        if (null != xw) return Cd(this, xw), Hd(this, xw);
        if (dw) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
        return Jd(this, dw, !0)
      }
      applyTransaction(ww) {
        let dw, xw = this.config,
          {
            base: sw,
            compartments: Kw
          } = xw;
        for (let vw of ww.effects) vw.is(Od.reconfigure) ? (xw && (Kw = new Map, xw.compartments.forEach(((ww, dw) => Kw.set(dw, ww))), xw = null), Kw.set(vw.value.compartment, vw.value.extension)) : vw.is(Nd.reconfigure) ? (xw = null, sw = vw.value) : vw.is(Nd.appendConfig) && (xw = null, sw = Td(sw).concat(vw.value));
        if (xw) dw = ww.startState.values.slice();
        else {
          xw = Sd.resolve(sw, Kw, this), dw = new qd(xw, this.doc, this.selection, xw.dynamicSlots.map((() => null)), ((ww, dw) => dw.reconfigure(ww, this)), null).values
        }
        let ow = ww.startState.facet(md) ? ww.newSelection : ww.newSelection.asSingle();
        new qd(xw, ww.newDoc, ow, dw, ((dw, xw) => xw.update(dw, ww)), ww)
      }
      replaceSelection(ww) {
        return "string" == typeof ww && (ww = this.toText(ww)), this.changeByRange((dw => ({
          changes: {
            from: dw.from,
            to: dw.to,
            insert: ww
          },
          range: Qw.cursor(dw.from + ww.length)
        })))
      }
      changeByRange(ww) {
        let dw = this.selection,
          xw = ww(dw.Fb[0]),
          sw = this.changes(xw.changes),
          Kw = [xw.range],
          ow = Td(xw.effects);
        for (let vw = 1; vw < dw.Fb.length; vw++) {
          let xw = ww(dw.Fb[vw]),
            Ow = this.changes(xw.changes),
            Ww = Ow.map(sw);
          for (let ww = 0; ww < vw; ww++) Kw[ww] = Kw[ww].map(Ww);
          let Sw = sw.mapDesc(Ow, !0);
          Kw.push(xw.range.map(Sw)), sw = sw.compose(Ww), ow = Nd.mapEffects(ow, Ww).concat(Nd.mapEffects(Td(xw.effects), Sw))
        }
        return {
          changes: sw,
          selection: Qw.create(Kw, dw.mainIndex),
          effects: ow
        }
      }
      changes() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return ww instanceof Aw ? ww : Aw.of(ww, this.doc.length, this.facet(qd.lineSeparator))
      }
      toText(ww) {
        return Yw.of(ww.split(this.facet(qd.lineSeparator) || Uw))
      }
      sliceDoc() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(ww, dw, this.lineBreak)
      }
      facet(ww) {
        let dw = this.config.address[ww.id];
        return null == dw ? ww.default : (Cd(this, dw), Hd(this, dw))
      }
      toJSON(ww) {
        let dw = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (ww)
          for (let xw in ww) {
            let sw = ww[xw];
            sw instanceof gw && null != this.config.address[sw.id] && (dw[xw] = sw.spec.toJSON(this.field(ww[xw]), this))
          }
        return dw
      }
      static fromJSON(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          xw = arguments.length > 2 ? arguments[2] : void 0;
        if (!ww || "string" != typeof ww.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let sw = [];
        if (xw)
          for (let Kw in xw)
            if (Object.prototype.hasOwnProperty.call(ww, Kw)) {
              let dw = xw[Kw],
                ow = ww[Kw];
              sw.push(dw.init((ww => dw.spec.fromJSON(ow, ww))))
            } return qd.create({
          doc: ww.doc,
          selection: Qw.fromJSON(ww.selection),
          extensions: dw.extensions ? sw.concat([dw.extensions]) : sw
        })
      }
      static create() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          dw = Sd.resolve(ww.extensions || [], new Map),
          xw = ww.doc instanceof Yw ? ww.doc : Yw.of((ww.doc || "").split(dw.staticFacet(qd.lineSeparator) || Uw)),
          sw = ww.selection ? ww.selection instanceof Qw ? ww.selection : Qw.single(ww.selection.anchor, ww.selection.head) : Qw.single(0);
        return Rw(sw, xw.length), dw.staticFacet(md) || (sw = sw.asSingle()), new qd(dw, xw, sw, dw.dynamicSlots.map((() => null)), ((ww, dw) => dw.create(ww)), null)
      }
      get tabSize() {
        return this.facet(qd.tabSize)
      }
      get lineBreak() {
        return this.facet(qd.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(Md)
      }
      phrase(ww) {
        for (var dw = arguments.length, xw = new Array(dw > 1 ? dw - 1 : 0), sw = 1; sw < dw; sw++) xw[sw - 1] = arguments[sw];
        for (let Kw of this.facet(qd.phrases))
          if (Object.prototype.hasOwnProperty.call(Kw, ww)) {
            ww = Kw[ww];
            break
          } return xw.length && (ww = ww.replace(/\$(\$|\d*)/g, ((ww, dw) => {
          if ("$" == dw) return "$";
          let sw = +(dw || 1);
          return !sw || sw > xw.length ? ww : xw[sw - 1]
        }))), ww
      }
      languageDataAt(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          sw = [];
        for (let Kw of this.facet(bd))
          for (let ow of Kw(this, dw, xw)) Object.prototype.hasOwnProperty.call(ow, ww) && sw.push(ow[ww]);
        return sw
      }
      charCategorizer(ww) {
        let dw = this.languageDataAt("wordChars", ww);
        return hd(dw.length ? dw[0] : "")
      }
      wordAt(ww) {
        let {
          text: dw,
          from: xw,
          length: sw
        } = this.doc.lineAt(ww), Kw = this.charCategorizer(ww), ow = ww - xw, vw = ww - xw;
        for (; ow > 0;) {
          let ww = fw(dw, ow, !1);
          if (Kw(dw.slice(ww, ow)) != Ud.Word) break;
          ow = ww
        }
        for (; vw < sw;) {
          let ww = fw(dw, vw);
          if (Kw(dw.slice(vw, ww)) != Ud.Word) break;
          vw = ww
        }
        return ow == vw ? null : Qw.range(ow + xw, vw + xw)
      }
    }

    function ud(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        sw = {};
      for (let Kw of ww)
        for (let ww of Object.keys(Kw)) {
          let dw = Kw[ww],
            ow = sw[ww];
          if (void 0 === ow) sw[ww] = dw;
          else if (ow === dw || void 0 === dw);
          else {
            if (!Object.hasOwnProperty.call(xw, ww)) throw new Error("Config merge conflict for field " + ww);
            sw[ww] = xw[ww](ow, dw)
          }
        }
      for (let Kw in dw) void 0 === sw[Kw] && (sw[Kw] = dw[Kw]);
      return sw
    }
    qd.allowMultipleSelections = md, qd.tabSize = ew.define({
      combine: ww => ww.length ? ww[0] : 4
    }), qd.lineSeparator = Dd, qd.readOnly = Md, qd.phrases = ew.define({
      compare(ww, dw) {
        let xw = Object.keys(ww),
          sw = Object.keys(dw);
        return xw.length == sw.length && xw.every((xw => ww[xw] == dw[xw]))
      }
    }), qd.languageData = bd, qd.changeFilter = Yd, qd.transactionFilter = td, qd.transactionExtender = cd, Od.reconfigure = Nd.define();
    class rd {
      eq(ww) {
        return this == ww
      }
      range(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
        return kd.create(ww, dw, this)
      }
    }

    function ld(ww, dw) {
      return ww == dw || ww.constructor == dw.constructor && ww.eq(dw)
    }
    rd.prototype.startSide = rd.prototype.endSide = 0, rd.prototype.point = !1, rd.prototype.mapMode = iw.TrackDel;
    class kd {
      constructor(ww, dw, xw) {
        this.from = ww, this.to = dw, this.value = xw
      }
      static create(ww, dw, xw) {
        return new kd(ww, dw, xw)
      }
    }

    function Qd(ww, dw) {
      return ww.from - dw.from || ww.value.startSide - dw.value.startSide
    }
    class Rd {
      constructor(ww, dw, xw, sw) {
        this.from = ww, this.to = dw, this.value = xw, this.maxPoint = sw
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Kw = xw ? this.to : this.from;
        for (let ow = sw, vw = Kw.length;;) {
          if (ow == vw) return ow;
          let sw = ow + vw >> 1,
            Ow = Kw[sw] - ww || (xw ? this.value[sw].endSide : this.value[sw].startSide) - dw;
          if (sw == ow) return Ow >= 0 ? ow : vw;
          Ow >= 0 ? vw = sw : ow = sw + 1
        }
      }
      between(ww, dw, xw, sw) {
        for (let Kw = this.findIndex(dw, -1e9, !0), ow = this.findIndex(xw, 1e9, !1, Kw); Kw < ow; Kw++)
          if (!1 === sw(this.from[Kw] + ww, this.to[Kw] + ww, this.value[Kw])) return !1
      }
      map(ww, dw) {
        let xw = [],
          sw = [],
          Kw = [],
          ow = -1,
          vw = -1;
        for (let Ow = 0; Ow < this.value.length; Ow++) {
          let Ww, Sw, Cw = this.value[Ow],
            Hw = this.from[Ow] + ww,
            bw = this.to[Ow] + ww;
          if (Hw == bw) {
            let ww = dw.mapPos(Hw, Cw.startSide, Cw.mapMode);
            if (null == ww) continue;
            if (Ww = Sw = ww, Cw.startSide != Cw.endSide && (Sw = dw.mapPos(Hw, Cw.endSide), Sw < Ww)) continue
          } else if (Ww = dw.mapPos(Hw, Cw.startSide), Sw = dw.mapPos(bw, Cw.endSide), Ww > Sw || Ww == Sw && Cw.startSide > 0 && Cw.endSide <= 0) continue;
          (Sw - Ww || Cw.endSide - Cw.startSide) < 0 || (ow < 0 && (ow = Ww), Cw.point && (vw = Math.max(vw, Sw - Ww)), xw.push(Cw), sw.push(Ww - ow), Kw.push(Sw - ow))
        }
        return {
          mapped: xw.length ? new Rd(sw, Kw, xw, vw) : null,
          pos: ow
        }
      }
    }
    class zd {
      constructor(ww, dw, xw, sw) {
        this.chunkPos = ww, this.chunk = dw, this.nextLayer = xw, this.maxPoint = sw
      }
      static create(ww, dw, xw, sw) {
        return new zd(ww, dw, xw, sw)
      }
      get length() {
        let ww = this.chunk.length - 1;
        return ww < 0 ? 0 : Math.max(this.chunkEnd(ww), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let ww = this.nextLayer.size;
        for (let dw of this.chunk) ww += dw.value.length;
        return ww
      }
      chunkEnd(ww) {
        return this.chunkPos[ww] + this.chunk[ww].length
      }
      update(ww) {
        let {
          add: dw = [],
          sort: xw = !1,
          filterFrom: sw = 0,
          filterTo: Kw = this.length
        } = ww, ow = ww.filter;
        if (0 == dw.length && !ow) return this;
        if (xw && (dw = dw.slice().sort(Qd)), this.isEmpty) return dw.length ? zd.of(dw) : this;
        let vw = new Fd(this, null, -1).goto(0),
          Ow = 0,
          Ww = [],
          Sw = new ed;
        for (; vw.value || Ow < dw.length;)
          if (Ow < dw.length && (vw.from - dw[Ow].from || vw.startSide - dw[Ow].value.startSide) >= 0) {
            let ww = dw[Ow++];
            Sw.addInner(ww.from, ww.to, ww.value) || Ww.push(ww)
          } else 1 == vw.rangeIndex && vw.chunkIndex < this.chunk.length && (Ow == dw.length || this.chunkEnd(vw.chunkIndex) < dw[Ow].from) && (!ow || sw > this.chunkEnd(vw.chunkIndex) || Kw < this.chunkPos[vw.chunkIndex]) && Sw.addChunk(this.chunkPos[vw.chunkIndex], this.chunk[vw.chunkIndex]) ? vw.nextChunk() : ((!ow || sw > vw.to || Kw < vw.from || ow(vw.from, vw.to, vw.value)) && (Sw.addInner(vw.from, vw.to, vw.value) || Ww.push(kd.create(vw.from, vw.to, vw.value))), vw.next());
        return Sw.finishInner(this.nextLayer.isEmpty && !Ww.length ? zd.empty : this.nextLayer.update({
          add: Ww,
          filter: ow,
          filterFrom: sw,
          filterTo: Kw
        }))
      }
      map(ww) {
        if (ww.empty || this.isEmpty) return this;
        let dw = [],
          xw = [],
          sw = -1;
        for (let ow = 0; ow < this.chunk.length; ow++) {
          let Kw = this.chunkPos[ow],
            vw = this.chunk[ow],
            Ow = ww.touchesRange(Kw, Kw + vw.length);
          if (!1 === Ow) sw = Math.max(sw, vw.maxPoint), dw.push(vw), xw.push(ww.mapPos(Kw));
          else if (!0 === Ow) {
            let {
              mapped: ow,
              pos: Ow
            } = vw.map(Kw, ww);
            ow && (sw = Math.max(sw, ow.maxPoint), dw.push(ow), xw.push(Ow))
          }
        }
        let Kw = this.nextLayer.map(ww);
        return 0 == dw.length ? Kw : new zd(xw, dw, Kw || zd.empty, sw)
      }
      between(ww, dw, xw) {
        if (!this.isEmpty) {
          for (let sw = 0; sw < this.chunk.length; sw++) {
            let Kw = this.chunkPos[sw],
              ow = this.chunk[sw];
            if (dw >= Kw && ww <= Kw + ow.length && !1 === ow.between(Kw, ww - Kw, dw - Kw, xw)) return
          }
          this.nextLayer.between(ww, dw, xw)
        }
      }
      iter() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return Zd.from([this]).goto(ww)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Zd.from(ww).goto(dw)
      }
      static compare(ww, dw, xw, sw) {
        let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          ow = ww.filter((ww => ww.maxPoint > 0 || !ww.isEmpty && ww.maxPoint >= Kw)),
          vw = dw.filter((ww => ww.maxPoint > 0 || !ww.isEmpty && ww.maxPoint >= Kw)),
          Ow = Gd(ow, vw, xw),
          Ww = new Bd(ow, Ow, Kw),
          Sw = new Bd(vw, Ow, Kw);
        xw.iterGaps(((ww, dw, xw) => Ld(Ww, ww, Sw, dw, xw, sw))), xw.empty && 0 == xw.length && Ld(Ww, 0, Sw, 0, 0, sw)
      }
      static eq(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          sw = arguments.length > 3 ? arguments[3] : void 0;
        null == sw && (sw = 999999999);
        let Kw = ww.filter((ww => !ww.isEmpty && dw.indexOf(ww) < 0)),
          ow = dw.filter((dw => !dw.isEmpty && ww.indexOf(dw) < 0));
        if (Kw.length != ow.length) return !1;
        if (!Kw.length) return !0;
        let vw = Gd(Kw, ow),
          Ow = new Bd(Kw, vw, 0).goto(xw),
          Ww = new Bd(ow, vw, 0).goto(xw);
        for (;;) {
          if (Ow.to != Ww.to || !gd(Ow.active, Ww.active) || Ow.point && (!Ww.point || !ld(Ow.point, Ww.point))) return !1;
          if (Ow.to > sw) return !0;
          Ow.next(), Ww.next()
        }
      }
      static spans(ww, dw, xw, sw) {
        let Kw = new Bd(ww, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(dw),
          ow = dw,
          vw = Kw.openStart;
        for (;;) {
          let ww = Math.min(Kw.to, xw);
          if (Kw.point) {
            let xw = Kw.activeForPoint(Kw.to),
              Ow = Kw.pointFrom < dw ? xw.length + 1 : Kw.point.startSide < 0 ? xw.length : Math.min(xw.length, vw);
            sw.point(ow, ww, Kw.point, xw, Ow, Kw.pointRank), vw = Math.min(Kw.openEnd(ww), xw.length)
          } else ww > ow && (sw.span(ow, ww, Kw.active, vw), vw = Kw.openEnd(ww));
          if (Kw.to > xw) return vw + (Kw.point && Kw.to > xw ? 1 : 0);
          ow = Kw.to, Kw.next()
        }
      }
      static of (ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xw = new ed;
        for (let sw of ww instanceof kd ? [ww] : dw ? function(ww) {
            if (ww.length > 1)
              for (let dw = ww[0], xw = 1; xw < ww.length; xw++) {
                let sw = ww[xw];
                if (Qd(dw, sw) > 0) return ww.slice().sort(Qd);
                dw = sw
              }
            return ww
          }(ww) : ww) xw.add(sw.from, sw.to, sw.value);
        return xw.finish()
      }
      static join(ww) {
        if (!ww.length) return zd.empty;
        let dw = ww[ww.length - 1];
        for (let xw = ww.length - 2; xw >= 0; xw--)
          for (let sw = ww[xw]; sw != zd.empty; sw = sw.nextLayer) dw = new zd(sw.chunkPos, sw.chunk, dw, Math.max(sw.maxPoint, dw.maxPoint));
        return dw
      }
    }
    zd.empty = new zd([], [], null, -1), zd.empty.nextLayer = zd.empty;
    class ed {
      finishChunk(ww) {
        this.chunks.push(new Rd(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, ww && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(ww, dw, xw) {
        this.addInner(ww, dw, xw) || (this.nextLayer || (this.nextLayer = new ed)).add(ww, dw, xw)
      }
      addInner(ww, dw, xw) {
        let sw = ww - this.lastTo || xw.startSide - this.last.endSide;
        if (sw <= 0 && (ww - this.lastFrom || xw.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(sw < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = ww), this.from.push(ww - this.chunkStart), this.to.push(dw - this.chunkStart), this.last = xw, this.lastFrom = ww, this.lastTo = dw, this.value.push(xw), xw.point && (this.maxPoint = Math.max(this.maxPoint, dw - ww)), !0)
      }
      addChunk(ww, dw) {
        if ((ww - this.lastTo || dw.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, dw.maxPoint), this.chunks.push(dw), this.chunkPos.push(ww);
        let xw = dw.value.length - 1;
        return this.last = dw.value[xw], this.lastFrom = dw.from[xw] + ww, this.lastTo = dw.to[xw] + ww, !0
      }
      finish() {
        return this.finishInner(zd.empty)
      }
      finishInner(ww) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return ww;
        let dw = zd.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(ww) : ww, this.setMaxPoint);
        return this.from = null, dw
      }
    }

    function Gd(ww, dw, xw) {
      let sw = new Map;
      for (let ow of ww)
        for (let ww = 0; ww < ow.chunk.length; ww++) ow.chunk[ww].maxPoint <= 0 && sw.set(ow.chunk[ww], ow.chunkPos[ww]);
      let Kw = new Set;
      for (let ow of dw)
        for (let ww = 0; ww < ow.chunk.length; ww++) {
          let dw = sw.get(ow.chunk[ww]);
          null == dw || (xw ? xw.mapPos(dw) : dw) != ow.chunkPos[ww] || (null === xw || void 0 === xw ? void 0 : xw.touchesRange(dw, dw + ow.chunk[ww].length)) || Kw.add(ow.chunk[ww])
        }
      return Kw
    }
    class Fd {
      constructor(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = ww, this.skip = dw, this.minPoint = xw, this.rank = sw
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(ww, dw, !1), this
      }
      gotoInner(ww, dw, xw) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let dw = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(dw) || this.layer.chunkEnd(this.chunkIndex) < ww || dw.maxPoint < this.minPoint)) break;
          this.chunkIndex++, xw = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let sw = this.layer.chunk[this.chunkIndex].findIndex(ww - this.layer.chunkPos[this.chunkIndex], dw, !0);
          (!xw || this.rangeIndex < sw) && this.setRangeIndex(sw)
        }
        this.next()
      }
      forward(ww, dw) {
        (this.to - ww || this.endSide - dw) < 0 && this.gotoInner(ww, dw, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let ww = this.layer.chunkPos[this.chunkIndex],
              dw = this.layer.chunk[this.chunkIndex],
              xw = ww + dw.from[this.rangeIndex];
            if (this.from = xw, this.to = ww + dw.to[this.rangeIndex], this.value = dw.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
          }
        }
      }
      setRangeIndex(ww) {
        if (ww == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = ww
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(ww) {
        return this.from - ww.from || this.startSide - ww.startSide || this.rank - ww.rank || this.to - ww.to || this.endSide - ww.endSide
      }
    }
    class Zd {
      constructor(ww) {
        this.heap = ww
      }
      static from(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          sw = [];
        for (let Kw = 0; Kw < ww.length; Kw++)
          for (let ow = ww[Kw]; !ow.isEmpty; ow = ow.nextLayer) ow.maxPoint >= xw && sw.push(new Fd(ow, dw, xw, Kw));
        return 1 == sw.length ? sw[0] : new Zd(sw)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let xw of this.heap) xw.goto(ww, dw);
        for (let xw = this.heap.length >> 1; xw >= 0; xw--) Xd(this.heap, xw);
        return this.next(), this
      }
      forward(ww, dw) {
        for (let xw of this.heap) xw.forward(ww, dw);
        for (let xw = this.heap.length >> 1; xw >= 0; xw--) Xd(this.heap, xw);
        (this.to - ww || this.value.endSide - dw) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let ww = this.heap[0];
          this.from = ww.from, this.to = ww.to, this.value = ww.value, this.rank = ww.rank, ww.value && ww.next(), Xd(this.heap, 0)
        }
      }
    }

    function Xd(ww, dw) {
      for (let xw = ww[dw];;) {
        let sw = 1 + (dw << 1);
        if (sw >= ww.length) break;
        let Kw = ww[sw];
        if (sw + 1 < ww.length && Kw.compare(ww[sw + 1]) >= 0 && (Kw = ww[sw + 1], sw++), xw.compare(Kw) < 0) break;
        ww[sw] = xw, ww[dw] = Kw, dw = sw
      }
    }
    class Bd {
      constructor(ww, dw, xw) {
        this.minPoint = xw, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = Zd.from(ww, dw, xw)
      }
      goto(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(ww, dw), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = ww, this.endSide = dw, this.openStart = -1, this.next(), this
      }
      forward(ww, dw) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - ww || this.active[this.minActive].endSide - dw) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(ww, dw)
      }
      removeActive(ww) {
        wx(this.active, ww), wx(this.activeTo, ww), wx(this.activeRank, ww), this.minActive = xx(this.active, this.activeTo)
      }
      addActive(ww) {
        let dw = 0,
          {
            value: xw,
            to: sw,
            rank: Kw
          } = this.cursor;
        for (; dw < this.activeRank.length && (Kw - this.activeRank[dw] || sw - this.activeTo[dw]) > 0;) dw++;
        dx(this.active, dw, xw), dx(this.activeTo, dw, sw), dx(this.activeRank, dw, Kw), ww && dx(ww, dw, this.cursor.from), this.minActive = xx(this.active, this.activeTo)
      }
      next() {
        let ww = this.to,
          dw = this.point;
        this.point = null;
        let xw = this.openStart < 0 ? [] : null;
        for (;;) {
          let sw = this.minActive;
          if (sw > -1 && (this.activeTo[sw] - this.cursor.from || this.active[sw].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[sw] > ww) {
              this.to = this.activeTo[sw], this.endSide = this.active[sw].endSide;
              break
            }
            this.removeActive(sw), xw && wx(xw, sw)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > ww) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let ww = this.cursor.value;
              if (ww.point) {
                if (!(dw && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = ww, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = ww.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(xw), this.cursor.next()
            }
          }
        }
        if (xw) {
          this.openStart = 0;
          for (let dw = xw.length - 1; dw >= 0 && xw[dw] < ww; dw--) this.openStart++
        }
      }
      activeForPoint(ww) {
        if (!this.active.length) return this.active;
        let dw = [];
        for (let xw = this.active.length - 1; xw >= 0 && !(this.activeRank[xw] < this.pointRank); xw--)(this.activeTo[xw] > ww || this.activeTo[xw] == ww && this.active[xw].endSide >= this.point.endSide) && dw.push(this.active[xw]);
        return dw.reverse()
      }
      openEnd(ww) {
        let dw = 0;
        for (let xw = this.activeTo.length - 1; xw >= 0 && this.activeTo[xw] > ww; xw--) dw++;
        return dw
      }
    }

    function Ld(ww, dw, xw, sw, Kw, ow) {
      ww.goto(dw), xw.goto(sw);
      let vw = sw + Kw,
        Ow = sw,
        Ww = sw - dw,
        Sw = !!ow.boundChange;
      for (let Cw = !1;;) {
        let dw = ww.to + Ww - xw.to,
          sw = dw || ww.endSide - xw.endSide,
          Kw = sw < 0 ? ww.to + Ww : xw.to,
          Hw = Math.min(Kw, vw);
        if (ww.point || xw.point ? (ww.point && xw.point && ld(ww.point, xw.point) && gd(ww.activeForPoint(ww.to), xw.activeForPoint(xw.to)) || ow.comparePoint(Ow, Hw, ww.point, xw.point), Cw = !1) : (Cw && ow.boundChange(Ow), Hw > Ow && !gd(ww.active, xw.active) && ow.compareRange(Ow, Hw, ww.active, xw.active), Sw && Hw < vw && (dw || ww.openEnd(Kw) != xw.openEnd(Kw)) && (Cw = !0)), Kw > vw) break;
        Ow = Kw, sw <= 0 && ww.next(), sw >= 0 && xw.next()
      }
    }

    function gd(ww, dw) {
      if (ww.length != dw.length) return !1;
      for (let xw = 0; xw < ww.length; xw++)
        if (ww[xw] != dw[xw] && !ld(ww[xw], dw[xw])) return !1;
      return !0
    }

    function wx(ww, dw) {
      for (let xw = dw, sw = ww.length - 1; xw < sw; xw++) ww[xw] = ww[xw + 1];
      ww.pop()
    }

    function dx(ww, dw, xw) {
      for (let sw = ww.length - 1; sw >= dw; sw--) ww[sw + 1] = ww[sw];
      ww[dw] = xw
    }

    function xx(ww, dw) {
      let xw = -1,
        sw = 1e9;
      for (let Kw = 0; Kw < dw.length; Kw++)(dw[Kw] - sw || ww[Kw].endSide - ww[xw].endSide) < 0 && (xw = Kw, sw = dw[Kw]);
      return xw
    }

    function sx(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ww.length,
        sw = 0;
      for (let Kw = 0; Kw < xw && Kw < ww.length;) 9 == ww.charCodeAt(Kw) ? (sw += dw - sw % dw, Kw++) : (sw++, Kw = fw(ww, Kw));
      return sw
    }

    function Kx(ww, dw, xw, sw) {
      for (let Kw = 0, ow = 0;;) {
        if (ow >= dw) return Kw;
        if (Kw == ww.length) break;
        ow += 9 == ww.charCodeAt(Kw) ? xw - ow % xw : 1, Kw = fw(ww, Kw)
      }
      return !0 === sw ? -1 : ww.length
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);