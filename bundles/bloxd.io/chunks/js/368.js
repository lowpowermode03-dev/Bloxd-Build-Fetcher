export const id = 368;
export const ids = [368];
export const modules = {
  55340: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => PF,
      e: () => DC,
      ChangeSet: () => uC,
      f: () => uF,
      j: () => LC,
      k: () => TF,
      l: () => sC,
      p: () => QC,
      r: () => gF,
      y: () => sF,
      v: () => KF,
      C: () => XF,
      F: () => aF,
      G: () => CF,
      K: () => iC,
      N: () => HF,
      Q: () => bC,
      R: () => ZC,
      V: () => BF,
      Z: () => gz,
      bb: () => RC,
      fb: () => yz,
      gb: () => xC
    });
    let IC = [],
      wC = [];

    function cC(CC) {
      if (CC < 768) return !1;
      for (let FC = 0, zC = IC.length;;) {
        let cC = FC + zC >> 1;
        if (CC < IC[cC]) zC = cC;
        else {
          if (!(CC >= wC[cC])) return !0;
          FC = cC + 1
        }
        if (FC == zC) return !1
      }
    }

    function gC(CC) {
      return CC >= 127462 && CC <= 127487
    }(() => {
      let CC = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((CC => CC ? parseInt(CC, 36) : 1));
      for (let FC = 0, zC = 0; FC < CC.length; FC++)(FC % 2 ? wC : IC).push(zC += CC[FC])
    })();
    const yC = 8205;

    function kC(CC, FC) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? GC : vC)(CC, FC, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function GC(CC, FC, zC) {
      if (FC == CC.length) return FC;
      FC && nC(CC.charCodeAt(FC)) && MC(CC.charCodeAt(FC - 1)) && FC--;
      let IC = pC(CC, FC);
      for (FC += NC(IC); FC < CC.length;) {
        let wC = pC(CC, FC);
        if (IC == yC || wC == yC || zC && cC(wC)) FC += NC(wC), IC = wC;
        else {
          if (!gC(wC)) break;
          {
            let zC = 0,
              IC = FC - 2;
            for (; IC >= 0 && gC(pC(CC, IC));) zC++, IC -= 2;
            if (zC % 2 == 0) break;
            FC += 2
          }
        }
      }
      return FC
    }

    function vC(CC, FC, zC) {
      for (; FC > 0;) {
        let IC = GC(CC, FC - 2, zC);
        if (IC < FC) return IC;
        FC--
      }
      return 0
    }

    function pC(CC, FC) {
      let zC = CC.charCodeAt(FC);
      if (!MC(zC) || FC + 1 == CC.length) return zC;
      let IC = CC.charCodeAt(FC + 1);
      return nC(IC) ? IC - 56320 + (zC - 55296 << 10) + 65536 : zC
    }

    function nC(CC) {
      return CC >= 56320 && CC < 57344
    }

    function MC(CC) {
      return CC >= 55296 && CC < 56320
    }

    function NC(CC) {
      return CC < 65536 ? 1 : 2
    }
    class iC {
      lineAt(CC) {
        if (CC < 0 || CC > this.length) throw new RangeError(`Invalid position ${CC} in document of length ${this.length}`);
        return this.lineInner(CC, !1, 1, 0)
      }
      line(CC) {
        if (CC < 1 || CC > this.lines) throw new RangeError(`Invalid line number ${CC} in ${this.lines}-line document`);
        return this.lineInner(CC, !0, 1, 0)
      }
      replace(CC, FC, zC) {
        [CC, FC] = HC(this, CC, FC);
        let IC = [];
        return this.decompose(0, CC, IC, 2), zC.length && zC.decompose(0, zC.length, IC, 3), this.decompose(FC, this.length, IC, 1), JC.from(IC, this.length - (FC - CC) + zC.length)
      }
      append(CC) {
        return this.replace(this.length, this.length, CC)
      }
      slice(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [CC, FC] = HC(this, CC, FC);
        let zC = [];
        return this.decompose(CC, FC, zC, 0), JC.from(zC, FC - CC)
      }
      eq(CC) {
        if (CC == this) return !0;
        if (CC.length != this.length || CC.lines != this.lines) return !1;
        let FC = this.scanIdentical(CC, 1),
          zC = this.length - this.scanIdentical(CC, -1),
          IC = new PC(this),
          wC = new PC(CC);
        for (let cC = FC, gC = FC;;) {
          if (IC.next(cC), wC.next(cC), cC = 0, IC.lineBreak != wC.lineBreak || IC.done != wC.done || IC.value != wC.value) return !1;
          if (gC += IC.value.length, IC.done || gC >= zC) return !0
        }
      }
      iter() {
        return new PC(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new WC(this, CC, FC)
      }
      iterLines(CC, FC) {
        let zC;
        if (null == CC) zC = this.iter();
        else {
          null == FC && (FC = this.lines + 1);
          let IC = this.line(CC).from;
          zC = this.iterRange(IC, Math.max(IC, FC == this.lines + 1 ? this.length : FC <= 1 ? 0 : this.line(FC - 1).to))
        }
        return new VC(zC)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let CC = [];
        return this.flatten(CC), CC
      }
      constructor() {}
      static of (CC) {
        if (0 == CC.length) throw new RangeError("A document must have at least one line");
        return 1 != CC.length || CC[0] ? CC.length <= 32 ? new tC(CC) : JC.from(tC.split(CC, [])) : iC.empty
      }
    }
    class tC extends iC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fC(CC);
        super(), this.text = CC, this.length = FC
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(CC, FC, zC, IC) {
        for (let wC = 0;; wC++) {
          let cC = this.text[wC],
            gC = IC + cC.length;
          if ((FC ? zC : gC) >= CC) return new aC(IC, gC, zC, cC);
          IC = gC + 1, zC++
        }
      }
      decompose(CC, FC, zC, IC) {
        let wC = CC <= 0 && FC >= this.length ? this : new tC(SC(this.text, CC, FC), Math.min(FC, this.length) - Math.max(0, CC));
        if (1 & IC) {
          let CC = zC.pop(),
            FC = UC(wC.text, CC.text.slice(), 0, wC.length);
          if (FC.length <= 32) zC.push(new tC(FC, CC.length + wC.length));
          else {
            let CC = FC.length >> 1;
            zC.push(new tC(FC.slice(0, CC)), new tC(FC.slice(CC)))
          }
        } else zC.push(wC)
      }
      replace(CC, FC, zC) {
        if (!(zC instanceof tC)) return super.replace(CC, FC, zC);
        [CC, FC] = HC(this, CC, FC);
        let IC = UC(this.text, UC(zC.text, SC(this.text, 0, CC)), FC),
          wC = this.length + zC.length - (FC - CC);
        return IC.length <= 32 ? new tC(IC, wC) : JC.from(tC.split(IC, []), wC)
      }
      sliceString(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [CC, FC] = HC(this, CC, FC);
        let IC = "";
        for (let wC = 0, cC = 0; wC <= FC && cC < this.text.length; cC++) {
          let gC = this.text[cC],
            yC = wC + gC.length;
          wC > CC && cC && (IC += zC), CC < yC && FC > wC && (IC += gC.slice(Math.max(0, CC - wC), FC - wC)), wC = yC + 1
        }
        return IC
      }
      flatten(CC) {
        for (let FC of this.text) CC.push(FC)
      }
      scanIdentical() {
        return 0
      }
      static split(CC, FC) {
        let zC = [],
          IC = -1;
        for (let wC of CC) zC.push(wC), IC += wC.length + 1, 32 == zC.length && (FC.push(new tC(zC, IC)), zC = [], IC = -1);
        return IC > -1 && FC.push(new tC(zC, IC)), FC
      }
    }
    class JC extends iC {
      constructor(CC, FC) {
        super(), this.children = CC, this.length = FC, this.lines = 0;
        for (let zC of CC) this.lines += zC.lines
      }
      lineInner(CC, FC, zC, IC) {
        for (let wC = 0;; wC++) {
          let cC = this.children[wC],
            gC = IC + cC.length,
            yC = zC + cC.lines - 1;
          if ((FC ? yC : gC) >= CC) return cC.lineInner(CC, FC, zC, IC);
          IC = gC + 1, zC = yC + 1
        }
      }
      decompose(CC, FC, zC, IC) {
        for (let wC = 0, cC = 0; cC <= FC && wC < this.children.length; wC++) {
          let gC = this.children[wC],
            yC = cC + gC.length;
          if (CC <= yC && FC >= cC) {
            let wC = IC & ((cC <= CC ? 1 : 0) | (yC >= FC ? 2 : 0));
            cC >= CC && yC <= FC && !wC ? zC.push(gC) : gC.decompose(CC - cC, FC - cC, zC, wC)
          }
          cC = yC + 1
        }
      }
      replace(CC, FC, zC) {
        if ([CC, FC] = HC(this, CC, FC), zC.lines < this.lines)
          for (let IC = 0, wC = 0; IC < this.children.length; IC++) {
            let cC = this.children[IC],
              gC = wC + cC.length;
            if (CC >= wC && FC <= gC) {
              let yC = cC.replace(CC - wC, FC - wC, zC),
                kC = this.lines - cC.lines + yC.lines;
              if (yC.lines < kC >> 4 && yC.lines > kC >> 6) {
                let wC = this.children.slice();
                return wC[IC] = yC, new JC(wC, this.length - (FC - CC) + zC.length)
              }
              return super.replace(wC, gC, yC)
            }
            wC = gC + 1
          }
        return super.replace(CC, FC, zC)
      }
      sliceString(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [CC, FC] = HC(this, CC, FC);
        let IC = "";
        for (let wC = 0, cC = 0; wC < this.children.length && cC <= FC; wC++) {
          let gC = this.children[wC],
            yC = cC + gC.length;
          cC > CC && wC && (IC += zC), CC < yC && FC > cC && (IC += gC.sliceString(CC - cC, FC - cC, zC)), cC = yC + 1
        }
        return IC
      }
      flatten(CC) {
        for (let FC of this.children) FC.flatten(CC)
      }
      scanIdentical(CC, FC) {
        if (!(CC instanceof JC)) return 0;
        let zC = 0,
          [IC, wC, cC, gC] = FC > 0 ? [0, 0, this.children.length, CC.children.length] : [this.children.length - 1, CC.children.length - 1, -1, -1];
        for (;; IC += FC, wC += FC) {
          if (IC == cC || wC == gC) return zC;
          let yC = this.children[IC],
            kC = CC.children[wC];
          if (yC != kC) return zC + yC.scanIdentical(kC, FC);
          zC += yC.length + 1
        }
      }
      static from(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC.reduce(((CC, FC) => CC + FC.length + 1), -1),
          zC = 0;
        for (let nC of CC) zC += nC.lines;
        if (zC < 32) {
          let zC = [];
          for (let FC of CC) FC.flatten(zC);
          return new tC(zC, FC)
        }
        let IC = Math.max(32, zC >> 5),
          wC = IC << 1,
          cC = IC >> 1,
          gC = [],
          yC = 0,
          kC = -1,
          GC = [];

        function vC(CC) {
          let FC;
          if (CC.lines > wC && CC instanceof JC)
            for (let zC of CC.children) vC(zC);
          else CC.lines > cC && (yC > cC || !yC) ? (pC(), gC.push(CC)) : CC instanceof tC && yC && (FC = GC[GC.length - 1]) instanceof tC && CC.lines + FC.lines <= 32 ? (yC += CC.lines, kC += CC.length + 1, GC[GC.length - 1] = new tC(FC.text.concat(CC.text), FC.length + 1 + CC.length)) : (yC + CC.lines > IC && pC(), yC += CC.lines, kC += CC.length + 1, GC.push(CC))
        }

        function pC() {
          0 != yC && (gC.push(1 == GC.length ? GC[0] : JC.from(GC, kC)), kC = -1, yC = GC.length = 0)
        }
        for (let nC of CC) vC(nC);
        return pC(), 1 == gC.length ? gC[0] : new JC(gC, FC)
      }
    }

    function fC(CC) {
      let FC = -1;
      for (let zC of CC) FC += zC.length + 1;
      return FC
    }

    function UC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let wC = 0, cC = 0, gC = !0; cC < CC.length && wC <= IC; cC++) {
        let yC = CC[cC],
          kC = wC + yC.length;
        kC >= zC && (kC > IC && (yC = yC.slice(0, IC - wC)), wC < zC && (yC = yC.slice(zC - wC)), gC ? (FC[FC.length - 1] += yC, gC = !1) : FC.push(yC)), wC = kC + 1
      }
      return FC
    }

    function SC(CC, FC, zC) {
      return UC(CC, [""], FC, zC)
    }
    iC.empty = new tC([""], 0);
    class PC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = FC, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [CC], this.offsets = [FC > 0 ? 1 : (CC instanceof tC ? CC.text.length : CC.children.length) << 1]
      }
      nextInner(CC, FC) {
        for (this.done = this.lineBreak = !1;;) {
          let zC = this.nodes.length - 1,
            IC = this.nodes[zC],
            wC = this.offsets[zC],
            cC = wC >> 1,
            gC = IC instanceof tC ? IC.text.length : IC.children.length;
          if (cC == (FC > 0 ? gC : 0)) {
            if (0 == zC) return this.done = !0, this.value = "", this;
            FC > 0 && this.offsets[zC - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & wC) == (FC > 0 ? 0 : 1)) {
            if (this.offsets[zC] += FC, 0 == CC) return this.lineBreak = !0, this.value = "\n", this;
            CC--
          } else if (IC instanceof tC) {
            let wC = IC.text[cC + (FC < 0 ? -1 : 0)];
            if (this.offsets[zC] += FC, wC.length > Math.max(0, CC)) return this.value = 0 == CC ? wC : FC > 0 ? wC.slice(CC) : wC.slice(0, wC.length - CC), this;
            CC -= wC.length
          } else {
            let wC = IC.children[cC + (FC < 0 ? -1 : 0)];
            CC > wC.length ? (CC -= wC.length, this.offsets[zC] += FC) : (FC < 0 && this.offsets[zC]--, this.nodes.push(wC), this.offsets.push(FC > 0 ? 1 : (wC instanceof tC ? wC.text.length : wC.children.length) << 1))
          }
        }
      }
      next() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return CC < 0 && (this.nextInner(-CC, -this.dir), CC = this.value.length), this.nextInner(CC, this.dir)
      }
    }
    class WC {
      constructor(CC, FC, zC) {
        this.value = "", this.done = !1, this.cursor = new PC(CC, FC > zC ? -1 : 1), this.pos = FC > zC ? CC.length : 0, this.from = Math.min(FC, zC), this.to = Math.max(FC, zC)
      }
      nextInner(CC, FC) {
        if (FC < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        CC += Math.max(0, FC < 0 ? this.pos - this.to : this.from - this.pos);
        let zC = FC < 0 ? this.pos - this.from : this.to - this.pos;
        CC > zC && (CC = zC), zC -= CC;
        let {
          value: IC
        } = this.cursor.next(CC);
        return this.pos += (IC.length + CC) * FC, this.value = IC.length <= zC ? IC : FC < 0 ? IC.slice(IC.length - zC) : IC.slice(0, zC), this.done = !this.value, this
      }
      next() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return CC < 0 ? CC = Math.max(CC, this.from - this.pos) : CC > 0 && (CC = Math.min(CC, this.to - this.pos)), this.nextInner(CC, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class VC {
      constructor(CC) {
        this.inner = CC, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: FC,
            lineBreak: zC,
            value: IC
          } = this.inner.next(CC);
        return FC && this.afterBreak ? (this.value = "", this.afterBreak = !1) : FC ? (this.done = !0, this.value = "") : zC ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = IC, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (iC.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, PC.prototype[Symbol.iterator] = WC.prototype[Symbol.iterator] = VC.prototype[Symbol.iterator] = function() {
      return this
    });
    class aC {
      constructor(CC, FC, zC, IC) {
        this.from = CC, this.to = FC, this.number = zC, this.text = IC
      }
      get length() {
        return this.to - this.from
      }
    }

    function HC(CC, FC, zC) {
      return [FC = Math.max(0, Math.min(CC.length, FC)), Math.max(FC, Math.min(CC.length, zC))]
    }

    function RC(CC, FC) {
      return kC(CC, FC, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function OC(CC) {
      return CC >= 56320 && CC < 57344
    }

    function bC(CC, FC) {
      let zC = CC.charCodeAt(FC);
      if (!((IC = zC) >= 55296 && IC < 56320) || FC + 1 == CC.length) return zC;
      var IC;
      let wC = CC.charCodeAt(FC + 1);
      return OC(wC) ? wC - 56320 + (zC - 55296 << 10) + 65536 : zC
    }

    function xC(CC) {
      return CC <= 65535 ? String.fromCharCode(CC) : (CC -= 65536, String.fromCharCode(55296 + (CC >> 10), 56320 + (1023 & CC)))
    }

    function ZC(CC) {
      return CC < 65536 ? 1 : 2
    }
    const EC = /\r\n?|\n/;
    var QC = function(CC) {
      return CC[CC.Simple = 0] = "Simple", CC[CC.TrackDel = 1] = "TrackDel", CC[CC.TrackBefore = 2] = "TrackBefore", CC[CC.TrackAfter = 3] = "TrackAfter", CC
    }(QC || (QC = {}));
    class DC {
      constructor(CC) {
        this.sections = CC
      }
      get length() {
        let CC = 0;
        for (let FC = 0; FC < this.sections.length; FC += 2) CC += this.sections[FC];
        return CC
      }
      get newLength() {
        let CC = 0;
        for (let FC = 0; FC < this.sections.length; FC += 2) {
          let zC = this.sections[FC + 1];
          CC += zC < 0 ? this.sections[FC] : zC
        }
        return CC
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(CC) {
        for (let FC = 0, zC = 0, IC = 0; FC < this.sections.length;) {
          let wC = this.sections[FC++],
            cC = this.sections[FC++];
          cC < 0 ? (CC(zC, IC, wC), IC += wC) : IC += cC, zC += wC
        }
      }
      iterChangedRanges(CC) {
        hC(this, CC, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let CC = [];
        for (let FC = 0; FC < this.sections.length;) {
          let zC = this.sections[FC++],
            IC = this.sections[FC++];
          IC < 0 ? CC.push(zC, IC) : CC.push(IC, zC)
        }
        return new DC(CC)
      }
      composeDesc(CC) {
        return this.empty ? CC : CC.empty ? this : BC(this, CC)
      }
      mapDesc(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return CC.empty ? this : TC(this, CC, FC)
      }
      mapPos(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QC.Simple,
          IC = 0,
          wC = 0;
        for (let cC = 0; cC < this.sections.length;) {
          let gC = this.sections[cC++],
            yC = this.sections[cC++],
            kC = IC + gC;
          if (yC < 0) {
            if (kC > CC) return wC + (CC - IC);
            wC += gC
          } else {
            if (zC != QC.Simple && kC >= CC && (zC == QC.TrackDel && IC < CC && kC > CC || zC == QC.TrackBefore && IC < CC || zC == QC.TrackAfter && kC > CC)) return null;
            if (kC > CC || kC == CC && FC < 0 && !gC) return CC == IC || FC < 0 ? wC : wC + yC;
            wC += yC
          }
          IC = kC
        }
        if (CC > IC) throw new RangeError(`Position ${CC} is out of range for changeset of length ${IC}`);
        return wC
      }
      touchesRange(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
        for (let zC = 0, IC = 0; zC < this.sections.length && IC <= FC;) {
          let wC = IC + this.sections[zC++];
          if (this.sections[zC++] >= 0 && IC <= FC && wC >= CC) return !(IC < CC && wC > FC) || "cover";
          IC = wC
        }
        return !1
      }
      toString() {
        let CC = "";
        for (let FC = 0; FC < this.sections.length;) {
          let zC = this.sections[FC++],
            IC = this.sections[FC++];
          CC += (CC ? " " : "") + zC + (IC >= 0 ? ":" + IC : "")
        }
        return CC
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(CC) {
        if (!Array.isArray(CC) || CC.length % 2 || CC.some((CC => "number" != typeof CC))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new DC(CC)
      }
      static create(CC) {
        return new DC(CC)
      }
    }
    class uC extends DC {
      constructor(CC, FC) {
        super(CC), this.inserted = FC
      }
      apply(CC) {
        if (this.length != CC.length) throw new RangeError("Applying change set to a document with the wrong length");
        return hC(this, ((FC, zC, IC, wC, cC) => CC = CC.replace(IC, IC + (zC - FC), cC)), !1), CC
      }
      mapDesc(CC) {
        return TC(this, CC, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(CC) {
        let FC = this.sections.slice(),
          zC = [];
        for (let IC = 0, wC = 0; IC < FC.length; IC += 2) {
          let cC = FC[IC],
            gC = FC[IC + 1];
          if (gC >= 0) {
            FC[IC] = gC, FC[IC + 1] = cC;
            let yC = IC >> 1;
            for (; zC.length < yC;) zC.push(iC.empty);
            zC.push(cC ? CC.slice(wC, wC + cC) : iC.empty)
          }
          wC += cC
        }
        return new uC(FC, zC)
      }
      compose(CC) {
        return this.empty ? CC : CC.empty ? this : BC(this, CC, !0)
      }
      map(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return CC.empty ? this : TC(this, CC, FC, !0)
      }
      iterChanges(CC) {
        hC(this, CC, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return DC.create(this.sections)
      }
      filter(CC) {
        let FC = [],
          zC = [],
          IC = [],
          wC = new XC(this);
        CC: for (let cC = 0, gC = 0;;) {
          let yC = cC == CC.length ? 1e9 : CC[cC++];
          for (; gC < yC || gC == yC && 0 == wC.len;) {
            if (wC.done) break CC;
            let CC = Math.min(wC.len, yC - gC);
            qC(IC, CC, -1);
            let cC = -1 == wC.ins ? -1 : 0 == wC.off ? wC.ins : 0;
            qC(FC, CC, cC), cC > 0 && dC(zC, FC, wC.text), wC.forward(CC), gC += CC
          }
          let kC = CC[cC++];
          for (; gC < kC;) {
            if (wC.done) break CC;
            let CC = Math.min(wC.len, kC - gC);
            qC(FC, CC, -1), qC(IC, CC, -1 == wC.ins ? -1 : 0 == wC.off ? wC.ins : 0), wC.forward(CC), gC += CC
          }
        }
        return {
          changes: new uC(FC, zC),
          filtered: DC.create(IC)
        }
      }
      toJSON() {
        let CC = [];
        for (let FC = 0; FC < this.sections.length; FC += 2) {
          let zC = this.sections[FC],
            IC = this.sections[FC + 1];
          IC < 0 ? CC.push(zC) : 0 == IC ? CC.push([zC]) : CC.push([zC].concat(this.inserted[FC >> 1].toJSON()))
        }
        return CC
      }
      static of (CC, FC, zC) {
        let IC = [],
          wC = [],
          cC = 0,
          gC = null;

        function yC() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !IC.length) return;
          cC < FC && qC(IC, FC - cC, -1);
          let CC = new uC(IC, wC);
          gC = gC ? gC.compose(CC.map(gC)) : CC, IC = [], wC = [], cC = 0
        }
        return function CC(kC) {
          if (Array.isArray(kC))
            for (let FC of kC) CC(FC);
          else if (kC instanceof uC) {
            if (kC.length != FC) throw new RangeError(`Mismatched change set length (got ${kC.length}, expected ${FC})`);
            yC(), gC = gC ? gC.compose(kC.map(gC)) : kC
          } else {
            let {
              from: CC,
              to: gC = CC,
              insert: GC
            } = kC;
            if (CC > gC || CC < 0 || gC > FC) throw new RangeError(`Invalid change range ${CC} to ${gC} (in doc of length ${FC})`);
            let vC = GC ? "string" == typeof GC ? iC.of(GC.split(zC || EC)) : GC : iC.empty,
              pC = vC.length;
            if (CC == gC && 0 == pC) return;
            CC < cC && yC(), CC > cC && qC(IC, CC - cC, -1), qC(IC, gC - CC, pC), dC(wC, IC, vC), cC = gC
          }
        }(CC), yC(!gC), gC
      }
      static empty(CC) {
        return new uC(CC ? [CC, -1] : [], [])
      }
      static fromJSON(CC) {
        if (!Array.isArray(CC)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let FC = [],
          zC = [];
        for (let IC = 0; IC < CC.length; IC++) {
          let wC = CC[IC];
          if ("number" == typeof wC) FC.push(wC, -1);
          else {
            if (!Array.isArray(wC) || "number" != typeof wC[0] || wC.some(((CC, FC) => FC && "string" != typeof CC))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == wC.length) FC.push(wC[0], 0);
            else {
              for (; zC.length < IC;) zC.push(iC.empty);
              zC[IC] = iC.of(wC.slice(1)), FC.push(wC[0], zC[IC].length)
            }
          }
        }
        return new uC(FC, zC)
      }
      static createSet(CC, FC) {
        return new uC(CC, FC)
      }
    }

    function qC(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == FC && zC <= 0) return;
      let wC = CC.length - 2;
      wC >= 0 && zC <= 0 && zC == CC[wC + 1] ? CC[wC] += FC : wC >= 0 && 0 == FC && 0 == CC[wC] ? CC[wC + 1] += zC : IC ? (CC[wC] += FC, CC[wC + 1] += zC) : CC.push(FC, zC)
    }

    function dC(CC, FC, zC) {
      if (0 == zC.length) return;
      let IC = FC.length - 2 >> 1;
      if (IC < CC.length) CC[CC.length - 1] = CC[CC.length - 1].append(zC);
      else {
        for (; CC.length < IC;) CC.push(iC.empty);
        CC.push(zC)
      }
    }

    function hC(CC, FC, zC) {
      let IC = CC.inserted;
      for (let wC = 0, cC = 0, gC = 0; gC < CC.sections.length;) {
        let yC = CC.sections[gC++],
          kC = CC.sections[gC++];
        if (kC < 0) wC += yC, cC += yC;
        else {
          let GC = wC,
            vC = cC,
            pC = iC.empty;
          for (; GC += yC, vC += kC, kC && IC && (pC = pC.append(IC[gC - 2 >> 1])), !(zC || gC == CC.sections.length || CC.sections[gC + 1] < 0);) yC = CC.sections[gC++], kC = CC.sections[gC++];
          FC(wC, GC, cC, vC, pC), wC = GC, cC = vC
        }
      }
    }

    function TC(CC, FC, zC) {
      let IC = [],
        wC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        cC = new XC(CC),
        gC = new XC(FC),
        yC = 0;
      for (let kC = -1;;) {
        if (++yC > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (cC.done && gC.len || gC.done && cC.len) throw new Error("Mismatched change set lengths");
        if (-1 == cC.ins && -1 == gC.ins) {
          let CC = Math.min(cC.len, gC.len);
          qC(IC, CC, -1), cC.forward(CC), gC.forward(CC)
        } else if (gC.ins >= 0 && (cC.ins < 0 || kC == cC.i || 0 == cC.off && (gC.len < cC.len || gC.len == cC.len && !zC))) {
          let CC = gC.len;
          for (qC(IC, gC.ins, -1); CC;) {
            if (++yC > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let FC = Math.min(cC.len, CC);
            cC.ins >= 0 && kC < cC.i && cC.len <= FC && (qC(IC, 0, cC.ins), wC && dC(wC, IC, cC.text), kC = cC.i), cC.forward(FC), CC -= FC
          }
          gC.next()
        } else {
          if (!(cC.ins >= 0)) {
            if (cC.done && gC.done) return wC ? uC.createSet(IC, wC) : DC.create(IC);
            throw new Error("Mismatched change set lengths")
          } {
            let CC = 0,
              FC = cC.len;
            for (; FC;) {
              if (++yC > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == gC.ins) {
                let zC = Math.min(FC, gC.len);
                CC += zC, FC -= zC, gC.forward(zC)
              } else {
                if (!(0 == gC.ins && gC.len < FC)) break;
                FC -= gC.len, gC.next()
              }
            }
            qC(IC, CC, kC < cC.i ? cC.ins : 0), wC && kC < cC.i && dC(wC, IC, cC.text), kC = cC.i, cC.forward(cC.len - FC)
          }
        }
      }
    }

    function BC(CC, FC) {
      let zC = [],
        IC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        wC = new XC(CC),
        cC = new XC(FC),
        gC = 0;
      for (let yC = !1;;) {
        if (++gC > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (wC.done && cC.done) return IC ? uC.createSet(zC, IC) : DC.create(zC);
        if (0 == wC.ins) qC(zC, wC.len, 0, yC), wC.next();
        else if (0 != cC.len || cC.done) {
          if (wC.done || cC.done) throw new Error("Mismatched change set lengths");
          {
            let CC = Math.min(wC.len2, cC.len),
              FC = zC.length;
            if (-1 == wC.ins) {
              let FC = -1 == cC.ins ? -1 : cC.off ? 0 : cC.ins;
              qC(zC, CC, FC, yC), IC && FC && dC(IC, zC, cC.text)
            } else - 1 == cC.ins ? (qC(zC, wC.off ? 0 : wC.len, CC, yC), IC && dC(IC, zC, wC.textBit(CC))) : (qC(zC, wC.off ? 0 : wC.len, cC.off ? 0 : cC.ins, yC), IC && !cC.off && dC(IC, zC, cC.text));
            yC = (wC.ins > CC || cC.ins >= 0 && cC.len > CC) && (yC || zC.length > FC), wC.forward2(CC), cC.forward(CC)
          }
        } else qC(zC, 0, cC.ins, yC), IC && dC(IC, zC, cC.text), cC.next()
      }
    }
    class XC {
      constructor(CC) {
        this.set = CC, this.i = 0, this.next()
      }
      next() {
        let {
          sections: CC
        } = this.set;
        this.i < CC.length ? (this.len = CC[this.i++], this.ins = CC[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: CC
        } = this.set, FC = this.i - 2 >> 1;
        return FC >= CC.length ? iC.empty : CC[FC]
      }
      textBit(CC) {
        let {
          inserted: FC
        } = this.set, zC = this.i - 2 >> 1;
        return zC >= FC.length && !CC ? iC.empty : FC[zC].slice(this.off, null == CC ? void 0 : this.off + CC)
      }
      forward(CC) {
        CC == this.len ? this.next() : (this.len -= CC, this.off += CC)
      }
      forward2(CC) {
        -1 == this.ins ? this.forward(CC) : CC == this.ins ? this.next() : (this.ins -= CC, this.off += CC)
      }
    }
    class mC {
      constructor(CC, FC, zC) {
        this.from = CC, this.to = FC, this.flags = zC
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
        let CC = 7 & this.flags;
        return 7 == CC ? null : CC
      }
      get goalColumn() {
        let CC = this.flags >> 6;
        return 16777215 == CC ? void 0 : CC
      }
      map(CC) {
        let FC, zC, IC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? FC = zC = CC.mapPos(this.from, IC) : (FC = CC.mapPos(this.from, 1), zC = CC.mapPos(this.to, -1)), FC == this.from && zC == this.to ? this : new mC(FC, zC, this.flags)
      }
      extend(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC,
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (CC <= this.anchor && FC >= this.anchor) return LC.range(CC, FC, void 0, void 0, zC);
        let IC = Math.abs(CC - this.anchor) > Math.abs(FC - this.anchor) ? CC : FC;
        return LC.range(this.anchor, IC, void 0, void 0, zC)
      }
      eq(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == CC.anchor && this.head == CC.head && this.goalColumn == CC.goalColumn && (!FC || !this.empty || this.assoc == CC.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(CC) {
        if (!CC || "number" != typeof CC.anchor || "number" != typeof CC.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return LC.range(CC.anchor, CC.head)
      }
      static create(CC, FC, zC) {
        return new mC(CC, FC, zC)
      }
    }
    class LC {
      constructor(CC, FC) {
        this.Tn = CC, this.mainIndex = FC
      }
      map(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return CC.empty ? this : LC.create(this.Tn.map((zC => zC.map(CC, FC))), this.mainIndex)
      }
      eq(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.Tn.length != CC.Tn.length || this.mainIndex != CC.mainIndex) return !1;
        for (let zC = 0; zC < this.Tn.length; zC++)
          if (!this.Tn[zC].eq(CC.Tn[zC], FC)) return !1;
        return !0
      }
      get main() {
        return this.Tn[this.mainIndex]
      }
      asSingle() {
        return 1 == this.Tn.length ? this : new LC([this.main], 0)
      }
      addRange(CC) {
        let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return LC.create([CC].concat(this.Tn), FC ? 0 : this.mainIndex + 1)
      }
      replaceRange(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          zC = this.Tn.slice();
        return zC[FC] = CC, LC.create(zC, this.mainIndex)
      }
      toJSON() {
        return {
          Tn: this.Tn.map((CC => CC.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(CC) {
        if (!CC || !Array.isArray(CC.Tn) || "number" != typeof CC.main || CC.main >= CC.Tn.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new LC(CC.Tn.map((CC => mC.fromJSON(CC))), CC.main)
      }
      static single(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
        return new LC([LC.range(CC, FC)], 0)
      }
      static create(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == CC.length) throw new RangeError("A selection needs at least one range");
        for (let zC = 0, IC = 0; IC < CC.length; IC++) {
          let wC = CC[IC];
          if (wC.empty ? wC.from <= zC : wC.from < zC) return LC.normalized(CC.slice(), FC);
          zC = wC.to
        }
        return new LC(CC, FC)
      }
      static cursor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          zC = arguments.length > 2 ? arguments[2] : void 0,
          IC = arguments.length > 3 ? arguments[3] : void 0;
        return mC.create(CC, CC, (0 == FC ? 0 : FC < 0 ? 8 : 16) | (null == zC ? 7 : Math.min(6, zC)) | (null !== IC && void 0 !== IC ? IC : 16777215) << 6)
      }
      static range(CC, FC, zC, IC, wC) {
        let cC = (null !== zC && void 0 !== zC ? zC : 16777215) << 6 | (null == IC ? 7 : Math.min(6, IC));
        return wC || CC == FC || (wC = FC < CC ? 1 : -1), FC < CC ? mC.create(FC, CC, 48 | cC) : mC.create(CC, FC, (wC ? wC < 0 ? 8 : 16 : 0) | cC)
      }
      static normalized(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          zC = CC[FC];
        CC.sort(((CC, FC) => CC.from - FC.from)), FC = CC.indexOf(zC);
        for (let IC = 1; IC < CC.length; IC++) {
          let zC = CC[IC],
            wC = CC[IC - 1];
          if (zC.empty ? zC.from <= wC.to : zC.from < wC.to) {
            let cC = wC.from,
              gC = Math.max(zC.to, wC.to);
            IC <= FC && FC--, CC.splice(--IC, 2, zC.anchor > zC.head ? LC.range(gC, cC) : LC.range(cC, gC))
          }
        }
        return new LC(CC, FC)
      }
    }

    function lC(CC, FC) {
      for (let zC of CC.Tn)
        if (zC.to > FC) throw new RangeError("Selection points outside of document")
    }
    let eC = 0;
    class sC {
      constructor(CC, FC, zC, IC, wC) {
        this.combine = CC, this.compareInput = FC, this.compare = zC, this.isStatic = IC, this.id = eC++, this.default = CC([]), this.extensions = "function" == typeof wC ? wC(this) : wC
      }
      get reader() {
        return this
      }
      static define() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new sC(CC.combine || (CC => CC), CC.compareInput || ((CC, FC) => CC === FC), CC.compare || (CC.combine ? (CC, FC) => CC === FC : jC), !!CC.static, CC.enables)
      }
      of(CC) {
        return new KC([], this, 0, CC)
      }
      compute(CC, FC) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new KC(CC, this, 1, FC)
      }
      computeN(CC, FC) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new KC(CC, this, 2, FC)
      }
      from(CC, FC) {
        return FC || (FC = CC => CC), this.compute([CC], (zC => FC(zC.field(CC))))
      }
    }

    function jC(CC, FC) {
      return CC == FC || CC.length == FC.length && CC.every(((CC, zC) => CC === FC[zC]))
    }
    class KC {
      constructor(CC, FC, zC, IC) {
        this.dependencies = CC, this.facet = FC, this.type = zC, this.value = IC, this.id = eC++
      }
      dynamicSlot(CC) {
        var FC;
        let zC = this.value,
          IC = this.facet.compareInput,
          wC = this.id,
          cC = CC[wC] >> 1,
          gC = 2 == this.type,
          yC = !1,
          kC = !1,
          GC = [];
        for (let vC of this.dependencies) "doc" == vC ? yC = !0 : "selection" == vC ? kC = !0 : 0 == (1 & (null !== (FC = CC[vC.id]) && void 0 !== FC ? FC : 1)) && GC.push(CC[vC.id]);
        return {
          create: CC => (CC.values[cC] = zC(CC), 1),
          update(CC, FC) {
            if (yC && FC.docChanged || kC && (FC.docChanged || FC.selection) || rC(CC, GC)) {
              let FC = zC(CC);
              if (gC ? !YC(FC, CC.values[cC], IC) : !IC(FC, CC.values[cC])) return CC.values[cC] = FC, 1
            }
            return 0
          },
          reconfigure: (CC, FC) => {
            let yC, kC = FC.config.address[wC];
            if (null != kC) {
              let wC = MF(FC, kC);
              if (this.dependencies.every((zC => zC instanceof sC ? FC.facet(zC) === CC.facet(zC) : !(zC instanceof CF) || FC.field(zC, !1) == CC.field(zC, !1))) || (gC ? YC(yC = zC(CC), wC, IC) : IC(yC = zC(CC), wC))) return CC.values[cC] = wC, 0
            } else yC = zC(CC);
            return CC.values[cC] = yC, 1
          }
        }
      }
    }

    function YC(CC, FC, zC) {
      if (CC.length != FC.length) return !1;
      for (let IC = 0; IC < CC.length; IC++)
        if (!zC(CC[IC], FC[IC])) return !1;
      return !0
    }

    function rC(CC, FC) {
      let zC = !1;
      for (let IC of FC) 1 & nF(CC, IC) && (zC = !0);
      return zC
    }

    function AC(CC, FC, zC) {
      let IC = zC.map((FC => CC[FC.id])),
        wC = zC.map((CC => CC.type)),
        cC = IC.filter((CC => !(1 & CC))),
        gC = CC[FC.id] >> 1;

      function yC(CC) {
        let zC = [];
        for (let FC = 0; FC < IC.length; FC++) {
          let cC = MF(CC, IC[FC]);
          if (2 == wC[FC])
            for (let CC of cC) zC.push(CC);
          else zC.push(cC)
        }
        return FC.combine(zC)
      }
      return {
        create(CC) {
          for (let FC of IC) nF(CC, FC);
          return CC.values[gC] = yC(CC), 1
        },
        update(CC, zC) {
          if (!rC(CC, cC)) return 0;
          let IC = yC(CC);
          return FC.compare(IC, CC.values[gC]) ? 0 : (CC.values[gC] = IC, 1)
        },
        reconfigure(CC, wC) {
          let cC = rC(CC, IC),
            kC = wC.config.facets[FC.id],
            GC = wC.facet(FC);
          if (kC && !cC && jC(zC, kC)) return CC.values[gC] = GC, 0;
          let vC = yC(CC);
          return FC.compare(vC, GC) ? (CC.values[gC] = GC, 0) : (CC.values[gC] = vC, 1)
        }
      }
    }
    const oC = sC.define({
      static: !0
    });
    class CF {
      constructor(CC, FC, zC, IC, wC) {
        this.id = CC, this.createF = FC, this.updateF = zC, this.compareF = IC, this.spec = wC, this.provides = void 0
      }
      static define(CC) {
        let FC = new CF(eC++, CC.create, CC.update, CC.compare || ((CC, FC) => CC === FC), CC);
        return CC.provide && (FC.provides = CC.provide(FC)), FC
      }
      create(CC) {
        let FC = CC.facet(oC).find((CC => CC.field == this));
        return ((null === FC || void 0 === FC ? void 0 : FC.create) || this.createF)(CC)
      }
      slot(CC) {
        let FC = CC[this.id] >> 1;
        return {
          create: CC => (CC.values[FC] = this.create(CC), 1),
          update: (CC, zC) => {
            let IC = CC.values[FC],
              wC = this.updateF(IC, zC);
            return this.compareF(IC, wC) ? 0 : (CC.values[FC] = wC, 1)
          },
          reconfigure: (CC, zC) => {
            let IC, wC = CC.facet(oC),
              cC = zC.facet(oC);
            return (IC = wC.find((CC => CC.field == this))) && IC != cC.find((CC => CC.field == this)) ? (CC.values[FC] = IC.create(CC), 1) : null != zC.config.address[this.id] ? (CC.values[FC] = zC.field(this), 0) : (CC.values[FC] = this.create(CC), 1)
          }
        }
      }
      init(CC) {
        return [this, oC.of({
          field: this,
          create: CC
        })]
      }
      get extension() {
        return this
      }
    }
    const FF = 4,
      zF = 3,
      IF = 2,
      wF = 1;

    function cF(CC) {
      return FC => new yF(FC, CC)
    }
    const gF = {
      highest: cF(0),
      high: cF(wF),
      default: cF(IF),
      low: cF(zF),
      lowest: cF(FF)
    };
    class yF {
      constructor(CC, FC) {
        this.inner = CC, this.prec = FC
      }
    }
    class kF {
      of(CC) {
        return new GF(this, CC)
      }
      reconfigure(CC) {
        return kF.reconfigure.of({
          compartment: this,
          extension: CC
        })
      }
      get(CC) {
        return CC.config.compartments.get(this)
      }
    }
    class GF {
      constructor(CC, FC) {
        this.compartment = CC, this.inner = FC
      }
    }
    class vF {
      constructor(CC, FC, zC, IC, wC, cC) {
        for (this.base = CC, this.compartments = FC, this.dynamicSlots = zC, this.address = IC, this.staticValues = wC, this.facets = cC, this.statusTemplate = []; this.statusTemplate.length < zC.length;) this.statusTemplate.push(0)
      }
      staticFacet(CC) {
        let FC = this.address[CC.id];
        return null == FC ? CC.default : this.staticValues[FC >> 1]
      }
      static resolve(CC, FC, zC) {
        let IC = [],
          wC = Object.create(null),
          cC = new Map;
        for (let pC of pF(CC, FC, cC)) pC instanceof CF ? IC.push(pC) : (wC[pC.facet.id] || (wC[pC.facet.id] = [])).push(pC);
        let gC = Object.create(null),
          yC = [],
          kC = [];
        for (let pC of IC) gC[pC.id] = kC.length << 1, kC.push((CC => pC.slot(CC)));
        let GC = null === zC || void 0 === zC ? void 0 : zC.config.facets;
        for (let pC in wC) {
          let CC = wC[pC],
            FC = CC[0].facet,
            IC = GC && GC[pC] || [];
          if (CC.every((CC => 0 == CC.type)))
            if (gC[FC.id] = yC.length << 1 | 1, jC(IC, CC)) yC.push(zC.facet(FC));
            else {
              let IC = FC.combine(CC.map((CC => CC.value)));
              yC.push(zC && FC.compare(IC, zC.facet(FC)) ? zC.facet(FC) : IC)
            }
          else {
            for (let FC of CC) 0 == FC.type ? (gC[FC.id] = yC.length << 1 | 1, yC.push(FC.value)) : (gC[FC.id] = kC.length << 1, kC.push((CC => FC.dynamicSlot(CC))));
            gC[FC.id] = kC.length << 1, kC.push((zC => AC(zC, FC, CC)))
          }
        }
        let vC = kC.map((CC => CC(gC)));
        return new vF(CC, cC, vC, gC, yC, wC)
      }
    }

    function pF(CC, FC, zC) {
      let IC = [
          [],
          [],
          [],
          [],
          []
        ],
        wC = new Map;
      return function CC(cC, gC) {
        let yC = wC.get(cC);
        if (null != yC) {
          if (yC <= gC) return;
          let CC = IC[yC].indexOf(cC);
          CC > -1 && IC[yC].splice(CC, 1), cC instanceof GF && zC.delete(cC.compartment)
        }
        if (wC.set(cC, gC), Array.isArray(cC))
          for (let FC of cC) CC(FC, gC);
        else if (cC instanceof GF) {
          if (zC.has(cC.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
          let IC = FC.get(cC.compartment) || cC.inner;
          zC.set(cC.compartment, IC), CC(IC, gC)
        } else if (cC instanceof yF) CC(cC.inner, cC.prec);
        else if (cC instanceof CF) IC[gC].push(cC), cC.provides && CC(cC.provides, gC);
        else if (cC instanceof KC) IC[gC].push(cC), cC.facet.extensions && CC(cC.facet.extensions, IF);
        else {
          let FC = cC.extension;
          if (!FC) throw new Error(`Unrecognized extension value in extension set (${cC}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
          CC(FC, gC)
        }
      }(CC, IF), IC.reduce(((CC, FC) => CC.concat(FC)))
    }

    function nF(CC, FC) {
      if (1 & FC) return 2;
      let zC = FC >> 1,
        IC = CC.status[zC];
      if (4 == IC) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & IC) return IC;
      CC.status[zC] = 4;
      let wC = CC.computeSlot(CC, CC.config.dynamicSlots[zC]);
      return CC.status[zC] = 2 | wC
    }

    function MF(CC, FC) {
      return 1 & FC ? CC.config.staticValues[FC >> 1] : CC.values[FC >> 1]
    }
    const NF = sC.define(),
      iF = sC.define({
        combine: CC => CC.some((CC => CC)),
        static: !0
      }),
      tF = sC.define({
        combine: CC => CC.length ? CC[0] : void 0,
        static: !0
      }),
      JF = sC.define(),
      fF = sC.define(),
      UF = sC.define(),
      SF = sC.define({
        combine: CC => !!CC.length && CC[0]
      });
    class PF {
      constructor(CC, FC) {
        this.type = CC, this.value = FC
      }
      static define() {
        return new WF
      }
    }
    class WF {
      of(CC) {
        return new PF(this, CC)
      }
    }
    class VF {
      constructor(CC) {
        this.map = CC
      }
      of(CC) {
        return new aF(this, CC)
      }
    }
    class aF {
      constructor(CC, FC) {
        this.type = CC, this.value = FC
      }
      map(CC) {
        let FC = this.type.map(this.value, CC);
        return void 0 === FC ? void 0 : FC == this.value ? this : new aF(this.type, FC)
      }
      is(CC) {
        return this.type == CC
      }
      static define() {
        return new VF((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (CC => CC))
      }
      static mapEffects(CC, FC) {
        if (!CC.length) return CC;
        let zC = [];
        for (let IC of CC) {
          let CC = IC.map(FC);
          CC && zC.push(CC)
        }
        return zC
      }
    }
    aF.reconfigure = aF.define(), aF.appendConfig = aF.define();
    class HF {
      constructor(CC, FC, zC, IC, wC, cC) {
        this.startState = CC, this.changes = FC, this.selection = zC, this.effects = IC, this.annotations = wC, this.scrollIntoView = cC, this._doc = null, this._state = null, zC && lC(zC, FC.newLength), wC.some((CC => CC.type == HF.time)) || (this.annotations = wC.concat(HF.time.of(Date.now())))
      }
      static create(CC, FC, zC, IC, wC, cC) {
        return new HF(CC, FC, zC, IC, wC, cC)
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
      annotation(CC) {
        for (let FC of this.annotations)
          if (FC.type == CC) return FC.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(CC) {
        let FC = this.annotation(HF.userEvent);
        return !(!FC || !(FC == CC || FC.length > CC.length && FC.slice(0, CC.length) == CC && "." == FC[CC.length]))
      }
    }

    function RF(CC, FC) {
      let zC = [];
      for (let IC = 0, wC = 0;;) {
        let cC, gC;
        if (IC < CC.length && (wC == FC.length || FC[wC] >= CC[IC])) cC = CC[IC++], gC = CC[IC++];
        else {
          if (!(wC < FC.length)) return zC;
          cC = FC[wC++], gC = FC[wC++]
        }!zC.length || zC[zC.length - 1] < cC ? zC.push(cC, gC) : zC[zC.length - 1] < gC && (zC[zC.length - 1] = gC)
      }
    }

    function OF(CC, FC, zC) {
      var IC;
      let wC, cC, gC;
      return zC ? (wC = FC.changes, cC = uC.empty(FC.changes.length), gC = CC.changes.compose(FC.changes)) : (wC = FC.changes.map(CC.changes), cC = CC.changes.mapDesc(FC.changes, !0), gC = CC.changes.compose(wC)), {
        changes: gC,
        selection: FC.selection ? FC.selection.map(cC) : null === (IC = CC.selection) || void 0 === IC ? void 0 : IC.map(wC),
        effects: aF.mapEffects(CC.effects, wC).concat(aF.mapEffects(FC.effects, cC)),
        annotations: CC.annotations.length ? CC.annotations.concat(FC.annotations) : FC.annotations,
        scrollIntoView: CC.scrollIntoView || FC.scrollIntoView
      }
    }

    function bF(CC, FC, zC) {
      let IC = FC.selection,
        wC = DF(FC.annotations);
      return FC.userEvent && (wC = wC.concat(HF.userEvent.of(FC.userEvent))), {
        changes: FC.changes instanceof uC ? FC.changes : uC.of(FC.changes || [], zC, CC.facet(tF)),
        selection: IC && (IC instanceof LC ? IC : LC.single(IC.anchor, IC.head)),
        effects: DF(FC.effects),
        annotations: wC,
        scrollIntoView: !!FC.scrollIntoView
      }
    }

    function xF(CC, FC, zC) {
      let IC = bF(CC, FC.length ? FC[0] : {}, CC.doc.length);
      FC.length && !1 === FC[0].filter && (zC = !1);
      for (let cC = 1; cC < FC.length; cC++) {
        !1 === FC[cC].filter && (zC = !1);
        let wC = !!FC[cC].sequential;
        IC = OF(IC, bF(CC, FC[cC], wC ? IC.changes.newLength : CC.doc.length), wC)
      }
      let wC = HF.create(CC, IC.changes, IC.selection, IC.effects, IC.annotations, IC.scrollIntoView);
      return EF(zC ? ZF(wC) : wC)
    }

    function ZF(CC) {
      let FC = CC.startState,
        zC = !0;
      for (let wC of FC.facet(JF)) {
        let FC = wC(CC);
        if (!1 === FC) {
          zC = !1;
          break
        }
        Array.isArray(FC) && (zC = !0 === zC ? FC : RF(zC, FC))
      }
      if (!0 !== zC) {
        let IC, wC;
        if (!1 === zC) wC = CC.changes.invertedDesc, IC = uC.empty(FC.doc.length);
        else {
          let FC = CC.changes.filter(zC);
          IC = FC.changes, wC = FC.filtered.mapDesc(FC.changes).invertedDesc
        }
        CC = HF.create(FC, IC, CC.selection && CC.selection.map(wC), aF.mapEffects(CC.effects, wC), CC.annotations, CC.scrollIntoView)
      }
      let IC = FC.facet(fF);
      for (let wC = IC.length - 1; wC >= 0; wC--) {
        let zC = IC[wC](CC);
        CC = zC instanceof HF ? zC : Array.isArray(zC) && 1 == zC.length && zC[0] instanceof HF ? zC[0] : xF(FC, DF(zC), !1)
      }
      return CC
    }

    function EF(CC) {
      let FC = CC.startState,
        zC = FC.facet(UF),
        IC = CC;
      for (let wC = zC.length - 1; wC >= 0; wC--) {
        let cC = zC[wC](CC);
        cC && Object.keys(cC).length && (IC = OF(IC, bF(FC, cC, CC.changes.newLength), !0))
      }
      return IC == CC ? CC : HF.create(FC, CC.changes, CC.selection, IC.effects, IC.annotations, IC.scrollIntoView)
    }
    HF.time = PF.define(), HF.userEvent = PF.define(), HF.addToHistory = PF.define(), HF.remote = PF.define();
    const QF = [];

    function DF(CC) {
      return null == CC ? QF : Array.isArray(CC) ? CC : [CC]
    }
    var uF = function(CC) {
      return CC[CC.Word = 0] = "Word", CC[CC.Space = 1] = "Space", CC[CC.Other = 2] = "Other", CC
    }(uF || (uF = {}));
    const qF = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let dF;
    try {
      dF = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (kz) {}

    function hF(CC) {
      if (dF) return dF.test(CC);
      for (let FC = 0; FC < CC.length; FC++) {
        let zC = CC[FC];
        if (/\w/.test(zC) || zC > "\x80" && (zC.toUpperCase() != zC.toLowerCase() || qF.test(zC))) return !0
      }
      return !1
    }
    class TF {
      constructor(CC, FC, zC, IC, wC, cC) {
        this.config = CC, this.doc = FC, this.selection = zC, this.values = IC, this.status = CC.statusTemplate.slice(), this.computeSlot = wC, cC && (cC._state = this);
        for (let gC = 0; gC < this.config.dynamicSlots.length; gC++) nF(this, gC << 1);
        this.computeSlot = null
      }
      field(CC) {
        let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          zC = this.config.address[CC.id];
        if (null != zC) return nF(this, zC), MF(this, zC);
        if (FC) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
        return xF(this, FC, !0)
      }
      applyTransaction(CC) {
        let FC, zC = this.config,
          {
            base: IC,
            compartments: wC
          } = zC;
        for (let gC of CC.effects) gC.is(kF.reconfigure) ? (zC && (wC = new Map, zC.compartments.forEach(((CC, FC) => wC.set(FC, CC))), zC = null), wC.set(gC.value.compartment, gC.value.extension)) : gC.is(aF.reconfigure) ? (zC = null, IC = gC.value) : gC.is(aF.appendConfig) && (zC = null, IC = DF(IC).concat(gC.value));
        if (zC) FC = CC.startState.values.slice();
        else {
          zC = vF.resolve(IC, wC, this), FC = new TF(zC, this.doc, this.selection, zC.dynamicSlots.map((() => null)), ((CC, FC) => FC.reconfigure(CC, this)), null).values
        }
        let cC = CC.startState.facet(iF) ? CC.newSelection : CC.newSelection.asSingle();
        new TF(zC, CC.newDoc, cC, FC, ((FC, zC) => zC.update(FC, CC)), CC)
      }
      replaceSelection(CC) {
        return "string" == typeof CC && (CC = this.toText(CC)), this.changeByRange((FC => ({
          changes: {
            from: FC.from,
            to: FC.to,
            insert: CC
          },
          range: LC.cursor(FC.from + CC.length)
        })))
      }
      changeByRange(CC) {
        let FC = this.selection,
          zC = CC(FC.Tn[0]),
          IC = this.changes(zC.changes),
          wC = [zC.range],
          cC = DF(zC.effects);
        for (let gC = 1; gC < FC.Tn.length; gC++) {
          let zC = CC(FC.Tn[gC]),
            yC = this.changes(zC.changes),
            kC = yC.map(IC);
          for (let CC = 0; CC < gC; CC++) wC[CC] = wC[CC].map(kC);
          let GC = IC.mapDesc(yC, !0);
          wC.push(zC.range.map(GC)), IC = IC.compose(kC), cC = aF.mapEffects(cC, kC).concat(aF.mapEffects(DF(zC.effects), GC))
        }
        return {
          changes: IC,
          selection: LC.create(wC, FC.mainIndex),
          effects: cC
        }
      }
      changes() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return CC instanceof uC ? CC : uC.of(CC, this.doc.length, this.facet(TF.lineSeparator))
      }
      toText(CC) {
        return iC.of(CC.split(this.facet(TF.lineSeparator) || EC))
      }
      sliceDoc() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(CC, FC, this.lineBreak)
      }
      facet(CC) {
        let FC = this.config.address[CC.id];
        return null == FC ? CC.default : (nF(this, FC), MF(this, FC))
      }
      toJSON(CC) {
        let FC = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (CC)
          for (let zC in CC) {
            let IC = CC[zC];
            IC instanceof CF && null != this.config.address[IC.id] && (FC[zC] = IC.spec.toJSON(this.field(CC[zC]), this))
          }
        return FC
      }
      static fromJSON(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          zC = arguments.length > 2 ? arguments[2] : void 0;
        if (!CC || "string" != typeof CC.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let IC = [];
        if (zC)
          for (let wC in zC)
            if (Object.prototype.hasOwnProperty.call(CC, wC)) {
              let FC = zC[wC],
                cC = CC[wC];
              IC.push(FC.init((CC => FC.spec.fromJSON(cC, CC))))
            } return TF.create({
          doc: CC.doc,
          selection: LC.fromJSON(CC.selection),
          extensions: FC.extensions ? IC.concat([FC.extensions]) : IC
        })
      }
      static create() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          FC = vF.resolve(CC.extensions || [], new Map),
          zC = CC.doc instanceof iC ? CC.doc : iC.of((CC.doc || "").split(FC.staticFacet(TF.lineSeparator) || EC)),
          IC = CC.selection ? CC.selection instanceof LC ? CC.selection : LC.single(CC.selection.anchor, CC.selection.head) : LC.single(0);
        return lC(IC, zC.length), FC.staticFacet(iF) || (IC = IC.asSingle()), new TF(FC, zC, IC, FC.dynamicSlots.map((() => null)), ((CC, FC) => FC.create(CC)), null)
      }
      get tabSize() {
        return this.facet(TF.tabSize)
      }
      get lineBreak() {
        return this.facet(TF.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(SF)
      }
      phrase(CC) {
        for (var FC = arguments.length, zC = new Array(FC > 1 ? FC - 1 : 0), IC = 1; IC < FC; IC++) zC[IC - 1] = arguments[IC];
        for (let wC of this.facet(TF.phrases))
          if (Object.prototype.hasOwnProperty.call(wC, CC)) {
            CC = wC[CC];
            break
          } return zC.length && (CC = CC.replace(/\$(\$|\d*)/g, ((CC, FC) => {
          if ("$" == FC) return "$";
          let IC = +(FC || 1);
          return !IC || IC > zC.length ? CC : zC[IC - 1]
        }))), CC
      }
      languageDataAt(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          IC = [];
        for (let wC of this.facet(NF))
          for (let cC of wC(this, FC, zC)) Object.prototype.hasOwnProperty.call(cC, CC) && IC.push(cC[CC]);
        return IC
      }
      charCategorizer(CC) {
        let FC = this.languageDataAt("wordChars", CC);
        return zC = FC.length ? FC[0] : "", CC => {
          if (!/\S/.test(CC)) return uF.Space;
          if (hF(CC)) return uF.Word;
          for (let FC = 0; FC < zC.length; FC++)
            if (CC.indexOf(zC[FC]) > -1) return uF.Word;
          return uF.Other
        };
        var zC
      }
      wordAt(CC) {
        let {
          text: FC,
          from: zC,
          length: IC
        } = this.doc.lineAt(CC), wC = this.charCategorizer(CC), cC = CC - zC, gC = CC - zC;
        for (; cC > 0;) {
          let CC = RC(FC, cC, !1);
          if (wC(FC.slice(CC, cC)) != uF.Word) break;
          cC = CC
        }
        for (; gC < IC;) {
          let CC = RC(FC, gC);
          if (wC(FC.slice(gC, CC)) != uF.Word) break;
          gC = CC
        }
        return cC == gC ? null : LC.range(cC + zC, gC + zC)
      }
    }

    function BF(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        IC = {};
      for (let wC of CC)
        for (let CC of Object.keys(wC)) {
          let FC = wC[CC],
            cC = IC[CC];
          if (void 0 === cC) IC[CC] = FC;
          else if (cC === FC || void 0 === FC);
          else {
            if (!Object.hasOwnProperty.call(zC, CC)) throw new Error("Config merge conflict for field " + CC);
            IC[CC] = zC[CC](cC, FC)
          }
        }
      for (let wC in FC) void 0 === IC[wC] && (IC[wC] = FC[wC]);
      return IC
    }
    TF.allowMultipleSelections = iF, TF.tabSize = sC.define({
      combine: CC => CC.length ? CC[0] : 4
    }), TF.lineSeparator = tF, TF.readOnly = SF, TF.phrases = sC.define({
      compare(CC, FC) {
        let zC = Object.keys(CC),
          IC = Object.keys(FC);
        return zC.length == IC.length && zC.every((zC => CC[zC] == FC[zC]))
      }
    }), TF.languageData = NF, TF.changeFilter = JF, TF.transactionFilter = fF, TF.transactionExtender = UF, kF.reconfigure = aF.define();
    class XF {
      eq(CC) {
        return this == CC
      }
      range(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
        return LF.create(CC, FC, this)
      }
    }

    function mF(CC, FC) {
      return CC == FC || CC.constructor == FC.constructor && CC.eq(FC)
    }
    XF.prototype.startSide = XF.prototype.endSide = 0, XF.prototype.point = !1, XF.prototype.mapMode = QC.TrackDel;
    class LF {
      constructor(CC, FC, zC) {
        this.from = CC, this.to = FC, this.value = zC
      }
      static create(CC, FC, zC) {
        return new LF(CC, FC, zC)
      }
    }

    function lF(CC, FC) {
      return CC.from - FC.from || CC.value.startSide - FC.value.startSide
    }
    class eF {
      constructor(CC, FC, zC, IC) {
        this.from = CC, this.to = FC, this.value = zC, this.maxPoint = IC
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          wC = zC ? this.to : this.from;
        for (let cC = IC, gC = wC.length;;) {
          if (cC == gC) return cC;
          let IC = cC + gC >> 1,
            yC = wC[IC] - CC || (zC ? this.value[IC].endSide : this.value[IC].startSide) - FC;
          if (IC == cC) return yC >= 0 ? cC : gC;
          yC >= 0 ? gC = IC : cC = IC + 1
        }
      }
      between(CC, FC, zC, IC) {
        for (let wC = this.findIndex(FC, -1e9, !0), cC = this.findIndex(zC, 1e9, !1, wC); wC < cC; wC++)
          if (!1 === IC(this.from[wC] + CC, this.to[wC] + CC, this.value[wC])) return !1
      }
      map(CC, FC) {
        let zC = [],
          IC = [],
          wC = [],
          cC = -1,
          gC = -1;
        for (let yC = 0; yC < this.value.length; yC++) {
          let kC, GC, vC = this.value[yC],
            pC = this.from[yC] + CC,
            nC = this.to[yC] + CC;
          if (pC == nC) {
            let CC = FC.mapPos(pC, vC.startSide, vC.mapMode);
            if (null == CC) continue;
            if (kC = GC = CC, vC.startSide != vC.endSide && (GC = FC.mapPos(pC, vC.endSide), GC < kC)) continue
          } else if (kC = FC.mapPos(pC, vC.startSide), GC = FC.mapPos(nC, vC.endSide), kC > GC || kC == GC && vC.startSide > 0 && vC.endSide <= 0) continue;
          (GC - kC || vC.endSide - vC.startSide) < 0 || (cC < 0 && (cC = kC), vC.point && (gC = Math.max(gC, GC - kC)), zC.push(vC), IC.push(kC - cC), wC.push(GC - cC))
        }
        return {
          mapped: zC.length ? new eF(IC, wC, zC, gC) : null,
          pos: cC
        }
      }
    }
    class sF {
      constructor(CC, FC, zC, IC) {
        this.chunkPos = CC, this.chunk = FC, this.nextLayer = zC, this.maxPoint = IC
      }
      static create(CC, FC, zC, IC) {
        return new sF(CC, FC, zC, IC)
      }
      get length() {
        let CC = this.chunk.length - 1;
        return CC < 0 ? 0 : Math.max(this.chunkEnd(CC), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let CC = this.nextLayer.size;
        for (let FC of this.chunk) CC += FC.value.length;
        return CC
      }
      chunkEnd(CC) {
        return this.chunkPos[CC] + this.chunk[CC].length
      }
      update(CC) {
        let {
          add: FC = [],
          sort: zC = !1,
          filterFrom: IC = 0,
          filterTo: wC = this.length
        } = CC, cC = CC.filter;
        if (0 == FC.length && !cC) return this;
        if (zC && (FC = FC.slice().sort(lF)), this.isEmpty) return FC.length ? sF.of(FC) : this;
        let gC = new rF(this, null, -1).goto(0),
          yC = 0,
          kC = [],
          GC = new KF;
        for (; gC.value || yC < FC.length;)
          if (yC < FC.length && (gC.from - FC[yC].from || gC.startSide - FC[yC].value.startSide) >= 0) {
            let CC = FC[yC++];
            GC.addInner(CC.from, CC.to, CC.value) || kC.push(CC)
          } else 1 == gC.rangeIndex && gC.chunkIndex < this.chunk.length && (yC == FC.length || this.chunkEnd(gC.chunkIndex) < FC[yC].from) && (!cC || IC > this.chunkEnd(gC.chunkIndex) || wC < this.chunkPos[gC.chunkIndex]) && GC.addChunk(this.chunkPos[gC.chunkIndex], this.chunk[gC.chunkIndex]) ? gC.nextChunk() : ((!cC || IC > gC.to || wC < gC.from || cC(gC.from, gC.to, gC.value)) && (GC.addInner(gC.from, gC.to, gC.value) || kC.push(LF.create(gC.from, gC.to, gC.value))), gC.next());
        return GC.finishInner(this.nextLayer.isEmpty && !kC.length ? sF.empty : this.nextLayer.update({
          add: kC,
          filter: cC,
          filterFrom: IC,
          filterTo: wC
        }))
      }
      map(CC) {
        if (CC.empty || this.isEmpty) return this;
        let FC = [],
          zC = [],
          IC = -1;
        for (let cC = 0; cC < this.chunk.length; cC++) {
          let wC = this.chunkPos[cC],
            gC = this.chunk[cC],
            yC = CC.touchesRange(wC, wC + gC.length);
          if (!1 === yC) IC = Math.max(IC, gC.maxPoint), FC.push(gC), zC.push(CC.mapPos(wC));
          else if (!0 === yC) {
            let {
              mapped: cC,
              pos: yC
            } = gC.map(wC, CC);
            cC && (IC = Math.max(IC, cC.maxPoint), FC.push(cC), zC.push(yC))
          }
        }
        let wC = this.nextLayer.map(CC);
        return 0 == FC.length ? wC : new sF(zC, FC, wC || sF.empty, IC)
      }
      between(CC, FC, zC) {
        if (!this.isEmpty) {
          for (let IC = 0; IC < this.chunk.length; IC++) {
            let wC = this.chunkPos[IC],
              cC = this.chunk[IC];
            if (FC >= wC && CC <= wC + cC.length && !1 === cC.between(wC, CC - wC, FC - wC, zC)) return
          }
          this.nextLayer.between(CC, FC, zC)
        }
      }
      iter() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return AF.from([this]).goto(CC)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return AF.from(CC).goto(FC)
      }
      static compare(CC, FC, zC, IC) {
        let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          cC = CC.filter((CC => CC.maxPoint > 0 || !CC.isEmpty && CC.maxPoint >= wC)),
          gC = FC.filter((CC => CC.maxPoint > 0 || !CC.isEmpty && CC.maxPoint >= wC)),
          yC = YF(cC, gC, zC),
          kC = new Cz(cC, yC, wC),
          GC = new Cz(gC, yC, wC);
        zC.iterGaps(((CC, FC, zC) => Fz(kC, CC, GC, FC, zC, IC))), zC.empty && 0 == zC.length && Fz(kC, 0, GC, 0, 0, IC)
      }
      static eq(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          IC = arguments.length > 3 ? arguments[3] : void 0;
        null == IC && (IC = 999999999);
        let wC = CC.filter((CC => !CC.isEmpty && FC.indexOf(CC) < 0)),
          cC = FC.filter((FC => !FC.isEmpty && CC.indexOf(FC) < 0));
        if (wC.length != cC.length) return !1;
        if (!wC.length) return !0;
        let gC = YF(wC, cC),
          yC = new Cz(wC, gC, 0).goto(zC),
          kC = new Cz(cC, gC, 0).goto(zC);
        for (;;) {
          if (yC.to != kC.to || !zz(yC.active, kC.active) || yC.point && (!kC.point || !mF(yC.point, kC.point))) return !1;
          if (yC.to > IC) return !0;
          yC.next(), kC.next()
        }
      }
      static spans(CC, FC, zC, IC) {
        let wC = new Cz(CC, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(FC),
          cC = FC,
          gC = wC.openStart;
        for (;;) {
          let CC = Math.min(wC.to, zC);
          if (wC.point) {
            let zC = wC.activeForPoint(wC.to),
              yC = wC.pointFrom < FC ? zC.length + 1 : wC.point.startSide < 0 ? zC.length : Math.min(zC.length, gC);
            IC.point(cC, CC, wC.point, zC, yC, wC.pointRank), gC = Math.min(wC.openEnd(CC), zC.length)
          } else CC > cC && (IC.span(cC, CC, wC.active, gC), gC = wC.openEnd(CC));
          if (wC.to > zC) return gC + (wC.point && wC.to > zC ? 1 : 0);
          cC = wC.to, wC.next()
        }
      }
      static of (CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          zC = new KF;
        for (let IC of CC instanceof LF ? [CC] : FC ? jF(CC) : CC) zC.add(IC.from, IC.to, IC.value);
        return zC.finish()
      }
      static join(CC) {
        if (!CC.length) return sF.empty;
        let FC = CC[CC.length - 1];
        for (let zC = CC.length - 2; zC >= 0; zC--)
          for (let IC = CC[zC]; IC != sF.empty; IC = IC.nextLayer) FC = new sF(IC.chunkPos, IC.chunk, FC, Math.max(IC.maxPoint, FC.maxPoint));
        return FC
      }
    }

    function jF(CC) {
      if (CC.length > 1)
        for (let FC = CC[0], zC = 1; zC < CC.length; zC++) {
          let IC = CC[zC];
          if (lF(FC, IC) > 0) return CC.slice().sort(lF);
          FC = IC
        }
      return CC
    }
    sF.empty = new sF([], [], null, -1), sF.empty.nextLayer = sF.empty;
    class KF {
      finishChunk(CC) {
        this.chunks.push(new eF(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, CC && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(CC, FC, zC) {
        this.addInner(CC, FC, zC) || (this.nextLayer || (this.nextLayer = new KF)).add(CC, FC, zC)
      }
      addInner(CC, FC, zC) {
        let IC = CC - this.lastTo || zC.startSide - this.last.endSide;
        if (IC <= 0 && (CC - this.lastFrom || zC.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(IC < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = CC), this.from.push(CC - this.chunkStart), this.to.push(FC - this.chunkStart), this.last = zC, this.lastFrom = CC, this.lastTo = FC, this.value.push(zC), zC.point && (this.maxPoint = Math.max(this.maxPoint, FC - CC)), !0)
      }
      addChunk(CC, FC) {
        if ((CC - this.lastTo || FC.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, FC.maxPoint), this.chunks.push(FC), this.chunkPos.push(CC);
        let zC = FC.value.length - 1;
        return this.last = FC.value[zC], this.lastFrom = FC.from[zC] + CC, this.lastTo = FC.to[zC] + CC, !0
      }
      finish() {
        return this.finishInner(sF.empty)
      }
      finishInner(CC) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return CC;
        let FC = sF.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(CC) : CC, this.setMaxPoint);
        return this.from = null, FC
      }
    }

    function YF(CC, FC, zC) {
      let IC = new Map;
      for (let cC of CC)
        for (let CC = 0; CC < cC.chunk.length; CC++) cC.chunk[CC].maxPoint <= 0 && IC.set(cC.chunk[CC], cC.chunkPos[CC]);
      let wC = new Set;
      for (let cC of FC)
        for (let CC = 0; CC < cC.chunk.length; CC++) {
          let FC = IC.get(cC.chunk[CC]);
          null == FC || (zC ? zC.mapPos(FC) : FC) != cC.chunkPos[CC] || (null === zC || void 0 === zC ? void 0 : zC.touchesRange(FC, FC + cC.chunk[CC].length)) || wC.add(cC.chunk[CC])
        }
      return wC
    }
    class rF {
      constructor(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = CC, this.skip = FC, this.minPoint = zC, this.rank = IC
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(CC, FC, !1), this
      }
      gotoInner(CC, FC, zC) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let FC = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(FC) || this.layer.chunkEnd(this.chunkIndex) < CC || FC.maxPoint < this.minPoint)) break;
          this.chunkIndex++, zC = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let IC = this.layer.chunk[this.chunkIndex].findIndex(CC - this.layer.chunkPos[this.chunkIndex], FC, !0);
          (!zC || this.rangeIndex < IC) && this.setRangeIndex(IC)
        }
        this.next()
      }
      forward(CC, FC) {
        (this.to - CC || this.endSide - FC) < 0 && this.gotoInner(CC, FC, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let CC = this.layer.chunkPos[this.chunkIndex],
              FC = this.layer.chunk[this.chunkIndex],
              zC = CC + FC.from[this.rangeIndex];
            if (this.from = zC, this.to = CC + FC.to[this.rangeIndex], this.value = FC.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
          }
        }
      }
      setRangeIndex(CC) {
        if (CC == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = CC
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(CC) {
        return this.from - CC.from || this.startSide - CC.startSide || this.rank - CC.rank || this.to - CC.to || this.endSide - CC.endSide
      }
    }
    class AF {
      constructor(CC) {
        this.heap = CC
      }
      static from(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          IC = [];
        for (let wC = 0; wC < CC.length; wC++)
          for (let cC = CC[wC]; !cC.isEmpty; cC = cC.nextLayer) cC.maxPoint >= zC && IC.push(new rF(cC, FC, zC, wC));
        return 1 == IC.length ? IC[0] : new AF(IC)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let zC of this.heap) zC.goto(CC, FC);
        for (let zC = this.heap.length >> 1; zC >= 0; zC--) oF(this.heap, zC);
        return this.next(), this
      }
      forward(CC, FC) {
        for (let zC of this.heap) zC.forward(CC, FC);
        for (let zC = this.heap.length >> 1; zC >= 0; zC--) oF(this.heap, zC);
        (this.to - CC || this.value.endSide - FC) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let CC = this.heap[0];
          this.from = CC.from, this.to = CC.to, this.value = CC.value, this.rank = CC.rank, CC.value && CC.next(), oF(this.heap, 0)
        }
      }
    }

    function oF(CC, FC) {
      for (let zC = CC[FC];;) {
        let IC = 1 + (FC << 1);
        if (IC >= CC.length) break;
        let wC = CC[IC];
        if (IC + 1 < CC.length && wC.compare(CC[IC + 1]) >= 0 && (wC = CC[IC + 1], IC++), zC.compare(wC) < 0) break;
        CC[IC] = zC, CC[FC] = wC, FC = IC
      }
    }
    class Cz {
      constructor(CC, FC, zC) {
        this.minPoint = zC, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = AF.from(CC, FC, zC)
      }
      goto(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(CC, FC), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = CC, this.endSide = FC, this.openStart = -1, this.next(), this
      }
      forward(CC, FC) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - CC || this.active[this.minActive].endSide - FC) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(CC, FC)
      }
      removeActive(CC) {
        Iz(this.active, CC), Iz(this.activeTo, CC), Iz(this.activeRank, CC), this.minActive = cz(this.active, this.activeTo)
      }
      addActive(CC) {
        let FC = 0,
          {
            value: zC,
            to: IC,
            rank: wC
          } = this.cursor;
        for (; FC < this.activeRank.length && (wC - this.activeRank[FC] || IC - this.activeTo[FC]) > 0;) FC++;
        wz(this.active, FC, zC), wz(this.activeTo, FC, IC), wz(this.activeRank, FC, wC), CC && wz(CC, FC, this.cursor.from), this.minActive = cz(this.active, this.activeTo)
      }
      next() {
        let CC = this.to,
          FC = this.point;
        this.point = null;
        let zC = this.openStart < 0 ? [] : null;
        for (;;) {
          let IC = this.minActive;
          if (IC > -1 && (this.activeTo[IC] - this.cursor.from || this.active[IC].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[IC] > CC) {
              this.to = this.activeTo[IC], this.endSide = this.active[IC].endSide;
              break
            }
            this.removeActive(IC), zC && Iz(zC, IC)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > CC) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let CC = this.cursor.value;
              if (CC.point) {
                if (!(FC && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = CC, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = CC.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(zC), this.cursor.next()
            }
          }
        }
        if (zC) {
          this.openStart = 0;
          for (let FC = zC.length - 1; FC >= 0 && zC[FC] < CC; FC--) this.openStart++
        }
      }
      activeForPoint(CC) {
        if (!this.active.length) return this.active;
        let FC = [];
        for (let zC = this.active.length - 1; zC >= 0 && !(this.activeRank[zC] < this.pointRank); zC--)(this.activeTo[zC] > CC || this.activeTo[zC] == CC && this.active[zC].endSide >= this.point.endSide) && FC.push(this.active[zC]);
        return FC.reverse()
      }
      openEnd(CC) {
        let FC = 0;
        for (let zC = this.activeTo.length - 1; zC >= 0 && this.activeTo[zC] > CC; zC--) FC++;
        return FC
      }
    }

    function Fz(CC, FC, zC, IC, wC, cC) {
      CC.goto(FC), zC.goto(IC);
      let gC = IC + wC,
        yC = IC,
        kC = IC - FC,
        GC = !!cC.boundChange;
      for (let vC = !1;;) {
        let FC = CC.to + kC - zC.to,
          IC = FC || CC.endSide - zC.endSide,
          wC = IC < 0 ? CC.to + kC : zC.to,
          pC = Math.min(wC, gC);
        if (CC.point || zC.point ? (CC.point && zC.point && mF(CC.point, zC.point) && zz(CC.activeForPoint(CC.to), zC.activeForPoint(zC.to)) || cC.comparePoint(yC, pC, CC.point, zC.point), vC = !1) : (vC && cC.boundChange(yC), pC > yC && !zz(CC.active, zC.active) && cC.compareRange(yC, pC, CC.active, zC.active), GC && pC < gC && (FC || CC.openEnd(wC) != zC.openEnd(wC)) && (vC = !0)), wC > gC) break;
        yC = wC, IC <= 0 && CC.next(), IC >= 0 && zC.next()
      }
    }

    function zz(CC, FC) {
      if (CC.length != FC.length) return !1;
      for (let zC = 0; zC < CC.length; zC++)
        if (CC[zC] != FC[zC] && !mF(CC[zC], FC[zC])) return !1;
      return !0
    }

    function Iz(CC, FC) {
      for (let zC = FC, IC = CC.length - 1; zC < IC; zC++) CC[zC] = CC[zC + 1];
      CC.pop()
    }

    function wz(CC, FC, zC) {
      for (let IC = CC.length - 1; IC >= FC; IC--) CC[IC + 1] = CC[IC];
      CC[FC] = zC
    }

    function cz(CC, FC) {
      let zC = -1,
        IC = 1e9;
      for (let wC = 0; wC < FC.length; wC++)(FC[wC] - IC || CC[wC].endSide - CC[zC].endSide) < 0 && (zC = wC, IC = FC[wC]);
      return zC
    }

    function gz(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CC.length,
        IC = 0;
      for (let wC = 0; wC < zC && wC < CC.length;) 9 == CC.charCodeAt(wC) ? (IC += FC - IC % FC, wC++) : (IC++, wC = RC(CC, wC));
      return IC
    }

    function yz(CC, FC, zC, IC) {
      for (let wC = 0, cC = 0;;) {
        if (cC >= FC) return wC;
        if (wC == CC.length) break;
        cC += 9 == CC.charCodeAt(wC) ? zC - cC % zC : 1, wC = RC(CC, wC)
      }
      return !0 === IC ? -1 : CC.length
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);