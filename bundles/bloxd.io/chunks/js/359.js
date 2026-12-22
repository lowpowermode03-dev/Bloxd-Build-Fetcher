export const id = 359;
export const ids = [359];
export const modules = {
  54678: (II, LI, eI) => {
    eI.d(LI, {
      c: () => hL,
      g: () => DI,
      ChangeSet: () => OI,
      i: () => lL,
      m: () => EI,
      p: () => ML,
      t: () => rI,
      v: () => nI,
      w: () => XL,
      B: () => EL,
      y: () => xL,
      D: () => ZL,
      F: () => dL,
      J: () => kI,
      K: () => cI,
      L: () => CL,
      O: () => sI,
      R: () => FI,
      V: () => NL,
      W: () => Ie,
      X: () => UI,
      $: () => Le,
      ab: () => WI
    });
    let AI = [],
      XI = [];

    function aI(II) {
      if (II < 768) return !1;
      for (let LI = 0, eI = AI.length;;) {
        let aI = LI + eI >> 1;
        if (II < AI[aI]) eI = aI;
        else {
          if (!(II >= XI[aI])) return !0;
          LI = aI + 1
        }
        if (LI == eI) return !1
      }
    }

    function KI(II) {
      return II >= 127462 && II <= 127487
    }(() => {
      let II = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((II => II ? parseInt(II, 36) : 1));
      for (let LI = 0, eI = 0; LI < II.length; LI++)(LI % 2 ? XI : AI).push(eI += II[LI])
    })();
    const SI = 8205;

    function fI(II, LI) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? GI : uI)(II, LI, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function GI(II, LI, eI) {
      if (LI == II.length) return LI;
      LI && TI(II.charCodeAt(LI)) && HI(II.charCodeAt(LI - 1)) && LI--;
      let AI = yI(II, LI);
      for (LI += vI(AI); LI < II.length;) {
        let XI = yI(II, LI);
        if (AI == SI || XI == SI || eI && aI(XI)) LI += vI(XI), AI = XI;
        else {
          if (!KI(XI)) break;
          {
            let eI = 0,
              AI = LI - 2;
            for (; AI >= 0 && KI(yI(II, AI));) eI++, AI -= 2;
            if (eI % 2 == 0) break;
            LI += 2
          }
        }
      }
      return LI
    }

    function uI(II, LI, eI) {
      for (; LI > 0;) {
        let AI = GI(II, LI - 2, eI);
        if (AI < LI) return AI;
        LI--
      }
      return 0
    }

    function yI(II, LI) {
      let eI = II.charCodeAt(LI);
      if (!HI(eI) || LI + 1 == II.length) return eI;
      let AI = II.charCodeAt(LI + 1);
      return TI(AI) ? AI - 56320 + (eI - 55296 << 10) + 65536 : eI
    }

    function TI(II) {
      return II >= 56320 && II < 57344
    }

    function HI(II) {
      return II >= 55296 && II < 56320
    }

    function vI(II) {
      return II < 65536 ? 1 : 2
    }
    class cI {
      lineAt(II) {
        if (II < 0 || II > this.length) throw new RangeError(`Invalid position ${II} in document of length ${this.length}`);
        return this.lineInner(II, !1, 1, 0)
      }
      line(II) {
        if (II < 1 || II > this.lines) throw new RangeError(`Invalid line number ${II} in ${this.lines}-line document`);
        return this.lineInner(II, !0, 1, 0)
      }
      replace(II, LI, eI) {
        [II, LI] = mI(this, II, LI);
        let AI = [];
        return this.decompose(0, II, AI, 2), eI.length && eI.decompose(0, eI.length, AI, 3), this.decompose(LI, this.length, AI, 1), BI.from(AI, this.length - (LI - II) + eI.length)
      }
      append(II) {
        return this.replace(this.length, this.length, II)
      }
      slice(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [II, LI] = mI(this, II, LI);
        let eI = [];
        return this.decompose(II, LI, eI, 0), BI.from(eI, LI - II)
      }
      eq(II) {
        if (II == this) return !0;
        if (II.length != this.length || II.lines != this.lines) return !1;
        let LI = this.scanIdentical(II, 1),
          eI = this.length - this.scanIdentical(II, -1),
          AI = new zI(this),
          XI = new zI(II);
        for (let aI = LI, KI = LI;;) {
          if (AI.next(aI), XI.next(aI), aI = 0, AI.lineBreak != XI.lineBreak || AI.done != XI.done || AI.value != XI.value) return !1;
          if (KI += AI.value.length, AI.done || KI >= eI) return !0
        }
      }
      iter() {
        return new zI(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new dI(this, II, LI)
      }
      iterLines(II, LI) {
        let eI;
        if (null == II) eI = this.iter();
        else {
          null == LI && (LI = this.lines + 1);
          let AI = this.line(II).from;
          eI = this.iterRange(AI, Math.max(AI, LI == this.lines + 1 ? this.length : LI <= 1 ? 0 : this.line(LI - 1).to))
        }
        return new CI(eI)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let II = [];
        return this.flatten(II), II
      }
      constructor() {}
      static of (II) {
        if (0 == II.length) throw new RangeError("A document must have at least one line");
        return 1 != II.length || II[0] ? II.length <= 32 ? new JI(II) : BI.from(JI.split(II, [])) : cI.empty
      }
    }
    class JI extends cI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(II) {
          let LI = -1;
          for (let eI of II) LI += eI.length + 1;
          return LI
        }(II);
        super(), this.text = II, this.length = LI
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(II, LI, eI, AI) {
        for (let XI = 0;; XI++) {
          let aI = this.text[XI],
            KI = AI + aI.length;
          if ((LI ? eI : KI) >= II) return new wI(AI, KI, eI, aI);
          AI = KI + 1, eI++
        }
      }
      decompose(II, LI, eI, AI) {
        let XI = II <= 0 && LI >= this.length ? this : new JI(pI(this.text, II, LI), Math.min(LI, this.length) - Math.max(0, II));
        if (1 & AI) {
          let II = eI.pop(),
            LI = hI(XI.text, II.text.slice(), 0, XI.length);
          if (LI.length <= 32) eI.push(new JI(LI, II.length + XI.length));
          else {
            let II = LI.length >> 1;
            eI.push(new JI(LI.slice(0, II)), new JI(LI.slice(II)))
          }
        } else eI.push(XI)
      }
      replace(II, LI, eI) {
        if (!(eI instanceof JI)) return super.replace(II, LI, eI);
        [II, LI] = mI(this, II, LI);
        let AI = hI(this.text, hI(eI.text, pI(this.text, 0, II)), LI),
          XI = this.length + eI.length - (LI - II);
        return AI.length <= 32 ? new JI(AI, XI) : BI.from(JI.split(AI, []), XI)
      }
      sliceString(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [II, LI] = mI(this, II, LI);
        let AI = "";
        for (let XI = 0, aI = 0; XI <= LI && aI < this.text.length; aI++) {
          let KI = this.text[aI],
            SI = XI + KI.length;
          XI > II && aI && (AI += eI), II < SI && LI > XI && (AI += KI.slice(Math.max(0, II - XI), LI - XI)), XI = SI + 1
        }
        return AI
      }
      flatten(II) {
        for (let LI of this.text) II.push(LI)
      }
      scanIdentical() {
        return 0
      }
      static split(II, LI) {
        let eI = [],
          AI = -1;
        for (let XI of II) eI.push(XI), AI += XI.length + 1, 32 == eI.length && (LI.push(new JI(eI, AI)), eI = [], AI = -1);
        return AI > -1 && LI.push(new JI(eI, AI)), LI
      }
    }
    class BI extends cI {
      constructor(II, LI) {
        super(), this.children = II, this.length = LI, this.lines = 0;
        for (let eI of II) this.lines += eI.lines
      }
      lineInner(II, LI, eI, AI) {
        for (let XI = 0;; XI++) {
          let aI = this.children[XI],
            KI = AI + aI.length,
            SI = eI + aI.lines - 1;
          if ((LI ? SI : KI) >= II) return aI.lineInner(II, LI, eI, AI);
          AI = KI + 1, eI = SI + 1
        }
      }
      decompose(II, LI, eI, AI) {
        for (let XI = 0, aI = 0; aI <= LI && XI < this.children.length; XI++) {
          let KI = this.children[XI],
            SI = aI + KI.length;
          if (II <= SI && LI >= aI) {
            let XI = AI & ((aI <= II ? 1 : 0) | (SI >= LI ? 2 : 0));
            aI >= II && SI <= LI && !XI ? eI.push(KI) : KI.decompose(II - aI, LI - aI, eI, XI)
          }
          aI = SI + 1
        }
      }
      replace(II, LI, eI) {
        if ([II, LI] = mI(this, II, LI), eI.lines < this.lines)
          for (let AI = 0, XI = 0; AI < this.children.length; AI++) {
            let aI = this.children[AI],
              KI = XI + aI.length;
            if (II >= XI && LI <= KI) {
              let SI = aI.replace(II - XI, LI - XI, eI),
                fI = this.lines - aI.lines + SI.lines;
              if (SI.lines < fI >> 4 && SI.lines > fI >> 6) {
                let XI = this.children.slice();
                return XI[AI] = SI, new BI(XI, this.length - (LI - II) + eI.length)
              }
              return super.replace(XI, KI, SI)
            }
            XI = KI + 1
          }
        return super.replace(II, LI, eI)
      }
      sliceString(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [II, LI] = mI(this, II, LI);
        let AI = "";
        for (let XI = 0, aI = 0; XI < this.children.length && aI <= LI; XI++) {
          let KI = this.children[XI],
            SI = aI + KI.length;
          aI > II && XI && (AI += eI), II < SI && LI > aI && (AI += KI.sliceString(II - aI, LI - aI, eI)), aI = SI + 1
        }
        return AI
      }
      flatten(II) {
        for (let LI of this.children) LI.flatten(II)
      }
      scanIdentical(II, LI) {
        if (!(II instanceof BI)) return 0;
        let eI = 0,
          [AI, XI, aI, KI] = LI > 0 ? [0, 0, this.children.length, II.children.length] : [this.children.length - 1, II.children.length - 1, -1, -1];
        for (;; AI += LI, XI += LI) {
          if (AI == aI || XI == KI) return eI;
          let SI = this.children[AI],
            fI = II.children[XI];
          if (SI != fI) return eI + SI.scanIdentical(fI, LI);
          eI += SI.length + 1
        }
      }
      static from(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.reduce(((II, LI) => II + LI.length + 1), -1),
          eI = 0;
        for (let TI of II) eI += TI.lines;
        if (eI < 32) {
          let eI = [];
          for (let LI of II) LI.flatten(eI);
          return new JI(eI, LI)
        }
        let AI = Math.max(32, eI >> 5),
          XI = AI << 1,
          aI = AI >> 1,
          KI = [],
          SI = 0,
          fI = -1,
          GI = [];

        function uI(II) {
          let LI;
          if (II.lines > XI && II instanceof BI)
            for (let eI of II.children) uI(eI);
          else II.lines > aI && (SI > aI || !SI) ? (yI(), KI.push(II)) : II instanceof JI && SI && (LI = GI[GI.length - 1]) instanceof JI && II.lines + LI.lines <= 32 ? (SI += II.lines, fI += II.length + 1, GI[GI.length - 1] = new JI(LI.text.concat(II.text), LI.length + 1 + II.length)) : (SI + II.lines > AI && yI(), SI += II.lines, fI += II.length + 1, GI.push(II))
        }

        function yI() {
          0 != SI && (KI.push(1 == GI.length ? GI[0] : BI.from(GI, fI)), fI = -1, SI = GI.length = 0)
        }
        for (let TI of II) uI(TI);
        return yI(), 1 == KI.length ? KI[0] : new BI(KI, LI)
      }
    }

    function hI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let XI = 0, aI = 0, KI = !0; aI < II.length && XI <= AI; aI++) {
        let SI = II[aI],
          fI = XI + SI.length;
        fI >= eI && (fI > AI && (SI = SI.slice(0, AI - XI)), XI < eI && (SI = SI.slice(eI - XI)), KI ? (LI[LI.length - 1] += SI, KI = !1) : LI.push(SI)), XI = fI + 1
      }
      return LI
    }

    function pI(II, LI, eI) {
      return hI(II, [""], LI, eI)
    }
    cI.empty = new JI([""], 0);
    class zI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = LI, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [II], this.offsets = [LI > 0 ? 1 : (II instanceof JI ? II.text.length : II.children.length) << 1]
      }
      nextInner(II, LI) {
        for (this.done = this.lineBreak = !1;;) {
          let eI = this.nodes.length - 1,
            AI = this.nodes[eI],
            XI = this.offsets[eI],
            aI = XI >> 1,
            KI = AI instanceof JI ? AI.text.length : AI.children.length;
          if (aI == (LI > 0 ? KI : 0)) {
            if (0 == eI) return this.done = !0, this.value = "", this;
            LI > 0 && this.offsets[eI - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & XI) == (LI > 0 ? 0 : 1)) {
            if (this.offsets[eI] += LI, 0 == II) return this.lineBreak = !0, this.value = "\n", this;
            II--
          } else if (AI instanceof JI) {
            let XI = AI.text[aI + (LI < 0 ? -1 : 0)];
            if (this.offsets[eI] += LI, XI.length > Math.max(0, II)) return this.value = 0 == II ? XI : LI > 0 ? XI.slice(II) : XI.slice(0, XI.length - II), this;
            II -= XI.length
          } else {
            let XI = AI.children[aI + (LI < 0 ? -1 : 0)];
            II > XI.length ? (II -= XI.length, this.offsets[eI] += LI) : (LI < 0 && this.offsets[eI]--, this.nodes.push(XI), this.offsets.push(LI > 0 ? 1 : (XI instanceof JI ? XI.text.length : XI.children.length) << 1))
          }
        }
      }
      next() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return II < 0 && (this.nextInner(-II, -this.dir), II = this.value.length), this.nextInner(II, this.dir)
      }
    }
    class dI {
      constructor(II, LI, eI) {
        this.value = "", this.done = !1, this.cursor = new zI(II, LI > eI ? -1 : 1), this.pos = LI > eI ? II.length : 0, this.from = Math.min(LI, eI), this.to = Math.max(LI, eI)
      }
      nextInner(II, LI) {
        if (LI < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        II += Math.max(0, LI < 0 ? this.pos - this.to : this.from - this.pos);
        let eI = LI < 0 ? this.pos - this.from : this.to - this.pos;
        II > eI && (II = eI), eI -= II;
        let {
          value: AI
        } = this.cursor.next(II);
        return this.pos += (AI.length + II) * LI, this.value = AI.length <= eI ? AI : LI < 0 ? AI.slice(AI.length - eI) : AI.slice(0, eI), this.done = !this.value, this
      }
      next() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return II < 0 ? II = Math.max(II, this.from - this.pos) : II > 0 && (II = Math.min(II, this.to - this.pos)), this.nextInner(II, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class CI {
      constructor(II) {
        this.inner = II, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: LI,
            lineBreak: eI,
            value: AI
          } = this.inner.next(II);
        return LI && this.afterBreak ? (this.value = "", this.afterBreak = !1) : LI ? (this.done = !0, this.value = "") : eI ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = AI, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (cI.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, zI.prototype[Symbol.iterator] = dI.prototype[Symbol.iterator] = CI.prototype[Symbol.iterator] = function() {
      return this
    });
    class wI {
      constructor(II, LI, eI, AI) {
        this.from = II, this.to = LI, this.number = eI, this.text = AI
      }
      get length() {
        return this.to - this.from
      }
    }

    function mI(II, LI, eI) {
      return [LI = Math.max(0, Math.min(II.length, LI)), Math.max(LI, Math.min(II.length, eI))]
    }

    function UI(II, LI) {
      return fI(II, LI, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function sI(II, LI) {
      let eI = II.charCodeAt(LI);
      if (!((AI = eI) >= 55296 && AI < 56320) || LI + 1 == II.length) return eI;
      var AI;
      let XI = II.charCodeAt(LI + 1);
      return function(II) {
        return II >= 56320 && II < 57344
      }(XI) ? XI - 56320 + (eI - 55296 << 10) + 65536 : eI
    }

    function WI(II) {
      return II <= 65535 ? String.fromCharCode(II) : (II -= 65536, String.fromCharCode(55296 + (II >> 10), 56320 + (1023 & II)))
    }

    function FI(II) {
      return II < 65536 ? 1 : 2
    }
    const lI = /\r\n?|\n/;
    var nI = function(II) {
      return II[II.Simple = 0] = "Simple", II[II.TrackDel = 1] = "TrackDel", II[II.TrackBefore = 2] = "TrackBefore", II[II.TrackAfter = 3] = "TrackAfter", II
    }(nI || (nI = {}));
    class DI {
      constructor(II) {
        this.sections = II
      }
      get length() {
        let II = 0;
        for (let LI = 0; LI < this.sections.length; LI += 2) II += this.sections[LI];
        return II
      }
      get newLength() {
        let II = 0;
        for (let LI = 0; LI < this.sections.length; LI += 2) {
          let eI = this.sections[LI + 1];
          II += eI < 0 ? this.sections[LI] : eI
        }
        return II
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(II) {
        for (let LI = 0, eI = 0, AI = 0; LI < this.sections.length;) {
          let XI = this.sections[LI++],
            aI = this.sections[LI++];
          aI < 0 ? (II(eI, AI, XI), AI += XI) : AI += aI, eI += XI
        }
      }
      iterChangedRanges(II) {
        ZI(this, II, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let II = [];
        for (let LI = 0; LI < this.sections.length;) {
          let eI = this.sections[LI++],
            AI = this.sections[LI++];
          AI < 0 ? II.push(eI, AI) : II.push(AI, eI)
        }
        return new DI(II)
      }
      composeDesc(II) {
        return this.empty ? II : II.empty ? this : QI(this, II)
      }
      mapDesc(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return II.empty ? this : jI(this, II, LI)
      }
      mapPos(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nI.Simple,
          AI = 0,
          XI = 0;
        for (let aI = 0; aI < this.sections.length;) {
          let KI = this.sections[aI++],
            SI = this.sections[aI++],
            fI = AI + KI;
          if (SI < 0) {
            if (fI > II) return XI + (II - AI);
            XI += KI
          } else {
            if (eI != nI.Simple && fI >= II && (eI == nI.TrackDel && AI < II && fI > II || eI == nI.TrackBefore && AI < II || eI == nI.TrackAfter && fI > II)) return null;
            if (fI > II || fI == II && LI < 0 && !KI) return II == AI || LI < 0 ? XI : XI + SI;
            XI += SI
          }
          AI = fI
        }
        if (II > AI) throw new RangeError(`Position ${II} is out of range for changeset of length ${AI}`);
        return XI
      }
      touchesRange(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        for (let eI = 0, AI = 0; eI < this.sections.length && AI <= LI;) {
          let XI = AI + this.sections[eI++];
          if (this.sections[eI++] >= 0 && AI <= LI && XI >= II) return !(AI < II && XI > LI) || "cover";
          AI = XI
        }
        return !1
      }
      toString() {
        let II = "";
        for (let LI = 0; LI < this.sections.length;) {
          let eI = this.sections[LI++],
            AI = this.sections[LI++];
          II += (II ? " " : "") + eI + (AI >= 0 ? ":" + AI : "")
        }
        return II
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(II) {
        if (!Array.isArray(II) || II.length % 2 || II.some((II => "number" != typeof II))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new DI(II)
      }
      static create(II) {
        return new DI(II)
      }
    }
    class OI extends DI {
      constructor(II, LI) {
        super(II), this.inserted = LI
      }
      apply(II) {
        if (this.length != II.length) throw new RangeError("Applying change set to a document with the wrong length");
        return ZI(this, ((LI, eI, AI, XI, aI) => II = II.replace(AI, AI + (eI - LI), aI)), !1), II
      }
      mapDesc(II) {
        return jI(this, II, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(II) {
        let LI = this.sections.slice(),
          eI = [];
        for (let AI = 0, XI = 0; AI < LI.length; AI += 2) {
          let aI = LI[AI],
            KI = LI[AI + 1];
          if (KI >= 0) {
            LI[AI] = KI, LI[AI + 1] = aI;
            let SI = AI >> 1;
            for (; eI.length < SI;) eI.push(cI.empty);
            eI.push(aI ? II.slice(XI, XI + aI) : cI.empty)
          }
          XI += aI
        }
        return new OI(LI, eI)
      }
      compose(II) {
        return this.empty ? II : II.empty ? this : QI(this, II, !0)
      }
      map(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return II.empty ? this : jI(this, II, LI, !0)
      }
      iterChanges(II) {
        ZI(this, II, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return DI.create(this.sections)
      }
      filter(II) {
        let LI = [],
          eI = [],
          AI = [],
          XI = new iI(this);
        II: for (let aI = 0, KI = 0;;) {
          let SI = aI == II.length ? 1e9 : II[aI++];
          for (; KI < SI || KI == SI && 0 == XI.len;) {
            if (XI.done) break II;
            let II = Math.min(XI.len, SI - KI);
            MI(AI, II, -1);
            let aI = -1 == XI.ins ? -1 : 0 == XI.off ? XI.ins : 0;
            MI(LI, II, aI), aI > 0 && NI(eI, LI, XI.text), XI.forward(II), KI += II
          }
          let fI = II[aI++];
          for (; KI < fI;) {
            if (XI.done) break II;
            let II = Math.min(XI.len, fI - KI);
            MI(LI, II, -1), MI(AI, II, -1 == XI.ins ? -1 : 0 == XI.off ? XI.ins : 0), XI.forward(II), KI += II
          }
        }
        return {
          changes: new OI(LI, eI),
          filtered: DI.create(AI)
        }
      }
      toJSON() {
        let II = [];
        for (let LI = 0; LI < this.sections.length; LI += 2) {
          let eI = this.sections[LI],
            AI = this.sections[LI + 1];
          AI < 0 ? II.push(eI) : 0 == AI ? II.push([eI]) : II.push([eI].concat(this.inserted[LI >> 1].toJSON()))
        }
        return II
      }
      static of (II, LI, eI) {
        let AI = [],
          XI = [],
          aI = 0,
          KI = null;

        function SI() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !AI.length) return;
          aI < LI && MI(AI, LI - aI, -1);
          let II = new OI(AI, XI);
          KI = KI ? KI.compose(II.map(KI)) : II, AI = [], XI = [], aI = 0
        }
        return function II(fI) {
          if (Array.isArray(fI))
            for (let LI of fI) II(LI);
          else if (fI instanceof OI) {
            if (fI.length != LI) throw new RangeError(`Mismatched change set length (got ${fI.length}, expected ${LI})`);
            SI(), KI = KI ? KI.compose(fI.map(KI)) : fI
          } else {
            let {
              from: II,
              to: KI = II,
              insert: GI
            } = fI;
            if (II > KI || II < 0 || KI > LI) throw new RangeError(`Invalid change range ${II} to ${KI} (in doc of length ${LI})`);
            let uI = GI ? "string" == typeof GI ? cI.of(GI.split(eI || lI)) : GI : cI.empty,
              yI = uI.length;
            if (II == KI && 0 == yI) return;
            II < aI && SI(), II > aI && MI(AI, II - aI, -1), MI(AI, KI - II, yI), NI(XI, AI, uI), aI = KI
          }
        }(II), SI(!KI), KI
      }
      static empty(II) {
        return new OI(II ? [II, -1] : [], [])
      }
      static fromJSON(II) {
        if (!Array.isArray(II)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let LI = [],
          eI = [];
        for (let AI = 0; AI < II.length; AI++) {
          let XI = II[AI];
          if ("number" == typeof XI) LI.push(XI, -1);
          else {
            if (!Array.isArray(XI) || "number" != typeof XI[0] || XI.some(((II, LI) => LI && "string" != typeof II))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == XI.length) LI.push(XI[0], 0);
            else {
              for (; eI.length < AI;) eI.push(cI.empty);
              eI[AI] = cI.of(XI.slice(1)), LI.push(XI[0], eI[AI].length)
            }
          }
        }
        return new OI(LI, eI)
      }
      static createSet(II, LI) {
        return new OI(II, LI)
      }
    }

    function MI(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == LI && eI <= 0) return;
      let XI = II.length - 2;
      XI >= 0 && eI <= 0 && eI == II[XI + 1] ? II[XI] += LI : XI >= 0 && 0 == LI && 0 == II[XI] ? II[XI + 1] += eI : AI ? (II[XI] += LI, II[XI + 1] += eI) : II.push(LI, eI)
    }

    function NI(II, LI, eI) {
      if (0 == eI.length) return;
      let AI = LI.length - 2 >> 1;
      if (AI < II.length) II[II.length - 1] = II[II.length - 1].append(eI);
      else {
        for (; II.length < AI;) II.push(cI.empty);
        II.push(eI)
      }
    }

    function ZI(II, LI, eI) {
      let AI = II.inserted;
      for (let XI = 0, aI = 0, KI = 0; KI < II.sections.length;) {
        let SI = II.sections[KI++],
          fI = II.sections[KI++];
        if (fI < 0) XI += SI, aI += SI;
        else {
          let GI = XI,
            uI = aI,
            yI = cI.empty;
          for (; GI += SI, uI += fI, fI && AI && (yI = yI.append(AI[KI - 2 >> 1])), !(eI || KI == II.sections.length || II.sections[KI + 1] < 0);) SI = II.sections[KI++], fI = II.sections[KI++];
          LI(XI, GI, aI, uI, yI), XI = GI, aI = uI
        }
      }
    }

    function jI(II, LI, eI) {
      let AI = [],
        XI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        aI = new iI(II),
        KI = new iI(LI),
        SI = 0;
      for (let fI = -1;;) {
        if (++SI > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (aI.done && KI.len || KI.done && aI.len) throw new Error("Mismatched change set lengths");
        if (-1 == aI.ins && -1 == KI.ins) {
          let II = Math.min(aI.len, KI.len);
          MI(AI, II, -1), aI.forward(II), KI.forward(II)
        } else if (KI.ins >= 0 && (aI.ins < 0 || fI == aI.i || 0 == aI.off && (KI.len < aI.len || KI.len == aI.len && !eI))) {
          let II = KI.len;
          for (MI(AI, KI.ins, -1); II;) {
            if (++SI > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let LI = Math.min(aI.len, II);
            aI.ins >= 0 && fI < aI.i && aI.len <= LI && (MI(AI, 0, aI.ins), XI && NI(XI, AI, aI.text), fI = aI.i), aI.forward(LI), II -= LI
          }
          KI.next()
        } else {
          if (!(aI.ins >= 0)) {
            if (aI.done && KI.done) return XI ? OI.createSet(AI, XI) : DI.create(AI);
            throw new Error("Mismatched change set lengths")
          } {
            let II = 0,
              LI = aI.len;
            for (; LI;) {
              if (++SI > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == KI.ins) {
                let eI = Math.min(LI, KI.len);
                II += eI, LI -= eI, KI.forward(eI)
              } else {
                if (!(0 == KI.ins && KI.len < LI)) break;
                LI -= KI.len, KI.next()
              }
            }
            MI(AI, II, fI < aI.i ? aI.ins : 0), XI && fI < aI.i && NI(XI, AI, aI.text), fI = aI.i, aI.forward(aI.len - LI)
          }
        }
      }
    }

    function QI(II, LI) {
      let eI = [],
        AI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        XI = new iI(II),
        aI = new iI(LI),
        KI = 0;
      for (let SI = !1;;) {
        if (++KI > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (XI.done && aI.done) return AI ? OI.createSet(eI, AI) : DI.create(eI);
        if (0 == XI.ins) MI(eI, XI.len, 0, SI), XI.next();
        else if (0 != aI.len || aI.done) {
          if (XI.done || aI.done) throw new Error("Mismatched change set lengths");
          {
            let II = Math.min(XI.len2, aI.len),
              LI = eI.length;
            if (-1 == XI.ins) {
              let LI = -1 == aI.ins ? -1 : aI.off ? 0 : aI.ins;
              MI(eI, II, LI, SI), AI && LI && NI(AI, eI, aI.text)
            } else - 1 == aI.ins ? (MI(eI, XI.off ? 0 : XI.len, II, SI), AI && NI(AI, eI, XI.textBit(II))) : (MI(eI, XI.off ? 0 : XI.len, aI.off ? 0 : aI.ins, SI), AI && !aI.off && NI(AI, eI, aI.text));
            SI = (XI.ins > II || aI.ins >= 0 && aI.len > II) && (SI || eI.length > LI), XI.forward2(II), aI.forward(II)
          }
        } else MI(eI, 0, aI.ins, SI), AI && NI(AI, eI, aI.text), aI.next()
      }
    }
    class iI {
      constructor(II) {
        this.set = II, this.i = 0, this.next()
      }
      next() {
        let {
          sections: II
        } = this.set;
        this.i < II.length ? (this.len = II[this.i++], this.ins = II[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: II
        } = this.set, LI = this.i - 2 >> 1;
        return LI >= II.length ? cI.empty : II[LI]
      }
      textBit(II) {
        let {
          inserted: LI
        } = this.set, eI = this.i - 2 >> 1;
        return eI >= LI.length && !II ? cI.empty : LI[eI].slice(this.off, null == II ? void 0 : this.off + II)
      }
      forward(II) {
        II == this.len ? this.next() : (this.len -= II, this.off += II)
      }
      forward2(II) {
        -1 == this.ins ? this.forward(II) : II == this.ins ? this.next() : (this.ins -= II, this.off += II)
      }
    }
    class VI {
      constructor(II, LI, eI) {
        this.from = II, this.to = LI, this.flags = eI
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
        let II = 7 & this.flags;
        return 7 == II ? null : II
      }
      get goalColumn() {
        let II = this.flags >> 6;
        return 16777215 == II ? void 0 : II
      }
      map(II) {
        let LI, eI, AI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? LI = eI = II.mapPos(this.from, AI) : (LI = II.mapPos(this.from, 1), eI = II.mapPos(this.to, -1)), LI == this.from && eI == this.to ? this : new VI(LI, eI, this.flags)
      }
      extend(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (II <= this.anchor && LI >= this.anchor) return EI.range(II, LI, void 0, void 0, eI);
        let AI = Math.abs(II - this.anchor) > Math.abs(LI - this.anchor) ? II : LI;
        return EI.range(this.anchor, AI, void 0, void 0, eI)
      }
      eq(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == II.anchor && this.head == II.head && this.goalColumn == II.goalColumn && (!LI || !this.empty || this.assoc == II.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(II) {
        if (!II || "number" != typeof II.anchor || "number" != typeof II.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return EI.range(II.anchor, II.head)
      }
      static create(II, LI, eI) {
        return new VI(II, LI, eI)
      }
    }
    class EI {
      constructor(II, LI) {
        this.cT = II, this.mainIndex = LI
      }
      map(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return II.empty ? this : EI.create(this.cT.map((eI => eI.map(II, LI))), this.mainIndex)
      }
      eq(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.cT.length != II.cT.length || this.mainIndex != II.mainIndex) return !1;
        for (let eI = 0; eI < this.cT.length; eI++)
          if (!this.cT[eI].eq(II.cT[eI], LI)) return !1;
        return !0
      }
      get main() {
        return this.cT[this.mainIndex]
      }
      asSingle() {
        return 1 == this.cT.length ? this : new EI([this.main], 0)
      }
      addRange(II) {
        let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return EI.create([II].concat(this.cT), LI ? 0 : this.mainIndex + 1)
      }
      replaceRange(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          eI = this.cT.slice();
        return eI[LI] = II, EI.create(eI, this.mainIndex)
      }
      toJSON() {
        return {
          cT: this.cT.map((II => II.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(II) {
        if (!II || !Array.isArray(II.cT) || "number" != typeof II.main || II.main >= II.cT.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new EI(II.cT.map((II => VI.fromJSON(II))), II.main)
      }
      static single(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        return new EI([EI.range(II, LI)], 0)
      }
      static create(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == II.length) throw new RangeError("A selection needs at least one range");
        for (let eI = 0, AI = 0; AI < II.length; AI++) {
          let XI = II[AI];
          if (XI.empty ? XI.from <= eI : XI.from < eI) return EI.normalized(II.slice(), LI);
          eI = XI.to
        }
        return new EI(II, LI)
      }
      static cursor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eI = arguments.length > 2 ? arguments[2] : void 0,
          AI = arguments.length > 3 ? arguments[3] : void 0;
        return VI.create(II, II, (0 == LI ? 0 : LI < 0 ? 8 : 16) | (null == eI ? 7 : Math.min(6, eI)) | (null !== AI && void 0 !== AI ? AI : 16777215) << 6)
      }
      static range(II, LI, eI, AI, XI) {
        let aI = (null !== eI && void 0 !== eI ? eI : 16777215) << 6 | (null == AI ? 7 : Math.min(6, AI));
        return XI || II == LI || (XI = LI < II ? 1 : -1), LI < II ? VI.create(LI, II, 48 | aI) : VI.create(II, LI, (XI ? XI < 0 ? 8 : 16 : 0) | aI)
      }
      static normalized(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eI = II[LI];
        II.sort(((II, LI) => II.from - LI.from)), LI = II.indexOf(eI);
        for (let AI = 1; AI < II.length; AI++) {
          let eI = II[AI],
            XI = II[AI - 1];
          if (eI.empty ? eI.from <= XI.to : eI.from < XI.to) {
            let aI = XI.from,
              KI = Math.max(eI.to, XI.to);
            AI <= LI && LI--, II.splice(--AI, 2, eI.anchor > eI.head ? EI.range(KI, aI) : EI.range(aI, KI))
          }
        }
        return new EI(II, LI)
      }
    }

    function xI(II, LI) {
      for (let eI of II.cT)
        if (eI.to > LI) throw new RangeError("Selection points outside of document")
    }
    let YI = 0;
    class rI {
      constructor(II, LI, eI, AI, XI) {
        this.combine = II, this.compareInput = LI, this.compare = eI, this.isStatic = AI, this.id = YI++, this.default = II([]), this.extensions = "function" == typeof XI ? XI(this) : XI
      }
      get reader() {
        return this
      }
      static define() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new rI(II.combine || (II => II), II.compareInput || ((II, LI) => II === LI), II.compare || (II.combine ? (II, LI) => II === LI : RI), !!II.static, II.enables)
      }
      of(II) {
        return new qI([], this, 0, II)
      }
      compute(II, LI) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new qI(II, this, 1, LI)
      }
      computeN(II, LI) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new qI(II, this, 2, LI)
      }
      from(II, LI) {
        return LI || (LI = II => II), this.compute([II], (eI => LI(eI.field(II))))
      }
    }

    function RI(II, LI) {
      return II == LI || II.length == LI.length && II.every(((II, eI) => II === LI[eI]))
    }
    class qI {
      constructor(II, LI, eI, AI) {
        this.dependencies = II, this.facet = LI, this.type = eI, this.value = AI, this.id = YI++
      }
      dynamicSlot(II) {
        var LI;
        let eI = this.value,
          AI = this.facet.compareInput,
          XI = this.id,
          aI = II[XI] >> 1,
          KI = 2 == this.type,
          SI = !1,
          fI = !1,
          GI = [];
        for (let uI of this.dependencies) "doc" == uI ? SI = !0 : "selection" == uI ? fI = !0 : 0 == (1 & (null !== (LI = II[uI.id]) && void 0 !== LI ? LI : 1)) && GI.push(II[uI.id]);
        return {
          create: II => (II.values[aI] = eI(II), 1),
          update(II, LI) {
            if (SI && LI.docChanged || fI && (LI.docChanged || LI.selection) || gI(II, GI)) {
              let LI = eI(II);
              if (KI ? !tI(LI, II.values[aI], AI) : !AI(LI, II.values[aI])) return II.values[aI] = LI, 1
            }
            return 0
          },
          reconfigure: (II, LI) => {
            let SI, fI = LI.config.address[XI];
            if (null != fI) {
              let XI = uL(LI, fI);
              if (this.dependencies.every((eI => eI instanceof rI ? LI.facet(eI) === II.facet(eI) : !(eI instanceof kI) || LI.field(eI, !1) == II.field(eI, !1))) || (KI ? tI(SI = eI(II), XI, AI) : AI(SI = eI(II), XI))) return II.values[aI] = XI, 0
            } else SI = eI(II);
            return II.values[aI] = SI, 1
          }
        }
      }
    }

    function tI(II, LI, eI) {
      if (II.length != LI.length) return !1;
      for (let AI = 0; AI < II.length; AI++)
        if (!eI(II[AI], LI[AI])) return !1;
      return !0
    }

    function gI(II, LI) {
      let eI = !1;
      for (let AI of LI) 1 & GL(II, AI) && (eI = !0);
      return eI
    }

    function PI(II, LI, eI) {
      let AI = eI.map((LI => II[LI.id])),
        XI = eI.map((II => II.type)),
        aI = AI.filter((II => !(1 & II))),
        KI = II[LI.id] >> 1;

      function SI(II) {
        let eI = [];
        for (let LI = 0; LI < AI.length; LI++) {
          let aI = uL(II, AI[LI]);
          if (2 == XI[LI])
            for (let II of aI) eI.push(II);
          else eI.push(aI)
        }
        return LI.combine(eI)
      }
      return {
        create(II) {
          for (let LI of AI) GL(II, LI);
          return II.values[KI] = SI(II), 1
        },
        update(II, eI) {
          if (!gI(II, aI)) return 0;
          let AI = SI(II);
          return LI.compare(AI, II.values[KI]) ? 0 : (II.values[KI] = AI, 1)
        },
        reconfigure(II, XI) {
          let aI = gI(II, AI),
            fI = XI.config.facets[LI.id],
            GI = XI.facet(LI);
          if (fI && !aI && RI(eI, fI)) return II.values[KI] = GI, 0;
          let uI = SI(II);
          return LI.compare(uI, GI) ? (II.values[KI] = GI, 0) : (II.values[KI] = uI, 1)
        }
      }
    }
    const bI = rI.define({
      static: !0
    });
    class kI {
      constructor(II, LI, eI, AI, XI) {
        this.id = II, this.createF = LI, this.updateF = eI, this.compareF = AI, this.spec = XI, this.provides = void 0
      }
      static define(II) {
        let LI = new kI(YI++, II.create, II.update, II.compare || ((II, LI) => II === LI), II);
        return II.provide && (LI.provides = II.provide(LI)), LI
      }
      create(II) {
        let LI = II.facet(bI).find((II => II.field == this));
        return ((null === LI || void 0 === LI ? void 0 : LI.create) || this.createF)(II)
      }
      slot(II) {
        let LI = II[this.id] >> 1;
        return {
          create: II => (II.values[LI] = this.create(II), 1),
          update: (II, eI) => {
            let AI = II.values[LI],
              XI = this.updateF(AI, eI);
            return this.compareF(AI, XI) ? 0 : (II.values[LI] = XI, 1)
          },
          reconfigure: (II, eI) => {
            let AI, XI = II.facet(bI),
              aI = eI.facet(bI);
            return (AI = XI.find((II => II.field == this))) && AI != aI.find((II => II.field == this)) ? (II.values[LI] = AI.create(II), 1) : null != eI.config.address[this.id] ? (II.values[LI] = eI.field(this), 0) : (II.values[LI] = this.create(II), 1)
          }
        }
      }
      init(II) {
        return [this, bI.of({
          field: this,
          create: II
        })]
      }
      get extension() {
        return this
      }
    }
    const oI = 4,
      IL = 3,
      LL = 2,
      eL = 1;

    function AL(II) {
      return LI => new aL(LI, II)
    }
    const XL = {
      highest: AL(0),
      high: AL(eL),
      default: AL(LL),
      low: AL(IL),
      lowest: AL(oI)
    };
    class aL {
      constructor(II, LI) {
        this.inner = II, this.prec = LI
      }
    }
    class KL {
      of(II) {
        return new SL(this, II)
      }
      reconfigure(II) {
        return KL.reconfigure.of({
          compartment: this,
          extension: II
        })
      }
      get(II) {
        return II.config.compartments.get(this)
      }
    }
    class SL {
      constructor(II, LI) {
        this.compartment = II, this.inner = LI
      }
    }
    class fL {
      constructor(II, LI, eI, AI, XI, aI) {
        for (this.base = II, this.compartments = LI, this.dynamicSlots = eI, this.address = AI, this.staticValues = XI, this.facets = aI, this.statusTemplate = []; this.statusTemplate.length < eI.length;) this.statusTemplate.push(0)
      }
      staticFacet(II) {
        let LI = this.address[II.id];
        return null == LI ? II.default : this.staticValues[LI >> 1]
      }
      static resolve(II, LI, eI) {
        let AI = [],
          XI = Object.create(null),
          aI = new Map;
        for (let yI of function(II, LI, eI) {
            let AI = [
                [],
                [],
                [],
                [],
                []
              ],
              XI = new Map;

            function aI(II, KI) {
              let SI = XI.get(II);
              if (null != SI) {
                if (SI <= KI) return;
                let LI = AI[SI].indexOf(II);
                LI > -1 && AI[SI].splice(LI, 1), II instanceof SL && eI.delete(II.compartment)
              }
              if (XI.set(II, KI), Array.isArray(II))
                for (let LI of II) aI(LI, KI);
              else if (II instanceof SL) {
                if (eI.has(II.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let AI = LI.get(II.compartment) || II.inner;
                eI.set(II.compartment, AI), aI(AI, KI)
              } else if (II instanceof aL) aI(II.inner, II.prec);
              else if (II instanceof kI) AI[KI].push(II), II.provides && aI(II.provides, KI);
              else if (II instanceof qI) AI[KI].push(II), II.facet.extensions && aI(II.facet.extensions, LL);
              else {
                let LI = II.extension;
                if (!LI) throw new Error(`Unrecognized extension value in extension set (${II}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                aI(LI, KI)
              }
            }
            return aI(II, LL), AI.reduce(((II, LI) => II.concat(LI)))
          }(II, LI, aI)) yI instanceof kI ? AI.push(yI) : (XI[yI.facet.id] || (XI[yI.facet.id] = [])).push(yI);
        let KI = Object.create(null),
          SI = [],
          fI = [];
        for (let yI of AI) KI[yI.id] = fI.length << 1, fI.push((II => yI.slot(II)));
        let GI = null === eI || void 0 === eI ? void 0 : eI.config.facets;
        for (let yI in XI) {
          let II = XI[yI],
            LI = II[0].facet,
            AI = GI && GI[yI] || [];
          if (II.every((II => 0 == II.type)))
            if (KI[LI.id] = SI.length << 1 | 1, RI(AI, II)) SI.push(eI.facet(LI));
            else {
              let AI = LI.combine(II.map((II => II.value)));
              SI.push(eI && LI.compare(AI, eI.facet(LI)) ? eI.facet(LI) : AI)
            }
          else {
            for (let LI of II) 0 == LI.type ? (KI[LI.id] = SI.length << 1 | 1, SI.push(LI.value)) : (KI[LI.id] = fI.length << 1, fI.push((II => LI.dynamicSlot(II))));
            KI[LI.id] = fI.length << 1, fI.push((eI => PI(eI, LI, II)))
          }
        }
        let uI = fI.map((II => II(KI)));
        return new fL(II, aI, uI, KI, SI, XI)
      }
    }

    function GL(II, LI) {
      if (1 & LI) return 2;
      let eI = LI >> 1,
        AI = II.status[eI];
      if (4 == AI) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & AI) return AI;
      II.status[eI] = 4;
      let XI = II.computeSlot(II, II.config.dynamicSlots[eI]);
      return II.status[eI] = 2 | XI
    }

    function uL(II, LI) {
      return 1 & LI ? II.config.staticValues[LI >> 1] : II.values[LI >> 1]
    }
    const yL = rI.define(),
      TL = rI.define({
        combine: II => II.some((II => II)),
        static: !0
      }),
      HL = rI.define({
        combine: II => II.length ? II[0] : void 0,
        static: !0
      }),
      vL = rI.define(),
      cL = rI.define(),
      JL = rI.define(),
      BL = rI.define({
        combine: II => !!II.length && II[0]
      });
    class hL {
      constructor(II, LI) {
        this.type = II, this.value = LI
      }
      static define() {
        return new pL
      }
    }
    class pL {
      of(II) {
        return new hL(this, II)
      }
    }
    class zL {
      constructor(II) {
        this.map = II
      }
      of(II) {
        return new dL(this, II)
      }
    }
    class dL {
      constructor(II, LI) {
        this.type = II, this.value = LI
      }
      map(II) {
        let LI = this.type.map(this.value, II);
        return void 0 === LI ? void 0 : LI == this.value ? this : new dL(this.type, LI)
      }
      is(II) {
        return this.type == II
      }
      static define() {
        return new zL((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (II => II))
      }
      static mapEffects(II, LI) {
        if (!II.length) return II;
        let eI = [];
        for (let AI of II) {
          let II = AI.map(LI);
          II && eI.push(II)
        }
        return eI
      }
    }
    dL.reconfigure = dL.define(), dL.appendConfig = dL.define();
    class CL {
      constructor(II, LI, eI, AI, XI, aI) {
        this.startState = II, this.changes = LI, this.selection = eI, this.effects = AI, this.annotations = XI, this.scrollIntoView = aI, this._doc = null, this._state = null, eI && xI(eI, LI.newLength), XI.some((II => II.type == CL.time)) || (this.annotations = XI.concat(CL.time.of(Date.now())))
      }
      static create(II, LI, eI, AI, XI, aI) {
        return new CL(II, LI, eI, AI, XI, aI)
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
      annotation(II) {
        for (let LI of this.annotations)
          if (LI.type == II) return LI.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(II) {
        let LI = this.annotation(CL.userEvent);
        return !(!LI || !(LI == II || LI.length > II.length && LI.slice(0, II.length) == II && "." == LI[II.length]))
      }
    }

    function wL(II, LI) {
      let eI = [];
      for (let AI = 0, XI = 0;;) {
        let aI, KI;
        if (AI < II.length && (XI == LI.length || LI[XI] >= II[AI])) aI = II[AI++], KI = II[AI++];
        else {
          if (!(XI < LI.length)) return eI;
          aI = LI[XI++], KI = LI[XI++]
        }!eI.length || eI[eI.length - 1] < aI ? eI.push(aI, KI) : eI[eI.length - 1] < KI && (eI[eI.length - 1] = KI)
      }
    }

    function mL(II, LI, eI) {
      var AI;
      let XI, aI, KI;
      return eI ? (XI = LI.changes, aI = OI.empty(LI.changes.length), KI = II.changes.compose(LI.changes)) : (XI = LI.changes.map(II.changes), aI = II.changes.mapDesc(LI.changes, !0), KI = II.changes.compose(XI)), {
        changes: KI,
        selection: LI.selection ? LI.selection.map(aI) : null === (AI = II.selection) || void 0 === AI ? void 0 : AI.map(XI),
        effects: dL.mapEffects(II.effects, XI).concat(dL.mapEffects(LI.effects, aI)),
        annotations: II.annotations.length ? II.annotations.concat(LI.annotations) : LI.annotations,
        scrollIntoView: II.scrollIntoView || LI.scrollIntoView
      }
    }

    function UL(II, LI, eI) {
      let AI = LI.selection,
        XI = FL(LI.annotations);
      return LI.userEvent && (XI = XI.concat(CL.userEvent.of(LI.userEvent))), {
        changes: LI.changes instanceof OI ? LI.changes : OI.of(LI.changes || [], eI, II.facet(HL)),
        selection: AI && (AI instanceof EI ? AI : EI.single(AI.anchor, AI.head)),
        effects: FL(LI.effects),
        annotations: XI,
        scrollIntoView: !!LI.scrollIntoView
      }
    }

    function sL(II, LI, eI) {
      let AI = UL(II, LI.length ? LI[0] : {}, II.doc.length);
      LI.length && !1 === LI[0].filter && (eI = !1);
      for (let aI = 1; aI < LI.length; aI++) {
        !1 === LI[aI].filter && (eI = !1);
        let XI = !!LI[aI].sequential;
        AI = mL(AI, UL(II, LI[aI], XI ? AI.changes.newLength : II.doc.length), XI)
      }
      let XI = CL.create(II, AI.changes, AI.selection, AI.effects, AI.annotations, AI.scrollIntoView);
      return function(II) {
        let LI = II.startState,
          eI = LI.facet(JL),
          AI = II;
        for (let XI = eI.length - 1; XI >= 0; XI--) {
          let aI = eI[XI](II);
          aI && Object.keys(aI).length && (AI = mL(AI, UL(LI, aI, II.changes.newLength), !0))
        }
        return AI == II ? II : CL.create(LI, II.changes, II.selection, AI.effects, AI.annotations, AI.scrollIntoView)
      }(eI ? function(II) {
        let LI = II.startState,
          eI = !0;
        for (let XI of LI.facet(vL)) {
          let LI = XI(II);
          if (!1 === LI) {
            eI = !1;
            break
          }
          Array.isArray(LI) && (eI = !0 === eI ? LI : wL(eI, LI))
        }
        if (!0 !== eI) {
          let AI, XI;
          if (!1 === eI) XI = II.changes.invertedDesc, AI = OI.empty(LI.doc.length);
          else {
            let LI = II.changes.filter(eI);
            AI = LI.changes, XI = LI.filtered.mapDesc(LI.changes).invertedDesc
          }
          II = CL.create(LI, AI, II.selection && II.selection.map(XI), dL.mapEffects(II.effects, XI), II.annotations, II.scrollIntoView)
        }
        let AI = LI.facet(cL);
        for (let XI = AI.length - 1; XI >= 0; XI--) {
          let eI = AI[XI](II);
          II = eI instanceof CL ? eI : Array.isArray(eI) && 1 == eI.length && eI[0] instanceof CL ? eI[0] : sL(LI, FL(eI), !1)
        }
        return II
      }(XI) : XI)
    }
    CL.time = hL.define(), CL.userEvent = hL.define(), CL.addToHistory = hL.define(), CL.remote = hL.define();
    const WL = [];

    function FL(II) {
      return null == II ? WL : Array.isArray(II) ? II : [II]
    }
    var lL = function(II) {
      return II[II.Word = 0] = "Word", II[II.Space = 1] = "Space", II[II.Other = 2] = "Other", II
    }(lL || (lL = {}));
    const nL = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let DL;
    try {
      DL = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (ee) {}

    function OL(II) {
      return LI => {
        if (!/\S/.test(LI)) return lL.Space;
        if (function(II) {
            if (DL) return DL.test(II);
            for (let LI = 0; LI < II.length; LI++) {
              let eI = II[LI];
              if (/\w/.test(eI) || eI > "\x80" && (eI.toUpperCase() != eI.toLowerCase() || nL.test(eI))) return !0
            }
            return !1
          }(LI)) return lL.Word;
        for (let eI = 0; eI < II.length; eI++)
          if (LI.indexOf(II[eI]) > -1) return lL.Word;
        return lL.Other
      }
    }
    class ML {
      constructor(II, LI, eI, AI, XI, aI) {
        this.config = II, this.doc = LI, this.selection = eI, this.values = AI, this.status = II.statusTemplate.slice(), this.computeSlot = XI, aI && (aI._state = this);
        for (let KI = 0; KI < this.config.dynamicSlots.length; KI++) GL(this, KI << 1);
        this.computeSlot = null
      }
      field(II) {
        let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eI = this.config.address[II.id];
        if (null != eI) return GL(this, eI), uL(this, eI);
        if (LI) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
        return sL(this, LI, !0)
      }
      applyTransaction(II) {
        let LI, eI = this.config,
          {
            base: AI,
            compartments: XI
          } = eI;
        for (let KI of II.effects) KI.is(KL.reconfigure) ? (eI && (XI = new Map, eI.compartments.forEach(((II, LI) => XI.set(LI, II))), eI = null), XI.set(KI.value.compartment, KI.value.extension)) : KI.is(dL.reconfigure) ? (eI = null, AI = KI.value) : KI.is(dL.appendConfig) && (eI = null, AI = FL(AI).concat(KI.value));
        if (eI) LI = II.startState.values.slice();
        else {
          eI = fL.resolve(AI, XI, this), LI = new ML(eI, this.doc, this.selection, eI.dynamicSlots.map((() => null)), ((II, LI) => LI.reconfigure(II, this)), null).values
        }
        let aI = II.startState.facet(TL) ? II.newSelection : II.newSelection.asSingle();
        new ML(eI, II.newDoc, aI, LI, ((LI, eI) => eI.update(LI, II)), II)
      }
      replaceSelection(II) {
        return "string" == typeof II && (II = this.toText(II)), this.changeByRange((LI => ({
          changes: {
            from: LI.from,
            to: LI.to,
            insert: II
          },
          range: EI.cursor(LI.from + II.length)
        })))
      }
      changeByRange(II) {
        let LI = this.selection,
          eI = II(LI.cT[0]),
          AI = this.changes(eI.changes),
          XI = [eI.range],
          aI = FL(eI.effects);
        for (let KI = 1; KI < LI.cT.length; KI++) {
          let eI = II(LI.cT[KI]),
            SI = this.changes(eI.changes),
            fI = SI.map(AI);
          for (let II = 0; II < KI; II++) XI[II] = XI[II].map(fI);
          let GI = AI.mapDesc(SI, !0);
          XI.push(eI.range.map(GI)), AI = AI.compose(fI), aI = dL.mapEffects(aI, fI).concat(dL.mapEffects(FL(eI.effects), GI))
        }
        return {
          changes: AI,
          selection: EI.create(XI, LI.mainIndex),
          effects: aI
        }
      }
      changes() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return II instanceof OI ? II : OI.of(II, this.doc.length, this.facet(ML.lineSeparator))
      }
      toText(II) {
        return cI.of(II.split(this.facet(ML.lineSeparator) || lI))
      }
      sliceDoc() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(II, LI, this.lineBreak)
      }
      facet(II) {
        let LI = this.config.address[II.id];
        return null == LI ? II.default : (GL(this, LI), uL(this, LI))
      }
      toJSON(II) {
        let LI = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (II)
          for (let eI in II) {
            let AI = II[eI];
            AI instanceof kI && null != this.config.address[AI.id] && (LI[eI] = AI.spec.toJSON(this.field(II[eI]), this))
          }
        return LI
      }
      static fromJSON(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          eI = arguments.length > 2 ? arguments[2] : void 0;
        if (!II || "string" != typeof II.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let AI = [];
        if (eI)
          for (let XI in eI)
            if (Object.prototype.hasOwnProperty.call(II, XI)) {
              let LI = eI[XI],
                aI = II[XI];
              AI.push(LI.init((II => LI.spec.fromJSON(aI, II))))
            } return ML.create({
          doc: II.doc,
          selection: EI.fromJSON(II.selection),
          extensions: LI.extensions ? AI.concat([LI.extensions]) : AI
        })
      }
      static create() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          LI = fL.resolve(II.extensions || [], new Map),
          eI = II.doc instanceof cI ? II.doc : cI.of((II.doc || "").split(LI.staticFacet(ML.lineSeparator) || lI)),
          AI = II.selection ? II.selection instanceof EI ? II.selection : EI.single(II.selection.anchor, II.selection.head) : EI.single(0);
        return xI(AI, eI.length), LI.staticFacet(TL) || (AI = AI.asSingle()), new ML(LI, eI, AI, LI.dynamicSlots.map((() => null)), ((II, LI) => LI.create(II)), null)
      }
      get tabSize() {
        return this.facet(ML.tabSize)
      }
      get lineBreak() {
        return this.facet(ML.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(BL)
      }
      phrase(II) {
        for (var LI = arguments.length, eI = new Array(LI > 1 ? LI - 1 : 0), AI = 1; AI < LI; AI++) eI[AI - 1] = arguments[AI];
        for (let XI of this.facet(ML.phrases))
          if (Object.prototype.hasOwnProperty.call(XI, II)) {
            II = XI[II];
            break
          } return eI.length && (II = II.replace(/\$(\$|\d*)/g, ((II, LI) => {
          if ("$" == LI) return "$";
          let AI = +(LI || 1);
          return !AI || AI > eI.length ? II : eI[AI - 1]
        }))), II
      }
      languageDataAt(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          AI = [];
        for (let XI of this.facet(yL))
          for (let aI of XI(this, LI, eI)) Object.prototype.hasOwnProperty.call(aI, II) && AI.push(aI[II]);
        return AI
      }
      charCategorizer(II) {
        let LI = this.languageDataAt("wordChars", II);
        return OL(LI.length ? LI[0] : "")
      }
      wordAt(II) {
        let {
          text: LI,
          from: eI,
          length: AI
        } = this.doc.lineAt(II), XI = this.charCategorizer(II), aI = II - eI, KI = II - eI;
        for (; aI > 0;) {
          let II = UI(LI, aI, !1);
          if (XI(LI.slice(II, aI)) != lL.Word) break;
          aI = II
        }
        for (; KI < AI;) {
          let II = UI(LI, KI);
          if (XI(LI.slice(KI, II)) != lL.Word) break;
          KI = II
        }
        return aI == KI ? null : EI.range(aI + eI, KI + eI)
      }
    }

    function NL(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        AI = {};
      for (let XI of II)
        for (let II of Object.keys(XI)) {
          let LI = XI[II],
            aI = AI[II];
          if (void 0 === aI) AI[II] = LI;
          else if (aI === LI || void 0 === LI);
          else {
            if (!Object.hasOwnProperty.call(eI, II)) throw new Error("Config merge conflict for field " + II);
            AI[II] = eI[II](aI, LI)
          }
        }
      for (let XI in LI) void 0 === AI[XI] && (AI[XI] = LI[XI]);
      return AI
    }
    ML.allowMultipleSelections = TL, ML.tabSize = rI.define({
      combine: II => II.length ? II[0] : 4
    }), ML.lineSeparator = HL, ML.readOnly = BL, ML.phrases = rI.define({
      compare(II, LI) {
        let eI = Object.keys(II),
          AI = Object.keys(LI);
        return eI.length == AI.length && eI.every((eI => II[eI] == LI[eI]))
      }
    }), ML.languageData = yL, ML.changeFilter = vL, ML.transactionFilter = cL, ML.transactionExtender = JL, KL.reconfigure = dL.define();
    class ZL {
      eq(II) {
        return this == II
      }
      range(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        return QL.create(II, LI, this)
      }
    }

    function jL(II, LI) {
      return II == LI || II.constructor == LI.constructor && II.eq(LI)
    }
    ZL.prototype.startSide = ZL.prototype.endSide = 0, ZL.prototype.point = !1, ZL.prototype.mapMode = nI.TrackDel;
    class QL {
      constructor(II, LI, eI) {
        this.from = II, this.to = LI, this.value = eI
      }
      static create(II, LI, eI) {
        return new QL(II, LI, eI)
      }
    }

    function iL(II, LI) {
      return II.from - LI.from || II.value.startSide - LI.value.startSide
    }
    class VL {
      constructor(II, LI, eI, AI) {
        this.from = II, this.to = LI, this.value = eI, this.maxPoint = AI
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          XI = eI ? this.to : this.from;
        for (let aI = AI, KI = XI.length;;) {
          if (aI == KI) return aI;
          let AI = aI + KI >> 1,
            SI = XI[AI] - II || (eI ? this.value[AI].endSide : this.value[AI].startSide) - LI;
          if (AI == aI) return SI >= 0 ? aI : KI;
          SI >= 0 ? KI = AI : aI = AI + 1
        }
      }
      between(II, LI, eI, AI) {
        for (let XI = this.findIndex(LI, -1e9, !0), aI = this.findIndex(eI, 1e9, !1, XI); XI < aI; XI++)
          if (!1 === AI(this.from[XI] + II, this.to[XI] + II, this.value[XI])) return !1
      }
      map(II, LI) {
        let eI = [],
          AI = [],
          XI = [],
          aI = -1,
          KI = -1;
        for (let SI = 0; SI < this.value.length; SI++) {
          let fI, GI, uI = this.value[SI],
            yI = this.from[SI] + II,
            TI = this.to[SI] + II;
          if (yI == TI) {
            let II = LI.mapPos(yI, uI.startSide, uI.mapMode);
            if (null == II) continue;
            if (fI = GI = II, uI.startSide != uI.endSide && (GI = LI.mapPos(yI, uI.endSide), GI < fI)) continue
          } else if (fI = LI.mapPos(yI, uI.startSide), GI = LI.mapPos(TI, uI.endSide), fI > GI || fI == GI && uI.startSide > 0 && uI.endSide <= 0) continue;
          (GI - fI || uI.endSide - uI.startSide) < 0 || (aI < 0 && (aI = fI), uI.point && (KI = Math.max(KI, GI - fI)), eI.push(uI), AI.push(fI - aI), XI.push(GI - aI))
        }
        return {
          mapped: eI.length ? new VL(AI, XI, eI, KI) : null,
          pos: aI
        }
      }
    }
    class EL {
      constructor(II, LI, eI, AI) {
        this.chunkPos = II, this.chunk = LI, this.nextLayer = eI, this.maxPoint = AI
      }
      static create(II, LI, eI, AI) {
        return new EL(II, LI, eI, AI)
      }
      get length() {
        let II = this.chunk.length - 1;
        return II < 0 ? 0 : Math.max(this.chunkEnd(II), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let II = this.nextLayer.size;
        for (let LI of this.chunk) II += LI.value.length;
        return II
      }
      chunkEnd(II) {
        return this.chunkPos[II] + this.chunk[II].length
      }
      update(II) {
        let {
          add: LI = [],
          sort: eI = !1,
          filterFrom: AI = 0,
          filterTo: XI = this.length
        } = II, aI = II.filter;
        if (0 == LI.length && !aI) return this;
        if (eI && (LI = LI.slice().sort(iL)), this.isEmpty) return LI.length ? EL.of(LI) : this;
        let KI = new rL(this, null, -1).goto(0),
          SI = 0,
          fI = [],
          GI = new xL;
        for (; KI.value || SI < LI.length;)
          if (SI < LI.length && (KI.from - LI[SI].from || KI.startSide - LI[SI].value.startSide) >= 0) {
            let II = LI[SI++];
            GI.addInner(II.from, II.to, II.value) || fI.push(II)
          } else 1 == KI.rangeIndex && KI.chunkIndex < this.chunk.length && (SI == LI.length || this.chunkEnd(KI.chunkIndex) < LI[SI].from) && (!aI || AI > this.chunkEnd(KI.chunkIndex) || XI < this.chunkPos[KI.chunkIndex]) && GI.addChunk(this.chunkPos[KI.chunkIndex], this.chunk[KI.chunkIndex]) ? KI.nextChunk() : ((!aI || AI > KI.to || XI < KI.from || aI(KI.from, KI.to, KI.value)) && (GI.addInner(KI.from, KI.to, KI.value) || fI.push(QL.create(KI.from, KI.to, KI.value))), KI.next());
        return GI.finishInner(this.nextLayer.isEmpty && !fI.length ? EL.empty : this.nextLayer.update({
          add: fI,
          filter: aI,
          filterFrom: AI,
          filterTo: XI
        }))
      }
      map(II) {
        if (II.empty || this.isEmpty) return this;
        let LI = [],
          eI = [],
          AI = -1;
        for (let aI = 0; aI < this.chunk.length; aI++) {
          let XI = this.chunkPos[aI],
            KI = this.chunk[aI],
            SI = II.touchesRange(XI, XI + KI.length);
          if (!1 === SI) AI = Math.max(AI, KI.maxPoint), LI.push(KI), eI.push(II.mapPos(XI));
          else if (!0 === SI) {
            let {
              mapped: aI,
              pos: SI
            } = KI.map(XI, II);
            aI && (AI = Math.max(AI, aI.maxPoint), LI.push(aI), eI.push(SI))
          }
        }
        let XI = this.nextLayer.map(II);
        return 0 == LI.length ? XI : new EL(eI, LI, XI || EL.empty, AI)
      }
      between(II, LI, eI) {
        if (!this.isEmpty) {
          for (let AI = 0; AI < this.chunk.length; AI++) {
            let XI = this.chunkPos[AI],
              aI = this.chunk[AI];
            if (LI >= XI && II <= XI + aI.length && !1 === aI.between(XI, II - XI, LI - XI, eI)) return
          }
          this.nextLayer.between(II, LI, eI)
        }
      }
      iter() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return RL.from([this]).goto(II)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return RL.from(II).goto(LI)
      }
      static compare(II, LI, eI, AI) {
        let XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          aI = II.filter((II => II.maxPoint > 0 || !II.isEmpty && II.maxPoint >= XI)),
          KI = LI.filter((II => II.maxPoint > 0 || !II.isEmpty && II.maxPoint >= XI)),
          SI = YL(aI, KI, eI),
          fI = new tL(aI, SI, XI),
          GI = new tL(KI, SI, XI);
        eI.iterGaps(((II, LI, eI) => gL(fI, II, GI, LI, eI, AI))), eI.empty && 0 == eI.length && gL(fI, 0, GI, 0, 0, AI)
      }
      static eq(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AI = arguments.length > 3 ? arguments[3] : void 0;
        null == AI && (AI = 999999999);
        let XI = II.filter((II => !II.isEmpty && LI.indexOf(II) < 0)),
          aI = LI.filter((LI => !LI.isEmpty && II.indexOf(LI) < 0));
        if (XI.length != aI.length) return !1;
        if (!XI.length) return !0;
        let KI = YL(XI, aI),
          SI = new tL(XI, KI, 0).goto(eI),
          fI = new tL(aI, KI, 0).goto(eI);
        for (;;) {
          if (SI.to != fI.to || !PL(SI.active, fI.active) || SI.point && (!fI.point || !jL(SI.point, fI.point))) return !1;
          if (SI.to > AI) return !0;
          SI.next(), fI.next()
        }
      }
      static spans(II, LI, eI, AI) {
        let XI = new tL(II, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(LI),
          aI = LI,
          KI = XI.openStart;
        for (;;) {
          let II = Math.min(XI.to, eI);
          if (XI.point) {
            let eI = XI.activeForPoint(XI.to),
              SI = XI.pointFrom < LI ? eI.length + 1 : XI.point.startSide < 0 ? eI.length : Math.min(eI.length, KI);
            AI.point(aI, II, XI.point, eI, SI, XI.pointRank), KI = Math.min(XI.openEnd(II), eI.length)
          } else II > aI && (AI.span(aI, II, XI.active, KI), KI = XI.openEnd(II));
          if (XI.to > eI) return KI + (XI.point && XI.to > eI ? 1 : 0);
          aI = XI.to, XI.next()
        }
      }
      static of (II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eI = new xL;
        for (let AI of II instanceof QL ? [II] : LI ? function(II) {
            if (II.length > 1)
              for (let LI = II[0], eI = 1; eI < II.length; eI++) {
                let AI = II[eI];
                if (iL(LI, AI) > 0) return II.slice().sort(iL);
                LI = AI
              }
            return II
          }(II) : II) eI.add(AI.from, AI.to, AI.value);
        return eI.finish()
      }
      static join(II) {
        if (!II.length) return EL.empty;
        let LI = II[II.length - 1];
        for (let eI = II.length - 2; eI >= 0; eI--)
          for (let AI = II[eI]; AI != EL.empty; AI = AI.nextLayer) LI = new EL(AI.chunkPos, AI.chunk, LI, Math.max(AI.maxPoint, LI.maxPoint));
        return LI
      }
    }
    EL.empty = new EL([], [], null, -1), EL.empty.nextLayer = EL.empty;
    class xL {
      finishChunk(II) {
        this.chunks.push(new VL(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, II && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(II, LI, eI) {
        this.addInner(II, LI, eI) || (this.nextLayer || (this.nextLayer = new xL)).add(II, LI, eI)
      }
      addInner(II, LI, eI) {
        let AI = II - this.lastTo || eI.startSide - this.last.endSide;
        if (AI <= 0 && (II - this.lastFrom || eI.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(AI < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = II), this.from.push(II - this.chunkStart), this.to.push(LI - this.chunkStart), this.last = eI, this.lastFrom = II, this.lastTo = LI, this.value.push(eI), eI.point && (this.maxPoint = Math.max(this.maxPoint, LI - II)), !0)
      }
      addChunk(II, LI) {
        if ((II - this.lastTo || LI.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, LI.maxPoint), this.chunks.push(LI), this.chunkPos.push(II);
        let eI = LI.value.length - 1;
        return this.last = LI.value[eI], this.lastFrom = LI.from[eI] + II, this.lastTo = LI.to[eI] + II, !0
      }
      finish() {
        return this.finishInner(EL.empty)
      }
      finishInner(II) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return II;
        let LI = EL.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(II) : II, this.setMaxPoint);
        return this.from = null, LI
      }
    }

    function YL(II, LI, eI) {
      let AI = new Map;
      for (let aI of II)
        for (let II = 0; II < aI.chunk.length; II++) aI.chunk[II].maxPoint <= 0 && AI.set(aI.chunk[II], aI.chunkPos[II]);
      let XI = new Set;
      for (let aI of LI)
        for (let II = 0; II < aI.chunk.length; II++) {
          let LI = AI.get(aI.chunk[II]);
          null == LI || (eI ? eI.mapPos(LI) : LI) != aI.chunkPos[II] || (null === eI || void 0 === eI ? void 0 : eI.touchesRange(LI, LI + aI.chunk[II].length)) || XI.add(aI.chunk[II])
        }
      return XI
    }
    class rL {
      constructor(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = II, this.skip = LI, this.minPoint = eI, this.rank = AI
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(II, LI, !1), this
      }
      gotoInner(II, LI, eI) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let LI = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(LI) || this.layer.chunkEnd(this.chunkIndex) < II || LI.maxPoint < this.minPoint)) break;
          this.chunkIndex++, eI = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let AI = this.layer.chunk[this.chunkIndex].findIndex(II - this.layer.chunkPos[this.chunkIndex], LI, !0);
          (!eI || this.rangeIndex < AI) && this.setRangeIndex(AI)
        }
        this.next()
      }
      forward(II, LI) {
        (this.to - II || this.endSide - LI) < 0 && this.gotoInner(II, LI, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let II = this.layer.chunkPos[this.chunkIndex],
              LI = this.layer.chunk[this.chunkIndex],
              eI = II + LI.from[this.rangeIndex];
            if (this.from = eI, this.to = II + LI.to[this.rangeIndex], this.value = LI.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
          }
        }
      }
      setRangeIndex(II) {
        if (II == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = II
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(II) {
        return this.from - II.from || this.startSide - II.startSide || this.rank - II.rank || this.to - II.to || this.endSide - II.endSide
      }
    }
    class RL {
      constructor(II) {
        this.heap = II
      }
      static from(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          AI = [];
        for (let XI = 0; XI < II.length; XI++)
          for (let aI = II[XI]; !aI.isEmpty; aI = aI.nextLayer) aI.maxPoint >= eI && AI.push(new rL(aI, LI, eI, XI));
        return 1 == AI.length ? AI[0] : new RL(AI)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let eI of this.heap) eI.goto(II, LI);
        for (let eI = this.heap.length >> 1; eI >= 0; eI--) qL(this.heap, eI);
        return this.next(), this
      }
      forward(II, LI) {
        for (let eI of this.heap) eI.forward(II, LI);
        for (let eI = this.heap.length >> 1; eI >= 0; eI--) qL(this.heap, eI);
        (this.to - II || this.value.endSide - LI) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let II = this.heap[0];
          this.from = II.from, this.to = II.to, this.value = II.value, this.rank = II.rank, II.value && II.next(), qL(this.heap, 0)
        }
      }
    }

    function qL(II, LI) {
      for (let eI = II[LI];;) {
        let AI = 1 + (LI << 1);
        if (AI >= II.length) break;
        let XI = II[AI];
        if (AI + 1 < II.length && XI.compare(II[AI + 1]) >= 0 && (XI = II[AI + 1], AI++), eI.compare(XI) < 0) break;
        II[AI] = eI, II[LI] = XI, LI = AI
      }
    }
    class tL {
      constructor(II, LI, eI) {
        this.minPoint = eI, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = RL.from(II, LI, eI)
      }
      goto(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(II, LI), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = II, this.endSide = LI, this.openStart = -1, this.next(), this
      }
      forward(II, LI) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - II || this.active[this.minActive].endSide - LI) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(II, LI)
      }
      removeActive(II) {
        bL(this.active, II), bL(this.activeTo, II), bL(this.activeRank, II), this.minActive = oL(this.active, this.activeTo)
      }
      addActive(II) {
        let LI = 0,
          {
            value: eI,
            to: AI,
            rank: XI
          } = this.cursor;
        for (; LI < this.activeRank.length && (XI - this.activeRank[LI] || AI - this.activeTo[LI]) > 0;) LI++;
        kL(this.active, LI, eI), kL(this.activeTo, LI, AI), kL(this.activeRank, LI, XI), II && kL(II, LI, this.cursor.from), this.minActive = oL(this.active, this.activeTo)
      }
      next() {
        let II = this.to,
          LI = this.point;
        this.point = null;
        let eI = this.openStart < 0 ? [] : null;
        for (;;) {
          let AI = this.minActive;
          if (AI > -1 && (this.activeTo[AI] - this.cursor.from || this.active[AI].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[AI] > II) {
              this.to = this.activeTo[AI], this.endSide = this.active[AI].endSide;
              break
            }
            this.removeActive(AI), eI && bL(eI, AI)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > II) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let II = this.cursor.value;
              if (II.point) {
                if (!(LI && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = II, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = II.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(eI), this.cursor.next()
            }
          }
        }
        if (eI) {
          this.openStart = 0;
          for (let LI = eI.length - 1; LI >= 0 && eI[LI] < II; LI--) this.openStart++
        }
      }
      activeForPoint(II) {
        if (!this.active.length) return this.active;
        let LI = [];
        for (let eI = this.active.length - 1; eI >= 0 && !(this.activeRank[eI] < this.pointRank); eI--)(this.activeTo[eI] > II || this.activeTo[eI] == II && this.active[eI].endSide >= this.point.endSide) && LI.push(this.active[eI]);
        return LI.reverse()
      }
      openEnd(II) {
        let LI = 0;
        for (let eI = this.activeTo.length - 1; eI >= 0 && this.activeTo[eI] > II; eI--) LI++;
        return LI
      }
    }

    function gL(II, LI, eI, AI, XI, aI) {
      II.goto(LI), eI.goto(AI);
      let KI = AI + XI,
        SI = AI,
        fI = AI - LI,
        GI = !!aI.boundChange;
      for (let uI = !1;;) {
        let LI = II.to + fI - eI.to,
          AI = LI || II.endSide - eI.endSide,
          XI = AI < 0 ? II.to + fI : eI.to,
          yI = Math.min(XI, KI);
        if (II.point || eI.point ? (II.point && eI.point && jL(II.point, eI.point) && PL(II.activeForPoint(II.to), eI.activeForPoint(eI.to)) || aI.comparePoint(SI, yI, II.point, eI.point), uI = !1) : (uI && aI.boundChange(SI), yI > SI && !PL(II.active, eI.active) && aI.compareRange(SI, yI, II.active, eI.active), GI && yI < KI && (LI || II.openEnd(XI) != eI.openEnd(XI)) && (uI = !0)), XI > KI) break;
        SI = XI, AI <= 0 && II.next(), AI >= 0 && eI.next()
      }
    }

    function PL(II, LI) {
      if (II.length != LI.length) return !1;
      for (let eI = 0; eI < II.length; eI++)
        if (II[eI] != LI[eI] && !jL(II[eI], LI[eI])) return !1;
      return !0
    }

    function bL(II, LI) {
      for (let eI = LI, AI = II.length - 1; eI < AI; eI++) II[eI] = II[eI + 1];
      II.pop()
    }

    function kL(II, LI, eI) {
      for (let AI = II.length - 1; AI >= LI; AI--) II[AI + 1] = II[AI];
      II[LI] = eI
    }

    function oL(II, LI) {
      let eI = -1,
        AI = 1e9;
      for (let XI = 0; XI < LI.length; XI++)(LI[XI] - AI || II[XI].endSide - II[eI].endSide) < 0 && (eI = XI, AI = LI[XI]);
      return eI
    }

    function Ie(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : II.length,
        AI = 0;
      for (let XI = 0; XI < eI && XI < II.length;) 9 == II.charCodeAt(XI) ? (AI += LI - AI % LI, XI++) : (AI++, XI = UI(II, XI));
      return AI
    }

    function Le(II, LI, eI, AI) {
      for (let XI = 0, aI = 0;;) {
        if (aI >= LI) return XI;
        if (XI == II.length) break;
        aI += 9 == II.charCodeAt(XI) ? eI - aI % eI : 1, XI = UI(II, XI)
      }
      return !0 === AI ? -1 : II.length
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);