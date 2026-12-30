export const id = 366;
export const ids = [366];
export const modules = {
  55517: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => eE,
      f: () => rD,
      ChangeSet: () => qD,
      j: () => HE,
      n: () => iD,
      o: () => BE,
      p: () => lD,
      t: () => QD,
      u: () => mE,
      z: () => iE,
      x: () => zE,
      A: () => RE,
      E: () => wE,
      F: () => OD,
      H: () => FD,
      J: () => ME,
      L: () => GD,
      O: () => KD,
      Q: () => JE,
      U: () => Da,
      Y: () => ND,
      _: () => Ea,
      bb: () => tD
    });
    let cD = [],
      mD = [];

    function kD(DD) {
      if (DD < 768) return !1;
      for (let ED = 0, aD = cD.length;;) {
        let kD = ED + aD >> 1;
        if (DD < cD[kD]) aD = kD;
        else {
          if (!(DD >= mD[kD])) return !0;
          ED = kD + 1
        }
        if (ED == aD) return !1
      }
    }

    function TD(DD) {
      return DD >= 127462 && DD <= 127487
    }(() => {
      let DD = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((DD => DD ? parseInt(DD, 36) : 1));
      for (let ED = 0, aD = 0; ED < DD.length; ED++)(ED % 2 ? mD : cD).push(aD += DD[ED])
    })();
    const vD = 8205;

    function nD(DD, ED) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? sD : ID)(DD, ED, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function sD(DD, ED, aD) {
      if (ED == DD.length) return ED;
      ED && yD(DD.charCodeAt(ED)) && SD(DD.charCodeAt(ED - 1)) && ED--;
      let cD = uD(DD, ED);
      for (ED += CD(cD); ED < DD.length;) {
        let mD = uD(DD, ED);
        if (cD == vD || mD == vD || aD && kD(mD)) ED += CD(mD), cD = mD;
        else {
          if (!TD(mD)) break;
          {
            let aD = 0,
              cD = ED - 2;
            for (; cD >= 0 && TD(uD(DD, cD));) aD++, cD -= 2;
            if (aD % 2 == 0) break;
            ED += 2
          }
        }
      }
      return ED
    }

    function ID(DD, ED, aD) {
      for (; ED > 0;) {
        let cD = sD(DD, ED - 2, aD);
        if (cD < ED) return cD;
        ED--
      }
      return 0
    }

    function uD(DD, ED) {
      let aD = DD.charCodeAt(ED);
      if (!SD(aD) || ED + 1 == DD.length) return aD;
      let cD = DD.charCodeAt(ED + 1);
      return yD(cD) ? cD - 56320 + (aD - 55296 << 10) + 65536 : aD
    }

    function yD(DD) {
      return DD >= 56320 && DD < 57344
    }

    function SD(DD) {
      return DD >= 55296 && DD < 56320
    }

    function CD(DD) {
      return DD < 65536 ? 1 : 2
    }
    class FD {
      lineAt(DD) {
        if (DD < 0 || DD > this.length) throw new RangeError(`Invalid position ${DD} in document of length ${this.length}`);
        return this.lineInner(DD, !1, 1, 0)
      }
      line(DD) {
        if (DD < 1 || DD > this.lines) throw new RangeError(`Invalid line number ${DD} in ${this.lines}-line document`);
        return this.lineInner(DD, !0, 1, 0)
      }
      replace(DD, ED, aD) {
        [DD, ED] = PD(this, DD, ED);
        let cD = [];
        return this.decompose(0, DD, cD, 2), aD.length && aD.decompose(0, aD.length, cD, 3), this.decompose(ED, this.length, cD, 1), VD.from(cD, this.length - (ED - DD) + aD.length)
      }
      append(DD) {
        return this.replace(this.length, this.length, DD)
      }
      slice(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [DD, ED] = PD(this, DD, ED);
        let aD = [];
        return this.decompose(DD, ED, aD, 0), VD.from(aD, ED - DD)
      }
      eq(DD) {
        if (DD == this) return !0;
        if (DD.length != this.length || DD.lines != this.lines) return !1;
        let ED = this.scanIdentical(DD, 1),
          aD = this.length - this.scanIdentical(DD, -1),
          cD = new WD(this),
          mD = new WD(DD);
        for (let kD = ED, TD = ED;;) {
          if (cD.next(kD), mD.next(kD), kD = 0, cD.lineBreak != mD.lineBreak || cD.done != mD.done || cD.value != mD.value) return !1;
          if (TD += cD.value.length, cD.done || TD >= aD) return !0
        }
      }
      iter() {
        return new WD(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new wD(this, DD, ED)
      }
      iterLines(DD, ED) {
        let aD;
        if (null == DD) aD = this.iter();
        else {
          null == ED && (ED = this.lines + 1);
          let cD = this.line(DD).from;
          aD = this.iterRange(cD, Math.max(cD, ED == this.lines + 1 ? this.length : ED <= 1 ? 0 : this.line(ED - 1).to))
        }
        return new MD(aD)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let DD = [];
        return this.flatten(DD), DD
      }
      constructor() {}
      static of (DD) {
        if (0 == DD.length) throw new RangeError("A document must have at least one line");
        return 1 != DD.length || DD[0] ? DD.length <= 32 ? new jD(DD) : VD.from(jD.split(DD, [])) : FD.empty
      }
    }
    class jD extends FD {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(DD) {
          let ED = -1;
          for (let aD of DD) ED += aD.length + 1;
          return ED
        }(DD);
        super(), this.text = DD, this.length = ED
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(DD, ED, aD, cD) {
        for (let mD = 0;; mD++) {
          let kD = this.text[mD],
            TD = cD + kD.length;
          if ((ED ? aD : TD) >= DD) return new AD(cD, TD, aD, kD);
          cD = TD + 1, aD++
        }
      }
      decompose(DD, ED, aD, cD) {
        let mD = DD <= 0 && ED >= this.length ? this : new jD(bD(this.text, DD, ED), Math.min(ED, this.length) - Math.max(0, DD));
        if (1 & cD) {
          let DD = aD.pop(),
            ED = eD(mD.text, DD.text.slice(), 0, mD.length);
          if (ED.length <= 32) aD.push(new jD(ED, DD.length + mD.length));
          else {
            let DD = ED.length >> 1;
            aD.push(new jD(ED.slice(0, DD)), new jD(ED.slice(DD)))
          }
        } else aD.push(mD)
      }
      replace(DD, ED, aD) {
        if (!(aD instanceof jD)) return super.replace(DD, ED, aD);
        [DD, ED] = PD(this, DD, ED);
        let cD = eD(this.text, eD(aD.text, bD(this.text, 0, DD)), ED),
          mD = this.length + aD.length - (ED - DD);
        return cD.length <= 32 ? new jD(cD, mD) : VD.from(jD.split(cD, []), mD)
      }
      sliceString(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [DD, ED] = PD(this, DD, ED);
        let cD = "";
        for (let mD = 0, kD = 0; mD <= ED && kD < this.text.length; kD++) {
          let TD = this.text[kD],
            vD = mD + TD.length;
          mD > DD && kD && (cD += aD), DD < vD && ED > mD && (cD += TD.slice(Math.max(0, DD - mD), ED - mD)), mD = vD + 1
        }
        return cD
      }
      flatten(DD) {
        for (let ED of this.text) DD.push(ED)
      }
      scanIdentical() {
        return 0
      }
      static split(DD, ED) {
        let aD = [],
          cD = -1;
        for (let mD of DD) aD.push(mD), cD += mD.length + 1, 32 == aD.length && (ED.push(new jD(aD, cD)), aD = [], cD = -1);
        return cD > -1 && ED.push(new jD(aD, cD)), ED
      }
    }
    class VD extends FD {
      constructor(DD, ED) {
        super(), this.children = DD, this.length = ED, this.lines = 0;
        for (let aD of DD) this.lines += aD.lines
      }
      lineInner(DD, ED, aD, cD) {
        for (let mD = 0;; mD++) {
          let kD = this.children[mD],
            TD = cD + kD.length,
            vD = aD + kD.lines - 1;
          if ((ED ? vD : TD) >= DD) return kD.lineInner(DD, ED, aD, cD);
          cD = TD + 1, aD = vD + 1
        }
      }
      decompose(DD, ED, aD, cD) {
        for (let mD = 0, kD = 0; kD <= ED && mD < this.children.length; mD++) {
          let TD = this.children[mD],
            vD = kD + TD.length;
          if (DD <= vD && ED >= kD) {
            let mD = cD & ((kD <= DD ? 1 : 0) | (vD >= ED ? 2 : 0));
            kD >= DD && vD <= ED && !mD ? aD.push(TD) : TD.decompose(DD - kD, ED - kD, aD, mD)
          }
          kD = vD + 1
        }
      }
      replace(DD, ED, aD) {
        if ([DD, ED] = PD(this, DD, ED), aD.lines < this.lines)
          for (let cD = 0, mD = 0; cD < this.children.length; cD++) {
            let kD = this.children[cD],
              TD = mD + kD.length;
            if (DD >= mD && ED <= TD) {
              let vD = kD.replace(DD - mD, ED - mD, aD),
                nD = this.lines - kD.lines + vD.lines;
              if (vD.lines < nD >> 4 && vD.lines > nD >> 6) {
                let mD = this.children.slice();
                return mD[cD] = vD, new VD(mD, this.length - (ED - DD) + aD.length)
              }
              return super.replace(mD, TD, vD)
            }
            mD = TD + 1
          }
        return super.replace(DD, ED, aD)
      }
      sliceString(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [DD, ED] = PD(this, DD, ED);
        let cD = "";
        for (let mD = 0, kD = 0; mD < this.children.length && kD <= ED; mD++) {
          let TD = this.children[mD],
            vD = kD + TD.length;
          kD > DD && mD && (cD += aD), DD < vD && ED > kD && (cD += TD.sliceString(DD - kD, ED - kD, aD)), kD = vD + 1
        }
        return cD
      }
      flatten(DD) {
        for (let ED of this.children) ED.flatten(DD)
      }
      scanIdentical(DD, ED) {
        if (!(DD instanceof VD)) return 0;
        let aD = 0,
          [cD, mD, kD, TD] = ED > 0 ? [0, 0, this.children.length, DD.children.length] : [this.children.length - 1, DD.children.length - 1, -1, -1];
        for (;; cD += ED, mD += ED) {
          if (cD == kD || mD == TD) return aD;
          let vD = this.children[cD],
            nD = DD.children[mD];
          if (vD != nD) return aD + vD.scanIdentical(nD, ED);
          aD += vD.length + 1
        }
      }
      static from(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD.reduce(((DD, ED) => DD + ED.length + 1), -1),
          aD = 0;
        for (let yD of DD) aD += yD.lines;
        if (aD < 32) {
          let aD = [];
          for (let ED of DD) ED.flatten(aD);
          return new jD(aD, ED)
        }
        let cD = Math.max(32, aD >> 5),
          mD = cD << 1,
          kD = cD >> 1,
          TD = [],
          vD = 0,
          nD = -1,
          sD = [];

        function ID(DD) {
          let ED;
          if (DD.lines > mD && DD instanceof VD)
            for (let aD of DD.children) ID(aD);
          else DD.lines > kD && (vD > kD || !vD) ? (uD(), TD.push(DD)) : DD instanceof jD && vD && (ED = sD[sD.length - 1]) instanceof jD && DD.lines + ED.lines <= 32 ? (vD += DD.lines, nD += DD.length + 1, sD[sD.length - 1] = new jD(ED.text.concat(DD.text), ED.length + 1 + DD.length)) : (vD + DD.lines > cD && uD(), vD += DD.lines, nD += DD.length + 1, sD.push(DD))
        }

        function uD() {
          0 != vD && (TD.push(1 == sD.length ? sD[0] : VD.from(sD, nD)), nD = -1, vD = sD.length = 0)
        }
        for (let yD of DD) ID(yD);
        return uD(), 1 == TD.length ? TD[0] : new VD(TD, ED)
      }
    }

    function eD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let mD = 0, kD = 0, TD = !0; kD < DD.length && mD <= cD; kD++) {
        let vD = DD[kD],
          nD = mD + vD.length;
        nD >= aD && (nD > cD && (vD = vD.slice(0, cD - mD)), mD < aD && (vD = vD.slice(aD - mD)), TD ? (ED[ED.length - 1] += vD, TD = !1) : ED.push(vD)), mD = nD + 1
      }
      return ED
    }

    function bD(DD, ED, aD) {
      return eD(DD, [""], ED, aD)
    }
    FD.empty = new jD([""], 0);
    class WD {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = ED, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [DD], this.offsets = [ED > 0 ? 1 : (DD instanceof jD ? DD.text.length : DD.children.length) << 1]
      }
      nextInner(DD, ED) {
        for (this.done = this.lineBreak = !1;;) {
          let aD = this.nodes.length - 1,
            cD = this.nodes[aD],
            mD = this.offsets[aD],
            kD = mD >> 1,
            TD = cD instanceof jD ? cD.text.length : cD.children.length;
          if (kD == (ED > 0 ? TD : 0)) {
            if (0 == aD) return this.done = !0, this.value = "", this;
            ED > 0 && this.offsets[aD - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & mD) == (ED > 0 ? 0 : 1)) {
            if (this.offsets[aD] += ED, 0 == DD) return this.lineBreak = !0, this.value = "\n", this;
            DD--
          } else if (cD instanceof jD) {
            let mD = cD.text[kD + (ED < 0 ? -1 : 0)];
            if (this.offsets[aD] += ED, mD.length > Math.max(0, DD)) return this.value = 0 == DD ? mD : ED > 0 ? mD.slice(DD) : mD.slice(0, mD.length - DD), this;
            DD -= mD.length
          } else {
            let mD = cD.children[kD + (ED < 0 ? -1 : 0)];
            DD > mD.length ? (DD -= mD.length, this.offsets[aD] += ED) : (ED < 0 && this.offsets[aD]--, this.nodes.push(mD), this.offsets.push(ED > 0 ? 1 : (mD instanceof jD ? mD.text.length : mD.children.length) << 1))
          }
        }
      }
      next() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return DD < 0 && (this.nextInner(-DD, -this.dir), DD = this.value.length), this.nextInner(DD, this.dir)
      }
    }
    class wD {
      constructor(DD, ED, aD) {
        this.value = "", this.done = !1, this.cursor = new WD(DD, ED > aD ? -1 : 1), this.pos = ED > aD ? DD.length : 0, this.from = Math.min(ED, aD), this.to = Math.max(ED, aD)
      }
      nextInner(DD, ED) {
        if (ED < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        DD += Math.max(0, ED < 0 ? this.pos - this.to : this.from - this.pos);
        let aD = ED < 0 ? this.pos - this.from : this.to - this.pos;
        DD > aD && (DD = aD), aD -= DD;
        let {
          value: cD
        } = this.cursor.next(DD);
        return this.pos += (cD.length + DD) * ED, this.value = cD.length <= aD ? cD : ED < 0 ? cD.slice(cD.length - aD) : cD.slice(0, aD), this.done = !this.value, this
      }
      next() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return DD < 0 ? DD = Math.max(DD, this.from - this.pos) : DD > 0 && (DD = Math.min(DD, this.to - this.pos)), this.nextInner(DD, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class MD {
      constructor(DD) {
        this.inner = DD, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: ED,
            lineBreak: aD,
            value: cD
          } = this.inner.next(DD);
        return ED && this.afterBreak ? (this.value = "", this.afterBreak = !1) : ED ? (this.done = !0, this.value = "") : aD ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = cD, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (FD.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, WD.prototype[Symbol.iterator] = wD.prototype[Symbol.iterator] = MD.prototype[Symbol.iterator] = function() {
      return this
    });
    class AD {
      constructor(DD, ED, aD, cD) {
        this.from = DD, this.to = ED, this.number = aD, this.text = cD
      }
      get length() {
        return this.to - this.from
      }
    }

    function PD(DD, ED, aD) {
      return [ED = Math.max(0, Math.min(DD.length, ED)), Math.max(ED, Math.min(DD.length, aD))]
    }

    function ND(DD, ED) {
      return nD(DD, ED, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function GD(DD, ED) {
      let aD = DD.charCodeAt(ED);
      if (!((cD = aD) >= 55296 && cD < 56320) || ED + 1 == DD.length) return aD;
      var cD;
      let mD = DD.charCodeAt(ED + 1);
      return function(DD) {
        return DD >= 56320 && DD < 57344
      }(mD) ? mD - 56320 + (aD - 55296 << 10) + 65536 : aD
    }

    function tD(DD) {
      return DD <= 65535 ? String.fromCharCode(DD) : (DD -= 65536, String.fromCharCode(55296 + (DD >> 10), 56320 + (1023 & DD)))
    }

    function KD(DD) {
      return DD < 65536 ? 1 : 2
    }
    const HD = /\r\n?|\n/;
    var QD = function(DD) {
      return DD[DD.Simple = 0] = "Simple", DD[DD.TrackDel = 1] = "TrackDel", DD[DD.TrackBefore = 2] = "TrackBefore", DD[DD.TrackAfter = 3] = "TrackAfter", DD
    }(QD || (QD = {}));
    class rD {
      constructor(DD) {
        this.sections = DD
      }
      get length() {
        let DD = 0;
        for (let ED = 0; ED < this.sections.length; ED += 2) DD += this.sections[ED];
        return DD
      }
      get newLength() {
        let DD = 0;
        for (let ED = 0; ED < this.sections.length; ED += 2) {
          let aD = this.sections[ED + 1];
          DD += aD < 0 ? this.sections[ED] : aD
        }
        return DD
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(DD) {
        for (let ED = 0, aD = 0, cD = 0; ED < this.sections.length;) {
          let mD = this.sections[ED++],
            kD = this.sections[ED++];
          kD < 0 ? (DD(aD, cD, mD), cD += mD) : cD += kD, aD += mD
        }
      }
      iterChangedRanges(DD) {
        RD(this, DD, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let DD = [];
        for (let ED = 0; ED < this.sections.length;) {
          let aD = this.sections[ED++],
            cD = this.sections[ED++];
          cD < 0 ? DD.push(aD, cD) : DD.push(cD, aD)
        }
        return new rD(DD)
      }
      composeDesc(DD) {
        return this.empty ? DD : DD.empty ? this : oD(this, DD)
      }
      mapDesc(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return DD.empty ? this : XD(this, DD, ED)
      }
      mapPos(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QD.Simple,
          cD = 0,
          mD = 0;
        for (let kD = 0; kD < this.sections.length;) {
          let TD = this.sections[kD++],
            vD = this.sections[kD++],
            nD = cD + TD;
          if (vD < 0) {
            if (nD > DD) return mD + (DD - cD);
            mD += TD
          } else {
            if (aD != QD.Simple && nD >= DD && (aD == QD.TrackDel && cD < DD && nD > DD || aD == QD.TrackBefore && cD < DD || aD == QD.TrackAfter && nD > DD)) return null;
            if (nD > DD || nD == DD && ED < 0 && !TD) return DD == cD || ED < 0 ? mD : mD + vD;
            mD += vD
          }
          cD = nD
        }
        if (DD > cD) throw new RangeError(`Position ${DD} is out of range for changeset of length ${cD}`);
        return mD
      }
      touchesRange(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
        for (let aD = 0, cD = 0; aD < this.sections.length && cD <= ED;) {
          let mD = cD + this.sections[aD++];
          if (this.sections[aD++] >= 0 && cD <= ED && mD >= DD) return !(cD < DD && mD > ED) || "cover";
          cD = mD
        }
        return !1
      }
      toString() {
        let DD = "";
        for (let ED = 0; ED < this.sections.length;) {
          let aD = this.sections[ED++],
            cD = this.sections[ED++];
          DD += (DD ? " " : "") + aD + (cD >= 0 ? ":" + cD : "")
        }
        return DD
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(DD) {
        if (!Array.isArray(DD) || DD.length % 2 || DD.some((DD => "number" != typeof DD))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new rD(DD)
      }
      static create(DD) {
        return new rD(DD)
      }
    }
    class qD extends rD {
      constructor(DD, ED) {
        super(DD), this.inserted = ED
      }
      apply(DD) {
        if (this.length != DD.length) throw new RangeError("Applying change set to a document with the wrong length");
        return RD(this, ((ED, aD, cD, mD, kD) => DD = DD.replace(cD, cD + (aD - ED), kD)), !1), DD
      }
      mapDesc(DD) {
        return XD(this, DD, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(DD) {
        let ED = this.sections.slice(),
          aD = [];
        for (let cD = 0, mD = 0; cD < ED.length; cD += 2) {
          let kD = ED[cD],
            TD = ED[cD + 1];
          if (TD >= 0) {
            ED[cD] = TD, ED[cD + 1] = kD;
            let vD = cD >> 1;
            for (; aD.length < vD;) aD.push(FD.empty);
            aD.push(kD ? DD.slice(mD, mD + kD) : FD.empty)
          }
          mD += kD
        }
        return new qD(ED, aD)
      }
      compose(DD) {
        return this.empty ? DD : DD.empty ? this : oD(this, DD, !0)
      }
      map(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return DD.empty ? this : XD(this, DD, ED, !0)
      }
      iterChanges(DD) {
        RD(this, DD, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return rD.create(this.sections)
      }
      filter(DD) {
        let ED = [],
          aD = [],
          cD = [],
          mD = new LD(this);
        DD: for (let kD = 0, TD = 0;;) {
          let vD = kD == DD.length ? 1e9 : DD[kD++];
          for (; TD < vD || TD == vD && 0 == mD.len;) {
            if (mD.done) break DD;
            let DD = Math.min(mD.len, vD - TD);
            BD(cD, DD, -1);
            let kD = -1 == mD.ins ? -1 : 0 == mD.off ? mD.ins : 0;
            BD(ED, DD, kD), kD > 0 && JD(aD, ED, mD.text), mD.forward(DD), TD += DD
          }
          let nD = DD[kD++];
          for (; TD < nD;) {
            if (mD.done) break DD;
            let DD = Math.min(mD.len, nD - TD);
            BD(ED, DD, -1), BD(cD, DD, -1 == mD.ins ? -1 : 0 == mD.off ? mD.ins : 0), mD.forward(DD), TD += DD
          }
        }
        return {
          changes: new qD(ED, aD),
          filtered: rD.create(cD)
        }
      }
      toJSON() {
        let DD = [];
        for (let ED = 0; ED < this.sections.length; ED += 2) {
          let aD = this.sections[ED],
            cD = this.sections[ED + 1];
          cD < 0 ? DD.push(aD) : 0 == cD ? DD.push([aD]) : DD.push([aD].concat(this.inserted[ED >> 1].toJSON()))
        }
        return DD
      }
      static of (DD, ED, aD) {
        let cD = [],
          mD = [],
          kD = 0,
          TD = null;

        function vD() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !cD.length) return;
          kD < ED && BD(cD, ED - kD, -1);
          let DD = new qD(cD, mD);
          TD = TD ? TD.compose(DD.map(TD)) : DD, cD = [], mD = [], kD = 0
        }
        return function DD(nD) {
          if (Array.isArray(nD))
            for (let ED of nD) DD(ED);
          else if (nD instanceof qD) {
            if (nD.length != ED) throw new RangeError(`Mismatched change set length (got ${nD.length}, expected ${ED})`);
            vD(), TD = TD ? TD.compose(nD.map(TD)) : nD
          } else {
            let {
              from: DD,
              to: TD = DD,
              insert: sD
            } = nD;
            if (DD > TD || DD < 0 || TD > ED) throw new RangeError(`Invalid change range ${DD} to ${TD} (in doc of length ${ED})`);
            let ID = sD ? "string" == typeof sD ? FD.of(sD.split(aD || HD)) : sD : FD.empty,
              uD = ID.length;
            if (DD == TD && 0 == uD) return;
            DD < kD && vD(), DD > kD && BD(cD, DD - kD, -1), BD(cD, TD - DD, uD), JD(mD, cD, ID), kD = TD
          }
        }(DD), vD(!TD), TD
      }
      static empty(DD) {
        return new qD(DD ? [DD, -1] : [], [])
      }
      static fromJSON(DD) {
        if (!Array.isArray(DD)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let ED = [],
          aD = [];
        for (let cD = 0; cD < DD.length; cD++) {
          let mD = DD[cD];
          if ("number" == typeof mD) ED.push(mD, -1);
          else {
            if (!Array.isArray(mD) || "number" != typeof mD[0] || mD.some(((DD, ED) => ED && "string" != typeof DD))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == mD.length) ED.push(mD[0], 0);
            else {
              for (; aD.length < cD;) aD.push(FD.empty);
              aD[cD] = FD.of(mD.slice(1)), ED.push(mD[0], aD[cD].length)
            }
          }
        }
        return new qD(ED, aD)
      }
      static createSet(DD, ED) {
        return new qD(DD, ED)
      }
    }

    function BD(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == ED && aD <= 0) return;
      let mD = DD.length - 2;
      mD >= 0 && aD <= 0 && aD == DD[mD + 1] ? DD[mD] += ED : mD >= 0 && 0 == ED && 0 == DD[mD] ? DD[mD + 1] += aD : cD ? (DD[mD] += ED, DD[mD + 1] += aD) : DD.push(ED, aD)
    }

    function JD(DD, ED, aD) {
      if (0 == aD.length) return;
      let cD = ED.length - 2 >> 1;
      if (cD < DD.length) DD[DD.length - 1] = DD[DD.length - 1].append(aD);
      else {
        for (; DD.length < cD;) DD.push(FD.empty);
        DD.push(aD)
      }
    }

    function RD(DD, ED, aD) {
      let cD = DD.inserted;
      for (let mD = 0, kD = 0, TD = 0; TD < DD.sections.length;) {
        let vD = DD.sections[TD++],
          nD = DD.sections[TD++];
        if (nD < 0) mD += vD, kD += vD;
        else {
          let sD = mD,
            ID = kD,
            uD = FD.empty;
          for (; sD += vD, ID += nD, nD && cD && (uD = uD.append(cD[TD - 2 >> 1])), !(aD || TD == DD.sections.length || DD.sections[TD + 1] < 0);) vD = DD.sections[TD++], nD = DD.sections[TD++];
          ED(mD, sD, kD, ID, uD), mD = sD, kD = ID
        }
      }
    }

    function XD(DD, ED, aD) {
      let cD = [],
        mD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        kD = new LD(DD),
        TD = new LD(ED),
        vD = 0;
      for (let nD = -1;;) {
        if (++vD > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (kD.done && TD.len || TD.done && kD.len) throw new Error("Mismatched change set lengths");
        if (-1 == kD.ins && -1 == TD.ins) {
          let DD = Math.min(kD.len, TD.len);
          BD(cD, DD, -1), kD.forward(DD), TD.forward(DD)
        } else if (TD.ins >= 0 && (kD.ins < 0 || nD == kD.i || 0 == kD.off && (TD.len < kD.len || TD.len == kD.len && !aD))) {
          let DD = TD.len;
          for (BD(cD, TD.ins, -1); DD;) {
            if (++vD > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let ED = Math.min(kD.len, DD);
            kD.ins >= 0 && nD < kD.i && kD.len <= ED && (BD(cD, 0, kD.ins), mD && JD(mD, cD, kD.text), nD = kD.i), kD.forward(ED), DD -= ED
          }
          TD.next()
        } else {
          if (!(kD.ins >= 0)) {
            if (kD.done && TD.done) return mD ? qD.createSet(cD, mD) : rD.create(cD);
            throw new Error("Mismatched change set lengths")
          } {
            let DD = 0,
              ED = kD.len;
            for (; ED;) {
              if (++vD > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == TD.ins) {
                let aD = Math.min(ED, TD.len);
                DD += aD, ED -= aD, TD.forward(aD)
              } else {
                if (!(0 == TD.ins && TD.len < ED)) break;
                ED -= TD.len, TD.next()
              }
            }
            BD(cD, DD, nD < kD.i ? kD.ins : 0), mD && nD < kD.i && JD(mD, cD, kD.text), nD = kD.i, kD.forward(kD.len - ED)
          }
        }
      }
    }

    function oD(DD, ED) {
      let aD = [],
        cD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        mD = new LD(DD),
        kD = new LD(ED),
        TD = 0;
      for (let vD = !1;;) {
        if (++TD > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (mD.done && kD.done) return cD ? qD.createSet(aD, cD) : rD.create(aD);
        if (0 == mD.ins) BD(aD, mD.len, 0, vD), mD.next();
        else if (0 != kD.len || kD.done) {
          if (mD.done || kD.done) throw new Error("Mismatched change set lengths");
          {
            let DD = Math.min(mD.len2, kD.len),
              ED = aD.length;
            if (-1 == mD.ins) {
              let ED = -1 == kD.ins ? -1 : kD.off ? 0 : kD.ins;
              BD(aD, DD, ED, vD), cD && ED && JD(cD, aD, kD.text)
            } else - 1 == kD.ins ? (BD(aD, mD.off ? 0 : mD.len, DD, vD), cD && JD(cD, aD, mD.textBit(DD))) : (BD(aD, mD.off ? 0 : mD.len, kD.off ? 0 : kD.ins, vD), cD && !kD.off && JD(cD, aD, kD.text));
            vD = (mD.ins > DD || kD.ins >= 0 && kD.len > DD) && (vD || aD.length > ED), mD.forward2(DD), kD.forward(DD)
          }
        } else BD(aD, 0, kD.ins, vD), cD && JD(cD, aD, kD.text), kD.next()
      }
    }
    class LD {
      constructor(DD) {
        this.set = DD, this.i = 0, this.next()
      }
      next() {
        let {
          sections: DD
        } = this.set;
        this.i < DD.length ? (this.len = DD[this.i++], this.ins = DD[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: DD
        } = this.set, ED = this.i - 2 >> 1;
        return ED >= DD.length ? FD.empty : DD[ED]
      }
      textBit(DD) {
        let {
          inserted: ED
        } = this.set, aD = this.i - 2 >> 1;
        return aD >= ED.length && !DD ? FD.empty : ED[aD].slice(this.off, null == DD ? void 0 : this.off + DD)
      }
      forward(DD) {
        DD == this.len ? this.next() : (this.len -= DD, this.off += DD)
      }
      forward2(DD) {
        -1 == this.ins ? this.forward(DD) : DD == this.ins ? this.next() : (this.ins -= DD, this.off += DD)
      }
    }
    class xD {
      constructor(DD, ED, aD) {
        this.from = DD, this.to = ED, this.flags = aD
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
        let DD = 7 & this.flags;
        return 7 == DD ? null : DD
      }
      get goalColumn() {
        let DD = this.flags >> 6;
        return 16777215 == DD ? void 0 : DD
      }
      map(DD) {
        let ED, aD, cD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? ED = aD = DD.mapPos(this.from, cD) : (ED = DD.mapPos(this.from, 1), aD = DD.mapPos(this.to, -1)), ED == this.from && aD == this.to ? this : new xD(ED, aD, this.flags)
      }
      extend(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD,
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (DD <= this.anchor && ED >= this.anchor) return iD.range(DD, ED, void 0, void 0, aD);
        let cD = Math.abs(DD - this.anchor) > Math.abs(ED - this.anchor) ? DD : ED;
        return iD.range(this.anchor, cD, void 0, void 0, aD)
      }
      eq(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == DD.anchor && this.head == DD.head && this.goalColumn == DD.goalColumn && (!ED || !this.empty || this.assoc == DD.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(DD) {
        if (!DD || "number" != typeof DD.anchor || "number" != typeof DD.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return iD.range(DD.anchor, DD.head)
      }
      static create(DD, ED, aD) {
        return new xD(DD, ED, aD)
      }
    }
    class iD {
      constructor(DD, ED) {
        this.zy = DD, this.mainIndex = ED
      }
      map(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return DD.empty ? this : iD.create(this.zy.map((aD => aD.map(DD, ED))), this.mainIndex)
      }
      eq(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.zy.length != DD.zy.length || this.mainIndex != DD.mainIndex) return !1;
        for (let aD = 0; aD < this.zy.length; aD++)
          if (!this.zy[aD].eq(DD.zy[aD], ED)) return !1;
        return !0
      }
      get main() {
        return this.zy[this.mainIndex]
      }
      asSingle() {
        return 1 == this.zy.length ? this : new iD([this.main], 0)
      }
      addRange(DD) {
        let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return iD.create([DD].concat(this.zy), ED ? 0 : this.mainIndex + 1)
      }
      replaceRange(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          aD = this.zy.slice();
        return aD[ED] = DD, iD.create(aD, this.mainIndex)
      }
      toJSON() {
        return {
          zy: this.zy.map((DD => DD.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(DD) {
        if (!DD || !Array.isArray(DD.zy) || "number" != typeof DD.main || DD.main >= DD.zy.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new iD(DD.zy.map((DD => xD.fromJSON(DD))), DD.main)
      }
      static single(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
        return new iD([iD.range(DD, ED)], 0)
      }
      static create(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == DD.length) throw new RangeError("A selection needs at least one range");
        for (let aD = 0, cD = 0; cD < DD.length; cD++) {
          let mD = DD[cD];
          if (mD.empty ? mD.from <= aD : mD.from < aD) return iD.normalized(DD.slice(), ED);
          aD = mD.to
        }
        return new iD(DD, ED)
      }
      static cursor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aD = arguments.length > 2 ? arguments[2] : void 0,
          cD = arguments.length > 3 ? arguments[3] : void 0;
        return xD.create(DD, DD, (0 == ED ? 0 : ED < 0 ? 8 : 16) | (null == aD ? 7 : Math.min(6, aD)) | (null !== cD && void 0 !== cD ? cD : 16777215) << 6)
      }
      static range(DD, ED, aD, cD, mD) {
        let kD = (null !== aD && void 0 !== aD ? aD : 16777215) << 6 | (null == cD ? 7 : Math.min(6, cD));
        return mD || DD == ED || (mD = ED < DD ? 1 : -1), ED < DD ? xD.create(ED, DD, 48 | kD) : xD.create(DD, ED, (mD ? mD < 0 ? 8 : 16 : 0) | kD)
      }
      static normalized(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aD = DD[ED];
        DD.sort(((DD, ED) => DD.from - ED.from)), ED = DD.indexOf(aD);
        for (let cD = 1; cD < DD.length; cD++) {
          let aD = DD[cD],
            mD = DD[cD - 1];
          if (aD.empty ? aD.from <= mD.to : aD.from < mD.to) {
            let kD = mD.from,
              TD = Math.max(aD.to, mD.to);
            cD <= ED && ED--, DD.splice(--cD, 2, aD.anchor > aD.head ? iD.range(TD, kD) : iD.range(kD, TD))
          }
        }
        return new iD(DD, ED)
      }
    }

    function zD(DD, ED) {
      for (let aD of DD.zy)
        if (aD.to > ED) throw new RangeError("Selection points outside of document")
    }
    let fD = 0;
    class lD {
      constructor(DD, ED, aD, cD, mD) {
        this.combine = DD, this.compareInput = ED, this.compare = aD, this.isStatic = cD, this.id = fD++, this.default = DD([]), this.extensions = "function" == typeof mD ? mD(this) : mD
      }
      get reader() {
        return this
      }
      static define() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new lD(DD.combine || (DD => DD), DD.compareInput || ((DD, ED) => DD === ED), DD.compare || (DD.combine ? (DD, ED) => DD === ED : hD), !!DD.static, DD.enables)
      }
      of(DD) {
        return new YD([], this, 0, DD)
      }
      compute(DD, ED) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new YD(DD, this, 1, ED)
      }
      computeN(DD, ED) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new YD(DD, this, 2, ED)
      }
      from(DD, ED) {
        return ED || (ED = DD => DD), this.compute([DD], (aD => ED(aD.field(DD))))
      }
    }

    function hD(DD, ED) {
      return DD == ED || DD.length == ED.length && DD.every(((DD, aD) => DD === ED[aD]))
    }
    class YD {
      constructor(DD, ED, aD, cD) {
        this.dependencies = DD, this.facet = ED, this.type = aD, this.value = cD, this.id = fD++
      }
      dynamicSlot(DD) {
        var ED;
        let aD = this.value,
          cD = this.facet.compareInput,
          mD = this.id,
          kD = DD[mD] >> 1,
          TD = 2 == this.type,
          vD = !1,
          nD = !1,
          sD = [];
        for (let ID of this.dependencies) "doc" == ID ? vD = !0 : "selection" == ID ? nD = !0 : 0 == (1 & (null !== (ED = DD[ID.id]) && void 0 !== ED ? ED : 1)) && sD.push(DD[ID.id]);
        return {
          create: DD => (DD.values[kD] = aD(DD), 1),
          update(DD, ED) {
            if (vD && ED.docChanged || nD && (ED.docChanged || ED.selection) || pD(DD, sD)) {
              let ED = aD(DD);
              if (TD ? !UD(ED, DD.values[kD], cD) : !cD(ED, DD.values[kD])) return DD.values[kD] = ED, 1
            }
            return 0
          },
          reconfigure: (DD, ED) => {
            let vD, nD = ED.config.address[mD];
            if (null != nD) {
              let mD = IE(ED, nD);
              if (this.dependencies.every((aD => aD instanceof lD ? ED.facet(aD) === DD.facet(aD) : !(aD instanceof OD) || ED.field(aD, !1) == DD.field(aD, !1))) || (TD ? UD(vD = aD(DD), mD, cD) : cD(vD = aD(DD), mD))) return DD.values[kD] = mD, 0
            } else vD = aD(DD);
            return DD.values[kD] = vD, 1
          }
        }
      }
    }

    function UD(DD, ED, aD) {
      if (DD.length != ED.length) return !1;
      for (let cD = 0; cD < DD.length; cD++)
        if (!aD(DD[cD], ED[cD])) return !1;
      return !0
    }

    function pD(DD, ED) {
      let aD = !1;
      for (let cD of ED) 1 & sE(DD, cD) && (aD = !0);
      return aD
    }

    function gD(DD, ED, aD) {
      let cD = aD.map((ED => DD[ED.id])),
        mD = aD.map((DD => DD.type)),
        kD = cD.filter((DD => !(1 & DD))),
        TD = DD[ED.id] >> 1;

      function vD(DD) {
        let aD = [];
        for (let ED = 0; ED < cD.length; ED++) {
          let kD = IE(DD, cD[ED]);
          if (2 == mD[ED])
            for (let DD of kD) aD.push(DD);
          else aD.push(kD)
        }
        return ED.combine(aD)
      }
      return {
        create(DD) {
          for (let ED of cD) sE(DD, ED);
          return DD.values[TD] = vD(DD), 1
        },
        update(DD, aD) {
          if (!pD(DD, kD)) return 0;
          let cD = vD(DD);
          return ED.compare(cD, DD.values[TD]) ? 0 : (DD.values[TD] = cD, 1)
        },
        reconfigure(DD, mD) {
          let kD = pD(DD, cD),
            nD = mD.config.facets[ED.id],
            sD = mD.facet(ED);
          if (nD && !kD && hD(aD, nD)) return DD.values[TD] = sD, 0;
          let ID = vD(DD);
          return ED.compare(ID, sD) ? (DD.values[TD] = sD, 0) : (DD.values[TD] = ID, 1)
        }
      }
    }
    const ZD = lD.define({
      static: !0
    });
    class OD {
      constructor(DD, ED, aD, cD, mD) {
        this.id = DD, this.createF = ED, this.updateF = aD, this.compareF = cD, this.spec = mD, this.provides = void 0
      }
      static define(DD) {
        let ED = new OD(fD++, DD.create, DD.update, DD.compare || ((DD, ED) => DD === ED), DD);
        return DD.provide && (ED.provides = DD.provide(ED)), ED
      }
      create(DD) {
        let ED = DD.facet(ZD).find((DD => DD.field == this));
        return ((null === ED || void 0 === ED ? void 0 : ED.create) || this.createF)(DD)
      }
      slot(DD) {
        let ED = DD[this.id] >> 1;
        return {
          create: DD => (DD.values[ED] = this.create(DD), 1),
          update: (DD, aD) => {
            let cD = DD.values[ED],
              mD = this.updateF(cD, aD);
            return this.compareF(cD, mD) ? 0 : (DD.values[ED] = mD, 1)
          },
          reconfigure: (DD, aD) => {
            let cD, mD = DD.facet(ZD),
              kD = aD.facet(ZD);
            return (cD = mD.find((DD => DD.field == this))) && cD != kD.find((DD => DD.field == this)) ? (DD.values[ED] = cD.create(DD), 1) : null != aD.config.address[this.id] ? (DD.values[ED] = aD.field(this), 0) : (DD.values[ED] = this.create(DD), 1)
          }
        }
      }
      init(DD) {
        return [this, ZD.of({
          field: this,
          create: DD
        })]
      }
      get extension() {
        return this
      }
    }
    const dD = 4,
      DE = 3,
      EE = 2,
      aE = 1;

    function cE(DD) {
      return ED => new kE(ED, DD)
    }
    const mE = {
      highest: cE(0),
      high: cE(aE),
      default: cE(EE),
      low: cE(DE),
      lowest: cE(dD)
    };
    class kE {
      constructor(DD, ED) {
        this.inner = DD, this.prec = ED
      }
    }
    class TE {
      of(DD) {
        return new vE(this, DD)
      }
      reconfigure(DD) {
        return TE.reconfigure.of({
          compartment: this,
          extension: DD
        })
      }
      get(DD) {
        return DD.config.compartments.get(this)
      }
    }
    class vE {
      constructor(DD, ED) {
        this.compartment = DD, this.inner = ED
      }
    }
    class nE {
      constructor(DD, ED, aD, cD, mD, kD) {
        for (this.base = DD, this.compartments = ED, this.dynamicSlots = aD, this.address = cD, this.staticValues = mD, this.facets = kD, this.statusTemplate = []; this.statusTemplate.length < aD.length;) this.statusTemplate.push(0)
      }
      staticFacet(DD) {
        let ED = this.address[DD.id];
        return null == ED ? DD.default : this.staticValues[ED >> 1]
      }
      static resolve(DD, ED, aD) {
        let cD = [],
          mD = Object.create(null),
          kD = new Map;
        for (let uD of function(DD, ED, aD) {
            let cD = [
                [],
                [],
                [],
                [],
                []
              ],
              mD = new Map;

            function kD(DD, TD) {
              let vD = mD.get(DD);
              if (null != vD) {
                if (vD <= TD) return;
                let ED = cD[vD].indexOf(DD);
                ED > -1 && cD[vD].splice(ED, 1), DD instanceof vE && aD.delete(DD.compartment)
              }
              if (mD.set(DD, TD), Array.isArray(DD))
                for (let ED of DD) kD(ED, TD);
              else if (DD instanceof vE) {
                if (aD.has(DD.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let cD = ED.get(DD.compartment) || DD.inner;
                aD.set(DD.compartment, cD), kD(cD, TD)
              } else if (DD instanceof kE) kD(DD.inner, DD.prec);
              else if (DD instanceof OD) cD[TD].push(DD), DD.provides && kD(DD.provides, TD);
              else if (DD instanceof YD) cD[TD].push(DD), DD.facet.extensions && kD(DD.facet.extensions, EE);
              else {
                let ED = DD.extension;
                if (!ED) throw new Error(`Unrecognized extension value in extension set (${DD}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                kD(ED, TD)
              }
            }
            return kD(DD, EE), cD.reduce(((DD, ED) => DD.concat(ED)))
          }(DD, ED, kD)) uD instanceof OD ? cD.push(uD) : (mD[uD.facet.id] || (mD[uD.facet.id] = [])).push(uD);
        let TD = Object.create(null),
          vD = [],
          nD = [];
        for (let uD of cD) TD[uD.id] = nD.length << 1, nD.push((DD => uD.slot(DD)));
        let sD = null === aD || void 0 === aD ? void 0 : aD.config.facets;
        for (let uD in mD) {
          let DD = mD[uD],
            ED = DD[0].facet,
            cD = sD && sD[uD] || [];
          if (DD.every((DD => 0 == DD.type)))
            if (TD[ED.id] = vD.length << 1 | 1, hD(cD, DD)) vD.push(aD.facet(ED));
            else {
              let cD = ED.combine(DD.map((DD => DD.value)));
              vD.push(aD && ED.compare(cD, aD.facet(ED)) ? aD.facet(ED) : cD)
            }
          else {
            for (let ED of DD) 0 == ED.type ? (TD[ED.id] = vD.length << 1 | 1, vD.push(ED.value)) : (TD[ED.id] = nD.length << 1, nD.push((DD => ED.dynamicSlot(DD))));
            TD[ED.id] = nD.length << 1, nD.push((aD => gD(aD, ED, DD)))
          }
        }
        let ID = nD.map((DD => DD(TD)));
        return new nE(DD, kD, ID, TD, vD, mD)
      }
    }

    function sE(DD, ED) {
      if (1 & ED) return 2;
      let aD = ED >> 1,
        cD = DD.status[aD];
      if (4 == cD) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & cD) return cD;
      DD.status[aD] = 4;
      let mD = DD.computeSlot(DD, DD.config.dynamicSlots[aD]);
      return DD.status[aD] = 2 | mD
    }

    function IE(DD, ED) {
      return 1 & ED ? DD.config.staticValues[ED >> 1] : DD.values[ED >> 1]
    }
    const uE = lD.define(),
      yE = lD.define({
        combine: DD => DD.some((DD => DD)),
        static: !0
      }),
      SE = lD.define({
        combine: DD => DD.length ? DD[0] : void 0,
        static: !0
      }),
      CE = lD.define(),
      FE = lD.define(),
      jE = lD.define(),
      VE = lD.define({
        combine: DD => !!DD.length && DD[0]
      });
    class eE {
      constructor(DD, ED) {
        this.type = DD, this.value = ED
      }
      static define() {
        return new bE
      }
    }
    class bE {
      of(DD) {
        return new eE(this, DD)
      }
    }
    class WE {
      constructor(DD) {
        this.map = DD
      }
      of(DD) {
        return new wE(this, DD)
      }
    }
    class wE {
      constructor(DD, ED) {
        this.type = DD, this.value = ED
      }
      map(DD) {
        let ED = this.type.map(this.value, DD);
        return void 0 === ED ? void 0 : ED == this.value ? this : new wE(this.type, ED)
      }
      is(DD) {
        return this.type == DD
      }
      static define() {
        return new WE((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (DD => DD))
      }
      static mapEffects(DD, ED) {
        if (!DD.length) return DD;
        let aD = [];
        for (let cD of DD) {
          let DD = cD.map(ED);
          DD && aD.push(DD)
        }
        return aD
      }
    }
    wE.reconfigure = wE.define(), wE.appendConfig = wE.define();
    class ME {
      constructor(DD, ED, aD, cD, mD, kD) {
        this.startState = DD, this.changes = ED, this.selection = aD, this.effects = cD, this.annotations = mD, this.scrollIntoView = kD, this._doc = null, this._state = null, aD && zD(aD, ED.newLength), mD.some((DD => DD.type == ME.time)) || (this.annotations = mD.concat(ME.time.of(Date.now())))
      }
      static create(DD, ED, aD, cD, mD, kD) {
        return new ME(DD, ED, aD, cD, mD, kD)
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
      annotation(DD) {
        for (let ED of this.annotations)
          if (ED.type == DD) return ED.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(DD) {
        let ED = this.annotation(ME.userEvent);
        return !(!ED || !(ED == DD || ED.length > DD.length && ED.slice(0, DD.length) == DD && "." == ED[DD.length]))
      }
    }

    function AE(DD, ED) {
      let aD = [];
      for (let cD = 0, mD = 0;;) {
        let kD, TD;
        if (cD < DD.length && (mD == ED.length || ED[mD] >= DD[cD])) kD = DD[cD++], TD = DD[cD++];
        else {
          if (!(mD < ED.length)) return aD;
          kD = ED[mD++], TD = ED[mD++]
        }!aD.length || aD[aD.length - 1] < kD ? aD.push(kD, TD) : aD[aD.length - 1] < TD && (aD[aD.length - 1] = TD)
      }
    }

    function PE(DD, ED, aD) {
      var cD;
      let mD, kD, TD;
      return aD ? (mD = ED.changes, kD = qD.empty(ED.changes.length), TD = DD.changes.compose(ED.changes)) : (mD = ED.changes.map(DD.changes), kD = DD.changes.mapDesc(ED.changes, !0), TD = DD.changes.compose(mD)), {
        changes: TD,
        selection: ED.selection ? ED.selection.map(kD) : null === (cD = DD.selection) || void 0 === cD ? void 0 : cD.map(mD),
        effects: wE.mapEffects(DD.effects, mD).concat(wE.mapEffects(ED.effects, kD)),
        annotations: DD.annotations.length ? DD.annotations.concat(ED.annotations) : ED.annotations,
        scrollIntoView: DD.scrollIntoView || ED.scrollIntoView
      }
    }

    function NE(DD, ED, aD) {
      let cD = ED.selection,
        mD = KE(ED.annotations);
      return ED.userEvent && (mD = mD.concat(ME.userEvent.of(ED.userEvent))), {
        changes: ED.changes instanceof qD ? ED.changes : qD.of(ED.changes || [], aD, DD.facet(SE)),
        selection: cD && (cD instanceof iD ? cD : iD.single(cD.anchor, cD.head)),
        effects: KE(ED.effects),
        annotations: mD,
        scrollIntoView: !!ED.scrollIntoView
      }
    }

    function GE(DD, ED, aD) {
      let cD = NE(DD, ED.length ? ED[0] : {}, DD.doc.length);
      ED.length && !1 === ED[0].filter && (aD = !1);
      for (let kD = 1; kD < ED.length; kD++) {
        !1 === ED[kD].filter && (aD = !1);
        let mD = !!ED[kD].sequential;
        cD = PE(cD, NE(DD, ED[kD], mD ? cD.changes.newLength : DD.doc.length), mD)
      }
      let mD = ME.create(DD, cD.changes, cD.selection, cD.effects, cD.annotations, cD.scrollIntoView);
      return function(DD) {
        let ED = DD.startState,
          aD = ED.facet(jE),
          cD = DD;
        for (let mD = aD.length - 1; mD >= 0; mD--) {
          let kD = aD[mD](DD);
          kD && Object.keys(kD).length && (cD = PE(cD, NE(ED, kD, DD.changes.newLength), !0))
        }
        return cD == DD ? DD : ME.create(ED, DD.changes, DD.selection, cD.effects, cD.annotations, cD.scrollIntoView)
      }(aD ? function(DD) {
        let ED = DD.startState,
          aD = !0;
        for (let mD of ED.facet(CE)) {
          let ED = mD(DD);
          if (!1 === ED) {
            aD = !1;
            break
          }
          Array.isArray(ED) && (aD = !0 === aD ? ED : AE(aD, ED))
        }
        if (!0 !== aD) {
          let cD, mD;
          if (!1 === aD) mD = DD.changes.invertedDesc, cD = qD.empty(ED.doc.length);
          else {
            let ED = DD.changes.filter(aD);
            cD = ED.changes, mD = ED.filtered.mapDesc(ED.changes).invertedDesc
          }
          DD = ME.create(ED, cD, DD.selection && DD.selection.map(mD), wE.mapEffects(DD.effects, mD), DD.annotations, DD.scrollIntoView)
        }
        let cD = ED.facet(FE);
        for (let mD = cD.length - 1; mD >= 0; mD--) {
          let aD = cD[mD](DD);
          DD = aD instanceof ME ? aD : Array.isArray(aD) && 1 == aD.length && aD[0] instanceof ME ? aD[0] : GE(ED, KE(aD), !1)
        }
        return DD
      }(mD) : mD)
    }
    ME.time = eE.define(), ME.userEvent = eE.define(), ME.addToHistory = eE.define(), ME.remote = eE.define();
    const tE = [];

    function KE(DD) {
      return null == DD ? tE : Array.isArray(DD) ? DD : [DD]
    }
    var HE = function(DD) {
      return DD[DD.Word = 0] = "Word", DD[DD.Space = 1] = "Space", DD[DD.Other = 2] = "Other", DD
    }(HE || (HE = {}));
    const QE = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let rE;
    try {
      rE = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (aa) {}

    function qE(DD) {
      return ED => {
        if (!/\S/.test(ED)) return HE.Space;
        if (function(DD) {
            if (rE) return rE.test(DD);
            for (let ED = 0; ED < DD.length; ED++) {
              let aD = DD[ED];
              if (/\w/.test(aD) || aD > "\x80" && (aD.toUpperCase() != aD.toLowerCase() || QE.test(aD))) return !0
            }
            return !1
          }(ED)) return HE.Word;
        for (let aD = 0; aD < DD.length; aD++)
          if (ED.indexOf(DD[aD]) > -1) return HE.Word;
        return HE.Other
      }
    }
    class BE {
      constructor(DD, ED, aD, cD, mD, kD) {
        this.config = DD, this.doc = ED, this.selection = aD, this.values = cD, this.status = DD.statusTemplate.slice(), this.computeSlot = mD, kD && (kD._state = this);
        for (let TD = 0; TD < this.config.dynamicSlots.length; TD++) sE(this, TD << 1);
        this.computeSlot = null
      }
      field(DD) {
        let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          aD = this.config.address[DD.id];
        if (null != aD) return sE(this, aD), IE(this, aD);
        if (ED) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
        return GE(this, ED, !0)
      }
      applyTransaction(DD) {
        let ED, aD = this.config,
          {
            base: cD,
            compartments: mD
          } = aD;
        for (let TD of DD.effects) TD.is(TE.reconfigure) ? (aD && (mD = new Map, aD.compartments.forEach(((DD, ED) => mD.set(ED, DD))), aD = null), mD.set(TD.value.compartment, TD.value.extension)) : TD.is(wE.reconfigure) ? (aD = null, cD = TD.value) : TD.is(wE.appendConfig) && (aD = null, cD = KE(cD).concat(TD.value));
        if (aD) ED = DD.startState.values.slice();
        else {
          aD = nE.resolve(cD, mD, this), ED = new BE(aD, this.doc, this.selection, aD.dynamicSlots.map((() => null)), ((DD, ED) => ED.reconfigure(DD, this)), null).values
        }
        let kD = DD.startState.facet(yE) ? DD.newSelection : DD.newSelection.asSingle();
        new BE(aD, DD.newDoc, kD, ED, ((ED, aD) => aD.update(ED, DD)), DD)
      }
      replaceSelection(DD) {
        return "string" == typeof DD && (DD = this.toText(DD)), this.changeByRange((ED => ({
          changes: {
            from: ED.from,
            to: ED.to,
            insert: DD
          },
          range: iD.cursor(ED.from + DD.length)
        })))
      }
      changeByRange(DD) {
        let ED = this.selection,
          aD = DD(ED.zy[0]),
          cD = this.changes(aD.changes),
          mD = [aD.range],
          kD = KE(aD.effects);
        for (let TD = 1; TD < ED.zy.length; TD++) {
          let aD = DD(ED.zy[TD]),
            vD = this.changes(aD.changes),
            nD = vD.map(cD);
          for (let DD = 0; DD < TD; DD++) mD[DD] = mD[DD].map(nD);
          let sD = cD.mapDesc(vD, !0);
          mD.push(aD.range.map(sD)), cD = cD.compose(nD), kD = wE.mapEffects(kD, nD).concat(wE.mapEffects(KE(aD.effects), sD))
        }
        return {
          changes: cD,
          selection: iD.create(mD, ED.mainIndex),
          effects: kD
        }
      }
      changes() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return DD instanceof qD ? DD : qD.of(DD, this.doc.length, this.facet(BE.lineSeparator))
      }
      toText(DD) {
        return FD.of(DD.split(this.facet(BE.lineSeparator) || HD))
      }
      sliceDoc() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(DD, ED, this.lineBreak)
      }
      facet(DD) {
        let ED = this.config.address[DD.id];
        return null == ED ? DD.default : (sE(this, ED), IE(this, ED))
      }
      toJSON(DD) {
        let ED = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (DD)
          for (let aD in DD) {
            let cD = DD[aD];
            cD instanceof OD && null != this.config.address[cD.id] && (ED[aD] = cD.spec.toJSON(this.field(DD[aD]), this))
          }
        return ED
      }
      static fromJSON(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          aD = arguments.length > 2 ? arguments[2] : void 0;
        if (!DD || "string" != typeof DD.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let cD = [];
        if (aD)
          for (let mD in aD)
            if (Object.prototype.hasOwnProperty.call(DD, mD)) {
              let ED = aD[mD],
                kD = DD[mD];
              cD.push(ED.init((DD => ED.spec.fromJSON(kD, DD))))
            } return BE.create({
          doc: DD.doc,
          selection: iD.fromJSON(DD.selection),
          extensions: ED.extensions ? cD.concat([ED.extensions]) : cD
        })
      }
      static create() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          ED = nE.resolve(DD.extensions || [], new Map),
          aD = DD.doc instanceof FD ? DD.doc : FD.of((DD.doc || "").split(ED.staticFacet(BE.lineSeparator) || HD)),
          cD = DD.selection ? DD.selection instanceof iD ? DD.selection : iD.single(DD.selection.anchor, DD.selection.head) : iD.single(0);
        return zD(cD, aD.length), ED.staticFacet(yE) || (cD = cD.asSingle()), new BE(ED, aD, cD, ED.dynamicSlots.map((() => null)), ((DD, ED) => ED.create(DD)), null)
      }
      get tabSize() {
        return this.facet(BE.tabSize)
      }
      get lineBreak() {
        return this.facet(BE.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(VE)
      }
      phrase(DD) {
        for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
        for (let mD of this.facet(BE.phrases))
          if (Object.prototype.hasOwnProperty.call(mD, DD)) {
            DD = mD[DD];
            break
          } return aD.length && (DD = DD.replace(/\$(\$|\d*)/g, ((DD, ED) => {
          if ("$" == ED) return "$";
          let cD = +(ED || 1);
          return !cD || cD > aD.length ? DD : aD[cD - 1]
        }))), DD
      }
      languageDataAt(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          cD = [];
        for (let mD of this.facet(uE))
          for (let kD of mD(this, ED, aD)) Object.prototype.hasOwnProperty.call(kD, DD) && cD.push(kD[DD]);
        return cD
      }
      charCategorizer(DD) {
        let ED = this.languageDataAt("wordChars", DD);
        return qE(ED.length ? ED[0] : "")
      }
      wordAt(DD) {
        let {
          text: ED,
          from: aD,
          length: cD
        } = this.doc.lineAt(DD), mD = this.charCategorizer(DD), kD = DD - aD, TD = DD - aD;
        for (; kD > 0;) {
          let DD = ND(ED, kD, !1);
          if (mD(ED.slice(DD, kD)) != HE.Word) break;
          kD = DD
        }
        for (; TD < cD;) {
          let DD = ND(ED, TD);
          if (mD(ED.slice(TD, DD)) != HE.Word) break;
          TD = DD
        }
        return kD == TD ? null : iD.range(kD + aD, TD + aD)
      }
    }

    function JE(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        cD = {};
      for (let mD of DD)
        for (let DD of Object.keys(mD)) {
          let ED = mD[DD],
            kD = cD[DD];
          if (void 0 === kD) cD[DD] = ED;
          else if (kD === ED || void 0 === ED);
          else {
            if (!Object.hasOwnProperty.call(aD, DD)) throw new Error("Config merge conflict for field " + DD);
            cD[DD] = aD[DD](kD, ED)
          }
        }
      for (let mD in ED) void 0 === cD[mD] && (cD[mD] = ED[mD]);
      return cD
    }
    BE.allowMultipleSelections = yE, BE.tabSize = lD.define({
      combine: DD => DD.length ? DD[0] : 4
    }), BE.lineSeparator = SE, BE.readOnly = VE, BE.phrases = lD.define({
      compare(DD, ED) {
        let aD = Object.keys(DD),
          cD = Object.keys(ED);
        return aD.length == cD.length && aD.every((aD => DD[aD] == ED[aD]))
      }
    }), BE.languageData = uE, BE.changeFilter = CE, BE.transactionFilter = FE, BE.transactionExtender = jE, TE.reconfigure = wE.define();
    class RE {
      eq(DD) {
        return this == DD
      }
      range(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
        return oE.create(DD, ED, this)
      }
    }

    function XE(DD, ED) {
      return DD == ED || DD.constructor == ED.constructor && DD.eq(ED)
    }
    RE.prototype.startSide = RE.prototype.endSide = 0, RE.prototype.point = !1, RE.prototype.mapMode = QD.TrackDel;
    class oE {
      constructor(DD, ED, aD) {
        this.from = DD, this.to = ED, this.value = aD
      }
      static create(DD, ED, aD) {
        return new oE(DD, ED, aD)
      }
    }

    function LE(DD, ED) {
      return DD.from - ED.from || DD.value.startSide - ED.value.startSide
    }
    class xE {
      constructor(DD, ED, aD, cD) {
        this.from = DD, this.to = ED, this.value = aD, this.maxPoint = cD
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          mD = aD ? this.to : this.from;
        for (let kD = cD, TD = mD.length;;) {
          if (kD == TD) return kD;
          let cD = kD + TD >> 1,
            vD = mD[cD] - DD || (aD ? this.value[cD].endSide : this.value[cD].startSide) - ED;
          if (cD == kD) return vD >= 0 ? kD : TD;
          vD >= 0 ? TD = cD : kD = cD + 1
        }
      }
      between(DD, ED, aD, cD) {
        for (let mD = this.findIndex(ED, -1e9, !0), kD = this.findIndex(aD, 1e9, !1, mD); mD < kD; mD++)
          if (!1 === cD(this.from[mD] + DD, this.to[mD] + DD, this.value[mD])) return !1
      }
      map(DD, ED) {
        let aD = [],
          cD = [],
          mD = [],
          kD = -1,
          TD = -1;
        for (let vD = 0; vD < this.value.length; vD++) {
          let nD, sD, ID = this.value[vD],
            uD = this.from[vD] + DD,
            yD = this.to[vD] + DD;
          if (uD == yD) {
            let DD = ED.mapPos(uD, ID.startSide, ID.mapMode);
            if (null == DD) continue;
            if (nD = sD = DD, ID.startSide != ID.endSide && (sD = ED.mapPos(uD, ID.endSide), sD < nD)) continue
          } else if (nD = ED.mapPos(uD, ID.startSide), sD = ED.mapPos(yD, ID.endSide), nD > sD || nD == sD && ID.startSide > 0 && ID.endSide <= 0) continue;
          (sD - nD || ID.endSide - ID.startSide) < 0 || (kD < 0 && (kD = nD), ID.point && (TD = Math.max(TD, sD - nD)), aD.push(ID), cD.push(nD - kD), mD.push(sD - kD))
        }
        return {
          mapped: aD.length ? new xE(cD, mD, aD, TD) : null,
          pos: kD
        }
      }
    }
    class iE {
      constructor(DD, ED, aD, cD) {
        this.chunkPos = DD, this.chunk = ED, this.nextLayer = aD, this.maxPoint = cD
      }
      static create(DD, ED, aD, cD) {
        return new iE(DD, ED, aD, cD)
      }
      get length() {
        let DD = this.chunk.length - 1;
        return DD < 0 ? 0 : Math.max(this.chunkEnd(DD), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let DD = this.nextLayer.size;
        for (let ED of this.chunk) DD += ED.value.length;
        return DD
      }
      chunkEnd(DD) {
        return this.chunkPos[DD] + this.chunk[DD].length
      }
      update(DD) {
        let {
          add: ED = [],
          sort: aD = !1,
          filterFrom: cD = 0,
          filterTo: mD = this.length
        } = DD, kD = DD.filter;
        if (0 == ED.length && !kD) return this;
        if (aD && (ED = ED.slice().sort(LE)), this.isEmpty) return ED.length ? iE.of(ED) : this;
        let TD = new lE(this, null, -1).goto(0),
          vD = 0,
          nD = [],
          sD = new zE;
        for (; TD.value || vD < ED.length;)
          if (vD < ED.length && (TD.from - ED[vD].from || TD.startSide - ED[vD].value.startSide) >= 0) {
            let DD = ED[vD++];
            sD.addInner(DD.from, DD.to, DD.value) || nD.push(DD)
          } else 1 == TD.rangeIndex && TD.chunkIndex < this.chunk.length && (vD == ED.length || this.chunkEnd(TD.chunkIndex) < ED[vD].from) && (!kD || cD > this.chunkEnd(TD.chunkIndex) || mD < this.chunkPos[TD.chunkIndex]) && sD.addChunk(this.chunkPos[TD.chunkIndex], this.chunk[TD.chunkIndex]) ? TD.nextChunk() : ((!kD || cD > TD.to || mD < TD.from || kD(TD.from, TD.to, TD.value)) && (sD.addInner(TD.from, TD.to, TD.value) || nD.push(oE.create(TD.from, TD.to, TD.value))), TD.next());
        return sD.finishInner(this.nextLayer.isEmpty && !nD.length ? iE.empty : this.nextLayer.update({
          add: nD,
          filter: kD,
          filterFrom: cD,
          filterTo: mD
        }))
      }
      map(DD) {
        if (DD.empty || this.isEmpty) return this;
        let ED = [],
          aD = [],
          cD = -1;
        for (let kD = 0; kD < this.chunk.length; kD++) {
          let mD = this.chunkPos[kD],
            TD = this.chunk[kD],
            vD = DD.touchesRange(mD, mD + TD.length);
          if (!1 === vD) cD = Math.max(cD, TD.maxPoint), ED.push(TD), aD.push(DD.mapPos(mD));
          else if (!0 === vD) {
            let {
              mapped: kD,
              pos: vD
            } = TD.map(mD, DD);
            kD && (cD = Math.max(cD, kD.maxPoint), ED.push(kD), aD.push(vD))
          }
        }
        let mD = this.nextLayer.map(DD);
        return 0 == ED.length ? mD : new iE(aD, ED, mD || iE.empty, cD)
      }
      between(DD, ED, aD) {
        if (!this.isEmpty) {
          for (let cD = 0; cD < this.chunk.length; cD++) {
            let mD = this.chunkPos[cD],
              kD = this.chunk[cD];
            if (ED >= mD && DD <= mD + kD.length && !1 === kD.between(mD, DD - mD, ED - mD, aD)) return
          }
          this.nextLayer.between(DD, ED, aD)
        }
      }
      iter() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return hE.from([this]).goto(DD)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return hE.from(DD).goto(ED)
      }
      static compare(DD, ED, aD, cD) {
        let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          kD = DD.filter((DD => DD.maxPoint > 0 || !DD.isEmpty && DD.maxPoint >= mD)),
          TD = ED.filter((DD => DD.maxPoint > 0 || !DD.isEmpty && DD.maxPoint >= mD)),
          vD = fE(kD, TD, aD),
          nD = new UE(kD, vD, mD),
          sD = new UE(TD, vD, mD);
        aD.iterGaps(((DD, ED, aD) => pE(nD, DD, sD, ED, aD, cD))), aD.empty && 0 == aD.length && pE(nD, 0, sD, 0, 0, cD)
      }
      static eq(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          cD = arguments.length > 3 ? arguments[3] : void 0;
        null == cD && (cD = 999999999);
        let mD = DD.filter((DD => !DD.isEmpty && ED.indexOf(DD) < 0)),
          kD = ED.filter((ED => !ED.isEmpty && DD.indexOf(ED) < 0));
        if (mD.length != kD.length) return !1;
        if (!mD.length) return !0;
        let TD = fE(mD, kD),
          vD = new UE(mD, TD, 0).goto(aD),
          nD = new UE(kD, TD, 0).goto(aD);
        for (;;) {
          if (vD.to != nD.to || !gE(vD.active, nD.active) || vD.point && (!nD.point || !XE(vD.point, nD.point))) return !1;
          if (vD.to > cD) return !0;
          vD.next(), nD.next()
        }
      }
      static spans(DD, ED, aD, cD) {
        let mD = new UE(DD, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(ED),
          kD = ED,
          TD = mD.openStart;
        for (;;) {
          let DD = Math.min(mD.to, aD);
          if (mD.point) {
            let aD = mD.activeForPoint(mD.to),
              vD = mD.pointFrom < ED ? aD.length + 1 : mD.point.startSide < 0 ? aD.length : Math.min(aD.length, TD);
            cD.point(kD, DD, mD.point, aD, vD, mD.pointRank), TD = Math.min(mD.openEnd(DD), aD.length)
          } else DD > kD && (cD.span(kD, DD, mD.active, TD), TD = mD.openEnd(DD));
          if (mD.to > aD) return TD + (mD.point && mD.to > aD ? 1 : 0);
          kD = mD.to, mD.next()
        }
      }
      static of (DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          aD = new zE;
        for (let cD of DD instanceof oE ? [DD] : ED ? function(DD) {
            if (DD.length > 1)
              for (let ED = DD[0], aD = 1; aD < DD.length; aD++) {
                let cD = DD[aD];
                if (LE(ED, cD) > 0) return DD.slice().sort(LE);
                ED = cD
              }
            return DD
          }(DD) : DD) aD.add(cD.from, cD.to, cD.value);
        return aD.finish()
      }
      static join(DD) {
        if (!DD.length) return iE.empty;
        let ED = DD[DD.length - 1];
        for (let aD = DD.length - 2; aD >= 0; aD--)
          for (let cD = DD[aD]; cD != iE.empty; cD = cD.nextLayer) ED = new iE(cD.chunkPos, cD.chunk, ED, Math.max(cD.maxPoint, ED.maxPoint));
        return ED
      }
    }
    iE.empty = new iE([], [], null, -1), iE.empty.nextLayer = iE.empty;
    class zE {
      finishChunk(DD) {
        this.chunks.push(new xE(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, DD && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(DD, ED, aD) {
        this.addInner(DD, ED, aD) || (this.nextLayer || (this.nextLayer = new zE)).add(DD, ED, aD)
      }
      addInner(DD, ED, aD) {
        let cD = DD - this.lastTo || aD.startSide - this.last.endSide;
        if (cD <= 0 && (DD - this.lastFrom || aD.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(cD < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = DD), this.from.push(DD - this.chunkStart), this.to.push(ED - this.chunkStart), this.last = aD, this.lastFrom = DD, this.lastTo = ED, this.value.push(aD), aD.point && (this.maxPoint = Math.max(this.maxPoint, ED - DD)), !0)
      }
      addChunk(DD, ED) {
        if ((DD - this.lastTo || ED.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, ED.maxPoint), this.chunks.push(ED), this.chunkPos.push(DD);
        let aD = ED.value.length - 1;
        return this.last = ED.value[aD], this.lastFrom = ED.from[aD] + DD, this.lastTo = ED.to[aD] + DD, !0
      }
      finish() {
        return this.finishInner(iE.empty)
      }
      finishInner(DD) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return DD;
        let ED = iE.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(DD) : DD, this.setMaxPoint);
        return this.from = null, ED
      }
    }

    function fE(DD, ED, aD) {
      let cD = new Map;
      for (let kD of DD)
        for (let DD = 0; DD < kD.chunk.length; DD++) kD.chunk[DD].maxPoint <= 0 && cD.set(kD.chunk[DD], kD.chunkPos[DD]);
      let mD = new Set;
      for (let kD of ED)
        for (let DD = 0; DD < kD.chunk.length; DD++) {
          let ED = cD.get(kD.chunk[DD]);
          null == ED || (aD ? aD.mapPos(ED) : ED) != kD.chunkPos[DD] || (null === aD || void 0 === aD ? void 0 : aD.touchesRange(ED, ED + kD.chunk[DD].length)) || mD.add(kD.chunk[DD])
        }
      return mD
    }
    class lE {
      constructor(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = DD, this.skip = ED, this.minPoint = aD, this.rank = cD
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(DD, ED, !1), this
      }
      gotoInner(DD, ED, aD) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let ED = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(ED) || this.layer.chunkEnd(this.chunkIndex) < DD || ED.maxPoint < this.minPoint)) break;
          this.chunkIndex++, aD = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let cD = this.layer.chunk[this.chunkIndex].findIndex(DD - this.layer.chunkPos[this.chunkIndex], ED, !0);
          (!aD || this.rangeIndex < cD) && this.setRangeIndex(cD)
        }
        this.next()
      }
      forward(DD, ED) {
        (this.to - DD || this.endSide - ED) < 0 && this.gotoInner(DD, ED, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let DD = this.layer.chunkPos[this.chunkIndex],
              ED = this.layer.chunk[this.chunkIndex],
              aD = DD + ED.from[this.rangeIndex];
            if (this.from = aD, this.to = DD + ED.to[this.rangeIndex], this.value = ED.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
          }
        }
      }
      setRangeIndex(DD) {
        if (DD == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = DD
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(DD) {
        return this.from - DD.from || this.startSide - DD.startSide || this.rank - DD.rank || this.to - DD.to || this.endSide - DD.endSide
      }
    }
    class hE {
      constructor(DD) {
        this.heap = DD
      }
      static from(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          cD = [];
        for (let mD = 0; mD < DD.length; mD++)
          for (let kD = DD[mD]; !kD.isEmpty; kD = kD.nextLayer) kD.maxPoint >= aD && cD.push(new lE(kD, ED, aD, mD));
        return 1 == cD.length ? cD[0] : new hE(cD)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let aD of this.heap) aD.goto(DD, ED);
        for (let aD = this.heap.length >> 1; aD >= 0; aD--) YE(this.heap, aD);
        return this.next(), this
      }
      forward(DD, ED) {
        for (let aD of this.heap) aD.forward(DD, ED);
        for (let aD = this.heap.length >> 1; aD >= 0; aD--) YE(this.heap, aD);
        (this.to - DD || this.value.endSide - ED) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let DD = this.heap[0];
          this.from = DD.from, this.to = DD.to, this.value = DD.value, this.rank = DD.rank, DD.value && DD.next(), YE(this.heap, 0)
        }
      }
    }

    function YE(DD, ED) {
      for (let aD = DD[ED];;) {
        let cD = 1 + (ED << 1);
        if (cD >= DD.length) break;
        let mD = DD[cD];
        if (cD + 1 < DD.length && mD.compare(DD[cD + 1]) >= 0 && (mD = DD[cD + 1], cD++), aD.compare(mD) < 0) break;
        DD[cD] = aD, DD[ED] = mD, ED = cD
      }
    }
    class UE {
      constructor(DD, ED, aD) {
        this.minPoint = aD, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = hE.from(DD, ED, aD)
      }
      goto(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(DD, ED), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = DD, this.endSide = ED, this.openStart = -1, this.next(), this
      }
      forward(DD, ED) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - DD || this.active[this.minActive].endSide - ED) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(DD, ED)
      }
      removeActive(DD) {
        ZE(this.active, DD), ZE(this.activeTo, DD), ZE(this.activeRank, DD), this.minActive = dE(this.active, this.activeTo)
      }
      addActive(DD) {
        let ED = 0,
          {
            value: aD,
            to: cD,
            rank: mD
          } = this.cursor;
        for (; ED < this.activeRank.length && (mD - this.activeRank[ED] || cD - this.activeTo[ED]) > 0;) ED++;
        OE(this.active, ED, aD), OE(this.activeTo, ED, cD), OE(this.activeRank, ED, mD), DD && OE(DD, ED, this.cursor.from), this.minActive = dE(this.active, this.activeTo)
      }
      next() {
        let DD = this.to,
          ED = this.point;
        this.point = null;
        let aD = this.openStart < 0 ? [] : null;
        for (;;) {
          let cD = this.minActive;
          if (cD > -1 && (this.activeTo[cD] - this.cursor.from || this.active[cD].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[cD] > DD) {
              this.to = this.activeTo[cD], this.endSide = this.active[cD].endSide;
              break
            }
            this.removeActive(cD), aD && ZE(aD, cD)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > DD) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let DD = this.cursor.value;
              if (DD.point) {
                if (!(ED && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = DD, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = DD.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(aD), this.cursor.next()
            }
          }
        }
        if (aD) {
          this.openStart = 0;
          for (let ED = aD.length - 1; ED >= 0 && aD[ED] < DD; ED--) this.openStart++
        }
      }
      activeForPoint(DD) {
        if (!this.active.length) return this.active;
        let ED = [];
        for (let aD = this.active.length - 1; aD >= 0 && !(this.activeRank[aD] < this.pointRank); aD--)(this.activeTo[aD] > DD || this.activeTo[aD] == DD && this.active[aD].endSide >= this.point.endSide) && ED.push(this.active[aD]);
        return ED.reverse()
      }
      openEnd(DD) {
        let ED = 0;
        for (let aD = this.activeTo.length - 1; aD >= 0 && this.activeTo[aD] > DD; aD--) ED++;
        return ED
      }
    }

    function pE(DD, ED, aD, cD, mD, kD) {
      DD.goto(ED), aD.goto(cD);
      let TD = cD + mD,
        vD = cD,
        nD = cD - ED,
        sD = !!kD.boundChange;
      for (let ID = !1;;) {
        let ED = DD.to + nD - aD.to,
          cD = ED || DD.endSide - aD.endSide,
          mD = cD < 0 ? DD.to + nD : aD.to,
          uD = Math.min(mD, TD);
        if (DD.point || aD.point ? (DD.point && aD.point && XE(DD.point, aD.point) && gE(DD.activeForPoint(DD.to), aD.activeForPoint(aD.to)) || kD.comparePoint(vD, uD, DD.point, aD.point), ID = !1) : (ID && kD.boundChange(vD), uD > vD && !gE(DD.active, aD.active) && kD.compareRange(vD, uD, DD.active, aD.active), sD && uD < TD && (ED || DD.openEnd(mD) != aD.openEnd(mD)) && (ID = !0)), mD > TD) break;
        vD = mD, cD <= 0 && DD.next(), cD >= 0 && aD.next()
      }
    }

    function gE(DD, ED) {
      if (DD.length != ED.length) return !1;
      for (let aD = 0; aD < DD.length; aD++)
        if (DD[aD] != ED[aD] && !XE(DD[aD], ED[aD])) return !1;
      return !0
    }

    function ZE(DD, ED) {
      for (let aD = ED, cD = DD.length - 1; aD < cD; aD++) DD[aD] = DD[aD + 1];
      DD.pop()
    }

    function OE(DD, ED, aD) {
      for (let cD = DD.length - 1; cD >= ED; cD--) DD[cD + 1] = DD[cD];
      DD[ED] = aD
    }

    function dE(DD, ED) {
      let aD = -1,
        cD = 1e9;
      for (let mD = 0; mD < ED.length; mD++)(ED[mD] - cD || DD[mD].endSide - DD[aD].endSide) < 0 && (aD = mD, cD = ED[mD]);
      return aD
    }

    function Da(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DD.length,
        cD = 0;
      for (let mD = 0; mD < aD && mD < DD.length;) 9 == DD.charCodeAt(mD) ? (cD += ED - cD % ED, mD++) : (cD++, mD = ND(DD, mD));
      return cD
    }

    function Ea(DD, ED, aD, cD) {
      for (let mD = 0, kD = 0;;) {
        if (kD >= ED) return mD;
        if (mD == DD.length) break;
        kD += 9 == DD.charCodeAt(mD) ? aD - kD % aD : 1, mD = ND(DD, mD)
      }
      return !0 === cD ? -1 : DD.length
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);