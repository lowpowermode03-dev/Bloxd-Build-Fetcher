export const id = 359;
export const ids = [359];
export const modules = {
  54596: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => vL,
      e: () => nF,
      ChangeSet: () => IF,
      g: () => kL,
      i: () => BF,
      j: () => DL,
      l: () => SF,
      m: () => PF,
      q: () => VL,
      u: () => BL,
      s: () => oL,
      y: () => KL,
      A: () => wL,
      D: () => iF,
      H: () => GF,
      J: () => aL,
      N: () => fF,
      Q: () => XF,
      R: () => WL,
      V: () => Fy,
      Y: () => gF,
      Z: () => Ly,
      ab: () => tF
    });
    let EF = [],
      VF = [];

    function UF(FF) {
      if (FF < 768) return !1;
      for (let LF = 0, yF = EF.length;;) {
        let UF = LF + yF >> 1;
        if (FF < EF[UF]) yF = UF;
        else {
          if (!(FF >= VF[UF])) return !0;
          LF = UF + 1
        }
        if (LF == yF) return !1
      }
    }

    function ZF(FF) {
      return FF >= 127462 && FF <= 127487
    }(() => {
      let FF = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((FF => FF ? parseInt(FF, 36) : 1));
      for (let LF = 0, yF = 0; LF < FF.length; LF++)(LF % 2 ? VF : EF).push(yF += FF[LF])
    })();
    const pF = 8205;

    function uF(FF, LF) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? HF : NF)(FF, LF, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function HF(FF, LF, yF) {
      if (LF == FF.length) return LF;
      LF && AF(FF.charCodeAt(LF)) && CF(FF.charCodeAt(LF - 1)) && LF--;
      let EF = rF(FF, LF);
      for (LF += JF(EF); LF < FF.length;) {
        let VF = rF(FF, LF);
        if (EF == pF || VF == pF || yF && UF(VF)) LF += JF(VF), EF = VF;
        else {
          if (!ZF(VF)) break;
          {
            let yF = 0,
              EF = LF - 2;
            for (; EF >= 0 && ZF(rF(FF, EF));) yF++, EF -= 2;
            if (yF % 2 == 0) break;
            LF += 2
          }
        }
      }
      return LF
    }

    function NF(FF, LF, yF) {
      for (; LF > 0;) {
        let EF = HF(FF, LF - 2, yF);
        if (EF < LF) return EF;
        LF--
      }
      return 0
    }

    function rF(FF, LF) {
      let yF = FF.charCodeAt(LF);
      if (!CF(yF) || LF + 1 == FF.length) return yF;
      let EF = FF.charCodeAt(LF + 1);
      return AF(EF) ? EF - 56320 + (yF - 55296 << 10) + 65536 : yF
    }

    function AF(FF) {
      return FF >= 56320 && FF < 57344
    }

    function CF(FF) {
      return FF >= 55296 && FF < 56320
    }

    function JF(FF) {
      return FF < 65536 ? 1 : 2
    }
    class GF {
      lineAt(FF) {
        if (FF < 0 || FF > this.length) throw new RangeError(`Invalid position ${FF} in document of length ${this.length}`);
        return this.lineInner(FF, !1, 1, 0)
      }
      line(FF) {
        if (FF < 1 || FF > this.lines) throw new RangeError(`Invalid line number ${FF} in ${this.lines}-line document`);
        return this.lineInner(FF, !0, 1, 0)
      }
      replace(FF, LF, yF) {
        [FF, LF] = qF(this, FF, LF);
        let EF = [];
        return this.decompose(0, FF, EF, 2), yF.length && yF.decompose(0, yF.length, EF, 3), this.decompose(LF, this.length, EF, 1), bF.from(EF, this.length - (LF - FF) + yF.length)
      }
      append(FF) {
        return this.replace(this.length, this.length, FF)
      }
      slice(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [FF, LF] = qF(this, FF, LF);
        let yF = [];
        return this.decompose(FF, LF, yF, 0), bF.from(yF, LF - FF)
      }
      eq(FF) {
        if (FF == this) return !0;
        if (FF.length != this.length || FF.lines != this.lines) return !1;
        let LF = this.scanIdentical(FF, 1),
          yF = this.length - this.scanIdentical(FF, -1),
          EF = new MF(this),
          VF = new MF(FF);
        for (let UF = LF, ZF = LF;;) {
          if (EF.next(UF), VF.next(UF), UF = 0, EF.lineBreak != VF.lineBreak || EF.done != VF.done || EF.value != VF.value) return !1;
          if (ZF += EF.value.length, EF.done || ZF >= yF) return !0
        }
      }
      iter() {
        return new MF(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new wF(this, FF, LF)
      }
      iterLines(FF, LF) {
        let yF;
        if (null == FF) yF = this.iter();
        else {
          null == LF && (LF = this.lines + 1);
          let EF = this.line(FF).from;
          yF = this.iterRange(EF, Math.max(EF, LF == this.lines + 1 ? this.length : LF <= 1 ? 0 : this.line(LF - 1).to))
        }
        return new aF(yF)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let FF = [];
        return this.flatten(FF), FF
      }
      constructor() {}
      static of (FF) {
        if (0 == FF.length) throw new RangeError("A document must have at least one line");
        return 1 != FF.length || FF[0] ? FF.length <= 32 ? new eF(FF) : bF.from(eF.split(FF, [])) : GF.empty
      }
    }
    class eF extends GF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(FF) {
          let LF = -1;
          for (let yF of FF) LF += yF.length + 1;
          return LF
        }(FF);
        super(), this.text = FF, this.length = LF
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(FF, LF, yF, EF) {
        for (let VF = 0;; VF++) {
          let UF = this.text[VF],
            ZF = EF + UF.length;
          if ((LF ? yF : ZF) >= FF) return new RF(EF, ZF, yF, UF);
          EF = ZF + 1, yF++
        }
      }
      decompose(FF, LF, yF, EF) {
        let VF = FF <= 0 && LF >= this.length ? this : new eF(QF(this.text, FF, LF), Math.min(LF, this.length) - Math.max(0, FF));
        if (1 & EF) {
          let FF = yF.pop(),
            LF = vF(VF.text, FF.text.slice(), 0, VF.length);
          if (LF.length <= 32) yF.push(new eF(LF, FF.length + VF.length));
          else {
            let FF = LF.length >> 1;
            yF.push(new eF(LF.slice(0, FF)), new eF(LF.slice(FF)))
          }
        } else yF.push(VF)
      }
      replace(FF, LF, yF) {
        if (!(yF instanceof eF)) return super.replace(FF, LF, yF);
        [FF, LF] = qF(this, FF, LF);
        let EF = vF(this.text, vF(yF.text, QF(this.text, 0, FF)), LF),
          VF = this.length + yF.length - (LF - FF);
        return EF.length <= 32 ? new eF(EF, VF) : bF.from(eF.split(EF, []), VF)
      }
      sliceString(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [FF, LF] = qF(this, FF, LF);
        let EF = "";
        for (let VF = 0, UF = 0; VF <= LF && UF < this.text.length; UF++) {
          let ZF = this.text[UF],
            pF = VF + ZF.length;
          VF > FF && UF && (EF += yF), FF < pF && LF > VF && (EF += ZF.slice(Math.max(0, FF - VF), LF - VF)), VF = pF + 1
        }
        return EF
      }
      flatten(FF) {
        for (let LF of this.text) FF.push(LF)
      }
      scanIdentical() {
        return 0
      }
      static split(FF, LF) {
        let yF = [],
          EF = -1;
        for (let VF of FF) yF.push(VF), EF += VF.length + 1, 32 == yF.length && (LF.push(new eF(yF, EF)), yF = [], EF = -1);
        return EF > -1 && LF.push(new eF(yF, EF)), LF
      }
    }
    class bF extends GF {
      constructor(FF, LF) {
        super(), this.children = FF, this.length = LF, this.lines = 0;
        for (let yF of FF) this.lines += yF.lines
      }
      lineInner(FF, LF, yF, EF) {
        for (let VF = 0;; VF++) {
          let UF = this.children[VF],
            ZF = EF + UF.length,
            pF = yF + UF.lines - 1;
          if ((LF ? pF : ZF) >= FF) return UF.lineInner(FF, LF, yF, EF);
          EF = ZF + 1, yF = pF + 1
        }
      }
      decompose(FF, LF, yF, EF) {
        for (let VF = 0, UF = 0; UF <= LF && VF < this.children.length; VF++) {
          let ZF = this.children[VF],
            pF = UF + ZF.length;
          if (FF <= pF && LF >= UF) {
            let VF = EF & ((UF <= FF ? 1 : 0) | (pF >= LF ? 2 : 0));
            UF >= FF && pF <= LF && !VF ? yF.push(ZF) : ZF.decompose(FF - UF, LF - UF, yF, VF)
          }
          UF = pF + 1
        }
      }
      replace(FF, LF, yF) {
        if ([FF, LF] = qF(this, FF, LF), yF.lines < this.lines)
          for (let EF = 0, VF = 0; EF < this.children.length; EF++) {
            let UF = this.children[EF],
              ZF = VF + UF.length;
            if (FF >= VF && LF <= ZF) {
              let pF = UF.replace(FF - VF, LF - VF, yF),
                uF = this.lines - UF.lines + pF.lines;
              if (pF.lines < uF >> 4 && pF.lines > uF >> 6) {
                let VF = this.children.slice();
                return VF[EF] = pF, new bF(VF, this.length - (LF - FF) + yF.length)
              }
              return super.replace(VF, ZF, pF)
            }
            VF = ZF + 1
          }
        return super.replace(FF, LF, yF)
      }
      sliceString(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [FF, LF] = qF(this, FF, LF);
        let EF = "";
        for (let VF = 0, UF = 0; VF < this.children.length && UF <= LF; VF++) {
          let ZF = this.children[VF],
            pF = UF + ZF.length;
          UF > FF && VF && (EF += yF), FF < pF && LF > UF && (EF += ZF.sliceString(FF - UF, LF - UF, yF)), UF = pF + 1
        }
        return EF
      }
      flatten(FF) {
        for (let LF of this.children) LF.flatten(FF)
      }
      scanIdentical(FF, LF) {
        if (!(FF instanceof bF)) return 0;
        let yF = 0,
          [EF, VF, UF, ZF] = LF > 0 ? [0, 0, this.children.length, FF.children.length] : [this.children.length - 1, FF.children.length - 1, -1, -1];
        for (;; EF += LF, VF += LF) {
          if (EF == UF || VF == ZF) return yF;
          let pF = this.children[EF],
            uF = FF.children[VF];
          if (pF != uF) return yF + pF.scanIdentical(uF, LF);
          yF += pF.length + 1
        }
      }
      static from(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.reduce(((FF, LF) => FF + LF.length + 1), -1),
          yF = 0;
        for (let AF of FF) yF += AF.lines;
        if (yF < 32) {
          let yF = [];
          for (let LF of FF) LF.flatten(yF);
          return new eF(yF, LF)
        }
        let EF = Math.max(32, yF >> 5),
          VF = EF << 1,
          UF = EF >> 1,
          ZF = [],
          pF = 0,
          uF = -1,
          HF = [];

        function NF(FF) {
          let LF;
          if (FF.lines > VF && FF instanceof bF)
            for (let yF of FF.children) NF(yF);
          else FF.lines > UF && (pF > UF || !pF) ? (rF(), ZF.push(FF)) : FF instanceof eF && pF && (LF = HF[HF.length - 1]) instanceof eF && FF.lines + LF.lines <= 32 ? (pF += FF.lines, uF += FF.length + 1, HF[HF.length - 1] = new eF(LF.text.concat(FF.text), LF.length + 1 + FF.length)) : (pF + FF.lines > EF && rF(), pF += FF.lines, uF += FF.length + 1, HF.push(FF))
        }

        function rF() {
          0 != pF && (ZF.push(1 == HF.length ? HF[0] : bF.from(HF, uF)), uF = -1, pF = HF.length = 0)
        }
        for (let AF of FF) NF(AF);
        return rF(), 1 == ZF.length ? ZF[0] : new bF(ZF, LF)
      }
    }

    function vF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let VF = 0, UF = 0, ZF = !0; UF < FF.length && VF <= EF; UF++) {
        let pF = FF[UF],
          uF = VF + pF.length;
        uF >= yF && (uF > EF && (pF = pF.slice(0, EF - VF)), VF < yF && (pF = pF.slice(yF - VF)), ZF ? (LF[LF.length - 1] += pF, ZF = !1) : LF.push(pF)), VF = uF + 1
      }
      return LF
    }

    function QF(FF, LF, yF) {
      return vF(FF, [""], LF, yF)
    }
    GF.empty = new eF([""], 0);
    class MF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = LF, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [FF], this.offsets = [LF > 0 ? 1 : (FF instanceof eF ? FF.text.length : FF.children.length) << 1]
      }
      nextInner(FF, LF) {
        for (this.done = this.lineBreak = !1;;) {
          let yF = this.nodes.length - 1,
            EF = this.nodes[yF],
            VF = this.offsets[yF],
            UF = VF >> 1,
            ZF = EF instanceof eF ? EF.text.length : EF.children.length;
          if (UF == (LF > 0 ? ZF : 0)) {
            if (0 == yF) return this.done = !0, this.value = "", this;
            LF > 0 && this.offsets[yF - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & VF) == (LF > 0 ? 0 : 1)) {
            if (this.offsets[yF] += LF, 0 == FF) return this.lineBreak = !0, this.value = "\n", this;
            FF--
          } else if (EF instanceof eF) {
            let VF = EF.text[UF + (LF < 0 ? -1 : 0)];
            if (this.offsets[yF] += LF, VF.length > Math.max(0, FF)) return this.value = 0 == FF ? VF : LF > 0 ? VF.slice(FF) : VF.slice(0, VF.length - FF), this;
            FF -= VF.length
          } else {
            let VF = EF.children[UF + (LF < 0 ? -1 : 0)];
            FF > VF.length ? (FF -= VF.length, this.offsets[yF] += LF) : (LF < 0 && this.offsets[yF]--, this.nodes.push(VF), this.offsets.push(LF > 0 ? 1 : (VF instanceof eF ? VF.text.length : VF.children.length) << 1))
          }
        }
      }
      next() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return FF < 0 && (this.nextInner(-FF, -this.dir), FF = this.value.length), this.nextInner(FF, this.dir)
      }
    }
    class wF {
      constructor(FF, LF, yF) {
        this.value = "", this.done = !1, this.cursor = new MF(FF, LF > yF ? -1 : 1), this.pos = LF > yF ? FF.length : 0, this.from = Math.min(LF, yF), this.to = Math.max(LF, yF)
      }
      nextInner(FF, LF) {
        if (LF < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        FF += Math.max(0, LF < 0 ? this.pos - this.to : this.from - this.pos);
        let yF = LF < 0 ? this.pos - this.from : this.to - this.pos;
        FF > yF && (FF = yF), yF -= FF;
        let {
          value: EF
        } = this.cursor.next(FF);
        return this.pos += (EF.length + FF) * LF, this.value = EF.length <= yF ? EF : LF < 0 ? EF.slice(EF.length - yF) : EF.slice(0, yF), this.done = !this.value, this
      }
      next() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return FF < 0 ? FF = Math.max(FF, this.from - this.pos) : FF > 0 && (FF = Math.min(FF, this.to - this.pos)), this.nextInner(FF, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class aF {
      constructor(FF) {
        this.inner = FF, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: LF,
            lineBreak: yF,
            value: EF
          } = this.inner.next(FF);
        return LF && this.afterBreak ? (this.value = "", this.afterBreak = !1) : LF ? (this.done = !0, this.value = "") : yF ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = EF, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (GF.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, MF.prototype[Symbol.iterator] = wF.prototype[Symbol.iterator] = aF.prototype[Symbol.iterator] = function() {
      return this
    });
    class RF {
      constructor(FF, LF, yF, EF) {
        this.from = FF, this.to = LF, this.number = yF, this.text = EF
      }
      get length() {
        return this.to - this.from
      }
    }

    function qF(FF, LF, yF) {
      return [LF = Math.max(0, Math.min(FF.length, LF)), Math.max(LF, Math.min(FF.length, yF))]
    }

    function gF(FF, LF) {
      return uF(FF, LF, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function fF(FF, LF) {
      let yF = FF.charCodeAt(LF);
      if (!((EF = yF) >= 55296 && EF < 56320) || LF + 1 == FF.length) return yF;
      var EF;
      let VF = FF.charCodeAt(LF + 1);
      return function(FF) {
        return FF >= 56320 && FF < 57344
      }(VF) ? VF - 56320 + (yF - 55296 << 10) + 65536 : yF
    }

    function tF(FF) {
      return FF <= 65535 ? String.fromCharCode(FF) : (FF -= 65536, String.fromCharCode(55296 + (FF >> 10), 56320 + (1023 & FF)))
    }

    function XF(FF) {
      return FF < 65536 ? 1 : 2
    }
    const kF = /\r\n?|\n/;
    var PF = function(FF) {
      return FF[FF.Simple = 0] = "Simple", FF[FF.TrackDel = 1] = "TrackDel", FF[FF.TrackBefore = 2] = "TrackBefore", FF[FF.TrackAfter = 3] = "TrackAfter", FF
    }(PF || (PF = {}));
    class nF {
      constructor(FF) {
        this.sections = FF
      }
      get length() {
        let FF = 0;
        for (let LF = 0; LF < this.sections.length; LF += 2) FF += this.sections[LF];
        return FF
      }
      get newLength() {
        let FF = 0;
        for (let LF = 0; LF < this.sections.length; LF += 2) {
          let yF = this.sections[LF + 1];
          FF += yF < 0 ? this.sections[LF] : yF
        }
        return FF
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(FF) {
        for (let LF = 0, yF = 0, EF = 0; LF < this.sections.length;) {
          let VF = this.sections[LF++],
            UF = this.sections[LF++];
          UF < 0 ? (FF(yF, EF, VF), EF += VF) : EF += UF, yF += VF
        }
      }
      iterChangedRanges(FF) {
        KF(this, FF, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let FF = [];
        for (let LF = 0; LF < this.sections.length;) {
          let yF = this.sections[LF++],
            EF = this.sections[LF++];
          EF < 0 ? FF.push(yF, EF) : FF.push(EF, yF)
        }
        return new nF(FF)
      }
      composeDesc(FF) {
        return this.empty ? FF : FF.empty ? this : mF(this, FF)
      }
      mapDesc(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return FF.empty ? this : cF(this, FF, LF)
      }
      mapPos(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : PF.Simple,
          EF = 0,
          VF = 0;
        for (let UF = 0; UF < this.sections.length;) {
          let ZF = this.sections[UF++],
            pF = this.sections[UF++],
            uF = EF + ZF;
          if (pF < 0) {
            if (uF > FF) return VF + (FF - EF);
            VF += ZF
          } else {
            if (yF != PF.Simple && uF >= FF && (yF == PF.TrackDel && EF < FF && uF > FF || yF == PF.TrackBefore && EF < FF || yF == PF.TrackAfter && uF > FF)) return null;
            if (uF > FF || uF == FF && LF < 0 && !ZF) return FF == EF || LF < 0 ? VF : VF + pF;
            VF += pF
          }
          EF = uF
        }
        if (FF > EF) throw new RangeError(`Position ${FF} is out of range for changeset of length ${EF}`);
        return VF
      }
      touchesRange(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        for (let yF = 0, EF = 0; yF < this.sections.length && EF <= LF;) {
          let VF = EF + this.sections[yF++];
          if (this.sections[yF++] >= 0 && EF <= LF && VF >= FF) return !(EF < FF && VF > LF) || "cover";
          EF = VF
        }
        return !1
      }
      toString() {
        let FF = "";
        for (let LF = 0; LF < this.sections.length;) {
          let yF = this.sections[LF++],
            EF = this.sections[LF++];
          FF += (FF ? " " : "") + yF + (EF >= 0 ? ":" + EF : "")
        }
        return FF
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(FF) {
        if (!Array.isArray(FF) || FF.length % 2 || FF.some((FF => "number" != typeof FF))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new nF(FF)
      }
      static create(FF) {
        return new nF(FF)
      }
    }
    class IF extends nF {
      constructor(FF, LF) {
        super(FF), this.inserted = LF
      }
      apply(FF) {
        if (this.length != FF.length) throw new RangeError("Applying change set to a document with the wrong length");
        return KF(this, ((LF, yF, EF, VF, UF) => FF = FF.replace(EF, EF + (yF - LF), UF)), !1), FF
      }
      mapDesc(FF) {
        return cF(this, FF, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(FF) {
        let LF = this.sections.slice(),
          yF = [];
        for (let EF = 0, VF = 0; EF < LF.length; EF += 2) {
          let UF = LF[EF],
            ZF = LF[EF + 1];
          if (ZF >= 0) {
            LF[EF] = ZF, LF[EF + 1] = UF;
            let pF = EF >> 1;
            for (; yF.length < pF;) yF.push(GF.empty);
            yF.push(UF ? FF.slice(VF, VF + UF) : GF.empty)
          }
          VF += UF
        }
        return new IF(LF, yF)
      }
      compose(FF) {
        return this.empty ? FF : FF.empty ? this : mF(this, FF, !0)
      }
      map(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return FF.empty ? this : cF(this, FF, LF, !0)
      }
      iterChanges(FF) {
        KF(this, FF, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return nF.create(this.sections)
      }
      filter(FF) {
        let LF = [],
          yF = [],
          EF = [],
          VF = new hF(this);
        FF: for (let UF = 0, ZF = 0;;) {
          let pF = UF == FF.length ? 1e9 : FF[UF++];
          for (; ZF < pF || ZF == pF && 0 == VF.len;) {
            if (VF.done) break FF;
            let FF = Math.min(VF.len, pF - ZF);
            DF(EF, FF, -1);
            let UF = -1 == VF.ins ? -1 : 0 == VF.off ? VF.ins : 0;
            DF(LF, FF, UF), UF > 0 && WF(yF, LF, VF.text), VF.forward(FF), ZF += FF
          }
          let uF = FF[UF++];
          for (; ZF < uF;) {
            if (VF.done) break FF;
            let FF = Math.min(VF.len, uF - ZF);
            DF(LF, FF, -1), DF(EF, FF, -1 == VF.ins ? -1 : 0 == VF.off ? VF.ins : 0), VF.forward(FF), ZF += FF
          }
        }
        return {
          changes: new IF(LF, yF),
          filtered: nF.create(EF)
        }
      }
      toJSON() {
        let FF = [];
        for (let LF = 0; LF < this.sections.length; LF += 2) {
          let yF = this.sections[LF],
            EF = this.sections[LF + 1];
          EF < 0 ? FF.push(yF) : 0 == EF ? FF.push([yF]) : FF.push([yF].concat(this.inserted[LF >> 1].toJSON()))
        }
        return FF
      }
      static of (FF, LF, yF) {
        let EF = [],
          VF = [],
          UF = 0,
          ZF = null;

        function pF() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !EF.length) return;
          UF < LF && DF(EF, LF - UF, -1);
          let FF = new IF(EF, VF);
          ZF = ZF ? ZF.compose(FF.map(ZF)) : FF, EF = [], VF = [], UF = 0
        }
        return function FF(uF) {
          if (Array.isArray(uF))
            for (let LF of uF) FF(LF);
          else if (uF instanceof IF) {
            if (uF.length != LF) throw new RangeError(`Mismatched change set length (got ${uF.length}, expected ${LF})`);
            pF(), ZF = ZF ? ZF.compose(uF.map(ZF)) : uF
          } else {
            let {
              from: FF,
              to: ZF = FF,
              insert: HF
            } = uF;
            if (FF > ZF || FF < 0 || ZF > LF) throw new RangeError(`Invalid change range ${FF} to ${ZF} (in doc of length ${LF})`);
            let NF = HF ? "string" == typeof HF ? GF.of(HF.split(yF || kF)) : HF : GF.empty,
              rF = NF.length;
            if (FF == ZF && 0 == rF) return;
            FF < UF && pF(), FF > UF && DF(EF, FF - UF, -1), DF(EF, ZF - FF, rF), WF(VF, EF, NF), UF = ZF
          }
        }(FF), pF(!ZF), ZF
      }
      static empty(FF) {
        return new IF(FF ? [FF, -1] : [], [])
      }
      static fromJSON(FF) {
        if (!Array.isArray(FF)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let LF = [],
          yF = [];
        for (let EF = 0; EF < FF.length; EF++) {
          let VF = FF[EF];
          if ("number" == typeof VF) LF.push(VF, -1);
          else {
            if (!Array.isArray(VF) || "number" != typeof VF[0] || VF.some(((FF, LF) => LF && "string" != typeof FF))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == VF.length) LF.push(VF[0], 0);
            else {
              for (; yF.length < EF;) yF.push(GF.empty);
              yF[EF] = GF.of(VF.slice(1)), LF.push(VF[0], yF[EF].length)
            }
          }
        }
        return new IF(LF, yF)
      }
      static createSet(FF, LF) {
        return new IF(FF, LF)
      }
    }

    function DF(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == LF && yF <= 0) return;
      let VF = FF.length - 2;
      VF >= 0 && yF <= 0 && yF == FF[VF + 1] ? FF[VF] += LF : VF >= 0 && 0 == LF && 0 == FF[VF] ? FF[VF + 1] += yF : EF ? (FF[VF] += LF, FF[VF + 1] += yF) : FF.push(LF, yF)
    }

    function WF(FF, LF, yF) {
      if (0 == yF.length) return;
      let EF = LF.length - 2 >> 1;
      if (EF < FF.length) FF[FF.length - 1] = FF[FF.length - 1].append(yF);
      else {
        for (; FF.length < EF;) FF.push(GF.empty);
        FF.push(yF)
      }
    }

    function KF(FF, LF, yF) {
      let EF = FF.inserted;
      for (let VF = 0, UF = 0, ZF = 0; ZF < FF.sections.length;) {
        let pF = FF.sections[ZF++],
          uF = FF.sections[ZF++];
        if (uF < 0) VF += pF, UF += pF;
        else {
          let HF = VF,
            NF = UF,
            rF = GF.empty;
          for (; HF += pF, NF += uF, uF && EF && (rF = rF.append(EF[ZF - 2 >> 1])), !(yF || ZF == FF.sections.length || FF.sections[ZF + 1] < 0);) pF = FF.sections[ZF++], uF = FF.sections[ZF++];
          LF(VF, HF, UF, NF, rF), VF = HF, UF = NF
        }
      }
    }

    function cF(FF, LF, yF) {
      let EF = [],
        VF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        UF = new hF(FF),
        ZF = new hF(LF),
        pF = 0;
      for (let uF = -1;;) {
        if (++pF > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (UF.done && ZF.len || ZF.done && UF.len) throw new Error("Mismatched change set lengths");
        if (-1 == UF.ins && -1 == ZF.ins) {
          let FF = Math.min(UF.len, ZF.len);
          DF(EF, FF, -1), UF.forward(FF), ZF.forward(FF)
        } else if (ZF.ins >= 0 && (UF.ins < 0 || uF == UF.i || 0 == UF.off && (ZF.len < UF.len || ZF.len == UF.len && !yF))) {
          let FF = ZF.len;
          for (DF(EF, ZF.ins, -1); FF;) {
            if (++pF > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let LF = Math.min(UF.len, FF);
            UF.ins >= 0 && uF < UF.i && UF.len <= LF && (DF(EF, 0, UF.ins), VF && WF(VF, EF, UF.text), uF = UF.i), UF.forward(LF), FF -= LF
          }
          ZF.next()
        } else {
          if (!(UF.ins >= 0)) {
            if (UF.done && ZF.done) return VF ? IF.createSet(EF, VF) : nF.create(EF);
            throw new Error("Mismatched change set lengths")
          } {
            let FF = 0,
              LF = UF.len;
            for (; LF;) {
              if (++pF > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == ZF.ins) {
                let yF = Math.min(LF, ZF.len);
                FF += yF, LF -= yF, ZF.forward(yF)
              } else {
                if (!(0 == ZF.ins && ZF.len < LF)) break;
                LF -= ZF.len, ZF.next()
              }
            }
            DF(EF, FF, uF < UF.i ? UF.ins : 0), VF && uF < UF.i && WF(VF, EF, UF.text), uF = UF.i, UF.forward(UF.len - LF)
          }
        }
      }
    }

    function mF(FF, LF) {
      let yF = [],
        EF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        VF = new hF(FF),
        UF = new hF(LF),
        ZF = 0;
      for (let pF = !1;;) {
        if (++ZF > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (VF.done && UF.done) return EF ? IF.createSet(yF, EF) : nF.create(yF);
        if (0 == VF.ins) DF(yF, VF.len, 0, pF), VF.next();
        else if (0 != UF.len || UF.done) {
          if (VF.done || UF.done) throw new Error("Mismatched change set lengths");
          {
            let FF = Math.min(VF.len2, UF.len),
              LF = yF.length;
            if (-1 == VF.ins) {
              let LF = -1 == UF.ins ? -1 : UF.off ? 0 : UF.ins;
              DF(yF, FF, LF, pF), EF && LF && WF(EF, yF, UF.text)
            } else - 1 == UF.ins ? (DF(yF, VF.off ? 0 : VF.len, FF, pF), EF && WF(EF, yF, VF.textBit(FF))) : (DF(yF, VF.off ? 0 : VF.len, UF.off ? 0 : UF.ins, pF), EF && !UF.off && WF(EF, yF, UF.text));
            pF = (VF.ins > FF || UF.ins >= 0 && UF.len > FF) && (pF || yF.length > LF), VF.forward2(FF), UF.forward(FF)
          }
        } else DF(yF, 0, UF.ins, pF), EF && WF(EF, yF, UF.text), UF.next()
      }
    }
    class hF {
      constructor(FF) {
        this.set = FF, this.i = 0, this.next()
      }
      next() {
        let {
          sections: FF
        } = this.set;
        this.i < FF.length ? (this.len = FF[this.i++], this.ins = FF[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: FF
        } = this.set, LF = this.i - 2 >> 1;
        return LF >= FF.length ? GF.empty : FF[LF]
      }
      textBit(FF) {
        let {
          inserted: LF
        } = this.set, yF = this.i - 2 >> 1;
        return yF >= LF.length && !FF ? GF.empty : LF[yF].slice(this.off, null == FF ? void 0 : this.off + FF)
      }
      forward(FF) {
        FF == this.len ? this.next() : (this.len -= FF, this.off += FF)
      }
      forward2(FF) {
        -1 == this.ins ? this.forward(FF) : FF == this.ins ? this.next() : (this.ins -= FF, this.off += FF)
      }
    }
    class zF {
      constructor(FF, LF, yF) {
        this.from = FF, this.to = LF, this.flags = yF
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
        let FF = 7 & this.flags;
        return 7 == FF ? null : FF
      }
      get goalColumn() {
        let FF = this.flags >> 6;
        return 16777215 == FF ? void 0 : FF
      }
      map(FF) {
        let LF, yF, EF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? LF = yF = FF.mapPos(this.from, EF) : (LF = FF.mapPos(this.from, 1), yF = FF.mapPos(this.to, -1)), LF == this.from && yF == this.to ? this : new zF(LF, yF, this.flags)
      }
      extend(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF,
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (FF <= this.anchor && LF >= this.anchor) return BF.range(FF, LF, void 0, void 0, yF);
        let EF = Math.abs(FF - this.anchor) > Math.abs(LF - this.anchor) ? FF : LF;
        return BF.range(this.anchor, EF, void 0, void 0, yF)
      }
      eq(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == FF.anchor && this.head == FF.head && this.goalColumn == FF.goalColumn && (!LF || !this.empty || this.assoc == FF.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(FF) {
        if (!FF || "number" != typeof FF.anchor || "number" != typeof FF.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return BF.range(FF.anchor, FF.head)
      }
      static create(FF, LF, yF) {
        return new zF(FF, LF, yF)
      }
    }
    class BF {
      constructor(FF, LF) {
        this.AA = FF, this.mainIndex = LF
      }
      map(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return FF.empty ? this : BF.create(this.AA.map((yF => yF.map(FF, LF))), this.mainIndex)
      }
      eq(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.AA.length != FF.AA.length || this.mainIndex != FF.mainIndex) return !1;
        for (let yF = 0; yF < this.AA.length; yF++)
          if (!this.AA[yF].eq(FF.AA[yF], LF)) return !1;
        return !0
      }
      get main() {
        return this.AA[this.mainIndex]
      }
      asSingle() {
        return 1 == this.AA.length ? this : new BF([this.main], 0)
      }
      addRange(FF) {
        let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return BF.create([FF].concat(this.AA), LF ? 0 : this.mainIndex + 1)
      }
      replaceRange(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          yF = this.AA.slice();
        return yF[LF] = FF, BF.create(yF, this.mainIndex)
      }
      toJSON() {
        return {
          AA: this.AA.map((FF => FF.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(FF) {
        if (!FF || !Array.isArray(FF.AA) || "number" != typeof FF.main || FF.main >= FF.AA.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new BF(FF.AA.map((FF => zF.fromJSON(FF))), FF.main)
      }
      static single(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        return new BF([BF.range(FF, LF)], 0)
      }
      static create(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == FF.length) throw new RangeError("A selection needs at least one range");
        for (let yF = 0, EF = 0; EF < FF.length; EF++) {
          let VF = FF[EF];
          if (VF.empty ? VF.from <= yF : VF.from < yF) return BF.normalized(FF.slice(), LF);
          yF = VF.to
        }
        return new BF(FF, LF)
      }
      static cursor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          yF = arguments.length > 2 ? arguments[2] : void 0,
          EF = arguments.length > 3 ? arguments[3] : void 0;
        return zF.create(FF, FF, (0 == LF ? 0 : LF < 0 ? 8 : 16) | (null == yF ? 7 : Math.min(6, yF)) | (null !== EF && void 0 !== EF ? EF : 16777215) << 6)
      }
      static range(FF, LF, yF, EF, VF) {
        let UF = (null !== yF && void 0 !== yF ? yF : 16777215) << 6 | (null == EF ? 7 : Math.min(6, EF));
        return VF || FF == LF || (VF = LF < FF ? 1 : -1), LF < FF ? zF.create(LF, FF, 48 | UF) : zF.create(FF, LF, (VF ? VF < 0 ? 8 : 16 : 0) | UF)
      }
      static normalized(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          yF = FF[LF];
        FF.sort(((FF, LF) => FF.from - LF.from)), LF = FF.indexOf(yF);
        for (let EF = 1; EF < FF.length; EF++) {
          let yF = FF[EF],
            VF = FF[EF - 1];
          if (yF.empty ? yF.from <= VF.to : yF.from < VF.to) {
            let UF = VF.from,
              ZF = Math.max(yF.to, VF.to);
            EF <= LF && LF--, FF.splice(--EF, 2, yF.anchor > yF.head ? BF.range(ZF, UF) : BF.range(UF, ZF))
          }
        }
        return new BF(FF, LF)
      }
    }

    function oF(FF, LF) {
      for (let yF of FF.AA)
        if (yF.to > LF) throw new RangeError("Selection points outside of document")
    }
    let sF = 0;
    class SF {
      constructor(FF, LF, yF, EF, VF) {
        this.combine = FF, this.compareInput = LF, this.compare = yF, this.isStatic = EF, this.id = sF++, this.default = FF([]), this.extensions = "function" == typeof VF ? VF(this) : VF
      }
      get reader() {
        return this
      }
      static define() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new SF(FF.combine || (FF => FF), FF.compareInput || ((FF, LF) => FF === LF), FF.compare || (FF.combine ? (FF, LF) => FF === LF : lF), !!FF.static, FF.enables)
      }
      of(FF) {
        return new OF([], this, 0, FF)
      }
      compute(FF, LF) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new OF(FF, this, 1, LF)
      }
      computeN(FF, LF) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new OF(FF, this, 2, LF)
      }
      from(FF, LF) {
        return LF || (LF = FF => FF), this.compute([FF], (yF => LF(yF.field(FF))))
      }
    }

    function lF(FF, LF) {
      return FF == LF || FF.length == LF.length && FF.every(((FF, yF) => FF === LF[yF]))
    }
    class OF {
      constructor(FF, LF, yF, EF) {
        this.dependencies = FF, this.facet = LF, this.type = yF, this.value = EF, this.id = sF++
      }
      dynamicSlot(FF) {
        var LF;
        let yF = this.value,
          EF = this.facet.compareInput,
          VF = this.id,
          UF = FF[VF] >> 1,
          ZF = 2 == this.type,
          pF = !1,
          uF = !1,
          HF = [];
        for (let NF of this.dependencies) "doc" == NF ? pF = !0 : "selection" == NF ? uF = !0 : 0 == (1 & (null !== (LF = FF[NF.id]) && void 0 !== LF ? LF : 1)) && HF.push(FF[NF.id]);
        return {
          create: FF => (FF.values[UF] = yF(FF), 1),
          update(FF, LF) {
            if (pF && LF.docChanged || uF && (LF.docChanged || LF.selection) || YF(FF, HF)) {
              let LF = yF(FF);
              if (ZF ? !jF(LF, FF.values[UF], EF) : !EF(LF, FF.values[UF])) return FF.values[UF] = LF, 1
            }
            return 0
          },
          reconfigure: (FF, LF) => {
            let pF, uF = LF.config.address[VF];
            if (null != uF) {
              let VF = NL(LF, uF);
              if (this.dependencies.every((yF => yF instanceof SF ? LF.facet(yF) === FF.facet(yF) : !(yF instanceof iF) || LF.field(yF, !1) == FF.field(yF, !1))) || (ZF ? jF(pF = yF(FF), VF, EF) : EF(pF = yF(FF), VF))) return FF.values[UF] = VF, 0
            } else pF = yF(FF);
            return FF.values[UF] = pF, 1
          }
        }
      }
    }

    function jF(FF, LF, yF) {
      if (FF.length != LF.length) return !1;
      for (let EF = 0; EF < FF.length; EF++)
        if (!yF(FF[EF], LF[EF])) return !1;
      return !0
    }

    function YF(FF, LF) {
      let yF = !1;
      for (let EF of LF) 1 & HL(FF, EF) && (yF = !0);
      return yF
    }

    function xF(FF, LF, yF) {
      let EF = yF.map((LF => FF[LF.id])),
        VF = yF.map((FF => FF.type)),
        UF = EF.filter((FF => !(1 & FF))),
        ZF = FF[LF.id] >> 1;

      function pF(FF) {
        let yF = [];
        for (let LF = 0; LF < EF.length; LF++) {
          let UF = NL(FF, EF[LF]);
          if (2 == VF[LF])
            for (let FF of UF) yF.push(FF);
          else yF.push(UF)
        }
        return LF.combine(yF)
      }
      return {
        create(FF) {
          for (let LF of EF) HL(FF, LF);
          return FF.values[ZF] = pF(FF), 1
        },
        update(FF, yF) {
          if (!YF(FF, UF)) return 0;
          let EF = pF(FF);
          return LF.compare(EF, FF.values[ZF]) ? 0 : (FF.values[ZF] = EF, 1)
        },
        reconfigure(FF, VF) {
          let UF = YF(FF, EF),
            uF = VF.config.facets[LF.id],
            HF = VF.facet(LF);
          if (uF && !UF && lF(yF, uF)) return FF.values[ZF] = HF, 0;
          let NF = pF(FF);
          return LF.compare(NF, HF) ? (FF.values[ZF] = HF, 0) : (FF.values[ZF] = NF, 1)
        }
      }
    }
    const TF = SF.define({
      static: !0
    });
    class iF {
      constructor(FF, LF, yF, EF, VF) {
        this.id = FF, this.createF = LF, this.updateF = yF, this.compareF = EF, this.spec = VF, this.provides = void 0
      }
      static define(FF) {
        let LF = new iF(sF++, FF.create, FF.update, FF.compare || ((FF, LF) => FF === LF), FF);
        return FF.provide && (LF.provides = FF.provide(LF)), LF
      }
      create(FF) {
        let LF = FF.facet(TF).find((FF => FF.field == this));
        return ((null === LF || void 0 === LF ? void 0 : LF.create) || this.createF)(FF)
      }
      slot(FF) {
        let LF = FF[this.id] >> 1;
        return {
          create: FF => (FF.values[LF] = this.create(FF), 1),
          update: (FF, yF) => {
            let EF = FF.values[LF],
              VF = this.updateF(EF, yF);
            return this.compareF(EF, VF) ? 0 : (FF.values[LF] = VF, 1)
          },
          reconfigure: (FF, yF) => {
            let EF, VF = FF.facet(TF),
              UF = yF.facet(TF);
            return (EF = VF.find((FF => FF.field == this))) && EF != UF.find((FF => FF.field == this)) ? (FF.values[LF] = EF.create(FF), 1) : null != yF.config.address[this.id] ? (FF.values[LF] = yF.field(this), 0) : (FF.values[LF] = this.create(FF), 1)
          }
        }
      }
      init(FF) {
        return [this, TF.of({
          field: this,
          create: FF
        })]
      }
      get extension() {
        return this
      }
    }
    const dF = 4,
      FL = 3,
      LL = 2,
      yL = 1;

    function EL(FF) {
      return LF => new UL(LF, FF)
    }
    const VL = {
      highest: EL(0),
      high: EL(yL),
      default: EL(LL),
      low: EL(FL),
      lowest: EL(dF)
    };
    class UL {
      constructor(FF, LF) {
        this.inner = FF, this.prec = LF
      }
    }
    class ZL {
      of(FF) {
        return new pL(this, FF)
      }
      reconfigure(FF) {
        return ZL.reconfigure.of({
          compartment: this,
          extension: FF
        })
      }
      get(FF) {
        return FF.config.compartments.get(this)
      }
    }
    class pL {
      constructor(FF, LF) {
        this.compartment = FF, this.inner = LF
      }
    }
    class uL {
      constructor(FF, LF, yF, EF, VF, UF) {
        for (this.base = FF, this.compartments = LF, this.dynamicSlots = yF, this.address = EF, this.staticValues = VF, this.facets = UF, this.statusTemplate = []; this.statusTemplate.length < yF.length;) this.statusTemplate.push(0)
      }
      staticFacet(FF) {
        let LF = this.address[FF.id];
        return null == LF ? FF.default : this.staticValues[LF >> 1]
      }
      static resolve(FF, LF, yF) {
        let EF = [],
          VF = Object.create(null),
          UF = new Map;
        for (let rF of function(FF, LF, yF) {
            let EF = [
                [],
                [],
                [],
                [],
                []
              ],
              VF = new Map;

            function UF(FF, ZF) {
              let pF = VF.get(FF);
              if (null != pF) {
                if (pF <= ZF) return;
                let LF = EF[pF].indexOf(FF);
                LF > -1 && EF[pF].splice(LF, 1), FF instanceof pL && yF.delete(FF.compartment)
              }
              if (VF.set(FF, ZF), Array.isArray(FF))
                for (let LF of FF) UF(LF, ZF);
              else if (FF instanceof pL) {
                if (yF.has(FF.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let EF = LF.get(FF.compartment) || FF.inner;
                yF.set(FF.compartment, EF), UF(EF, ZF)
              } else if (FF instanceof UL) UF(FF.inner, FF.prec);
              else if (FF instanceof iF) EF[ZF].push(FF), FF.provides && UF(FF.provides, ZF);
              else if (FF instanceof OF) EF[ZF].push(FF), FF.facet.extensions && UF(FF.facet.extensions, LL);
              else {
                let LF = FF.extension;
                if (!LF) throw new Error(`Unrecognized extension value in extension set (${FF}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                UF(LF, ZF)
              }
            }
            return UF(FF, LL), EF.reduce(((FF, LF) => FF.concat(LF)))
          }(FF, LF, UF)) rF instanceof iF ? EF.push(rF) : (VF[rF.facet.id] || (VF[rF.facet.id] = [])).push(rF);
        let ZF = Object.create(null),
          pF = [],
          uF = [];
        for (let rF of EF) ZF[rF.id] = uF.length << 1, uF.push((FF => rF.slot(FF)));
        let HF = null === yF || void 0 === yF ? void 0 : yF.config.facets;
        for (let rF in VF) {
          let FF = VF[rF],
            LF = FF[0].facet,
            EF = HF && HF[rF] || [];
          if (FF.every((FF => 0 == FF.type)))
            if (ZF[LF.id] = pF.length << 1 | 1, lF(EF, FF)) pF.push(yF.facet(LF));
            else {
              let EF = LF.combine(FF.map((FF => FF.value)));
              pF.push(yF && LF.compare(EF, yF.facet(LF)) ? yF.facet(LF) : EF)
            }
          else {
            for (let LF of FF) 0 == LF.type ? (ZF[LF.id] = pF.length << 1 | 1, pF.push(LF.value)) : (ZF[LF.id] = uF.length << 1, uF.push((FF => LF.dynamicSlot(FF))));
            ZF[LF.id] = uF.length << 1, uF.push((yF => xF(yF, LF, FF)))
          }
        }
        let NF = uF.map((FF => FF(ZF)));
        return new uL(FF, UF, NF, ZF, pF, VF)
      }
    }

    function HL(FF, LF) {
      if (1 & LF) return 2;
      let yF = LF >> 1,
        EF = FF.status[yF];
      if (4 == EF) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & EF) return EF;
      FF.status[yF] = 4;
      let VF = FF.computeSlot(FF, FF.config.dynamicSlots[yF]);
      return FF.status[yF] = 2 | VF
    }

    function NL(FF, LF) {
      return 1 & LF ? FF.config.staticValues[LF >> 1] : FF.values[LF >> 1]
    }
    const rL = SF.define(),
      AL = SF.define({
        combine: FF => FF.some((FF => FF)),
        static: !0
      }),
      CL = SF.define({
        combine: FF => FF.length ? FF[0] : void 0,
        static: !0
      }),
      JL = SF.define(),
      GL = SF.define(),
      eL = SF.define(),
      bL = SF.define({
        combine: FF => !!FF.length && FF[0]
      });
    class vL {
      constructor(FF, LF) {
        this.type = FF, this.value = LF
      }
      static define() {
        return new QL
      }
    }
    class QL {
      of(FF) {
        return new vL(this, FF)
      }
    }
    class ML {
      constructor(FF) {
        this.map = FF
      }
      of(FF) {
        return new wL(this, FF)
      }
    }
    class wL {
      constructor(FF, LF) {
        this.type = FF, this.value = LF
      }
      map(FF) {
        let LF = this.type.map(this.value, FF);
        return void 0 === LF ? void 0 : LF == this.value ? this : new wL(this.type, LF)
      }
      is(FF) {
        return this.type == FF
      }
      static define() {
        return new ML((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (FF => FF))
      }
      static mapEffects(FF, LF) {
        if (!FF.length) return FF;
        let yF = [];
        for (let EF of FF) {
          let FF = EF.map(LF);
          FF && yF.push(FF)
        }
        return yF
      }
    }
    wL.reconfigure = wL.define(), wL.appendConfig = wL.define();
    class aL {
      constructor(FF, LF, yF, EF, VF, UF) {
        this.startState = FF, this.changes = LF, this.selection = yF, this.effects = EF, this.annotations = VF, this.scrollIntoView = UF, this._doc = null, this._state = null, yF && oF(yF, LF.newLength), VF.some((FF => FF.type == aL.time)) || (this.annotations = VF.concat(aL.time.of(Date.now())))
      }
      static create(FF, LF, yF, EF, VF, UF) {
        return new aL(FF, LF, yF, EF, VF, UF)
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
      annotation(FF) {
        for (let LF of this.annotations)
          if (LF.type == FF) return LF.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(FF) {
        let LF = this.annotation(aL.userEvent);
        return !(!LF || !(LF == FF || LF.length > FF.length && LF.slice(0, FF.length) == FF && "." == LF[FF.length]))
      }
    }

    function RL(FF, LF) {
      let yF = [];
      for (let EF = 0, VF = 0;;) {
        let UF, ZF;
        if (EF < FF.length && (VF == LF.length || LF[VF] >= FF[EF])) UF = FF[EF++], ZF = FF[EF++];
        else {
          if (!(VF < LF.length)) return yF;
          UF = LF[VF++], ZF = LF[VF++]
        }!yF.length || yF[yF.length - 1] < UF ? yF.push(UF, ZF) : yF[yF.length - 1] < ZF && (yF[yF.length - 1] = ZF)
      }
    }

    function qL(FF, LF, yF) {
      var EF;
      let VF, UF, ZF;
      return yF ? (VF = LF.changes, UF = IF.empty(LF.changes.length), ZF = FF.changes.compose(LF.changes)) : (VF = LF.changes.map(FF.changes), UF = FF.changes.mapDesc(LF.changes, !0), ZF = FF.changes.compose(VF)), {
        changes: ZF,
        selection: LF.selection ? LF.selection.map(UF) : null === (EF = FF.selection) || void 0 === EF ? void 0 : EF.map(VF),
        effects: wL.mapEffects(FF.effects, VF).concat(wL.mapEffects(LF.effects, UF)),
        annotations: FF.annotations.length ? FF.annotations.concat(LF.annotations) : LF.annotations,
        scrollIntoView: FF.scrollIntoView || LF.scrollIntoView
      }
    }

    function gL(FF, LF, yF) {
      let EF = LF.selection,
        VF = XL(LF.annotations);
      return LF.userEvent && (VF = VF.concat(aL.userEvent.of(LF.userEvent))), {
        changes: LF.changes instanceof IF ? LF.changes : IF.of(LF.changes || [], yF, FF.facet(CL)),
        selection: EF && (EF instanceof BF ? EF : BF.single(EF.anchor, EF.head)),
        effects: XL(LF.effects),
        annotations: VF,
        scrollIntoView: !!LF.scrollIntoView
      }
    }

    function fL(FF, LF, yF) {
      let EF = gL(FF, LF.length ? LF[0] : {}, FF.doc.length);
      LF.length && !1 === LF[0].filter && (yF = !1);
      for (let UF = 1; UF < LF.length; UF++) {
        !1 === LF[UF].filter && (yF = !1);
        let VF = !!LF[UF].sequential;
        EF = qL(EF, gL(FF, LF[UF], VF ? EF.changes.newLength : FF.doc.length), VF)
      }
      let VF = aL.create(FF, EF.changes, EF.selection, EF.effects, EF.annotations, EF.scrollIntoView);
      return function(FF) {
        let LF = FF.startState,
          yF = LF.facet(eL),
          EF = FF;
        for (let VF = yF.length - 1; VF >= 0; VF--) {
          let UF = yF[VF](FF);
          UF && Object.keys(UF).length && (EF = qL(EF, gL(LF, UF, FF.changes.newLength), !0))
        }
        return EF == FF ? FF : aL.create(LF, FF.changes, FF.selection, EF.effects, EF.annotations, EF.scrollIntoView)
      }(yF ? function(FF) {
        let LF = FF.startState,
          yF = !0;
        for (let VF of LF.facet(JL)) {
          let LF = VF(FF);
          if (!1 === LF) {
            yF = !1;
            break
          }
          Array.isArray(LF) && (yF = !0 === yF ? LF : RL(yF, LF))
        }
        if (!0 !== yF) {
          let EF, VF;
          if (!1 === yF) VF = FF.changes.invertedDesc, EF = IF.empty(LF.doc.length);
          else {
            let LF = FF.changes.filter(yF);
            EF = LF.changes, VF = LF.filtered.mapDesc(LF.changes).invertedDesc
          }
          FF = aL.create(LF, EF, FF.selection && FF.selection.map(VF), wL.mapEffects(FF.effects, VF), FF.annotations, FF.scrollIntoView)
        }
        let EF = LF.facet(GL);
        for (let VF = EF.length - 1; VF >= 0; VF--) {
          let yF = EF[VF](FF);
          FF = yF instanceof aL ? yF : Array.isArray(yF) && 1 == yF.length && yF[0] instanceof aL ? yF[0] : fL(LF, XL(yF), !1)
        }
        return FF
      }(VF) : VF)
    }
    aL.time = vL.define(), aL.userEvent = vL.define(), aL.addToHistory = vL.define(), aL.remote = vL.define();
    const tL = [];

    function XL(FF) {
      return null == FF ? tL : Array.isArray(FF) ? FF : [FF]
    }
    var kL = function(FF) {
      return FF[FF.Word = 0] = "Word", FF[FF.Space = 1] = "Space", FF[FF.Other = 2] = "Other", FF
    }(kL || (kL = {}));
    const PL = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let nL;
    try {
      nL = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (yy) {}

    function IL(FF) {
      return LF => {
        if (!/\S/.test(LF)) return kL.Space;
        if (function(FF) {
            if (nL) return nL.test(FF);
            for (let LF = 0; LF < FF.length; LF++) {
              let yF = FF[LF];
              if (/\w/.test(yF) || yF > "\x80" && (yF.toUpperCase() != yF.toLowerCase() || PL.test(yF))) return !0
            }
            return !1
          }(LF)) return kL.Word;
        for (let yF = 0; yF < FF.length; yF++)
          if (LF.indexOf(FF[yF]) > -1) return kL.Word;
        return kL.Other
      }
    }
    class DL {
      constructor(FF, LF, yF, EF, VF, UF) {
        this.config = FF, this.doc = LF, this.selection = yF, this.values = EF, this.status = FF.statusTemplate.slice(), this.computeSlot = VF, UF && (UF._state = this);
        for (let ZF = 0; ZF < this.config.dynamicSlots.length; ZF++) HL(this, ZF << 1);
        this.computeSlot = null
      }
      field(FF) {
        let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          yF = this.config.address[FF.id];
        if (null != yF) return HL(this, yF), NL(this, yF);
        if (LF) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
        return fL(this, LF, !0)
      }
      applyTransaction(FF) {
        let LF, yF = this.config,
          {
            base: EF,
            compartments: VF
          } = yF;
        for (let ZF of FF.effects) ZF.is(ZL.reconfigure) ? (yF && (VF = new Map, yF.compartments.forEach(((FF, LF) => VF.set(LF, FF))), yF = null), VF.set(ZF.value.compartment, ZF.value.extension)) : ZF.is(wL.reconfigure) ? (yF = null, EF = ZF.value) : ZF.is(wL.appendConfig) && (yF = null, EF = XL(EF).concat(ZF.value));
        if (yF) LF = FF.startState.values.slice();
        else {
          yF = uL.resolve(EF, VF, this), LF = new DL(yF, this.doc, this.selection, yF.dynamicSlots.map((() => null)), ((FF, LF) => LF.reconfigure(FF, this)), null).values
        }
        let UF = FF.startState.facet(AL) ? FF.newSelection : FF.newSelection.asSingle();
        new DL(yF, FF.newDoc, UF, LF, ((LF, yF) => yF.update(LF, FF)), FF)
      }
      replaceSelection(FF) {
        return "string" == typeof FF && (FF = this.toText(FF)), this.changeByRange((LF => ({
          changes: {
            from: LF.from,
            to: LF.to,
            insert: FF
          },
          range: BF.cursor(LF.from + FF.length)
        })))
      }
      changeByRange(FF) {
        let LF = this.selection,
          yF = FF(LF.AA[0]),
          EF = this.changes(yF.changes),
          VF = [yF.range],
          UF = XL(yF.effects);
        for (let ZF = 1; ZF < LF.AA.length; ZF++) {
          let yF = FF(LF.AA[ZF]),
            pF = this.changes(yF.changes),
            uF = pF.map(EF);
          for (let FF = 0; FF < ZF; FF++) VF[FF] = VF[FF].map(uF);
          let HF = EF.mapDesc(pF, !0);
          VF.push(yF.range.map(HF)), EF = EF.compose(uF), UF = wL.mapEffects(UF, uF).concat(wL.mapEffects(XL(yF.effects), HF))
        }
        return {
          changes: EF,
          selection: BF.create(VF, LF.mainIndex),
          effects: UF
        }
      }
      changes() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return FF instanceof IF ? FF : IF.of(FF, this.doc.length, this.facet(DL.lineSeparator))
      }
      toText(FF) {
        return GF.of(FF.split(this.facet(DL.lineSeparator) || kF))
      }
      sliceDoc() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(FF, LF, this.lineBreak)
      }
      facet(FF) {
        let LF = this.config.address[FF.id];
        return null == LF ? FF.default : (HL(this, LF), NL(this, LF))
      }
      toJSON(FF) {
        let LF = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (FF)
          for (let yF in FF) {
            let EF = FF[yF];
            EF instanceof iF && null != this.config.address[EF.id] && (LF[yF] = EF.spec.toJSON(this.field(FF[yF]), this))
          }
        return LF
      }
      static fromJSON(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          yF = arguments.length > 2 ? arguments[2] : void 0;
        if (!FF || "string" != typeof FF.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let EF = [];
        if (yF)
          for (let VF in yF)
            if (Object.prototype.hasOwnProperty.call(FF, VF)) {
              let LF = yF[VF],
                UF = FF[VF];
              EF.push(LF.init((FF => LF.spec.fromJSON(UF, FF))))
            } return DL.create({
          doc: FF.doc,
          selection: BF.fromJSON(FF.selection),
          extensions: LF.extensions ? EF.concat([LF.extensions]) : EF
        })
      }
      static create() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          LF = uL.resolve(FF.extensions || [], new Map),
          yF = FF.doc instanceof GF ? FF.doc : GF.of((FF.doc || "").split(LF.staticFacet(DL.lineSeparator) || kF)),
          EF = FF.selection ? FF.selection instanceof BF ? FF.selection : BF.single(FF.selection.anchor, FF.selection.head) : BF.single(0);
        return oF(EF, yF.length), LF.staticFacet(AL) || (EF = EF.asSingle()), new DL(LF, yF, EF, LF.dynamicSlots.map((() => null)), ((FF, LF) => LF.create(FF)), null)
      }
      get tabSize() {
        return this.facet(DL.tabSize)
      }
      get lineBreak() {
        return this.facet(DL.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(bL)
      }
      phrase(FF) {
        for (var LF = arguments.length, yF = new Array(LF > 1 ? LF - 1 : 0), EF = 1; EF < LF; EF++) yF[EF - 1] = arguments[EF];
        for (let VF of this.facet(DL.phrases))
          if (Object.prototype.hasOwnProperty.call(VF, FF)) {
            FF = VF[FF];
            break
          } return yF.length && (FF = FF.replace(/\$(\$|\d*)/g, ((FF, LF) => {
          if ("$" == LF) return "$";
          let EF = +(LF || 1);
          return !EF || EF > yF.length ? FF : yF[EF - 1]
        }))), FF
      }
      languageDataAt(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          EF = [];
        for (let VF of this.facet(rL))
          for (let UF of VF(this, LF, yF)) Object.prototype.hasOwnProperty.call(UF, FF) && EF.push(UF[FF]);
        return EF
      }
      charCategorizer(FF) {
        let LF = this.languageDataAt("wordChars", FF);
        return IL(LF.length ? LF[0] : "")
      }
      wordAt(FF) {
        let {
          text: LF,
          from: yF,
          length: EF
        } = this.doc.lineAt(FF), VF = this.charCategorizer(FF), UF = FF - yF, ZF = FF - yF;
        for (; UF > 0;) {
          let FF = gF(LF, UF, !1);
          if (VF(LF.slice(FF, UF)) != kL.Word) break;
          UF = FF
        }
        for (; ZF < EF;) {
          let FF = gF(LF, ZF);
          if (VF(LF.slice(ZF, FF)) != kL.Word) break;
          ZF = FF
        }
        return UF == ZF ? null : BF.range(UF + yF, ZF + yF)
      }
    }

    function WL(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        EF = {};
      for (let VF of FF)
        for (let FF of Object.keys(VF)) {
          let LF = VF[FF],
            UF = EF[FF];
          if (void 0 === UF) EF[FF] = LF;
          else if (UF === LF || void 0 === LF);
          else {
            if (!Object.hasOwnProperty.call(yF, FF)) throw new Error("Config merge conflict for field " + FF);
            EF[FF] = yF[FF](UF, LF)
          }
        }
      for (let VF in LF) void 0 === EF[VF] && (EF[VF] = LF[VF]);
      return EF
    }
    DL.allowMultipleSelections = AL, DL.tabSize = SF.define({
      combine: FF => FF.length ? FF[0] : 4
    }), DL.lineSeparator = CL, DL.readOnly = bL, DL.phrases = SF.define({
      compare(FF, LF) {
        let yF = Object.keys(FF),
          EF = Object.keys(LF);
        return yF.length == EF.length && yF.every((yF => FF[yF] == LF[yF]))
      }
    }), DL.languageData = rL, DL.changeFilter = JL, DL.transactionFilter = GL, DL.transactionExtender = eL, ZL.reconfigure = wL.define();
    class KL {
      eq(FF) {
        return this == FF
      }
      range(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        return mL.create(FF, LF, this)
      }
    }

    function cL(FF, LF) {
      return FF == LF || FF.constructor == LF.constructor && FF.eq(LF)
    }
    KL.prototype.startSide = KL.prototype.endSide = 0, KL.prototype.point = !1, KL.prototype.mapMode = PF.TrackDel;
    class mL {
      constructor(FF, LF, yF) {
        this.from = FF, this.to = LF, this.value = yF
      }
      static create(FF, LF, yF) {
        return new mL(FF, LF, yF)
      }
    }

    function hL(FF, LF) {
      return FF.from - LF.from || FF.value.startSide - LF.value.startSide
    }
    class zL {
      constructor(FF, LF, yF, EF) {
        this.from = FF, this.to = LF, this.value = yF, this.maxPoint = EF
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          VF = yF ? this.to : this.from;
        for (let UF = EF, ZF = VF.length;;) {
          if (UF == ZF) return UF;
          let EF = UF + ZF >> 1,
            pF = VF[EF] - FF || (yF ? this.value[EF].endSide : this.value[EF].startSide) - LF;
          if (EF == UF) return pF >= 0 ? UF : ZF;
          pF >= 0 ? ZF = EF : UF = EF + 1
        }
      }
      between(FF, LF, yF, EF) {
        for (let VF = this.findIndex(LF, -1e9, !0), UF = this.findIndex(yF, 1e9, !1, VF); VF < UF; VF++)
          if (!1 === EF(this.from[VF] + FF, this.to[VF] + FF, this.value[VF])) return !1
      }
      map(FF, LF) {
        let yF = [],
          EF = [],
          VF = [],
          UF = -1,
          ZF = -1;
        for (let pF = 0; pF < this.value.length; pF++) {
          let uF, HF, NF = this.value[pF],
            rF = this.from[pF] + FF,
            AF = this.to[pF] + FF;
          if (rF == AF) {
            let FF = LF.mapPos(rF, NF.startSide, NF.mapMode);
            if (null == FF) continue;
            if (uF = HF = FF, NF.startSide != NF.endSide && (HF = LF.mapPos(rF, NF.endSide), HF < uF)) continue
          } else if (uF = LF.mapPos(rF, NF.startSide), HF = LF.mapPos(AF, NF.endSide), uF > HF || uF == HF && NF.startSide > 0 && NF.endSide <= 0) continue;
          (HF - uF || NF.endSide - NF.startSide) < 0 || (UF < 0 && (UF = uF), NF.point && (ZF = Math.max(ZF, HF - uF)), yF.push(NF), EF.push(uF - UF), VF.push(HF - UF))
        }
        return {
          mapped: yF.length ? new zL(EF, VF, yF, ZF) : null,
          pos: UF
        }
      }
    }
    class BL {
      constructor(FF, LF, yF, EF) {
        this.chunkPos = FF, this.chunk = LF, this.nextLayer = yF, this.maxPoint = EF
      }
      static create(FF, LF, yF, EF) {
        return new BL(FF, LF, yF, EF)
      }
      get length() {
        let FF = this.chunk.length - 1;
        return FF < 0 ? 0 : Math.max(this.chunkEnd(FF), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let FF = this.nextLayer.size;
        for (let LF of this.chunk) FF += LF.value.length;
        return FF
      }
      chunkEnd(FF) {
        return this.chunkPos[FF] + this.chunk[FF].length
      }
      update(FF) {
        let {
          add: LF = [],
          sort: yF = !1,
          filterFrom: EF = 0,
          filterTo: VF = this.length
        } = FF, UF = FF.filter;
        if (0 == LF.length && !UF) return this;
        if (yF && (LF = LF.slice().sort(hL)), this.isEmpty) return LF.length ? BL.of(LF) : this;
        let ZF = new SL(this, null, -1).goto(0),
          pF = 0,
          uF = [],
          HF = new oL;
        for (; ZF.value || pF < LF.length;)
          if (pF < LF.length && (ZF.from - LF[pF].from || ZF.startSide - LF[pF].value.startSide) >= 0) {
            let FF = LF[pF++];
            HF.addInner(FF.from, FF.to, FF.value) || uF.push(FF)
          } else 1 == ZF.rangeIndex && ZF.chunkIndex < this.chunk.length && (pF == LF.length || this.chunkEnd(ZF.chunkIndex) < LF[pF].from) && (!UF || EF > this.chunkEnd(ZF.chunkIndex) || VF < this.chunkPos[ZF.chunkIndex]) && HF.addChunk(this.chunkPos[ZF.chunkIndex], this.chunk[ZF.chunkIndex]) ? ZF.nextChunk() : ((!UF || EF > ZF.to || VF < ZF.from || UF(ZF.from, ZF.to, ZF.value)) && (HF.addInner(ZF.from, ZF.to, ZF.value) || uF.push(mL.create(ZF.from, ZF.to, ZF.value))), ZF.next());
        return HF.finishInner(this.nextLayer.isEmpty && !uF.length ? BL.empty : this.nextLayer.update({
          add: uF,
          filter: UF,
          filterFrom: EF,
          filterTo: VF
        }))
      }
      map(FF) {
        if (FF.empty || this.isEmpty) return this;
        let LF = [],
          yF = [],
          EF = -1;
        for (let UF = 0; UF < this.chunk.length; UF++) {
          let VF = this.chunkPos[UF],
            ZF = this.chunk[UF],
            pF = FF.touchesRange(VF, VF + ZF.length);
          if (!1 === pF) EF = Math.max(EF, ZF.maxPoint), LF.push(ZF), yF.push(FF.mapPos(VF));
          else if (!0 === pF) {
            let {
              mapped: UF,
              pos: pF
            } = ZF.map(VF, FF);
            UF && (EF = Math.max(EF, UF.maxPoint), LF.push(UF), yF.push(pF))
          }
        }
        let VF = this.nextLayer.map(FF);
        return 0 == LF.length ? VF : new BL(yF, LF, VF || BL.empty, EF)
      }
      between(FF, LF, yF) {
        if (!this.isEmpty) {
          for (let EF = 0; EF < this.chunk.length; EF++) {
            let VF = this.chunkPos[EF],
              UF = this.chunk[EF];
            if (LF >= VF && FF <= VF + UF.length && !1 === UF.between(VF, FF - VF, LF - VF, yF)) return
          }
          this.nextLayer.between(FF, LF, yF)
        }
      }
      iter() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return lL.from([this]).goto(FF)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return lL.from(FF).goto(LF)
      }
      static compare(FF, LF, yF, EF) {
        let VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          UF = FF.filter((FF => FF.maxPoint > 0 || !FF.isEmpty && FF.maxPoint >= VF)),
          ZF = LF.filter((FF => FF.maxPoint > 0 || !FF.isEmpty && FF.maxPoint >= VF)),
          pF = sL(UF, ZF, yF),
          uF = new jL(UF, pF, VF),
          HF = new jL(ZF, pF, VF);
        yF.iterGaps(((FF, LF, yF) => YL(uF, FF, HF, LF, yF, EF))), yF.empty && 0 == yF.length && YL(uF, 0, HF, 0, 0, EF)
      }
      static eq(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          EF = arguments.length > 3 ? arguments[3] : void 0;
        null == EF && (EF = 999999999);
        let VF = FF.filter((FF => !FF.isEmpty && LF.indexOf(FF) < 0)),
          UF = LF.filter((LF => !LF.isEmpty && FF.indexOf(LF) < 0));
        if (VF.length != UF.length) return !1;
        if (!VF.length) return !0;
        let ZF = sL(VF, UF),
          pF = new jL(VF, ZF, 0).goto(yF),
          uF = new jL(UF, ZF, 0).goto(yF);
        for (;;) {
          if (pF.to != uF.to || !xL(pF.active, uF.active) || pF.point && (!uF.point || !cL(pF.point, uF.point))) return !1;
          if (pF.to > EF) return !0;
          pF.next(), uF.next()
        }
      }
      static spans(FF, LF, yF, EF) {
        let VF = new jL(FF, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(LF),
          UF = LF,
          ZF = VF.openStart;
        for (;;) {
          let FF = Math.min(VF.to, yF);
          if (VF.point) {
            let yF = VF.activeForPoint(VF.to),
              pF = VF.pointFrom < LF ? yF.length + 1 : VF.point.startSide < 0 ? yF.length : Math.min(yF.length, ZF);
            EF.point(UF, FF, VF.point, yF, pF, VF.pointRank), ZF = Math.min(VF.openEnd(FF), yF.length)
          } else FF > UF && (EF.span(UF, FF, VF.active, ZF), ZF = VF.openEnd(FF));
          if (VF.to > yF) return ZF + (VF.point && VF.to > yF ? 1 : 0);
          UF = VF.to, VF.next()
        }
      }
      static of (FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          yF = new oL;
        for (let EF of FF instanceof mL ? [FF] : LF ? function(FF) {
            if (FF.length > 1)
              for (let LF = FF[0], yF = 1; yF < FF.length; yF++) {
                let EF = FF[yF];
                if (hL(LF, EF) > 0) return FF.slice().sort(hL);
                LF = EF
              }
            return FF
          }(FF) : FF) yF.add(EF.from, EF.to, EF.value);
        return yF.finish()
      }
      static join(FF) {
        if (!FF.length) return BL.empty;
        let LF = FF[FF.length - 1];
        for (let yF = FF.length - 2; yF >= 0; yF--)
          for (let EF = FF[yF]; EF != BL.empty; EF = EF.nextLayer) LF = new BL(EF.chunkPos, EF.chunk, LF, Math.max(EF.maxPoint, LF.maxPoint));
        return LF
      }
    }
    BL.empty = new BL([], [], null, -1), BL.empty.nextLayer = BL.empty;
    class oL {
      finishChunk(FF) {
        this.chunks.push(new zL(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, FF && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(FF, LF, yF) {
        this.addInner(FF, LF, yF) || (this.nextLayer || (this.nextLayer = new oL)).add(FF, LF, yF)
      }
      addInner(FF, LF, yF) {
        let EF = FF - this.lastTo || yF.startSide - this.last.endSide;
        if (EF <= 0 && (FF - this.lastFrom || yF.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(EF < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = FF), this.from.push(FF - this.chunkStart), this.to.push(LF - this.chunkStart), this.last = yF, this.lastFrom = FF, this.lastTo = LF, this.value.push(yF), yF.point && (this.maxPoint = Math.max(this.maxPoint, LF - FF)), !0)
      }
      addChunk(FF, LF) {
        if ((FF - this.lastTo || LF.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, LF.maxPoint), this.chunks.push(LF), this.chunkPos.push(FF);
        let yF = LF.value.length - 1;
        return this.last = LF.value[yF], this.lastFrom = LF.from[yF] + FF, this.lastTo = LF.to[yF] + FF, !0
      }
      finish() {
        return this.finishInner(BL.empty)
      }
      finishInner(FF) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return FF;
        let LF = BL.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(FF) : FF, this.setMaxPoint);
        return this.from = null, LF
      }
    }

    function sL(FF, LF, yF) {
      let EF = new Map;
      for (let UF of FF)
        for (let FF = 0; FF < UF.chunk.length; FF++) UF.chunk[FF].maxPoint <= 0 && EF.set(UF.chunk[FF], UF.chunkPos[FF]);
      let VF = new Set;
      for (let UF of LF)
        for (let FF = 0; FF < UF.chunk.length; FF++) {
          let LF = EF.get(UF.chunk[FF]);
          null == LF || (yF ? yF.mapPos(LF) : LF) != UF.chunkPos[FF] || (null === yF || void 0 === yF ? void 0 : yF.touchesRange(LF, LF + UF.chunk[FF].length)) || VF.add(UF.chunk[FF])
        }
      return VF
    }
    class SL {
      constructor(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = FF, this.skip = LF, this.minPoint = yF, this.rank = EF
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(FF, LF, !1), this
      }
      gotoInner(FF, LF, yF) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let LF = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(LF) || this.layer.chunkEnd(this.chunkIndex) < FF || LF.maxPoint < this.minPoint)) break;
          this.chunkIndex++, yF = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let EF = this.layer.chunk[this.chunkIndex].findIndex(FF - this.layer.chunkPos[this.chunkIndex], LF, !0);
          (!yF || this.rangeIndex < EF) && this.setRangeIndex(EF)
        }
        this.next()
      }
      forward(FF, LF) {
        (this.to - FF || this.endSide - LF) < 0 && this.gotoInner(FF, LF, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let FF = this.layer.chunkPos[this.chunkIndex],
              LF = this.layer.chunk[this.chunkIndex],
              yF = FF + LF.from[this.rangeIndex];
            if (this.from = yF, this.to = FF + LF.to[this.rangeIndex], this.value = LF.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
          }
        }
      }
      setRangeIndex(FF) {
        if (FF == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = FF
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(FF) {
        return this.from - FF.from || this.startSide - FF.startSide || this.rank - FF.rank || this.to - FF.to || this.endSide - FF.endSide
      }
    }
    class lL {
      constructor(FF) {
        this.heap = FF
      }
      static from(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          EF = [];
        for (let VF = 0; VF < FF.length; VF++)
          for (let UF = FF[VF]; !UF.isEmpty; UF = UF.nextLayer) UF.maxPoint >= yF && EF.push(new SL(UF, LF, yF, VF));
        return 1 == EF.length ? EF[0] : new lL(EF)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let yF of this.heap) yF.goto(FF, LF);
        for (let yF = this.heap.length >> 1; yF >= 0; yF--) OL(this.heap, yF);
        return this.next(), this
      }
      forward(FF, LF) {
        for (let yF of this.heap) yF.forward(FF, LF);
        for (let yF = this.heap.length >> 1; yF >= 0; yF--) OL(this.heap, yF);
        (this.to - FF || this.value.endSide - LF) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let FF = this.heap[0];
          this.from = FF.from, this.to = FF.to, this.value = FF.value, this.rank = FF.rank, FF.value && FF.next(), OL(this.heap, 0)
        }
      }
    }

    function OL(FF, LF) {
      for (let yF = FF[LF];;) {
        let EF = 1 + (LF << 1);
        if (EF >= FF.length) break;
        let VF = FF[EF];
        if (EF + 1 < FF.length && VF.compare(FF[EF + 1]) >= 0 && (VF = FF[EF + 1], EF++), yF.compare(VF) < 0) break;
        FF[EF] = yF, FF[LF] = VF, LF = EF
      }
    }
    class jL {
      constructor(FF, LF, yF) {
        this.minPoint = yF, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = lL.from(FF, LF, yF)
      }
      goto(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(FF, LF), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = FF, this.endSide = LF, this.openStart = -1, this.next(), this
      }
      forward(FF, LF) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - FF || this.active[this.minActive].endSide - LF) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(FF, LF)
      }
      removeActive(FF) {
        TL(this.active, FF), TL(this.activeTo, FF), TL(this.activeRank, FF), this.minActive = dL(this.active, this.activeTo)
      }
      addActive(FF) {
        let LF = 0,
          {
            value: yF,
            to: EF,
            rank: VF
          } = this.cursor;
        for (; LF < this.activeRank.length && (VF - this.activeRank[LF] || EF - this.activeTo[LF]) > 0;) LF++;
        iL(this.active, LF, yF), iL(this.activeTo, LF, EF), iL(this.activeRank, LF, VF), FF && iL(FF, LF, this.cursor.from), this.minActive = dL(this.active, this.activeTo)
      }
      next() {
        let FF = this.to,
          LF = this.point;
        this.point = null;
        let yF = this.openStart < 0 ? [] : null;
        for (;;) {
          let EF = this.minActive;
          if (EF > -1 && (this.activeTo[EF] - this.cursor.from || this.active[EF].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[EF] > FF) {
              this.to = this.activeTo[EF], this.endSide = this.active[EF].endSide;
              break
            }
            this.removeActive(EF), yF && TL(yF, EF)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > FF) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let FF = this.cursor.value;
              if (FF.point) {
                if (!(LF && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = FF, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = FF.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(yF), this.cursor.next()
            }
          }
        }
        if (yF) {
          this.openStart = 0;
          for (let LF = yF.length - 1; LF >= 0 && yF[LF] < FF; LF--) this.openStart++
        }
      }
      activeForPoint(FF) {
        if (!this.active.length) return this.active;
        let LF = [];
        for (let yF = this.active.length - 1; yF >= 0 && !(this.activeRank[yF] < this.pointRank); yF--)(this.activeTo[yF] > FF || this.activeTo[yF] == FF && this.active[yF].endSide >= this.point.endSide) && LF.push(this.active[yF]);
        return LF.reverse()
      }
      openEnd(FF) {
        let LF = 0;
        for (let yF = this.activeTo.length - 1; yF >= 0 && this.activeTo[yF] > FF; yF--) LF++;
        return LF
      }
    }

    function YL(FF, LF, yF, EF, VF, UF) {
      FF.goto(LF), yF.goto(EF);
      let ZF = EF + VF,
        pF = EF,
        uF = EF - LF,
        HF = !!UF.boundChange;
      for (let NF = !1;;) {
        let LF = FF.to + uF - yF.to,
          EF = LF || FF.endSide - yF.endSide,
          VF = EF < 0 ? FF.to + uF : yF.to,
          rF = Math.min(VF, ZF);
        if (FF.point || yF.point ? (FF.point && yF.point && cL(FF.point, yF.point) && xL(FF.activeForPoint(FF.to), yF.activeForPoint(yF.to)) || UF.comparePoint(pF, rF, FF.point, yF.point), NF = !1) : (NF && UF.boundChange(pF), rF > pF && !xL(FF.active, yF.active) && UF.compareRange(pF, rF, FF.active, yF.active), HF && rF < ZF && (LF || FF.openEnd(VF) != yF.openEnd(VF)) && (NF = !0)), VF > ZF) break;
        pF = VF, EF <= 0 && FF.next(), EF >= 0 && yF.next()
      }
    }

    function xL(FF, LF) {
      if (FF.length != LF.length) return !1;
      for (let yF = 0; yF < FF.length; yF++)
        if (FF[yF] != LF[yF] && !cL(FF[yF], LF[yF])) return !1;
      return !0
    }

    function TL(FF, LF) {
      for (let yF = LF, EF = FF.length - 1; yF < EF; yF++) FF[yF] = FF[yF + 1];
      FF.pop()
    }

    function iL(FF, LF, yF) {
      for (let EF = FF.length - 1; EF >= LF; EF--) FF[EF + 1] = FF[EF];
      FF[LF] = yF
    }

    function dL(FF, LF) {
      let yF = -1,
        EF = 1e9;
      for (let VF = 0; VF < LF.length; VF++)(LF[VF] - EF || FF[VF].endSide - FF[yF].endSide) < 0 && (yF = VF, EF = LF[VF]);
      return yF
    }

    function Fy(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF.length,
        EF = 0;
      for (let VF = 0; VF < yF && VF < FF.length;) 9 == FF.charCodeAt(VF) ? (EF += LF - EF % LF, VF++) : (EF++, VF = gF(FF, VF));
      return EF
    }

    function Ly(FF, LF, yF, EF) {
      for (let VF = 0, UF = 0;;) {
        if (UF >= LF) return VF;
        if (VF == FF.length) break;
        UF += 9 == FF.charCodeAt(VF) ? yF - UF % yF : 1, VF = gF(FF, VF)
      }
      return !0 === EF ? -1 : FF.length
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);