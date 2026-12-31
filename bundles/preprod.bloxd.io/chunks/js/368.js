export const id = 368;
export const ids = [368];
export const modules = {
  55719: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => fp,
      f: () => uU,
      ChangeSet: () => YU,
      j: () => Np,
      n: () => QU,
      o: () => ip,
      s: () => yU,
      w: () => BU,
      A: () => dp,
      F: () => kp,
      E: () => gp,
      I: () => ep,
      L: () => lp,
      P: () => Up,
      T: () => KU,
      W: () => Rp,
      Y: () => IU,
      ab: () => xU,
      db: () => jp,
      eb: () => Ha,
      ib: () => FU,
      kb: () => sa,
      mb: () => ZU
    });
    let EU = [],
      cU = [];

    function XU(UU) {
      if (UU < 768) return !1;
      for (let pU = 0, aU = EU.length;;) {
        let XU = pU + aU >> 1;
        if (UU < EU[XU]) aU = XU;
        else {
          if (!(UU >= cU[XU])) return !0;
          pU = XU + 1
        }
        if (pU == aU) return !1
      }
    }

    function dU(UU) {
      return UU >= 127462 && UU <= 127487
    }(() => {
      let UU = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((UU => UU ? parseInt(UU, 36) : 1));
      for (let pU = 0, aU = 0; pU < UU.length; pU++)(pU % 2 ? cU : EU).push(aU += UU[pU])
    })();
    const HU = 8205;

    function sU(UU, pU) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? hU : DU)(UU, pU, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function hU(UU, pU, aU) {
      if (pU == UU.length) return pU;
      pU && AU(UU.charCodeAt(pU)) && nU(UU.charCodeAt(pU - 1)) && pU--;
      let EU = vU(UU, pU);
      for (pU += MU(EU); pU < UU.length;) {
        let cU = vU(UU, pU);
        if (EU == HU || cU == HU || aU && XU(cU)) pU += MU(cU), EU = cU;
        else {
          if (!dU(cU)) break;
          {
            let aU = 0,
              EU = pU - 2;
            for (; EU >= 0 && dU(vU(UU, EU));) aU++, EU -= 2;
            if (aU % 2 == 0) break;
            pU += 2
          }
        }
      }
      return pU
    }

    function DU(UU, pU, aU) {
      for (; pU > 0;) {
        let EU = hU(UU, pU - 2, aU);
        if (EU < pU) return EU;
        pU--
      }
      return 0
    }

    function vU(UU, pU) {
      let aU = UU.charCodeAt(pU);
      if (!nU(aU) || pU + 1 == UU.length) return aU;
      let EU = UU.charCodeAt(pU + 1);
      return AU(EU) ? EU - 56320 + (aU - 55296 << 10) + 65536 : aU
    }

    function AU(UU) {
      return UU >= 56320 && UU < 57344
    }

    function nU(UU) {
      return UU >= 55296 && UU < 56320
    }

    function MU(UU) {
      return UU < 65536 ? 1 : 2
    }
    class KU {
      lineAt(UU) {
        if (UU < 0 || UU > this.length) throw new RangeError(`Invalid position ${UU} in document of length ${this.length}`);
        return this.lineInner(UU, !1, 1, 0)
      }
      line(UU) {
        if (UU < 1 || UU > this.lines) throw new RangeError(`Invalid line number ${UU} in ${this.lines}-line document`);
        return this.lineInner(UU, !0, 1, 0)
      }
      replace(UU, pU, aU) {
        [UU, pU] = RU(this, UU, pU);
        let EU = [];
        return this.decompose(0, UU, EU, 2), aU.length && aU.decompose(0, aU.length, EU, 3), this.decompose(pU, this.length, EU, 1), bU.from(EU, this.length - (pU - UU) + aU.length)
      }
      append(UU) {
        return this.replace(this.length, this.length, UU)
      }
      slice(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [UU, pU] = RU(this, UU, pU);
        let aU = [];
        return this.decompose(UU, pU, aU, 0), bU.from(aU, pU - UU)
      }
      eq(UU) {
        if (UU == this) return !0;
        if (UU.length != this.length || UU.lines != this.lines) return !1;
        let pU = this.scanIdentical(UU, 1),
          aU = this.length - this.scanIdentical(UU, -1),
          EU = new fU(this),
          cU = new fU(UU);
        for (let XU = pU, dU = pU;;) {
          if (EU.next(XU), cU.next(XU), XU = 0, EU.lineBreak != cU.lineBreak || EU.done != cU.done || EU.value != cU.value) return !1;
          if (dU += EU.value.length, EU.done || dU >= aU) return !0
        }
      }
      iter() {
        return new fU(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new WU(this, UU, pU)
      }
      iterLines(UU, pU) {
        let aU;
        if (null == UU) aU = this.iter();
        else {
          null == pU && (pU = this.lines + 1);
          let EU = this.line(UU).from;
          aU = this.iterRange(EU, Math.max(EU, pU == this.lines + 1 ? this.length : pU <= 1 ? 0 : this.line(pU - 1).to))
        }
        return new qU(aU)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let UU = [];
        return this.flatten(UU), UU
      }
      constructor() {}
      static of (UU) {
        if (0 == UU.length) throw new RangeError("A document must have at least one line");
        return 1 != UU.length || UU[0] ? UU.length <= 32 ? new VU(UU) : bU.from(VU.split(UU, [])) : KU.empty
      }
    }
    class VU extends KU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CU(UU);
        super(), this.text = UU, this.length = pU
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(UU, pU, aU, EU) {
        for (let cU = 0;; cU++) {
          let XU = this.text[cU],
            dU = EU + XU.length;
          if ((pU ? aU : dU) >= UU) return new lU(EU, dU, aU, XU);
          EU = dU + 1, aU++
        }
      }
      decompose(UU, pU, aU, EU) {
        let cU = UU <= 0 && pU >= this.length ? this : new VU(TU(this.text, UU, pU), Math.min(pU, this.length) - Math.max(0, UU));
        if (1 & EU) {
          let UU = aU.pop(),
            pU = rU(cU.text, UU.text.slice(), 0, cU.length);
          if (pU.length <= 32) aU.push(new VU(pU, UU.length + cU.length));
          else {
            let UU = pU.length >> 1;
            aU.push(new VU(pU.slice(0, UU)), new VU(pU.slice(UU)))
          }
        } else aU.push(cU)
      }
      replace(UU, pU, aU) {
        if (!(aU instanceof VU)) return super.replace(UU, pU, aU);
        [UU, pU] = RU(this, UU, pU);
        let EU = rU(this.text, rU(aU.text, TU(this.text, 0, UU)), pU),
          cU = this.length + aU.length - (pU - UU);
        return EU.length <= 32 ? new VU(EU, cU) : bU.from(VU.split(EU, []), cU)
      }
      sliceString(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [UU, pU] = RU(this, UU, pU);
        let EU = "";
        for (let cU = 0, XU = 0; cU <= pU && XU < this.text.length; XU++) {
          let dU = this.text[XU],
            HU = cU + dU.length;
          cU > UU && XU && (EU += aU), UU < HU && pU > cU && (EU += dU.slice(Math.max(0, UU - cU), pU - cU)), cU = HU + 1
        }
        return EU
      }
      flatten(UU) {
        for (let pU of this.text) UU.push(pU)
      }
      scanIdentical() {
        return 0
      }
      static split(UU, pU) {
        let aU = [],
          EU = -1;
        for (let cU of UU) aU.push(cU), EU += cU.length + 1, 32 == aU.length && (pU.push(new VU(aU, EU)), aU = [], EU = -1);
        return EU > -1 && pU.push(new VU(aU, EU)), pU
      }
    }
    class bU extends KU {
      constructor(UU, pU) {
        super(), this.children = UU, this.length = pU, this.lines = 0;
        for (let aU of UU) this.lines += aU.lines
      }
      lineInner(UU, pU, aU, EU) {
        for (let cU = 0;; cU++) {
          let XU = this.children[cU],
            dU = EU + XU.length,
            HU = aU + XU.lines - 1;
          if ((pU ? HU : dU) >= UU) return XU.lineInner(UU, pU, aU, EU);
          EU = dU + 1, aU = HU + 1
        }
      }
      decompose(UU, pU, aU, EU) {
        for (let cU = 0, XU = 0; XU <= pU && cU < this.children.length; cU++) {
          let dU = this.children[cU],
            HU = XU + dU.length;
          if (UU <= HU && pU >= XU) {
            let cU = EU & ((XU <= UU ? 1 : 0) | (HU >= pU ? 2 : 0));
            XU >= UU && HU <= pU && !cU ? aU.push(dU) : dU.decompose(UU - XU, pU - XU, aU, cU)
          }
          XU = HU + 1
        }
      }
      replace(UU, pU, aU) {
        if ([UU, pU] = RU(this, UU, pU), aU.lines < this.lines)
          for (let EU = 0, cU = 0; EU < this.children.length; EU++) {
            let XU = this.children[EU],
              dU = cU + XU.length;
            if (UU >= cU && pU <= dU) {
              let HU = XU.replace(UU - cU, pU - cU, aU),
                sU = this.lines - XU.lines + HU.lines;
              if (HU.lines < sU >> 4 && HU.lines > sU >> 6) {
                let cU = this.children.slice();
                return cU[EU] = HU, new bU(cU, this.length - (pU - UU) + aU.length)
              }
              return super.replace(cU, dU, HU)
            }
            cU = dU + 1
          }
        return super.replace(UU, pU, aU)
      }
      sliceString(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [UU, pU] = RU(this, UU, pU);
        let EU = "";
        for (let cU = 0, XU = 0; cU < this.children.length && XU <= pU; cU++) {
          let dU = this.children[cU],
            HU = XU + dU.length;
          XU > UU && cU && (EU += aU), UU < HU && pU > XU && (EU += dU.sliceString(UU - XU, pU - XU, aU)), XU = HU + 1
        }
        return EU
      }
      flatten(UU) {
        for (let pU of this.children) pU.flatten(UU)
      }
      scanIdentical(UU, pU) {
        if (!(UU instanceof bU)) return 0;
        let aU = 0,
          [EU, cU, XU, dU] = pU > 0 ? [0, 0, this.children.length, UU.children.length] : [this.children.length - 1, UU.children.length - 1, -1, -1];
        for (;; EU += pU, cU += pU) {
          if (EU == XU || cU == dU) return aU;
          let HU = this.children[EU],
            sU = UU.children[cU];
          if (HU != sU) return aU + HU.scanIdentical(sU, pU);
          aU += HU.length + 1
        }
      }
      static from(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.reduce(((UU, pU) => UU + pU.length + 1), -1),
          aU = 0;
        for (let AU of UU) aU += AU.lines;
        if (aU < 32) {
          let aU = [];
          for (let pU of UU) pU.flatten(aU);
          return new VU(aU, pU)
        }
        let EU = Math.max(32, aU >> 5),
          cU = EU << 1,
          XU = EU >> 1,
          dU = [],
          HU = 0,
          sU = -1,
          hU = [];

        function DU(UU) {
          let pU;
          if (UU.lines > cU && UU instanceof bU)
            for (let aU of UU.children) DU(aU);
          else UU.lines > XU && (HU > XU || !HU) ? (vU(), dU.push(UU)) : UU instanceof VU && HU && (pU = hU[hU.length - 1]) instanceof VU && UU.lines + pU.lines <= 32 ? (HU += UU.lines, sU += UU.length + 1, hU[hU.length - 1] = new VU(pU.text.concat(UU.text), pU.length + 1 + UU.length)) : (HU + UU.lines > EU && vU(), HU += UU.lines, sU += UU.length + 1, hU.push(UU))
        }

        function vU() {
          0 != HU && (dU.push(1 == hU.length ? hU[0] : bU.from(hU, sU)), sU = -1, HU = hU.length = 0)
        }
        for (let AU of UU) DU(AU);
        return vU(), 1 == dU.length ? dU[0] : new bU(dU, pU)
      }
    }

    function CU(UU) {
      let pU = -1;
      for (let aU of UU) pU += aU.length + 1;
      return pU
    }

    function rU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let cU = 0, XU = 0, dU = !0; XU < UU.length && cU <= EU; XU++) {
        let HU = UU[XU],
          sU = cU + HU.length;
        sU >= aU && (sU > EU && (HU = HU.slice(0, EU - cU)), cU < aU && (HU = HU.slice(aU - cU)), dU ? (pU[pU.length - 1] += HU, dU = !1) : pU.push(HU)), cU = sU + 1
      }
      return pU
    }

    function TU(UU, pU, aU) {
      return rU(UU, [""], pU, aU)
    }
    KU.empty = new VU([""], 0);
    class fU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = pU, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [UU], this.offsets = [pU > 0 ? 1 : (UU instanceof VU ? UU.text.length : UU.children.length) << 1]
      }
      nextInner(UU, pU) {
        for (this.done = this.lineBreak = !1;;) {
          let aU = this.nodes.length - 1,
            EU = this.nodes[aU],
            cU = this.offsets[aU],
            XU = cU >> 1,
            dU = EU instanceof VU ? EU.text.length : EU.children.length;
          if (XU == (pU > 0 ? dU : 0)) {
            if (0 == aU) return this.done = !0, this.value = "", this;
            pU > 0 && this.offsets[aU - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & cU) == (pU > 0 ? 0 : 1)) {
            if (this.offsets[aU] += pU, 0 == UU) return this.lineBreak = !0, this.value = "\n", this;
            UU--
          } else if (EU instanceof VU) {
            let cU = EU.text[XU + (pU < 0 ? -1 : 0)];
            if (this.offsets[aU] += pU, cU.length > Math.max(0, UU)) return this.value = 0 == UU ? cU : pU > 0 ? cU.slice(UU) : cU.slice(0, cU.length - UU), this;
            UU -= cU.length
          } else {
            let cU = EU.children[XU + (pU < 0 ? -1 : 0)];
            UU > cU.length ? (UU -= cU.length, this.offsets[aU] += pU) : (pU < 0 && this.offsets[aU]--, this.nodes.push(cU), this.offsets.push(pU > 0 ? 1 : (cU instanceof VU ? cU.text.length : cU.children.length) << 1))
          }
        }
      }
      next() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return UU < 0 && (this.nextInner(-UU, -this.dir), UU = this.value.length), this.nextInner(UU, this.dir)
      }
    }
    class WU {
      constructor(UU, pU, aU) {
        this.value = "", this.done = !1, this.cursor = new fU(UU, pU > aU ? -1 : 1), this.pos = pU > aU ? UU.length : 0, this.from = Math.min(pU, aU), this.to = Math.max(pU, aU)
      }
      nextInner(UU, pU) {
        if (pU < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        UU += Math.max(0, pU < 0 ? this.pos - this.to : this.from - this.pos);
        let aU = pU < 0 ? this.pos - this.from : this.to - this.pos;
        UU > aU && (UU = aU), aU -= UU;
        let {
          value: EU
        } = this.cursor.next(UU);
        return this.pos += (EU.length + UU) * pU, this.value = EU.length <= aU ? EU : pU < 0 ? EU.slice(EU.length - aU) : EU.slice(0, aU), this.done = !this.value, this
      }
      next() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return UU < 0 ? UU = Math.max(UU, this.from - this.pos) : UU > 0 && (UU = Math.min(UU, this.to - this.pos)), this.nextInner(UU, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class qU {
      constructor(UU) {
        this.inner = UU, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: pU,
            lineBreak: aU,
            value: EU
          } = this.inner.next(UU);
        return pU && this.afterBreak ? (this.value = "", this.afterBreak = !1) : pU ? (this.done = !0, this.value = "") : aU ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = EU, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (KU.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, fU.prototype[Symbol.iterator] = WU.prototype[Symbol.iterator] = qU.prototype[Symbol.iterator] = function() {
      return this
    });
    class lU {
      constructor(UU, pU, aU, EU) {
        this.from = UU, this.to = pU, this.number = aU, this.text = EU
      }
      get length() {
        return this.to - this.from
      }
    }

    function RU(UU, pU, aU) {
      return [pU = Math.max(0, Math.min(UU.length, pU)), Math.max(pU, Math.min(UU.length, aU))]
    }

    function FU(UU, pU) {
      return sU(UU, pU, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function PU(UU) {
      return UU >= 56320 && UU < 57344
    }

    function IU(UU, pU) {
      let aU = UU.charCodeAt(pU);
      if (!((EU = aU) >= 55296 && EU < 56320) || pU + 1 == UU.length) return aU;
      var EU;
      let cU = UU.charCodeAt(pU + 1);
      return PU(cU) ? cU - 56320 + (aU - 55296 << 10) + 65536 : aU
    }

    function ZU(UU) {
      return UU <= 65535 ? String.fromCharCode(UU) : (UU -= 65536, String.fromCharCode(55296 + (UU >> 10), 56320 + (1023 & UU)))
    }

    function xU(UU) {
      return UU < 65536 ? 1 : 2
    }
    const zU = /\r\n?|\n/;
    var BU = function(UU) {
      return UU[UU.Simple = 0] = "Simple", UU[UU.TrackDel = 1] = "TrackDel", UU[UU.TrackBefore = 2] = "TrackBefore", UU[UU.TrackAfter = 3] = "TrackAfter", UU
    }(BU || (BU = {}));
    class uU {
      constructor(UU) {
        this.sections = UU
      }
      get length() {
        let UU = 0;
        for (let pU = 0; pU < this.sections.length; pU += 2) UU += this.sections[pU];
        return UU
      }
      get newLength() {
        let UU = 0;
        for (let pU = 0; pU < this.sections.length; pU += 2) {
          let aU = this.sections[pU + 1];
          UU += aU < 0 ? this.sections[pU] : aU
        }
        return UU
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(UU) {
        for (let pU = 0, aU = 0, EU = 0; pU < this.sections.length;) {
          let cU = this.sections[pU++],
            XU = this.sections[pU++];
          XU < 0 ? (UU(aU, EU, cU), EU += cU) : EU += XU, aU += cU
        }
      }
      iterChangedRanges(UU) {
        GU(this, UU, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let UU = [];
        for (let pU = 0; pU < this.sections.length;) {
          let aU = this.sections[pU++],
            EU = this.sections[pU++];
          EU < 0 ? UU.push(aU, EU) : UU.push(EU, aU)
        }
        return new uU(UU)
      }
      composeDesc(UU) {
        return this.empty ? UU : UU.empty ? this : iU(this, UU)
      }
      mapDesc(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return UU.empty ? this : SU(this, UU, pU)
      }
      mapPos(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : BU.Simple,
          EU = 0,
          cU = 0;
        for (let XU = 0; XU < this.sections.length;) {
          let dU = this.sections[XU++],
            HU = this.sections[XU++],
            sU = EU + dU;
          if (HU < 0) {
            if (sU > UU) return cU + (UU - EU);
            cU += dU
          } else {
            if (aU != BU.Simple && sU >= UU && (aU == BU.TrackDel && EU < UU && sU > UU || aU == BU.TrackBefore && EU < UU || aU == BU.TrackAfter && sU > UU)) return null;
            if (sU > UU || sU == UU && pU < 0 && !dU) return UU == EU || pU < 0 ? cU : cU + HU;
            cU += HU
          }
          EU = sU
        }
        if (UU > EU) throw new RangeError(`Position ${UU} is out of range for changeset of length ${EU}`);
        return cU
      }
      touchesRange(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        for (let aU = 0, EU = 0; aU < this.sections.length && EU <= pU;) {
          let cU = EU + this.sections[aU++];
          if (this.sections[aU++] >= 0 && EU <= pU && cU >= UU) return !(EU < UU && cU > pU) || "cover";
          EU = cU
        }
        return !1
      }
      toString() {
        let UU = "";
        for (let pU = 0; pU < this.sections.length;) {
          let aU = this.sections[pU++],
            EU = this.sections[pU++];
          UU += (UU ? " " : "") + aU + (EU >= 0 ? ":" + EU : "")
        }
        return UU
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(UU) {
        if (!Array.isArray(UU) || UU.length % 2 || UU.some((UU => "number" != typeof UU))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new uU(UU)
      }
      static create(UU) {
        return new uU(UU)
      }
    }
    class YU extends uU {
      constructor(UU, pU) {
        super(UU), this.inserted = pU
      }
      apply(UU) {
        if (this.length != UU.length) throw new RangeError("Applying change set to a document with the wrong length");
        return GU(this, ((pU, aU, EU, cU, XU) => UU = UU.replace(EU, EU + (aU - pU), XU)), !1), UU
      }
      mapDesc(UU) {
        return SU(this, UU, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(UU) {
        let pU = this.sections.slice(),
          aU = [];
        for (let EU = 0, cU = 0; EU < pU.length; EU += 2) {
          let XU = pU[EU],
            dU = pU[EU + 1];
          if (dU >= 0) {
            pU[EU] = dU, pU[EU + 1] = XU;
            let HU = EU >> 1;
            for (; aU.length < HU;) aU.push(KU.empty);
            aU.push(XU ? UU.slice(cU, cU + XU) : KU.empty)
          }
          cU += XU
        }
        return new YU(pU, aU)
      }
      compose(UU) {
        return this.empty ? UU : UU.empty ? this : iU(this, UU, !0)
      }
      map(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return UU.empty ? this : SU(this, UU, pU, !0)
      }
      iterChanges(UU) {
        GU(this, UU, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return uU.create(this.sections)
      }
      filter(UU) {
        let pU = [],
          aU = [],
          EU = [],
          cU = new jU(this);
        UU: for (let XU = 0, dU = 0;;) {
          let HU = XU == UU.length ? 1e9 : UU[XU++];
          for (; dU < HU || dU == HU && 0 == cU.len;) {
            if (cU.done) break UU;
            let UU = Math.min(cU.len, HU - dU);
            NU(EU, UU, -1);
            let XU = -1 == cU.ins ? -1 : 0 == cU.off ? cU.ins : 0;
            NU(pU, UU, XU), XU > 0 && LU(aU, pU, cU.text), cU.forward(UU), dU += UU
          }
          let sU = UU[XU++];
          for (; dU < sU;) {
            if (cU.done) break UU;
            let UU = Math.min(cU.len, sU - dU);
            NU(pU, UU, -1), NU(EU, UU, -1 == cU.ins ? -1 : 0 == cU.off ? cU.ins : 0), cU.forward(UU), dU += UU
          }
        }
        return {
          changes: new YU(pU, aU),
          filtered: uU.create(EU)
        }
      }
      toJSON() {
        let UU = [];
        for (let pU = 0; pU < this.sections.length; pU += 2) {
          let aU = this.sections[pU],
            EU = this.sections[pU + 1];
          EU < 0 ? UU.push(aU) : 0 == EU ? UU.push([aU]) : UU.push([aU].concat(this.inserted[pU >> 1].toJSON()))
        }
        return UU
      }
      static of (UU, pU, aU) {
        let EU = [],
          cU = [],
          XU = 0,
          dU = null;

        function HU() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !EU.length) return;
          XU < pU && NU(EU, pU - XU, -1);
          let UU = new YU(EU, cU);
          dU = dU ? dU.compose(UU.map(dU)) : UU, EU = [], cU = [], XU = 0
        }
        return function UU(sU) {
          if (Array.isArray(sU))
            for (let pU of sU) UU(pU);
          else if (sU instanceof YU) {
            if (sU.length != pU) throw new RangeError(`Mismatched change set length (got ${sU.length}, expected ${pU})`);
            HU(), dU = dU ? dU.compose(sU.map(dU)) : sU
          } else {
            let {
              from: UU,
              to: dU = UU,
              insert: hU
            } = sU;
            if (UU > dU || UU < 0 || dU > pU) throw new RangeError(`Invalid change range ${UU} to ${dU} (in doc of length ${pU})`);
            let DU = hU ? "string" == typeof hU ? KU.of(hU.split(aU || zU)) : hU : KU.empty,
              vU = DU.length;
            if (UU == dU && 0 == vU) return;
            UU < XU && HU(), UU > XU && NU(EU, UU - XU, -1), NU(EU, dU - UU, vU), LU(cU, EU, DU), XU = dU
          }
        }(UU), HU(!dU), dU
      }
      static empty(UU) {
        return new YU(UU ? [UU, -1] : [], [])
      }
      static fromJSON(UU) {
        if (!Array.isArray(UU)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let pU = [],
          aU = [];
        for (let EU = 0; EU < UU.length; EU++) {
          let cU = UU[EU];
          if ("number" == typeof cU) pU.push(cU, -1);
          else {
            if (!Array.isArray(cU) || "number" != typeof cU[0] || cU.some(((UU, pU) => pU && "string" != typeof UU))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == cU.length) pU.push(cU[0], 0);
            else {
              for (; aU.length < EU;) aU.push(KU.empty);
              aU[EU] = KU.of(cU.slice(1)), pU.push(cU[0], aU[EU].length)
            }
          }
        }
        return new YU(pU, aU)
      }
      static createSet(UU, pU) {
        return new YU(UU, pU)
      }
    }

    function NU(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == pU && aU <= 0) return;
      let cU = UU.length - 2;
      cU >= 0 && aU <= 0 && aU == UU[cU + 1] ? UU[cU] += pU : cU >= 0 && 0 == pU && 0 == UU[cU] ? UU[cU + 1] += aU : EU ? (UU[cU] += pU, UU[cU + 1] += aU) : UU.push(pU, aU)
    }

    function LU(UU, pU, aU) {
      if (0 == aU.length) return;
      let EU = pU.length - 2 >> 1;
      if (EU < UU.length) UU[UU.length - 1] = UU[UU.length - 1].append(aU);
      else {
        for (; UU.length < EU;) UU.push(KU.empty);
        UU.push(aU)
      }
    }

    function GU(UU, pU, aU) {
      let EU = UU.inserted;
      for (let cU = 0, XU = 0, dU = 0; dU < UU.sections.length;) {
        let HU = UU.sections[dU++],
          sU = UU.sections[dU++];
        if (sU < 0) cU += HU, XU += HU;
        else {
          let hU = cU,
            DU = XU,
            vU = KU.empty;
          for (; hU += HU, DU += sU, sU && EU && (vU = vU.append(EU[dU - 2 >> 1])), !(aU || dU == UU.sections.length || UU.sections[dU + 1] < 0);) HU = UU.sections[dU++], sU = UU.sections[dU++];
          pU(cU, hU, XU, DU, vU), cU = hU, XU = DU
        }
      }
    }

    function SU(UU, pU, aU) {
      let EU = [],
        cU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        XU = new jU(UU),
        dU = new jU(pU),
        HU = 0;
      for (let sU = -1;;) {
        if (++HU > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (XU.done && dU.len || dU.done && XU.len) throw new Error("Mismatched change set lengths");
        if (-1 == XU.ins && -1 == dU.ins) {
          let UU = Math.min(XU.len, dU.len);
          NU(EU, UU, -1), XU.forward(UU), dU.forward(UU)
        } else if (dU.ins >= 0 && (XU.ins < 0 || sU == XU.i || 0 == XU.off && (dU.len < XU.len || dU.len == XU.len && !aU))) {
          let UU = dU.len;
          for (NU(EU, dU.ins, -1); UU;) {
            if (++HU > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let pU = Math.min(XU.len, UU);
            XU.ins >= 0 && sU < XU.i && XU.len <= pU && (NU(EU, 0, XU.ins), cU && LU(cU, EU, XU.text), sU = XU.i), XU.forward(pU), UU -= pU
          }
          dU.next()
        } else {
          if (!(XU.ins >= 0)) {
            if (XU.done && dU.done) return cU ? YU.createSet(EU, cU) : uU.create(EU);
            throw new Error("Mismatched change set lengths")
          } {
            let UU = 0,
              pU = XU.len;
            for (; pU;) {
              if (++HU > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == dU.ins) {
                let aU = Math.min(pU, dU.len);
                UU += aU, pU -= aU, dU.forward(aU)
              } else {
                if (!(0 == dU.ins && dU.len < pU)) break;
                pU -= dU.len, dU.next()
              }
            }
            NU(EU, UU, sU < XU.i ? XU.ins : 0), cU && sU < XU.i && LU(cU, EU, XU.text), sU = XU.i, XU.forward(XU.len - pU)
          }
        }
      }
    }

    function iU(UU, pU) {
      let aU = [],
        EU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        cU = new jU(UU),
        XU = new jU(pU),
        dU = 0;
      for (let HU = !1;;) {
        if (++dU > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (cU.done && XU.done) return EU ? YU.createSet(aU, EU) : uU.create(aU);
        if (0 == cU.ins) NU(aU, cU.len, 0, HU), cU.next();
        else if (0 != XU.len || XU.done) {
          if (cU.done || XU.done) throw new Error("Mismatched change set lengths");
          {
            let UU = Math.min(cU.len2, XU.len),
              pU = aU.length;
            if (-1 == cU.ins) {
              let pU = -1 == XU.ins ? -1 : XU.off ? 0 : XU.ins;
              NU(aU, UU, pU, HU), EU && pU && LU(EU, aU, XU.text)
            } else - 1 == XU.ins ? (NU(aU, cU.off ? 0 : cU.len, UU, HU), EU && LU(EU, aU, cU.textBit(UU))) : (NU(aU, cU.off ? 0 : cU.len, XU.off ? 0 : XU.ins, HU), EU && !XU.off && LU(EU, aU, XU.text));
            HU = (cU.ins > UU || XU.ins >= 0 && XU.len > UU) && (HU || aU.length > pU), cU.forward2(UU), XU.forward(UU)
          }
        } else NU(aU, 0, XU.ins, HU), EU && LU(EU, aU, XU.text), XU.next()
      }
    }
    class jU {
      constructor(UU) {
        this.set = UU, this.i = 0, this.next()
      }
      next() {
        let {
          sections: UU
        } = this.set;
        this.i < UU.length ? (this.len = UU[this.i++], this.ins = UU[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: UU
        } = this.set, pU = this.i - 2 >> 1;
        return pU >= UU.length ? KU.empty : UU[pU]
      }
      textBit(UU) {
        let {
          inserted: pU
        } = this.set, aU = this.i - 2 >> 1;
        return aU >= pU.length && !UU ? KU.empty : pU[aU].slice(this.off, null == UU ? void 0 : this.off + UU)
      }
      forward(UU) {
        UU == this.len ? this.next() : (this.len -= UU, this.off += UU)
      }
      forward2(UU) {
        -1 == this.ins ? this.forward(UU) : UU == this.ins ? this.next() : (this.ins -= UU, this.off += UU)
      }
    }
    class eU {
      constructor(UU, pU, aU) {
        this.from = UU, this.to = pU, this.flags = aU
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
        let UU = 7 & this.flags;
        return 7 == UU ? null : UU
      }
      get goalColumn() {
        let UU = this.flags >> 6;
        return 16777215 == UU ? void 0 : UU
      }
      map(UU) {
        let pU, aU, EU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? pU = aU = UU.mapPos(this.from, EU) : (pU = UU.mapPos(this.from, 1), aU = UU.mapPos(this.to, -1)), pU == this.from && aU == this.to ? this : new eU(pU, aU, this.flags)
      }
      extend(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (UU <= this.anchor && pU >= this.anchor) return QU.range(UU, pU, void 0, void 0, aU);
        let EU = Math.abs(UU - this.anchor) > Math.abs(pU - this.anchor) ? UU : pU;
        return QU.range(this.anchor, EU, void 0, void 0, aU)
      }
      eq(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == UU.anchor && this.head == UU.head && this.goalColumn == UU.goalColumn && (!pU || !this.empty || this.assoc == UU.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(UU) {
        if (!UU || "number" != typeof UU.anchor || "number" != typeof UU.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return QU.range(UU.anchor, UU.head)
      }
      static create(UU, pU, aU) {
        return new eU(UU, pU, aU)
      }
    }
    class QU {
      constructor(UU, pU) {
        this.LA = UU, this.mainIndex = pU
      }
      map(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return UU.empty ? this : QU.create(this.LA.map((aU => aU.map(UU, pU))), this.mainIndex)
      }
      eq(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.LA.length != UU.LA.length || this.mainIndex != UU.mainIndex) return !1;
        for (let aU = 0; aU < this.LA.length; aU++)
          if (!this.LA[aU].eq(UU.LA[aU], pU)) return !1;
        return !0
      }
      get main() {
        return this.LA[this.mainIndex]
      }
      asSingle() {
        return 1 == this.LA.length ? this : new QU([this.main], 0)
      }
      addRange(UU) {
        let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return QU.create([UU].concat(this.LA), pU ? 0 : this.mainIndex + 1)
      }
      replaceRange(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          aU = this.LA.slice();
        return aU[pU] = UU, QU.create(aU, this.mainIndex)
      }
      toJSON() {
        return {
          LA: this.LA.map((UU => UU.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(UU) {
        if (!UU || !Array.isArray(UU.LA) || "number" != typeof UU.main || UU.main >= UU.LA.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new QU(UU.LA.map((UU => eU.fromJSON(UU))), UU.main)
      }
      static single(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        return new QU([QU.range(UU, pU)], 0)
      }
      static create(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == UU.length) throw new RangeError("A selection needs at least one range");
        for (let aU = 0, EU = 0; EU < UU.length; EU++) {
          let cU = UU[EU];
          if (cU.empty ? cU.from <= aU : cU.from < aU) return QU.normalized(UU.slice(), pU);
          aU = cU.to
        }
        return new QU(UU, pU)
      }
      static cursor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aU = arguments.length > 2 ? arguments[2] : void 0,
          EU = arguments.length > 3 ? arguments[3] : void 0;
        return eU.create(UU, UU, (0 == pU ? 0 : pU < 0 ? 8 : 16) | (null == aU ? 7 : Math.min(6, aU)) | (null !== EU && void 0 !== EU ? EU : 16777215) << 6)
      }
      static range(UU, pU, aU, EU, cU) {
        let XU = (null !== aU && void 0 !== aU ? aU : 16777215) << 6 | (null == EU ? 7 : Math.min(6, EU));
        return cU || UU == pU || (cU = pU < UU ? 1 : -1), pU < UU ? eU.create(pU, UU, 48 | XU) : eU.create(UU, pU, (cU ? cU < 0 ? 8 : 16 : 0) | XU)
      }
      static normalized(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aU = UU[pU];
        UU.sort(((UU, pU) => UU.from - pU.from)), pU = UU.indexOf(aU);
        for (let EU = 1; EU < UU.length; EU++) {
          let aU = UU[EU],
            cU = UU[EU - 1];
          if (aU.empty ? aU.from <= cU.to : aU.from < cU.to) {
            let XU = cU.from,
              dU = Math.max(aU.to, cU.to);
            EU <= pU && pU--, UU.splice(--EU, 2, aU.anchor > aU.head ? QU.range(dU, XU) : QU.range(XU, dU))
          }
        }
        return new QU(UU, pU)
      }
    }

    function tU(UU, pU) {
      for (let aU of UU.LA)
        if (aU.to > pU) throw new RangeError("Selection points outside of document")
    }
    let JU = 0;
    class yU {
      constructor(UU, pU, aU, EU, cU) {
        this.combine = UU, this.compareInput = pU, this.compare = aU, this.isStatic = EU, this.id = JU++, this.default = UU([]), this.extensions = "function" == typeof cU ? cU(this) : cU
      }
      get reader() {
        return this
      }
      static define() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new yU(UU.combine || (UU => UU), UU.compareInput || ((UU, pU) => UU === pU), UU.compare || (UU.combine ? (UU, pU) => UU === pU : kU), !!UU.static, UU.enables)
      }
      of(UU) {
        return new oU([], this, 0, UU)
      }
      compute(UU, pU) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new oU(UU, this, 1, pU)
      }
      computeN(UU, pU) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new oU(UU, this, 2, pU)
      }
      from(UU, pU) {
        return pU || (pU = UU => UU), this.compute([UU], (aU => pU(aU.field(UU))))
      }
    }

    function kU(UU, pU) {
      return UU == pU || UU.length == pU.length && UU.every(((UU, aU) => UU === pU[aU]))
    }
    class oU {
      constructor(UU, pU, aU, EU) {
        this.dependencies = UU, this.facet = pU, this.type = aU, this.value = EU, this.id = JU++
      }
      dynamicSlot(UU) {
        var pU;
        let aU = this.value,
          EU = this.facet.compareInput,
          cU = this.id,
          XU = UU[cU] >> 1,
          dU = 2 == this.type,
          HU = !1,
          sU = !1,
          hU = [];
        for (let DU of this.dependencies) "doc" == DU ? HU = !0 : "selection" == DU ? sU = !0 : 0 == (1 & (null !== (pU = UU[DU.id]) && void 0 !== pU ? pU : 1)) && hU.push(UU[DU.id]);
        return {
          create: UU => (UU.values[XU] = aU(UU), 1),
          update(UU, pU) {
            if (HU && pU.docChanged || sU && (pU.docChanged || pU.selection) || mU(UU, hU)) {
              let pU = aU(UU);
              if (dU ? !gU(pU, UU.values[XU], EU) : !EU(pU, UU.values[XU])) return UU.values[XU] = pU, 1
            }
            return 0
          },
          reconfigure: (UU, pU) => {
            let HU, sU = pU.config.address[cU];
            if (null != sU) {
              let cU = np(pU, sU);
              if (this.dependencies.every((aU => aU instanceof yU ? pU.facet(aU) === UU.facet(aU) : !(aU instanceof Up) || pU.field(aU, !1) == UU.field(aU, !1))) || (dU ? gU(HU = aU(UU), cU, EU) : EU(HU = aU(UU), cU))) return UU.values[XU] = cU, 0
            } else HU = aU(UU);
            return UU.values[XU] = HU, 1
          }
        }
      }
    }

    function gU(UU, pU, aU) {
      if (UU.length != pU.length) return !1;
      for (let EU = 0; EU < UU.length; EU++)
        if (!aU(UU[EU], pU[EU])) return !1;
      return !0
    }

    function mU(UU, pU) {
      let aU = !1;
      for (let EU of pU) 1 & Ap(UU, EU) && (aU = !0);
      return aU
    }

    function wU(UU, pU, aU) {
      let EU = aU.map((pU => UU[pU.id])),
        cU = aU.map((UU => UU.type)),
        XU = EU.filter((UU => !(1 & UU))),
        dU = UU[pU.id] >> 1;

      function HU(UU) {
        let aU = [];
        for (let pU = 0; pU < EU.length; pU++) {
          let XU = np(UU, EU[pU]);
          if (2 == cU[pU])
            for (let UU of XU) aU.push(UU);
          else aU.push(XU)
        }
        return pU.combine(aU)
      }
      return {
        create(UU) {
          for (let pU of EU) Ap(UU, pU);
          return UU.values[dU] = HU(UU), 1
        },
        update(UU, aU) {
          if (!mU(UU, XU)) return 0;
          let EU = HU(UU);
          return pU.compare(EU, UU.values[dU]) ? 0 : (UU.values[dU] = EU, 1)
        },
        reconfigure(UU, cU) {
          let XU = mU(UU, EU),
            sU = cU.config.facets[pU.id],
            hU = cU.facet(pU);
          if (sU && !XU && kU(aU, sU)) return UU.values[dU] = hU, 0;
          let DU = HU(UU);
          return pU.compare(DU, hU) ? (UU.values[dU] = hU, 0) : (UU.values[dU] = DU, 1)
        }
      }
    }
    const OU = yU.define({
      static: !0
    });
    class Up {
      constructor(UU, pU, aU, EU, cU) {
        this.id = UU, this.createF = pU, this.updateF = aU, this.compareF = EU, this.spec = cU, this.provides = void 0
      }
      static define(UU) {
        let pU = new Up(JU++, UU.create, UU.update, UU.compare || ((UU, pU) => UU === pU), UU);
        return UU.provide && (pU.provides = UU.provide(pU)), pU
      }
      create(UU) {
        let pU = UU.facet(OU).find((UU => UU.field == this));
        return ((null === pU || void 0 === pU ? void 0 : pU.create) || this.createF)(UU)
      }
      slot(UU) {
        let pU = UU[this.id] >> 1;
        return {
          create: UU => (UU.values[pU] = this.create(UU), 1),
          update: (UU, aU) => {
            let EU = UU.values[pU],
              cU = this.updateF(EU, aU);
            return this.compareF(EU, cU) ? 0 : (UU.values[pU] = cU, 1)
          },
          reconfigure: (UU, aU) => {
            let EU, cU = UU.facet(OU),
              XU = aU.facet(OU);
            return (EU = cU.find((UU => UU.field == this))) && EU != XU.find((UU => UU.field == this)) ? (UU.values[pU] = EU.create(UU), 1) : null != aU.config.address[this.id] ? (UU.values[pU] = aU.field(this), 0) : (UU.values[pU] = this.create(UU), 1)
          }
        }
      }
      init(UU) {
        return [this, OU.of({
          field: this,
          create: UU
        })]
      }
      get extension() {
        return this
      }
    }
    const pp = 4,
      ap = 3,
      Ep = 2,
      cp = 1;

    function Xp(UU) {
      return pU => new Hp(pU, UU)
    }
    const dp = {
      highest: Xp(0),
      high: Xp(cp),
      default: Xp(Ep),
      low: Xp(ap),
      lowest: Xp(pp)
    };
    class Hp {
      constructor(UU, pU) {
        this.inner = UU, this.prec = pU
      }
    }
    class sp {
      of(UU) {
        return new hp(this, UU)
      }
      reconfigure(UU) {
        return sp.reconfigure.of({
          compartment: this,
          extension: UU
        })
      }
      get(UU) {
        return UU.config.compartments.get(this)
      }
    }
    class hp {
      constructor(UU, pU) {
        this.compartment = UU, this.inner = pU
      }
    }
    class Dp {
      constructor(UU, pU, aU, EU, cU, XU) {
        for (this.base = UU, this.compartments = pU, this.dynamicSlots = aU, this.address = EU, this.staticValues = cU, this.facets = XU, this.statusTemplate = []; this.statusTemplate.length < aU.length;) this.statusTemplate.push(0)
      }
      staticFacet(UU) {
        let pU = this.address[UU.id];
        return null == pU ? UU.default : this.staticValues[pU >> 1]
      }
      static resolve(UU, pU, aU) {
        let EU = [],
          cU = Object.create(null),
          XU = new Map;
        for (let vU of vp(UU, pU, XU)) vU instanceof Up ? EU.push(vU) : (cU[vU.facet.id] || (cU[vU.facet.id] = [])).push(vU);
        let dU = Object.create(null),
          HU = [],
          sU = [];
        for (let vU of EU) dU[vU.id] = sU.length << 1, sU.push((UU => vU.slot(UU)));
        let hU = null === aU || void 0 === aU ? void 0 : aU.config.facets;
        for (let vU in cU) {
          let UU = cU[vU],
            pU = UU[0].facet,
            EU = hU && hU[vU] || [];
          if (UU.every((UU => 0 == UU.type)))
            if (dU[pU.id] = HU.length << 1 | 1, kU(EU, UU)) HU.push(aU.facet(pU));
            else {
              let EU = pU.combine(UU.map((UU => UU.value)));
              HU.push(aU && pU.compare(EU, aU.facet(pU)) ? aU.facet(pU) : EU)
            }
          else {
            for (let pU of UU) 0 == pU.type ? (dU[pU.id] = HU.length << 1 | 1, HU.push(pU.value)) : (dU[pU.id] = sU.length << 1, sU.push((UU => pU.dynamicSlot(UU))));
            dU[pU.id] = sU.length << 1, sU.push((aU => wU(aU, pU, UU)))
          }
        }
        let DU = sU.map((UU => UU(dU)));
        return new Dp(UU, XU, DU, dU, HU, cU)
      }
    }

    function vp(UU, pU, aU) {
      let EU = [
          [],
          [],
          [],
          [],
          []
        ],
        cU = new Map;
      return function UU(XU, dU) {
        let HU = cU.get(XU);
        if (null != HU) {
          if (HU <= dU) return;
          let UU = EU[HU].indexOf(XU);
          UU > -1 && EU[HU].splice(UU, 1), XU instanceof hp && aU.delete(XU.compartment)
        }
        if (cU.set(XU, dU), Array.isArray(XU))
          for (let pU of XU) UU(pU, dU);
        else if (XU instanceof hp) {
          if (aU.has(XU.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
          let EU = pU.get(XU.compartment) || XU.inner;
          aU.set(XU.compartment, EU), UU(EU, dU)
        } else if (XU instanceof Hp) UU(XU.inner, XU.prec);
        else if (XU instanceof Up) EU[dU].push(XU), XU.provides && UU(XU.provides, dU);
        else if (XU instanceof oU) EU[dU].push(XU), XU.facet.extensions && UU(XU.facet.extensions, Ep);
        else {
          let pU = XU.extension;
          if (!pU) throw new Error(`Unrecognized extension value in extension set (${XU}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
          UU(pU, dU)
        }
      }(UU, Ep), EU.reduce(((UU, pU) => UU.concat(pU)))
    }

    function Ap(UU, pU) {
      if (1 & pU) return 2;
      let aU = pU >> 1,
        EU = UU.status[aU];
      if (4 == EU) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & EU) return EU;
      UU.status[aU] = 4;
      let cU = UU.computeSlot(UU, UU.config.dynamicSlots[aU]);
      return UU.status[aU] = 2 | cU
    }

    function np(UU, pU) {
      return 1 & pU ? UU.config.staticValues[pU >> 1] : UU.values[pU >> 1]
    }
    const Mp = yU.define(),
      Kp = yU.define({
        combine: UU => UU.some((UU => UU)),
        static: !0
      }),
      Vp = yU.define({
        combine: UU => UU.length ? UU[0] : void 0,
        static: !0
      }),
      bp = yU.define(),
      Cp = yU.define(),
      rp = yU.define(),
      Tp = yU.define({
        combine: UU => !!UU.length && UU[0]
      });
    class fp {
      constructor(UU, pU) {
        this.type = UU, this.value = pU
      }
      static define() {
        return new Wp
      }
    }
    class Wp {
      of(UU) {
        return new fp(this, UU)
      }
    }
    class qp {
      constructor(UU) {
        this.map = UU
      }
      of(UU) {
        return new lp(this, UU)
      }
    }
    class lp {
      constructor(UU, pU) {
        this.type = UU, this.value = pU
      }
      map(UU) {
        let pU = this.type.map(this.value, UU);
        return void 0 === pU ? void 0 : pU == this.value ? this : new lp(this.type, pU)
      }
      is(UU) {
        return this.type == UU
      }
      static define() {
        return new qp((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (UU => UU))
      }
      static mapEffects(UU, pU) {
        if (!UU.length) return UU;
        let aU = [];
        for (let EU of UU) {
          let UU = EU.map(pU);
          UU && aU.push(UU)
        }
        return aU
      }
    }
    lp.reconfigure = lp.define(), lp.appendConfig = lp.define();
    class Rp {
      constructor(UU, pU, aU, EU, cU, XU) {
        this.startState = UU, this.changes = pU, this.selection = aU, this.effects = EU, this.annotations = cU, this.scrollIntoView = XU, this._doc = null, this._state = null, aU && tU(aU, pU.newLength), cU.some((UU => UU.type == Rp.time)) || (this.annotations = cU.concat(Rp.time.of(Date.now())))
      }
      static create(UU, pU, aU, EU, cU, XU) {
        return new Rp(UU, pU, aU, EU, cU, XU)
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
      annotation(UU) {
        for (let pU of this.annotations)
          if (pU.type == UU) return pU.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(UU) {
        let pU = this.annotation(Rp.userEvent);
        return !(!pU || !(pU == UU || pU.length > UU.length && pU.slice(0, UU.length) == UU && "." == pU[UU.length]))
      }
    }

    function Fp(UU, pU) {
      let aU = [];
      for (let EU = 0, cU = 0;;) {
        let XU, dU;
        if (EU < UU.length && (cU == pU.length || pU[cU] >= UU[EU])) XU = UU[EU++], dU = UU[EU++];
        else {
          if (!(cU < pU.length)) return aU;
          XU = pU[cU++], dU = pU[cU++]
        }!aU.length || aU[aU.length - 1] < XU ? aU.push(XU, dU) : aU[aU.length - 1] < dU && (aU[aU.length - 1] = dU)
      }
    }

    function Pp(UU, pU, aU) {
      var EU;
      let cU, XU, dU;
      return aU ? (cU = pU.changes, XU = YU.empty(pU.changes.length), dU = UU.changes.compose(pU.changes)) : (cU = pU.changes.map(UU.changes), XU = UU.changes.mapDesc(pU.changes, !0), dU = UU.changes.compose(cU)), {
        changes: dU,
        selection: pU.selection ? pU.selection.map(XU) : null === (EU = UU.selection) || void 0 === EU ? void 0 : EU.map(cU),
        effects: lp.mapEffects(UU.effects, cU).concat(lp.mapEffects(pU.effects, XU)),
        annotations: UU.annotations.length ? UU.annotations.concat(pU.annotations) : pU.annotations,
        scrollIntoView: UU.scrollIntoView || pU.scrollIntoView
      }
    }

    function Ip(UU, pU, aU) {
      let EU = pU.selection,
        cU = Yp(pU.annotations);
      return pU.userEvent && (cU = cU.concat(Rp.userEvent.of(pU.userEvent))), {
        changes: pU.changes instanceof YU ? pU.changes : YU.of(pU.changes || [], aU, UU.facet(Vp)),
        selection: EU && (EU instanceof QU ? EU : QU.single(EU.anchor, EU.head)),
        effects: Yp(pU.effects),
        annotations: cU,
        scrollIntoView: !!pU.scrollIntoView
      }
    }

    function Zp(UU, pU, aU) {
      let EU = Ip(UU, pU.length ? pU[0] : {}, UU.doc.length);
      pU.length && !1 === pU[0].filter && (aU = !1);
      for (let XU = 1; XU < pU.length; XU++) {
        !1 === pU[XU].filter && (aU = !1);
        let cU = !!pU[XU].sequential;
        EU = Pp(EU, Ip(UU, pU[XU], cU ? EU.changes.newLength : UU.doc.length), cU)
      }
      let cU = Rp.create(UU, EU.changes, EU.selection, EU.effects, EU.annotations, EU.scrollIntoView);
      return zp(aU ? xp(cU) : cU)
    }

    function xp(UU) {
      let pU = UU.startState,
        aU = !0;
      for (let cU of pU.facet(bp)) {
        let pU = cU(UU);
        if (!1 === pU) {
          aU = !1;
          break
        }
        Array.isArray(pU) && (aU = !0 === aU ? pU : Fp(aU, pU))
      }
      if (!0 !== aU) {
        let EU, cU;
        if (!1 === aU) cU = UU.changes.invertedDesc, EU = YU.empty(pU.doc.length);
        else {
          let pU = UU.changes.filter(aU);
          EU = pU.changes, cU = pU.filtered.mapDesc(pU.changes).invertedDesc
        }
        UU = Rp.create(pU, EU, UU.selection && UU.selection.map(cU), lp.mapEffects(UU.effects, cU), UU.annotations, UU.scrollIntoView)
      }
      let EU = pU.facet(Cp);
      for (let cU = EU.length - 1; cU >= 0; cU--) {
        let aU = EU[cU](UU);
        UU = aU instanceof Rp ? aU : Array.isArray(aU) && 1 == aU.length && aU[0] instanceof Rp ? aU[0] : Zp(pU, Yp(aU), !1)
      }
      return UU
    }

    function zp(UU) {
      let pU = UU.startState,
        aU = pU.facet(rp),
        EU = UU;
      for (let cU = aU.length - 1; cU >= 0; cU--) {
        let XU = aU[cU](UU);
        XU && Object.keys(XU).length && (EU = Pp(EU, Ip(pU, XU, UU.changes.newLength), !0))
      }
      return EU == UU ? UU : Rp.create(pU, UU.changes, UU.selection, EU.effects, EU.annotations, EU.scrollIntoView)
    }
    Rp.time = fp.define(), Rp.userEvent = fp.define(), Rp.addToHistory = fp.define(), Rp.remote = fp.define();
    const Bp = [];

    function Yp(UU) {
      return null == UU ? Bp : Array.isArray(UU) ? UU : [UU]
    }
    var Np = function(UU) {
      return UU[UU.Word = 0] = "Word", UU[UU.Space = 1] = "Space", UU[UU.Other = 2] = "Other", UU
    }(Np || (Np = {}));
    const Lp = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let Gp;
    try {
      Gp = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (ha) {}

    function Sp(UU) {
      if (Gp) return Gp.test(UU);
      for (let pU = 0; pU < UU.length; pU++) {
        let aU = UU[pU];
        if (/\w/.test(aU) || aU > "\x80" && (aU.toUpperCase() != aU.toLowerCase() || Lp.test(aU))) return !0
      }
      return !1
    }
    class ip {
      constructor(UU, pU, aU, EU, cU, XU) {
        this.config = UU, this.doc = pU, this.selection = aU, this.values = EU, this.status = UU.statusTemplate.slice(), this.computeSlot = cU, XU && (XU._state = this);
        for (let dU = 0; dU < this.config.dynamicSlots.length; dU++) Ap(this, dU << 1);
        this.computeSlot = null
      }
      field(UU) {
        let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          aU = this.config.address[UU.id];
        if (null != aU) return Ap(this, aU), np(this, aU);
        if (pU) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
        return Zp(this, pU, !0)
      }
      applyTransaction(UU) {
        let pU, aU = this.config,
          {
            base: EU,
            compartments: cU
          } = aU;
        for (let dU of UU.effects) dU.is(sp.reconfigure) ? (aU && (cU = new Map, aU.compartments.forEach(((UU, pU) => cU.set(pU, UU))), aU = null), cU.set(dU.value.compartment, dU.value.extension)) : dU.is(lp.reconfigure) ? (aU = null, EU = dU.value) : dU.is(lp.appendConfig) && (aU = null, EU = Yp(EU).concat(dU.value));
        if (aU) pU = UU.startState.values.slice();
        else {
          aU = Dp.resolve(EU, cU, this), pU = new ip(aU, this.doc, this.selection, aU.dynamicSlots.map((() => null)), ((UU, pU) => pU.reconfigure(UU, this)), null).values
        }
        let XU = UU.startState.facet(Kp) ? UU.newSelection : UU.newSelection.asSingle();
        new ip(aU, UU.newDoc, XU, pU, ((pU, aU) => aU.update(pU, UU)), UU)
      }
      replaceSelection(UU) {
        return "string" == typeof UU && (UU = this.toText(UU)), this.changeByRange((pU => ({
          changes: {
            from: pU.from,
            to: pU.to,
            insert: UU
          },
          range: QU.cursor(pU.from + UU.length)
        })))
      }
      changeByRange(UU) {
        let pU = this.selection,
          aU = UU(pU.LA[0]),
          EU = this.changes(aU.changes),
          cU = [aU.range],
          XU = Yp(aU.effects);
        for (let dU = 1; dU < pU.LA.length; dU++) {
          let aU = UU(pU.LA[dU]),
            HU = this.changes(aU.changes),
            sU = HU.map(EU);
          for (let UU = 0; UU < dU; UU++) cU[UU] = cU[UU].map(sU);
          let hU = EU.mapDesc(HU, !0);
          cU.push(aU.range.map(hU)), EU = EU.compose(sU), XU = lp.mapEffects(XU, sU).concat(lp.mapEffects(Yp(aU.effects), hU))
        }
        return {
          changes: EU,
          selection: QU.create(cU, pU.mainIndex),
          effects: XU
        }
      }
      changes() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return UU instanceof YU ? UU : YU.of(UU, this.doc.length, this.facet(ip.lineSeparator))
      }
      toText(UU) {
        return KU.of(UU.split(this.facet(ip.lineSeparator) || zU))
      }
      sliceDoc() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(UU, pU, this.lineBreak)
      }
      facet(UU) {
        let pU = this.config.address[UU.id];
        return null == pU ? UU.default : (Ap(this, pU), np(this, pU))
      }
      toJSON(UU) {
        let pU = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (UU)
          for (let aU in UU) {
            let EU = UU[aU];
            EU instanceof Up && null != this.config.address[EU.id] && (pU[aU] = EU.spec.toJSON(this.field(UU[aU]), this))
          }
        return pU
      }
      static fromJSON(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          aU = arguments.length > 2 ? arguments[2] : void 0;
        if (!UU || "string" != typeof UU.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let EU = [];
        if (aU)
          for (let cU in aU)
            if (Object.prototype.hasOwnProperty.call(UU, cU)) {
              let pU = aU[cU],
                XU = UU[cU];
              EU.push(pU.init((UU => pU.spec.fromJSON(XU, UU))))
            } return ip.create({
          doc: UU.doc,
          selection: QU.fromJSON(UU.selection),
          extensions: pU.extensions ? EU.concat([pU.extensions]) : EU
        })
      }
      static create() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          pU = Dp.resolve(UU.extensions || [], new Map),
          aU = UU.doc instanceof KU ? UU.doc : KU.of((UU.doc || "").split(pU.staticFacet(ip.lineSeparator) || zU)),
          EU = UU.selection ? UU.selection instanceof QU ? UU.selection : QU.single(UU.selection.anchor, UU.selection.head) : QU.single(0);
        return tU(EU, aU.length), pU.staticFacet(Kp) || (EU = EU.asSingle()), new ip(pU, aU, EU, pU.dynamicSlots.map((() => null)), ((UU, pU) => pU.create(UU)), null)
      }
      get tabSize() {
        return this.facet(ip.tabSize)
      }
      get lineBreak() {
        return this.facet(ip.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(Tp)
      }
      phrase(UU) {
        for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
        for (let cU of this.facet(ip.phrases))
          if (Object.prototype.hasOwnProperty.call(cU, UU)) {
            UU = cU[UU];
            break
          } return aU.length && (UU = UU.replace(/\$(\$|\d*)/g, ((UU, pU) => {
          if ("$" == pU) return "$";
          let EU = +(pU || 1);
          return !EU || EU > aU.length ? UU : aU[EU - 1]
        }))), UU
      }
      languageDataAt(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          EU = [];
        for (let cU of this.facet(Mp))
          for (let XU of cU(this, pU, aU)) Object.prototype.hasOwnProperty.call(XU, UU) && EU.push(XU[UU]);
        return EU
      }
      charCategorizer(UU) {
        let pU = this.languageDataAt("wordChars", UU);
        return aU = pU.length ? pU[0] : "", UU => {
          if (!/\S/.test(UU)) return Np.Space;
          if (Sp(UU)) return Np.Word;
          for (let pU = 0; pU < aU.length; pU++)
            if (UU.indexOf(aU[pU]) > -1) return Np.Word;
          return Np.Other
        };
        var aU
      }
      wordAt(UU) {
        let {
          text: pU,
          from: aU,
          length: EU
        } = this.doc.lineAt(UU), cU = this.charCategorizer(UU), XU = UU - aU, dU = UU - aU;
        for (; XU > 0;) {
          let UU = FU(pU, XU, !1);
          if (cU(pU.slice(UU, XU)) != Np.Word) break;
          XU = UU
        }
        for (; dU < EU;) {
          let UU = FU(pU, dU);
          if (cU(pU.slice(dU, UU)) != Np.Word) break;
          dU = UU
        }
        return XU == dU ? null : QU.range(XU + aU, dU + aU)
      }
    }

    function jp(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        EU = {};
      for (let cU of UU)
        for (let UU of Object.keys(cU)) {
          let pU = cU[UU],
            XU = EU[UU];
          if (void 0 === XU) EU[UU] = pU;
          else if (XU === pU || void 0 === pU);
          else {
            if (!Object.hasOwnProperty.call(aU, UU)) throw new Error("Config merge conflict for field " + UU);
            EU[UU] = aU[UU](XU, pU)
          }
        }
      for (let cU in pU) void 0 === EU[cU] && (EU[cU] = pU[cU]);
      return EU
    }
    ip.allowMultipleSelections = Kp, ip.tabSize = yU.define({
      combine: UU => UU.length ? UU[0] : 4
    }), ip.lineSeparator = Vp, ip.readOnly = Tp, ip.phrases = yU.define({
      compare(UU, pU) {
        let aU = Object.keys(UU),
          EU = Object.keys(pU);
        return aU.length == EU.length && aU.every((aU => UU[aU] == pU[aU]))
      }
    }), ip.languageData = Mp, ip.changeFilter = bp, ip.transactionFilter = Cp, ip.transactionExtender = rp, sp.reconfigure = lp.define();
    class ep {
      eq(UU) {
        return this == UU
      }
      range(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        return tp.create(UU, pU, this)
      }
    }

    function Qp(UU, pU) {
      return UU == pU || UU.constructor == pU.constructor && UU.eq(pU)
    }
    ep.prototype.startSide = ep.prototype.endSide = 0, ep.prototype.point = !1, ep.prototype.mapMode = BU.TrackDel;
    class tp {
      constructor(UU, pU, aU) {
        this.from = UU, this.to = pU, this.value = aU
      }
      static create(UU, pU, aU) {
        return new tp(UU, pU, aU)
      }
    }

    function Jp(UU, pU) {
      return UU.from - pU.from || UU.value.startSide - pU.value.startSide
    }
    class yp {
      constructor(UU, pU, aU, EU) {
        this.from = UU, this.to = pU, this.value = aU, this.maxPoint = EU
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          cU = aU ? this.to : this.from;
        for (let XU = EU, dU = cU.length;;) {
          if (XU == dU) return XU;
          let EU = XU + dU >> 1,
            HU = cU[EU] - UU || (aU ? this.value[EU].endSide : this.value[EU].startSide) - pU;
          if (EU == XU) return HU >= 0 ? XU : dU;
          HU >= 0 ? dU = EU : XU = EU + 1
        }
      }
      between(UU, pU, aU, EU) {
        for (let cU = this.findIndex(pU, -1e9, !0), XU = this.findIndex(aU, 1e9, !1, cU); cU < XU; cU++)
          if (!1 === EU(this.from[cU] + UU, this.to[cU] + UU, this.value[cU])) return !1
      }
      map(UU, pU) {
        let aU = [],
          EU = [],
          cU = [],
          XU = -1,
          dU = -1;
        for (let HU = 0; HU < this.value.length; HU++) {
          let sU, hU, DU = this.value[HU],
            vU = this.from[HU] + UU,
            AU = this.to[HU] + UU;
          if (vU == AU) {
            let UU = pU.mapPos(vU, DU.startSide, DU.mapMode);
            if (null == UU) continue;
            if (sU = hU = UU, DU.startSide != DU.endSide && (hU = pU.mapPos(vU, DU.endSide), hU < sU)) continue
          } else if (sU = pU.mapPos(vU, DU.startSide), hU = pU.mapPos(AU, DU.endSide), sU > hU || sU == hU && DU.startSide > 0 && DU.endSide <= 0) continue;
          (hU - sU || DU.endSide - DU.startSide) < 0 || (XU < 0 && (XU = sU), DU.point && (dU = Math.max(dU, hU - sU)), aU.push(DU), EU.push(sU - XU), cU.push(hU - XU))
        }
        return {
          mapped: aU.length ? new yp(EU, cU, aU, dU) : null,
          pos: XU
        }
      }
    }
    class kp {
      constructor(UU, pU, aU, EU) {
        this.chunkPos = UU, this.chunk = pU, this.nextLayer = aU, this.maxPoint = EU
      }
      static create(UU, pU, aU, EU) {
        return new kp(UU, pU, aU, EU)
      }
      get length() {
        let UU = this.chunk.length - 1;
        return UU < 0 ? 0 : Math.max(this.chunkEnd(UU), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let UU = this.nextLayer.size;
        for (let pU of this.chunk) UU += pU.value.length;
        return UU
      }
      chunkEnd(UU) {
        return this.chunkPos[UU] + this.chunk[UU].length
      }
      update(UU) {
        let {
          add: pU = [],
          sort: aU = !1,
          filterFrom: EU = 0,
          filterTo: cU = this.length
        } = UU, XU = UU.filter;
        if (0 == pU.length && !XU) return this;
        if (aU && (pU = pU.slice().sort(Jp)), this.isEmpty) return pU.length ? kp.of(pU) : this;
        let dU = new wp(this, null, -1).goto(0),
          HU = 0,
          sU = [],
          hU = new gp;
        for (; dU.value || HU < pU.length;)
          if (HU < pU.length && (dU.from - pU[HU].from || dU.startSide - pU[HU].value.startSide) >= 0) {
            let UU = pU[HU++];
            hU.addInner(UU.from, UU.to, UU.value) || sU.push(UU)
          } else 1 == dU.rangeIndex && dU.chunkIndex < this.chunk.length && (HU == pU.length || this.chunkEnd(dU.chunkIndex) < pU[HU].from) && (!XU || EU > this.chunkEnd(dU.chunkIndex) || cU < this.chunkPos[dU.chunkIndex]) && hU.addChunk(this.chunkPos[dU.chunkIndex], this.chunk[dU.chunkIndex]) ? dU.nextChunk() : ((!XU || EU > dU.to || cU < dU.from || XU(dU.from, dU.to, dU.value)) && (hU.addInner(dU.from, dU.to, dU.value) || sU.push(tp.create(dU.from, dU.to, dU.value))), dU.next());
        return hU.finishInner(this.nextLayer.isEmpty && !sU.length ? kp.empty : this.nextLayer.update({
          add: sU,
          filter: XU,
          filterFrom: EU,
          filterTo: cU
        }))
      }
      map(UU) {
        if (UU.empty || this.isEmpty) return this;
        let pU = [],
          aU = [],
          EU = -1;
        for (let XU = 0; XU < this.chunk.length; XU++) {
          let cU = this.chunkPos[XU],
            dU = this.chunk[XU],
            HU = UU.touchesRange(cU, cU + dU.length);
          if (!1 === HU) EU = Math.max(EU, dU.maxPoint), pU.push(dU), aU.push(UU.mapPos(cU));
          else if (!0 === HU) {
            let {
              mapped: XU,
              pos: HU
            } = dU.map(cU, UU);
            XU && (EU = Math.max(EU, XU.maxPoint), pU.push(XU), aU.push(HU))
          }
        }
        let cU = this.nextLayer.map(UU);
        return 0 == pU.length ? cU : new kp(aU, pU, cU || kp.empty, EU)
      }
      between(UU, pU, aU) {
        if (!this.isEmpty) {
          for (let EU = 0; EU < this.chunk.length; EU++) {
            let cU = this.chunkPos[EU],
              XU = this.chunk[EU];
            if (pU >= cU && UU <= cU + XU.length && !1 === XU.between(cU, UU - cU, pU - cU, aU)) return
          }
          this.nextLayer.between(UU, pU, aU)
        }
      }
      iter() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return Op.from([this]).goto(UU)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Op.from(UU).goto(pU)
      }
      static compare(UU, pU, aU, EU) {
        let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          XU = UU.filter((UU => UU.maxPoint > 0 || !UU.isEmpty && UU.maxPoint >= cU)),
          dU = pU.filter((UU => UU.maxPoint > 0 || !UU.isEmpty && UU.maxPoint >= cU)),
          HU = mp(XU, dU, aU),
          sU = new pa(XU, HU, cU),
          hU = new pa(dU, HU, cU);
        aU.iterGaps(((UU, pU, aU) => aa(sU, UU, hU, pU, aU, EU))), aU.empty && 0 == aU.length && aa(sU, 0, hU, 0, 0, EU)
      }
      static eq(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          EU = arguments.length > 3 ? arguments[3] : void 0;
        null == EU && (EU = 999999999);
        let cU = UU.filter((UU => !UU.isEmpty && pU.indexOf(UU) < 0)),
          XU = pU.filter((pU => !pU.isEmpty && UU.indexOf(pU) < 0));
        if (cU.length != XU.length) return !1;
        if (!cU.length) return !0;
        let dU = mp(cU, XU),
          HU = new pa(cU, dU, 0).goto(aU),
          sU = new pa(XU, dU, 0).goto(aU);
        for (;;) {
          if (HU.to != sU.to || !Ea(HU.active, sU.active) || HU.point && (!sU.point || !Qp(HU.point, sU.point))) return !1;
          if (HU.to > EU) return !0;
          HU.next(), sU.next()
        }
      }
      static spans(UU, pU, aU, EU) {
        let cU = new pa(UU, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(pU),
          XU = pU,
          dU = cU.openStart;
        for (;;) {
          let UU = Math.min(cU.to, aU);
          if (cU.point) {
            let aU = cU.activeForPoint(cU.to),
              HU = cU.pointFrom < pU ? aU.length + 1 : cU.point.startSide < 0 ? aU.length : Math.min(aU.length, dU);
            EU.point(XU, UU, cU.point, aU, HU, cU.pointRank), dU = Math.min(cU.openEnd(UU), aU.length)
          } else UU > XU && (EU.span(XU, UU, cU.active, dU), dU = cU.openEnd(UU));
          if (cU.to > aU) return dU + (cU.point && cU.to > aU ? 1 : 0);
          XU = cU.to, cU.next()
        }
      }
      static of (UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          aU = new gp;
        for (let EU of UU instanceof tp ? [UU] : pU ? op(UU) : UU) aU.add(EU.from, EU.to, EU.value);
        return aU.finish()
      }
      static join(UU) {
        if (!UU.length) return kp.empty;
        let pU = UU[UU.length - 1];
        for (let aU = UU.length - 2; aU >= 0; aU--)
          for (let EU = UU[aU]; EU != kp.empty; EU = EU.nextLayer) pU = new kp(EU.chunkPos, EU.chunk, pU, Math.max(EU.maxPoint, pU.maxPoint));
        return pU
      }
    }

    function op(UU) {
      if (UU.length > 1)
        for (let pU = UU[0], aU = 1; aU < UU.length; aU++) {
          let EU = UU[aU];
          if (Jp(pU, EU) > 0) return UU.slice().sort(Jp);
          pU = EU
        }
      return UU
    }
    kp.empty = new kp([], [], null, -1), kp.empty.nextLayer = kp.empty;
    class gp {
      finishChunk(UU) {
        this.chunks.push(new yp(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, UU && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(UU, pU, aU) {
        this.addInner(UU, pU, aU) || (this.nextLayer || (this.nextLayer = new gp)).add(UU, pU, aU)
      }
      addInner(UU, pU, aU) {
        let EU = UU - this.lastTo || aU.startSide - this.last.endSide;
        if (EU <= 0 && (UU - this.lastFrom || aU.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(EU < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = UU), this.from.push(UU - this.chunkStart), this.to.push(pU - this.chunkStart), this.last = aU, this.lastFrom = UU, this.lastTo = pU, this.value.push(aU), aU.point && (this.maxPoint = Math.max(this.maxPoint, pU - UU)), !0)
      }
      addChunk(UU, pU) {
        if ((UU - this.lastTo || pU.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, pU.maxPoint), this.chunks.push(pU), this.chunkPos.push(UU);
        let aU = pU.value.length - 1;
        return this.last = pU.value[aU], this.lastFrom = pU.from[aU] + UU, this.lastTo = pU.to[aU] + UU, !0
      }
      finish() {
        return this.finishInner(kp.empty)
      }
      finishInner(UU) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return UU;
        let pU = kp.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(UU) : UU, this.setMaxPoint);
        return this.from = null, pU
      }
    }

    function mp(UU, pU, aU) {
      let EU = new Map;
      for (let XU of UU)
        for (let UU = 0; UU < XU.chunk.length; UU++) XU.chunk[UU].maxPoint <= 0 && EU.set(XU.chunk[UU], XU.chunkPos[UU]);
      let cU = new Set;
      for (let XU of pU)
        for (let UU = 0; UU < XU.chunk.length; UU++) {
          let pU = EU.get(XU.chunk[UU]);
          null == pU || (aU ? aU.mapPos(pU) : pU) != XU.chunkPos[UU] || (null === aU || void 0 === aU ? void 0 : aU.touchesRange(pU, pU + XU.chunk[UU].length)) || cU.add(XU.chunk[UU])
        }
      return cU
    }
    class wp {
      constructor(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = UU, this.skip = pU, this.minPoint = aU, this.rank = EU
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(UU, pU, !1), this
      }
      gotoInner(UU, pU, aU) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let pU = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(pU) || this.layer.chunkEnd(this.chunkIndex) < UU || pU.maxPoint < this.minPoint)) break;
          this.chunkIndex++, aU = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let EU = this.layer.chunk[this.chunkIndex].findIndex(UU - this.layer.chunkPos[this.chunkIndex], pU, !0);
          (!aU || this.rangeIndex < EU) && this.setRangeIndex(EU)
        }
        this.next()
      }
      forward(UU, pU) {
        (this.to - UU || this.endSide - pU) < 0 && this.gotoInner(UU, pU, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let UU = this.layer.chunkPos[this.chunkIndex],
              pU = this.layer.chunk[this.chunkIndex],
              aU = UU + pU.from[this.rangeIndex];
            if (this.from = aU, this.to = UU + pU.to[this.rangeIndex], this.value = pU.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
          }
        }
      }
      setRangeIndex(UU) {
        if (UU == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = UU
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(UU) {
        return this.from - UU.from || this.startSide - UU.startSide || this.rank - UU.rank || this.to - UU.to || this.endSide - UU.endSide
      }
    }
    class Op {
      constructor(UU) {
        this.heap = UU
      }
      static from(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          EU = [];
        for (let cU = 0; cU < UU.length; cU++)
          for (let XU = UU[cU]; !XU.isEmpty; XU = XU.nextLayer) XU.maxPoint >= aU && EU.push(new wp(XU, pU, aU, cU));
        return 1 == EU.length ? EU[0] : new Op(EU)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let aU of this.heap) aU.goto(UU, pU);
        for (let aU = this.heap.length >> 1; aU >= 0; aU--) Ua(this.heap, aU);
        return this.next(), this
      }
      forward(UU, pU) {
        for (let aU of this.heap) aU.forward(UU, pU);
        for (let aU = this.heap.length >> 1; aU >= 0; aU--) Ua(this.heap, aU);
        (this.to - UU || this.value.endSide - pU) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let UU = this.heap[0];
          this.from = UU.from, this.to = UU.to, this.value = UU.value, this.rank = UU.rank, UU.value && UU.next(), Ua(this.heap, 0)
        }
      }
    }

    function Ua(UU, pU) {
      for (let aU = UU[pU];;) {
        let EU = 1 + (pU << 1);
        if (EU >= UU.length) break;
        let cU = UU[EU];
        if (EU + 1 < UU.length && cU.compare(UU[EU + 1]) >= 0 && (cU = UU[EU + 1], EU++), aU.compare(cU) < 0) break;
        UU[EU] = aU, UU[pU] = cU, pU = EU
      }
    }
    class pa {
      constructor(UU, pU, aU) {
        this.minPoint = aU, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = Op.from(UU, pU, aU)
      }
      goto(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(UU, pU), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = UU, this.endSide = pU, this.openStart = -1, this.next(), this
      }
      forward(UU, pU) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - UU || this.active[this.minActive].endSide - pU) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(UU, pU)
      }
      removeActive(UU) {
        ca(this.active, UU), ca(this.activeTo, UU), ca(this.activeRank, UU), this.minActive = da(this.active, this.activeTo)
      }
      addActive(UU) {
        let pU = 0,
          {
            value: aU,
            to: EU,
            rank: cU
          } = this.cursor;
        for (; pU < this.activeRank.length && (cU - this.activeRank[pU] || EU - this.activeTo[pU]) > 0;) pU++;
        Xa(this.active, pU, aU), Xa(this.activeTo, pU, EU), Xa(this.activeRank, pU, cU), UU && Xa(UU, pU, this.cursor.from), this.minActive = da(this.active, this.activeTo)
      }
      next() {
        let UU = this.to,
          pU = this.point;
        this.point = null;
        let aU = this.openStart < 0 ? [] : null;
        for (;;) {
          let EU = this.minActive;
          if (EU > -1 && (this.activeTo[EU] - this.cursor.from || this.active[EU].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[EU] > UU) {
              this.to = this.activeTo[EU], this.endSide = this.active[EU].endSide;
              break
            }
            this.removeActive(EU), aU && ca(aU, EU)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > UU) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let UU = this.cursor.value;
              if (UU.point) {
                if (!(pU && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = UU, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = UU.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(aU), this.cursor.next()
            }
          }
        }
        if (aU) {
          this.openStart = 0;
          for (let pU = aU.length - 1; pU >= 0 && aU[pU] < UU; pU--) this.openStart++
        }
      }
      activeForPoint(UU) {
        if (!this.active.length) return this.active;
        let pU = [];
        for (let aU = this.active.length - 1; aU >= 0 && !(this.activeRank[aU] < this.pointRank); aU--)(this.activeTo[aU] > UU || this.activeTo[aU] == UU && this.active[aU].endSide >= this.point.endSide) && pU.push(this.active[aU]);
        return pU.reverse()
      }
      openEnd(UU) {
        let pU = 0;
        for (let aU = this.activeTo.length - 1; aU >= 0 && this.activeTo[aU] > UU; aU--) pU++;
        return pU
      }
    }

    function aa(UU, pU, aU, EU, cU, XU) {
      UU.goto(pU), aU.goto(EU);
      let dU = EU + cU,
        HU = EU,
        sU = EU - pU,
        hU = !!XU.boundChange;
      for (let DU = !1;;) {
        let pU = UU.to + sU - aU.to,
          EU = pU || UU.endSide - aU.endSide,
          cU = EU < 0 ? UU.to + sU : aU.to,
          vU = Math.min(cU, dU);
        if (UU.point || aU.point ? (UU.point && aU.point && Qp(UU.point, aU.point) && Ea(UU.activeForPoint(UU.to), aU.activeForPoint(aU.to)) || XU.comparePoint(HU, vU, UU.point, aU.point), DU = !1) : (DU && XU.boundChange(HU), vU > HU && !Ea(UU.active, aU.active) && XU.compareRange(HU, vU, UU.active, aU.active), hU && vU < dU && (pU || UU.openEnd(cU) != aU.openEnd(cU)) && (DU = !0)), cU > dU) break;
        HU = cU, EU <= 0 && UU.next(), EU >= 0 && aU.next()
      }
    }

    function Ea(UU, pU) {
      if (UU.length != pU.length) return !1;
      for (let aU = 0; aU < UU.length; aU++)
        if (UU[aU] != pU[aU] && !Qp(UU[aU], pU[aU])) return !1;
      return !0
    }

    function ca(UU, pU) {
      for (let aU = pU, EU = UU.length - 1; aU < EU; aU++) UU[aU] = UU[aU + 1];
      UU.pop()
    }

    function Xa(UU, pU, aU) {
      for (let EU = UU.length - 1; EU >= pU; EU--) UU[EU + 1] = UU[EU];
      UU[pU] = aU
    }

    function da(UU, pU) {
      let aU = -1,
        EU = 1e9;
      for (let cU = 0; cU < pU.length; cU++)(pU[cU] - EU || UU[cU].endSide - UU[aU].endSide) < 0 && (aU = cU, EU = pU[cU]);
      return aU
    }

    function Ha(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UU.length,
        EU = 0;
      for (let cU = 0; cU < aU && cU < UU.length;) 9 == UU.charCodeAt(cU) ? (EU += pU - EU % pU, cU++) : (EU++, cU = FU(UU, cU));
      return EU
    }

    function sa(UU, pU, aU, EU) {
      for (let cU = 0, XU = 0;;) {
        if (XU >= pU) return cU;
        if (cU == UU.length) break;
        XU += 9 == UU.charCodeAt(cU) ? aU - XU % aU : 1, cU = FU(UU, cU)
      }
      return !0 === EU ? -1 : UU.length
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);