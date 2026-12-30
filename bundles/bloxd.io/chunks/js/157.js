/*! For license information please see 1snwdh.157.21d74aaf.chunk.js.LICENSE.txt */
export const id = 157;
export const ids = [157];
export const modules = {
  10011: function(DD, ED, aD) {
    var cD;
    ! function() {
      var mD, kD = 1e9,
        TD = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        vD = !0,
        nD = "[DecimalError] ",
        sD = nD + "Invalid argument: ",
        ID = nD + "Exponent out of range: ",
        uD = Math.floor,
        yD = Math.pow,
        SD = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        CD = 1e7,
        FD = 9007199254740991,
        jD = uD(1286742750677284.5),
        VD = {};

      function eD(DD, ED) {
        var aD, cD, mD, kD, TD, nD, sD, ID, uD = DD.constructor,
          yD = uD.precision;
        if (!DD.s || !ED.s) return ED.s || (ED = new uD(DD)), vD ? KD(ED, yD) : ED;
        if (sD = DD.d, ID = ED.d, TD = DD.e, mD = ED.e, sD = sD.slice(), kD = TD - mD) {
          for (kD < 0 ? (cD = sD, kD = -kD, nD = ID.length) : (cD = ID, mD = TD, nD = sD.length), kD > (nD = (TD = Math.ceil(yD / 7)) > nD ? TD + 1 : nD + 1) && (kD = nD, cD.length = 1), cD.reverse(); kD--;) cD.push(0);
          cD.reverse()
        }
        for ((nD = sD.length) - (kD = ID.length) < 0 && (kD = nD, cD = ID, ID = sD, sD = cD), aD = 0; kD;) aD = (sD[--kD] = sD[kD] + ID[kD] + aD) / CD | 0, sD[kD] %= CD;
        for (aD && (sD.unshift(aD), ++mD), nD = sD.length; 0 == sD[--nD];) sD.pop();
        return ED.d = sD, ED.e = mD, vD ? KD(ED, yD) : ED
      }

      function bD(DD, ED, aD) {
        if (DD !== ~~DD || DD < ED || DD > aD) throw Error(sD + DD)
      }

      function WD(DD) {
        var ED, aD, cD, mD = DD.length - 1,
          kD = "",
          TD = DD[0];
        if (mD > 0) {
          for (kD += TD, ED = 1; ED < mD; ED++)(aD = 7 - (cD = DD[ED] + "").length) && (kD += ND(aD)), kD += cD;
          (aD = 7 - (cD = (TD = DD[ED]) + "").length) && (kD += ND(aD))
        } else if (0 === TD) return "0";
        for (; TD % 10 === 0;) TD /= 10;
        return kD + TD
      }
      VD.absoluteValue = VD.abs = function() {
        var DD = new this.constructor(this);
        return DD.s && (DD.s = 1), DD
      }, VD.comparedTo = VD.cmp = function(DD) {
        var ED, aD, cD, mD, kD = this;
        if (DD = new kD.constructor(DD), kD.s !== DD.s) return kD.s || -DD.s;
        if (kD.e !== DD.e) return kD.e > DD.e ^ kD.s < 0 ? 1 : -1;
        for (ED = 0, aD = (cD = kD.d.length) < (mD = DD.d.length) ? cD : mD; ED < aD; ++ED)
          if (kD.d[ED] !== DD.d[ED]) return kD.d[ED] > DD.d[ED] ^ kD.s < 0 ? 1 : -1;
        return cD === mD ? 0 : cD > mD ^ kD.s < 0 ? 1 : -1
      }, VD.decimalPlaces = VD.dp = function() {
        var DD = this,
          ED = DD.d.length - 1,
          aD = 7 * (ED - DD.e);
        if (ED = DD.d[ED])
          for (; ED % 10 == 0; ED /= 10) aD--;
        return aD < 0 ? 0 : aD
      }, VD.dividedBy = VD.div = function(DD) {
        return wD(this, new this.constructor(DD))
      }, VD.dividedToIntegerBy = VD.idiv = function(DD) {
        var ED = this.constructor;
        return KD(wD(this, new ED(DD), 0, 1), ED.precision)
      }, VD.equals = VD.eq = function(DD) {
        return !this.cmp(DD)
      }, VD.exponent = function() {
        return AD(this)
      }, VD.greaterThan = VD.gt = function(DD) {
        return this.cmp(DD) > 0
      }, VD.greaterThanOrEqualTo = VD.gte = function(DD) {
        return this.cmp(DD) >= 0
      }, VD.isInteger = VD.isint = function() {
        return this.e > this.d.length - 2
      }, VD.isNegative = VD.isneg = function() {
        return this.s < 0
      }, VD.isPositive = VD.ispos = function() {
        return this.s > 0
      }, VD.isZero = function() {
        return 0 === this.s
      }, VD.lessThan = VD.lt = function(DD) {
        return this.cmp(DD) < 0
      }, VD.lessThanOrEqualTo = VD.lte = function(DD) {
        return this.cmp(DD) < 1
      }, VD.logarithm = VD.log = function(DD) {
        var ED, aD = this,
          cD = aD.constructor,
          kD = cD.precision,
          TD = kD + 5;
        if (void 0 === DD) DD = new cD(10);
        else if ((DD = new cD(DD)).s < 1 || DD.eq(mD)) throw Error(nD + "NaN");
        if (aD.s < 1) throw Error(nD + (aD.s ? "NaN" : "-Infinity"));
        return aD.eq(mD) ? new cD(0) : (vD = !1, ED = wD(GD(aD, TD), GD(DD, TD), TD), vD = !0, KD(ED, kD))
      }, VD.minus = VD.sub = function(DD) {
        var ED = this;
        return DD = new ED.constructor(DD), ED.s == DD.s ? HD(ED, DD) : eD(ED, (DD.s = -DD.s, DD))
      }, VD.modulo = VD.mod = function(DD) {
        var ED, aD = this,
          cD = aD.constructor,
          mD = cD.precision;
        if (!(DD = new cD(DD)).s) throw Error(nD + "NaN");
        return aD.s ? (vD = !1, ED = wD(aD, DD, 0, 1).times(DD), vD = !0, aD.minus(ED)) : KD(new cD(aD), mD)
      }, VD.naturalExponential = VD.exp = function() {
        return MD(this)
      }, VD.naturalLogarithm = VD.ln = function() {
        return GD(this)
      }, VD.negated = VD.neg = function() {
        var DD = new this.constructor(this);
        return DD.s = -DD.s || 0, DD
      }, VD.plus = VD.add = function(DD) {
        var ED = this;
        return DD = new ED.constructor(DD), ED.s == DD.s ? eD(ED, DD) : HD(ED, (DD.s = -DD.s, DD))
      }, VD.precision = VD.sd = function(DD) {
        var ED, aD, cD, mD = this;
        if (void 0 !== DD && DD !== !!DD && 1 !== DD && 0 !== DD) throw Error(sD + DD);
        if (ED = AD(mD) + 1, aD = 7 * (cD = mD.d.length - 1) + 1, cD = mD.d[cD]) {
          for (; cD % 10 == 0; cD /= 10) aD--;
          for (cD = mD.d[0]; cD >= 10; cD /= 10) aD++
        }
        return DD && ED > aD ? ED : aD
      }, VD.squareRoot = VD.sqrt = function() {
        var DD, ED, aD, cD, mD, kD, TD, sD = this,
          ID = sD.constructor;
        if (sD.s < 1) {
          if (!sD.s) return new ID(0);
          throw Error(nD + "NaN")
        }
        for (DD = AD(sD), vD = !1, 0 == (mD = Math.sqrt(+sD)) || mD == 1 / 0 ? (((ED = WD(sD.d)).length + DD) % 2 == 0 && (ED += "0"), mD = Math.sqrt(ED), DD = uD((DD + 1) / 2) - (DD < 0 || DD % 2), cD = new ID(ED = mD == 1 / 0 ? "1e" + DD : (ED = mD.toExponential()).slice(0, ED.indexOf("e") + 1) + DD)) : cD = new ID(mD.toString()), mD = TD = (aD = ID.precision) + 3;;)
          if (cD = (kD = cD).plus(wD(sD, kD, TD + 2)).times(.5), WD(kD.d).slice(0, TD) === (ED = WD(cD.d)).slice(0, TD)) {
            if (ED = ED.slice(TD - 3, TD + 1), mD == TD && "4999" == ED) {
              if (KD(kD, aD + 1, 0), kD.times(kD).eq(sD)) {
                cD = kD;
                break
              }
            } else if ("9999" != ED) break;
            TD += 4
          } return vD = !0, KD(cD, aD)
      }, VD.times = VD.mul = function(DD) {
        var ED, aD, cD, mD, kD, TD, nD, sD, ID, uD = this,
          yD = uD.constructor,
          SD = uD.d,
          FD = (DD = new yD(DD)).d;
        if (!uD.s || !DD.s) return new yD(0);
        for (DD.s *= uD.s, aD = uD.e + DD.e, (sD = SD.length) < (ID = FD.length) && (kD = SD, SD = FD, FD = kD, TD = sD, sD = ID, ID = TD), kD = [], cD = TD = sD + ID; cD--;) kD.push(0);
        for (cD = ID; --cD >= 0;) {
          for (ED = 0, mD = sD + cD; mD > cD;) nD = kD[mD] + FD[cD] * SD[mD - cD - 1] + ED, kD[mD--] = nD % CD | 0, ED = nD / CD | 0;
          kD[mD] = (kD[mD] + ED) % CD | 0
        }
        for (; !kD[--TD];) kD.pop();
        return ED ? ++aD : kD.shift(), DD.d = kD, DD.e = aD, vD ? KD(DD, yD.precision) : DD
      }, VD.toDecimalPlaces = VD.todp = function(DD, ED) {
        var aD = this,
          cD = aD.constructor;
        return aD = new cD(aD), void 0 === DD ? aD : (bD(DD, 0, kD), void 0 === ED ? ED = cD.rounding : bD(ED, 0, 8), KD(aD, DD + AD(aD) + 1, ED))
      }, VD.toExponential = function(DD, ED) {
        var aD, cD = this,
          mD = cD.constructor;
        return void 0 === DD ? aD = QD(cD, !0) : (bD(DD, 0, kD), void 0 === ED ? ED = mD.rounding : bD(ED, 0, 8), aD = QD(cD = KD(new mD(cD), DD + 1, ED), !0, DD + 1)), aD
      }, VD.toFixed = function(DD, ED) {
        var aD, cD, mD = this,
          TD = mD.constructor;
        return void 0 === DD ? QD(mD) : (bD(DD, 0, kD), void 0 === ED ? ED = TD.rounding : bD(ED, 0, 8), aD = QD((cD = KD(new TD(mD), DD + AD(mD) + 1, ED)).abs(), !1, DD + AD(cD) + 1), mD.isneg() && !mD.isZero() ? "-" + aD : aD)
      }, VD.toInteger = VD.toint = function() {
        var DD = this,
          ED = DD.constructor;
        return KD(new ED(DD), AD(DD) + 1, ED.rounding)
      }, VD.toNumber = function() {
        return +this
      }, VD.toPower = VD.pow = function(DD) {
        var ED, aD, cD, kD, TD, sD, ID = this,
          yD = ID.constructor,
          SD = +(DD = new yD(DD));
        if (!DD.s) return new yD(mD);
        if (!(ID = new yD(ID)).s) {
          if (DD.s < 1) throw Error(nD + "Infinity");
          return ID
        }
        if (ID.eq(mD)) return ID;
        if (cD = yD.precision, DD.eq(mD)) return KD(ID, cD);
        if (sD = (ED = DD.e) >= (aD = DD.d.length - 1), TD = ID.s, sD) {
          if ((aD = SD < 0 ? -SD : SD) <= FD) {
            for (kD = new yD(mD), ED = Math.ceil(cD / 7 + 4), vD = !1; aD % 2 && rD((kD = kD.times(ID)).d, ED), 0 !== (aD = uD(aD / 2));) rD((ID = ID.times(ID)).d, ED);
            return vD = !0, DD.s < 0 ? new yD(mD).div(kD) : KD(kD, cD)
          }
        } else if (TD < 0) throw Error(nD + "NaN");
        return TD = TD < 0 && 1 & DD.d[Math.max(ED, aD)] ? -1 : 1, ID.s = 1, vD = !1, kD = DD.times(GD(ID, cD + 12)), vD = !0, (kD = MD(kD)).s = TD, kD
      }, VD.toPrecision = function(DD, ED) {
        var aD, cD, mD = this,
          TD = mD.constructor;
        return void 0 === DD ? cD = QD(mD, (aD = AD(mD)) <= TD.toExpNeg || aD >= TD.toExpPos) : (bD(DD, 1, kD), void 0 === ED ? ED = TD.rounding : bD(ED, 0, 8), cD = QD(mD = KD(new TD(mD), DD, ED), DD <= (aD = AD(mD)) || aD <= TD.toExpNeg, DD)), cD
      }, VD.toSignificantDigits = VD.tosd = function(DD, ED) {
        var aD = this.constructor;
        return void 0 === DD ? (DD = aD.precision, ED = aD.rounding) : (bD(DD, 1, kD), void 0 === ED ? ED = aD.rounding : bD(ED, 0, 8)), KD(new aD(this), DD, ED)
      }, VD.toString = VD.valueOf = VD.val = VD.toJSON = function() {
        var DD = this,
          ED = AD(DD),
          aD = DD.constructor;
        return QD(DD, ED <= aD.toExpNeg || ED >= aD.toExpPos)
      };
      var wD = function() {
        function DD(DD, ED) {
          var aD, cD = 0,
            mD = DD.length;
          for (DD = DD.slice(); mD--;) aD = DD[mD] * ED + cD, DD[mD] = aD % CD | 0, cD = aD / CD | 0;
          return cD && DD.unshift(cD), DD
        }

        function ED(DD, ED, aD, cD) {
          var mD, kD;
          if (aD != cD) kD = aD > cD ? 1 : -1;
          else
            for (mD = kD = 0; mD < aD; mD++)
              if (DD[mD] != ED[mD]) {
                kD = DD[mD] > ED[mD] ? 1 : -1;
                break
              } return kD
        }

        function aD(DD, ED, aD) {
          for (var cD = 0; aD--;) DD[aD] -= cD, cD = DD[aD] < ED[aD] ? 1 : 0, DD[aD] = cD * CD + DD[aD] - ED[aD];
          for (; !DD[0] && DD.length > 1;) DD.shift()
        }
        return function(cD, mD, kD, TD) {
          var vD, sD, ID, uD, yD, SD, FD, jD, VD, eD, bD, WD, wD, MD, PD, ND, GD, tD, HD = cD.constructor,
            QD = cD.s == mD.s ? 1 : -1,
            rD = cD.d,
            qD = mD.d;
          if (!cD.s) return new HD(cD);
          if (!mD.s) throw Error(nD + "Division by zero");
          for (sD = cD.e - mD.e, GD = qD.length, PD = rD.length, jD = (FD = new HD(QD)).d = [], ID = 0; qD[ID] == (rD[ID] || 0);) ++ID;
          if (qD[ID] > (rD[ID] || 0) && --sD, (WD = null == kD ? kD = HD.precision : TD ? kD + (AD(cD) - AD(mD)) + 1 : kD) < 0) return new HD(0);
          if (WD = WD / 7 + 2 | 0, ID = 0, 1 == GD)
            for (uD = 0, qD = qD[0], WD++;
              (ID < PD || uD) && WD--; ID++) wD = uD * CD + (rD[ID] || 0), jD[ID] = wD / qD | 0, uD = wD % qD | 0;
          else {
            for ((uD = CD / (qD[0] + 1) | 0) > 1 && (qD = DD(qD, uD), rD = DD(rD, uD), GD = qD.length, PD = rD.length), MD = GD, eD = (VD = rD.slice(0, GD)).length; eD < GD;) VD[eD++] = 0;
            (tD = qD.slice()).unshift(0), ND = qD[0], qD[1] >= CD / 2 && ++ND;
            do {
              uD = 0, (vD = ED(qD, VD, GD, eD)) < 0 ? (bD = VD[0], GD != eD && (bD = bD * CD + (VD[1] || 0)), (uD = bD / ND | 0) > 1 ? (uD >= CD && (uD = CD - 1), 1 == (vD = ED(yD = DD(qD, uD), VD, SD = yD.length, eD = VD.length)) && (uD--, aD(yD, GD < SD ? tD : qD, SD))) : (0 == uD && (vD = uD = 1), yD = qD.slice()), (SD = yD.length) < eD && yD.unshift(0), aD(VD, yD, eD), -1 == vD && (vD = ED(qD, VD, GD, eD = VD.length)) < 1 && (uD++, aD(VD, GD < eD ? tD : qD, eD)), eD = VD.length) : 0 === vD && (uD++, VD = [0]), jD[ID++] = uD, vD && VD[0] ? VD[eD++] = rD[MD] || 0 : (VD = [rD[MD]], eD = 1)
            } while ((MD++ < PD || void 0 !== VD[0]) && WD--)
          }
          return jD[0] || jD.shift(), FD.e = sD, KD(FD, TD ? kD + AD(FD) + 1 : kD)
        }
      }();

      function MD(DD, ED) {
        var aD, cD, kD, TD, nD, sD = 0,
          uD = 0,
          SD = DD.constructor,
          CD = SD.precision;
        if (AD(DD) > 16) throw Error(ID + AD(DD));
        if (!DD.s) return new SD(mD);
        for (null == ED ? (vD = !1, nD = CD) : nD = ED, TD = new SD(.03125); DD.abs().gte(.1);) DD = DD.times(TD), uD += 5;
        for (nD += Math.log(yD(2, uD)) / Math.LN10 * 2 + 5 | 0, aD = cD = kD = new SD(mD), SD.precision = nD;;) {
          if (cD = KD(cD.times(DD), nD), aD = aD.times(++sD), WD((TD = kD.plus(wD(cD, aD, nD))).d).slice(0, nD) === WD(kD.d).slice(0, nD)) {
            for (; uD--;) kD = KD(kD.times(kD), nD);
            return SD.precision = CD, null == ED ? (vD = !0, KD(kD, CD)) : kD
          }
          kD = TD
        }
      }

      function AD(DD) {
        for (var ED = 7 * DD.e, aD = DD.d[0]; aD >= 10; aD /= 10) ED++;
        return ED
      }

      function PD(DD, ED, aD) {
        if (ED > DD.LN10.sd()) throw vD = !0, aD && (DD.precision = aD), Error(nD + "LN10 precision limit exceeded");
        return KD(new DD(DD.LN10), ED)
      }

      function ND(DD) {
        for (var ED = ""; DD--;) ED += "0";
        return ED
      }

      function GD(DD, ED) {
        var aD, cD, kD, TD, sD, ID, uD, yD, SD, CD = 1,
          FD = DD,
          jD = FD.d,
          VD = FD.constructor,
          eD = VD.precision;
        if (FD.s < 1) throw Error(nD + (FD.s ? "NaN" : "-Infinity"));
        if (FD.eq(mD)) return new VD(0);
        if (null == ED ? (vD = !1, yD = eD) : yD = ED, FD.eq(10)) return null == ED && (vD = !0), PD(VD, yD);
        if (yD += 10, VD.precision = yD, cD = (aD = WD(jD)).charAt(0), TD = AD(FD), !(Math.abs(TD) < 15e14)) return uD = PD(VD, yD + 2, eD).times(TD + ""), FD = GD(new VD(cD + "." + aD.slice(1)), yD - 10).plus(uD), VD.precision = eD, null == ED ? (vD = !0, KD(FD, eD)) : FD;
        for (; cD < 7 && 1 != cD || 1 == cD && aD.charAt(1) > 3;) cD = (aD = WD((FD = FD.times(DD)).d)).charAt(0), CD++;
        for (TD = AD(FD), cD > 1 ? (FD = new VD("0." + aD), TD++) : FD = new VD(cD + "." + aD.slice(1)), ID = sD = FD = wD(FD.minus(mD), FD.plus(mD), yD), SD = KD(FD.times(FD), yD), kD = 3;;) {
          if (sD = KD(sD.times(SD), yD), WD((uD = ID.plus(wD(sD, new VD(kD), yD))).d).slice(0, yD) === WD(ID.d).slice(0, yD)) return ID = ID.times(2), 0 !== TD && (ID = ID.plus(PD(VD, yD + 2, eD).times(TD + ""))), ID = wD(ID, new VD(CD), yD), VD.precision = eD, null == ED ? (vD = !0, KD(ID, eD)) : ID;
          ID = uD, kD += 2
        }
      }

      function tD(DD, ED) {
        var aD, cD, mD;
        for ((aD = ED.indexOf(".")) > -1 && (ED = ED.replace(".", "")), (cD = ED.search(/e/i)) > 0 ? (aD < 0 && (aD = cD), aD += +ED.slice(cD + 1), ED = ED.substring(0, cD)) : aD < 0 && (aD = ED.length), cD = 0; 48 === ED.charCodeAt(cD);) ++cD;
        for (mD = ED.length; 48 === ED.charCodeAt(mD - 1);) --mD;
        if (ED = ED.slice(cD, mD)) {
          if (mD -= cD, aD = aD - cD - 1, DD.e = uD(aD / 7), DD.d = [], cD = (aD + 1) % 7, aD < 0 && (cD += 7), cD < mD) {
            for (cD && DD.d.push(+ED.slice(0, cD)), mD -= 7; cD < mD;) DD.d.push(+ED.slice(cD, cD += 7));
            cD = 7 - (ED = ED.slice(cD)).length
          } else cD -= mD;
          for (; cD--;) ED += "0";
          if (DD.d.push(+ED), vD && (DD.e > jD || DD.e < -jD)) throw Error(ID + aD)
        } else DD.s = 0, DD.e = 0, DD.d = [0];
        return DD
      }

      function KD(DD, ED, aD) {
        var cD, mD, kD, TD, nD, sD, SD, FD, VD = DD.d;
        for (TD = 1, kD = VD[0]; kD >= 10; kD /= 10) TD++;
        if ((cD = ED - TD) < 0) cD += 7, mD = ED, SD = VD[FD = 0];
        else {
          if ((FD = Math.ceil((cD + 1) / 7)) >= (kD = VD.length)) return DD;
          for (SD = kD = VD[FD], TD = 1; kD >= 10; kD /= 10) TD++;
          mD = (cD %= 7) - 7 + TD
        }
        if (void 0 !== aD && (nD = SD / (kD = yD(10, TD - mD - 1)) % 10 | 0, sD = ED < 0 || void 0 !== VD[FD + 1] || SD % kD, sD = aD < 4 ? (nD || sD) && (0 == aD || aD == (DD.s < 0 ? 3 : 2)) : nD > 5 || 5 == nD && (4 == aD || sD || 6 == aD && (cD > 0 ? mD > 0 ? SD / yD(10, TD - mD) : 0 : VD[FD - 1]) % 10 & 1 || aD == (DD.s < 0 ? 8 : 7))), ED < 1 || !VD[0]) return sD ? (kD = AD(DD), VD.length = 1, ED = ED - kD - 1, VD[0] = yD(10, (7 - ED % 7) % 7), DD.e = uD(-ED / 7) || 0) : (VD.length = 1, VD[0] = DD.e = DD.s = 0), DD;
        if (0 == cD ? (VD.length = FD, kD = 1, FD--) : (VD.length = FD + 1, kD = yD(10, 7 - cD), VD[FD] = mD > 0 ? (SD / yD(10, TD - mD) % yD(10, mD) | 0) * kD : 0), sD)
          for (;;) {
            if (0 == FD) {
              (VD[0] += kD) == CD && (VD[0] = 1, ++DD.e);
              break
            }
            if (VD[FD] += kD, VD[FD] != CD) break;
            VD[FD--] = 0, kD = 1
          }
        for (cD = VD.length; 0 === VD[--cD];) VD.pop();
        if (vD && (DD.e > jD || DD.e < -jD)) throw Error(ID + AD(DD));
        return DD
      }

      function HD(DD, ED) {
        var aD, cD, mD, kD, TD, nD, sD, ID, uD, yD, SD = DD.constructor,
          FD = SD.precision;
        if (!DD.s || !ED.s) return ED.s ? ED.s = -ED.s : ED = new SD(DD), vD ? KD(ED, FD) : ED;
        if (sD = DD.d, yD = ED.d, cD = ED.e, ID = DD.e, sD = sD.slice(), TD = ID - cD) {
          for ((uD = TD < 0) ? (aD = sD, TD = -TD, nD = yD.length) : (aD = yD, cD = ID, nD = sD.length), TD > (mD = Math.max(Math.ceil(FD / 7), nD) + 2) && (TD = mD, aD.length = 1), aD.reverse(), mD = TD; mD--;) aD.push(0);
          aD.reverse()
        } else {
          for ((uD = (mD = sD.length) < (nD = yD.length)) && (nD = mD), mD = 0; mD < nD; mD++)
            if (sD[mD] != yD[mD]) {
              uD = sD[mD] < yD[mD];
              break
            } TD = 0
        }
        for (uD && (aD = sD, sD = yD, yD = aD, ED.s = -ED.s), nD = sD.length, mD = yD.length - nD; mD > 0; --mD) sD[nD++] = 0;
        for (mD = yD.length; mD > TD;) {
          if (sD[--mD] < yD[mD]) {
            for (kD = mD; kD && 0 === sD[--kD];) sD[kD] = CD - 1;
            --sD[kD], sD[mD] += CD
          }
          sD[mD] -= yD[mD]
        }
        for (; 0 === sD[--nD];) sD.pop();
        for (; 0 === sD[0]; sD.shift()) --cD;
        return sD[0] ? (ED.d = sD, ED.e = cD, vD ? KD(ED, FD) : ED) : new SD(0)
      }

      function QD(DD, ED, aD) {
        var cD, mD = AD(DD),
          kD = WD(DD.d),
          TD = kD.length;
        return ED ? (aD && (cD = aD - TD) > 0 ? kD = kD.charAt(0) + "." + kD.slice(1) + ND(cD) : TD > 1 && (kD = kD.charAt(0) + "." + kD.slice(1)), kD = kD + (mD < 0 ? "e" : "e+") + mD) : mD < 0 ? (kD = "0." + ND(-mD - 1) + kD, aD && (cD = aD - TD) > 0 && (kD += ND(cD))) : mD >= TD ? (kD += ND(mD + 1 - TD), aD && (cD = aD - mD - 1) > 0 && (kD = kD + "." + ND(cD))) : ((cD = mD + 1) < TD && (kD = kD.slice(0, cD) + "." + kD.slice(cD)), aD && (cD = aD - TD) > 0 && (mD + 1 === TD && (kD += "."), kD += ND(cD))), DD.s < 0 ? "-" + kD : kD
      }

      function rD(DD, ED) {
        if (DD.length > ED) return DD.length = ED, !0
      }

      function qD(DD) {
        if (!DD || "object" !== typeof DD) throw Error(nD + "Object expected");
        var ED, aD, cD, mD = ["precision", 1, kD, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (ED = 0; ED < mD.length; ED += 3)
          if (void 0 !== (cD = DD[aD = mD[ED]])) {
            if (!(uD(cD) === cD && cD >= mD[ED + 1] && cD <= mD[ED + 2])) throw Error(sD + aD + ": " + cD);
            this[aD] = cD
          } if (void 0 !== (cD = DD[aD = "LN10"])) {
          if (cD != Math.LN10) throw Error(sD + aD + ": " + cD);
          this[aD] = new this(cD)
        }
        return this
      }
      TD = function DD(ED) {
        var aD, cD, mD;

        function kD(DD) {
          var ED = this;
          if (!(ED instanceof kD)) return new kD(DD);
          if (ED.constructor = kD, DD instanceof kD) return ED.s = DD.s, ED.e = DD.e, void(ED.d = (DD = DD.d) ? DD.slice() : DD);
          if ("number" === typeof DD) {
            if (0 * DD !== 0) throw Error(sD + DD);
            if (DD > 0) ED.s = 1;
            else {
              if (!(DD < 0)) return ED.s = 0, ED.e = 0, void(ED.d = [0]);
              DD = -DD, ED.s = -1
            }
            return DD === ~~DD && DD < 1e7 ? (ED.e = 0, void(ED.d = [DD])) : tD(ED, DD.toString())
          }
          if ("string" !== typeof DD) throw Error(sD + DD);
          if (45 === DD.charCodeAt(0) ? (DD = DD.slice(1), ED.s = -1) : ED.s = 1, !SD.test(DD)) throw Error(sD + DD);
          tD(ED, DD)
        }
        if (kD.prototype = VD, kD.ROUND_UP = 0, kD.ROUND_DOWN = 1, kD.ROUND_CEIL = 2, kD.ROUND_FLOOR = 3, kD.ROUND_HALF_UP = 4, kD.ROUND_HALF_DOWN = 5, kD.ROUND_HALF_EVEN = 6, kD.ROUND_HALF_CEIL = 7, kD.ROUND_HALF_FLOOR = 8, kD.clone = DD, kD.config = kD.set = qD, void 0 === ED && (ED = {}), ED)
          for (mD = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], aD = 0; aD < mD.length;) ED.hasOwnProperty(cD = mD[aD++]) || (ED[cD] = this[cD]);
        return kD.config(ED), kD
      }(TD), TD.default = TD.Decimal = TD, mD = new TD(1), void 0 === (cD = function() {
        return TD
      }.call(ED, aD, ED, DD)) || (DD.exports = cD)
    }()
  },
  9590: (DD, ED, aD) => {
    var cD = aD(9080)(aD(8904), "DataView");
    DD.exports = cD
  },
  9061: (DD, ED, aD) => {
    var cD = aD(9069),
      mD = aD(9117),
      kD = aD(9124),
      TD = aD(9129),
      vD = aD(9134);

    function nD(DD) {
      var ED = -1,
        aD = null == DD ? 0 : DD.length;
      for (this.clear(); ++ED < aD;) {
        var cD = DD[ED];
        this.set(cD[0], cD[1])
      }
    }
    nD.prototype.clear = cD, nD.prototype.delete = mD, nD.prototype.get = kD, nD.prototype.has = TD, nD.prototype.set = vD, DD.exports = nD
  },
  9143: (DD, ED, aD) => {
    var cD = aD(9148),
      mD = aD(9156),
      kD = aD(9170),
      TD = aD(9175),
      vD = aD(9183);

    function nD(DD) {
      var ED = -1,
        aD = null == DD ? 0 : DD.length;
      for (this.clear(); ++ED < aD;) {
        var cD = DD[ED];
        this.set(cD[0], cD[1])
      }
    }
    nD.prototype.clear = cD, nD.prototype.delete = mD, nD.prototype.get = kD, nD.prototype.has = TD, nD.prototype.set = vD, DD.exports = nD
  },
  9186: (DD, ED, aD) => {
    var cD = aD(9080)(aD(8904), "Map");
    DD.exports = cD
  },
  9047: (DD, ED, aD) => {
    var cD = aD(9054),
      mD = aD(9192),
      kD = aD(9209),
      TD = aD(9217),
      vD = aD(9220);

    function nD(DD) {
      var ED = -1,
        aD = null == DD ? 0 : DD.length;
      for (this.clear(); ++ED < aD;) {
        var cD = DD[ED];
        this.set(cD[0], cD[1])
      }
    }
    nD.prototype.clear = cD, nD.prototype.delete = mD, nD.prototype.get = kD, nD.prototype.has = TD, nD.prototype.set = vD, DD.exports = nD
  },
  9595: (DD, ED, aD) => {
    var cD = aD(9080)(aD(8904), "Promise");
    DD.exports = cD
  },
  9602: (DD, ED, aD) => {
    var cD = aD(9080)(aD(8904), "Set");
    DD.exports = cD
  },
  9438: (DD, ED, aD) => {
    var cD = aD(9047),
      mD = aD(9440),
      kD = aD(9445);

    function TD(DD) {
      var ED = -1,
        aD = null == DD ? 0 : DD.length;
      for (this.__data__ = new cD; ++ED < aD;) this.add(DD[ED])
    }
    TD.prototype.add = TD.prototype.push = mD, TD.prototype.has = kD, DD.exports = TD
  },
  9391: (DD, ED, aD) => {
    var cD = aD(9143),
      mD = aD(9399),
      kD = aD(9406),
      TD = aD(9409),
      vD = aD(9418),
      nD = aD(9427);

    function sD(DD) {
      var ED = this.__data__ = new cD(DD);
      this.size = ED.size
    }
    sD.prototype.clear = mD, sD.prototype.delete = kD, sD.prototype.get = TD, sD.prototype.has = vD, sD.prototype.set = nD, DD.exports = sD
  },
  8949: (DD, ED, aD) => {
    var cD = aD(8904).Symbol;
    DD.exports = cD
  },
  9467: (DD, ED, aD) => {
    var cD = aD(8904).Uint8Array;
    DD.exports = cD
  },
  9609: (DD, ED, aD) => {
    var cD = aD(9080)(aD(8904), "WeakMap");
    DD.exports = cD
  },
  9728: DD => {
    DD.exports = function(DD, ED, aD) {
      switch (aD.length) {
        case 0:
          return DD.call(ED);
        case 1:
          return DD.call(ED, aD[0]);
        case 2:
          return DD.call(ED, aD[0], aD[1]);
        case 3:
          return DD.call(ED, aD[0], aD[1], aD[2])
      }
      return DD.apply(ED, aD)
    }
  },
  10072: DD => {
    DD.exports = function(DD, ED) {
      for (var aD = -1, cD = null == DD ? 0 : DD.length; ++aD < cD;)
        if (!ED(DD[aD], aD, DD)) return !1;
      return !0
    }
  },
  9508: DD => {
    DD.exports = function(DD, ED) {
      for (var aD = -1, cD = null == DD ? 0 : DD.length, mD = 0, kD = []; ++aD < cD;) {
        var TD = DD[aD];
        ED(TD, aD, DD) && (kD[mD++] = TD)
      }
      return kD
    }
  },
  9799: (DD, ED, aD) => {
    var cD = aD(9806);
    DD.exports = function(DD, ED) {
      return !!(null == DD ? 0 : DD.length) && cD(DD, ED, 0) > -1
    }
  },
  9822: DD => {
    DD.exports = function(DD, ED, aD) {
      for (var cD = -1, mD = null == DD ? 0 : DD.length; ++cD < mD;)
        if (aD(ED, DD[cD])) return !0;
      return !1
    }
  },
  9524: (DD, ED, aD) => {
    var cD = aD(9532),
      mD = aD(9360),
      kD = aD(8976),
      TD = aD(9534),
      vD = aD(9325),
      nD = aD(9544),
      sD = Object.prototype.hasOwnProperty;
    DD.exports = function(DD, ED) {
      var aD = kD(DD),
        ID = !aD && mD(DD),
        uD = !aD && !ID && TD(DD),
        yD = !aD && !ID && !uD && nD(DD),
        SD = aD || ID || uD || yD,
        CD = SD ? cD(DD.length, String) : [],
        FD = CD.length;
      for (var jD in DD) !ED && !sD.call(DD, jD) || SD && ("length" == jD || uD && ("offset" == jD || "parent" == jD) || yD && ("buffer" == jD || "byteLength" == jD || "byteOffset" == jD) || vD(jD, FD)) || CD.push(jD);
      return CD
    }
  },
  9232: DD => {
    DD.exports = function(DD, ED) {
      for (var aD = -1, cD = null == DD ? 0 : DD.length, mD = Array(cD); ++aD < cD;) mD[aD] = ED(DD[aD], aD, DD);
      return mD
    }
  },
  9351: DD => {
    DD.exports = function(DD, ED) {
      for (var aD = -1, cD = ED.length, mD = DD.length; ++aD < cD;) DD[mD + aD] = ED[aD];
      return DD
    }
  },
  9452: DD => {
    DD.exports = function(DD, ED) {
      for (var aD = -1, cD = null == DD ? 0 : DD.length; ++aD < cD;)
        if (ED(DD[aD], aD, DD)) return !0;
      return !1
    }
  },
  9883: DD => {
    DD.exports = function(DD) {
      return DD.split("")
    }
  },
  9158: (DD, ED, aD) => {
    var cD = aD(9165);
    DD.exports = function(DD, ED) {
      for (var aD = DD.length; aD--;)
        if (cD(DD[aD][0], ED)) return aD;
      return -1
    }
  },
  10061: (DD, ED, aD) => {
    var cD = aD(9748);
    DD.exports = function(DD, ED, aD) {
      "__proto__" == ED && cD ? cD(DD, ED, {
        configurable: !0,
        enumerable: !0,
        value: aD,
        writable: !0
      }) : DD[ED] = aD
    }
  },
  9686: (DD, ED, aD) => {
    var cD = aD(9690),
      mD = aD(9702)(cD);
    DD.exports = mD
  },
  10078: (DD, ED, aD) => {
    var cD = aD(9686);
    DD.exports = function(DD, ED) {
      var aD = !0;
      return cD(DD, (function(DD, cD, mD) {
        return aD = !!ED(DD, cD, mD)
      })), aD
    }
  },
  9969: (DD, ED, aD) => {
    var cD = aD(8936);
    DD.exports = function(DD, ED, aD) {
      for (var mD = -1, kD = DD.length; ++mD < kD;) {
        var TD = DD[mD],
          vD = ED(TD);
        if (null != vD && (void 0 === nD ? vD === vD && !cD(vD) : aD(vD, nD))) var nD = vD,
          sD = TD
      }
      return sD
    }
  },
  9812: DD => {
    DD.exports = function(DD, ED, aD, cD) {
      for (var mD = DD.length, kD = aD + (cD ? 1 : -1); cD ? kD-- : ++kD < mD;)
        if (ED(DD[kD], kD, DD)) return kD;
      return -1
    }
  },
  9344: (DD, ED, aD) => {
    var cD = aD(9351),
      mD = aD(9357);
    DD.exports = function DD(ED, aD, kD, TD, vD) {
      var nD = -1,
        sD = ED.length;
      for (kD || (kD = mD), vD || (vD = []); ++nD < sD;) {
        var ID = ED[nD];
        aD > 0 && kD(ID) ? aD > 1 ? DD(ID, aD - 1, kD, TD, vD) : cD(vD, ID) : TD || (vD[vD.length] = ID)
      }
      return vD
    }
  },
  9695: (DD, ED, aD) => {
    var cD = aD(9700)();
    DD.exports = cD
  },
  9690: (DD, ED, aD) => {
    var cD = aD(9695),
      mD = aD(9522);
    DD.exports = function(DD, ED) {
      return DD && cD(DD, ED, mD)
    }
  },
  9009: (DD, ED, aD) => {
    var cD = aD(9015),
      mD = aD(9239);
    DD.exports = function(DD, ED) {
      for (var aD = 0, kD = (ED = cD(ED, DD)).length; null != DD && aD < kD;) DD = DD[mD(ED[aD++])];
      return aD && aD == kD ? DD : void 0
    }
  },
  9498: (DD, ED, aD) => {
    var cD = aD(9351),
      mD = aD(8976);
    DD.exports = function(DD, ED, aD) {
      var kD = ED(DD);
      return mD(DD) ? kD : cD(kD, aD(DD))
    }
  },
  8943: (DD, ED, aD) => {
    var cD = aD(8949),
      mD = aD(8951),
      kD = aD(8954),
      TD = cD ? cD.toStringTag : void 0;
    DD.exports = function(DD) {
      return null == DD ? void 0 === DD ? "[object Undefined]" : "[object Null]" : TD && TD in Object(DD) ? mD(DD) : kD(DD)
    }
  },
  9978: DD => {
    DD.exports = function(DD, ED) {
      return DD > ED
    }
  },
  9644: DD => {
    DD.exports = function(DD, ED) {
      return null != DD && ED in Object(DD)
    }
  },
  9806: (DD, ED, aD) => {
    var cD = aD(9812),
      mD = aD(9816),
      kD = aD(9820);
    DD.exports = function(DD, ED, aD) {
      return ED === ED ? kD(DD, ED, aD) : cD(DD, mD, aD)
    }
  },
  9363: (DD, ED, aD) => {
    var cD = aD(8943),
      mD = aD(8958);
    DD.exports = function(DD) {
      return mD(DD) && "[object Arguments]" == cD(DD)
    }
  },
  9432: (DD, ED, aD) => {
    var cD = aD(9434),
      mD = aD(8958);
    DD.exports = function DD(ED, aD, kD, TD, vD) {
      return ED === aD || (null == ED || null == aD || !mD(ED) && !mD(aD) ? ED !== ED && aD !== aD : cD(ED, aD, kD, TD, DD, vD))
    }
  },
  9434: (DD, ED, aD) => {
    var cD = aD(9391),
      mD = aD(9436),
      kD = aD(9462),
      TD = aD(9486),
      vD = aD(9587),
      nD = aD(8976),
      sD = aD(9534),
      ID = aD(9544),
      uD = "[object Arguments]",
      yD = "[object Array]",
      SD = "[object Object]",
      CD = Object.prototype.hasOwnProperty;
    DD.exports = function(DD, ED, aD, FD, jD, VD) {
      var eD = nD(DD),
        bD = nD(ED),
        WD = eD ? yD : vD(DD),
        wD = bD ? yD : vD(ED),
        MD = (WD = WD == uD ? SD : WD) == SD,
        AD = (wD = wD == uD ? SD : wD) == SD,
        PD = WD == wD;
      if (PD && sD(DD)) {
        if (!sD(ED)) return !1;
        eD = !0, MD = !1
      }
      if (PD && !MD) return VD || (VD = new cD), eD || ID(DD) ? mD(DD, ED, aD, FD, jD, VD) : kD(DD, ED, WD, aD, FD, jD, VD);
      if (!(1 & aD)) {
        var ND = MD && CD.call(DD, "__wrapped__"),
          GD = AD && CD.call(ED, "__wrapped__");
        if (ND || GD) {
          var tD = ND ? DD.value() : DD,
            KD = GD ? ED.value() : ED;
          return VD || (VD = new cD), jD(tD, KD, aD, FD, VD)
        }
      }
      return !!PD && (VD || (VD = new cD), TD(DD, ED, aD, FD, jD, VD))
    }
  },
  9388: (DD, ED, aD) => {
    var cD = aD(9391),
      mD = aD(9432);
    DD.exports = function(DD, ED, aD, kD) {
      var TD = aD.length,
        vD = TD,
        nD = !kD;
      if (null == DD) return !vD;
      for (DD = Object(DD); TD--;) {
        var sD = aD[TD];
        if (nD && sD[2] ? sD[1] !== DD[sD[0]] : !(sD[0] in DD)) return !1
      }
      for (; ++TD < vD;) {
        var ID = (sD = aD[TD])[0],
          uD = DD[ID],
          yD = sD[1];
        if (nD && sD[2]) {
          if (void 0 === uD && !(ID in DD)) return !1
        } else {
          var SD = new cD;
          if (kD) var CD = kD(uD, yD, ID, DD, ED, SD);
          if (!(void 0 === CD ? mD(yD, uD, 3, kD, SD) : CD)) return !1
        }
      }
      return !0
    }
  },
  9816: DD => {
    DD.exports = function(DD) {
      return DD !== DD
    }
  },
  9088: (DD, ED, aD) => {
    var cD = aD(9091),
      mD = aD(9097),
      kD = aD(8890),
      TD = aD(9103),
      vD = /^\[object .+?Constructor\]$/,
      nD = Function.prototype,
      sD = Object.prototype,
      ID = nD.toString,
      uD = sD.hasOwnProperty,
      yD = RegExp("^" + ID.call(uD).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    DD.exports = function(DD) {
      return !(!kD(DD) || mD(DD)) && (cD(DD) ? yD : vD).test(TD(DD))
    }
  },
  9551: (DD, ED, aD) => {
    var cD = aD(8943),
      mD = aD(9319),
      kD = aD(8958),
      TD = {};
    TD["[object Float32Array]"] = TD["[object Float64Array]"] = TD["[object Int8Array]"] = TD["[object Int16Array]"] = TD["[object Int32Array]"] = TD["[object Uint8Array]"] = TD["[object Uint8ClampedArray]"] = TD["[object Uint16Array]"] = TD["[object Uint32Array]"] = !0, TD["[object Arguments]"] = TD["[object Array]"] = TD["[object ArrayBuffer]"] = TD["[object Boolean]"] = TD["[object DataView]"] = TD["[object Date]"] = TD["[object Error]"] = TD["[object Function]"] = TD["[object Map]"] = TD["[object Number]"] = TD["[object Object]"] = TD["[object RegExp]"] = TD["[object Set]"] = TD["[object String]"] = TD["[object WeakMap]"] = !1, DD.exports = function(DD) {
      return kD(DD) && mD(DD.length) && !!TD[cD(DD)]
    }
  },
  9378: (DD, ED, aD) => {
    var cD = aD(9386),
      mD = aD(9632),
      kD = aD(9653),
      TD = aD(8976),
      vD = aD(9661);
    DD.exports = function(DD) {
      return "function" == typeof DD ? DD : null == DD ? kD : "object" == typeof DD ? TD(DD) ? mD(DD[0], DD[1]) : cD(DD) : vD(DD)
    }
  },
  9565: (DD, ED, aD) => {
    var cD = aD(9572),
      mD = aD(9574),
      kD = Object.prototype.hasOwnProperty;
    DD.exports = function(DD) {
      if (!cD(DD)) return mD(DD);
      var ED = [];
      for (var aD in Object(DD)) kD.call(DD, aD) && "constructor" != aD && ED.push(aD);
      return ED
    }
  },
  9991: DD => {
    DD.exports = function(DD, ED) {
      return DD < ED
    }
  },
  9678: (DD, ED, aD) => {
    var cD = aD(9686),
      mD = aD(9316);
    DD.exports = function(DD, ED) {
      var aD = -1,
        kD = mD(DD) ? Array(DD.length) : [];
      return cD(DD, (function(DD, cD, mD) {
        kD[++aD] = ED(DD, cD, mD)
      })), kD
    }
  },
  9386: (DD, ED, aD) => {
    var cD = aD(9388),
      mD = aD(9614),
      kD = aD(9626);
    DD.exports = function(DD) {
      var ED = mD(DD);
      return 1 == ED.length && ED[0][2] ? kD(ED[0][0], ED[0][1]) : function(aD) {
        return aD === DD || cD(aD, DD, ED)
      }
    }
  },
  9632: (DD, ED, aD) => {
    var cD = aD(9432),
      mD = aD(9003),
      kD = aD(9636),
      TD = aD(9021),
      vD = aD(9620),
      nD = aD(9626),
      sD = aD(9239);
    DD.exports = function(DD, ED) {
      return TD(DD) && vD(ED) ? nD(sD(DD), ED) : function(aD) {
        var TD = mD(aD, DD);
        return void 0 === TD && TD === ED ? kD(aD, DD) : cD(ED, TD, 3)
      }
    }
  },
  9372: (DD, ED, aD) => {
    var cD = aD(9232),
      mD = aD(9009),
      kD = aD(9378),
      TD = aD(9678),
      vD = aD(9704),
      nD = aD(9557),
      sD = aD(9710),
      ID = aD(9653),
      uD = aD(8976);
    DD.exports = function(DD, ED, aD) {
      ED = ED.length ? cD(ED, (function(DD) {
        return uD(DD) ? function(ED) {
          return mD(ED, 1 === DD.length ? DD[0] : DD)
        } : DD
      })) : [ID];
      var yD = -1;
      ED = cD(ED, nD(kD));
      var SD = TD(DD, (function(DD, aD, mD) {
        return {
          criteria: cD(ED, (function(ED) {
            return ED(DD)
          })),
          index: ++yD,
          value: DD
        }
      }));
      return vD(SD, (function(DD, ED) {
        return sD(DD, ED, aD)
      }))
    }
  },
  9669: DD => {
    DD.exports = function(DD) {
      return function(ED) {
        return null == ED ? void 0 : ED[DD]
      }
    }
  },
  9675: (DD, ED, aD) => {
    var cD = aD(9009);
    DD.exports = function(DD) {
      return function(ED) {
        return cD(ED, DD)
      }
    }
  },
  9300: DD => {
    var ED = Math.ceil,
      aD = Math.max;
    DD.exports = function(DD, cD, mD, kD) {
      for (var TD = -1, vD = aD(ED((cD - DD) / (mD || 1)), 0), nD = Array(vD); vD--;) nD[kD ? vD : ++TD] = DD, DD += mD;
      return nD
    }
  },
  9721: (DD, ED, aD) => {
    var cD = aD(9653),
      mD = aD(9726),
      kD = aD(9730);
    DD.exports = function(DD, ED) {
      return kD(mD(DD, ED, cD), DD + "")
    }
  },
  9738: (DD, ED, aD) => {
    var cD = aD(9742),
      mD = aD(9748),
      kD = aD(9653),
      TD = mD ? function(DD, ED) {
        return mD(DD, "toString", {
          configurable: !0,
          enumerable: !1,
          value: cD(ED),
          writable: !0
        })
      } : kD;
    DD.exports = TD
  },
  9862: DD => {
    DD.exports = function(DD, ED, aD) {
      var cD = -1,
        mD = DD.length;
      ED < 0 && (ED = -ED > mD ? 0 : mD + ED), (aD = aD > mD ? mD : aD) < 0 && (aD += mD), mD = ED > aD ? 0 : aD - ED >>> 0, ED >>>= 0;
      for (var kD = Array(mD); ++cD < mD;) kD[cD] = DD[cD + ED];
      return kD
    }
  },
  10138: (DD, ED, aD) => {
    var cD = aD(9686);
    DD.exports = function(DD, ED) {
      var aD;
      return cD(DD, (function(DD, cD, mD) {
        return !(aD = ED(DD, cD, mD))
      })), !!aD
    }
  },
  9704: DD => {
    DD.exports = function(DD, ED) {
      var aD = DD.length;
      for (DD.sort(ED); aD--;) DD[aD] = DD[aD].value;
      return DD
    }
  },
  9532: DD => {
    DD.exports = function(DD, ED) {
      for (var aD = -1, cD = Array(DD); ++aD < DD;) cD[aD] = ED(aD);
      return cD
    }
  },
  9230: (DD, ED, aD) => {
    var cD = aD(8949),
      mD = aD(9232),
      kD = aD(8976),
      TD = aD(8936),
      vD = cD ? cD.prototype : void 0,
      nD = vD ? vD.toString : void 0;
    DD.exports = function DD(ED) {
      if ("string" == typeof ED) return ED;
      if (kD(ED)) return mD(ED, DD) + "";
      if (TD(ED)) return nD ? nD.call(ED) : "";
      var aD = ED + "";
      return "0" == aD && 1 / ED == -1 / 0 ? "-0" : aD
    }
  },
  8923: (DD, ED, aD) => {
    var cD = aD(8932),
      mD = /^\s+/;
    DD.exports = function(DD) {
      return DD ? DD.slice(0, cD(DD) + 1).replace(mD, "") : DD
    }
  },
  9557: DD => {
    DD.exports = function(DD) {
      return function(ED) {
        return DD(ED)
      }
    }
  },
  9793: (DD, ED, aD) => {
    var cD = aD(9438),
      mD = aD(9799),
      kD = aD(9822),
      TD = aD(9457),
      vD = aD(9826),
      nD = aD(9480);
    DD.exports = function(DD, ED, aD) {
      var sD = -1,
        ID = mD,
        uD = DD.length,
        yD = !0,
        SD = [],
        CD = SD;
      if (aD) yD = !1, ID = kD;
      else if (uD >= 200) {
        var FD = ED ? null : vD(DD);
        if (FD) return nD(FD);
        yD = !1, ID = TD, CD = new cD
      } else CD = ED ? [] : SD;
      DD: for (; ++sD < uD;) {
        var jD = DD[sD],
          VD = ED ? ED(jD) : jD;
        if (jD = aD || 0 !== jD ? jD : 0, yD && VD === VD) {
          for (var eD = CD.length; eD--;)
            if (CD[eD] === VD) continue DD;
          ED && CD.push(VD), SD.push(jD)
        } else ID(CD, VD, aD) || (CD !== SD && CD.push(VD), SD.push(jD))
      }
      return SD
    }
  },
  9457: DD => {
    DD.exports = function(DD, ED) {
      return DD.has(ED)
    }
  },
  9015: (DD, ED, aD) => {
    var cD = aD(8976),
      mD = aD(9021),
      kD = aD(9026),
      TD = aD(9225);
    DD.exports = function(DD, ED) {
      return cD(DD) ? DD : mD(DD, ED) ? [DD] : kD(TD(DD))
    }
  },
  9854: (DD, ED, aD) => {
    var cD = aD(9862);
    DD.exports = function(DD, ED, aD) {
      var mD = DD.length;
      return aD = void 0 === aD ? mD : aD, !ED && aD >= mD ? DD : cD(DD, ED, aD)
    }
  },
  9715: (DD, ED, aD) => {
    var cD = aD(8936);
    DD.exports = function(DD, ED) {
      if (DD !== ED) {
        var aD = void 0 !== DD,
          mD = null === DD,
          kD = DD === DD,
          TD = cD(DD),
          vD = void 0 !== ED,
          nD = null === ED,
          sD = ED === ED,
          ID = cD(ED);
        if (!nD && !ID && !TD && DD > ED || TD && vD && sD && !nD && !ID || mD && vD && sD || !aD && sD || !kD) return 1;
        if (!mD && !TD && !ID && DD < ED || ID && aD && kD && !mD && !TD || nD && aD && kD || !vD && kD || !sD) return -1
      }
      return 0
    }
  },
  9710: (DD, ED, aD) => {
    var cD = aD(9715);
    DD.exports = function(DD, ED, aD) {
      for (var mD = -1, kD = DD.criteria, TD = ED.criteria, vD = kD.length, nD = aD.length; ++mD < vD;) {
        var sD = cD(kD[mD], TD[mD]);
        if (sD) return mD >= nD ? sD : sD * ("desc" == aD[mD] ? -1 : 1)
      }
      return DD.index - ED.index
    }
  },
  9101: (DD, ED, aD) => {
    var cD = aD(8904)["__core-js_shared__"];
    DD.exports = cD
  },
  9702: (DD, ED, aD) => {
    var cD = aD(9316);
    DD.exports = function(DD, ED) {
      return function(aD, mD) {
        if (null == aD) return aD;
        if (!cD(aD)) return DD(aD, mD);
        for (var kD = aD.length, TD = ED ? kD : -1, vD = Object(aD);
          (ED ? TD-- : ++TD < kD) && !1 !== mD(vD[TD], TD, vD););
        return aD
      }
    }
  },
  9700: DD => {
    DD.exports = function(DD) {
      return function(ED, aD, cD) {
        for (var mD = -1, kD = Object(ED), TD = cD(ED), vD = TD.length; vD--;) {
          var nD = TD[DD ? vD : ++mD];
          if (!1 === aD(kD[nD], nD, kD)) break
        }
        return ED
      }
    }
  },
  9851: (DD, ED, aD) => {
    var cD = aD(9854),
      mD = aD(9870),
      kD = aD(9877),
      TD = aD(9225);
    DD.exports = function(DD) {
      return function(ED) {
        ED = TD(ED);
        var aD = mD(ED) ? kD(ED) : void 0,
          vD = aD ? aD[0] : ED.charAt(0),
          nD = aD ? cD(aD, 1).join("") : ED.slice(1);
        return vD[DD]() + nD
      }
    }
  },
  10163: (DD, ED, aD) => {
    var cD = aD(9378),
      mD = aD(9316),
      kD = aD(9522);
    DD.exports = function(DD) {
      return function(ED, aD, TD) {
        var vD = Object(ED);
        if (!mD(ED)) {
          var nD = cD(aD, 3);
          ED = kD(ED), aD = function(DD) {
            return nD(vD[DD], DD, vD)
          }
        }
        var sD = DD(ED, aD, TD);
        return sD > -1 ? vD[nD ? ED[sD] : sD] : void 0
      }
    }
  },
  9297: (DD, ED, aD) => {
    var cD = aD(9300),
      mD = aD(9309),
      kD = aD(9334);
    DD.exports = function(DD) {
      return function(ED, aD, TD) {
        return TD && "number" != typeof TD && mD(ED, aD, TD) && (aD = TD = void 0), ED = kD(ED), void 0 === aD ? (aD = ED, ED = 0) : aD = kD(aD), TD = void 0 === TD ? ED < aD ? 1 : -1 : kD(TD), cD(ED, aD, TD, DD)
      }
    }
  },
  9826: (DD, ED, aD) => {
    var cD = aD(9602),
      mD = aD(9831),
      kD = aD(9480),
      TD = cD && 1 / kD(new cD([, -0]))[1] == 1 / 0 ? function(DD) {
        return new cD(DD)
      } : mD;
    DD.exports = TD
  },
  9748: (DD, ED, aD) => {
    var cD = aD(9080),
      mD = function() {
        try {
          var DD = cD(Object, "defineProperty");
          return DD({}, "", {}), DD
        } catch (ED) {}
      }();
    DD.exports = mD
  },
  9436: (DD, ED, aD) => {
    var cD = aD(9438),
      mD = aD(9452),
      kD = aD(9457);
    DD.exports = function(DD, ED, aD, TD, vD, nD) {
      var sD = 1 & aD,
        ID = DD.length,
        uD = ED.length;
      if (ID != uD && !(sD && uD > ID)) return !1;
      var yD = nD.get(DD),
        SD = nD.get(ED);
      if (yD && SD) return yD == ED && SD == DD;
      var CD = -1,
        FD = !0,
        jD = 2 & aD ? new cD : void 0;
      for (nD.set(DD, ED), nD.set(ED, DD); ++CD < ID;) {
        var VD = DD[CD],
          eD = ED[CD];
        if (TD) var bD = sD ? TD(eD, VD, CD, ED, DD, nD) : TD(VD, eD, CD, DD, ED, nD);
        if (void 0 !== bD) {
          if (bD) continue;
          FD = !1;
          break
        }
        if (jD) {
          if (!mD(ED, (function(DD, ED) {
              if (!kD(jD, ED) && (VD === DD || vD(VD, DD, aD, TD, nD))) return jD.push(ED)
            }))) {
            FD = !1;
            break
          }
        } else if (VD !== eD && !vD(VD, eD, aD, TD, nD)) {
          FD = !1;
          break
        }
      }
      return nD.delete(DD), nD.delete(ED), FD
    }
  },
  9462: (DD, ED, aD) => {
    var cD = aD(8949),
      mD = aD(9467),
      kD = aD(9165),
      TD = aD(9436),
      vD = aD(9473),
      nD = aD(9480),
      sD = cD ? cD.prototype : void 0,
      ID = sD ? sD.valueOf : void 0;
    DD.exports = function(DD, ED, aD, cD, sD, uD, yD) {
      switch (aD) {
        case "[object DataView]":
          if (DD.byteLength != ED.byteLength || DD.byteOffset != ED.byteOffset) return !1;
          DD = DD.buffer, ED = ED.buffer;
        case "[object ArrayBuffer]":
          return !(DD.byteLength != ED.byteLength || !uD(new mD(DD), new mD(ED)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return kD(+DD, +ED);
        case "[object Error]":
          return DD.name == ED.name && DD.message == ED.message;
        case "[object RegExp]":
        case "[object String]":
          return DD == ED + "";
        case "[object Map]":
          var SD = vD;
        case "[object Set]":
          var CD = 1 & cD;
          if (SD || (SD = nD), DD.size != ED.size && !CD) return !1;
          var FD = yD.get(DD);
          if (FD) return FD == ED;
          cD |= 2, yD.set(DD, ED);
          var jD = TD(SD(DD), SD(ED), cD, sD, uD, yD);
          return yD.delete(DD), jD;
        case "[object Symbol]":
          if (ID) return ID.call(DD) == ID.call(ED)
      }
      return !1
    }
  },
  9486: (DD, ED, aD) => {
    var cD = aD(9495),
      mD = Object.prototype.hasOwnProperty;
    DD.exports = function(DD, ED, aD, kD, TD, vD) {
      var nD = 1 & aD,
        sD = cD(DD),
        ID = sD.length;
      if (ID != cD(ED).length && !nD) return !1;
      for (var uD = ID; uD--;) {
        var yD = sD[uD];
        if (!(nD ? yD in ED : mD.call(ED, yD))) return !1
      }
      var SD = vD.get(DD),
        CD = vD.get(ED);
      if (SD && CD) return SD == ED && CD == DD;
      var FD = !0;
      vD.set(DD, ED), vD.set(ED, DD);
      for (var jD = nD; ++uD < ID;) {
        var VD = DD[yD = sD[uD]],
          eD = ED[yD];
        if (kD) var bD = nD ? kD(eD, VD, yD, ED, DD, vD) : kD(VD, eD, yD, DD, ED, vD);
        if (!(void 0 === bD ? VD === eD || TD(VD, eD, aD, kD, vD) : bD)) {
          FD = !1;
          break
        }
        jD || (jD = "constructor" == yD)
      }
      if (FD && !jD) {
        var WD = DD.constructor,
          wD = ED.constructor;
        WD == wD || !("constructor" in DD) || !("constructor" in ED) || "function" == typeof WD && WD instanceof WD && "function" == typeof wD && wD instanceof wD || (FD = !1)
      }
      return vD.delete(DD), vD.delete(ED), FD
    }
  },
  8910: (DD, ED, aD) => {
    var cD = "object" == typeof aD.g && aD.g && aD.g.Object === Object && aD.g;
    DD.exports = cD
  },
  9495: (DD, ED, aD) => {
    var cD = aD(9498),
      mD = aD(9503),
      kD = aD(9522);
    DD.exports = function(DD) {
      return cD(DD, kD, mD)
    }
  },
  9197: (DD, ED, aD) => {
    var cD = aD(9200);
    DD.exports = function(DD, ED) {
      var aD = DD.__data__;
      return cD(ED) ? aD["string" == typeof ED ? "string" : "hash"] : aD.map
    }
  },
  9614: (DD, ED, aD) => {
    var cD = aD(9620),
      mD = aD(9522);
    DD.exports = function(DD) {
      for (var ED = mD(DD), aD = ED.length; aD--;) {
        var kD = ED[aD],
          TD = DD[kD];
        ED[aD] = [kD, TD, cD(TD)]
      }
      return ED
    }
  },
  9080: (DD, ED, aD) => {
    var cD = aD(9088),
      mD = aD(9109);
    DD.exports = function(DD, ED) {
      var aD = mD(DD, ED);
      return cD(aD) ? aD : void 0
    }
  },
  10112: (DD, ED, aD) => {
    var cD = aD(9580)(Object.getPrototypeOf, Object);
    DD.exports = cD
  },
  8951: (DD, ED, aD) => {
    var cD = aD(8949),
      mD = Object.prototype,
      kD = mD.hasOwnProperty,
      TD = mD.toString,
      vD = cD ? cD.toStringTag : void 0;
    DD.exports = function(DD) {
      var ED = kD.call(DD, vD),
        aD = DD[vD];
      try {
        DD[vD] = void 0;
        var cD = !0
      } catch (nD) {}
      var mD = TD.call(DD);
      return cD && (ED ? DD[vD] = aD : delete DD[vD]), mD
    }
  },
  9503: (DD, ED, aD) => {
    var cD = aD(9508),
      mD = aD(9514),
      kD = Object.prototype.propertyIsEnumerable,
      TD = Object.getOwnPropertySymbols,
      vD = TD ? function(DD) {
        return null == DD ? [] : (DD = Object(DD), cD(TD(DD), (function(ED) {
          return kD.call(DD, ED)
        })))
      } : mD;
    DD.exports = vD
  },
  9587: (DD, ED, aD) => {
    var cD = aD(9590),
      mD = aD(9186),
      kD = aD(9595),
      TD = aD(9602),
      vD = aD(9609),
      nD = aD(8943),
      sD = aD(9103),
      ID = "[object Map]",
      uD = "[object Promise]",
      yD = "[object Set]",
      SD = "[object WeakMap]",
      CD = "[object DataView]",
      FD = sD(cD),
      jD = sD(mD),
      VD = sD(kD),
      eD = sD(TD),
      bD = sD(vD),
      WD = nD;
    (cD && WD(new cD(new ArrayBuffer(1))) != CD || mD && WD(new mD) != ID || kD && WD(kD.resolve()) != uD || TD && WD(new TD) != yD || vD && WD(new vD) != SD) && (WD = function(DD) {
      var ED = nD(DD),
        aD = "[object Object]" == ED ? DD.constructor : void 0,
        cD = aD ? sD(aD) : "";
      if (cD) switch (cD) {
        case FD:
          return CD;
        case jD:
          return ID;
        case VD:
          return uD;
        case eD:
          return yD;
        case bD:
          return SD
      }
      return ED
    }), DD.exports = WD
  },
  9109: DD => {
    DD.exports = function(DD, ED) {
      return null == DD ? void 0 : DD[ED]
    }
  },
  9651: (DD, ED, aD) => {
    var cD = aD(9015),
      mD = aD(9360),
      kD = aD(8976),
      TD = aD(9325),
      vD = aD(9319),
      nD = aD(9239);
    DD.exports = function(DD, ED, aD) {
      for (var sD = -1, ID = (ED = cD(ED, DD)).length, uD = !1; ++sD < ID;) {
        var yD = nD(ED[sD]);
        if (!(uD = null != DD && aD(DD, yD))) break;
        DD = DD[yD]
      }
      return uD || ++sD != ID ? uD : !!(ID = null == DD ? 0 : DD.length) && vD(ID) && TD(yD, ID) && (kD(DD) || mD(DD))
    }
  },
  9870: DD => {
    var ED = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    DD.exports = function(DD) {
      return ED.test(DD)
    }
  },
  9069: (DD, ED, aD) => {
    var cD = aD(9071);
    DD.exports = function() {
      this.__data__ = cD ? cD(null) : {}, this.size = 0
    }
  },
  9117: DD => {
    DD.exports = function(DD) {
      var ED = this.has(DD) && delete this.__data__[DD];
      return this.size -= ED ? 1 : 0, ED
    }
  },
  9124: (DD, ED, aD) => {
    var cD = aD(9071),
      mD = Object.prototype.hasOwnProperty;
    DD.exports = function(DD) {
      var ED = this.__data__;
      if (cD) {
        var aD = ED[DD];
        return "__lodash_hash_undefined__" === aD ? void 0 : aD
      }
      return mD.call(ED, DD) ? ED[DD] : void 0
    }
  },
  9129: (DD, ED, aD) => {
    var cD = aD(9071),
      mD = Object.prototype.hasOwnProperty;
    DD.exports = function(DD) {
      var ED = this.__data__;
      return cD ? void 0 !== ED[DD] : mD.call(ED, DD)
    }
  },
  9134: (DD, ED, aD) => {
    var cD = aD(9071);
    DD.exports = function(DD, ED) {
      var aD = this.__data__;
      return this.size += this.has(DD) ? 0 : 1, aD[DD] = cD && void 0 === ED ? "__lodash_hash_undefined__" : ED, this
    }
  },
  9357: (DD, ED, aD) => {
    var cD = aD(8949),
      mD = aD(9360),
      kD = aD(8976),
      TD = cD ? cD.isConcatSpreadable : void 0;
    DD.exports = function(DD) {
      return kD(DD) || mD(DD) || !!(TD && DD && DD[TD])
    }
  },
  9325: DD => {
    var ED = /^(?:0|[1-9]\d*)$/;
    DD.exports = function(DD, aD) {
      var cD = typeof DD;
      return !!(aD = null == aD ? 9007199254740991 : aD) && ("number" == cD || "symbol" != cD && ED.test(DD)) && DD > -1 && DD % 1 == 0 && DD < aD
    }
  },
  9309: (DD, ED, aD) => {
    var cD = aD(9165),
      mD = aD(9316),
      kD = aD(9325),
      TD = aD(8890);
    DD.exports = function(DD, ED, aD) {
      if (!TD(aD)) return !1;
      var vD = typeof ED;
      return !!("number" == vD ? mD(aD) && kD(ED, aD.length) : "string" == vD && ED in aD) && cD(aD[ED], DD)
    }
  },
  9021: (DD, ED, aD) => {
    var cD = aD(8976),
      mD = aD(8936),
      kD = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      TD = /^\w*$/;
    DD.exports = function(DD, ED) {
      if (cD(DD)) return !1;
      var aD = typeof DD;
      return !("number" != aD && "symbol" != aD && "boolean" != aD && null != DD && !mD(DD)) || (TD.test(DD) || !kD.test(DD) || null != ED && DD in Object(ED))
    }
  },
  9200: DD => {
    DD.exports = function(DD) {
      var ED = typeof DD;
      return "string" == ED || "number" == ED || "symbol" == ED || "boolean" == ED ? "__proto__" !== DD : null === DD
    }
  },
  9097: (DD, ED, aD) => {
    var cD = aD(9101),
      mD = function() {
        var DD = /[^.]+$/.exec(cD && cD.keys && cD.keys.IE_PROTO || "");
        return DD ? "Symbol(src)_1." + DD : ""
      }();
    DD.exports = function(DD) {
      return !!mD && mD in DD
    }
  },
  9572: DD => {
    var ED = Object.prototype;
    DD.exports = function(DD) {
      var aD = DD && DD.constructor;
      return DD === ("function" == typeof aD && aD.prototype || ED)
    }
  },
  9620: (DD, ED, aD) => {
    var cD = aD(8890);
    DD.exports = function(DD) {
      return DD === DD && !cD(DD)
    }
  },
  9148: DD => {
    DD.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  9156: (DD, ED, aD) => {
    var cD = aD(9158),
      mD = Array.prototype.splice;
    DD.exports = function(DD) {
      var ED = this.__data__,
        aD = cD(ED, DD);
      return !(aD < 0) && (aD == ED.length - 1 ? ED.pop() : mD.call(ED, aD, 1), --this.size, !0)
    }
  },
  9170: (DD, ED, aD) => {
    var cD = aD(9158);
    DD.exports = function(DD) {
      var ED = this.__data__,
        aD = cD(ED, DD);
      return aD < 0 ? void 0 : ED[aD][1]
    }
  },
  9175: (DD, ED, aD) => {
    var cD = aD(9158);
    DD.exports = function(DD) {
      return cD(this.__data__, DD) > -1
    }
  },
  9183: (DD, ED, aD) => {
    var cD = aD(9158);
    DD.exports = function(DD, ED) {
      var aD = this.__data__,
        mD = cD(aD, DD);
      return mD < 0 ? (++this.size, aD.push([DD, ED])) : aD[mD][1] = ED, this
    }
  },
  9054: (DD, ED, aD) => {
    var cD = aD(9061),
      mD = aD(9143),
      kD = aD(9186);
    DD.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new cD,
        map: new(kD || mD),
        string: new cD
      }
    }
  },
  9192: (DD, ED, aD) => {
    var cD = aD(9197);
    DD.exports = function(DD) {
      var ED = cD(this, DD).delete(DD);
      return this.size -= ED ? 1 : 0, ED
    }
  },
  9209: (DD, ED, aD) => {
    var cD = aD(9197);
    DD.exports = function(DD) {
      return cD(this, DD).get(DD)
    }
  },
  9217: (DD, ED, aD) => {
    var cD = aD(9197);
    DD.exports = function(DD) {
      return cD(this, DD).has(DD)
    }
  },
  9220: (DD, ED, aD) => {
    var cD = aD(9197);
    DD.exports = function(DD, ED) {
      var aD = cD(this, DD),
        mD = aD.size;
      return aD.set(DD, ED), this.size += aD.size == mD ? 0 : 1, this
    }
  },
  9473: DD => {
    DD.exports = function(DD) {
      var ED = -1,
        aD = Array(DD.size);
      return DD.forEach((function(DD, cD) {
        aD[++ED] = [cD, DD]
      })), aD
    }
  },
  9626: DD => {
    DD.exports = function(DD, ED) {
      return function(aD) {
        return null != aD && (aD[DD] === ED && (void 0 !== ED || DD in Object(aD)))
      }
    }
  },
  9032: (DD, ED, aD) => {
    var cD = aD(9039);
    DD.exports = function(DD) {
      var ED = cD(DD, (function(DD) {
          return 500 === aD.size && aD.clear(), DD
        })),
        aD = ED.cache;
      return ED
    }
  },
  9071: (DD, ED, aD) => {
    var cD = aD(9080)(Object, "create");
    DD.exports = cD
  },
  9574: (DD, ED, aD) => {
    var cD = aD(9580)(Object.keys, Object);
    DD.exports = cD
  },
  9562: (DD, ED, aD) => {
    DD = aD.nmd(DD);
    var cD = aD(8910),
      mD = ED && !ED.nodeType && ED,
      kD = mD && DD && !DD.nodeType && DD,
      TD = kD && kD.exports === mD && cD.process,
      vD = function() {
        try {
          var DD = kD && kD.require && kD.require("util").types;
          return DD || TD && TD.binding && TD.binding("util")
        } catch (ED) {}
      }();
    DD.exports = vD
  },
  8954: DD => {
    var ED = Object.prototype.toString;
    DD.exports = function(DD) {
      return ED.call(DD)
    }
  },
  9580: DD => {
    DD.exports = function(DD, ED) {
      return function(aD) {
        return DD(ED(aD))
      }
    }
  },
  9726: (DD, ED, aD) => {
    var cD = aD(9728),
      mD = Math.max;
    DD.exports = function(DD, ED, aD) {
      return ED = mD(void 0 === ED ? DD.length - 1 : ED, 0),
        function() {
          for (var kD = arguments, TD = -1, vD = mD(kD.length - ED, 0), nD = Array(vD); ++TD < vD;) nD[TD] = kD[ED + TD];
          TD = -1;
          for (var sD = Array(ED + 1); ++TD < ED;) sD[TD] = kD[TD];
          return sD[ED] = aD(nD), cD(DD, this, sD)
        }
    }
  },
  8904: (DD, ED, aD) => {
    var cD = aD(8910),
      mD = "object" == typeof self && self && self.Object === Object && self,
      kD = cD || mD || Function("return this")();
    DD.exports = kD
  },
  9440: DD => {
    DD.exports = function(DD) {
      return this.__data__.set(DD, "__lodash_hash_undefined__"), this
    }
  },
  9445: DD => {
    DD.exports = function(DD) {
      return this.__data__.has(DD)
    }
  },
  9480: DD => {
    DD.exports = function(DD) {
      var ED = -1,
        aD = Array(DD.size);
      return DD.forEach((function(DD) {
        aD[++ED] = DD
      })), aD
    }
  },
  9730: (DD, ED, aD) => {
    var cD = aD(9738),
      mD = aD(9755)(cD);
    DD.exports = mD
  },
  9755: DD => {
    var ED = Date.now;
    DD.exports = function(DD) {
      var aD = 0,
        cD = 0;
      return function() {
        var mD = ED(),
          kD = 16 - (mD - cD);
        if (cD = mD, kD > 0) {
          if (++aD >= 800) return arguments[0]
        } else aD = 0;
        return DD.apply(void 0, arguments)
      }
    }
  },
  9399: (DD, ED, aD) => {
    var cD = aD(9143);
    DD.exports = function() {
      this.__data__ = new cD, this.size = 0
    }
  },
  9406: DD => {
    DD.exports = function(DD) {
      var ED = this.__data__,
        aD = ED.delete(DD);
      return this.size = ED.size, aD
    }
  },
  9409: DD => {
    DD.exports = function(DD) {
      return this.__data__.get(DD)
    }
  },
  9418: DD => {
    DD.exports = function(DD) {
      return this.__data__.has(DD)
    }
  },
  9427: (DD, ED, aD) => {
    var cD = aD(9143),
      mD = aD(9186),
      kD = aD(9047);
    DD.exports = function(DD, ED) {
      var aD = this.__data__;
      if (aD instanceof cD) {
        var TD = aD.__data__;
        if (!mD || TD.length < 199) return TD.push([DD, ED]), this.size = ++aD.size, this;
        aD = this.__data__ = new kD(TD)
      }
      return aD.set(DD, ED), this.size = aD.size, this
    }
  },
  9820: DD => {
    DD.exports = function(DD, ED, aD) {
      for (var cD = aD - 1, mD = DD.length; ++cD < mD;)
        if (DD[cD] === ED) return cD;
      return -1
    }
  },
  9877: (DD, ED, aD) => {
    var cD = aD(9883),
      mD = aD(9870),
      kD = aD(9890);
    DD.exports = function(DD) {
      return mD(DD) ? kD(DD) : cD(DD)
    }
  },
  9026: (DD, ED, aD) => {
    var cD = aD(9032),
      mD = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      kD = /\\(\\)?/g,
      TD = cD((function(DD) {
        var ED = [];
        return 46 === DD.charCodeAt(0) && ED.push(""), DD.replace(mD, (function(DD, aD, cD, mD) {
          ED.push(cD ? mD.replace(kD, "$1") : aD || DD)
        })), ED
      }));
    DD.exports = TD
  },
  9239: (DD, ED, aD) => {
    var cD = aD(8936);
    DD.exports = function(DD) {
      if ("string" == typeof DD || cD(DD)) return DD;
      var ED = DD + "";
      return "0" == ED && 1 / DD == -1 / 0 ? "-0" : ED
    }
  },
  9103: DD => {
    var ED = Function.prototype.toString;
    DD.exports = function(DD) {
      if (null != DD) {
        try {
          return ED.call(DD)
        } catch (aD) {}
        try {
          return DD + ""
        } catch (aD) {}
      }
      return ""
    }
  },
  8932: DD => {
    var ED = /\s/;
    DD.exports = function(DD) {
      for (var aD = DD.length; aD-- && ED.test(DD.charAt(aD)););
      return aD
    }
  },
  9890: DD => {
    var ED = "\\ud800-\\udfff",
      aD = "[" + ED + "]",
      cD = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      mD = "\\ud83c[\\udffb-\\udfff]",
      kD = "[^" + ED + "]",
      TD = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      vD = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      nD = "(?:" + cD + "|" + mD + ")" + "?",
      sD = "[\\ufe0e\\ufe0f]?",
      ID = sD + nD + ("(?:\\u200d(?:" + [kD, TD, vD].join("|") + ")" + sD + nD + ")*"),
      uD = "(?:" + [kD + cD + "?", cD, TD, vD, aD].join("|") + ")",
      yD = RegExp(mD + "(?=" + mD + ")|" + uD + ID, "g");
    DD.exports = function(DD) {
      return DD.match(yD) || []
    }
  },
  9742: DD => {
    DD.exports = function(DD) {
      return function() {
        return DD
      }
    }
  },
  8881: (DD, ED, aD) => {
    var cD = aD(8890),
      mD = aD(8895),
      kD = aD(8918),
      TD = Math.max,
      vD = Math.min;
    DD.exports = function(DD, ED, aD) {
      var nD, sD, ID, uD, yD, SD, CD = 0,
        FD = !1,
        jD = !1,
        VD = !0;
      if ("function" != typeof DD) throw new TypeError("Expected a function");

      function eD(ED) {
        var aD = nD,
          cD = sD;
        return nD = sD = void 0, CD = ED, uD = DD.apply(cD, aD)
      }

      function bD(DD) {
        var aD = DD - SD;
        return void 0 === SD || aD >= ED || aD < 0 || jD && DD - CD >= ID
      }

      function WD() {
        var DD = mD();
        if (bD(DD)) return wD(DD);
        yD = setTimeout(WD, function(DD) {
          var aD = ED - (DD - SD);
          return jD ? vD(aD, ID - (DD - CD)) : aD
        }(DD))
      }

      function wD(DD) {
        return yD = void 0, VD && nD ? eD(DD) : (nD = sD = void 0, uD)
      }

      function MD() {
        var DD = mD(),
          aD = bD(DD);
        if (nD = arguments, sD = this, SD = DD, aD) {
          if (void 0 === yD) return function(DD) {
            return CD = DD, yD = setTimeout(WD, ED), FD ? eD(DD) : uD
          }(SD);
          if (jD) return clearTimeout(yD), yD = setTimeout(WD, ED), eD(SD)
        }
        return void 0 === yD && (yD = setTimeout(WD, ED)), uD
      }
      return ED = kD(ED) || 0, cD(aD) && (FD = !!aD.leading, ID = (jD = "maxWait" in aD) ? TD(kD(aD.maxWait) || 0, ED) : ID, VD = "trailing" in aD ? !!aD.trailing : VD), MD.cancel = function() {
        void 0 !== yD && clearTimeout(yD), CD = 0, nD = SD = sD = yD = void 0
      }, MD.flush = function() {
        return void 0 === yD ? uD : wD(mD())
      }, MD
    }
  },
  9165: DD => {
    DD.exports = function(DD, ED) {
      return DD === ED || DD !== DD && ED !== ED
    }
  },
  10067: (DD, ED, aD) => {
    var cD = aD(10072),
      mD = aD(10078),
      kD = aD(9378),
      TD = aD(8976),
      vD = aD(9309);
    DD.exports = function(DD, ED, aD) {
      var nD = TD(DD) ? cD : mD;
      return aD && vD(DD, ED, aD) && (ED = void 0), nD(DD, kD(ED, 3))
    }
  },
  10154: (DD, ED, aD) => {
    var cD = aD(10163)(aD(10165));
    DD.exports = cD
  },
  10165: (DD, ED, aD) => {
    var cD = aD(9812),
      mD = aD(9378),
      kD = aD(10172),
      TD = Math.max;
    DD.exports = function(DD, ED, aD) {
      var vD = null == DD ? 0 : DD.length;
      if (!vD) return -1;
      var nD = null == aD ? 0 : kD(aD);
      return nD < 0 && (nD = TD(vD + nD, 0)), cD(DD, mD(ED, 3), nD)
    }
  },
  9993: (DD, ED, aD) => {
    var cD = aD(9344),
      mD = aD(1e4);
    DD.exports = function(DD, ED) {
      return cD(mD(DD, ED), 1)
    }
  },
  9003: (DD, ED, aD) => {
    var cD = aD(9009);
    DD.exports = function(DD, ED, aD) {
      var mD = null == DD ? void 0 : cD(DD, ED);
      return void 0 === mD ? aD : mD
    }
  },
  9636: (DD, ED, aD) => {
    var cD = aD(9644),
      mD = aD(9651);
    DD.exports = function(DD, ED) {
      return null != DD && mD(DD, ED, cD)
    }
  },
  9653: DD => {
    DD.exports = function(DD) {
      return DD
    }
  },
  9360: (DD, ED, aD) => {
    var cD = aD(9363),
      mD = aD(8958),
      kD = Object.prototype,
      TD = kD.hasOwnProperty,
      vD = kD.propertyIsEnumerable,
      nD = cD(function() {
        return arguments
      }()) ? cD : function(DD) {
        return mD(DD) && TD.call(DD, "callee") && !vD.call(DD, "callee")
      };
    DD.exports = nD
  },
  8976: DD => {
    var ED = Array.isArray;
    DD.exports = ED
  },
  9316: (DD, ED, aD) => {
    var cD = aD(9091),
      mD = aD(9319);
    DD.exports = function(DD) {
      return null != DD && mD(DD.length) && !cD(DD)
    }
  },
  10115: (DD, ED, aD) => {
    var cD = aD(8943),
      mD = aD(8958);
    DD.exports = function(DD) {
      return !0 === DD || !1 === DD || mD(DD) && "[object Boolean]" == cD(DD)
    }
  },
  9534: (DD, ED, aD) => {
    DD = aD.nmd(DD);
    var cD = aD(8904),
      mD = aD(9540),
      kD = ED && !ED.nodeType && ED,
      TD = kD && DD && !DD.nodeType && DD,
      vD = TD && TD.exports === kD ? cD.du : void 0,
      nD = (vD ? vD.isBuffer : void 0) || mD;
    DD.exports = nD
  },
  10003: (DD, ED, aD) => {
    var cD = aD(9432);
    DD.exports = function(DD, ED) {
      return cD(DD, ED)
    }
  },
  9091: (DD, ED, aD) => {
    var cD = aD(8943),
      mD = aD(8890);
    DD.exports = function(DD) {
      if (!mD(DD)) return !1;
      var ED = cD(DD);
      return "[object Function]" == ED || "[object GeneratorFunction]" == ED || "[object AsyncFunction]" == ED || "[object Proxy]" == ED
    }
  },
  9319: DD => {
    DD.exports = function(DD) {
      return "number" == typeof DD && DD > -1 && DD % 1 == 0 && DD <= 9007199254740991
    }
  },
  8985: (DD, ED, aD) => {
    var cD = aD(8994);
    DD.exports = function(DD) {
      return cD(DD) && DD != +DD
    }
  },
  9241: DD => {
    DD.exports = function(DD) {
      return null == DD
    }
  },
  8994: (DD, ED, aD) => {
    var cD = aD(8943),
      mD = aD(8958);
    DD.exports = function(DD) {
      return "number" == typeof DD || mD(DD) && "[object Number]" == cD(DD)
    }
  },
  8890: DD => {
    DD.exports = function(DD) {
      var ED = typeof DD;
      return null != DD && ("object" == ED || "function" == ED)
    }
  },
  8958: DD => {
    DD.exports = function(DD) {
      return null != DD && "object" == typeof DD
    }
  },
  10110: (DD, ED, aD) => {
    var cD = aD(8943),
      mD = aD(10112),
      kD = aD(8958),
      TD = Function.prototype,
      vD = Object.prototype,
      nD = TD.toString,
      sD = vD.hasOwnProperty,
      ID = nD.call(Object);
    DD.exports = function(DD) {
      if (!kD(DD) || "[object Object]" != cD(DD)) return !1;
      var ED = mD(DD);
      if (null === ED) return !0;
      var aD = sD.call(ED, "constructor") && ED.constructor;
      return "function" == typeof aD && aD instanceof aD && nD.call(aD) == ID
    }
  },
  8972: (DD, ED, aD) => {
    var cD = aD(8943),
      mD = aD(8976),
      kD = aD(8958);
    DD.exports = function(DD) {
      return "string" == typeof DD || !mD(DD) && kD(DD) && "[object String]" == cD(DD)
    }
  },
  8936: (DD, ED, aD) => {
    var cD = aD(8943),
      mD = aD(8958);
    DD.exports = function(DD) {
      return "symbol" == typeof DD || mD(DD) && "[object Symbol]" == cD(DD)
    }
  },
  9544: (DD, ED, aD) => {
    var cD = aD(9551),
      mD = aD(9557),
      kD = aD(9562),
      TD = kD && kD.isTypedArray,
      vD = TD ? mD(TD) : cD;
    DD.exports = vD
  },
  9522: (DD, ED, aD) => {
    var cD = aD(9524),
      mD = aD(9565),
      kD = aD(9316);
    DD.exports = function(DD) {
      return kD(DD) ? cD(DD) : mD(DD)
    }
  },
  10099: DD => {
    DD.exports = function(DD) {
      var ED = null == DD ? 0 : DD.length;
      return ED ? DD[ED - 1] : void 0
    }
  },
  1e4: (DD, ED, aD) => {
    var cD = aD(9232),
      mD = aD(9378),
      kD = aD(9678),
      TD = aD(8976);
    DD.exports = function(DD, ED) {
      return (TD(DD) ? cD : kD)(DD, mD(ED, 3))
    }
  },
  10053: (DD, ED, aD) => {
    var cD = aD(10061),
      mD = aD(9690),
      kD = aD(9378);
    DD.exports = function(DD, ED) {
      var aD = {};
      return ED = kD(ED, 3), mD(DD, (function(DD, mD, kD) {
        cD(aD, mD, ED(DD, mD, kD))
      })), aD
    }
  },
  9967: (DD, ED, aD) => {
    var cD = aD(9969),
      mD = aD(9978),
      kD = aD(9653);
    DD.exports = function(DD) {
      return DD && DD.length ? cD(DD, kD, mD) : void 0
    }
  },
  9039: (DD, ED, aD) => {
    var cD = aD(9047);

    function mD(DD, ED) {
      if ("function" != typeof DD || null != ED && "function" != typeof ED) throw new TypeError("Expected a function");
      var aD = function() {
        var cD = arguments,
          mD = ED ? ED.apply(this, cD) : cD[0],
          kD = aD.cache;
        if (kD.has(mD)) return kD.get(mD);
        var TD = DD.apply(this, cD);
        return aD.cache = kD.set(mD, TD) || kD, TD
      };
      return aD.cache = new(mD.Cache || cD), aD
    }
    mD.Cache = cD, DD.exports = mD
  },
  9982: (DD, ED, aD) => {
    var cD = aD(9969),
      mD = aD(9991),
      kD = aD(9653);
    DD.exports = function(DD) {
      return DD && DD.length ? cD(DD, kD, mD) : void 0
    }
  },
  9831: DD => {
    DD.exports = function() {}
  },
  8895: (DD, ED, aD) => {
    var cD = aD(8904);
    DD.exports = function() {
      return cD.Date.now()
    }
  },
  9661: (DD, ED, aD) => {
    var cD = aD(9669),
      mD = aD(9675),
      kD = aD(9021),
      TD = aD(9239);
    DD.exports = function(DD) {
      return kD(DD) ? cD(TD(DD)) : mD(DD)
    }
  },
  9293: (DD, ED, aD) => {
    var cD = aD(9297)();
    DD.exports = cD
  },
  10132: (DD, ED, aD) => {
    var cD = aD(9452),
      mD = aD(9378),
      kD = aD(10138),
      TD = aD(8976),
      vD = aD(9309);
    DD.exports = function(DD, ED, aD) {
      var nD = TD(DD) ? cD : kD;
      return aD && vD(DD, ED, aD) && (ED = void 0), nD(DD, mD(ED, 3))
    }
  },
  9339: (DD, ED, aD) => {
    var cD = aD(9344),
      mD = aD(9372),
      kD = aD(9721),
      TD = aD(9309),
      vD = kD((function(DD, ED) {
        if (null == DD) return [];
        var aD = ED.length;
        return aD > 1 && TD(DD, ED[0], ED[1]) ? ED = [] : aD > 2 && TD(ED[0], ED[1], ED[2]) && (ED = [ED[0]]), mD(DD, cD(ED, 1), [])
      }));
    DD.exports = vD
  },
  9514: DD => {
    DD.exports = function() {
      return []
    }
  },
  9540: DD => {
    DD.exports = function() {
      return !1
    }
  },
  8872: (DD, ED, aD) => {
    var cD = aD(8881),
      mD = aD(8890);
    DD.exports = function(DD, ED, aD) {
      var kD = !0,
        TD = !0;
      if ("function" != typeof DD) throw new TypeError("Expected a function");
      return mD(aD) && (kD = "leading" in aD ? !!aD.leading : kD, TD = "trailing" in aD ? !!aD.trailing : TD), cD(DD, ED, {
        leading: kD,
        maxWait: ED,
        trailing: TD
      })
    }
  },
  9334: (DD, ED, aD) => {
    var cD = aD(8918),
      mD = 1 / 0;
    DD.exports = function(DD) {
      return DD ? (DD = cD(DD)) === mD || DD === -1 / 0 ? 17976931348623157e292 * (DD < 0 ? -1 : 1) : DD === DD ? DD : 0 : 0 === DD ? DD : 0
    }
  },
  10172: (DD, ED, aD) => {
    var cD = aD(9334);
    DD.exports = function(DD) {
      var ED = cD(DD),
        aD = ED % 1;
      return ED === ED ? aD ? ED - aD : ED : 0
    }
  },
  8918: (DD, ED, aD) => {
    var cD = aD(8923),
      mD = aD(8890),
      kD = aD(8936),
      TD = /^[-+]0x[0-9a-f]+$/i,
      vD = /^0b[01]+$/i,
      nD = /^0o[0-7]+$/i,
      sD = parseInt;
    DD.exports = function(DD) {
      if ("number" == typeof DD) return DD;
      if (kD(DD)) return NaN;
      if (mD(DD)) {
        var ED = "function" == typeof DD.valueOf ? DD.valueOf() : DD;
        DD = mD(ED) ? ED + "" : ED
      }
      if ("string" != typeof DD) return 0 === DD ? DD : +DD;
      DD = cD(DD);
      var aD = vD.test(DD);
      return aD || nD.test(DD) ? sD(DD.slice(2), aD ? 2 : 8) : TD.test(DD) ? NaN : +DD
    }
  },
  9225: (DD, ED, aD) => {
    var cD = aD(9230);
    DD.exports = function(DD) {
      return null == DD ? "" : cD(DD)
    }
  },
  9790: (DD, ED, aD) => {
    var cD = aD(9378),
      mD = aD(9793);
    DD.exports = function(DD, ED) {
      return DD && DD.length ? mD(DD, cD(ED, 2)) : []
    }
  },
  9844: (DD, ED, aD) => {
    var cD = aD(9851)("toUpperCase");
    DD.exports = cD
  },
  8770: (DD, ED, aD) => {
    var cD = aD(8775);

    function mD() {}

    function kD() {}
    kD.resetWarningCache = mD, DD.exports = function() {
      function DD(DD, ED, aD, mD, kD, TD) {
        if (TD !== cD) {
          var vD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw vD.name = "Invariant Violation", vD
        }
      }

      function ED() {
        return DD
      }
      DD.isRequired = DD;
      var aD = {
        array: DD,
        bigint: DD,
        bool: DD,
        func: DD,
        number: DD,
        object: DD,
        string: DD,
        symbol: DD,
        any: DD,
        arrayOf: ED,
        element: DD,
        elementType: DD,
        instanceOf: ED,
        node: DD,
        objectOf: ED,
        oneOf: ED,
        oneOfType: ED,
        shape: ED,
        exact: ED,
        checkPropTypes: kD,
        resetWarningCache: mD
      };
      return aD.PropTypes = aD, aD
    }
  },
  8768: (DD, ED, aD) => {
    DD.exports = aD(8770)()
  },
  8775: DD => {
    DD.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9922: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => RE
    });
    var cD = aD(70),
      mD = aD(8768),
      kD = aD.n(mD);
    const {
      getOwnPropertyNames: TD,
      getOwnPropertySymbols: vD
    } = Object, {
      hasOwnProperty: nD
    } = Object.prototype;

    function sD(DD, ED) {
      return function(aD, cD, mD) {
        return DD(aD, cD, mD) && ED(aD, cD, mD)
      }
    }

    function ID(DD) {
      return function(ED, aD, cD) {
        if (!ED || !aD || "object" !== typeof ED || "object" !== typeof aD) return DD(ED, aD, cD);
        const {
          cache: mD
        } = cD, kD = mD.get(ED), TD = mD.get(aD);
        if (kD && TD) return kD === aD && TD === ED;
        mD.set(ED, aD), mD.set(aD, ED);
        const vD = DD(ED, aD, cD);
        return mD.delete(ED), mD.delete(aD), vD
      }
    }

    function uD(DD) {
      return TD(DD).concat(vD(DD))
    }
    const yD = Object.hasOwn || ((DD, ED) => nD.call(DD, ED));

    function SD(DD, ED) {
      return DD === ED || !DD && !ED && DD !== DD && ED !== ED
    }
    const {
      getOwnPropertyDescriptor: CD,
      keys: FD
    } = Object;

    function jD(DD, ED) {
      return DD.byteLength === ED.byteLength && HD(new Uint8Array(DD), new Uint8Array(ED))
    }

    function VD(DD, ED, aD) {
      let cD = DD.length;
      if (ED.length !== cD) return !1;
      for (; cD-- > 0;)
        if (!aD.equals(DD[cD], ED[cD], cD, cD, DD, ED, aD)) return !1;
      return !0
    }

    function eD(DD, ED) {
      return DD.byteLength === ED.byteLength && HD(new Uint8Array(DD.buffer, DD.byteOffset, DD.byteLength), new Uint8Array(ED.buffer, ED.byteOffset, ED.byteLength))
    }

    function bD(DD, ED) {
      return SD(DD.getTime(), ED.getTime())
    }

    function WD(DD, ED) {
      return DD.name === ED.name && DD.message === ED.message && DD.cause === ED.cause && DD.stack === ED.stack
    }

    function wD(DD, ED) {
      return DD === ED
    }

    function MD(DD, ED, aD) {
      const cD = DD.size;
      if (cD !== ED.size) return !1;
      if (!cD) return !0;
      const mD = new Array(cD),
        kD = DD.entries();
      let TD, vD, nD = 0;
      for (;
        (TD = kD.next()) && !TD.done;) {
        const cD = ED.entries();
        let kD = !1,
          sD = 0;
        for (;
          (vD = cD.next()) && !vD.done;) {
          if (mD[sD]) {
            sD++;
            continue
          }
          const cD = TD.value,
            ID = vD.value;
          if (aD.equals(cD[0], ID[0], nD, sD, DD, ED, aD) && aD.equals(cD[1], ID[1], cD[0], ID[0], DD, ED, aD)) {
            kD = mD[sD] = !0;
            break
          }
          sD++
        }
        if (!kD) return !1;
        nD++
      }
      return !0
    }
    const AD = SD;

    function PD(DD, ED, aD) {
      const cD = FD(DD);
      let mD = cD.length;
      if (FD(ED).length !== mD) return !1;
      for (; mD-- > 0;)
        if (!rD(DD, ED, aD, cD[mD])) return !1;
      return !0
    }

    function ND(DD, ED, aD) {
      const cD = uD(DD);
      let mD, kD, TD, vD = cD.length;
      if (uD(ED).length !== vD) return !1;
      for (; vD-- > 0;) {
        if (mD = cD[vD], !rD(DD, ED, aD, mD)) return !1;
        if (kD = CD(DD, mD), TD = CD(ED, mD), (kD || TD) && (!kD || !TD || kD.configurable !== TD.configurable || kD.enumerable !== TD.enumerable || kD.writable !== TD.writable)) return !1
      }
      return !0
    }

    function GD(DD, ED) {
      return SD(DD.valueOf(), ED.valueOf())
    }

    function tD(DD, ED) {
      return DD.source === ED.source && DD.flags === ED.flags
    }

    function KD(DD, ED, aD) {
      const cD = DD.size;
      if (cD !== ED.size) return !1;
      if (!cD) return !0;
      const mD = new Array(cD),
        kD = DD.values();
      let TD, vD;
      for (;
        (TD = kD.next()) && !TD.done;) {
        const cD = ED.values();
        let kD = !1,
          nD = 0;
        for (;
          (vD = cD.next()) && !vD.done;) {
          if (!mD[nD] && aD.equals(TD.value, vD.value, TD.value, vD.value, DD, ED, aD)) {
            kD = mD[nD] = !0;
            break
          }
          nD++
        }
        if (!kD) return !1
      }
      return !0
    }

    function HD(DD, ED) {
      let aD = DD.byteLength;
      if (ED.byteLength !== aD || DD.byteOffset !== ED.byteOffset) return !1;
      for (; aD-- > 0;)
        if (DD[aD] !== ED[aD]) return !1;
      return !0
    }

    function QD(DD, ED) {
      return DD.hostname === ED.hostname && DD.pathname === ED.pathname && DD.protocol === ED.protocol && DD.port === ED.port && DD.hash === ED.hash && DD.username === ED.username && DD.password === ED.password
    }

    function rD(DD, ED, aD, cD) {
      return !("_owner" !== cD && "__o" !== cD && "__v" !== cD || !DD.$$typeof && !ED.$$typeof) || yD(ED, cD) && aD.equals(DD[cD], ED[cD], cD, cD, DD, ED, aD)
    }
    const qD = {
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
      BD = Object.prototype.toString;

    function JD(DD) {
      let {
        areArrayBuffersEqual: ED,
        areArraysEqual: aD,
        areDataViewsEqual: cD,
        areDatesEqual: mD,
        areErrorsEqual: kD,
        areFunctionsEqual: TD,
        areMapsEqual: vD,
        areNumbersEqual: nD,
        areObjectsEqual: sD,
        arePrimitiveWrappersEqual: ID,
        areRegExpsEqual: uD,
        areSetsEqual: yD,
        areTypedArraysEqual: SD,
        areUrlsEqual: CD,
        unknownTagComparators: FD
      } = DD;
      return function(DD, jD, VD) {
        if (DD === jD) return !0;
        if (null == DD || null == jD) return !1;
        const eD = typeof DD;
        if (eD !== typeof jD) return !1;
        if ("object" !== eD) return "number" === eD ? nD(DD, jD, VD) : "function" === eD && TD(DD, jD, VD);
        const bD = DD.constructor;
        if (bD !== jD.constructor) return !1;
        if (bD === Object) return sD(DD, jD, VD);
        if (Array.isArray(DD)) return aD(DD, jD, VD);
        if (bD === Date) return mD(DD, jD, VD);
        if (bD === RegExp) return uD(DD, jD, VD);
        if (bD === Map) return vD(DD, jD, VD);
        if (bD === Set) return yD(DD, jD, VD);
        const WD = BD.call(DD);
        if ("[object Date]" === WD) return mD(DD, jD, VD);
        if ("[object RegExp]" === WD) return uD(DD, jD, VD);
        if ("[object Map]" === WD) return vD(DD, jD, VD);
        if ("[object Set]" === WD) return yD(DD, jD, VD);
        if ("[object Object]" === WD) return "function" !== typeof DD.then && "function" !== typeof jD.then && sD(DD, jD, VD);
        if ("[object URL]" === WD) return CD(DD, jD, VD);
        if ("[object Error]" === WD) return kD(DD, jD, VD);
        if ("[object Arguments]" === WD) return sD(DD, jD, VD);
        if (qD[WD]) return SD(DD, jD, VD);
        if ("[object ArrayBuffer]" === WD) return ED(DD, jD, VD);
        if ("[object DataView]" === WD) return cD(DD, jD, VD);
        if ("[object Boolean]" === WD || "[object Number]" === WD || "[object String]" === WD) return ID(DD, jD, VD);
        if (FD) {
          let ED = FD[WD];
          if (!ED) {
            const aD = null != (wD = DD) ? wD[Symbol.toStringTag] : void 0;
            aD && (ED = FD[aD])
          }
          if (ED) return ED(DD, jD, VD)
        }
        var wD;
        return !1
      }
    }
    const RD = XD();
    XD({
      strict: !0
    }), XD({
      circular: !0
    }), XD({
      circular: !0,
      strict: !0
    }), XD({
      createInternalComparator: () => SD
    }), XD({
      strict: !0,
      createInternalComparator: () => SD
    }), XD({
      circular: !0,
      createInternalComparator: () => SD
    }), XD({
      circular: !0,
      createInternalComparator: () => SD,
      strict: !0
    });

    function XD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: ED = !1,
        createInternalComparator: aD,
        createState: cD,
        strict: mD = !1
      } = DD, kD = function(DD) {
        let {
          circular: ED,
          createCustomConfig: aD,
          strict: cD
        } = DD, mD = {
          areArrayBuffersEqual: jD,
          areArraysEqual: cD ? ND : VD,
          areDataViewsEqual: eD,
          areDatesEqual: bD,
          areErrorsEqual: WD,
          areFunctionsEqual: wD,
          areMapsEqual: cD ? sD(MD, ND) : MD,
          areNumbersEqual: AD,
          areObjectsEqual: cD ? ND : PD,
          arePrimitiveWrappersEqual: GD,
          areRegExpsEqual: tD,
          areSetsEqual: cD ? sD(KD, ND) : KD,
          areTypedArraysEqual: cD ? sD(HD, ND) : HD,
          areUrlsEqual: QD,
          unknownTagComparators: void 0
        };
        if (aD && (mD = Object.assign({}, mD, aD(mD))), ED) {
          const DD = ID(mD.areArraysEqual),
            ED = ID(mD.areMapsEqual),
            aD = ID(mD.areObjectsEqual),
            cD = ID(mD.areSetsEqual);
          mD = Object.assign({}, mD, {
            areArraysEqual: DD,
            areMapsEqual: ED,
            areObjectsEqual: aD,
            areSetsEqual: cD
          })
        }
        return mD
      }(DD), TD = JD(kD);
      var vD;
      return function(DD) {
        let {
          circular: ED,
          comparator: aD,
          createState: cD,
          equals: mD,
          strict: kD
        } = DD;
        if (cD) return function(DD, TD) {
          const {
            cache: vD = (ED ? new WeakMap : void 0),
            meta: nD
          } = cD();
          return aD(DD, TD, {
            cache: vD,
            equals: mD,
            meta: nD,
            strict: kD
          })
        };
        if (ED) return function(DD, ED) {
          return aD(DD, ED, {
            cache: new WeakMap,
            equals: mD,
            meta: void 0,
            strict: kD
          })
        };
        const TD = {
          cache: void 0,
          equals: mD,
          meta: void 0,
          strict: kD
        };
        return function(DD, ED) {
          return aD(DD, ED, TD)
        }
      }({
        circular: ED,
        comparator: TD,
        createState: cD,
        equals: aD ? aD(TD) : (vD = TD, function(DD, ED, aD, cD, mD, kD, TD) {
          return vD(DD, ED, TD)
        }),
        strict: mD
      })
    }

    function oD(DD) {
      var ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        aD = -1;
      requestAnimationFrame((function cD(mD) {
        aD < 0 && (aD = mD), mD - aD > ED ? (DD(mD), aD = -1) : function(DD) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(DD)
        }(cD)
      }))
    }

    function LD(DD) {
      return LD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, LD(DD)
    }

    function xD(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || function(DD, ED) {
        if (!DD) return;
        if ("string" === typeof DD) return iD(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === aD && DD.constructor && (aD = DD.constructor.name);
        if ("Map" === aD || "Set" === aD) return Array.from(DD);
        if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return iD(DD, ED)
      }(DD) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function iD(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }

    function zD() {
      var DD = function() {
          return null
        },
        ED = !1,
        aD = function aD(cD) {
          if (!ED) {
            if (Array.isArray(cD)) {
              if (!cD.length) return;
              var mD = xD(cD),
                kD = mD[0],
                TD = mD.slice(1);
              return "number" === typeof kD ? void oD(aD.bind(null, TD), kD) : (aD(kD), void oD(aD.bind(null, TD)))
            }
            "object" === LD(cD) && DD(cD), "function" === typeof cD && cD()
          }
        };
      return {
        stop: function() {
          ED = !0
        },
        start: function(DD) {
          ED = !1, aD(DD)
        },
        subscribe: function(ED) {
          return DD = ED,
            function() {
              DD = function() {
                return null
              }
            }
        }
      }
    }

    function fD(DD) {
      return fD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, fD(DD)
    }

    function lD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function hD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? lD(Object(aD), !0).forEach((function(ED) {
          YD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : lD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function YD(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" !== fD(DD) || null === DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" !== fD(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" === fD(ED) ? ED : String(ED)
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }
    var UD = function(DD) {
        return DD
      },
      pD = function(DD, ED) {
        return Object.keys(ED).reduce((function(aD, cD) {
          return hD(hD({}, aD), {}, YD({}, cD, DD(cD, ED[cD])))
        }), {})
      },
      gD = function(DD, ED, aD) {
        return DD.map((function(DD) {
          return "".concat((cD = DD, cD.replace(/([A-Z])/g, (function(DD) {
            return "-".concat(DD.toLowerCase())
          }))), " ").concat(ED, "ms ").concat(aD);
          var cD
        })).join(",")
      };

    function ZD(DD, ED) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, ED) {
        var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != aD) {
          var cD, mD, kD, TD, vD = [],
            nD = !0,
            sD = !1;
          try {
            if (kD = (aD = aD.call(DD)).next, 0 === ED) {
              if (Object(aD) !== aD) return;
              nD = !1
            } else
              for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
          } catch (DD) {
            sD = !0, mD = DD
          } finally {
            try {
              if (!nD && null != aD.return && (TD = aD.return(), Object(TD) !== TD)) return
            } finally {
              if (sD) throw mD
            }
          }
          return vD
        }
      }(DD, ED) || dD(DD, ED) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function OD(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return DE(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || dD(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dD(DD, ED) {
      if (DD) {
        if ("string" === typeof DD) return DE(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        return "Object" === aD && DD.constructor && (aD = DD.constructor.name), "Map" === aD || "Set" === aD ? Array.from(DD) : "Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD) ? DE(DD, ED) : void 0
      }
    }

    function DE(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }
    var EE = 1e-4,
      aE = function(DD, ED) {
        return [0, 3 * DD, 3 * ED - 6 * DD, 3 * DD - 3 * ED + 1]
      },
      cE = function(DD, ED) {
        return DD.map((function(DD, aD) {
          return DD * Math.pow(ED, aD)
        })).reduce((function(DD, ED) {
          return DD + ED
        }))
      },
      mE = function(DD, ED) {
        return function(aD) {
          var cD = aE(DD, ED);
          return cE(cD, aD)
        }
      },
      kE = function() {
        for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
        var cD = ED[0],
          mD = ED[1],
          kD = ED[2],
          TD = ED[3];
        if (1 === ED.length) switch (ED[0]) {
          case "linear":
            cD = 0, mD = 0, kD = 1, TD = 1;
            break;
          case "ease":
            cD = .25, mD = .1, kD = .25, TD = 1;
            break;
          case "ease-in":
            cD = .42, mD = 0, kD = 1, TD = 1;
            break;
          case "ease-out":
            cD = .42, mD = 0, kD = .58, TD = 1;
            break;
          case "ease-in-out":
            cD = 0, mD = 0, kD = .58, TD = 1;
            break;
          default:
            var vD = ED[0].split("(");
            if ("cubic-bezier" === vD[0] && 4 === vD[1].split(")")[0].split(",").length) {
              var nD = ZD(vD[1].split(")")[0].split(",").map((function(DD) {
                return parseFloat(DD)
              })), 4);
              cD = nD[0], mD = nD[1], kD = nD[2], TD = nD[3]
            }
        } [cD, kD, mD, TD].every((function(DD) {
          return "number" === typeof DD && DD >= 0 && DD <= 1
        }));
        var sD, ID, uD = mE(cD, kD),
          yD = mE(mD, TD),
          SD = (sD = cD, ID = kD, function(DD) {
            var ED = aE(sD, ID),
              aD = [].concat(OD(ED.map((function(DD, ED) {
                return DD * ED
              })).slice(1)), [0]);
            return cE(aD, DD)
          }),
          CD = function(DD) {
            for (var ED, aD = DD > 1 ? 1 : DD, cD = aD, mD = 0; mD < 8; ++mD) {
              var kD = uD(cD) - aD,
                TD = SD(cD);
              if (Math.abs(kD - aD) < EE || TD < EE) return yD(cD);
              cD = (ED = cD - kD / TD) > 1 ? 1 : ED < 0 ? 0 : ED
            }
            return yD(cD)
          };
        return CD.isStepper = !1, CD
      },
      TE = function() {
        for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
        var cD = ED[0];
        if ("string" === typeof cD) switch (cD) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return kE(cD);
          case "spring":
            return function() {
              var DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                ED = DD.stiff,
                aD = void 0 === ED ? 100 : ED,
                cD = DD.damping,
                mD = void 0 === cD ? 8 : cD,
                kD = DD.dt,
                TD = void 0 === kD ? 17 : kD,
                vD = function(DD, ED, cD) {
                  var kD = cD + (-(DD - ED) * aD - cD * mD) * TD / 1e3,
                    vD = cD * TD / 1e3 + DD;
                  return Math.abs(vD - ED) < EE && Math.abs(kD) < EE ? [ED, 0] : [vD, kD]
                };
              return vD.isStepper = !0, vD.dt = TD, vD
            }();
          default:
            if ("cubic-bezier" === cD.split("(")[0]) return kE(cD)
        }
        return "function" === typeof cD ? cD : null
      };

    function vE(DD) {
      return vE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, vE(DD)
    }

    function nE(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return CE(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || SE(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sE(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function IE(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? sE(Object(aD), !0).forEach((function(ED) {
          uE(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : sE(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function uE(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" !== vE(DD) || null === DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" !== vE(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" === vE(ED) ? ED : String(ED)
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function yE(DD, ED) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, ED) {
        var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != aD) {
          var cD, mD, kD, TD, vD = [],
            nD = !0,
            sD = !1;
          try {
            if (kD = (aD = aD.call(DD)).next, 0 === ED) {
              if (Object(aD) !== aD) return;
              nD = !1
            } else
              for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
          } catch (DD) {
            sD = !0, mD = DD
          } finally {
            try {
              if (!nD && null != aD.return && (TD = aD.return(), Object(TD) !== TD)) return
            } finally {
              if (sD) throw mD
            }
          }
          return vD
        }
      }(DD, ED) || SE(DD, ED) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function SE(DD, ED) {
      if (DD) {
        if ("string" === typeof DD) return CE(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        return "Object" === aD && DD.constructor && (aD = DD.constructor.name), "Map" === aD || "Set" === aD ? Array.from(DD) : "Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD) ? CE(DD, ED) : void 0
      }
    }

    function CE(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }
    var FE = function(DD, ED, aD) {
        return DD + (ED - DD) * aD
      },
      jE = function(DD) {
        return DD.from !== DD.to
      },
      VE = function DD(ED, aD, cD) {
        var mD = pD((function(DD, aD) {
          if (jE(aD)) {
            var cD = yE(ED(aD.from, aD.to, aD.bK), 2),
              mD = cD[0],
              kD = cD[1];
            return IE(IE({}, aD), {}, {
              from: mD,
              bK: kD
            })
          }
          return aD
        }), aD);
        return cD < 1 ? pD((function(DD, ED) {
          return jE(ED) ? IE(IE({}, ED), {}, {
            bK: FE(ED.bK, mD[DD].bK, cD),
            from: FE(ED.from, mD[DD].from, cD)
          }) : ED
        }), aD) : DD(ED, mD, cD - 1)
      };
    const eE = function(DD, ED, aD, cD, mD) {
      var kD, TD, vD, nD, sD = (kD = DD, TD = ED, [Object.keys(kD), Object.keys(TD)].reduce((function(DD, ED) {
          return DD.filter((function(DD) {
            return ED.includes(DD)
          }))
        }))),
        ID = sD.reduce((function(aD, cD) {
          return IE(IE({}, aD), {}, uE({}, cD, [DD[cD], ED[cD]]))
        }), {}),
        uD = sD.reduce((function(aD, cD) {
          return IE(IE({}, aD), {}, uE({}, cD, {
            from: DD[cD],
            bK: 0,
            to: ED[cD]
          }))
        }), {}),
        yD = -1,
        SD = function() {
          return null
        };
      return SD = aD.isStepper ? function(cD) {
          vD || (vD = cD);
          var kD = (cD - vD) / aD.dt;
          uD = VE(aD, uD, kD), mD(IE(IE(IE({}, DD), ED), pD((function(DD, ED) {
            return ED.from
          }), uD))), vD = cD, Object.values(uD).filter(jE).length && (yD = requestAnimationFrame(SD))
        } : function(kD) {
          nD || (nD = kD);
          var TD = (kD - nD) / cD,
            vD = pD((function(DD, ED) {
              return FE.apply(void 0, nE(ED).concat([aD(TD)]))
            }), ID);
          if (mD(IE(IE(IE({}, DD), ED), vD)), TD < 1) yD = requestAnimationFrame(SD);
          else {
            var sD = pD((function(DD, ED) {
              return FE.apply(void 0, nE(ED).concat([aD(1)]))
            }), ID);
            mD(IE(IE(IE({}, DD), ED), sD))
          }
        },
        function() {
          return requestAnimationFrame(SD),
            function() {
              cancelAnimationFrame(yD)
            }
        }
    };

    function bE(DD) {
      return bE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, bE(DD)
    }
    var WE = ["children", "Fy", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function wE(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD, cD, mD = {},
          kD = Object.keys(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || (mD[aD] = DD[aD]);
        return mD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }

    function ME(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return AE(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || function(DD, ED) {
        if (!DD) return;
        if ("string" === typeof DD) return AE(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === aD && DD.constructor && (aD = DD.constructor.name);
        if ("Map" === aD || "Set" === aD) return Array.from(DD);
        if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return AE(DD, ED)
      }(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function AE(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }

    function PE(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function NE(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? PE(Object(aD), !0).forEach((function(ED) {
          GE(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : PE(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function GE(DD, ED, aD) {
      return (ED = KE(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function tE(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, KE(cD.key), cD)
      }
    }

    function KE(DD) {
      var ED = function(DD, ED) {
        if ("object" !== bE(DD) || null === DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" !== bE(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" === bE(ED) ? ED : String(ED)
    }

    function HE(DD, ED) {
      return HE = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
        return DD.__proto__ = ED, DD
      }, HE(DD, ED)
    }

    function QE(DD) {
      var ED = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (DD) {
          return !1
        }
      }();
      return function() {
        var aD, cD = BE(DD);
        if (ED) {
          var mD = BE(this).constructor;
          aD = Reflect.construct(cD, arguments, mD)
        } else aD = cD.apply(this, arguments);
        return rE(this, aD)
      }
    }

    function rE(DD, ED) {
      if (ED && ("object" === bE(ED) || "function" === typeof ED)) return ED;
      if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
      return qE(DD)
    }

    function qE(DD) {
      if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return DD
    }

    function BE(DD) {
      return BE = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, BE(DD)
    }
    var JE = function(DD) {
      ! function(DD, ED) {
        if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(ED && ED.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), ED && HE(DD, ED)
      }(TD, DD);
      var ED, aD, mD, kD = QE(TD);

      function TD(DD, ED) {
        var aD;
        ! function(DD, ED) {
          if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
        }(this, TD);
        var cD = (aD = kD.call(this, DD, ED)).props,
          mD = cD.isActive,
          vD = cD.attributeName,
          nD = cD.from,
          sD = cD.to,
          ID = cD.steps,
          uD = cD.children,
          yD = cD.duration;
        if (aD.handleStyleChange = aD.handleStyleChange.bind(qE(aD)), aD.changeStyle = aD.changeStyle.bind(qE(aD)), !mD || yD <= 0) return aD.state = {
          style: {}
        }, "function" === typeof uD && (aD.state = {
          style: sD
        }), rE(aD);
        if (ID && ID.length) aD.state = {
          style: ID[0].style
        };
        else if (nD) {
          if ("function" === typeof uD) return aD.state = {
            style: nD
          }, rE(aD);
          aD.state = {
            style: vD ? GE({}, vD, nD) : nD
          }
        } else aD.state = {
          style: {}
        };
        return aD
      }
      return ED = TD, (aD = [{
        key: "componentDidMount",
        value: function() {
          var DD = this.props,
            ED = DD.isActive,
            aD = DD.canBegin;
          this.mounted = !0, ED && aD && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(DD) {
          var ED = this.props,
            aD = ED.isActive,
            cD = ED.canBegin,
            mD = ED.attributeName,
            kD = ED.shouldReAnimate,
            TD = ED.to,
            vD = ED.from,
            nD = this.state.style;
          if (cD)
            if (aD) {
              if (!(RD(DD.to, TD) && DD.canBegin && DD.isActive)) {
                var sD = !DD.canBegin || !DD.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var ID = sD || kD ? vD : DD.to;
                if (this.state && nD) {
                  var uD = {
                    style: mD ? GE({}, mD, ID) : ID
                  };
                  (mD && nD[mD] !== ID || !mD && nD !== ID) && this.setState(uD)
                }
                this.runAnimation(NE(NE({}, this.props), {}, {
                  from: ID,
                  Fy: 0
                }))
              }
            } else {
              var yD = {
                style: mD ? GE({}, mD, TD) : TD
              };
              this.state && nD && (mD && nD[mD] !== TD || !mD && nD !== TD) && this.setState(yD)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var DD = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), DD && DD()
        }
      }, {
        key: "handleStyleChange",
        value: function(DD) {
          this.changeStyle(DD)
        }
      }, {
        key: "changeStyle",
        value: function(DD) {
          this.mounted && this.setState({
            style: DD
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(DD) {
          var ED = this,
            aD = DD.from,
            cD = DD.to,
            mD = DD.duration,
            kD = DD.easing,
            TD = DD.Fy,
            vD = DD.onAnimationEnd,
            nD = DD.onAnimationStart,
            sD = eE(aD, cD, TE(kD), mD, this.changeStyle);
          this.manager.start([nD, TD, function() {
            ED.stopJSAnimation = sD()
          }, mD, vD])
        }
      }, {
        key: "runStepAnimation",
        value: function(DD) {
          var ED = this,
            aD = DD.steps,
            cD = DD.Fy,
            mD = DD.onAnimationStart,
            kD = aD[0],
            TD = kD.style,
            vD = kD.duration,
            nD = void 0 === vD ? 0 : vD;
          return this.manager.start([mD].concat(ME(aD.reduce((function(DD, cD, mD) {
            if (0 === mD) return DD;
            var kD = cD.duration,
              TD = cD.easing,
              vD = void 0 === TD ? "ease" : TD,
              nD = cD.style,
              sD = cD.properties,
              ID = cD.onAnimationEnd,
              uD = mD > 0 ? aD[mD - 1] : cD,
              yD = sD || Object.keys(nD);
            if ("function" === typeof vD || "spring" === vD) return [].concat(ME(DD), [ED.runJSAnimation.bind(ED, {
              from: uD.style,
              to: nD,
              duration: kD,
              easing: vD
            }), kD]);
            var SD = gD(yD, kD, vD),
              CD = NE(NE(NE({}, uD.style), nD), {}, {
                transition: SD
              });
            return [].concat(ME(DD), [CD, kD, ID]).filter(UD)
          }), [TD, Math.max(nD, cD)])), [DD.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(DD) {
          this.manager || (this.manager = zD());
          var ED = DD.Fy,
            aD = DD.duration,
            cD = DD.attributeName,
            mD = DD.to,
            kD = DD.easing,
            TD = DD.onAnimationStart,
            vD = DD.onAnimationEnd,
            nD = DD.steps,
            sD = DD.children,
            ID = this.manager;
          if (this.unSubscribe = ID.subscribe(this.handleStyleChange), "function" !== typeof kD && "function" !== typeof sD && "spring" !== kD)
            if (nD.length > 1) this.runStepAnimation(DD);
            else {
              var uD = cD ? GE({}, cD, mD) : mD,
                yD = gD(Object.keys(uD), aD, kD);
              ID.start([TD, ED, NE(NE({}, uD), {}, {
                transition: yD
              }), aD, vD])
            }
          else this.runJSAnimation(DD)
        }
      }, {
        key: "render",
        value: function() {
          var DD = this.props,
            ED = DD.children,
            aD = (DD.Fy, DD.duration),
            mD = (DD.attributeName, DD.easing, DD.isActive),
            kD = (DD.steps, DD.from, DD.to, DD.canBegin, DD.onAnimationEnd, DD.shouldReAnimate, DD.onAnimationReStart, wE(DD, WE)),
            TD = cD.Children.count(ED),
            vD = this.state.style;
          if ("function" === typeof ED) return ED(vD);
          if (!mD || 0 === TD || aD <= 0) return ED;
          var nD = function(DD) {
            var ED = DD.props,
              aD = ED.style,
              mD = void 0 === aD ? {} : aD,
              TD = ED.className;
            return (0, cD.cloneElement)(DD, NE(NE({}, kD), {}, {
              style: NE(NE({}, mD), vD),
              className: TD
            }))
          };
          return 1 === TD ? nD(cD.Children.only(ED)) : cD.createElement("div", null, cD.Children.map(ED, (function(DD) {
            return nD(DD)
          })))
        }
      }]) && tE(ED.prototype, aD), mD && tE(ED, mD), Object.defineProperty(ED, "prototype", {
        writable: !1
      }), TD
    }(cD.PureComponent);
    JE.displayName = "Animate", JE.defaultProps = {
      Fy: 0,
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
    }, JE.propTypes = {
      from: kD().oneOfType([kD().object, kD().string]),
      to: kD().oneOfType([kD().object, kD().string]),
      attributeName: kD().string,
      duration: kD().number,
      Fy: kD().number,
      easing: kD().oneOfType([kD().string, kD().func]),
      steps: kD().arrayOf(kD().shape({
        duration: kD().number.isRequired,
        style: kD().object.isRequired,
        easing: kD().oneOfType([kD().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), kD().func]),
        properties: kD().arrayOf("string"),
        onAnimationEnd: kD().func
      })),
      children: kD().oneOfType([kD().node, kD().func]),
      isActive: kD().bool,
      canBegin: kD().bool,
      onAnimationEnd: kD().func,
      shouldReAnimate: kD().bool,
      onAnimationStart: kD().func,
      onAnimationReStart: kD().func
    };
    const RE = JE
  },
  10185: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => xD
    });
    var cD, mD = aD(70),
      kD = aD(8868),
      TD = aD(9922),
      vD = aD(9091),
      nD = aD.n(vD),
      sD = aD(9967),
      ID = aD.n(sD),
      uD = aD(9241),
      yD = aD.n(uD),
      SD = aD(8985),
      CD = aD.n(SD),
      FD = aD(10003),
      jD = aD.n(FD),
      VD = aD(10180),
      eD = aD(9906),
      bD = aD(9772),
      WD = aD(10093),
      wD = aD(9781),
      MD = aD(8966),
      AD = aD(9943),
      PD = aD(9258),
      ND = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      GD = ["key"];

    function tD(DD) {
      return tD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, tD(DD)
    }

    function KD(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, cD)) {
            if (ED.indexOf(cD) >= 0) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }

    function HD() {
      return HD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, HD.apply(this, arguments)
    }

    function QD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function rD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? QD(Object(aD), !0).forEach((function(ED) {
          oD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : QD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function qD(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, LD(cD.key), cD)
      }
    }

    function BD(DD, ED, aD) {
      return ED = RD(ED),
        function(DD, ED) {
          if (ED && ("object" === tD(ED) || "function" === typeof ED)) return ED;
          if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, JD() ? Reflect.construct(ED, aD || [], RD(DD).constructor) : ED.apply(DD, aD))
    }

    function JD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (JD = function() {
        return !!DD
      })()
    }

    function RD(DD) {
      return RD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, RD(DD)
    }

    function XD(DD, ED) {
      return XD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
        return DD.__proto__ = ED, DD
      }, XD(DD, ED)
    }

    function oD(DD, ED, aD) {
      return (ED = LD(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function LD(DD) {
      var ED = function(DD, ED) {
        if ("object" != tD(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != tD(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == tD(ED) ? ED : ED + ""
    }
    var xD = function(DD) {
      function ED() {
        var DD;
        ! function(DD, ED) {
          if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
        }(this, ED);
        for (var aD = arguments.length, cD = new Array(aD), mD = 0; mD < aD; mD++) cD[mD] = arguments[mD];
        return oD(DD = BD(this, ED, [].concat(cD)), "state", {
          isAnimationFinished: !0
        }), oD(DD, "id", (0, MD.O)("recharts-area-")), oD(DD, "handleAnimationEnd", (function() {
          var ED = DD.props.onAnimationEnd;
          DD.setState({
            isAnimationFinished: !0
          }), nD()(ED) && ED()
        })), oD(DD, "handleAnimationStart", (function() {
          var ED = DD.props.onAnimationStart;
          DD.setState({
            isAnimationFinished: !1
          }), nD()(ED) && ED()
        })), DD
      }
      return function(DD, ED) {
        if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(ED && ED.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), ED && XD(DD, ED)
      }(ED, DD), aD = ED, cD = [{
        key: "renderDots",
        value: function(DD, aD, cD) {
          var kD = this.props.isAnimationActive,
            TD = this.state.isAnimationFinished;
          if (kD && !TD) return null;
          var vD = this.props,
            nD = vD.dot,
            sD = vD.points,
            ID = vD.dataKey,
            uD = (0, PD.e)(this.props, !1),
            yD = (0, PD.e)(nD, !0),
            SD = sD.map((function(DD, aD) {
              var cD = rD(rD(rD({
                key: "dot-".concat(aD),
                r: 3
              }, uD), yD), {}, {
                index: aD,
                cx: DD.x,
                cy: DD.y,
                dataKey: ID,
                value: DD.value,
                payload: DD.payload,
                points: sD
              });
              return ED.renderDotItem(nD, cD)
            })),
            CD = {
              clipPath: DD ? "url(#clipPath-".concat(aD ? "" : "dots-").concat(cD, ")") : null
            };
          return mD.createElement(bD.b, HD({
            className: "recharts-area-dots"
          }, CD), SD)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(DD) {
          var ED = this.props,
            aD = ED.baseLine,
            cD = ED.points,
            kD = ED.strokeWidth,
            TD = cD[0].x,
            vD = cD[cD.length - 1].x,
            nD = DD * Math.abs(TD - vD),
            sD = ID()(cD.map((function(DD) {
              return DD.y || 0
            })));
          return (0, MD.E)(aD) && "number" === typeof aD ? sD = Math.max(aD, sD) : aD && Array.isArray(aD) && aD.length && (sD = Math.max(ID()(aD.map((function(DD) {
            return DD.y || 0
          }))), sD)), (0, MD.E)(sD) ? mD.createElement("rect", {
            x: TD < vD ? TD : TD - nD,
            y: 0,
            width: nD,
            height: Math.floor(sD + (kD ? parseInt("".concat(kD), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(DD) {
          var ED = this.props,
            aD = ED.baseLine,
            cD = ED.points,
            kD = ED.strokeWidth,
            TD = cD[0].y,
            vD = cD[cD.length - 1].y,
            nD = DD * Math.abs(TD - vD),
            sD = ID()(cD.map((function(DD) {
              return DD.x || 0
            })));
          return (0, MD.E)(aD) && "number" === typeof aD ? sD = Math.max(aD, sD) : aD && Array.isArray(aD) && aD.length && (sD = Math.max(ID()(aD.map((function(DD) {
            return DD.x || 0
          }))), sD)), (0, MD.E)(sD) ? mD.createElement("rect", {
            x: 0,
            y: TD < vD ? TD : TD - nD,
            width: sD + (kD ? parseInt("".concat(kD), 10) : 1),
            height: Math.floor(nD)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(DD) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(DD) : this.renderHorizontalRect(DD)
        }
      }, {
        key: "renderAreaStatically",
        value: function(DD, ED, aD, cD) {
          var kD = this.props,
            TD = kD.layout,
            vD = kD.type,
            nD = kD.stroke,
            sD = kD.connectNulls,
            ID = kD.isRange,
            uD = (kD.ref, KD(kD, ND));
          return mD.createElement(bD.b, {
            clipPath: aD ? "url(#clipPath-".concat(cD, ")") : null
          }, mD.createElement(VD.c, HD({}, (0, PD.e)(uD, !0), {
            points: DD,
            connectNulls: sD,
            type: vD,
            baseLine: ED,
            layout: TD,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== nD && mD.createElement(VD.c, HD({}, (0, PD.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: TD,
            type: vD,
            connectNulls: sD,
            fill: "none",
            points: DD
          })), "none" !== nD && ID && mD.createElement(VD.c, HD({}, (0, PD.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: TD,
            type: vD,
            connectNulls: sD,
            fill: "none",
            points: ED
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(DD, ED) {
          var aD = this,
            cD = this.props,
            kD = cD.points,
            vD = cD.baseLine,
            nD = cD.isAnimationActive,
            sD = cD.animationBegin,
            ID = cD.animationDuration,
            uD = cD.animationEasing,
            SD = cD.animationId,
            FD = this.state,
            jD = FD.prevPoints,
            VD = FD.prevBaseLine;
          return mD.createElement(TD.b, {
            Fy: sD,
            duration: ID,
            isActive: nD,
            easing: uD,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(SD),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(cD) {
            var TD = cD.t;
            if (jD) {
              var nD, sD = jD.length / kD.length,
                ID = kD.map((function(DD, ED) {
                  var aD = Math.floor(ED * sD);
                  if (jD[aD]) {
                    var cD = jD[aD],
                      mD = (0, MD.y)(cD.x, DD.x),
                      kD = (0, MD.y)(cD.y, DD.y);
                    return rD(rD({}, DD), {}, {
                      x: mD(TD),
                      y: kD(TD)
                    })
                  }
                  return DD
                }));
              return nD = (0, MD.E)(vD) && "number" === typeof vD ? (0, MD.y)(VD, vD)(TD) : yD()(vD) || CD()(vD) ? (0, MD.y)(VD, 0)(TD) : vD.map((function(DD, ED) {
                var aD = Math.floor(ED * sD);
                if (VD[aD]) {
                  var cD = VD[aD],
                    mD = (0, MD.y)(cD.x, DD.x),
                    kD = (0, MD.y)(cD.y, DD.y);
                  return rD(rD({}, DD), {}, {
                    x: mD(TD),
                    y: kD(TD)
                  })
                }
                return DD
              })), aD.renderAreaStatically(ID, nD, DD, ED)
            }
            return mD.createElement(bD.b, null, mD.createElement("defs", null, mD.createElement("clipPath", {
              id: "animationClipPath-".concat(ED)
            }, aD.renderClipRect(TD))), mD.createElement(bD.b, {
              clipPath: "url(#animationClipPath-".concat(ED, ")")
            }, aD.renderAreaStatically(kD, vD, DD, ED)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(DD, ED) {
          var aD = this.props,
            cD = aD.points,
            mD = aD.baseLine,
            kD = aD.isAnimationActive,
            TD = this.state,
            vD = TD.prevPoints,
            nD = TD.prevBaseLine,
            sD = TD.totalLength;
          return kD && cD && cD.length && (!vD && sD > 0 || !jD()(vD, cD) || !jD()(nD, mD)) ? this.renderAreaWithAnimation(DD, ED) : this.renderAreaStatically(cD, mD, DD, ED)
        }
      }, {
        key: "render",
        value: function() {
          var DD, ED = this.props,
            aD = ED.hide,
            cD = ED.dot,
            TD = ED.points,
            vD = ED.className,
            nD = ED.top,
            sD = ED.left,
            ID = ED.xAxis,
            uD = ED.yAxis,
            SD = ED.width,
            CD = ED.height,
            FD = ED.isAnimationActive,
            jD = ED.id;
          if (aD || !TD || !TD.length) return null;
          var VD = this.state.isAnimationFinished,
            eD = 1 === TD.length,
            wD = (0, kD.d)("recharts-area", vD),
            MD = ID && ID.allowDataOverflow,
            AD = uD && uD.allowDataOverflow,
            ND = MD || AD,
            GD = yD()(jD) ? this.id : jD,
            tD = null !== (DD = (0, PD.e)(cD, !1)) && void 0 !== DD ? DD : {
              r: 3,
              strokeWidth: 2
            },
            KD = tD.r,
            HD = void 0 === KD ? 3 : KD,
            QD = tD.strokeWidth,
            rD = void 0 === QD ? 2 : QD,
            qD = ((0, PD.m)(cD) ? cD : {}).clipDot,
            BD = void 0 === qD || qD,
            JD = 2 * HD + rD;
          return mD.createElement(bD.b, {
            className: wD
          }, MD || AD ? mD.createElement("defs", null, mD.createElement("clipPath", {
            id: "clipPath-".concat(GD)
          }, mD.createElement("rect", {
            x: MD ? sD : sD - SD / 2,
            y: AD ? nD : nD - CD / 2,
            width: MD ? SD : 2 * SD,
            height: AD ? CD : 2 * CD
          })), !BD && mD.createElement("clipPath", {
            id: "clipPath-dots-".concat(GD)
          }, mD.createElement("rect", {
            x: sD - JD / 2,
            y: nD - JD / 2,
            width: SD + JD,
            height: CD + JD
          }))) : null, eD ? null : this.renderArea(ND, GD), (cD || eD) && this.renderDots(ND, BD, GD), (!FD || VD) && WD.e.renderCallByParent(this.props, TD))
        }
      }], vD = [{
        key: "getDerivedStateFromProps",
        value: function(DD, ED) {
          return DD.animationId !== ED.prevAnimationId ? {
            prevAnimationId: DD.animationId,
            curPoints: DD.points,
            curBaseLine: DD.baseLine,
            prevPoints: ED.curPoints,
            prevBaseLine: ED.curBaseLine
          } : DD.points !== ED.curPoints || DD.baseLine !== ED.curBaseLine ? {
            curPoints: DD.points,
            curBaseLine: DD.baseLine
          } : null
        }
      }], cD && qD(aD.prototype, cD), vD && qD(aD, vD), Object.defineProperty(aD, "prototype", {
        writable: !1
      }), aD;
      var aD, cD, vD
    }(mD.PureComponent);
    cD = xD, oD(xD, "displayName", "Area"), oD(xD, "defaultProps", {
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
      isAnimationActive: !wD.e.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), oD(xD, "getBaseValue", (function(DD, ED, aD, cD) {
      var mD = DD.layout,
        kD = DD.baseValue,
        TD = ED.props.baseValue,
        vD = null !== TD && void 0 !== TD ? TD : kD;
      if ((0, MD.E)(vD) && "number" === typeof vD) return vD;
      var nD = "horizontal" === mD ? cD : aD,
        sD = nD.scale.domain();
      if ("number" === nD.type) {
        var ID = Math.max(sD[0], sD[1]),
          uD = Math.min(sD[0], sD[1]);
        return "dataMin" === vD ? uD : "dataMax" === vD || ID < 0 ? ID : Math.max(Math.min(sD[0], sD[1]), 0)
      }
      return "dataMin" === vD ? sD[0] : "dataMax" === vD ? sD[1] : sD[0]
    })), oD(xD, "getComposedData", (function(DD) {
      var ED, aD = DD.props,
        mD = DD.item,
        kD = DD.xAxis,
        TD = DD.yAxis,
        vD = DD.xAxisTicks,
        nD = DD.yAxisTicks,
        sD = DD.bandSize,
        ID = DD.dataKey,
        uD = DD.stackedData,
        yD = DD.dataStartIndex,
        SD = DD.displayedData,
        CD = DD.offset,
        FD = aD.layout,
        jD = uD && uD.length,
        VD = cD.getBaseValue(aD, mD, kD, TD),
        eD = "horizontal" === FD,
        bD = !1,
        WD = SD.map((function(DD, ED) {
          var aD;
          jD ? aD = uD[yD + ED] : (aD = (0, AD.X)(DD, ID), Array.isArray(aD) ? bD = !0 : aD = [VD, aD]);
          var cD = null == aD[1] || jD && null == (0, AD.X)(DD, ID);
          return eD ? {
            x: (0, AD.E)({
              axis: kD,
              ticks: vD,
              bandSize: sD,
              entry: DD,
              index: ED
            }),
            y: cD ? null : TD.scale(aD[1]),
            value: aD,
            payload: DD
          } : {
            x: cD ? null : kD.scale(aD[1]),
            y: (0, AD.E)({
              axis: TD,
              ticks: nD,
              bandSize: sD,
              entry: DD,
              index: ED
            }),
            value: aD,
            payload: DD
          }
        }));
      return ED = jD || bD ? WD.map((function(DD) {
        var ED = Array.isArray(DD.value) ? DD.value[0] : null;
        return eD ? {
          x: DD.x,
          y: null != ED && null != DD.y ? TD.scale(ED) : null
        } : {
          x: null != ED ? kD.scale(ED) : null,
          y: DD.y
        }
      })) : eD ? TD.scale(VD) : kD.scale(VD), rD({
        points: WD,
        baseLine: ED,
        layout: FD,
        isRange: bD
      }, CD)
    })), oD(xD, "renderDotItem", (function(DD, ED) {
      var aD;
      if (mD.isValidElement(DD)) aD = mD.cloneElement(DD, ED);
      else if (nD()(DD)) aD = DD(ED);
      else {
        var cD = (0, kD.d)("recharts-area-dot", "boolean" !== typeof DD ? DD.className : ""),
          TD = ED.key,
          vD = KD(ED, GD);
        aD = mD.createElement(eD.c, HD({}, vD, {
          key: TD,
          className: cD
        }))
      }
      return aD
    }))
  },
  10087: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => hD
    });
    var cD = aD(70),
      mD = aD(8868),
      kD = aD(9922),
      TD = aD(10003),
      vD = aD.n(TD),
      nD = aD(9241),
      sD = aD.n(nD),
      ID = aD(9772),
      uD = aD(10017),
      yD = aD(10090),
      SD = aD(10093),
      CD = aD(8966),
      FD = aD(9258),
      jD = aD(9781),
      VD = aD(9943),
      eD = aD(9278),
      bD = aD(9763),
      WD = aD(10101),
      wD = ["x", "y"];

    function MD(DD) {
      return MD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, MD(DD)
    }

    function AD() {
      return AD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, AD.apply(this, arguments)
    }

    function PD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function ND(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? PD(Object(aD), !0).forEach((function(ED) {
          GD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : PD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function GD(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != MD(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != MD(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == MD(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function tD(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, cD)) {
            if (ED.indexOf(cD) >= 0) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }

    function KD(DD, ED) {
      var aD = DD.x,
        cD = DD.y,
        mD = tD(DD, wD),
        kD = "".concat(aD),
        TD = parseInt(kD, 10),
        vD = "".concat(cD),
        nD = parseInt(vD, 10),
        sD = "".concat(ED.height || mD.height),
        ID = parseInt(sD, 10),
        uD = "".concat(ED.width || mD.width),
        yD = parseInt(uD, 10);
      return ND(ND(ND(ND(ND({}, ED), mD), TD ? {
        x: TD
      } : {}), nD ? {
        y: nD
      } : {}), {}, {
        height: ID,
        width: yD,
        name: ED.name,
        radius: ED.radius
      })
    }

    function HD(DD) {
      return cD.createElement(WD.d, AD({
        shapeType: "rectangle",
        propTransformer: KD,
        activeClassName: "recharts-active-bar"
      }, DD))
    }
    var QD, rD = ["value", "background"];

    function qD(DD) {
      return qD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, qD(DD)
    }

    function BD(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, cD)) {
            if (ED.indexOf(cD) >= 0) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }

    function JD() {
      return JD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, JD.apply(this, arguments)
    }

    function RD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function XD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? RD(Object(aD), !0).forEach((function(ED) {
          fD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : RD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function oD(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, lD(cD.key), cD)
      }
    }

    function LD(DD, ED, aD) {
      return ED = iD(ED),
        function(DD, ED) {
          if (ED && ("object" === qD(ED) || "function" === typeof ED)) return ED;
          if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, xD() ? Reflect.construct(ED, aD || [], iD(DD).constructor) : ED.apply(DD, aD))
    }

    function xD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (xD = function() {
        return !!DD
      })()
    }

    function iD(DD) {
      return iD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, iD(DD)
    }

    function zD(DD, ED) {
      return zD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
        return DD.__proto__ = ED, DD
      }, zD(DD, ED)
    }

    function fD(DD, ED, aD) {
      return (ED = lD(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function lD(DD) {
      var ED = function(DD, ED) {
        if ("object" != qD(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != qD(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == qD(ED) ? ED : ED + ""
    }
    var hD = function(DD) {
      function ED() {
        var DD;
        ! function(DD, ED) {
          if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
        }(this, ED);
        for (var aD = arguments.length, cD = new Array(aD), mD = 0; mD < aD; mD++) cD[mD] = arguments[mD];
        return fD(DD = LD(this, ED, [].concat(cD)), "state", {
          isAnimationFinished: !1
        }), fD(DD, "id", (0, CD.O)("recharts-bar-")), fD(DD, "handleAnimationEnd", (function() {
          var ED = DD.props.onAnimationEnd;
          DD.setState({
            isAnimationFinished: !0
          }), ED && ED()
        })), fD(DD, "handleAnimationStart", (function() {
          var ED = DD.props.onAnimationStart;
          DD.setState({
            isAnimationFinished: !1
          }), ED && ED()
        })), DD
      }
      return function(DD, ED) {
        if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(ED && ED.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), ED && zD(DD, ED)
      }(ED, DD), aD = ED, TD = [{
        key: "renderRectanglesStatically",
        value: function(DD) {
          var ED = this,
            aD = this.props,
            mD = aD.shape,
            kD = aD.dataKey,
            TD = aD.activeIndex,
            vD = aD.activeBar,
            nD = (0, FD.e)(this.props, !1);
          return DD && DD.map((function(DD, aD) {
            var sD = aD === TD,
              uD = sD ? vD : mD,
              yD = XD(XD(XD({}, nD), DD), {}, {
                isActive: sD,
                option: uD,
                index: aD,
                dataKey: kD,
                onAnimationStart: ED.handleAnimationStart,
                onAnimationEnd: ED.handleAnimationEnd
              });
            return cD.createElement(ID.b, JD({
              className: "recharts-bar-rectangle"
            }, (0, eD.p)(ED.props, DD, aD), {
              key: "rectangle-".concat(null === DD || void 0 === DD ? void 0 : DD.x, "-").concat(null === DD || void 0 === DD ? void 0 : DD.y, "-").concat(null === DD || void 0 === DD ? void 0 : DD.value, "-").concat(aD)
            }), cD.createElement(HD, yD))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var DD = this,
            ED = this.props,
            aD = ED.data,
            mD = ED.layout,
            TD = ED.isAnimationActive,
            vD = ED.animationBegin,
            nD = ED.animationDuration,
            sD = ED.animationEasing,
            uD = ED.animationId,
            yD = this.state.prevData;
          return cD.createElement(kD.b, {
            Fy: vD,
            duration: nD,
            isActive: TD,
            easing: sD,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(uD),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(ED) {
            var kD = ED.t,
              TD = aD.map((function(DD, ED) {
                var aD = yD && yD[ED];
                if (aD) {
                  var cD = (0, CD.y)(aD.x, DD.x),
                    TD = (0, CD.y)(aD.y, DD.y),
                    vD = (0, CD.y)(aD.width, DD.width),
                    nD = (0, CD.y)(aD.height, DD.height);
                  return XD(XD({}, DD), {}, {
                    x: cD(kD),
                    y: TD(kD),
                    width: vD(kD),
                    height: nD(kD)
                  })
                }
                if ("horizontal" === mD) {
                  var sD = (0, CD.y)(0, DD.height)(kD);
                  return XD(XD({}, DD), {}, {
                    y: DD.y + DD.height - sD,
                    height: sD
                  })
                }
                var ID = (0, CD.y)(0, DD.width)(kD);
                return XD(XD({}, DD), {}, {
                  width: ID
                })
              }));
            return cD.createElement(ID.b, null, DD.renderRectanglesStatically(TD))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var DD = this.props,
            ED = DD.data,
            aD = DD.isAnimationActive,
            cD = this.state.prevData;
          return !(aD && ED && ED.length) || cD && vD()(cD, ED) ? this.renderRectanglesStatically(ED) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var DD = this,
            ED = this.props,
            aD = ED.data,
            mD = ED.dataKey,
            kD = ED.activeIndex,
            TD = (0, FD.e)(this.props.background, !1);
          return aD.map((function(ED, aD) {
            ED.value;
            var vD = ED.background,
              nD = BD(ED, rD);
            if (!vD) return null;
            var sD = XD(XD(XD(XD(XD({}, nD), {}, {
              fill: "#eee"
            }, vD), TD), (0, eD.p)(DD.props, ED, aD)), {}, {
              onAnimationStart: DD.handleAnimationStart,
              onAnimationEnd: DD.handleAnimationEnd,
              dataKey: mD,
              index: aD,
              className: "recharts-bar-background-rectangle"
            });
            return cD.createElement(HD, JD({
              key: "background-bar-".concat(aD),
              option: DD.props.background,
              isActive: aD === kD
            }, sD))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(DD, ED) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var aD = this.props,
            mD = aD.data,
            kD = aD.xAxis,
            TD = aD.yAxis,
            vD = aD.layout,
            nD = aD.children,
            sD = (0, FD.f)(nD, uD.c);
          if (!sD) return null;
          var yD = "vertical" === vD ? mD[0].height / 2 : mD[0].width / 2,
            SD = function(DD, ED) {
              var aD = Array.isArray(DD.value) ? DD.value[1] : DD.value;
              return {
                x: DD.x,
                y: DD.y,
                value: aD,
                errorVal: (0, VD.X)(DD, ED)
              }
            },
            CD = {
              clipPath: DD ? "url(#clipPath-".concat(ED, ")") : null
            };
          return cD.createElement(ID.b, CD, sD.map((function(DD) {
            return cD.cloneElement(DD, {
              key: "error-bar-".concat(ED, "-").concat(DD.props.dataKey),
              data: mD,
              xAxis: kD,
              yAxis: TD,
              layout: vD,
              offset: yD,
              dataPointFormatter: SD
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var DD = this.props,
            ED = DD.hide,
            aD = DD.data,
            kD = DD.className,
            TD = DD.xAxis,
            vD = DD.yAxis,
            nD = DD.left,
            uD = DD.top,
            yD = DD.width,
            CD = DD.height,
            FD = DD.isAnimationActive,
            jD = DD.background,
            VD = DD.id;
          if (ED || !aD || !aD.length) return null;
          var eD = this.state.isAnimationFinished,
            bD = (0, mD.d)("recharts-bar", kD),
            WD = TD && TD.allowDataOverflow,
            wD = vD && vD.allowDataOverflow,
            MD = WD || wD,
            AD = sD()(VD) ? this.id : VD;
          return cD.createElement(ID.b, {
            className: bD
          }, WD || wD ? cD.createElement("defs", null, cD.createElement("clipPath", {
            id: "clipPath-".concat(AD)
          }, cD.createElement("rect", {
            x: WD ? nD : nD - yD / 2,
            y: wD ? uD : uD - CD / 2,
            width: WD ? yD : 2 * yD,
            height: wD ? CD : 2 * CD
          }))) : null, cD.createElement(ID.b, {
            className: "recharts-bar-rectangles",
            clipPath: MD ? "url(#clipPath-".concat(AD, ")") : null
          }, jD ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(MD, AD), (!FD || eD) && SD.e.renderCallByParent(this.props, aD))
        }
      }], nD = [{
        key: "getDerivedStateFromProps",
        value: function(DD, ED) {
          return DD.animationId !== ED.prevAnimationId ? {
            prevAnimationId: DD.animationId,
            curData: DD.data,
            prevData: ED.curData
          } : DD.data !== ED.curData ? {
            curData: DD.data
          } : null
        }
      }], TD && oD(aD.prototype, TD), nD && oD(aD, nD), Object.defineProperty(aD, "prototype", {
        writable: !1
      }), aD;
      var aD, TD, nD
    }(cD.PureComponent);
    QD = hD, fD(hD, "displayName", "Bar"), fD(hD, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !jD.e.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), fD(hD, "getComposedData", (function(DD) {
      var ED = DD.props,
        aD = DD.item,
        cD = DD.barPosition,
        mD = DD.bandSize,
        kD = DD.xAxis,
        TD = DD.yAxis,
        vD = DD.xAxisTicks,
        nD = DD.yAxisTicks,
        sD = DD.stackedData,
        ID = DD.dataStartIndex,
        uD = DD.displayedData,
        SD = DD.offset,
        jD = (0, VD.o)(cD, aD);
      if (!jD) return null;
      var eD = ED.layout,
        WD = aD.type.defaultProps,
        wD = void 0 !== WD ? XD(XD({}, WD), aD.props) : aD.props,
        MD = wD.dataKey,
        AD = wD.children,
        PD = wD.minPointSize,
        ND = "horizontal" === eD ? TD : kD,
        GD = sD ? ND.scale.domain() : null,
        tD = (0, VD.w)({
          numericAxis: ND
        }),
        KD = (0, FD.f)(AD, yD.e),
        HD = uD.map((function(DD, ED) {
          var cD, uD, yD, SD, FD, WD;
          sD ? cD = (0, VD.gb)(sD[ID + ED], GD) : (cD = (0, VD.X)(DD, MD), Array.isArray(cD) || (cD = [tD, cD]));
          var wD = function(DD) {
            var ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(aD, cD) {
              if ("number" === typeof DD) return DD;
              var mD = (0, CD.E)(aD) || (0, CD.A)(aD);
              return mD ? DD(aD, cD) : (mD || (0, bD.d)(!1), ED)
            }
          }(PD, QD.defaultProps.minPointSize)(cD[1], ED);
          if ("horizontal" === eD) {
            var AD, ND = [TD.scale(cD[0]), TD.scale(cD[1])],
              HD = ND[0],
              rD = ND[1];
            uD = (0, VD.A)({
              axis: kD,
              ticks: vD,
              bandSize: mD,
              offset: jD.offset,
              entry: DD,
              index: ED
            }), yD = null !== (AD = null !== rD && void 0 !== rD ? rD : HD) && void 0 !== AD ? AD : void 0, SD = jD.size;
            var qD = HD - rD;
            if (FD = Number.isNaN(qD) ? 0 : qD, WD = {
                x: uD,
                y: TD.y,
                width: SD,
                height: TD.height
              }, Math.abs(wD) > 0 && Math.abs(FD) < Math.abs(wD)) {
              var BD = (0, CD.L)(FD || wD) * (Math.abs(wD) - Math.abs(FD));
              yD -= BD, FD += BD
            }
          } else {
            var JD = [kD.scale(cD[0]), kD.scale(cD[1])],
              RD = JD[0],
              oD = JD[1];
            if (uD = RD, yD = (0, VD.A)({
                axis: TD,
                ticks: nD,
                bandSize: mD,
                offset: jD.offset,
                entry: DD,
                index: ED
              }), SD = oD - RD, FD = jD.size, WD = {
                x: kD.x,
                y: yD,
                width: kD.width,
                height: FD
              }, Math.abs(wD) > 0 && Math.abs(SD) < Math.abs(wD)) SD += (0, CD.L)(SD || wD) * (Math.abs(wD) - Math.abs(SD))
          }
          return XD(XD(XD({}, DD), {}, {
            x: uD,
            y: yD,
            width: SD,
            height: FD,
            value: sD ? cD : cD[1],
            payload: DD,
            background: WD
          }, KD && KD[ED] && KD[ED].props), {}, {
            tooltipPayload: [(0, VD.U)(aD, DD)],
            tooltipPosition: {
              x: uD + SD / 2,
              y: yD + FD / 2
            }
          })
        }));
      return XD({
        data: HD,
        layout: eD
      }, SD)
    }))
  },
  10199: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => qD
    });
    var cD = aD(70),
      mD = aD(9091),
      kD = aD.n(mD),
      TD = aD(9003),
      vD = aD.n(TD),
      nD = aD(8868),
      sD = aD(9269),
      ID = aD(9772),
      uD = aD(9926),
      yD = aD(10032),
      SD = aD(8966),
      CD = aD(9278),
      FD = aD(9258),
      jD = aD(10204),
      VD = ["viewBox"],
      eD = ["viewBox"],
      bD = ["ticks"];

    function WD(DD) {
      return WD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, WD(DD)
    }

    function wD() {
      return wD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, wD.apply(this, arguments)
    }

    function MD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function AD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? MD(Object(aD), !0).forEach((function(ED) {
          QD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : MD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function PD(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, cD)) {
            if (ED.indexOf(cD) >= 0) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }

    function ND(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, rD(cD.key), cD)
      }
    }

    function GD(DD, ED, aD) {
      return ED = KD(ED),
        function(DD, ED) {
          if (ED && ("object" === WD(ED) || "function" === typeof ED)) return ED;
          if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, tD() ? Reflect.construct(ED, aD || [], KD(DD).constructor) : ED.apply(DD, aD))
    }

    function tD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (tD = function() {
        return !!DD
      })()
    }

    function KD(DD) {
      return KD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, KD(DD)
    }

    function HD(DD, ED) {
      return HD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
        return DD.__proto__ = ED, DD
      }, HD(DD, ED)
    }

    function QD(DD, ED, aD) {
      return (ED = rD(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function rD(DD) {
      var ED = function(DD, ED) {
        if ("object" != WD(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != WD(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == WD(ED) ? ED : ED + ""
    }
    var qD = function(DD) {
      function ED(DD) {
        var aD;
        return function(DD, ED) {
          if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
        }(this, ED), (aD = GD(this, ED, [DD])).state = {
          fontSize: "",
          letterSpacing: ""
        }, aD
      }
      return function(DD, ED) {
        if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(ED && ED.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), ED && HD(DD, ED)
      }(ED, DD), aD = ED, TD = [{
        key: "renderTickItem",
        value: function(DD, ED, aD) {
          var mD = (0, nD.d)(ED.className, "recharts-cartesian-axis-tick-value");
          return cD.isValidElement(DD) ? cD.cloneElement(DD, AD(AD({}, ED), {}, {
            className: mD
          })) : kD()(DD) ? DD(AD(AD({}, ED), {}, {
            className: mD
          })) : cD.createElement(uD.c, wD({}, ED, {
            className: "recharts-cartesian-axis-tick-value"
          }), aD)
        }
      }], (mD = [{
        key: "shouldComponentUpdate",
        value: function(DD, ED) {
          var aD = DD.viewBox,
            cD = PD(DD, VD),
            mD = this.props,
            kD = mD.viewBox,
            TD = PD(mD, eD);
          return !(0, sD.b)(aD, kD) || !(0, sD.b)(cD, TD) || !(0, sD.b)(ED, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var DD = this.layerReference;
          if (DD) {
            var ED = DD.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            ED && this.setState({
              fontSize: window.getComputedStyle(ED).fontSize,
              letterSpacing: window.getComputedStyle(ED).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(DD) {
          var ED, aD, cD, mD, kD, TD, vD = this.props,
            nD = vD.x,
            sD = vD.y,
            ID = vD.width,
            uD = vD.height,
            yD = vD.orientation,
            CD = vD.tickSize,
            FD = vD.mirror,
            jD = vD.tickMargin,
            VD = FD ? -1 : 1,
            eD = DD.tickSize || CD,
            bD = (0, SD.E)(DD.tickCoord) ? DD.tickCoord : DD.coordinate;
          switch (yD) {
            case "top":
              ED = aD = DD.coordinate, TD = (cD = (mD = sD + +!FD * uD) - VD * eD) - VD * jD, kD = bD;
              break;
            case "left":
              cD = mD = DD.coordinate, kD = (ED = (aD = nD + +!FD * ID) - VD * eD) - VD * jD, TD = bD;
              break;
            case "right":
              cD = mD = DD.coordinate, kD = (ED = (aD = nD + +FD * ID) + VD * eD) + VD * jD, TD = bD;
              break;
            default:
              ED = aD = DD.coordinate, TD = (cD = (mD = sD + +FD * uD) + VD * eD) + VD * jD, kD = bD
          }
          return {
            line: {
              x1: ED,
              y1: cD,
              x2: aD,
              y2: mD
            },
            My: {
              x: kD,
              y: TD
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var DD, ED = this.props,
            aD = ED.orientation,
            cD = ED.mirror;
          switch (aD) {
            case "left":
              DD = cD ? "start" : "end";
              break;
            case "right":
              DD = cD ? "end" : "start";
              break;
            default:
              DD = "middle"
          }
          return DD
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var DD = this.props,
            ED = DD.orientation,
            aD = DD.mirror,
            cD = "end";
          switch (ED) {
            case "left":
            case "right":
              cD = "middle";
              break;
            case "top":
              cD = aD ? "start" : "end";
              break;
            default:
              cD = aD ? "end" : "start"
          }
          return cD
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var DD = this.props,
            ED = DD.x,
            aD = DD.y,
            mD = DD.width,
            kD = DD.height,
            TD = DD.orientation,
            sD = DD.mirror,
            ID = DD.axisLine,
            uD = AD(AD(AD({}, (0, FD.e)(this.props, !1)), (0, FD.e)(ID, !1)), {}, {
              fill: "none"
            });
          if ("top" === TD || "bottom" === TD) {
            var yD = +("top" === TD && !sD || "bottom" === TD && sD);
            uD = AD(AD({}, uD), {}, {
              x1: ED,
              y1: aD + yD * kD,
              x2: ED + mD,
              y2: aD + yD * kD
            })
          } else {
            var SD = +("left" === TD && !sD || "right" === TD && sD);
            uD = AD(AD({}, uD), {}, {
              x1: ED + SD * mD,
              y1: aD,
              x2: ED + SD * mD,
              y2: aD + kD
            })
          }
          return cD.createElement("line", wD({}, uD, {
            className: (0, nD.d)("recharts-cartesian-axis-line", vD()(ID, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(DD, aD, mD) {
          var TD = this,
            sD = this.props,
            uD = sD.tickLine,
            yD = sD.stroke,
            SD = sD.My,
            VD = sD.tickFormatter,
            eD = sD.unit,
            bD = (0, jD.d)(AD(AD({}, this.props), {}, {
              ticks: DD
            }), aD, mD),
            WD = this.getTickTextAnchor(),
            MD = this.getTickVerticalAnchor(),
            PD = (0, FD.e)(this.props, !1),
            ND = (0, FD.e)(SD, !1),
            GD = AD(AD({}, PD), {}, {
              fill: "none"
            }, (0, FD.e)(uD, !1)),
            tD = bD.map((function(DD, aD) {
              var mD = TD.getTickLineCoord(DD),
                sD = mD.line,
                FD = mD.My,
                jD = AD(AD(AD(AD({
                  textAnchor: WD,
                  verticalAnchor: MD
                }, PD), {}, {
                  stroke: "none",
                  fill: yD
                }, ND), FD), {}, {
                  index: aD,
                  payload: DD,
                  visibleTicksCount: bD.length,
                  tickFormatter: VD
                });
              return cD.createElement(ID.b, wD({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(DD.value, "-").concat(DD.coordinate, "-").concat(DD.tickCoord)
              }, (0, CD.p)(TD.props, DD, aD)), uD && cD.createElement("line", wD({}, GD, sD, {
                className: (0, nD.d)("recharts-cartesian-axis-tick-line", vD()(uD, "className"))
              })), SD && ED.renderTickItem(SD, jD, "".concat(kD()(VD) ? VD(DD.value, aD) : DD.value).concat(eD || "")))
            }));
          return cD.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, tD)
        }
      }, {
        key: "render",
        value: function() {
          var DD = this,
            ED = this.props,
            aD = ED.axisLine,
            mD = ED.width,
            TD = ED.height,
            vD = ED.ticksGenerator,
            sD = ED.className;
          if (ED.hide) return null;
          var uD = this.props,
            SD = uD.ticks,
            CD = PD(uD, bD),
            FD = SD;
          return kD()(vD) && (FD = SD && SD.length > 0 ? vD(this.props) : vD(CD)), mD <= 0 || TD <= 0 || !FD || !FD.length ? null : cD.createElement(ID.b, {
            className: (0, nD.d)("recharts-cartesian-axis", sD),
            ref: function(ED) {
              DD.layerReference = ED
            }
          }, aD && this.renderAxisLine(), this.renderTicks(FD, this.state.fontSize, this.state.letterSpacing), yD.b.renderCallByParent(this.props))
        }
      }]) && ND(aD.prototype, mD), TD && ND(aD, TD), Object.defineProperty(aD, "prototype", {
        writable: !1
      }), aD;
      var aD, mD, TD
    }(cD.Component);
    QD(qD, "displayName", "CartesianAxis"), QD(qD, "defaultProps", {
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
      My: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  10215: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => QD
    });
    var cD = aD(70),
      mD = aD(9091),
      kD = aD.n(mD),
      TD = aD(9250),
      vD = aD(8966),
      nD = aD(9258),
      sD = aD(9943),
      ID = aD(10204),
      uD = aD(10199),
      yD = aD(10146),
      SD = ["x1", "y1", "x2", "y2", "key"],
      CD = ["offset"];

    function FD(DD) {
      return FD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, FD(DD)
    }

    function jD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function VD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? jD(Object(aD), !0).forEach((function(ED) {
          eD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : jD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function eD(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != FD(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != FD(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == FD(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function bD() {
      return bD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, bD.apply(this, arguments)
    }

    function WD(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, cD)) {
            if (ED.indexOf(cD) >= 0) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }
    var wD = function(DD) {
      var ED = DD.fill;
      if (!ED || "none" === ED) return null;
      var aD = DD.fillOpacity,
        mD = DD.x,
        kD = DD.y,
        TD = DD.width,
        vD = DD.height,
        nD = DD.ry;
      return cD.createElement("rect", {
        x: mD,
        y: kD,
        ry: nD,
        width: TD,
        height: vD,
        stroke: "none",
        fill: ED,
        fillOpacity: aD,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function MD(DD, ED) {
      var aD;
      if (cD.isValidElement(DD)) aD = cD.cloneElement(DD, ED);
      else if (kD()(DD)) aD = DD(ED);
      else {
        var mD = ED.x1,
          TD = ED.y1,
          vD = ED.x2,
          sD = ED.y2,
          ID = ED.key,
          uD = WD(ED, SD),
          yD = (0, nD.e)(uD, !1),
          FD = (yD.offset, WD(yD, CD));
        aD = cD.createElement("line", bD({}, FD, {
          x1: mD,
          y1: TD,
          x2: vD,
          y2: sD,
          fill: "none",
          key: ID
        }))
      }
      return aD
    }

    function AD(DD) {
      var ED = DD.x,
        aD = DD.width,
        mD = DD.horizontal,
        kD = void 0 === mD || mD,
        TD = DD.horizontalPoints;
      if (!kD || !TD || !TD.length) return null;
      var vD = TD.map((function(cD, mD) {
        var TD = VD(VD({}, DD), {}, {
          x1: ED,
          y1: cD,
          x2: ED + aD,
          y2: cD,
          key: "line-".concat(mD),
          index: mD
        });
        return MD(kD, TD)
      }));
      return cD.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, vD)
    }

    function PD(DD) {
      var ED = DD.y,
        aD = DD.height,
        mD = DD.vertical,
        kD = void 0 === mD || mD,
        TD = DD.verticalPoints;
      if (!kD || !TD || !TD.length) return null;
      var vD = TD.map((function(cD, mD) {
        var TD = VD(VD({}, DD), {}, {
          x1: cD,
          y1: ED,
          x2: cD,
          y2: ED + aD,
          key: "line-".concat(mD),
          index: mD
        });
        return MD(kD, TD)
      }));
      return cD.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, vD)
    }

    function ND(DD) {
      var ED = DD.horizontalFill,
        aD = DD.fillOpacity,
        mD = DD.x,
        kD = DD.y,
        TD = DD.width,
        vD = DD.height,
        nD = DD.horizontalPoints,
        sD = DD.horizontal;
      if (!(void 0 === sD || sD) || !ED || !ED.length) return null;
      var ID = nD.map((function(DD) {
        return Math.round(DD + kD - kD)
      })).sort((function(DD, ED) {
        return DD - ED
      }));
      kD !== ID[0] && ID.unshift(0);
      var uD = ID.map((function(DD, nD) {
        var sD = !ID[nD + 1] ? kD + vD - DD : ID[nD + 1] - DD;
        if (sD <= 0) return null;
        var uD = nD % ED.length;
        return cD.createElement("rect", {
          key: "react-".concat(nD),
          y: DD,
          x: mD,
          height: sD,
          width: TD,
          stroke: "none",
          fill: ED[uD],
          fillOpacity: aD,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return cD.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, uD)
    }

    function GD(DD) {
      var ED = DD.vertical,
        aD = void 0 === ED || ED,
        mD = DD.verticalFill,
        kD = DD.fillOpacity,
        TD = DD.x,
        vD = DD.y,
        nD = DD.width,
        sD = DD.height,
        ID = DD.verticalPoints;
      if (!aD || !mD || !mD.length) return null;
      var uD = ID.map((function(DD) {
        return Math.round(DD + TD - TD)
      })).sort((function(DD, ED) {
        return DD - ED
      }));
      TD !== uD[0] && uD.unshift(0);
      var yD = uD.map((function(DD, ED) {
        var aD = !uD[ED + 1] ? TD + nD - DD : uD[ED + 1] - DD;
        if (aD <= 0) return null;
        var ID = ED % mD.length;
        return cD.createElement("rect", {
          key: "react-".concat(ED),
          x: DD,
          y: vD,
          width: aD,
          height: sD,
          stroke: "none",
          fill: mD[ID],
          fillOpacity: kD,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return cD.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, yD)
    }
    var tD = function(DD, ED) {
        var aD = DD.xAxis,
          cD = DD.width,
          mD = DD.height,
          kD = DD.offset;
        return (0, sD.F)((0, ID.d)(VD(VD(VD({}, uD.e.defaultProps), aD), {}, {
          ticks: (0, sD.R)(aD, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: cD,
            height: mD
          }
        })), kD.left, kD.left + kD.width, ED)
      },
      KD = function(DD, ED) {
        var aD = DD.yAxis,
          cD = DD.width,
          mD = DD.height,
          kD = DD.offset;
        return (0, sD.F)((0, ID.d)(VD(VD(VD({}, uD.e.defaultProps), aD), {}, {
          ticks: (0, sD.R)(aD, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: cD,
            height: mD
          }
        })), kD.top, kD.top + kD.height, ED)
      },
      HD = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function QD(DD) {
      var ED, aD, mD, nD, sD, ID, uD = (0, yD.o)(),
        SD = (0, yD.l)(),
        CD = (0, yD.r)(),
        jD = VD(VD({}, DD), {}, {
          stroke: null !== (ED = DD.stroke) && void 0 !== ED ? ED : HD.stroke,
          fill: null !== (aD = DD.fill) && void 0 !== aD ? aD : HD.fill,
          horizontal: null !== (mD = DD.horizontal) && void 0 !== mD ? mD : HD.horizontal,
          horizontalFill: null !== (nD = DD.horizontalFill) && void 0 !== nD ? nD : HD.horizontalFill,
          vertical: null !== (sD = DD.vertical) && void 0 !== sD ? sD : HD.vertical,
          verticalFill: null !== (ID = DD.verticalFill) && void 0 !== ID ? ID : HD.verticalFill,
          x: (0, vD.E)(DD.x) ? DD.x : CD.left,
          y: (0, vD.E)(DD.y) ? DD.y : CD.top,
          width: (0, vD.E)(DD.width) ? DD.width : CD.width,
          height: (0, vD.E)(DD.height) ? DD.height : CD.height
        }),
        eD = jD.x,
        WD = jD.y,
        MD = jD.width,
        QD = jD.height,
        rD = jD.syncWithTicks,
        qD = jD.horizontalValues,
        BD = jD.verticalValues,
        JD = (0, yD.i)(),
        RD = (0, yD.B)();
      if (!(0, vD.E)(MD) || MD <= 0 || !(0, vD.E)(QD) || QD <= 0 || !(0, vD.E)(eD) || eD !== +eD || !(0, vD.E)(WD) || WD !== +WD) return null;
      var XD = jD.verticalCoordinatesGenerator || tD,
        oD = jD.horizontalCoordinatesGenerator || KD,
        LD = jD.horizontalPoints,
        xD = jD.verticalPoints;
      if ((!LD || !LD.length) && kD()(oD)) {
        var iD = qD && qD.length,
          zD = oD({
            yAxis: RD ? VD(VD({}, RD), {}, {
              ticks: iD ? qD : RD.ticks
            }) : void 0,
            width: uD,
            height: SD,
            offset: CD
          }, !!iD || rD);
        (0, TD.e)(Array.isArray(zD), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(FD(zD), "]")), Array.isArray(zD) && (LD = zD)
      }
      if ((!xD || !xD.length) && kD()(XD)) {
        var fD = BD && BD.length,
          lD = XD({
            xAxis: JD ? VD(VD({}, JD), {}, {
              ticks: fD ? BD : JD.ticks
            }) : void 0,
            width: uD,
            height: SD,
            offset: CD
          }, !!fD || rD);
        (0, TD.e)(Array.isArray(lD), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(FD(lD), "]")), Array.isArray(lD) && (xD = lD)
      }
      return cD.createElement("g", {
        className: "recharts-cartesian-grid"
      }, cD.createElement(wD, {
        fill: jD.fill,
        fillOpacity: jD.fillOpacity,
        x: jD.x,
        y: jD.y,
        width: jD.width,
        height: jD.height,
        ry: jD.ry
      }), cD.createElement(AD, bD({}, jD, {
        offset: CD,
        horizontalPoints: LD,
        xAxis: JD,
        yAxis: RD
      })), cD.createElement(PD, bD({}, jD, {
        offset: CD,
        verticalPoints: xD,
        xAxis: JD,
        yAxis: RD
      })), cD.createElement(ND, bD({}, jD, {
        horizontalPoints: LD
      })), cD.createElement(GD, bD({}, jD, {
        verticalPoints: xD
      })))
    }
    QD.displayName = "CartesianGrid"
  },
  10017: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => WD
    });
    var cD = aD(70),
      mD = aD(9763),
      kD = aD(9772),
      TD = aD(9258),
      vD = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function nD(DD) {
      return nD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, nD(DD)
    }

    function sD() {
      return sD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, sD.apply(this, arguments)
    }

    function ID(DD, ED) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, ED) {
        var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != aD) {
          var cD, mD, kD, TD, vD = [],
            nD = !0,
            sD = !1;
          try {
            if (kD = (aD = aD.call(DD)).next, 0 === ED) {
              if (Object(aD) !== aD) return;
              nD = !1
            } else
              for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
          } catch (DD) {
            sD = !0, mD = DD
          } finally {
            try {
              if (!nD && null != aD.return && (TD = aD.return(), Object(TD) !== TD)) return
            } finally {
              if (sD) throw mD
            }
          }
          return vD
        }
      }(DD, ED) || function(DD, ED) {
        if (!DD) return;
        if ("string" === typeof DD) return uD(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === aD && DD.constructor && (aD = DD.constructor.name);
        if ("Map" === aD || "Set" === aD) return Array.from(DD);
        if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return uD(DD, ED)
      }(DD, ED) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function uD(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }

    function yD(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, cD)) {
            if (ED.indexOf(cD) >= 0) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }

    function SD(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, bD(cD.key), cD)
      }
    }

    function CD(DD, ED, aD) {
      return ED = jD(ED),
        function(DD, ED) {
          if (ED && ("object" === nD(ED) || "function" === typeof ED)) return ED;
          if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, FD() ? Reflect.construct(ED, aD || [], jD(DD).constructor) : ED.apply(DD, aD))
    }

    function FD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (FD = function() {
        return !!DD
      })()
    }

    function jD(DD) {
      return jD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, jD(DD)
    }

    function VD(DD, ED) {
      return VD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
        return DD.__proto__ = ED, DD
      }, VD(DD, ED)
    }

    function eD(DD, ED, aD) {
      return (ED = bD(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function bD(DD) {
      var ED = function(DD, ED) {
        if ("object" != nD(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != nD(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == nD(ED) ? ED : ED + ""
    }
    var WD = function(DD) {
      function ED() {
        return function(DD, ED) {
          if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
        }(this, ED), CD(this, ED, arguments)
      }
      return function(DD, ED) {
        if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(ED && ED.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), ED && VD(DD, ED)
      }(ED, DD), aD = ED, (nD = [{
        key: "render",
        value: function() {
          var DD = this.props,
            ED = DD.offset,
            aD = DD.layout,
            nD = DD.width,
            uD = DD.dataKey,
            SD = DD.data,
            CD = DD.dataPointFormatter,
            FD = DD.xAxis,
            jD = DD.yAxis,
            VD = yD(DD, vD),
            eD = (0, TD.e)(VD, !1);
          "x" === this.props.direction && "number" !== FD.type && (0, mD.d)(!1);
          var bD = SD.map((function(DD) {
            var mD = CD(DD, uD),
              TD = mD.x,
              vD = mD.y,
              yD = mD.value,
              SD = mD.errorVal;
            if (!SD) return null;
            var VD, bD, WD = [];
            if (Array.isArray(SD)) {
              var wD = ID(SD, 2);
              VD = wD[0], bD = wD[1]
            } else VD = bD = SD;
            if ("vertical" === aD) {
              var MD = FD.scale,
                AD = vD + ED,
                PD = AD + nD,
                ND = AD - nD,
                GD = MD(yD - VD),
                tD = MD(yD + bD);
              WD.push({
                x1: tD,
                y1: PD,
                x2: tD,
                y2: ND
              }), WD.push({
                x1: GD,
                y1: AD,
                x2: tD,
                y2: AD
              }), WD.push({
                x1: GD,
                y1: PD,
                x2: GD,
                y2: ND
              })
            } else if ("horizontal" === aD) {
              var KD = jD.scale,
                HD = TD + ED,
                QD = HD - nD,
                rD = HD + nD,
                qD = KD(yD - VD),
                BD = KD(yD + bD);
              WD.push({
                x1: QD,
                y1: BD,
                x2: rD,
                y2: BD
              }), WD.push({
                x1: HD,
                y1: qD,
                x2: HD,
                y2: BD
              }), WD.push({
                x1: QD,
                y1: qD,
                x2: rD,
                y2: qD
              })
            }
            return cD.createElement(kD.b, sD({
              className: "recharts-errorBar",
              key: "bar-".concat(WD.map((function(DD) {
                return "".concat(DD.x1, "-").concat(DD.x2, "-").concat(DD.y1, "-").concat(DD.y2)
              })))
            }, eD), WD.map((function(DD) {
              return cD.createElement("line", sD({}, DD, {
                key: "line-".concat(DD.x1, "-").concat(DD.x2, "-").concat(DD.y1, "-").concat(DD.y2)
              }))
            })))
          }));
          return cD.createElement(kD.b, {
            className: "recharts-errorBars"
          }, bD)
        }
      }]) && SD(aD.prototype, nD), uD && SD(aD, uD), Object.defineProperty(aD, "prototype", {
        writable: !1
      }), aD;
      var aD, nD, uD
    }(cD.Component);
    eD(WD, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), eD(WD, "displayName", "ErrorBar")
  },
  10188: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => oD
    });
    var cD = aD(70),
      mD = aD(9922),
      kD = aD(9091),
      TD = aD.n(kD),
      vD = aD(9241),
      nD = aD.n(vD),
      sD = aD(10003),
      ID = aD.n(sD),
      uD = aD(8868),
      yD = aD(10180),
      SD = aD(9906),
      CD = aD(9772),
      FD = aD(10093),
      jD = aD(10017),
      VD = aD(8966),
      eD = aD(9258),
      bD = aD(9781),
      WD = aD(9943),
      wD = ["type", "layout", "connectNulls", "ref"],
      MD = ["key"];

    function AD(DD) {
      return AD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, AD(DD)
    }

    function PD(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, cD)) {
            if (ED.indexOf(cD) >= 0) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }

    function ND() {
      return ND = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, ND.apply(this, arguments)
    }

    function GD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function tD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? GD(Object(aD), !0).forEach((function(ED) {
          RD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : GD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function KD(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return HD(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || function(DD, ED) {
        if (!DD) return;
        if ("string" === typeof DD) return HD(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === aD && DD.constructor && (aD = DD.constructor.name);
        if ("Map" === aD || "Set" === aD) return Array.from(DD);
        if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return HD(DD, ED)
      }(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function HD(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }

    function QD(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, XD(cD.key), cD)
      }
    }

    function rD(DD, ED, aD) {
      return ED = BD(ED),
        function(DD, ED) {
          if (ED && ("object" === AD(ED) || "function" === typeof ED)) return ED;
          if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, qD() ? Reflect.construct(ED, aD || [], BD(DD).constructor) : ED.apply(DD, aD))
    }

    function qD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (qD = function() {
        return !!DD
      })()
    }

    function BD(DD) {
      return BD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, BD(DD)
    }

    function JD(DD, ED) {
      return JD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
        return DD.__proto__ = ED, DD
      }, JD(DD, ED)
    }

    function RD(DD, ED, aD) {
      return (ED = XD(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function XD(DD) {
      var ED = function(DD, ED) {
        if ("object" != AD(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != AD(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == AD(ED) ? ED : ED + ""
    }
    var oD = function(DD) {
      function ED() {
        var DD;
        ! function(DD, ED) {
          if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
        }(this, ED);
        for (var aD = arguments.length, cD = new Array(aD), mD = 0; mD < aD; mD++) cD[mD] = arguments[mD];
        return RD(DD = rD(this, ED, [].concat(cD)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), RD(DD, "generateSimpleStrokeDasharray", (function(DD, ED) {
          return "".concat(ED, "px ").concat(DD - ED, "px")
        })), RD(DD, "getStrokeDasharray", (function(aD, cD, mD) {
          var kD = mD.reduce((function(DD, ED) {
            return DD + ED
          }));
          if (!kD) return DD.generateSimpleStrokeDasharray(cD, aD);
          for (var TD = Math.floor(aD / kD), vD = aD % kD, nD = cD - aD, sD = [], ID = 0, uD = 0; ID < mD.length; uD += mD[ID], ++ID)
            if (uD + mD[ID] > vD) {
              sD = [].concat(KD(mD.slice(0, ID)), [vD - uD]);
              break
            } var yD = sD.length % 2 === 0 ? [0, nD] : [nD];
          return [].concat(KD(ED.repeat(mD, TD)), KD(sD), yD).map((function(DD) {
            return "".concat(DD, "px")
          })).join(", ")
        })), RD(DD, "id", (0, VD.O)("recharts-line-")), RD(DD, "pathRef", (function(ED) {
          DD.mainCurve = ED
        })), RD(DD, "handleAnimationEnd", (function() {
          DD.setState({
            isAnimationFinished: !0
          }), DD.props.onAnimationEnd && DD.props.onAnimationEnd()
        })), RD(DD, "handleAnimationStart", (function() {
          DD.setState({
            isAnimationFinished: !1
          }), DD.props.onAnimationStart && DD.props.onAnimationStart()
        })), DD
      }
      return function(DD, ED) {
        if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(ED && ED.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), ED && JD(DD, ED)
      }(ED, DD), aD = ED, kD = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var DD = this.getTotalLength();
            this.setState({
              totalLength: DD
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var DD = this.getTotalLength();
            DD !== this.state.totalLength && this.setState({
              totalLength: DD
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var DD = this.mainCurve;
          try {
            return DD && DD.getTotalLength && DD.getTotalLength() || 0
          } catch (ED) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(DD, ED) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var aD = this.props,
            mD = aD.points,
            kD = aD.xAxis,
            TD = aD.yAxis,
            vD = aD.layout,
            nD = aD.children,
            sD = (0, eD.f)(nD, jD.c);
          if (!sD) return null;
          var ID = function(DD, ED) {
              return {
                x: DD.x,
                y: DD.y,
                value: DD.value,
                errorVal: (0, WD.X)(DD.payload, ED)
              }
            },
            uD = {
              clipPath: DD ? "url(#clipPath-".concat(ED, ")") : null
            };
          return cD.createElement(CD.b, uD, sD.map((function(DD) {
            return cD.cloneElement(DD, {
              key: "bar-".concat(DD.props.dataKey),
              data: mD,
              xAxis: kD,
              yAxis: TD,
              layout: vD,
              dataPointFormatter: ID
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(DD, aD, mD) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var kD = this.props,
            TD = kD.dot,
            vD = kD.points,
            nD = kD.dataKey,
            sD = (0, eD.e)(this.props, !1),
            ID = (0, eD.e)(TD, !0),
            uD = vD.map((function(DD, aD) {
              var cD = tD(tD(tD({
                key: "dot-".concat(aD),
                r: 3
              }, sD), ID), {}, {
                index: aD,
                cx: DD.x,
                cy: DD.y,
                value: DD.value,
                dataKey: nD,
                payload: DD.payload,
                points: vD
              });
              return ED.renderDotItem(TD, cD)
            })),
            yD = {
              clipPath: DD ? "url(#clipPath-".concat(aD ? "" : "dots-").concat(mD, ")") : null
            };
          return cD.createElement(CD.b, ND({
            className: "recharts-line-dots",
            key: "dots"
          }, yD), uD)
        }
      }, {
        key: "renderCurveStatically",
        value: function(DD, ED, aD, mD) {
          var kD = this.props,
            TD = kD.type,
            vD = kD.layout,
            nD = kD.connectNulls,
            sD = (kD.ref, PD(kD, wD)),
            ID = tD(tD(tD({}, (0, eD.e)(sD, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: ED ? "url(#clipPath-".concat(aD, ")") : null,
              points: DD
            }, mD), {}, {
              type: TD,
              layout: vD,
              connectNulls: nD
            });
          return cD.createElement(yD.c, ND({}, ID, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(DD, ED) {
          var aD = this,
            kD = this.props,
            TD = kD.points,
            vD = kD.strokeDasharray,
            nD = kD.isAnimationActive,
            sD = kD.animationBegin,
            ID = kD.animationDuration,
            uD = kD.animationEasing,
            yD = kD.animationId,
            SD = kD.animateNewValues,
            CD = kD.width,
            FD = kD.height,
            jD = this.state,
            eD = jD.prevPoints,
            bD = jD.totalLength;
          return cD.createElement(mD.b, {
            Fy: sD,
            duration: ID,
            isActive: nD,
            easing: uD,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(yD),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(cD) {
            var mD = cD.t;
            if (eD) {
              var kD = eD.length / TD.length,
                nD = TD.map((function(DD, ED) {
                  var aD = Math.floor(ED * kD);
                  if (eD[aD]) {
                    var cD = eD[aD],
                      TD = (0, VD.y)(cD.x, DD.x),
                      vD = (0, VD.y)(cD.y, DD.y);
                    return tD(tD({}, DD), {}, {
                      x: TD(mD),
                      y: vD(mD)
                    })
                  }
                  if (SD) {
                    var nD = (0, VD.y)(2 * CD, DD.x),
                      sD = (0, VD.y)(FD / 2, DD.y);
                    return tD(tD({}, DD), {}, {
                      x: nD(mD),
                      y: sD(mD)
                    })
                  }
                  return tD(tD({}, DD), {}, {
                    x: DD.x,
                    y: DD.y
                  })
                }));
              return aD.renderCurveStatically(nD, DD, ED)
            }
            var sD, ID = (0, VD.y)(0, bD)(mD);
            if (vD) {
              var uD = "".concat(vD).split(/[,\s]+/gim).map((function(DD) {
                return parseFloat(DD)
              }));
              sD = aD.getStrokeDasharray(ID, bD, uD)
            } else sD = aD.generateSimpleStrokeDasharray(bD, ID);
            return aD.renderCurveStatically(TD, DD, ED, {
              strokeDasharray: sD
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(DD, ED) {
          var aD = this.props,
            cD = aD.points,
            mD = aD.isAnimationActive,
            kD = this.state,
            TD = kD.prevPoints,
            vD = kD.totalLength;
          return mD && cD && cD.length && (!TD && vD > 0 || !ID()(TD, cD)) ? this.renderCurveWithAnimation(DD, ED) : this.renderCurveStatically(cD, DD, ED)
        }
      }, {
        key: "render",
        value: function() {
          var DD, ED = this.props,
            aD = ED.hide,
            mD = ED.dot,
            kD = ED.points,
            TD = ED.className,
            vD = ED.xAxis,
            sD = ED.yAxis,
            ID = ED.top,
            yD = ED.left,
            SD = ED.width,
            jD = ED.height,
            VD = ED.isAnimationActive,
            bD = ED.id;
          if (aD || !kD || !kD.length) return null;
          var WD = this.state.isAnimationFinished,
            wD = 1 === kD.length,
            MD = (0, uD.d)("recharts-line", TD),
            AD = vD && vD.allowDataOverflow,
            PD = sD && sD.allowDataOverflow,
            ND = AD || PD,
            GD = nD()(bD) ? this.id : bD,
            tD = null !== (DD = (0, eD.e)(mD, !1)) && void 0 !== DD ? DD : {
              r: 3,
              strokeWidth: 2
            },
            KD = tD.r,
            HD = void 0 === KD ? 3 : KD,
            QD = tD.strokeWidth,
            rD = void 0 === QD ? 2 : QD,
            qD = ((0, eD.m)(mD) ? mD : {}).clipDot,
            BD = void 0 === qD || qD,
            JD = 2 * HD + rD;
          return cD.createElement(CD.b, {
            className: MD
          }, AD || PD ? cD.createElement("defs", null, cD.createElement("clipPath", {
            id: "clipPath-".concat(GD)
          }, cD.createElement("rect", {
            x: AD ? yD : yD - SD / 2,
            y: PD ? ID : ID - jD / 2,
            width: AD ? SD : 2 * SD,
            height: PD ? jD : 2 * jD
          })), !BD && cD.createElement("clipPath", {
            id: "clipPath-dots-".concat(GD)
          }, cD.createElement("rect", {
            x: yD - JD / 2,
            y: ID - JD / 2,
            width: SD + JD,
            height: jD + JD
          }))) : null, !wD && this.renderCurve(ND, GD), this.renderErrorBar(ND, GD), (wD || mD) && this.renderDots(ND, BD, GD), (!VD || WD) && FD.e.renderCallByParent(this.props, kD))
        }
      }], vD = [{
        key: "getDerivedStateFromProps",
        value: function(DD, ED) {
          return DD.animationId !== ED.prevAnimationId ? {
            prevAnimationId: DD.animationId,
            curPoints: DD.points,
            prevPoints: ED.curPoints
          } : DD.points !== ED.curPoints ? {
            curPoints: DD.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(DD, ED) {
          for (var aD = DD.length % 2 !== 0 ? [].concat(KD(DD), [0]) : DD, cD = [], mD = 0; mD < ED; ++mD) cD = [].concat(KD(cD), KD(aD));
          return cD
        }
      }, {
        key: "renderDotItem",
        value: function(DD, ED) {
          var aD;
          if (cD.isValidElement(DD)) aD = cD.cloneElement(DD, ED);
          else if (TD()(DD)) aD = DD(ED);
          else {
            var mD = ED.key,
              kD = PD(ED, MD),
              vD = (0, uD.d)("recharts-line-dot", "boolean" !== typeof DD ? DD.className : "");
            aD = cD.createElement(SD.c, ND({
              key: mD
            }, kD, {
              className: vD
            }))
          }
          return aD
        }
      }], kD && QD(aD.prototype, kD), vD && QD(aD, vD), Object.defineProperty(aD, "prototype", {
        writable: !1
      }), aD;
      var aD, kD, vD
    }(cD.PureComponent);
    RD(oD, "displayName", "Line"), RD(oD, "defaultProps", {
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
      isAnimationActive: !bD.e.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), RD(oD, "getComposedData", (function(DD) {
      var ED = DD.props,
        aD = DD.xAxis,
        cD = DD.yAxis,
        mD = DD.xAxisTicks,
        kD = DD.yAxisTicks,
        TD = DD.dataKey,
        vD = DD.bandSize,
        sD = DD.displayedData,
        ID = DD.offset,
        uD = ED.layout;
      return tD({
        points: sD.map((function(DD, ED) {
          var sD = (0, WD.X)(DD, TD);
          return "horizontal" === uD ? {
            x: (0, WD.E)({
              axis: aD,
              ticks: mD,
              bandSize: vD,
              entry: DD,
              index: ED
            }),
            y: nD()(sD) ? null : cD.scale(sD),
            value: sD,
            payload: DD
          } : {
            x: nD()(sD) ? null : aD.scale(sD),
            y: (0, WD.E)({
              axis: cD,
              ticks: kD,
              bandSize: vD,
              entry: DD,
              index: ED
            }),
            value: sD,
            payload: DD
          }
        })),
        layout: uD
      }, ID)
    }))
  },
  10128: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => rD
    });
    var cD = aD(70),
      mD = aD(9091),
      kD = aD.n(mD),
      TD = aD(10132),
      vD = aD.n(TD),
      nD = aD(8868),
      sD = aD(9772),
      ID = aD(10032),
      uD = aD(10041),
      yD = aD(8966),
      SD = aD(10046),
      CD = aD(9250),
      FD = aD(9258),
      jD = aD(10146);

    function VD(DD) {
      return VD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, VD(DD)
    }

    function eD(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, GD(cD.key), cD)
      }
    }

    function bD(DD, ED, aD) {
      return ED = wD(ED),
        function(DD, ED) {
          if (ED && ("object" === VD(ED) || "function" === typeof ED)) return ED;
          if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, WD() ? Reflect.construct(ED, aD || [], wD(DD).constructor) : ED.apply(DD, aD))
    }

    function WD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (WD = function() {
        return !!DD
      })()
    }

    function wD(DD) {
      return wD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, wD(DD)
    }

    function MD(DD, ED) {
      return MD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
        return DD.__proto__ = ED, DD
      }, MD(DD, ED)
    }

    function AD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function PD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? AD(Object(aD), !0).forEach((function(ED) {
          ND(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : AD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function ND(DD, ED, aD) {
      return (ED = GD(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function GD(DD) {
      var ED = function(DD, ED) {
        if ("object" != VD(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != VD(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == VD(ED) ? ED : ED + ""
    }

    function tD(DD, ED) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, ED) {
        var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != aD) {
          var cD, mD, kD, TD, vD = [],
            nD = !0,
            sD = !1;
          try {
            if (kD = (aD = aD.call(DD)).next, 0 === ED) {
              if (Object(aD) !== aD) return;
              nD = !1
            } else
              for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
          } catch (DD) {
            sD = !0, mD = DD
          } finally {
            try {
              if (!nD && null != aD.return && (TD = aD.return(), Object(TD) !== TD)) return
            } finally {
              if (sD) throw mD
            }
          }
          return vD
        }
      }(DD, ED) || function(DD, ED) {
        if (!DD) return;
        if ("string" === typeof DD) return KD(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === aD && DD.constructor && (aD = DD.constructor.name);
        if ("Map" === aD || "Set" === aD) return Array.from(DD);
        if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return KD(DD, ED)
      }(DD, ED) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function KD(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }

    function HD() {
      return HD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, HD.apply(this, arguments)
    }

    function QD(DD) {
      var ED = DD.x,
        aD = DD.y,
        mD = DD.segment,
        TD = DD.xAxisId,
        VD = DD.yAxisId,
        eD = DD.shape,
        bD = DD.className,
        WD = DD.alwaysShow,
        wD = (0, jD.p)(),
        MD = (0, jD.w)(TD),
        AD = (0, jD.y)(VD),
        ND = (0, jD.t)();
      if (!wD || !ND) return null;
      (0, CD.e)(void 0 === WD, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var GD = function(DD, ED, aD, cD, mD, kD, TD, nD, sD) {
        var ID = mD.x,
          yD = mD.y,
          SD = mD.width,
          CD = mD.height;
        if (aD) {
          var FD = sD.y,
            jD = DD.y.apply(FD, {
              position: kD
            });
          if ((0, uD.b)(sD, "discard") && !DD.y.isInRange(jD)) return null;
          var VD = [{
            x: ID + SD,
            y: jD
          }, {
            x: ID,
            y: jD
          }];
          return "left" === nD ? VD.reverse() : VD
        }
        if (ED) {
          var eD = sD.x,
            bD = DD.x.apply(eD, {
              position: kD
            });
          if ((0, uD.b)(sD, "discard") && !DD.x.isInRange(bD)) return null;
          var WD = [{
            x: bD,
            y: yD + CD
          }, {
            x: bD,
            y: yD
          }];
          return "top" === TD ? WD.reverse() : WD
        }
        if (cD) {
          var wD = sD.segment.map((function(ED) {
            return DD.apply(ED, {
              position: kD
            })
          }));
          return (0, uD.b)(sD, "discard") && vD()(wD, (function(ED) {
            return !DD.isInRange(ED)
          })) ? null : wD
        }
        return null
      }((0, SD.d)({
        x: MD.scale,
        y: AD.scale
      }), (0, yD.C)(ED), (0, yD.C)(aD), mD && 2 === mD.length, ND, DD.position, MD.orientation, AD.orientation, DD);
      if (!GD) return null;
      var KD = tD(GD, 2),
        QD = KD[0],
        rD = QD.x,
        qD = QD.y,
        BD = KD[1],
        JD = BD.x,
        RD = BD.y,
        XD = PD(PD({
          clipPath: (0, uD.b)(DD, "hidden") ? "url(#".concat(wD, ")") : void 0
        }, (0, FD.e)(DD, !0)), {}, {
          x1: rD,
          y1: qD,
          x2: JD,
          y2: RD
        });
      return cD.createElement(sD.b, {
        className: (0, nD.d)("recharts-reference-line", bD)
      }, function(DD, ED) {
        return cD.isValidElement(DD) ? cD.cloneElement(DD, ED) : kD()(DD) ? DD(ED) : cD.createElement("line", HD({}, ED, {
          className: "recharts-reference-line-line"
        }))
      }(eD, XD), ID.b.renderCallByParent(DD, (0, SD.h)({
        x1: rD,
        y1: qD,
        x2: JD,
        y2: RD
      })))
    }
    var rD = function(DD) {
      function ED() {
        return function(DD, ED) {
          if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
        }(this, ED), bD(this, ED, arguments)
      }
      return function(DD, ED) {
        if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(ED && ED.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), ED && MD(DD, ED)
      }(ED, DD), aD = ED, (mD = [{
        key: "render",
        value: function() {
          return cD.createElement(QD, this.props)
        }
      }]) && eD(aD.prototype, mD), kD && eD(aD, kD), Object.defineProperty(aD, "prototype", {
        writable: !1
      }), aD;
      var aD, mD, kD
    }(cD.Component);
    ND(rD, "displayName", "ReferenceLine"), ND(rD, "defaultProps", {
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
  10193: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => eD
    });
    var cD = aD(70),
      mD = aD(8868),
      kD = aD(10146),
      TD = aD(10199),
      vD = aD(9943);

    function nD(DD) {
      return nD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, nD(DD)
    }

    function sD(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, FD(cD.key), cD)
      }
    }

    function ID(DD, ED, aD) {
      return ED = yD(ED),
        function(DD, ED) {
          if (ED && ("object" === nD(ED) || "function" === typeof ED)) return ED;
          if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, uD() ? Reflect.construct(ED, aD || [], yD(DD).constructor) : ED.apply(DD, aD))
    }

    function uD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (uD = function() {
        return !!DD
      })()
    }

    function yD(DD) {
      return yD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, yD(DD)
    }

    function SD(DD, ED) {
      return SD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
        return DD.__proto__ = ED, DD
      }, SD(DD, ED)
    }

    function CD(DD, ED, aD) {
      return (ED = FD(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function FD(DD) {
      var ED = function(DD, ED) {
        if ("object" != nD(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != nD(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == nD(ED) ? ED : ED + ""
    }

    function jD() {
      return jD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, jD.apply(this, arguments)
    }

    function VD(DD) {
      var ED = DD.xAxisId,
        aD = (0, kD.o)(),
        nD = (0, kD.l)(),
        sD = (0, kD.w)(ED);
      return null == sD ? null : cD.createElement(TD.e, jD({}, sD, {
        className: (0, mD.d)("recharts-".concat(sD.axisType, " ").concat(sD.axisType), sD.className),
        viewBox: {
          x: 0,
          y: 0,
          width: aD,
          height: nD
        },
        ticksGenerator: function(DD) {
          return (0, vD.R)(DD, !0)
        }
      }))
    }
    var eD = function(DD) {
      function ED() {
        return function(DD, ED) {
          if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
        }(this, ED), ID(this, ED, arguments)
      }
      return function(DD, ED) {
        if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(ED && ED.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), ED && SD(DD, ED)
      }(ED, DD), aD = ED, (mD = [{
        key: "render",
        value: function() {
          return cD.createElement(VD, this.props)
        }
      }]) && sD(aD.prototype, mD), kD && sD(aD, kD), Object.defineProperty(aD, "prototype", {
        writable: !1
      }), aD;
      var aD, mD, kD
    }(cD.Component);
    CD(eD, "displayName", "XAxis"), CD(eD, "defaultProps", {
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
  10209: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => eD
    });
    var cD = aD(70),
      mD = aD(8868),
      kD = aD(10146),
      TD = aD(10199),
      vD = aD(9943);

    function nD(DD) {
      return nD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, nD(DD)
    }

    function sD(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, FD(cD.key), cD)
      }
    }

    function ID(DD, ED, aD) {
      return ED = yD(ED),
        function(DD, ED) {
          if (ED && ("object" === nD(ED) || "function" === typeof ED)) return ED;
          if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, uD() ? Reflect.construct(ED, aD || [], yD(DD).constructor) : ED.apply(DD, aD))
    }

    function uD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (uD = function() {
        return !!DD
      })()
    }

    function yD(DD) {
      return yD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, yD(DD)
    }

    function SD(DD, ED) {
      return SD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
        return DD.__proto__ = ED, DD
      }, SD(DD, ED)
    }

    function CD(DD, ED, aD) {
      return (ED = FD(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function FD(DD) {
      var ED = function(DD, ED) {
        if ("object" != nD(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != nD(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == nD(ED) ? ED : ED + ""
    }

    function jD() {
      return jD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, jD.apply(this, arguments)
    }
    var VD = function(DD) {
        var ED = DD.yAxisId,
          aD = (0, kD.o)(),
          nD = (0, kD.l)(),
          sD = (0, kD.y)(ED);
        return null == sD ? null : cD.createElement(TD.e, jD({}, sD, {
          className: (0, mD.d)("recharts-".concat(sD.axisType, " ").concat(sD.axisType), sD.className),
          viewBox: {
            x: 0,
            y: 0,
            width: aD,
            height: nD
          },
          ticksGenerator: function(DD) {
            return (0, vD.R)(DD, !0)
          }
        }))
      },
      eD = function(DD) {
        function ED() {
          return function(DD, ED) {
            if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
          }(this, ED), ID(this, ED, arguments)
        }
        return function(DD, ED) {
          if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
          DD.prototype = Object.create(ED && ED.prototype, {
            constructor: {
              value: DD,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(DD, "prototype", {
            writable: !1
          }), ED && SD(DD, ED)
        }(ED, DD), aD = ED, (mD = [{
          key: "render",
          value: function() {
            return cD.createElement(VD, this.props)
          }
        }]) && sD(aD.prototype, mD), kD && sD(aD, kD), Object.defineProperty(aD, "prototype", {
          writable: !1
        }), aD;
        var aD, mD, kD
      }(cD.Component);
    CD(eD, "displayName", "YAxis"), CD(eD, "defaultProps", {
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
  10204: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => FD
    });
    var cD = aD(9091),
      mD = aD.n(cD),
      kD = aD(8966),
      TD = aD(9935),
      vD = aD(9781),
      nD = aD(10046);

    function sD(DD, ED, aD) {
      if (ED < 1) return [];
      if (1 === ED && void 0 === aD) return DD;
      for (var cD = [], mD = 0; mD < DD.length; mD += ED) {
        if (void 0 !== aD && !0 !== aD(DD[mD])) return;
        cD.push(DD[mD])
      }
      return cD
    }

    function ID(DD, ED, aD, cD, mD) {
      if (DD * ED < DD * cD || DD * ED > DD * mD) return !1;
      var kD = aD();
      return DD * (ED - DD * kD / 2 - cD) >= 0 && DD * (ED + DD * kD / 2 - mD) <= 0
    }

    function uD(DD) {
      return uD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, uD(DD)
    }

    function yD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function SD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? yD(Object(aD), !0).forEach((function(ED) {
          CD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : yD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function CD(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != uD(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != uD(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == uD(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function FD(DD, ED, aD) {
      var cD = DD.My,
        uD = DD.ticks,
        yD = DD.viewBox,
        CD = DD.minTickGap,
        FD = DD.orientation,
        jD = DD.interval,
        VD = DD.tickFormatter,
        eD = DD.unit,
        bD = DD.angle;
      if (!uD || !uD.length || !cD) return [];
      if ((0, kD.E)(jD) || vD.e.isSsr) return function(DD, ED) {
        return sD(DD, ED + 1)
      }(uD, "number" === typeof jD && (0, kD.E)(jD) ? jD : 0);
      var WD = [],
        wD = "top" === FD || "bottom" === FD ? "width" : "height",
        MD = eD && "width" === wD ? (0, TD.d)(eD, {
          fontSize: ED,
          letterSpacing: aD
        }) : {
          width: 0,
          height: 0
        },
        AD = function(DD, cD) {
          var kD = mD()(VD) ? VD(DD.value, cD) : DD.value;
          return "width" === wD ? function(DD, ED, aD) {
            var cD = {
              width: DD.width + ED.width,
              height: DD.height + ED.height
            };
            return (0, nD.f)(cD, aD)
          }((0, TD.d)(kD, {
            fontSize: ED,
            letterSpacing: aD
          }), MD, bD) : (0, TD.d)(kD, {
            fontSize: ED,
            letterSpacing: aD
          })[wD]
        },
        PD = uD.length >= 2 ? (0, kD.L)(uD[1].coordinate - uD[0].coordinate) : 1,
        ND = function(DD, ED, aD) {
          var cD = "width" === aD,
            mD = DD.x,
            kD = DD.y,
            TD = DD.width,
            vD = DD.height;
          return 1 === ED ? {
            start: cD ? mD : kD,
            end: cD ? mD + TD : kD + vD
          } : {
            start: cD ? mD + TD : kD + vD,
            end: cD ? mD : kD
          }
        }(yD, PD, wD);
      return "equidistantPreserveStart" === jD ? function(DD, ED, aD, cD, mD) {
        for (var kD, TD = (cD || []).slice(), vD = ED.start, nD = ED.end, uD = 0, yD = 1, SD = vD, CD = function() {
            var ED = null === cD || void 0 === cD ? void 0 : cD[uD];
            if (void 0 === ED) return {
              v: sD(cD, yD)
            };
            var kD, TD = uD,
              CD = function() {
                return void 0 === kD && (kD = aD(ED, TD)), kD
              },
              FD = ED.coordinate,
              jD = 0 === uD || ID(DD, FD, CD, SD, nD);
            jD || (uD = 0, SD = vD, yD += 1), jD && (SD = FD + DD * (CD() / 2 + mD), uD += yD)
          }; yD <= TD.length;)
          if (kD = CD()) return kD.v;
        return []
      }(PD, ND, AD, uD, CD) : (WD = "preserveStart" === jD || "preserveStartEnd" === jD ? function(DD, ED, aD, cD, mD, kD) {
        var TD = (cD || []).slice(),
          vD = TD.length,
          nD = ED.start,
          sD = ED.end;
        if (kD) {
          var uD = cD[vD - 1],
            yD = aD(uD, vD - 1),
            CD = DD * (uD.coordinate + DD * yD / 2 - sD);
          TD[vD - 1] = uD = SD(SD({}, uD), {}, {
            tickCoord: CD > 0 ? uD.coordinate - CD * DD : uD.coordinate
          }), ID(DD, uD.tickCoord, (function() {
            return yD
          }), nD, sD) && (sD = uD.tickCoord - DD * (yD / 2 + mD), TD[vD - 1] = SD(SD({}, uD), {}, {
            isShow: !0
          }))
        }
        for (var FD = kD ? vD - 1 : vD, jD = function(ED) {
            var cD, kD = TD[ED],
              vD = function() {
                return void 0 === cD && (cD = aD(kD, ED)), cD
              };
            if (0 === ED) {
              var uD = DD * (kD.coordinate - DD * vD() / 2 - nD);
              TD[ED] = kD = SD(SD({}, kD), {}, {
                tickCoord: uD < 0 ? kD.coordinate - uD * DD : kD.coordinate
              })
            } else TD[ED] = kD = SD(SD({}, kD), {}, {
              tickCoord: kD.coordinate
            });
            ID(DD, kD.tickCoord, vD, nD, sD) && (nD = kD.tickCoord + DD * (vD() / 2 + mD), TD[ED] = SD(SD({}, kD), {}, {
              isShow: !0
            }))
          }, VD = 0; VD < FD; VD++) jD(VD);
        return TD
      }(PD, ND, AD, uD, CD, "preserveStartEnd" === jD) : function(DD, ED, aD, cD, mD) {
        for (var kD = (cD || []).slice(), TD = kD.length, vD = ED.start, nD = ED.end, sD = function(ED) {
            var cD, sD = kD[ED],
              uD = function() {
                return void 0 === cD && (cD = aD(sD, ED)), cD
              };
            if (ED === TD - 1) {
              var yD = DD * (sD.coordinate + DD * uD() / 2 - nD);
              kD[ED] = sD = SD(SD({}, sD), {}, {
                tickCoord: yD > 0 ? sD.coordinate - yD * DD : sD.coordinate
              })
            } else kD[ED] = sD = SD(SD({}, sD), {}, {
              tickCoord: sD.coordinate
            });
            ID(DD, sD.tickCoord, uD, vD, nD) && (nD = sD.tickCoord - DD * (uD() / 2 + mD), kD[ED] = SD(SD({}, sD), {}, {
              isShow: !0
            }))
          }, uD = TD - 1; uD >= 0; uD--) sD(uD);
        return kD
      }(PD, ND, AD, uD, CD), WD.filter((function(DD) {
        return DD.isShow
      })))
    }
  },
  10223: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => nD
    });
    var cD = aD(9289),
      mD = aD(10087),
      kD = aD(10193),
      TD = aD(10209),
      vD = aD(10046),
      nD = (0, cD.b)({
        chartName: "BarChart",
        GraphicalChild: mD.b,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: kD.b
        }, {
          axisType: "yAxis",
          AxisComp: TD.e
        }],
        formatAxisMap: vD.e
      })
  },
  9281: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mE
    });
    var cD = aD(9289),
      mD = aD(10185),
      kD = aD(10087),
      TD = aD(10188),
      vD = aD(70),
      nD = aD(9922),
      sD = aD(9241),
      ID = aD.n(sD),
      uD = aD(10003),
      yD = aD.n(uD),
      SD = aD(9091),
      CD = aD.n(SD),
      FD = aD(8868),
      jD = aD(9772),
      VD = aD(10093),
      eD = aD(9258),
      bD = aD(9781);

    function WD(DD) {
      return WD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, WD(DD)
    }

    function wD(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, tD(cD.key), cD)
      }
    }

    function MD(DD, ED, aD) {
      return ED = PD(ED),
        function(DD, ED) {
          if (ED && ("object" === WD(ED) || "function" === typeof ED)) return ED;
          if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, AD() ? Reflect.construct(ED, aD || [], PD(DD).constructor) : ED.apply(DD, aD))
    }

    function AD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (AD = function() {
        return !!DD
      })()
    }

    function PD(DD) {
      return PD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, PD(DD)
    }

    function ND(DD, ED) {
      return ND = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
        return DD.__proto__ = ED, DD
      }, ND(DD, ED)
    }

    function GD(DD, ED, aD) {
      return (ED = tD(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function tD(DD) {
      var ED = function(DD, ED) {
        if ("object" != WD(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != WD(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == WD(ED) ? ED : ED + ""
    }
    var KD = function(DD) {
      function ED() {
        return function(DD, ED) {
          if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
        }(this, ED), MD(this, ED, arguments)
      }
      return function(DD, ED) {
        if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(ED && ED.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), ED && ND(DD, ED)
      }(ED, DD), aD = ED, (cD = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && wD(aD.prototype, cD), mD && wD(aD, mD), Object.defineProperty(aD, "prototype", {
        writable: !1
      }), aD;
      var aD, cD, mD
    }(vD.Component);
    GD(KD, "displayName", "ZAxis"), GD(KD, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var HD = aD(10180),
      QD = aD(10017),
      rD = aD(10090),
      qD = aD(8966),
      BD = aD(9943),
      JD = aD(9278),
      RD = aD(9839),
      XD = aD(10101),
      oD = ["option", "isActive"];

    function LD() {
      return LD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, LD.apply(this, arguments)
    }

    function xD(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, cD)) {
            if (ED.indexOf(cD) >= 0) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }

    function iD(DD) {
      var ED = DD.option,
        aD = DD.isActive,
        cD = xD(DD, oD);
      return "string" === typeof ED ? vD.createElement(XD.d, LD({
        option: vD.createElement(RD.d, LD({
          type: ED
        }, cD)),
        isActive: aD,
        shapeType: "symbols"
      }, cD)) : vD.createElement(XD.d, LD({
        option: ED,
        isActive: aD,
        shapeType: "symbols"
      }, cD))
    }

    function zD(DD) {
      return zD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, zD(DD)
    }

    function fD() {
      return fD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, fD.apply(this, arguments)
    }

    function lD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function hD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? lD(Object(aD), !0).forEach((function(ED) {
          OD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : lD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function YD(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, dD(cD.key), cD)
      }
    }

    function UD(DD, ED, aD) {
      return ED = gD(ED),
        function(DD, ED) {
          if (ED && ("object" === zD(ED) || "function" === typeof ED)) return ED;
          if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, pD() ? Reflect.construct(ED, aD || [], gD(DD).constructor) : ED.apply(DD, aD))
    }

    function pD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (pD = function() {
        return !!DD
      })()
    }

    function gD(DD) {
      return gD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, gD(DD)
    }

    function ZD(DD, ED) {
      return ZD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
        return DD.__proto__ = ED, DD
      }, ZD(DD, ED)
    }

    function OD(DD, ED, aD) {
      return (ED = dD(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function dD(DD) {
      var ED = function(DD, ED) {
        if ("object" != zD(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != zD(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == zD(ED) ? ED : ED + ""
    }
    var DE = function(DD) {
      function ED() {
        var DD;
        ! function(DD, ED) {
          if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
        }(this, ED);
        for (var aD = arguments.length, cD = new Array(aD), mD = 0; mD < aD; mD++) cD[mD] = arguments[mD];
        return OD(DD = UD(this, ED, [].concat(cD)), "state", {
          isAnimationFinished: !1
        }), OD(DD, "handleAnimationEnd", (function() {
          DD.setState({
            isAnimationFinished: !0
          })
        })), OD(DD, "handleAnimationStart", (function() {
          DD.setState({
            isAnimationFinished: !1
          })
        })), OD(DD, "id", (0, qD.O)("recharts-scatter-")), DD
      }
      return function(DD, ED) {
        if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(ED && ED.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), ED && ZD(DD, ED)
      }(ED, DD), aD = ED, cD = [{
        key: "renderSymbolsStatically",
        value: function(DD) {
          var ED = this,
            aD = this.props,
            cD = aD.shape,
            mD = aD.activeShape,
            kD = aD.activeIndex,
            TD = (0, eD.e)(this.props, !1);
          return DD.map((function(DD, aD) {
            var nD = kD === aD,
              sD = nD ? mD : cD,
              ID = hD(hD({}, TD), DD);
            return vD.createElement(jD.b, fD({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === DD || void 0 === DD ? void 0 : DD.cx, "-").concat(null === DD || void 0 === DD ? void 0 : DD.cy, "-").concat(null === DD || void 0 === DD ? void 0 : DD.size, "-").concat(aD)
            }, (0, JD.p)(ED.props, DD, aD), {
              role: "img"
            }), vD.createElement(iD, fD({
              option: sD,
              isActive: nD,
              key: "symbol-".concat(aD)
            }, ID)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var DD = this,
            ED = this.props,
            aD = ED.points,
            cD = ED.isAnimationActive,
            mD = ED.animationBegin,
            kD = ED.animationDuration,
            TD = ED.animationEasing,
            sD = ED.animationId,
            ID = this.state.prevPoints;
          return vD.createElement(nD.b, {
            Fy: mD,
            duration: kD,
            isActive: cD,
            easing: TD,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(sD),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(ED) {
            var cD = ED.t,
              mD = aD.map((function(DD, ED) {
                var aD = ID && ID[ED];
                if (aD) {
                  var mD = (0, qD.y)(aD.cx, DD.cx),
                    kD = (0, qD.y)(aD.cy, DD.cy),
                    TD = (0, qD.y)(aD.size, DD.size);
                  return hD(hD({}, DD), {}, {
                    cx: mD(cD),
                    cy: kD(cD),
                    size: TD(cD)
                  })
                }
                var vD = (0, qD.y)(0, DD.size);
                return hD(hD({}, DD), {}, {
                  size: vD(cD)
                })
              }));
            return vD.createElement(jD.b, null, DD.renderSymbolsStatically(mD))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var DD = this.props,
            ED = DD.points,
            aD = DD.isAnimationActive,
            cD = this.state.prevPoints;
          return !(aD && ED && ED.length) || cD && yD()(cD, ED) ? this.renderSymbolsStatically(ED) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var DD = this.props,
            ED = DD.points,
            aD = DD.xAxis,
            cD = DD.yAxis,
            mD = DD.children,
            kD = (0, eD.f)(mD, QD.c);
          return kD ? kD.map((function(DD, mD) {
            var kD = DD.props,
              TD = kD.direction,
              nD = kD.dataKey;
            return vD.cloneElement(DD, {
              key: "".concat(TD, "-").concat(nD, "-").concat(ED[mD]),
              data: ED,
              xAxis: aD,
              yAxis: cD,
              layout: "x" === TD ? "vertical" : "horizontal",
              dataPointFormatter: function(DD, ED) {
                return {
                  x: DD.cx,
                  y: DD.cy,
                  value: "x" === TD ? +DD.node.x : +DD.node.y,
                  errorVal: (0, BD.X)(DD, ED)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var DD, ED, aD = this.props,
            cD = aD.points,
            mD = aD.line,
            kD = aD.lineType,
            TD = aD.lineJointType,
            nD = (0, eD.e)(this.props, !1),
            sD = (0, eD.e)(mD, !1);
          if ("joint" === kD) DD = cD.map((function(DD) {
            return {
              x: DD.cx,
              y: DD.cy
            }
          }));
          else if ("fitting" === kD) {
            var ID = (0, qD.n)(cD),
              uD = ID.xmin,
              yD = ID.xmax,
              SD = ID.a,
              FD = ID.b,
              VD = function(DD) {
                return SD * DD + FD
              };
            DD = [{
              x: uD,
              y: VD(uD)
            }, {
              x: yD,
              y: VD(yD)
            }]
          }
          var bD = hD(hD(hD({}, nD), {}, {
            fill: "none",
            stroke: nD && nD.fill
          }, sD), {}, {
            points: DD
          });
          return ED = vD.isValidElement(mD) ? vD.cloneElement(mD, bD) : CD()(mD) ? mD(bD) : vD.createElement(HD.c, fD({}, bD, {
            type: TD
          })), vD.createElement(jD.b, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, ED)
        }
      }, {
        key: "render",
        value: function() {
          var DD = this.props,
            ED = DD.hide,
            aD = DD.points,
            cD = DD.line,
            mD = DD.className,
            kD = DD.xAxis,
            TD = DD.yAxis,
            nD = DD.left,
            sD = DD.top,
            uD = DD.width,
            yD = DD.height,
            SD = DD.id,
            CD = DD.isAnimationActive;
          if (ED || !aD || !aD.length) return null;
          var eD = this.state.isAnimationFinished,
            bD = (0, FD.d)("recharts-scatter", mD),
            WD = kD && kD.allowDataOverflow,
            wD = TD && TD.allowDataOverflow,
            MD = WD || wD,
            AD = ID()(SD) ? this.id : SD;
          return vD.createElement(jD.b, {
            className: bD,
            clipPath: MD ? "url(#clipPath-".concat(AD, ")") : null
          }, WD || wD ? vD.createElement("defs", null, vD.createElement("clipPath", {
            id: "clipPath-".concat(AD)
          }, vD.createElement("rect", {
            x: WD ? nD : nD - uD / 2,
            y: wD ? sD : sD - yD / 2,
            width: WD ? uD : 2 * uD,
            height: wD ? yD : 2 * yD
          }))) : null, cD && this.renderLine(), this.renderErrorBar(), vD.createElement(jD.b, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!CD || eD) && VD.e.renderCallByParent(this.props, aD))
        }
      }], mD = [{
        key: "getDerivedStateFromProps",
        value: function(DD, ED) {
          return DD.animationId !== ED.prevAnimationId ? {
            prevAnimationId: DD.animationId,
            curPoints: DD.points,
            prevPoints: ED.curPoints
          } : DD.points !== ED.curPoints ? {
            curPoints: DD.points
          } : null
        }
      }], cD && YD(aD.prototype, cD), mD && YD(aD, mD), Object.defineProperty(aD, "prototype", {
        writable: !1
      }), aD;
      var aD, cD, mD
    }(vD.PureComponent);
    OD(DE, "displayName", "Scatter"), OD(DE, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !bD.e.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), OD(DE, "getComposedData", (function(DD) {
      var ED = DD.xAxis,
        aD = DD.yAxis,
        cD = DD.zAxis,
        mD = DD.item,
        kD = DD.displayedData,
        TD = DD.xAxisTicks,
        vD = DD.yAxisTicks,
        nD = DD.offset,
        sD = mD.props.tooltipType,
        uD = (0, eD.f)(mD.props.children, rD.e),
        yD = ID()(ED.dataKey) ? mD.props.dataKey : ED.dataKey,
        SD = ID()(aD.dataKey) ? mD.props.dataKey : aD.dataKey,
        CD = cD && cD.dataKey,
        FD = cD ? cD.range : KD.defaultProps.range,
        jD = FD && FD[0],
        VD = ED.scale.bandwidth ? ED.scale.bandwidth() : 0,
        bD = aD.scale.bandwidth ? aD.scale.bandwidth() : 0,
        WD = kD.map((function(DD, kD) {
          var nD = (0, BD.X)(DD, yD),
            FD = (0, BD.X)(DD, SD),
            eD = !ID()(CD) && (0, BD.X)(DD, CD) || "-",
            WD = [{
              name: ID()(ED.dataKey) ? mD.props.name : ED.name || ED.dataKey,
              unit: ED.unit || "",
              value: nD,
              payload: DD,
              dataKey: yD,
              type: sD
            }, {
              name: ID()(aD.dataKey) ? mD.props.name : aD.name || aD.dataKey,
              unit: aD.unit || "",
              value: FD,
              payload: DD,
              dataKey: SD,
              type: sD
            }];
          "-" !== eD && WD.push({
            name: cD.name || cD.dataKey,
            unit: cD.unit || "",
            value: eD,
            payload: DD,
            dataKey: CD,
            type: sD
          });
          var wD = (0, BD.E)({
              axis: ED,
              ticks: TD,
              bandSize: VD,
              entry: DD,
              index: kD,
              dataKey: yD
            }),
            MD = (0, BD.E)({
              axis: aD,
              ticks: vD,
              bandSize: bD,
              entry: DD,
              index: kD,
              dataKey: SD
            }),
            AD = "-" !== eD ? cD.scale(eD) : jD,
            PD = Math.sqrt(Math.max(AD, 0) / Math.PI);
          return hD(hD({}, DD), {}, {
            cx: wD,
            cy: MD,
            x: wD - PD,
            y: MD - PD,
            xAxis: ED,
            yAxis: aD,
            zAxis: cD,
            width: 2 * PD,
            height: 2 * PD,
            size: AD,
            node: {
              x: nD,
              y: FD,
              z: eD
            },
            tooltipPayload: WD,
            tooltipPosition: {
              x: wD,
              y: MD
            },
            payload: DD
          }, uD && uD[kD] && uD[kD].props)
        }));
      return hD({
        points: WD
      }, nD)
    }));
    var EE = aD(10193),
      aE = aD(10209),
      cE = aD(10046),
      mE = (0, cD.b)({
        chartName: "ComposedChart",
        GraphicalChild: [TD.d, mD.e, kD.b, DE],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: EE.b
        }, {
          axisType: "yAxis",
          AxisComp: aE.e
        }, {
          axisType: "zAxis",
          AxisComp: KD
        }],
        formatAxisMap: cE.e
      })
  },
  9289: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => La
    });
    var cD = aD(70),
      mD = aD(9241),
      kD = aD.n(mD),
      TD = aD(9091),
      vD = aD.n(TD),
      nD = aD(9293),
      sD = aD.n(nD),
      ID = aD(9003),
      uD = aD.n(ID),
      yD = aD(9339),
      SD = aD.n(yD),
      CD = aD(8872),
      FD = aD.n(CD),
      jD = aD(8868),
      VD = aD(9763),
      eD = aD(9767),
      bD = aD(9772),
      WD = aD(9777),
      wD = aD(9833),
      MD = aD(9906),
      AD = aD(9914),
      PD = aD(9258),
      ND = aD(9950),
      GD = aD(9926),
      tD = aD(9943),
      KD = aD(8966);

    function HD(DD) {
      return HD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, HD(DD)
    }

    function QD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function rD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? QD(Object(aD), !0).forEach((function(ED) {
          qD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : QD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function qD(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != HD(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != HD(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == HD(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }
    var BD = ["Webkit", "Moz", "O", "ms"];

    function JD(DD) {
      return JD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, JD(DD)
    }

    function RD() {
      return RD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, RD.apply(this, arguments)
    }

    function XD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function oD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? XD(Object(aD), !0).forEach((function(ED) {
          lD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : XD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function LD(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, hD(cD.key), cD)
      }
    }

    function xD(DD, ED, aD) {
      return ED = zD(ED),
        function(DD, ED) {
          if (ED && ("object" === JD(ED) || "function" === typeof ED)) return ED;
          if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, iD() ? Reflect.construct(ED, aD || [], zD(DD).constructor) : ED.apply(DD, aD))
    }

    function iD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (iD = function() {
        return !!DD
      })()
    }

    function zD(DD) {
      return zD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, zD(DD)
    }

    function fD(DD, ED) {
      return fD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
        return DD.__proto__ = ED, DD
      }, fD(DD, ED)
    }

    function lD(DD, ED, aD) {
      return (ED = hD(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function hD(DD) {
      var ED = function(DD, ED) {
        if ("object" != JD(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != JD(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == JD(ED) ? ED : ED + ""
    }
    var YD = function(DD) {
        return DD.changedTouches && !!DD.changedTouches.length
      },
      UD = function(DD) {
        function ED(DD) {
          var aD;
          return function(DD, ED) {
            if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
          }(this, ED), lD(aD = xD(this, ED, [DD]), "handleDrag", (function(DD) {
            aD.leaveTimer && (clearTimeout(aD.leaveTimer), aD.leaveTimer = null), aD.state.isTravellerMoving ? aD.handleTravellerMove(DD) : aD.state.isSlideMoving && aD.handleSlideDrag(DD)
          })), lD(aD, "handleTouchMove", (function(DD) {
            null != DD.changedTouches && DD.changedTouches.length > 0 && aD.handleDrag(DD.changedTouches[0])
          })), lD(aD, "handleDragEnd", (function() {
            aD.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var DD = aD.props,
                ED = DD.endIndex,
                cD = DD.onDragEnd,
                mD = DD.startIndex;
              null === cD || void 0 === cD || cD({
                endIndex: ED,
                startIndex: mD
              })
            })), aD.detachDragEndListener()
          })), lD(aD, "handleLeaveWrapper", (function() {
            (aD.state.isTravellerMoving || aD.state.isSlideMoving) && (aD.leaveTimer = window.setTimeout(aD.handleDragEnd, aD.props.leaveTimeOut))
          })), lD(aD, "handleEnterSlideOrTraveller", (function() {
            aD.setState({
              isTextActive: !0
            })
          })), lD(aD, "handleLeaveSlideOrTraveller", (function() {
            aD.setState({
              isTextActive: !1
            })
          })), lD(aD, "handleSlideDragStart", (function(DD) {
            var ED = YD(DD) ? DD.changedTouches[0] : DD;
            aD.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: ED.pageX
            }), aD.attachDragEndListener()
          })), aD.travellerDragStartHandlers = {
            startX: aD.handleTravellerDragStart.bind(aD, "startX"),
            endX: aD.handleTravellerDragStart.bind(aD, "endX")
          }, aD.state = {}, aD
        }
        return function(DD, ED) {
          if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
          DD.prototype = Object.create(ED && ED.prototype, {
            constructor: {
              value: DD,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(DD, "prototype", {
            writable: !1
          }), ED && fD(DD, ED)
        }(ED, DD), aD = ED, mD = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(DD) {
            var aD = DD.startX,
              cD = DD.endX,
              mD = this.state.scaleValues,
              kD = this.props,
              TD = kD.gap,
              vD = kD.data.length - 1,
              nD = Math.min(aD, cD),
              sD = Math.max(aD, cD),
              ID = ED.getIndexInRange(mD, nD),
              uD = ED.getIndexInRange(mD, sD);
            return {
              startIndex: ID - ID % TD,
              endIndex: uD === vD ? vD : uD - uD % TD
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(DD) {
            var ED = this.props,
              aD = ED.data,
              cD = ED.tickFormatter,
              mD = ED.dataKey,
              kD = (0, tD.X)(aD[DD], mD, DD);
            return vD()(cD) ? cD(kD, DD) : kD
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
          value: function(DD) {
            var ED = this.state,
              aD = ED.slideMoveStartX,
              cD = ED.startX,
              mD = ED.endX,
              kD = this.props,
              TD = kD.x,
              vD = kD.width,
              nD = kD.travellerWidth,
              sD = kD.startIndex,
              ID = kD.endIndex,
              uD = kD.onChange,
              yD = DD.pageX - aD;
            yD > 0 ? yD = Math.min(yD, TD + vD - nD - mD, TD + vD - nD - cD) : yD < 0 && (yD = Math.max(yD, TD - cD, TD - mD));
            var SD = this.getIndex({
              startX: cD + yD,
              endX: mD + yD
            });
            SD.startIndex === sD && SD.endIndex === ID || !uD || uD(SD), this.setState({
              startX: cD + yD,
              endX: mD + yD,
              slideMoveStartX: DD.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(DD, ED) {
            var aD = YD(ED) ? ED.changedTouches[0] : ED;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: DD,
              brushMoveStartX: aD.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(DD) {
            var ED = this.state,
              aD = ED.brushMoveStartX,
              cD = ED.movingTravellerId,
              mD = ED.endX,
              kD = ED.startX,
              TD = this.state[cD],
              vD = this.props,
              nD = vD.x,
              sD = vD.width,
              ID = vD.travellerWidth,
              uD = vD.onChange,
              yD = vD.gap,
              SD = vD.data,
              CD = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              FD = DD.pageX - aD;
            FD > 0 ? FD = Math.min(FD, nD + sD - ID - TD) : FD < 0 && (FD = Math.max(FD, nD - TD)), CD[cD] = TD + FD;
            var jD = this.getIndex(CD),
              VD = jD.startIndex,
              eD = jD.endIndex;
            this.setState(lD(lD({}, cD, TD + FD), "brushMoveStartX", DD.pageX), (function() {
              uD && function() {
                var DD = SD.length - 1;
                return "startX" === cD && (mD > kD ? VD % yD === 0 : eD % yD === 0) || mD < kD && eD === DD || "endX" === cD && (mD > kD ? eD % yD === 0 : VD % yD === 0) || mD > kD && eD === DD
              }() && uD(jD)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(DD, ED) {
            var aD = this,
              cD = this.state,
              mD = cD.scaleValues,
              kD = cD.startX,
              TD = cD.endX,
              vD = this.state[ED],
              nD = mD.indexOf(vD);
            if (-1 !== nD) {
              var sD = nD + DD;
              if (!(-1 === sD || sD >= mD.length)) {
                var ID = mD[sD];
                "startX" === ED && ID >= TD || "endX" === ED && ID <= kD || this.setState(lD({}, ED, ID), (function() {
                  aD.props.onChange(aD.getIndex({
                    startX: aD.state.startX,
                    endX: aD.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var DD = this.props,
              ED = DD.x,
              aD = DD.y,
              mD = DD.width,
              kD = DD.height,
              TD = DD.fill,
              vD = DD.stroke;
            return cD.createElement("rect", {
              stroke: vD,
              fill: TD,
              x: ED,
              y: aD,
              width: mD,
              height: kD
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var DD = this.props,
              ED = DD.x,
              aD = DD.y,
              mD = DD.width,
              kD = DD.height,
              TD = DD.data,
              vD = DD.children,
              nD = DD.padding,
              sD = cD.Children.only(vD);
            return sD ? cD.cloneElement(sD, {
              x: ED,
              y: aD,
              width: mD,
              height: kD,
              margin: nD,
              compact: !0,
              data: TD
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(DD, aD) {
            var mD, kD, TD = this,
              vD = this.props,
              nD = vD.y,
              sD = vD.travellerWidth,
              ID = vD.height,
              uD = vD.traveller,
              yD = vD.ariaLabel,
              SD = vD.data,
              CD = vD.startIndex,
              FD = vD.endIndex,
              jD = Math.max(DD, this.props.x),
              VD = oD(oD({}, (0, PD.e)(this.props, !1)), {}, {
                x: jD,
                y: nD,
                width: sD,
                height: ID
              }),
              eD = yD || "Min value: ".concat(null === (mD = SD[CD]) || void 0 === mD ? void 0 : mD.name, ", Max value: ").concat(null === (kD = SD[FD]) || void 0 === kD ? void 0 : kD.name);
            return cD.createElement(bD.b, {
              tabIndex: 0,
              role: "slider",
              "aria-label": eD,
              "aria-valuenow": DD,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[aD],
              onTouchStart: this.travellerDragStartHandlers[aD],
              onKeyDown: function(DD) {
                ["ArrowLeft", "ArrowRight"].includes(DD.key) && (DD.preventDefault(), DD.stopPropagation(), TD.handleTravellerMoveKeyboard("ArrowRight" === DD.key ? 1 : -1, aD))
              },
              onFocus: function() {
                TD.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                TD.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, ED.renderTraveller(uD, VD))
          }
        }, {
          key: "renderSlide",
          value: function(DD, ED) {
            var aD = this.props,
              mD = aD.y,
              kD = aD.height,
              TD = aD.stroke,
              vD = aD.travellerWidth,
              nD = Math.min(DD, ED) + vD,
              sD = Math.max(Math.abs(ED - DD) - vD, 0);
            return cD.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: TD,
              fillOpacity: .2,
              x: nD,
              y: mD,
              width: sD,
              height: kD
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var DD = this.props,
              ED = DD.startIndex,
              aD = DD.endIndex,
              mD = DD.y,
              kD = DD.height,
              TD = DD.travellerWidth,
              vD = DD.stroke,
              nD = this.state,
              sD = nD.startX,
              ID = nD.endX,
              uD = {
                pointerEvents: "none",
                fill: vD
              };
            return cD.createElement(bD.b, {
              className: "recharts-brush-texts"
            }, cD.createElement(GD.c, RD({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(sD, ID) - 5,
              y: mD + kD / 2
            }, uD), this.getTextOfTick(ED)), cD.createElement(GD.c, RD({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(sD, ID) + TD + 5,
              y: mD + kD / 2
            }, uD), this.getTextOfTick(aD)))
          }
        }, {
          key: "render",
          value: function() {
            var DD = this.props,
              ED = DD.data,
              aD = DD.className,
              mD = DD.children,
              kD = DD.x,
              TD = DD.y,
              vD = DD.width,
              nD = DD.height,
              sD = DD.alwaysShowText,
              ID = this.state,
              uD = ID.startX,
              yD = ID.endX,
              SD = ID.isTextActive,
              CD = ID.isSlideMoving,
              FD = ID.isTravellerMoving,
              VD = ID.isTravellerFocused;
            if (!ED || !ED.length || !(0, KD.E)(kD) || !(0, KD.E)(TD) || !(0, KD.E)(vD) || !(0, KD.E)(nD) || vD <= 0 || nD <= 0) return null;
            var eD = (0, jD.d)("recharts-brush", aD),
              WD = 1 === cD.Children.count(mD),
              wD = function(DD, ED) {
                if (!DD) return null;
                var aD = DD.replace(/(\w)/, (function(DD) {
                    return DD.toUpperCase()
                  })),
                  cD = BD.reduce((function(DD, cD) {
                    return rD(rD({}, DD), {}, qD({}, cD + aD, ED))
                  }), {});
                return cD[DD] = ED, cD
              }("userSelect", "none");
            return cD.createElement(bD.b, {
              className: eD,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: wD
            }, this.renderBackground(), WD && this.renderPanorama(), this.renderSlide(uD, yD), this.renderTravellerLayer(uD, "startX"), this.renderTravellerLayer(yD, "endX"), (SD || CD || FD || VD || sD) && this.renderText())
          }
        }], kD = [{
          key: "renderDefaultTraveller",
          value: function(DD) {
            var ED = DD.x,
              aD = DD.y,
              mD = DD.width,
              kD = DD.height,
              TD = DD.stroke,
              vD = Math.floor(aD + kD / 2) - 1;
            return cD.createElement(cD.Fragment, null, cD.createElement("rect", {
              x: ED,
              y: aD,
              width: mD,
              height: kD,
              fill: TD,
              stroke: "none"
            }), cD.createElement("line", {
              x1: ED + 1,
              y1: vD,
              x2: ED + mD - 1,
              y2: vD,
              fill: "none",
              stroke: "#fff"
            }), cD.createElement("line", {
              x1: ED + 1,
              y1: vD + 2,
              x2: ED + mD - 1,
              y2: vD + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(DD, aD) {
            return cD.isValidElement(DD) ? cD.cloneElement(DD, aD) : vD()(DD) ? DD(aD) : ED.renderDefaultTraveller(aD)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(DD, ED) {
            var aD = DD.data,
              cD = DD.width,
              mD = DD.x,
              kD = DD.travellerWidth,
              TD = DD.updateId,
              vD = DD.startIndex,
              nD = DD.endIndex;
            if (aD !== ED.prevData || TD !== ED.prevUpdateId) return oD({
              prevData: aD,
              prevTravellerWidth: kD,
              prevUpdateId: TD,
              prevX: mD,
              prevWidth: cD
            }, aD && aD.length ? function(DD) {
              var ED = DD.data,
                aD = DD.startIndex,
                cD = DD.endIndex,
                mD = DD.x,
                kD = DD.width,
                TD = DD.travellerWidth;
              if (!ED || !ED.length) return {};
              var vD = ED.length,
                nD = (0, ND.h)().domain(sD()(0, vD)).range([mD, mD + kD - TD]),
                ID = nD.domain().map((function(DD) {
                  return nD(DD)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: nD(aD),
                endX: nD(cD),
                scale: nD,
                scaleValues: ID
              }
            }({
              data: aD,
              width: cD,
              x: mD,
              travellerWidth: kD,
              startIndex: vD,
              endIndex: nD
            }) : {
              scale: null,
              scaleValues: null
            });
            if (ED.scale && (cD !== ED.prevWidth || mD !== ED.prevX || kD !== ED.prevTravellerWidth)) {
              ED.scale.range([mD, mD + cD - kD]);
              var ID = ED.scale.domain().map((function(DD) {
                return ED.scale(DD)
              }));
              return {
                prevData: aD,
                prevTravellerWidth: kD,
                prevUpdateId: TD,
                prevX: mD,
                prevWidth: cD,
                startX: ED.scale(DD.startIndex),
                endX: ED.scale(DD.endIndex),
                scaleValues: ID
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(DD, ED) {
            for (var aD = 0, cD = DD.length - 1; cD - aD > 1;) {
              var mD = Math.floor((aD + cD) / 2);
              DD[mD] > ED ? cD = mD : aD = mD
            }
            return ED >= DD[cD] ? cD : aD
          }
        }], mD && LD(aD.prototype, mD), kD && LD(aD, kD), Object.defineProperty(aD, "prototype", {
          writable: !1
        }), aD;
        var aD, mD, kD
      }(cD.PureComponent);
    lD(UD, "displayName", "Brush"), lD(UD, "defaultProps", {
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
    var pD = aD(9935),
      gD = aD(10020),
      ZD = aD(10032),
      OD = aD(10041),
      dD = aD(10046),
      DE = aD(9250);

    function EE() {
      return EE = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, EE.apply(this, arguments)
    }

    function aE(DD) {
      return aE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, aE(DD)
    }

    function cE(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function mE(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? cE(Object(aD), !0).forEach((function(ED) {
          IE(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : cE(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function kE(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, uE(cD.key), cD)
      }
    }

    function TE(DD, ED, aD) {
      return ED = nE(ED),
        function(DD, ED) {
          if (ED && ("object" === aE(ED) || "function" === typeof ED)) return ED;
          if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, vE() ? Reflect.construct(ED, aD || [], nE(DD).constructor) : ED.apply(DD, aD))
    }

    function vE() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (vE = function() {
        return !!DD
      })()
    }

    function nE(DD) {
      return nE = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, nE(DD)
    }

    function sE(DD, ED) {
      return sE = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
        return DD.__proto__ = ED, DD
      }, sE(DD, ED)
    }

    function IE(DD, ED, aD) {
      return (ED = uE(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function uE(DD) {
      var ED = function(DD, ED) {
        if ("object" != aE(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != aE(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == aE(ED) ? ED : ED + ""
    }
    var yE = function(DD) {
      function ED() {
        return function(DD, ED) {
          if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
        }(this, ED), TE(this, ED, arguments)
      }
      return function(DD, ED) {
        if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(ED && ED.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), ED && sE(DD, ED)
      }(ED, DD), aD = ED, (mD = [{
        key: "render",
        value: function() {
          var DD = this.props,
            aD = DD.x,
            mD = DD.y,
            kD = DD.r,
            TD = DD.alwaysShow,
            vD = DD.clipPathId,
            nD = (0, KD.C)(aD),
            sD = (0, KD.C)(mD);
          if ((0, DE.e)(void 0 === TD, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !nD || !sD) return null;
          var ID = function(DD) {
            var ED = DD.x,
              aD = DD.y,
              cD = DD.xAxis,
              mD = DD.yAxis,
              kD = (0, dD.d)({
                x: cD.scale,
                y: mD.scale
              }),
              TD = kD.apply({
                x: ED,
                y: aD
              }, {
                bandAware: !0
              });
            return (0, OD.b)(DD, "discard") && !kD.isInRange(TD) ? null : TD
          }(this.props);
          if (!ID) return null;
          var uD = ID.x,
            yD = ID.y,
            SD = this.props,
            CD = SD.shape,
            FD = SD.className,
            VD = mE(mE({
              clipPath: (0, OD.b)(this.props, "hidden") ? "url(#".concat(vD, ")") : void 0
            }, (0, PD.e)(this.props, !0)), {}, {
              cx: uD,
              cy: yD
            });
          return cD.createElement(bD.b, {
            className: (0, jD.d)("recharts-reference-dot", FD)
          }, ED.renderDot(CD, VD), ZD.b.renderCallByParent(this.props, {
            x: uD - kD,
            y: yD - kD,
            width: 2 * kD,
            height: 2 * kD
          }))
        }
      }]) && kE(aD.prototype, mD), kD && kE(aD, kD), Object.defineProperty(aD, "prototype", {
        writable: !1
      }), aD;
      var aD, mD, kD
    }(cD.Component);
    IE(yE, "displayName", "ReferenceDot"), IE(yE, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), IE(yE, "renderDot", (function(DD, ED) {
      return cD.isValidElement(DD) ? cD.cloneElement(DD, ED) : vD()(DD) ? DD(ED) : cD.createElement(MD.c, EE({}, ED, {
        cx: ED.cx,
        cy: ED.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var SE = aD(10128);

    function CE() {
      return CE = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, CE.apply(this, arguments)
    }

    function FE(DD) {
      return FE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, FE(DD)
    }

    function jE(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function VE(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? jE(Object(aD), !0).forEach((function(ED) {
          AE(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : jE(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function eE(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, PE(cD.key), cD)
      }
    }

    function bE(DD, ED, aD) {
      return ED = wE(ED),
        function(DD, ED) {
          if (ED && ("object" === FE(ED) || "function" === typeof ED)) return ED;
          if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, WE() ? Reflect.construct(ED, aD || [], wE(DD).constructor) : ED.apply(DD, aD))
    }

    function WE() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (WE = function() {
        return !!DD
      })()
    }

    function wE(DD) {
      return wE = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, wE(DD)
    }

    function ME(DD, ED) {
      return ME = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
        return DD.__proto__ = ED, DD
      }, ME(DD, ED)
    }

    function AE(DD, ED, aD) {
      return (ED = PE(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function PE(DD) {
      var ED = function(DD, ED) {
        if ("object" != FE(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != FE(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == FE(ED) ? ED : ED + ""
    }
    var NE = function(DD) {
      function ED() {
        return function(DD, ED) {
          if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
        }(this, ED), bE(this, ED, arguments)
      }
      return function(DD, ED) {
        if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(ED && ED.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), ED && ME(DD, ED)
      }(ED, DD), aD = ED, (mD = [{
        key: "render",
        value: function() {
          var DD = this.props,
            aD = DD.x1,
            mD = DD.x2,
            kD = DD.y1,
            TD = DD.y2,
            vD = DD.className,
            nD = DD.alwaysShow,
            sD = DD.clipPathId;
          (0, DE.e)(void 0 === nD, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var ID = (0, KD.C)(aD),
            uD = (0, KD.C)(mD),
            yD = (0, KD.C)(kD),
            SD = (0, KD.C)(TD),
            CD = this.props.shape;
          if (!ID && !uD && !yD && !SD && !CD) return null;
          var FD = function(DD, ED, aD, cD, mD) {
            var kD = mD.x1,
              TD = mD.x2,
              vD = mD.y1,
              nD = mD.y2,
              sD = mD.xAxis,
              ID = mD.yAxis;
            if (!sD || !ID) return null;
            var uD = (0, dD.d)({
                x: sD.scale,
                y: ID.scale
              }),
              yD = {
                x: DD ? uD.x.apply(kD, {
                  position: "start"
                }) : uD.x.rangeMin,
                y: aD ? uD.y.apply(vD, {
                  position: "start"
                }) : uD.y.rangeMin
              },
              SD = {
                x: ED ? uD.x.apply(TD, {
                  position: "end"
                }) : uD.x.rangeMax,
                y: cD ? uD.y.apply(nD, {
                  position: "end"
                }) : uD.y.rangeMax
              };
            return !(0, OD.b)(mD, "discard") || uD.isInRange(yD) && uD.isInRange(SD) ? (0, dD.j)(yD, SD) : null
          }(ID, uD, yD, SD, this.props);
          if (!FD && !CD) return null;
          var VD = (0, OD.b)(this.props, "hidden") ? "url(#".concat(sD, ")") : void 0;
          return cD.createElement(bD.b, {
            className: (0, jD.d)("recharts-reference-area", vD)
          }, ED.renderRect(CD, VE(VE({
            clipPath: VD
          }, (0, PD.e)(this.props, !0)), FD)), ZD.b.renderCallByParent(this.props, FD))
        }
      }]) && eE(aD.prototype, mD), kD && eE(aD, kD), Object.defineProperty(aD, "prototype", {
        writable: !1
      }), aD;
      var aD, mD, kD
    }(cD.Component);

    function GE(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return tE(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || function(DD, ED) {
        if (!DD) return;
        if ("string" === typeof DD) return tE(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === aD && DD.constructor && (aD = DD.constructor.name);
        if ("Map" === aD || "Set" === aD) return Array.from(DD);
        if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return tE(DD, ED)
      }(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function tE(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }
    AE(NE, "displayName", "ReferenceArea"), AE(NE, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), AE(NE, "renderRect", (function(DD, ED) {
      return cD.isValidElement(DD) ? cD.cloneElement(DD, ED) : vD()(DD) ? DD(ED) : cD.createElement(AD.b, CE({}, ED, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var KE = function(DD, ED, aD, cD, mD) {
        var kD = (0, PD.f)(DD, SE.e),
          TD = (0, PD.f)(DD, yE),
          vD = [].concat(GE(kD), GE(TD)),
          nD = (0, PD.f)(DD, NE),
          sD = "".concat(cD, "Id"),
          ID = cD[0],
          uD = ED;
        if (vD.length && (uD = vD.reduce((function(DD, ED) {
            if (ED.props[sD] === aD && (0, OD.b)(ED.props, "extendDomain") && (0, KD.E)(ED.props[ID])) {
              var cD = ED.props[ID];
              return [Math.min(DD[0], cD), Math.max(DD[1], cD)]
            }
            return DD
          }), uD)), nD.length) {
          var yD = "".concat(ID, "1"),
            SD = "".concat(ID, "2");
          uD = nD.reduce((function(DD, ED) {
            if (ED.props[sD] === aD && (0, OD.b)(ED.props, "extendDomain") && (0, KD.E)(ED.props[yD]) && (0, KD.E)(ED.props[SD])) {
              var cD = ED.props[yD],
                mD = ED.props[SD];
              return [Math.min(DD[0], cD, mD), Math.max(DD[1], cD, mD)]
            }
            return DD
          }), uD)
        }
        return mD && mD.length && (uD = mD.reduce((function(DD, ED) {
          return (0, KD.E)(ED) ? [Math.min(DD[0], ED), Math.max(DD[1], ED)] : DD
        }), uD)), uD
      },
      HE = aD(10037),
      QE = aD(9269),
      rE = aD(35),
      qE = new(aD.n(rE)()),
      BE = "recharts.syncMouseEvents",
      JE = aD(9278);

    function RE(DD) {
      return RE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, RE(DD)
    }

    function XE(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, LE(cD.key), cD)
      }
    }

    function oE(DD, ED, aD) {
      return (ED = LE(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function LE(DD) {
      var ED = function(DD, ED) {
        if ("object" != RE(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != RE(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == RE(ED) ? ED : ED + ""
    }
    var xE = function() {
      return DD = function DD() {
        ! function(DD, ED) {
          if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
        }(this, DD), oE(this, "activeIndex", 0), oE(this, "coordinateList", []), oE(this, "layout", "horizontal")
      }, (ED = [{
        key: "setDetails",
        value: function(DD) {
          var ED, aD = DD.coordinateList,
            cD = void 0 === aD ? null : aD,
            mD = DD.container,
            kD = void 0 === mD ? null : mD,
            TD = DD.layout,
            vD = void 0 === TD ? null : TD,
            nD = DD.offset,
            sD = void 0 === nD ? null : nD,
            ID = DD.mouseHandlerCallback,
            uD = void 0 === ID ? null : ID;
          this.coordinateList = null !== (ED = null !== cD && void 0 !== cD ? cD : this.coordinateList) && void 0 !== ED ? ED : [], this.container = null !== kD && void 0 !== kD ? kD : this.container, this.layout = null !== vD && void 0 !== vD ? vD : this.layout, this.offset = null !== sD && void 0 !== sD ? sD : this.offset, this.mouseHandlerCallback = null !== uD && void 0 !== uD ? uD : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(DD) {
          if (0 !== this.coordinateList.length) switch (DD.key) {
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
        value: function(DD) {
          this.activeIndex = DD
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var DD, ED;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var aD = this.container.getBoundingClientRect(),
              cD = aD.x,
              mD = aD.y,
              kD = aD.height,
              TD = this.coordinateList[this.activeIndex].coordinate,
              vD = (null === (DD = window) || void 0 === DD ? void 0 : DD.scrollX) || 0,
              nD = (null === (ED = window) || void 0 === ED ? void 0 : ED.scrollY) || 0,
              sD = cD + TD + vD,
              ID = mD + this.offset.top + kD / 2 + nD;
            this.mouseHandlerCallback({
              pageX: sD,
              pageY: ID
            })
          }
        }
      }]) && XE(DD.prototype, ED), aD && XE(DD, aD), Object.defineProperty(DD, "prototype", {
        writable: !1
      }), DD;
      var DD, ED, aD
    }();
    var iE = aD(10101),
      zE = aD(10180);

    function fE(DD) {
      return fE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, fE(DD)
    }
    var lE = ["x", "y", "top", "left", "width", "height", "className"];

    function hE() {
      return hE = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, hE.apply(this, arguments)
    }

    function YE(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function UE(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != fE(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != fE(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == fE(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function pE(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, cD)) {
            if (ED.indexOf(cD) >= 0) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }
    var gE = function(DD, ED, aD, cD, mD, kD) {
        return "M".concat(DD, ",").concat(mD, "v").concat(cD, "M").concat(kD, ",").concat(ED, "h").concat(aD)
      },
      ZE = function(DD) {
        var ED = DD.x,
          aD = void 0 === ED ? 0 : ED,
          mD = DD.y,
          kD = void 0 === mD ? 0 : mD,
          TD = DD.top,
          vD = void 0 === TD ? 0 : TD,
          nD = DD.left,
          sD = void 0 === nD ? 0 : nD,
          ID = DD.width,
          uD = void 0 === ID ? 0 : ID,
          yD = DD.height,
          SD = void 0 === yD ? 0 : yD,
          CD = DD.className,
          FD = function(DD) {
            for (var ED = 1; ED < arguments.length; ED++) {
              var aD = null != arguments[ED] ? arguments[ED] : {};
              ED % 2 ? YE(Object(aD), !0).forEach((function(ED) {
                UE(DD, ED, aD[ED])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : YE(Object(aD)).forEach((function(ED) {
                Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
              }))
            }
            return DD
          }({
            x: aD,
            y: kD,
            top: vD,
            left: sD,
            width: uD,
            height: SD
          }, pE(DD, lE));
        return (0, KD.E)(aD) && (0, KD.E)(kD) && (0, KD.E)(uD) && (0, KD.E)(SD) && (0, KD.E)(vD) && (0, KD.E)(sD) ? cD.createElement("path", hE({}, (0, PD.e)(FD, !0), {
          className: (0, jD.d)("recharts-cross", CD),
          d: gE(aD, kD, uD, SD, vD, sD)
        })) : null
      };

    function OE(DD) {
      var ED = DD.cx,
        aD = DD.cy,
        cD = DD.radius,
        mD = DD.startAngle,
        kD = DD.endAngle;
      return {
        points: [(0, HE.f)(ED, aD, cD, mD), (0, HE.f)(ED, aD, cD, kD)],
        cx: ED,
        cy: aD,
        radius: cD,
        startAngle: mD,
        endAngle: kD
      }
    }
    var dE = aD(10123);

    function Da(DD, ED, aD) {
      var cD, mD, kD, TD;
      if ("horizontal" === DD) kD = cD = ED.x, mD = aD.top, TD = aD.top + aD.height;
      else if ("vertical" === DD) TD = mD = ED.y, cD = aD.left, kD = aD.left + aD.width;
      else if (null != ED.cx && null != ED.cy) {
        if ("centric" !== DD) return OE(ED);
        var vD = ED.cx,
          nD = ED.cy,
          sD = ED.innerRadius,
          ID = ED.outerRadius,
          uD = ED.angle,
          yD = (0, HE.f)(vD, nD, sD, uD),
          SD = (0, HE.f)(vD, nD, ID, uD);
        cD = yD.x, mD = yD.y, kD = SD.x, TD = SD.y
      }
      return [{
        x: cD,
        y: mD
      }, {
        x: kD,
        y: TD
      }]
    }

    function Ea(DD) {
      return Ea = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, Ea(DD)
    }

    function aa(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function ca(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? aa(Object(aD), !0).forEach((function(ED) {
          ma(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : aa(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function ma(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != Ea(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != Ea(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == Ea(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function ka(DD) {
      var ED, aD, mD, kD = DD.element,
        TD = DD.tooltipEventType,
        vD = DD.isActive,
        nD = DD.activeCoordinate,
        sD = DD.activePayload,
        ID = DD.offset,
        uD = DD.activeTooltipIndex,
        yD = DD.tooltipAxisBandSize,
        SD = DD.layout,
        CD = DD.chartName,
        FD = null !== (ED = kD.props.cursor) && void 0 !== ED ? ED : null === (aD = kD.type.defaultProps) || void 0 === aD ? void 0 : aD.cursor;
      if (!kD || !FD || !vD || !nD || "ScatterChart" !== CD && "axis" !== TD) return null;
      var VD = zE.c;
      if ("ScatterChart" === CD) mD = nD, VD = ZE;
      else if ("BarChart" === CD) mD = function(DD, ED, aD, cD) {
        var mD = cD / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === DD ? ED.x - mD : aD.left + .5,
          y: "horizontal" === DD ? aD.top + .5 : ED.y - mD,
          width: "horizontal" === DD ? cD : aD.width - 1,
          height: "horizontal" === DD ? aD.height - 1 : cD
        }
      }(SD, nD, ID, yD), VD = AD.b;
      else if ("radial" === SD) {
        var eD = OE(nD),
          bD = eD.cx,
          WD = eD.cy,
          wD = eD.radius;
        mD = {
          cx: bD,
          cy: WD,
          startAngle: eD.startAngle,
          endAngle: eD.endAngle,
          innerRadius: wD,
          outerRadius: wD
        }, VD = dE.c
      } else mD = {
        points: Da(SD, nD, ID)
      }, VD = zE.c;
      var MD = ca(ca(ca(ca({
        stroke: "#ccc",
        pointerEvents: "none"
      }, ID), mD), (0, PD.e)(FD, !1)), {}, {
        payload: sD,
        payloadIndex: uD,
        className: (0, jD.d)("recharts-tooltip-cursor", FD.className)
      });
      return (0, cD.isValidElement)(FD) ? (0, cD.cloneElement)(FD, MD) : (0, cD.createElement)(VD, MD)
    }
    var Ta = aD(10146),
      va = ["item"],
      na = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function sa(DD) {
      return sa = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, sa(DD)
    }

    function Ia() {
      return Ia = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, Ia.apply(this, arguments)
    }

    function ua(DD, ED) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, ED) {
        var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != aD) {
          var cD, mD, kD, TD, vD = [],
            nD = !0,
            sD = !1;
          try {
            if (kD = (aD = aD.call(DD)).next, 0 === ED) {
              if (Object(aD) !== aD) return;
              nD = !1
            } else
              for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
          } catch (DD) {
            sD = !0, mD = DD
          } finally {
            try {
              if (!nD && null != aD.return && (TD = aD.return(), Object(TD) !== TD)) return
            } finally {
              if (sD) throw mD
            }
          }
          return vD
        }
      }(DD, ED) || ba(DD, ED) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ya(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, cD)) {
            if (ED.indexOf(cD) >= 0) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }

    function Sa(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, Pa(cD.key), cD)
      }
    }

    function Ca(DD, ED, aD) {
      return ED = ja(ED),
        function(DD, ED) {
          if (ED && ("object" === sa(ED) || "function" === typeof ED)) return ED;
          if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, Fa() ? Reflect.construct(ED, aD || [], ja(DD).constructor) : ED.apply(DD, aD))
    }

    function Fa() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (Fa = function() {
        return !!DD
      })()
    }

    function ja(DD) {
      return ja = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, ja(DD)
    }

    function Va(DD, ED) {
      return Va = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
        return DD.__proto__ = ED, DD
      }, Va(DD, ED)
    }

    function ea(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return Wa(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || ba(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ba(DD, ED) {
      if (DD) {
        if ("string" === typeof DD) return Wa(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        return "Object" === aD && DD.constructor && (aD = DD.constructor.name), "Map" === aD || "Set" === aD ? Array.from(DD) : "Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD) ? Wa(DD, ED) : void 0
      }
    }

    function Wa(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }

    function wa(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function Ma(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? wa(Object(aD), !0).forEach((function(ED) {
          Aa(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : wa(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function Aa(DD, ED, aD) {
      return (ED = Pa(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function Pa(DD) {
      var ED = function(DD, ED) {
        if ("object" != sa(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != sa(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == sa(ED) ? ED : ED + ""
    }
    var Na = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      Ga = {
        width: "100%",
        height: "100%"
      },
      ta = {
        x: 0,
        y: 0
      };

    function Ka(DD) {
      return DD
    }
    var Ha = function(DD, ED) {
      var aD = ED.graphicalItems,
        cD = ED.dataStartIndex,
        mD = ED.dataEndIndex,
        kD = (null !== aD && void 0 !== aD ? aD : []).reduce((function(DD, ED) {
          var aD = ED.props.data;
          return aD && aD.length ? [].concat(ea(DD), ea(aD)) : DD
        }), []);
      return kD.length > 0 ? kD : DD && DD.length && (0, KD.E)(cD) && (0, KD.E)(mD) ? DD.slice(cD, mD + 1) : []
    };

    function Qa(DD) {
      return "number" === DD ? [0, "auto"] : void 0
    }
    var ra = function(DD, ED, aD, cD) {
        var mD = DD.graphicalItems,
          kD = DD.tooltipAxis,
          TD = Ha(ED, DD);
        return aD < 0 || !mD || !mD.length || aD >= TD.length ? null : mD.reduce((function(mD, vD) {
          var nD, sD, ID = null !== (nD = vD.props.data) && void 0 !== nD ? nD : ED;
          if (ID && DD.dataStartIndex + DD.dataEndIndex !== 0 && DD.dataEndIndex - DD.dataStartIndex >= aD && (ID = ID.slice(DD.dataStartIndex, DD.dataEndIndex + 1)), kD.dataKey && !kD.allowDuplicatedCategory) {
            var uD = void 0 === ID ? TD : ID;
            sD = (0, KD.g)(uD, kD.dataKey, cD)
          } else sD = ID && ID[aD] || TD[aD];
          return sD ? [].concat(ea(mD), [(0, tD.U)(vD, sD)]) : mD
        }), [])
      },
      qa = function(DD, ED, aD, cD) {
        var mD = cD || {
            x: DD.chartX,
            y: DD.chartY
          },
          kD = function(DD, ED) {
            return "horizontal" === ED ? DD.x : "vertical" === ED ? DD.y : "centric" === ED ? DD.angle : DD.radius
          }(mD, aD),
          TD = DD.orderedTooltipTicks,
          vD = DD.tooltipAxis,
          nD = DD.tooltipTicks,
          sD = (0, tD.f)(kD, TD, nD, vD);
        if (sD >= 0 && nD) {
          var ID = nD[sD] && nD[sD].value,
            uD = ra(DD, ED, sD, ID),
            yD = function(DD, ED, aD, cD) {
              var mD = ED.find((function(DD) {
                return DD && DD.index === aD
              }));
              if (mD) {
                if ("horizontal" === DD) return {
                  x: mD.coordinate,
                  y: cD.y
                };
                if ("vertical" === DD) return {
                  x: cD.x,
                  y: mD.coordinate
                };
                if ("centric" === DD) {
                  var kD = mD.coordinate,
                    TD = cD.radius;
                  return Ma(Ma(Ma({}, cD), (0, HE.f)(cD.cx, cD.cy, TD, kD)), {}, {
                    angle: kD,
                    radius: TD
                  })
                }
                var vD = mD.coordinate,
                  nD = cD.angle;
                return Ma(Ma(Ma({}, cD), (0, HE.f)(cD.cx, cD.cy, vD, nD)), {}, {
                  angle: nD,
                  radius: vD
                })
              }
              return ta
            }(aD, TD, sD, mD);
          return {
            activeTooltipIndex: sD,
            activeLabel: ID,
            activePayload: uD,
            activeCoordinate: yD
          }
        }
        return null
      },
      Ba = function(DD, ED) {
        var aD = ED.axes,
          cD = ED.graphicalItems,
          mD = ED.axisType,
          TD = ED.axisIdKey,
          vD = ED.stackGroups,
          nD = ED.dataStartIndex,
          ID = ED.dataEndIndex,
          uD = DD.layout,
          yD = DD.children,
          SD = DD.stackOffset,
          CD = (0, tD.Y)(uD, mD);
        return aD.reduce((function(ED, aD) {
          var FD, jD = void 0 !== aD.type.defaultProps ? Ma(Ma({}, aD.type.defaultProps), aD.props) : aD.props,
            VD = jD.type,
            eD = jD.dataKey,
            bD = jD.allowDataOverflow,
            WD = jD.allowDuplicatedCategory,
            wD = jD.scale,
            MD = jD.ticks,
            AD = jD.includeHidden,
            PD = jD[TD];
          if (ED[PD]) return ED;
          var ND, GD, HD, QD = Ha(DD.data, {
              graphicalItems: cD.filter((function(DD) {
                var ED;
                return (TD in DD.props ? DD.props[TD] : null === (ED = DD.type.defaultProps) || void 0 === ED ? void 0 : ED[TD]) === PD
              })),
              dataStartIndex: nD,
              dataEndIndex: ID
            }),
            rD = QD.length;
          (function(DD, ED, aD) {
            if ("number" === aD && !0 === ED && Array.isArray(DD)) {
              var cD = null === DD || void 0 === DD ? void 0 : DD[0],
                mD = null === DD || void 0 === DD ? void 0 : DD[1];
              if (cD && mD && (0, KD.E)(cD) && (0, KD.E)(mD)) return !0
            }
            return !1
          })(jD.domain, bD, VD) && (ND = (0, tD.db)(jD.domain, null, bD), !CD || "number" !== VD && "auto" === wD || (HD = (0, tD.H)(QD, eD, "category")));
          var qD = Qa(VD);
          if (!ND || 0 === ND.length) {
            var BD, JD = null !== (BD = jD.domain) && void 0 !== BD ? BD : qD;
            if (eD) {
              if (ND = (0, tD.H)(QD, eD, VD), "category" === VD && CD) {
                var RD = (0, KD.v)(ND);
                WD && RD ? (GD = ND, ND = sD()(0, rD)) : WD || (ND = (0, tD.Z)(JD, ND, aD).reduce((function(DD, ED) {
                  return DD.indexOf(ED) >= 0 ? DD : [].concat(ea(DD), [ED])
                }), []))
              } else if ("category" === VD) ND = WD ? ND.filter((function(DD) {
                return "" !== DD && !kD()(DD)
              })) : (0, tD.Z)(JD, ND, aD).reduce((function(DD, ED) {
                return DD.indexOf(ED) >= 0 || "" === ED || kD()(ED) ? DD : [].concat(ea(DD), [ED])
              }), []);
              else if ("number" === VD) {
                var XD = (0, tD.ab)(QD, cD.filter((function(DD) {
                  var ED, aD, cD = TD in DD.props ? DD.props[TD] : null === (ED = DD.type.defaultProps) || void 0 === ED ? void 0 : ED[TD],
                    mD = "hide" in DD.props ? DD.props.hide : null === (aD = DD.type.defaultProps) || void 0 === aD ? void 0 : aD.hide;
                  return cD === PD && (AD || !mD)
                })), eD, mD, uD);
                XD && (ND = XD)
              }!CD || "number" !== VD && "auto" === wD || (HD = (0, tD.H)(QD, eD, "category"))
            } else ND = CD ? sD()(0, rD) : vD && vD[PD] && vD[PD].hasStack && "number" === VD ? "expand" === SD ? [0, 1] : (0, tD.K)(vD[PD].stackGroups, nD, ID) : (0, tD.J)(QD, cD.filter((function(DD) {
              var ED = TD in DD.props ? DD.props[TD] : DD.type.defaultProps[TD],
                aD = "hide" in DD.props ? DD.props.hide : DD.type.defaultProps.hide;
              return ED === PD && (AD || !aD)
            })), VD, uD, !0);
            if ("number" === VD) ND = KE(yD, ND, PD, mD, MD), JD && (ND = (0, tD.db)(JD, ND, bD));
            else if ("category" === VD && JD) {
              var oD = JD;
              ND.every((function(DD) {
                return oD.indexOf(DD) >= 0
              })) && (ND = oD)
            }
          }
          return Ma(Ma({}, ED), {}, Aa({}, PD, Ma(Ma({}, jD), {}, {
            axisType: mD,
            domain: ND,
            categoricalDomain: HD,
            duplicateDomain: GD,
            originalDomain: null !== (FD = jD.domain) && void 0 !== FD ? FD : qD,
            isCategorical: CD,
            layout: uD
          })))
        }), {})
      },
      Ja = function(DD, ED) {
        var aD = ED.axisType,
          cD = void 0 === aD ? "xAxis" : aD,
          mD = ED.AxisComp,
          kD = ED.graphicalItems,
          TD = ED.stackGroups,
          vD = ED.dataStartIndex,
          nD = ED.dataEndIndex,
          ID = DD.children,
          yD = "".concat(cD, "Id"),
          SD = (0, PD.f)(ID, mD),
          CD = {};
        return SD && SD.length ? CD = Ba(DD, {
          axes: SD,
          graphicalItems: kD,
          axisType: cD,
          axisIdKey: yD,
          stackGroups: TD,
          dataStartIndex: vD,
          dataEndIndex: nD
        }) : kD && kD.length && (CD = function(DD, ED) {
          var aD = ED.graphicalItems,
            cD = ED.Axis,
            mD = ED.axisType,
            kD = ED.axisIdKey,
            TD = ED.stackGroups,
            vD = ED.dataStartIndex,
            nD = ED.dataEndIndex,
            ID = DD.layout,
            yD = DD.children,
            SD = Ha(DD.data, {
              graphicalItems: aD,
              dataStartIndex: vD,
              dataEndIndex: nD
            }),
            CD = SD.length,
            FD = (0, tD.Y)(ID, mD),
            jD = -1;
          return aD.reduce((function(DD, ED) {
            var VD, eD = (void 0 !== ED.type.defaultProps ? Ma(Ma({}, ED.type.defaultProps), ED.props) : ED.props)[kD],
              bD = Qa("number");
            return DD[eD] ? DD : (jD++, FD ? VD = sD()(0, CD) : TD && TD[eD] && TD[eD].hasStack ? (VD = (0, tD.K)(TD[eD].stackGroups, vD, nD), VD = KE(yD, VD, eD, mD)) : (VD = (0, tD.db)(bD, (0, tD.J)(SD, aD.filter((function(DD) {
              var ED, aD, cD = kD in DD.props ? DD.props[kD] : null === (ED = DD.type.defaultProps) || void 0 === ED ? void 0 : ED[kD],
                mD = "hide" in DD.props ? DD.props.hide : null === (aD = DD.type.defaultProps) || void 0 === aD ? void 0 : aD.hide;
              return cD === eD && !mD
            })), "number", ID), cD.defaultProps.allowDataOverflow), VD = KE(yD, VD, eD, mD)), Ma(Ma({}, DD), {}, Aa({}, eD, Ma(Ma({
              axisType: mD
            }, cD.defaultProps), {}, {
              hide: !0,
              orientation: uD()(Na, "".concat(mD, ".").concat(jD % 2), null),
              domain: VD,
              originalDomain: bD,
              isCategorical: FD,
              layout: ID
            }))))
          }), {})
        }(DD, {
          Axis: mD,
          graphicalItems: kD,
          axisType: cD,
          axisIdKey: yD,
          stackGroups: TD,
          dataStartIndex: vD,
          dataEndIndex: nD
        })), CD
      },
      Ra = function(DD) {
        var ED = DD.children,
          aD = DD.defaultShowTooltip,
          cD = (0, PD.g)(ED, UD),
          mD = 0,
          kD = 0;
        return DD.data && 0 !== DD.data.length && (kD = DD.data.length - 1), cD && cD.props && (cD.props.startIndex >= 0 && (mD = cD.props.startIndex), cD.props.endIndex >= 0 && (kD = cD.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: mD,
          dataEndIndex: kD,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(aD)
        }
      },
      Xa = function(DD) {
        return "horizontal" === DD ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === DD ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === DD ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      oa = function(DD, ED) {
        return "xAxis" === ED ? DD[ED].width : "yAxis" === ED ? DD[ED].height : void 0
      },
      La = function(DD) {
        var ED = DD.chartName,
          aD = DD.GraphicalChild,
          mD = DD.defaultTooltipEventType,
          TD = void 0 === mD ? "axis" : mD,
          nD = DD.validateTooltipEventTypes,
          sD = void 0 === nD ? ["axis"] : nD,
          ID = DD.axisComponents,
          yD = DD.legendContent,
          CD = DD.formatAxisMap,
          ND = DD.defaultProps,
          GD = function(DD, ED) {
            var aD = ED.graphicalItems,
              cD = ED.stackGroups,
              mD = ED.offset,
              TD = ED.updateId,
              vD = ED.dataStartIndex,
              nD = ED.dataEndIndex,
              sD = DD.barSize,
              uD = DD.layout,
              yD = DD.barGap,
              SD = DD.barCategoryGap,
              CD = DD.maxBarSize,
              FD = Xa(uD),
              jD = FD.numericAxisName,
              eD = FD.cateAxisName,
              bD = function(DD) {
                return !(!DD || !DD.length) && DD.some((function(DD) {
                  var ED = (0, PD.k)(DD && DD.type);
                  return ED && ED.indexOf("Bar") >= 0
                }))
              }(aD),
              WD = [];
            return aD.forEach((function(aD, FD) {
              var wD = Ha(DD.data, {
                  graphicalItems: [aD],
                  dataStartIndex: vD,
                  dataEndIndex: nD
                }),
                MD = void 0 !== aD.type.defaultProps ? Ma(Ma({}, aD.type.defaultProps), aD.props) : aD.props,
                AD = MD.dataKey,
                ND = MD.maxBarSize,
                GD = MD["".concat(jD, "Id")],
                KD = MD["".concat(eD, "Id")],
                HD = ID.reduce((function(DD, aD) {
                  var cD = ED["".concat(aD.axisType, "Map")],
                    mD = MD["".concat(aD.axisType, "Id")];
                  cD && cD[mD] || "zAxis" === aD.axisType || (0, VD.d)(!1);
                  var kD = cD[mD];
                  return Ma(Ma({}, DD), {}, Aa(Aa({}, aD.axisType, kD), "".concat(aD.axisType, "Ticks"), (0, tD.R)(kD)))
                }), {}),
                QD = HD[eD],
                rD = HD["".concat(eD, "Ticks")],
                qD = cD && cD[GD] && cD[GD].hasStack && (0, tD.P)(aD, cD[GD].stackGroups),
                BD = (0, PD.k)(aD.type).indexOf("Bar") >= 0,
                JD = (0, tD.q)(QD, rD),
                RD = [],
                XD = bD && (0, tD.u)({
                  barSize: sD,
                  stackGroups: cD,
                  totalSize: oa(HD, eD)
                });
              if (BD) {
                var oD, LD, xD = kD()(ND) ? CD : ND,
                  iD = null !== (oD = null !== (LD = (0, tD.q)(QD, rD, !0)) && void 0 !== LD ? LD : xD) && void 0 !== oD ? oD : 0;
                RD = (0, tD.s)({
                  barGap: yD,
                  barCategoryGap: SD,
                  bandSize: iD !== JD ? iD : JD,
                  sizeList: XD[KD],
                  maxBarSize: xD
                }), iD !== JD && (RD = RD.map((function(DD) {
                  return Ma(Ma({}, DD), {}, {
                    position: Ma(Ma({}, DD.position), {}, {
                      offset: DD.position.offset - iD / 2
                    })
                  })
                })))
              }
              var zD = aD && aD.type && aD.type.getComposedData;
              zD && WD.push({
                props: Ma(Ma({}, zD(Ma(Ma({}, HD), {}, {
                  displayedData: wD,
                  props: DD,
                  dataKey: AD,
                  item: aD,
                  bandSize: JD,
                  barPosition: RD,
                  offset: mD,
                  stackedData: qD,
                  layout: uD,
                  dataStartIndex: vD,
                  dataEndIndex: nD
                }))), {}, Aa(Aa(Aa({
                  key: aD.key || "item-".concat(FD)
                }, jD, HD[jD]), eD, HD[eD]), "animationId", TD)),
                childIndex: (0, PD.r)(aD, DD.children),
                item: aD
              })
            })), WD
          },
          HD = function(DD, cD) {
            var mD = DD.props,
              kD = DD.dataStartIndex,
              TD = DD.dataEndIndex,
              vD = DD.updateId;
            if (!(0, PD.x)({
                props: mD
              })) return null;
            var nD = mD.children,
              sD = mD.layout,
              yD = mD.stackOffset,
              FD = mD.data,
              jD = mD.reverseStackOrder,
              VD = Xa(sD),
              eD = VD.numericAxisName,
              bD = VD.cateAxisName,
              WD = (0, PD.f)(nD, aD),
              MD = (0, tD.O)(FD, WD, "".concat(eD, "Id"), "".concat(bD, "Id"), yD, jD),
              AD = ID.reduce((function(DD, ED) {
                var aD = "".concat(ED.axisType, "Map");
                return Ma(Ma({}, DD), {}, Aa({}, aD, Ja(mD, Ma(Ma({}, ED), {}, {
                  graphicalItems: WD,
                  stackGroups: ED.axisType === eD && MD,
                  dataStartIndex: kD,
                  dataEndIndex: TD
                }))))
              }), {}),
              ND = function(DD, ED) {
                var aD = DD.props,
                  cD = DD.graphicalItems,
                  mD = DD.xAxisMap,
                  kD = void 0 === mD ? {} : mD,
                  TD = DD.yAxisMap,
                  vD = void 0 === TD ? {} : TD,
                  nD = aD.width,
                  sD = aD.height,
                  ID = aD.children,
                  yD = aD.margin || {},
                  SD = (0, PD.g)(ID, UD),
                  CD = (0, PD.g)(ID, wD.c),
                  FD = Object.keys(vD).reduce((function(DD, ED) {
                    var aD = vD[ED],
                      cD = aD.orientation;
                    return aD.mirror || aD.hide ? DD : Ma(Ma({}, DD), {}, Aa({}, cD, DD[cD] + aD.width))
                  }), {
                    left: yD.left || 0,
                    right: yD.right || 0
                  }),
                  jD = Object.keys(kD).reduce((function(DD, ED) {
                    var aD = kD[ED],
                      cD = aD.orientation;
                    return aD.mirror || aD.hide ? DD : Ma(Ma({}, DD), {}, Aa({}, cD, uD()(DD, "".concat(cD)) + aD.height))
                  }), {
                    top: yD.top || 0,
                    bottom: yD.bottom || 0
                  }),
                  VD = Ma(Ma({}, jD), FD),
                  eD = VD.bottom;
                SD && (VD.bottom += SD.props.height || UD.defaultProps.height), CD && ED && (VD = (0, tD.d)(VD, cD, aD, ED));
                var bD = nD - VD.left - VD.right,
                  WD = sD - VD.top - VD.bottom;
                return Ma(Ma({
                  brushBottom: eD
                }, VD), {}, {
                  width: Math.max(bD, 0),
                  height: Math.max(WD, 0)
                })
              }(Ma(Ma({}, AD), {}, {
                props: mD,
                graphicalItems: WD
              }), null === cD || void 0 === cD ? void 0 : cD.legendBBox);
            Object.keys(AD).forEach((function(DD) {
              AD[DD] = CD(mD, AD[DD], ND, DD.replace("Map", ""), ED)
            }));
            var HD = function(DD) {
                var ED = (0, KD.j)(DD),
                  aD = (0, tD.R)(ED, !1, !0);
                return {
                  tooltipTicks: aD,
                  orderedTooltipTicks: SD()(aD, (function(DD) {
                    return DD.coordinate
                  })),
                  tooltipAxis: ED,
                  tooltipAxisBandSize: (0, tD.q)(ED, aD)
                }
              }(AD["".concat(bD, "Map")]),
              QD = GD(mD, Ma(Ma({}, AD), {}, {
                dataStartIndex: kD,
                dataEndIndex: TD,
                updateId: vD,
                graphicalItems: WD,
                stackGroups: MD,
                offset: ND
              }));
            return Ma(Ma({
              formattedGraphicalItems: QD,
              graphicalItems: WD,
              offset: ND,
              stackGroups: MD
            }, HD), AD)
          },
          QD = function(DD) {
            function aD(DD) {
              var mD, TD, nD;
              return function(DD, ED) {
                if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
              }(this, aD), Aa(nD = Ca(this, aD, [DD]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), Aa(nD, "accessibilityManager", new xE), Aa(nD, "handleLegendBBoxUpdate", (function(DD) {
                if (DD) {
                  var ED = nD.state,
                    aD = ED.dataStartIndex,
                    cD = ED.dataEndIndex,
                    mD = ED.updateId;
                  nD.setState(Ma({
                    legendBBox: DD
                  }, HD({
                    props: nD.props,
                    dataStartIndex: aD,
                    dataEndIndex: cD,
                    updateId: mD
                  }, Ma(Ma({}, nD.state), {}, {
                    legendBBox: DD
                  }))))
                }
              })), Aa(nD, "handleReceiveSyncEvent", (function(DD, ED, aD) {
                if (nD.props.syncId === DD) {
                  if (aD === nD.eventEmitterSymbol && "function" !== typeof nD.props.syncMethod) return;
                  nD.applySyncEvent(ED)
                }
              })), Aa(nD, "handleBrushChange", (function(DD) {
                var ED = DD.startIndex,
                  aD = DD.endIndex;
                if (ED !== nD.state.dataStartIndex || aD !== nD.state.dataEndIndex) {
                  var cD = nD.state.updateId;
                  nD.setState((function() {
                    return Ma({
                      dataStartIndex: ED,
                      dataEndIndex: aD
                    }, HD({
                      props: nD.props,
                      dataStartIndex: ED,
                      dataEndIndex: aD,
                      updateId: cD
                    }, nD.state))
                  })), nD.triggerSyncEvent({
                    dataStartIndex: ED,
                    dataEndIndex: aD
                  })
                }
              })), Aa(nD, "handleMouseEnter", (function(DD) {
                var ED = nD.getMouseInfo(DD);
                if (ED) {
                  var aD = Ma(Ma({}, ED), {}, {
                    isTooltipActive: !0
                  });
                  nD.setState(aD), nD.triggerSyncEvent(aD);
                  var cD = nD.props.onMouseEnter;
                  vD()(cD) && cD(aD, DD)
                }
              })), Aa(nD, "triggeredAfterMouseMove", (function(DD) {
                var ED = nD.getMouseInfo(DD),
                  aD = ED ? Ma(Ma({}, ED), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                nD.setState(aD), nD.triggerSyncEvent(aD);
                var cD = nD.props.onMouseMove;
                vD()(cD) && cD(aD, DD)
              })), Aa(nD, "handleItemMouseEnter", (function(DD) {
                nD.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: DD,
                    activePayload: DD.tooltipPayload,
                    activeCoordinate: DD.tooltipPosition || {
                      x: DD.cx,
                      y: DD.cy
                    }
                  }
                }))
              })), Aa(nD, "handleItemMouseLeave", (function() {
                nD.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), Aa(nD, "handleMouseMove", (function(DD) {
                DD.persist(), nD.throttleTriggeredAfterMouseMove(DD)
              })), Aa(nD, "handleMouseLeave", (function(DD) {
                nD.throttleTriggeredAfterMouseMove.cancel();
                var ED = {
                  isTooltipActive: !1
                };
                nD.setState(ED), nD.triggerSyncEvent(ED);
                var aD = nD.props.onMouseLeave;
                vD()(aD) && aD(ED, DD)
              })), Aa(nD, "handleOuterEvent", (function(DD) {
                var ED, aD = (0, PD.l)(DD),
                  cD = uD()(nD.props, "".concat(aD));
                aD && vD()(cD) && cD(null !== (ED = /.*touch.*/i.test(aD) ? nD.getMouseInfo(DD.changedTouches[0]) : nD.getMouseInfo(DD)) && void 0 !== ED ? ED : {}, DD)
              })), Aa(nD, "handleClick", (function(DD) {
                var ED = nD.getMouseInfo(DD);
                if (ED) {
                  var aD = Ma(Ma({}, ED), {}, {
                    isTooltipActive: !0
                  });
                  nD.setState(aD), nD.triggerSyncEvent(aD);
                  var cD = nD.props.onClick;
                  vD()(cD) && cD(aD, DD)
                }
              })), Aa(nD, "handleMouseDown", (function(DD) {
                var ED = nD.props.onMouseDown;
                vD()(ED) && ED(nD.getMouseInfo(DD), DD)
              })), Aa(nD, "handleMouseUp", (function(DD) {
                var ED = nD.props.onMouseUp;
                vD()(ED) && ED(nD.getMouseInfo(DD), DD)
              })), Aa(nD, "handleTouchMove", (function(DD) {
                null != DD.changedTouches && DD.changedTouches.length > 0 && nD.throttleTriggeredAfterMouseMove(DD.changedTouches[0])
              })), Aa(nD, "handleTouchStart", (function(DD) {
                null != DD.changedTouches && DD.changedTouches.length > 0 && nD.handleMouseDown(DD.changedTouches[0])
              })), Aa(nD, "handleTouchEnd", (function(DD) {
                null != DD.changedTouches && DD.changedTouches.length > 0 && nD.handleMouseUp(DD.changedTouches[0])
              })), Aa(nD, "handleDoubleClick", (function(DD) {
                var ED = nD.props.onDoubleClick;
                vD()(ED) && ED(nD.getMouseInfo(DD), DD)
              })), Aa(nD, "handleContextMenu", (function(DD) {
                var ED = nD.props.onContextMenu;
                vD()(ED) && ED(nD.getMouseInfo(DD), DD)
              })), Aa(nD, "triggerSyncEvent", (function(DD) {
                void 0 !== nD.props.syncId && qE.emit(BE, nD.props.syncId, DD, nD.eventEmitterSymbol)
              })), Aa(nD, "applySyncEvent", (function(DD) {
                var ED = nD.props,
                  aD = ED.layout,
                  cD = ED.syncMethod,
                  mD = nD.state.updateId,
                  kD = DD.dataStartIndex,
                  TD = DD.dataEndIndex;
                if (void 0 !== DD.dataStartIndex || void 0 !== DD.dataEndIndex) nD.setState(Ma({
                  dataStartIndex: kD,
                  dataEndIndex: TD
                }, HD({
                  props: nD.props,
                  dataStartIndex: kD,
                  dataEndIndex: TD,
                  updateId: mD
                }, nD.state)));
                else if (void 0 !== DD.activeTooltipIndex) {
                  var vD = DD.chartX,
                    sD = DD.chartY,
                    ID = DD.activeTooltipIndex,
                    uD = nD.state,
                    yD = uD.offset,
                    SD = uD.tooltipTicks;
                  if (!yD) return;
                  if ("function" === typeof cD) ID = cD(SD, DD);
                  else if ("value" === cD) {
                    ID = -1;
                    for (var CD = 0; CD < SD.length; CD++)
                      if (SD[CD].value === DD.activeLabel) {
                        ID = CD;
                        break
                      }
                  }
                  var FD = Ma(Ma({}, yD), {}, {
                      x: yD.left,
                      y: yD.top
                    }),
                    jD = Math.min(vD, FD.x + FD.width),
                    VD = Math.min(sD, FD.y + FD.height),
                    eD = SD[ID] && SD[ID].value,
                    bD = ra(nD.state, nD.props.data, ID),
                    WD = SD[ID] ? {
                      x: "horizontal" === aD ? SD[ID].coordinate : jD,
                      y: "horizontal" === aD ? VD : SD[ID].coordinate
                    } : ta;
                  nD.setState(Ma(Ma({}, DD), {}, {
                    activeLabel: eD,
                    activeCoordinate: WD,
                    activePayload: bD,
                    activeTooltipIndex: ID
                  }))
                } else nD.setState(DD)
              })), Aa(nD, "renderCursor", (function(DD) {
                var aD, mD = nD.state,
                  kD = mD.isTooltipActive,
                  TD = mD.activeCoordinate,
                  vD = mD.activePayload,
                  sD = mD.offset,
                  ID = mD.activeTooltipIndex,
                  uD = mD.tooltipAxisBandSize,
                  yD = nD.getTooltipEventType(),
                  SD = null !== (aD = DD.props.active) && void 0 !== aD ? aD : kD,
                  CD = nD.props.layout,
                  FD = DD.key || "_recharts-cursor";
                return cD.createElement(ka, {
                  key: FD,
                  activeCoordinate: TD,
                  activePayload: vD,
                  activeTooltipIndex: ID,
                  chartName: ED,
                  element: DD,
                  isActive: SD,
                  layout: CD,
                  offset: sD,
                  tooltipAxisBandSize: uD,
                  tooltipEventType: yD
                })
              })), Aa(nD, "renderPolarAxis", (function(DD, ED, aD) {
                var mD = uD()(DD, "type.axisType"),
                  kD = uD()(nD.state, "".concat(mD, "Map")),
                  TD = DD.type.defaultProps,
                  vD = void 0 !== TD ? Ma(Ma({}, TD), DD.props) : DD.props,
                  sD = kD && kD[vD["".concat(mD, "Id")]];
                return (0, cD.cloneElement)(DD, Ma(Ma({}, sD), {}, {
                  className: (0, jD.d)(mD, sD.className),
                  key: DD.key || "".concat(ED, "-").concat(aD),
                  ticks: (0, tD.R)(sD, !0)
                }))
              })), Aa(nD, "renderPolarGrid", (function(DD) {
                var ED = DD.props,
                  aD = ED.radialLines,
                  mD = ED.polarAngles,
                  kD = ED.polarRadius,
                  TD = nD.state,
                  vD = TD.radiusAxisMap,
                  sD = TD.angleAxisMap,
                  ID = (0, KD.j)(vD),
                  uD = (0, KD.j)(sD),
                  yD = uD.cx,
                  SD = uD.cy,
                  CD = uD.innerRadius,
                  FD = uD.outerRadius;
                return (0, cD.cloneElement)(DD, {
                  polarAngles: Array.isArray(mD) ? mD : (0, tD.R)(uD, !0).map((function(DD) {
                    return DD.coordinate
                  })),
                  polarRadius: Array.isArray(kD) ? kD : (0, tD.R)(ID, !0).map((function(DD) {
                    return DD.coordinate
                  })),
                  cx: yD,
                  cy: SD,
                  innerRadius: CD,
                  outerRadius: FD,
                  key: DD.key || "polar-grid",
                  radialLines: aD
                })
              })), Aa(nD, "renderLegend", (function() {
                var DD = nD.state.formattedGraphicalItems,
                  ED = nD.props,
                  aD = ED.children,
                  mD = ED.width,
                  kD = ED.height,
                  TD = nD.props.margin || {},
                  vD = mD - (TD.left || 0) - (TD.right || 0),
                  sD = (0, gD.e)({
                    children: aD,
                    formattedGraphicalItems: DD,
                    legendWidth: vD,
                    legendContent: yD
                  });
                if (!sD) return null;
                var ID = sD.item,
                  uD = ya(sD, va);
                return (0, cD.cloneElement)(ID, Ma(Ma({}, uD), {}, {
                  chartWidth: mD,
                  chartHeight: kD,
                  margin: TD,
                  onBBoxUpdate: nD.handleLegendBBoxUpdate
                }))
              })), Aa(nD, "renderTooltip", (function() {
                var DD, ED = nD.props,
                  aD = ED.children,
                  mD = ED.accessibilityLayer,
                  kD = (0, PD.g)(aD, WD.e);
                if (!kD) return null;
                var TD = nD.state,
                  vD = TD.isTooltipActive,
                  sD = TD.activeCoordinate,
                  ID = TD.activePayload,
                  uD = TD.activeLabel,
                  yD = TD.offset,
                  SD = null !== (DD = kD.props.active) && void 0 !== DD ? DD : vD;
                return (0, cD.cloneElement)(kD, {
                  viewBox: Ma(Ma({}, yD), {}, {
                    x: yD.left,
                    y: yD.top
                  }),
                  active: SD,
                  label: uD,
                  payload: SD ? ID : [],
                  coordinate: sD,
                  accessibilityLayer: mD
                })
              })), Aa(nD, "renderBrush", (function(DD) {
                var ED = nD.props,
                  aD = ED.margin,
                  mD = ED.data,
                  kD = nD.state,
                  TD = kD.offset,
                  vD = kD.dataStartIndex,
                  sD = kD.dataEndIndex,
                  ID = kD.updateId;
                return (0, cD.cloneElement)(DD, {
                  key: DD.key || "_recharts-brush",
                  onChange: (0, tD.l)(nD.handleBrushChange, DD.props.onChange),
                  data: mD,
                  x: (0, KD.E)(DD.props.x) ? DD.props.x : TD.left,
                  y: (0, KD.E)(DD.props.y) ? DD.props.y : TD.top + TD.height + TD.brushBottom - (aD.bottom || 0),
                  width: (0, KD.E)(DD.props.width) ? DD.props.width : TD.width,
                  startIndex: vD,
                  endIndex: sD,
                  updateId: "brush-".concat(ID)
                })
              })), Aa(nD, "renderReferenceElement", (function(DD, ED, aD) {
                if (!DD) return null;
                var mD = nD.clipPathId,
                  kD = nD.state,
                  TD = kD.xAxisMap,
                  vD = kD.yAxisMap,
                  sD = kD.offset,
                  ID = DD.type.defaultProps || {},
                  uD = DD.props,
                  yD = uD.xAxisId,
                  SD = void 0 === yD ? ID.xAxisId : yD,
                  CD = uD.yAxisId,
                  FD = void 0 === CD ? ID.yAxisId : CD;
                return (0, cD.cloneElement)(DD, {
                  key: DD.key || "".concat(ED, "-").concat(aD),
                  xAxis: TD[SD],
                  yAxis: vD[FD],
                  viewBox: {
                    x: sD.left,
                    y: sD.top,
                    width: sD.width,
                    height: sD.height
                  },
                  clipPathId: mD
                })
              })), Aa(nD, "renderActivePoints", (function(DD) {
                var ED = DD.item,
                  cD = DD.activePoint,
                  mD = DD.basePoint,
                  kD = DD.childIndex,
                  TD = DD.isRange,
                  vD = [],
                  nD = ED.props.key,
                  sD = void 0 !== ED.item.type.defaultProps ? Ma(Ma({}, ED.item.type.defaultProps), ED.item.props) : ED.item.props,
                  ID = sD.activeDot,
                  uD = Ma(Ma({
                    index: kD,
                    dataKey: sD.dataKey,
                    cx: cD.x,
                    cy: cD.y,
                    r: 4,
                    fill: (0, tD.N)(ED.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: cD.payload,
                    value: cD.value
                  }, (0, PD.e)(ID, !1)), (0, JE.l)(ID));
                return vD.push(aD.renderActiveDot(ID, uD, "".concat(nD, "-activePoint-").concat(kD))), mD ? vD.push(aD.renderActiveDot(ID, Ma(Ma({}, uD), {}, {
                  cx: mD.x,
                  cy: mD.y
                }), "".concat(nD, "-basePoint-").concat(kD))) : TD && vD.push(null), vD
              })), Aa(nD, "renderGraphicChild", (function(DD, ED, aD) {
                var mD = nD.filterFormatItem(DD, ED, aD);
                if (!mD) return null;
                var TD = nD.getTooltipEventType(),
                  vD = nD.state,
                  sD = vD.isTooltipActive,
                  ID = vD.tooltipAxis,
                  uD = vD.activeTooltipIndex,
                  yD = vD.activeLabel,
                  SD = nD.props.children,
                  CD = (0, PD.g)(SD, WD.e),
                  FD = mD.props,
                  jD = FD.points,
                  VD = FD.isRange,
                  eD = FD.baseLine,
                  bD = void 0 !== mD.item.type.defaultProps ? Ma(Ma({}, mD.item.type.defaultProps), mD.item.props) : mD.item.props,
                  wD = bD.activeDot,
                  MD = bD.hide,
                  AD = bD.activeBar,
                  ND = bD.activeShape,
                  GD = Boolean(!MD && sD && CD && (wD || AD || ND)),
                  HD = {};
                "axis" !== TD && CD && "click" === CD.props.trigger ? HD = {
                  onClick: (0, tD.l)(nD.handleItemMouseEnter, DD.props.onClick)
                } : "axis" !== TD && (HD = {
                  onMouseLeave: (0, tD.l)(nD.handleItemMouseLeave, DD.props.onMouseLeave),
                  onMouseEnter: (0, tD.l)(nD.handleItemMouseEnter, DD.props.onMouseEnter)
                });
                var QD = (0, cD.cloneElement)(DD, Ma(Ma({}, mD.props), HD));
                if (GD) {
                  if (!(uD >= 0)) {
                    var rD, qD = (null !== (rD = nD.getItemByXY(nD.state.activeCoordinate)) && void 0 !== rD ? rD : {
                        graphicalItem: QD
                      }).graphicalItem,
                      BD = qD.item,
                      JD = void 0 === BD ? DD : BD,
                      RD = qD.childIndex,
                      XD = Ma(Ma(Ma({}, mD.props), HD), {}, {
                        activeIndex: RD
                      });
                    return [(0, cD.cloneElement)(JD, XD), null, null]
                  }
                  var oD, LD;
                  if (ID.dataKey && !ID.allowDuplicatedCategory) {
                    var xD = "function" === typeof ID.dataKey ? function(DD) {
                      return "function" === typeof ID.dataKey ? ID.dataKey(DD.payload) : null
                    } : "payload.".concat(ID.dataKey.toString());
                    oD = (0, KD.g)(jD, xD, yD), LD = VD && eD && (0, KD.g)(eD, xD, yD)
                  } else oD = null === jD || void 0 === jD ? void 0 : jD[uD], LD = VD && eD && eD[uD];
                  if (ND || AD) {
                    var iD = void 0 !== DD.props.activeIndex ? DD.props.activeIndex : uD;
                    return [(0, cD.cloneElement)(DD, Ma(Ma(Ma({}, mD.props), HD), {}, {
                      activeIndex: iD
                    })), null, null]
                  }
                  if (!kD()(oD)) return [QD].concat(ea(nD.renderActivePoints({
                    item: mD,
                    activePoint: oD,
                    basePoint: LD,
                    childIndex: uD,
                    isRange: VD
                  })))
                }
                return VD ? [QD, null, null] : [QD, null]
              })), Aa(nD, "renderCustomized", (function(DD, ED, aD) {
                return (0, cD.cloneElement)(DD, Ma(Ma({
                  key: "recharts-customized-".concat(aD)
                }, nD.props), nD.state))
              })), Aa(nD, "renderMap", {
                CartesianGrid: {
                  handler: Ka,
                  once: !0
                },
                ReferenceArea: {
                  handler: nD.renderReferenceElement
                },
                ReferenceLine: {
                  handler: Ka
                },
                ReferenceDot: {
                  handler: nD.renderReferenceElement
                },
                XAxis: {
                  handler: Ka
                },
                YAxis: {
                  handler: Ka
                },
                Brush: {
                  handler: nD.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: nD.renderGraphicChild
                },
                Line: {
                  handler: nD.renderGraphicChild
                },
                Area: {
                  handler: nD.renderGraphicChild
                },
                Radar: {
                  handler: nD.renderGraphicChild
                },
                RadialBar: {
                  handler: nD.renderGraphicChild
                },
                Scatter: {
                  handler: nD.renderGraphicChild
                },
                Pie: {
                  handler: nD.renderGraphicChild
                },
                Funnel: {
                  handler: nD.renderGraphicChild
                },
                Tooltip: {
                  handler: nD.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: nD.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: nD.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: nD.renderPolarAxis
                },
                Customized: {
                  handler: nD.renderCustomized
                }
              }), nD.clipPathId = "".concat(null !== (mD = DD.id) && void 0 !== mD ? mD : (0, KD.O)("recharts"), "-clip"), nD.throttleTriggeredAfterMouseMove = FD()(nD.triggeredAfterMouseMove, null !== (TD = DD.throttleDelay) && void 0 !== TD ? TD : 1e3 / 60), nD.state = {}, nD
            }
            return function(DD, ED) {
              if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
              DD.prototype = Object.create(ED && ED.prototype, {
                constructor: {
                  value: DD,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(DD, "prototype", {
                writable: !1
              }), ED && Va(DD, ED)
            }(aD, DD), mD = aD, nD = [{
              key: "componentDidMount",
              value: function() {
                var DD, ED;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (DD = this.props.margin.left) && void 0 !== DD ? DD : 0,
                    top: null !== (ED = this.props.margin.top) && void 0 !== ED ? ED : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var DD = this.props,
                  ED = DD.children,
                  aD = DD.data,
                  cD = DD.height,
                  mD = DD.layout,
                  kD = (0, PD.g)(ED, WD.e);
                if (kD) {
                  var TD = kD.props.defaultIndex;
                  if (!("number" !== typeof TD || TD < 0 || TD > this.state.tooltipTicks.length - 1)) {
                    var vD = this.state.tooltipTicks[TD] && this.state.tooltipTicks[TD].value,
                      nD = ra(this.state, aD, TD, vD),
                      sD = this.state.tooltipTicks[TD].coordinate,
                      ID = (this.state.offset.top + cD) / 2,
                      uD = "horizontal" === mD ? {
                        x: sD,
                        y: ID
                      } : {
                        y: sD,
                        x: ID
                      },
                      yD = this.state.formattedGraphicalItems.find((function(DD) {
                        return "Scatter" === DD.item.type.name
                      }));
                    yD && (uD = Ma(Ma({}, uD), yD.props.points[TD].tooltipPosition), nD = yD.props.points[TD].tooltipPayload);
                    var SD = {
                      activeTooltipIndex: TD,
                      isTooltipActive: !0,
                      activeLabel: vD,
                      activePayload: nD,
                      activeCoordinate: uD
                    };
                    this.setState(SD), this.renderCursor(kD), this.accessibilityManager.setIndex(TD)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(DD, ED) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== ED.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== DD.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== DD.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (aD = this.props.margin.left) && void 0 !== aD ? aD : 0,
                    top: null !== (cD = this.props.margin.top) && void 0 !== cD ? cD : 0
                  }
                }), null) : null;
                var aD, cD
              }
            }, {
              key: "componentDidUpdate",
              value: function(DD) {
                (0, PD.q)([(0, PD.g)(DD.children, WD.e)], [(0, PD.g)(this.props.children, WD.e)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var DD = (0, PD.g)(this.props.children, WD.e);
                if (DD && "boolean" === typeof DD.props.shared) {
                  var ED = DD.props.shared ? "axis" : "item";
                  return sD.indexOf(ED) >= 0 ? ED : TD
                }
                return TD
              }
            }, {
              key: "getMouseInfo",
              value: function(DD) {
                if (!this.container) return null;
                var ED = this.container,
                  aD = ED.getBoundingClientRect(),
                  cD = (0, pD.b)(aD),
                  mD = {
                    chartX: Math.round(DD.pageX - cD.left),
                    chartY: Math.round(DD.pageY - cD.top)
                  },
                  kD = aD.width / ED.offsetWidth || 1,
                  TD = this.inRange(mD.chartX, mD.chartY, kD);
                if (!TD) return null;
                var vD = this.state,
                  nD = vD.xAxisMap,
                  sD = vD.yAxisMap,
                  ID = this.getTooltipEventType(),
                  uD = qa(this.state, this.props.data, this.props.layout, TD);
                if ("axis" !== ID && nD && sD) {
                  var yD = (0, KD.j)(nD).scale,
                    SD = (0, KD.j)(sD).scale,
                    CD = yD && yD.invert ? yD.invert(mD.chartX) : null,
                    FD = SD && SD.invert ? SD.invert(mD.chartY) : null;
                  return Ma(Ma({}, mD), {}, {
                    xValue: CD,
                    yValue: FD
                  }, uD)
                }
                return uD ? Ma(Ma({}, mD), uD) : null
              }
            }, {
              key: "inRange",
              value: function(DD, ED) {
                var aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  cD = this.props.layout,
                  mD = DD / aD,
                  kD = ED / aD;
                if ("horizontal" === cD || "vertical" === cD) {
                  var TD = this.state.offset;
                  return mD >= TD.left && mD <= TD.left + TD.width && kD >= TD.top && kD <= TD.top + TD.height ? {
                    x: mD,
                    y: kD
                  } : null
                }
                var vD = this.state,
                  nD = vD.angleAxisMap,
                  sD = vD.radiusAxisMap;
                if (nD && sD) {
                  var ID = (0, KD.j)(nD);
                  return (0, HE.e)({
                    x: mD,
                    y: kD
                  }, ID)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var DD = this.props.children,
                  ED = this.getTooltipEventType(),
                  aD = (0, PD.g)(DD, WD.e),
                  cD = {};
                return aD && "axis" === ED && (cD = "click" === aD.props.trigger ? {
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
                }), Ma(Ma({}, (0, JE.l)(this.props, this.handleOuterEvent)), cD)
              }
            }, {
              key: "addListener",
              value: function() {
                qE.on(BE, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                qE.removeListener(BE, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(DD, ED, aD) {
                for (var cD = this.state.formattedGraphicalItems, mD = 0, kD = cD.length; mD < kD; mD++) {
                  var TD = cD[mD];
                  if (TD.item === DD || TD.props.key === DD.key || ED === (0, PD.k)(TD.item.type) && aD === TD.childIndex) return TD
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var DD = this.clipPathId,
                  ED = this.state.offset,
                  aD = ED.left,
                  mD = ED.top,
                  kD = ED.height,
                  TD = ED.width;
                return cD.createElement("defs", null, cD.createElement("clipPath", {
                  id: DD
                }, cD.createElement("rect", {
                  x: aD,
                  y: mD,
                  height: kD,
                  width: TD
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var DD = this.state.xAxisMap;
                return DD ? Object.entries(DD).reduce((function(DD, ED) {
                  var aD = ua(ED, 2),
                    cD = aD[0],
                    mD = aD[1];
                  return Ma(Ma({}, DD), {}, Aa({}, cD, mD.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var DD = this.state.yAxisMap;
                return DD ? Object.entries(DD).reduce((function(DD, ED) {
                  var aD = ua(ED, 2),
                    cD = aD[0],
                    mD = aD[1];
                  return Ma(Ma({}, DD), {}, Aa({}, cD, mD.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(DD) {
                var ED;
                return null === (ED = this.state.xAxisMap) || void 0 === ED || null === (ED = ED[DD]) || void 0 === ED ? void 0 : ED.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(DD) {
                var ED;
                return null === (ED = this.state.yAxisMap) || void 0 === ED || null === (ED = ED[DD]) || void 0 === ED ? void 0 : ED.scale
              }
            }, {
              key: "getItemByXY",
              value: function(DD) {
                var ED = this.state,
                  aD = ED.formattedGraphicalItems,
                  cD = ED.activeItem;
                if (aD && aD.length)
                  for (var mD = 0, kD = aD.length; mD < kD; mD++) {
                    var TD = aD[mD],
                      vD = TD.props,
                      nD = TD.item,
                      sD = void 0 !== nD.type.defaultProps ? Ma(Ma({}, nD.type.defaultProps), nD.props) : nD.props,
                      ID = (0, PD.k)(nD.type);
                    if ("Bar" === ID) {
                      var uD = (vD.data || []).find((function(ED) {
                        return (0, AD.d)(DD, ED)
                      }));
                      if (uD) return {
                        graphicalItem: TD,
                        payload: uD
                      }
                    } else if ("RadialBar" === ID) {
                      var yD = (vD.data || []).find((function(ED) {
                        return (0, HE.e)(DD, ED)
                      }));
                      if (yD) return {
                        graphicalItem: TD,
                        payload: yD
                      }
                    } else if ((0, iE.h)(TD, cD) || (0, iE.l)(TD, cD) || (0, iE.o)(TD, cD)) {
                      var SD = (0, iE.g)({
                          graphicalItem: TD,
                          activeTooltipItem: cD,
                          itemData: sD.data
                        }),
                        CD = void 0 === sD.activeIndex ? SD : sD.activeIndex;
                      return {
                        graphicalItem: Ma(Ma({}, TD), {}, {
                          childIndex: CD
                        }),
                        payload: (0, iE.o)(TD, cD) ? sD.data[SD] : TD.props.data[SD]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var DD = this;
                if (!(0, PD.x)(this)) return null;
                var ED, aD, mD = this.props,
                  kD = mD.children,
                  TD = mD.className,
                  vD = mD.width,
                  nD = mD.height,
                  sD = mD.style,
                  ID = mD.compact,
                  uD = mD.title,
                  yD = mD.desc,
                  SD = ya(mD, na),
                  CD = (0, PD.e)(SD, !1);
                if (ID) return cD.createElement(Ta.e, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, cD.createElement(eD.b, Ia({}, CD, {
                  width: vD,
                  height: nD,
                  title: uD,
                  desc: yD
                }), this.renderClipPath(), (0, PD.u)(kD, this.renderMap)));
                this.props.accessibilityLayer && (CD.tabIndex = null !== (ED = this.props.tabIndex) && void 0 !== ED ? ED : 0, CD.role = null !== (aD = this.props.role) && void 0 !== aD ? aD : "application", CD.onKeyDown = function(ED) {
                  DD.accessibilityManager.keyboardEvent(ED)
                }, CD.onFocus = function() {
                  DD.accessibilityManager.focus()
                });
                var FD = this.parseEventsOfWrapper();
                return cD.createElement(Ta.e, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, cD.createElement("div", Ia({
                  className: (0, jD.d)("recharts-wrapper", TD),
                  style: Ma({
                    position: "relative",
                    cursor: "default",
                    width: vD,
                    height: nD
                  }, sD)
                }, FD, {
                  ref: function(ED) {
                    DD.container = ED
                  }
                }), cD.createElement(eD.b, Ia({}, CD, {
                  width: vD,
                  height: nD,
                  title: uD,
                  desc: yD,
                  style: Ga
                }), this.renderClipPath(), (0, PD.u)(kD, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], nD && Sa(mD.prototype, nD), ID && Sa(mD, ID), Object.defineProperty(mD, "prototype", {
              writable: !1
            }), mD;
            var mD, nD, ID
          }(cD.Component);
        Aa(QD, "displayName", ED), Aa(QD, "defaultProps", Ma({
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
        }, ND)), Aa(QD, "getDerivedStateFromProps", (function(DD, ED) {
          var aD = DD.dataKey,
            cD = DD.data,
            mD = DD.children,
            TD = DD.width,
            vD = DD.height,
            nD = DD.layout,
            sD = DD.stackOffset,
            ID = DD.margin,
            uD = ED.dataStartIndex,
            yD = ED.dataEndIndex;
          if (void 0 === ED.updateId) {
            var SD = Ra(DD);
            return Ma(Ma(Ma({}, SD), {}, {
              updateId: 0
            }, HD(Ma(Ma({
              props: DD
            }, SD), {}, {
              updateId: 0
            }), ED)), {}, {
              prevDataKey: aD,
              prevData: cD,
              prevWidth: TD,
              prevHeight: vD,
              prevLayout: nD,
              prevStackOffset: sD,
              prevMargin: ID,
              prevChildren: mD
            })
          }
          if (aD !== ED.prevDataKey || cD !== ED.prevData || TD !== ED.prevWidth || vD !== ED.prevHeight || nD !== ED.prevLayout || sD !== ED.prevStackOffset || !(0, QE.b)(ID, ED.prevMargin)) {
            var CD = Ra(DD),
              FD = {
                chartX: ED.chartX,
                chartY: ED.chartY,
                isTooltipActive: ED.isTooltipActive
              },
              jD = Ma(Ma({}, qa(ED, cD, nD)), {}, {
                updateId: ED.updateId + 1
              }),
              VD = Ma(Ma(Ma({}, CD), FD), jD);
            return Ma(Ma(Ma({}, VD), HD(Ma({
              props: DD
            }, VD), ED)), {}, {
              prevDataKey: aD,
              prevData: cD,
              prevWidth: TD,
              prevHeight: vD,
              prevLayout: nD,
              prevStackOffset: sD,
              prevMargin: ID,
              prevChildren: mD
            })
          }
          if (!(0, PD.q)(mD, ED.prevChildren)) {
            var eD, bD, WD, wD, MD = (0, PD.g)(mD, UD),
              AD = MD && null !== (eD = null === (bD = MD.props) || void 0 === bD ? void 0 : bD.startIndex) && void 0 !== eD ? eD : uD,
              ND = MD && null !== (WD = null === (wD = MD.props) || void 0 === wD ? void 0 : wD.endIndex) && void 0 !== WD ? WD : yD,
              GD = AD !== uD || ND !== yD,
              tD = !kD()(cD) && !GD ? ED.updateId : ED.updateId + 1;
            return Ma(Ma({
              updateId: tD
            }, HD(Ma(Ma({
              props: DD
            }, ED), {}, {
              updateId: tD,
              dataStartIndex: AD,
              dataEndIndex: ND
            }), ED)), {}, {
              prevChildren: mD,
              dataStartIndex: AD,
              dataEndIndex: ND
            })
          }
          return null
        })), Aa(QD, "renderActiveDot", (function(DD, ED, aD) {
          var mD;
          return mD = (0, cD.isValidElement)(DD) ? (0, cD.cloneElement)(DD, ED) : vD()(DD) ? DD(ED) : cD.createElement(MD.c, ED), cD.createElement(bD.b, {
            className: "recharts-active-dot",
            key: aD
          }, mD)
        }));
        var rD = (0, cD.forwardRef)((function(DD, ED) {
          return cD.createElement(QD, Ia({}, DD, {
            ref: ED
          }))
        }));
        return rD.displayName = QD.displayName, rD
      }
  },
  10090: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD
    });
    var cD = function(DD) {
      return null
    };
    cD.displayName = "Cell"
  },
  10032: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => HD
    });
    var cD = aD(70),
      mD = aD(9241),
      kD = aD.n(mD),
      TD = aD(9091),
      vD = aD.n(TD),
      nD = aD(8890),
      sD = aD.n(nD),
      ID = aD(8868),
      uD = aD(9926),
      yD = aD(9258),
      SD = aD(8966),
      CD = aD(10037);

    function FD(DD) {
      return FD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, FD(DD)
    }
    var jD = ["offset"];

    function VD(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return eD(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || function(DD, ED) {
        if (!DD) return;
        if ("string" === typeof DD) return eD(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === aD && DD.constructor && (aD = DD.constructor.name);
        if ("Map" === aD || "Set" === aD) return Array.from(DD);
        if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return eD(DD, ED)
      }(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function eD(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }

    function bD(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, cD)) {
            if (ED.indexOf(cD) >= 0) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }

    function WD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function wD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? WD(Object(aD), !0).forEach((function(ED) {
          MD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : WD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function MD(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != FD(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != FD(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == FD(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function AD() {
      return AD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, AD.apply(this, arguments)
    }
    var PD = function(DD) {
        var ED = DD.value,
          aD = DD.formatter,
          cD = kD()(DD.children) ? ED : DD.children;
        return vD()(aD) ? aD(cD) : cD
      },
      ND = function(DD, ED, aD) {
        var mD, TD, vD = DD.position,
          nD = DD.viewBox,
          sD = DD.offset,
          uD = DD.className,
          yD = nD,
          FD = yD.cx,
          jD = yD.cy,
          VD = yD.innerRadius,
          eD = yD.outerRadius,
          bD = yD.startAngle,
          WD = yD.endAngle,
          wD = yD.clockWise,
          MD = (VD + eD) / 2,
          PD = function(DD, ED) {
            return (0, SD.L)(ED - DD) * Math.min(Math.abs(ED - DD), 360)
          }(bD, WD),
          ND = PD >= 0 ? 1 : -1;
        "insideStart" === vD ? (mD = bD + ND * sD, TD = wD) : "insideEnd" === vD ? (mD = WD - ND * sD, TD = !wD) : "end" === vD && (mD = WD + ND * sD, TD = wD), TD = PD <= 0 ? TD : !TD;
        var GD = (0, CD.f)(FD, jD, MD, mD),
          tD = (0, CD.f)(FD, jD, MD, mD + 359 * (TD ? 1 : -1)),
          KD = "M".concat(GD.x, ",").concat(GD.y, "\n    A").concat(MD, ",").concat(MD, ",0,1,").concat(TD ? 0 : 1, ",\n    ").concat(tD.x, ",").concat(tD.y),
          HD = kD()(DD.id) ? (0, SD.O)("recharts-radial-line-") : DD.id;
        return cD.createElement("text", AD({}, aD, {
          dominantBaseline: "central",
          className: (0, ID.d)("recharts-radial-bar-label", uD)
        }), cD.createElement("defs", null, cD.createElement("path", {
          id: HD,
          d: KD
        })), cD.createElement("textPath", {
          xlinkHref: "#".concat(HD)
        }, ED))
      },
      GD = function(DD) {
        var ED = DD.viewBox,
          aD = DD.offset,
          cD = DD.position,
          mD = ED,
          kD = mD.cx,
          TD = mD.cy,
          vD = mD.innerRadius,
          nD = mD.outerRadius,
          sD = (mD.startAngle + mD.endAngle) / 2;
        if ("outside" === cD) {
          var ID = (0, CD.f)(kD, TD, nD + aD, sD),
            uD = ID.x;
          return {
            x: uD,
            y: ID.y,
            textAnchor: uD >= kD ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === cD) return {
          x: kD,
          y: TD,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === cD) return {
          x: kD,
          y: TD,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === cD) return {
          x: kD,
          y: TD,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var yD = (vD + nD) / 2,
          SD = (0, CD.f)(kD, TD, yD, sD);
        return {
          x: SD.x,
          y: SD.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      tD = function(DD) {
        var ED = DD.viewBox,
          aD = DD.parentViewBox,
          cD = DD.offset,
          mD = DD.position,
          kD = ED,
          TD = kD.x,
          vD = kD.y,
          nD = kD.width,
          ID = kD.height,
          uD = ID >= 0 ? 1 : -1,
          yD = uD * cD,
          CD = uD > 0 ? "end" : "start",
          FD = uD > 0 ? "start" : "end",
          jD = nD >= 0 ? 1 : -1,
          VD = jD * cD,
          eD = jD > 0 ? "end" : "start",
          bD = jD > 0 ? "start" : "end";
        if ("top" === mD) return wD(wD({}, {
          x: TD + nD / 2,
          y: vD - uD * cD,
          textAnchor: "middle",
          verticalAnchor: CD
        }), aD ? {
          height: Math.max(vD - aD.y, 0),
          width: nD
        } : {});
        if ("bottom" === mD) return wD(wD({}, {
          x: TD + nD / 2,
          y: vD + ID + yD,
          textAnchor: "middle",
          verticalAnchor: FD
        }), aD ? {
          height: Math.max(aD.y + aD.height - (vD + ID), 0),
          width: nD
        } : {});
        if ("left" === mD) {
          var WD = {
            x: TD - VD,
            y: vD + ID / 2,
            textAnchor: eD,
            verticalAnchor: "middle"
          };
          return wD(wD({}, WD), aD ? {
            width: Math.max(WD.x - aD.x, 0),
            height: ID
          } : {})
        }
        if ("right" === mD) {
          var MD = {
            x: TD + nD + VD,
            y: vD + ID / 2,
            textAnchor: bD,
            verticalAnchor: "middle"
          };
          return wD(wD({}, MD), aD ? {
            width: Math.max(aD.x + aD.width - MD.x, 0),
            height: ID
          } : {})
        }
        var AD = aD ? {
          width: nD,
          height: ID
        } : {};
        return "insideLeft" === mD ? wD({
          x: TD + VD,
          y: vD + ID / 2,
          textAnchor: bD,
          verticalAnchor: "middle"
        }, AD) : "insideRight" === mD ? wD({
          x: TD + nD - VD,
          y: vD + ID / 2,
          textAnchor: eD,
          verticalAnchor: "middle"
        }, AD) : "insideTop" === mD ? wD({
          x: TD + nD / 2,
          y: vD + yD,
          textAnchor: "middle",
          verticalAnchor: FD
        }, AD) : "insideBottom" === mD ? wD({
          x: TD + nD / 2,
          y: vD + ID - yD,
          textAnchor: "middle",
          verticalAnchor: CD
        }, AD) : "insideTopLeft" === mD ? wD({
          x: TD + VD,
          y: vD + yD,
          textAnchor: bD,
          verticalAnchor: FD
        }, AD) : "insideTopRight" === mD ? wD({
          x: TD + nD - VD,
          y: vD + yD,
          textAnchor: eD,
          verticalAnchor: FD
        }, AD) : "insideBottomLeft" === mD ? wD({
          x: TD + VD,
          y: vD + ID - yD,
          textAnchor: bD,
          verticalAnchor: CD
        }, AD) : "insideBottomRight" === mD ? wD({
          x: TD + nD - VD,
          y: vD + ID - yD,
          textAnchor: eD,
          verticalAnchor: CD
        }, AD) : sD()(mD) && ((0, SD.E)(mD.x) || (0, SD.I)(mD.x)) && ((0, SD.E)(mD.y) || (0, SD.I)(mD.y)) ? wD({
          x: TD + (0, SD.r)(mD.x, nD),
          y: vD + (0, SD.r)(mD.y, ID),
          textAnchor: "end",
          verticalAnchor: "end"
        }, AD) : wD({
          x: TD + nD / 2,
          y: vD + ID / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, AD)
      },
      KD = function(DD) {
        return "cx" in DD && (0, SD.E)(DD.cx)
      };

    function HD(DD) {
      var ED, aD = DD.offset,
        mD = wD({
          offset: void 0 === aD ? 5 : aD
        }, bD(DD, jD)),
        TD = mD.viewBox,
        nD = mD.position,
        sD = mD.value,
        SD = mD.children,
        CD = mD.content,
        FD = mD.className,
        VD = void 0 === FD ? "" : FD,
        eD = mD.textBreakAll;
      if (!TD || kD()(sD) && kD()(SD) && !(0, cD.isValidElement)(CD) && !vD()(CD)) return null;
      if ((0, cD.isValidElement)(CD)) return (0, cD.cloneElement)(CD, mD);
      if (vD()(CD)) {
        if (ED = (0, cD.createElement)(CD, mD), (0, cD.isValidElement)(ED)) return ED
      } else ED = PD(mD);
      var WD = KD(TD),
        MD = (0, yD.e)(mD, !0);
      if (WD && ("insideStart" === nD || "insideEnd" === nD || "end" === nD)) return ND(mD, ED, MD);
      var HD = WD ? GD(mD) : tD(mD);
      return cD.createElement(uD.c, AD({
        className: (0, ID.d)("recharts-label", VD)
      }, MD, HD, {
        breakAll: eD
      }), ED)
    }
    HD.displayName = "Label";
    var QD = function(DD) {
      var ED = DD.cx,
        aD = DD.cy,
        cD = DD.angle,
        mD = DD.startAngle,
        kD = DD.endAngle,
        TD = DD.r,
        vD = DD.radius,
        nD = DD.innerRadius,
        sD = DD.outerRadius,
        ID = DD.x,
        uD = DD.y,
        yD = DD.top,
        CD = DD.left,
        FD = DD.width,
        jD = DD.height,
        VD = DD.clockWise,
        eD = DD.labelViewBox;
      if (eD) return eD;
      if ((0, SD.E)(FD) && (0, SD.E)(jD)) {
        if ((0, SD.E)(ID) && (0, SD.E)(uD)) return {
          x: ID,
          y: uD,
          width: FD,
          height: jD
        };
        if ((0, SD.E)(yD) && (0, SD.E)(CD)) return {
          x: yD,
          y: CD,
          width: FD,
          height: jD
        }
      }
      return (0, SD.E)(ID) && (0, SD.E)(uD) ? {
        x: ID,
        y: uD,
        width: 0,
        height: 0
      } : (0, SD.E)(ED) && (0, SD.E)(aD) ? {
        cx: ED,
        cy: aD,
        startAngle: mD || cD || 0,
        endAngle: kD || cD || 0,
        innerRadius: nD || 0,
        outerRadius: sD || vD || TD || 0,
        clockWise: VD
      } : DD.viewBox ? DD.viewBox : {}
    };
    HD.parseViewBox = QD, HD.renderCallByParent = function(DD, ED) {
      var aD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!DD || !DD.children && aD && !DD.label) return null;
      var mD = DD.children,
        kD = QD(DD),
        TD = (0, yD.f)(mD, HD).map((function(DD, aD) {
          return (0, cD.cloneElement)(DD, {
            viewBox: ED || kD,
            key: "label-".concat(aD)
          })
        }));
      if (!aD) return TD;
      var nD = function(DD, ED) {
        return DD ? !0 === DD ? cD.createElement(HD, {
          key: "label-implicit",
          viewBox: ED
        }) : (0, SD.C)(DD) ? cD.createElement(HD, {
          key: "label-implicit",
          viewBox: ED,
          value: DD
        }) : (0, cD.isValidElement)(DD) ? DD.type === HD ? (0, cD.cloneElement)(DD, {
          key: "label-implicit",
          viewBox: ED
        }) : cD.createElement(HD, {
          key: "label-implicit",
          content: DD,
          viewBox: ED
        }) : vD()(DD) ? cD.createElement(HD, {
          key: "label-implicit",
          content: DD,
          viewBox: ED
        }) : sD()(DD) ? cD.createElement(HD, AD({
          viewBox: ED
        }, DD, {
          key: "label-implicit"
        })) : null : null
      }(DD.label, ED || kD);
      return [nD].concat(VD(TD))
    }
  },
  10093: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => tD
    });
    var cD = aD(70),
      mD = aD(9241),
      kD = aD.n(mD),
      TD = aD(8890),
      vD = aD.n(TD),
      nD = aD(9091),
      sD = aD.n(nD),
      ID = aD(10099),
      uD = aD.n(ID),
      yD = aD(10032),
      SD = aD(9772),
      CD = aD(9258),
      FD = aD(9943);

    function jD(DD) {
      return jD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, jD(DD)
    }
    var VD = ["valueAccessor"],
      eD = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function bD(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return WD(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || function(DD, ED) {
        if (!DD) return;
        if ("string" === typeof DD) return WD(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === aD && DD.constructor && (aD = DD.constructor.name);
        if ("Map" === aD || "Set" === aD) return Array.from(DD);
        if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return WD(DD, ED)
      }(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function WD(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }

    function wD() {
      return wD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, wD.apply(this, arguments)
    }

    function MD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function AD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? MD(Object(aD), !0).forEach((function(ED) {
          PD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : MD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function PD(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != jD(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != jD(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == jD(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function ND(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, cD)) {
            if (ED.indexOf(cD) >= 0) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }
    var GD = function(DD) {
      return Array.isArray(DD.value) ? uD()(DD.value) : DD.value
    };

    function tD(DD) {
      var ED = DD.valueAccessor,
        aD = void 0 === ED ? GD : ED,
        mD = ND(DD, VD),
        TD = mD.data,
        vD = mD.dataKey,
        nD = mD.clockWise,
        sD = mD.id,
        ID = mD.textBreakAll,
        uD = ND(mD, eD);
      return TD && TD.length ? cD.createElement(SD.b, {
        className: "recharts-label-list"
      }, TD.map((function(DD, ED) {
        var mD = kD()(vD) ? aD(DD, ED) : (0, FD.X)(DD && DD.payload, vD),
          TD = kD()(sD) ? {} : {
            id: "".concat(sD, "-").concat(ED)
          };
        return cD.createElement(yD.b, wD({}, (0, CD.e)(DD, !0), uD, TD, {
          parentViewBox: DD.parentViewBox,
          value: mD,
          textBreakAll: ID,
          viewBox: yD.b.parseViewBox(kD()(nD) ? DD : AD(AD({}, DD), {}, {
            clockWise: nD
          })),
          key: "label-".concat(ED),
          index: ED
        }))
      }))) : null
    }
    tD.displayName = "LabelList", tD.renderCallByParent = function(DD, ED) {
      var aD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!DD || !DD.children && aD && !DD.label) return null;
      var mD = DD.children,
        kD = (0, CD.f)(mD, tD).map((function(DD, aD) {
          return (0, cD.cloneElement)(DD, {
            data: ED,
            key: "labelList-".concat(aD)
          })
        }));
      return aD ? [function(DD, ED) {
        return DD ? !0 === DD ? cD.createElement(tD, {
          key: "labelList-implicit",
          data: ED
        }) : cD.isValidElement(DD) || sD()(DD) ? cD.createElement(tD, {
          key: "labelList-implicit",
          data: ED,
          content: DD
        }) : vD()(DD) ? cD.createElement(tD, wD({
          data: ED
        }, DD, {
          key: "labelList-implicit"
        })) : null : null
      }(DD.label, ED)].concat(bD(kD)) : kD
    }
  },
  9833: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => LD
    });
    var cD = aD(70),
      mD = aD(9091),
      kD = aD.n(mD),
      TD = aD(8868),
      vD = aD(9250),
      nD = aD(9767),
      sD = aD(9839),
      ID = aD(9278);

    function uD(DD) {
      return uD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, uD(DD)
    }

    function yD() {
      return yD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, yD.apply(this, arguments)
    }

    function SD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function CD(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, WD(cD.key), cD)
      }
    }

    function FD(DD, ED, aD) {
      return ED = VD(ED),
        function(DD, ED) {
          if (ED && ("object" === uD(ED) || "function" === typeof ED)) return ED;
          if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, jD() ? Reflect.construct(ED, aD || [], VD(DD).constructor) : ED.apply(DD, aD))
    }

    function jD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (jD = function() {
        return !!DD
      })()
    }

    function VD(DD) {
      return VD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, VD(DD)
    }

    function eD(DD, ED) {
      return eD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
        return DD.__proto__ = ED, DD
      }, eD(DD, ED)
    }

    function bD(DD, ED, aD) {
      return (ED = WD(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function WD(DD) {
      var ED = function(DD, ED) {
        if ("object" != uD(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != uD(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == uD(ED) ? ED : ED + ""
    }
    var wD = 32,
      MD = function(DD) {
        function ED() {
          return function(DD, ED) {
            if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
          }(this, ED), FD(this, ED, arguments)
        }
        return function(DD, ED) {
          if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
          DD.prototype = Object.create(ED && ED.prototype, {
            constructor: {
              value: DD,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(DD, "prototype", {
            writable: !1
          }), ED && eD(DD, ED)
        }(ED, DD), aD = ED, mD = [{
          key: "renderIcon",
          value: function(DD) {
            var ED = this.props.inactiveColor,
              aD = 16,
              mD = wD / 6,
              kD = wD / 3,
              TD = DD.inactive ? ED : DD.color;
            if ("plainline" === DD.type) return cD.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: TD,
              strokeDasharray: DD.payload.strokeDasharray,
              x1: 0,
              y1: aD,
              x2: wD,
              y2: aD,
              className: "recharts-legend-icon"
            });
            if ("line" === DD.type) return cD.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: TD,
              d: "M0,".concat(aD, "h").concat(kD, "\n            A").concat(mD, ",").concat(mD, ",0,1,1,").concat(2 * kD, ",").concat(aD, "\n            H").concat(wD, "M").concat(2 * kD, ",").concat(aD, "\n            A").concat(mD, ",").concat(mD, ",0,1,1,").concat(kD, ",").concat(aD),
              className: "recharts-legend-icon"
            });
            if ("rect" === DD.type) return cD.createElement("path", {
              stroke: "none",
              fill: TD,
              d: "M0,".concat(4, "h").concat(wD, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (cD.isValidElement(DD.legendIcon)) {
              var vD = function(DD) {
                for (var ED = 1; ED < arguments.length; ED++) {
                  var aD = null != arguments[ED] ? arguments[ED] : {};
                  ED % 2 ? SD(Object(aD), !0).forEach((function(ED) {
                    bD(DD, ED, aD[ED])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : SD(Object(aD)).forEach((function(ED) {
                    Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
                  }))
                }
                return DD
              }({}, DD);
              return delete vD.legendIcon, cD.cloneElement(DD.legendIcon, vD)
            }
            return cD.createElement(sD.d, {
              fill: TD,
              cx: aD,
              cy: aD,
              size: wD,
              sizeType: "diameter",
              type: DD.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var DD = this,
              ED = this.props,
              aD = ED.payload,
              mD = ED.iconSize,
              sD = ED.layout,
              uD = ED.formatter,
              SD = ED.inactiveColor,
              CD = {
                x: 0,
                y: 0,
                width: wD,
                height: wD
              },
              FD = {
                display: "horizontal" === sD ? "inline-block" : "block",
                marginRight: 10
              },
              jD = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return aD.map((function(ED, aD) {
              var sD = ED.formatter || uD,
                VD = (0, TD.d)(bD(bD({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(aD), !0), "inactive", ED.inactive));
              if ("none" === ED.type) return null;
              var eD = kD()(ED.value) ? null : ED.value;
              (0, vD.e)(!kD()(ED.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var WD = ED.inactive ? SD : ED.color;
              return cD.createElement("li", yD({
                className: VD,
                style: FD,
                key: "legend-item-".concat(aD)
              }, (0, ID.p)(DD.props, ED, aD)), cD.createElement(nD.b, {
                width: mD,
                height: mD,
                viewBox: CD,
                style: jD
              }, DD.renderIcon(ED)), cD.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: WD
                }
              }, sD ? sD(eD, ED, aD) : eD))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var DD = this.props,
              ED = DD.payload,
              aD = DD.layout,
              mD = DD.align;
            if (!ED || !ED.length) return null;
            var kD = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === aD ? mD : "left"
            };
            return cD.createElement("ul", {
              className: "recharts-default-legend",
              style: kD
            }, this.renderItems())
          }
        }], mD && CD(aD.prototype, mD), uD && CD(aD, uD), Object.defineProperty(aD, "prototype", {
          writable: !1
        }), aD;
        var aD, mD, uD
      }(cD.PureComponent);
    bD(MD, "displayName", "Legend"), bD(MD, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var AD = aD(8966),
      PD = aD(9788);

    function ND(DD) {
      return ND = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, ND(DD)
    }
    var GD = ["ref"];

    function tD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function KD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? tD(Object(aD), !0).forEach((function(ED) {
          JD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : tD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function HD(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, RD(cD.key), cD)
      }
    }

    function QD(DD, ED, aD) {
      return ED = qD(ED),
        function(DD, ED) {
          if (ED && ("object" === ND(ED) || "function" === typeof ED)) return ED;
          if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, rD() ? Reflect.construct(ED, aD || [], qD(DD).constructor) : ED.apply(DD, aD))
    }

    function rD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (rD = function() {
        return !!DD
      })()
    }

    function qD(DD) {
      return qD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, qD(DD)
    }

    function BD(DD, ED) {
      return BD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
        return DD.__proto__ = ED, DD
      }, BD(DD, ED)
    }

    function JD(DD, ED, aD) {
      return (ED = RD(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function RD(DD) {
      var ED = function(DD, ED) {
        if ("object" != ND(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != ND(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == ND(ED) ? ED : ED + ""
    }

    function XD(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, cD)) {
            if (ED.indexOf(cD) >= 0) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }

    function oD(DD) {
      return DD.value
    }
    var LD = function(DD) {
      function ED() {
        var DD;
        ! function(DD, ED) {
          if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
        }(this, ED);
        for (var aD = arguments.length, cD = new Array(aD), mD = 0; mD < aD; mD++) cD[mD] = arguments[mD];
        return JD(DD = QD(this, ED, [].concat(cD)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), DD
      }
      return function(DD, ED) {
        if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(ED && ED.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), ED && BD(DD, ED)
      }(ED, DD), aD = ED, kD = [{
        key: "getWithHeight",
        value: function(DD, ED) {
          var aD = KD(KD({}, this.defaultProps), DD.props).layout;
          return "vertical" === aD && (0, AD.E)(DD.props.height) ? {
            height: DD.props.height
          } : "horizontal" === aD ? {
            width: DD.props.width || ED
          } : null
        }
      }], (mD = [{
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
            var DD = this.wrapperNode.getBoundingClientRect();
            return DD.height = this.wrapperNode.offsetHeight, DD.width = this.wrapperNode.offsetWidth, DD
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var DD = this.props.onBBoxUpdate,
            ED = this.getBBox();
          ED ? (Math.abs(ED.width - this.lastBoundingBox.width) > 1 || Math.abs(ED.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = ED.width, this.lastBoundingBox.height = ED.height, DD && DD(ED)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, DD && DD(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? KD({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(DD) {
          var ED, aD, cD = this.props,
            mD = cD.layout,
            kD = cD.align,
            TD = cD.verticalAlign,
            vD = cD.margin,
            nD = cD.chartWidth,
            sD = cD.chartHeight;
          return DD && (void 0 !== DD.left && null !== DD.left || void 0 !== DD.right && null !== DD.right) || (ED = "center" === kD && "vertical" === mD ? {
            left: ((nD || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === kD ? {
            right: vD && vD.right || 0
          } : {
            left: vD && vD.left || 0
          }), DD && (void 0 !== DD.top && null !== DD.top || void 0 !== DD.bottom && null !== DD.bottom) || (aD = "middle" === TD ? {
            top: ((sD || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === TD ? {
            bottom: vD && vD.bottom || 0
          } : {
            top: vD && vD.top || 0
          }), KD(KD({}, ED), aD)
        }
      }, {
        key: "render",
        value: function() {
          var DD = this,
            ED = this.props,
            aD = ED.content,
            mD = ED.width,
            kD = ED.height,
            TD = ED.wrapperStyle,
            vD = ED.payloadUniqBy,
            nD = ED.payload,
            sD = KD(KD({
              position: "absolute",
              width: mD || "auto",
              height: kD || "auto"
            }, this.getDefaultPosition(TD)), TD);
          return cD.createElement("div", {
            className: "recharts-legend-wrapper",
            style: sD,
            ref: function(ED) {
              DD.wrapperNode = ED
            }
          }, function(DD, ED) {
            if (cD.isValidElement(DD)) return cD.cloneElement(DD, ED);
            if ("function" === typeof DD) return cD.createElement(DD, ED);
            ED.ref;
            var aD = XD(ED, GD);
            return cD.createElement(MD, aD)
          }(aD, KD(KD({}, this.props), {}, {
            payload: (0, PD.e)(nD, vD, oD)
          })))
        }
      }]) && HD(aD.prototype, mD), kD && HD(aD, kD), Object.defineProperty(aD, "prototype", {
        writable: !1
      }), aD;
      var aD, mD, kD
    }(cD.PureComponent);
    JD(LD, "displayName", "Legend"), JD(LD, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  8861: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => jD
    });
    var cD = aD(8868),
      mD = aD(70),
      kD = aD(8872),
      TD = aD.n(kD),
      vD = aD(8966),
      nD = aD(9250),
      sD = aD(9258);

    function ID(DD) {
      return ID = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, ID(DD)
    }

    function uD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function yD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? uD(Object(aD), !0).forEach((function(ED) {
          SD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : uD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function SD(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != ID(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != ID(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == ID(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function CD(DD, ED) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, ED) {
        var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != aD) {
          var cD, mD, kD, TD, vD = [],
            nD = !0,
            sD = !1;
          try {
            if (kD = (aD = aD.call(DD)).next, 0 === ED) {
              if (Object(aD) !== aD) return;
              nD = !1
            } else
              for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
          } catch (DD) {
            sD = !0, mD = DD
          } finally {
            try {
              if (!nD && null != aD.return && (TD = aD.return(), Object(TD) !== TD)) return
            } finally {
              if (sD) throw mD
            }
          }
          return vD
        }
      }(DD, ED) || function(DD, ED) {
        if (!DD) return;
        if ("string" === typeof DD) return FD(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === aD && DD.constructor && (aD = DD.constructor.name);
        if ("Map" === aD || "Set" === aD) return Array.from(DD);
        if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return FD(DD, ED)
      }(DD, ED) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function FD(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }
    var jD = (0, mD.forwardRef)((function(DD, ED) {
      var aD = DD.aspect,
        kD = DD.initialDimension,
        ID = void 0 === kD ? {
          width: -1,
          height: -1
        } : kD,
        uD = DD.width,
        SD = void 0 === uD ? "100%" : uD,
        FD = DD.height,
        jD = void 0 === FD ? "100%" : FD,
        VD = DD.minWidth,
        eD = void 0 === VD ? 0 : VD,
        bD = DD.minHeight,
        WD = DD.maxHeight,
        wD = DD.children,
        MD = DD.debounce,
        AD = void 0 === MD ? 0 : MD,
        PD = DD.id,
        ND = DD.className,
        GD = DD.cW,
        tD = DD.style,
        KD = void 0 === tD ? {} : tD,
        HD = (0, mD.useRef)(null),
        QD = (0, mD.useRef)();
      QD.current = GD, (0, mD.useImperativeHandle)(ED, (function() {
        return Object.defineProperty(HD.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), HD.current
          },
          configurable: !0
        })
      }));
      var rD = CD((0, mD.useState)({
          containerWidth: ID.width,
          containerHeight: ID.height
        }), 2),
        qD = rD[0],
        BD = rD[1],
        JD = (0, mD.useCallback)((function(DD, ED) {
          BD((function(aD) {
            var cD = Math.round(DD),
              mD = Math.round(ED);
            return aD.containerWidth === cD && aD.containerHeight === mD ? aD : {
              containerWidth: cD,
              containerHeight: mD
            }
          }))
        }), []);
      (0, mD.useEffect)((function() {
        var DD = function(DD) {
          var ED, aD = DD[0].contentRect,
            cD = aD.width,
            mD = aD.height;
          JD(cD, mD), null === (ED = QD.current) || void 0 === ED || ED.call(QD, cD, mD)
        };
        AD > 0 && (DD = TD()(DD, AD, {
          trailing: !0,
          leading: !1
        }));
        var ED = new ResizeObserver(DD),
          aD = HD.current.getBoundingClientRect(),
          cD = aD.width,
          mD = aD.height;
        return JD(cD, mD), ED.observe(HD.current),
          function() {
            ED.disconnect()
          }
      }), [JD, AD]);
      var RD = (0, mD.useMemo)((function() {
        var DD = qD.containerWidth,
          ED = qD.containerHeight;
        if (DD < 0 || ED < 0) return null;
        (0, nD.e)((0, vD.I)(SD) || (0, vD.I)(jD), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", SD, jD), (0, nD.e)(!aD || aD > 0, "The aspect(%s) must be greater than zero.", aD);
        var cD = (0, vD.I)(SD) ? DD : SD,
          kD = (0, vD.I)(jD) ? ED : jD;
        aD && aD > 0 && (cD ? kD = cD / aD : kD && (cD = kD * aD), WD && kD > WD && (kD = WD)), (0, nD.e)(cD > 0 || kD > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", cD, kD, SD, jD, eD, bD, aD);
        var TD = !Array.isArray(wD) && (0, sD.k)(wD.type).endsWith("Chart");
        return mD.Children.map(wD, (function(DD) {
          return mD.isValidElement(DD) ? (0, mD.cloneElement)(DD, yD({
            width: cD,
            height: kD
          }, TD ? {
            style: yD({
              height: "100%",
              width: "100%",
              maxHeight: kD,
              maxWidth: cD
            }, DD.props.style)
          } : {})) : DD
        }))
      }), [aD, wD, jD, WD, bD, eD, qD, SD]);
      return mD.createElement("div", {
        id: PD ? "".concat(PD) : void 0,
        className: (0, cD.d)("recharts-responsive-container", ND),
        style: yD(yD({}, KD), {}, {
          width: SD,
          height: jD,
          minWidth: eD,
          minHeight: bD,
          maxHeight: WD
        }),
        ref: HD
      }, RD)
    }))
  },
  9926: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => xD
    });
    var cD = aD(70),
      mD = aD(9241),
      kD = aD.n(mD),
      TD = aD(8868),
      vD = aD(8966),
      nD = aD(9781),
      sD = aD(9258),
      ID = aD(9935);

    function uD(DD) {
      return uD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, uD(DD)
    }

    function yD(DD, ED) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, ED) {
        var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != aD) {
          var cD, mD, kD, TD, vD = [],
            nD = !0,
            sD = !1;
          try {
            if (kD = (aD = aD.call(DD)).next, 0 === ED) {
              if (Object(aD) !== aD) return;
              nD = !1
            } else
              for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
          } catch (DD) {
            sD = !0, mD = DD
          } finally {
            try {
              if (!nD && null != aD.return && (TD = aD.return(), Object(TD) !== TD)) return
            } finally {
              if (sD) throw mD
            }
          }
          return vD
        }
      }(DD, ED) || function(DD, ED) {
        if (!DD) return;
        if ("string" === typeof DD) return SD(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === aD && DD.constructor && (aD = DD.constructor.name);
        if ("Map" === aD || "Set" === aD) return Array.from(DD);
        if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return SD(DD, ED)
      }(DD, ED) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function SD(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }

    function CD(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, FD(cD.key), cD)
      }
    }

    function FD(DD) {
      var ED = function(DD, ED) {
        if ("object" != uD(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != uD(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == uD(ED) ? ED : ED + ""
    }
    var jD = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      VD = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      eD = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      bD = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      WD = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      wD = Object.keys(WD),
      MD = "NaN";
    var AD = function() {
      function DD(ED, aD) {
        ! function(DD, ED) {
          if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
        }(this, DD), this.num = ED, this.unit = aD, this.num = ED, this.unit = aD, Number.isNaN(ED) && (this.unit = ""), "" === aD || eD.test(aD) || (this.num = NaN, this.unit = ""), wD.includes(aD) && (this.num = function(DD, ED) {
          return DD * WD[ED]
        }(ED, aD), this.unit = "px")
      }
      return ED = DD, cD = [{
        key: "parse",
        value: function(ED) {
          var aD, cD = yD(null !== (aD = bD.exec(ED)) && void 0 !== aD ? aD : [], 3),
            mD = cD[1],
            kD = cD[2];
          return new DD(parseFloat(mD), null !== kD && void 0 !== kD ? kD : "")
        }
      }], (aD = [{
        key: "add",
        value: function(ED) {
          return this.unit !== ED.unit ? new DD(NaN, "") : new DD(this.num + ED.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(ED) {
          return this.unit !== ED.unit ? new DD(NaN, "") : new DD(this.num - ED.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(ED) {
          return "" !== this.unit && "" !== ED.unit && this.unit !== ED.unit ? new DD(NaN, "") : new DD(this.num * ED.num, this.unit || ED.unit)
        }
      }, {
        key: "divide",
        value: function(ED) {
          return "" !== this.unit && "" !== ED.unit && this.unit !== ED.unit ? new DD(NaN, "") : new DD(this.num / ED.num, this.unit || ED.unit)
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
      }]) && CD(ED.prototype, aD), cD && CD(ED, cD), Object.defineProperty(ED, "prototype", {
        writable: !1
      }), ED;
      var ED, aD, cD
    }();

    function PD(DD) {
      if (DD.includes(MD)) return MD;
      for (var ED = DD; ED.includes("*") || ED.includes("/");) {
        var aD, cD = yD(null !== (aD = jD.exec(ED)) && void 0 !== aD ? aD : [], 4),
          mD = cD[1],
          kD = cD[2],
          TD = cD[3],
          vD = AD.parse(null !== mD && void 0 !== mD ? mD : ""),
          nD = AD.parse(null !== TD && void 0 !== TD ? TD : ""),
          sD = "*" === kD ? vD.multiply(nD) : vD.divide(nD);
        if (sD.isNaN()) return MD;
        ED = ED.replace(jD, sD.toString())
      }
      for (; ED.includes("+") || /.-\d+(?:\.\d+)?/.test(ED);) {
        var ID, uD = yD(null !== (ID = VD.exec(ED)) && void 0 !== ID ? ID : [], 4),
          SD = uD[1],
          CD = uD[2],
          FD = uD[3],
          eD = AD.parse(null !== SD && void 0 !== SD ? SD : ""),
          bD = AD.parse(null !== FD && void 0 !== FD ? FD : ""),
          WD = "+" === CD ? eD.add(bD) : eD.subtract(bD);
        if (WD.isNaN()) return MD;
        ED = ED.replace(VD, WD.toString())
      }
      return ED
    }
    var ND = /\(([^()]*)\)/;

    function GD(DD) {
      var ED = DD.replace(/\s+/g, "");
      return ED = function(DD) {
        for (var ED = DD; ED.includes("(");) {
          var aD = yD(ND.exec(ED), 2)[1];
          ED = ED.replace(ND, PD(aD))
        }
        return ED
      }(ED), ED = PD(ED)
    }

    function tD(DD) {
      var ED = function(DD) {
        try {
          return GD(DD)
        } catch (ED) {
          return MD
        }
      }(DD.slice(5, -1));
      return ED === MD ? "" : ED
    }
    var KD = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      HD = ["dx", "dy", "angle", "className", "breakAll"];

    function QD() {
      return QD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, QD.apply(this, arguments)
    }

    function rD(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, cD)) {
            if (ED.indexOf(cD) >= 0) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }

    function qD(DD, ED) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, ED) {
        var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != aD) {
          var cD, mD, kD, TD, vD = [],
            nD = !0,
            sD = !1;
          try {
            if (kD = (aD = aD.call(DD)).next, 0 === ED) {
              if (Object(aD) !== aD) return;
              nD = !1
            } else
              for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
          } catch (DD) {
            sD = !0, mD = DD
          } finally {
            try {
              if (!nD && null != aD.return && (TD = aD.return(), Object(TD) !== TD)) return
            } finally {
              if (sD) throw mD
            }
          }
          return vD
        }
      }(DD, ED) || function(DD, ED) {
        if (!DD) return;
        if ("string" === typeof DD) return BD(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === aD && DD.constructor && (aD = DD.constructor.name);
        if ("Map" === aD || "Set" === aD) return Array.from(DD);
        if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return BD(DD, ED)
      }(DD, ED) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function BD(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }
    var JD = /[ \f\n\r\t\v\u2028\u2029]+/,
      RD = function(DD) {
        var ED = DD.children,
          aD = DD.breakAll,
          cD = DD.style;
        try {
          var mD = [];
          return kD()(ED) || (mD = aD ? ED.toString().split("") : ED.toString().split(JD)), {
            wordsWithComputedWidth: mD.map((function(DD) {
              return {
                word: DD,
                width: (0, ID.d)(DD, cD).width
              }
            })),
            spaceWidth: aD ? 0 : (0, ID.d)("\xa0", cD).width
          }
        } catch (TD) {
          return null
        }
      },
      XD = function(DD) {
        return [{
          words: kD()(DD) ? [] : DD.toString().split(JD)
        }]
      },
      oD = function(DD) {
        var ED = DD.width,
          aD = DD.scaleToFit,
          cD = DD.children,
          mD = DD.style,
          kD = DD.breakAll,
          TD = DD.maxLines;
        if ((ED || aD) && !nD.e.isSsr) {
          var sD = RD({
            breakAll: kD,
            children: cD,
            style: mD
          });
          return sD ? function(DD, ED, aD, cD, mD) {
            var kD = DD.maxLines,
              TD = DD.children,
              nD = DD.style,
              sD = DD.breakAll,
              ID = (0, vD.E)(kD),
              uD = TD,
              yD = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(DD, ED) {
                  var kD = ED.word,
                    TD = ED.width,
                    vD = DD[DD.length - 1];
                  if (vD && (null == cD || mD || vD.width + TD + aD < Number(cD))) vD.words.push(kD), vD.width += TD + aD;
                  else {
                    var nD = {
                      words: [kD],
                      width: TD
                    };
                    DD.push(nD)
                  }
                  return DD
                }), [])
              },
              SD = yD(ED);
            if (!ID) return SD;
            for (var CD, FD = function(DD) {
                var ED = uD.slice(0, DD),
                  aD = RD({
                    breakAll: sD,
                    style: nD,
                    children: ED + "\u2026"
                  }).wordsWithComputedWidth,
                  mD = yD(aD),
                  TD = mD.length > kD || function(DD) {
                    return DD.reduce((function(DD, ED) {
                      return DD.width > ED.width ? DD : ED
                    }))
                  }(mD).width > Number(cD);
                return [TD, mD]
              }, jD = 0, VD = uD.length - 1, eD = 0; jD <= VD && eD <= uD.length - 1;) {
              var bD = Math.floor((jD + VD) / 2),
                WD = qD(FD(bD - 1), 2),
                wD = WD[0],
                MD = WD[1],
                AD = qD(FD(bD), 1)[0];
              if (wD || AD || (jD = bD + 1), wD && AD && (VD = bD - 1), !wD && AD) {
                CD = MD;
                break
              }
              eD++
            }
            return CD || SD
          }({
            breakAll: kD,
            children: cD,
            maxLines: TD,
            style: mD
          }, sD.wordsWithComputedWidth, sD.spaceWidth, ED, aD) : XD(cD)
        }
        return XD(cD)
      },
      LD = "#808080",
      xD = function(DD) {
        var ED = DD.x,
          aD = void 0 === ED ? 0 : ED,
          mD = DD.y,
          kD = void 0 === mD ? 0 : mD,
          nD = DD.lineHeight,
          ID = void 0 === nD ? "1em" : nD,
          uD = DD.capHeight,
          yD = void 0 === uD ? "0.71em" : uD,
          SD = DD.scaleToFit,
          CD = void 0 !== SD && SD,
          FD = DD.textAnchor,
          jD = void 0 === FD ? "start" : FD,
          VD = DD.verticalAnchor,
          eD = void 0 === VD ? "end" : VD,
          bD = DD.fill,
          WD = void 0 === bD ? LD : bD,
          wD = rD(DD, KD),
          MD = (0, cD.useMemo)((function() {
            return oD({
              breakAll: wD.breakAll,
              children: wD.children,
              maxLines: wD.maxLines,
              scaleToFit: CD,
              style: wD.style,
              width: wD.width
            })
          }), [wD.breakAll, wD.children, wD.maxLines, CD, wD.style, wD.width]),
          AD = wD.dx,
          PD = wD.dy,
          ND = wD.angle,
          GD = wD.className,
          qD = wD.breakAll,
          BD = rD(wD, HD);
        if (!(0, vD.C)(aD) || !(0, vD.C)(kD)) return null;
        var JD, RD = aD + ((0, vD.E)(AD) ? AD : 0),
          XD = kD + ((0, vD.E)(PD) ? PD : 0);
        switch (eD) {
          case "start":
            JD = tD("calc(".concat(yD, ")"));
            break;
          case "middle":
            JD = tD("calc(".concat((MD.length - 1) / 2, " * -").concat(ID, " + (").concat(yD, " / 2))"));
            break;
          default:
            JD = tD("calc(".concat(MD.length - 1, " * -").concat(ID, ")"))
        }
        var xD = [];
        if (CD) {
          var iD = MD[0].width,
            zD = wD.width;
          xD.push("scale(".concat(((0, vD.E)(zD) ? zD / iD : 1) / iD, ")"))
        }
        return ND && xD.push("rotate(".concat(ND, ", ").concat(RD, ", ").concat(XD, ")")), xD.length && (BD.transform = xD.join(" ")), cD.createElement("text", QD({}, (0, sD.e)(BD, !0), {
          x: RD,
          y: XD,
          className: (0, TD.d)("recharts-text", GD),
          textAnchor: jD,
          fill: WD.includes("url") ? LD : WD
        }), MD.map((function(DD, ED) {
          var aD = DD.words.join(qD ? "" : " ");
          return cD.createElement("tspan", {
            x: RD,
            dy: 0 === ED ? JD : ID,
            key: "".concat(aD, "-").concat(ED)
          }, aD)
        })))
      }
  },
  9777: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => ZD
    });
    var cD = aD(70),
      mD = aD(9339),
      kD = aD.n(mD),
      TD = aD(9241),
      vD = aD.n(TD),
      nD = aD(8868),
      sD = aD(8966);

    function ID(DD) {
      return ID = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, ID(DD)
    }

    function uD() {
      return uD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, uD.apply(this, arguments)
    }

    function yD(DD, ED) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, ED) {
        var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != aD) {
          var cD, mD, kD, TD, vD = [],
            nD = !0,
            sD = !1;
          try {
            if (kD = (aD = aD.call(DD)).next, 0 === ED) {
              if (Object(aD) !== aD) return;
              nD = !1
            } else
              for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
          } catch (DD) {
            sD = !0, mD = DD
          } finally {
            try {
              if (!nD && null != aD.return && (TD = aD.return(), Object(TD) !== TD)) return
            } finally {
              if (sD) throw mD
            }
          }
          return vD
        }
      }(DD, ED) || function(DD, ED) {
        if (!DD) return;
        if ("string" === typeof DD) return SD(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === aD && DD.constructor && (aD = DD.constructor.name);
        if ("Map" === aD || "Set" === aD) return Array.from(DD);
        if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return SD(DD, ED)
      }(DD, ED) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function SD(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }

    function CD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function FD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? CD(Object(aD), !0).forEach((function(ED) {
          jD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : CD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function jD(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != ID(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != ID(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == ID(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function VD(DD) {
      return Array.isArray(DD) && (0, sD.C)(DD[0]) && (0, sD.C)(DD[1]) ? DD.join(" ~ ") : DD
    }
    var eD = function(DD) {
      var ED = DD.separator,
        aD = void 0 === ED ? " : " : ED,
        mD = DD.contentStyle,
        TD = void 0 === mD ? {} : mD,
        ID = DD.itemStyle,
        SD = void 0 === ID ? {} : ID,
        CD = DD.labelStyle,
        jD = void 0 === CD ? {} : CD,
        eD = DD.payload,
        bD = DD.formatter,
        WD = DD.itemSorter,
        wD = DD.wrapperClassName,
        MD = DD.labelClassName,
        AD = DD.label,
        PD = DD.labelFormatter,
        ND = DD.accessibilityLayer,
        GD = void 0 !== ND && ND,
        tD = FD({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, TD),
        KD = FD({
          margin: 0
        }, jD),
        HD = !vD()(AD),
        QD = HD ? AD : "",
        rD = (0, nD.d)("recharts-default-tooltip", wD),
        qD = (0, nD.d)("recharts-tooltip-label", MD);
      HD && PD && void 0 !== eD && null !== eD && (QD = PD(AD, eD));
      var BD = GD ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return cD.createElement("div", uD({
        className: rD,
        style: tD
      }, BD), cD.createElement("p", {
        className: qD,
        style: KD
      }, cD.isValidElement(QD) ? QD : "".concat(QD)), function() {
        if (eD && eD.length) {
          var DD = (WD ? kD()(eD, WD) : eD).map((function(DD, ED) {
            if ("none" === DD.type) return null;
            var mD = FD({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: DD.color || "#000"
              }, SD),
              kD = DD.formatter || bD || VD,
              TD = DD.value,
              vD = DD.name,
              nD = TD,
              ID = vD;
            if (kD && null != nD && null != ID) {
              var uD = kD(TD, vD, DD, ED, eD);
              if (Array.isArray(uD)) {
                var CD = yD(uD, 2);
                nD = CD[0], ID = CD[1]
              } else nD = uD
            }
            return cD.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(ED),
              style: mD
            }, (0, sD.C)(ID) ? cD.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, ID) : null, (0, sD.C)(ID) ? cD.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, aD) : null, cD.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, nD), cD.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, DD.unit || ""))
          }));
          return cD.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, DD)
        }
        return null
      }())
    };

    function bD(DD) {
      return bD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, bD(DD)
    }

    function WD(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != bD(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != bD(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == bD(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }
    var wD = "recharts-tooltip-wrapper",
      MD = {
        visibility: "hidden"
      };

    function AD(DD) {
      var ED = DD.coordinate,
        aD = DD.translateX,
        cD = DD.translateY;
      return (0, nD.d)(wD, WD(WD(WD(WD({}, "".concat(wD, "-right"), (0, sD.E)(aD) && ED && (0, sD.E)(ED.x) && aD >= ED.x), "".concat(wD, "-left"), (0, sD.E)(aD) && ED && (0, sD.E)(ED.x) && aD < ED.x), "".concat(wD, "-bottom"), (0, sD.E)(cD) && ED && (0, sD.E)(ED.y) && cD >= ED.y), "".concat(wD, "-top"), (0, sD.E)(cD) && ED && (0, sD.E)(ED.y) && cD < ED.y))
    }

    function PD(DD) {
      var ED = DD.allowEscapeViewBox,
        aD = DD.coordinate,
        cD = DD.key,
        mD = DD.offsetTopLeft,
        kD = DD.position,
        TD = DD.reverseDirection,
        vD = DD.tooltipDimension,
        nD = DD.viewBox,
        ID = DD.viewBoxDimension;
      if (kD && (0, sD.E)(kD[cD])) return kD[cD];
      var uD = aD[cD] - vD - mD,
        yD = aD[cD] + mD;
      return ED[cD] ? TD[cD] ? uD : yD : TD[cD] ? uD < nD[cD] ? Math.max(yD, nD[cD]) : Math.max(uD, nD[cD]) : yD + vD > nD[cD] + ID ? Math.max(uD, nD[cD]) : Math.max(yD, nD[cD])
    }

    function ND(DD) {
      return ND = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, ND(DD)
    }

    function GD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function tD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? GD(Object(aD), !0).forEach((function(ED) {
          BD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : GD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function KD(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, JD(cD.key), cD)
      }
    }

    function HD(DD, ED, aD) {
      return ED = rD(ED),
        function(DD, ED) {
          if (ED && ("object" === ND(ED) || "function" === typeof ED)) return ED;
          if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, QD() ? Reflect.construct(ED, aD || [], rD(DD).constructor) : ED.apply(DD, aD))
    }

    function QD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (QD = function() {
        return !!DD
      })()
    }

    function rD(DD) {
      return rD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, rD(DD)
    }

    function qD(DD, ED) {
      return qD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
        return DD.__proto__ = ED, DD
      }, qD(DD, ED)
    }

    function BD(DD, ED, aD) {
      return (ED = JD(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function JD(DD) {
      var ED = function(DD, ED) {
        if ("object" != ND(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != ND(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == ND(ED) ? ED : ED + ""
    }
    var RD = function(DD) {
        function ED() {
          var DD;
          ! function(DD, ED) {
            if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
          }(this, ED);
          for (var aD = arguments.length, cD = new Array(aD), mD = 0; mD < aD; mD++) cD[mD] = arguments[mD];
          return BD(DD = HD(this, ED, [].concat(cD)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), BD(DD, "handleKeyDown", (function(ED) {
            var aD, cD, mD, kD;
            "Escape" === ED.key && DD.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (aD = null === (cD = DD.props.coordinate) || void 0 === cD ? void 0 : cD.x) && void 0 !== aD ? aD : 0,
                y: null !== (mD = null === (kD = DD.props.coordinate) || void 0 === kD ? void 0 : kD.y) && void 0 !== mD ? mD : 0
              }
            })
          })), DD
        }
        return function(DD, ED) {
          if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
          DD.prototype = Object.create(ED && ED.prototype, {
            constructor: {
              value: DD,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(DD, "prototype", {
            writable: !1
          }), ED && qD(DD, ED)
        }(ED, DD), aD = ED, (mD = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var DD = this.wrapperNode.getBoundingClientRect();
              (Math.abs(DD.width - this.state.lastBoundingBox.width) > 1 || Math.abs(DD.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: DD.width,
                  height: DD.height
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
            var DD, ED;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (DD = this.props.coordinate) || void 0 === DD ? void 0 : DD.x) === this.state.dismissedAtCoordinate.x && (null === (ED = this.props.coordinate) || void 0 === ED ? void 0 : ED.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var DD = this,
              ED = this.props,
              aD = ED.active,
              mD = ED.allowEscapeViewBox,
              kD = ED.animationDuration,
              TD = ED.animationEasing,
              vD = ED.children,
              nD = ED.coordinate,
              sD = ED.hasPayload,
              ID = ED.isAnimationActive,
              uD = ED.offset,
              yD = ED.position,
              SD = ED.reverseDirection,
              CD = ED.useTranslate3d,
              FD = ED.viewBox,
              jD = ED.wrapperStyle,
              VD = function(DD) {
                var ED, aD, cD = DD.allowEscapeViewBox,
                  mD = DD.coordinate,
                  kD = DD.offsetTopLeft,
                  TD = DD.position,
                  vD = DD.reverseDirection,
                  nD = DD.tooltipBox,
                  sD = DD.useTranslate3d,
                  ID = DD.viewBox;
                return {
                  cssProperties: nD.height > 0 && nD.width > 0 && mD ? function(DD) {
                    var ED = DD.translateX,
                      aD = DD.translateY;
                    return {
                      transform: DD.useTranslate3d ? "translate3d(".concat(ED, "px, ").concat(aD, "px, 0)") : "translate(".concat(ED, "px, ").concat(aD, "px)")
                    }
                  }({
                    translateX: ED = PD({
                      allowEscapeViewBox: cD,
                      coordinate: mD,
                      key: "x",
                      offsetTopLeft: kD,
                      position: TD,
                      reverseDirection: vD,
                      tooltipDimension: nD.width,
                      viewBox: ID,
                      viewBoxDimension: ID.width
                    }),
                    translateY: aD = PD({
                      allowEscapeViewBox: cD,
                      coordinate: mD,
                      key: "y",
                      offsetTopLeft: kD,
                      position: TD,
                      reverseDirection: vD,
                      tooltipDimension: nD.height,
                      viewBox: ID,
                      viewBoxDimension: ID.height
                    }),
                    useTranslate3d: sD
                  }) : MD,
                  cssClasses: AD({
                    translateX: ED,
                    translateY: aD,
                    coordinate: mD
                  })
                }
              }({
                allowEscapeViewBox: mD,
                coordinate: nD,
                offsetTopLeft: uD,
                position: yD,
                reverseDirection: SD,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: CD,
                viewBox: FD
              }),
              eD = VD.cssClasses,
              bD = VD.cssProperties,
              WD = tD(tD({
                transition: ID && aD ? "transform ".concat(kD, "ms ").concat(TD) : void 0
              }, bD), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && aD && sD ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, jD);
            return cD.createElement("div", {
              tabIndex: -1,
              className: eD,
              style: WD,
              ref: function(ED) {
                DD.wrapperNode = ED
              }
            }, vD)
          }
        }]) && KD(aD.prototype, mD), kD && KD(aD, kD), Object.defineProperty(aD, "prototype", {
          writable: !1
        }), aD;
        var aD, mD, kD
      }(cD.PureComponent),
      XD = aD(9781),
      oD = aD(9788);

    function LD(DD) {
      return LD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, LD(DD)
    }

    function xD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function iD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? xD(Object(aD), !0).forEach((function(ED) {
          UD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : xD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function zD(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, pD(cD.key), cD)
      }
    }

    function fD(DD, ED, aD) {
      return ED = hD(ED),
        function(DD, ED) {
          if (ED && ("object" === LD(ED) || "function" === typeof ED)) return ED;
          if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, lD() ? Reflect.construct(ED, aD || [], hD(DD).constructor) : ED.apply(DD, aD))
    }

    function lD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (lD = function() {
        return !!DD
      })()
    }

    function hD(DD) {
      return hD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, hD(DD)
    }

    function YD(DD, ED) {
      return YD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
        return DD.__proto__ = ED, DD
      }, YD(DD, ED)
    }

    function UD(DD, ED, aD) {
      return (ED = pD(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function pD(DD) {
      var ED = function(DD, ED) {
        if ("object" != LD(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != LD(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == LD(ED) ? ED : ED + ""
    }

    function gD(DD) {
      return DD.dataKey
    }
    var ZD = function(DD) {
      function ED() {
        return function(DD, ED) {
          if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
        }(this, ED), fD(this, ED, arguments)
      }
      return function(DD, ED) {
        if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(ED && ED.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), ED && YD(DD, ED)
      }(ED, DD), aD = ED, (mD = [{
        key: "render",
        value: function() {
          var DD = this,
            ED = this.props,
            aD = ED.active,
            mD = ED.allowEscapeViewBox,
            kD = ED.animationDuration,
            TD = ED.animationEasing,
            vD = ED.content,
            nD = ED.coordinate,
            sD = ED.filterNull,
            ID = ED.isAnimationActive,
            uD = ED.offset,
            yD = ED.payload,
            SD = ED.payloadUniqBy,
            CD = ED.position,
            FD = ED.reverseDirection,
            jD = ED.useTranslate3d,
            VD = ED.viewBox,
            bD = ED.wrapperStyle,
            WD = null !== yD && void 0 !== yD ? yD : [];
          sD && WD.length && (WD = (0, oD.e)(yD.filter((function(ED) {
            return null != ED.value && (!0 !== ED.hide || DD.props.includeHidden)
          })), SD, gD));
          var wD = WD.length > 0;
          return cD.createElement(RD, {
            allowEscapeViewBox: mD,
            animationDuration: kD,
            animationEasing: TD,
            isAnimationActive: ID,
            active: aD,
            coordinate: nD,
            hasPayload: wD,
            offset: uD,
            position: CD,
            reverseDirection: FD,
            useTranslate3d: jD,
            viewBox: VD,
            wrapperStyle: bD
          }, function(DD, ED) {
            return cD.isValidElement(DD) ? cD.cloneElement(DD, ED) : "function" === typeof DD ? cD.createElement(DD, ED) : cD.createElement(eD, ED)
          }(vD, iD(iD({}, this.props), {}, {
            payload: WD
          })))
        }
      }]) && zD(aD.prototype, mD), kD && zD(aD, kD), Object.defineProperty(aD, "prototype", {
        writable: !1
      }), aD;
      var aD, mD, kD
    }(cD.PureComponent);
    UD(ZD, "displayName", "Tooltip"), UD(ZD, "defaultProps", {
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
      isAnimationActive: !XD.e.isSsr,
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
  9772: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => sD
    });
    var cD = aD(70),
      mD = aD(8868),
      kD = aD(9258),
      TD = ["children", "className"];

    function vD() {
      return vD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, vD.apply(this, arguments)
    }

    function nD(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, cD)) {
            if (ED.indexOf(cD) >= 0) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }
    var sD = cD.forwardRef((function(DD, ED) {
      var aD = DD.children,
        sD = DD.className,
        ID = nD(DD, TD),
        uD = (0, mD.d)("recharts-layer", sD);
      return cD.createElement("g", vD({
        className: uD
      }, (0, kD.e)(ID, !0), {
        ref: ED
      }), aD)
    }))
  },
  9767: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => sD
    });
    var cD = aD(70),
      mD = aD(8868),
      kD = aD(9258),
      TD = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function vD() {
      return vD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, vD.apply(this, arguments)
    }

    function nD(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, cD)) {
            if (ED.indexOf(cD) >= 0) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }

    function sD(DD) {
      var ED = DD.children,
        aD = DD.width,
        sD = DD.height,
        ID = DD.viewBox,
        uD = DD.className,
        yD = DD.style,
        SD = DD.title,
        CD = DD.desc,
        FD = nD(DD, TD),
        jD = ID || {
          width: aD,
          height: sD,
          x: 0,
          y: 0
        },
        VD = (0, mD.d)("recharts-surface", uD);
      return cD.createElement("svg", vD({}, (0, kD.e)(FD, !0, "svg"), {
        className: VD,
        width: aD,
        height: sD,
        style: yD,
        viewBox: "".concat(jD.x, " ").concat(jD.y, " ").concat(jD.width, " ").concat(jD.height)
      }), cD.createElement("title", null, SD), cD.createElement("desc", null, CD), ED)
    }
  },
  10146: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => bD,
      i: () => MD,
      l: () => KD,
      o: () => tD,
      p: () => WD,
      r: () => GD,
      t: () => ND,
      w: () => wD,
      y: () => PD,
      B: () => AD
    });
    var cD = aD(70),
      mD = aD(9763),
      kD = aD(10154),
      TD = aD.n(kD),
      vD = aD(10067),
      nD = aD.n(vD),
      sD = aD(9039),
      ID = aD.n(sD)()((function(DD) {
        return {
          x: DD.left,
          y: DD.top,
          width: DD.width,
          height: DD.height
        }
      }), (function(DD) {
        return ["l", DD.left, "t", DD.top, "w", DD.width, "h", DD.height].join("")
      })),
      uD = aD(8966);
    var yD = (0, cD.createContext)(void 0),
      SD = (0, cD.createContext)(void 0),
      CD = (0, cD.createContext)(void 0),
      FD = (0, cD.createContext)({}),
      jD = (0, cD.createContext)(void 0),
      VD = (0, cD.createContext)(0),
      eD = (0, cD.createContext)(0),
      bD = function(DD) {
        var ED = DD.state,
          aD = ED.xAxisMap,
          mD = ED.yAxisMap,
          kD = ED.offset,
          TD = DD.clipPathId,
          vD = DD.children,
          nD = DD.width,
          sD = DD.height,
          uD = ID(kD);
        return cD.createElement(yD.Provider, {
          value: aD
        }, cD.createElement(SD.Provider, {
          value: mD
        }, cD.createElement(FD.Provider, {
          value: kD
        }, cD.createElement(CD.Provider, {
          value: uD
        }, cD.createElement(jD.Provider, {
          value: TD
        }, cD.createElement(VD.Provider, {
          value: sD
        }, cD.createElement(eD.Provider, {
          value: nD
        }, vD)))))))
      },
      WD = function() {
        return (0, cD.useContext)(jD)
      };
    var wD = function(DD) {
        var ED = (0, cD.useContext)(yD);
        null == ED && (0, mD.d)(!1);
        var aD = ED[DD];
        return null == aD && (0, mD.d)(!1), aD
      },
      MD = function() {
        var DD = (0, cD.useContext)(yD);
        return (0, uD.j)(DD)
      },
      AD = function() {
        var DD = (0, cD.useContext)(SD);
        return TD()(DD, (function(DD) {
          return nD()(DD.domain, Number.isFinite)
        })) || (0, uD.j)(DD)
      },
      PD = function(DD) {
        var ED = (0, cD.useContext)(SD);
        null == ED && (0, mD.d)(!1);
        var aD = ED[DD];
        return null == aD && (0, mD.d)(!1), aD
      },
      ND = function() {
        return (0, cD.useContext)(CD)
      },
      GD = function() {
        return (0, cD.useContext)(FD)
      },
      tD = function() {
        return (0, cD.useContext)(eD)
      },
      KD = function() {
        return (0, cD.useContext)(VD)
      }
  },
  10180: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => gD
    });
    var cD = aD(70);

    function mD() {}

    function kD(DD, ED, aD) {
      DD._context.bezierCurveTo((2 * DD._x0 + DD._x1) / 3, (2 * DD._y0 + DD._y1) / 3, (DD._x0 + 2 * DD._x1) / 3, (DD._y0 + 2 * DD._y1) / 3, (DD._x0 + 4 * DD._x1 + ED) / 6, (DD._y0 + 4 * DD._y1 + aD) / 6)
    }

    function TD(DD) {
      this._context = DD
    }

    function vD(DD) {
      this._context = DD
    }

    function nD(DD) {
      this._context = DD
    }
    TD.prototype = {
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
            kD(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(DD, ED) {
        switch (DD = +DD, ED = +ED, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(DD, ED) : this._context.moveTo(DD, ED);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            kD(this, DD, ED)
        }
        this._x0 = this._x1, this._x1 = DD, this._y0 = this._y1, this._y1 = ED
      }
    }, vD.prototype = {
      areaStart: mD,
      areaEnd: mD,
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
      point: function(DD, ED) {
        switch (DD = +DD, ED = +ED, this._point) {
          case 0:
            this._point = 1, this._x2 = DD, this._y2 = ED;
            break;
          case 1:
            this._point = 2, this._x3 = DD, this._y3 = ED;
            break;
          case 2:
            this._point = 3, this._x4 = DD, this._y4 = ED, this._context.moveTo((this._x0 + 4 * this._x1 + DD) / 6, (this._y0 + 4 * this._y1 + ED) / 6);
            break;
          default:
            kD(this, DD, ED)
        }
        this._x0 = this._x1, this._x1 = DD, this._y0 = this._y1, this._y1 = ED
      }
    }, nD.prototype = {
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
      point: function(DD, ED) {
        switch (DD = +DD, ED = +ED, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var aD = (this._x0 + 4 * this._x1 + DD) / 6,
              cD = (this._y0 + 4 * this._y1 + ED) / 6;
            this._line ? this._context.lineTo(aD, cD) : this._context.moveTo(aD, cD);
            break;
          case 3:
            this._point = 4;
          default:
            kD(this, DD, ED)
        }
        this._x0 = this._x1, this._x1 = DD, this._y0 = this._y1, this._y1 = ED
      }
    };
    class sD {
      constructor(DD, ED) {
        this._context = DD, this._x = ED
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
      point(DD, ED) {
        switch (DD = +DD, ED = +ED, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(DD, ED) : this._context.moveTo(DD, ED);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + DD) / 2, this._y0, this._x0, ED, DD, ED) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + ED) / 2, DD, this._y0, DD, ED)
        }
        this._x0 = DD, this._y0 = ED
      }
    }

    function ID(DD) {
      this._context = DD
    }

    function uD(DD) {
      this._context = DD
    }

    function yD(DD) {
      return new uD(DD)
    }

    function SD(DD) {
      return DD < 0 ? -1 : 1
    }

    function CD(DD, ED, aD) {
      var cD = DD._x1 - DD._x0,
        mD = ED - DD._x1,
        kD = (DD._y1 - DD._y0) / (cD || mD < 0 && -0),
        TD = (aD - DD._y1) / (mD || cD < 0 && -0),
        vD = (kD * mD + TD * cD) / (cD + mD);
      return (SD(kD) + SD(TD)) * Math.min(Math.abs(kD), Math.abs(TD), .5 * Math.abs(vD)) || 0
    }

    function FD(DD, ED) {
      var aD = DD._x1 - DD._x0;
      return aD ? (3 * (DD._y1 - DD._y0) / aD - ED) / 2 : ED
    }

    function jD(DD, ED, aD) {
      var cD = DD._x0,
        mD = DD._y0,
        kD = DD._x1,
        TD = DD._y1,
        vD = (kD - cD) / 3;
      DD._context.bezierCurveTo(cD + vD, mD + vD * ED, kD - vD, TD - vD * aD, kD, TD)
    }

    function VD(DD) {
      this._context = DD
    }

    function eD(DD) {
      this._context = new bD(DD)
    }

    function bD(DD) {
      this._context = DD
    }

    function WD(DD) {
      this._context = DD
    }

    function wD(DD) {
      var ED, aD, cD = DD.length - 1,
        mD = new Array(cD),
        kD = new Array(cD),
        TD = new Array(cD);
      for (mD[0] = 0, kD[0] = 2, TD[0] = DD[0] + 2 * DD[1], ED = 1; ED < cD - 1; ++ED) mD[ED] = 1, kD[ED] = 4, TD[ED] = 4 * DD[ED] + 2 * DD[ED + 1];
      for (mD[cD - 1] = 2, kD[cD - 1] = 7, TD[cD - 1] = 8 * DD[cD - 1] + DD[cD], ED = 1; ED < cD; ++ED) aD = mD[ED] / kD[ED - 1], kD[ED] -= aD, TD[ED] -= aD * TD[ED - 1];
      for (mD[cD - 1] = TD[cD - 1] / kD[cD - 1], ED = cD - 2; ED >= 0; --ED) mD[ED] = (TD[ED] - mD[ED + 1]) / kD[ED];
      for (kD[cD - 1] = (DD[cD] + mD[cD - 1]) / 2, ED = 0; ED < cD - 1; ++ED) kD[ED] = 2 * DD[ED + 1] - mD[ED + 1];
      return [mD, kD]
    }

    function MD(DD, ED) {
      this._context = DD, this._t = ED
    }
    ID.prototype = {
      areaStart: mD,
      areaEnd: mD,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(DD, ED) {
        DD = +DD, ED = +ED, this._point ? this._context.lineTo(DD, ED) : (this._point = 1, this._context.moveTo(DD, ED))
      }
    }, uD.prototype = {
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
      point: function(DD, ED) {
        switch (DD = +DD, ED = +ED, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(DD, ED) : this._context.moveTo(DD, ED);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(DD, ED)
        }
      }
    }, VD.prototype = {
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
            jD(this, this._t0, FD(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(DD, ED) {
        var aD = NaN;
        if (ED = +ED, (DD = +DD) !== this._x1 || ED !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(DD, ED) : this._context.moveTo(DD, ED);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, jD(this, FD(this, aD = CD(this, DD, ED)), aD);
              break;
            default:
              jD(this, this._t0, aD = CD(this, DD, ED))
          }
          this._x0 = this._x1, this._x1 = DD, this._y0 = this._y1, this._y1 = ED, this._t0 = aD
        }
      }
    }, (eD.prototype = Object.create(VD.prototype)).point = function(DD, ED) {
      VD.prototype.point.call(this, ED, DD)
    }, bD.prototype = {
      moveTo: function(DD, ED) {
        this._context.moveTo(ED, DD)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(DD, ED) {
        this._context.lineTo(ED, DD)
      },
      bezierCurveTo: function(DD, ED, aD, cD, mD, kD) {
        this._context.bezierCurveTo(ED, DD, cD, aD, kD, mD)
      }
    }, WD.prototype = {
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
        var DD = this._x,
          ED = this._y,
          aD = DD.length;
        if (aD)
          if (this._line ? this._context.lineTo(DD[0], ED[0]) : this._context.moveTo(DD[0], ED[0]), 2 === aD) this._context.lineTo(DD[1], ED[1]);
          else
            for (var cD = wD(DD), mD = wD(ED), kD = 0, TD = 1; TD < aD; ++kD, ++TD) this._context.bezierCurveTo(cD[0][kD], mD[0][kD], cD[1][kD], mD[1][kD], DD[TD], ED[TD]);
        (this._line || 0 !== this._line && 1 === aD) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(DD, ED) {
        this._x.push(+DD), this._y.push(+ED)
      }
    }, MD.prototype = {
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
      point: function(DD, ED) {
        switch (DD = +DD, ED = +ED, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(DD, ED) : this._context.moveTo(DD, ED);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, ED), this._context.lineTo(DD, ED);
            else {
              var aD = this._x * (1 - this._t) + DD * this._t;
              this._context.lineTo(aD, this._y), this._context.lineTo(aD, ED)
            }
        }
        this._x = DD, this._y = ED
      }
    };
    var AD = aD(10025),
      PD = aD(9898),
      ND = aD(9902);

    function GD(DD) {
      return DD[0]
    }

    function tD(DD) {
      return DD[1]
    }

    function KD(DD, ED) {
      var aD = (0, PD.e)(!0),
        cD = null,
        mD = yD,
        kD = null,
        TD = (0, ND.b)(vD);

      function vD(vD) {
        var nD, sD, ID, uD = (vD = (0, AD.b)(vD)).length,
          yD = !1;
        for (null == cD && (kD = mD(ID = TD())), nD = 0; nD <= uD; ++nD) !(nD < uD && aD(sD = vD[nD], nD, vD)) === yD && ((yD = !yD) ? kD.lineStart() : kD.lineEnd()), yD && kD.point(+DD(sD, nD, vD), +ED(sD, nD, vD));
        if (ID) return kD = null, ID + "" || null
      }
      return DD = "function" === typeof DD ? DD : void 0 === DD ? GD : (0, PD.e)(DD), ED = "function" === typeof ED ? ED : void 0 === ED ? tD : (0, PD.e)(ED), vD.x = function(ED) {
        return arguments.length ? (DD = "function" === typeof ED ? ED : (0, PD.e)(+ED), vD) : DD
      }, vD.y = function(DD) {
        return arguments.length ? (ED = "function" === typeof DD ? DD : (0, PD.e)(+DD), vD) : ED
      }, vD.defined = function(DD) {
        return arguments.length ? (aD = "function" === typeof DD ? DD : (0, PD.e)(!!DD), vD) : aD
      }, vD.curve = function(DD) {
        return arguments.length ? (mD = DD, null != cD && (kD = mD(cD)), vD) : mD
      }, vD.context = function(DD) {
        return arguments.length ? (null == DD ? cD = kD = null : kD = mD(cD = DD), vD) : cD
      }, vD
    }

    function HD(DD, ED, aD) {
      var cD = null,
        mD = (0, PD.e)(!0),
        kD = null,
        TD = yD,
        vD = null,
        nD = (0, ND.b)(sD);

      function sD(sD) {
        var ID, uD, yD, SD, CD, FD = (sD = (0, AD.b)(sD)).length,
          jD = !1,
          VD = new Array(FD),
          eD = new Array(FD);
        for (null == kD && (vD = TD(CD = nD())), ID = 0; ID <= FD; ++ID) {
          if (!(ID < FD && mD(SD = sD[ID], ID, sD)) === jD)
            if (jD = !jD) uD = ID, vD.areaStart(), vD.lineStart();
            else {
              for (vD.lineEnd(), vD.lineStart(), yD = ID - 1; yD >= uD; --yD) vD.point(VD[yD], eD[yD]);
              vD.lineEnd(), vD.areaEnd()
            } jD && (VD[ID] = +DD(SD, ID, sD), eD[ID] = +ED(SD, ID, sD), vD.point(cD ? +cD(SD, ID, sD) : VD[ID], aD ? +aD(SD, ID, sD) : eD[ID]))
        }
        if (CD) return vD = null, CD + "" || null
      }

      function ID() {
        return KD().defined(mD).curve(TD).context(kD)
      }
      return DD = "function" === typeof DD ? DD : void 0 === DD ? GD : (0, PD.e)(+DD), ED = "function" === typeof ED ? ED : void 0 === ED ? (0, PD.e)(0) : (0, PD.e)(+ED), aD = "function" === typeof aD ? aD : void 0 === aD ? tD : (0, PD.e)(+aD), sD.x = function(ED) {
        return arguments.length ? (DD = "function" === typeof ED ? ED : (0, PD.e)(+ED), cD = null, sD) : DD
      }, sD.x0 = function(ED) {
        return arguments.length ? (DD = "function" === typeof ED ? ED : (0, PD.e)(+ED), sD) : DD
      }, sD.x1 = function(DD) {
        return arguments.length ? (cD = null == DD ? null : "function" === typeof DD ? DD : (0, PD.e)(+DD), sD) : cD
      }, sD.y = function(DD) {
        return arguments.length ? (ED = "function" === typeof DD ? DD : (0, PD.e)(+DD), aD = null, sD) : ED
      }, sD.y0 = function(DD) {
        return arguments.length ? (ED = "function" === typeof DD ? DD : (0, PD.e)(+DD), sD) : ED
      }, sD.y1 = function(DD) {
        return arguments.length ? (aD = null == DD ? null : "function" === typeof DD ? DD : (0, PD.e)(+DD), sD) : aD
      }, sD.lineX0 = sD.lineY0 = function() {
        return ID().x(DD).y(ED)
      }, sD.lineY1 = function() {
        return ID().x(DD).y(aD)
      }, sD.lineX1 = function() {
        return ID().x(cD).y(ED)
      }, sD.defined = function(DD) {
        return arguments.length ? (mD = "function" === typeof DD ? DD : (0, PD.e)(!!DD), sD) : mD
      }, sD.curve = function(DD) {
        return arguments.length ? (TD = DD, null != kD && (vD = TD(kD)), sD) : TD
      }, sD.context = function(DD) {
        return arguments.length ? (null == DD ? kD = vD = null : vD = TD(kD = DD), sD) : kD
      }, sD
    }
    var QD = aD(9844),
      rD = aD.n(QD),
      qD = aD(9091),
      BD = aD.n(qD),
      JD = aD(8868),
      RD = aD(9278),
      XD = aD(9258),
      oD = aD(8966);

    function LD(DD) {
      return LD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, LD(DD)
    }

    function xD() {
      return xD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, xD.apply(this, arguments)
    }

    function iD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function zD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? iD(Object(aD), !0).forEach((function(ED) {
          fD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : iD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function fD(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != LD(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != LD(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == LD(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }
    var lD = {
        curveBasisClosed: function(DD) {
          return new vD(DD)
        },
        curveBasisOpen: function(DD) {
          return new nD(DD)
        },
        curveBasis: function(DD) {
          return new TD(DD)
        },
        curveBumpX: function(DD) {
          return new sD(DD, !0)
        },
        curveBumpY: function(DD) {
          return new sD(DD, !1)
        },
        curveLinearClosed: function(DD) {
          return new ID(DD)
        },
        curveLinear: yD,
        curveMonotoneX: function(DD) {
          return new VD(DD)
        },
        curveMonotoneY: function(DD) {
          return new eD(DD)
        },
        curveNatural: function(DD) {
          return new WD(DD)
        },
        curveStep: function(DD) {
          return new MD(DD, .5)
        },
        curveStepAfter: function(DD) {
          return new MD(DD, 1)
        },
        curveStepBefore: function(DD) {
          return new MD(DD, 0)
        }
      },
      hD = function(DD) {
        return DD.x === +DD.x && DD.y === +DD.y
      },
      YD = function(DD) {
        return DD.x
      },
      UD = function(DD) {
        return DD.y
      },
      pD = function(DD) {
        var ED, aD = DD.type,
          cD = void 0 === aD ? "linear" : aD,
          mD = DD.points,
          kD = void 0 === mD ? [] : mD,
          TD = DD.baseLine,
          vD = DD.layout,
          nD = DD.connectNulls,
          sD = void 0 !== nD && nD,
          ID = function(DD, ED) {
            if (BD()(DD)) return DD;
            var aD = "curve".concat(rD()(DD));
            return "curveMonotone" !== aD && "curveBump" !== aD || !ED ? lD[aD] || yD : lD["".concat(aD).concat("vertical" === ED ? "Y" : "X")]
          }(cD, vD),
          uD = sD ? kD.filter((function(DD) {
            return hD(DD)
          })) : kD;
        if (Array.isArray(TD)) {
          var SD = sD ? TD.filter((function(DD) {
              return hD(DD)
            })) : TD,
            CD = uD.map((function(DD, ED) {
              return zD(zD({}, DD), {}, {
                base: SD[ED]
              })
            }));
          return (ED = "vertical" === vD ? HD().y(UD).x1(YD).x0((function(DD) {
            return DD.base.x
          })) : HD().x(YD).y1(UD).y0((function(DD) {
            return DD.base.y
          }))).defined(hD).curve(ID), ED(CD)
        }
        return (ED = "vertical" === vD && (0, oD.E)(TD) ? HD().y(UD).x1(YD).x0(TD) : (0, oD.E)(TD) ? HD().x(YD).y1(UD).y0(TD) : KD().x(YD).y(UD)).defined(hD).curve(ID), ED(uD)
      },
      gD = function(DD) {
        var ED = DD.className,
          aD = DD.points,
          mD = DD.path,
          kD = DD.pathRef;
        if ((!aD || !aD.length) && !mD) return null;
        var TD = aD && aD.length ? pD(DD) : mD;
        return cD.createElement("path", xD({}, (0, XD.e)(DD, !1), (0, RD.l)(DD), {
          className: (0, JD.d)("recharts-curve", ED),
          d: TD,
          ref: kD
        }))
      }
  },
  9906: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD
    });
    var cD = aD(70),
      mD = aD(8868),
      kD = aD(9278),
      TD = aD(9258);

    function vD() {
      return vD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, vD.apply(this, arguments)
    }
    var nD = function(DD) {
      var ED = DD.cx,
        aD = DD.cy,
        nD = DD.r,
        sD = DD.className,
        ID = (0, mD.d)("recharts-dot", sD);
      return ED === +ED && aD === +aD && nD === +nD ? cD.createElement("circle", vD({}, (0, TD.e)(DD, !1), (0, kD.l)(DD), {
        className: ID,
        cx: ED,
        cy: aD,
        r: nD
      })) : null
    }
  },
  9914: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => VD,
      d: () => FD
    });
    var cD = aD(70),
      mD = aD(8868),
      kD = aD(9922),
      TD = aD(9258);

    function vD(DD) {
      return vD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, vD(DD)
    }

    function nD() {
      return nD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, nD.apply(this, arguments)
    }

    function sD(DD, ED) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, ED) {
        var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != aD) {
          var cD, mD, kD, TD, vD = [],
            nD = !0,
            sD = !1;
          try {
            if (kD = (aD = aD.call(DD)).next, 0 === ED) {
              if (Object(aD) !== aD) return;
              nD = !1
            } else
              for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
          } catch (DD) {
            sD = !0, mD = DD
          } finally {
            try {
              if (!nD && null != aD.return && (TD = aD.return(), Object(TD) !== TD)) return
            } finally {
              if (sD) throw mD
            }
          }
          return vD
        }
      }(DD, ED) || function(DD, ED) {
        if (!DD) return;
        if ("string" === typeof DD) return ID(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === aD && DD.constructor && (aD = DD.constructor.name);
        if ("Map" === aD || "Set" === aD) return Array.from(DD);
        if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return ID(DD, ED)
      }(DD, ED) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ID(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }

    function uD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function yD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? uD(Object(aD), !0).forEach((function(ED) {
          SD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : uD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function SD(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != vD(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != vD(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == vD(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }
    var CD = function(DD, ED, aD, cD, mD) {
        var kD, TD = Math.min(Math.abs(aD) / 2, Math.abs(cD) / 2),
          vD = cD >= 0 ? 1 : -1,
          nD = aD >= 0 ? 1 : -1,
          sD = cD >= 0 && aD >= 0 || cD < 0 && aD < 0 ? 1 : 0;
        if (TD > 0 && mD instanceof Array) {
          for (var ID = [0, 0, 0, 0], uD = 0; uD < 4; uD++) ID[uD] = mD[uD] > TD ? TD : mD[uD];
          kD = "M".concat(DD, ",").concat(ED + vD * ID[0]), ID[0] > 0 && (kD += "A ".concat(ID[0], ",").concat(ID[0], ",0,0,").concat(sD, ",").concat(DD + nD * ID[0], ",").concat(ED)), kD += "L ".concat(DD + aD - nD * ID[1], ",").concat(ED), ID[1] > 0 && (kD += "A ".concat(ID[1], ",").concat(ID[1], ",0,0,").concat(sD, ",\n        ").concat(DD + aD, ",").concat(ED + vD * ID[1])), kD += "L ".concat(DD + aD, ",").concat(ED + cD - vD * ID[2]), ID[2] > 0 && (kD += "A ".concat(ID[2], ",").concat(ID[2], ",0,0,").concat(sD, ",\n        ").concat(DD + aD - nD * ID[2], ",").concat(ED + cD)), kD += "L ".concat(DD + nD * ID[3], ",").concat(ED + cD), ID[3] > 0 && (kD += "A ".concat(ID[3], ",").concat(ID[3], ",0,0,").concat(sD, ",\n        ").concat(DD, ",").concat(ED + cD - vD * ID[3])), kD += "Z"
        } else if (TD > 0 && mD === +mD && mD > 0) {
          var yD = Math.min(TD, mD);
          kD = "M ".concat(DD, ",").concat(ED + vD * yD, "\n            A ").concat(yD, ",").concat(yD, ",0,0,").concat(sD, ",").concat(DD + nD * yD, ",").concat(ED, "\n            L ").concat(DD + aD - nD * yD, ",").concat(ED, "\n            A ").concat(yD, ",").concat(yD, ",0,0,").concat(sD, ",").concat(DD + aD, ",").concat(ED + vD * yD, "\n            L ").concat(DD + aD, ",").concat(ED + cD - vD * yD, "\n            A ").concat(yD, ",").concat(yD, ",0,0,").concat(sD, ",").concat(DD + aD - nD * yD, ",").concat(ED + cD, "\n            L ").concat(DD + nD * yD, ",").concat(ED + cD, "\n            A ").concat(yD, ",").concat(yD, ",0,0,").concat(sD, ",").concat(DD, ",").concat(ED + cD - vD * yD, " Z")
        } else kD = "M ".concat(DD, ",").concat(ED, " h ").concat(aD, " v ").concat(cD, " h ").concat(-aD, " Z");
        return kD
      },
      FD = function(DD, ED) {
        if (!DD || !ED) return !1;
        var aD = DD.x,
          cD = DD.y,
          mD = ED.x,
          kD = ED.y,
          TD = ED.width,
          vD = ED.height;
        if (Math.abs(TD) > 0 && Math.abs(vD) > 0) {
          var nD = Math.min(mD, mD + TD),
            sD = Math.max(mD, mD + TD),
            ID = Math.min(kD, kD + vD),
            uD = Math.max(kD, kD + vD);
          return aD >= nD && aD <= sD && cD >= ID && cD <= uD
        }
        return !1
      },
      jD = {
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
      VD = function(DD) {
        var ED = yD(yD({}, jD), DD),
          aD = (0, cD.useRef)(),
          vD = sD((0, cD.useState)(-1), 2),
          ID = vD[0],
          uD = vD[1];
        (0, cD.useEffect)((function() {
          if (aD.current && aD.current.getTotalLength) try {
            var DD = aD.current.getTotalLength();
            DD && uD(DD)
          } catch (ED) {}
        }), []);
        var SD = ED.x,
          FD = ED.y,
          VD = ED.width,
          eD = ED.height,
          bD = ED.radius,
          WD = ED.className,
          wD = ED.animationEasing,
          MD = ED.animationDuration,
          AD = ED.animationBegin,
          PD = ED.isAnimationActive,
          ND = ED.isUpdateAnimationActive;
        if (SD !== +SD || FD !== +FD || VD !== +VD || eD !== +eD || 0 === VD || 0 === eD) return null;
        var GD = (0, mD.d)("recharts-rectangle", WD);
        return ND ? cD.createElement(kD.b, {
          canBegin: ID > 0,
          from: {
            width: VD,
            height: eD,
            x: SD,
            y: FD
          },
          to: {
            width: VD,
            height: eD,
            x: SD,
            y: FD
          },
          duration: MD,
          animationEasing: wD,
          isActive: ND
        }, (function(DD) {
          var mD = DD.width,
            vD = DD.height,
            sD = DD.x,
            uD = DD.y;
          return cD.createElement(kD.b, {
            canBegin: ID > 0,
            from: "0px ".concat(-1 === ID ? 1 : ID, "px"),
            to: "".concat(ID, "px 0px"),
            attributeName: "strokeDasharray",
            Fy: AD,
            duration: MD,
            isActive: PD,
            easing: wD
          }, cD.createElement("path", nD({}, (0, TD.e)(ED, !0), {
            className: GD,
            d: CD(sD, uD, mD, vD, bD),
            ref: aD
          })))
        })) : cD.createElement("path", nD({}, (0, TD.e)(ED, !0), {
          className: GD,
          d: CD(SD, FD, VD, eD, bD)
        }))
      }
  },
  10123: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => jD
    });
    var cD = aD(70),
      mD = aD(8868),
      kD = aD(9258),
      TD = aD(10037),
      vD = aD(8966);

    function nD(DD) {
      return nD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, nD(DD)
    }

    function sD() {
      return sD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, sD.apply(this, arguments)
    }

    function ID(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function uD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? ID(Object(aD), !0).forEach((function(ED) {
          yD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : ID(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function yD(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != nD(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != nD(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == nD(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }
    var SD = function(DD) {
        var ED = DD.cx,
          aD = DD.cy,
          cD = DD.radius,
          mD = DD.angle,
          kD = DD.sign,
          vD = DD.isExternal,
          nD = DD.cornerRadius,
          sD = DD.cornerIsExternal,
          ID = nD * (vD ? 1 : -1) + cD,
          uD = Math.asin(nD / ID) / TD.c,
          yD = sD ? mD : mD + kD * uD,
          SD = sD ? mD - kD * uD : mD;
        return {
          center: (0, TD.f)(ED, aD, ID, yD),
          circleTangency: (0, TD.f)(ED, aD, cD, yD),
          lineTangency: (0, TD.f)(ED, aD, ID * Math.cos(uD * TD.c), SD),
          my: uD
        }
      },
      CD = function(DD) {
        var ED = DD.cx,
          aD = DD.cy,
          cD = DD.innerRadius,
          mD = DD.outerRadius,
          kD = DD.startAngle,
          nD = function(DD, ED) {
            return (0, vD.L)(ED - DD) * Math.min(Math.abs(ED - DD), 359.999)
          }(kD, DD.endAngle),
          sD = kD + nD,
          ID = (0, TD.f)(ED, aD, mD, kD),
          uD = (0, TD.f)(ED, aD, mD, sD),
          yD = "M ".concat(ID.x, ",").concat(ID.y, "\n    A ").concat(mD, ",").concat(mD, ",0,\n    ").concat(+(Math.abs(nD) > 180), ",").concat(+(kD > sD), ",\n    ").concat(uD.x, ",").concat(uD.y, "\n  ");
        if (cD > 0) {
          var SD = (0, TD.f)(ED, aD, cD, kD),
            CD = (0, TD.f)(ED, aD, cD, sD);
          yD += "L ".concat(CD.x, ",").concat(CD.y, "\n            A ").concat(cD, ",").concat(cD, ",0,\n            ").concat(+(Math.abs(nD) > 180), ",").concat(+(kD <= sD), ",\n            ").concat(SD.x, ",").concat(SD.y, " Z")
        } else yD += "L ".concat(ED, ",").concat(aD, " Z");
        return yD
      },
      FD = {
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
      jD = function(DD) {
        var ED = uD(uD({}, FD), DD),
          aD = ED.cx,
          TD = ED.cy,
          nD = ED.innerRadius,
          ID = ED.outerRadius,
          yD = ED.cornerRadius,
          jD = ED.forceCornerRadius,
          VD = ED.cornerIsExternal,
          eD = ED.startAngle,
          bD = ED.endAngle,
          WD = ED.className;
        if (ID < nD || eD === bD) return null;
        var wD, MD = (0, mD.d)("recharts-sector", WD),
          AD = ID - nD,
          PD = (0, vD.r)(yD, AD, 0, !0);
        return wD = PD > 0 && Math.abs(eD - bD) < 360 ? function(DD) {
          var ED = DD.cx,
            aD = DD.cy,
            cD = DD.innerRadius,
            mD = DD.outerRadius,
            kD = DD.cornerRadius,
            TD = DD.forceCornerRadius,
            nD = DD.cornerIsExternal,
            sD = DD.startAngle,
            ID = DD.endAngle,
            uD = (0, vD.L)(ID - sD),
            yD = SD({
              cx: ED,
              cy: aD,
              radius: mD,
              angle: sD,
              sign: uD,
              cornerRadius: kD,
              cornerIsExternal: nD
            }),
            FD = yD.circleTangency,
            jD = yD.lineTangency,
            VD = yD.my,
            eD = SD({
              cx: ED,
              cy: aD,
              radius: mD,
              angle: ID,
              sign: -uD,
              cornerRadius: kD,
              cornerIsExternal: nD
            }),
            bD = eD.circleTangency,
            WD = eD.lineTangency,
            wD = eD.my,
            MD = nD ? Math.abs(sD - ID) : Math.abs(sD - ID) - VD - wD;
          if (MD < 0) return TD ? "M ".concat(jD.x, ",").concat(jD.y, "\n        a").concat(kD, ",").concat(kD, ",0,0,1,").concat(2 * kD, ",0\n        a").concat(kD, ",").concat(kD, ",0,0,1,").concat(2 * -kD, ",0\n      ") : CD({
            cx: ED,
            cy: aD,
            innerRadius: cD,
            outerRadius: mD,
            startAngle: sD,
            endAngle: ID
          });
          var AD = "M ".concat(jD.x, ",").concat(jD.y, "\n    A").concat(kD, ",").concat(kD, ",0,0,").concat(+(uD < 0), ",").concat(FD.x, ",").concat(FD.y, "\n    A").concat(mD, ",").concat(mD, ",0,").concat(+(MD > 180), ",").concat(+(uD < 0), ",").concat(bD.x, ",").concat(bD.y, "\n    A").concat(kD, ",").concat(kD, ",0,0,").concat(+(uD < 0), ",").concat(WD.x, ",").concat(WD.y, "\n  ");
          if (cD > 0) {
            var PD = SD({
                cx: ED,
                cy: aD,
                radius: cD,
                angle: sD,
                sign: uD,
                isExternal: !0,
                cornerRadius: kD,
                cornerIsExternal: nD
              }),
              ND = PD.circleTangency,
              GD = PD.lineTangency,
              tD = PD.my,
              KD = SD({
                cx: ED,
                cy: aD,
                radius: cD,
                angle: ID,
                sign: -uD,
                isExternal: !0,
                cornerRadius: kD,
                cornerIsExternal: nD
              }),
              HD = KD.circleTangency,
              QD = KD.lineTangency,
              rD = KD.my,
              qD = nD ? Math.abs(sD - ID) : Math.abs(sD - ID) - tD - rD;
            if (qD < 0 && 0 === kD) return "".concat(AD, "L").concat(ED, ",").concat(aD, "Z");
            AD += "L".concat(QD.x, ",").concat(QD.y, "\n      A").concat(kD, ",").concat(kD, ",0,0,").concat(+(uD < 0), ",").concat(HD.x, ",").concat(HD.y, "\n      A").concat(cD, ",").concat(cD, ",0,").concat(+(qD > 180), ",").concat(+(uD > 0), ",").concat(ND.x, ",").concat(ND.y, "\n      A").concat(kD, ",").concat(kD, ",0,0,").concat(+(uD < 0), ",").concat(GD.x, ",").concat(GD.y, "Z")
          } else AD += "L".concat(ED, ",").concat(aD, "Z");
          return AD
        }({
          cx: aD,
          cy: TD,
          innerRadius: nD,
          outerRadius: ID,
          cornerRadius: Math.min(PD, AD / 2),
          forceCornerRadius: jD,
          cornerIsExternal: VD,
          startAngle: eD,
          endAngle: bD
        }) : CD({
          cx: aD,
          cy: TD,
          innerRadius: nD,
          outerRadius: ID,
          startAngle: eD,
          endAngle: bD
        }), cD.createElement("path", sD({}, (0, kD.e)(ED, !0), {
          className: MD,
          d: wD,
          role: "img"
        }))
      }
  },
  9839: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => zD
    });
    var cD = aD(70),
      mD = aD(9844),
      kD = aD.n(mD);
    Math.abs, Math.atan2;
    const TD = Math.cos,
      vD = (Math.max, Math.min, Math.sin),
      nD = Math.sqrt,
      sD = Math.PI,
      ID = 2 * sD;
    const uD = {
        draw(DD, ED) {
          const aD = nD(ED / sD);
          DD.moveTo(aD, 0), DD.arc(0, 0, aD, 0, ID)
        }
      },
      yD = {
        draw(DD, ED) {
          const aD = nD(ED / 5) / 2;
          DD.moveTo(-3 * aD, -aD), DD.lineTo(-aD, -aD), DD.lineTo(-aD, -3 * aD), DD.lineTo(aD, -3 * aD), DD.lineTo(aD, -aD), DD.lineTo(3 * aD, -aD), DD.lineTo(3 * aD, aD), DD.lineTo(aD, aD), DD.lineTo(aD, 3 * aD), DD.lineTo(-aD, 3 * aD), DD.lineTo(-aD, aD), DD.lineTo(-3 * aD, aD), DD.closePath()
        }
      },
      SD = nD(1 / 3),
      CD = 2 * SD,
      FD = {
        draw(DD, ED) {
          const aD = nD(ED / CD),
            cD = aD * SD;
          DD.moveTo(0, -aD), DD.lineTo(cD, 0), DD.lineTo(0, aD), DD.lineTo(-cD, 0), DD.closePath()
        }
      },
      jD = {
        draw(DD, ED) {
          const aD = nD(ED),
            cD = -aD / 2;
          DD.rect(cD, cD, aD, aD)
        }
      },
      VD = vD(sD / 10) / vD(7 * sD / 10),
      eD = vD(ID / 10) * VD,
      bD = -TD(ID / 10) * VD,
      WD = {
        draw(DD, ED) {
          const aD = nD(.8908130915292852 * ED),
            cD = eD * aD,
            mD = bD * aD;
          DD.moveTo(0, -aD), DD.lineTo(cD, mD);
          for (let kD = 1; kD < 5; ++kD) {
            const ED = ID * kD / 5,
              nD = TD(ED),
              sD = vD(ED);
            DD.lineTo(sD * aD, -nD * aD), DD.lineTo(nD * cD - sD * mD, sD * cD + nD * mD)
          }
          DD.closePath()
        }
      },
      wD = nD(3),
      MD = {
        draw(DD, ED) {
          const aD = -nD(ED / (3 * wD));
          DD.moveTo(0, 2 * aD), DD.lineTo(-wD * aD, -aD), DD.lineTo(wD * aD, -aD), DD.closePath()
        }
      },
      AD = -.5,
      PD = nD(3) / 2,
      ND = 1 / nD(12),
      GD = 3 * (ND / 2 + 1),
      tD = {
        draw(DD, ED) {
          const aD = nD(ED / GD),
            cD = aD / 2,
            mD = aD * ND,
            kD = cD,
            TD = aD * ND + aD,
            vD = -kD,
            sD = TD;
          DD.moveTo(cD, mD), DD.lineTo(kD, TD), DD.lineTo(vD, sD), DD.lineTo(AD * cD - PD * mD, PD * cD + AD * mD), DD.lineTo(AD * kD - PD * TD, PD * kD + AD * TD), DD.lineTo(AD * vD - PD * sD, PD * vD + AD * sD), DD.lineTo(AD * cD + PD * mD, AD * mD - PD * cD), DD.lineTo(AD * kD + PD * TD, AD * TD - PD * kD), DD.lineTo(AD * vD + PD * sD, AD * sD - PD * vD), DD.closePath()
        }
      };
    var KD = aD(9898),
      HD = aD(9902);
    nD(3), nD(3);
    var QD = aD(8868),
      rD = aD(9258);

    function qD(DD) {
      return qD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, qD(DD)
    }
    var BD = ["type", "size", "sizeType"];

    function JD() {
      return JD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, JD.apply(this, arguments)
    }

    function RD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function XD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? RD(Object(aD), !0).forEach((function(ED) {
          oD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : RD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function oD(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != qD(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != qD(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == qD(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function LD(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, cD)) {
            if (ED.indexOf(cD) >= 0) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }
    var xD = {
        symbolCircle: uD,
        symbolCross: yD,
        symbolDiamond: FD,
        symbolSquare: jD,
        symbolStar: WD,
        symbolTriangle: MD,
        symbolWye: tD
      },
      iD = Math.PI / 180,
      zD = function(DD) {
        var ED = DD.type,
          aD = void 0 === ED ? "circle" : ED,
          mD = DD.size,
          TD = void 0 === mD ? 64 : mD,
          vD = DD.sizeType,
          nD = void 0 === vD ? "area" : vD,
          sD = XD(XD({}, LD(DD, BD)), {}, {
            type: aD,
            size: TD,
            sizeType: nD
          }),
          ID = sD.className,
          yD = sD.cx,
          SD = sD.cy,
          CD = (0, rD.e)(sD, !0);
        return yD === +yD && SD === +SD && TD === +TD ? cD.createElement("path", JD({}, CD, {
          className: (0, QD.d)("recharts-symbols", ID),
          transform: "translate(".concat(yD, ", ").concat(SD, ")"),
          d: function() {
            var DD = function(DD) {
                var ED = "symbol".concat(kD()(DD));
                return xD[ED] || uD
              }(aD),
              ED = function(DD, ED) {
                let aD = null,
                  cD = (0, HD.b)(mD);

                function mD() {
                  let mD;
                  if (aD || (aD = mD = cD()), DD.apply(this, arguments).draw(aD, +ED.apply(this, arguments)), mD) return aD = null, mD + "" || null
                }
                return DD = "function" === typeof DD ? DD : (0, KD.e)(DD || uD), ED = "function" === typeof ED ? ED : (0, KD.e)(void 0 === ED ? 64 : +ED), mD.type = function(ED) {
                  return arguments.length ? (DD = "function" === typeof ED ? ED : (0, KD.e)(ED), mD) : DD
                }, mD.size = function(DD) {
                  return arguments.length ? (ED = "function" === typeof DD ? DD : (0, KD.e)(+DD), mD) : ED
                }, mD.context = function(DD) {
                  return arguments.length ? (aD = null == DD ? null : DD, mD) : aD
                }, mD
              }().type(DD).size(function(DD, ED, aD) {
                if ("area" === ED) return DD;
                switch (aD) {
                  case "cross":
                    return 5 * DD * DD / 9;
                  case "diamond":
                    return .5 * DD * DD / Math.sqrt(3);
                  case "square":
                    return DD * DD;
                  case "star":
                    var cD = 18 * iD;
                    return 1.25 * DD * DD * (Math.tan(cD) - Math.tan(2 * cD) * Math.pow(Math.tan(cD), 2));
                  case "triangle":
                    return Math.sqrt(3) * DD * DD / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * DD * DD / 8;
                  default:
                    return Math.PI * DD * DD / 4
                }
              }(TD, nD, aD));
            return ED()
          }()
        })) : null
      };
    zD.registerSymbol = function(DD, ED) {
      xD["symbol".concat(kD()(DD))] = ED
    }
  },
  10101: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => oD,
      g: () => hD,
      h: () => LD,
      l: () => xD,
      o: () => iD
    });
    var cD = aD(70),
      mD = aD(9091),
      kD = aD.n(mD),
      TD = aD(10110),
      vD = aD.n(TD),
      nD = aD(10115),
      sD = aD.n(nD),
      ID = aD(10003),
      uD = aD.n(ID),
      yD = aD(9914),
      SD = aD(8868),
      CD = aD(9922),
      FD = aD(9258);

    function jD(DD) {
      return jD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, jD(DD)
    }

    function VD() {
      return VD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var ED = 1; ED < arguments.length; ED++) {
          var aD = arguments[ED];
          for (var cD in aD) Object.prototype.hasOwnProperty.call(aD, cD) && (DD[cD] = aD[cD])
        }
        return DD
      }, VD.apply(this, arguments)
    }

    function eD(DD, ED) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, ED) {
        var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != aD) {
          var cD, mD, kD, TD, vD = [],
            nD = !0,
            sD = !1;
          try {
            if (kD = (aD = aD.call(DD)).next, 0 === ED) {
              if (Object(aD) !== aD) return;
              nD = !1
            } else
              for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
          } catch (DD) {
            sD = !0, mD = DD
          } finally {
            try {
              if (!nD && null != aD.return && (TD = aD.return(), Object(TD) !== TD)) return
            } finally {
              if (sD) throw mD
            }
          }
          return vD
        }
      }(DD, ED) || function(DD, ED) {
        if (!DD) return;
        if ("string" === typeof DD) return bD(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === aD && DD.constructor && (aD = DD.constructor.name);
        if ("Map" === aD || "Set" === aD) return Array.from(DD);
        if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return bD(DD, ED)
      }(DD, ED) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function bD(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }

    function WD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function wD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? WD(Object(aD), !0).forEach((function(ED) {
          MD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : WD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function MD(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != jD(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != jD(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == jD(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }
    var AD = function(DD, ED, aD, cD, mD) {
        var kD, TD = aD - cD;
        return kD = "M ".concat(DD, ",").concat(ED), kD += "L ".concat(DD + aD, ",").concat(ED), kD += "L ".concat(DD + aD - TD / 2, ",").concat(ED + mD), kD += "L ".concat(DD + aD - TD / 2 - cD, ",").concat(ED + mD), kD += "L ".concat(DD, ",").concat(ED, " Z")
      },
      PD = {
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
      ND = function(DD) {
        var ED = wD(wD({}, PD), DD),
          aD = (0, cD.useRef)(),
          mD = eD((0, cD.useState)(-1), 2),
          kD = mD[0],
          TD = mD[1];
        (0, cD.useEffect)((function() {
          if (aD.current && aD.current.getTotalLength) try {
            var DD = aD.current.getTotalLength();
            DD && TD(DD)
          } catch (ED) {}
        }), []);
        var vD = ED.x,
          nD = ED.y,
          sD = ED.upperWidth,
          ID = ED.lowerWidth,
          uD = ED.height,
          yD = ED.className,
          jD = ED.animationEasing,
          bD = ED.animationDuration,
          WD = ED.animationBegin,
          MD = ED.isUpdateAnimationActive;
        if (vD !== +vD || nD !== +nD || sD !== +sD || ID !== +ID || uD !== +uD || 0 === sD && 0 === ID || 0 === uD) return null;
        var ND = (0, SD.d)("recharts-trapezoid", yD);
        return MD ? cD.createElement(CD.b, {
          canBegin: kD > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: uD,
            x: vD,
            y: nD
          },
          to: {
            upperWidth: sD,
            lowerWidth: ID,
            height: uD,
            x: vD,
            y: nD
          },
          duration: bD,
          animationEasing: jD,
          isActive: MD
        }, (function(DD) {
          var mD = DD.upperWidth,
            TD = DD.lowerWidth,
            vD = DD.height,
            nD = DD.x,
            sD = DD.y;
          return cD.createElement(CD.b, {
            canBegin: kD > 0,
            from: "0px ".concat(-1 === kD ? 1 : kD, "px"),
            to: "".concat(kD, "px 0px"),
            attributeName: "strokeDasharray",
            Fy: WD,
            duration: bD,
            easing: jD
          }, cD.createElement("path", VD({}, (0, FD.e)(ED, !0), {
            className: ND,
            d: AD(nD, sD, mD, TD, vD),
            ref: aD
          })))
        })) : cD.createElement("g", null, cD.createElement("path", VD({}, (0, FD.e)(ED, !0), {
          className: ND,
          d: AD(vD, nD, sD, ID, uD)
        })))
      },
      GD = aD(10123),
      tD = aD(9772),
      KD = aD(9839),
      HD = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function QD(DD) {
      return QD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, QD(DD)
    }

    function rD(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, cD)) {
            if (ED.indexOf(cD) >= 0) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }

    function qD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function BD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? qD(Object(aD), !0).forEach((function(ED) {
          JD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : qD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function JD(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != QD(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != QD(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == QD(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function RD(DD, ED) {
      return BD(BD({}, ED), DD)
    }

    function XD(DD) {
      var ED = DD.shapeType,
        aD = DD.elementProps;
      switch (ED) {
        case "rectangle":
          return cD.createElement(yD.b, aD);
        case "trapezoid":
          return cD.createElement(ND, aD);
        case "sector":
          return cD.createElement(GD.c, aD);
        case "symbols":
          if (function(DD) {
              return "symbols" === DD
            }(ED)) return cD.createElement(KD.d, aD);
          break;
        default:
          return null
      }
    }

    function oD(DD) {
      var ED, aD = DD.option,
        mD = DD.shapeType,
        TD = DD.propTransformer,
        nD = void 0 === TD ? RD : TD,
        ID = DD.activeClassName,
        uD = void 0 === ID ? "recharts-active-shape" : ID,
        yD = DD.isActive,
        SD = rD(DD, HD);
      if ((0, cD.isValidElement)(aD)) ED = (0, cD.cloneElement)(aD, BD(BD({}, SD), function(DD) {
        return (0, cD.isValidElement)(DD) ? DD.props : DD
      }(aD)));
      else if (kD()(aD)) ED = aD(SD);
      else if (vD()(aD) && !sD()(aD)) {
        var CD = nD(aD, SD);
        ED = cD.createElement(XD, {
          shapeType: mD,
          elementProps: CD
        })
      } else {
        var FD = SD;
        ED = cD.createElement(XD, {
          shapeType: mD,
          elementProps: FD
        })
      }
      return yD ? cD.createElement(tD.b, {
        className: uD
      }, ED) : ED
    }

    function LD(DD, ED) {
      return null != ED && "trapezoids" in DD.props
    }

    function xD(DD, ED) {
      return null != ED && "sectors" in DD.props
    }

    function iD(DD, ED) {
      return null != ED && "points" in DD.props
    }

    function zD(DD, ED) {
      var aD, cD, mD = DD.x === (null === ED || void 0 === ED || null === (aD = ED.labelViewBox) || void 0 === aD ? void 0 : aD.x) || DD.x === ED.x,
        kD = DD.y === (null === ED || void 0 === ED || null === (cD = ED.labelViewBox) || void 0 === cD ? void 0 : cD.y) || DD.y === ED.y;
      return mD && kD
    }

    function fD(DD, ED) {
      var aD = DD.endAngle === ED.endAngle,
        cD = DD.startAngle === ED.startAngle;
      return aD && cD
    }

    function lD(DD, ED) {
      var aD = DD.x === ED.x,
        cD = DD.y === ED.y,
        mD = DD.z === ED.z;
      return aD && cD && mD
    }

    function hD(DD) {
      var ED = DD.activeTooltipItem,
        aD = DD.graphicalItem,
        cD = DD.itemData,
        mD = function(DD, ED) {
          var aD;
          return LD(DD, ED) ? aD = "trapezoids" : xD(DD, ED) ? aD = "sectors" : iD(DD, ED) && (aD = "points"), aD
        }(aD, ED),
        kD = function(DD, ED) {
          var aD, cD;
          return LD(DD, ED) ? null === (aD = ED.tooltipPayload) || void 0 === aD || null === (aD = aD[0]) || void 0 === aD || null === (aD = aD.payload) || void 0 === aD ? void 0 : aD.payload : xD(DD, ED) ? null === (cD = ED.tooltipPayload) || void 0 === cD || null === (cD = cD[0]) || void 0 === cD || null === (cD = cD.payload) || void 0 === cD ? void 0 : cD.payload : iD(DD, ED) ? ED.payload : {}
        }(aD, ED),
        TD = cD.filter((function(DD, cD) {
          var TD = uD()(kD, DD),
            vD = aD.props[mD].filter((function(DD) {
              var cD = function(DD, ED) {
                var aD;
                return LD(DD, ED) ? aD = zD : xD(DD, ED) ? aD = fD : iD(DD, ED) && (aD = lD), aD
              }(aD, ED);
              return cD(DD, ED)
            })),
            nD = aD.props[mD].indexOf(vD[vD.length - 1]);
          return TD && cD === nD
        }));
      return cD.indexOf(TD[TD.length - 1])
    }
  },
  10046: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => wD,
      e: () => VD,
      f: () => MD,
      h: () => bD,
      j: () => eD
    });
    var cD = aD(10053),
      mD = aD.n(cD),
      kD = aD(10067),
      TD = aD.n(kD),
      vD = aD(9943),
      nD = aD(9258),
      sD = aD(8966),
      ID = aD(10087);

    function uD(DD) {
      return uD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, uD(DD)
    }

    function yD(DD, ED) {
      for (var aD = 0; aD < ED.length; aD++) {
        var cD = ED[aD];
        cD.enumerable = cD.enumerable || !1, cD.configurable = !0, "value" in cD && (cD.writable = !0), Object.defineProperty(DD, jD(cD.key), cD)
      }
    }

    function SD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function CD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? SD(Object(aD), !0).forEach((function(ED) {
          FD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : SD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function FD(DD, ED, aD) {
      return (ED = jD(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function jD(DD) {
      var ED = function(DD, ED) {
        if ("object" != uD(DD) || !DD) return DD;
        var aD = DD[Symbol.toPrimitive];
        if (void 0 !== aD) {
          var cD = aD.call(DD, ED || "default");
          if ("object" != uD(cD)) return cD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ED ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == uD(ED) ? ED : ED + ""
    }
    var VD = function(DD, ED, aD, cD, mD) {
        var kD = DD.width,
          TD = DD.height,
          uD = DD.layout,
          yD = DD.children,
          SD = Object.keys(ED),
          jD = {
            left: aD.left,
            leftMirror: aD.left,
            right: kD - aD.right,
            rightMirror: kD - aD.right,
            top: aD.top,
            topMirror: aD.top,
            bottom: TD - aD.bottom,
            bottomMirror: TD - aD.bottom
          },
          VD = !!(0, nD.g)(yD, ID.b);
        return SD.reduce((function(kD, TD) {
          var nD, ID, yD, SD, eD, bD = ED[TD],
            WD = bD.orientation,
            wD = bD.domain,
            MD = bD.padding,
            AD = void 0 === MD ? {} : MD,
            PD = bD.mirror,
            ND = bD.reversed,
            GD = "".concat(WD).concat(PD ? "Mirror" : "");
          if ("number" === bD.type && ("gap" === bD.padding || "no-gap" === bD.padding)) {
            var tD = wD[1] - wD[0],
              KD = 1 / 0,
              HD = bD.categoricalDomain.sort(sD.d);
            if (HD.forEach((function(DD, ED) {
                ED > 0 && (KD = Math.min((DD || 0) - (HD[ED - 1] || 0), KD))
              })), Number.isFinite(KD)) {
              var QD = KD / tD,
                rD = "vertical" === bD.layout ? aD.height : aD.width;
              if ("gap" === bD.padding && (nD = QD * rD / 2), "no-gap" === bD.padding) {
                var qD = (0, sD.r)(DD.barCategoryGap, QD * rD),
                  BD = QD * rD / 2;
                nD = BD - qD - (BD - qD) / rD * qD
              }
            }
          }
          ID = "xAxis" === cD ? [aD.left + (AD.left || 0) + (nD || 0), aD.left + aD.width - (AD.right || 0) - (nD || 0)] : "yAxis" === cD ? "horizontal" === uD ? [aD.top + aD.height - (AD.bottom || 0), aD.top + (AD.top || 0)] : [aD.top + (AD.top || 0) + (nD || 0), aD.top + aD.height - (AD.bottom || 0) - (nD || 0)] : bD.range, ND && (ID = [ID[1], ID[0]]);
          var JD = (0, vD.bb)(bD, mD, VD),
            RD = JD.scale,
            XD = JD.realScaleType;
          RD.domain(wD).range(ID), (0, vD.j)(RD);
          var oD = (0, vD.T)(RD, CD(CD({}, bD), {}, {
            realScaleType: XD
          }));
          "xAxis" === cD ? (eD = "top" === WD && !PD || "bottom" === WD && PD, yD = aD.left, SD = jD[GD] - eD * bD.height) : "yAxis" === cD && (eD = "left" === WD && !PD || "right" === WD && PD, yD = jD[GD] - eD * bD.width, SD = aD.top);
          var LD = CD(CD(CD({}, bD), oD), {}, {
            realScaleType: XD,
            x: yD,
            y: SD,
            scale: RD,
            width: "xAxis" === cD ? aD.width : bD.width,
            height: "yAxis" === cD ? aD.height : bD.height
          });
          return LD.bandSize = (0, vD.q)(LD, oD), bD.hide || "xAxis" !== cD ? bD.hide || (jD[GD] += (eD ? -1 : 1) * LD.width) : jD[GD] += (eD ? -1 : 1) * LD.height, CD(CD({}, kD), {}, FD({}, TD, LD))
        }), {})
      },
      eD = function(DD, ED) {
        var aD = DD.x,
          cD = DD.y,
          mD = ED.x,
          kD = ED.y;
        return {
          x: Math.min(aD, mD),
          y: Math.min(cD, kD),
          width: Math.abs(mD - aD),
          height: Math.abs(kD - cD)
        }
      },
      bD = function(DD) {
        var ED = DD.x1,
          aD = DD.y1,
          cD = DD.x2,
          mD = DD.y2;
        return eD({
          x: ED,
          y: aD
        }, {
          x: cD,
          y: mD
        })
      },
      WD = function() {
        function DD(ED) {
          ! function(DD, ED) {
            if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
          }(this, DD), this.scale = ED
        }
        return ED = DD, aD = [{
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
          value: function(DD) {
            var ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              aD = ED.bandAware,
              cD = ED.position;
            if (void 0 !== DD) {
              if (cD) switch (cD) {
                case "start":
                default:
                  return this.scale(DD);
                case "middle":
                  var mD = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(DD) + mD;
                case "end":
                  var kD = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(DD) + kD
              }
              if (aD) {
                var TD = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(DD) + TD
              }
              return this.scale(DD)
            }
          }
        }, {
          key: "isInRange",
          value: function(DD) {
            var ED = this.range(),
              aD = ED[0],
              cD = ED[ED.length - 1];
            return aD <= cD ? DD >= aD && DD <= cD : DD >= cD && DD <= aD
          }
        }], cD = [{
          key: "create",
          value: function(ED) {
            return new DD(ED)
          }
        }], aD && yD(ED.prototype, aD), cD && yD(ED, cD), Object.defineProperty(ED, "prototype", {
          writable: !1
        }), ED;
        var ED, aD, cD
      }();
    FD(WD, "EPS", 1e-4);
    var wD = function(DD) {
      var ED = Object.keys(DD).reduce((function(ED, aD) {
        return CD(CD({}, ED), {}, FD({}, aD, WD.create(DD[aD])))
      }), {});
      return CD(CD({}, ED), {}, {
        apply: function(DD) {
          var aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            cD = aD.bandAware,
            kD = aD.position;
          return mD()(DD, (function(DD, aD) {
            return ED[aD].apply(DD, {
              bandAware: cD,
              position: kD
            })
          }))
        },
        isInRange: function(DD) {
          return TD()(DD, (function(DD, aD) {
            return ED[aD].isInRange(DD)
          }))
        }
      })
    };
    var MD = function(DD) {
      var ED = DD.width,
        aD = DD.height,
        cD = function(DD) {
          return (DD % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        mD = cD * Math.PI / 180,
        kD = Math.atan(aD / ED),
        TD = mD > kD && mD < Math.PI - kD ? aD / Math.sin(mD) : ED / Math.cos(mD);
      return Math.abs(TD)
    }
  },
  9943: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => BT,
      f: () => HT,
      j: () => hT,
      l: () => zT,
      o: () => YT,
      q: () => vv,
      s: () => qT,
      u: () => rT,
      w: () => Ev,
      A: () => Dv,
      E: () => dT,
      F: () => LT,
      H: () => KT,
      J: () => XT,
      K: () => cv,
      N: () => QT,
      O: () => ZT,
      P: () => av,
      R: () => xT,
      T: () => OT,
      U: () => sv,
      X: () => tT,
      Y: () => oT,
      Z: () => nv,
      ab: () => RT,
      bb: () => fT,
      db: () => Tv,
      gb: () => UT
    });
    var cD = {};
    aD.r(cD), aD.d(cD, {
      scaleBand: () => mD.e,
      scaleDiverging: () => sk,
      scaleDivergingLog: () => Ik,
      scaleDivergingPow: () => yk,
      scaleDivergingSqrt: () => Sk,
      scaleDivergingSymlog: () => uk,
      scaleIdentity: () => pE,
      scaleImplicit: () => sa.g,
      scaleLinear: () => UE,
      scaleLog: () => ma,
      scaleOrdinal: () => sa.c,
      scalePoint: () => mD.h,
      scalePow: () => Ca,
      scaleQuantile: () => Ga,
      scaleQuantize: () => ta,
      scaleRadial: () => Va,
      scaleSequential: () => ak,
      scaleSequentialLog: () => ck,
      scaleSequentialPow: () => kk,
      scaleSequentialQuantile: () => vk,
      scaleSequentialSqrt: () => Tk,
      scaleSequentialSymlog: () => mk,
      scaleSqrt: () => Fa,
      scaleSymlog: () => na,
      scaleThreshold: () => Ka,
      scaleTime: () => Om,
      scaleUtc: () => dm,
      tickFormat: () => hE
    });
    var mD = aD(9950);
    const kD = Math.sqrt(50),
      TD = Math.sqrt(10),
      vD = Math.sqrt(2);

    function nD(DD, ED, aD) {
      const cD = (ED - DD) / Math.max(0, aD),
        mD = Math.floor(Math.log10(cD)),
        sD = cD / Math.pow(10, mD),
        ID = sD >= kD ? 10 : sD >= TD ? 5 : sD >= vD ? 2 : 1;
      let uD, yD, SD;
      return mD < 0 ? (SD = Math.pow(10, -mD) / ID, uD = Math.round(DD * SD), yD = Math.round(ED * SD), uD / SD < DD && ++uD, yD / SD > ED && --yD, SD = -SD) : (SD = Math.pow(10, mD) * ID, uD = Math.round(DD / SD), yD = Math.round(ED / SD), uD * SD < DD && ++uD, yD * SD > ED && --yD), yD < uD && .5 <= aD && aD < 2 ? nD(DD, ED, 2 * aD) : [uD, yD, SD]
    }

    function sD(DD, ED, aD) {
      if (!((aD = +aD) > 0)) return [];
      if ((DD = +DD) === (ED = +ED)) return [DD];
      const cD = ED < DD,
        [mD, kD, TD] = cD ? nD(ED, DD, aD) : nD(DD, ED, aD);
      if (!(kD >= mD)) return [];
      const vD = kD - mD + 1,
        sD = new Array(vD);
      if (cD)
        if (TD < 0)
          for (let nD = 0; nD < vD; ++nD) sD[nD] = (kD - nD) / -TD;
        else
          for (let nD = 0; nD < vD; ++nD) sD[nD] = (kD - nD) * TD;
      else if (TD < 0)
        for (let nD = 0; nD < vD; ++nD) sD[nD] = (mD + nD) / -TD;
      else
        for (let nD = 0; nD < vD; ++nD) sD[nD] = (mD + nD) * TD;
      return sD
    }

    function ID(DD, ED, aD) {
      return nD(DD = +DD, ED = +ED, aD = +aD)[2]
    }

    function uD(DD, ED, aD) {
      aD = +aD;
      const cD = (ED = +ED) < (DD = +DD),
        mD = cD ? ID(ED, DD, aD) : ID(DD, ED, aD);
      return (cD ? -1 : 1) * (mD < 0 ? 1 / -mD : mD)
    }

    function yD(DD, ED) {
      return null == DD || null == ED ? NaN : DD < ED ? -1 : DD > ED ? 1 : DD >= ED ? 0 : NaN
    }

    function SD(DD, ED) {
      return null == DD || null == ED ? NaN : ED < DD ? -1 : ED > DD ? 1 : ED >= DD ? 0 : NaN
    }

    function CD(DD) {
      let ED, aD, cD;

      function mD(DD, cD) {
        let mD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DD.length;
        if (mD < kD) {
          if (0 !== ED(cD, cD)) return kD;
          do {
            const ED = mD + kD >>> 1;
            aD(DD[ED], cD) < 0 ? mD = ED + 1 : kD = ED
          } while (mD < kD)
        }
        return mD
      }
      return 2 !== DD.length ? (ED = yD, aD = (ED, aD) => yD(DD(ED), aD), cD = (ED, aD) => DD(ED) - aD) : (ED = DD === yD || DD === SD ? DD : FD, aD = DD, cD = DD), {
        left: mD,
        center: function(DD, ED) {
          let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const kD = mD(DD, ED, aD, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DD.length) - 1);
          return kD > aD && cD(DD[kD - 1], ED) > -cD(DD[kD], ED) ? kD - 1 : kD
        },
        right: function(DD, cD) {
          let mD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DD.length;
          if (mD < kD) {
            if (0 !== ED(cD, cD)) return kD;
            do {
              const ED = mD + kD >>> 1;
              aD(DD[ED], cD) <= 0 ? mD = ED + 1 : kD = ED
            } while (mD < kD)
          }
          return mD
        }
      }
    }

    function FD() {
      return 0
    }

    function jD(DD) {
      return null === DD ? NaN : +DD
    }
    const VD = CD(yD),
      eD = VD.right,
      bD = (VD.left, CD(jD).center, eD);

    function WD(DD, ED, aD) {
      DD.prototype = ED.prototype = aD, aD.constructor = DD
    }

    function wD(DD, ED) {
      var aD = Object.create(DD.prototype);
      for (var cD in ED) aD[cD] = ED[cD];
      return aD
    }

    function MD() {}
    var AD = .7,
      PD = 1 / AD,
      ND = "\\s*([+-]?\\d+)\\s*",
      GD = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      tD = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      KD = /^#([0-9a-f]{3,8})$/,
      HD = new RegExp(`^rgb\\(${ND},${ND},${ND}\\)$`),
      QD = new RegExp(`^rgb\\(${tD},${tD},${tD}\\)$`),
      rD = new RegExp(`^rgba\\(${ND},${ND},${ND},${GD}\\)$`),
      qD = new RegExp(`^rgba\\(${tD},${tD},${tD},${GD}\\)$`),
      BD = new RegExp(`^hsl\\(${GD},${tD},${tD}\\)$`),
      JD = new RegExp(`^hsla\\(${GD},${tD},${tD},${GD}\\)$`),
      RD = {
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

    function XD() {
      return this.rgb().formatHex()
    }

    function oD() {
      return this.rgb().formatRgb()
    }

    function LD(DD) {
      var ED, aD;
      return DD = (DD + "").trim().toLowerCase(), (ED = KD.exec(DD)) ? (aD = ED[1].length, ED = parseInt(ED[1], 16), 6 === aD ? xD(ED) : 3 === aD ? new fD(ED >> 8 & 15 | ED >> 4 & 240, ED >> 4 & 15 | 240 & ED, (15 & ED) << 4 | 15 & ED, 1) : 8 === aD ? iD(ED >> 24 & 255, ED >> 16 & 255, ED >> 8 & 255, (255 & ED) / 255) : 4 === aD ? iD(ED >> 12 & 15 | ED >> 8 & 240, ED >> 8 & 15 | ED >> 4 & 240, ED >> 4 & 15 | 240 & ED, ((15 & ED) << 4 | 15 & ED) / 255) : null) : (ED = HD.exec(DD)) ? new fD(ED[1], ED[2], ED[3], 1) : (ED = QD.exec(DD)) ? new fD(255 * ED[1] / 100, 255 * ED[2] / 100, 255 * ED[3] / 100, 1) : (ED = rD.exec(DD)) ? iD(ED[1], ED[2], ED[3], ED[4]) : (ED = qD.exec(DD)) ? iD(255 * ED[1] / 100, 255 * ED[2] / 100, 255 * ED[3] / 100, ED[4]) : (ED = BD.exec(DD)) ? gD(ED[1], ED[2] / 100, ED[3] / 100, 1) : (ED = JD.exec(DD)) ? gD(ED[1], ED[2] / 100, ED[3] / 100, ED[4]) : RD.hasOwnProperty(DD) ? xD(RD[DD]) : "transparent" === DD ? new fD(NaN, NaN, NaN, 0) : null
    }

    function xD(DD) {
      return new fD(DD >> 16 & 255, DD >> 8 & 255, 255 & DD, 1)
    }

    function iD(DD, ED, aD, cD) {
      return cD <= 0 && (DD = ED = aD = NaN), new fD(DD, ED, aD, cD)
    }

    function zD(DD, ED, aD, cD) {
      return 1 === arguments.length ? ((mD = DD) instanceof MD || (mD = LD(mD)), mD ? new fD((mD = mD.rgb()).r, mD.g, mD.b, mD.opacity) : new fD) : new fD(DD, ED, aD, null == cD ? 1 : cD);
      var mD
    }

    function fD(DD, ED, aD, cD) {
      this.r = +DD, this.g = +ED, this.b = +aD, this.opacity = +cD
    }

    function lD() {
      return `#${pD(this.r)}${pD(this.g)}${pD(this.b)}`
    }

    function hD() {
      const DD = YD(this.opacity);
      return `${1===DD?"rgb(":"rgba("}${UD(this.r)}, ${UD(this.g)}, ${UD(this.b)}${1===DD?")":`, ${DD})`}`
    }

    function YD(DD) {
      return isNaN(DD) ? 1 : Math.max(0, Math.min(1, DD))
    }

    function UD(DD) {
      return Math.max(0, Math.min(255, Math.round(DD) || 0))
    }

    function pD(DD) {
      return ((DD = UD(DD)) < 16 ? "0" : "") + DD.toString(16)
    }

    function gD(DD, ED, aD, cD) {
      return cD <= 0 ? DD = ED = aD = NaN : aD <= 0 || aD >= 1 ? DD = ED = NaN : ED <= 0 && (DD = NaN), new OD(DD, ED, aD, cD)
    }

    function ZD(DD) {
      if (DD instanceof OD) return new OD(DD.h, DD.s, DD.l, DD.opacity);
      if (DD instanceof MD || (DD = LD(DD)), !DD) return new OD;
      if (DD instanceof OD) return DD;
      var ED = (DD = DD.rgb()).r / 255,
        aD = DD.g / 255,
        cD = DD.b / 255,
        mD = Math.min(ED, aD, cD),
        kD = Math.max(ED, aD, cD),
        TD = NaN,
        vD = kD - mD,
        nD = (kD + mD) / 2;
      return vD ? (TD = ED === kD ? (aD - cD) / vD + 6 * (aD < cD) : aD === kD ? (cD - ED) / vD + 2 : (ED - aD) / vD + 4, vD /= nD < .5 ? kD + mD : 2 - kD - mD, TD *= 60) : vD = nD > 0 && nD < 1 ? 0 : TD, new OD(TD, vD, nD, DD.opacity)
    }

    function OD(DD, ED, aD, cD) {
      this.h = +DD, this.s = +ED, this.l = +aD, this.opacity = +cD
    }

    function dD(DD) {
      return (DD = (DD || 0) % 360) < 0 ? DD + 360 : DD
    }

    function DE(DD) {
      return Math.max(0, Math.min(1, DD || 0))
    }

    function EE(DD, ED, aD) {
      return 255 * (DD < 60 ? ED + (aD - ED) * DD / 60 : DD < 180 ? aD : DD < 240 ? ED + (aD - ED) * (240 - DD) / 60 : ED)
    }

    function aE(DD, ED, aD, cD, mD) {
      var kD = DD * DD,
        TD = kD * DD;
      return ((1 - 3 * DD + 3 * kD - TD) * ED + (4 - 6 * kD + 3 * TD) * aD + (1 + 3 * DD + 3 * kD - 3 * TD) * cD + TD * mD) / 6
    }
    WD(MD, LD, {
      copy(DD) {
        return Object.assign(new this.constructor, this, DD)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: XD,
      formatHex: XD,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return ZD(this).formatHsl()
      },
      formatRgb: oD,
      toString: oD
    }), WD(fD, zD, wD(MD, {
      brighter(DD) {
        return DD = null == DD ? PD : Math.pow(PD, DD), new fD(this.r * DD, this.g * DD, this.b * DD, this.opacity)
      },
      darker(DD) {
        return DD = null == DD ? AD : Math.pow(AD, DD), new fD(this.r * DD, this.g * DD, this.b * DD, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new fD(UD(this.r), UD(this.g), UD(this.b), YD(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: lD,
      formatHex: lD,
      formatHex8: function() {
        return `#${pD(this.r)}${pD(this.g)}${pD(this.b)}${pD(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: hD,
      toString: hD
    })), WD(OD, (function(DD, ED, aD, cD) {
      return 1 === arguments.length ? ZD(DD) : new OD(DD, ED, aD, null == cD ? 1 : cD)
    }), wD(MD, {
      brighter(DD) {
        return DD = null == DD ? PD : Math.pow(PD, DD), new OD(this.h, this.s, this.l * DD, this.opacity)
      },
      darker(DD) {
        return DD = null == DD ? AD : Math.pow(AD, DD), new OD(this.h, this.s, this.l * DD, this.opacity)
      },
      rgb() {
        var DD = this.h % 360 + 360 * (this.h < 0),
          ED = isNaN(DD) || isNaN(this.s) ? 0 : this.s,
          aD = this.l,
          cD = aD + (aD < .5 ? aD : 1 - aD) * ED,
          mD = 2 * aD - cD;
        return new fD(EE(DD >= 240 ? DD - 240 : DD + 120, mD, cD), EE(DD, mD, cD), EE(DD < 120 ? DD + 240 : DD - 120, mD, cD), this.opacity)
      },
      clamp() {
        return new OD(dD(this.h), DE(this.s), DE(this.l), YD(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const DD = YD(this.opacity);
        return `${1===DD?"hsl(":"hsla("}${dD(this.h)}, ${100*DE(this.s)}%, ${100*DE(this.l)}%${1===DD?")":`, ${DD})`}`
      }
    }));
    const cE = DD => () => DD;

    function mE(DD, ED) {
      return function(aD) {
        return DD + aD * ED
      }
    }

    function kE(DD) {
      return 1 === (DD = +DD) ? TE : function(ED, aD) {
        return aD - ED ? function(DD, ED, aD) {
          return DD = Math.pow(DD, aD), ED = Math.pow(ED, aD) - DD, aD = 1 / aD,
            function(cD) {
              return Math.pow(DD + cD * ED, aD)
            }
        }(ED, aD, DD) : cE(isNaN(ED) ? aD : ED)
      }
    }

    function TE(DD, ED) {
      var aD = ED - DD;
      return aD ? mE(DD, aD) : cE(isNaN(DD) ? ED : DD)
    }
    const vE = function DD(ED) {
      var aD = kE(ED);

      function cD(DD, ED) {
        var cD = aD((DD = zD(DD)).r, (ED = zD(ED)).r),
          mD = aD(DD.g, ED.g),
          kD = aD(DD.b, ED.b),
          TD = TE(DD.opacity, ED.opacity);
        return function(ED) {
          return DD.r = cD(ED), DD.g = mD(ED), DD.b = kD(ED), DD.opacity = TD(ED), DD + ""
        }
      }
      return cD.gamma = DD, cD
    }(1);

    function nE(DD) {
      return function(ED) {
        var aD, cD, mD = ED.length,
          kD = new Array(mD),
          TD = new Array(mD),
          vD = new Array(mD);
        for (aD = 0; aD < mD; ++aD) cD = zD(ED[aD]), kD[aD] = cD.r || 0, TD[aD] = cD.g || 0, vD[aD] = cD.b || 0;
        return kD = DD(kD), TD = DD(TD), vD = DD(vD), cD.opacity = 1,
          function(DD) {
            return cD.r = kD(DD), cD.g = TD(DD), cD.b = vD(DD), cD + ""
          }
      }
    }
    nE((function(DD) {
      var ED = DD.length - 1;
      return function(aD) {
        var cD = aD <= 0 ? aD = 0 : aD >= 1 ? (aD = 1, ED - 1) : Math.floor(aD * ED),
          mD = DD[cD],
          kD = DD[cD + 1],
          TD = cD > 0 ? DD[cD - 1] : 2 * mD - kD,
          vD = cD < ED - 1 ? DD[cD + 2] : 2 * kD - mD;
        return aE((aD - cD / ED) * ED, TD, mD, kD, vD)
      }
    })), nE((function(DD) {
      var ED = DD.length;
      return function(aD) {
        var cD = Math.floor(((aD %= 1) < 0 ? ++aD : aD) * ED),
          mD = DD[(cD + ED - 1) % ED],
          kD = DD[cD % ED],
          TD = DD[(cD + 1) % ED],
          vD = DD[(cD + 2) % ED];
        return aE((aD - cD / ED) * ED, mD, kD, TD, vD)
      }
    }));

    function sE(DD, ED) {
      var aD, cD = ED ? ED.length : 0,
        mD = DD ? Math.min(cD, DD.length) : 0,
        kD = new Array(mD),
        TD = new Array(cD);
      for (aD = 0; aD < mD; ++aD) kD[aD] = VE(DD[aD], ED[aD]);
      for (; aD < cD; ++aD) TD[aD] = ED[aD];
      return function(DD) {
        for (aD = 0; aD < mD; ++aD) TD[aD] = kD[aD](DD);
        return TD
      }
    }

    function IE(DD, ED) {
      var aD = new Date;
      return DD = +DD, ED = +ED,
        function(cD) {
          return aD.setTime(DD * (1 - cD) + ED * cD), aD
        }
    }

    function uE(DD, ED) {
      return DD = +DD, ED = +ED,
        function(aD) {
          return DD * (1 - aD) + ED * aD
        }
    }

    function yE(DD, ED) {
      var aD, cD = {},
        mD = {};
      for (aD in null !== DD && "object" === typeof DD || (DD = {}), null !== ED && "object" === typeof ED || (ED = {}), ED) aD in DD ? cD[aD] = VE(DD[aD], ED[aD]) : mD[aD] = ED[aD];
      return function(DD) {
        for (aD in cD) mD[aD] = cD[aD](DD);
        return mD
      }
    }
    var SE = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      CE = new RegExp(SE.source, "g");

    function FE(DD, ED) {
      var aD, cD, mD, kD = SE.lastIndex = CE.lastIndex = 0,
        TD = -1,
        vD = [],
        nD = [];
      for (DD += "", ED += "";
        (aD = SE.exec(DD)) && (cD = CE.exec(ED));)(mD = cD.index) > kD && (mD = ED.slice(kD, mD), vD[TD] ? vD[TD] += mD : vD[++TD] = mD), (aD = aD[0]) === (cD = cD[0]) ? vD[TD] ? vD[TD] += cD : vD[++TD] = cD : (vD[++TD] = null, nD.push({
        i: TD,
        x: uE(aD, cD)
      })), kD = CE.lastIndex;
      return kD < ED.length && (mD = ED.slice(kD), vD[TD] ? vD[TD] += mD : vD[++TD] = mD), vD.length < 2 ? nD[0] ? function(DD) {
        return function(ED) {
          return DD(ED) + ""
        }
      }(nD[0].x) : function(DD) {
        return function() {
          return DD
        }
      }(ED) : (ED = nD.length, function(DD) {
        for (var aD, cD = 0; cD < ED; ++cD) vD[(aD = nD[cD]).i] = aD.x(DD);
        return vD.join("")
      })
    }

    function jE(DD, ED) {
      ED || (ED = []);
      var aD, cD = DD ? Math.min(ED.length, DD.length) : 0,
        mD = ED.slice();
      return function(kD) {
        for (aD = 0; aD < cD; ++aD) mD[aD] = DD[aD] * (1 - kD) + ED[aD] * kD;
        return mD
      }
    }

    function VE(DD, ED) {
      var aD, cD, mD = typeof ED;
      return null == ED || "boolean" === mD ? cE(ED) : ("number" === mD ? uE : "string" === mD ? (aD = LD(ED)) ? (ED = aD, vE) : FE : ED instanceof LD ? vE : ED instanceof Date ? IE : (cD = ED, !ArrayBuffer.isView(cD) || cD instanceof DataView ? Array.isArray(ED) ? sE : "function" !== typeof ED.valueOf && "function" !== typeof ED.toString || isNaN(ED) ? yE : uE : jE))(DD, ED)
    }

    function eE(DD, ED) {
      return DD = +DD, ED = +ED,
        function(aD) {
          return Math.round(DD * (1 - aD) + ED * aD)
        }
    }

    function bE(DD) {
      return +DD
    }
    var WE = [0, 1];

    function wE(DD) {
      return DD
    }

    function ME(DD, ED) {
      return (ED -= DD = +DD) ? function(aD) {
        return (aD - DD) / ED
      } : (aD = isNaN(ED) ? NaN : .5, function() {
        return aD
      });
      var aD
    }

    function AE(DD, ED, aD) {
      var cD = DD[0],
        mD = DD[1],
        kD = ED[0],
        TD = ED[1];
      return mD < cD ? (cD = ME(mD, cD), kD = aD(TD, kD)) : (cD = ME(cD, mD), kD = aD(kD, TD)),
        function(DD) {
          return kD(cD(DD))
        }
    }

    function PE(DD, ED, aD) {
      var cD = Math.min(DD.length, ED.length) - 1,
        mD = new Array(cD),
        kD = new Array(cD),
        TD = -1;
      for (DD[cD] < DD[0] && (DD = DD.slice().reverse(), ED = ED.slice().reverse()); ++TD < cD;) mD[TD] = ME(DD[TD], DD[TD + 1]), kD[TD] = aD(ED[TD], ED[TD + 1]);
      return function(ED) {
        var aD = bD(DD, ED, 1, cD) - 1;
        return kD[aD](mD[aD](ED))
      }
    }

    function NE(DD, ED) {
      return ED.domain(DD.domain()).range(DD.range()).interpolate(DD.interpolate()).clamp(DD.clamp()).unknown(DD.unknown())
    }

    function GE() {
      var DD, ED, aD, cD, mD, kD, TD = WE,
        vD = WE,
        nD = VE,
        sD = wE;

      function ID() {
        var DD = Math.min(TD.length, vD.length);
        return sD !== wE && (sD = function(DD, ED) {
          var aD;
          return DD > ED && (aD = DD, DD = ED, ED = aD),
            function(aD) {
              return Math.max(DD, Math.min(ED, aD))
            }
        }(TD[0], TD[DD - 1])), cD = DD > 2 ? PE : AE, mD = kD = null, uD
      }

      function uD(ED) {
        return null == ED || isNaN(ED = +ED) ? aD : (mD || (mD = cD(TD.map(DD), vD, nD)))(DD(sD(ED)))
      }
      return uD.invert = function(aD) {
          return sD(ED((kD || (kD = cD(vD, TD.map(DD), uE)))(aD)))
        }, uD.domain = function(DD) {
          return arguments.length ? (TD = Array.from(DD, bE), ID()) : TD.slice()
        }, uD.range = function(DD) {
          return arguments.length ? (vD = Array.from(DD), ID()) : vD.slice()
        }, uD.rangeRound = function(DD) {
          return vD = Array.from(DD), nD = eE, ID()
        }, uD.clamp = function(DD) {
          return arguments.length ? (sD = !!DD || wE, ID()) : sD !== wE
        }, uD.interpolate = function(DD) {
          return arguments.length ? (nD = DD, ID()) : nD
        }, uD.unknown = function(DD) {
          return arguments.length ? (aD = DD, uD) : aD
        },
        function(aD, cD) {
          return DD = aD, ED = cD, ID()
        }
    }

    function tE() {
      return GE()(wE, wE)
    }
    var KE, HE = aD(9959),
      QE = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function rE(DD) {
      if (!(ED = QE.exec(DD))) throw new Error("invalid format: " + DD);
      var ED;
      return new qE({
        fill: ED[1],
        align: ED[2],
        sign: ED[3],
        symbol: ED[4],
        zero: ED[5],
        width: ED[6],
        comma: ED[7],
        precision: ED[8] && ED[8].slice(1),
        trim: ED[9],
        type: ED[10]
      })
    }

    function qE(DD) {
      this.fill = void 0 === DD.fill ? " " : DD.fill + "", this.align = void 0 === DD.align ? ">" : DD.align + "", this.sign = void 0 === DD.sign ? "-" : DD.sign + "", this.symbol = void 0 === DD.symbol ? "" : DD.symbol + "", this.zero = !!DD.zero, this.width = void 0 === DD.width ? void 0 : +DD.width, this.comma = !!DD.comma, this.precision = void 0 === DD.precision ? void 0 : +DD.precision, this.trim = !!DD.trim, this.type = void 0 === DD.type ? "" : DD.type + ""
    }

    function BE(DD, ED) {
      if (!isFinite(DD) || 0 === DD) return null;
      var aD = (DD = ED ? DD.toExponential(ED - 1) : DD.toExponential()).indexOf("e"),
        cD = DD.slice(0, aD);
      return [cD.length > 1 ? cD[0] + cD.slice(2) : cD, +DD.slice(aD + 1)]
    }

    function JE(DD) {
      return (DD = BE(Math.abs(DD))) ? DD[1] : NaN
    }

    function RE(DD, ED) {
      var aD = BE(DD, ED);
      if (!aD) return DD + "";
      var cD = aD[0],
        mD = aD[1];
      return mD < 0 ? "0." + new Array(-mD).join("0") + cD : cD.length > mD + 1 ? cD.slice(0, mD + 1) + "." + cD.slice(mD + 1) : cD + new Array(mD - cD.length + 2).join("0")
    }
    rE.prototype = qE.prototype, qE.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const XE = {
      "%": (DD, ED) => (100 * DD).toFixed(ED),
      b: DD => Math.round(DD).toString(2),
      c: DD => DD + "",
      d: function(DD) {
        return Math.abs(DD = Math.round(DD)) >= 1e21 ? DD.toLocaleString("en").replace(/,/g, "") : DD.toString(10)
      },
      e: (DD, ED) => DD.toExponential(ED),
      f: (DD, ED) => DD.toFixed(ED),
      g: (DD, ED) => DD.toPrecision(ED),
      o: DD => Math.round(DD).toString(8),
      p: (DD, ED) => RE(100 * DD, ED),
      r: RE,
      s: function(DD, ED) {
        var aD = BE(DD, ED);
        if (!aD) return KE = void 0, DD.toPrecision(ED);
        var cD = aD[0],
          mD = aD[1],
          kD = mD - (KE = 3 * Math.max(-8, Math.min(8, Math.floor(mD / 3)))) + 1,
          TD = cD.length;
        return kD === TD ? cD : kD > TD ? cD + new Array(kD - TD + 1).join("0") : kD > 0 ? cD.slice(0, kD) + "." + cD.slice(kD) : "0." + new Array(1 - kD).join("0") + BE(DD, Math.max(0, ED + kD - 1))[0]
      },
      X: DD => Math.round(DD).toString(16).toUpperCase(),
      x: DD => Math.round(DD).toString(16)
    };

    function oE(DD) {
      return DD
    }
    var LE, xE, iE, zE = Array.prototype.map,
      fE = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function lE(DD) {
      var ED, aD, cD = void 0 === DD.grouping || void 0 === DD.thousands ? oE : (ED = zE.call(DD.grouping, Number), aD = DD.thousands + "", function(DD, cD) {
          for (var mD = DD.length, kD = [], TD = 0, vD = ED[0], nD = 0; mD > 0 && vD > 0 && (nD + vD + 1 > cD && (vD = Math.max(1, cD - nD)), kD.push(DD.substring(mD -= vD, mD + vD)), !((nD += vD + 1) > cD));) vD = ED[TD = (TD + 1) % ED.length];
          return kD.reverse().join(aD)
        }),
        mD = void 0 === DD.currency ? "" : DD.currency[0] + "",
        kD = void 0 === DD.currency ? "" : DD.currency[1] + "",
        TD = void 0 === DD.decimal ? "." : DD.decimal + "",
        vD = void 0 === DD.numerals ? oE : function(DD) {
          return function(ED) {
            return ED.replace(/[0-9]/g, (function(ED) {
              return DD[+ED]
            }))
          }
        }(zE.call(DD.numerals, String)),
        nD = void 0 === DD.percent ? "%" : DD.percent + "",
        sD = void 0 === DD.minus ? "\u2212" : DD.minus + "",
        ID = void 0 === DD.nan ? "NaN" : DD.nan + "";

      function uD(DD, ED) {
        var aD = (DD = rE(DD)).fill,
          uD = DD.align,
          yD = DD.sign,
          SD = DD.symbol,
          CD = DD.zero,
          FD = DD.width,
          jD = DD.comma,
          VD = DD.precision,
          eD = DD.trim,
          bD = DD.type;
        "n" === bD ? (jD = !0, bD = "g") : XE[bD] || (void 0 === VD && (VD = 12), eD = !0, bD = "g"), (CD || "0" === aD && "=" === uD) && (CD = !0, aD = "0", uD = "=");
        var WD = (ED && void 0 !== ED.prefix ? ED.prefix : "") + ("$" === SD ? mD : "#" === SD && /[boxX]/.test(bD) ? "0" + bD.toLowerCase() : ""),
          wD = ("$" === SD ? kD : /[%p]/.test(bD) ? nD : "") + (ED && void 0 !== ED.suffix ? ED.suffix : ""),
          MD = XE[bD],
          AD = /[defgprs%]/.test(bD);

        function PD(DD) {
          var ED, mD, kD, nD = WD,
            SD = wD;
          if ("c" === bD) SD = MD(DD) + SD, DD = "";
          else {
            var PD = (DD = +DD) < 0 || 1 / DD < 0;
            if (DD = isNaN(DD) ? ID : MD(Math.abs(DD), VD), eD && (DD = function(DD) {
                DD: for (var ED, aD = DD.length, cD = 1, mD = -1; cD < aD; ++cD) switch (DD[cD]) {
                  case ".":
                    mD = ED = cD;
                    break;
                  case "0":
                    0 === mD && (mD = cD), ED = cD;
                    break;
                  default:
                    if (!+DD[cD]) break DD;
                    mD > 0 && (mD = 0)
                }
                return mD > 0 ? DD.slice(0, mD) + DD.slice(ED + 1) : DD
              }(DD)), PD && 0 === +DD && "+" !== yD && (PD = !1), nD = (PD ? "(" === yD ? yD : sD : "-" === yD || "(" === yD ? "" : yD) + nD, SD = ("s" !== bD || isNaN(DD) || void 0 === KE ? "" : fE[8 + KE / 3]) + SD + (PD && "(" === yD ? ")" : ""), AD)
              for (ED = -1, mD = DD.length; ++ED < mD;)
                if (48 > (kD = DD.charCodeAt(ED)) || kD > 57) {
                  SD = (46 === kD ? TD + DD.slice(ED + 1) : DD.slice(ED)) + SD, DD = DD.slice(0, ED);
                  break
                }
          }
          jD && !CD && (DD = cD(DD, 1 / 0));
          var ND = nD.length + DD.length + SD.length,
            GD = ND < FD ? new Array(FD - ND + 1).join(aD) : "";
          switch (jD && CD && (DD = cD(GD + DD, GD.length ? FD - SD.length : 1 / 0), GD = ""), uD) {
            case "<":
              DD = nD + DD + SD + GD;
              break;
            case "=":
              DD = nD + GD + DD + SD;
              break;
            case "^":
              DD = GD.slice(0, ND = GD.length >> 1) + nD + DD + SD + GD.slice(ND);
              break;
            default:
              DD = GD + nD + DD + SD
          }
          return vD(DD)
        }
        return VD = void 0 === VD ? 6 : /[gprs]/.test(bD) ? Math.max(1, Math.min(21, VD)) : Math.max(0, Math.min(20, VD)), PD.toString = function() {
          return DD + ""
        }, PD
      }
      return {
        format: uD,
        formatPrefix: function(DD, ED) {
          var aD = 3 * Math.max(-8, Math.min(8, Math.floor(JE(ED) / 3))),
            cD = Math.pow(10, -aD),
            mD = uD(((DD = rE(DD)).type = "f", DD), {
              suffix: fE[8 + aD / 3]
            });
          return function(DD) {
            return mD(cD * DD)
          }
        }
      }
    }

    function hE(DD, ED, aD, cD) {
      var mD, kD = uD(DD, ED, aD);
      switch ((cD = rE(null == cD ? ",f" : cD)).type) {
        case "s":
          var TD = Math.max(Math.abs(DD), Math.abs(ED));
          return null != cD.precision || isNaN(mD = function(DD, ED) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(JE(ED) / 3))) - JE(Math.abs(DD)))
          }(kD, TD)) || (cD.precision = mD), iE(cD, TD);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != cD.precision || isNaN(mD = function(DD, ED) {
            return DD = Math.abs(DD), ED = Math.abs(ED) - DD, Math.max(0, JE(ED) - JE(DD)) + 1
          }(kD, Math.max(Math.abs(DD), Math.abs(ED)))) || (cD.precision = mD - ("e" === cD.type));
          break;
        case "f":
        case "%":
          null != cD.precision || isNaN(mD = function(DD) {
            return Math.max(0, -JE(Math.abs(DD)))
          }(kD)) || (cD.precision = mD - 2 * ("%" === cD.type))
      }
      return xE(cD)
    }

    function YE(DD) {
      var ED = DD.domain;
      return DD.ticks = function(DD) {
        var aD = ED();
        return sD(aD[0], aD[aD.length - 1], null == DD ? 10 : DD)
      }, DD.tickFormat = function(DD, aD) {
        var cD = ED();
        return hE(cD[0], cD[cD.length - 1], null == DD ? 10 : DD, aD)
      }, DD.nice = function(aD) {
        null == aD && (aD = 10);
        var cD, mD, kD = ED(),
          TD = 0,
          vD = kD.length - 1,
          nD = kD[TD],
          sD = kD[vD],
          uD = 10;
        for (sD < nD && (mD = nD, nD = sD, sD = mD, mD = TD, TD = vD, vD = mD); uD-- > 0;) {
          if ((mD = ID(nD, sD, aD)) === cD) return kD[TD] = nD, kD[vD] = sD, ED(kD);
          if (mD > 0) nD = Math.floor(nD / mD) * mD, sD = Math.ceil(sD / mD) * mD;
          else {
            if (!(mD < 0)) break;
            nD = Math.ceil(nD * mD) / mD, sD = Math.floor(sD * mD) / mD
          }
          cD = mD
        }
        return DD
      }, DD
    }

    function UE() {
      var DD = tE();
      return DD.copy = function() {
        return NE(DD, UE())
      }, HE.d.apply(DD, arguments), YE(DD)
    }

    function pE(DD) {
      var ED;

      function aD(DD) {
        return null == DD || isNaN(DD = +DD) ? ED : DD
      }
      return aD.invert = aD, aD.domain = aD.range = function(ED) {
        return arguments.length ? (DD = Array.from(ED, bE), aD) : DD.slice()
      }, aD.unknown = function(DD) {
        return arguments.length ? (ED = DD, aD) : ED
      }, aD.copy = function() {
        return pE(DD).unknown(ED)
      }, DD = arguments.length ? Array.from(DD, bE) : [0, 1], YE(aD)
    }

    function gE(DD, ED) {
      var aD, cD = 0,
        mD = (DD = DD.slice()).length - 1,
        kD = DD[cD],
        TD = DD[mD];
      return TD < kD && (aD = cD, cD = mD, mD = aD, aD = kD, kD = TD, TD = aD), DD[cD] = ED.floor(kD), DD[mD] = ED.ceil(TD), DD
    }

    function ZE(DD) {
      return Math.log(DD)
    }

    function OE(DD) {
      return Math.exp(DD)
    }

    function dE(DD) {
      return -Math.log(-DD)
    }

    function Da(DD) {
      return -Math.exp(-DD)
    }

    function Ea(DD) {
      return isFinite(DD) ? +("1e" + DD) : DD < 0 ? 0 : DD
    }

    function aa(DD) {
      return (ED, aD) => -DD(-ED, aD)
    }

    function ca(DD) {
      const ED = DD(ZE, OE),
        aD = ED.domain;
      let cD, mD, kD = 10;

      function TD() {
        return cD = function(DD) {
          return DD === Math.E ? Math.log : 10 === DD && Math.log10 || 2 === DD && Math.log2 || (DD = Math.log(DD), ED => Math.log(ED) / DD)
        }(kD), mD = function(DD) {
          return 10 === DD ? Ea : DD === Math.E ? Math.exp : ED => Math.pow(DD, ED)
        }(kD), aD()[0] < 0 ? (cD = aa(cD), mD = aa(mD), DD(dE, Da)) : DD(ZE, OE), ED
      }
      return ED.base = function(DD) {
        return arguments.length ? (kD = +DD, TD()) : kD
      }, ED.domain = function(DD) {
        return arguments.length ? (aD(DD), TD()) : aD()
      }, ED.ticks = DD => {
        const ED = aD();
        let TD = ED[0],
          vD = ED[ED.length - 1];
        const nD = vD < TD;
        nD && ([TD, vD] = [vD, TD]);
        let ID, uD, yD = cD(TD),
          SD = cD(vD);
        const CD = null == DD ? 10 : +DD;
        let FD = [];
        if (!(kD % 1) && SD - yD < CD) {
          if (yD = Math.floor(yD), SD = Math.ceil(SD), TD > 0) {
            for (; yD <= SD; ++yD)
              for (ID = 1; ID < kD; ++ID)
                if (uD = yD < 0 ? ID / mD(-yD) : ID * mD(yD), !(uD < TD)) {
                  if (uD > vD) break;
                  FD.push(uD)
                }
          } else
            for (; yD <= SD; ++yD)
              for (ID = kD - 1; ID >= 1; --ID)
                if (uD = yD > 0 ? ID / mD(-yD) : ID * mD(yD), !(uD < TD)) {
                  if (uD > vD) break;
                  FD.push(uD)
                } 2 * FD.length < CD && (FD = sD(TD, vD, CD))
        } else FD = sD(yD, SD, Math.min(SD - yD, CD)).map(mD);
        return nD ? FD.reverse() : FD
      }, ED.tickFormat = (DD, aD) => {
        if (null == DD && (DD = 10), null == aD && (aD = 10 === kD ? "s" : ","), "function" !== typeof aD && (kD % 1 || null != (aD = rE(aD)).precision || (aD.trim = !0), aD = xE(aD)), DD === 1 / 0) return aD;
        const TD = Math.max(1, kD * DD / ED.ticks().length);
        return DD => {
          let ED = DD / mD(Math.round(cD(DD)));
          return ED * kD < kD - .5 && (ED *= kD), ED <= TD ? aD(DD) : ""
        }
      }, ED.nice = () => aD(gE(aD(), {
        floor: DD => mD(Math.floor(cD(DD))),
        ceil: DD => mD(Math.ceil(cD(DD)))
      })), ED
    }

    function ma() {
      const DD = ca(GE()).domain([1, 10]);
      return DD.copy = () => NE(DD, ma()).base(DD.base()), HE.d.apply(DD, arguments), DD
    }

    function ka(DD) {
      return function(ED) {
        return Math.sign(ED) * Math.log1p(Math.abs(ED / DD))
      }
    }

    function Ta(DD) {
      return function(ED) {
        return Math.sign(ED) * Math.expm1(Math.abs(ED)) * DD
      }
    }

    function va(DD) {
      var ED = 1,
        aD = DD(ka(ED), Ta(ED));
      return aD.constant = function(aD) {
        return arguments.length ? DD(ka(ED = +aD), Ta(ED)) : ED
      }, YE(aD)
    }

    function na() {
      var DD = va(GE());
      return DD.copy = function() {
        return NE(DD, na()).constant(DD.constant())
      }, HE.d.apply(DD, arguments)
    }
    LE = lE({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), xE = LE.format, iE = LE.formatPrefix;
    var sa = aD(9965);

    function Ia(DD) {
      return function(ED) {
        return ED < 0 ? -Math.pow(-ED, DD) : Math.pow(ED, DD)
      }
    }

    function ua(DD) {
      return DD < 0 ? -Math.sqrt(-DD) : Math.sqrt(DD)
    }

    function ya(DD) {
      return DD < 0 ? -DD * DD : DD * DD
    }

    function Sa(DD) {
      var ED = DD(wE, wE),
        aD = 1;
      return ED.exponent = function(ED) {
        return arguments.length ? 1 === (aD = +ED) ? DD(wE, wE) : .5 === aD ? DD(ua, ya) : DD(Ia(aD), Ia(1 / aD)) : aD
      }, YE(ED)
    }

    function Ca() {
      var DD = Sa(GE());
      return DD.copy = function() {
        return NE(DD, Ca()).exponent(DD.exponent())
      }, HE.d.apply(DD, arguments), DD
    }

    function Fa() {
      return Ca.apply(null, arguments).exponent(.5)
    }

    function ja(DD) {
      return Math.sign(DD) * DD * DD
    }

    function Va() {
      var DD, ED = tE(),
        aD = [0, 1],
        cD = !1;

      function mD(aD) {
        var mD = function(DD) {
          return Math.sign(DD) * Math.sqrt(Math.abs(DD))
        }(ED(aD));
        return isNaN(mD) ? DD : cD ? Math.round(mD) : mD
      }
      return mD.invert = function(DD) {
        return ED.invert(ja(DD))
      }, mD.domain = function(DD) {
        return arguments.length ? (ED.domain(DD), mD) : ED.domain()
      }, mD.range = function(DD) {
        return arguments.length ? (ED.range((aD = Array.from(DD, bE)).map(ja)), mD) : aD.slice()
      }, mD.rangeRound = function(DD) {
        return mD.range(DD).round(!0)
      }, mD.round = function(DD) {
        return arguments.length ? (cD = !!DD, mD) : cD
      }, mD.clamp = function(DD) {
        return arguments.length ? (ED.clamp(DD), mD) : ED.clamp()
      }, mD.unknown = function(ED) {
        return arguments.length ? (DD = ED, mD) : DD
      }, mD.copy = function() {
        return Va(ED.domain(), aD).round(cD).clamp(ED.clamp()).unknown(DD)
      }, HE.d.apply(mD, arguments), YE(mD)
    }

    function ea(DD, ED) {
      let aD;
      if (void 0 === ED)
        for (const cD of DD) null != cD && (aD < cD || void 0 === aD && cD >= cD) && (aD = cD);
      else {
        let cD = -1;
        for (let mD of DD) null != (mD = ED(mD, ++cD, DD)) && (aD < mD || void 0 === aD && mD >= mD) && (aD = mD)
      }
      return aD
    }

    function ba(DD, ED) {
      let aD;
      if (void 0 === ED)
        for (const cD of DD) null != cD && (aD > cD || void 0 === aD && cD >= cD) && (aD = cD);
      else {
        let cD = -1;
        for (let mD of DD) null != (mD = ED(mD, ++cD, DD)) && (aD > mD || void 0 === aD && mD >= mD) && (aD = mD)
      }
      return aD
    }

    function Wa() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yD;
      if (DD === yD) return wa;
      if ("function" !== typeof DD) throw new TypeError("compare is not a function");
      return (ED, aD) => {
        const cD = DD(ED, aD);
        return cD || 0 === cD ? cD : (0 === DD(aD, aD)) - (0 === DD(ED, ED))
      }
    }

    function wa(DD, ED) {
      return (null == DD || !(DD >= DD)) - (null == ED || !(ED >= ED)) || (DD < ED ? -1 : DD > ED ? 1 : 0)
    }

    function Ma(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        mD = arguments.length > 4 ? arguments[4] : void 0;
      if (ED = Math.floor(ED), aD = Math.floor(Math.max(0, aD)), cD = Math.floor(Math.min(DD.length - 1, cD)), !(aD <= ED && ED <= cD)) return DD;
      for (mD = void 0 === mD ? wa : Wa(mD); cD > aD;) {
        if (cD - aD > 600) {
          const kD = cD - aD + 1,
            TD = ED - aD + 1,
            vD = Math.log(kD),
            nD = .5 * Math.exp(2 * vD / 3),
            sD = .5 * Math.sqrt(vD * nD * (kD - nD) / kD) * (TD - kD / 2 < 0 ? -1 : 1);
          Ma(DD, ED, Math.max(aD, Math.floor(ED - TD * nD / kD + sD)), Math.min(cD, Math.floor(ED + (kD - TD) * nD / kD + sD)), mD)
        }
        const kD = DD[ED];
        let TD = aD,
          vD = cD;
        for (Aa(DD, aD, ED), mD(DD[cD], kD) > 0 && Aa(DD, aD, cD); TD < vD;) {
          for (Aa(DD, TD, vD), ++TD, --vD; mD(DD[TD], kD) < 0;) ++TD;
          for (; mD(DD[vD], kD) > 0;) --vD
        }
        0 === mD(DD[aD], kD) ? Aa(DD, aD, vD) : (++vD, Aa(DD, vD, cD)), vD <= ED && (aD = vD + 1), ED <= vD && (cD = vD - 1)
      }
      return DD
    }

    function Aa(DD, ED, aD) {
      const cD = DD[ED];
      DD[ED] = DD[aD], DD[aD] = cD
    }

    function Pa(DD, ED, aD) {
      if (DD = Float64Array.from(function*(DD, ED) {
          if (void 0 === ED)
            for (let aD of DD) null != aD && (aD = +aD) >= aD && (yield aD);
          else {
            let aD = -1;
            for (let cD of DD) null != (cD = ED(cD, ++aD, DD)) && (cD = +cD) >= cD && (yield cD)
          }
        }(DD, aD)), (cD = DD.length) && !isNaN(ED = +ED)) {
        if (ED <= 0 || cD < 2) return ba(DD);
        if (ED >= 1) return ea(DD);
        var cD, mD = (cD - 1) * ED,
          kD = Math.floor(mD),
          TD = ea(Ma(DD, kD).subarray(0, kD + 1));
        return TD + (ba(DD.subarray(kD + 1)) - TD) * (mD - kD)
      }
    }

    function Na(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jD;
      if ((cD = DD.length) && !isNaN(ED = +ED)) {
        if (ED <= 0 || cD < 2) return +aD(DD[0], 0, DD);
        if (ED >= 1) return +aD(DD[cD - 1], cD - 1, DD);
        var cD, mD = (cD - 1) * ED,
          kD = Math.floor(mD),
          TD = +aD(DD[kD], kD, DD);
        return TD + (+aD(DD[kD + 1], kD + 1, DD) - TD) * (mD - kD)
      }
    }

    function Ga() {
      var DD, ED = [],
        aD = [],
        cD = [];

      function mD() {
        var DD = 0,
          mD = Math.max(1, aD.length);
        for (cD = new Array(mD - 1); ++DD < mD;) cD[DD - 1] = Na(ED, DD / mD);
        return kD
      }

      function kD(ED) {
        return null == ED || isNaN(ED = +ED) ? DD : aD[bD(cD, ED)]
      }
      return kD.invertExtent = function(DD) {
        var mD = aD.indexOf(DD);
        return mD < 0 ? [NaN, NaN] : [mD > 0 ? cD[mD - 1] : ED[0], mD < cD.length ? cD[mD] : ED[ED.length - 1]]
      }, kD.domain = function(DD) {
        if (!arguments.length) return ED.slice();
        ED = [];
        for (let aD of DD) null == aD || isNaN(aD = +aD) || ED.push(aD);
        return ED.sort(yD), mD()
      }, kD.range = function(DD) {
        return arguments.length ? (aD = Array.from(DD), mD()) : aD.slice()
      }, kD.unknown = function(ED) {
        return arguments.length ? (DD = ED, kD) : DD
      }, kD.quantiles = function() {
        return cD.slice()
      }, kD.copy = function() {
        return Ga().domain(ED).range(aD).unknown(DD)
      }, HE.d.apply(kD, arguments)
    }

    function ta() {
      var DD, ED = 0,
        aD = 1,
        cD = 1,
        mD = [.5],
        kD = [0, 1];

      function TD(ED) {
        return null != ED && ED <= ED ? kD[bD(mD, ED, 0, cD)] : DD
      }

      function vD() {
        var DD = -1;
        for (mD = new Array(cD); ++DD < cD;) mD[DD] = ((DD + 1) * aD - (DD - cD) * ED) / (cD + 1);
        return TD
      }
      return TD.domain = function(DD) {
        return arguments.length ? ([ED, aD] = DD, ED = +ED, aD = +aD, vD()) : [ED, aD]
      }, TD.range = function(DD) {
        return arguments.length ? (cD = (kD = Array.from(DD)).length - 1, vD()) : kD.slice()
      }, TD.invertExtent = function(DD) {
        var TD = kD.indexOf(DD);
        return TD < 0 ? [NaN, NaN] : TD < 1 ? [ED, mD[0]] : TD >= cD ? [mD[cD - 1], aD] : [mD[TD - 1], mD[TD]]
      }, TD.unknown = function(ED) {
        return arguments.length ? (DD = ED, TD) : TD
      }, TD.thresholds = function() {
        return mD.slice()
      }, TD.copy = function() {
        return ta().domain([ED, aD]).range(kD).unknown(DD)
      }, HE.d.apply(YE(TD), arguments)
    }

    function Ka() {
      var DD, ED = [.5],
        aD = [0, 1],
        cD = 1;

      function mD(mD) {
        return null != mD && mD <= mD ? aD[bD(ED, mD, 0, cD)] : DD
      }
      return mD.domain = function(DD) {
        return arguments.length ? (ED = Array.from(DD), cD = Math.min(ED.length, aD.length - 1), mD) : ED.slice()
      }, mD.range = function(DD) {
        return arguments.length ? (aD = Array.from(DD), cD = Math.min(ED.length, aD.length - 1), mD) : aD.slice()
      }, mD.invertExtent = function(DD) {
        var cD = aD.indexOf(DD);
        return [ED[cD - 1], ED[cD]]
      }, mD.unknown = function(ED) {
        return arguments.length ? (DD = ED, mD) : DD
      }, mD.copy = function() {
        return Ka().domain(ED).range(aD).unknown(DD)
      }, HE.d.apply(mD, arguments)
    }
    const Ha = 1e3,
      Qa = 6e4,
      ra = 36e5,
      qa = 864e5,
      Ba = 6048e5,
      Ja = 2592e6,
      Ra = 31536e6,
      Xa = new Date,
      oa = new Date;

    function La(DD, ED, aD, cD) {
      function mD(ED) {
        return DD(ED = 0 === arguments.length ? new Date : new Date(+ED)), ED
      }
      return mD.floor = ED => (DD(ED = new Date(+ED)), ED), mD.ceil = aD => (DD(aD = new Date(aD - 1)), ED(aD, 1), DD(aD), aD), mD.round = DD => {
        const ED = mD(DD),
          aD = mD.ceil(DD);
        return DD - ED < aD - DD ? ED : aD
      }, mD.offset = (DD, aD) => (ED(DD = new Date(+DD), null == aD ? 1 : Math.floor(aD)), DD), mD.range = (aD, cD, kD) => {
        const TD = [];
        if (aD = mD.ceil(aD), kD = null == kD ? 1 : Math.floor(kD), !(aD < cD) || !(kD > 0)) return TD;
        let vD;
        do {
          TD.push(vD = new Date(+aD)), ED(aD, kD), DD(aD)
        } while (vD < aD && aD < cD);
        return TD
      }, mD.filter = aD => La((ED => {
        if (ED >= ED)
          for (; DD(ED), !aD(ED);) ED.setTime(ED - 1)
      }), ((DD, cD) => {
        if (DD >= DD)
          if (cD < 0)
            for (; ++cD <= 0;)
              for (; ED(DD, -1), !aD(DD););
          else
            for (; --cD >= 0;)
              for (; ED(DD, 1), !aD(DD););
      })), aD && (mD.count = (ED, cD) => (Xa.setTime(+ED), oa.setTime(+cD), DD(Xa), DD(oa), Math.floor(aD(Xa, oa))), mD.every = DD => (DD = Math.floor(DD), isFinite(DD) && DD > 0 ? DD > 1 ? mD.filter(cD ? ED => cD(ED) % DD === 0 : ED => mD.count(0, ED) % DD === 0) : mD : null)), mD
    }
    const xa = La((() => {}), ((DD, ED) => {
      DD.setTime(+DD + ED)
    }), ((DD, ED) => ED - DD));
    xa.every = DD => (DD = Math.floor(DD), isFinite(DD) && DD > 0 ? DD > 1 ? La((ED => {
      ED.setTime(Math.floor(ED / DD) * DD)
    }), ((ED, aD) => {
      ED.setTime(+ED + aD * DD)
    }), ((ED, aD) => (aD - ED) / DD)) : xa : null);
    xa.range;
    const ia = La((DD => {
        DD.setTime(DD - DD.getMilliseconds())
      }), ((DD, ED) => {
        DD.setTime(+DD + ED * Ha)
      }), ((DD, ED) => (ED - DD) / Ha), (DD => DD.getUTCSeconds())),
      za = (ia.range, La((DD => {
        DD.setTime(DD - DD.getMilliseconds() - DD.getSeconds() * Ha)
      }), ((DD, ED) => {
        DD.setTime(+DD + ED * Qa)
      }), ((DD, ED) => (ED - DD) / Qa), (DD => DD.getMinutes()))),
      fa = (za.range, La((DD => {
        DD.setUTCSeconds(0, 0)
      }), ((DD, ED) => {
        DD.setTime(+DD + ED * Qa)
      }), ((DD, ED) => (ED - DD) / Qa), (DD => DD.getUTCMinutes()))),
      la = (fa.range, La((DD => {
        DD.setTime(DD - DD.getMilliseconds() - DD.getSeconds() * Ha - DD.getMinutes() * Qa)
      }), ((DD, ED) => {
        DD.setTime(+DD + ED * ra)
      }), ((DD, ED) => (ED - DD) / ra), (DD => DD.getHours()))),
      ha = (la.range, La((DD => {
        DD.setUTCMinutes(0, 0, 0)
      }), ((DD, ED) => {
        DD.setTime(+DD + ED * ra)
      }), ((DD, ED) => (ED - DD) / ra), (DD => DD.getUTCHours()))),
      Ya = (ha.range, La((DD => DD.setHours(0, 0, 0, 0)), ((DD, ED) => DD.setDate(DD.getDate() + ED)), ((DD, ED) => (ED - DD - (ED.getTimezoneOffset() - DD.getTimezoneOffset()) * Qa) / qa), (DD => DD.getDate() - 1))),
      Ua = (Ya.range, La((DD => {
        DD.setUTCHours(0, 0, 0, 0)
      }), ((DD, ED) => {
        DD.setUTCDate(DD.getUTCDate() + ED)
      }), ((DD, ED) => (ED - DD) / qa), (DD => DD.getUTCDate() - 1))),
      pa = (Ua.range, La((DD => {
        DD.setUTCHours(0, 0, 0, 0)
      }), ((DD, ED) => {
        DD.setUTCDate(DD.getUTCDate() + ED)
      }), ((DD, ED) => (ED - DD) / qa), (DD => Math.floor(DD / qa))));
    pa.range;

    function ga(DD) {
      return La((ED => {
        ED.setDate(ED.getDate() - (ED.getDay() + 7 - DD) % 7), ED.setHours(0, 0, 0, 0)
      }), ((DD, ED) => {
        DD.setDate(DD.getDate() + 7 * ED)
      }), ((DD, ED) => (ED - DD - (ED.getTimezoneOffset() - DD.getTimezoneOffset()) * Qa) / Ba))
    }
    const Za = ga(0),
      Oa = ga(1),
      da = ga(2),
      Dc = ga(3),
      Ec = ga(4),
      ac = ga(5),
      cc = ga(6);
    Za.range, Oa.range, da.range, Dc.range, Ec.range, ac.range, cc.range;

    function mc(DD) {
      return La((ED => {
        ED.setUTCDate(ED.getUTCDate() - (ED.getUTCDay() + 7 - DD) % 7), ED.setUTCHours(0, 0, 0, 0)
      }), ((DD, ED) => {
        DD.setUTCDate(DD.getUTCDate() + 7 * ED)
      }), ((DD, ED) => (ED - DD) / Ba))
    }
    const kc = mc(0),
      Tc = mc(1),
      vc = mc(2),
      nc = mc(3),
      sc = mc(4),
      Ic = mc(5),
      uc = mc(6),
      yc = (kc.range, Tc.range, vc.range, nc.range, sc.range, Ic.range, uc.range, La((DD => {
        DD.setDate(1), DD.setHours(0, 0, 0, 0)
      }), ((DD, ED) => {
        DD.setMonth(DD.getMonth() + ED)
      }), ((DD, ED) => ED.getMonth() - DD.getMonth() + 12 * (ED.getFullYear() - DD.getFullYear())), (DD => DD.getMonth()))),
      Sc = (yc.range, La((DD => {
        DD.setUTCDate(1), DD.setUTCHours(0, 0, 0, 0)
      }), ((DD, ED) => {
        DD.setUTCMonth(DD.getUTCMonth() + ED)
      }), ((DD, ED) => ED.getUTCMonth() - DD.getUTCMonth() + 12 * (ED.getUTCFullYear() - DD.getUTCFullYear())), (DD => DD.getUTCMonth()))),
      Cc = (Sc.range, La((DD => {
        DD.setMonth(0, 1), DD.setHours(0, 0, 0, 0)
      }), ((DD, ED) => {
        DD.setFullYear(DD.getFullYear() + ED)
      }), ((DD, ED) => ED.getFullYear() - DD.getFullYear()), (DD => DD.getFullYear())));
    Cc.every = DD => isFinite(DD = Math.floor(DD)) && DD > 0 ? La((ED => {
      ED.setFullYear(Math.floor(ED.getFullYear() / DD) * DD), ED.setMonth(0, 1), ED.setHours(0, 0, 0, 0)
    }), ((ED, aD) => {
      ED.setFullYear(ED.getFullYear() + aD * DD)
    })) : null;
    Cc.range;
    const Fc = La((DD => {
      DD.setUTCMonth(0, 1), DD.setUTCHours(0, 0, 0, 0)
    }), ((DD, ED) => {
      DD.setUTCFullYear(DD.getUTCFullYear() + ED)
    }), ((DD, ED) => ED.getUTCFullYear() - DD.getUTCFullYear()), (DD => DD.getUTCFullYear()));
    Fc.every = DD => isFinite(DD = Math.floor(DD)) && DD > 0 ? La((ED => {
      ED.setUTCFullYear(Math.floor(ED.getUTCFullYear() / DD) * DD), ED.setUTCMonth(0, 1), ED.setUTCHours(0, 0, 0, 0)
    }), ((ED, aD) => {
      ED.setUTCFullYear(ED.getUTCFullYear() + aD * DD)
    })) : null;
    Fc.range;

    function jc(DD, ED, aD, cD, mD, kD) {
      const TD = [
        [ia, 1, Ha],
        [ia, 5, 5e3],
        [ia, 15, 15e3],
        [ia, 30, 3e4],
        [kD, 1, Qa],
        [kD, 5, 3e5],
        [kD, 15, 9e5],
        [kD, 30, 18e5],
        [mD, 1, ra],
        [mD, 3, 108e5],
        [mD, 6, 216e5],
        [mD, 12, 432e5],
        [cD, 1, qa],
        [cD, 2, 1728e5],
        [aD, 1, Ba],
        [ED, 1, Ja],
        [ED, 3, 7776e6],
        [DD, 1, Ra]
      ];

      function vD(ED, aD, cD) {
        const mD = Math.abs(aD - ED) / cD,
          kD = CD((DD => {
            let [, , ED] = DD;
            return ED
          })).right(TD, mD);
        if (kD === TD.length) return DD.every(uD(ED / Ra, aD / Ra, cD));
        if (0 === kD) return xa.every(Math.max(uD(ED, aD, cD), 1));
        const [vD, nD] = TD[mD / TD[kD - 1][2] < TD[kD][2] / mD ? kD - 1 : kD];
        return vD.every(nD)
      }
      return [function(DD, ED, aD) {
        const cD = ED < DD;
        cD && ([DD, ED] = [ED, DD]);
        const mD = aD && "function" === typeof aD.range ? aD : vD(DD, ED, aD),
          kD = mD ? mD.range(DD, +ED + 1) : [];
        return cD ? kD.reverse() : kD
      }, vD]
    }
    const [Vc, ec] = jc(Fc, Sc, kc, pa, ha, fa), [bc, Wc] = jc(Cc, yc, Za, Ya, la, za);

    function wc(DD) {
      if (0 <= DD.y && DD.y < 100) {
        var ED = new Date(-1, DD.m, DD.d, DD.H, DD.M, DD.S, DD.L);
        return ED.setFullYear(DD.y), ED
      }
      return new Date(DD.y, DD.m, DD.d, DD.H, DD.M, DD.S, DD.L)
    }

    function Mc(DD) {
      if (0 <= DD.y && DD.y < 100) {
        var ED = new Date(Date.UTC(-1, DD.m, DD.d, DD.H, DD.M, DD.S, DD.L));
        return ED.setUTCFullYear(DD.y), ED
      }
      return new Date(Date.UTC(DD.y, DD.m, DD.d, DD.H, DD.M, DD.S, DD.L))
    }

    function Ac(DD, ED, aD) {
      return {
        y: DD,
        m: ED,
        d: aD,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var Pc, Nc, Gc, tc = {
        "-": "",
        _: " ",
        0: "0"
      },
      Kc = /^\s*\d+/,
      Hc = /^%/,
      Qc = /[\\^$*+?|[\]().{}]/g;

    function rc(DD, ED, aD) {
      var cD = DD < 0 ? "-" : "",
        mD = (cD ? -DD : DD) + "",
        kD = mD.length;
      return cD + (kD < aD ? new Array(aD - kD + 1).join(ED) + mD : mD)
    }

    function qc(DD) {
      return DD.replace(Qc, "\\$&")
    }

    function Bc(DD) {
      return new RegExp("^(?:" + DD.map(qc).join("|") + ")", "i")
    }

    function Jc(DD) {
      return new Map(DD.map(((DD, ED) => [DD.toLowerCase(), ED])))
    }

    function Rc(DD, ED, aD) {
      var cD = Kc.exec(ED.slice(aD, aD + 1));
      return cD ? (DD.w = +cD[0], aD + cD[0].length) : -1
    }

    function Xc(DD, ED, aD) {
      var cD = Kc.exec(ED.slice(aD, aD + 1));
      return cD ? (DD.u = +cD[0], aD + cD[0].length) : -1
    }

    function oc(DD, ED, aD) {
      var cD = Kc.exec(ED.slice(aD, aD + 2));
      return cD ? (DD.U = +cD[0], aD + cD[0].length) : -1
    }

    function Lc(DD, ED, aD) {
      var cD = Kc.exec(ED.slice(aD, aD + 2));
      return cD ? (DD.V = +cD[0], aD + cD[0].length) : -1
    }

    function xc(DD, ED, aD) {
      var cD = Kc.exec(ED.slice(aD, aD + 2));
      return cD ? (DD.W = +cD[0], aD + cD[0].length) : -1
    }

    function ic(DD, ED, aD) {
      var cD = Kc.exec(ED.slice(aD, aD + 4));
      return cD ? (DD.y = +cD[0], aD + cD[0].length) : -1
    }

    function zc(DD, ED, aD) {
      var cD = Kc.exec(ED.slice(aD, aD + 2));
      return cD ? (DD.y = +cD[0] + (+cD[0] > 68 ? 1900 : 2e3), aD + cD[0].length) : -1
    }

    function fc(DD, ED, aD) {
      var cD = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(ED.slice(aD, aD + 6));
      return cD ? (DD.Z = cD[1] ? 0 : -(cD[2] + (cD[3] || "00")), aD + cD[0].length) : -1
    }

    function lc(DD, ED, aD) {
      var cD = Kc.exec(ED.slice(aD, aD + 1));
      return cD ? (DD.q = 3 * cD[0] - 3, aD + cD[0].length) : -1
    }

    function hc(DD, ED, aD) {
      var cD = Kc.exec(ED.slice(aD, aD + 2));
      return cD ? (DD.m = cD[0] - 1, aD + cD[0].length) : -1
    }

    function Yc(DD, ED, aD) {
      var cD = Kc.exec(ED.slice(aD, aD + 2));
      return cD ? (DD.d = +cD[0], aD + cD[0].length) : -1
    }

    function Uc(DD, ED, aD) {
      var cD = Kc.exec(ED.slice(aD, aD + 3));
      return cD ? (DD.m = 0, DD.d = +cD[0], aD + cD[0].length) : -1
    }

    function pc(DD, ED, aD) {
      var cD = Kc.exec(ED.slice(aD, aD + 2));
      return cD ? (DD.H = +cD[0], aD + cD[0].length) : -1
    }

    function gc(DD, ED, aD) {
      var cD = Kc.exec(ED.slice(aD, aD + 2));
      return cD ? (DD.M = +cD[0], aD + cD[0].length) : -1
    }

    function Zc(DD, ED, aD) {
      var cD = Kc.exec(ED.slice(aD, aD + 2));
      return cD ? (DD.S = +cD[0], aD + cD[0].length) : -1
    }

    function Oc(DD, ED, aD) {
      var cD = Kc.exec(ED.slice(aD, aD + 3));
      return cD ? (DD.L = +cD[0], aD + cD[0].length) : -1
    }

    function dc(DD, ED, aD) {
      var cD = Kc.exec(ED.slice(aD, aD + 6));
      return cD ? (DD.L = Math.floor(cD[0] / 1e3), aD + cD[0].length) : -1
    }

    function Dm(DD, ED, aD) {
      var cD = Hc.exec(ED.slice(aD, aD + 1));
      return cD ? aD + cD[0].length : -1
    }

    function Em(DD, ED, aD) {
      var cD = Kc.exec(ED.slice(aD));
      return cD ? (DD.Q = +cD[0], aD + cD[0].length) : -1
    }

    function am(DD, ED, aD) {
      var cD = Kc.exec(ED.slice(aD));
      return cD ? (DD.s = +cD[0], aD + cD[0].length) : -1
    }

    function cm(DD, ED) {
      return rc(DD.getDate(), ED, 2)
    }

    function mm(DD, ED) {
      return rc(DD.getHours(), ED, 2)
    }

    function km(DD, ED) {
      return rc(DD.getHours() % 12 || 12, ED, 2)
    }

    function Tm(DD, ED) {
      return rc(1 + Ya.count(Cc(DD), DD), ED, 3)
    }

    function nm(DD, ED) {
      return rc(DD.getMilliseconds(), ED, 3)
    }

    function sm(DD, ED) {
      return nm(DD, ED) + "000"
    }

    function Im(DD, ED) {
      return rc(DD.getMonth() + 1, ED, 2)
    }

    function um(DD, ED) {
      return rc(DD.getMinutes(), ED, 2)
    }

    function ym(DD, ED) {
      return rc(DD.getSeconds(), ED, 2)
    }

    function Sm(DD) {
      var ED = DD.getDay();
      return 0 === ED ? 7 : ED
    }

    function Cm(DD, ED) {
      return rc(Za.count(Cc(DD) - 1, DD), ED, 2)
    }

    function Fm(DD) {
      var ED = DD.getDay();
      return ED >= 4 || 0 === ED ? Ec(DD) : Ec.ceil(DD)
    }

    function jm(DD, ED) {
      return DD = Fm(DD), rc(Ec.count(Cc(DD), DD) + (4 === Cc(DD).getDay()), ED, 2)
    }

    function Vm(DD) {
      return DD.getDay()
    }

    function em(DD, ED) {
      return rc(Oa.count(Cc(DD) - 1, DD), ED, 2)
    }

    function bm(DD, ED) {
      return rc(DD.getFullYear() % 100, ED, 2)
    }

    function Wm(DD, ED) {
      return rc((DD = Fm(DD)).getFullYear() % 100, ED, 2)
    }

    function wm(DD, ED) {
      return rc(DD.getFullYear() % 1e4, ED, 4)
    }

    function Mm(DD, ED) {
      var aD = DD.getDay();
      return rc((DD = aD >= 4 || 0 === aD ? Ec(DD) : Ec.ceil(DD)).getFullYear() % 1e4, ED, 4)
    }

    function Am(DD) {
      var ED = DD.getTimezoneOffset();
      return (ED > 0 ? "-" : (ED *= -1, "+")) + rc(ED / 60 | 0, "0", 2) + rc(ED % 60, "0", 2)
    }

    function Pm(DD, ED) {
      return rc(DD.getUTCDate(), ED, 2)
    }

    function Nm(DD, ED) {
      return rc(DD.getUTCHours(), ED, 2)
    }

    function Gm(DD, ED) {
      return rc(DD.getUTCHours() % 12 || 12, ED, 2)
    }

    function tm(DD, ED) {
      return rc(1 + Ua.count(Fc(DD), DD), ED, 3)
    }

    function Km(DD, ED) {
      return rc(DD.getUTCMilliseconds(), ED, 3)
    }

    function Hm(DD, ED) {
      return Km(DD, ED) + "000"
    }

    function Qm(DD, ED) {
      return rc(DD.getUTCMonth() + 1, ED, 2)
    }

    function rm(DD, ED) {
      return rc(DD.getUTCMinutes(), ED, 2)
    }

    function qm(DD, ED) {
      return rc(DD.getUTCSeconds(), ED, 2)
    }

    function Bm(DD) {
      var ED = DD.getUTCDay();
      return 0 === ED ? 7 : ED
    }

    function Jm(DD, ED) {
      return rc(kc.count(Fc(DD) - 1, DD), ED, 2)
    }

    function Rm(DD) {
      var ED = DD.getUTCDay();
      return ED >= 4 || 0 === ED ? sc(DD) : sc.ceil(DD)
    }

    function Xm(DD, ED) {
      return DD = Rm(DD), rc(sc.count(Fc(DD), DD) + (4 === Fc(DD).getUTCDay()), ED, 2)
    }

    function om(DD) {
      return DD.getUTCDay()
    }

    function Lm(DD, ED) {
      return rc(Tc.count(Fc(DD) - 1, DD), ED, 2)
    }

    function xm(DD, ED) {
      return rc(DD.getUTCFullYear() % 100, ED, 2)
    }

    function im(DD, ED) {
      return rc((DD = Rm(DD)).getUTCFullYear() % 100, ED, 2)
    }

    function zm(DD, ED) {
      return rc(DD.getUTCFullYear() % 1e4, ED, 4)
    }

    function fm(DD, ED) {
      var aD = DD.getUTCDay();
      return rc((DD = aD >= 4 || 0 === aD ? sc(DD) : sc.ceil(DD)).getUTCFullYear() % 1e4, ED, 4)
    }

    function lm() {
      return "+0000"
    }

    function hm() {
      return "%"
    }

    function Ym(DD) {
      return +DD
    }

    function Um(DD) {
      return Math.floor(+DD / 1e3)
    }

    function pm(DD) {
      return new Date(DD)
    }

    function gm(DD) {
      return DD instanceof Date ? +DD : +new Date(+DD)
    }

    function Zm(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD) {
      var ID = tE(),
        uD = ID.invert,
        yD = ID.domain,
        SD = sD(".%L"),
        CD = sD(":%S"),
        FD = sD("%I:%M"),
        jD = sD("%I %p"),
        VD = sD("%a %d"),
        eD = sD("%b %d"),
        bD = sD("%B"),
        WD = sD("%Y");

      function wD(DD) {
        return (nD(DD) < DD ? SD : vD(DD) < DD ? CD : TD(DD) < DD ? FD : kD(DD) < DD ? jD : cD(DD) < DD ? mD(DD) < DD ? VD : eD : aD(DD) < DD ? bD : WD)(DD)
      }
      return ID.invert = function(DD) {
        return new Date(uD(DD))
      }, ID.domain = function(DD) {
        return arguments.length ? yD(Array.from(DD, gm)) : yD().map(pm)
      }, ID.ticks = function(ED) {
        var aD = yD();
        return DD(aD[0], aD[aD.length - 1], null == ED ? 10 : ED)
      }, ID.tickFormat = function(DD, ED) {
        return null == ED ? wD : sD(ED)
      }, ID.nice = function(DD) {
        var aD = yD();
        return DD && "function" === typeof DD.range || (DD = ED(aD[0], aD[aD.length - 1], null == DD ? 10 : DD)), DD ? yD(gE(aD, DD)) : ID
      }, ID.copy = function() {
        return NE(ID, Zm(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD))
      }, ID
    }

    function Om() {
      return HE.d.apply(Zm(bc, Wc, Cc, yc, Za, Ya, la, za, ia, Nc).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function dm() {
      return HE.d.apply(Zm(Vc, ec, Fc, Sc, kc, Ua, ha, fa, ia, Gc).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function Dk() {
      var DD, ED, aD, cD, mD, kD = 0,
        TD = 1,
        vD = wE,
        nD = !1;

      function sD(ED) {
        return null == ED || isNaN(ED = +ED) ? mD : vD(0 === aD ? .5 : (ED = (cD(ED) - DD) * aD, nD ? Math.max(0, Math.min(1, ED)) : ED))
      }

      function ID(DD) {
        return function(ED) {
          var aD, cD;
          return arguments.length ? ([aD, cD] = ED, vD = DD(aD, cD), sD) : [vD(0), vD(1)]
        }
      }
      return sD.domain = function(mD) {
          return arguments.length ? ([kD, TD] = mD, DD = cD(kD = +kD), ED = cD(TD = +TD), aD = DD === ED ? 0 : 1 / (ED - DD), sD) : [kD, TD]
        }, sD.clamp = function(DD) {
          return arguments.length ? (nD = !!DD, sD) : nD
        }, sD.interpolator = function(DD) {
          return arguments.length ? (vD = DD, sD) : vD
        }, sD.range = ID(VE), sD.rangeRound = ID(eE), sD.unknown = function(DD) {
          return arguments.length ? (mD = DD, sD) : mD
        },
        function(mD) {
          return cD = mD, DD = mD(kD), ED = mD(TD), aD = DD === ED ? 0 : 1 / (ED - DD), sD
        }
    }

    function Ek(DD, ED) {
      return ED.domain(DD.domain()).interpolator(DD.interpolator()).clamp(DD.clamp()).unknown(DD.unknown())
    }

    function ak() {
      var DD = YE(Dk()(wE));
      return DD.copy = function() {
        return Ek(DD, ak())
      }, HE.b.apply(DD, arguments)
    }

    function ck() {
      var DD = ca(Dk()).domain([1, 10]);
      return DD.copy = function() {
        return Ek(DD, ck()).base(DD.base())
      }, HE.b.apply(DD, arguments)
    }

    function mk() {
      var DD = va(Dk());
      return DD.copy = function() {
        return Ek(DD, mk()).constant(DD.constant())
      }, HE.b.apply(DD, arguments)
    }

    function kk() {
      var DD = Sa(Dk());
      return DD.copy = function() {
        return Ek(DD, kk()).exponent(DD.exponent())
      }, HE.b.apply(DD, arguments)
    }

    function Tk() {
      return kk.apply(null, arguments).exponent(.5)
    }

    function vk() {
      var DD = [],
        ED = wE;

      function aD(aD) {
        if (null != aD && !isNaN(aD = +aD)) return ED((bD(DD, aD, 1) - 1) / (DD.length - 1))
      }
      return aD.domain = function(ED) {
        if (!arguments.length) return DD.slice();
        DD = [];
        for (let aD of ED) null == aD || isNaN(aD = +aD) || DD.push(aD);
        return DD.sort(yD), aD
      }, aD.interpolator = function(DD) {
        return arguments.length ? (ED = DD, aD) : ED
      }, aD.range = function() {
        return DD.map(((aD, cD) => ED(cD / (DD.length - 1))))
      }, aD.quantiles = function(ED) {
        return Array.from({
          length: ED + 1
        }, ((aD, cD) => Pa(DD, cD / ED)))
      }, aD.copy = function() {
        return vk(ED).domain(DD)
      }, HE.b.apply(aD, arguments)
    }

    function nk() {
      var DD, ED, aD, cD, mD, kD, TD, vD = 0,
        nD = .5,
        sD = 1,
        ID = 1,
        uD = wE,
        yD = !1;

      function SD(DD) {
        return isNaN(DD = +DD) ? TD : (DD = .5 + ((DD = +kD(DD)) - ED) * (ID * DD < ID * ED ? cD : mD), uD(yD ? Math.max(0, Math.min(1, DD)) : DD))
      }

      function CD(DD) {
        return function(ED) {
          var aD, cD, mD;
          return arguments.length ? ([aD, cD, mD] = ED, uD = function(DD, ED) {
            void 0 === ED && (ED = DD, DD = VE);
            for (var aD = 0, cD = ED.length - 1, mD = ED[0], kD = new Array(cD < 0 ? 0 : cD); aD < cD;) kD[aD] = DD(mD, mD = ED[++aD]);
            return function(DD) {
              var ED = Math.max(0, Math.min(cD - 1, Math.floor(DD *= cD)));
              return kD[ED](DD - ED)
            }
          }(DD, [aD, cD, mD]), SD) : [uD(0), uD(.5), uD(1)]
        }
      }
      return SD.domain = function(TD) {
          return arguments.length ? ([vD, nD, sD] = TD, DD = kD(vD = +vD), ED = kD(nD = +nD), aD = kD(sD = +sD), cD = DD === ED ? 0 : .5 / (ED - DD), mD = ED === aD ? 0 : .5 / (aD - ED), ID = ED < DD ? -1 : 1, SD) : [vD, nD, sD]
        }, SD.clamp = function(DD) {
          return arguments.length ? (yD = !!DD, SD) : yD
        }, SD.interpolator = function(DD) {
          return arguments.length ? (uD = DD, SD) : uD
        }, SD.range = CD(VE), SD.rangeRound = CD(eE), SD.unknown = function(DD) {
          return arguments.length ? (TD = DD, SD) : TD
        },
        function(TD) {
          return kD = TD, DD = TD(vD), ED = TD(nD), aD = TD(sD), cD = DD === ED ? 0 : .5 / (ED - DD), mD = ED === aD ? 0 : .5 / (aD - ED), ID = ED < DD ? -1 : 1, SD
        }
    }

    function sk() {
      var DD = YE(nk()(wE));
      return DD.copy = function() {
        return Ek(DD, sk())
      }, HE.b.apply(DD, arguments)
    }

    function Ik() {
      var DD = ca(nk()).domain([.1, 1, 10]);
      return DD.copy = function() {
        return Ek(DD, Ik()).base(DD.base())
      }, HE.b.apply(DD, arguments)
    }

    function uk() {
      var DD = va(nk());
      return DD.copy = function() {
        return Ek(DD, uk()).constant(DD.constant())
      }, HE.b.apply(DD, arguments)
    }

    function yk() {
      var DD = Sa(nk());
      return DD.copy = function() {
        return Ek(DD, yk()).exponent(DD.exponent())
      }, HE.b.apply(DD, arguments)
    }

    function Sk() {
      return yk.apply(null, arguments).exponent(.5)
    }

    function Ck(DD, ED) {
      if ((mD = DD.length) > 1)
        for (var aD, cD, mD, kD = 1, TD = DD[ED[0]], vD = TD.length; kD < mD; ++kD)
          for (cD = TD, TD = DD[ED[kD]], aD = 0; aD < vD; ++aD) TD[aD][1] += TD[aD][0] = isNaN(cD[aD][1]) ? cD[aD][0] : cD[aD][1]
    }! function(DD) {
      Pc = function(DD) {
        var ED = DD.dateTime,
          aD = DD.date,
          cD = DD.time,
          mD = DD.periods,
          kD = DD.days,
          TD = DD.shortDays,
          vD = DD.months,
          nD = DD.shortMonths,
          sD = Bc(mD),
          ID = Jc(mD),
          uD = Bc(kD),
          yD = Jc(kD),
          SD = Bc(TD),
          CD = Jc(TD),
          FD = Bc(vD),
          jD = Jc(vD),
          VD = Bc(nD),
          eD = Jc(nD),
          bD = {
            a: function(DD) {
              return TD[DD.getDay()]
            },
            A: function(DD) {
              return kD[DD.getDay()]
            },
            b: function(DD) {
              return nD[DD.getMonth()]
            },
            B: function(DD) {
              return vD[DD.getMonth()]
            },
            c: null,
            d: cm,
            e: cm,
            f: sm,
            g: Wm,
            G: Mm,
            H: mm,
            I: km,
            j: Tm,
            L: nm,
            m: Im,
            M: um,
            p: function(DD) {
              return mD[+(DD.getHours() >= 12)]
            },
            q: function(DD) {
              return 1 + ~~(DD.getMonth() / 3)
            },
            Q: Ym,
            s: Um,
            S: ym,
            u: Sm,
            U: Cm,
            V: jm,
            w: Vm,
            W: em,
            x: null,
            X: null,
            y: bm,
            Y: wm,
            Z: Am,
            "%": hm
          },
          WD = {
            a: function(DD) {
              return TD[DD.getUTCDay()]
            },
            A: function(DD) {
              return kD[DD.getUTCDay()]
            },
            b: function(DD) {
              return nD[DD.getUTCMonth()]
            },
            B: function(DD) {
              return vD[DD.getUTCMonth()]
            },
            c: null,
            d: Pm,
            e: Pm,
            f: Hm,
            g: im,
            G: fm,
            H: Nm,
            I: Gm,
            j: tm,
            L: Km,
            m: Qm,
            M: rm,
            p: function(DD) {
              return mD[+(DD.getUTCHours() >= 12)]
            },
            q: function(DD) {
              return 1 + ~~(DD.getUTCMonth() / 3)
            },
            Q: Ym,
            s: Um,
            S: qm,
            u: Bm,
            U: Jm,
            V: Xm,
            w: om,
            W: Lm,
            x: null,
            X: null,
            y: xm,
            Y: zm,
            Z: lm,
            "%": hm
          },
          wD = {
            a: function(DD, ED, aD) {
              var cD = SD.exec(ED.slice(aD));
              return cD ? (DD.w = CD.get(cD[0].toLowerCase()), aD + cD[0].length) : -1
            },
            A: function(DD, ED, aD) {
              var cD = uD.exec(ED.slice(aD));
              return cD ? (DD.w = yD.get(cD[0].toLowerCase()), aD + cD[0].length) : -1
            },
            b: function(DD, ED, aD) {
              var cD = VD.exec(ED.slice(aD));
              return cD ? (DD.m = eD.get(cD[0].toLowerCase()), aD + cD[0].length) : -1
            },
            B: function(DD, ED, aD) {
              var cD = FD.exec(ED.slice(aD));
              return cD ? (DD.m = jD.get(cD[0].toLowerCase()), aD + cD[0].length) : -1
            },
            c: function(DD, aD, cD) {
              return PD(DD, ED, aD, cD)
            },
            d: Yc,
            e: Yc,
            f: dc,
            g: zc,
            G: ic,
            H: pc,
            I: pc,
            j: Uc,
            L: Oc,
            m: hc,
            M: gc,
            p: function(DD, ED, aD) {
              var cD = sD.exec(ED.slice(aD));
              return cD ? (DD.p = ID.get(cD[0].toLowerCase()), aD + cD[0].length) : -1
            },
            q: lc,
            Q: Em,
            s: am,
            S: Zc,
            u: Xc,
            U: oc,
            V: Lc,
            w: Rc,
            W: xc,
            x: function(DD, ED, cD) {
              return PD(DD, aD, ED, cD)
            },
            X: function(DD, ED, aD) {
              return PD(DD, cD, ED, aD)
            },
            y: zc,
            Y: ic,
            Z: fc,
            "%": Dm
          };

        function MD(DD, ED) {
          return function(aD) {
            var cD, mD, kD, TD = [],
              vD = -1,
              nD = 0,
              sD = DD.length;
            for (aD instanceof Date || (aD = new Date(+aD)); ++vD < sD;) 37 === DD.charCodeAt(vD) && (TD.push(DD.slice(nD, vD)), null != (mD = tc[cD = DD.charAt(++vD)]) ? cD = DD.charAt(++vD) : mD = "e" === cD ? " " : "0", (kD = ED[cD]) && (cD = kD(aD, mD)), TD.push(cD), nD = vD + 1);
            return TD.push(DD.slice(nD, vD)), TD.join("")
          }
        }

        function AD(DD, ED) {
          return function(aD) {
            var cD, mD, kD = Ac(1900, void 0, 1);
            if (PD(kD, DD, aD += "", 0) != aD.length) return null;
            if ("Q" in kD) return new Date(kD.Q);
            if ("s" in kD) return new Date(1e3 * kD.s + ("L" in kD ? kD.L : 0));
            if (ED && !("Z" in kD) && (kD.Z = 0), "p" in kD && (kD.H = kD.H % 12 + 12 * kD.p), void 0 === kD.m && (kD.m = "q" in kD ? kD.q : 0), "V" in kD) {
              if (kD.V < 1 || kD.V > 53) return null;
              "w" in kD || (kD.w = 1), "Z" in kD ? (mD = (cD = Mc(Ac(kD.y, 0, 1))).getUTCDay(), cD = mD > 4 || 0 === mD ? Tc.ceil(cD) : Tc(cD), cD = Ua.offset(cD, 7 * (kD.V - 1)), kD.y = cD.getUTCFullYear(), kD.m = cD.getUTCMonth(), kD.d = cD.getUTCDate() + (kD.w + 6) % 7) : (mD = (cD = wc(Ac(kD.y, 0, 1))).getDay(), cD = mD > 4 || 0 === mD ? Oa.ceil(cD) : Oa(cD), cD = Ya.offset(cD, 7 * (kD.V - 1)), kD.y = cD.getFullYear(), kD.m = cD.getMonth(), kD.d = cD.getDate() + (kD.w + 6) % 7)
            } else("W" in kD || "U" in kD) && ("w" in kD || (kD.w = "u" in kD ? kD.u % 7 : "W" in kD ? 1 : 0), mD = "Z" in kD ? Mc(Ac(kD.y, 0, 1)).getUTCDay() : wc(Ac(kD.y, 0, 1)).getDay(), kD.m = 0, kD.d = "W" in kD ? (kD.w + 6) % 7 + 7 * kD.W - (mD + 5) % 7 : kD.w + 7 * kD.U - (mD + 6) % 7);
            return "Z" in kD ? (kD.H += kD.Z / 100 | 0, kD.M += kD.Z % 100, Mc(kD)) : wc(kD)
          }
        }

        function PD(DD, ED, aD, cD) {
          for (var mD, kD, TD = 0, vD = ED.length, nD = aD.length; TD < vD;) {
            if (cD >= nD) return -1;
            if (37 === (mD = ED.charCodeAt(TD++))) {
              if (mD = ED.charAt(TD++), !(kD = wD[mD in tc ? ED.charAt(TD++) : mD]) || (cD = kD(DD, aD, cD)) < 0) return -1
            } else if (mD != aD.charCodeAt(cD++)) return -1
          }
          return cD
        }
        return bD.x = MD(aD, bD), bD.X = MD(cD, bD), bD.c = MD(ED, bD), WD.x = MD(aD, WD), WD.X = MD(cD, WD), WD.c = MD(ED, WD), {
          format: function(DD) {
            var ED = MD(DD += "", bD);
            return ED.toString = function() {
              return DD
            }, ED
          },
          parse: function(DD) {
            var ED = AD(DD += "", !1);
            return ED.toString = function() {
              return DD
            }, ED
          },
          utcFormat: function(DD) {
            var ED = MD(DD += "", WD);
            return ED.toString = function() {
              return DD
            }, ED
          },
          utcParse: function(DD) {
            var ED = AD(DD += "", !0);
            return ED.toString = function() {
              return DD
            }, ED
          }
        }
      }(DD), Nc = Pc.format, Pc.parse, Gc = Pc.utcFormat, Pc.utcParse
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
    var Fk = aD(10025),
      jk = aD(9898);

    function Vk(DD) {
      for (var ED = DD.length, aD = new Array(ED); --ED >= 0;) aD[ED] = ED;
      return aD
    }

    function ek(DD, ED) {
      return DD[ED]
    }

    function bk(DD) {
      const ED = [];
      return ED.key = DD, ED
    }
    var Wk = aD(9967),
      wk = aD.n(Wk),
      Mk = aD(9982),
      Ak = aD.n(Mk),
      Pk = aD(9241),
      Nk = aD.n(Pk),
      Gk = aD(9091),
      tk = aD.n(Gk),
      Kk = aD(8972),
      Hk = aD.n(Kk),
      Qk = aD(9003),
      rk = aD.n(Qk),
      qk = aD(9993),
      Bk = aD.n(qk),
      Jk = aD(8985),
      Rk = aD.n(Jk),
      Xk = aD(9844),
      Lk = aD.n(Xk),
      xk = aD(10003),
      ik = aD.n(xk),
      zk = aD(9339),
      fk = aD.n(zk),
      lk = aD(10011),
      hk = aD.n(lk);

    function Yk(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return Uk(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(DD)) return Array.from(DD)
      }(DD) || function(DD, ED) {
        if (!DD) return;
        if ("string" === typeof DD) return Uk(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === aD && DD.constructor && (aD = DD.constructor.name);
        if ("Map" === aD || "Set" === aD) return Array.from(DD);
        if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return Uk(DD, ED)
      }(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Uk(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }
    var pk = function(DD) {
        return DD
      },
      gk = {
        "@@functional/placeholder": !0
      },
      Zk = function(DD) {
        return DD === gk
      },
      Ok = function(DD) {
        return function ED() {
          return 0 === arguments.length || 1 === arguments.length && Zk(arguments.length <= 0 ? void 0 : arguments[0]) ? ED : DD.apply(void 0, arguments)
        }
      },
      dk = function DD(ED, aD) {
        return 1 === ED ? aD : Ok((function() {
          for (var cD = arguments.length, mD = new Array(cD), kD = 0; kD < cD; kD++) mD[kD] = arguments[kD];
          var TD = mD.filter((function(DD) {
            return DD !== gk
          })).length;
          return TD >= ED ? aD.apply(void 0, mD) : DD(ED - TD, Ok((function() {
            for (var DD = arguments.length, ED = new Array(DD), cD = 0; cD < DD; cD++) ED[cD] = arguments[cD];
            var kD = mD.map((function(DD) {
              return Zk(DD) ? ED.shift() : DD
            }));
            return aD.apply(void 0, Yk(kD).concat(ED))
          })))
        }))
      },
      DT = function(DD) {
        return dk(DD.length, DD)
      },
      ET = function(DD, ED) {
        for (var aD = [], cD = DD; cD < ED; ++cD) aD[cD - DD] = cD;
        return aD
      },
      aT = DT((function(DD, ED) {
        return Array.isArray(ED) ? ED.map(DD) : Object.keys(ED).map((function(DD) {
          return ED[DD]
        })).map(DD)
      })),
      cT = function() {
        for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
        if (!ED.length) return pk;
        var cD = ED.reverse(),
          mD = cD[0],
          kD = cD.slice(1);
        return function() {
          return kD.reduce((function(DD, ED) {
            return ED(DD)
          }), mD.apply(void 0, arguments))
        }
      },
      mT = function(DD) {
        return Array.isArray(DD) ? DD.reverse() : DD.split("").reverse.join("")
      },
      kT = function(DD) {
        var ED = null,
          aD = null;
        return function() {
          for (var cD = arguments.length, mD = new Array(cD), kD = 0; kD < cD; kD++) mD[kD] = arguments[kD];
          return ED && mD.every((function(DD, aD) {
            return DD === ED[aD]
          })) ? aD : (ED = mD, aD = DD.apply(void 0, mD))
        }
      };
    const TT = {
      rangeStep: function(DD, ED, aD) {
        for (var cD = new(hk())(DD), mD = 0, kD = []; cD.lt(ED) && mD < 1e5;) kD.push(cD.toNumber()), cD = cD.add(aD), mD++;
        return kD
      },
      getDigitCount: function(DD) {
        return 0 === DD ? 1 : Math.floor(new(hk())(DD).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: DT((function(DD, ED, aD) {
        var cD = +DD;
        return cD + aD * (+ED - cD)
      })),
      uninterpolateNumber: DT((function(DD, ED, aD) {
        var cD = ED - +DD;
        return (aD - DD) / (cD = cD || 1 / 0)
      })),
      uninterpolateTruncation: DT((function(DD, ED, aD) {
        var cD = ED - +DD;
        return cD = cD || 1 / 0, Math.max(0, Math.min(1, (aD - DD) / cD))
      }))
    };

    function vT(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return IT(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(DD)) return Array.from(DD)
      }(DD) || sT(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function nT(DD, ED) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, ED) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(DD))) return;
        var aD = [],
          cD = !0,
          mD = !1,
          kD = void 0;
        try {
          for (var TD, vD = DD[Symbol.iterator](); !(cD = (TD = vD.next()).done) && (aD.push(TD.value), !ED || aD.length !== ED); cD = !0);
        } catch (nD) {
          mD = !0, kD = nD
        } finally {
          try {
            cD || null == vD.return || vD.return()
          } finally {
            if (mD) throw kD
          }
        }
        return aD
      }(DD, ED) || sT(DD, ED) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sT(DD, ED) {
      if (DD) {
        if ("string" === typeof DD) return IT(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        return "Object" === aD && DD.constructor && (aD = DD.constructor.name), "Map" === aD || "Set" === aD ? Array.from(DD) : "Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD) ? IT(DD, ED) : void 0
      }
    }

    function IT(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }

    function uT(DD) {
      var ED = nT(DD, 2),
        aD = ED[0],
        cD = ED[1],
        mD = aD,
        kD = cD;
      return aD > cD && (mD = cD, kD = aD), [mD, kD]
    }

    function yT(DD, ED, aD) {
      if (DD.lte(0)) return new(hk())(0);
      var cD = TT.getDigitCount(DD.toNumber()),
        mD = new(hk())(10).pow(cD),
        kD = DD.div(mD),
        TD = 1 !== cD ? .05 : .1,
        vD = new(hk())(Math.ceil(kD.div(TD).toNumber())).add(aD).mul(TD).mul(mD);
      return ED ? vD : new(hk())(Math.ceil(vD))
    }

    function ST(DD, ED, aD) {
      var cD = 1,
        mD = new(hk())(DD);
      if (!mD.isint() && aD) {
        var kD = Math.abs(DD);
        kD < 1 ? (cD = new(hk())(10).pow(TT.getDigitCount(DD) - 1), mD = new(hk())(Math.floor(mD.div(cD).toNumber())).mul(cD)) : kD > 1 && (mD = new(hk())(Math.floor(DD)))
      } else 0 === DD ? mD = new(hk())(Math.floor((ED - 1) / 2)) : aD || (mD = new(hk())(Math.floor(DD)));
      var TD = Math.floor((ED - 1) / 2);
      return cT(aT((function(DD) {
        return mD.add(new(hk())(DD - TD).mul(cD)).toNumber()
      })), ET)(0, ED)
    }

    function CT(DD, ED, aD, cD) {
      var mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((ED - DD) / (aD - 1))) return {
        step: new(hk())(0),
        tickMin: new(hk())(0),
        tickMax: new(hk())(0)
      };
      var kD, TD = yT(new(hk())(ED).sub(DD).div(aD - 1), cD, mD);
      kD = DD <= 0 && ED >= 0 ? new(hk())(0) : (kD = new(hk())(DD).add(ED).div(2)).sub(new(hk())(kD).mod(TD));
      var vD = Math.ceil(kD.sub(DD).div(TD).toNumber()),
        nD = Math.ceil(new(hk())(ED).sub(kD).div(TD).toNumber()),
        sD = vD + nD + 1;
      return sD > aD ? CT(DD, ED, aD, cD, mD + 1) : (sD < aD && (nD = ED > 0 ? nD + (aD - sD) : nD, vD = ED > 0 ? vD : vD + (aD - sD)), {
        step: TD,
        tickMin: kD.sub(new(hk())(vD).mul(TD)),
        tickMax: kD.add(new(hk())(nD).mul(TD))
      })
    }
    var FT = kT((function(DD) {
        var ED = nT(DD, 2),
          aD = ED[0],
          cD = ED[1],
          mD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          kD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          TD = Math.max(mD, 2),
          vD = nT(uT([aD, cD]), 2),
          nD = vD[0],
          sD = vD[1];
        if (nD === -1 / 0 || sD === 1 / 0) {
          var ID = sD === 1 / 0 ? [nD].concat(vT(ET(0, mD - 1).map((function() {
            return 1 / 0
          })))) : [].concat(vT(ET(0, mD - 1).map((function() {
            return -1 / 0
          }))), [sD]);
          return aD > cD ? mT(ID) : ID
        }
        if (nD === sD) return ST(nD, mD, kD);
        var uD = CT(nD, sD, TD, kD),
          yD = uD.step,
          SD = uD.tickMin,
          CD = uD.tickMax,
          FD = TT.rangeStep(SD, CD.add(new(hk())(.1).mul(yD)), yD);
        return aD > cD ? mT(FD) : FD
      })),
      jT = (kT((function(DD) {
        var ED = nT(DD, 2),
          aD = ED[0],
          cD = ED[1],
          mD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          kD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          TD = Math.max(mD, 2),
          vD = nT(uT([aD, cD]), 2),
          nD = vD[0],
          sD = vD[1];
        if (nD === -1 / 0 || sD === 1 / 0) return [aD, cD];
        if (nD === sD) return ST(nD, mD, kD);
        var ID = yT(new(hk())(sD).sub(nD).div(TD - 1), kD, 0),
          uD = cT(aT((function(DD) {
            return new(hk())(nD).add(new(hk())(DD).mul(ID)).toNumber()
          })), ET)(0, TD).filter((function(DD) {
            return DD >= nD && DD <= sD
          }));
        return aD > cD ? mT(uD) : uD
      })), kT((function(DD, ED) {
        var aD = nT(DD, 2),
          cD = aD[0],
          mD = aD[1],
          kD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          TD = nT(uT([cD, mD]), 2),
          vD = TD[0],
          nD = TD[1];
        if (vD === -1 / 0 || nD === 1 / 0) return [cD, mD];
        if (vD === nD) return [vD];
        var sD = Math.max(ED, 2),
          ID = yT(new(hk())(nD).sub(vD).div(sD - 1), kD, 0),
          uD = [].concat(vT(TT.rangeStep(new(hk())(vD), new(hk())(nD).sub(new(hk())(.99).mul(ID)), ID)), [nD]);
        return cD > mD ? mT(uD) : uD
      }))),
      VT = aD(10017),
      eT = aD(8966),
      bT = aD(9258),
      WT = aD(10020);

    function wT(DD) {
      return wT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, wT(DD)
    }

    function MT(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return AT(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || function(DD, ED) {
        if (!DD) return;
        if ("string" === typeof DD) return AT(DD, ED);
        var aD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === aD && DD.constructor && (aD = DD.constructor.name);
        if ("Map" === aD || "Set" === aD) return Array.from(DD);
        if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return AT(DD, ED)
      }(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function AT(DD, ED) {
      (null == ED || ED > DD.length) && (ED = DD.length);
      for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
      return cD
    }

    function PT(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function NT(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? PT(Object(aD), !0).forEach((function(ED) {
          GT(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : PT(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function GT(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != wT(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != wT(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == wT(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }

    function tT(DD, ED, aD) {
      return Nk()(DD) || Nk()(ED) ? aD : (0, eT.C)(ED) ? rk()(DD, ED, aD) : tk()(ED) ? ED(DD) : aD
    }

    function KT(DD, ED, aD, cD) {
      var mD = Bk()(DD, (function(DD) {
        return tT(DD, ED)
      }));
      if ("number" === aD) {
        var kD = mD.filter((function(DD) {
          return (0, eT.E)(DD) || parseFloat(DD)
        }));
        return kD.length ? [Ak()(kD), wk()(kD)] : [1 / 0, -1 / 0]
      }
      return (cD ? mD.filter((function(DD) {
        return !Nk()(DD)
      })) : mD).map((function(DD) {
        return (0, eT.C)(DD) || DD instanceof Date ? DD : ""
      }))
    }
    var HT = function(DD) {
        var ED, aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          cD = arguments.length > 2 ? arguments[2] : void 0,
          mD = arguments.length > 3 ? arguments[3] : void 0,
          kD = -1,
          TD = null !== (ED = null === aD || void 0 === aD ? void 0 : aD.length) && void 0 !== ED ? ED : 0;
        if (TD <= 1) return 0;
        if (mD && "angleAxis" === mD.axisType && Math.abs(Math.abs(mD.range[1] - mD.range[0]) - 360) <= 1e-6)
          for (var vD = mD.range, nD = 0; nD < TD; nD++) {
            var sD = nD > 0 ? cD[nD - 1].coordinate : cD[TD - 1].coordinate,
              ID = cD[nD].coordinate,
              uD = nD >= TD - 1 ? cD[0].coordinate : cD[nD + 1].coordinate,
              yD = void 0;
            if ((0, eT.L)(ID - sD) !== (0, eT.L)(uD - ID)) {
              var SD = [];
              if ((0, eT.L)(uD - ID) === (0, eT.L)(vD[1] - vD[0])) {
                yD = uD;
                var CD = ID + vD[1] - vD[0];
                SD[0] = Math.min(CD, (CD + sD) / 2), SD[1] = Math.max(CD, (CD + sD) / 2)
              } else {
                yD = sD;
                var FD = uD + vD[1] - vD[0];
                SD[0] = Math.min(ID, (FD + ID) / 2), SD[1] = Math.max(ID, (FD + ID) / 2)
              }
              var jD = [Math.min(ID, (yD + ID) / 2), Math.max(ID, (yD + ID) / 2)];
              if (DD > jD[0] && DD <= jD[1] || DD >= SD[0] && DD <= SD[1]) {
                kD = cD[nD].index;
                break
              }
            } else {
              var VD = Math.min(sD, uD),
                eD = Math.max(sD, uD);
              if (DD > (VD + ID) / 2 && DD <= (eD + ID) / 2) {
                kD = cD[nD].index;
                break
              }
            }
          } else
            for (var bD = 0; bD < TD; bD++)
              if (0 === bD && DD <= (aD[bD].coordinate + aD[bD + 1].coordinate) / 2 || bD > 0 && bD < TD - 1 && DD > (aD[bD].coordinate + aD[bD - 1].coordinate) / 2 && DD <= (aD[bD].coordinate + aD[bD + 1].coordinate) / 2 || bD === TD - 1 && DD > (aD[bD].coordinate + aD[bD - 1].coordinate) / 2) {
                kD = aD[bD].index;
                break
              } return kD
      },
      QT = function(DD) {
        var ED, aD, cD = DD.type.displayName,
          mD = null !== (ED = DD.type) && void 0 !== ED && ED.defaultProps ? NT(NT({}, DD.type.defaultProps), DD.props) : DD.props,
          kD = mD.stroke,
          TD = mD.fill;
        switch (cD) {
          case "Line":
            aD = kD;
            break;
          case "Area":
          case "Radar":
            aD = kD && "none" !== kD ? kD : TD;
            break;
          default:
            aD = TD
        }
        return aD
      },
      rT = function(DD) {
        var ED = DD.barSize,
          aD = DD.totalSize,
          cD = DD.stackGroups,
          mD = void 0 === cD ? {} : cD;
        if (!mD) return {};
        for (var kD = {}, TD = Object.keys(mD), vD = 0, nD = TD.length; vD < nD; vD++)
          for (var sD = mD[TD[vD]].stackGroups, ID = Object.keys(sD), uD = 0, yD = ID.length; uD < yD; uD++) {
            var SD = sD[ID[uD]],
              CD = SD.items,
              FD = SD.cateAxisId,
              jD = CD.filter((function(DD) {
                return (0, bT.k)(DD.type).indexOf("Bar") >= 0
              }));
            if (jD && jD.length) {
              var VD = jD[0].type.defaultProps,
                eD = void 0 !== VD ? NT(NT({}, VD), jD[0].props) : jD[0].props,
                bD = eD.barSize,
                WD = eD[FD];
              kD[WD] || (kD[WD] = []);
              var wD = Nk()(bD) ? ED : bD;
              kD[WD].push({
                item: jD[0],
                stackList: jD.slice(1),
                barSize: Nk()(wD) ? void 0 : (0, eT.r)(wD, aD, 0)
              })
            }
          }
        return kD
      },
      qT = function(DD) {
        var ED = DD.barGap,
          aD = DD.barCategoryGap,
          cD = DD.bandSize,
          mD = DD.sizeList,
          kD = void 0 === mD ? [] : mD,
          TD = DD.maxBarSize,
          vD = kD.length;
        if (vD < 1) return null;
        var nD, sD = (0, eT.r)(ED, cD, 0, !0),
          ID = [];
        if (kD[0].barSize === +kD[0].barSize) {
          var uD = !1,
            yD = cD / vD,
            SD = kD.reduce((function(DD, ED) {
              return DD + ED.barSize || 0
            }), 0);
          (SD += (vD - 1) * sD) >= cD && (SD -= (vD - 1) * sD, sD = 0), SD >= cD && yD > 0 && (uD = !0, SD = vD * (yD *= .9));
          var CD = {
            offset: ((cD - SD) / 2 | 0) - sD,
            size: 0
          };
          nD = kD.reduce((function(DD, ED) {
            var aD = {
                item: ED.item,
                position: {
                  offset: CD.offset + CD.size + sD,
                  size: uD ? yD : ED.barSize
                }
              },
              cD = [].concat(MT(DD), [aD]);
            return CD = cD[cD.length - 1].position, ED.stackList && ED.stackList.length && ED.stackList.forEach((function(DD) {
              cD.push({
                item: DD,
                position: CD
              })
            })), cD
          }), ID)
        } else {
          var FD = (0, eT.r)(aD, cD, 0, !0);
          cD - 2 * FD - (vD - 1) * sD <= 0 && (sD = 0);
          var jD = (cD - 2 * FD - (vD - 1) * sD) / vD;
          jD > 1 && (jD >>= 0);
          var VD = TD === +TD ? Math.min(jD, TD) : jD;
          nD = kD.reduce((function(DD, ED, aD) {
            var cD = [].concat(MT(DD), [{
              item: ED.item,
              position: {
                offset: FD + (jD + sD) * aD + (jD - VD) / 2,
                size: VD
              }
            }]);
            return ED.stackList && ED.stackList.length && ED.stackList.forEach((function(DD) {
              cD.push({
                item: DD,
                position: cD[cD.length - 1].position
              })
            })), cD
          }), ID)
        }
        return nD
      },
      BT = function(DD, ED, aD, cD) {
        var mD = aD.children,
          kD = aD.width,
          TD = aD.margin,
          vD = kD - (TD.left || 0) - (TD.right || 0),
          nD = (0, WT.e)({
            children: mD,
            legendWidth: vD
          });
        if (nD) {
          var sD = cD || {},
            ID = sD.width,
            uD = sD.height,
            yD = nD.align,
            SD = nD.verticalAlign,
            CD = nD.layout;
          if (("vertical" === CD || "horizontal" === CD && "middle" === SD) && "center" !== yD && (0, eT.E)(DD[yD])) return NT(NT({}, DD), {}, GT({}, yD, DD[yD] + (ID || 0)));
          if (("horizontal" === CD || "vertical" === CD && "center" === yD) && "middle" !== SD && (0, eT.E)(DD[SD])) return NT(NT({}, DD), {}, GT({}, SD, DD[SD] + (uD || 0)))
        }
        return DD
      },
      JT = function(DD, ED, aD, cD, mD) {
        var kD = ED.props.children,
          TD = (0, bT.f)(kD, VT.c).filter((function(DD) {
            return function(DD, ED, aD) {
              return !!Nk()(ED) || ("horizontal" === DD ? "yAxis" === ED : "vertical" === DD || "x" === aD ? "xAxis" === ED : "y" !== aD || "yAxis" === ED)
            }(cD, mD, DD.props.direction)
          }));
        if (TD && TD.length) {
          var vD = TD.map((function(DD) {
            return DD.props.dataKey
          }));
          return DD.reduce((function(DD, ED) {
            var cD = tT(ED, aD);
            if (Nk()(cD)) return DD;
            var mD = Array.isArray(cD) ? [Ak()(cD), wk()(cD)] : [cD, cD],
              kD = vD.reduce((function(DD, aD) {
                var cD = tT(ED, aD, 0),
                  kD = mD[0] - Math.abs(Array.isArray(cD) ? cD[0] : cD),
                  TD = mD[1] + Math.abs(Array.isArray(cD) ? cD[1] : cD);
                return [Math.min(kD, DD[0]), Math.max(TD, DD[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(kD[0], DD[0]), Math.max(kD[1], DD[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      RT = function(DD, ED, aD, cD, mD) {
        var kD = ED.map((function(ED) {
          return JT(DD, ED, aD, mD, cD)
        })).filter((function(DD) {
          return !Nk()(DD)
        }));
        return kD && kD.length ? kD.reduce((function(DD, ED) {
          return [Math.min(DD[0], ED[0]), Math.max(DD[1], ED[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      XT = function(DD, ED, aD, cD, mD) {
        var kD = ED.map((function(ED) {
          var kD = ED.props.dataKey;
          return "number" === aD && kD && JT(DD, ED, kD, cD) || KT(DD, kD, aD, mD)
        }));
        if ("number" === aD) return kD.reduce((function(DD, ED) {
          return [Math.min(DD[0], ED[0]), Math.max(DD[1], ED[1])]
        }), [1 / 0, -1 / 0]);
        var TD = {};
        return kD.reduce((function(DD, ED) {
          for (var aD = 0, cD = ED.length; aD < cD; aD++) TD[ED[aD]] || (TD[ED[aD]] = !0, DD.push(ED[aD]));
          return DD
        }), [])
      },
      oT = function(DD, ED) {
        return "horizontal" === DD && "xAxis" === ED || "vertical" === DD && "yAxis" === ED || "centric" === DD && "angleAxis" === ED || "radial" === DD && "radiusAxis" === ED
      },
      LT = function(DD, ED, aD, cD) {
        if (cD) return DD.map((function(DD) {
          return DD.coordinate
        }));
        var mD, kD, TD = DD.map((function(DD) {
          return DD.coordinate === ED && (mD = !0), DD.coordinate === aD && (kD = !0), DD.coordinate
        }));
        return mD || TD.push(ED), kD || TD.push(aD), TD
      },
      xT = function(DD, ED, aD) {
        if (!DD) return null;
        var cD = DD.scale,
          mD = DD.duplicateDomain,
          kD = DD.type,
          TD = DD.range,
          vD = "scaleBand" === DD.realScaleType ? cD.bandwidth() / 2 : 2,
          nD = (ED || aD) && "category" === kD && cD.bandwidth ? cD.bandwidth() / vD : 0;
        return nD = "angleAxis" === DD.axisType && (null === TD || void 0 === TD ? void 0 : TD.length) >= 2 ? 2 * (0, eT.L)(TD[0] - TD[1]) * nD : nD, ED && (DD.ticks || DD.niceTicks) ? (DD.ticks || DD.niceTicks).map((function(DD) {
          var ED = mD ? mD.indexOf(DD) : DD;
          return {
            coordinate: cD(ED) + nD,
            value: DD,
            offset: nD
          }
        })).filter((function(DD) {
          return !Rk()(DD.coordinate)
        })) : DD.isCategorical && DD.categoricalDomain ? DD.categoricalDomain.map((function(DD, ED) {
          return {
            coordinate: cD(DD) + nD,
            value: DD,
            index: ED,
            offset: nD
          }
        })) : cD.ticks && !aD ? cD.ticks(DD.tickCount).map((function(DD) {
          return {
            coordinate: cD(DD) + nD,
            value: DD,
            offset: nD
          }
        })) : cD.domain().map((function(DD, ED) {
          return {
            coordinate: cD(DD) + nD,
            value: mD ? mD[DD] : DD,
            index: ED,
            offset: nD
          }
        }))
      },
      iT = new WeakMap,
      zT = function(DD, ED) {
        if ("function" !== typeof ED) return DD;
        iT.has(DD) || iT.set(DD, new WeakMap);
        var aD = iT.get(DD);
        if (aD.has(ED)) return aD.get(ED);
        var cD = function() {
          DD.apply(void 0, arguments), ED.apply(void 0, arguments)
        };
        return aD.set(ED, cD), cD
      },
      fT = function(DD, ED, aD) {
        var kD = DD.scale,
          TD = DD.type,
          vD = DD.layout,
          nD = DD.axisType;
        if ("auto" === kD) return "radial" === vD && "radiusAxis" === nD ? {
          scale: mD.e(),
          realScaleType: "band"
        } : "radial" === vD && "angleAxis" === nD ? {
          scale: UE(),
          realScaleType: "linear"
        } : "category" === TD && ED && (ED.indexOf("LineChart") >= 0 || ED.indexOf("AreaChart") >= 0 || ED.indexOf("ComposedChart") >= 0 && !aD) ? {
          scale: mD.h(),
          realScaleType: "point"
        } : "category" === TD ? {
          scale: mD.e(),
          realScaleType: "band"
        } : {
          scale: UE(),
          realScaleType: "linear"
        };
        if (Hk()(kD)) {
          var sD = "scale".concat(Lk()(kD));
          return {
            scale: (cD[sD] || mD.h)(),
            realScaleType: cD[sD] ? sD : "point"
          }
        }
        return tk()(kD) ? {
          scale: kD
        } : {
          scale: mD.h(),
          realScaleType: "point"
        }
      },
      lT = 1e-4,
      hT = function(DD) {
        var ED = DD.domain();
        if (ED && !(ED.length <= 2)) {
          var aD = ED.length,
            cD = DD.range(),
            mD = Math.min(cD[0], cD[1]) - lT,
            kD = Math.max(cD[0], cD[1]) + lT,
            TD = DD(ED[0]),
            vD = DD(ED[aD - 1]);
          (TD < mD || TD > kD || vD < mD || vD > kD) && DD.domain([ED[0], ED[aD - 1]])
        }
      },
      YT = function(DD, ED) {
        if (!DD) return null;
        for (var aD = 0, cD = DD.length; aD < cD; aD++)
          if (DD[aD].item === ED) return DD[aD].position;
        return null
      },
      UT = function(DD, ED) {
        if (!ED || 2 !== ED.length || !(0, eT.E)(ED[0]) || !(0, eT.E)(ED[1])) return DD;
        var aD = Math.min(ED[0], ED[1]),
          cD = Math.max(ED[0], ED[1]),
          mD = [DD[0], DD[1]];
        return (!(0, eT.E)(DD[0]) || DD[0] < aD) && (mD[0] = aD), (!(0, eT.E)(DD[1]) || DD[1] > cD) && (mD[1] = cD), mD[0] > cD && (mD[0] = cD), mD[1] < aD && (mD[1] = aD), mD
      },
      pT = {
        sign: function(DD) {
          var ED = DD.length;
          if (!(ED <= 0))
            for (var aD = 0, cD = DD[0].length; aD < cD; ++aD)
              for (var mD = 0, kD = 0, TD = 0; TD < ED; ++TD) {
                var vD = Rk()(DD[TD][aD][1]) ? DD[TD][aD][0] : DD[TD][aD][1];
                vD >= 0 ? (DD[TD][aD][0] = mD, DD[TD][aD][1] = mD + vD, mD = DD[TD][aD][1]) : (DD[TD][aD][0] = kD, DD[TD][aD][1] = kD + vD, kD = DD[TD][aD][1])
              }
        },
        expand: function(DD, ED) {
          if ((cD = DD.length) > 0) {
            for (var aD, cD, mD, kD = 0, TD = DD[0].length; kD < TD; ++kD) {
              for (mD = aD = 0; aD < cD; ++aD) mD += DD[aD][kD][1] || 0;
              if (mD)
                for (aD = 0; aD < cD; ++aD) DD[aD][kD][1] /= mD
            }
            Ck(DD, ED)
          }
        },
        none: Ck,
        silhouette: function(DD, ED) {
          if ((aD = DD.length) > 0) {
            for (var aD, cD = 0, mD = DD[ED[0]], kD = mD.length; cD < kD; ++cD) {
              for (var TD = 0, vD = 0; TD < aD; ++TD) vD += DD[TD][cD][1] || 0;
              mD[cD][1] += mD[cD][0] = -vD / 2
            }
            Ck(DD, ED)
          }
        },
        wiggle: function(DD, ED) {
          if ((mD = DD.length) > 0 && (cD = (aD = DD[ED[0]]).length) > 0) {
            for (var aD, cD, mD, kD = 0, TD = 1; TD < cD; ++TD) {
              for (var vD = 0, nD = 0, sD = 0; vD < mD; ++vD) {
                for (var ID = DD[ED[vD]], uD = ID[TD][1] || 0, yD = (uD - (ID[TD - 1][1] || 0)) / 2, SD = 0; SD < vD; ++SD) {
                  var CD = DD[ED[SD]];
                  yD += (CD[TD][1] || 0) - (CD[TD - 1][1] || 0)
                }
                nD += uD, sD += yD * uD
              }
              aD[TD - 1][1] += aD[TD - 1][0] = kD, nD && (kD -= sD / nD)
            }
            aD[TD - 1][1] += aD[TD - 1][0] = kD, Ck(DD, ED)
          }
        },
        positive: function(DD) {
          var ED = DD.length;
          if (!(ED <= 0))
            for (var aD = 0, cD = DD[0].length; aD < cD; ++aD)
              for (var mD = 0, kD = 0; kD < ED; ++kD) {
                var TD = Rk()(DD[kD][aD][1]) ? DD[kD][aD][0] : DD[kD][aD][1];
                TD >= 0 ? (DD[kD][aD][0] = mD, DD[kD][aD][1] = mD + TD, mD = DD[kD][aD][1]) : (DD[kD][aD][0] = 0, DD[kD][aD][1] = 0)
              }
        }
      },
      gT = function(DD, ED, aD) {
        var cD = ED.map((function(DD) {
            return DD.props.dataKey
          })),
          mD = pT[aD],
          kD = function() {
            var DD = (0, jk.e)([]),
              ED = Vk,
              aD = Ck,
              cD = ek;

            function mD(mD) {
              var kD, TD, vD = Array.from(DD.apply(this, arguments), bk),
                nD = vD.length,
                sD = -1;
              for (const DD of mD)
                for (kD = 0, ++sD; kD < nD; ++kD)(vD[kD][sD] = [0, +cD(DD, vD[kD].key, sD, mD)]).data = DD;
              for (kD = 0, TD = (0, Fk.b)(ED(vD)); kD < nD; ++kD) vD[TD[kD]].index = kD;
              return aD(vD, TD), vD
            }
            return mD.keys = function(ED) {
              return arguments.length ? (DD = "function" === typeof ED ? ED : (0, jk.e)(Array.from(ED)), mD) : DD
            }, mD.value = function(DD) {
              return arguments.length ? (cD = "function" === typeof DD ? DD : (0, jk.e)(+DD), mD) : cD
            }, mD.order = function(DD) {
              return arguments.length ? (ED = null == DD ? Vk : "function" === typeof DD ? DD : (0, jk.e)(Array.from(DD)), mD) : ED
            }, mD.offset = function(DD) {
              return arguments.length ? (aD = null == DD ? Ck : DD, mD) : aD
            }, mD
          }().keys(cD).value((function(DD, ED) {
            return +tT(DD, ED, 0)
          })).order(Vk).offset(mD);
        return kD(DD)
      },
      ZT = function(DD, ED, aD, cD, mD, kD) {
        if (!DD) return null;
        var TD = (kD ? ED.reverse() : ED).reduce((function(DD, ED) {
          var mD, kD = null !== (mD = ED.type) && void 0 !== mD && mD.defaultProps ? NT(NT({}, ED.type.defaultProps), ED.props) : ED.props,
            TD = kD.stackId;
          if (kD.hide) return DD;
          var vD = kD[aD],
            nD = DD[vD] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, eT.C)(TD)) {
            var sD = nD.stackGroups[TD] || {
              numericAxisId: aD,
              cateAxisId: cD,
              items: []
            };
            sD.items.push(ED), nD.hasStack = !0, nD.stackGroups[TD] = sD
          } else nD.stackGroups[(0, eT.O)("_stackId_")] = {
            numericAxisId: aD,
            cateAxisId: cD,
            items: [ED]
          };
          return NT(NT({}, DD), {}, GT({}, vD, nD))
        }), {});
        return Object.keys(TD).reduce((function(ED, kD) {
          var vD = TD[kD];
          if (vD.hasStack) {
            vD.stackGroups = Object.keys(vD.stackGroups).reduce((function(ED, kD) {
              var TD = vD.stackGroups[kD];
              return NT(NT({}, ED), {}, GT({}, kD, {
                numericAxisId: aD,
                cateAxisId: cD,
                items: TD.items,
                stackedData: gT(DD, TD.items, mD)
              }))
            }), {})
          }
          return NT(NT({}, ED), {}, GT({}, kD, vD))
        }), {})
      },
      OT = function(DD, ED) {
        var aD = ED.realScaleType,
          cD = ED.type,
          mD = ED.tickCount,
          kD = ED.originalDomain,
          TD = ED.allowDecimals,
          vD = aD || ED.scale;
        if ("auto" !== vD && "linear" !== vD) return null;
        if (mD && "number" === cD && kD && ("auto" === kD[0] || "auto" === kD[1])) {
          var nD = DD.domain();
          if (!nD.length) return null;
          var sD = FT(nD, mD, TD);
          return DD.domain([Ak()(sD), wk()(sD)]), {
            niceTicks: sD
          }
        }
        if (mD && "number" === cD) {
          var ID = DD.domain();
          return {
            niceTicks: jT(ID, mD, TD)
          }
        }
        return null
      };

    function dT(DD) {
      var ED = DD.axis,
        aD = DD.ticks,
        cD = DD.bandSize,
        mD = DD.entry,
        kD = DD.index,
        TD = DD.dataKey;
      if ("category" === ED.type) {
        if (!ED.allowDuplicatedCategory && ED.dataKey && !Nk()(mD[ED.dataKey])) {
          var vD = (0, eT.g)(aD, "value", mD[ED.dataKey]);
          if (vD) return vD.coordinate + cD / 2
        }
        return aD[kD] ? aD[kD].coordinate + cD / 2 : null
      }
      var nD = tT(mD, Nk()(TD) ? ED.dataKey : TD);
      return Nk()(nD) ? null : ED.scale(nD)
    }
    var Dv = function(DD) {
        var ED = DD.axis,
          aD = DD.ticks,
          cD = DD.offset,
          mD = DD.bandSize,
          kD = DD.entry,
          TD = DD.index;
        if ("category" === ED.type) return aD[TD] ? aD[TD].coordinate + cD : null;
        var vD = tT(kD, ED.dataKey, ED.domain[TD]);
        return Nk()(vD) ? null : ED.scale(vD) - mD / 2 + cD
      },
      Ev = function(DD) {
        var ED = DD.numericAxis,
          aD = ED.scale.domain();
        if ("number" === ED.type) {
          var cD = Math.min(aD[0], aD[1]),
            mD = Math.max(aD[0], aD[1]);
          return cD <= 0 && mD >= 0 ? 0 : mD < 0 ? mD : cD
        }
        return aD[0]
      },
      av = function(DD, ED) {
        var aD, cD = (null !== (aD = DD.type) && void 0 !== aD && aD.defaultProps ? NT(NT({}, DD.type.defaultProps), DD.props) : DD.props).stackId;
        if ((0, eT.C)(cD)) {
          var mD = ED[cD];
          if (mD) {
            var kD = mD.items.indexOf(DD);
            return kD >= 0 ? mD.stackedData[kD] : null
          }
        }
        return null
      },
      cv = function(DD, ED, aD) {
        return Object.keys(DD).reduce((function(cD, mD) {
          var kD = DD[mD].stackedData.reduce((function(DD, cD) {
            var mD = cD.slice(ED, aD + 1).reduce((function(DD, ED) {
              return [Ak()(ED.concat([DD[0]]).filter(eT.E)), wk()(ED.concat([DD[1]]).filter(eT.E))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(DD[0], mD[0]), Math.max(DD[1], mD[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(kD[0], cD[0]), Math.max(kD[1], cD[1])]
        }), [1 / 0, -1 / 0]).map((function(DD) {
          return DD === 1 / 0 || DD === -1 / 0 ? 0 : DD
        }))
      },
      mv = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      kv = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      Tv = function(DD, ED, aD) {
        if (tk()(DD)) return DD(ED, aD);
        if (!Array.isArray(DD)) return ED;
        var cD = [];
        if ((0, eT.E)(DD[0])) cD[0] = aD ? DD[0] : Math.min(DD[0], ED[0]);
        else if (mv.test(DD[0])) {
          var mD = +mv.exec(DD[0])[1];
          cD[0] = ED[0] - mD
        } else tk()(DD[0]) ? cD[0] = DD[0](ED[0]) : cD[0] = ED[0];
        if ((0, eT.E)(DD[1])) cD[1] = aD ? DD[1] : Math.max(DD[1], ED[1]);
        else if (kv.test(DD[1])) {
          var kD = +kv.exec(DD[1])[1];
          cD[1] = ED[1] + kD
        } else tk()(DD[1]) ? cD[1] = DD[1](ED[1]) : cD[1] = ED[1];
        return cD
      },
      vv = function(DD, ED, aD) {
        if (DD && DD.scale && DD.scale.bandwidth) {
          var cD = DD.scale.bandwidth();
          if (!aD || cD > 0) return cD
        }
        if (DD && ED && ED.length >= 2) {
          for (var mD = fk()(ED, (function(DD) {
              return DD.coordinate
            })), kD = 1 / 0, TD = 1, vD = mD.length; TD < vD; TD++) {
            var nD = mD[TD],
              sD = mD[TD - 1];
            kD = Math.min((nD.coordinate || 0) - (sD.coordinate || 0), kD)
          }
          return kD === 1 / 0 ? 0 : kD
        }
        return aD ? void 0 : 0
      },
      nv = function(DD, ED, aD) {
        return DD && DD.length ? ik()(DD, rk()(aD, "type.defaultProps.domain")) ? ED : DD : ED
      },
      sv = function(DD, ED) {
        var aD = DD.type.defaultProps ? NT(NT({}, DD.type.defaultProps), DD.props) : DD.props,
          cD = aD.dataKey,
          mD = aD.name,
          kD = aD.unit,
          TD = aD.formatter,
          vD = aD.tooltipType,
          nD = aD.chartType,
          sD = aD.hide;
        return NT(NT({}, (0, bT.e)(DD, !1)), {}, {
          dataKey: cD,
          unit: kD,
          formatter: TD,
          name: mD || cD,
          color: QT(DD),
          value: tT(ED, cD),
          type: vD,
          payload: ED,
          chartType: nD,
          hide: sD
        })
      }
  },
  9935: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => yD,
      d: () => uD
    });
    var cD = aD(9781);

    function mD(DD) {
      return mD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, mD(DD)
    }

    function kD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function TD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? kD(Object(aD), !0).forEach((function(ED) {
          vD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : kD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function vD(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != mD(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != mD(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == mD(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }
    var nD = {
        widthCache: {},
        cacheCount: 0
      },
      sD = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      ID = "recharts_measurement_span";
    var uD = function(DD) {
        var ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === DD || null === DD || cD.e.isSsr) return {
          width: 0,
          height: 0
        };
        var aD = function(DD) {
            var ED = TD({}, DD);
            return Object.keys(ED).forEach((function(DD) {
              ED[DD] || delete ED[DD]
            })), ED
          }(ED),
          mD = JSON.stringify({
            text: DD,
            copyStyle: aD
          });
        if (nD.widthCache[mD]) return nD.widthCache[mD];
        try {
          var kD = document.getElementById(ID);
          kD || ((kD = document.createElement("span")).setAttribute("id", ID), kD.setAttribute("aria-hidden", "true"), document.body.appendChild(kD));
          var vD = TD(TD({}, sD), aD);
          Object.assign(kD.style, vD), kD.textContent = "".concat(DD);
          var uD = kD.getBoundingClientRect(),
            yD = {
              width: uD.width,
              height: uD.height
            };
          return nD.widthCache[mD] = yD, ++nD.cacheCount > 2e3 && (nD.cacheCount = 0, nD.widthCache = {}), yD
        } catch (SD) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      yD = function(DD) {
        return {
          top: DD.top + window.scrollY - document.documentElement.clientTop,
          left: DD.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  8966: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => jD,
      C: () => VD,
      E: () => FD,
      I: () => CD,
      L: () => SD,
      O: () => bD,
      d: () => GD,
      g: () => PD,
      j: () => wD,
      n: () => ND,
      r: () => WD,
      v: () => MD,
      y: () => AD
    });
    var cD = aD(8972),
      mD = aD.n(cD),
      kD = aD(8985),
      TD = aD.n(kD),
      vD = aD(9003),
      nD = aD.n(vD),
      sD = aD(8994),
      ID = aD.n(sD),
      uD = aD(9241),
      yD = aD.n(uD),
      SD = function(DD) {
        return 0 === DD ? 0 : DD > 0 ? 1 : -1
      },
      CD = function(DD) {
        return mD()(DD) && DD.indexOf("%") === DD.length - 1
      },
      FD = function(DD) {
        return ID()(DD) && !TD()(DD)
      },
      jD = function(DD) {
        return yD()(DD)
      },
      VD = function(DD) {
        return FD(DD) || mD()(DD)
      },
      eD = 0,
      bD = function(DD) {
        var ED = ++eD;
        return "".concat(DD || "").concat(ED)
      },
      WD = function(DD, ED) {
        var aD, cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!FD(DD) && !mD()(DD)) return cD;
        if (CD(DD)) {
          var vD = DD.indexOf("%");
          aD = ED * parseFloat(DD.slice(0, vD)) / 100
        } else aD = +DD;
        return TD()(aD) && (aD = cD), kD && aD > ED && (aD = ED), aD
      },
      wD = function(DD) {
        if (!DD) return null;
        var ED = Object.keys(DD);
        return ED && ED.length ? DD[ED[0]] : null
      },
      MD = function(DD) {
        if (!Array.isArray(DD)) return !1;
        for (var ED = DD.length, aD = {}, cD = 0; cD < ED; cD++) {
          if (aD[DD[cD]]) return !0;
          aD[DD[cD]] = !0
        }
        return !1
      },
      AD = function(DD, ED) {
        return FD(DD) && FD(ED) ? function(aD) {
          return DD + aD * (ED - DD)
        } : function() {
          return ED
        }
      };

    function PD(DD, ED, aD) {
      return DD && DD.length ? DD.find((function(DD) {
        return DD && ("function" === typeof ED ? ED(DD) : nD()(DD, ED)) === aD
      })) : null
    }
    var ND = function(DD) {
        if (!DD || !DD.length) return null;
        for (var ED = DD.length, aD = 0, cD = 0, mD = 0, kD = 0, TD = 1 / 0, vD = -1 / 0, nD = 0, sD = 0, ID = 0; ID < ED; ID++) aD += nD = DD[ID].cx || 0, cD += sD = DD[ID].cy || 0, mD += nD * sD, kD += nD * nD, TD = Math.min(TD, nD), vD = Math.max(vD, nD);
        var uD = ED * kD !== aD * aD ? (ED * mD - aD * cD) / (ED * kD - aD * aD) : 0;
        return {
          xmin: TD,
          xmax: vD,
          a: uD,
          b: (cD - uD * aD) / ED
        }
      },
      GD = function(DD, ED) {
        return FD(DD) && FD(ED) ? DD - ED : mD()(DD) && mD()(ED) ? DD.localeCompare(ED) : DD instanceof Date && ED instanceof Date ? DD.getTime() - ED.getTime() : String(DD).localeCompare(String(ED))
      }
  },
  9781: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD
    });
    var cD = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(DD) {
        return cD[DD]
      },
      set: function(DD, ED) {
        if ("string" === typeof DD) cD[DD] = ED;
        else {
          var aD = Object.keys(DD);
          aD && aD.length && aD.forEach((function(ED) {
            cD[ED] = DD[ED]
          }))
        }
      }
    }
  },
  10041: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD
    });
    var cD = function(DD, ED) {
      var aD = DD.alwaysShow,
        cD = DD.ifOverflow;
      return aD && (cD = "extendDomain"), cD === ED
    }
  },
  9250: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD
    });
    var cD = function(DD, ED) {
      for (var aD = arguments.length, cD = new Array(aD > 2 ? aD - 2 : 0), mD = 2; mD < aD; mD++) cD[mD - 2] = arguments[mD]
    }
  },
  10037: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD,
      e: () => yD,
      f: () => sD
    });
    aD(9241), aD(70), aD(9091);

    function cD(DD) {
      return cD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, cD(DD)
    }

    function mD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function kD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? mD(Object(aD), !0).forEach((function(ED) {
          TD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : mD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function TD(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != cD(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var mD = aD.call(DD, ED || "default");
            if ("object" != cD(mD)) return mD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == cD(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }
    var vD = Math.PI / 180,
      nD = function(DD) {
        return 180 * DD / Math.PI
      },
      sD = function(DD, ED, aD, cD) {
        return {
          x: DD + Math.cos(-vD * cD) * aD,
          y: ED + Math.sin(-vD * cD) * aD
        }
      },
      ID = function(DD, ED) {
        var aD = DD.x,
          cD = DD.y,
          mD = ED.cx,
          kD = ED.cy,
          TD = function(DD, ED) {
            var aD = DD.x,
              cD = DD.y,
              mD = ED.x,
              kD = ED.y;
            return Math.sqrt(Math.pow(aD - mD, 2) + Math.pow(cD - kD, 2))
          }({
            x: aD,
            y: cD
          }, {
            x: mD,
            y: kD
          });
        if (TD <= 0) return {
          radius: TD
        };
        var vD = (aD - mD) / TD,
          sD = Math.acos(vD);
        return cD > kD && (sD = 2 * Math.PI - sD), {
          radius: TD,
          angle: nD(sD),
          angleInRadian: sD
        }
      },
      uD = function(DD, ED) {
        var aD = ED.startAngle,
          cD = ED.endAngle,
          mD = Math.floor(aD / 360),
          kD = Math.floor(cD / 360);
        return DD + 360 * Math.min(mD, kD)
      },
      yD = function(DD, ED) {
        var aD = DD.x,
          cD = DD.y,
          mD = ID({
            x: aD,
            y: cD
          }, ED),
          TD = mD.radius,
          vD = mD.angle,
          nD = ED.innerRadius,
          sD = ED.outerRadius;
        if (TD < nD || TD > sD) return !1;
        if (0 === TD) return !0;
        var yD, SD = function(DD) {
            var ED = DD.startAngle,
              aD = DD.endAngle,
              cD = Math.floor(ED / 360),
              mD = Math.floor(aD / 360),
              kD = Math.min(cD, mD);
            return {
              startAngle: ED - 360 * kD,
              endAngle: aD - 360 * kD
            }
          }(ED),
          CD = SD.startAngle,
          FD = SD.endAngle,
          jD = vD;
        if (CD <= FD) {
          for (; jD > FD;) jD -= 360;
          for (; jD < CD;) jD += 360;
          yD = jD >= CD && jD <= FD
        } else {
          for (; jD > CD;) jD -= 360;
          for (; jD < FD;) jD += 360;
          yD = jD >= FD && jD <= CD
        }
        return yD ? kD(kD({}, ED), {}, {
          radius: TD,
          angle: uD(jD, ED)
        }) : null
      }
  },
  9258: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => BD,
      f: () => tD,
      g: () => KD,
      k: () => AD,
      l: () => oD,
      m: () => qD,
      q: () => JD,
      r: () => LD,
      u: () => XD,
      x: () => HD
    });
    var cD = aD(9003),
      mD = aD.n(cD),
      kD = aD(9241),
      TD = aD.n(kD),
      vD = aD(8972),
      nD = aD.n(vD),
      sD = aD(9091),
      ID = aD.n(sD),
      uD = aD(8890),
      yD = aD.n(uD),
      SD = aD(70),
      CD = aD(9264),
      FD = aD(8966),
      jD = aD(9269),
      VD = aD(9278),
      eD = ["children"],
      bD = ["children"];

    function WD(DD, ED) {
      if (null == DD) return {};
      var aD, cD, mD = function(DD, ED) {
        if (null == DD) return {};
        var aD = {};
        for (var cD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, cD)) {
            if (ED.indexOf(cD) >= 0) continue;
            aD[cD] = DD[cD]
          } return aD
      }(DD, ED);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        for (cD = 0; cD < kD.length; cD++) aD = kD[cD], ED.indexOf(aD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
      }
      return mD
    }

    function wD(DD) {
      return wD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, wD(DD)
    }
    var MD = {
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
      AD = function(DD) {
        return "string" === typeof DD ? DD : DD ? DD.displayName || DD.name || "Component" : ""
      },
      PD = null,
      ND = null,
      GD = function DD(ED) {
        if (ED === PD && Array.isArray(ND)) return ND;
        var aD = [];
        return SD.Children.forEach(ED, (function(ED) {
          TD()(ED) || ((0, CD.isFragment)(ED) ? aD = aD.concat(DD(ED.props.children)) : aD.push(ED))
        })), ND = aD, PD = ED, aD
      };

    function tD(DD, ED) {
      var aD = [],
        cD = [];
      return cD = Array.isArray(ED) ? ED.map((function(DD) {
        return AD(DD)
      })) : [AD(ED)], GD(DD).forEach((function(DD) {
        var ED = mD()(DD, "type.displayName") || mD()(DD, "type.name"); - 1 !== cD.indexOf(ED) && aD.push(DD)
      })), aD
    }

    function KD(DD, ED) {
      var aD = tD(DD, ED);
      return aD && aD[0]
    }
    var HD = function(DD) {
        if (!DD || !DD.props) return !1;
        var ED = DD.props,
          aD = ED.width,
          cD = ED.height;
        return !(!(0, FD.E)(aD) || aD <= 0 || !(0, FD.E)(cD) || cD <= 0)
      },
      QD = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      rD = function(DD) {
        return DD && DD.type && nD()(DD.type) && QD.indexOf(DD.type) >= 0
      },
      qD = function(DD) {
        return DD && "object" === wD(DD) && "clipDot" in DD
      },
      BD = function(DD, ED, aD) {
        if (!DD || "function" === typeof DD || "boolean" === typeof DD) return null;
        var cD = DD;
        if ((0, SD.isValidElement)(DD) && (cD = DD.props), !yD()(cD)) return null;
        var mD = {};
        return Object.keys(cD).forEach((function(DD) {
          var kD;
          (function(DD, ED, aD, cD) {
            var mD, kD = null !== (mD = null === VD.i || void 0 === VD.i ? void 0 : VD.i[cD]) && void 0 !== mD ? mD : [];
            return ED.startsWith("data-") || !ID()(DD) && (cD && kD.includes(ED) || VD.j.includes(ED)) || aD && VD.e.includes(ED)
          })(null === (kD = cD) || void 0 === kD ? void 0 : kD[DD], DD, ED, aD) && (mD[DD] = cD[DD])
        })), mD
      },
      JD = function DD(ED, aD) {
        if (ED === aD) return !0;
        var cD = SD.Children.count(ED);
        if (cD !== SD.Children.count(aD)) return !1;
        if (0 === cD) return !0;
        if (1 === cD) return RD(Array.isArray(ED) ? ED[0] : ED, Array.isArray(aD) ? aD[0] : aD);
        for (var mD = 0; mD < cD; mD++) {
          var kD = ED[mD],
            TD = aD[mD];
          if (Array.isArray(kD) || Array.isArray(TD)) {
            if (!DD(kD, TD)) return !1
          } else if (!RD(kD, TD)) return !1
        }
        return !0
      },
      RD = function(DD, ED) {
        if (TD()(DD) && TD()(ED)) return !0;
        if (!TD()(DD) && !TD()(ED)) {
          var aD = DD.props || {},
            cD = aD.children,
            mD = WD(aD, eD),
            kD = ED.props || {},
            vD = kD.children,
            nD = WD(kD, bD);
          return cD && vD ? (0, jD.b)(mD, nD) && JD(cD, vD) : !cD && !vD && (0, jD.b)(mD, nD)
        }
        return !1
      },
      XD = function(DD, ED) {
        var aD = [],
          cD = {};
        return GD(DD).forEach((function(DD, mD) {
          if (rD(DD)) aD.push(DD);
          else if (DD) {
            var kD = AD(DD.type),
              TD = ED[kD] || {},
              vD = TD.handler,
              nD = TD.once;
            if (vD && (!nD || !cD[kD])) {
              var sD = vD(DD, kD, mD);
              aD.push(sD), cD[kD] = !0
            }
          }
        })), aD
      },
      oD = function(DD) {
        var ED = DD && DD.type;
        return ED && MD[ED] ? MD[ED] : null
      },
      LD = function(DD, ED) {
        return GD(ED).indexOf(DD)
      }
  },
  9269: (DD, ED, aD) => {
    function cD(DD, ED) {
      for (var aD in DD)
        if ({}.hasOwnProperty.call(DD, aD) && (!{}.hasOwnProperty.call(ED, aD) || DD[aD] !== ED[aD])) return !1;
      for (var cD in ED)
        if ({}.hasOwnProperty.call(ED, cD) && !{}.hasOwnProperty.call(DD, cD)) return !1;
      return !0
    }
    aD.d(ED, {
      b: () => cD
    })
  },
  10020: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => ID
    });
    var cD = aD(9833),
      mD = aD(9943),
      kD = aD(9258);

    function TD(DD) {
      return TD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, TD(DD)
    }

    function vD(DD, ED) {
      var aD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var cD = Object.getOwnPropertySymbols(DD);
        ED && (cD = cD.filter((function(ED) {
          return Object.getOwnPropertyDescriptor(DD, ED).enumerable
        }))), aD.push.apply(aD, cD)
      }
      return aD
    }

    function nD(DD) {
      for (var ED = 1; ED < arguments.length; ED++) {
        var aD = null != arguments[ED] ? arguments[ED] : {};
        ED % 2 ? vD(Object(aD), !0).forEach((function(ED) {
          sD(DD, ED, aD[ED])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : vD(Object(aD)).forEach((function(ED) {
          Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
        }))
      }
      return DD
    }

    function sD(DD, ED, aD) {
      return (ED = function(DD) {
        var ED = function(DD, ED) {
          if ("object" != TD(DD) || !DD) return DD;
          var aD = DD[Symbol.toPrimitive];
          if (void 0 !== aD) {
            var cD = aD.call(DD, ED || "default");
            if ("object" != TD(cD)) return cD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ED ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == TD(ED) ? ED : ED + ""
      }(ED)) in DD ? Object.defineProperty(DD, ED, {
        value: aD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[ED] = aD, DD
    }
    var ID = function(DD) {
      var ED = DD.children,
        aD = DD.formattedGraphicalItems,
        TD = DD.legendWidth,
        vD = DD.legendContent,
        sD = (0, kD.g)(ED, cD.c);
      if (!sD) return null;
      var ID, uD = cD.c.defaultProps,
        yD = void 0 !== uD ? nD(nD({}, uD), sD.props) : {};
      return ID = sD.props && sD.props.payload ? sD.props && sD.props.payload : "children" === vD ? (aD || []).reduce((function(DD, ED) {
        var aD = ED.item,
          cD = ED.props,
          mD = cD.sectors || cD.data || [];
        return DD.concat(mD.map((function(DD) {
          return {
            type: sD.props.iconType || aD.props.legendType,
            value: DD.name,
            color: DD.fill,
            payload: DD
          }
        })))
      }), []) : (aD || []).map((function(DD) {
        var ED = DD.item,
          aD = ED.type.defaultProps,
          cD = void 0 !== aD ? nD(nD({}, aD), ED.props) : {},
          kD = cD.dataKey,
          TD = cD.name,
          vD = cD.legendType;
        return {
          inactive: cD.hide,
          dataKey: kD,
          type: yD.iconType || vD || "square",
          color: (0, mD.N)(ED),
          value: TD || kD,
          payload: cD
        }
      })), nD(nD(nD({}, yD), cD.c.getWithHeight(sD, TD)), {}, {
        payload: ID,
        item: sD
      })
    }
  },
  9788: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD
    });
    var cD = aD(9790),
      mD = aD.n(cD),
      kD = aD(9091),
      TD = aD.n(kD);

    function vD(DD, ED, aD) {
      return !0 === ED ? mD()(DD, aD) : TD()(ED) ? mD()(DD, ED) : DD
    }
  },
  9278: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => ID,
      i: () => sD,
      j: () => vD,
      l: () => uD,
      p: () => yD
    });
    var cD = aD(70),
      mD = aD(8890),
      kD = aD.n(mD);

    function TD(DD) {
      return TD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, TD(DD)
    }
    var vD = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "Fy", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      nD = ["points", "pathLength"],
      sD = {
        svg: ["viewBox", "children"],
        polygon: nD,
        polyline: nD
      },
      ID = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      uD = function(DD, ED) {
        if (!DD || "function" === typeof DD || "boolean" === typeof DD) return null;
        var aD = DD;
        if ((0, cD.isValidElement)(DD) && (aD = DD.props), !kD()(aD)) return null;
        var mD = {};
        return Object.keys(aD).forEach((function(DD) {
          ID.includes(DD) && (mD[DD] = ED || function(ED) {
            return aD[DD](aD, ED)
          })
        })), mD
      },
      yD = function(DD, ED, aD) {
        if (!kD()(DD) || "object" !== TD(DD)) return null;
        var cD = null;
        return Object.keys(DD).forEach((function(mD) {
          var kD = DD[mD];
          ID.includes(mD) && "function" === typeof kD && (cD || (cD = {}), cD[mD] = function(DD, ED, aD) {
            return function(cD) {
              return DD(ED, aD, cD), null
            }
          }(kD, ED, aD))
        })), cD
      }
  },
  9266: (DD, ED) => {
    var aD, cD = Symbol.for("react.element"),
      mD = Symbol.for("react.portal"),
      kD = Symbol.for("react.fragment"),
      TD = Symbol.for("react.strict_mode"),
      vD = Symbol.for("react.profiler"),
      nD = Symbol.for("react.provider"),
      sD = Symbol.for("react.context"),
      ID = Symbol.for("react.server_context"),
      uD = Symbol.for("react.forward_ref"),
      yD = Symbol.for("react.suspense"),
      SD = Symbol.for("react.suspense_list"),
      CD = Symbol.for("react.memo"),
      FD = Symbol.for("react.lazy"),
      jD = Symbol.for("react.offscreen");

    function VD(DD) {
      if ("object" === typeof DD && null !== DD) {
        var ED = DD.$$typeof;
        switch (ED) {
          case cD:
            switch (DD = DD.type) {
              case kD:
              case vD:
              case TD:
              case yD:
              case SD:
                return DD;
              default:
                switch (DD = DD && DD.$$typeof) {
                  case ID:
                  case sD:
                  case uD:
                  case FD:
                  case CD:
                  case nD:
                    return DD;
                  default:
                    return ED
                }
            }
          case mD:
            return ED
        }
      }
    }
    aD = Symbol.for("react.module.reference"), ED.isFragment = function(DD) {
      return VD(DD) === kD
    }
  },
  9264: (DD, ED, aD) => {
    DD.exports = aD(9266)
  },
  8868: (DD, ED, aD) => {
    function cD(DD) {
      var ED, aD, mD = "";
      if ("string" == typeof DD || "number" == typeof DD) mD += DD;
      else if ("object" == typeof DD)
        if (Array.isArray(DD)) {
          var kD = DD.length;
          for (ED = 0; ED < kD; ED++) DD[ED] && (aD = cD(DD[ED])) && (mD && (mD += " "), mD += aD)
        } else
          for (aD in DD) DD[aD] && (mD && (mD += " "), mD += aD);
      return mD
    }
    aD.d(ED, {
      d: () => mD
    });
    const mD = function() {
      for (var DD, ED, aD = 0, mD = "", kD = arguments.length; aD < kD; aD++)(DD = arguments[aD]) && (ED = cD(DD)) && (mD && (mD += " "), mD += ED);
      return mD
    }
  },
  9950: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      h: () => vD
    });
    var cD = aD(9959),
      mD = aD(9965);

    function kD() {
      var DD, ED, aD = (0, mD.c)().unknown(void 0),
        TD = aD.domain,
        vD = aD.range,
        nD = 0,
        sD = 1,
        ID = !1,
        uD = 0,
        yD = 0,
        SD = .5;

      function CD() {
        var aD = TD().length,
          cD = sD < nD,
          mD = cD ? sD : nD,
          kD = cD ? nD : sD;
        DD = (kD - mD) / Math.max(1, aD - uD + 2 * yD), ID && (DD = Math.floor(DD)), mD += (kD - mD - DD * (aD - uD)) * SD, ED = DD * (1 - uD), ID && (mD = Math.round(mD), ED = Math.round(ED));
        var CD = function(DD, ED, aD) {
          DD = +DD, ED = +ED, aD = (mD = arguments.length) < 2 ? (ED = DD, DD = 0, 1) : mD < 3 ? 1 : +aD;
          for (var cD = -1, mD = 0 | Math.max(0, Math.ceil((ED - DD) / aD)), kD = new Array(mD); ++cD < mD;) kD[cD] = DD + cD * aD;
          return kD
        }(aD).map((function(ED) {
          return mD + DD * ED
        }));
        return vD(cD ? CD.reverse() : CD)
      }
      return delete aD.unknown, aD.domain = function(DD) {
        return arguments.length ? (TD(DD), CD()) : TD()
      }, aD.range = function(DD) {
        return arguments.length ? ([nD, sD] = DD, nD = +nD, sD = +sD, CD()) : [nD, sD]
      }, aD.rangeRound = function(DD) {
        return [nD, sD] = DD, nD = +nD, sD = +sD, ID = !0, CD()
      }, aD.bandwidth = function() {
        return ED
      }, aD.step = function() {
        return DD
      }, aD.round = function(DD) {
        return arguments.length ? (ID = !!DD, CD()) : ID
      }, aD.padding = function(DD) {
        return arguments.length ? (uD = Math.min(1, yD = +DD), CD()) : uD
      }, aD.paddingInner = function(DD) {
        return arguments.length ? (uD = Math.min(1, DD), CD()) : uD
      }, aD.paddingOuter = function(DD) {
        return arguments.length ? (yD = +DD, CD()) : yD
      }, aD.align = function(DD) {
        return arguments.length ? (SD = Math.max(0, Math.min(1, DD)), CD()) : SD
      }, aD.copy = function() {
        return kD(TD(), [nD, sD]).round(ID).paddingInner(uD).paddingOuter(yD).align(SD)
      }, cD.d.apply(CD(), arguments)
    }

    function TD(DD) {
      var ED = DD.copy;
      return DD.padding = DD.paddingOuter, delete DD.paddingInner, delete DD.paddingOuter, DD.copy = function() {
        return TD(ED())
      }, DD
    }

    function vD() {
      return TD(kD.apply(null, arguments).paddingInner(1))
    }
  },
  9959: (DD, ED, aD) => {
    function cD(DD, ED) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(DD);
          break;
        default:
          this.range(ED).domain(DD)
      }
      return this
    }

    function mD(DD, ED) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof DD ? this.interpolator(DD) : this.range(DD);
          break;
        default:
          this.domain(DD), "function" === typeof ED ? this.interpolator(ED) : this.range(ED)
      }
      return this
    }
    aD.d(ED, {
      b: () => mD,
      d: () => cD
    })
  },
  9965: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => ID,
      g: () => sD
    });
    class cD extends Map {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vD;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: ED
            }
          }), null != DD)
          for (const [aD, cD] of DD) this.set(aD, cD)
      }
      get(DD) {
        return super.get(mD(this, DD))
      }
      has(DD) {
        return super.has(mD(this, DD))
      }
      set(DD, ED) {
        return super.set(kD(this, DD), ED)
      }
      delete(DD) {
        return super.delete(TD(this, DD))
      }
    }
    Set;

    function mD(DD, ED) {
      let {
        _intern: aD,
        _key: cD
      } = DD;
      const mD = cD(ED);
      return aD.has(mD) ? aD.get(mD) : ED
    }

    function kD(DD, ED) {
      let {
        _intern: aD,
        _key: cD
      } = DD;
      const mD = cD(ED);
      return aD.has(mD) ? aD.get(mD) : (aD.set(mD, ED), ED)
    }

    function TD(DD, ED) {
      let {
        _intern: aD,
        _key: cD
      } = DD;
      const mD = cD(ED);
      return aD.has(mD) && (ED = aD.get(mD), aD.delete(mD)), ED
    }

    function vD(DD) {
      return null !== DD && "object" === typeof DD ? DD.valueOf() : DD
    }
    var nD = aD(9959);
    const sD = Symbol("implicit");

    function ID() {
      var DD = new cD,
        ED = [],
        aD = [],
        mD = sD;

      function kD(cD) {
        let kD = DD.get(cD);
        if (void 0 === kD) {
          if (mD !== sD) return mD;
          DD.set(cD, kD = ED.push(cD) - 1)
        }
        return aD[kD % aD.length]
      }
      return kD.domain = function(aD) {
        if (!arguments.length) return ED.slice();
        ED = [], DD = new cD;
        for (const cD of aD) DD.has(cD) || DD.set(cD, ED.push(cD) - 1);
        return kD
      }, kD.range = function(DD) {
        return arguments.length ? (aD = Array.from(DD), kD) : aD.slice()
      }, kD.unknown = function(DD) {
        return arguments.length ? (mD = DD, kD) : mD
      }, kD.copy = function() {
        return ID(ED, aD).unknown(mD)
      }, nD.d.apply(kD, arguments), kD
    }
  },
  10025: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD
    });
    Array.prototype.slice;

    function cD(DD) {
      return "object" === typeof DD && "length" in DD ? DD : Array.from(DD)
    }
  },
  9898: (DD, ED, aD) => {
    function cD(DD) {
      return function() {
        return DD
      }
    }
    aD.d(ED, {
      e: () => cD
    })
  },
  9902: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => sD
    });
    const cD = Math.PI,
      mD = 2 * cD,
      kD = 1e-6,
      TD = mD - kD;

    function vD(DD) {
      this._ += DD[0];
      for (let ED = 1, aD = DD.length; ED < aD; ++ED) this._ += arguments[ED] + DD[ED]
    }
    class nD {
      constructor(DD) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == DD ? vD : function(DD) {
          let ED = Math.floor(DD);
          if (!(ED >= 0)) throw new Error(`invalid digits: ${DD}`);
          if (ED > 15) return vD;
          const aD = 10 ** ED;
          return function(DD) {
            this._ += DD[0];
            for (let ED = 1, cD = DD.length; ED < cD; ++ED) this._ += Math.round(arguments[ED] * aD) / aD + DD[ED]
          }
        }(DD)
      }
      moveTo(DD, ED) {
        this._append`M${this._x0=this._x1=+DD},${this._y0=this._y1=+ED}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(DD, ED) {
        this._append`L${this._x1=+DD},${this._y1=+ED}`
      }
      quadraticCurveTo(DD, ED, aD, cD) {
        this._append`Q${+DD},${+ED},${this._x1=+aD},${this._y1=+cD}`
      }
      bezierCurveTo(DD, ED, aD, cD, mD, kD) {
        this._append`C${+DD},${+ED},${+aD},${+cD},${this._x1=+mD},${this._y1=+kD}`
      }
      arcTo(DD, ED, aD, mD, TD) {
        if (DD = +DD, ED = +ED, aD = +aD, mD = +mD, (TD = +TD) < 0) throw new Error(`negative radius: ${TD}`);
        let vD = this._x1,
          nD = this._y1,
          sD = aD - DD,
          ID = mD - ED,
          uD = vD - DD,
          yD = nD - ED,
          SD = uD * uD + yD * yD;
        if (null === this._x1) this._append`M${this._x1=DD},${this._y1=ED}`;
        else if (SD > kD)
          if (Math.abs(yD * sD - ID * uD) > kD && TD) {
            let CD = aD - vD,
              FD = mD - nD,
              jD = sD * sD + ID * ID,
              VD = CD * CD + FD * FD,
              eD = Math.sqrt(jD),
              bD = Math.sqrt(SD),
              WD = TD * Math.tan((cD - Math.acos((jD + SD - VD) / (2 * eD * bD))) / 2),
              wD = WD / bD,
              MD = WD / eD;
            Math.abs(wD - 1) > kD && this._append`L${DD+wD*uD},${ED+wD*yD}`, this._append`A${TD},${TD},0,0,${+(yD*CD>uD*FD)},${this._x1=DD+MD*sD},${this._y1=ED+MD*ID}`
          } else this._append`L${this._x1=DD},${this._y1=ED}`;
        else;
      }
      arc(DD, ED, aD, vD, nD, sD) {
        if (DD = +DD, ED = +ED, sD = !!sD, (aD = +aD) < 0) throw new Error(`negative radius: ${aD}`);
        let ID = aD * Math.cos(vD),
          uD = aD * Math.sin(vD),
          yD = DD + ID,
          SD = ED + uD,
          CD = 1 ^ sD,
          FD = sD ? vD - nD : nD - vD;
        null === this._x1 ? this._append`M${yD},${SD}` : (Math.abs(this._x1 - yD) > kD || Math.abs(this._y1 - SD) > kD) && this._append`L${yD},${SD}`, aD && (FD < 0 && (FD = FD % mD + mD), FD > TD ? this._append`A${aD},${aD},0,1,${CD},${DD-ID},${ED-uD}A${aD},${aD},0,1,${CD},${this._x1=yD},${this._y1=SD}` : FD > kD && this._append`A${aD},${aD},0,${+(FD>=cD)},${CD},${this._x1=DD+aD*Math.cos(nD)},${this._y1=ED+aD*Math.sin(nD)}`)
      }
      rect(DD, ED, aD, cD) {
        this._append`M${this._x0=this._x1=+DD},${this._y0=this._y1=+ED}h${aD=+aD}v${+cD}h${-aD}Z`
      }
      toString() {
        return this._
      }
    }

    function sD(DD) {
      let ED = 3;
      return DD.digits = function(aD) {
        if (!arguments.length) return ED;
        if (null == aD) ED = null;
        else {
          const DD = Math.floor(aD);
          if (!(DD >= 0)) throw new RangeError(`invalid digits: ${aD}`);
          ED = DD
        }
        return DD
      }, () => new nD(ED)
    }
    nD.prototype
  },
  9763: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD
    });
    var cD = !0,
      mD = "Invariant failed";

    function kD(DD, ED) {
      if (!DD) {
        if (cD) throw new Error(mD);
        var aD = "function" === typeof ED ? ED() : ED,
          kD = aD ? "".concat(mD, ": ").concat(aD) : mD;
        throw new Error(kD)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);