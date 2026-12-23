/*! For license information please see teh2lt.154.3eb04c13.chunk.js.LICENSE.txt */
export const id = 154;
export const ids = [154];
export const modules = {
  9329: function(VV, GV, FV) {
    var kV;
    ! function() {
      var iV, lV = 1e9,
        fV = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        KV = !0,
        yV = "[DecimalError] ",
        IV = yV + "Invalid argument: ",
        dV = yV + "Exponent out of range: ",
        XV = Math.floor,
        MV = Math.pow,
        LV = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        jV = 1e7,
        RV = 9007199254740991,
        eV = XV(1286742750677284.5),
        gV = {};

      function YV(VV, GV) {
        var FV, kV, iV, lV, fV, yV, IV, dV, XV = VV.constructor,
          MV = XV.precision;
        if (!VV.s || !GV.s) return GV.s || (GV = new XV(VV)), KV ? aV(GV, MV) : GV;
        if (IV = VV.d, dV = GV.d, fV = VV.e, iV = GV.e, IV = IV.slice(), lV = fV - iV) {
          for (lV < 0 ? (kV = IV, lV = -lV, yV = dV.length) : (kV = dV, iV = fV, yV = IV.length), lV > (yV = (fV = Math.ceil(MV / 7)) > yV ? fV + 1 : yV + 1) && (lV = yV, kV.length = 1), kV.reverse(); lV--;) kV.push(0);
          kV.reverse()
        }
        for ((yV = IV.length) - (lV = dV.length) < 0 && (lV = yV, kV = dV, dV = IV, IV = kV), FV = 0; lV;) FV = (IV[--lV] = IV[lV] + dV[lV] + FV) / jV | 0, IV[lV] %= jV;
        for (FV && (IV.unshift(FV), ++iV), yV = IV.length; 0 == IV[--yV];) IV.pop();
        return GV.d = IV, GV.e = iV, KV ? aV(GV, MV) : GV
      }

      function wV(VV, GV, FV) {
        if (VV !== ~~VV || VV < GV || VV > FV) throw Error(IV + VV)
      }

      function oV(VV) {
        var GV, FV, kV, iV = VV.length - 1,
          lV = "",
          fV = VV[0];
        if (iV > 0) {
          for (lV += fV, GV = 1; GV < iV; GV++)(FV = 7 - (kV = VV[GV] + "").length) && (lV += TV(FV)), lV += kV;
          (FV = 7 - (kV = (fV = VV[GV]) + "").length) && (lV += TV(FV))
        } else if (0 === fV) return "0";
        for (; fV % 10 === 0;) fV /= 10;
        return lV + fV
      }
      gV.absoluteValue = gV.abs = function() {
        var VV = new this.constructor(this);
        return VV.s && (VV.s = 1), VV
      }, gV.comparedTo = gV.cmp = function(VV) {
        var GV, FV, kV, iV, lV = this;
        if (VV = new lV.constructor(VV), lV.s !== VV.s) return lV.s || -VV.s;
        if (lV.e !== VV.e) return lV.e > VV.e ^ lV.s < 0 ? 1 : -1;
        for (GV = 0, FV = (kV = lV.d.length) < (iV = VV.d.length) ? kV : iV; GV < FV; ++GV)
          if (lV.d[GV] !== VV.d[GV]) return lV.d[GV] > VV.d[GV] ^ lV.s < 0 ? 1 : -1;
        return kV === iV ? 0 : kV > iV ^ lV.s < 0 ? 1 : -1
      }, gV.decimalPlaces = gV.dp = function() {
        var VV = this,
          GV = VV.d.length - 1,
          FV = 7 * (GV - VV.e);
        if (GV = VV.d[GV])
          for (; GV % 10 == 0; GV /= 10) FV--;
        return FV < 0 ? 0 : FV
      }, gV.dividedBy = gV.div = function(VV) {
        return OV(this, new this.constructor(VV))
      }, gV.dividedToIntegerBy = gV.idiv = function(VV) {
        var GV = this.constructor;
        return aV(OV(this, new GV(VV), 0, 1), GV.precision)
      }, gV.equals = gV.eq = function(VV) {
        return !this.cmp(VV)
      }, gV.exponent = function() {
        return qV(this)
      }, gV.greaterThan = gV.gt = function(VV) {
        return this.cmp(VV) > 0
      }, gV.greaterThanOrEqualTo = gV.gte = function(VV) {
        return this.cmp(VV) >= 0
      }, gV.isInteger = gV.isint = function() {
        return this.e > this.d.length - 2
      }, gV.isNegative = gV.isneg = function() {
        return this.s < 0
      }, gV.isPositive = gV.ispos = function() {
        return this.s > 0
      }, gV.isZero = function() {
        return 0 === this.s
      }, gV.lessThan = gV.lt = function(VV) {
        return this.cmp(VV) < 0
      }, gV.lessThanOrEqualTo = gV.lte = function(VV) {
        return this.cmp(VV) < 1
      }, gV.logarithm = gV.log = function(VV) {
        var GV, FV = this,
          kV = FV.constructor,
          lV = kV.precision,
          fV = lV + 5;
        if (void 0 === VV) VV = new kV(10);
        else if ((VV = new kV(VV)).s < 1 || VV.eq(iV)) throw Error(yV + "NaN");
        if (FV.s < 1) throw Error(yV + (FV.s ? "NaN" : "-Infinity"));
        return FV.eq(iV) ? new kV(0) : (KV = !1, GV = OV(cV(FV, fV), cV(VV, fV), fV), KV = !0, aV(GV, lV))
      }, gV.minus = gV.sub = function(VV) {
        var GV = this;
        return VV = new GV.constructor(VV), GV.s == VV.s ? BV(GV, VV) : YV(GV, (VV.s = -VV.s, VV))
      }, gV.modulo = gV.mod = function(VV) {
        var GV, FV = this,
          kV = FV.constructor,
          iV = kV.precision;
        if (!(VV = new kV(VV)).s) throw Error(yV + "NaN");
        return FV.s ? (KV = !1, GV = OV(FV, VV, 0, 1).times(VV), KV = !0, FV.minus(GV)) : aV(new kV(FV), iV)
      }, gV.naturalExponential = gV.exp = function() {
        return tV(this)
      }, gV.naturalLogarithm = gV.ln = function() {
        return cV(this)
      }, gV.negated = gV.neg = function() {
        var VV = new this.constructor(this);
        return VV.s = -VV.s || 0, VV
      }, gV.plus = gV.add = function(VV) {
        var GV = this;
        return VV = new GV.constructor(VV), GV.s == VV.s ? YV(GV, VV) : BV(GV, (VV.s = -VV.s, VV))
      }, gV.precision = gV.sd = function(VV) {
        var GV, FV, kV, iV = this;
        if (void 0 !== VV && VV !== !!VV && 1 !== VV && 0 !== VV) throw Error(IV + VV);
        if (GV = qV(iV) + 1, FV = 7 * (kV = iV.d.length - 1) + 1, kV = iV.d[kV]) {
          for (; kV % 10 == 0; kV /= 10) FV--;
          for (kV = iV.d[0]; kV >= 10; kV /= 10) FV++
        }
        return VV && GV > FV ? GV : FV
      }, gV.squareRoot = gV.sqrt = function() {
        var VV, GV, FV, kV, iV, lV, fV, IV = this,
          dV = IV.constructor;
        if (IV.s < 1) {
          if (!IV.s) return new dV(0);
          throw Error(yV + "NaN")
        }
        for (VV = qV(IV), KV = !1, 0 == (iV = Math.sqrt(+IV)) || iV == 1 / 0 ? (((GV = oV(IV.d)).length + VV) % 2 == 0 && (GV += "0"), iV = Math.sqrt(GV), VV = XV((VV + 1) / 2) - (VV < 0 || VV % 2), kV = new dV(GV = iV == 1 / 0 ? "1e" + VV : (GV = iV.toExponential()).slice(0, GV.indexOf("e") + 1) + VV)) : kV = new dV(iV.toString()), iV = fV = (FV = dV.precision) + 3;;)
          if (kV = (lV = kV).plus(OV(IV, lV, fV + 2)).times(.5), oV(lV.d).slice(0, fV) === (GV = oV(kV.d)).slice(0, fV)) {
            if (GV = GV.slice(fV - 3, fV + 1), iV == fV && "4999" == GV) {
              if (aV(lV, FV + 1, 0), lV.times(lV).eq(IV)) {
                kV = lV;
                break
              }
            } else if ("9999" != GV) break;
            fV += 4
          } return KV = !0, aV(kV, FV)
      }, gV.times = gV.mul = function(VV) {
        var GV, FV, kV, iV, lV, fV, yV, IV, dV, XV = this,
          MV = XV.constructor,
          LV = XV.d,
          RV = (VV = new MV(VV)).d;
        if (!XV.s || !VV.s) return new MV(0);
        for (VV.s *= XV.s, FV = XV.e + VV.e, (IV = LV.length) < (dV = RV.length) && (lV = LV, LV = RV, RV = lV, fV = IV, IV = dV, dV = fV), lV = [], kV = fV = IV + dV; kV--;) lV.push(0);
        for (kV = dV; --kV >= 0;) {
          for (GV = 0, iV = IV + kV; iV > kV;) yV = lV[iV] + RV[kV] * LV[iV - kV - 1] + GV, lV[iV--] = yV % jV | 0, GV = yV / jV | 0;
          lV[iV] = (lV[iV] + GV) % jV | 0
        }
        for (; !lV[--fV];) lV.pop();
        return GV ? ++FV : lV.shift(), VV.d = lV, VV.e = FV, KV ? aV(VV, MV.precision) : VV
      }, gV.toDecimalPlaces = gV.todp = function(VV, GV) {
        var FV = this,
          kV = FV.constructor;
        return FV = new kV(FV), void 0 === VV ? FV : (wV(VV, 0, lV), void 0 === GV ? GV = kV.rounding : wV(GV, 0, 8), aV(FV, VV + qV(FV) + 1, GV))
      }, gV.toExponential = function(VV, GV) {
        var FV, kV = this,
          iV = kV.constructor;
        return void 0 === VV ? FV = mV(kV, !0) : (wV(VV, 0, lV), void 0 === GV ? GV = iV.rounding : wV(GV, 0, 8), FV = mV(kV = aV(new iV(kV), VV + 1, GV), !0, VV + 1)), FV
      }, gV.toFixed = function(VV, GV) {
        var FV, kV, iV = this,
          fV = iV.constructor;
        return void 0 === VV ? mV(iV) : (wV(VV, 0, lV), void 0 === GV ? GV = fV.rounding : wV(GV, 0, 8), FV = mV((kV = aV(new fV(iV), VV + qV(iV) + 1, GV)).abs(), !1, VV + qV(kV) + 1), iV.isneg() && !iV.isZero() ? "-" + FV : FV)
      }, gV.toInteger = gV.toint = function() {
        var VV = this,
          GV = VV.constructor;
        return aV(new GV(VV), qV(VV) + 1, GV.rounding)
      }, gV.toNumber = function() {
        return +this
      }, gV.toPower = gV.pow = function(VV) {
        var GV, FV, kV, lV, fV, IV, dV = this,
          MV = dV.constructor,
          LV = +(VV = new MV(VV));
        if (!VV.s) return new MV(iV);
        if (!(dV = new MV(dV)).s) {
          if (VV.s < 1) throw Error(yV + "Infinity");
          return dV
        }
        if (dV.eq(iV)) return dV;
        if (kV = MV.precision, VV.eq(iV)) return aV(dV, kV);
        if (IV = (GV = VV.e) >= (FV = VV.d.length - 1), fV = dV.s, IV) {
          if ((FV = LV < 0 ? -LV : LV) <= RV) {
            for (lV = new MV(iV), GV = Math.ceil(kV / 7 + 4), KV = !1; FV % 2 && DV((lV = lV.times(dV)).d, GV), 0 !== (FV = XV(FV / 2));) DV((dV = dV.times(dV)).d, GV);
            return KV = !0, VV.s < 0 ? new MV(iV).div(lV) : aV(lV, kV)
          }
        } else if (fV < 0) throw Error(yV + "NaN");
        return fV = fV < 0 && 1 & VV.d[Math.max(GV, FV)] ? -1 : 1, dV.s = 1, KV = !1, lV = VV.times(cV(dV, kV + 12)), KV = !0, (lV = tV(lV)).s = fV, lV
      }, gV.toPrecision = function(VV, GV) {
        var FV, kV, iV = this,
          fV = iV.constructor;
        return void 0 === VV ? kV = mV(iV, (FV = qV(iV)) <= fV.toExpNeg || FV >= fV.toExpPos) : (wV(VV, 1, lV), void 0 === GV ? GV = fV.rounding : wV(GV, 0, 8), kV = mV(iV = aV(new fV(iV), VV, GV), VV <= (FV = qV(iV)) || FV <= fV.toExpNeg, VV)), kV
      }, gV.toSignificantDigits = gV.tosd = function(VV, GV) {
        var FV = this.constructor;
        return void 0 === VV ? (VV = FV.precision, GV = FV.rounding) : (wV(VV, 1, lV), void 0 === GV ? GV = FV.rounding : wV(GV, 0, 8)), aV(new FV(this), VV, GV)
      }, gV.toString = gV.valueOf = gV.val = gV.toJSON = function() {
        var VV = this,
          GV = qV(VV),
          FV = VV.constructor;
        return mV(VV, GV <= FV.toExpNeg || GV >= FV.toExpPos)
      };
      var OV = function() {
        function VV(VV, GV) {
          var FV, kV = 0,
            iV = VV.length;
          for (VV = VV.slice(); iV--;) FV = VV[iV] * GV + kV, VV[iV] = FV % jV | 0, kV = FV / jV | 0;
          return kV && VV.unshift(kV), VV
        }

        function GV(VV, GV, FV, kV) {
          var iV, lV;
          if (FV != kV) lV = FV > kV ? 1 : -1;
          else
            for (iV = lV = 0; iV < FV; iV++)
              if (VV[iV] != GV[iV]) {
                lV = VV[iV] > GV[iV] ? 1 : -1;
                break
              } return lV
        }

        function FV(VV, GV, FV) {
          for (var kV = 0; FV--;) VV[FV] -= kV, kV = VV[FV] < GV[FV] ? 1 : 0, VV[FV] = kV * jV + VV[FV] - GV[FV];
          for (; !VV[0] && VV.length > 1;) VV.shift()
        }
        return function(kV, iV, lV, fV) {
          var KV, IV, dV, XV, MV, LV, RV, eV, gV, YV, wV, oV, OV, tV, AV, TV, cV, pV, BV = kV.constructor,
            mV = kV.s == iV.s ? 1 : -1,
            DV = kV.d,
            CV = iV.d;
          if (!kV.s) return new BV(kV);
          if (!iV.s) throw Error(yV + "Division by zero");
          for (IV = kV.e - iV.e, cV = CV.length, AV = DV.length, eV = (RV = new BV(mV)).d = [], dV = 0; CV[dV] == (DV[dV] || 0);) ++dV;
          if (CV[dV] > (DV[dV] || 0) && --IV, (oV = null == lV ? lV = BV.precision : fV ? lV + (qV(kV) - qV(iV)) + 1 : lV) < 0) return new BV(0);
          if (oV = oV / 7 + 2 | 0, dV = 0, 1 == cV)
            for (XV = 0, CV = CV[0], oV++;
              (dV < AV || XV) && oV--; dV++) OV = XV * jV + (DV[dV] || 0), eV[dV] = OV / CV | 0, XV = OV % CV | 0;
          else {
            for ((XV = jV / (CV[0] + 1) | 0) > 1 && (CV = VV(CV, XV), DV = VV(DV, XV), cV = CV.length, AV = DV.length), tV = cV, YV = (gV = DV.slice(0, cV)).length; YV < cV;) gV[YV++] = 0;
            (pV = CV.slice()).unshift(0), TV = CV[0], CV[1] >= jV / 2 && ++TV;
            do {
              XV = 0, (KV = GV(CV, gV, cV, YV)) < 0 ? (wV = gV[0], cV != YV && (wV = wV * jV + (gV[1] || 0)), (XV = wV / TV | 0) > 1 ? (XV >= jV && (XV = jV - 1), 1 == (KV = GV(MV = VV(CV, XV), gV, LV = MV.length, YV = gV.length)) && (XV--, FV(MV, cV < LV ? pV : CV, LV))) : (0 == XV && (KV = XV = 1), MV = CV.slice()), (LV = MV.length) < YV && MV.unshift(0), FV(gV, MV, YV), -1 == KV && (KV = GV(CV, gV, cV, YV = gV.length)) < 1 && (XV++, FV(gV, cV < YV ? pV : CV, YV)), YV = gV.length) : 0 === KV && (XV++, gV = [0]), eV[dV++] = XV, KV && gV[0] ? gV[YV++] = DV[tV] || 0 : (gV = [DV[tV]], YV = 1)
            } while ((tV++ < AV || void 0 !== gV[0]) && oV--)
          }
          return eV[0] || eV.shift(), RV.e = IV, aV(RV, fV ? lV + qV(RV) + 1 : lV)
        }
      }();

      function tV(VV, GV) {
        var FV, kV, lV, fV, yV, IV = 0,
          XV = 0,
          LV = VV.constructor,
          jV = LV.precision;
        if (qV(VV) > 16) throw Error(dV + qV(VV));
        if (!VV.s) return new LV(iV);
        for (null == GV ? (KV = !1, yV = jV) : yV = GV, fV = new LV(.03125); VV.abs().gte(.1);) VV = VV.times(fV), XV += 5;
        for (yV += Math.log(MV(2, XV)) / Math.LN10 * 2 + 5 | 0, FV = kV = lV = new LV(iV), LV.precision = yV;;) {
          if (kV = aV(kV.times(VV), yV), FV = FV.times(++IV), oV((fV = lV.plus(OV(kV, FV, yV))).d).slice(0, yV) === oV(lV.d).slice(0, yV)) {
            for (; XV--;) lV = aV(lV.times(lV), yV);
            return LV.precision = jV, null == GV ? (KV = !0, aV(lV, jV)) : lV
          }
          lV = fV
        }
      }

      function qV(VV) {
        for (var GV = 7 * VV.e, FV = VV.d[0]; FV >= 10; FV /= 10) GV++;
        return GV
      }

      function AV(VV, GV, FV) {
        if (GV > VV.LN10.sd()) throw KV = !0, FV && (VV.precision = FV), Error(yV + "LN10 precision limit exceeded");
        return aV(new VV(VV.LN10), GV)
      }

      function TV(VV) {
        for (var GV = ""; VV--;) GV += "0";
        return GV
      }

      function cV(VV, GV) {
        var FV, kV, lV, fV, IV, dV, XV, MV, LV, jV = 1,
          RV = VV,
          eV = RV.d,
          gV = RV.constructor,
          YV = gV.precision;
        if (RV.s < 1) throw Error(yV + (RV.s ? "NaN" : "-Infinity"));
        if (RV.eq(iV)) return new gV(0);
        if (null == GV ? (KV = !1, MV = YV) : MV = GV, RV.eq(10)) return null == GV && (KV = !0), AV(gV, MV);
        if (MV += 10, gV.precision = MV, kV = (FV = oV(eV)).charAt(0), fV = qV(RV), !(Math.abs(fV) < 15e14)) return XV = AV(gV, MV + 2, YV).times(fV + ""), RV = cV(new gV(kV + "." + FV.slice(1)), MV - 10).plus(XV), gV.precision = YV, null == GV ? (KV = !0, aV(RV, YV)) : RV;
        for (; kV < 7 && 1 != kV || 1 == kV && FV.charAt(1) > 3;) kV = (FV = oV((RV = RV.times(VV)).d)).charAt(0), jV++;
        for (fV = qV(RV), kV > 1 ? (RV = new gV("0." + FV), fV++) : RV = new gV(kV + "." + FV.slice(1)), dV = IV = RV = OV(RV.minus(iV), RV.plus(iV), MV), LV = aV(RV.times(RV), MV), lV = 3;;) {
          if (IV = aV(IV.times(LV), MV), oV((XV = dV.plus(OV(IV, new gV(lV), MV))).d).slice(0, MV) === oV(dV.d).slice(0, MV)) return dV = dV.times(2), 0 !== fV && (dV = dV.plus(AV(gV, MV + 2, YV).times(fV + ""))), dV = OV(dV, new gV(jV), MV), gV.precision = YV, null == GV ? (KV = !0, aV(dV, YV)) : dV;
          dV = XV, lV += 2
        }
      }

      function pV(VV, GV) {
        var FV, kV, iV;
        for ((FV = GV.indexOf(".")) > -1 && (GV = GV.replace(".", "")), (kV = GV.search(/e/i)) > 0 ? (FV < 0 && (FV = kV), FV += +GV.slice(kV + 1), GV = GV.substring(0, kV)) : FV < 0 && (FV = GV.length), kV = 0; 48 === GV.charCodeAt(kV);) ++kV;
        for (iV = GV.length; 48 === GV.charCodeAt(iV - 1);) --iV;
        if (GV = GV.slice(kV, iV)) {
          if (iV -= kV, FV = FV - kV - 1, VV.e = XV(FV / 7), VV.d = [], kV = (FV + 1) % 7, FV < 0 && (kV += 7), kV < iV) {
            for (kV && VV.d.push(+GV.slice(0, kV)), iV -= 7; kV < iV;) VV.d.push(+GV.slice(kV, kV += 7));
            kV = 7 - (GV = GV.slice(kV)).length
          } else kV -= iV;
          for (; kV--;) GV += "0";
          if (VV.d.push(+GV), KV && (VV.e > eV || VV.e < -eV)) throw Error(dV + FV)
        } else VV.s = 0, VV.e = 0, VV.d = [0];
        return VV
      }

      function aV(VV, GV, FV) {
        var kV, iV, lV, fV, yV, IV, LV, RV, gV = VV.d;
        for (fV = 1, lV = gV[0]; lV >= 10; lV /= 10) fV++;
        if ((kV = GV - fV) < 0) kV += 7, iV = GV, LV = gV[RV = 0];
        else {
          if ((RV = Math.ceil((kV + 1) / 7)) >= (lV = gV.length)) return VV;
          for (LV = lV = gV[RV], fV = 1; lV >= 10; lV /= 10) fV++;
          iV = (kV %= 7) - 7 + fV
        }
        if (void 0 !== FV && (yV = LV / (lV = MV(10, fV - iV - 1)) % 10 | 0, IV = GV < 0 || void 0 !== gV[RV + 1] || LV % lV, IV = FV < 4 ? (yV || IV) && (0 == FV || FV == (VV.s < 0 ? 3 : 2)) : yV > 5 || 5 == yV && (4 == FV || IV || 6 == FV && (kV > 0 ? iV > 0 ? LV / MV(10, fV - iV) : 0 : gV[RV - 1]) % 10 & 1 || FV == (VV.s < 0 ? 8 : 7))), GV < 1 || !gV[0]) return IV ? (lV = qV(VV), gV.length = 1, GV = GV - lV - 1, gV[0] = MV(10, (7 - GV % 7) % 7), VV.e = XV(-GV / 7) || 0) : (gV.length = 1, gV[0] = VV.e = VV.s = 0), VV;
        if (0 == kV ? (gV.length = RV, lV = 1, RV--) : (gV.length = RV + 1, lV = MV(10, 7 - kV), gV[RV] = iV > 0 ? (LV / MV(10, fV - iV) % MV(10, iV) | 0) * lV : 0), IV)
          for (;;) {
            if (0 == RV) {
              (gV[0] += lV) == jV && (gV[0] = 1, ++VV.e);
              break
            }
            if (gV[RV] += lV, gV[RV] != jV) break;
            gV[RV--] = 0, lV = 1
          }
        for (kV = gV.length; 0 === gV[--kV];) gV.pop();
        if (KV && (VV.e > eV || VV.e < -eV)) throw Error(dV + qV(VV));
        return VV
      }

      function BV(VV, GV) {
        var FV, kV, iV, lV, fV, yV, IV, dV, XV, MV, LV = VV.constructor,
          RV = LV.precision;
        if (!VV.s || !GV.s) return GV.s ? GV.s = -GV.s : GV = new LV(VV), KV ? aV(GV, RV) : GV;
        if (IV = VV.d, MV = GV.d, kV = GV.e, dV = VV.e, IV = IV.slice(), fV = dV - kV) {
          for ((XV = fV < 0) ? (FV = IV, fV = -fV, yV = MV.length) : (FV = MV, kV = dV, yV = IV.length), fV > (iV = Math.max(Math.ceil(RV / 7), yV) + 2) && (fV = iV, FV.length = 1), FV.reverse(), iV = fV; iV--;) FV.push(0);
          FV.reverse()
        } else {
          for ((XV = (iV = IV.length) < (yV = MV.length)) && (yV = iV), iV = 0; iV < yV; iV++)
            if (IV[iV] != MV[iV]) {
              XV = IV[iV] < MV[iV];
              break
            } fV = 0
        }
        for (XV && (FV = IV, IV = MV, MV = FV, GV.s = -GV.s), yV = IV.length, iV = MV.length - yV; iV > 0; --iV) IV[yV++] = 0;
        for (iV = MV.length; iV > fV;) {
          if (IV[--iV] < MV[iV]) {
            for (lV = iV; lV && 0 === IV[--lV];) IV[lV] = jV - 1;
            --IV[lV], IV[iV] += jV
          }
          IV[iV] -= MV[iV]
        }
        for (; 0 === IV[--yV];) IV.pop();
        for (; 0 === IV[0]; IV.shift()) --kV;
        return IV[0] ? (GV.d = IV, GV.e = kV, KV ? aV(GV, RV) : GV) : new LV(0)
      }

      function mV(VV, GV, FV) {
        var kV, iV = qV(VV),
          lV = oV(VV.d),
          fV = lV.length;
        return GV ? (FV && (kV = FV - fV) > 0 ? lV = lV.charAt(0) + "." + lV.slice(1) + TV(kV) : fV > 1 && (lV = lV.charAt(0) + "." + lV.slice(1)), lV = lV + (iV < 0 ? "e" : "e+") + iV) : iV < 0 ? (lV = "0." + TV(-iV - 1) + lV, FV && (kV = FV - fV) > 0 && (lV += TV(kV))) : iV >= fV ? (lV += TV(iV + 1 - fV), FV && (kV = FV - iV - 1) > 0 && (lV = lV + "." + TV(kV))) : ((kV = iV + 1) < fV && (lV = lV.slice(0, kV) + "." + lV.slice(kV)), FV && (kV = FV - fV) > 0 && (iV + 1 === fV && (lV += "."), lV += TV(kV))), VV.s < 0 ? "-" + lV : lV
      }

      function DV(VV, GV) {
        if (VV.length > GV) return VV.length = GV, !0
      }

      function CV(VV) {
        if (!VV || "object" !== typeof VV) throw Error(yV + "Object expected");
        var GV, FV, kV, iV = ["precision", 1, lV, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (GV = 0; GV < iV.length; GV += 3)
          if (void 0 !== (kV = VV[FV = iV[GV]])) {
            if (!(XV(kV) === kV && kV >= iV[GV + 1] && kV <= iV[GV + 2])) throw Error(IV + FV + ": " + kV);
            this[FV] = kV
          } if (void 0 !== (kV = VV[FV = "LN10"])) {
          if (kV != Math.LN10) throw Error(IV + FV + ": " + kV);
          this[FV] = new this(kV)
        }
        return this
      }
      fV = function VV(GV) {
        var FV, kV, iV;

        function lV(VV) {
          var GV = this;
          if (!(GV instanceof lV)) return new lV(VV);
          if (GV.constructor = lV, VV instanceof lV) return GV.s = VV.s, GV.e = VV.e, void(GV.d = (VV = VV.d) ? VV.slice() : VV);
          if ("number" === typeof VV) {
            if (0 * VV !== 0) throw Error(IV + VV);
            if (VV > 0) GV.s = 1;
            else {
              if (!(VV < 0)) return GV.s = 0, GV.e = 0, void(GV.d = [0]);
              VV = -VV, GV.s = -1
            }
            return VV === ~~VV && VV < 1e7 ? (GV.e = 0, void(GV.d = [VV])) : pV(GV, VV.toString())
          }
          if ("string" !== typeof VV) throw Error(IV + VV);
          if (45 === VV.charCodeAt(0) ? (VV = VV.slice(1), GV.s = -1) : GV.s = 1, !LV.test(VV)) throw Error(IV + VV);
          pV(GV, VV)
        }
        if (lV.prototype = gV, lV.ROUND_UP = 0, lV.ROUND_DOWN = 1, lV.ROUND_CEIL = 2, lV.ROUND_FLOOR = 3, lV.ROUND_HALF_UP = 4, lV.ROUND_HALF_DOWN = 5, lV.ROUND_HALF_EVEN = 6, lV.ROUND_HALF_CEIL = 7, lV.ROUND_HALF_FLOOR = 8, lV.clone = VV, lV.config = lV.set = CV, void 0 === GV && (GV = {}), GV)
          for (iV = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], FV = 0; FV < iV.length;) GV.hasOwnProperty(kV = iV[FV++]) || (GV[kV] = this[kV]);
        return lV.config(GV), lV
      }(fV), fV.default = fV.Decimal = fV, iV = new fV(1), void 0 === (kV = function() {
        return fV
      }.call(GV, FV, GV, VV)) || (VV.exports = kV)
    }()
  },
  8887: (VV, GV, FV) => {
    var kV = FV(8338)(FV(8204), "DataView");
    VV.exports = kV
  },
  8315: (VV, GV, FV) => {
    var kV = FV(8321),
      iV = FV(8389),
      lV = FV(8397),
      fV = FV(8404),
      KV = FV(8409);

    function yV(VV) {
      var GV = -1,
        FV = null == VV ? 0 : VV.length;
      for (this.clear(); ++GV < FV;) {
        var kV = VV[GV];
        this.set(kV[0], kV[1])
      }
    }
    yV.prototype.clear = kV, yV.prototype.delete = iV, yV.prototype.get = lV, yV.prototype.has = fV, yV.prototype.set = KV, VV.exports = yV
  },
  8415: (VV, GV, FV) => {
    var kV = FV(8423),
      iV = FV(8428),
      lV = FV(8442),
      fV = FV(8449),
      KV = FV(8454);

    function yV(VV) {
      var GV = -1,
        FV = null == VV ? 0 : VV.length;
      for (this.clear(); ++GV < FV;) {
        var kV = VV[GV];
        this.set(kV[0], kV[1])
      }
    }
    yV.prototype.clear = kV, yV.prototype.delete = iV, yV.prototype.get = lV, yV.prototype.has = fV, yV.prototype.set = KV, VV.exports = yV
  },
  8459: (VV, GV, FV) => {
    var kV = FV(8338)(FV(8204), "Map");
    VV.exports = kV
  },
  8306: (VV, GV, FV) => {
    var kV = FV(8309),
      iV = FV(8462),
      lV = FV(8478),
      fV = FV(8483),
      KV = FV(8485);

    function yV(VV) {
      var GV = -1,
        FV = null == VV ? 0 : VV.length;
      for (this.clear(); ++GV < FV;) {
        var kV = VV[GV];
        this.set(kV[0], kV[1])
      }
    }
    yV.prototype.clear = kV, yV.prototype.delete = iV, yV.prototype.get = lV, yV.prototype.has = fV, yV.prototype.set = KV, VV.exports = yV
  },
  8896: (VV, GV, FV) => {
    var kV = FV(8338)(FV(8204), "Promise");
    VV.exports = kV
  },
  8903: (VV, GV, FV) => {
    var kV = FV(8338)(FV(8204), "Set");
    VV.exports = kV
  },
  8717: (VV, GV, FV) => {
    var kV = FV(8306),
      iV = FV(8720),
      lV = FV(8725);

    function fV(VV) {
      var GV = -1,
        FV = null == VV ? 0 : VV.length;
      for (this.__data__ = new kV; ++GV < FV;) this.add(VV[GV])
    }
    fV.prototype.add = fV.prototype.push = iV, fV.prototype.has = lV, VV.exports = fV
  },
  8682: (VV, GV, FV) => {
    var kV = FV(8415),
      iV = FV(8685),
      lV = FV(8687),
      fV = FV(8692),
      KV = FV(8695),
      yV = FV(8697);

    function IV(VV) {
      var GV = this.__data__ = new kV(VV);
      this.size = GV.size
    }
    IV.prototype.clear = iV, IV.prototype.delete = lV, IV.prototype.get = fV, IV.prototype.has = KV, IV.prototype.set = yV, VV.exports = IV
  },
  8235: (VV, GV, FV) => {
    var kV = FV(8204).Symbol;
    VV.exports = kV
  },
  8750: (VV, GV, FV) => {
    var kV = FV(8204).Uint8Array;
    VV.exports = kV
  },
  8909: (VV, GV, FV) => {
    var kV = FV(8338)(FV(8204), "WeakMap");
    VV.exports = kV
  },
  9040: VV => {
    VV.exports = function(VV, GV, FV) {
      switch (FV.length) {
        case 0:
          return VV.call(GV);
        case 1:
          return VV.call(GV, FV[0]);
        case 2:
          return VV.call(GV, FV[0], FV[1]);
        case 3:
          return VV.call(GV, FV[0], FV[1], FV[2])
      }
      return VV.apply(GV, FV)
    }
  },
  9398: VV => {
    VV.exports = function(VV, GV) {
      for (var FV = -1, kV = null == VV ? 0 : VV.length; ++FV < kV;)
        if (!GV(VV[FV], FV, VV)) return !1;
      return !0
    }
  },
  8785: VV => {
    VV.exports = function(VV, GV) {
      for (var FV = -1, kV = null == VV ? 0 : VV.length, iV = 0, lV = []; ++FV < kV;) {
        var fV = VV[FV];
        GV(fV, FV, VV) && (lV[iV++] = fV)
      }
      return lV
    }
  },
  9118: (VV, GV, FV) => {
    var kV = FV(9121);
    VV.exports = function(VV, GV) {
      return !!(null == VV ? 0 : VV.length) && kV(VV, GV, 0) > -1
    }
  },
  9145: VV => {
    VV.exports = function(VV, GV, FV) {
      for (var kV = -1, iV = null == VV ? 0 : VV.length; ++kV < iV;)
        if (FV(GV, VV[kV])) return !0;
      return !1
    }
  },
  8810: (VV, GV, FV) => {
    var kV = FV(8819),
      iV = FV(8642),
      lV = FV(8256),
      fV = FV(8822),
      KV = FV(8604),
      yV = FV(8838),
      IV = Object.prototype.hasOwnProperty;
    VV.exports = function(VV, GV) {
      var FV = lV(VV),
        dV = !FV && iV(VV),
        XV = !FV && !dV && fV(VV),
        MV = !FV && !dV && !XV && yV(VV),
        LV = FV || dV || XV || MV,
        jV = LV ? kV(VV.length, String) : [],
        RV = jV.length;
      for (var eV in VV) !GV && !IV.call(VV, eV) || LV && ("length" == eV || XV && ("offset" == eV || "parent" == eV) || MV && ("buffer" == eV || "byteLength" == eV || "byteOffset" == eV) || KV(eV, RV)) || jV.push(eV);
      return jV
    }
  },
  8501: VV => {
    VV.exports = function(VV, GV) {
      for (var FV = -1, kV = null == VV ? 0 : VV.length, iV = Array(kV); ++FV < kV;) iV[FV] = GV(VV[FV], FV, VV);
      return iV
    }
  },
  8629: VV => {
    VV.exports = function(VV, GV) {
      for (var FV = -1, kV = GV.length, iV = VV.length; ++FV < kV;) VV[iV + FV] = GV[FV];
      return VV
    }
  },
  8730: VV => {
    VV.exports = function(VV, GV) {
      for (var FV = -1, kV = null == VV ? 0 : VV.length; ++FV < kV;)
        if (GV(VV[FV], FV, VV)) return !0;
      return !1
    }
  },
  9214: VV => {
    VV.exports = function(VV) {
      return VV.split("")
    }
  },
  8430: (VV, GV, FV) => {
    var kV = FV(8438);
    VV.exports = function(VV, GV) {
      for (var FV = VV.length; FV--;)
        if (kV(VV[FV][0], GV)) return FV;
      return -1
    }
  },
  9386: (VV, GV, FV) => {
    var kV = FV(9064);
    VV.exports = function(VV, GV, FV) {
      "__proto__" == GV && kV ? kV(VV, GV, {
        configurable: !0,
        enumerable: !0,
        value: FV,
        writable: !0
      }) : VV[GV] = FV
    }
  },
  8977: (VV, GV, FV) => {
    var kV = FV(8981),
      iV = FV(9004)(kV);
    VV.exports = iV
  },
  9400: (VV, GV, FV) => {
    var kV = FV(8977);
    VV.exports = function(VV, GV) {
      var FV = !0;
      return kV(VV, (function(VV, kV, iV) {
        return FV = !!GV(VV, kV, iV)
      })), FV
    }
  },
  9286: (VV, GV, FV) => {
    var kV = FV(8224);
    VV.exports = function(VV, GV, FV) {
      for (var iV = -1, lV = VV.length; ++iV < lV;) {
        var fV = VV[iV],
          KV = GV(fV);
        if (null != KV && (void 0 === yV ? KV === KV && !kV(KV) : FV(KV, yV))) var yV = KV,
          IV = fV
      }
      return IV
    }
  },
  9130: VV => {
    VV.exports = function(VV, GV, FV, kV) {
      for (var iV = VV.length, lV = FV + (kV ? 1 : -1); kV ? lV-- : ++lV < iV;)
        if (GV(VV[lV], lV, VV)) return lV;
      return -1
    }
  },
  8623: (VV, GV, FV) => {
    var kV = FV(8629),
      iV = FV(8637);
    VV.exports = function VV(GV, FV, lV, fV, KV) {
      var yV = -1,
        IV = GV.length;
      for (lV || (lV = iV), KV || (KV = []); ++yV < IV;) {
        var dV = GV[yV];
        FV > 0 && lV(dV) ? FV > 1 ? VV(dV, FV - 1, lV, fV, KV) : kV(KV, dV) : fV || (KV[KV.length] = dV)
      }
      return KV
    }
  },
  8988: (VV, GV, FV) => {
    var kV = FV(8996)();
    VV.exports = kV
  },
  8981: (VV, GV, FV) => {
    var kV = FV(8988),
      iV = FV(8801);
    VV.exports = function(VV, GV) {
      return VV && kV(VV, GV, iV)
    }
  },
  8272: (VV, GV, FV) => {
    var kV = FV(8277),
      iV = FV(8504);
    VV.exports = function(VV, GV) {
      for (var FV = 0, lV = (GV = kV(GV, VV)).length; null != VV && FV < lV;) VV = VV[iV(GV[FV++])];
      return FV && FV == lV ? VV : void 0
    }
  },
  8775: (VV, GV, FV) => {
    var kV = FV(8629),
      iV = FV(8256);
    VV.exports = function(VV, GV, FV) {
      var lV = GV(VV);
      return iV(VV) ? lV : kV(lV, FV(VV))
    }
  },
  8233: (VV, GV, FV) => {
    var kV = FV(8235),
      iV = FV(8239),
      lV = FV(8245),
      fV = kV ? kV.toStringTag : void 0;
    VV.exports = function(VV) {
      return null == VV ? void 0 === VV ? "[object Undefined]" : "[object Null]" : fV && fV in Object(VV) ? iV(VV) : lV(VV)
    }
  },
  9295: VV => {
    VV.exports = function(VV, GV) {
      return VV > GV
    }
  },
  8943: VV => {
    VV.exports = function(VV, GV) {
      return null != VV && GV in Object(VV)
    }
  },
  9121: (VV, GV, FV) => {
    var kV = FV(9130),
      iV = FV(9135),
      lV = FV(9139);
    VV.exports = function(VV, GV, FV) {
      return GV === GV ? lV(VV, GV, FV) : kV(VV, iV, FV)
    }
  },
  8649: (VV, GV, FV) => {
    var kV = FV(8233),
      iV = FV(8249);
    VV.exports = function(VV) {
      return iV(VV) && "[object Arguments]" == kV(VV)
    }
  },
  8703: (VV, GV, FV) => {
    var kV = FV(8706),
      iV = FV(8249);
    VV.exports = function VV(GV, FV, lV, fV, KV) {
      return GV === FV || (null == GV || null == FV || !iV(GV) && !iV(FV) ? GV !== GV && FV !== FV : kV(GV, FV, lV, fV, VV, KV))
    }
  },
  8706: (VV, GV, FV) => {
    var kV = FV(8682),
      iV = FV(8712),
      lV = FV(8742),
      fV = FV(8765),
      KV = FV(8884),
      yV = FV(8256),
      IV = FV(8822),
      dV = FV(8838),
      XV = "[object Arguments]",
      MV = "[object Array]",
      LV = "[object Object]",
      jV = Object.prototype.hasOwnProperty;
    VV.exports = function(VV, GV, FV, RV, eV, gV) {
      var YV = yV(VV),
        wV = yV(GV),
        oV = YV ? MV : KV(VV),
        OV = wV ? MV : KV(GV),
        tV = (oV = oV == XV ? LV : oV) == LV,
        qV = (OV = OV == XV ? LV : OV) == LV,
        AV = oV == OV;
      if (AV && IV(VV)) {
        if (!IV(GV)) return !1;
        YV = !0, tV = !1
      }
      if (AV && !tV) return gV || (gV = new kV), YV || dV(VV) ? iV(VV, GV, FV, RV, eV, gV) : lV(VV, GV, oV, FV, RV, eV, gV);
      if (!(1 & FV)) {
        var TV = tV && jV.call(VV, "__wrapped__"),
          cV = qV && jV.call(GV, "__wrapped__");
        if (TV || cV) {
          var pV = TV ? VV.value() : VV,
            aV = cV ? GV.value() : GV;
          return gV || (gV = new kV), eV(pV, aV, FV, RV, gV)
        }
      }
      return !!AV && (gV || (gV = new kV), fV(VV, GV, FV, RV, eV, gV))
    }
  },
  8677: (VV, GV, FV) => {
    var kV = FV(8682),
      iV = FV(8703);
    VV.exports = function(VV, GV, FV, lV) {
      var fV = FV.length,
        KV = fV,
        yV = !lV;
      if (null == VV) return !KV;
      for (VV = Object(VV); fV--;) {
        var IV = FV[fV];
        if (yV && IV[2] ? IV[1] !== VV[IV[0]] : !(IV[0] in VV)) return !1
      }
      for (; ++fV < KV;) {
        var dV = (IV = FV[fV])[0],
          XV = VV[dV],
          MV = IV[1];
        if (yV && IV[2]) {
          if (void 0 === XV && !(dV in VV)) return !1
        } else {
          var LV = new kV;
          if (lV) var jV = lV(XV, MV, dV, VV, GV, LV);
          if (!(void 0 === jV ? iV(MV, XV, 3, lV, LV) : jV)) return !1
        }
      }
      return !0
    }
  },
  9135: VV => {
    VV.exports = function(VV) {
      return VV !== VV
    }
  },
  8347: (VV, GV, FV) => {
    var kV = FV(8353),
      iV = FV(8360),
      lV = FV(8190),
      fV = FV(8373),
      KV = /^\[object .+?Constructor\]$/,
      yV = Function.prototype,
      IV = Object.prototype,
      dV = yV.toString,
      XV = IV.hasOwnProperty,
      MV = RegExp("^" + dV.call(XV).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    VV.exports = function(VV) {
      return !(!lV(VV) || iV(VV)) && (kV(VV) ? MV : KV).test(fV(VV))
    }
  },
  8840: (VV, GV, FV) => {
    var kV = FV(8233),
      iV = FV(8595),
      lV = FV(8249),
      fV = {};
    fV["[object Float32Array]"] = fV["[object Float64Array]"] = fV["[object Int8Array]"] = fV["[object Int16Array]"] = fV["[object Int32Array]"] = fV["[object Uint8Array]"] = fV["[object Uint8ClampedArray]"] = fV["[object Uint16Array]"] = fV["[object Uint32Array]"] = !0, fV["[object Arguments]"] = fV["[object Array]"] = fV["[object ArrayBuffer]"] = fV["[object Boolean]"] = fV["[object DataView]"] = fV["[object Date]"] = fV["[object Error]"] = fV["[object Function]"] = fV["[object Map]"] = fV["[object Number]"] = fV["[object Object]"] = fV["[object RegExp]"] = fV["[object Set]"] = fV["[object String]"] = fV["[object WeakMap]"] = !1, VV.exports = function(VV) {
      return lV(VV) && iV(VV.length) && !!fV[kV(VV)]
    }
  },
  8662: (VV, GV, FV) => {
    var kV = FV(8671),
      iV = FV(8936),
      lV = FV(8948),
      fV = FV(8256),
      KV = FV(8951);
    VV.exports = function(VV) {
      return "function" == typeof VV ? VV : null == VV ? lV : "object" == typeof VV ? fV(VV) ? iV(VV[0], VV[1]) : kV(VV) : KV(VV)
    }
  },
  8859: (VV, GV, FV) => {
    var kV = FV(8867),
      iV = FV(8873),
      lV = Object.prototype.hasOwnProperty;
    VV.exports = function(VV) {
      if (!kV(VV)) return iV(VV);
      var GV = [];
      for (var FV in Object(VV)) lV.call(VV, FV) && "constructor" != FV && GV.push(FV);
      return GV
    }
  },
  9308: VV => {
    VV.exports = function(VV, GV) {
      return VV < GV
    }
  },
  8969: (VV, GV, FV) => {
    var kV = FV(8977),
      iV = FV(8592);
    VV.exports = function(VV, GV) {
      var FV = -1,
        lV = iV(VV) ? Array(VV.length) : [];
      return kV(VV, (function(VV, kV, iV) {
        lV[++FV] = GV(VV, kV, iV)
      })), lV
    }
  },
  8671: (VV, GV, FV) => {
    var kV = FV(8677),
      iV = FV(8915),
      lV = FV(8932);
    VV.exports = function(VV) {
      var GV = iV(VV);
      return 1 == GV.length && GV[0][2] ? lV(GV[0][0], GV[0][1]) : function(FV) {
        return FV === VV || kV(FV, VV, GV)
      }
    }
  },
  8936: (VV, GV, FV) => {
    var kV = FV(8703),
      iV = FV(8269),
      lV = FV(8938),
      fV = FV(8282),
      KV = FV(8924),
      yV = FV(8932),
      IV = FV(8504);
    VV.exports = function(VV, GV) {
      return fV(VV) && KV(GV) ? yV(IV(VV), GV) : function(FV) {
        var fV = iV(FV, VV);
        return void 0 === fV && fV === GV ? lV(FV, VV) : kV(GV, fV, 3)
      }
    }
  },
  8654: (VV, GV, FV) => {
    var kV = FV(8501),
      iV = FV(8272),
      lV = FV(8662),
      fV = FV(8969),
      KV = FV(9010),
      yV = FV(8845),
      IV = FV(9014),
      dV = FV(8948),
      XV = FV(8256);
    VV.exports = function(VV, GV, FV) {
      GV = GV.length ? kV(GV, (function(VV) {
        return XV(VV) ? function(GV) {
          return iV(GV, 1 === VV.length ? VV[0] : VV)
        } : VV
      })) : [dV];
      var MV = -1;
      GV = kV(GV, yV(lV));
      var LV = fV(VV, (function(VV, FV, iV) {
        return {
          criteria: kV(GV, (function(GV) {
            return GV(VV)
          })),
          index: ++MV,
          value: VV
        }
      }));
      return KV(LV, (function(VV, GV) {
        return IV(VV, GV, FV)
      }))
    }
  },
  8958: VV => {
    VV.exports = function(VV) {
      return function(GV) {
        return null == GV ? void 0 : GV[VV]
      }
    }
  },
  8961: (VV, GV, FV) => {
    var kV = FV(8272);
    VV.exports = function(VV) {
      return function(GV) {
        return kV(GV, VV)
      }
    }
  },
  8579: VV => {
    var GV = Math.ceil,
      FV = Math.max;
    VV.exports = function(VV, kV, iV, lV) {
      for (var fV = -1, KV = FV(GV((kV - VV) / (iV || 1)), 0), yV = Array(KV); KV--;) yV[lV ? KV : ++fV] = VV, VV += iV;
      return yV
    }
  },
  9026: (VV, GV, FV) => {
    var kV = FV(8948),
      iV = FV(9032),
      lV = FV(9048);
    VV.exports = function(VV, GV) {
      return lV(iV(VV, GV, kV), VV + "")
    }
  },
  9050: (VV, GV, FV) => {
    var kV = FV(9058),
      iV = FV(9064),
      lV = FV(8948),
      fV = iV ? function(VV, GV) {
        return iV(VV, "toString", {
          configurable: !0,
          enumerable: !1,
          value: kV(GV),
          writable: !0
        })
      } : lV;
    VV.exports = fV
  },
  9197: VV => {
    VV.exports = function(VV, GV, FV) {
      var kV = -1,
        iV = VV.length;
      GV < 0 && (GV = -GV > iV ? 0 : iV + GV), (FV = FV > iV ? iV : FV) < 0 && (FV += iV), iV = GV > FV ? 0 : FV - GV >>> 0, GV >>>= 0;
      for (var lV = Array(iV); ++kV < iV;) lV[kV] = VV[kV + GV];
      return lV
    }
  },
  9458: (VV, GV, FV) => {
    var kV = FV(8977);
    VV.exports = function(VV, GV) {
      var FV;
      return kV(VV, (function(VV, kV, iV) {
        return !(FV = GV(VV, kV, iV))
      })), !!FV
    }
  },
  9010: VV => {
    VV.exports = function(VV, GV) {
      var FV = VV.length;
      for (VV.sort(GV); FV--;) VV[FV] = VV[FV].value;
      return VV
    }
  },
  8819: VV => {
    VV.exports = function(VV, GV) {
      for (var FV = -1, kV = Array(VV); ++FV < VV;) kV[FV] = GV(FV);
      return kV
    }
  },
  8497: (VV, GV, FV) => {
    var kV = FV(8235),
      iV = FV(8501),
      lV = FV(8256),
      fV = FV(8224),
      KV = kV ? kV.prototype : void 0,
      yV = KV ? KV.toString : void 0;
    VV.exports = function VV(GV) {
      if ("string" == typeof GV) return GV;
      if (lV(GV)) return iV(GV, VV) + "";
      if (fV(GV)) return yV ? yV.call(GV) : "";
      var FV = GV + "";
      return "0" == FV && 1 / GV == -1 / 0 ? "-0" : FV
    }
  },
  8215: (VV, GV, FV) => {
    var kV = FV(8221),
      iV = /^\s+/;
    VV.exports = function(VV) {
      return VV ? VV.slice(0, kV(VV) + 1).replace(iV, "") : VV
    }
  },
  8845: VV => {
    VV.exports = function(VV) {
      return function(GV) {
        return VV(GV)
      }
    }
  },
  9114: (VV, GV, FV) => {
    var kV = FV(8717),
      iV = FV(9118),
      lV = FV(9145),
      fV = FV(8733),
      KV = FV(9151),
      yV = FV(8760);
    VV.exports = function(VV, GV, FV) {
      var IV = -1,
        dV = iV,
        XV = VV.length,
        MV = !0,
        LV = [],
        jV = LV;
      if (FV) MV = !1, dV = lV;
      else if (XV >= 200) {
        var RV = GV ? null : KV(VV);
        if (RV) return yV(RV);
        MV = !1, dV = fV, jV = new kV
      } else jV = GV ? [] : LV;
      VV: for (; ++IV < XV;) {
        var eV = VV[IV],
          gV = GV ? GV(eV) : eV;
        if (eV = FV || 0 !== eV ? eV : 0, MV && gV === gV) {
          for (var YV = jV.length; YV--;)
            if (jV[YV] === gV) continue VV;
          GV && jV.push(gV), LV.push(eV)
        } else dV(jV, gV, FV) || (jV !== LV && jV.push(gV), LV.push(eV))
      }
      return LV
    }
  },
  8733: VV => {
    VV.exports = function(VV, GV) {
      return VV.has(GV)
    }
  },
  8277: (VV, GV, FV) => {
    var kV = FV(8256),
      iV = FV(8282),
      lV = FV(8285),
      fV = FV(8491);
    VV.exports = function(VV, GV) {
      return kV(VV) ? VV : iV(VV, GV) ? [VV] : lV(fV(VV))
    }
  },
  9190: (VV, GV, FV) => {
    var kV = FV(9197);
    VV.exports = function(VV, GV, FV) {
      var iV = VV.length;
      return FV = void 0 === FV ? iV : FV, !GV && FV >= iV ? VV : kV(VV, GV, FV)
    }
  },
  9022: (VV, GV, FV) => {
    var kV = FV(8224);
    VV.exports = function(VV, GV) {
      if (VV !== GV) {
        var FV = void 0 !== VV,
          iV = null === VV,
          lV = VV === VV,
          fV = kV(VV),
          KV = void 0 !== GV,
          yV = null === GV,
          IV = GV === GV,
          dV = kV(GV);
        if (!yV && !dV && !fV && VV > GV || fV && KV && IV && !yV && !dV || iV && KV && IV || !FV && IV || !lV) return 1;
        if (!iV && !fV && !dV && VV < GV || dV && FV && lV && !iV && !fV || yV && FV && lV || !KV && lV || !IV) return -1
      }
      return 0
    }
  },
  9014: (VV, GV, FV) => {
    var kV = FV(9022);
    VV.exports = function(VV, GV, FV) {
      for (var iV = -1, lV = VV.criteria, fV = GV.criteria, KV = lV.length, yV = FV.length; ++iV < KV;) {
        var IV = kV(lV[iV], fV[iV]);
        if (IV) return iV >= yV ? IV : IV * ("desc" == FV[iV] ? -1 : 1)
      }
      return VV.index - GV.index
    }
  },
  8365: (VV, GV, FV) => {
    var kV = FV(8204)["__core-js_shared__"];
    VV.exports = kV
  },
  9004: (VV, GV, FV) => {
    var kV = FV(8592);
    VV.exports = function(VV, GV) {
      return function(FV, iV) {
        if (null == FV) return FV;
        if (!kV(FV)) return VV(FV, iV);
        for (var lV = FV.length, fV = GV ? lV : -1, KV = Object(FV);
          (GV ? fV-- : ++fV < lV) && !1 !== iV(KV[fV], fV, KV););
        return FV
      }
    }
  },
  8996: VV => {
    VV.exports = function(VV) {
      return function(GV, FV, kV) {
        for (var iV = -1, lV = Object(GV), fV = kV(GV), KV = fV.length; KV--;) {
          var yV = fV[VV ? KV : ++iV];
          if (!1 === FV(lV[yV], yV, lV)) break
        }
        return GV
      }
    }
  },
  9187: (VV, GV, FV) => {
    var kV = FV(9190),
      iV = FV(9203),
      lV = FV(9206),
      fV = FV(8491);
    VV.exports = function(VV) {
      return function(GV) {
        GV = fV(GV);
        var FV = iV(GV) ? lV(GV) : void 0,
          KV = FV ? FV[0] : GV.charAt(0),
          yV = FV ? kV(FV, 1).join("") : GV.slice(1);
        return KV[VV]() + yV
      }
    }
  },
  9475: (VV, GV, FV) => {
    var kV = FV(8662),
      iV = FV(8592),
      lV = FV(8801);
    VV.exports = function(VV) {
      return function(GV, FV, fV) {
        var KV = Object(GV);
        if (!iV(GV)) {
          var yV = kV(FV, 3);
          GV = lV(GV), FV = function(VV) {
            return yV(KV[VV], VV, KV)
          }
        }
        var IV = VV(GV, FV, fV);
        return IV > -1 ? KV[yV ? GV[IV] : IV] : void 0
      }
    }
  },
  8575: (VV, GV, FV) => {
    var kV = FV(8579),
      iV = FV(8583),
      lV = FV(8610);
    VV.exports = function(VV) {
      return function(GV, FV, fV) {
        return fV && "number" != typeof fV && iV(GV, FV, fV) && (FV = fV = void 0), GV = lV(GV), void 0 === FV ? (FV = GV, GV = 0) : FV = lV(FV), fV = void 0 === fV ? GV < FV ? 1 : -1 : lV(fV), kV(GV, FV, fV, VV)
      }
    }
  },
  9151: (VV, GV, FV) => {
    var kV = FV(8903),
      iV = FV(9160),
      lV = FV(8760),
      fV = kV && 1 / lV(new kV([, -0]))[1] == 1 / 0 ? function(VV) {
        return new kV(VV)
      } : iV;
    VV.exports = fV
  },
  9064: (VV, GV, FV) => {
    var kV = FV(8338),
      iV = function() {
        try {
          var VV = kV(Object, "defineProperty");
          return VV({}, "", {}), VV
        } catch (GV) {}
      }();
    VV.exports = iV
  },
  8712: (VV, GV, FV) => {
    var kV = FV(8717),
      iV = FV(8730),
      lV = FV(8733);
    VV.exports = function(VV, GV, FV, fV, KV, yV) {
      var IV = 1 & FV,
        dV = VV.length,
        XV = GV.length;
      if (dV != XV && !(IV && XV > dV)) return !1;
      var MV = yV.get(VV),
        LV = yV.get(GV);
      if (MV && LV) return MV == GV && LV == VV;
      var jV = -1,
        RV = !0,
        eV = 2 & FV ? new kV : void 0;
      for (yV.set(VV, GV), yV.set(GV, VV); ++jV < dV;) {
        var gV = VV[jV],
          YV = GV[jV];
        if (fV) var wV = IV ? fV(YV, gV, jV, GV, VV, yV) : fV(gV, YV, jV, VV, GV, yV);
        if (void 0 !== wV) {
          if (wV) continue;
          RV = !1;
          break
        }
        if (eV) {
          if (!iV(GV, (function(VV, GV) {
              if (!lV(eV, GV) && (gV === VV || KV(gV, VV, FV, fV, yV))) return eV.push(GV)
            }))) {
            RV = !1;
            break
          }
        } else if (gV !== YV && !KV(gV, YV, FV, fV, yV)) {
          RV = !1;
          break
        }
      }
      return yV.delete(VV), yV.delete(GV), RV
    }
  },
  8742: (VV, GV, FV) => {
    var kV = FV(8235),
      iV = FV(8750),
      lV = FV(8438),
      fV = FV(8712),
      KV = FV(8753),
      yV = FV(8760),
      IV = kV ? kV.prototype : void 0,
      dV = IV ? IV.valueOf : void 0;
    VV.exports = function(VV, GV, FV, kV, IV, XV, MV) {
      switch (FV) {
        case "[object DataView]":
          if (VV.byteLength != GV.byteLength || VV.byteOffset != GV.byteOffset) return !1;
          VV = VV.buffer, GV = GV.buffer;
        case "[object ArrayBuffer]":
          return !(VV.byteLength != GV.byteLength || !XV(new iV(VV), new iV(GV)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return lV(+VV, +GV);
        case "[object Error]":
          return VV.name == GV.name && VV.message == GV.message;
        case "[object RegExp]":
        case "[object String]":
          return VV == GV + "";
        case "[object Map]":
          var LV = KV;
        case "[object Set]":
          var jV = 1 & kV;
          if (LV || (LV = yV), VV.size != GV.size && !jV) return !1;
          var RV = MV.get(VV);
          if (RV) return RV == GV;
          kV |= 2, MV.set(VV, GV);
          var eV = fV(LV(VV), LV(GV), kV, IV, XV, MV);
          return MV.delete(VV), eV;
        case "[object Symbol]":
          if (dV) return dV.call(VV) == dV.call(GV)
      }
      return !1
    }
  },
  8765: (VV, GV, FV) => {
    var kV = FV(8771),
      iV = Object.prototype.hasOwnProperty;
    VV.exports = function(VV, GV, FV, lV, fV, KV) {
      var yV = 1 & FV,
        IV = kV(VV),
        dV = IV.length;
      if (dV != kV(GV).length && !yV) return !1;
      for (var XV = dV; XV--;) {
        var MV = IV[XV];
        if (!(yV ? MV in GV : iV.call(GV, MV))) return !1
      }
      var LV = KV.get(VV),
        jV = KV.get(GV);
      if (LV && jV) return LV == GV && jV == VV;
      var RV = !0;
      KV.set(VV, GV), KV.set(GV, VV);
      for (var eV = yV; ++XV < dV;) {
        var gV = VV[MV = IV[XV]],
          YV = GV[MV];
        if (lV) var wV = yV ? lV(YV, gV, MV, GV, VV, KV) : lV(gV, YV, MV, VV, GV, KV);
        if (!(void 0 === wV ? gV === YV || fV(gV, YV, FV, lV, KV) : wV)) {
          RV = !1;
          break
        }
        eV || (eV = "constructor" == MV)
      }
      if (RV && !eV) {
        var oV = VV.constructor,
          OV = GV.constructor;
        oV == OV || !("constructor" in VV) || !("constructor" in GV) || "function" == typeof oV && oV instanceof oV && "function" == typeof OV && OV instanceof OV || (RV = !1)
      }
      return KV.delete(VV), KV.delete(GV), RV
    }
  },
  8207: (VV, GV, FV) => {
    var kV = "object" == typeof FV.g && FV.g && FV.g.Object === Object && FV.g;
    VV.exports = kV
  },
  8771: (VV, GV, FV) => {
    var kV = FV(8775),
      iV = FV(8781),
      lV = FV(8801);
    VV.exports = function(VV) {
      return kV(VV, lV, iV)
    }
  },
  8467: (VV, GV, FV) => {
    var kV = FV(8473);
    VV.exports = function(VV, GV) {
      var FV = VV.__data__;
      return kV(GV) ? FV["string" == typeof GV ? "string" : "hash"] : FV.map
    }
  },
  8915: (VV, GV, FV) => {
    var kV = FV(8924),
      iV = FV(8801);
    VV.exports = function(VV) {
      for (var GV = iV(VV), FV = GV.length; FV--;) {
        var lV = GV[FV],
          fV = VV[lV];
        GV[FV] = [lV, fV, kV(fV)]
      }
      return GV
    }
  },
  8338: (VV, GV, FV) => {
    var kV = FV(8347),
      iV = FV(8380);
    VV.exports = function(VV, GV) {
      var FV = iV(VV, GV);
      return kV(FV) ? FV : void 0
    }
  },
  9429: (VV, GV, FV) => {
    var kV = FV(8880)(Object.getPrototypeOf, Object);
    VV.exports = kV
  },
  8239: (VV, GV, FV) => {
    var kV = FV(8235),
      iV = Object.prototype,
      lV = iV.hasOwnProperty,
      fV = iV.toString,
      KV = kV ? kV.toStringTag : void 0;
    VV.exports = function(VV) {
      var GV = lV.call(VV, KV),
        FV = VV[KV];
      try {
        VV[KV] = void 0;
        var kV = !0
      } catch (yV) {}
      var iV = fV.call(VV);
      return kV && (GV ? VV[KV] = FV : delete VV[KV]), iV
    }
  },
  8781: (VV, GV, FV) => {
    var kV = FV(8785),
      iV = FV(8792),
      lV = Object.prototype.propertyIsEnumerable,
      fV = Object.getOwnPropertySymbols,
      KV = fV ? function(VV) {
        return null == VV ? [] : (VV = Object(VV), kV(fV(VV), (function(GV) {
          return lV.call(VV, GV)
        })))
      } : iV;
    VV.exports = KV
  },
  8884: (VV, GV, FV) => {
    var kV = FV(8887),
      iV = FV(8459),
      lV = FV(8896),
      fV = FV(8903),
      KV = FV(8909),
      yV = FV(8233),
      IV = FV(8373),
      dV = "[object Map]",
      XV = "[object Promise]",
      MV = "[object Set]",
      LV = "[object WeakMap]",
      jV = "[object DataView]",
      RV = IV(kV),
      eV = IV(iV),
      gV = IV(lV),
      YV = IV(fV),
      wV = IV(KV),
      oV = yV;
    (kV && oV(new kV(new ArrayBuffer(1))) != jV || iV && oV(new iV) != dV || lV && oV(lV.resolve()) != XV || fV && oV(new fV) != MV || KV && oV(new KV) != LV) && (oV = function(VV) {
      var GV = yV(VV),
        FV = "[object Object]" == GV ? VV.constructor : void 0,
        kV = FV ? IV(FV) : "";
      if (kV) switch (kV) {
        case RV:
          return jV;
        case eV:
          return dV;
        case gV:
          return XV;
        case YV:
          return MV;
        case wV:
          return LV
      }
      return GV
    }), VV.exports = oV
  },
  8380: VV => {
    VV.exports = function(VV, GV) {
      return null == VV ? void 0 : VV[GV]
    }
  },
  8945: (VV, GV, FV) => {
    var kV = FV(8277),
      iV = FV(8642),
      lV = FV(8256),
      fV = FV(8604),
      KV = FV(8595),
      yV = FV(8504);
    VV.exports = function(VV, GV, FV) {
      for (var IV = -1, dV = (GV = kV(GV, VV)).length, XV = !1; ++IV < dV;) {
        var MV = yV(GV[IV]);
        if (!(XV = null != VV && FV(VV, MV))) break;
        VV = VV[MV]
      }
      return XV || ++IV != dV ? XV : !!(dV = null == VV ? 0 : VV.length) && KV(dV) && fV(MV, dV) && (lV(VV) || iV(VV))
    }
  },
  9203: VV => {
    var GV = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    VV.exports = function(VV) {
      return GV.test(VV)
    }
  },
  8321: (VV, GV, FV) => {
    var kV = FV(8329);
    VV.exports = function() {
      this.__data__ = kV ? kV(null) : {}, this.size = 0
    }
  },
  8389: VV => {
    VV.exports = function(VV) {
      var GV = this.has(VV) && delete this.__data__[VV];
      return this.size -= GV ? 1 : 0, GV
    }
  },
  8397: (VV, GV, FV) => {
    var kV = FV(8329),
      iV = Object.prototype.hasOwnProperty;
    VV.exports = function(VV) {
      var GV = this.__data__;
      if (kV) {
        var FV = GV[VV];
        return "__lodash_hash_undefined__" === FV ? void 0 : FV
      }
      return iV.call(GV, VV) ? GV[VV] : void 0
    }
  },
  8404: (VV, GV, FV) => {
    var kV = FV(8329),
      iV = Object.prototype.hasOwnProperty;
    VV.exports = function(VV) {
      var GV = this.__data__;
      return kV ? void 0 !== GV[VV] : iV.call(GV, VV)
    }
  },
  8409: (VV, GV, FV) => {
    var kV = FV(8329);
    VV.exports = function(VV, GV) {
      var FV = this.__data__;
      return this.size += this.has(VV) ? 0 : 1, FV[VV] = kV && void 0 === GV ? "__lodash_hash_undefined__" : GV, this
    }
  },
  8637: (VV, GV, FV) => {
    var kV = FV(8235),
      iV = FV(8642),
      lV = FV(8256),
      fV = kV ? kV.isConcatSpreadable : void 0;
    VV.exports = function(VV) {
      return lV(VV) || iV(VV) || !!(fV && VV && VV[fV])
    }
  },
  8604: VV => {
    var GV = /^(?:0|[1-9]\d*)$/;
    VV.exports = function(VV, FV) {
      var kV = typeof VV;
      return !!(FV = null == FV ? 9007199254740991 : FV) && ("number" == kV || "symbol" != kV && GV.test(VV)) && VV > -1 && VV % 1 == 0 && VV < FV
    }
  },
  8583: (VV, GV, FV) => {
    var kV = FV(8438),
      iV = FV(8592),
      lV = FV(8604),
      fV = FV(8190);
    VV.exports = function(VV, GV, FV) {
      if (!fV(FV)) return !1;
      var KV = typeof GV;
      return !!("number" == KV ? iV(FV) && lV(GV, FV.length) : "string" == KV && GV in FV) && kV(FV[GV], VV)
    }
  },
  8282: (VV, GV, FV) => {
    var kV = FV(8256),
      iV = FV(8224),
      lV = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      fV = /^\w*$/;
    VV.exports = function(VV, GV) {
      if (kV(VV)) return !1;
      var FV = typeof VV;
      return !("number" != FV && "symbol" != FV && "boolean" != FV && null != VV && !iV(VV)) || (fV.test(VV) || !lV.test(VV) || null != GV && VV in Object(GV))
    }
  },
  8473: VV => {
    VV.exports = function(VV) {
      var GV = typeof VV;
      return "string" == GV || "number" == GV || "symbol" == GV || "boolean" == GV ? "__proto__" !== VV : null === VV
    }
  },
  8360: (VV, GV, FV) => {
    var kV = FV(8365),
      iV = function() {
        var VV = /[^.]+$/.exec(kV && kV.keys && kV.keys.IE_PROTO || "");
        return VV ? "Symbol(src)_1." + VV : ""
      }();
    VV.exports = function(VV) {
      return !!iV && iV in VV
    }
  },
  8867: VV => {
    var GV = Object.prototype;
    VV.exports = function(VV) {
      var FV = VV && VV.constructor;
      return VV === ("function" == typeof FV && FV.prototype || GV)
    }
  },
  8924: (VV, GV, FV) => {
    var kV = FV(8190);
    VV.exports = function(VV) {
      return VV === VV && !kV(VV)
    }
  },
  8423: VV => {
    VV.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  8428: (VV, GV, FV) => {
    var kV = FV(8430),
      iV = Array.prototype.splice;
    VV.exports = function(VV) {
      var GV = this.__data__,
        FV = kV(GV, VV);
      return !(FV < 0) && (FV == GV.length - 1 ? GV.pop() : iV.call(GV, FV, 1), --this.size, !0)
    }
  },
  8442: (VV, GV, FV) => {
    var kV = FV(8430);
    VV.exports = function(VV) {
      var GV = this.__data__,
        FV = kV(GV, VV);
      return FV < 0 ? void 0 : GV[FV][1]
    }
  },
  8449: (VV, GV, FV) => {
    var kV = FV(8430);
    VV.exports = function(VV) {
      return kV(this.__data__, VV) > -1
    }
  },
  8454: (VV, GV, FV) => {
    var kV = FV(8430);
    VV.exports = function(VV, GV) {
      var FV = this.__data__,
        iV = kV(FV, VV);
      return iV < 0 ? (++this.size, FV.push([VV, GV])) : FV[iV][1] = GV, this
    }
  },
  8309: (VV, GV, FV) => {
    var kV = FV(8315),
      iV = FV(8415),
      lV = FV(8459);
    VV.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new kV,
        map: new(lV || iV),
        string: new kV
      }
    }
  },
  8462: (VV, GV, FV) => {
    var kV = FV(8467);
    VV.exports = function(VV) {
      var GV = kV(this, VV).delete(VV);
      return this.size -= GV ? 1 : 0, GV
    }
  },
  8478: (VV, GV, FV) => {
    var kV = FV(8467);
    VV.exports = function(VV) {
      return kV(this, VV).get(VV)
    }
  },
  8483: (VV, GV, FV) => {
    var kV = FV(8467);
    VV.exports = function(VV) {
      return kV(this, VV).has(VV)
    }
  },
  8485: (VV, GV, FV) => {
    var kV = FV(8467);
    VV.exports = function(VV, GV) {
      var FV = kV(this, VV),
        iV = FV.size;
      return FV.set(VV, GV), this.size += FV.size == iV ? 0 : 1, this
    }
  },
  8753: VV => {
    VV.exports = function(VV) {
      var GV = -1,
        FV = Array(VV.size);
      return VV.forEach((function(VV, kV) {
        FV[++GV] = [kV, VV]
      })), FV
    }
  },
  8932: VV => {
    VV.exports = function(VV, GV) {
      return function(FV) {
        return null != FV && (FV[VV] === GV && (void 0 !== GV || VV in Object(FV)))
      }
    }
  },
  8289: (VV, GV, FV) => {
    var kV = FV(8297);
    VV.exports = function(VV) {
      var GV = kV(VV, (function(VV) {
          return 500 === FV.size && FV.clear(), VV
        })),
        FV = GV.cache;
      return GV
    }
  },
  8329: (VV, GV, FV) => {
    var kV = FV(8338)(Object, "create");
    VV.exports = kV
  },
  8873: (VV, GV, FV) => {
    var kV = FV(8880)(Object.keys, Object);
    VV.exports = kV
  },
  8853: (VV, GV, FV) => {
    VV = FV.nmd(VV);
    var kV = FV(8207),
      iV = GV && !GV.nodeType && GV,
      lV = iV && VV && !VV.nodeType && VV,
      fV = lV && lV.exports === iV && kV.process,
      KV = function() {
        try {
          var VV = lV && lV.require && lV.require("util").types;
          return VV || fV && fV.binding && fV.binding("util")
        } catch (GV) {}
      }();
    VV.exports = KV
  },
  8245: VV => {
    var GV = Object.prototype.toString;
    VV.exports = function(VV) {
      return GV.call(VV)
    }
  },
  8880: VV => {
    VV.exports = function(VV, GV) {
      return function(FV) {
        return VV(GV(FV))
      }
    }
  },
  9032: (VV, GV, FV) => {
    var kV = FV(9040),
      iV = Math.max;
    VV.exports = function(VV, GV, FV) {
      return GV = iV(void 0 === GV ? VV.length - 1 : GV, 0),
        function() {
          for (var lV = arguments, fV = -1, KV = iV(lV.length - GV, 0), yV = Array(KV); ++fV < KV;) yV[fV] = lV[GV + fV];
          fV = -1;
          for (var IV = Array(GV + 1); ++fV < GV;) IV[fV] = lV[fV];
          return IV[GV] = FV(yV), kV(VV, this, IV)
        }
    }
  },
  8204: (VV, GV, FV) => {
    var kV = FV(8207),
      iV = "object" == typeof self && self && self.Object === Object && self,
      lV = kV || iV || Function("return this")();
    VV.exports = lV
  },
  8720: VV => {
    VV.exports = function(VV) {
      return this.__data__.set(VV, "__lodash_hash_undefined__"), this
    }
  },
  8725: VV => {
    VV.exports = function(VV) {
      return this.__data__.has(VV)
    }
  },
  8760: VV => {
    VV.exports = function(VV) {
      var GV = -1,
        FV = Array(VV.size);
      return VV.forEach((function(VV) {
        FV[++GV] = VV
      })), FV
    }
  },
  9048: (VV, GV, FV) => {
    var kV = FV(9050),
      iV = FV(9068)(kV);
    VV.exports = iV
  },
  9068: VV => {
    var GV = Date.now;
    VV.exports = function(VV) {
      var FV = 0,
        kV = 0;
      return function() {
        var iV = GV(),
          lV = 16 - (iV - kV);
        if (kV = iV, lV > 0) {
          if (++FV >= 800) return arguments[0]
        } else FV = 0;
        return VV.apply(void 0, arguments)
      }
    }
  },
  8685: (VV, GV, FV) => {
    var kV = FV(8415);
    VV.exports = function() {
      this.__data__ = new kV, this.size = 0
    }
  },
  8687: VV => {
    VV.exports = function(VV) {
      var GV = this.__data__,
        FV = GV.delete(VV);
      return this.size = GV.size, FV
    }
  },
  8692: VV => {
    VV.exports = function(VV) {
      return this.__data__.get(VV)
    }
  },
  8695: VV => {
    VV.exports = function(VV) {
      return this.__data__.has(VV)
    }
  },
  8697: (VV, GV, FV) => {
    var kV = FV(8415),
      iV = FV(8459),
      lV = FV(8306);
    VV.exports = function(VV, GV) {
      var FV = this.__data__;
      if (FV instanceof kV) {
        var fV = FV.__data__;
        if (!iV || fV.length < 199) return fV.push([VV, GV]), this.size = ++FV.size, this;
        FV = this.__data__ = new lV(fV)
      }
      return FV.set(VV, GV), this.size = FV.size, this
    }
  },
  9139: VV => {
    VV.exports = function(VV, GV, FV) {
      for (var kV = FV - 1, iV = VV.length; ++kV < iV;)
        if (VV[kV] === GV) return kV;
      return -1
    }
  },
  9206: (VV, GV, FV) => {
    var kV = FV(9214),
      iV = FV(9203),
      lV = FV(9219);
    VV.exports = function(VV) {
      return iV(VV) ? lV(VV) : kV(VV)
    }
  },
  8285: (VV, GV, FV) => {
    var kV = FV(8289),
      iV = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      lV = /\\(\\)?/g,
      fV = kV((function(VV) {
        var GV = [];
        return 46 === VV.charCodeAt(0) && GV.push(""), VV.replace(iV, (function(VV, FV, kV, iV) {
          GV.push(kV ? iV.replace(lV, "$1") : FV || VV)
        })), GV
      }));
    VV.exports = fV
  },
  8504: (VV, GV, FV) => {
    var kV = FV(8224);
    VV.exports = function(VV) {
      if ("string" == typeof VV || kV(VV)) return VV;
      var GV = VV + "";
      return "0" == GV && 1 / VV == -1 / 0 ? "-0" : GV
    }
  },
  8373: VV => {
    var GV = Function.prototype.toString;
    VV.exports = function(VV) {
      if (null != VV) {
        try {
          return GV.call(VV)
        } catch (FV) {}
        try {
          return VV + ""
        } catch (FV) {}
      }
      return ""
    }
  },
  8221: VV => {
    var GV = /\s/;
    VV.exports = function(VV) {
      for (var FV = VV.length; FV-- && GV.test(VV.charAt(FV)););
      return FV
    }
  },
  9219: VV => {
    var GV = "\\ud800-\\udfff",
      FV = "[" + GV + "]",
      kV = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      iV = "\\ud83c[\\udffb-\\udfff]",
      lV = "[^" + GV + "]",
      fV = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      KV = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      yV = "(?:" + kV + "|" + iV + ")" + "?",
      IV = "[\\ufe0e\\ufe0f]?",
      dV = IV + yV + ("(?:\\u200d(?:" + [lV, fV, KV].join("|") + ")" + IV + yV + ")*"),
      XV = "(?:" + [lV + kV + "?", kV, fV, KV, FV].join("|") + ")",
      MV = RegExp(iV + "(?=" + iV + ")|" + XV + dV, "g");
    VV.exports = function(VV) {
      return VV.match(MV) || []
    }
  },
  9058: VV => {
    VV.exports = function(VV) {
      return function() {
        return VV
      }
    }
  },
  8183: (VV, GV, FV) => {
    var kV = FV(8190),
      iV = FV(8197),
      lV = FV(8212),
      fV = Math.max,
      KV = Math.min;
    VV.exports = function(VV, GV, FV) {
      var yV, IV, dV, XV, MV, LV, jV = 0,
        RV = !1,
        eV = !1,
        gV = !0;
      if ("function" != typeof VV) throw new TypeError("Expected a function");

      function YV(GV) {
        var FV = yV,
          kV = IV;
        return yV = IV = void 0, jV = GV, XV = VV.apply(kV, FV)
      }

      function wV(VV) {
        var FV = VV - LV;
        return void 0 === LV || FV >= GV || FV < 0 || eV && VV - jV >= dV
      }

      function oV() {
        var VV = iV();
        if (wV(VV)) return OV(VV);
        MV = setTimeout(oV, function(VV) {
          var FV = GV - (VV - LV);
          return eV ? KV(FV, dV - (VV - jV)) : FV
        }(VV))
      }

      function OV(VV) {
        return MV = void 0, gV && yV ? YV(VV) : (yV = IV = void 0, XV)
      }

      function tV() {
        var VV = iV(),
          FV = wV(VV);
        if (yV = arguments, IV = this, LV = VV, FV) {
          if (void 0 === MV) return function(VV) {
            return jV = VV, MV = setTimeout(oV, GV), RV ? YV(VV) : XV
          }(LV);
          if (eV) return clearTimeout(MV), MV = setTimeout(oV, GV), YV(LV)
        }
        return void 0 === MV && (MV = setTimeout(oV, GV)), XV
      }
      return GV = lV(GV) || 0, kV(FV) && (RV = !!FV.leading, dV = (eV = "maxWait" in FV) ? fV(lV(FV.maxWait) || 0, GV) : dV, gV = "trailing" in FV ? !!FV.trailing : gV), tV.cancel = function() {
        void 0 !== MV && clearTimeout(MV), jV = 0, yV = LV = IV = MV = void 0
      }, tV.flush = function() {
        return void 0 === MV ? XV : OV(iV())
      }, tV
    }
  },
  8438: VV => {
    VV.exports = function(VV, GV) {
      return VV === GV || VV !== VV && GV !== GV
    }
  },
  9395: (VV, GV, FV) => {
    var kV = FV(9398),
      iV = FV(9400),
      lV = FV(8662),
      fV = FV(8256),
      KV = FV(8583);
    VV.exports = function(VV, GV, FV) {
      var yV = fV(VV) ? kV : iV;
      return FV && KV(VV, GV, FV) && (GV = void 0), yV(VV, lV(GV, 3))
    }
  },
  9470: (VV, GV, FV) => {
    var kV = FV(9475)(FV(9480));
    VV.exports = kV
  },
  9480: (VV, GV, FV) => {
    var kV = FV(9130),
      iV = FV(8662),
      lV = FV(9488),
      fV = Math.max;
    VV.exports = function(VV, GV, FV) {
      var KV = null == VV ? 0 : VV.length;
      if (!KV) return -1;
      var yV = null == FV ? 0 : lV(FV);
      return yV < 0 && (yV = fV(KV + yV, 0)), kV(VV, iV(GV, 3), yV)
    }
  },
  9310: (VV, GV, FV) => {
    var kV = FV(8623),
      iV = FV(9317);
    VV.exports = function(VV, GV) {
      return kV(iV(VV, GV), 1)
    }
  },
  8269: (VV, GV, FV) => {
    var kV = FV(8272);
    VV.exports = function(VV, GV, FV) {
      var iV = null == VV ? void 0 : kV(VV, GV);
      return void 0 === iV ? FV : iV
    }
  },
  8938: (VV, GV, FV) => {
    var kV = FV(8943),
      iV = FV(8945);
    VV.exports = function(VV, GV) {
      return null != VV && iV(VV, GV, kV)
    }
  },
  8948: VV => {
    VV.exports = function(VV) {
      return VV
    }
  },
  8642: (VV, GV, FV) => {
    var kV = FV(8649),
      iV = FV(8249),
      lV = Object.prototype,
      fV = lV.hasOwnProperty,
      KV = lV.propertyIsEnumerable,
      yV = kV(function() {
        return arguments
      }()) ? kV : function(VV) {
        return iV(VV) && fV.call(VV, "callee") && !KV.call(VV, "callee")
      };
    VV.exports = yV
  },
  8256: VV => {
    var GV = Array.isArray;
    VV.exports = GV
  },
  8592: (VV, GV, FV) => {
    var kV = FV(8353),
      iV = FV(8595);
    VV.exports = function(VV) {
      return null != VV && iV(VV.length) && !kV(VV)
    }
  },
  9434: (VV, GV, FV) => {
    var kV = FV(8233),
      iV = FV(8249);
    VV.exports = function(VV) {
      return !0 === VV || !1 === VV || iV(VV) && "[object Boolean]" == kV(VV)
    }
  },
  8822: (VV, GV, FV) => {
    VV = FV.nmd(VV);
    var kV = FV(8204),
      iV = FV(8829),
      lV = GV && !GV.nodeType && GV,
      fV = lV && VV && !VV.nodeType && VV,
      KV = fV && fV.exports === lV ? kV.oX : void 0,
      yV = (KV ? KV.isBuffer : void 0) || iV;
    VV.exports = yV
  },
  9325: (VV, GV, FV) => {
    var kV = FV(8703);
    VV.exports = function(VV, GV) {
      return kV(VV, GV)
    }
  },
  8353: (VV, GV, FV) => {
    var kV = FV(8233),
      iV = FV(8190);
    VV.exports = function(VV) {
      if (!iV(VV)) return !1;
      var GV = kV(VV);
      return "[object Function]" == GV || "[object GeneratorFunction]" == GV || "[object AsyncFunction]" == GV || "[object Proxy]" == GV
    }
  },
  8595: VV => {
    VV.exports = function(VV) {
      return "number" == typeof VV && VV > -1 && VV % 1 == 0 && VV <= 9007199254740991
    }
  },
  8259: (VV, GV, FV) => {
    var kV = FV(8261);
    VV.exports = function(VV) {
      return kV(VV) && VV != +VV
    }
  },
  8512: VV => {
    VV.exports = function(VV) {
      return null == VV
    }
  },
  8261: (VV, GV, FV) => {
    var kV = FV(8233),
      iV = FV(8249);
    VV.exports = function(VV) {
      return "number" == typeof VV || iV(VV) && "[object Number]" == kV(VV)
    }
  },
  8190: VV => {
    VV.exports = function(VV) {
      var GV = typeof VV;
      return null != VV && ("object" == GV || "function" == GV)
    }
  },
  8249: VV => {
    VV.exports = function(VV) {
      return null != VV && "object" == typeof VV
    }
  },
  9427: (VV, GV, FV) => {
    var kV = FV(8233),
      iV = FV(9429),
      lV = FV(8249),
      fV = Function.prototype,
      KV = Object.prototype,
      yV = fV.toString,
      IV = KV.hasOwnProperty,
      dV = yV.call(Object);
    VV.exports = function(VV) {
      if (!lV(VV) || "[object Object]" != kV(VV)) return !1;
      var GV = iV(VV);
      if (null === GV) return !0;
      var FV = IV.call(GV, "constructor") && GV.constructor;
      return "function" == typeof FV && FV instanceof FV && yV.call(FV) == dV
    }
  },
  8254: (VV, GV, FV) => {
    var kV = FV(8233),
      iV = FV(8256),
      lV = FV(8249);
    VV.exports = function(VV) {
      return "string" == typeof VV || !iV(VV) && lV(VV) && "[object String]" == kV(VV)
    }
  },
  8224: (VV, GV, FV) => {
    var kV = FV(8233),
      iV = FV(8249);
    VV.exports = function(VV) {
      return "symbol" == typeof VV || iV(VV) && "[object Symbol]" == kV(VV)
    }
  },
  8838: (VV, GV, FV) => {
    var kV = FV(8840),
      iV = FV(8845),
      lV = FV(8853),
      fV = lV && lV.isTypedArray,
      KV = fV ? iV(fV) : kV;
    VV.exports = KV
  },
  8801: (VV, GV, FV) => {
    var kV = FV(8810),
      iV = FV(8859),
      lV = FV(8592);
    VV.exports = function(VV) {
      return lV(VV) ? kV(VV) : iV(VV)
    }
  },
  9415: VV => {
    VV.exports = function(VV) {
      var GV = null == VV ? 0 : VV.length;
      return GV ? VV[GV - 1] : void 0
    }
  },
  9317: (VV, GV, FV) => {
    var kV = FV(8501),
      iV = FV(8662),
      lV = FV(8969),
      fV = FV(8256);
    VV.exports = function(VV, GV) {
      return (fV(VV) ? kV : lV)(VV, iV(GV, 3))
    }
  },
  9380: (VV, GV, FV) => {
    var kV = FV(9386),
      iV = FV(8981),
      lV = FV(8662);
    VV.exports = function(VV, GV) {
      var FV = {};
      return GV = lV(GV, 3), iV(VV, (function(VV, iV, lV) {
        kV(FV, iV, GV(VV, iV, lV))
      })), FV
    }
  },
  9284: (VV, GV, FV) => {
    var kV = FV(9286),
      iV = FV(9295),
      lV = FV(8948);
    VV.exports = function(VV) {
      return VV && VV.length ? kV(VV, lV, iV) : void 0
    }
  },
  8297: (VV, GV, FV) => {
    var kV = FV(8306);

    function iV(VV, GV) {
      if ("function" != typeof VV || null != GV && "function" != typeof GV) throw new TypeError("Expected a function");
      var FV = function() {
        var kV = arguments,
          iV = GV ? GV.apply(this, kV) : kV[0],
          lV = FV.cache;
        if (lV.has(iV)) return lV.get(iV);
        var fV = VV.apply(this, kV);
        return FV.cache = lV.set(iV, fV) || lV, fV
      };
      return FV.cache = new(iV.Cache || kV), FV
    }
    iV.Cache = kV, VV.exports = iV
  },
  9303: (VV, GV, FV) => {
    var kV = FV(9286),
      iV = FV(9308),
      lV = FV(8948);
    VV.exports = function(VV) {
      return VV && VV.length ? kV(VV, lV, iV) : void 0
    }
  },
  9160: VV => {
    VV.exports = function() {}
  },
  8197: (VV, GV, FV) => {
    var kV = FV(8204);
    VV.exports = function() {
      return kV.Date.now()
    }
  },
  8951: (VV, GV, FV) => {
    var kV = FV(8958),
      iV = FV(8961),
      lV = FV(8282),
      fV = FV(8504);
    VV.exports = function(VV) {
      return lV(VV) ? kV(fV(VV)) : iV(VV)
    }
  },
  8573: (VV, GV, FV) => {
    var kV = FV(8575)();
    VV.exports = kV
  },
  9450: (VV, GV, FV) => {
    var kV = FV(8730),
      iV = FV(8662),
      lV = FV(9458),
      fV = FV(8256),
      KV = FV(8583);
    VV.exports = function(VV, GV, FV) {
      var yV = fV(VV) ? kV : lV;
      return FV && KV(VV, GV, FV) && (GV = void 0), yV(VV, iV(GV, 3))
    }
  },
  8618: (VV, GV, FV) => {
    var kV = FV(8623),
      iV = FV(8654),
      lV = FV(9026),
      fV = FV(8583),
      KV = lV((function(VV, GV) {
        if (null == VV) return [];
        var FV = GV.length;
        return FV > 1 && fV(VV, GV[0], GV[1]) ? GV = [] : FV > 2 && fV(GV[0], GV[1], GV[2]) && (GV = [GV[0]]), iV(VV, kV(GV, 1), [])
      }));
    VV.exports = KV
  },
  8792: VV => {
    VV.exports = function() {
      return []
    }
  },
  8829: VV => {
    VV.exports = function() {
      return !1
    }
  },
  8174: (VV, GV, FV) => {
    var kV = FV(8183),
      iV = FV(8190);
    VV.exports = function(VV, GV, FV) {
      var lV = !0,
        fV = !0;
      if ("function" != typeof VV) throw new TypeError("Expected a function");
      return iV(FV) && (lV = "leading" in FV ? !!FV.leading : lV, fV = "trailing" in FV ? !!FV.trailing : fV), kV(VV, GV, {
        leading: lV,
        maxWait: GV,
        trailing: fV
      })
    }
  },
  8610: (VV, GV, FV) => {
    var kV = FV(8212),
      iV = 1 / 0;
    VV.exports = function(VV) {
      return VV ? (VV = kV(VV)) === iV || VV === -1 / 0 ? 17976931348623157e292 * (VV < 0 ? -1 : 1) : VV === VV ? VV : 0 : 0 === VV ? VV : 0
    }
  },
  9488: (VV, GV, FV) => {
    var kV = FV(8610);
    VV.exports = function(VV) {
      var GV = kV(VV),
        FV = GV % 1;
      return GV === GV ? FV ? GV - FV : GV : 0
    }
  },
  8212: (VV, GV, FV) => {
    var kV = FV(8215),
      iV = FV(8190),
      lV = FV(8224),
      fV = /^[-+]0x[0-9a-f]+$/i,
      KV = /^0b[01]+$/i,
      yV = /^0o[0-7]+$/i,
      IV = parseInt;
    VV.exports = function(VV) {
      if ("number" == typeof VV) return VV;
      if (lV(VV)) return NaN;
      if (iV(VV)) {
        var GV = "function" == typeof VV.valueOf ? VV.valueOf() : VV;
        VV = iV(GV) ? GV + "" : GV
      }
      if ("string" != typeof VV) return 0 === VV ? VV : +VV;
      VV = kV(VV);
      var FV = KV.test(VV);
      return FV || yV.test(VV) ? IV(VV.slice(2), FV ? 2 : 8) : fV.test(VV) ? NaN : +VV
    }
  },
  8491: (VV, GV, FV) => {
    var kV = FV(8497);
    VV.exports = function(VV) {
      return null == VV ? "" : kV(VV)
    }
  },
  9108: (VV, GV, FV) => {
    var kV = FV(8662),
      iV = FV(9114);
    VV.exports = function(VV, GV) {
      return VV && VV.length ? iV(VV, kV(GV, 2)) : []
    }
  },
  9178: (VV, GV, FV) => {
    var kV = FV(9187)("toUpperCase");
    VV.exports = kV
  },
  8082: (VV, GV, FV) => {
    var kV = FV(8090);

    function iV() {}

    function lV() {}
    lV.resetWarningCache = iV, VV.exports = function() {
      function VV(VV, GV, FV, iV, lV, fV) {
        if (fV !== kV) {
          var KV = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw KV.name = "Invariant Violation", KV
        }
      }

      function GV() {
        return VV
      }
      VV.isRequired = VV;
      var FV = {
        array: VV,
        bigint: VV,
        bool: VV,
        func: VV,
        number: VV,
        object: VV,
        string: VV,
        symbol: VV,
        any: VV,
        arrayOf: GV,
        element: VV,
        elementType: VV,
        instanceOf: GV,
        node: VV,
        objectOf: GV,
        oneOf: GV,
        oneOfType: GV,
        shape: GV,
        exact: GV,
        checkPropTypes: lV,
        resetWarningCache: iV
      };
      return FV.PropTypes = FV, FV
    }
  },
  8078: (VV, GV, FV) => {
    VV.exports = FV(8082)()
  },
  8090: VV => {
    VV.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9248: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => EG
    });
    var kV = FV(76),
      iV = FV(8078),
      lV = FV.n(iV);
    const {
      getOwnPropertyNames: fV,
      getOwnPropertySymbols: KV
    } = Object, {
      hasOwnProperty: yV
    } = Object.prototype;

    function IV(VV, GV) {
      return function(FV, kV, iV) {
        return VV(FV, kV, iV) && GV(FV, kV, iV)
      }
    }

    function dV(VV) {
      return function(GV, FV, kV) {
        if (!GV || !FV || "object" !== typeof GV || "object" !== typeof FV) return VV(GV, FV, kV);
        const {
          cache: iV
        } = kV, lV = iV.get(GV), fV = iV.get(FV);
        if (lV && fV) return lV === FV && fV === GV;
        iV.set(GV, FV), iV.set(FV, GV);
        const KV = VV(GV, FV, kV);
        return iV.delete(GV), iV.delete(FV), KV
      }
    }

    function XV(VV) {
      return fV(VV).concat(KV(VV))
    }
    const MV = Object.hasOwn || ((VV, GV) => yV.call(VV, GV));

    function LV(VV, GV) {
      return VV === GV || !VV && !GV && VV !== VV && GV !== GV
    }
    const {
      getOwnPropertyDescriptor: jV,
      keys: RV
    } = Object;

    function eV(VV, GV) {
      return VV.byteLength === GV.byteLength && BV(new Uint8Array(VV), new Uint8Array(GV))
    }

    function gV(VV, GV, FV) {
      let kV = VV.length;
      if (GV.length !== kV) return !1;
      for (; kV-- > 0;)
        if (!FV.equals(VV[kV], GV[kV], kV, kV, VV, GV, FV)) return !1;
      return !0
    }

    function YV(VV, GV) {
      return VV.byteLength === GV.byteLength && BV(new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength), new Uint8Array(GV.buffer, GV.byteOffset, GV.byteLength))
    }

    function wV(VV, GV) {
      return LV(VV.getTime(), GV.getTime())
    }

    function oV(VV, GV) {
      return VV.name === GV.name && VV.message === GV.message && VV.cause === GV.cause && VV.stack === GV.stack
    }

    function OV(VV, GV) {
      return VV === GV
    }

    function tV(VV, GV, FV) {
      const kV = VV.size;
      if (kV !== GV.size) return !1;
      if (!kV) return !0;
      const iV = new Array(kV),
        lV = VV.entries();
      let fV, KV, yV = 0;
      for (;
        (fV = lV.next()) && !fV.done;) {
        const kV = GV.entries();
        let lV = !1,
          IV = 0;
        for (;
          (KV = kV.next()) && !KV.done;) {
          if (iV[IV]) {
            IV++;
            continue
          }
          const kV = fV.value,
            dV = KV.value;
          if (FV.equals(kV[0], dV[0], yV, IV, VV, GV, FV) && FV.equals(kV[1], dV[1], kV[0], dV[0], VV, GV, FV)) {
            lV = iV[IV] = !0;
            break
          }
          IV++
        }
        if (!lV) return !1;
        yV++
      }
      return !0
    }
    const qV = LV;

    function AV(VV, GV, FV) {
      const kV = RV(VV);
      let iV = kV.length;
      if (RV(GV).length !== iV) return !1;
      for (; iV-- > 0;)
        if (!DV(VV, GV, FV, kV[iV])) return !1;
      return !0
    }

    function TV(VV, GV, FV) {
      const kV = XV(VV);
      let iV, lV, fV, KV = kV.length;
      if (XV(GV).length !== KV) return !1;
      for (; KV-- > 0;) {
        if (iV = kV[KV], !DV(VV, GV, FV, iV)) return !1;
        if (lV = jV(VV, iV), fV = jV(GV, iV), (lV || fV) && (!lV || !fV || lV.configurable !== fV.configurable || lV.enumerable !== fV.enumerable || lV.writable !== fV.writable)) return !1
      }
      return !0
    }

    function cV(VV, GV) {
      return LV(VV.valueOf(), GV.valueOf())
    }

    function pV(VV, GV) {
      return VV.source === GV.source && VV.flags === GV.flags
    }

    function aV(VV, GV, FV) {
      const kV = VV.size;
      if (kV !== GV.size) return !1;
      if (!kV) return !0;
      const iV = new Array(kV),
        lV = VV.values();
      let fV, KV;
      for (;
        (fV = lV.next()) && !fV.done;) {
        const kV = GV.values();
        let lV = !1,
          yV = 0;
        for (;
          (KV = kV.next()) && !KV.done;) {
          if (!iV[yV] && FV.equals(fV.value, KV.value, fV.value, KV.value, VV, GV, FV)) {
            lV = iV[yV] = !0;
            break
          }
          yV++
        }
        if (!lV) return !1
      }
      return !0
    }

    function BV(VV, GV) {
      let FV = VV.byteLength;
      if (GV.byteLength !== FV || VV.byteOffset !== GV.byteOffset) return !1;
      for (; FV-- > 0;)
        if (VV[FV] !== GV[FV]) return !1;
      return !0
    }

    function mV(VV, GV) {
      return VV.hostname === GV.hostname && VV.pathname === GV.pathname && VV.protocol === GV.protocol && VV.port === GV.port && VV.hash === GV.hash && VV.username === GV.username && VV.password === GV.password
    }

    function DV(VV, GV, FV, kV) {
      return !("_owner" !== kV && "__o" !== kV && "__v" !== kV || !VV.$$typeof && !GV.$$typeof) || MV(GV, kV) && FV.equals(VV[kV], GV[kV], kV, kV, VV, GV, FV)
    }
    const CV = {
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
      UV = Object.prototype.toString;

    function JV(VV) {
      let {
        areArrayBuffersEqual: GV,
        areArraysEqual: FV,
        areDataViewsEqual: kV,
        areDatesEqual: iV,
        areErrorsEqual: lV,
        areFunctionsEqual: fV,
        areMapsEqual: KV,
        areNumbersEqual: yV,
        areObjectsEqual: IV,
        arePrimitiveWrappersEqual: dV,
        areRegExpsEqual: XV,
        areSetsEqual: MV,
        areTypedArraysEqual: LV,
        areUrlsEqual: jV,
        unknownTagComparators: RV
      } = VV;
      return function(VV, eV, gV) {
        if (VV === eV) return !0;
        if (null == VV || null == eV) return !1;
        const YV = typeof VV;
        if (YV !== typeof eV) return !1;
        if ("object" !== YV) return "number" === YV ? yV(VV, eV, gV) : "function" === YV && fV(VV, eV, gV);
        const wV = VV.constructor;
        if (wV !== eV.constructor) return !1;
        if (wV === Object) return IV(VV, eV, gV);
        if (Array.isArray(VV)) return FV(VV, eV, gV);
        if (wV === Date) return iV(VV, eV, gV);
        if (wV === RegExp) return XV(VV, eV, gV);
        if (wV === Map) return KV(VV, eV, gV);
        if (wV === Set) return MV(VV, eV, gV);
        const oV = UV.call(VV);
        if ("[object Date]" === oV) return iV(VV, eV, gV);
        if ("[object RegExp]" === oV) return XV(VV, eV, gV);
        if ("[object Map]" === oV) return KV(VV, eV, gV);
        if ("[object Set]" === oV) return MV(VV, eV, gV);
        if ("[object Object]" === oV) return "function" !== typeof VV.then && "function" !== typeof eV.then && IV(VV, eV, gV);
        if ("[object URL]" === oV) return jV(VV, eV, gV);
        if ("[object Error]" === oV) return lV(VV, eV, gV);
        if ("[object Arguments]" === oV) return IV(VV, eV, gV);
        if (CV[oV]) return LV(VV, eV, gV);
        if ("[object ArrayBuffer]" === oV) return GV(VV, eV, gV);
        if ("[object DataView]" === oV) return kV(VV, eV, gV);
        if ("[object Boolean]" === oV || "[object Number]" === oV || "[object String]" === oV) return dV(VV, eV, gV);
        if (RV) {
          let GV = RV[oV];
          if (!GV) {
            const FV = null != (OV = VV) ? OV[Symbol.toStringTag] : void 0;
            FV && (GV = RV[FV])
          }
          if (GV) return GV(VV, eV, gV)
        }
        var OV;
        return !1
      }
    }
    const EV = uV();
    uV({
      strict: !0
    }), uV({
      circular: !0
    }), uV({
      circular: !0,
      strict: !0
    }), uV({
      createInternalComparator: () => LV
    }), uV({
      strict: !0,
      createInternalComparator: () => LV
    }), uV({
      circular: !0,
      createInternalComparator: () => LV
    }), uV({
      circular: !0,
      createInternalComparator: () => LV,
      strict: !0
    });

    function uV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: GV = !1,
        createInternalComparator: FV,
        createState: kV,
        strict: iV = !1
      } = VV, lV = function(VV) {
        let {
          circular: GV,
          createCustomConfig: FV,
          strict: kV
        } = VV, iV = {
          areArrayBuffersEqual: eV,
          areArraysEqual: kV ? TV : gV,
          areDataViewsEqual: YV,
          areDatesEqual: wV,
          areErrorsEqual: oV,
          areFunctionsEqual: OV,
          areMapsEqual: kV ? IV(tV, TV) : tV,
          areNumbersEqual: qV,
          areObjectsEqual: kV ? TV : AV,
          arePrimitiveWrappersEqual: cV,
          areRegExpsEqual: pV,
          areSetsEqual: kV ? IV(aV, TV) : aV,
          areTypedArraysEqual: kV ? IV(BV, TV) : BV,
          areUrlsEqual: mV,
          unknownTagComparators: void 0
        };
        if (FV && (iV = Object.assign({}, iV, FV(iV))), GV) {
          const VV = dV(iV.areArraysEqual),
            GV = dV(iV.areMapsEqual),
            FV = dV(iV.areObjectsEqual),
            kV = dV(iV.areSetsEqual);
          iV = Object.assign({}, iV, {
            areArraysEqual: VV,
            areMapsEqual: GV,
            areObjectsEqual: FV,
            areSetsEqual: kV
          })
        }
        return iV
      }(VV), fV = JV(lV);
      var KV;
      return function(VV) {
        let {
          circular: GV,
          comparator: FV,
          createState: kV,
          equals: iV,
          strict: lV
        } = VV;
        if (kV) return function(VV, fV) {
          const {
            cache: KV = (GV ? new WeakMap : void 0),
            meta: yV
          } = kV();
          return FV(VV, fV, {
            cache: KV,
            equals: iV,
            meta: yV,
            strict: lV
          })
        };
        if (GV) return function(VV, GV) {
          return FV(VV, GV, {
            cache: new WeakMap,
            equals: iV,
            meta: void 0,
            strict: lV
          })
        };
        const fV = {
          cache: void 0,
          equals: iV,
          meta: void 0,
          strict: lV
        };
        return function(VV, GV) {
          return FV(VV, GV, fV)
        }
      }({
        circular: GV,
        comparator: fV,
        createState: kV,
        equals: FV ? FV(fV) : (KV = fV, function(VV, GV, FV, kV, iV, lV, fV) {
          return KV(VV, GV, fV)
        }),
        strict: iV
      })
    }

    function rV(VV) {
      var GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        FV = -1;
      requestAnimationFrame((function kV(iV) {
        FV < 0 && (FV = iV), iV - FV > GV ? (VV(iV), FV = -1) : function(VV) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(VV)
        }(kV)
      }))
    }

    function ZV(VV) {
      return ZV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, ZV(VV)
    }

    function WV(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || function(VV, GV) {
        if (!VV) return;
        if ("string" === typeof VV) return vV(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === FV && VV.constructor && (FV = VV.constructor.name);
        if ("Map" === FV || "Set" === FV) return Array.from(VV);
        if ("Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV)) return vV(VV, GV)
      }(VV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function vV(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }

    function SV() {
      var VV = function() {
          return null
        },
        GV = !1,
        FV = function FV(kV) {
          if (!GV) {
            if (Array.isArray(kV)) {
              if (!kV.length) return;
              var iV = WV(kV),
                lV = iV[0],
                fV = iV.slice(1);
              return "number" === typeof lV ? void rV(FV.bind(null, fV), lV) : (FV(lV), void rV(FV.bind(null, fV)))
            }
            "object" === ZV(kV) && VV(kV), "function" === typeof kV && kV()
          }
        };
      return {
        stop: function() {
          GV = !0
        },
        start: function(VV) {
          GV = !1, FV(VV)
        },
        subscribe: function(GV) {
          return VV = GV,
            function() {
              VV = function() {
                return null
              }
            }
        }
      }
    }

    function PV(VV) {
      return PV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, PV(VV)
    }

    function HV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function nV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? HV(Object(FV), !0).forEach((function(GV) {
          xV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : HV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function xV(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" !== PV(VV) || null === VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" !== PV(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" === PV(GV) ? GV : String(GV)
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }
    var sV = function(VV) {
        return VV
      },
      NV = function(VV, GV) {
        return Object.keys(GV).reduce((function(FV, kV) {
          return nV(nV({}, FV), {}, xV({}, kV, VV(kV, GV[kV])))
        }), {})
      },
      zV = function(VV, GV, FV) {
        return VV.map((function(VV) {
          return "".concat((kV = VV, kV.replace(/([A-Z])/g, (function(VV) {
            return "-".concat(VV.toLowerCase())
          }))), " ").concat(GV, "ms ").concat(FV);
          var kV
        })).join(",")
      };

    function bV(VV, GV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, GV) {
        var FV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != FV) {
          var kV, iV, lV, fV, KV = [],
            yV = !0,
            IV = !1;
          try {
            if (lV = (FV = FV.call(VV)).next, 0 === GV) {
              if (Object(FV) !== FV) return;
              yV = !1
            } else
              for (; !(yV = (kV = lV.call(FV)).done) && (KV.push(kV.value), KV.length !== GV); yV = !0);
          } catch (VV) {
            IV = !0, iV = VV
          } finally {
            try {
              if (!yV && null != FV.return && (fV = FV.return(), Object(fV) !== fV)) return
            } finally {
              if (IV) throw iV
            }
          }
          return KV
        }
      }(VV, GV) || QV(VV, GV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hV(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return VG(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || QV(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function QV(VV, GV) {
      if (VV) {
        if ("string" === typeof VV) return VG(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        return "Object" === FV && VV.constructor && (FV = VV.constructor.name), "Map" === FV || "Set" === FV ? Array.from(VV) : "Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV) ? VG(VV, GV) : void 0
      }
    }

    function VG(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }
    var GG = 1e-4,
      FG = function(VV, GV) {
        return [0, 3 * VV, 3 * GV - 6 * VV, 3 * VV - 3 * GV + 1]
      },
      kG = function(VV, GV) {
        return VV.map((function(VV, FV) {
          return VV * Math.pow(GV, FV)
        })).reduce((function(VV, GV) {
          return VV + GV
        }))
      },
      iG = function(VV, GV) {
        return function(FV) {
          var kV = FG(VV, GV);
          return kG(kV, FV)
        }
      },
      lG = function() {
        for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
        var kV = GV[0],
          iV = GV[1],
          lV = GV[2],
          fV = GV[3];
        if (1 === GV.length) switch (GV[0]) {
          case "linear":
            kV = 0, iV = 0, lV = 1, fV = 1;
            break;
          case "ease":
            kV = .25, iV = .1, lV = .25, fV = 1;
            break;
          case "ease-in":
            kV = .42, iV = 0, lV = 1, fV = 1;
            break;
          case "ease-out":
            kV = .42, iV = 0, lV = .58, fV = 1;
            break;
          case "ease-in-out":
            kV = 0, iV = 0, lV = .58, fV = 1;
            break;
          default:
            var KV = GV[0].split("(");
            if ("cubic-bezier" === KV[0] && 4 === KV[1].split(")")[0].split(",").length) {
              var yV = bV(KV[1].split(")")[0].split(",").map((function(VV) {
                return parseFloat(VV)
              })), 4);
              kV = yV[0], iV = yV[1], lV = yV[2], fV = yV[3]
            }
        } [kV, lV, iV, fV].every((function(VV) {
          return "number" === typeof VV && VV >= 0 && VV <= 1
        }));
        var IV, dV, XV = iG(kV, lV),
          MV = iG(iV, fV),
          LV = (IV = kV, dV = lV, function(VV) {
            var GV = FG(IV, dV),
              FV = [].concat(hV(GV.map((function(VV, GV) {
                return VV * GV
              })).slice(1)), [0]);
            return kG(FV, VV)
          }),
          jV = function(VV) {
            for (var GV, FV = VV > 1 ? 1 : VV, kV = FV, iV = 0; iV < 8; ++iV) {
              var lV = XV(kV) - FV,
                fV = LV(kV);
              if (Math.abs(lV - FV) < GG || fV < GG) return MV(kV);
              kV = (GV = kV - lV / fV) > 1 ? 1 : GV < 0 ? 0 : GV
            }
            return MV(kV)
          };
        return jV.isStepper = !1, jV
      },
      fG = function() {
        for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
        var kV = GV[0];
        if ("string" === typeof kV) switch (kV) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return lG(kV);
          case "spring":
            return function() {
              var VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                GV = VV.stiff,
                FV = void 0 === GV ? 100 : GV,
                kV = VV.damping,
                iV = void 0 === kV ? 8 : kV,
                lV = VV.dt,
                fV = void 0 === lV ? 17 : lV,
                KV = function(VV, GV, kV) {
                  var lV = kV + (-(VV - GV) * FV - kV * iV) * fV / 1e3,
                    KV = kV * fV / 1e3 + VV;
                  return Math.abs(KV - GV) < GG && Math.abs(lV) < GG ? [GV, 0] : [KV, lV]
                };
              return KV.isStepper = !0, KV.dt = fV, KV
            }();
          default:
            if ("cubic-bezier" === kV.split("(")[0]) return lG(kV)
        }
        return "function" === typeof kV ? kV : null
      };

    function KG(VV) {
      return KG = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, KG(VV)
    }

    function yG(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return jG(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || LG(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function IG(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function dG(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? IG(Object(FV), !0).forEach((function(GV) {
          XG(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : IG(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function XG(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" !== KG(VV) || null === VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" !== KG(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" === KG(GV) ? GV : String(GV)
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function MG(VV, GV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, GV) {
        var FV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != FV) {
          var kV, iV, lV, fV, KV = [],
            yV = !0,
            IV = !1;
          try {
            if (lV = (FV = FV.call(VV)).next, 0 === GV) {
              if (Object(FV) !== FV) return;
              yV = !1
            } else
              for (; !(yV = (kV = lV.call(FV)).done) && (KV.push(kV.value), KV.length !== GV); yV = !0);
          } catch (VV) {
            IV = !0, iV = VV
          } finally {
            try {
              if (!yV && null != FV.return && (fV = FV.return(), Object(fV) !== fV)) return
            } finally {
              if (IV) throw iV
            }
          }
          return KV
        }
      }(VV, GV) || LG(VV, GV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function LG(VV, GV) {
      if (VV) {
        if ("string" === typeof VV) return jG(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        return "Object" === FV && VV.constructor && (FV = VV.constructor.name), "Map" === FV || "Set" === FV ? Array.from(VV) : "Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV) ? jG(VV, GV) : void 0
      }
    }

    function jG(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }
    var RG = function(VV, GV, FV) {
        return VV + (GV - VV) * FV
      },
      eG = function(VV) {
        return VV.from !== VV.to
      },
      gG = function VV(GV, FV, kV) {
        var iV = NV((function(VV, FV) {
          if (eG(FV)) {
            var kV = MG(GV(FV.from, FV.to, FV.eC), 2),
              iV = kV[0],
              lV = kV[1];
            return dG(dG({}, FV), {}, {
              from: iV,
              eC: lV
            })
          }
          return FV
        }), FV);
        return kV < 1 ? NV((function(VV, GV) {
          return eG(GV) ? dG(dG({}, GV), {}, {
            eC: RG(GV.eC, iV[VV].eC, kV),
            from: RG(GV.from, iV[VV].from, kV)
          }) : GV
        }), FV) : VV(GV, iV, kV - 1)
      };
    const YG = function(VV, GV, FV, kV, iV) {
      var lV, fV, KV, yV, IV = (lV = VV, fV = GV, [Object.keys(lV), Object.keys(fV)].reduce((function(VV, GV) {
          return VV.filter((function(VV) {
            return GV.includes(VV)
          }))
        }))),
        dV = IV.reduce((function(FV, kV) {
          return dG(dG({}, FV), {}, XG({}, kV, [VV[kV], GV[kV]]))
        }), {}),
        XV = IV.reduce((function(FV, kV) {
          return dG(dG({}, FV), {}, XG({}, kV, {
            from: VV[kV],
            eC: 0,
            to: GV[kV]
          }))
        }), {}),
        MV = -1,
        LV = function() {
          return null
        };
      return LV = FV.isStepper ? function(kV) {
          KV || (KV = kV);
          var lV = (kV - KV) / FV.dt;
          XV = gG(FV, XV, lV), iV(dG(dG(dG({}, VV), GV), NV((function(VV, GV) {
            return GV.from
          }), XV))), KV = kV, Object.values(XV).filter(eG).length && (MV = requestAnimationFrame(LV))
        } : function(lV) {
          yV || (yV = lV);
          var fV = (lV - yV) / kV,
            KV = NV((function(VV, GV) {
              return RG.apply(void 0, yG(GV).concat([FV(fV)]))
            }), dV);
          if (iV(dG(dG(dG({}, VV), GV), KV)), fV < 1) MV = requestAnimationFrame(LV);
          else {
            var IV = NV((function(VV, GV) {
              return RG.apply(void 0, yG(GV).concat([FV(1)]))
            }), dV);
            iV(dG(dG(dG({}, VV), GV), IV))
          }
        },
        function() {
          return requestAnimationFrame(LV),
            function() {
              cancelAnimationFrame(MV)
            }
        }
    };

    function wG(VV) {
      return wG = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, wG(VV)
    }
    var oG = ["children", "EX", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function OG(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV, kV, iV = {},
          lV = Object.keys(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || (iV[FV] = VV[FV]);
        return iV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }

    function tG(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return qG(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || function(VV, GV) {
        if (!VV) return;
        if ("string" === typeof VV) return qG(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === FV && VV.constructor && (FV = VV.constructor.name);
        if ("Map" === FV || "Set" === FV) return Array.from(VV);
        if ("Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV)) return qG(VV, GV)
      }(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qG(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }

    function AG(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function TG(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? AG(Object(FV), !0).forEach((function(GV) {
          cG(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : AG(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function cG(VV, GV, FV) {
      return (GV = aG(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function pG(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, aG(kV.key), kV)
      }
    }

    function aG(VV) {
      var GV = function(VV, GV) {
        if ("object" !== wG(VV) || null === VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" !== wG(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" === wG(GV) ? GV : String(GV)
    }

    function BG(VV, GV) {
      return BG = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, GV) {
        return VV.__proto__ = GV, VV
      }, BG(VV, GV)
    }

    function mG(VV) {
      var GV = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (VV) {
          return !1
        }
      }();
      return function() {
        var FV, kV = UG(VV);
        if (GV) {
          var iV = UG(this).constructor;
          FV = Reflect.construct(kV, arguments, iV)
        } else FV = kV.apply(this, arguments);
        return DG(this, FV)
      }
    }

    function DG(VV, GV) {
      if (GV && ("object" === wG(GV) || "function" === typeof GV)) return GV;
      if (void 0 !== GV) throw new TypeError("Derived constructors may only return object or undefined");
      return CG(VV)
    }

    function CG(VV) {
      if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return VV
    }

    function UG(VV) {
      return UG = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, UG(VV)
    }
    var JG = function(VV) {
      ! function(VV, GV) {
        if ("function" !== typeof GV && null !== GV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(GV && GV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), GV && BG(VV, GV)
      }(fV, VV);
      var GV, FV, iV, lV = mG(fV);

      function fV(VV, GV) {
        var FV;
        ! function(VV, GV) {
          if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
        }(this, fV);
        var kV = (FV = lV.call(this, VV, GV)).props,
          iV = kV.isActive,
          KV = kV.attributeName,
          yV = kV.from,
          IV = kV.to,
          dV = kV.steps,
          XV = kV.children,
          MV = kV.duration;
        if (FV.handleStyleChange = FV.handleStyleChange.bind(CG(FV)), FV.changeStyle = FV.changeStyle.bind(CG(FV)), !iV || MV <= 0) return FV.state = {
          style: {}
        }, "function" === typeof XV && (FV.state = {
          style: IV
        }), DG(FV);
        if (dV && dV.length) FV.state = {
          style: dV[0].style
        };
        else if (yV) {
          if ("function" === typeof XV) return FV.state = {
            style: yV
          }, DG(FV);
          FV.state = {
            style: KV ? cG({}, KV, yV) : yV
          }
        } else FV.state = {
          style: {}
        };
        return FV
      }
      return GV = fV, (FV = [{
        key: "componentDidMount",
        value: function() {
          var VV = this.props,
            GV = VV.isActive,
            FV = VV.canBegin;
          this.mounted = !0, GV && FV && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(VV) {
          var GV = this.props,
            FV = GV.isActive,
            kV = GV.canBegin,
            iV = GV.attributeName,
            lV = GV.shouldReAnimate,
            fV = GV.to,
            KV = GV.from,
            yV = this.state.style;
          if (kV)
            if (FV) {
              if (!(EV(VV.to, fV) && VV.canBegin && VV.isActive)) {
                var IV = !VV.canBegin || !VV.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var dV = IV || lV ? KV : VV.to;
                if (this.state && yV) {
                  var XV = {
                    style: iV ? cG({}, iV, dV) : dV
                  };
                  (iV && yV[iV] !== dV || !iV && yV !== dV) && this.setState(XV)
                }
                this.runAnimation(TG(TG({}, this.props), {}, {
                  from: dV,
                  EX: 0
                }))
              }
            } else {
              var MV = {
                style: iV ? cG({}, iV, fV) : fV
              };
              this.state && yV && (iV && yV[iV] !== fV || !iV && yV !== fV) && this.setState(MV)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var VV = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), VV && VV()
        }
      }, {
        key: "handleStyleChange",
        value: function(VV) {
          this.changeStyle(VV)
        }
      }, {
        key: "changeStyle",
        value: function(VV) {
          this.mounted && this.setState({
            style: VV
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(VV) {
          var GV = this,
            FV = VV.from,
            kV = VV.to,
            iV = VV.duration,
            lV = VV.easing,
            fV = VV.EX,
            KV = VV.onAnimationEnd,
            yV = VV.onAnimationStart,
            IV = YG(FV, kV, fG(lV), iV, this.changeStyle);
          this.manager.start([yV, fV, function() {
            GV.stopJSAnimation = IV()
          }, iV, KV])
        }
      }, {
        key: "runStepAnimation",
        value: function(VV) {
          var GV = this,
            FV = VV.steps,
            kV = VV.EX,
            iV = VV.onAnimationStart,
            lV = FV[0],
            fV = lV.style,
            KV = lV.duration,
            yV = void 0 === KV ? 0 : KV;
          return this.manager.start([iV].concat(tG(FV.reduce((function(VV, kV, iV) {
            if (0 === iV) return VV;
            var lV = kV.duration,
              fV = kV.easing,
              KV = void 0 === fV ? "ease" : fV,
              yV = kV.style,
              IV = kV.properties,
              dV = kV.onAnimationEnd,
              XV = iV > 0 ? FV[iV - 1] : kV,
              MV = IV || Object.keys(yV);
            if ("function" === typeof KV || "spring" === KV) return [].concat(tG(VV), [GV.runJSAnimation.bind(GV, {
              from: XV.style,
              to: yV,
              duration: lV,
              easing: KV
            }), lV]);
            var LV = zV(MV, lV, KV),
              jV = TG(TG(TG({}, XV.style), yV), {}, {
                transition: LV
              });
            return [].concat(tG(VV), [jV, lV, dV]).filter(sV)
          }), [fV, Math.max(yV, kV)])), [VV.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(VV) {
          this.manager || (this.manager = SV());
          var GV = VV.EX,
            FV = VV.duration,
            kV = VV.attributeName,
            iV = VV.to,
            lV = VV.easing,
            fV = VV.onAnimationStart,
            KV = VV.onAnimationEnd,
            yV = VV.steps,
            IV = VV.children,
            dV = this.manager;
          if (this.unSubscribe = dV.subscribe(this.handleStyleChange), "function" !== typeof lV && "function" !== typeof IV && "spring" !== lV)
            if (yV.length > 1) this.runStepAnimation(VV);
            else {
              var XV = kV ? cG({}, kV, iV) : iV,
                MV = zV(Object.keys(XV), FV, lV);
              dV.start([fV, GV, TG(TG({}, XV), {}, {
                transition: MV
              }), FV, KV])
            }
          else this.runJSAnimation(VV)
        }
      }, {
        key: "render",
        value: function() {
          var VV = this.props,
            GV = VV.children,
            FV = (VV.EX, VV.duration),
            iV = (VV.attributeName, VV.easing, VV.isActive),
            lV = (VV.steps, VV.from, VV.to, VV.canBegin, VV.onAnimationEnd, VV.shouldReAnimate, VV.onAnimationReStart, OG(VV, oG)),
            fV = kV.Children.count(GV),
            KV = this.state.style;
          if ("function" === typeof GV) return GV(KV);
          if (!iV || 0 === fV || FV <= 0) return GV;
          var yV = function(VV) {
            var GV = VV.props,
              FV = GV.style,
              iV = void 0 === FV ? {} : FV,
              fV = GV.className;
            return (0, kV.cloneElement)(VV, TG(TG({}, lV), {}, {
              style: TG(TG({}, iV), KV),
              className: fV
            }))
          };
          return 1 === fV ? yV(kV.Children.only(GV)) : kV.createElement("div", null, kV.Children.map(GV, (function(VV) {
            return yV(VV)
          })))
        }
      }]) && pG(GV.prototype, FV), iV && pG(GV, iV), Object.defineProperty(GV, "prototype", {
        writable: !1
      }), fV
    }(kV.PureComponent);
    JG.displayName = "Animate", JG.defaultProps = {
      EX: 0,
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
    }, JG.propTypes = {
      from: lV().oneOfType([lV().object, lV().string]),
      to: lV().oneOfType([lV().object, lV().string]),
      attributeName: lV().string,
      duration: lV().number,
      EX: lV().number,
      easing: lV().oneOfType([lV().string, lV().func]),
      steps: lV().arrayOf(lV().shape({
        duration: lV().number.isRequired,
        style: lV().object.isRequired,
        easing: lV().oneOfType([lV().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), lV().func]),
        properties: lV().arrayOf("string"),
        onAnimationEnd: lV().func
      })),
      children: lV().oneOfType([lV().node, lV().func]),
      isActive: lV().bool,
      canBegin: lV().bool,
      onAnimationEnd: lV().func,
      shouldReAnimate: lV().bool,
      onAnimationStart: lV().func,
      onAnimationReStart: lV().func
    };
    const EG = JG
  },
  9495: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => WV
    });
    var kV, iV = FV(76),
      lV = FV(8168),
      fV = FV(9248),
      KV = FV(8353),
      yV = FV.n(KV),
      IV = FV(9284),
      dV = FV.n(IV),
      XV = FV(8512),
      MV = FV.n(XV),
      LV = FV(8259),
      jV = FV.n(LV),
      RV = FV(9325),
      eV = FV.n(RV),
      gV = FV(9491),
      YV = FV(9240),
      wV = FV(9091),
      oV = FV(9413),
      OV = FV(9099),
      tV = FV(8251),
      qV = FV(9265),
      AV = FV(8525),
      TV = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      cV = ["key"];

    function pV(VV) {
      return pV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, pV(VV)
    }

    function aV(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, kV)) {
            if (GV.indexOf(kV) >= 0) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }

    function BV() {
      return BV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, BV.apply(this, arguments)
    }

    function mV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function DV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? mV(Object(FV), !0).forEach((function(GV) {
          rV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : mV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function CV(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, ZV(kV.key), kV)
      }
    }

    function UV(VV, GV, FV) {
      return GV = EV(GV),
        function(VV, GV) {
          if (GV && ("object" === pV(GV) || "function" === typeof GV)) return GV;
          if (void 0 !== GV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, JV() ? Reflect.construct(GV, FV || [], EV(VV).constructor) : GV.apply(VV, FV))
    }

    function JV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (JV = function() {
        return !!VV
      })()
    }

    function EV(VV) {
      return EV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, EV(VV)
    }

    function uV(VV, GV) {
      return uV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, GV) {
        return VV.__proto__ = GV, VV
      }, uV(VV, GV)
    }

    function rV(VV, GV, FV) {
      return (GV = ZV(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function ZV(VV) {
      var GV = function(VV, GV) {
        if ("object" != pV(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != pV(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == pV(GV) ? GV : GV + ""
    }
    var WV = function(VV) {
      function GV() {
        var VV;
        ! function(VV, GV) {
          if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
        }(this, GV);
        for (var FV = arguments.length, kV = new Array(FV), iV = 0; iV < FV; iV++) kV[iV] = arguments[iV];
        return rV(VV = UV(this, GV, [].concat(kV)), "state", {
          isAnimationFinished: !0
        }), rV(VV, "id", (0, tV.z)("recharts-area-")), rV(VV, "handleAnimationEnd", (function() {
          var GV = VV.props.onAnimationEnd;
          VV.setState({
            isAnimationFinished: !0
          }), yV()(GV) && GV()
        })), rV(VV, "handleAnimationStart", (function() {
          var GV = VV.props.onAnimationStart;
          VV.setState({
            isAnimationFinished: !1
          }), yV()(GV) && GV()
        })), VV
      }
      return function(VV, GV) {
        if ("function" !== typeof GV && null !== GV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(GV && GV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), GV && uV(VV, GV)
      }(GV, VV), FV = GV, kV = [{
        key: "renderDots",
        value: function(VV, FV, kV) {
          var lV = this.props.isAnimationActive,
            fV = this.state.isAnimationFinished;
          if (lV && !fV) return null;
          var KV = this.props,
            yV = KV.dot,
            IV = KV.points,
            dV = KV.dataKey,
            XV = (0, AV.e)(this.props, !1),
            MV = (0, AV.e)(yV, !0),
            LV = IV.map((function(VV, FV) {
              var kV = DV(DV(DV({
                key: "dot-".concat(FV),
                r: 3
              }, XV), MV), {}, {
                index: FV,
                cx: VV.x,
                cy: VV.y,
                dataKey: dV,
                value: VV.value,
                payload: VV.payload,
                points: IV
              });
              return GV.renderDotItem(yV, kV)
            })),
            jV = {
              clipPath: VV ? "url(#clipPath-".concat(FV ? "" : "dots-").concat(kV, ")") : null
            };
          return iV.createElement(wV.d, BV({
            className: "recharts-area-dots"
          }, jV), LV)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(VV) {
          var GV = this.props,
            FV = GV.baseLine,
            kV = GV.points,
            lV = GV.strokeWidth,
            fV = kV[0].x,
            KV = kV[kV.length - 1].x,
            yV = VV * Math.abs(fV - KV),
            IV = dV()(kV.map((function(VV) {
              return VV.y || 0
            })));
          return (0, tV.s)(FV) && "number" === typeof FV ? IV = Math.max(FV, IV) : FV && Array.isArray(FV) && FV.length && (IV = Math.max(dV()(FV.map((function(VV) {
            return VV.y || 0
          }))), IV)), (0, tV.s)(IV) ? iV.createElement("rect", {
            x: fV < KV ? fV : fV - yV,
            y: 0,
            width: yV,
            height: Math.floor(IV + (lV ? parseInt("".concat(lV), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(VV) {
          var GV = this.props,
            FV = GV.baseLine,
            kV = GV.points,
            lV = GV.strokeWidth,
            fV = kV[0].y,
            KV = kV[kV.length - 1].y,
            yV = VV * Math.abs(fV - KV),
            IV = dV()(kV.map((function(VV) {
              return VV.x || 0
            })));
          return (0, tV.s)(FV) && "number" === typeof FV ? IV = Math.max(FV, IV) : FV && Array.isArray(FV) && FV.length && (IV = Math.max(dV()(FV.map((function(VV) {
            return VV.x || 0
          }))), IV)), (0, tV.s)(IV) ? iV.createElement("rect", {
            x: 0,
            y: fV < KV ? fV : fV - yV,
            width: IV + (lV ? parseInt("".concat(lV), 10) : 1),
            height: Math.floor(yV)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(VV) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(VV) : this.renderHorizontalRect(VV)
        }
      }, {
        key: "renderAreaStatically",
        value: function(VV, GV, FV, kV) {
          var lV = this.props,
            fV = lV.layout,
            KV = lV.type,
            yV = lV.stroke,
            IV = lV.connectNulls,
            dV = lV.isRange,
            XV = (lV.ref, aV(lV, TV));
          return iV.createElement(wV.d, {
            clipPath: FV ? "url(#clipPath-".concat(kV, ")") : null
          }, iV.createElement(gV.b, BV({}, (0, AV.e)(XV, !0), {
            points: VV,
            connectNulls: IV,
            type: KV,
            baseLine: GV,
            layout: fV,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== yV && iV.createElement(gV.b, BV({}, (0, AV.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: fV,
            type: KV,
            connectNulls: IV,
            fill: "none",
            points: VV
          })), "none" !== yV && dV && iV.createElement(gV.b, BV({}, (0, AV.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: fV,
            type: KV,
            connectNulls: IV,
            fill: "none",
            points: GV
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(VV, GV) {
          var FV = this,
            kV = this.props,
            lV = kV.points,
            KV = kV.baseLine,
            yV = kV.isAnimationActive,
            IV = kV.animationBegin,
            dV = kV.animationDuration,
            XV = kV.animationEasing,
            LV = kV.animationId,
            RV = this.state,
            eV = RV.prevPoints,
            gV = RV.prevBaseLine;
          return iV.createElement(fV.d, {
            EX: IV,
            duration: dV,
            isActive: yV,
            easing: XV,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(LV),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(kV) {
            var fV = kV.t;
            if (eV) {
              var yV, IV = eV.length / lV.length,
                dV = lV.map((function(VV, GV) {
                  var FV = Math.floor(GV * IV);
                  if (eV[FV]) {
                    var kV = eV[FV],
                      iV = (0, tV.o)(kV.x, VV.x),
                      lV = (0, tV.o)(kV.y, VV.y);
                    return DV(DV({}, VV), {}, {
                      x: iV(fV),
                      y: lV(fV)
                    })
                  }
                  return VV
                }));
              return yV = (0, tV.s)(KV) && "number" === typeof KV ? (0, tV.o)(gV, KV)(fV) : MV()(KV) || jV()(KV) ? (0, tV.o)(gV, 0)(fV) : KV.map((function(VV, GV) {
                var FV = Math.floor(GV * IV);
                if (gV[FV]) {
                  var kV = gV[FV],
                    iV = (0, tV.o)(kV.x, VV.x),
                    lV = (0, tV.o)(kV.y, VV.y);
                  return DV(DV({}, VV), {}, {
                    x: iV(fV),
                    y: lV(fV)
                  })
                }
                return VV
              })), FV.renderAreaStatically(dV, yV, VV, GV)
            }
            return iV.createElement(wV.d, null, iV.createElement("defs", null, iV.createElement("clipPath", {
              id: "animationClipPath-".concat(GV)
            }, FV.renderClipRect(fV))), iV.createElement(wV.d, {
              clipPath: "url(#animationClipPath-".concat(GV, ")")
            }, FV.renderAreaStatically(lV, KV, VV, GV)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(VV, GV) {
          var FV = this.props,
            kV = FV.points,
            iV = FV.baseLine,
            lV = FV.isAnimationActive,
            fV = this.state,
            KV = fV.prevPoints,
            yV = fV.prevBaseLine,
            IV = fV.totalLength;
          return lV && kV && kV.length && (!KV && IV > 0 || !eV()(KV, kV) || !eV()(yV, iV)) ? this.renderAreaWithAnimation(VV, GV) : this.renderAreaStatically(kV, iV, VV, GV)
        }
      }, {
        key: "render",
        value: function() {
          var VV, GV = this.props,
            FV = GV.hide,
            kV = GV.dot,
            fV = GV.points,
            KV = GV.className,
            yV = GV.top,
            IV = GV.left,
            dV = GV.xAxis,
            XV = GV.yAxis,
            LV = GV.width,
            jV = GV.height,
            RV = GV.isAnimationActive,
            eV = GV.id;
          if (FV || !fV || !fV.length) return null;
          var gV = this.state.isAnimationFinished,
            YV = 1 === fV.length,
            OV = (0, lV.c)("recharts-area", KV),
            tV = dV && dV.allowDataOverflow,
            qV = XV && XV.allowDataOverflow,
            TV = tV || qV,
            cV = MV()(eV) ? this.id : eV,
            pV = null !== (VV = (0, AV.e)(kV, !1)) && void 0 !== VV ? VV : {
              r: 3,
              strokeWidth: 2
            },
            aV = pV.r,
            BV = void 0 === aV ? 3 : aV,
            mV = pV.strokeWidth,
            DV = void 0 === mV ? 2 : mV,
            CV = ((0, AV.t)(kV) ? kV : {}).clipDot,
            UV = void 0 === CV || CV,
            JV = 2 * BV + DV;
          return iV.createElement(wV.d, {
            className: OV
          }, tV || qV ? iV.createElement("defs", null, iV.createElement("clipPath", {
            id: "clipPath-".concat(cV)
          }, iV.createElement("rect", {
            x: tV ? IV : IV - LV / 2,
            y: qV ? yV : yV - jV / 2,
            width: tV ? LV : 2 * LV,
            height: qV ? jV : 2 * jV
          })), !UV && iV.createElement("clipPath", {
            id: "clipPath-dots-".concat(cV)
          }, iV.createElement("rect", {
            x: IV - JV / 2,
            y: yV - JV / 2,
            width: LV + JV,
            height: jV + JV
          }))) : null, YV ? null : this.renderArea(TV, cV), (kV || YV) && this.renderDots(TV, UV, cV), (!RV || gV) && oV.e.renderCallByParent(this.props, fV))
        }
      }], KV = [{
        key: "getDerivedStateFromProps",
        value: function(VV, GV) {
          return VV.animationId !== GV.prevAnimationId ? {
            prevAnimationId: VV.animationId,
            curPoints: VV.points,
            curBaseLine: VV.baseLine,
            prevPoints: GV.curPoints,
            prevBaseLine: GV.curBaseLine
          } : VV.points !== GV.curPoints || VV.baseLine !== GV.curBaseLine ? {
            curPoints: VV.points,
            curBaseLine: VV.baseLine
          } : null
        }
      }], kV && CV(FV.prototype, kV), KV && CV(FV, KV), Object.defineProperty(FV, "prototype", {
        writable: !1
      }), FV;
      var FV, kV, KV
    }(iV.PureComponent);
    kV = WV, rV(WV, "displayName", "Area"), rV(WV, "defaultProps", {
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
      isAnimationActive: !OV.d.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), rV(WV, "getBaseValue", (function(VV, GV, FV, kV) {
      var iV = VV.layout,
        lV = VV.baseValue,
        fV = GV.props.baseValue,
        KV = null !== fV && void 0 !== fV ? fV : lV;
      if ((0, tV.s)(KV) && "number" === typeof KV) return KV;
      var yV = "horizontal" === iV ? kV : FV,
        IV = yV.scale.domain();
      if ("number" === yV.type) {
        var dV = Math.max(IV[0], IV[1]),
          XV = Math.min(IV[0], IV[1]);
        return "dataMin" === KV ? XV : "dataMax" === KV || dV < 0 ? dV : Math.max(Math.min(IV[0], IV[1]), 0)
      }
      return "dataMin" === KV ? IV[0] : "dataMax" === KV ? IV[1] : IV[0]
    })), rV(WV, "getComposedData", (function(VV) {
      var GV, FV = VV.props,
        iV = VV.item,
        lV = VV.xAxis,
        fV = VV.yAxis,
        KV = VV.xAxisTicks,
        yV = VV.yAxisTicks,
        IV = VV.bandSize,
        dV = VV.dataKey,
        XV = VV.stackedData,
        MV = VV.dataStartIndex,
        LV = VV.displayedData,
        jV = VV.offset,
        RV = FV.layout,
        eV = XV && XV.length,
        gV = kV.getBaseValue(FV, iV, lV, fV),
        YV = "horizontal" === RV,
        wV = !1,
        oV = LV.map((function(VV, GV) {
          var FV;
          eV ? FV = XV[MV + GV] : (FV = (0, qV.ab)(VV, dV), Array.isArray(FV) ? wV = !0 : FV = [gV, FV]);
          var kV = null == FV[1] || eV && null == (0, qV.ab)(VV, dV);
          return YV ? {
            x: (0, qV.z)({
              axis: lV,
              ticks: KV,
              bandSize: IV,
              entry: VV,
              index: GV
            }),
            y: kV ? null : fV.scale(FV[1]),
            value: FV,
            payload: VV
          } : {
            x: kV ? null : lV.scale(FV[1]),
            y: (0, qV.z)({
              axis: fV,
              ticks: yV,
              bandSize: IV,
              entry: VV,
              index: GV
            }),
            value: FV,
            payload: VV
          }
        }));
      return GV = eV || wV ? oV.map((function(VV) {
        var GV = Array.isArray(VV.value) ? VV.value[0] : null;
        return YV ? {
          x: VV.x,
          y: null != GV && null != VV.y ? fV.scale(GV) : null
        } : {
          x: null != GV ? lV.scale(GV) : null,
          y: VV.y
        }
      })) : YV ? fV.scale(gV) : lV.scale(gV), DV({
        points: oV,
        baseLine: GV,
        layout: RV,
        isRange: wV
      }, jV)
    })), rV(WV, "renderDotItem", (function(VV, GV) {
      var FV;
      if (iV.isValidElement(VV)) FV = iV.cloneElement(VV, GV);
      else if (yV()(VV)) FV = VV(GV);
      else {
        var kV = (0, lV.c)("recharts-area-dot", "boolean" !== typeof VV ? VV.className : ""),
          fV = GV.key,
          KV = aV(GV, cV);
        FV = iV.createElement(YV.c, BV({}, KV, {
          key: fV,
          className: kV
        }))
      }
      return FV
    }))
  },
  9405: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => nV
    });
    var kV = FV(76),
      iV = FV(8168),
      lV = FV(9248),
      fV = FV(9325),
      KV = FV.n(fV),
      yV = FV(8512),
      IV = FV.n(yV),
      dV = FV(9091),
      XV = FV(9331),
      MV = FV(9409),
      LV = FV(9413),
      jV = FV(8251),
      RV = FV(8525),
      eV = FV(9099),
      gV = FV(9265),
      YV = FV(8555),
      wV = FV(9074),
      oV = FV(9422),
      OV = ["x", "y"];

    function tV(VV) {
      return tV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, tV(VV)
    }

    function qV() {
      return qV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, qV.apply(this, arguments)
    }

    function AV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function TV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? AV(Object(FV), !0).forEach((function(GV) {
          cV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : AV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function cV(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != tV(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != tV(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == tV(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function pV(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, kV)) {
            if (GV.indexOf(kV) >= 0) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }

    function aV(VV, GV) {
      var FV = VV.x,
        kV = VV.y,
        iV = pV(VV, OV),
        lV = "".concat(FV),
        fV = parseInt(lV, 10),
        KV = "".concat(kV),
        yV = parseInt(KV, 10),
        IV = "".concat(GV.height || iV.height),
        dV = parseInt(IV, 10),
        XV = "".concat(GV.width || iV.width),
        MV = parseInt(XV, 10);
      return TV(TV(TV(TV(TV({}, GV), iV), fV ? {
        x: fV
      } : {}), yV ? {
        y: yV
      } : {}), {}, {
        height: dV,
        width: MV,
        name: GV.name,
        radius: GV.radius
      })
    }

    function BV(VV) {
      return kV.createElement(oV.c, qV({
        shapeType: "rectangle",
        propTransformer: aV,
        activeClassName: "recharts-active-bar"
      }, VV))
    }
    var mV, DV = ["value", "background"];

    function CV(VV) {
      return CV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, CV(VV)
    }

    function UV(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, kV)) {
            if (GV.indexOf(kV) >= 0) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }

    function JV() {
      return JV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, JV.apply(this, arguments)
    }

    function EV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function uV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? EV(Object(FV), !0).forEach((function(GV) {
          PV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : EV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function rV(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, HV(kV.key), kV)
      }
    }

    function ZV(VV, GV, FV) {
      return GV = vV(GV),
        function(VV, GV) {
          if (GV && ("object" === CV(GV) || "function" === typeof GV)) return GV;
          if (void 0 !== GV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, WV() ? Reflect.construct(GV, FV || [], vV(VV).constructor) : GV.apply(VV, FV))
    }

    function WV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (WV = function() {
        return !!VV
      })()
    }

    function vV(VV) {
      return vV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, vV(VV)
    }

    function SV(VV, GV) {
      return SV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, GV) {
        return VV.__proto__ = GV, VV
      }, SV(VV, GV)
    }

    function PV(VV, GV, FV) {
      return (GV = HV(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function HV(VV) {
      var GV = function(VV, GV) {
        if ("object" != CV(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != CV(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == CV(GV) ? GV : GV + ""
    }
    var nV = function(VV) {
      function GV() {
        var VV;
        ! function(VV, GV) {
          if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
        }(this, GV);
        for (var FV = arguments.length, kV = new Array(FV), iV = 0; iV < FV; iV++) kV[iV] = arguments[iV];
        return PV(VV = ZV(this, GV, [].concat(kV)), "state", {
          isAnimationFinished: !1
        }), PV(VV, "id", (0, jV.z)("recharts-bar-")), PV(VV, "handleAnimationEnd", (function() {
          var GV = VV.props.onAnimationEnd;
          VV.setState({
            isAnimationFinished: !0
          }), GV && GV()
        })), PV(VV, "handleAnimationStart", (function() {
          var GV = VV.props.onAnimationStart;
          VV.setState({
            isAnimationFinished: !1
          }), GV && GV()
        })), VV
      }
      return function(VV, GV) {
        if ("function" !== typeof GV && null !== GV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(GV && GV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), GV && SV(VV, GV)
      }(GV, VV), FV = GV, fV = [{
        key: "renderRectanglesStatically",
        value: function(VV) {
          var GV = this,
            FV = this.props,
            iV = FV.shape,
            lV = FV.dataKey,
            fV = FV.activeIndex,
            KV = FV.activeBar,
            yV = (0, RV.e)(this.props, !1);
          return VV && VV.map((function(VV, FV) {
            var IV = FV === fV,
              XV = IV ? KV : iV,
              MV = uV(uV(uV({}, yV), VV), {}, {
                isActive: IV,
                option: XV,
                index: FV,
                dataKey: lV,
                onAnimationStart: GV.handleAnimationStart,
                onAnimationEnd: GV.handleAnimationEnd
              });
            return kV.createElement(dV.d, JV({
              className: "recharts-bar-rectangle"
            }, (0, YV.q)(GV.props, VV, FV), {
              key: "rectangle-".concat(null === VV || void 0 === VV ? void 0 : VV.x, "-").concat(null === VV || void 0 === VV ? void 0 : VV.y, "-").concat(null === VV || void 0 === VV ? void 0 : VV.value, "-").concat(FV)
            }), kV.createElement(BV, MV))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var VV = this,
            GV = this.props,
            FV = GV.data,
            iV = GV.layout,
            fV = GV.isAnimationActive,
            KV = GV.animationBegin,
            yV = GV.animationDuration,
            IV = GV.animationEasing,
            XV = GV.animationId,
            MV = this.state.prevData;
          return kV.createElement(lV.d, {
            EX: KV,
            duration: yV,
            isActive: fV,
            easing: IV,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(XV),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(GV) {
            var lV = GV.t,
              fV = FV.map((function(VV, GV) {
                var FV = MV && MV[GV];
                if (FV) {
                  var kV = (0, jV.o)(FV.x, VV.x),
                    fV = (0, jV.o)(FV.y, VV.y),
                    KV = (0, jV.o)(FV.width, VV.width),
                    yV = (0, jV.o)(FV.height, VV.height);
                  return uV(uV({}, VV), {}, {
                    x: kV(lV),
                    y: fV(lV),
                    width: KV(lV),
                    height: yV(lV)
                  })
                }
                if ("horizontal" === iV) {
                  var IV = (0, jV.o)(0, VV.height)(lV);
                  return uV(uV({}, VV), {}, {
                    y: VV.y + VV.height - IV,
                    height: IV
                  })
                }
                var dV = (0, jV.o)(0, VV.width)(lV);
                return uV(uV({}, VV), {}, {
                  width: dV
                })
              }));
            return kV.createElement(dV.d, null, VV.renderRectanglesStatically(fV))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var VV = this.props,
            GV = VV.data,
            FV = VV.isAnimationActive,
            kV = this.state.prevData;
          return !(FV && GV && GV.length) || kV && KV()(kV, GV) ? this.renderRectanglesStatically(GV) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var VV = this,
            GV = this.props,
            FV = GV.data,
            iV = GV.dataKey,
            lV = GV.activeIndex,
            fV = (0, RV.e)(this.props.background, !1);
          return FV.map((function(GV, FV) {
            GV.value;
            var KV = GV.background,
              yV = UV(GV, DV);
            if (!KV) return null;
            var IV = uV(uV(uV(uV(uV({}, yV), {}, {
              fill: "#eee"
            }, KV), fV), (0, YV.q)(VV.props, GV, FV)), {}, {
              onAnimationStart: VV.handleAnimationStart,
              onAnimationEnd: VV.handleAnimationEnd,
              dataKey: iV,
              index: FV,
              className: "recharts-bar-background-rectangle"
            });
            return kV.createElement(BV, JV({
              key: "background-bar-".concat(FV),
              option: VV.props.background,
              isActive: FV === lV
            }, IV))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(VV, GV) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var FV = this.props,
            iV = FV.data,
            lV = FV.xAxis,
            fV = FV.yAxis,
            KV = FV.layout,
            yV = FV.children,
            IV = (0, RV.i)(yV, XV.e);
          if (!IV) return null;
          var MV = "vertical" === KV ? iV[0].height / 2 : iV[0].width / 2,
            LV = function(VV, GV) {
              var FV = Array.isArray(VV.value) ? VV.value[1] : VV.value;
              return {
                x: VV.x,
                y: VV.y,
                value: FV,
                errorVal: (0, gV.ab)(VV, GV)
              }
            },
            jV = {
              clipPath: VV ? "url(#clipPath-".concat(GV, ")") : null
            };
          return kV.createElement(dV.d, jV, IV.map((function(VV) {
            return kV.cloneElement(VV, {
              key: "error-bar-".concat(GV, "-").concat(VV.props.dataKey),
              data: iV,
              xAxis: lV,
              yAxis: fV,
              layout: KV,
              offset: MV,
              dataPointFormatter: LV
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var VV = this.props,
            GV = VV.hide,
            FV = VV.data,
            lV = VV.className,
            fV = VV.xAxis,
            KV = VV.yAxis,
            yV = VV.left,
            XV = VV.top,
            MV = VV.width,
            jV = VV.height,
            RV = VV.isAnimationActive,
            eV = VV.background,
            gV = VV.id;
          if (GV || !FV || !FV.length) return null;
          var YV = this.state.isAnimationFinished,
            wV = (0, iV.c)("recharts-bar", lV),
            oV = fV && fV.allowDataOverflow,
            OV = KV && KV.allowDataOverflow,
            tV = oV || OV,
            qV = IV()(gV) ? this.id : gV;
          return kV.createElement(dV.d, {
            className: wV
          }, oV || OV ? kV.createElement("defs", null, kV.createElement("clipPath", {
            id: "clipPath-".concat(qV)
          }, kV.createElement("rect", {
            x: oV ? yV : yV - MV / 2,
            y: OV ? XV : XV - jV / 2,
            width: oV ? MV : 2 * MV,
            height: OV ? jV : 2 * jV
          }))) : null, kV.createElement(dV.d, {
            className: "recharts-bar-rectangles",
            clipPath: tV ? "url(#clipPath-".concat(qV, ")") : null
          }, eV ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(tV, qV), (!RV || YV) && LV.e.renderCallByParent(this.props, FV))
        }
      }], yV = [{
        key: "getDerivedStateFromProps",
        value: function(VV, GV) {
          return VV.animationId !== GV.prevAnimationId ? {
            prevAnimationId: VV.animationId,
            curData: VV.data,
            prevData: GV.curData
          } : VV.data !== GV.curData ? {
            curData: VV.data
          } : null
        }
      }], fV && rV(FV.prototype, fV), yV && rV(FV, yV), Object.defineProperty(FV, "prototype", {
        writable: !1
      }), FV;
      var FV, fV, yV
    }(kV.PureComponent);
    mV = nV, PV(nV, "displayName", "Bar"), PV(nV, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !eV.d.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), PV(nV, "getComposedData", (function(VV) {
      var GV = VV.props,
        FV = VV.item,
        kV = VV.barPosition,
        iV = VV.bandSize,
        lV = VV.xAxis,
        fV = VV.yAxis,
        KV = VV.xAxisTicks,
        yV = VV.yAxisTicks,
        IV = VV.stackedData,
        dV = VV.dataStartIndex,
        XV = VV.displayedData,
        LV = VV.offset,
        eV = (0, gV.i)(kV, FV);
      if (!eV) return null;
      var YV = GV.layout,
        oV = FV.type.defaultProps,
        OV = void 0 !== oV ? uV(uV({}, oV), FV.props) : FV.props,
        tV = OV.dataKey,
        qV = OV.children,
        AV = OV.minPointSize,
        TV = "horizontal" === YV ? fV : lV,
        cV = IV ? TV.scale.domain() : null,
        pV = (0, gV.u)({
          numericAxis: TV
        }),
        aV = (0, RV.i)(qV, MV.c),
        BV = XV.map((function(VV, GV) {
          var kV, XV, MV, LV, RV, oV;
          IV ? kV = (0, gV.qb)(IV[dV + GV], cV) : (kV = (0, gV.ab)(VV, tV), Array.isArray(kV) || (kV = [pV, kV]));
          var OV = function(VV) {
            var GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(FV, kV) {
              if ("number" === typeof VV) return VV;
              var iV = (0, jV.s)(FV) || (0, jV.p)(FV);
              return iV ? VV(FV, kV) : (iV || (0, wV.e)(!1), GV)
            }
          }(AV, mV.defaultProps.minPointSize)(kV[1], GV);
          if ("horizontal" === YV) {
            var qV, TV = [fV.scale(kV[0]), fV.scale(kV[1])],
              BV = TV[0],
              DV = TV[1];
            XV = (0, gV.v)({
              axis: lV,
              ticks: KV,
              bandSize: iV,
              offset: eV.offset,
              entry: VV,
              index: GV
            }), MV = null !== (qV = null !== DV && void 0 !== DV ? DV : BV) && void 0 !== qV ? qV : void 0, LV = eV.size;
            var CV = BV - DV;
            if (RV = Number.isNaN(CV) ? 0 : CV, oV = {
                x: XV,
                y: fV.y,
                width: LV,
                height: fV.height
              }, Math.abs(OV) > 0 && Math.abs(RV) < Math.abs(OV)) {
              var UV = (0, jV.v)(RV || OV) * (Math.abs(OV) - Math.abs(RV));
              MV -= UV, RV += UV
            }
          } else {
            var JV = [lV.scale(kV[0]), lV.scale(kV[1])],
              EV = JV[0],
              rV = JV[1];
            if (XV = EV, MV = (0, gV.v)({
                axis: fV,
                ticks: yV,
                bandSize: iV,
                offset: eV.offset,
                entry: VV,
                index: GV
              }), LV = rV - EV, RV = eV.size, oV = {
                x: lV.x,
                y: MV,
                width: lV.width,
                height: RV
              }, Math.abs(OV) > 0 && Math.abs(LV) < Math.abs(OV)) LV += (0, jV.v)(LV || OV) * (Math.abs(OV) - Math.abs(LV))
          }
          return uV(uV(uV({}, VV), {}, {
            x: XV,
            y: MV,
            width: LV,
            height: RV,
            value: IV ? kV : kV[1],
            payload: VV,
            background: oV
          }, aV && aV[GV] && aV[GV].props), {}, {
            tooltipPayload: [(0, gV.Y)(FV, VV)],
            tooltipPosition: {
              x: XV + LV / 2,
              y: MV + RV / 2
            }
          })
        }));
      return uV({
        data: BV,
        layout: YV
      }, LV)
    }))
  },
  9513: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => CV
    });
    var kV = FV(76),
      iV = FV(8353),
      lV = FV.n(iV),
      fV = FV(8269),
      KV = FV.n(fV),
      yV = FV(8168),
      IV = FV(8549),
      dV = FV(9091),
      XV = FV(9255),
      MV = FV(9356),
      LV = FV(8251),
      jV = FV(8555),
      RV = FV(8525),
      eV = FV(9516),
      gV = ["viewBox"],
      YV = ["viewBox"],
      wV = ["ticks"];

    function oV(VV) {
      return oV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, oV(VV)
    }

    function OV() {
      return OV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, OV.apply(this, arguments)
    }

    function tV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function qV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? tV(Object(FV), !0).forEach((function(GV) {
          mV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : tV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function AV(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, kV)) {
            if (GV.indexOf(kV) >= 0) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }

    function TV(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, DV(kV.key), kV)
      }
    }

    function cV(VV, GV, FV) {
      return GV = aV(GV),
        function(VV, GV) {
          if (GV && ("object" === oV(GV) || "function" === typeof GV)) return GV;
          if (void 0 !== GV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, pV() ? Reflect.construct(GV, FV || [], aV(VV).constructor) : GV.apply(VV, FV))
    }

    function pV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (pV = function() {
        return !!VV
      })()
    }

    function aV(VV) {
      return aV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, aV(VV)
    }

    function BV(VV, GV) {
      return BV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, GV) {
        return VV.__proto__ = GV, VV
      }, BV(VV, GV)
    }

    function mV(VV, GV, FV) {
      return (GV = DV(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function DV(VV) {
      var GV = function(VV, GV) {
        if ("object" != oV(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != oV(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == oV(GV) ? GV : GV + ""
    }
    var CV = function(VV) {
      function GV(VV) {
        var FV;
        return function(VV, GV) {
          if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
        }(this, GV), (FV = cV(this, GV, [VV])).state = {
          fontSize: "",
          letterSpacing: ""
        }, FV
      }
      return function(VV, GV) {
        if ("function" !== typeof GV && null !== GV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(GV && GV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), GV && BV(VV, GV)
      }(GV, VV), FV = GV, fV = [{
        key: "renderTickItem",
        value: function(VV, GV, FV) {
          var iV = (0, yV.c)(GV.className, "recharts-cartesian-axis-tick-value");
          return kV.isValidElement(VV) ? kV.cloneElement(VV, qV(qV({}, GV), {}, {
            className: iV
          })) : lV()(VV) ? VV(qV(qV({}, GV), {}, {
            className: iV
          })) : kV.createElement(XV.e, OV({}, GV, {
            className: "recharts-cartesian-axis-tick-value"
          }), FV)
        }
      }], (iV = [{
        key: "shouldComponentUpdate",
        value: function(VV, GV) {
          var FV = VV.viewBox,
            kV = AV(VV, gV),
            iV = this.props,
            lV = iV.viewBox,
            fV = AV(iV, YV);
          return !(0, IV.e)(FV, lV) || !(0, IV.e)(kV, fV) || !(0, IV.e)(GV, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var VV = this.layerReference;
          if (VV) {
            var GV = VV.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            GV && this.setState({
              fontSize: window.getComputedStyle(GV).fontSize,
              letterSpacing: window.getComputedStyle(GV).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(VV) {
          var GV, FV, kV, iV, lV, fV, KV = this.props,
            yV = KV.x,
            IV = KV.y,
            dV = KV.width,
            XV = KV.height,
            MV = KV.orientation,
            jV = KV.tickSize,
            RV = KV.mirror,
            eV = KV.tickMargin,
            gV = RV ? -1 : 1,
            YV = VV.tickSize || jV,
            wV = (0, LV.s)(VV.tickCoord) ? VV.tickCoord : VV.coordinate;
          switch (MV) {
            case "top":
              GV = FV = VV.coordinate, fV = (kV = (iV = IV + +!RV * XV) - gV * YV) - gV * eV, lV = wV;
              break;
            case "left":
              kV = iV = VV.coordinate, lV = (GV = (FV = yV + +!RV * dV) - gV * YV) - gV * eV, fV = wV;
              break;
            case "right":
              kV = iV = VV.coordinate, lV = (GV = (FV = yV + +RV * dV) + gV * YV) + gV * eV, fV = wV;
              break;
            default:
              GV = FV = VV.coordinate, fV = (kV = (iV = IV + +RV * XV) + gV * YV) + gV * eV, lV = wV
          }
          return {
            line: {
              x1: GV,
              y1: kV,
              x2: FV,
              y2: iV
            },
            PX: {
              x: lV,
              y: fV
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var VV, GV = this.props,
            FV = GV.orientation,
            kV = GV.mirror;
          switch (FV) {
            case "left":
              VV = kV ? "start" : "end";
              break;
            case "right":
              VV = kV ? "end" : "start";
              break;
            default:
              VV = "middle"
          }
          return VV
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var VV = this.props,
            GV = VV.orientation,
            FV = VV.mirror,
            kV = "end";
          switch (GV) {
            case "left":
            case "right":
              kV = "middle";
              break;
            case "top":
              kV = FV ? "start" : "end";
              break;
            default:
              kV = FV ? "end" : "start"
          }
          return kV
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var VV = this.props,
            GV = VV.x,
            FV = VV.y,
            iV = VV.width,
            lV = VV.height,
            fV = VV.orientation,
            IV = VV.mirror,
            dV = VV.axisLine,
            XV = qV(qV(qV({}, (0, RV.e)(this.props, !1)), (0, RV.e)(dV, !1)), {}, {
              fill: "none"
            });
          if ("top" === fV || "bottom" === fV) {
            var MV = +("top" === fV && !IV || "bottom" === fV && IV);
            XV = qV(qV({}, XV), {}, {
              x1: GV,
              y1: FV + MV * lV,
              x2: GV + iV,
              y2: FV + MV * lV
            })
          } else {
            var LV = +("left" === fV && !IV || "right" === fV && IV);
            XV = qV(qV({}, XV), {}, {
              x1: GV + LV * iV,
              y1: FV,
              x2: GV + LV * iV,
              y2: FV + lV
            })
          }
          return kV.createElement("line", OV({}, XV, {
            className: (0, yV.c)("recharts-cartesian-axis-line", KV()(dV, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(VV, FV, iV) {
          var fV = this,
            IV = this.props,
            XV = IV.tickLine,
            MV = IV.stroke,
            LV = IV.PX,
            gV = IV.tickFormatter,
            YV = IV.unit,
            wV = (0, eV.e)(qV(qV({}, this.props), {}, {
              ticks: VV
            }), FV, iV),
            oV = this.getTickTextAnchor(),
            tV = this.getTickVerticalAnchor(),
            AV = (0, RV.e)(this.props, !1),
            TV = (0, RV.e)(LV, !1),
            cV = qV(qV({}, AV), {}, {
              fill: "none"
            }, (0, RV.e)(XV, !1)),
            pV = wV.map((function(VV, FV) {
              var iV = fV.getTickLineCoord(VV),
                IV = iV.line,
                RV = iV.PX,
                eV = qV(qV(qV(qV({
                  textAnchor: oV,
                  verticalAnchor: tV
                }, AV), {}, {
                  stroke: "none",
                  fill: MV
                }, TV), RV), {}, {
                  index: FV,
                  payload: VV,
                  visibleTicksCount: wV.length,
                  tickFormatter: gV
                });
              return kV.createElement(dV.d, OV({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(VV.value, "-").concat(VV.coordinate, "-").concat(VV.tickCoord)
              }, (0, jV.q)(fV.props, VV, FV)), XV && kV.createElement("line", OV({}, cV, IV, {
                className: (0, yV.c)("recharts-cartesian-axis-tick-line", KV()(XV, "className"))
              })), LV && GV.renderTickItem(LV, eV, "".concat(lV()(gV) ? gV(VV.value, FV) : VV.value).concat(YV || "")))
            }));
          return kV.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, pV)
        }
      }, {
        key: "render",
        value: function() {
          var VV = this,
            GV = this.props,
            FV = GV.axisLine,
            iV = GV.width,
            fV = GV.height,
            KV = GV.ticksGenerator,
            IV = GV.className;
          if (GV.hide) return null;
          var XV = this.props,
            LV = XV.ticks,
            jV = AV(XV, wV),
            RV = LV;
          return lV()(KV) && (RV = LV && LV.length > 0 ? KV(this.props) : KV(jV)), iV <= 0 || fV <= 0 || !RV || !RV.length ? null : kV.createElement(dV.d, {
            className: (0, yV.c)("recharts-cartesian-axis", IV),
            ref: function(GV) {
              VV.layerReference = GV
            }
          }, FV && this.renderAxisLine(), this.renderTicks(RV, this.state.fontSize, this.state.letterSpacing), MV.e.renderCallByParent(this.props))
        }
      }]) && TV(FV.prototype, iV), fV && TV(FV, fV), Object.defineProperty(FV, "prototype", {
        writable: !1
      }), FV;
      var FV, iV, fV
    }(kV.Component);
    mV(CV, "displayName", "CartesianAxis"), mV(CV, "defaultProps", {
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
      PX: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  9520: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => mV
    });
    var kV = FV(76),
      iV = FV(8353),
      lV = FV.n(iV),
      fV = FV(8518),
      KV = FV(8251),
      yV = FV(8525),
      IV = FV(9265),
      dV = FV(9516),
      XV = FV(9513),
      MV = FV(9462),
      LV = ["x1", "y1", "x2", "y2", "key"],
      jV = ["offset"];

    function RV(VV) {
      return RV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, RV(VV)
    }

    function eV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function gV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? eV(Object(FV), !0).forEach((function(GV) {
          YV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : eV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function YV(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != RV(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != RV(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == RV(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function wV() {
      return wV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, wV.apply(this, arguments)
    }

    function oV(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, kV)) {
            if (GV.indexOf(kV) >= 0) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }
    var OV = function(VV) {
      var GV = VV.fill;
      if (!GV || "none" === GV) return null;
      var FV = VV.fillOpacity,
        iV = VV.x,
        lV = VV.y,
        fV = VV.width,
        KV = VV.height,
        yV = VV.ry;
      return kV.createElement("rect", {
        x: iV,
        y: lV,
        ry: yV,
        width: fV,
        height: KV,
        stroke: "none",
        fill: GV,
        fillOpacity: FV,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function tV(VV, GV) {
      var FV;
      if (kV.isValidElement(VV)) FV = kV.cloneElement(VV, GV);
      else if (lV()(VV)) FV = VV(GV);
      else {
        var iV = GV.x1,
          fV = GV.y1,
          KV = GV.x2,
          IV = GV.y2,
          dV = GV.key,
          XV = oV(GV, LV),
          MV = (0, yV.e)(XV, !1),
          RV = (MV.offset, oV(MV, jV));
        FV = kV.createElement("line", wV({}, RV, {
          x1: iV,
          y1: fV,
          x2: KV,
          y2: IV,
          fill: "none",
          key: dV
        }))
      }
      return FV
    }

    function qV(VV) {
      var GV = VV.x,
        FV = VV.width,
        iV = VV.horizontal,
        lV = void 0 === iV || iV,
        fV = VV.horizontalPoints;
      if (!lV || !fV || !fV.length) return null;
      var KV = fV.map((function(kV, iV) {
        var fV = gV(gV({}, VV), {}, {
          x1: GV,
          y1: kV,
          x2: GV + FV,
          y2: kV,
          key: "line-".concat(iV),
          index: iV
        });
        return tV(lV, fV)
      }));
      return kV.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, KV)
    }

    function AV(VV) {
      var GV = VV.y,
        FV = VV.height,
        iV = VV.vertical,
        lV = void 0 === iV || iV,
        fV = VV.verticalPoints;
      if (!lV || !fV || !fV.length) return null;
      var KV = fV.map((function(kV, iV) {
        var fV = gV(gV({}, VV), {}, {
          x1: kV,
          y1: GV,
          x2: kV,
          y2: GV + FV,
          key: "line-".concat(iV),
          index: iV
        });
        return tV(lV, fV)
      }));
      return kV.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, KV)
    }

    function TV(VV) {
      var GV = VV.horizontalFill,
        FV = VV.fillOpacity,
        iV = VV.x,
        lV = VV.y,
        fV = VV.width,
        KV = VV.height,
        yV = VV.horizontalPoints,
        IV = VV.horizontal;
      if (!(void 0 === IV || IV) || !GV || !GV.length) return null;
      var dV = yV.map((function(VV) {
        return Math.round(VV + lV - lV)
      })).sort((function(VV, GV) {
        return VV - GV
      }));
      lV !== dV[0] && dV.unshift(0);
      var XV = dV.map((function(VV, yV) {
        var IV = !dV[yV + 1] ? lV + KV - VV : dV[yV + 1] - VV;
        if (IV <= 0) return null;
        var XV = yV % GV.length;
        return kV.createElement("rect", {
          key: "react-".concat(yV),
          y: VV,
          x: iV,
          height: IV,
          width: fV,
          stroke: "none",
          fill: GV[XV],
          fillOpacity: FV,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return kV.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, XV)
    }

    function cV(VV) {
      var GV = VV.vertical,
        FV = void 0 === GV || GV,
        iV = VV.verticalFill,
        lV = VV.fillOpacity,
        fV = VV.x,
        KV = VV.y,
        yV = VV.width,
        IV = VV.height,
        dV = VV.verticalPoints;
      if (!FV || !iV || !iV.length) return null;
      var XV = dV.map((function(VV) {
        return Math.round(VV + fV - fV)
      })).sort((function(VV, GV) {
        return VV - GV
      }));
      fV !== XV[0] && XV.unshift(0);
      var MV = XV.map((function(VV, GV) {
        var FV = !XV[GV + 1] ? fV + yV - VV : XV[GV + 1] - VV;
        if (FV <= 0) return null;
        var dV = GV % iV.length;
        return kV.createElement("rect", {
          key: "react-".concat(GV),
          x: VV,
          y: KV,
          width: FV,
          height: IV,
          stroke: "none",
          fill: iV[dV],
          fillOpacity: lV,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return kV.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, MV)
    }
    var pV = function(VV, GV) {
        var FV = VV.xAxis,
          kV = VV.width,
          iV = VV.height,
          lV = VV.offset;
        return (0, IV.D)((0, dV.e)(gV(gV(gV({}, XV.d.defaultProps), FV), {}, {
          ticks: (0, IV.R)(FV, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: kV,
            height: iV
          }
        })), lV.left, lV.left + lV.width, GV)
      },
      aV = function(VV, GV) {
        var FV = VV.yAxis,
          kV = VV.width,
          iV = VV.height,
          lV = VV.offset;
        return (0, IV.D)((0, dV.e)(gV(gV(gV({}, XV.d.defaultProps), FV), {}, {
          ticks: (0, IV.R)(FV, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: kV,
            height: iV
          }
        })), lV.top, lV.top + lV.height, GV)
      },
      BV = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function mV(VV) {
      var GV, FV, iV, yV, IV, dV, XV = (0, MV.l)(),
        LV = (0, MV.i)(),
        jV = (0, MV.o)(),
        eV = gV(gV({}, VV), {}, {
          stroke: null !== (GV = VV.stroke) && void 0 !== GV ? GV : BV.stroke,
          fill: null !== (FV = VV.fill) && void 0 !== FV ? FV : BV.fill,
          horizontal: null !== (iV = VV.horizontal) && void 0 !== iV ? iV : BV.horizontal,
          horizontalFill: null !== (yV = VV.horizontalFill) && void 0 !== yV ? yV : BV.horizontalFill,
          vertical: null !== (IV = VV.vertical) && void 0 !== IV ? IV : BV.vertical,
          verticalFill: null !== (dV = VV.verticalFill) && void 0 !== dV ? dV : BV.verticalFill,
          x: (0, KV.s)(VV.x) ? VV.x : jV.left,
          y: (0, KV.s)(VV.y) ? VV.y : jV.top,
          width: (0, KV.s)(VV.width) ? VV.width : jV.width,
          height: (0, KV.s)(VV.height) ? VV.height : jV.height
        }),
        YV = eV.x,
        oV = eV.y,
        tV = eV.width,
        mV = eV.height,
        DV = eV.syncWithTicks,
        CV = eV.horizontalValues,
        UV = eV.verticalValues,
        JV = (0, MV.e)(),
        EV = (0, MV.A)();
      if (!(0, KV.s)(tV) || tV <= 0 || !(0, KV.s)(mV) || mV <= 0 || !(0, KV.s)(YV) || YV !== +YV || !(0, KV.s)(oV) || oV !== +oV) return null;
      var uV = eV.verticalCoordinatesGenerator || pV,
        rV = eV.horizontalCoordinatesGenerator || aV,
        ZV = eV.horizontalPoints,
        WV = eV.verticalPoints;
      if ((!ZV || !ZV.length) && lV()(rV)) {
        var vV = CV && CV.length,
          SV = rV({
            yAxis: EV ? gV(gV({}, EV), {}, {
              ticks: vV ? CV : EV.ticks
            }) : void 0,
            width: XV,
            height: LV,
            offset: jV
          }, !!vV || DV);
        (0, fV.b)(Array.isArray(SV), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(RV(SV), "]")), Array.isArray(SV) && (ZV = SV)
      }
      if ((!WV || !WV.length) && lV()(uV)) {
        var PV = UV && UV.length,
          HV = uV({
            xAxis: JV ? gV(gV({}, JV), {}, {
              ticks: PV ? UV : JV.ticks
            }) : void 0,
            width: XV,
            height: LV,
            offset: jV
          }, !!PV || DV);
        (0, fV.b)(Array.isArray(HV), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(RV(HV), "]")), Array.isArray(HV) && (WV = HV)
      }
      return kV.createElement("g", {
        className: "recharts-cartesian-grid"
      }, kV.createElement(OV, {
        fill: eV.fill,
        fillOpacity: eV.fillOpacity,
        x: eV.x,
        y: eV.y,
        width: eV.width,
        height: eV.height,
        ry: eV.ry
      }), kV.createElement(qV, wV({}, eV, {
        offset: jV,
        horizontalPoints: ZV,
        xAxis: JV,
        yAxis: EV
      })), kV.createElement(AV, wV({}, eV, {
        offset: jV,
        verticalPoints: WV,
        xAxis: JV,
        yAxis: EV
      })), kV.createElement(TV, wV({}, eV, {
        horizontalPoints: ZV
      })), kV.createElement(cV, wV({}, eV, {
        verticalPoints: WV
      })))
    }
    mV.displayName = "CartesianGrid"
  },
  9331: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => oV
    });
    var kV = FV(76),
      iV = FV(9074),
      lV = FV(9091),
      fV = FV(8525),
      KV = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function yV(VV) {
      return yV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, yV(VV)
    }

    function IV() {
      return IV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, IV.apply(this, arguments)
    }

    function dV(VV, GV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, GV) {
        var FV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != FV) {
          var kV, iV, lV, fV, KV = [],
            yV = !0,
            IV = !1;
          try {
            if (lV = (FV = FV.call(VV)).next, 0 === GV) {
              if (Object(FV) !== FV) return;
              yV = !1
            } else
              for (; !(yV = (kV = lV.call(FV)).done) && (KV.push(kV.value), KV.length !== GV); yV = !0);
          } catch (VV) {
            IV = !0, iV = VV
          } finally {
            try {
              if (!yV && null != FV.return && (fV = FV.return(), Object(fV) !== fV)) return
            } finally {
              if (IV) throw iV
            }
          }
          return KV
        }
      }(VV, GV) || function(VV, GV) {
        if (!VV) return;
        if ("string" === typeof VV) return XV(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === FV && VV.constructor && (FV = VV.constructor.name);
        if ("Map" === FV || "Set" === FV) return Array.from(VV);
        if ("Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV)) return XV(VV, GV)
      }(VV, GV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function XV(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }

    function MV(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, kV)) {
            if (GV.indexOf(kV) >= 0) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }

    function LV(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, wV(kV.key), kV)
      }
    }

    function jV(VV, GV, FV) {
      return GV = eV(GV),
        function(VV, GV) {
          if (GV && ("object" === yV(GV) || "function" === typeof GV)) return GV;
          if (void 0 !== GV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, RV() ? Reflect.construct(GV, FV || [], eV(VV).constructor) : GV.apply(VV, FV))
    }

    function RV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (RV = function() {
        return !!VV
      })()
    }

    function eV(VV) {
      return eV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, eV(VV)
    }

    function gV(VV, GV) {
      return gV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, GV) {
        return VV.__proto__ = GV, VV
      }, gV(VV, GV)
    }

    function YV(VV, GV, FV) {
      return (GV = wV(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function wV(VV) {
      var GV = function(VV, GV) {
        if ("object" != yV(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != yV(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == yV(GV) ? GV : GV + ""
    }
    var oV = function(VV) {
      function GV() {
        return function(VV, GV) {
          if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
        }(this, GV), jV(this, GV, arguments)
      }
      return function(VV, GV) {
        if ("function" !== typeof GV && null !== GV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(GV && GV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), GV && gV(VV, GV)
      }(GV, VV), FV = GV, (yV = [{
        key: "render",
        value: function() {
          var VV = this.props,
            GV = VV.offset,
            FV = VV.layout,
            yV = VV.width,
            XV = VV.dataKey,
            LV = VV.data,
            jV = VV.dataPointFormatter,
            RV = VV.xAxis,
            eV = VV.yAxis,
            gV = MV(VV, KV),
            YV = (0, fV.e)(gV, !1);
          "x" === this.props.direction && "number" !== RV.type && (0, iV.e)(!1);
          var wV = LV.map((function(VV) {
            var iV = jV(VV, XV),
              fV = iV.x,
              KV = iV.y,
              MV = iV.value,
              LV = iV.errorVal;
            if (!LV) return null;
            var gV, wV, oV = [];
            if (Array.isArray(LV)) {
              var OV = dV(LV, 2);
              gV = OV[0], wV = OV[1]
            } else gV = wV = LV;
            if ("vertical" === FV) {
              var tV = RV.scale,
                qV = KV + GV,
                AV = qV + yV,
                TV = qV - yV,
                cV = tV(MV - gV),
                pV = tV(MV + wV);
              oV.push({
                x1: pV,
                y1: AV,
                x2: pV,
                y2: TV
              }), oV.push({
                x1: cV,
                y1: qV,
                x2: pV,
                y2: qV
              }), oV.push({
                x1: cV,
                y1: AV,
                x2: cV,
                y2: TV
              })
            } else if ("horizontal" === FV) {
              var aV = eV.scale,
                BV = fV + GV,
                mV = BV - yV,
                DV = BV + yV,
                CV = aV(MV - gV),
                UV = aV(MV + wV);
              oV.push({
                x1: mV,
                y1: UV,
                x2: DV,
                y2: UV
              }), oV.push({
                x1: BV,
                y1: CV,
                x2: BV,
                y2: UV
              }), oV.push({
                x1: mV,
                y1: CV,
                x2: DV,
                y2: CV
              })
            }
            return kV.createElement(lV.d, IV({
              className: "recharts-errorBar",
              key: "bar-".concat(oV.map((function(VV) {
                return "".concat(VV.x1, "-").concat(VV.x2, "-").concat(VV.y1, "-").concat(VV.y2)
              })))
            }, YV), oV.map((function(VV) {
              return kV.createElement("line", IV({}, VV, {
                key: "line-".concat(VV.x1, "-").concat(VV.x2, "-").concat(VV.y1, "-").concat(VV.y2)
              }))
            })))
          }));
          return kV.createElement(lV.d, {
            className: "recharts-errorBars"
          }, wV)
        }
      }]) && LV(FV.prototype, yV), XV && LV(FV, XV), Object.defineProperty(FV, "prototype", {
        writable: !1
      }), FV;
      var FV, yV, XV
    }(kV.Component);
    YV(oV, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), YV(oV, "displayName", "ErrorBar")
  },
  9500: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => rV
    });
    var kV = FV(76),
      iV = FV(9248),
      lV = FV(8353),
      fV = FV.n(lV),
      KV = FV(8512),
      yV = FV.n(KV),
      IV = FV(9325),
      dV = FV.n(IV),
      XV = FV(8168),
      MV = FV(9491),
      LV = FV(9240),
      jV = FV(9091),
      RV = FV(9413),
      eV = FV(9331),
      gV = FV(8251),
      YV = FV(8525),
      wV = FV(9099),
      oV = FV(9265),
      OV = ["type", "layout", "connectNulls", "ref"],
      tV = ["key"];

    function qV(VV) {
      return qV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, qV(VV)
    }

    function AV(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, kV)) {
            if (GV.indexOf(kV) >= 0) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }

    function TV() {
      return TV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, TV.apply(this, arguments)
    }

    function cV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function pV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? cV(Object(FV), !0).forEach((function(GV) {
          EV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : cV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function aV(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return BV(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || function(VV, GV) {
        if (!VV) return;
        if ("string" === typeof VV) return BV(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === FV && VV.constructor && (FV = VV.constructor.name);
        if ("Map" === FV || "Set" === FV) return Array.from(VV);
        if ("Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV)) return BV(VV, GV)
      }(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function BV(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }

    function mV(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, uV(kV.key), kV)
      }
    }

    function DV(VV, GV, FV) {
      return GV = UV(GV),
        function(VV, GV) {
          if (GV && ("object" === qV(GV) || "function" === typeof GV)) return GV;
          if (void 0 !== GV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, CV() ? Reflect.construct(GV, FV || [], UV(VV).constructor) : GV.apply(VV, FV))
    }

    function CV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (CV = function() {
        return !!VV
      })()
    }

    function UV(VV) {
      return UV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, UV(VV)
    }

    function JV(VV, GV) {
      return JV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, GV) {
        return VV.__proto__ = GV, VV
      }, JV(VV, GV)
    }

    function EV(VV, GV, FV) {
      return (GV = uV(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function uV(VV) {
      var GV = function(VV, GV) {
        if ("object" != qV(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != qV(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == qV(GV) ? GV : GV + ""
    }
    var rV = function(VV) {
      function GV() {
        var VV;
        ! function(VV, GV) {
          if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
        }(this, GV);
        for (var FV = arguments.length, kV = new Array(FV), iV = 0; iV < FV; iV++) kV[iV] = arguments[iV];
        return EV(VV = DV(this, GV, [].concat(kV)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), EV(VV, "generateSimpleStrokeDasharray", (function(VV, GV) {
          return "".concat(GV, "px ").concat(VV - GV, "px")
        })), EV(VV, "getStrokeDasharray", (function(FV, kV, iV) {
          var lV = iV.reduce((function(VV, GV) {
            return VV + GV
          }));
          if (!lV) return VV.generateSimpleStrokeDasharray(kV, FV);
          for (var fV = Math.floor(FV / lV), KV = FV % lV, yV = kV - FV, IV = [], dV = 0, XV = 0; dV < iV.length; XV += iV[dV], ++dV)
            if (XV + iV[dV] > KV) {
              IV = [].concat(aV(iV.slice(0, dV)), [KV - XV]);
              break
            } var MV = IV.length % 2 === 0 ? [0, yV] : [yV];
          return [].concat(aV(GV.repeat(iV, fV)), aV(IV), MV).map((function(VV) {
            return "".concat(VV, "px")
          })).join(", ")
        })), EV(VV, "id", (0, gV.z)("recharts-line-")), EV(VV, "pathRef", (function(GV) {
          VV.mainCurve = GV
        })), EV(VV, "handleAnimationEnd", (function() {
          VV.setState({
            isAnimationFinished: !0
          }), VV.props.onAnimationEnd && VV.props.onAnimationEnd()
        })), EV(VV, "handleAnimationStart", (function() {
          VV.setState({
            isAnimationFinished: !1
          }), VV.props.onAnimationStart && VV.props.onAnimationStart()
        })), VV
      }
      return function(VV, GV) {
        if ("function" !== typeof GV && null !== GV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(GV && GV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), GV && JV(VV, GV)
      }(GV, VV), FV = GV, lV = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var VV = this.getTotalLength();
            this.setState({
              totalLength: VV
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var VV = this.getTotalLength();
            VV !== this.state.totalLength && this.setState({
              totalLength: VV
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var VV = this.mainCurve;
          try {
            return VV && VV.getTotalLength && VV.getTotalLength() || 0
          } catch (GV) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(VV, GV) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var FV = this.props,
            iV = FV.points,
            lV = FV.xAxis,
            fV = FV.yAxis,
            KV = FV.layout,
            yV = FV.children,
            IV = (0, YV.i)(yV, eV.e);
          if (!IV) return null;
          var dV = function(VV, GV) {
              return {
                x: VV.x,
                y: VV.y,
                value: VV.value,
                errorVal: (0, oV.ab)(VV.payload, GV)
              }
            },
            XV = {
              clipPath: VV ? "url(#clipPath-".concat(GV, ")") : null
            };
          return kV.createElement(jV.d, XV, IV.map((function(VV) {
            return kV.cloneElement(VV, {
              key: "bar-".concat(VV.props.dataKey),
              data: iV,
              xAxis: lV,
              yAxis: fV,
              layout: KV,
              dataPointFormatter: dV
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(VV, FV, iV) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var lV = this.props,
            fV = lV.dot,
            KV = lV.points,
            yV = lV.dataKey,
            IV = (0, YV.e)(this.props, !1),
            dV = (0, YV.e)(fV, !0),
            XV = KV.map((function(VV, FV) {
              var kV = pV(pV(pV({
                key: "dot-".concat(FV),
                r: 3
              }, IV), dV), {}, {
                index: FV,
                cx: VV.x,
                cy: VV.y,
                value: VV.value,
                dataKey: yV,
                payload: VV.payload,
                points: KV
              });
              return GV.renderDotItem(fV, kV)
            })),
            MV = {
              clipPath: VV ? "url(#clipPath-".concat(FV ? "" : "dots-").concat(iV, ")") : null
            };
          return kV.createElement(jV.d, TV({
            className: "recharts-line-dots",
            key: "dots"
          }, MV), XV)
        }
      }, {
        key: "renderCurveStatically",
        value: function(VV, GV, FV, iV) {
          var lV = this.props,
            fV = lV.type,
            KV = lV.layout,
            yV = lV.connectNulls,
            IV = (lV.ref, AV(lV, OV)),
            dV = pV(pV(pV({}, (0, YV.e)(IV, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: GV ? "url(#clipPath-".concat(FV, ")") : null,
              points: VV
            }, iV), {}, {
              type: fV,
              layout: KV,
              connectNulls: yV
            });
          return kV.createElement(MV.b, TV({}, dV, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(VV, GV) {
          var FV = this,
            lV = this.props,
            fV = lV.points,
            KV = lV.strokeDasharray,
            yV = lV.isAnimationActive,
            IV = lV.animationBegin,
            dV = lV.animationDuration,
            XV = lV.animationEasing,
            MV = lV.animationId,
            LV = lV.animateNewValues,
            jV = lV.width,
            RV = lV.height,
            eV = this.state,
            YV = eV.prevPoints,
            wV = eV.totalLength;
          return kV.createElement(iV.d, {
            EX: IV,
            duration: dV,
            isActive: yV,
            easing: XV,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(MV),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(kV) {
            var iV = kV.t;
            if (YV) {
              var lV = YV.length / fV.length,
                yV = fV.map((function(VV, GV) {
                  var FV = Math.floor(GV * lV);
                  if (YV[FV]) {
                    var kV = YV[FV],
                      fV = (0, gV.o)(kV.x, VV.x),
                      KV = (0, gV.o)(kV.y, VV.y);
                    return pV(pV({}, VV), {}, {
                      x: fV(iV),
                      y: KV(iV)
                    })
                  }
                  if (LV) {
                    var yV = (0, gV.o)(2 * jV, VV.x),
                      IV = (0, gV.o)(RV / 2, VV.y);
                    return pV(pV({}, VV), {}, {
                      x: yV(iV),
                      y: IV(iV)
                    })
                  }
                  return pV(pV({}, VV), {}, {
                    x: VV.x,
                    y: VV.y
                  })
                }));
              return FV.renderCurveStatically(yV, VV, GV)
            }
            var IV, dV = (0, gV.o)(0, wV)(iV);
            if (KV) {
              var XV = "".concat(KV).split(/[,\s]+/gim).map((function(VV) {
                return parseFloat(VV)
              }));
              IV = FV.getStrokeDasharray(dV, wV, XV)
            } else IV = FV.generateSimpleStrokeDasharray(wV, dV);
            return FV.renderCurveStatically(fV, VV, GV, {
              strokeDasharray: IV
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(VV, GV) {
          var FV = this.props,
            kV = FV.points,
            iV = FV.isAnimationActive,
            lV = this.state,
            fV = lV.prevPoints,
            KV = lV.totalLength;
          return iV && kV && kV.length && (!fV && KV > 0 || !dV()(fV, kV)) ? this.renderCurveWithAnimation(VV, GV) : this.renderCurveStatically(kV, VV, GV)
        }
      }, {
        key: "render",
        value: function() {
          var VV, GV = this.props,
            FV = GV.hide,
            iV = GV.dot,
            lV = GV.points,
            fV = GV.className,
            KV = GV.xAxis,
            IV = GV.yAxis,
            dV = GV.top,
            MV = GV.left,
            LV = GV.width,
            eV = GV.height,
            gV = GV.isAnimationActive,
            wV = GV.id;
          if (FV || !lV || !lV.length) return null;
          var oV = this.state.isAnimationFinished,
            OV = 1 === lV.length,
            tV = (0, XV.c)("recharts-line", fV),
            qV = KV && KV.allowDataOverflow,
            AV = IV && IV.allowDataOverflow,
            TV = qV || AV,
            cV = yV()(wV) ? this.id : wV,
            pV = null !== (VV = (0, YV.e)(iV, !1)) && void 0 !== VV ? VV : {
              r: 3,
              strokeWidth: 2
            },
            aV = pV.r,
            BV = void 0 === aV ? 3 : aV,
            mV = pV.strokeWidth,
            DV = void 0 === mV ? 2 : mV,
            CV = ((0, YV.t)(iV) ? iV : {}).clipDot,
            UV = void 0 === CV || CV,
            JV = 2 * BV + DV;
          return kV.createElement(jV.d, {
            className: tV
          }, qV || AV ? kV.createElement("defs", null, kV.createElement("clipPath", {
            id: "clipPath-".concat(cV)
          }, kV.createElement("rect", {
            x: qV ? MV : MV - LV / 2,
            y: AV ? dV : dV - eV / 2,
            width: qV ? LV : 2 * LV,
            height: AV ? eV : 2 * eV
          })), !UV && kV.createElement("clipPath", {
            id: "clipPath-dots-".concat(cV)
          }, kV.createElement("rect", {
            x: MV - JV / 2,
            y: dV - JV / 2,
            width: LV + JV,
            height: eV + JV
          }))) : null, !OV && this.renderCurve(TV, cV), this.renderErrorBar(TV, cV), (OV || iV) && this.renderDots(TV, UV, cV), (!gV || oV) && RV.e.renderCallByParent(this.props, lV))
        }
      }], KV = [{
        key: "getDerivedStateFromProps",
        value: function(VV, GV) {
          return VV.animationId !== GV.prevAnimationId ? {
            prevAnimationId: VV.animationId,
            curPoints: VV.points,
            prevPoints: GV.curPoints
          } : VV.points !== GV.curPoints ? {
            curPoints: VV.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(VV, GV) {
          for (var FV = VV.length % 2 !== 0 ? [].concat(aV(VV), [0]) : VV, kV = [], iV = 0; iV < GV; ++iV) kV = [].concat(aV(kV), aV(FV));
          return kV
        }
      }, {
        key: "renderDotItem",
        value: function(VV, GV) {
          var FV;
          if (kV.isValidElement(VV)) FV = kV.cloneElement(VV, GV);
          else if (fV()(VV)) FV = VV(GV);
          else {
            var iV = GV.key,
              lV = AV(GV, tV),
              KV = (0, XV.c)("recharts-line-dot", "boolean" !== typeof VV ? VV.className : "");
            FV = kV.createElement(LV.c, TV({
              key: iV
            }, lV, {
              className: KV
            }))
          }
          return FV
        }
      }], lV && mV(FV.prototype, lV), KV && mV(FV, KV), Object.defineProperty(FV, "prototype", {
        writable: !1
      }), FV;
      var FV, lV, KV
    }(kV.PureComponent);
    EV(rV, "displayName", "Line"), EV(rV, "defaultProps", {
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
      isAnimationActive: !wV.d.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), EV(rV, "getComposedData", (function(VV) {
      var GV = VV.props,
        FV = VV.xAxis,
        kV = VV.yAxis,
        iV = VV.xAxisTicks,
        lV = VV.yAxisTicks,
        fV = VV.dataKey,
        KV = VV.bandSize,
        IV = VV.displayedData,
        dV = VV.offset,
        XV = GV.layout;
      return pV({
        points: IV.map((function(VV, GV) {
          var IV = (0, oV.ab)(VV, fV);
          return "horizontal" === XV ? {
            x: (0, oV.z)({
              axis: FV,
              ticks: iV,
              bandSize: KV,
              entry: VV,
              index: GV
            }),
            y: yV()(IV) ? null : kV.scale(IV),
            value: IV,
            payload: VV
          } : {
            x: yV()(IV) ? null : FV.scale(IV),
            y: (0, oV.z)({
              axis: kV,
              ticks: lV,
              bandSize: KV,
              entry: VV,
              index: GV
            }),
            value: IV,
            payload: VV
          }
        })),
        layout: XV
      }, dV)
    }))
  },
  9445: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => DV
    });
    var kV = FV(76),
      iV = FV(8353),
      lV = FV.n(iV),
      fV = FV(9450),
      KV = FV.n(fV),
      yV = FV(8168),
      IV = FV(9091),
      dV = FV(9356),
      XV = FV(9369),
      MV = FV(8251),
      LV = FV(9373),
      jV = FV(8518),
      RV = FV(8525),
      eV = FV(9462);

    function gV(VV) {
      return gV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, gV(VV)
    }

    function YV(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, cV(kV.key), kV)
      }
    }

    function wV(VV, GV, FV) {
      return GV = OV(GV),
        function(VV, GV) {
          if (GV && ("object" === gV(GV) || "function" === typeof GV)) return GV;
          if (void 0 !== GV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, oV() ? Reflect.construct(GV, FV || [], OV(VV).constructor) : GV.apply(VV, FV))
    }

    function oV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (oV = function() {
        return !!VV
      })()
    }

    function OV(VV) {
      return OV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, OV(VV)
    }

    function tV(VV, GV) {
      return tV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, GV) {
        return VV.__proto__ = GV, VV
      }, tV(VV, GV)
    }

    function qV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function AV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? qV(Object(FV), !0).forEach((function(GV) {
          TV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : qV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function TV(VV, GV, FV) {
      return (GV = cV(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function cV(VV) {
      var GV = function(VV, GV) {
        if ("object" != gV(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != gV(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == gV(GV) ? GV : GV + ""
    }

    function pV(VV, GV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, GV) {
        var FV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != FV) {
          var kV, iV, lV, fV, KV = [],
            yV = !0,
            IV = !1;
          try {
            if (lV = (FV = FV.call(VV)).next, 0 === GV) {
              if (Object(FV) !== FV) return;
              yV = !1
            } else
              for (; !(yV = (kV = lV.call(FV)).done) && (KV.push(kV.value), KV.length !== GV); yV = !0);
          } catch (VV) {
            IV = !0, iV = VV
          } finally {
            try {
              if (!yV && null != FV.return && (fV = FV.return(), Object(fV) !== fV)) return
            } finally {
              if (IV) throw iV
            }
          }
          return KV
        }
      }(VV, GV) || function(VV, GV) {
        if (!VV) return;
        if ("string" === typeof VV) return aV(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === FV && VV.constructor && (FV = VV.constructor.name);
        if ("Map" === FV || "Set" === FV) return Array.from(VV);
        if ("Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV)) return aV(VV, GV)
      }(VV, GV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function aV(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }

    function BV() {
      return BV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, BV.apply(this, arguments)
    }

    function mV(VV) {
      var GV = VV.x,
        FV = VV.y,
        iV = VV.segment,
        fV = VV.xAxisId,
        gV = VV.yAxisId,
        YV = VV.shape,
        wV = VV.className,
        oV = VV.alwaysShow,
        OV = (0, eV.n)(),
        tV = (0, eV.s)(fV),
        qV = (0, eV.w)(gV),
        TV = (0, eV.p)();
      if (!OV || !TV) return null;
      (0, jV.b)(void 0 === oV, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var cV = function(VV, GV, FV, kV, iV, lV, fV, yV, IV) {
        var dV = iV.x,
          MV = iV.y,
          LV = iV.width,
          jV = iV.height;
        if (FV) {
          var RV = IV.y,
            eV = VV.y.apply(RV, {
              position: lV
            });
          if ((0, XV.d)(IV, "discard") && !VV.y.isInRange(eV)) return null;
          var gV = [{
            x: dV + LV,
            y: eV
          }, {
            x: dV,
            y: eV
          }];
          return "left" === yV ? gV.reverse() : gV
        }
        if (GV) {
          var YV = IV.x,
            wV = VV.x.apply(YV, {
              position: lV
            });
          if ((0, XV.d)(IV, "discard") && !VV.x.isInRange(wV)) return null;
          var oV = [{
            x: wV,
            y: MV + jV
          }, {
            x: wV,
            y: MV
          }];
          return "top" === fV ? oV.reverse() : oV
        }
        if (kV) {
          var OV = IV.segment.map((function(GV) {
            return VV.apply(GV, {
              position: lV
            })
          }));
          return (0, XV.d)(IV, "discard") && KV()(OV, (function(GV) {
            return !VV.isInRange(GV)
          })) ? null : OV
        }
        return null
      }((0, LV.b)({
        x: tV.scale,
        y: qV.scale
      }), (0, MV.q)(GV), (0, MV.q)(FV), iV && 2 === iV.length, TV, VV.position, tV.orientation, qV.orientation, VV);
      if (!cV) return null;
      var aV = pV(cV, 2),
        mV = aV[0],
        DV = mV.x,
        CV = mV.y,
        UV = aV[1],
        JV = UV.x,
        EV = UV.y,
        uV = AV(AV({
          clipPath: (0, XV.d)(VV, "hidden") ? "url(#".concat(OV, ")") : void 0
        }, (0, RV.e)(VV, !0)), {}, {
          x1: DV,
          y1: CV,
          x2: JV,
          y2: EV
        });
      return kV.createElement(IV.d, {
        className: (0, yV.c)("recharts-reference-line", wV)
      }, function(VV, GV) {
        return kV.isValidElement(VV) ? kV.cloneElement(VV, GV) : lV()(VV) ? VV(GV) : kV.createElement("line", BV({}, GV, {
          className: "recharts-reference-line-line"
        }))
      }(YV, uV), dV.e.renderCallByParent(VV, (0, LV.l)({
        x1: DV,
        y1: CV,
        x2: JV,
        y2: EV
      })))
    }
    var DV = function(VV) {
      function GV() {
        return function(VV, GV) {
          if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
        }(this, GV), wV(this, GV, arguments)
      }
      return function(VV, GV) {
        if ("function" !== typeof GV && null !== GV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(GV && GV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), GV && tV(VV, GV)
      }(GV, VV), FV = GV, (iV = [{
        key: "render",
        value: function() {
          return kV.createElement(mV, this.props)
        }
      }]) && YV(FV.prototype, iV), lV && YV(FV, lV), Object.defineProperty(FV, "prototype", {
        writable: !1
      }), FV;
      var FV, iV, lV
    }(kV.Component);
    TV(DV, "displayName", "ReferenceLine"), TV(DV, "defaultProps", {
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
  9505: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => YV
    });
    var kV = FV(76),
      iV = FV(8168),
      lV = FV(9462),
      fV = FV(9513),
      KV = FV(9265);

    function yV(VV) {
      return yV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, yV(VV)
    }

    function IV(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, RV(kV.key), kV)
      }
    }

    function dV(VV, GV, FV) {
      return GV = MV(GV),
        function(VV, GV) {
          if (GV && ("object" === yV(GV) || "function" === typeof GV)) return GV;
          if (void 0 !== GV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, XV() ? Reflect.construct(GV, FV || [], MV(VV).constructor) : GV.apply(VV, FV))
    }

    function XV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (XV = function() {
        return !!VV
      })()
    }

    function MV(VV) {
      return MV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, MV(VV)
    }

    function LV(VV, GV) {
      return LV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, GV) {
        return VV.__proto__ = GV, VV
      }, LV(VV, GV)
    }

    function jV(VV, GV, FV) {
      return (GV = RV(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function RV(VV) {
      var GV = function(VV, GV) {
        if ("object" != yV(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != yV(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == yV(GV) ? GV : GV + ""
    }

    function eV() {
      return eV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, eV.apply(this, arguments)
    }

    function gV(VV) {
      var GV = VV.xAxisId,
        FV = (0, lV.l)(),
        yV = (0, lV.i)(),
        IV = (0, lV.s)(GV);
      return null == IV ? null : kV.createElement(fV.d, eV({}, IV, {
        className: (0, iV.c)("recharts-".concat(IV.axisType, " ").concat(IV.axisType), IV.className),
        viewBox: {
          x: 0,
          y: 0,
          width: FV,
          height: yV
        },
        ticksGenerator: function(VV) {
          return (0, KV.R)(VV, !0)
        }
      }))
    }
    var YV = function(VV) {
      function GV() {
        return function(VV, GV) {
          if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
        }(this, GV), dV(this, GV, arguments)
      }
      return function(VV, GV) {
        if ("function" !== typeof GV && null !== GV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(GV && GV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), GV && LV(VV, GV)
      }(GV, VV), FV = GV, (iV = [{
        key: "render",
        value: function() {
          return kV.createElement(gV, this.props)
        }
      }]) && IV(FV.prototype, iV), lV && IV(FV, lV), Object.defineProperty(FV, "prototype", {
        writable: !1
      }), FV;
      var FV, iV, lV
    }(kV.Component);
    jV(YV, "displayName", "XAxis"), jV(YV, "defaultProps", {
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
  9518: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => YV
    });
    var kV = FV(76),
      iV = FV(8168),
      lV = FV(9462),
      fV = FV(9513),
      KV = FV(9265);

    function yV(VV) {
      return yV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, yV(VV)
    }

    function IV(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, RV(kV.key), kV)
      }
    }

    function dV(VV, GV, FV) {
      return GV = MV(GV),
        function(VV, GV) {
          if (GV && ("object" === yV(GV) || "function" === typeof GV)) return GV;
          if (void 0 !== GV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, XV() ? Reflect.construct(GV, FV || [], MV(VV).constructor) : GV.apply(VV, FV))
    }

    function XV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (XV = function() {
        return !!VV
      })()
    }

    function MV(VV) {
      return MV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, MV(VV)
    }

    function LV(VV, GV) {
      return LV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, GV) {
        return VV.__proto__ = GV, VV
      }, LV(VV, GV)
    }

    function jV(VV, GV, FV) {
      return (GV = RV(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function RV(VV) {
      var GV = function(VV, GV) {
        if ("object" != yV(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != yV(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == yV(GV) ? GV : GV + ""
    }

    function eV() {
      return eV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, eV.apply(this, arguments)
    }
    var gV = function(VV) {
        var GV = VV.yAxisId,
          FV = (0, lV.l)(),
          yV = (0, lV.i)(),
          IV = (0, lV.w)(GV);
        return null == IV ? null : kV.createElement(fV.d, eV({}, IV, {
          className: (0, iV.c)("recharts-".concat(IV.axisType, " ").concat(IV.axisType), IV.className),
          viewBox: {
            x: 0,
            y: 0,
            width: FV,
            height: yV
          },
          ticksGenerator: function(VV) {
            return (0, KV.R)(VV, !0)
          }
        }))
      },
      YV = function(VV) {
        function GV() {
          return function(VV, GV) {
            if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
          }(this, GV), dV(this, GV, arguments)
        }
        return function(VV, GV) {
          if ("function" !== typeof GV && null !== GV) throw new TypeError("Super expression must either be null or a function");
          VV.prototype = Object.create(GV && GV.prototype, {
            constructor: {
              value: VV,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(VV, "prototype", {
            writable: !1
          }), GV && LV(VV, GV)
        }(GV, VV), FV = GV, (iV = [{
          key: "render",
          value: function() {
            return kV.createElement(gV, this.props)
          }
        }]) && IV(FV.prototype, iV), lV && IV(FV, lV), Object.defineProperty(FV, "prototype", {
          writable: !1
        }), FV;
        var FV, iV, lV
      }(kV.Component);
    jV(YV, "displayName", "YAxis"), jV(YV, "defaultProps", {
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
  9516: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => RV
    });
    var kV = FV(8353),
      iV = FV.n(kV),
      lV = FV(8251),
      fV = FV(9259),
      KV = FV(9099),
      yV = FV(9373);

    function IV(VV, GV, FV) {
      if (GV < 1) return [];
      if (1 === GV && void 0 === FV) return VV;
      for (var kV = [], iV = 0; iV < VV.length; iV += GV) {
        if (void 0 !== FV && !0 !== FV(VV[iV])) return;
        kV.push(VV[iV])
      }
      return kV
    }

    function dV(VV, GV, FV, kV, iV) {
      if (VV * GV < VV * kV || VV * GV > VV * iV) return !1;
      var lV = FV();
      return VV * (GV - VV * lV / 2 - kV) >= 0 && VV * (GV + VV * lV / 2 - iV) <= 0
    }

    function XV(VV) {
      return XV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, XV(VV)
    }

    function MV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function LV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? MV(Object(FV), !0).forEach((function(GV) {
          jV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : MV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function jV(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != XV(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != XV(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == XV(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function RV(VV, GV, FV) {
      var kV = VV.PX,
        XV = VV.ticks,
        MV = VV.viewBox,
        jV = VV.minTickGap,
        RV = VV.orientation,
        eV = VV.interval,
        gV = VV.tickFormatter,
        YV = VV.unit,
        wV = VV.angle;
      if (!XV || !XV.length || !kV) return [];
      if ((0, lV.s)(eV) || KV.d.isSsr) return function(VV, GV) {
        return IV(VV, GV + 1)
      }(XV, "number" === typeof eV && (0, lV.s)(eV) ? eV : 0);
      var oV = [],
        OV = "top" === RV || "bottom" === RV ? "width" : "height",
        tV = YV && "width" === OV ? (0, fV.e)(YV, {
          fontSize: GV,
          letterSpacing: FV
        }) : {
          width: 0,
          height: 0
        },
        qV = function(VV, kV) {
          var lV = iV()(gV) ? gV(VV.value, kV) : VV.value;
          return "width" === OV ? function(VV, GV, FV) {
            var kV = {
              width: VV.width + GV.width,
              height: VV.height + GV.height
            };
            return (0, yV.h)(kV, FV)
          }((0, fV.e)(lV, {
            fontSize: GV,
            letterSpacing: FV
          }), tV, wV) : (0, fV.e)(lV, {
            fontSize: GV,
            letterSpacing: FV
          })[OV]
        },
        AV = XV.length >= 2 ? (0, lV.v)(XV[1].coordinate - XV[0].coordinate) : 1,
        TV = function(VV, GV, FV) {
          var kV = "width" === FV,
            iV = VV.x,
            lV = VV.y,
            fV = VV.width,
            KV = VV.height;
          return 1 === GV ? {
            start: kV ? iV : lV,
            end: kV ? iV + fV : lV + KV
          } : {
            start: kV ? iV + fV : lV + KV,
            end: kV ? iV : lV
          }
        }(MV, AV, OV);
      return "equidistantPreserveStart" === eV ? function(VV, GV, FV, kV, iV) {
        for (var lV, fV = (kV || []).slice(), KV = GV.start, yV = GV.end, XV = 0, MV = 1, LV = KV, jV = function() {
            var GV = null === kV || void 0 === kV ? void 0 : kV[XV];
            if (void 0 === GV) return {
              v: IV(kV, MV)
            };
            var lV, fV = XV,
              jV = function() {
                return void 0 === lV && (lV = FV(GV, fV)), lV
              },
              RV = GV.coordinate,
              eV = 0 === XV || dV(VV, RV, jV, LV, yV);
            eV || (XV = 0, LV = KV, MV += 1), eV && (LV = RV + VV * (jV() / 2 + iV), XV += MV)
          }; MV <= fV.length;)
          if (lV = jV()) return lV.v;
        return []
      }(AV, TV, qV, XV, jV) : (oV = "preserveStart" === eV || "preserveStartEnd" === eV ? function(VV, GV, FV, kV, iV, lV) {
        var fV = (kV || []).slice(),
          KV = fV.length,
          yV = GV.start,
          IV = GV.end;
        if (lV) {
          var XV = kV[KV - 1],
            MV = FV(XV, KV - 1),
            jV = VV * (XV.coordinate + VV * MV / 2 - IV);
          fV[KV - 1] = XV = LV(LV({}, XV), {}, {
            tickCoord: jV > 0 ? XV.coordinate - jV * VV : XV.coordinate
          }), dV(VV, XV.tickCoord, (function() {
            return MV
          }), yV, IV) && (IV = XV.tickCoord - VV * (MV / 2 + iV), fV[KV - 1] = LV(LV({}, XV), {}, {
            isShow: !0
          }))
        }
        for (var RV = lV ? KV - 1 : KV, eV = function(GV) {
            var kV, lV = fV[GV],
              KV = function() {
                return void 0 === kV && (kV = FV(lV, GV)), kV
              };
            if (0 === GV) {
              var XV = VV * (lV.coordinate - VV * KV() / 2 - yV);
              fV[GV] = lV = LV(LV({}, lV), {}, {
                tickCoord: XV < 0 ? lV.coordinate - XV * VV : lV.coordinate
              })
            } else fV[GV] = lV = LV(LV({}, lV), {}, {
              tickCoord: lV.coordinate
            });
            dV(VV, lV.tickCoord, KV, yV, IV) && (yV = lV.tickCoord + VV * (KV() / 2 + iV), fV[GV] = LV(LV({}, lV), {}, {
              isShow: !0
            }))
          }, gV = 0; gV < RV; gV++) eV(gV);
        return fV
      }(AV, TV, qV, XV, jV, "preserveStartEnd" === eV) : function(VV, GV, FV, kV, iV) {
        for (var lV = (kV || []).slice(), fV = lV.length, KV = GV.start, yV = GV.end, IV = function(GV) {
            var kV, IV = lV[GV],
              XV = function() {
                return void 0 === kV && (kV = FV(IV, GV)), kV
              };
            if (GV === fV - 1) {
              var MV = VV * (IV.coordinate + VV * XV() / 2 - yV);
              lV[GV] = IV = LV(LV({}, IV), {}, {
                tickCoord: MV > 0 ? IV.coordinate - MV * VV : IV.coordinate
              })
            } else lV[GV] = IV = LV(LV({}, IV), {}, {
              tickCoord: IV.coordinate
            });
            dV(VV, IV.tickCoord, XV, KV, yV) && (yV = IV.tickCoord - VV * (XV() / 2 + iV), lV[GV] = LV(LV({}, IV), {}, {
              isShow: !0
            }))
          }, XV = fV - 1; XV >= 0; XV--) IV(XV);
        return lV
      }(AV, TV, qV, XV, jV), oV.filter((function(VV) {
        return VV.isShow
      })))
    }
  },
  9526: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => yV
    });
    var kV = FV(8564),
      iV = FV(9405),
      lV = FV(9505),
      fV = FV(9518),
      KV = FV(9373),
      yV = (0, kV.c)({
        chartName: "BarChart",
        GraphicalChild: iV.b,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: lV.c
        }, {
          axisType: "yAxis",
          AxisComp: fV.c
        }],
        formatAxisMap: KV.d
      })
  },
  8560: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iG
    });
    var kV = FV(8564),
      iV = FV(9495),
      lV = FV(9405),
      fV = FV(9500),
      KV = FV(76),
      yV = FV(9248),
      IV = FV(8512),
      dV = FV.n(IV),
      XV = FV(9325),
      MV = FV.n(XV),
      LV = FV(8353),
      jV = FV.n(LV),
      RV = FV(8168),
      eV = FV(9091),
      gV = FV(9413),
      YV = FV(8525),
      wV = FV(9099);

    function oV(VV) {
      return oV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, oV(VV)
    }

    function OV(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, pV(kV.key), kV)
      }
    }

    function tV(VV, GV, FV) {
      return GV = AV(GV),
        function(VV, GV) {
          if (GV && ("object" === oV(GV) || "function" === typeof GV)) return GV;
          if (void 0 !== GV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, qV() ? Reflect.construct(GV, FV || [], AV(VV).constructor) : GV.apply(VV, FV))
    }

    function qV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (qV = function() {
        return !!VV
      })()
    }

    function AV(VV) {
      return AV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, AV(VV)
    }

    function TV(VV, GV) {
      return TV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, GV) {
        return VV.__proto__ = GV, VV
      }, TV(VV, GV)
    }

    function cV(VV, GV, FV) {
      return (GV = pV(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function pV(VV) {
      var GV = function(VV, GV) {
        if ("object" != oV(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != oV(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == oV(GV) ? GV : GV + ""
    }
    var aV = function(VV) {
      function GV() {
        return function(VV, GV) {
          if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
        }(this, GV), tV(this, GV, arguments)
      }
      return function(VV, GV) {
        if ("function" !== typeof GV && null !== GV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(GV && GV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), GV && TV(VV, GV)
      }(GV, VV), FV = GV, (kV = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && OV(FV.prototype, kV), iV && OV(FV, iV), Object.defineProperty(FV, "prototype", {
        writable: !1
      }), FV;
      var FV, kV, iV
    }(KV.Component);
    cV(aV, "displayName", "ZAxis"), cV(aV, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var BV = FV(9491),
      mV = FV(9331),
      DV = FV(9409),
      CV = FV(8251),
      UV = FV(9265),
      JV = FV(8555),
      EV = FV(9173),
      uV = FV(9422),
      rV = ["option", "isActive"];

    function ZV() {
      return ZV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, ZV.apply(this, arguments)
    }

    function WV(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, kV)) {
            if (GV.indexOf(kV) >= 0) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }

    function vV(VV) {
      var GV = VV.option,
        FV = VV.isActive,
        kV = WV(VV, rV);
      return "string" === typeof GV ? KV.createElement(uV.c, ZV({
        option: KV.createElement(EV.b, ZV({
          type: GV
        }, kV)),
        isActive: FV,
        shapeType: "symbols"
      }, kV)) : KV.createElement(uV.c, ZV({
        option: GV,
        isActive: FV,
        shapeType: "symbols"
      }, kV))
    }

    function SV(VV) {
      return SV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, SV(VV)
    }

    function PV() {
      return PV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, PV.apply(this, arguments)
    }

    function HV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function nV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? HV(Object(FV), !0).forEach((function(GV) {
          hV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : HV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function xV(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, QV(kV.key), kV)
      }
    }

    function sV(VV, GV, FV) {
      return GV = zV(GV),
        function(VV, GV) {
          if (GV && ("object" === SV(GV) || "function" === typeof GV)) return GV;
          if (void 0 !== GV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, NV() ? Reflect.construct(GV, FV || [], zV(VV).constructor) : GV.apply(VV, FV))
    }

    function NV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (NV = function() {
        return !!VV
      })()
    }

    function zV(VV) {
      return zV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, zV(VV)
    }

    function bV(VV, GV) {
      return bV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, GV) {
        return VV.__proto__ = GV, VV
      }, bV(VV, GV)
    }

    function hV(VV, GV, FV) {
      return (GV = QV(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function QV(VV) {
      var GV = function(VV, GV) {
        if ("object" != SV(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != SV(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == SV(GV) ? GV : GV + ""
    }
    var VG = function(VV) {
      function GV() {
        var VV;
        ! function(VV, GV) {
          if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
        }(this, GV);
        for (var FV = arguments.length, kV = new Array(FV), iV = 0; iV < FV; iV++) kV[iV] = arguments[iV];
        return hV(VV = sV(this, GV, [].concat(kV)), "state", {
          isAnimationFinished: !1
        }), hV(VV, "handleAnimationEnd", (function() {
          VV.setState({
            isAnimationFinished: !0
          })
        })), hV(VV, "handleAnimationStart", (function() {
          VV.setState({
            isAnimationFinished: !1
          })
        })), hV(VV, "id", (0, CV.z)("recharts-scatter-")), VV
      }
      return function(VV, GV) {
        if ("function" !== typeof GV && null !== GV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(GV && GV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), GV && bV(VV, GV)
      }(GV, VV), FV = GV, kV = [{
        key: "renderSymbolsStatically",
        value: function(VV) {
          var GV = this,
            FV = this.props,
            kV = FV.shape,
            iV = FV.activeShape,
            lV = FV.activeIndex,
            fV = (0, YV.e)(this.props, !1);
          return VV.map((function(VV, FV) {
            var yV = lV === FV,
              IV = yV ? iV : kV,
              dV = nV(nV({}, fV), VV);
            return KV.createElement(eV.d, PV({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === VV || void 0 === VV ? void 0 : VV.cx, "-").concat(null === VV || void 0 === VV ? void 0 : VV.cy, "-").concat(null === VV || void 0 === VV ? void 0 : VV.size, "-").concat(FV)
            }, (0, JV.q)(GV.props, VV, FV), {
              role: "img"
            }), KV.createElement(vV, PV({
              option: IV,
              isActive: yV,
              key: "symbol-".concat(FV)
            }, dV)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var VV = this,
            GV = this.props,
            FV = GV.points,
            kV = GV.isAnimationActive,
            iV = GV.animationBegin,
            lV = GV.animationDuration,
            fV = GV.animationEasing,
            IV = GV.animationId,
            dV = this.state.prevPoints;
          return KV.createElement(yV.d, {
            EX: iV,
            duration: lV,
            isActive: kV,
            easing: fV,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(IV),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(GV) {
            var kV = GV.t,
              iV = FV.map((function(VV, GV) {
                var FV = dV && dV[GV];
                if (FV) {
                  var iV = (0, CV.o)(FV.cx, VV.cx),
                    lV = (0, CV.o)(FV.cy, VV.cy),
                    fV = (0, CV.o)(FV.size, VV.size);
                  return nV(nV({}, VV), {}, {
                    cx: iV(kV),
                    cy: lV(kV),
                    size: fV(kV)
                  })
                }
                var KV = (0, CV.o)(0, VV.size);
                return nV(nV({}, VV), {}, {
                  size: KV(kV)
                })
              }));
            return KV.createElement(eV.d, null, VV.renderSymbolsStatically(iV))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var VV = this.props,
            GV = VV.points,
            FV = VV.isAnimationActive,
            kV = this.state.prevPoints;
          return !(FV && GV && GV.length) || kV && MV()(kV, GV) ? this.renderSymbolsStatically(GV) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var VV = this.props,
            GV = VV.points,
            FV = VV.xAxis,
            kV = VV.yAxis,
            iV = VV.children,
            lV = (0, YV.i)(iV, mV.e);
          return lV ? lV.map((function(VV, iV) {
            var lV = VV.props,
              fV = lV.direction,
              yV = lV.dataKey;
            return KV.cloneElement(VV, {
              key: "".concat(fV, "-").concat(yV, "-").concat(GV[iV]),
              data: GV,
              xAxis: FV,
              yAxis: kV,
              layout: "x" === fV ? "vertical" : "horizontal",
              dataPointFormatter: function(VV, GV) {
                return {
                  x: VV.cx,
                  y: VV.cy,
                  value: "x" === fV ? +VV.node.x : +VV.node.y,
                  errorVal: (0, UV.ab)(VV, GV)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var VV, GV, FV = this.props,
            kV = FV.points,
            iV = FV.line,
            lV = FV.lineType,
            fV = FV.lineJointType,
            yV = (0, YV.e)(this.props, !1),
            IV = (0, YV.e)(iV, !1);
          if ("joint" === lV) VV = kV.map((function(VV) {
            return {
              x: VV.cx,
              y: VV.cy
            }
          }));
          else if ("fitting" === lV) {
            var dV = (0, CV.i)(kV),
              XV = dV.xmin,
              MV = dV.xmax,
              LV = dV.a,
              RV = dV.b,
              gV = function(VV) {
                return LV * VV + RV
              };
            VV = [{
              x: XV,
              y: gV(XV)
            }, {
              x: MV,
              y: gV(MV)
            }]
          }
          var wV = nV(nV(nV({}, yV), {}, {
            fill: "none",
            stroke: yV && yV.fill
          }, IV), {}, {
            points: VV
          });
          return GV = KV.isValidElement(iV) ? KV.cloneElement(iV, wV) : jV()(iV) ? iV(wV) : KV.createElement(BV.b, PV({}, wV, {
            type: fV
          })), KV.createElement(eV.d, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, GV)
        }
      }, {
        key: "render",
        value: function() {
          var VV = this.props,
            GV = VV.hide,
            FV = VV.points,
            kV = VV.line,
            iV = VV.className,
            lV = VV.xAxis,
            fV = VV.yAxis,
            yV = VV.left,
            IV = VV.top,
            XV = VV.width,
            MV = VV.height,
            LV = VV.id,
            jV = VV.isAnimationActive;
          if (GV || !FV || !FV.length) return null;
          var YV = this.state.isAnimationFinished,
            wV = (0, RV.c)("recharts-scatter", iV),
            oV = lV && lV.allowDataOverflow,
            OV = fV && fV.allowDataOverflow,
            tV = oV || OV,
            qV = dV()(LV) ? this.id : LV;
          return KV.createElement(eV.d, {
            className: wV,
            clipPath: tV ? "url(#clipPath-".concat(qV, ")") : null
          }, oV || OV ? KV.createElement("defs", null, KV.createElement("clipPath", {
            id: "clipPath-".concat(qV)
          }, KV.createElement("rect", {
            x: oV ? yV : yV - XV / 2,
            y: OV ? IV : IV - MV / 2,
            width: oV ? XV : 2 * XV,
            height: OV ? MV : 2 * MV
          }))) : null, kV && this.renderLine(), this.renderErrorBar(), KV.createElement(eV.d, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!jV || YV) && gV.e.renderCallByParent(this.props, FV))
        }
      }], iV = [{
        key: "getDerivedStateFromProps",
        value: function(VV, GV) {
          return VV.animationId !== GV.prevAnimationId ? {
            prevAnimationId: VV.animationId,
            curPoints: VV.points,
            prevPoints: GV.curPoints
          } : VV.points !== GV.curPoints ? {
            curPoints: VV.points
          } : null
        }
      }], kV && xV(FV.prototype, kV), iV && xV(FV, iV), Object.defineProperty(FV, "prototype", {
        writable: !1
      }), FV;
      var FV, kV, iV
    }(KV.PureComponent);
    hV(VG, "displayName", "Scatter"), hV(VG, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !wV.d.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), hV(VG, "getComposedData", (function(VV) {
      var GV = VV.xAxis,
        FV = VV.yAxis,
        kV = VV.zAxis,
        iV = VV.item,
        lV = VV.displayedData,
        fV = VV.xAxisTicks,
        KV = VV.yAxisTicks,
        yV = VV.offset,
        IV = iV.props.tooltipType,
        XV = (0, YV.i)(iV.props.children, DV.c),
        MV = dV()(GV.dataKey) ? iV.props.dataKey : GV.dataKey,
        LV = dV()(FV.dataKey) ? iV.props.dataKey : FV.dataKey,
        jV = kV && kV.dataKey,
        RV = kV ? kV.range : aV.defaultProps.range,
        eV = RV && RV[0],
        gV = GV.scale.bandwidth ? GV.scale.bandwidth() : 0,
        wV = FV.scale.bandwidth ? FV.scale.bandwidth() : 0,
        oV = lV.map((function(VV, lV) {
          var yV = (0, UV.ab)(VV, MV),
            RV = (0, UV.ab)(VV, LV),
            YV = !dV()(jV) && (0, UV.ab)(VV, jV) || "-",
            oV = [{
              name: dV()(GV.dataKey) ? iV.props.name : GV.name || GV.dataKey,
              unit: GV.unit || "",
              value: yV,
              payload: VV,
              dataKey: MV,
              type: IV
            }, {
              name: dV()(FV.dataKey) ? iV.props.name : FV.name || FV.dataKey,
              unit: FV.unit || "",
              value: RV,
              payload: VV,
              dataKey: LV,
              type: IV
            }];
          "-" !== YV && oV.push({
            name: kV.name || kV.dataKey,
            unit: kV.unit || "",
            value: YV,
            payload: VV,
            dataKey: jV,
            type: IV
          });
          var OV = (0, UV.z)({
              axis: GV,
              ticks: fV,
              bandSize: gV,
              entry: VV,
              index: lV,
              dataKey: MV
            }),
            tV = (0, UV.z)({
              axis: FV,
              ticks: KV,
              bandSize: wV,
              entry: VV,
              index: lV,
              dataKey: LV
            }),
            qV = "-" !== YV ? kV.scale(YV) : eV,
            AV = Math.sqrt(Math.max(qV, 0) / Math.PI);
          return nV(nV({}, VV), {}, {
            cx: OV,
            cy: tV,
            x: OV - AV,
            y: tV - AV,
            xAxis: GV,
            yAxis: FV,
            zAxis: kV,
            width: 2 * AV,
            height: 2 * AV,
            size: qV,
            node: {
              x: yV,
              y: RV,
              z: YV
            },
            tooltipPayload: oV,
            tooltipPosition: {
              x: OV,
              y: tV
            },
            payload: VV
          }, XV && XV[lV] && XV[lV].props)
        }));
      return nV({
        points: oV
      }, yV)
    }));
    var GG = FV(9505),
      FG = FV(9518),
      kG = FV(9373),
      iG = (0, kV.c)({
        chartName: "ComposedChart",
        GraphicalChild: [fV.d, iV.b, lV.b, VG],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: GG.c
        }, {
          axisType: "yAxis",
          AxisComp: FG.c
        }, {
          axisType: "zAxis",
          AxisComp: aV
        }],
        formatAxisMap: kG.d
      })
  },
  8564: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => ZF
    });
    var kV = FV(76),
      iV = FV(8512),
      lV = FV.n(iV),
      fV = FV(8353),
      KV = FV.n(fV),
      yV = FV(8573),
      IV = FV.n(yV),
      dV = FV(8269),
      XV = FV.n(dV),
      MV = FV(8618),
      LV = FV.n(MV),
      jV = FV(8174),
      RV = FV.n(jV),
      eV = FV(8168),
      gV = FV(9074),
      YV = FV(9083),
      wV = FV(9091),
      oV = FV(9097),
      OV = FV(9165),
      tV = FV(9240),
      qV = FV(9243),
      AV = FV(8525),
      TV = FV(9270),
      cV = FV(9255),
      pV = FV(9265),
      aV = FV(8251);

    function BV(VV) {
      return BV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, BV(VV)
    }

    function mV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function DV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? mV(Object(FV), !0).forEach((function(GV) {
          CV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : mV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function CV(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != BV(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != BV(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == BV(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }
    var UV = ["Webkit", "Moz", "O", "ms"];

    function JV(VV) {
      return JV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, JV(VV)
    }

    function EV() {
      return EV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, EV.apply(this, arguments)
    }

    function uV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function rV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? uV(Object(FV), !0).forEach((function(GV) {
          HV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : uV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function ZV(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, nV(kV.key), kV)
      }
    }

    function WV(VV, GV, FV) {
      return GV = SV(GV),
        function(VV, GV) {
          if (GV && ("object" === JV(GV) || "function" === typeof GV)) return GV;
          if (void 0 !== GV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, vV() ? Reflect.construct(GV, FV || [], SV(VV).constructor) : GV.apply(VV, FV))
    }

    function vV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (vV = function() {
        return !!VV
      })()
    }

    function SV(VV) {
      return SV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, SV(VV)
    }

    function PV(VV, GV) {
      return PV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, GV) {
        return VV.__proto__ = GV, VV
      }, PV(VV, GV)
    }

    function HV(VV, GV, FV) {
      return (GV = nV(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function nV(VV) {
      var GV = function(VV, GV) {
        if ("object" != JV(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != JV(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == JV(GV) ? GV : GV + ""
    }
    var xV = function(VV) {
        return VV.changedTouches && !!VV.changedTouches.length
      },
      sV = function(VV) {
        function GV(VV) {
          var FV;
          return function(VV, GV) {
            if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
          }(this, GV), HV(FV = WV(this, GV, [VV]), "handleDrag", (function(VV) {
            FV.leaveTimer && (clearTimeout(FV.leaveTimer), FV.leaveTimer = null), FV.state.isTravellerMoving ? FV.handleTravellerMove(VV) : FV.state.isSlideMoving && FV.handleSlideDrag(VV)
          })), HV(FV, "handleTouchMove", (function(VV) {
            null != VV.changedTouches && VV.changedTouches.length > 0 && FV.handleDrag(VV.changedTouches[0])
          })), HV(FV, "handleDragEnd", (function() {
            FV.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var VV = FV.props,
                GV = VV.endIndex,
                kV = VV.onDragEnd,
                iV = VV.startIndex;
              null === kV || void 0 === kV || kV({
                endIndex: GV,
                startIndex: iV
              })
            })), FV.detachDragEndListener()
          })), HV(FV, "handleLeaveWrapper", (function() {
            (FV.state.isTravellerMoving || FV.state.isSlideMoving) && (FV.leaveTimer = window.setTimeout(FV.handleDragEnd, FV.props.leaveTimeOut))
          })), HV(FV, "handleEnterSlideOrTraveller", (function() {
            FV.setState({
              isTextActive: !0
            })
          })), HV(FV, "handleLeaveSlideOrTraveller", (function() {
            FV.setState({
              isTextActive: !1
            })
          })), HV(FV, "handleSlideDragStart", (function(VV) {
            var GV = xV(VV) ? VV.changedTouches[0] : VV;
            FV.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: GV.pageX
            }), FV.attachDragEndListener()
          })), FV.travellerDragStartHandlers = {
            startX: FV.handleTravellerDragStart.bind(FV, "startX"),
            endX: FV.handleTravellerDragStart.bind(FV, "endX")
          }, FV.state = {}, FV
        }
        return function(VV, GV) {
          if ("function" !== typeof GV && null !== GV) throw new TypeError("Super expression must either be null or a function");
          VV.prototype = Object.create(GV && GV.prototype, {
            constructor: {
              value: VV,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(VV, "prototype", {
            writable: !1
          }), GV && PV(VV, GV)
        }(GV, VV), FV = GV, iV = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(VV) {
            var FV = VV.startX,
              kV = VV.endX,
              iV = this.state.scaleValues,
              lV = this.props,
              fV = lV.gap,
              KV = lV.data.length - 1,
              yV = Math.min(FV, kV),
              IV = Math.max(FV, kV),
              dV = GV.getIndexInRange(iV, yV),
              XV = GV.getIndexInRange(iV, IV);
            return {
              startIndex: dV - dV % fV,
              endIndex: XV === KV ? KV : XV - XV % fV
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(VV) {
            var GV = this.props,
              FV = GV.data,
              kV = GV.tickFormatter,
              iV = GV.dataKey,
              lV = (0, pV.ab)(FV[VV], iV, VV);
            return KV()(kV) ? kV(lV, VV) : lV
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
          value: function(VV) {
            var GV = this.state,
              FV = GV.slideMoveStartX,
              kV = GV.startX,
              iV = GV.endX,
              lV = this.props,
              fV = lV.x,
              KV = lV.width,
              yV = lV.travellerWidth,
              IV = lV.startIndex,
              dV = lV.endIndex,
              XV = lV.onChange,
              MV = VV.pageX - FV;
            MV > 0 ? MV = Math.min(MV, fV + KV - yV - iV, fV + KV - yV - kV) : MV < 0 && (MV = Math.max(MV, fV - kV, fV - iV));
            var LV = this.getIndex({
              startX: kV + MV,
              endX: iV + MV
            });
            LV.startIndex === IV && LV.endIndex === dV || !XV || XV(LV), this.setState({
              startX: kV + MV,
              endX: iV + MV,
              slideMoveStartX: VV.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(VV, GV) {
            var FV = xV(GV) ? GV.changedTouches[0] : GV;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: VV,
              brushMoveStartX: FV.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(VV) {
            var GV = this.state,
              FV = GV.brushMoveStartX,
              kV = GV.movingTravellerId,
              iV = GV.endX,
              lV = GV.startX,
              fV = this.state[kV],
              KV = this.props,
              yV = KV.x,
              IV = KV.width,
              dV = KV.travellerWidth,
              XV = KV.onChange,
              MV = KV.gap,
              LV = KV.data,
              jV = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              RV = VV.pageX - FV;
            RV > 0 ? RV = Math.min(RV, yV + IV - dV - fV) : RV < 0 && (RV = Math.max(RV, yV - fV)), jV[kV] = fV + RV;
            var eV = this.getIndex(jV),
              gV = eV.startIndex,
              YV = eV.endIndex;
            this.setState(HV(HV({}, kV, fV + RV), "brushMoveStartX", VV.pageX), (function() {
              XV && function() {
                var VV = LV.length - 1;
                return "startX" === kV && (iV > lV ? gV % MV === 0 : YV % MV === 0) || iV < lV && YV === VV || "endX" === kV && (iV > lV ? YV % MV === 0 : gV % MV === 0) || iV > lV && YV === VV
              }() && XV(eV)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(VV, GV) {
            var FV = this,
              kV = this.state,
              iV = kV.scaleValues,
              lV = kV.startX,
              fV = kV.endX,
              KV = this.state[GV],
              yV = iV.indexOf(KV);
            if (-1 !== yV) {
              var IV = yV + VV;
              if (!(-1 === IV || IV >= iV.length)) {
                var dV = iV[IV];
                "startX" === GV && dV >= fV || "endX" === GV && dV <= lV || this.setState(HV({}, GV, dV), (function() {
                  FV.props.onChange(FV.getIndex({
                    startX: FV.state.startX,
                    endX: FV.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var VV = this.props,
              GV = VV.x,
              FV = VV.y,
              iV = VV.width,
              lV = VV.height,
              fV = VV.fill,
              KV = VV.stroke;
            return kV.createElement("rect", {
              stroke: KV,
              fill: fV,
              x: GV,
              y: FV,
              width: iV,
              height: lV
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var VV = this.props,
              GV = VV.x,
              FV = VV.y,
              iV = VV.width,
              lV = VV.height,
              fV = VV.data,
              KV = VV.children,
              yV = VV.padding,
              IV = kV.Children.only(KV);
            return IV ? kV.cloneElement(IV, {
              x: GV,
              y: FV,
              width: iV,
              height: lV,
              margin: yV,
              compact: !0,
              data: fV
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(VV, FV) {
            var iV, lV, fV = this,
              KV = this.props,
              yV = KV.y,
              IV = KV.travellerWidth,
              dV = KV.height,
              XV = KV.traveller,
              MV = KV.ariaLabel,
              LV = KV.data,
              jV = KV.startIndex,
              RV = KV.endIndex,
              eV = Math.max(VV, this.props.x),
              gV = rV(rV({}, (0, AV.e)(this.props, !1)), {}, {
                x: eV,
                y: yV,
                width: IV,
                height: dV
              }),
              YV = MV || "Min value: ".concat(null === (iV = LV[jV]) || void 0 === iV ? void 0 : iV.name, ", Max value: ").concat(null === (lV = LV[RV]) || void 0 === lV ? void 0 : lV.name);
            return kV.createElement(wV.d, {
              tabIndex: 0,
              role: "slider",
              "aria-label": YV,
              "aria-valuenow": VV,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[FV],
              onTouchStart: this.travellerDragStartHandlers[FV],
              onKeyDown: function(VV) {
                ["ArrowLeft", "ArrowRight"].includes(VV.key) && (VV.preventDefault(), VV.stopPropagation(), fV.handleTravellerMoveKeyboard("ArrowRight" === VV.key ? 1 : -1, FV))
              },
              onFocus: function() {
                fV.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                fV.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, GV.renderTraveller(XV, gV))
          }
        }, {
          key: "renderSlide",
          value: function(VV, GV) {
            var FV = this.props,
              iV = FV.y,
              lV = FV.height,
              fV = FV.stroke,
              KV = FV.travellerWidth,
              yV = Math.min(VV, GV) + KV,
              IV = Math.max(Math.abs(GV - VV) - KV, 0);
            return kV.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: fV,
              fillOpacity: .2,
              x: yV,
              y: iV,
              width: IV,
              height: lV
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var VV = this.props,
              GV = VV.startIndex,
              FV = VV.endIndex,
              iV = VV.y,
              lV = VV.height,
              fV = VV.travellerWidth,
              KV = VV.stroke,
              yV = this.state,
              IV = yV.startX,
              dV = yV.endX,
              XV = {
                pointerEvents: "none",
                fill: KV
              };
            return kV.createElement(wV.d, {
              className: "recharts-brush-texts"
            }, kV.createElement(cV.e, EV({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(IV, dV) - 5,
              y: iV + lV / 2
            }, XV), this.getTextOfTick(GV)), kV.createElement(cV.e, EV({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(IV, dV) + fV + 5,
              y: iV + lV / 2
            }, XV), this.getTextOfTick(FV)))
          }
        }, {
          key: "render",
          value: function() {
            var VV = this.props,
              GV = VV.data,
              FV = VV.className,
              iV = VV.children,
              lV = VV.x,
              fV = VV.y,
              KV = VV.width,
              yV = VV.height,
              IV = VV.alwaysShowText,
              dV = this.state,
              XV = dV.startX,
              MV = dV.endX,
              LV = dV.isTextActive,
              jV = dV.isSlideMoving,
              RV = dV.isTravellerMoving,
              gV = dV.isTravellerFocused;
            if (!GV || !GV.length || !(0, aV.s)(lV) || !(0, aV.s)(fV) || !(0, aV.s)(KV) || !(0, aV.s)(yV) || KV <= 0 || yV <= 0) return null;
            var YV = (0, eV.c)("recharts-brush", FV),
              oV = 1 === kV.Children.count(iV),
              OV = function(VV, GV) {
                if (!VV) return null;
                var FV = VV.replace(/(\w)/, (function(VV) {
                    return VV.toUpperCase()
                  })),
                  kV = UV.reduce((function(VV, kV) {
                    return DV(DV({}, VV), {}, CV({}, kV + FV, GV))
                  }), {});
                return kV[VV] = GV, kV
              }("userSelect", "none");
            return kV.createElement(wV.d, {
              className: YV,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: OV
            }, this.renderBackground(), oV && this.renderPanorama(), this.renderSlide(XV, MV), this.renderTravellerLayer(XV, "startX"), this.renderTravellerLayer(MV, "endX"), (LV || jV || RV || gV || IV) && this.renderText())
          }
        }], lV = [{
          key: "renderDefaultTraveller",
          value: function(VV) {
            var GV = VV.x,
              FV = VV.y,
              iV = VV.width,
              lV = VV.height,
              fV = VV.stroke,
              KV = Math.floor(FV + lV / 2) - 1;
            return kV.createElement(kV.Fragment, null, kV.createElement("rect", {
              x: GV,
              y: FV,
              width: iV,
              height: lV,
              fill: fV,
              stroke: "none"
            }), kV.createElement("line", {
              x1: GV + 1,
              y1: KV,
              x2: GV + iV - 1,
              y2: KV,
              fill: "none",
              stroke: "#fff"
            }), kV.createElement("line", {
              x1: GV + 1,
              y1: KV + 2,
              x2: GV + iV - 1,
              y2: KV + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(VV, FV) {
            return kV.isValidElement(VV) ? kV.cloneElement(VV, FV) : KV()(VV) ? VV(FV) : GV.renderDefaultTraveller(FV)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(VV, GV) {
            var FV = VV.data,
              kV = VV.width,
              iV = VV.x,
              lV = VV.travellerWidth,
              fV = VV.updateId,
              KV = VV.startIndex,
              yV = VV.endIndex;
            if (FV !== GV.prevData || fV !== GV.prevUpdateId) return rV({
              prevData: FV,
              prevTravellerWidth: lV,
              prevUpdateId: fV,
              prevX: iV,
              prevWidth: kV
            }, FV && FV.length ? function(VV) {
              var GV = VV.data,
                FV = VV.startIndex,
                kV = VV.endIndex,
                iV = VV.x,
                lV = VV.width,
                fV = VV.travellerWidth;
              if (!GV || !GV.length) return {};
              var KV = GV.length,
                yV = (0, TV.c)().domain(IV()(0, KV)).range([iV, iV + lV - fV]),
                dV = yV.domain().map((function(VV) {
                  return yV(VV)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: yV(FV),
                endX: yV(kV),
                scale: yV,
                scaleValues: dV
              }
            }({
              data: FV,
              width: kV,
              x: iV,
              travellerWidth: lV,
              startIndex: KV,
              endIndex: yV
            }) : {
              scale: null,
              scaleValues: null
            });
            if (GV.scale && (kV !== GV.prevWidth || iV !== GV.prevX || lV !== GV.prevTravellerWidth)) {
              GV.scale.range([iV, iV + kV - lV]);
              var dV = GV.scale.domain().map((function(VV) {
                return GV.scale(VV)
              }));
              return {
                prevData: FV,
                prevTravellerWidth: lV,
                prevUpdateId: fV,
                prevX: iV,
                prevWidth: kV,
                startX: GV.scale(VV.startIndex),
                endX: GV.scale(VV.endIndex),
                scaleValues: dV
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(VV, GV) {
            for (var FV = 0, kV = VV.length - 1; kV - FV > 1;) {
              var iV = Math.floor((FV + kV) / 2);
              VV[iV] > GV ? kV = iV : FV = iV
            }
            return GV >= VV[kV] ? kV : FV
          }
        }], iV && ZV(FV.prototype, iV), lV && ZV(FV, lV), Object.defineProperty(FV, "prototype", {
          writable: !1
        }), FV;
        var FV, iV, lV
      }(kV.PureComponent);
    HV(sV, "displayName", "Brush"), HV(sV, "defaultProps", {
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
    var NV = FV(9259),
      zV = FV(9340),
      bV = FV(9356),
      hV = FV(9369),
      QV = FV(9373),
      VG = FV(8518);

    function GG() {
      return GG = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, GG.apply(this, arguments)
    }

    function FG(VV) {
      return FG = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, FG(VV)
    }

    function kG(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function iG(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? kG(Object(FV), !0).forEach((function(GV) {
          dG(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : kG(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function lG(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, XG(kV.key), kV)
      }
    }

    function fG(VV, GV, FV) {
      return GV = yG(GV),
        function(VV, GV) {
          if (GV && ("object" === FG(GV) || "function" === typeof GV)) return GV;
          if (void 0 !== GV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, KG() ? Reflect.construct(GV, FV || [], yG(VV).constructor) : GV.apply(VV, FV))
    }

    function KG() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (KG = function() {
        return !!VV
      })()
    }

    function yG(VV) {
      return yG = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, yG(VV)
    }

    function IG(VV, GV) {
      return IG = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, GV) {
        return VV.__proto__ = GV, VV
      }, IG(VV, GV)
    }

    function dG(VV, GV, FV) {
      return (GV = XG(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function XG(VV) {
      var GV = function(VV, GV) {
        if ("object" != FG(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != FG(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == FG(GV) ? GV : GV + ""
    }
    var MG = function(VV) {
      function GV() {
        return function(VV, GV) {
          if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
        }(this, GV), fG(this, GV, arguments)
      }
      return function(VV, GV) {
        if ("function" !== typeof GV && null !== GV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(GV && GV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), GV && IG(VV, GV)
      }(GV, VV), FV = GV, (iV = [{
        key: "render",
        value: function() {
          var VV = this.props,
            FV = VV.x,
            iV = VV.y,
            lV = VV.r,
            fV = VV.alwaysShow,
            KV = VV.clipPathId,
            yV = (0, aV.q)(FV),
            IV = (0, aV.q)(iV);
          if ((0, VG.b)(void 0 === fV, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !yV || !IV) return null;
          var dV = function(VV) {
            var GV = VV.x,
              FV = VV.y,
              kV = VV.xAxis,
              iV = VV.yAxis,
              lV = (0, QV.b)({
                x: kV.scale,
                y: iV.scale
              }),
              fV = lV.apply({
                x: GV,
                y: FV
              }, {
                bandAware: !0
              });
            return (0, hV.d)(VV, "discard") && !lV.isInRange(fV) ? null : fV
          }(this.props);
          if (!dV) return null;
          var XV = dV.x,
            MV = dV.y,
            LV = this.props,
            jV = LV.shape,
            RV = LV.className,
            gV = iG(iG({
              clipPath: (0, hV.d)(this.props, "hidden") ? "url(#".concat(KV, ")") : void 0
            }, (0, AV.e)(this.props, !0)), {}, {
              cx: XV,
              cy: MV
            });
          return kV.createElement(wV.d, {
            className: (0, eV.c)("recharts-reference-dot", RV)
          }, GV.renderDot(jV, gV), bV.e.renderCallByParent(this.props, {
            x: XV - lV,
            y: MV - lV,
            width: 2 * lV,
            height: 2 * lV
          }))
        }
      }]) && lG(FV.prototype, iV), lV && lG(FV, lV), Object.defineProperty(FV, "prototype", {
        writable: !1
      }), FV;
      var FV, iV, lV
    }(kV.Component);
    dG(MG, "displayName", "ReferenceDot"), dG(MG, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), dG(MG, "renderDot", (function(VV, GV) {
      return kV.isValidElement(VV) ? kV.cloneElement(VV, GV) : KV()(VV) ? VV(GV) : kV.createElement(tV.c, GG({}, GV, {
        cx: GV.cx,
        cy: GV.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var LG = FV(9445);

    function jG() {
      return jG = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, jG.apply(this, arguments)
    }

    function RG(VV) {
      return RG = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, RG(VV)
    }

    function eG(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function gG(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? eG(Object(FV), !0).forEach((function(GV) {
          qG(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : eG(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function YG(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, AG(kV.key), kV)
      }
    }

    function wG(VV, GV, FV) {
      return GV = OG(GV),
        function(VV, GV) {
          if (GV && ("object" === RG(GV) || "function" === typeof GV)) return GV;
          if (void 0 !== GV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, oG() ? Reflect.construct(GV, FV || [], OG(VV).constructor) : GV.apply(VV, FV))
    }

    function oG() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (oG = function() {
        return !!VV
      })()
    }

    function OG(VV) {
      return OG = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, OG(VV)
    }

    function tG(VV, GV) {
      return tG = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, GV) {
        return VV.__proto__ = GV, VV
      }, tG(VV, GV)
    }

    function qG(VV, GV, FV) {
      return (GV = AG(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function AG(VV) {
      var GV = function(VV, GV) {
        if ("object" != RG(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != RG(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == RG(GV) ? GV : GV + ""
    }
    var TG = function(VV) {
      function GV() {
        return function(VV, GV) {
          if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
        }(this, GV), wG(this, GV, arguments)
      }
      return function(VV, GV) {
        if ("function" !== typeof GV && null !== GV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(GV && GV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), GV && tG(VV, GV)
      }(GV, VV), FV = GV, (iV = [{
        key: "render",
        value: function() {
          var VV = this.props,
            FV = VV.x1,
            iV = VV.x2,
            lV = VV.y1,
            fV = VV.y2,
            KV = VV.className,
            yV = VV.alwaysShow,
            IV = VV.clipPathId;
          (0, VG.b)(void 0 === yV, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var dV = (0, aV.q)(FV),
            XV = (0, aV.q)(iV),
            MV = (0, aV.q)(lV),
            LV = (0, aV.q)(fV),
            jV = this.props.shape;
          if (!dV && !XV && !MV && !LV && !jV) return null;
          var RV = function(VV, GV, FV, kV, iV) {
            var lV = iV.x1,
              fV = iV.x2,
              KV = iV.y1,
              yV = iV.y2,
              IV = iV.xAxis,
              dV = iV.yAxis;
            if (!IV || !dV) return null;
            var XV = (0, QV.b)({
                x: IV.scale,
                y: dV.scale
              }),
              MV = {
                x: VV ? XV.x.apply(lV, {
                  position: "start"
                }) : XV.x.rangeMin,
                y: FV ? XV.y.apply(KV, {
                  position: "start"
                }) : XV.y.rangeMin
              },
              LV = {
                x: GV ? XV.x.apply(fV, {
                  position: "end"
                }) : XV.x.rangeMax,
                y: kV ? XV.y.apply(yV, {
                  position: "end"
                }) : XV.y.rangeMax
              };
            return !(0, hV.d)(iV, "discard") || XV.isInRange(MV) && XV.isInRange(LV) ? (0, QV.p)(MV, LV) : null
          }(dV, XV, MV, LV, this.props);
          if (!RV && !jV) return null;
          var gV = (0, hV.d)(this.props, "hidden") ? "url(#".concat(IV, ")") : void 0;
          return kV.createElement(wV.d, {
            className: (0, eV.c)("recharts-reference-area", KV)
          }, GV.renderRect(jV, gG(gG({
            clipPath: gV
          }, (0, AV.e)(this.props, !0)), RV)), bV.e.renderCallByParent(this.props, RV))
        }
      }]) && YG(FV.prototype, iV), lV && YG(FV, lV), Object.defineProperty(FV, "prototype", {
        writable: !1
      }), FV;
      var FV, iV, lV
    }(kV.Component);

    function cG(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return pG(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || function(VV, GV) {
        if (!VV) return;
        if ("string" === typeof VV) return pG(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === FV && VV.constructor && (FV = VV.constructor.name);
        if ("Map" === FV || "Set" === FV) return Array.from(VV);
        if ("Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV)) return pG(VV, GV)
      }(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function pG(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }
    qG(TG, "displayName", "ReferenceArea"), qG(TG, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), qG(TG, "renderRect", (function(VV, GV) {
      return kV.isValidElement(VV) ? kV.cloneElement(VV, GV) : KV()(VV) ? VV(GV) : kV.createElement(qV.e, jG({}, GV, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var aG = function(VV, GV, FV, kV, iV) {
        var lV = (0, AV.i)(VV, LG.b),
          fV = (0, AV.i)(VV, MG),
          KV = [].concat(cG(lV), cG(fV)),
          yV = (0, AV.i)(VV, TG),
          IV = "".concat(kV, "Id"),
          dV = kV[0],
          XV = GV;
        if (KV.length && (XV = KV.reduce((function(VV, GV) {
            if (GV.props[IV] === FV && (0, hV.d)(GV.props, "extendDomain") && (0, aV.s)(GV.props[dV])) {
              var kV = GV.props[dV];
              return [Math.min(VV[0], kV), Math.max(VV[1], kV)]
            }
            return VV
          }), XV)), yV.length) {
          var MV = "".concat(dV, "1"),
            LV = "".concat(dV, "2");
          XV = yV.reduce((function(VV, GV) {
            if (GV.props[IV] === FV && (0, hV.d)(GV.props, "extendDomain") && (0, aV.s)(GV.props[MV]) && (0, aV.s)(GV.props[LV])) {
              var kV = GV.props[MV],
                iV = GV.props[LV];
              return [Math.min(VV[0], kV, iV), Math.max(VV[1], kV, iV)]
            }
            return VV
          }), XV)
        }
        return iV && iV.length && (XV = iV.reduce((function(VV, GV) {
          return (0, aV.s)(GV) ? [Math.min(VV[0], GV), Math.max(VV[1], GV)] : VV
        }), XV)), XV
      },
      BG = FV(9361),
      mG = FV(8549),
      DG = FV(34),
      CG = new(FV.n(DG)()),
      UG = "recharts.syncMouseEvents",
      JG = FV(8555);

    function EG(VV) {
      return EG = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, EG(VV)
    }

    function uG(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, ZG(kV.key), kV)
      }
    }

    function rG(VV, GV, FV) {
      return (GV = ZG(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function ZG(VV) {
      var GV = function(VV, GV) {
        if ("object" != EG(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != EG(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == EG(GV) ? GV : GV + ""
    }
    var WG = function() {
      return VV = function VV() {
        ! function(VV, GV) {
          if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
        }(this, VV), rG(this, "activeIndex", 0), rG(this, "coordinateList", []), rG(this, "layout", "horizontal")
      }, (GV = [{
        key: "setDetails",
        value: function(VV) {
          var GV, FV = VV.coordinateList,
            kV = void 0 === FV ? null : FV,
            iV = VV.container,
            lV = void 0 === iV ? null : iV,
            fV = VV.layout,
            KV = void 0 === fV ? null : fV,
            yV = VV.offset,
            IV = void 0 === yV ? null : yV,
            dV = VV.mouseHandlerCallback,
            XV = void 0 === dV ? null : dV;
          this.coordinateList = null !== (GV = null !== kV && void 0 !== kV ? kV : this.coordinateList) && void 0 !== GV ? GV : [], this.container = null !== lV && void 0 !== lV ? lV : this.container, this.layout = null !== KV && void 0 !== KV ? KV : this.layout, this.offset = null !== IV && void 0 !== IV ? IV : this.offset, this.mouseHandlerCallback = null !== XV && void 0 !== XV ? XV : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(VV) {
          if (0 !== this.coordinateList.length) switch (VV.key) {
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
        value: function(VV) {
          this.activeIndex = VV
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var VV, GV;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var FV = this.container.getBoundingClientRect(),
              kV = FV.x,
              iV = FV.y,
              lV = FV.height,
              fV = this.coordinateList[this.activeIndex].coordinate,
              KV = (null === (VV = window) || void 0 === VV ? void 0 : VV.scrollX) || 0,
              yV = (null === (GV = window) || void 0 === GV ? void 0 : GV.scrollY) || 0,
              IV = kV + fV + KV,
              dV = iV + this.offset.top + lV / 2 + yV;
            this.mouseHandlerCallback({
              pageX: IV,
              pageY: dV
            })
          }
        }
      }]) && uG(VV.prototype, GV), FV && uG(VV, FV), Object.defineProperty(VV, "prototype", {
        writable: !1
      }), VV;
      var VV, GV, FV
    }();
    var vG = FV(9422),
      SG = FV(9491);

    function PG(VV) {
      return PG = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, PG(VV)
    }
    var HG = ["x", "y", "top", "left", "width", "height", "className"];

    function nG() {
      return nG = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, nG.apply(this, arguments)
    }

    function xG(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function sG(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != PG(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != PG(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == PG(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function NG(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, kV)) {
            if (GV.indexOf(kV) >= 0) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }
    var zG = function(VV, GV, FV, kV, iV, lV) {
        return "M".concat(VV, ",").concat(iV, "v").concat(kV, "M").concat(lV, ",").concat(GV, "h").concat(FV)
      },
      bG = function(VV) {
        var GV = VV.x,
          FV = void 0 === GV ? 0 : GV,
          iV = VV.y,
          lV = void 0 === iV ? 0 : iV,
          fV = VV.top,
          KV = void 0 === fV ? 0 : fV,
          yV = VV.left,
          IV = void 0 === yV ? 0 : yV,
          dV = VV.width,
          XV = void 0 === dV ? 0 : dV,
          MV = VV.height,
          LV = void 0 === MV ? 0 : MV,
          jV = VV.className,
          RV = function(VV) {
            for (var GV = 1; GV < arguments.length; GV++) {
              var FV = null != arguments[GV] ? arguments[GV] : {};
              GV % 2 ? xG(Object(FV), !0).forEach((function(GV) {
                sG(VV, GV, FV[GV])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : xG(Object(FV)).forEach((function(GV) {
                Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
              }))
            }
            return VV
          }({
            x: FV,
            y: lV,
            top: KV,
            left: IV,
            width: XV,
            height: LV
          }, NG(VV, HG));
        return (0, aV.s)(FV) && (0, aV.s)(lV) && (0, aV.s)(XV) && (0, aV.s)(LV) && (0, aV.s)(KV) && (0, aV.s)(IV) ? kV.createElement("path", nG({}, (0, AV.e)(RV, !0), {
          className: (0, eV.c)("recharts-cross", jV),
          d: zG(FV, lV, XV, LV, KV, IV)
        })) : null
      };

    function hG(VV) {
      var GV = VV.cx,
        FV = VV.cy,
        kV = VV.radius,
        iV = VV.startAngle,
        lV = VV.endAngle;
      return {
        points: [(0, BG.j)(GV, FV, kV, iV), (0, BG.j)(GV, FV, kV, lV)],
        cx: GV,
        cy: FV,
        radius: kV,
        startAngle: iV,
        endAngle: lV
      }
    }
    var QG = FV(9442);

    function VF(VV, GV, FV) {
      var kV, iV, lV, fV;
      if ("horizontal" === VV) lV = kV = GV.x, iV = FV.top, fV = FV.top + FV.height;
      else if ("vertical" === VV) fV = iV = GV.y, kV = FV.left, lV = FV.left + FV.width;
      else if (null != GV.cx && null != GV.cy) {
        if ("centric" !== VV) return hG(GV);
        var KV = GV.cx,
          yV = GV.cy,
          IV = GV.innerRadius,
          dV = GV.outerRadius,
          XV = GV.angle,
          MV = (0, BG.j)(KV, yV, IV, XV),
          LV = (0, BG.j)(KV, yV, dV, XV);
        kV = MV.x, iV = MV.y, lV = LV.x, fV = LV.y
      }
      return [{
        x: kV,
        y: iV
      }, {
        x: lV,
        y: fV
      }]
    }

    function GF(VV) {
      return GF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, GF(VV)
    }

    function FF(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function kF(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? FF(Object(FV), !0).forEach((function(GV) {
          iF(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : FF(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function iF(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != GF(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != GF(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == GF(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function lF(VV) {
      var GV, FV, iV, lV = VV.element,
        fV = VV.tooltipEventType,
        KV = VV.isActive,
        yV = VV.activeCoordinate,
        IV = VV.activePayload,
        dV = VV.offset,
        XV = VV.activeTooltipIndex,
        MV = VV.tooltipAxisBandSize,
        LV = VV.layout,
        jV = VV.chartName,
        RV = null !== (GV = lV.props.cursor) && void 0 !== GV ? GV : null === (FV = lV.type.defaultProps) || void 0 === FV ? void 0 : FV.cursor;
      if (!lV || !RV || !KV || !yV || "ScatterChart" !== jV && "axis" !== fV) return null;
      var gV = SG.b;
      if ("ScatterChart" === jV) iV = yV, gV = bG;
      else if ("BarChart" === jV) iV = function(VV, GV, FV, kV) {
        var iV = kV / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === VV ? GV.x - iV : FV.left + .5,
          y: "horizontal" === VV ? FV.top + .5 : GV.y - iV,
          width: "horizontal" === VV ? kV : FV.width - 1,
          height: "horizontal" === VV ? FV.height - 1 : kV
        }
      }(LV, yV, dV, MV), gV = qV.e;
      else if ("radial" === LV) {
        var YV = hG(yV),
          wV = YV.cx,
          oV = YV.cy,
          OV = YV.radius;
        iV = {
          cx: wV,
          cy: oV,
          startAngle: YV.startAngle,
          endAngle: YV.endAngle,
          innerRadius: OV,
          outerRadius: OV
        }, gV = QG.c
      } else iV = {
        points: VF(LV, yV, dV)
      }, gV = SG.b;
      var tV = kF(kF(kF(kF({
        stroke: "#ccc",
        pointerEvents: "none"
      }, dV), iV), (0, AV.e)(RV, !1)), {}, {
        payload: IV,
        payloadIndex: XV,
        className: (0, eV.c)("recharts-tooltip-cursor", RV.className)
      });
      return (0, kV.isValidElement)(RV) ? (0, kV.cloneElement)(RV, tV) : (0, kV.createElement)(gV, tV)
    }
    var fF = FV(9462),
      KF = ["item"],
      yF = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function IF(VV) {
      return IF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, IF(VV)
    }

    function dF() {
      return dF = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, dF.apply(this, arguments)
    }

    function XF(VV, GV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, GV) {
        var FV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != FV) {
          var kV, iV, lV, fV, KV = [],
            yV = !0,
            IV = !1;
          try {
            if (lV = (FV = FV.call(VV)).next, 0 === GV) {
              if (Object(FV) !== FV) return;
              yV = !1
            } else
              for (; !(yV = (kV = lV.call(FV)).done) && (KV.push(kV.value), KV.length !== GV); yV = !0);
          } catch (VV) {
            IV = !0, iV = VV
          } finally {
            try {
              if (!yV && null != FV.return && (fV = FV.return(), Object(fV) !== fV)) return
            } finally {
              if (IV) throw iV
            }
          }
          return KV
        }
      }(VV, GV) || wF(VV, GV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function MF(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, kV)) {
            if (GV.indexOf(kV) >= 0) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }

    function LF(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, AF(kV.key), kV)
      }
    }

    function jF(VV, GV, FV) {
      return GV = eF(GV),
        function(VV, GV) {
          if (GV && ("object" === IF(GV) || "function" === typeof GV)) return GV;
          if (void 0 !== GV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, RF() ? Reflect.construct(GV, FV || [], eF(VV).constructor) : GV.apply(VV, FV))
    }

    function RF() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (RF = function() {
        return !!VV
      })()
    }

    function eF(VV) {
      return eF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, eF(VV)
    }

    function gF(VV, GV) {
      return gF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, GV) {
        return VV.__proto__ = GV, VV
      }, gF(VV, GV)
    }

    function YF(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return oF(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || wF(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function wF(VV, GV) {
      if (VV) {
        if ("string" === typeof VV) return oF(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        return "Object" === FV && VV.constructor && (FV = VV.constructor.name), "Map" === FV || "Set" === FV ? Array.from(VV) : "Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV) ? oF(VV, GV) : void 0
      }
    }

    function oF(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }

    function OF(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function tF(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? OF(Object(FV), !0).forEach((function(GV) {
          qF(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : OF(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function qF(VV, GV, FV) {
      return (GV = AF(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function AF(VV) {
      var GV = function(VV, GV) {
        if ("object" != IF(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != IF(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == IF(GV) ? GV : GV + ""
    }
    var TF = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      cF = {
        width: "100%",
        height: "100%"
      },
      pF = {
        x: 0,
        y: 0
      };

    function aF(VV) {
      return VV
    }
    var BF = function(VV, GV) {
      var FV = GV.graphicalItems,
        kV = GV.dataStartIndex,
        iV = GV.dataEndIndex,
        lV = (null !== FV && void 0 !== FV ? FV : []).reduce((function(VV, GV) {
          var FV = GV.props.data;
          return FV && FV.length ? [].concat(YF(VV), YF(FV)) : VV
        }), []);
      return lV.length > 0 ? lV : VV && VV.length && (0, aV.s)(kV) && (0, aV.s)(iV) ? VV.slice(kV, iV + 1) : []
    };

    function mF(VV) {
      return "number" === VV ? [0, "auto"] : void 0
    }
    var DF = function(VV, GV, FV, kV) {
        var iV = VV.graphicalItems,
          lV = VV.tooltipAxis,
          fV = BF(GV, VV);
        return FV < 0 || !iV || !iV.length || FV >= fV.length ? null : iV.reduce((function(iV, KV) {
          var yV, IV, dV = null !== (yV = KV.props.data) && void 0 !== yV ? yV : GV;
          if (dV && VV.dataStartIndex + VV.dataEndIndex !== 0 && VV.dataEndIndex - VV.dataStartIndex >= FV && (dV = dV.slice(VV.dataStartIndex, VV.dataEndIndex + 1)), lV.dataKey && !lV.allowDuplicatedCategory) {
            var XV = void 0 === dV ? fV : dV;
            IV = (0, aV.g)(XV, lV.dataKey, kV)
          } else IV = dV && dV[FV] || fV[FV];
          return IV ? [].concat(YF(iV), [(0, pV.Y)(KV, IV)]) : iV
        }), [])
      },
      CF = function(VV, GV, FV, kV) {
        var iV = kV || {
            x: VV.chartX,
            y: VV.chartY
          },
          lV = function(VV, GV) {
            return "horizontal" === GV ? VV.x : "vertical" === GV ? VV.y : "centric" === GV ? VV.angle : VV.radius
          }(iV, FV),
          fV = VV.orderedTooltipTicks,
          KV = VV.tooltipAxis,
          yV = VV.tooltipTicks,
          IV = (0, pV.d)(lV, fV, yV, KV);
        if (IV >= 0 && yV) {
          var dV = yV[IV] && yV[IV].value,
            XV = DF(VV, GV, IV, dV),
            MV = function(VV, GV, FV, kV) {
              var iV = GV.find((function(VV) {
                return VV && VV.index === FV
              }));
              if (iV) {
                if ("horizontal" === VV) return {
                  x: iV.coordinate,
                  y: kV.y
                };
                if ("vertical" === VV) return {
                  x: kV.x,
                  y: iV.coordinate
                };
                if ("centric" === VV) {
                  var lV = iV.coordinate,
                    fV = kV.radius;
                  return tF(tF(tF({}, kV), (0, BG.j)(kV.cx, kV.cy, fV, lV)), {}, {
                    angle: lV,
                    radius: fV
                  })
                }
                var KV = iV.coordinate,
                  yV = kV.angle;
                return tF(tF(tF({}, kV), (0, BG.j)(kV.cx, kV.cy, KV, yV)), {}, {
                  angle: yV,
                  radius: KV
                })
              }
              return pF
            }(FV, fV, IV, iV);
          return {
            activeTooltipIndex: IV,
            activeLabel: dV,
            activePayload: XV,
            activeCoordinate: MV
          }
        }
        return null
      },
      UF = function(VV, GV) {
        var FV = GV.axes,
          kV = GV.graphicalItems,
          iV = GV.axisType,
          fV = GV.axisIdKey,
          KV = GV.stackGroups,
          yV = GV.dataStartIndex,
          dV = GV.dataEndIndex,
          XV = VV.layout,
          MV = VV.children,
          LV = VV.stackOffset,
          jV = (0, pV.db)(XV, iV);
        return FV.reduce((function(GV, FV) {
          var RV, eV = void 0 !== FV.type.defaultProps ? tF(tF({}, FV.type.defaultProps), FV.props) : FV.props,
            gV = eV.type,
            YV = eV.dataKey,
            wV = eV.allowDataOverflow,
            oV = eV.allowDuplicatedCategory,
            OV = eV.scale,
            tV = eV.ticks,
            qV = eV.includeHidden,
            AV = eV[fV];
          if (GV[AV]) return GV;
          var TV, cV, BV, mV = BF(VV.data, {
              graphicalItems: kV.filter((function(VV) {
                var GV;
                return (fV in VV.props ? VV.props[fV] : null === (GV = VV.type.defaultProps) || void 0 === GV ? void 0 : GV[fV]) === AV
              })),
              dataStartIndex: yV,
              dataEndIndex: dV
            }),
            DV = mV.length;
          (function(VV, GV, FV) {
            if ("number" === FV && !0 === GV && Array.isArray(VV)) {
              var kV = null === VV || void 0 === VV ? void 0 : VV[0],
                iV = null === VV || void 0 === VV ? void 0 : VV[1];
              if (kV && iV && (0, aV.s)(kV) && (0, aV.s)(iV)) return !0
            }
            return !1
          })(eV.domain, wV, gV) && (TV = (0, pV.ob)(eV.domain, null, wV), !jV || "number" !== gV && "auto" === OV || (BV = (0, pV.G)(mV, YV, "category")));
          var CV = mF(gV);
          if (!TV || 0 === TV.length) {
            var UV, JV = null !== (UV = eV.domain) && void 0 !== UV ? UV : CV;
            if (YV) {
              if (TV = (0, pV.G)(mV, YV, gV), "category" === gV && jV) {
                var EV = (0, aV.l)(TV);
                oV && EV ? (cV = TV, TV = IV()(0, DV)) : oV || (TV = (0, pV.hb)(JV, TV, FV).reduce((function(VV, GV) {
                  return VV.indexOf(GV) >= 0 ? VV : [].concat(YF(VV), [GV])
                }), []))
              } else if ("category" === gV) TV = oV ? TV.filter((function(VV) {
                return "" !== VV && !lV()(VV)
              })) : (0, pV.hb)(JV, TV, FV).reduce((function(VV, GV) {
                return VV.indexOf(GV) >= 0 || "" === GV || lV()(GV) ? VV : [].concat(YF(VV), [GV])
              }), []);
              else if ("number" === gV) {
                var uV = (0, pV.ib)(mV, kV.filter((function(VV) {
                  var GV, FV, kV = fV in VV.props ? VV.props[fV] : null === (GV = VV.type.defaultProps) || void 0 === GV ? void 0 : GV[fV],
                    iV = "hide" in VV.props ? VV.props.hide : null === (FV = VV.type.defaultProps) || void 0 === FV ? void 0 : FV.hide;
                  return kV === AV && (qV || !iV)
                })), YV, iV, XV);
                uV && (TV = uV)
              }!jV || "number" !== gV && "auto" === OV || (BV = (0, pV.G)(mV, YV, "category"))
            } else TV = jV ? IV()(0, DV) : KV && KV[AV] && KV[AV].hasStack && "number" === gV ? "expand" === LV ? [0, 1] : (0, pV.I)(KV[AV].stackGroups, yV, dV) : (0, pV.H)(mV, kV.filter((function(VV) {
              var GV = fV in VV.props ? VV.props[fV] : VV.type.defaultProps[fV],
                FV = "hide" in VV.props ? VV.props.hide : VV.type.defaultProps.hide;
              return GV === AV && (qV || !FV)
            })), gV, XV, !0);
            if ("number" === gV) TV = aG(MV, TV, AV, iV, tV), JV && (TV = (0, pV.ob)(JV, TV, wV));
            else if ("category" === gV && JV) {
              var rV = JV;
              TV.every((function(VV) {
                return rV.indexOf(VV) >= 0
              })) && (TV = rV)
            }
          }
          return tF(tF({}, GV), {}, qF({}, AV, tF(tF({}, eV), {}, {
            axisType: iV,
            domain: TV,
            categoricalDomain: BV,
            duplicateDomain: cV,
            originalDomain: null !== (RV = eV.domain) && void 0 !== RV ? RV : CV,
            isCategorical: jV,
            layout: XV
          })))
        }), {})
      },
      JF = function(VV, GV) {
        var FV = GV.axisType,
          kV = void 0 === FV ? "xAxis" : FV,
          iV = GV.AxisComp,
          lV = GV.graphicalItems,
          fV = GV.stackGroups,
          KV = GV.dataStartIndex,
          yV = GV.dataEndIndex,
          dV = VV.children,
          MV = "".concat(kV, "Id"),
          LV = (0, AV.i)(dV, iV),
          jV = {};
        return LV && LV.length ? jV = UF(VV, {
          axes: LV,
          graphicalItems: lV,
          axisType: kV,
          axisIdKey: MV,
          stackGroups: fV,
          dataStartIndex: KV,
          dataEndIndex: yV
        }) : lV && lV.length && (jV = function(VV, GV) {
          var FV = GV.graphicalItems,
            kV = GV.Axis,
            iV = GV.axisType,
            lV = GV.axisIdKey,
            fV = GV.stackGroups,
            KV = GV.dataStartIndex,
            yV = GV.dataEndIndex,
            dV = VV.layout,
            MV = VV.children,
            LV = BF(VV.data, {
              graphicalItems: FV,
              dataStartIndex: KV,
              dataEndIndex: yV
            }),
            jV = LV.length,
            RV = (0, pV.db)(dV, iV),
            eV = -1;
          return FV.reduce((function(VV, GV) {
            var gV, YV = (void 0 !== GV.type.defaultProps ? tF(tF({}, GV.type.defaultProps), GV.props) : GV.props)[lV],
              wV = mF("number");
            return VV[YV] ? VV : (eV++, RV ? gV = IV()(0, jV) : fV && fV[YV] && fV[YV].hasStack ? (gV = (0, pV.I)(fV[YV].stackGroups, KV, yV), gV = aG(MV, gV, YV, iV)) : (gV = (0, pV.ob)(wV, (0, pV.H)(LV, FV.filter((function(VV) {
              var GV, FV, kV = lV in VV.props ? VV.props[lV] : null === (GV = VV.type.defaultProps) || void 0 === GV ? void 0 : GV[lV],
                iV = "hide" in VV.props ? VV.props.hide : null === (FV = VV.type.defaultProps) || void 0 === FV ? void 0 : FV.hide;
              return kV === YV && !iV
            })), "number", dV), kV.defaultProps.allowDataOverflow), gV = aG(MV, gV, YV, iV)), tF(tF({}, VV), {}, qF({}, YV, tF(tF({
              axisType: iV
            }, kV.defaultProps), {}, {
              hide: !0,
              orientation: XV()(TF, "".concat(iV, ".").concat(eV % 2), null),
              domain: gV,
              originalDomain: wV,
              isCategorical: RV,
              layout: dV
            }))))
          }), {})
        }(VV, {
          Axis: iV,
          graphicalItems: lV,
          axisType: kV,
          axisIdKey: MV,
          stackGroups: fV,
          dataStartIndex: KV,
          dataEndIndex: yV
        })), jV
      },
      EF = function(VV) {
        var GV = VV.children,
          FV = VV.defaultShowTooltip,
          kV = (0, AV.m)(GV, sV),
          iV = 0,
          lV = 0;
        return VV.data && 0 !== VV.data.length && (lV = VV.data.length - 1), kV && kV.props && (kV.props.startIndex >= 0 && (iV = kV.props.startIndex), kV.props.endIndex >= 0 && (lV = kV.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: iV,
          dataEndIndex: lV,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(FV)
        }
      },
      uF = function(VV) {
        return "horizontal" === VV ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === VV ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === VV ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      rF = function(VV, GV) {
        return "xAxis" === GV ? VV[GV].width : "yAxis" === GV ? VV[GV].height : void 0
      },
      ZF = function(VV) {
        var GV = VV.chartName,
          FV = VV.GraphicalChild,
          iV = VV.defaultTooltipEventType,
          fV = void 0 === iV ? "axis" : iV,
          yV = VV.validateTooltipEventTypes,
          IV = void 0 === yV ? ["axis"] : yV,
          dV = VV.axisComponents,
          MV = VV.legendContent,
          jV = VV.formatAxisMap,
          TV = VV.defaultProps,
          cV = function(VV, GV) {
            var FV = GV.graphicalItems,
              kV = GV.stackGroups,
              iV = GV.offset,
              fV = GV.updateId,
              KV = GV.dataStartIndex,
              yV = GV.dataEndIndex,
              IV = VV.barSize,
              XV = VV.layout,
              MV = VV.barGap,
              LV = VV.barCategoryGap,
              jV = VV.maxBarSize,
              RV = uF(XV),
              eV = RV.numericAxisName,
              YV = RV.cateAxisName,
              wV = function(VV) {
                return !(!VV || !VV.length) && VV.some((function(VV) {
                  var GV = (0, AV.p)(VV && VV.type);
                  return GV && GV.indexOf("Bar") >= 0
                }))
              }(FV),
              oV = [];
            return FV.forEach((function(FV, RV) {
              var OV = BF(VV.data, {
                  graphicalItems: [FV],
                  dataStartIndex: KV,
                  dataEndIndex: yV
                }),
                tV = void 0 !== FV.type.defaultProps ? tF(tF({}, FV.type.defaultProps), FV.props) : FV.props,
                qV = tV.dataKey,
                TV = tV.maxBarSize,
                cV = tV["".concat(eV, "Id")],
                aV = tV["".concat(YV, "Id")],
                BV = dV.reduce((function(VV, FV) {
                  var kV = GV["".concat(FV.axisType, "Map")],
                    iV = tV["".concat(FV.axisType, "Id")];
                  kV && kV[iV] || "zAxis" === FV.axisType || (0, gV.e)(!1);
                  var lV = kV[iV];
                  return tF(tF({}, VV), {}, qF(qF({}, FV.axisType, lV), "".concat(FV.axisType, "Ticks"), (0, pV.R)(lV)))
                }), {}),
                mV = BV[YV],
                DV = BV["".concat(YV, "Ticks")],
                CV = kV && kV[cV] && kV[cV].hasStack && (0, pV.Q)(FV, kV[cV].stackGroups),
                UV = (0, AV.p)(FV.type).indexOf("Bar") >= 0,
                JV = (0, pV.m)(mV, DV),
                EV = [],
                uV = wV && (0, pV.r)({
                  barSize: IV,
                  stackGroups: kV,
                  totalSize: rF(BV, YV)
                });
              if (UV) {
                var rV, ZV, WV = lV()(TV) ? jV : TV,
                  vV = null !== (rV = null !== (ZV = (0, pV.m)(mV, DV, !0)) && void 0 !== ZV ? ZV : WV) && void 0 !== rV ? rV : 0;
                EV = (0, pV.q)({
                  barGap: MV,
                  barCategoryGap: LV,
                  bandSize: vV !== JV ? vV : JV,
                  sizeList: uV[aV],
                  maxBarSize: WV
                }), vV !== JV && (EV = EV.map((function(VV) {
                  return tF(tF({}, VV), {}, {
                    position: tF(tF({}, VV.position), {}, {
                      offset: VV.position.offset - vV / 2
                    })
                  })
                })))
              }
              var SV = FV && FV.type && FV.type.getComposedData;
              SV && oV.push({
                props: tF(tF({}, SV(tF(tF({}, BV), {}, {
                  displayedData: OV,
                  props: VV,
                  dataKey: qV,
                  item: FV,
                  bandSize: JV,
                  barPosition: EV,
                  offset: iV,
                  stackedData: CV,
                  layout: XV,
                  dataStartIndex: KV,
                  dataEndIndex: yV
                }))), {}, qF(qF(qF({
                  key: FV.key || "item-".concat(RV)
                }, eV, BV[eV]), YV, BV[YV]), "animationId", fV)),
                childIndex: (0, AV.y)(FV, VV.children),
                item: FV
              })
            })), oV
          },
          BV = function(VV, kV) {
            var iV = VV.props,
              lV = VV.dataStartIndex,
              fV = VV.dataEndIndex,
              KV = VV.updateId;
            if (!(0, AV.A)({
                props: iV
              })) return null;
            var yV = iV.children,
              IV = iV.layout,
              MV = iV.stackOffset,
              RV = iV.data,
              eV = iV.reverseStackOrder,
              gV = uF(IV),
              YV = gV.numericAxisName,
              wV = gV.cateAxisName,
              oV = (0, AV.i)(yV, FV),
              tV = (0, pV.M)(RV, oV, "".concat(YV, "Id"), "".concat(wV, "Id"), MV, eV),
              qV = dV.reduce((function(VV, GV) {
                var FV = "".concat(GV.axisType, "Map");
                return tF(tF({}, VV), {}, qF({}, FV, JF(iV, tF(tF({}, GV), {}, {
                  graphicalItems: oV,
                  stackGroups: GV.axisType === YV && tV,
                  dataStartIndex: lV,
                  dataEndIndex: fV
                }))))
              }), {}),
              TV = function(VV, GV) {
                var FV = VV.props,
                  kV = VV.graphicalItems,
                  iV = VV.xAxisMap,
                  lV = void 0 === iV ? {} : iV,
                  fV = VV.yAxisMap,
                  KV = void 0 === fV ? {} : fV,
                  yV = FV.width,
                  IV = FV.height,
                  dV = FV.children,
                  MV = FV.margin || {},
                  LV = (0, AV.m)(dV, sV),
                  jV = (0, AV.m)(dV, OV.e),
                  RV = Object.keys(KV).reduce((function(VV, GV) {
                    var FV = KV[GV],
                      kV = FV.orientation;
                    return FV.mirror || FV.hide ? VV : tF(tF({}, VV), {}, qF({}, kV, VV[kV] + FV.width))
                  }), {
                    left: MV.left || 0,
                    right: MV.right || 0
                  }),
                  eV = Object.keys(lV).reduce((function(VV, GV) {
                    var FV = lV[GV],
                      kV = FV.orientation;
                    return FV.mirror || FV.hide ? VV : tF(tF({}, VV), {}, qF({}, kV, XV()(VV, "".concat(kV)) + FV.height))
                  }), {
                    top: MV.top || 0,
                    bottom: MV.bottom || 0
                  }),
                  gV = tF(tF({}, eV), RV),
                  YV = gV.bottom;
                LV && (gV.bottom += LV.props.height || sV.defaultProps.height), jV && GV && (gV = (0, pV.b)(gV, kV, FV, GV));
                var wV = yV - gV.left - gV.right,
                  oV = IV - gV.top - gV.bottom;
                return tF(tF({
                  brushBottom: YV
                }, gV), {}, {
                  width: Math.max(wV, 0),
                  height: Math.max(oV, 0)
                })
              }(tF(tF({}, qV), {}, {
                props: iV,
                graphicalItems: oV
              }), null === kV || void 0 === kV ? void 0 : kV.legendBBox);
            Object.keys(qV).forEach((function(VV) {
              qV[VV] = jV(iV, qV[VV], TV, VV.replace("Map", ""), GV)
            }));
            var BV = function(VV) {
                var GV = (0, aV.h)(VV),
                  FV = (0, pV.R)(GV, !1, !0);
                return {
                  tooltipTicks: FV,
                  orderedTooltipTicks: LV()(FV, (function(VV) {
                    return VV.coordinate
                  })),
                  tooltipAxis: GV,
                  tooltipAxisBandSize: (0, pV.m)(GV, FV)
                }
              }(qV["".concat(wV, "Map")]),
              mV = cV(iV, tF(tF({}, qV), {}, {
                dataStartIndex: lV,
                dataEndIndex: fV,
                updateId: KV,
                graphicalItems: oV,
                stackGroups: tV,
                offset: TV
              }));
            return tF(tF({
              formattedGraphicalItems: mV,
              graphicalItems: oV,
              offset: TV,
              stackGroups: tV
            }, BV), qV)
          },
          mV = function(VV) {
            function FV(VV) {
              var iV, fV, yV;
              return function(VV, GV) {
                if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
              }(this, FV), qF(yV = jF(this, FV, [VV]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), qF(yV, "accessibilityManager", new WG), qF(yV, "handleLegendBBoxUpdate", (function(VV) {
                if (VV) {
                  var GV = yV.state,
                    FV = GV.dataStartIndex,
                    kV = GV.dataEndIndex,
                    iV = GV.updateId;
                  yV.setState(tF({
                    legendBBox: VV
                  }, BV({
                    props: yV.props,
                    dataStartIndex: FV,
                    dataEndIndex: kV,
                    updateId: iV
                  }, tF(tF({}, yV.state), {}, {
                    legendBBox: VV
                  }))))
                }
              })), qF(yV, "handleReceiveSyncEvent", (function(VV, GV, FV) {
                if (yV.props.syncId === VV) {
                  if (FV === yV.eventEmitterSymbol && "function" !== typeof yV.props.syncMethod) return;
                  yV.applySyncEvent(GV)
                }
              })), qF(yV, "handleBrushChange", (function(VV) {
                var GV = VV.startIndex,
                  FV = VV.endIndex;
                if (GV !== yV.state.dataStartIndex || FV !== yV.state.dataEndIndex) {
                  var kV = yV.state.updateId;
                  yV.setState((function() {
                    return tF({
                      dataStartIndex: GV,
                      dataEndIndex: FV
                    }, BV({
                      props: yV.props,
                      dataStartIndex: GV,
                      dataEndIndex: FV,
                      updateId: kV
                    }, yV.state))
                  })), yV.triggerSyncEvent({
                    dataStartIndex: GV,
                    dataEndIndex: FV
                  })
                }
              })), qF(yV, "handleMouseEnter", (function(VV) {
                var GV = yV.getMouseInfo(VV);
                if (GV) {
                  var FV = tF(tF({}, GV), {}, {
                    isTooltipActive: !0
                  });
                  yV.setState(FV), yV.triggerSyncEvent(FV);
                  var kV = yV.props.onMouseEnter;
                  KV()(kV) && kV(FV, VV)
                }
              })), qF(yV, "triggeredAfterMouseMove", (function(VV) {
                var GV = yV.getMouseInfo(VV),
                  FV = GV ? tF(tF({}, GV), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                yV.setState(FV), yV.triggerSyncEvent(FV);
                var kV = yV.props.onMouseMove;
                KV()(kV) && kV(FV, VV)
              })), qF(yV, "handleItemMouseEnter", (function(VV) {
                yV.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: VV,
                    activePayload: VV.tooltipPayload,
                    activeCoordinate: VV.tooltipPosition || {
                      x: VV.cx,
                      y: VV.cy
                    }
                  }
                }))
              })), qF(yV, "handleItemMouseLeave", (function() {
                yV.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), qF(yV, "handleMouseMove", (function(VV) {
                VV.persist(), yV.throttleTriggeredAfterMouseMove(VV)
              })), qF(yV, "handleMouseLeave", (function(VV) {
                yV.throttleTriggeredAfterMouseMove.cancel();
                var GV = {
                  isTooltipActive: !1
                };
                yV.setState(GV), yV.triggerSyncEvent(GV);
                var FV = yV.props.onMouseLeave;
                KV()(FV) && FV(GV, VV)
              })), qF(yV, "handleOuterEvent", (function(VV) {
                var GV, FV = (0, AV.q)(VV),
                  kV = XV()(yV.props, "".concat(FV));
                FV && KV()(kV) && kV(null !== (GV = /.*touch.*/i.test(FV) ? yV.getMouseInfo(VV.changedTouches[0]) : yV.getMouseInfo(VV)) && void 0 !== GV ? GV : {}, VV)
              })), qF(yV, "handleClick", (function(VV) {
                var GV = yV.getMouseInfo(VV);
                if (GV) {
                  var FV = tF(tF({}, GV), {}, {
                    isTooltipActive: !0
                  });
                  yV.setState(FV), yV.triggerSyncEvent(FV);
                  var kV = yV.props.onClick;
                  KV()(kV) && kV(FV, VV)
                }
              })), qF(yV, "handleMouseDown", (function(VV) {
                var GV = yV.props.onMouseDown;
                KV()(GV) && GV(yV.getMouseInfo(VV), VV)
              })), qF(yV, "handleMouseUp", (function(VV) {
                var GV = yV.props.onMouseUp;
                KV()(GV) && GV(yV.getMouseInfo(VV), VV)
              })), qF(yV, "handleTouchMove", (function(VV) {
                null != VV.changedTouches && VV.changedTouches.length > 0 && yV.throttleTriggeredAfterMouseMove(VV.changedTouches[0])
              })), qF(yV, "handleTouchStart", (function(VV) {
                null != VV.changedTouches && VV.changedTouches.length > 0 && yV.handleMouseDown(VV.changedTouches[0])
              })), qF(yV, "handleTouchEnd", (function(VV) {
                null != VV.changedTouches && VV.changedTouches.length > 0 && yV.handleMouseUp(VV.changedTouches[0])
              })), qF(yV, "handleDoubleClick", (function(VV) {
                var GV = yV.props.onDoubleClick;
                KV()(GV) && GV(yV.getMouseInfo(VV), VV)
              })), qF(yV, "handleContextMenu", (function(VV) {
                var GV = yV.props.onContextMenu;
                KV()(GV) && GV(yV.getMouseInfo(VV), VV)
              })), qF(yV, "triggerSyncEvent", (function(VV) {
                void 0 !== yV.props.syncId && CG.emit(UG, yV.props.syncId, VV, yV.eventEmitterSymbol)
              })), qF(yV, "applySyncEvent", (function(VV) {
                var GV = yV.props,
                  FV = GV.layout,
                  kV = GV.syncMethod,
                  iV = yV.state.updateId,
                  lV = VV.dataStartIndex,
                  fV = VV.dataEndIndex;
                if (void 0 !== VV.dataStartIndex || void 0 !== VV.dataEndIndex) yV.setState(tF({
                  dataStartIndex: lV,
                  dataEndIndex: fV
                }, BV({
                  props: yV.props,
                  dataStartIndex: lV,
                  dataEndIndex: fV,
                  updateId: iV
                }, yV.state)));
                else if (void 0 !== VV.activeTooltipIndex) {
                  var KV = VV.chartX,
                    IV = VV.chartY,
                    dV = VV.activeTooltipIndex,
                    XV = yV.state,
                    MV = XV.offset,
                    LV = XV.tooltipTicks;
                  if (!MV) return;
                  if ("function" === typeof kV) dV = kV(LV, VV);
                  else if ("value" === kV) {
                    dV = -1;
                    for (var jV = 0; jV < LV.length; jV++)
                      if (LV[jV].value === VV.activeLabel) {
                        dV = jV;
                        break
                      }
                  }
                  var RV = tF(tF({}, MV), {}, {
                      x: MV.left,
                      y: MV.top
                    }),
                    eV = Math.min(KV, RV.x + RV.width),
                    gV = Math.min(IV, RV.y + RV.height),
                    YV = LV[dV] && LV[dV].value,
                    wV = DF(yV.state, yV.props.data, dV),
                    oV = LV[dV] ? {
                      x: "horizontal" === FV ? LV[dV].coordinate : eV,
                      y: "horizontal" === FV ? gV : LV[dV].coordinate
                    } : pF;
                  yV.setState(tF(tF({}, VV), {}, {
                    activeLabel: YV,
                    activeCoordinate: oV,
                    activePayload: wV,
                    activeTooltipIndex: dV
                  }))
                } else yV.setState(VV)
              })), qF(yV, "renderCursor", (function(VV) {
                var FV, iV = yV.state,
                  lV = iV.isTooltipActive,
                  fV = iV.activeCoordinate,
                  KV = iV.activePayload,
                  IV = iV.offset,
                  dV = iV.activeTooltipIndex,
                  XV = iV.tooltipAxisBandSize,
                  MV = yV.getTooltipEventType(),
                  LV = null !== (FV = VV.props.active) && void 0 !== FV ? FV : lV,
                  jV = yV.props.layout,
                  RV = VV.key || "_recharts-cursor";
                return kV.createElement(lF, {
                  key: RV,
                  activeCoordinate: fV,
                  activePayload: KV,
                  activeTooltipIndex: dV,
                  chartName: GV,
                  element: VV,
                  isActive: LV,
                  layout: jV,
                  offset: IV,
                  tooltipAxisBandSize: XV,
                  tooltipEventType: MV
                })
              })), qF(yV, "renderPolarAxis", (function(VV, GV, FV) {
                var iV = XV()(VV, "type.axisType"),
                  lV = XV()(yV.state, "".concat(iV, "Map")),
                  fV = VV.type.defaultProps,
                  KV = void 0 !== fV ? tF(tF({}, fV), VV.props) : VV.props,
                  IV = lV && lV[KV["".concat(iV, "Id")]];
                return (0, kV.cloneElement)(VV, tF(tF({}, IV), {}, {
                  className: (0, eV.c)(iV, IV.className),
                  key: VV.key || "".concat(GV, "-").concat(FV),
                  ticks: (0, pV.R)(IV, !0)
                }))
              })), qF(yV, "renderPolarGrid", (function(VV) {
                var GV = VV.props,
                  FV = GV.radialLines,
                  iV = GV.polarAngles,
                  lV = GV.polarRadius,
                  fV = yV.state,
                  KV = fV.radiusAxisMap,
                  IV = fV.angleAxisMap,
                  dV = (0, aV.h)(KV),
                  XV = (0, aV.h)(IV),
                  MV = XV.cx,
                  LV = XV.cy,
                  jV = XV.innerRadius,
                  RV = XV.outerRadius;
                return (0, kV.cloneElement)(VV, {
                  polarAngles: Array.isArray(iV) ? iV : (0, pV.R)(XV, !0).map((function(VV) {
                    return VV.coordinate
                  })),
                  polarRadius: Array.isArray(lV) ? lV : (0, pV.R)(dV, !0).map((function(VV) {
                    return VV.coordinate
                  })),
                  cx: MV,
                  cy: LV,
                  innerRadius: jV,
                  outerRadius: RV,
                  key: VV.key || "polar-grid",
                  radialLines: FV
                })
              })), qF(yV, "renderLegend", (function() {
                var VV = yV.state.formattedGraphicalItems,
                  GV = yV.props,
                  FV = GV.children,
                  iV = GV.width,
                  lV = GV.height,
                  fV = yV.props.margin || {},
                  KV = iV - (fV.left || 0) - (fV.right || 0),
                  IV = (0, zV.b)({
                    children: FV,
                    formattedGraphicalItems: VV,
                    legendWidth: KV,
                    legendContent: MV
                  });
                if (!IV) return null;
                var dV = IV.item,
                  XV = MF(IV, KF);
                return (0, kV.cloneElement)(dV, tF(tF({}, XV), {}, {
                  chartWidth: iV,
                  chartHeight: lV,
                  margin: fV,
                  onBBoxUpdate: yV.handleLegendBBoxUpdate
                }))
              })), qF(yV, "renderTooltip", (function() {
                var VV, GV = yV.props,
                  FV = GV.children,
                  iV = GV.accessibilityLayer,
                  lV = (0, AV.m)(FV, oV.b);
                if (!lV) return null;
                var fV = yV.state,
                  KV = fV.isTooltipActive,
                  IV = fV.activeCoordinate,
                  dV = fV.activePayload,
                  XV = fV.activeLabel,
                  MV = fV.offset,
                  LV = null !== (VV = lV.props.active) && void 0 !== VV ? VV : KV;
                return (0, kV.cloneElement)(lV, {
                  viewBox: tF(tF({}, MV), {}, {
                    x: MV.left,
                    y: MV.top
                  }),
                  active: LV,
                  label: XV,
                  payload: LV ? dV : [],
                  coordinate: IV,
                  accessibilityLayer: iV
                })
              })), qF(yV, "renderBrush", (function(VV) {
                var GV = yV.props,
                  FV = GV.margin,
                  iV = GV.data,
                  lV = yV.state,
                  fV = lV.offset,
                  KV = lV.dataStartIndex,
                  IV = lV.dataEndIndex,
                  dV = lV.updateId;
                return (0, kV.cloneElement)(VV, {
                  key: VV.key || "_recharts-brush",
                  onChange: (0, pV.f)(yV.handleBrushChange, VV.props.onChange),
                  data: iV,
                  x: (0, aV.s)(VV.props.x) ? VV.props.x : fV.left,
                  y: (0, aV.s)(VV.props.y) ? VV.props.y : fV.top + fV.height + fV.brushBottom - (FV.bottom || 0),
                  width: (0, aV.s)(VV.props.width) ? VV.props.width : fV.width,
                  startIndex: KV,
                  endIndex: IV,
                  updateId: "brush-".concat(dV)
                })
              })), qF(yV, "renderReferenceElement", (function(VV, GV, FV) {
                if (!VV) return null;
                var iV = yV.clipPathId,
                  lV = yV.state,
                  fV = lV.xAxisMap,
                  KV = lV.yAxisMap,
                  IV = lV.offset,
                  dV = VV.type.defaultProps || {},
                  XV = VV.props,
                  MV = XV.xAxisId,
                  LV = void 0 === MV ? dV.xAxisId : MV,
                  jV = XV.yAxisId,
                  RV = void 0 === jV ? dV.yAxisId : jV;
                return (0, kV.cloneElement)(VV, {
                  key: VV.key || "".concat(GV, "-").concat(FV),
                  xAxis: fV[LV],
                  yAxis: KV[RV],
                  viewBox: {
                    x: IV.left,
                    y: IV.top,
                    width: IV.width,
                    height: IV.height
                  },
                  clipPathId: iV
                })
              })), qF(yV, "renderActivePoints", (function(VV) {
                var GV = VV.item,
                  kV = VV.activePoint,
                  iV = VV.basePoint,
                  lV = VV.childIndex,
                  fV = VV.isRange,
                  KV = [],
                  yV = GV.props.key,
                  IV = void 0 !== GV.item.type.defaultProps ? tF(tF({}, GV.item.type.defaultProps), GV.item.props) : GV.item.props,
                  dV = IV.activeDot,
                  XV = tF(tF({
                    index: lV,
                    dataKey: IV.dataKey,
                    cx: kV.x,
                    cy: kV.y,
                    r: 4,
                    fill: (0, pV.J)(GV.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: kV.payload,
                    value: kV.value
                  }, (0, AV.e)(dV, !1)), (0, JG.o)(dV));
                return KV.push(FV.renderActiveDot(dV, XV, "".concat(yV, "-activePoint-").concat(lV))), iV ? KV.push(FV.renderActiveDot(dV, tF(tF({}, XV), {}, {
                  cx: iV.x,
                  cy: iV.y
                }), "".concat(yV, "-basePoint-").concat(lV))) : fV && KV.push(null), KV
              })), qF(yV, "renderGraphicChild", (function(VV, GV, FV) {
                var iV = yV.filterFormatItem(VV, GV, FV);
                if (!iV) return null;
                var fV = yV.getTooltipEventType(),
                  KV = yV.state,
                  IV = KV.isTooltipActive,
                  dV = KV.tooltipAxis,
                  XV = KV.activeTooltipIndex,
                  MV = KV.activeLabel,
                  LV = yV.props.children,
                  jV = (0, AV.m)(LV, oV.b),
                  RV = iV.props,
                  eV = RV.points,
                  gV = RV.isRange,
                  YV = RV.baseLine,
                  wV = void 0 !== iV.item.type.defaultProps ? tF(tF({}, iV.item.type.defaultProps), iV.item.props) : iV.item.props,
                  OV = wV.activeDot,
                  tV = wV.hide,
                  qV = wV.activeBar,
                  TV = wV.activeShape,
                  cV = Boolean(!tV && IV && jV && (OV || qV || TV)),
                  BV = {};
                "axis" !== fV && jV && "click" === jV.props.trigger ? BV = {
                  onClick: (0, pV.f)(yV.handleItemMouseEnter, VV.props.onClick)
                } : "axis" !== fV && (BV = {
                  onMouseLeave: (0, pV.f)(yV.handleItemMouseLeave, VV.props.onMouseLeave),
                  onMouseEnter: (0, pV.f)(yV.handleItemMouseEnter, VV.props.onMouseEnter)
                });
                var mV = (0, kV.cloneElement)(VV, tF(tF({}, iV.props), BV));
                if (cV) {
                  if (!(XV >= 0)) {
                    var DV, CV = (null !== (DV = yV.getItemByXY(yV.state.activeCoordinate)) && void 0 !== DV ? DV : {
                        graphicalItem: mV
                      }).graphicalItem,
                      UV = CV.item,
                      JV = void 0 === UV ? VV : UV,
                      EV = CV.childIndex,
                      uV = tF(tF(tF({}, iV.props), BV), {}, {
                        activeIndex: EV
                      });
                    return [(0, kV.cloneElement)(JV, uV), null, null]
                  }
                  var rV, ZV;
                  if (dV.dataKey && !dV.allowDuplicatedCategory) {
                    var WV = "function" === typeof dV.dataKey ? function(VV) {
                      return "function" === typeof dV.dataKey ? dV.dataKey(VV.payload) : null
                    } : "payload.".concat(dV.dataKey.toString());
                    rV = (0, aV.g)(eV, WV, MV), ZV = gV && YV && (0, aV.g)(YV, WV, MV)
                  } else rV = null === eV || void 0 === eV ? void 0 : eV[XV], ZV = gV && YV && YV[XV];
                  if (TV || qV) {
                    var vV = void 0 !== VV.props.activeIndex ? VV.props.activeIndex : XV;
                    return [(0, kV.cloneElement)(VV, tF(tF(tF({}, iV.props), BV), {}, {
                      activeIndex: vV
                    })), null, null]
                  }
                  if (!lV()(rV)) return [mV].concat(YF(yV.renderActivePoints({
                    item: iV,
                    activePoint: rV,
                    basePoint: ZV,
                    childIndex: XV,
                    isRange: gV
                  })))
                }
                return gV ? [mV, null, null] : [mV, null]
              })), qF(yV, "renderCustomized", (function(VV, GV, FV) {
                return (0, kV.cloneElement)(VV, tF(tF({
                  key: "recharts-customized-".concat(FV)
                }, yV.props), yV.state))
              })), qF(yV, "renderMap", {
                CartesianGrid: {
                  handler: aF,
                  once: !0
                },
                ReferenceArea: {
                  handler: yV.renderReferenceElement
                },
                ReferenceLine: {
                  handler: aF
                },
                ReferenceDot: {
                  handler: yV.renderReferenceElement
                },
                XAxis: {
                  handler: aF
                },
                YAxis: {
                  handler: aF
                },
                Brush: {
                  handler: yV.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: yV.renderGraphicChild
                },
                Line: {
                  handler: yV.renderGraphicChild
                },
                Area: {
                  handler: yV.renderGraphicChild
                },
                Radar: {
                  handler: yV.renderGraphicChild
                },
                RadialBar: {
                  handler: yV.renderGraphicChild
                },
                Scatter: {
                  handler: yV.renderGraphicChild
                },
                Pie: {
                  handler: yV.renderGraphicChild
                },
                Funnel: {
                  handler: yV.renderGraphicChild
                },
                Tooltip: {
                  handler: yV.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: yV.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: yV.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: yV.renderPolarAxis
                },
                Customized: {
                  handler: yV.renderCustomized
                }
              }), yV.clipPathId = "".concat(null !== (iV = VV.id) && void 0 !== iV ? iV : (0, aV.z)("recharts"), "-clip"), yV.throttleTriggeredAfterMouseMove = RV()(yV.triggeredAfterMouseMove, null !== (fV = VV.throttleDelay) && void 0 !== fV ? fV : 1e3 / 60), yV.state = {}, yV
            }
            return function(VV, GV) {
              if ("function" !== typeof GV && null !== GV) throw new TypeError("Super expression must either be null or a function");
              VV.prototype = Object.create(GV && GV.prototype, {
                constructor: {
                  value: VV,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(VV, "prototype", {
                writable: !1
              }), GV && gF(VV, GV)
            }(FV, VV), iV = FV, yV = [{
              key: "componentDidMount",
              value: function() {
                var VV, GV;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (VV = this.props.margin.left) && void 0 !== VV ? VV : 0,
                    top: null !== (GV = this.props.margin.top) && void 0 !== GV ? GV : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var VV = this.props,
                  GV = VV.children,
                  FV = VV.data,
                  kV = VV.height,
                  iV = VV.layout,
                  lV = (0, AV.m)(GV, oV.b);
                if (lV) {
                  var fV = lV.props.defaultIndex;
                  if (!("number" !== typeof fV || fV < 0 || fV > this.state.tooltipTicks.length - 1)) {
                    var KV = this.state.tooltipTicks[fV] && this.state.tooltipTicks[fV].value,
                      yV = DF(this.state, FV, fV, KV),
                      IV = this.state.tooltipTicks[fV].coordinate,
                      dV = (this.state.offset.top + kV) / 2,
                      XV = "horizontal" === iV ? {
                        x: IV,
                        y: dV
                      } : {
                        y: IV,
                        x: dV
                      },
                      MV = this.state.formattedGraphicalItems.find((function(VV) {
                        return "Scatter" === VV.item.type.name
                      }));
                    MV && (XV = tF(tF({}, XV), MV.props.points[fV].tooltipPosition), yV = MV.props.points[fV].tooltipPayload);
                    var LV = {
                      activeTooltipIndex: fV,
                      isTooltipActive: !0,
                      activeLabel: KV,
                      activePayload: yV,
                      activeCoordinate: XV
                    };
                    this.setState(LV), this.renderCursor(lV), this.accessibilityManager.setIndex(fV)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(VV, GV) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== GV.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== VV.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== VV.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (FV = this.props.margin.left) && void 0 !== FV ? FV : 0,
                    top: null !== (kV = this.props.margin.top) && void 0 !== kV ? kV : 0
                  }
                }), null) : null;
                var FV, kV
              }
            }, {
              key: "componentDidUpdate",
              value: function(VV) {
                (0, AV.w)([(0, AV.m)(VV.children, oV.b)], [(0, AV.m)(this.props.children, oV.b)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var VV = (0, AV.m)(this.props.children, oV.b);
                if (VV && "boolean" === typeof VV.props.shared) {
                  var GV = VV.props.shared ? "axis" : "item";
                  return IV.indexOf(GV) >= 0 ? GV : fV
                }
                return fV
              }
            }, {
              key: "getMouseInfo",
              value: function(VV) {
                if (!this.container) return null;
                var GV = this.container,
                  FV = GV.getBoundingClientRect(),
                  kV = (0, NV.d)(FV),
                  iV = {
                    chartX: Math.round(VV.pageX - kV.left),
                    chartY: Math.round(VV.pageY - kV.top)
                  },
                  lV = FV.width / GV.offsetWidth || 1,
                  fV = this.inRange(iV.chartX, iV.chartY, lV);
                if (!fV) return null;
                var KV = this.state,
                  yV = KV.xAxisMap,
                  IV = KV.yAxisMap,
                  dV = this.getTooltipEventType(),
                  XV = CF(this.state, this.props.data, this.props.layout, fV);
                if ("axis" !== dV && yV && IV) {
                  var MV = (0, aV.h)(yV).scale,
                    LV = (0, aV.h)(IV).scale,
                    jV = MV && MV.invert ? MV.invert(iV.chartX) : null,
                    RV = LV && LV.invert ? LV.invert(iV.chartY) : null;
                  return tF(tF({}, iV), {}, {
                    xValue: jV,
                    yValue: RV
                  }, XV)
                }
                return XV ? tF(tF({}, iV), XV) : null
              }
            }, {
              key: "inRange",
              value: function(VV, GV) {
                var FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  kV = this.props.layout,
                  iV = VV / FV,
                  lV = GV / FV;
                if ("horizontal" === kV || "vertical" === kV) {
                  var fV = this.state.offset;
                  return iV >= fV.left && iV <= fV.left + fV.width && lV >= fV.top && lV <= fV.top + fV.height ? {
                    x: iV,
                    y: lV
                  } : null
                }
                var KV = this.state,
                  yV = KV.angleAxisMap,
                  IV = KV.radiusAxisMap;
                if (yV && IV) {
                  var dV = (0, aV.h)(yV);
                  return (0, BG.h)({
                    x: iV,
                    y: lV
                  }, dV)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var VV = this.props.children,
                  GV = this.getTooltipEventType(),
                  FV = (0, AV.m)(VV, oV.b),
                  kV = {};
                return FV && "axis" === GV && (kV = "click" === FV.props.trigger ? {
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
                }), tF(tF({}, (0, JG.o)(this.props, this.handleOuterEvent)), kV)
              }
            }, {
              key: "addListener",
              value: function() {
                CG.on(UG, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                CG.removeListener(UG, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(VV, GV, FV) {
                for (var kV = this.state.formattedGraphicalItems, iV = 0, lV = kV.length; iV < lV; iV++) {
                  var fV = kV[iV];
                  if (fV.item === VV || fV.props.key === VV.key || GV === (0, AV.p)(fV.item.type) && FV === fV.childIndex) return fV
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var VV = this.clipPathId,
                  GV = this.state.offset,
                  FV = GV.left,
                  iV = GV.top,
                  lV = GV.height,
                  fV = GV.width;
                return kV.createElement("defs", null, kV.createElement("clipPath", {
                  id: VV
                }, kV.createElement("rect", {
                  x: FV,
                  y: iV,
                  height: lV,
                  width: fV
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var VV = this.state.xAxisMap;
                return VV ? Object.entries(VV).reduce((function(VV, GV) {
                  var FV = XF(GV, 2),
                    kV = FV[0],
                    iV = FV[1];
                  return tF(tF({}, VV), {}, qF({}, kV, iV.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var VV = this.state.yAxisMap;
                return VV ? Object.entries(VV).reduce((function(VV, GV) {
                  var FV = XF(GV, 2),
                    kV = FV[0],
                    iV = FV[1];
                  return tF(tF({}, VV), {}, qF({}, kV, iV.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(VV) {
                var GV;
                return null === (GV = this.state.xAxisMap) || void 0 === GV || null === (GV = GV[VV]) || void 0 === GV ? void 0 : GV.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(VV) {
                var GV;
                return null === (GV = this.state.yAxisMap) || void 0 === GV || null === (GV = GV[VV]) || void 0 === GV ? void 0 : GV.scale
              }
            }, {
              key: "getItemByXY",
              value: function(VV) {
                var GV = this.state,
                  FV = GV.formattedGraphicalItems,
                  kV = GV.activeItem;
                if (FV && FV.length)
                  for (var iV = 0, lV = FV.length; iV < lV; iV++) {
                    var fV = FV[iV],
                      KV = fV.props,
                      yV = fV.item,
                      IV = void 0 !== yV.type.defaultProps ? tF(tF({}, yV.type.defaultProps), yV.props) : yV.props,
                      dV = (0, AV.p)(yV.type);
                    if ("Bar" === dV) {
                      var XV = (KV.data || []).find((function(GV) {
                        return (0, qV.h)(VV, GV)
                      }));
                      if (XV) return {
                        graphicalItem: fV,
                        payload: XV
                      }
                    } else if ("RadialBar" === dV) {
                      var MV = (KV.data || []).find((function(GV) {
                        return (0, BG.h)(VV, GV)
                      }));
                      if (MV) return {
                        graphicalItem: fV,
                        payload: MV
                      }
                    } else if ((0, vG.i)(fV, kV) || (0, vG.m)(fV, kV) || (0, vG.n)(fV, kV)) {
                      var LV = (0, vG.g)({
                          graphicalItem: fV,
                          activeTooltipItem: kV,
                          itemData: IV.data
                        }),
                        jV = void 0 === IV.activeIndex ? LV : IV.activeIndex;
                      return {
                        graphicalItem: tF(tF({}, fV), {}, {
                          childIndex: jV
                        }),
                        payload: (0, vG.n)(fV, kV) ? IV.data[LV] : fV.props.data[LV]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var VV = this;
                if (!(0, AV.A)(this)) return null;
                var GV, FV, iV = this.props,
                  lV = iV.children,
                  fV = iV.className,
                  KV = iV.width,
                  yV = iV.height,
                  IV = iV.style,
                  dV = iV.compact,
                  XV = iV.title,
                  MV = iV.desc,
                  LV = MF(iV, yF),
                  jV = (0, AV.e)(LV, !1);
                if (dV) return kV.createElement(fF.d, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, kV.createElement(YV.b, dF({}, jV, {
                  width: KV,
                  height: yV,
                  title: XV,
                  desc: MV
                }), this.renderClipPath(), (0, AV.z)(lV, this.renderMap)));
                this.props.accessibilityLayer && (jV.tabIndex = null !== (GV = this.props.tabIndex) && void 0 !== GV ? GV : 0, jV.role = null !== (FV = this.props.role) && void 0 !== FV ? FV : "application", jV.onKeyDown = function(GV) {
                  VV.accessibilityManager.keyboardEvent(GV)
                }, jV.onFocus = function() {
                  VV.accessibilityManager.focus()
                });
                var RV = this.parseEventsOfWrapper();
                return kV.createElement(fF.d, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, kV.createElement("div", dF({
                  className: (0, eV.c)("recharts-wrapper", fV),
                  style: tF({
                    position: "relative",
                    cursor: "default",
                    width: KV,
                    height: yV
                  }, IV)
                }, RV, {
                  ref: function(GV) {
                    VV.container = GV
                  }
                }), kV.createElement(YV.b, dF({}, jV, {
                  width: KV,
                  height: yV,
                  title: XV,
                  desc: MV,
                  style: cF
                }), this.renderClipPath(), (0, AV.z)(lV, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], yV && LF(iV.prototype, yV), dV && LF(iV, dV), Object.defineProperty(iV, "prototype", {
              writable: !1
            }), iV;
            var iV, yV, dV
          }(kV.Component);
        qF(mV, "displayName", GV), qF(mV, "defaultProps", tF({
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
        }, TV)), qF(mV, "getDerivedStateFromProps", (function(VV, GV) {
          var FV = VV.dataKey,
            kV = VV.data,
            iV = VV.children,
            fV = VV.width,
            KV = VV.height,
            yV = VV.layout,
            IV = VV.stackOffset,
            dV = VV.margin,
            XV = GV.dataStartIndex,
            MV = GV.dataEndIndex;
          if (void 0 === GV.updateId) {
            var LV = EF(VV);
            return tF(tF(tF({}, LV), {}, {
              updateId: 0
            }, BV(tF(tF({
              props: VV
            }, LV), {}, {
              updateId: 0
            }), GV)), {}, {
              prevDataKey: FV,
              prevData: kV,
              prevWidth: fV,
              prevHeight: KV,
              prevLayout: yV,
              prevStackOffset: IV,
              prevMargin: dV,
              prevChildren: iV
            })
          }
          if (FV !== GV.prevDataKey || kV !== GV.prevData || fV !== GV.prevWidth || KV !== GV.prevHeight || yV !== GV.prevLayout || IV !== GV.prevStackOffset || !(0, mG.e)(dV, GV.prevMargin)) {
            var jV = EF(VV),
              RV = {
                chartX: GV.chartX,
                chartY: GV.chartY,
                isTooltipActive: GV.isTooltipActive
              },
              eV = tF(tF({}, CF(GV, kV, yV)), {}, {
                updateId: GV.updateId + 1
              }),
              gV = tF(tF(tF({}, jV), RV), eV);
            return tF(tF(tF({}, gV), BV(tF({
              props: VV
            }, gV), GV)), {}, {
              prevDataKey: FV,
              prevData: kV,
              prevWidth: fV,
              prevHeight: KV,
              prevLayout: yV,
              prevStackOffset: IV,
              prevMargin: dV,
              prevChildren: iV
            })
          }
          if (!(0, AV.w)(iV, GV.prevChildren)) {
            var YV, wV, oV, OV, tV = (0, AV.m)(iV, sV),
              qV = tV && null !== (YV = null === (wV = tV.props) || void 0 === wV ? void 0 : wV.startIndex) && void 0 !== YV ? YV : XV,
              TV = tV && null !== (oV = null === (OV = tV.props) || void 0 === OV ? void 0 : OV.endIndex) && void 0 !== oV ? oV : MV,
              cV = qV !== XV || TV !== MV,
              pV = !lV()(kV) && !cV ? GV.updateId : GV.updateId + 1;
            return tF(tF({
              updateId: pV
            }, BV(tF(tF({
              props: VV
            }, GV), {}, {
              updateId: pV,
              dataStartIndex: qV,
              dataEndIndex: TV
            }), GV)), {}, {
              prevChildren: iV,
              dataStartIndex: qV,
              dataEndIndex: TV
            })
          }
          return null
        })), qF(mV, "renderActiveDot", (function(VV, GV, FV) {
          var iV;
          return iV = (0, kV.isValidElement)(VV) ? (0, kV.cloneElement)(VV, GV) : KV()(VV) ? VV(GV) : kV.createElement(tV.c, GV), kV.createElement(wV.d, {
            className: "recharts-active-dot",
            key: FV
          }, iV)
        }));
        var DV = (0, kV.forwardRef)((function(VV, GV) {
          return kV.createElement(mV, dF({}, VV, {
            ref: GV
          }))
        }));
        return DV.displayName = mV.displayName, DV
      }
  },
  9409: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => kV
    });
    var kV = function(VV) {
      return null
    };
    kV.displayName = "Cell"
  },
  9356: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => BV
    });
    var kV = FV(76),
      iV = FV(8512),
      lV = FV.n(iV),
      fV = FV(8353),
      KV = FV.n(fV),
      yV = FV(8190),
      IV = FV.n(yV),
      dV = FV(8168),
      XV = FV(9255),
      MV = FV(8525),
      LV = FV(8251),
      jV = FV(9361);

    function RV(VV) {
      return RV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, RV(VV)
    }
    var eV = ["offset"];

    function gV(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return YV(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || function(VV, GV) {
        if (!VV) return;
        if ("string" === typeof VV) return YV(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === FV && VV.constructor && (FV = VV.constructor.name);
        if ("Map" === FV || "Set" === FV) return Array.from(VV);
        if ("Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV)) return YV(VV, GV)
      }(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function YV(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }

    function wV(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, kV)) {
            if (GV.indexOf(kV) >= 0) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }

    function oV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function OV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? oV(Object(FV), !0).forEach((function(GV) {
          tV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : oV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function tV(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != RV(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != RV(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == RV(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function qV() {
      return qV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, qV.apply(this, arguments)
    }
    var AV = function(VV) {
        var GV = VV.value,
          FV = VV.formatter,
          kV = lV()(VV.children) ? GV : VV.children;
        return KV()(FV) ? FV(kV) : kV
      },
      TV = function(VV, GV, FV) {
        var iV, fV, KV = VV.position,
          yV = VV.viewBox,
          IV = VV.offset,
          XV = VV.className,
          MV = yV,
          RV = MV.cx,
          eV = MV.cy,
          gV = MV.innerRadius,
          YV = MV.outerRadius,
          wV = MV.startAngle,
          oV = MV.endAngle,
          OV = MV.clockWise,
          tV = (gV + YV) / 2,
          AV = function(VV, GV) {
            return (0, LV.v)(GV - VV) * Math.min(Math.abs(GV - VV), 360)
          }(wV, oV),
          TV = AV >= 0 ? 1 : -1;
        "insideStart" === KV ? (iV = wV + TV * IV, fV = OV) : "insideEnd" === KV ? (iV = oV - TV * IV, fV = !OV) : "end" === KV && (iV = oV + TV * IV, fV = OV), fV = AV <= 0 ? fV : !fV;
        var cV = (0, jV.j)(RV, eV, tV, iV),
          pV = (0, jV.j)(RV, eV, tV, iV + 359 * (fV ? 1 : -1)),
          aV = "M".concat(cV.x, ",").concat(cV.y, "\n    A").concat(tV, ",").concat(tV, ",0,1,").concat(fV ? 0 : 1, ",\n    ").concat(pV.x, ",").concat(pV.y),
          BV = lV()(VV.id) ? (0, LV.z)("recharts-radial-line-") : VV.id;
        return kV.createElement("text", qV({}, FV, {
          dominantBaseline: "central",
          className: (0, dV.c)("recharts-radial-bar-label", XV)
        }), kV.createElement("defs", null, kV.createElement("path", {
          id: BV,
          d: aV
        })), kV.createElement("textPath", {
          xlinkHref: "#".concat(BV)
        }, GV))
      },
      cV = function(VV) {
        var GV = VV.viewBox,
          FV = VV.offset,
          kV = VV.position,
          iV = GV,
          lV = iV.cx,
          fV = iV.cy,
          KV = iV.innerRadius,
          yV = iV.outerRadius,
          IV = (iV.startAngle + iV.endAngle) / 2;
        if ("outside" === kV) {
          var dV = (0, jV.j)(lV, fV, yV + FV, IV),
            XV = dV.x;
          return {
            x: XV,
            y: dV.y,
            textAnchor: XV >= lV ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === kV) return {
          x: lV,
          y: fV,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === kV) return {
          x: lV,
          y: fV,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === kV) return {
          x: lV,
          y: fV,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var MV = (KV + yV) / 2,
          LV = (0, jV.j)(lV, fV, MV, IV);
        return {
          x: LV.x,
          y: LV.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      pV = function(VV) {
        var GV = VV.viewBox,
          FV = VV.parentViewBox,
          kV = VV.offset,
          iV = VV.position,
          lV = GV,
          fV = lV.x,
          KV = lV.y,
          yV = lV.width,
          dV = lV.height,
          XV = dV >= 0 ? 1 : -1,
          MV = XV * kV,
          jV = XV > 0 ? "end" : "start",
          RV = XV > 0 ? "start" : "end",
          eV = yV >= 0 ? 1 : -1,
          gV = eV * kV,
          YV = eV > 0 ? "end" : "start",
          wV = eV > 0 ? "start" : "end";
        if ("top" === iV) return OV(OV({}, {
          x: fV + yV / 2,
          y: KV - XV * kV,
          textAnchor: "middle",
          verticalAnchor: jV
        }), FV ? {
          height: Math.max(KV - FV.y, 0),
          width: yV
        } : {});
        if ("bottom" === iV) return OV(OV({}, {
          x: fV + yV / 2,
          y: KV + dV + MV,
          textAnchor: "middle",
          verticalAnchor: RV
        }), FV ? {
          height: Math.max(FV.y + FV.height - (KV + dV), 0),
          width: yV
        } : {});
        if ("left" === iV) {
          var oV = {
            x: fV - gV,
            y: KV + dV / 2,
            textAnchor: YV,
            verticalAnchor: "middle"
          };
          return OV(OV({}, oV), FV ? {
            width: Math.max(oV.x - FV.x, 0),
            height: dV
          } : {})
        }
        if ("right" === iV) {
          var tV = {
            x: fV + yV + gV,
            y: KV + dV / 2,
            textAnchor: wV,
            verticalAnchor: "middle"
          };
          return OV(OV({}, tV), FV ? {
            width: Math.max(FV.x + FV.width - tV.x, 0),
            height: dV
          } : {})
        }
        var qV = FV ? {
          width: yV,
          height: dV
        } : {};
        return "insideLeft" === iV ? OV({
          x: fV + gV,
          y: KV + dV / 2,
          textAnchor: wV,
          verticalAnchor: "middle"
        }, qV) : "insideRight" === iV ? OV({
          x: fV + yV - gV,
          y: KV + dV / 2,
          textAnchor: YV,
          verticalAnchor: "middle"
        }, qV) : "insideTop" === iV ? OV({
          x: fV + yV / 2,
          y: KV + MV,
          textAnchor: "middle",
          verticalAnchor: RV
        }, qV) : "insideBottom" === iV ? OV({
          x: fV + yV / 2,
          y: KV + dV - MV,
          textAnchor: "middle",
          verticalAnchor: jV
        }, qV) : "insideTopLeft" === iV ? OV({
          x: fV + gV,
          y: KV + MV,
          textAnchor: wV,
          verticalAnchor: RV
        }, qV) : "insideTopRight" === iV ? OV({
          x: fV + yV - gV,
          y: KV + MV,
          textAnchor: YV,
          verticalAnchor: RV
        }, qV) : "insideBottomLeft" === iV ? OV({
          x: fV + gV,
          y: KV + dV - MV,
          textAnchor: wV,
          verticalAnchor: jV
        }, qV) : "insideBottomRight" === iV ? OV({
          x: fV + yV - gV,
          y: KV + dV - MV,
          textAnchor: YV,
          verticalAnchor: jV
        }, qV) : IV()(iV) && ((0, LV.s)(iV.x) || (0, LV.t)(iV.x)) && ((0, LV.s)(iV.y) || (0, LV.t)(iV.y)) ? OV({
          x: fV + (0, LV.k)(iV.x, yV),
          y: KV + (0, LV.k)(iV.y, dV),
          textAnchor: "end",
          verticalAnchor: "end"
        }, qV) : OV({
          x: fV + yV / 2,
          y: KV + dV / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, qV)
      },
      aV = function(VV) {
        return "cx" in VV && (0, LV.s)(VV.cx)
      };

    function BV(VV) {
      var GV, FV = VV.offset,
        iV = OV({
          offset: void 0 === FV ? 5 : FV
        }, wV(VV, eV)),
        fV = iV.viewBox,
        yV = iV.position,
        IV = iV.value,
        LV = iV.children,
        jV = iV.content,
        RV = iV.className,
        gV = void 0 === RV ? "" : RV,
        YV = iV.textBreakAll;
      if (!fV || lV()(IV) && lV()(LV) && !(0, kV.isValidElement)(jV) && !KV()(jV)) return null;
      if ((0, kV.isValidElement)(jV)) return (0, kV.cloneElement)(jV, iV);
      if (KV()(jV)) {
        if (GV = (0, kV.createElement)(jV, iV), (0, kV.isValidElement)(GV)) return GV
      } else GV = AV(iV);
      var oV = aV(fV),
        tV = (0, MV.e)(iV, !0);
      if (oV && ("insideStart" === yV || "insideEnd" === yV || "end" === yV)) return TV(iV, GV, tV);
      var BV = oV ? cV(iV) : pV(iV);
      return kV.createElement(XV.e, qV({
        className: (0, dV.c)("recharts-label", gV)
      }, tV, BV, {
        breakAll: YV
      }), GV)
    }
    BV.displayName = "Label";
    var mV = function(VV) {
      var GV = VV.cx,
        FV = VV.cy,
        kV = VV.angle,
        iV = VV.startAngle,
        lV = VV.endAngle,
        fV = VV.r,
        KV = VV.radius,
        yV = VV.innerRadius,
        IV = VV.outerRadius,
        dV = VV.x,
        XV = VV.y,
        MV = VV.top,
        jV = VV.left,
        RV = VV.width,
        eV = VV.height,
        gV = VV.clockWise,
        YV = VV.labelViewBox;
      if (YV) return YV;
      if ((0, LV.s)(RV) && (0, LV.s)(eV)) {
        if ((0, LV.s)(dV) && (0, LV.s)(XV)) return {
          x: dV,
          y: XV,
          width: RV,
          height: eV
        };
        if ((0, LV.s)(MV) && (0, LV.s)(jV)) return {
          x: MV,
          y: jV,
          width: RV,
          height: eV
        }
      }
      return (0, LV.s)(dV) && (0, LV.s)(XV) ? {
        x: dV,
        y: XV,
        width: 0,
        height: 0
      } : (0, LV.s)(GV) && (0, LV.s)(FV) ? {
        cx: GV,
        cy: FV,
        startAngle: iV || kV || 0,
        endAngle: lV || kV || 0,
        innerRadius: yV || 0,
        outerRadius: IV || KV || fV || 0,
        clockWise: gV
      } : VV.viewBox ? VV.viewBox : {}
    };
    BV.parseViewBox = mV, BV.renderCallByParent = function(VV, GV) {
      var FV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!VV || !VV.children && FV && !VV.label) return null;
      var iV = VV.children,
        lV = mV(VV),
        fV = (0, MV.i)(iV, BV).map((function(VV, FV) {
          return (0, kV.cloneElement)(VV, {
            viewBox: GV || lV,
            key: "label-".concat(FV)
          })
        }));
      if (!FV) return fV;
      var yV = function(VV, GV) {
        return VV ? !0 === VV ? kV.createElement(BV, {
          key: "label-implicit",
          viewBox: GV
        }) : (0, LV.q)(VV) ? kV.createElement(BV, {
          key: "label-implicit",
          viewBox: GV,
          value: VV
        }) : (0, kV.isValidElement)(VV) ? VV.type === BV ? (0, kV.cloneElement)(VV, {
          key: "label-implicit",
          viewBox: GV
        }) : kV.createElement(BV, {
          key: "label-implicit",
          content: VV,
          viewBox: GV
        }) : KV()(VV) ? kV.createElement(BV, {
          key: "label-implicit",
          content: VV,
          viewBox: GV
        }) : IV()(VV) ? kV.createElement(BV, qV({
          viewBox: GV
        }, VV, {
          key: "label-implicit"
        })) : null : null
      }(VV.label, GV || lV);
      return [yV].concat(gV(fV))
    }
  },
  9413: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => pV
    });
    var kV = FV(76),
      iV = FV(8512),
      lV = FV.n(iV),
      fV = FV(8190),
      KV = FV.n(fV),
      yV = FV(8353),
      IV = FV.n(yV),
      dV = FV(9415),
      XV = FV.n(dV),
      MV = FV(9356),
      LV = FV(9091),
      jV = FV(8525),
      RV = FV(9265);

    function eV(VV) {
      return eV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, eV(VV)
    }
    var gV = ["valueAccessor"],
      YV = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function wV(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return oV(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || function(VV, GV) {
        if (!VV) return;
        if ("string" === typeof VV) return oV(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === FV && VV.constructor && (FV = VV.constructor.name);
        if ("Map" === FV || "Set" === FV) return Array.from(VV);
        if ("Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV)) return oV(VV, GV)
      }(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function oV(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }

    function OV() {
      return OV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, OV.apply(this, arguments)
    }

    function tV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function qV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? tV(Object(FV), !0).forEach((function(GV) {
          AV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : tV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function AV(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != eV(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != eV(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == eV(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function TV(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, kV)) {
            if (GV.indexOf(kV) >= 0) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }
    var cV = function(VV) {
      return Array.isArray(VV.value) ? XV()(VV.value) : VV.value
    };

    function pV(VV) {
      var GV = VV.valueAccessor,
        FV = void 0 === GV ? cV : GV,
        iV = TV(VV, gV),
        fV = iV.data,
        KV = iV.dataKey,
        yV = iV.clockWise,
        IV = iV.id,
        dV = iV.textBreakAll,
        XV = TV(iV, YV);
      return fV && fV.length ? kV.createElement(LV.d, {
        className: "recharts-label-list"
      }, fV.map((function(VV, GV) {
        var iV = lV()(KV) ? FV(VV, GV) : (0, RV.ab)(VV && VV.payload, KV),
          fV = lV()(IV) ? {} : {
            id: "".concat(IV, "-").concat(GV)
          };
        return kV.createElement(MV.e, OV({}, (0, jV.e)(VV, !0), XV, fV, {
          parentViewBox: VV.parentViewBox,
          value: iV,
          textBreakAll: dV,
          viewBox: MV.e.parseViewBox(lV()(yV) ? VV : qV(qV({}, VV), {}, {
            clockWise: yV
          })),
          key: "label-".concat(GV),
          index: GV
        }))
      }))) : null
    }
    pV.displayName = "LabelList", pV.renderCallByParent = function(VV, GV) {
      var FV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!VV || !VV.children && FV && !VV.label) return null;
      var iV = VV.children,
        lV = (0, jV.i)(iV, pV).map((function(VV, FV) {
          return (0, kV.cloneElement)(VV, {
            data: GV,
            key: "labelList-".concat(FV)
          })
        }));
      return FV ? [function(VV, GV) {
        return VV ? !0 === VV ? kV.createElement(pV, {
          key: "labelList-implicit",
          data: GV
        }) : kV.isValidElement(VV) || IV()(VV) ? kV.createElement(pV, {
          key: "labelList-implicit",
          data: GV,
          content: VV
        }) : KV()(VV) ? kV.createElement(pV, OV({
          data: GV
        }, VV, {
          key: "labelList-implicit"
        })) : null : null
      }(VV.label, GV)].concat(wV(lV)) : lV
    }
  },
  9165: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => ZV
    });
    var kV = FV(76),
      iV = FV(8353),
      lV = FV.n(iV),
      fV = FV(8168),
      KV = FV(8518),
      yV = FV(9083),
      IV = FV(9173),
      dV = FV(8555);

    function XV(VV) {
      return XV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, XV(VV)
    }

    function MV() {
      return MV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, MV.apply(this, arguments)
    }

    function LV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function jV(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, oV(kV.key), kV)
      }
    }

    function RV(VV, GV, FV) {
      return GV = gV(GV),
        function(VV, GV) {
          if (GV && ("object" === XV(GV) || "function" === typeof GV)) return GV;
          if (void 0 !== GV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, eV() ? Reflect.construct(GV, FV || [], gV(VV).constructor) : GV.apply(VV, FV))
    }

    function eV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (eV = function() {
        return !!VV
      })()
    }

    function gV(VV) {
      return gV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, gV(VV)
    }

    function YV(VV, GV) {
      return YV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, GV) {
        return VV.__proto__ = GV, VV
      }, YV(VV, GV)
    }

    function wV(VV, GV, FV) {
      return (GV = oV(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function oV(VV) {
      var GV = function(VV, GV) {
        if ("object" != XV(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != XV(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == XV(GV) ? GV : GV + ""
    }
    var OV = 32,
      tV = function(VV) {
        function GV() {
          return function(VV, GV) {
            if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
          }(this, GV), RV(this, GV, arguments)
        }
        return function(VV, GV) {
          if ("function" !== typeof GV && null !== GV) throw new TypeError("Super expression must either be null or a function");
          VV.prototype = Object.create(GV && GV.prototype, {
            constructor: {
              value: VV,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(VV, "prototype", {
            writable: !1
          }), GV && YV(VV, GV)
        }(GV, VV), FV = GV, iV = [{
          key: "renderIcon",
          value: function(VV) {
            var GV = this.props.inactiveColor,
              FV = 16,
              iV = OV / 6,
              lV = OV / 3,
              fV = VV.inactive ? GV : VV.color;
            if ("plainline" === VV.type) return kV.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: fV,
              strokeDasharray: VV.payload.strokeDasharray,
              x1: 0,
              y1: FV,
              x2: OV,
              y2: FV,
              className: "recharts-legend-icon"
            });
            if ("line" === VV.type) return kV.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: fV,
              d: "M0,".concat(FV, "h").concat(lV, "\n            A").concat(iV, ",").concat(iV, ",0,1,1,").concat(2 * lV, ",").concat(FV, "\n            H").concat(OV, "M").concat(2 * lV, ",").concat(FV, "\n            A").concat(iV, ",").concat(iV, ",0,1,1,").concat(lV, ",").concat(FV),
              className: "recharts-legend-icon"
            });
            if ("rect" === VV.type) return kV.createElement("path", {
              stroke: "none",
              fill: fV,
              d: "M0,".concat(4, "h").concat(OV, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (kV.isValidElement(VV.legendIcon)) {
              var KV = function(VV) {
                for (var GV = 1; GV < arguments.length; GV++) {
                  var FV = null != arguments[GV] ? arguments[GV] : {};
                  GV % 2 ? LV(Object(FV), !0).forEach((function(GV) {
                    wV(VV, GV, FV[GV])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : LV(Object(FV)).forEach((function(GV) {
                    Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
                  }))
                }
                return VV
              }({}, VV);
              return delete KV.legendIcon, kV.cloneElement(VV.legendIcon, KV)
            }
            return kV.createElement(IV.b, {
              fill: fV,
              cx: FV,
              cy: FV,
              size: OV,
              sizeType: "diameter",
              type: VV.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var VV = this,
              GV = this.props,
              FV = GV.payload,
              iV = GV.iconSize,
              IV = GV.layout,
              XV = GV.formatter,
              LV = GV.inactiveColor,
              jV = {
                x: 0,
                y: 0,
                width: OV,
                height: OV
              },
              RV = {
                display: "horizontal" === IV ? "inline-block" : "block",
                marginRight: 10
              },
              eV = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return FV.map((function(GV, FV) {
              var IV = GV.formatter || XV,
                gV = (0, fV.c)(wV(wV({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(FV), !0), "inactive", GV.inactive));
              if ("none" === GV.type) return null;
              var YV = lV()(GV.value) ? null : GV.value;
              (0, KV.b)(!lV()(GV.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var oV = GV.inactive ? LV : GV.color;
              return kV.createElement("li", MV({
                className: gV,
                style: RV,
                key: "legend-item-".concat(FV)
              }, (0, dV.q)(VV.props, GV, FV)), kV.createElement(yV.b, {
                width: iV,
                height: iV,
                viewBox: jV,
                style: eV
              }, VV.renderIcon(GV)), kV.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: oV
                }
              }, IV ? IV(YV, GV, FV) : YV))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var VV = this.props,
              GV = VV.payload,
              FV = VV.layout,
              iV = VV.align;
            if (!GV || !GV.length) return null;
            var lV = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === FV ? iV : "left"
            };
            return kV.createElement("ul", {
              className: "recharts-default-legend",
              style: lV
            }, this.renderItems())
          }
        }], iV && jV(FV.prototype, iV), XV && jV(FV, XV), Object.defineProperty(FV, "prototype", {
          writable: !1
        }), FV;
        var FV, iV, XV
      }(kV.PureComponent);
    wV(tV, "displayName", "Legend"), wV(tV, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var qV = FV(8251),
      AV = FV(9104);

    function TV(VV) {
      return TV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, TV(VV)
    }
    var cV = ["ref"];

    function pV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function aV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? pV(Object(FV), !0).forEach((function(GV) {
          JV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : pV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function BV(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, EV(kV.key), kV)
      }
    }

    function mV(VV, GV, FV) {
      return GV = CV(GV),
        function(VV, GV) {
          if (GV && ("object" === TV(GV) || "function" === typeof GV)) return GV;
          if (void 0 !== GV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, DV() ? Reflect.construct(GV, FV || [], CV(VV).constructor) : GV.apply(VV, FV))
    }

    function DV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (DV = function() {
        return !!VV
      })()
    }

    function CV(VV) {
      return CV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, CV(VV)
    }

    function UV(VV, GV) {
      return UV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, GV) {
        return VV.__proto__ = GV, VV
      }, UV(VV, GV)
    }

    function JV(VV, GV, FV) {
      return (GV = EV(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function EV(VV) {
      var GV = function(VV, GV) {
        if ("object" != TV(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != TV(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == TV(GV) ? GV : GV + ""
    }

    function uV(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, kV)) {
            if (GV.indexOf(kV) >= 0) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }

    function rV(VV) {
      return VV.value
    }
    var ZV = function(VV) {
      function GV() {
        var VV;
        ! function(VV, GV) {
          if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
        }(this, GV);
        for (var FV = arguments.length, kV = new Array(FV), iV = 0; iV < FV; iV++) kV[iV] = arguments[iV];
        return JV(VV = mV(this, GV, [].concat(kV)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), VV
      }
      return function(VV, GV) {
        if ("function" !== typeof GV && null !== GV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(GV && GV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), GV && UV(VV, GV)
      }(GV, VV), FV = GV, lV = [{
        key: "getWithHeight",
        value: function(VV, GV) {
          var FV = aV(aV({}, this.defaultProps), VV.props).layout;
          return "vertical" === FV && (0, qV.s)(VV.props.height) ? {
            height: VV.props.height
          } : "horizontal" === FV ? {
            width: VV.props.width || GV
          } : null
        }
      }], (iV = [{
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
            var VV = this.wrapperNode.getBoundingClientRect();
            return VV.height = this.wrapperNode.offsetHeight, VV.width = this.wrapperNode.offsetWidth, VV
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var VV = this.props.onBBoxUpdate,
            GV = this.getBBox();
          GV ? (Math.abs(GV.width - this.lastBoundingBox.width) > 1 || Math.abs(GV.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = GV.width, this.lastBoundingBox.height = GV.height, VV && VV(GV)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, VV && VV(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? aV({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(VV) {
          var GV, FV, kV = this.props,
            iV = kV.layout,
            lV = kV.align,
            fV = kV.verticalAlign,
            KV = kV.margin,
            yV = kV.chartWidth,
            IV = kV.chartHeight;
          return VV && (void 0 !== VV.left && null !== VV.left || void 0 !== VV.right && null !== VV.right) || (GV = "center" === lV && "vertical" === iV ? {
            left: ((yV || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === lV ? {
            right: KV && KV.right || 0
          } : {
            left: KV && KV.left || 0
          }), VV && (void 0 !== VV.top && null !== VV.top || void 0 !== VV.bottom && null !== VV.bottom) || (FV = "middle" === fV ? {
            top: ((IV || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === fV ? {
            bottom: KV && KV.bottom || 0
          } : {
            top: KV && KV.top || 0
          }), aV(aV({}, GV), FV)
        }
      }, {
        key: "render",
        value: function() {
          var VV = this,
            GV = this.props,
            FV = GV.content,
            iV = GV.width,
            lV = GV.height,
            fV = GV.wrapperStyle,
            KV = GV.payloadUniqBy,
            yV = GV.payload,
            IV = aV(aV({
              position: "absolute",
              width: iV || "auto",
              height: lV || "auto"
            }, this.getDefaultPosition(fV)), fV);
          return kV.createElement("div", {
            className: "recharts-legend-wrapper",
            style: IV,
            ref: function(GV) {
              VV.wrapperNode = GV
            }
          }, function(VV, GV) {
            if (kV.isValidElement(VV)) return kV.cloneElement(VV, GV);
            if ("function" === typeof VV) return kV.createElement(VV, GV);
            GV.ref;
            var FV = uV(GV, cV);
            return kV.createElement(tV, FV)
          }(FV, aV(aV({}, this.props), {}, {
            payload: (0, AV.c)(yV, KV, rV)
          })))
        }
      }]) && BV(FV.prototype, iV), lV && BV(FV, lV), Object.defineProperty(FV, "prototype", {
        writable: !1
      }), FV;
      var FV, iV, lV
    }(kV.PureComponent);
    JV(ZV, "displayName", "Legend"), JV(ZV, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  8161: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => eV
    });
    var kV = FV(8168),
      iV = FV(76),
      lV = FV(8174),
      fV = FV.n(lV),
      KV = FV(8251),
      yV = FV(8518),
      IV = FV(8525);

    function dV(VV) {
      return dV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, dV(VV)
    }

    function XV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function MV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? XV(Object(FV), !0).forEach((function(GV) {
          LV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : XV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function LV(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != dV(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != dV(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == dV(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function jV(VV, GV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, GV) {
        var FV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != FV) {
          var kV, iV, lV, fV, KV = [],
            yV = !0,
            IV = !1;
          try {
            if (lV = (FV = FV.call(VV)).next, 0 === GV) {
              if (Object(FV) !== FV) return;
              yV = !1
            } else
              for (; !(yV = (kV = lV.call(FV)).done) && (KV.push(kV.value), KV.length !== GV); yV = !0);
          } catch (VV) {
            IV = !0, iV = VV
          } finally {
            try {
              if (!yV && null != FV.return && (fV = FV.return(), Object(fV) !== fV)) return
            } finally {
              if (IV) throw iV
            }
          }
          return KV
        }
      }(VV, GV) || function(VV, GV) {
        if (!VV) return;
        if ("string" === typeof VV) return RV(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === FV && VV.constructor && (FV = VV.constructor.name);
        if ("Map" === FV || "Set" === FV) return Array.from(VV);
        if ("Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV)) return RV(VV, GV)
      }(VV, GV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function RV(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }
    var eV = (0, iV.forwardRef)((function(VV, GV) {
      var FV = VV.aspect,
        lV = VV.initialDimension,
        dV = void 0 === lV ? {
          width: -1,
          height: -1
        } : lV,
        XV = VV.width,
        LV = void 0 === XV ? "100%" : XV,
        RV = VV.height,
        eV = void 0 === RV ? "100%" : RV,
        gV = VV.minWidth,
        YV = void 0 === gV ? 0 : gV,
        wV = VV.minHeight,
        oV = VV.maxHeight,
        OV = VV.children,
        tV = VV.debounce,
        qV = void 0 === tV ? 0 : tV,
        AV = VV.id,
        TV = VV.className,
        cV = VV.vY,
        pV = VV.style,
        aV = void 0 === pV ? {} : pV,
        BV = (0, iV.useRef)(null),
        mV = (0, iV.useRef)();
      mV.current = cV, (0, iV.useImperativeHandle)(GV, (function() {
        return Object.defineProperty(BV.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), BV.current
          },
          configurable: !0
        })
      }));
      var DV = jV((0, iV.useState)({
          containerWidth: dV.width,
          containerHeight: dV.height
        }), 2),
        CV = DV[0],
        UV = DV[1],
        JV = (0, iV.useCallback)((function(VV, GV) {
          UV((function(FV) {
            var kV = Math.round(VV),
              iV = Math.round(GV);
            return FV.containerWidth === kV && FV.containerHeight === iV ? FV : {
              containerWidth: kV,
              containerHeight: iV
            }
          }))
        }), []);
      (0, iV.useEffect)((function() {
        var VV = function(VV) {
          var GV, FV = VV[0].contentRect,
            kV = FV.width,
            iV = FV.height;
          JV(kV, iV), null === (GV = mV.current) || void 0 === GV || GV.call(mV, kV, iV)
        };
        qV > 0 && (VV = fV()(VV, qV, {
          trailing: !0,
          leading: !1
        }));
        var GV = new ResizeObserver(VV),
          FV = BV.current.getBoundingClientRect(),
          kV = FV.width,
          iV = FV.height;
        return JV(kV, iV), GV.observe(BV.current),
          function() {
            GV.disconnect()
          }
      }), [JV, qV]);
      var EV = (0, iV.useMemo)((function() {
        var VV = CV.containerWidth,
          GV = CV.containerHeight;
        if (VV < 0 || GV < 0) return null;
        (0, yV.b)((0, KV.t)(LV) || (0, KV.t)(eV), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", LV, eV), (0, yV.b)(!FV || FV > 0, "The aspect(%s) must be greater than zero.", FV);
        var kV = (0, KV.t)(LV) ? VV : LV,
          lV = (0, KV.t)(eV) ? GV : eV;
        FV && FV > 0 && (kV ? lV = kV / FV : lV && (kV = lV * FV), oV && lV > oV && (lV = oV)), (0, yV.b)(kV > 0 || lV > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", kV, lV, LV, eV, YV, wV, FV);
        var fV = !Array.isArray(OV) && (0, IV.p)(OV.type).endsWith("Chart");
        return iV.Children.map(OV, (function(VV) {
          return iV.isValidElement(VV) ? (0, iV.cloneElement)(VV, MV({
            width: kV,
            height: lV
          }, fV ? {
            style: MV({
              height: "100%",
              width: "100%",
              maxHeight: lV,
              maxWidth: kV
            }, VV.props.style)
          } : {})) : VV
        }))
      }), [FV, OV, eV, oV, wV, YV, CV, LV]);
      return iV.createElement("div", {
        id: AV ? "".concat(AV) : void 0,
        className: (0, kV.c)("recharts-responsive-container", TV),
        style: MV(MV({}, aV), {}, {
          width: LV,
          height: eV,
          minWidth: YV,
          minHeight: wV,
          maxHeight: oV
        }),
        ref: BV
      }, EV)
    }))
  },
  9255: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => WV
    });
    var kV = FV(76),
      iV = FV(8512),
      lV = FV.n(iV),
      fV = FV(8168),
      KV = FV(8251),
      yV = FV(9099),
      IV = FV(8525),
      dV = FV(9259);

    function XV(VV) {
      return XV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, XV(VV)
    }

    function MV(VV, GV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, GV) {
        var FV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != FV) {
          var kV, iV, lV, fV, KV = [],
            yV = !0,
            IV = !1;
          try {
            if (lV = (FV = FV.call(VV)).next, 0 === GV) {
              if (Object(FV) !== FV) return;
              yV = !1
            } else
              for (; !(yV = (kV = lV.call(FV)).done) && (KV.push(kV.value), KV.length !== GV); yV = !0);
          } catch (VV) {
            IV = !0, iV = VV
          } finally {
            try {
              if (!yV && null != FV.return && (fV = FV.return(), Object(fV) !== fV)) return
            } finally {
              if (IV) throw iV
            }
          }
          return KV
        }
      }(VV, GV) || function(VV, GV) {
        if (!VV) return;
        if ("string" === typeof VV) return LV(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === FV && VV.constructor && (FV = VV.constructor.name);
        if ("Map" === FV || "Set" === FV) return Array.from(VV);
        if ("Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV)) return LV(VV, GV)
      }(VV, GV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function LV(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }

    function jV(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, RV(kV.key), kV)
      }
    }

    function RV(VV) {
      var GV = function(VV, GV) {
        if ("object" != XV(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != XV(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == XV(GV) ? GV : GV + ""
    }
    var eV = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      gV = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      YV = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      wV = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      oV = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      OV = Object.keys(oV),
      tV = "NaN";
    var qV = function() {
      function VV(GV, FV) {
        ! function(VV, GV) {
          if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
        }(this, VV), this.num = GV, this.unit = FV, this.num = GV, this.unit = FV, Number.isNaN(GV) && (this.unit = ""), "" === FV || YV.test(FV) || (this.num = NaN, this.unit = ""), OV.includes(FV) && (this.num = function(VV, GV) {
          return VV * oV[GV]
        }(GV, FV), this.unit = "px")
      }
      return GV = VV, kV = [{
        key: "parse",
        value: function(GV) {
          var FV, kV = MV(null !== (FV = wV.exec(GV)) && void 0 !== FV ? FV : [], 3),
            iV = kV[1],
            lV = kV[2];
          return new VV(parseFloat(iV), null !== lV && void 0 !== lV ? lV : "")
        }
      }], (FV = [{
        key: "add",
        value: function(GV) {
          return this.unit !== GV.unit ? new VV(NaN, "") : new VV(this.num + GV.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(GV) {
          return this.unit !== GV.unit ? new VV(NaN, "") : new VV(this.num - GV.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(GV) {
          return "" !== this.unit && "" !== GV.unit && this.unit !== GV.unit ? new VV(NaN, "") : new VV(this.num * GV.num, this.unit || GV.unit)
        }
      }, {
        key: "divide",
        value: function(GV) {
          return "" !== this.unit && "" !== GV.unit && this.unit !== GV.unit ? new VV(NaN, "") : new VV(this.num / GV.num, this.unit || GV.unit)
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
      }]) && jV(GV.prototype, FV), kV && jV(GV, kV), Object.defineProperty(GV, "prototype", {
        writable: !1
      }), GV;
      var GV, FV, kV
    }();

    function AV(VV) {
      if (VV.includes(tV)) return tV;
      for (var GV = VV; GV.includes("*") || GV.includes("/");) {
        var FV, kV = MV(null !== (FV = eV.exec(GV)) && void 0 !== FV ? FV : [], 4),
          iV = kV[1],
          lV = kV[2],
          fV = kV[3],
          KV = qV.parse(null !== iV && void 0 !== iV ? iV : ""),
          yV = qV.parse(null !== fV && void 0 !== fV ? fV : ""),
          IV = "*" === lV ? KV.multiply(yV) : KV.divide(yV);
        if (IV.isNaN()) return tV;
        GV = GV.replace(eV, IV.toString())
      }
      for (; GV.includes("+") || /.-\d+(?:\.\d+)?/.test(GV);) {
        var dV, XV = MV(null !== (dV = gV.exec(GV)) && void 0 !== dV ? dV : [], 4),
          LV = XV[1],
          jV = XV[2],
          RV = XV[3],
          YV = qV.parse(null !== LV && void 0 !== LV ? LV : ""),
          wV = qV.parse(null !== RV && void 0 !== RV ? RV : ""),
          oV = "+" === jV ? YV.add(wV) : YV.subtract(wV);
        if (oV.isNaN()) return tV;
        GV = GV.replace(gV, oV.toString())
      }
      return GV
    }
    var TV = /\(([^()]*)\)/;

    function cV(VV) {
      var GV = VV.replace(/\s+/g, "");
      return GV = function(VV) {
        for (var GV = VV; GV.includes("(");) {
          var FV = MV(TV.exec(GV), 2)[1];
          GV = GV.replace(TV, AV(FV))
        }
        return GV
      }(GV), GV = AV(GV)
    }

    function pV(VV) {
      var GV = function(VV) {
        try {
          return cV(VV)
        } catch (GV) {
          return tV
        }
      }(VV.slice(5, -1));
      return GV === tV ? "" : GV
    }
    var aV = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      BV = ["dx", "dy", "angle", "className", "breakAll"];

    function mV() {
      return mV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, mV.apply(this, arguments)
    }

    function DV(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, kV)) {
            if (GV.indexOf(kV) >= 0) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }

    function CV(VV, GV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, GV) {
        var FV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != FV) {
          var kV, iV, lV, fV, KV = [],
            yV = !0,
            IV = !1;
          try {
            if (lV = (FV = FV.call(VV)).next, 0 === GV) {
              if (Object(FV) !== FV) return;
              yV = !1
            } else
              for (; !(yV = (kV = lV.call(FV)).done) && (KV.push(kV.value), KV.length !== GV); yV = !0);
          } catch (VV) {
            IV = !0, iV = VV
          } finally {
            try {
              if (!yV && null != FV.return && (fV = FV.return(), Object(fV) !== fV)) return
            } finally {
              if (IV) throw iV
            }
          }
          return KV
        }
      }(VV, GV) || function(VV, GV) {
        if (!VV) return;
        if ("string" === typeof VV) return UV(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === FV && VV.constructor && (FV = VV.constructor.name);
        if ("Map" === FV || "Set" === FV) return Array.from(VV);
        if ("Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV)) return UV(VV, GV)
      }(VV, GV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function UV(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }
    var JV = /[ \f\n\r\t\v\u2028\u2029]+/,
      EV = function(VV) {
        var GV = VV.children,
          FV = VV.breakAll,
          kV = VV.style;
        try {
          var iV = [];
          return lV()(GV) || (iV = FV ? GV.toString().split("") : GV.toString().split(JV)), {
            wordsWithComputedWidth: iV.map((function(VV) {
              return {
                word: VV,
                width: (0, dV.e)(VV, kV).width
              }
            })),
            spaceWidth: FV ? 0 : (0, dV.e)("\xa0", kV).width
          }
        } catch (fV) {
          return null
        }
      },
      uV = function(VV) {
        return [{
          words: lV()(VV) ? [] : VV.toString().split(JV)
        }]
      },
      rV = function(VV) {
        var GV = VV.width,
          FV = VV.scaleToFit,
          kV = VV.children,
          iV = VV.style,
          lV = VV.breakAll,
          fV = VV.maxLines;
        if ((GV || FV) && !yV.d.isSsr) {
          var IV = EV({
            breakAll: lV,
            children: kV,
            style: iV
          });
          return IV ? function(VV, GV, FV, kV, iV) {
            var lV = VV.maxLines,
              fV = VV.children,
              yV = VV.style,
              IV = VV.breakAll,
              dV = (0, KV.s)(lV),
              XV = fV,
              MV = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(VV, GV) {
                  var lV = GV.word,
                    fV = GV.width,
                    KV = VV[VV.length - 1];
                  if (KV && (null == kV || iV || KV.width + fV + FV < Number(kV))) KV.words.push(lV), KV.width += fV + FV;
                  else {
                    var yV = {
                      words: [lV],
                      width: fV
                    };
                    VV.push(yV)
                  }
                  return VV
                }), [])
              },
              LV = MV(GV);
            if (!dV) return LV;
            for (var jV, RV = function(VV) {
                var GV = XV.slice(0, VV),
                  FV = EV({
                    breakAll: IV,
                    style: yV,
                    children: GV + "\u2026"
                  }).wordsWithComputedWidth,
                  iV = MV(FV),
                  fV = iV.length > lV || function(VV) {
                    return VV.reduce((function(VV, GV) {
                      return VV.width > GV.width ? VV : GV
                    }))
                  }(iV).width > Number(kV);
                return [fV, iV]
              }, eV = 0, gV = XV.length - 1, YV = 0; eV <= gV && YV <= XV.length - 1;) {
              var wV = Math.floor((eV + gV) / 2),
                oV = CV(RV(wV - 1), 2),
                OV = oV[0],
                tV = oV[1],
                qV = CV(RV(wV), 1)[0];
              if (OV || qV || (eV = wV + 1), OV && qV && (gV = wV - 1), !OV && qV) {
                jV = tV;
                break
              }
              YV++
            }
            return jV || LV
          }({
            breakAll: lV,
            children: kV,
            maxLines: fV,
            style: iV
          }, IV.wordsWithComputedWidth, IV.spaceWidth, GV, FV) : uV(kV)
        }
        return uV(kV)
      },
      ZV = "#808080",
      WV = function(VV) {
        var GV = VV.x,
          FV = void 0 === GV ? 0 : GV,
          iV = VV.y,
          lV = void 0 === iV ? 0 : iV,
          yV = VV.lineHeight,
          dV = void 0 === yV ? "1em" : yV,
          XV = VV.capHeight,
          MV = void 0 === XV ? "0.71em" : XV,
          LV = VV.scaleToFit,
          jV = void 0 !== LV && LV,
          RV = VV.textAnchor,
          eV = void 0 === RV ? "start" : RV,
          gV = VV.verticalAnchor,
          YV = void 0 === gV ? "end" : gV,
          wV = VV.fill,
          oV = void 0 === wV ? ZV : wV,
          OV = DV(VV, aV),
          tV = (0, kV.useMemo)((function() {
            return rV({
              breakAll: OV.breakAll,
              children: OV.children,
              maxLines: OV.maxLines,
              scaleToFit: jV,
              style: OV.style,
              width: OV.width
            })
          }), [OV.breakAll, OV.children, OV.maxLines, jV, OV.style, OV.width]),
          qV = OV.dx,
          AV = OV.dy,
          TV = OV.angle,
          cV = OV.className,
          CV = OV.breakAll,
          UV = DV(OV, BV);
        if (!(0, KV.q)(FV) || !(0, KV.q)(lV)) return null;
        var JV, EV = FV + ((0, KV.s)(qV) ? qV : 0),
          uV = lV + ((0, KV.s)(AV) ? AV : 0);
        switch (YV) {
          case "start":
            JV = pV("calc(".concat(MV, ")"));
            break;
          case "middle":
            JV = pV("calc(".concat((tV.length - 1) / 2, " * -").concat(dV, " + (").concat(MV, " / 2))"));
            break;
          default:
            JV = pV("calc(".concat(tV.length - 1, " * -").concat(dV, ")"))
        }
        var WV = [];
        if (jV) {
          var vV = tV[0].width,
            SV = OV.width;
          WV.push("scale(".concat(((0, KV.s)(SV) ? SV / vV : 1) / vV, ")"))
        }
        return TV && WV.push("rotate(".concat(TV, ", ").concat(EV, ", ").concat(uV, ")")), WV.length && (UV.transform = WV.join(" ")), kV.createElement("text", mV({}, (0, IV.e)(UV, !0), {
          x: EV,
          y: uV,
          className: (0, fV.c)("recharts-text", cV),
          textAnchor: eV,
          fill: oV.includes("url") ? ZV : oV
        }), tV.map((function(VV, GV) {
          var FV = VV.words.join(CV ? "" : " ");
          return kV.createElement("tspan", {
            x: EV,
            dy: 0 === GV ? JV : dV,
            key: "".concat(FV, "-").concat(GV)
          }, FV)
        })))
      }
  },
  9097: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => bV
    });
    var kV = FV(76),
      iV = FV(8618),
      lV = FV.n(iV),
      fV = FV(8512),
      KV = FV.n(fV),
      yV = FV(8168),
      IV = FV(8251);

    function dV(VV) {
      return dV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, dV(VV)
    }

    function XV() {
      return XV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, XV.apply(this, arguments)
    }

    function MV(VV, GV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, GV) {
        var FV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != FV) {
          var kV, iV, lV, fV, KV = [],
            yV = !0,
            IV = !1;
          try {
            if (lV = (FV = FV.call(VV)).next, 0 === GV) {
              if (Object(FV) !== FV) return;
              yV = !1
            } else
              for (; !(yV = (kV = lV.call(FV)).done) && (KV.push(kV.value), KV.length !== GV); yV = !0);
          } catch (VV) {
            IV = !0, iV = VV
          } finally {
            try {
              if (!yV && null != FV.return && (fV = FV.return(), Object(fV) !== fV)) return
            } finally {
              if (IV) throw iV
            }
          }
          return KV
        }
      }(VV, GV) || function(VV, GV) {
        if (!VV) return;
        if ("string" === typeof VV) return LV(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === FV && VV.constructor && (FV = VV.constructor.name);
        if ("Map" === FV || "Set" === FV) return Array.from(VV);
        if ("Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV)) return LV(VV, GV)
      }(VV, GV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function LV(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }

    function jV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function RV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? jV(Object(FV), !0).forEach((function(GV) {
          eV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : jV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function eV(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != dV(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != dV(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == dV(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function gV(VV) {
      return Array.isArray(VV) && (0, IV.q)(VV[0]) && (0, IV.q)(VV[1]) ? VV.join(" ~ ") : VV
    }
    var YV = function(VV) {
      var GV = VV.separator,
        FV = void 0 === GV ? " : " : GV,
        iV = VV.contentStyle,
        fV = void 0 === iV ? {} : iV,
        dV = VV.itemStyle,
        LV = void 0 === dV ? {} : dV,
        jV = VV.labelStyle,
        eV = void 0 === jV ? {} : jV,
        YV = VV.payload,
        wV = VV.formatter,
        oV = VV.itemSorter,
        OV = VV.wrapperClassName,
        tV = VV.labelClassName,
        qV = VV.label,
        AV = VV.labelFormatter,
        TV = VV.accessibilityLayer,
        cV = void 0 !== TV && TV,
        pV = RV({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, fV),
        aV = RV({
          margin: 0
        }, eV),
        BV = !KV()(qV),
        mV = BV ? qV : "",
        DV = (0, yV.c)("recharts-default-tooltip", OV),
        CV = (0, yV.c)("recharts-tooltip-label", tV);
      BV && AV && void 0 !== YV && null !== YV && (mV = AV(qV, YV));
      var UV = cV ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return kV.createElement("div", XV({
        className: DV,
        style: pV
      }, UV), kV.createElement("p", {
        className: CV,
        style: aV
      }, kV.isValidElement(mV) ? mV : "".concat(mV)), function() {
        if (YV && YV.length) {
          var VV = (oV ? lV()(YV, oV) : YV).map((function(VV, GV) {
            if ("none" === VV.type) return null;
            var iV = RV({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: VV.color || "#000"
              }, LV),
              lV = VV.formatter || wV || gV,
              fV = VV.value,
              KV = VV.name,
              yV = fV,
              dV = KV;
            if (lV && null != yV && null != dV) {
              var XV = lV(fV, KV, VV, GV, YV);
              if (Array.isArray(XV)) {
                var jV = MV(XV, 2);
                yV = jV[0], dV = jV[1]
              } else yV = XV
            }
            return kV.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(GV),
              style: iV
            }, (0, IV.q)(dV) ? kV.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, dV) : null, (0, IV.q)(dV) ? kV.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, FV) : null, kV.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, yV), kV.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, VV.unit || ""))
          }));
          return kV.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, VV)
        }
        return null
      }())
    };

    function wV(VV) {
      return wV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, wV(VV)
    }

    function oV(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != wV(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != wV(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == wV(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }
    var OV = "recharts-tooltip-wrapper",
      tV = {
        visibility: "hidden"
      };

    function qV(VV) {
      var GV = VV.coordinate,
        FV = VV.translateX,
        kV = VV.translateY;
      return (0, yV.c)(OV, oV(oV(oV(oV({}, "".concat(OV, "-right"), (0, IV.s)(FV) && GV && (0, IV.s)(GV.x) && FV >= GV.x), "".concat(OV, "-left"), (0, IV.s)(FV) && GV && (0, IV.s)(GV.x) && FV < GV.x), "".concat(OV, "-bottom"), (0, IV.s)(kV) && GV && (0, IV.s)(GV.y) && kV >= GV.y), "".concat(OV, "-top"), (0, IV.s)(kV) && GV && (0, IV.s)(GV.y) && kV < GV.y))
    }

    function AV(VV) {
      var GV = VV.allowEscapeViewBox,
        FV = VV.coordinate,
        kV = VV.key,
        iV = VV.offsetTopLeft,
        lV = VV.position,
        fV = VV.reverseDirection,
        KV = VV.tooltipDimension,
        yV = VV.viewBox,
        dV = VV.viewBoxDimension;
      if (lV && (0, IV.s)(lV[kV])) return lV[kV];
      var XV = FV[kV] - KV - iV,
        MV = FV[kV] + iV;
      return GV[kV] ? fV[kV] ? XV : MV : fV[kV] ? XV < yV[kV] ? Math.max(MV, yV[kV]) : Math.max(XV, yV[kV]) : MV + KV > yV[kV] + dV ? Math.max(XV, yV[kV]) : Math.max(MV, yV[kV])
    }

    function TV(VV) {
      return TV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, TV(VV)
    }

    function cV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function pV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? cV(Object(FV), !0).forEach((function(GV) {
          UV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : cV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function aV(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, JV(kV.key), kV)
      }
    }

    function BV(VV, GV, FV) {
      return GV = DV(GV),
        function(VV, GV) {
          if (GV && ("object" === TV(GV) || "function" === typeof GV)) return GV;
          if (void 0 !== GV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, mV() ? Reflect.construct(GV, FV || [], DV(VV).constructor) : GV.apply(VV, FV))
    }

    function mV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (mV = function() {
        return !!VV
      })()
    }

    function DV(VV) {
      return DV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, DV(VV)
    }

    function CV(VV, GV) {
      return CV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, GV) {
        return VV.__proto__ = GV, VV
      }, CV(VV, GV)
    }

    function UV(VV, GV, FV) {
      return (GV = JV(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function JV(VV) {
      var GV = function(VV, GV) {
        if ("object" != TV(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != TV(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == TV(GV) ? GV : GV + ""
    }
    var EV = function(VV) {
        function GV() {
          var VV;
          ! function(VV, GV) {
            if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
          }(this, GV);
          for (var FV = arguments.length, kV = new Array(FV), iV = 0; iV < FV; iV++) kV[iV] = arguments[iV];
          return UV(VV = BV(this, GV, [].concat(kV)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), UV(VV, "handleKeyDown", (function(GV) {
            var FV, kV, iV, lV;
            "Escape" === GV.key && VV.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (FV = null === (kV = VV.props.coordinate) || void 0 === kV ? void 0 : kV.x) && void 0 !== FV ? FV : 0,
                y: null !== (iV = null === (lV = VV.props.coordinate) || void 0 === lV ? void 0 : lV.y) && void 0 !== iV ? iV : 0
              }
            })
          })), VV
        }
        return function(VV, GV) {
          if ("function" !== typeof GV && null !== GV) throw new TypeError("Super expression must either be null or a function");
          VV.prototype = Object.create(GV && GV.prototype, {
            constructor: {
              value: VV,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(VV, "prototype", {
            writable: !1
          }), GV && CV(VV, GV)
        }(GV, VV), FV = GV, (iV = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var VV = this.wrapperNode.getBoundingClientRect();
              (Math.abs(VV.width - this.state.lastBoundingBox.width) > 1 || Math.abs(VV.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: VV.width,
                  height: VV.height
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
            var VV, GV;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (VV = this.props.coordinate) || void 0 === VV ? void 0 : VV.x) === this.state.dismissedAtCoordinate.x && (null === (GV = this.props.coordinate) || void 0 === GV ? void 0 : GV.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var VV = this,
              GV = this.props,
              FV = GV.active,
              iV = GV.allowEscapeViewBox,
              lV = GV.animationDuration,
              fV = GV.animationEasing,
              KV = GV.children,
              yV = GV.coordinate,
              IV = GV.hasPayload,
              dV = GV.isAnimationActive,
              XV = GV.offset,
              MV = GV.position,
              LV = GV.reverseDirection,
              jV = GV.useTranslate3d,
              RV = GV.viewBox,
              eV = GV.wrapperStyle,
              gV = function(VV) {
                var GV, FV, kV = VV.allowEscapeViewBox,
                  iV = VV.coordinate,
                  lV = VV.offsetTopLeft,
                  fV = VV.position,
                  KV = VV.reverseDirection,
                  yV = VV.tooltipBox,
                  IV = VV.useTranslate3d,
                  dV = VV.viewBox;
                return {
                  cssProperties: yV.height > 0 && yV.width > 0 && iV ? function(VV) {
                    var GV = VV.translateX,
                      FV = VV.translateY;
                    return {
                      transform: VV.useTranslate3d ? "translate3d(".concat(GV, "px, ").concat(FV, "px, 0)") : "translate(".concat(GV, "px, ").concat(FV, "px)")
                    }
                  }({
                    translateX: GV = AV({
                      allowEscapeViewBox: kV,
                      coordinate: iV,
                      key: "x",
                      offsetTopLeft: lV,
                      position: fV,
                      reverseDirection: KV,
                      tooltipDimension: yV.width,
                      viewBox: dV,
                      viewBoxDimension: dV.width
                    }),
                    translateY: FV = AV({
                      allowEscapeViewBox: kV,
                      coordinate: iV,
                      key: "y",
                      offsetTopLeft: lV,
                      position: fV,
                      reverseDirection: KV,
                      tooltipDimension: yV.height,
                      viewBox: dV,
                      viewBoxDimension: dV.height
                    }),
                    useTranslate3d: IV
                  }) : tV,
                  cssClasses: qV({
                    translateX: GV,
                    translateY: FV,
                    coordinate: iV
                  })
                }
              }({
                allowEscapeViewBox: iV,
                coordinate: yV,
                offsetTopLeft: XV,
                position: MV,
                reverseDirection: LV,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: jV,
                viewBox: RV
              }),
              YV = gV.cssClasses,
              wV = gV.cssProperties,
              oV = pV(pV({
                transition: dV && FV ? "transform ".concat(lV, "ms ").concat(fV) : void 0
              }, wV), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && FV && IV ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, eV);
            return kV.createElement("div", {
              tabIndex: -1,
              className: YV,
              style: oV,
              ref: function(GV) {
                VV.wrapperNode = GV
              }
            }, KV)
          }
        }]) && aV(FV.prototype, iV), lV && aV(FV, lV), Object.defineProperty(FV, "prototype", {
          writable: !1
        }), FV;
        var FV, iV, lV
      }(kV.PureComponent),
      uV = FV(9099),
      rV = FV(9104);

    function ZV(VV) {
      return ZV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, ZV(VV)
    }

    function WV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function vV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? WV(Object(FV), !0).forEach((function(GV) {
          sV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : WV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function SV(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, NV(kV.key), kV)
      }
    }

    function PV(VV, GV, FV) {
      return GV = nV(GV),
        function(VV, GV) {
          if (GV && ("object" === ZV(GV) || "function" === typeof GV)) return GV;
          if (void 0 !== GV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, HV() ? Reflect.construct(GV, FV || [], nV(VV).constructor) : GV.apply(VV, FV))
    }

    function HV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (HV = function() {
        return !!VV
      })()
    }

    function nV(VV) {
      return nV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, nV(VV)
    }

    function xV(VV, GV) {
      return xV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, GV) {
        return VV.__proto__ = GV, VV
      }, xV(VV, GV)
    }

    function sV(VV, GV, FV) {
      return (GV = NV(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function NV(VV) {
      var GV = function(VV, GV) {
        if ("object" != ZV(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != ZV(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == ZV(GV) ? GV : GV + ""
    }

    function zV(VV) {
      return VV.dataKey
    }
    var bV = function(VV) {
      function GV() {
        return function(VV, GV) {
          if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
        }(this, GV), PV(this, GV, arguments)
      }
      return function(VV, GV) {
        if ("function" !== typeof GV && null !== GV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(GV && GV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), GV && xV(VV, GV)
      }(GV, VV), FV = GV, (iV = [{
        key: "render",
        value: function() {
          var VV = this,
            GV = this.props,
            FV = GV.active,
            iV = GV.allowEscapeViewBox,
            lV = GV.animationDuration,
            fV = GV.animationEasing,
            KV = GV.content,
            yV = GV.coordinate,
            IV = GV.filterNull,
            dV = GV.isAnimationActive,
            XV = GV.offset,
            MV = GV.payload,
            LV = GV.payloadUniqBy,
            jV = GV.position,
            RV = GV.reverseDirection,
            eV = GV.useTranslate3d,
            gV = GV.viewBox,
            wV = GV.wrapperStyle,
            oV = null !== MV && void 0 !== MV ? MV : [];
          IV && oV.length && (oV = (0, rV.c)(MV.filter((function(GV) {
            return null != GV.value && (!0 !== GV.hide || VV.props.includeHidden)
          })), LV, zV));
          var OV = oV.length > 0;
          return kV.createElement(EV, {
            allowEscapeViewBox: iV,
            animationDuration: lV,
            animationEasing: fV,
            isAnimationActive: dV,
            active: FV,
            coordinate: yV,
            hasPayload: OV,
            offset: XV,
            position: jV,
            reverseDirection: RV,
            useTranslate3d: eV,
            viewBox: gV,
            wrapperStyle: wV
          }, function(VV, GV) {
            return kV.isValidElement(VV) ? kV.cloneElement(VV, GV) : "function" === typeof VV ? kV.createElement(VV, GV) : kV.createElement(YV, GV)
          }(KV, vV(vV({}, this.props), {}, {
            payload: oV
          })))
        }
      }]) && SV(FV.prototype, iV), lV && SV(FV, lV), Object.defineProperty(FV, "prototype", {
        writable: !1
      }), FV;
      var FV, iV, lV
    }(kV.PureComponent);
    sV(bV, "displayName", "Tooltip"), sV(bV, "defaultProps", {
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
      isAnimationActive: !uV.d.isSsr,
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
  9091: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => IV
    });
    var kV = FV(76),
      iV = FV(8168),
      lV = FV(8525),
      fV = ["children", "className"];

    function KV() {
      return KV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, KV.apply(this, arguments)
    }

    function yV(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, kV)) {
            if (GV.indexOf(kV) >= 0) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }
    var IV = kV.forwardRef((function(VV, GV) {
      var FV = VV.children,
        IV = VV.className,
        dV = yV(VV, fV),
        XV = (0, iV.c)("recharts-layer", IV);
      return kV.createElement("g", KV({
        className: XV
      }, (0, lV.e)(dV, !0), {
        ref: GV
      }), FV)
    }))
  },
  9083: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => IV
    });
    var kV = FV(76),
      iV = FV(8168),
      lV = FV(8525),
      fV = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function KV() {
      return KV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, KV.apply(this, arguments)
    }

    function yV(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, kV)) {
            if (GV.indexOf(kV) >= 0) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }

    function IV(VV) {
      var GV = VV.children,
        FV = VV.width,
        IV = VV.height,
        dV = VV.viewBox,
        XV = VV.className,
        MV = VV.style,
        LV = VV.title,
        jV = VV.desc,
        RV = yV(VV, fV),
        eV = dV || {
          width: FV,
          height: IV,
          x: 0,
          y: 0
        },
        gV = (0, iV.c)("recharts-surface", XV);
      return kV.createElement("svg", KV({}, (0, lV.e)(RV, !0, "svg"), {
        className: gV,
        width: FV,
        height: IV,
        style: MV,
        viewBox: "".concat(eV.x, " ").concat(eV.y, " ").concat(eV.width, " ").concat(eV.height)
      }), kV.createElement("title", null, LV), kV.createElement("desc", null, jV), GV)
    }
  },
  9462: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => wV,
      e: () => tV,
      i: () => aV,
      l: () => pV,
      n: () => oV,
      o: () => cV,
      p: () => TV,
      s: () => OV,
      w: () => AV,
      A: () => qV
    });
    var kV = FV(76),
      iV = FV(9074),
      lV = FV(9470),
      fV = FV.n(lV),
      KV = FV(9395),
      yV = FV.n(KV),
      IV = FV(8297),
      dV = FV.n(IV)()((function(VV) {
        return {
          x: VV.left,
          y: VV.top,
          width: VV.width,
          height: VV.height
        }
      }), (function(VV) {
        return ["l", VV.left, "t", VV.top, "w", VV.width, "h", VV.height].join("")
      })),
      XV = FV(8251);
    var MV = (0, kV.createContext)(void 0),
      LV = (0, kV.createContext)(void 0),
      jV = (0, kV.createContext)(void 0),
      RV = (0, kV.createContext)({}),
      eV = (0, kV.createContext)(void 0),
      gV = (0, kV.createContext)(0),
      YV = (0, kV.createContext)(0),
      wV = function(VV) {
        var GV = VV.state,
          FV = GV.xAxisMap,
          iV = GV.yAxisMap,
          lV = GV.offset,
          fV = VV.clipPathId,
          KV = VV.children,
          yV = VV.width,
          IV = VV.height,
          XV = dV(lV);
        return kV.createElement(MV.Provider, {
          value: FV
        }, kV.createElement(LV.Provider, {
          value: iV
        }, kV.createElement(RV.Provider, {
          value: lV
        }, kV.createElement(jV.Provider, {
          value: XV
        }, kV.createElement(eV.Provider, {
          value: fV
        }, kV.createElement(gV.Provider, {
          value: IV
        }, kV.createElement(YV.Provider, {
          value: yV
        }, KV)))))))
      },
      oV = function() {
        return (0, kV.useContext)(eV)
      };
    var OV = function(VV) {
        var GV = (0, kV.useContext)(MV);
        null == GV && (0, iV.e)(!1);
        var FV = GV[VV];
        return null == FV && (0, iV.e)(!1), FV
      },
      tV = function() {
        var VV = (0, kV.useContext)(MV);
        return (0, XV.h)(VV)
      },
      qV = function() {
        var VV = (0, kV.useContext)(LV);
        return fV()(VV, (function(VV) {
          return yV()(VV.domain, Number.isFinite)
        })) || (0, XV.h)(VV)
      },
      AV = function(VV) {
        var GV = (0, kV.useContext)(LV);
        null == GV && (0, iV.e)(!1);
        var FV = GV[VV];
        return null == FV && (0, iV.e)(!1), FV
      },
      TV = function() {
        return (0, kV.useContext)(jV)
      },
      cV = function() {
        return (0, kV.useContext)(RV)
      },
      pV = function() {
        return (0, kV.useContext)(YV)
      },
      aV = function() {
        return (0, kV.useContext)(gV)
      }
  },
  9491: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => zV
    });
    var kV = FV(76);

    function iV() {}

    function lV(VV, GV, FV) {
      VV._context.bezierCurveTo((2 * VV._x0 + VV._x1) / 3, (2 * VV._y0 + VV._y1) / 3, (VV._x0 + 2 * VV._x1) / 3, (VV._y0 + 2 * VV._y1) / 3, (VV._x0 + 4 * VV._x1 + GV) / 6, (VV._y0 + 4 * VV._y1 + FV) / 6)
    }

    function fV(VV) {
      this._context = VV
    }

    function KV(VV) {
      this._context = VV
    }

    function yV(VV) {
      this._context = VV
    }
    fV.prototype = {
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
            lV(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(VV, GV) {
        switch (VV = +VV, GV = +GV, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(VV, GV) : this._context.moveTo(VV, GV);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            lV(this, VV, GV)
        }
        this._x0 = this._x1, this._x1 = VV, this._y0 = this._y1, this._y1 = GV
      }
    }, KV.prototype = {
      areaStart: iV,
      areaEnd: iV,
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
      point: function(VV, GV) {
        switch (VV = +VV, GV = +GV, this._point) {
          case 0:
            this._point = 1, this._x2 = VV, this._y2 = GV;
            break;
          case 1:
            this._point = 2, this._x3 = VV, this._y3 = GV;
            break;
          case 2:
            this._point = 3, this._x4 = VV, this._y4 = GV, this._context.moveTo((this._x0 + 4 * this._x1 + VV) / 6, (this._y0 + 4 * this._y1 + GV) / 6);
            break;
          default:
            lV(this, VV, GV)
        }
        this._x0 = this._x1, this._x1 = VV, this._y0 = this._y1, this._y1 = GV
      }
    }, yV.prototype = {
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
      point: function(VV, GV) {
        switch (VV = +VV, GV = +GV, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var FV = (this._x0 + 4 * this._x1 + VV) / 6,
              kV = (this._y0 + 4 * this._y1 + GV) / 6;
            this._line ? this._context.lineTo(FV, kV) : this._context.moveTo(FV, kV);
            break;
          case 3:
            this._point = 4;
          default:
            lV(this, VV, GV)
        }
        this._x0 = this._x1, this._x1 = VV, this._y0 = this._y1, this._y1 = GV
      }
    };
    class IV {
      constructor(VV, GV) {
        this._context = VV, this._x = GV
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
      point(VV, GV) {
        switch (VV = +VV, GV = +GV, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(VV, GV) : this._context.moveTo(VV, GV);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + VV) / 2, this._y0, this._x0, GV, VV, GV) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + GV) / 2, VV, this._y0, VV, GV)
        }
        this._x0 = VV, this._y0 = GV
      }
    }

    function dV(VV) {
      this._context = VV
    }

    function XV(VV) {
      this._context = VV
    }

    function MV(VV) {
      return new XV(VV)
    }

    function LV(VV) {
      return VV < 0 ? -1 : 1
    }

    function jV(VV, GV, FV) {
      var kV = VV._x1 - VV._x0,
        iV = GV - VV._x1,
        lV = (VV._y1 - VV._y0) / (kV || iV < 0 && -0),
        fV = (FV - VV._y1) / (iV || kV < 0 && -0),
        KV = (lV * iV + fV * kV) / (kV + iV);
      return (LV(lV) + LV(fV)) * Math.min(Math.abs(lV), Math.abs(fV), .5 * Math.abs(KV)) || 0
    }

    function RV(VV, GV) {
      var FV = VV._x1 - VV._x0;
      return FV ? (3 * (VV._y1 - VV._y0) / FV - GV) / 2 : GV
    }

    function eV(VV, GV, FV) {
      var kV = VV._x0,
        iV = VV._y0,
        lV = VV._x1,
        fV = VV._y1,
        KV = (lV - kV) / 3;
      VV._context.bezierCurveTo(kV + KV, iV + KV * GV, lV - KV, fV - KV * FV, lV, fV)
    }

    function gV(VV) {
      this._context = VV
    }

    function YV(VV) {
      this._context = new wV(VV)
    }

    function wV(VV) {
      this._context = VV
    }

    function oV(VV) {
      this._context = VV
    }

    function OV(VV) {
      var GV, FV, kV = VV.length - 1,
        iV = new Array(kV),
        lV = new Array(kV),
        fV = new Array(kV);
      for (iV[0] = 0, lV[0] = 2, fV[0] = VV[0] + 2 * VV[1], GV = 1; GV < kV - 1; ++GV) iV[GV] = 1, lV[GV] = 4, fV[GV] = 4 * VV[GV] + 2 * VV[GV + 1];
      for (iV[kV - 1] = 2, lV[kV - 1] = 7, fV[kV - 1] = 8 * VV[kV - 1] + VV[kV], GV = 1; GV < kV; ++GV) FV = iV[GV] / lV[GV - 1], lV[GV] -= FV, fV[GV] -= FV * fV[GV - 1];
      for (iV[kV - 1] = fV[kV - 1] / lV[kV - 1], GV = kV - 2; GV >= 0; --GV) iV[GV] = (fV[GV] - iV[GV + 1]) / lV[GV];
      for (lV[kV - 1] = (VV[kV] + iV[kV - 1]) / 2, GV = 0; GV < kV - 1; ++GV) lV[GV] = 2 * VV[GV + 1] - iV[GV + 1];
      return [iV, lV]
    }

    function tV(VV, GV) {
      this._context = VV, this._t = GV
    }
    dV.prototype = {
      areaStart: iV,
      areaEnd: iV,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(VV, GV) {
        VV = +VV, GV = +GV, this._point ? this._context.lineTo(VV, GV) : (this._point = 1, this._context.moveTo(VV, GV))
      }
    }, XV.prototype = {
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
      point: function(VV, GV) {
        switch (VV = +VV, GV = +GV, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(VV, GV) : this._context.moveTo(VV, GV);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(VV, GV)
        }
      }
    }, gV.prototype = {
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
            eV(this, this._t0, RV(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(VV, GV) {
        var FV = NaN;
        if (GV = +GV, (VV = +VV) !== this._x1 || GV !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(VV, GV) : this._context.moveTo(VV, GV);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, eV(this, RV(this, FV = jV(this, VV, GV)), FV);
              break;
            default:
              eV(this, this._t0, FV = jV(this, VV, GV))
          }
          this._x0 = this._x1, this._x1 = VV, this._y0 = this._y1, this._y1 = GV, this._t0 = FV
        }
      }
    }, (YV.prototype = Object.create(gV.prototype)).point = function(VV, GV) {
      gV.prototype.point.call(this, GV, VV)
    }, wV.prototype = {
      moveTo: function(VV, GV) {
        this._context.moveTo(GV, VV)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(VV, GV) {
        this._context.lineTo(GV, VV)
      },
      bezierCurveTo: function(VV, GV, FV, kV, iV, lV) {
        this._context.bezierCurveTo(GV, VV, kV, FV, lV, iV)
      }
    }, oV.prototype = {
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
        var VV = this._x,
          GV = this._y,
          FV = VV.length;
        if (FV)
          if (this._line ? this._context.lineTo(VV[0], GV[0]) : this._context.moveTo(VV[0], GV[0]), 2 === FV) this._context.lineTo(VV[1], GV[1]);
          else
            for (var kV = OV(VV), iV = OV(GV), lV = 0, fV = 1; fV < FV; ++lV, ++fV) this._context.bezierCurveTo(kV[0][lV], iV[0][lV], kV[1][lV], iV[1][lV], VV[fV], GV[fV]);
        (this._line || 0 !== this._line && 1 === FV) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(VV, GV) {
        this._x.push(+VV), this._y.push(+GV)
      }
    }, tV.prototype = {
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
      point: function(VV, GV) {
        switch (VV = +VV, GV = +GV, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(VV, GV) : this._context.moveTo(VV, GV);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, GV), this._context.lineTo(VV, GV);
            else {
              var FV = this._x * (1 - this._t) + VV * this._t;
              this._context.lineTo(FV, this._y), this._context.lineTo(FV, GV)
            }
        }
        this._x = VV, this._y = GV
      }
    };
    var qV = FV(9347),
      AV = FV(9227),
      TV = FV(9231);

    function cV(VV) {
      return VV[0]
    }

    function pV(VV) {
      return VV[1]
    }

    function aV(VV, GV) {
      var FV = (0, AV.d)(!0),
        kV = null,
        iV = MV,
        lV = null,
        fV = (0, TV.e)(KV);

      function KV(KV) {
        var yV, IV, dV, XV = (KV = (0, qV.e)(KV)).length,
          MV = !1;
        for (null == kV && (lV = iV(dV = fV())), yV = 0; yV <= XV; ++yV) !(yV < XV && FV(IV = KV[yV], yV, KV)) === MV && ((MV = !MV) ? lV.lineStart() : lV.lineEnd()), MV && lV.point(+VV(IV, yV, KV), +GV(IV, yV, KV));
        if (dV) return lV = null, dV + "" || null
      }
      return VV = "function" === typeof VV ? VV : void 0 === VV ? cV : (0, AV.d)(VV), GV = "function" === typeof GV ? GV : void 0 === GV ? pV : (0, AV.d)(GV), KV.x = function(GV) {
        return arguments.length ? (VV = "function" === typeof GV ? GV : (0, AV.d)(+GV), KV) : VV
      }, KV.y = function(VV) {
        return arguments.length ? (GV = "function" === typeof VV ? VV : (0, AV.d)(+VV), KV) : GV
      }, KV.defined = function(VV) {
        return arguments.length ? (FV = "function" === typeof VV ? VV : (0, AV.d)(!!VV), KV) : FV
      }, KV.curve = function(VV) {
        return arguments.length ? (iV = VV, null != kV && (lV = iV(kV)), KV) : iV
      }, KV.context = function(VV) {
        return arguments.length ? (null == VV ? kV = lV = null : lV = iV(kV = VV), KV) : kV
      }, KV
    }

    function BV(VV, GV, FV) {
      var kV = null,
        iV = (0, AV.d)(!0),
        lV = null,
        fV = MV,
        KV = null,
        yV = (0, TV.e)(IV);

      function IV(IV) {
        var dV, XV, MV, LV, jV, RV = (IV = (0, qV.e)(IV)).length,
          eV = !1,
          gV = new Array(RV),
          YV = new Array(RV);
        for (null == lV && (KV = fV(jV = yV())), dV = 0; dV <= RV; ++dV) {
          if (!(dV < RV && iV(LV = IV[dV], dV, IV)) === eV)
            if (eV = !eV) XV = dV, KV.areaStart(), KV.lineStart();
            else {
              for (KV.lineEnd(), KV.lineStart(), MV = dV - 1; MV >= XV; --MV) KV.point(gV[MV], YV[MV]);
              KV.lineEnd(), KV.areaEnd()
            } eV && (gV[dV] = +VV(LV, dV, IV), YV[dV] = +GV(LV, dV, IV), KV.point(kV ? +kV(LV, dV, IV) : gV[dV], FV ? +FV(LV, dV, IV) : YV[dV]))
        }
        if (jV) return KV = null, jV + "" || null
      }

      function dV() {
        return aV().defined(iV).curve(fV).context(lV)
      }
      return VV = "function" === typeof VV ? VV : void 0 === VV ? cV : (0, AV.d)(+VV), GV = "function" === typeof GV ? GV : void 0 === GV ? (0, AV.d)(0) : (0, AV.d)(+GV), FV = "function" === typeof FV ? FV : void 0 === FV ? pV : (0, AV.d)(+FV), IV.x = function(GV) {
        return arguments.length ? (VV = "function" === typeof GV ? GV : (0, AV.d)(+GV), kV = null, IV) : VV
      }, IV.x0 = function(GV) {
        return arguments.length ? (VV = "function" === typeof GV ? GV : (0, AV.d)(+GV), IV) : VV
      }, IV.x1 = function(VV) {
        return arguments.length ? (kV = null == VV ? null : "function" === typeof VV ? VV : (0, AV.d)(+VV), IV) : kV
      }, IV.y = function(VV) {
        return arguments.length ? (GV = "function" === typeof VV ? VV : (0, AV.d)(+VV), FV = null, IV) : GV
      }, IV.y0 = function(VV) {
        return arguments.length ? (GV = "function" === typeof VV ? VV : (0, AV.d)(+VV), IV) : GV
      }, IV.y1 = function(VV) {
        return arguments.length ? (FV = null == VV ? null : "function" === typeof VV ? VV : (0, AV.d)(+VV), IV) : FV
      }, IV.lineX0 = IV.lineY0 = function() {
        return dV().x(VV).y(GV)
      }, IV.lineY1 = function() {
        return dV().x(VV).y(FV)
      }, IV.lineX1 = function() {
        return dV().x(kV).y(GV)
      }, IV.defined = function(VV) {
        return arguments.length ? (iV = "function" === typeof VV ? VV : (0, AV.d)(!!VV), IV) : iV
      }, IV.curve = function(VV) {
        return arguments.length ? (fV = VV, null != lV && (KV = fV(lV)), IV) : fV
      }, IV.context = function(VV) {
        return arguments.length ? (null == VV ? lV = KV = null : KV = fV(lV = VV), IV) : lV
      }, IV
    }
    var mV = FV(9178),
      DV = FV.n(mV),
      CV = FV(8353),
      UV = FV.n(CV),
      JV = FV(8168),
      EV = FV(8555),
      uV = FV(8525),
      rV = FV(8251);

    function ZV(VV) {
      return ZV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, ZV(VV)
    }

    function WV() {
      return WV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, WV.apply(this, arguments)
    }

    function vV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function SV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? vV(Object(FV), !0).forEach((function(GV) {
          PV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : vV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function PV(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != ZV(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != ZV(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == ZV(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }
    var HV = {
        curveBasisClosed: function(VV) {
          return new KV(VV)
        },
        curveBasisOpen: function(VV) {
          return new yV(VV)
        },
        curveBasis: function(VV) {
          return new fV(VV)
        },
        curveBumpX: function(VV) {
          return new IV(VV, !0)
        },
        curveBumpY: function(VV) {
          return new IV(VV, !1)
        },
        curveLinearClosed: function(VV) {
          return new dV(VV)
        },
        curveLinear: MV,
        curveMonotoneX: function(VV) {
          return new gV(VV)
        },
        curveMonotoneY: function(VV) {
          return new YV(VV)
        },
        curveNatural: function(VV) {
          return new oV(VV)
        },
        curveStep: function(VV) {
          return new tV(VV, .5)
        },
        curveStepAfter: function(VV) {
          return new tV(VV, 1)
        },
        curveStepBefore: function(VV) {
          return new tV(VV, 0)
        }
      },
      nV = function(VV) {
        return VV.x === +VV.x && VV.y === +VV.y
      },
      xV = function(VV) {
        return VV.x
      },
      sV = function(VV) {
        return VV.y
      },
      NV = function(VV) {
        var GV, FV = VV.type,
          kV = void 0 === FV ? "linear" : FV,
          iV = VV.points,
          lV = void 0 === iV ? [] : iV,
          fV = VV.baseLine,
          KV = VV.layout,
          yV = VV.connectNulls,
          IV = void 0 !== yV && yV,
          dV = function(VV, GV) {
            if (UV()(VV)) return VV;
            var FV = "curve".concat(DV()(VV));
            return "curveMonotone" !== FV && "curveBump" !== FV || !GV ? HV[FV] || MV : HV["".concat(FV).concat("vertical" === GV ? "Y" : "X")]
          }(kV, KV),
          XV = IV ? lV.filter((function(VV) {
            return nV(VV)
          })) : lV;
        if (Array.isArray(fV)) {
          var LV = IV ? fV.filter((function(VV) {
              return nV(VV)
            })) : fV,
            jV = XV.map((function(VV, GV) {
              return SV(SV({}, VV), {}, {
                base: LV[GV]
              })
            }));
          return (GV = "vertical" === KV ? BV().y(sV).x1(xV).x0((function(VV) {
            return VV.base.x
          })) : BV().x(xV).y1(sV).y0((function(VV) {
            return VV.base.y
          }))).defined(nV).curve(dV), GV(jV)
        }
        return (GV = "vertical" === KV && (0, rV.s)(fV) ? BV().y(sV).x1(xV).x0(fV) : (0, rV.s)(fV) ? BV().x(xV).y1(sV).y0(fV) : aV().x(xV).y(sV)).defined(nV).curve(dV), GV(XV)
      },
      zV = function(VV) {
        var GV = VV.className,
          FV = VV.points,
          iV = VV.path,
          lV = VV.pathRef;
        if ((!FV || !FV.length) && !iV) return null;
        var fV = FV && FV.length ? NV(VV) : iV;
        return kV.createElement("path", WV({}, (0, uV.e)(VV, !1), (0, EV.o)(VV), {
          className: (0, JV.c)("recharts-curve", GV),
          d: fV,
          ref: lV
        }))
      }
  },
  9240: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV
    });
    var kV = FV(76),
      iV = FV(8168),
      lV = FV(8555),
      fV = FV(8525);

    function KV() {
      return KV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, KV.apply(this, arguments)
    }
    var yV = function(VV) {
      var GV = VV.cx,
        FV = VV.cy,
        yV = VV.r,
        IV = VV.className,
        dV = (0, iV.c)("recharts-dot", IV);
      return GV === +GV && FV === +FV && yV === +yV ? kV.createElement("circle", KV({}, (0, fV.e)(VV, !1), (0, lV.o)(VV), {
        className: dV,
        cx: GV,
        cy: FV,
        r: yV
      })) : null
    }
  },
  9243: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => gV,
      h: () => RV
    });
    var kV = FV(76),
      iV = FV(8168),
      lV = FV(9248),
      fV = FV(8525);

    function KV(VV) {
      return KV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, KV(VV)
    }

    function yV() {
      return yV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, yV.apply(this, arguments)
    }

    function IV(VV, GV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, GV) {
        var FV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != FV) {
          var kV, iV, lV, fV, KV = [],
            yV = !0,
            IV = !1;
          try {
            if (lV = (FV = FV.call(VV)).next, 0 === GV) {
              if (Object(FV) !== FV) return;
              yV = !1
            } else
              for (; !(yV = (kV = lV.call(FV)).done) && (KV.push(kV.value), KV.length !== GV); yV = !0);
          } catch (VV) {
            IV = !0, iV = VV
          } finally {
            try {
              if (!yV && null != FV.return && (fV = FV.return(), Object(fV) !== fV)) return
            } finally {
              if (IV) throw iV
            }
          }
          return KV
        }
      }(VV, GV) || function(VV, GV) {
        if (!VV) return;
        if ("string" === typeof VV) return dV(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === FV && VV.constructor && (FV = VV.constructor.name);
        if ("Map" === FV || "Set" === FV) return Array.from(VV);
        if ("Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV)) return dV(VV, GV)
      }(VV, GV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dV(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }

    function XV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function MV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? XV(Object(FV), !0).forEach((function(GV) {
          LV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : XV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function LV(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != KV(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != KV(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == KV(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }
    var jV = function(VV, GV, FV, kV, iV) {
        var lV, fV = Math.min(Math.abs(FV) / 2, Math.abs(kV) / 2),
          KV = kV >= 0 ? 1 : -1,
          yV = FV >= 0 ? 1 : -1,
          IV = kV >= 0 && FV >= 0 || kV < 0 && FV < 0 ? 1 : 0;
        if (fV > 0 && iV instanceof Array) {
          for (var dV = [0, 0, 0, 0], XV = 0; XV < 4; XV++) dV[XV] = iV[XV] > fV ? fV : iV[XV];
          lV = "M".concat(VV, ",").concat(GV + KV * dV[0]), dV[0] > 0 && (lV += "A ".concat(dV[0], ",").concat(dV[0], ",0,0,").concat(IV, ",").concat(VV + yV * dV[0], ",").concat(GV)), lV += "L ".concat(VV + FV - yV * dV[1], ",").concat(GV), dV[1] > 0 && (lV += "A ".concat(dV[1], ",").concat(dV[1], ",0,0,").concat(IV, ",\n        ").concat(VV + FV, ",").concat(GV + KV * dV[1])), lV += "L ".concat(VV + FV, ",").concat(GV + kV - KV * dV[2]), dV[2] > 0 && (lV += "A ".concat(dV[2], ",").concat(dV[2], ",0,0,").concat(IV, ",\n        ").concat(VV + FV - yV * dV[2], ",").concat(GV + kV)), lV += "L ".concat(VV + yV * dV[3], ",").concat(GV + kV), dV[3] > 0 && (lV += "A ".concat(dV[3], ",").concat(dV[3], ",0,0,").concat(IV, ",\n        ").concat(VV, ",").concat(GV + kV - KV * dV[3])), lV += "Z"
        } else if (fV > 0 && iV === +iV && iV > 0) {
          var MV = Math.min(fV, iV);
          lV = "M ".concat(VV, ",").concat(GV + KV * MV, "\n            A ").concat(MV, ",").concat(MV, ",0,0,").concat(IV, ",").concat(VV + yV * MV, ",").concat(GV, "\n            L ").concat(VV + FV - yV * MV, ",").concat(GV, "\n            A ").concat(MV, ",").concat(MV, ",0,0,").concat(IV, ",").concat(VV + FV, ",").concat(GV + KV * MV, "\n            L ").concat(VV + FV, ",").concat(GV + kV - KV * MV, "\n            A ").concat(MV, ",").concat(MV, ",0,0,").concat(IV, ",").concat(VV + FV - yV * MV, ",").concat(GV + kV, "\n            L ").concat(VV + yV * MV, ",").concat(GV + kV, "\n            A ").concat(MV, ",").concat(MV, ",0,0,").concat(IV, ",").concat(VV, ",").concat(GV + kV - KV * MV, " Z")
        } else lV = "M ".concat(VV, ",").concat(GV, " h ").concat(FV, " v ").concat(kV, " h ").concat(-FV, " Z");
        return lV
      },
      RV = function(VV, GV) {
        if (!VV || !GV) return !1;
        var FV = VV.x,
          kV = VV.y,
          iV = GV.x,
          lV = GV.y,
          fV = GV.width,
          KV = GV.height;
        if (Math.abs(fV) > 0 && Math.abs(KV) > 0) {
          var yV = Math.min(iV, iV + fV),
            IV = Math.max(iV, iV + fV),
            dV = Math.min(lV, lV + KV),
            XV = Math.max(lV, lV + KV);
          return FV >= yV && FV <= IV && kV >= dV && kV <= XV
        }
        return !1
      },
      eV = {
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
      gV = function(VV) {
        var GV = MV(MV({}, eV), VV),
          FV = (0, kV.useRef)(),
          KV = IV((0, kV.useState)(-1), 2),
          dV = KV[0],
          XV = KV[1];
        (0, kV.useEffect)((function() {
          if (FV.current && FV.current.getTotalLength) try {
            var VV = FV.current.getTotalLength();
            VV && XV(VV)
          } catch (GV) {}
        }), []);
        var LV = GV.x,
          RV = GV.y,
          gV = GV.width,
          YV = GV.height,
          wV = GV.radius,
          oV = GV.className,
          OV = GV.animationEasing,
          tV = GV.animationDuration,
          qV = GV.animationBegin,
          AV = GV.isAnimationActive,
          TV = GV.isUpdateAnimationActive;
        if (LV !== +LV || RV !== +RV || gV !== +gV || YV !== +YV || 0 === gV || 0 === YV) return null;
        var cV = (0, iV.c)("recharts-rectangle", oV);
        return TV ? kV.createElement(lV.d, {
          canBegin: dV > 0,
          from: {
            width: gV,
            height: YV,
            x: LV,
            y: RV
          },
          to: {
            width: gV,
            height: YV,
            x: LV,
            y: RV
          },
          duration: tV,
          animationEasing: OV,
          isActive: TV
        }, (function(VV) {
          var iV = VV.width,
            KV = VV.height,
            IV = VV.x,
            XV = VV.y;
          return kV.createElement(lV.d, {
            canBegin: dV > 0,
            from: "0px ".concat(-1 === dV ? 1 : dV, "px"),
            to: "".concat(dV, "px 0px"),
            attributeName: "strokeDasharray",
            EX: qV,
            duration: tV,
            isActive: AV,
            easing: OV
          }, kV.createElement("path", yV({}, (0, fV.e)(GV, !0), {
            className: cV,
            d: jV(IV, XV, iV, KV, wV),
            ref: FV
          })))
        })) : kV.createElement("path", yV({}, (0, fV.e)(GV, !0), {
          className: cV,
          d: jV(LV, RV, gV, YV, wV)
        }))
      }
  },
  9442: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => eV
    });
    var kV = FV(76),
      iV = FV(8168),
      lV = FV(8525),
      fV = FV(9361),
      KV = FV(8251);

    function yV(VV) {
      return yV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, yV(VV)
    }

    function IV() {
      return IV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, IV.apply(this, arguments)
    }

    function dV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function XV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? dV(Object(FV), !0).forEach((function(GV) {
          MV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : dV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function MV(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != yV(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != yV(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == yV(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }
    var LV = function(VV) {
        var GV = VV.cx,
          FV = VV.cy,
          kV = VV.radius,
          iV = VV.angle,
          lV = VV.sign,
          KV = VV.isExternal,
          yV = VV.cornerRadius,
          IV = VV.cornerIsExternal,
          dV = yV * (KV ? 1 : -1) + kV,
          XV = Math.asin(yV / dV) / fV.e,
          MV = IV ? iV : iV + lV * XV,
          LV = IV ? iV - lV * XV : iV;
        return {
          center: (0, fV.j)(GV, FV, dV, MV),
          circleTangency: (0, fV.j)(GV, FV, kV, MV),
          lineTangency: (0, fV.j)(GV, FV, dV * Math.cos(XV * fV.e), LV),
          AX: XV
        }
      },
      jV = function(VV) {
        var GV = VV.cx,
          FV = VV.cy,
          kV = VV.innerRadius,
          iV = VV.outerRadius,
          lV = VV.startAngle,
          yV = function(VV, GV) {
            return (0, KV.v)(GV - VV) * Math.min(Math.abs(GV - VV), 359.999)
          }(lV, VV.endAngle),
          IV = lV + yV,
          dV = (0, fV.j)(GV, FV, iV, lV),
          XV = (0, fV.j)(GV, FV, iV, IV),
          MV = "M ".concat(dV.x, ",").concat(dV.y, "\n    A ").concat(iV, ",").concat(iV, ",0,\n    ").concat(+(Math.abs(yV) > 180), ",").concat(+(lV > IV), ",\n    ").concat(XV.x, ",").concat(XV.y, "\n  ");
        if (kV > 0) {
          var LV = (0, fV.j)(GV, FV, kV, lV),
            jV = (0, fV.j)(GV, FV, kV, IV);
          MV += "L ".concat(jV.x, ",").concat(jV.y, "\n            A ").concat(kV, ",").concat(kV, ",0,\n            ").concat(+(Math.abs(yV) > 180), ",").concat(+(lV <= IV), ",\n            ").concat(LV.x, ",").concat(LV.y, " Z")
        } else MV += "L ".concat(GV, ",").concat(FV, " Z");
        return MV
      },
      RV = {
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
      eV = function(VV) {
        var GV = XV(XV({}, RV), VV),
          FV = GV.cx,
          fV = GV.cy,
          yV = GV.innerRadius,
          dV = GV.outerRadius,
          MV = GV.cornerRadius,
          eV = GV.forceCornerRadius,
          gV = GV.cornerIsExternal,
          YV = GV.startAngle,
          wV = GV.endAngle,
          oV = GV.className;
        if (dV < yV || YV === wV) return null;
        var OV, tV = (0, iV.c)("recharts-sector", oV),
          qV = dV - yV,
          AV = (0, KV.k)(MV, qV, 0, !0);
        return OV = AV > 0 && Math.abs(YV - wV) < 360 ? function(VV) {
          var GV = VV.cx,
            FV = VV.cy,
            kV = VV.innerRadius,
            iV = VV.outerRadius,
            lV = VV.cornerRadius,
            fV = VV.forceCornerRadius,
            yV = VV.cornerIsExternal,
            IV = VV.startAngle,
            dV = VV.endAngle,
            XV = (0, KV.v)(dV - IV),
            MV = LV({
              cx: GV,
              cy: FV,
              radius: iV,
              angle: IV,
              sign: XV,
              cornerRadius: lV,
              cornerIsExternal: yV
            }),
            RV = MV.circleTangency,
            eV = MV.lineTangency,
            gV = MV.AX,
            YV = LV({
              cx: GV,
              cy: FV,
              radius: iV,
              angle: dV,
              sign: -XV,
              cornerRadius: lV,
              cornerIsExternal: yV
            }),
            wV = YV.circleTangency,
            oV = YV.lineTangency,
            OV = YV.AX,
            tV = yV ? Math.abs(IV - dV) : Math.abs(IV - dV) - gV - OV;
          if (tV < 0) return fV ? "M ".concat(eV.x, ",").concat(eV.y, "\n        a").concat(lV, ",").concat(lV, ",0,0,1,").concat(2 * lV, ",0\n        a").concat(lV, ",").concat(lV, ",0,0,1,").concat(2 * -lV, ",0\n      ") : jV({
            cx: GV,
            cy: FV,
            innerRadius: kV,
            outerRadius: iV,
            startAngle: IV,
            endAngle: dV
          });
          var qV = "M ".concat(eV.x, ",").concat(eV.y, "\n    A").concat(lV, ",").concat(lV, ",0,0,").concat(+(XV < 0), ",").concat(RV.x, ",").concat(RV.y, "\n    A").concat(iV, ",").concat(iV, ",0,").concat(+(tV > 180), ",").concat(+(XV < 0), ",").concat(wV.x, ",").concat(wV.y, "\n    A").concat(lV, ",").concat(lV, ",0,0,").concat(+(XV < 0), ",").concat(oV.x, ",").concat(oV.y, "\n  ");
          if (kV > 0) {
            var AV = LV({
                cx: GV,
                cy: FV,
                radius: kV,
                angle: IV,
                sign: XV,
                isExternal: !0,
                cornerRadius: lV,
                cornerIsExternal: yV
              }),
              TV = AV.circleTangency,
              cV = AV.lineTangency,
              pV = AV.AX,
              aV = LV({
                cx: GV,
                cy: FV,
                radius: kV,
                angle: dV,
                sign: -XV,
                isExternal: !0,
                cornerRadius: lV,
                cornerIsExternal: yV
              }),
              BV = aV.circleTangency,
              mV = aV.lineTangency,
              DV = aV.AX,
              CV = yV ? Math.abs(IV - dV) : Math.abs(IV - dV) - pV - DV;
            if (CV < 0 && 0 === lV) return "".concat(qV, "L").concat(GV, ",").concat(FV, "Z");
            qV += "L".concat(mV.x, ",").concat(mV.y, "\n      A").concat(lV, ",").concat(lV, ",0,0,").concat(+(XV < 0), ",").concat(BV.x, ",").concat(BV.y, "\n      A").concat(kV, ",").concat(kV, ",0,").concat(+(CV > 180), ",").concat(+(XV > 0), ",").concat(TV.x, ",").concat(TV.y, "\n      A").concat(lV, ",").concat(lV, ",0,0,").concat(+(XV < 0), ",").concat(cV.x, ",").concat(cV.y, "Z")
          } else qV += "L".concat(GV, ",").concat(FV, "Z");
          return qV
        }({
          cx: FV,
          cy: fV,
          innerRadius: yV,
          outerRadius: dV,
          cornerRadius: Math.min(AV, qV / 2),
          forceCornerRadius: eV,
          cornerIsExternal: gV,
          startAngle: YV,
          endAngle: wV
        }) : jV({
          cx: FV,
          cy: fV,
          innerRadius: yV,
          outerRadius: dV,
          startAngle: YV,
          endAngle: wV
        }), kV.createElement("path", IV({}, (0, lV.e)(GV, !0), {
          className: tV,
          d: OV,
          role: "img"
        }))
      }
  },
  9173: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => SV
    });
    var kV = FV(76),
      iV = FV(9178),
      lV = FV.n(iV);
    Math.abs, Math.atan2;
    const fV = Math.cos,
      KV = (Math.max, Math.min, Math.sin),
      yV = Math.sqrt,
      IV = Math.PI,
      dV = 2 * IV;
    const XV = {
        draw(VV, GV) {
          const FV = yV(GV / IV);
          VV.moveTo(FV, 0), VV.arc(0, 0, FV, 0, dV)
        }
      },
      MV = {
        draw(VV, GV) {
          const FV = yV(GV / 5) / 2;
          VV.moveTo(-3 * FV, -FV), VV.lineTo(-FV, -FV), VV.lineTo(-FV, -3 * FV), VV.lineTo(FV, -3 * FV), VV.lineTo(FV, -FV), VV.lineTo(3 * FV, -FV), VV.lineTo(3 * FV, FV), VV.lineTo(FV, FV), VV.lineTo(FV, 3 * FV), VV.lineTo(-FV, 3 * FV), VV.lineTo(-FV, FV), VV.lineTo(-3 * FV, FV), VV.closePath()
        }
      },
      LV = yV(1 / 3),
      jV = 2 * LV,
      RV = {
        draw(VV, GV) {
          const FV = yV(GV / jV),
            kV = FV * LV;
          VV.moveTo(0, -FV), VV.lineTo(kV, 0), VV.lineTo(0, FV), VV.lineTo(-kV, 0), VV.closePath()
        }
      },
      eV = {
        draw(VV, GV) {
          const FV = yV(GV),
            kV = -FV / 2;
          VV.rect(kV, kV, FV, FV)
        }
      },
      gV = KV(IV / 10) / KV(7 * IV / 10),
      YV = KV(dV / 10) * gV,
      wV = -fV(dV / 10) * gV,
      oV = {
        draw(VV, GV) {
          const FV = yV(.8908130915292852 * GV),
            kV = YV * FV,
            iV = wV * FV;
          VV.moveTo(0, -FV), VV.lineTo(kV, iV);
          for (let lV = 1; lV < 5; ++lV) {
            const GV = dV * lV / 5,
              yV = fV(GV),
              IV = KV(GV);
            VV.lineTo(IV * FV, -yV * FV), VV.lineTo(yV * kV - IV * iV, IV * kV + yV * iV)
          }
          VV.closePath()
        }
      },
      OV = yV(3),
      tV = {
        draw(VV, GV) {
          const FV = -yV(GV / (3 * OV));
          VV.moveTo(0, 2 * FV), VV.lineTo(-OV * FV, -FV), VV.lineTo(OV * FV, -FV), VV.closePath()
        }
      },
      qV = -.5,
      AV = yV(3) / 2,
      TV = 1 / yV(12),
      cV = 3 * (TV / 2 + 1),
      pV = {
        draw(VV, GV) {
          const FV = yV(GV / cV),
            kV = FV / 2,
            iV = FV * TV,
            lV = kV,
            fV = FV * TV + FV,
            KV = -lV,
            IV = fV;
          VV.moveTo(kV, iV), VV.lineTo(lV, fV), VV.lineTo(KV, IV), VV.lineTo(qV * kV - AV * iV, AV * kV + qV * iV), VV.lineTo(qV * lV - AV * fV, AV * lV + qV * fV), VV.lineTo(qV * KV - AV * IV, AV * KV + qV * IV), VV.lineTo(qV * kV + AV * iV, qV * iV - AV * kV), VV.lineTo(qV * lV + AV * fV, qV * fV - AV * lV), VV.lineTo(qV * KV + AV * IV, qV * IV - AV * KV), VV.closePath()
        }
      };
    var aV = FV(9227),
      BV = FV(9231);
    yV(3), yV(3);
    var mV = FV(8168),
      DV = FV(8525);

    function CV(VV) {
      return CV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, CV(VV)
    }
    var UV = ["type", "size", "sizeType"];

    function JV() {
      return JV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, JV.apply(this, arguments)
    }

    function EV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function uV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? EV(Object(FV), !0).forEach((function(GV) {
          rV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : EV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function rV(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != CV(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != CV(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == CV(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function ZV(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, kV)) {
            if (GV.indexOf(kV) >= 0) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }
    var WV = {
        symbolCircle: XV,
        symbolCross: MV,
        symbolDiamond: RV,
        symbolSquare: eV,
        symbolStar: oV,
        symbolTriangle: tV,
        symbolWye: pV
      },
      vV = Math.PI / 180,
      SV = function(VV) {
        var GV = VV.type,
          FV = void 0 === GV ? "circle" : GV,
          iV = VV.size,
          fV = void 0 === iV ? 64 : iV,
          KV = VV.sizeType,
          yV = void 0 === KV ? "area" : KV,
          IV = uV(uV({}, ZV(VV, UV)), {}, {
            type: FV,
            size: fV,
            sizeType: yV
          }),
          dV = IV.className,
          MV = IV.cx,
          LV = IV.cy,
          jV = (0, DV.e)(IV, !0);
        return MV === +MV && LV === +LV && fV === +fV ? kV.createElement("path", JV({}, jV, {
          className: (0, mV.c)("recharts-symbols", dV),
          transform: "translate(".concat(MV, ", ").concat(LV, ")"),
          d: function() {
            var VV = function(VV) {
                var GV = "symbol".concat(lV()(VV));
                return WV[GV] || XV
              }(FV),
              GV = function(VV, GV) {
                let FV = null,
                  kV = (0, BV.e)(iV);

                function iV() {
                  let iV;
                  if (FV || (FV = iV = kV()), VV.apply(this, arguments).draw(FV, +GV.apply(this, arguments)), iV) return FV = null, iV + "" || null
                }
                return VV = "function" === typeof VV ? VV : (0, aV.d)(VV || XV), GV = "function" === typeof GV ? GV : (0, aV.d)(void 0 === GV ? 64 : +GV), iV.type = function(GV) {
                  return arguments.length ? (VV = "function" === typeof GV ? GV : (0, aV.d)(GV), iV) : VV
                }, iV.size = function(VV) {
                  return arguments.length ? (GV = "function" === typeof VV ? VV : (0, aV.d)(+VV), iV) : GV
                }, iV.context = function(VV) {
                  return arguments.length ? (FV = null == VV ? null : VV, iV) : FV
                }, iV
              }().type(VV).size(function(VV, GV, FV) {
                if ("area" === GV) return VV;
                switch (FV) {
                  case "cross":
                    return 5 * VV * VV / 9;
                  case "diamond":
                    return .5 * VV * VV / Math.sqrt(3);
                  case "square":
                    return VV * VV;
                  case "star":
                    var kV = 18 * vV;
                    return 1.25 * VV * VV * (Math.tan(kV) - Math.tan(2 * kV) * Math.pow(Math.tan(kV), 2));
                  case "triangle":
                    return Math.sqrt(3) * VV * VV / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * VV * VV / 8;
                  default:
                    return Math.PI * VV * VV / 4
                }
              }(fV, yV, FV));
            return GV()
          }()
        })) : null
      };
    SV.registerSymbol = function(VV, GV) {
      WV["symbol".concat(lV()(VV))] = GV
    }
  },
  9422: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => rV,
      g: () => nV,
      i: () => ZV,
      m: () => WV,
      n: () => vV
    });
    var kV = FV(76),
      iV = FV(8353),
      lV = FV.n(iV),
      fV = FV(9427),
      KV = FV.n(fV),
      yV = FV(9434),
      IV = FV.n(yV),
      dV = FV(9325),
      XV = FV.n(dV),
      MV = FV(9243),
      LV = FV(8168),
      jV = FV(9248),
      RV = FV(8525);

    function eV(VV) {
      return eV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, eV(VV)
    }

    function gV() {
      return gV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var GV = 1; GV < arguments.length; GV++) {
          var FV = arguments[GV];
          for (var kV in FV) Object.prototype.hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
        }
        return VV
      }, gV.apply(this, arguments)
    }

    function YV(VV, GV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, GV) {
        var FV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != FV) {
          var kV, iV, lV, fV, KV = [],
            yV = !0,
            IV = !1;
          try {
            if (lV = (FV = FV.call(VV)).next, 0 === GV) {
              if (Object(FV) !== FV) return;
              yV = !1
            } else
              for (; !(yV = (kV = lV.call(FV)).done) && (KV.push(kV.value), KV.length !== GV); yV = !0);
          } catch (VV) {
            IV = !0, iV = VV
          } finally {
            try {
              if (!yV && null != FV.return && (fV = FV.return(), Object(fV) !== fV)) return
            } finally {
              if (IV) throw iV
            }
          }
          return KV
        }
      }(VV, GV) || function(VV, GV) {
        if (!VV) return;
        if ("string" === typeof VV) return wV(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === FV && VV.constructor && (FV = VV.constructor.name);
        if ("Map" === FV || "Set" === FV) return Array.from(VV);
        if ("Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV)) return wV(VV, GV)
      }(VV, GV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function wV(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }

    function oV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function OV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? oV(Object(FV), !0).forEach((function(GV) {
          tV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : oV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function tV(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != eV(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != eV(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == eV(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }
    var qV = function(VV, GV, FV, kV, iV) {
        var lV, fV = FV - kV;
        return lV = "M ".concat(VV, ",").concat(GV), lV += "L ".concat(VV + FV, ",").concat(GV), lV += "L ".concat(VV + FV - fV / 2, ",").concat(GV + iV), lV += "L ".concat(VV + FV - fV / 2 - kV, ",").concat(GV + iV), lV += "L ".concat(VV, ",").concat(GV, " Z")
      },
      AV = {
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
      TV = function(VV) {
        var GV = OV(OV({}, AV), VV),
          FV = (0, kV.useRef)(),
          iV = YV((0, kV.useState)(-1), 2),
          lV = iV[0],
          fV = iV[1];
        (0, kV.useEffect)((function() {
          if (FV.current && FV.current.getTotalLength) try {
            var VV = FV.current.getTotalLength();
            VV && fV(VV)
          } catch (GV) {}
        }), []);
        var KV = GV.x,
          yV = GV.y,
          IV = GV.upperWidth,
          dV = GV.lowerWidth,
          XV = GV.height,
          MV = GV.className,
          eV = GV.animationEasing,
          wV = GV.animationDuration,
          oV = GV.animationBegin,
          tV = GV.isUpdateAnimationActive;
        if (KV !== +KV || yV !== +yV || IV !== +IV || dV !== +dV || XV !== +XV || 0 === IV && 0 === dV || 0 === XV) return null;
        var TV = (0, LV.c)("recharts-trapezoid", MV);
        return tV ? kV.createElement(jV.d, {
          canBegin: lV > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: XV,
            x: KV,
            y: yV
          },
          to: {
            upperWidth: IV,
            lowerWidth: dV,
            height: XV,
            x: KV,
            y: yV
          },
          duration: wV,
          animationEasing: eV,
          isActive: tV
        }, (function(VV) {
          var iV = VV.upperWidth,
            fV = VV.lowerWidth,
            KV = VV.height,
            yV = VV.x,
            IV = VV.y;
          return kV.createElement(jV.d, {
            canBegin: lV > 0,
            from: "0px ".concat(-1 === lV ? 1 : lV, "px"),
            to: "".concat(lV, "px 0px"),
            attributeName: "strokeDasharray",
            EX: oV,
            duration: wV,
            easing: eV
          }, kV.createElement("path", gV({}, (0, RV.e)(GV, !0), {
            className: TV,
            d: qV(yV, IV, iV, fV, KV),
            ref: FV
          })))
        })) : kV.createElement("g", null, kV.createElement("path", gV({}, (0, RV.e)(GV, !0), {
          className: TV,
          d: qV(KV, yV, IV, dV, XV)
        })))
      },
      cV = FV(9442),
      pV = FV(9091),
      aV = FV(9173),
      BV = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function mV(VV) {
      return mV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, mV(VV)
    }

    function DV(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, kV)) {
            if (GV.indexOf(kV) >= 0) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }

    function CV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function UV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? CV(Object(FV), !0).forEach((function(GV) {
          JV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : CV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function JV(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != mV(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != mV(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == mV(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function EV(VV, GV) {
      return UV(UV({}, GV), VV)
    }

    function uV(VV) {
      var GV = VV.shapeType,
        FV = VV.elementProps;
      switch (GV) {
        case "rectangle":
          return kV.createElement(MV.e, FV);
        case "trapezoid":
          return kV.createElement(TV, FV);
        case "sector":
          return kV.createElement(cV.c, FV);
        case "symbols":
          if (function(VV) {
              return "symbols" === VV
            }(GV)) return kV.createElement(aV.b, FV);
          break;
        default:
          return null
      }
    }

    function rV(VV) {
      var GV, FV = VV.option,
        iV = VV.shapeType,
        fV = VV.propTransformer,
        yV = void 0 === fV ? EV : fV,
        dV = VV.activeClassName,
        XV = void 0 === dV ? "recharts-active-shape" : dV,
        MV = VV.isActive,
        LV = DV(VV, BV);
      if ((0, kV.isValidElement)(FV)) GV = (0, kV.cloneElement)(FV, UV(UV({}, LV), function(VV) {
        return (0, kV.isValidElement)(VV) ? VV.props : VV
      }(FV)));
      else if (lV()(FV)) GV = FV(LV);
      else if (KV()(FV) && !IV()(FV)) {
        var jV = yV(FV, LV);
        GV = kV.createElement(uV, {
          shapeType: iV,
          elementProps: jV
        })
      } else {
        var RV = LV;
        GV = kV.createElement(uV, {
          shapeType: iV,
          elementProps: RV
        })
      }
      return MV ? kV.createElement(pV.d, {
        className: XV
      }, GV) : GV
    }

    function ZV(VV, GV) {
      return null != GV && "trapezoids" in VV.props
    }

    function WV(VV, GV) {
      return null != GV && "sectors" in VV.props
    }

    function vV(VV, GV) {
      return null != GV && "points" in VV.props
    }

    function SV(VV, GV) {
      var FV, kV, iV = VV.x === (null === GV || void 0 === GV || null === (FV = GV.labelViewBox) || void 0 === FV ? void 0 : FV.x) || VV.x === GV.x,
        lV = VV.y === (null === GV || void 0 === GV || null === (kV = GV.labelViewBox) || void 0 === kV ? void 0 : kV.y) || VV.y === GV.y;
      return iV && lV
    }

    function PV(VV, GV) {
      var FV = VV.endAngle === GV.endAngle,
        kV = VV.startAngle === GV.startAngle;
      return FV && kV
    }

    function HV(VV, GV) {
      var FV = VV.x === GV.x,
        kV = VV.y === GV.y,
        iV = VV.z === GV.z;
      return FV && kV && iV
    }

    function nV(VV) {
      var GV = VV.activeTooltipItem,
        FV = VV.graphicalItem,
        kV = VV.itemData,
        iV = function(VV, GV) {
          var FV;
          return ZV(VV, GV) ? FV = "trapezoids" : WV(VV, GV) ? FV = "sectors" : vV(VV, GV) && (FV = "points"), FV
        }(FV, GV),
        lV = function(VV, GV) {
          var FV, kV;
          return ZV(VV, GV) ? null === (FV = GV.tooltipPayload) || void 0 === FV || null === (FV = FV[0]) || void 0 === FV || null === (FV = FV.payload) || void 0 === FV ? void 0 : FV.payload : WV(VV, GV) ? null === (kV = GV.tooltipPayload) || void 0 === kV || null === (kV = kV[0]) || void 0 === kV || null === (kV = kV.payload) || void 0 === kV ? void 0 : kV.payload : vV(VV, GV) ? GV.payload : {}
        }(FV, GV),
        fV = kV.filter((function(VV, kV) {
          var fV = XV()(lV, VV),
            KV = FV.props[iV].filter((function(VV) {
              var kV = function(VV, GV) {
                var FV;
                return ZV(VV, GV) ? FV = SV : WV(VV, GV) ? FV = PV : vV(VV, GV) && (FV = HV), FV
              }(FV, GV);
              return kV(VV, GV)
            })),
            yV = FV.props[iV].indexOf(KV[KV.length - 1]);
          return fV && kV === yV
        }));
      return kV.indexOf(fV[fV.length - 1])
    }
  },
  9373: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => OV,
      d: () => gV,
      h: () => tV,
      l: () => wV,
      p: () => YV
    });
    var kV = FV(9380),
      iV = FV.n(kV),
      lV = FV(9395),
      fV = FV.n(lV),
      KV = FV(9265),
      yV = FV(8525),
      IV = FV(8251),
      dV = FV(9405);

    function XV(VV) {
      return XV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, XV(VV)
    }

    function MV(VV, GV) {
      for (var FV = 0; FV < GV.length; FV++) {
        var kV = GV[FV];
        kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, eV(kV.key), kV)
      }
    }

    function LV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function jV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? LV(Object(FV), !0).forEach((function(GV) {
          RV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : LV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function RV(VV, GV, FV) {
      return (GV = eV(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function eV(VV) {
      var GV = function(VV, GV) {
        if ("object" != XV(VV) || !VV) return VV;
        var FV = VV[Symbol.toPrimitive];
        if (void 0 !== FV) {
          var kV = FV.call(VV, GV || "default");
          if ("object" != XV(kV)) return kV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === GV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == XV(GV) ? GV : GV + ""
    }
    var gV = function(VV, GV, FV, kV, iV) {
        var lV = VV.width,
          fV = VV.height,
          XV = VV.layout,
          MV = VV.children,
          LV = Object.keys(GV),
          eV = {
            left: FV.left,
            leftMirror: FV.left,
            right: lV - FV.right,
            rightMirror: lV - FV.right,
            top: FV.top,
            topMirror: FV.top,
            bottom: fV - FV.bottom,
            bottomMirror: fV - FV.bottom
          },
          gV = !!(0, yV.m)(MV, dV.b);
        return LV.reduce((function(lV, fV) {
          var yV, dV, MV, LV, YV, wV = GV[fV],
            oV = wV.orientation,
            OV = wV.domain,
            tV = wV.padding,
            qV = void 0 === tV ? {} : tV,
            AV = wV.mirror,
            TV = wV.reversed,
            cV = "".concat(oV).concat(AV ? "Mirror" : "");
          if ("number" === wV.type && ("gap" === wV.padding || "no-gap" === wV.padding)) {
            var pV = OV[1] - OV[0],
              aV = 1 / 0,
              BV = wV.categoricalDomain.sort(IV.c);
            if (BV.forEach((function(VV, GV) {
                GV > 0 && (aV = Math.min((VV || 0) - (BV[GV - 1] || 0), aV))
              })), Number.isFinite(aV)) {
              var mV = aV / pV,
                DV = "vertical" === wV.layout ? FV.height : FV.width;
              if ("gap" === wV.padding && (yV = mV * DV / 2), "no-gap" === wV.padding) {
                var CV = (0, IV.k)(VV.barCategoryGap, mV * DV),
                  UV = mV * DV / 2;
                yV = UV - CV - (UV - CV) / DV * CV
              }
            }
          }
          dV = "xAxis" === kV ? [FV.left + (qV.left || 0) + (yV || 0), FV.left + FV.width - (qV.right || 0) - (yV || 0)] : "yAxis" === kV ? "horizontal" === XV ? [FV.top + FV.height - (qV.bottom || 0), FV.top + (qV.top || 0)] : [FV.top + (qV.top || 0) + (yV || 0), FV.top + FV.height - (qV.bottom || 0) - (yV || 0)] : wV.range, TV && (dV = [dV[1], dV[0]]);
          var JV = (0, KV.kb)(wV, iV, gV),
            EV = JV.scale,
            uV = JV.realScaleType;
          EV.domain(OV).range(dV), (0, KV.e)(EV);
          var rV = (0, KV.V)(EV, jV(jV({}, wV), {}, {
            realScaleType: uV
          }));
          "xAxis" === kV ? (YV = "top" === oV && !AV || "bottom" === oV && AV, MV = FV.left, LV = eV[cV] - YV * wV.height) : "yAxis" === kV && (YV = "left" === oV && !AV || "right" === oV && AV, MV = eV[cV] - YV * wV.width, LV = FV.top);
          var ZV = jV(jV(jV({}, wV), rV), {}, {
            realScaleType: uV,
            x: MV,
            y: LV,
            scale: EV,
            width: "xAxis" === kV ? FV.width : wV.width,
            height: "yAxis" === kV ? FV.height : wV.height
          });
          return ZV.bandSize = (0, KV.m)(ZV, rV), wV.hide || "xAxis" !== kV ? wV.hide || (eV[cV] += (YV ? -1 : 1) * ZV.width) : eV[cV] += (YV ? -1 : 1) * ZV.height, jV(jV({}, lV), {}, RV({}, fV, ZV))
        }), {})
      },
      YV = function(VV, GV) {
        var FV = VV.x,
          kV = VV.y,
          iV = GV.x,
          lV = GV.y;
        return {
          x: Math.min(FV, iV),
          y: Math.min(kV, lV),
          width: Math.abs(iV - FV),
          height: Math.abs(lV - kV)
        }
      },
      wV = function(VV) {
        var GV = VV.x1,
          FV = VV.y1,
          kV = VV.x2,
          iV = VV.y2;
        return YV({
          x: GV,
          y: FV
        }, {
          x: kV,
          y: iV
        })
      },
      oV = function() {
        function VV(GV) {
          ! function(VV, GV) {
            if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
          }(this, VV), this.scale = GV
        }
        return GV = VV, FV = [{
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
          value: function(VV) {
            var GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              FV = GV.bandAware,
              kV = GV.position;
            if (void 0 !== VV) {
              if (kV) switch (kV) {
                case "start":
                default:
                  return this.scale(VV);
                case "middle":
                  var iV = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(VV) + iV;
                case "end":
                  var lV = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(VV) + lV
              }
              if (FV) {
                var fV = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(VV) + fV
              }
              return this.scale(VV)
            }
          }
        }, {
          key: "isInRange",
          value: function(VV) {
            var GV = this.range(),
              FV = GV[0],
              kV = GV[GV.length - 1];
            return FV <= kV ? VV >= FV && VV <= kV : VV >= kV && VV <= FV
          }
        }], kV = [{
          key: "create",
          value: function(GV) {
            return new VV(GV)
          }
        }], FV && MV(GV.prototype, FV), kV && MV(GV, kV), Object.defineProperty(GV, "prototype", {
          writable: !1
        }), GV;
        var GV, FV, kV
      }();
    RV(oV, "EPS", 1e-4);
    var OV = function(VV) {
      var GV = Object.keys(VV).reduce((function(GV, FV) {
        return jV(jV({}, GV), {}, RV({}, FV, oV.create(VV[FV])))
      }), {});
      return jV(jV({}, GV), {}, {
        apply: function(VV) {
          var FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            kV = FV.bandAware,
            lV = FV.position;
          return iV()(VV, (function(VV, FV) {
            return GV[FV].apply(VV, {
              bandAware: kV,
              position: lV
            })
          }))
        },
        isInRange: function(VV) {
          return fV()(VV, (function(VV, FV) {
            return GV[FV].isInRange(VV)
          }))
        }
      })
    };
    var tV = function(VV) {
      var GV = VV.width,
        FV = VV.height,
        kV = function(VV) {
          return (VV % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        iV = kV * Math.PI / 180,
        lV = Math.atan(FV / GV),
        fV = iV > lV && iV < Math.PI - lV ? FV / Math.sin(iV) : GV / Math.cos(iV);
      return Math.abs(fV)
    }
  },
  9265: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => uf,
      d: () => Cf,
      e: () => Nf,
      f: () => nf,
      i: () => zf,
      m: () => dK,
      q: () => Ef,
      r: () => Jf,
      u: () => iK,
      v: () => kK,
      z: () => FK,
      D: () => Sf,
      G: () => Df,
      H: () => Wf,
      I: () => fK,
      J: () => Uf,
      M: () => VK,
      Q: () => lK,
      R: () => Pf,
      V: () => GK,
      Y: () => MK,
      ab: () => mf,
      db: () => vf,
      hb: () => XK,
      ib: () => Zf,
      kb: () => xf,
      ob: () => IK,
      qb: () => bf
    });
    var kV = {};
    FV.r(kV), FV.d(kV, {
      scaleBand: () => iV.b,
      scaleDiverging: () => Xl,
      scaleDivergingLog: () => Ml,
      scaleDivergingPow: () => jl,
      scaleDivergingSqrt: () => Rl,
      scaleDivergingSymlog: () => Ll,
      scaleIdentity: () => NG,
      scaleImplicit: () => IF.f,
      scaleLinear: () => sG,
      scaleLog: () => iF,
      scaleOrdinal: () => IF.d,
      scalePoint: () => iV.c,
      scalePow: () => jF,
      scaleQuantile: () => cF,
      scaleQuantize: () => pF,
      scaleRadial: () => gF,
      scaleSequential: () => il,
      scaleSequentialLog: () => ll,
      scaleSequentialPow: () => Kl,
      scaleSequentialQuantile: () => Il,
      scaleSequentialSqrt: () => yl,
      scaleSequentialSymlog: () => fl,
      scaleSqrt: () => RF,
      scaleSymlog: () => yF,
      scaleThreshold: () => aF,
      scaleTime: () => Vl,
      scaleUtc: () => Gl,
      tickFormat: () => nG
    });
    var iV = FV(9270);
    const lV = Math.sqrt(50),
      fV = Math.sqrt(10),
      KV = Math.sqrt(2);

    function yV(VV, GV, FV) {
      const kV = (GV - VV) / Math.max(0, FV),
        iV = Math.floor(Math.log10(kV)),
        IV = kV / Math.pow(10, iV),
        dV = IV >= lV ? 10 : IV >= fV ? 5 : IV >= KV ? 2 : 1;
      let XV, MV, LV;
      return iV < 0 ? (LV = Math.pow(10, -iV) / dV, XV = Math.round(VV * LV), MV = Math.round(GV * LV), XV / LV < VV && ++XV, MV / LV > GV && --MV, LV = -LV) : (LV = Math.pow(10, iV) * dV, XV = Math.round(VV / LV), MV = Math.round(GV / LV), XV * LV < VV && ++XV, MV * LV > GV && --MV), MV < XV && .5 <= FV && FV < 2 ? yV(VV, GV, 2 * FV) : [XV, MV, LV]
    }

    function IV(VV, GV, FV) {
      if (!((FV = +FV) > 0)) return [];
      if ((VV = +VV) === (GV = +GV)) return [VV];
      const kV = GV < VV,
        [iV, lV, fV] = kV ? yV(GV, VV, FV) : yV(VV, GV, FV);
      if (!(lV >= iV)) return [];
      const KV = lV - iV + 1,
        IV = new Array(KV);
      if (kV)
        if (fV < 0)
          for (let yV = 0; yV < KV; ++yV) IV[yV] = (lV - yV) / -fV;
        else
          for (let yV = 0; yV < KV; ++yV) IV[yV] = (lV - yV) * fV;
      else if (fV < 0)
        for (let yV = 0; yV < KV; ++yV) IV[yV] = (iV + yV) / -fV;
      else
        for (let yV = 0; yV < KV; ++yV) IV[yV] = (iV + yV) * fV;
      return IV
    }

    function dV(VV, GV, FV) {
      return yV(VV = +VV, GV = +GV, FV = +FV)[2]
    }

    function XV(VV, GV, FV) {
      FV = +FV;
      const kV = (GV = +GV) < (VV = +VV),
        iV = kV ? dV(GV, VV, FV) : dV(VV, GV, FV);
      return (kV ? -1 : 1) * (iV < 0 ? 1 / -iV : iV)
    }

    function MV(VV, GV) {
      return null == VV || null == GV ? NaN : VV < GV ? -1 : VV > GV ? 1 : VV >= GV ? 0 : NaN
    }

    function LV(VV, GV) {
      return null == VV || null == GV ? NaN : GV < VV ? -1 : GV > VV ? 1 : GV >= VV ? 0 : NaN
    }

    function jV(VV) {
      let GV, FV, kV;

      function iV(VV, kV) {
        let iV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          lV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV.length;
        if (iV < lV) {
          if (0 !== GV(kV, kV)) return lV;
          do {
            const GV = iV + lV >>> 1;
            FV(VV[GV], kV) < 0 ? iV = GV + 1 : lV = GV
          } while (iV < lV)
        }
        return iV
      }
      return 2 !== VV.length ? (GV = MV, FV = (GV, FV) => MV(VV(GV), FV), kV = (GV, FV) => VV(GV) - FV) : (GV = VV === MV || VV === LV ? VV : RV, FV = VV, kV = VV), {
        left: iV,
        center: function(VV, GV) {
          let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const lV = iV(VV, GV, FV, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV.length) - 1);
          return lV > FV && kV(VV[lV - 1], GV) > -kV(VV[lV], GV) ? lV - 1 : lV
        },
        right: function(VV, kV) {
          let iV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            lV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV.length;
          if (iV < lV) {
            if (0 !== GV(kV, kV)) return lV;
            do {
              const GV = iV + lV >>> 1;
              FV(VV[GV], kV) <= 0 ? iV = GV + 1 : lV = GV
            } while (iV < lV)
          }
          return iV
        }
      }
    }

    function RV() {
      return 0
    }

    function eV(VV) {
      return null === VV ? NaN : +VV
    }
    const gV = jV(MV),
      YV = gV.right,
      wV = (gV.left, jV(eV).center, YV);

    function oV(VV, GV, FV) {
      VV.prototype = GV.prototype = FV, FV.constructor = VV
    }

    function OV(VV, GV) {
      var FV = Object.create(VV.prototype);
      for (var kV in GV) FV[kV] = GV[kV];
      return FV
    }

    function tV() {}
    var qV = .7,
      AV = 1 / qV,
      TV = "\\s*([+-]?\\d+)\\s*",
      cV = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      pV = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      aV = /^#([0-9a-f]{3,8})$/,
      BV = new RegExp(`^rgb\\(${TV},${TV},${TV}\\)$`),
      mV = new RegExp(`^rgb\\(${pV},${pV},${pV}\\)$`),
      DV = new RegExp(`^rgba\\(${TV},${TV},${TV},${cV}\\)$`),
      CV = new RegExp(`^rgba\\(${pV},${pV},${pV},${cV}\\)$`),
      UV = new RegExp(`^hsl\\(${cV},${pV},${pV}\\)$`),
      JV = new RegExp(`^hsla\\(${cV},${pV},${pV},${cV}\\)$`),
      EV = {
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

    function uV() {
      return this.rgb().formatHex()
    }

    function rV() {
      return this.rgb().formatRgb()
    }

    function ZV(VV) {
      var GV, FV;
      return VV = (VV + "").trim().toLowerCase(), (GV = aV.exec(VV)) ? (FV = GV[1].length, GV = parseInt(GV[1], 16), 6 === FV ? WV(GV) : 3 === FV ? new PV(GV >> 8 & 15 | GV >> 4 & 240, GV >> 4 & 15 | 240 & GV, (15 & GV) << 4 | 15 & GV, 1) : 8 === FV ? vV(GV >> 24 & 255, GV >> 16 & 255, GV >> 8 & 255, (255 & GV) / 255) : 4 === FV ? vV(GV >> 12 & 15 | GV >> 8 & 240, GV >> 8 & 15 | GV >> 4 & 240, GV >> 4 & 15 | 240 & GV, ((15 & GV) << 4 | 15 & GV) / 255) : null) : (GV = BV.exec(VV)) ? new PV(GV[1], GV[2], GV[3], 1) : (GV = mV.exec(VV)) ? new PV(255 * GV[1] / 100, 255 * GV[2] / 100, 255 * GV[3] / 100, 1) : (GV = DV.exec(VV)) ? vV(GV[1], GV[2], GV[3], GV[4]) : (GV = CV.exec(VV)) ? vV(255 * GV[1] / 100, 255 * GV[2] / 100, 255 * GV[3] / 100, GV[4]) : (GV = UV.exec(VV)) ? zV(GV[1], GV[2] / 100, GV[3] / 100, 1) : (GV = JV.exec(VV)) ? zV(GV[1], GV[2] / 100, GV[3] / 100, GV[4]) : EV.hasOwnProperty(VV) ? WV(EV[VV]) : "transparent" === VV ? new PV(NaN, NaN, NaN, 0) : null
    }

    function WV(VV) {
      return new PV(VV >> 16 & 255, VV >> 8 & 255, 255 & VV, 1)
    }

    function vV(VV, GV, FV, kV) {
      return kV <= 0 && (VV = GV = FV = NaN), new PV(VV, GV, FV, kV)
    }

    function SV(VV, GV, FV, kV) {
      return 1 === arguments.length ? ((iV = VV) instanceof tV || (iV = ZV(iV)), iV ? new PV((iV = iV.rgb()).r, iV.g, iV.b, iV.opacity) : new PV) : new PV(VV, GV, FV, null == kV ? 1 : kV);
      var iV
    }

    function PV(VV, GV, FV, kV) {
      this.r = +VV, this.g = +GV, this.b = +FV, this.opacity = +kV
    }

    function HV() {
      return `#${NV(this.r)}${NV(this.g)}${NV(this.b)}`
    }

    function nV() {
      const VV = xV(this.opacity);
      return `${1===VV?"rgb(":"rgba("}${sV(this.r)}, ${sV(this.g)}, ${sV(this.b)}${1===VV?")":`, ${VV})`}`
    }

    function xV(VV) {
      return isNaN(VV) ? 1 : Math.max(0, Math.min(1, VV))
    }

    function sV(VV) {
      return Math.max(0, Math.min(255, Math.round(VV) || 0))
    }

    function NV(VV) {
      return ((VV = sV(VV)) < 16 ? "0" : "") + VV.toString(16)
    }

    function zV(VV, GV, FV, kV) {
      return kV <= 0 ? VV = GV = FV = NaN : FV <= 0 || FV >= 1 ? VV = GV = NaN : GV <= 0 && (VV = NaN), new hV(VV, GV, FV, kV)
    }

    function bV(VV) {
      if (VV instanceof hV) return new hV(VV.h, VV.s, VV.l, VV.opacity);
      if (VV instanceof tV || (VV = ZV(VV)), !VV) return new hV;
      if (VV instanceof hV) return VV;
      var GV = (VV = VV.rgb()).r / 255,
        FV = VV.g / 255,
        kV = VV.b / 255,
        iV = Math.min(GV, FV, kV),
        lV = Math.max(GV, FV, kV),
        fV = NaN,
        KV = lV - iV,
        yV = (lV + iV) / 2;
      return KV ? (fV = GV === lV ? (FV - kV) / KV + 6 * (FV < kV) : FV === lV ? (kV - GV) / KV + 2 : (GV - FV) / KV + 4, KV /= yV < .5 ? lV + iV : 2 - lV - iV, fV *= 60) : KV = yV > 0 && yV < 1 ? 0 : fV, new hV(fV, KV, yV, VV.opacity)
    }

    function hV(VV, GV, FV, kV) {
      this.h = +VV, this.s = +GV, this.l = +FV, this.opacity = +kV
    }

    function QV(VV) {
      return (VV = (VV || 0) % 360) < 0 ? VV + 360 : VV
    }

    function VG(VV) {
      return Math.max(0, Math.min(1, VV || 0))
    }

    function GG(VV, GV, FV) {
      return 255 * (VV < 60 ? GV + (FV - GV) * VV / 60 : VV < 180 ? FV : VV < 240 ? GV + (FV - GV) * (240 - VV) / 60 : GV)
    }

    function FG(VV, GV, FV, kV, iV) {
      var lV = VV * VV,
        fV = lV * VV;
      return ((1 - 3 * VV + 3 * lV - fV) * GV + (4 - 6 * lV + 3 * fV) * FV + (1 + 3 * VV + 3 * lV - 3 * fV) * kV + fV * iV) / 6
    }
    oV(tV, ZV, {
      copy(VV) {
        return Object.assign(new this.constructor, this, VV)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: uV,
      formatHex: uV,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return bV(this).formatHsl()
      },
      formatRgb: rV,
      toString: rV
    }), oV(PV, SV, OV(tV, {
      brighter(VV) {
        return VV = null == VV ? AV : Math.pow(AV, VV), new PV(this.r * VV, this.g * VV, this.b * VV, this.opacity)
      },
      darker(VV) {
        return VV = null == VV ? qV : Math.pow(qV, VV), new PV(this.r * VV, this.g * VV, this.b * VV, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new PV(sV(this.r), sV(this.g), sV(this.b), xV(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: HV,
      formatHex: HV,
      formatHex8: function() {
        return `#${NV(this.r)}${NV(this.g)}${NV(this.b)}${NV(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: nV,
      toString: nV
    })), oV(hV, (function(VV, GV, FV, kV) {
      return 1 === arguments.length ? bV(VV) : new hV(VV, GV, FV, null == kV ? 1 : kV)
    }), OV(tV, {
      brighter(VV) {
        return VV = null == VV ? AV : Math.pow(AV, VV), new hV(this.h, this.s, this.l * VV, this.opacity)
      },
      darker(VV) {
        return VV = null == VV ? qV : Math.pow(qV, VV), new hV(this.h, this.s, this.l * VV, this.opacity)
      },
      rgb() {
        var VV = this.h % 360 + 360 * (this.h < 0),
          GV = isNaN(VV) || isNaN(this.s) ? 0 : this.s,
          FV = this.l,
          kV = FV + (FV < .5 ? FV : 1 - FV) * GV,
          iV = 2 * FV - kV;
        return new PV(GG(VV >= 240 ? VV - 240 : VV + 120, iV, kV), GG(VV, iV, kV), GG(VV < 120 ? VV + 240 : VV - 120, iV, kV), this.opacity)
      },
      clamp() {
        return new hV(QV(this.h), VG(this.s), VG(this.l), xV(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const VV = xV(this.opacity);
        return `${1===VV?"hsl(":"hsla("}${QV(this.h)}, ${100*VG(this.s)}%, ${100*VG(this.l)}%${1===VV?")":`, ${VV})`}`
      }
    }));
    const kG = VV => () => VV;

    function iG(VV, GV) {
      return function(FV) {
        return VV + FV * GV
      }
    }

    function lG(VV) {
      return 1 === (VV = +VV) ? fG : function(GV, FV) {
        return FV - GV ? function(VV, GV, FV) {
          return VV = Math.pow(VV, FV), GV = Math.pow(GV, FV) - VV, FV = 1 / FV,
            function(kV) {
              return Math.pow(VV + kV * GV, FV)
            }
        }(GV, FV, VV) : kG(isNaN(GV) ? FV : GV)
      }
    }

    function fG(VV, GV) {
      var FV = GV - VV;
      return FV ? iG(VV, FV) : kG(isNaN(VV) ? GV : VV)
    }
    const KG = function VV(GV) {
      var FV = lG(GV);

      function kV(VV, GV) {
        var kV = FV((VV = SV(VV)).r, (GV = SV(GV)).r),
          iV = FV(VV.g, GV.g),
          lV = FV(VV.b, GV.b),
          fV = fG(VV.opacity, GV.opacity);
        return function(GV) {
          return VV.r = kV(GV), VV.g = iV(GV), VV.b = lV(GV), VV.opacity = fV(GV), VV + ""
        }
      }
      return kV.gamma = VV, kV
    }(1);

    function yG(VV) {
      return function(GV) {
        var FV, kV, iV = GV.length,
          lV = new Array(iV),
          fV = new Array(iV),
          KV = new Array(iV);
        for (FV = 0; FV < iV; ++FV) kV = SV(GV[FV]), lV[FV] = kV.r || 0, fV[FV] = kV.g || 0, KV[FV] = kV.b || 0;
        return lV = VV(lV), fV = VV(fV), KV = VV(KV), kV.opacity = 1,
          function(VV) {
            return kV.r = lV(VV), kV.g = fV(VV), kV.b = KV(VV), kV + ""
          }
      }
    }
    yG((function(VV) {
      var GV = VV.length - 1;
      return function(FV) {
        var kV = FV <= 0 ? FV = 0 : FV >= 1 ? (FV = 1, GV - 1) : Math.floor(FV * GV),
          iV = VV[kV],
          lV = VV[kV + 1],
          fV = kV > 0 ? VV[kV - 1] : 2 * iV - lV,
          KV = kV < GV - 1 ? VV[kV + 2] : 2 * lV - iV;
        return FG((FV - kV / GV) * GV, fV, iV, lV, KV)
      }
    })), yG((function(VV) {
      var GV = VV.length;
      return function(FV) {
        var kV = Math.floor(((FV %= 1) < 0 ? ++FV : FV) * GV),
          iV = VV[(kV + GV - 1) % GV],
          lV = VV[kV % GV],
          fV = VV[(kV + 1) % GV],
          KV = VV[(kV + 2) % GV];
        return FG((FV - kV / GV) * GV, iV, lV, fV, KV)
      }
    }));

    function IG(VV, GV) {
      var FV, kV = GV ? GV.length : 0,
        iV = VV ? Math.min(kV, VV.length) : 0,
        lV = new Array(iV),
        fV = new Array(kV);
      for (FV = 0; FV < iV; ++FV) lV[FV] = gG(VV[FV], GV[FV]);
      for (; FV < kV; ++FV) fV[FV] = GV[FV];
      return function(VV) {
        for (FV = 0; FV < iV; ++FV) fV[FV] = lV[FV](VV);
        return fV
      }
    }

    function dG(VV, GV) {
      var FV = new Date;
      return VV = +VV, GV = +GV,
        function(kV) {
          return FV.setTime(VV * (1 - kV) + GV * kV), FV
        }
    }

    function XG(VV, GV) {
      return VV = +VV, GV = +GV,
        function(FV) {
          return VV * (1 - FV) + GV * FV
        }
    }

    function MG(VV, GV) {
      var FV, kV = {},
        iV = {};
      for (FV in null !== VV && "object" === typeof VV || (VV = {}), null !== GV && "object" === typeof GV || (GV = {}), GV) FV in VV ? kV[FV] = gG(VV[FV], GV[FV]) : iV[FV] = GV[FV];
      return function(VV) {
        for (FV in kV) iV[FV] = kV[FV](VV);
        return iV
      }
    }
    var LG = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      jG = new RegExp(LG.source, "g");

    function RG(VV, GV) {
      var FV, kV, iV, lV = LG.lastIndex = jG.lastIndex = 0,
        fV = -1,
        KV = [],
        yV = [];
      for (VV += "", GV += "";
        (FV = LG.exec(VV)) && (kV = jG.exec(GV));)(iV = kV.index) > lV && (iV = GV.slice(lV, iV), KV[fV] ? KV[fV] += iV : KV[++fV] = iV), (FV = FV[0]) === (kV = kV[0]) ? KV[fV] ? KV[fV] += kV : KV[++fV] = kV : (KV[++fV] = null, yV.push({
        i: fV,
        x: XG(FV, kV)
      })), lV = jG.lastIndex;
      return lV < GV.length && (iV = GV.slice(lV), KV[fV] ? KV[fV] += iV : KV[++fV] = iV), KV.length < 2 ? yV[0] ? function(VV) {
        return function(GV) {
          return VV(GV) + ""
        }
      }(yV[0].x) : function(VV) {
        return function() {
          return VV
        }
      }(GV) : (GV = yV.length, function(VV) {
        for (var FV, kV = 0; kV < GV; ++kV) KV[(FV = yV[kV]).i] = FV.x(VV);
        return KV.join("")
      })
    }

    function eG(VV, GV) {
      GV || (GV = []);
      var FV, kV = VV ? Math.min(GV.length, VV.length) : 0,
        iV = GV.slice();
      return function(lV) {
        for (FV = 0; FV < kV; ++FV) iV[FV] = VV[FV] * (1 - lV) + GV[FV] * lV;
        return iV
      }
    }

    function gG(VV, GV) {
      var FV, kV, iV = typeof GV;
      return null == GV || "boolean" === iV ? kG(GV) : ("number" === iV ? XG : "string" === iV ? (FV = ZV(GV)) ? (GV = FV, KG) : RG : GV instanceof ZV ? KG : GV instanceof Date ? dG : (kV = GV, !ArrayBuffer.isView(kV) || kV instanceof DataView ? Array.isArray(GV) ? IG : "function" !== typeof GV.valueOf && "function" !== typeof GV.toString || isNaN(GV) ? MG : XG : eG))(VV, GV)
    }

    function YG(VV, GV) {
      return VV = +VV, GV = +GV,
        function(FV) {
          return Math.round(VV * (1 - FV) + GV * FV)
        }
    }

    function wG(VV) {
      return +VV
    }
    var oG = [0, 1];

    function OG(VV) {
      return VV
    }

    function tG(VV, GV) {
      return (GV -= VV = +VV) ? function(FV) {
        return (FV - VV) / GV
      } : (FV = isNaN(GV) ? NaN : .5, function() {
        return FV
      });
      var FV
    }

    function qG(VV, GV, FV) {
      var kV = VV[0],
        iV = VV[1],
        lV = GV[0],
        fV = GV[1];
      return iV < kV ? (kV = tG(iV, kV), lV = FV(fV, lV)) : (kV = tG(kV, iV), lV = FV(lV, fV)),
        function(VV) {
          return lV(kV(VV))
        }
    }

    function AG(VV, GV, FV) {
      var kV = Math.min(VV.length, GV.length) - 1,
        iV = new Array(kV),
        lV = new Array(kV),
        fV = -1;
      for (VV[kV] < VV[0] && (VV = VV.slice().reverse(), GV = GV.slice().reverse()); ++fV < kV;) iV[fV] = tG(VV[fV], VV[fV + 1]), lV[fV] = FV(GV[fV], GV[fV + 1]);
      return function(GV) {
        var FV = wV(VV, GV, 1, kV) - 1;
        return lV[FV](iV[FV](GV))
      }
    }

    function TG(VV, GV) {
      return GV.domain(VV.domain()).range(VV.range()).interpolate(VV.interpolate()).clamp(VV.clamp()).unknown(VV.unknown())
    }

    function cG() {
      var VV, GV, FV, kV, iV, lV, fV = oG,
        KV = oG,
        yV = gG,
        IV = OG;

      function dV() {
        var VV = Math.min(fV.length, KV.length);
        return IV !== OG && (IV = function(VV, GV) {
          var FV;
          return VV > GV && (FV = VV, VV = GV, GV = FV),
            function(FV) {
              return Math.max(VV, Math.min(GV, FV))
            }
        }(fV[0], fV[VV - 1])), kV = VV > 2 ? AG : qG, iV = lV = null, XV
      }

      function XV(GV) {
        return null == GV || isNaN(GV = +GV) ? FV : (iV || (iV = kV(fV.map(VV), KV, yV)))(VV(IV(GV)))
      }
      return XV.invert = function(FV) {
          return IV(GV((lV || (lV = kV(KV, fV.map(VV), XG)))(FV)))
        }, XV.domain = function(VV) {
          return arguments.length ? (fV = Array.from(VV, wG), dV()) : fV.slice()
        }, XV.range = function(VV) {
          return arguments.length ? (KV = Array.from(VV), dV()) : KV.slice()
        }, XV.rangeRound = function(VV) {
          return KV = Array.from(VV), yV = YG, dV()
        }, XV.clamp = function(VV) {
          return arguments.length ? (IV = !!VV || OG, dV()) : IV !== OG
        }, XV.interpolate = function(VV) {
          return arguments.length ? (yV = VV, dV()) : yV
        }, XV.unknown = function(VV) {
          return arguments.length ? (FV = VV, XV) : FV
        },
        function(FV, kV) {
          return VV = FV, GV = kV, dV()
        }
    }

    function pG() {
      return cG()(OG, OG)
    }
    var aG, BG = FV(9272),
      mG = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function DG(VV) {
      if (!(GV = mG.exec(VV))) throw new Error("invalid format: " + VV);
      var GV;
      return new CG({
        fill: GV[1],
        align: GV[2],
        sign: GV[3],
        symbol: GV[4],
        zero: GV[5],
        width: GV[6],
        comma: GV[7],
        precision: GV[8] && GV[8].slice(1),
        trim: GV[9],
        type: GV[10]
      })
    }

    function CG(VV) {
      this.fill = void 0 === VV.fill ? " " : VV.fill + "", this.align = void 0 === VV.align ? ">" : VV.align + "", this.sign = void 0 === VV.sign ? "-" : VV.sign + "", this.symbol = void 0 === VV.symbol ? "" : VV.symbol + "", this.zero = !!VV.zero, this.width = void 0 === VV.width ? void 0 : +VV.width, this.comma = !!VV.comma, this.precision = void 0 === VV.precision ? void 0 : +VV.precision, this.trim = !!VV.trim, this.type = void 0 === VV.type ? "" : VV.type + ""
    }

    function UG(VV, GV) {
      if (!isFinite(VV) || 0 === VV) return null;
      var FV = (VV = GV ? VV.toExponential(GV - 1) : VV.toExponential()).indexOf("e"),
        kV = VV.slice(0, FV);
      return [kV.length > 1 ? kV[0] + kV.slice(2) : kV, +VV.slice(FV + 1)]
    }

    function JG(VV) {
      return (VV = UG(Math.abs(VV))) ? VV[1] : NaN
    }

    function EG(VV, GV) {
      var FV = UG(VV, GV);
      if (!FV) return VV + "";
      var kV = FV[0],
        iV = FV[1];
      return iV < 0 ? "0." + new Array(-iV).join("0") + kV : kV.length > iV + 1 ? kV.slice(0, iV + 1) + "." + kV.slice(iV + 1) : kV + new Array(iV - kV.length + 2).join("0")
    }
    DG.prototype = CG.prototype, CG.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const uG = {
      "%": (VV, GV) => (100 * VV).toFixed(GV),
      b: VV => Math.round(VV).toString(2),
      c: VV => VV + "",
      d: function(VV) {
        return Math.abs(VV = Math.round(VV)) >= 1e21 ? VV.toLocaleString("en").replace(/,/g, "") : VV.toString(10)
      },
      e: (VV, GV) => VV.toExponential(GV),
      f: (VV, GV) => VV.toFixed(GV),
      g: (VV, GV) => VV.toPrecision(GV),
      o: VV => Math.round(VV).toString(8),
      p: (VV, GV) => EG(100 * VV, GV),
      r: EG,
      s: function(VV, GV) {
        var FV = UG(VV, GV);
        if (!FV) return aG = void 0, VV.toPrecision(GV);
        var kV = FV[0],
          iV = FV[1],
          lV = iV - (aG = 3 * Math.max(-8, Math.min(8, Math.floor(iV / 3)))) + 1,
          fV = kV.length;
        return lV === fV ? kV : lV > fV ? kV + new Array(lV - fV + 1).join("0") : lV > 0 ? kV.slice(0, lV) + "." + kV.slice(lV) : "0." + new Array(1 - lV).join("0") + UG(VV, Math.max(0, GV + lV - 1))[0]
      },
      X: VV => Math.round(VV).toString(16).toUpperCase(),
      x: VV => Math.round(VV).toString(16)
    };

    function rG(VV) {
      return VV
    }
    var ZG, WG, vG, SG = Array.prototype.map,
      PG = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function HG(VV) {
      var GV, FV, kV = void 0 === VV.grouping || void 0 === VV.thousands ? rG : (GV = SG.call(VV.grouping, Number), FV = VV.thousands + "", function(VV, kV) {
          for (var iV = VV.length, lV = [], fV = 0, KV = GV[0], yV = 0; iV > 0 && KV > 0 && (yV + KV + 1 > kV && (KV = Math.max(1, kV - yV)), lV.push(VV.substring(iV -= KV, iV + KV)), !((yV += KV + 1) > kV));) KV = GV[fV = (fV + 1) % GV.length];
          return lV.reverse().join(FV)
        }),
        iV = void 0 === VV.currency ? "" : VV.currency[0] + "",
        lV = void 0 === VV.currency ? "" : VV.currency[1] + "",
        fV = void 0 === VV.decimal ? "." : VV.decimal + "",
        KV = void 0 === VV.numerals ? rG : function(VV) {
          return function(GV) {
            return GV.replace(/[0-9]/g, (function(GV) {
              return VV[+GV]
            }))
          }
        }(SG.call(VV.numerals, String)),
        yV = void 0 === VV.percent ? "%" : VV.percent + "",
        IV = void 0 === VV.minus ? "\u2212" : VV.minus + "",
        dV = void 0 === VV.nan ? "NaN" : VV.nan + "";

      function XV(VV, GV) {
        var FV = (VV = DG(VV)).fill,
          XV = VV.align,
          MV = VV.sign,
          LV = VV.symbol,
          jV = VV.zero,
          RV = VV.width,
          eV = VV.comma,
          gV = VV.precision,
          YV = VV.trim,
          wV = VV.type;
        "n" === wV ? (eV = !0, wV = "g") : uG[wV] || (void 0 === gV && (gV = 12), YV = !0, wV = "g"), (jV || "0" === FV && "=" === XV) && (jV = !0, FV = "0", XV = "=");
        var oV = (GV && void 0 !== GV.prefix ? GV.prefix : "") + ("$" === LV ? iV : "#" === LV && /[boxX]/.test(wV) ? "0" + wV.toLowerCase() : ""),
          OV = ("$" === LV ? lV : /[%p]/.test(wV) ? yV : "") + (GV && void 0 !== GV.suffix ? GV.suffix : ""),
          tV = uG[wV],
          qV = /[defgprs%]/.test(wV);

        function AV(VV) {
          var GV, iV, lV, yV = oV,
            LV = OV;
          if ("c" === wV) LV = tV(VV) + LV, VV = "";
          else {
            var AV = (VV = +VV) < 0 || 1 / VV < 0;
            if (VV = isNaN(VV) ? dV : tV(Math.abs(VV), gV), YV && (VV = function(VV) {
                VV: for (var GV, FV = VV.length, kV = 1, iV = -1; kV < FV; ++kV) switch (VV[kV]) {
                  case ".":
                    iV = GV = kV;
                    break;
                  case "0":
                    0 === iV && (iV = kV), GV = kV;
                    break;
                  default:
                    if (!+VV[kV]) break VV;
                    iV > 0 && (iV = 0)
                }
                return iV > 0 ? VV.slice(0, iV) + VV.slice(GV + 1) : VV
              }(VV)), AV && 0 === +VV && "+" !== MV && (AV = !1), yV = (AV ? "(" === MV ? MV : IV : "-" === MV || "(" === MV ? "" : MV) + yV, LV = ("s" !== wV || isNaN(VV) || void 0 === aG ? "" : PG[8 + aG / 3]) + LV + (AV && "(" === MV ? ")" : ""), qV)
              for (GV = -1, iV = VV.length; ++GV < iV;)
                if (48 > (lV = VV.charCodeAt(GV)) || lV > 57) {
                  LV = (46 === lV ? fV + VV.slice(GV + 1) : VV.slice(GV)) + LV, VV = VV.slice(0, GV);
                  break
                }
          }
          eV && !jV && (VV = kV(VV, 1 / 0));
          var TV = yV.length + VV.length + LV.length,
            cV = TV < RV ? new Array(RV - TV + 1).join(FV) : "";
          switch (eV && jV && (VV = kV(cV + VV, cV.length ? RV - LV.length : 1 / 0), cV = ""), XV) {
            case "<":
              VV = yV + VV + LV + cV;
              break;
            case "=":
              VV = yV + cV + VV + LV;
              break;
            case "^":
              VV = cV.slice(0, TV = cV.length >> 1) + yV + VV + LV + cV.slice(TV);
              break;
            default:
              VV = cV + yV + VV + LV
          }
          return KV(VV)
        }
        return gV = void 0 === gV ? 6 : /[gprs]/.test(wV) ? Math.max(1, Math.min(21, gV)) : Math.max(0, Math.min(20, gV)), AV.toString = function() {
          return VV + ""
        }, AV
      }
      return {
        format: XV,
        formatPrefix: function(VV, GV) {
          var FV = 3 * Math.max(-8, Math.min(8, Math.floor(JG(GV) / 3))),
            kV = Math.pow(10, -FV),
            iV = XV(((VV = DG(VV)).type = "f", VV), {
              suffix: PG[8 + FV / 3]
            });
          return function(VV) {
            return iV(kV * VV)
          }
        }
      }
    }

    function nG(VV, GV, FV, kV) {
      var iV, lV = XV(VV, GV, FV);
      switch ((kV = DG(null == kV ? ",f" : kV)).type) {
        case "s":
          var fV = Math.max(Math.abs(VV), Math.abs(GV));
          return null != kV.precision || isNaN(iV = function(VV, GV) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(JG(GV) / 3))) - JG(Math.abs(VV)))
          }(lV, fV)) || (kV.precision = iV), vG(kV, fV);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != kV.precision || isNaN(iV = function(VV, GV) {
            return VV = Math.abs(VV), GV = Math.abs(GV) - VV, Math.max(0, JG(GV) - JG(VV)) + 1
          }(lV, Math.max(Math.abs(VV), Math.abs(GV)))) || (kV.precision = iV - ("e" === kV.type));
          break;
        case "f":
        case "%":
          null != kV.precision || isNaN(iV = function(VV) {
            return Math.max(0, -JG(Math.abs(VV)))
          }(lV)) || (kV.precision = iV - 2 * ("%" === kV.type))
      }
      return WG(kV)
    }

    function xG(VV) {
      var GV = VV.domain;
      return VV.ticks = function(VV) {
        var FV = GV();
        return IV(FV[0], FV[FV.length - 1], null == VV ? 10 : VV)
      }, VV.tickFormat = function(VV, FV) {
        var kV = GV();
        return nG(kV[0], kV[kV.length - 1], null == VV ? 10 : VV, FV)
      }, VV.nice = function(FV) {
        null == FV && (FV = 10);
        var kV, iV, lV = GV(),
          fV = 0,
          KV = lV.length - 1,
          yV = lV[fV],
          IV = lV[KV],
          XV = 10;
        for (IV < yV && (iV = yV, yV = IV, IV = iV, iV = fV, fV = KV, KV = iV); XV-- > 0;) {
          if ((iV = dV(yV, IV, FV)) === kV) return lV[fV] = yV, lV[KV] = IV, GV(lV);
          if (iV > 0) yV = Math.floor(yV / iV) * iV, IV = Math.ceil(IV / iV) * iV;
          else {
            if (!(iV < 0)) break;
            yV = Math.ceil(yV * iV) / iV, IV = Math.floor(IV * iV) / iV
          }
          kV = iV
        }
        return VV
      }, VV
    }

    function sG() {
      var VV = pG();
      return VV.copy = function() {
        return TG(VV, sG())
      }, BG.f.apply(VV, arguments), xG(VV)
    }

    function NG(VV) {
      var GV;

      function FV(VV) {
        return null == VV || isNaN(VV = +VV) ? GV : VV
      }
      return FV.invert = FV, FV.domain = FV.range = function(GV) {
        return arguments.length ? (VV = Array.from(GV, wG), FV) : VV.slice()
      }, FV.unknown = function(VV) {
        return arguments.length ? (GV = VV, FV) : GV
      }, FV.copy = function() {
        return NG(VV).unknown(GV)
      }, VV = arguments.length ? Array.from(VV, wG) : [0, 1], xG(FV)
    }

    function zG(VV, GV) {
      var FV, kV = 0,
        iV = (VV = VV.slice()).length - 1,
        lV = VV[kV],
        fV = VV[iV];
      return fV < lV && (FV = kV, kV = iV, iV = FV, FV = lV, lV = fV, fV = FV), VV[kV] = GV.floor(lV), VV[iV] = GV.ceil(fV), VV
    }

    function bG(VV) {
      return Math.log(VV)
    }

    function hG(VV) {
      return Math.exp(VV)
    }

    function QG(VV) {
      return -Math.log(-VV)
    }

    function VF(VV) {
      return -Math.exp(-VV)
    }

    function GF(VV) {
      return isFinite(VV) ? +("1e" + VV) : VV < 0 ? 0 : VV
    }

    function FF(VV) {
      return (GV, FV) => -VV(-GV, FV)
    }

    function kF(VV) {
      const GV = VV(bG, hG),
        FV = GV.domain;
      let kV, iV, lV = 10;

      function fV() {
        return kV = function(VV) {
          return VV === Math.E ? Math.log : 10 === VV && Math.log10 || 2 === VV && Math.log2 || (VV = Math.log(VV), GV => Math.log(GV) / VV)
        }(lV), iV = function(VV) {
          return 10 === VV ? GF : VV === Math.E ? Math.exp : GV => Math.pow(VV, GV)
        }(lV), FV()[0] < 0 ? (kV = FF(kV), iV = FF(iV), VV(QG, VF)) : VV(bG, hG), GV
      }
      return GV.base = function(VV) {
        return arguments.length ? (lV = +VV, fV()) : lV
      }, GV.domain = function(VV) {
        return arguments.length ? (FV(VV), fV()) : FV()
      }, GV.ticks = VV => {
        const GV = FV();
        let fV = GV[0],
          KV = GV[GV.length - 1];
        const yV = KV < fV;
        yV && ([fV, KV] = [KV, fV]);
        let dV, XV, MV = kV(fV),
          LV = kV(KV);
        const jV = null == VV ? 10 : +VV;
        let RV = [];
        if (!(lV % 1) && LV - MV < jV) {
          if (MV = Math.floor(MV), LV = Math.ceil(LV), fV > 0) {
            for (; MV <= LV; ++MV)
              for (dV = 1; dV < lV; ++dV)
                if (XV = MV < 0 ? dV / iV(-MV) : dV * iV(MV), !(XV < fV)) {
                  if (XV > KV) break;
                  RV.push(XV)
                }
          } else
            for (; MV <= LV; ++MV)
              for (dV = lV - 1; dV >= 1; --dV)
                if (XV = MV > 0 ? dV / iV(-MV) : dV * iV(MV), !(XV < fV)) {
                  if (XV > KV) break;
                  RV.push(XV)
                } 2 * RV.length < jV && (RV = IV(fV, KV, jV))
        } else RV = IV(MV, LV, Math.min(LV - MV, jV)).map(iV);
        return yV ? RV.reverse() : RV
      }, GV.tickFormat = (VV, FV) => {
        if (null == VV && (VV = 10), null == FV && (FV = 10 === lV ? "s" : ","), "function" !== typeof FV && (lV % 1 || null != (FV = DG(FV)).precision || (FV.trim = !0), FV = WG(FV)), VV === 1 / 0) return FV;
        const fV = Math.max(1, lV * VV / GV.ticks().length);
        return VV => {
          let GV = VV / iV(Math.round(kV(VV)));
          return GV * lV < lV - .5 && (GV *= lV), GV <= fV ? FV(VV) : ""
        }
      }, GV.nice = () => FV(zG(FV(), {
        floor: VV => iV(Math.floor(kV(VV))),
        ceil: VV => iV(Math.ceil(kV(VV)))
      })), GV
    }

    function iF() {
      const VV = kF(cG()).domain([1, 10]);
      return VV.copy = () => TG(VV, iF()).base(VV.base()), BG.f.apply(VV, arguments), VV
    }

    function lF(VV) {
      return function(GV) {
        return Math.sign(GV) * Math.log1p(Math.abs(GV / VV))
      }
    }

    function fF(VV) {
      return function(GV) {
        return Math.sign(GV) * Math.expm1(Math.abs(GV)) * VV
      }
    }

    function KF(VV) {
      var GV = 1,
        FV = VV(lF(GV), fF(GV));
      return FV.constant = function(FV) {
        return arguments.length ? VV(lF(GV = +FV), fF(GV)) : GV
      }, xG(FV)
    }

    function yF() {
      var VV = KF(cG());
      return VV.copy = function() {
        return TG(VV, yF()).constant(VV.constant())
      }, BG.f.apply(VV, arguments)
    }
    ZG = HG({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), WG = ZG.format, vG = ZG.formatPrefix;
    var IF = FV(9279);

    function dF(VV) {
      return function(GV) {
        return GV < 0 ? -Math.pow(-GV, VV) : Math.pow(GV, VV)
      }
    }

    function XF(VV) {
      return VV < 0 ? -Math.sqrt(-VV) : Math.sqrt(VV)
    }

    function MF(VV) {
      return VV < 0 ? -VV * VV : VV * VV
    }

    function LF(VV) {
      var GV = VV(OG, OG),
        FV = 1;
      return GV.exponent = function(GV) {
        return arguments.length ? 1 === (FV = +GV) ? VV(OG, OG) : .5 === FV ? VV(XF, MF) : VV(dF(FV), dF(1 / FV)) : FV
      }, xG(GV)
    }

    function jF() {
      var VV = LF(cG());
      return VV.copy = function() {
        return TG(VV, jF()).exponent(VV.exponent())
      }, BG.f.apply(VV, arguments), VV
    }

    function RF() {
      return jF.apply(null, arguments).exponent(.5)
    }

    function eF(VV) {
      return Math.sign(VV) * VV * VV
    }

    function gF() {
      var VV, GV = pG(),
        FV = [0, 1],
        kV = !1;

      function iV(FV) {
        var iV = function(VV) {
          return Math.sign(VV) * Math.sqrt(Math.abs(VV))
        }(GV(FV));
        return isNaN(iV) ? VV : kV ? Math.round(iV) : iV
      }
      return iV.invert = function(VV) {
        return GV.invert(eF(VV))
      }, iV.domain = function(VV) {
        return arguments.length ? (GV.domain(VV), iV) : GV.domain()
      }, iV.range = function(VV) {
        return arguments.length ? (GV.range((FV = Array.from(VV, wG)).map(eF)), iV) : FV.slice()
      }, iV.rangeRound = function(VV) {
        return iV.range(VV).round(!0)
      }, iV.round = function(VV) {
        return arguments.length ? (kV = !!VV, iV) : kV
      }, iV.clamp = function(VV) {
        return arguments.length ? (GV.clamp(VV), iV) : GV.clamp()
      }, iV.unknown = function(GV) {
        return arguments.length ? (VV = GV, iV) : VV
      }, iV.copy = function() {
        return gF(GV.domain(), FV).round(kV).clamp(GV.clamp()).unknown(VV)
      }, BG.f.apply(iV, arguments), xG(iV)
    }

    function YF(VV, GV) {
      let FV;
      if (void 0 === GV)
        for (const kV of VV) null != kV && (FV < kV || void 0 === FV && kV >= kV) && (FV = kV);
      else {
        let kV = -1;
        for (let iV of VV) null != (iV = GV(iV, ++kV, VV)) && (FV < iV || void 0 === FV && iV >= iV) && (FV = iV)
      }
      return FV
    }

    function wF(VV, GV) {
      let FV;
      if (void 0 === GV)
        for (const kV of VV) null != kV && (FV > kV || void 0 === FV && kV >= kV) && (FV = kV);
      else {
        let kV = -1;
        for (let iV of VV) null != (iV = GV(iV, ++kV, VV)) && (FV > iV || void 0 === FV && iV >= iV) && (FV = iV)
      }
      return FV
    }

    function oF() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MV;
      if (VV === MV) return OF;
      if ("function" !== typeof VV) throw new TypeError("compare is not a function");
      return (GV, FV) => {
        const kV = VV(GV, FV);
        return kV || 0 === kV ? kV : (0 === VV(FV, FV)) - (0 === VV(GV, GV))
      }
    }

    function OF(VV, GV) {
      return (null == VV || !(VV >= VV)) - (null == GV || !(GV >= GV)) || (VV < GV ? -1 : VV > GV ? 1 : 0)
    }

    function tF(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        iV = arguments.length > 4 ? arguments[4] : void 0;
      if (GV = Math.floor(GV), FV = Math.floor(Math.max(0, FV)), kV = Math.floor(Math.min(VV.length - 1, kV)), !(FV <= GV && GV <= kV)) return VV;
      for (iV = void 0 === iV ? OF : oF(iV); kV > FV;) {
        if (kV - FV > 600) {
          const lV = kV - FV + 1,
            fV = GV - FV + 1,
            KV = Math.log(lV),
            yV = .5 * Math.exp(2 * KV / 3),
            IV = .5 * Math.sqrt(KV * yV * (lV - yV) / lV) * (fV - lV / 2 < 0 ? -1 : 1);
          tF(VV, GV, Math.max(FV, Math.floor(GV - fV * yV / lV + IV)), Math.min(kV, Math.floor(GV + (lV - fV) * yV / lV + IV)), iV)
        }
        const lV = VV[GV];
        let fV = FV,
          KV = kV;
        for (qF(VV, FV, GV), iV(VV[kV], lV) > 0 && qF(VV, FV, kV); fV < KV;) {
          for (qF(VV, fV, KV), ++fV, --KV; iV(VV[fV], lV) < 0;) ++fV;
          for (; iV(VV[KV], lV) > 0;) --KV
        }
        0 === iV(VV[FV], lV) ? qF(VV, FV, KV) : (++KV, qF(VV, KV, kV)), KV <= GV && (FV = KV + 1), GV <= KV && (kV = KV - 1)
      }
      return VV
    }

    function qF(VV, GV, FV) {
      const kV = VV[GV];
      VV[GV] = VV[FV], VV[FV] = kV
    }

    function AF(VV, GV, FV) {
      if (VV = Float64Array.from(function*(VV, GV) {
          if (void 0 === GV)
            for (let FV of VV) null != FV && (FV = +FV) >= FV && (yield FV);
          else {
            let FV = -1;
            for (let kV of VV) null != (kV = GV(kV, ++FV, VV)) && (kV = +kV) >= kV && (yield kV)
          }
        }(VV, FV)), (kV = VV.length) && !isNaN(GV = +GV)) {
        if (GV <= 0 || kV < 2) return wF(VV);
        if (GV >= 1) return YF(VV);
        var kV, iV = (kV - 1) * GV,
          lV = Math.floor(iV),
          fV = YF(tF(VV, lV).subarray(0, lV + 1));
        return fV + (wF(VV.subarray(lV + 1)) - fV) * (iV - lV)
      }
    }

    function TF(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eV;
      if ((kV = VV.length) && !isNaN(GV = +GV)) {
        if (GV <= 0 || kV < 2) return +FV(VV[0], 0, VV);
        if (GV >= 1) return +FV(VV[kV - 1], kV - 1, VV);
        var kV, iV = (kV - 1) * GV,
          lV = Math.floor(iV),
          fV = +FV(VV[lV], lV, VV);
        return fV + (+FV(VV[lV + 1], lV + 1, VV) - fV) * (iV - lV)
      }
    }

    function cF() {
      var VV, GV = [],
        FV = [],
        kV = [];

      function iV() {
        var VV = 0,
          iV = Math.max(1, FV.length);
        for (kV = new Array(iV - 1); ++VV < iV;) kV[VV - 1] = TF(GV, VV / iV);
        return lV
      }

      function lV(GV) {
        return null == GV || isNaN(GV = +GV) ? VV : FV[wV(kV, GV)]
      }
      return lV.invertExtent = function(VV) {
        var iV = FV.indexOf(VV);
        return iV < 0 ? [NaN, NaN] : [iV > 0 ? kV[iV - 1] : GV[0], iV < kV.length ? kV[iV] : GV[GV.length - 1]]
      }, lV.domain = function(VV) {
        if (!arguments.length) return GV.slice();
        GV = [];
        for (let FV of VV) null == FV || isNaN(FV = +FV) || GV.push(FV);
        return GV.sort(MV), iV()
      }, lV.range = function(VV) {
        return arguments.length ? (FV = Array.from(VV), iV()) : FV.slice()
      }, lV.unknown = function(GV) {
        return arguments.length ? (VV = GV, lV) : VV
      }, lV.quantiles = function() {
        return kV.slice()
      }, lV.copy = function() {
        return cF().domain(GV).range(FV).unknown(VV)
      }, BG.f.apply(lV, arguments)
    }

    function pF() {
      var VV, GV = 0,
        FV = 1,
        kV = 1,
        iV = [.5],
        lV = [0, 1];

      function fV(GV) {
        return null != GV && GV <= GV ? lV[wV(iV, GV, 0, kV)] : VV
      }

      function KV() {
        var VV = -1;
        for (iV = new Array(kV); ++VV < kV;) iV[VV] = ((VV + 1) * FV - (VV - kV) * GV) / (kV + 1);
        return fV
      }
      return fV.domain = function(VV) {
        return arguments.length ? ([GV, FV] = VV, GV = +GV, FV = +FV, KV()) : [GV, FV]
      }, fV.range = function(VV) {
        return arguments.length ? (kV = (lV = Array.from(VV)).length - 1, KV()) : lV.slice()
      }, fV.invertExtent = function(VV) {
        var fV = lV.indexOf(VV);
        return fV < 0 ? [NaN, NaN] : fV < 1 ? [GV, iV[0]] : fV >= kV ? [iV[kV - 1], FV] : [iV[fV - 1], iV[fV]]
      }, fV.unknown = function(GV) {
        return arguments.length ? (VV = GV, fV) : fV
      }, fV.thresholds = function() {
        return iV.slice()
      }, fV.copy = function() {
        return pF().domain([GV, FV]).range(lV).unknown(VV)
      }, BG.f.apply(xG(fV), arguments)
    }

    function aF() {
      var VV, GV = [.5],
        FV = [0, 1],
        kV = 1;

      function iV(iV) {
        return null != iV && iV <= iV ? FV[wV(GV, iV, 0, kV)] : VV
      }
      return iV.domain = function(VV) {
        return arguments.length ? (GV = Array.from(VV), kV = Math.min(GV.length, FV.length - 1), iV) : GV.slice()
      }, iV.range = function(VV) {
        return arguments.length ? (FV = Array.from(VV), kV = Math.min(GV.length, FV.length - 1), iV) : FV.slice()
      }, iV.invertExtent = function(VV) {
        var kV = FV.indexOf(VV);
        return [GV[kV - 1], GV[kV]]
      }, iV.unknown = function(GV) {
        return arguments.length ? (VV = GV, iV) : VV
      }, iV.copy = function() {
        return aF().domain(GV).range(FV).unknown(VV)
      }, BG.f.apply(iV, arguments)
    }
    const BF = 1e3,
      mF = 6e4,
      DF = 36e5,
      CF = 864e5,
      UF = 6048e5,
      JF = 2592e6,
      EF = 31536e6,
      uF = new Date,
      rF = new Date;

    function ZF(VV, GV, FV, kV) {
      function iV(GV) {
        return VV(GV = 0 === arguments.length ? new Date : new Date(+GV)), GV
      }
      return iV.floor = GV => (VV(GV = new Date(+GV)), GV), iV.ceil = FV => (VV(FV = new Date(FV - 1)), GV(FV, 1), VV(FV), FV), iV.round = VV => {
        const GV = iV(VV),
          FV = iV.ceil(VV);
        return VV - GV < FV - VV ? GV : FV
      }, iV.offset = (VV, FV) => (GV(VV = new Date(+VV), null == FV ? 1 : Math.floor(FV)), VV), iV.range = (FV, kV, lV) => {
        const fV = [];
        if (FV = iV.ceil(FV), lV = null == lV ? 1 : Math.floor(lV), !(FV < kV) || !(lV > 0)) return fV;
        let KV;
        do {
          fV.push(KV = new Date(+FV)), GV(FV, lV), VV(FV)
        } while (KV < FV && FV < kV);
        return fV
      }, iV.filter = FV => ZF((GV => {
        if (GV >= GV)
          for (; VV(GV), !FV(GV);) GV.setTime(GV - 1)
      }), ((VV, kV) => {
        if (VV >= VV)
          if (kV < 0)
            for (; ++kV <= 0;)
              for (; GV(VV, -1), !FV(VV););
          else
            for (; --kV >= 0;)
              for (; GV(VV, 1), !FV(VV););
      })), FV && (iV.count = (GV, kV) => (uF.setTime(+GV), rF.setTime(+kV), VV(uF), VV(rF), Math.floor(FV(uF, rF))), iV.every = VV => (VV = Math.floor(VV), isFinite(VV) && VV > 0 ? VV > 1 ? iV.filter(kV ? GV => kV(GV) % VV === 0 : GV => iV.count(0, GV) % VV === 0) : iV : null)), iV
    }
    const WF = ZF((() => {}), ((VV, GV) => {
      VV.setTime(+VV + GV)
    }), ((VV, GV) => GV - VV));
    WF.every = VV => (VV = Math.floor(VV), isFinite(VV) && VV > 0 ? VV > 1 ? ZF((GV => {
      GV.setTime(Math.floor(GV / VV) * VV)
    }), ((GV, FV) => {
      GV.setTime(+GV + FV * VV)
    }), ((GV, FV) => (FV - GV) / VV)) : WF : null);
    WF.range;
    const vF = ZF((VV => {
        VV.setTime(VV - VV.getMilliseconds())
      }), ((VV, GV) => {
        VV.setTime(+VV + GV * BF)
      }), ((VV, GV) => (GV - VV) / BF), (VV => VV.getUTCSeconds())),
      SF = (vF.range, ZF((VV => {
        VV.setTime(VV - VV.getMilliseconds() - VV.getSeconds() * BF)
      }), ((VV, GV) => {
        VV.setTime(+VV + GV * mF)
      }), ((VV, GV) => (GV - VV) / mF), (VV => VV.getMinutes()))),
      PF = (SF.range, ZF((VV => {
        VV.setUTCSeconds(0, 0)
      }), ((VV, GV) => {
        VV.setTime(+VV + GV * mF)
      }), ((VV, GV) => (GV - VV) / mF), (VV => VV.getUTCMinutes()))),
      HF = (PF.range, ZF((VV => {
        VV.setTime(VV - VV.getMilliseconds() - VV.getSeconds() * BF - VV.getMinutes() * mF)
      }), ((VV, GV) => {
        VV.setTime(+VV + GV * DF)
      }), ((VV, GV) => (GV - VV) / DF), (VV => VV.getHours()))),
      nF = (HF.range, ZF((VV => {
        VV.setUTCMinutes(0, 0, 0)
      }), ((VV, GV) => {
        VV.setTime(+VV + GV * DF)
      }), ((VV, GV) => (GV - VV) / DF), (VV => VV.getUTCHours()))),
      xF = (nF.range, ZF((VV => VV.setHours(0, 0, 0, 0)), ((VV, GV) => VV.setDate(VV.getDate() + GV)), ((VV, GV) => (GV - VV - (GV.getTimezoneOffset() - VV.getTimezoneOffset()) * mF) / CF), (VV => VV.getDate() - 1))),
      sF = (xF.range, ZF((VV => {
        VV.setUTCHours(0, 0, 0, 0)
      }), ((VV, GV) => {
        VV.setUTCDate(VV.getUTCDate() + GV)
      }), ((VV, GV) => (GV - VV) / CF), (VV => VV.getUTCDate() - 1))),
      NF = (sF.range, ZF((VV => {
        VV.setUTCHours(0, 0, 0, 0)
      }), ((VV, GV) => {
        VV.setUTCDate(VV.getUTCDate() + GV)
      }), ((VV, GV) => (GV - VV) / CF), (VV => Math.floor(VV / CF))));
    NF.range;

    function zF(VV) {
      return ZF((GV => {
        GV.setDate(GV.getDate() - (GV.getDay() + 7 - VV) % 7), GV.setHours(0, 0, 0, 0)
      }), ((VV, GV) => {
        VV.setDate(VV.getDate() + 7 * GV)
      }), ((VV, GV) => (GV - VV - (GV.getTimezoneOffset() - VV.getTimezoneOffset()) * mF) / UF))
    }
    const bF = zF(0),
      hF = zF(1),
      QF = zF(2),
      Vk = zF(3),
      Gk = zF(4),
      Fk = zF(5),
      kk = zF(6);
    bF.range, hF.range, QF.range, Vk.range, Gk.range, Fk.range, kk.range;

    function ik(VV) {
      return ZF((GV => {
        GV.setUTCDate(GV.getUTCDate() - (GV.getUTCDay() + 7 - VV) % 7), GV.setUTCHours(0, 0, 0, 0)
      }), ((VV, GV) => {
        VV.setUTCDate(VV.getUTCDate() + 7 * GV)
      }), ((VV, GV) => (GV - VV) / UF))
    }
    const lk = ik(0),
      fk = ik(1),
      Kk = ik(2),
      yk = ik(3),
      Ik = ik(4),
      dk = ik(5),
      Xk = ik(6),
      Mk = (lk.range, fk.range, Kk.range, yk.range, Ik.range, dk.range, Xk.range, ZF((VV => {
        VV.setDate(1), VV.setHours(0, 0, 0, 0)
      }), ((VV, GV) => {
        VV.setMonth(VV.getMonth() + GV)
      }), ((VV, GV) => GV.getMonth() - VV.getMonth() + 12 * (GV.getFullYear() - VV.getFullYear())), (VV => VV.getMonth()))),
      Lk = (Mk.range, ZF((VV => {
        VV.setUTCDate(1), VV.setUTCHours(0, 0, 0, 0)
      }), ((VV, GV) => {
        VV.setUTCMonth(VV.getUTCMonth() + GV)
      }), ((VV, GV) => GV.getUTCMonth() - VV.getUTCMonth() + 12 * (GV.getUTCFullYear() - VV.getUTCFullYear())), (VV => VV.getUTCMonth()))),
      jk = (Lk.range, ZF((VV => {
        VV.setMonth(0, 1), VV.setHours(0, 0, 0, 0)
      }), ((VV, GV) => {
        VV.setFullYear(VV.getFullYear() + GV)
      }), ((VV, GV) => GV.getFullYear() - VV.getFullYear()), (VV => VV.getFullYear())));
    jk.every = VV => isFinite(VV = Math.floor(VV)) && VV > 0 ? ZF((GV => {
      GV.setFullYear(Math.floor(GV.getFullYear() / VV) * VV), GV.setMonth(0, 1), GV.setHours(0, 0, 0, 0)
    }), ((GV, FV) => {
      GV.setFullYear(GV.getFullYear() + FV * VV)
    })) : null;
    jk.range;
    const Rk = ZF((VV => {
      VV.setUTCMonth(0, 1), VV.setUTCHours(0, 0, 0, 0)
    }), ((VV, GV) => {
      VV.setUTCFullYear(VV.getUTCFullYear() + GV)
    }), ((VV, GV) => GV.getUTCFullYear() - VV.getUTCFullYear()), (VV => VV.getUTCFullYear()));
    Rk.every = VV => isFinite(VV = Math.floor(VV)) && VV > 0 ? ZF((GV => {
      GV.setUTCFullYear(Math.floor(GV.getUTCFullYear() / VV) * VV), GV.setUTCMonth(0, 1), GV.setUTCHours(0, 0, 0, 0)
    }), ((GV, FV) => {
      GV.setUTCFullYear(GV.getUTCFullYear() + FV * VV)
    })) : null;
    Rk.range;

    function ek(VV, GV, FV, kV, iV, lV) {
      const fV = [
        [vF, 1, BF],
        [vF, 5, 5e3],
        [vF, 15, 15e3],
        [vF, 30, 3e4],
        [lV, 1, mF],
        [lV, 5, 3e5],
        [lV, 15, 9e5],
        [lV, 30, 18e5],
        [iV, 1, DF],
        [iV, 3, 108e5],
        [iV, 6, 216e5],
        [iV, 12, 432e5],
        [kV, 1, CF],
        [kV, 2, 1728e5],
        [FV, 1, UF],
        [GV, 1, JF],
        [GV, 3, 7776e6],
        [VV, 1, EF]
      ];

      function KV(GV, FV, kV) {
        const iV = Math.abs(FV - GV) / kV,
          lV = jV((VV => {
            let [, , GV] = VV;
            return GV
          })).right(fV, iV);
        if (lV === fV.length) return VV.every(XV(GV / EF, FV / EF, kV));
        if (0 === lV) return WF.every(Math.max(XV(GV, FV, kV), 1));
        const [KV, yV] = fV[iV / fV[lV - 1][2] < fV[lV][2] / iV ? lV - 1 : lV];
        return KV.every(yV)
      }
      return [function(VV, GV, FV) {
        const kV = GV < VV;
        kV && ([VV, GV] = [GV, VV]);
        const iV = FV && "function" === typeof FV.range ? FV : KV(VV, GV, FV),
          lV = iV ? iV.range(VV, +GV + 1) : [];
        return kV ? lV.reverse() : lV
      }, KV]
    }
    const [gk, Yk] = ek(Rk, Lk, lk, NF, nF, PF), [wk, Ok] = ek(jk, Mk, bF, xF, HF, SF);

    function tk(VV) {
      if (0 <= VV.y && VV.y < 100) {
        var GV = new Date(-1, VV.m, VV.d, VV.H, VV.M, VV.S, VV.L);
        return GV.setFullYear(VV.y), GV
      }
      return new Date(VV.y, VV.m, VV.d, VV.H, VV.M, VV.S, VV.L)
    }

    function qk(VV) {
      if (0 <= VV.y && VV.y < 100) {
        var GV = new Date(Date.UTC(-1, VV.m, VV.d, VV.H, VV.M, VV.S, VV.L));
        return GV.setUTCFullYear(VV.y), GV
      }
      return new Date(Date.UTC(VV.y, VV.m, VV.d, VV.H, VV.M, VV.S, VV.L))
    }

    function Ak(VV, GV, FV) {
      return {
        y: VV,
        m: GV,
        d: FV,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var Tk, ck, pk, ak = {
        "-": "",
        _: " ",
        0: "0"
      },
      Bk = /^\s*\d+/,
      mk = /^%/,
      Dk = /[\\^$*+?|[\]().{}]/g;

    function Ck(VV, GV, FV) {
      var kV = VV < 0 ? "-" : "",
        iV = (kV ? -VV : VV) + "",
        lV = iV.length;
      return kV + (lV < FV ? new Array(FV - lV + 1).join(GV) + iV : iV)
    }

    function Uk(VV) {
      return VV.replace(Dk, "\\$&")
    }

    function Jk(VV) {
      return new RegExp("^(?:" + VV.map(Uk).join("|") + ")", "i")
    }

    function Ek(VV) {
      return new Map(VV.map(((VV, GV) => [VV.toLowerCase(), GV])))
    }

    function uk(VV, GV, FV) {
      var kV = Bk.exec(GV.slice(FV, FV + 1));
      return kV ? (VV.w = +kV[0], FV + kV[0].length) : -1
    }

    function rk(VV, GV, FV) {
      var kV = Bk.exec(GV.slice(FV, FV + 1));
      return kV ? (VV.u = +kV[0], FV + kV[0].length) : -1
    }

    function Zk(VV, GV, FV) {
      var kV = Bk.exec(GV.slice(FV, FV + 2));
      return kV ? (VV.U = +kV[0], FV + kV[0].length) : -1
    }

    function Wk(VV, GV, FV) {
      var kV = Bk.exec(GV.slice(FV, FV + 2));
      return kV ? (VV.V = +kV[0], FV + kV[0].length) : -1
    }

    function vk(VV, GV, FV) {
      var kV = Bk.exec(GV.slice(FV, FV + 2));
      return kV ? (VV.W = +kV[0], FV + kV[0].length) : -1
    }

    function Sk(VV, GV, FV) {
      var kV = Bk.exec(GV.slice(FV, FV + 4));
      return kV ? (VV.y = +kV[0], FV + kV[0].length) : -1
    }

    function Pk(VV, GV, FV) {
      var kV = Bk.exec(GV.slice(FV, FV + 2));
      return kV ? (VV.y = +kV[0] + (+kV[0] > 68 ? 1900 : 2e3), FV + kV[0].length) : -1
    }

    function Hk(VV, GV, FV) {
      var kV = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(GV.slice(FV, FV + 6));
      return kV ? (VV.Z = kV[1] ? 0 : -(kV[2] + (kV[3] || "00")), FV + kV[0].length) : -1
    }

    function nk(VV, GV, FV) {
      var kV = Bk.exec(GV.slice(FV, FV + 1));
      return kV ? (VV.q = 3 * kV[0] - 3, FV + kV[0].length) : -1
    }

    function xk(VV, GV, FV) {
      var kV = Bk.exec(GV.slice(FV, FV + 2));
      return kV ? (VV.m = kV[0] - 1, FV + kV[0].length) : -1
    }

    function sk(VV, GV, FV) {
      var kV = Bk.exec(GV.slice(FV, FV + 2));
      return kV ? (VV.d = +kV[0], FV + kV[0].length) : -1
    }

    function Nk(VV, GV, FV) {
      var kV = Bk.exec(GV.slice(FV, FV + 3));
      return kV ? (VV.m = 0, VV.d = +kV[0], FV + kV[0].length) : -1
    }

    function zk(VV, GV, FV) {
      var kV = Bk.exec(GV.slice(FV, FV + 2));
      return kV ? (VV.H = +kV[0], FV + kV[0].length) : -1
    }

    function bk(VV, GV, FV) {
      var kV = Bk.exec(GV.slice(FV, FV + 2));
      return kV ? (VV.M = +kV[0], FV + kV[0].length) : -1
    }

    function hk(VV, GV, FV) {
      var kV = Bk.exec(GV.slice(FV, FV + 2));
      return kV ? (VV.S = +kV[0], FV + kV[0].length) : -1
    }

    function Qk(VV, GV, FV) {
      var kV = Bk.exec(GV.slice(FV, FV + 3));
      return kV ? (VV.L = +kV[0], FV + kV[0].length) : -1
    }

    function Vi(VV, GV, FV) {
      var kV = Bk.exec(GV.slice(FV, FV + 6));
      return kV ? (VV.L = Math.floor(kV[0] / 1e3), FV + kV[0].length) : -1
    }

    function Gi(VV, GV, FV) {
      var kV = mk.exec(GV.slice(FV, FV + 1));
      return kV ? FV + kV[0].length : -1
    }

    function Fi(VV, GV, FV) {
      var kV = Bk.exec(GV.slice(FV));
      return kV ? (VV.Q = +kV[0], FV + kV[0].length) : -1
    }

    function ki(VV, GV, FV) {
      var kV = Bk.exec(GV.slice(FV));
      return kV ? (VV.s = +kV[0], FV + kV[0].length) : -1
    }

    function ii(VV, GV) {
      return Ck(VV.getDate(), GV, 2)
    }

    function li(VV, GV) {
      return Ck(VV.getHours(), GV, 2)
    }

    function fi(VV, GV) {
      return Ck(VV.getHours() % 12 || 12, GV, 2)
    }

    function Ki(VV, GV) {
      return Ck(1 + xF.count(jk(VV), VV), GV, 3)
    }

    function yi(VV, GV) {
      return Ck(VV.getMilliseconds(), GV, 3)
    }

    function Ii(VV, GV) {
      return yi(VV, GV) + "000"
    }

    function di(VV, GV) {
      return Ck(VV.getMonth() + 1, GV, 2)
    }

    function Xi(VV, GV) {
      return Ck(VV.getMinutes(), GV, 2)
    }

    function Mi(VV, GV) {
      return Ck(VV.getSeconds(), GV, 2)
    }

    function Li(VV) {
      var GV = VV.getDay();
      return 0 === GV ? 7 : GV
    }

    function ji(VV, GV) {
      return Ck(bF.count(jk(VV) - 1, VV), GV, 2)
    }

    function Ri(VV) {
      var GV = VV.getDay();
      return GV >= 4 || 0 === GV ? Gk(VV) : Gk.ceil(VV)
    }

    function ei(VV, GV) {
      return VV = Ri(VV), Ck(Gk.count(jk(VV), VV) + (4 === jk(VV).getDay()), GV, 2)
    }

    function gi(VV) {
      return VV.getDay()
    }

    function Yi(VV, GV) {
      return Ck(hF.count(jk(VV) - 1, VV), GV, 2)
    }

    function wi(VV, GV) {
      return Ck(VV.getFullYear() % 100, GV, 2)
    }

    function oi(VV, GV) {
      return Ck((VV = Ri(VV)).getFullYear() % 100, GV, 2)
    }

    function Oi(VV, GV) {
      return Ck(VV.getFullYear() % 1e4, GV, 4)
    }

    function ti(VV, GV) {
      var FV = VV.getDay();
      return Ck((VV = FV >= 4 || 0 === FV ? Gk(VV) : Gk.ceil(VV)).getFullYear() % 1e4, GV, 4)
    }

    function qi(VV) {
      var GV = VV.getTimezoneOffset();
      return (GV > 0 ? "-" : (GV *= -1, "+")) + Ck(GV / 60 | 0, "0", 2) + Ck(GV % 60, "0", 2)
    }

    function Ai(VV, GV) {
      return Ck(VV.getUTCDate(), GV, 2)
    }

    function Ti(VV, GV) {
      return Ck(VV.getUTCHours(), GV, 2)
    }

    function ci(VV, GV) {
      return Ck(VV.getUTCHours() % 12 || 12, GV, 2)
    }

    function ai(VV, GV) {
      return Ck(1 + sF.count(Rk(VV), VV), GV, 3)
    }

    function Bi(VV, GV) {
      return Ck(VV.getUTCMilliseconds(), GV, 3)
    }

    function mi(VV, GV) {
      return Bi(VV, GV) + "000"
    }

    function Di(VV, GV) {
      return Ck(VV.getUTCMonth() + 1, GV, 2)
    }

    function Ci(VV, GV) {
      return Ck(VV.getUTCMinutes(), GV, 2)
    }

    function Ui(VV, GV) {
      return Ck(VV.getUTCSeconds(), GV, 2)
    }

    function Ji(VV) {
      var GV = VV.getUTCDay();
      return 0 === GV ? 7 : GV
    }

    function Ei(VV, GV) {
      return Ck(lk.count(Rk(VV) - 1, VV), GV, 2)
    }

    function ui(VV) {
      var GV = VV.getUTCDay();
      return GV >= 4 || 0 === GV ? Ik(VV) : Ik.ceil(VV)
    }

    function ri(VV, GV) {
      return VV = ui(VV), Ck(Ik.count(Rk(VV), VV) + (4 === Rk(VV).getUTCDay()), GV, 2)
    }

    function Zi(VV) {
      return VV.getUTCDay()
    }

    function Wi(VV, GV) {
      return Ck(fk.count(Rk(VV) - 1, VV), GV, 2)
    }

    function vi(VV, GV) {
      return Ck(VV.getUTCFullYear() % 100, GV, 2)
    }

    function Si(VV, GV) {
      return Ck((VV = ui(VV)).getUTCFullYear() % 100, GV, 2)
    }

    function Pi(VV, GV) {
      return Ck(VV.getUTCFullYear() % 1e4, GV, 4)
    }

    function Hi(VV, GV) {
      var FV = VV.getUTCDay();
      return Ck((VV = FV >= 4 || 0 === FV ? Ik(VV) : Ik.ceil(VV)).getUTCFullYear() % 1e4, GV, 4)
    }

    function ni() {
      return "+0000"
    }

    function xi() {
      return "%"
    }

    function si(VV) {
      return +VV
    }

    function Ni(VV) {
      return Math.floor(+VV / 1e3)
    }

    function zi(VV) {
      return new Date(VV)
    }

    function bi(VV) {
      return VV instanceof Date ? +VV : +new Date(+VV)
    }

    function Qi(VV, GV, FV, kV, iV, lV, fV, KV, yV, IV) {
      var dV = pG(),
        XV = dV.invert,
        MV = dV.domain,
        LV = IV(".%L"),
        jV = IV(":%S"),
        RV = IV("%I:%M"),
        eV = IV("%I %p"),
        gV = IV("%a %d"),
        YV = IV("%b %d"),
        wV = IV("%B"),
        oV = IV("%Y");

      function OV(VV) {
        return (yV(VV) < VV ? LV : KV(VV) < VV ? jV : fV(VV) < VV ? RV : lV(VV) < VV ? eV : kV(VV) < VV ? iV(VV) < VV ? gV : YV : FV(VV) < VV ? wV : oV)(VV)
      }
      return dV.invert = function(VV) {
        return new Date(XV(VV))
      }, dV.domain = function(VV) {
        return arguments.length ? MV(Array.from(VV, bi)) : MV().map(zi)
      }, dV.ticks = function(GV) {
        var FV = MV();
        return VV(FV[0], FV[FV.length - 1], null == GV ? 10 : GV)
      }, dV.tickFormat = function(VV, GV) {
        return null == GV ? OV : IV(GV)
      }, dV.nice = function(VV) {
        var FV = MV();
        return VV && "function" === typeof VV.range || (VV = GV(FV[0], FV[FV.length - 1], null == VV ? 10 : VV)), VV ? MV(zG(FV, VV)) : dV
      }, dV.copy = function() {
        return TG(dV, Qi(VV, GV, FV, kV, iV, lV, fV, KV, yV, IV))
      }, dV
    }

    function Vl() {
      return BG.f.apply(Qi(wk, Ok, jk, Mk, bF, xF, HF, SF, vF, ck).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function Gl() {
      return BG.f.apply(Qi(gk, Yk, Rk, Lk, lk, sF, nF, PF, vF, pk).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function Fl() {
      var VV, GV, FV, kV, iV, lV = 0,
        fV = 1,
        KV = OG,
        yV = !1;

      function IV(GV) {
        return null == GV || isNaN(GV = +GV) ? iV : KV(0 === FV ? .5 : (GV = (kV(GV) - VV) * FV, yV ? Math.max(0, Math.min(1, GV)) : GV))
      }

      function dV(VV) {
        return function(GV) {
          var FV, kV;
          return arguments.length ? ([FV, kV] = GV, KV = VV(FV, kV), IV) : [KV(0), KV(1)]
        }
      }
      return IV.domain = function(iV) {
          return arguments.length ? ([lV, fV] = iV, VV = kV(lV = +lV), GV = kV(fV = +fV), FV = VV === GV ? 0 : 1 / (GV - VV), IV) : [lV, fV]
        }, IV.clamp = function(VV) {
          return arguments.length ? (yV = !!VV, IV) : yV
        }, IV.interpolator = function(VV) {
          return arguments.length ? (KV = VV, IV) : KV
        }, IV.range = dV(gG), IV.rangeRound = dV(YG), IV.unknown = function(VV) {
          return arguments.length ? (iV = VV, IV) : iV
        },
        function(iV) {
          return kV = iV, VV = iV(lV), GV = iV(fV), FV = VV === GV ? 0 : 1 / (GV - VV), IV
        }
    }

    function kl(VV, GV) {
      return GV.domain(VV.domain()).interpolator(VV.interpolator()).clamp(VV.clamp()).unknown(VV.unknown())
    }

    function il() {
      var VV = xG(Fl()(OG));
      return VV.copy = function() {
        return kl(VV, il())
      }, BG.e.apply(VV, arguments)
    }

    function ll() {
      var VV = kF(Fl()).domain([1, 10]);
      return VV.copy = function() {
        return kl(VV, ll()).base(VV.base())
      }, BG.e.apply(VV, arguments)
    }

    function fl() {
      var VV = KF(Fl());
      return VV.copy = function() {
        return kl(VV, fl()).constant(VV.constant())
      }, BG.e.apply(VV, arguments)
    }

    function Kl() {
      var VV = LF(Fl());
      return VV.copy = function() {
        return kl(VV, Kl()).exponent(VV.exponent())
      }, BG.e.apply(VV, arguments)
    }

    function yl() {
      return Kl.apply(null, arguments).exponent(.5)
    }

    function Il() {
      var VV = [],
        GV = OG;

      function FV(FV) {
        if (null != FV && !isNaN(FV = +FV)) return GV((wV(VV, FV, 1) - 1) / (VV.length - 1))
      }
      return FV.domain = function(GV) {
        if (!arguments.length) return VV.slice();
        VV = [];
        for (let FV of GV) null == FV || isNaN(FV = +FV) || VV.push(FV);
        return VV.sort(MV), FV
      }, FV.interpolator = function(VV) {
        return arguments.length ? (GV = VV, FV) : GV
      }, FV.range = function() {
        return VV.map(((FV, kV) => GV(kV / (VV.length - 1))))
      }, FV.quantiles = function(GV) {
        return Array.from({
          length: GV + 1
        }, ((FV, kV) => AF(VV, kV / GV)))
      }, FV.copy = function() {
        return Il(GV).domain(VV)
      }, BG.e.apply(FV, arguments)
    }

    function dl() {
      var VV, GV, FV, kV, iV, lV, fV, KV = 0,
        yV = .5,
        IV = 1,
        dV = 1,
        XV = OG,
        MV = !1;

      function LV(VV) {
        return isNaN(VV = +VV) ? fV : (VV = .5 + ((VV = +lV(VV)) - GV) * (dV * VV < dV * GV ? kV : iV), XV(MV ? Math.max(0, Math.min(1, VV)) : VV))
      }

      function jV(VV) {
        return function(GV) {
          var FV, kV, iV;
          return arguments.length ? ([FV, kV, iV] = GV, XV = function(VV, GV) {
            void 0 === GV && (GV = VV, VV = gG);
            for (var FV = 0, kV = GV.length - 1, iV = GV[0], lV = new Array(kV < 0 ? 0 : kV); FV < kV;) lV[FV] = VV(iV, iV = GV[++FV]);
            return function(VV) {
              var GV = Math.max(0, Math.min(kV - 1, Math.floor(VV *= kV)));
              return lV[GV](VV - GV)
            }
          }(VV, [FV, kV, iV]), LV) : [XV(0), XV(.5), XV(1)]
        }
      }
      return LV.domain = function(fV) {
          return arguments.length ? ([KV, yV, IV] = fV, VV = lV(KV = +KV), GV = lV(yV = +yV), FV = lV(IV = +IV), kV = VV === GV ? 0 : .5 / (GV - VV), iV = GV === FV ? 0 : .5 / (FV - GV), dV = GV < VV ? -1 : 1, LV) : [KV, yV, IV]
        }, LV.clamp = function(VV) {
          return arguments.length ? (MV = !!VV, LV) : MV
        }, LV.interpolator = function(VV) {
          return arguments.length ? (XV = VV, LV) : XV
        }, LV.range = jV(gG), LV.rangeRound = jV(YG), LV.unknown = function(VV) {
          return arguments.length ? (fV = VV, LV) : fV
        },
        function(fV) {
          return lV = fV, VV = fV(KV), GV = fV(yV), FV = fV(IV), kV = VV === GV ? 0 : .5 / (GV - VV), iV = GV === FV ? 0 : .5 / (FV - GV), dV = GV < VV ? -1 : 1, LV
        }
    }

    function Xl() {
      var VV = xG(dl()(OG));
      return VV.copy = function() {
        return kl(VV, Xl())
      }, BG.e.apply(VV, arguments)
    }

    function Ml() {
      var VV = kF(dl()).domain([.1, 1, 10]);
      return VV.copy = function() {
        return kl(VV, Ml()).base(VV.base())
      }, BG.e.apply(VV, arguments)
    }

    function Ll() {
      var VV = KF(dl());
      return VV.copy = function() {
        return kl(VV, Ll()).constant(VV.constant())
      }, BG.e.apply(VV, arguments)
    }

    function jl() {
      var VV = LF(dl());
      return VV.copy = function() {
        return kl(VV, jl()).exponent(VV.exponent())
      }, BG.e.apply(VV, arguments)
    }

    function Rl() {
      return jl.apply(null, arguments).exponent(.5)
    }

    function el(VV, GV) {
      if ((iV = VV.length) > 1)
        for (var FV, kV, iV, lV = 1, fV = VV[GV[0]], KV = fV.length; lV < iV; ++lV)
          for (kV = fV, fV = VV[GV[lV]], FV = 0; FV < KV; ++FV) fV[FV][1] += fV[FV][0] = isNaN(kV[FV][1]) ? kV[FV][0] : kV[FV][1]
    }! function(VV) {
      Tk = function(VV) {
        var GV = VV.dateTime,
          FV = VV.date,
          kV = VV.time,
          iV = VV.periods,
          lV = VV.days,
          fV = VV.shortDays,
          KV = VV.months,
          yV = VV.shortMonths,
          IV = Jk(iV),
          dV = Ek(iV),
          XV = Jk(lV),
          MV = Ek(lV),
          LV = Jk(fV),
          jV = Ek(fV),
          RV = Jk(KV),
          eV = Ek(KV),
          gV = Jk(yV),
          YV = Ek(yV),
          wV = {
            a: function(VV) {
              return fV[VV.getDay()]
            },
            A: function(VV) {
              return lV[VV.getDay()]
            },
            b: function(VV) {
              return yV[VV.getMonth()]
            },
            B: function(VV) {
              return KV[VV.getMonth()]
            },
            c: null,
            d: ii,
            e: ii,
            f: Ii,
            g: oi,
            G: ti,
            H: li,
            I: fi,
            j: Ki,
            L: yi,
            m: di,
            M: Xi,
            p: function(VV) {
              return iV[+(VV.getHours() >= 12)]
            },
            q: function(VV) {
              return 1 + ~~(VV.getMonth() / 3)
            },
            Q: si,
            s: Ni,
            S: Mi,
            u: Li,
            U: ji,
            V: ei,
            w: gi,
            W: Yi,
            x: null,
            X: null,
            y: wi,
            Y: Oi,
            Z: qi,
            "%": xi
          },
          oV = {
            a: function(VV) {
              return fV[VV.getUTCDay()]
            },
            A: function(VV) {
              return lV[VV.getUTCDay()]
            },
            b: function(VV) {
              return yV[VV.getUTCMonth()]
            },
            B: function(VV) {
              return KV[VV.getUTCMonth()]
            },
            c: null,
            d: Ai,
            e: Ai,
            f: mi,
            g: Si,
            G: Hi,
            H: Ti,
            I: ci,
            j: ai,
            L: Bi,
            m: Di,
            M: Ci,
            p: function(VV) {
              return iV[+(VV.getUTCHours() >= 12)]
            },
            q: function(VV) {
              return 1 + ~~(VV.getUTCMonth() / 3)
            },
            Q: si,
            s: Ni,
            S: Ui,
            u: Ji,
            U: Ei,
            V: ri,
            w: Zi,
            W: Wi,
            x: null,
            X: null,
            y: vi,
            Y: Pi,
            Z: ni,
            "%": xi
          },
          OV = {
            a: function(VV, GV, FV) {
              var kV = LV.exec(GV.slice(FV));
              return kV ? (VV.w = jV.get(kV[0].toLowerCase()), FV + kV[0].length) : -1
            },
            A: function(VV, GV, FV) {
              var kV = XV.exec(GV.slice(FV));
              return kV ? (VV.w = MV.get(kV[0].toLowerCase()), FV + kV[0].length) : -1
            },
            b: function(VV, GV, FV) {
              var kV = gV.exec(GV.slice(FV));
              return kV ? (VV.m = YV.get(kV[0].toLowerCase()), FV + kV[0].length) : -1
            },
            B: function(VV, GV, FV) {
              var kV = RV.exec(GV.slice(FV));
              return kV ? (VV.m = eV.get(kV[0].toLowerCase()), FV + kV[0].length) : -1
            },
            c: function(VV, FV, kV) {
              return AV(VV, GV, FV, kV)
            },
            d: sk,
            e: sk,
            f: Vi,
            g: Pk,
            G: Sk,
            H: zk,
            I: zk,
            j: Nk,
            L: Qk,
            m: xk,
            M: bk,
            p: function(VV, GV, FV) {
              var kV = IV.exec(GV.slice(FV));
              return kV ? (VV.p = dV.get(kV[0].toLowerCase()), FV + kV[0].length) : -1
            },
            q: nk,
            Q: Fi,
            s: ki,
            S: hk,
            u: rk,
            U: Zk,
            V: Wk,
            w: uk,
            W: vk,
            x: function(VV, GV, kV) {
              return AV(VV, FV, GV, kV)
            },
            X: function(VV, GV, FV) {
              return AV(VV, kV, GV, FV)
            },
            y: Pk,
            Y: Sk,
            Z: Hk,
            "%": Gi
          };

        function tV(VV, GV) {
          return function(FV) {
            var kV, iV, lV, fV = [],
              KV = -1,
              yV = 0,
              IV = VV.length;
            for (FV instanceof Date || (FV = new Date(+FV)); ++KV < IV;) 37 === VV.charCodeAt(KV) && (fV.push(VV.slice(yV, KV)), null != (iV = ak[kV = VV.charAt(++KV)]) ? kV = VV.charAt(++KV) : iV = "e" === kV ? " " : "0", (lV = GV[kV]) && (kV = lV(FV, iV)), fV.push(kV), yV = KV + 1);
            return fV.push(VV.slice(yV, KV)), fV.join("")
          }
        }

        function qV(VV, GV) {
          return function(FV) {
            var kV, iV, lV = Ak(1900, void 0, 1);
            if (AV(lV, VV, FV += "", 0) != FV.length) return null;
            if ("Q" in lV) return new Date(lV.Q);
            if ("s" in lV) return new Date(1e3 * lV.s + ("L" in lV ? lV.L : 0));
            if (GV && !("Z" in lV) && (lV.Z = 0), "p" in lV && (lV.H = lV.H % 12 + 12 * lV.p), void 0 === lV.m && (lV.m = "q" in lV ? lV.q : 0), "V" in lV) {
              if (lV.V < 1 || lV.V > 53) return null;
              "w" in lV || (lV.w = 1), "Z" in lV ? (iV = (kV = qk(Ak(lV.y, 0, 1))).getUTCDay(), kV = iV > 4 || 0 === iV ? fk.ceil(kV) : fk(kV), kV = sF.offset(kV, 7 * (lV.V - 1)), lV.y = kV.getUTCFullYear(), lV.m = kV.getUTCMonth(), lV.d = kV.getUTCDate() + (lV.w + 6) % 7) : (iV = (kV = tk(Ak(lV.y, 0, 1))).getDay(), kV = iV > 4 || 0 === iV ? hF.ceil(kV) : hF(kV), kV = xF.offset(kV, 7 * (lV.V - 1)), lV.y = kV.getFullYear(), lV.m = kV.getMonth(), lV.d = kV.getDate() + (lV.w + 6) % 7)
            } else("W" in lV || "U" in lV) && ("w" in lV || (lV.w = "u" in lV ? lV.u % 7 : "W" in lV ? 1 : 0), iV = "Z" in lV ? qk(Ak(lV.y, 0, 1)).getUTCDay() : tk(Ak(lV.y, 0, 1)).getDay(), lV.m = 0, lV.d = "W" in lV ? (lV.w + 6) % 7 + 7 * lV.W - (iV + 5) % 7 : lV.w + 7 * lV.U - (iV + 6) % 7);
            return "Z" in lV ? (lV.H += lV.Z / 100 | 0, lV.M += lV.Z % 100, qk(lV)) : tk(lV)
          }
        }

        function AV(VV, GV, FV, kV) {
          for (var iV, lV, fV = 0, KV = GV.length, yV = FV.length; fV < KV;) {
            if (kV >= yV) return -1;
            if (37 === (iV = GV.charCodeAt(fV++))) {
              if (iV = GV.charAt(fV++), !(lV = OV[iV in ak ? GV.charAt(fV++) : iV]) || (kV = lV(VV, FV, kV)) < 0) return -1
            } else if (iV != FV.charCodeAt(kV++)) return -1
          }
          return kV
        }
        return wV.x = tV(FV, wV), wV.X = tV(kV, wV), wV.c = tV(GV, wV), oV.x = tV(FV, oV), oV.X = tV(kV, oV), oV.c = tV(GV, oV), {
          format: function(VV) {
            var GV = tV(VV += "", wV);
            return GV.toString = function() {
              return VV
            }, GV
          },
          parse: function(VV) {
            var GV = qV(VV += "", !1);
            return GV.toString = function() {
              return VV
            }, GV
          },
          utcFormat: function(VV) {
            var GV = tV(VV += "", oV);
            return GV.toString = function() {
              return VV
            }, GV
          },
          utcParse: function(VV) {
            var GV = qV(VV += "", !0);
            return GV.toString = function() {
              return VV
            }, GV
          }
        }
      }(VV), ck = Tk.format, Tk.parse, pk = Tk.utcFormat, Tk.utcParse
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
    var gl = FV(9347),
      Yl = FV(9227);

    function wl(VV) {
      for (var GV = VV.length, FV = new Array(GV); --GV >= 0;) FV[GV] = GV;
      return FV
    }

    function ol(VV, GV) {
      return VV[GV]
    }

    function Ol(VV) {
      const GV = [];
      return GV.key = VV, GV
    }
    var tl = FV(9284),
      ql = FV.n(tl),
      Al = FV(9303),
      Tl = FV.n(Al),
      cl = FV(8512),
      pl = FV.n(cl),
      al = FV(8353),
      Bl = FV.n(al),
      ml = FV(8254),
      Dl = FV.n(ml),
      Cl = FV(8269),
      Ul = FV.n(Cl),
      Jl = FV(9310),
      El = FV.n(Jl),
      ul = FV(8259),
      rl = FV.n(ul),
      Zl = FV(9178),
      Wl = FV.n(Zl),
      vl = FV(9325),
      Sl = FV.n(vl),
      Pl = FV(8618),
      Hl = FV.n(Pl),
      nl = FV(9329),
      xl = FV.n(nl);

    function sl(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return Nl(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(VV)) return Array.from(VV)
      }(VV) || function(VV, GV) {
        if (!VV) return;
        if ("string" === typeof VV) return Nl(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === FV && VV.constructor && (FV = VV.constructor.name);
        if ("Map" === FV || "Set" === FV) return Array.from(VV);
        if ("Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV)) return Nl(VV, GV)
      }(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Nl(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }
    var zl = function(VV) {
        return VV
      },
      bl = {
        "@@functional/placeholder": !0
      },
      hl = function(VV) {
        return VV === bl
      },
      Ql = function(VV) {
        return function GV() {
          return 0 === arguments.length || 1 === arguments.length && hl(arguments.length <= 0 ? void 0 : arguments[0]) ? GV : VV.apply(void 0, arguments)
        }
      },
      Vf = function VV(GV, FV) {
        return 1 === GV ? FV : Ql((function() {
          for (var kV = arguments.length, iV = new Array(kV), lV = 0; lV < kV; lV++) iV[lV] = arguments[lV];
          var fV = iV.filter((function(VV) {
            return VV !== bl
          })).length;
          return fV >= GV ? FV.apply(void 0, iV) : VV(GV - fV, Ql((function() {
            for (var VV = arguments.length, GV = new Array(VV), kV = 0; kV < VV; kV++) GV[kV] = arguments[kV];
            var lV = iV.map((function(VV) {
              return hl(VV) ? GV.shift() : VV
            }));
            return FV.apply(void 0, sl(lV).concat(GV))
          })))
        }))
      },
      Gf = function(VV) {
        return Vf(VV.length, VV)
      },
      Ff = function(VV, GV) {
        for (var FV = [], kV = VV; kV < GV; ++kV) FV[kV - VV] = kV;
        return FV
      },
      kf = Gf((function(VV, GV) {
        return Array.isArray(GV) ? GV.map(VV) : Object.keys(GV).map((function(VV) {
          return GV[VV]
        })).map(VV)
      })),
      lf = function() {
        for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
        if (!GV.length) return zl;
        var kV = GV.reverse(),
          iV = kV[0],
          lV = kV.slice(1);
        return function() {
          return lV.reduce((function(VV, GV) {
            return GV(VV)
          }), iV.apply(void 0, arguments))
        }
      },
      ff = function(VV) {
        return Array.isArray(VV) ? VV.reverse() : VV.split("").reverse.join("")
      },
      Kf = function(VV) {
        var GV = null,
          FV = null;
        return function() {
          for (var kV = arguments.length, iV = new Array(kV), lV = 0; lV < kV; lV++) iV[lV] = arguments[lV];
          return GV && iV.every((function(VV, FV) {
            return VV === GV[FV]
          })) ? FV : (GV = iV, FV = VV.apply(void 0, iV))
        }
      };
    const yf = {
      rangeStep: function(VV, GV, FV) {
        for (var kV = new(xl())(VV), iV = 0, lV = []; kV.lt(GV) && iV < 1e5;) lV.push(kV.toNumber()), kV = kV.add(FV), iV++;
        return lV
      },
      getDigitCount: function(VV) {
        return 0 === VV ? 1 : Math.floor(new(xl())(VV).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: Gf((function(VV, GV, FV) {
        var kV = +VV;
        return kV + FV * (+GV - kV)
      })),
      uninterpolateNumber: Gf((function(VV, GV, FV) {
        var kV = GV - +VV;
        return (FV - VV) / (kV = kV || 1 / 0)
      })),
      uninterpolateTruncation: Gf((function(VV, GV, FV) {
        var kV = GV - +VV;
        return kV = kV || 1 / 0, Math.max(0, Math.min(1, (FV - VV) / kV))
      }))
    };

    function If(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return Mf(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(VV)) return Array.from(VV)
      }(VV) || Xf(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function df(VV, GV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, GV) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(VV))) return;
        var FV = [],
          kV = !0,
          iV = !1,
          lV = void 0;
        try {
          for (var fV, KV = VV[Symbol.iterator](); !(kV = (fV = KV.next()).done) && (FV.push(fV.value), !GV || FV.length !== GV); kV = !0);
        } catch (yV) {
          iV = !0, lV = yV
        } finally {
          try {
            kV || null == KV.return || KV.return()
          } finally {
            if (iV) throw lV
          }
        }
        return FV
      }(VV, GV) || Xf(VV, GV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Xf(VV, GV) {
      if (VV) {
        if ("string" === typeof VV) return Mf(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        return "Object" === FV && VV.constructor && (FV = VV.constructor.name), "Map" === FV || "Set" === FV ? Array.from(VV) : "Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV) ? Mf(VV, GV) : void 0
      }
    }

    function Mf(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }

    function Lf(VV) {
      var GV = df(VV, 2),
        FV = GV[0],
        kV = GV[1],
        iV = FV,
        lV = kV;
      return FV > kV && (iV = kV, lV = FV), [iV, lV]
    }

    function jf(VV, GV, FV) {
      if (VV.lte(0)) return new(xl())(0);
      var kV = yf.getDigitCount(VV.toNumber()),
        iV = new(xl())(10).pow(kV),
        lV = VV.div(iV),
        fV = 1 !== kV ? .05 : .1,
        KV = new(xl())(Math.ceil(lV.div(fV).toNumber())).add(FV).mul(fV).mul(iV);
      return GV ? KV : new(xl())(Math.ceil(KV))
    }

    function Rf(VV, GV, FV) {
      var kV = 1,
        iV = new(xl())(VV);
      if (!iV.isint() && FV) {
        var lV = Math.abs(VV);
        lV < 1 ? (kV = new(xl())(10).pow(yf.getDigitCount(VV) - 1), iV = new(xl())(Math.floor(iV.div(kV).toNumber())).mul(kV)) : lV > 1 && (iV = new(xl())(Math.floor(VV)))
      } else 0 === VV ? iV = new(xl())(Math.floor((GV - 1) / 2)) : FV || (iV = new(xl())(Math.floor(VV)));
      var fV = Math.floor((GV - 1) / 2);
      return lf(kf((function(VV) {
        return iV.add(new(xl())(VV - fV).mul(kV)).toNumber()
      })), Ff)(0, GV)
    }

    function ef(VV, GV, FV, kV) {
      var iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((GV - VV) / (FV - 1))) return {
        step: new(xl())(0),
        tickMin: new(xl())(0),
        tickMax: new(xl())(0)
      };
      var lV, fV = jf(new(xl())(GV).sub(VV).div(FV - 1), kV, iV);
      lV = VV <= 0 && GV >= 0 ? new(xl())(0) : (lV = new(xl())(VV).add(GV).div(2)).sub(new(xl())(lV).mod(fV));
      var KV = Math.ceil(lV.sub(VV).div(fV).toNumber()),
        yV = Math.ceil(new(xl())(GV).sub(lV).div(fV).toNumber()),
        IV = KV + yV + 1;
      return IV > FV ? ef(VV, GV, FV, kV, iV + 1) : (IV < FV && (yV = GV > 0 ? yV + (FV - IV) : yV, KV = GV > 0 ? KV : KV + (FV - IV)), {
        step: fV,
        tickMin: lV.sub(new(xl())(KV).mul(fV)),
        tickMax: lV.add(new(xl())(yV).mul(fV))
      })
    }
    var gf = Kf((function(VV) {
        var GV = df(VV, 2),
          FV = GV[0],
          kV = GV[1],
          iV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          lV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          fV = Math.max(iV, 2),
          KV = df(Lf([FV, kV]), 2),
          yV = KV[0],
          IV = KV[1];
        if (yV === -1 / 0 || IV === 1 / 0) {
          var dV = IV === 1 / 0 ? [yV].concat(If(Ff(0, iV - 1).map((function() {
            return 1 / 0
          })))) : [].concat(If(Ff(0, iV - 1).map((function() {
            return -1 / 0
          }))), [IV]);
          return FV > kV ? ff(dV) : dV
        }
        if (yV === IV) return Rf(yV, iV, lV);
        var XV = ef(yV, IV, fV, lV),
          MV = XV.step,
          LV = XV.tickMin,
          jV = XV.tickMax,
          RV = yf.rangeStep(LV, jV.add(new(xl())(.1).mul(MV)), MV);
        return FV > kV ? ff(RV) : RV
      })),
      Yf = (Kf((function(VV) {
        var GV = df(VV, 2),
          FV = GV[0],
          kV = GV[1],
          iV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          lV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          fV = Math.max(iV, 2),
          KV = df(Lf([FV, kV]), 2),
          yV = KV[0],
          IV = KV[1];
        if (yV === -1 / 0 || IV === 1 / 0) return [FV, kV];
        if (yV === IV) return Rf(yV, iV, lV);
        var dV = jf(new(xl())(IV).sub(yV).div(fV - 1), lV, 0),
          XV = lf(kf((function(VV) {
            return new(xl())(yV).add(new(xl())(VV).mul(dV)).toNumber()
          })), Ff)(0, fV).filter((function(VV) {
            return VV >= yV && VV <= IV
          }));
        return FV > kV ? ff(XV) : XV
      })), Kf((function(VV, GV) {
        var FV = df(VV, 2),
          kV = FV[0],
          iV = FV[1],
          lV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          fV = df(Lf([kV, iV]), 2),
          KV = fV[0],
          yV = fV[1];
        if (KV === -1 / 0 || yV === 1 / 0) return [kV, iV];
        if (KV === yV) return [KV];
        var IV = Math.max(GV, 2),
          dV = jf(new(xl())(yV).sub(KV).div(IV - 1), lV, 0),
          XV = [].concat(If(yf.rangeStep(new(xl())(KV), new(xl())(yV).sub(new(xl())(.99).mul(dV)), dV)), [yV]);
        return kV > iV ? ff(XV) : XV
      }))),
      wf = FV(9331),
      of = FV(8251),
      Of = FV(8525),
      tf = FV(9340);

    function qf(VV) {
      return qf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, qf(VV)
    }

    function Af(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return Tf(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || function(VV, GV) {
        if (!VV) return;
        if ("string" === typeof VV) return Tf(VV, GV);
        var FV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === FV && VV.constructor && (FV = VV.constructor.name);
        if ("Map" === FV || "Set" === FV) return Array.from(VV);
        if ("Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV)) return Tf(VV, GV)
      }(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Tf(VV, GV) {
      (null == GV || GV > VV.length) && (GV = VV.length);
      for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
      return kV
    }

    function pf(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function af(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? pf(Object(FV), !0).forEach((function(GV) {
          Bf(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : pf(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function Bf(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != qf(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != qf(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == qf(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }

    function mf(VV, GV, FV) {
      return pl()(VV) || pl()(GV) ? FV : (0, of.q)(GV) ? Ul()(VV, GV, FV) : Bl()(GV) ? GV(VV) : FV
    }

    function Df(VV, GV, FV, kV) {
      var iV = El()(VV, (function(VV) {
        return mf(VV, GV)
      }));
      if ("number" === FV) {
        var lV = iV.filter((function(VV) {
          return (0, of.s)(VV) || parseFloat(VV)
        }));
        return lV.length ? [Tl()(lV), ql()(lV)] : [1 / 0, -1 / 0]
      }
      return (kV ? iV.filter((function(VV) {
        return !pl()(VV)
      })) : iV).map((function(VV) {
        return (0, of.q)(VV) || VV instanceof Date ? VV : ""
      }))
    }
    var Cf = function(VV) {
        var GV, FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          kV = arguments.length > 2 ? arguments[2] : void 0,
          iV = arguments.length > 3 ? arguments[3] : void 0,
          lV = -1,
          fV = null !== (GV = null === FV || void 0 === FV ? void 0 : FV.length) && void 0 !== GV ? GV : 0;
        if (fV <= 1) return 0;
        if (iV && "angleAxis" === iV.axisType && Math.abs(Math.abs(iV.range[1] - iV.range[0]) - 360) <= 1e-6)
          for (var KV = iV.range, yV = 0; yV < fV; yV++) {
            var IV = yV > 0 ? kV[yV - 1].coordinate : kV[fV - 1].coordinate,
              dV = kV[yV].coordinate,
              XV = yV >= fV - 1 ? kV[0].coordinate : kV[yV + 1].coordinate,
              MV = void 0;
            if ((0, of.v)(dV - IV) !== (0, of.v)(XV - dV)) {
              var LV = [];
              if ((0, of.v)(XV - dV) === (0, of.v)(KV[1] - KV[0])) {
                MV = XV;
                var jV = dV + KV[1] - KV[0];
                LV[0] = Math.min(jV, (jV + IV) / 2), LV[1] = Math.max(jV, (jV + IV) / 2)
              } else {
                MV = IV;
                var RV = XV + KV[1] - KV[0];
                LV[0] = Math.min(dV, (RV + dV) / 2), LV[1] = Math.max(dV, (RV + dV) / 2)
              }
              var eV = [Math.min(dV, (MV + dV) / 2), Math.max(dV, (MV + dV) / 2)];
              if (VV > eV[0] && VV <= eV[1] || VV >= LV[0] && VV <= LV[1]) {
                lV = kV[yV].index;
                break
              }
            } else {
              var gV = Math.min(IV, XV),
                YV = Math.max(IV, XV);
              if (VV > (gV + dV) / 2 && VV <= (YV + dV) / 2) {
                lV = kV[yV].index;
                break
              }
            }
          } else
            for (var wV = 0; wV < fV; wV++)
              if (0 === wV && VV <= (FV[wV].coordinate + FV[wV + 1].coordinate) / 2 || wV > 0 && wV < fV - 1 && VV > (FV[wV].coordinate + FV[wV - 1].coordinate) / 2 && VV <= (FV[wV].coordinate + FV[wV + 1].coordinate) / 2 || wV === fV - 1 && VV > (FV[wV].coordinate + FV[wV - 1].coordinate) / 2) {
                lV = FV[wV].index;
                break
              } return lV
      },
      Uf = function(VV) {
        var GV, FV, kV = VV.type.displayName,
          iV = null !== (GV = VV.type) && void 0 !== GV && GV.defaultProps ? af(af({}, VV.type.defaultProps), VV.props) : VV.props,
          lV = iV.stroke,
          fV = iV.fill;
        switch (kV) {
          case "Line":
            FV = lV;
            break;
          case "Area":
          case "Radar":
            FV = lV && "none" !== lV ? lV : fV;
            break;
          default:
            FV = fV
        }
        return FV
      },
      Jf = function(VV) {
        var GV = VV.barSize,
          FV = VV.totalSize,
          kV = VV.stackGroups,
          iV = void 0 === kV ? {} : kV;
        if (!iV) return {};
        for (var lV = {}, fV = Object.keys(iV), KV = 0, yV = fV.length; KV < yV; KV++)
          for (var IV = iV[fV[KV]].stackGroups, dV = Object.keys(IV), XV = 0, MV = dV.length; XV < MV; XV++) {
            var LV = IV[dV[XV]],
              jV = LV.items,
              RV = LV.cateAxisId,
              eV = jV.filter((function(VV) {
                return (0, Of.p)(VV.type).indexOf("Bar") >= 0
              }));
            if (eV && eV.length) {
              var gV = eV[0].type.defaultProps,
                YV = void 0 !== gV ? af(af({}, gV), eV[0].props) : eV[0].props,
                wV = YV.barSize,
                oV = YV[RV];
              lV[oV] || (lV[oV] = []);
              var OV = pl()(wV) ? GV : wV;
              lV[oV].push({
                item: eV[0],
                stackList: eV.slice(1),
                barSize: pl()(OV) ? void 0 : (0, of.k)(OV, FV, 0)
              })
            }
          }
        return lV
      },
      Ef = function(VV) {
        var GV = VV.barGap,
          FV = VV.barCategoryGap,
          kV = VV.bandSize,
          iV = VV.sizeList,
          lV = void 0 === iV ? [] : iV,
          fV = VV.maxBarSize,
          KV = lV.length;
        if (KV < 1) return null;
        var yV, IV = (0, of.k)(GV, kV, 0, !0),
          dV = [];
        if (lV[0].barSize === +lV[0].barSize) {
          var XV = !1,
            MV = kV / KV,
            LV = lV.reduce((function(VV, GV) {
              return VV + GV.barSize || 0
            }), 0);
          (LV += (KV - 1) * IV) >= kV && (LV -= (KV - 1) * IV, IV = 0), LV >= kV && MV > 0 && (XV = !0, LV = KV * (MV *= .9));
          var jV = {
            offset: ((kV - LV) / 2 | 0) - IV,
            size: 0
          };
          yV = lV.reduce((function(VV, GV) {
            var FV = {
                item: GV.item,
                position: {
                  offset: jV.offset + jV.size + IV,
                  size: XV ? MV : GV.barSize
                }
              },
              kV = [].concat(Af(VV), [FV]);
            return jV = kV[kV.length - 1].position, GV.stackList && GV.stackList.length && GV.stackList.forEach((function(VV) {
              kV.push({
                item: VV,
                position: jV
              })
            })), kV
          }), dV)
        } else {
          var RV = (0, of.k)(FV, kV, 0, !0);
          kV - 2 * RV - (KV - 1) * IV <= 0 && (IV = 0);
          var eV = (kV - 2 * RV - (KV - 1) * IV) / KV;
          eV > 1 && (eV >>= 0);
          var gV = fV === +fV ? Math.min(eV, fV) : eV;
          yV = lV.reduce((function(VV, GV, FV) {
            var kV = [].concat(Af(VV), [{
              item: GV.item,
              position: {
                offset: RV + (eV + IV) * FV + (eV - gV) / 2,
                size: gV
              }
            }]);
            return GV.stackList && GV.stackList.length && GV.stackList.forEach((function(VV) {
              kV.push({
                item: VV,
                position: kV[kV.length - 1].position
              })
            })), kV
          }), dV)
        }
        return yV
      },
      uf = function(VV, GV, FV, kV) {
        var iV = FV.children,
          lV = FV.width,
          fV = FV.margin,
          KV = lV - (fV.left || 0) - (fV.right || 0),
          yV = (0, tf.b)({
            children: iV,
            legendWidth: KV
          });
        if (yV) {
          var IV = kV || {},
            dV = IV.width,
            XV = IV.height,
            MV = yV.align,
            LV = yV.verticalAlign,
            jV = yV.layout;
          if (("vertical" === jV || "horizontal" === jV && "middle" === LV) && "center" !== MV && (0, of.s)(VV[MV])) return af(af({}, VV), {}, Bf({}, MV, VV[MV] + (dV || 0)));
          if (("horizontal" === jV || "vertical" === jV && "center" === MV) && "middle" !== LV && (0, of.s)(VV[LV])) return af(af({}, VV), {}, Bf({}, LV, VV[LV] + (XV || 0)))
        }
        return VV
      },
      rf = function(VV, GV, FV, kV, iV) {
        var lV = GV.props.children,
          fV = (0, Of.i)(lV, wf.e).filter((function(VV) {
            return function(VV, GV, FV) {
              return !!pl()(GV) || ("horizontal" === VV ? "yAxis" === GV : "vertical" === VV || "x" === FV ? "xAxis" === GV : "y" !== FV || "yAxis" === GV)
            }(kV, iV, VV.props.direction)
          }));
        if (fV && fV.length) {
          var KV = fV.map((function(VV) {
            return VV.props.dataKey
          }));
          return VV.reduce((function(VV, GV) {
            var kV = mf(GV, FV);
            if (pl()(kV)) return VV;
            var iV = Array.isArray(kV) ? [Tl()(kV), ql()(kV)] : [kV, kV],
              lV = KV.reduce((function(VV, FV) {
                var kV = mf(GV, FV, 0),
                  lV = iV[0] - Math.abs(Array.isArray(kV) ? kV[0] : kV),
                  fV = iV[1] + Math.abs(Array.isArray(kV) ? kV[1] : kV);
                return [Math.min(lV, VV[0]), Math.max(fV, VV[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(lV[0], VV[0]), Math.max(lV[1], VV[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      Zf = function(VV, GV, FV, kV, iV) {
        var lV = GV.map((function(GV) {
          return rf(VV, GV, FV, iV, kV)
        })).filter((function(VV) {
          return !pl()(VV)
        }));
        return lV && lV.length ? lV.reduce((function(VV, GV) {
          return [Math.min(VV[0], GV[0]), Math.max(VV[1], GV[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      Wf = function(VV, GV, FV, kV, iV) {
        var lV = GV.map((function(GV) {
          var lV = GV.props.dataKey;
          return "number" === FV && lV && rf(VV, GV, lV, kV) || Df(VV, lV, FV, iV)
        }));
        if ("number" === FV) return lV.reduce((function(VV, GV) {
          return [Math.min(VV[0], GV[0]), Math.max(VV[1], GV[1])]
        }), [1 / 0, -1 / 0]);
        var fV = {};
        return lV.reduce((function(VV, GV) {
          for (var FV = 0, kV = GV.length; FV < kV; FV++) fV[GV[FV]] || (fV[GV[FV]] = !0, VV.push(GV[FV]));
          return VV
        }), [])
      },
      vf = function(VV, GV) {
        return "horizontal" === VV && "xAxis" === GV || "vertical" === VV && "yAxis" === GV || "centric" === VV && "angleAxis" === GV || "radial" === VV && "radiusAxis" === GV
      },
      Sf = function(VV, GV, FV, kV) {
        if (kV) return VV.map((function(VV) {
          return VV.coordinate
        }));
        var iV, lV, fV = VV.map((function(VV) {
          return VV.coordinate === GV && (iV = !0), VV.coordinate === FV && (lV = !0), VV.coordinate
        }));
        return iV || fV.push(GV), lV || fV.push(FV), fV
      },
      Pf = function(VV, GV, FV) {
        if (!VV) return null;
        var kV = VV.scale,
          iV = VV.duplicateDomain,
          lV = VV.type,
          fV = VV.range,
          KV = "scaleBand" === VV.realScaleType ? kV.bandwidth() / 2 : 2,
          yV = (GV || FV) && "category" === lV && kV.bandwidth ? kV.bandwidth() / KV : 0;
        return yV = "angleAxis" === VV.axisType && (null === fV || void 0 === fV ? void 0 : fV.length) >= 2 ? 2 * (0, of.v)(fV[0] - fV[1]) * yV : yV, GV && (VV.ticks || VV.niceTicks) ? (VV.ticks || VV.niceTicks).map((function(VV) {
          var GV = iV ? iV.indexOf(VV) : VV;
          return {
            coordinate: kV(GV) + yV,
            value: VV,
            offset: yV
          }
        })).filter((function(VV) {
          return !rl()(VV.coordinate)
        })) : VV.isCategorical && VV.categoricalDomain ? VV.categoricalDomain.map((function(VV, GV) {
          return {
            coordinate: kV(VV) + yV,
            value: VV,
            index: GV,
            offset: yV
          }
        })) : kV.ticks && !FV ? kV.ticks(VV.tickCount).map((function(VV) {
          return {
            coordinate: kV(VV) + yV,
            value: VV,
            offset: yV
          }
        })) : kV.domain().map((function(VV, GV) {
          return {
            coordinate: kV(VV) + yV,
            value: iV ? iV[VV] : VV,
            index: GV,
            offset: yV
          }
        }))
      },
      Hf = new WeakMap,
      nf = function(VV, GV) {
        if ("function" !== typeof GV) return VV;
        Hf.has(VV) || Hf.set(VV, new WeakMap);
        var FV = Hf.get(VV);
        if (FV.has(GV)) return FV.get(GV);
        var kV = function() {
          VV.apply(void 0, arguments), GV.apply(void 0, arguments)
        };
        return FV.set(GV, kV), kV
      },
      xf = function(VV, GV, FV) {
        var lV = VV.scale,
          fV = VV.type,
          KV = VV.layout,
          yV = VV.axisType;
        if ("auto" === lV) return "radial" === KV && "radiusAxis" === yV ? {
          scale: iV.b(),
          realScaleType: "band"
        } : "radial" === KV && "angleAxis" === yV ? {
          scale: sG(),
          realScaleType: "linear"
        } : "category" === fV && GV && (GV.indexOf("LineChart") >= 0 || GV.indexOf("AreaChart") >= 0 || GV.indexOf("ComposedChart") >= 0 && !FV) ? {
          scale: iV.c(),
          realScaleType: "point"
        } : "category" === fV ? {
          scale: iV.b(),
          realScaleType: "band"
        } : {
          scale: sG(),
          realScaleType: "linear"
        };
        if (Dl()(lV)) {
          var IV = "scale".concat(Wl()(lV));
          return {
            scale: (kV[IV] || iV.c)(),
            realScaleType: kV[IV] ? IV : "point"
          }
        }
        return Bl()(lV) ? {
          scale: lV
        } : {
          scale: iV.c(),
          realScaleType: "point"
        }
      },
      sf = 1e-4,
      Nf = function(VV) {
        var GV = VV.domain();
        if (GV && !(GV.length <= 2)) {
          var FV = GV.length,
            kV = VV.range(),
            iV = Math.min(kV[0], kV[1]) - sf,
            lV = Math.max(kV[0], kV[1]) + sf,
            fV = VV(GV[0]),
            KV = VV(GV[FV - 1]);
          (fV < iV || fV > lV || KV < iV || KV > lV) && VV.domain([GV[0], GV[FV - 1]])
        }
      },
      zf = function(VV, GV) {
        if (!VV) return null;
        for (var FV = 0, kV = VV.length; FV < kV; FV++)
          if (VV[FV].item === GV) return VV[FV].position;
        return null
      },
      bf = function(VV, GV) {
        if (!GV || 2 !== GV.length || !(0, of.s)(GV[0]) || !(0, of.s)(GV[1])) return VV;
        var FV = Math.min(GV[0], GV[1]),
          kV = Math.max(GV[0], GV[1]),
          iV = [VV[0], VV[1]];
        return (!(0, of.s)(VV[0]) || VV[0] < FV) && (iV[0] = FV), (!(0, of.s)(VV[1]) || VV[1] > kV) && (iV[1] = kV), iV[0] > kV && (iV[0] = kV), iV[1] < FV && (iV[1] = FV), iV
      },
      hf = {
        sign: function(VV) {
          var GV = VV.length;
          if (!(GV <= 0))
            for (var FV = 0, kV = VV[0].length; FV < kV; ++FV)
              for (var iV = 0, lV = 0, fV = 0; fV < GV; ++fV) {
                var KV = rl()(VV[fV][FV][1]) ? VV[fV][FV][0] : VV[fV][FV][1];
                KV >= 0 ? (VV[fV][FV][0] = iV, VV[fV][FV][1] = iV + KV, iV = VV[fV][FV][1]) : (VV[fV][FV][0] = lV, VV[fV][FV][1] = lV + KV, lV = VV[fV][FV][1])
              }
        },
        expand: function(VV, GV) {
          if ((kV = VV.length) > 0) {
            for (var FV, kV, iV, lV = 0, fV = VV[0].length; lV < fV; ++lV) {
              for (iV = FV = 0; FV < kV; ++FV) iV += VV[FV][lV][1] || 0;
              if (iV)
                for (FV = 0; FV < kV; ++FV) VV[FV][lV][1] /= iV
            }
            el(VV, GV)
          }
        },
        none: el,
        silhouette: function(VV, GV) {
          if ((FV = VV.length) > 0) {
            for (var FV, kV = 0, iV = VV[GV[0]], lV = iV.length; kV < lV; ++kV) {
              for (var fV = 0, KV = 0; fV < FV; ++fV) KV += VV[fV][kV][1] || 0;
              iV[kV][1] += iV[kV][0] = -KV / 2
            }
            el(VV, GV)
          }
        },
        wiggle: function(VV, GV) {
          if ((iV = VV.length) > 0 && (kV = (FV = VV[GV[0]]).length) > 0) {
            for (var FV, kV, iV, lV = 0, fV = 1; fV < kV; ++fV) {
              for (var KV = 0, yV = 0, IV = 0; KV < iV; ++KV) {
                for (var dV = VV[GV[KV]], XV = dV[fV][1] || 0, MV = (XV - (dV[fV - 1][1] || 0)) / 2, LV = 0; LV < KV; ++LV) {
                  var jV = VV[GV[LV]];
                  MV += (jV[fV][1] || 0) - (jV[fV - 1][1] || 0)
                }
                yV += XV, IV += MV * XV
              }
              FV[fV - 1][1] += FV[fV - 1][0] = lV, yV && (lV -= IV / yV)
            }
            FV[fV - 1][1] += FV[fV - 1][0] = lV, el(VV, GV)
          }
        },
        positive: function(VV) {
          var GV = VV.length;
          if (!(GV <= 0))
            for (var FV = 0, kV = VV[0].length; FV < kV; ++FV)
              for (var iV = 0, lV = 0; lV < GV; ++lV) {
                var fV = rl()(VV[lV][FV][1]) ? VV[lV][FV][0] : VV[lV][FV][1];
                fV >= 0 ? (VV[lV][FV][0] = iV, VV[lV][FV][1] = iV + fV, iV = VV[lV][FV][1]) : (VV[lV][FV][0] = 0, VV[lV][FV][1] = 0)
              }
        }
      },
      Qf = function(VV, GV, FV) {
        var kV = GV.map((function(VV) {
            return VV.props.dataKey
          })),
          iV = hf[FV],
          lV = function() {
            var VV = (0, Yl.d)([]),
              GV = wl,
              FV = el,
              kV = ol;

            function iV(iV) {
              var lV, fV, KV = Array.from(VV.apply(this, arguments), Ol),
                yV = KV.length,
                IV = -1;
              for (const VV of iV)
                for (lV = 0, ++IV; lV < yV; ++lV)(KV[lV][IV] = [0, +kV(VV, KV[lV].key, IV, iV)]).data = VV;
              for (lV = 0, fV = (0, gl.e)(GV(KV)); lV < yV; ++lV) KV[fV[lV]].index = lV;
              return FV(KV, fV), KV
            }
            return iV.keys = function(GV) {
              return arguments.length ? (VV = "function" === typeof GV ? GV : (0, Yl.d)(Array.from(GV)), iV) : VV
            }, iV.value = function(VV) {
              return arguments.length ? (kV = "function" === typeof VV ? VV : (0, Yl.d)(+VV), iV) : kV
            }, iV.order = function(VV) {
              return arguments.length ? (GV = null == VV ? wl : "function" === typeof VV ? VV : (0, Yl.d)(Array.from(VV)), iV) : GV
            }, iV.offset = function(VV) {
              return arguments.length ? (FV = null == VV ? el : VV, iV) : FV
            }, iV
          }().keys(kV).value((function(VV, GV) {
            return +mf(VV, GV, 0)
          })).order(wl).offset(iV);
        return lV(VV)
      },
      VK = function(VV, GV, FV, kV, iV, lV) {
        if (!VV) return null;
        var fV = (lV ? GV.reverse() : GV).reduce((function(VV, GV) {
          var iV, lV = null !== (iV = GV.type) && void 0 !== iV && iV.defaultProps ? af(af({}, GV.type.defaultProps), GV.props) : GV.props,
            fV = lV.stackId;
          if (lV.hide) return VV;
          var KV = lV[FV],
            yV = VV[KV] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, of.q)(fV)) {
            var IV = yV.stackGroups[fV] || {
              numericAxisId: FV,
              cateAxisId: kV,
              items: []
            };
            IV.items.push(GV), yV.hasStack = !0, yV.stackGroups[fV] = IV
          } else yV.stackGroups[(0, of.z)("_stackId_")] = {
            numericAxisId: FV,
            cateAxisId: kV,
            items: [GV]
          };
          return af(af({}, VV), {}, Bf({}, KV, yV))
        }), {});
        return Object.keys(fV).reduce((function(GV, lV) {
          var KV = fV[lV];
          if (KV.hasStack) {
            KV.stackGroups = Object.keys(KV.stackGroups).reduce((function(GV, lV) {
              var fV = KV.stackGroups[lV];
              return af(af({}, GV), {}, Bf({}, lV, {
                numericAxisId: FV,
                cateAxisId: kV,
                items: fV.items,
                stackedData: Qf(VV, fV.items, iV)
              }))
            }), {})
          }
          return af(af({}, GV), {}, Bf({}, lV, KV))
        }), {})
      },
      GK = function(VV, GV) {
        var FV = GV.realScaleType,
          kV = GV.type,
          iV = GV.tickCount,
          lV = GV.originalDomain,
          fV = GV.allowDecimals,
          KV = FV || GV.scale;
        if ("auto" !== KV && "linear" !== KV) return null;
        if (iV && "number" === kV && lV && ("auto" === lV[0] || "auto" === lV[1])) {
          var yV = VV.domain();
          if (!yV.length) return null;
          var IV = gf(yV, iV, fV);
          return VV.domain([Tl()(IV), ql()(IV)]), {
            niceTicks: IV
          }
        }
        if (iV && "number" === kV) {
          var dV = VV.domain();
          return {
            niceTicks: Yf(dV, iV, fV)
          }
        }
        return null
      };

    function FK(VV) {
      var GV = VV.axis,
        FV = VV.ticks,
        kV = VV.bandSize,
        iV = VV.entry,
        lV = VV.index,
        fV = VV.dataKey;
      if ("category" === GV.type) {
        if (!GV.allowDuplicatedCategory && GV.dataKey && !pl()(iV[GV.dataKey])) {
          var KV = (0, of.g)(FV, "value", iV[GV.dataKey]);
          if (KV) return KV.coordinate + kV / 2
        }
        return FV[lV] ? FV[lV].coordinate + kV / 2 : null
      }
      var yV = mf(iV, pl()(fV) ? GV.dataKey : fV);
      return pl()(yV) ? null : GV.scale(yV)
    }
    var kK = function(VV) {
        var GV = VV.axis,
          FV = VV.ticks,
          kV = VV.offset,
          iV = VV.bandSize,
          lV = VV.entry,
          fV = VV.index;
        if ("category" === GV.type) return FV[fV] ? FV[fV].coordinate + kV : null;
        var KV = mf(lV, GV.dataKey, GV.domain[fV]);
        return pl()(KV) ? null : GV.scale(KV) - iV / 2 + kV
      },
      iK = function(VV) {
        var GV = VV.numericAxis,
          FV = GV.scale.domain();
        if ("number" === GV.type) {
          var kV = Math.min(FV[0], FV[1]),
            iV = Math.max(FV[0], FV[1]);
          return kV <= 0 && iV >= 0 ? 0 : iV < 0 ? iV : kV
        }
        return FV[0]
      },
      lK = function(VV, GV) {
        var FV, kV = (null !== (FV = VV.type) && void 0 !== FV && FV.defaultProps ? af(af({}, VV.type.defaultProps), VV.props) : VV.props).stackId;
        if ((0, of.q)(kV)) {
          var iV = GV[kV];
          if (iV) {
            var lV = iV.items.indexOf(VV);
            return lV >= 0 ? iV.stackedData[lV] : null
          }
        }
        return null
      },
      fK = function(VV, GV, FV) {
        return Object.keys(VV).reduce((function(kV, iV) {
          var lV = VV[iV].stackedData.reduce((function(VV, kV) {
            var iV = kV.slice(GV, FV + 1).reduce((function(VV, GV) {
              return [Tl()(GV.concat([VV[0]]).filter(of.s)), ql()(GV.concat([VV[1]]).filter(of.s))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(VV[0], iV[0]), Math.max(VV[1], iV[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(lV[0], kV[0]), Math.max(lV[1], kV[1])]
        }), [1 / 0, -1 / 0]).map((function(VV) {
          return VV === 1 / 0 || VV === -1 / 0 ? 0 : VV
        }))
      },
      KK = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      yK = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      IK = function(VV, GV, FV) {
        if (Bl()(VV)) return VV(GV, FV);
        if (!Array.isArray(VV)) return GV;
        var kV = [];
        if ((0, of.s)(VV[0])) kV[0] = FV ? VV[0] : Math.min(VV[0], GV[0]);
        else if (KK.test(VV[0])) {
          var iV = +KK.exec(VV[0])[1];
          kV[0] = GV[0] - iV
        } else Bl()(VV[0]) ? kV[0] = VV[0](GV[0]) : kV[0] = GV[0];
        if ((0, of.s)(VV[1])) kV[1] = FV ? VV[1] : Math.max(VV[1], GV[1]);
        else if (yK.test(VV[1])) {
          var lV = +yK.exec(VV[1])[1];
          kV[1] = GV[1] + lV
        } else Bl()(VV[1]) ? kV[1] = VV[1](GV[1]) : kV[1] = GV[1];
        return kV
      },
      dK = function(VV, GV, FV) {
        if (VV && VV.scale && VV.scale.bandwidth) {
          var kV = VV.scale.bandwidth();
          if (!FV || kV > 0) return kV
        }
        if (VV && GV && GV.length >= 2) {
          for (var iV = Hl()(GV, (function(VV) {
              return VV.coordinate
            })), lV = 1 / 0, fV = 1, KV = iV.length; fV < KV; fV++) {
            var yV = iV[fV],
              IV = iV[fV - 1];
            lV = Math.min((yV.coordinate || 0) - (IV.coordinate || 0), lV)
          }
          return lV === 1 / 0 ? 0 : lV
        }
        return FV ? void 0 : 0
      },
      XK = function(VV, GV, FV) {
        return VV && VV.length ? Sl()(VV, Ul()(FV, "type.defaultProps.domain")) ? GV : VV : GV
      },
      MK = function(VV, GV) {
        var FV = VV.type.defaultProps ? af(af({}, VV.type.defaultProps), VV.props) : VV.props,
          kV = FV.dataKey,
          iV = FV.name,
          lV = FV.unit,
          fV = FV.formatter,
          KV = FV.tooltipType,
          yV = FV.chartType,
          IV = FV.hide;
        return af(af({}, (0, Of.e)(VV, !1)), {}, {
          dataKey: kV,
          unit: lV,
          formatter: fV,
          name: iV || kV,
          color: Uf(VV),
          value: mf(GV, kV),
          type: KV,
          payload: GV,
          chartType: yV,
          hide: IV
        })
      }
  },
  9259: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => MV,
      e: () => XV
    });
    var kV = FV(9099);

    function iV(VV) {
      return iV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, iV(VV)
    }

    function lV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function fV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? lV(Object(FV), !0).forEach((function(GV) {
          KV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : lV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function KV(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != iV(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != iV(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == iV(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }
    var yV = {
        widthCache: {},
        cacheCount: 0
      },
      IV = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      dV = "recharts_measurement_span";
    var XV = function(VV) {
        var GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === VV || null === VV || kV.d.isSsr) return {
          width: 0,
          height: 0
        };
        var FV = function(VV) {
            var GV = fV({}, VV);
            return Object.keys(GV).forEach((function(VV) {
              GV[VV] || delete GV[VV]
            })), GV
          }(GV),
          iV = JSON.stringify({
            text: VV,
            copyStyle: FV
          });
        if (yV.widthCache[iV]) return yV.widthCache[iV];
        try {
          var lV = document.getElementById(dV);
          lV || ((lV = document.createElement("span")).setAttribute("id", dV), lV.setAttribute("aria-hidden", "true"), document.body.appendChild(lV));
          var KV = fV(fV({}, IV), FV);
          Object.assign(lV.style, KV), lV.textContent = "".concat(VV);
          var XV = lV.getBoundingClientRect(),
            MV = {
              width: XV.width,
              height: XV.height
            };
          return yV.widthCache[iV] = MV, ++yV.cacheCount > 2e3 && (yV.cacheCount = 0, yV.widthCache = {}), MV
        } catch (LV) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      MV = function(VV) {
        return {
          top: VV.top + window.scrollY - document.documentElement.clientTop,
          left: VV.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  8251: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => cV,
      g: () => AV,
      h: () => OV,
      i: () => TV,
      k: () => oV,
      l: () => tV,
      o: () => qV,
      p: () => eV,
      q: () => gV,
      s: () => RV,
      t: () => jV,
      v: () => LV,
      z: () => wV
    });
    var kV = FV(8254),
      iV = FV.n(kV),
      lV = FV(8259),
      fV = FV.n(lV),
      KV = FV(8269),
      yV = FV.n(KV),
      IV = FV(8261),
      dV = FV.n(IV),
      XV = FV(8512),
      MV = FV.n(XV),
      LV = function(VV) {
        return 0 === VV ? 0 : VV > 0 ? 1 : -1
      },
      jV = function(VV) {
        return iV()(VV) && VV.indexOf("%") === VV.length - 1
      },
      RV = function(VV) {
        return dV()(VV) && !fV()(VV)
      },
      eV = function(VV) {
        return MV()(VV)
      },
      gV = function(VV) {
        return RV(VV) || iV()(VV)
      },
      YV = 0,
      wV = function(VV) {
        var GV = ++YV;
        return "".concat(VV || "").concat(GV)
      },
      oV = function(VV, GV) {
        var FV, kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          lV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!RV(VV) && !iV()(VV)) return kV;
        if (jV(VV)) {
          var KV = VV.indexOf("%");
          FV = GV * parseFloat(VV.slice(0, KV)) / 100
        } else FV = +VV;
        return fV()(FV) && (FV = kV), lV && FV > GV && (FV = GV), FV
      },
      OV = function(VV) {
        if (!VV) return null;
        var GV = Object.keys(VV);
        return GV && GV.length ? VV[GV[0]] : null
      },
      tV = function(VV) {
        if (!Array.isArray(VV)) return !1;
        for (var GV = VV.length, FV = {}, kV = 0; kV < GV; kV++) {
          if (FV[VV[kV]]) return !0;
          FV[VV[kV]] = !0
        }
        return !1
      },
      qV = function(VV, GV) {
        return RV(VV) && RV(GV) ? function(FV) {
          return VV + FV * (GV - VV)
        } : function() {
          return GV
        }
      };

    function AV(VV, GV, FV) {
      return VV && VV.length ? VV.find((function(VV) {
        return VV && ("function" === typeof GV ? GV(VV) : yV()(VV, GV)) === FV
      })) : null
    }
    var TV = function(VV) {
        if (!VV || !VV.length) return null;
        for (var GV = VV.length, FV = 0, kV = 0, iV = 0, lV = 0, fV = 1 / 0, KV = -1 / 0, yV = 0, IV = 0, dV = 0; dV < GV; dV++) FV += yV = VV[dV].cx || 0, kV += IV = VV[dV].cy || 0, iV += yV * IV, lV += yV * yV, fV = Math.min(fV, yV), KV = Math.max(KV, yV);
        var XV = GV * lV !== FV * FV ? (GV * iV - FV * kV) / (GV * lV - FV * FV) : 0;
        return {
          xmin: fV,
          xmax: KV,
          a: XV,
          b: (kV - XV * FV) / GV
        }
      },
      cV = function(VV, GV) {
        return RV(VV) && RV(GV) ? VV - GV : iV()(VV) && iV()(GV) ? VV.localeCompare(GV) : VV instanceof Date && GV instanceof Date ? VV.getTime() - GV.getTime() : String(VV).localeCompare(String(GV))
      }
  },
  9099: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV
    });
    var kV = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(VV) {
        return kV[VV]
      },
      set: function(VV, GV) {
        if ("string" === typeof VV) kV[VV] = GV;
        else {
          var FV = Object.keys(VV);
          FV && FV.length && FV.forEach((function(GV) {
            kV[GV] = VV[GV]
          }))
        }
      }
    }
  },
  9369: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV
    });
    var kV = function(VV, GV) {
      var FV = VV.alwaysShow,
        kV = VV.ifOverflow;
      return FV && (kV = "extendDomain"), kV === GV
    }
  },
  8518: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV
    });
    var kV = function(VV, GV) {
      for (var FV = arguments.length, kV = new Array(FV > 2 ? FV - 2 : 0), iV = 2; iV < FV; iV++) kV[iV - 2] = arguments[iV]
    }
  },
  9361: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      h: () => MV,
      j: () => IV
    });
    FV(8512), FV(76), FV(8353);

    function kV(VV) {
      return kV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, kV(VV)
    }

    function iV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function lV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? iV(Object(FV), !0).forEach((function(GV) {
          fV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : iV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function fV(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != kV(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var iV = FV.call(VV, GV || "default");
            if ("object" != kV(iV)) return iV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == kV(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }
    var KV = Math.PI / 180,
      yV = function(VV) {
        return 180 * VV / Math.PI
      },
      IV = function(VV, GV, FV, kV) {
        return {
          x: VV + Math.cos(-KV * kV) * FV,
          y: GV + Math.sin(-KV * kV) * FV
        }
      },
      dV = function(VV, GV) {
        var FV = VV.x,
          kV = VV.y,
          iV = GV.cx,
          lV = GV.cy,
          fV = function(VV, GV) {
            var FV = VV.x,
              kV = VV.y,
              iV = GV.x,
              lV = GV.y;
            return Math.sqrt(Math.pow(FV - iV, 2) + Math.pow(kV - lV, 2))
          }({
            x: FV,
            y: kV
          }, {
            x: iV,
            y: lV
          });
        if (fV <= 0) return {
          radius: fV
        };
        var KV = (FV - iV) / fV,
          IV = Math.acos(KV);
        return kV > lV && (IV = 2 * Math.PI - IV), {
          radius: fV,
          angle: yV(IV),
          angleInRadian: IV
        }
      },
      XV = function(VV, GV) {
        var FV = GV.startAngle,
          kV = GV.endAngle,
          iV = Math.floor(FV / 360),
          lV = Math.floor(kV / 360);
        return VV + 360 * Math.min(iV, lV)
      },
      MV = function(VV, GV) {
        var FV = VV.x,
          kV = VV.y,
          iV = dV({
            x: FV,
            y: kV
          }, GV),
          fV = iV.radius,
          KV = iV.angle,
          yV = GV.innerRadius,
          IV = GV.outerRadius;
        if (fV < yV || fV > IV) return !1;
        if (0 === fV) return !0;
        var MV, LV = function(VV) {
            var GV = VV.startAngle,
              FV = VV.endAngle,
              kV = Math.floor(GV / 360),
              iV = Math.floor(FV / 360),
              lV = Math.min(kV, iV);
            return {
              startAngle: GV - 360 * lV,
              endAngle: FV - 360 * lV
            }
          }(GV),
          jV = LV.startAngle,
          RV = LV.endAngle,
          eV = KV;
        if (jV <= RV) {
          for (; eV > RV;) eV -= 360;
          for (; eV < jV;) eV += 360;
          MV = eV >= jV && eV <= RV
        } else {
          for (; eV > jV;) eV -= 360;
          for (; eV < RV;) eV += 360;
          MV = eV >= RV && eV <= jV
        }
        return MV ? lV(lV({}, GV), {}, {
          radius: fV,
          angle: XV(eV, GV)
        }) : null
      }
  },
  8525: (VV, GV, FV) => {
    FV.d(GV, {
      A: () => BV,
      e: () => UV,
      i: () => pV,
      m: () => aV,
      p: () => qV,
      q: () => rV,
      t: () => CV,
      w: () => JV,
      y: () => ZV,
      z: () => uV
    });
    var kV = FV(8269),
      iV = FV.n(kV),
      lV = FV(8512),
      fV = FV.n(lV),
      KV = FV(8254),
      yV = FV.n(KV),
      IV = FV(8353),
      dV = FV.n(IV),
      XV = FV(8190),
      MV = FV.n(XV),
      LV = FV(76),
      jV = FV(8533),
      RV = FV(8251),
      eV = FV(8549),
      gV = FV(8555),
      YV = ["children"],
      wV = ["children"];

    function oV(VV, GV) {
      if (null == VV) return {};
      var FV, kV, iV = function(VV, GV) {
        if (null == VV) return {};
        var FV = {};
        for (var kV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, kV)) {
            if (GV.indexOf(kV) >= 0) continue;
            FV[kV] = VV[kV]
          } return FV
      }(VV, GV);
      if (Object.getOwnPropertySymbols) {
        var lV = Object.getOwnPropertySymbols(VV);
        for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
      }
      return iV
    }

    function OV(VV) {
      return OV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, OV(VV)
    }
    var tV = {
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
      qV = function(VV) {
        return "string" === typeof VV ? VV : VV ? VV.displayName || VV.name || "Component" : ""
      },
      AV = null,
      TV = null,
      cV = function VV(GV) {
        if (GV === AV && Array.isArray(TV)) return TV;
        var FV = [];
        return LV.Children.forEach(GV, (function(GV) {
          fV()(GV) || ((0, jV.isFragment)(GV) ? FV = FV.concat(VV(GV.props.children)) : FV.push(GV))
        })), TV = FV, AV = GV, FV
      };

    function pV(VV, GV) {
      var FV = [],
        kV = [];
      return kV = Array.isArray(GV) ? GV.map((function(VV) {
        return qV(VV)
      })) : [qV(GV)], cV(VV).forEach((function(VV) {
        var GV = iV()(VV, "type.displayName") || iV()(VV, "type.name"); - 1 !== kV.indexOf(GV) && FV.push(VV)
      })), FV
    }

    function aV(VV, GV) {
      var FV = pV(VV, GV);
      return FV && FV[0]
    }
    var BV = function(VV) {
        if (!VV || !VV.props) return !1;
        var GV = VV.props,
          FV = GV.width,
          kV = GV.height;
        return !(!(0, RV.s)(FV) || FV <= 0 || !(0, RV.s)(kV) || kV <= 0)
      },
      mV = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      DV = function(VV) {
        return VV && VV.type && yV()(VV.type) && mV.indexOf(VV.type) >= 0
      },
      CV = function(VV) {
        return VV && "object" === OV(VV) && "clipDot" in VV
      },
      UV = function(VV, GV, FV) {
        if (!VV || "function" === typeof VV || "boolean" === typeof VV) return null;
        var kV = VV;
        if ((0, LV.isValidElement)(VV) && (kV = VV.props), !MV()(kV)) return null;
        var iV = {};
        return Object.keys(kV).forEach((function(VV) {
          var lV;
          (function(VV, GV, FV, kV) {
            var iV, lV = null !== (iV = null === gV.i || void 0 === gV.i ? void 0 : gV.i[kV]) && void 0 !== iV ? iV : [];
            return GV.startsWith("data-") || !dV()(VV) && (kV && lV.includes(GV) || gV.l.includes(GV)) || FV && gV.e.includes(GV)
          })(null === (lV = kV) || void 0 === lV ? void 0 : lV[VV], VV, GV, FV) && (iV[VV] = kV[VV])
        })), iV
      },
      JV = function VV(GV, FV) {
        if (GV === FV) return !0;
        var kV = LV.Children.count(GV);
        if (kV !== LV.Children.count(FV)) return !1;
        if (0 === kV) return !0;
        if (1 === kV) return EV(Array.isArray(GV) ? GV[0] : GV, Array.isArray(FV) ? FV[0] : FV);
        for (var iV = 0; iV < kV; iV++) {
          var lV = GV[iV],
            fV = FV[iV];
          if (Array.isArray(lV) || Array.isArray(fV)) {
            if (!VV(lV, fV)) return !1
          } else if (!EV(lV, fV)) return !1
        }
        return !0
      },
      EV = function(VV, GV) {
        if (fV()(VV) && fV()(GV)) return !0;
        if (!fV()(VV) && !fV()(GV)) {
          var FV = VV.props || {},
            kV = FV.children,
            iV = oV(FV, YV),
            lV = GV.props || {},
            KV = lV.children,
            yV = oV(lV, wV);
          return kV && KV ? (0, eV.e)(iV, yV) && JV(kV, KV) : !kV && !KV && (0, eV.e)(iV, yV)
        }
        return !1
      },
      uV = function(VV, GV) {
        var FV = [],
          kV = {};
        return cV(VV).forEach((function(VV, iV) {
          if (DV(VV)) FV.push(VV);
          else if (VV) {
            var lV = qV(VV.type),
              fV = GV[lV] || {},
              KV = fV.handler,
              yV = fV.once;
            if (KV && (!yV || !kV[lV])) {
              var IV = KV(VV, lV, iV);
              FV.push(IV), kV[lV] = !0
            }
          }
        })), FV
      },
      rV = function(VV) {
        var GV = VV && VV.type;
        return GV && tV[GV] ? tV[GV] : null
      },
      ZV = function(VV, GV) {
        return cV(GV).indexOf(VV)
      }
  },
  8549: (VV, GV, FV) => {
    function kV(VV, GV) {
      for (var FV in VV)
        if ({}.hasOwnProperty.call(VV, FV) && (!{}.hasOwnProperty.call(GV, FV) || VV[FV] !== GV[FV])) return !1;
      for (var kV in GV)
        if ({}.hasOwnProperty.call(GV, kV) && !{}.hasOwnProperty.call(VV, kV)) return !1;
      return !0
    }
    FV.d(GV, {
      e: () => kV
    })
  },
  9340: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV
    });
    var kV = FV(9165),
      iV = FV(9265),
      lV = FV(8525);

    function fV(VV) {
      return fV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, fV(VV)
    }

    function KV(VV, GV) {
      var FV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var kV = Object.getOwnPropertySymbols(VV);
        GV && (kV = kV.filter((function(GV) {
          return Object.getOwnPropertyDescriptor(VV, GV).enumerable
        }))), FV.push.apply(FV, kV)
      }
      return FV
    }

    function yV(VV) {
      for (var GV = 1; GV < arguments.length; GV++) {
        var FV = null != arguments[GV] ? arguments[GV] : {};
        GV % 2 ? KV(Object(FV), !0).forEach((function(GV) {
          IV(VV, GV, FV[GV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : KV(Object(FV)).forEach((function(GV) {
          Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
        }))
      }
      return VV
    }

    function IV(VV, GV, FV) {
      return (GV = function(VV) {
        var GV = function(VV, GV) {
          if ("object" != fV(VV) || !VV) return VV;
          var FV = VV[Symbol.toPrimitive];
          if (void 0 !== FV) {
            var kV = FV.call(VV, GV || "default");
            if ("object" != fV(kV)) return kV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === GV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == fV(GV) ? GV : GV + ""
      }(GV)) in VV ? Object.defineProperty(VV, GV, {
        value: FV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[GV] = FV, VV
    }
    var dV = function(VV) {
      var GV = VV.children,
        FV = VV.formattedGraphicalItems,
        fV = VV.legendWidth,
        KV = VV.legendContent,
        IV = (0, lV.m)(GV, kV.e);
      if (!IV) return null;
      var dV, XV = kV.e.defaultProps,
        MV = void 0 !== XV ? yV(yV({}, XV), IV.props) : {};
      return dV = IV.props && IV.props.payload ? IV.props && IV.props.payload : "children" === KV ? (FV || []).reduce((function(VV, GV) {
        var FV = GV.item,
          kV = GV.props,
          iV = kV.sectors || kV.data || [];
        return VV.concat(iV.map((function(VV) {
          return {
            type: IV.props.iconType || FV.props.legendType,
            value: VV.name,
            color: VV.fill,
            payload: VV
          }
        })))
      }), []) : (FV || []).map((function(VV) {
        var GV = VV.item,
          FV = GV.type.defaultProps,
          kV = void 0 !== FV ? yV(yV({}, FV), GV.props) : {},
          lV = kV.dataKey,
          fV = kV.name,
          KV = kV.legendType;
        return {
          inactive: kV.hide,
          dataKey: lV,
          type: MV.iconType || KV || "square",
          color: (0, iV.J)(GV),
          value: fV || lV,
          payload: kV
        }
      })), yV(yV(yV({}, MV), kV.e.getWithHeight(IV, fV)), {}, {
        payload: dV,
        item: IV
      })
    }
  },
  9104: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV
    });
    var kV = FV(9108),
      iV = FV.n(kV),
      lV = FV(8353),
      fV = FV.n(lV);

    function KV(VV, GV, FV) {
      return !0 === GV ? iV()(VV, FV) : fV()(GV) ? iV()(VV, GV) : VV
    }
  },
  8555: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => dV,
      i: () => IV,
      l: () => KV,
      o: () => XV,
      q: () => MV
    });
    var kV = FV(76),
      iV = FV(8190),
      lV = FV.n(iV);

    function fV(VV) {
      return fV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, fV(VV)
    }
    var KV = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "EX", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      yV = ["points", "pathLength"],
      IV = {
        svg: ["viewBox", "children"],
        polygon: yV,
        polyline: yV
      },
      dV = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      XV = function(VV, GV) {
        if (!VV || "function" === typeof VV || "boolean" === typeof VV) return null;
        var FV = VV;
        if ((0, kV.isValidElement)(VV) && (FV = VV.props), !lV()(FV)) return null;
        var iV = {};
        return Object.keys(FV).forEach((function(VV) {
          dV.includes(VV) && (iV[VV] = GV || function(GV) {
            return FV[VV](FV, GV)
          })
        })), iV
      },
      MV = function(VV, GV, FV) {
        if (!lV()(VV) || "object" !== fV(VV)) return null;
        var kV = null;
        return Object.keys(VV).forEach((function(iV) {
          var lV = VV[iV];
          dV.includes(iV) && "function" === typeof lV && (kV || (kV = {}), kV[iV] = function(VV, GV, FV) {
            return function(kV) {
              return VV(GV, FV, kV), null
            }
          }(lV, GV, FV))
        })), kV
      }
  },
  8542: (VV, GV) => {
    var FV, kV = Symbol.for("react.element"),
      iV = Symbol.for("react.portal"),
      lV = Symbol.for("react.fragment"),
      fV = Symbol.for("react.strict_mode"),
      KV = Symbol.for("react.profiler"),
      yV = Symbol.for("react.provider"),
      IV = Symbol.for("react.context"),
      dV = Symbol.for("react.server_context"),
      XV = Symbol.for("react.forward_ref"),
      MV = Symbol.for("react.suspense"),
      LV = Symbol.for("react.suspense_list"),
      jV = Symbol.for("react.memo"),
      RV = Symbol.for("react.lazy"),
      eV = Symbol.for("react.offscreen");

    function gV(VV) {
      if ("object" === typeof VV && null !== VV) {
        var GV = VV.$$typeof;
        switch (GV) {
          case kV:
            switch (VV = VV.type) {
              case lV:
              case KV:
              case fV:
              case MV:
              case LV:
                return VV;
              default:
                switch (VV = VV && VV.$$typeof) {
                  case dV:
                  case IV:
                  case XV:
                  case RV:
                  case jV:
                  case yV:
                    return VV;
                  default:
                    return GV
                }
            }
          case iV:
            return GV
        }
      }
    }
    FV = Symbol.for("react.module.reference"), GV.isFragment = function(VV) {
      return gV(VV) === lV
    }
  },
  8533: (VV, GV, FV) => {
    VV.exports = FV(8542)
  },
  8168: (VV, GV, FV) => {
    function kV(VV) {
      var GV, FV, iV = "";
      if ("string" == typeof VV || "number" == typeof VV) iV += VV;
      else if ("object" == typeof VV)
        if (Array.isArray(VV)) {
          var lV = VV.length;
          for (GV = 0; GV < lV; GV++) VV[GV] && (FV = kV(VV[GV])) && (iV && (iV += " "), iV += FV)
        } else
          for (FV in VV) VV[FV] && (iV && (iV += " "), iV += FV);
      return iV
    }
    FV.d(GV, {
      c: () => iV
    });
    const iV = function() {
      for (var VV, GV, FV = 0, iV = "", lV = arguments.length; FV < lV; FV++)(VV = arguments[FV]) && (GV = kV(VV)) && (iV && (iV += " "), iV += GV);
      return iV
    }
  },
  9270: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      c: () => KV
    });
    var kV = FV(9272),
      iV = FV(9279);

    function lV() {
      var VV, GV, FV = (0, iV.d)().unknown(void 0),
        fV = FV.domain,
        KV = FV.range,
        yV = 0,
        IV = 1,
        dV = !1,
        XV = 0,
        MV = 0,
        LV = .5;

      function jV() {
        var FV = fV().length,
          kV = IV < yV,
          iV = kV ? IV : yV,
          lV = kV ? yV : IV;
        VV = (lV - iV) / Math.max(1, FV - XV + 2 * MV), dV && (VV = Math.floor(VV)), iV += (lV - iV - VV * (FV - XV)) * LV, GV = VV * (1 - XV), dV && (iV = Math.round(iV), GV = Math.round(GV));
        var jV = function(VV, GV, FV) {
          VV = +VV, GV = +GV, FV = (iV = arguments.length) < 2 ? (GV = VV, VV = 0, 1) : iV < 3 ? 1 : +FV;
          for (var kV = -1, iV = 0 | Math.max(0, Math.ceil((GV - VV) / FV)), lV = new Array(iV); ++kV < iV;) lV[kV] = VV + kV * FV;
          return lV
        }(FV).map((function(GV) {
          return iV + VV * GV
        }));
        return KV(kV ? jV.reverse() : jV)
      }
      return delete FV.unknown, FV.domain = function(VV) {
        return arguments.length ? (fV(VV), jV()) : fV()
      }, FV.range = function(VV) {
        return arguments.length ? ([yV, IV] = VV, yV = +yV, IV = +IV, jV()) : [yV, IV]
      }, FV.rangeRound = function(VV) {
        return [yV, IV] = VV, yV = +yV, IV = +IV, dV = !0, jV()
      }, FV.bandwidth = function() {
        return GV
      }, FV.step = function() {
        return VV
      }, FV.round = function(VV) {
        return arguments.length ? (dV = !!VV, jV()) : dV
      }, FV.padding = function(VV) {
        return arguments.length ? (XV = Math.min(1, MV = +VV), jV()) : XV
      }, FV.paddingInner = function(VV) {
        return arguments.length ? (XV = Math.min(1, VV), jV()) : XV
      }, FV.paddingOuter = function(VV) {
        return arguments.length ? (MV = +VV, jV()) : MV
      }, FV.align = function(VV) {
        return arguments.length ? (LV = Math.max(0, Math.min(1, VV)), jV()) : LV
      }, FV.copy = function() {
        return lV(fV(), [yV, IV]).round(dV).paddingInner(XV).paddingOuter(MV).align(LV)
      }, kV.f.apply(jV(), arguments)
    }

    function fV(VV) {
      var GV = VV.copy;
      return VV.padding = VV.paddingOuter, delete VV.paddingInner, delete VV.paddingOuter, VV.copy = function() {
        return fV(GV())
      }, VV
    }

    function KV() {
      return fV(lV.apply(null, arguments).paddingInner(1))
    }
  },
  9272: (VV, GV, FV) => {
    function kV(VV, GV) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(VV);
          break;
        default:
          this.range(GV).domain(VV)
      }
      return this
    }

    function iV(VV, GV) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof VV ? this.interpolator(VV) : this.range(VV);
          break;
        default:
          this.domain(VV), "function" === typeof GV ? this.interpolator(GV) : this.range(GV)
      }
      return this
    }
    FV.d(GV, {
      e: () => iV,
      f: () => kV
    })
  },
  9279: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => dV,
      f: () => IV
    });
    class kV extends Map {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KV;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: GV
            }
          }), null != VV)
          for (const [FV, kV] of VV) this.set(FV, kV)
      }
      get(VV) {
        return super.get(iV(this, VV))
      }
      has(VV) {
        return super.has(iV(this, VV))
      }
      set(VV, GV) {
        return super.set(lV(this, VV), GV)
      }
      delete(VV) {
        return super.delete(fV(this, VV))
      }
    }
    Set;

    function iV(VV, GV) {
      let {
        _intern: FV,
        _key: kV
      } = VV;
      const iV = kV(GV);
      return FV.has(iV) ? FV.get(iV) : GV
    }

    function lV(VV, GV) {
      let {
        _intern: FV,
        _key: kV
      } = VV;
      const iV = kV(GV);
      return FV.has(iV) ? FV.get(iV) : (FV.set(iV, GV), GV)
    }

    function fV(VV, GV) {
      let {
        _intern: FV,
        _key: kV
      } = VV;
      const iV = kV(GV);
      return FV.has(iV) && (GV = FV.get(iV), FV.delete(iV)), GV
    }

    function KV(VV) {
      return null !== VV && "object" === typeof VV ? VV.valueOf() : VV
    }
    var yV = FV(9272);
    const IV = Symbol("implicit");

    function dV() {
      var VV = new kV,
        GV = [],
        FV = [],
        iV = IV;

      function lV(kV) {
        let lV = VV.get(kV);
        if (void 0 === lV) {
          if (iV !== IV) return iV;
          VV.set(kV, lV = GV.push(kV) - 1)
        }
        return FV[lV % FV.length]
      }
      return lV.domain = function(FV) {
        if (!arguments.length) return GV.slice();
        GV = [], VV = new kV;
        for (const kV of FV) VV.has(kV) || VV.set(kV, GV.push(kV) - 1);
        return lV
      }, lV.range = function(VV) {
        return arguments.length ? (FV = Array.from(VV), lV) : FV.slice()
      }, lV.unknown = function(VV) {
        return arguments.length ? (iV = VV, lV) : iV
      }, lV.copy = function() {
        return dV(GV, FV).unknown(iV)
      }, yV.f.apply(lV, arguments), lV
    }
  },
  9347: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV
    });
    Array.prototype.slice;

    function kV(VV) {
      return "object" === typeof VV && "length" in VV ? VV : Array.from(VV)
    }
  },
  9227: (VV, GV, FV) => {
    function kV(VV) {
      return function() {
        return VV
      }
    }
    FV.d(GV, {
      d: () => kV
    })
  },
  9231: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => IV
    });
    const kV = Math.PI,
      iV = 2 * kV,
      lV = 1e-6,
      fV = iV - lV;

    function KV(VV) {
      this._ += VV[0];
      for (let GV = 1, FV = VV.length; GV < FV; ++GV) this._ += arguments[GV] + VV[GV]
    }
    class yV {
      constructor(VV) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == VV ? KV : function(VV) {
          let GV = Math.floor(VV);
          if (!(GV >= 0)) throw new Error(`invalid digits: ${VV}`);
          if (GV > 15) return KV;
          const FV = 10 ** GV;
          return function(VV) {
            this._ += VV[0];
            for (let GV = 1, kV = VV.length; GV < kV; ++GV) this._ += Math.round(arguments[GV] * FV) / FV + VV[GV]
          }
        }(VV)
      }
      moveTo(VV, GV) {
        this._append`M${this._x0=this._x1=+VV},${this._y0=this._y1=+GV}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(VV, GV) {
        this._append`L${this._x1=+VV},${this._y1=+GV}`
      }
      quadraticCurveTo(VV, GV, FV, kV) {
        this._append`Q${+VV},${+GV},${this._x1=+FV},${this._y1=+kV}`
      }
      bezierCurveTo(VV, GV, FV, kV, iV, lV) {
        this._append`C${+VV},${+GV},${+FV},${+kV},${this._x1=+iV},${this._y1=+lV}`
      }
      arcTo(VV, GV, FV, iV, fV) {
        if (VV = +VV, GV = +GV, FV = +FV, iV = +iV, (fV = +fV) < 0) throw new Error(`negative radius: ${fV}`);
        let KV = this._x1,
          yV = this._y1,
          IV = FV - VV,
          dV = iV - GV,
          XV = KV - VV,
          MV = yV - GV,
          LV = XV * XV + MV * MV;
        if (null === this._x1) this._append`M${this._x1=VV},${this._y1=GV}`;
        else if (LV > lV)
          if (Math.abs(MV * IV - dV * XV) > lV && fV) {
            let jV = FV - KV,
              RV = iV - yV,
              eV = IV * IV + dV * dV,
              gV = jV * jV + RV * RV,
              YV = Math.sqrt(eV),
              wV = Math.sqrt(LV),
              oV = fV * Math.tan((kV - Math.acos((eV + LV - gV) / (2 * YV * wV))) / 2),
              OV = oV / wV,
              tV = oV / YV;
            Math.abs(OV - 1) > lV && this._append`L${VV+OV*XV},${GV+OV*MV}`, this._append`A${fV},${fV},0,0,${+(MV*jV>XV*RV)},${this._x1=VV+tV*IV},${this._y1=GV+tV*dV}`
          } else this._append`L${this._x1=VV},${this._y1=GV}`;
        else;
      }
      arc(VV, GV, FV, KV, yV, IV) {
        if (VV = +VV, GV = +GV, IV = !!IV, (FV = +FV) < 0) throw new Error(`negative radius: ${FV}`);
        let dV = FV * Math.cos(KV),
          XV = FV * Math.sin(KV),
          MV = VV + dV,
          LV = GV + XV,
          jV = 1 ^ IV,
          RV = IV ? KV - yV : yV - KV;
        null === this._x1 ? this._append`M${MV},${LV}` : (Math.abs(this._x1 - MV) > lV || Math.abs(this._y1 - LV) > lV) && this._append`L${MV},${LV}`, FV && (RV < 0 && (RV = RV % iV + iV), RV > fV ? this._append`A${FV},${FV},0,1,${jV},${VV-dV},${GV-XV}A${FV},${FV},0,1,${jV},${this._x1=MV},${this._y1=LV}` : RV > lV && this._append`A${FV},${FV},0,${+(RV>=kV)},${jV},${this._x1=VV+FV*Math.cos(yV)},${this._y1=GV+FV*Math.sin(yV)}`)
      }
      rect(VV, GV, FV, kV) {
        this._append`M${this._x0=this._x1=+VV},${this._y0=this._y1=+GV}h${FV=+FV}v${+kV}h${-FV}Z`
      }
      toString() {
        return this._
      }
    }

    function IV(VV) {
      let GV = 3;
      return VV.digits = function(FV) {
        if (!arguments.length) return GV;
        if (null == FV) GV = null;
        else {
          const VV = Math.floor(FV);
          if (!(VV >= 0)) throw new RangeError(`invalid digits: ${FV}`);
          GV = VV
        }
        return VV
      }, () => new yV(GV)
    }
    yV.prototype
  },
  9074: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV
    });
    var kV = !0,
      iV = "Invariant failed";

    function lV(VV, GV) {
      if (!VV) {
        if (kV) throw new Error(iV);
        var FV = "function" === typeof GV ? GV() : GV,
          lV = FV ? "".concat(iV, ": ").concat(FV) : iV;
        throw new Error(lV)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);