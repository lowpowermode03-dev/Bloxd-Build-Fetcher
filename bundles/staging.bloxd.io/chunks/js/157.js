/*! For license information please see emduab.157.049480cc.chunk.js.LICENSE.txt */
export const id = 157;
export const ids = [157];
export const modules = {
  10118: function(UU, pU, aU) {
    var EU;
    ! function() {
      var cU, XU = 1e9,
        dU = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        HU = !0,
        sU = "[DecimalError] ",
        hU = sU + "Invalid argument: ",
        DU = sU + "Exponent out of range: ",
        vU = Math.floor,
        AU = Math.pow,
        nU = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        MU = 1e7,
        KU = 9007199254740991,
        VU = vU(1286742750677284.5),
        bU = {};

      function CU(UU, pU) {
        var aU, EU, cU, XU, dU, sU, hU, DU, vU = UU.constructor,
          AU = vU.precision;
        if (!UU.s || !pU.s) return pU.s || (pU = new vU(UU)), HU ? IU(pU, AU) : pU;
        if (hU = UU.d, DU = pU.d, dU = UU.e, cU = pU.e, hU = hU.slice(), XU = dU - cU) {
          for (XU < 0 ? (EU = hU, XU = -XU, sU = DU.length) : (EU = DU, cU = dU, sU = hU.length), XU > (sU = (dU = Math.ceil(AU / 7)) > sU ? dU + 1 : sU + 1) && (XU = sU, EU.length = 1), EU.reverse(); XU--;) EU.push(0);
          EU.reverse()
        }
        for ((sU = hU.length) - (XU = DU.length) < 0 && (XU = sU, EU = DU, DU = hU, hU = EU), aU = 0; XU;) aU = (hU[--XU] = hU[XU] + DU[XU] + aU) / MU | 0, hU[XU] %= MU;
        for (aU && (hU.unshift(aU), ++cU), sU = hU.length; 0 == hU[--sU];) hU.pop();
        return pU.d = hU, pU.e = cU, HU ? IU(pU, AU) : pU
      }

      function rU(UU, pU, aU) {
        if (UU !== ~~UU || UU < pU || UU > aU) throw Error(hU + UU)
      }

      function TU(UU) {
        var pU, aU, EU, cU = UU.length - 1,
          XU = "",
          dU = UU[0];
        if (cU > 0) {
          for (XU += dU, pU = 1; pU < cU; pU++)(aU = 7 - (EU = UU[pU] + "").length) && (XU += RU(aU)), XU += EU;
          (aU = 7 - (EU = (dU = UU[pU]) + "").length) && (XU += RU(aU))
        } else if (0 === dU) return "0";
        for (; dU % 10 === 0;) dU /= 10;
        return XU + dU
      }
      bU.absoluteValue = bU.abs = function() {
        var UU = new this.constructor(this);
        return UU.s && (UU.s = 1), UU
      }, bU.comparedTo = bU.cmp = function(UU) {
        var pU, aU, EU, cU, XU = this;
        if (UU = new XU.constructor(UU), XU.s !== UU.s) return XU.s || -UU.s;
        if (XU.e !== UU.e) return XU.e > UU.e ^ XU.s < 0 ? 1 : -1;
        for (pU = 0, aU = (EU = XU.d.length) < (cU = UU.d.length) ? EU : cU; pU < aU; ++pU)
          if (XU.d[pU] !== UU.d[pU]) return XU.d[pU] > UU.d[pU] ^ XU.s < 0 ? 1 : -1;
        return EU === cU ? 0 : EU > cU ^ XU.s < 0 ? 1 : -1
      }, bU.decimalPlaces = bU.dp = function() {
        var UU = this,
          pU = UU.d.length - 1,
          aU = 7 * (pU - UU.e);
        if (pU = UU.d[pU])
          for (; pU % 10 == 0; pU /= 10) aU--;
        return aU < 0 ? 0 : aU
      }, bU.dividedBy = bU.div = function(UU) {
        return fU(this, new this.constructor(UU))
      }, bU.dividedToIntegerBy = bU.idiv = function(UU) {
        var pU = this.constructor;
        return IU(fU(this, new pU(UU), 0, 1), pU.precision)
      }, bU.equals = bU.eq = function(UU) {
        return !this.cmp(UU)
      }, bU.exponent = function() {
        return qU(this)
      }, bU.greaterThan = bU.gt = function(UU) {
        return this.cmp(UU) > 0
      }, bU.greaterThanOrEqualTo = bU.gte = function(UU) {
        return this.cmp(UU) >= 0
      }, bU.isInteger = bU.isint = function() {
        return this.e > this.d.length - 2
      }, bU.isNegative = bU.isneg = function() {
        return this.s < 0
      }, bU.isPositive = bU.ispos = function() {
        return this.s > 0
      }, bU.isZero = function() {
        return 0 === this.s
      }, bU.lessThan = bU.lt = function(UU) {
        return this.cmp(UU) < 0
      }, bU.lessThanOrEqualTo = bU.lte = function(UU) {
        return this.cmp(UU) < 1
      }, bU.logarithm = bU.log = function(UU) {
        var pU, aU = this,
          EU = aU.constructor,
          XU = EU.precision,
          dU = XU + 5;
        if (void 0 === UU) UU = new EU(10);
        else if ((UU = new EU(UU)).s < 1 || UU.eq(cU)) throw Error(sU + "NaN");
        if (aU.s < 1) throw Error(sU + (aU.s ? "NaN" : "-Infinity"));
        return aU.eq(cU) ? new EU(0) : (HU = !1, pU = fU(FU(aU, dU), FU(UU, dU), dU), HU = !0, IU(pU, XU))
      }, bU.minus = bU.sub = function(UU) {
        var pU = this;
        return UU = new pU.constructor(UU), pU.s == UU.s ? ZU(pU, UU) : CU(pU, (UU.s = -UU.s, UU))
      }, bU.modulo = bU.mod = function(UU) {
        var pU, aU = this,
          EU = aU.constructor,
          cU = EU.precision;
        if (!(UU = new EU(UU)).s) throw Error(sU + "NaN");
        return aU.s ? (HU = !1, pU = fU(aU, UU, 0, 1).times(UU), HU = !0, aU.minus(pU)) : IU(new EU(aU), cU)
      }, bU.naturalExponential = bU.exp = function() {
        return WU(this)
      }, bU.naturalLogarithm = bU.ln = function() {
        return FU(this)
      }, bU.negated = bU.neg = function() {
        var UU = new this.constructor(this);
        return UU.s = -UU.s || 0, UU
      }, bU.plus = bU.add = function(UU) {
        var pU = this;
        return UU = new pU.constructor(UU), pU.s == UU.s ? CU(pU, UU) : ZU(pU, (UU.s = -UU.s, UU))
      }, bU.precision = bU.sd = function(UU) {
        var pU, aU, EU, cU = this;
        if (void 0 !== UU && UU !== !!UU && 1 !== UU && 0 !== UU) throw Error(hU + UU);
        if (pU = qU(cU) + 1, aU = 7 * (EU = cU.d.length - 1) + 1, EU = cU.d[EU]) {
          for (; EU % 10 == 0; EU /= 10) aU--;
          for (EU = cU.d[0]; EU >= 10; EU /= 10) aU++
        }
        return UU && pU > aU ? pU : aU
      }, bU.squareRoot = bU.sqrt = function() {
        var UU, pU, aU, EU, cU, XU, dU, hU = this,
          DU = hU.constructor;
        if (hU.s < 1) {
          if (!hU.s) return new DU(0);
          throw Error(sU + "NaN")
        }
        for (UU = qU(hU), HU = !1, 0 == (cU = Math.sqrt(+hU)) || cU == 1 / 0 ? (((pU = TU(hU.d)).length + UU) % 2 == 0 && (pU += "0"), cU = Math.sqrt(pU), UU = vU((UU + 1) / 2) - (UU < 0 || UU % 2), EU = new DU(pU = cU == 1 / 0 ? "1e" + UU : (pU = cU.toExponential()).slice(0, pU.indexOf("e") + 1) + UU)) : EU = new DU(cU.toString()), cU = dU = (aU = DU.precision) + 3;;)
          if (EU = (XU = EU).plus(fU(hU, XU, dU + 2)).times(.5), TU(XU.d).slice(0, dU) === (pU = TU(EU.d)).slice(0, dU)) {
            if (pU = pU.slice(dU - 3, dU + 1), cU == dU && "4999" == pU) {
              if (IU(XU, aU + 1, 0), XU.times(XU).eq(hU)) {
                EU = XU;
                break
              }
            } else if ("9999" != pU) break;
            dU += 4
          } return HU = !0, IU(EU, aU)
      }, bU.times = bU.mul = function(UU) {
        var pU, aU, EU, cU, XU, dU, sU, hU, DU, vU = this,
          AU = vU.constructor,
          nU = vU.d,
          KU = (UU = new AU(UU)).d;
        if (!vU.s || !UU.s) return new AU(0);
        for (UU.s *= vU.s, aU = vU.e + UU.e, (hU = nU.length) < (DU = KU.length) && (XU = nU, nU = KU, KU = XU, dU = hU, hU = DU, DU = dU), XU = [], EU = dU = hU + DU; EU--;) XU.push(0);
        for (EU = DU; --EU >= 0;) {
          for (pU = 0, cU = hU + EU; cU > EU;) sU = XU[cU] + KU[EU] * nU[cU - EU - 1] + pU, XU[cU--] = sU % MU | 0, pU = sU / MU | 0;
          XU[cU] = (XU[cU] + pU) % MU | 0
        }
        for (; !XU[--dU];) XU.pop();
        return pU ? ++aU : XU.shift(), UU.d = XU, UU.e = aU, HU ? IU(UU, AU.precision) : UU
      }, bU.toDecimalPlaces = bU.todp = function(UU, pU) {
        var aU = this,
          EU = aU.constructor;
        return aU = new EU(aU), void 0 === UU ? aU : (rU(UU, 0, XU), void 0 === pU ? pU = EU.rounding : rU(pU, 0, 8), IU(aU, UU + qU(aU) + 1, pU))
      }, bU.toExponential = function(UU, pU) {
        var aU, EU = this,
          cU = EU.constructor;
        return void 0 === UU ? aU = xU(EU, !0) : (rU(UU, 0, XU), void 0 === pU ? pU = cU.rounding : rU(pU, 0, 8), aU = xU(EU = IU(new cU(EU), UU + 1, pU), !0, UU + 1)), aU
      }, bU.toFixed = function(UU, pU) {
        var aU, EU, cU = this,
          dU = cU.constructor;
        return void 0 === UU ? xU(cU) : (rU(UU, 0, XU), void 0 === pU ? pU = dU.rounding : rU(pU, 0, 8), aU = xU((EU = IU(new dU(cU), UU + qU(cU) + 1, pU)).abs(), !1, UU + qU(EU) + 1), cU.isneg() && !cU.isZero() ? "-" + aU : aU)
      }, bU.toInteger = bU.toint = function() {
        var UU = this,
          pU = UU.constructor;
        return IU(new pU(UU), qU(UU) + 1, pU.rounding)
      }, bU.toNumber = function() {
        return +this
      }, bU.toPower = bU.pow = function(UU) {
        var pU, aU, EU, XU, dU, hU, DU = this,
          AU = DU.constructor,
          nU = +(UU = new AU(UU));
        if (!UU.s) return new AU(cU);
        if (!(DU = new AU(DU)).s) {
          if (UU.s < 1) throw Error(sU + "Infinity");
          return DU
        }
        if (DU.eq(cU)) return DU;
        if (EU = AU.precision, UU.eq(cU)) return IU(DU, EU);
        if (hU = (pU = UU.e) >= (aU = UU.d.length - 1), dU = DU.s, hU) {
          if ((aU = nU < 0 ? -nU : nU) <= KU) {
            for (XU = new AU(cU), pU = Math.ceil(EU / 7 + 4), HU = !1; aU % 2 && zU((XU = XU.times(DU)).d, pU), 0 !== (aU = vU(aU / 2));) zU((DU = DU.times(DU)).d, pU);
            return HU = !0, UU.s < 0 ? new AU(cU).div(XU) : IU(XU, EU)
          }
        } else if (dU < 0) throw Error(sU + "NaN");
        return dU = dU < 0 && 1 & UU.d[Math.max(pU, aU)] ? -1 : 1, DU.s = 1, HU = !1, XU = UU.times(FU(DU, EU + 12)), HU = !0, (XU = WU(XU)).s = dU, XU
      }, bU.toPrecision = function(UU, pU) {
        var aU, EU, cU = this,
          dU = cU.constructor;
        return void 0 === UU ? EU = xU(cU, (aU = qU(cU)) <= dU.toExpNeg || aU >= dU.toExpPos) : (rU(UU, 1, XU), void 0 === pU ? pU = dU.rounding : rU(pU, 0, 8), EU = xU(cU = IU(new dU(cU), UU, pU), UU <= (aU = qU(cU)) || aU <= dU.toExpNeg, UU)), EU
      }, bU.toSignificantDigits = bU.tosd = function(UU, pU) {
        var aU = this.constructor;
        return void 0 === UU ? (UU = aU.precision, pU = aU.rounding) : (rU(UU, 1, XU), void 0 === pU ? pU = aU.rounding : rU(pU, 0, 8)), IU(new aU(this), UU, pU)
      }, bU.toString = bU.valueOf = bU.val = bU.toJSON = function() {
        var UU = this,
          pU = qU(UU),
          aU = UU.constructor;
        return xU(UU, pU <= aU.toExpNeg || pU >= aU.toExpPos)
      };
      var fU = function() {
        function UU(UU, pU) {
          var aU, EU = 0,
            cU = UU.length;
          for (UU = UU.slice(); cU--;) aU = UU[cU] * pU + EU, UU[cU] = aU % MU | 0, EU = aU / MU | 0;
          return EU && UU.unshift(EU), UU
        }

        function pU(UU, pU, aU, EU) {
          var cU, XU;
          if (aU != EU) XU = aU > EU ? 1 : -1;
          else
            for (cU = XU = 0; cU < aU; cU++)
              if (UU[cU] != pU[cU]) {
                XU = UU[cU] > pU[cU] ? 1 : -1;
                break
              } return XU
        }

        function aU(UU, pU, aU) {
          for (var EU = 0; aU--;) UU[aU] -= EU, EU = UU[aU] < pU[aU] ? 1 : 0, UU[aU] = EU * MU + UU[aU] - pU[aU];
          for (; !UU[0] && UU.length > 1;) UU.shift()
        }
        return function(EU, cU, XU, dU) {
          var HU, hU, DU, vU, AU, nU, KU, VU, bU, CU, rU, TU, fU, WU, lU, RU, FU, PU, ZU = EU.constructor,
            xU = EU.s == cU.s ? 1 : -1,
            zU = EU.d,
            BU = cU.d;
          if (!EU.s) return new ZU(EU);
          if (!cU.s) throw Error(sU + "Division by zero");
          for (hU = EU.e - cU.e, FU = BU.length, lU = zU.length, VU = (KU = new ZU(xU)).d = [], DU = 0; BU[DU] == (zU[DU] || 0);) ++DU;
          if (BU[DU] > (zU[DU] || 0) && --hU, (TU = null == XU ? XU = ZU.precision : dU ? XU + (qU(EU) - qU(cU)) + 1 : XU) < 0) return new ZU(0);
          if (TU = TU / 7 + 2 | 0, DU = 0, 1 == FU)
            for (vU = 0, BU = BU[0], TU++;
              (DU < lU || vU) && TU--; DU++) fU = vU * MU + (zU[DU] || 0), VU[DU] = fU / BU | 0, vU = fU % BU | 0;
          else {
            for ((vU = MU / (BU[0] + 1) | 0) > 1 && (BU = UU(BU, vU), zU = UU(zU, vU), FU = BU.length, lU = zU.length), WU = FU, CU = (bU = zU.slice(0, FU)).length; CU < FU;) bU[CU++] = 0;
            (PU = BU.slice()).unshift(0), RU = BU[0], BU[1] >= MU / 2 && ++RU;
            do {
              vU = 0, (HU = pU(BU, bU, FU, CU)) < 0 ? (rU = bU[0], FU != CU && (rU = rU * MU + (bU[1] || 0)), (vU = rU / RU | 0) > 1 ? (vU >= MU && (vU = MU - 1), 1 == (HU = pU(AU = UU(BU, vU), bU, nU = AU.length, CU = bU.length)) && (vU--, aU(AU, FU < nU ? PU : BU, nU))) : (0 == vU && (HU = vU = 1), AU = BU.slice()), (nU = AU.length) < CU && AU.unshift(0), aU(bU, AU, CU), -1 == HU && (HU = pU(BU, bU, FU, CU = bU.length)) < 1 && (vU++, aU(bU, FU < CU ? PU : BU, CU)), CU = bU.length) : 0 === HU && (vU++, bU = [0]), VU[DU++] = vU, HU && bU[0] ? bU[CU++] = zU[WU] || 0 : (bU = [zU[WU]], CU = 1)
            } while ((WU++ < lU || void 0 !== bU[0]) && TU--)
          }
          return VU[0] || VU.shift(), KU.e = hU, IU(KU, dU ? XU + qU(KU) + 1 : XU)
        }
      }();

      function WU(UU, pU) {
        var aU, EU, XU, dU, sU, hU = 0,
          vU = 0,
          nU = UU.constructor,
          MU = nU.precision;
        if (qU(UU) > 16) throw Error(DU + qU(UU));
        if (!UU.s) return new nU(cU);
        for (null == pU ? (HU = !1, sU = MU) : sU = pU, dU = new nU(.03125); UU.abs().gte(.1);) UU = UU.times(dU), vU += 5;
        for (sU += Math.log(AU(2, vU)) / Math.LN10 * 2 + 5 | 0, aU = EU = XU = new nU(cU), nU.precision = sU;;) {
          if (EU = IU(EU.times(UU), sU), aU = aU.times(++hU), TU((dU = XU.plus(fU(EU, aU, sU))).d).slice(0, sU) === TU(XU.d).slice(0, sU)) {
            for (; vU--;) XU = IU(XU.times(XU), sU);
            return nU.precision = MU, null == pU ? (HU = !0, IU(XU, MU)) : XU
          }
          XU = dU
        }
      }

      function qU(UU) {
        for (var pU = 7 * UU.e, aU = UU.d[0]; aU >= 10; aU /= 10) pU++;
        return pU
      }

      function lU(UU, pU, aU) {
        if (pU > UU.LN10.sd()) throw HU = !0, aU && (UU.precision = aU), Error(sU + "LN10 precision limit exceeded");
        return IU(new UU(UU.LN10), pU)
      }

      function RU(UU) {
        for (var pU = ""; UU--;) pU += "0";
        return pU
      }

      function FU(UU, pU) {
        var aU, EU, XU, dU, hU, DU, vU, AU, nU, MU = 1,
          KU = UU,
          VU = KU.d,
          bU = KU.constructor,
          CU = bU.precision;
        if (KU.s < 1) throw Error(sU + (KU.s ? "NaN" : "-Infinity"));
        if (KU.eq(cU)) return new bU(0);
        if (null == pU ? (HU = !1, AU = CU) : AU = pU, KU.eq(10)) return null == pU && (HU = !0), lU(bU, AU);
        if (AU += 10, bU.precision = AU, EU = (aU = TU(VU)).charAt(0), dU = qU(KU), !(Math.abs(dU) < 15e14)) return vU = lU(bU, AU + 2, CU).times(dU + ""), KU = FU(new bU(EU + "." + aU.slice(1)), AU - 10).plus(vU), bU.precision = CU, null == pU ? (HU = !0, IU(KU, CU)) : KU;
        for (; EU < 7 && 1 != EU || 1 == EU && aU.charAt(1) > 3;) EU = (aU = TU((KU = KU.times(UU)).d)).charAt(0), MU++;
        for (dU = qU(KU), EU > 1 ? (KU = new bU("0." + aU), dU++) : KU = new bU(EU + "." + aU.slice(1)), DU = hU = KU = fU(KU.minus(cU), KU.plus(cU), AU), nU = IU(KU.times(KU), AU), XU = 3;;) {
          if (hU = IU(hU.times(nU), AU), TU((vU = DU.plus(fU(hU, new bU(XU), AU))).d).slice(0, AU) === TU(DU.d).slice(0, AU)) return DU = DU.times(2), 0 !== dU && (DU = DU.plus(lU(bU, AU + 2, CU).times(dU + ""))), DU = fU(DU, new bU(MU), AU), bU.precision = CU, null == pU ? (HU = !0, IU(DU, CU)) : DU;
          DU = vU, XU += 2
        }
      }

      function PU(UU, pU) {
        var aU, EU, cU;
        for ((aU = pU.indexOf(".")) > -1 && (pU = pU.replace(".", "")), (EU = pU.search(/e/i)) > 0 ? (aU < 0 && (aU = EU), aU += +pU.slice(EU + 1), pU = pU.substring(0, EU)) : aU < 0 && (aU = pU.length), EU = 0; 48 === pU.charCodeAt(EU);) ++EU;
        for (cU = pU.length; 48 === pU.charCodeAt(cU - 1);) --cU;
        if (pU = pU.slice(EU, cU)) {
          if (cU -= EU, aU = aU - EU - 1, UU.e = vU(aU / 7), UU.d = [], EU = (aU + 1) % 7, aU < 0 && (EU += 7), EU < cU) {
            for (EU && UU.d.push(+pU.slice(0, EU)), cU -= 7; EU < cU;) UU.d.push(+pU.slice(EU, EU += 7));
            EU = 7 - (pU = pU.slice(EU)).length
          } else EU -= cU;
          for (; EU--;) pU += "0";
          if (UU.d.push(+pU), HU && (UU.e > VU || UU.e < -VU)) throw Error(DU + aU)
        } else UU.s = 0, UU.e = 0, UU.d = [0];
        return UU
      }

      function IU(UU, pU, aU) {
        var EU, cU, XU, dU, sU, hU, nU, KU, bU = UU.d;
        for (dU = 1, XU = bU[0]; XU >= 10; XU /= 10) dU++;
        if ((EU = pU - dU) < 0) EU += 7, cU = pU, nU = bU[KU = 0];
        else {
          if ((KU = Math.ceil((EU + 1) / 7)) >= (XU = bU.length)) return UU;
          for (nU = XU = bU[KU], dU = 1; XU >= 10; XU /= 10) dU++;
          cU = (EU %= 7) - 7 + dU
        }
        if (void 0 !== aU && (sU = nU / (XU = AU(10, dU - cU - 1)) % 10 | 0, hU = pU < 0 || void 0 !== bU[KU + 1] || nU % XU, hU = aU < 4 ? (sU || hU) && (0 == aU || aU == (UU.s < 0 ? 3 : 2)) : sU > 5 || 5 == sU && (4 == aU || hU || 6 == aU && (EU > 0 ? cU > 0 ? nU / AU(10, dU - cU) : 0 : bU[KU - 1]) % 10 & 1 || aU == (UU.s < 0 ? 8 : 7))), pU < 1 || !bU[0]) return hU ? (XU = qU(UU), bU.length = 1, pU = pU - XU - 1, bU[0] = AU(10, (7 - pU % 7) % 7), UU.e = vU(-pU / 7) || 0) : (bU.length = 1, bU[0] = UU.e = UU.s = 0), UU;
        if (0 == EU ? (bU.length = KU, XU = 1, KU--) : (bU.length = KU + 1, XU = AU(10, 7 - EU), bU[KU] = cU > 0 ? (nU / AU(10, dU - cU) % AU(10, cU) | 0) * XU : 0), hU)
          for (;;) {
            if (0 == KU) {
              (bU[0] += XU) == MU && (bU[0] = 1, ++UU.e);
              break
            }
            if (bU[KU] += XU, bU[KU] != MU) break;
            bU[KU--] = 0, XU = 1
          }
        for (EU = bU.length; 0 === bU[--EU];) bU.pop();
        if (HU && (UU.e > VU || UU.e < -VU)) throw Error(DU + qU(UU));
        return UU
      }

      function ZU(UU, pU) {
        var aU, EU, cU, XU, dU, sU, hU, DU, vU, AU, nU = UU.constructor,
          KU = nU.precision;
        if (!UU.s || !pU.s) return pU.s ? pU.s = -pU.s : pU = new nU(UU), HU ? IU(pU, KU) : pU;
        if (hU = UU.d, AU = pU.d, EU = pU.e, DU = UU.e, hU = hU.slice(), dU = DU - EU) {
          for ((vU = dU < 0) ? (aU = hU, dU = -dU, sU = AU.length) : (aU = AU, EU = DU, sU = hU.length), dU > (cU = Math.max(Math.ceil(KU / 7), sU) + 2) && (dU = cU, aU.length = 1), aU.reverse(), cU = dU; cU--;) aU.push(0);
          aU.reverse()
        } else {
          for ((vU = (cU = hU.length) < (sU = AU.length)) && (sU = cU), cU = 0; cU < sU; cU++)
            if (hU[cU] != AU[cU]) {
              vU = hU[cU] < AU[cU];
              break
            } dU = 0
        }
        for (vU && (aU = hU, hU = AU, AU = aU, pU.s = -pU.s), sU = hU.length, cU = AU.length - sU; cU > 0; --cU) hU[sU++] = 0;
        for (cU = AU.length; cU > dU;) {
          if (hU[--cU] < AU[cU]) {
            for (XU = cU; XU && 0 === hU[--XU];) hU[XU] = MU - 1;
            --hU[XU], hU[cU] += MU
          }
          hU[cU] -= AU[cU]
        }
        for (; 0 === hU[--sU];) hU.pop();
        for (; 0 === hU[0]; hU.shift()) --EU;
        return hU[0] ? (pU.d = hU, pU.e = EU, HU ? IU(pU, KU) : pU) : new nU(0)
      }

      function xU(UU, pU, aU) {
        var EU, cU = qU(UU),
          XU = TU(UU.d),
          dU = XU.length;
        return pU ? (aU && (EU = aU - dU) > 0 ? XU = XU.charAt(0) + "." + XU.slice(1) + RU(EU) : dU > 1 && (XU = XU.charAt(0) + "." + XU.slice(1)), XU = XU + (cU < 0 ? "e" : "e+") + cU) : cU < 0 ? (XU = "0." + RU(-cU - 1) + XU, aU && (EU = aU - dU) > 0 && (XU += RU(EU))) : cU >= dU ? (XU += RU(cU + 1 - dU), aU && (EU = aU - cU - 1) > 0 && (XU = XU + "." + RU(EU))) : ((EU = cU + 1) < dU && (XU = XU.slice(0, EU) + "." + XU.slice(EU)), aU && (EU = aU - dU) > 0 && (cU + 1 === dU && (XU += "."), XU += RU(EU))), UU.s < 0 ? "-" + XU : XU
      }

      function zU(UU, pU) {
        if (UU.length > pU) return UU.length = pU, !0
      }

      function BU(UU) {
        if (!UU || "object" !== typeof UU) throw Error(sU + "Object expected");
        var pU, aU, EU, cU = ["precision", 1, XU, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (pU = 0; pU < cU.length; pU += 3)
          if (void 0 !== (EU = UU[aU = cU[pU]])) {
            if (!(vU(EU) === EU && EU >= cU[pU + 1] && EU <= cU[pU + 2])) throw Error(hU + aU + ": " + EU);
            this[aU] = EU
          } if (void 0 !== (EU = UU[aU = "LN10"])) {
          if (EU != Math.LN10) throw Error(hU + aU + ": " + EU);
          this[aU] = new this(EU)
        }
        return this
      }
      dU = function UU(pU) {
        var aU, EU, cU;

        function XU(UU) {
          var pU = this;
          if (!(pU instanceof XU)) return new XU(UU);
          if (pU.constructor = XU, UU instanceof XU) return pU.s = UU.s, pU.e = UU.e, void(pU.d = (UU = UU.d) ? UU.slice() : UU);
          if ("number" === typeof UU) {
            if (0 * UU !== 0) throw Error(hU + UU);
            if (UU > 0) pU.s = 1;
            else {
              if (!(UU < 0)) return pU.s = 0, pU.e = 0, void(pU.d = [0]);
              UU = -UU, pU.s = -1
            }
            return UU === ~~UU && UU < 1e7 ? (pU.e = 0, void(pU.d = [UU])) : PU(pU, UU.toString())
          }
          if ("string" !== typeof UU) throw Error(hU + UU);
          if (45 === UU.charCodeAt(0) ? (UU = UU.slice(1), pU.s = -1) : pU.s = 1, !nU.test(UU)) throw Error(hU + UU);
          PU(pU, UU)
        }
        if (XU.prototype = bU, XU.ROUND_UP = 0, XU.ROUND_DOWN = 1, XU.ROUND_CEIL = 2, XU.ROUND_FLOOR = 3, XU.ROUND_HALF_UP = 4, XU.ROUND_HALF_DOWN = 5, XU.ROUND_HALF_EVEN = 6, XU.ROUND_HALF_CEIL = 7, XU.ROUND_HALF_FLOOR = 8, XU.clone = UU, XU.config = XU.set = BU, void 0 === pU && (pU = {}), pU)
          for (cU = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], aU = 0; aU < cU.length;) pU.hasOwnProperty(EU = cU[aU++]) || (pU[EU] = this[EU]);
        return XU.config(pU), XU
      }(dU), dU.default = dU.Decimal = dU, cU = new dU(1), void 0 === (EU = function() {
        return dU
      }.call(pU, aU, pU, UU)) || (UU.exports = EU)
    }()
  },
  9663: (UU, pU, aU) => {
    var EU = aU(9129)(aU(8991), "DataView");
    UU.exports = EU
  },
  9116: (UU, pU, aU) => {
    var EU = aU(9119),
      cU = aU(9165),
      XU = aU(9169),
      dU = aU(9177),
      HU = aU(9182);

    function sU(UU) {
      var pU = -1,
        aU = null == UU ? 0 : UU.length;
      for (this.clear(); ++pU < aU;) {
        var EU = UU[pU];
        this.set(EU[0], EU[1])
      }
    }
    sU.prototype.clear = EU, sU.prototype.delete = cU, sU.prototype.get = XU, sU.prototype.has = dU, sU.prototype.set = HU, UU.exports = sU
  },
  9188: (UU, pU, aU) => {
    var EU = aU(9194),
      cU = aU(9196),
      XU = aU(9207),
      dU = aU(9213),
      HU = aU(9220);

    function sU(UU) {
      var pU = -1,
        aU = null == UU ? 0 : UU.length;
      for (this.clear(); ++pU < aU;) {
        var EU = UU[pU];
        this.set(EU[0], EU[1])
      }
    }
    sU.prototype.clear = EU, sU.prototype.delete = cU, sU.prototype.get = XU, sU.prototype.has = dU, sU.prototype.set = HU, UU.exports = sU
  },
  9228: (UU, pU, aU) => {
    var EU = aU(9129)(aU(8991), "Map");
    UU.exports = EU
  },
  9108: (UU, pU, aU) => {
    var EU = aU(9114),
      cU = aU(9235),
      XU = aU(9258),
      dU = aU(9260),
      HU = aU(9263);

    function sU(UU) {
      var pU = -1,
        aU = null == UU ? 0 : UU.length;
      for (this.clear(); ++pU < aU;) {
        var EU = UU[pU];
        this.set(EU[0], EU[1])
      }
    }
    sU.prototype.clear = EU, sU.prototype.delete = cU, sU.prototype.get = XU, sU.prototype.has = dU, sU.prototype.set = HU, UU.exports = sU
  },
  9666: (UU, pU, aU) => {
    var EU = aU(9129)(aU(8991), "Promise");
    UU.exports = EU
  },
  9671: (UU, pU, aU) => {
    var EU = aU(9129)(aU(8991), "Set");
    UU.exports = EU
  },
  9498: (UU, pU, aU) => {
    var EU = aU(9108),
      cU = aU(9501),
      XU = aU(9507);

    function dU(UU) {
      var pU = -1,
        aU = null == UU ? 0 : UU.length;
      for (this.__data__ = new EU; ++pU < aU;) this.add(UU[pU])
    }
    dU.prototype.add = dU.prototype.push = cU, dU.prototype.has = XU, UU.exports = dU
  },
  9442: (UU, pU, aU) => {
    var EU = aU(9188),
      cU = aU(9449),
      XU = aU(9454),
      dU = aU(9456),
      HU = aU(9464),
      sU = aU(9473);

    function hU(UU) {
      var pU = this.__data__ = new EU(UU);
      this.size = pU.size
    }
    hU.prototype.clear = cU, hU.prototype.delete = XU, hU.prototype.get = dU, hU.prototype.has = HU, hU.prototype.set = sU, UU.exports = hU
  },
  9035: (UU, pU, aU) => {
    var EU = aU(8991).Symbol;
    UU.exports = EU
  },
  9534: (UU, pU, aU) => {
    var EU = aU(8991).Uint8Array;
    UU.exports = EU
  },
  9674: (UU, pU, aU) => {
    var EU = aU(9129)(aU(8991), "WeakMap");
    UU.exports = EU
  },
  9830: UU => {
    UU.exports = function(UU, pU, aU) {
      switch (aU.length) {
        case 0:
          return UU.call(pU);
        case 1:
          return UU.call(pU, aU[0]);
        case 2:
          return UU.call(pU, aU[0], aU[1]);
        case 3:
          return UU.call(pU, aU[0], aU[1], aU[2])
      }
      return UU.apply(pU, aU)
    }
  },
  10174: UU => {
    UU.exports = function(UU, pU) {
      for (var aU = -1, EU = null == UU ? 0 : UU.length; ++aU < EU;)
        if (!pU(UU[aU], aU, UU)) return !1;
      return !0
    }
  },
  9572: UU => {
    UU.exports = function(UU, pU) {
      for (var aU = -1, EU = null == UU ? 0 : UU.length, cU = 0, XU = []; ++aU < EU;) {
        var dU = UU[aU];
        pU(dU, aU, UU) && (XU[cU++] = dU)
      }
      return XU
    }
  },
  9896: (UU, pU, aU) => {
    var EU = aU(9901);
    UU.exports = function(UU, pU) {
      return !!(null == UU ? 0 : UU.length) && EU(UU, pU, 0) > -1
    }
  },
  9927: UU => {
    UU.exports = function(UU, pU, aU) {
      for (var EU = -1, cU = null == UU ? 0 : UU.length; ++EU < cU;)
        if (aU(pU, UU[EU])) return !0;
      return !1
    }
  },
  9588: (UU, pU, aU) => {
    var EU = aU(9596),
      cU = aU(9409),
      XU = aU(9061),
      dU = aU(9603),
      HU = aU(9379),
      sU = aU(9612),
      hU = Object.prototype.hasOwnProperty;
    UU.exports = function(UU, pU) {
      var aU = XU(UU),
        DU = !aU && cU(UU),
        vU = !aU && !DU && dU(UU),
        AU = !aU && !DU && !vU && sU(UU),
        nU = aU || DU || vU || AU,
        MU = nU ? EU(UU.length, String) : [],
        KU = MU.length;
      for (var VU in UU) !pU && !hU.call(UU, VU) || nU && ("length" == VU || vU && ("offset" == VU || "parent" == VU) || AU && ("buffer" == VU || "byteLength" == VU || "byteOffset" == VU) || HU(VU, KU)) || MU.push(VU);
      return MU
    }
  },
  9281: UU => {
    UU.exports = function(UU, pU) {
      for (var aU = -1, EU = null == UU ? 0 : UU.length, cU = Array(EU); ++aU < EU;) cU[aU] = pU(UU[aU], aU, UU);
      return cU
    }
  },
  9400: UU => {
    UU.exports = function(UU, pU) {
      for (var aU = -1, EU = pU.length, cU = UU.length; ++aU < EU;) UU[cU + aU] = pU[aU];
      return UU
    }
  },
  9512: UU => {
    UU.exports = function(UU, pU) {
      for (var aU = -1, EU = null == UU ? 0 : UU.length; ++aU < EU;)
        if (pU(UU[aU], aU, UU)) return !0;
      return !1
    }
  },
  9987: UU => {
    UU.exports = function(UU) {
      return UU.split("")
    }
  },
  9203: (UU, pU, aU) => {
    var EU = aU(9205);
    UU.exports = function(UU, pU) {
      for (var aU = UU.length; aU--;)
        if (EU(UU[aU][0], pU)) return aU;
      return -1
    }
  },
  10170: (UU, pU, aU) => {
    var EU = aU(9850);
    UU.exports = function(UU, pU, aU) {
      "__proto__" == pU && EU ? EU(UU, pU, {
        configurable: !0,
        enumerable: !0,
        value: aU,
        writable: !0
      }) : UU[pU] = aU
    }
  },
  9766: (UU, pU, aU) => {
    var EU = aU(9772),
      cU = aU(9794)(EU);
    UU.exports = cU
  },
  10180: (UU, pU, aU) => {
    var EU = aU(9766);
    UU.exports = function(UU, pU) {
      var aU = !0;
      return EU(UU, (function(UU, EU, cU) {
        return aU = !!pU(UU, EU, cU)
      })), aU
    }
  },
  10078: (UU, pU, aU) => {
    var EU = aU(9021);
    UU.exports = function(UU, pU, aU) {
      for (var cU = -1, XU = UU.length; ++cU < XU;) {
        var dU = UU[cU],
          HU = pU(dU);
        if (null != HU && (void 0 === sU ? HU === HU && !EU(HU) : aU(HU, sU))) var sU = HU,
          hU = dU
      }
      return hU
    }
  },
  9909: UU => {
    UU.exports = function(UU, pU, aU, EU) {
      for (var cU = UU.length, XU = aU + (EU ? 1 : -1); EU ? XU-- : ++XU < cU;)
        if (pU(UU[XU], XU, UU)) return XU;
      return -1
    }
  },
  9394: (UU, pU, aU) => {
    var EU = aU(9400),
      cU = aU(9405);
    UU.exports = function UU(pU, aU, XU, dU, HU) {
      var sU = -1,
        hU = pU.length;
      for (XU || (XU = cU), HU || (HU = []); ++sU < hU;) {
        var DU = pU[sU];
        aU > 0 && XU(DU) ? aU > 1 ? UU(DU, aU - 1, XU, dU, HU) : EU(HU, DU) : dU || (HU[HU.length] = DU)
      }
      return HU
    }
  },
  9779: (UU, pU, aU) => {
    var EU = aU(9788)();
    UU.exports = EU
  },
  9772: (UU, pU, aU) => {
    var EU = aU(9779),
      cU = aU(9582);
    UU.exports = function(UU, pU) {
      return UU && EU(UU, pU, cU)
    }
  },
  9081: (UU, pU, aU) => {
    var EU = aU(9086),
      cU = aU(9284);
    UU.exports = function(UU, pU) {
      for (var aU = 0, XU = (pU = EU(pU, UU)).length; null != UU && aU < XU;) UU = UU[cU(pU[aU++])];
      return aU && aU == XU ? UU : void 0
    }
  },
  9562: (UU, pU, aU) => {
    var EU = aU(9400),
      cU = aU(9061);
    UU.exports = function(UU, pU, aU) {
      var XU = pU(UU);
      return cU(UU) ? XU : EU(XU, aU(UU))
    }
  },
  9030: (UU, pU, aU) => {
    var EU = aU(9035),
      cU = aU(9037),
      XU = aU(9039),
      dU = EU ? EU.toStringTag : void 0;
    UU.exports = function(UU) {
      return null == UU ? void 0 === UU ? "[object Undefined]" : "[object Null]" : dU && dU in Object(UU) ? cU(UU) : XU(UU)
    }
  },
  10087: UU => {
    UU.exports = function(UU, pU) {
      return UU > pU
    }
  },
  9714: UU => {
    UU.exports = function(UU, pU) {
      return null != UU && pU in Object(UU)
    }
  },
  9901: (UU, pU, aU) => {
    var EU = aU(9909),
      cU = aU(9916),
      XU = aU(9923);
    UU.exports = function(UU, pU, aU) {
      return pU === pU ? XU(UU, pU, aU) : EU(UU, cU, aU)
    }
  },
  9412: (UU, pU, aU) => {
    var EU = aU(9030),
      cU = aU(9048);
    UU.exports = function(UU) {
      return cU(UU) && "[object Arguments]" == EU(UU)
    }
  },
  9479: (UU, pU, aU) => {
    var EU = aU(9486),
      cU = aU(9048);
    UU.exports = function UU(pU, aU, XU, dU, HU) {
      return pU === aU || (null == pU || null == aU || !cU(pU) && !cU(aU) ? pU !== pU && aU !== aU : EU(pU, aU, XU, dU, UU, HU))
    }
  },
  9486: (UU, pU, aU) => {
    var EU = aU(9442),
      cU = aU(9493),
      XU = aU(9525),
      dU = aU(9553),
      HU = aU(9660),
      sU = aU(9061),
      hU = aU(9603),
      DU = aU(9612),
      vU = "[object Arguments]",
      AU = "[object Array]",
      nU = "[object Object]",
      MU = Object.prototype.hasOwnProperty;
    UU.exports = function(UU, pU, aU, KU, VU, bU) {
      var CU = sU(UU),
        rU = sU(pU),
        TU = CU ? AU : HU(UU),
        fU = rU ? AU : HU(pU),
        WU = (TU = TU == vU ? nU : TU) == nU,
        qU = (fU = fU == vU ? nU : fU) == nU,
        lU = TU == fU;
      if (lU && hU(UU)) {
        if (!hU(pU)) return !1;
        CU = !0, WU = !1
      }
      if (lU && !WU) return bU || (bU = new EU), CU || DU(UU) ? cU(UU, pU, aU, KU, VU, bU) : XU(UU, pU, TU, aU, KU, VU, bU);
      if (!(1 & aU)) {
        var RU = WU && MU.call(UU, "__wrapped__"),
          FU = qU && MU.call(pU, "__wrapped__");
        if (RU || FU) {
          var PU = RU ? UU.value() : UU,
            IU = FU ? pU.value() : pU;
          return bU || (bU = new EU), VU(PU, IU, aU, KU, bU)
        }
      }
      return !!lU && (bU || (bU = new EU), dU(UU, pU, aU, KU, VU, bU))
    }
  },
  9437: (UU, pU, aU) => {
    var EU = aU(9442),
      cU = aU(9479);
    UU.exports = function(UU, pU, aU, XU) {
      var dU = aU.length,
        HU = dU,
        sU = !XU;
      if (null == UU) return !HU;
      for (UU = Object(UU); dU--;) {
        var hU = aU[dU];
        if (sU && hU[2] ? hU[1] !== UU[hU[0]] : !(hU[0] in UU)) return !1
      }
      for (; ++dU < HU;) {
        var DU = (hU = aU[dU])[0],
          vU = UU[DU],
          AU = hU[1];
        if (sU && hU[2]) {
          if (void 0 === vU && !(DU in UU)) return !1
        } else {
          var nU = new EU;
          if (XU) var MU = XU(vU, AU, DU, UU, pU, nU);
          if (!(void 0 === MU ? cU(AU, vU, 3, XU, nU) : MU)) return !1
        }
      }
      return !0
    }
  },
  9916: UU => {
    UU.exports = function(UU) {
      return UU !== UU
    }
  },
  9137: (UU, pU, aU) => {
    var EU = aU(9141),
      cU = aU(9146),
      XU = aU(8981),
      dU = aU(9151),
      HU = /^\[object .+?Constructor\]$/,
      sU = Function.prototype,
      hU = Object.prototype,
      DU = sU.toString,
      vU = hU.hasOwnProperty,
      AU = RegExp("^" + DU.call(vU).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    UU.exports = function(UU) {
      return !(!XU(UU) || cU(UU)) && (EU(UU) ? AU : HU).test(dU(UU))
    }
  },
  9617: (UU, pU, aU) => {
    var EU = aU(9030),
      cU = aU(9377),
      XU = aU(9048),
      dU = {};
    dU["[object Float32Array]"] = dU["[object Float64Array]"] = dU["[object Int8Array]"] = dU["[object Int16Array]"] = dU["[object Int32Array]"] = dU["[object Uint8Array]"] = dU["[object Uint8ClampedArray]"] = dU["[object Uint16Array]"] = dU["[object Uint32Array]"] = !0, dU["[object Arguments]"] = dU["[object Array]"] = dU["[object ArrayBuffer]"] = dU["[object Boolean]"] = dU["[object DataView]"] = dU["[object Date]"] = dU["[object Error]"] = dU["[object Function]"] = dU["[object Map]"] = dU["[object Number]"] = dU["[object Object]"] = dU["[object RegExp]"] = dU["[object Set]"] = dU["[object String]"] = dU["[object WeakMap]"] = !1, UU.exports = function(UU) {
      return XU(UU) && cU(UU.length) && !!dU[EU(UU)]
    }
  },
  9424: (UU, pU, aU) => {
    var EU = aU(9429),
      cU = aU(9702),
      XU = aU(9730),
      dU = aU(9061),
      HU = aU(9739);
    UU.exports = function(UU) {
      return "function" == typeof UU ? UU : null == UU ? XU : "object" == typeof UU ? dU(UU) ? cU(UU[0], UU[1]) : EU(UU) : HU(UU)
    }
  },
  9635: (UU, pU, aU) => {
    var EU = aU(9637),
      cU = aU(9645),
      XU = Object.prototype.hasOwnProperty;
    UU.exports = function(UU) {
      if (!EU(UU)) return cU(UU);
      var pU = [];
      for (var aU in Object(UU)) XU.call(UU, aU) && "constructor" != aU && pU.push(aU);
      return pU
    }
  },
  10096: UU => {
    UU.exports = function(UU, pU) {
      return UU < pU
    }
  },
  9759: (UU, pU, aU) => {
    var EU = aU(9766),
      cU = aU(9375);
    UU.exports = function(UU, pU) {
      var aU = -1,
        XU = cU(UU) ? Array(UU.length) : [];
      return EU(UU, (function(UU, EU, cU) {
        XU[++aU] = pU(UU, EU, cU)
      })), XU
    }
  },
  9429: (UU, pU, aU) => {
    var EU = aU(9437),
      cU = aU(9680),
      XU = aU(9693);
    UU.exports = function(UU) {
      var pU = cU(UU);
      return 1 == pU.length && pU[0][2] ? XU(pU[0][0], pU[0][1]) : function(aU) {
        return aU === UU || EU(aU, UU, pU)
      }
    }
  },
  9702: (UU, pU, aU) => {
    var EU = aU(9479),
      cU = aU(9075),
      XU = aU(9709),
      dU = aU(9089),
      HU = aU(9686),
      sU = aU(9693),
      hU = aU(9284);
    UU.exports = function(UU, pU) {
      return dU(UU) && HU(pU) ? sU(hU(UU), pU) : function(aU) {
        var dU = cU(aU, UU);
        return void 0 === dU && dU === pU ? XU(aU, UU) : EU(pU, dU, 3)
      }
    }
  },
  9417: (UU, pU, aU) => {
    var EU = aU(9281),
      cU = aU(9081),
      XU = aU(9424),
      dU = aU(9759),
      HU = aU(9797),
      sU = aU(9621),
      hU = aU(9806),
      DU = aU(9730),
      vU = aU(9061);
    UU.exports = function(UU, pU, aU) {
      pU = pU.length ? EU(pU, (function(UU) {
        return vU(UU) ? function(pU) {
          return cU(pU, 1 === UU.length ? UU[0] : UU)
        } : UU
      })) : [DU];
      var AU = -1;
      pU = EU(pU, sU(XU));
      var nU = dU(UU, (function(UU, aU, cU) {
        return {
          criteria: EU(pU, (function(pU) {
            return pU(UU)
          })),
          index: ++AU,
          value: UU
        }
      }));
      return HU(nU, (function(UU, pU) {
        return hU(UU, pU, aU)
      }))
    }
  },
  9748: UU => {
    UU.exports = function(UU) {
      return function(pU) {
        return null == pU ? void 0 : pU[UU]
      }
    }
  },
  9750: (UU, pU, aU) => {
    var EU = aU(9081);
    UU.exports = function(UU) {
      return function(pU) {
        return EU(pU, UU)
      }
    }
  },
  9361: UU => {
    var pU = Math.ceil,
      aU = Math.max;
    UU.exports = function(UU, EU, cU, XU) {
      for (var dU = -1, HU = aU(pU((EU - UU) / (cU || 1)), 0), sU = Array(HU); HU--;) sU[XU ? HU : ++dU] = UU, UU += cU;
      return sU
    }
  },
  9817: (UU, pU, aU) => {
    var EU = aU(9730),
      cU = aU(9826),
      XU = aU(9834);
    UU.exports = function(UU, pU) {
      return XU(cU(UU, pU, EU), UU + "")
    }
  },
  9838: (UU, pU, aU) => {
    var EU = aU(9842),
      cU = aU(9850),
      XU = aU(9730),
      dU = cU ? function(UU, pU) {
        return cU(UU, "toString", {
          configurable: !0,
          enumerable: !1,
          value: EU(pU),
          writable: !0
        })
      } : XU;
    UU.exports = dU
  },
  9979: UU => {
    UU.exports = function(UU, pU, aU) {
      var EU = -1,
        cU = UU.length;
      pU < 0 && (pU = -pU > cU ? 0 : cU + pU), (aU = aU > cU ? cU : aU) < 0 && (aU += cU), cU = pU > aU ? 0 : aU - pU >>> 0, pU >>>= 0;
      for (var XU = Array(cU); ++EU < cU;) XU[EU] = UU[EU + pU];
      return XU
    }
  },
  10247: (UU, pU, aU) => {
    var EU = aU(9766);
    UU.exports = function(UU, pU) {
      var aU;
      return EU(UU, (function(UU, EU, cU) {
        return !(aU = pU(UU, EU, cU))
      })), !!aU
    }
  },
  9797: UU => {
    UU.exports = function(UU, pU) {
      var aU = UU.length;
      for (UU.sort(pU); aU--;) UU[aU] = UU[aU].value;
      return UU
    }
  },
  9596: UU => {
    UU.exports = function(UU, pU) {
      for (var aU = -1, EU = Array(UU); ++aU < UU;) EU[aU] = pU(aU);
      return EU
    }
  },
  9277: (UU, pU, aU) => {
    var EU = aU(9035),
      cU = aU(9281),
      XU = aU(9061),
      dU = aU(9021),
      HU = EU ? EU.prototype : void 0,
      sU = HU ? HU.toString : void 0;
    UU.exports = function UU(pU) {
      if ("string" == typeof pU) return pU;
      if (XU(pU)) return cU(pU, UU) + "";
      if (dU(pU)) return sU ? sU.call(pU) : "";
      var aU = pU + "";
      return "0" == aU && 1 / pU == -1 / 0 ? "-0" : aU
    }
  },
  9010: (UU, pU, aU) => {
    var EU = aU(9017),
      cU = /^\s+/;
    UU.exports = function(UU) {
      return UU ? UU.slice(0, EU(UU) + 1).replace(cU, "") : UU
    }
  },
  9621: UU => {
    UU.exports = function(UU) {
      return function(pU) {
        return UU(pU)
      }
    }
  },
  9891: (UU, pU, aU) => {
    var EU = aU(9498),
      cU = aU(9896),
      XU = aU(9927),
      dU = aU(9518),
      HU = aU(9935),
      sU = aU(9547);
    UU.exports = function(UU, pU, aU) {
      var hU = -1,
        DU = cU,
        vU = UU.length,
        AU = !0,
        nU = [],
        MU = nU;
      if (aU) AU = !1, DU = XU;
      else if (vU >= 200) {
        var KU = pU ? null : HU(UU);
        if (KU) return sU(KU);
        AU = !1, DU = dU, MU = new EU
      } else MU = pU ? [] : nU;
      UU: for (; ++hU < vU;) {
        var VU = UU[hU],
          bU = pU ? pU(VU) : VU;
        if (VU = aU || 0 !== VU ? VU : 0, AU && bU === bU) {
          for (var CU = MU.length; CU--;)
            if (MU[CU] === bU) continue UU;
          pU && MU.push(bU), nU.push(VU)
        } else DU(MU, bU, aU) || (MU !== nU && MU.push(bU), nU.push(VU))
      }
      return nU
    }
  },
  9518: UU => {
    UU.exports = function(UU, pU) {
      return UU.has(pU)
    }
  },
  9086: (UU, pU, aU) => {
    var EU = aU(9061),
      cU = aU(9089),
      XU = aU(9094),
      dU = aU(9272);
    UU.exports = function(UU, pU) {
      return EU(UU) ? UU : cU(UU, pU) ? [UU] : XU(dU(UU))
    }
  },
  9975: (UU, pU, aU) => {
    var EU = aU(9979);
    UU.exports = function(UU, pU, aU) {
      var cU = UU.length;
      return aU = void 0 === aU ? cU : aU, !pU && aU >= cU ? UU : EU(UU, pU, aU)
    }
  },
  9815: (UU, pU, aU) => {
    var EU = aU(9021);
    UU.exports = function(UU, pU) {
      if (UU !== pU) {
        var aU = void 0 !== UU,
          cU = null === UU,
          XU = UU === UU,
          dU = EU(UU),
          HU = void 0 !== pU,
          sU = null === pU,
          hU = pU === pU,
          DU = EU(pU);
        if (!sU && !DU && !dU && UU > pU || dU && HU && hU && !sU && !DU || cU && HU && hU || !aU && hU || !XU) return 1;
        if (!cU && !dU && !DU && UU < pU || DU && aU && XU && !cU && !dU || sU && aU && XU || !HU && XU || !hU) return -1
      }
      return 0
    }
  },
  9806: (UU, pU, aU) => {
    var EU = aU(9815);
    UU.exports = function(UU, pU, aU) {
      for (var cU = -1, XU = UU.criteria, dU = pU.criteria, HU = XU.length, sU = aU.length; ++cU < HU;) {
        var hU = EU(XU[cU], dU[cU]);
        if (hU) return cU >= sU ? hU : hU * ("desc" == aU[cU] ? -1 : 1)
      }
      return UU.index - pU.index
    }
  },
  9148: (UU, pU, aU) => {
    var EU = aU(8991)["__core-js_shared__"];
    UU.exports = EU
  },
  9794: (UU, pU, aU) => {
    var EU = aU(9375);
    UU.exports = function(UU, pU) {
      return function(aU, cU) {
        if (null == aU) return aU;
        if (!EU(aU)) return UU(aU, cU);
        for (var XU = aU.length, dU = pU ? XU : -1, HU = Object(aU);
          (pU ? dU-- : ++dU < XU) && !1 !== cU(HU[dU], dU, HU););
        return aU
      }
    }
  },
  9788: UU => {
    UU.exports = function(UU) {
      return function(pU, aU, EU) {
        for (var cU = -1, XU = Object(pU), dU = EU(pU), HU = dU.length; HU--;) {
          var sU = dU[UU ? HU : ++cU];
          if (!1 === aU(XU[sU], sU, XU)) break
        }
        return pU
      }
    }
  },
  9969: (UU, pU, aU) => {
    var EU = aU(9975),
      cU = aU(9982),
      XU = aU(9984),
      dU = aU(9272);
    UU.exports = function(UU) {
      return function(pU) {
        pU = dU(pU);
        var aU = cU(pU) ? XU(pU) : void 0,
          HU = aU ? aU[0] : pU.charAt(0),
          sU = aU ? EU(aU, 1).join("") : pU.slice(1);
        return HU[UU]() + sU
      }
    }
  },
  10264: (UU, pU, aU) => {
    var EU = aU(9424),
      cU = aU(9375),
      XU = aU(9582);
    UU.exports = function(UU) {
      return function(pU, aU, dU) {
        var HU = Object(pU);
        if (!cU(pU)) {
          var sU = EU(aU, 3);
          pU = XU(pU), aU = function(UU) {
            return sU(HU[UU], UU, HU)
          }
        }
        var hU = UU(pU, aU, dU);
        return hU > -1 ? HU[sU ? pU[hU] : hU] : void 0
      }
    }
  },
  9355: (UU, pU, aU) => {
    var EU = aU(9361),
      cU = aU(9367),
      XU = aU(9381);
    UU.exports = function(UU) {
      return function(pU, aU, dU) {
        return dU && "number" != typeof dU && cU(pU, aU, dU) && (aU = dU = void 0), pU = XU(pU), void 0 === aU ? (aU = pU, pU = 0) : aU = XU(aU), dU = void 0 === dU ? pU < aU ? 1 : -1 : XU(dU), EU(pU, aU, dU, UU)
      }
    }
  },
  9935: (UU, pU, aU) => {
    var EU = aU(9671),
      cU = aU(9941),
      XU = aU(9547),
      dU = EU && 1 / XU(new EU([, -0]))[1] == 1 / 0 ? function(UU) {
        return new EU(UU)
      } : cU;
    UU.exports = dU
  },
  9850: (UU, pU, aU) => {
    var EU = aU(9129),
      cU = function() {
        try {
          var UU = EU(Object, "defineProperty");
          return UU({}, "", {}), UU
        } catch (pU) {}
      }();
    UU.exports = cU
  },
  9493: (UU, pU, aU) => {
    var EU = aU(9498),
      cU = aU(9512),
      XU = aU(9518);
    UU.exports = function(UU, pU, aU, dU, HU, sU) {
      var hU = 1 & aU,
        DU = UU.length,
        vU = pU.length;
      if (DU != vU && !(hU && vU > DU)) return !1;
      var AU = sU.get(UU),
        nU = sU.get(pU);
      if (AU && nU) return AU == pU && nU == UU;
      var MU = -1,
        KU = !0,
        VU = 2 & aU ? new EU : void 0;
      for (sU.set(UU, pU), sU.set(pU, UU); ++MU < DU;) {
        var bU = UU[MU],
          CU = pU[MU];
        if (dU) var rU = hU ? dU(CU, bU, MU, pU, UU, sU) : dU(bU, CU, MU, UU, pU, sU);
        if (void 0 !== rU) {
          if (rU) continue;
          KU = !1;
          break
        }
        if (VU) {
          if (!cU(pU, (function(UU, pU) {
              if (!XU(VU, pU) && (bU === UU || HU(bU, UU, aU, dU, sU))) return VU.push(pU)
            }))) {
            KU = !1;
            break
          }
        } else if (bU !== CU && !HU(bU, CU, aU, dU, sU)) {
          KU = !1;
          break
        }
      }
      return sU.delete(UU), sU.delete(pU), KU
    }
  },
  9525: (UU, pU, aU) => {
    var EU = aU(9035),
      cU = aU(9534),
      XU = aU(9205),
      dU = aU(9493),
      HU = aU(9543),
      sU = aU(9547),
      hU = EU ? EU.prototype : void 0,
      DU = hU ? hU.valueOf : void 0;
    UU.exports = function(UU, pU, aU, EU, hU, vU, AU) {
      switch (aU) {
        case "[object DataView]":
          if (UU.byteLength != pU.byteLength || UU.byteOffset != pU.byteOffset) return !1;
          UU = UU.buffer, pU = pU.buffer;
        case "[object ArrayBuffer]":
          return !(UU.byteLength != pU.byteLength || !vU(new cU(UU), new cU(pU)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return XU(+UU, +pU);
        case "[object Error]":
          return UU.name == pU.name && UU.message == pU.message;
        case "[object RegExp]":
        case "[object String]":
          return UU == pU + "";
        case "[object Map]":
          var nU = HU;
        case "[object Set]":
          var MU = 1 & EU;
          if (nU || (nU = sU), UU.size != pU.size && !MU) return !1;
          var KU = AU.get(UU);
          if (KU) return KU == pU;
          EU |= 2, AU.set(UU, pU);
          var VU = dU(nU(UU), nU(pU), EU, hU, vU, AU);
          return AU.delete(UU), VU;
        case "[object Symbol]":
          if (DU) return DU.call(UU) == DU.call(pU)
      }
      return !1
    }
  },
  9553: (UU, pU, aU) => {
    var EU = aU(9555),
      cU = Object.prototype.hasOwnProperty;
    UU.exports = function(UU, pU, aU, XU, dU, HU) {
      var sU = 1 & aU,
        hU = EU(UU),
        DU = hU.length;
      if (DU != EU(pU).length && !sU) return !1;
      for (var vU = DU; vU--;) {
        var AU = hU[vU];
        if (!(sU ? AU in pU : cU.call(pU, AU))) return !1
      }
      var nU = HU.get(UU),
        MU = HU.get(pU);
      if (nU && MU) return nU == pU && MU == UU;
      var KU = !0;
      HU.set(UU, pU), HU.set(pU, UU);
      for (var VU = sU; ++vU < DU;) {
        var bU = UU[AU = hU[vU]],
          CU = pU[AU];
        if (XU) var rU = sU ? XU(CU, bU, AU, pU, UU, HU) : XU(bU, CU, AU, UU, pU, HU);
        if (!(void 0 === rU ? bU === CU || dU(bU, CU, aU, XU, HU) : rU)) {
          KU = !1;
          break
        }
        VU || (VU = "constructor" == AU)
      }
      if (KU && !VU) {
        var TU = UU.constructor,
          fU = pU.constructor;
        TU == fU || !("constructor" in UU) || !("constructor" in pU) || "function" == typeof TU && TU instanceof TU && "function" == typeof fU && fU instanceof fU || (KU = !1)
      }
      return HU.delete(UU), HU.delete(pU), KU
    }
  },
  8994: (UU, pU, aU) => {
    var EU = "object" == typeof aU.g && aU.g && aU.g.Object === Object && aU.g;
    UU.exports = EU
  },
  9555: (UU, pU, aU) => {
    var EU = aU(9562),
      cU = aU(9567),
      XU = aU(9582);
    UU.exports = function(UU) {
      return EU(UU, XU, cU)
    }
  },
  9240: (UU, pU, aU) => {
    var EU = aU(9249);
    UU.exports = function(UU, pU) {
      var aU = UU.__data__;
      return EU(pU) ? aU["string" == typeof pU ? "string" : "hash"] : aU.map
    }
  },
  9680: (UU, pU, aU) => {
    var EU = aU(9686),
      cU = aU(9582);
    UU.exports = function(UU) {
      for (var pU = cU(UU), aU = pU.length; aU--;) {
        var XU = pU[aU],
          dU = UU[XU];
        pU[aU] = [XU, dU, EU(dU)]
      }
      return pU
    }
  },
  9129: (UU, pU, aU) => {
    var EU = aU(9137),
      cU = aU(9157);
    UU.exports = function(UU, pU) {
      var aU = cU(UU, pU);
      return EU(aU) ? aU : void 0
    }
  },
  10219: (UU, pU, aU) => {
    var EU = aU(9652)(Object.getPrototypeOf, Object);
    UU.exports = EU
  },
  9037: (UU, pU, aU) => {
    var EU = aU(9035),
      cU = Object.prototype,
      XU = cU.hasOwnProperty,
      dU = cU.toString,
      HU = EU ? EU.toStringTag : void 0;
    UU.exports = function(UU) {
      var pU = XU.call(UU, HU),
        aU = UU[HU];
      try {
        UU[HU] = void 0;
        var EU = !0
      } catch (sU) {}
      var cU = dU.call(UU);
      return EU && (pU ? UU[HU] = aU : delete UU[HU]), cU
    }
  },
  9567: (UU, pU, aU) => {
    var EU = aU(9572),
      cU = aU(9578),
      XU = Object.prototype.propertyIsEnumerable,
      dU = Object.getOwnPropertySymbols,
      HU = dU ? function(UU) {
        return null == UU ? [] : (UU = Object(UU), EU(dU(UU), (function(pU) {
          return XU.call(UU, pU)
        })))
      } : cU;
    UU.exports = HU
  },
  9660: (UU, pU, aU) => {
    var EU = aU(9663),
      cU = aU(9228),
      XU = aU(9666),
      dU = aU(9671),
      HU = aU(9674),
      sU = aU(9030),
      hU = aU(9151),
      DU = "[object Map]",
      vU = "[object Promise]",
      AU = "[object Set]",
      nU = "[object WeakMap]",
      MU = "[object DataView]",
      KU = hU(EU),
      VU = hU(cU),
      bU = hU(XU),
      CU = hU(dU),
      rU = hU(HU),
      TU = sU;
    (EU && TU(new EU(new ArrayBuffer(1))) != MU || cU && TU(new cU) != DU || XU && TU(XU.resolve()) != vU || dU && TU(new dU) != AU || HU && TU(new HU) != nU) && (TU = function(UU) {
      var pU = sU(UU),
        aU = "[object Object]" == pU ? UU.constructor : void 0,
        EU = aU ? hU(aU) : "";
      if (EU) switch (EU) {
        case KU:
          return MU;
        case VU:
          return DU;
        case bU:
          return vU;
        case CU:
          return AU;
        case rU:
          return nU
      }
      return pU
    }), UU.exports = TU
  },
  9157: UU => {
    UU.exports = function(UU, pU) {
      return null == UU ? void 0 : UU[pU]
    }
  },
  9722: (UU, pU, aU) => {
    var EU = aU(9086),
      cU = aU(9409),
      XU = aU(9061),
      dU = aU(9379),
      HU = aU(9377),
      sU = aU(9284);
    UU.exports = function(UU, pU, aU) {
      for (var hU = -1, DU = (pU = EU(pU, UU)).length, vU = !1; ++hU < DU;) {
        var AU = sU(pU[hU]);
        if (!(vU = null != UU && aU(UU, AU))) break;
        UU = UU[AU]
      }
      return vU || ++hU != DU ? vU : !!(DU = null == UU ? 0 : UU.length) && HU(DU) && dU(AU, DU) && (XU(UU) || cU(UU))
    }
  },
  9982: UU => {
    var pU = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    UU.exports = function(UU) {
      return pU.test(UU)
    }
  },
  9119: (UU, pU, aU) => {
    var EU = aU(9124);
    UU.exports = function() {
      this.__data__ = EU ? EU(null) : {}, this.size = 0
    }
  },
  9165: UU => {
    UU.exports = function(UU) {
      var pU = this.has(UU) && delete this.__data__[UU];
      return this.size -= pU ? 1 : 0, pU
    }
  },
  9169: (UU, pU, aU) => {
    var EU = aU(9124),
      cU = Object.prototype.hasOwnProperty;
    UU.exports = function(UU) {
      var pU = this.__data__;
      if (EU) {
        var aU = pU[UU];
        return "__lodash_hash_undefined__" === aU ? void 0 : aU
      }
      return cU.call(pU, UU) ? pU[UU] : void 0
    }
  },
  9177: (UU, pU, aU) => {
    var EU = aU(9124),
      cU = Object.prototype.hasOwnProperty;
    UU.exports = function(UU) {
      var pU = this.__data__;
      return EU ? void 0 !== pU[UU] : cU.call(pU, UU)
    }
  },
  9182: (UU, pU, aU) => {
    var EU = aU(9124);
    UU.exports = function(UU, pU) {
      var aU = this.__data__;
      return this.size += this.has(UU) ? 0 : 1, aU[UU] = EU && void 0 === pU ? "__lodash_hash_undefined__" : pU, this
    }
  },
  9405: (UU, pU, aU) => {
    var EU = aU(9035),
      cU = aU(9409),
      XU = aU(9061),
      dU = EU ? EU.isConcatSpreadable : void 0;
    UU.exports = function(UU) {
      return XU(UU) || cU(UU) || !!(dU && UU && UU[dU])
    }
  },
  9379: UU => {
    var pU = /^(?:0|[1-9]\d*)$/;
    UU.exports = function(UU, aU) {
      var EU = typeof UU;
      return !!(aU = null == aU ? 9007199254740991 : aU) && ("number" == EU || "symbol" != EU && pU.test(UU)) && UU > -1 && UU % 1 == 0 && UU < aU
    }
  },
  9367: (UU, pU, aU) => {
    var EU = aU(9205),
      cU = aU(9375),
      XU = aU(9379),
      dU = aU(8981);
    UU.exports = function(UU, pU, aU) {
      if (!dU(aU)) return !1;
      var HU = typeof pU;
      return !!("number" == HU ? cU(aU) && XU(pU, aU.length) : "string" == HU && pU in aU) && EU(aU[pU], UU)
    }
  },
  9089: (UU, pU, aU) => {
    var EU = aU(9061),
      cU = aU(9021),
      XU = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      dU = /^\w*$/;
    UU.exports = function(UU, pU) {
      if (EU(UU)) return !1;
      var aU = typeof UU;
      return !("number" != aU && "symbol" != aU && "boolean" != aU && null != UU && !cU(UU)) || (dU.test(UU) || !XU.test(UU) || null != pU && UU in Object(pU))
    }
  },
  9249: UU => {
    UU.exports = function(UU) {
      var pU = typeof UU;
      return "string" == pU || "number" == pU || "symbol" == pU || "boolean" == pU ? "__proto__" !== UU : null === UU
    }
  },
  9146: (UU, pU, aU) => {
    var EU = aU(9148),
      cU = function() {
        var UU = /[^.]+$/.exec(EU && EU.keys && EU.keys.IE_PROTO || "");
        return UU ? "Symbol(src)_1." + UU : ""
      }();
    UU.exports = function(UU) {
      return !!cU && cU in UU
    }
  },
  9637: UU => {
    var pU = Object.prototype;
    UU.exports = function(UU) {
      var aU = UU && UU.constructor;
      return UU === ("function" == typeof aU && aU.prototype || pU)
    }
  },
  9686: (UU, pU, aU) => {
    var EU = aU(8981);
    UU.exports = function(UU) {
      return UU === UU && !EU(UU)
    }
  },
  9194: UU => {
    UU.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  9196: (UU, pU, aU) => {
    var EU = aU(9203),
      cU = Array.prototype.splice;
    UU.exports = function(UU) {
      var pU = this.__data__,
        aU = EU(pU, UU);
      return !(aU < 0) && (aU == pU.length - 1 ? pU.pop() : cU.call(pU, aU, 1), --this.size, !0)
    }
  },
  9207: (UU, pU, aU) => {
    var EU = aU(9203);
    UU.exports = function(UU) {
      var pU = this.__data__,
        aU = EU(pU, UU);
      return aU < 0 ? void 0 : pU[aU][1]
    }
  },
  9213: (UU, pU, aU) => {
    var EU = aU(9203);
    UU.exports = function(UU) {
      return EU(this.__data__, UU) > -1
    }
  },
  9220: (UU, pU, aU) => {
    var EU = aU(9203);
    UU.exports = function(UU, pU) {
      var aU = this.__data__,
        cU = EU(aU, UU);
      return cU < 0 ? (++this.size, aU.push([UU, pU])) : aU[cU][1] = pU, this
    }
  },
  9114: (UU, pU, aU) => {
    var EU = aU(9116),
      cU = aU(9188),
      XU = aU(9228);
    UU.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new EU,
        map: new(XU || cU),
        string: new EU
      }
    }
  },
  9235: (UU, pU, aU) => {
    var EU = aU(9240);
    UU.exports = function(UU) {
      var pU = EU(this, UU).delete(UU);
      return this.size -= pU ? 1 : 0, pU
    }
  },
  9258: (UU, pU, aU) => {
    var EU = aU(9240);
    UU.exports = function(UU) {
      return EU(this, UU).get(UU)
    }
  },
  9260: (UU, pU, aU) => {
    var EU = aU(9240);
    UU.exports = function(UU) {
      return EU(this, UU).has(UU)
    }
  },
  9263: (UU, pU, aU) => {
    var EU = aU(9240);
    UU.exports = function(UU, pU) {
      var aU = EU(this, UU),
        cU = aU.size;
      return aU.set(UU, pU), this.size += aU.size == cU ? 0 : 1, this
    }
  },
  9543: UU => {
    UU.exports = function(UU) {
      var pU = -1,
        aU = Array(UU.size);
      return UU.forEach((function(UU, EU) {
        aU[++pU] = [EU, UU]
      })), aU
    }
  },
  9693: UU => {
    UU.exports = function(UU, pU) {
      return function(aU) {
        return null != aU && (aU[UU] === pU && (void 0 !== pU || UU in Object(aU)))
      }
    }
  },
  9101: (UU, pU, aU) => {
    var EU = aU(9103);
    UU.exports = function(UU) {
      var pU = EU(UU, (function(UU) {
          return 500 === aU.size && aU.clear(), UU
        })),
        aU = pU.cache;
      return pU
    }
  },
  9124: (UU, pU, aU) => {
    var EU = aU(9129)(Object, "create");
    UU.exports = EU
  },
  9645: (UU, pU, aU) => {
    var EU = aU(9652)(Object.keys, Object);
    UU.exports = EU
  },
  9627: (UU, pU, aU) => {
    UU = aU.nmd(UU);
    var EU = aU(8994),
      cU = pU && !pU.nodeType && pU,
      XU = cU && UU && !UU.nodeType && UU,
      dU = XU && XU.exports === cU && EU.process,
      HU = function() {
        try {
          var UU = XU && XU.require && XU.require("util").types;
          return UU || dU && dU.binding && dU.binding("util")
        } catch (pU) {}
      }();
    UU.exports = HU
  },
  9039: UU => {
    var pU = Object.prototype.toString;
    UU.exports = function(UU) {
      return pU.call(UU)
    }
  },
  9652: UU => {
    UU.exports = function(UU, pU) {
      return function(aU) {
        return UU(pU(aU))
      }
    }
  },
  9826: (UU, pU, aU) => {
    var EU = aU(9830),
      cU = Math.max;
    UU.exports = function(UU, pU, aU) {
      return pU = cU(void 0 === pU ? UU.length - 1 : pU, 0),
        function() {
          for (var XU = arguments, dU = -1, HU = cU(XU.length - pU, 0), sU = Array(HU); ++dU < HU;) sU[dU] = XU[pU + dU];
          dU = -1;
          for (var hU = Array(pU + 1); ++dU < pU;) hU[dU] = XU[dU];
          return hU[pU] = aU(sU), EU(UU, this, hU)
        }
    }
  },
  8991: (UU, pU, aU) => {
    var EU = aU(8994),
      cU = "object" == typeof self && self && self.Object === Object && self,
      XU = EU || cU || Function("return this")();
    UU.exports = XU
  },
  9501: UU => {
    UU.exports = function(UU) {
      return this.__data__.set(UU, "__lodash_hash_undefined__"), this
    }
  },
  9507: UU => {
    UU.exports = function(UU) {
      return this.__data__.has(UU)
    }
  },
  9547: UU => {
    UU.exports = function(UU) {
      var pU = -1,
        aU = Array(UU.size);
      return UU.forEach((function(UU) {
        aU[++pU] = UU
      })), aU
    }
  },
  9834: (UU, pU, aU) => {
    var EU = aU(9838),
      cU = aU(9858)(EU);
    UU.exports = cU
  },
  9858: UU => {
    var pU = Date.now;
    UU.exports = function(UU) {
      var aU = 0,
        EU = 0;
      return function() {
        var cU = pU(),
          XU = 16 - (cU - EU);
        if (EU = cU, XU > 0) {
          if (++aU >= 800) return arguments[0]
        } else aU = 0;
        return UU.apply(void 0, arguments)
      }
    }
  },
  9449: (UU, pU, aU) => {
    var EU = aU(9188);
    UU.exports = function() {
      this.__data__ = new EU, this.size = 0
    }
  },
  9454: UU => {
    UU.exports = function(UU) {
      var pU = this.__data__,
        aU = pU.delete(UU);
      return this.size = pU.size, aU
    }
  },
  9456: UU => {
    UU.exports = function(UU) {
      return this.__data__.get(UU)
    }
  },
  9464: UU => {
    UU.exports = function(UU) {
      return this.__data__.has(UU)
    }
  },
  9473: (UU, pU, aU) => {
    var EU = aU(9188),
      cU = aU(9228),
      XU = aU(9108);
    UU.exports = function(UU, pU) {
      var aU = this.__data__;
      if (aU instanceof EU) {
        var dU = aU.__data__;
        if (!cU || dU.length < 199) return dU.push([UU, pU]), this.size = ++aU.size, this;
        aU = this.__data__ = new XU(dU)
      }
      return aU.set(UU, pU), this.size = aU.size, this
    }
  },
  9923: UU => {
    UU.exports = function(UU, pU, aU) {
      for (var EU = aU - 1, cU = UU.length; ++EU < cU;)
        if (UU[EU] === pU) return EU;
      return -1
    }
  },
  9984: (UU, pU, aU) => {
    var EU = aU(9987),
      cU = aU(9982),
      XU = aU(9996);
    UU.exports = function(UU) {
      return cU(UU) ? XU(UU) : EU(UU)
    }
  },
  9094: (UU, pU, aU) => {
    var EU = aU(9101),
      cU = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      XU = /\\(\\)?/g,
      dU = EU((function(UU) {
        var pU = [];
        return 46 === UU.charCodeAt(0) && pU.push(""), UU.replace(cU, (function(UU, aU, EU, cU) {
          pU.push(EU ? cU.replace(XU, "$1") : aU || UU)
        })), pU
      }));
    UU.exports = dU
  },
  9284: (UU, pU, aU) => {
    var EU = aU(9021);
    UU.exports = function(UU) {
      if ("string" == typeof UU || EU(UU)) return UU;
      var pU = UU + "";
      return "0" == pU && 1 / UU == -1 / 0 ? "-0" : pU
    }
  },
  9151: UU => {
    var pU = Function.prototype.toString;
    UU.exports = function(UU) {
      if (null != UU) {
        try {
          return pU.call(UU)
        } catch (aU) {}
        try {
          return UU + ""
        } catch (aU) {}
      }
      return ""
    }
  },
  9017: UU => {
    var pU = /\s/;
    UU.exports = function(UU) {
      for (var aU = UU.length; aU-- && pU.test(UU.charAt(aU)););
      return aU
    }
  },
  9996: UU => {
    var pU = "\\ud800-\\udfff",
      aU = "[" + pU + "]",
      EU = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      cU = "\\ud83c[\\udffb-\\udfff]",
      XU = "[^" + pU + "]",
      dU = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      HU = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      sU = "(?:" + EU + "|" + cU + ")" + "?",
      hU = "[\\ufe0e\\ufe0f]?",
      DU = hU + sU + ("(?:\\u200d(?:" + [XU, dU, HU].join("|") + ")" + hU + sU + ")*"),
      vU = "(?:" + [XU + EU + "?", EU, dU, HU, aU].join("|") + ")",
      AU = RegExp(cU + "(?=" + cU + ")|" + vU + DU, "g");
    UU.exports = function(UU) {
      return UU.match(AU) || []
    }
  },
  9842: UU => {
    UU.exports = function(UU) {
      return function() {
        return UU
      }
    }
  },
  8973: (UU, pU, aU) => {
    var EU = aU(8981),
      cU = aU(8986),
      XU = aU(9002),
      dU = Math.max,
      HU = Math.min;
    UU.exports = function(UU, pU, aU) {
      var sU, hU, DU, vU, AU, nU, MU = 0,
        KU = !1,
        VU = !1,
        bU = !0;
      if ("function" != typeof UU) throw new TypeError("Expected a function");

      function CU(pU) {
        var aU = sU,
          EU = hU;
        return sU = hU = void 0, MU = pU, vU = UU.apply(EU, aU)
      }

      function rU(UU) {
        return MU = UU, AU = setTimeout(WU, pU), KU ? CU(UU) : vU
      }

      function TU(UU) {
        var aU = pU - (UU - nU);
        return VU ? HU(aU, DU - (UU - MU)) : aU
      }

      function fU(UU) {
        var aU = UU - nU;
        return void 0 === nU || aU >= pU || aU < 0 || VU && UU - MU >= DU
      }

      function WU() {
        var UU = cU();
        if (fU(UU)) return qU(UU);
        AU = setTimeout(WU, TU(UU))
      }

      function qU(UU) {
        return AU = void 0, bU && sU ? CU(UU) : (sU = hU = void 0, vU)
      }

      function lU() {
        var UU = cU(),
          aU = fU(UU);
        if (sU = arguments, hU = this, nU = UU, aU) {
          if (void 0 === AU) return rU(nU);
          if (VU) return clearTimeout(AU), AU = setTimeout(WU, pU), CU(nU)
        }
        return void 0 === AU && (AU = setTimeout(WU, pU)), vU
      }
      return pU = XU(pU) || 0, EU(aU) && (KU = !!aU.leading, DU = (VU = "maxWait" in aU) ? dU(XU(aU.maxWait) || 0, pU) : DU, bU = "trailing" in aU ? !!aU.trailing : bU), lU.cancel = function() {
        void 0 !== AU && clearTimeout(AU), MU = 0, sU = nU = hU = AU = void 0
      }, lU.flush = function() {
        return void 0 === AU ? vU : qU(cU())
      }, lU
    }
  },
  9205: UU => {
    UU.exports = function(UU, pU) {
      return UU === pU || UU !== UU && pU !== pU
    }
  },
  10172: (UU, pU, aU) => {
    var EU = aU(10174),
      cU = aU(10180),
      XU = aU(9424),
      dU = aU(9061),
      HU = aU(9367);
    UU.exports = function(UU, pU, aU) {
      var sU = dU(UU) ? EU : cU;
      return aU && HU(UU, pU, aU) && (pU = void 0), sU(UU, XU(pU, 3))
    }
  },
  10256: (UU, pU, aU) => {
    var EU = aU(10264)(aU(10266));
    UU.exports = EU
  },
  10266: (UU, pU, aU) => {
    var EU = aU(9909),
      cU = aU(9424),
      XU = aU(10271),
      dU = Math.max;
    UU.exports = function(UU, pU, aU) {
      var HU = null == UU ? 0 : UU.length;
      if (!HU) return -1;
      var sU = null == aU ? 0 : XU(aU);
      return sU < 0 && (sU = dU(HU + sU, 0)), EU(UU, cU(pU, 3), sU)
    }
  },
  10099: (UU, pU, aU) => {
    var EU = aU(9394),
      cU = aU(10106);
    UU.exports = function(UU, pU) {
      return EU(cU(UU, pU), 1)
    }
  },
  9075: (UU, pU, aU) => {
    var EU = aU(9081);
    UU.exports = function(UU, pU, aU) {
      var cU = null == UU ? void 0 : EU(UU, pU);
      return void 0 === cU ? aU : cU
    }
  },
  9709: (UU, pU, aU) => {
    var EU = aU(9714),
      cU = aU(9722);
    UU.exports = function(UU, pU) {
      return null != UU && cU(UU, pU, EU)
    }
  },
  9730: UU => {
    UU.exports = function(UU) {
      return UU
    }
  },
  9409: (UU, pU, aU) => {
    var EU = aU(9412),
      cU = aU(9048),
      XU = Object.prototype,
      dU = XU.hasOwnProperty,
      HU = XU.propertyIsEnumerable,
      sU = EU(function() {
        return arguments
      }()) ? EU : function(UU) {
        return cU(UU) && dU.call(UU, "callee") && !HU.call(UU, "callee")
      };
    UU.exports = sU
  },
  9061: UU => {
    var pU = Array.isArray;
    UU.exports = pU
  },
  9375: (UU, pU, aU) => {
    var EU = aU(9141),
      cU = aU(9377);
    UU.exports = function(UU) {
      return null != UU && cU(UU.length) && !EU(UU)
    }
  },
  10223: (UU, pU, aU) => {
    var EU = aU(9030),
      cU = aU(9048);
    UU.exports = function(UU) {
      return !0 === UU || !1 === UU || cU(UU) && "[object Boolean]" == EU(UU)
    }
  },
  9603: (UU, pU, aU) => {
    UU = aU.nmd(UU);
    var EU = aU(8991),
      cU = aU(9605),
      XU = pU && !pU.nodeType && pU,
      dU = XU && UU && !UU.nodeType && UU,
      HU = dU && dU.exports === XU ? EU.UA : void 0,
      sU = (HU ? HU.isBuffer : void 0) || cU;
    UU.exports = sU
  },
  10111: (UU, pU, aU) => {
    var EU = aU(9479);
    UU.exports = function(UU, pU) {
      return EU(UU, pU)
    }
  },
  9141: (UU, pU, aU) => {
    var EU = aU(9030),
      cU = aU(8981);
    UU.exports = function(UU) {
      if (!cU(UU)) return !1;
      var pU = EU(UU);
      return "[object Function]" == pU || "[object GeneratorFunction]" == pU || "[object AsyncFunction]" == pU || "[object Proxy]" == pU
    }
  },
  9377: UU => {
    UU.exports = function(UU) {
      return "number" == typeof UU && UU > -1 && UU % 1 == 0 && UU <= 9007199254740991
    }
  },
  9064: (UU, pU, aU) => {
    var EU = aU(9069);
    UU.exports = function(UU) {
      return EU(UU) && UU != +UU
    }
  },
  9292: UU => {
    UU.exports = function(UU) {
      return null == UU
    }
  },
  9069: (UU, pU, aU) => {
    var EU = aU(9030),
      cU = aU(9048);
    UU.exports = function(UU) {
      return "number" == typeof UU || cU(UU) && "[object Number]" == EU(UU)
    }
  },
  8981: UU => {
    UU.exports = function(UU) {
      var pU = typeof UU;
      return null != UU && ("object" == pU || "function" == pU)
    }
  },
  9048: UU => {
    UU.exports = function(UU) {
      return null != UU && "object" == typeof UU
    }
  },
  10211: (UU, pU, aU) => {
    var EU = aU(9030),
      cU = aU(10219),
      XU = aU(9048),
      dU = Function.prototype,
      HU = Object.prototype,
      sU = dU.toString,
      hU = HU.hasOwnProperty,
      DU = sU.call(Object);
    UU.exports = function(UU) {
      if (!XU(UU) || "[object Object]" != EU(UU)) return !1;
      var pU = cU(UU);
      if (null === pU) return !0;
      var aU = hU.call(pU, "constructor") && pU.constructor;
      return "function" == typeof aU && aU instanceof aU && sU.call(aU) == DU
    }
  },
  9057: (UU, pU, aU) => {
    var EU = aU(9030),
      cU = aU(9061),
      XU = aU(9048);
    UU.exports = function(UU) {
      return "string" == typeof UU || !cU(UU) && XU(UU) && "[object String]" == EU(UU)
    }
  },
  9021: (UU, pU, aU) => {
    var EU = aU(9030),
      cU = aU(9048);
    UU.exports = function(UU) {
      return "symbol" == typeof UU || cU(UU) && "[object Symbol]" == EU(UU)
    }
  },
  9612: (UU, pU, aU) => {
    var EU = aU(9617),
      cU = aU(9621),
      XU = aU(9627),
      dU = XU && XU.isTypedArray,
      HU = dU ? cU(dU) : EU;
    UU.exports = HU
  },
  9582: (UU, pU, aU) => {
    var EU = aU(9588),
      cU = aU(9635),
      XU = aU(9375);
    UU.exports = function(UU) {
      return XU(UU) ? EU(UU) : cU(UU)
    }
  },
  10200: UU => {
    UU.exports = function(UU) {
      var pU = null == UU ? 0 : UU.length;
      return pU ? UU[pU - 1] : void 0
    }
  },
  10106: (UU, pU, aU) => {
    var EU = aU(9281),
      cU = aU(9424),
      XU = aU(9759),
      dU = aU(9061);
    UU.exports = function(UU, pU) {
      return (dU(UU) ? EU : XU)(UU, cU(pU, 3))
    }
  },
  10162: (UU, pU, aU) => {
    var EU = aU(10170),
      cU = aU(9772),
      XU = aU(9424);
    UU.exports = function(UU, pU) {
      var aU = {};
      return pU = XU(pU, 3), cU(UU, (function(UU, cU, XU) {
        EU(aU, cU, pU(UU, cU, XU))
      })), aU
    }
  },
  10072: (UU, pU, aU) => {
    var EU = aU(10078),
      cU = aU(10087),
      XU = aU(9730);
    UU.exports = function(UU) {
      return UU && UU.length ? EU(UU, XU, cU) : void 0
    }
  },
  9103: (UU, pU, aU) => {
    var EU = aU(9108);

    function cU(UU, pU) {
      if ("function" != typeof UU || null != pU && "function" != typeof pU) throw new TypeError("Expected a function");
      var aU = function() {
        var EU = arguments,
          cU = pU ? pU.apply(this, EU) : EU[0],
          XU = aU.cache;
        if (XU.has(cU)) return XU.get(cU);
        var dU = UU.apply(this, EU);
        return aU.cache = XU.set(cU, dU) || XU, dU
      };
      return aU.cache = new(cU.Cache || EU), aU
    }
    cU.Cache = EU, UU.exports = cU
  },
  10090: (UU, pU, aU) => {
    var EU = aU(10078),
      cU = aU(10096),
      XU = aU(9730);
    UU.exports = function(UU) {
      return UU && UU.length ? EU(UU, XU, cU) : void 0
    }
  },
  9941: UU => {
    UU.exports = function() {}
  },
  8986: (UU, pU, aU) => {
    var EU = aU(8991);
    UU.exports = function() {
      return EU.Date.now()
    }
  },
  9739: (UU, pU, aU) => {
    var EU = aU(9748),
      cU = aU(9750),
      XU = aU(9089),
      dU = aU(9284);
    UU.exports = function(UU) {
      return XU(UU) ? EU(dU(UU)) : cU(UU)
    }
  },
  9348: (UU, pU, aU) => {
    var EU = aU(9355)();
    UU.exports = EU
  },
  10243: (UU, pU, aU) => {
    var EU = aU(9512),
      cU = aU(9424),
      XU = aU(10247),
      dU = aU(9061),
      HU = aU(9367);
    UU.exports = function(UU, pU, aU) {
      var sU = dU(UU) ? EU : XU;
      return aU && HU(UU, pU, aU) && (pU = void 0), sU(UU, cU(pU, 3))
    }
  },
  9388: (UU, pU, aU) => {
    var EU = aU(9394),
      cU = aU(9417),
      XU = aU(9817),
      dU = aU(9367),
      HU = XU((function(UU, pU) {
        if (null == UU) return [];
        var aU = pU.length;
        return aU > 1 && dU(UU, pU[0], pU[1]) ? pU = [] : aU > 2 && dU(pU[0], pU[1], pU[2]) && (pU = [pU[0]]), cU(UU, EU(pU, 1), [])
      }));
    UU.exports = HU
  },
  9578: UU => {
    UU.exports = function() {
      return []
    }
  },
  9605: UU => {
    UU.exports = function() {
      return !1
    }
  },
  8969: (UU, pU, aU) => {
    var EU = aU(8973),
      cU = aU(8981);
    UU.exports = function(UU, pU, aU) {
      var XU = !0,
        dU = !0;
      if ("function" != typeof UU) throw new TypeError("Expected a function");
      return cU(aU) && (XU = "leading" in aU ? !!aU.leading : XU, dU = "trailing" in aU ? !!aU.trailing : dU), EU(UU, pU, {
        leading: XU,
        maxWait: pU,
        trailing: dU
      })
    }
  },
  9381: (UU, pU, aU) => {
    var EU = aU(9002),
      cU = 1 / 0;
    UU.exports = function(UU) {
      return UU ? (UU = EU(UU)) === cU || UU === -1 / 0 ? 17976931348623157e292 * (UU < 0 ? -1 : 1) : UU === UU ? UU : 0 : 0 === UU ? UU : 0
    }
  },
  10271: (UU, pU, aU) => {
    var EU = aU(9381);
    UU.exports = function(UU) {
      var pU = EU(UU),
        aU = pU % 1;
      return pU === pU ? aU ? pU - aU : pU : 0
    }
  },
  9002: (UU, pU, aU) => {
    var EU = aU(9010),
      cU = aU(8981),
      XU = aU(9021),
      dU = /^[-+]0x[0-9a-f]+$/i,
      HU = /^0b[01]+$/i,
      sU = /^0o[0-7]+$/i,
      hU = parseInt;
    UU.exports = function(UU) {
      if ("number" == typeof UU) return UU;
      if (XU(UU)) return NaN;
      if (cU(UU)) {
        var pU = "function" == typeof UU.valueOf ? UU.valueOf() : UU;
        UU = cU(pU) ? pU + "" : pU
      }
      if ("string" != typeof UU) return 0 === UU ? UU : +UU;
      UU = EU(UU);
      var aU = HU.test(UU);
      return aU || sU.test(UU) ? hU(UU.slice(2), aU ? 2 : 8) : dU.test(UU) ? NaN : +UU
    }
  },
  9272: (UU, pU, aU) => {
    var EU = aU(9277);
    UU.exports = function(UU) {
      return null == UU ? "" : EU(UU)
    }
  },
  9889: (UU, pU, aU) => {
    var EU = aU(9424),
      cU = aU(9891);
    UU.exports = function(UU, pU) {
      return UU && UU.length ? cU(UU, EU(pU, 2)) : []
    }
  },
  9963: (UU, pU, aU) => {
    var EU = aU(9969)("toUpperCase");
    UU.exports = EU
  },
  8855: (UU, pU, aU) => {
    var EU = aU(8862);

    function cU() {}

    function XU() {}
    XU.resetWarningCache = cU, UU.exports = function() {
      function UU(UU, pU, aU, cU, XU, dU) {
        if (dU !== EU) {
          var HU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw HU.name = "Invariant Violation", HU
        }
      }

      function pU() {
        return UU
      }
      UU.isRequired = UU;
      var aU = {
        array: UU,
        bigint: UU,
        bool: UU,
        func: UU,
        number: UU,
        object: UU,
        string: UU,
        symbol: UU,
        any: UU,
        arrayOf: pU,
        element: UU,
        elementType: UU,
        instanceOf: pU,
        node: UU,
        objectOf: pU,
        oneOf: pU,
        oneOfType: pU,
        shape: pU,
        exact: pU,
        checkPropTypes: XU,
        resetWarningCache: cU
      };
      return aU.PropTypes = aU, aU
    }
  },
  8846: (UU, pU, aU) => {
    UU.exports = aU(8855)()
  },
  8862: UU => {
    UU.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10032: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => na
    });
    var EU = aU(76),
      cU = aU(8846),
      XU = aU.n(cU);
    const {
      getOwnPropertyNames: dU,
      getOwnPropertySymbols: HU
    } = Object, {
      hasOwnProperty: sU
    } = Object.prototype;

    function hU(UU, pU) {
      return function(aU, EU, cU) {
        return UU(aU, EU, cU) && pU(aU, EU, cU)
      }
    }

    function DU(UU) {
      return function(pU, aU, EU) {
        if (!pU || !aU || "object" !== typeof pU || "object" !== typeof aU) return UU(pU, aU, EU);
        const {
          cache: cU
        } = EU, XU = cU.get(pU), dU = cU.get(aU);
        if (XU && dU) return XU === aU && dU === pU;
        cU.set(pU, aU), cU.set(aU, pU);
        const HU = UU(pU, aU, EU);
        return cU.delete(pU), cU.delete(aU), HU
      }
    }

    function vU(UU) {
      return dU(UU).concat(HU(UU))
    }
    const AU = Object.hasOwn || ((UU, pU) => sU.call(UU, pU));

    function nU(UU, pU) {
      return UU === pU || !UU && !pU && UU !== UU && pU !== pU
    }
    const {
      getOwnPropertyDescriptor: MU,
      keys: KU
    } = Object;

    function VU(UU, pU) {
      return UU.byteLength === pU.byteLength && ZU(new Uint8Array(UU), new Uint8Array(pU))
    }

    function bU(UU, pU, aU) {
      let EU = UU.length;
      if (pU.length !== EU) return !1;
      for (; EU-- > 0;)
        if (!aU.equals(UU[EU], pU[EU], EU, EU, UU, pU, aU)) return !1;
      return !0
    }

    function CU(UU, pU) {
      return UU.byteLength === pU.byteLength && ZU(new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength), new Uint8Array(pU.buffer, pU.byteOffset, pU.byteLength))
    }

    function rU(UU, pU) {
      return nU(UU.getTime(), pU.getTime())
    }

    function TU(UU, pU) {
      return UU.name === pU.name && UU.message === pU.message && UU.cause === pU.cause && UU.stack === pU.stack
    }

    function fU(UU, pU) {
      return UU === pU
    }

    function WU(UU, pU, aU) {
      const EU = UU.size;
      if (EU !== pU.size) return !1;
      if (!EU) return !0;
      const cU = new Array(EU),
        XU = UU.entries();
      let dU, HU, sU = 0;
      for (;
        (dU = XU.next()) && !dU.done;) {
        const EU = pU.entries();
        let XU = !1,
          hU = 0;
        for (;
          (HU = EU.next()) && !HU.done;) {
          if (cU[hU]) {
            hU++;
            continue
          }
          const EU = dU.value,
            DU = HU.value;
          if (aU.equals(EU[0], DU[0], sU, hU, UU, pU, aU) && aU.equals(EU[1], DU[1], EU[0], DU[0], UU, pU, aU)) {
            XU = cU[hU] = !0;
            break
          }
          hU++
        }
        if (!XU) return !1;
        sU++
      }
      return !0
    }
    const qU = nU;

    function lU(UU, pU, aU) {
      const EU = KU(UU);
      let cU = EU.length;
      if (KU(pU).length !== cU) return !1;
      for (; cU-- > 0;)
        if (!zU(UU, pU, aU, EU[cU])) return !1;
      return !0
    }

    function RU(UU, pU, aU) {
      const EU = vU(UU);
      let cU, XU, dU, HU = EU.length;
      if (vU(pU).length !== HU) return !1;
      for (; HU-- > 0;) {
        if (cU = EU[HU], !zU(UU, pU, aU, cU)) return !1;
        if (XU = MU(UU, cU), dU = MU(pU, cU), (XU || dU) && (!XU || !dU || XU.configurable !== dU.configurable || XU.enumerable !== dU.enumerable || XU.writable !== dU.writable)) return !1
      }
      return !0
    }

    function FU(UU, pU) {
      return nU(UU.valueOf(), pU.valueOf())
    }

    function PU(UU, pU) {
      return UU.source === pU.source && UU.flags === pU.flags
    }

    function IU(UU, pU, aU) {
      const EU = UU.size;
      if (EU !== pU.size) return !1;
      if (!EU) return !0;
      const cU = new Array(EU),
        XU = UU.values();
      let dU, HU;
      for (;
        (dU = XU.next()) && !dU.done;) {
        const EU = pU.values();
        let XU = !1,
          sU = 0;
        for (;
          (HU = EU.next()) && !HU.done;) {
          if (!cU[sU] && aU.equals(dU.value, HU.value, dU.value, HU.value, UU, pU, aU)) {
            XU = cU[sU] = !0;
            break
          }
          sU++
        }
        if (!XU) return !1
      }
      return !0
    }

    function ZU(UU, pU) {
      let aU = UU.byteLength;
      if (pU.byteLength !== aU || UU.byteOffset !== pU.byteOffset) return !1;
      for (; aU-- > 0;)
        if (UU[aU] !== pU[aU]) return !1;
      return !0
    }

    function xU(UU, pU) {
      return UU.hostname === pU.hostname && UU.pathname === pU.pathname && UU.protocol === pU.protocol && UU.port === pU.port && UU.hash === pU.hash && UU.username === pU.username && UU.password === pU.password
    }

    function zU(UU, pU, aU, EU) {
      return !("_owner" !== EU && "__o" !== EU && "__v" !== EU || !UU.$$typeof && !pU.$$typeof) || AU(pU, EU) && aU.equals(UU[EU], pU[EU], EU, EU, UU, pU, aU)
    }
    const BU = {
        "[object Int8Array]": !0,
        "[object Uint8Array]": !0,
        "[object Uint8ClampedArray]": !0,
        "[object Int16Array]": !0,
        "[object Uint16Array]": !0,
        "[object Int32Array]": !0,
        "[object Uint32Array]": !0,
        "[object Float16Array]": !0,
        "[object Float32Array]": !0,
        "[object Float64Array]": !0,
        "[object BigInt64Array]": !0,
        "[object BigUint64Array]": !0
      },
      uU = Object.prototype.toString;

    function YU(UU) {
      let {
        areArrayBuffersEqual: pU,
        areArraysEqual: aU,
        areDataViewsEqual: EU,
        areDatesEqual: cU,
        areErrorsEqual: XU,
        areFunctionsEqual: dU,
        areMapsEqual: HU,
        areNumbersEqual: sU,
        areObjectsEqual: hU,
        arePrimitiveWrappersEqual: DU,
        areRegExpsEqual: vU,
        areSetsEqual: AU,
        areTypedArraysEqual: nU,
        areUrlsEqual: MU,
        unknownTagComparators: KU
      } = UU;
      return function(UU, VU, bU) {
        if (UU === VU) return !0;
        if (null == UU || null == VU) return !1;
        const CU = typeof UU;
        if (CU !== typeof VU) return !1;
        if ("object" !== CU) return "number" === CU ? sU(UU, VU, bU) : "function" === CU && dU(UU, VU, bU);
        const rU = UU.constructor;
        if (rU !== VU.constructor) return !1;
        if (rU === Object) return hU(UU, VU, bU);
        if (Array.isArray(UU)) return aU(UU, VU, bU);
        if (rU === Date) return cU(UU, VU, bU);
        if (rU === RegExp) return vU(UU, VU, bU);
        if (rU === Map) return HU(UU, VU, bU);
        if (rU === Set) return AU(UU, VU, bU);
        const TU = uU.call(UU);
        if ("[object Date]" === TU) return cU(UU, VU, bU);
        if ("[object RegExp]" === TU) return vU(UU, VU, bU);
        if ("[object Map]" === TU) return HU(UU, VU, bU);
        if ("[object Set]" === TU) return AU(UU, VU, bU);
        if ("[object Object]" === TU) return "function" !== typeof UU.then && "function" !== typeof VU.then && hU(UU, VU, bU);
        if ("[object URL]" === TU) return MU(UU, VU, bU);
        if ("[object Error]" === TU) return XU(UU, VU, bU);
        if ("[object Arguments]" === TU) return hU(UU, VU, bU);
        if (BU[TU]) return nU(UU, VU, bU);
        if ("[object ArrayBuffer]" === TU) return pU(UU, VU, bU);
        if ("[object DataView]" === TU) return EU(UU, VU, bU);
        if ("[object Boolean]" === TU || "[object Number]" === TU || "[object String]" === TU) return DU(UU, VU, bU);
        if (KU) {
          let pU = KU[TU];
          if (!pU) {
            const aU = null != (fU = UU) ? fU[Symbol.toStringTag] : void 0;
            aU && (pU = KU[aU])
          }
          if (pU) return pU(UU, VU, bU)
        }
        var fU;
        return !1
      }
    }

    function NU(UU) {
      let {
        circular: pU,
        createCustomConfig: aU,
        strict: EU
      } = UU, cU = {
        areArrayBuffersEqual: VU,
        areArraysEqual: EU ? RU : bU,
        areDataViewsEqual: CU,
        areDatesEqual: rU,
        areErrorsEqual: TU,
        areFunctionsEqual: fU,
        areMapsEqual: EU ? hU(WU, RU) : WU,
        areNumbersEqual: qU,
        areObjectsEqual: EU ? RU : lU,
        arePrimitiveWrappersEqual: FU,
        areRegExpsEqual: PU,
        areSetsEqual: EU ? hU(IU, RU) : IU,
        areTypedArraysEqual: EU ? hU(ZU, RU) : ZU,
        areUrlsEqual: xU,
        unknownTagComparators: void 0
      };
      if (aU && (cU = Object.assign({}, cU, aU(cU))), pU) {
        const UU = DU(cU.areArraysEqual),
          pU = DU(cU.areMapsEqual),
          aU = DU(cU.areObjectsEqual),
          EU = DU(cU.areSetsEqual);
        cU = Object.assign({}, cU, {
          areArraysEqual: UU,
          areMapsEqual: pU,
          areObjectsEqual: aU,
          areSetsEqual: EU
        })
      }
      return cU
    }

    function LU(UU) {
      let {
        circular: pU,
        comparator: aU,
        createState: EU,
        equals: cU,
        strict: XU
      } = UU;
      if (EU) return function(UU, dU) {
        const {
          cache: HU = (pU ? new WeakMap : void 0),
          meta: sU
        } = EU();
        return aU(UU, dU, {
          cache: HU,
          equals: cU,
          meta: sU,
          strict: XU
        })
      };
      if (pU) return function(UU, pU) {
        return aU(UU, pU, {
          cache: new WeakMap,
          equals: cU,
          meta: void 0,
          strict: XU
        })
      };
      const dU = {
        cache: void 0,
        equals: cU,
        meta: void 0,
        strict: XU
      };
      return function(UU, pU) {
        return aU(UU, pU, dU)
      }
    }
    const GU = SU();
    SU({
      strict: !0
    }), SU({
      circular: !0
    }), SU({
      circular: !0,
      strict: !0
    }), SU({
      createInternalComparator: () => nU
    }), SU({
      strict: !0,
      createInternalComparator: () => nU
    }), SU({
      circular: !0,
      createInternalComparator: () => nU
    }), SU({
      circular: !0,
      createInternalComparator: () => nU,
      strict: !0
    });

    function SU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: pU = !1,
        createInternalComparator: aU,
        createState: EU,
        strict: cU = !1
      } = UU, XU = YU(NU(UU));
      var dU;
      return LU({
        circular: pU,
        comparator: XU,
        createState: EU,
        equals: aU ? aU(XU) : (dU = XU, function(UU, pU, aU, EU, cU, XU, HU) {
          return dU(UU, pU, HU)
        }),
        strict: cU
      })
    }

    function iU(UU) {
      "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(UU)
    }

    function jU(UU) {
      var pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        aU = -1;
      requestAnimationFrame((function EU(cU) {
        aU < 0 && (aU = cU), cU - aU > pU ? (UU(cU), aU = -1) : iU(EU)
      }))
    }

    function eU(UU) {
      return eU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, eU(UU)
    }

    function QU() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function tU(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return JU(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? JU(UU, pU) : void 0
      }
    }

    function JU(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function yU(UU) {
      if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
    }

    function kU(UU) {
      if (Array.isArray(UU)) return UU
    }

    function oU() {
      var UU = function() {
          return null
        },
        pU = !1,
        aU = function aU(EU) {
          if (!pU) {
            if (Array.isArray(EU)) {
              if (!EU.length) return;
              var cU = kU(HU = EU) || yU(HU) || tU(HU) || QU(),
                XU = cU[0],
                dU = cU.slice(1);
              return "number" === typeof XU ? void jU(aU.bind(null, dU), XU) : (aU(XU), void jU(aU.bind(null, dU)))
            }
            var HU;
            "object" === eU(EU) && UU(EU), "function" === typeof EU && EU()
          }
        };
      return {
        stop: function() {
          pU = !0
        },
        start: function(UU) {
          pU = !1, aU(UU)
        },
        subscribe: function(pU) {
          return UU = pU,
            function() {
              UU = function() {
                return null
              }
            }
        }
      }
    }

    function gU(UU) {
      return gU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, gU(UU)
    }

    function mU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function wU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? mU(Object(aU), !0).forEach((function(pU) {
          OU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : mU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function OU(UU, pU, aU) {
      return (pU = Up(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function Up(UU) {
      var pU = pp(UU, "string");
      return "symbol" === gU(pU) ? pU : String(pU)
    }

    function pp(UU, pU) {
      if ("object" !== gU(UU) || null === UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" !== gU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var ap = function(UU) {
        return UU
      },
      Ep = function(UU, pU) {
        return Object.keys(pU).reduce((function(aU, EU) {
          return wU(wU({}, aU), {}, OU({}, EU, UU(EU, pU[EU])))
        }), {})
      },
      cp = function(UU, pU, aU) {
        return UU.map((function(UU) {
          return "".concat((EU = UU, EU.replace(/([A-Z])/g, (function(UU) {
            return "-".concat(UU.toLowerCase())
          }))), " ").concat(pU, "ms ").concat(aU);
          var EU
        })).join(",")
      };

    function Xp() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function dp(UU, pU) {
      var aU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (null != aU) {
        var EU, cU, XU, dU, HU = [],
          sU = !0,
          hU = !1;
        try {
          if (XU = (aU = aU.call(UU)).next, 0 === pU) {
            if (Object(aU) !== aU) return;
            sU = !1
          } else
            for (; !(sU = (EU = XU.call(aU)).done) && (HU.push(EU.value), HU.length !== pU); sU = !0);
        } catch (UU) {
          hU = !0, cU = UU
        } finally {
          try {
            if (!sU && null != aU.return && (dU = aU.return(), Object(dU) !== dU)) return
          } finally {
            if (hU) throw cU
          }
        }
        return HU
      }
    }

    function Hp(UU) {
      if (Array.isArray(UU)) return UU
    }

    function sp() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function hp(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return Ap(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? Ap(UU, pU) : void 0
      }
    }

    function Dp(UU) {
      if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
    }

    function vp(UU) {
      if (Array.isArray(UU)) return Ap(UU)
    }

    function Ap(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }
    var np = 1e-4,
      Mp = function(UU, pU) {
        return [0, 3 * UU, 3 * pU - 6 * UU, 3 * UU - 3 * pU + 1]
      },
      Kp = function(UU, pU) {
        return UU.map((function(UU, aU) {
          return UU * Math.pow(pU, aU)
        })).reduce((function(UU, pU) {
          return UU + pU
        }))
      },
      Vp = function(UU, pU) {
        return function(aU) {
          var EU = Mp(UU, pU);
          return Kp(EU, aU)
        }
      },
      bp = function() {
        for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
        var EU, cU, XU = pU[0],
          dU = pU[1],
          HU = pU[2],
          sU = pU[3];
        if (1 === pU.length) switch (pU[0]) {
          case "linear":
            XU = 0, dU = 0, HU = 1, sU = 1;
            break;
          case "ease":
            XU = .25, dU = .1, HU = .25, sU = 1;
            break;
          case "ease-in":
            XU = .42, dU = 0, HU = 1, sU = 1;
            break;
          case "ease-out":
            XU = .42, dU = 0, HU = .58, sU = 1;
            break;
          case "ease-in-out":
            XU = 0, dU = 0, HU = .58, sU = 1;
            break;
          default:
            var hU = pU[0].split("(");
            if ("cubic-bezier" === hU[0] && 4 === hU[1].split(")")[0].split(",").length) {
              var DU = hU[1].split(")")[0].split(",").map((function(UU) {
                  return parseFloat(UU)
                })),
                vU = (cU = 4, Hp(EU = DU) || dp(EU, cU) || hp(EU, cU) || Xp());
              XU = vU[0], dU = vU[1], HU = vU[2], sU = vU[3]
            }
        } [XU, HU, dU, sU].every((function(UU) {
          return "number" === typeof UU && UU >= 0 && UU <= 1
        }));
        var AU, nU, MU = Vp(XU, HU),
          KU = Vp(dU, sU),
          VU = (AU = XU, nU = HU, function(UU) {
            var pU, aU = Mp(AU, nU),
              EU = [].concat(vp(pU = aU.map((function(UU, pU) {
                return UU * pU
              })).slice(1)) || Dp(pU) || hp(pU) || sp(), [0]);
            return Kp(EU, UU)
          }),
          bU = function(UU) {
            for (var pU, aU = UU > 1 ? 1 : UU, EU = aU, cU = 0; cU < 8; ++cU) {
              var XU = MU(EU) - aU,
                dU = VU(EU);
              if (Math.abs(XU - aU) < np || dU < np) return KU(EU);
              EU = (pU = EU - XU / dU) > 1 ? 1 : pU < 0 ? 0 : pU
            }
            return KU(EU)
          };
        return bU.isStepper = !1, bU
      },
      Cp = function() {
        var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          pU = UU.stiff,
          aU = void 0 === pU ? 100 : pU,
          EU = UU.damping,
          cU = void 0 === EU ? 8 : EU,
          XU = UU.dt,
          dU = void 0 === XU ? 17 : XU,
          HU = function(UU, pU, EU) {
            var XU = EU + (-(UU - pU) * aU - EU * cU) * dU / 1e3,
              HU = EU * dU / 1e3 + UU;
            return Math.abs(HU - pU) < np && Math.abs(XU) < np ? [pU, 0] : [HU, XU]
          };
        return HU.isStepper = !0, HU.dt = dU, HU
      },
      rp = function() {
        for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
        var EU = pU[0];
        if ("string" === typeof EU) switch (EU) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return bp(EU);
          case "spring":
            return Cp();
          default:
            if ("cubic-bezier" === EU.split("(")[0]) return bp(EU)
        }
        return "function" === typeof EU ? EU : null
      };

    function Tp(UU) {
      return Tp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, Tp(UU)
    }

    function fp(UU) {
      return lp(UU) || qp(UU) || zp(UU) || Wp()
    }

    function Wp() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function qp(UU) {
      if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
    }

    function lp(UU) {
      if (Array.isArray(UU)) return Bp(UU)
    }

    function Rp(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function Fp(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? Rp(Object(aU), !0).forEach((function(pU) {
          Pp(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : Rp(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function Pp(UU, pU, aU) {
      return (pU = Ip(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function Ip(UU) {
      var pU = Zp(UU, "string");
      return "symbol" === Tp(pU) ? pU : String(pU)
    }

    function Zp(UU, pU) {
      if ("object" !== Tp(UU) || null === UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" !== Tp(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function xp() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function zp(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return Bp(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? Bp(UU, pU) : void 0
      }
    }

    function Bp(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function Yp(UU, pU) {
      var aU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (null != aU) {
        var EU, cU, XU, dU, HU = [],
          sU = !0,
          hU = !1;
        try {
          if (XU = (aU = aU.call(UU)).next, 0 === pU) {
            if (Object(aU) !== aU) return;
            sU = !1
          } else
            for (; !(sU = (EU = XU.call(aU)).done) && (HU.push(EU.value), HU.length !== pU); sU = !0);
        } catch (UU) {
          hU = !0, cU = UU
        } finally {
          try {
            if (!sU && null != aU.return && (dU = aU.return(), Object(dU) !== dU)) return
          } finally {
            if (hU) throw cU
          }
        }
        return HU
      }
    }

    function Np(UU) {
      if (Array.isArray(UU)) return UU
    }
    var Lp = function(UU, pU, aU) {
        return UU + (pU - UU) * aU
      },
      Gp = function(UU) {
        return UU.from !== UU.to
      },
      Sp = function UU(pU, aU, EU) {
        var cU = Ep((function(UU, aU) {
          if (Gp(aU)) {
            var EU = pU(aU.from, aU.to, aU.wR),
              cU = (sU = 2, Np(HU = EU) || Yp(HU, sU) || zp(HU, sU) || xp()),
              XU = cU[0],
              dU = cU[1];
            return Fp(Fp({}, aU), {}, {
              from: XU,
              wR: dU
            })
          }
          var HU, sU;
          return aU
        }), aU);
        return EU < 1 ? Ep((function(UU, pU) {
          return Gp(pU) ? Fp(Fp({}, pU), {}, {
            wR: Lp(pU.wR, cU[UU].wR, EU),
            from: Lp(pU.from, cU[UU].from, EU)
          }) : pU
        }), aU) : UU(pU, cU, EU - 1)
      };
    const ip = function(UU, pU, aU, EU, cU) {
      var XU, dU, HU, sU, hU = (XU = UU, dU = pU, [Object.keys(XU), Object.keys(dU)].reduce((function(UU, pU) {
          return UU.filter((function(UU) {
            return pU.includes(UU)
          }))
        }))),
        DU = hU.reduce((function(aU, EU) {
          return Fp(Fp({}, aU), {}, Pp({}, EU, [UU[EU], pU[EU]]))
        }), {}),
        vU = hU.reduce((function(aU, EU) {
          return Fp(Fp({}, aU), {}, Pp({}, EU, {
            from: UU[EU],
            wR: 0,
            to: pU[EU]
          }))
        }), {}),
        AU = -1,
        nU = function() {
          return null
        };
      return nU = aU.isStepper ? function(EU) {
          HU || (HU = EU);
          var XU = (EU - HU) / aU.dt;
          vU = Sp(aU, vU, XU), cU(Fp(Fp(Fp({}, UU), pU), Ep((function(UU, pU) {
            return pU.from
          }), vU))), HU = EU, Object.values(vU).filter(Gp).length && (AU = requestAnimationFrame(nU))
        } : function(XU) {
          sU || (sU = XU);
          var dU = (XU - sU) / EU,
            HU = Ep((function(UU, pU) {
              return Lp.apply(void 0, fp(pU).concat([aU(dU)]))
            }), DU);
          if (cU(Fp(Fp(Fp({}, UU), pU), HU)), dU < 1) AU = requestAnimationFrame(nU);
          else {
            var hU = Ep((function(UU, pU) {
              return Lp.apply(void 0, fp(pU).concat([aU(1)]))
            }), DU);
            cU(Fp(Fp(Fp({}, UU), pU), hU))
          }
        },
        function() {
          return requestAnimationFrame(nU),
            function() {
              cancelAnimationFrame(AU)
            }
        }
    };

    function jp(UU) {
      return jp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, jp(UU)
    }
    var ep = ["children", "nA", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function Qp(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = tp(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function tp(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = {},
        XU = Object.keys(UU);
      for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || (cU[aU] = UU[aU]);
      return cU
    }

    function Jp(UU) {
      return gp(UU) || op(UU) || kp(UU) || yp()
    }

    function yp() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function kp(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return mp(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? mp(UU, pU) : void 0
      }
    }

    function op(UU) {
      if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
    }

    function gp(UU) {
      if (Array.isArray(UU)) return mp(UU)
    }

    function mp(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function wp(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function Op(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? wp(Object(aU), !0).forEach((function(pU) {
          Ua(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : wp(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function Ua(UU, pU, aU) {
      return (pU = Ea(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function pa(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function aa(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, Ea(EU.key), EU)
      }
    }

    function Ea(UU) {
      var pU = ca(UU, "string");
      return "symbol" === jp(pU) ? pU : String(pU)
    }

    function ca(UU, pU) {
      if ("object" !== jp(UU) || null === UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" !== jp(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function Xa(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
      UU.prototype = Object.create(pU && pU.prototype, {
        constructor: {
          value: UU,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), pU && da(UU, pU)
    }

    function da(UU, pU) {
      return da = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
        return UU.__proto__ = pU, UU
      }, da(UU, pU)
    }

    function Ha(UU) {
      var pU = Da();
      return function() {
        var aU, EU = va(UU);
        if (pU) {
          var cU = va(this).constructor;
          aU = Reflect.construct(EU, arguments, cU)
        } else aU = EU.apply(this, arguments);
        return sa(this, aU)
      }
    }

    function sa(UU, pU) {
      if (pU && ("object" === jp(pU) || "function" === typeof pU)) return pU;
      if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
      return ha(UU)
    }

    function ha(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function Da() {
      if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
      if (Reflect.construct.sham) return !1;
      if ("function" === typeof Proxy) return !0;
      try {
        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
      } catch (UU) {
        return !1
      }
    }

    function va(UU) {
      return va = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, va(UU)
    }
    var Aa = function(UU) {
      Xa(dU, UU);
      var pU, aU, cU, XU = Ha(dU);

      function dU(UU, pU) {
        var aU;
        pa(this, dU);
        var EU = (aU = XU.call(this, UU, pU)).props,
          cU = EU.isActive,
          HU = EU.attributeName,
          sU = EU.from,
          hU = EU.to,
          DU = EU.steps,
          vU = EU.children,
          AU = EU.duration;
        if (aU.handleStyleChange = aU.handleStyleChange.bind(ha(aU)), aU.changeStyle = aU.changeStyle.bind(ha(aU)), !cU || AU <= 0) return aU.state = {
          style: {}
        }, "function" === typeof vU && (aU.state = {
          style: hU
        }), sa(aU);
        if (DU && DU.length) aU.state = {
          style: DU[0].style
        };
        else if (sU) {
          if ("function" === typeof vU) return aU.state = {
            style: sU
          }, sa(aU);
          aU.state = {
            style: HU ? Ua({}, HU, sU) : sU
          }
        } else aU.state = {
          style: {}
        };
        return aU
      }
      return pU = dU, (aU = [{
        key: "componentDidMount",
        value: function() {
          var UU = this.props,
            pU = UU.isActive,
            aU = UU.canBegin;
          this.mounted = !0, pU && aU && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(UU) {
          var pU = this.props,
            aU = pU.isActive,
            EU = pU.canBegin,
            cU = pU.attributeName,
            XU = pU.shouldReAnimate,
            dU = pU.to,
            HU = pU.from,
            sU = this.state.style;
          if (EU)
            if (aU) {
              if (!(GU(UU.to, dU) && UU.canBegin && UU.isActive)) {
                var hU = !UU.canBegin || !UU.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var DU = hU || XU ? HU : UU.to;
                if (this.state && sU) {
                  var vU = {
                    style: cU ? Ua({}, cU, DU) : DU
                  };
                  (cU && sU[cU] !== DU || !cU && sU !== DU) && this.setState(vU)
                }
                this.runAnimation(Op(Op({}, this.props), {}, {
                  from: DU,
                  nA: 0
                }))
              }
            } else {
              var AU = {
                style: cU ? Ua({}, cU, dU) : dU
              };
              this.state && sU && (cU && sU[cU] !== dU || !cU && sU !== dU) && this.setState(AU)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var UU = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), UU && UU()
        }
      }, {
        key: "handleStyleChange",
        value: function(UU) {
          this.changeStyle(UU)
        }
      }, {
        key: "changeStyle",
        value: function(UU) {
          this.mounted && this.setState({
            style: UU
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(UU) {
          var pU = this,
            aU = UU.from,
            EU = UU.to,
            cU = UU.duration,
            XU = UU.easing,
            dU = UU.nA,
            HU = UU.onAnimationEnd,
            sU = UU.onAnimationStart,
            hU = ip(aU, EU, rp(XU), cU, this.changeStyle);
          this.manager.start([sU, dU, function() {
            pU.stopJSAnimation = hU()
          }, cU, HU])
        }
      }, {
        key: "runStepAnimation",
        value: function(UU) {
          var pU = this,
            aU = UU.steps,
            EU = UU.nA,
            cU = UU.onAnimationStart,
            XU = aU[0],
            dU = XU.style,
            HU = XU.duration,
            sU = void 0 === HU ? 0 : HU;
          return this.manager.start([cU].concat(Jp(aU.reduce((function(UU, EU, cU) {
            if (0 === cU) return UU;
            var XU = EU.duration,
              dU = EU.easing,
              HU = void 0 === dU ? "ease" : dU,
              sU = EU.style,
              hU = EU.properties,
              DU = EU.onAnimationEnd,
              vU = cU > 0 ? aU[cU - 1] : EU,
              AU = hU || Object.keys(sU);
            if ("function" === typeof HU || "spring" === HU) return [].concat(Jp(UU), [pU.runJSAnimation.bind(pU, {
              from: vU.style,
              to: sU,
              duration: XU,
              easing: HU
            }), XU]);
            var nU = cp(AU, XU, HU),
              MU = Op(Op(Op({}, vU.style), sU), {}, {
                transition: nU
              });
            return [].concat(Jp(UU), [MU, XU, DU]).filter(ap)
          }), [dU, Math.max(sU, EU)])), [UU.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(UU) {
          this.manager || (this.manager = oU());
          var pU = UU.nA,
            aU = UU.duration,
            EU = UU.attributeName,
            cU = UU.to,
            XU = UU.easing,
            dU = UU.onAnimationStart,
            HU = UU.onAnimationEnd,
            sU = UU.steps,
            hU = UU.children,
            DU = this.manager;
          if (this.unSubscribe = DU.subscribe(this.handleStyleChange), "function" !== typeof XU && "function" !== typeof hU && "spring" !== XU)
            if (sU.length > 1) this.runStepAnimation(UU);
            else {
              var vU = EU ? Ua({}, EU, cU) : cU,
                AU = cp(Object.keys(vU), aU, XU);
              DU.start([dU, pU, Op(Op({}, vU), {}, {
                transition: AU
              }), aU, HU])
            }
          else this.runJSAnimation(UU)
        }
      }, {
        key: "render",
        value: function() {
          var UU = this.props,
            pU = UU.children,
            aU = (UU.nA, UU.duration),
            cU = (UU.attributeName, UU.easing, UU.isActive),
            XU = (UU.steps, UU.from, UU.to, UU.canBegin, UU.onAnimationEnd, UU.shouldReAnimate, UU.onAnimationReStart, Qp(UU, ep)),
            dU = EU.Children.count(pU),
            HU = this.state.style;
          if ("function" === typeof pU) return pU(HU);
          if (!cU || 0 === dU || aU <= 0) return pU;
          var sU = function(UU) {
            var pU = UU.props,
              aU = pU.style,
              cU = void 0 === aU ? {} : aU,
              dU = pU.className;
            return (0, EU.cloneElement)(UU, Op(Op({}, XU), {}, {
              style: Op(Op({}, cU), HU),
              className: dU
            }))
          };
          return 1 === dU ? sU(EU.Children.only(pU)) : EU.createElement("div", null, EU.Children.map(pU, (function(UU) {
            return sU(UU)
          })))
        }
      }]) && aa(pU.prototype, aU), cU && aa(pU, cU), Object.defineProperty(pU, "prototype", {
        writable: !1
      }), dU
    }(EU.PureComponent);
    Aa.displayName = "Animate", Aa.defaultProps = {
      nA: 0,
      duration: 1e3,
      from: "",
      to: "",
      attributeName: "",
      easing: "ease",
      isActive: !0,
      canBegin: !0,
      steps: [],
      onAnimationEnd: function() {},
      onAnimationStart: function() {}
    }, Aa.propTypes = {
      from: XU().oneOfType([XU().object, XU().string]),
      to: XU().oneOfType([XU().object, XU().string]),
      attributeName: XU().string,
      duration: XU().number,
      nA: XU().number,
      easing: XU().oneOfType([XU().string, XU().func]),
      steps: XU().arrayOf(XU().shape({
        duration: XU().number.isRequired,
        style: XU().object.isRequired,
        easing: XU().oneOfType([XU().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), XU().func]),
        properties: XU().arrayOf("string"),
        onAnimationEnd: XU().func
      })),
      children: XU().oneOfType([XU().node, XU().func]),
      isActive: XU().bool,
      canBegin: XU().bool,
      onAnimationEnd: XU().func,
      shouldReAnimate: XU().bool,
      onAnimationStart: XU().func,
      onAnimationReStart: XU().func
    };
    const na = Aa
  },
  10276: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => JU
    });
    var EU, cU = aU(76),
      XU = aU(8964),
      dU = aU(10032),
      HU = aU(9141),
      sU = aU.n(HU),
      hU = aU(10072),
      DU = aU.n(hU),
      vU = aU(9292),
      AU = aU.n(vU),
      nU = aU(9064),
      MU = aU.n(nU),
      KU = aU(10111),
      VU = aU.n(KU),
      bU = aU(10273),
      CU = aU(10016),
      rU = aU(9868),
      TU = aU(10193),
      fU = aU(9882),
      WU = aU(9051),
      qU = aU(10046),
      lU = aU(9306),
      RU = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      FU = ["key"];

    function PU(UU) {
      return PU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, PU(UU)
    }

    function IU(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = ZU(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function ZU(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if (Object.prototype.hasOwnProperty.call(UU, EU)) {
          if (pU.indexOf(EU) >= 0) continue;
          aU[EU] = UU[EU]
        } return aU
    }

    function xU() {
      return xU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, xU.apply(this, arguments)
    }

    function zU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function BU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? zU(Object(aU), !0).forEach((function(pU) {
          eU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : zU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function uU(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function YU(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, QU(EU.key), EU)
      }
    }

    function NU(UU, pU) {
      if (pU && ("object" === PU(pU) || "function" === typeof pU)) return pU;
      if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
      return LU(UU)
    }

    function LU(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function GU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (GU = function() {
        return !!UU
      })()
    }

    function SU(UU) {
      return SU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, SU(UU)
    }

    function iU(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
      UU.prototype = Object.create(pU && pU.prototype, {
        constructor: {
          value: UU,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), pU && jU(UU, pU)
    }

    function jU(UU, pU) {
      return jU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
        return UU.__proto__ = pU, UU
      }, jU(UU, pU)
    }

    function eU(UU, pU, aU) {
      return (pU = QU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function QU(UU) {
      var pU = tU(UU, "string");
      return "symbol" == PU(pU) ? pU : pU + ""
    }

    function tU(UU, pU) {
      if ("object" != PU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != PU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var JU = function(UU) {
      function pU() {
        var UU, aU, EU, cU;
        uU(this, pU);
        for (var XU = arguments.length, dU = new Array(XU), HU = 0; HU < XU; HU++) dU[HU] = arguments[HU];
        return aU = this, EU = pU, cU = [].concat(dU), EU = SU(EU), eU(UU = NU(aU, GU() ? Reflect.construct(EU, cU || [], SU(aU).constructor) : EU.apply(aU, cU)), "state", {
          isAnimationFinished: !0
        }), eU(UU, "id", (0, WU.G)("recharts-area-")), eU(UU, "handleAnimationEnd", (function() {
          var pU = UU.props.onAnimationEnd;
          UU.setState({
            isAnimationFinished: !0
          }), sU()(pU) && pU()
        })), eU(UU, "handleAnimationStart", (function() {
          var pU = UU.props.onAnimationStart;
          UU.setState({
            isAnimationFinished: !1
          }), sU()(pU) && pU()
        })), UU
      }
      return iU(pU, UU), aU = pU, EU = [{
        key: "renderDots",
        value: function(UU, aU, EU) {
          var XU = this.props.isAnimationActive,
            dU = this.state.isAnimationFinished;
          if (XU && !dU) return null;
          var HU = this.props,
            sU = HU.dot,
            hU = HU.points,
            DU = HU.dataKey,
            vU = (0, lU.c)(this.props, !1),
            AU = (0, lU.c)(sU, !0),
            nU = hU.map((function(UU, aU) {
              var EU = BU(BU(BU({
                key: "dot-".concat(aU),
                r: 3
              }, vU), AU), {}, {
                index: aU,
                cx: UU.x,
                cy: UU.y,
                dataKey: DU,
                value: UU.value,
                payload: UU.payload,
                points: hU
              });
              return pU.renderDotItem(sU, EU)
            })),
            MU = {
              clipPath: UU ? "url(#clipPath-".concat(aU ? "" : "dots-").concat(EU, ")") : null
            };
          return cU.createElement(rU.e, xU({
            className: "recharts-area-dots"
          }, MU), nU)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(UU) {
          var pU = this.props,
            aU = pU.baseLine,
            EU = pU.points,
            XU = pU.strokeWidth,
            dU = EU[0].x,
            HU = EU[EU.length - 1].x,
            sU = UU * Math.abs(dU - HU),
            hU = DU()(EU.map((function(UU) {
              return UU.y || 0
            })));
          return (0, WU.y)(aU) && "number" === typeof aU ? hU = Math.max(aU, hU) : aU && Array.isArray(aU) && aU.length && (hU = Math.max(DU()(aU.map((function(UU) {
            return UU.y || 0
          }))), hU)), (0, WU.y)(hU) ? cU.createElement("rect", {
            x: dU < HU ? dU : dU - sU,
            y: 0,
            width: sU,
            height: Math.floor(hU + (XU ? parseInt("".concat(XU), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(UU) {
          var pU = this.props,
            aU = pU.baseLine,
            EU = pU.points,
            XU = pU.strokeWidth,
            dU = EU[0].y,
            HU = EU[EU.length - 1].y,
            sU = UU * Math.abs(dU - HU),
            hU = DU()(EU.map((function(UU) {
              return UU.x || 0
            })));
          return (0, WU.y)(aU) && "number" === typeof aU ? hU = Math.max(aU, hU) : aU && Array.isArray(aU) && aU.length && (hU = Math.max(DU()(aU.map((function(UU) {
            return UU.x || 0
          }))), hU)), (0, WU.y)(hU) ? cU.createElement("rect", {
            x: 0,
            y: dU < HU ? dU : dU - sU,
            width: hU + (XU ? parseInt("".concat(XU), 10) : 1),
            height: Math.floor(sU)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(UU) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(UU) : this.renderHorizontalRect(UU)
        }
      }, {
        key: "renderAreaStatically",
        value: function(UU, pU, aU, EU) {
          var XU = this.props,
            dU = XU.layout,
            HU = XU.type,
            sU = XU.stroke,
            hU = XU.connectNulls,
            DU = XU.isRange,
            vU = (XU.ref, IU(XU, RU));
          return cU.createElement(rU.e, {
            clipPath: aU ? "url(#clipPath-".concat(EU, ")") : null
          }, cU.createElement(bU.c, xU({}, (0, lU.c)(vU, !0), {
            points: UU,
            connectNulls: hU,
            type: HU,
            baseLine: pU,
            layout: dU,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== sU && cU.createElement(bU.c, xU({}, (0, lU.c)(this.props, !1), {
            className: "recharts-area-curve",
            layout: dU,
            type: HU,
            connectNulls: hU,
            fill: "none",
            points: UU
          })), "none" !== sU && DU && cU.createElement(bU.c, xU({}, (0, lU.c)(this.props, !1), {
            className: "recharts-area-curve",
            layout: dU,
            type: HU,
            connectNulls: hU,
            fill: "none",
            points: pU
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(UU, pU) {
          var aU = this,
            EU = this.props,
            XU = EU.points,
            HU = EU.baseLine,
            sU = EU.isAnimationActive,
            hU = EU.animationBegin,
            DU = EU.animationDuration,
            vU = EU.animationEasing,
            nU = EU.animationId,
            KU = this.state,
            VU = KU.prevPoints,
            bU = KU.prevBaseLine;
          return cU.createElement(dU.c, {
            nA: hU,
            duration: DU,
            isActive: sU,
            easing: vU,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(nU),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(EU) {
            var dU = EU.t;
            if (VU) {
              var sU, hU = VU.length / XU.length,
                DU = XU.map((function(UU, pU) {
                  var aU = Math.floor(pU * hU);
                  if (VU[aU]) {
                    var EU = VU[aU],
                      cU = (0, WU.s)(EU.x, UU.x),
                      XU = (0, WU.s)(EU.y, UU.y);
                    return BU(BU({}, UU), {}, {
                      x: cU(dU),
                      y: XU(dU)
                    })
                  }
                  return UU
                }));
              return sU = (0, WU.y)(HU) && "number" === typeof HU ? (0, WU.s)(bU, HU)(dU) : AU()(HU) || MU()(HU) ? (0, WU.s)(bU, 0)(dU) : HU.map((function(UU, pU) {
                var aU = Math.floor(pU * hU);
                if (bU[aU]) {
                  var EU = bU[aU],
                    cU = (0, WU.s)(EU.x, UU.x),
                    XU = (0, WU.s)(EU.y, UU.y);
                  return BU(BU({}, UU), {}, {
                    x: cU(dU),
                    y: XU(dU)
                  })
                }
                return UU
              })), aU.renderAreaStatically(DU, sU, UU, pU)
            }
            return cU.createElement(rU.e, null, cU.createElement("defs", null, cU.createElement("clipPath", {
              id: "animationClipPath-".concat(pU)
            }, aU.renderClipRect(dU))), cU.createElement(rU.e, {
              clipPath: "url(#animationClipPath-".concat(pU, ")")
            }, aU.renderAreaStatically(XU, HU, UU, pU)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(UU, pU) {
          var aU = this.props,
            EU = aU.points,
            cU = aU.baseLine,
            XU = aU.isAnimationActive,
            dU = this.state,
            HU = dU.prevPoints,
            sU = dU.prevBaseLine,
            hU = dU.totalLength;
          return XU && EU && EU.length && (!HU && hU > 0 || !VU()(HU, EU) || !VU()(sU, cU)) ? this.renderAreaWithAnimation(UU, pU) : this.renderAreaStatically(EU, cU, UU, pU)
        }
      }, {
        key: "render",
        value: function() {
          var UU, pU = this.props,
            aU = pU.hide,
            EU = pU.dot,
            dU = pU.points,
            HU = pU.className,
            sU = pU.top,
            hU = pU.left,
            DU = pU.xAxis,
            vU = pU.yAxis,
            nU = pU.width,
            MU = pU.height,
            KU = pU.isAnimationActive,
            VU = pU.id;
          if (aU || !dU || !dU.length) return null;
          var bU = this.state.isAnimationFinished,
            CU = 1 === dU.length,
            fU = (0, XU.d)("recharts-area", HU),
            WU = DU && DU.allowDataOverflow,
            qU = vU && vU.allowDataOverflow,
            RU = WU || qU,
            FU = AU()(VU) ? this.id : VU,
            PU = null !== (UU = (0, lU.c)(EU, !1)) && void 0 !== UU ? UU : {
              r: 3,
              strokeWidth: 2
            },
            IU = PU.r,
            ZU = void 0 === IU ? 3 : IU,
            xU = PU.strokeWidth,
            zU = void 0 === xU ? 2 : xU,
            BU = ((0, lU.q)(EU) ? EU : {}).clipDot,
            uU = void 0 === BU || BU,
            YU = 2 * ZU + zU;
          return cU.createElement(rU.e, {
            className: fU
          }, WU || qU ? cU.createElement("defs", null, cU.createElement("clipPath", {
            id: "clipPath-".concat(FU)
          }, cU.createElement("rect", {
            x: WU ? hU : hU - nU / 2,
            y: qU ? sU : sU - MU / 2,
            width: WU ? nU : 2 * nU,
            height: qU ? MU : 2 * MU
          })), !uU && cU.createElement("clipPath", {
            id: "clipPath-dots-".concat(FU)
          }, cU.createElement("rect", {
            x: hU - YU / 2,
            y: sU - YU / 2,
            width: nU + YU,
            height: MU + YU
          }))) : null, CU ? null : this.renderArea(RU, FU), (EU || CU) && this.renderDots(RU, uU, FU), (!KU || bU) && TU.b.renderCallByParent(this.props, dU))
        }
      }], HU = [{
        key: "getDerivedStateFromProps",
        value: function(UU, pU) {
          return UU.animationId !== pU.prevAnimationId ? {
            prevAnimationId: UU.animationId,
            curPoints: UU.points,
            curBaseLine: UU.baseLine,
            prevPoints: pU.curPoints,
            prevBaseLine: pU.curBaseLine
          } : UU.points !== pU.curPoints || UU.baseLine !== pU.curBaseLine ? {
            curPoints: UU.points,
            curBaseLine: UU.baseLine
          } : null
        }
      }], EU && YU(aU.prototype, EU), HU && YU(aU, HU), Object.defineProperty(aU, "prototype", {
        writable: !1
      }), aU;
      var aU, EU, HU
    }(cU.PureComponent);
    EU = JU, eU(JU, "displayName", "Area"), eU(JU, "defaultProps", {
      stroke: "#3182bd",
      fill: "#3182bd",
      fillOpacity: .6,
      xAxisId: 0,
      yAxisId: 0,
      legendType: "line",
      connectNulls: !1,
      points: [],
      dot: !1,
      activeDot: !0,
      hide: !1,
      isAnimationActive: !fU.b.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), eU(JU, "getBaseValue", (function(UU, pU, aU, EU) {
      var cU = UU.layout,
        XU = UU.baseValue,
        dU = pU.props.baseValue,
        HU = null !== dU && void 0 !== dU ? dU : XU;
      if ((0, WU.y)(HU) && "number" === typeof HU) return HU;
      var sU = "horizontal" === cU ? EU : aU,
        hU = sU.scale.domain();
      if ("number" === sU.type) {
        var DU = Math.max(hU[0], hU[1]),
          vU = Math.min(hU[0], hU[1]);
        return "dataMin" === HU ? vU : "dataMax" === HU || DU < 0 ? DU : Math.max(Math.min(hU[0], hU[1]), 0)
      }
      return "dataMin" === HU ? hU[0] : "dataMax" === HU ? hU[1] : hU[0]
    })), eU(JU, "getComposedData", (function(UU) {
      var pU, aU = UU.props,
        cU = UU.item,
        XU = UU.xAxis,
        dU = UU.yAxis,
        HU = UU.xAxisTicks,
        sU = UU.yAxisTicks,
        hU = UU.bandSize,
        DU = UU.dataKey,
        vU = UU.stackedData,
        AU = UU.dataStartIndex,
        nU = UU.displayedData,
        MU = UU.offset,
        KU = aU.layout,
        VU = vU && vU.length,
        bU = EU.getBaseValue(aU, cU, XU, dU),
        CU = "horizontal" === KU,
        rU = !1,
        TU = nU.map((function(UU, pU) {
          var aU;
          VU ? aU = vU[AU + pU] : (aU = (0, qU.jb)(UU, DU), Array.isArray(aU) ? rU = !0 : aU = [bU, aU]);
          var EU = null == aU[1] || VU && null == (0, qU.jb)(UU, DU);
          return CU ? {
            x: (0, qU.E)({
              axis: XU,
              ticks: HU,
              bandSize: hU,
              entry: UU,
              index: pU
            }),
            y: EU ? null : dU.scale(aU[1]),
            value: aU,
            payload: UU
          } : {
            x: EU ? null : XU.scale(aU[1]),
            y: (0, qU.E)({
              axis: dU,
              ticks: sU,
              bandSize: hU,
              entry: UU,
              index: pU
            }),
            value: aU,
            payload: UU
          }
        }));
      return pU = VU || rU ? TU.map((function(UU) {
        var pU = Array.isArray(UU.value) ? UU.value[0] : null;
        return CU ? {
          x: UU.x,
          y: null != pU && null != UU.y ? dU.scale(pU) : null
        } : {
          x: null != pU ? XU.scale(pU) : null,
          y: UU.y
        }
      })) : CU ? dU.scale(bU) : XU.scale(bU), BU({
        points: TU,
        baseLine: pU,
        layout: KU,
        isRange: rU
      }, MU)
    })), eU(JU, "renderDotItem", (function(UU, pU) {
      var aU;
      if (cU.isValidElement(UU)) aU = cU.cloneElement(UU, pU);
      else if (sU()(UU)) aU = UU(pU);
      else {
        var EU = (0, XU.d)("recharts-area-dot", "boolean" !== typeof UU ? UU.className : ""),
          dU = pU.key,
          HU = IU(pU, FU);
        aU = cU.createElement(CU.e, xU({}, HU, {
          key: dU,
          className: EU
        }))
      }
      return aU
    }))
  },
  10186: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => pp
    });
    var EU = aU(76),
      cU = aU(8964),
      XU = aU(10032),
      dU = aU(10111),
      HU = aU.n(dU),
      sU = aU(9292),
      hU = aU.n(sU),
      DU = aU(9868),
      vU = aU(10120),
      AU = aU(10188),
      nU = aU(10193),
      MU = aU(9051),
      KU = aU(9306),
      VU = aU(9882),
      bU = aU(10046),
      CU = aU(9336),
      rU = aU(9860),
      TU = aU(10207),
      fU = ["x", "y"];

    function WU(UU) {
      return WU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, WU(UU)
    }

    function qU() {
      return qU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, qU.apply(this, arguments)
    }

    function lU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function RU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? lU(Object(aU), !0).forEach((function(pU) {
          FU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : lU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function FU(UU, pU, aU) {
      return (pU = PU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function PU(UU) {
      var pU = IU(UU, "string");
      return "symbol" == WU(pU) ? pU : pU + ""
    }

    function IU(UU, pU) {
      if ("object" != WU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != WU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function ZU(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = xU(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function xU(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if (Object.prototype.hasOwnProperty.call(UU, EU)) {
          if (pU.indexOf(EU) >= 0) continue;
          aU[EU] = UU[EU]
        } return aU
    }

    function zU(UU, pU) {
      var aU = UU.x,
        EU = UU.y,
        cU = ZU(UU, fU),
        XU = "".concat(aU),
        dU = parseInt(XU, 10),
        HU = "".concat(EU),
        sU = parseInt(HU, 10),
        hU = "".concat(pU.height || cU.height),
        DU = parseInt(hU, 10),
        vU = "".concat(pU.width || cU.width),
        AU = parseInt(vU, 10);
      return RU(RU(RU(RU(RU({}, pU), cU), dU ? {
        x: dU
      } : {}), sU ? {
        y: sU
      } : {}), {}, {
        height: DU,
        width: AU,
        name: pU.name,
        radius: pU.radius
      })
    }

    function BU(UU) {
      return EU.createElement(TU.d, qU({
        shapeType: "rectangle",
        propTransformer: zU,
        activeClassName: "recharts-active-bar"
      }, UU))
    }
    var uU, YU = function(UU) {
        var pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return function(aU, EU) {
          if ("number" === typeof UU) return UU;
          var cU = (0, MU.y)(aU) || (0, MU.u)(aU);
          return cU ? UU(aU, EU) : (cU || (0, rU.d)(!1), pU)
        }
      },
      NU = ["value", "background"];

    function LU(UU) {
      return LU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, LU(UU)
    }

    function GU(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = SU(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function SU(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if (Object.prototype.hasOwnProperty.call(UU, EU)) {
          if (pU.indexOf(EU) >= 0) continue;
          aU[EU] = UU[EU]
        } return aU
    }

    function iU() {
      return iU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, iU.apply(this, arguments)
    }

    function jU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function eU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? jU(Object(aU), !0).forEach((function(pU) {
          wU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : jU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function QU(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function tU(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, OU(EU.key), EU)
      }
    }

    function JU(UU, pU) {
      if (pU && ("object" === LU(pU) || "function" === typeof pU)) return pU;
      if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
      return yU(UU)
    }

    function yU(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function kU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (kU = function() {
        return !!UU
      })()
    }

    function oU(UU) {
      return oU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, oU(UU)
    }

    function gU(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
      UU.prototype = Object.create(pU && pU.prototype, {
        constructor: {
          value: UU,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), pU && mU(UU, pU)
    }

    function mU(UU, pU) {
      return mU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
        return UU.__proto__ = pU, UU
      }, mU(UU, pU)
    }

    function wU(UU, pU, aU) {
      return (pU = OU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function OU(UU) {
      var pU = Up(UU, "string");
      return "symbol" == LU(pU) ? pU : pU + ""
    }

    function Up(UU, pU) {
      if ("object" != LU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != LU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var pp = function(UU) {
      function pU() {
        var UU, aU, EU, cU;
        QU(this, pU);
        for (var XU = arguments.length, dU = new Array(XU), HU = 0; HU < XU; HU++) dU[HU] = arguments[HU];
        return aU = this, EU = pU, cU = [].concat(dU), EU = oU(EU), wU(UU = JU(aU, kU() ? Reflect.construct(EU, cU || [], oU(aU).constructor) : EU.apply(aU, cU)), "state", {
          isAnimationFinished: !1
        }), wU(UU, "id", (0, MU.G)("recharts-bar-")), wU(UU, "handleAnimationEnd", (function() {
          var pU = UU.props.onAnimationEnd;
          UU.setState({
            isAnimationFinished: !0
          }), pU && pU()
        })), wU(UU, "handleAnimationStart", (function() {
          var pU = UU.props.onAnimationStart;
          UU.setState({
            isAnimationFinished: !1
          }), pU && pU()
        })), UU
      }
      return gU(pU, UU), aU = pU, dU = [{
        key: "renderRectanglesStatically",
        value: function(UU) {
          var pU = this,
            aU = this.props,
            cU = aU.shape,
            XU = aU.dataKey,
            dU = aU.activeIndex,
            HU = aU.activeBar,
            sU = (0, KU.c)(this.props, !1);
          return UU && UU.map((function(UU, aU) {
            var hU = aU === dU,
              vU = hU ? HU : cU,
              AU = eU(eU(eU({}, sU), UU), {}, {
                isActive: hU,
                option: vU,
                index: aU,
                dataKey: XU,
                onAnimationStart: pU.handleAnimationStart,
                onAnimationEnd: pU.handleAnimationEnd
              });
            return EU.createElement(DU.e, iU({
              className: "recharts-bar-rectangle"
            }, (0, CU.r)(pU.props, UU, aU), {
              key: "rectangle-".concat(null === UU || void 0 === UU ? void 0 : UU.x, "-").concat(null === UU || void 0 === UU ? void 0 : UU.y, "-").concat(null === UU || void 0 === UU ? void 0 : UU.value, "-").concat(aU)
            }), EU.createElement(BU, AU))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var UU = this,
            pU = this.props,
            aU = pU.data,
            cU = pU.layout,
            dU = pU.isAnimationActive,
            HU = pU.animationBegin,
            sU = pU.animationDuration,
            hU = pU.animationEasing,
            vU = pU.animationId,
            AU = this.state.prevData;
          return EU.createElement(XU.c, {
            nA: HU,
            duration: sU,
            isActive: dU,
            easing: hU,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(vU),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(pU) {
            var XU = pU.t,
              dU = aU.map((function(UU, pU) {
                var aU = AU && AU[pU];
                if (aU) {
                  var EU = (0, MU.s)(aU.x, UU.x),
                    dU = (0, MU.s)(aU.y, UU.y),
                    HU = (0, MU.s)(aU.width, UU.width),
                    sU = (0, MU.s)(aU.height, UU.height);
                  return eU(eU({}, UU), {}, {
                    x: EU(XU),
                    y: dU(XU),
                    width: HU(XU),
                    height: sU(XU)
                  })
                }
                if ("horizontal" === cU) {
                  var hU = (0, MU.s)(0, UU.height)(XU);
                  return eU(eU({}, UU), {}, {
                    y: UU.y + UU.height - hU,
                    height: hU
                  })
                }
                var DU = (0, MU.s)(0, UU.width)(XU);
                return eU(eU({}, UU), {}, {
                  width: DU
                })
              }));
            return EU.createElement(DU.e, null, UU.renderRectanglesStatically(dU))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var UU = this.props,
            pU = UU.data,
            aU = UU.isAnimationActive,
            EU = this.state.prevData;
          return !(aU && pU && pU.length) || EU && HU()(EU, pU) ? this.renderRectanglesStatically(pU) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var UU = this,
            pU = this.props,
            aU = pU.data,
            cU = pU.dataKey,
            XU = pU.activeIndex,
            dU = (0, KU.c)(this.props.background, !1);
          return aU.map((function(pU, aU) {
            pU.value;
            var HU = pU.background,
              sU = GU(pU, NU);
            if (!HU) return null;
            var hU = eU(eU(eU(eU(eU({}, sU), {}, {
              fill: "#eee"
            }, HU), dU), (0, CU.r)(UU.props, pU, aU)), {}, {
              onAnimationStart: UU.handleAnimationStart,
              onAnimationEnd: UU.handleAnimationEnd,
              dataKey: cU,
              index: aU,
              className: "recharts-bar-background-rectangle"
            });
            return EU.createElement(BU, iU({
              key: "background-bar-".concat(aU),
              option: UU.props.background,
              isActive: aU === XU
            }, hU))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(UU, pU) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var aU = this.props,
            cU = aU.data,
            XU = aU.xAxis,
            dU = aU.yAxis,
            HU = aU.layout,
            sU = aU.children,
            hU = (0, KU.g)(sU, vU.e);
          if (!hU) return null;
          var AU = "vertical" === HU ? cU[0].height / 2 : cU[0].width / 2,
            nU = function(UU, pU) {
              var aU = Array.isArray(UU.value) ? UU.value[1] : UU.value;
              return {
                x: UU.x,
                y: UU.y,
                value: aU,
                errorVal: (0, bU.jb)(UU, pU)
              }
            },
            MU = {
              clipPath: UU ? "url(#clipPath-".concat(pU, ")") : null
            };
          return EU.createElement(DU.e, MU, hU.map((function(UU) {
            return EU.cloneElement(UU, {
              key: "error-bar-".concat(pU, "-").concat(UU.props.dataKey),
              data: cU,
              xAxis: XU,
              yAxis: dU,
              layout: HU,
              offset: AU,
              dataPointFormatter: nU
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var UU = this.props,
            pU = UU.hide,
            aU = UU.data,
            XU = UU.className,
            dU = UU.xAxis,
            HU = UU.yAxis,
            sU = UU.left,
            vU = UU.top,
            AU = UU.width,
            MU = UU.height,
            KU = UU.isAnimationActive,
            VU = UU.background,
            bU = UU.id;
          if (pU || !aU || !aU.length) return null;
          var CU = this.state.isAnimationFinished,
            rU = (0, cU.d)("recharts-bar", XU),
            TU = dU && dU.allowDataOverflow,
            fU = HU && HU.allowDataOverflow,
            WU = TU || fU,
            qU = hU()(bU) ? this.id : bU;
          return EU.createElement(DU.e, {
            className: rU
          }, TU || fU ? EU.createElement("defs", null, EU.createElement("clipPath", {
            id: "clipPath-".concat(qU)
          }, EU.createElement("rect", {
            x: TU ? sU : sU - AU / 2,
            y: fU ? vU : vU - MU / 2,
            width: TU ? AU : 2 * AU,
            height: fU ? MU : 2 * MU
          }))) : null, EU.createElement(DU.e, {
            className: "recharts-bar-rectangles",
            clipPath: WU ? "url(#clipPath-".concat(qU, ")") : null
          }, VU ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(WU, qU), (!KU || CU) && nU.b.renderCallByParent(this.props, aU))
        }
      }], sU = [{
        key: "getDerivedStateFromProps",
        value: function(UU, pU) {
          return UU.animationId !== pU.prevAnimationId ? {
            prevAnimationId: UU.animationId,
            curData: UU.data,
            prevData: pU.curData
          } : UU.data !== pU.curData ? {
            curData: UU.data
          } : null
        }
      }], dU && tU(aU.prototype, dU), sU && tU(aU, sU), Object.defineProperty(aU, "prototype", {
        writable: !1
      }), aU;
      var aU, dU, sU
    }(EU.PureComponent);
    uU = pp, wU(pp, "displayName", "Bar"), wU(pp, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !VU.b.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), wU(pp, "getComposedData", (function(UU) {
      var pU = UU.props,
        aU = UU.item,
        EU = UU.barPosition,
        cU = UU.bandSize,
        XU = UU.xAxis,
        dU = UU.yAxis,
        HU = UU.xAxisTicks,
        sU = UU.yAxisTicks,
        hU = UU.stackedData,
        DU = UU.dataStartIndex,
        vU = UU.displayedData,
        nU = UU.offset,
        VU = (0, bU.p)(EU, aU);
      if (!VU) return null;
      var CU = pU.layout,
        rU = aU.type.defaultProps,
        TU = void 0 !== rU ? eU(eU({}, rU), aU.props) : aU.props,
        fU = TU.dataKey,
        WU = TU.children,
        qU = TU.minPointSize,
        lU = "horizontal" === CU ? dU : XU,
        RU = hU ? lU.scale.domain() : null,
        FU = (0, bU.y)({
          numericAxis: lU
        }),
        PU = (0, KU.g)(WU, AU.c),
        IU = vU.map((function(UU, pU) {
          var EU, vU, AU, nU, KU, rU;
          hU ? EU = (0, bU.wb)(hU[DU + pU], RU) : (EU = (0, bU.jb)(UU, fU), Array.isArray(EU) || (EU = [FU, EU]));
          var TU = YU(qU, uU.defaultProps.minPointSize)(EU[1], pU);
          if ("horizontal" === CU) {
            var WU, lU = [dU.scale(EU[0]), dU.scale(EU[1])],
              IU = lU[0],
              ZU = lU[1];
            vU = (0, bU.C)({
              axis: XU,
              ticks: HU,
              bandSize: cU,
              offset: VU.offset,
              entry: UU,
              index: pU
            }), AU = null !== (WU = null !== ZU && void 0 !== ZU ? ZU : IU) && void 0 !== WU ? WU : void 0, nU = VU.size;
            var xU = IU - ZU;
            if (KU = Number.isNaN(xU) ? 0 : xU, rU = {
                x: vU,
                y: dU.y,
                width: nU,
                height: dU.height
              }, Math.abs(TU) > 0 && Math.abs(KU) < Math.abs(TU)) {
              var zU = (0, MU.D)(KU || TU) * (Math.abs(TU) - Math.abs(KU));
              AU -= zU, KU += zU
            }
          } else {
            var BU = [XU.scale(EU[0]), XU.scale(EU[1])],
              NU = BU[0],
              LU = BU[1];
            if (vU = NU, AU = (0, bU.C)({
                axis: dU,
                ticks: sU,
                bandSize: cU,
                offset: VU.offset,
                entry: UU,
                index: pU
              }), nU = LU - NU, KU = VU.size, rU = {
                x: XU.x,
                y: AU,
                width: XU.width,
                height: KU
              }, Math.abs(TU) > 0 && Math.abs(nU) < Math.abs(TU)) nU += (0, MU.D)(nU || TU) * (Math.abs(TU) - Math.abs(nU))
          }
          return eU(eU(eU({}, UU), {}, {
            x: vU,
            y: AU,
            width: nU,
            height: KU,
            value: hU ? EU : EU[1],
            payload: UU,
            background: rU
          }, PU && PU[pU] && PU[pU].props), {}, {
            tooltipPayload: [(0, bU.gb)(aU, UU)],
            tooltipPosition: {
              x: vU + nU / 2,
              y: AU + KU / 2
            }
          })
        }));
      return eU({
        data: IU,
        layout: CU
      }, nU)
    }))
  },
  10288: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => GU
    });
    var EU = aU(76),
      cU = aU(9141),
      XU = aU.n(cU),
      dU = aU(9075),
      HU = aU.n(dU),
      sU = aU(8964),
      hU = aU(9327),
      DU = aU(9868),
      vU = aU(10036),
      AU = aU(10141),
      nU = aU(9051),
      MU = aU(9336),
      KU = aU(9306),
      VU = aU(10292),
      bU = ["viewBox"],
      CU = ["viewBox"],
      rU = ["ticks"];

    function TU(UU) {
      return TU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, TU(UU)
    }

    function fU() {
      return fU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, fU.apply(this, arguments)
    }

    function WU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function qU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? WU(Object(aU), !0).forEach((function(pU) {
          YU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : WU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function lU(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = RU(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function RU(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if (Object.prototype.hasOwnProperty.call(UU, EU)) {
          if (pU.indexOf(EU) >= 0) continue;
          aU[EU] = UU[EU]
        } return aU
    }

    function FU(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function PU(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, NU(EU.key), EU)
      }
    }

    function IU(UU, pU) {
      if (pU && ("object" === TU(pU) || "function" === typeof pU)) return pU;
      if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
      return ZU(UU)
    }

    function ZU(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function xU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (xU = function() {
        return !!UU
      })()
    }

    function zU(UU) {
      return zU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, zU(UU)
    }

    function BU(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
      UU.prototype = Object.create(pU && pU.prototype, {
        constructor: {
          value: UU,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), pU && uU(UU, pU)
    }

    function uU(UU, pU) {
      return uU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
        return UU.__proto__ = pU, UU
      }, uU(UU, pU)
    }

    function YU(UU, pU, aU) {
      return (pU = NU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function NU(UU) {
      var pU = LU(UU, "string");
      return "symbol" == TU(pU) ? pU : pU + ""
    }

    function LU(UU, pU) {
      if ("object" != TU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != TU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var GU = function(UU) {
      function pU(UU) {
        var aU, EU, cU, XU;
        return FU(this, pU), EU = this, XU = [UU], cU = zU(cU = pU), (aU = IU(EU, xU() ? Reflect.construct(cU, XU || [], zU(EU).constructor) : cU.apply(EU, XU))).state = {
          fontSize: "",
          letterSpacing: ""
        }, aU
      }
      return BU(pU, UU), aU = pU, dU = [{
        key: "renderTickItem",
        value: function(UU, pU, aU) {
          var cU = (0, sU.d)(pU.className, "recharts-cartesian-axis-tick-value");
          return EU.isValidElement(UU) ? EU.cloneElement(UU, qU(qU({}, pU), {}, {
            className: cU
          })) : XU()(UU) ? UU(qU(qU({}, pU), {}, {
            className: cU
          })) : EU.createElement(vU.e, fU({}, pU, {
            className: "recharts-cartesian-axis-tick-value"
          }), aU)
        }
      }], (cU = [{
        key: "shouldComponentUpdate",
        value: function(UU, pU) {
          var aU = UU.viewBox,
            EU = lU(UU, bU),
            cU = this.props,
            XU = cU.viewBox,
            dU = lU(cU, CU);
          return !(0, hU.b)(aU, XU) || !(0, hU.b)(EU, dU) || !(0, hU.b)(pU, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var UU = this.layerReference;
          if (UU) {
            var pU = UU.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            pU && this.setState({
              fontSize: window.getComputedStyle(pU).fontSize,
              letterSpacing: window.getComputedStyle(pU).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(UU) {
          var pU, aU, EU, cU, XU, dU, HU = this.props,
            sU = HU.x,
            hU = HU.y,
            DU = HU.width,
            vU = HU.height,
            AU = HU.orientation,
            MU = HU.tickSize,
            KU = HU.mirror,
            VU = HU.tickMargin,
            bU = KU ? -1 : 1,
            CU = UU.tickSize || MU,
            rU = (0, nU.y)(UU.tickCoord) ? UU.tickCoord : UU.coordinate;
          switch (AU) {
            case "top":
              pU = aU = UU.coordinate, dU = (EU = (cU = hU + +!KU * vU) - bU * CU) - bU * VU, XU = rU;
              break;
            case "left":
              EU = cU = UU.coordinate, XU = (pU = (aU = sU + +!KU * DU) - bU * CU) - bU * VU, dU = rU;
              break;
            case "right":
              EU = cU = UU.coordinate, XU = (pU = (aU = sU + +KU * DU) + bU * CU) + bU * VU, dU = rU;
              break;
            default:
              pU = aU = UU.coordinate, dU = (EU = (cU = hU + +KU * vU) + bU * CU) + bU * VU, XU = rU
          }
          return {
            line: {
              x1: pU,
              y1: EU,
              x2: aU,
              y2: cU
            },
            rA: {
              x: XU,
              y: dU
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var UU, pU = this.props,
            aU = pU.orientation,
            EU = pU.mirror;
          switch (aU) {
            case "left":
              UU = EU ? "start" : "end";
              break;
            case "right":
              UU = EU ? "end" : "start";
              break;
            default:
              UU = "middle"
          }
          return UU
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var UU = this.props,
            pU = UU.orientation,
            aU = UU.mirror,
            EU = "end";
          switch (pU) {
            case "left":
            case "right":
              EU = "middle";
              break;
            case "top":
              EU = aU ? "start" : "end";
              break;
            default:
              EU = aU ? "end" : "start"
          }
          return EU
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var UU = this.props,
            pU = UU.x,
            aU = UU.y,
            cU = UU.width,
            XU = UU.height,
            dU = UU.orientation,
            hU = UU.mirror,
            DU = UU.axisLine,
            vU = qU(qU(qU({}, (0, KU.c)(this.props, !1)), (0, KU.c)(DU, !1)), {}, {
              fill: "none"
            });
          if ("top" === dU || "bottom" === dU) {
            var AU = +("top" === dU && !hU || "bottom" === dU && hU);
            vU = qU(qU({}, vU), {}, {
              x1: pU,
              y1: aU + AU * XU,
              x2: pU + cU,
              y2: aU + AU * XU
            })
          } else {
            var nU = +("left" === dU && !hU || "right" === dU && hU);
            vU = qU(qU({}, vU), {}, {
              x1: pU + nU * cU,
              y1: aU,
              x2: pU + nU * cU,
              y2: aU + XU
            })
          }
          return EU.createElement("line", fU({}, vU, {
            className: (0, sU.d)("recharts-cartesian-axis-line", HU()(DU, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(UU, aU, cU) {
          var dU = this,
            hU = this.props,
            vU = hU.tickLine,
            AU = hU.stroke,
            nU = hU.rA,
            bU = hU.tickFormatter,
            CU = hU.unit,
            rU = (0, VU.b)(qU(qU({}, this.props), {}, {
              ticks: UU
            }), aU, cU),
            TU = this.getTickTextAnchor(),
            WU = this.getTickVerticalAnchor(),
            lU = (0, KU.c)(this.props, !1),
            RU = (0, KU.c)(nU, !1),
            FU = qU(qU({}, lU), {}, {
              fill: "none"
            }, (0, KU.c)(vU, !1)),
            PU = rU.map((function(UU, aU) {
              var cU = dU.getTickLineCoord(UU),
                hU = cU.line,
                KU = cU.rA,
                VU = qU(qU(qU(qU({
                  textAnchor: TU,
                  verticalAnchor: WU
                }, lU), {}, {
                  stroke: "none",
                  fill: AU
                }, RU), KU), {}, {
                  index: aU,
                  payload: UU,
                  visibleTicksCount: rU.length,
                  tickFormatter: bU
                });
              return EU.createElement(DU.e, fU({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(UU.value, "-").concat(UU.coordinate, "-").concat(UU.tickCoord)
              }, (0, MU.r)(dU.props, UU, aU)), vU && EU.createElement("line", fU({}, FU, hU, {
                className: (0, sU.d)("recharts-cartesian-axis-tick-line", HU()(vU, "className"))
              })), nU && pU.renderTickItem(nU, VU, "".concat(XU()(bU) ? bU(UU.value, aU) : UU.value).concat(CU || "")))
            }));
          return EU.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, PU)
        }
      }, {
        key: "render",
        value: function() {
          var UU = this,
            pU = this.props,
            aU = pU.axisLine,
            cU = pU.width,
            dU = pU.height,
            HU = pU.ticksGenerator,
            hU = pU.className;
          if (pU.hide) return null;
          var vU = this.props,
            nU = vU.ticks,
            MU = lU(vU, rU),
            KU = nU;
          return XU()(HU) && (KU = nU && nU.length > 0 ? HU(this.props) : HU(MU)), cU <= 0 || dU <= 0 || !KU || !KU.length ? null : EU.createElement(DU.e, {
            className: (0, sU.d)("recharts-cartesian-axis", hU),
            ref: function(pU) {
              UU.layerReference = pU
            }
          }, aU && this.renderAxisLine(), this.renderTicks(KU, this.state.fontSize, this.state.letterSpacing), AU.d.renderCallByParent(this.props))
        }
      }]) && PU(aU.prototype, cU), dU && PU(aU, dU), Object.defineProperty(aU, "prototype", {
        writable: !1
      }), aU;
      var aU, cU, dU
    }(EU.Component);
    YU(GU, "displayName", "CartesianAxis"), YU(GU, "defaultProps", {
      x: 0,
      y: 0,
      width: 0,
      height: 0,
      viewBox: {
        x: 0,
        y: 0,
        width: 0,
        height: 0
      },
      orientation: "bottom",
      ticks: [],
      stroke: "#666",
      tickLine: !0,
      axisLine: !0,
      rA: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  10301: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => uU
    });
    var EU = aU(76),
      cU = aU(9141),
      XU = aU.n(cU),
      dU = aU(9297),
      HU = aU(9051),
      sU = aU(9306),
      hU = aU(10046),
      DU = aU(10292),
      vU = aU(10288),
      AU = aU(10254),
      nU = ["x1", "y1", "x2", "y2", "key"],
      MU = ["offset"];

    function KU(UU) {
      return KU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, KU(UU)
    }

    function VU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function bU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? VU(Object(aU), !0).forEach((function(pU) {
          CU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : VU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function CU(UU, pU, aU) {
      return (pU = rU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function rU(UU) {
      var pU = TU(UU, "string");
      return "symbol" == KU(pU) ? pU : pU + ""
    }

    function TU(UU, pU) {
      if ("object" != KU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != KU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function fU() {
      return fU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, fU.apply(this, arguments)
    }

    function WU(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = qU(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function qU(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if (Object.prototype.hasOwnProperty.call(UU, EU)) {
          if (pU.indexOf(EU) >= 0) continue;
          aU[EU] = UU[EU]
        } return aU
    }
    var lU = function(UU) {
      var pU = UU.fill;
      if (!pU || "none" === pU) return null;
      var aU = UU.fillOpacity,
        cU = UU.x,
        XU = UU.y,
        dU = UU.width,
        HU = UU.height,
        sU = UU.ry;
      return EU.createElement("rect", {
        x: cU,
        y: XU,
        ry: sU,
        width: dU,
        height: HU,
        stroke: "none",
        fill: pU,
        fillOpacity: aU,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function RU(UU, pU) {
      var aU;
      if (EU.isValidElement(UU)) aU = EU.cloneElement(UU, pU);
      else if (XU()(UU)) aU = UU(pU);
      else {
        var cU = pU.x1,
          dU = pU.y1,
          HU = pU.x2,
          hU = pU.y2,
          DU = pU.key,
          vU = WU(pU, nU),
          AU = (0, sU.c)(vU, !1),
          KU = (AU.offset, WU(AU, MU));
        aU = EU.createElement("line", fU({}, KU, {
          x1: cU,
          y1: dU,
          x2: HU,
          y2: hU,
          fill: "none",
          key: DU
        }))
      }
      return aU
    }

    function FU(UU) {
      var pU = UU.x,
        aU = UU.width,
        cU = UU.horizontal,
        XU = void 0 === cU || cU,
        dU = UU.horizontalPoints;
      if (!XU || !dU || !dU.length) return null;
      var HU = dU.map((function(EU, cU) {
        var dU = bU(bU({}, UU), {}, {
          x1: pU,
          y1: EU,
          x2: pU + aU,
          y2: EU,
          key: "line-".concat(cU),
          index: cU
        });
        return RU(XU, dU)
      }));
      return EU.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, HU)
    }

    function PU(UU) {
      var pU = UU.y,
        aU = UU.height,
        cU = UU.vertical,
        XU = void 0 === cU || cU,
        dU = UU.verticalPoints;
      if (!XU || !dU || !dU.length) return null;
      var HU = dU.map((function(EU, cU) {
        var dU = bU(bU({}, UU), {}, {
          x1: EU,
          y1: pU,
          x2: EU,
          y2: pU + aU,
          key: "line-".concat(cU),
          index: cU
        });
        return RU(XU, dU)
      }));
      return EU.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, HU)
    }

    function IU(UU) {
      var pU = UU.horizontalFill,
        aU = UU.fillOpacity,
        cU = UU.x,
        XU = UU.y,
        dU = UU.width,
        HU = UU.height,
        sU = UU.horizontalPoints,
        hU = UU.horizontal;
      if (!(void 0 === hU || hU) || !pU || !pU.length) return null;
      var DU = sU.map((function(UU) {
        return Math.round(UU + XU - XU)
      })).sort((function(UU, pU) {
        return UU - pU
      }));
      XU !== DU[0] && DU.unshift(0);
      var vU = DU.map((function(UU, sU) {
        var hU = !DU[sU + 1] ? XU + HU - UU : DU[sU + 1] - UU;
        if (hU <= 0) return null;
        var vU = sU % pU.length;
        return EU.createElement("rect", {
          key: "react-".concat(sU),
          y: UU,
          x: cU,
          height: hU,
          width: dU,
          stroke: "none",
          fill: pU[vU],
          fillOpacity: aU,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return EU.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, vU)
    }

    function ZU(UU) {
      var pU = UU.vertical,
        aU = void 0 === pU || pU,
        cU = UU.verticalFill,
        XU = UU.fillOpacity,
        dU = UU.x,
        HU = UU.y,
        sU = UU.width,
        hU = UU.height,
        DU = UU.verticalPoints;
      if (!aU || !cU || !cU.length) return null;
      var vU = DU.map((function(UU) {
        return Math.round(UU + dU - dU)
      })).sort((function(UU, pU) {
        return UU - pU
      }));
      dU !== vU[0] && vU.unshift(0);
      var AU = vU.map((function(UU, pU) {
        var aU = !vU[pU + 1] ? dU + sU - UU : vU[pU + 1] - UU;
        if (aU <= 0) return null;
        var DU = pU % cU.length;
        return EU.createElement("rect", {
          key: "react-".concat(pU),
          x: UU,
          y: HU,
          width: aU,
          height: hU,
          stroke: "none",
          fill: cU[DU],
          fillOpacity: XU,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return EU.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, AU)
    }
    var xU = function(UU, pU) {
        var aU = UU.xAxis,
          EU = UU.width,
          cU = UU.height,
          XU = UU.offset;
        return (0, hU.I)((0, DU.b)(bU(bU(bU({}, vU.c.defaultProps), aU), {}, {
          ticks: (0, hU.cb)(aU, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: EU,
            height: cU
          }
        })), XU.left, XU.left + XU.width, pU)
      },
      zU = function(UU, pU) {
        var aU = UU.yAxis,
          EU = UU.width,
          cU = UU.height,
          XU = UU.offset;
        return (0, hU.I)((0, DU.b)(bU(bU(bU({}, vU.c.defaultProps), aU), {}, {
          ticks: (0, hU.cb)(aU, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: EU,
            height: cU
          }
        })), XU.top, XU.top + XU.height, pU)
      },
      BU = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function uU(UU) {
      var pU, aU, cU, sU, hU, DU, vU = (0, AU.m)(),
        nU = (0, AU.i)(),
        MU = (0, AU.q)(),
        VU = bU(bU({}, UU), {}, {
          stroke: null !== (pU = UU.stroke) && void 0 !== pU ? pU : BU.stroke,
          fill: null !== (aU = UU.fill) && void 0 !== aU ? aU : BU.fill,
          horizontal: null !== (cU = UU.horizontal) && void 0 !== cU ? cU : BU.horizontal,
          horizontalFill: null !== (sU = UU.horizontalFill) && void 0 !== sU ? sU : BU.horizontalFill,
          vertical: null !== (hU = UU.vertical) && void 0 !== hU ? hU : BU.vertical,
          verticalFill: null !== (DU = UU.verticalFill) && void 0 !== DU ? DU : BU.verticalFill,
          x: (0, HU.y)(UU.x) ? UU.x : MU.left,
          y: (0, HU.y)(UU.y) ? UU.y : MU.top,
          width: (0, HU.y)(UU.width) ? UU.width : MU.width,
          height: (0, HU.y)(UU.height) ? UU.height : MU.height
        }),
        CU = VU.x,
        rU = VU.y,
        TU = VU.width,
        WU = VU.height,
        qU = VU.syncWithTicks,
        RU = VU.horizontalValues,
        uU = VU.verticalValues,
        YU = (0, AU.f)(),
        NU = (0, AU.A)();
      if (!(0, HU.y)(TU) || TU <= 0 || !(0, HU.y)(WU) || WU <= 0 || !(0, HU.y)(CU) || CU !== +CU || !(0, HU.y)(rU) || rU !== +rU) return null;
      var LU = VU.verticalCoordinatesGenerator || xU,
        GU = VU.horizontalCoordinatesGenerator || zU,
        SU = VU.horizontalPoints,
        iU = VU.verticalPoints;
      if ((!SU || !SU.length) && XU()(GU)) {
        var jU = RU && RU.length,
          eU = GU({
            yAxis: NU ? bU(bU({}, NU), {}, {
              ticks: jU ? RU : NU.ticks
            }) : void 0,
            width: vU,
            height: nU,
            offset: MU
          }, !!jU || qU);
        (0, dU.e)(Array.isArray(eU), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(KU(eU), "]")), Array.isArray(eU) && (SU = eU)
      }
      if ((!iU || !iU.length) && XU()(LU)) {
        var QU = uU && uU.length,
          tU = LU({
            xAxis: YU ? bU(bU({}, YU), {}, {
              ticks: QU ? uU : YU.ticks
            }) : void 0,
            width: vU,
            height: nU,
            offset: MU
          }, !!QU || qU);
        (0, dU.e)(Array.isArray(tU), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(KU(tU), "]")), Array.isArray(tU) && (iU = tU)
      }
      return EU.createElement("g", {
        className: "recharts-cartesian-grid"
      }, EU.createElement(lU, {
        fill: VU.fill,
        fillOpacity: VU.fillOpacity,
        x: VU.x,
        y: VU.y,
        width: VU.width,
        height: VU.height,
        ry: VU.ry
      }), EU.createElement(FU, fU({}, VU, {
        offset: MU,
        horizontalPoints: SU,
        xAxis: YU,
        yAxis: NU
      })), EU.createElement(PU, fU({}, VU, {
        offset: MU,
        verticalPoints: iU,
        xAxis: YU,
        yAxis: NU
      })), EU.createElement(IU, fU({}, VU, {
        horizontalPoints: SU
      })), EU.createElement(ZU, fU({}, VU, {
        verticalPoints: iU
      })))
    }
    uU.displayName = "CartesianGrid"
  },
  10120: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => IU
    });
    var EU = aU(76),
      cU = aU(9860),
      XU = aU(9868),
      dU = aU(9306),
      HU = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function sU(UU) {
      return sU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, sU(UU)
    }

    function hU() {
      return hU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, hU.apply(this, arguments)
    }

    function DU() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function vU(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return AU(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? AU(UU, pU) : void 0
      }
    }

    function AU(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function nU(UU, pU) {
      var aU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (null != aU) {
        var EU, cU, XU, dU, HU = [],
          sU = !0,
          hU = !1;
        try {
          if (XU = (aU = aU.call(UU)).next, 0 === pU) {
            if (Object(aU) !== aU) return;
            sU = !1
          } else
            for (; !(sU = (EU = XU.call(aU)).done) && (HU.push(EU.value), HU.length !== pU); sU = !0);
        } catch (UU) {
          hU = !0, cU = UU
        } finally {
          try {
            if (!sU && null != aU.return && (dU = aU.return(), Object(dU) !== dU)) return
          } finally {
            if (hU) throw cU
          }
        }
        return HU
      }
    }

    function MU(UU) {
      if (Array.isArray(UU)) return UU
    }

    function KU(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = VU(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function VU(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if (Object.prototype.hasOwnProperty.call(UU, EU)) {
          if (pU.indexOf(EU) >= 0) continue;
          aU[EU] = UU[EU]
        } return aU
    }

    function bU(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function CU(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, FU(EU.key), EU)
      }
    }

    function rU(UU, pU) {
      if (pU && ("object" === sU(pU) || "function" === typeof pU)) return pU;
      if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
      return TU(UU)
    }

    function TU(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function fU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (fU = function() {
        return !!UU
      })()
    }

    function WU(UU) {
      return WU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, WU(UU)
    }

    function qU(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
      UU.prototype = Object.create(pU && pU.prototype, {
        constructor: {
          value: UU,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), pU && lU(UU, pU)
    }

    function lU(UU, pU) {
      return lU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
        return UU.__proto__ = pU, UU
      }, lU(UU, pU)
    }

    function RU(UU, pU, aU) {
      return (pU = FU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function FU(UU) {
      var pU = PU(UU, "string");
      return "symbol" == sU(pU) ? pU : pU + ""
    }

    function PU(UU, pU) {
      if ("object" != sU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != sU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var IU = function(UU) {
      function pU() {
        return bU(this, pU), UU = this, EU = arguments, aU = WU(aU = pU), rU(UU, fU() ? Reflect.construct(aU, EU || [], WU(UU).constructor) : aU.apply(UU, EU));
        var UU, aU, EU
      }
      return qU(pU, UU), aU = pU, (sU = [{
        key: "render",
        value: function() {
          var UU = this.props,
            pU = UU.offset,
            aU = UU.layout,
            sU = UU.width,
            AU = UU.dataKey,
            VU = UU.data,
            bU = UU.dataPointFormatter,
            CU = UU.xAxis,
            rU = UU.yAxis,
            TU = KU(UU, HU),
            fU = (0, dU.c)(TU, !1);
          "x" === this.props.direction && "number" !== CU.type && (0, cU.d)(!1);
          var WU = VU.map((function(UU) {
            var cU = bU(UU, AU),
              dU = cU.x,
              HU = cU.y,
              KU = cU.value,
              VU = cU.errorVal;
            if (!VU) return null;
            var TU, WU, qU, lU, RU = [];
            if (Array.isArray(VU)) {
              var FU = (lU = 2, MU(qU = VU) || nU(qU, lU) || vU(qU, lU) || DU());
              TU = FU[0], WU = FU[1]
            } else TU = WU = VU;
            if ("vertical" === aU) {
              var PU = CU.scale,
                IU = HU + pU,
                ZU = IU + sU,
                xU = IU - sU,
                zU = PU(KU - TU),
                BU = PU(KU + WU);
              RU.push({
                x1: BU,
                y1: ZU,
                x2: BU,
                y2: xU
              }), RU.push({
                x1: zU,
                y1: IU,
                x2: BU,
                y2: IU
              }), RU.push({
                x1: zU,
                y1: ZU,
                x2: zU,
                y2: xU
              })
            } else if ("horizontal" === aU) {
              var uU = rU.scale,
                YU = dU + pU,
                NU = YU - sU,
                LU = YU + sU,
                GU = uU(KU - TU),
                SU = uU(KU + WU);
              RU.push({
                x1: NU,
                y1: SU,
                x2: LU,
                y2: SU
              }), RU.push({
                x1: YU,
                y1: GU,
                x2: YU,
                y2: SU
              }), RU.push({
                x1: NU,
                y1: GU,
                x2: LU,
                y2: GU
              })
            }
            return EU.createElement(XU.e, hU({
              className: "recharts-errorBar",
              key: "bar-".concat(RU.map((function(UU) {
                return "".concat(UU.x1, "-").concat(UU.x2, "-").concat(UU.y1, "-").concat(UU.y2)
              })))
            }, fU), RU.map((function(UU) {
              return EU.createElement("line", hU({}, UU, {
                key: "line-".concat(UU.x1, "-").concat(UU.x2, "-").concat(UU.y1, "-").concat(UU.y2)
              }))
            })))
          }));
          return EU.createElement(XU.e, {
            className: "recharts-errorBars"
          }, WU)
        }
      }]) && CU(aU.prototype, sU), AU && CU(aU, AU), Object.defineProperty(aU, "prototype", {
        writable: !1
      }), aU;
      var aU, sU, AU
    }(EU.Component);
    RU(IU, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), RU(IU, "displayName", "ErrorBar")
  },
  10280: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => kU
    });
    var EU = aU(76),
      cU = aU(10032),
      XU = aU(9141),
      dU = aU.n(XU),
      HU = aU(9292),
      sU = aU.n(HU),
      hU = aU(10111),
      DU = aU.n(hU),
      vU = aU(8964),
      AU = aU(10273),
      nU = aU(10016),
      MU = aU(9868),
      KU = aU(10193),
      VU = aU(10120),
      bU = aU(9051),
      CU = aU(9306),
      rU = aU(9882),
      TU = aU(10046),
      fU = ["type", "layout", "connectNulls", "ref"],
      WU = ["key"];

    function qU(UU) {
      return qU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, qU(UU)
    }

    function lU(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = RU(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function RU(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if (Object.prototype.hasOwnProperty.call(UU, EU)) {
          if (pU.indexOf(EU) >= 0) continue;
          aU[EU] = UU[EU]
        } return aU
    }

    function FU() {
      return FU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, FU.apply(this, arguments)
    }

    function PU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function IU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? PU(Object(aU), !0).forEach((function(pU) {
          tU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : PU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function ZU(UU) {
      return uU(UU) || BU(UU) || zU(UU) || xU()
    }

    function xU() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function zU(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return YU(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? YU(UU, pU) : void 0
      }
    }

    function BU(UU) {
      if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
    }

    function uU(UU) {
      if (Array.isArray(UU)) return YU(UU)
    }

    function YU(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function NU(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function LU(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, JU(EU.key), EU)
      }
    }

    function GU(UU, pU) {
      if (pU && ("object" === qU(pU) || "function" === typeof pU)) return pU;
      if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
      return SU(UU)
    }

    function SU(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function iU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (iU = function() {
        return !!UU
      })()
    }

    function jU(UU) {
      return jU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, jU(UU)
    }

    function eU(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
      UU.prototype = Object.create(pU && pU.prototype, {
        constructor: {
          value: UU,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), pU && QU(UU, pU)
    }

    function QU(UU, pU) {
      return QU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
        return UU.__proto__ = pU, UU
      }, QU(UU, pU)
    }

    function tU(UU, pU, aU) {
      return (pU = JU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function JU(UU) {
      var pU = yU(UU, "string");
      return "symbol" == qU(pU) ? pU : pU + ""
    }

    function yU(UU, pU) {
      if ("object" != qU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != qU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var kU = function(UU) {
      function pU() {
        var UU, aU, EU, cU;
        NU(this, pU);
        for (var XU = arguments.length, dU = new Array(XU), HU = 0; HU < XU; HU++) dU[HU] = arguments[HU];
        return aU = this, EU = pU, cU = [].concat(dU), EU = jU(EU), tU(UU = GU(aU, iU() ? Reflect.construct(EU, cU || [], jU(aU).constructor) : EU.apply(aU, cU)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), tU(UU, "generateSimpleStrokeDasharray", (function(UU, pU) {
          return "".concat(pU, "px ").concat(UU - pU, "px")
        })), tU(UU, "getStrokeDasharray", (function(aU, EU, cU) {
          var XU = cU.reduce((function(UU, pU) {
            return UU + pU
          }));
          if (!XU) return UU.generateSimpleStrokeDasharray(EU, aU);
          for (var dU = Math.floor(aU / XU), HU = aU % XU, sU = EU - aU, hU = [], DU = 0, vU = 0; DU < cU.length; vU += cU[DU], ++DU)
            if (vU + cU[DU] > HU) {
              hU = [].concat(ZU(cU.slice(0, DU)), [HU - vU]);
              break
            } var AU = hU.length % 2 === 0 ? [0, sU] : [sU];
          return [].concat(ZU(pU.repeat(cU, dU)), ZU(hU), AU).map((function(UU) {
            return "".concat(UU, "px")
          })).join(", ")
        })), tU(UU, "id", (0, bU.G)("recharts-line-")), tU(UU, "pathRef", (function(pU) {
          UU.mainCurve = pU
        })), tU(UU, "handleAnimationEnd", (function() {
          UU.setState({
            isAnimationFinished: !0
          }), UU.props.onAnimationEnd && UU.props.onAnimationEnd()
        })), tU(UU, "handleAnimationStart", (function() {
          UU.setState({
            isAnimationFinished: !1
          }), UU.props.onAnimationStart && UU.props.onAnimationStart()
        })), UU
      }
      return eU(pU, UU), aU = pU, XU = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var UU = this.getTotalLength();
            this.setState({
              totalLength: UU
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var UU = this.getTotalLength();
            UU !== this.state.totalLength && this.setState({
              totalLength: UU
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var UU = this.mainCurve;
          try {
            return UU && UU.getTotalLength && UU.getTotalLength() || 0
          } catch (pU) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(UU, pU) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var aU = this.props,
            cU = aU.points,
            XU = aU.xAxis,
            dU = aU.yAxis,
            HU = aU.layout,
            sU = aU.children,
            hU = (0, CU.g)(sU, VU.e);
          if (!hU) return null;
          var DU = function(UU, pU) {
              return {
                x: UU.x,
                y: UU.y,
                value: UU.value,
                errorVal: (0, TU.jb)(UU.payload, pU)
              }
            },
            vU = {
              clipPath: UU ? "url(#clipPath-".concat(pU, ")") : null
            };
          return EU.createElement(MU.e, vU, hU.map((function(UU) {
            return EU.cloneElement(UU, {
              key: "bar-".concat(UU.props.dataKey),
              data: cU,
              xAxis: XU,
              yAxis: dU,
              layout: HU,
              dataPointFormatter: DU
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(UU, aU, cU) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var XU = this.props,
            dU = XU.dot,
            HU = XU.points,
            sU = XU.dataKey,
            hU = (0, CU.c)(this.props, !1),
            DU = (0, CU.c)(dU, !0),
            vU = HU.map((function(UU, aU) {
              var EU = IU(IU(IU({
                key: "dot-".concat(aU),
                r: 3
              }, hU), DU), {}, {
                index: aU,
                cx: UU.x,
                cy: UU.y,
                value: UU.value,
                dataKey: sU,
                payload: UU.payload,
                points: HU
              });
              return pU.renderDotItem(dU, EU)
            })),
            AU = {
              clipPath: UU ? "url(#clipPath-".concat(aU ? "" : "dots-").concat(cU, ")") : null
            };
          return EU.createElement(MU.e, FU({
            className: "recharts-line-dots",
            key: "dots"
          }, AU), vU)
        }
      }, {
        key: "renderCurveStatically",
        value: function(UU, pU, aU, cU) {
          var XU = this.props,
            dU = XU.type,
            HU = XU.layout,
            sU = XU.connectNulls,
            hU = (XU.ref, lU(XU, fU)),
            DU = IU(IU(IU({}, (0, CU.c)(hU, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: pU ? "url(#clipPath-".concat(aU, ")") : null,
              points: UU
            }, cU), {}, {
              type: dU,
              layout: HU,
              connectNulls: sU
            });
          return EU.createElement(AU.c, FU({}, DU, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(UU, pU) {
          var aU = this,
            XU = this.props,
            dU = XU.points,
            HU = XU.strokeDasharray,
            sU = XU.isAnimationActive,
            hU = XU.animationBegin,
            DU = XU.animationDuration,
            vU = XU.animationEasing,
            AU = XU.animationId,
            nU = XU.animateNewValues,
            MU = XU.width,
            KU = XU.height,
            VU = this.state,
            CU = VU.prevPoints,
            rU = VU.totalLength;
          return EU.createElement(cU.c, {
            nA: hU,
            duration: DU,
            isActive: sU,
            easing: vU,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(AU),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(EU) {
            var cU = EU.t;
            if (CU) {
              var XU = CU.length / dU.length,
                sU = dU.map((function(UU, pU) {
                  var aU = Math.floor(pU * XU);
                  if (CU[aU]) {
                    var EU = CU[aU],
                      dU = (0, bU.s)(EU.x, UU.x),
                      HU = (0, bU.s)(EU.y, UU.y);
                    return IU(IU({}, UU), {}, {
                      x: dU(cU),
                      y: HU(cU)
                    })
                  }
                  if (nU) {
                    var sU = (0, bU.s)(2 * MU, UU.x),
                      hU = (0, bU.s)(KU / 2, UU.y);
                    return IU(IU({}, UU), {}, {
                      x: sU(cU),
                      y: hU(cU)
                    })
                  }
                  return IU(IU({}, UU), {}, {
                    x: UU.x,
                    y: UU.y
                  })
                }));
              return aU.renderCurveStatically(sU, UU, pU)
            }
            var hU, DU = (0, bU.s)(0, rU)(cU);
            if (HU) {
              var vU = "".concat(HU).split(/[,\s]+/gim).map((function(UU) {
                return parseFloat(UU)
              }));
              hU = aU.getStrokeDasharray(DU, rU, vU)
            } else hU = aU.generateSimpleStrokeDasharray(rU, DU);
            return aU.renderCurveStatically(dU, UU, pU, {
              strokeDasharray: hU
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(UU, pU) {
          var aU = this.props,
            EU = aU.points,
            cU = aU.isAnimationActive,
            XU = this.state,
            dU = XU.prevPoints,
            HU = XU.totalLength;
          return cU && EU && EU.length && (!dU && HU > 0 || !DU()(dU, EU)) ? this.renderCurveWithAnimation(UU, pU) : this.renderCurveStatically(EU, UU, pU)
        }
      }, {
        key: "render",
        value: function() {
          var UU, pU = this.props,
            aU = pU.hide,
            cU = pU.dot,
            XU = pU.points,
            dU = pU.className,
            HU = pU.xAxis,
            hU = pU.yAxis,
            DU = pU.top,
            AU = pU.left,
            nU = pU.width,
            VU = pU.height,
            bU = pU.isAnimationActive,
            rU = pU.id;
          if (aU || !XU || !XU.length) return null;
          var TU = this.state.isAnimationFinished,
            fU = 1 === XU.length,
            WU = (0, vU.d)("recharts-line", dU),
            qU = HU && HU.allowDataOverflow,
            lU = hU && hU.allowDataOverflow,
            RU = qU || lU,
            FU = sU()(rU) ? this.id : rU,
            PU = null !== (UU = (0, CU.c)(cU, !1)) && void 0 !== UU ? UU : {
              r: 3,
              strokeWidth: 2
            },
            IU = PU.r,
            ZU = void 0 === IU ? 3 : IU,
            xU = PU.strokeWidth,
            zU = void 0 === xU ? 2 : xU,
            BU = ((0, CU.q)(cU) ? cU : {}).clipDot,
            uU = void 0 === BU || BU,
            YU = 2 * ZU + zU;
          return EU.createElement(MU.e, {
            className: WU
          }, qU || lU ? EU.createElement("defs", null, EU.createElement("clipPath", {
            id: "clipPath-".concat(FU)
          }, EU.createElement("rect", {
            x: qU ? AU : AU - nU / 2,
            y: lU ? DU : DU - VU / 2,
            width: qU ? nU : 2 * nU,
            height: lU ? VU : 2 * VU
          })), !uU && EU.createElement("clipPath", {
            id: "clipPath-dots-".concat(FU)
          }, EU.createElement("rect", {
            x: AU - YU / 2,
            y: DU - YU / 2,
            width: nU + YU,
            height: VU + YU
          }))) : null, !fU && this.renderCurve(RU, FU), this.renderErrorBar(RU, FU), (fU || cU) && this.renderDots(RU, uU, FU), (!bU || TU) && KU.b.renderCallByParent(this.props, XU))
        }
      }], HU = [{
        key: "getDerivedStateFromProps",
        value: function(UU, pU) {
          return UU.animationId !== pU.prevAnimationId ? {
            prevAnimationId: UU.animationId,
            curPoints: UU.points,
            prevPoints: pU.curPoints
          } : UU.points !== pU.curPoints ? {
            curPoints: UU.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(UU, pU) {
          for (var aU = UU.length % 2 !== 0 ? [].concat(ZU(UU), [0]) : UU, EU = [], cU = 0; cU < pU; ++cU) EU = [].concat(ZU(EU), ZU(aU));
          return EU
        }
      }, {
        key: "renderDotItem",
        value: function(UU, pU) {
          var aU;
          if (EU.isValidElement(UU)) aU = EU.cloneElement(UU, pU);
          else if (dU()(UU)) aU = UU(pU);
          else {
            var cU = pU.key,
              XU = lU(pU, WU),
              HU = (0, vU.d)("recharts-line-dot", "boolean" !== typeof UU ? UU.className : "");
            aU = EU.createElement(nU.e, FU({
              key: cU
            }, XU, {
              className: HU
            }))
          }
          return aU
        }
      }], XU && LU(aU.prototype, XU), HU && LU(aU, HU), Object.defineProperty(aU, "prototype", {
        writable: !1
      }), aU;
      var aU, XU, HU
    }(EU.PureComponent);
    tU(kU, "displayName", "Line"), tU(kU, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      connectNulls: !1,
      activeDot: !0,
      dot: !0,
      legendType: "line",
      stroke: "#3182bd",
      strokeWidth: 1,
      fill: "#fff",
      points: [],
      isAnimationActive: !rU.b.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), tU(kU, "getComposedData", (function(UU) {
      var pU = UU.props,
        aU = UU.xAxis,
        EU = UU.yAxis,
        cU = UU.xAxisTicks,
        XU = UU.yAxisTicks,
        dU = UU.dataKey,
        HU = UU.bandSize,
        hU = UU.displayedData,
        DU = UU.offset,
        vU = pU.layout;
      return IU({
        points: hU.map((function(UU, pU) {
          var hU = (0, TU.jb)(UU, dU);
          return "horizontal" === vU ? {
            x: (0, TU.E)({
              axis: aU,
              ticks: cU,
              bandSize: HU,
              entry: UU,
              index: pU
            }),
            y: sU()(hU) ? null : EU.scale(hU),
            value: hU,
            payload: UU
          } : {
            x: sU()(hU) ? null : aU.scale(hU),
            y: (0, TU.E)({
              axis: EU,
              ticks: XU,
              bandSize: HU,
              entry: UU,
              index: pU
            }),
            value: hU,
            payload: UU
          }
        })),
        layout: vU
      }, DU)
    }))
  },
  10239: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => jU
    });
    var EU = aU(76),
      cU = aU(9141),
      XU = aU.n(cU),
      dU = aU(10243),
      HU = aU.n(dU),
      sU = aU(8964),
      hU = aU(9868),
      DU = aU(10141),
      vU = aU(10158),
      AU = aU(9051),
      nU = aU(10160),
      MU = aU(9297),
      KU = aU(9306),
      VU = aU(10254);

    function bU(UU) {
      return bU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, bU(UU)
    }

    function CU(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function rU(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, ZU(EU.key), EU)
      }
    }

    function TU(UU, pU) {
      if (pU && ("object" === bU(pU) || "function" === typeof pU)) return pU;
      if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
      return fU(UU)
    }

    function fU(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function WU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (WU = function() {
        return !!UU
      })()
    }

    function qU(UU) {
      return qU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, qU(UU)
    }

    function lU(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
      UU.prototype = Object.create(pU && pU.prototype, {
        constructor: {
          value: UU,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), pU && RU(UU, pU)
    }

    function RU(UU, pU) {
      return RU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
        return UU.__proto__ = pU, UU
      }, RU(UU, pU)
    }

    function FU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function PU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? FU(Object(aU), !0).forEach((function(pU) {
          IU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : FU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function IU(UU, pU, aU) {
      return (pU = ZU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function ZU(UU) {
      var pU = xU(UU, "string");
      return "symbol" == bU(pU) ? pU : pU + ""
    }

    function xU(UU, pU) {
      if ("object" != bU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != bU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function zU() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function BU(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return uU(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? uU(UU, pU) : void 0
      }
    }

    function uU(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function YU(UU, pU) {
      var aU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (null != aU) {
        var EU, cU, XU, dU, HU = [],
          sU = !0,
          hU = !1;
        try {
          if (XU = (aU = aU.call(UU)).next, 0 === pU) {
            if (Object(aU) !== aU) return;
            sU = !1
          } else
            for (; !(sU = (EU = XU.call(aU)).done) && (HU.push(EU.value), HU.length !== pU); sU = !0);
        } catch (UU) {
          hU = !0, cU = UU
        } finally {
          try {
            if (!sU && null != aU.return && (dU = aU.return(), Object(dU) !== dU)) return
          } finally {
            if (hU) throw cU
          }
        }
        return HU
      }
    }

    function NU(UU) {
      if (Array.isArray(UU)) return UU
    }

    function LU() {
      return LU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, LU.apply(this, arguments)
    }
    var GU = function(UU, pU) {
        return EU.isValidElement(UU) ? EU.cloneElement(UU, pU) : XU()(UU) ? UU(pU) : EU.createElement("line", LU({}, pU, {
          className: "recharts-reference-line-line"
        }))
      },
      SU = function(UU, pU, aU, EU, cU, XU, dU, sU, hU) {
        var DU = cU.x,
          AU = cU.y,
          nU = cU.width,
          MU = cU.height;
        if (aU) {
          var KU = hU.y,
            VU = UU.y.apply(KU, {
              position: XU
            });
          if ((0, vU.d)(hU, "discard") && !UU.y.isInRange(VU)) return null;
          var bU = [{
            x: DU + nU,
            y: VU
          }, {
            x: DU,
            y: VU
          }];
          return "left" === sU ? bU.reverse() : bU
        }
        if (pU) {
          var CU = hU.x,
            rU = UU.x.apply(CU, {
              position: XU
            });
          if ((0, vU.d)(hU, "discard") && !UU.x.isInRange(rU)) return null;
          var TU = [{
            x: rU,
            y: AU + MU
          }, {
            x: rU,
            y: AU
          }];
          return "top" === dU ? TU.reverse() : TU
        }
        if (EU) {
          var fU = hU.segment.map((function(pU) {
            return UU.apply(pU, {
              position: XU
            })
          }));
          return (0, vU.d)(hU, "discard") && HU()(fU, (function(pU) {
            return !UU.isInRange(pU)
          })) ? null : fU
        }
        return null
      };

    function iU(UU) {
      var pU = UU.x,
        aU = UU.y,
        cU = UU.segment,
        XU = UU.xAxisId,
        dU = UU.yAxisId,
        HU = UU.shape,
        bU = UU.className,
        CU = UU.alwaysShow,
        rU = (0, VU.p)(),
        TU = (0, VU.v)(XU),
        fU = (0, VU.x)(dU),
        WU = (0, VU.t)();
      if (!rU || !WU) return null;
      (0, MU.e)(void 0 === CU, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var qU = (0, nU.c)({
          x: TU.scale,
          y: fU.scale
        }),
        lU = (0, AU.w)(pU),
        RU = (0, AU.w)(aU),
        FU = cU && 2 === cU.length,
        IU = SU(qU, lU, RU, FU, WU, UU.position, TU.orientation, fU.orientation, UU);
      if (!IU) return null;
      var ZU, xU, uU = (xU = 2, NU(ZU = IU) || YU(ZU, xU) || BU(ZU, xU) || zU()),
        LU = uU[0],
        iU = LU.x,
        jU = LU.y,
        eU = uU[1],
        QU = eU.x,
        tU = eU.y,
        JU = PU(PU({
          clipPath: (0, vU.d)(UU, "hidden") ? "url(#".concat(rU, ")") : void 0
        }, (0, KU.c)(UU, !0)), {}, {
          x1: iU,
          y1: jU,
          x2: QU,
          y2: tU
        });
      return EU.createElement(hU.e, {
        className: (0, sU.d)("recharts-reference-line", bU)
      }, GU(HU, JU), DU.d.renderCallByParent(UU, (0, nU.h)({
        x1: iU,
        y1: jU,
        x2: QU,
        y2: tU
      })))
    }
    var jU = function(UU) {
      function pU() {
        return CU(this, pU), UU = this, EU = arguments, aU = qU(aU = pU), TU(UU, WU() ? Reflect.construct(aU, EU || [], qU(UU).constructor) : aU.apply(UU, EU));
        var UU, aU, EU
      }
      return lU(pU, UU), aU = pU, (cU = [{
        key: "render",
        value: function() {
          return EU.createElement(iU, this.props)
        }
      }]) && rU(aU.prototype, cU), XU && rU(aU, XU), Object.defineProperty(aU, "prototype", {
        writable: !1
      }), aU;
      var aU, cU, XU
    }(EU.Component);
    IU(jU, "displayName", "ReferenceLine"), IU(jU, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      fill: "none",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1,
      position: "middle"
    })
  },
  10284: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => WU
    });
    var EU = aU(76),
      cU = aU(8964),
      XU = aU(10254),
      dU = aU(10288),
      HU = aU(10046);

    function sU(UU) {
      return sU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, sU(UU)
    }

    function hU(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function DU(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, CU(EU.key), EU)
      }
    }

    function vU(UU, pU) {
      if (pU && ("object" === sU(pU) || "function" === typeof pU)) return pU;
      if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
      return AU(UU)
    }

    function AU(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function nU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (nU = function() {
        return !!UU
      })()
    }

    function MU(UU) {
      return MU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, MU(UU)
    }

    function KU(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
      UU.prototype = Object.create(pU && pU.prototype, {
        constructor: {
          value: UU,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), pU && VU(UU, pU)
    }

    function VU(UU, pU) {
      return VU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
        return UU.__proto__ = pU, UU
      }, VU(UU, pU)
    }

    function bU(UU, pU, aU) {
      return (pU = CU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function CU(UU) {
      var pU = rU(UU, "string");
      return "symbol" == sU(pU) ? pU : pU + ""
    }

    function rU(UU, pU) {
      if ("object" != sU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != sU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function TU() {
      return TU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, TU.apply(this, arguments)
    }

    function fU(UU) {
      var pU = UU.xAxisId,
        aU = (0, XU.m)(),
        sU = (0, XU.i)(),
        hU = (0, XU.v)(pU);
      return null == hU ? null : EU.createElement(dU.c, TU({}, hU, {
        className: (0, cU.d)("recharts-".concat(hU.axisType, " ").concat(hU.axisType), hU.className),
        viewBox: {
          x: 0,
          y: 0,
          width: aU,
          height: sU
        },
        ticksGenerator: function(UU) {
          return (0, HU.cb)(UU, !0)
        }
      }))
    }
    var WU = function(UU) {
      function pU() {
        return hU(this, pU), UU = this, EU = arguments, aU = MU(aU = pU), vU(UU, nU() ? Reflect.construct(aU, EU || [], MU(UU).constructor) : aU.apply(UU, EU));
        var UU, aU, EU
      }
      return KU(pU, UU), aU = pU, (cU = [{
        key: "render",
        value: function() {
          return EU.createElement(fU, this.props)
        }
      }]) && DU(aU.prototype, cU), XU && DU(aU, XU), Object.defineProperty(aU, "prototype", {
        writable: !1
      }), aU;
      var aU, cU, XU
    }(EU.Component);
    bU(WU, "displayName", "XAxis"), bU(WU, "defaultProps", {
      allowDecimals: !0,
      hide: !1,
      orientation: "bottom",
      width: 0,
      height: 30,
      mirror: !1,
      xAxisId: 0,
      tickCount: 5,
      type: "category",
      padding: {
        left: 0,
        right: 0
      },
      allowDataOverflow: !1,
      scale: "auto",
      reversed: !1,
      allowDuplicatedCategory: !0
    })
  },
  10298: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => WU
    });
    var EU = aU(76),
      cU = aU(8964),
      XU = aU(10254),
      dU = aU(10288),
      HU = aU(10046);

    function sU(UU) {
      return sU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, sU(UU)
    }

    function hU(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function DU(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, CU(EU.key), EU)
      }
    }

    function vU(UU, pU) {
      if (pU && ("object" === sU(pU) || "function" === typeof pU)) return pU;
      if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
      return AU(UU)
    }

    function AU(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function nU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (nU = function() {
        return !!UU
      })()
    }

    function MU(UU) {
      return MU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, MU(UU)
    }

    function KU(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
      UU.prototype = Object.create(pU && pU.prototype, {
        constructor: {
          value: UU,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), pU && VU(UU, pU)
    }

    function VU(UU, pU) {
      return VU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
        return UU.__proto__ = pU, UU
      }, VU(UU, pU)
    }

    function bU(UU, pU, aU) {
      return (pU = CU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function CU(UU) {
      var pU = rU(UU, "string");
      return "symbol" == sU(pU) ? pU : pU + ""
    }

    function rU(UU, pU) {
      if ("object" != sU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != sU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function TU() {
      return TU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, TU.apply(this, arguments)
    }
    var fU = function(UU) {
        var pU = UU.yAxisId,
          aU = (0, XU.m)(),
          sU = (0, XU.i)(),
          hU = (0, XU.x)(pU);
        return null == hU ? null : EU.createElement(dU.c, TU({}, hU, {
          className: (0, cU.d)("recharts-".concat(hU.axisType, " ").concat(hU.axisType), hU.className),
          viewBox: {
            x: 0,
            y: 0,
            width: aU,
            height: sU
          },
          ticksGenerator: function(UU) {
            return (0, HU.cb)(UU, !0)
          }
        }))
      },
      WU = function(UU) {
        function pU() {
          return hU(this, pU), UU = this, EU = arguments, aU = MU(aU = pU), vU(UU, nU() ? Reflect.construct(aU, EU || [], MU(UU).constructor) : aU.apply(UU, EU));
          var UU, aU, EU
        }
        return KU(pU, UU), aU = pU, (cU = [{
          key: "render",
          value: function() {
            return EU.createElement(fU, this.props)
          }
        }]) && DU(aU.prototype, cU), XU && DU(aU, XU), Object.defineProperty(aU, "prototype", {
          writable: !1
        }), aU;
        var aU, cU, XU
      }(EU.Component);
    bU(WU, "displayName", "YAxis"), bU(WU, "defaultProps", {
      allowDuplicatedCategory: !0,
      allowDecimals: !0,
      hide: !1,
      orientation: "left",
      width: 60,
      height: 0,
      mirror: !1,
      yAxisId: 0,
      tickCount: 5,
      type: "number",
      padding: {
        top: 0,
        bottom: 0
      },
      allowDataOverflow: !1,
      scale: "auto",
      reversed: !1
    })
  },
  10292: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => qU
    });
    var EU = aU(9141),
      cU = aU.n(EU),
      XU = aU(9051),
      dU = aU(10038),
      HU = aU(9882),
      sU = aU(10160);

    function hU(UU, pU, aU) {
      if (pU < 1) return [];
      if (1 === pU && void 0 === aU) return UU;
      for (var EU = [], cU = 0; cU < UU.length; cU += pU) {
        if (void 0 !== aU && !0 !== aU(UU[cU])) return;
        EU.push(UU[cU])
      }
      return EU
    }

    function DU(UU, pU, aU) {
      var EU = {
        width: UU.width + pU.width,
        height: UU.height + pU.height
      };
      return (0, sU.f)(EU, aU)
    }

    function vU(UU, pU, aU) {
      var EU = "width" === aU,
        cU = UU.x,
        XU = UU.y,
        dU = UU.width,
        HU = UU.height;
      return 1 === pU ? {
        start: EU ? cU : XU,
        end: EU ? cU + dU : XU + HU
      } : {
        start: EU ? cU + dU : XU + HU,
        end: EU ? cU : XU
      }
    }

    function AU(UU, pU, aU, EU, cU) {
      if (UU * pU < UU * EU || UU * pU > UU * cU) return !1;
      var XU = aU();
      return UU * (pU - UU * XU / 2 - EU) >= 0 && UU * (pU + UU * XU / 2 - cU) <= 0
    }

    function nU(UU, pU) {
      return hU(UU, pU + 1)
    }

    function MU(UU, pU, aU, EU, cU) {
      for (var XU, dU = (EU || []).slice(), HU = pU.start, sU = pU.end, DU = 0, vU = 1, nU = HU, MU = function() {
          var pU = null === EU || void 0 === EU ? void 0 : EU[DU];
          if (void 0 === pU) return {
            v: hU(EU, vU)
          };
          var XU, dU = DU,
            MU = function() {
              return void 0 === XU && (XU = aU(pU, dU)), XU
            },
            KU = pU.coordinate,
            VU = 0 === DU || AU(UU, KU, MU, nU, sU);
          VU || (DU = 0, nU = HU, vU += 1), VU && (nU = KU + UU * (MU() / 2 + cU), DU += vU)
        }; vU <= dU.length;)
        if (XU = MU()) return XU.v;
      return []
    }

    function KU(UU) {
      return KU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, KU(UU)
    }

    function VU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function bU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? VU(Object(aU), !0).forEach((function(pU) {
          CU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : VU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function CU(UU, pU, aU) {
      return (pU = rU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function rU(UU) {
      var pU = TU(UU, "string");
      return "symbol" == KU(pU) ? pU : pU + ""
    }

    function TU(UU, pU) {
      if ("object" != KU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != KU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function fU(UU, pU, aU, EU, cU) {
      for (var XU = (EU || []).slice(), dU = XU.length, HU = pU.start, sU = pU.end, hU = function(pU) {
          var EU, hU = XU[pU],
            DU = function() {
              return void 0 === EU && (EU = aU(hU, pU)), EU
            };
          if (pU === dU - 1) {
            var vU = UU * (hU.coordinate + UU * DU() / 2 - sU);
            XU[pU] = hU = bU(bU({}, hU), {}, {
              tickCoord: vU > 0 ? hU.coordinate - vU * UU : hU.coordinate
            })
          } else XU[pU] = hU = bU(bU({}, hU), {}, {
            tickCoord: hU.coordinate
          });
          AU(UU, hU.tickCoord, DU, HU, sU) && (sU = hU.tickCoord - UU * (DU() / 2 + cU), XU[pU] = bU(bU({}, hU), {}, {
            isShow: !0
          }))
        }, DU = dU - 1; DU >= 0; DU--) hU(DU);
      return XU
    }

    function WU(UU, pU, aU, EU, cU, XU) {
      var dU = (EU || []).slice(),
        HU = dU.length,
        sU = pU.start,
        hU = pU.end;
      if (XU) {
        var DU = EU[HU - 1],
          vU = aU(DU, HU - 1),
          nU = UU * (DU.coordinate + UU * vU / 2 - hU);
        dU[HU - 1] = DU = bU(bU({}, DU), {}, {
          tickCoord: nU > 0 ? DU.coordinate - nU * UU : DU.coordinate
        }), AU(UU, DU.tickCoord, (function() {
          return vU
        }), sU, hU) && (hU = DU.tickCoord - UU * (vU / 2 + cU), dU[HU - 1] = bU(bU({}, DU), {}, {
          isShow: !0
        }))
      }
      for (var MU = XU ? HU - 1 : HU, KU = function(pU) {
          var EU, XU = dU[pU],
            HU = function() {
              return void 0 === EU && (EU = aU(XU, pU)), EU
            };
          if (0 === pU) {
            var DU = UU * (XU.coordinate - UU * HU() / 2 - sU);
            dU[pU] = XU = bU(bU({}, XU), {}, {
              tickCoord: DU < 0 ? XU.coordinate - DU * UU : XU.coordinate
            })
          } else dU[pU] = XU = bU(bU({}, XU), {}, {
            tickCoord: XU.coordinate
          });
          AU(UU, XU.tickCoord, HU, sU, hU) && (sU = XU.tickCoord + UU * (HU() / 2 + cU), dU[pU] = bU(bU({}, XU), {}, {
            isShow: !0
          }))
        }, VU = 0; VU < MU; VU++) KU(VU);
      return dU
    }

    function qU(UU, pU, aU) {
      var EU = UU.rA,
        sU = UU.ticks,
        hU = UU.viewBox,
        AU = UU.minTickGap,
        KU = UU.orientation,
        VU = UU.interval,
        bU = UU.tickFormatter,
        CU = UU.unit,
        rU = UU.angle;
      if (!sU || !sU.length || !EU) return [];
      if ((0, XU.y)(VU) || HU.b.isSsr) return nU(sU, "number" === typeof VU && (0, XU.y)(VU) ? VU : 0);
      var TU = "top" === KU || "bottom" === KU ? "width" : "height",
        qU = CU && "width" === TU ? (0, dU.g)(CU, {
          fontSize: pU,
          letterSpacing: aU
        }) : {
          width: 0,
          height: 0
        },
        lU = function(UU, EU) {
          var XU = cU()(bU) ? bU(UU.value, EU) : UU.value;
          return "width" === TU ? DU((0, dU.g)(XU, {
            fontSize: pU,
            letterSpacing: aU
          }), qU, rU) : (0, dU.g)(XU, {
            fontSize: pU,
            letterSpacing: aU
          })[TU]
        },
        RU = sU.length >= 2 ? (0, XU.D)(sU[1].coordinate - sU[0].coordinate) : 1,
        FU = vU(hU, RU, TU);
      return "equidistantPreserveStart" === VU ? MU(RU, FU, lU, sU, AU) : ("preserveStart" === VU || "preserveStartEnd" === VU ? WU(RU, FU, lU, sU, AU, "preserveStartEnd" === VU) : fU(RU, FU, lU, sU, AU)).filter((function(UU) {
        return UU.isShow
      }))
    }
  },
  10310: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU
    });
    var EU = aU(9344),
      cU = aU(10186),
      XU = aU(10284),
      dU = aU(10298),
      HU = aU(10160),
      sU = (0, EU.d)({
        chartName: "BarChart",
        GraphicalChild: cU.e,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: XU.c
        }, {
          axisType: "yAxis",
          AxisComp: dU.b
        }],
        formatAxisMap: HU.d
      })
  },
  9342: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => np
    });
    var EU = aU(9344),
      cU = aU(10276),
      XU = aU(10186),
      dU = aU(10280),
      HU = aU(76),
      sU = aU(10032),
      hU = aU(9292),
      DU = aU.n(hU),
      vU = aU(10111),
      AU = aU.n(vU),
      nU = aU(9141),
      MU = aU.n(nU),
      KU = aU(8964),
      VU = aU(9868),
      bU = aU(10193),
      CU = aU(9306),
      rU = aU(9882);

    function TU(UU) {
      return TU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, TU(UU)
    }

    function fU(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function WU(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, xU(EU.key), EU)
      }
    }

    function qU(UU, pU) {
      if (pU && ("object" === TU(pU) || "function" === typeof pU)) return pU;
      if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
      return lU(UU)
    }

    function lU(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function RU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (RU = function() {
        return !!UU
      })()
    }

    function FU(UU) {
      return FU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, FU(UU)
    }

    function PU(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
      UU.prototype = Object.create(pU && pU.prototype, {
        constructor: {
          value: UU,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), pU && IU(UU, pU)
    }

    function IU(UU, pU) {
      return IU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
        return UU.__proto__ = pU, UU
      }, IU(UU, pU)
    }

    function ZU(UU, pU, aU) {
      return (pU = xU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function xU(UU) {
      var pU = zU(UU, "string");
      return "symbol" == TU(pU) ? pU : pU + ""
    }

    function zU(UU, pU) {
      if ("object" != TU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != TU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var BU = function(UU) {
      function pU() {
        return fU(this, pU), UU = this, EU = arguments, aU = FU(aU = pU), qU(UU, RU() ? Reflect.construct(aU, EU || [], FU(UU).constructor) : aU.apply(UU, EU));
        var UU, aU, EU
      }
      return PU(pU, UU), aU = pU, (EU = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && WU(aU.prototype, EU), cU && WU(aU, cU), Object.defineProperty(aU, "prototype", {
        writable: !1
      }), aU;
      var aU, EU, cU
    }(HU.Component);
    ZU(BU, "displayName", "ZAxis"), ZU(BU, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var uU = aU(10273),
      YU = aU(10120),
      NU = aU(10188),
      LU = aU(9051),
      GU = aU(10046),
      SU = aU(9336),
      iU = aU(9958),
      jU = aU(10207),
      eU = ["option", "isActive"];

    function QU() {
      return QU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, QU.apply(this, arguments)
    }

    function tU(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = JU(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function JU(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if (Object.prototype.hasOwnProperty.call(UU, EU)) {
          if (pU.indexOf(EU) >= 0) continue;
          aU[EU] = UU[EU]
        } return aU
    }

    function yU(UU) {
      var pU = UU.option,
        aU = UU.isActive,
        EU = tU(UU, eU);
      return "string" === typeof pU ? HU.createElement(jU.d, QU({
        option: HU.createElement(iU.c, QU({
          type: pU
        }, EU)),
        isActive: aU,
        shapeType: "symbols"
      }, EU)) : HU.createElement(jU.d, QU({
        option: pU,
        isActive: aU,
        shapeType: "symbols"
      }, EU))
    }

    function kU(UU) {
      return kU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, kU(UU)
    }

    function oU() {
      return oU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, oU.apply(this, arguments)
    }

    function gU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function mU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? gU(Object(aU), !0).forEach((function(pU) {
          dp(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : gU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function wU(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function OU(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, Hp(EU.key), EU)
      }
    }

    function Up(UU, pU) {
      if (pU && ("object" === kU(pU) || "function" === typeof pU)) return pU;
      if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
      return pp(UU)
    }

    function pp(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function ap() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (ap = function() {
        return !!UU
      })()
    }

    function Ep(UU) {
      return Ep = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, Ep(UU)
    }

    function cp(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
      UU.prototype = Object.create(pU && pU.prototype, {
        constructor: {
          value: UU,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), pU && Xp(UU, pU)
    }

    function Xp(UU, pU) {
      return Xp = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
        return UU.__proto__ = pU, UU
      }, Xp(UU, pU)
    }

    function dp(UU, pU, aU) {
      return (pU = Hp(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function Hp(UU) {
      var pU = sp(UU, "string");
      return "symbol" == kU(pU) ? pU : pU + ""
    }

    function sp(UU, pU) {
      if ("object" != kU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != kU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var hp = function(UU) {
      function pU() {
        var UU, aU, EU, cU;
        wU(this, pU);
        for (var XU = arguments.length, dU = new Array(XU), HU = 0; HU < XU; HU++) dU[HU] = arguments[HU];
        return aU = this, EU = pU, cU = [].concat(dU), EU = Ep(EU), dp(UU = Up(aU, ap() ? Reflect.construct(EU, cU || [], Ep(aU).constructor) : EU.apply(aU, cU)), "state", {
          isAnimationFinished: !1
        }), dp(UU, "handleAnimationEnd", (function() {
          UU.setState({
            isAnimationFinished: !0
          })
        })), dp(UU, "handleAnimationStart", (function() {
          UU.setState({
            isAnimationFinished: !1
          })
        })), dp(UU, "id", (0, LU.G)("recharts-scatter-")), UU
      }
      return cp(pU, UU), aU = pU, EU = [{
        key: "renderSymbolsStatically",
        value: function(UU) {
          var pU = this,
            aU = this.props,
            EU = aU.shape,
            cU = aU.activeShape,
            XU = aU.activeIndex,
            dU = (0, CU.c)(this.props, !1);
          return UU.map((function(UU, aU) {
            var sU = XU === aU,
              hU = sU ? cU : EU,
              DU = mU(mU({}, dU), UU);
            return HU.createElement(VU.e, oU({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === UU || void 0 === UU ? void 0 : UU.cx, "-").concat(null === UU || void 0 === UU ? void 0 : UU.cy, "-").concat(null === UU || void 0 === UU ? void 0 : UU.size, "-").concat(aU)
            }, (0, SU.r)(pU.props, UU, aU), {
              role: "img"
            }), HU.createElement(yU, oU({
              option: hU,
              isActive: sU,
              key: "symbol-".concat(aU)
            }, DU)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var UU = this,
            pU = this.props,
            aU = pU.points,
            EU = pU.isAnimationActive,
            cU = pU.animationBegin,
            XU = pU.animationDuration,
            dU = pU.animationEasing,
            hU = pU.animationId,
            DU = this.state.prevPoints;
          return HU.createElement(sU.c, {
            nA: cU,
            duration: XU,
            isActive: EU,
            easing: dU,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(hU),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(pU) {
            var EU = pU.t,
              cU = aU.map((function(UU, pU) {
                var aU = DU && DU[pU];
                if (aU) {
                  var cU = (0, LU.s)(aU.cx, UU.cx),
                    XU = (0, LU.s)(aU.cy, UU.cy),
                    dU = (0, LU.s)(aU.size, UU.size);
                  return mU(mU({}, UU), {}, {
                    cx: cU(EU),
                    cy: XU(EU),
                    size: dU(EU)
                  })
                }
                var HU = (0, LU.s)(0, UU.size);
                return mU(mU({}, UU), {}, {
                  size: HU(EU)
                })
              }));
            return HU.createElement(VU.e, null, UU.renderSymbolsStatically(cU))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var UU = this.props,
            pU = UU.points,
            aU = UU.isAnimationActive,
            EU = this.state.prevPoints;
          return !(aU && pU && pU.length) || EU && AU()(EU, pU) ? this.renderSymbolsStatically(pU) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var UU = this.props,
            pU = UU.points,
            aU = UU.xAxis,
            EU = UU.yAxis,
            cU = UU.children,
            XU = (0, CU.g)(cU, YU.e);
          return XU ? XU.map((function(UU, cU) {
            var XU = UU.props,
              dU = XU.direction,
              sU = XU.dataKey;
            return HU.cloneElement(UU, {
              key: "".concat(dU, "-").concat(sU, "-").concat(pU[cU]),
              data: pU,
              xAxis: aU,
              yAxis: EU,
              layout: "x" === dU ? "vertical" : "horizontal",
              dataPointFormatter: function(UU, pU) {
                return {
                  x: UU.cx,
                  y: UU.cy,
                  value: "x" === dU ? +UU.node.x : +UU.node.y,
                  errorVal: (0, GU.jb)(UU, pU)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var UU, pU, aU = this.props,
            EU = aU.points,
            cU = aU.line,
            XU = aU.lineType,
            dU = aU.lineJointType,
            sU = (0, CU.c)(this.props, !1),
            hU = (0, CU.c)(cU, !1);
          if ("joint" === XU) UU = EU.map((function(UU) {
            return {
              x: UU.cx,
              y: UU.cy
            }
          }));
          else if ("fitting" === XU) {
            var DU = (0, LU.m)(EU),
              vU = DU.xmin,
              AU = DU.xmax,
              nU = DU.a,
              KU = DU.b,
              bU = function(UU) {
                return nU * UU + KU
              };
            UU = [{
              x: vU,
              y: bU(vU)
            }, {
              x: AU,
              y: bU(AU)
            }]
          }
          var rU = mU(mU(mU({}, sU), {}, {
            fill: "none",
            stroke: sU && sU.fill
          }, hU), {}, {
            points: UU
          });
          return pU = HU.isValidElement(cU) ? HU.cloneElement(cU, rU) : MU()(cU) ? cU(rU) : HU.createElement(uU.c, oU({}, rU, {
            type: dU
          })), HU.createElement(VU.e, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, pU)
        }
      }, {
        key: "render",
        value: function() {
          var UU = this.props,
            pU = UU.hide,
            aU = UU.points,
            EU = UU.line,
            cU = UU.className,
            XU = UU.xAxis,
            dU = UU.yAxis,
            sU = UU.left,
            hU = UU.top,
            vU = UU.width,
            AU = UU.height,
            nU = UU.id,
            MU = UU.isAnimationActive;
          if (pU || !aU || !aU.length) return null;
          var CU = this.state.isAnimationFinished,
            rU = (0, KU.d)("recharts-scatter", cU),
            TU = XU && XU.allowDataOverflow,
            fU = dU && dU.allowDataOverflow,
            WU = TU || fU,
            qU = DU()(nU) ? this.id : nU;
          return HU.createElement(VU.e, {
            className: rU,
            clipPath: WU ? "url(#clipPath-".concat(qU, ")") : null
          }, TU || fU ? HU.createElement("defs", null, HU.createElement("clipPath", {
            id: "clipPath-".concat(qU)
          }, HU.createElement("rect", {
            x: TU ? sU : sU - vU / 2,
            y: fU ? hU : hU - AU / 2,
            width: TU ? vU : 2 * vU,
            height: fU ? AU : 2 * AU
          }))) : null, EU && this.renderLine(), this.renderErrorBar(), HU.createElement(VU.e, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!MU || CU) && bU.b.renderCallByParent(this.props, aU))
        }
      }], cU = [{
        key: "getDerivedStateFromProps",
        value: function(UU, pU) {
          return UU.animationId !== pU.prevAnimationId ? {
            prevAnimationId: UU.animationId,
            curPoints: UU.points,
            prevPoints: pU.curPoints
          } : UU.points !== pU.curPoints ? {
            curPoints: UU.points
          } : null
        }
      }], EU && OU(aU.prototype, EU), cU && OU(aU, cU), Object.defineProperty(aU, "prototype", {
        writable: !1
      }), aU;
      var aU, EU, cU
    }(HU.PureComponent);
    dp(hp, "displayName", "Scatter"), dp(hp, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !rU.b.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), dp(hp, "getComposedData", (function(UU) {
      var pU = UU.xAxis,
        aU = UU.yAxis,
        EU = UU.zAxis,
        cU = UU.item,
        XU = UU.displayedData,
        dU = UU.xAxisTicks,
        HU = UU.yAxisTicks,
        sU = UU.offset,
        hU = cU.props.tooltipType,
        vU = (0, CU.g)(cU.props.children, NU.c),
        AU = DU()(pU.dataKey) ? cU.props.dataKey : pU.dataKey,
        nU = DU()(aU.dataKey) ? cU.props.dataKey : aU.dataKey,
        MU = EU && EU.dataKey,
        KU = EU ? EU.range : BU.defaultProps.range,
        VU = KU && KU[0],
        bU = pU.scale.bandwidth ? pU.scale.bandwidth() : 0,
        rU = aU.scale.bandwidth ? aU.scale.bandwidth() : 0,
        TU = XU.map((function(UU, XU) {
          var sU = (0, GU.jb)(UU, AU),
            KU = (0, GU.jb)(UU, nU),
            CU = !DU()(MU) && (0, GU.jb)(UU, MU) || "-",
            TU = [{
              name: DU()(pU.dataKey) ? cU.props.name : pU.name || pU.dataKey,
              unit: pU.unit || "",
              value: sU,
              payload: UU,
              dataKey: AU,
              type: hU
            }, {
              name: DU()(aU.dataKey) ? cU.props.name : aU.name || aU.dataKey,
              unit: aU.unit || "",
              value: KU,
              payload: UU,
              dataKey: nU,
              type: hU
            }];
          "-" !== CU && TU.push({
            name: EU.name || EU.dataKey,
            unit: EU.unit || "",
            value: CU,
            payload: UU,
            dataKey: MU,
            type: hU
          });
          var fU = (0, GU.E)({
              axis: pU,
              ticks: dU,
              bandSize: bU,
              entry: UU,
              index: XU,
              dataKey: AU
            }),
            WU = (0, GU.E)({
              axis: aU,
              ticks: HU,
              bandSize: rU,
              entry: UU,
              index: XU,
              dataKey: nU
            }),
            qU = "-" !== CU ? EU.scale(CU) : VU,
            lU = Math.sqrt(Math.max(qU, 0) / Math.PI);
          return mU(mU({}, UU), {}, {
            cx: fU,
            cy: WU,
            x: fU - lU,
            y: WU - lU,
            xAxis: pU,
            yAxis: aU,
            zAxis: EU,
            width: 2 * lU,
            height: 2 * lU,
            size: qU,
            node: {
              x: sU,
              y: KU,
              z: CU
            },
            tooltipPayload: TU,
            tooltipPosition: {
              x: fU,
              y: WU
            },
            payload: UU
          }, vU && vU[XU] && vU[XU].props)
        }));
      return mU({
        points: TU
      }, sU)
    }));
    var Dp = aU(10284),
      vp = aU(10298),
      Ap = aU(10160),
      np = (0, EU.d)({
        chartName: "ComposedChart",
        GraphicalChild: [dU.d, cU.c, XU.e, hp],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: Dp.c
        }, {
          axisType: "yAxis",
          AxisComp: vp.b
        }, {
          axisType: "zAxis",
          AxisComp: BU
        }],
        formatAxisMap: Ap.d
      })
  },
  9344: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => LE
    });
    var EU = aU(76),
      cU = aU(9292),
      XU = aU.n(cU),
      dU = aU(9141),
      HU = aU.n(dU),
      sU = aU(9348),
      hU = aU.n(sU),
      DU = aU(9075),
      vU = aU.n(DU),
      AU = aU(9388),
      nU = aU.n(AU),
      MU = aU(8969),
      KU = aU.n(MU),
      VU = aU(8964),
      bU = aU(9860),
      CU = aU(9862),
      rU = aU(9868),
      TU = aU(9877),
      fU = aU(9950),
      WU = aU(10016),
      qU = aU(10024),
      lU = aU(9306),
      RU = aU(10052),
      FU = aU(10036),
      PU = aU(10046),
      IU = aU(9051);

    function ZU(UU) {
      return ZU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, ZU(UU)
    }

    function xU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function zU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? xU(Object(aU), !0).forEach((function(pU) {
          BU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : xU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function BU(UU, pU, aU) {
      return (pU = uU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function uU(UU) {
      var pU = YU(UU, "string");
      return "symbol" == ZU(pU) ? pU : pU + ""
    }

    function YU(UU, pU) {
      if ("object" != ZU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != ZU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var NU = ["Webkit", "Moz", "O", "ms"],
      LU = function(UU, pU) {
        if (!UU) return null;
        var aU = UU.replace(/(\w)/, (function(UU) {
            return UU.toUpperCase()
          })),
          EU = NU.reduce((function(UU, EU) {
            return zU(zU({}, UU), {}, BU({}, EU + aU, pU))
          }), {});
        return EU[UU] = pU, EU
      };

    function GU(UU) {
      return GU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, GU(UU)
    }

    function SU() {
      return SU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, SU.apply(this, arguments)
    }

    function iU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function jU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? iU(Object(aU), !0).forEach((function(pU) {
          mU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : iU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function eU(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function QU(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, wU(EU.key), EU)
      }
    }

    function tU(UU, pU) {
      if (pU && ("object" === GU(pU) || "function" === typeof pU)) return pU;
      if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
      return JU(UU)
    }

    function JU(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function yU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (yU = function() {
        return !!UU
      })()
    }

    function kU(UU) {
      return kU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, kU(UU)
    }

    function oU(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
      UU.prototype = Object.create(pU && pU.prototype, {
        constructor: {
          value: UU,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), pU && gU(UU, pU)
    }

    function gU(UU, pU) {
      return gU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
        return UU.__proto__ = pU, UU
      }, gU(UU, pU)
    }

    function mU(UU, pU, aU) {
      return (pU = wU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function wU(UU) {
      var pU = OU(UU, "string");
      return "symbol" == GU(pU) ? pU : pU + ""
    }

    function OU(UU, pU) {
      if ("object" != GU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != GU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var Up = function(UU) {
        var pU = UU.data,
          aU = UU.startIndex,
          EU = UU.endIndex,
          cU = UU.x,
          XU = UU.width,
          dU = UU.travellerWidth;
        if (!pU || !pU.length) return {};
        var HU = pU.length,
          sU = (0, RU.g)().domain(hU()(0, HU)).range([cU, cU + XU - dU]),
          DU = sU.domain().map((function(UU) {
            return sU(UU)
          }));
        return {
          isTextActive: !1,
          isSlideMoving: !1,
          isTravellerMoving: !1,
          isTravellerFocused: !1,
          startX: sU(aU),
          endX: sU(EU),
          scale: sU,
          scaleValues: DU
        }
      },
      pp = function(UU) {
        return UU.changedTouches && !!UU.changedTouches.length
      },
      ap = function(UU) {
        function pU(UU) {
          var aU, EU, cU, XU;
          return eU(this, pU), EU = this, XU = [UU], cU = kU(cU = pU), mU(aU = tU(EU, yU() ? Reflect.construct(cU, XU || [], kU(EU).constructor) : cU.apply(EU, XU)), "handleDrag", (function(UU) {
            aU.leaveTimer && (clearTimeout(aU.leaveTimer), aU.leaveTimer = null), aU.state.isTravellerMoving ? aU.handleTravellerMove(UU) : aU.state.isSlideMoving && aU.handleSlideDrag(UU)
          })), mU(aU, "handleTouchMove", (function(UU) {
            null != UU.changedTouches && UU.changedTouches.length > 0 && aU.handleDrag(UU.changedTouches[0])
          })), mU(aU, "handleDragEnd", (function() {
            aU.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var UU = aU.props,
                pU = UU.endIndex,
                EU = UU.onDragEnd,
                cU = UU.startIndex;
              null === EU || void 0 === EU || EU({
                endIndex: pU,
                startIndex: cU
              })
            })), aU.detachDragEndListener()
          })), mU(aU, "handleLeaveWrapper", (function() {
            (aU.state.isTravellerMoving || aU.state.isSlideMoving) && (aU.leaveTimer = window.setTimeout(aU.handleDragEnd, aU.props.leaveTimeOut))
          })), mU(aU, "handleEnterSlideOrTraveller", (function() {
            aU.setState({
              isTextActive: !0
            })
          })), mU(aU, "handleLeaveSlideOrTraveller", (function() {
            aU.setState({
              isTextActive: !1
            })
          })), mU(aU, "handleSlideDragStart", (function(UU) {
            var pU = pp(UU) ? UU.changedTouches[0] : UU;
            aU.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: pU.pageX
            }), aU.attachDragEndListener()
          })), aU.travellerDragStartHandlers = {
            startX: aU.handleTravellerDragStart.bind(aU, "startX"),
            endX: aU.handleTravellerDragStart.bind(aU, "endX")
          }, aU.state = {}, aU
        }
        return oU(pU, UU), aU = pU, cU = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(UU) {
            var aU = UU.startX,
              EU = UU.endX,
              cU = this.state.scaleValues,
              XU = this.props,
              dU = XU.gap,
              HU = XU.data.length - 1,
              sU = Math.min(aU, EU),
              hU = Math.max(aU, EU),
              DU = pU.getIndexInRange(cU, sU),
              vU = pU.getIndexInRange(cU, hU);
            return {
              startIndex: DU - DU % dU,
              endIndex: vU === HU ? HU : vU - vU % dU
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(UU) {
            var pU = this.props,
              aU = pU.data,
              EU = pU.tickFormatter,
              cU = pU.dataKey,
              XU = (0, PU.jb)(aU[UU], cU, UU);
            return HU()(EU) ? EU(XU, UU) : XU
          }
        }, {
          key: "attachDragEndListener",
          value: function() {
            window.addEventListener("mouseup", this.handleDragEnd, !0), window.addEventListener("touchend", this.handleDragEnd, !0), window.addEventListener("mousemove", this.handleDrag, !0)
          }
        }, {
          key: "detachDragEndListener",
          value: function() {
            window.removeEventListener("mouseup", this.handleDragEnd, !0), window.removeEventListener("touchend", this.handleDragEnd, !0), window.removeEventListener("mousemove", this.handleDrag, !0)
          }
        }, {
          key: "handleSlideDrag",
          value: function(UU) {
            var pU = this.state,
              aU = pU.slideMoveStartX,
              EU = pU.startX,
              cU = pU.endX,
              XU = this.props,
              dU = XU.x,
              HU = XU.width,
              sU = XU.travellerWidth,
              hU = XU.startIndex,
              DU = XU.endIndex,
              vU = XU.onChange,
              AU = UU.pageX - aU;
            AU > 0 ? AU = Math.min(AU, dU + HU - sU - cU, dU + HU - sU - EU) : AU < 0 && (AU = Math.max(AU, dU - EU, dU - cU));
            var nU = this.getIndex({
              startX: EU + AU,
              endX: cU + AU
            });
            nU.startIndex === hU && nU.endIndex === DU || !vU || vU(nU), this.setState({
              startX: EU + AU,
              endX: cU + AU,
              slideMoveStartX: UU.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(UU, pU) {
            var aU = pp(pU) ? pU.changedTouches[0] : pU;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: UU,
              brushMoveStartX: aU.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(UU) {
            var pU = this.state,
              aU = pU.brushMoveStartX,
              EU = pU.movingTravellerId,
              cU = pU.endX,
              XU = pU.startX,
              dU = this.state[EU],
              HU = this.props,
              sU = HU.x,
              hU = HU.width,
              DU = HU.travellerWidth,
              vU = HU.onChange,
              AU = HU.gap,
              nU = HU.data,
              MU = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              KU = UU.pageX - aU;
            KU > 0 ? KU = Math.min(KU, sU + hU - DU - dU) : KU < 0 && (KU = Math.max(KU, sU - dU)), MU[EU] = dU + KU;
            var VU = this.getIndex(MU),
              bU = VU.startIndex,
              CU = VU.endIndex,
              rU = function() {
                var UU = nU.length - 1;
                return "startX" === EU && (cU > XU ? bU % AU === 0 : CU % AU === 0) || cU < XU && CU === UU || "endX" === EU && (cU > XU ? CU % AU === 0 : bU % AU === 0) || cU > XU && CU === UU
              };
            this.setState(mU(mU({}, EU, dU + KU), "brushMoveStartX", UU.pageX), (function() {
              vU && rU() && vU(VU)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(UU, pU) {
            var aU = this,
              EU = this.state,
              cU = EU.scaleValues,
              XU = EU.startX,
              dU = EU.endX,
              HU = this.state[pU],
              sU = cU.indexOf(HU);
            if (-1 !== sU) {
              var hU = sU + UU;
              if (!(-1 === hU || hU >= cU.length)) {
                var DU = cU[hU];
                "startX" === pU && DU >= dU || "endX" === pU && DU <= XU || this.setState(mU({}, pU, DU), (function() {
                  aU.props.onChange(aU.getIndex({
                    startX: aU.state.startX,
                    endX: aU.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var UU = this.props,
              pU = UU.x,
              aU = UU.y,
              cU = UU.width,
              XU = UU.height,
              dU = UU.fill,
              HU = UU.stroke;
            return EU.createElement("rect", {
              stroke: HU,
              fill: dU,
              x: pU,
              y: aU,
              width: cU,
              height: XU
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var UU = this.props,
              pU = UU.x,
              aU = UU.y,
              cU = UU.width,
              XU = UU.height,
              dU = UU.data,
              HU = UU.children,
              sU = UU.padding,
              hU = EU.Children.only(HU);
            return hU ? EU.cloneElement(hU, {
              x: pU,
              y: aU,
              width: cU,
              height: XU,
              margin: sU,
              compact: !0,
              data: dU
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(UU, aU) {
            var cU, XU, dU = this,
              HU = this.props,
              sU = HU.y,
              hU = HU.travellerWidth,
              DU = HU.height,
              vU = HU.traveller,
              AU = HU.ariaLabel,
              nU = HU.data,
              MU = HU.startIndex,
              KU = HU.endIndex,
              VU = Math.max(UU, this.props.x),
              bU = jU(jU({}, (0, lU.c)(this.props, !1)), {}, {
                x: VU,
                y: sU,
                width: hU,
                height: DU
              }),
              CU = AU || "Min value: ".concat(null === (cU = nU[MU]) || void 0 === cU ? void 0 : cU.name, ", Max value: ").concat(null === (XU = nU[KU]) || void 0 === XU ? void 0 : XU.name);
            return EU.createElement(rU.e, {
              tabIndex: 0,
              role: "slider",
              "aria-label": CU,
              "aria-valuenow": UU,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[aU],
              onTouchStart: this.travellerDragStartHandlers[aU],
              onKeyDown: function(UU) {
                ["ArrowLeft", "ArrowRight"].includes(UU.key) && (UU.preventDefault(), UU.stopPropagation(), dU.handleTravellerMoveKeyboard("ArrowRight" === UU.key ? 1 : -1, aU))
              },
              onFocus: function() {
                dU.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                dU.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, pU.renderTraveller(vU, bU))
          }
        }, {
          key: "renderSlide",
          value: function(UU, pU) {
            var aU = this.props,
              cU = aU.y,
              XU = aU.height,
              dU = aU.stroke,
              HU = aU.travellerWidth,
              sU = Math.min(UU, pU) + HU,
              hU = Math.max(Math.abs(pU - UU) - HU, 0);
            return EU.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: dU,
              fillOpacity: .2,
              x: sU,
              y: cU,
              width: hU,
              height: XU
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var UU = this.props,
              pU = UU.startIndex,
              aU = UU.endIndex,
              cU = UU.y,
              XU = UU.height,
              dU = UU.travellerWidth,
              HU = UU.stroke,
              sU = this.state,
              hU = sU.startX,
              DU = sU.endX,
              vU = {
                pointerEvents: "none",
                fill: HU
              };
            return EU.createElement(rU.e, {
              className: "recharts-brush-texts"
            }, EU.createElement(FU.e, SU({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(hU, DU) - 5,
              y: cU + XU / 2
            }, vU), this.getTextOfTick(pU)), EU.createElement(FU.e, SU({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(hU, DU) + dU + 5,
              y: cU + XU / 2
            }, vU), this.getTextOfTick(aU)))
          }
        }, {
          key: "render",
          value: function() {
            var UU = this.props,
              pU = UU.data,
              aU = UU.className,
              cU = UU.children,
              XU = UU.x,
              dU = UU.y,
              HU = UU.width,
              sU = UU.height,
              hU = UU.alwaysShowText,
              DU = this.state,
              vU = DU.startX,
              AU = DU.endX,
              nU = DU.isTextActive,
              MU = DU.isSlideMoving,
              KU = DU.isTravellerMoving,
              bU = DU.isTravellerFocused;
            if (!pU || !pU.length || !(0, IU.y)(XU) || !(0, IU.y)(dU) || !(0, IU.y)(HU) || !(0, IU.y)(sU) || HU <= 0 || sU <= 0) return null;
            var CU = (0, VU.d)("recharts-brush", aU),
              TU = 1 === EU.Children.count(cU),
              fU = LU("userSelect", "none");
            return EU.createElement(rU.e, {
              className: CU,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: fU
            }, this.renderBackground(), TU && this.renderPanorama(), this.renderSlide(vU, AU), this.renderTravellerLayer(vU, "startX"), this.renderTravellerLayer(AU, "endX"), (nU || MU || KU || bU || hU) && this.renderText())
          }
        }], XU = [{
          key: "renderDefaultTraveller",
          value: function(UU) {
            var pU = UU.x,
              aU = UU.y,
              cU = UU.width,
              XU = UU.height,
              dU = UU.stroke,
              HU = Math.floor(aU + XU / 2) - 1;
            return EU.createElement(EU.Fragment, null, EU.createElement("rect", {
              x: pU,
              y: aU,
              width: cU,
              height: XU,
              fill: dU,
              stroke: "none"
            }), EU.createElement("line", {
              x1: pU + 1,
              y1: HU,
              x2: pU + cU - 1,
              y2: HU,
              fill: "none",
              stroke: "#fff"
            }), EU.createElement("line", {
              x1: pU + 1,
              y1: HU + 2,
              x2: pU + cU - 1,
              y2: HU + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(UU, aU) {
            return EU.isValidElement(UU) ? EU.cloneElement(UU, aU) : HU()(UU) ? UU(aU) : pU.renderDefaultTraveller(aU)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(UU, pU) {
            var aU = UU.data,
              EU = UU.width,
              cU = UU.x,
              XU = UU.travellerWidth,
              dU = UU.updateId,
              HU = UU.startIndex,
              sU = UU.endIndex;
            if (aU !== pU.prevData || dU !== pU.prevUpdateId) return jU({
              prevData: aU,
              prevTravellerWidth: XU,
              prevUpdateId: dU,
              prevX: cU,
              prevWidth: EU
            }, aU && aU.length ? Up({
              data: aU,
              width: EU,
              x: cU,
              travellerWidth: XU,
              startIndex: HU,
              endIndex: sU
            }) : {
              scale: null,
              scaleValues: null
            });
            if (pU.scale && (EU !== pU.prevWidth || cU !== pU.prevX || XU !== pU.prevTravellerWidth)) {
              pU.scale.range([cU, cU + EU - XU]);
              var hU = pU.scale.domain().map((function(UU) {
                return pU.scale(UU)
              }));
              return {
                prevData: aU,
                prevTravellerWidth: XU,
                prevUpdateId: dU,
                prevX: cU,
                prevWidth: EU,
                startX: pU.scale(UU.startIndex),
                endX: pU.scale(UU.endIndex),
                scaleValues: hU
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(UU, pU) {
            for (var aU = 0, EU = UU.length - 1; EU - aU > 1;) {
              var cU = Math.floor((aU + EU) / 2);
              UU[cU] > pU ? EU = cU : aU = cU
            }
            return pU >= UU[EU] ? EU : aU
          }
        }], cU && QU(aU.prototype, cU), XU && QU(aU, XU), Object.defineProperty(aU, "prototype", {
          writable: !1
        }), aU;
        var aU, cU, XU
      }(EU.PureComponent);
    mU(ap, "displayName", "Brush"), mU(ap, "defaultProps", {
      height: 40,
      travellerWidth: 5,
      gap: 1,
      fill: "#fff",
      stroke: "#666",
      padding: {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
      },
      leaveTimeOut: 1e3,
      alwaysShowText: !1
    });
    var Ep = aU(10038),
      cp = aU(10124),
      Xp = aU(10141),
      dp = aU(10158),
      Hp = aU(10160),
      sp = aU(9297);

    function hp() {
      return hp = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, hp.apply(this, arguments)
    }

    function Dp(UU) {
      return Dp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, Dp(UU)
    }

    function vp(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function Ap(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? vp(Object(aU), !0).forEach((function(pU) {
          fp(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : vp(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function np(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function Mp(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, Wp(EU.key), EU)
      }
    }

    function Kp(UU, pU) {
      if (pU && ("object" === Dp(pU) || "function" === typeof pU)) return pU;
      if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
      return Vp(UU)
    }

    function Vp(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function bp() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (bp = function() {
        return !!UU
      })()
    }

    function Cp(UU) {
      return Cp = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, Cp(UU)
    }

    function rp(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
      UU.prototype = Object.create(pU && pU.prototype, {
        constructor: {
          value: UU,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), pU && Tp(UU, pU)
    }

    function Tp(UU, pU) {
      return Tp = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
        return UU.__proto__ = pU, UU
      }, Tp(UU, pU)
    }

    function fp(UU, pU, aU) {
      return (pU = Wp(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function Wp(UU) {
      var pU = qp(UU, "string");
      return "symbol" == Dp(pU) ? pU : pU + ""
    }

    function qp(UU, pU) {
      if ("object" != Dp(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != Dp(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var lp = function(UU) {
        var pU = UU.x,
          aU = UU.y,
          EU = UU.xAxis,
          cU = UU.yAxis,
          XU = (0, Hp.c)({
            x: EU.scale,
            y: cU.scale
          }),
          dU = XU.apply({
            x: pU,
            y: aU
          }, {
            bandAware: !0
          });
        return (0, dp.d)(UU, "discard") && !XU.isInRange(dU) ? null : dU
      },
      Rp = function(UU) {
        function pU() {
          return np(this, pU), UU = this, EU = arguments, aU = Cp(aU = pU), Kp(UU, bp() ? Reflect.construct(aU, EU || [], Cp(UU).constructor) : aU.apply(UU, EU));
          var UU, aU, EU
        }
        return rp(pU, UU), aU = pU, (cU = [{
          key: "render",
          value: function() {
            var UU = this.props,
              aU = UU.x,
              cU = UU.y,
              XU = UU.r,
              dU = UU.alwaysShow,
              HU = UU.clipPathId,
              sU = (0, IU.w)(aU),
              hU = (0, IU.w)(cU);
            if ((0, sp.e)(void 0 === dU, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !sU || !hU) return null;
            var DU = lp(this.props);
            if (!DU) return null;
            var vU = DU.x,
              AU = DU.y,
              nU = this.props,
              MU = nU.shape,
              KU = nU.className,
              bU = Ap(Ap({
                clipPath: (0, dp.d)(this.props, "hidden") ? "url(#".concat(HU, ")") : void 0
              }, (0, lU.c)(this.props, !0)), {}, {
                cx: vU,
                cy: AU
              });
            return EU.createElement(rU.e, {
              className: (0, VU.d)("recharts-reference-dot", KU)
            }, pU.renderDot(MU, bU), Xp.d.renderCallByParent(this.props, {
              x: vU - XU,
              y: AU - XU,
              width: 2 * XU,
              height: 2 * XU
            }))
          }
        }]) && Mp(aU.prototype, cU), XU && Mp(aU, XU), Object.defineProperty(aU, "prototype", {
          writable: !1
        }), aU;
        var aU, cU, XU
      }(EU.Component);
    fp(Rp, "displayName", "ReferenceDot"), fp(Rp, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), fp(Rp, "renderDot", (function(UU, pU) {
      return EU.isValidElement(UU) ? EU.cloneElement(UU, pU) : HU()(UU) ? UU(pU) : EU.createElement(WU.e, hp({}, pU, {
        cx: pU.cx,
        cy: pU.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var Fp = aU(10239);

    function Pp() {
      return Pp = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, Pp.apply(this, arguments)
    }

    function Ip(UU) {
      return Ip = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, Ip(UU)
    }

    function Zp(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function xp(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? Zp(Object(aU), !0).forEach((function(pU) {
          jp(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : Zp(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function zp(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function Bp(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, ep(EU.key), EU)
      }
    }

    function Yp(UU, pU) {
      if (pU && ("object" === Ip(pU) || "function" === typeof pU)) return pU;
      if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
      return Np(UU)
    }

    function Np(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function Lp() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (Lp = function() {
        return !!UU
      })()
    }

    function Gp(UU) {
      return Gp = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, Gp(UU)
    }

    function Sp(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
      UU.prototype = Object.create(pU && pU.prototype, {
        constructor: {
          value: UU,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), pU && ip(UU, pU)
    }

    function ip(UU, pU) {
      return ip = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
        return UU.__proto__ = pU, UU
      }, ip(UU, pU)
    }

    function jp(UU, pU, aU) {
      return (pU = ep(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function ep(UU) {
      var pU = Qp(UU, "string");
      return "symbol" == Ip(pU) ? pU : pU + ""
    }

    function Qp(UU, pU) {
      if ("object" != Ip(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != Ip(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var tp = function(UU, pU, aU, EU, cU) {
        var XU = cU.x1,
          dU = cU.x2,
          HU = cU.y1,
          sU = cU.y2,
          hU = cU.xAxis,
          DU = cU.yAxis;
        if (!hU || !DU) return null;
        var vU = (0, Hp.c)({
            x: hU.scale,
            y: DU.scale
          }),
          AU = {
            x: UU ? vU.x.apply(XU, {
              position: "start"
            }) : vU.x.rangeMin,
            y: aU ? vU.y.apply(HU, {
              position: "start"
            }) : vU.y.rangeMin
          },
          nU = {
            x: pU ? vU.x.apply(dU, {
              position: "end"
            }) : vU.x.rangeMax,
            y: EU ? vU.y.apply(sU, {
              position: "end"
            }) : vU.y.rangeMax
          };
        return !(0, dp.d)(cU, "discard") || vU.isInRange(AU) && vU.isInRange(nU) ? (0, Hp.j)(AU, nU) : null
      },
      Jp = function(UU) {
        function pU() {
          return zp(this, pU), UU = this, EU = arguments, aU = Gp(aU = pU), Yp(UU, Lp() ? Reflect.construct(aU, EU || [], Gp(UU).constructor) : aU.apply(UU, EU));
          var UU, aU, EU
        }
        return Sp(pU, UU), aU = pU, (cU = [{
          key: "render",
          value: function() {
            var UU = this.props,
              aU = UU.x1,
              cU = UU.x2,
              XU = UU.y1,
              dU = UU.y2,
              HU = UU.className,
              sU = UU.alwaysShow,
              hU = UU.clipPathId;
            (0, sp.e)(void 0 === sU, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
            var DU = (0, IU.w)(aU),
              vU = (0, IU.w)(cU),
              AU = (0, IU.w)(XU),
              nU = (0, IU.w)(dU),
              MU = this.props.shape;
            if (!DU && !vU && !AU && !nU && !MU) return null;
            var KU = tp(DU, vU, AU, nU, this.props);
            if (!KU && !MU) return null;
            var bU = (0, dp.d)(this.props, "hidden") ? "url(#".concat(hU, ")") : void 0;
            return EU.createElement(rU.e, {
              className: (0, VU.d)("recharts-reference-area", HU)
            }, pU.renderRect(MU, xp(xp({
              clipPath: bU
            }, (0, lU.c)(this.props, !0)), KU)), Xp.d.renderCallByParent(this.props, KU))
          }
        }]) && Bp(aU.prototype, cU), XU && Bp(aU, XU), Object.defineProperty(aU, "prototype", {
          writable: !1
        }), aU;
        var aU, cU, XU
      }(EU.Component);

    function yp(UU) {
      return mp(UU) || gp(UU) || op(UU) || kp()
    }

    function kp() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function op(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return wp(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? wp(UU, pU) : void 0
      }
    }

    function gp(UU) {
      if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
    }

    function mp(UU) {
      if (Array.isArray(UU)) return wp(UU)
    }

    function wp(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }
    jp(Jp, "displayName", "ReferenceArea"), jp(Jp, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), jp(Jp, "renderRect", (function(UU, pU) {
      return EU.isValidElement(UU) ? EU.cloneElement(UU, pU) : HU()(UU) ? UU(pU) : EU.createElement(qU.c, Pp({}, pU, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var Op = function(UU, pU, aU, EU, cU) {
        var XU = (0, lU.g)(UU, Fp.c),
          dU = (0, lU.g)(UU, Rp),
          HU = [].concat(yp(XU), yp(dU)),
          sU = (0, lU.g)(UU, Jp),
          hU = "".concat(EU, "Id"),
          DU = EU[0],
          vU = pU;
        if (HU.length && (vU = HU.reduce((function(UU, pU) {
            if (pU.props[hU] === aU && (0, dp.d)(pU.props, "extendDomain") && (0, IU.y)(pU.props[DU])) {
              var EU = pU.props[DU];
              return [Math.min(UU[0], EU), Math.max(UU[1], EU)]
            }
            return UU
          }), vU)), sU.length) {
          var AU = "".concat(DU, "1"),
            nU = "".concat(DU, "2");
          vU = sU.reduce((function(UU, pU) {
            if (pU.props[hU] === aU && (0, dp.d)(pU.props, "extendDomain") && (0, IU.y)(pU.props[AU]) && (0, IU.y)(pU.props[nU])) {
              var EU = pU.props[AU],
                cU = pU.props[nU];
              return [Math.min(UU[0], EU, cU), Math.max(UU[1], EU, cU)]
            }
            return UU
          }), vU)
        }
        return cU && cU.length && (vU = cU.reduce((function(UU, pU) {
          return (0, IU.y)(pU) ? [Math.min(UU[0], pU), Math.max(UU[1], pU)] : UU
        }), vU)), vU
      },
      Ua = aU(10150),
      pa = aU(9327),
      aa = aU(37),
      Ea = new(aU.n(aa)()),
      ca = "recharts.syncMouseEvents",
      Xa = aU(9336);

    function da(UU) {
      return da = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, da(UU)
    }

    function Ha(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function sa(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, Da(EU.key), EU)
      }
    }

    function ha(UU, pU, aU) {
      return (pU = Da(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function Da(UU) {
      var pU = va(UU, "string");
      return "symbol" == da(pU) ? pU : pU + ""
    }

    function va(UU, pU) {
      if ("object" != da(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != da(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var Aa = function() {
      return UU = function UU() {
        Ha(this, UU), ha(this, "activeIndex", 0), ha(this, "coordinateList", []), ha(this, "layout", "horizontal")
      }, (pU = [{
        key: "setDetails",
        value: function(UU) {
          var pU, aU = UU.coordinateList,
            EU = void 0 === aU ? null : aU,
            cU = UU.container,
            XU = void 0 === cU ? null : cU,
            dU = UU.layout,
            HU = void 0 === dU ? null : dU,
            sU = UU.offset,
            hU = void 0 === sU ? null : sU,
            DU = UU.mouseHandlerCallback,
            vU = void 0 === DU ? null : DU;
          this.coordinateList = null !== (pU = null !== EU && void 0 !== EU ? EU : this.coordinateList) && void 0 !== pU ? pU : [], this.container = null !== XU && void 0 !== XU ? XU : this.container, this.layout = null !== HU && void 0 !== HU ? HU : this.layout, this.offset = null !== hU && void 0 !== hU ? hU : this.offset, this.mouseHandlerCallback = null !== vU && void 0 !== vU ? vU : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(UU) {
          if (0 !== this.coordinateList.length) switch (UU.key) {
            case "ArrowRight":
              if ("horizontal" !== this.layout) return;
              this.activeIndex = Math.min(this.activeIndex + 1, this.coordinateList.length - 1), this.spoofMouse();
              break;
            case "ArrowLeft":
              if ("horizontal" !== this.layout) return;
              this.activeIndex = Math.max(this.activeIndex - 1, 0), this.spoofMouse()
          }
        }
      }, {
        key: "setIndex",
        value: function(UU) {
          this.activeIndex = UU
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var UU, pU;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var aU = this.container.getBoundingClientRect(),
              EU = aU.x,
              cU = aU.y,
              XU = aU.height,
              dU = this.coordinateList[this.activeIndex].coordinate,
              HU = (null === (UU = window) || void 0 === UU ? void 0 : UU.scrollX) || 0,
              sU = (null === (pU = window) || void 0 === pU ? void 0 : pU.scrollY) || 0,
              hU = EU + dU + HU,
              DU = cU + this.offset.top + XU / 2 + sU;
            this.mouseHandlerCallback({
              pageX: hU,
              pageY: DU
            })
          }
        }
      }]) && sa(UU.prototype, pU), aU && sa(UU, aU), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), UU;
      var UU, pU, aU
    }();

    function na(UU, pU, aU) {
      if ("number" === aU && !0 === pU && Array.isArray(UU)) {
        var EU = null === UU || void 0 === UU ? void 0 : UU[0],
          cU = null === UU || void 0 === UU ? void 0 : UU[1];
        if (EU && cU && (0, IU.y)(EU) && (0, IU.y)(cU)) return !0
      }
      return !1
    }
    var Ma = aU(10207),
      Ka = aU(10273);

    function Va(UU) {
      return Va = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, Va(UU)
    }
    var ba = ["x", "y", "top", "left", "width", "height", "className"];

    function Ca() {
      return Ca = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, Ca.apply(this, arguments)
    }

    function ra(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function Ta(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? ra(Object(aU), !0).forEach((function(pU) {
          fa(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : ra(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function fa(UU, pU, aU) {
      return (pU = Wa(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function Wa(UU) {
      var pU = qa(UU, "string");
      return "symbol" == Va(pU) ? pU : pU + ""
    }

    function qa(UU, pU) {
      if ("object" != Va(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != Va(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function la(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = Ra(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function Ra(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if (Object.prototype.hasOwnProperty.call(UU, EU)) {
          if (pU.indexOf(EU) >= 0) continue;
          aU[EU] = UU[EU]
        } return aU
    }
    var Fa = function(UU, pU, aU, EU, cU, XU) {
        return "M".concat(UU, ",").concat(cU, "v").concat(EU, "M").concat(XU, ",").concat(pU, "h").concat(aU)
      },
      Pa = function(UU) {
        var pU = UU.x,
          aU = void 0 === pU ? 0 : pU,
          cU = UU.y,
          XU = void 0 === cU ? 0 : cU,
          dU = UU.top,
          HU = void 0 === dU ? 0 : dU,
          sU = UU.left,
          hU = void 0 === sU ? 0 : sU,
          DU = UU.width,
          vU = void 0 === DU ? 0 : DU,
          AU = UU.height,
          nU = void 0 === AU ? 0 : AU,
          MU = UU.className,
          KU = Ta({
            x: aU,
            y: XU,
            top: HU,
            left: hU,
            width: vU,
            height: nU
          }, la(UU, ba));
        return (0, IU.y)(aU) && (0, IU.y)(XU) && (0, IU.y)(vU) && (0, IU.y)(nU) && (0, IU.y)(HU) && (0, IU.y)(hU) ? EU.createElement("path", Ca({}, (0, lU.c)(KU, !0), {
          className: (0, VU.d)("recharts-cross", MU),
          d: Fa(aU, XU, vU, nU, HU, hU)
        })) : null
      };

    function Ia(UU, pU, aU, EU) {
      var cU = EU / 2;
      return {
        stroke: "none",
        fill: "#ccc",
        x: "horizontal" === UU ? pU.x - cU : aU.left + .5,
        y: "horizontal" === UU ? aU.top + .5 : pU.y - cU,
        width: "horizontal" === UU ? EU : aU.width - 1,
        height: "horizontal" === UU ? aU.height - 1 : EU
      }
    }

    function Za(UU) {
      var pU = UU.cx,
        aU = UU.cy,
        EU = UU.radius,
        cU = UU.startAngle,
        XU = UU.endAngle;
      return {
        points: [(0, Ua.j)(pU, aU, EU, cU), (0, Ua.j)(pU, aU, EU, XU)],
        cx: pU,
        cy: aU,
        radius: EU,
        startAngle: cU,
        endAngle: XU
      }
    }
    var xa = aU(10230);

    function za(UU, pU, aU) {
      var EU, cU, XU, dU;
      if ("horizontal" === UU) XU = EU = pU.x, cU = aU.top, dU = aU.top + aU.height;
      else if ("vertical" === UU) dU = cU = pU.y, EU = aU.left, XU = aU.left + aU.width;
      else if (null != pU.cx && null != pU.cy) {
        if ("centric" !== UU) return Za(pU);
        var HU = pU.cx,
          sU = pU.cy,
          hU = pU.innerRadius,
          DU = pU.outerRadius,
          vU = pU.angle,
          AU = (0, Ua.j)(HU, sU, hU, vU),
          nU = (0, Ua.j)(HU, sU, DU, vU);
        EU = AU.x, cU = AU.y, XU = nU.x, dU = nU.y
      }
      return [{
        x: EU,
        y: cU
      }, {
        x: XU,
        y: dU
      }]
    }

    function Ba(UU) {
      return Ba = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, Ba(UU)
    }

    function ua(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function Ya(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? ua(Object(aU), !0).forEach((function(pU) {
          Na(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : ua(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function Na(UU, pU, aU) {
      return (pU = La(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function La(UU) {
      var pU = Ga(UU, "string");
      return "symbol" == Ba(pU) ? pU : pU + ""
    }

    function Ga(UU, pU) {
      if ("object" != Ba(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != Ba(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function Sa(UU) {
      var pU, aU, cU, XU = UU.element,
        dU = UU.tooltipEventType,
        HU = UU.isActive,
        sU = UU.activeCoordinate,
        hU = UU.activePayload,
        DU = UU.offset,
        vU = UU.activeTooltipIndex,
        AU = UU.tooltipAxisBandSize,
        nU = UU.layout,
        MU = UU.chartName,
        KU = null !== (pU = XU.props.cursor) && void 0 !== pU ? pU : null === (aU = XU.type.defaultProps) || void 0 === aU ? void 0 : aU.cursor;
      if (!XU || !KU || !HU || !sU || "ScatterChart" !== MU && "axis" !== dU) return null;
      var bU = Ka.c;
      if ("ScatterChart" === MU) cU = sU, bU = Pa;
      else if ("BarChart" === MU) cU = Ia(nU, sU, DU, AU), bU = qU.c;
      else if ("radial" === nU) {
        var CU = Za(sU),
          rU = CU.cx,
          TU = CU.cy,
          fU = CU.radius;
        cU = {
          cx: rU,
          cy: TU,
          startAngle: CU.startAngle,
          endAngle: CU.endAngle,
          innerRadius: fU,
          outerRadius: fU
        }, bU = xa.c
      } else cU = {
        points: za(nU, sU, DU)
      }, bU = Ka.c;
      var WU = Ya(Ya(Ya(Ya({
        stroke: "#ccc",
        pointerEvents: "none"
      }, DU), cU), (0, lU.c)(KU, !1)), {}, {
        payload: hU,
        payloadIndex: vU,
        className: (0, VU.d)("recharts-tooltip-cursor", KU.className)
      });
      return (0, EU.isValidElement)(KU) ? (0, EU.cloneElement)(KU, WU) : (0, EU.createElement)(bU, WU)
    }
    var ia = aU(10254),
      ja = ["item"],
      ea = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function Qa(UU) {
      return Qa = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, Qa(UU)
    }

    function ta() {
      return ta = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, ta.apply(this, arguments)
    }

    function Ja(UU, pU) {
      return oa(UU) || ka(UU, pU) || sE(UU, pU) || ya()
    }

    function ya() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function ka(UU, pU) {
      var aU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (null != aU) {
        var EU, cU, XU, dU, HU = [],
          sU = !0,
          hU = !1;
        try {
          if (XU = (aU = aU.call(UU)).next, 0 === pU) {
            if (Object(aU) !== aU) return;
            sU = !1
          } else
            for (; !(sU = (EU = XU.call(aU)).done) && (HU.push(EU.value), HU.length !== pU); sU = !0);
        } catch (UU) {
          hU = !0, cU = UU
        } finally {
          try {
            if (!sU && null != aU.return && (dU = aU.return(), Object(dU) !== dU)) return
          } finally {
            if (hU) throw cU
          }
        }
        return HU
      }
    }

    function oa(UU) {
      if (Array.isArray(UU)) return UU
    }

    function ga(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = ma(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function ma(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if (Object.prototype.hasOwnProperty.call(UU, EU)) {
          if (pU.indexOf(EU) >= 0) continue;
          aU[EU] = UU[EU]
        } return aU
    }

    function wa(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function Oa(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, KE(EU.key), EU)
      }
    }

    function UE(UU, pU) {
      if (pU && ("object" === Qa(pU) || "function" === typeof pU)) return pU;
      if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
      return pE(UU)
    }

    function pE(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function aE() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (aE = function() {
        return !!UU
      })()
    }

    function EE(UU) {
      return EE = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, EE(UU)
    }

    function cE(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
      UU.prototype = Object.create(pU && pU.prototype, {
        constructor: {
          value: UU,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), pU && XE(UU, pU)
    }

    function XE(UU, pU) {
      return XE = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
        return UU.__proto__ = pU, UU
      }, XE(UU, pU)
    }

    function dE(UU) {
      return DE(UU) || hE(UU) || sE(UU) || HE()
    }

    function HE() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function sE(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return vE(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? vE(UU, pU) : void 0
      }
    }

    function hE(UU) {
      if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
    }

    function DE(UU) {
      if (Array.isArray(UU)) return vE(UU)
    }

    function vE(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function AE(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function nE(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? AE(Object(aU), !0).forEach((function(pU) {
          ME(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : AE(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function ME(UU, pU, aU) {
      return (pU = KE(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function KE(UU) {
      var pU = VE(UU, "string");
      return "symbol" == Qa(pU) ? pU : pU + ""
    }

    function VE(UU, pU) {
      if ("object" != Qa(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != Qa(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var bE = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      CE = {
        width: "100%",
        height: "100%"
      },
      rE = {
        x: 0,
        y: 0
      };

    function TE(UU) {
      return UU
    }
    var fE = function(UU, pU) {
        return "horizontal" === pU ? UU.x : "vertical" === pU ? UU.y : "centric" === pU ? UU.angle : UU.radius
      },
      WE = function(UU, pU, aU, EU) {
        var cU = pU.find((function(UU) {
          return UU && UU.index === aU
        }));
        if (cU) {
          if ("horizontal" === UU) return {
            x: cU.coordinate,
            y: EU.y
          };
          if ("vertical" === UU) return {
            x: EU.x,
            y: cU.coordinate
          };
          if ("centric" === UU) {
            var XU = cU.coordinate,
              dU = EU.radius;
            return nE(nE(nE({}, EU), (0, Ua.j)(EU.cx, EU.cy, dU, XU)), {}, {
              angle: XU,
              radius: dU
            })
          }
          var HU = cU.coordinate,
            sU = EU.angle;
          return nE(nE(nE({}, EU), (0, Ua.j)(EU.cx, EU.cy, HU, sU)), {}, {
            angle: sU,
            radius: HU
          })
        }
        return rE
      },
      qE = function(UU, pU) {
        var aU = pU.graphicalItems,
          EU = pU.dataStartIndex,
          cU = pU.dataEndIndex,
          XU = (null !== aU && void 0 !== aU ? aU : []).reduce((function(UU, pU) {
            var aU = pU.props.data;
            return aU && aU.length ? [].concat(dE(UU), dE(aU)) : UU
          }), []);
        return XU.length > 0 ? XU : UU && UU.length && (0, IU.y)(EU) && (0, IU.y)(cU) ? UU.slice(EU, cU + 1) : []
      };

    function lE(UU) {
      return "number" === UU ? [0, "auto"] : void 0
    }
    var RE = function(UU, pU, aU, EU) {
        var cU = UU.graphicalItems,
          XU = UU.tooltipAxis,
          dU = qE(pU, UU);
        return aU < 0 || !cU || !cU.length || aU >= dU.length ? null : cU.reduce((function(cU, HU) {
          var sU, hU, DU = null !== (sU = HU.props.data) && void 0 !== sU ? sU : pU;
          if (DU && UU.dataStartIndex + UU.dataEndIndex !== 0 && UU.dataEndIndex - UU.dataStartIndex >= aU && (DU = DU.slice(UU.dataStartIndex, UU.dataEndIndex + 1)), XU.dataKey && !XU.allowDuplicatedCategory) {
            var vU = void 0 === DU ? dU : DU;
            hU = (0, IU.h)(vU, XU.dataKey, EU)
          } else hU = DU && DU[aU] || dU[aU];
          return hU ? [].concat(dE(cU), [(0, PU.gb)(HU, hU)]) : cU
        }), [])
      },
      FE = function(UU, pU, aU, EU) {
        var cU = EU || {
            x: UU.chartX,
            y: UU.chartY
          },
          XU = fE(cU, aU),
          dU = UU.orderedTooltipTicks,
          HU = UU.tooltipAxis,
          sU = UU.tooltipTicks,
          hU = (0, PU.g)(XU, dU, sU, HU);
        if (hU >= 0 && sU) {
          var DU = sU[hU] && sU[hU].value;
          return {
            activeTooltipIndex: hU,
            activeLabel: DU,
            activePayload: RE(UU, pU, hU, DU),
            activeCoordinate: WE(aU, dU, hU, cU)
          }
        }
        return null
      },
      PE = function(UU, pU) {
        var aU = pU.axes,
          EU = pU.graphicalItems,
          cU = pU.axisType,
          dU = pU.axisIdKey,
          HU = pU.stackGroups,
          sU = pU.dataStartIndex,
          DU = pU.dataEndIndex,
          vU = UU.layout,
          AU = UU.children,
          nU = UU.stackOffset,
          MU = (0, PU.kb)(vU, cU);
        return aU.reduce((function(pU, aU) {
          var KU, VU = void 0 !== aU.type.defaultProps ? nE(nE({}, aU.type.defaultProps), aU.props) : aU.props,
            bU = VU.type,
            CU = VU.dataKey,
            rU = VU.allowDataOverflow,
            TU = VU.allowDuplicatedCategory,
            fU = VU.scale,
            WU = VU.ticks,
            qU = VU.includeHidden,
            lU = VU[dU];
          if (pU[lU]) return pU;
          var RU, FU, ZU, xU = qE(UU.data, {
              graphicalItems: EU.filter((function(UU) {
                var pU;
                return (dU in UU.props ? UU.props[dU] : null === (pU = UU.type.defaultProps) || void 0 === pU ? void 0 : pU[dU]) === lU
              })),
              dataStartIndex: sU,
              dataEndIndex: DU
            }),
            zU = xU.length;
          na(VU.domain, rU, bU) && (RU = (0, PU.vb)(VU.domain, null, rU), !MU || "number" !== bU && "auto" === fU || (ZU = (0, PU.M)(xU, CU, "category")));
          var BU = lE(bU);
          if (!RU || 0 === RU.length) {
            var uU, YU = null !== (uU = VU.domain) && void 0 !== uU ? uU : BU;
            if (CU) {
              if (RU = (0, PU.M)(xU, CU, bU), "category" === bU && MU) {
                var NU = (0, IU.o)(RU);
                TU && NU ? (FU = RU, RU = hU()(0, zU)) : TU || (RU = (0, PU.ob)(YU, RU, aU).reduce((function(UU, pU) {
                  return UU.indexOf(pU) >= 0 ? UU : [].concat(dE(UU), [pU])
                }), []))
              } else if ("category" === bU) RU = TU ? RU.filter((function(UU) {
                return "" !== UU && !XU()(UU)
              })) : (0, PU.ob)(YU, RU, aU).reduce((function(UU, pU) {
                return UU.indexOf(pU) >= 0 || "" === pU || XU()(pU) ? UU : [].concat(dE(UU), [pU])
              }), []);
              else if ("number" === bU) {
                var LU = (0, PU.rb)(xU, EU.filter((function(UU) {
                  var pU, aU, EU = dU in UU.props ? UU.props[dU] : null === (pU = UU.type.defaultProps) || void 0 === pU ? void 0 : pU[dU],
                    cU = "hide" in UU.props ? UU.props.hide : null === (aU = UU.type.defaultProps) || void 0 === aU ? void 0 : aU.hide;
                  return EU === lU && (qU || !cU)
                })), CU, cU, vU);
                LU && (RU = LU)
              }!MU || "number" !== bU && "auto" === fU || (ZU = (0, PU.M)(xU, CU, "category"))
            } else RU = MU ? hU()(0, zU) : HU && HU[lU] && HU[lU].hasStack && "number" === bU ? "expand" === nU ? [0, 1] : (0, PU.S)(HU[lU].stackGroups, sU, DU) : (0, PU.P)(xU, EU.filter((function(UU) {
              var pU = dU in UU.props ? UU.props[dU] : UU.type.defaultProps[dU],
                aU = "hide" in UU.props ? UU.props.hide : UU.type.defaultProps.hide;
              return pU === lU && (qU || !aU)
            })), bU, vU, !0);
            if ("number" === bU) RU = Op(AU, RU, lU, cU, WU), YU && (RU = (0, PU.vb)(YU, RU, rU));
            else if ("category" === bU && YU) {
              var GU = YU;
              RU.every((function(UU) {
                return GU.indexOf(UU) >= 0
              })) && (RU = GU)
            }
          }
          return nE(nE({}, pU), {}, ME({}, lU, nE(nE({}, VU), {}, {
            axisType: cU,
            domain: RU,
            categoricalDomain: ZU,
            duplicateDomain: FU,
            originalDomain: null !== (KU = VU.domain) && void 0 !== KU ? KU : BU,
            isCategorical: MU,
            layout: vU
          })))
        }), {})
      },
      IE = function(UU, pU) {
        var aU = pU.graphicalItems,
          EU = pU.Axis,
          cU = pU.axisType,
          XU = pU.axisIdKey,
          dU = pU.stackGroups,
          HU = pU.dataStartIndex,
          sU = pU.dataEndIndex,
          DU = UU.layout,
          AU = UU.children,
          nU = qE(UU.data, {
            graphicalItems: aU,
            dataStartIndex: HU,
            dataEndIndex: sU
          }),
          MU = nU.length,
          KU = (0, PU.kb)(DU, cU),
          VU = -1;
        return aU.reduce((function(UU, pU) {
          var bU, CU = (void 0 !== pU.type.defaultProps ? nE(nE({}, pU.type.defaultProps), pU.props) : pU.props)[XU],
            rU = lE("number");
          return UU[CU] ? UU : (VU++, KU ? bU = hU()(0, MU) : dU && dU[CU] && dU[CU].hasStack ? (bU = (0, PU.S)(dU[CU].stackGroups, HU, sU), bU = Op(AU, bU, CU, cU)) : (bU = (0, PU.vb)(rU, (0, PU.P)(nU, aU.filter((function(UU) {
            var pU, aU, EU = XU in UU.props ? UU.props[XU] : null === (pU = UU.type.defaultProps) || void 0 === pU ? void 0 : pU[XU],
              cU = "hide" in UU.props ? UU.props.hide : null === (aU = UU.type.defaultProps) || void 0 === aU ? void 0 : aU.hide;
            return EU === CU && !cU
          })), "number", DU), EU.defaultProps.allowDataOverflow), bU = Op(AU, bU, CU, cU)), nE(nE({}, UU), {}, ME({}, CU, nE(nE({
            axisType: cU
          }, EU.defaultProps), {}, {
            hide: !0,
            orientation: vU()(bE, "".concat(cU, ".").concat(VU % 2), null),
            domain: bU,
            originalDomain: rU,
            isCategorical: KU,
            layout: DU
          }))))
        }), {})
      },
      ZE = function(UU, pU) {
        var aU = pU.axisType,
          EU = void 0 === aU ? "xAxis" : aU,
          cU = pU.AxisComp,
          XU = pU.graphicalItems,
          dU = pU.stackGroups,
          HU = pU.dataStartIndex,
          sU = pU.dataEndIndex,
          hU = UU.children,
          DU = "".concat(EU, "Id"),
          vU = (0, lU.g)(hU, cU),
          AU = {};
        return vU && vU.length ? AU = PE(UU, {
          axes: vU,
          graphicalItems: XU,
          axisType: EU,
          axisIdKey: DU,
          stackGroups: dU,
          dataStartIndex: HU,
          dataEndIndex: sU
        }) : XU && XU.length && (AU = IE(UU, {
          Axis: cU,
          graphicalItems: XU,
          axisType: EU,
          axisIdKey: DU,
          stackGroups: dU,
          dataStartIndex: HU,
          dataEndIndex: sU
        })), AU
      },
      xE = function(UU) {
        var pU = (0, IU.i)(UU),
          aU = (0, PU.cb)(pU, !1, !0);
        return {
          tooltipTicks: aU,
          orderedTooltipTicks: nU()(aU, (function(UU) {
            return UU.coordinate
          })),
          tooltipAxis: pU,
          tooltipAxisBandSize: (0, PU.r)(pU, aU)
        }
      },
      zE = function(UU) {
        var pU = UU.children,
          aU = UU.defaultShowTooltip,
          EU = (0, lU.i)(pU, ap),
          cU = 0,
          XU = 0;
        return UU.data && 0 !== UU.data.length && (XU = UU.data.length - 1), EU && EU.props && (EU.props.startIndex >= 0 && (cU = EU.props.startIndex), EU.props.endIndex >= 0 && (XU = EU.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: cU,
          dataEndIndex: XU,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(aU)
        }
      },
      BE = function(UU) {
        return !(!UU || !UU.length) && UU.some((function(UU) {
          var pU = (0, lU.l)(UU && UU.type);
          return pU && pU.indexOf("Bar") >= 0
        }))
      },
      uE = function(UU) {
        return "horizontal" === UU ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === UU ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === UU ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      YE = function(UU, pU) {
        var aU = UU.props,
          EU = UU.graphicalItems,
          cU = UU.xAxisMap,
          XU = void 0 === cU ? {} : cU,
          dU = UU.yAxisMap,
          HU = void 0 === dU ? {} : dU,
          sU = aU.width,
          hU = aU.height,
          DU = aU.children,
          AU = aU.margin || {},
          nU = (0, lU.i)(DU, ap),
          MU = (0, lU.i)(DU, fU.b),
          KU = Object.keys(HU).reduce((function(UU, pU) {
            var aU = HU[pU],
              EU = aU.orientation;
            return aU.mirror || aU.hide ? UU : nE(nE({}, UU), {}, ME({}, EU, UU[EU] + aU.width))
          }), {
            left: AU.left || 0,
            right: AU.right || 0
          }),
          VU = Object.keys(XU).reduce((function(UU, pU) {
            var aU = XU[pU],
              EU = aU.orientation;
            return aU.mirror || aU.hide ? UU : nE(nE({}, UU), {}, ME({}, EU, vU()(UU, "".concat(EU)) + aU.height))
          }), {
            top: AU.top || 0,
            bottom: AU.bottom || 0
          }),
          bU = nE(nE({}, VU), KU),
          CU = bU.bottom;
        nU && (bU.bottom += nU.props.height || ap.defaultProps.height), MU && pU && (bU = (0, PU.d)(bU, EU, aU, pU));
        var rU = sU - bU.left - bU.right,
          TU = hU - bU.top - bU.bottom;
        return nE(nE({
          brushBottom: CU
        }, bU), {}, {
          width: Math.max(rU, 0),
          height: Math.max(TU, 0)
        })
      },
      NE = function(UU, pU) {
        return "xAxis" === pU ? UU[pU].width : "yAxis" === pU ? UU[pU].height : void 0
      },
      LE = function(UU) {
        var pU = UU.chartName,
          aU = UU.GraphicalChild,
          cU = UU.defaultTooltipEventType,
          dU = void 0 === cU ? "axis" : cU,
          sU = UU.validateTooltipEventTypes,
          hU = void 0 === sU ? ["axis"] : sU,
          DU = UU.axisComponents,
          AU = UU.legendContent,
          nU = UU.formatAxisMap,
          MU = UU.defaultProps,
          fU = function(UU, pU) {
            var aU = pU.graphicalItems,
              EU = pU.stackGroups,
              cU = pU.offset,
              dU = pU.updateId,
              HU = pU.dataStartIndex,
              sU = pU.dataEndIndex,
              hU = UU.barSize,
              vU = UU.layout,
              AU = UU.barGap,
              nU = UU.barCategoryGap,
              MU = UU.maxBarSize,
              KU = uE(vU),
              VU = KU.numericAxisName,
              CU = KU.cateAxisName,
              rU = BE(aU),
              TU = [];
            return aU.forEach((function(aU, KU) {
              var fU = qE(UU.data, {
                  graphicalItems: [aU],
                  dataStartIndex: HU,
                  dataEndIndex: sU
                }),
                WU = void 0 !== aU.type.defaultProps ? nE(nE({}, aU.type.defaultProps), aU.props) : aU.props,
                qU = WU.dataKey,
                RU = WU.maxBarSize,
                FU = WU["".concat(VU, "Id")],
                IU = WU["".concat(CU, "Id")],
                ZU = DU.reduce((function(UU, aU) {
                  var EU = pU["".concat(aU.axisType, "Map")],
                    cU = WU["".concat(aU.axisType, "Id")];
                  EU && EU[cU] || "zAxis" === aU.axisType || (0, bU.d)(!1);
                  var XU = EU[cU];
                  return nE(nE({}, UU), {}, ME(ME({}, aU.axisType, XU), "".concat(aU.axisType, "Ticks"), (0, PU.cb)(XU)))
                }), {}),
                xU = ZU[CU],
                zU = ZU["".concat(CU, "Ticks")],
                BU = EU && EU[FU] && EU[FU].hasStack && (0, PU.bb)(aU, EU[FU].stackGroups),
                uU = (0, lU.l)(aU.type).indexOf("Bar") >= 0,
                YU = (0, PU.r)(xU, zU),
                NU = [],
                LU = rU && (0, PU.v)({
                  barSize: hU,
                  stackGroups: EU,
                  totalSize: NE(ZU, CU)
                });
              if (uU) {
                var GU, SU, iU = XU()(RU) ? MU : RU,
                  jU = null !== (GU = null !== (SU = (0, PU.r)(xU, zU, !0)) && void 0 !== SU ? SU : iU) && void 0 !== GU ? GU : 0;
                NU = (0, PU.t)({
                  barGap: AU,
                  barCategoryGap: nU,
                  bandSize: jU !== YU ? jU : YU,
                  sizeList: LU[IU],
                  maxBarSize: iU
                }), jU !== YU && (NU = NU.map((function(UU) {
                  return nE(nE({}, UU), {}, {
                    position: nE(nE({}, UU.position), {}, {
                      offset: UU.position.offset - jU / 2
                    })
                  })
                })))
              }
              var eU = aU && aU.type && aU.type.getComposedData;
              eU && TU.push({
                props: nE(nE({}, eU(nE(nE({}, ZU), {}, {
                  displayedData: fU,
                  props: UU,
                  dataKey: qU,
                  item: aU,
                  bandSize: YU,
                  barPosition: NU,
                  offset: cU,
                  stackedData: BU,
                  layout: vU,
                  dataStartIndex: HU,
                  dataEndIndex: sU
                }))), {}, ME(ME(ME({
                  key: aU.key || "item-".concat(KU)
                }, VU, ZU[VU]), CU, ZU[CU]), "animationId", dU)),
                childIndex: (0, lU.x)(aU, UU.children),
                item: aU
              })
            })), TU
          },
          RU = function(UU, EU) {
            var cU = UU.props,
              XU = UU.dataStartIndex,
              dU = UU.dataEndIndex,
              HU = UU.updateId;
            if (!(0, lU.B)({
                props: cU
              })) return null;
            var sU = cU.children,
              hU = cU.layout,
              vU = cU.stackOffset,
              AU = cU.data,
              MU = cU.reverseStackOrder,
              KU = uE(hU),
              VU = KU.numericAxisName,
              bU = KU.cateAxisName,
              CU = (0, lU.g)(sU, aU),
              rU = (0, PU._)(AU, CU, "".concat(VU, "Id"), "".concat(bU, "Id"), vU, MU),
              TU = DU.reduce((function(UU, pU) {
                var aU = "".concat(pU.axisType, "Map");
                return nE(nE({}, UU), {}, ME({}, aU, ZE(cU, nE(nE({}, pU), {}, {
                  graphicalItems: CU,
                  stackGroups: pU.axisType === VU && rU,
                  dataStartIndex: XU,
                  dataEndIndex: dU
                }))))
              }), {}),
              WU = YE(nE(nE({}, TU), {}, {
                props: cU,
                graphicalItems: CU
              }), null === EU || void 0 === EU ? void 0 : EU.legendBBox);
            Object.keys(TU).forEach((function(UU) {
              TU[UU] = nU(cU, TU[UU], WU, UU.replace("Map", ""), pU)
            }));
            var qU = TU["".concat(bU, "Map")],
              RU = xE(qU),
              FU = fU(cU, nE(nE({}, TU), {}, {
                dataStartIndex: XU,
                dataEndIndex: dU,
                updateId: HU,
                graphicalItems: CU,
                stackGroups: rU,
                offset: WU
              }));
            return nE(nE({
              formattedGraphicalItems: FU,
              graphicalItems: CU,
              offset: WU,
              stackGroups: rU
            }, RU), TU)
          },
          FU = function(UU) {
            function aU(UU) {
              var cU, dU, sU, hU, DU, nU;
              return wa(this, aU), hU = this, nU = [UU], DU = EE(DU = aU), ME(sU = UE(hU, aE() ? Reflect.construct(DU, nU || [], EE(hU).constructor) : DU.apply(hU, nU)), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), ME(sU, "accessibilityManager", new Aa), ME(sU, "handleLegendBBoxUpdate", (function(UU) {
                if (UU) {
                  var pU = sU.state,
                    aU = pU.dataStartIndex,
                    EU = pU.dataEndIndex,
                    cU = pU.updateId;
                  sU.setState(nE({
                    legendBBox: UU
                  }, RU({
                    props: sU.props,
                    dataStartIndex: aU,
                    dataEndIndex: EU,
                    updateId: cU
                  }, nE(nE({}, sU.state), {}, {
                    legendBBox: UU
                  }))))
                }
              })), ME(sU, "handleReceiveSyncEvent", (function(UU, pU, aU) {
                if (sU.props.syncId === UU) {
                  if (aU === sU.eventEmitterSymbol && "function" !== typeof sU.props.syncMethod) return;
                  sU.applySyncEvent(pU)
                }
              })), ME(sU, "handleBrushChange", (function(UU) {
                var pU = UU.startIndex,
                  aU = UU.endIndex;
                if (pU !== sU.state.dataStartIndex || aU !== sU.state.dataEndIndex) {
                  var EU = sU.state.updateId;
                  sU.setState((function() {
                    return nE({
                      dataStartIndex: pU,
                      dataEndIndex: aU
                    }, RU({
                      props: sU.props,
                      dataStartIndex: pU,
                      dataEndIndex: aU,
                      updateId: EU
                    }, sU.state))
                  })), sU.triggerSyncEvent({
                    dataStartIndex: pU,
                    dataEndIndex: aU
                  })
                }
              })), ME(sU, "handleMouseEnter", (function(UU) {
                var pU = sU.getMouseInfo(UU);
                if (pU) {
                  var aU = nE(nE({}, pU), {}, {
                    isTooltipActive: !0
                  });
                  sU.setState(aU), sU.triggerSyncEvent(aU);
                  var EU = sU.props.onMouseEnter;
                  HU()(EU) && EU(aU, UU)
                }
              })), ME(sU, "triggeredAfterMouseMove", (function(UU) {
                var pU = sU.getMouseInfo(UU),
                  aU = pU ? nE(nE({}, pU), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                sU.setState(aU), sU.triggerSyncEvent(aU);
                var EU = sU.props.onMouseMove;
                HU()(EU) && EU(aU, UU)
              })), ME(sU, "handleItemMouseEnter", (function(UU) {
                sU.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: UU,
                    activePayload: UU.tooltipPayload,
                    activeCoordinate: UU.tooltipPosition || {
                      x: UU.cx,
                      y: UU.cy
                    }
                  }
                }))
              })), ME(sU, "handleItemMouseLeave", (function() {
                sU.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), ME(sU, "handleMouseMove", (function(UU) {
                UU.persist(), sU.throttleTriggeredAfterMouseMove(UU)
              })), ME(sU, "handleMouseLeave", (function(UU) {
                sU.throttleTriggeredAfterMouseMove.cancel();
                var pU = {
                  isTooltipActive: !1
                };
                sU.setState(pU), sU.triggerSyncEvent(pU);
                var aU = sU.props.onMouseLeave;
                HU()(aU) && aU(pU, UU)
              })), ME(sU, "handleOuterEvent", (function(UU) {
                var pU, aU = (0, lU.m)(UU),
                  EU = vU()(sU.props, "".concat(aU));
                aU && HU()(EU) && EU(null !== (pU = /.*touch.*/i.test(aU) ? sU.getMouseInfo(UU.changedTouches[0]) : sU.getMouseInfo(UU)) && void 0 !== pU ? pU : {}, UU)
              })), ME(sU, "handleClick", (function(UU) {
                var pU = sU.getMouseInfo(UU);
                if (pU) {
                  var aU = nE(nE({}, pU), {}, {
                    isTooltipActive: !0
                  });
                  sU.setState(aU), sU.triggerSyncEvent(aU);
                  var EU = sU.props.onClick;
                  HU()(EU) && EU(aU, UU)
                }
              })), ME(sU, "handleMouseDown", (function(UU) {
                var pU = sU.props.onMouseDown;
                HU()(pU) && pU(sU.getMouseInfo(UU), UU)
              })), ME(sU, "handleMouseUp", (function(UU) {
                var pU = sU.props.onMouseUp;
                HU()(pU) && pU(sU.getMouseInfo(UU), UU)
              })), ME(sU, "handleTouchMove", (function(UU) {
                null != UU.changedTouches && UU.changedTouches.length > 0 && sU.throttleTriggeredAfterMouseMove(UU.changedTouches[0])
              })), ME(sU, "handleTouchStart", (function(UU) {
                null != UU.changedTouches && UU.changedTouches.length > 0 && sU.handleMouseDown(UU.changedTouches[0])
              })), ME(sU, "handleTouchEnd", (function(UU) {
                null != UU.changedTouches && UU.changedTouches.length > 0 && sU.handleMouseUp(UU.changedTouches[0])
              })), ME(sU, "handleDoubleClick", (function(UU) {
                var pU = sU.props.onDoubleClick;
                HU()(pU) && pU(sU.getMouseInfo(UU), UU)
              })), ME(sU, "handleContextMenu", (function(UU) {
                var pU = sU.props.onContextMenu;
                HU()(pU) && pU(sU.getMouseInfo(UU), UU)
              })), ME(sU, "triggerSyncEvent", (function(UU) {
                void 0 !== sU.props.syncId && Ea.emit(ca, sU.props.syncId, UU, sU.eventEmitterSymbol)
              })), ME(sU, "applySyncEvent", (function(UU) {
                var pU = sU.props,
                  aU = pU.layout,
                  EU = pU.syncMethod,
                  cU = sU.state.updateId,
                  XU = UU.dataStartIndex,
                  dU = UU.dataEndIndex;
                if (void 0 !== UU.dataStartIndex || void 0 !== UU.dataEndIndex) sU.setState(nE({
                  dataStartIndex: XU,
                  dataEndIndex: dU
                }, RU({
                  props: sU.props,
                  dataStartIndex: XU,
                  dataEndIndex: dU,
                  updateId: cU
                }, sU.state)));
                else if (void 0 !== UU.activeTooltipIndex) {
                  var HU = UU.chartX,
                    hU = UU.chartY,
                    DU = UU.activeTooltipIndex,
                    vU = sU.state,
                    AU = vU.offset,
                    nU = vU.tooltipTicks;
                  if (!AU) return;
                  if ("function" === typeof EU) DU = EU(nU, UU);
                  else if ("value" === EU) {
                    DU = -1;
                    for (var MU = 0; MU < nU.length; MU++)
                      if (nU[MU].value === UU.activeLabel) {
                        DU = MU;
                        break
                      }
                  }
                  var KU = nE(nE({}, AU), {}, {
                      x: AU.left,
                      y: AU.top
                    }),
                    VU = Math.min(HU, KU.x + KU.width),
                    bU = Math.min(hU, KU.y + KU.height),
                    CU = nU[DU] && nU[DU].value,
                    rU = RE(sU.state, sU.props.data, DU),
                    TU = nU[DU] ? {
                      x: "horizontal" === aU ? nU[DU].coordinate : VU,
                      y: "horizontal" === aU ? bU : nU[DU].coordinate
                    } : rE;
                  sU.setState(nE(nE({}, UU), {}, {
                    activeLabel: CU,
                    activeCoordinate: TU,
                    activePayload: rU,
                    activeTooltipIndex: DU
                  }))
                } else sU.setState(UU)
              })), ME(sU, "renderCursor", (function(UU) {
                var aU, cU = sU.state,
                  XU = cU.isTooltipActive,
                  dU = cU.activeCoordinate,
                  HU = cU.activePayload,
                  hU = cU.offset,
                  DU = cU.activeTooltipIndex,
                  vU = cU.tooltipAxisBandSize,
                  AU = sU.getTooltipEventType(),
                  nU = null !== (aU = UU.props.active) && void 0 !== aU ? aU : XU,
                  MU = sU.props.layout,
                  KU = UU.key || "_recharts-cursor";
                return EU.createElement(Sa, {
                  key: KU,
                  activeCoordinate: dU,
                  activePayload: HU,
                  activeTooltipIndex: DU,
                  chartName: pU,
                  element: UU,
                  isActive: nU,
                  layout: MU,
                  offset: hU,
                  tooltipAxisBandSize: vU,
                  tooltipEventType: AU
                })
              })), ME(sU, "renderPolarAxis", (function(UU, pU, aU) {
                var cU = vU()(UU, "type.axisType"),
                  XU = vU()(sU.state, "".concat(cU, "Map")),
                  dU = UU.type.defaultProps,
                  HU = void 0 !== dU ? nE(nE({}, dU), UU.props) : UU.props,
                  hU = XU && XU[HU["".concat(cU, "Id")]];
                return (0, EU.cloneElement)(UU, nE(nE({}, hU), {}, {
                  className: (0, VU.d)(cU, hU.className),
                  key: UU.key || "".concat(pU, "-").concat(aU),
                  ticks: (0, PU.cb)(hU, !0)
                }))
              })), ME(sU, "renderPolarGrid", (function(UU) {
                var pU = UU.props,
                  aU = pU.radialLines,
                  cU = pU.polarAngles,
                  XU = pU.polarRadius,
                  dU = sU.state,
                  HU = dU.radiusAxisMap,
                  hU = dU.angleAxisMap,
                  DU = (0, IU.i)(HU),
                  vU = (0, IU.i)(hU),
                  AU = vU.cx,
                  nU = vU.cy,
                  MU = vU.innerRadius,
                  KU = vU.outerRadius;
                return (0, EU.cloneElement)(UU, {
                  polarAngles: Array.isArray(cU) ? cU : (0, PU.cb)(vU, !0).map((function(UU) {
                    return UU.coordinate
                  })),
                  polarRadius: Array.isArray(XU) ? XU : (0, PU.cb)(DU, !0).map((function(UU) {
                    return UU.coordinate
                  })),
                  cx: AU,
                  cy: nU,
                  innerRadius: MU,
                  outerRadius: KU,
                  key: UU.key || "polar-grid",
                  radialLines: aU
                })
              })), ME(sU, "renderLegend", (function() {
                var UU = sU.state.formattedGraphicalItems,
                  pU = sU.props,
                  aU = pU.children,
                  cU = pU.width,
                  XU = pU.height,
                  dU = sU.props.margin || {},
                  HU = cU - (dU.left || 0) - (dU.right || 0),
                  hU = (0, cp.b)({
                    children: aU,
                    formattedGraphicalItems: UU,
                    legendWidth: HU,
                    legendContent: AU
                  });
                if (!hU) return null;
                var DU = hU.item,
                  vU = ga(hU, ja);
                return (0, EU.cloneElement)(DU, nE(nE({}, vU), {}, {
                  chartWidth: cU,
                  chartHeight: XU,
                  margin: dU,
                  onBBoxUpdate: sU.handleLegendBBoxUpdate
                }))
              })), ME(sU, "renderTooltip", (function() {
                var UU, pU = sU.props,
                  aU = pU.children,
                  cU = pU.accessibilityLayer,
                  XU = (0, lU.i)(aU, TU.c);
                if (!XU) return null;
                var dU = sU.state,
                  HU = dU.isTooltipActive,
                  hU = dU.activeCoordinate,
                  DU = dU.activePayload,
                  vU = dU.activeLabel,
                  AU = dU.offset,
                  nU = null !== (UU = XU.props.active) && void 0 !== UU ? UU : HU;
                return (0, EU.cloneElement)(XU, {
                  viewBox: nE(nE({}, AU), {}, {
                    x: AU.left,
                    y: AU.top
                  }),
                  active: nU,
                  label: vU,
                  payload: nU ? DU : [],
                  coordinate: hU,
                  accessibilityLayer: cU
                })
              })), ME(sU, "renderBrush", (function(UU) {
                var pU = sU.props,
                  aU = pU.margin,
                  cU = pU.data,
                  XU = sU.state,
                  dU = XU.offset,
                  HU = XU.dataStartIndex,
                  hU = XU.dataEndIndex,
                  DU = XU.updateId;
                return (0, EU.cloneElement)(UU, {
                  key: UU.key || "_recharts-brush",
                  onChange: (0, PU.l)(sU.handleBrushChange, UU.props.onChange),
                  data: cU,
                  x: (0, IU.y)(UU.props.x) ? UU.props.x : dU.left,
                  y: (0, IU.y)(UU.props.y) ? UU.props.y : dU.top + dU.height + dU.brushBottom - (aU.bottom || 0),
                  width: (0, IU.y)(UU.props.width) ? UU.props.width : dU.width,
                  startIndex: HU,
                  endIndex: hU,
                  updateId: "brush-".concat(DU)
                })
              })), ME(sU, "renderReferenceElement", (function(UU, pU, aU) {
                if (!UU) return null;
                var cU = sU.clipPathId,
                  XU = sU.state,
                  dU = XU.xAxisMap,
                  HU = XU.yAxisMap,
                  hU = XU.offset,
                  DU = UU.type.defaultProps || {},
                  vU = UU.props,
                  AU = vU.xAxisId,
                  nU = void 0 === AU ? DU.xAxisId : AU,
                  MU = vU.yAxisId,
                  KU = void 0 === MU ? DU.yAxisId : MU;
                return (0, EU.cloneElement)(UU, {
                  key: UU.key || "".concat(pU, "-").concat(aU),
                  xAxis: dU[nU],
                  yAxis: HU[KU],
                  viewBox: {
                    x: hU.left,
                    y: hU.top,
                    width: hU.width,
                    height: hU.height
                  },
                  clipPathId: cU
                })
              })), ME(sU, "renderActivePoints", (function(UU) {
                var pU = UU.item,
                  EU = UU.activePoint,
                  cU = UU.basePoint,
                  XU = UU.childIndex,
                  dU = UU.isRange,
                  HU = [],
                  sU = pU.props.key,
                  hU = void 0 !== pU.item.type.defaultProps ? nE(nE({}, pU.item.type.defaultProps), pU.item.props) : pU.item.props,
                  DU = hU.activeDot,
                  vU = nE(nE({
                    index: XU,
                    dataKey: hU.dataKey,
                    cx: EU.x,
                    cy: EU.y,
                    r: 4,
                    fill: (0, PU.W)(pU.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: EU.payload,
                    value: EU.value
                  }, (0, lU.c)(DU, !1)), (0, Xa.o)(DU));
                return HU.push(aU.renderActiveDot(DU, vU, "".concat(sU, "-activePoint-").concat(XU))), cU ? HU.push(aU.renderActiveDot(DU, nE(nE({}, vU), {}, {
                  cx: cU.x,
                  cy: cU.y
                }), "".concat(sU, "-basePoint-").concat(XU))) : dU && HU.push(null), HU
              })), ME(sU, "renderGraphicChild", (function(UU, pU, aU) {
                var cU = sU.filterFormatItem(UU, pU, aU);
                if (!cU) return null;
                var dU = sU.getTooltipEventType(),
                  HU = sU.state,
                  hU = HU.isTooltipActive,
                  DU = HU.tooltipAxis,
                  vU = HU.activeTooltipIndex,
                  AU = HU.activeLabel,
                  nU = sU.props.children,
                  MU = (0, lU.i)(nU, TU.c),
                  KU = cU.props,
                  VU = KU.points,
                  bU = KU.isRange,
                  CU = KU.baseLine,
                  rU = void 0 !== cU.item.type.defaultProps ? nE(nE({}, cU.item.type.defaultProps), cU.item.props) : cU.item.props,
                  fU = rU.activeDot,
                  WU = rU.hide,
                  qU = rU.activeBar,
                  RU = rU.activeShape,
                  FU = Boolean(!WU && hU && MU && (fU || qU || RU)),
                  ZU = {};
                "axis" !== dU && MU && "click" === MU.props.trigger ? ZU = {
                  onClick: (0, PU.l)(sU.handleItemMouseEnter, UU.props.onClick)
                } : "axis" !== dU && (ZU = {
                  onMouseLeave: (0, PU.l)(sU.handleItemMouseLeave, UU.props.onMouseLeave),
                  onMouseEnter: (0, PU.l)(sU.handleItemMouseEnter, UU.props.onMouseEnter)
                });
                var xU = (0, EU.cloneElement)(UU, nE(nE({}, cU.props), ZU));
                if (FU) {
                  if (!(vU >= 0)) {
                    var zU, BU = (null !== (zU = sU.getItemByXY(sU.state.activeCoordinate)) && void 0 !== zU ? zU : {
                        graphicalItem: xU
                      }).graphicalItem,
                      uU = BU.item,
                      YU = void 0 === uU ? UU : uU,
                      NU = BU.childIndex,
                      LU = nE(nE(nE({}, cU.props), ZU), {}, {
                        activeIndex: NU
                      });
                    return [(0, EU.cloneElement)(YU, LU), null, null]
                  }
                  var GU, SU;
                  if (DU.dataKey && !DU.allowDuplicatedCategory) {
                    var iU = "function" === typeof DU.dataKey ? function(UU) {
                      return "function" === typeof DU.dataKey ? DU.dataKey(UU.payload) : null
                    } : "payload.".concat(DU.dataKey.toString());
                    GU = (0, IU.h)(VU, iU, AU), SU = bU && CU && (0, IU.h)(CU, iU, AU)
                  } else GU = null === VU || void 0 === VU ? void 0 : VU[vU], SU = bU && CU && CU[vU];
                  if (RU || qU) {
                    var jU = void 0 !== UU.props.activeIndex ? UU.props.activeIndex : vU;
                    return [(0, EU.cloneElement)(UU, nE(nE(nE({}, cU.props), ZU), {}, {
                      activeIndex: jU
                    })), null, null]
                  }
                  if (!XU()(GU)) return [xU].concat(dE(sU.renderActivePoints({
                    item: cU,
                    activePoint: GU,
                    basePoint: SU,
                    childIndex: vU,
                    isRange: bU
                  })))
                }
                return bU ? [xU, null, null] : [xU, null]
              })), ME(sU, "renderCustomized", (function(UU, pU, aU) {
                return (0, EU.cloneElement)(UU, nE(nE({
                  key: "recharts-customized-".concat(aU)
                }, sU.props), sU.state))
              })), ME(sU, "renderMap", {
                CartesianGrid: {
                  handler: TE,
                  once: !0
                },
                ReferenceArea: {
                  handler: sU.renderReferenceElement
                },
                ReferenceLine: {
                  handler: TE
                },
                ReferenceDot: {
                  handler: sU.renderReferenceElement
                },
                XAxis: {
                  handler: TE
                },
                YAxis: {
                  handler: TE
                },
                Brush: {
                  handler: sU.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: sU.renderGraphicChild
                },
                Line: {
                  handler: sU.renderGraphicChild
                },
                Area: {
                  handler: sU.renderGraphicChild
                },
                Radar: {
                  handler: sU.renderGraphicChild
                },
                RadialBar: {
                  handler: sU.renderGraphicChild
                },
                Scatter: {
                  handler: sU.renderGraphicChild
                },
                Pie: {
                  handler: sU.renderGraphicChild
                },
                Funnel: {
                  handler: sU.renderGraphicChild
                },
                Tooltip: {
                  handler: sU.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: sU.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: sU.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: sU.renderPolarAxis
                },
                Customized: {
                  handler: sU.renderCustomized
                }
              }), sU.clipPathId = "".concat(null !== (cU = UU.id) && void 0 !== cU ? cU : (0, IU.G)("recharts"), "-clip"), sU.throttleTriggeredAfterMouseMove = KU()(sU.triggeredAfterMouseMove, null !== (dU = UU.throttleDelay) && void 0 !== dU ? dU : 1e3 / 60), sU.state = {}, sU
            }
            return cE(aU, UU), cU = aU, sU = [{
              key: "componentDidMount",
              value: function() {
                var UU, pU;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (UU = this.props.margin.left) && void 0 !== UU ? UU : 0,
                    top: null !== (pU = this.props.margin.top) && void 0 !== pU ? pU : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var UU = this.props,
                  pU = UU.children,
                  aU = UU.data,
                  EU = UU.height,
                  cU = UU.layout,
                  XU = (0, lU.i)(pU, TU.c);
                if (XU) {
                  var dU = XU.props.defaultIndex;
                  if (!("number" !== typeof dU || dU < 0 || dU > this.state.tooltipTicks.length - 1)) {
                    var HU = this.state.tooltipTicks[dU] && this.state.tooltipTicks[dU].value,
                      sU = RE(this.state, aU, dU, HU),
                      hU = this.state.tooltipTicks[dU].coordinate,
                      DU = (this.state.offset.top + EU) / 2,
                      vU = "horizontal" === cU ? {
                        x: hU,
                        y: DU
                      } : {
                        y: hU,
                        x: DU
                      },
                      AU = this.state.formattedGraphicalItems.find((function(UU) {
                        return "Scatter" === UU.item.type.name
                      }));
                    AU && (vU = nE(nE({}, vU), AU.props.points[dU].tooltipPosition), sU = AU.props.points[dU].tooltipPayload);
                    var nU = {
                      activeTooltipIndex: dU,
                      isTooltipActive: !0,
                      activeLabel: HU,
                      activePayload: sU,
                      activeCoordinate: vU
                    };
                    this.setState(nU), this.renderCursor(XU), this.accessibilityManager.setIndex(dU)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(UU, pU) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== pU.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== UU.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== UU.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (aU = this.props.margin.left) && void 0 !== aU ? aU : 0,
                    top: null !== (EU = this.props.margin.top) && void 0 !== EU ? EU : 0
                  }
                }), null) : null;
                var aU, EU
              }
            }, {
              key: "componentDidUpdate",
              value: function(UU) {
                (0, lU.u)([(0, lU.i)(UU.children, TU.c)], [(0, lU.i)(this.props.children, TU.c)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var UU = (0, lU.i)(this.props.children, TU.c);
                if (UU && "boolean" === typeof UU.props.shared) {
                  var pU = UU.props.shared ? "axis" : "item";
                  return hU.indexOf(pU) >= 0 ? pU : dU
                }
                return dU
              }
            }, {
              key: "getMouseInfo",
              value: function(UU) {
                if (!this.container) return null;
                var pU = this.container,
                  aU = pU.getBoundingClientRect(),
                  EU = (0, Ep.e)(aU),
                  cU = {
                    chartX: Math.round(UU.pageX - EU.left),
                    chartY: Math.round(UU.pageY - EU.top)
                  },
                  XU = aU.width / pU.offsetWidth || 1,
                  dU = this.inRange(cU.chartX, cU.chartY, XU);
                if (!dU) return null;
                var HU = this.state,
                  sU = HU.xAxisMap,
                  hU = HU.yAxisMap,
                  DU = this.getTooltipEventType(),
                  vU = FE(this.state, this.props.data, this.props.layout, dU);
                if ("axis" !== DU && sU && hU) {
                  var AU = (0, IU.i)(sU).scale,
                    nU = (0, IU.i)(hU).scale,
                    MU = AU && AU.invert ? AU.invert(cU.chartX) : null,
                    KU = nU && nU.invert ? nU.invert(cU.chartY) : null;
                  return nE(nE({}, cU), {}, {
                    xValue: MU,
                    yValue: KU
                  }, vU)
                }
                return vU ? nE(nE({}, cU), vU) : null
              }
            }, {
              key: "inRange",
              value: function(UU, pU) {
                var aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  EU = this.props.layout,
                  cU = UU / aU,
                  XU = pU / aU;
                if ("horizontal" === EU || "vertical" === EU) {
                  var dU = this.state.offset;
                  return cU >= dU.left && cU <= dU.left + dU.width && XU >= dU.top && XU <= dU.top + dU.height ? {
                    x: cU,
                    y: XU
                  } : null
                }
                var HU = this.state,
                  sU = HU.angleAxisMap,
                  hU = HU.radiusAxisMap;
                if (sU && hU) {
                  var DU = (0, IU.i)(sU);
                  return (0, Ua.f)({
                    x: cU,
                    y: XU
                  }, DU)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var UU = this.props.children,
                  pU = this.getTooltipEventType(),
                  aU = (0, lU.i)(UU, TU.c),
                  EU = {};
                return aU && "axis" === pU && (EU = "click" === aU.props.trigger ? {
                  onClick: this.handleClick
                } : {
                  onMouseEnter: this.handleMouseEnter,
                  onDoubleClick: this.handleDoubleClick,
                  onMouseMove: this.handleMouseMove,
                  onMouseLeave: this.handleMouseLeave,
                  onTouchMove: this.handleTouchMove,
                  onTouchStart: this.handleTouchStart,
                  onTouchEnd: this.handleTouchEnd,
                  onContextMenu: this.handleContextMenu
                }), nE(nE({}, (0, Xa.o)(this.props, this.handleOuterEvent)), EU)
              }
            }, {
              key: "addListener",
              value: function() {
                Ea.on(ca, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                Ea.removeListener(ca, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(UU, pU, aU) {
                for (var EU = this.state.formattedGraphicalItems, cU = 0, XU = EU.length; cU < XU; cU++) {
                  var dU = EU[cU];
                  if (dU.item === UU || dU.props.key === UU.key || pU === (0, lU.l)(dU.item.type) && aU === dU.childIndex) return dU
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var UU = this.clipPathId,
                  pU = this.state.offset,
                  aU = pU.left,
                  cU = pU.top,
                  XU = pU.height,
                  dU = pU.width;
                return EU.createElement("defs", null, EU.createElement("clipPath", {
                  id: UU
                }, EU.createElement("rect", {
                  x: aU,
                  y: cU,
                  height: XU,
                  width: dU
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var UU = this.state.xAxisMap;
                return UU ? Object.entries(UU).reduce((function(UU, pU) {
                  var aU = Ja(pU, 2),
                    EU = aU[0],
                    cU = aU[1];
                  return nE(nE({}, UU), {}, ME({}, EU, cU.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var UU = this.state.yAxisMap;
                return UU ? Object.entries(UU).reduce((function(UU, pU) {
                  var aU = Ja(pU, 2),
                    EU = aU[0],
                    cU = aU[1];
                  return nE(nE({}, UU), {}, ME({}, EU, cU.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(UU) {
                var pU;
                return null === (pU = this.state.xAxisMap) || void 0 === pU || null === (pU = pU[UU]) || void 0 === pU ? void 0 : pU.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(UU) {
                var pU;
                return null === (pU = this.state.yAxisMap) || void 0 === pU || null === (pU = pU[UU]) || void 0 === pU ? void 0 : pU.scale
              }
            }, {
              key: "getItemByXY",
              value: function(UU) {
                var pU = this.state,
                  aU = pU.formattedGraphicalItems,
                  EU = pU.activeItem;
                if (aU && aU.length)
                  for (var cU = 0, XU = aU.length; cU < XU; cU++) {
                    var dU = aU[cU],
                      HU = dU.props,
                      sU = dU.item,
                      hU = void 0 !== sU.type.defaultProps ? nE(nE({}, sU.type.defaultProps), sU.props) : sU.props,
                      DU = (0, lU.l)(sU.type);
                    if ("Bar" === DU) {
                      var vU = (HU.data || []).find((function(pU) {
                        return (0, qU.f)(UU, pU)
                      }));
                      if (vU) return {
                        graphicalItem: dU,
                        payload: vU
                      }
                    } else if ("RadialBar" === DU) {
                      var AU = (HU.data || []).find((function(pU) {
                        return (0, Ua.f)(UU, pU)
                      }));
                      if (AU) return {
                        graphicalItem: dU,
                        payload: AU
                      }
                    } else if ((0, Ma.k)(dU, EU) || (0, Ma.n)(dU, EU) || (0, Ma.p)(dU, EU)) {
                      var nU = (0, Ma.h)({
                          graphicalItem: dU,
                          activeTooltipItem: EU,
                          itemData: hU.data
                        }),
                        MU = void 0 === hU.activeIndex ? nU : hU.activeIndex;
                      return {
                        graphicalItem: nE(nE({}, dU), {}, {
                          childIndex: MU
                        }),
                        payload: (0, Ma.p)(dU, EU) ? hU.data[nU] : dU.props.data[nU]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var UU = this;
                if (!(0, lU.B)(this)) return null;
                var pU, aU, cU = this.props,
                  XU = cU.children,
                  dU = cU.className,
                  HU = cU.width,
                  sU = cU.height,
                  hU = cU.style,
                  DU = cU.compact,
                  vU = cU.title,
                  AU = cU.desc,
                  nU = ga(cU, ea),
                  MU = (0, lU.c)(nU, !1);
                if (DU) return EU.createElement(ia.b, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, EU.createElement(CU.d, ta({}, MU, {
                  width: HU,
                  height: sU,
                  title: vU,
                  desc: AU
                }), this.renderClipPath(), (0, lU.A)(XU, this.renderMap)));
                this.props.accessibilityLayer && (MU.tabIndex = null !== (pU = this.props.tabIndex) && void 0 !== pU ? pU : 0, MU.role = null !== (aU = this.props.role) && void 0 !== aU ? aU : "application", MU.onKeyDown = function(pU) {
                  UU.accessibilityManager.keyboardEvent(pU)
                }, MU.onFocus = function() {
                  UU.accessibilityManager.focus()
                });
                var KU = this.parseEventsOfWrapper();
                return EU.createElement(ia.b, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, EU.createElement("div", ta({
                  className: (0, VU.d)("recharts-wrapper", dU),
                  style: nE({
                    position: "relative",
                    cursor: "default",
                    width: HU,
                    height: sU
                  }, hU)
                }, KU, {
                  ref: function(pU) {
                    UU.container = pU
                  }
                }), EU.createElement(CU.d, ta({}, MU, {
                  width: HU,
                  height: sU,
                  title: vU,
                  desc: AU,
                  style: CE
                }), this.renderClipPath(), (0, lU.A)(XU, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], sU && Oa(cU.prototype, sU), DU && Oa(cU, DU), Object.defineProperty(cU, "prototype", {
              writable: !1
            }), cU;
            var cU, sU, DU
          }(EU.Component);
        ME(FU, "displayName", pU), ME(FU, "defaultProps", nE({
          layout: "horizontal",
          stackOffset: "none",
          barCategoryGap: "10%",
          barGap: 4,
          margin: {
            top: 5,
            right: 5,
            bottom: 5,
            left: 5
          },
          reverseStackOrder: !1,
          syncMethod: "index"
        }, MU)), ME(FU, "getDerivedStateFromProps", (function(UU, pU) {
          var aU = UU.dataKey,
            EU = UU.data,
            cU = UU.children,
            dU = UU.width,
            HU = UU.height,
            sU = UU.layout,
            hU = UU.stackOffset,
            DU = UU.margin,
            vU = pU.dataStartIndex,
            AU = pU.dataEndIndex;
          if (void 0 === pU.updateId) {
            var nU = zE(UU);
            return nE(nE(nE({}, nU), {}, {
              updateId: 0
            }, RU(nE(nE({
              props: UU
            }, nU), {}, {
              updateId: 0
            }), pU)), {}, {
              prevDataKey: aU,
              prevData: EU,
              prevWidth: dU,
              prevHeight: HU,
              prevLayout: sU,
              prevStackOffset: hU,
              prevMargin: DU,
              prevChildren: cU
            })
          }
          if (aU !== pU.prevDataKey || EU !== pU.prevData || dU !== pU.prevWidth || HU !== pU.prevHeight || sU !== pU.prevLayout || hU !== pU.prevStackOffset || !(0, pa.b)(DU, pU.prevMargin)) {
            var MU = zE(UU),
              KU = {
                chartX: pU.chartX,
                chartY: pU.chartY,
                isTooltipActive: pU.isTooltipActive
              },
              VU = nE(nE({}, FE(pU, EU, sU)), {}, {
                updateId: pU.updateId + 1
              }),
              bU = nE(nE(nE({}, MU), KU), VU);
            return nE(nE(nE({}, bU), RU(nE({
              props: UU
            }, bU), pU)), {}, {
              prevDataKey: aU,
              prevData: EU,
              prevWidth: dU,
              prevHeight: HU,
              prevLayout: sU,
              prevStackOffset: hU,
              prevMargin: DU,
              prevChildren: cU
            })
          }
          if (!(0, lU.u)(cU, pU.prevChildren)) {
            var CU, rU, TU, fU, WU = (0, lU.i)(cU, ap),
              qU = WU && null !== (CU = null === (rU = WU.props) || void 0 === rU ? void 0 : rU.startIndex) && void 0 !== CU ? CU : vU,
              FU = WU && null !== (TU = null === (fU = WU.props) || void 0 === fU ? void 0 : fU.endIndex) && void 0 !== TU ? TU : AU,
              PU = qU !== vU || FU !== AU,
              IU = !XU()(EU) && !PU ? pU.updateId : pU.updateId + 1;
            return nE(nE({
              updateId: IU
            }, RU(nE(nE({
              props: UU
            }, pU), {}, {
              updateId: IU,
              dataStartIndex: qU,
              dataEndIndex: FU
            }), pU)), {}, {
              prevChildren: cU,
              dataStartIndex: qU,
              dataEndIndex: FU
            })
          }
          return null
        })), ME(FU, "renderActiveDot", (function(UU, pU, aU) {
          var cU;
          return cU = (0, EU.isValidElement)(UU) ? (0, EU.cloneElement)(UU, pU) : HU()(UU) ? UU(pU) : EU.createElement(WU.e, pU), EU.createElement(rU.e, {
            className: "recharts-active-dot",
            key: aU
          }, cU)
        }));
        var ZU = (0, EU.forwardRef)((function(UU, pU) {
          return EU.createElement(FU, ta({}, UU, {
            ref: pU
          }))
        }));
        return ZU.displayName = FU.displayName, ZU
      }
  },
  10188: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU
    });
    var EU = function(UU) {
      return null
    };
    EU.displayName = "Cell"
  },
  10141: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => LU
    });
    var EU = aU(76),
      cU = aU(9292),
      XU = aU.n(cU),
      dU = aU(9141),
      HU = aU.n(dU),
      sU = aU(8981),
      hU = aU.n(sU),
      DU = aU(8964),
      vU = aU(10036),
      AU = aU(9306),
      nU = aU(9051),
      MU = aU(10150);

    function KU(UU) {
      return KU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, KU(UU)
    }
    var VU = ["offset"];

    function bU() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function CU(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return fU(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? fU(UU, pU) : void 0
      }
    }

    function rU(UU) {
      if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
    }

    function TU(UU) {
      if (Array.isArray(UU)) return fU(UU)
    }

    function fU(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function WU(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = qU(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function qU(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if (Object.prototype.hasOwnProperty.call(UU, EU)) {
          if (pU.indexOf(EU) >= 0) continue;
          aU[EU] = UU[EU]
        } return aU
    }

    function lU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function RU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? lU(Object(aU), !0).forEach((function(pU) {
          FU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : lU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function FU(UU, pU, aU) {
      return (pU = PU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function PU(UU) {
      var pU = IU(UU, "string");
      return "symbol" == KU(pU) ? pU : pU + ""
    }

    function IU(UU, pU) {
      if ("object" != KU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != KU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function ZU() {
      return ZU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, ZU.apply(this, arguments)
    }
    var xU = function(UU) {
        var pU = UU.value,
          aU = UU.formatter,
          EU = XU()(UU.children) ? pU : UU.children;
        return HU()(aU) ? aU(EU) : EU
      },
      zU = function(UU, pU) {
        return (0, nU.D)(pU - UU) * Math.min(Math.abs(pU - UU), 360)
      },
      BU = function(UU, pU, aU) {
        var cU, dU, HU = UU.position,
          sU = UU.viewBox,
          hU = UU.offset,
          vU = UU.className,
          AU = sU,
          KU = AU.cx,
          VU = AU.cy,
          bU = AU.innerRadius,
          CU = AU.outerRadius,
          rU = AU.startAngle,
          TU = AU.endAngle,
          fU = AU.clockWise,
          WU = (bU + CU) / 2,
          qU = zU(rU, TU),
          lU = qU >= 0 ? 1 : -1;
        "insideStart" === HU ? (cU = rU + lU * hU, dU = fU) : "insideEnd" === HU ? (cU = TU - lU * hU, dU = !fU) : "end" === HU && (cU = TU + lU * hU, dU = fU), dU = qU <= 0 ? dU : !dU;
        var RU = (0, MU.j)(KU, VU, WU, cU),
          FU = (0, MU.j)(KU, VU, WU, cU + 359 * (dU ? 1 : -1)),
          PU = "M".concat(RU.x, ",").concat(RU.y, "\n    A").concat(WU, ",").concat(WU, ",0,1,").concat(dU ? 0 : 1, ",\n    ").concat(FU.x, ",").concat(FU.y),
          IU = XU()(UU.id) ? (0, nU.G)("recharts-radial-line-") : UU.id;
        return EU.createElement("text", ZU({}, aU, {
          dominantBaseline: "central",
          className: (0, DU.d)("recharts-radial-bar-label", vU)
        }), EU.createElement("defs", null, EU.createElement("path", {
          id: IU,
          d: PU
        })), EU.createElement("textPath", {
          xlinkHref: "#".concat(IU)
        }, pU))
      },
      uU = function(UU) {
        var pU = UU.viewBox,
          aU = UU.offset,
          EU = UU.position,
          cU = pU,
          XU = cU.cx,
          dU = cU.cy,
          HU = cU.innerRadius,
          sU = cU.outerRadius,
          hU = (cU.startAngle + cU.endAngle) / 2;
        if ("outside" === EU) {
          var DU = (0, MU.j)(XU, dU, sU + aU, hU),
            vU = DU.x;
          return {
            x: vU,
            y: DU.y,
            textAnchor: vU >= XU ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === EU) return {
          x: XU,
          y: dU,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === EU) return {
          x: XU,
          y: dU,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === EU) return {
          x: XU,
          y: dU,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var AU = (HU + sU) / 2,
          nU = (0, MU.j)(XU, dU, AU, hU);
        return {
          x: nU.x,
          y: nU.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      YU = function(UU) {
        var pU = UU.viewBox,
          aU = UU.parentViewBox,
          EU = UU.offset,
          cU = UU.position,
          XU = pU,
          dU = XU.x,
          HU = XU.y,
          sU = XU.width,
          DU = XU.height,
          vU = DU >= 0 ? 1 : -1,
          AU = vU * EU,
          MU = vU > 0 ? "end" : "start",
          KU = vU > 0 ? "start" : "end",
          VU = sU >= 0 ? 1 : -1,
          bU = VU * EU,
          CU = VU > 0 ? "end" : "start",
          rU = VU > 0 ? "start" : "end";
        if ("top" === cU) return RU(RU({}, {
          x: dU + sU / 2,
          y: HU - vU * EU,
          textAnchor: "middle",
          verticalAnchor: MU
        }), aU ? {
          height: Math.max(HU - aU.y, 0),
          width: sU
        } : {});
        if ("bottom" === cU) return RU(RU({}, {
          x: dU + sU / 2,
          y: HU + DU + AU,
          textAnchor: "middle",
          verticalAnchor: KU
        }), aU ? {
          height: Math.max(aU.y + aU.height - (HU + DU), 0),
          width: sU
        } : {});
        if ("left" === cU) {
          var TU = {
            x: dU - bU,
            y: HU + DU / 2,
            textAnchor: CU,
            verticalAnchor: "middle"
          };
          return RU(RU({}, TU), aU ? {
            width: Math.max(TU.x - aU.x, 0),
            height: DU
          } : {})
        }
        if ("right" === cU) {
          var fU = {
            x: dU + sU + bU,
            y: HU + DU / 2,
            textAnchor: rU,
            verticalAnchor: "middle"
          };
          return RU(RU({}, fU), aU ? {
            width: Math.max(aU.x + aU.width - fU.x, 0),
            height: DU
          } : {})
        }
        var WU = aU ? {
          width: sU,
          height: DU
        } : {};
        return "insideLeft" === cU ? RU({
          x: dU + bU,
          y: HU + DU / 2,
          textAnchor: rU,
          verticalAnchor: "middle"
        }, WU) : "insideRight" === cU ? RU({
          x: dU + sU - bU,
          y: HU + DU / 2,
          textAnchor: CU,
          verticalAnchor: "middle"
        }, WU) : "insideTop" === cU ? RU({
          x: dU + sU / 2,
          y: HU + AU,
          textAnchor: "middle",
          verticalAnchor: KU
        }, WU) : "insideBottom" === cU ? RU({
          x: dU + sU / 2,
          y: HU + DU - AU,
          textAnchor: "middle",
          verticalAnchor: MU
        }, WU) : "insideTopLeft" === cU ? RU({
          x: dU + bU,
          y: HU + AU,
          textAnchor: rU,
          verticalAnchor: KU
        }, WU) : "insideTopRight" === cU ? RU({
          x: dU + sU - bU,
          y: HU + AU,
          textAnchor: CU,
          verticalAnchor: KU
        }, WU) : "insideBottomLeft" === cU ? RU({
          x: dU + bU,
          y: HU + DU - AU,
          textAnchor: rU,
          verticalAnchor: MU
        }, WU) : "insideBottomRight" === cU ? RU({
          x: dU + sU - bU,
          y: HU + DU - AU,
          textAnchor: CU,
          verticalAnchor: MU
        }, WU) : hU()(cU) && ((0, nU.y)(cU.x) || (0, nU.B)(cU.x)) && ((0, nU.y)(cU.y) || (0, nU.B)(cU.y)) ? RU({
          x: dU + (0, nU.n)(cU.x, sU),
          y: HU + (0, nU.n)(cU.y, DU),
          textAnchor: "end",
          verticalAnchor: "end"
        }, WU) : RU({
          x: dU + sU / 2,
          y: HU + DU / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, WU)
      },
      NU = function(UU) {
        return "cx" in UU && (0, nU.y)(UU.cx)
      };

    function LU(UU) {
      var pU, aU = UU.offset,
        cU = RU({
          offset: void 0 === aU ? 5 : aU
        }, WU(UU, VU)),
        dU = cU.viewBox,
        sU = cU.position,
        hU = cU.value,
        nU = cU.children,
        MU = cU.content,
        KU = cU.className,
        bU = void 0 === KU ? "" : KU,
        CU = cU.textBreakAll;
      if (!dU || XU()(hU) && XU()(nU) && !(0, EU.isValidElement)(MU) && !HU()(MU)) return null;
      if ((0, EU.isValidElement)(MU)) return (0, EU.cloneElement)(MU, cU);
      if (HU()(MU)) {
        if (pU = (0, EU.createElement)(MU, cU), (0, EU.isValidElement)(pU)) return pU
      } else pU = xU(cU);
      var rU = NU(dU),
        TU = (0, AU.c)(cU, !0);
      if (rU && ("insideStart" === sU || "insideEnd" === sU || "end" === sU)) return BU(cU, pU, TU);
      var fU = rU ? uU(cU) : YU(cU);
      return EU.createElement(vU.e, ZU({
        className: (0, DU.d)("recharts-label", bU)
      }, TU, fU, {
        breakAll: CU
      }), pU)
    }
    LU.displayName = "Label";
    var GU = function(UU) {
        var pU = UU.cx,
          aU = UU.cy,
          EU = UU.angle,
          cU = UU.startAngle,
          XU = UU.endAngle,
          dU = UU.r,
          HU = UU.radius,
          sU = UU.innerRadius,
          hU = UU.outerRadius,
          DU = UU.x,
          vU = UU.y,
          AU = UU.top,
          MU = UU.left,
          KU = UU.width,
          VU = UU.height,
          bU = UU.clockWise,
          CU = UU.labelViewBox;
        if (CU) return CU;
        if ((0, nU.y)(KU) && (0, nU.y)(VU)) {
          if ((0, nU.y)(DU) && (0, nU.y)(vU)) return {
            x: DU,
            y: vU,
            width: KU,
            height: VU
          };
          if ((0, nU.y)(AU) && (0, nU.y)(MU)) return {
            x: AU,
            y: MU,
            width: KU,
            height: VU
          }
        }
        return (0, nU.y)(DU) && (0, nU.y)(vU) ? {
          x: DU,
          y: vU,
          width: 0,
          height: 0
        } : (0, nU.y)(pU) && (0, nU.y)(aU) ? {
          cx: pU,
          cy: aU,
          startAngle: cU || EU || 0,
          endAngle: XU || EU || 0,
          innerRadius: sU || 0,
          outerRadius: hU || HU || dU || 0,
          clockWise: bU
        } : UU.viewBox ? UU.viewBox : {}
      },
      SU = function(UU, pU) {
        return UU ? !0 === UU ? EU.createElement(LU, {
          key: "label-implicit",
          viewBox: pU
        }) : (0, nU.w)(UU) ? EU.createElement(LU, {
          key: "label-implicit",
          viewBox: pU,
          value: UU
        }) : (0, EU.isValidElement)(UU) ? UU.type === LU ? (0, EU.cloneElement)(UU, {
          key: "label-implicit",
          viewBox: pU
        }) : EU.createElement(LU, {
          key: "label-implicit",
          content: UU,
          viewBox: pU
        }) : HU()(UU) ? EU.createElement(LU, {
          key: "label-implicit",
          content: UU,
          viewBox: pU
        }) : hU()(UU) ? EU.createElement(LU, ZU({
          viewBox: pU
        }, UU, {
          key: "label-implicit"
        })) : null : null
      };
    LU.parseViewBox = GU, LU.renderCallByParent = function(UU, pU) {
      var aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!UU || !UU.children && aU && !UU.label) return null;
      var cU, XU = UU.children,
        dU = GU(UU),
        HU = (0, AU.g)(XU, LU).map((function(UU, aU) {
          return (0, EU.cloneElement)(UU, {
            viewBox: pU || dU,
            key: "label-".concat(aU)
          })
        }));
      return aU ? [SU(UU.label, pU || dU)].concat(TU(cU = HU) || rU(cU) || CU(cU) || bU()) : HU
    }
  },
  10193: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => uU
    });
    var EU = aU(76),
      cU = aU(9292),
      XU = aU.n(cU),
      dU = aU(8981),
      HU = aU.n(dU),
      sU = aU(9141),
      hU = aU.n(sU),
      DU = aU(10200),
      vU = aU.n(DU),
      AU = aU(10141),
      nU = aU(9868),
      MU = aU(9306),
      KU = aU(10046);

    function VU(UU) {
      return VU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, VU(UU)
    }
    var bU = ["valueAccessor"],
      CU = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function rU() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function TU(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return qU(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? qU(UU, pU) : void 0
      }
    }

    function fU(UU) {
      if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
    }

    function WU(UU) {
      if (Array.isArray(UU)) return qU(UU)
    }

    function qU(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function lU() {
      return lU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, lU.apply(this, arguments)
    }

    function RU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function FU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? RU(Object(aU), !0).forEach((function(pU) {
          PU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : RU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function PU(UU, pU, aU) {
      return (pU = IU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function IU(UU) {
      var pU = ZU(UU, "string");
      return "symbol" == VU(pU) ? pU : pU + ""
    }

    function ZU(UU, pU) {
      if ("object" != VU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != VU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function xU(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = zU(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function zU(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if (Object.prototype.hasOwnProperty.call(UU, EU)) {
          if (pU.indexOf(EU) >= 0) continue;
          aU[EU] = UU[EU]
        } return aU
    }
    var BU = function(UU) {
      return Array.isArray(UU.value) ? vU()(UU.value) : UU.value
    };

    function uU(UU) {
      var pU = UU.valueAccessor,
        aU = void 0 === pU ? BU : pU,
        cU = xU(UU, bU),
        dU = cU.data,
        HU = cU.dataKey,
        sU = cU.clockWise,
        hU = cU.id,
        DU = cU.textBreakAll,
        vU = xU(cU, CU);
      return dU && dU.length ? EU.createElement(nU.e, {
        className: "recharts-label-list"
      }, dU.map((function(UU, pU) {
        var cU = XU()(HU) ? aU(UU, pU) : (0, KU.jb)(UU && UU.payload, HU),
          dU = XU()(hU) ? {} : {
            id: "".concat(hU, "-").concat(pU)
          };
        return EU.createElement(AU.d, lU({}, (0, MU.c)(UU, !0), vU, dU, {
          parentViewBox: UU.parentViewBox,
          value: cU,
          textBreakAll: DU,
          viewBox: AU.d.parseViewBox(XU()(sU) ? UU : FU(FU({}, UU), {}, {
            clockWise: sU
          })),
          key: "label-".concat(pU),
          index: pU
        }))
      }))) : null
    }

    function YU(UU, pU) {
      return UU ? !0 === UU ? EU.createElement(uU, {
        key: "labelList-implicit",
        data: pU
      }) : EU.isValidElement(UU) || hU()(UU) ? EU.createElement(uU, {
        key: "labelList-implicit",
        data: pU,
        content: UU
      }) : HU()(UU) ? EU.createElement(uU, lU({
        data: pU
      }, UU, {
        key: "labelList-implicit"
      })) : null : null
    }
    uU.displayName = "LabelList", uU.renderCallByParent = function(UU, pU) {
      var aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!UU || !UU.children && aU && !UU.label) return null;
      var cU, XU = UU.children,
        dU = (0, MU.g)(XU, uU).map((function(UU, aU) {
          return (0, EU.cloneElement)(UU, {
            data: pU,
            key: "labelList-".concat(aU)
          })
        }));
      return aU ? [YU(UU.label, pU)].concat(WU(cU = dU) || fU(cU) || TU(cU) || rU()) : dU
    }
  },
  9950: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => mU
    });
    var EU = aU(76),
      cU = aU(9141),
      XU = aU.n(cU),
      dU = aU(8964),
      HU = aU(9297),
      sU = aU(9862),
      hU = aU(9958),
      DU = aU(9336);

    function vU(UU) {
      return vU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, vU(UU)
    }

    function AU() {
      return AU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, AU.apply(this, arguments)
    }

    function nU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function MU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? nU(Object(aU), !0).forEach((function(pU) {
          qU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : nU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function KU(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function VU(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, lU(EU.key), EU)
      }
    }

    function bU(UU, pU) {
      if (pU && ("object" === vU(pU) || "function" === typeof pU)) return pU;
      if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
      return CU(UU)
    }

    function CU(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function rU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (rU = function() {
        return !!UU
      })()
    }

    function TU(UU) {
      return TU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, TU(UU)
    }

    function fU(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
      UU.prototype = Object.create(pU && pU.prototype, {
        constructor: {
          value: UU,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), pU && WU(UU, pU)
    }

    function WU(UU, pU) {
      return WU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
        return UU.__proto__ = pU, UU
      }, WU(UU, pU)
    }

    function qU(UU, pU, aU) {
      return (pU = lU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function lU(UU) {
      var pU = RU(UU, "string");
      return "symbol" == vU(pU) ? pU : pU + ""
    }

    function RU(UU, pU) {
      if ("object" != vU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != vU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var FU = 32,
      PU = function(UU) {
        function pU() {
          return KU(this, pU), UU = this, EU = arguments, aU = TU(aU = pU), bU(UU, rU() ? Reflect.construct(aU, EU || [], TU(UU).constructor) : aU.apply(UU, EU));
          var UU, aU, EU
        }
        return fU(pU, UU), aU = pU, (cU = [{
          key: "renderIcon",
          value: function(UU) {
            var pU = this.props.inactiveColor,
              aU = 16,
              cU = FU / 6,
              XU = FU / 3,
              dU = UU.inactive ? pU : UU.color;
            if ("plainline" === UU.type) return EU.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: dU,
              strokeDasharray: UU.payload.strokeDasharray,
              x1: 0,
              y1: aU,
              x2: FU,
              y2: aU,
              className: "recharts-legend-icon"
            });
            if ("line" === UU.type) return EU.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: dU,
              d: "M0,".concat(aU, "h").concat(XU, "\n            A").concat(cU, ",").concat(cU, ",0,1,1,").concat(2 * XU, ",").concat(aU, "\n            H").concat(FU, "M").concat(2 * XU, ",").concat(aU, "\n            A").concat(cU, ",").concat(cU, ",0,1,1,").concat(XU, ",").concat(aU),
              className: "recharts-legend-icon"
            });
            if ("rect" === UU.type) return EU.createElement("path", {
              stroke: "none",
              fill: dU,
              d: "M0,".concat(4, "h").concat(FU, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (EU.isValidElement(UU.legendIcon)) {
              var HU = MU({}, UU);
              return delete HU.legendIcon, EU.cloneElement(UU.legendIcon, HU)
            }
            return EU.createElement(hU.c, {
              fill: dU,
              cx: aU,
              cy: aU,
              size: FU,
              sizeType: "diameter",
              type: UU.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var UU = this,
              pU = this.props,
              aU = pU.payload,
              cU = pU.iconSize,
              hU = pU.layout,
              vU = pU.formatter,
              nU = pU.inactiveColor,
              MU = {
                x: 0,
                y: 0,
                width: FU,
                height: FU
              },
              KU = {
                display: "horizontal" === hU ? "inline-block" : "block",
                marginRight: 10
              },
              VU = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return aU.map((function(pU, aU) {
              var hU = pU.formatter || vU,
                bU = (0, dU.d)(qU(qU({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(aU), !0), "inactive", pU.inactive));
              if ("none" === pU.type) return null;
              var CU = XU()(pU.value) ? null : pU.value;
              (0, HU.e)(!XU()(pU.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var rU = pU.inactive ? nU : pU.color;
              return EU.createElement("li", AU({
                className: bU,
                style: KU,
                key: "legend-item-".concat(aU)
              }, (0, DU.r)(UU.props, pU, aU)), EU.createElement(sU.d, {
                width: cU,
                height: cU,
                viewBox: MU,
                style: VU
              }, UU.renderIcon(pU)), EU.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: rU
                }
              }, hU ? hU(CU, pU, aU) : CU))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var UU = this.props,
              pU = UU.payload,
              aU = UU.layout,
              cU = UU.align;
            if (!pU || !pU.length) return null;
            var XU = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === aU ? cU : "left"
            };
            return EU.createElement("ul", {
              className: "recharts-default-legend",
              style: XU
            }, this.renderItems())
          }
        }]) && VU(aU.prototype, cU), vU && VU(aU, vU), Object.defineProperty(aU, "prototype", {
          writable: !1
        }), aU;
        var aU, cU, vU
      }(EU.PureComponent);
    qU(PU, "displayName", "Legend"), qU(PU, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var IU = aU(9051),
      ZU = aU(9884);

    function xU(UU) {
      return xU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, xU(UU)
    }
    var zU = ["ref"];

    function BU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function uU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? BU(Object(aU), !0).forEach((function(pU) {
          QU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : BU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function YU(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function NU(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, tU(EU.key), EU)
      }
    }

    function LU(UU, pU) {
      if (pU && ("object" === xU(pU) || "function" === typeof pU)) return pU;
      if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
      return GU(UU)
    }

    function GU(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function SU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (SU = function() {
        return !!UU
      })()
    }

    function iU(UU) {
      return iU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, iU(UU)
    }

    function jU(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
      UU.prototype = Object.create(pU && pU.prototype, {
        constructor: {
          value: UU,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), pU && eU(UU, pU)
    }

    function eU(UU, pU) {
      return eU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
        return UU.__proto__ = pU, UU
      }, eU(UU, pU)
    }

    function QU(UU, pU, aU) {
      return (pU = tU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function tU(UU) {
      var pU = JU(UU, "string");
      return "symbol" == xU(pU) ? pU : pU + ""
    }

    function JU(UU, pU) {
      if ("object" != xU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != xU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function yU(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = kU(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function kU(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if (Object.prototype.hasOwnProperty.call(UU, EU)) {
          if (pU.indexOf(EU) >= 0) continue;
          aU[EU] = UU[EU]
        } return aU
    }

    function oU(UU) {
      return UU.value
    }

    function gU(UU, pU) {
      if (EU.isValidElement(UU)) return EU.cloneElement(UU, pU);
      if ("function" === typeof UU) return EU.createElement(UU, pU);
      pU.ref;
      var aU = yU(pU, zU);
      return EU.createElement(PU, aU)
    }
    var mU = function(UU) {
      function pU() {
        var UU, aU, EU, cU;
        YU(this, pU);
        for (var XU = arguments.length, dU = new Array(XU), HU = 0; HU < XU; HU++) dU[HU] = arguments[HU];
        return aU = this, EU = pU, cU = [].concat(dU), EU = iU(EU), QU(UU = LU(aU, SU() ? Reflect.construct(EU, cU || [], iU(aU).constructor) : EU.apply(aU, cU)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), UU
      }
      return jU(pU, UU), aU = pU, XU = [{
        key: "getWithHeight",
        value: function(UU, pU) {
          var aU = uU(uU({}, this.defaultProps), UU.props).layout;
          return "vertical" === aU && (0, IU.y)(UU.props.height) ? {
            height: UU.props.height
          } : "horizontal" === aU ? {
            width: UU.props.width || pU
          } : null
        }
      }], (cU = [{
        key: "componentDidMount",
        value: function() {
          this.updateBBox()
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          this.updateBBox()
        }
      }, {
        key: "getBBox",
        value: function() {
          if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
            var UU = this.wrapperNode.getBoundingClientRect();
            return UU.height = this.wrapperNode.offsetHeight, UU.width = this.wrapperNode.offsetWidth, UU
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var UU = this.props.onBBoxUpdate,
            pU = this.getBBox();
          pU ? (Math.abs(pU.width - this.lastBoundingBox.width) > 1 || Math.abs(pU.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = pU.width, this.lastBoundingBox.height = pU.height, UU && UU(pU)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, UU && UU(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? uU({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(UU) {
          var pU, aU, EU = this.props,
            cU = EU.layout,
            XU = EU.align,
            dU = EU.verticalAlign,
            HU = EU.margin,
            sU = EU.chartWidth,
            hU = EU.chartHeight;
          return UU && (void 0 !== UU.left && null !== UU.left || void 0 !== UU.right && null !== UU.right) || (pU = "center" === XU && "vertical" === cU ? {
            left: ((sU || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === XU ? {
            right: HU && HU.right || 0
          } : {
            left: HU && HU.left || 0
          }), UU && (void 0 !== UU.top && null !== UU.top || void 0 !== UU.bottom && null !== UU.bottom) || (aU = "middle" === dU ? {
            top: ((hU || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === dU ? {
            bottom: HU && HU.bottom || 0
          } : {
            top: HU && HU.top || 0
          }), uU(uU({}, pU), aU)
        }
      }, {
        key: "render",
        value: function() {
          var UU = this,
            pU = this.props,
            aU = pU.content,
            cU = pU.width,
            XU = pU.height,
            dU = pU.wrapperStyle,
            HU = pU.payloadUniqBy,
            sU = pU.payload,
            hU = uU(uU({
              position: "absolute",
              width: cU || "auto",
              height: XU || "auto"
            }, this.getDefaultPosition(dU)), dU);
          return EU.createElement("div", {
            className: "recharts-legend-wrapper",
            style: hU,
            ref: function(pU) {
              UU.wrapperNode = pU
            }
          }, gU(aU, uU(uU({}, this.props), {}, {
            payload: (0, ZU.c)(sU, HU, oU)
          })))
        }
      }]) && NU(aU.prototype, cU), XU && NU(aU, XU), Object.defineProperty(aU, "prototype", {
        writable: !1
      }), aU;
      var aU, cU, XU
    }(EU.PureComponent);
    QU(mU, "displayName", "Legend"), QU(mU, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  8955: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => fU
    });
    var EU = aU(8964),
      cU = aU(76),
      XU = aU(8969),
      dU = aU.n(XU),
      HU = aU(9051),
      sU = aU(9297),
      hU = aU(9306);

    function DU(UU) {
      return DU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, DU(UU)
    }

    function vU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function AU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? vU(Object(aU), !0).forEach((function(pU) {
          nU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : vU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function nU(UU, pU, aU) {
      return (pU = MU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function MU(UU) {
      var pU = KU(UU, "string");
      return "symbol" == DU(pU) ? pU : pU + ""
    }

    function KU(UU, pU) {
      if ("object" != DU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != DU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function VU() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function bU(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return CU(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? CU(UU, pU) : void 0
      }
    }

    function CU(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function rU(UU, pU) {
      var aU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (null != aU) {
        var EU, cU, XU, dU, HU = [],
          sU = !0,
          hU = !1;
        try {
          if (XU = (aU = aU.call(UU)).next, 0 === pU) {
            if (Object(aU) !== aU) return;
            sU = !1
          } else
            for (; !(sU = (EU = XU.call(aU)).done) && (HU.push(EU.value), HU.length !== pU); sU = !0);
        } catch (UU) {
          hU = !0, cU = UU
        } finally {
          try {
            if (!sU && null != aU.return && (dU = aU.return(), Object(dU) !== dU)) return
          } finally {
            if (hU) throw cU
          }
        }
        return HU
      }
    }

    function TU(UU) {
      if (Array.isArray(UU)) return UU
    }
    var fU = (0, cU.forwardRef)((function(UU, pU) {
      var aU = UU.aspect,
        XU = UU.initialDimension,
        DU = void 0 === XU ? {
          width: -1,
          height: -1
        } : XU,
        vU = UU.width,
        nU = void 0 === vU ? "100%" : vU,
        MU = UU.height,
        KU = void 0 === MU ? "100%" : MU,
        CU = UU.minWidth,
        fU = void 0 === CU ? 0 : CU,
        WU = UU.minHeight,
        qU = UU.maxHeight,
        lU = UU.children,
        RU = UU.debounce,
        FU = void 0 === RU ? 0 : RU,
        PU = UU.id,
        IU = UU.className,
        ZU = UU.mV,
        xU = UU.style,
        zU = void 0 === xU ? {} : xU,
        BU = (0, cU.useRef)(null),
        uU = (0, cU.useRef)();
      uU.current = ZU, (0, cU.useImperativeHandle)(pU, (function() {
        return Object.defineProperty(BU.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), BU.current
          },
          configurable: !0
        })
      }));
      var YU, NU, LU = (0, cU.useState)({
          containerWidth: DU.width,
          containerHeight: DU.height
        }),
        GU = (NU = 2, TU(YU = LU) || rU(YU, NU) || bU(YU, NU) || VU()),
        SU = GU[0],
        iU = GU[1],
        jU = (0, cU.useCallback)((function(UU, pU) {
          iU((function(aU) {
            var EU = Math.round(UU),
              cU = Math.round(pU);
            return aU.containerWidth === EU && aU.containerHeight === cU ? aU : {
              containerWidth: EU,
              containerHeight: cU
            }
          }))
        }), []);
      (0, cU.useEffect)((function() {
        var UU = function(UU) {
          var pU, aU = UU[0].contentRect,
            EU = aU.width,
            cU = aU.height;
          jU(EU, cU), null === (pU = uU.current) || void 0 === pU || pU.call(uU, EU, cU)
        };
        FU > 0 && (UU = dU()(UU, FU, {
          trailing: !0,
          leading: !1
        }));
        var pU = new ResizeObserver(UU),
          aU = BU.current.getBoundingClientRect(),
          EU = aU.width,
          cU = aU.height;
        return jU(EU, cU), pU.observe(BU.current),
          function() {
            pU.disconnect()
          }
      }), [jU, FU]);
      var eU = (0, cU.useMemo)((function() {
        var UU = SU.containerWidth,
          pU = SU.containerHeight;
        if (UU < 0 || pU < 0) return null;
        (0, sU.e)((0, HU.B)(nU) || (0, HU.B)(KU), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", nU, KU), (0, sU.e)(!aU || aU > 0, "The aspect(%s) must be greater than zero.", aU);
        var EU = (0, HU.B)(nU) ? UU : nU,
          XU = (0, HU.B)(KU) ? pU : KU;
        aU && aU > 0 && (EU ? XU = EU / aU : XU && (EU = XU * aU), qU && XU > qU && (XU = qU)), (0, sU.e)(EU > 0 || XU > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", EU, XU, nU, KU, fU, WU, aU);
        var dU = !Array.isArray(lU) && (0, hU.l)(lU.type).endsWith("Chart");
        return cU.Children.map(lU, (function(UU) {
          return cU.isValidElement(UU) ? (0, cU.cloneElement)(UU, AU({
            width: EU,
            height: XU
          }, dU ? {
            style: AU({
              height: "100%",
              width: "100%",
              maxHeight: XU,
              maxWidth: EU
            }, UU.props.style)
          } : {})) : UU
        }))
      }), [aU, lU, KU, qU, WU, fU, SU, nU]);
      return cU.createElement("div", {
        id: PU ? "".concat(PU) : void 0,
        className: (0, EU.d)("recharts-responsive-container", IU),
        style: AU(AU({}, zU), {}, {
          width: nU,
          height: KU,
          minWidth: fU,
          minHeight: WU,
          maxHeight: qU
        }),
        ref: BU
      }, eU)
    }))
  },
  10036: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => ap
    });
    var EU = aU(76),
      cU = aU(9292),
      XU = aU.n(cU),
      dU = aU(8964),
      HU = aU(9051),
      sU = aU(9882),
      hU = aU(9306),
      DU = aU(10038);

    function vU(UU) {
      return vU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, vU(UU)
    }

    function AU(UU, pU) {
      return bU(UU) || VU(UU, pU) || MU(UU, pU) || nU()
    }

    function nU() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function MU(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return KU(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? KU(UU, pU) : void 0
      }
    }

    function KU(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function VU(UU, pU) {
      var aU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (null != aU) {
        var EU, cU, XU, dU, HU = [],
          sU = !0,
          hU = !1;
        try {
          if (XU = (aU = aU.call(UU)).next, 0 === pU) {
            if (Object(aU) !== aU) return;
            sU = !1
          } else
            for (; !(sU = (EU = XU.call(aU)).done) && (HU.push(EU.value), HU.length !== pU); sU = !0);
        } catch (UU) {
          hU = !0, cU = UU
        } finally {
          try {
            if (!sU && null != aU.return && (dU = aU.return(), Object(dU) !== dU)) return
          } finally {
            if (hU) throw cU
          }
        }
        return HU
      }
    }

    function bU(UU) {
      if (Array.isArray(UU)) return UU
    }

    function CU(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function rU(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, TU(EU.key), EU)
      }
    }

    function TU(UU) {
      var pU = fU(UU, "string");
      return "symbol" == vU(pU) ? pU : pU + ""
    }

    function fU(UU, pU) {
      if ("object" != vU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != vU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var WU = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      qU = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      lU = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      RU = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      FU = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      PU = Object.keys(FU),
      IU = "NaN";

    function ZU(UU, pU) {
      return UU * FU[pU]
    }
    var xU = function() {
      function UU(pU, aU) {
        CU(this, UU), this.num = pU, this.unit = aU, this.num = pU, this.unit = aU, Number.isNaN(pU) && (this.unit = ""), "" === aU || lU.test(aU) || (this.num = NaN, this.unit = ""), PU.includes(aU) && (this.num = ZU(pU, aU), this.unit = "px")
      }
      return pU = UU, EU = [{
        key: "parse",
        value: function(pU) {
          var aU, EU = AU(null !== (aU = RU.exec(pU)) && void 0 !== aU ? aU : [], 3),
            cU = EU[1],
            XU = EU[2];
          return new UU(parseFloat(cU), null !== XU && void 0 !== XU ? XU : "")
        }
      }], (aU = [{
        key: "add",
        value: function(pU) {
          return this.unit !== pU.unit ? new UU(NaN, "") : new UU(this.num + pU.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(pU) {
          return this.unit !== pU.unit ? new UU(NaN, "") : new UU(this.num - pU.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(pU) {
          return "" !== this.unit && "" !== pU.unit && this.unit !== pU.unit ? new UU(NaN, "") : new UU(this.num * pU.num, this.unit || pU.unit)
        }
      }, {
        key: "divide",
        value: function(pU) {
          return "" !== this.unit && "" !== pU.unit && this.unit !== pU.unit ? new UU(NaN, "") : new UU(this.num / pU.num, this.unit || pU.unit)
        }
      }, {
        key: "toString",
        value: function() {
          return "".concat(this.num).concat(this.unit)
        }
      }, {
        key: "isNaN",
        value: function() {
          return Number.isNaN(this.num)
        }
      }]) && rU(pU.prototype, aU), EU && rU(pU, EU), Object.defineProperty(pU, "prototype", {
        writable: !1
      }), pU;
      var pU, aU, EU
    }();

    function zU(UU) {
      if (UU.includes(IU)) return IU;
      for (var pU = UU; pU.includes("*") || pU.includes("/");) {
        var aU, EU = AU(null !== (aU = WU.exec(pU)) && void 0 !== aU ? aU : [], 4),
          cU = EU[1],
          XU = EU[2],
          dU = EU[3],
          HU = xU.parse(null !== cU && void 0 !== cU ? cU : ""),
          sU = xU.parse(null !== dU && void 0 !== dU ? dU : ""),
          hU = "*" === XU ? HU.multiply(sU) : HU.divide(sU);
        if (hU.isNaN()) return IU;
        pU = pU.replace(WU, hU.toString())
      }
      for (; pU.includes("+") || /.-\d+(?:\.\d+)?/.test(pU);) {
        var DU, vU = AU(null !== (DU = qU.exec(pU)) && void 0 !== DU ? DU : [], 4),
          nU = vU[1],
          MU = vU[2],
          KU = vU[3],
          VU = xU.parse(null !== nU && void 0 !== nU ? nU : ""),
          bU = xU.parse(null !== KU && void 0 !== KU ? KU : ""),
          CU = "+" === MU ? VU.add(bU) : VU.subtract(bU);
        if (CU.isNaN()) return IU;
        pU = pU.replace(qU, CU.toString())
      }
      return pU
    }
    var BU = /\(([^()]*)\)/;

    function uU(UU) {
      for (var pU = UU; pU.includes("(");) {
        var aU = AU(BU.exec(pU), 2)[1];
        pU = pU.replace(BU, zU(aU))
      }
      return pU
    }

    function YU(UU) {
      var pU = UU.replace(/\s+/g, "");
      return pU = zU(pU = uU(pU))
    }

    function NU(UU) {
      try {
        return YU(UU)
      } catch (pU) {
        return IU
      }
    }

    function LU(UU) {
      var pU = NU(UU.slice(5, -1));
      return pU === IU ? "" : pU
    }
    var GU = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      SU = ["dx", "dy", "angle", "className", "breakAll"];

    function iU() {
      return iU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, iU.apply(this, arguments)
    }

    function jU(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = eU(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function eU(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if (Object.prototype.hasOwnProperty.call(UU, EU)) {
          if (pU.indexOf(EU) >= 0) continue;
          aU[EU] = UU[EU]
        } return aU
    }

    function QU(UU, pU) {
      return oU(UU) || kU(UU, pU) || JU(UU, pU) || tU()
    }

    function tU() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function JU(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return yU(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? yU(UU, pU) : void 0
      }
    }

    function yU(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function kU(UU, pU) {
      var aU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (null != aU) {
        var EU, cU, XU, dU, HU = [],
          sU = !0,
          hU = !1;
        try {
          if (XU = (aU = aU.call(UU)).next, 0 === pU) {
            if (Object(aU) !== aU) return;
            sU = !1
          } else
            for (; !(sU = (EU = XU.call(aU)).done) && (HU.push(EU.value), HU.length !== pU); sU = !0);
        } catch (UU) {
          hU = !0, cU = UU
        } finally {
          try {
            if (!sU && null != aU.return && (dU = aU.return(), Object(dU) !== dU)) return
          } finally {
            if (hU) throw cU
          }
        }
        return HU
      }
    }

    function oU(UU) {
      if (Array.isArray(UU)) return UU
    }
    var gU = /[ \f\n\r\t\v\u2028\u2029]+/,
      mU = function(UU) {
        var pU = UU.children,
          aU = UU.breakAll,
          EU = UU.style;
        try {
          var cU = [];
          return XU()(pU) || (cU = aU ? pU.toString().split("") : pU.toString().split(gU)), {
            wordsWithComputedWidth: cU.map((function(UU) {
              return {
                word: UU,
                width: (0, DU.g)(UU, EU).width
              }
            })),
            spaceWidth: aU ? 0 : (0, DU.g)("\xa0", EU).width
          }
        } catch (dU) {
          return null
        }
      },
      wU = function(UU, pU, aU, EU, cU) {
        var XU = UU.maxLines,
          dU = UU.children,
          sU = UU.style,
          hU = UU.breakAll,
          DU = (0, HU.y)(XU),
          vU = dU,
          AU = function() {
            return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(UU, pU) {
              var XU = pU.word,
                dU = pU.width,
                HU = UU[UU.length - 1];
              if (HU && (null == EU || cU || HU.width + dU + aU < Number(EU))) HU.words.push(XU), HU.width += dU + aU;
              else {
                var sU = {
                  words: [XU],
                  width: dU
                };
                UU.push(sU)
              }
              return UU
            }), [])
          },
          nU = AU(pU),
          MU = function(UU) {
            return UU.reduce((function(UU, pU) {
              return UU.width > pU.width ? UU : pU
            }))
          };
        if (!DU) return nU;
        for (var KU, VU = function(UU) {
            var pU = vU.slice(0, UU),
              aU = mU({
                breakAll: hU,
                style: sU,
                children: pU + "\u2026"
              }).wordsWithComputedWidth,
              cU = AU(aU);
            return [cU.length > XU || MU(cU).width > Number(EU), cU]
          }, bU = 0, CU = vU.length - 1, rU = 0; bU <= CU && rU <= vU.length - 1;) {
          var TU = Math.floor((bU + CU) / 2),
            fU = QU(VU(TU - 1), 2),
            WU = fU[0],
            qU = fU[1],
            lU = QU(VU(TU), 1)[0];
          if (WU || lU || (bU = TU + 1), WU && lU && (CU = TU - 1), !WU && lU) {
            KU = qU;
            break
          }
          rU++
        }
        return KU || nU
      },
      OU = function(UU) {
        return [{
          words: XU()(UU) ? [] : UU.toString().split(gU)
        }]
      },
      Up = function(UU) {
        var pU = UU.width,
          aU = UU.scaleToFit,
          EU = UU.children,
          cU = UU.style,
          XU = UU.breakAll,
          dU = UU.maxLines;
        if ((pU || aU) && !sU.b.isSsr) {
          var HU, hU, DU = mU({
            breakAll: XU,
            children: EU,
            style: cU
          });
          return DU ? (HU = DU.wordsWithComputedWidth, hU = DU.spaceWidth, wU({
            breakAll: XU,
            children: EU,
            maxLines: dU,
            style: cU
          }, HU, hU, pU, aU)) : OU(EU)
        }
        return OU(EU)
      },
      pp = "#808080",
      ap = function(UU) {
        var pU = UU.x,
          aU = void 0 === pU ? 0 : pU,
          cU = UU.y,
          XU = void 0 === cU ? 0 : cU,
          sU = UU.lineHeight,
          DU = void 0 === sU ? "1em" : sU,
          vU = UU.capHeight,
          AU = void 0 === vU ? "0.71em" : vU,
          nU = UU.scaleToFit,
          MU = void 0 !== nU && nU,
          KU = UU.textAnchor,
          VU = void 0 === KU ? "start" : KU,
          bU = UU.verticalAnchor,
          CU = void 0 === bU ? "end" : bU,
          rU = UU.fill,
          TU = void 0 === rU ? pp : rU,
          fU = jU(UU, GU),
          WU = (0, EU.useMemo)((function() {
            return Up({
              breakAll: fU.breakAll,
              children: fU.children,
              maxLines: fU.maxLines,
              scaleToFit: MU,
              style: fU.style,
              width: fU.width
            })
          }), [fU.breakAll, fU.children, fU.maxLines, MU, fU.style, fU.width]),
          qU = fU.dx,
          lU = fU.dy,
          RU = fU.angle,
          FU = fU.className,
          PU = fU.breakAll,
          IU = jU(fU, SU);
        if (!(0, HU.w)(aU) || !(0, HU.w)(XU)) return null;
        var ZU, xU = aU + ((0, HU.y)(qU) ? qU : 0),
          zU = XU + ((0, HU.y)(lU) ? lU : 0);
        switch (CU) {
          case "start":
            ZU = LU("calc(".concat(AU, ")"));
            break;
          case "middle":
            ZU = LU("calc(".concat((WU.length - 1) / 2, " * -").concat(DU, " + (").concat(AU, " / 2))"));
            break;
          default:
            ZU = LU("calc(".concat(WU.length - 1, " * -").concat(DU, ")"))
        }
        var BU = [];
        if (MU) {
          var uU = WU[0].width,
            YU = fU.width;
          BU.push("scale(".concat(((0, HU.y)(YU) ? YU / uU : 1) / uU, ")"))
        }
        return RU && BU.push("rotate(".concat(RU, ", ").concat(xU, ", ").concat(zU, ")")), BU.length && (IU.transform = BU.join(" ")), EU.createElement("text", iU({}, (0, hU.c)(IU, !0), {
          x: xU,
          y: zU,
          className: (0, dU.d)("recharts-text", FU),
          textAnchor: VU,
          fill: TU.includes("url") ? pp : TU
        }), WU.map((function(UU, pU) {
          var aU = UU.words.join(PU ? "" : " ");
          return EU.createElement("tspan", {
            x: xU,
            dy: 0 === pU ? ZU : DU,
            key: "".concat(aU, "-").concat(pU)
          }, aU)
        })))
      }
  },
  9877: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => Vp
    });
    var EU = aU(76),
      cU = aU(9388),
      XU = aU.n(cU),
      dU = aU(9292),
      HU = aU.n(dU),
      sU = aU(8964),
      hU = aU(9051);

    function DU(UU) {
      return DU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, DU(UU)
    }

    function vU() {
      return vU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, vU.apply(this, arguments)
    }

    function AU(UU, pU) {
      return bU(UU) || VU(UU, pU) || MU(UU, pU) || nU()
    }

    function nU() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function MU(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return KU(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? KU(UU, pU) : void 0
      }
    }

    function KU(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function VU(UU, pU) {
      var aU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (null != aU) {
        var EU, cU, XU, dU, HU = [],
          sU = !0,
          hU = !1;
        try {
          if (XU = (aU = aU.call(UU)).next, 0 === pU) {
            if (Object(aU) !== aU) return;
            sU = !1
          } else
            for (; !(sU = (EU = XU.call(aU)).done) && (HU.push(EU.value), HU.length !== pU); sU = !0);
        } catch (UU) {
          hU = !0, cU = UU
        } finally {
          try {
            if (!sU && null != aU.return && (dU = aU.return(), Object(dU) !== dU)) return
          } finally {
            if (hU) throw cU
          }
        }
        return HU
      }
    }

    function bU(UU) {
      if (Array.isArray(UU)) return UU
    }

    function CU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function rU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? CU(Object(aU), !0).forEach((function(pU) {
          TU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : CU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function TU(UU, pU, aU) {
      return (pU = fU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function fU(UU) {
      var pU = WU(UU, "string");
      return "symbol" == DU(pU) ? pU : pU + ""
    }

    function WU(UU, pU) {
      if ("object" != DU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != DU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function qU(UU) {
      return Array.isArray(UU) && (0, hU.w)(UU[0]) && (0, hU.w)(UU[1]) ? UU.join(" ~ ") : UU
    }
    var lU = function(UU) {
      var pU = UU.separator,
        aU = void 0 === pU ? " : " : pU,
        cU = UU.contentStyle,
        dU = void 0 === cU ? {} : cU,
        DU = UU.itemStyle,
        nU = void 0 === DU ? {} : DU,
        MU = UU.labelStyle,
        KU = void 0 === MU ? {} : MU,
        VU = UU.payload,
        bU = UU.formatter,
        CU = UU.itemSorter,
        TU = UU.wrapperClassName,
        fU = UU.labelClassName,
        WU = UU.label,
        lU = UU.labelFormatter,
        RU = UU.accessibilityLayer,
        FU = void 0 !== RU && RU,
        PU = rU({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, dU),
        IU = rU({
          margin: 0
        }, KU),
        ZU = !HU()(WU),
        xU = ZU ? WU : "",
        zU = (0, sU.d)("recharts-default-tooltip", TU),
        BU = (0, sU.d)("recharts-tooltip-label", fU);
      ZU && lU && void 0 !== VU && null !== VU && (xU = lU(WU, VU));
      var uU = FU ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return EU.createElement("div", vU({
        className: zU,
        style: PU
      }, uU), EU.createElement("p", {
        className: BU,
        style: IU
      }, EU.isValidElement(xU) ? xU : "".concat(xU)), function() {
        if (VU && VU.length) {
          var UU = (CU ? XU()(VU, CU) : VU).map((function(UU, pU) {
            if ("none" === UU.type) return null;
            var cU = rU({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: UU.color || "#000"
              }, nU),
              XU = UU.formatter || bU || qU,
              dU = UU.value,
              HU = UU.name,
              sU = dU,
              DU = HU;
            if (XU && null != sU && null != DU) {
              var vU = XU(dU, HU, UU, pU, VU);
              if (Array.isArray(vU)) {
                var MU = AU(vU, 2);
                sU = MU[0], DU = MU[1]
              } else sU = vU
            }
            return EU.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(pU),
              style: cU
            }, (0, hU.w)(DU) ? EU.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, DU) : null, (0, hU.w)(DU) ? EU.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, aU) : null, EU.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, sU), EU.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, UU.unit || ""))
          }));
          return EU.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, UU)
        }
        return null
      }())
    };

    function RU(UU) {
      return RU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, RU(UU)
    }

    function FU(UU, pU, aU) {
      return (pU = PU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function PU(UU) {
      var pU = IU(UU, "string");
      return "symbol" == RU(pU) ? pU : pU + ""
    }

    function IU(UU, pU) {
      if ("object" != RU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != RU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var ZU = "recharts-tooltip-wrapper",
      xU = {
        visibility: "hidden"
      };

    function zU(UU) {
      var pU = UU.coordinate,
        aU = UU.translateX,
        EU = UU.translateY;
      return (0, sU.d)(ZU, FU(FU(FU(FU({}, "".concat(ZU, "-right"), (0, hU.y)(aU) && pU && (0, hU.y)(pU.x) && aU >= pU.x), "".concat(ZU, "-left"), (0, hU.y)(aU) && pU && (0, hU.y)(pU.x) && aU < pU.x), "".concat(ZU, "-bottom"), (0, hU.y)(EU) && pU && (0, hU.y)(pU.y) && EU >= pU.y), "".concat(ZU, "-top"), (0, hU.y)(EU) && pU && (0, hU.y)(pU.y) && EU < pU.y))
    }

    function BU(UU) {
      var pU = UU.allowEscapeViewBox,
        aU = UU.coordinate,
        EU = UU.key,
        cU = UU.offsetTopLeft,
        XU = UU.position,
        dU = UU.reverseDirection,
        HU = UU.tooltipDimension,
        sU = UU.viewBox,
        DU = UU.viewBoxDimension;
      if (XU && (0, hU.y)(XU[EU])) return XU[EU];
      var vU = aU[EU] - HU - cU,
        AU = aU[EU] + cU;
      return pU[EU] ? dU[EU] ? vU : AU : dU[EU] ? vU < sU[EU] ? Math.max(AU, sU[EU]) : Math.max(vU, sU[EU]) : AU + HU > sU[EU] + DU ? Math.max(vU, sU[EU]) : Math.max(AU, sU[EU])
    }

    function uU(UU) {
      var pU = UU.translateX,
        aU = UU.translateY;
      return {
        transform: UU.useTranslate3d ? "translate3d(".concat(pU, "px, ").concat(aU, "px, 0)") : "translate(".concat(pU, "px, ").concat(aU, "px)")
      }
    }

    function YU(UU) {
      var pU, aU, EU = UU.allowEscapeViewBox,
        cU = UU.coordinate,
        XU = UU.offsetTopLeft,
        dU = UU.position,
        HU = UU.reverseDirection,
        sU = UU.tooltipBox,
        hU = UU.useTranslate3d,
        DU = UU.viewBox;
      return {
        cssProperties: sU.height > 0 && sU.width > 0 && cU ? uU({
          translateX: pU = BU({
            allowEscapeViewBox: EU,
            coordinate: cU,
            key: "x",
            offsetTopLeft: XU,
            position: dU,
            reverseDirection: HU,
            tooltipDimension: sU.width,
            viewBox: DU,
            viewBoxDimension: DU.width
          }),
          translateY: aU = BU({
            allowEscapeViewBox: EU,
            coordinate: cU,
            key: "y",
            offsetTopLeft: XU,
            position: dU,
            reverseDirection: HU,
            tooltipDimension: sU.height,
            viewBox: DU,
            viewBoxDimension: DU.height
          }),
          useTranslate3d: hU
        }) : xU,
        cssClasses: zU({
          translateX: pU,
          translateY: aU,
          coordinate: cU
        })
      }
    }

    function NU(UU) {
      return NU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, NU(UU)
    }

    function LU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function GU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? LU(Object(aU), !0).forEach((function(pU) {
          kU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : LU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function SU(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function iU(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, oU(EU.key), EU)
      }
    }

    function jU(UU, pU) {
      if (pU && ("object" === NU(pU) || "function" === typeof pU)) return pU;
      if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
      return eU(UU)
    }

    function eU(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function QU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (QU = function() {
        return !!UU
      })()
    }

    function tU(UU) {
      return tU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, tU(UU)
    }

    function JU(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
      UU.prototype = Object.create(pU && pU.prototype, {
        constructor: {
          value: UU,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), pU && yU(UU, pU)
    }

    function yU(UU, pU) {
      return yU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
        return UU.__proto__ = pU, UU
      }, yU(UU, pU)
    }

    function kU(UU, pU, aU) {
      return (pU = oU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function oU(UU) {
      var pU = gU(UU, "string");
      return "symbol" == NU(pU) ? pU : pU + ""
    }

    function gU(UU, pU) {
      if ("object" != NU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != NU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var mU = function(UU) {
        function pU() {
          var UU, aU, EU, cU;
          SU(this, pU);
          for (var XU = arguments.length, dU = new Array(XU), HU = 0; HU < XU; HU++) dU[HU] = arguments[HU];
          return aU = this, EU = pU, cU = [].concat(dU), EU = tU(EU), kU(UU = jU(aU, QU() ? Reflect.construct(EU, cU || [], tU(aU).constructor) : EU.apply(aU, cU)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), kU(UU, "handleKeyDown", (function(pU) {
            var aU, EU, cU, XU;
            "Escape" === pU.key && UU.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (aU = null === (EU = UU.props.coordinate) || void 0 === EU ? void 0 : EU.x) && void 0 !== aU ? aU : 0,
                y: null !== (cU = null === (XU = UU.props.coordinate) || void 0 === XU ? void 0 : XU.y) && void 0 !== cU ? cU : 0
              }
            })
          })), UU
        }
        return JU(pU, UU), aU = pU, (cU = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var UU = this.wrapperNode.getBoundingClientRect();
              (Math.abs(UU.width - this.state.lastBoundingBox.width) > 1 || Math.abs(UU.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: UU.width,
                  height: UU.height
                }
              })
            } else - 1 === this.state.lastBoundingBox.width && -1 === this.state.lastBoundingBox.height || this.setState({
              lastBoundingBox: {
                width: -1,
                height: -1
              }
            })
          }
        }, {
          key: "componentDidMount",
          value: function() {
            document.addEventListener("keydown", this.handleKeyDown), this.updateBBox()
          }
        }, {
          key: "componentWillUnmount",
          value: function() {
            document.removeEventListener("keydown", this.handleKeyDown)
          }
        }, {
          key: "componentDidUpdate",
          value: function() {
            var UU, pU;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (UU = this.props.coordinate) || void 0 === UU ? void 0 : UU.x) === this.state.dismissedAtCoordinate.x && (null === (pU = this.props.coordinate) || void 0 === pU ? void 0 : pU.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var UU = this,
              pU = this.props,
              aU = pU.active,
              cU = pU.allowEscapeViewBox,
              XU = pU.animationDuration,
              dU = pU.animationEasing,
              HU = pU.children,
              sU = pU.coordinate,
              hU = pU.hasPayload,
              DU = pU.isAnimationActive,
              vU = pU.offset,
              AU = pU.position,
              nU = pU.reverseDirection,
              MU = pU.useTranslate3d,
              KU = pU.viewBox,
              VU = pU.wrapperStyle,
              bU = YU({
                allowEscapeViewBox: cU,
                coordinate: sU,
                offsetTopLeft: vU,
                position: AU,
                reverseDirection: nU,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: MU,
                viewBox: KU
              }),
              CU = bU.cssClasses,
              rU = bU.cssProperties,
              TU = GU(GU({
                transition: DU && aU ? "transform ".concat(XU, "ms ").concat(dU) : void 0
              }, rU), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && aU && hU ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, VU);
            return EU.createElement("div", {
              tabIndex: -1,
              className: CU,
              style: TU,
              ref: function(pU) {
                UU.wrapperNode = pU
              }
            }, HU)
          }
        }]) && iU(aU.prototype, cU), XU && iU(aU, XU), Object.defineProperty(aU, "prototype", {
          writable: !1
        }), aU;
        var aU, cU, XU
      }(EU.PureComponent),
      wU = aU(9882),
      OU = aU(9884);

    function Up(UU) {
      return Up = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, Up(UU)
    }

    function pp(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function ap(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? pp(Object(aU), !0).forEach((function(pU) {
          vp(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : pp(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function Ep(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function cp(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, Ap(EU.key), EU)
      }
    }

    function Xp(UU, pU) {
      if (pU && ("object" === Up(pU) || "function" === typeof pU)) return pU;
      if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
      return dp(UU)
    }

    function dp(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function Hp() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (Hp = function() {
        return !!UU
      })()
    }

    function sp(UU) {
      return sp = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, sp(UU)
    }

    function hp(UU, pU) {
      if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
      UU.prototype = Object.create(pU && pU.prototype, {
        constructor: {
          value: UU,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), pU && Dp(UU, pU)
    }

    function Dp(UU, pU) {
      return Dp = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
        return UU.__proto__ = pU, UU
      }, Dp(UU, pU)
    }

    function vp(UU, pU, aU) {
      return (pU = Ap(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function Ap(UU) {
      var pU = np(UU, "string");
      return "symbol" == Up(pU) ? pU : pU + ""
    }

    function np(UU, pU) {
      if ("object" != Up(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != Up(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function Mp(UU) {
      return UU.dataKey
    }

    function Kp(UU, pU) {
      return EU.isValidElement(UU) ? EU.cloneElement(UU, pU) : "function" === typeof UU ? EU.createElement(UU, pU) : EU.createElement(lU, pU)
    }
    var Vp = function(UU) {
      function pU() {
        return Ep(this, pU), UU = this, EU = arguments, aU = sp(aU = pU), Xp(UU, Hp() ? Reflect.construct(aU, EU || [], sp(UU).constructor) : aU.apply(UU, EU));
        var UU, aU, EU
      }
      return hp(pU, UU), aU = pU, (cU = [{
        key: "render",
        value: function() {
          var UU = this,
            pU = this.props,
            aU = pU.active,
            cU = pU.allowEscapeViewBox,
            XU = pU.animationDuration,
            dU = pU.animationEasing,
            HU = pU.content,
            sU = pU.coordinate,
            hU = pU.filterNull,
            DU = pU.isAnimationActive,
            vU = pU.offset,
            AU = pU.payload,
            nU = pU.payloadUniqBy,
            MU = pU.position,
            KU = pU.reverseDirection,
            VU = pU.useTranslate3d,
            bU = pU.viewBox,
            CU = pU.wrapperStyle,
            rU = null !== AU && void 0 !== AU ? AU : [];
          hU && rU.length && (rU = (0, OU.c)(AU.filter((function(pU) {
            return null != pU.value && (!0 !== pU.hide || UU.props.includeHidden)
          })), nU, Mp));
          var TU = rU.length > 0;
          return EU.createElement(mU, {
            allowEscapeViewBox: cU,
            animationDuration: XU,
            animationEasing: dU,
            isAnimationActive: DU,
            active: aU,
            coordinate: sU,
            hasPayload: TU,
            offset: vU,
            position: MU,
            reverseDirection: KU,
            useTranslate3d: VU,
            viewBox: bU,
            wrapperStyle: CU
          }, Kp(HU, ap(ap({}, this.props), {}, {
            payload: rU
          })))
        }
      }]) && cp(aU.prototype, cU), XU && cp(aU, XU), Object.defineProperty(aU, "prototype", {
        writable: !1
      }), aU;
      var aU, cU, XU
    }(EU.PureComponent);
    vp(Vp, "displayName", "Tooltip"), vp(Vp, "defaultProps", {
      accessibilityLayer: !1,
      allowEscapeViewBox: {
        x: !1,
        y: !1
      },
      animationDuration: 400,
      animationEasing: "ease",
      contentStyle: {},
      coordinate: {
        x: 0,
        y: 0
      },
      cursor: !0,
      cursorStyle: {},
      filterNull: !0,
      isAnimationActive: !wU.b.isSsr,
      itemStyle: {},
      labelStyle: {},
      offset: 10,
      reverseDirection: {
        x: !1,
        y: !1
      },
      separator: " : ",
      trigger: "hover",
      useTranslate3d: !1,
      viewBox: {
        x: 0,
        y: 0,
        height: 0,
        width: 0
      },
      wrapperStyle: {}
    })
  },
  9868: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU
    });
    var EU = aU(76),
      cU = aU(8964),
      XU = aU(9306),
      dU = ["children", "className"];

    function HU() {
      return HU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, HU.apply(this, arguments)
    }

    function sU(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = hU(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function hU(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if (Object.prototype.hasOwnProperty.call(UU, EU)) {
          if (pU.indexOf(EU) >= 0) continue;
          aU[EU] = UU[EU]
        } return aU
    }
    var DU = EU.forwardRef((function(UU, pU) {
      var aU = UU.children,
        hU = UU.className,
        DU = sU(UU, dU),
        vU = (0, cU.d)("recharts-layer", hU);
      return EU.createElement("g", HU({
        className: vU
      }, (0, XU.c)(DU, !0), {
        ref: pU
      }), aU)
    }))
  },
  9862: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => DU
    });
    var EU = aU(76),
      cU = aU(8964),
      XU = aU(9306),
      dU = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function HU() {
      return HU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, HU.apply(this, arguments)
    }

    function sU(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = hU(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function hU(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if (Object.prototype.hasOwnProperty.call(UU, EU)) {
          if (pU.indexOf(EU) >= 0) continue;
          aU[EU] = UU[EU]
        } return aU
    }

    function DU(UU) {
      var pU = UU.children,
        aU = UU.width,
        hU = UU.height,
        DU = UU.viewBox,
        vU = UU.className,
        AU = UU.style,
        nU = UU.title,
        MU = UU.desc,
        KU = sU(UU, dU),
        VU = DU || {
          width: aU,
          height: hU,
          x: 0,
          y: 0
        },
        bU = (0, cU.d)("recharts-surface", vU);
      return EU.createElement("svg", HU({}, (0, XU.c)(KU, !0, "svg"), {
        className: bU,
        width: aU,
        height: hU,
        style: AU,
        viewBox: "".concat(VU.x, " ").concat(VU.y, " ").concat(VU.width, " ").concat(VU.height)
      }), EU.createElement("title", null, nU), EU.createElement("desc", null, MU), pU)
    }
  },
  10254: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => rU,
      f: () => WU,
      i: () => IU,
      m: () => PU,
      p: () => TU,
      q: () => FU,
      t: () => RU,
      v: () => fU,
      x: () => lU,
      A: () => qU
    });
    var EU = aU(76),
      cU = aU(9860),
      XU = aU(10256),
      dU = aU.n(XU),
      HU = aU(10172),
      sU = aU.n(HU),
      hU = aU(9103),
      DU = aU.n(hU)()((function(UU) {
        return {
          x: UU.left,
          y: UU.top,
          width: UU.width,
          height: UU.height
        }
      }), (function(UU) {
        return ["l", UU.left, "t", UU.top, "w", UU.width, "h", UU.height].join("")
      })),
      vU = aU(9051);
    var AU = (0, EU.createContext)(void 0),
      nU = (0, EU.createContext)(void 0),
      MU = (0, EU.createContext)(void 0),
      KU = (0, EU.createContext)({}),
      VU = (0, EU.createContext)(void 0),
      bU = (0, EU.createContext)(0),
      CU = (0, EU.createContext)(0),
      rU = function(UU) {
        var pU = UU.state,
          aU = pU.xAxisMap,
          cU = pU.yAxisMap,
          XU = pU.offset,
          dU = UU.clipPathId,
          HU = UU.children,
          sU = UU.width,
          hU = UU.height,
          vU = DU(XU);
        return EU.createElement(AU.Provider, {
          value: aU
        }, EU.createElement(nU.Provider, {
          value: cU
        }, EU.createElement(KU.Provider, {
          value: XU
        }, EU.createElement(MU.Provider, {
          value: vU
        }, EU.createElement(VU.Provider, {
          value: dU
        }, EU.createElement(bU.Provider, {
          value: hU
        }, EU.createElement(CU.Provider, {
          value: sU
        }, HU)))))))
      },
      TU = function() {
        return (0, EU.useContext)(VU)
      };
    var fU = function(UU) {
        var pU = (0, EU.useContext)(AU);
        null == pU && (0, cU.d)(!1);
        var aU = pU[UU];
        return null == aU && (0, cU.d)(!1), aU
      },
      WU = function() {
        var UU = (0, EU.useContext)(AU);
        return (0, vU.i)(UU)
      },
      qU = function() {
        var UU = (0, EU.useContext)(nU);
        return dU()(UU, (function(UU) {
          return sU()(UU.domain, Number.isFinite)
        })) || (0, vU.i)(UU)
      },
      lU = function(UU) {
        var pU = (0, EU.useContext)(nU);
        null == pU && (0, cU.d)(!1);
        var aU = pU[UU];
        return null == aU && (0, cU.d)(!1), aU
      },
      RU = function() {
        return (0, EU.useContext)(MU)
      },
      FU = function() {
        return (0, EU.useContext)(KU)
      },
      PU = function() {
        return (0, EU.useContext)(CU)
      },
      IU = function() {
        return (0, EU.useContext)(bU)
      }
  },
  10273: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => OU
    });
    var EU = aU(76);

    function cU() {}

    function XU(UU, pU, aU) {
      UU._context.bezierCurveTo((2 * UU._x0 + UU._x1) / 3, (2 * UU._y0 + UU._y1) / 3, (UU._x0 + 2 * UU._x1) / 3, (UU._y0 + 2 * UU._y1) / 3, (UU._x0 + 4 * UU._x1 + pU) / 6, (UU._y0 + 4 * UU._y1 + aU) / 6)
    }

    function dU(UU) {
      this._context = UU
    }

    function HU(UU) {
      this._context = UU
    }

    function sU(UU) {
      this._context = UU
    }
    dU.prototype = {
      areaStart: function() {
        this._line = 0
      },
      areaEnd: function() {
        this._line = NaN
      },
      lineStart: function() {
        this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0
      },
      lineEnd: function() {
        switch (this._point) {
          case 3:
            XU(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(UU, pU) {
        switch (UU = +UU, pU = +pU, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(UU, pU) : this._context.moveTo(UU, pU);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            XU(this, UU, pU)
        }
        this._x0 = this._x1, this._x1 = UU, this._y0 = this._y1, this._y1 = pU
      }
    }, HU.prototype = {
      areaStart: cU,
      areaEnd: cU,
      lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN, this._point = 0
      },
      lineEnd: function() {
        switch (this._point) {
          case 1:
            this._context.moveTo(this._x2, this._y2), this._context.closePath();
            break;
          case 2:
            this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3), this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3), this._context.closePath();
            break;
          case 3:
            this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4)
        }
      },
      point: function(UU, pU) {
        switch (UU = +UU, pU = +pU, this._point) {
          case 0:
            this._point = 1, this._x2 = UU, this._y2 = pU;
            break;
          case 1:
            this._point = 2, this._x3 = UU, this._y3 = pU;
            break;
          case 2:
            this._point = 3, this._x4 = UU, this._y4 = pU, this._context.moveTo((this._x0 + 4 * this._x1 + UU) / 6, (this._y0 + 4 * this._y1 + pU) / 6);
            break;
          default:
            XU(this, UU, pU)
        }
        this._x0 = this._x1, this._x1 = UU, this._y0 = this._y1, this._y1 = pU
      }
    }, sU.prototype = {
      areaStart: function() {
        this._line = 0
      },
      areaEnd: function() {
        this._line = NaN
      },
      lineStart: function() {
        this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0
      },
      lineEnd: function() {
        (this._line || 0 !== this._line && 3 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(UU, pU) {
        switch (UU = +UU, pU = +pU, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var aU = (this._x0 + 4 * this._x1 + UU) / 6,
              EU = (this._y0 + 4 * this._y1 + pU) / 6;
            this._line ? this._context.lineTo(aU, EU) : this._context.moveTo(aU, EU);
            break;
          case 3:
            this._point = 4;
          default:
            XU(this, UU, pU)
        }
        this._x0 = this._x1, this._x1 = UU, this._y0 = this._y1, this._y1 = pU
      }
    };
    class hU {
      constructor(UU, pU) {
        this._context = UU, this._x = pU
      }
      areaStart() {
        this._line = 0
      }
      areaEnd() {
        this._line = NaN
      }
      lineStart() {
        this._point = 0
      }
      lineEnd() {
        (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      }
      point(UU, pU) {
        switch (UU = +UU, pU = +pU, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(UU, pU) : this._context.moveTo(UU, pU);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + UU) / 2, this._y0, this._x0, pU, UU, pU) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + pU) / 2, UU, this._y0, UU, pU)
        }
        this._x0 = UU, this._y0 = pU
      }
    }

    function DU(UU) {
      this._context = UU
    }

    function vU(UU) {
      this._context = UU
    }

    function AU(UU) {
      return new vU(UU)
    }

    function nU(UU) {
      return UU < 0 ? -1 : 1
    }

    function MU(UU, pU, aU) {
      var EU = UU._x1 - UU._x0,
        cU = pU - UU._x1,
        XU = (UU._y1 - UU._y0) / (EU || cU < 0 && -0),
        dU = (aU - UU._y1) / (cU || EU < 0 && -0),
        HU = (XU * cU + dU * EU) / (EU + cU);
      return (nU(XU) + nU(dU)) * Math.min(Math.abs(XU), Math.abs(dU), .5 * Math.abs(HU)) || 0
    }

    function KU(UU, pU) {
      var aU = UU._x1 - UU._x0;
      return aU ? (3 * (UU._y1 - UU._y0) / aU - pU) / 2 : pU
    }

    function VU(UU, pU, aU) {
      var EU = UU._x0,
        cU = UU._y0,
        XU = UU._x1,
        dU = UU._y1,
        HU = (XU - EU) / 3;
      UU._context.bezierCurveTo(EU + HU, cU + HU * pU, XU - HU, dU - HU * aU, XU, dU)
    }

    function bU(UU) {
      this._context = UU
    }

    function CU(UU) {
      this._context = new rU(UU)
    }

    function rU(UU) {
      this._context = UU
    }

    function TU(UU) {
      this._context = UU
    }

    function fU(UU) {
      var pU, aU, EU = UU.length - 1,
        cU = new Array(EU),
        XU = new Array(EU),
        dU = new Array(EU);
      for (cU[0] = 0, XU[0] = 2, dU[0] = UU[0] + 2 * UU[1], pU = 1; pU < EU - 1; ++pU) cU[pU] = 1, XU[pU] = 4, dU[pU] = 4 * UU[pU] + 2 * UU[pU + 1];
      for (cU[EU - 1] = 2, XU[EU - 1] = 7, dU[EU - 1] = 8 * UU[EU - 1] + UU[EU], pU = 1; pU < EU; ++pU) aU = cU[pU] / XU[pU - 1], XU[pU] -= aU, dU[pU] -= aU * dU[pU - 1];
      for (cU[EU - 1] = dU[EU - 1] / XU[EU - 1], pU = EU - 2; pU >= 0; --pU) cU[pU] = (dU[pU] - cU[pU + 1]) / XU[pU];
      for (XU[EU - 1] = (UU[EU] + cU[EU - 1]) / 2, pU = 0; pU < EU - 1; ++pU) XU[pU] = 2 * UU[pU + 1] - cU[pU + 1];
      return [cU, XU]
    }

    function WU(UU, pU) {
      this._context = UU, this._t = pU
    }
    DU.prototype = {
      areaStart: cU,
      areaEnd: cU,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(UU, pU) {
        UU = +UU, pU = +pU, this._point ? this._context.lineTo(UU, pU) : (this._point = 1, this._context.moveTo(UU, pU))
      }
    }, vU.prototype = {
      areaStart: function() {
        this._line = 0
      },
      areaEnd: function() {
        this._line = NaN
      },
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(UU, pU) {
        switch (UU = +UU, pU = +pU, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(UU, pU) : this._context.moveTo(UU, pU);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(UU, pU)
        }
      }
    }, bU.prototype = {
      areaStart: function() {
        this._line = 0
      },
      areaEnd: function() {
        this._line = NaN
      },
      lineStart: function() {
        this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0
      },
      lineEnd: function() {
        switch (this._point) {
          case 2:
            this._context.lineTo(this._x1, this._y1);
            break;
          case 3:
            VU(this, this._t0, KU(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(UU, pU) {
        var aU = NaN;
        if (pU = +pU, (UU = +UU) !== this._x1 || pU !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(UU, pU) : this._context.moveTo(UU, pU);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, VU(this, KU(this, aU = MU(this, UU, pU)), aU);
              break;
            default:
              VU(this, this._t0, aU = MU(this, UU, pU))
          }
          this._x0 = this._x1, this._x1 = UU, this._y0 = this._y1, this._y1 = pU, this._t0 = aU
        }
      }
    }, (CU.prototype = Object.create(bU.prototype)).point = function(UU, pU) {
      bU.prototype.point.call(this, pU, UU)
    }, rU.prototype = {
      moveTo: function(UU, pU) {
        this._context.moveTo(pU, UU)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(UU, pU) {
        this._context.lineTo(pU, UU)
      },
      bezierCurveTo: function(UU, pU, aU, EU, cU, XU) {
        this._context.bezierCurveTo(pU, UU, EU, aU, XU, cU)
      }
    }, TU.prototype = {
      areaStart: function() {
        this._line = 0
      },
      areaEnd: function() {
        this._line = NaN
      },
      lineStart: function() {
        this._x = [], this._y = []
      },
      lineEnd: function() {
        var UU = this._x,
          pU = this._y,
          aU = UU.length;
        if (aU)
          if (this._line ? this._context.lineTo(UU[0], pU[0]) : this._context.moveTo(UU[0], pU[0]), 2 === aU) this._context.lineTo(UU[1], pU[1]);
          else
            for (var EU = fU(UU), cU = fU(pU), XU = 0, dU = 1; dU < aU; ++XU, ++dU) this._context.bezierCurveTo(EU[0][XU], cU[0][XU], EU[1][XU], cU[1][XU], UU[dU], pU[dU]);
        (this._line || 0 !== this._line && 1 === aU) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(UU, pU) {
        this._x.push(+UU), this._y.push(+pU)
      }
    }, WU.prototype = {
      areaStart: function() {
        this._line = 0
      },
      areaEnd: function() {
        this._line = NaN
      },
      lineStart: function() {
        this._x = this._y = NaN, this._point = 0
      },
      lineEnd: function() {
        0 < this._t && this._t < 1 && 2 === this._point && this._context.lineTo(this._x, this._y), (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line)
      },
      point: function(UU, pU) {
        switch (UU = +UU, pU = +pU, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(UU, pU) : this._context.moveTo(UU, pU);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, pU), this._context.lineTo(UU, pU);
            else {
              var aU = this._x * (1 - this._t) + UU * this._t;
              this._context.lineTo(aU, this._y), this._context.lineTo(aU, pU)
            }
        }
        this._x = UU, this._y = pU
      }
    };
    var qU = aU(10133),
      lU = aU(10005),
      RU = aU(10012);

    function FU(UU) {
      return UU[0]
    }

    function PU(UU) {
      return UU[1]
    }

    function IU(UU, pU) {
      var aU = (0, lU.b)(!0),
        EU = null,
        cU = AU,
        XU = null,
        dU = (0, RU.b)(HU);

      function HU(HU) {
        var sU, hU, DU, vU = (HU = (0, qU.d)(HU)).length,
          AU = !1;
        for (null == EU && (XU = cU(DU = dU())), sU = 0; sU <= vU; ++sU) !(sU < vU && aU(hU = HU[sU], sU, HU)) === AU && ((AU = !AU) ? XU.lineStart() : XU.lineEnd()), AU && XU.point(+UU(hU, sU, HU), +pU(hU, sU, HU));
        if (DU) return XU = null, DU + "" || null
      }
      return UU = "function" === typeof UU ? UU : void 0 === UU ? FU : (0, lU.b)(UU), pU = "function" === typeof pU ? pU : void 0 === pU ? PU : (0, lU.b)(pU), HU.x = function(pU) {
        return arguments.length ? (UU = "function" === typeof pU ? pU : (0, lU.b)(+pU), HU) : UU
      }, HU.y = function(UU) {
        return arguments.length ? (pU = "function" === typeof UU ? UU : (0, lU.b)(+UU), HU) : pU
      }, HU.defined = function(UU) {
        return arguments.length ? (aU = "function" === typeof UU ? UU : (0, lU.b)(!!UU), HU) : aU
      }, HU.curve = function(UU) {
        return arguments.length ? (cU = UU, null != EU && (XU = cU(EU)), HU) : cU
      }, HU.context = function(UU) {
        return arguments.length ? (null == UU ? EU = XU = null : XU = cU(EU = UU), HU) : EU
      }, HU
    }

    function ZU(UU, pU, aU) {
      var EU = null,
        cU = (0, lU.b)(!0),
        XU = null,
        dU = AU,
        HU = null,
        sU = (0, RU.b)(hU);

      function hU(hU) {
        var DU, vU, AU, nU, MU, KU = (hU = (0, qU.d)(hU)).length,
          VU = !1,
          bU = new Array(KU),
          CU = new Array(KU);
        for (null == XU && (HU = dU(MU = sU())), DU = 0; DU <= KU; ++DU) {
          if (!(DU < KU && cU(nU = hU[DU], DU, hU)) === VU)
            if (VU = !VU) vU = DU, HU.areaStart(), HU.lineStart();
            else {
              for (HU.lineEnd(), HU.lineStart(), AU = DU - 1; AU >= vU; --AU) HU.point(bU[AU], CU[AU]);
              HU.lineEnd(), HU.areaEnd()
            } VU && (bU[DU] = +UU(nU, DU, hU), CU[DU] = +pU(nU, DU, hU), HU.point(EU ? +EU(nU, DU, hU) : bU[DU], aU ? +aU(nU, DU, hU) : CU[DU]))
        }
        if (MU) return HU = null, MU + "" || null
      }

      function DU() {
        return IU().defined(cU).curve(dU).context(XU)
      }
      return UU = "function" === typeof UU ? UU : void 0 === UU ? FU : (0, lU.b)(+UU), pU = "function" === typeof pU ? pU : void 0 === pU ? (0, lU.b)(0) : (0, lU.b)(+pU), aU = "function" === typeof aU ? aU : void 0 === aU ? PU : (0, lU.b)(+aU), hU.x = function(pU) {
        return arguments.length ? (UU = "function" === typeof pU ? pU : (0, lU.b)(+pU), EU = null, hU) : UU
      }, hU.x0 = function(pU) {
        return arguments.length ? (UU = "function" === typeof pU ? pU : (0, lU.b)(+pU), hU) : UU
      }, hU.x1 = function(UU) {
        return arguments.length ? (EU = null == UU ? null : "function" === typeof UU ? UU : (0, lU.b)(+UU), hU) : EU
      }, hU.y = function(UU) {
        return arguments.length ? (pU = "function" === typeof UU ? UU : (0, lU.b)(+UU), aU = null, hU) : pU
      }, hU.y0 = function(UU) {
        return arguments.length ? (pU = "function" === typeof UU ? UU : (0, lU.b)(+UU), hU) : pU
      }, hU.y1 = function(UU) {
        return arguments.length ? (aU = null == UU ? null : "function" === typeof UU ? UU : (0, lU.b)(+UU), hU) : aU
      }, hU.lineX0 = hU.lineY0 = function() {
        return DU().x(UU).y(pU)
      }, hU.lineY1 = function() {
        return DU().x(UU).y(aU)
      }, hU.lineX1 = function() {
        return DU().x(EU).y(pU)
      }, hU.defined = function(UU) {
        return arguments.length ? (cU = "function" === typeof UU ? UU : (0, lU.b)(!!UU), hU) : cU
      }, hU.curve = function(UU) {
        return arguments.length ? (dU = UU, null != XU && (HU = dU(XU)), hU) : dU
      }, hU.context = function(UU) {
        return arguments.length ? (null == UU ? XU = HU = null : HU = dU(XU = UU), hU) : XU
      }, hU
    }
    var xU = aU(9963),
      zU = aU.n(xU),
      BU = aU(9141),
      uU = aU.n(BU),
      YU = aU(8964),
      NU = aU(9336),
      LU = aU(9306),
      GU = aU(9051);

    function SU(UU) {
      return SU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, SU(UU)
    }

    function iU() {
      return iU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, iU.apply(this, arguments)
    }

    function jU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function eU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? jU(Object(aU), !0).forEach((function(pU) {
          QU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : jU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function QU(UU, pU, aU) {
      return (pU = tU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function tU(UU) {
      var pU = JU(UU, "string");
      return "symbol" == SU(pU) ? pU : pU + ""
    }

    function JU(UU, pU) {
      if ("object" != SU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != SU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var yU = {
        curveBasisClosed: function(UU) {
          return new HU(UU)
        },
        curveBasisOpen: function(UU) {
          return new sU(UU)
        },
        curveBasis: function(UU) {
          return new dU(UU)
        },
        curveBumpX: function(UU) {
          return new hU(UU, !0)
        },
        curveBumpY: function(UU) {
          return new hU(UU, !1)
        },
        curveLinearClosed: function(UU) {
          return new DU(UU)
        },
        curveLinear: AU,
        curveMonotoneX: function(UU) {
          return new bU(UU)
        },
        curveMonotoneY: function(UU) {
          return new CU(UU)
        },
        curveNatural: function(UU) {
          return new TU(UU)
        },
        curveStep: function(UU) {
          return new WU(UU, .5)
        },
        curveStepAfter: function(UU) {
          return new WU(UU, 1)
        },
        curveStepBefore: function(UU) {
          return new WU(UU, 0)
        }
      },
      kU = function(UU) {
        return UU.x === +UU.x && UU.y === +UU.y
      },
      oU = function(UU) {
        return UU.x
      },
      gU = function(UU) {
        return UU.y
      },
      mU = function(UU, pU) {
        if (uU()(UU)) return UU;
        var aU = "curve".concat(zU()(UU));
        return "curveMonotone" !== aU && "curveBump" !== aU || !pU ? yU[aU] || AU : yU["".concat(aU).concat("vertical" === pU ? "Y" : "X")]
      },
      wU = function(UU) {
        var pU, aU = UU.type,
          EU = void 0 === aU ? "linear" : aU,
          cU = UU.points,
          XU = void 0 === cU ? [] : cU,
          dU = UU.baseLine,
          HU = UU.layout,
          sU = UU.connectNulls,
          hU = void 0 !== sU && sU,
          DU = mU(EU, HU),
          vU = hU ? XU.filter((function(UU) {
            return kU(UU)
          })) : XU;
        if (Array.isArray(dU)) {
          var AU = hU ? dU.filter((function(UU) {
              return kU(UU)
            })) : dU,
            nU = vU.map((function(UU, pU) {
              return eU(eU({}, UU), {}, {
                base: AU[pU]
              })
            }));
          return (pU = "vertical" === HU ? ZU().y(gU).x1(oU).x0((function(UU) {
            return UU.base.x
          })) : ZU().x(oU).y1(gU).y0((function(UU) {
            return UU.base.y
          }))).defined(kU).curve(DU), pU(nU)
        }
        return (pU = "vertical" === HU && (0, GU.y)(dU) ? ZU().y(gU).x1(oU).x0(dU) : (0, GU.y)(dU) ? ZU().x(oU).y1(gU).y0(dU) : IU().x(oU).y(gU)).defined(kU).curve(DU), pU(vU)
      },
      OU = function(UU) {
        var pU = UU.className,
          aU = UU.points,
          cU = UU.path,
          XU = UU.pathRef;
        if ((!aU || !aU.length) && !cU) return null;
        var dU = aU && aU.length ? wU(UU) : cU;
        return EU.createElement("path", iU({}, (0, LU.c)(UU, !1), (0, NU.o)(UU), {
          className: (0, YU.d)("recharts-curve", pU),
          d: dU,
          ref: XU
        }))
      }
  },
  10016: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => sU
    });
    var EU = aU(76),
      cU = aU(8964),
      XU = aU(9336),
      dU = aU(9306);

    function HU() {
      return HU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, HU.apply(this, arguments)
    }
    var sU = function(UU) {
      var pU = UU.cx,
        aU = UU.cy,
        sU = UU.r,
        hU = UU.className,
        DU = (0, cU.d)("recharts-dot", hU);
      return pU === +pU && aU === +aU && sU === +sU ? EU.createElement("circle", HU({}, (0, dU.c)(UU, !1), (0, XU.o)(UU), {
        className: DU,
        cx: pU,
        cy: aU,
        r: sU
      })) : null
    }
  },
  10024: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => WU,
      f: () => TU
    });
    var EU = aU(76),
      cU = aU(8964),
      XU = aU(10032),
      dU = aU(9306);

    function HU(UU) {
      return HU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, HU(UU)
    }

    function sU() {
      return sU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, sU.apply(this, arguments)
    }

    function hU() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function DU(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return vU(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? vU(UU, pU) : void 0
      }
    }

    function vU(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function AU(UU, pU) {
      var aU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (null != aU) {
        var EU, cU, XU, dU, HU = [],
          sU = !0,
          hU = !1;
        try {
          if (XU = (aU = aU.call(UU)).next, 0 === pU) {
            if (Object(aU) !== aU) return;
            sU = !1
          } else
            for (; !(sU = (EU = XU.call(aU)).done) && (HU.push(EU.value), HU.length !== pU); sU = !0);
        } catch (UU) {
          hU = !0, cU = UU
        } finally {
          try {
            if (!sU && null != aU.return && (dU = aU.return(), Object(dU) !== dU)) return
          } finally {
            if (hU) throw cU
          }
        }
        return HU
      }
    }

    function nU(UU) {
      if (Array.isArray(UU)) return UU
    }

    function MU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function KU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? MU(Object(aU), !0).forEach((function(pU) {
          VU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : MU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function VU(UU, pU, aU) {
      return (pU = bU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function bU(UU) {
      var pU = CU(UU, "string");
      return "symbol" == HU(pU) ? pU : pU + ""
    }

    function CU(UU, pU) {
      if ("object" != HU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != HU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var rU = function(UU, pU, aU, EU, cU) {
        var XU, dU = Math.min(Math.abs(aU) / 2, Math.abs(EU) / 2),
          HU = EU >= 0 ? 1 : -1,
          sU = aU >= 0 ? 1 : -1,
          hU = EU >= 0 && aU >= 0 || EU < 0 && aU < 0 ? 1 : 0;
        if (dU > 0 && cU instanceof Array) {
          for (var DU = [0, 0, 0, 0], vU = 0; vU < 4; vU++) DU[vU] = cU[vU] > dU ? dU : cU[vU];
          XU = "M".concat(UU, ",").concat(pU + HU * DU[0]), DU[0] > 0 && (XU += "A ".concat(DU[0], ",").concat(DU[0], ",0,0,").concat(hU, ",").concat(UU + sU * DU[0], ",").concat(pU)), XU += "L ".concat(UU + aU - sU * DU[1], ",").concat(pU), DU[1] > 0 && (XU += "A ".concat(DU[1], ",").concat(DU[1], ",0,0,").concat(hU, ",\n        ").concat(UU + aU, ",").concat(pU + HU * DU[1])), XU += "L ".concat(UU + aU, ",").concat(pU + EU - HU * DU[2]), DU[2] > 0 && (XU += "A ".concat(DU[2], ",").concat(DU[2], ",0,0,").concat(hU, ",\n        ").concat(UU + aU - sU * DU[2], ",").concat(pU + EU)), XU += "L ".concat(UU + sU * DU[3], ",").concat(pU + EU), DU[3] > 0 && (XU += "A ".concat(DU[3], ",").concat(DU[3], ",0,0,").concat(hU, ",\n        ").concat(UU, ",").concat(pU + EU - HU * DU[3])), XU += "Z"
        } else if (dU > 0 && cU === +cU && cU > 0) {
          var AU = Math.min(dU, cU);
          XU = "M ".concat(UU, ",").concat(pU + HU * AU, "\n            A ").concat(AU, ",").concat(AU, ",0,0,").concat(hU, ",").concat(UU + sU * AU, ",").concat(pU, "\n            L ").concat(UU + aU - sU * AU, ",").concat(pU, "\n            A ").concat(AU, ",").concat(AU, ",0,0,").concat(hU, ",").concat(UU + aU, ",").concat(pU + HU * AU, "\n            L ").concat(UU + aU, ",").concat(pU + EU - HU * AU, "\n            A ").concat(AU, ",").concat(AU, ",0,0,").concat(hU, ",").concat(UU + aU - sU * AU, ",").concat(pU + EU, "\n            L ").concat(UU + sU * AU, ",").concat(pU + EU, "\n            A ").concat(AU, ",").concat(AU, ",0,0,").concat(hU, ",").concat(UU, ",").concat(pU + EU - HU * AU, " Z")
        } else XU = "M ".concat(UU, ",").concat(pU, " h ").concat(aU, " v ").concat(EU, " h ").concat(-aU, " Z");
        return XU
      },
      TU = function(UU, pU) {
        if (!UU || !pU) return !1;
        var aU = UU.x,
          EU = UU.y,
          cU = pU.x,
          XU = pU.y,
          dU = pU.width,
          HU = pU.height;
        if (Math.abs(dU) > 0 && Math.abs(HU) > 0) {
          var sU = Math.min(cU, cU + dU),
            hU = Math.max(cU, cU + dU),
            DU = Math.min(XU, XU + HU),
            vU = Math.max(XU, XU + HU);
          return aU >= sU && aU <= hU && EU >= DU && EU <= vU
        }
        return !1
      },
      fU = {
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        radius: 0,
        isAnimationActive: !1,
        isUpdateAnimationActive: !1,
        animationBegin: 0,
        animationDuration: 1500,
        animationEasing: "ease"
      },
      WU = function(UU) {
        var pU, aU, HU = KU(KU({}, fU), UU),
          vU = (0, EU.useRef)(),
          MU = (0, EU.useState)(-1),
          VU = (aU = 2, nU(pU = MU) || AU(pU, aU) || DU(pU, aU) || hU()),
          bU = VU[0],
          CU = VU[1];
        (0, EU.useEffect)((function() {
          if (vU.current && vU.current.getTotalLength) try {
            var UU = vU.current.getTotalLength();
            UU && CU(UU)
          } catch (pU) {}
        }), []);
        var TU = HU.x,
          WU = HU.y,
          qU = HU.width,
          lU = HU.height,
          RU = HU.radius,
          FU = HU.className,
          PU = HU.animationEasing,
          IU = HU.animationDuration,
          ZU = HU.animationBegin,
          xU = HU.isAnimationActive,
          zU = HU.isUpdateAnimationActive;
        if (TU !== +TU || WU !== +WU || qU !== +qU || lU !== +lU || 0 === qU || 0 === lU) return null;
        var BU = (0, cU.d)("recharts-rectangle", FU);
        return zU ? EU.createElement(XU.c, {
          canBegin: bU > 0,
          from: {
            width: qU,
            height: lU,
            x: TU,
            y: WU
          },
          to: {
            width: qU,
            height: lU,
            x: TU,
            y: WU
          },
          duration: IU,
          animationEasing: PU,
          isActive: zU
        }, (function(UU) {
          var pU = UU.width,
            aU = UU.height,
            cU = UU.x,
            hU = UU.y;
          return EU.createElement(XU.c, {
            canBegin: bU > 0,
            from: "0px ".concat(-1 === bU ? 1 : bU, "px"),
            to: "".concat(bU, "px 0px"),
            attributeName: "strokeDasharray",
            nA: ZU,
            duration: IU,
            isActive: xU,
            easing: PU
          }, EU.createElement("path", sU({}, (0, dU.c)(HU, !0), {
            className: BU,
            d: rU(cU, hU, pU, aU, RU),
            ref: vU
          })))
        })) : EU.createElement("path", sU({}, (0, dU.c)(HU, !0), {
          className: BU,
          d: rU(TU, WU, qU, lU, RU)
        }))
      }
  },
  10230: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => TU
    });
    var EU = aU(76),
      cU = aU(8964),
      XU = aU(9306),
      dU = aU(10150),
      HU = aU(9051);

    function sU(UU) {
      return sU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, sU(UU)
    }

    function hU() {
      return hU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, hU.apply(this, arguments)
    }

    function DU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function vU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? DU(Object(aU), !0).forEach((function(pU) {
          AU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : DU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function AU(UU, pU, aU) {
      return (pU = nU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function nU(UU) {
      var pU = MU(UU, "string");
      return "symbol" == sU(pU) ? pU : pU + ""
    }

    function MU(UU, pU) {
      if ("object" != sU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != sU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var KU = function(UU, pU) {
        return (0, HU.D)(pU - UU) * Math.min(Math.abs(pU - UU), 359.999)
      },
      VU = function(UU) {
        var pU = UU.cx,
          aU = UU.cy,
          EU = UU.radius,
          cU = UU.angle,
          XU = UU.sign,
          HU = UU.isExternal,
          sU = UU.cornerRadius,
          hU = UU.cornerIsExternal,
          DU = sU * (HU ? 1 : -1) + EU,
          vU = Math.asin(sU / DU) / dU.c,
          AU = hU ? cU : cU + XU * vU,
          nU = hU ? cU - XU * vU : cU;
        return {
          center: (0, dU.j)(pU, aU, DU, AU),
          circleTangency: (0, dU.j)(pU, aU, EU, AU),
          lineTangency: (0, dU.j)(pU, aU, DU * Math.cos(vU * dU.c), nU),
          EA: vU
        }
      },
      bU = function(UU) {
        var pU = UU.cx,
          aU = UU.cy,
          EU = UU.innerRadius,
          cU = UU.outerRadius,
          XU = UU.startAngle,
          HU = UU.endAngle,
          sU = KU(XU, HU),
          hU = XU + sU,
          DU = (0, dU.j)(pU, aU, cU, XU),
          vU = (0, dU.j)(pU, aU, cU, hU),
          AU = "M ".concat(DU.x, ",").concat(DU.y, "\n    A ").concat(cU, ",").concat(cU, ",0,\n    ").concat(+(Math.abs(sU) > 180), ",").concat(+(XU > hU), ",\n    ").concat(vU.x, ",").concat(vU.y, "\n  ");
        if (EU > 0) {
          var nU = (0, dU.j)(pU, aU, EU, XU),
            MU = (0, dU.j)(pU, aU, EU, hU);
          AU += "L ".concat(MU.x, ",").concat(MU.y, "\n            A ").concat(EU, ",").concat(EU, ",0,\n            ").concat(+(Math.abs(sU) > 180), ",").concat(+(XU <= hU), ",\n            ").concat(nU.x, ",").concat(nU.y, " Z")
        } else AU += "L ".concat(pU, ",").concat(aU, " Z");
        return AU
      },
      CU = function(UU) {
        var pU = UU.cx,
          aU = UU.cy,
          EU = UU.innerRadius,
          cU = UU.outerRadius,
          XU = UU.cornerRadius,
          dU = UU.forceCornerRadius,
          sU = UU.cornerIsExternal,
          hU = UU.startAngle,
          DU = UU.endAngle,
          vU = (0, HU.D)(DU - hU),
          AU = VU({
            cx: pU,
            cy: aU,
            radius: cU,
            angle: hU,
            sign: vU,
            cornerRadius: XU,
            cornerIsExternal: sU
          }),
          nU = AU.circleTangency,
          MU = AU.lineTangency,
          KU = AU.EA,
          CU = VU({
            cx: pU,
            cy: aU,
            radius: cU,
            angle: DU,
            sign: -vU,
            cornerRadius: XU,
            cornerIsExternal: sU
          }),
          rU = CU.circleTangency,
          TU = CU.lineTangency,
          fU = CU.EA,
          WU = sU ? Math.abs(hU - DU) : Math.abs(hU - DU) - KU - fU;
        if (WU < 0) return dU ? "M ".concat(MU.x, ",").concat(MU.y, "\n        a").concat(XU, ",").concat(XU, ",0,0,1,").concat(2 * XU, ",0\n        a").concat(XU, ",").concat(XU, ",0,0,1,").concat(2 * -XU, ",0\n      ") : bU({
          cx: pU,
          cy: aU,
          innerRadius: EU,
          outerRadius: cU,
          startAngle: hU,
          endAngle: DU
        });
        var qU = "M ".concat(MU.x, ",").concat(MU.y, "\n    A").concat(XU, ",").concat(XU, ",0,0,").concat(+(vU < 0), ",").concat(nU.x, ",").concat(nU.y, "\n    A").concat(cU, ",").concat(cU, ",0,").concat(+(WU > 180), ",").concat(+(vU < 0), ",").concat(rU.x, ",").concat(rU.y, "\n    A").concat(XU, ",").concat(XU, ",0,0,").concat(+(vU < 0), ",").concat(TU.x, ",").concat(TU.y, "\n  ");
        if (EU > 0) {
          var lU = VU({
              cx: pU,
              cy: aU,
              radius: EU,
              angle: hU,
              sign: vU,
              isExternal: !0,
              cornerRadius: XU,
              cornerIsExternal: sU
            }),
            RU = lU.circleTangency,
            FU = lU.lineTangency,
            PU = lU.EA,
            IU = VU({
              cx: pU,
              cy: aU,
              radius: EU,
              angle: DU,
              sign: -vU,
              isExternal: !0,
              cornerRadius: XU,
              cornerIsExternal: sU
            }),
            ZU = IU.circleTangency,
            xU = IU.lineTangency,
            zU = IU.EA,
            BU = sU ? Math.abs(hU - DU) : Math.abs(hU - DU) - PU - zU;
          if (BU < 0 && 0 === XU) return "".concat(qU, "L").concat(pU, ",").concat(aU, "Z");
          qU += "L".concat(xU.x, ",").concat(xU.y, "\n      A").concat(XU, ",").concat(XU, ",0,0,").concat(+(vU < 0), ",").concat(ZU.x, ",").concat(ZU.y, "\n      A").concat(EU, ",").concat(EU, ",0,").concat(+(BU > 180), ",").concat(+(vU > 0), ",").concat(RU.x, ",").concat(RU.y, "\n      A").concat(XU, ",").concat(XU, ",0,0,").concat(+(vU < 0), ",").concat(FU.x, ",").concat(FU.y, "Z")
        } else qU += "L".concat(pU, ",").concat(aU, "Z");
        return qU
      },
      rU = {
        cx: 0,
        cy: 0,
        innerRadius: 0,
        outerRadius: 0,
        startAngle: 0,
        endAngle: 0,
        cornerRadius: 0,
        forceCornerRadius: !1,
        cornerIsExternal: !1
      },
      TU = function(UU) {
        var pU = vU(vU({}, rU), UU),
          aU = pU.cx,
          dU = pU.cy,
          sU = pU.innerRadius,
          DU = pU.outerRadius,
          AU = pU.cornerRadius,
          nU = pU.forceCornerRadius,
          MU = pU.cornerIsExternal,
          KU = pU.startAngle,
          VU = pU.endAngle,
          TU = pU.className;
        if (DU < sU || KU === VU) return null;
        var fU, WU = (0, cU.d)("recharts-sector", TU),
          qU = DU - sU,
          lU = (0, HU.n)(AU, qU, 0, !0);
        return fU = lU > 0 && Math.abs(KU - VU) < 360 ? CU({
          cx: aU,
          cy: dU,
          innerRadius: sU,
          outerRadius: DU,
          cornerRadius: Math.min(lU, qU / 2),
          forceCornerRadius: nU,
          cornerIsExternal: MU,
          startAngle: KU,
          endAngle: VU
        }) : bU({
          cx: aU,
          cy: dU,
          innerRadius: sU,
          outerRadius: DU,
          startAngle: KU,
          endAngle: VU
        }), EU.createElement("path", hU({}, (0, XU.c)(pU, !0), {
          className: WU,
          d: fU,
          role: "img"
        }))
      }
  },
  9958: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => oU
    });
    var EU = aU(76),
      cU = aU(9963),
      XU = aU.n(cU);
    Math.abs, Math.atan2;
    const dU = Math.cos,
      HU = (Math.max, Math.min, Math.sin),
      sU = Math.sqrt,
      hU = Math.PI,
      DU = 2 * hU;
    const vU = {
        draw(UU, pU) {
          const aU = sU(pU / hU);
          UU.moveTo(aU, 0), UU.arc(0, 0, aU, 0, DU)
        }
      },
      AU = {
        draw(UU, pU) {
          const aU = sU(pU / 5) / 2;
          UU.moveTo(-3 * aU, -aU), UU.lineTo(-aU, -aU), UU.lineTo(-aU, -3 * aU), UU.lineTo(aU, -3 * aU), UU.lineTo(aU, -aU), UU.lineTo(3 * aU, -aU), UU.lineTo(3 * aU, aU), UU.lineTo(aU, aU), UU.lineTo(aU, 3 * aU), UU.lineTo(-aU, 3 * aU), UU.lineTo(-aU, aU), UU.lineTo(-3 * aU, aU), UU.closePath()
        }
      },
      nU = sU(1 / 3),
      MU = 2 * nU,
      KU = {
        draw(UU, pU) {
          const aU = sU(pU / MU),
            EU = aU * nU;
          UU.moveTo(0, -aU), UU.lineTo(EU, 0), UU.lineTo(0, aU), UU.lineTo(-EU, 0), UU.closePath()
        }
      },
      VU = {
        draw(UU, pU) {
          const aU = sU(pU),
            EU = -aU / 2;
          UU.rect(EU, EU, aU, aU)
        }
      },
      bU = HU(hU / 10) / HU(7 * hU / 10),
      CU = HU(DU / 10) * bU,
      rU = -dU(DU / 10) * bU,
      TU = {
        draw(UU, pU) {
          const aU = sU(.8908130915292852 * pU),
            EU = CU * aU,
            cU = rU * aU;
          UU.moveTo(0, -aU), UU.lineTo(EU, cU);
          for (let XU = 1; XU < 5; ++XU) {
            const pU = DU * XU / 5,
              sU = dU(pU),
              hU = HU(pU);
            UU.lineTo(hU * aU, -sU * aU), UU.lineTo(sU * EU - hU * cU, hU * EU + sU * cU)
          }
          UU.closePath()
        }
      },
      fU = sU(3),
      WU = {
        draw(UU, pU) {
          const aU = -sU(pU / (3 * fU));
          UU.moveTo(0, 2 * aU), UU.lineTo(-fU * aU, -aU), UU.lineTo(fU * aU, -aU), UU.closePath()
        }
      },
      qU = -.5,
      lU = sU(3) / 2,
      RU = 1 / sU(12),
      FU = 3 * (RU / 2 + 1),
      PU = {
        draw(UU, pU) {
          const aU = sU(pU / FU),
            EU = aU / 2,
            cU = aU * RU,
            XU = EU,
            dU = aU * RU + aU,
            HU = -XU,
            hU = dU;
          UU.moveTo(EU, cU), UU.lineTo(XU, dU), UU.lineTo(HU, hU), UU.lineTo(qU * EU - lU * cU, lU * EU + qU * cU), UU.lineTo(qU * XU - lU * dU, lU * XU + qU * dU), UU.lineTo(qU * HU - lU * hU, lU * HU + qU * hU), UU.lineTo(qU * EU + lU * cU, qU * cU - lU * EU), UU.lineTo(qU * XU + lU * dU, qU * dU - lU * XU), UU.lineTo(qU * HU + lU * hU, qU * hU - lU * HU), UU.closePath()
        }
      };
    var IU = aU(10005),
      ZU = aU(10012);
    sU(3), sU(3);

    function xU(UU, pU) {
      let aU = null,
        EU = (0, ZU.b)(cU);

      function cU() {
        let cU;
        if (aU || (aU = cU = EU()), UU.apply(this, arguments).draw(aU, +pU.apply(this, arguments)), cU) return aU = null, cU + "" || null
      }
      return UU = "function" === typeof UU ? UU : (0, IU.b)(UU || vU), pU = "function" === typeof pU ? pU : (0, IU.b)(void 0 === pU ? 64 : +pU), cU.type = function(pU) {
        return arguments.length ? (UU = "function" === typeof pU ? pU : (0, IU.b)(pU), cU) : UU
      }, cU.size = function(UU) {
        return arguments.length ? (pU = "function" === typeof UU ? UU : (0, IU.b)(+UU), cU) : pU
      }, cU.context = function(UU) {
        return arguments.length ? (aU = null == UU ? null : UU, cU) : aU
      }, cU
    }
    var zU = aU(8964),
      BU = aU(9306);

    function uU(UU) {
      return uU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, uU(UU)
    }
    var YU = ["type", "size", "sizeType"];

    function NU() {
      return NU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, NU.apply(this, arguments)
    }

    function LU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function GU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? LU(Object(aU), !0).forEach((function(pU) {
          SU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : LU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function SU(UU, pU, aU) {
      return (pU = iU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function iU(UU) {
      var pU = jU(UU, "string");
      return "symbol" == uU(pU) ? pU : pU + ""
    }

    function jU(UU, pU) {
      if ("object" != uU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != uU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function eU(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = QU(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function QU(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if (Object.prototype.hasOwnProperty.call(UU, EU)) {
          if (pU.indexOf(EU) >= 0) continue;
          aU[EU] = UU[EU]
        } return aU
    }
    var tU = {
        symbolCircle: vU,
        symbolCross: AU,
        symbolDiamond: KU,
        symbolSquare: VU,
        symbolStar: TU,
        symbolTriangle: WU,
        symbolWye: PU
      },
      JU = Math.PI / 180,
      yU = function(UU) {
        var pU = "symbol".concat(XU()(UU));
        return tU[pU] || vU
      },
      kU = function(UU, pU, aU) {
        if ("area" === pU) return UU;
        switch (aU) {
          case "cross":
            return 5 * UU * UU / 9;
          case "diamond":
            return .5 * UU * UU / Math.sqrt(3);
          case "square":
            return UU * UU;
          case "star":
            var EU = 18 * JU;
            return 1.25 * UU * UU * (Math.tan(EU) - Math.tan(2 * EU) * Math.pow(Math.tan(EU), 2));
          case "triangle":
            return Math.sqrt(3) * UU * UU / 4;
          case "wye":
            return (21 - 10 * Math.sqrt(3)) * UU * UU / 8;
          default:
            return Math.PI * UU * UU / 4
        }
      },
      oU = function(UU) {
        var pU = UU.type,
          aU = void 0 === pU ? "circle" : pU,
          cU = UU.size,
          XU = void 0 === cU ? 64 : cU,
          dU = UU.sizeType,
          HU = void 0 === dU ? "area" : dU,
          sU = GU(GU({}, eU(UU, YU)), {}, {
            type: aU,
            size: XU,
            sizeType: HU
          }),
          hU = sU.className,
          DU = sU.cx,
          vU = sU.cy,
          AU = (0, BU.c)(sU, !0);
        return DU === +DU && vU === +vU && XU === +XU ? EU.createElement("path", NU({}, AU, {
          className: (0, zU.d)("recharts-symbols", hU),
          transform: "translate(".concat(DU, ", ").concat(vU, ")"),
          d: function() {
            var UU = yU(aU);
            return xU().type(UU).size(kU(XU, HU, aU))()
          }()
        })) : null
      };
    oU.registerSymbol = function(UU, pU) {
      tU["symbol".concat(XU()(UU))] = pU
    }
  },
  10207: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => oU,
      h: () => Xp,
      k: () => gU,
      n: () => mU,
      p: () => wU
    });
    var EU = aU(76),
      cU = aU(9141),
      XU = aU.n(cU),
      dU = aU(10211),
      HU = aU.n(dU),
      sU = aU(10223),
      hU = aU.n(sU),
      DU = aU(10111),
      vU = aU.n(DU),
      AU = aU(10024),
      nU = aU(8964),
      MU = aU(10032),
      KU = aU(9306);

    function VU(UU) {
      return VU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, VU(UU)
    }

    function bU() {
      return bU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var pU = 1; pU < arguments.length; pU++) {
          var aU = arguments[pU];
          for (var EU in aU) Object.prototype.hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
        }
        return UU
      }, bU.apply(this, arguments)
    }

    function CU() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function rU(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return TU(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? TU(UU, pU) : void 0
      }
    }

    function TU(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function fU(UU, pU) {
      var aU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
      if (null != aU) {
        var EU, cU, XU, dU, HU = [],
          sU = !0,
          hU = !1;
        try {
          if (XU = (aU = aU.call(UU)).next, 0 === pU) {
            if (Object(aU) !== aU) return;
            sU = !1
          } else
            for (; !(sU = (EU = XU.call(aU)).done) && (HU.push(EU.value), HU.length !== pU); sU = !0);
        } catch (UU) {
          hU = !0, cU = UU
        } finally {
          try {
            if (!sU && null != aU.return && (dU = aU.return(), Object(dU) !== dU)) return
          } finally {
            if (hU) throw cU
          }
        }
        return HU
      }
    }

    function WU(UU) {
      if (Array.isArray(UU)) return UU
    }

    function qU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function lU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? qU(Object(aU), !0).forEach((function(pU) {
          RU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : qU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function RU(UU, pU, aU) {
      return (pU = FU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function FU(UU) {
      var pU = PU(UU, "string");
      return "symbol" == VU(pU) ? pU : pU + ""
    }

    function PU(UU, pU) {
      if ("object" != VU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != VU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var IU = function(UU, pU, aU, EU, cU) {
        var XU, dU = aU - EU;
        return XU = "M ".concat(UU, ",").concat(pU), XU += "L ".concat(UU + aU, ",").concat(pU), XU += "L ".concat(UU + aU - dU / 2, ",").concat(pU + cU), XU += "L ".concat(UU + aU - dU / 2 - EU, ",").concat(pU + cU), XU += "L ".concat(UU, ",").concat(pU, " Z")
      },
      ZU = {
        x: 0,
        y: 0,
        upperWidth: 0,
        lowerWidth: 0,
        height: 0,
        isUpdateAnimationActive: !1,
        animationBegin: 0,
        animationDuration: 1500,
        animationEasing: "ease"
      },
      xU = function(UU) {
        var pU, aU, cU = lU(lU({}, ZU), UU),
          XU = (0, EU.useRef)(),
          dU = (0, EU.useState)(-1),
          HU = (aU = 2, WU(pU = dU) || fU(pU, aU) || rU(pU, aU) || CU()),
          sU = HU[0],
          hU = HU[1];
        (0, EU.useEffect)((function() {
          if (XU.current && XU.current.getTotalLength) try {
            var UU = XU.current.getTotalLength();
            UU && hU(UU)
          } catch (pU) {}
        }), []);
        var DU = cU.x,
          vU = cU.y,
          AU = cU.upperWidth,
          VU = cU.lowerWidth,
          TU = cU.height,
          qU = cU.className,
          RU = cU.animationEasing,
          FU = cU.animationDuration,
          PU = cU.animationBegin,
          xU = cU.isUpdateAnimationActive;
        if (DU !== +DU || vU !== +vU || AU !== +AU || VU !== +VU || TU !== +TU || 0 === AU && 0 === VU || 0 === TU) return null;
        var zU = (0, nU.d)("recharts-trapezoid", qU);
        return xU ? EU.createElement(MU.c, {
          canBegin: sU > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: TU,
            x: DU,
            y: vU
          },
          to: {
            upperWidth: AU,
            lowerWidth: VU,
            height: TU,
            x: DU,
            y: vU
          },
          duration: FU,
          animationEasing: RU,
          isActive: xU
        }, (function(UU) {
          var pU = UU.upperWidth,
            aU = UU.lowerWidth,
            dU = UU.height,
            HU = UU.x,
            hU = UU.y;
          return EU.createElement(MU.c, {
            canBegin: sU > 0,
            from: "0px ".concat(-1 === sU ? 1 : sU, "px"),
            to: "".concat(sU, "px 0px"),
            attributeName: "strokeDasharray",
            nA: PU,
            duration: FU,
            easing: RU
          }, EU.createElement("path", bU({}, (0, KU.c)(cU, !0), {
            className: zU,
            d: IU(HU, hU, pU, aU, dU),
            ref: XU
          })))
        })) : EU.createElement("g", null, EU.createElement("path", bU({}, (0, KU.c)(cU, !0), {
          className: zU,
          d: IU(DU, vU, AU, VU, TU)
        })))
      },
      zU = aU(10230),
      BU = aU(9868),
      uU = aU(9958),
      YU = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function NU(UU) {
      return NU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, NU(UU)
    }

    function LU(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = GU(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function GU(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if (Object.prototype.hasOwnProperty.call(UU, EU)) {
          if (pU.indexOf(EU) >= 0) continue;
          aU[EU] = UU[EU]
        } return aU
    }

    function SU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function iU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? SU(Object(aU), !0).forEach((function(pU) {
          jU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : SU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function jU(UU, pU, aU) {
      return (pU = eU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function eU(UU) {
      var pU = QU(UU, "string");
      return "symbol" == NU(pU) ? pU : pU + ""
    }

    function QU(UU, pU) {
      if ("object" != NU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != NU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function tU(UU, pU) {
      return iU(iU({}, pU), UU)
    }

    function JU(UU, pU) {
      return "symbols" === UU
    }

    function yU(UU) {
      var pU = UU.shapeType,
        aU = UU.elementProps;
      switch (pU) {
        case "rectangle":
          return EU.createElement(AU.c, aU);
        case "trapezoid":
          return EU.createElement(xU, aU);
        case "sector":
          return EU.createElement(zU.c, aU);
        case "symbols":
          if (JU(pU)) return EU.createElement(uU.c, aU);
          break;
        default:
          return null
      }
    }

    function kU(UU) {
      return (0, EU.isValidElement)(UU) ? UU.props : UU
    }

    function oU(UU) {
      var pU, aU = UU.option,
        cU = UU.shapeType,
        dU = UU.propTransformer,
        sU = void 0 === dU ? tU : dU,
        DU = UU.activeClassName,
        vU = void 0 === DU ? "recharts-active-shape" : DU,
        AU = UU.isActive,
        nU = LU(UU, YU);
      if ((0, EU.isValidElement)(aU)) pU = (0, EU.cloneElement)(aU, iU(iU({}, nU), kU(aU)));
      else if (XU()(aU)) pU = aU(nU);
      else if (HU()(aU) && !hU()(aU)) {
        var MU = sU(aU, nU);
        pU = EU.createElement(yU, {
          shapeType: cU,
          elementProps: MU
        })
      } else {
        var KU = nU;
        pU = EU.createElement(yU, {
          shapeType: cU,
          elementProps: KU
        })
      }
      return AU ? EU.createElement(BU.e, {
        className: vU
      }, pU) : pU
    }

    function gU(UU, pU) {
      return null != pU && "trapezoids" in UU.props
    }

    function mU(UU, pU) {
      return null != pU && "sectors" in UU.props
    }

    function wU(UU, pU) {
      return null != pU && "points" in UU.props
    }

    function OU(UU, pU) {
      var aU, EU, cU = UU.x === (null === pU || void 0 === pU || null === (aU = pU.labelViewBox) || void 0 === aU ? void 0 : aU.x) || UU.x === pU.x,
        XU = UU.y === (null === pU || void 0 === pU || null === (EU = pU.labelViewBox) || void 0 === EU ? void 0 : EU.y) || UU.y === pU.y;
      return cU && XU
    }

    function Up(UU, pU) {
      var aU = UU.endAngle === pU.endAngle,
        EU = UU.startAngle === pU.startAngle;
      return aU && EU
    }

    function pp(UU, pU) {
      var aU = UU.x === pU.x,
        EU = UU.y === pU.y,
        cU = UU.z === pU.z;
      return aU && EU && cU
    }

    function ap(UU, pU) {
      var aU;
      return gU(UU, pU) ? aU = OU : mU(UU, pU) ? aU = Up : wU(UU, pU) && (aU = pp), aU
    }

    function Ep(UU, pU) {
      var aU;
      return gU(UU, pU) ? aU = "trapezoids" : mU(UU, pU) ? aU = "sectors" : wU(UU, pU) && (aU = "points"), aU
    }

    function cp(UU, pU) {
      var aU, EU;
      return gU(UU, pU) ? null === (aU = pU.tooltipPayload) || void 0 === aU || null === (aU = aU[0]) || void 0 === aU || null === (aU = aU.payload) || void 0 === aU ? void 0 : aU.payload : mU(UU, pU) ? null === (EU = pU.tooltipPayload) || void 0 === EU || null === (EU = EU[0]) || void 0 === EU || null === (EU = EU.payload) || void 0 === EU ? void 0 : EU.payload : wU(UU, pU) ? pU.payload : {}
    }

    function Xp(UU) {
      var pU = UU.activeTooltipItem,
        aU = UU.graphicalItem,
        EU = UU.itemData,
        cU = Ep(aU, pU),
        XU = cp(aU, pU),
        dU = EU.filter((function(UU, EU) {
          var dU = vU()(XU, UU),
            HU = aU.props[cU].filter((function(UU) {
              return ap(aU, pU)(UU, pU)
            })),
            sU = aU.props[cU].indexOf(HU[HU.length - 1]);
          return dU && EU === sU
        }));
      return EU.indexOf(dU[dU.length - 1])
    }
  },
  10160: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => qU,
      d: () => rU,
      f: () => RU,
      h: () => fU,
      j: () => TU
    });
    var EU = aU(10162),
      cU = aU.n(EU),
      XU = aU(10172),
      dU = aU.n(XU),
      HU = aU(10046),
      sU = aU(9306),
      hU = aU(9051),
      DU = aU(10186);

    function vU(UU) {
      return vU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, vU(UU)
    }

    function AU(UU, pU) {
      if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
    }

    function nU(UU, pU) {
      for (var aU = 0; aU < pU.length; aU++) {
        var EU = pU[aU];
        EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, bU(EU.key), EU)
      }
    }

    function MU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function KU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? MU(Object(aU), !0).forEach((function(pU) {
          VU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : MU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function VU(UU, pU, aU) {
      return (pU = bU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function bU(UU) {
      var pU = CU(UU, "string");
      return "symbol" == vU(pU) ? pU : pU + ""
    }

    function CU(UU, pU) {
      if ("object" != vU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != vU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var rU = function(UU, pU, aU, EU, cU) {
        var XU = UU.width,
          dU = UU.height,
          vU = UU.layout,
          AU = UU.children,
          nU = Object.keys(pU),
          MU = {
            left: aU.left,
            leftMirror: aU.left,
            right: XU - aU.right,
            rightMirror: XU - aU.right,
            top: aU.top,
            topMirror: aU.top,
            bottom: dU - aU.bottom,
            bottomMirror: dU - aU.bottom
          },
          bU = !!(0, sU.i)(AU, DU.e);
        return nU.reduce((function(XU, dU) {
          var sU, DU, AU, nU, CU, rU = pU[dU],
            TU = rU.orientation,
            fU = rU.domain,
            WU = rU.padding,
            qU = void 0 === WU ? {} : WU,
            lU = rU.mirror,
            RU = rU.reversed,
            FU = "".concat(TU).concat(lU ? "Mirror" : "");
          if ("number" === rU.type && ("gap" === rU.padding || "no-gap" === rU.padding)) {
            var PU = fU[1] - fU[0],
              IU = 1 / 0,
              ZU = rU.categoricalDomain.sort(hU.e);
            if (ZU.forEach((function(UU, pU) {
                pU > 0 && (IU = Math.min((UU || 0) - (ZU[pU - 1] || 0), IU))
              })), Number.isFinite(IU)) {
              var xU = IU / PU,
                zU = "vertical" === rU.layout ? aU.height : aU.width;
              if ("gap" === rU.padding && (sU = xU * zU / 2), "no-gap" === rU.padding) {
                var BU = (0, hU.n)(UU.barCategoryGap, xU * zU),
                  uU = xU * zU / 2;
                sU = uU - BU - (uU - BU) / zU * BU
              }
            }
          }
          DU = "xAxis" === EU ? [aU.left + (qU.left || 0) + (sU || 0), aU.left + aU.width - (qU.right || 0) - (sU || 0)] : "yAxis" === EU ? "horizontal" === vU ? [aU.top + aU.height - (qU.bottom || 0), aU.top + (qU.top || 0)] : [aU.top + (qU.top || 0) + (sU || 0), aU.top + aU.height - (qU.bottom || 0) - (sU || 0)] : rU.range, RU && (DU = [DU[1], DU[0]]);
          var YU = (0, HU.ub)(rU, cU, bU),
            NU = YU.scale,
            LU = YU.realScaleType;
          NU.domain(fU).range(DU), (0, HU.i)(NU);
          var GU = (0, HU.eb)(NU, KU(KU({}, rU), {}, {
            realScaleType: LU
          }));
          "xAxis" === EU ? (CU = "top" === TU && !lU || "bottom" === TU && lU, AU = aU.left, nU = MU[FU] - CU * rU.height) : "yAxis" === EU && (CU = "left" === TU && !lU || "right" === TU && lU, AU = MU[FU] - CU * rU.width, nU = aU.top);
          var SU = KU(KU(KU({}, rU), GU), {}, {
            realScaleType: LU,
            x: AU,
            y: nU,
            scale: NU,
            width: "xAxis" === EU ? aU.width : rU.width,
            height: "yAxis" === EU ? aU.height : rU.height
          });
          return SU.bandSize = (0, HU.r)(SU, GU), rU.hide || "xAxis" !== EU ? rU.hide || (MU[FU] += (CU ? -1 : 1) * SU.width) : MU[FU] += (CU ? -1 : 1) * SU.height, KU(KU({}, XU), {}, VU({}, dU, SU))
        }), {})
      },
      TU = function(UU, pU) {
        var aU = UU.x,
          EU = UU.y,
          cU = pU.x,
          XU = pU.y;
        return {
          x: Math.min(aU, cU),
          y: Math.min(EU, XU),
          width: Math.abs(cU - aU),
          height: Math.abs(XU - EU)
        }
      },
      fU = function(UU) {
        var pU = UU.x1,
          aU = UU.y1,
          EU = UU.x2,
          cU = UU.y2;
        return TU({
          x: pU,
          y: aU
        }, {
          x: EU,
          y: cU
        })
      },
      WU = function() {
        function UU(pU) {
          AU(this, UU), this.scale = pU
        }
        return pU = UU, aU = [{
          key: "domain",
          get: function() {
            return this.scale.domain
          }
        }, {
          key: "range",
          get: function() {
            return this.scale.range
          }
        }, {
          key: "rangeMin",
          get: function() {
            return this.range()[0]
          }
        }, {
          key: "rangeMax",
          get: function() {
            return this.range()[1]
          }
        }, {
          key: "bandwidth",
          get: function() {
            return this.scale.bandwidth
          }
        }, {
          key: "apply",
          value: function(UU) {
            var pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              aU = pU.bandAware,
              EU = pU.position;
            if (void 0 !== UU) {
              if (EU) switch (EU) {
                case "start":
                default:
                  return this.scale(UU);
                case "middle":
                  var cU = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(UU) + cU;
                case "end":
                  var XU = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(UU) + XU
              }
              if (aU) {
                var dU = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(UU) + dU
              }
              return this.scale(UU)
            }
          }
        }, {
          key: "isInRange",
          value: function(UU) {
            var pU = this.range(),
              aU = pU[0],
              EU = pU[pU.length - 1];
            return aU <= EU ? UU >= aU && UU <= EU : UU >= EU && UU <= aU
          }
        }], EU = [{
          key: "create",
          value: function(pU) {
            return new UU(pU)
          }
        }], aU && nU(pU.prototype, aU), EU && nU(pU, EU), Object.defineProperty(pU, "prototype", {
          writable: !1
        }), pU;
        var pU, aU, EU
      }();
    VU(WU, "EPS", 1e-4);
    var qU = function(UU) {
      var pU = Object.keys(UU).reduce((function(pU, aU) {
        return KU(KU({}, pU), {}, VU({}, aU, WU.create(UU[aU])))
      }), {});
      return KU(KU({}, pU), {}, {
        apply: function(UU) {
          var aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            EU = aU.bandAware,
            XU = aU.position;
          return cU()(UU, (function(UU, aU) {
            return pU[aU].apply(UU, {
              bandAware: EU,
              position: XU
            })
          }))
        },
        isInRange: function(UU) {
          return dU()(UU, (function(UU, aU) {
            return pU[aU].isInRange(UU)
          }))
        }
      })
    };

    function lU(UU) {
      return (UU % 180 + 180) % 180
    }
    var RU = function(UU) {
      var pU = UU.width,
        aU = UU.height,
        EU = lU(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) * Math.PI / 180,
        cU = Math.atan(aU / pU),
        XU = EU > cU && EU < Math.PI - cU ? aU / Math.sin(EU) : pU / Math.cos(EU);
      return Math.abs(XU)
    }
  },
  10046: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => nH,
      g: () => hH,
      i: () => RH,
      l: () => WH,
      p: () => FH,
      r: () => jH,
      t: () => AH,
      v: () => vH,
      y: () => YH,
      C: () => uH,
      E: () => BH,
      I: () => rH,
      M: () => sH,
      P: () => bH,
      S: () => LH,
      W: () => DH,
      _: () => xH,
      bb: () => NH,
      cb: () => TH,
      eb: () => zH,
      gb: () => QH,
      jb: () => HH,
      kb: () => CH,
      ob: () => eH,
      rb: () => VH,
      ub: () => qH,
      vb: () => iH,
      wb: () => PH
    });
    var EU = {};
    aU.r(EU), aU.d(EU, {
      scaleBand: () => cU.e,
      scaleDiverging: () => lX,
      scaleDivergingLog: () => RX,
      scaleDivergingPow: () => PX,
      scaleDivergingSqrt: () => IX,
      scaleDivergingSymlog: () => FX,
      scaleIdentity: () => da,
      scaleImplicit: () => Wa.f,
      scaleLinear: () => Xa,
      scaleLog: () => ba,
      scaleOrdinal: () => Wa.d,
      scalePoint: () => cU.g,
      scalePow: () => Pa,
      scaleQuantile: () => ja,
      scaleQuantize: () => ea,
      scaleRadial: () => za,
      scaleSequential: () => VX,
      scaleSequentialLog: () => bX,
      scaleSequentialPow: () => rX,
      scaleSequentialQuantile: () => fX,
      scaleSequentialSqrt: () => TX,
      scaleSequentialSymlog: () => CX,
      scaleSqrt: () => Ia,
      scaleSymlog: () => fa,
      scaleThreshold: () => Qa,
      scaleTime: () => AX,
      scaleUtc: () => nX,
      tickFormat: () => Ea
    });
    var cU = aU(10052);
    const XU = Math.sqrt(50),
      dU = Math.sqrt(10),
      HU = Math.sqrt(2);

    function sU(UU, pU, aU) {
      const EU = (pU - UU) / Math.max(0, aU),
        cU = Math.floor(Math.log10(EU)),
        hU = EU / Math.pow(10, cU),
        DU = hU >= XU ? 10 : hU >= dU ? 5 : hU >= HU ? 2 : 1;
      let vU, AU, nU;
      return cU < 0 ? (nU = Math.pow(10, -cU) / DU, vU = Math.round(UU * nU), AU = Math.round(pU * nU), vU / nU < UU && ++vU, AU / nU > pU && --AU, nU = -nU) : (nU = Math.pow(10, cU) * DU, vU = Math.round(UU / nU), AU = Math.round(pU / nU), vU * nU < UU && ++vU, AU * nU > pU && --AU), AU < vU && .5 <= aU && aU < 2 ? sU(UU, pU, 2 * aU) : [vU, AU, nU]
    }

    function hU(UU, pU, aU) {
      if (!((aU = +aU) > 0)) return [];
      if ((UU = +UU) === (pU = +pU)) return [UU];
      const EU = pU < UU,
        [cU, XU, dU] = EU ? sU(pU, UU, aU) : sU(UU, pU, aU);
      if (!(XU >= cU)) return [];
      const HU = XU - cU + 1,
        hU = new Array(HU);
      if (EU)
        if (dU < 0)
          for (let sU = 0; sU < HU; ++sU) hU[sU] = (XU - sU) / -dU;
        else
          for (let sU = 0; sU < HU; ++sU) hU[sU] = (XU - sU) * dU;
      else if (dU < 0)
        for (let sU = 0; sU < HU; ++sU) hU[sU] = (cU + sU) / -dU;
      else
        for (let sU = 0; sU < HU; ++sU) hU[sU] = (cU + sU) * dU;
      return hU
    }

    function DU(UU, pU, aU) {
      return sU(UU = +UU, pU = +pU, aU = +aU)[2]
    }

    function vU(UU, pU, aU) {
      aU = +aU;
      const EU = (pU = +pU) < (UU = +UU),
        cU = EU ? DU(pU, UU, aU) : DU(UU, pU, aU);
      return (EU ? -1 : 1) * (cU < 0 ? 1 / -cU : cU)
    }

    function AU(UU, pU) {
      return null == UU || null == pU ? NaN : UU < pU ? -1 : UU > pU ? 1 : UU >= pU ? 0 : NaN
    }

    function nU(UU, pU) {
      return null == UU || null == pU ? NaN : pU < UU ? -1 : pU > UU ? 1 : pU >= UU ? 0 : NaN
    }

    function MU(UU) {
      let pU, aU, EU;

      function cU(UU, EU) {
        let cU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          XU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.length;
        if (cU < XU) {
          if (0 !== pU(EU, EU)) return XU;
          do {
            const pU = cU + XU >>> 1;
            aU(UU[pU], EU) < 0 ? cU = pU + 1 : XU = pU
          } while (cU < XU)
        }
        return cU
      }
      return 2 !== UU.length ? (pU = AU, aU = (pU, aU) => AU(UU(pU), aU), EU = (pU, aU) => UU(pU) - aU) : (pU = UU === AU || UU === nU ? UU : KU, aU = UU, EU = UU), {
        left: cU,
        center: function(UU, pU) {
          let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const XU = cU(UU, pU, aU, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.length) - 1);
          return XU > aU && EU(UU[XU - 1], pU) > -EU(UU[XU], pU) ? XU - 1 : XU
        },
        right: function(UU, EU) {
          let cU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            XU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.length;
          if (cU < XU) {
            if (0 !== pU(EU, EU)) return XU;
            do {
              const pU = cU + XU >>> 1;
              aU(UU[pU], EU) <= 0 ? cU = pU + 1 : XU = pU
            } while (cU < XU)
          }
          return cU
        }
      }
    }

    function KU() {
      return 0
    }

    function VU(UU) {
      return null === UU ? NaN : +UU
    }

    function* bU(UU, pU) {
      if (void 0 === pU)
        for (let aU of UU) null != aU && (aU = +aU) >= aU && (yield aU);
      else {
        let aU = -1;
        for (let EU of UU) null != (EU = pU(EU, ++aU, UU)) && (EU = +EU) >= EU && (yield EU)
      }
    }
    const CU = MU(AU),
      rU = CU.right,
      TU = (CU.left, MU(VU).center, rU);

    function fU(UU, pU, aU) {
      UU.prototype = pU.prototype = aU, aU.constructor = UU
    }

    function WU(UU, pU) {
      var aU = Object.create(UU.prototype);
      for (var EU in pU) aU[EU] = pU[EU];
      return aU
    }

    function qU() {}
    var lU = .7,
      RU = 1 / lU,
      FU = "\\s*([+-]?\\d+)\\s*",
      PU = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      IU = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      ZU = /^#([0-9a-f]{3,8})$/,
      xU = new RegExp(`^rgb\\(${FU},${FU},${FU}\\)$`),
      zU = new RegExp(`^rgb\\(${IU},${IU},${IU}\\)$`),
      BU = new RegExp(`^rgba\\(${FU},${FU},${FU},${PU}\\)$`),
      uU = new RegExp(`^rgba\\(${IU},${IU},${IU},${PU}\\)$`),
      YU = new RegExp(`^hsl\\(${PU},${IU},${IU}\\)$`),
      NU = new RegExp(`^hsla\\(${PU},${IU},${IU},${PU}\\)$`),
      LU = {
        aliceblue: 15792383,
        antiquewhite: 16444375,
        aqua: 65535,
        aquamarine: 8388564,
        azure: 15794175,
        beige: 16119260,
        bisque: 16770244,
        black: 0,
        blanchedalmond: 16772045,
        blue: 255,
        blueviolet: 9055202,
        brown: 10824234,
        burlywood: 14596231,
        cadetblue: 6266528,
        chartreuse: 8388352,
        chocolate: 13789470,
        coral: 16744272,
        cornflowerblue: 6591981,
        cornsilk: 16775388,
        crimson: 14423100,
        cyan: 65535,
        darkblue: 139,
        darkcyan: 35723,
        darkgoldenrod: 12092939,
        darkgray: 11119017,
        darkgreen: 25600,
        darkgrey: 11119017,
        darkkhaki: 12433259,
        darkmagenta: 9109643,
        darkolivegreen: 5597999,
        darkorange: 16747520,
        darkorchid: 10040012,
        darkred: 9109504,
        darksalmon: 15308410,
        darkseagreen: 9419919,
        darkslateblue: 4734347,
        darkslategray: 3100495,
        darkslategrey: 3100495,
        darkturquoise: 52945,
        darkviolet: 9699539,
        deeppink: 16716947,
        deepskyblue: 49151,
        dimgray: 6908265,
        dimgrey: 6908265,
        dodgerblue: 2003199,
        firebrick: 11674146,
        floralwhite: 16775920,
        forestgreen: 2263842,
        fuchsia: 16711935,
        gainsboro: 14474460,
        ghostwhite: 16316671,
        gold: 16766720,
        goldenrod: 14329120,
        gray: 8421504,
        green: 32768,
        greenyellow: 11403055,
        grey: 8421504,
        honeydew: 15794160,
        hotpink: 16738740,
        indianred: 13458524,
        indigo: 4915330,
        ivory: 16777200,
        khaki: 15787660,
        lavender: 15132410,
        lavenderblush: 16773365,
        lawngreen: 8190976,
        lemonchiffon: 16775885,
        lightblue: 11393254,
        lightcoral: 15761536,
        lightcyan: 14745599,
        lightgoldenrodyellow: 16448210,
        lightgray: 13882323,
        lightgreen: 9498256,
        lightgrey: 13882323,
        lightpink: 16758465,
        lightsalmon: 16752762,
        lightseagreen: 2142890,
        lightskyblue: 8900346,
        lightslategray: 7833753,
        lightslategrey: 7833753,
        lightsteelblue: 11584734,
        lightyellow: 16777184,
        lime: 65280,
        limegreen: 3329330,
        linen: 16445670,
        magenta: 16711935,
        maroon: 8388608,
        mediumaquamarine: 6737322,
        mediumblue: 205,
        mediumorchid: 12211667,
        mediumpurple: 9662683,
        mediumseagreen: 3978097,
        mediumslateblue: 8087790,
        mediumspringgreen: 64154,
        mediumturquoise: 4772300,
        mediumvioletred: 13047173,
        midnightblue: 1644912,
        mintcream: 16121850,
        mistyrose: 16770273,
        moccasin: 16770229,
        navajowhite: 16768685,
        navy: 128,
        oldlace: 16643558,
        olive: 8421376,
        olivedrab: 7048739,
        orange: 16753920,
        orangered: 16729344,
        orchid: 14315734,
        palegoldenrod: 15657130,
        palegreen: 10025880,
        paleturquoise: 11529966,
        palevioletred: 14381203,
        papayawhip: 16773077,
        peachpuff: 16767673,
        peru: 13468991,
        pink: 16761035,
        plum: 14524637,
        powderblue: 11591910,
        purple: 8388736,
        rebeccapurple: 6697881,
        red: 16711680,
        rosybrown: 12357519,
        royalblue: 4286945,
        saddlebrown: 9127187,
        salmon: 16416882,
        sandybrown: 16032864,
        seagreen: 3050327,
        seashell: 16774638,
        sienna: 10506797,
        silver: 12632256,
        skyblue: 8900331,
        slateblue: 6970061,
        slategray: 7372944,
        slategrey: 7372944,
        snow: 16775930,
        springgreen: 65407,
        steelblue: 4620980,
        tan: 13808780,
        teal: 32896,
        thistle: 14204888,
        tomato: 16737095,
        turquoise: 4251856,
        violet: 15631086,
        wheat: 16113331,
        white: 16777215,
        whitesmoke: 16119285,
        yellow: 16776960,
        yellowgreen: 10145074
      };

    function GU() {
      return this.rgb().formatHex()
    }

    function SU() {
      return this.rgb().formatRgb()
    }

    function iU(UU) {
      var pU, aU;
      return UU = (UU + "").trim().toLowerCase(), (pU = ZU.exec(UU)) ? (aU = pU[1].length, pU = parseInt(pU[1], 16), 6 === aU ? jU(pU) : 3 === aU ? new tU(pU >> 8 & 15 | pU >> 4 & 240, pU >> 4 & 15 | 240 & pU, (15 & pU) << 4 | 15 & pU, 1) : 8 === aU ? eU(pU >> 24 & 255, pU >> 16 & 255, pU >> 8 & 255, (255 & pU) / 255) : 4 === aU ? eU(pU >> 12 & 15 | pU >> 8 & 240, pU >> 8 & 15 | pU >> 4 & 240, pU >> 4 & 15 | 240 & pU, ((15 & pU) << 4 | 15 & pU) / 255) : null) : (pU = xU.exec(UU)) ? new tU(pU[1], pU[2], pU[3], 1) : (pU = zU.exec(UU)) ? new tU(255 * pU[1] / 100, 255 * pU[2] / 100, 255 * pU[3] / 100, 1) : (pU = BU.exec(UU)) ? eU(pU[1], pU[2], pU[3], pU[4]) : (pU = uU.exec(UU)) ? eU(255 * pU[1] / 100, 255 * pU[2] / 100, 255 * pU[3] / 100, pU[4]) : (pU = YU.exec(UU)) ? mU(pU[1], pU[2] / 100, pU[3] / 100, 1) : (pU = NU.exec(UU)) ? mU(pU[1], pU[2] / 100, pU[3] / 100, pU[4]) : LU.hasOwnProperty(UU) ? jU(LU[UU]) : "transparent" === UU ? new tU(NaN, NaN, NaN, 0) : null
    }

    function jU(UU) {
      return new tU(UU >> 16 & 255, UU >> 8 & 255, 255 & UU, 1)
    }

    function eU(UU, pU, aU, EU) {
      return EU <= 0 && (UU = pU = aU = NaN), new tU(UU, pU, aU, EU)
    }

    function QU(UU, pU, aU, EU) {
      return 1 === arguments.length ? ((cU = UU) instanceof qU || (cU = iU(cU)), cU ? new tU((cU = cU.rgb()).r, cU.g, cU.b, cU.opacity) : new tU) : new tU(UU, pU, aU, null == EU ? 1 : EU);
      var cU
    }

    function tU(UU, pU, aU, EU) {
      this.r = +UU, this.g = +pU, this.b = +aU, this.opacity = +EU
    }

    function JU() {
      return `#${gU(this.r)}${gU(this.g)}${gU(this.b)}`
    }

    function yU() {
      const UU = kU(this.opacity);
      return `${1===UU?"rgb(":"rgba("}${oU(this.r)}, ${oU(this.g)}, ${oU(this.b)}${1===UU?")":`, ${UU})`}`
    }

    function kU(UU) {
      return isNaN(UU) ? 1 : Math.max(0, Math.min(1, UU))
    }

    function oU(UU) {
      return Math.max(0, Math.min(255, Math.round(UU) || 0))
    }

    function gU(UU) {
      return ((UU = oU(UU)) < 16 ? "0" : "") + UU.toString(16)
    }

    function mU(UU, pU, aU, EU) {
      return EU <= 0 ? UU = pU = aU = NaN : aU <= 0 || aU >= 1 ? UU = pU = NaN : pU <= 0 && (UU = NaN), new OU(UU, pU, aU, EU)
    }

    function wU(UU) {
      if (UU instanceof OU) return new OU(UU.h, UU.s, UU.l, UU.opacity);
      if (UU instanceof qU || (UU = iU(UU)), !UU) return new OU;
      if (UU instanceof OU) return UU;
      var pU = (UU = UU.rgb()).r / 255,
        aU = UU.g / 255,
        EU = UU.b / 255,
        cU = Math.min(pU, aU, EU),
        XU = Math.max(pU, aU, EU),
        dU = NaN,
        HU = XU - cU,
        sU = (XU + cU) / 2;
      return HU ? (dU = pU === XU ? (aU - EU) / HU + 6 * (aU < EU) : aU === XU ? (EU - pU) / HU + 2 : (pU - aU) / HU + 4, HU /= sU < .5 ? XU + cU : 2 - XU - cU, dU *= 60) : HU = sU > 0 && sU < 1 ? 0 : dU, new OU(dU, HU, sU, UU.opacity)
    }

    function OU(UU, pU, aU, EU) {
      this.h = +UU, this.s = +pU, this.l = +aU, this.opacity = +EU
    }

    function Up(UU) {
      return (UU = (UU || 0) % 360) < 0 ? UU + 360 : UU
    }

    function pp(UU) {
      return Math.max(0, Math.min(1, UU || 0))
    }

    function ap(UU, pU, aU) {
      return 255 * (UU < 60 ? pU + (aU - pU) * UU / 60 : UU < 180 ? aU : UU < 240 ? pU + (aU - pU) * (240 - UU) / 60 : pU)
    }

    function Ep(UU, pU, aU, EU, cU) {
      var XU = UU * UU,
        dU = XU * UU;
      return ((1 - 3 * UU + 3 * XU - dU) * pU + (4 - 6 * XU + 3 * dU) * aU + (1 + 3 * UU + 3 * XU - 3 * dU) * EU + dU * cU) / 6
    }
    fU(qU, iU, {
      copy(UU) {
        return Object.assign(new this.constructor, this, UU)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: GU,
      formatHex: GU,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return wU(this).formatHsl()
      },
      formatRgb: SU,
      toString: SU
    }), fU(tU, QU, WU(qU, {
      brighter(UU) {
        return UU = null == UU ? RU : Math.pow(RU, UU), new tU(this.r * UU, this.g * UU, this.b * UU, this.opacity)
      },
      darker(UU) {
        return UU = null == UU ? lU : Math.pow(lU, UU), new tU(this.r * UU, this.g * UU, this.b * UU, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new tU(oU(this.r), oU(this.g), oU(this.b), kU(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: JU,
      formatHex: JU,
      formatHex8: function() {
        return `#${gU(this.r)}${gU(this.g)}${gU(this.b)}${gU(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: yU,
      toString: yU
    })), fU(OU, (function(UU, pU, aU, EU) {
      return 1 === arguments.length ? wU(UU) : new OU(UU, pU, aU, null == EU ? 1 : EU)
    }), WU(qU, {
      brighter(UU) {
        return UU = null == UU ? RU : Math.pow(RU, UU), new OU(this.h, this.s, this.l * UU, this.opacity)
      },
      darker(UU) {
        return UU = null == UU ? lU : Math.pow(lU, UU), new OU(this.h, this.s, this.l * UU, this.opacity)
      },
      rgb() {
        var UU = this.h % 360 + 360 * (this.h < 0),
          pU = isNaN(UU) || isNaN(this.s) ? 0 : this.s,
          aU = this.l,
          EU = aU + (aU < .5 ? aU : 1 - aU) * pU,
          cU = 2 * aU - EU;
        return new tU(ap(UU >= 240 ? UU - 240 : UU + 120, cU, EU), ap(UU, cU, EU), ap(UU < 120 ? UU + 240 : UU - 120, cU, EU), this.opacity)
      },
      clamp() {
        return new OU(Up(this.h), pp(this.s), pp(this.l), kU(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const UU = kU(this.opacity);
        return `${1===UU?"hsl(":"hsla("}${Up(this.h)}, ${100*pp(this.s)}%, ${100*pp(this.l)}%${1===UU?")":`, ${UU})`}`
      }
    }));
    const cp = UU => () => UU;

    function Xp(UU, pU) {
      return function(aU) {
        return UU + aU * pU
      }
    }

    function dp(UU, pU, aU) {
      return UU = Math.pow(UU, aU), pU = Math.pow(pU, aU) - UU, aU = 1 / aU,
        function(EU) {
          return Math.pow(UU + EU * pU, aU)
        }
    }

    function Hp(UU) {
      return 1 === (UU = +UU) ? sp : function(pU, aU) {
        return aU - pU ? dp(pU, aU, UU) : cp(isNaN(pU) ? aU : pU)
      }
    }

    function sp(UU, pU) {
      var aU = pU - UU;
      return aU ? Xp(UU, aU) : cp(isNaN(UU) ? pU : UU)
    }
    const hp = function UU(pU) {
      var aU = Hp(pU);

      function EU(UU, pU) {
        var EU = aU((UU = QU(UU)).r, (pU = QU(pU)).r),
          cU = aU(UU.g, pU.g),
          XU = aU(UU.b, pU.b),
          dU = sp(UU.opacity, pU.opacity);
        return function(pU) {
          return UU.r = EU(pU), UU.g = cU(pU), UU.b = XU(pU), UU.opacity = dU(pU), UU + ""
        }
      }
      return EU.gamma = UU, EU
    }(1);

    function Dp(UU) {
      return function(pU) {
        var aU, EU, cU = pU.length,
          XU = new Array(cU),
          dU = new Array(cU),
          HU = new Array(cU);
        for (aU = 0; aU < cU; ++aU) EU = QU(pU[aU]), XU[aU] = EU.r || 0, dU[aU] = EU.g || 0, HU[aU] = EU.b || 0;
        return XU = UU(XU), dU = UU(dU), HU = UU(HU), EU.opacity = 1,
          function(UU) {
            return EU.r = XU(UU), EU.g = dU(UU), EU.b = HU(UU), EU + ""
          }
      }
    }
    Dp((function(UU) {
      var pU = UU.length - 1;
      return function(aU) {
        var EU = aU <= 0 ? aU = 0 : aU >= 1 ? (aU = 1, pU - 1) : Math.floor(aU * pU),
          cU = UU[EU],
          XU = UU[EU + 1],
          dU = EU > 0 ? UU[EU - 1] : 2 * cU - XU,
          HU = EU < pU - 1 ? UU[EU + 2] : 2 * XU - cU;
        return Ep((aU - EU / pU) * pU, dU, cU, XU, HU)
      }
    })), Dp((function(UU) {
      var pU = UU.length;
      return function(aU) {
        var EU = Math.floor(((aU %= 1) < 0 ? ++aU : aU) * pU),
          cU = UU[(EU + pU - 1) % pU],
          XU = UU[EU % pU],
          dU = UU[(EU + 1) % pU],
          HU = UU[(EU + 2) % pU];
        return Ep((aU - EU / pU) * pU, cU, XU, dU, HU)
      }
    }));

    function vp(UU, pU) {
      var aU, EU = pU ? pU.length : 0,
        cU = UU ? Math.min(EU, UU.length) : 0,
        XU = new Array(cU),
        dU = new Array(EU);
      for (aU = 0; aU < cU; ++aU) XU[aU] = fp(UU[aU], pU[aU]);
      for (; aU < EU; ++aU) dU[aU] = pU[aU];
      return function(UU) {
        for (aU = 0; aU < cU; ++aU) dU[aU] = XU[aU](UU);
        return dU
      }
    }

    function Ap(UU, pU) {
      var aU = new Date;
      return UU = +UU, pU = +pU,
        function(EU) {
          return aU.setTime(UU * (1 - EU) + pU * EU), aU
        }
    }

    function np(UU, pU) {
      return UU = +UU, pU = +pU,
        function(aU) {
          return UU * (1 - aU) + pU * aU
        }
    }

    function Mp(UU, pU) {
      var aU, EU = {},
        cU = {};
      for (aU in null !== UU && "object" === typeof UU || (UU = {}), null !== pU && "object" === typeof pU || (pU = {}), pU) aU in UU ? EU[aU] = fp(UU[aU], pU[aU]) : cU[aU] = pU[aU];
      return function(UU) {
        for (aU in EU) cU[aU] = EU[aU](UU);
        return cU
      }
    }
    var Kp = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      Vp = new RegExp(Kp.source, "g");

    function bp(UU) {
      return function() {
        return UU
      }
    }

    function Cp(UU) {
      return function(pU) {
        return UU(pU) + ""
      }
    }

    function rp(UU, pU) {
      var aU, EU, cU, XU = Kp.lastIndex = Vp.lastIndex = 0,
        dU = -1,
        HU = [],
        sU = [];
      for (UU += "", pU += "";
        (aU = Kp.exec(UU)) && (EU = Vp.exec(pU));)(cU = EU.index) > XU && (cU = pU.slice(XU, cU), HU[dU] ? HU[dU] += cU : HU[++dU] = cU), (aU = aU[0]) === (EU = EU[0]) ? HU[dU] ? HU[dU] += EU : HU[++dU] = EU : (HU[++dU] = null, sU.push({
        i: dU,
        x: np(aU, EU)
      })), XU = Vp.lastIndex;
      return XU < pU.length && (cU = pU.slice(XU), HU[dU] ? HU[dU] += cU : HU[++dU] = cU), HU.length < 2 ? sU[0] ? Cp(sU[0].x) : bp(pU) : (pU = sU.length, function(UU) {
        for (var aU, EU = 0; EU < pU; ++EU) HU[(aU = sU[EU]).i] = aU.x(UU);
        return HU.join("")
      })
    }

    function Tp(UU, pU) {
      pU || (pU = []);
      var aU, EU = UU ? Math.min(pU.length, UU.length) : 0,
        cU = pU.slice();
      return function(XU) {
        for (aU = 0; aU < EU; ++aU) cU[aU] = UU[aU] * (1 - XU) + pU[aU] * XU;
        return cU
      }
    }

    function fp(UU, pU) {
      var aU, EU, cU = typeof pU;
      return null == pU || "boolean" === cU ? cp(pU) : ("number" === cU ? np : "string" === cU ? (aU = iU(pU)) ? (pU = aU, hp) : rp : pU instanceof iU ? hp : pU instanceof Date ? Ap : (EU = pU, !ArrayBuffer.isView(EU) || EU instanceof DataView ? Array.isArray(pU) ? vp : "function" !== typeof pU.valueOf && "function" !== typeof pU.toString || isNaN(pU) ? Mp : np : Tp))(UU, pU)
    }

    function Wp(UU, pU) {
      return UU = +UU, pU = +pU,
        function(aU) {
          return Math.round(UU * (1 - aU) + pU * aU)
        }
    }

    function qp(UU) {
      return +UU
    }
    var lp = [0, 1];

    function Rp(UU) {
      return UU
    }

    function Fp(UU, pU) {
      return (pU -= UU = +UU) ? function(aU) {
        return (aU - UU) / pU
      } : (aU = isNaN(pU) ? NaN : .5, function() {
        return aU
      });
      var aU
    }

    function Pp(UU, pU) {
      var aU;
      return UU > pU && (aU = UU, UU = pU, pU = aU),
        function(aU) {
          return Math.max(UU, Math.min(pU, aU))
        }
    }

    function Ip(UU, pU, aU) {
      var EU = UU[0],
        cU = UU[1],
        XU = pU[0],
        dU = pU[1];
      return cU < EU ? (EU = Fp(cU, EU), XU = aU(dU, XU)) : (EU = Fp(EU, cU), XU = aU(XU, dU)),
        function(UU) {
          return XU(EU(UU))
        }
    }

    function Zp(UU, pU, aU) {
      var EU = Math.min(UU.length, pU.length) - 1,
        cU = new Array(EU),
        XU = new Array(EU),
        dU = -1;
      for (UU[EU] < UU[0] && (UU = UU.slice().reverse(), pU = pU.slice().reverse()); ++dU < EU;) cU[dU] = Fp(UU[dU], UU[dU + 1]), XU[dU] = aU(pU[dU], pU[dU + 1]);
      return function(pU) {
        var aU = TU(UU, pU, 1, EU) - 1;
        return XU[aU](cU[aU](pU))
      }
    }

    function xp(UU, pU) {
      return pU.domain(UU.domain()).range(UU.range()).interpolate(UU.interpolate()).clamp(UU.clamp()).unknown(UU.unknown())
    }

    function zp() {
      var UU, pU, aU, EU, cU, XU, dU = lp,
        HU = lp,
        sU = fp,
        hU = Rp;

      function DU() {
        var UU = Math.min(dU.length, HU.length);
        return hU !== Rp && (hU = Pp(dU[0], dU[UU - 1])), EU = UU > 2 ? Zp : Ip, cU = XU = null, vU
      }

      function vU(pU) {
        return null == pU || isNaN(pU = +pU) ? aU : (cU || (cU = EU(dU.map(UU), HU, sU)))(UU(hU(pU)))
      }
      return vU.invert = function(aU) {
          return hU(pU((XU || (XU = EU(HU, dU.map(UU), np)))(aU)))
        }, vU.domain = function(UU) {
          return arguments.length ? (dU = Array.from(UU, qp), DU()) : dU.slice()
        }, vU.range = function(UU) {
          return arguments.length ? (HU = Array.from(UU), DU()) : HU.slice()
        }, vU.rangeRound = function(UU) {
          return HU = Array.from(UU), sU = Wp, DU()
        }, vU.clamp = function(UU) {
          return arguments.length ? (hU = !!UU || Rp, DU()) : hU !== Rp
        }, vU.interpolate = function(UU) {
          return arguments.length ? (sU = UU, DU()) : sU
        }, vU.unknown = function(UU) {
          return arguments.length ? (aU = UU, vU) : aU
        },
        function(aU, EU) {
          return UU = aU, pU = EU, DU()
        }
    }

    function Bp() {
      return zp()(Rp, Rp)
    }
    var Yp, Np = aU(10061),
      Lp = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function Gp(UU) {
      if (!(pU = Lp.exec(UU))) throw new Error("invalid format: " + UU);
      var pU;
      return new Sp({
        fill: pU[1],
        align: pU[2],
        sign: pU[3],
        symbol: pU[4],
        zero: pU[5],
        width: pU[6],
        comma: pU[7],
        precision: pU[8] && pU[8].slice(1),
        trim: pU[9],
        type: pU[10]
      })
    }

    function Sp(UU) {
      this.fill = void 0 === UU.fill ? " " : UU.fill + "", this.align = void 0 === UU.align ? ">" : UU.align + "", this.sign = void 0 === UU.sign ? "-" : UU.sign + "", this.symbol = void 0 === UU.symbol ? "" : UU.symbol + "", this.zero = !!UU.zero, this.width = void 0 === UU.width ? void 0 : +UU.width, this.comma = !!UU.comma, this.precision = void 0 === UU.precision ? void 0 : +UU.precision, this.trim = !!UU.trim, this.type = void 0 === UU.type ? "" : UU.type + ""
    }

    function ip(UU, pU) {
      if (!isFinite(UU) || 0 === UU) return null;
      var aU = (UU = pU ? UU.toExponential(pU - 1) : UU.toExponential()).indexOf("e"),
        EU = UU.slice(0, aU);
      return [EU.length > 1 ? EU[0] + EU.slice(2) : EU, +UU.slice(aU + 1)]
    }

    function jp(UU) {
      return (UU = ip(Math.abs(UU))) ? UU[1] : NaN
    }

    function ep(UU, pU) {
      return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(jp(pU) / 3))) - jp(Math.abs(UU)))
    }

    function Qp(UU) {
      return function(pU) {
        return pU.replace(/[0-9]/g, (function(pU) {
          return UU[+pU]
        }))
      }
    }

    function tp(UU) {
      UU: for (var pU, aU = UU.length, EU = 1, cU = -1; EU < aU; ++EU) switch (UU[EU]) {
        case ".":
          cU = pU = EU;
          break;
        case "0":
          0 === cU && (cU = EU), pU = EU;
          break;
        default:
          if (!+UU[EU]) break UU;
          cU > 0 && (cU = 0)
      }
      return cU > 0 ? UU.slice(0, cU) + UU.slice(pU + 1) : UU
    }

    function Jp(UU, pU) {
      var aU = ip(UU, pU);
      if (!aU) return UU + "";
      var EU = aU[0],
        cU = aU[1];
      return cU < 0 ? "0." + new Array(-cU).join("0") + EU : EU.length > cU + 1 ? EU.slice(0, cU + 1) + "." + EU.slice(cU + 1) : EU + new Array(cU - EU.length + 2).join("0")
    }
    Gp.prototype = Sp.prototype, Sp.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const yp = {
      "%": (UU, pU) => (100 * UU).toFixed(pU),
      b: UU => Math.round(UU).toString(2),
      c: UU => UU + "",
      d: function(UU) {
        return Math.abs(UU = Math.round(UU)) >= 1e21 ? UU.toLocaleString("en").replace(/,/g, "") : UU.toString(10)
      },
      e: (UU, pU) => UU.toExponential(pU),
      f: (UU, pU) => UU.toFixed(pU),
      g: (UU, pU) => UU.toPrecision(pU),
      o: UU => Math.round(UU).toString(8),
      p: (UU, pU) => Jp(100 * UU, pU),
      r: Jp,
      s: function(UU, pU) {
        var aU = ip(UU, pU);
        if (!aU) return Yp = void 0, UU.toPrecision(pU);
        var EU = aU[0],
          cU = aU[1],
          XU = cU - (Yp = 3 * Math.max(-8, Math.min(8, Math.floor(cU / 3)))) + 1,
          dU = EU.length;
        return XU === dU ? EU : XU > dU ? EU + new Array(XU - dU + 1).join("0") : XU > 0 ? EU.slice(0, XU) + "." + EU.slice(XU) : "0." + new Array(1 - XU).join("0") + ip(UU, Math.max(0, pU + XU - 1))[0]
      },
      X: UU => Math.round(UU).toString(16).toUpperCase(),
      x: UU => Math.round(UU).toString(16)
    };

    function kp(UU) {
      return UU
    }
    var op, gp, mp, wp = Array.prototype.map,
      Op = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function Ua(UU) {
      var pU, aU, EU = void 0 === UU.grouping || void 0 === UU.thousands ? kp : (pU = wp.call(UU.grouping, Number), aU = UU.thousands + "", function(UU, EU) {
          for (var cU = UU.length, XU = [], dU = 0, HU = pU[0], sU = 0; cU > 0 && HU > 0 && (sU + HU + 1 > EU && (HU = Math.max(1, EU - sU)), XU.push(UU.substring(cU -= HU, cU + HU)), !((sU += HU + 1) > EU));) HU = pU[dU = (dU + 1) % pU.length];
          return XU.reverse().join(aU)
        }),
        cU = void 0 === UU.currency ? "" : UU.currency[0] + "",
        XU = void 0 === UU.currency ? "" : UU.currency[1] + "",
        dU = void 0 === UU.decimal ? "." : UU.decimal + "",
        HU = void 0 === UU.numerals ? kp : Qp(wp.call(UU.numerals, String)),
        sU = void 0 === UU.percent ? "%" : UU.percent + "",
        hU = void 0 === UU.minus ? "\u2212" : UU.minus + "",
        DU = void 0 === UU.nan ? "NaN" : UU.nan + "";

      function vU(UU, pU) {
        var aU = (UU = Gp(UU)).fill,
          vU = UU.align,
          AU = UU.sign,
          nU = UU.symbol,
          MU = UU.zero,
          KU = UU.width,
          VU = UU.comma,
          bU = UU.precision,
          CU = UU.trim,
          rU = UU.type;
        "n" === rU ? (VU = !0, rU = "g") : yp[rU] || (void 0 === bU && (bU = 12), CU = !0, rU = "g"), (MU || "0" === aU && "=" === vU) && (MU = !0, aU = "0", vU = "=");
        var TU = (pU && void 0 !== pU.prefix ? pU.prefix : "") + ("$" === nU ? cU : "#" === nU && /[boxX]/.test(rU) ? "0" + rU.toLowerCase() : ""),
          fU = ("$" === nU ? XU : /[%p]/.test(rU) ? sU : "") + (pU && void 0 !== pU.suffix ? pU.suffix : ""),
          WU = yp[rU],
          qU = /[defgprs%]/.test(rU);

        function lU(UU) {
          var pU, cU, XU, sU = TU,
            nU = fU;
          if ("c" === rU) nU = WU(UU) + nU, UU = "";
          else {
            var lU = (UU = +UU) < 0 || 1 / UU < 0;
            if (UU = isNaN(UU) ? DU : WU(Math.abs(UU), bU), CU && (UU = tp(UU)), lU && 0 === +UU && "+" !== AU && (lU = !1), sU = (lU ? "(" === AU ? AU : hU : "-" === AU || "(" === AU ? "" : AU) + sU, nU = ("s" !== rU || isNaN(UU) || void 0 === Yp ? "" : Op[8 + Yp / 3]) + nU + (lU && "(" === AU ? ")" : ""), qU)
              for (pU = -1, cU = UU.length; ++pU < cU;)
                if (48 > (XU = UU.charCodeAt(pU)) || XU > 57) {
                  nU = (46 === XU ? dU + UU.slice(pU + 1) : UU.slice(pU)) + nU, UU = UU.slice(0, pU);
                  break
                }
          }
          VU && !MU && (UU = EU(UU, 1 / 0));
          var RU = sU.length + UU.length + nU.length,
            FU = RU < KU ? new Array(KU - RU + 1).join(aU) : "";
          switch (VU && MU && (UU = EU(FU + UU, FU.length ? KU - nU.length : 1 / 0), FU = ""), vU) {
            case "<":
              UU = sU + UU + nU + FU;
              break;
            case "=":
              UU = sU + FU + UU + nU;
              break;
            case "^":
              UU = FU.slice(0, RU = FU.length >> 1) + sU + UU + nU + FU.slice(RU);
              break;
            default:
              UU = FU + sU + UU + nU
          }
          return HU(UU)
        }
        return bU = void 0 === bU ? 6 : /[gprs]/.test(rU) ? Math.max(1, Math.min(21, bU)) : Math.max(0, Math.min(20, bU)), lU.toString = function() {
          return UU + ""
        }, lU
      }
      return {
        format: vU,
        formatPrefix: function(UU, pU) {
          var aU = 3 * Math.max(-8, Math.min(8, Math.floor(jp(pU) / 3))),
            EU = Math.pow(10, -aU),
            cU = vU(((UU = Gp(UU)).type = "f", UU), {
              suffix: Op[8 + aU / 3]
            });
          return function(UU) {
            return cU(EU * UU)
          }
        }
      }
    }

    function pa(UU, pU) {
      return UU = Math.abs(UU), pU = Math.abs(pU) - UU, Math.max(0, jp(pU) - jp(UU)) + 1
    }

    function aa(UU) {
      return Math.max(0, -jp(Math.abs(UU)))
    }

    function Ea(UU, pU, aU, EU) {
      var cU, XU = vU(UU, pU, aU);
      switch ((EU = Gp(null == EU ? ",f" : EU)).type) {
        case "s":
          var dU = Math.max(Math.abs(UU), Math.abs(pU));
          return null != EU.precision || isNaN(cU = ep(XU, dU)) || (EU.precision = cU), mp(EU, dU);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != EU.precision || isNaN(cU = pa(XU, Math.max(Math.abs(UU), Math.abs(pU)))) || (EU.precision = cU - ("e" === EU.type));
          break;
        case "f":
        case "%":
          null != EU.precision || isNaN(cU = aa(XU)) || (EU.precision = cU - 2 * ("%" === EU.type))
      }
      return gp(EU)
    }

    function ca(UU) {
      var pU = UU.domain;
      return UU.ticks = function(UU) {
        var aU = pU();
        return hU(aU[0], aU[aU.length - 1], null == UU ? 10 : UU)
      }, UU.tickFormat = function(UU, aU) {
        var EU = pU();
        return Ea(EU[0], EU[EU.length - 1], null == UU ? 10 : UU, aU)
      }, UU.nice = function(aU) {
        null == aU && (aU = 10);
        var EU, cU, XU = pU(),
          dU = 0,
          HU = XU.length - 1,
          sU = XU[dU],
          hU = XU[HU],
          vU = 10;
        for (hU < sU && (cU = sU, sU = hU, hU = cU, cU = dU, dU = HU, HU = cU); vU-- > 0;) {
          if ((cU = DU(sU, hU, aU)) === EU) return XU[dU] = sU, XU[HU] = hU, pU(XU);
          if (cU > 0) sU = Math.floor(sU / cU) * cU, hU = Math.ceil(hU / cU) * cU;
          else {
            if (!(cU < 0)) break;
            sU = Math.ceil(sU * cU) / cU, hU = Math.floor(hU * cU) / cU
          }
          EU = cU
        }
        return UU
      }, UU
    }

    function Xa() {
      var UU = Bp();
      return UU.copy = function() {
        return xp(UU, Xa())
      }, Np.d.apply(UU, arguments), ca(UU)
    }

    function da(UU) {
      var pU;

      function aU(UU) {
        return null == UU || isNaN(UU = +UU) ? pU : UU
      }
      return aU.invert = aU, aU.domain = aU.range = function(pU) {
        return arguments.length ? (UU = Array.from(pU, qp), aU) : UU.slice()
      }, aU.unknown = function(UU) {
        return arguments.length ? (pU = UU, aU) : pU
      }, aU.copy = function() {
        return da(UU).unknown(pU)
      }, UU = arguments.length ? Array.from(UU, qp) : [0, 1], ca(aU)
    }

    function Ha(UU, pU) {
      var aU, EU = 0,
        cU = (UU = UU.slice()).length - 1,
        XU = UU[EU],
        dU = UU[cU];
      return dU < XU && (aU = EU, EU = cU, cU = aU, aU = XU, XU = dU, dU = aU), UU[EU] = pU.floor(XU), UU[cU] = pU.ceil(dU), UU
    }

    function sa(UU) {
      return Math.log(UU)
    }

    function ha(UU) {
      return Math.exp(UU)
    }

    function Da(UU) {
      return -Math.log(-UU)
    }

    function va(UU) {
      return -Math.exp(-UU)
    }

    function Aa(UU) {
      return isFinite(UU) ? +("1e" + UU) : UU < 0 ? 0 : UU
    }

    function na(UU) {
      return 10 === UU ? Aa : UU === Math.E ? Math.exp : pU => Math.pow(UU, pU)
    }

    function Ma(UU) {
      return UU === Math.E ? Math.log : 10 === UU && Math.log10 || 2 === UU && Math.log2 || (UU = Math.log(UU), pU => Math.log(pU) / UU)
    }

    function Ka(UU) {
      return (pU, aU) => -UU(-pU, aU)
    }

    function Va(UU) {
      const pU = UU(sa, ha),
        aU = pU.domain;
      let EU, cU, XU = 10;

      function dU() {
        return EU = Ma(XU), cU = na(XU), aU()[0] < 0 ? (EU = Ka(EU), cU = Ka(cU), UU(Da, va)) : UU(sa, ha), pU
      }
      return pU.base = function(UU) {
        return arguments.length ? (XU = +UU, dU()) : XU
      }, pU.domain = function(UU) {
        return arguments.length ? (aU(UU), dU()) : aU()
      }, pU.ticks = UU => {
        const pU = aU();
        let dU = pU[0],
          HU = pU[pU.length - 1];
        const sU = HU < dU;
        sU && ([dU, HU] = [HU, dU]);
        let DU, vU, AU = EU(dU),
          nU = EU(HU);
        const MU = null == UU ? 10 : +UU;
        let KU = [];
        if (!(XU % 1) && nU - AU < MU) {
          if (AU = Math.floor(AU), nU = Math.ceil(nU), dU > 0) {
            for (; AU <= nU; ++AU)
              for (DU = 1; DU < XU; ++DU)
                if (vU = AU < 0 ? DU / cU(-AU) : DU * cU(AU), !(vU < dU)) {
                  if (vU > HU) break;
                  KU.push(vU)
                }
          } else
            for (; AU <= nU; ++AU)
              for (DU = XU - 1; DU >= 1; --DU)
                if (vU = AU > 0 ? DU / cU(-AU) : DU * cU(AU), !(vU < dU)) {
                  if (vU > HU) break;
                  KU.push(vU)
                } 2 * KU.length < MU && (KU = hU(dU, HU, MU))
        } else KU = hU(AU, nU, Math.min(nU - AU, MU)).map(cU);
        return sU ? KU.reverse() : KU
      }, pU.tickFormat = (UU, aU) => {
        if (null == UU && (UU = 10), null == aU && (aU = 10 === XU ? "s" : ","), "function" !== typeof aU && (XU % 1 || null != (aU = Gp(aU)).precision || (aU.trim = !0), aU = gp(aU)), UU === 1 / 0) return aU;
        const dU = Math.max(1, XU * UU / pU.ticks().length);
        return UU => {
          let pU = UU / cU(Math.round(EU(UU)));
          return pU * XU < XU - .5 && (pU *= XU), pU <= dU ? aU(UU) : ""
        }
      }, pU.nice = () => aU(Ha(aU(), {
        floor: UU => cU(Math.floor(EU(UU))),
        ceil: UU => cU(Math.ceil(EU(UU)))
      })), pU
    }

    function ba() {
      const UU = Va(zp()).domain([1, 10]);
      return UU.copy = () => xp(UU, ba()).base(UU.base()), Np.d.apply(UU, arguments), UU
    }

    function Ca(UU) {
      return function(pU) {
        return Math.sign(pU) * Math.log1p(Math.abs(pU / UU))
      }
    }

    function ra(UU) {
      return function(pU) {
        return Math.sign(pU) * Math.expm1(Math.abs(pU)) * UU
      }
    }

    function Ta(UU) {
      var pU = 1,
        aU = UU(Ca(pU), ra(pU));
      return aU.constant = function(aU) {
        return arguments.length ? UU(Ca(pU = +aU), ra(pU)) : pU
      }, ca(aU)
    }

    function fa() {
      var UU = Ta(zp());
      return UU.copy = function() {
        return xp(UU, fa()).constant(UU.constant())
      }, Np.d.apply(UU, arguments)
    }
    op = Ua({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), gp = op.format, mp = op.formatPrefix;
    var Wa = aU(10066);

    function qa(UU) {
      return function(pU) {
        return pU < 0 ? -Math.pow(-pU, UU) : Math.pow(pU, UU)
      }
    }

    function la(UU) {
      return UU < 0 ? -Math.sqrt(-UU) : Math.sqrt(UU)
    }

    function Ra(UU) {
      return UU < 0 ? -UU * UU : UU * UU
    }

    function Fa(UU) {
      var pU = UU(Rp, Rp),
        aU = 1;
      return pU.exponent = function(pU) {
        return arguments.length ? 1 === (aU = +pU) ? UU(Rp, Rp) : .5 === aU ? UU(la, Ra) : UU(qa(aU), qa(1 / aU)) : aU
      }, ca(pU)
    }

    function Pa() {
      var UU = Fa(zp());
      return UU.copy = function() {
        return xp(UU, Pa()).exponent(UU.exponent())
      }, Np.d.apply(UU, arguments), UU
    }

    function Ia() {
      return Pa.apply(null, arguments).exponent(.5)
    }

    function Za(UU) {
      return Math.sign(UU) * UU * UU
    }

    function xa(UU) {
      return Math.sign(UU) * Math.sqrt(Math.abs(UU))
    }

    function za() {
      var UU, pU = Bp(),
        aU = [0, 1],
        EU = !1;

      function cU(aU) {
        var cU = xa(pU(aU));
        return isNaN(cU) ? UU : EU ? Math.round(cU) : cU
      }
      return cU.invert = function(UU) {
        return pU.invert(Za(UU))
      }, cU.domain = function(UU) {
        return arguments.length ? (pU.domain(UU), cU) : pU.domain()
      }, cU.range = function(UU) {
        return arguments.length ? (pU.range((aU = Array.from(UU, qp)).map(Za)), cU) : aU.slice()
      }, cU.rangeRound = function(UU) {
        return cU.range(UU).round(!0)
      }, cU.round = function(UU) {
        return arguments.length ? (EU = !!UU, cU) : EU
      }, cU.clamp = function(UU) {
        return arguments.length ? (pU.clamp(UU), cU) : pU.clamp()
      }, cU.unknown = function(pU) {
        return arguments.length ? (UU = pU, cU) : UU
      }, cU.copy = function() {
        return za(pU.domain(), aU).round(EU).clamp(pU.clamp()).unknown(UU)
      }, Np.d.apply(cU, arguments), ca(cU)
    }

    function Ba(UU, pU) {
      let aU;
      if (void 0 === pU)
        for (const EU of UU) null != EU && (aU < EU || void 0 === aU && EU >= EU) && (aU = EU);
      else {
        let EU = -1;
        for (let cU of UU) null != (cU = pU(cU, ++EU, UU)) && (aU < cU || void 0 === aU && cU >= cU) && (aU = cU)
      }
      return aU
    }

    function ua(UU, pU) {
      let aU;
      if (void 0 === pU)
        for (const EU of UU) null != EU && (aU > EU || void 0 === aU && EU >= EU) && (aU = EU);
      else {
        let EU = -1;
        for (let cU of UU) null != (cU = pU(cU, ++EU, UU)) && (aU > cU || void 0 === aU && cU >= cU) && (aU = cU)
      }
      return aU
    }

    function Ya() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AU;
      if (UU === AU) return Na;
      if ("function" !== typeof UU) throw new TypeError("compare is not a function");
      return (pU, aU) => {
        const EU = UU(pU, aU);
        return EU || 0 === EU ? EU : (0 === UU(aU, aU)) - (0 === UU(pU, pU))
      }
    }

    function Na(UU, pU) {
      return (null == UU || !(UU >= UU)) - (null == pU || !(pU >= pU)) || (UU < pU ? -1 : UU > pU ? 1 : 0)
    }

    function La(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        cU = arguments.length > 4 ? arguments[4] : void 0;
      if (pU = Math.floor(pU), aU = Math.floor(Math.max(0, aU)), EU = Math.floor(Math.min(UU.length - 1, EU)), !(aU <= pU && pU <= EU)) return UU;
      for (cU = void 0 === cU ? Na : Ya(cU); EU > aU;) {
        if (EU - aU > 600) {
          const XU = EU - aU + 1,
            dU = pU - aU + 1,
            HU = Math.log(XU),
            sU = .5 * Math.exp(2 * HU / 3),
            hU = .5 * Math.sqrt(HU * sU * (XU - sU) / XU) * (dU - XU / 2 < 0 ? -1 : 1);
          La(UU, pU, Math.max(aU, Math.floor(pU - dU * sU / XU + hU)), Math.min(EU, Math.floor(pU + (XU - dU) * sU / XU + hU)), cU)
        }
        const XU = UU[pU];
        let dU = aU,
          HU = EU;
        for (Ga(UU, aU, pU), cU(UU[EU], XU) > 0 && Ga(UU, aU, EU); dU < HU;) {
          for (Ga(UU, dU, HU), ++dU, --HU; cU(UU[dU], XU) < 0;) ++dU;
          for (; cU(UU[HU], XU) > 0;) --HU
        }
        0 === cU(UU[aU], XU) ? Ga(UU, aU, HU) : (++HU, Ga(UU, HU, EU)), HU <= pU && (aU = HU + 1), pU <= HU && (EU = HU - 1)
      }
      return UU
    }

    function Ga(UU, pU, aU) {
      const EU = UU[pU];
      UU[pU] = UU[aU], UU[aU] = EU
    }

    function Sa(UU, pU, aU) {
      if ((EU = (UU = Float64Array.from(bU(UU, aU))).length) && !isNaN(pU = +pU)) {
        if (pU <= 0 || EU < 2) return ua(UU);
        if (pU >= 1) return Ba(UU);
        var EU, cU = (EU - 1) * pU,
          XU = Math.floor(cU),
          dU = Ba(La(UU, XU).subarray(0, XU + 1));
        return dU + (ua(UU.subarray(XU + 1)) - dU) * (cU - XU)
      }
    }

    function ia(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VU;
      if ((EU = UU.length) && !isNaN(pU = +pU)) {
        if (pU <= 0 || EU < 2) return +aU(UU[0], 0, UU);
        if (pU >= 1) return +aU(UU[EU - 1], EU - 1, UU);
        var EU, cU = (EU - 1) * pU,
          XU = Math.floor(cU),
          dU = +aU(UU[XU], XU, UU);
        return dU + (+aU(UU[XU + 1], XU + 1, UU) - dU) * (cU - XU)
      }
    }

    function ja() {
      var UU, pU = [],
        aU = [],
        EU = [];

      function cU() {
        var UU = 0,
          cU = Math.max(1, aU.length);
        for (EU = new Array(cU - 1); ++UU < cU;) EU[UU - 1] = ia(pU, UU / cU);
        return XU
      }

      function XU(pU) {
        return null == pU || isNaN(pU = +pU) ? UU : aU[TU(EU, pU)]
      }
      return XU.invertExtent = function(UU) {
        var cU = aU.indexOf(UU);
        return cU < 0 ? [NaN, NaN] : [cU > 0 ? EU[cU - 1] : pU[0], cU < EU.length ? EU[cU] : pU[pU.length - 1]]
      }, XU.domain = function(UU) {
        if (!arguments.length) return pU.slice();
        pU = [];
        for (let aU of UU) null == aU || isNaN(aU = +aU) || pU.push(aU);
        return pU.sort(AU), cU()
      }, XU.range = function(UU) {
        return arguments.length ? (aU = Array.from(UU), cU()) : aU.slice()
      }, XU.unknown = function(pU) {
        return arguments.length ? (UU = pU, XU) : UU
      }, XU.quantiles = function() {
        return EU.slice()
      }, XU.copy = function() {
        return ja().domain(pU).range(aU).unknown(UU)
      }, Np.d.apply(XU, arguments)
    }

    function ea() {
      var UU, pU = 0,
        aU = 1,
        EU = 1,
        cU = [.5],
        XU = [0, 1];

      function dU(pU) {
        return null != pU && pU <= pU ? XU[TU(cU, pU, 0, EU)] : UU
      }

      function HU() {
        var UU = -1;
        for (cU = new Array(EU); ++UU < EU;) cU[UU] = ((UU + 1) * aU - (UU - EU) * pU) / (EU + 1);
        return dU
      }
      return dU.domain = function(UU) {
        return arguments.length ? ([pU, aU] = UU, pU = +pU, aU = +aU, HU()) : [pU, aU]
      }, dU.range = function(UU) {
        return arguments.length ? (EU = (XU = Array.from(UU)).length - 1, HU()) : XU.slice()
      }, dU.invertExtent = function(UU) {
        var dU = XU.indexOf(UU);
        return dU < 0 ? [NaN, NaN] : dU < 1 ? [pU, cU[0]] : dU >= EU ? [cU[EU - 1], aU] : [cU[dU - 1], cU[dU]]
      }, dU.unknown = function(pU) {
        return arguments.length ? (UU = pU, dU) : dU
      }, dU.thresholds = function() {
        return cU.slice()
      }, dU.copy = function() {
        return ea().domain([pU, aU]).range(XU).unknown(UU)
      }, Np.d.apply(ca(dU), arguments)
    }

    function Qa() {
      var UU, pU = [.5],
        aU = [0, 1],
        EU = 1;

      function cU(cU) {
        return null != cU && cU <= cU ? aU[TU(pU, cU, 0, EU)] : UU
      }
      return cU.domain = function(UU) {
        return arguments.length ? (pU = Array.from(UU), EU = Math.min(pU.length, aU.length - 1), cU) : pU.slice()
      }, cU.range = function(UU) {
        return arguments.length ? (aU = Array.from(UU), EU = Math.min(pU.length, aU.length - 1), cU) : aU.slice()
      }, cU.invertExtent = function(UU) {
        var EU = aU.indexOf(UU);
        return [pU[EU - 1], pU[EU]]
      }, cU.unknown = function(pU) {
        return arguments.length ? (UU = pU, cU) : UU
      }, cU.copy = function() {
        return Qa().domain(pU).range(aU).unknown(UU)
      }, Np.d.apply(cU, arguments)
    }
    const ta = 1e3,
      Ja = 6e4,
      ya = 36e5,
      ka = 864e5,
      oa = 6048e5,
      ga = 2592e6,
      ma = 31536e6,
      wa = new Date,
      Oa = new Date;

    function UE(UU, pU, aU, EU) {
      function cU(pU) {
        return UU(pU = 0 === arguments.length ? new Date : new Date(+pU)), pU
      }
      return cU.floor = pU => (UU(pU = new Date(+pU)), pU), cU.ceil = aU => (UU(aU = new Date(aU - 1)), pU(aU, 1), UU(aU), aU), cU.round = UU => {
        const pU = cU(UU),
          aU = cU.ceil(UU);
        return UU - pU < aU - UU ? pU : aU
      }, cU.offset = (UU, aU) => (pU(UU = new Date(+UU), null == aU ? 1 : Math.floor(aU)), UU), cU.range = (aU, EU, XU) => {
        const dU = [];
        if (aU = cU.ceil(aU), XU = null == XU ? 1 : Math.floor(XU), !(aU < EU) || !(XU > 0)) return dU;
        let HU;
        do {
          dU.push(HU = new Date(+aU)), pU(aU, XU), UU(aU)
        } while (HU < aU && aU < EU);
        return dU
      }, cU.filter = aU => UE((pU => {
        if (pU >= pU)
          for (; UU(pU), !aU(pU);) pU.setTime(pU - 1)
      }), ((UU, EU) => {
        if (UU >= UU)
          if (EU < 0)
            for (; ++EU <= 0;)
              for (; pU(UU, -1), !aU(UU););
          else
            for (; --EU >= 0;)
              for (; pU(UU, 1), !aU(UU););
      })), aU && (cU.count = (pU, EU) => (wa.setTime(+pU), Oa.setTime(+EU), UU(wa), UU(Oa), Math.floor(aU(wa, Oa))), cU.every = UU => (UU = Math.floor(UU), isFinite(UU) && UU > 0 ? UU > 1 ? cU.filter(EU ? pU => EU(pU) % UU === 0 : pU => cU.count(0, pU) % UU === 0) : cU : null)), cU
    }
    const pE = UE((() => {}), ((UU, pU) => {
      UU.setTime(+UU + pU)
    }), ((UU, pU) => pU - UU));
    pE.every = UU => (UU = Math.floor(UU), isFinite(UU) && UU > 0 ? UU > 1 ? UE((pU => {
      pU.setTime(Math.floor(pU / UU) * UU)
    }), ((pU, aU) => {
      pU.setTime(+pU + aU * UU)
    }), ((pU, aU) => (aU - pU) / UU)) : pE : null);
    pE.range;
    const aE = UE((UU => {
        UU.setTime(UU - UU.getMilliseconds())
      }), ((UU, pU) => {
        UU.setTime(+UU + pU * ta)
      }), ((UU, pU) => (pU - UU) / ta), (UU => UU.getUTCSeconds())),
      EE = (aE.range, UE((UU => {
        UU.setTime(UU - UU.getMilliseconds() - UU.getSeconds() * ta)
      }), ((UU, pU) => {
        UU.setTime(+UU + pU * Ja)
      }), ((UU, pU) => (pU - UU) / Ja), (UU => UU.getMinutes()))),
      cE = (EE.range, UE((UU => {
        UU.setUTCSeconds(0, 0)
      }), ((UU, pU) => {
        UU.setTime(+UU + pU * Ja)
      }), ((UU, pU) => (pU - UU) / Ja), (UU => UU.getUTCMinutes()))),
      XE = (cE.range, UE((UU => {
        UU.setTime(UU - UU.getMilliseconds() - UU.getSeconds() * ta - UU.getMinutes() * Ja)
      }), ((UU, pU) => {
        UU.setTime(+UU + pU * ya)
      }), ((UU, pU) => (pU - UU) / ya), (UU => UU.getHours()))),
      dE = (XE.range, UE((UU => {
        UU.setUTCMinutes(0, 0, 0)
      }), ((UU, pU) => {
        UU.setTime(+UU + pU * ya)
      }), ((UU, pU) => (pU - UU) / ya), (UU => UU.getUTCHours()))),
      HE = (dE.range, UE((UU => UU.setHours(0, 0, 0, 0)), ((UU, pU) => UU.setDate(UU.getDate() + pU)), ((UU, pU) => (pU - UU - (pU.getTimezoneOffset() - UU.getTimezoneOffset()) * Ja) / ka), (UU => UU.getDate() - 1))),
      sE = (HE.range, UE((UU => {
        UU.setUTCHours(0, 0, 0, 0)
      }), ((UU, pU) => {
        UU.setUTCDate(UU.getUTCDate() + pU)
      }), ((UU, pU) => (pU - UU) / ka), (UU => UU.getUTCDate() - 1))),
      hE = (sE.range, UE((UU => {
        UU.setUTCHours(0, 0, 0, 0)
      }), ((UU, pU) => {
        UU.setUTCDate(UU.getUTCDate() + pU)
      }), ((UU, pU) => (pU - UU) / ka), (UU => Math.floor(UU / ka))));
    hE.range;

    function DE(UU) {
      return UE((pU => {
        pU.setDate(pU.getDate() - (pU.getDay() + 7 - UU) % 7), pU.setHours(0, 0, 0, 0)
      }), ((UU, pU) => {
        UU.setDate(UU.getDate() + 7 * pU)
      }), ((UU, pU) => (pU - UU - (pU.getTimezoneOffset() - UU.getTimezoneOffset()) * Ja) / oa))
    }
    const vE = DE(0),
      AE = DE(1),
      nE = DE(2),
      ME = DE(3),
      KE = DE(4),
      VE = DE(5),
      bE = DE(6);
    vE.range, AE.range, nE.range, ME.range, KE.range, VE.range, bE.range;

    function CE(UU) {
      return UE((pU => {
        pU.setUTCDate(pU.getUTCDate() - (pU.getUTCDay() + 7 - UU) % 7), pU.setUTCHours(0, 0, 0, 0)
      }), ((UU, pU) => {
        UU.setUTCDate(UU.getUTCDate() + 7 * pU)
      }), ((UU, pU) => (pU - UU) / oa))
    }
    const rE = CE(0),
      TE = CE(1),
      fE = CE(2),
      WE = CE(3),
      qE = CE(4),
      lE = CE(5),
      RE = CE(6),
      FE = (rE.range, TE.range, fE.range, WE.range, qE.range, lE.range, RE.range, UE((UU => {
        UU.setDate(1), UU.setHours(0, 0, 0, 0)
      }), ((UU, pU) => {
        UU.setMonth(UU.getMonth() + pU)
      }), ((UU, pU) => pU.getMonth() - UU.getMonth() + 12 * (pU.getFullYear() - UU.getFullYear())), (UU => UU.getMonth()))),
      PE = (FE.range, UE((UU => {
        UU.setUTCDate(1), UU.setUTCHours(0, 0, 0, 0)
      }), ((UU, pU) => {
        UU.setUTCMonth(UU.getUTCMonth() + pU)
      }), ((UU, pU) => pU.getUTCMonth() - UU.getUTCMonth() + 12 * (pU.getUTCFullYear() - UU.getUTCFullYear())), (UU => UU.getUTCMonth()))),
      IE = (PE.range, UE((UU => {
        UU.setMonth(0, 1), UU.setHours(0, 0, 0, 0)
      }), ((UU, pU) => {
        UU.setFullYear(UU.getFullYear() + pU)
      }), ((UU, pU) => pU.getFullYear() - UU.getFullYear()), (UU => UU.getFullYear())));
    IE.every = UU => isFinite(UU = Math.floor(UU)) && UU > 0 ? UE((pU => {
      pU.setFullYear(Math.floor(pU.getFullYear() / UU) * UU), pU.setMonth(0, 1), pU.setHours(0, 0, 0, 0)
    }), ((pU, aU) => {
      pU.setFullYear(pU.getFullYear() + aU * UU)
    })) : null;
    IE.range;
    const ZE = UE((UU => {
      UU.setUTCMonth(0, 1), UU.setUTCHours(0, 0, 0, 0)
    }), ((UU, pU) => {
      UU.setUTCFullYear(UU.getUTCFullYear() + pU)
    }), ((UU, pU) => pU.getUTCFullYear() - UU.getUTCFullYear()), (UU => UU.getUTCFullYear()));
    ZE.every = UU => isFinite(UU = Math.floor(UU)) && UU > 0 ? UE((pU => {
      pU.setUTCFullYear(Math.floor(pU.getUTCFullYear() / UU) * UU), pU.setUTCMonth(0, 1), pU.setUTCHours(0, 0, 0, 0)
    }), ((pU, aU) => {
      pU.setUTCFullYear(pU.getUTCFullYear() + aU * UU)
    })) : null;
    ZE.range;

    function xE(UU, pU, aU, EU, cU, XU) {
      const dU = [
        [aE, 1, ta],
        [aE, 5, 5e3],
        [aE, 15, 15e3],
        [aE, 30, 3e4],
        [XU, 1, Ja],
        [XU, 5, 3e5],
        [XU, 15, 9e5],
        [XU, 30, 18e5],
        [cU, 1, ya],
        [cU, 3, 108e5],
        [cU, 6, 216e5],
        [cU, 12, 432e5],
        [EU, 1, ka],
        [EU, 2, 1728e5],
        [aU, 1, oa],
        [pU, 1, ga],
        [pU, 3, 7776e6],
        [UU, 1, ma]
      ];

      function HU(pU, aU, EU) {
        const cU = Math.abs(aU - pU) / EU,
          XU = MU((UU => {
            let [, , pU] = UU;
            return pU
          })).right(dU, cU);
        if (XU === dU.length) return UU.every(vU(pU / ma, aU / ma, EU));
        if (0 === XU) return pE.every(Math.max(vU(pU, aU, EU), 1));
        const [HU, sU] = dU[cU / dU[XU - 1][2] < dU[XU][2] / cU ? XU - 1 : XU];
        return HU.every(sU)
      }
      return [function(UU, pU, aU) {
        const EU = pU < UU;
        EU && ([UU, pU] = [pU, UU]);
        const cU = aU && "function" === typeof aU.range ? aU : HU(UU, pU, aU),
          XU = cU ? cU.range(UU, +pU + 1) : [];
        return EU ? XU.reverse() : XU
      }, HU]
    }
    const [zE, BE] = xE(ZE, PE, rE, hE, dE, cE), [uE, YE] = xE(IE, FE, vE, HE, XE, EE);

    function NE(UU) {
      if (0 <= UU.y && UU.y < 100) {
        var pU = new Date(-1, UU.m, UU.d, UU.H, UU.M, UU.S, UU.L);
        return pU.setFullYear(UU.y), pU
      }
      return new Date(UU.y, UU.m, UU.d, UU.H, UU.M, UU.S, UU.L)
    }

    function LE(UU) {
      if (0 <= UU.y && UU.y < 100) {
        var pU = new Date(Date.UTC(-1, UU.m, UU.d, UU.H, UU.M, UU.S, UU.L));
        return pU.setUTCFullYear(UU.y), pU
      }
      return new Date(Date.UTC(UU.y, UU.m, UU.d, UU.H, UU.M, UU.S, UU.L))
    }

    function GE(UU, pU, aU) {
      return {
        y: UU,
        m: pU,
        d: aU,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }

    function SE(UU) {
      var pU = UU.dateTime,
        aU = UU.date,
        EU = UU.time,
        cU = UU.periods,
        XU = UU.days,
        dU = UU.shortDays,
        HU = UU.months,
        sU = UU.shortMonths,
        hU = gE(cU),
        DU = mE(cU),
        vU = gE(XU),
        AU = mE(XU),
        nU = gE(dU),
        MU = mE(dU),
        KU = gE(HU),
        VU = mE(HU),
        bU = gE(sU),
        CU = mE(sU),
        rU = {
          a: function(UU) {
            return dU[UU.getDay()]
          },
          A: function(UU) {
            return XU[UU.getDay()]
          },
          b: function(UU) {
            return sU[UU.getMonth()]
          },
          B: function(UU) {
            return HU[UU.getMonth()]
          },
          c: null,
          d: Cc,
          e: Cc,
          f: qc,
          g: Yc,
          G: Lc,
          H: rc,
          I: Tc,
          j: fc,
          L: Wc,
          m: lc,
          M: Rc,
          p: function(UU) {
            return cU[+(UU.getHours() >= 12)]
          },
          q: function(UU) {
            return 1 + ~~(UU.getMonth() / 3)
          },
          Q: HX,
          s: sX,
          S: Fc,
          u: Pc,
          U: Ic,
          V: xc,
          w: zc,
          W: Bc,
          x: null,
          X: null,
          y: uc,
          Y: Nc,
          Z: Gc,
          "%": dX
        },
        TU = {
          a: function(UU) {
            return dU[UU.getUTCDay()]
          },
          A: function(UU) {
            return XU[UU.getUTCDay()]
          },
          b: function(UU) {
            return sU[UU.getUTCMonth()]
          },
          B: function(UU) {
            return HU[UU.getUTCMonth()]
          },
          c: null,
          d: Sc,
          e: Sc,
          f: tc,
          g: aX,
          G: cX,
          H: ic,
          I: jc,
          j: ec,
          L: Qc,
          m: Jc,
          M: yc,
          p: function(UU) {
            return cU[+(UU.getUTCHours() >= 12)]
          },
          q: function(UU) {
            return 1 + ~~(UU.getUTCMonth() / 3)
          },
          Q: HX,
          s: sX,
          S: kc,
          u: oc,
          U: gc,
          V: wc,
          w: Oc,
          W: UX,
          x: null,
          X: null,
          y: pX,
          Y: EX,
          Z: XX,
          "%": dX
        },
        fU = {
          a: function(UU, pU, aU) {
            var EU = nU.exec(pU.slice(aU));
            return EU ? (UU.w = MU.get(EU[0].toLowerCase()), aU + EU[0].length) : -1
          },
          A: function(UU, pU, aU) {
            var EU = vU.exec(pU.slice(aU));
            return EU ? (UU.w = AU.get(EU[0].toLowerCase()), aU + EU[0].length) : -1
          },
          b: function(UU, pU, aU) {
            var EU = bU.exec(pU.slice(aU));
            return EU ? (UU.m = CU.get(EU[0].toLowerCase()), aU + EU[0].length) : -1
          },
          B: function(UU, pU, aU) {
            var EU = KU.exec(pU.slice(aU));
            return EU ? (UU.m = VU.get(EU[0].toLowerCase()), aU + EU[0].length) : -1
          },
          c: function(UU, aU, EU) {
            return lU(UU, pU, aU, EU)
          },
          d: sc,
          e: sc,
          f: Mc,
          g: cc,
          G: Ec,
          H: Dc,
          I: Dc,
          j: hc,
          L: nc,
          m: Hc,
          M: vc,
          p: function(UU, pU, aU) {
            var EU = hU.exec(pU.slice(aU));
            return EU ? (UU.p = DU.get(EU[0].toLowerCase()), aU + EU[0].length) : -1
          },
          q: dc,
          Q: Vc,
          s: bc,
          S: Ac,
          u: OE,
          U: Uc,
          V: pc,
          w: wE,
          W: ac,
          x: function(UU, pU, EU) {
            return lU(UU, aU, pU, EU)
          },
          X: function(UU, pU, aU) {
            return lU(UU, EU, pU, aU)
          },
          y: cc,
          Y: Ec,
          Z: Xc,
          "%": Kc
        };

      function WU(UU, pU) {
        return function(aU) {
          var EU, cU, XU, dU = [],
            HU = -1,
            sU = 0,
            hU = UU.length;
          for (aU instanceof Date || (aU = new Date(+aU)); ++HU < hU;) 37 === UU.charCodeAt(HU) && (dU.push(UU.slice(sU, HU)), null != (cU = QE[EU = UU.charAt(++HU)]) ? EU = UU.charAt(++HU) : cU = "e" === EU ? " " : "0", (XU = pU[EU]) && (EU = XU(aU, cU)), dU.push(EU), sU = HU + 1);
          return dU.push(UU.slice(sU, HU)), dU.join("")
        }
      }

      function qU(UU, pU) {
        return function(aU) {
          var EU, cU, XU = GE(1900, void 0, 1);
          if (lU(XU, UU, aU += "", 0) != aU.length) return null;
          if ("Q" in XU) return new Date(XU.Q);
          if ("s" in XU) return new Date(1e3 * XU.s + ("L" in XU ? XU.L : 0));
          if (pU && !("Z" in XU) && (XU.Z = 0), "p" in XU && (XU.H = XU.H % 12 + 12 * XU.p), void 0 === XU.m && (XU.m = "q" in XU ? XU.q : 0), "V" in XU) {
            if (XU.V < 1 || XU.V > 53) return null;
            "w" in XU || (XU.w = 1), "Z" in XU ? (cU = (EU = LE(GE(XU.y, 0, 1))).getUTCDay(), EU = cU > 4 || 0 === cU ? TE.ceil(EU) : TE(EU), EU = sE.offset(EU, 7 * (XU.V - 1)), XU.y = EU.getUTCFullYear(), XU.m = EU.getUTCMonth(), XU.d = EU.getUTCDate() + (XU.w + 6) % 7) : (cU = (EU = NE(GE(XU.y, 0, 1))).getDay(), EU = cU > 4 || 0 === cU ? AE.ceil(EU) : AE(EU), EU = HE.offset(EU, 7 * (XU.V - 1)), XU.y = EU.getFullYear(), XU.m = EU.getMonth(), XU.d = EU.getDate() + (XU.w + 6) % 7)
          } else("W" in XU || "U" in XU) && ("w" in XU || (XU.w = "u" in XU ? XU.u % 7 : "W" in XU ? 1 : 0), cU = "Z" in XU ? LE(GE(XU.y, 0, 1)).getUTCDay() : NE(GE(XU.y, 0, 1)).getDay(), XU.m = 0, XU.d = "W" in XU ? (XU.w + 6) % 7 + 7 * XU.W - (cU + 5) % 7 : XU.w + 7 * XU.U - (cU + 6) % 7);
          return "Z" in XU ? (XU.H += XU.Z / 100 | 0, XU.M += XU.Z % 100, LE(XU)) : NE(XU)
        }
      }

      function lU(UU, pU, aU, EU) {
        for (var cU, XU, dU = 0, HU = pU.length, sU = aU.length; dU < HU;) {
          if (EU >= sU) return -1;
          if (37 === (cU = pU.charCodeAt(dU++))) {
            if (cU = pU.charAt(dU++), !(XU = fU[cU in QE ? pU.charAt(dU++) : cU]) || (EU = XU(UU, aU, EU)) < 0) return -1
          } else if (cU != aU.charCodeAt(EU++)) return -1
        }
        return EU
      }
      return rU.x = WU(aU, rU), rU.X = WU(EU, rU), rU.c = WU(pU, rU), TU.x = WU(aU, TU), TU.X = WU(EU, TU), TU.c = WU(pU, TU), {
        format: function(UU) {
          var pU = WU(UU += "", rU);
          return pU.toString = function() {
            return UU
          }, pU
        },
        parse: function(UU) {
          var pU = qU(UU += "", !1);
          return pU.toString = function() {
            return UU
          }, pU
        },
        utcFormat: function(UU) {
          var pU = WU(UU += "", TU);
          return pU.toString = function() {
            return UU
          }, pU
        },
        utcParse: function(UU) {
          var pU = qU(UU += "", !0);
          return pU.toString = function() {
            return UU
          }, pU
        }
      }
    }
    var iE, jE, eE, QE = {
        "-": "",
        _: " ",
        0: "0"
      },
      tE = /^\s*\d+/,
      JE = /^%/,
      yE = /[\\^$*+?|[\]().{}]/g;

    function kE(UU, pU, aU) {
      var EU = UU < 0 ? "-" : "",
        cU = (EU ? -UU : UU) + "",
        XU = cU.length;
      return EU + (XU < aU ? new Array(aU - XU + 1).join(pU) + cU : cU)
    }

    function oE(UU) {
      return UU.replace(yE, "\\$&")
    }

    function gE(UU) {
      return new RegExp("^(?:" + UU.map(oE).join("|") + ")", "i")
    }

    function mE(UU) {
      return new Map(UU.map(((UU, pU) => [UU.toLowerCase(), pU])))
    }

    function wE(UU, pU, aU) {
      var EU = tE.exec(pU.slice(aU, aU + 1));
      return EU ? (UU.w = +EU[0], aU + EU[0].length) : -1
    }

    function OE(UU, pU, aU) {
      var EU = tE.exec(pU.slice(aU, aU + 1));
      return EU ? (UU.u = +EU[0], aU + EU[0].length) : -1
    }

    function Uc(UU, pU, aU) {
      var EU = tE.exec(pU.slice(aU, aU + 2));
      return EU ? (UU.U = +EU[0], aU + EU[0].length) : -1
    }

    function pc(UU, pU, aU) {
      var EU = tE.exec(pU.slice(aU, aU + 2));
      return EU ? (UU.V = +EU[0], aU + EU[0].length) : -1
    }

    function ac(UU, pU, aU) {
      var EU = tE.exec(pU.slice(aU, aU + 2));
      return EU ? (UU.W = +EU[0], aU + EU[0].length) : -1
    }

    function Ec(UU, pU, aU) {
      var EU = tE.exec(pU.slice(aU, aU + 4));
      return EU ? (UU.y = +EU[0], aU + EU[0].length) : -1
    }

    function cc(UU, pU, aU) {
      var EU = tE.exec(pU.slice(aU, aU + 2));
      return EU ? (UU.y = +EU[0] + (+EU[0] > 68 ? 1900 : 2e3), aU + EU[0].length) : -1
    }

    function Xc(UU, pU, aU) {
      var EU = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(pU.slice(aU, aU + 6));
      return EU ? (UU.Z = EU[1] ? 0 : -(EU[2] + (EU[3] || "00")), aU + EU[0].length) : -1
    }

    function dc(UU, pU, aU) {
      var EU = tE.exec(pU.slice(aU, aU + 1));
      return EU ? (UU.q = 3 * EU[0] - 3, aU + EU[0].length) : -1
    }

    function Hc(UU, pU, aU) {
      var EU = tE.exec(pU.slice(aU, aU + 2));
      return EU ? (UU.m = EU[0] - 1, aU + EU[0].length) : -1
    }

    function sc(UU, pU, aU) {
      var EU = tE.exec(pU.slice(aU, aU + 2));
      return EU ? (UU.d = +EU[0], aU + EU[0].length) : -1
    }

    function hc(UU, pU, aU) {
      var EU = tE.exec(pU.slice(aU, aU + 3));
      return EU ? (UU.m = 0, UU.d = +EU[0], aU + EU[0].length) : -1
    }

    function Dc(UU, pU, aU) {
      var EU = tE.exec(pU.slice(aU, aU + 2));
      return EU ? (UU.H = +EU[0], aU + EU[0].length) : -1
    }

    function vc(UU, pU, aU) {
      var EU = tE.exec(pU.slice(aU, aU + 2));
      return EU ? (UU.M = +EU[0], aU + EU[0].length) : -1
    }

    function Ac(UU, pU, aU) {
      var EU = tE.exec(pU.slice(aU, aU + 2));
      return EU ? (UU.S = +EU[0], aU + EU[0].length) : -1
    }

    function nc(UU, pU, aU) {
      var EU = tE.exec(pU.slice(aU, aU + 3));
      return EU ? (UU.L = +EU[0], aU + EU[0].length) : -1
    }

    function Mc(UU, pU, aU) {
      var EU = tE.exec(pU.slice(aU, aU + 6));
      return EU ? (UU.L = Math.floor(EU[0] / 1e3), aU + EU[0].length) : -1
    }

    function Kc(UU, pU, aU) {
      var EU = JE.exec(pU.slice(aU, aU + 1));
      return EU ? aU + EU[0].length : -1
    }

    function Vc(UU, pU, aU) {
      var EU = tE.exec(pU.slice(aU));
      return EU ? (UU.Q = +EU[0], aU + EU[0].length) : -1
    }

    function bc(UU, pU, aU) {
      var EU = tE.exec(pU.slice(aU));
      return EU ? (UU.s = +EU[0], aU + EU[0].length) : -1
    }

    function Cc(UU, pU) {
      return kE(UU.getDate(), pU, 2)
    }

    function rc(UU, pU) {
      return kE(UU.getHours(), pU, 2)
    }

    function Tc(UU, pU) {
      return kE(UU.getHours() % 12 || 12, pU, 2)
    }

    function fc(UU, pU) {
      return kE(1 + HE.count(IE(UU), UU), pU, 3)
    }

    function Wc(UU, pU) {
      return kE(UU.getMilliseconds(), pU, 3)
    }

    function qc(UU, pU) {
      return Wc(UU, pU) + "000"
    }

    function lc(UU, pU) {
      return kE(UU.getMonth() + 1, pU, 2)
    }

    function Rc(UU, pU) {
      return kE(UU.getMinutes(), pU, 2)
    }

    function Fc(UU, pU) {
      return kE(UU.getSeconds(), pU, 2)
    }

    function Pc(UU) {
      var pU = UU.getDay();
      return 0 === pU ? 7 : pU
    }

    function Ic(UU, pU) {
      return kE(vE.count(IE(UU) - 1, UU), pU, 2)
    }

    function Zc(UU) {
      var pU = UU.getDay();
      return pU >= 4 || 0 === pU ? KE(UU) : KE.ceil(UU)
    }

    function xc(UU, pU) {
      return UU = Zc(UU), kE(KE.count(IE(UU), UU) + (4 === IE(UU).getDay()), pU, 2)
    }

    function zc(UU) {
      return UU.getDay()
    }

    function Bc(UU, pU) {
      return kE(AE.count(IE(UU) - 1, UU), pU, 2)
    }

    function uc(UU, pU) {
      return kE(UU.getFullYear() % 100, pU, 2)
    }

    function Yc(UU, pU) {
      return kE((UU = Zc(UU)).getFullYear() % 100, pU, 2)
    }

    function Nc(UU, pU) {
      return kE(UU.getFullYear() % 1e4, pU, 4)
    }

    function Lc(UU, pU) {
      var aU = UU.getDay();
      return kE((UU = aU >= 4 || 0 === aU ? KE(UU) : KE.ceil(UU)).getFullYear() % 1e4, pU, 4)
    }

    function Gc(UU) {
      var pU = UU.getTimezoneOffset();
      return (pU > 0 ? "-" : (pU *= -1, "+")) + kE(pU / 60 | 0, "0", 2) + kE(pU % 60, "0", 2)
    }

    function Sc(UU, pU) {
      return kE(UU.getUTCDate(), pU, 2)
    }

    function ic(UU, pU) {
      return kE(UU.getUTCHours(), pU, 2)
    }

    function jc(UU, pU) {
      return kE(UU.getUTCHours() % 12 || 12, pU, 2)
    }

    function ec(UU, pU) {
      return kE(1 + sE.count(ZE(UU), UU), pU, 3)
    }

    function Qc(UU, pU) {
      return kE(UU.getUTCMilliseconds(), pU, 3)
    }

    function tc(UU, pU) {
      return Qc(UU, pU) + "000"
    }

    function Jc(UU, pU) {
      return kE(UU.getUTCMonth() + 1, pU, 2)
    }

    function yc(UU, pU) {
      return kE(UU.getUTCMinutes(), pU, 2)
    }

    function kc(UU, pU) {
      return kE(UU.getUTCSeconds(), pU, 2)
    }

    function oc(UU) {
      var pU = UU.getUTCDay();
      return 0 === pU ? 7 : pU
    }

    function gc(UU, pU) {
      return kE(rE.count(ZE(UU) - 1, UU), pU, 2)
    }

    function mc(UU) {
      var pU = UU.getUTCDay();
      return pU >= 4 || 0 === pU ? qE(UU) : qE.ceil(UU)
    }

    function wc(UU, pU) {
      return UU = mc(UU), kE(qE.count(ZE(UU), UU) + (4 === ZE(UU).getUTCDay()), pU, 2)
    }

    function Oc(UU) {
      return UU.getUTCDay()
    }

    function UX(UU, pU) {
      return kE(TE.count(ZE(UU) - 1, UU), pU, 2)
    }

    function pX(UU, pU) {
      return kE(UU.getUTCFullYear() % 100, pU, 2)
    }

    function aX(UU, pU) {
      return kE((UU = mc(UU)).getUTCFullYear() % 100, pU, 2)
    }

    function EX(UU, pU) {
      return kE(UU.getUTCFullYear() % 1e4, pU, 4)
    }

    function cX(UU, pU) {
      var aU = UU.getUTCDay();
      return kE((UU = aU >= 4 || 0 === aU ? qE(UU) : qE.ceil(UU)).getUTCFullYear() % 1e4, pU, 4)
    }

    function XX() {
      return "+0000"
    }

    function dX() {
      return "%"
    }

    function HX(UU) {
      return +UU
    }

    function sX(UU) {
      return Math.floor(+UU / 1e3)
    }

    function hX(UU) {
      return new Date(UU)
    }

    function DX(UU) {
      return UU instanceof Date ? +UU : +new Date(+UU)
    }

    function vX(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU) {
      var DU = Bp(),
        vU = DU.invert,
        AU = DU.domain,
        nU = hU(".%L"),
        MU = hU(":%S"),
        KU = hU("%I:%M"),
        VU = hU("%I %p"),
        bU = hU("%a %d"),
        CU = hU("%b %d"),
        rU = hU("%B"),
        TU = hU("%Y");

      function fU(UU) {
        return (sU(UU) < UU ? nU : HU(UU) < UU ? MU : dU(UU) < UU ? KU : XU(UU) < UU ? VU : EU(UU) < UU ? cU(UU) < UU ? bU : CU : aU(UU) < UU ? rU : TU)(UU)
      }
      return DU.invert = function(UU) {
        return new Date(vU(UU))
      }, DU.domain = function(UU) {
        return arguments.length ? AU(Array.from(UU, DX)) : AU().map(hX)
      }, DU.ticks = function(pU) {
        var aU = AU();
        return UU(aU[0], aU[aU.length - 1], null == pU ? 10 : pU)
      }, DU.tickFormat = function(UU, pU) {
        return null == pU ? fU : hU(pU)
      }, DU.nice = function(UU) {
        var aU = AU();
        return UU && "function" === typeof UU.range || (UU = pU(aU[0], aU[aU.length - 1], null == UU ? 10 : UU)), UU ? AU(Ha(aU, UU)) : DU
      }, DU.copy = function() {
        return xp(DU, vX(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU))
      }, DU
    }

    function AX() {
      return Np.d.apply(vX(uE, YE, IE, FE, vE, HE, XE, EE, aE, jE).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function nX() {
      return Np.d.apply(vX(zE, BE, ZE, PE, rE, sE, dE, cE, aE, eE).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function MX() {
      var UU, pU, aU, EU, cU, XU = 0,
        dU = 1,
        HU = Rp,
        sU = !1;

      function hU(pU) {
        return null == pU || isNaN(pU = +pU) ? cU : HU(0 === aU ? .5 : (pU = (EU(pU) - UU) * aU, sU ? Math.max(0, Math.min(1, pU)) : pU))
      }

      function DU(UU) {
        return function(pU) {
          var aU, EU;
          return arguments.length ? ([aU, EU] = pU, HU = UU(aU, EU), hU) : [HU(0), HU(1)]
        }
      }
      return hU.domain = function(cU) {
          return arguments.length ? ([XU, dU] = cU, UU = EU(XU = +XU), pU = EU(dU = +dU), aU = UU === pU ? 0 : 1 / (pU - UU), hU) : [XU, dU]
        }, hU.clamp = function(UU) {
          return arguments.length ? (sU = !!UU, hU) : sU
        }, hU.interpolator = function(UU) {
          return arguments.length ? (HU = UU, hU) : HU
        }, hU.range = DU(fp), hU.rangeRound = DU(Wp), hU.unknown = function(UU) {
          return arguments.length ? (cU = UU, hU) : cU
        },
        function(cU) {
          return EU = cU, UU = cU(XU), pU = cU(dU), aU = UU === pU ? 0 : 1 / (pU - UU), hU
        }
    }

    function KX(UU, pU) {
      return pU.domain(UU.domain()).interpolator(UU.interpolator()).clamp(UU.clamp()).unknown(UU.unknown())
    }

    function VX() {
      var UU = ca(MX()(Rp));
      return UU.copy = function() {
        return KX(UU, VX())
      }, Np.b.apply(UU, arguments)
    }

    function bX() {
      var UU = Va(MX()).domain([1, 10]);
      return UU.copy = function() {
        return KX(UU, bX()).base(UU.base())
      }, Np.b.apply(UU, arguments)
    }

    function CX() {
      var UU = Ta(MX());
      return UU.copy = function() {
        return KX(UU, CX()).constant(UU.constant())
      }, Np.b.apply(UU, arguments)
    }

    function rX() {
      var UU = Fa(MX());
      return UU.copy = function() {
        return KX(UU, rX()).exponent(UU.exponent())
      }, Np.b.apply(UU, arguments)
    }

    function TX() {
      return rX.apply(null, arguments).exponent(.5)
    }

    function fX() {
      var UU = [],
        pU = Rp;

      function aU(aU) {
        if (null != aU && !isNaN(aU = +aU)) return pU((TU(UU, aU, 1) - 1) / (UU.length - 1))
      }
      return aU.domain = function(pU) {
        if (!arguments.length) return UU.slice();
        UU = [];
        for (let aU of pU) null == aU || isNaN(aU = +aU) || UU.push(aU);
        return UU.sort(AU), aU
      }, aU.interpolator = function(UU) {
        return arguments.length ? (pU = UU, aU) : pU
      }, aU.range = function() {
        return UU.map(((aU, EU) => pU(EU / (UU.length - 1))))
      }, aU.quantiles = function(pU) {
        return Array.from({
          length: pU + 1
        }, ((aU, EU) => Sa(UU, EU / pU)))
      }, aU.copy = function() {
        return fX(pU).domain(UU)
      }, Np.b.apply(aU, arguments)
    }

    function WX(UU, pU) {
      void 0 === pU && (pU = UU, UU = fp);
      for (var aU = 0, EU = pU.length - 1, cU = pU[0], XU = new Array(EU < 0 ? 0 : EU); aU < EU;) XU[aU] = UU(cU, cU = pU[++aU]);
      return function(UU) {
        var pU = Math.max(0, Math.min(EU - 1, Math.floor(UU *= EU)));
        return XU[pU](UU - pU)
      }
    }

    function qX() {
      var UU, pU, aU, EU, cU, XU, dU, HU = 0,
        sU = .5,
        hU = 1,
        DU = 1,
        vU = Rp,
        AU = !1;

      function nU(UU) {
        return isNaN(UU = +UU) ? dU : (UU = .5 + ((UU = +XU(UU)) - pU) * (DU * UU < DU * pU ? EU : cU), vU(AU ? Math.max(0, Math.min(1, UU)) : UU))
      }

      function MU(UU) {
        return function(pU) {
          var aU, EU, cU;
          return arguments.length ? ([aU, EU, cU] = pU, vU = WX(UU, [aU, EU, cU]), nU) : [vU(0), vU(.5), vU(1)]
        }
      }
      return nU.domain = function(dU) {
          return arguments.length ? ([HU, sU, hU] = dU, UU = XU(HU = +HU), pU = XU(sU = +sU), aU = XU(hU = +hU), EU = UU === pU ? 0 : .5 / (pU - UU), cU = pU === aU ? 0 : .5 / (aU - pU), DU = pU < UU ? -1 : 1, nU) : [HU, sU, hU]
        }, nU.clamp = function(UU) {
          return arguments.length ? (AU = !!UU, nU) : AU
        }, nU.interpolator = function(UU) {
          return arguments.length ? (vU = UU, nU) : vU
        }, nU.range = MU(fp), nU.rangeRound = MU(Wp), nU.unknown = function(UU) {
          return arguments.length ? (dU = UU, nU) : dU
        },
        function(dU) {
          return XU = dU, UU = dU(HU), pU = dU(sU), aU = dU(hU), EU = UU === pU ? 0 : .5 / (pU - UU), cU = pU === aU ? 0 : .5 / (aU - pU), DU = pU < UU ? -1 : 1, nU
        }
    }

    function lX() {
      var UU = ca(qX()(Rp));
      return UU.copy = function() {
        return KX(UU, lX())
      }, Np.b.apply(UU, arguments)
    }

    function RX() {
      var UU = Va(qX()).domain([.1, 1, 10]);
      return UU.copy = function() {
        return KX(UU, RX()).base(UU.base())
      }, Np.b.apply(UU, arguments)
    }

    function FX() {
      var UU = Ta(qX());
      return UU.copy = function() {
        return KX(UU, FX()).constant(UU.constant())
      }, Np.b.apply(UU, arguments)
    }

    function PX() {
      var UU = Fa(qX());
      return UU.copy = function() {
        return KX(UU, PX()).exponent(UU.exponent())
      }, Np.b.apply(UU, arguments)
    }

    function IX() {
      return PX.apply(null, arguments).exponent(.5)
    }

    function ZX(UU, pU) {
      if ((cU = UU.length) > 1)
        for (var aU, EU, cU, XU = 1, dU = UU[pU[0]], HU = dU.length; XU < cU; ++XU)
          for (EU = dU, dU = UU[pU[XU]], aU = 0; aU < HU; ++aU) dU[aU][1] += dU[aU][0] = isNaN(EU[aU][1]) ? EU[aU][0] : EU[aU][1]
    }! function(UU) {
      iE = SE(UU), jE = iE.format, iE.parse, eE = iE.utcFormat, iE.utcParse
    }({
      dateTime: "%x, %X",
      date: "%-m/%-d/%Y",
      time: "%-I:%M:%S %p",
      periods: ["AM", "PM"],
      days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    });
    var xX = aU(10133),
      zX = aU(10005);

    function BX(UU) {
      for (var pU = UU.length, aU = new Array(pU); --pU >= 0;) aU[pU] = pU;
      return aU
    }

    function uX(UU, pU) {
      return UU[pU]
    }

    function YX(UU) {
      const pU = [];
      return pU.key = UU, pU
    }

    function NX() {
      var UU = (0, zX.b)([]),
        pU = BX,
        aU = ZX,
        EU = uX;

      function cU(cU) {
        var XU, dU, HU = Array.from(UU.apply(this, arguments), YX),
          sU = HU.length,
          hU = -1;
        for (const UU of cU)
          for (XU = 0, ++hU; XU < sU; ++XU)(HU[XU][hU] = [0, +EU(UU, HU[XU].key, hU, cU)]).data = UU;
        for (XU = 0, dU = (0, xX.d)(pU(HU)); XU < sU; ++XU) HU[dU[XU]].index = XU;
        return aU(HU, dU), HU
      }
      return cU.keys = function(pU) {
        return arguments.length ? (UU = "function" === typeof pU ? pU : (0, zX.b)(Array.from(pU)), cU) : UU
      }, cU.value = function(UU) {
        return arguments.length ? (EU = "function" === typeof UU ? UU : (0, zX.b)(+UU), cU) : EU
      }, cU.order = function(UU) {
        return arguments.length ? (pU = null == UU ? BX : "function" === typeof UU ? UU : (0, zX.b)(Array.from(UU)), cU) : pU
      }, cU.offset = function(UU) {
        return arguments.length ? (aU = null == UU ? ZX : UU, cU) : aU
      }, cU
    }
    var LX = aU(10072),
      GX = aU.n(LX),
      SX = aU(10090),
      iX = aU.n(SX),
      jX = aU(9292),
      eX = aU.n(jX),
      QX = aU(9141),
      tX = aU.n(QX),
      JX = aU(9057),
      yX = aU.n(JX),
      kX = aU(9075),
      oX = aU.n(kX),
      gX = aU(10099),
      mX = aU.n(gX),
      wX = aU(9064),
      OX = aU.n(wX),
      Ud = aU(9963),
      pd = aU.n(Ud),
      Ed = aU(10111),
      cd = aU.n(Ed),
      Xd = aU(9388),
      dd = aU.n(Xd),
      Hd = aU(10118),
      sd = aU.n(Hd);

    function hd() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function Dd(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return nd(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? nd(UU, pU) : void 0
      }
    }

    function vd(UU) {
      if ("undefined" !== typeof Symbol && Symbol.iterator in Object(UU)) return Array.from(UU)
    }

    function Ad(UU) {
      if (Array.isArray(UU)) return nd(UU)
    }

    function nd(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }
    var Md = function(UU) {
        return UU
      },
      Kd = {
        "@@functional/placeholder": !0
      },
      Vd = function(UU) {
        return UU === Kd
      },
      bd = function(UU) {
        return function pU() {
          return 0 === arguments.length || 1 === arguments.length && Vd(arguments.length <= 0 ? void 0 : arguments[0]) ? pU : UU.apply(void 0, arguments)
        }
      },
      Cd = function UU(pU, aU) {
        return 1 === pU ? aU : bd((function() {
          for (var EU = arguments.length, cU = new Array(EU), XU = 0; XU < EU; XU++) cU[XU] = arguments[XU];
          var dU = cU.filter((function(UU) {
            return UU !== Kd
          })).length;
          return dU >= pU ? aU.apply(void 0, cU) : UU(pU - dU, bd((function() {
            for (var UU = arguments.length, pU = new Array(UU), EU = 0; EU < UU; EU++) pU[EU] = arguments[EU];
            var XU, dU = cU.map((function(UU) {
              return Vd(UU) ? pU.shift() : UU
            }));
            return aU.apply(void 0, (XU = dU, Ad(XU) || vd(XU) || Dd(XU) || hd()).concat(pU))
          })))
        }))
      },
      rd = function(UU) {
        return Cd(UU.length, UU)
      },
      Td = function(UU, pU) {
        for (var aU = [], EU = UU; EU < pU; ++EU) aU[EU - UU] = EU;
        return aU
      },
      fd = rd((function(UU, pU) {
        return Array.isArray(pU) ? pU.map(UU) : Object.keys(pU).map((function(UU) {
          return pU[UU]
        })).map(UU)
      })),
      Wd = function() {
        for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
        if (!pU.length) return Md;
        var EU = pU.reverse(),
          cU = EU[0],
          XU = EU.slice(1);
        return function() {
          return XU.reduce((function(UU, pU) {
            return pU(UU)
          }), cU.apply(void 0, arguments))
        }
      },
      qd = function(UU) {
        return Array.isArray(UU) ? UU.reverse() : UU.split("").reverse.join("")
      },
      ld = function(UU) {
        var pU = null,
          aU = null;
        return function() {
          for (var EU = arguments.length, cU = new Array(EU), XU = 0; XU < EU; XU++) cU[XU] = arguments[XU];
          return pU && cU.every((function(UU, aU) {
            return UU === pU[aU]
          })) ? aU : (pU = cU, aU = UU.apply(void 0, cU))
        }
      };
    const Rd = {
      rangeStep: function(UU, pU, aU) {
        for (var EU = new(sd())(UU), cU = 0, XU = []; EU.lt(pU) && cU < 1e5;) XU.push(EU.toNumber()), EU = EU.add(aU), cU++;
        return XU
      },
      getDigitCount: function(UU) {
        return 0 === UU ? 1 : Math.floor(new(sd())(UU).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: rd((function(UU, pU, aU) {
        var EU = +UU;
        return EU + aU * (+pU - EU)
      })),
      uninterpolateNumber: rd((function(UU, pU, aU) {
        var EU = pU - +UU;
        return (aU - UU) / (EU = EU || 1 / 0)
      })),
      uninterpolateTruncation: rd((function(UU, pU, aU) {
        var EU = pU - +UU;
        return EU = EU || 1 / 0, Math.max(0, Math.min(1, (aU - UU) / EU))
      }))
    };

    function Fd(UU) {
      return Zd(UU) || Id(UU) || Bd(UU) || Pd()
    }

    function Pd() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function Id(UU) {
      if ("undefined" !== typeof Symbol && Symbol.iterator in Object(UU)) return Array.from(UU)
    }

    function Zd(UU) {
      if (Array.isArray(UU)) return ud(UU)
    }

    function xd(UU, pU) {
      return Nd(UU) || Yd(UU, pU) || Bd(UU, pU) || zd()
    }

    function zd() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function Bd(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return ud(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? ud(UU, pU) : void 0
      }
    }

    function ud(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function Yd(UU, pU) {
      if ("undefined" !== typeof Symbol && Symbol.iterator in Object(UU)) {
        var aU = [],
          EU = !0,
          cU = !1,
          XU = void 0;
        try {
          for (var dU, HU = UU[Symbol.iterator](); !(EU = (dU = HU.next()).done) && (aU.push(dU.value), !pU || aU.length !== pU); EU = !0);
        } catch (sU) {
          cU = !0, XU = sU
        } finally {
          try {
            EU || null == HU.return || HU.return()
          } finally {
            if (cU) throw XU
          }
        }
        return aU
      }
    }

    function Nd(UU) {
      if (Array.isArray(UU)) return UU
    }

    function Ld(UU) {
      var pU = xd(UU, 2),
        aU = pU[0],
        EU = pU[1],
        cU = aU,
        XU = EU;
      return aU > EU && (cU = EU, XU = aU), [cU, XU]
    }

    function Gd(UU, pU, aU) {
      if (UU.lte(0)) return new(sd())(0);
      var EU = Rd.getDigitCount(UU.toNumber()),
        cU = new(sd())(10).pow(EU),
        XU = UU.div(cU),
        dU = 1 !== EU ? .05 : .1,
        HU = new(sd())(Math.ceil(XU.div(dU).toNumber())).add(aU).mul(dU).mul(cU);
      return pU ? HU : new(sd())(Math.ceil(HU))
    }

    function Sd(UU, pU, aU) {
      var EU = 1,
        cU = new(sd())(UU);
      if (!cU.isint() && aU) {
        var XU = Math.abs(UU);
        XU < 1 ? (EU = new(sd())(10).pow(Rd.getDigitCount(UU) - 1), cU = new(sd())(Math.floor(cU.div(EU).toNumber())).mul(EU)) : XU > 1 && (cU = new(sd())(Math.floor(UU)))
      } else 0 === UU ? cU = new(sd())(Math.floor((pU - 1) / 2)) : aU || (cU = new(sd())(Math.floor(UU)));
      var dU = Math.floor((pU - 1) / 2);
      return Wd(fd((function(UU) {
        return cU.add(new(sd())(UU - dU).mul(EU)).toNumber()
      })), Td)(0, pU)
    }

    function jd(UU, pU, aU, EU) {
      var cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((pU - UU) / (aU - 1))) return {
        step: new(sd())(0),
        tickMin: new(sd())(0),
        tickMax: new(sd())(0)
      };
      var XU, dU = Gd(new(sd())(pU).sub(UU).div(aU - 1), EU, cU);
      XU = UU <= 0 && pU >= 0 ? new(sd())(0) : (XU = new(sd())(UU).add(pU).div(2)).sub(new(sd())(XU).mod(dU));
      var HU = Math.ceil(XU.sub(UU).div(dU).toNumber()),
        sU = Math.ceil(new(sd())(pU).sub(XU).div(dU).toNumber()),
        hU = HU + sU + 1;
      return hU > aU ? jd(UU, pU, aU, EU, cU + 1) : (hU < aU && (sU = pU > 0 ? sU + (aU - hU) : sU, HU = pU > 0 ? HU : HU + (aU - hU)), {
        step: dU,
        tickMin: XU.sub(new(sd())(HU).mul(dU)),
        tickMax: XU.add(new(sd())(sU).mul(dU))
      })
    }
    var ed = ld((function(UU) {
        var pU = xd(UU, 2),
          aU = pU[0],
          EU = pU[1],
          cU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          XU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          dU = Math.max(cU, 2),
          HU = xd(Ld([aU, EU]), 2),
          sU = HU[0],
          hU = HU[1];
        if (sU === -1 / 0 || hU === 1 / 0) {
          var DU = hU === 1 / 0 ? [sU].concat(Fd(Td(0, cU - 1).map((function() {
            return 1 / 0
          })))) : [].concat(Fd(Td(0, cU - 1).map((function() {
            return -1 / 0
          }))), [hU]);
          return aU > EU ? qd(DU) : DU
        }
        if (sU === hU) return Sd(sU, cU, XU);
        var vU = jd(sU, hU, dU, XU),
          AU = vU.step,
          nU = vU.tickMin,
          MU = vU.tickMax,
          KU = Rd.rangeStep(nU, MU.add(new(sd())(.1).mul(AU)), AU);
        return aU > EU ? qd(KU) : KU
      })),
      Qd = (ld((function(UU) {
        var pU = xd(UU, 2),
          aU = pU[0],
          EU = pU[1],
          cU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          XU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          dU = Math.max(cU, 2),
          HU = xd(Ld([aU, EU]), 2),
          sU = HU[0],
          hU = HU[1];
        if (sU === -1 / 0 || hU === 1 / 0) return [aU, EU];
        if (sU === hU) return Sd(sU, cU, XU);
        var DU = Gd(new(sd())(hU).sub(sU).div(dU - 1), XU, 0),
          vU = Wd(fd((function(UU) {
            return new(sd())(sU).add(new(sd())(UU).mul(DU)).toNumber()
          })), Td)(0, dU).filter((function(UU) {
            return UU >= sU && UU <= hU
          }));
        return aU > EU ? qd(vU) : vU
      })), ld((function(UU, pU) {
        var aU = xd(UU, 2),
          EU = aU[0],
          cU = aU[1],
          XU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          dU = xd(Ld([EU, cU]), 2),
          HU = dU[0],
          sU = dU[1];
        if (HU === -1 / 0 || sU === 1 / 0) return [EU, cU];
        if (HU === sU) return [HU];
        var hU = Math.max(pU, 2),
          DU = Gd(new(sd())(sU).sub(HU).div(hU - 1), XU, 0),
          vU = [].concat(Fd(Rd.rangeStep(new(sd())(HU), new(sd())(sU).sub(new(sd())(.99).mul(DU)), DU)), [sU]);
        return EU > cU ? qd(vU) : vU
      }))),
      td = aU(10120),
      Jd = aU(9051),
      yd = aU(9306),
      kd = aU(10124);

    function od(UU) {
      return od = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, od(UU)
    }

    function gd(UU) {
      return UH(UU) || Od(UU) || wd(UU) || md()
    }

    function md() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }

    function wd(UU, pU) {
      if (UU) {
        if ("string" === typeof UU) return pH(UU, pU);
        var aU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? pH(UU, pU) : void 0
      }
    }

    function Od(UU) {
      if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
    }

    function UH(UU) {
      if (Array.isArray(UU)) return pH(UU)
    }

    function pH(UU, pU) {
      (null == pU || pU > UU.length) && (pU = UU.length);
      for (var aU = 0, EU = new Array(pU); aU < pU; aU++) EU[aU] = UU[aU];
      return EU
    }

    function aH(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function EH(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? aH(Object(aU), !0).forEach((function(pU) {
          cH(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : aH(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function cH(UU, pU, aU) {
      return (pU = XH(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function XH(UU) {
      var pU = dH(UU, "string");
      return "symbol" == od(pU) ? pU : pU + ""
    }

    function dH(UU, pU) {
      if ("object" != od(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != od(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }

    function HH(UU, pU, aU) {
      return eX()(UU) || eX()(pU) ? aU : (0, Jd.w)(pU) ? oX()(UU, pU, aU) : tX()(pU) ? pU(UU) : aU
    }

    function sH(UU, pU, aU, EU) {
      var cU = mX()(UU, (function(UU) {
        return HH(UU, pU)
      }));
      if ("number" === aU) {
        var XU = cU.filter((function(UU) {
          return (0, Jd.y)(UU) || parseFloat(UU)
        }));
        return XU.length ? [iX()(XU), GX()(XU)] : [1 / 0, -1 / 0]
      }
      return (EU ? cU.filter((function(UU) {
        return !eX()(UU)
      })) : cU).map((function(UU) {
        return (0, Jd.w)(UU) || UU instanceof Date ? UU : ""
      }))
    }
    var hH = function(UU) {
        var pU, aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          EU = arguments.length > 2 ? arguments[2] : void 0,
          cU = arguments.length > 3 ? arguments[3] : void 0,
          XU = -1,
          dU = null !== (pU = null === aU || void 0 === aU ? void 0 : aU.length) && void 0 !== pU ? pU : 0;
        if (dU <= 1) return 0;
        if (cU && "angleAxis" === cU.axisType && Math.abs(Math.abs(cU.range[1] - cU.range[0]) - 360) <= 1e-6)
          for (var HU = cU.range, sU = 0; sU < dU; sU++) {
            var hU = sU > 0 ? EU[sU - 1].coordinate : EU[dU - 1].coordinate,
              DU = EU[sU].coordinate,
              vU = sU >= dU - 1 ? EU[0].coordinate : EU[sU + 1].coordinate,
              AU = void 0;
            if ((0, Jd.D)(DU - hU) !== (0, Jd.D)(vU - DU)) {
              var nU = [];
              if ((0, Jd.D)(vU - DU) === (0, Jd.D)(HU[1] - HU[0])) {
                AU = vU;
                var MU = DU + HU[1] - HU[0];
                nU[0] = Math.min(MU, (MU + hU) / 2), nU[1] = Math.max(MU, (MU + hU) / 2)
              } else {
                AU = hU;
                var KU = vU + HU[1] - HU[0];
                nU[0] = Math.min(DU, (KU + DU) / 2), nU[1] = Math.max(DU, (KU + DU) / 2)
              }
              var VU = [Math.min(DU, (AU + DU) / 2), Math.max(DU, (AU + DU) / 2)];
              if (UU > VU[0] && UU <= VU[1] || UU >= nU[0] && UU <= nU[1]) {
                XU = EU[sU].index;
                break
              }
            } else {
              var bU = Math.min(hU, vU),
                CU = Math.max(hU, vU);
              if (UU > (bU + DU) / 2 && UU <= (CU + DU) / 2) {
                XU = EU[sU].index;
                break
              }
            }
          } else
            for (var rU = 0; rU < dU; rU++)
              if (0 === rU && UU <= (aU[rU].coordinate + aU[rU + 1].coordinate) / 2 || rU > 0 && rU < dU - 1 && UU > (aU[rU].coordinate + aU[rU - 1].coordinate) / 2 && UU <= (aU[rU].coordinate + aU[rU + 1].coordinate) / 2 || rU === dU - 1 && UU > (aU[rU].coordinate + aU[rU - 1].coordinate) / 2) {
                XU = aU[rU].index;
                break
              } return XU
      },
      DH = function(UU) {
        var pU, aU, EU = UU.type.displayName,
          cU = null !== (pU = UU.type) && void 0 !== pU && pU.defaultProps ? EH(EH({}, UU.type.defaultProps), UU.props) : UU.props,
          XU = cU.stroke,
          dU = cU.fill;
        switch (EU) {
          case "Line":
            aU = XU;
            break;
          case "Area":
          case "Radar":
            aU = XU && "none" !== XU ? XU : dU;
            break;
          default:
            aU = dU
        }
        return aU
      },
      vH = function(UU) {
        var pU = UU.barSize,
          aU = UU.totalSize,
          EU = UU.stackGroups,
          cU = void 0 === EU ? {} : EU;
        if (!cU) return {};
        for (var XU = {}, dU = Object.keys(cU), HU = 0, sU = dU.length; HU < sU; HU++)
          for (var hU = cU[dU[HU]].stackGroups, DU = Object.keys(hU), vU = 0, AU = DU.length; vU < AU; vU++) {
            var nU = hU[DU[vU]],
              MU = nU.items,
              KU = nU.cateAxisId,
              VU = MU.filter((function(UU) {
                return (0, yd.l)(UU.type).indexOf("Bar") >= 0
              }));
            if (VU && VU.length) {
              var bU = VU[0].type.defaultProps,
                CU = void 0 !== bU ? EH(EH({}, bU), VU[0].props) : VU[0].props,
                rU = CU.barSize,
                TU = CU[KU];
              XU[TU] || (XU[TU] = []);
              var fU = eX()(rU) ? pU : rU;
              XU[TU].push({
                item: VU[0],
                stackList: VU.slice(1),
                barSize: eX()(fU) ? void 0 : (0, Jd.n)(fU, aU, 0)
              })
            }
          }
        return XU
      },
      AH = function(UU) {
        var pU = UU.barGap,
          aU = UU.barCategoryGap,
          EU = UU.bandSize,
          cU = UU.sizeList,
          XU = void 0 === cU ? [] : cU,
          dU = UU.maxBarSize,
          HU = XU.length;
        if (HU < 1) return null;
        var sU, hU = (0, Jd.n)(pU, EU, 0, !0),
          DU = [];
        if (XU[0].barSize === +XU[0].barSize) {
          var vU = !1,
            AU = EU / HU,
            nU = XU.reduce((function(UU, pU) {
              return UU + pU.barSize || 0
            }), 0);
          (nU += (HU - 1) * hU) >= EU && (nU -= (HU - 1) * hU, hU = 0), nU >= EU && AU > 0 && (vU = !0, nU = HU * (AU *= .9));
          var MU = {
            offset: ((EU - nU) / 2 | 0) - hU,
            size: 0
          };
          sU = XU.reduce((function(UU, pU) {
            var aU = {
                item: pU.item,
                position: {
                  offset: MU.offset + MU.size + hU,
                  size: vU ? AU : pU.barSize
                }
              },
              EU = [].concat(gd(UU), [aU]);
            return MU = EU[EU.length - 1].position, pU.stackList && pU.stackList.length && pU.stackList.forEach((function(UU) {
              EU.push({
                item: UU,
                position: MU
              })
            })), EU
          }), DU)
        } else {
          var KU = (0, Jd.n)(aU, EU, 0, !0);
          EU - 2 * KU - (HU - 1) * hU <= 0 && (hU = 0);
          var VU = (EU - 2 * KU - (HU - 1) * hU) / HU;
          VU > 1 && (VU >>= 0);
          var bU = dU === +dU ? Math.min(VU, dU) : VU;
          sU = XU.reduce((function(UU, pU, aU) {
            var EU = [].concat(gd(UU), [{
              item: pU.item,
              position: {
                offset: KU + (VU + hU) * aU + (VU - bU) / 2,
                size: bU
              }
            }]);
            return pU.stackList && pU.stackList.length && pU.stackList.forEach((function(UU) {
              EU.push({
                item: UU,
                position: EU[EU.length - 1].position
              })
            })), EU
          }), DU)
        }
        return sU
      },
      nH = function(UU, pU, aU, EU) {
        var cU = aU.children,
          XU = aU.width,
          dU = aU.margin,
          HU = XU - (dU.left || 0) - (dU.right || 0),
          sU = (0, kd.b)({
            children: cU,
            legendWidth: HU
          });
        if (sU) {
          var hU = EU || {},
            DU = hU.width,
            vU = hU.height,
            AU = sU.align,
            nU = sU.verticalAlign,
            MU = sU.layout;
          if (("vertical" === MU || "horizontal" === MU && "middle" === nU) && "center" !== AU && (0, Jd.y)(UU[AU])) return EH(EH({}, UU), {}, cH({}, AU, UU[AU] + (DU || 0)));
          if (("horizontal" === MU || "vertical" === MU && "center" === AU) && "middle" !== nU && (0, Jd.y)(UU[nU])) return EH(EH({}, UU), {}, cH({}, nU, UU[nU] + (vU || 0)))
        }
        return UU
      },
      MH = function(UU, pU, aU) {
        return !!eX()(pU) || ("horizontal" === UU ? "yAxis" === pU : "vertical" === UU || "x" === aU ? "xAxis" === pU : "y" !== aU || "yAxis" === pU)
      },
      KH = function(UU, pU, aU, EU, cU) {
        var XU = pU.props.children,
          dU = (0, yd.g)(XU, td.e).filter((function(UU) {
            return MH(EU, cU, UU.props.direction)
          }));
        if (dU && dU.length) {
          var HU = dU.map((function(UU) {
            return UU.props.dataKey
          }));
          return UU.reduce((function(UU, pU) {
            var EU = HH(pU, aU);
            if (eX()(EU)) return UU;
            var cU = Array.isArray(EU) ? [iX()(EU), GX()(EU)] : [EU, EU],
              XU = HU.reduce((function(UU, aU) {
                var EU = HH(pU, aU, 0),
                  XU = cU[0] - Math.abs(Array.isArray(EU) ? EU[0] : EU),
                  dU = cU[1] + Math.abs(Array.isArray(EU) ? EU[1] : EU);
                return [Math.min(XU, UU[0]), Math.max(dU, UU[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(XU[0], UU[0]), Math.max(XU[1], UU[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      VH = function(UU, pU, aU, EU, cU) {
        var XU = pU.map((function(pU) {
          return KH(UU, pU, aU, cU, EU)
        })).filter((function(UU) {
          return !eX()(UU)
        }));
        return XU && XU.length ? XU.reduce((function(UU, pU) {
          return [Math.min(UU[0], pU[0]), Math.max(UU[1], pU[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      bH = function(UU, pU, aU, EU, cU) {
        var XU = pU.map((function(pU) {
          var XU = pU.props.dataKey;
          return "number" === aU && XU && KH(UU, pU, XU, EU) || sH(UU, XU, aU, cU)
        }));
        if ("number" === aU) return XU.reduce((function(UU, pU) {
          return [Math.min(UU[0], pU[0]), Math.max(UU[1], pU[1])]
        }), [1 / 0, -1 / 0]);
        var dU = {};
        return XU.reduce((function(UU, pU) {
          for (var aU = 0, EU = pU.length; aU < EU; aU++) dU[pU[aU]] || (dU[pU[aU]] = !0, UU.push(pU[aU]));
          return UU
        }), [])
      },
      CH = function(UU, pU) {
        return "horizontal" === UU && "xAxis" === pU || "vertical" === UU && "yAxis" === pU || "centric" === UU && "angleAxis" === pU || "radial" === UU && "radiusAxis" === pU
      },
      rH = function(UU, pU, aU, EU) {
        if (EU) return UU.map((function(UU) {
          return UU.coordinate
        }));
        var cU, XU, dU = UU.map((function(UU) {
          return UU.coordinate === pU && (cU = !0), UU.coordinate === aU && (XU = !0), UU.coordinate
        }));
        return cU || dU.push(pU), XU || dU.push(aU), dU
      },
      TH = function(UU, pU, aU) {
        if (!UU) return null;
        var EU = UU.scale,
          cU = UU.duplicateDomain,
          XU = UU.type,
          dU = UU.range,
          HU = "scaleBand" === UU.realScaleType ? EU.bandwidth() / 2 : 2,
          sU = (pU || aU) && "category" === XU && EU.bandwidth ? EU.bandwidth() / HU : 0;
        return sU = "angleAxis" === UU.axisType && (null === dU || void 0 === dU ? void 0 : dU.length) >= 2 ? 2 * (0, Jd.D)(dU[0] - dU[1]) * sU : sU, pU && (UU.ticks || UU.niceTicks) ? (UU.ticks || UU.niceTicks).map((function(UU) {
          var pU = cU ? cU.indexOf(UU) : UU;
          return {
            coordinate: EU(pU) + sU,
            value: UU,
            offset: sU
          }
        })).filter((function(UU) {
          return !OX()(UU.coordinate)
        })) : UU.isCategorical && UU.categoricalDomain ? UU.categoricalDomain.map((function(UU, pU) {
          return {
            coordinate: EU(UU) + sU,
            value: UU,
            index: pU,
            offset: sU
          }
        })) : EU.ticks && !aU ? EU.ticks(UU.tickCount).map((function(UU) {
          return {
            coordinate: EU(UU) + sU,
            value: UU,
            offset: sU
          }
        })) : EU.domain().map((function(UU, pU) {
          return {
            coordinate: EU(UU) + sU,
            value: cU ? cU[UU] : UU,
            index: pU,
            offset: sU
          }
        }))
      },
      fH = new WeakMap,
      WH = function(UU, pU) {
        if ("function" !== typeof pU) return UU;
        fH.has(UU) || fH.set(UU, new WeakMap);
        var aU = fH.get(UU);
        if (aU.has(pU)) return aU.get(pU);
        var EU = function() {
          UU.apply(void 0, arguments), pU.apply(void 0, arguments)
        };
        return aU.set(pU, EU), EU
      },
      qH = function(UU, pU, aU) {
        var XU = UU.scale,
          dU = UU.type,
          HU = UU.layout,
          sU = UU.axisType;
        if ("auto" === XU) return "radial" === HU && "radiusAxis" === sU ? {
          scale: cU.e(),
          realScaleType: "band"
        } : "radial" === HU && "angleAxis" === sU ? {
          scale: Xa(),
          realScaleType: "linear"
        } : "category" === dU && pU && (pU.indexOf("LineChart") >= 0 || pU.indexOf("AreaChart") >= 0 || pU.indexOf("ComposedChart") >= 0 && !aU) ? {
          scale: cU.g(),
          realScaleType: "point"
        } : "category" === dU ? {
          scale: cU.e(),
          realScaleType: "band"
        } : {
          scale: Xa(),
          realScaleType: "linear"
        };
        if (yX()(XU)) {
          var hU = "scale".concat(pd()(XU));
          return {
            scale: (EU[hU] || cU.g)(),
            realScaleType: EU[hU] ? hU : "point"
          }
        }
        return tX()(XU) ? {
          scale: XU
        } : {
          scale: cU.g(),
          realScaleType: "point"
        }
      },
      lH = 1e-4,
      RH = function(UU) {
        var pU = UU.domain();
        if (pU && !(pU.length <= 2)) {
          var aU = pU.length,
            EU = UU.range(),
            cU = Math.min(EU[0], EU[1]) - lH,
            XU = Math.max(EU[0], EU[1]) + lH,
            dU = UU(pU[0]),
            HU = UU(pU[aU - 1]);
          (dU < cU || dU > XU || HU < cU || HU > XU) && UU.domain([pU[0], pU[aU - 1]])
        }
      },
      FH = function(UU, pU) {
        if (!UU) return null;
        for (var aU = 0, EU = UU.length; aU < EU; aU++)
          if (UU[aU].item === pU) return UU[aU].position;
        return null
      },
      PH = function(UU, pU) {
        if (!pU || 2 !== pU.length || !(0, Jd.y)(pU[0]) || !(0, Jd.y)(pU[1])) return UU;
        var aU = Math.min(pU[0], pU[1]),
          EU = Math.max(pU[0], pU[1]),
          cU = [UU[0], UU[1]];
        return (!(0, Jd.y)(UU[0]) || UU[0] < aU) && (cU[0] = aU), (!(0, Jd.y)(UU[1]) || UU[1] > EU) && (cU[1] = EU), cU[0] > EU && (cU[0] = EU), cU[1] < aU && (cU[1] = aU), cU
      },
      IH = {
        sign: function(UU) {
          var pU = UU.length;
          if (!(pU <= 0))
            for (var aU = 0, EU = UU[0].length; aU < EU; ++aU)
              for (var cU = 0, XU = 0, dU = 0; dU < pU; ++dU) {
                var HU = OX()(UU[dU][aU][1]) ? UU[dU][aU][0] : UU[dU][aU][1];
                HU >= 0 ? (UU[dU][aU][0] = cU, UU[dU][aU][1] = cU + HU, cU = UU[dU][aU][1]) : (UU[dU][aU][0] = XU, UU[dU][aU][1] = XU + HU, XU = UU[dU][aU][1])
              }
        },
        expand: function(UU, pU) {
          if ((EU = UU.length) > 0) {
            for (var aU, EU, cU, XU = 0, dU = UU[0].length; XU < dU; ++XU) {
              for (cU = aU = 0; aU < EU; ++aU) cU += UU[aU][XU][1] || 0;
              if (cU)
                for (aU = 0; aU < EU; ++aU) UU[aU][XU][1] /= cU
            }
            ZX(UU, pU)
          }
        },
        none: ZX,
        silhouette: function(UU, pU) {
          if ((aU = UU.length) > 0) {
            for (var aU, EU = 0, cU = UU[pU[0]], XU = cU.length; EU < XU; ++EU) {
              for (var dU = 0, HU = 0; dU < aU; ++dU) HU += UU[dU][EU][1] || 0;
              cU[EU][1] += cU[EU][0] = -HU / 2
            }
            ZX(UU, pU)
          }
        },
        wiggle: function(UU, pU) {
          if ((cU = UU.length) > 0 && (EU = (aU = UU[pU[0]]).length) > 0) {
            for (var aU, EU, cU, XU = 0, dU = 1; dU < EU; ++dU) {
              for (var HU = 0, sU = 0, hU = 0; HU < cU; ++HU) {
                for (var DU = UU[pU[HU]], vU = DU[dU][1] || 0, AU = (vU - (DU[dU - 1][1] || 0)) / 2, nU = 0; nU < HU; ++nU) {
                  var MU = UU[pU[nU]];
                  AU += (MU[dU][1] || 0) - (MU[dU - 1][1] || 0)
                }
                sU += vU, hU += AU * vU
              }
              aU[dU - 1][1] += aU[dU - 1][0] = XU, sU && (XU -= hU / sU)
            }
            aU[dU - 1][1] += aU[dU - 1][0] = XU, ZX(UU, pU)
          }
        },
        positive: function(UU) {
          var pU = UU.length;
          if (!(pU <= 0))
            for (var aU = 0, EU = UU[0].length; aU < EU; ++aU)
              for (var cU = 0, XU = 0; XU < pU; ++XU) {
                var dU = OX()(UU[XU][aU][1]) ? UU[XU][aU][0] : UU[XU][aU][1];
                dU >= 0 ? (UU[XU][aU][0] = cU, UU[XU][aU][1] = cU + dU, cU = UU[XU][aU][1]) : (UU[XU][aU][0] = 0, UU[XU][aU][1] = 0)
              }
        }
      },
      ZH = function(UU, pU, aU) {
        var EU = pU.map((function(UU) {
            return UU.props.dataKey
          })),
          cU = IH[aU];
        return NX().keys(EU).value((function(UU, pU) {
          return +HH(UU, pU, 0)
        })).order(BX).offset(cU)(UU)
      },
      xH = function(UU, pU, aU, EU, cU, XU) {
        if (!UU) return null;
        var dU = (XU ? pU.reverse() : pU).reduce((function(UU, pU) {
          var cU, XU = null !== (cU = pU.type) && void 0 !== cU && cU.defaultProps ? EH(EH({}, pU.type.defaultProps), pU.props) : pU.props,
            dU = XU.stackId;
          if (XU.hide) return UU;
          var HU = XU[aU],
            sU = UU[HU] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, Jd.w)(dU)) {
            var hU = sU.stackGroups[dU] || {
              numericAxisId: aU,
              cateAxisId: EU,
              items: []
            };
            hU.items.push(pU), sU.hasStack = !0, sU.stackGroups[dU] = hU
          } else sU.stackGroups[(0, Jd.G)("_stackId_")] = {
            numericAxisId: aU,
            cateAxisId: EU,
            items: [pU]
          };
          return EH(EH({}, UU), {}, cH({}, HU, sU))
        }), {});
        return Object.keys(dU).reduce((function(pU, XU) {
          var HU = dU[XU];
          if (HU.hasStack) {
            HU.stackGroups = Object.keys(HU.stackGroups).reduce((function(pU, XU) {
              var dU = HU.stackGroups[XU];
              return EH(EH({}, pU), {}, cH({}, XU, {
                numericAxisId: aU,
                cateAxisId: EU,
                items: dU.items,
                stackedData: ZH(UU, dU.items, cU)
              }))
            }), {})
          }
          return EH(EH({}, pU), {}, cH({}, XU, HU))
        }), {})
      },
      zH = function(UU, pU) {
        var aU = pU.realScaleType,
          EU = pU.type,
          cU = pU.tickCount,
          XU = pU.originalDomain,
          dU = pU.allowDecimals,
          HU = aU || pU.scale;
        if ("auto" !== HU && "linear" !== HU) return null;
        if (cU && "number" === EU && XU && ("auto" === XU[0] || "auto" === XU[1])) {
          var sU = UU.domain();
          if (!sU.length) return null;
          var hU = ed(sU, cU, dU);
          return UU.domain([iX()(hU), GX()(hU)]), {
            niceTicks: hU
          }
        }
        if (cU && "number" === EU) {
          var DU = UU.domain();
          return {
            niceTicks: Qd(DU, cU, dU)
          }
        }
        return null
      };

    function BH(UU) {
      var pU = UU.axis,
        aU = UU.ticks,
        EU = UU.bandSize,
        cU = UU.entry,
        XU = UU.index,
        dU = UU.dataKey;
      if ("category" === pU.type) {
        if (!pU.allowDuplicatedCategory && pU.dataKey && !eX()(cU[pU.dataKey])) {
          var HU = (0, Jd.h)(aU, "value", cU[pU.dataKey]);
          if (HU) return HU.coordinate + EU / 2
        }
        return aU[XU] ? aU[XU].coordinate + EU / 2 : null
      }
      var sU = HH(cU, eX()(dU) ? pU.dataKey : dU);
      return eX()(sU) ? null : pU.scale(sU)
    }
    var uH = function(UU) {
        var pU = UU.axis,
          aU = UU.ticks,
          EU = UU.offset,
          cU = UU.bandSize,
          XU = UU.entry,
          dU = UU.index;
        if ("category" === pU.type) return aU[dU] ? aU[dU].coordinate + EU : null;
        var HU = HH(XU, pU.dataKey, pU.domain[dU]);
        return eX()(HU) ? null : pU.scale(HU) - cU / 2 + EU
      },
      YH = function(UU) {
        var pU = UU.numericAxis,
          aU = pU.scale.domain();
        if ("number" === pU.type) {
          var EU = Math.min(aU[0], aU[1]),
            cU = Math.max(aU[0], aU[1]);
          return EU <= 0 && cU >= 0 ? 0 : cU < 0 ? cU : EU
        }
        return aU[0]
      },
      NH = function(UU, pU) {
        var aU, EU = (null !== (aU = UU.type) && void 0 !== aU && aU.defaultProps ? EH(EH({}, UU.type.defaultProps), UU.props) : UU.props).stackId;
        if ((0, Jd.w)(EU)) {
          var cU = pU[EU];
          if (cU) {
            var XU = cU.items.indexOf(UU);
            return XU >= 0 ? cU.stackedData[XU] : null
          }
        }
        return null
      },
      LH = function(UU, pU, aU) {
        return Object.keys(UU).reduce((function(EU, cU) {
          var XU = UU[cU].stackedData.reduce((function(UU, EU) {
            var cU = EU.slice(pU, aU + 1).reduce((function(UU, pU) {
              return [iX()(pU.concat([UU[0]]).filter(Jd.y)), GX()(pU.concat([UU[1]]).filter(Jd.y))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(UU[0], cU[0]), Math.max(UU[1], cU[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(XU[0], EU[0]), Math.max(XU[1], EU[1])]
        }), [1 / 0, -1 / 0]).map((function(UU) {
          return UU === 1 / 0 || UU === -1 / 0 ? 0 : UU
        }))
      },
      GH = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      SH = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      iH = function(UU, pU, aU) {
        if (tX()(UU)) return UU(pU, aU);
        if (!Array.isArray(UU)) return pU;
        var EU = [];
        if ((0, Jd.y)(UU[0])) EU[0] = aU ? UU[0] : Math.min(UU[0], pU[0]);
        else if (GH.test(UU[0])) {
          var cU = +GH.exec(UU[0])[1];
          EU[0] = pU[0] - cU
        } else tX()(UU[0]) ? EU[0] = UU[0](pU[0]) : EU[0] = pU[0];
        if ((0, Jd.y)(UU[1])) EU[1] = aU ? UU[1] : Math.max(UU[1], pU[1]);
        else if (SH.test(UU[1])) {
          var XU = +SH.exec(UU[1])[1];
          EU[1] = pU[1] + XU
        } else tX()(UU[1]) ? EU[1] = UU[1](pU[1]) : EU[1] = pU[1];
        return EU
      },
      jH = function(UU, pU, aU) {
        if (UU && UU.scale && UU.scale.bandwidth) {
          var EU = UU.scale.bandwidth();
          if (!aU || EU > 0) return EU
        }
        if (UU && pU && pU.length >= 2) {
          for (var cU = dd()(pU, (function(UU) {
              return UU.coordinate
            })), XU = 1 / 0, dU = 1, HU = cU.length; dU < HU; dU++) {
            var sU = cU[dU],
              hU = cU[dU - 1];
            XU = Math.min((sU.coordinate || 0) - (hU.coordinate || 0), XU)
          }
          return XU === 1 / 0 ? 0 : XU
        }
        return aU ? void 0 : 0
      },
      eH = function(UU, pU, aU) {
        return UU && UU.length ? cd()(UU, oX()(aU, "type.defaultProps.domain")) ? pU : UU : pU
      },
      QH = function(UU, pU) {
        var aU = UU.type.defaultProps ? EH(EH({}, UU.type.defaultProps), UU.props) : UU.props,
          EU = aU.dataKey,
          cU = aU.name,
          XU = aU.unit,
          dU = aU.formatter,
          HU = aU.tooltipType,
          sU = aU.chartType,
          hU = aU.hide;
        return EH(EH({}, (0, yd.c)(UU, !1)), {}, {
          dataKey: EU,
          unit: XU,
          formatter: dU,
          name: cU || EU,
          color: DH(UU),
          value: HH(pU, EU),
          type: HU,
          payload: pU,
          chartType: sU,
          hide: hU
        })
      }
  },
  10038: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => KU,
      g: () => MU
    });
    var EU = aU(9882);

    function cU(UU) {
      return cU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, cU(UU)
    }

    function XU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function dU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? XU(Object(aU), !0).forEach((function(pU) {
          HU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : XU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function HU(UU, pU, aU) {
      return (pU = sU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function sU(UU) {
      var pU = hU(UU, "string");
      return "symbol" == cU(pU) ? pU : pU + ""
    }

    function hU(UU, pU) {
      if ("object" != cU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != cU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var DU = {
        widthCache: {},
        cacheCount: 0
      },
      vU = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      AU = "recharts_measurement_span";

    function nU(UU) {
      var pU = dU({}, UU);
      return Object.keys(pU).forEach((function(UU) {
        pU[UU] || delete pU[UU]
      })), pU
    }
    var MU = function(UU) {
        var pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === UU || null === UU || EU.b.isSsr) return {
          width: 0,
          height: 0
        };
        var aU = nU(pU),
          cU = JSON.stringify({
            text: UU,
            copyStyle: aU
          });
        if (DU.widthCache[cU]) return DU.widthCache[cU];
        try {
          var XU = document.getElementById(AU);
          XU || ((XU = document.createElement("span")).setAttribute("id", AU), XU.setAttribute("aria-hidden", "true"), document.body.appendChild(XU));
          var HU = dU(dU({}, vU), aU);
          Object.assign(XU.style, HU), XU.textContent = "".concat(UU);
          var sU = XU.getBoundingClientRect(),
            hU = {
              width: sU.width,
              height: sU.height
            };
          return DU.widthCache[cU] = hU, ++DU.cacheCount > 2e3 && (DU.cacheCount = 0, DU.widthCache = {}), hU
        } catch (MU) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      KU = function(UU) {
        return {
          top: UU.top + window.scrollY - document.documentElement.clientTop,
          left: UU.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  9051: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => MU,
      D: () => nU,
      G: () => rU,
      e: () => FU,
      h: () => lU,
      i: () => fU,
      m: () => RU,
      n: () => TU,
      o: () => WU,
      s: () => qU,
      u: () => VU,
      w: () => bU,
      y: () => KU
    });
    var EU = aU(9057),
      cU = aU.n(EU),
      XU = aU(9064),
      dU = aU.n(XU),
      HU = aU(9075),
      sU = aU.n(HU),
      hU = aU(9069),
      DU = aU.n(hU),
      vU = aU(9292),
      AU = aU.n(vU),
      nU = function(UU) {
        return 0 === UU ? 0 : UU > 0 ? 1 : -1
      },
      MU = function(UU) {
        return cU()(UU) && UU.indexOf("%") === UU.length - 1
      },
      KU = function(UU) {
        return DU()(UU) && !dU()(UU)
      },
      VU = function(UU) {
        return AU()(UU)
      },
      bU = function(UU) {
        return KU(UU) || cU()(UU)
      },
      CU = 0,
      rU = function(UU) {
        var pU = ++CU;
        return "".concat(UU || "").concat(pU)
      },
      TU = function(UU, pU) {
        var aU, EU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          XU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!KU(UU) && !cU()(UU)) return EU;
        if (MU(UU)) {
          var HU = UU.indexOf("%");
          aU = pU * parseFloat(UU.slice(0, HU)) / 100
        } else aU = +UU;
        return dU()(aU) && (aU = EU), XU && aU > pU && (aU = pU), aU
      },
      fU = function(UU) {
        if (!UU) return null;
        var pU = Object.keys(UU);
        return pU && pU.length ? UU[pU[0]] : null
      },
      WU = function(UU) {
        if (!Array.isArray(UU)) return !1;
        for (var pU = UU.length, aU = {}, EU = 0; EU < pU; EU++) {
          if (aU[UU[EU]]) return !0;
          aU[UU[EU]] = !0
        }
        return !1
      },
      qU = function(UU, pU) {
        return KU(UU) && KU(pU) ? function(aU) {
          return UU + aU * (pU - UU)
        } : function() {
          return pU
        }
      };

    function lU(UU, pU, aU) {
      return UU && UU.length ? UU.find((function(UU) {
        return UU && ("function" === typeof pU ? pU(UU) : sU()(UU, pU)) === aU
      })) : null
    }
    var RU = function(UU) {
        if (!UU || !UU.length) return null;
        for (var pU = UU.length, aU = 0, EU = 0, cU = 0, XU = 0, dU = 1 / 0, HU = -1 / 0, sU = 0, hU = 0, DU = 0; DU < pU; DU++) aU += sU = UU[DU].cx || 0, EU += hU = UU[DU].cy || 0, cU += sU * hU, XU += sU * sU, dU = Math.min(dU, sU), HU = Math.max(HU, sU);
        var vU = pU * XU !== aU * aU ? (pU * cU - aU * EU) / (pU * XU - aU * aU) : 0;
        return {
          xmin: dU,
          xmax: HU,
          a: vU,
          b: (EU - vU * aU) / pU
        }
      },
      FU = function(UU, pU) {
        return KU(UU) && KU(pU) ? UU - pU : cU()(UU) && cU()(pU) ? UU.localeCompare(pU) : UU instanceof Date && pU instanceof Date ? UU.getTime() - pU.getTime() : String(UU).localeCompare(String(pU))
      }
  },
  9882: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU
    });
    var EU = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(UU) {
        return EU[UU]
      },
      set: function(UU, pU) {
        if ("string" === typeof UU) EU[UU] = pU;
        else {
          var aU = Object.keys(UU);
          aU && aU.length && aU.forEach((function(pU) {
            EU[pU] = UU[pU]
          }))
        }
      }
    }
  },
  10158: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    var EU = function(UU, pU) {
      var aU = UU.alwaysShow,
        EU = UU.ifOverflow;
      return aU && (EU = "extendDomain"), EU === pU
    }
  },
  9297: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => EU
    });
    var EU = function(UU, pU) {
      for (var aU = arguments.length, EU = new Array(aU > 2 ? aU - 2 : 0), cU = 2; cU < aU; cU++) EU[cU - 2] = arguments[cU]
    }
  },
  10150: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => hU,
      f: () => VU,
      j: () => vU
    });
    aU(9292), aU(76), aU(9141);

    function EU(UU) {
      return EU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, EU(UU)
    }

    function cU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function XU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? cU(Object(aU), !0).forEach((function(pU) {
          dU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : cU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function dU(UU, pU, aU) {
      return (pU = HU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function HU(UU) {
      var pU = sU(UU, "string");
      return "symbol" == EU(pU) ? pU : pU + ""
    }

    function sU(UU, pU) {
      if ("object" != EU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var cU = aU.call(UU, pU || "default");
        if ("object" != EU(cU)) return cU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var hU = Math.PI / 180,
      DU = function(UU) {
        return 180 * UU / Math.PI
      },
      vU = function(UU, pU, aU, EU) {
        return {
          x: UU + Math.cos(-hU * EU) * aU,
          y: pU + Math.sin(-hU * EU) * aU
        }
      },
      AU = function(UU, pU) {
        var aU = UU.x,
          EU = UU.y,
          cU = pU.x,
          XU = pU.y;
        return Math.sqrt(Math.pow(aU - cU, 2) + Math.pow(EU - XU, 2))
      },
      nU = function(UU, pU) {
        var aU = UU.x,
          EU = UU.y,
          cU = pU.cx,
          XU = pU.cy,
          dU = AU({
            x: aU,
            y: EU
          }, {
            x: cU,
            y: XU
          });
        if (dU <= 0) return {
          radius: dU
        };
        var HU = (aU - cU) / dU,
          sU = Math.acos(HU);
        return EU > XU && (sU = 2 * Math.PI - sU), {
          radius: dU,
          angle: DU(sU),
          angleInRadian: sU
        }
      },
      MU = function(UU) {
        var pU = UU.startAngle,
          aU = UU.endAngle,
          EU = Math.floor(pU / 360),
          cU = Math.floor(aU / 360),
          XU = Math.min(EU, cU);
        return {
          startAngle: pU - 360 * XU,
          endAngle: aU - 360 * XU
        }
      },
      KU = function(UU, pU) {
        var aU = pU.startAngle,
          EU = pU.endAngle,
          cU = Math.floor(aU / 360),
          XU = Math.floor(EU / 360);
        return UU + 360 * Math.min(cU, XU)
      },
      VU = function(UU, pU) {
        var aU = UU.x,
          EU = UU.y,
          cU = nU({
            x: aU,
            y: EU
          }, pU),
          dU = cU.radius,
          HU = cU.angle,
          sU = pU.innerRadius,
          hU = pU.outerRadius;
        if (dU < sU || dU > hU) return !1;
        if (0 === dU) return !0;
        var DU, vU = MU(pU),
          AU = vU.startAngle,
          VU = vU.endAngle,
          bU = HU;
        if (AU <= VU) {
          for (; bU > VU;) bU -= 360;
          for (; bU < AU;) bU += 360;
          DU = bU >= AU && bU <= VU
        } else {
          for (; bU > AU;) bU -= 360;
          for (; bU < VU;) bU += 360;
          DU = bU >= VU && bU <= AU
        }
        return DU ? XU(XU({}, pU), {}, {
          radius: dU,
          angle: KU(bU, pU)
        }) : null
      }
  },
  9306: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => SU,
      B: () => xU,
      c: () => NU,
      g: () => IU,
      i: () => ZU,
      l: () => lU,
      m: () => iU,
      q: () => uU,
      u: () => LU,
      x: () => jU
    });
    var EU = aU(9075),
      cU = aU.n(EU),
      XU = aU(9292),
      dU = aU.n(XU),
      HU = aU(9057),
      sU = aU.n(HU),
      hU = aU(9141),
      DU = aU.n(hU),
      vU = aU(8981),
      AU = aU.n(vU),
      nU = aU(76),
      MU = aU(9311),
      KU = aU(9051),
      VU = aU(9327),
      bU = aU(9336),
      CU = ["children"],
      rU = ["children"];

    function TU(UU, pU) {
      if (null == UU) return {};
      var aU, EU, cU = fU(UU, pU);
      if (Object.getOwnPropertySymbols) {
        var XU = Object.getOwnPropertySymbols(UU);
        for (EU = 0; EU < XU.length; EU++) aU = XU[EU], pU.indexOf(aU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
      }
      return cU
    }

    function fU(UU, pU) {
      if (null == UU) return {};
      var aU = {};
      for (var EU in UU)
        if (Object.prototype.hasOwnProperty.call(UU, EU)) {
          if (pU.indexOf(EU) >= 0) continue;
          aU[EU] = UU[EU]
        } return aU
    }

    function WU(UU) {
      return WU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, WU(UU)
    }
    var qU = {
        click: "onClick",
        mousedown: "onMouseDown",
        mouseup: "onMouseUp",
        mouseover: "onMouseOver",
        mousemove: "onMouseMove",
        mouseout: "onMouseOut",
        mouseenter: "onMouseEnter",
        mouseleave: "onMouseLeave",
        touchcancel: "onTouchCancel",
        touchend: "onTouchEnd",
        touchmove: "onTouchMove",
        touchstart: "onTouchStart",
        contextmenu: "onContextMenu",
        dblclick: "onDoubleClick"
      },
      lU = function(UU) {
        return "string" === typeof UU ? UU : UU ? UU.displayName || UU.name || "Component" : ""
      },
      RU = null,
      FU = null,
      PU = function UU(pU) {
        if (pU === RU && Array.isArray(FU)) return FU;
        var aU = [];
        return nU.Children.forEach(pU, (function(pU) {
          dU()(pU) || ((0, MU.isFragment)(pU) ? aU = aU.concat(UU(pU.props.children)) : aU.push(pU))
        })), FU = aU, RU = pU, aU
      };

    function IU(UU, pU) {
      var aU = [],
        EU = [];
      return EU = Array.isArray(pU) ? pU.map((function(UU) {
        return lU(UU)
      })) : [lU(pU)], PU(UU).forEach((function(UU) {
        var pU = cU()(UU, "type.displayName") || cU()(UU, "type.name"); - 1 !== EU.indexOf(pU) && aU.push(UU)
      })), aU
    }

    function ZU(UU, pU) {
      var aU = IU(UU, pU);
      return aU && aU[0]
    }
    var xU = function(UU) {
        if (!UU || !UU.props) return !1;
        var pU = UU.props,
          aU = pU.width,
          EU = pU.height;
        return !(!(0, KU.y)(aU) || aU <= 0 || !(0, KU.y)(EU) || EU <= 0)
      },
      zU = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      BU = function(UU) {
        return UU && UU.type && sU()(UU.type) && zU.indexOf(UU.type) >= 0
      },
      uU = function(UU) {
        return UU && "object" === WU(UU) && "clipDot" in UU
      },
      YU = function(UU, pU, aU, EU) {
        var cU, XU = null !== (cU = null === bU.i || void 0 === bU.i ? void 0 : bU.i[EU]) && void 0 !== cU ? cU : [];
        return pU.startsWith("data-") || !DU()(UU) && (EU && XU.includes(pU) || bU.m.includes(pU)) || aU && bU.e.includes(pU)
      },
      NU = function(UU, pU, aU) {
        if (!UU || "function" === typeof UU || "boolean" === typeof UU) return null;
        var EU = UU;
        if ((0, nU.isValidElement)(UU) && (EU = UU.props), !AU()(EU)) return null;
        var cU = {};
        return Object.keys(EU).forEach((function(UU) {
          var XU;
          YU(null === (XU = EU) || void 0 === XU ? void 0 : XU[UU], UU, pU, aU) && (cU[UU] = EU[UU])
        })), cU
      },
      LU = function UU(pU, aU) {
        if (pU === aU) return !0;
        var EU = nU.Children.count(pU);
        if (EU !== nU.Children.count(aU)) return !1;
        if (0 === EU) return !0;
        if (1 === EU) return GU(Array.isArray(pU) ? pU[0] : pU, Array.isArray(aU) ? aU[0] : aU);
        for (var cU = 0; cU < EU; cU++) {
          var XU = pU[cU],
            dU = aU[cU];
          if (Array.isArray(XU) || Array.isArray(dU)) {
            if (!UU(XU, dU)) return !1
          } else if (!GU(XU, dU)) return !1
        }
        return !0
      },
      GU = function(UU, pU) {
        if (dU()(UU) && dU()(pU)) return !0;
        if (!dU()(UU) && !dU()(pU)) {
          var aU = UU.props || {},
            EU = aU.children,
            cU = TU(aU, CU),
            XU = pU.props || {},
            HU = XU.children,
            sU = TU(XU, rU);
          return EU && HU ? (0, VU.b)(cU, sU) && LU(EU, HU) : !EU && !HU && (0, VU.b)(cU, sU)
        }
        return !1
      },
      SU = function(UU, pU) {
        var aU = [],
          EU = {};
        return PU(UU).forEach((function(UU, cU) {
          if (BU(UU)) aU.push(UU);
          else if (UU) {
            var XU = lU(UU.type),
              dU = pU[XU] || {},
              HU = dU.handler,
              sU = dU.once;
            if (HU && (!sU || !EU[XU])) {
              var hU = HU(UU, XU, cU);
              aU.push(hU), EU[XU] = !0
            }
          }
        })), aU
      },
      iU = function(UU) {
        var pU = UU && UU.type;
        return pU && qU[pU] ? qU[pU] : null
      },
      jU = function(UU, pU) {
        return PU(pU).indexOf(UU)
      }
  },
  9327: (UU, pU, aU) => {
    function EU(UU, pU) {
      for (var aU in UU)
        if ({}.hasOwnProperty.call(UU, aU) && (!{}.hasOwnProperty.call(pU, aU) || UU[aU] !== pU[aU])) return !1;
      for (var EU in pU)
        if ({}.hasOwnProperty.call(pU, EU) && !{}.hasOwnProperty.call(UU, EU)) return !1;
      return !0
    }
    aU.d(pU, {
      b: () => EU
    })
  },
  10124: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => AU
    });
    var EU = aU(9950),
      cU = aU(10046),
      XU = aU(9306);

    function dU(UU) {
      return dU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, dU(UU)
    }

    function HU(UU, pU) {
      var aU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var EU = Object.getOwnPropertySymbols(UU);
        pU && (EU = EU.filter((function(pU) {
          return Object.getOwnPropertyDescriptor(UU, pU).enumerable
        }))), aU.push.apply(aU, EU)
      }
      return aU
    }

    function sU(UU) {
      for (var pU = 1; pU < arguments.length; pU++) {
        var aU = null != arguments[pU] ? arguments[pU] : {};
        pU % 2 ? HU(Object(aU), !0).forEach((function(pU) {
          hU(UU, pU, aU[pU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : HU(Object(aU)).forEach((function(pU) {
          Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
        }))
      }
      return UU
    }

    function hU(UU, pU, aU) {
      return (pU = DU(pU)) in UU ? Object.defineProperty(UU, pU, {
        value: aU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[pU] = aU, UU
    }

    function DU(UU) {
      var pU = vU(UU, "string");
      return "symbol" == dU(pU) ? pU : pU + ""
    }

    function vU(UU, pU) {
      if ("object" != dU(UU) || !UU) return UU;
      var aU = UU[Symbol.toPrimitive];
      if (void 0 !== aU) {
        var EU = aU.call(UU, pU || "default");
        if ("object" != dU(EU)) return EU;
        throw new TypeError("@@toPrimitive must return a primitive value.")
      }
      return ("string" === pU ? String : Number)(UU)
    }
    var AU = function(UU) {
      var pU = UU.children,
        aU = UU.formattedGraphicalItems,
        dU = UU.legendWidth,
        HU = UU.legendContent,
        hU = (0, XU.i)(pU, EU.b);
      if (!hU) return null;
      var DU, vU = EU.b.defaultProps,
        AU = void 0 !== vU ? sU(sU({}, vU), hU.props) : {};
      return DU = hU.props && hU.props.payload ? hU.props && hU.props.payload : "children" === HU ? (aU || []).reduce((function(UU, pU) {
        var aU = pU.item,
          EU = pU.props,
          cU = EU.sectors || EU.data || [];
        return UU.concat(cU.map((function(UU) {
          return {
            type: hU.props.iconType || aU.props.legendType,
            value: UU.name,
            color: UU.fill,
            payload: UU
          }
        })))
      }), []) : (aU || []).map((function(UU) {
        var pU = UU.item,
          aU = pU.type.defaultProps,
          EU = void 0 !== aU ? sU(sU({}, aU), pU.props) : {},
          XU = EU.dataKey,
          dU = EU.name,
          HU = EU.legendType;
        return {
          inactive: EU.hide,
          dataKey: XU,
          type: AU.iconType || HU || "square",
          color: (0, cU.W)(pU),
          value: dU || XU,
          payload: EU
        }
      })), sU(sU(sU({}, AU), EU.b.getWithHeight(hU, dU)), {}, {
        payload: DU,
        item: hU
      })
    }
  },
  9884: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU
    });
    var EU = aU(9889),
      cU = aU.n(EU),
      XU = aU(9141),
      dU = aU.n(XU);

    function HU(UU, pU, aU) {
      return !0 === pU ? cU()(UU, aU) : dU()(pU) ? cU()(UU, pU) : UU
    }
  },
  9336: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU,
      i: () => hU,
      m: () => HU,
      o: () => vU,
      r: () => nU
    });
    var EU = aU(76),
      cU = aU(8981),
      XU = aU.n(cU);

    function dU(UU) {
      return dU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, dU(UU)
    }
    var HU = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "nA", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      sU = ["points", "pathLength"],
      hU = {
        svg: ["viewBox", "children"],
        polygon: sU,
        polyline: sU
      },
      DU = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      vU = function(UU, pU) {
        if (!UU || "function" === typeof UU || "boolean" === typeof UU) return null;
        var aU = UU;
        if ((0, EU.isValidElement)(UU) && (aU = UU.props), !XU()(aU)) return null;
        var cU = {};
        return Object.keys(aU).forEach((function(UU) {
          DU.includes(UU) && (cU[UU] = pU || function(pU) {
            return aU[UU](aU, pU)
          })
        })), cU
      },
      AU = function(UU, pU, aU) {
        return function(EU) {
          return UU(pU, aU, EU), null
        }
      },
      nU = function(UU, pU, aU) {
        if (!XU()(UU) || "object" !== dU(UU)) return null;
        var EU = null;
        return Object.keys(UU).forEach((function(cU) {
          var XU = UU[cU];
          DU.includes(cU) && "function" === typeof XU && (EU || (EU = {}), EU[cU] = AU(XU, pU, aU))
        })), EU
      }
  },
  9320: (UU, pU) => {
    var aU, EU = Symbol.for("react.element"),
      cU = Symbol.for("react.portal"),
      XU = Symbol.for("react.fragment"),
      dU = Symbol.for("react.strict_mode"),
      HU = Symbol.for("react.profiler"),
      sU = Symbol.for("react.provider"),
      hU = Symbol.for("react.context"),
      DU = Symbol.for("react.server_context"),
      vU = Symbol.for("react.forward_ref"),
      AU = Symbol.for("react.suspense"),
      nU = Symbol.for("react.suspense_list"),
      MU = Symbol.for("react.memo"),
      KU = Symbol.for("react.lazy"),
      VU = Symbol.for("react.offscreen");

    function bU(UU) {
      if ("object" === typeof UU && null !== UU) {
        var pU = UU.$$typeof;
        switch (pU) {
          case EU:
            switch (UU = UU.type) {
              case XU:
              case HU:
              case dU:
              case AU:
              case nU:
                return UU;
              default:
                switch (UU = UU && UU.$$typeof) {
                  case DU:
                  case hU:
                  case vU:
                  case KU:
                  case MU:
                  case sU:
                    return UU;
                  default:
                    return pU
                }
            }
          case cU:
            return pU
        }
      }
    }
    aU = Symbol.for("react.module.reference"), pU.isFragment = function(UU) {
      return bU(UU) === XU
    }
  },
  9311: (UU, pU, aU) => {
    UU.exports = aU(9320)
  },
  8964: (UU, pU, aU) => {
    function EU(UU) {
      var pU, aU, cU = "";
      if ("string" == typeof UU || "number" == typeof UU) cU += UU;
      else if ("object" == typeof UU)
        if (Array.isArray(UU)) {
          var XU = UU.length;
          for (pU = 0; pU < XU; pU++) UU[pU] && (aU = EU(UU[pU])) && (cU && (cU += " "), cU += aU)
        } else
          for (aU in UU) UU[aU] && (cU && (cU += " "), cU += aU);
      return cU
    }
    aU.d(pU, {
      d: () => cU
    });
    const cU = function() {
      for (var UU, pU, aU = 0, cU = "", XU = arguments.length; aU < XU; aU++)(UU = arguments[aU]) && (pU = EU(UU)) && (cU && (cU += " "), cU += pU);
      return cU
    }
  },
  10052: (UU, pU, aU) => {
    function EU(UU, pU, aU) {
      UU = +UU, pU = +pU, aU = (cU = arguments.length) < 2 ? (pU = UU, UU = 0, 1) : cU < 3 ? 1 : +aU;
      for (var EU = -1, cU = 0 | Math.max(0, Math.ceil((pU - UU) / aU)), XU = new Array(cU); ++EU < cU;) XU[EU] = UU + EU * aU;
      return XU
    }
    aU.d(pU, {
      e: () => dU,
      g: () => sU
    });
    var cU = aU(10061),
      XU = aU(10066);

    function dU() {
      var UU, pU, aU = (0, XU.d)().unknown(void 0),
        HU = aU.domain,
        sU = aU.range,
        hU = 0,
        DU = 1,
        vU = !1,
        AU = 0,
        nU = 0,
        MU = .5;

      function KU() {
        var aU = HU().length,
          cU = DU < hU,
          XU = cU ? DU : hU,
          dU = cU ? hU : DU;
        UU = (dU - XU) / Math.max(1, aU - AU + 2 * nU), vU && (UU = Math.floor(UU)), XU += (dU - XU - UU * (aU - AU)) * MU, pU = UU * (1 - AU), vU && (XU = Math.round(XU), pU = Math.round(pU));
        var KU = EU(aU).map((function(pU) {
          return XU + UU * pU
        }));
        return sU(cU ? KU.reverse() : KU)
      }
      return delete aU.unknown, aU.domain = function(UU) {
        return arguments.length ? (HU(UU), KU()) : HU()
      }, aU.range = function(UU) {
        return arguments.length ? ([hU, DU] = UU, hU = +hU, DU = +DU, KU()) : [hU, DU]
      }, aU.rangeRound = function(UU) {
        return [hU, DU] = UU, hU = +hU, DU = +DU, vU = !0, KU()
      }, aU.bandwidth = function() {
        return pU
      }, aU.step = function() {
        return UU
      }, aU.round = function(UU) {
        return arguments.length ? (vU = !!UU, KU()) : vU
      }, aU.padding = function(UU) {
        return arguments.length ? (AU = Math.min(1, nU = +UU), KU()) : AU
      }, aU.paddingInner = function(UU) {
        return arguments.length ? (AU = Math.min(1, UU), KU()) : AU
      }, aU.paddingOuter = function(UU) {
        return arguments.length ? (nU = +UU, KU()) : nU
      }, aU.align = function(UU) {
        return arguments.length ? (MU = Math.max(0, Math.min(1, UU)), KU()) : MU
      }, aU.copy = function() {
        return dU(HU(), [hU, DU]).round(vU).paddingInner(AU).paddingOuter(nU).align(MU)
      }, cU.d.apply(KU(), arguments)
    }

    function HU(UU) {
      var pU = UU.copy;
      return UU.padding = UU.paddingOuter, delete UU.paddingInner, delete UU.paddingOuter, UU.copy = function() {
        return HU(pU())
      }, UU
    }

    function sU() {
      return HU(dU.apply(null, arguments).paddingInner(1))
    }
  },
  10061: (UU, pU, aU) => {
    function EU(UU, pU) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(UU);
          break;
        default:
          this.range(pU).domain(UU)
      }
      return this
    }

    function cU(UU, pU) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof UU ? this.interpolator(UU) : this.range(UU);
          break;
        default:
          this.domain(UU), "function" === typeof pU ? this.interpolator(pU) : this.range(pU)
      }
      return this
    }
    aU.d(pU, {
      b: () => cU,
      d: () => EU
    })
  },
  10066: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => DU,
      f: () => hU
    });
    class EU extends Map {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HU;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: pU
            }
          }), null != UU)
          for (const [aU, EU] of UU) this.set(aU, EU)
      }
      get(UU) {
        return super.get(cU(this, UU))
      }
      has(UU) {
        return super.has(cU(this, UU))
      }
      set(UU, pU) {
        return super.set(XU(this, UU), pU)
      }
      delete(UU) {
        return super.delete(dU(this, UU))
      }
    }
    Set;

    function cU(UU, pU) {
      let {
        _intern: aU,
        _key: EU
      } = UU;
      const cU = EU(pU);
      return aU.has(cU) ? aU.get(cU) : pU
    }

    function XU(UU, pU) {
      let {
        _intern: aU,
        _key: EU
      } = UU;
      const cU = EU(pU);
      return aU.has(cU) ? aU.get(cU) : (aU.set(cU, pU), pU)
    }

    function dU(UU, pU) {
      let {
        _intern: aU,
        _key: EU
      } = UU;
      const cU = EU(pU);
      return aU.has(cU) && (pU = aU.get(cU), aU.delete(cU)), pU
    }

    function HU(UU) {
      return null !== UU && "object" === typeof UU ? UU.valueOf() : UU
    }
    var sU = aU(10061);
    const hU = Symbol("implicit");

    function DU() {
      var UU = new EU,
        pU = [],
        aU = [],
        cU = hU;

      function XU(EU) {
        let XU = UU.get(EU);
        if (void 0 === XU) {
          if (cU !== hU) return cU;
          UU.set(EU, XU = pU.push(EU) - 1)
        }
        return aU[XU % aU.length]
      }
      return XU.domain = function(aU) {
        if (!arguments.length) return pU.slice();
        pU = [], UU = new EU;
        for (const EU of aU) UU.has(EU) || UU.set(EU, pU.push(EU) - 1);
        return XU
      }, XU.range = function(UU) {
        return arguments.length ? (aU = Array.from(UU), XU) : aU.slice()
      }, XU.unknown = function(UU) {
        return arguments.length ? (cU = UU, XU) : cU
      }, XU.copy = function() {
        return DU(pU, aU).unknown(cU)
      }, sU.d.apply(XU, arguments), XU
    }
  },
  10133: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    Array.prototype.slice;

    function EU(UU) {
      return "object" === typeof UU && "length" in UU ? UU : Array.from(UU)
    }
  },
  10005: (UU, pU, aU) => {
    function EU(UU) {
      return function() {
        return UU
      }
    }
    aU.d(pU, {
      b: () => EU
    })
  },
  10012: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => DU
    });
    const EU = Math.PI,
      cU = 2 * EU,
      XU = 1e-6,
      dU = cU - XU;

    function HU(UU) {
      this._ += UU[0];
      for (let pU = 1, aU = UU.length; pU < aU; ++pU) this._ += arguments[pU] + UU[pU]
    }

    function sU(UU) {
      let pU = Math.floor(UU);
      if (!(pU >= 0)) throw new Error(`invalid digits: ${UU}`);
      if (pU > 15) return HU;
      const aU = 10 ** pU;
      return function(UU) {
        this._ += UU[0];
        for (let pU = 1, EU = UU.length; pU < EU; ++pU) this._ += Math.round(arguments[pU] * aU) / aU + UU[pU]
      }
    }
    class hU {
      constructor(UU) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == UU ? HU : sU(UU)
      }
      moveTo(UU, pU) {
        this._append`M${this._x0=this._x1=+UU},${this._y0=this._y1=+pU}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(UU, pU) {
        this._append`L${this._x1=+UU},${this._y1=+pU}`
      }
      quadraticCurveTo(UU, pU, aU, EU) {
        this._append`Q${+UU},${+pU},${this._x1=+aU},${this._y1=+EU}`
      }
      bezierCurveTo(UU, pU, aU, EU, cU, XU) {
        this._append`C${+UU},${+pU},${+aU},${+EU},${this._x1=+cU},${this._y1=+XU}`
      }
      arcTo(UU, pU, aU, cU, dU) {
        if (UU = +UU, pU = +pU, aU = +aU, cU = +cU, (dU = +dU) < 0) throw new Error(`negative radius: ${dU}`);
        let HU = this._x1,
          sU = this._y1,
          hU = aU - UU,
          DU = cU - pU,
          vU = HU - UU,
          AU = sU - pU,
          nU = vU * vU + AU * AU;
        if (null === this._x1) this._append`M${this._x1=UU},${this._y1=pU}`;
        else if (nU > XU)
          if (Math.abs(AU * hU - DU * vU) > XU && dU) {
            let MU = aU - HU,
              KU = cU - sU,
              VU = hU * hU + DU * DU,
              bU = MU * MU + KU * KU,
              CU = Math.sqrt(VU),
              rU = Math.sqrt(nU),
              TU = dU * Math.tan((EU - Math.acos((VU + nU - bU) / (2 * CU * rU))) / 2),
              fU = TU / rU,
              WU = TU / CU;
            Math.abs(fU - 1) > XU && this._append`L${UU+fU*vU},${pU+fU*AU}`, this._append`A${dU},${dU},0,0,${+(AU*MU>vU*KU)},${this._x1=UU+WU*hU},${this._y1=pU+WU*DU}`
          } else this._append`L${this._x1=UU},${this._y1=pU}`;
        else;
      }
      arc(UU, pU, aU, HU, sU, hU) {
        if (UU = +UU, pU = +pU, hU = !!hU, (aU = +aU) < 0) throw new Error(`negative radius: ${aU}`);
        let DU = aU * Math.cos(HU),
          vU = aU * Math.sin(HU),
          AU = UU + DU,
          nU = pU + vU,
          MU = 1 ^ hU,
          KU = hU ? HU - sU : sU - HU;
        null === this._x1 ? this._append`M${AU},${nU}` : (Math.abs(this._x1 - AU) > XU || Math.abs(this._y1 - nU) > XU) && this._append`L${AU},${nU}`, aU && (KU < 0 && (KU = KU % cU + cU), KU > dU ? this._append`A${aU},${aU},0,1,${MU},${UU-DU},${pU-vU}A${aU},${aU},0,1,${MU},${this._x1=AU},${this._y1=nU}` : KU > XU && this._append`A${aU},${aU},0,${+(KU>=EU)},${MU},${this._x1=UU+aU*Math.cos(sU)},${this._y1=pU+aU*Math.sin(sU)}`)
      }
      rect(UU, pU, aU, EU) {
        this._append`M${this._x0=this._x1=+UU},${this._y0=this._y1=+pU}h${aU=+aU}v${+EU}h${-aU}Z`
      }
      toString() {
        return this._
      }
    }

    function DU(UU) {
      let pU = 3;
      return UU.digits = function(aU) {
        if (!arguments.length) return pU;
        if (null == aU) pU = null;
        else {
          const UU = Math.floor(aU);
          if (!(UU >= 0)) throw new RangeError(`invalid digits: ${aU}`);
          pU = UU
        }
        return UU
      }, () => new hU(pU)
    }
    hU.prototype
  },
  9860: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU
    });
    var EU = !0,
      cU = "Invariant failed";

    function XU(UU, pU) {
      if (!UU) {
        if (EU) throw new Error(cU);
        var aU = "function" === typeof pU ? pU() : pU,
          XU = aU ? "".concat(cU, ": ").concat(aU) : cU;
        throw new Error(XU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);