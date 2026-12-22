/*! For license information please see 72s1ex.152.e1c47d90.chunk.js.LICENSE.txt */
export const id = 152;
export const ids = [152];
export const modules = {
  9047: function(II, LI, eI) {
    var AI;
    ! function() {
      var XI, aI = 1e9,
        KI = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        SI = !0,
        fI = "[DecimalError] ",
        GI = fI + "Invalid argument: ",
        uI = fI + "Exponent out of range: ",
        yI = Math.floor,
        TI = Math.pow,
        HI = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        vI = 1e7,
        cI = 9007199254740991,
        JI = yI(1286742750677284.5),
        BI = {};

      function hI(II, LI) {
        var eI, AI, XI, aI, KI, fI, GI, uI, yI = II.constructor,
          TI = yI.precision;
        if (!II.s || !LI.s) return LI.s || (LI = new yI(II)), SI ? FI(LI, TI) : LI;
        if (GI = II.d, uI = LI.d, KI = II.e, XI = LI.e, GI = GI.slice(), aI = KI - XI) {
          for (aI < 0 ? (AI = GI, aI = -aI, fI = uI.length) : (AI = uI, XI = KI, fI = GI.length), aI > (fI = (KI = Math.ceil(TI / 7)) > fI ? KI + 1 : fI + 1) && (aI = fI, AI.length = 1), AI.reverse(); aI--;) AI.push(0);
          AI.reverse()
        }
        for ((fI = GI.length) - (aI = uI.length) < 0 && (aI = fI, AI = uI, uI = GI, GI = AI), eI = 0; aI;) eI = (GI[--aI] = GI[aI] + uI[aI] + eI) / vI | 0, GI[aI] %= vI;
        for (eI && (GI.unshift(eI), ++XI), fI = GI.length; 0 == GI[--fI];) GI.pop();
        return LI.d = GI, LI.e = XI, SI ? FI(LI, TI) : LI
      }

      function pI(II, LI, eI) {
        if (II !== ~~II || II < LI || II > eI) throw Error(GI + II)
      }

      function zI(II) {
        var LI, eI, AI, XI = II.length - 1,
          aI = "",
          KI = II[0];
        if (XI > 0) {
          for (aI += KI, LI = 1; LI < XI; LI++)(eI = 7 - (AI = II[LI] + "").length) && (aI += UI(eI)), aI += AI;
          (eI = 7 - (AI = (KI = II[LI]) + "").length) && (aI += UI(eI))
        } else if (0 === KI) return "0";
        for (; KI % 10 === 0;) KI /= 10;
        return aI + KI
      }
      BI.absoluteValue = BI.abs = function() {
        var II = new this.constructor(this);
        return II.s && (II.s = 1), II
      }, BI.comparedTo = BI.cmp = function(II) {
        var LI, eI, AI, XI, aI = this;
        if (II = new aI.constructor(II), aI.s !== II.s) return aI.s || -II.s;
        if (aI.e !== II.e) return aI.e > II.e ^ aI.s < 0 ? 1 : -1;
        for (LI = 0, eI = (AI = aI.d.length) < (XI = II.d.length) ? AI : XI; LI < eI; ++LI)
          if (aI.d[LI] !== II.d[LI]) return aI.d[LI] > II.d[LI] ^ aI.s < 0 ? 1 : -1;
        return AI === XI ? 0 : AI > XI ^ aI.s < 0 ? 1 : -1
      }, BI.decimalPlaces = BI.dp = function() {
        var II = this,
          LI = II.d.length - 1,
          eI = 7 * (LI - II.e);
        if (LI = II.d[LI])
          for (; LI % 10 == 0; LI /= 10) eI--;
        return eI < 0 ? 0 : eI
      }, BI.dividedBy = BI.div = function(II) {
        return dI(this, new this.constructor(II))
      }, BI.dividedToIntegerBy = BI.idiv = function(II) {
        var LI = this.constructor;
        return FI(dI(this, new LI(II), 0, 1), LI.precision)
      }, BI.equals = BI.eq = function(II) {
        return !this.cmp(II)
      }, BI.exponent = function() {
        return wI(this)
      }, BI.greaterThan = BI.gt = function(II) {
        return this.cmp(II) > 0
      }, BI.greaterThanOrEqualTo = BI.gte = function(II) {
        return this.cmp(II) >= 0
      }, BI.isInteger = BI.isint = function() {
        return this.e > this.d.length - 2
      }, BI.isNegative = BI.isneg = function() {
        return this.s < 0
      }, BI.isPositive = BI.ispos = function() {
        return this.s > 0
      }, BI.isZero = function() {
        return 0 === this.s
      }, BI.lessThan = BI.lt = function(II) {
        return this.cmp(II) < 0
      }, BI.lessThanOrEqualTo = BI.lte = function(II) {
        return this.cmp(II) < 1
      }, BI.logarithm = BI.log = function(II) {
        var LI, eI = this,
          AI = eI.constructor,
          aI = AI.precision,
          KI = aI + 5;
        if (void 0 === II) II = new AI(10);
        else if ((II = new AI(II)).s < 1 || II.eq(XI)) throw Error(fI + "NaN");
        if (eI.s < 1) throw Error(fI + (eI.s ? "NaN" : "-Infinity"));
        return eI.eq(XI) ? new AI(0) : (SI = !1, LI = dI(sI(eI, KI), sI(II, KI), KI), SI = !0, FI(LI, aI))
      }, BI.minus = BI.sub = function(II) {
        var LI = this;
        return II = new LI.constructor(II), LI.s == II.s ? lI(LI, II) : hI(LI, (II.s = -II.s, II))
      }, BI.modulo = BI.mod = function(II) {
        var LI, eI = this,
          AI = eI.constructor,
          XI = AI.precision;
        if (!(II = new AI(II)).s) throw Error(fI + "NaN");
        return eI.s ? (SI = !1, LI = dI(eI, II, 0, 1).times(II), SI = !0, eI.minus(LI)) : FI(new AI(eI), XI)
      }, BI.naturalExponential = BI.exp = function() {
        return CI(this)
      }, BI.naturalLogarithm = BI.ln = function() {
        return sI(this)
      }, BI.negated = BI.neg = function() {
        var II = new this.constructor(this);
        return II.s = -II.s || 0, II
      }, BI.plus = BI.add = function(II) {
        var LI = this;
        return II = new LI.constructor(II), LI.s == II.s ? hI(LI, II) : lI(LI, (II.s = -II.s, II))
      }, BI.precision = BI.sd = function(II) {
        var LI, eI, AI, XI = this;
        if (void 0 !== II && II !== !!II && 1 !== II && 0 !== II) throw Error(GI + II);
        if (LI = wI(XI) + 1, eI = 7 * (AI = XI.d.length - 1) + 1, AI = XI.d[AI]) {
          for (; AI % 10 == 0; AI /= 10) eI--;
          for (AI = XI.d[0]; AI >= 10; AI /= 10) eI++
        }
        return II && LI > eI ? LI : eI
      }, BI.squareRoot = BI.sqrt = function() {
        var II, LI, eI, AI, XI, aI, KI, GI = this,
          uI = GI.constructor;
        if (GI.s < 1) {
          if (!GI.s) return new uI(0);
          throw Error(fI + "NaN")
        }
        for (II = wI(GI), SI = !1, 0 == (XI = Math.sqrt(+GI)) || XI == 1 / 0 ? (((LI = zI(GI.d)).length + II) % 2 == 0 && (LI += "0"), XI = Math.sqrt(LI), II = yI((II + 1) / 2) - (II < 0 || II % 2), AI = new uI(LI = XI == 1 / 0 ? "1e" + II : (LI = XI.toExponential()).slice(0, LI.indexOf("e") + 1) + II)) : AI = new uI(XI.toString()), XI = KI = (eI = uI.precision) + 3;;)
          if (AI = (aI = AI).plus(dI(GI, aI, KI + 2)).times(.5), zI(aI.d).slice(0, KI) === (LI = zI(AI.d)).slice(0, KI)) {
            if (LI = LI.slice(KI - 3, KI + 1), XI == KI && "4999" == LI) {
              if (FI(aI, eI + 1, 0), aI.times(aI).eq(GI)) {
                AI = aI;
                break
              }
            } else if ("9999" != LI) break;
            KI += 4
          } return SI = !0, FI(AI, eI)
      }, BI.times = BI.mul = function(II) {
        var LI, eI, AI, XI, aI, KI, fI, GI, uI, yI = this,
          TI = yI.constructor,
          HI = yI.d,
          cI = (II = new TI(II)).d;
        if (!yI.s || !II.s) return new TI(0);
        for (II.s *= yI.s, eI = yI.e + II.e, (GI = HI.length) < (uI = cI.length) && (aI = HI, HI = cI, cI = aI, KI = GI, GI = uI, uI = KI), aI = [], AI = KI = GI + uI; AI--;) aI.push(0);
        for (AI = uI; --AI >= 0;) {
          for (LI = 0, XI = GI + AI; XI > AI;) fI = aI[XI] + cI[AI] * HI[XI - AI - 1] + LI, aI[XI--] = fI % vI | 0, LI = fI / vI | 0;
          aI[XI] = (aI[XI] + LI) % vI | 0
        }
        for (; !aI[--KI];) aI.pop();
        return LI ? ++eI : aI.shift(), II.d = aI, II.e = eI, SI ? FI(II, TI.precision) : II
      }, BI.toDecimalPlaces = BI.todp = function(II, LI) {
        var eI = this,
          AI = eI.constructor;
        return eI = new AI(eI), void 0 === II ? eI : (pI(II, 0, aI), void 0 === LI ? LI = AI.rounding : pI(LI, 0, 8), FI(eI, II + wI(eI) + 1, LI))
      }, BI.toExponential = function(II, LI) {
        var eI, AI = this,
          XI = AI.constructor;
        return void 0 === II ? eI = nI(AI, !0) : (pI(II, 0, aI), void 0 === LI ? LI = XI.rounding : pI(LI, 0, 8), eI = nI(AI = FI(new XI(AI), II + 1, LI), !0, II + 1)), eI
      }, BI.toFixed = function(II, LI) {
        var eI, AI, XI = this,
          KI = XI.constructor;
        return void 0 === II ? nI(XI) : (pI(II, 0, aI), void 0 === LI ? LI = KI.rounding : pI(LI, 0, 8), eI = nI((AI = FI(new KI(XI), II + wI(XI) + 1, LI)).abs(), !1, II + wI(AI) + 1), XI.isneg() && !XI.isZero() ? "-" + eI : eI)
      }, BI.toInteger = BI.toint = function() {
        var II = this,
          LI = II.constructor;
        return FI(new LI(II), wI(II) + 1, LI.rounding)
      }, BI.toNumber = function() {
        return +this
      }, BI.toPower = BI.pow = function(II) {
        var LI, eI, AI, aI, KI, GI, uI = this,
          TI = uI.constructor,
          HI = +(II = new TI(II));
        if (!II.s) return new TI(XI);
        if (!(uI = new TI(uI)).s) {
          if (II.s < 1) throw Error(fI + "Infinity");
          return uI
        }
        if (uI.eq(XI)) return uI;
        if (AI = TI.precision, II.eq(XI)) return FI(uI, AI);
        if (GI = (LI = II.e) >= (eI = II.d.length - 1), KI = uI.s, GI) {
          if ((eI = HI < 0 ? -HI : HI) <= cI) {
            for (aI = new TI(XI), LI = Math.ceil(AI / 7 + 4), SI = !1; eI % 2 && DI((aI = aI.times(uI)).d, LI), 0 !== (eI = yI(eI / 2));) DI((uI = uI.times(uI)).d, LI);
            return SI = !0, II.s < 0 ? new TI(XI).div(aI) : FI(aI, AI)
          }
        } else if (KI < 0) throw Error(fI + "NaN");
        return KI = KI < 0 && 1 & II.d[Math.max(LI, eI)] ? -1 : 1, uI.s = 1, SI = !1, aI = II.times(sI(uI, AI + 12)), SI = !0, (aI = CI(aI)).s = KI, aI
      }, BI.toPrecision = function(II, LI) {
        var eI, AI, XI = this,
          KI = XI.constructor;
        return void 0 === II ? AI = nI(XI, (eI = wI(XI)) <= KI.toExpNeg || eI >= KI.toExpPos) : (pI(II, 1, aI), void 0 === LI ? LI = KI.rounding : pI(LI, 0, 8), AI = nI(XI = FI(new KI(XI), II, LI), II <= (eI = wI(XI)) || eI <= KI.toExpNeg, II)), AI
      }, BI.toSignificantDigits = BI.tosd = function(II, LI) {
        var eI = this.constructor;
        return void 0 === II ? (II = eI.precision, LI = eI.rounding) : (pI(II, 1, aI), void 0 === LI ? LI = eI.rounding : pI(LI, 0, 8)), FI(new eI(this), II, LI)
      }, BI.toString = BI.valueOf = BI.val = BI.toJSON = function() {
        var II = this,
          LI = wI(II),
          eI = II.constructor;
        return nI(II, LI <= eI.toExpNeg || LI >= eI.toExpPos)
      };
      var dI = function() {
        function II(II, LI) {
          var eI, AI = 0,
            XI = II.length;
          for (II = II.slice(); XI--;) eI = II[XI] * LI + AI, II[XI] = eI % vI | 0, AI = eI / vI | 0;
          return AI && II.unshift(AI), II
        }

        function LI(II, LI, eI, AI) {
          var XI, aI;
          if (eI != AI) aI = eI > AI ? 1 : -1;
          else
            for (XI = aI = 0; XI < eI; XI++)
              if (II[XI] != LI[XI]) {
                aI = II[XI] > LI[XI] ? 1 : -1;
                break
              } return aI
        }

        function eI(II, LI, eI) {
          for (var AI = 0; eI--;) II[eI] -= AI, AI = II[eI] < LI[eI] ? 1 : 0, II[eI] = AI * vI + II[eI] - LI[eI];
          for (; !II[0] && II.length > 1;) II.shift()
        }
        return function(AI, XI, aI, KI) {
          var SI, GI, uI, yI, TI, HI, cI, JI, BI, hI, pI, zI, dI, CI, mI, UI, sI, WI, lI = AI.constructor,
            nI = AI.s == XI.s ? 1 : -1,
            DI = AI.d,
            OI = XI.d;
          if (!AI.s) return new lI(AI);
          if (!XI.s) throw Error(fI + "Division by zero");
          for (GI = AI.e - XI.e, sI = OI.length, mI = DI.length, JI = (cI = new lI(nI)).d = [], uI = 0; OI[uI] == (DI[uI] || 0);) ++uI;
          if (OI[uI] > (DI[uI] || 0) && --GI, (zI = null == aI ? aI = lI.precision : KI ? aI + (wI(AI) - wI(XI)) + 1 : aI) < 0) return new lI(0);
          if (zI = zI / 7 + 2 | 0, uI = 0, 1 == sI)
            for (yI = 0, OI = OI[0], zI++;
              (uI < mI || yI) && zI--; uI++) dI = yI * vI + (DI[uI] || 0), JI[uI] = dI / OI | 0, yI = dI % OI | 0;
          else {
            for ((yI = vI / (OI[0] + 1) | 0) > 1 && (OI = II(OI, yI), DI = II(DI, yI), sI = OI.length, mI = DI.length), CI = sI, hI = (BI = DI.slice(0, sI)).length; hI < sI;) BI[hI++] = 0;
            (WI = OI.slice()).unshift(0), UI = OI[0], OI[1] >= vI / 2 && ++UI;
            do {
              yI = 0, (SI = LI(OI, BI, sI, hI)) < 0 ? (pI = BI[0], sI != hI && (pI = pI * vI + (BI[1] || 0)), (yI = pI / UI | 0) > 1 ? (yI >= vI && (yI = vI - 1), 1 == (SI = LI(TI = II(OI, yI), BI, HI = TI.length, hI = BI.length)) && (yI--, eI(TI, sI < HI ? WI : OI, HI))) : (0 == yI && (SI = yI = 1), TI = OI.slice()), (HI = TI.length) < hI && TI.unshift(0), eI(BI, TI, hI), -1 == SI && (SI = LI(OI, BI, sI, hI = BI.length)) < 1 && (yI++, eI(BI, sI < hI ? WI : OI, hI)), hI = BI.length) : 0 === SI && (yI++, BI = [0]), JI[uI++] = yI, SI && BI[0] ? BI[hI++] = DI[CI] || 0 : (BI = [DI[CI]], hI = 1)
            } while ((CI++ < mI || void 0 !== BI[0]) && zI--)
          }
          return JI[0] || JI.shift(), cI.e = GI, FI(cI, KI ? aI + wI(cI) + 1 : aI)
        }
      }();

      function CI(II, LI) {
        var eI, AI, aI, KI, fI, GI = 0,
          yI = 0,
          HI = II.constructor,
          vI = HI.precision;
        if (wI(II) > 16) throw Error(uI + wI(II));
        if (!II.s) return new HI(XI);
        for (null == LI ? (SI = !1, fI = vI) : fI = LI, KI = new HI(.03125); II.abs().gte(.1);) II = II.times(KI), yI += 5;
        for (fI += Math.log(TI(2, yI)) / Math.LN10 * 2 + 5 | 0, eI = AI = aI = new HI(XI), HI.precision = fI;;) {
          if (AI = FI(AI.times(II), fI), eI = eI.times(++GI), zI((KI = aI.plus(dI(AI, eI, fI))).d).slice(0, fI) === zI(aI.d).slice(0, fI)) {
            for (; yI--;) aI = FI(aI.times(aI), fI);
            return HI.precision = vI, null == LI ? (SI = !0, FI(aI, vI)) : aI
          }
          aI = KI
        }
      }

      function wI(II) {
        for (var LI = 7 * II.e, eI = II.d[0]; eI >= 10; eI /= 10) LI++;
        return LI
      }

      function mI(II, LI, eI) {
        if (LI > II.LN10.sd()) throw SI = !0, eI && (II.precision = eI), Error(fI + "LN10 precision limit exceeded");
        return FI(new II(II.LN10), LI)
      }

      function UI(II) {
        for (var LI = ""; II--;) LI += "0";
        return LI
      }

      function sI(II, LI) {
        var eI, AI, aI, KI, GI, uI, yI, TI, HI, vI = 1,
          cI = II,
          JI = cI.d,
          BI = cI.constructor,
          hI = BI.precision;
        if (cI.s < 1) throw Error(fI + (cI.s ? "NaN" : "-Infinity"));
        if (cI.eq(XI)) return new BI(0);
        if (null == LI ? (SI = !1, TI = hI) : TI = LI, cI.eq(10)) return null == LI && (SI = !0), mI(BI, TI);
        if (TI += 10, BI.precision = TI, AI = (eI = zI(JI)).charAt(0), KI = wI(cI), !(Math.abs(KI) < 15e14)) return yI = mI(BI, TI + 2, hI).times(KI + ""), cI = sI(new BI(AI + "." + eI.slice(1)), TI - 10).plus(yI), BI.precision = hI, null == LI ? (SI = !0, FI(cI, hI)) : cI;
        for (; AI < 7 && 1 != AI || 1 == AI && eI.charAt(1) > 3;) AI = (eI = zI((cI = cI.times(II)).d)).charAt(0), vI++;
        for (KI = wI(cI), AI > 1 ? (cI = new BI("0." + eI), KI++) : cI = new BI(AI + "." + eI.slice(1)), uI = GI = cI = dI(cI.minus(XI), cI.plus(XI), TI), HI = FI(cI.times(cI), TI), aI = 3;;) {
          if (GI = FI(GI.times(HI), TI), zI((yI = uI.plus(dI(GI, new BI(aI), TI))).d).slice(0, TI) === zI(uI.d).slice(0, TI)) return uI = uI.times(2), 0 !== KI && (uI = uI.plus(mI(BI, TI + 2, hI).times(KI + ""))), uI = dI(uI, new BI(vI), TI), BI.precision = hI, null == LI ? (SI = !0, FI(uI, hI)) : uI;
          uI = yI, aI += 2
        }
      }

      function WI(II, LI) {
        var eI, AI, XI;
        for ((eI = LI.indexOf(".")) > -1 && (LI = LI.replace(".", "")), (AI = LI.search(/e/i)) > 0 ? (eI < 0 && (eI = AI), eI += +LI.slice(AI + 1), LI = LI.substring(0, AI)) : eI < 0 && (eI = LI.length), AI = 0; 48 === LI.charCodeAt(AI);) ++AI;
        for (XI = LI.length; 48 === LI.charCodeAt(XI - 1);) --XI;
        if (LI = LI.slice(AI, XI)) {
          if (XI -= AI, eI = eI - AI - 1, II.e = yI(eI / 7), II.d = [], AI = (eI + 1) % 7, eI < 0 && (AI += 7), AI < XI) {
            for (AI && II.d.push(+LI.slice(0, AI)), XI -= 7; AI < XI;) II.d.push(+LI.slice(AI, AI += 7));
            AI = 7 - (LI = LI.slice(AI)).length
          } else AI -= XI;
          for (; AI--;) LI += "0";
          if (II.d.push(+LI), SI && (II.e > JI || II.e < -JI)) throw Error(uI + eI)
        } else II.s = 0, II.e = 0, II.d = [0];
        return II
      }

      function FI(II, LI, eI) {
        var AI, XI, aI, KI, fI, GI, HI, cI, BI = II.d;
        for (KI = 1, aI = BI[0]; aI >= 10; aI /= 10) KI++;
        if ((AI = LI - KI) < 0) AI += 7, XI = LI, HI = BI[cI = 0];
        else {
          if ((cI = Math.ceil((AI + 1) / 7)) >= (aI = BI.length)) return II;
          for (HI = aI = BI[cI], KI = 1; aI >= 10; aI /= 10) KI++;
          XI = (AI %= 7) - 7 + KI
        }
        if (void 0 !== eI && (fI = HI / (aI = TI(10, KI - XI - 1)) % 10 | 0, GI = LI < 0 || void 0 !== BI[cI + 1] || HI % aI, GI = eI < 4 ? (fI || GI) && (0 == eI || eI == (II.s < 0 ? 3 : 2)) : fI > 5 || 5 == fI && (4 == eI || GI || 6 == eI && (AI > 0 ? XI > 0 ? HI / TI(10, KI - XI) : 0 : BI[cI - 1]) % 10 & 1 || eI == (II.s < 0 ? 8 : 7))), LI < 1 || !BI[0]) return GI ? (aI = wI(II), BI.length = 1, LI = LI - aI - 1, BI[0] = TI(10, (7 - LI % 7) % 7), II.e = yI(-LI / 7) || 0) : (BI.length = 1, BI[0] = II.e = II.s = 0), II;
        if (0 == AI ? (BI.length = cI, aI = 1, cI--) : (BI.length = cI + 1, aI = TI(10, 7 - AI), BI[cI] = XI > 0 ? (HI / TI(10, KI - XI) % TI(10, XI) | 0) * aI : 0), GI)
          for (;;) {
            if (0 == cI) {
              (BI[0] += aI) == vI && (BI[0] = 1, ++II.e);
              break
            }
            if (BI[cI] += aI, BI[cI] != vI) break;
            BI[cI--] = 0, aI = 1
          }
        for (AI = BI.length; 0 === BI[--AI];) BI.pop();
        if (SI && (II.e > JI || II.e < -JI)) throw Error(uI + wI(II));
        return II
      }

      function lI(II, LI) {
        var eI, AI, XI, aI, KI, fI, GI, uI, yI, TI, HI = II.constructor,
          cI = HI.precision;
        if (!II.s || !LI.s) return LI.s ? LI.s = -LI.s : LI = new HI(II), SI ? FI(LI, cI) : LI;
        if (GI = II.d, TI = LI.d, AI = LI.e, uI = II.e, GI = GI.slice(), KI = uI - AI) {
          for ((yI = KI < 0) ? (eI = GI, KI = -KI, fI = TI.length) : (eI = TI, AI = uI, fI = GI.length), KI > (XI = Math.max(Math.ceil(cI / 7), fI) + 2) && (KI = XI, eI.length = 1), eI.reverse(), XI = KI; XI--;) eI.push(0);
          eI.reverse()
        } else {
          for ((yI = (XI = GI.length) < (fI = TI.length)) && (fI = XI), XI = 0; XI < fI; XI++)
            if (GI[XI] != TI[XI]) {
              yI = GI[XI] < TI[XI];
              break
            } KI = 0
        }
        for (yI && (eI = GI, GI = TI, TI = eI, LI.s = -LI.s), fI = GI.length, XI = TI.length - fI; XI > 0; --XI) GI[fI++] = 0;
        for (XI = TI.length; XI > KI;) {
          if (GI[--XI] < TI[XI]) {
            for (aI = XI; aI && 0 === GI[--aI];) GI[aI] = vI - 1;
            --GI[aI], GI[XI] += vI
          }
          GI[XI] -= TI[XI]
        }
        for (; 0 === GI[--fI];) GI.pop();
        for (; 0 === GI[0]; GI.shift()) --AI;
        return GI[0] ? (LI.d = GI, LI.e = AI, SI ? FI(LI, cI) : LI) : new HI(0)
      }

      function nI(II, LI, eI) {
        var AI, XI = wI(II),
          aI = zI(II.d),
          KI = aI.length;
        return LI ? (eI && (AI = eI - KI) > 0 ? aI = aI.charAt(0) + "." + aI.slice(1) + UI(AI) : KI > 1 && (aI = aI.charAt(0) + "." + aI.slice(1)), aI = aI + (XI < 0 ? "e" : "e+") + XI) : XI < 0 ? (aI = "0." + UI(-XI - 1) + aI, eI && (AI = eI - KI) > 0 && (aI += UI(AI))) : XI >= KI ? (aI += UI(XI + 1 - KI), eI && (AI = eI - XI - 1) > 0 && (aI = aI + "." + UI(AI))) : ((AI = XI + 1) < KI && (aI = aI.slice(0, AI) + "." + aI.slice(AI)), eI && (AI = eI - KI) > 0 && (XI + 1 === KI && (aI += "."), aI += UI(AI))), II.s < 0 ? "-" + aI : aI
      }

      function DI(II, LI) {
        if (II.length > LI) return II.length = LI, !0
      }

      function OI(II) {
        if (!II || "object" !== typeof II) throw Error(fI + "Object expected");
        var LI, eI, AI, XI = ["precision", 1, aI, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (LI = 0; LI < XI.length; LI += 3)
          if (void 0 !== (AI = II[eI = XI[LI]])) {
            if (!(yI(AI) === AI && AI >= XI[LI + 1] && AI <= XI[LI + 2])) throw Error(GI + eI + ": " + AI);
            this[eI] = AI
          } if (void 0 !== (AI = II[eI = "LN10"])) {
          if (AI != Math.LN10) throw Error(GI + eI + ": " + AI);
          this[eI] = new this(AI)
        }
        return this
      }
      KI = function II(LI) {
        var eI, AI, XI;

        function aI(II) {
          var LI = this;
          if (!(LI instanceof aI)) return new aI(II);
          if (LI.constructor = aI, II instanceof aI) return LI.s = II.s, LI.e = II.e, void(LI.d = (II = II.d) ? II.slice() : II);
          if ("number" === typeof II) {
            if (0 * II !== 0) throw Error(GI + II);
            if (II > 0) LI.s = 1;
            else {
              if (!(II < 0)) return LI.s = 0, LI.e = 0, void(LI.d = [0]);
              II = -II, LI.s = -1
            }
            return II === ~~II && II < 1e7 ? (LI.e = 0, void(LI.d = [II])) : WI(LI, II.toString())
          }
          if ("string" !== typeof II) throw Error(GI + II);
          if (45 === II.charCodeAt(0) ? (II = II.slice(1), LI.s = -1) : LI.s = 1, !HI.test(II)) throw Error(GI + II);
          WI(LI, II)
        }
        if (aI.prototype = BI, aI.ROUND_UP = 0, aI.ROUND_DOWN = 1, aI.ROUND_CEIL = 2, aI.ROUND_FLOOR = 3, aI.ROUND_HALF_UP = 4, aI.ROUND_HALF_DOWN = 5, aI.ROUND_HALF_EVEN = 6, aI.ROUND_HALF_CEIL = 7, aI.ROUND_HALF_FLOOR = 8, aI.clone = II, aI.config = aI.set = OI, void 0 === LI && (LI = {}), LI)
          for (XI = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], eI = 0; eI < XI.length;) LI.hasOwnProperty(AI = XI[eI++]) || (LI[AI] = this[AI]);
        return aI.config(LI), aI
      }(KI), KI.default = KI.Decimal = KI, XI = new KI(1), void 0 === (AI = function() {
        return KI
      }.call(LI, eI, LI, II)) || (II.exports = AI)
    }()
  },
  8635: (II, LI, eI) => {
    var AI = eI(8143)(eI(7998), "DataView");
    II.exports = AI
  },
  8131: (II, LI, eI) => {
    var AI = eI(8134),
      XI = eI(8169),
      aI = eI(8177),
      KI = eI(8184),
      SI = eI(8188);

    function fI(II) {
      var LI = -1,
        eI = null == II ? 0 : II.length;
      for (this.clear(); ++LI < eI;) {
        var AI = II[LI];
        this.set(AI[0], AI[1])
      }
    }
    fI.prototype.clear = AI, fI.prototype.delete = XI, fI.prototype.get = aI, fI.prototype.has = KI, fI.prototype.set = SI, II.exports = fI
  },
  8191: (II, LI, eI) => {
    var AI = eI(8194),
      XI = eI(8196),
      aI = eI(8215),
      KI = eI(8220),
      SI = eI(8223);

    function fI(II) {
      var LI = -1,
        eI = null == II ? 0 : II.length;
      for (this.clear(); ++LI < eI;) {
        var AI = II[LI];
        this.set(AI[0], AI[1])
      }
    }
    fI.prototype.clear = AI, fI.prototype.delete = XI, fI.prototype.get = aI, fI.prototype.has = KI, fI.prototype.set = SI, II.exports = fI
  },
  8231: (II, LI, eI) => {
    var AI = eI(8143)(eI(7998), "Map");
    II.exports = AI
  },
  8123: (II, LI, eI) => {
    var AI = eI(8127),
      XI = eI(8240),
      aI = eI(8252),
      KI = eI(8255),
      SI = eI(8260);

    function fI(II) {
      var LI = -1,
        eI = null == II ? 0 : II.length;
      for (this.clear(); ++LI < eI;) {
        var AI = II[LI];
        this.set(AI[0], AI[1])
      }
    }
    fI.prototype.clear = AI, fI.prototype.delete = XI, fI.prototype.get = aI, fI.prototype.has = KI, fI.prototype.set = SI, II.exports = fI
  },
  8640: (II, LI, eI) => {
    var AI = eI(8143)(eI(7998), "Promise");
    II.exports = AI
  },
  8643: (II, LI, eI) => {
    var AI = eI(8143)(eI(7998), "Set");
    II.exports = AI
  },
  8499: (II, LI, eI) => {
    var AI = eI(8123),
      XI = eI(8503),
      aI = eI(8506);

    function KI(II) {
      var LI = -1,
        eI = null == II ? 0 : II.length;
      for (this.__data__ = new AI; ++LI < eI;) this.add(II[LI])
    }
    KI.prototype.add = KI.prototype.push = XI, KI.prototype.has = aI, II.exports = KI
  },
  8446: (II, LI, eI) => {
    var AI = eI(8191),
      XI = eI(8448),
      aI = eI(8456),
      KI = eI(8461),
      SI = eI(8469),
      fI = eI(8473);

    function GI(II) {
      var LI = this.__data__ = new AI(II);
      this.size = LI.size
    }
    GI.prototype.clear = XI, GI.prototype.delete = aI, GI.prototype.get = KI, GI.prototype.has = SI, GI.prototype.set = fI, II.exports = GI
  },
  8035: (II, LI, eI) => {
    var AI = eI(7998).Symbol;
    II.exports = AI
  },
  8523: (II, LI, eI) => {
    var AI = eI(7998).Uint8Array;
    II.exports = AI
  },
  8650: (II, LI, eI) => {
    var AI = eI(8143)(eI(7998), "WeakMap");
    II.exports = AI
  },
  8758: II => {
    II.exports = function(II, LI, eI) {
      switch (eI.length) {
        case 0:
          return II.call(LI);
        case 1:
          return II.call(LI, eI[0]);
        case 2:
          return II.call(LI, eI[0], eI[1]);
        case 3:
          return II.call(LI, eI[0], eI[1], eI[2])
      }
      return II.apply(LI, eI)
    }
  },
  9118: II => {
    II.exports = function(II, LI) {
      for (var eI = -1, AI = null == II ? 0 : II.length; ++eI < AI;)
        if (!LI(II[eI], eI, II)) return !1;
      return !0
    }
  },
  8551: II => {
    II.exports = function(II, LI) {
      for (var eI = -1, AI = null == II ? 0 : II.length, XI = 0, aI = []; ++eI < AI;) {
        var KI = II[eI];
        LI(KI, eI, II) && (aI[XI++] = KI)
      }
      return aI
    }
  },
  8843: (II, LI, eI) => {
    var AI = eI(8847);
    II.exports = function(II, LI) {
      return !!(null == II ? 0 : II.length) && AI(II, LI, 0) > -1
    }
  },
  8862: II => {
    II.exports = function(II, LI, eI) {
      for (var AI = -1, XI = null == II ? 0 : II.length; ++AI < XI;)
        if (eI(LI, II[AI])) return !0;
      return !1
    }
  },
  8565: (II, LI, eI) => {
    var AI = eI(8573),
      XI = eI(8409),
      aI = eI(8070),
      KI = eI(8576),
      SI = eI(8381),
      fI = eI(8586),
      GI = Object.prototype.hasOwnProperty;
    II.exports = function(II, LI) {
      var eI = aI(II),
        uI = !eI && XI(II),
        yI = !eI && !uI && KI(II),
        TI = !eI && !uI && !yI && fI(II),
        HI = eI || uI || yI || TI,
        vI = HI ? AI(II.length, String) : [],
        cI = vI.length;
      for (var JI in II) !LI && !GI.call(II, JI) || HI && ("length" == JI || yI && ("offset" == JI || "parent" == JI) || TI && ("buffer" == JI || "byteLength" == JI || "byteOffset" == JI) || SI(JI, cI)) || vI.push(JI);
      return vI
    }
  },
  8278: II => {
    II.exports = function(II, LI) {
      for (var eI = -1, AI = null == II ? 0 : II.length, XI = Array(AI); ++eI < AI;) XI[eI] = LI(II[eI], eI, II);
      return XI
    }
  },
  8401: II => {
    II.exports = function(II, LI) {
      for (var eI = -1, AI = LI.length, XI = II.length; ++eI < AI;) II[XI + eI] = LI[eI];
      return II
    }
  },
  8515: II => {
    II.exports = function(II, LI) {
      for (var eI = -1, AI = null == II ? 0 : II.length; ++eI < AI;)
        if (LI(II[eI], eI, II)) return !0;
      return !1
    }
  },
  8921: II => {
    II.exports = function(II) {
      return II.split("")
    }
  },
  8203: (II, LI, eI) => {
    var AI = eI(8211);
    II.exports = function(II, LI) {
      for (var eI = II.length; eI--;)
        if (AI(II[eI][0], LI)) return eI;
      return -1
    }
  },
  9106: (II, LI, eI) => {
    var AI = eI(8780);
    II.exports = function(II, LI, eI) {
      "__proto__" == LI && AI ? AI(II, LI, {
        configurable: !0,
        enumerable: !0,
        value: eI,
        writable: !0
      }) : II[LI] = eI
    }
  },
  8709: (II, LI, eI) => {
    var AI = eI(8717),
      XI = eI(8727)(AI);
    II.exports = XI
  },
  9124: (II, LI, eI) => {
    var AI = eI(8709);
    II.exports = function(II, LI) {
      var eI = !0;
      return AI(II, (function(II, AI, XI) {
        return eI = !!LI(II, AI, XI)
      })), eI
    }
  },
  8997: (II, LI, eI) => {
    var AI = eI(8026);
    II.exports = function(II, LI, eI) {
      for (var XI = -1, aI = II.length; ++XI < aI;) {
        var KI = II[XI],
          SI = LI(KI);
        if (null != SI && (void 0 === fI ? SI === SI && !AI(SI) : eI(SI, fI))) var fI = SI,
          GI = KI
      }
      return GI
    }
  },
  8850: II => {
    II.exports = function(II, LI, eI, AI) {
      for (var XI = II.length, aI = eI + (AI ? 1 : -1); AI ? aI-- : ++aI < XI;)
        if (LI(II[aI], aI, II)) return aI;
      return -1
    }
  },
  8399: (II, LI, eI) => {
    var AI = eI(8401),
      XI = eI(8406);
    II.exports = function II(LI, eI, aI, KI, SI) {
      var fI = -1,
        GI = LI.length;
      for (aI || (aI = XI), SI || (SI = []); ++fI < GI;) {
        var uI = LI[fI];
        eI > 0 && aI(uI) ? eI > 1 ? II(uI, eI - 1, aI, KI, SI) : AI(SI, uI) : KI || (SI[SI.length] = uI)
      }
      return SI
    }
  },
  8719: (II, LI, eI) => {
    var AI = eI(8721)();
    II.exports = AI
  },
  8717: (II, LI, eI) => {
    var AI = eI(8719),
      XI = eI(8562);
    II.exports = function(II, LI) {
      return II && AI(II, LI, XI)
    }
  },
  8091: (II, LI, eI) => {
    var AI = eI(8097),
      XI = eI(8287);
    II.exports = function(II, LI) {
      for (var eI = 0, aI = (LI = AI(LI, II)).length; null != II && eI < aI;) II = II[XI(LI[eI++])];
      return eI && eI == aI ? II : void 0
    }
  },
  8544: (II, LI, eI) => {
    var AI = eI(8401),
      XI = eI(8070);
    II.exports = function(II, LI, eI) {
      var aI = LI(II);
      return XI(II) ? aI : AI(aI, eI(II))
    }
  },
  8030: (II, LI, eI) => {
    var AI = eI(8035),
      XI = eI(8037),
      aI = eI(8041),
      KI = AI ? AI.toStringTag : void 0;
    II.exports = function(II) {
      return null == II ? void 0 === II ? "[object Undefined]" : "[object Null]" : KI && KI in Object(II) ? XI(II) : aI(II)
    }
  },
  9003: II => {
    II.exports = function(II, LI) {
      return II > LI
    }
  },
  8674: II => {
    II.exports = function(II, LI) {
      return null != II && LI in Object(II)
    }
  },
  8847: (II, LI, eI) => {
    var AI = eI(8850),
      XI = eI(8853),
      aI = eI(8857);
    II.exports = function(II, LI, eI) {
      return LI === LI ? aI(II, LI, eI) : AI(II, XI, eI)
    }
  },
  8417: (II, LI, eI) => {
    var AI = eI(8030),
      XI = eI(8050);
    II.exports = function(II) {
      return XI(II) && "[object Arguments]" == AI(II)
    }
  },
  8479: (II, LI, eI) => {
    var AI = eI(8481),
      XI = eI(8050);
    II.exports = function II(LI, eI, aI, KI, SI) {
      return LI === eI || (null == LI || null == eI || !XI(LI) && !XI(eI) ? LI !== LI && eI !== eI : AI(LI, eI, aI, KI, II, SI))
    }
  },
  8481: (II, LI, eI) => {
    var AI = eI(8446),
      XI = eI(8490),
      aI = eI(8521),
      KI = eI(8535),
      SI = eI(8630),
      fI = eI(8070),
      GI = eI(8576),
      uI = eI(8586),
      yI = "[object Arguments]",
      TI = "[object Array]",
      HI = "[object Object]",
      vI = Object.prototype.hasOwnProperty;
    II.exports = function(II, LI, eI, cI, JI, BI) {
      var hI = fI(II),
        pI = fI(LI),
        zI = hI ? TI : SI(II),
        dI = pI ? TI : SI(LI),
        CI = (zI = zI == yI ? HI : zI) == HI,
        wI = (dI = dI == yI ? HI : dI) == HI,
        mI = zI == dI;
      if (mI && GI(II)) {
        if (!GI(LI)) return !1;
        hI = !0, CI = !1
      }
      if (mI && !CI) return BI || (BI = new AI), hI || uI(II) ? XI(II, LI, eI, cI, JI, BI) : aI(II, LI, zI, eI, cI, JI, BI);
      if (!(1 & eI)) {
        var UI = CI && vI.call(II, "__wrapped__"),
          sI = wI && vI.call(LI, "__wrapped__");
        if (UI || sI) {
          var WI = UI ? II.value() : II,
            FI = sI ? LI.value() : LI;
          return BI || (BI = new AI), JI(WI, FI, eI, cI, BI)
        }
      }
      return !!mI && (BI || (BI = new AI), KI(II, LI, eI, cI, JI, BI))
    }
  },
  8444: (II, LI, eI) => {
    var AI = eI(8446),
      XI = eI(8479);
    II.exports = function(II, LI, eI, aI) {
      var KI = eI.length,
        SI = KI,
        fI = !aI;
      if (null == II) return !SI;
      for (II = Object(II); KI--;) {
        var GI = eI[KI];
        if (fI && GI[2] ? GI[1] !== II[GI[0]] : !(GI[0] in II)) return !1
      }
      for (; ++KI < SI;) {
        var uI = (GI = eI[KI])[0],
          yI = II[uI],
          TI = GI[1];
        if (fI && GI[2]) {
          if (void 0 === yI && !(uI in II)) return !1
        } else {
          var HI = new AI;
          if (aI) var vI = aI(yI, TI, uI, II, LI, HI);
          if (!(void 0 === vI ? XI(TI, yI, 3, aI, HI) : vI)) return !1
        }
      }
      return !0
    }
  },
  8853: II => {
    II.exports = function(II) {
      return II !== II
    }
  },
  8152: (II, LI, eI) => {
    var AI = eI(8156),
      XI = eI(8159),
      aI = eI(7987),
      KI = eI(8164),
      SI = /^\[object .+?Constructor\]$/,
      fI = Function.prototype,
      GI = Object.prototype,
      uI = fI.toString,
      yI = GI.hasOwnProperty,
      TI = RegExp("^" + uI.call(yI).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    II.exports = function(II) {
      return !(!aI(II) || XI(II)) && (AI(II) ? TI : SI).test(KI(II))
    }
  },
  8589: (II, LI, eI) => {
    var AI = eI(8030),
      XI = eI(8378),
      aI = eI(8050),
      KI = {};
    KI["[object Float32Array]"] = KI["[object Float64Array]"] = KI["[object Int8Array]"] = KI["[object Int16Array]"] = KI["[object Int32Array]"] = KI["[object Uint8Array]"] = KI["[object Uint8ClampedArray]"] = KI["[object Uint16Array]"] = KI["[object Uint32Array]"] = !0, KI["[object Arguments]"] = KI["[object Array]"] = KI["[object ArrayBuffer]"] = KI["[object Boolean]"] = KI["[object DataView]"] = KI["[object Date]"] = KI["[object Error]"] = KI["[object Function]"] = KI["[object Map]"] = KI["[object Number]"] = KI["[object Object]"] = KI["[object RegExp]"] = KI["[object Set]"] = KI["[object String]"] = KI["[object WeakMap]"] = !1, II.exports = function(II) {
      return aI(II) && XI(II.length) && !!KI[AI(II)]
    }
  },
  8430: (II, LI, eI) => {
    var AI = eI(8436),
      XI = eI(8668),
      aI = eI(8683),
      KI = eI(8070),
      SI = eI(8685);
    II.exports = function(II) {
      return "function" == typeof II ? II : null == II ? aI : "object" == typeof II ? KI(II) ? XI(II[0], II[1]) : AI(II) : SI(II)
    }
  },
  8602: (II, LI, eI) => {
    var AI = eI(8611),
      XI = eI(8617),
      aI = Object.prototype.hasOwnProperty;
    II.exports = function(II) {
      if (!AI(II)) return XI(II);
      var LI = [];
      for (var eI in Object(II)) aI.call(II, eI) && "constructor" != eI && LI.push(eI);
      return LI
    }
  },
  9013: II => {
    II.exports = function(II, LI) {
      return II < LI
    }
  },
  8706: (II, LI, eI) => {
    var AI = eI(8709),
      XI = eI(8369);
    II.exports = function(II, LI) {
      var eI = -1,
        aI = XI(II) ? Array(II.length) : [];
      return AI(II, (function(II, AI, XI) {
        aI[++eI] = LI(II, AI, XI)
      })), aI
    }
  },
  8436: (II, LI, eI) => {
    var AI = eI(8444),
      XI = eI(8658),
      aI = eI(8666);
    II.exports = function(II) {
      var LI = XI(II);
      return 1 == LI.length && LI[0][2] ? aI(LI[0][0], LI[0][1]) : function(eI) {
        return eI === II || AI(eI, II, LI)
      }
    }
  },
  8668: (II, LI, eI) => {
    var AI = eI(8479),
      XI = eI(8084),
      aI = eI(8670),
      KI = eI(8103),
      SI = eI(8661),
      fI = eI(8666),
      GI = eI(8287);
    II.exports = function(II, LI) {
      return KI(II) && SI(LI) ? fI(GI(II), LI) : function(eI) {
        var KI = XI(eI, II);
        return void 0 === KI && KI === LI ? aI(eI, II) : AI(LI, KI, 3)
      }
    }
  },
  8425: (II, LI, eI) => {
    var AI = eI(8278),
      XI = eI(8091),
      aI = eI(8430),
      KI = eI(8706),
      SI = eI(8735),
      fI = eI(8593),
      GI = eI(8741),
      uI = eI(8683),
      yI = eI(8070);
    II.exports = function(II, LI, eI) {
      LI = LI.length ? AI(LI, (function(II) {
        return yI(II) ? function(LI) {
          return XI(LI, 1 === II.length ? II[0] : II)
        } : II
      })) : [uI];
      var TI = -1;
      LI = AI(LI, fI(aI));
      var HI = KI(II, (function(II, eI, XI) {
        return {
          criteria: AI(LI, (function(LI) {
            return LI(II)
          })),
          index: ++TI,
          value: II
        }
      }));
      return SI(HI, (function(II, LI) {
        return GI(II, LI, eI)
      }))
    }
  },
  8694: II => {
    II.exports = function(II) {
      return function(LI) {
        return null == LI ? void 0 : LI[II]
      }
    }
  },
  8697: (II, LI, eI) => {
    var AI = eI(8091);
    II.exports = function(II) {
      return function(LI) {
        return AI(LI, II)
      }
    }
  },
  8360: II => {
    var LI = Math.ceil,
      eI = Math.max;
    II.exports = function(II, AI, XI, aI) {
      for (var KI = -1, SI = eI(LI((AI - II) / (XI || 1)), 0), fI = Array(SI); SI--;) fI[aI ? SI : ++KI] = II, II += XI;
      return fI
    }
  },
  8748: (II, LI, eI) => {
    var AI = eI(8683),
      XI = eI(8750),
      aI = eI(8762);
    II.exports = function(II, LI) {
      return aI(XI(II, LI, AI), II + "")
    }
  },
  8770: (II, LI, eI) => {
    var AI = eI(8778),
      XI = eI(8780),
      aI = eI(8683),
      KI = XI ? function(II, LI) {
        return XI(II, "toString", {
          configurable: !0,
          enumerable: !1,
          value: AI(LI),
          writable: !0
        })
      } : aI;
    II.exports = KI
  },
  8899: II => {
    II.exports = function(II, LI, eI) {
      var AI = -1,
        XI = II.length;
      LI < 0 && (LI = -LI > XI ? 0 : XI + LI), (eI = eI > XI ? XI : eI) < 0 && (eI += XI), XI = LI > eI ? 0 : eI - LI >>> 0, LI >>>= 0;
      for (var aI = Array(XI); ++AI < XI;) aI[AI] = II[AI + LI];
      return aI
    }
  },
  9179: (II, LI, eI) => {
    var AI = eI(8709);
    II.exports = function(II, LI) {
      var eI;
      return AI(II, (function(II, AI, XI) {
        return !(eI = LI(II, AI, XI))
      })), !!eI
    }
  },
  8735: II => {
    II.exports = function(II, LI) {
      var eI = II.length;
      for (II.sort(LI); eI--;) II[eI] = II[eI].value;
      return II
    }
  },
  8573: II => {
    II.exports = function(II, LI) {
      for (var eI = -1, AI = Array(II); ++eI < II;) AI[eI] = LI(eI);
      return AI
    }
  },
  8273: (II, LI, eI) => {
    var AI = eI(8035),
      XI = eI(8278),
      aI = eI(8070),
      KI = eI(8026),
      SI = AI ? AI.prototype : void 0,
      fI = SI ? SI.toString : void 0;
    II.exports = function II(LI) {
      if ("string" == typeof LI) return LI;
      if (aI(LI)) return XI(LI, II) + "";
      if (KI(LI)) return fI ? fI.call(LI) : "";
      var eI = LI + "";
      return "0" == eI && 1 / LI == -1 / 0 ? "-0" : eI
    }
  },
  8012: (II, LI, eI) => {
    var AI = eI(8021),
      XI = /^\s+/;
    II.exports = function(II) {
      return II ? II.slice(0, AI(II) + 1).replace(XI, "") : II
    }
  },
  8593: II => {
    II.exports = function(II) {
      return function(LI) {
        return II(LI)
      }
    }
  },
  8839: (II, LI, eI) => {
    var AI = eI(8499),
      XI = eI(8843),
      aI = eI(8862),
      KI = eI(8519),
      SI = eI(8865),
      fI = eI(8533);
    II.exports = function(II, LI, eI) {
      var GI = -1,
        uI = XI,
        yI = II.length,
        TI = !0,
        HI = [],
        vI = HI;
      if (eI) TI = !1, uI = aI;
      else if (yI >= 200) {
        var cI = LI ? null : SI(II);
        if (cI) return fI(cI);
        TI = !1, uI = KI, vI = new AI
      } else vI = LI ? [] : HI;
      II: for (; ++GI < yI;) {
        var JI = II[GI],
          BI = LI ? LI(JI) : JI;
        if (JI = eI || 0 !== JI ? JI : 0, TI && BI === BI) {
          for (var hI = vI.length; hI--;)
            if (vI[hI] === BI) continue II;
          LI && vI.push(BI), HI.push(JI)
        } else uI(vI, BI, eI) || (vI !== HI && vI.push(BI), HI.push(JI))
      }
      return HI
    }
  },
  8519: II => {
    II.exports = function(II, LI) {
      return II.has(LI)
    }
  },
  8097: (II, LI, eI) => {
    var AI = eI(8070),
      XI = eI(8103),
      aI = eI(8107),
      KI = eI(8267);
    II.exports = function(II, LI) {
      return AI(II) ? II : XI(II, LI) ? [II] : aI(KI(II))
    }
  },
  8892: (II, LI, eI) => {
    var AI = eI(8899);
    II.exports = function(II, LI, eI) {
      var XI = II.length;
      return eI = void 0 === eI ? XI : eI, !LI && eI >= XI ? II : AI(II, LI, eI)
    }
  },
  8745: (II, LI, eI) => {
    var AI = eI(8026);
    II.exports = function(II, LI) {
      if (II !== LI) {
        var eI = void 0 !== II,
          XI = null === II,
          aI = II === II,
          KI = AI(II),
          SI = void 0 !== LI,
          fI = null === LI,
          GI = LI === LI,
          uI = AI(LI);
        if (!fI && !uI && !KI && II > LI || KI && SI && GI && !fI && !uI || XI && SI && GI || !eI && GI || !aI) return 1;
        if (!XI && !KI && !uI && II < LI || uI && eI && aI && !XI && !KI || fI && eI && aI || !SI && aI || !GI) return -1
      }
      return 0
    }
  },
  8741: (II, LI, eI) => {
    var AI = eI(8745);
    II.exports = function(II, LI, eI) {
      for (var XI = -1, aI = II.criteria, KI = LI.criteria, SI = aI.length, fI = eI.length; ++XI < SI;) {
        var GI = AI(aI[XI], KI[XI]);
        if (GI) return XI >= fI ? GI : GI * ("desc" == eI[XI] ? -1 : 1)
      }
      return II.index - LI.index
    }
  },
  8162: (II, LI, eI) => {
    var AI = eI(7998)["__core-js_shared__"];
    II.exports = AI
  },
  8727: (II, LI, eI) => {
    var AI = eI(8369);
    II.exports = function(II, LI) {
      return function(eI, XI) {
        if (null == eI) return eI;
        if (!AI(eI)) return II(eI, XI);
        for (var aI = eI.length, KI = LI ? aI : -1, SI = Object(eI);
          (LI ? KI-- : ++KI < aI) && !1 !== XI(SI[KI], KI, SI););
        return eI
      }
    }
  },
  8721: II => {
    II.exports = function(II) {
      return function(LI, eI, AI) {
        for (var XI = -1, aI = Object(LI), KI = AI(LI), SI = KI.length; SI--;) {
          var fI = KI[II ? SI : ++XI];
          if (!1 === eI(aI[fI], fI, aI)) break
        }
        return LI
      }
    }
  },
  8888: (II, LI, eI) => {
    var AI = eI(8892),
      XI = eI(8908),
      aI = eI(8917),
      KI = eI(8267);
    II.exports = function(II) {
      return function(LI) {
        LI = KI(LI);
        var eI = XI(LI) ? aI(LI) : void 0,
          SI = eI ? eI[0] : LI.charAt(0),
          fI = eI ? AI(eI, 1).join("") : LI.slice(1);
        return SI[II]() + fI
      }
    }
  },
  9204: (II, LI, eI) => {
    var AI = eI(8430),
      XI = eI(8369),
      aI = eI(8562);
    II.exports = function(II) {
      return function(LI, eI, KI) {
        var SI = Object(LI);
        if (!XI(LI)) {
          var fI = AI(eI, 3);
          LI = aI(LI), eI = function(II) {
            return fI(SI[II], II, SI)
          }
        }
        var GI = II(LI, eI, KI);
        return GI > -1 ? SI[fI ? LI[GI] : GI] : void 0
      }
    }
  },
  8356: (II, LI, eI) => {
    var AI = eI(8360),
      XI = eI(8362),
      aI = eI(8389);
    II.exports = function(II) {
      return function(LI, eI, KI) {
        return KI && "number" != typeof KI && XI(LI, eI, KI) && (eI = KI = void 0), LI = aI(LI), void 0 === eI ? (eI = LI, LI = 0) : eI = aI(eI), KI = void 0 === KI ? LI < eI ? 1 : -1 : aI(KI), AI(LI, eI, KI, II)
      }
    }
  },
  8865: (II, LI, eI) => {
    var AI = eI(8643),
      XI = eI(8869),
      aI = eI(8533),
      KI = AI && 1 / aI(new AI([, -0]))[1] == 1 / 0 ? function(II) {
        return new AI(II)
      } : XI;
    II.exports = KI
  },
  8780: (II, LI, eI) => {
    var AI = eI(8143),
      XI = function() {
        try {
          var II = AI(Object, "defineProperty");
          return II({}, "", {}), II
        } catch (LI) {}
      }();
    II.exports = XI
  },
  8490: (II, LI, eI) => {
    var AI = eI(8499),
      XI = eI(8515),
      aI = eI(8519);
    II.exports = function(II, LI, eI, KI, SI, fI) {
      var GI = 1 & eI,
        uI = II.length,
        yI = LI.length;
      if (uI != yI && !(GI && yI > uI)) return !1;
      var TI = fI.get(II),
        HI = fI.get(LI);
      if (TI && HI) return TI == LI && HI == II;
      var vI = -1,
        cI = !0,
        JI = 2 & eI ? new AI : void 0;
      for (fI.set(II, LI), fI.set(LI, II); ++vI < uI;) {
        var BI = II[vI],
          hI = LI[vI];
        if (KI) var pI = GI ? KI(hI, BI, vI, LI, II, fI) : KI(BI, hI, vI, II, LI, fI);
        if (void 0 !== pI) {
          if (pI) continue;
          cI = !1;
          break
        }
        if (JI) {
          if (!XI(LI, (function(II, LI) {
              if (!aI(JI, LI) && (BI === II || SI(BI, II, eI, KI, fI))) return JI.push(LI)
            }))) {
            cI = !1;
            break
          }
        } else if (BI !== hI && !SI(BI, hI, eI, KI, fI)) {
          cI = !1;
          break
        }
      }
      return fI.delete(II), fI.delete(LI), cI
    }
  },
  8521: (II, LI, eI) => {
    var AI = eI(8035),
      XI = eI(8523),
      aI = eI(8211),
      KI = eI(8490),
      SI = eI(8527),
      fI = eI(8533),
      GI = AI ? AI.prototype : void 0,
      uI = GI ? GI.valueOf : void 0;
    II.exports = function(II, LI, eI, AI, GI, yI, TI) {
      switch (eI) {
        case "[object DataView]":
          if (II.byteLength != LI.byteLength || II.byteOffset != LI.byteOffset) return !1;
          II = II.buffer, LI = LI.buffer;
        case "[object ArrayBuffer]":
          return !(II.byteLength != LI.byteLength || !yI(new XI(II), new XI(LI)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return aI(+II, +LI);
        case "[object Error]":
          return II.name == LI.name && II.message == LI.message;
        case "[object RegExp]":
        case "[object String]":
          return II == LI + "";
        case "[object Map]":
          var HI = SI;
        case "[object Set]":
          var vI = 1 & AI;
          if (HI || (HI = fI), II.size != LI.size && !vI) return !1;
          var cI = TI.get(II);
          if (cI) return cI == LI;
          AI |= 2, TI.set(II, LI);
          var JI = KI(HI(II), HI(LI), AI, GI, yI, TI);
          return TI.delete(II), JI;
        case "[object Symbol]":
          if (uI) return uI.call(II) == uI.call(LI)
      }
      return !1
    }
  },
  8535: (II, LI, eI) => {
    var AI = eI(8542),
      XI = Object.prototype.hasOwnProperty;
    II.exports = function(II, LI, eI, aI, KI, SI) {
      var fI = 1 & eI,
        GI = AI(II),
        uI = GI.length;
      if (uI != AI(LI).length && !fI) return !1;
      for (var yI = uI; yI--;) {
        var TI = GI[yI];
        if (!(fI ? TI in LI : XI.call(LI, TI))) return !1
      }
      var HI = SI.get(II),
        vI = SI.get(LI);
      if (HI && vI) return HI == LI && vI == II;
      var cI = !0;
      SI.set(II, LI), SI.set(LI, II);
      for (var JI = fI; ++yI < uI;) {
        var BI = II[TI = GI[yI]],
          hI = LI[TI];
        if (aI) var pI = fI ? aI(hI, BI, TI, LI, II, SI) : aI(BI, hI, TI, II, LI, SI);
        if (!(void 0 === pI ? BI === hI || KI(BI, hI, eI, aI, SI) : pI)) {
          cI = !1;
          break
        }
        JI || (JI = "constructor" == TI)
      }
      if (cI && !JI) {
        var zI = II.constructor,
          dI = LI.constructor;
        zI == dI || !("constructor" in II) || !("constructor" in LI) || "function" == typeof zI && zI instanceof zI && "function" == typeof dI && dI instanceof dI || (cI = !1)
      }
      return SI.delete(II), SI.delete(LI), cI
    }
  },
  8002: (II, LI, eI) => {
    var AI = "object" == typeof eI.g && eI.g && eI.g.Object === Object && eI.g;
    II.exports = AI
  },
  8542: (II, LI, eI) => {
    var AI = eI(8544),
      XI = eI(8548),
      aI = eI(8562);
    II.exports = function(II) {
      return AI(II, aI, XI)
    }
  },
  8242: (II, LI, eI) => {
    var AI = eI(8245);
    II.exports = function(II, LI) {
      var eI = II.__data__;
      return AI(LI) ? eI["string" == typeof LI ? "string" : "hash"] : eI.map
    }
  },
  8658: (II, LI, eI) => {
    var AI = eI(8661),
      XI = eI(8562);
    II.exports = function(II) {
      for (var LI = XI(II), eI = LI.length; eI--;) {
        var aI = LI[eI],
          KI = II[aI];
        LI[eI] = [aI, KI, AI(KI)]
      }
      return LI
    }
  },
  8143: (II, LI, eI) => {
    var AI = eI(8152),
      XI = eI(8166);
    II.exports = function(II, LI) {
      var eI = XI(II, LI);
      return AI(eI) ? eI : void 0
    }
  },
  9157: (II, LI, eI) => {
    var AI = eI(8625)(Object.getPrototypeOf, Object);
    II.exports = AI
  },
  8037: (II, LI, eI) => {
    var AI = eI(8035),
      XI = Object.prototype,
      aI = XI.hasOwnProperty,
      KI = XI.toString,
      SI = AI ? AI.toStringTag : void 0;
    II.exports = function(II) {
      var LI = aI.call(II, SI),
        eI = II[SI];
      try {
        II[SI] = void 0;
        var AI = !0
      } catch (fI) {}
      var XI = KI.call(II);
      return AI && (LI ? II[SI] = eI : delete II[SI]), XI
    }
  },
  8548: (II, LI, eI) => {
    var AI = eI(8551),
      XI = eI(8554),
      aI = Object.prototype.propertyIsEnumerable,
      KI = Object.getOwnPropertySymbols,
      SI = KI ? function(II) {
        return null == II ? [] : (II = Object(II), AI(KI(II), (function(LI) {
          return aI.call(II, LI)
        })))
      } : XI;
    II.exports = SI
  },
  8630: (II, LI, eI) => {
    var AI = eI(8635),
      XI = eI(8231),
      aI = eI(8640),
      KI = eI(8643),
      SI = eI(8650),
      fI = eI(8030),
      GI = eI(8164),
      uI = "[object Map]",
      yI = "[object Promise]",
      TI = "[object Set]",
      HI = "[object WeakMap]",
      vI = "[object DataView]",
      cI = GI(AI),
      JI = GI(XI),
      BI = GI(aI),
      hI = GI(KI),
      pI = GI(SI),
      zI = fI;
    (AI && zI(new AI(new ArrayBuffer(1))) != vI || XI && zI(new XI) != uI || aI && zI(aI.resolve()) != yI || KI && zI(new KI) != TI || SI && zI(new SI) != HI) && (zI = function(II) {
      var LI = fI(II),
        eI = "[object Object]" == LI ? II.constructor : void 0,
        AI = eI ? GI(eI) : "";
      if (AI) switch (AI) {
        case cI:
          return vI;
        case JI:
          return uI;
        case BI:
          return yI;
        case hI:
          return TI;
        case pI:
          return HI
      }
      return LI
    }), II.exports = zI
  },
  8166: II => {
    II.exports = function(II, LI) {
      return null == II ? void 0 : II[LI]
    }
  },
  8676: (II, LI, eI) => {
    var AI = eI(8097),
      XI = eI(8409),
      aI = eI(8070),
      KI = eI(8381),
      SI = eI(8378),
      fI = eI(8287);
    II.exports = function(II, LI, eI) {
      for (var GI = -1, uI = (LI = AI(LI, II)).length, yI = !1; ++GI < uI;) {
        var TI = fI(LI[GI]);
        if (!(yI = null != II && eI(II, TI))) break;
        II = II[TI]
      }
      return yI || ++GI != uI ? yI : !!(uI = null == II ? 0 : II.length) && SI(uI) && KI(TI, uI) && (aI(II) || XI(II))
    }
  },
  8908: II => {
    var LI = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    II.exports = function(II) {
      return LI.test(II)
    }
  },
  8134: (II, LI, eI) => {
    var AI = eI(8136);
    II.exports = function() {
      this.__data__ = AI ? AI(null) : {}, this.size = 0
    }
  },
  8169: II => {
    II.exports = function(II) {
      var LI = this.has(II) && delete this.__data__[II];
      return this.size -= LI ? 1 : 0, LI
    }
  },
  8177: (II, LI, eI) => {
    var AI = eI(8136),
      XI = Object.prototype.hasOwnProperty;
    II.exports = function(II) {
      var LI = this.__data__;
      if (AI) {
        var eI = LI[II];
        return "__lodash_hash_undefined__" === eI ? void 0 : eI
      }
      return XI.call(LI, II) ? LI[II] : void 0
    }
  },
  8184: (II, LI, eI) => {
    var AI = eI(8136),
      XI = Object.prototype.hasOwnProperty;
    II.exports = function(II) {
      var LI = this.__data__;
      return AI ? void 0 !== LI[II] : XI.call(LI, II)
    }
  },
  8188: (II, LI, eI) => {
    var AI = eI(8136);
    II.exports = function(II, LI) {
      var eI = this.__data__;
      return this.size += this.has(II) ? 0 : 1, eI[II] = AI && void 0 === LI ? "__lodash_hash_undefined__" : LI, this
    }
  },
  8406: (II, LI, eI) => {
    var AI = eI(8035),
      XI = eI(8409),
      aI = eI(8070),
      KI = AI ? AI.isConcatSpreadable : void 0;
    II.exports = function(II) {
      return aI(II) || XI(II) || !!(KI && II && II[KI])
    }
  },
  8381: II => {
    var LI = /^(?:0|[1-9]\d*)$/;
    II.exports = function(II, eI) {
      var AI = typeof II;
      return !!(eI = null == eI ? 9007199254740991 : eI) && ("number" == AI || "symbol" != AI && LI.test(II)) && II > -1 && II % 1 == 0 && II < eI
    }
  },
  8362: (II, LI, eI) => {
    var AI = eI(8211),
      XI = eI(8369),
      aI = eI(8381),
      KI = eI(7987);
    II.exports = function(II, LI, eI) {
      if (!KI(eI)) return !1;
      var SI = typeof LI;
      return !!("number" == SI ? XI(eI) && aI(LI, eI.length) : "string" == SI && LI in eI) && AI(eI[LI], II)
    }
  },
  8103: (II, LI, eI) => {
    var AI = eI(8070),
      XI = eI(8026),
      aI = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      KI = /^\w*$/;
    II.exports = function(II, LI) {
      if (AI(II)) return !1;
      var eI = typeof II;
      return !("number" != eI && "symbol" != eI && "boolean" != eI && null != II && !XI(II)) || (KI.test(II) || !aI.test(II) || null != LI && II in Object(LI))
    }
  },
  8245: II => {
    II.exports = function(II) {
      var LI = typeof II;
      return "string" == LI || "number" == LI || "symbol" == LI || "boolean" == LI ? "__proto__" !== II : null === II
    }
  },
  8159: (II, LI, eI) => {
    var AI = eI(8162),
      XI = function() {
        var II = /[^.]+$/.exec(AI && AI.keys && AI.keys.IE_PROTO || "");
        return II ? "Symbol(src)_1." + II : ""
      }();
    II.exports = function(II) {
      return !!XI && XI in II
    }
  },
  8611: II => {
    var LI = Object.prototype;
    II.exports = function(II) {
      var eI = II && II.constructor;
      return II === ("function" == typeof eI && eI.prototype || LI)
    }
  },
  8661: (II, LI, eI) => {
    var AI = eI(7987);
    II.exports = function(II) {
      return II === II && !AI(II)
    }
  },
  8194: II => {
    II.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  8196: (II, LI, eI) => {
    var AI = eI(8203),
      XI = Array.prototype.splice;
    II.exports = function(II) {
      var LI = this.__data__,
        eI = AI(LI, II);
      return !(eI < 0) && (eI == LI.length - 1 ? LI.pop() : XI.call(LI, eI, 1), --this.size, !0)
    }
  },
  8215: (II, LI, eI) => {
    var AI = eI(8203);
    II.exports = function(II) {
      var LI = this.__data__,
        eI = AI(LI, II);
      return eI < 0 ? void 0 : LI[eI][1]
    }
  },
  8220: (II, LI, eI) => {
    var AI = eI(8203);
    II.exports = function(II) {
      return AI(this.__data__, II) > -1
    }
  },
  8223: (II, LI, eI) => {
    var AI = eI(8203);
    II.exports = function(II, LI) {
      var eI = this.__data__,
        XI = AI(eI, II);
      return XI < 0 ? (++this.size, eI.push([II, LI])) : eI[XI][1] = LI, this
    }
  },
  8127: (II, LI, eI) => {
    var AI = eI(8131),
      XI = eI(8191),
      aI = eI(8231);
    II.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new AI,
        map: new(aI || XI),
        string: new AI
      }
    }
  },
  8240: (II, LI, eI) => {
    var AI = eI(8242);
    II.exports = function(II) {
      var LI = AI(this, II).delete(II);
      return this.size -= LI ? 1 : 0, LI
    }
  },
  8252: (II, LI, eI) => {
    var AI = eI(8242);
    II.exports = function(II) {
      return AI(this, II).get(II)
    }
  },
  8255: (II, LI, eI) => {
    var AI = eI(8242);
    II.exports = function(II) {
      return AI(this, II).has(II)
    }
  },
  8260: (II, LI, eI) => {
    var AI = eI(8242);
    II.exports = function(II, LI) {
      var eI = AI(this, II),
        XI = eI.size;
      return eI.set(II, LI), this.size += eI.size == XI ? 0 : 1, this
    }
  },
  8527: II => {
    II.exports = function(II) {
      var LI = -1,
        eI = Array(II.size);
      return II.forEach((function(II, AI) {
        eI[++LI] = [AI, II]
      })), eI
    }
  },
  8666: II => {
    II.exports = function(II, LI) {
      return function(eI) {
        return null != eI && (eI[II] === LI && (void 0 !== LI || II in Object(eI)))
      }
    }
  },
  8109: (II, LI, eI) => {
    var AI = eI(8115);
    II.exports = function(II) {
      var LI = AI(II, (function(II) {
          return 500 === eI.size && eI.clear(), II
        })),
        eI = LI.cache;
      return LI
    }
  },
  8136: (II, LI, eI) => {
    var AI = eI(8143)(Object, "create");
    II.exports = AI
  },
  8617: (II, LI, eI) => {
    var AI = eI(8625)(Object.keys, Object);
    II.exports = AI
  },
  8599: (II, LI, eI) => {
    II = eI.nmd(II);
    var AI = eI(8002),
      XI = LI && !LI.nodeType && LI,
      aI = XI && II && !II.nodeType && II,
      KI = aI && aI.exports === XI && AI.process,
      SI = function() {
        try {
          var II = aI && aI.require && aI.require("util").types;
          return II || KI && KI.binding && KI.binding("util")
        } catch (LI) {}
      }();
    II.exports = SI
  },
  8041: II => {
    var LI = Object.prototype.toString;
    II.exports = function(II) {
      return LI.call(II)
    }
  },
  8625: II => {
    II.exports = function(II, LI) {
      return function(eI) {
        return II(LI(eI))
      }
    }
  },
  8750: (II, LI, eI) => {
    var AI = eI(8758),
      XI = Math.max;
    II.exports = function(II, LI, eI) {
      return LI = XI(void 0 === LI ? II.length - 1 : LI, 0),
        function() {
          for (var aI = arguments, KI = -1, SI = XI(aI.length - LI, 0), fI = Array(SI); ++KI < SI;) fI[KI] = aI[LI + KI];
          KI = -1;
          for (var GI = Array(LI + 1); ++KI < LI;) GI[KI] = aI[KI];
          return GI[LI] = eI(fI), AI(II, this, GI)
        }
    }
  },
  7998: (II, LI, eI) => {
    var AI = eI(8002),
      XI = "object" == typeof self && self && self.Object === Object && self,
      aI = AI || XI || Function("return this")();
    II.exports = aI
  },
  8503: II => {
    II.exports = function(II) {
      return this.__data__.set(II, "__lodash_hash_undefined__"), this
    }
  },
  8506: II => {
    II.exports = function(II) {
      return this.__data__.has(II)
    }
  },
  8533: II => {
    II.exports = function(II) {
      var LI = -1,
        eI = Array(II.size);
      return II.forEach((function(II) {
        eI[++LI] = II
      })), eI
    }
  },
  8762: (II, LI, eI) => {
    var AI = eI(8770),
      XI = eI(8788)(AI);
    II.exports = XI
  },
  8788: II => {
    var LI = Date.now;
    II.exports = function(II) {
      var eI = 0,
        AI = 0;
      return function() {
        var XI = LI(),
          aI = 16 - (XI - AI);
        if (AI = XI, aI > 0) {
          if (++eI >= 800) return arguments[0]
        } else eI = 0;
        return II.apply(void 0, arguments)
      }
    }
  },
  8448: (II, LI, eI) => {
    var AI = eI(8191);
    II.exports = function() {
      this.__data__ = new AI, this.size = 0
    }
  },
  8456: II => {
    II.exports = function(II) {
      var LI = this.__data__,
        eI = LI.delete(II);
      return this.size = LI.size, eI
    }
  },
  8461: II => {
    II.exports = function(II) {
      return this.__data__.get(II)
    }
  },
  8469: II => {
    II.exports = function(II) {
      return this.__data__.has(II)
    }
  },
  8473: (II, LI, eI) => {
    var AI = eI(8191),
      XI = eI(8231),
      aI = eI(8123);
    II.exports = function(II, LI) {
      var eI = this.__data__;
      if (eI instanceof AI) {
        var KI = eI.__data__;
        if (!XI || KI.length < 199) return KI.push([II, LI]), this.size = ++eI.size, this;
        eI = this.__data__ = new aI(KI)
      }
      return eI.set(II, LI), this.size = eI.size, this
    }
  },
  8857: II => {
    II.exports = function(II, LI, eI) {
      for (var AI = eI - 1, XI = II.length; ++AI < XI;)
        if (II[AI] === LI) return AI;
      return -1
    }
  },
  8917: (II, LI, eI) => {
    var AI = eI(8921),
      XI = eI(8908),
      aI = eI(8925);
    II.exports = function(II) {
      return XI(II) ? aI(II) : AI(II)
    }
  },
  8107: (II, LI, eI) => {
    var AI = eI(8109),
      XI = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      aI = /\\(\\)?/g,
      KI = AI((function(II) {
        var LI = [];
        return 46 === II.charCodeAt(0) && LI.push(""), II.replace(XI, (function(II, eI, AI, XI) {
          LI.push(AI ? XI.replace(aI, "$1") : eI || II)
        })), LI
      }));
    II.exports = KI
  },
  8287: (II, LI, eI) => {
    var AI = eI(8026);
    II.exports = function(II) {
      if ("string" == typeof II || AI(II)) return II;
      var LI = II + "";
      return "0" == LI && 1 / II == -1 / 0 ? "-0" : LI
    }
  },
  8164: II => {
    var LI = Function.prototype.toString;
    II.exports = function(II) {
      if (null != II) {
        try {
          return LI.call(II)
        } catch (eI) {}
        try {
          return II + ""
        } catch (eI) {}
      }
      return ""
    }
  },
  8021: II => {
    var LI = /\s/;
    II.exports = function(II) {
      for (var eI = II.length; eI-- && LI.test(II.charAt(eI)););
      return eI
    }
  },
  8925: II => {
    var LI = "\\ud800-\\udfff",
      eI = "[" + LI + "]",
      AI = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      XI = "\\ud83c[\\udffb-\\udfff]",
      aI = "[^" + LI + "]",
      KI = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      SI = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      fI = "(?:" + AI + "|" + XI + ")" + "?",
      GI = "[\\ufe0e\\ufe0f]?",
      uI = GI + fI + ("(?:\\u200d(?:" + [aI, KI, SI].join("|") + ")" + GI + fI + ")*"),
      yI = "(?:" + [aI + AI + "?", AI, KI, SI, eI].join("|") + ")",
      TI = RegExp(XI + "(?=" + XI + ")|" + yI + uI, "g");
    II.exports = function(II) {
      return II.match(TI) || []
    }
  },
  8778: II => {
    II.exports = function(II) {
      return function() {
        return II
      }
    }
  },
  7983: (II, LI, eI) => {
    var AI = eI(7987),
      XI = eI(7991),
      aI = eI(8010),
      KI = Math.max,
      SI = Math.min;
    II.exports = function(II, LI, eI) {
      var fI, GI, uI, yI, TI, HI, vI = 0,
        cI = !1,
        JI = !1,
        BI = !0;
      if ("function" != typeof II) throw new TypeError("Expected a function");

      function hI(LI) {
        var eI = fI,
          AI = GI;
        return fI = GI = void 0, vI = LI, yI = II.apply(AI, eI)
      }

      function pI(II) {
        var eI = II - HI;
        return void 0 === HI || eI >= LI || eI < 0 || JI && II - vI >= uI
      }

      function zI() {
        var II = XI();
        if (pI(II)) return dI(II);
        TI = setTimeout(zI, function(II) {
          var eI = LI - (II - HI);
          return JI ? SI(eI, uI - (II - vI)) : eI
        }(II))
      }

      function dI(II) {
        return TI = void 0, BI && fI ? hI(II) : (fI = GI = void 0, yI)
      }

      function CI() {
        var II = XI(),
          eI = pI(II);
        if (fI = arguments, GI = this, HI = II, eI) {
          if (void 0 === TI) return function(II) {
            return vI = II, TI = setTimeout(zI, LI), cI ? hI(II) : yI
          }(HI);
          if (JI) return clearTimeout(TI), TI = setTimeout(zI, LI), hI(HI)
        }
        return void 0 === TI && (TI = setTimeout(zI, LI)), yI
      }
      return LI = aI(LI) || 0, AI(eI) && (cI = !!eI.leading, uI = (JI = "maxWait" in eI) ? KI(aI(eI.maxWait) || 0, LI) : uI, BI = "trailing" in eI ? !!eI.trailing : BI), CI.cancel = function() {
        void 0 !== TI && clearTimeout(TI), vI = 0, fI = HI = GI = TI = void 0
      }, CI.flush = function() {
        return void 0 === TI ? yI : dI(XI())
      }, CI
    }
  },
  8211: II => {
    II.exports = function(II, LI) {
      return II === LI || II !== II && LI !== LI
    }
  },
  9111: (II, LI, eI) => {
    var AI = eI(9118),
      XI = eI(9124),
      aI = eI(8430),
      KI = eI(8070),
      SI = eI(8362);
    II.exports = function(II, LI, eI) {
      var fI = KI(II) ? AI : XI;
      return eI && SI(II, LI, eI) && (LI = void 0), fI(II, aI(LI, 3))
    }
  },
  9196: (II, LI, eI) => {
    var AI = eI(9204)(eI(9207));
    II.exports = AI
  },
  9207: (II, LI, eI) => {
    var AI = eI(8850),
      XI = eI(8430),
      aI = eI(9211),
      KI = Math.max;
    II.exports = function(II, LI, eI) {
      var SI = null == II ? 0 : II.length;
      if (!SI) return -1;
      var fI = null == eI ? 0 : aI(eI);
      return fI < 0 && (fI = KI(SI + fI, 0)), AI(II, XI(LI, 3), fI)
    }
  },
  9022: (II, LI, eI) => {
    var AI = eI(8399),
      XI = eI(9030);
    II.exports = function(II, LI) {
      return AI(XI(II, LI), 1)
    }
  },
  8084: (II, LI, eI) => {
    var AI = eI(8091);
    II.exports = function(II, LI, eI) {
      var XI = null == II ? void 0 : AI(II, LI);
      return void 0 === XI ? eI : XI
    }
  },
  8670: (II, LI, eI) => {
    var AI = eI(8674),
      XI = eI(8676);
    II.exports = function(II, LI) {
      return null != II && XI(II, LI, AI)
    }
  },
  8683: II => {
    II.exports = function(II) {
      return II
    }
  },
  8409: (II, LI, eI) => {
    var AI = eI(8417),
      XI = eI(8050),
      aI = Object.prototype,
      KI = aI.hasOwnProperty,
      SI = aI.propertyIsEnumerable,
      fI = AI(function() {
        return arguments
      }()) ? AI : function(II) {
        return XI(II) && KI.call(II, "callee") && !SI.call(II, "callee")
      };
    II.exports = fI
  },
  8070: II => {
    var LI = Array.isArray;
    II.exports = LI
  },
  8369: (II, LI, eI) => {
    var AI = eI(8156),
      XI = eI(8378);
    II.exports = function(II) {
      return null != II && XI(II.length) && !AI(II)
    }
  },
  9159: (II, LI, eI) => {
    var AI = eI(8030),
      XI = eI(8050);
    II.exports = function(II) {
      return !0 === II || !1 === II || XI(II) && "[object Boolean]" == AI(II)
    }
  },
  8576: (II, LI, eI) => {
    II = eI.nmd(II);
    var AI = eI(7998),
      XI = eI(8581),
      aI = LI && !LI.nodeType && LI,
      KI = aI && II && !II.nodeType && II,
      SI = KI && KI.exports === aI ? AI.Cy : void 0,
      fI = (SI ? SI.isBuffer : void 0) || XI;
    II.exports = fI
  },
  9039: (II, LI, eI) => {
    var AI = eI(8479);
    II.exports = function(II, LI) {
      return AI(II, LI)
    }
  },
  8156: (II, LI, eI) => {
    var AI = eI(8030),
      XI = eI(7987);
    II.exports = function(II) {
      if (!XI(II)) return !1;
      var LI = AI(II);
      return "[object Function]" == LI || "[object GeneratorFunction]" == LI || "[object AsyncFunction]" == LI || "[object Proxy]" == LI
    }
  },
  8378: II => {
    II.exports = function(II) {
      return "number" == typeof II && II > -1 && II % 1 == 0 && II <= 9007199254740991
    }
  },
  8076: (II, LI, eI) => {
    var AI = eI(8080);
    II.exports = function(II) {
      return AI(II) && II != +II
    }
  },
  8293: II => {
    II.exports = function(II) {
      return null == II
    }
  },
  8080: (II, LI, eI) => {
    var AI = eI(8030),
      XI = eI(8050);
    II.exports = function(II) {
      return "number" == typeof II || XI(II) && "[object Number]" == AI(II)
    }
  },
  7987: II => {
    II.exports = function(II) {
      var LI = typeof II;
      return null != II && ("object" == LI || "function" == LI)
    }
  },
  8050: II => {
    II.exports = function(II) {
      return null != II && "object" == typeof II
    }
  },
  9152: (II, LI, eI) => {
    var AI = eI(8030),
      XI = eI(9157),
      aI = eI(8050),
      KI = Function.prototype,
      SI = Object.prototype,
      fI = KI.toString,
      GI = SI.hasOwnProperty,
      uI = fI.call(Object);
    II.exports = function(II) {
      if (!aI(II) || "[object Object]" != AI(II)) return !1;
      var LI = XI(II);
      if (null === LI) return !0;
      var eI = GI.call(LI, "constructor") && LI.constructor;
      return "function" == typeof eI && eI instanceof eI && fI.call(eI) == uI
    }
  },
  8061: (II, LI, eI) => {
    var AI = eI(8030),
      XI = eI(8070),
      aI = eI(8050);
    II.exports = function(II) {
      return "string" == typeof II || !XI(II) && aI(II) && "[object String]" == AI(II)
    }
  },
  8026: (II, LI, eI) => {
    var AI = eI(8030),
      XI = eI(8050);
    II.exports = function(II) {
      return "symbol" == typeof II || XI(II) && "[object Symbol]" == AI(II)
    }
  },
  8586: (II, LI, eI) => {
    var AI = eI(8589),
      XI = eI(8593),
      aI = eI(8599),
      KI = aI && aI.isTypedArray,
      SI = KI ? XI(KI) : AI;
    II.exports = SI
  },
  8562: (II, LI, eI) => {
    var AI = eI(8565),
      XI = eI(8602),
      aI = eI(8369);
    II.exports = function(II) {
      return aI(II) ? AI(II) : XI(II)
    }
  },
  9142: II => {
    II.exports = function(II) {
      var LI = null == II ? 0 : II.length;
      return LI ? II[LI - 1] : void 0
    }
  },
  9030: (II, LI, eI) => {
    var AI = eI(8278),
      XI = eI(8430),
      aI = eI(8706),
      KI = eI(8070);
    II.exports = function(II, LI) {
      return (KI(II) ? AI : aI)(II, XI(LI, 3))
    }
  },
  9098: (II, LI, eI) => {
    var AI = eI(9106),
      XI = eI(8717),
      aI = eI(8430);
    II.exports = function(II, LI) {
      var eI = {};
      return LI = aI(LI, 3), XI(II, (function(II, XI, aI) {
        AI(eI, XI, LI(II, XI, aI))
      })), eI
    }
  },
  8994: (II, LI, eI) => {
    var AI = eI(8997),
      XI = eI(9003),
      aI = eI(8683);
    II.exports = function(II) {
      return II && II.length ? AI(II, aI, XI) : void 0
    }
  },
  8115: (II, LI, eI) => {
    var AI = eI(8123);

    function XI(II, LI) {
      if ("function" != typeof II || null != LI && "function" != typeof LI) throw new TypeError("Expected a function");
      var eI = function() {
        var AI = arguments,
          XI = LI ? LI.apply(this, AI) : AI[0],
          aI = eI.cache;
        if (aI.has(XI)) return aI.get(XI);
        var KI = II.apply(this, AI);
        return eI.cache = aI.set(XI, KI) || aI, KI
      };
      return eI.cache = new(XI.Cache || AI), eI
    }
    XI.Cache = AI, II.exports = XI
  },
  9011: (II, LI, eI) => {
    var AI = eI(8997),
      XI = eI(9013),
      aI = eI(8683);
    II.exports = function(II) {
      return II && II.length ? AI(II, aI, XI) : void 0
    }
  },
  8869: II => {
    II.exports = function() {}
  },
  7991: (II, LI, eI) => {
    var AI = eI(7998);
    II.exports = function() {
      return AI.Date.now()
    }
  },
  8685: (II, LI, eI) => {
    var AI = eI(8694),
      XI = eI(8697),
      aI = eI(8103),
      KI = eI(8287);
    II.exports = function(II) {
      return aI(II) ? AI(KI(II)) : XI(II)
    }
  },
  8349: (II, LI, eI) => {
    var AI = eI(8356)();
    II.exports = AI
  },
  9171: (II, LI, eI) => {
    var AI = eI(8515),
      XI = eI(8430),
      aI = eI(9179),
      KI = eI(8070),
      SI = eI(8362);
    II.exports = function(II, LI, eI) {
      var fI = KI(II) ? AI : aI;
      return eI && SI(II, LI, eI) && (LI = void 0), fI(II, XI(LI, 3))
    }
  },
  8392: (II, LI, eI) => {
    var AI = eI(8399),
      XI = eI(8425),
      aI = eI(8748),
      KI = eI(8362),
      SI = aI((function(II, LI) {
        if (null == II) return [];
        var eI = LI.length;
        return eI > 1 && KI(II, LI[0], LI[1]) ? LI = [] : eI > 2 && KI(LI[0], LI[1], LI[2]) && (LI = [LI[0]]), XI(II, AI(LI, 1), [])
      }));
    II.exports = SI
  },
  8554: II => {
    II.exports = function() {
      return []
    }
  },
  8581: II => {
    II.exports = function() {
      return !1
    }
  },
  7975: (II, LI, eI) => {
    var AI = eI(7983),
      XI = eI(7987);
    II.exports = function(II, LI, eI) {
      var aI = !0,
        KI = !0;
      if ("function" != typeof II) throw new TypeError("Expected a function");
      return XI(eI) && (aI = "leading" in eI ? !!eI.leading : aI, KI = "trailing" in eI ? !!eI.trailing : KI), AI(II, LI, {
        leading: aI,
        maxWait: LI,
        trailing: KI
      })
    }
  },
  8389: (II, LI, eI) => {
    var AI = eI(8010),
      XI = 1 / 0;
    II.exports = function(II) {
      return II ? (II = AI(II)) === XI || II === -1 / 0 ? 17976931348623157e292 * (II < 0 ? -1 : 1) : II === II ? II : 0 : 0 === II ? II : 0
    }
  },
  9211: (II, LI, eI) => {
    var AI = eI(8389);
    II.exports = function(II) {
      var LI = AI(II),
        eI = LI % 1;
      return LI === LI ? eI ? LI - eI : LI : 0
    }
  },
  8010: (II, LI, eI) => {
    var AI = eI(8012),
      XI = eI(7987),
      aI = eI(8026),
      KI = /^[-+]0x[0-9a-f]+$/i,
      SI = /^0b[01]+$/i,
      fI = /^0o[0-7]+$/i,
      GI = parseInt;
    II.exports = function(II) {
      if ("number" == typeof II) return II;
      if (aI(II)) return NaN;
      if (XI(II)) {
        var LI = "function" == typeof II.valueOf ? II.valueOf() : II;
        II = XI(LI) ? LI + "" : LI
      }
      if ("string" != typeof II) return 0 === II ? II : +II;
      II = AI(II);
      var eI = SI.test(II);
      return eI || fI.test(II) ? GI(II.slice(2), eI ? 2 : 8) : KI.test(II) ? NaN : +II
    }
  },
  8267: (II, LI, eI) => {
    var AI = eI(8273);
    II.exports = function(II) {
      return null == II ? "" : AI(II)
    }
  },
  8833: (II, LI, eI) => {
    var AI = eI(8430),
      XI = eI(8839);
    II.exports = function(II, LI) {
      return II && II.length ? XI(II, AI(LI, 2)) : []
    }
  },
  8884: (II, LI, eI) => {
    var AI = eI(8888)("toUpperCase");
    II.exports = AI
  },
  7876: (II, LI, eI) => {
    var AI = eI(7884);

    function XI() {}

    function aI() {}
    aI.resetWarningCache = XI, II.exports = function() {
      function II(II, LI, eI, XI, aI, KI) {
        if (KI !== AI) {
          var SI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw SI.name = "Invariant Violation", SI
        }
      }

      function LI() {
        return II
      }
      II.isRequired = II;
      var eI = {
        array: II,
        bigint: II,
        bool: II,
        func: II,
        number: II,
        object: II,
        string: II,
        symbol: II,
        any: II,
        arrayOf: LI,
        element: II,
        elementType: II,
        instanceOf: LI,
        node: II,
        objectOf: LI,
        oneOf: LI,
        oneOfType: LI,
        shape: LI,
        exact: LI,
        checkPropTypes: aI,
        resetWarningCache: XI
      };
      return eI.PropTypes = eI, eI
    }
  },
  7870: (II, LI, eI) => {
    II.exports = eI(7876)()
  },
  7884: II => {
    II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8951: (II, LI, eI) => {
    eI.d(LI, {
      c: () => ZL
    });
    var AI = eI(73),
      XI = eI(7870),
      aI = eI.n(XI);
    const {
      getOwnPropertyNames: KI,
      getOwnPropertySymbols: SI
    } = Object, {
      hasOwnProperty: fI
    } = Object.prototype;

    function GI(II, LI) {
      return function(eI, AI, XI) {
        return II(eI, AI, XI) && LI(eI, AI, XI)
      }
    }

    function uI(II) {
      return function(LI, eI, AI) {
        if (!LI || !eI || "object" !== typeof LI || "object" !== typeof eI) return II(LI, eI, AI);
        const {
          cache: XI
        } = AI, aI = XI.get(LI), KI = XI.get(eI);
        if (aI && KI) return aI === eI && KI === LI;
        XI.set(LI, eI), XI.set(eI, LI);
        const SI = II(LI, eI, AI);
        return XI.delete(LI), XI.delete(eI), SI
      }
    }

    function yI(II) {
      return KI(II).concat(SI(II))
    }
    const TI = Object.hasOwn || ((II, LI) => fI.call(II, LI));

    function HI(II, LI) {
      return II === LI || !II && !LI && II !== II && LI !== LI
    }
    const {
      getOwnPropertyDescriptor: vI,
      keys: cI
    } = Object;

    function JI(II, LI) {
      return II.byteLength === LI.byteLength && lI(new Uint8Array(II), new Uint8Array(LI))
    }

    function BI(II, LI, eI) {
      let AI = II.length;
      if (LI.length !== AI) return !1;
      for (; AI-- > 0;)
        if (!eI.equals(II[AI], LI[AI], AI, AI, II, LI, eI)) return !1;
      return !0
    }

    function hI(II, LI) {
      return II.byteLength === LI.byteLength && lI(new Uint8Array(II.buffer, II.byteOffset, II.byteLength), new Uint8Array(LI.buffer, LI.byteOffset, LI.byteLength))
    }

    function pI(II, LI) {
      return HI(II.getTime(), LI.getTime())
    }

    function zI(II, LI) {
      return II.name === LI.name && II.message === LI.message && II.cause === LI.cause && II.stack === LI.stack
    }

    function dI(II, LI) {
      return II === LI
    }

    function CI(II, LI, eI) {
      const AI = II.size;
      if (AI !== LI.size) return !1;
      if (!AI) return !0;
      const XI = new Array(AI),
        aI = II.entries();
      let KI, SI, fI = 0;
      for (;
        (KI = aI.next()) && !KI.done;) {
        const AI = LI.entries();
        let aI = !1,
          GI = 0;
        for (;
          (SI = AI.next()) && !SI.done;) {
          if (XI[GI]) {
            GI++;
            continue
          }
          const AI = KI.value,
            uI = SI.value;
          if (eI.equals(AI[0], uI[0], fI, GI, II, LI, eI) && eI.equals(AI[1], uI[1], AI[0], uI[0], II, LI, eI)) {
            aI = XI[GI] = !0;
            break
          }
          GI++
        }
        if (!aI) return !1;
        fI++
      }
      return !0
    }
    const wI = HI;

    function mI(II, LI, eI) {
      const AI = cI(II);
      let XI = AI.length;
      if (cI(LI).length !== XI) return !1;
      for (; XI-- > 0;)
        if (!DI(II, LI, eI, AI[XI])) return !1;
      return !0
    }

    function UI(II, LI, eI) {
      const AI = yI(II);
      let XI, aI, KI, SI = AI.length;
      if (yI(LI).length !== SI) return !1;
      for (; SI-- > 0;) {
        if (XI = AI[SI], !DI(II, LI, eI, XI)) return !1;
        if (aI = vI(II, XI), KI = vI(LI, XI), (aI || KI) && (!aI || !KI || aI.configurable !== KI.configurable || aI.enumerable !== KI.enumerable || aI.writable !== KI.writable)) return !1
      }
      return !0
    }

    function sI(II, LI) {
      return HI(II.valueOf(), LI.valueOf())
    }

    function WI(II, LI) {
      return II.source === LI.source && II.flags === LI.flags
    }

    function FI(II, LI, eI) {
      const AI = II.size;
      if (AI !== LI.size) return !1;
      if (!AI) return !0;
      const XI = new Array(AI),
        aI = II.values();
      let KI, SI;
      for (;
        (KI = aI.next()) && !KI.done;) {
        const AI = LI.values();
        let aI = !1,
          fI = 0;
        for (;
          (SI = AI.next()) && !SI.done;) {
          if (!XI[fI] && eI.equals(KI.value, SI.value, KI.value, SI.value, II, LI, eI)) {
            aI = XI[fI] = !0;
            break
          }
          fI++
        }
        if (!aI) return !1
      }
      return !0
    }

    function lI(II, LI) {
      let eI = II.byteLength;
      if (LI.byteLength !== eI || II.byteOffset !== LI.byteOffset) return !1;
      for (; eI-- > 0;)
        if (II[eI] !== LI[eI]) return !1;
      return !0
    }

    function nI(II, LI) {
      return II.hostname === LI.hostname && II.pathname === LI.pathname && II.protocol === LI.protocol && II.port === LI.port && II.hash === LI.hash && II.username === LI.username && II.password === LI.password
    }

    function DI(II, LI, eI, AI) {
      return !("_owner" !== AI && "__o" !== AI && "__v" !== AI || !II.$$typeof && !LI.$$typeof) || TI(LI, AI) && eI.equals(II[AI], LI[AI], AI, AI, II, LI, eI)
    }
    const OI = {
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
      MI = Object.prototype.toString;

    function NI(II) {
      let {
        areArrayBuffersEqual: LI,
        areArraysEqual: eI,
        areDataViewsEqual: AI,
        areDatesEqual: XI,
        areErrorsEqual: aI,
        areFunctionsEqual: KI,
        areMapsEqual: SI,
        areNumbersEqual: fI,
        areObjectsEqual: GI,
        arePrimitiveWrappersEqual: uI,
        areRegExpsEqual: yI,
        areSetsEqual: TI,
        areTypedArraysEqual: HI,
        areUrlsEqual: vI,
        unknownTagComparators: cI
      } = II;
      return function(II, JI, BI) {
        if (II === JI) return !0;
        if (null == II || null == JI) return !1;
        const hI = typeof II;
        if (hI !== typeof JI) return !1;
        if ("object" !== hI) return "number" === hI ? fI(II, JI, BI) : "function" === hI && KI(II, JI, BI);
        const pI = II.constructor;
        if (pI !== JI.constructor) return !1;
        if (pI === Object) return GI(II, JI, BI);
        if (Array.isArray(II)) return eI(II, JI, BI);
        if (pI === Date) return XI(II, JI, BI);
        if (pI === RegExp) return yI(II, JI, BI);
        if (pI === Map) return SI(II, JI, BI);
        if (pI === Set) return TI(II, JI, BI);
        const zI = MI.call(II);
        if ("[object Date]" === zI) return XI(II, JI, BI);
        if ("[object RegExp]" === zI) return yI(II, JI, BI);
        if ("[object Map]" === zI) return SI(II, JI, BI);
        if ("[object Set]" === zI) return TI(II, JI, BI);
        if ("[object Object]" === zI) return "function" !== typeof II.then && "function" !== typeof JI.then && GI(II, JI, BI);
        if ("[object URL]" === zI) return vI(II, JI, BI);
        if ("[object Error]" === zI) return aI(II, JI, BI);
        if ("[object Arguments]" === zI) return GI(II, JI, BI);
        if (OI[zI]) return HI(II, JI, BI);
        if ("[object ArrayBuffer]" === zI) return LI(II, JI, BI);
        if ("[object DataView]" === zI) return AI(II, JI, BI);
        if ("[object Boolean]" === zI || "[object Number]" === zI || "[object String]" === zI) return uI(II, JI, BI);
        if (cI) {
          let LI = cI[zI];
          if (!LI) {
            const eI = null != (dI = II) ? dI[Symbol.toStringTag] : void 0;
            eI && (LI = cI[eI])
          }
          if (LI) return LI(II, JI, BI)
        }
        var dI;
        return !1
      }
    }
    const ZI = jI();
    jI({
      strict: !0
    }), jI({
      circular: !0
    }), jI({
      circular: !0,
      strict: !0
    }), jI({
      createInternalComparator: () => HI
    }), jI({
      strict: !0,
      createInternalComparator: () => HI
    }), jI({
      circular: !0,
      createInternalComparator: () => HI
    }), jI({
      circular: !0,
      createInternalComparator: () => HI,
      strict: !0
    });

    function jI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: LI = !1,
        createInternalComparator: eI,
        createState: AI,
        strict: XI = !1
      } = II, aI = function(II) {
        let {
          circular: LI,
          createCustomConfig: eI,
          strict: AI
        } = II, XI = {
          areArrayBuffersEqual: JI,
          areArraysEqual: AI ? UI : BI,
          areDataViewsEqual: hI,
          areDatesEqual: pI,
          areErrorsEqual: zI,
          areFunctionsEqual: dI,
          areMapsEqual: AI ? GI(CI, UI) : CI,
          areNumbersEqual: wI,
          areObjectsEqual: AI ? UI : mI,
          arePrimitiveWrappersEqual: sI,
          areRegExpsEqual: WI,
          areSetsEqual: AI ? GI(FI, UI) : FI,
          areTypedArraysEqual: AI ? GI(lI, UI) : lI,
          areUrlsEqual: nI,
          unknownTagComparators: void 0
        };
        if (eI && (XI = Object.assign({}, XI, eI(XI))), LI) {
          const II = uI(XI.areArraysEqual),
            LI = uI(XI.areMapsEqual),
            eI = uI(XI.areObjectsEqual),
            AI = uI(XI.areSetsEqual);
          XI = Object.assign({}, XI, {
            areArraysEqual: II,
            areMapsEqual: LI,
            areObjectsEqual: eI,
            areSetsEqual: AI
          })
        }
        return XI
      }(II), KI = NI(aI);
      var SI;
      return function(II) {
        let {
          circular: LI,
          comparator: eI,
          createState: AI,
          equals: XI,
          strict: aI
        } = II;
        if (AI) return function(II, KI) {
          const {
            cache: SI = (LI ? new WeakMap : void 0),
            meta: fI
          } = AI();
          return eI(II, KI, {
            cache: SI,
            equals: XI,
            meta: fI,
            strict: aI
          })
        };
        if (LI) return function(II, LI) {
          return eI(II, LI, {
            cache: new WeakMap,
            equals: XI,
            meta: void 0,
            strict: aI
          })
        };
        const KI = {
          cache: void 0,
          equals: XI,
          meta: void 0,
          strict: aI
        };
        return function(II, LI) {
          return eI(II, LI, KI)
        }
      }({
        circular: LI,
        comparator: KI,
        createState: AI,
        equals: eI ? eI(KI) : (SI = KI, function(II, LI, eI, AI, XI, aI, KI) {
          return SI(II, LI, KI)
        }),
        strict: XI
      })
    }

    function QI(II) {
      var LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        eI = -1;
      requestAnimationFrame((function AI(XI) {
        eI < 0 && (eI = XI), XI - eI > LI ? (II(XI), eI = -1) : function(II) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(II)
        }(AI)
      }))
    }

    function iI(II) {
      return iI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, iI(II)
    }

    function VI(II) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II) {
        if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || function(II, LI) {
        if (!II) return;
        if ("string" === typeof II) return EI(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        "Object" === eI && II.constructor && (eI = II.constructor.name);
        if ("Map" === eI || "Set" === eI) return Array.from(II);
        if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return EI(II, LI)
      }(II) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function EI(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }

    function xI() {
      var II = function() {
          return null
        },
        LI = !1,
        eI = function eI(AI) {
          if (!LI) {
            if (Array.isArray(AI)) {
              if (!AI.length) return;
              var XI = VI(AI),
                aI = XI[0],
                KI = XI.slice(1);
              return "number" === typeof aI ? void QI(eI.bind(null, KI), aI) : (eI(aI), void QI(eI.bind(null, KI)))
            }
            "object" === iI(AI) && II(AI), "function" === typeof AI && AI()
          }
        };
      return {
        stop: function() {
          LI = !0
        },
        start: function(II) {
          LI = !1, eI(II)
        },
        subscribe: function(LI) {
          return II = LI,
            function() {
              II = function() {
                return null
              }
            }
        }
      }
    }

    function YI(II) {
      return YI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, YI(II)
    }

    function rI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function RI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? rI(Object(eI), !0).forEach((function(LI) {
          qI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : rI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function qI(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" !== YI(II) || null === II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" !== YI(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" === YI(LI) ? LI : String(LI)
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }
    var tI = function(II) {
        return II
      },
      gI = function(II, LI) {
        return Object.keys(LI).reduce((function(eI, AI) {
          return RI(RI({}, eI), {}, qI({}, AI, II(AI, LI[AI])))
        }), {})
      },
      PI = function(II, LI, eI) {
        return II.map((function(II) {
          return "".concat((AI = II, AI.replace(/([A-Z])/g, (function(II) {
            return "-".concat(II.toLowerCase())
          }))), " ").concat(LI, "ms ").concat(eI);
          var AI
        })).join(",")
      };

    function bI(II, LI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, LI) {
        var eI = null == II ? null : "undefined" != typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null != eI) {
          var AI, XI, aI, KI, SI = [],
            fI = !0,
            GI = !1;
          try {
            if (aI = (eI = eI.call(II)).next, 0 === LI) {
              if (Object(eI) !== eI) return;
              fI = !1
            } else
              for (; !(fI = (AI = aI.call(eI)).done) && (SI.push(AI.value), SI.length !== LI); fI = !0);
          } catch (II) {
            GI = !0, XI = II
          } finally {
            try {
              if (!fI && null != eI.return && (KI = eI.return(), Object(KI) !== KI)) return
            } finally {
              if (GI) throw XI
            }
          }
          return SI
        }
      }(II, LI) || oI(II, LI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function kI(II) {
      return function(II) {
        if (Array.isArray(II)) return IL(II)
      }(II) || function(II) {
        if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || oI(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function oI(II, LI) {
      if (II) {
        if ("string" === typeof II) return IL(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        return "Object" === eI && II.constructor && (eI = II.constructor.name), "Map" === eI || "Set" === eI ? Array.from(II) : "Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI) ? IL(II, LI) : void 0
      }
    }

    function IL(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }
    var LL = 1e-4,
      eL = function(II, LI) {
        return [0, 3 * II, 3 * LI - 6 * II, 3 * II - 3 * LI + 1]
      },
      AL = function(II, LI) {
        return II.map((function(II, eI) {
          return II * Math.pow(LI, eI)
        })).reduce((function(II, LI) {
          return II + LI
        }))
      },
      XL = function(II, LI) {
        return function(eI) {
          var AI = eL(II, LI);
          return AL(AI, eI)
        }
      },
      aL = function() {
        for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
        var AI = LI[0],
          XI = LI[1],
          aI = LI[2],
          KI = LI[3];
        if (1 === LI.length) switch (LI[0]) {
          case "linear":
            AI = 0, XI = 0, aI = 1, KI = 1;
            break;
          case "ease":
            AI = .25, XI = .1, aI = .25, KI = 1;
            break;
          case "ease-in":
            AI = .42, XI = 0, aI = 1, KI = 1;
            break;
          case "ease-out":
            AI = .42, XI = 0, aI = .58, KI = 1;
            break;
          case "ease-in-out":
            AI = 0, XI = 0, aI = .58, KI = 1;
            break;
          default:
            var SI = LI[0].split("(");
            if ("cubic-bezier" === SI[0] && 4 === SI[1].split(")")[0].split(",").length) {
              var fI = bI(SI[1].split(")")[0].split(",").map((function(II) {
                return parseFloat(II)
              })), 4);
              AI = fI[0], XI = fI[1], aI = fI[2], KI = fI[3]
            }
        } [AI, aI, XI, KI].every((function(II) {
          return "number" === typeof II && II >= 0 && II <= 1
        }));
        var GI, uI, yI = XL(AI, aI),
          TI = XL(XI, KI),
          HI = (GI = AI, uI = aI, function(II) {
            var LI = eL(GI, uI),
              eI = [].concat(kI(LI.map((function(II, LI) {
                return II * LI
              })).slice(1)), [0]);
            return AL(eI, II)
          }),
          vI = function(II) {
            for (var LI, eI = II > 1 ? 1 : II, AI = eI, XI = 0; XI < 8; ++XI) {
              var aI = yI(AI) - eI,
                KI = HI(AI);
              if (Math.abs(aI - eI) < LL || KI < LL) return TI(AI);
              AI = (LI = AI - aI / KI) > 1 ? 1 : LI < 0 ? 0 : LI
            }
            return TI(AI)
          };
        return vI.isStepper = !1, vI
      },
      KL = function() {
        for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
        var AI = LI[0];
        if ("string" === typeof AI) switch (AI) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return aL(AI);
          case "spring":
            return function() {
              var II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                LI = II.stiff,
                eI = void 0 === LI ? 100 : LI,
                AI = II.damping,
                XI = void 0 === AI ? 8 : AI,
                aI = II.dt,
                KI = void 0 === aI ? 17 : aI,
                SI = function(II, LI, AI) {
                  var aI = AI + (-(II - LI) * eI - AI * XI) * KI / 1e3,
                    SI = AI * KI / 1e3 + II;
                  return Math.abs(SI - LI) < LL && Math.abs(aI) < LL ? [LI, 0] : [SI, aI]
                };
              return SI.isStepper = !0, SI.dt = KI, SI
            }();
          default:
            if ("cubic-bezier" === AI.split("(")[0]) return aL(AI)
        }
        return "function" === typeof AI ? AI : null
      };

    function SL(II) {
      return SL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, SL(II)
    }

    function fL(II) {
      return function(II) {
        if (Array.isArray(II)) return vL(II)
      }(II) || function(II) {
        if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || HL(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function GL(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function uL(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? GL(Object(eI), !0).forEach((function(LI) {
          yL(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : GL(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function yL(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" !== SL(II) || null === II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" !== SL(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" === SL(LI) ? LI : String(LI)
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function TL(II, LI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, LI) {
        var eI = null == II ? null : "undefined" != typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null != eI) {
          var AI, XI, aI, KI, SI = [],
            fI = !0,
            GI = !1;
          try {
            if (aI = (eI = eI.call(II)).next, 0 === LI) {
              if (Object(eI) !== eI) return;
              fI = !1
            } else
              for (; !(fI = (AI = aI.call(eI)).done) && (SI.push(AI.value), SI.length !== LI); fI = !0);
          } catch (II) {
            GI = !0, XI = II
          } finally {
            try {
              if (!fI && null != eI.return && (KI = eI.return(), Object(KI) !== KI)) return
            } finally {
              if (GI) throw XI
            }
          }
          return SI
        }
      }(II, LI) || HL(II, LI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function HL(II, LI) {
      if (II) {
        if ("string" === typeof II) return vL(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        return "Object" === eI && II.constructor && (eI = II.constructor.name), "Map" === eI || "Set" === eI ? Array.from(II) : "Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI) ? vL(II, LI) : void 0
      }
    }

    function vL(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }
    var cL = function(II, LI, eI) {
        return II + (LI - II) * eI
      },
      JL = function(II) {
        return II.from !== II.to
      },
      BL = function II(LI, eI, AI) {
        var XI = gI((function(II, eI) {
          if (JL(eI)) {
            var AI = TL(LI(eI.from, eI.to, eI.mF), 2),
              XI = AI[0],
              aI = AI[1];
            return uL(uL({}, eI), {}, {
              from: XI,
              mF: aI
            })
          }
          return eI
        }), eI);
        return AI < 1 ? gI((function(II, LI) {
          return JL(LI) ? uL(uL({}, LI), {}, {
            mF: cL(LI.mF, XI[II].mF, AI),
            from: cL(LI.from, XI[II].from, AI)
          }) : LI
        }), eI) : II(LI, XI, AI - 1)
      };
    const hL = function(II, LI, eI, AI, XI) {
      var aI, KI, SI, fI, GI = (aI = II, KI = LI, [Object.keys(aI), Object.keys(KI)].reduce((function(II, LI) {
          return II.filter((function(II) {
            return LI.includes(II)
          }))
        }))),
        uI = GI.reduce((function(eI, AI) {
          return uL(uL({}, eI), {}, yL({}, AI, [II[AI], LI[AI]]))
        }), {}),
        yI = GI.reduce((function(eI, AI) {
          return uL(uL({}, eI), {}, yL({}, AI, {
            from: II[AI],
            mF: 0,
            to: LI[AI]
          }))
        }), {}),
        TI = -1,
        HI = function() {
          return null
        };
      return HI = eI.isStepper ? function(AI) {
          SI || (SI = AI);
          var aI = (AI - SI) / eI.dt;
          yI = BL(eI, yI, aI), XI(uL(uL(uL({}, II), LI), gI((function(II, LI) {
            return LI.from
          }), yI))), SI = AI, Object.values(yI).filter(JL).length && (TI = requestAnimationFrame(HI))
        } : function(aI) {
          fI || (fI = aI);
          var KI = (aI - fI) / AI,
            SI = gI((function(II, LI) {
              return cL.apply(void 0, fL(LI).concat([eI(KI)]))
            }), uI);
          if (XI(uL(uL(uL({}, II), LI), SI)), KI < 1) TI = requestAnimationFrame(HI);
          else {
            var GI = gI((function(II, LI) {
              return cL.apply(void 0, fL(LI).concat([eI(1)]))
            }), uI);
            XI(uL(uL(uL({}, II), LI), GI))
          }
        },
        function() {
          return requestAnimationFrame(HI),
            function() {
              cancelAnimationFrame(TI)
            }
        }
    };

    function pL(II) {
      return pL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, pL(II)
    }
    var zL = ["children", "iy", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function dL(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI, AI, XI = {},
          aI = Object.keys(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || (XI[eI] = II[eI]);
        return XI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }

    function CL(II) {
      return function(II) {
        if (Array.isArray(II)) return wL(II)
      }(II) || function(II) {
        if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || function(II, LI) {
        if (!II) return;
        if ("string" === typeof II) return wL(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        "Object" === eI && II.constructor && (eI = II.constructor.name);
        if ("Map" === eI || "Set" === eI) return Array.from(II);
        if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return wL(II, LI)
      }(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function wL(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }

    function mL(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function UL(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? mL(Object(eI), !0).forEach((function(LI) {
          sL(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : mL(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function sL(II, LI, eI) {
      return (LI = FL(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function WL(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, FL(AI.key), AI)
      }
    }

    function FL(II) {
      var LI = function(II, LI) {
        if ("object" !== pL(II) || null === II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" !== pL(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" === pL(LI) ? LI : String(LI)
    }

    function lL(II, LI) {
      return lL = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(II, LI) {
        return II.__proto__ = LI, II
      }, lL(II, LI)
    }

    function nL(II) {
      var LI = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (II) {
          return !1
        }
      }();
      return function() {
        var eI, AI = ML(II);
        if (LI) {
          var XI = ML(this).constructor;
          eI = Reflect.construct(AI, arguments, XI)
        } else eI = AI.apply(this, arguments);
        return DL(this, eI)
      }
    }

    function DL(II, LI) {
      if (LI && ("object" === pL(LI) || "function" === typeof LI)) return LI;
      if (void 0 !== LI) throw new TypeError("Derived constructors may only return object or undefined");
      return OL(II)
    }

    function OL(II) {
      if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return II
    }

    function ML(II) {
      return ML = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, ML(II)
    }
    var NL = function(II) {
      ! function(II, LI) {
        if ("function" !== typeof LI && null !== LI) throw new TypeError("Super expression must either be null or a function");
        II.prototype = Object.create(LI && LI.prototype, {
          constructor: {
            value: II,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(II, "prototype", {
          writable: !1
        }), LI && lL(II, LI)
      }(KI, II);
      var LI, eI, XI, aI = nL(KI);

      function KI(II, LI) {
        var eI;
        ! function(II, LI) {
          if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
        }(this, KI);
        var AI = (eI = aI.call(this, II, LI)).props,
          XI = AI.isActive,
          SI = AI.attributeName,
          fI = AI.from,
          GI = AI.to,
          uI = AI.steps,
          yI = AI.children,
          TI = AI.duration;
        if (eI.handleStyleChange = eI.handleStyleChange.bind(OL(eI)), eI.changeStyle = eI.changeStyle.bind(OL(eI)), !XI || TI <= 0) return eI.state = {
          style: {}
        }, "function" === typeof yI && (eI.state = {
          style: GI
        }), DL(eI);
        if (uI && uI.length) eI.state = {
          style: uI[0].style
        };
        else if (fI) {
          if ("function" === typeof yI) return eI.state = {
            style: fI
          }, DL(eI);
          eI.state = {
            style: SI ? sL({}, SI, fI) : fI
          }
        } else eI.state = {
          style: {}
        };
        return eI
      }
      return LI = KI, (eI = [{
        key: "componentDidMount",
        value: function() {
          var II = this.props,
            LI = II.isActive,
            eI = II.canBegin;
          this.mounted = !0, LI && eI && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(II) {
          var LI = this.props,
            eI = LI.isActive,
            AI = LI.canBegin,
            XI = LI.attributeName,
            aI = LI.shouldReAnimate,
            KI = LI.to,
            SI = LI.from,
            fI = this.state.style;
          if (AI)
            if (eI) {
              if (!(ZI(II.to, KI) && II.canBegin && II.isActive)) {
                var GI = !II.canBegin || !II.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var uI = GI || aI ? SI : II.to;
                if (this.state && fI) {
                  var yI = {
                    style: XI ? sL({}, XI, uI) : uI
                  };
                  (XI && fI[XI] !== uI || !XI && fI !== uI) && this.setState(yI)
                }
                this.runAnimation(UL(UL({}, this.props), {}, {
                  from: uI,
                  iy: 0
                }))
              }
            } else {
              var TI = {
                style: XI ? sL({}, XI, KI) : KI
              };
              this.state && fI && (XI && fI[XI] !== KI || !XI && fI !== KI) && this.setState(TI)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var II = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), II && II()
        }
      }, {
        key: "handleStyleChange",
        value: function(II) {
          this.changeStyle(II)
        }
      }, {
        key: "changeStyle",
        value: function(II) {
          this.mounted && this.setState({
            style: II
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(II) {
          var LI = this,
            eI = II.from,
            AI = II.to,
            XI = II.duration,
            aI = II.easing,
            KI = II.iy,
            SI = II.onAnimationEnd,
            fI = II.onAnimationStart,
            GI = hL(eI, AI, KL(aI), XI, this.changeStyle);
          this.manager.start([fI, KI, function() {
            LI.stopJSAnimation = GI()
          }, XI, SI])
        }
      }, {
        key: "runStepAnimation",
        value: function(II) {
          var LI = this,
            eI = II.steps,
            AI = II.iy,
            XI = II.onAnimationStart,
            aI = eI[0],
            KI = aI.style,
            SI = aI.duration,
            fI = void 0 === SI ? 0 : SI;
          return this.manager.start([XI].concat(CL(eI.reduce((function(II, AI, XI) {
            if (0 === XI) return II;
            var aI = AI.duration,
              KI = AI.easing,
              SI = void 0 === KI ? "ease" : KI,
              fI = AI.style,
              GI = AI.properties,
              uI = AI.onAnimationEnd,
              yI = XI > 0 ? eI[XI - 1] : AI,
              TI = GI || Object.keys(fI);
            if ("function" === typeof SI || "spring" === SI) return [].concat(CL(II), [LI.runJSAnimation.bind(LI, {
              from: yI.style,
              to: fI,
              duration: aI,
              easing: SI
            }), aI]);
            var HI = PI(TI, aI, SI),
              vI = UL(UL(UL({}, yI.style), fI), {}, {
                transition: HI
              });
            return [].concat(CL(II), [vI, aI, uI]).filter(tI)
          }), [KI, Math.max(fI, AI)])), [II.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(II) {
          this.manager || (this.manager = xI());
          var LI = II.iy,
            eI = II.duration,
            AI = II.attributeName,
            XI = II.to,
            aI = II.easing,
            KI = II.onAnimationStart,
            SI = II.onAnimationEnd,
            fI = II.steps,
            GI = II.children,
            uI = this.manager;
          if (this.unSubscribe = uI.subscribe(this.handleStyleChange), "function" !== typeof aI && "function" !== typeof GI && "spring" !== aI)
            if (fI.length > 1) this.runStepAnimation(II);
            else {
              var yI = AI ? sL({}, AI, XI) : XI,
                TI = PI(Object.keys(yI), eI, aI);
              uI.start([KI, LI, UL(UL({}, yI), {}, {
                transition: TI
              }), eI, SI])
            }
          else this.runJSAnimation(II)
        }
      }, {
        key: "render",
        value: function() {
          var II = this.props,
            LI = II.children,
            eI = (II.iy, II.duration),
            XI = (II.attributeName, II.easing, II.isActive),
            aI = (II.steps, II.from, II.to, II.canBegin, II.onAnimationEnd, II.shouldReAnimate, II.onAnimationReStart, dL(II, zL)),
            KI = AI.Children.count(LI),
            SI = this.state.style;
          if ("function" === typeof LI) return LI(SI);
          if (!XI || 0 === KI || eI <= 0) return LI;
          var fI = function(II) {
            var LI = II.props,
              eI = LI.style,
              XI = void 0 === eI ? {} : eI,
              KI = LI.className;
            return (0, AI.cloneElement)(II, UL(UL({}, aI), {}, {
              style: UL(UL({}, XI), SI),
              className: KI
            }))
          };
          return 1 === KI ? fI(AI.Children.only(LI)) : AI.createElement("div", null, AI.Children.map(LI, (function(II) {
            return fI(II)
          })))
        }
      }]) && WL(LI.prototype, eI), XI && WL(LI, XI), Object.defineProperty(LI, "prototype", {
        writable: !1
      }), KI
    }(AI.PureComponent);
    NL.displayName = "Animate", NL.defaultProps = {
      iy: 0,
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
    }, NL.propTypes = {
      from: aI().oneOfType([aI().object, aI().string]),
      to: aI().oneOfType([aI().object, aI().string]),
      attributeName: aI().string,
      duration: aI().number,
      iy: aI().number,
      easing: aI().oneOfType([aI().string, aI().func]),
      steps: aI().arrayOf(aI().shape({
        duration: aI().number.isRequired,
        style: aI().object.isRequired,
        easing: aI().oneOfType([aI().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), aI().func]),
        properties: aI().arrayOf("string"),
        onAnimationEnd: aI().func
      })),
      children: aI().oneOfType([aI().node, aI().func]),
      isActive: aI().bool,
      canBegin: aI().bool,
      onAnimationEnd: aI().func,
      shouldReAnimate: aI().bool,
      onAnimationStart: aI().func,
      onAnimationReStart: aI().func
    };
    const ZL = NL
  },
  9223: (II, LI, eI) => {
    eI.d(LI, {
      b: () => VI
    });
    var AI, XI = eI(73),
      aI = eI(7970),
      KI = eI(8951),
      SI = eI(8156),
      fI = eI.n(SI),
      GI = eI(8994),
      uI = eI.n(GI),
      yI = eI(8293),
      TI = eI.n(yI),
      HI = eI(8076),
      vI = eI.n(HI),
      cI = eI(9039),
      JI = eI.n(cI),
      BI = eI(9219),
      hI = eI(8945),
      pI = eI(8811),
      zI = eI(9139),
      dI = eI(8818),
      CI = eI(8056),
      wI = eI(8972),
      mI = eI(8299),
      UI = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      sI = ["key"];

    function WI(II) {
      return WI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, WI(II)
    }

    function FI(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if (Object.prototype.hasOwnProperty.call(II, AI)) {
            if (LI.indexOf(AI) >= 0) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }

    function lI() {
      return lI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, lI.apply(this, arguments)
    }

    function nI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function DI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? nI(Object(eI), !0).forEach((function(LI) {
          QI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : nI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function OI(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, iI(AI.key), AI)
      }
    }

    function MI(II, LI, eI) {
      return LI = ZI(LI),
        function(II, LI) {
          if (LI && ("object" === WI(LI) || "function" === typeof LI)) return LI;
          if (void 0 !== LI) throw new TypeError("Derived constructors may only return object or undefined");
          return function(II) {
            if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return II
          }(II)
        }(II, NI() ? Reflect.construct(LI, eI || [], ZI(II).constructor) : LI.apply(II, eI))
    }

    function NI() {
      try {
        var II = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (II) {}
      return (NI = function() {
        return !!II
      })()
    }

    function ZI(II) {
      return ZI = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, ZI(II)
    }

    function jI(II, LI) {
      return jI = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(II, LI) {
        return II.__proto__ = LI, II
      }, jI(II, LI)
    }

    function QI(II, LI, eI) {
      return (LI = iI(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function iI(II) {
      var LI = function(II, LI) {
        if ("object" != WI(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != WI(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == WI(LI) ? LI : LI + ""
    }
    var VI = function(II) {
      function LI() {
        var II;
        ! function(II, LI) {
          if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
        }(this, LI);
        for (var eI = arguments.length, AI = new Array(eI), XI = 0; XI < eI; XI++) AI[XI] = arguments[XI];
        return QI(II = MI(this, LI, [].concat(AI)), "state", {
          isAnimationFinished: !0
        }), QI(II, "id", (0, CI.H)("recharts-area-")), QI(II, "handleAnimationEnd", (function() {
          var LI = II.props.onAnimationEnd;
          II.setState({
            isAnimationFinished: !0
          }), fI()(LI) && LI()
        })), QI(II, "handleAnimationStart", (function() {
          var LI = II.props.onAnimationStart;
          II.setState({
            isAnimationFinished: !1
          }), fI()(LI) && LI()
        })), II
      }
      return function(II, LI) {
        if ("function" !== typeof LI && null !== LI) throw new TypeError("Super expression must either be null or a function");
        II.prototype = Object.create(LI && LI.prototype, {
          constructor: {
            value: II,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(II, "prototype", {
          writable: !1
        }), LI && jI(II, LI)
      }(LI, II), eI = LI, AI = [{
        key: "renderDots",
        value: function(II, eI, AI) {
          var aI = this.props.isAnimationActive,
            KI = this.state.isAnimationFinished;
          if (aI && !KI) return null;
          var SI = this.props,
            fI = SI.dot,
            GI = SI.points,
            uI = SI.dataKey,
            yI = (0, mI.e)(this.props, !1),
            TI = (0, mI.e)(fI, !0),
            HI = GI.map((function(II, eI) {
              var AI = DI(DI(DI({
                key: "dot-".concat(eI),
                r: 3
              }, yI), TI), {}, {
                index: eI,
                cx: II.x,
                cy: II.y,
                dataKey: uI,
                value: II.value,
                payload: II.payload,
                points: GI
              });
              return LI.renderDotItem(fI, AI)
            })),
            vI = {
              clipPath: II ? "url(#clipPath-".concat(eI ? "" : "dots-").concat(AI, ")") : null
            };
          return XI.createElement(pI.c, lI({
            className: "recharts-area-dots"
          }, vI), HI)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(II) {
          var LI = this.props,
            eI = LI.baseLine,
            AI = LI.points,
            aI = LI.strokeWidth,
            KI = AI[0].x,
            SI = AI[AI.length - 1].x,
            fI = II * Math.abs(KI - SI),
            GI = uI()(AI.map((function(II) {
              return II.y || 0
            })));
          return (0, CI.y)(eI) && "number" === typeof eI ? GI = Math.max(eI, GI) : eI && Array.isArray(eI) && eI.length && (GI = Math.max(uI()(eI.map((function(II) {
            return II.y || 0
          }))), GI)), (0, CI.y)(GI) ? XI.createElement("rect", {
            x: KI < SI ? KI : KI - fI,
            y: 0,
            width: fI,
            height: Math.floor(GI + (aI ? parseInt("".concat(aI), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(II) {
          var LI = this.props,
            eI = LI.baseLine,
            AI = LI.points,
            aI = LI.strokeWidth,
            KI = AI[0].y,
            SI = AI[AI.length - 1].y,
            fI = II * Math.abs(KI - SI),
            GI = uI()(AI.map((function(II) {
              return II.x || 0
            })));
          return (0, CI.y)(eI) && "number" === typeof eI ? GI = Math.max(eI, GI) : eI && Array.isArray(eI) && eI.length && (GI = Math.max(uI()(eI.map((function(II) {
            return II.x || 0
          }))), GI)), (0, CI.y)(GI) ? XI.createElement("rect", {
            x: 0,
            y: KI < SI ? KI : KI - fI,
            width: GI + (aI ? parseInt("".concat(aI), 10) : 1),
            height: Math.floor(fI)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(II) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(II) : this.renderHorizontalRect(II)
        }
      }, {
        key: "renderAreaStatically",
        value: function(II, LI, eI, AI) {
          var aI = this.props,
            KI = aI.layout,
            SI = aI.type,
            fI = aI.stroke,
            GI = aI.connectNulls,
            uI = aI.isRange,
            yI = (aI.ref, FI(aI, UI));
          return XI.createElement(pI.c, {
            clipPath: eI ? "url(#clipPath-".concat(AI, ")") : null
          }, XI.createElement(BI.d, lI({}, (0, mI.e)(yI, !0), {
            points: II,
            connectNulls: GI,
            type: SI,
            baseLine: LI,
            layout: KI,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== fI && XI.createElement(BI.d, lI({}, (0, mI.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: KI,
            type: SI,
            connectNulls: GI,
            fill: "none",
            points: II
          })), "none" !== fI && uI && XI.createElement(BI.d, lI({}, (0, mI.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: KI,
            type: SI,
            connectNulls: GI,
            fill: "none",
            points: LI
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(II, LI) {
          var eI = this,
            AI = this.props,
            aI = AI.points,
            SI = AI.baseLine,
            fI = AI.isAnimationActive,
            GI = AI.animationBegin,
            uI = AI.animationDuration,
            yI = AI.animationEasing,
            HI = AI.animationId,
            cI = this.state,
            JI = cI.prevPoints,
            BI = cI.prevBaseLine;
          return XI.createElement(KI.c, {
            iy: GI,
            duration: uI,
            isActive: fI,
            easing: yI,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(HI),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(AI) {
            var KI = AI.t;
            if (JI) {
              var fI, GI = JI.length / aI.length,
                uI = aI.map((function(II, LI) {
                  var eI = Math.floor(LI * GI);
                  if (JI[eI]) {
                    var AI = JI[eI],
                      XI = (0, CI.q)(AI.x, II.x),
                      aI = (0, CI.q)(AI.y, II.y);
                    return DI(DI({}, II), {}, {
                      x: XI(KI),
                      y: aI(KI)
                    })
                  }
                  return II
                }));
              return fI = (0, CI.y)(SI) && "number" === typeof SI ? (0, CI.q)(BI, SI)(KI) : TI()(SI) || vI()(SI) ? (0, CI.q)(BI, 0)(KI) : SI.map((function(II, LI) {
                var eI = Math.floor(LI * GI);
                if (BI[eI]) {
                  var AI = BI[eI],
                    XI = (0, CI.q)(AI.x, II.x),
                    aI = (0, CI.q)(AI.y, II.y);
                  return DI(DI({}, II), {}, {
                    x: XI(KI),
                    y: aI(KI)
                  })
                }
                return II
              })), eI.renderAreaStatically(uI, fI, II, LI)
            }
            return XI.createElement(pI.c, null, XI.createElement("defs", null, XI.createElement("clipPath", {
              id: "animationClipPath-".concat(LI)
            }, eI.renderClipRect(KI))), XI.createElement(pI.c, {
              clipPath: "url(#animationClipPath-".concat(LI, ")")
            }, eI.renderAreaStatically(aI, SI, II, LI)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(II, LI) {
          var eI = this.props,
            AI = eI.points,
            XI = eI.baseLine,
            aI = eI.isAnimationActive,
            KI = this.state,
            SI = KI.prevPoints,
            fI = KI.prevBaseLine,
            GI = KI.totalLength;
          return aI && AI && AI.length && (!SI && GI > 0 || !JI()(SI, AI) || !JI()(fI, XI)) ? this.renderAreaWithAnimation(II, LI) : this.renderAreaStatically(AI, XI, II, LI)
        }
      }, {
        key: "render",
        value: function() {
          var II, LI = this.props,
            eI = LI.hide,
            AI = LI.dot,
            KI = LI.points,
            SI = LI.className,
            fI = LI.top,
            GI = LI.left,
            uI = LI.xAxis,
            yI = LI.yAxis,
            HI = LI.width,
            vI = LI.height,
            cI = LI.isAnimationActive,
            JI = LI.id;
          if (eI || !KI || !KI.length) return null;
          var BI = this.state.isAnimationFinished,
            hI = 1 === KI.length,
            dI = (0, aI.c)("recharts-area", SI),
            CI = uI && uI.allowDataOverflow,
            wI = yI && yI.allowDataOverflow,
            UI = CI || wI,
            sI = TI()(JI) ? this.id : JI,
            WI = null !== (II = (0, mI.e)(AI, !1)) && void 0 !== II ? II : {
              r: 3,
              strokeWidth: 2
            },
            FI = WI.r,
            lI = void 0 === FI ? 3 : FI,
            nI = WI.strokeWidth,
            DI = void 0 === nI ? 2 : nI,
            OI = ((0, mI.u)(AI) ? AI : {}).clipDot,
            MI = void 0 === OI || OI,
            NI = 2 * lI + DI;
          return XI.createElement(pI.c, {
            className: dI
          }, CI || wI ? XI.createElement("defs", null, XI.createElement("clipPath", {
            id: "clipPath-".concat(sI)
          }, XI.createElement("rect", {
            x: CI ? GI : GI - HI / 2,
            y: wI ? fI : fI - vI / 2,
            width: CI ? HI : 2 * HI,
            height: wI ? vI : 2 * vI
          })), !MI && XI.createElement("clipPath", {
            id: "clipPath-dots-".concat(sI)
          }, XI.createElement("rect", {
            x: GI - NI / 2,
            y: fI - NI / 2,
            width: HI + NI,
            height: vI + NI
          }))) : null, hI ? null : this.renderArea(UI, sI), (AI || hI) && this.renderDots(UI, MI, sI), (!cI || BI) && zI.c.renderCallByParent(this.props, KI))
        }
      }], SI = [{
        key: "getDerivedStateFromProps",
        value: function(II, LI) {
          return II.animationId !== LI.prevAnimationId ? {
            prevAnimationId: II.animationId,
            curPoints: II.points,
            curBaseLine: II.baseLine,
            prevPoints: LI.curPoints,
            prevBaseLine: LI.curBaseLine
          } : II.points !== LI.curPoints || II.baseLine !== LI.curBaseLine ? {
            curPoints: II.points,
            curBaseLine: II.baseLine
          } : null
        }
      }], AI && OI(eI.prototype, AI), SI && OI(eI, SI), Object.defineProperty(eI, "prototype", {
        writable: !1
      }), eI;
      var eI, AI, SI
    }(XI.PureComponent);
    AI = VI, QI(VI, "displayName", "Area"), QI(VI, "defaultProps", {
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
      isAnimationActive: !dI.b.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), QI(VI, "getBaseValue", (function(II, LI, eI, AI) {
      var XI = II.layout,
        aI = II.baseValue,
        KI = LI.props.baseValue,
        SI = null !== KI && void 0 !== KI ? KI : aI;
      if ((0, CI.y)(SI) && "number" === typeof SI) return SI;
      var fI = "horizontal" === XI ? AI : eI,
        GI = fI.scale.domain();
      if ("number" === fI.type) {
        var uI = Math.max(GI[0], GI[1]),
          yI = Math.min(GI[0], GI[1]);
        return "dataMin" === SI ? yI : "dataMax" === SI || uI < 0 ? uI : Math.max(Math.min(GI[0], GI[1]), 0)
      }
      return "dataMin" === SI ? GI[0] : "dataMax" === SI ? GI[1] : GI[0]
    })), QI(VI, "getComposedData", (function(II) {
      var LI, eI = II.props,
        XI = II.item,
        aI = II.xAxis,
        KI = II.yAxis,
        SI = II.xAxisTicks,
        fI = II.yAxisTicks,
        GI = II.bandSize,
        uI = II.dataKey,
        yI = II.stackedData,
        TI = II.dataStartIndex,
        HI = II.displayedData,
        vI = II.offset,
        cI = eI.layout,
        JI = yI && yI.length,
        BI = AI.getBaseValue(eI, XI, aI, KI),
        hI = "horizontal" === cI,
        pI = !1,
        zI = HI.map((function(II, LI) {
          var eI;
          JI ? eI = yI[TI + LI] : (eI = (0, wI._)(II, uI), Array.isArray(eI) ? pI = !0 : eI = [BI, eI]);
          var AI = null == eI[1] || JI && null == (0, wI._)(II, uI);
          return hI ? {
            x: (0, wI.B)({
              axis: aI,
              ticks: SI,
              bandSize: GI,
              entry: II,
              index: LI
            }),
            y: AI ? null : KI.scale(eI[1]),
            value: eI,
            payload: II
          } : {
            x: AI ? null : aI.scale(eI[1]),
            y: (0, wI.B)({
              axis: KI,
              ticks: fI,
              bandSize: GI,
              entry: II,
              index: LI
            }),
            value: eI,
            payload: II
          }
        }));
      return LI = JI || pI ? zI.map((function(II) {
        var LI = Array.isArray(II.value) ? II.value[0] : null;
        return hI ? {
          x: II.x,
          y: null != LI && null != II.y ? KI.scale(LI) : null
        } : {
          x: null != LI ? aI.scale(LI) : null,
          y: II.y
        }
      })) : hI ? KI.scale(BI) : aI.scale(BI), DI({
        points: zI,
        baseLine: LI,
        layout: cI,
        isRange: pI
      }, vI)
    })), QI(VI, "renderDotItem", (function(II, LI) {
      var eI;
      if (XI.isValidElement(II)) eI = XI.cloneElement(II, LI);
      else if (fI()(II)) eI = II(LI);
      else {
        var AI = (0, aI.c)("recharts-area-dot", "boolean" !== typeof II ? II.className : ""),
          KI = LI.key,
          SI = FI(LI, sI);
        eI = XI.createElement(hI.d, lI({}, SI, {
          key: KI,
          className: AI
        }))
      }
      return eI
    }))
  },
  9127: (II, LI, eI) => {
    eI.d(LI, {
      c: () => RI
    });
    var AI = eI(73),
      XI = eI(7970),
      aI = eI(8951),
      KI = eI(9039),
      SI = eI.n(KI),
      fI = eI(8293),
      GI = eI.n(fI),
      uI = eI(8811),
      yI = eI(9053),
      TI = eI(9133),
      HI = eI(9139),
      vI = eI(8056),
      cI = eI(8299),
      JI = eI(8818),
      BI = eI(8972),
      hI = eI(8326),
      pI = eI(8797),
      zI = eI(9148),
      dI = ["x", "y"];

    function CI(II) {
      return CI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, CI(II)
    }

    function wI() {
      return wI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, wI.apply(this, arguments)
    }

    function mI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function UI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? mI(Object(eI), !0).forEach((function(LI) {
          sI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : mI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function sI(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != CI(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != CI(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == CI(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function WI(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if (Object.prototype.hasOwnProperty.call(II, AI)) {
            if (LI.indexOf(AI) >= 0) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }

    function FI(II, LI) {
      var eI = II.x,
        AI = II.y,
        XI = WI(II, dI),
        aI = "".concat(eI),
        KI = parseInt(aI, 10),
        SI = "".concat(AI),
        fI = parseInt(SI, 10),
        GI = "".concat(LI.height || XI.height),
        uI = parseInt(GI, 10),
        yI = "".concat(LI.width || XI.width),
        TI = parseInt(yI, 10);
      return UI(UI(UI(UI(UI({}, LI), XI), KI ? {
        x: KI
      } : {}), fI ? {
        y: fI
      } : {}), {}, {
        height: uI,
        width: TI,
        name: LI.name,
        radius: LI.radius
      })
    }

    function lI(II) {
      return AI.createElement(zI.d, wI({
        shapeType: "rectangle",
        propTransformer: FI,
        activeClassName: "recharts-active-bar"
      }, II))
    }
    var nI, DI = ["value", "background"];

    function OI(II) {
      return OI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, OI(II)
    }

    function MI(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if (Object.prototype.hasOwnProperty.call(II, AI)) {
            if (LI.indexOf(AI) >= 0) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }

    function NI() {
      return NI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, NI.apply(this, arguments)
    }

    function ZI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function jI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? ZI(Object(eI), !0).forEach((function(LI) {
          YI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : ZI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function QI(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, rI(AI.key), AI)
      }
    }

    function iI(II, LI, eI) {
      return LI = EI(LI),
        function(II, LI) {
          if (LI && ("object" === OI(LI) || "function" === typeof LI)) return LI;
          if (void 0 !== LI) throw new TypeError("Derived constructors may only return object or undefined");
          return function(II) {
            if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return II
          }(II)
        }(II, VI() ? Reflect.construct(LI, eI || [], EI(II).constructor) : LI.apply(II, eI))
    }

    function VI() {
      try {
        var II = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (II) {}
      return (VI = function() {
        return !!II
      })()
    }

    function EI(II) {
      return EI = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, EI(II)
    }

    function xI(II, LI) {
      return xI = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(II, LI) {
        return II.__proto__ = LI, II
      }, xI(II, LI)
    }

    function YI(II, LI, eI) {
      return (LI = rI(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function rI(II) {
      var LI = function(II, LI) {
        if ("object" != OI(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != OI(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == OI(LI) ? LI : LI + ""
    }
    var RI = function(II) {
      function LI() {
        var II;
        ! function(II, LI) {
          if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
        }(this, LI);
        for (var eI = arguments.length, AI = new Array(eI), XI = 0; XI < eI; XI++) AI[XI] = arguments[XI];
        return YI(II = iI(this, LI, [].concat(AI)), "state", {
          isAnimationFinished: !1
        }), YI(II, "id", (0, vI.H)("recharts-bar-")), YI(II, "handleAnimationEnd", (function() {
          var LI = II.props.onAnimationEnd;
          II.setState({
            isAnimationFinished: !0
          }), LI && LI()
        })), YI(II, "handleAnimationStart", (function() {
          var LI = II.props.onAnimationStart;
          II.setState({
            isAnimationFinished: !1
          }), LI && LI()
        })), II
      }
      return function(II, LI) {
        if ("function" !== typeof LI && null !== LI) throw new TypeError("Super expression must either be null or a function");
        II.prototype = Object.create(LI && LI.prototype, {
          constructor: {
            value: II,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(II, "prototype", {
          writable: !1
        }), LI && xI(II, LI)
      }(LI, II), eI = LI, KI = [{
        key: "renderRectanglesStatically",
        value: function(II) {
          var LI = this,
            eI = this.props,
            XI = eI.shape,
            aI = eI.dataKey,
            KI = eI.activeIndex,
            SI = eI.activeBar,
            fI = (0, cI.e)(this.props, !1);
          return II && II.map((function(II, eI) {
            var GI = eI === KI,
              yI = GI ? SI : XI,
              TI = jI(jI(jI({}, fI), II), {}, {
                isActive: GI,
                option: yI,
                index: eI,
                dataKey: aI,
                onAnimationStart: LI.handleAnimationStart,
                onAnimationEnd: LI.handleAnimationEnd
              });
            return AI.createElement(uI.c, NI({
              className: "recharts-bar-rectangle"
            }, (0, hI.q)(LI.props, II, eI), {
              key: "rectangle-".concat(null === II || void 0 === II ? void 0 : II.x, "-").concat(null === II || void 0 === II ? void 0 : II.y, "-").concat(null === II || void 0 === II ? void 0 : II.value, "-").concat(eI)
            }), AI.createElement(lI, TI))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var II = this,
            LI = this.props,
            eI = LI.data,
            XI = LI.layout,
            KI = LI.isAnimationActive,
            SI = LI.animationBegin,
            fI = LI.animationDuration,
            GI = LI.animationEasing,
            yI = LI.animationId,
            TI = this.state.prevData;
          return AI.createElement(aI.c, {
            iy: SI,
            duration: fI,
            isActive: KI,
            easing: GI,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(yI),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(LI) {
            var aI = LI.t,
              KI = eI.map((function(II, LI) {
                var eI = TI && TI[LI];
                if (eI) {
                  var AI = (0, vI.q)(eI.x, II.x),
                    KI = (0, vI.q)(eI.y, II.y),
                    SI = (0, vI.q)(eI.width, II.width),
                    fI = (0, vI.q)(eI.height, II.height);
                  return jI(jI({}, II), {}, {
                    x: AI(aI),
                    y: KI(aI),
                    width: SI(aI),
                    height: fI(aI)
                  })
                }
                if ("horizontal" === XI) {
                  var GI = (0, vI.q)(0, II.height)(aI);
                  return jI(jI({}, II), {}, {
                    y: II.y + II.height - GI,
                    height: GI
                  })
                }
                var uI = (0, vI.q)(0, II.width)(aI);
                return jI(jI({}, II), {}, {
                  width: uI
                })
              }));
            return AI.createElement(uI.c, null, II.renderRectanglesStatically(KI))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var II = this.props,
            LI = II.data,
            eI = II.isAnimationActive,
            AI = this.state.prevData;
          return !(eI && LI && LI.length) || AI && SI()(AI, LI) ? this.renderRectanglesStatically(LI) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var II = this,
            LI = this.props,
            eI = LI.data,
            XI = LI.dataKey,
            aI = LI.activeIndex,
            KI = (0, cI.e)(this.props.background, !1);
          return eI.map((function(LI, eI) {
            LI.value;
            var SI = LI.background,
              fI = MI(LI, DI);
            if (!SI) return null;
            var GI = jI(jI(jI(jI(jI({}, fI), {}, {
              fill: "#eee"
            }, SI), KI), (0, hI.q)(II.props, LI, eI)), {}, {
              onAnimationStart: II.handleAnimationStart,
              onAnimationEnd: II.handleAnimationEnd,
              dataKey: XI,
              index: eI,
              className: "recharts-bar-background-rectangle"
            });
            return AI.createElement(lI, NI({
              key: "background-bar-".concat(eI),
              option: II.props.background,
              isActive: eI === aI
            }, GI))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(II, LI) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var eI = this.props,
            XI = eI.data,
            aI = eI.xAxis,
            KI = eI.yAxis,
            SI = eI.layout,
            fI = eI.children,
            GI = (0, cI.i)(fI, yI.c);
          if (!GI) return null;
          var TI = "vertical" === SI ? XI[0].height / 2 : XI[0].width / 2,
            HI = function(II, LI) {
              var eI = Array.isArray(II.value) ? II.value[1] : II.value;
              return {
                x: II.x,
                y: II.y,
                value: eI,
                errorVal: (0, BI._)(II, LI)
              }
            },
            vI = {
              clipPath: II ? "url(#clipPath-".concat(LI, ")") : null
            };
          return AI.createElement(uI.c, vI, GI.map((function(II) {
            return AI.cloneElement(II, {
              key: "error-bar-".concat(LI, "-").concat(II.props.dataKey),
              data: XI,
              xAxis: aI,
              yAxis: KI,
              layout: SI,
              offset: TI,
              dataPointFormatter: HI
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var II = this.props,
            LI = II.hide,
            eI = II.data,
            aI = II.className,
            KI = II.xAxis,
            SI = II.yAxis,
            fI = II.left,
            yI = II.top,
            TI = II.width,
            vI = II.height,
            cI = II.isAnimationActive,
            JI = II.background,
            BI = II.id;
          if (LI || !eI || !eI.length) return null;
          var hI = this.state.isAnimationFinished,
            pI = (0, XI.c)("recharts-bar", aI),
            zI = KI && KI.allowDataOverflow,
            dI = SI && SI.allowDataOverflow,
            CI = zI || dI,
            wI = GI()(BI) ? this.id : BI;
          return AI.createElement(uI.c, {
            className: pI
          }, zI || dI ? AI.createElement("defs", null, AI.createElement("clipPath", {
            id: "clipPath-".concat(wI)
          }, AI.createElement("rect", {
            x: zI ? fI : fI - TI / 2,
            y: dI ? yI : yI - vI / 2,
            width: zI ? TI : 2 * TI,
            height: dI ? vI : 2 * vI
          }))) : null, AI.createElement(uI.c, {
            className: "recharts-bar-rectangles",
            clipPath: CI ? "url(#clipPath-".concat(wI, ")") : null
          }, JI ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(CI, wI), (!cI || hI) && HI.c.renderCallByParent(this.props, eI))
        }
      }], fI = [{
        key: "getDerivedStateFromProps",
        value: function(II, LI) {
          return II.animationId !== LI.prevAnimationId ? {
            prevAnimationId: II.animationId,
            curData: II.data,
            prevData: LI.curData
          } : II.data !== LI.curData ? {
            curData: II.data
          } : null
        }
      }], KI && QI(eI.prototype, KI), fI && QI(eI, fI), Object.defineProperty(eI, "prototype", {
        writable: !1
      }), eI;
      var eI, KI, fI
    }(AI.PureComponent);
    nI = RI, YI(RI, "displayName", "Bar"), YI(RI, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !JI.b.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), YI(RI, "getComposedData", (function(II) {
      var LI = II.props,
        eI = II.item,
        AI = II.barPosition,
        XI = II.bandSize,
        aI = II.xAxis,
        KI = II.yAxis,
        SI = II.xAxisTicks,
        fI = II.yAxisTicks,
        GI = II.stackedData,
        uI = II.dataStartIndex,
        yI = II.displayedData,
        HI = II.offset,
        JI = (0, BI.m)(AI, eI);
      if (!JI) return null;
      var hI = LI.layout,
        zI = eI.type.defaultProps,
        dI = void 0 !== zI ? jI(jI({}, zI), eI.props) : eI.props,
        CI = dI.dataKey,
        wI = dI.children,
        mI = dI.minPointSize,
        UI = "horizontal" === hI ? KI : aI,
        sI = GI ? UI.scale.domain() : null,
        WI = (0, BI.y)({
          numericAxis: UI
        }),
        FI = (0, cI.i)(wI, TI.e),
        lI = yI.map((function(II, LI) {
          var AI, yI, TI, HI, cI, zI;
          GI ? AI = (0, BI.ob)(GI[uI + LI], sI) : (AI = (0, BI._)(II, CI), Array.isArray(AI) || (AI = [WI, AI]));
          var dI = function(II) {
            var LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(eI, AI) {
              if ("number" === typeof II) return II;
              var XI = (0, vI.y)(eI) || (0, vI.s)(eI);
              return XI ? II(eI, AI) : (XI || (0, pI.c)(!1), LI)
            }
          }(mI, nI.defaultProps.minPointSize)(AI[1], LI);
          if ("horizontal" === hI) {
            var wI, UI = [KI.scale(AI[0]), KI.scale(AI[1])],
              lI = UI[0],
              DI = UI[1];
            yI = (0, BI.z)({
              axis: aI,
              ticks: SI,
              bandSize: XI,
              offset: JI.offset,
              entry: II,
              index: LI
            }), TI = null !== (wI = null !== DI && void 0 !== DI ? DI : lI) && void 0 !== wI ? wI : void 0, HI = JI.size;
            var OI = lI - DI;
            if (cI = Number.isNaN(OI) ? 0 : OI, zI = {
                x: yI,
                y: KI.y,
                width: HI,
                height: KI.height
              }, Math.abs(dI) > 0 && Math.abs(cI) < Math.abs(dI)) {
              var MI = (0, vI.D)(cI || dI) * (Math.abs(dI) - Math.abs(cI));
              TI -= MI, cI += MI
            }
          } else {
            var NI = [aI.scale(AI[0]), aI.scale(AI[1])],
              ZI = NI[0],
              QI = NI[1];
            if (yI = ZI, TI = (0, BI.z)({
                axis: KI,
                ticks: fI,
                bandSize: XI,
                offset: JI.offset,
                entry: II,
                index: LI
              }), HI = QI - ZI, cI = JI.size, zI = {
                x: aI.x,
                y: TI,
                width: aI.width,
                height: cI
              }, Math.abs(dI) > 0 && Math.abs(HI) < Math.abs(dI)) HI += (0, vI.D)(HI || dI) * (Math.abs(dI) - Math.abs(HI))
          }
          return jI(jI(jI({}, II), {}, {
            x: yI,
            y: TI,
            width: HI,
            height: cI,
            value: GI ? AI : AI[1],
            payload: II,
            background: zI
          }, FI && FI[LI] && FI[LI].props), {}, {
            tooltipPayload: [(0, BI.X)(eI, II)],
            tooltipPosition: {
              x: yI + HI / 2,
              y: TI + cI / 2
            }
          })
        }));
      return jI({
        data: lI,
        layout: hI
      }, HI)
    }))
  },
  9250: (II, LI, eI) => {
    eI.d(LI, {
      c: () => OI
    });
    var AI = eI(73),
      XI = eI(8156),
      aI = eI.n(XI),
      KI = eI(8084),
      SI = eI.n(KI),
      fI = eI(7970),
      GI = eI(8317),
      uI = eI(8811),
      yI = eI(8957),
      TI = eI(9072),
      HI = eI(8056),
      vI = eI(8326),
      cI = eI(8299),
      JI = eI(9255),
      BI = ["viewBox"],
      hI = ["viewBox"],
      pI = ["ticks"];

    function zI(II) {
      return zI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, zI(II)
    }

    function dI() {
      return dI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, dI.apply(this, arguments)
    }

    function CI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function wI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? CI(Object(eI), !0).forEach((function(LI) {
          nI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : CI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function mI(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if (Object.prototype.hasOwnProperty.call(II, AI)) {
            if (LI.indexOf(AI) >= 0) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }

    function UI(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, DI(AI.key), AI)
      }
    }

    function sI(II, LI, eI) {
      return LI = FI(LI),
        function(II, LI) {
          if (LI && ("object" === zI(LI) || "function" === typeof LI)) return LI;
          if (void 0 !== LI) throw new TypeError("Derived constructors may only return object or undefined");
          return function(II) {
            if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return II
          }(II)
        }(II, WI() ? Reflect.construct(LI, eI || [], FI(II).constructor) : LI.apply(II, eI))
    }

    function WI() {
      try {
        var II = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (II) {}
      return (WI = function() {
        return !!II
      })()
    }

    function FI(II) {
      return FI = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, FI(II)
    }

    function lI(II, LI) {
      return lI = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(II, LI) {
        return II.__proto__ = LI, II
      }, lI(II, LI)
    }

    function nI(II, LI, eI) {
      return (LI = DI(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function DI(II) {
      var LI = function(II, LI) {
        if ("object" != zI(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != zI(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == zI(LI) ? LI : LI + ""
    }
    var OI = function(II) {
      function LI(II) {
        var eI;
        return function(II, LI) {
          if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
        }(this, LI), (eI = sI(this, LI, [II])).state = {
          fontSize: "",
          letterSpacing: ""
        }, eI
      }
      return function(II, LI) {
        if ("function" !== typeof LI && null !== LI) throw new TypeError("Super expression must either be null or a function");
        II.prototype = Object.create(LI && LI.prototype, {
          constructor: {
            value: II,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(II, "prototype", {
          writable: !1
        }), LI && lI(II, LI)
      }(LI, II), eI = LI, KI = [{
        key: "renderTickItem",
        value: function(II, LI, eI) {
          var XI = (0, fI.c)(LI.className, "recharts-cartesian-axis-tick-value");
          return AI.isValidElement(II) ? AI.cloneElement(II, wI(wI({}, LI), {}, {
            className: XI
          })) : aI()(II) ? II(wI(wI({}, LI), {}, {
            className: XI
          })) : AI.createElement(yI.d, dI({}, LI, {
            className: "recharts-cartesian-axis-tick-value"
          }), eI)
        }
      }], (XI = [{
        key: "shouldComponentUpdate",
        value: function(II, LI) {
          var eI = II.viewBox,
            AI = mI(II, BI),
            XI = this.props,
            aI = XI.viewBox,
            KI = mI(XI, hI);
          return !(0, GI.d)(eI, aI) || !(0, GI.d)(AI, KI) || !(0, GI.d)(LI, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var II = this.layerReference;
          if (II) {
            var LI = II.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            LI && this.setState({
              fontSize: window.getComputedStyle(LI).fontSize,
              letterSpacing: window.getComputedStyle(LI).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(II) {
          var LI, eI, AI, XI, aI, KI, SI = this.props,
            fI = SI.x,
            GI = SI.y,
            uI = SI.width,
            yI = SI.height,
            TI = SI.orientation,
            vI = SI.tickSize,
            cI = SI.mirror,
            JI = SI.tickMargin,
            BI = cI ? -1 : 1,
            hI = II.tickSize || vI,
            pI = (0, HI.y)(II.tickCoord) ? II.tickCoord : II.coordinate;
          switch (TI) {
            case "top":
              LI = eI = II.coordinate, KI = (AI = (XI = GI + +!cI * yI) - BI * hI) - BI * JI, aI = pI;
              break;
            case "left":
              AI = XI = II.coordinate, aI = (LI = (eI = fI + +!cI * uI) - BI * hI) - BI * JI, KI = pI;
              break;
            case "right":
              AI = XI = II.coordinate, aI = (LI = (eI = fI + +cI * uI) + BI * hI) + BI * JI, KI = pI;
              break;
            default:
              LI = eI = II.coordinate, KI = (AI = (XI = GI + +cI * yI) + BI * hI) + BI * JI, aI = pI
          }
          return {
            line: {
              x1: LI,
              y1: AI,
              x2: eI,
              y2: XI
            },
            gy: {
              x: aI,
              y: KI
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var II, LI = this.props,
            eI = LI.orientation,
            AI = LI.mirror;
          switch (eI) {
            case "left":
              II = AI ? "start" : "end";
              break;
            case "right":
              II = AI ? "end" : "start";
              break;
            default:
              II = "middle"
          }
          return II
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var II = this.props,
            LI = II.orientation,
            eI = II.mirror,
            AI = "end";
          switch (LI) {
            case "left":
            case "right":
              AI = "middle";
              break;
            case "top":
              AI = eI ? "start" : "end";
              break;
            default:
              AI = eI ? "end" : "start"
          }
          return AI
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var II = this.props,
            LI = II.x,
            eI = II.y,
            XI = II.width,
            aI = II.height,
            KI = II.orientation,
            GI = II.mirror,
            uI = II.axisLine,
            yI = wI(wI(wI({}, (0, cI.e)(this.props, !1)), (0, cI.e)(uI, !1)), {}, {
              fill: "none"
            });
          if ("top" === KI || "bottom" === KI) {
            var TI = +("top" === KI && !GI || "bottom" === KI && GI);
            yI = wI(wI({}, yI), {}, {
              x1: LI,
              y1: eI + TI * aI,
              x2: LI + XI,
              y2: eI + TI * aI
            })
          } else {
            var HI = +("left" === KI && !GI || "right" === KI && GI);
            yI = wI(wI({}, yI), {}, {
              x1: LI + HI * XI,
              y1: eI,
              x2: LI + HI * XI,
              y2: eI + aI
            })
          }
          return AI.createElement("line", dI({}, yI, {
            className: (0, fI.c)("recharts-cartesian-axis-line", SI()(uI, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(II, eI, XI) {
          var KI = this,
            GI = this.props,
            yI = GI.tickLine,
            TI = GI.stroke,
            HI = GI.gy,
            BI = GI.tickFormatter,
            hI = GI.unit,
            pI = (0, JI.d)(wI(wI({}, this.props), {}, {
              ticks: II
            }), eI, XI),
            zI = this.getTickTextAnchor(),
            CI = this.getTickVerticalAnchor(),
            mI = (0, cI.e)(this.props, !1),
            UI = (0, cI.e)(HI, !1),
            sI = wI(wI({}, mI), {}, {
              fill: "none"
            }, (0, cI.e)(yI, !1)),
            WI = pI.map((function(II, eI) {
              var XI = KI.getTickLineCoord(II),
                GI = XI.line,
                cI = XI.gy,
                JI = wI(wI(wI(wI({
                  textAnchor: zI,
                  verticalAnchor: CI
                }, mI), {}, {
                  stroke: "none",
                  fill: TI
                }, UI), cI), {}, {
                  index: eI,
                  payload: II,
                  visibleTicksCount: pI.length,
                  tickFormatter: BI
                });
              return AI.createElement(uI.c, dI({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(II.value, "-").concat(II.coordinate, "-").concat(II.tickCoord)
              }, (0, vI.q)(KI.props, II, eI)), yI && AI.createElement("line", dI({}, sI, GI, {
                className: (0, fI.c)("recharts-cartesian-axis-tick-line", SI()(yI, "className"))
              })), HI && LI.renderTickItem(HI, JI, "".concat(aI()(BI) ? BI(II.value, eI) : II.value).concat(hI || "")))
            }));
          return AI.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, WI)
        }
      }, {
        key: "render",
        value: function() {
          var II = this,
            LI = this.props,
            eI = LI.axisLine,
            XI = LI.width,
            KI = LI.height,
            SI = LI.ticksGenerator,
            GI = LI.className;
          if (LI.hide) return null;
          var yI = this.props,
            HI = yI.ticks,
            vI = mI(yI, pI),
            cI = HI;
          return aI()(SI) && (cI = HI && HI.length > 0 ? SI(this.props) : SI(vI)), XI <= 0 || KI <= 0 || !cI || !cI.length ? null : AI.createElement(uI.c, {
            className: (0, fI.c)("recharts-cartesian-axis", GI),
            ref: function(LI) {
              II.layerReference = LI
            }
          }, eI && this.renderAxisLine(), this.renderTicks(cI, this.state.fontSize, this.state.letterSpacing), TI.b.renderCallByParent(this.props))
        }
      }]) && UI(eI.prototype, XI), KI && UI(eI, KI), Object.defineProperty(eI, "prototype", {
        writable: !1
      }), eI;
      var eI, XI, KI
    }(AI.Component);
    nI(OI, "displayName", "CartesianAxis"), nI(OI, "defaultProps", {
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
      gy: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  9272: (II, LI, eI) => {
    eI.d(LI, {
      e: () => nI
    });
    var AI = eI(73),
      XI = eI(8156),
      aI = eI.n(XI),
      KI = eI(8296),
      SI = eI(8056),
      fI = eI(8299),
      GI = eI(8972),
      uI = eI(9255),
      yI = eI(9250),
      TI = eI(9187),
      HI = ["x1", "y1", "x2", "y2", "key"],
      vI = ["offset"];

    function cI(II) {
      return cI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, cI(II)
    }

    function JI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function BI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? JI(Object(eI), !0).forEach((function(LI) {
          hI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : JI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function hI(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != cI(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != cI(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == cI(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function pI() {
      return pI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, pI.apply(this, arguments)
    }

    function zI(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if (Object.prototype.hasOwnProperty.call(II, AI)) {
            if (LI.indexOf(AI) >= 0) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }
    var dI = function(II) {
      var LI = II.fill;
      if (!LI || "none" === LI) return null;
      var eI = II.fillOpacity,
        XI = II.x,
        aI = II.y,
        KI = II.width,
        SI = II.height,
        fI = II.ry;
      return AI.createElement("rect", {
        x: XI,
        y: aI,
        ry: fI,
        width: KI,
        height: SI,
        stroke: "none",
        fill: LI,
        fillOpacity: eI,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function CI(II, LI) {
      var eI;
      if (AI.isValidElement(II)) eI = AI.cloneElement(II, LI);
      else if (aI()(II)) eI = II(LI);
      else {
        var XI = LI.x1,
          KI = LI.y1,
          SI = LI.x2,
          GI = LI.y2,
          uI = LI.key,
          yI = zI(LI, HI),
          TI = (0, fI.e)(yI, !1),
          cI = (TI.offset, zI(TI, vI));
        eI = AI.createElement("line", pI({}, cI, {
          x1: XI,
          y1: KI,
          x2: SI,
          y2: GI,
          fill: "none",
          key: uI
        }))
      }
      return eI
    }

    function wI(II) {
      var LI = II.x,
        eI = II.width,
        XI = II.horizontal,
        aI = void 0 === XI || XI,
        KI = II.horizontalPoints;
      if (!aI || !KI || !KI.length) return null;
      var SI = KI.map((function(AI, XI) {
        var KI = BI(BI({}, II), {}, {
          x1: LI,
          y1: AI,
          x2: LI + eI,
          y2: AI,
          key: "line-".concat(XI),
          index: XI
        });
        return CI(aI, KI)
      }));
      return AI.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, SI)
    }

    function mI(II) {
      var LI = II.y,
        eI = II.height,
        XI = II.vertical,
        aI = void 0 === XI || XI,
        KI = II.verticalPoints;
      if (!aI || !KI || !KI.length) return null;
      var SI = KI.map((function(AI, XI) {
        var KI = BI(BI({}, II), {}, {
          x1: AI,
          y1: LI,
          x2: AI,
          y2: LI + eI,
          key: "line-".concat(XI),
          index: XI
        });
        return CI(aI, KI)
      }));
      return AI.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, SI)
    }

    function UI(II) {
      var LI = II.horizontalFill,
        eI = II.fillOpacity,
        XI = II.x,
        aI = II.y,
        KI = II.width,
        SI = II.height,
        fI = II.horizontalPoints,
        GI = II.horizontal;
      if (!(void 0 === GI || GI) || !LI || !LI.length) return null;
      var uI = fI.map((function(II) {
        return Math.round(II + aI - aI)
      })).sort((function(II, LI) {
        return II - LI
      }));
      aI !== uI[0] && uI.unshift(0);
      var yI = uI.map((function(II, fI) {
        var GI = !uI[fI + 1] ? aI + SI - II : uI[fI + 1] - II;
        if (GI <= 0) return null;
        var yI = fI % LI.length;
        return AI.createElement("rect", {
          key: "react-".concat(fI),
          y: II,
          x: XI,
          height: GI,
          width: KI,
          stroke: "none",
          fill: LI[yI],
          fillOpacity: eI,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return AI.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, yI)
    }

    function sI(II) {
      var LI = II.vertical,
        eI = void 0 === LI || LI,
        XI = II.verticalFill,
        aI = II.fillOpacity,
        KI = II.x,
        SI = II.y,
        fI = II.width,
        GI = II.height,
        uI = II.verticalPoints;
      if (!eI || !XI || !XI.length) return null;
      var yI = uI.map((function(II) {
        return Math.round(II + KI - KI)
      })).sort((function(II, LI) {
        return II - LI
      }));
      KI !== yI[0] && yI.unshift(0);
      var TI = yI.map((function(II, LI) {
        var eI = !yI[LI + 1] ? KI + fI - II : yI[LI + 1] - II;
        if (eI <= 0) return null;
        var uI = LI % XI.length;
        return AI.createElement("rect", {
          key: "react-".concat(LI),
          x: II,
          y: SI,
          width: eI,
          height: GI,
          stroke: "none",
          fill: XI[uI],
          fillOpacity: aI,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return AI.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, TI)
    }
    var WI = function(II, LI) {
        var eI = II.xAxis,
          AI = II.width,
          XI = II.height,
          aI = II.offset;
        return (0, GI.E)((0, uI.d)(BI(BI(BI({}, yI.c.defaultProps), eI), {}, {
          ticks: (0, GI.U)(eI, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: AI,
            height: XI
          }
        })), aI.left, aI.left + aI.width, LI)
      },
      FI = function(II, LI) {
        var eI = II.yAxis,
          AI = II.width,
          XI = II.height,
          aI = II.offset;
        return (0, GI.E)((0, uI.d)(BI(BI(BI({}, yI.c.defaultProps), eI), {}, {
          ticks: (0, GI.U)(eI, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: AI,
            height: XI
          }
        })), aI.top, aI.top + aI.height, LI)
      },
      lI = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function nI(II) {
      var LI, eI, XI, fI, GI, uI, yI = (0, TI.n)(),
        HI = (0, TI.j)(),
        vI = (0, TI.r)(),
        JI = BI(BI({}, II), {}, {
          stroke: null !== (LI = II.stroke) && void 0 !== LI ? LI : lI.stroke,
          fill: null !== (eI = II.fill) && void 0 !== eI ? eI : lI.fill,
          horizontal: null !== (XI = II.horizontal) && void 0 !== XI ? XI : lI.horizontal,
          horizontalFill: null !== (fI = II.horizontalFill) && void 0 !== fI ? fI : lI.horizontalFill,
          vertical: null !== (GI = II.vertical) && void 0 !== GI ? GI : lI.vertical,
          verticalFill: null !== (uI = II.verticalFill) && void 0 !== uI ? uI : lI.verticalFill,
          x: (0, SI.y)(II.x) ? II.x : vI.left,
          y: (0, SI.y)(II.y) ? II.y : vI.top,
          width: (0, SI.y)(II.width) ? II.width : vI.width,
          height: (0, SI.y)(II.height) ? II.height : vI.height
        }),
        hI = JI.x,
        zI = JI.y,
        CI = JI.width,
        nI = JI.height,
        DI = JI.syncWithTicks,
        OI = JI.horizontalValues,
        MI = JI.verticalValues,
        NI = (0, TI.g)(),
        ZI = (0, TI.B)();
      if (!(0, SI.y)(CI) || CI <= 0 || !(0, SI.y)(nI) || nI <= 0 || !(0, SI.y)(hI) || hI !== +hI || !(0, SI.y)(zI) || zI !== +zI) return null;
      var jI = JI.verticalCoordinatesGenerator || WI,
        QI = JI.horizontalCoordinatesGenerator || FI,
        iI = JI.horizontalPoints,
        VI = JI.verticalPoints;
      if ((!iI || !iI.length) && aI()(QI)) {
        var EI = OI && OI.length,
          xI = QI({
            yAxis: ZI ? BI(BI({}, ZI), {}, {
              ticks: EI ? OI : ZI.ticks
            }) : void 0,
            width: yI,
            height: HI,
            offset: vI
          }, !!EI || DI);
        (0, KI.e)(Array.isArray(xI), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(cI(xI), "]")), Array.isArray(xI) && (iI = xI)
      }
      if ((!VI || !VI.length) && aI()(jI)) {
        var YI = MI && MI.length,
          rI = jI({
            xAxis: NI ? BI(BI({}, NI), {}, {
              ticks: YI ? MI : NI.ticks
            }) : void 0,
            width: yI,
            height: HI,
            offset: vI
          }, !!YI || DI);
        (0, KI.e)(Array.isArray(rI), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(cI(rI), "]")), Array.isArray(rI) && (VI = rI)
      }
      return AI.createElement("g", {
        className: "recharts-cartesian-grid"
      }, AI.createElement(dI, {
        fill: JI.fill,
        fillOpacity: JI.fillOpacity,
        x: JI.x,
        y: JI.y,
        width: JI.width,
        height: JI.height,
        ry: JI.ry
      }), AI.createElement(wI, pI({}, JI, {
        offset: vI,
        horizontalPoints: iI,
        xAxis: NI,
        yAxis: ZI
      })), AI.createElement(mI, pI({}, JI, {
        offset: vI,
        verticalPoints: VI,
        xAxis: NI,
        yAxis: ZI
      })), AI.createElement(UI, pI({}, JI, {
        horizontalPoints: iI
      })), AI.createElement(sI, pI({}, JI, {
        verticalPoints: VI
      })))
    }
    nI.displayName = "CartesianGrid"
  },
  9053: (II, LI, eI) => {
    eI.d(LI, {
      c: () => zI
    });
    var AI = eI(73),
      XI = eI(8797),
      aI = eI(8811),
      KI = eI(8299),
      SI = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function fI(II) {
      return fI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, fI(II)
    }

    function GI() {
      return GI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, GI.apply(this, arguments)
    }

    function uI(II, LI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, LI) {
        var eI = null == II ? null : "undefined" != typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null != eI) {
          var AI, XI, aI, KI, SI = [],
            fI = !0,
            GI = !1;
          try {
            if (aI = (eI = eI.call(II)).next, 0 === LI) {
              if (Object(eI) !== eI) return;
              fI = !1
            } else
              for (; !(fI = (AI = aI.call(eI)).done) && (SI.push(AI.value), SI.length !== LI); fI = !0);
          } catch (II) {
            GI = !0, XI = II
          } finally {
            try {
              if (!fI && null != eI.return && (KI = eI.return(), Object(KI) !== KI)) return
            } finally {
              if (GI) throw XI
            }
          }
          return SI
        }
      }(II, LI) || function(II, LI) {
        if (!II) return;
        if ("string" === typeof II) return yI(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        "Object" === eI && II.constructor && (eI = II.constructor.name);
        if ("Map" === eI || "Set" === eI) return Array.from(II);
        if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return yI(II, LI)
      }(II, LI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function yI(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }

    function TI(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if (Object.prototype.hasOwnProperty.call(II, AI)) {
            if (LI.indexOf(AI) >= 0) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }

    function HI(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, pI(AI.key), AI)
      }
    }

    function vI(II, LI, eI) {
      return LI = JI(LI),
        function(II, LI) {
          if (LI && ("object" === fI(LI) || "function" === typeof LI)) return LI;
          if (void 0 !== LI) throw new TypeError("Derived constructors may only return object or undefined");
          return function(II) {
            if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return II
          }(II)
        }(II, cI() ? Reflect.construct(LI, eI || [], JI(II).constructor) : LI.apply(II, eI))
    }

    function cI() {
      try {
        var II = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (II) {}
      return (cI = function() {
        return !!II
      })()
    }

    function JI(II) {
      return JI = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, JI(II)
    }

    function BI(II, LI) {
      return BI = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(II, LI) {
        return II.__proto__ = LI, II
      }, BI(II, LI)
    }

    function hI(II, LI, eI) {
      return (LI = pI(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function pI(II) {
      var LI = function(II, LI) {
        if ("object" != fI(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != fI(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == fI(LI) ? LI : LI + ""
    }
    var zI = function(II) {
      function LI() {
        return function(II, LI) {
          if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
        }(this, LI), vI(this, LI, arguments)
      }
      return function(II, LI) {
        if ("function" !== typeof LI && null !== LI) throw new TypeError("Super expression must either be null or a function");
        II.prototype = Object.create(LI && LI.prototype, {
          constructor: {
            value: II,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(II, "prototype", {
          writable: !1
        }), LI && BI(II, LI)
      }(LI, II), eI = LI, (fI = [{
        key: "render",
        value: function() {
          var II = this.props,
            LI = II.offset,
            eI = II.layout,
            fI = II.width,
            yI = II.dataKey,
            HI = II.data,
            vI = II.dataPointFormatter,
            cI = II.xAxis,
            JI = II.yAxis,
            BI = TI(II, SI),
            hI = (0, KI.e)(BI, !1);
          "x" === this.props.direction && "number" !== cI.type && (0, XI.c)(!1);
          var pI = HI.map((function(II) {
            var XI = vI(II, yI),
              KI = XI.x,
              SI = XI.y,
              TI = XI.value,
              HI = XI.errorVal;
            if (!HI) return null;
            var BI, pI, zI = [];
            if (Array.isArray(HI)) {
              var dI = uI(HI, 2);
              BI = dI[0], pI = dI[1]
            } else BI = pI = HI;
            if ("vertical" === eI) {
              var CI = cI.scale,
                wI = SI + LI,
                mI = wI + fI,
                UI = wI - fI,
                sI = CI(TI - BI),
                WI = CI(TI + pI);
              zI.push({
                x1: WI,
                y1: mI,
                x2: WI,
                y2: UI
              }), zI.push({
                x1: sI,
                y1: wI,
                x2: WI,
                y2: wI
              }), zI.push({
                x1: sI,
                y1: mI,
                x2: sI,
                y2: UI
              })
            } else if ("horizontal" === eI) {
              var FI = JI.scale,
                lI = KI + LI,
                nI = lI - fI,
                DI = lI + fI,
                OI = FI(TI - BI),
                MI = FI(TI + pI);
              zI.push({
                x1: nI,
                y1: MI,
                x2: DI,
                y2: MI
              }), zI.push({
                x1: lI,
                y1: OI,
                x2: lI,
                y2: MI
              }), zI.push({
                x1: nI,
                y1: OI,
                x2: DI,
                y2: OI
              })
            }
            return AI.createElement(aI.c, GI({
              className: "recharts-errorBar",
              key: "bar-".concat(zI.map((function(II) {
                return "".concat(II.x1, "-").concat(II.x2, "-").concat(II.y1, "-").concat(II.y2)
              })))
            }, hI), zI.map((function(II) {
              return AI.createElement("line", GI({}, II, {
                key: "line-".concat(II.x1, "-").concat(II.x2, "-").concat(II.y1, "-").concat(II.y2)
              }))
            })))
          }));
          return AI.createElement(aI.c, {
            className: "recharts-errorBars"
          }, pI)
        }
      }]) && HI(eI.prototype, fI), yI && HI(eI, yI), Object.defineProperty(eI, "prototype", {
        writable: !1
      }), eI;
      var eI, fI, yI
    }(AI.Component);
    hI(zI, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), hI(zI, "displayName", "ErrorBar")
  },
  9232: (II, LI, eI) => {
    eI.d(LI, {
      e: () => QI
    });
    var AI = eI(73),
      XI = eI(8951),
      aI = eI(8156),
      KI = eI.n(aI),
      SI = eI(8293),
      fI = eI.n(SI),
      GI = eI(9039),
      uI = eI.n(GI),
      yI = eI(7970),
      TI = eI(9219),
      HI = eI(8945),
      vI = eI(8811),
      cI = eI(9139),
      JI = eI(9053),
      BI = eI(8056),
      hI = eI(8299),
      pI = eI(8818),
      zI = eI(8972),
      dI = ["type", "layout", "connectNulls", "ref"],
      CI = ["key"];

    function wI(II) {
      return wI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, wI(II)
    }

    function mI(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if (Object.prototype.hasOwnProperty.call(II, AI)) {
            if (LI.indexOf(AI) >= 0) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }

    function UI() {
      return UI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, UI.apply(this, arguments)
    }

    function sI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function WI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? sI(Object(eI), !0).forEach((function(LI) {
          ZI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : sI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function FI(II) {
      return function(II) {
        if (Array.isArray(II)) return lI(II)
      }(II) || function(II) {
        if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || function(II, LI) {
        if (!II) return;
        if ("string" === typeof II) return lI(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        "Object" === eI && II.constructor && (eI = II.constructor.name);
        if ("Map" === eI || "Set" === eI) return Array.from(II);
        if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return lI(II, LI)
      }(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function lI(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }

    function nI(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, jI(AI.key), AI)
      }
    }

    function DI(II, LI, eI) {
      return LI = MI(LI),
        function(II, LI) {
          if (LI && ("object" === wI(LI) || "function" === typeof LI)) return LI;
          if (void 0 !== LI) throw new TypeError("Derived constructors may only return object or undefined");
          return function(II) {
            if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return II
          }(II)
        }(II, OI() ? Reflect.construct(LI, eI || [], MI(II).constructor) : LI.apply(II, eI))
    }

    function OI() {
      try {
        var II = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (II) {}
      return (OI = function() {
        return !!II
      })()
    }

    function MI(II) {
      return MI = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, MI(II)
    }

    function NI(II, LI) {
      return NI = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(II, LI) {
        return II.__proto__ = LI, II
      }, NI(II, LI)
    }

    function ZI(II, LI, eI) {
      return (LI = jI(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function jI(II) {
      var LI = function(II, LI) {
        if ("object" != wI(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != wI(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == wI(LI) ? LI : LI + ""
    }
    var QI = function(II) {
      function LI() {
        var II;
        ! function(II, LI) {
          if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
        }(this, LI);
        for (var eI = arguments.length, AI = new Array(eI), XI = 0; XI < eI; XI++) AI[XI] = arguments[XI];
        return ZI(II = DI(this, LI, [].concat(AI)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), ZI(II, "generateSimpleStrokeDasharray", (function(II, LI) {
          return "".concat(LI, "px ").concat(II - LI, "px")
        })), ZI(II, "getStrokeDasharray", (function(eI, AI, XI) {
          var aI = XI.reduce((function(II, LI) {
            return II + LI
          }));
          if (!aI) return II.generateSimpleStrokeDasharray(AI, eI);
          for (var KI = Math.floor(eI / aI), SI = eI % aI, fI = AI - eI, GI = [], uI = 0, yI = 0; uI < XI.length; yI += XI[uI], ++uI)
            if (yI + XI[uI] > SI) {
              GI = [].concat(FI(XI.slice(0, uI)), [SI - yI]);
              break
            } var TI = GI.length % 2 === 0 ? [0, fI] : [fI];
          return [].concat(FI(LI.repeat(XI, KI)), FI(GI), TI).map((function(II) {
            return "".concat(II, "px")
          })).join(", ")
        })), ZI(II, "id", (0, BI.H)("recharts-line-")), ZI(II, "pathRef", (function(LI) {
          II.mainCurve = LI
        })), ZI(II, "handleAnimationEnd", (function() {
          II.setState({
            isAnimationFinished: !0
          }), II.props.onAnimationEnd && II.props.onAnimationEnd()
        })), ZI(II, "handleAnimationStart", (function() {
          II.setState({
            isAnimationFinished: !1
          }), II.props.onAnimationStart && II.props.onAnimationStart()
        })), II
      }
      return function(II, LI) {
        if ("function" !== typeof LI && null !== LI) throw new TypeError("Super expression must either be null or a function");
        II.prototype = Object.create(LI && LI.prototype, {
          constructor: {
            value: II,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(II, "prototype", {
          writable: !1
        }), LI && NI(II, LI)
      }(LI, II), eI = LI, aI = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var II = this.getTotalLength();
            this.setState({
              totalLength: II
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var II = this.getTotalLength();
            II !== this.state.totalLength && this.setState({
              totalLength: II
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var II = this.mainCurve;
          try {
            return II && II.getTotalLength && II.getTotalLength() || 0
          } catch (LI) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(II, LI) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var eI = this.props,
            XI = eI.points,
            aI = eI.xAxis,
            KI = eI.yAxis,
            SI = eI.layout,
            fI = eI.children,
            GI = (0, hI.i)(fI, JI.c);
          if (!GI) return null;
          var uI = function(II, LI) {
              return {
                x: II.x,
                y: II.y,
                value: II.value,
                errorVal: (0, zI._)(II.payload, LI)
              }
            },
            yI = {
              clipPath: II ? "url(#clipPath-".concat(LI, ")") : null
            };
          return AI.createElement(vI.c, yI, GI.map((function(II) {
            return AI.cloneElement(II, {
              key: "bar-".concat(II.props.dataKey),
              data: XI,
              xAxis: aI,
              yAxis: KI,
              layout: SI,
              dataPointFormatter: uI
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(II, eI, XI) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var aI = this.props,
            KI = aI.dot,
            SI = aI.points,
            fI = aI.dataKey,
            GI = (0, hI.e)(this.props, !1),
            uI = (0, hI.e)(KI, !0),
            yI = SI.map((function(II, eI) {
              var AI = WI(WI(WI({
                key: "dot-".concat(eI),
                r: 3
              }, GI), uI), {}, {
                index: eI,
                cx: II.x,
                cy: II.y,
                value: II.value,
                dataKey: fI,
                payload: II.payload,
                points: SI
              });
              return LI.renderDotItem(KI, AI)
            })),
            TI = {
              clipPath: II ? "url(#clipPath-".concat(eI ? "" : "dots-").concat(XI, ")") : null
            };
          return AI.createElement(vI.c, UI({
            className: "recharts-line-dots",
            key: "dots"
          }, TI), yI)
        }
      }, {
        key: "renderCurveStatically",
        value: function(II, LI, eI, XI) {
          var aI = this.props,
            KI = aI.type,
            SI = aI.layout,
            fI = aI.connectNulls,
            GI = (aI.ref, mI(aI, dI)),
            uI = WI(WI(WI({}, (0, hI.e)(GI, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: LI ? "url(#clipPath-".concat(eI, ")") : null,
              points: II
            }, XI), {}, {
              type: KI,
              layout: SI,
              connectNulls: fI
            });
          return AI.createElement(TI.d, UI({}, uI, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(II, LI) {
          var eI = this,
            aI = this.props,
            KI = aI.points,
            SI = aI.strokeDasharray,
            fI = aI.isAnimationActive,
            GI = aI.animationBegin,
            uI = aI.animationDuration,
            yI = aI.animationEasing,
            TI = aI.animationId,
            HI = aI.animateNewValues,
            vI = aI.width,
            cI = aI.height,
            JI = this.state,
            hI = JI.prevPoints,
            pI = JI.totalLength;
          return AI.createElement(XI.c, {
            iy: GI,
            duration: uI,
            isActive: fI,
            easing: yI,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(TI),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(AI) {
            var XI = AI.t;
            if (hI) {
              var aI = hI.length / KI.length,
                fI = KI.map((function(II, LI) {
                  var eI = Math.floor(LI * aI);
                  if (hI[eI]) {
                    var AI = hI[eI],
                      KI = (0, BI.q)(AI.x, II.x),
                      SI = (0, BI.q)(AI.y, II.y);
                    return WI(WI({}, II), {}, {
                      x: KI(XI),
                      y: SI(XI)
                    })
                  }
                  if (HI) {
                    var fI = (0, BI.q)(2 * vI, II.x),
                      GI = (0, BI.q)(cI / 2, II.y);
                    return WI(WI({}, II), {}, {
                      x: fI(XI),
                      y: GI(XI)
                    })
                  }
                  return WI(WI({}, II), {}, {
                    x: II.x,
                    y: II.y
                  })
                }));
              return eI.renderCurveStatically(fI, II, LI)
            }
            var GI, uI = (0, BI.q)(0, pI)(XI);
            if (SI) {
              var yI = "".concat(SI).split(/[,\s]+/gim).map((function(II) {
                return parseFloat(II)
              }));
              GI = eI.getStrokeDasharray(uI, pI, yI)
            } else GI = eI.generateSimpleStrokeDasharray(pI, uI);
            return eI.renderCurveStatically(KI, II, LI, {
              strokeDasharray: GI
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(II, LI) {
          var eI = this.props,
            AI = eI.points,
            XI = eI.isAnimationActive,
            aI = this.state,
            KI = aI.prevPoints,
            SI = aI.totalLength;
          return XI && AI && AI.length && (!KI && SI > 0 || !uI()(KI, AI)) ? this.renderCurveWithAnimation(II, LI) : this.renderCurveStatically(AI, II, LI)
        }
      }, {
        key: "render",
        value: function() {
          var II, LI = this.props,
            eI = LI.hide,
            XI = LI.dot,
            aI = LI.points,
            KI = LI.className,
            SI = LI.xAxis,
            GI = LI.yAxis,
            uI = LI.top,
            TI = LI.left,
            HI = LI.width,
            JI = LI.height,
            BI = LI.isAnimationActive,
            pI = LI.id;
          if (eI || !aI || !aI.length) return null;
          var zI = this.state.isAnimationFinished,
            dI = 1 === aI.length,
            CI = (0, yI.c)("recharts-line", KI),
            wI = SI && SI.allowDataOverflow,
            mI = GI && GI.allowDataOverflow,
            UI = wI || mI,
            sI = fI()(pI) ? this.id : pI,
            WI = null !== (II = (0, hI.e)(XI, !1)) && void 0 !== II ? II : {
              r: 3,
              strokeWidth: 2
            },
            FI = WI.r,
            lI = void 0 === FI ? 3 : FI,
            nI = WI.strokeWidth,
            DI = void 0 === nI ? 2 : nI,
            OI = ((0, hI.u)(XI) ? XI : {}).clipDot,
            MI = void 0 === OI || OI,
            NI = 2 * lI + DI;
          return AI.createElement(vI.c, {
            className: CI
          }, wI || mI ? AI.createElement("defs", null, AI.createElement("clipPath", {
            id: "clipPath-".concat(sI)
          }, AI.createElement("rect", {
            x: wI ? TI : TI - HI / 2,
            y: mI ? uI : uI - JI / 2,
            width: wI ? HI : 2 * HI,
            height: mI ? JI : 2 * JI
          })), !MI && AI.createElement("clipPath", {
            id: "clipPath-dots-".concat(sI)
          }, AI.createElement("rect", {
            x: TI - NI / 2,
            y: uI - NI / 2,
            width: HI + NI,
            height: JI + NI
          }))) : null, !dI && this.renderCurve(UI, sI), this.renderErrorBar(UI, sI), (dI || XI) && this.renderDots(UI, MI, sI), (!BI || zI) && cI.c.renderCallByParent(this.props, aI))
        }
      }], SI = [{
        key: "getDerivedStateFromProps",
        value: function(II, LI) {
          return II.animationId !== LI.prevAnimationId ? {
            prevAnimationId: II.animationId,
            curPoints: II.points,
            prevPoints: LI.curPoints
          } : II.points !== LI.curPoints ? {
            curPoints: II.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(II, LI) {
          for (var eI = II.length % 2 !== 0 ? [].concat(FI(II), [0]) : II, AI = [], XI = 0; XI < LI; ++XI) AI = [].concat(FI(AI), FI(eI));
          return AI
        }
      }, {
        key: "renderDotItem",
        value: function(II, LI) {
          var eI;
          if (AI.isValidElement(II)) eI = AI.cloneElement(II, LI);
          else if (KI()(II)) eI = II(LI);
          else {
            var XI = LI.key,
              aI = mI(LI, CI),
              SI = (0, yI.c)("recharts-line-dot", "boolean" !== typeof II ? II.className : "");
            eI = AI.createElement(HI.d, UI({
              key: XI
            }, aI, {
              className: SI
            }))
          }
          return eI
        }
      }], aI && nI(eI.prototype, aI), SI && nI(eI, SI), Object.defineProperty(eI, "prototype", {
        writable: !1
      }), eI;
      var eI, aI, SI
    }(AI.PureComponent);
    ZI(QI, "displayName", "Line"), ZI(QI, "defaultProps", {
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
      isAnimationActive: !pI.b.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), ZI(QI, "getComposedData", (function(II) {
      var LI = II.props,
        eI = II.xAxis,
        AI = II.yAxis,
        XI = II.xAxisTicks,
        aI = II.yAxisTicks,
        KI = II.dataKey,
        SI = II.bandSize,
        GI = II.displayedData,
        uI = II.offset,
        yI = LI.layout;
      return WI({
        points: GI.map((function(II, LI) {
          var GI = (0, zI._)(II, KI);
          return "horizontal" === yI ? {
            x: (0, zI.B)({
              axis: eI,
              ticks: XI,
              bandSize: SI,
              entry: II,
              index: LI
            }),
            y: fI()(GI) ? null : AI.scale(GI),
            value: GI,
            payload: II
          } : {
            x: fI()(GI) ? null : eI.scale(GI),
            y: (0, zI.B)({
              axis: AI,
              ticks: aI,
              bandSize: SI,
              entry: II,
              index: LI
            }),
            value: GI,
            payload: II
          }
        })),
        layout: yI
      }, uI)
    }))
  },
  9168: (II, LI, eI) => {
    eI.d(LI, {
      e: () => DI
    });
    var AI = eI(73),
      XI = eI(8156),
      aI = eI.n(XI),
      KI = eI(9171),
      SI = eI.n(KI),
      fI = eI(7970),
      GI = eI(8811),
      uI = eI(9072),
      yI = eI(9086),
      TI = eI(8056),
      HI = eI(9091),
      vI = eI(8296),
      cI = eI(8299),
      JI = eI(9187);

    function BI(II) {
      return BI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, BI(II)
    }

    function hI(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, sI(AI.key), AI)
      }
    }

    function pI(II, LI, eI) {
      return LI = dI(LI),
        function(II, LI) {
          if (LI && ("object" === BI(LI) || "function" === typeof LI)) return LI;
          if (void 0 !== LI) throw new TypeError("Derived constructors may only return object or undefined");
          return function(II) {
            if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return II
          }(II)
        }(II, zI() ? Reflect.construct(LI, eI || [], dI(II).constructor) : LI.apply(II, eI))
    }

    function zI() {
      try {
        var II = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (II) {}
      return (zI = function() {
        return !!II
      })()
    }

    function dI(II) {
      return dI = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, dI(II)
    }

    function CI(II, LI) {
      return CI = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(II, LI) {
        return II.__proto__ = LI, II
      }, CI(II, LI)
    }

    function wI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function mI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? wI(Object(eI), !0).forEach((function(LI) {
          UI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : wI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function UI(II, LI, eI) {
      return (LI = sI(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function sI(II) {
      var LI = function(II, LI) {
        if ("object" != BI(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != BI(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == BI(LI) ? LI : LI + ""
    }

    function WI(II, LI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, LI) {
        var eI = null == II ? null : "undefined" != typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null != eI) {
          var AI, XI, aI, KI, SI = [],
            fI = !0,
            GI = !1;
          try {
            if (aI = (eI = eI.call(II)).next, 0 === LI) {
              if (Object(eI) !== eI) return;
              fI = !1
            } else
              for (; !(fI = (AI = aI.call(eI)).done) && (SI.push(AI.value), SI.length !== LI); fI = !0);
          } catch (II) {
            GI = !0, XI = II
          } finally {
            try {
              if (!fI && null != eI.return && (KI = eI.return(), Object(KI) !== KI)) return
            } finally {
              if (GI) throw XI
            }
          }
          return SI
        }
      }(II, LI) || function(II, LI) {
        if (!II) return;
        if ("string" === typeof II) return FI(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        "Object" === eI && II.constructor && (eI = II.constructor.name);
        if ("Map" === eI || "Set" === eI) return Array.from(II);
        if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return FI(II, LI)
      }(II, LI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function FI(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }

    function lI() {
      return lI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, lI.apply(this, arguments)
    }

    function nI(II) {
      var LI = II.x,
        eI = II.y,
        XI = II.segment,
        KI = II.xAxisId,
        BI = II.yAxisId,
        hI = II.shape,
        pI = II.className,
        zI = II.alwaysShow,
        dI = (0, JI.p)(),
        CI = (0, JI.x)(KI),
        wI = (0, JI.z)(BI),
        UI = (0, JI.t)();
      if (!dI || !UI) return null;
      (0, vI.e)(void 0 === zI, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var sI = function(II, LI, eI, AI, XI, aI, KI, fI, GI) {
        var uI = XI.x,
          TI = XI.y,
          HI = XI.width,
          vI = XI.height;
        if (eI) {
          var cI = GI.y,
            JI = II.y.apply(cI, {
              position: aI
            });
          if ((0, yI.d)(GI, "discard") && !II.y.isInRange(JI)) return null;
          var BI = [{
            x: uI + HI,
            y: JI
          }, {
            x: uI,
            y: JI
          }];
          return "left" === fI ? BI.reverse() : BI
        }
        if (LI) {
          var hI = GI.x,
            pI = II.x.apply(hI, {
              position: aI
            });
          if ((0, yI.d)(GI, "discard") && !II.x.isInRange(pI)) return null;
          var zI = [{
            x: pI,
            y: TI + vI
          }, {
            x: pI,
            y: TI
          }];
          return "top" === KI ? zI.reverse() : zI
        }
        if (AI) {
          var dI = GI.segment.map((function(LI) {
            return II.apply(LI, {
              position: aI
            })
          }));
          return (0, yI.d)(GI, "discard") && SI()(dI, (function(LI) {
            return !II.isInRange(LI)
          })) ? null : dI
        }
        return null
      }((0, HI.c)({
        x: CI.scale,
        y: wI.scale
      }), (0, TI.w)(LI), (0, TI.w)(eI), XI && 2 === XI.length, UI, II.position, CI.orientation, wI.orientation, II);
      if (!sI) return null;
      var FI = WI(sI, 2),
        nI = FI[0],
        DI = nI.x,
        OI = nI.y,
        MI = FI[1],
        NI = MI.x,
        ZI = MI.y,
        jI = mI(mI({
          clipPath: (0, yI.d)(II, "hidden") ? "url(#".concat(dI, ")") : void 0
        }, (0, cI.e)(II, !0)), {}, {
          x1: DI,
          y1: OI,
          x2: NI,
          y2: ZI
        });
      return AI.createElement(GI.c, {
        className: (0, fI.c)("recharts-reference-line", pI)
      }, function(II, LI) {
        return AI.isValidElement(II) ? AI.cloneElement(II, LI) : aI()(II) ? II(LI) : AI.createElement("line", lI({}, LI, {
          className: "recharts-reference-line-line"
        }))
      }(hI, jI), uI.b.renderCallByParent(II, (0, HI.g)({
        x1: DI,
        y1: OI,
        x2: NI,
        y2: ZI
      })))
    }
    var DI = function(II) {
      function LI() {
        return function(II, LI) {
          if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
        }(this, LI), pI(this, LI, arguments)
      }
      return function(II, LI) {
        if ("function" !== typeof LI && null !== LI) throw new TypeError("Super expression must either be null or a function");
        II.prototype = Object.create(LI && LI.prototype, {
          constructor: {
            value: II,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(II, "prototype", {
          writable: !1
        }), LI && CI(II, LI)
      }(LI, II), eI = LI, (XI = [{
        key: "render",
        value: function() {
          return AI.createElement(nI, this.props)
        }
      }]) && hI(eI.prototype, XI), aI && hI(eI, aI), Object.defineProperty(eI, "prototype", {
        writable: !1
      }), eI;
      var eI, XI, aI
    }(AI.Component);
    UI(DI, "displayName", "ReferenceLine"), UI(DI, "defaultProps", {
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
  9241: (II, LI, eI) => {
    eI.d(LI, {
      c: () => hI
    });
    var AI = eI(73),
      XI = eI(7970),
      aI = eI(9187),
      KI = eI(9250),
      SI = eI(8972);

    function fI(II) {
      return fI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, fI(II)
    }

    function GI(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, cI(AI.key), AI)
      }
    }

    function uI(II, LI, eI) {
      return LI = TI(LI),
        function(II, LI) {
          if (LI && ("object" === fI(LI) || "function" === typeof LI)) return LI;
          if (void 0 !== LI) throw new TypeError("Derived constructors may only return object or undefined");
          return function(II) {
            if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return II
          }(II)
        }(II, yI() ? Reflect.construct(LI, eI || [], TI(II).constructor) : LI.apply(II, eI))
    }

    function yI() {
      try {
        var II = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (II) {}
      return (yI = function() {
        return !!II
      })()
    }

    function TI(II) {
      return TI = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, TI(II)
    }

    function HI(II, LI) {
      return HI = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(II, LI) {
        return II.__proto__ = LI, II
      }, HI(II, LI)
    }

    function vI(II, LI, eI) {
      return (LI = cI(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function cI(II) {
      var LI = function(II, LI) {
        if ("object" != fI(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != fI(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == fI(LI) ? LI : LI + ""
    }

    function JI() {
      return JI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, JI.apply(this, arguments)
    }

    function BI(II) {
      var LI = II.xAxisId,
        eI = (0, aI.n)(),
        fI = (0, aI.j)(),
        GI = (0, aI.x)(LI);
      return null == GI ? null : AI.createElement(KI.c, JI({}, GI, {
        className: (0, XI.c)("recharts-".concat(GI.axisType, " ").concat(GI.axisType), GI.className),
        viewBox: {
          x: 0,
          y: 0,
          width: eI,
          height: fI
        },
        ticksGenerator: function(II) {
          return (0, SI.U)(II, !0)
        }
      }))
    }
    var hI = function(II) {
      function LI() {
        return function(II, LI) {
          if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
        }(this, LI), uI(this, LI, arguments)
      }
      return function(II, LI) {
        if ("function" !== typeof LI && null !== LI) throw new TypeError("Super expression must either be null or a function");
        II.prototype = Object.create(LI && LI.prototype, {
          constructor: {
            value: II,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(II, "prototype", {
          writable: !1
        }), LI && HI(II, LI)
      }(LI, II), eI = LI, (XI = [{
        key: "render",
        value: function() {
          return AI.createElement(BI, this.props)
        }
      }]) && GI(eI.prototype, XI), aI && GI(eI, aI), Object.defineProperty(eI, "prototype", {
        writable: !1
      }), eI;
      var eI, XI, aI
    }(AI.Component);
    vI(hI, "displayName", "XAxis"), vI(hI, "defaultProps", {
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
  9264: (II, LI, eI) => {
    eI.d(LI, {
      e: () => hI
    });
    var AI = eI(73),
      XI = eI(7970),
      aI = eI(9187),
      KI = eI(9250),
      SI = eI(8972);

    function fI(II) {
      return fI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, fI(II)
    }

    function GI(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, cI(AI.key), AI)
      }
    }

    function uI(II, LI, eI) {
      return LI = TI(LI),
        function(II, LI) {
          if (LI && ("object" === fI(LI) || "function" === typeof LI)) return LI;
          if (void 0 !== LI) throw new TypeError("Derived constructors may only return object or undefined");
          return function(II) {
            if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return II
          }(II)
        }(II, yI() ? Reflect.construct(LI, eI || [], TI(II).constructor) : LI.apply(II, eI))
    }

    function yI() {
      try {
        var II = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (II) {}
      return (yI = function() {
        return !!II
      })()
    }

    function TI(II) {
      return TI = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, TI(II)
    }

    function HI(II, LI) {
      return HI = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(II, LI) {
        return II.__proto__ = LI, II
      }, HI(II, LI)
    }

    function vI(II, LI, eI) {
      return (LI = cI(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function cI(II) {
      var LI = function(II, LI) {
        if ("object" != fI(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != fI(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == fI(LI) ? LI : LI + ""
    }

    function JI() {
      return JI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, JI.apply(this, arguments)
    }
    var BI = function(II) {
        var LI = II.yAxisId,
          eI = (0, aI.n)(),
          fI = (0, aI.j)(),
          GI = (0, aI.z)(LI);
        return null == GI ? null : AI.createElement(KI.c, JI({}, GI, {
          className: (0, XI.c)("recharts-".concat(GI.axisType, " ").concat(GI.axisType), GI.className),
          viewBox: {
            x: 0,
            y: 0,
            width: eI,
            height: fI
          },
          ticksGenerator: function(II) {
            return (0, SI.U)(II, !0)
          }
        }))
      },
      hI = function(II) {
        function LI() {
          return function(II, LI) {
            if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
          }(this, LI), uI(this, LI, arguments)
        }
        return function(II, LI) {
          if ("function" !== typeof LI && null !== LI) throw new TypeError("Super expression must either be null or a function");
          II.prototype = Object.create(LI && LI.prototype, {
            constructor: {
              value: II,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(II, "prototype", {
            writable: !1
          }), LI && HI(II, LI)
        }(LI, II), eI = LI, (XI = [{
          key: "render",
          value: function() {
            return AI.createElement(BI, this.props)
          }
        }]) && GI(eI.prototype, XI), aI && GI(eI, aI), Object.defineProperty(eI, "prototype", {
          writable: !1
        }), eI;
        var eI, XI, aI
      }(AI.Component);
    vI(hI, "displayName", "YAxis"), vI(hI, "defaultProps", {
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
  9255: (II, LI, eI) => {
    eI.d(LI, {
      d: () => cI
    });
    var AI = eI(8156),
      XI = eI.n(AI),
      aI = eI(8056),
      KI = eI(8963),
      SI = eI(8818),
      fI = eI(9091);

    function GI(II, LI, eI) {
      if (LI < 1) return [];
      if (1 === LI && void 0 === eI) return II;
      for (var AI = [], XI = 0; XI < II.length; XI += LI) {
        if (void 0 !== eI && !0 !== eI(II[XI])) return;
        AI.push(II[XI])
      }
      return AI
    }

    function uI(II, LI, eI, AI, XI) {
      if (II * LI < II * AI || II * LI > II * XI) return !1;
      var aI = eI();
      return II * (LI - II * aI / 2 - AI) >= 0 && II * (LI + II * aI / 2 - XI) <= 0
    }

    function yI(II) {
      return yI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, yI(II)
    }

    function TI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function HI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? TI(Object(eI), !0).forEach((function(LI) {
          vI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : TI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function vI(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != yI(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != yI(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == yI(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function cI(II, LI, eI) {
      var AI = II.gy,
        yI = II.ticks,
        TI = II.viewBox,
        vI = II.minTickGap,
        cI = II.orientation,
        JI = II.interval,
        BI = II.tickFormatter,
        hI = II.unit,
        pI = II.angle;
      if (!yI || !yI.length || !AI) return [];
      if ((0, aI.y)(JI) || SI.b.isSsr) return function(II, LI) {
        return GI(II, LI + 1)
      }(yI, "number" === typeof JI && (0, aI.y)(JI) ? JI : 0);
      var zI = [],
        dI = "top" === cI || "bottom" === cI ? "width" : "height",
        CI = hI && "width" === dI ? (0, KI.h)(hI, {
          fontSize: LI,
          letterSpacing: eI
        }) : {
          width: 0,
          height: 0
        },
        wI = function(II, AI) {
          var aI = XI()(BI) ? BI(II.value, AI) : II.value;
          return "width" === dI ? function(II, LI, eI) {
            var AI = {
              width: II.width + LI.width,
              height: II.height + LI.height
            };
            return (0, fI.e)(AI, eI)
          }((0, KI.h)(aI, {
            fontSize: LI,
            letterSpacing: eI
          }), CI, pI) : (0, KI.h)(aI, {
            fontSize: LI,
            letterSpacing: eI
          })[dI]
        },
        mI = yI.length >= 2 ? (0, aI.D)(yI[1].coordinate - yI[0].coordinate) : 1,
        UI = function(II, LI, eI) {
          var AI = "width" === eI,
            XI = II.x,
            aI = II.y,
            KI = II.width,
            SI = II.height;
          return 1 === LI ? {
            start: AI ? XI : aI,
            end: AI ? XI + KI : aI + SI
          } : {
            start: AI ? XI + KI : aI + SI,
            end: AI ? XI : aI
          }
        }(TI, mI, dI);
      return "equidistantPreserveStart" === JI ? function(II, LI, eI, AI, XI) {
        for (var aI, KI = (AI || []).slice(), SI = LI.start, fI = LI.end, yI = 0, TI = 1, HI = SI, vI = function() {
            var LI = null === AI || void 0 === AI ? void 0 : AI[yI];
            if (void 0 === LI) return {
              v: GI(AI, TI)
            };
            var aI, KI = yI,
              vI = function() {
                return void 0 === aI && (aI = eI(LI, KI)), aI
              },
              cI = LI.coordinate,
              JI = 0 === yI || uI(II, cI, vI, HI, fI);
            JI || (yI = 0, HI = SI, TI += 1), JI && (HI = cI + II * (vI() / 2 + XI), yI += TI)
          }; TI <= KI.length;)
          if (aI = vI()) return aI.v;
        return []
      }(mI, UI, wI, yI, vI) : (zI = "preserveStart" === JI || "preserveStartEnd" === JI ? function(II, LI, eI, AI, XI, aI) {
        var KI = (AI || []).slice(),
          SI = KI.length,
          fI = LI.start,
          GI = LI.end;
        if (aI) {
          var yI = AI[SI - 1],
            TI = eI(yI, SI - 1),
            vI = II * (yI.coordinate + II * TI / 2 - GI);
          KI[SI - 1] = yI = HI(HI({}, yI), {}, {
            tickCoord: vI > 0 ? yI.coordinate - vI * II : yI.coordinate
          }), uI(II, yI.tickCoord, (function() {
            return TI
          }), fI, GI) && (GI = yI.tickCoord - II * (TI / 2 + XI), KI[SI - 1] = HI(HI({}, yI), {}, {
            isShow: !0
          }))
        }
        for (var cI = aI ? SI - 1 : SI, JI = function(LI) {
            var AI, aI = KI[LI],
              SI = function() {
                return void 0 === AI && (AI = eI(aI, LI)), AI
              };
            if (0 === LI) {
              var yI = II * (aI.coordinate - II * SI() / 2 - fI);
              KI[LI] = aI = HI(HI({}, aI), {}, {
                tickCoord: yI < 0 ? aI.coordinate - yI * II : aI.coordinate
              })
            } else KI[LI] = aI = HI(HI({}, aI), {}, {
              tickCoord: aI.coordinate
            });
            uI(II, aI.tickCoord, SI, fI, GI) && (fI = aI.tickCoord + II * (SI() / 2 + XI), KI[LI] = HI(HI({}, aI), {}, {
              isShow: !0
            }))
          }, BI = 0; BI < cI; BI++) JI(BI);
        return KI
      }(mI, UI, wI, yI, vI, "preserveStartEnd" === JI) : function(II, LI, eI, AI, XI) {
        for (var aI = (AI || []).slice(), KI = aI.length, SI = LI.start, fI = LI.end, GI = function(LI) {
            var AI, GI = aI[LI],
              yI = function() {
                return void 0 === AI && (AI = eI(GI, LI)), AI
              };
            if (LI === KI - 1) {
              var TI = II * (GI.coordinate + II * yI() / 2 - fI);
              aI[LI] = GI = HI(HI({}, GI), {}, {
                tickCoord: TI > 0 ? GI.coordinate - TI * II : GI.coordinate
              })
            } else aI[LI] = GI = HI(HI({}, GI), {}, {
              tickCoord: GI.coordinate
            });
            uI(II, GI.tickCoord, yI, SI, fI) && (fI = GI.tickCoord - II * (yI() / 2 + XI), aI[LI] = HI(HI({}, GI), {}, {
              isShow: !0
            }))
          }, yI = KI - 1; yI >= 0; yI--) GI(yI);
        return aI
      }(mI, UI, wI, yI, vI), zI.filter((function(II) {
        return II.isShow
      })))
    }
  },
  9280: (II, LI, eI) => {
    eI.d(LI, {
      d: () => fI
    });
    var AI = eI(8340),
      XI = eI(9127),
      aI = eI(9241),
      KI = eI(9264),
      SI = eI(9091),
      fI = (0, AI.e)({
        chartName: "BarChart",
        GraphicalChild: XI.c,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: aI.c
        }, {
          axisType: "yAxis",
          AxisComp: KI.e
        }],
        formatAxisMap: SI.d
      })
  },
  8333: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XL
    });
    var AI = eI(8340),
      XI = eI(9223),
      aI = eI(9127),
      KI = eI(9232),
      SI = eI(73),
      fI = eI(8951),
      GI = eI(8293),
      uI = eI.n(GI),
      yI = eI(9039),
      TI = eI.n(yI),
      HI = eI(8156),
      vI = eI.n(HI),
      cI = eI(7970),
      JI = eI(8811),
      BI = eI(9139),
      hI = eI(8299),
      pI = eI(8818);

    function zI(II) {
      return zI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, zI(II)
    }

    function dI(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, WI(AI.key), AI)
      }
    }

    function CI(II, LI, eI) {
      return LI = mI(LI),
        function(II, LI) {
          if (LI && ("object" === zI(LI) || "function" === typeof LI)) return LI;
          if (void 0 !== LI) throw new TypeError("Derived constructors may only return object or undefined");
          return function(II) {
            if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return II
          }(II)
        }(II, wI() ? Reflect.construct(LI, eI || [], mI(II).constructor) : LI.apply(II, eI))
    }

    function wI() {
      try {
        var II = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (II) {}
      return (wI = function() {
        return !!II
      })()
    }

    function mI(II) {
      return mI = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, mI(II)
    }

    function UI(II, LI) {
      return UI = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(II, LI) {
        return II.__proto__ = LI, II
      }, UI(II, LI)
    }

    function sI(II, LI, eI) {
      return (LI = WI(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function WI(II) {
      var LI = function(II, LI) {
        if ("object" != zI(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != zI(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == zI(LI) ? LI : LI + ""
    }
    var FI = function(II) {
      function LI() {
        return function(II, LI) {
          if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
        }(this, LI), CI(this, LI, arguments)
      }
      return function(II, LI) {
        if ("function" !== typeof LI && null !== LI) throw new TypeError("Super expression must either be null or a function");
        II.prototype = Object.create(LI && LI.prototype, {
          constructor: {
            value: II,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(II, "prototype", {
          writable: !1
        }), LI && UI(II, LI)
      }(LI, II), eI = LI, (AI = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && dI(eI.prototype, AI), XI && dI(eI, XI), Object.defineProperty(eI, "prototype", {
        writable: !1
      }), eI;
      var eI, AI, XI
    }(SI.Component);
    sI(FI, "displayName", "ZAxis"), sI(FI, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var lI = eI(9219),
      nI = eI(9053),
      DI = eI(9133),
      OI = eI(8056),
      MI = eI(8972),
      NI = eI(8326),
      ZI = eI(8879),
      jI = eI(9148),
      QI = ["option", "isActive"];

    function iI() {
      return iI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, iI.apply(this, arguments)
    }

    function VI(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if (Object.prototype.hasOwnProperty.call(II, AI)) {
            if (LI.indexOf(AI) >= 0) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }

    function EI(II) {
      var LI = II.option,
        eI = II.isActive,
        AI = VI(II, QI);
      return "string" === typeof LI ? SI.createElement(jI.d, iI({
        option: SI.createElement(ZI.d, iI({
          type: LI
        }, AI)),
        isActive: eI,
        shapeType: "symbols"
      }, AI)) : SI.createElement(jI.d, iI({
        option: LI,
        isActive: eI,
        shapeType: "symbols"
      }, AI))
    }

    function xI(II) {
      return xI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, xI(II)
    }

    function YI() {
      return YI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, YI.apply(this, arguments)
    }

    function rI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function RI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? rI(Object(eI), !0).forEach((function(LI) {
          kI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : rI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function qI(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, oI(AI.key), AI)
      }
    }

    function tI(II, LI, eI) {
      return LI = PI(LI),
        function(II, LI) {
          if (LI && ("object" === xI(LI) || "function" === typeof LI)) return LI;
          if (void 0 !== LI) throw new TypeError("Derived constructors may only return object or undefined");
          return function(II) {
            if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return II
          }(II)
        }(II, gI() ? Reflect.construct(LI, eI || [], PI(II).constructor) : LI.apply(II, eI))
    }

    function gI() {
      try {
        var II = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (II) {}
      return (gI = function() {
        return !!II
      })()
    }

    function PI(II) {
      return PI = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, PI(II)
    }

    function bI(II, LI) {
      return bI = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(II, LI) {
        return II.__proto__ = LI, II
      }, bI(II, LI)
    }

    function kI(II, LI, eI) {
      return (LI = oI(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function oI(II) {
      var LI = function(II, LI) {
        if ("object" != xI(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != xI(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == xI(LI) ? LI : LI + ""
    }
    var IL = function(II) {
      function LI() {
        var II;
        ! function(II, LI) {
          if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
        }(this, LI);
        for (var eI = arguments.length, AI = new Array(eI), XI = 0; XI < eI; XI++) AI[XI] = arguments[XI];
        return kI(II = tI(this, LI, [].concat(AI)), "state", {
          isAnimationFinished: !1
        }), kI(II, "handleAnimationEnd", (function() {
          II.setState({
            isAnimationFinished: !0
          })
        })), kI(II, "handleAnimationStart", (function() {
          II.setState({
            isAnimationFinished: !1
          })
        })), kI(II, "id", (0, OI.H)("recharts-scatter-")), II
      }
      return function(II, LI) {
        if ("function" !== typeof LI && null !== LI) throw new TypeError("Super expression must either be null or a function");
        II.prototype = Object.create(LI && LI.prototype, {
          constructor: {
            value: II,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(II, "prototype", {
          writable: !1
        }), LI && bI(II, LI)
      }(LI, II), eI = LI, AI = [{
        key: "renderSymbolsStatically",
        value: function(II) {
          var LI = this,
            eI = this.props,
            AI = eI.shape,
            XI = eI.activeShape,
            aI = eI.activeIndex,
            KI = (0, hI.e)(this.props, !1);
          return II.map((function(II, eI) {
            var fI = aI === eI,
              GI = fI ? XI : AI,
              uI = RI(RI({}, KI), II);
            return SI.createElement(JI.c, YI({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === II || void 0 === II ? void 0 : II.cx, "-").concat(null === II || void 0 === II ? void 0 : II.cy, "-").concat(null === II || void 0 === II ? void 0 : II.size, "-").concat(eI)
            }, (0, NI.q)(LI.props, II, eI), {
              role: "img"
            }), SI.createElement(EI, YI({
              option: GI,
              isActive: fI,
              key: "symbol-".concat(eI)
            }, uI)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var II = this,
            LI = this.props,
            eI = LI.points,
            AI = LI.isAnimationActive,
            XI = LI.animationBegin,
            aI = LI.animationDuration,
            KI = LI.animationEasing,
            GI = LI.animationId,
            uI = this.state.prevPoints;
          return SI.createElement(fI.c, {
            iy: XI,
            duration: aI,
            isActive: AI,
            easing: KI,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(GI),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(LI) {
            var AI = LI.t,
              XI = eI.map((function(II, LI) {
                var eI = uI && uI[LI];
                if (eI) {
                  var XI = (0, OI.q)(eI.cx, II.cx),
                    aI = (0, OI.q)(eI.cy, II.cy),
                    KI = (0, OI.q)(eI.size, II.size);
                  return RI(RI({}, II), {}, {
                    cx: XI(AI),
                    cy: aI(AI),
                    size: KI(AI)
                  })
                }
                var SI = (0, OI.q)(0, II.size);
                return RI(RI({}, II), {}, {
                  size: SI(AI)
                })
              }));
            return SI.createElement(JI.c, null, II.renderSymbolsStatically(XI))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var II = this.props,
            LI = II.points,
            eI = II.isAnimationActive,
            AI = this.state.prevPoints;
          return !(eI && LI && LI.length) || AI && TI()(AI, LI) ? this.renderSymbolsStatically(LI) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var II = this.props,
            LI = II.points,
            eI = II.xAxis,
            AI = II.yAxis,
            XI = II.children,
            aI = (0, hI.i)(XI, nI.c);
          return aI ? aI.map((function(II, XI) {
            var aI = II.props,
              KI = aI.direction,
              fI = aI.dataKey;
            return SI.cloneElement(II, {
              key: "".concat(KI, "-").concat(fI, "-").concat(LI[XI]),
              data: LI,
              xAxis: eI,
              yAxis: AI,
              layout: "x" === KI ? "vertical" : "horizontal",
              dataPointFormatter: function(II, LI) {
                return {
                  x: II.cx,
                  y: II.cy,
                  value: "x" === KI ? +II.node.x : +II.node.y,
                  errorVal: (0, MI._)(II, LI)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var II, LI, eI = this.props,
            AI = eI.points,
            XI = eI.line,
            aI = eI.lineType,
            KI = eI.lineJointType,
            fI = (0, hI.e)(this.props, !1),
            GI = (0, hI.e)(XI, !1);
          if ("joint" === aI) II = AI.map((function(II) {
            return {
              x: II.cx,
              y: II.cy
            }
          }));
          else if ("fitting" === aI) {
            var uI = (0, OI.h)(AI),
              yI = uI.xmin,
              TI = uI.xmax,
              HI = uI.a,
              cI = uI.b,
              BI = function(II) {
                return HI * II + cI
              };
            II = [{
              x: yI,
              y: BI(yI)
            }, {
              x: TI,
              y: BI(TI)
            }]
          }
          var pI = RI(RI(RI({}, fI), {}, {
            fill: "none",
            stroke: fI && fI.fill
          }, GI), {}, {
            points: II
          });
          return LI = SI.isValidElement(XI) ? SI.cloneElement(XI, pI) : vI()(XI) ? XI(pI) : SI.createElement(lI.d, YI({}, pI, {
            type: KI
          })), SI.createElement(JI.c, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, LI)
        }
      }, {
        key: "render",
        value: function() {
          var II = this.props,
            LI = II.hide,
            eI = II.points,
            AI = II.line,
            XI = II.className,
            aI = II.xAxis,
            KI = II.yAxis,
            fI = II.left,
            GI = II.top,
            yI = II.width,
            TI = II.height,
            HI = II.id,
            vI = II.isAnimationActive;
          if (LI || !eI || !eI.length) return null;
          var hI = this.state.isAnimationFinished,
            pI = (0, cI.c)("recharts-scatter", XI),
            zI = aI && aI.allowDataOverflow,
            dI = KI && KI.allowDataOverflow,
            CI = zI || dI,
            wI = uI()(HI) ? this.id : HI;
          return SI.createElement(JI.c, {
            className: pI,
            clipPath: CI ? "url(#clipPath-".concat(wI, ")") : null
          }, zI || dI ? SI.createElement("defs", null, SI.createElement("clipPath", {
            id: "clipPath-".concat(wI)
          }, SI.createElement("rect", {
            x: zI ? fI : fI - yI / 2,
            y: dI ? GI : GI - TI / 2,
            width: zI ? yI : 2 * yI,
            height: dI ? TI : 2 * TI
          }))) : null, AI && this.renderLine(), this.renderErrorBar(), SI.createElement(JI.c, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!vI || hI) && BI.c.renderCallByParent(this.props, eI))
        }
      }], XI = [{
        key: "getDerivedStateFromProps",
        value: function(II, LI) {
          return II.animationId !== LI.prevAnimationId ? {
            prevAnimationId: II.animationId,
            curPoints: II.points,
            prevPoints: LI.curPoints
          } : II.points !== LI.curPoints ? {
            curPoints: II.points
          } : null
        }
      }], AI && qI(eI.prototype, AI), XI && qI(eI, XI), Object.defineProperty(eI, "prototype", {
        writable: !1
      }), eI;
      var eI, AI, XI
    }(SI.PureComponent);
    kI(IL, "displayName", "Scatter"), kI(IL, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !pI.b.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), kI(IL, "getComposedData", (function(II) {
      var LI = II.xAxis,
        eI = II.yAxis,
        AI = II.zAxis,
        XI = II.item,
        aI = II.displayedData,
        KI = II.xAxisTicks,
        SI = II.yAxisTicks,
        fI = II.offset,
        GI = XI.props.tooltipType,
        yI = (0, hI.i)(XI.props.children, DI.e),
        TI = uI()(LI.dataKey) ? XI.props.dataKey : LI.dataKey,
        HI = uI()(eI.dataKey) ? XI.props.dataKey : eI.dataKey,
        vI = AI && AI.dataKey,
        cI = AI ? AI.range : FI.defaultProps.range,
        JI = cI && cI[0],
        BI = LI.scale.bandwidth ? LI.scale.bandwidth() : 0,
        pI = eI.scale.bandwidth ? eI.scale.bandwidth() : 0,
        zI = aI.map((function(II, aI) {
          var fI = (0, MI._)(II, TI),
            cI = (0, MI._)(II, HI),
            hI = !uI()(vI) && (0, MI._)(II, vI) || "-",
            zI = [{
              name: uI()(LI.dataKey) ? XI.props.name : LI.name || LI.dataKey,
              unit: LI.unit || "",
              value: fI,
              payload: II,
              dataKey: TI,
              type: GI
            }, {
              name: uI()(eI.dataKey) ? XI.props.name : eI.name || eI.dataKey,
              unit: eI.unit || "",
              value: cI,
              payload: II,
              dataKey: HI,
              type: GI
            }];
          "-" !== hI && zI.push({
            name: AI.name || AI.dataKey,
            unit: AI.unit || "",
            value: hI,
            payload: II,
            dataKey: vI,
            type: GI
          });
          var dI = (0, MI.B)({
              axis: LI,
              ticks: KI,
              bandSize: BI,
              entry: II,
              index: aI,
              dataKey: TI
            }),
            CI = (0, MI.B)({
              axis: eI,
              ticks: SI,
              bandSize: pI,
              entry: II,
              index: aI,
              dataKey: HI
            }),
            wI = "-" !== hI ? AI.scale(hI) : JI,
            mI = Math.sqrt(Math.max(wI, 0) / Math.PI);
          return RI(RI({}, II), {}, {
            cx: dI,
            cy: CI,
            x: dI - mI,
            y: CI - mI,
            xAxis: LI,
            yAxis: eI,
            zAxis: AI,
            width: 2 * mI,
            height: 2 * mI,
            size: wI,
            node: {
              x: fI,
              y: cI,
              z: hI
            },
            tooltipPayload: zI,
            tooltipPosition: {
              x: dI,
              y: CI
            },
            payload: II
          }, yI && yI[aI] && yI[aI].props)
        }));
      return RI({
        points: zI
      }, fI)
    }));
    var LL = eI(9241),
      eL = eI(9264),
      AL = eI(9091),
      XL = (0, AI.e)({
        chartName: "ComposedChart",
        GraphicalChild: [KI.e, XI.b, aI.c, IL],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: LL.c
        }, {
          axisType: "yAxis",
          AxisComp: eL.e
        }, {
          axisType: "zAxis",
          AxisComp: FI
        }],
        formatAxisMap: AL.d
      })
  },
  8340: (II, LI, eI) => {
    eI.d(LI, {
      e: () => ie
    });
    var AI = eI(73),
      XI = eI(8293),
      aI = eI.n(XI),
      KI = eI(8156),
      SI = eI.n(KI),
      fI = eI(8349),
      GI = eI.n(fI),
      uI = eI(8084),
      yI = eI.n(uI),
      TI = eI(8392),
      HI = eI.n(TI),
      vI = eI(7975),
      cI = eI.n(vI),
      JI = eI(7970),
      BI = eI(8797),
      hI = eI(8803),
      pI = eI(8811),
      zI = eI(8814),
      dI = eI(8876),
      CI = eI(8945),
      wI = eI(8949),
      mI = eI(8299),
      UI = eI(8975),
      sI = eI(8957),
      WI = eI(8972),
      FI = eI(8056);

    function lI(II) {
      return lI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, lI(II)
    }

    function nI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function DI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? nI(Object(eI), !0).forEach((function(LI) {
          OI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : nI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function OI(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != lI(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != lI(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == lI(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }
    var MI = ["Webkit", "Moz", "O", "ms"];

    function NI(II) {
      return NI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, NI(II)
    }

    function ZI() {
      return ZI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, ZI.apply(this, arguments)
    }

    function jI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function QI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? jI(Object(eI), !0).forEach((function(LI) {
          rI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : jI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function iI(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, RI(AI.key), AI)
      }
    }

    function VI(II, LI, eI) {
      return LI = xI(LI),
        function(II, LI) {
          if (LI && ("object" === NI(LI) || "function" === typeof LI)) return LI;
          if (void 0 !== LI) throw new TypeError("Derived constructors may only return object or undefined");
          return function(II) {
            if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return II
          }(II)
        }(II, EI() ? Reflect.construct(LI, eI || [], xI(II).constructor) : LI.apply(II, eI))
    }

    function EI() {
      try {
        var II = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (II) {}
      return (EI = function() {
        return !!II
      })()
    }

    function xI(II) {
      return xI = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, xI(II)
    }

    function YI(II, LI) {
      return YI = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(II, LI) {
        return II.__proto__ = LI, II
      }, YI(II, LI)
    }

    function rI(II, LI, eI) {
      return (LI = RI(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function RI(II) {
      var LI = function(II, LI) {
        if ("object" != NI(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != NI(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == NI(LI) ? LI : LI + ""
    }
    var qI = function(II) {
        return II.changedTouches && !!II.changedTouches.length
      },
      tI = function(II) {
        function LI(II) {
          var eI;
          return function(II, LI) {
            if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
          }(this, LI), rI(eI = VI(this, LI, [II]), "handleDrag", (function(II) {
            eI.leaveTimer && (clearTimeout(eI.leaveTimer), eI.leaveTimer = null), eI.state.isTravellerMoving ? eI.handleTravellerMove(II) : eI.state.isSlideMoving && eI.handleSlideDrag(II)
          })), rI(eI, "handleTouchMove", (function(II) {
            null != II.changedTouches && II.changedTouches.length > 0 && eI.handleDrag(II.changedTouches[0])
          })), rI(eI, "handleDragEnd", (function() {
            eI.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var II = eI.props,
                LI = II.endIndex,
                AI = II.onDragEnd,
                XI = II.startIndex;
              null === AI || void 0 === AI || AI({
                endIndex: LI,
                startIndex: XI
              })
            })), eI.detachDragEndListener()
          })), rI(eI, "handleLeaveWrapper", (function() {
            (eI.state.isTravellerMoving || eI.state.isSlideMoving) && (eI.leaveTimer = window.setTimeout(eI.handleDragEnd, eI.props.leaveTimeOut))
          })), rI(eI, "handleEnterSlideOrTraveller", (function() {
            eI.setState({
              isTextActive: !0
            })
          })), rI(eI, "handleLeaveSlideOrTraveller", (function() {
            eI.setState({
              isTextActive: !1
            })
          })), rI(eI, "handleSlideDragStart", (function(II) {
            var LI = qI(II) ? II.changedTouches[0] : II;
            eI.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: LI.pageX
            }), eI.attachDragEndListener()
          })), eI.travellerDragStartHandlers = {
            startX: eI.handleTravellerDragStart.bind(eI, "startX"),
            endX: eI.handleTravellerDragStart.bind(eI, "endX")
          }, eI.state = {}, eI
        }
        return function(II, LI) {
          if ("function" !== typeof LI && null !== LI) throw new TypeError("Super expression must either be null or a function");
          II.prototype = Object.create(LI && LI.prototype, {
            constructor: {
              value: II,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(II, "prototype", {
            writable: !1
          }), LI && YI(II, LI)
        }(LI, II), eI = LI, XI = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(II) {
            var eI = II.startX,
              AI = II.endX,
              XI = this.state.scaleValues,
              aI = this.props,
              KI = aI.gap,
              SI = aI.data.length - 1,
              fI = Math.min(eI, AI),
              GI = Math.max(eI, AI),
              uI = LI.getIndexInRange(XI, fI),
              yI = LI.getIndexInRange(XI, GI);
            return {
              startIndex: uI - uI % KI,
              endIndex: yI === SI ? SI : yI - yI % KI
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(II) {
            var LI = this.props,
              eI = LI.data,
              AI = LI.tickFormatter,
              XI = LI.dataKey,
              aI = (0, WI._)(eI[II], XI, II);
            return SI()(AI) ? AI(aI, II) : aI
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
          value: function(II) {
            var LI = this.state,
              eI = LI.slideMoveStartX,
              AI = LI.startX,
              XI = LI.endX,
              aI = this.props,
              KI = aI.x,
              SI = aI.width,
              fI = aI.travellerWidth,
              GI = aI.startIndex,
              uI = aI.endIndex,
              yI = aI.onChange,
              TI = II.pageX - eI;
            TI > 0 ? TI = Math.min(TI, KI + SI - fI - XI, KI + SI - fI - AI) : TI < 0 && (TI = Math.max(TI, KI - AI, KI - XI));
            var HI = this.getIndex({
              startX: AI + TI,
              endX: XI + TI
            });
            HI.startIndex === GI && HI.endIndex === uI || !yI || yI(HI), this.setState({
              startX: AI + TI,
              endX: XI + TI,
              slideMoveStartX: II.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(II, LI) {
            var eI = qI(LI) ? LI.changedTouches[0] : LI;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: II,
              brushMoveStartX: eI.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(II) {
            var LI = this.state,
              eI = LI.brushMoveStartX,
              AI = LI.movingTravellerId,
              XI = LI.endX,
              aI = LI.startX,
              KI = this.state[AI],
              SI = this.props,
              fI = SI.x,
              GI = SI.width,
              uI = SI.travellerWidth,
              yI = SI.onChange,
              TI = SI.gap,
              HI = SI.data,
              vI = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              cI = II.pageX - eI;
            cI > 0 ? cI = Math.min(cI, fI + GI - uI - KI) : cI < 0 && (cI = Math.max(cI, fI - KI)), vI[AI] = KI + cI;
            var JI = this.getIndex(vI),
              BI = JI.startIndex,
              hI = JI.endIndex;
            this.setState(rI(rI({}, AI, KI + cI), "brushMoveStartX", II.pageX), (function() {
              yI && function() {
                var II = HI.length - 1;
                return "startX" === AI && (XI > aI ? BI % TI === 0 : hI % TI === 0) || XI < aI && hI === II || "endX" === AI && (XI > aI ? hI % TI === 0 : BI % TI === 0) || XI > aI && hI === II
              }() && yI(JI)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(II, LI) {
            var eI = this,
              AI = this.state,
              XI = AI.scaleValues,
              aI = AI.startX,
              KI = AI.endX,
              SI = this.state[LI],
              fI = XI.indexOf(SI);
            if (-1 !== fI) {
              var GI = fI + II;
              if (!(-1 === GI || GI >= XI.length)) {
                var uI = XI[GI];
                "startX" === LI && uI >= KI || "endX" === LI && uI <= aI || this.setState(rI({}, LI, uI), (function() {
                  eI.props.onChange(eI.getIndex({
                    startX: eI.state.startX,
                    endX: eI.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var II = this.props,
              LI = II.x,
              eI = II.y,
              XI = II.width,
              aI = II.height,
              KI = II.fill,
              SI = II.stroke;
            return AI.createElement("rect", {
              stroke: SI,
              fill: KI,
              x: LI,
              y: eI,
              width: XI,
              height: aI
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var II = this.props,
              LI = II.x,
              eI = II.y,
              XI = II.width,
              aI = II.height,
              KI = II.data,
              SI = II.children,
              fI = II.padding,
              GI = AI.Children.only(SI);
            return GI ? AI.cloneElement(GI, {
              x: LI,
              y: eI,
              width: XI,
              height: aI,
              margin: fI,
              compact: !0,
              data: KI
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(II, eI) {
            var XI, aI, KI = this,
              SI = this.props,
              fI = SI.y,
              GI = SI.travellerWidth,
              uI = SI.height,
              yI = SI.traveller,
              TI = SI.ariaLabel,
              HI = SI.data,
              vI = SI.startIndex,
              cI = SI.endIndex,
              JI = Math.max(II, this.props.x),
              BI = QI(QI({}, (0, mI.e)(this.props, !1)), {}, {
                x: JI,
                y: fI,
                width: GI,
                height: uI
              }),
              hI = TI || "Min value: ".concat(null === (XI = HI[vI]) || void 0 === XI ? void 0 : XI.name, ", Max value: ").concat(null === (aI = HI[cI]) || void 0 === aI ? void 0 : aI.name);
            return AI.createElement(pI.c, {
              tabIndex: 0,
              role: "slider",
              "aria-label": hI,
              "aria-valuenow": II,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[eI],
              onTouchStart: this.travellerDragStartHandlers[eI],
              onKeyDown: function(II) {
                ["ArrowLeft", "ArrowRight"].includes(II.key) && (II.preventDefault(), II.stopPropagation(), KI.handleTravellerMoveKeyboard("ArrowRight" === II.key ? 1 : -1, eI))
              },
              onFocus: function() {
                KI.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                KI.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, LI.renderTraveller(yI, BI))
          }
        }, {
          key: "renderSlide",
          value: function(II, LI) {
            var eI = this.props,
              XI = eI.y,
              aI = eI.height,
              KI = eI.stroke,
              SI = eI.travellerWidth,
              fI = Math.min(II, LI) + SI,
              GI = Math.max(Math.abs(LI - II) - SI, 0);
            return AI.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: KI,
              fillOpacity: .2,
              x: fI,
              y: XI,
              width: GI,
              height: aI
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var II = this.props,
              LI = II.startIndex,
              eI = II.endIndex,
              XI = II.y,
              aI = II.height,
              KI = II.travellerWidth,
              SI = II.stroke,
              fI = this.state,
              GI = fI.startX,
              uI = fI.endX,
              yI = {
                pointerEvents: "none",
                fill: SI
              };
            return AI.createElement(pI.c, {
              className: "recharts-brush-texts"
            }, AI.createElement(sI.d, ZI({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(GI, uI) - 5,
              y: XI + aI / 2
            }, yI), this.getTextOfTick(LI)), AI.createElement(sI.d, ZI({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(GI, uI) + KI + 5,
              y: XI + aI / 2
            }, yI), this.getTextOfTick(eI)))
          }
        }, {
          key: "render",
          value: function() {
            var II = this.props,
              LI = II.data,
              eI = II.className,
              XI = II.children,
              aI = II.x,
              KI = II.y,
              SI = II.width,
              fI = II.height,
              GI = II.alwaysShowText,
              uI = this.state,
              yI = uI.startX,
              TI = uI.endX,
              HI = uI.isTextActive,
              vI = uI.isSlideMoving,
              cI = uI.isTravellerMoving,
              BI = uI.isTravellerFocused;
            if (!LI || !LI.length || !(0, FI.y)(aI) || !(0, FI.y)(KI) || !(0, FI.y)(SI) || !(0, FI.y)(fI) || SI <= 0 || fI <= 0) return null;
            var hI = (0, JI.c)("recharts-brush", eI),
              zI = 1 === AI.Children.count(XI),
              dI = function(II, LI) {
                if (!II) return null;
                var eI = II.replace(/(\w)/, (function(II) {
                    return II.toUpperCase()
                  })),
                  AI = MI.reduce((function(II, AI) {
                    return DI(DI({}, II), {}, OI({}, AI + eI, LI))
                  }), {});
                return AI[II] = LI, AI
              }("userSelect", "none");
            return AI.createElement(pI.c, {
              className: hI,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: dI
            }, this.renderBackground(), zI && this.renderPanorama(), this.renderSlide(yI, TI), this.renderTravellerLayer(yI, "startX"), this.renderTravellerLayer(TI, "endX"), (HI || vI || cI || BI || GI) && this.renderText())
          }
        }], aI = [{
          key: "renderDefaultTraveller",
          value: function(II) {
            var LI = II.x,
              eI = II.y,
              XI = II.width,
              aI = II.height,
              KI = II.stroke,
              SI = Math.floor(eI + aI / 2) - 1;
            return AI.createElement(AI.Fragment, null, AI.createElement("rect", {
              x: LI,
              y: eI,
              width: XI,
              height: aI,
              fill: KI,
              stroke: "none"
            }), AI.createElement("line", {
              x1: LI + 1,
              y1: SI,
              x2: LI + XI - 1,
              y2: SI,
              fill: "none",
              stroke: "#fff"
            }), AI.createElement("line", {
              x1: LI + 1,
              y1: SI + 2,
              x2: LI + XI - 1,
              y2: SI + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(II, eI) {
            return AI.isValidElement(II) ? AI.cloneElement(II, eI) : SI()(II) ? II(eI) : LI.renderDefaultTraveller(eI)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(II, LI) {
            var eI = II.data,
              AI = II.width,
              XI = II.x,
              aI = II.travellerWidth,
              KI = II.updateId,
              SI = II.startIndex,
              fI = II.endIndex;
            if (eI !== LI.prevData || KI !== LI.prevUpdateId) return QI({
              prevData: eI,
              prevTravellerWidth: aI,
              prevUpdateId: KI,
              prevX: XI,
              prevWidth: AI
            }, eI && eI.length ? function(II) {
              var LI = II.data,
                eI = II.startIndex,
                AI = II.endIndex,
                XI = II.x,
                aI = II.width,
                KI = II.travellerWidth;
              if (!LI || !LI.length) return {};
              var SI = LI.length,
                fI = (0, UI.f)().domain(GI()(0, SI)).range([XI, XI + aI - KI]),
                uI = fI.domain().map((function(II) {
                  return fI(II)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: fI(eI),
                endX: fI(AI),
                scale: fI,
                scaleValues: uI
              }
            }({
              data: eI,
              width: AI,
              x: XI,
              travellerWidth: aI,
              startIndex: SI,
              endIndex: fI
            }) : {
              scale: null,
              scaleValues: null
            });
            if (LI.scale && (AI !== LI.prevWidth || XI !== LI.prevX || aI !== LI.prevTravellerWidth)) {
              LI.scale.range([XI, XI + AI - aI]);
              var uI = LI.scale.domain().map((function(II) {
                return LI.scale(II)
              }));
              return {
                prevData: eI,
                prevTravellerWidth: aI,
                prevUpdateId: KI,
                prevX: XI,
                prevWidth: AI,
                startX: LI.scale(II.startIndex),
                endX: LI.scale(II.endIndex),
                scaleValues: uI
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(II, LI) {
            for (var eI = 0, AI = II.length - 1; AI - eI > 1;) {
              var XI = Math.floor((eI + AI) / 2);
              II[XI] > LI ? AI = XI : eI = XI
            }
            return LI >= II[AI] ? AI : eI
          }
        }], XI && iI(eI.prototype, XI), aI && iI(eI, aI), Object.defineProperty(eI, "prototype", {
          writable: !1
        }), eI;
        var eI, XI, aI
      }(AI.PureComponent);
    rI(tI, "displayName", "Brush"), rI(tI, "defaultProps", {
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
    var gI = eI(8963),
      PI = eI(9062),
      bI = eI(9072),
      kI = eI(9086),
      oI = eI(9091),
      IL = eI(8296);

    function LL() {
      return LL = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, LL.apply(this, arguments)
    }

    function eL(II) {
      return eL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, eL(II)
    }

    function AL(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function XL(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? AL(Object(eI), !0).forEach((function(LI) {
          uL(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : AL(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function aL(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, yL(AI.key), AI)
      }
    }

    function KL(II, LI, eI) {
      return LI = fL(LI),
        function(II, LI) {
          if (LI && ("object" === eL(LI) || "function" === typeof LI)) return LI;
          if (void 0 !== LI) throw new TypeError("Derived constructors may only return object or undefined");
          return function(II) {
            if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return II
          }(II)
        }(II, SL() ? Reflect.construct(LI, eI || [], fL(II).constructor) : LI.apply(II, eI))
    }

    function SL() {
      try {
        var II = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (II) {}
      return (SL = function() {
        return !!II
      })()
    }

    function fL(II) {
      return fL = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, fL(II)
    }

    function GL(II, LI) {
      return GL = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(II, LI) {
        return II.__proto__ = LI, II
      }, GL(II, LI)
    }

    function uL(II, LI, eI) {
      return (LI = yL(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function yL(II) {
      var LI = function(II, LI) {
        if ("object" != eL(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != eL(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == eL(LI) ? LI : LI + ""
    }
    var TL = function(II) {
      function LI() {
        return function(II, LI) {
          if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
        }(this, LI), KL(this, LI, arguments)
      }
      return function(II, LI) {
        if ("function" !== typeof LI && null !== LI) throw new TypeError("Super expression must either be null or a function");
        II.prototype = Object.create(LI && LI.prototype, {
          constructor: {
            value: II,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(II, "prototype", {
          writable: !1
        }), LI && GL(II, LI)
      }(LI, II), eI = LI, (XI = [{
        key: "render",
        value: function() {
          var II = this.props,
            eI = II.x,
            XI = II.y,
            aI = II.r,
            KI = II.alwaysShow,
            SI = II.clipPathId,
            fI = (0, FI.w)(eI),
            GI = (0, FI.w)(XI);
          if ((0, IL.e)(void 0 === KI, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !fI || !GI) return null;
          var uI = function(II) {
            var LI = II.x,
              eI = II.y,
              AI = II.xAxis,
              XI = II.yAxis,
              aI = (0, oI.c)({
                x: AI.scale,
                y: XI.scale
              }),
              KI = aI.apply({
                x: LI,
                y: eI
              }, {
                bandAware: !0
              });
            return (0, kI.d)(II, "discard") && !aI.isInRange(KI) ? null : KI
          }(this.props);
          if (!uI) return null;
          var yI = uI.x,
            TI = uI.y,
            HI = this.props,
            vI = HI.shape,
            cI = HI.className,
            BI = XL(XL({
              clipPath: (0, kI.d)(this.props, "hidden") ? "url(#".concat(SI, ")") : void 0
            }, (0, mI.e)(this.props, !0)), {}, {
              cx: yI,
              cy: TI
            });
          return AI.createElement(pI.c, {
            className: (0, JI.c)("recharts-reference-dot", cI)
          }, LI.renderDot(vI, BI), bI.b.renderCallByParent(this.props, {
            x: yI - aI,
            y: TI - aI,
            width: 2 * aI,
            height: 2 * aI
          }))
        }
      }]) && aL(eI.prototype, XI), aI && aL(eI, aI), Object.defineProperty(eI, "prototype", {
        writable: !1
      }), eI;
      var eI, XI, aI
    }(AI.Component);
    uL(TL, "displayName", "ReferenceDot"), uL(TL, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), uL(TL, "renderDot", (function(II, LI) {
      return AI.isValidElement(II) ? AI.cloneElement(II, LI) : SI()(II) ? II(LI) : AI.createElement(CI.d, LL({}, LI, {
        cx: LI.cx,
        cy: LI.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var HL = eI(9168);

    function vL() {
      return vL = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, vL.apply(this, arguments)
    }

    function cL(II) {
      return cL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, cL(II)
    }

    function JL(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function BL(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? JL(Object(eI), !0).forEach((function(LI) {
          wL(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : JL(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function hL(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, mL(AI.key), AI)
      }
    }

    function pL(II, LI, eI) {
      return LI = dL(LI),
        function(II, LI) {
          if (LI && ("object" === cL(LI) || "function" === typeof LI)) return LI;
          if (void 0 !== LI) throw new TypeError("Derived constructors may only return object or undefined");
          return function(II) {
            if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return II
          }(II)
        }(II, zL() ? Reflect.construct(LI, eI || [], dL(II).constructor) : LI.apply(II, eI))
    }

    function zL() {
      try {
        var II = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (II) {}
      return (zL = function() {
        return !!II
      })()
    }

    function dL(II) {
      return dL = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, dL(II)
    }

    function CL(II, LI) {
      return CL = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(II, LI) {
        return II.__proto__ = LI, II
      }, CL(II, LI)
    }

    function wL(II, LI, eI) {
      return (LI = mL(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function mL(II) {
      var LI = function(II, LI) {
        if ("object" != cL(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != cL(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == cL(LI) ? LI : LI + ""
    }
    var UL = function(II) {
      function LI() {
        return function(II, LI) {
          if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
        }(this, LI), pL(this, LI, arguments)
      }
      return function(II, LI) {
        if ("function" !== typeof LI && null !== LI) throw new TypeError("Super expression must either be null or a function");
        II.prototype = Object.create(LI && LI.prototype, {
          constructor: {
            value: II,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(II, "prototype", {
          writable: !1
        }), LI && CL(II, LI)
      }(LI, II), eI = LI, (XI = [{
        key: "render",
        value: function() {
          var II = this.props,
            eI = II.x1,
            XI = II.x2,
            aI = II.y1,
            KI = II.y2,
            SI = II.className,
            fI = II.alwaysShow,
            GI = II.clipPathId;
          (0, IL.e)(void 0 === fI, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var uI = (0, FI.w)(eI),
            yI = (0, FI.w)(XI),
            TI = (0, FI.w)(aI),
            HI = (0, FI.w)(KI),
            vI = this.props.shape;
          if (!uI && !yI && !TI && !HI && !vI) return null;
          var cI = function(II, LI, eI, AI, XI) {
            var aI = XI.x1,
              KI = XI.x2,
              SI = XI.y1,
              fI = XI.y2,
              GI = XI.xAxis,
              uI = XI.yAxis;
            if (!GI || !uI) return null;
            var yI = (0, oI.c)({
                x: GI.scale,
                y: uI.scale
              }),
              TI = {
                x: II ? yI.x.apply(aI, {
                  position: "start"
                }) : yI.x.rangeMin,
                y: eI ? yI.y.apply(SI, {
                  position: "start"
                }) : yI.y.rangeMin
              },
              HI = {
                x: LI ? yI.x.apply(KI, {
                  position: "end"
                }) : yI.x.rangeMax,
                y: AI ? yI.y.apply(fI, {
                  position: "end"
                }) : yI.y.rangeMax
              };
            return !(0, kI.d)(XI, "discard") || yI.isInRange(TI) && yI.isInRange(HI) ? (0, oI.j)(TI, HI) : null
          }(uI, yI, TI, HI, this.props);
          if (!cI && !vI) return null;
          var BI = (0, kI.d)(this.props, "hidden") ? "url(#".concat(GI, ")") : void 0;
          return AI.createElement(pI.c, {
            className: (0, JI.c)("recharts-reference-area", SI)
          }, LI.renderRect(vI, BL(BL({
            clipPath: BI
          }, (0, mI.e)(this.props, !0)), cI)), bI.b.renderCallByParent(this.props, cI))
        }
      }]) && hL(eI.prototype, XI), aI && hL(eI, aI), Object.defineProperty(eI, "prototype", {
        writable: !1
      }), eI;
      var eI, XI, aI
    }(AI.Component);

    function sL(II) {
      return function(II) {
        if (Array.isArray(II)) return WL(II)
      }(II) || function(II) {
        if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || function(II, LI) {
        if (!II) return;
        if ("string" === typeof II) return WL(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        "Object" === eI && II.constructor && (eI = II.constructor.name);
        if ("Map" === eI || "Set" === eI) return Array.from(II);
        if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return WL(II, LI)
      }(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function WL(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }
    wL(UL, "displayName", "ReferenceArea"), wL(UL, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), wL(UL, "renderRect", (function(II, LI) {
      return AI.isValidElement(II) ? AI.cloneElement(II, LI) : SI()(II) ? II(LI) : AI.createElement(wI.b, vL({}, LI, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var FL = function(II, LI, eI, AI, XI) {
        var aI = (0, mI.i)(II, HL.e),
          KI = (0, mI.i)(II, TL),
          SI = [].concat(sL(aI), sL(KI)),
          fI = (0, mI.i)(II, UL),
          GI = "".concat(AI, "Id"),
          uI = AI[0],
          yI = LI;
        if (SI.length && (yI = SI.reduce((function(II, LI) {
            if (LI.props[GI] === eI && (0, kI.d)(LI.props, "extendDomain") && (0, FI.y)(LI.props[uI])) {
              var AI = LI.props[uI];
              return [Math.min(II[0], AI), Math.max(II[1], AI)]
            }
            return II
          }), yI)), fI.length) {
          var TI = "".concat(uI, "1"),
            HI = "".concat(uI, "2");
          yI = fI.reduce((function(II, LI) {
            if (LI.props[GI] === eI && (0, kI.d)(LI.props, "extendDomain") && (0, FI.y)(LI.props[TI]) && (0, FI.y)(LI.props[HI])) {
              var AI = LI.props[TI],
                XI = LI.props[HI];
              return [Math.min(II[0], AI, XI), Math.max(II[1], AI, XI)]
            }
            return II
          }), yI)
        }
        return XI && XI.length && (yI = XI.reduce((function(II, LI) {
          return (0, FI.y)(LI) ? [Math.min(II[0], LI), Math.max(II[1], LI)] : II
        }), yI)), yI
      },
      lL = eI(9077),
      nL = eI(8317),
      DL = eI(38),
      OL = new(eI.n(DL)()),
      ML = "recharts.syncMouseEvents",
      NL = eI(8326);

    function ZL(II) {
      return ZL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, ZL(II)
    }

    function jL(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, iL(AI.key), AI)
      }
    }

    function QL(II, LI, eI) {
      return (LI = iL(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function iL(II) {
      var LI = function(II, LI) {
        if ("object" != ZL(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != ZL(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == ZL(LI) ? LI : LI + ""
    }
    var VL = function() {
      return II = function II() {
        ! function(II, LI) {
          if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
        }(this, II), QL(this, "activeIndex", 0), QL(this, "coordinateList", []), QL(this, "layout", "horizontal")
      }, (LI = [{
        key: "setDetails",
        value: function(II) {
          var LI, eI = II.coordinateList,
            AI = void 0 === eI ? null : eI,
            XI = II.container,
            aI = void 0 === XI ? null : XI,
            KI = II.layout,
            SI = void 0 === KI ? null : KI,
            fI = II.offset,
            GI = void 0 === fI ? null : fI,
            uI = II.mouseHandlerCallback,
            yI = void 0 === uI ? null : uI;
          this.coordinateList = null !== (LI = null !== AI && void 0 !== AI ? AI : this.coordinateList) && void 0 !== LI ? LI : [], this.container = null !== aI && void 0 !== aI ? aI : this.container, this.layout = null !== SI && void 0 !== SI ? SI : this.layout, this.offset = null !== GI && void 0 !== GI ? GI : this.offset, this.mouseHandlerCallback = null !== yI && void 0 !== yI ? yI : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(II) {
          if (0 !== this.coordinateList.length) switch (II.key) {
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
        value: function(II) {
          this.activeIndex = II
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var II, LI;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var eI = this.container.getBoundingClientRect(),
              AI = eI.x,
              XI = eI.y,
              aI = eI.height,
              KI = this.coordinateList[this.activeIndex].coordinate,
              SI = (null === (II = window) || void 0 === II ? void 0 : II.scrollX) || 0,
              fI = (null === (LI = window) || void 0 === LI ? void 0 : LI.scrollY) || 0,
              GI = AI + KI + SI,
              uI = XI + this.offset.top + aI / 2 + fI;
            this.mouseHandlerCallback({
              pageX: GI,
              pageY: uI
            })
          }
        }
      }]) && jL(II.prototype, LI), eI && jL(II, eI), Object.defineProperty(II, "prototype", {
        writable: !1
      }), II;
      var II, LI, eI
    }();
    var EL = eI(9148),
      xL = eI(9219);

    function YL(II) {
      return YL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, YL(II)
    }
    var rL = ["x", "y", "top", "left", "width", "height", "className"];

    function RL() {
      return RL = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, RL.apply(this, arguments)
    }

    function qL(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function tL(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != YL(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != YL(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == YL(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function gL(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if (Object.prototype.hasOwnProperty.call(II, AI)) {
            if (LI.indexOf(AI) >= 0) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }
    var PL = function(II, LI, eI, AI, XI, aI) {
        return "M".concat(II, ",").concat(XI, "v").concat(AI, "M").concat(aI, ",").concat(LI, "h").concat(eI)
      },
      bL = function(II) {
        var LI = II.x,
          eI = void 0 === LI ? 0 : LI,
          XI = II.y,
          aI = void 0 === XI ? 0 : XI,
          KI = II.top,
          SI = void 0 === KI ? 0 : KI,
          fI = II.left,
          GI = void 0 === fI ? 0 : fI,
          uI = II.width,
          yI = void 0 === uI ? 0 : uI,
          TI = II.height,
          HI = void 0 === TI ? 0 : TI,
          vI = II.className,
          cI = function(II) {
            for (var LI = 1; LI < arguments.length; LI++) {
              var eI = null != arguments[LI] ? arguments[LI] : {};
              LI % 2 ? qL(Object(eI), !0).forEach((function(LI) {
                tL(II, LI, eI[LI])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : qL(Object(eI)).forEach((function(LI) {
                Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
              }))
            }
            return II
          }({
            x: eI,
            y: aI,
            top: SI,
            left: GI,
            width: yI,
            height: HI
          }, gL(II, rL));
        return (0, FI.y)(eI) && (0, FI.y)(aI) && (0, FI.y)(yI) && (0, FI.y)(HI) && (0, FI.y)(SI) && (0, FI.y)(GI) ? AI.createElement("path", RL({}, (0, mI.e)(cI, !0), {
          className: (0, JI.c)("recharts-cross", vI),
          d: PL(eI, aI, yI, HI, SI, GI)
        })) : null
      };

    function kL(II) {
      var LI = II.cx,
        eI = II.cy,
        AI = II.radius,
        XI = II.startAngle,
        aI = II.endAngle;
      return {
        points: [(0, lL.j)(LI, eI, AI, XI), (0, lL.j)(LI, eI, AI, aI)],
        cx: LI,
        cy: eI,
        radius: AI,
        startAngle: XI,
        endAngle: aI
      }
    }
    var oL = eI(9162);

    function Ie(II, LI, eI) {
      var AI, XI, aI, KI;
      if ("horizontal" === II) aI = AI = LI.x, XI = eI.top, KI = eI.top + eI.height;
      else if ("vertical" === II) KI = XI = LI.y, AI = eI.left, aI = eI.left + eI.width;
      else if (null != LI.cx && null != LI.cy) {
        if ("centric" !== II) return kL(LI);
        var SI = LI.cx,
          fI = LI.cy,
          GI = LI.innerRadius,
          uI = LI.outerRadius,
          yI = LI.angle,
          TI = (0, lL.j)(SI, fI, GI, yI),
          HI = (0, lL.j)(SI, fI, uI, yI);
        AI = TI.x, XI = TI.y, aI = HI.x, KI = HI.y
      }
      return [{
        x: AI,
        y: XI
      }, {
        x: aI,
        y: KI
      }]
    }

    function Le(II) {
      return Le = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, Le(II)
    }

    function ee(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function Ae(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? ee(Object(eI), !0).forEach((function(LI) {
          Xe(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : ee(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function Xe(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != Le(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != Le(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == Le(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function ae(II) {
      var LI, eI, XI, aI = II.element,
        KI = II.tooltipEventType,
        SI = II.isActive,
        fI = II.activeCoordinate,
        GI = II.activePayload,
        uI = II.offset,
        yI = II.activeTooltipIndex,
        TI = II.tooltipAxisBandSize,
        HI = II.layout,
        vI = II.chartName,
        cI = null !== (LI = aI.props.cursor) && void 0 !== LI ? LI : null === (eI = aI.type.defaultProps) || void 0 === eI ? void 0 : eI.cursor;
      if (!aI || !cI || !SI || !fI || "ScatterChart" !== vI && "axis" !== KI) return null;
      var BI = xL.d;
      if ("ScatterChart" === vI) XI = fI, BI = bL;
      else if ("BarChart" === vI) XI = function(II, LI, eI, AI) {
        var XI = AI / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === II ? LI.x - XI : eI.left + .5,
          y: "horizontal" === II ? eI.top + .5 : LI.y - XI,
          width: "horizontal" === II ? AI : eI.width - 1,
          height: "horizontal" === II ? eI.height - 1 : AI
        }
      }(HI, fI, uI, TI), BI = wI.b;
      else if ("radial" === HI) {
        var hI = kL(fI),
          pI = hI.cx,
          zI = hI.cy,
          dI = hI.radius;
        XI = {
          cx: pI,
          cy: zI,
          startAngle: hI.startAngle,
          endAngle: hI.endAngle,
          innerRadius: dI,
          outerRadius: dI
        }, BI = oL.c
      } else XI = {
        points: Ie(HI, fI, uI)
      }, BI = xL.d;
      var CI = Ae(Ae(Ae(Ae({
        stroke: "#ccc",
        pointerEvents: "none"
      }, uI), XI), (0, mI.e)(cI, !1)), {}, {
        payload: GI,
        payloadIndex: yI,
        className: (0, JI.c)("recharts-tooltip-cursor", cI.className)
      });
      return (0, AI.isValidElement)(cI) ? (0, AI.cloneElement)(cI, CI) : (0, AI.createElement)(BI, CI)
    }
    var Ke = eI(9187),
      Se = ["item"],
      fe = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function Ge(II) {
      return Ge = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, Ge(II)
    }

    function ue() {
      return ue = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, ue.apply(this, arguments)
    }

    function ye(II, LI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, LI) {
        var eI = null == II ? null : "undefined" != typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null != eI) {
          var AI, XI, aI, KI, SI = [],
            fI = !0,
            GI = !1;
          try {
            if (aI = (eI = eI.call(II)).next, 0 === LI) {
              if (Object(eI) !== eI) return;
              fI = !1
            } else
              for (; !(fI = (AI = aI.call(eI)).done) && (SI.push(AI.value), SI.length !== LI); fI = !0);
          } catch (II) {
            GI = !0, XI = II
          } finally {
            try {
              if (!fI && null != eI.return && (KI = eI.return(), Object(KI) !== KI)) return
            } finally {
              if (GI) throw XI
            }
          }
          return SI
        }
      }(II, LI) || pe(II, LI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Te(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if (Object.prototype.hasOwnProperty.call(II, AI)) {
            if (LI.indexOf(AI) >= 0) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }

    function He(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, me(AI.key), AI)
      }
    }

    function ve(II, LI, eI) {
      return LI = Je(LI),
        function(II, LI) {
          if (LI && ("object" === Ge(LI) || "function" === typeof LI)) return LI;
          if (void 0 !== LI) throw new TypeError("Derived constructors may only return object or undefined");
          return function(II) {
            if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return II
          }(II)
        }(II, ce() ? Reflect.construct(LI, eI || [], Je(II).constructor) : LI.apply(II, eI))
    }

    function ce() {
      try {
        var II = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (II) {}
      return (ce = function() {
        return !!II
      })()
    }

    function Je(II) {
      return Je = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, Je(II)
    }

    function Be(II, LI) {
      return Be = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(II, LI) {
        return II.__proto__ = LI, II
      }, Be(II, LI)
    }

    function he(II) {
      return function(II) {
        if (Array.isArray(II)) return ze(II)
      }(II) || function(II) {
        if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || pe(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function pe(II, LI) {
      if (II) {
        if ("string" === typeof II) return ze(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        return "Object" === eI && II.constructor && (eI = II.constructor.name), "Map" === eI || "Set" === eI ? Array.from(II) : "Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI) ? ze(II, LI) : void 0
      }
    }

    function ze(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }

    function de(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function Ce(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? de(Object(eI), !0).forEach((function(LI) {
          we(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : de(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function we(II, LI, eI) {
      return (LI = me(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function me(II) {
      var LI = function(II, LI) {
        if ("object" != Ge(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != Ge(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == Ge(LI) ? LI : LI + ""
    }
    var Ue = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      se = {
        width: "100%",
        height: "100%"
      },
      We = {
        x: 0,
        y: 0
      };

    function Fe(II) {
      return II
    }
    var le = function(II, LI) {
      var eI = LI.graphicalItems,
        AI = LI.dataStartIndex,
        XI = LI.dataEndIndex,
        aI = (null !== eI && void 0 !== eI ? eI : []).reduce((function(II, LI) {
          var eI = LI.props.data;
          return eI && eI.length ? [].concat(he(II), he(eI)) : II
        }), []);
      return aI.length > 0 ? aI : II && II.length && (0, FI.y)(AI) && (0, FI.y)(XI) ? II.slice(AI, XI + 1) : []
    };

    function ne(II) {
      return "number" === II ? [0, "auto"] : void 0
    }
    var De = function(II, LI, eI, AI) {
        var XI = II.graphicalItems,
          aI = II.tooltipAxis,
          KI = le(LI, II);
        return eI < 0 || !XI || !XI.length || eI >= KI.length ? null : XI.reduce((function(XI, SI) {
          var fI, GI, uI = null !== (fI = SI.props.data) && void 0 !== fI ? fI : LI;
          if (uI && II.dataStartIndex + II.dataEndIndex !== 0 && II.dataEndIndex - II.dataStartIndex >= eI && (uI = uI.slice(II.dataStartIndex, II.dataEndIndex + 1)), aI.dataKey && !aI.allowDuplicatedCategory) {
            var yI = void 0 === uI ? KI : uI;
            GI = (0, FI.d)(yI, aI.dataKey, AI)
          } else GI = uI && uI[eI] || KI[eI];
          return GI ? [].concat(he(XI), [(0, WI.X)(SI, GI)]) : XI
        }), [])
      },
      Oe = function(II, LI, eI, AI) {
        var XI = AI || {
            x: II.chartX,
            y: II.chartY
          },
          aI = function(II, LI) {
            return "horizontal" === LI ? II.x : "vertical" === LI ? II.y : "centric" === LI ? II.angle : II.radius
          }(XI, eI),
          KI = II.orderedTooltipTicks,
          SI = II.tooltipAxis,
          fI = II.tooltipTicks,
          GI = (0, WI.f)(aI, KI, fI, SI);
        if (GI >= 0 && fI) {
          var uI = fI[GI] && fI[GI].value,
            yI = De(II, LI, GI, uI),
            TI = function(II, LI, eI, AI) {
              var XI = LI.find((function(II) {
                return II && II.index === eI
              }));
              if (XI) {
                if ("horizontal" === II) return {
                  x: XI.coordinate,
                  y: AI.y
                };
                if ("vertical" === II) return {
                  x: AI.x,
                  y: XI.coordinate
                };
                if ("centric" === II) {
                  var aI = XI.coordinate,
                    KI = AI.radius;
                  return Ce(Ce(Ce({}, AI), (0, lL.j)(AI.cx, AI.cy, KI, aI)), {}, {
                    angle: aI,
                    radius: KI
                  })
                }
                var SI = XI.coordinate,
                  fI = AI.angle;
                return Ce(Ce(Ce({}, AI), (0, lL.j)(AI.cx, AI.cy, SI, fI)), {}, {
                  angle: fI,
                  radius: SI
                })
              }
              return We
            }(eI, KI, GI, XI);
          return {
            activeTooltipIndex: GI,
            activeLabel: uI,
            activePayload: yI,
            activeCoordinate: TI
          }
        }
        return null
      },
      Me = function(II, LI) {
        var eI = LI.axes,
          AI = LI.graphicalItems,
          XI = LI.axisType,
          KI = LI.axisIdKey,
          SI = LI.stackGroups,
          fI = LI.dataStartIndex,
          uI = LI.dataEndIndex,
          yI = II.layout,
          TI = II.children,
          HI = II.stackOffset,
          vI = (0, WI.$)(yI, XI);
        return eI.reduce((function(LI, eI) {
          var cI, JI = void 0 !== eI.type.defaultProps ? Ce(Ce({}, eI.type.defaultProps), eI.props) : eI.props,
            BI = JI.type,
            hI = JI.dataKey,
            pI = JI.allowDataOverflow,
            zI = JI.allowDuplicatedCategory,
            dI = JI.scale,
            CI = JI.ticks,
            wI = JI.includeHidden,
            mI = JI[KI];
          if (LI[mI]) return LI;
          var UI, sI, lI, nI = le(II.data, {
              graphicalItems: AI.filter((function(II) {
                var LI;
                return (KI in II.props ? II.props[KI] : null === (LI = II.type.defaultProps) || void 0 === LI ? void 0 : LI[KI]) === mI
              })),
              dataStartIndex: fI,
              dataEndIndex: uI
            }),
            DI = nI.length;
          (function(II, LI, eI) {
            if ("number" === eI && !0 === LI && Array.isArray(II)) {
              var AI = null === II || void 0 === II ? void 0 : II[0],
                XI = null === II || void 0 === II ? void 0 : II[1];
              if (AI && XI && (0, FI.y)(AI) && (0, FI.y)(XI)) return !0
            }
            return !1
          })(JI.domain, pI, BI) && (UI = (0, WI.lb)(JI.domain, null, pI), !vI || "number" !== BI && "auto" === dI || (lI = (0, WI.I)(nI, hI, "category")));
          var OI = ne(BI);
          if (!UI || 0 === UI.length) {
            var MI, NI = null !== (MI = JI.domain) && void 0 !== MI ? MI : OI;
            if (hI) {
              if (UI = (0, WI.I)(nI, hI, BI), "category" === BI && vI) {
                var ZI = (0, FI.m)(UI);
                zI && ZI ? (sI = UI, UI = GI()(0, DI)) : zI || (UI = (0, WI.cb)(NI, UI, eI).reduce((function(II, LI) {
                  return II.indexOf(LI) >= 0 ? II : [].concat(he(II), [LI])
                }), []))
              } else if ("category" === BI) UI = zI ? UI.filter((function(II) {
                return "" !== II && !aI()(II)
              })) : (0, WI.cb)(NI, UI, eI).reduce((function(II, LI) {
                return II.indexOf(LI) >= 0 || "" === LI || aI()(LI) ? II : [].concat(he(II), [LI])
              }), []);
              else if ("number" === BI) {
                var jI = (0, WI.fb)(nI, AI.filter((function(II) {
                  var LI, eI, AI = KI in II.props ? II.props[KI] : null === (LI = II.type.defaultProps) || void 0 === LI ? void 0 : LI[KI],
                    XI = "hide" in II.props ? II.props.hide : null === (eI = II.type.defaultProps) || void 0 === eI ? void 0 : eI.hide;
                  return AI === mI && (wI || !XI)
                })), hI, XI, yI);
                jI && (UI = jI)
              }!vI || "number" !== BI && "auto" === dI || (lI = (0, WI.I)(nI, hI, "category"))
            } else UI = vI ? GI()(0, DI) : SI && SI[mI] && SI[mI].hasStack && "number" === BI ? "expand" === HI ? [0, 1] : (0, WI.K)(SI[mI].stackGroups, fI, uI) : (0, WI.J)(nI, AI.filter((function(II) {
              var LI = KI in II.props ? II.props[KI] : II.type.defaultProps[KI],
                eI = "hide" in II.props ? II.props.hide : II.type.defaultProps.hide;
              return LI === mI && (wI || !eI)
            })), BI, yI, !0);
            if ("number" === BI) UI = FL(TI, UI, mI, XI, CI), NI && (UI = (0, WI.lb)(NI, UI, pI));
            else if ("category" === BI && NI) {
              var QI = NI;
              UI.every((function(II) {
                return QI.indexOf(II) >= 0
              })) && (UI = QI)
            }
          }
          return Ce(Ce({}, LI), {}, we({}, mI, Ce(Ce({}, JI), {}, {
            axisType: XI,
            domain: UI,
            categoricalDomain: lI,
            duplicateDomain: sI,
            originalDomain: null !== (cI = JI.domain) && void 0 !== cI ? cI : OI,
            isCategorical: vI,
            layout: yI
          })))
        }), {})
      },
      Ne = function(II, LI) {
        var eI = LI.axisType,
          AI = void 0 === eI ? "xAxis" : eI,
          XI = LI.AxisComp,
          aI = LI.graphicalItems,
          KI = LI.stackGroups,
          SI = LI.dataStartIndex,
          fI = LI.dataEndIndex,
          uI = II.children,
          TI = "".concat(AI, "Id"),
          HI = (0, mI.i)(uI, XI),
          vI = {};
        return HI && HI.length ? vI = Me(II, {
          axes: HI,
          graphicalItems: aI,
          axisType: AI,
          axisIdKey: TI,
          stackGroups: KI,
          dataStartIndex: SI,
          dataEndIndex: fI
        }) : aI && aI.length && (vI = function(II, LI) {
          var eI = LI.graphicalItems,
            AI = LI.Axis,
            XI = LI.axisType,
            aI = LI.axisIdKey,
            KI = LI.stackGroups,
            SI = LI.dataStartIndex,
            fI = LI.dataEndIndex,
            uI = II.layout,
            TI = II.children,
            HI = le(II.data, {
              graphicalItems: eI,
              dataStartIndex: SI,
              dataEndIndex: fI
            }),
            vI = HI.length,
            cI = (0, WI.$)(uI, XI),
            JI = -1;
          return eI.reduce((function(II, LI) {
            var BI, hI = (void 0 !== LI.type.defaultProps ? Ce(Ce({}, LI.type.defaultProps), LI.props) : LI.props)[aI],
              pI = ne("number");
            return II[hI] ? II : (JI++, cI ? BI = GI()(0, vI) : KI && KI[hI] && KI[hI].hasStack ? (BI = (0, WI.K)(KI[hI].stackGroups, SI, fI), BI = FL(TI, BI, hI, XI)) : (BI = (0, WI.lb)(pI, (0, WI.J)(HI, eI.filter((function(II) {
              var LI, eI, AI = aI in II.props ? II.props[aI] : null === (LI = II.type.defaultProps) || void 0 === LI ? void 0 : LI[aI],
                XI = "hide" in II.props ? II.props.hide : null === (eI = II.type.defaultProps) || void 0 === eI ? void 0 : eI.hide;
              return AI === hI && !XI
            })), "number", uI), AI.defaultProps.allowDataOverflow), BI = FL(TI, BI, hI, XI)), Ce(Ce({}, II), {}, we({}, hI, Ce(Ce({
              axisType: XI
            }, AI.defaultProps), {}, {
              hide: !0,
              orientation: yI()(Ue, "".concat(XI, ".").concat(JI % 2), null),
              domain: BI,
              originalDomain: pI,
              isCategorical: cI,
              layout: uI
            }))))
          }), {})
        }(II, {
          Axis: XI,
          graphicalItems: aI,
          axisType: AI,
          axisIdKey: TI,
          stackGroups: KI,
          dataStartIndex: SI,
          dataEndIndex: fI
        })), vI
      },
      Ze = function(II) {
        var LI = II.children,
          eI = II.defaultShowTooltip,
          AI = (0, mI.l)(LI, tI),
          XI = 0,
          aI = 0;
        return II.data && 0 !== II.data.length && (aI = II.data.length - 1), AI && AI.props && (AI.props.startIndex >= 0 && (XI = AI.props.startIndex), AI.props.endIndex >= 0 && (aI = AI.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: XI,
          dataEndIndex: aI,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(eI)
        }
      },
      je = function(II) {
        return "horizontal" === II ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === II ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === II ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      Qe = function(II, LI) {
        return "xAxis" === LI ? II[LI].width : "yAxis" === LI ? II[LI].height : void 0
      },
      ie = function(II) {
        var LI = II.chartName,
          eI = II.GraphicalChild,
          XI = II.defaultTooltipEventType,
          KI = void 0 === XI ? "axis" : XI,
          fI = II.validateTooltipEventTypes,
          GI = void 0 === fI ? ["axis"] : fI,
          uI = II.axisComponents,
          TI = II.legendContent,
          vI = II.formatAxisMap,
          UI = II.defaultProps,
          sI = function(II, LI) {
            var eI = LI.graphicalItems,
              AI = LI.stackGroups,
              XI = LI.offset,
              KI = LI.updateId,
              SI = LI.dataStartIndex,
              fI = LI.dataEndIndex,
              GI = II.barSize,
              yI = II.layout,
              TI = II.barGap,
              HI = II.barCategoryGap,
              vI = II.maxBarSize,
              cI = je(yI),
              JI = cI.numericAxisName,
              hI = cI.cateAxisName,
              pI = function(II) {
                return !(!II || !II.length) && II.some((function(II) {
                  var LI = (0, mI.n)(II && II.type);
                  return LI && LI.indexOf("Bar") >= 0
                }))
              }(eI),
              zI = [];
            return eI.forEach((function(eI, cI) {
              var dI = le(II.data, {
                  graphicalItems: [eI],
                  dataStartIndex: SI,
                  dataEndIndex: fI
                }),
                CI = void 0 !== eI.type.defaultProps ? Ce(Ce({}, eI.type.defaultProps), eI.props) : eI.props,
                wI = CI.dataKey,
                UI = CI.maxBarSize,
                sI = CI["".concat(JI, "Id")],
                FI = CI["".concat(hI, "Id")],
                lI = uI.reduce((function(II, eI) {
                  var AI = LI["".concat(eI.axisType, "Map")],
                    XI = CI["".concat(eI.axisType, "Id")];
                  AI && AI[XI] || "zAxis" === eI.axisType || (0, BI.c)(!1);
                  var aI = AI[XI];
                  return Ce(Ce({}, II), {}, we(we({}, eI.axisType, aI), "".concat(eI.axisType, "Ticks"), (0, WI.U)(aI)))
                }), {}),
                nI = lI[hI],
                DI = lI["".concat(hI, "Ticks")],
                OI = AI && AI[sI] && AI[sI].hasStack && (0, WI.Q)(eI, AI[sI].stackGroups),
                MI = (0, mI.n)(eI.type).indexOf("Bar") >= 0,
                NI = (0, WI.q)(nI, DI),
                ZI = [],
                jI = pI && (0, WI.u)({
                  barSize: GI,
                  stackGroups: AI,
                  totalSize: Qe(lI, hI)
                });
              if (MI) {
                var QI, iI, VI = aI()(UI) ? vI : UI,
                  EI = null !== (QI = null !== (iI = (0, WI.q)(nI, DI, !0)) && void 0 !== iI ? iI : VI) && void 0 !== QI ? QI : 0;
                ZI = (0, WI.r)({
                  barGap: TI,
                  barCategoryGap: HI,
                  bandSize: EI !== NI ? EI : NI,
                  sizeList: jI[FI],
                  maxBarSize: VI
                }), EI !== NI && (ZI = ZI.map((function(II) {
                  return Ce(Ce({}, II), {}, {
                    position: Ce(Ce({}, II.position), {}, {
                      offset: II.position.offset - EI / 2
                    })
                  })
                })))
              }
              var xI = eI && eI.type && eI.type.getComposedData;
              xI && zI.push({
                props: Ce(Ce({}, xI(Ce(Ce({}, lI), {}, {
                  displayedData: dI,
                  props: II,
                  dataKey: wI,
                  item: eI,
                  bandSize: NI,
                  barPosition: ZI,
                  offset: XI,
                  stackedData: OI,
                  layout: yI,
                  dataStartIndex: SI,
                  dataEndIndex: fI
                }))), {}, we(we(we({
                  key: eI.key || "item-".concat(cI)
                }, JI, lI[JI]), hI, lI[hI]), "animationId", KI)),
                childIndex: (0, mI.B)(eI, II.children),
                item: eI
              })
            })), zI
          },
          lI = function(II, AI) {
            var XI = II.props,
              aI = II.dataStartIndex,
              KI = II.dataEndIndex,
              SI = II.updateId;
            if (!(0, mI.G)({
                props: XI
              })) return null;
            var fI = XI.children,
              GI = XI.layout,
              TI = XI.stackOffset,
              cI = XI.data,
              JI = XI.reverseStackOrder,
              BI = je(GI),
              hI = BI.numericAxisName,
              pI = BI.cateAxisName,
              zI = (0, mI.i)(fI, eI),
              CI = (0, WI.M)(cI, zI, "".concat(hI, "Id"), "".concat(pI, "Id"), TI, JI),
              wI = uI.reduce((function(II, LI) {
                var eI = "".concat(LI.axisType, "Map");
                return Ce(Ce({}, II), {}, we({}, eI, Ne(XI, Ce(Ce({}, LI), {}, {
                  graphicalItems: zI,
                  stackGroups: LI.axisType === hI && CI,
                  dataStartIndex: aI,
                  dataEndIndex: KI
                }))))
              }), {}),
              UI = function(II, LI) {
                var eI = II.props,
                  AI = II.graphicalItems,
                  XI = II.xAxisMap,
                  aI = void 0 === XI ? {} : XI,
                  KI = II.yAxisMap,
                  SI = void 0 === KI ? {} : KI,
                  fI = eI.width,
                  GI = eI.height,
                  uI = eI.children,
                  TI = eI.margin || {},
                  HI = (0, mI.l)(uI, tI),
                  vI = (0, mI.l)(uI, dI.e),
                  cI = Object.keys(SI).reduce((function(II, LI) {
                    var eI = SI[LI],
                      AI = eI.orientation;
                    return eI.mirror || eI.hide ? II : Ce(Ce({}, II), {}, we({}, AI, II[AI] + eI.width))
                  }), {
                    left: TI.left || 0,
                    right: TI.right || 0
                  }),
                  JI = Object.keys(aI).reduce((function(II, LI) {
                    var eI = aI[LI],
                      AI = eI.orientation;
                    return eI.mirror || eI.hide ? II : Ce(Ce({}, II), {}, we({}, AI, yI()(II, "".concat(AI)) + eI.height))
                  }), {
                    top: TI.top || 0,
                    bottom: TI.bottom || 0
                  }),
                  BI = Ce(Ce({}, JI), cI),
                  hI = BI.bottom;
                HI && (BI.bottom += HI.props.height || tI.defaultProps.height), vI && LI && (BI = (0, WI.d)(BI, AI, eI, LI));
                var pI = fI - BI.left - BI.right,
                  zI = GI - BI.top - BI.bottom;
                return Ce(Ce({
                  brushBottom: hI
                }, BI), {}, {
                  width: Math.max(pI, 0),
                  height: Math.max(zI, 0)
                })
              }(Ce(Ce({}, wI), {}, {
                props: XI,
                graphicalItems: zI
              }), null === AI || void 0 === AI ? void 0 : AI.legendBBox);
            Object.keys(wI).forEach((function(II) {
              wI[II] = vI(XI, wI[II], UI, II.replace("Map", ""), LI)
            }));
            var lI = function(II) {
                var LI = (0, FI.e)(II),
                  eI = (0, WI.U)(LI, !1, !0);
                return {
                  tooltipTicks: eI,
                  orderedTooltipTicks: HI()(eI, (function(II) {
                    return II.coordinate
                  })),
                  tooltipAxis: LI,
                  tooltipAxisBandSize: (0, WI.q)(LI, eI)
                }
              }(wI["".concat(pI, "Map")]),
              nI = sI(XI, Ce(Ce({}, wI), {}, {
                dataStartIndex: aI,
                dataEndIndex: KI,
                updateId: SI,
                graphicalItems: zI,
                stackGroups: CI,
                offset: UI
              }));
            return Ce(Ce({
              formattedGraphicalItems: nI,
              graphicalItems: zI,
              offset: UI,
              stackGroups: CI
            }, lI), wI)
          },
          nI = function(II) {
            function eI(II) {
              var XI, KI, fI;
              return function(II, LI) {
                if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
              }(this, eI), we(fI = ve(this, eI, [II]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), we(fI, "accessibilityManager", new VL), we(fI, "handleLegendBBoxUpdate", (function(II) {
                if (II) {
                  var LI = fI.state,
                    eI = LI.dataStartIndex,
                    AI = LI.dataEndIndex,
                    XI = LI.updateId;
                  fI.setState(Ce({
                    legendBBox: II
                  }, lI({
                    props: fI.props,
                    dataStartIndex: eI,
                    dataEndIndex: AI,
                    updateId: XI
                  }, Ce(Ce({}, fI.state), {}, {
                    legendBBox: II
                  }))))
                }
              })), we(fI, "handleReceiveSyncEvent", (function(II, LI, eI) {
                if (fI.props.syncId === II) {
                  if (eI === fI.eventEmitterSymbol && "function" !== typeof fI.props.syncMethod) return;
                  fI.applySyncEvent(LI)
                }
              })), we(fI, "handleBrushChange", (function(II) {
                var LI = II.startIndex,
                  eI = II.endIndex;
                if (LI !== fI.state.dataStartIndex || eI !== fI.state.dataEndIndex) {
                  var AI = fI.state.updateId;
                  fI.setState((function() {
                    return Ce({
                      dataStartIndex: LI,
                      dataEndIndex: eI
                    }, lI({
                      props: fI.props,
                      dataStartIndex: LI,
                      dataEndIndex: eI,
                      updateId: AI
                    }, fI.state))
                  })), fI.triggerSyncEvent({
                    dataStartIndex: LI,
                    dataEndIndex: eI
                  })
                }
              })), we(fI, "handleMouseEnter", (function(II) {
                var LI = fI.getMouseInfo(II);
                if (LI) {
                  var eI = Ce(Ce({}, LI), {}, {
                    isTooltipActive: !0
                  });
                  fI.setState(eI), fI.triggerSyncEvent(eI);
                  var AI = fI.props.onMouseEnter;
                  SI()(AI) && AI(eI, II)
                }
              })), we(fI, "triggeredAfterMouseMove", (function(II) {
                var LI = fI.getMouseInfo(II),
                  eI = LI ? Ce(Ce({}, LI), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                fI.setState(eI), fI.triggerSyncEvent(eI);
                var AI = fI.props.onMouseMove;
                SI()(AI) && AI(eI, II)
              })), we(fI, "handleItemMouseEnter", (function(II) {
                fI.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: II,
                    activePayload: II.tooltipPayload,
                    activeCoordinate: II.tooltipPosition || {
                      x: II.cx,
                      y: II.cy
                    }
                  }
                }))
              })), we(fI, "handleItemMouseLeave", (function() {
                fI.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), we(fI, "handleMouseMove", (function(II) {
                II.persist(), fI.throttleTriggeredAfterMouseMove(II)
              })), we(fI, "handleMouseLeave", (function(II) {
                fI.throttleTriggeredAfterMouseMove.cancel();
                var LI = {
                  isTooltipActive: !1
                };
                fI.setState(LI), fI.triggerSyncEvent(LI);
                var eI = fI.props.onMouseLeave;
                SI()(eI) && eI(LI, II)
              })), we(fI, "handleOuterEvent", (function(II) {
                var LI, eI = (0, mI.q)(II),
                  AI = yI()(fI.props, "".concat(eI));
                eI && SI()(AI) && AI(null !== (LI = /.*touch.*/i.test(eI) ? fI.getMouseInfo(II.changedTouches[0]) : fI.getMouseInfo(II)) && void 0 !== LI ? LI : {}, II)
              })), we(fI, "handleClick", (function(II) {
                var LI = fI.getMouseInfo(II);
                if (LI) {
                  var eI = Ce(Ce({}, LI), {}, {
                    isTooltipActive: !0
                  });
                  fI.setState(eI), fI.triggerSyncEvent(eI);
                  var AI = fI.props.onClick;
                  SI()(AI) && AI(eI, II)
                }
              })), we(fI, "handleMouseDown", (function(II) {
                var LI = fI.props.onMouseDown;
                SI()(LI) && LI(fI.getMouseInfo(II), II)
              })), we(fI, "handleMouseUp", (function(II) {
                var LI = fI.props.onMouseUp;
                SI()(LI) && LI(fI.getMouseInfo(II), II)
              })), we(fI, "handleTouchMove", (function(II) {
                null != II.changedTouches && II.changedTouches.length > 0 && fI.throttleTriggeredAfterMouseMove(II.changedTouches[0])
              })), we(fI, "handleTouchStart", (function(II) {
                null != II.changedTouches && II.changedTouches.length > 0 && fI.handleMouseDown(II.changedTouches[0])
              })), we(fI, "handleTouchEnd", (function(II) {
                null != II.changedTouches && II.changedTouches.length > 0 && fI.handleMouseUp(II.changedTouches[0])
              })), we(fI, "handleDoubleClick", (function(II) {
                var LI = fI.props.onDoubleClick;
                SI()(LI) && LI(fI.getMouseInfo(II), II)
              })), we(fI, "handleContextMenu", (function(II) {
                var LI = fI.props.onContextMenu;
                SI()(LI) && LI(fI.getMouseInfo(II), II)
              })), we(fI, "triggerSyncEvent", (function(II) {
                void 0 !== fI.props.syncId && OL.emit(ML, fI.props.syncId, II, fI.eventEmitterSymbol)
              })), we(fI, "applySyncEvent", (function(II) {
                var LI = fI.props,
                  eI = LI.layout,
                  AI = LI.syncMethod,
                  XI = fI.state.updateId,
                  aI = II.dataStartIndex,
                  KI = II.dataEndIndex;
                if (void 0 !== II.dataStartIndex || void 0 !== II.dataEndIndex) fI.setState(Ce({
                  dataStartIndex: aI,
                  dataEndIndex: KI
                }, lI({
                  props: fI.props,
                  dataStartIndex: aI,
                  dataEndIndex: KI,
                  updateId: XI
                }, fI.state)));
                else if (void 0 !== II.activeTooltipIndex) {
                  var SI = II.chartX,
                    GI = II.chartY,
                    uI = II.activeTooltipIndex,
                    yI = fI.state,
                    TI = yI.offset,
                    HI = yI.tooltipTicks;
                  if (!TI) return;
                  if ("function" === typeof AI) uI = AI(HI, II);
                  else if ("value" === AI) {
                    uI = -1;
                    for (var vI = 0; vI < HI.length; vI++)
                      if (HI[vI].value === II.activeLabel) {
                        uI = vI;
                        break
                      }
                  }
                  var cI = Ce(Ce({}, TI), {}, {
                      x: TI.left,
                      y: TI.top
                    }),
                    JI = Math.min(SI, cI.x + cI.width),
                    BI = Math.min(GI, cI.y + cI.height),
                    hI = HI[uI] && HI[uI].value,
                    pI = De(fI.state, fI.props.data, uI),
                    zI = HI[uI] ? {
                      x: "horizontal" === eI ? HI[uI].coordinate : JI,
                      y: "horizontal" === eI ? BI : HI[uI].coordinate
                    } : We;
                  fI.setState(Ce(Ce({}, II), {}, {
                    activeLabel: hI,
                    activeCoordinate: zI,
                    activePayload: pI,
                    activeTooltipIndex: uI
                  }))
                } else fI.setState(II)
              })), we(fI, "renderCursor", (function(II) {
                var eI, XI = fI.state,
                  aI = XI.isTooltipActive,
                  KI = XI.activeCoordinate,
                  SI = XI.activePayload,
                  GI = XI.offset,
                  uI = XI.activeTooltipIndex,
                  yI = XI.tooltipAxisBandSize,
                  TI = fI.getTooltipEventType(),
                  HI = null !== (eI = II.props.active) && void 0 !== eI ? eI : aI,
                  vI = fI.props.layout,
                  cI = II.key || "_recharts-cursor";
                return AI.createElement(ae, {
                  key: cI,
                  activeCoordinate: KI,
                  activePayload: SI,
                  activeTooltipIndex: uI,
                  chartName: LI,
                  element: II,
                  isActive: HI,
                  layout: vI,
                  offset: GI,
                  tooltipAxisBandSize: yI,
                  tooltipEventType: TI
                })
              })), we(fI, "renderPolarAxis", (function(II, LI, eI) {
                var XI = yI()(II, "type.axisType"),
                  aI = yI()(fI.state, "".concat(XI, "Map")),
                  KI = II.type.defaultProps,
                  SI = void 0 !== KI ? Ce(Ce({}, KI), II.props) : II.props,
                  GI = aI && aI[SI["".concat(XI, "Id")]];
                return (0, AI.cloneElement)(II, Ce(Ce({}, GI), {}, {
                  className: (0, JI.c)(XI, GI.className),
                  key: II.key || "".concat(LI, "-").concat(eI),
                  ticks: (0, WI.U)(GI, !0)
                }))
              })), we(fI, "renderPolarGrid", (function(II) {
                var LI = II.props,
                  eI = LI.radialLines,
                  XI = LI.polarAngles,
                  aI = LI.polarRadius,
                  KI = fI.state,
                  SI = KI.radiusAxisMap,
                  GI = KI.angleAxisMap,
                  uI = (0, FI.e)(SI),
                  yI = (0, FI.e)(GI),
                  TI = yI.cx,
                  HI = yI.cy,
                  vI = yI.innerRadius,
                  cI = yI.outerRadius;
                return (0, AI.cloneElement)(II, {
                  polarAngles: Array.isArray(XI) ? XI : (0, WI.U)(yI, !0).map((function(II) {
                    return II.coordinate
                  })),
                  polarRadius: Array.isArray(aI) ? aI : (0, WI.U)(uI, !0).map((function(II) {
                    return II.coordinate
                  })),
                  cx: TI,
                  cy: HI,
                  innerRadius: vI,
                  outerRadius: cI,
                  key: II.key || "polar-grid",
                  radialLines: eI
                })
              })), we(fI, "renderLegend", (function() {
                var II = fI.state.formattedGraphicalItems,
                  LI = fI.props,
                  eI = LI.children,
                  XI = LI.width,
                  aI = LI.height,
                  KI = fI.props.margin || {},
                  SI = XI - (KI.left || 0) - (KI.right || 0),
                  GI = (0, PI.d)({
                    children: eI,
                    formattedGraphicalItems: II,
                    legendWidth: SI,
                    legendContent: TI
                  });
                if (!GI) return null;
                var uI = GI.item,
                  yI = Te(GI, Se);
                return (0, AI.cloneElement)(uI, Ce(Ce({}, yI), {}, {
                  chartWidth: XI,
                  chartHeight: aI,
                  margin: KI,
                  onBBoxUpdate: fI.handleLegendBBoxUpdate
                }))
              })), we(fI, "renderTooltip", (function() {
                var II, LI = fI.props,
                  eI = LI.children,
                  XI = LI.accessibilityLayer,
                  aI = (0, mI.l)(eI, zI.e);
                if (!aI) return null;
                var KI = fI.state,
                  SI = KI.isTooltipActive,
                  GI = KI.activeCoordinate,
                  uI = KI.activePayload,
                  yI = KI.activeLabel,
                  TI = KI.offset,
                  HI = null !== (II = aI.props.active) && void 0 !== II ? II : SI;
                return (0, AI.cloneElement)(aI, {
                  viewBox: Ce(Ce({}, TI), {}, {
                    x: TI.left,
                    y: TI.top
                  }),
                  active: HI,
                  label: yI,
                  payload: HI ? uI : [],
                  coordinate: GI,
                  accessibilityLayer: XI
                })
              })), we(fI, "renderBrush", (function(II) {
                var LI = fI.props,
                  eI = LI.margin,
                  XI = LI.data,
                  aI = fI.state,
                  KI = aI.offset,
                  SI = aI.dataStartIndex,
                  GI = aI.dataEndIndex,
                  uI = aI.updateId;
                return (0, AI.cloneElement)(II, {
                  key: II.key || "_recharts-brush",
                  onChange: (0, WI.j)(fI.handleBrushChange, II.props.onChange),
                  data: XI,
                  x: (0, FI.y)(II.props.x) ? II.props.x : KI.left,
                  y: (0, FI.y)(II.props.y) ? II.props.y : KI.top + KI.height + KI.brushBottom - (eI.bottom || 0),
                  width: (0, FI.y)(II.props.width) ? II.props.width : KI.width,
                  startIndex: SI,
                  endIndex: GI,
                  updateId: "brush-".concat(uI)
                })
              })), we(fI, "renderReferenceElement", (function(II, LI, eI) {
                if (!II) return null;
                var XI = fI.clipPathId,
                  aI = fI.state,
                  KI = aI.xAxisMap,
                  SI = aI.yAxisMap,
                  GI = aI.offset,
                  uI = II.type.defaultProps || {},
                  yI = II.props,
                  TI = yI.xAxisId,
                  HI = void 0 === TI ? uI.xAxisId : TI,
                  vI = yI.yAxisId,
                  cI = void 0 === vI ? uI.yAxisId : vI;
                return (0, AI.cloneElement)(II, {
                  key: II.key || "".concat(LI, "-").concat(eI),
                  xAxis: KI[HI],
                  yAxis: SI[cI],
                  viewBox: {
                    x: GI.left,
                    y: GI.top,
                    width: GI.width,
                    height: GI.height
                  },
                  clipPathId: XI
                })
              })), we(fI, "renderActivePoints", (function(II) {
                var LI = II.item,
                  AI = II.activePoint,
                  XI = II.basePoint,
                  aI = II.childIndex,
                  KI = II.isRange,
                  SI = [],
                  fI = LI.props.key,
                  GI = void 0 !== LI.item.type.defaultProps ? Ce(Ce({}, LI.item.type.defaultProps), LI.item.props) : LI.item.props,
                  uI = GI.activeDot,
                  yI = Ce(Ce({
                    index: aI,
                    dataKey: GI.dataKey,
                    cx: AI.x,
                    cy: AI.y,
                    r: 4,
                    fill: (0, WI.L)(LI.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: AI.payload,
                    value: AI.value
                  }, (0, mI.e)(uI, !1)), (0, NL.m)(uI));
                return SI.push(eI.renderActiveDot(uI, yI, "".concat(fI, "-activePoint-").concat(aI))), XI ? SI.push(eI.renderActiveDot(uI, Ce(Ce({}, yI), {}, {
                  cx: XI.x,
                  cy: XI.y
                }), "".concat(fI, "-basePoint-").concat(aI))) : KI && SI.push(null), SI
              })), we(fI, "renderGraphicChild", (function(II, LI, eI) {
                var XI = fI.filterFormatItem(II, LI, eI);
                if (!XI) return null;
                var KI = fI.getTooltipEventType(),
                  SI = fI.state,
                  GI = SI.isTooltipActive,
                  uI = SI.tooltipAxis,
                  yI = SI.activeTooltipIndex,
                  TI = SI.activeLabel,
                  HI = fI.props.children,
                  vI = (0, mI.l)(HI, zI.e),
                  cI = XI.props,
                  JI = cI.points,
                  BI = cI.isRange,
                  hI = cI.baseLine,
                  pI = void 0 !== XI.item.type.defaultProps ? Ce(Ce({}, XI.item.type.defaultProps), XI.item.props) : XI.item.props,
                  dI = pI.activeDot,
                  CI = pI.hide,
                  wI = pI.activeBar,
                  UI = pI.activeShape,
                  sI = Boolean(!CI && GI && vI && (dI || wI || UI)),
                  lI = {};
                "axis" !== KI && vI && "click" === vI.props.trigger ? lI = {
                  onClick: (0, WI.j)(fI.handleItemMouseEnter, II.props.onClick)
                } : "axis" !== KI && (lI = {
                  onMouseLeave: (0, WI.j)(fI.handleItemMouseLeave, II.props.onMouseLeave),
                  onMouseEnter: (0, WI.j)(fI.handleItemMouseEnter, II.props.onMouseEnter)
                });
                var nI = (0, AI.cloneElement)(II, Ce(Ce({}, XI.props), lI));
                if (sI) {
                  if (!(yI >= 0)) {
                    var DI, OI = (null !== (DI = fI.getItemByXY(fI.state.activeCoordinate)) && void 0 !== DI ? DI : {
                        graphicalItem: nI
                      }).graphicalItem,
                      MI = OI.item,
                      NI = void 0 === MI ? II : MI,
                      ZI = OI.childIndex,
                      jI = Ce(Ce(Ce({}, XI.props), lI), {}, {
                        activeIndex: ZI
                      });
                    return [(0, AI.cloneElement)(NI, jI), null, null]
                  }
                  var QI, iI;
                  if (uI.dataKey && !uI.allowDuplicatedCategory) {
                    var VI = "function" === typeof uI.dataKey ? function(II) {
                      return "function" === typeof uI.dataKey ? uI.dataKey(II.payload) : null
                    } : "payload.".concat(uI.dataKey.toString());
                    QI = (0, FI.d)(JI, VI, TI), iI = BI && hI && (0, FI.d)(hI, VI, TI)
                  } else QI = null === JI || void 0 === JI ? void 0 : JI[yI], iI = BI && hI && hI[yI];
                  if (UI || wI) {
                    var EI = void 0 !== II.props.activeIndex ? II.props.activeIndex : yI;
                    return [(0, AI.cloneElement)(II, Ce(Ce(Ce({}, XI.props), lI), {}, {
                      activeIndex: EI
                    })), null, null]
                  }
                  if (!aI()(QI)) return [nI].concat(he(fI.renderActivePoints({
                    item: XI,
                    activePoint: QI,
                    basePoint: iI,
                    childIndex: yI,
                    isRange: BI
                  })))
                }
                return BI ? [nI, null, null] : [nI, null]
              })), we(fI, "renderCustomized", (function(II, LI, eI) {
                return (0, AI.cloneElement)(II, Ce(Ce({
                  key: "recharts-customized-".concat(eI)
                }, fI.props), fI.state))
              })), we(fI, "renderMap", {
                CartesianGrid: {
                  handler: Fe,
                  once: !0
                },
                ReferenceArea: {
                  handler: fI.renderReferenceElement
                },
                ReferenceLine: {
                  handler: Fe
                },
                ReferenceDot: {
                  handler: fI.renderReferenceElement
                },
                XAxis: {
                  handler: Fe
                },
                YAxis: {
                  handler: Fe
                },
                Brush: {
                  handler: fI.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: fI.renderGraphicChild
                },
                Line: {
                  handler: fI.renderGraphicChild
                },
                Area: {
                  handler: fI.renderGraphicChild
                },
                Radar: {
                  handler: fI.renderGraphicChild
                },
                RadialBar: {
                  handler: fI.renderGraphicChild
                },
                Scatter: {
                  handler: fI.renderGraphicChild
                },
                Pie: {
                  handler: fI.renderGraphicChild
                },
                Funnel: {
                  handler: fI.renderGraphicChild
                },
                Tooltip: {
                  handler: fI.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: fI.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: fI.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: fI.renderPolarAxis
                },
                Customized: {
                  handler: fI.renderCustomized
                }
              }), fI.clipPathId = "".concat(null !== (XI = II.id) && void 0 !== XI ? XI : (0, FI.H)("recharts"), "-clip"), fI.throttleTriggeredAfterMouseMove = cI()(fI.triggeredAfterMouseMove, null !== (KI = II.throttleDelay) && void 0 !== KI ? KI : 1e3 / 60), fI.state = {}, fI
            }
            return function(II, LI) {
              if ("function" !== typeof LI && null !== LI) throw new TypeError("Super expression must either be null or a function");
              II.prototype = Object.create(LI && LI.prototype, {
                constructor: {
                  value: II,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(II, "prototype", {
                writable: !1
              }), LI && Be(II, LI)
            }(eI, II), XI = eI, fI = [{
              key: "componentDidMount",
              value: function() {
                var II, LI;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (II = this.props.margin.left) && void 0 !== II ? II : 0,
                    top: null !== (LI = this.props.margin.top) && void 0 !== LI ? LI : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var II = this.props,
                  LI = II.children,
                  eI = II.data,
                  AI = II.height,
                  XI = II.layout,
                  aI = (0, mI.l)(LI, zI.e);
                if (aI) {
                  var KI = aI.props.defaultIndex;
                  if (!("number" !== typeof KI || KI < 0 || KI > this.state.tooltipTicks.length - 1)) {
                    var SI = this.state.tooltipTicks[KI] && this.state.tooltipTicks[KI].value,
                      fI = De(this.state, eI, KI, SI),
                      GI = this.state.tooltipTicks[KI].coordinate,
                      uI = (this.state.offset.top + AI) / 2,
                      yI = "horizontal" === XI ? {
                        x: GI,
                        y: uI
                      } : {
                        y: GI,
                        x: uI
                      },
                      TI = this.state.formattedGraphicalItems.find((function(II) {
                        return "Scatter" === II.item.type.name
                      }));
                    TI && (yI = Ce(Ce({}, yI), TI.props.points[KI].tooltipPosition), fI = TI.props.points[KI].tooltipPayload);
                    var HI = {
                      activeTooltipIndex: KI,
                      isTooltipActive: !0,
                      activeLabel: SI,
                      activePayload: fI,
                      activeCoordinate: yI
                    };
                    this.setState(HI), this.renderCursor(aI), this.accessibilityManager.setIndex(KI)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(II, LI) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== LI.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== II.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== II.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (eI = this.props.margin.left) && void 0 !== eI ? eI : 0,
                    top: null !== (AI = this.props.margin.top) && void 0 !== AI ? AI : 0
                  }
                }), null) : null;
                var eI, AI
              }
            }, {
              key: "componentDidUpdate",
              value: function(II) {
                (0, mI.x)([(0, mI.l)(II.children, zI.e)], [(0, mI.l)(this.props.children, zI.e)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var II = (0, mI.l)(this.props.children, zI.e);
                if (II && "boolean" === typeof II.props.shared) {
                  var LI = II.props.shared ? "axis" : "item";
                  return GI.indexOf(LI) >= 0 ? LI : KI
                }
                return KI
              }
            }, {
              key: "getMouseInfo",
              value: function(II) {
                if (!this.container) return null;
                var LI = this.container,
                  eI = LI.getBoundingClientRect(),
                  AI = (0, gI.d)(eI),
                  XI = {
                    chartX: Math.round(II.pageX - AI.left),
                    chartY: Math.round(II.pageY - AI.top)
                  },
                  aI = eI.width / LI.offsetWidth || 1,
                  KI = this.inRange(XI.chartX, XI.chartY, aI);
                if (!KI) return null;
                var SI = this.state,
                  fI = SI.xAxisMap,
                  GI = SI.yAxisMap,
                  uI = this.getTooltipEventType(),
                  yI = Oe(this.state, this.props.data, this.props.layout, KI);
                if ("axis" !== uI && fI && GI) {
                  var TI = (0, FI.e)(fI).scale,
                    HI = (0, FI.e)(GI).scale,
                    vI = TI && TI.invert ? TI.invert(XI.chartX) : null,
                    cI = HI && HI.invert ? HI.invert(XI.chartY) : null;
                  return Ce(Ce({}, XI), {}, {
                    xValue: vI,
                    yValue: cI
                  }, yI)
                }
                return yI ? Ce(Ce({}, XI), yI) : null
              }
            }, {
              key: "inRange",
              value: function(II, LI) {
                var eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  AI = this.props.layout,
                  XI = II / eI,
                  aI = LI / eI;
                if ("horizontal" === AI || "vertical" === AI) {
                  var KI = this.state.offset;
                  return XI >= KI.left && XI <= KI.left + KI.width && aI >= KI.top && aI <= KI.top + KI.height ? {
                    x: XI,
                    y: aI
                  } : null
                }
                var SI = this.state,
                  fI = SI.angleAxisMap,
                  GI = SI.radiusAxisMap;
                if (fI && GI) {
                  var uI = (0, FI.e)(fI);
                  return (0, lL.i)({
                    x: XI,
                    y: aI
                  }, uI)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var II = this.props.children,
                  LI = this.getTooltipEventType(),
                  eI = (0, mI.l)(II, zI.e),
                  AI = {};
                return eI && "axis" === LI && (AI = "click" === eI.props.trigger ? {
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
                }), Ce(Ce({}, (0, NL.m)(this.props, this.handleOuterEvent)), AI)
              }
            }, {
              key: "addListener",
              value: function() {
                OL.on(ML, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                OL.removeListener(ML, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(II, LI, eI) {
                for (var AI = this.state.formattedGraphicalItems, XI = 0, aI = AI.length; XI < aI; XI++) {
                  var KI = AI[XI];
                  if (KI.item === II || KI.props.key === II.key || LI === (0, mI.n)(KI.item.type) && eI === KI.childIndex) return KI
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var II = this.clipPathId,
                  LI = this.state.offset,
                  eI = LI.left,
                  XI = LI.top,
                  aI = LI.height,
                  KI = LI.width;
                return AI.createElement("defs", null, AI.createElement("clipPath", {
                  id: II
                }, AI.createElement("rect", {
                  x: eI,
                  y: XI,
                  height: aI,
                  width: KI
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var II = this.state.xAxisMap;
                return II ? Object.entries(II).reduce((function(II, LI) {
                  var eI = ye(LI, 2),
                    AI = eI[0],
                    XI = eI[1];
                  return Ce(Ce({}, II), {}, we({}, AI, XI.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var II = this.state.yAxisMap;
                return II ? Object.entries(II).reduce((function(II, LI) {
                  var eI = ye(LI, 2),
                    AI = eI[0],
                    XI = eI[1];
                  return Ce(Ce({}, II), {}, we({}, AI, XI.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(II) {
                var LI;
                return null === (LI = this.state.xAxisMap) || void 0 === LI || null === (LI = LI[II]) || void 0 === LI ? void 0 : LI.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(II) {
                var LI;
                return null === (LI = this.state.yAxisMap) || void 0 === LI || null === (LI = LI[II]) || void 0 === LI ? void 0 : LI.scale
              }
            }, {
              key: "getItemByXY",
              value: function(II) {
                var LI = this.state,
                  eI = LI.formattedGraphicalItems,
                  AI = LI.activeItem;
                if (eI && eI.length)
                  for (var XI = 0, aI = eI.length; XI < aI; XI++) {
                    var KI = eI[XI],
                      SI = KI.props,
                      fI = KI.item,
                      GI = void 0 !== fI.type.defaultProps ? Ce(Ce({}, fI.type.defaultProps), fI.props) : fI.props,
                      uI = (0, mI.n)(fI.type);
                    if ("Bar" === uI) {
                      var yI = (SI.data || []).find((function(LI) {
                        return (0, wI.c)(II, LI)
                      }));
                      if (yI) return {
                        graphicalItem: KI,
                        payload: yI
                      }
                    } else if ("RadialBar" === uI) {
                      var TI = (SI.data || []).find((function(LI) {
                        return (0, lL.i)(II, LI)
                      }));
                      if (TI) return {
                        graphicalItem: KI,
                        payload: TI
                      }
                    } else if ((0, EL.f)(KI, AI) || (0, EL.j)(KI, AI) || (0, EL.n)(KI, AI)) {
                      var HI = (0, EL.e)({
                          graphicalItem: KI,
                          activeTooltipItem: AI,
                          itemData: GI.data
                        }),
                        vI = void 0 === GI.activeIndex ? HI : GI.activeIndex;
                      return {
                        graphicalItem: Ce(Ce({}, KI), {}, {
                          childIndex: vI
                        }),
                        payload: (0, EL.n)(KI, AI) ? GI.data[HI] : KI.props.data[HI]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var II = this;
                if (!(0, mI.G)(this)) return null;
                var LI, eI, XI = this.props,
                  aI = XI.children,
                  KI = XI.className,
                  SI = XI.width,
                  fI = XI.height,
                  GI = XI.style,
                  uI = XI.compact,
                  yI = XI.title,
                  TI = XI.desc,
                  HI = Te(XI, fe),
                  vI = (0, mI.e)(HI, !1);
                if (uI) return AI.createElement(Ke.c, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, AI.createElement(hI.e, ue({}, vI, {
                  width: SI,
                  height: fI,
                  title: yI,
                  desc: TI
                }), this.renderClipPath(), (0, mI.E)(aI, this.renderMap)));
                this.props.accessibilityLayer && (vI.tabIndex = null !== (LI = this.props.tabIndex) && void 0 !== LI ? LI : 0, vI.role = null !== (eI = this.props.role) && void 0 !== eI ? eI : "application", vI.onKeyDown = function(LI) {
                  II.accessibilityManager.keyboardEvent(LI)
                }, vI.onFocus = function() {
                  II.accessibilityManager.focus()
                });
                var cI = this.parseEventsOfWrapper();
                return AI.createElement(Ke.c, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, AI.createElement("div", ue({
                  className: (0, JI.c)("recharts-wrapper", KI),
                  style: Ce({
                    position: "relative",
                    cursor: "default",
                    width: SI,
                    height: fI
                  }, GI)
                }, cI, {
                  ref: function(LI) {
                    II.container = LI
                  }
                }), AI.createElement(hI.e, ue({}, vI, {
                  width: SI,
                  height: fI,
                  title: yI,
                  desc: TI,
                  style: se
                }), this.renderClipPath(), (0, mI.E)(aI, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], fI && He(XI.prototype, fI), uI && He(XI, uI), Object.defineProperty(XI, "prototype", {
              writable: !1
            }), XI;
            var XI, fI, uI
          }(AI.Component);
        we(nI, "displayName", LI), we(nI, "defaultProps", Ce({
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
        }, UI)), we(nI, "getDerivedStateFromProps", (function(II, LI) {
          var eI = II.dataKey,
            AI = II.data,
            XI = II.children,
            KI = II.width,
            SI = II.height,
            fI = II.layout,
            GI = II.stackOffset,
            uI = II.margin,
            yI = LI.dataStartIndex,
            TI = LI.dataEndIndex;
          if (void 0 === LI.updateId) {
            var HI = Ze(II);
            return Ce(Ce(Ce({}, HI), {}, {
              updateId: 0
            }, lI(Ce(Ce({
              props: II
            }, HI), {}, {
              updateId: 0
            }), LI)), {}, {
              prevDataKey: eI,
              prevData: AI,
              prevWidth: KI,
              prevHeight: SI,
              prevLayout: fI,
              prevStackOffset: GI,
              prevMargin: uI,
              prevChildren: XI
            })
          }
          if (eI !== LI.prevDataKey || AI !== LI.prevData || KI !== LI.prevWidth || SI !== LI.prevHeight || fI !== LI.prevLayout || GI !== LI.prevStackOffset || !(0, nL.d)(uI, LI.prevMargin)) {
            var vI = Ze(II),
              cI = {
                chartX: LI.chartX,
                chartY: LI.chartY,
                isTooltipActive: LI.isTooltipActive
              },
              JI = Ce(Ce({}, Oe(LI, AI, fI)), {}, {
                updateId: LI.updateId + 1
              }),
              BI = Ce(Ce(Ce({}, vI), cI), JI);
            return Ce(Ce(Ce({}, BI), lI(Ce({
              props: II
            }, BI), LI)), {}, {
              prevDataKey: eI,
              prevData: AI,
              prevWidth: KI,
              prevHeight: SI,
              prevLayout: fI,
              prevStackOffset: GI,
              prevMargin: uI,
              prevChildren: XI
            })
          }
          if (!(0, mI.x)(XI, LI.prevChildren)) {
            var hI, pI, zI, dI, CI = (0, mI.l)(XI, tI),
              wI = CI && null !== (hI = null === (pI = CI.props) || void 0 === pI ? void 0 : pI.startIndex) && void 0 !== hI ? hI : yI,
              UI = CI && null !== (zI = null === (dI = CI.props) || void 0 === dI ? void 0 : dI.endIndex) && void 0 !== zI ? zI : TI,
              sI = wI !== yI || UI !== TI,
              WI = !aI()(AI) && !sI ? LI.updateId : LI.updateId + 1;
            return Ce(Ce({
              updateId: WI
            }, lI(Ce(Ce({
              props: II
            }, LI), {}, {
              updateId: WI,
              dataStartIndex: wI,
              dataEndIndex: UI
            }), LI)), {}, {
              prevChildren: XI,
              dataStartIndex: wI,
              dataEndIndex: UI
            })
          }
          return null
        })), we(nI, "renderActiveDot", (function(II, LI, eI) {
          var XI;
          return XI = (0, AI.isValidElement)(II) ? (0, AI.cloneElement)(II, LI) : SI()(II) ? II(LI) : AI.createElement(CI.d, LI), AI.createElement(pI.c, {
            className: "recharts-active-dot",
            key: eI
          }, XI)
        }));
        var DI = (0, AI.forwardRef)((function(II, LI) {
          return AI.createElement(nI, ue({}, II, {
            ref: LI
          }))
        }));
        return DI.displayName = nI.displayName, DI
      }
  },
  9133: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI
    });
    var AI = function(II) {
      return null
    };
    AI.displayName = "Cell"
  },
  9072: (II, LI, eI) => {
    eI.d(LI, {
      b: () => lI
    });
    var AI = eI(73),
      XI = eI(8293),
      aI = eI.n(XI),
      KI = eI(8156),
      SI = eI.n(KI),
      fI = eI(7987),
      GI = eI.n(fI),
      uI = eI(7970),
      yI = eI(8957),
      TI = eI(8299),
      HI = eI(8056),
      vI = eI(9077);

    function cI(II) {
      return cI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, cI(II)
    }
    var JI = ["offset"];

    function BI(II) {
      return function(II) {
        if (Array.isArray(II)) return hI(II)
      }(II) || function(II) {
        if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || function(II, LI) {
        if (!II) return;
        if ("string" === typeof II) return hI(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        "Object" === eI && II.constructor && (eI = II.constructor.name);
        if ("Map" === eI || "Set" === eI) return Array.from(II);
        if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return hI(II, LI)
      }(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hI(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }

    function pI(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if (Object.prototype.hasOwnProperty.call(II, AI)) {
            if (LI.indexOf(AI) >= 0) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }

    function zI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function dI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? zI(Object(eI), !0).forEach((function(LI) {
          CI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : zI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function CI(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != cI(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != cI(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == cI(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function wI() {
      return wI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, wI.apply(this, arguments)
    }
    var mI = function(II) {
        var LI = II.value,
          eI = II.formatter,
          AI = aI()(II.children) ? LI : II.children;
        return SI()(eI) ? eI(AI) : AI
      },
      UI = function(II, LI, eI) {
        var XI, KI, SI = II.position,
          fI = II.viewBox,
          GI = II.offset,
          yI = II.className,
          TI = fI,
          cI = TI.cx,
          JI = TI.cy,
          BI = TI.innerRadius,
          hI = TI.outerRadius,
          pI = TI.startAngle,
          zI = TI.endAngle,
          dI = TI.clockWise,
          CI = (BI + hI) / 2,
          mI = function(II, LI) {
            return (0, HI.D)(LI - II) * Math.min(Math.abs(LI - II), 360)
          }(pI, zI),
          UI = mI >= 0 ? 1 : -1;
        "insideStart" === SI ? (XI = pI + UI * GI, KI = dI) : "insideEnd" === SI ? (XI = zI - UI * GI, KI = !dI) : "end" === SI && (XI = zI + UI * GI, KI = dI), KI = mI <= 0 ? KI : !KI;
        var sI = (0, vI.j)(cI, JI, CI, XI),
          WI = (0, vI.j)(cI, JI, CI, XI + 359 * (KI ? 1 : -1)),
          FI = "M".concat(sI.x, ",").concat(sI.y, "\n    A").concat(CI, ",").concat(CI, ",0,1,").concat(KI ? 0 : 1, ",\n    ").concat(WI.x, ",").concat(WI.y),
          lI = aI()(II.id) ? (0, HI.H)("recharts-radial-line-") : II.id;
        return AI.createElement("text", wI({}, eI, {
          dominantBaseline: "central",
          className: (0, uI.c)("recharts-radial-bar-label", yI)
        }), AI.createElement("defs", null, AI.createElement("path", {
          id: lI,
          d: FI
        })), AI.createElement("textPath", {
          xlinkHref: "#".concat(lI)
        }, LI))
      },
      sI = function(II) {
        var LI = II.viewBox,
          eI = II.offset,
          AI = II.position,
          XI = LI,
          aI = XI.cx,
          KI = XI.cy,
          SI = XI.innerRadius,
          fI = XI.outerRadius,
          GI = (XI.startAngle + XI.endAngle) / 2;
        if ("outside" === AI) {
          var uI = (0, vI.j)(aI, KI, fI + eI, GI),
            yI = uI.x;
          return {
            x: yI,
            y: uI.y,
            textAnchor: yI >= aI ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === AI) return {
          x: aI,
          y: KI,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === AI) return {
          x: aI,
          y: KI,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === AI) return {
          x: aI,
          y: KI,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var TI = (SI + fI) / 2,
          HI = (0, vI.j)(aI, KI, TI, GI);
        return {
          x: HI.x,
          y: HI.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      WI = function(II) {
        var LI = II.viewBox,
          eI = II.parentViewBox,
          AI = II.offset,
          XI = II.position,
          aI = LI,
          KI = aI.x,
          SI = aI.y,
          fI = aI.width,
          uI = aI.height,
          yI = uI >= 0 ? 1 : -1,
          TI = yI * AI,
          vI = yI > 0 ? "end" : "start",
          cI = yI > 0 ? "start" : "end",
          JI = fI >= 0 ? 1 : -1,
          BI = JI * AI,
          hI = JI > 0 ? "end" : "start",
          pI = JI > 0 ? "start" : "end";
        if ("top" === XI) return dI(dI({}, {
          x: KI + fI / 2,
          y: SI - yI * AI,
          textAnchor: "middle",
          verticalAnchor: vI
        }), eI ? {
          height: Math.max(SI - eI.y, 0),
          width: fI
        } : {});
        if ("bottom" === XI) return dI(dI({}, {
          x: KI + fI / 2,
          y: SI + uI + TI,
          textAnchor: "middle",
          verticalAnchor: cI
        }), eI ? {
          height: Math.max(eI.y + eI.height - (SI + uI), 0),
          width: fI
        } : {});
        if ("left" === XI) {
          var zI = {
            x: KI - BI,
            y: SI + uI / 2,
            textAnchor: hI,
            verticalAnchor: "middle"
          };
          return dI(dI({}, zI), eI ? {
            width: Math.max(zI.x - eI.x, 0),
            height: uI
          } : {})
        }
        if ("right" === XI) {
          var CI = {
            x: KI + fI + BI,
            y: SI + uI / 2,
            textAnchor: pI,
            verticalAnchor: "middle"
          };
          return dI(dI({}, CI), eI ? {
            width: Math.max(eI.x + eI.width - CI.x, 0),
            height: uI
          } : {})
        }
        var wI = eI ? {
          width: fI,
          height: uI
        } : {};
        return "insideLeft" === XI ? dI({
          x: KI + BI,
          y: SI + uI / 2,
          textAnchor: pI,
          verticalAnchor: "middle"
        }, wI) : "insideRight" === XI ? dI({
          x: KI + fI - BI,
          y: SI + uI / 2,
          textAnchor: hI,
          verticalAnchor: "middle"
        }, wI) : "insideTop" === XI ? dI({
          x: KI + fI / 2,
          y: SI + TI,
          textAnchor: "middle",
          verticalAnchor: cI
        }, wI) : "insideBottom" === XI ? dI({
          x: KI + fI / 2,
          y: SI + uI - TI,
          textAnchor: "middle",
          verticalAnchor: vI
        }, wI) : "insideTopLeft" === XI ? dI({
          x: KI + BI,
          y: SI + TI,
          textAnchor: pI,
          verticalAnchor: cI
        }, wI) : "insideTopRight" === XI ? dI({
          x: KI + fI - BI,
          y: SI + TI,
          textAnchor: hI,
          verticalAnchor: cI
        }, wI) : "insideBottomLeft" === XI ? dI({
          x: KI + BI,
          y: SI + uI - TI,
          textAnchor: pI,
          verticalAnchor: vI
        }, wI) : "insideBottomRight" === XI ? dI({
          x: KI + fI - BI,
          y: SI + uI - TI,
          textAnchor: hI,
          verticalAnchor: vI
        }, wI) : GI()(XI) && ((0, HI.y)(XI.x) || (0, HI.B)(XI.x)) && ((0, HI.y)(XI.y) || (0, HI.B)(XI.y)) ? dI({
          x: KI + (0, HI.k)(XI.x, fI),
          y: SI + (0, HI.k)(XI.y, uI),
          textAnchor: "end",
          verticalAnchor: "end"
        }, wI) : dI({
          x: KI + fI / 2,
          y: SI + uI / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, wI)
      },
      FI = function(II) {
        return "cx" in II && (0, HI.y)(II.cx)
      };

    function lI(II) {
      var LI, eI = II.offset,
        XI = dI({
          offset: void 0 === eI ? 5 : eI
        }, pI(II, JI)),
        KI = XI.viewBox,
        fI = XI.position,
        GI = XI.value,
        HI = XI.children,
        vI = XI.content,
        cI = XI.className,
        BI = void 0 === cI ? "" : cI,
        hI = XI.textBreakAll;
      if (!KI || aI()(GI) && aI()(HI) && !(0, AI.isValidElement)(vI) && !SI()(vI)) return null;
      if ((0, AI.isValidElement)(vI)) return (0, AI.cloneElement)(vI, XI);
      if (SI()(vI)) {
        if (LI = (0, AI.createElement)(vI, XI), (0, AI.isValidElement)(LI)) return LI
      } else LI = mI(XI);
      var zI = FI(KI),
        CI = (0, TI.e)(XI, !0);
      if (zI && ("insideStart" === fI || "insideEnd" === fI || "end" === fI)) return UI(XI, LI, CI);
      var lI = zI ? sI(XI) : WI(XI);
      return AI.createElement(yI.d, wI({
        className: (0, uI.c)("recharts-label", BI)
      }, CI, lI, {
        breakAll: hI
      }), LI)
    }
    lI.displayName = "Label";
    var nI = function(II) {
      var LI = II.cx,
        eI = II.cy,
        AI = II.angle,
        XI = II.startAngle,
        aI = II.endAngle,
        KI = II.r,
        SI = II.radius,
        fI = II.innerRadius,
        GI = II.outerRadius,
        uI = II.x,
        yI = II.y,
        TI = II.top,
        vI = II.left,
        cI = II.width,
        JI = II.height,
        BI = II.clockWise,
        hI = II.labelViewBox;
      if (hI) return hI;
      if ((0, HI.y)(cI) && (0, HI.y)(JI)) {
        if ((0, HI.y)(uI) && (0, HI.y)(yI)) return {
          x: uI,
          y: yI,
          width: cI,
          height: JI
        };
        if ((0, HI.y)(TI) && (0, HI.y)(vI)) return {
          x: TI,
          y: vI,
          width: cI,
          height: JI
        }
      }
      return (0, HI.y)(uI) && (0, HI.y)(yI) ? {
        x: uI,
        y: yI,
        width: 0,
        height: 0
      } : (0, HI.y)(LI) && (0, HI.y)(eI) ? {
        cx: LI,
        cy: eI,
        startAngle: XI || AI || 0,
        endAngle: aI || AI || 0,
        innerRadius: fI || 0,
        outerRadius: GI || SI || KI || 0,
        clockWise: BI
      } : II.viewBox ? II.viewBox : {}
    };
    lI.parseViewBox = nI, lI.renderCallByParent = function(II, LI) {
      var eI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!II || !II.children && eI && !II.label) return null;
      var XI = II.children,
        aI = nI(II),
        KI = (0, TI.i)(XI, lI).map((function(II, eI) {
          return (0, AI.cloneElement)(II, {
            viewBox: LI || aI,
            key: "label-".concat(eI)
          })
        }));
      if (!eI) return KI;
      var fI = function(II, LI) {
        return II ? !0 === II ? AI.createElement(lI, {
          key: "label-implicit",
          viewBox: LI
        }) : (0, HI.w)(II) ? AI.createElement(lI, {
          key: "label-implicit",
          viewBox: LI,
          value: II
        }) : (0, AI.isValidElement)(II) ? II.type === lI ? (0, AI.cloneElement)(II, {
          key: "label-implicit",
          viewBox: LI
        }) : AI.createElement(lI, {
          key: "label-implicit",
          content: II,
          viewBox: LI
        }) : SI()(II) ? AI.createElement(lI, {
          key: "label-implicit",
          content: II,
          viewBox: LI
        }) : GI()(II) ? AI.createElement(lI, wI({
          viewBox: LI
        }, II, {
          key: "label-implicit"
        })) : null : null
      }(II.label, LI || aI);
      return [fI].concat(BI(KI))
    }
  },
  9139: (II, LI, eI) => {
    eI.d(LI, {
      c: () => WI
    });
    var AI = eI(73),
      XI = eI(8293),
      aI = eI.n(XI),
      KI = eI(7987),
      SI = eI.n(KI),
      fI = eI(8156),
      GI = eI.n(fI),
      uI = eI(9142),
      yI = eI.n(uI),
      TI = eI(9072),
      HI = eI(8811),
      vI = eI(8299),
      cI = eI(8972);

    function JI(II) {
      return JI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, JI(II)
    }
    var BI = ["valueAccessor"],
      hI = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function pI(II) {
      return function(II) {
        if (Array.isArray(II)) return zI(II)
      }(II) || function(II) {
        if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || function(II, LI) {
        if (!II) return;
        if ("string" === typeof II) return zI(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        "Object" === eI && II.constructor && (eI = II.constructor.name);
        if ("Map" === eI || "Set" === eI) return Array.from(II);
        if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return zI(II, LI)
      }(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function zI(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }

    function dI() {
      return dI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, dI.apply(this, arguments)
    }

    function CI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function wI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? CI(Object(eI), !0).forEach((function(LI) {
          mI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : CI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function mI(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != JI(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != JI(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == JI(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function UI(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if (Object.prototype.hasOwnProperty.call(II, AI)) {
            if (LI.indexOf(AI) >= 0) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }
    var sI = function(II) {
      return Array.isArray(II.value) ? yI()(II.value) : II.value
    };

    function WI(II) {
      var LI = II.valueAccessor,
        eI = void 0 === LI ? sI : LI,
        XI = UI(II, BI),
        KI = XI.data,
        SI = XI.dataKey,
        fI = XI.clockWise,
        GI = XI.id,
        uI = XI.textBreakAll,
        yI = UI(XI, hI);
      return KI && KI.length ? AI.createElement(HI.c, {
        className: "recharts-label-list"
      }, KI.map((function(II, LI) {
        var XI = aI()(SI) ? eI(II, LI) : (0, cI._)(II && II.payload, SI),
          KI = aI()(GI) ? {} : {
            id: "".concat(GI, "-").concat(LI)
          };
        return AI.createElement(TI.b, dI({}, (0, vI.e)(II, !0), yI, KI, {
          parentViewBox: II.parentViewBox,
          value: XI,
          textBreakAll: uI,
          viewBox: TI.b.parseViewBox(aI()(fI) ? II : wI(wI({}, II), {}, {
            clockWise: fI
          })),
          key: "label-".concat(LI),
          index: LI
        }))
      }))) : null
    }
    WI.displayName = "LabelList", WI.renderCallByParent = function(II, LI) {
      var eI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!II || !II.children && eI && !II.label) return null;
      var XI = II.children,
        aI = (0, vI.i)(XI, WI).map((function(II, eI) {
          return (0, AI.cloneElement)(II, {
            data: LI,
            key: "labelList-".concat(eI)
          })
        }));
      return eI ? [function(II, LI) {
        return II ? !0 === II ? AI.createElement(WI, {
          key: "labelList-implicit",
          data: LI
        }) : AI.isValidElement(II) || GI()(II) ? AI.createElement(WI, {
          key: "labelList-implicit",
          data: LI,
          content: II
        }) : SI()(II) ? AI.createElement(WI, dI({
          data: LI
        }, II, {
          key: "labelList-implicit"
        })) : null : null
      }(II.label, LI)].concat(pI(aI)) : aI
    }
  },
  8876: (II, LI, eI) => {
    eI.d(LI, {
      e: () => iI
    });
    var AI = eI(73),
      XI = eI(8156),
      aI = eI.n(XI),
      KI = eI(7970),
      SI = eI(8296),
      fI = eI(8803),
      GI = eI(8879),
      uI = eI(8326);

    function yI(II) {
      return yI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, yI(II)
    }

    function TI() {
      return TI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, TI.apply(this, arguments)
    }

    function HI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function vI(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, zI(AI.key), AI)
      }
    }

    function cI(II, LI, eI) {
      return LI = BI(LI),
        function(II, LI) {
          if (LI && ("object" === yI(LI) || "function" === typeof LI)) return LI;
          if (void 0 !== LI) throw new TypeError("Derived constructors may only return object or undefined");
          return function(II) {
            if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return II
          }(II)
        }(II, JI() ? Reflect.construct(LI, eI || [], BI(II).constructor) : LI.apply(II, eI))
    }

    function JI() {
      try {
        var II = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (II) {}
      return (JI = function() {
        return !!II
      })()
    }

    function BI(II) {
      return BI = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, BI(II)
    }

    function hI(II, LI) {
      return hI = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(II, LI) {
        return II.__proto__ = LI, II
      }, hI(II, LI)
    }

    function pI(II, LI, eI) {
      return (LI = zI(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function zI(II) {
      var LI = function(II, LI) {
        if ("object" != yI(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != yI(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == yI(LI) ? LI : LI + ""
    }
    var dI = 32,
      CI = function(II) {
        function LI() {
          return function(II, LI) {
            if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
          }(this, LI), cI(this, LI, arguments)
        }
        return function(II, LI) {
          if ("function" !== typeof LI && null !== LI) throw new TypeError("Super expression must either be null or a function");
          II.prototype = Object.create(LI && LI.prototype, {
            constructor: {
              value: II,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(II, "prototype", {
            writable: !1
          }), LI && hI(II, LI)
        }(LI, II), eI = LI, XI = [{
          key: "renderIcon",
          value: function(II) {
            var LI = this.props.inactiveColor,
              eI = 16,
              XI = dI / 6,
              aI = dI / 3,
              KI = II.inactive ? LI : II.color;
            if ("plainline" === II.type) return AI.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: KI,
              strokeDasharray: II.payload.strokeDasharray,
              x1: 0,
              y1: eI,
              x2: dI,
              y2: eI,
              className: "recharts-legend-icon"
            });
            if ("line" === II.type) return AI.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: KI,
              d: "M0,".concat(eI, "h").concat(aI, "\n            A").concat(XI, ",").concat(XI, ",0,1,1,").concat(2 * aI, ",").concat(eI, "\n            H").concat(dI, "M").concat(2 * aI, ",").concat(eI, "\n            A").concat(XI, ",").concat(XI, ",0,1,1,").concat(aI, ",").concat(eI),
              className: "recharts-legend-icon"
            });
            if ("rect" === II.type) return AI.createElement("path", {
              stroke: "none",
              fill: KI,
              d: "M0,".concat(4, "h").concat(dI, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (AI.isValidElement(II.legendIcon)) {
              var SI = function(II) {
                for (var LI = 1; LI < arguments.length; LI++) {
                  var eI = null != arguments[LI] ? arguments[LI] : {};
                  LI % 2 ? HI(Object(eI), !0).forEach((function(LI) {
                    pI(II, LI, eI[LI])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : HI(Object(eI)).forEach((function(LI) {
                    Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
                  }))
                }
                return II
              }({}, II);
              return delete SI.legendIcon, AI.cloneElement(II.legendIcon, SI)
            }
            return AI.createElement(GI.d, {
              fill: KI,
              cx: eI,
              cy: eI,
              size: dI,
              sizeType: "diameter",
              type: II.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var II = this,
              LI = this.props,
              eI = LI.payload,
              XI = LI.iconSize,
              GI = LI.layout,
              yI = LI.formatter,
              HI = LI.inactiveColor,
              vI = {
                x: 0,
                y: 0,
                width: dI,
                height: dI
              },
              cI = {
                display: "horizontal" === GI ? "inline-block" : "block",
                marginRight: 10
              },
              JI = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return eI.map((function(LI, eI) {
              var GI = LI.formatter || yI,
                BI = (0, KI.c)(pI(pI({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(eI), !0), "inactive", LI.inactive));
              if ("none" === LI.type) return null;
              var hI = aI()(LI.value) ? null : LI.value;
              (0, SI.e)(!aI()(LI.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var zI = LI.inactive ? HI : LI.color;
              return AI.createElement("li", TI({
                className: BI,
                style: cI,
                key: "legend-item-".concat(eI)
              }, (0, uI.q)(II.props, LI, eI)), AI.createElement(fI.e, {
                width: XI,
                height: XI,
                viewBox: vI,
                style: JI
              }, II.renderIcon(LI)), AI.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: zI
                }
              }, GI ? GI(hI, LI, eI) : hI))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var II = this.props,
              LI = II.payload,
              eI = II.layout,
              XI = II.align;
            if (!LI || !LI.length) return null;
            var aI = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === eI ? XI : "left"
            };
            return AI.createElement("ul", {
              className: "recharts-default-legend",
              style: aI
            }, this.renderItems())
          }
        }], XI && vI(eI.prototype, XI), yI && vI(eI, yI), Object.defineProperty(eI, "prototype", {
          writable: !1
        }), eI;
        var eI, XI, yI
      }(AI.PureComponent);
    pI(CI, "displayName", "Legend"), pI(CI, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var wI = eI(8056),
      mI = eI(8827);

    function UI(II) {
      return UI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, UI(II)
    }
    var sI = ["ref"];

    function WI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function FI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? WI(Object(eI), !0).forEach((function(LI) {
          NI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : WI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function lI(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, ZI(AI.key), AI)
      }
    }

    function nI(II, LI, eI) {
      return LI = OI(LI),
        function(II, LI) {
          if (LI && ("object" === UI(LI) || "function" === typeof LI)) return LI;
          if (void 0 !== LI) throw new TypeError("Derived constructors may only return object or undefined");
          return function(II) {
            if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return II
          }(II)
        }(II, DI() ? Reflect.construct(LI, eI || [], OI(II).constructor) : LI.apply(II, eI))
    }

    function DI() {
      try {
        var II = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (II) {}
      return (DI = function() {
        return !!II
      })()
    }

    function OI(II) {
      return OI = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, OI(II)
    }

    function MI(II, LI) {
      return MI = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(II, LI) {
        return II.__proto__ = LI, II
      }, MI(II, LI)
    }

    function NI(II, LI, eI) {
      return (LI = ZI(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function ZI(II) {
      var LI = function(II, LI) {
        if ("object" != UI(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != UI(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == UI(LI) ? LI : LI + ""
    }

    function jI(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if (Object.prototype.hasOwnProperty.call(II, AI)) {
            if (LI.indexOf(AI) >= 0) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }

    function QI(II) {
      return II.value
    }
    var iI = function(II) {
      function LI() {
        var II;
        ! function(II, LI) {
          if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
        }(this, LI);
        for (var eI = arguments.length, AI = new Array(eI), XI = 0; XI < eI; XI++) AI[XI] = arguments[XI];
        return NI(II = nI(this, LI, [].concat(AI)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), II
      }
      return function(II, LI) {
        if ("function" !== typeof LI && null !== LI) throw new TypeError("Super expression must either be null or a function");
        II.prototype = Object.create(LI && LI.prototype, {
          constructor: {
            value: II,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(II, "prototype", {
          writable: !1
        }), LI && MI(II, LI)
      }(LI, II), eI = LI, aI = [{
        key: "getWithHeight",
        value: function(II, LI) {
          var eI = FI(FI({}, this.defaultProps), II.props).layout;
          return "vertical" === eI && (0, wI.y)(II.props.height) ? {
            height: II.props.height
          } : "horizontal" === eI ? {
            width: II.props.width || LI
          } : null
        }
      }], (XI = [{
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
            var II = this.wrapperNode.getBoundingClientRect();
            return II.height = this.wrapperNode.offsetHeight, II.width = this.wrapperNode.offsetWidth, II
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var II = this.props.onBBoxUpdate,
            LI = this.getBBox();
          LI ? (Math.abs(LI.width - this.lastBoundingBox.width) > 1 || Math.abs(LI.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = LI.width, this.lastBoundingBox.height = LI.height, II && II(LI)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, II && II(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? FI({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(II) {
          var LI, eI, AI = this.props,
            XI = AI.layout,
            aI = AI.align,
            KI = AI.verticalAlign,
            SI = AI.margin,
            fI = AI.chartWidth,
            GI = AI.chartHeight;
          return II && (void 0 !== II.left && null !== II.left || void 0 !== II.right && null !== II.right) || (LI = "center" === aI && "vertical" === XI ? {
            left: ((fI || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === aI ? {
            right: SI && SI.right || 0
          } : {
            left: SI && SI.left || 0
          }), II && (void 0 !== II.top && null !== II.top || void 0 !== II.bottom && null !== II.bottom) || (eI = "middle" === KI ? {
            top: ((GI || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === KI ? {
            bottom: SI && SI.bottom || 0
          } : {
            top: SI && SI.top || 0
          }), FI(FI({}, LI), eI)
        }
      }, {
        key: "render",
        value: function() {
          var II = this,
            LI = this.props,
            eI = LI.content,
            XI = LI.width,
            aI = LI.height,
            KI = LI.wrapperStyle,
            SI = LI.payloadUniqBy,
            fI = LI.payload,
            GI = FI(FI({
              position: "absolute",
              width: XI || "auto",
              height: aI || "auto"
            }, this.getDefaultPosition(KI)), KI);
          return AI.createElement("div", {
            className: "recharts-legend-wrapper",
            style: GI,
            ref: function(LI) {
              II.wrapperNode = LI
            }
          }, function(II, LI) {
            if (AI.isValidElement(II)) return AI.cloneElement(II, LI);
            if ("function" === typeof II) return AI.createElement(II, LI);
            LI.ref;
            var eI = jI(LI, sI);
            return AI.createElement(CI, eI)
          }(eI, FI(FI({}, this.props), {}, {
            payload: (0, mI.b)(fI, SI, QI)
          })))
        }
      }]) && lI(eI.prototype, XI), aI && lI(eI, aI), Object.defineProperty(eI, "prototype", {
        writable: !1
      }), eI;
      var eI, XI, aI
    }(AI.PureComponent);
    NI(iI, "displayName", "Legend"), NI(iI, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  7961: (II, LI, eI) => {
    eI.d(LI, {
      c: () => JI
    });
    var AI = eI(7970),
      XI = eI(73),
      aI = eI(7975),
      KI = eI.n(aI),
      SI = eI(8056),
      fI = eI(8296),
      GI = eI(8299);

    function uI(II) {
      return uI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, uI(II)
    }

    function yI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function TI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? yI(Object(eI), !0).forEach((function(LI) {
          HI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : yI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function HI(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != uI(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != uI(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == uI(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function vI(II, LI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, LI) {
        var eI = null == II ? null : "undefined" != typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null != eI) {
          var AI, XI, aI, KI, SI = [],
            fI = !0,
            GI = !1;
          try {
            if (aI = (eI = eI.call(II)).next, 0 === LI) {
              if (Object(eI) !== eI) return;
              fI = !1
            } else
              for (; !(fI = (AI = aI.call(eI)).done) && (SI.push(AI.value), SI.length !== LI); fI = !0);
          } catch (II) {
            GI = !0, XI = II
          } finally {
            try {
              if (!fI && null != eI.return && (KI = eI.return(), Object(KI) !== KI)) return
            } finally {
              if (GI) throw XI
            }
          }
          return SI
        }
      }(II, LI) || function(II, LI) {
        if (!II) return;
        if ("string" === typeof II) return cI(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        "Object" === eI && II.constructor && (eI = II.constructor.name);
        if ("Map" === eI || "Set" === eI) return Array.from(II);
        if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return cI(II, LI)
      }(II, LI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cI(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }
    var JI = (0, XI.forwardRef)((function(II, LI) {
      var eI = II.aspect,
        aI = II.initialDimension,
        uI = void 0 === aI ? {
          width: -1,
          height: -1
        } : aI,
        yI = II.width,
        HI = void 0 === yI ? "100%" : yI,
        cI = II.height,
        JI = void 0 === cI ? "100%" : cI,
        BI = II.minWidth,
        hI = void 0 === BI ? 0 : BI,
        pI = II.minHeight,
        zI = II.maxHeight,
        dI = II.children,
        CI = II.debounce,
        wI = void 0 === CI ? 0 : CI,
        mI = II.id,
        UI = II.className,
        sI = II.Xp,
        WI = II.style,
        FI = void 0 === WI ? {} : WI,
        lI = (0, XI.useRef)(null),
        nI = (0, XI.useRef)();
      nI.current = sI, (0, XI.useImperativeHandle)(LI, (function() {
        return Object.defineProperty(lI.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), lI.current
          },
          configurable: !0
        })
      }));
      var DI = vI((0, XI.useState)({
          containerWidth: uI.width,
          containerHeight: uI.height
        }), 2),
        OI = DI[0],
        MI = DI[1],
        NI = (0, XI.useCallback)((function(II, LI) {
          MI((function(eI) {
            var AI = Math.round(II),
              XI = Math.round(LI);
            return eI.containerWidth === AI && eI.containerHeight === XI ? eI : {
              containerWidth: AI,
              containerHeight: XI
            }
          }))
        }), []);
      (0, XI.useEffect)((function() {
        var II = function(II) {
          var LI, eI = II[0].contentRect,
            AI = eI.width,
            XI = eI.height;
          NI(AI, XI), null === (LI = nI.current) || void 0 === LI || LI.call(nI, AI, XI)
        };
        wI > 0 && (II = KI()(II, wI, {
          trailing: !0,
          leading: !1
        }));
        var LI = new ResizeObserver(II),
          eI = lI.current.getBoundingClientRect(),
          AI = eI.width,
          XI = eI.height;
        return NI(AI, XI), LI.observe(lI.current),
          function() {
            LI.disconnect()
          }
      }), [NI, wI]);
      var ZI = (0, XI.useMemo)((function() {
        var II = OI.containerWidth,
          LI = OI.containerHeight;
        if (II < 0 || LI < 0) return null;
        (0, fI.e)((0, SI.B)(HI) || (0, SI.B)(JI), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", HI, JI), (0, fI.e)(!eI || eI > 0, "The aspect(%s) must be greater than zero.", eI);
        var AI = (0, SI.B)(HI) ? II : HI,
          aI = (0, SI.B)(JI) ? LI : JI;
        eI && eI > 0 && (AI ? aI = AI / eI : aI && (AI = aI * eI), zI && aI > zI && (aI = zI)), (0, fI.e)(AI > 0 || aI > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", AI, aI, HI, JI, hI, pI, eI);
        var KI = !Array.isArray(dI) && (0, GI.n)(dI.type).endsWith("Chart");
        return XI.Children.map(dI, (function(II) {
          return XI.isValidElement(II) ? (0, XI.cloneElement)(II, TI({
            width: AI,
            height: aI
          }, KI ? {
            style: TI({
              height: "100%",
              width: "100%",
              maxHeight: aI,
              maxWidth: AI
            }, II.props.style)
          } : {})) : II
        }))
      }), [eI, dI, JI, zI, pI, hI, OI, HI]);
      return XI.createElement("div", {
        id: mI ? "".concat(mI) : void 0,
        className: (0, AI.c)("recharts-responsive-container", UI),
        style: TI(TI({}, FI), {}, {
          width: HI,
          height: JI,
          minWidth: hI,
          minHeight: pI,
          maxHeight: zI
        }),
        ref: lI
      }, ZI)
    }))
  },
  8957: (II, LI, eI) => {
    eI.d(LI, {
      d: () => VI
    });
    var AI = eI(73),
      XI = eI(8293),
      aI = eI.n(XI),
      KI = eI(7970),
      SI = eI(8056),
      fI = eI(8818),
      GI = eI(8299),
      uI = eI(8963);

    function yI(II) {
      return yI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, yI(II)
    }

    function TI(II, LI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, LI) {
        var eI = null == II ? null : "undefined" != typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null != eI) {
          var AI, XI, aI, KI, SI = [],
            fI = !0,
            GI = !1;
          try {
            if (aI = (eI = eI.call(II)).next, 0 === LI) {
              if (Object(eI) !== eI) return;
              fI = !1
            } else
              for (; !(fI = (AI = aI.call(eI)).done) && (SI.push(AI.value), SI.length !== LI); fI = !0);
          } catch (II) {
            GI = !0, XI = II
          } finally {
            try {
              if (!fI && null != eI.return && (KI = eI.return(), Object(KI) !== KI)) return
            } finally {
              if (GI) throw XI
            }
          }
          return SI
        }
      }(II, LI) || function(II, LI) {
        if (!II) return;
        if ("string" === typeof II) return HI(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        "Object" === eI && II.constructor && (eI = II.constructor.name);
        if ("Map" === eI || "Set" === eI) return Array.from(II);
        if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return HI(II, LI)
      }(II, LI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function HI(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }

    function vI(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, cI(AI.key), AI)
      }
    }

    function cI(II) {
      var LI = function(II, LI) {
        if ("object" != yI(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != yI(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == yI(LI) ? LI : LI + ""
    }
    var JI = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      BI = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      hI = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      pI = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      zI = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      dI = Object.keys(zI),
      CI = "NaN";
    var wI = function() {
      function II(LI, eI) {
        ! function(II, LI) {
          if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
        }(this, II), this.num = LI, this.unit = eI, this.num = LI, this.unit = eI, Number.isNaN(LI) && (this.unit = ""), "" === eI || hI.test(eI) || (this.num = NaN, this.unit = ""), dI.includes(eI) && (this.num = function(II, LI) {
          return II * zI[LI]
        }(LI, eI), this.unit = "px")
      }
      return LI = II, AI = [{
        key: "parse",
        value: function(LI) {
          var eI, AI = TI(null !== (eI = pI.exec(LI)) && void 0 !== eI ? eI : [], 3),
            XI = AI[1],
            aI = AI[2];
          return new II(parseFloat(XI), null !== aI && void 0 !== aI ? aI : "")
        }
      }], (eI = [{
        key: "add",
        value: function(LI) {
          return this.unit !== LI.unit ? new II(NaN, "") : new II(this.num + LI.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(LI) {
          return this.unit !== LI.unit ? new II(NaN, "") : new II(this.num - LI.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(LI) {
          return "" !== this.unit && "" !== LI.unit && this.unit !== LI.unit ? new II(NaN, "") : new II(this.num * LI.num, this.unit || LI.unit)
        }
      }, {
        key: "divide",
        value: function(LI) {
          return "" !== this.unit && "" !== LI.unit && this.unit !== LI.unit ? new II(NaN, "") : new II(this.num / LI.num, this.unit || LI.unit)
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
      }]) && vI(LI.prototype, eI), AI && vI(LI, AI), Object.defineProperty(LI, "prototype", {
        writable: !1
      }), LI;
      var LI, eI, AI
    }();

    function mI(II) {
      if (II.includes(CI)) return CI;
      for (var LI = II; LI.includes("*") || LI.includes("/");) {
        var eI, AI = TI(null !== (eI = JI.exec(LI)) && void 0 !== eI ? eI : [], 4),
          XI = AI[1],
          aI = AI[2],
          KI = AI[3],
          SI = wI.parse(null !== XI && void 0 !== XI ? XI : ""),
          fI = wI.parse(null !== KI && void 0 !== KI ? KI : ""),
          GI = "*" === aI ? SI.multiply(fI) : SI.divide(fI);
        if (GI.isNaN()) return CI;
        LI = LI.replace(JI, GI.toString())
      }
      for (; LI.includes("+") || /.-\d+(?:\.\d+)?/.test(LI);) {
        var uI, yI = TI(null !== (uI = BI.exec(LI)) && void 0 !== uI ? uI : [], 4),
          HI = yI[1],
          vI = yI[2],
          cI = yI[3],
          hI = wI.parse(null !== HI && void 0 !== HI ? HI : ""),
          pI = wI.parse(null !== cI && void 0 !== cI ? cI : ""),
          zI = "+" === vI ? hI.add(pI) : hI.subtract(pI);
        if (zI.isNaN()) return CI;
        LI = LI.replace(BI, zI.toString())
      }
      return LI
    }
    var UI = /\(([^()]*)\)/;

    function sI(II) {
      var LI = II.replace(/\s+/g, "");
      return LI = function(II) {
        for (var LI = II; LI.includes("(");) {
          var eI = TI(UI.exec(LI), 2)[1];
          LI = LI.replace(UI, mI(eI))
        }
        return LI
      }(LI), LI = mI(LI)
    }

    function WI(II) {
      var LI = function(II) {
        try {
          return sI(II)
        } catch (LI) {
          return CI
        }
      }(II.slice(5, -1));
      return LI === CI ? "" : LI
    }
    var FI = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      lI = ["dx", "dy", "angle", "className", "breakAll"];

    function nI() {
      return nI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, nI.apply(this, arguments)
    }

    function DI(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if (Object.prototype.hasOwnProperty.call(II, AI)) {
            if (LI.indexOf(AI) >= 0) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }

    function OI(II, LI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, LI) {
        var eI = null == II ? null : "undefined" != typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null != eI) {
          var AI, XI, aI, KI, SI = [],
            fI = !0,
            GI = !1;
          try {
            if (aI = (eI = eI.call(II)).next, 0 === LI) {
              if (Object(eI) !== eI) return;
              fI = !1
            } else
              for (; !(fI = (AI = aI.call(eI)).done) && (SI.push(AI.value), SI.length !== LI); fI = !0);
          } catch (II) {
            GI = !0, XI = II
          } finally {
            try {
              if (!fI && null != eI.return && (KI = eI.return(), Object(KI) !== KI)) return
            } finally {
              if (GI) throw XI
            }
          }
          return SI
        }
      }(II, LI) || function(II, LI) {
        if (!II) return;
        if ("string" === typeof II) return MI(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        "Object" === eI && II.constructor && (eI = II.constructor.name);
        if ("Map" === eI || "Set" === eI) return Array.from(II);
        if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return MI(II, LI)
      }(II, LI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function MI(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }
    var NI = /[ \f\n\r\t\v\u2028\u2029]+/,
      ZI = function(II) {
        var LI = II.children,
          eI = II.breakAll,
          AI = II.style;
        try {
          var XI = [];
          return aI()(LI) || (XI = eI ? LI.toString().split("") : LI.toString().split(NI)), {
            wordsWithComputedWidth: XI.map((function(II) {
              return {
                word: II,
                width: (0, uI.h)(II, AI).width
              }
            })),
            spaceWidth: eI ? 0 : (0, uI.h)("\xa0", AI).width
          }
        } catch (KI) {
          return null
        }
      },
      jI = function(II) {
        return [{
          words: aI()(II) ? [] : II.toString().split(NI)
        }]
      },
      QI = function(II) {
        var LI = II.width,
          eI = II.scaleToFit,
          AI = II.children,
          XI = II.style,
          aI = II.breakAll,
          KI = II.maxLines;
        if ((LI || eI) && !fI.b.isSsr) {
          var GI = ZI({
            breakAll: aI,
            children: AI,
            style: XI
          });
          return GI ? function(II, LI, eI, AI, XI) {
            var aI = II.maxLines,
              KI = II.children,
              fI = II.style,
              GI = II.breakAll,
              uI = (0, SI.y)(aI),
              yI = KI,
              TI = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(II, LI) {
                  var aI = LI.word,
                    KI = LI.width,
                    SI = II[II.length - 1];
                  if (SI && (null == AI || XI || SI.width + KI + eI < Number(AI))) SI.words.push(aI), SI.width += KI + eI;
                  else {
                    var fI = {
                      words: [aI],
                      width: KI
                    };
                    II.push(fI)
                  }
                  return II
                }), [])
              },
              HI = TI(LI);
            if (!uI) return HI;
            for (var vI, cI = function(II) {
                var LI = yI.slice(0, II),
                  eI = ZI({
                    breakAll: GI,
                    style: fI,
                    children: LI + "\u2026"
                  }).wordsWithComputedWidth,
                  XI = TI(eI),
                  KI = XI.length > aI || function(II) {
                    return II.reduce((function(II, LI) {
                      return II.width > LI.width ? II : LI
                    }))
                  }(XI).width > Number(AI);
                return [KI, XI]
              }, JI = 0, BI = yI.length - 1, hI = 0; JI <= BI && hI <= yI.length - 1;) {
              var pI = Math.floor((JI + BI) / 2),
                zI = OI(cI(pI - 1), 2),
                dI = zI[0],
                CI = zI[1],
                wI = OI(cI(pI), 1)[0];
              if (dI || wI || (JI = pI + 1), dI && wI && (BI = pI - 1), !dI && wI) {
                vI = CI;
                break
              }
              hI++
            }
            return vI || HI
          }({
            breakAll: aI,
            children: AI,
            maxLines: KI,
            style: XI
          }, GI.wordsWithComputedWidth, GI.spaceWidth, LI, eI) : jI(AI)
        }
        return jI(AI)
      },
      iI = "#808080",
      VI = function(II) {
        var LI = II.x,
          eI = void 0 === LI ? 0 : LI,
          XI = II.y,
          aI = void 0 === XI ? 0 : XI,
          fI = II.lineHeight,
          uI = void 0 === fI ? "1em" : fI,
          yI = II.capHeight,
          TI = void 0 === yI ? "0.71em" : yI,
          HI = II.scaleToFit,
          vI = void 0 !== HI && HI,
          cI = II.textAnchor,
          JI = void 0 === cI ? "start" : cI,
          BI = II.verticalAnchor,
          hI = void 0 === BI ? "end" : BI,
          pI = II.fill,
          zI = void 0 === pI ? iI : pI,
          dI = DI(II, FI),
          CI = (0, AI.useMemo)((function() {
            return QI({
              breakAll: dI.breakAll,
              children: dI.children,
              maxLines: dI.maxLines,
              scaleToFit: vI,
              style: dI.style,
              width: dI.width
            })
          }), [dI.breakAll, dI.children, dI.maxLines, vI, dI.style, dI.width]),
          wI = dI.dx,
          mI = dI.dy,
          UI = dI.angle,
          sI = dI.className,
          OI = dI.breakAll,
          MI = DI(dI, lI);
        if (!(0, SI.w)(eI) || !(0, SI.w)(aI)) return null;
        var NI, ZI = eI + ((0, SI.y)(wI) ? wI : 0),
          jI = aI + ((0, SI.y)(mI) ? mI : 0);
        switch (hI) {
          case "start":
            NI = WI("calc(".concat(TI, ")"));
            break;
          case "middle":
            NI = WI("calc(".concat((CI.length - 1) / 2, " * -").concat(uI, " + (").concat(TI, " / 2))"));
            break;
          default:
            NI = WI("calc(".concat(CI.length - 1, " * -").concat(uI, ")"))
        }
        var VI = [];
        if (vI) {
          var EI = CI[0].width,
            xI = dI.width;
          VI.push("scale(".concat(((0, SI.y)(xI) ? xI / EI : 1) / EI, ")"))
        }
        return UI && VI.push("rotate(".concat(UI, ", ").concat(ZI, ", ").concat(jI, ")")), VI.length && (MI.transform = VI.join(" ")), AI.createElement("text", nI({}, (0, GI.e)(MI, !0), {
          x: ZI,
          y: jI,
          className: (0, KI.c)("recharts-text", sI),
          textAnchor: JI,
          fill: zI.includes("url") ? iI : zI
        }), CI.map((function(II, LI) {
          var eI = II.words.join(OI ? "" : " ");
          return AI.createElement("tspan", {
            x: ZI,
            dy: 0 === LI ? NI : uI,
            key: "".concat(eI, "-").concat(LI)
          }, eI)
        })))
      }
  },
  8814: (II, LI, eI) => {
    eI.d(LI, {
      e: () => bI
    });
    var AI = eI(73),
      XI = eI(8392),
      aI = eI.n(XI),
      KI = eI(8293),
      SI = eI.n(KI),
      fI = eI(7970),
      GI = eI(8056);

    function uI(II) {
      return uI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, uI(II)
    }

    function yI() {
      return yI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, yI.apply(this, arguments)
    }

    function TI(II, LI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, LI) {
        var eI = null == II ? null : "undefined" != typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null != eI) {
          var AI, XI, aI, KI, SI = [],
            fI = !0,
            GI = !1;
          try {
            if (aI = (eI = eI.call(II)).next, 0 === LI) {
              if (Object(eI) !== eI) return;
              fI = !1
            } else
              for (; !(fI = (AI = aI.call(eI)).done) && (SI.push(AI.value), SI.length !== LI); fI = !0);
          } catch (II) {
            GI = !0, XI = II
          } finally {
            try {
              if (!fI && null != eI.return && (KI = eI.return(), Object(KI) !== KI)) return
            } finally {
              if (GI) throw XI
            }
          }
          return SI
        }
      }(II, LI) || function(II, LI) {
        if (!II) return;
        if ("string" === typeof II) return HI(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        "Object" === eI && II.constructor && (eI = II.constructor.name);
        if ("Map" === eI || "Set" === eI) return Array.from(II);
        if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return HI(II, LI)
      }(II, LI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function HI(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }

    function vI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function cI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? vI(Object(eI), !0).forEach((function(LI) {
          JI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : vI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function JI(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != uI(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != uI(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == uI(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function BI(II) {
      return Array.isArray(II) && (0, GI.w)(II[0]) && (0, GI.w)(II[1]) ? II.join(" ~ ") : II
    }
    var hI = function(II) {
      var LI = II.separator,
        eI = void 0 === LI ? " : " : LI,
        XI = II.contentStyle,
        KI = void 0 === XI ? {} : XI,
        uI = II.itemStyle,
        HI = void 0 === uI ? {} : uI,
        vI = II.labelStyle,
        JI = void 0 === vI ? {} : vI,
        hI = II.payload,
        pI = II.formatter,
        zI = II.itemSorter,
        dI = II.wrapperClassName,
        CI = II.labelClassName,
        wI = II.label,
        mI = II.labelFormatter,
        UI = II.accessibilityLayer,
        sI = void 0 !== UI && UI,
        WI = cI({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, KI),
        FI = cI({
          margin: 0
        }, JI),
        lI = !SI()(wI),
        nI = lI ? wI : "",
        DI = (0, fI.c)("recharts-default-tooltip", dI),
        OI = (0, fI.c)("recharts-tooltip-label", CI);
      lI && mI && void 0 !== hI && null !== hI && (nI = mI(wI, hI));
      var MI = sI ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return AI.createElement("div", yI({
        className: DI,
        style: WI
      }, MI), AI.createElement("p", {
        className: OI,
        style: FI
      }, AI.isValidElement(nI) ? nI : "".concat(nI)), function() {
        if (hI && hI.length) {
          var II = (zI ? aI()(hI, zI) : hI).map((function(II, LI) {
            if ("none" === II.type) return null;
            var XI = cI({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: II.color || "#000"
              }, HI),
              aI = II.formatter || pI || BI,
              KI = II.value,
              SI = II.name,
              fI = KI,
              uI = SI;
            if (aI && null != fI && null != uI) {
              var yI = aI(KI, SI, II, LI, hI);
              if (Array.isArray(yI)) {
                var vI = TI(yI, 2);
                fI = vI[0], uI = vI[1]
              } else fI = yI
            }
            return AI.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(LI),
              style: XI
            }, (0, GI.w)(uI) ? AI.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, uI) : null, (0, GI.w)(uI) ? AI.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, eI) : null, AI.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, fI), AI.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, II.unit || ""))
          }));
          return AI.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, II)
        }
        return null
      }())
    };

    function pI(II) {
      return pI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, pI(II)
    }

    function zI(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != pI(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != pI(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == pI(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }
    var dI = "recharts-tooltip-wrapper",
      CI = {
        visibility: "hidden"
      };

    function wI(II) {
      var LI = II.coordinate,
        eI = II.translateX,
        AI = II.translateY;
      return (0, fI.c)(dI, zI(zI(zI(zI({}, "".concat(dI, "-right"), (0, GI.y)(eI) && LI && (0, GI.y)(LI.x) && eI >= LI.x), "".concat(dI, "-left"), (0, GI.y)(eI) && LI && (0, GI.y)(LI.x) && eI < LI.x), "".concat(dI, "-bottom"), (0, GI.y)(AI) && LI && (0, GI.y)(LI.y) && AI >= LI.y), "".concat(dI, "-top"), (0, GI.y)(AI) && LI && (0, GI.y)(LI.y) && AI < LI.y))
    }

    function mI(II) {
      var LI = II.allowEscapeViewBox,
        eI = II.coordinate,
        AI = II.key,
        XI = II.offsetTopLeft,
        aI = II.position,
        KI = II.reverseDirection,
        SI = II.tooltipDimension,
        fI = II.viewBox,
        uI = II.viewBoxDimension;
      if (aI && (0, GI.y)(aI[AI])) return aI[AI];
      var yI = eI[AI] - SI - XI,
        TI = eI[AI] + XI;
      return LI[AI] ? KI[AI] ? yI : TI : KI[AI] ? yI < fI[AI] ? Math.max(TI, fI[AI]) : Math.max(yI, fI[AI]) : TI + SI > fI[AI] + uI ? Math.max(yI, fI[AI]) : Math.max(TI, fI[AI])
    }

    function UI(II) {
      return UI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, UI(II)
    }

    function sI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function WI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? sI(Object(eI), !0).forEach((function(LI) {
          MI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : sI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function FI(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, NI(AI.key), AI)
      }
    }

    function lI(II, LI, eI) {
      return LI = DI(LI),
        function(II, LI) {
          if (LI && ("object" === UI(LI) || "function" === typeof LI)) return LI;
          if (void 0 !== LI) throw new TypeError("Derived constructors may only return object or undefined");
          return function(II) {
            if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return II
          }(II)
        }(II, nI() ? Reflect.construct(LI, eI || [], DI(II).constructor) : LI.apply(II, eI))
    }

    function nI() {
      try {
        var II = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (II) {}
      return (nI = function() {
        return !!II
      })()
    }

    function DI(II) {
      return DI = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, DI(II)
    }

    function OI(II, LI) {
      return OI = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(II, LI) {
        return II.__proto__ = LI, II
      }, OI(II, LI)
    }

    function MI(II, LI, eI) {
      return (LI = NI(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function NI(II) {
      var LI = function(II, LI) {
        if ("object" != UI(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != UI(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == UI(LI) ? LI : LI + ""
    }
    var ZI = function(II) {
        function LI() {
          var II;
          ! function(II, LI) {
            if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
          }(this, LI);
          for (var eI = arguments.length, AI = new Array(eI), XI = 0; XI < eI; XI++) AI[XI] = arguments[XI];
          return MI(II = lI(this, LI, [].concat(AI)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), MI(II, "handleKeyDown", (function(LI) {
            var eI, AI, XI, aI;
            "Escape" === LI.key && II.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (eI = null === (AI = II.props.coordinate) || void 0 === AI ? void 0 : AI.x) && void 0 !== eI ? eI : 0,
                y: null !== (XI = null === (aI = II.props.coordinate) || void 0 === aI ? void 0 : aI.y) && void 0 !== XI ? XI : 0
              }
            })
          })), II
        }
        return function(II, LI) {
          if ("function" !== typeof LI && null !== LI) throw new TypeError("Super expression must either be null or a function");
          II.prototype = Object.create(LI && LI.prototype, {
            constructor: {
              value: II,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(II, "prototype", {
            writable: !1
          }), LI && OI(II, LI)
        }(LI, II), eI = LI, (XI = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var II = this.wrapperNode.getBoundingClientRect();
              (Math.abs(II.width - this.state.lastBoundingBox.width) > 1 || Math.abs(II.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: II.width,
                  height: II.height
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
            var II, LI;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (II = this.props.coordinate) || void 0 === II ? void 0 : II.x) === this.state.dismissedAtCoordinate.x && (null === (LI = this.props.coordinate) || void 0 === LI ? void 0 : LI.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var II = this,
              LI = this.props,
              eI = LI.active,
              XI = LI.allowEscapeViewBox,
              aI = LI.animationDuration,
              KI = LI.animationEasing,
              SI = LI.children,
              fI = LI.coordinate,
              GI = LI.hasPayload,
              uI = LI.isAnimationActive,
              yI = LI.offset,
              TI = LI.position,
              HI = LI.reverseDirection,
              vI = LI.useTranslate3d,
              cI = LI.viewBox,
              JI = LI.wrapperStyle,
              BI = function(II) {
                var LI, eI, AI = II.allowEscapeViewBox,
                  XI = II.coordinate,
                  aI = II.offsetTopLeft,
                  KI = II.position,
                  SI = II.reverseDirection,
                  fI = II.tooltipBox,
                  GI = II.useTranslate3d,
                  uI = II.viewBox;
                return {
                  cssProperties: fI.height > 0 && fI.width > 0 && XI ? function(II) {
                    var LI = II.translateX,
                      eI = II.translateY;
                    return {
                      transform: II.useTranslate3d ? "translate3d(".concat(LI, "px, ").concat(eI, "px, 0)") : "translate(".concat(LI, "px, ").concat(eI, "px)")
                    }
                  }({
                    translateX: LI = mI({
                      allowEscapeViewBox: AI,
                      coordinate: XI,
                      key: "x",
                      offsetTopLeft: aI,
                      position: KI,
                      reverseDirection: SI,
                      tooltipDimension: fI.width,
                      viewBox: uI,
                      viewBoxDimension: uI.width
                    }),
                    translateY: eI = mI({
                      allowEscapeViewBox: AI,
                      coordinate: XI,
                      key: "y",
                      offsetTopLeft: aI,
                      position: KI,
                      reverseDirection: SI,
                      tooltipDimension: fI.height,
                      viewBox: uI,
                      viewBoxDimension: uI.height
                    }),
                    useTranslate3d: GI
                  }) : CI,
                  cssClasses: wI({
                    translateX: LI,
                    translateY: eI,
                    coordinate: XI
                  })
                }
              }({
                allowEscapeViewBox: XI,
                coordinate: fI,
                offsetTopLeft: yI,
                position: TI,
                reverseDirection: HI,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: vI,
                viewBox: cI
              }),
              hI = BI.cssClasses,
              pI = BI.cssProperties,
              zI = WI(WI({
                transition: uI && eI ? "transform ".concat(aI, "ms ").concat(KI) : void 0
              }, pI), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && eI && GI ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, JI);
            return AI.createElement("div", {
              tabIndex: -1,
              className: hI,
              style: zI,
              ref: function(LI) {
                II.wrapperNode = LI
              }
            }, SI)
          }
        }]) && FI(eI.prototype, XI), aI && FI(eI, aI), Object.defineProperty(eI, "prototype", {
          writable: !1
        }), eI;
        var eI, XI, aI
      }(AI.PureComponent),
      jI = eI(8818),
      QI = eI(8827);

    function iI(II) {
      return iI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, iI(II)
    }

    function VI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function EI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? VI(Object(eI), !0).forEach((function(LI) {
          tI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : VI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function xI(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, gI(AI.key), AI)
      }
    }

    function YI(II, LI, eI) {
      return LI = RI(LI),
        function(II, LI) {
          if (LI && ("object" === iI(LI) || "function" === typeof LI)) return LI;
          if (void 0 !== LI) throw new TypeError("Derived constructors may only return object or undefined");
          return function(II) {
            if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return II
          }(II)
        }(II, rI() ? Reflect.construct(LI, eI || [], RI(II).constructor) : LI.apply(II, eI))
    }

    function rI() {
      try {
        var II = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (II) {}
      return (rI = function() {
        return !!II
      })()
    }

    function RI(II) {
      return RI = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(II) {
        return II.__proto__ || Object.getPrototypeOf(II)
      }, RI(II)
    }

    function qI(II, LI) {
      return qI = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(II, LI) {
        return II.__proto__ = LI, II
      }, qI(II, LI)
    }

    function tI(II, LI, eI) {
      return (LI = gI(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function gI(II) {
      var LI = function(II, LI) {
        if ("object" != iI(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != iI(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == iI(LI) ? LI : LI + ""
    }

    function PI(II) {
      return II.dataKey
    }
    var bI = function(II) {
      function LI() {
        return function(II, LI) {
          if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
        }(this, LI), YI(this, LI, arguments)
      }
      return function(II, LI) {
        if ("function" !== typeof LI && null !== LI) throw new TypeError("Super expression must either be null or a function");
        II.prototype = Object.create(LI && LI.prototype, {
          constructor: {
            value: II,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(II, "prototype", {
          writable: !1
        }), LI && qI(II, LI)
      }(LI, II), eI = LI, (XI = [{
        key: "render",
        value: function() {
          var II = this,
            LI = this.props,
            eI = LI.active,
            XI = LI.allowEscapeViewBox,
            aI = LI.animationDuration,
            KI = LI.animationEasing,
            SI = LI.content,
            fI = LI.coordinate,
            GI = LI.filterNull,
            uI = LI.isAnimationActive,
            yI = LI.offset,
            TI = LI.payload,
            HI = LI.payloadUniqBy,
            vI = LI.position,
            cI = LI.reverseDirection,
            JI = LI.useTranslate3d,
            BI = LI.viewBox,
            pI = LI.wrapperStyle,
            zI = null !== TI && void 0 !== TI ? TI : [];
          GI && zI.length && (zI = (0, QI.b)(TI.filter((function(LI) {
            return null != LI.value && (!0 !== LI.hide || II.props.includeHidden)
          })), HI, PI));
          var dI = zI.length > 0;
          return AI.createElement(ZI, {
            allowEscapeViewBox: XI,
            animationDuration: aI,
            animationEasing: KI,
            isAnimationActive: uI,
            active: eI,
            coordinate: fI,
            hasPayload: dI,
            offset: yI,
            position: vI,
            reverseDirection: cI,
            useTranslate3d: JI,
            viewBox: BI,
            wrapperStyle: pI
          }, function(II, LI) {
            return AI.isValidElement(II) ? AI.cloneElement(II, LI) : "function" === typeof II ? AI.createElement(II, LI) : AI.createElement(hI, LI)
          }(SI, EI(EI({}, this.props), {}, {
            payload: zI
          })))
        }
      }]) && xI(eI.prototype, XI), aI && xI(eI, aI), Object.defineProperty(eI, "prototype", {
        writable: !1
      }), eI;
      var eI, XI, aI
    }(AI.PureComponent);
    tI(bI, "displayName", "Tooltip"), tI(bI, "defaultProps", {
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
      isAnimationActive: !jI.b.isSsr,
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
  8811: (II, LI, eI) => {
    eI.d(LI, {
      c: () => GI
    });
    var AI = eI(73),
      XI = eI(7970),
      aI = eI(8299),
      KI = ["children", "className"];

    function SI() {
      return SI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, SI.apply(this, arguments)
    }

    function fI(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if (Object.prototype.hasOwnProperty.call(II, AI)) {
            if (LI.indexOf(AI) >= 0) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }
    var GI = AI.forwardRef((function(II, LI) {
      var eI = II.children,
        GI = II.className,
        uI = fI(II, KI),
        yI = (0, XI.c)("recharts-layer", GI);
      return AI.createElement("g", SI({
        className: yI
      }, (0, aI.e)(uI, !0), {
        ref: LI
      }), eI)
    }))
  },
  8803: (II, LI, eI) => {
    eI.d(LI, {
      e: () => GI
    });
    var AI = eI(73),
      XI = eI(7970),
      aI = eI(8299),
      KI = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function SI() {
      return SI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, SI.apply(this, arguments)
    }

    function fI(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if (Object.prototype.hasOwnProperty.call(II, AI)) {
            if (LI.indexOf(AI) >= 0) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }

    function GI(II) {
      var LI = II.children,
        eI = II.width,
        GI = II.height,
        uI = II.viewBox,
        yI = II.className,
        TI = II.style,
        HI = II.title,
        vI = II.desc,
        cI = fI(II, KI),
        JI = uI || {
          width: eI,
          height: GI,
          x: 0,
          y: 0
        },
        BI = (0, XI.c)("recharts-surface", yI);
      return AI.createElement("svg", SI({}, (0, aI.e)(cI, !0, "svg"), {
        className: BI,
        width: eI,
        height: GI,
        style: TI,
        viewBox: "".concat(JI.x, " ").concat(JI.y, " ").concat(JI.width, " ").concat(JI.height)
      }), AI.createElement("title", null, HI), AI.createElement("desc", null, vI), LI)
    }
  },
  9187: (II, LI, eI) => {
    eI.d(LI, {
      c: () => pI,
      g: () => CI,
      j: () => FI,
      n: () => WI,
      p: () => zI,
      r: () => sI,
      t: () => UI,
      x: () => dI,
      z: () => mI,
      B: () => wI
    });
    var AI = eI(73),
      XI = eI(8797),
      aI = eI(9196),
      KI = eI.n(aI),
      SI = eI(9111),
      fI = eI.n(SI),
      GI = eI(8115),
      uI = eI.n(GI)()((function(II) {
        return {
          x: II.left,
          y: II.top,
          width: II.width,
          height: II.height
        }
      }), (function(II) {
        return ["l", II.left, "t", II.top, "w", II.width, "h", II.height].join("")
      })),
      yI = eI(8056);
    var TI = (0, AI.createContext)(void 0),
      HI = (0, AI.createContext)(void 0),
      vI = (0, AI.createContext)(void 0),
      cI = (0, AI.createContext)({}),
      JI = (0, AI.createContext)(void 0),
      BI = (0, AI.createContext)(0),
      hI = (0, AI.createContext)(0),
      pI = function(II) {
        var LI = II.state,
          eI = LI.xAxisMap,
          XI = LI.yAxisMap,
          aI = LI.offset,
          KI = II.clipPathId,
          SI = II.children,
          fI = II.width,
          GI = II.height,
          yI = uI(aI);
        return AI.createElement(TI.Provider, {
          value: eI
        }, AI.createElement(HI.Provider, {
          value: XI
        }, AI.createElement(cI.Provider, {
          value: aI
        }, AI.createElement(vI.Provider, {
          value: yI
        }, AI.createElement(JI.Provider, {
          value: KI
        }, AI.createElement(BI.Provider, {
          value: GI
        }, AI.createElement(hI.Provider, {
          value: fI
        }, SI)))))))
      },
      zI = function() {
        return (0, AI.useContext)(JI)
      };
    var dI = function(II) {
        var LI = (0, AI.useContext)(TI);
        null == LI && (0, XI.c)(!1);
        var eI = LI[II];
        return null == eI && (0, XI.c)(!1), eI
      },
      CI = function() {
        var II = (0, AI.useContext)(TI);
        return (0, yI.e)(II)
      },
      wI = function() {
        var II = (0, AI.useContext)(HI);
        return KI()(II, (function(II) {
          return fI()(II.domain, Number.isFinite)
        })) || (0, yI.e)(II)
      },
      mI = function(II) {
        var LI = (0, AI.useContext)(HI);
        null == LI && (0, XI.c)(!1);
        var eI = LI[II];
        return null == eI && (0, XI.c)(!1), eI
      },
      UI = function() {
        return (0, AI.useContext)(vI)
      },
      sI = function() {
        return (0, AI.useContext)(cI)
      },
      WI = function() {
        return (0, AI.useContext)(hI)
      },
      FI = function() {
        return (0, AI.useContext)(BI)
      }
  },
  9219: (II, LI, eI) => {
    eI.d(LI, {
      d: () => PI
    });
    var AI = eI(73);

    function XI() {}

    function aI(II, LI, eI) {
      II._context.bezierCurveTo((2 * II._x0 + II._x1) / 3, (2 * II._y0 + II._y1) / 3, (II._x0 + 2 * II._x1) / 3, (II._y0 + 2 * II._y1) / 3, (II._x0 + 4 * II._x1 + LI) / 6, (II._y0 + 4 * II._y1 + eI) / 6)
    }

    function KI(II) {
      this._context = II
    }

    function SI(II) {
      this._context = II
    }

    function fI(II) {
      this._context = II
    }
    KI.prototype = {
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
            aI(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(II, LI) {
        switch (II = +II, LI = +LI, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(II, LI) : this._context.moveTo(II, LI);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            aI(this, II, LI)
        }
        this._x0 = this._x1, this._x1 = II, this._y0 = this._y1, this._y1 = LI
      }
    }, SI.prototype = {
      areaStart: XI,
      areaEnd: XI,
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
      point: function(II, LI) {
        switch (II = +II, LI = +LI, this._point) {
          case 0:
            this._point = 1, this._x2 = II, this._y2 = LI;
            break;
          case 1:
            this._point = 2, this._x3 = II, this._y3 = LI;
            break;
          case 2:
            this._point = 3, this._x4 = II, this._y4 = LI, this._context.moveTo((this._x0 + 4 * this._x1 + II) / 6, (this._y0 + 4 * this._y1 + LI) / 6);
            break;
          default:
            aI(this, II, LI)
        }
        this._x0 = this._x1, this._x1 = II, this._y0 = this._y1, this._y1 = LI
      }
    }, fI.prototype = {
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
      point: function(II, LI) {
        switch (II = +II, LI = +LI, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var eI = (this._x0 + 4 * this._x1 + II) / 6,
              AI = (this._y0 + 4 * this._y1 + LI) / 6;
            this._line ? this._context.lineTo(eI, AI) : this._context.moveTo(eI, AI);
            break;
          case 3:
            this._point = 4;
          default:
            aI(this, II, LI)
        }
        this._x0 = this._x1, this._x1 = II, this._y0 = this._y1, this._y1 = LI
      }
    };
    class GI {
      constructor(II, LI) {
        this._context = II, this._x = LI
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
      point(II, LI) {
        switch (II = +II, LI = +LI, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(II, LI) : this._context.moveTo(II, LI);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + II) / 2, this._y0, this._x0, LI, II, LI) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + LI) / 2, II, this._y0, II, LI)
        }
        this._x0 = II, this._y0 = LI
      }
    }

    function uI(II) {
      this._context = II
    }

    function yI(II) {
      this._context = II
    }

    function TI(II) {
      return new yI(II)
    }

    function HI(II) {
      return II < 0 ? -1 : 1
    }

    function vI(II, LI, eI) {
      var AI = II._x1 - II._x0,
        XI = LI - II._x1,
        aI = (II._y1 - II._y0) / (AI || XI < 0 && -0),
        KI = (eI - II._y1) / (XI || AI < 0 && -0),
        SI = (aI * XI + KI * AI) / (AI + XI);
      return (HI(aI) + HI(KI)) * Math.min(Math.abs(aI), Math.abs(KI), .5 * Math.abs(SI)) || 0
    }

    function cI(II, LI) {
      var eI = II._x1 - II._x0;
      return eI ? (3 * (II._y1 - II._y0) / eI - LI) / 2 : LI
    }

    function JI(II, LI, eI) {
      var AI = II._x0,
        XI = II._y0,
        aI = II._x1,
        KI = II._y1,
        SI = (aI - AI) / 3;
      II._context.bezierCurveTo(AI + SI, XI + SI * LI, aI - SI, KI - SI * eI, aI, KI)
    }

    function BI(II) {
      this._context = II
    }

    function hI(II) {
      this._context = new pI(II)
    }

    function pI(II) {
      this._context = II
    }

    function zI(II) {
      this._context = II
    }

    function dI(II) {
      var LI, eI, AI = II.length - 1,
        XI = new Array(AI),
        aI = new Array(AI),
        KI = new Array(AI);
      for (XI[0] = 0, aI[0] = 2, KI[0] = II[0] + 2 * II[1], LI = 1; LI < AI - 1; ++LI) XI[LI] = 1, aI[LI] = 4, KI[LI] = 4 * II[LI] + 2 * II[LI + 1];
      for (XI[AI - 1] = 2, aI[AI - 1] = 7, KI[AI - 1] = 8 * II[AI - 1] + II[AI], LI = 1; LI < AI; ++LI) eI = XI[LI] / aI[LI - 1], aI[LI] -= eI, KI[LI] -= eI * KI[LI - 1];
      for (XI[AI - 1] = KI[AI - 1] / aI[AI - 1], LI = AI - 2; LI >= 0; --LI) XI[LI] = (KI[LI] - XI[LI + 1]) / aI[LI];
      for (aI[AI - 1] = (II[AI] + XI[AI - 1]) / 2, LI = 0; LI < AI - 1; ++LI) aI[LI] = 2 * II[LI + 1] - XI[LI + 1];
      return [XI, aI]
    }

    function CI(II, LI) {
      this._context = II, this._t = LI
    }
    uI.prototype = {
      areaStart: XI,
      areaEnd: XI,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(II, LI) {
        II = +II, LI = +LI, this._point ? this._context.lineTo(II, LI) : (this._point = 1, this._context.moveTo(II, LI))
      }
    }, yI.prototype = {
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
      point: function(II, LI) {
        switch (II = +II, LI = +LI, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(II, LI) : this._context.moveTo(II, LI);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(II, LI)
        }
      }
    }, BI.prototype = {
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
            JI(this, this._t0, cI(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(II, LI) {
        var eI = NaN;
        if (LI = +LI, (II = +II) !== this._x1 || LI !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(II, LI) : this._context.moveTo(II, LI);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, JI(this, cI(this, eI = vI(this, II, LI)), eI);
              break;
            default:
              JI(this, this._t0, eI = vI(this, II, LI))
          }
          this._x0 = this._x1, this._x1 = II, this._y0 = this._y1, this._y1 = LI, this._t0 = eI
        }
      }
    }, (hI.prototype = Object.create(BI.prototype)).point = function(II, LI) {
      BI.prototype.point.call(this, LI, II)
    }, pI.prototype = {
      moveTo: function(II, LI) {
        this._context.moveTo(LI, II)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(II, LI) {
        this._context.lineTo(LI, II)
      },
      bezierCurveTo: function(II, LI, eI, AI, XI, aI) {
        this._context.bezierCurveTo(LI, II, AI, eI, aI, XI)
      }
    }, zI.prototype = {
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
        var II = this._x,
          LI = this._y,
          eI = II.length;
        if (eI)
          if (this._line ? this._context.lineTo(II[0], LI[0]) : this._context.moveTo(II[0], LI[0]), 2 === eI) this._context.lineTo(II[1], LI[1]);
          else
            for (var AI = dI(II), XI = dI(LI), aI = 0, KI = 1; KI < eI; ++aI, ++KI) this._context.bezierCurveTo(AI[0][aI], XI[0][aI], AI[1][aI], XI[1][aI], II[KI], LI[KI]);
        (this._line || 0 !== this._line && 1 === eI) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(II, LI) {
        this._x.push(+II), this._y.push(+LI)
      }
    }, CI.prototype = {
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
      point: function(II, LI) {
        switch (II = +II, LI = +LI, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(II, LI) : this._context.moveTo(II, LI);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, LI), this._context.lineTo(II, LI);
            else {
              var eI = this._x * (1 - this._t) + II * this._t;
              this._context.lineTo(eI, this._y), this._context.lineTo(eI, LI)
            }
        }
        this._x = II, this._y = LI
      }
    };
    var wI = eI(9068),
      mI = eI(8934),
      UI = eI(8943);

    function sI(II) {
      return II[0]
    }

    function WI(II) {
      return II[1]
    }

    function FI(II, LI) {
      var eI = (0, mI.c)(!0),
        AI = null,
        XI = TI,
        aI = null,
        KI = (0, UI.b)(SI);

      function SI(SI) {
        var fI, GI, uI, yI = (SI = (0, wI.c)(SI)).length,
          TI = !1;
        for (null == AI && (aI = XI(uI = KI())), fI = 0; fI <= yI; ++fI) !(fI < yI && eI(GI = SI[fI], fI, SI)) === TI && ((TI = !TI) ? aI.lineStart() : aI.lineEnd()), TI && aI.point(+II(GI, fI, SI), +LI(GI, fI, SI));
        if (uI) return aI = null, uI + "" || null
      }
      return II = "function" === typeof II ? II : void 0 === II ? sI : (0, mI.c)(II), LI = "function" === typeof LI ? LI : void 0 === LI ? WI : (0, mI.c)(LI), SI.x = function(LI) {
        return arguments.length ? (II = "function" === typeof LI ? LI : (0, mI.c)(+LI), SI) : II
      }, SI.y = function(II) {
        return arguments.length ? (LI = "function" === typeof II ? II : (0, mI.c)(+II), SI) : LI
      }, SI.defined = function(II) {
        return arguments.length ? (eI = "function" === typeof II ? II : (0, mI.c)(!!II), SI) : eI
      }, SI.curve = function(II) {
        return arguments.length ? (XI = II, null != AI && (aI = XI(AI)), SI) : XI
      }, SI.context = function(II) {
        return arguments.length ? (null == II ? AI = aI = null : aI = XI(AI = II), SI) : AI
      }, SI
    }

    function lI(II, LI, eI) {
      var AI = null,
        XI = (0, mI.c)(!0),
        aI = null,
        KI = TI,
        SI = null,
        fI = (0, UI.b)(GI);

      function GI(GI) {
        var uI, yI, TI, HI, vI, cI = (GI = (0, wI.c)(GI)).length,
          JI = !1,
          BI = new Array(cI),
          hI = new Array(cI);
        for (null == aI && (SI = KI(vI = fI())), uI = 0; uI <= cI; ++uI) {
          if (!(uI < cI && XI(HI = GI[uI], uI, GI)) === JI)
            if (JI = !JI) yI = uI, SI.areaStart(), SI.lineStart();
            else {
              for (SI.lineEnd(), SI.lineStart(), TI = uI - 1; TI >= yI; --TI) SI.point(BI[TI], hI[TI]);
              SI.lineEnd(), SI.areaEnd()
            } JI && (BI[uI] = +II(HI, uI, GI), hI[uI] = +LI(HI, uI, GI), SI.point(AI ? +AI(HI, uI, GI) : BI[uI], eI ? +eI(HI, uI, GI) : hI[uI]))
        }
        if (vI) return SI = null, vI + "" || null
      }

      function uI() {
        return FI().defined(XI).curve(KI).context(aI)
      }
      return II = "function" === typeof II ? II : void 0 === II ? sI : (0, mI.c)(+II), LI = "function" === typeof LI ? LI : void 0 === LI ? (0, mI.c)(0) : (0, mI.c)(+LI), eI = "function" === typeof eI ? eI : void 0 === eI ? WI : (0, mI.c)(+eI), GI.x = function(LI) {
        return arguments.length ? (II = "function" === typeof LI ? LI : (0, mI.c)(+LI), AI = null, GI) : II
      }, GI.x0 = function(LI) {
        return arguments.length ? (II = "function" === typeof LI ? LI : (0, mI.c)(+LI), GI) : II
      }, GI.x1 = function(II) {
        return arguments.length ? (AI = null == II ? null : "function" === typeof II ? II : (0, mI.c)(+II), GI) : AI
      }, GI.y = function(II) {
        return arguments.length ? (LI = "function" === typeof II ? II : (0, mI.c)(+II), eI = null, GI) : LI
      }, GI.y0 = function(II) {
        return arguments.length ? (LI = "function" === typeof II ? II : (0, mI.c)(+II), GI) : LI
      }, GI.y1 = function(II) {
        return arguments.length ? (eI = null == II ? null : "function" === typeof II ? II : (0, mI.c)(+II), GI) : eI
      }, GI.lineX0 = GI.lineY0 = function() {
        return uI().x(II).y(LI)
      }, GI.lineY1 = function() {
        return uI().x(II).y(eI)
      }, GI.lineX1 = function() {
        return uI().x(AI).y(LI)
      }, GI.defined = function(II) {
        return arguments.length ? (XI = "function" === typeof II ? II : (0, mI.c)(!!II), GI) : XI
      }, GI.curve = function(II) {
        return arguments.length ? (KI = II, null != aI && (SI = KI(aI)), GI) : KI
      }, GI.context = function(II) {
        return arguments.length ? (null == II ? aI = SI = null : SI = KI(aI = II), GI) : aI
      }, GI
    }
    var nI = eI(8884),
      DI = eI.n(nI),
      OI = eI(8156),
      MI = eI.n(OI),
      NI = eI(7970),
      ZI = eI(8326),
      jI = eI(8299),
      QI = eI(8056);

    function iI(II) {
      return iI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, iI(II)
    }

    function VI() {
      return VI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, VI.apply(this, arguments)
    }

    function EI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function xI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? EI(Object(eI), !0).forEach((function(LI) {
          YI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : EI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function YI(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != iI(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != iI(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == iI(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }
    var rI = {
        curveBasisClosed: function(II) {
          return new SI(II)
        },
        curveBasisOpen: function(II) {
          return new fI(II)
        },
        curveBasis: function(II) {
          return new KI(II)
        },
        curveBumpX: function(II) {
          return new GI(II, !0)
        },
        curveBumpY: function(II) {
          return new GI(II, !1)
        },
        curveLinearClosed: function(II) {
          return new uI(II)
        },
        curveLinear: TI,
        curveMonotoneX: function(II) {
          return new BI(II)
        },
        curveMonotoneY: function(II) {
          return new hI(II)
        },
        curveNatural: function(II) {
          return new zI(II)
        },
        curveStep: function(II) {
          return new CI(II, .5)
        },
        curveStepAfter: function(II) {
          return new CI(II, 1)
        },
        curveStepBefore: function(II) {
          return new CI(II, 0)
        }
      },
      RI = function(II) {
        return II.x === +II.x && II.y === +II.y
      },
      qI = function(II) {
        return II.x
      },
      tI = function(II) {
        return II.y
      },
      gI = function(II) {
        var LI, eI = II.type,
          AI = void 0 === eI ? "linear" : eI,
          XI = II.points,
          aI = void 0 === XI ? [] : XI,
          KI = II.baseLine,
          SI = II.layout,
          fI = II.connectNulls,
          GI = void 0 !== fI && fI,
          uI = function(II, LI) {
            if (MI()(II)) return II;
            var eI = "curve".concat(DI()(II));
            return "curveMonotone" !== eI && "curveBump" !== eI || !LI ? rI[eI] || TI : rI["".concat(eI).concat("vertical" === LI ? "Y" : "X")]
          }(AI, SI),
          yI = GI ? aI.filter((function(II) {
            return RI(II)
          })) : aI;
        if (Array.isArray(KI)) {
          var HI = GI ? KI.filter((function(II) {
              return RI(II)
            })) : KI,
            vI = yI.map((function(II, LI) {
              return xI(xI({}, II), {}, {
                base: HI[LI]
              })
            }));
          return (LI = "vertical" === SI ? lI().y(tI).x1(qI).x0((function(II) {
            return II.base.x
          })) : lI().x(qI).y1(tI).y0((function(II) {
            return II.base.y
          }))).defined(RI).curve(uI), LI(vI)
        }
        return (LI = "vertical" === SI && (0, QI.y)(KI) ? lI().y(tI).x1(qI).x0(KI) : (0, QI.y)(KI) ? lI().x(qI).y1(tI).y0(KI) : FI().x(qI).y(tI)).defined(RI).curve(uI), LI(yI)
      },
      PI = function(II) {
        var LI = II.className,
          eI = II.points,
          XI = II.path,
          aI = II.pathRef;
        if ((!eI || !eI.length) && !XI) return null;
        var KI = eI && eI.length ? gI(II) : XI;
        return AI.createElement("path", VI({}, (0, jI.e)(II, !1), (0, ZI.m)(II), {
          className: (0, NI.c)("recharts-curve", LI),
          d: KI,
          ref: aI
        }))
      }
  },
  8945: (II, LI, eI) => {
    eI.d(LI, {
      d: () => fI
    });
    var AI = eI(73),
      XI = eI(7970),
      aI = eI(8326),
      KI = eI(8299);

    function SI() {
      return SI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, SI.apply(this, arguments)
    }
    var fI = function(II) {
      var LI = II.cx,
        eI = II.cy,
        fI = II.r,
        GI = II.className,
        uI = (0, XI.c)("recharts-dot", GI);
      return LI === +LI && eI === +eI && fI === +fI ? AI.createElement("circle", SI({}, (0, KI.e)(II, !1), (0, aI.m)(II), {
        className: uI,
        cx: LI,
        cy: eI,
        r: fI
      })) : null
    }
  },
  8949: (II, LI, eI) => {
    eI.d(LI, {
      b: () => BI,
      c: () => cI
    });
    var AI = eI(73),
      XI = eI(7970),
      aI = eI(8951),
      KI = eI(8299);

    function SI(II) {
      return SI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, SI(II)
    }

    function fI() {
      return fI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, fI.apply(this, arguments)
    }

    function GI(II, LI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, LI) {
        var eI = null == II ? null : "undefined" != typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null != eI) {
          var AI, XI, aI, KI, SI = [],
            fI = !0,
            GI = !1;
          try {
            if (aI = (eI = eI.call(II)).next, 0 === LI) {
              if (Object(eI) !== eI) return;
              fI = !1
            } else
              for (; !(fI = (AI = aI.call(eI)).done) && (SI.push(AI.value), SI.length !== LI); fI = !0);
          } catch (II) {
            GI = !0, XI = II
          } finally {
            try {
              if (!fI && null != eI.return && (KI = eI.return(), Object(KI) !== KI)) return
            } finally {
              if (GI) throw XI
            }
          }
          return SI
        }
      }(II, LI) || function(II, LI) {
        if (!II) return;
        if ("string" === typeof II) return uI(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        "Object" === eI && II.constructor && (eI = II.constructor.name);
        if ("Map" === eI || "Set" === eI) return Array.from(II);
        if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return uI(II, LI)
      }(II, LI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function uI(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }

    function yI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function TI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? yI(Object(eI), !0).forEach((function(LI) {
          HI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : yI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function HI(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != SI(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != SI(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == SI(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }
    var vI = function(II, LI, eI, AI, XI) {
        var aI, KI = Math.min(Math.abs(eI) / 2, Math.abs(AI) / 2),
          SI = AI >= 0 ? 1 : -1,
          fI = eI >= 0 ? 1 : -1,
          GI = AI >= 0 && eI >= 0 || AI < 0 && eI < 0 ? 1 : 0;
        if (KI > 0 && XI instanceof Array) {
          for (var uI = [0, 0, 0, 0], yI = 0; yI < 4; yI++) uI[yI] = XI[yI] > KI ? KI : XI[yI];
          aI = "M".concat(II, ",").concat(LI + SI * uI[0]), uI[0] > 0 && (aI += "A ".concat(uI[0], ",").concat(uI[0], ",0,0,").concat(GI, ",").concat(II + fI * uI[0], ",").concat(LI)), aI += "L ".concat(II + eI - fI * uI[1], ",").concat(LI), uI[1] > 0 && (aI += "A ".concat(uI[1], ",").concat(uI[1], ",0,0,").concat(GI, ",\n        ").concat(II + eI, ",").concat(LI + SI * uI[1])), aI += "L ".concat(II + eI, ",").concat(LI + AI - SI * uI[2]), uI[2] > 0 && (aI += "A ".concat(uI[2], ",").concat(uI[2], ",0,0,").concat(GI, ",\n        ").concat(II + eI - fI * uI[2], ",").concat(LI + AI)), aI += "L ".concat(II + fI * uI[3], ",").concat(LI + AI), uI[3] > 0 && (aI += "A ".concat(uI[3], ",").concat(uI[3], ",0,0,").concat(GI, ",\n        ").concat(II, ",").concat(LI + AI - SI * uI[3])), aI += "Z"
        } else if (KI > 0 && XI === +XI && XI > 0) {
          var TI = Math.min(KI, XI);
          aI = "M ".concat(II, ",").concat(LI + SI * TI, "\n            A ").concat(TI, ",").concat(TI, ",0,0,").concat(GI, ",").concat(II + fI * TI, ",").concat(LI, "\n            L ").concat(II + eI - fI * TI, ",").concat(LI, "\n            A ").concat(TI, ",").concat(TI, ",0,0,").concat(GI, ",").concat(II + eI, ",").concat(LI + SI * TI, "\n            L ").concat(II + eI, ",").concat(LI + AI - SI * TI, "\n            A ").concat(TI, ",").concat(TI, ",0,0,").concat(GI, ",").concat(II + eI - fI * TI, ",").concat(LI + AI, "\n            L ").concat(II + fI * TI, ",").concat(LI + AI, "\n            A ").concat(TI, ",").concat(TI, ",0,0,").concat(GI, ",").concat(II, ",").concat(LI + AI - SI * TI, " Z")
        } else aI = "M ".concat(II, ",").concat(LI, " h ").concat(eI, " v ").concat(AI, " h ").concat(-eI, " Z");
        return aI
      },
      cI = function(II, LI) {
        if (!II || !LI) return !1;
        var eI = II.x,
          AI = II.y,
          XI = LI.x,
          aI = LI.y,
          KI = LI.width,
          SI = LI.height;
        if (Math.abs(KI) > 0 && Math.abs(SI) > 0) {
          var fI = Math.min(XI, XI + KI),
            GI = Math.max(XI, XI + KI),
            uI = Math.min(aI, aI + SI),
            yI = Math.max(aI, aI + SI);
          return eI >= fI && eI <= GI && AI >= uI && AI <= yI
        }
        return !1
      },
      JI = {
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
      BI = function(II) {
        var LI = TI(TI({}, JI), II),
          eI = (0, AI.useRef)(),
          SI = GI((0, AI.useState)(-1), 2),
          uI = SI[0],
          yI = SI[1];
        (0, AI.useEffect)((function() {
          if (eI.current && eI.current.getTotalLength) try {
            var II = eI.current.getTotalLength();
            II && yI(II)
          } catch (LI) {}
        }), []);
        var HI = LI.x,
          cI = LI.y,
          BI = LI.width,
          hI = LI.height,
          pI = LI.radius,
          zI = LI.className,
          dI = LI.animationEasing,
          CI = LI.animationDuration,
          wI = LI.animationBegin,
          mI = LI.isAnimationActive,
          UI = LI.isUpdateAnimationActive;
        if (HI !== +HI || cI !== +cI || BI !== +BI || hI !== +hI || 0 === BI || 0 === hI) return null;
        var sI = (0, XI.c)("recharts-rectangle", zI);
        return UI ? AI.createElement(aI.c, {
          canBegin: uI > 0,
          from: {
            width: BI,
            height: hI,
            x: HI,
            y: cI
          },
          to: {
            width: BI,
            height: hI,
            x: HI,
            y: cI
          },
          duration: CI,
          animationEasing: dI,
          isActive: UI
        }, (function(II) {
          var XI = II.width,
            SI = II.height,
            GI = II.x,
            yI = II.y;
          return AI.createElement(aI.c, {
            canBegin: uI > 0,
            from: "0px ".concat(-1 === uI ? 1 : uI, "px"),
            to: "".concat(uI, "px 0px"),
            attributeName: "strokeDasharray",
            iy: wI,
            duration: CI,
            isActive: mI,
            easing: dI
          }, AI.createElement("path", fI({}, (0, KI.e)(LI, !0), {
            className: sI,
            d: vI(GI, yI, XI, SI, pI),
            ref: eI
          })))
        })) : AI.createElement("path", fI({}, (0, KI.e)(LI, !0), {
          className: sI,
          d: vI(HI, cI, BI, hI, pI)
        }))
      }
  },
  9162: (II, LI, eI) => {
    eI.d(LI, {
      c: () => JI
    });
    var AI = eI(73),
      XI = eI(7970),
      aI = eI(8299),
      KI = eI(9077),
      SI = eI(8056);

    function fI(II) {
      return fI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, fI(II)
    }

    function GI() {
      return GI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, GI.apply(this, arguments)
    }

    function uI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function yI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? uI(Object(eI), !0).forEach((function(LI) {
          TI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : uI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function TI(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != fI(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != fI(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == fI(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }
    var HI = function(II) {
        var LI = II.cx,
          eI = II.cy,
          AI = II.radius,
          XI = II.angle,
          aI = II.sign,
          SI = II.isExternal,
          fI = II.cornerRadius,
          GI = II.cornerIsExternal,
          uI = fI * (SI ? 1 : -1) + AI,
          yI = Math.asin(fI / uI) / KI.e,
          TI = GI ? XI : XI + aI * yI,
          HI = GI ? XI - aI * yI : XI;
        return {
          center: (0, KI.j)(LI, eI, uI, TI),
          circleTangency: (0, KI.j)(LI, eI, AI, TI),
          lineTangency: (0, KI.j)(LI, eI, uI * Math.cos(yI * KI.e), HI),
          Wy: yI
        }
      },
      vI = function(II) {
        var LI = II.cx,
          eI = II.cy,
          AI = II.innerRadius,
          XI = II.outerRadius,
          aI = II.startAngle,
          fI = function(II, LI) {
            return (0, SI.D)(LI - II) * Math.min(Math.abs(LI - II), 359.999)
          }(aI, II.endAngle),
          GI = aI + fI,
          uI = (0, KI.j)(LI, eI, XI, aI),
          yI = (0, KI.j)(LI, eI, XI, GI),
          TI = "M ".concat(uI.x, ",").concat(uI.y, "\n    A ").concat(XI, ",").concat(XI, ",0,\n    ").concat(+(Math.abs(fI) > 180), ",").concat(+(aI > GI), ",\n    ").concat(yI.x, ",").concat(yI.y, "\n  ");
        if (AI > 0) {
          var HI = (0, KI.j)(LI, eI, AI, aI),
            vI = (0, KI.j)(LI, eI, AI, GI);
          TI += "L ".concat(vI.x, ",").concat(vI.y, "\n            A ").concat(AI, ",").concat(AI, ",0,\n            ").concat(+(Math.abs(fI) > 180), ",").concat(+(aI <= GI), ",\n            ").concat(HI.x, ",").concat(HI.y, " Z")
        } else TI += "L ".concat(LI, ",").concat(eI, " Z");
        return TI
      },
      cI = {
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
      JI = function(II) {
        var LI = yI(yI({}, cI), II),
          eI = LI.cx,
          KI = LI.cy,
          fI = LI.innerRadius,
          uI = LI.outerRadius,
          TI = LI.cornerRadius,
          JI = LI.forceCornerRadius,
          BI = LI.cornerIsExternal,
          hI = LI.startAngle,
          pI = LI.endAngle,
          zI = LI.className;
        if (uI < fI || hI === pI) return null;
        var dI, CI = (0, XI.c)("recharts-sector", zI),
          wI = uI - fI,
          mI = (0, SI.k)(TI, wI, 0, !0);
        return dI = mI > 0 && Math.abs(hI - pI) < 360 ? function(II) {
          var LI = II.cx,
            eI = II.cy,
            AI = II.innerRadius,
            XI = II.outerRadius,
            aI = II.cornerRadius,
            KI = II.forceCornerRadius,
            fI = II.cornerIsExternal,
            GI = II.startAngle,
            uI = II.endAngle,
            yI = (0, SI.D)(uI - GI),
            TI = HI({
              cx: LI,
              cy: eI,
              radius: XI,
              angle: GI,
              sign: yI,
              cornerRadius: aI,
              cornerIsExternal: fI
            }),
            cI = TI.circleTangency,
            JI = TI.lineTangency,
            BI = TI.Wy,
            hI = HI({
              cx: LI,
              cy: eI,
              radius: XI,
              angle: uI,
              sign: -yI,
              cornerRadius: aI,
              cornerIsExternal: fI
            }),
            pI = hI.circleTangency,
            zI = hI.lineTangency,
            dI = hI.Wy,
            CI = fI ? Math.abs(GI - uI) : Math.abs(GI - uI) - BI - dI;
          if (CI < 0) return KI ? "M ".concat(JI.x, ",").concat(JI.y, "\n        a").concat(aI, ",").concat(aI, ",0,0,1,").concat(2 * aI, ",0\n        a").concat(aI, ",").concat(aI, ",0,0,1,").concat(2 * -aI, ",0\n      ") : vI({
            cx: LI,
            cy: eI,
            innerRadius: AI,
            outerRadius: XI,
            startAngle: GI,
            endAngle: uI
          });
          var wI = "M ".concat(JI.x, ",").concat(JI.y, "\n    A").concat(aI, ",").concat(aI, ",0,0,").concat(+(yI < 0), ",").concat(cI.x, ",").concat(cI.y, "\n    A").concat(XI, ",").concat(XI, ",0,").concat(+(CI > 180), ",").concat(+(yI < 0), ",").concat(pI.x, ",").concat(pI.y, "\n    A").concat(aI, ",").concat(aI, ",0,0,").concat(+(yI < 0), ",").concat(zI.x, ",").concat(zI.y, "\n  ");
          if (AI > 0) {
            var mI = HI({
                cx: LI,
                cy: eI,
                radius: AI,
                angle: GI,
                sign: yI,
                isExternal: !0,
                cornerRadius: aI,
                cornerIsExternal: fI
              }),
              UI = mI.circleTangency,
              sI = mI.lineTangency,
              WI = mI.Wy,
              FI = HI({
                cx: LI,
                cy: eI,
                radius: AI,
                angle: uI,
                sign: -yI,
                isExternal: !0,
                cornerRadius: aI,
                cornerIsExternal: fI
              }),
              lI = FI.circleTangency,
              nI = FI.lineTangency,
              DI = FI.Wy,
              OI = fI ? Math.abs(GI - uI) : Math.abs(GI - uI) - WI - DI;
            if (OI < 0 && 0 === aI) return "".concat(wI, "L").concat(LI, ",").concat(eI, "Z");
            wI += "L".concat(nI.x, ",").concat(nI.y, "\n      A").concat(aI, ",").concat(aI, ",0,0,").concat(+(yI < 0), ",").concat(lI.x, ",").concat(lI.y, "\n      A").concat(AI, ",").concat(AI, ",0,").concat(+(OI > 180), ",").concat(+(yI > 0), ",").concat(UI.x, ",").concat(UI.y, "\n      A").concat(aI, ",").concat(aI, ",0,0,").concat(+(yI < 0), ",").concat(sI.x, ",").concat(sI.y, "Z")
          } else wI += "L".concat(LI, ",").concat(eI, "Z");
          return wI
        }({
          cx: eI,
          cy: KI,
          innerRadius: fI,
          outerRadius: uI,
          cornerRadius: Math.min(mI, wI / 2),
          forceCornerRadius: JI,
          cornerIsExternal: BI,
          startAngle: hI,
          endAngle: pI
        }) : vI({
          cx: eI,
          cy: KI,
          innerRadius: fI,
          outerRadius: uI,
          startAngle: hI,
          endAngle: pI
        }), AI.createElement("path", GI({}, (0, aI.e)(LI, !0), {
          className: CI,
          d: dI,
          role: "img"
        }))
      }
  },
  8879: (II, LI, eI) => {
    eI.d(LI, {
      d: () => xI
    });
    var AI = eI(73),
      XI = eI(8884),
      aI = eI.n(XI);
    Math.abs, Math.atan2;
    const KI = Math.cos,
      SI = (Math.max, Math.min, Math.sin),
      fI = Math.sqrt,
      GI = Math.PI,
      uI = 2 * GI;
    const yI = {
        draw(II, LI) {
          const eI = fI(LI / GI);
          II.moveTo(eI, 0), II.arc(0, 0, eI, 0, uI)
        }
      },
      TI = {
        draw(II, LI) {
          const eI = fI(LI / 5) / 2;
          II.moveTo(-3 * eI, -eI), II.lineTo(-eI, -eI), II.lineTo(-eI, -3 * eI), II.lineTo(eI, -3 * eI), II.lineTo(eI, -eI), II.lineTo(3 * eI, -eI), II.lineTo(3 * eI, eI), II.lineTo(eI, eI), II.lineTo(eI, 3 * eI), II.lineTo(-eI, 3 * eI), II.lineTo(-eI, eI), II.lineTo(-3 * eI, eI), II.closePath()
        }
      },
      HI = fI(1 / 3),
      vI = 2 * HI,
      cI = {
        draw(II, LI) {
          const eI = fI(LI / vI),
            AI = eI * HI;
          II.moveTo(0, -eI), II.lineTo(AI, 0), II.lineTo(0, eI), II.lineTo(-AI, 0), II.closePath()
        }
      },
      JI = {
        draw(II, LI) {
          const eI = fI(LI),
            AI = -eI / 2;
          II.rect(AI, AI, eI, eI)
        }
      },
      BI = SI(GI / 10) / SI(7 * GI / 10),
      hI = SI(uI / 10) * BI,
      pI = -KI(uI / 10) * BI,
      zI = {
        draw(II, LI) {
          const eI = fI(.8908130915292852 * LI),
            AI = hI * eI,
            XI = pI * eI;
          II.moveTo(0, -eI), II.lineTo(AI, XI);
          for (let aI = 1; aI < 5; ++aI) {
            const LI = uI * aI / 5,
              fI = KI(LI),
              GI = SI(LI);
            II.lineTo(GI * eI, -fI * eI), II.lineTo(fI * AI - GI * XI, GI * AI + fI * XI)
          }
          II.closePath()
        }
      },
      dI = fI(3),
      CI = {
        draw(II, LI) {
          const eI = -fI(LI / (3 * dI));
          II.moveTo(0, 2 * eI), II.lineTo(-dI * eI, -eI), II.lineTo(dI * eI, -eI), II.closePath()
        }
      },
      wI = -.5,
      mI = fI(3) / 2,
      UI = 1 / fI(12),
      sI = 3 * (UI / 2 + 1),
      WI = {
        draw(II, LI) {
          const eI = fI(LI / sI),
            AI = eI / 2,
            XI = eI * UI,
            aI = AI,
            KI = eI * UI + eI,
            SI = -aI,
            GI = KI;
          II.moveTo(AI, XI), II.lineTo(aI, KI), II.lineTo(SI, GI), II.lineTo(wI * AI - mI * XI, mI * AI + wI * XI), II.lineTo(wI * aI - mI * KI, mI * aI + wI * KI), II.lineTo(wI * SI - mI * GI, mI * SI + wI * GI), II.lineTo(wI * AI + mI * XI, wI * XI - mI * AI), II.lineTo(wI * aI + mI * KI, wI * KI - mI * aI), II.lineTo(wI * SI + mI * GI, wI * GI - mI * SI), II.closePath()
        }
      };
    var FI = eI(8934),
      lI = eI(8943);
    fI(3), fI(3);
    var nI = eI(7970),
      DI = eI(8299);

    function OI(II) {
      return OI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, OI(II)
    }
    var MI = ["type", "size", "sizeType"];

    function NI() {
      return NI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, NI.apply(this, arguments)
    }

    function ZI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function jI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? ZI(Object(eI), !0).forEach((function(LI) {
          QI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : ZI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function QI(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != OI(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != OI(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == OI(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function iI(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if (Object.prototype.hasOwnProperty.call(II, AI)) {
            if (LI.indexOf(AI) >= 0) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }
    var VI = {
        symbolCircle: yI,
        symbolCross: TI,
        symbolDiamond: cI,
        symbolSquare: JI,
        symbolStar: zI,
        symbolTriangle: CI,
        symbolWye: WI
      },
      EI = Math.PI / 180,
      xI = function(II) {
        var LI = II.type,
          eI = void 0 === LI ? "circle" : LI,
          XI = II.size,
          KI = void 0 === XI ? 64 : XI,
          SI = II.sizeType,
          fI = void 0 === SI ? "area" : SI,
          GI = jI(jI({}, iI(II, MI)), {}, {
            type: eI,
            size: KI,
            sizeType: fI
          }),
          uI = GI.className,
          TI = GI.cx,
          HI = GI.cy,
          vI = (0, DI.e)(GI, !0);
        return TI === +TI && HI === +HI && KI === +KI ? AI.createElement("path", NI({}, vI, {
          className: (0, nI.c)("recharts-symbols", uI),
          transform: "translate(".concat(TI, ", ").concat(HI, ")"),
          d: function() {
            var II = function(II) {
                var LI = "symbol".concat(aI()(II));
                return VI[LI] || yI
              }(eI),
              LI = function(II, LI) {
                let eI = null,
                  AI = (0, lI.b)(XI);

                function XI() {
                  let XI;
                  if (eI || (eI = XI = AI()), II.apply(this, arguments).draw(eI, +LI.apply(this, arguments)), XI) return eI = null, XI + "" || null
                }
                return II = "function" === typeof II ? II : (0, FI.c)(II || yI), LI = "function" === typeof LI ? LI : (0, FI.c)(void 0 === LI ? 64 : +LI), XI.type = function(LI) {
                  return arguments.length ? (II = "function" === typeof LI ? LI : (0, FI.c)(LI), XI) : II
                }, XI.size = function(II) {
                  return arguments.length ? (LI = "function" === typeof II ? II : (0, FI.c)(+II), XI) : LI
                }, XI.context = function(II) {
                  return arguments.length ? (eI = null == II ? null : II, XI) : eI
                }, XI
              }().type(II).size(function(II, LI, eI) {
                if ("area" === LI) return II;
                switch (eI) {
                  case "cross":
                    return 5 * II * II / 9;
                  case "diamond":
                    return .5 * II * II / Math.sqrt(3);
                  case "square":
                    return II * II;
                  case "star":
                    var AI = 18 * EI;
                    return 1.25 * II * II * (Math.tan(AI) - Math.tan(2 * AI) * Math.pow(Math.tan(AI), 2));
                  case "triangle":
                    return Math.sqrt(3) * II * II / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * II * II / 8;
                  default:
                    return Math.PI * II * II / 4
                }
              }(KI, fI, eI));
            return LI()
          }()
        })) : null
      };
    xI.registerSymbol = function(II, LI) {
      VI["symbol".concat(aI()(II))] = LI
    }
  },
  9148: (II, LI, eI) => {
    eI.d(LI, {
      d: () => QI,
      e: () => RI,
      f: () => iI,
      j: () => VI,
      n: () => EI
    });
    var AI = eI(73),
      XI = eI(8156),
      aI = eI.n(XI),
      KI = eI(9152),
      SI = eI.n(KI),
      fI = eI(9159),
      GI = eI.n(fI),
      uI = eI(9039),
      yI = eI.n(uI),
      TI = eI(8949),
      HI = eI(7970),
      vI = eI(8951),
      cI = eI(8299);

    function JI(II) {
      return JI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, JI(II)
    }

    function BI() {
      return BI = Object.assign ? Object.assign.bind() : function(II) {
        for (var LI = 1; LI < arguments.length; LI++) {
          var eI = arguments[LI];
          for (var AI in eI) Object.prototype.hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
        }
        return II
      }, BI.apply(this, arguments)
    }

    function hI(II, LI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, LI) {
        var eI = null == II ? null : "undefined" != typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
        if (null != eI) {
          var AI, XI, aI, KI, SI = [],
            fI = !0,
            GI = !1;
          try {
            if (aI = (eI = eI.call(II)).next, 0 === LI) {
              if (Object(eI) !== eI) return;
              fI = !1
            } else
              for (; !(fI = (AI = aI.call(eI)).done) && (SI.push(AI.value), SI.length !== LI); fI = !0);
          } catch (II) {
            GI = !0, XI = II
          } finally {
            try {
              if (!fI && null != eI.return && (KI = eI.return(), Object(KI) !== KI)) return
            } finally {
              if (GI) throw XI
            }
          }
          return SI
        }
      }(II, LI) || function(II, LI) {
        if (!II) return;
        if ("string" === typeof II) return pI(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        "Object" === eI && II.constructor && (eI = II.constructor.name);
        if ("Map" === eI || "Set" === eI) return Array.from(II);
        if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return pI(II, LI)
      }(II, LI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function pI(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }

    function zI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function dI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? zI(Object(eI), !0).forEach((function(LI) {
          CI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : zI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function CI(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != JI(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != JI(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == JI(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }
    var wI = function(II, LI, eI, AI, XI) {
        var aI, KI = eI - AI;
        return aI = "M ".concat(II, ",").concat(LI), aI += "L ".concat(II + eI, ",").concat(LI), aI += "L ".concat(II + eI - KI / 2, ",").concat(LI + XI), aI += "L ".concat(II + eI - KI / 2 - AI, ",").concat(LI + XI), aI += "L ".concat(II, ",").concat(LI, " Z")
      },
      mI = {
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
      UI = function(II) {
        var LI = dI(dI({}, mI), II),
          eI = (0, AI.useRef)(),
          XI = hI((0, AI.useState)(-1), 2),
          aI = XI[0],
          KI = XI[1];
        (0, AI.useEffect)((function() {
          if (eI.current && eI.current.getTotalLength) try {
            var II = eI.current.getTotalLength();
            II && KI(II)
          } catch (LI) {}
        }), []);
        var SI = LI.x,
          fI = LI.y,
          GI = LI.upperWidth,
          uI = LI.lowerWidth,
          yI = LI.height,
          TI = LI.className,
          JI = LI.animationEasing,
          pI = LI.animationDuration,
          zI = LI.animationBegin,
          CI = LI.isUpdateAnimationActive;
        if (SI !== +SI || fI !== +fI || GI !== +GI || uI !== +uI || yI !== +yI || 0 === GI && 0 === uI || 0 === yI) return null;
        var UI = (0, HI.c)("recharts-trapezoid", TI);
        return CI ? AI.createElement(vI.c, {
          canBegin: aI > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: yI,
            x: SI,
            y: fI
          },
          to: {
            upperWidth: GI,
            lowerWidth: uI,
            height: yI,
            x: SI,
            y: fI
          },
          duration: pI,
          animationEasing: JI,
          isActive: CI
        }, (function(II) {
          var XI = II.upperWidth,
            KI = II.lowerWidth,
            SI = II.height,
            fI = II.x,
            GI = II.y;
          return AI.createElement(vI.c, {
            canBegin: aI > 0,
            from: "0px ".concat(-1 === aI ? 1 : aI, "px"),
            to: "".concat(aI, "px 0px"),
            attributeName: "strokeDasharray",
            iy: zI,
            duration: pI,
            easing: JI
          }, AI.createElement("path", BI({}, (0, cI.e)(LI, !0), {
            className: UI,
            d: wI(fI, GI, XI, KI, SI),
            ref: eI
          })))
        })) : AI.createElement("g", null, AI.createElement("path", BI({}, (0, cI.e)(LI, !0), {
          className: UI,
          d: wI(SI, fI, GI, uI, yI)
        })))
      },
      sI = eI(9162),
      WI = eI(8811),
      FI = eI(8879),
      lI = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function nI(II) {
      return nI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, nI(II)
    }

    function DI(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if (Object.prototype.hasOwnProperty.call(II, AI)) {
            if (LI.indexOf(AI) >= 0) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }

    function OI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function MI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? OI(Object(eI), !0).forEach((function(LI) {
          NI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : OI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function NI(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != nI(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != nI(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == nI(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function ZI(II, LI) {
      return MI(MI({}, LI), II)
    }

    function jI(II) {
      var LI = II.shapeType,
        eI = II.elementProps;
      switch (LI) {
        case "rectangle":
          return AI.createElement(TI.b, eI);
        case "trapezoid":
          return AI.createElement(UI, eI);
        case "sector":
          return AI.createElement(sI.c, eI);
        case "symbols":
          if (function(II) {
              return "symbols" === II
            }(LI)) return AI.createElement(FI.d, eI);
          break;
        default:
          return null
      }
    }

    function QI(II) {
      var LI, eI = II.option,
        XI = II.shapeType,
        KI = II.propTransformer,
        fI = void 0 === KI ? ZI : KI,
        uI = II.activeClassName,
        yI = void 0 === uI ? "recharts-active-shape" : uI,
        TI = II.isActive,
        HI = DI(II, lI);
      if ((0, AI.isValidElement)(eI)) LI = (0, AI.cloneElement)(eI, MI(MI({}, HI), function(II) {
        return (0, AI.isValidElement)(II) ? II.props : II
      }(eI)));
      else if (aI()(eI)) LI = eI(HI);
      else if (SI()(eI) && !GI()(eI)) {
        var vI = fI(eI, HI);
        LI = AI.createElement(jI, {
          shapeType: XI,
          elementProps: vI
        })
      } else {
        var cI = HI;
        LI = AI.createElement(jI, {
          shapeType: XI,
          elementProps: cI
        })
      }
      return TI ? AI.createElement(WI.c, {
        className: yI
      }, LI) : LI
    }

    function iI(II, LI) {
      return null != LI && "trapezoids" in II.props
    }

    function VI(II, LI) {
      return null != LI && "sectors" in II.props
    }

    function EI(II, LI) {
      return null != LI && "points" in II.props
    }

    function xI(II, LI) {
      var eI, AI, XI = II.x === (null === LI || void 0 === LI || null === (eI = LI.labelViewBox) || void 0 === eI ? void 0 : eI.x) || II.x === LI.x,
        aI = II.y === (null === LI || void 0 === LI || null === (AI = LI.labelViewBox) || void 0 === AI ? void 0 : AI.y) || II.y === LI.y;
      return XI && aI
    }

    function YI(II, LI) {
      var eI = II.endAngle === LI.endAngle,
        AI = II.startAngle === LI.startAngle;
      return eI && AI
    }

    function rI(II, LI) {
      var eI = II.x === LI.x,
        AI = II.y === LI.y,
        XI = II.z === LI.z;
      return eI && AI && XI
    }

    function RI(II) {
      var LI = II.activeTooltipItem,
        eI = II.graphicalItem,
        AI = II.itemData,
        XI = function(II, LI) {
          var eI;
          return iI(II, LI) ? eI = "trapezoids" : VI(II, LI) ? eI = "sectors" : EI(II, LI) && (eI = "points"), eI
        }(eI, LI),
        aI = function(II, LI) {
          var eI, AI;
          return iI(II, LI) ? null === (eI = LI.tooltipPayload) || void 0 === eI || null === (eI = eI[0]) || void 0 === eI || null === (eI = eI.payload) || void 0 === eI ? void 0 : eI.payload : VI(II, LI) ? null === (AI = LI.tooltipPayload) || void 0 === AI || null === (AI = AI[0]) || void 0 === AI || null === (AI = AI.payload) || void 0 === AI ? void 0 : AI.payload : EI(II, LI) ? LI.payload : {}
        }(eI, LI),
        KI = AI.filter((function(II, AI) {
          var KI = yI()(aI, II),
            SI = eI.props[XI].filter((function(II) {
              var AI = function(II, LI) {
                var eI;
                return iI(II, LI) ? eI = xI : VI(II, LI) ? eI = YI : EI(II, LI) && (eI = rI), eI
              }(eI, LI);
              return AI(II, LI)
            })),
            fI = eI.props[XI].indexOf(SI[SI.length - 1]);
          return KI && AI === fI
        }));
      return AI.indexOf(KI[KI.length - 1])
    }
  },
  9091: (II, LI, eI) => {
    eI.d(LI, {
      c: () => dI,
      d: () => BI,
      e: () => CI,
      g: () => pI,
      j: () => hI
    });
    var AI = eI(9098),
      XI = eI.n(AI),
      aI = eI(9111),
      KI = eI.n(aI),
      SI = eI(8972),
      fI = eI(8299),
      GI = eI(8056),
      uI = eI(9127);

    function yI(II) {
      return yI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, yI(II)
    }

    function TI(II, LI) {
      for (var eI = 0; eI < LI.length; eI++) {
        var AI = LI[eI];
        AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, JI(AI.key), AI)
      }
    }

    function HI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function vI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? HI(Object(eI), !0).forEach((function(LI) {
          cI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : HI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function cI(II, LI, eI) {
      return (LI = JI(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function JI(II) {
      var LI = function(II, LI) {
        if ("object" != yI(II) || !II) return II;
        var eI = II[Symbol.toPrimitive];
        if (void 0 !== eI) {
          var AI = eI.call(II, LI || "default");
          if ("object" != yI(AI)) return AI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === LI ? String : Number)(II)
      }(II, "string");
      return "symbol" == yI(LI) ? LI : LI + ""
    }
    var BI = function(II, LI, eI, AI, XI) {
        var aI = II.width,
          KI = II.height,
          yI = II.layout,
          TI = II.children,
          HI = Object.keys(LI),
          JI = {
            left: eI.left,
            leftMirror: eI.left,
            right: aI - eI.right,
            rightMirror: aI - eI.right,
            top: eI.top,
            topMirror: eI.top,
            bottom: KI - eI.bottom,
            bottomMirror: KI - eI.bottom
          },
          BI = !!(0, fI.l)(TI, uI.c);
        return HI.reduce((function(aI, KI) {
          var fI, uI, TI, HI, hI, pI = LI[KI],
            zI = pI.orientation,
            dI = pI.domain,
            CI = pI.padding,
            wI = void 0 === CI ? {} : CI,
            mI = pI.mirror,
            UI = pI.reversed,
            sI = "".concat(zI).concat(mI ? "Mirror" : "");
          if ("number" === pI.type && ("gap" === pI.padding || "no-gap" === pI.padding)) {
            var WI = dI[1] - dI[0],
              FI = 1 / 0,
              lI = pI.categoricalDomain.sort(GI.b);
            if (lI.forEach((function(II, LI) {
                LI > 0 && (FI = Math.min((II || 0) - (lI[LI - 1] || 0), FI))
              })), Number.isFinite(FI)) {
              var nI = FI / WI,
                DI = "vertical" === pI.layout ? eI.height : eI.width;
              if ("gap" === pI.padding && (fI = nI * DI / 2), "no-gap" === pI.padding) {
                var OI = (0, GI.k)(II.barCategoryGap, nI * DI),
                  MI = nI * DI / 2;
                fI = MI - OI - (MI - OI) / DI * OI
              }
            }
          }
          uI = "xAxis" === AI ? [eI.left + (wI.left || 0) + (fI || 0), eI.left + eI.width - (wI.right || 0) - (fI || 0)] : "yAxis" === AI ? "horizontal" === yI ? [eI.top + eI.height - (wI.bottom || 0), eI.top + (wI.top || 0)] : [eI.top + (wI.top || 0) + (fI || 0), eI.top + eI.height - (wI.bottom || 0) - (fI || 0)] : pI.range, UI && (uI = [uI[1], uI[0]]);
          var NI = (0, SI.jb)(pI, XI, BI),
            ZI = NI.scale,
            jI = NI.realScaleType;
          ZI.domain(dI).range(uI), (0, SI.g)(ZI);
          var QI = (0, SI.W)(ZI, vI(vI({}, pI), {}, {
            realScaleType: jI
          }));
          "xAxis" === AI ? (hI = "top" === zI && !mI || "bottom" === zI && mI, TI = eI.left, HI = JI[sI] - hI * pI.height) : "yAxis" === AI && (hI = "left" === zI && !mI || "right" === zI && mI, TI = JI[sI] - hI * pI.width, HI = eI.top);
          var iI = vI(vI(vI({}, pI), QI), {}, {
            realScaleType: jI,
            x: TI,
            y: HI,
            scale: ZI,
            width: "xAxis" === AI ? eI.width : pI.width,
            height: "yAxis" === AI ? eI.height : pI.height
          });
          return iI.bandSize = (0, SI.q)(iI, QI), pI.hide || "xAxis" !== AI ? pI.hide || (JI[sI] += (hI ? -1 : 1) * iI.width) : JI[sI] += (hI ? -1 : 1) * iI.height, vI(vI({}, aI), {}, cI({}, KI, iI))
        }), {})
      },
      hI = function(II, LI) {
        var eI = II.x,
          AI = II.y,
          XI = LI.x,
          aI = LI.y;
        return {
          x: Math.min(eI, XI),
          y: Math.min(AI, aI),
          width: Math.abs(XI - eI),
          height: Math.abs(aI - AI)
        }
      },
      pI = function(II) {
        var LI = II.x1,
          eI = II.y1,
          AI = II.x2,
          XI = II.y2;
        return hI({
          x: LI,
          y: eI
        }, {
          x: AI,
          y: XI
        })
      },
      zI = function() {
        function II(LI) {
          ! function(II, LI) {
            if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
          }(this, II), this.scale = LI
        }
        return LI = II, eI = [{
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
          value: function(II) {
            var LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              eI = LI.bandAware,
              AI = LI.position;
            if (void 0 !== II) {
              if (AI) switch (AI) {
                case "start":
                default:
                  return this.scale(II);
                case "middle":
                  var XI = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(II) + XI;
                case "end":
                  var aI = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(II) + aI
              }
              if (eI) {
                var KI = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(II) + KI
              }
              return this.scale(II)
            }
          }
        }, {
          key: "isInRange",
          value: function(II) {
            var LI = this.range(),
              eI = LI[0],
              AI = LI[LI.length - 1];
            return eI <= AI ? II >= eI && II <= AI : II >= AI && II <= eI
          }
        }], AI = [{
          key: "create",
          value: function(LI) {
            return new II(LI)
          }
        }], eI && TI(LI.prototype, eI), AI && TI(LI, AI), Object.defineProperty(LI, "prototype", {
          writable: !1
        }), LI;
        var LI, eI, AI
      }();
    cI(zI, "EPS", 1e-4);
    var dI = function(II) {
      var LI = Object.keys(II).reduce((function(LI, eI) {
        return vI(vI({}, LI), {}, cI({}, eI, zI.create(II[eI])))
      }), {});
      return vI(vI({}, LI), {}, {
        apply: function(II) {
          var eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            AI = eI.bandAware,
            aI = eI.position;
          return XI()(II, (function(II, eI) {
            return LI[eI].apply(II, {
              bandAware: AI,
              position: aI
            })
          }))
        },
        isInRange: function(II) {
          return KI()(II, (function(II, eI) {
            return LI[eI].isInRange(II)
          }))
        }
      })
    };
    var CI = function(II) {
      var LI = II.width,
        eI = II.height,
        AI = function(II) {
          return (II % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        XI = AI * Math.PI / 180,
        aI = Math.atan(eI / LI),
        KI = XI > aI && XI < Math.PI - aI ? eI / Math.sin(XI) : LI / Math.cos(XI);
      return Math.abs(KI)
    }
  },
  8972: (II, LI, eI) => {
    eI.d(LI, {
      d: () => DK,
      f: () => WK,
      g: () => YK,
      j: () => VK,
      m: () => rK,
      q: () => aS,
      r: () => nK,
      u: () => lK,
      y: () => oK,
      z: () => kK,
      B: () => bK,
      E: () => jK,
      I: () => sK,
      J: () => NK,
      K: () => LS,
      L: () => FK,
      M: () => gK,
      Q: () => IS,
      U: () => QK,
      W: () => PK,
      X: () => SS,
      _: () => UK,
      $: () => ZK,
      cb: () => KS,
      fb: () => MK,
      jb: () => EK,
      lb: () => XS,
      ob: () => RK
    });
    var AI = {};
    eI.r(AI), eI.d(AI, {
      scaleBand: () => XI.e,
      scaleDiverging: () => fa,
      scaleDivergingLog: () => Ga,
      scaleDivergingPow: () => ya,
      scaleDivergingSqrt: () => Ta,
      scaleDivergingSymlog: () => ua,
      scaleIdentity: () => gL,
      scaleImplicit: () => Ge.d,
      scaleLinear: () => tL,
      scaleLog: () => Xe,
      scaleOrdinal: () => Ge.b,
      scalePoint: () => XI.f,
      scalePow: () => ve,
      scaleQuantile: () => se,
      scaleQuantize: () => We,
      scaleRadial: () => Be,
      scaleSequential: () => La,
      scaleSequentialLog: () => ea,
      scaleSequentialPow: () => Xa,
      scaleSequentialQuantile: () => Ka,
      scaleSequentialSqrt: () => aa,
      scaleSequentialSymlog: () => Aa,
      scaleSqrt: () => ce,
      scaleSymlog: () => fe,
      scaleThreshold: () => Fe,
      scaleTime: () => bX,
      scaleUtc: () => kX,
      tickFormat: () => RL
    });
    var XI = eI(8975);
    const aI = Math.sqrt(50),
      KI = Math.sqrt(10),
      SI = Math.sqrt(2);

    function fI(II, LI, eI) {
      const AI = (LI - II) / Math.max(0, eI),
        XI = Math.floor(Math.log10(AI)),
        GI = AI / Math.pow(10, XI),
        uI = GI >= aI ? 10 : GI >= KI ? 5 : GI >= SI ? 2 : 1;
      let yI, TI, HI;
      return XI < 0 ? (HI = Math.pow(10, -XI) / uI, yI = Math.round(II * HI), TI = Math.round(LI * HI), yI / HI < II && ++yI, TI / HI > LI && --TI, HI = -HI) : (HI = Math.pow(10, XI) * uI, yI = Math.round(II / HI), TI = Math.round(LI / HI), yI * HI < II && ++yI, TI * HI > LI && --TI), TI < yI && .5 <= eI && eI < 2 ? fI(II, LI, 2 * eI) : [yI, TI, HI]
    }

    function GI(II, LI, eI) {
      if (!((eI = +eI) > 0)) return [];
      if ((II = +II) === (LI = +LI)) return [II];
      const AI = LI < II,
        [XI, aI, KI] = AI ? fI(LI, II, eI) : fI(II, LI, eI);
      if (!(aI >= XI)) return [];
      const SI = aI - XI + 1,
        GI = new Array(SI);
      if (AI)
        if (KI < 0)
          for (let fI = 0; fI < SI; ++fI) GI[fI] = (aI - fI) / -KI;
        else
          for (let fI = 0; fI < SI; ++fI) GI[fI] = (aI - fI) * KI;
      else if (KI < 0)
        for (let fI = 0; fI < SI; ++fI) GI[fI] = (XI + fI) / -KI;
      else
        for (let fI = 0; fI < SI; ++fI) GI[fI] = (XI + fI) * KI;
      return GI
    }

    function uI(II, LI, eI) {
      return fI(II = +II, LI = +LI, eI = +eI)[2]
    }

    function yI(II, LI, eI) {
      eI = +eI;
      const AI = (LI = +LI) < (II = +II),
        XI = AI ? uI(LI, II, eI) : uI(II, LI, eI);
      return (AI ? -1 : 1) * (XI < 0 ? 1 / -XI : XI)
    }

    function TI(II, LI) {
      return null == II || null == LI ? NaN : II < LI ? -1 : II > LI ? 1 : II >= LI ? 0 : NaN
    }

    function HI(II, LI) {
      return null == II || null == LI ? NaN : LI < II ? -1 : LI > II ? 1 : LI >= II ? 0 : NaN
    }

    function vI(II) {
      let LI, eI, AI;

      function XI(II, AI) {
        let XI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          aI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II.length;
        if (XI < aI) {
          if (0 !== LI(AI, AI)) return aI;
          do {
            const LI = XI + aI >>> 1;
            eI(II[LI], AI) < 0 ? XI = LI + 1 : aI = LI
          } while (XI < aI)
        }
        return XI
      }
      return 2 !== II.length ? (LI = TI, eI = (LI, eI) => TI(II(LI), eI), AI = (LI, eI) => II(LI) - eI) : (LI = II === TI || II === HI ? II : cI, eI = II, AI = II), {
        left: XI,
        center: function(II, LI) {
          let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const aI = XI(II, LI, eI, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II.length) - 1);
          return aI > eI && AI(II[aI - 1], LI) > -AI(II[aI], LI) ? aI - 1 : aI
        },
        right: function(II, AI) {
          let XI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            aI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II.length;
          if (XI < aI) {
            if (0 !== LI(AI, AI)) return aI;
            do {
              const LI = XI + aI >>> 1;
              eI(II[LI], AI) <= 0 ? XI = LI + 1 : aI = LI
            } while (XI < aI)
          }
          return XI
        }
      }
    }

    function cI() {
      return 0
    }

    function JI(II) {
      return null === II ? NaN : +II
    }
    const BI = vI(TI),
      hI = BI.right,
      pI = (BI.left, vI(JI).center, hI);

    function zI(II, LI, eI) {
      II.prototype = LI.prototype = eI, eI.constructor = II
    }

    function dI(II, LI) {
      var eI = Object.create(II.prototype);
      for (var AI in LI) eI[AI] = LI[AI];
      return eI
    }

    function CI() {}
    var wI = .7,
      mI = 1 / wI,
      UI = "\\s*([+-]?\\d+)\\s*",
      sI = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      WI = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      FI = /^#([0-9a-f]{3,8})$/,
      lI = new RegExp(`^rgb\\(${UI},${UI},${UI}\\)$`),
      nI = new RegExp(`^rgb\\(${WI},${WI},${WI}\\)$`),
      DI = new RegExp(`^rgba\\(${UI},${UI},${UI},${sI}\\)$`),
      OI = new RegExp(`^rgba\\(${WI},${WI},${WI},${sI}\\)$`),
      MI = new RegExp(`^hsl\\(${sI},${WI},${WI}\\)$`),
      NI = new RegExp(`^hsla\\(${sI},${WI},${WI},${sI}\\)$`),
      ZI = {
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

    function jI() {
      return this.rgb().formatHex()
    }

    function QI() {
      return this.rgb().formatRgb()
    }

    function iI(II) {
      var LI, eI;
      return II = (II + "").trim().toLowerCase(), (LI = FI.exec(II)) ? (eI = LI[1].length, LI = parseInt(LI[1], 16), 6 === eI ? VI(LI) : 3 === eI ? new YI(LI >> 8 & 15 | LI >> 4 & 240, LI >> 4 & 15 | 240 & LI, (15 & LI) << 4 | 15 & LI, 1) : 8 === eI ? EI(LI >> 24 & 255, LI >> 16 & 255, LI >> 8 & 255, (255 & LI) / 255) : 4 === eI ? EI(LI >> 12 & 15 | LI >> 8 & 240, LI >> 8 & 15 | LI >> 4 & 240, LI >> 4 & 15 | 240 & LI, ((15 & LI) << 4 | 15 & LI) / 255) : null) : (LI = lI.exec(II)) ? new YI(LI[1], LI[2], LI[3], 1) : (LI = nI.exec(II)) ? new YI(255 * LI[1] / 100, 255 * LI[2] / 100, 255 * LI[3] / 100, 1) : (LI = DI.exec(II)) ? EI(LI[1], LI[2], LI[3], LI[4]) : (LI = OI.exec(II)) ? EI(255 * LI[1] / 100, 255 * LI[2] / 100, 255 * LI[3] / 100, LI[4]) : (LI = MI.exec(II)) ? PI(LI[1], LI[2] / 100, LI[3] / 100, 1) : (LI = NI.exec(II)) ? PI(LI[1], LI[2] / 100, LI[3] / 100, LI[4]) : ZI.hasOwnProperty(II) ? VI(ZI[II]) : "transparent" === II ? new YI(NaN, NaN, NaN, 0) : null
    }

    function VI(II) {
      return new YI(II >> 16 & 255, II >> 8 & 255, 255 & II, 1)
    }

    function EI(II, LI, eI, AI) {
      return AI <= 0 && (II = LI = eI = NaN), new YI(II, LI, eI, AI)
    }

    function xI(II, LI, eI, AI) {
      return 1 === arguments.length ? ((XI = II) instanceof CI || (XI = iI(XI)), XI ? new YI((XI = XI.rgb()).r, XI.g, XI.b, XI.opacity) : new YI) : new YI(II, LI, eI, null == AI ? 1 : AI);
      var XI
    }

    function YI(II, LI, eI, AI) {
      this.r = +II, this.g = +LI, this.b = +eI, this.opacity = +AI
    }

    function rI() {
      return `#${gI(this.r)}${gI(this.g)}${gI(this.b)}`
    }

    function RI() {
      const II = qI(this.opacity);
      return `${1===II?"rgb(":"rgba("}${tI(this.r)}, ${tI(this.g)}, ${tI(this.b)}${1===II?")":`, ${II})`}`
    }

    function qI(II) {
      return isNaN(II) ? 1 : Math.max(0, Math.min(1, II))
    }

    function tI(II) {
      return Math.max(0, Math.min(255, Math.round(II) || 0))
    }

    function gI(II) {
      return ((II = tI(II)) < 16 ? "0" : "") + II.toString(16)
    }

    function PI(II, LI, eI, AI) {
      return AI <= 0 ? II = LI = eI = NaN : eI <= 0 || eI >= 1 ? II = LI = NaN : LI <= 0 && (II = NaN), new kI(II, LI, eI, AI)
    }

    function bI(II) {
      if (II instanceof kI) return new kI(II.h, II.s, II.l, II.opacity);
      if (II instanceof CI || (II = iI(II)), !II) return new kI;
      if (II instanceof kI) return II;
      var LI = (II = II.rgb()).r / 255,
        eI = II.g / 255,
        AI = II.b / 255,
        XI = Math.min(LI, eI, AI),
        aI = Math.max(LI, eI, AI),
        KI = NaN,
        SI = aI - XI,
        fI = (aI + XI) / 2;
      return SI ? (KI = LI === aI ? (eI - AI) / SI + 6 * (eI < AI) : eI === aI ? (AI - LI) / SI + 2 : (LI - eI) / SI + 4, SI /= fI < .5 ? aI + XI : 2 - aI - XI, KI *= 60) : SI = fI > 0 && fI < 1 ? 0 : KI, new kI(KI, SI, fI, II.opacity)
    }

    function kI(II, LI, eI, AI) {
      this.h = +II, this.s = +LI, this.l = +eI, this.opacity = +AI
    }

    function oI(II) {
      return (II = (II || 0) % 360) < 0 ? II + 360 : II
    }

    function IL(II) {
      return Math.max(0, Math.min(1, II || 0))
    }

    function LL(II, LI, eI) {
      return 255 * (II < 60 ? LI + (eI - LI) * II / 60 : II < 180 ? eI : II < 240 ? LI + (eI - LI) * (240 - II) / 60 : LI)
    }

    function eL(II, LI, eI, AI, XI) {
      var aI = II * II,
        KI = aI * II;
      return ((1 - 3 * II + 3 * aI - KI) * LI + (4 - 6 * aI + 3 * KI) * eI + (1 + 3 * II + 3 * aI - 3 * KI) * AI + KI * XI) / 6
    }
    zI(CI, iI, {
      copy(II) {
        return Object.assign(new this.constructor, this, II)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: jI,
      formatHex: jI,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return bI(this).formatHsl()
      },
      formatRgb: QI,
      toString: QI
    }), zI(YI, xI, dI(CI, {
      brighter(II) {
        return II = null == II ? mI : Math.pow(mI, II), new YI(this.r * II, this.g * II, this.b * II, this.opacity)
      },
      darker(II) {
        return II = null == II ? wI : Math.pow(wI, II), new YI(this.r * II, this.g * II, this.b * II, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new YI(tI(this.r), tI(this.g), tI(this.b), qI(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: rI,
      formatHex: rI,
      formatHex8: function() {
        return `#${gI(this.r)}${gI(this.g)}${gI(this.b)}${gI(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: RI,
      toString: RI
    })), zI(kI, (function(II, LI, eI, AI) {
      return 1 === arguments.length ? bI(II) : new kI(II, LI, eI, null == AI ? 1 : AI)
    }), dI(CI, {
      brighter(II) {
        return II = null == II ? mI : Math.pow(mI, II), new kI(this.h, this.s, this.l * II, this.opacity)
      },
      darker(II) {
        return II = null == II ? wI : Math.pow(wI, II), new kI(this.h, this.s, this.l * II, this.opacity)
      },
      rgb() {
        var II = this.h % 360 + 360 * (this.h < 0),
          LI = isNaN(II) || isNaN(this.s) ? 0 : this.s,
          eI = this.l,
          AI = eI + (eI < .5 ? eI : 1 - eI) * LI,
          XI = 2 * eI - AI;
        return new YI(LL(II >= 240 ? II - 240 : II + 120, XI, AI), LL(II, XI, AI), LL(II < 120 ? II + 240 : II - 120, XI, AI), this.opacity)
      },
      clamp() {
        return new kI(oI(this.h), IL(this.s), IL(this.l), qI(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const II = qI(this.opacity);
        return `${1===II?"hsl(":"hsla("}${oI(this.h)}, ${100*IL(this.s)}%, ${100*IL(this.l)}%${1===II?")":`, ${II})`}`
      }
    }));
    const AL = II => () => II;

    function XL(II, LI) {
      return function(eI) {
        return II + eI * LI
      }
    }

    function aL(II) {
      return 1 === (II = +II) ? KL : function(LI, eI) {
        return eI - LI ? function(II, LI, eI) {
          return II = Math.pow(II, eI), LI = Math.pow(LI, eI) - II, eI = 1 / eI,
            function(AI) {
              return Math.pow(II + AI * LI, eI)
            }
        }(LI, eI, II) : AL(isNaN(LI) ? eI : LI)
      }
    }

    function KL(II, LI) {
      var eI = LI - II;
      return eI ? XL(II, eI) : AL(isNaN(II) ? LI : II)
    }
    const SL = function II(LI) {
      var eI = aL(LI);

      function AI(II, LI) {
        var AI = eI((II = xI(II)).r, (LI = xI(LI)).r),
          XI = eI(II.g, LI.g),
          aI = eI(II.b, LI.b),
          KI = KL(II.opacity, LI.opacity);
        return function(LI) {
          return II.r = AI(LI), II.g = XI(LI), II.b = aI(LI), II.opacity = KI(LI), II + ""
        }
      }
      return AI.gamma = II, AI
    }(1);

    function fL(II) {
      return function(LI) {
        var eI, AI, XI = LI.length,
          aI = new Array(XI),
          KI = new Array(XI),
          SI = new Array(XI);
        for (eI = 0; eI < XI; ++eI) AI = xI(LI[eI]), aI[eI] = AI.r || 0, KI[eI] = AI.g || 0, SI[eI] = AI.b || 0;
        return aI = II(aI), KI = II(KI), SI = II(SI), AI.opacity = 1,
          function(II) {
            return AI.r = aI(II), AI.g = KI(II), AI.b = SI(II), AI + ""
          }
      }
    }
    fL((function(II) {
      var LI = II.length - 1;
      return function(eI) {
        var AI = eI <= 0 ? eI = 0 : eI >= 1 ? (eI = 1, LI - 1) : Math.floor(eI * LI),
          XI = II[AI],
          aI = II[AI + 1],
          KI = AI > 0 ? II[AI - 1] : 2 * XI - aI,
          SI = AI < LI - 1 ? II[AI + 2] : 2 * aI - XI;
        return eL((eI - AI / LI) * LI, KI, XI, aI, SI)
      }
    })), fL((function(II) {
      var LI = II.length;
      return function(eI) {
        var AI = Math.floor(((eI %= 1) < 0 ? ++eI : eI) * LI),
          XI = II[(AI + LI - 1) % LI],
          aI = II[AI % LI],
          KI = II[(AI + 1) % LI],
          SI = II[(AI + 2) % LI];
        return eL((eI - AI / LI) * LI, XI, aI, KI, SI)
      }
    }));

    function GL(II, LI) {
      var eI, AI = LI ? LI.length : 0,
        XI = II ? Math.min(AI, II.length) : 0,
        aI = new Array(XI),
        KI = new Array(AI);
      for (eI = 0; eI < XI; ++eI) aI[eI] = BL(II[eI], LI[eI]);
      for (; eI < AI; ++eI) KI[eI] = LI[eI];
      return function(II) {
        for (eI = 0; eI < XI; ++eI) KI[eI] = aI[eI](II);
        return KI
      }
    }

    function uL(II, LI) {
      var eI = new Date;
      return II = +II, LI = +LI,
        function(AI) {
          return eI.setTime(II * (1 - AI) + LI * AI), eI
        }
    }

    function yL(II, LI) {
      return II = +II, LI = +LI,
        function(eI) {
          return II * (1 - eI) + LI * eI
        }
    }

    function TL(II, LI) {
      var eI, AI = {},
        XI = {};
      for (eI in null !== II && "object" === typeof II || (II = {}), null !== LI && "object" === typeof LI || (LI = {}), LI) eI in II ? AI[eI] = BL(II[eI], LI[eI]) : XI[eI] = LI[eI];
      return function(II) {
        for (eI in AI) XI[eI] = AI[eI](II);
        return XI
      }
    }
    var HL = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      vL = new RegExp(HL.source, "g");

    function cL(II, LI) {
      var eI, AI, XI, aI = HL.lastIndex = vL.lastIndex = 0,
        KI = -1,
        SI = [],
        fI = [];
      for (II += "", LI += "";
        (eI = HL.exec(II)) && (AI = vL.exec(LI));)(XI = AI.index) > aI && (XI = LI.slice(aI, XI), SI[KI] ? SI[KI] += XI : SI[++KI] = XI), (eI = eI[0]) === (AI = AI[0]) ? SI[KI] ? SI[KI] += AI : SI[++KI] = AI : (SI[++KI] = null, fI.push({
        i: KI,
        x: yL(eI, AI)
      })), aI = vL.lastIndex;
      return aI < LI.length && (XI = LI.slice(aI), SI[KI] ? SI[KI] += XI : SI[++KI] = XI), SI.length < 2 ? fI[0] ? function(II) {
        return function(LI) {
          return II(LI) + ""
        }
      }(fI[0].x) : function(II) {
        return function() {
          return II
        }
      }(LI) : (LI = fI.length, function(II) {
        for (var eI, AI = 0; AI < LI; ++AI) SI[(eI = fI[AI]).i] = eI.x(II);
        return SI.join("")
      })
    }

    function JL(II, LI) {
      LI || (LI = []);
      var eI, AI = II ? Math.min(LI.length, II.length) : 0,
        XI = LI.slice();
      return function(aI) {
        for (eI = 0; eI < AI; ++eI) XI[eI] = II[eI] * (1 - aI) + LI[eI] * aI;
        return XI
      }
    }

    function BL(II, LI) {
      var eI, AI, XI = typeof LI;
      return null == LI || "boolean" === XI ? AL(LI) : ("number" === XI ? yL : "string" === XI ? (eI = iI(LI)) ? (LI = eI, SL) : cL : LI instanceof iI ? SL : LI instanceof Date ? uL : (AI = LI, !ArrayBuffer.isView(AI) || AI instanceof DataView ? Array.isArray(LI) ? GL : "function" !== typeof LI.valueOf && "function" !== typeof LI.toString || isNaN(LI) ? TL : yL : JL))(II, LI)
    }

    function hL(II, LI) {
      return II = +II, LI = +LI,
        function(eI) {
          return Math.round(II * (1 - eI) + LI * eI)
        }
    }

    function pL(II) {
      return +II
    }
    var zL = [0, 1];

    function dL(II) {
      return II
    }

    function CL(II, LI) {
      return (LI -= II = +II) ? function(eI) {
        return (eI - II) / LI
      } : (eI = isNaN(LI) ? NaN : .5, function() {
        return eI
      });
      var eI
    }

    function wL(II, LI, eI) {
      var AI = II[0],
        XI = II[1],
        aI = LI[0],
        KI = LI[1];
      return XI < AI ? (AI = CL(XI, AI), aI = eI(KI, aI)) : (AI = CL(AI, XI), aI = eI(aI, KI)),
        function(II) {
          return aI(AI(II))
        }
    }

    function mL(II, LI, eI) {
      var AI = Math.min(II.length, LI.length) - 1,
        XI = new Array(AI),
        aI = new Array(AI),
        KI = -1;
      for (II[AI] < II[0] && (II = II.slice().reverse(), LI = LI.slice().reverse()); ++KI < AI;) XI[KI] = CL(II[KI], II[KI + 1]), aI[KI] = eI(LI[KI], LI[KI + 1]);
      return function(LI) {
        var eI = pI(II, LI, 1, AI) - 1;
        return aI[eI](XI[eI](LI))
      }
    }

    function UL(II, LI) {
      return LI.domain(II.domain()).range(II.range()).interpolate(II.interpolate()).clamp(II.clamp()).unknown(II.unknown())
    }

    function sL() {
      var II, LI, eI, AI, XI, aI, KI = zL,
        SI = zL,
        fI = BL,
        GI = dL;

      function uI() {
        var II = Math.min(KI.length, SI.length);
        return GI !== dL && (GI = function(II, LI) {
          var eI;
          return II > LI && (eI = II, II = LI, LI = eI),
            function(eI) {
              return Math.max(II, Math.min(LI, eI))
            }
        }(KI[0], KI[II - 1])), AI = II > 2 ? mL : wL, XI = aI = null, yI
      }

      function yI(LI) {
        return null == LI || isNaN(LI = +LI) ? eI : (XI || (XI = AI(KI.map(II), SI, fI)))(II(GI(LI)))
      }
      return yI.invert = function(eI) {
          return GI(LI((aI || (aI = AI(SI, KI.map(II), yL)))(eI)))
        }, yI.domain = function(II) {
          return arguments.length ? (KI = Array.from(II, pL), uI()) : KI.slice()
        }, yI.range = function(II) {
          return arguments.length ? (SI = Array.from(II), uI()) : SI.slice()
        }, yI.rangeRound = function(II) {
          return SI = Array.from(II), fI = hL, uI()
        }, yI.clamp = function(II) {
          return arguments.length ? (GI = !!II || dL, uI()) : GI !== dL
        }, yI.interpolate = function(II) {
          return arguments.length ? (fI = II, uI()) : fI
        }, yI.unknown = function(II) {
          return arguments.length ? (eI = II, yI) : eI
        },
        function(eI, AI) {
          return II = eI, LI = AI, uI()
        }
    }

    function WL() {
      return sL()(dL, dL)
    }
    var FL, lL = eI(8981),
      nL = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function DL(II) {
      if (!(LI = nL.exec(II))) throw new Error("invalid format: " + II);
      var LI;
      return new OL({
        fill: LI[1],
        align: LI[2],
        sign: LI[3],
        symbol: LI[4],
        zero: LI[5],
        width: LI[6],
        comma: LI[7],
        precision: LI[8] && LI[8].slice(1),
        trim: LI[9],
        type: LI[10]
      })
    }

    function OL(II) {
      this.fill = void 0 === II.fill ? " " : II.fill + "", this.align = void 0 === II.align ? ">" : II.align + "", this.sign = void 0 === II.sign ? "-" : II.sign + "", this.symbol = void 0 === II.symbol ? "" : II.symbol + "", this.zero = !!II.zero, this.width = void 0 === II.width ? void 0 : +II.width, this.comma = !!II.comma, this.precision = void 0 === II.precision ? void 0 : +II.precision, this.trim = !!II.trim, this.type = void 0 === II.type ? "" : II.type + ""
    }

    function ML(II, LI) {
      if (!isFinite(II) || 0 === II) return null;
      var eI = (II = LI ? II.toExponential(LI - 1) : II.toExponential()).indexOf("e"),
        AI = II.slice(0, eI);
      return [AI.length > 1 ? AI[0] + AI.slice(2) : AI, +II.slice(eI + 1)]
    }

    function NL(II) {
      return (II = ML(Math.abs(II))) ? II[1] : NaN
    }

    function ZL(II, LI) {
      var eI = ML(II, LI);
      if (!eI) return II + "";
      var AI = eI[0],
        XI = eI[1];
      return XI < 0 ? "0." + new Array(-XI).join("0") + AI : AI.length > XI + 1 ? AI.slice(0, XI + 1) + "." + AI.slice(XI + 1) : AI + new Array(XI - AI.length + 2).join("0")
    }
    DL.prototype = OL.prototype, OL.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const jL = {
      "%": (II, LI) => (100 * II).toFixed(LI),
      b: II => Math.round(II).toString(2),
      c: II => II + "",
      d: function(II) {
        return Math.abs(II = Math.round(II)) >= 1e21 ? II.toLocaleString("en").replace(/,/g, "") : II.toString(10)
      },
      e: (II, LI) => II.toExponential(LI),
      f: (II, LI) => II.toFixed(LI),
      g: (II, LI) => II.toPrecision(LI),
      o: II => Math.round(II).toString(8),
      p: (II, LI) => ZL(100 * II, LI),
      r: ZL,
      s: function(II, LI) {
        var eI = ML(II, LI);
        if (!eI) return FL = void 0, II.toPrecision(LI);
        var AI = eI[0],
          XI = eI[1],
          aI = XI - (FL = 3 * Math.max(-8, Math.min(8, Math.floor(XI / 3)))) + 1,
          KI = AI.length;
        return aI === KI ? AI : aI > KI ? AI + new Array(aI - KI + 1).join("0") : aI > 0 ? AI.slice(0, aI) + "." + AI.slice(aI) : "0." + new Array(1 - aI).join("0") + ML(II, Math.max(0, LI + aI - 1))[0]
      },
      X: II => Math.round(II).toString(16).toUpperCase(),
      x: II => Math.round(II).toString(16)
    };

    function QL(II) {
      return II
    }
    var iL, VL, EL, xL = Array.prototype.map,
      YL = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function rL(II) {
      var LI, eI, AI = void 0 === II.grouping || void 0 === II.thousands ? QL : (LI = xL.call(II.grouping, Number), eI = II.thousands + "", function(II, AI) {
          for (var XI = II.length, aI = [], KI = 0, SI = LI[0], fI = 0; XI > 0 && SI > 0 && (fI + SI + 1 > AI && (SI = Math.max(1, AI - fI)), aI.push(II.substring(XI -= SI, XI + SI)), !((fI += SI + 1) > AI));) SI = LI[KI = (KI + 1) % LI.length];
          return aI.reverse().join(eI)
        }),
        XI = void 0 === II.currency ? "" : II.currency[0] + "",
        aI = void 0 === II.currency ? "" : II.currency[1] + "",
        KI = void 0 === II.decimal ? "." : II.decimal + "",
        SI = void 0 === II.numerals ? QL : function(II) {
          return function(LI) {
            return LI.replace(/[0-9]/g, (function(LI) {
              return II[+LI]
            }))
          }
        }(xL.call(II.numerals, String)),
        fI = void 0 === II.percent ? "%" : II.percent + "",
        GI = void 0 === II.minus ? "\u2212" : II.minus + "",
        uI = void 0 === II.nan ? "NaN" : II.nan + "";

      function yI(II, LI) {
        var eI = (II = DL(II)).fill,
          yI = II.align,
          TI = II.sign,
          HI = II.symbol,
          vI = II.zero,
          cI = II.width,
          JI = II.comma,
          BI = II.precision,
          hI = II.trim,
          pI = II.type;
        "n" === pI ? (JI = !0, pI = "g") : jL[pI] || (void 0 === BI && (BI = 12), hI = !0, pI = "g"), (vI || "0" === eI && "=" === yI) && (vI = !0, eI = "0", yI = "=");
        var zI = (LI && void 0 !== LI.prefix ? LI.prefix : "") + ("$" === HI ? XI : "#" === HI && /[boxX]/.test(pI) ? "0" + pI.toLowerCase() : ""),
          dI = ("$" === HI ? aI : /[%p]/.test(pI) ? fI : "") + (LI && void 0 !== LI.suffix ? LI.suffix : ""),
          CI = jL[pI],
          wI = /[defgprs%]/.test(pI);

        function mI(II) {
          var LI, XI, aI, fI = zI,
            HI = dI;
          if ("c" === pI) HI = CI(II) + HI, II = "";
          else {
            var mI = (II = +II) < 0 || 1 / II < 0;
            if (II = isNaN(II) ? uI : CI(Math.abs(II), BI), hI && (II = function(II) {
                II: for (var LI, eI = II.length, AI = 1, XI = -1; AI < eI; ++AI) switch (II[AI]) {
                  case ".":
                    XI = LI = AI;
                    break;
                  case "0":
                    0 === XI && (XI = AI), LI = AI;
                    break;
                  default:
                    if (!+II[AI]) break II;
                    XI > 0 && (XI = 0)
                }
                return XI > 0 ? II.slice(0, XI) + II.slice(LI + 1) : II
              }(II)), mI && 0 === +II && "+" !== TI && (mI = !1), fI = (mI ? "(" === TI ? TI : GI : "-" === TI || "(" === TI ? "" : TI) + fI, HI = ("s" !== pI || isNaN(II) || void 0 === FL ? "" : YL[8 + FL / 3]) + HI + (mI && "(" === TI ? ")" : ""), wI)
              for (LI = -1, XI = II.length; ++LI < XI;)
                if (48 > (aI = II.charCodeAt(LI)) || aI > 57) {
                  HI = (46 === aI ? KI + II.slice(LI + 1) : II.slice(LI)) + HI, II = II.slice(0, LI);
                  break
                }
          }
          JI && !vI && (II = AI(II, 1 / 0));
          var UI = fI.length + II.length + HI.length,
            sI = UI < cI ? new Array(cI - UI + 1).join(eI) : "";
          switch (JI && vI && (II = AI(sI + II, sI.length ? cI - HI.length : 1 / 0), sI = ""), yI) {
            case "<":
              II = fI + II + HI + sI;
              break;
            case "=":
              II = fI + sI + II + HI;
              break;
            case "^":
              II = sI.slice(0, UI = sI.length >> 1) + fI + II + HI + sI.slice(UI);
              break;
            default:
              II = sI + fI + II + HI
          }
          return SI(II)
        }
        return BI = void 0 === BI ? 6 : /[gprs]/.test(pI) ? Math.max(1, Math.min(21, BI)) : Math.max(0, Math.min(20, BI)), mI.toString = function() {
          return II + ""
        }, mI
      }
      return {
        format: yI,
        formatPrefix: function(II, LI) {
          var eI = 3 * Math.max(-8, Math.min(8, Math.floor(NL(LI) / 3))),
            AI = Math.pow(10, -eI),
            XI = yI(((II = DL(II)).type = "f", II), {
              suffix: YL[8 + eI / 3]
            });
          return function(II) {
            return XI(AI * II)
          }
        }
      }
    }

    function RL(II, LI, eI, AI) {
      var XI, aI = yI(II, LI, eI);
      switch ((AI = DL(null == AI ? ",f" : AI)).type) {
        case "s":
          var KI = Math.max(Math.abs(II), Math.abs(LI));
          return null != AI.precision || isNaN(XI = function(II, LI) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(NL(LI) / 3))) - NL(Math.abs(II)))
          }(aI, KI)) || (AI.precision = XI), EL(AI, KI);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != AI.precision || isNaN(XI = function(II, LI) {
            return II = Math.abs(II), LI = Math.abs(LI) - II, Math.max(0, NL(LI) - NL(II)) + 1
          }(aI, Math.max(Math.abs(II), Math.abs(LI)))) || (AI.precision = XI - ("e" === AI.type));
          break;
        case "f":
        case "%":
          null != AI.precision || isNaN(XI = function(II) {
            return Math.max(0, -NL(Math.abs(II)))
          }(aI)) || (AI.precision = XI - 2 * ("%" === AI.type))
      }
      return VL(AI)
    }

    function qL(II) {
      var LI = II.domain;
      return II.ticks = function(II) {
        var eI = LI();
        return GI(eI[0], eI[eI.length - 1], null == II ? 10 : II)
      }, II.tickFormat = function(II, eI) {
        var AI = LI();
        return RL(AI[0], AI[AI.length - 1], null == II ? 10 : II, eI)
      }, II.nice = function(eI) {
        null == eI && (eI = 10);
        var AI, XI, aI = LI(),
          KI = 0,
          SI = aI.length - 1,
          fI = aI[KI],
          GI = aI[SI],
          yI = 10;
        for (GI < fI && (XI = fI, fI = GI, GI = XI, XI = KI, KI = SI, SI = XI); yI-- > 0;) {
          if ((XI = uI(fI, GI, eI)) === AI) return aI[KI] = fI, aI[SI] = GI, LI(aI);
          if (XI > 0) fI = Math.floor(fI / XI) * XI, GI = Math.ceil(GI / XI) * XI;
          else {
            if (!(XI < 0)) break;
            fI = Math.ceil(fI * XI) / XI, GI = Math.floor(GI * XI) / XI
          }
          AI = XI
        }
        return II
      }, II
    }

    function tL() {
      var II = WL();
      return II.copy = function() {
        return UL(II, tL())
      }, lL.f.apply(II, arguments), qL(II)
    }

    function gL(II) {
      var LI;

      function eI(II) {
        return null == II || isNaN(II = +II) ? LI : II
      }
      return eI.invert = eI, eI.domain = eI.range = function(LI) {
        return arguments.length ? (II = Array.from(LI, pL), eI) : II.slice()
      }, eI.unknown = function(II) {
        return arguments.length ? (LI = II, eI) : LI
      }, eI.copy = function() {
        return gL(II).unknown(LI)
      }, II = arguments.length ? Array.from(II, pL) : [0, 1], qL(eI)
    }

    function PL(II, LI) {
      var eI, AI = 0,
        XI = (II = II.slice()).length - 1,
        aI = II[AI],
        KI = II[XI];
      return KI < aI && (eI = AI, AI = XI, XI = eI, eI = aI, aI = KI, KI = eI), II[AI] = LI.floor(aI), II[XI] = LI.ceil(KI), II
    }

    function bL(II) {
      return Math.log(II)
    }

    function kL(II) {
      return Math.exp(II)
    }

    function oL(II) {
      return -Math.log(-II)
    }

    function Ie(II) {
      return -Math.exp(-II)
    }

    function Le(II) {
      return isFinite(II) ? +("1e" + II) : II < 0 ? 0 : II
    }

    function ee(II) {
      return (LI, eI) => -II(-LI, eI)
    }

    function Ae(II) {
      const LI = II(bL, kL),
        eI = LI.domain;
      let AI, XI, aI = 10;

      function KI() {
        return AI = function(II) {
          return II === Math.E ? Math.log : 10 === II && Math.log10 || 2 === II && Math.log2 || (II = Math.log(II), LI => Math.log(LI) / II)
        }(aI), XI = function(II) {
          return 10 === II ? Le : II === Math.E ? Math.exp : LI => Math.pow(II, LI)
        }(aI), eI()[0] < 0 ? (AI = ee(AI), XI = ee(XI), II(oL, Ie)) : II(bL, kL), LI
      }
      return LI.base = function(II) {
        return arguments.length ? (aI = +II, KI()) : aI
      }, LI.domain = function(II) {
        return arguments.length ? (eI(II), KI()) : eI()
      }, LI.ticks = II => {
        const LI = eI();
        let KI = LI[0],
          SI = LI[LI.length - 1];
        const fI = SI < KI;
        fI && ([KI, SI] = [SI, KI]);
        let uI, yI, TI = AI(KI),
          HI = AI(SI);
        const vI = null == II ? 10 : +II;
        let cI = [];
        if (!(aI % 1) && HI - TI < vI) {
          if (TI = Math.floor(TI), HI = Math.ceil(HI), KI > 0) {
            for (; TI <= HI; ++TI)
              for (uI = 1; uI < aI; ++uI)
                if (yI = TI < 0 ? uI / XI(-TI) : uI * XI(TI), !(yI < KI)) {
                  if (yI > SI) break;
                  cI.push(yI)
                }
          } else
            for (; TI <= HI; ++TI)
              for (uI = aI - 1; uI >= 1; --uI)
                if (yI = TI > 0 ? uI / XI(-TI) : uI * XI(TI), !(yI < KI)) {
                  if (yI > SI) break;
                  cI.push(yI)
                } 2 * cI.length < vI && (cI = GI(KI, SI, vI))
        } else cI = GI(TI, HI, Math.min(HI - TI, vI)).map(XI);
        return fI ? cI.reverse() : cI
      }, LI.tickFormat = (II, eI) => {
        if (null == II && (II = 10), null == eI && (eI = 10 === aI ? "s" : ","), "function" !== typeof eI && (aI % 1 || null != (eI = DL(eI)).precision || (eI.trim = !0), eI = VL(eI)), II === 1 / 0) return eI;
        const KI = Math.max(1, aI * II / LI.ticks().length);
        return II => {
          let LI = II / XI(Math.round(AI(II)));
          return LI * aI < aI - .5 && (LI *= aI), LI <= KI ? eI(II) : ""
        }
      }, LI.nice = () => eI(PL(eI(), {
        floor: II => XI(Math.floor(AI(II))),
        ceil: II => XI(Math.ceil(AI(II)))
      })), LI
    }

    function Xe() {
      const II = Ae(sL()).domain([1, 10]);
      return II.copy = () => UL(II, Xe()).base(II.base()), lL.f.apply(II, arguments), II
    }

    function ae(II) {
      return function(LI) {
        return Math.sign(LI) * Math.log1p(Math.abs(LI / II))
      }
    }

    function Ke(II) {
      return function(LI) {
        return Math.sign(LI) * Math.expm1(Math.abs(LI)) * II
      }
    }

    function Se(II) {
      var LI = 1,
        eI = II(ae(LI), Ke(LI));
      return eI.constant = function(eI) {
        return arguments.length ? II(ae(LI = +eI), Ke(LI)) : LI
      }, qL(eI)
    }

    function fe() {
      var II = Se(sL());
      return II.copy = function() {
        return UL(II, fe()).constant(II.constant())
      }, lL.f.apply(II, arguments)
    }
    iL = rL({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), VL = iL.format, EL = iL.formatPrefix;
    var Ge = eI(8987);

    function ue(II) {
      return function(LI) {
        return LI < 0 ? -Math.pow(-LI, II) : Math.pow(LI, II)
      }
    }

    function ye(II) {
      return II < 0 ? -Math.sqrt(-II) : Math.sqrt(II)
    }

    function Te(II) {
      return II < 0 ? -II * II : II * II
    }

    function He(II) {
      var LI = II(dL, dL),
        eI = 1;
      return LI.exponent = function(LI) {
        return arguments.length ? 1 === (eI = +LI) ? II(dL, dL) : .5 === eI ? II(ye, Te) : II(ue(eI), ue(1 / eI)) : eI
      }, qL(LI)
    }

    function ve() {
      var II = He(sL());
      return II.copy = function() {
        return UL(II, ve()).exponent(II.exponent())
      }, lL.f.apply(II, arguments), II
    }

    function ce() {
      return ve.apply(null, arguments).exponent(.5)
    }

    function Je(II) {
      return Math.sign(II) * II * II
    }

    function Be() {
      var II, LI = WL(),
        eI = [0, 1],
        AI = !1;

      function XI(eI) {
        var XI = function(II) {
          return Math.sign(II) * Math.sqrt(Math.abs(II))
        }(LI(eI));
        return isNaN(XI) ? II : AI ? Math.round(XI) : XI
      }
      return XI.invert = function(II) {
        return LI.invert(Je(II))
      }, XI.domain = function(II) {
        return arguments.length ? (LI.domain(II), XI) : LI.domain()
      }, XI.range = function(II) {
        return arguments.length ? (LI.range((eI = Array.from(II, pL)).map(Je)), XI) : eI.slice()
      }, XI.rangeRound = function(II) {
        return XI.range(II).round(!0)
      }, XI.round = function(II) {
        return arguments.length ? (AI = !!II, XI) : AI
      }, XI.clamp = function(II) {
        return arguments.length ? (LI.clamp(II), XI) : LI.clamp()
      }, XI.unknown = function(LI) {
        return arguments.length ? (II = LI, XI) : II
      }, XI.copy = function() {
        return Be(LI.domain(), eI).round(AI).clamp(LI.clamp()).unknown(II)
      }, lL.f.apply(XI, arguments), qL(XI)
    }

    function he(II, LI) {
      let eI;
      if (void 0 === LI)
        for (const AI of II) null != AI && (eI < AI || void 0 === eI && AI >= AI) && (eI = AI);
      else {
        let AI = -1;
        for (let XI of II) null != (XI = LI(XI, ++AI, II)) && (eI < XI || void 0 === eI && XI >= XI) && (eI = XI)
      }
      return eI
    }

    function pe(II, LI) {
      let eI;
      if (void 0 === LI)
        for (const AI of II) null != AI && (eI > AI || void 0 === eI && AI >= AI) && (eI = AI);
      else {
        let AI = -1;
        for (let XI of II) null != (XI = LI(XI, ++AI, II)) && (eI > XI || void 0 === eI && XI >= XI) && (eI = XI)
      }
      return eI
    }

    function ze() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TI;
      if (II === TI) return de;
      if ("function" !== typeof II) throw new TypeError("compare is not a function");
      return (LI, eI) => {
        const AI = II(LI, eI);
        return AI || 0 === AI ? AI : (0 === II(eI, eI)) - (0 === II(LI, LI))
      }
    }

    function de(II, LI) {
      return (null == II || !(II >= II)) - (null == LI || !(LI >= LI)) || (II < LI ? -1 : II > LI ? 1 : 0)
    }

    function Ce(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        XI = arguments.length > 4 ? arguments[4] : void 0;
      if (LI = Math.floor(LI), eI = Math.floor(Math.max(0, eI)), AI = Math.floor(Math.min(II.length - 1, AI)), !(eI <= LI && LI <= AI)) return II;
      for (XI = void 0 === XI ? de : ze(XI); AI > eI;) {
        if (AI - eI > 600) {
          const aI = AI - eI + 1,
            KI = LI - eI + 1,
            SI = Math.log(aI),
            fI = .5 * Math.exp(2 * SI / 3),
            GI = .5 * Math.sqrt(SI * fI * (aI - fI) / aI) * (KI - aI / 2 < 0 ? -1 : 1);
          Ce(II, LI, Math.max(eI, Math.floor(LI - KI * fI / aI + GI)), Math.min(AI, Math.floor(LI + (aI - KI) * fI / aI + GI)), XI)
        }
        const aI = II[LI];
        let KI = eI,
          SI = AI;
        for (we(II, eI, LI), XI(II[AI], aI) > 0 && we(II, eI, AI); KI < SI;) {
          for (we(II, KI, SI), ++KI, --SI; XI(II[KI], aI) < 0;) ++KI;
          for (; XI(II[SI], aI) > 0;) --SI
        }
        0 === XI(II[eI], aI) ? we(II, eI, SI) : (++SI, we(II, SI, AI)), SI <= LI && (eI = SI + 1), LI <= SI && (AI = SI - 1)
      }
      return II
    }

    function we(II, LI, eI) {
      const AI = II[LI];
      II[LI] = II[eI], II[eI] = AI
    }

    function me(II, LI, eI) {
      if (II = Float64Array.from(function*(II, LI) {
          if (void 0 === LI)
            for (let eI of II) null != eI && (eI = +eI) >= eI && (yield eI);
          else {
            let eI = -1;
            for (let AI of II) null != (AI = LI(AI, ++eI, II)) && (AI = +AI) >= AI && (yield AI)
          }
        }(II, eI)), (AI = II.length) && !isNaN(LI = +LI)) {
        if (LI <= 0 || AI < 2) return pe(II);
        if (LI >= 1) return he(II);
        var AI, XI = (AI - 1) * LI,
          aI = Math.floor(XI),
          KI = he(Ce(II, aI).subarray(0, aI + 1));
        return KI + (pe(II.subarray(aI + 1)) - KI) * (XI - aI)
      }
    }

    function Ue(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JI;
      if ((AI = II.length) && !isNaN(LI = +LI)) {
        if (LI <= 0 || AI < 2) return +eI(II[0], 0, II);
        if (LI >= 1) return +eI(II[AI - 1], AI - 1, II);
        var AI, XI = (AI - 1) * LI,
          aI = Math.floor(XI),
          KI = +eI(II[aI], aI, II);
        return KI + (+eI(II[aI + 1], aI + 1, II) - KI) * (XI - aI)
      }
    }

    function se() {
      var II, LI = [],
        eI = [],
        AI = [];

      function XI() {
        var II = 0,
          XI = Math.max(1, eI.length);
        for (AI = new Array(XI - 1); ++II < XI;) AI[II - 1] = Ue(LI, II / XI);
        return aI
      }

      function aI(LI) {
        return null == LI || isNaN(LI = +LI) ? II : eI[pI(AI, LI)]
      }
      return aI.invertExtent = function(II) {
        var XI = eI.indexOf(II);
        return XI < 0 ? [NaN, NaN] : [XI > 0 ? AI[XI - 1] : LI[0], XI < AI.length ? AI[XI] : LI[LI.length - 1]]
      }, aI.domain = function(II) {
        if (!arguments.length) return LI.slice();
        LI = [];
        for (let eI of II) null == eI || isNaN(eI = +eI) || LI.push(eI);
        return LI.sort(TI), XI()
      }, aI.range = function(II) {
        return arguments.length ? (eI = Array.from(II), XI()) : eI.slice()
      }, aI.unknown = function(LI) {
        return arguments.length ? (II = LI, aI) : II
      }, aI.quantiles = function() {
        return AI.slice()
      }, aI.copy = function() {
        return se().domain(LI).range(eI).unknown(II)
      }, lL.f.apply(aI, arguments)
    }

    function We() {
      var II, LI = 0,
        eI = 1,
        AI = 1,
        XI = [.5],
        aI = [0, 1];

      function KI(LI) {
        return null != LI && LI <= LI ? aI[pI(XI, LI, 0, AI)] : II
      }

      function SI() {
        var II = -1;
        for (XI = new Array(AI); ++II < AI;) XI[II] = ((II + 1) * eI - (II - AI) * LI) / (AI + 1);
        return KI
      }
      return KI.domain = function(II) {
        return arguments.length ? ([LI, eI] = II, LI = +LI, eI = +eI, SI()) : [LI, eI]
      }, KI.range = function(II) {
        return arguments.length ? (AI = (aI = Array.from(II)).length - 1, SI()) : aI.slice()
      }, KI.invertExtent = function(II) {
        var KI = aI.indexOf(II);
        return KI < 0 ? [NaN, NaN] : KI < 1 ? [LI, XI[0]] : KI >= AI ? [XI[AI - 1], eI] : [XI[KI - 1], XI[KI]]
      }, KI.unknown = function(LI) {
        return arguments.length ? (II = LI, KI) : KI
      }, KI.thresholds = function() {
        return XI.slice()
      }, KI.copy = function() {
        return We().domain([LI, eI]).range(aI).unknown(II)
      }, lL.f.apply(qL(KI), arguments)
    }

    function Fe() {
      var II, LI = [.5],
        eI = [0, 1],
        AI = 1;

      function XI(XI) {
        return null != XI && XI <= XI ? eI[pI(LI, XI, 0, AI)] : II
      }
      return XI.domain = function(II) {
        return arguments.length ? (LI = Array.from(II), AI = Math.min(LI.length, eI.length - 1), XI) : LI.slice()
      }, XI.range = function(II) {
        return arguments.length ? (eI = Array.from(II), AI = Math.min(LI.length, eI.length - 1), XI) : eI.slice()
      }, XI.invertExtent = function(II) {
        var AI = eI.indexOf(II);
        return [LI[AI - 1], LI[AI]]
      }, XI.unknown = function(LI) {
        return arguments.length ? (II = LI, XI) : II
      }, XI.copy = function() {
        return Fe().domain(LI).range(eI).unknown(II)
      }, lL.f.apply(XI, arguments)
    }
    const le = 1e3,
      ne = 6e4,
      De = 36e5,
      Oe = 864e5,
      Me = 6048e5,
      Ne = 2592e6,
      Ze = 31536e6,
      je = new Date,
      Qe = new Date;

    function ie(II, LI, eI, AI) {
      function XI(LI) {
        return II(LI = 0 === arguments.length ? new Date : new Date(+LI)), LI
      }
      return XI.floor = LI => (II(LI = new Date(+LI)), LI), XI.ceil = eI => (II(eI = new Date(eI - 1)), LI(eI, 1), II(eI), eI), XI.round = II => {
        const LI = XI(II),
          eI = XI.ceil(II);
        return II - LI < eI - II ? LI : eI
      }, XI.offset = (II, eI) => (LI(II = new Date(+II), null == eI ? 1 : Math.floor(eI)), II), XI.range = (eI, AI, aI) => {
        const KI = [];
        if (eI = XI.ceil(eI), aI = null == aI ? 1 : Math.floor(aI), !(eI < AI) || !(aI > 0)) return KI;
        let SI;
        do {
          KI.push(SI = new Date(+eI)), LI(eI, aI), II(eI)
        } while (SI < eI && eI < AI);
        return KI
      }, XI.filter = eI => ie((LI => {
        if (LI >= LI)
          for (; II(LI), !eI(LI);) LI.setTime(LI - 1)
      }), ((II, AI) => {
        if (II >= II)
          if (AI < 0)
            for (; ++AI <= 0;)
              for (; LI(II, -1), !eI(II););
          else
            for (; --AI >= 0;)
              for (; LI(II, 1), !eI(II););
      })), eI && (XI.count = (LI, AI) => (je.setTime(+LI), Qe.setTime(+AI), II(je), II(Qe), Math.floor(eI(je, Qe))), XI.every = II => (II = Math.floor(II), isFinite(II) && II > 0 ? II > 1 ? XI.filter(AI ? LI => AI(LI) % II === 0 : LI => XI.count(0, LI) % II === 0) : XI : null)), XI
    }
    const Ve = ie((() => {}), ((II, LI) => {
      II.setTime(+II + LI)
    }), ((II, LI) => LI - II));
    Ve.every = II => (II = Math.floor(II), isFinite(II) && II > 0 ? II > 1 ? ie((LI => {
      LI.setTime(Math.floor(LI / II) * II)
    }), ((LI, eI) => {
      LI.setTime(+LI + eI * II)
    }), ((LI, eI) => (eI - LI) / II)) : Ve : null);
    Ve.range;
    const Ee = ie((II => {
        II.setTime(II - II.getMilliseconds())
      }), ((II, LI) => {
        II.setTime(+II + LI * le)
      }), ((II, LI) => (LI - II) / le), (II => II.getUTCSeconds())),
      xe = (Ee.range, ie((II => {
        II.setTime(II - II.getMilliseconds() - II.getSeconds() * le)
      }), ((II, LI) => {
        II.setTime(+II + LI * ne)
      }), ((II, LI) => (LI - II) / ne), (II => II.getMinutes()))),
      Ye = (xe.range, ie((II => {
        II.setUTCSeconds(0, 0)
      }), ((II, LI) => {
        II.setTime(+II + LI * ne)
      }), ((II, LI) => (LI - II) / ne), (II => II.getUTCMinutes()))),
      re = (Ye.range, ie((II => {
        II.setTime(II - II.getMilliseconds() - II.getSeconds() * le - II.getMinutes() * ne)
      }), ((II, LI) => {
        II.setTime(+II + LI * De)
      }), ((II, LI) => (LI - II) / De), (II => II.getHours()))),
      Re = (re.range, ie((II => {
        II.setUTCMinutes(0, 0, 0)
      }), ((II, LI) => {
        II.setTime(+II + LI * De)
      }), ((II, LI) => (LI - II) / De), (II => II.getUTCHours()))),
      qe = (Re.range, ie((II => II.setHours(0, 0, 0, 0)), ((II, LI) => II.setDate(II.getDate() + LI)), ((II, LI) => (LI - II - (LI.getTimezoneOffset() - II.getTimezoneOffset()) * ne) / Oe), (II => II.getDate() - 1))),
      te = (qe.range, ie((II => {
        II.setUTCHours(0, 0, 0, 0)
      }), ((II, LI) => {
        II.setUTCDate(II.getUTCDate() + LI)
      }), ((II, LI) => (LI - II) / Oe), (II => II.getUTCDate() - 1))),
      ge = (te.range, ie((II => {
        II.setUTCHours(0, 0, 0, 0)
      }), ((II, LI) => {
        II.setUTCDate(II.getUTCDate() + LI)
      }), ((II, LI) => (LI - II) / Oe), (II => Math.floor(II / Oe))));
    ge.range;

    function Pe(II) {
      return ie((LI => {
        LI.setDate(LI.getDate() - (LI.getDay() + 7 - II) % 7), LI.setHours(0, 0, 0, 0)
      }), ((II, LI) => {
        II.setDate(II.getDate() + 7 * LI)
      }), ((II, LI) => (LI - II - (LI.getTimezoneOffset() - II.getTimezoneOffset()) * ne) / Me))
    }
    const be = Pe(0),
      ke = Pe(1),
      oe = Pe(2),
      IA = Pe(3),
      LA = Pe(4),
      eA = Pe(5),
      AA = Pe(6);
    be.range, ke.range, oe.range, IA.range, LA.range, eA.range, AA.range;

    function XA(II) {
      return ie((LI => {
        LI.setUTCDate(LI.getUTCDate() - (LI.getUTCDay() + 7 - II) % 7), LI.setUTCHours(0, 0, 0, 0)
      }), ((II, LI) => {
        II.setUTCDate(II.getUTCDate() + 7 * LI)
      }), ((II, LI) => (LI - II) / Me))
    }
    const aA = XA(0),
      KA = XA(1),
      SA = XA(2),
      fA = XA(3),
      GA = XA(4),
      uA = XA(5),
      yA = XA(6),
      TA = (aA.range, KA.range, SA.range, fA.range, GA.range, uA.range, yA.range, ie((II => {
        II.setDate(1), II.setHours(0, 0, 0, 0)
      }), ((II, LI) => {
        II.setMonth(II.getMonth() + LI)
      }), ((II, LI) => LI.getMonth() - II.getMonth() + 12 * (LI.getFullYear() - II.getFullYear())), (II => II.getMonth()))),
      HA = (TA.range, ie((II => {
        II.setUTCDate(1), II.setUTCHours(0, 0, 0, 0)
      }), ((II, LI) => {
        II.setUTCMonth(II.getUTCMonth() + LI)
      }), ((II, LI) => LI.getUTCMonth() - II.getUTCMonth() + 12 * (LI.getUTCFullYear() - II.getUTCFullYear())), (II => II.getUTCMonth()))),
      vA = (HA.range, ie((II => {
        II.setMonth(0, 1), II.setHours(0, 0, 0, 0)
      }), ((II, LI) => {
        II.setFullYear(II.getFullYear() + LI)
      }), ((II, LI) => LI.getFullYear() - II.getFullYear()), (II => II.getFullYear())));
    vA.every = II => isFinite(II = Math.floor(II)) && II > 0 ? ie((LI => {
      LI.setFullYear(Math.floor(LI.getFullYear() / II) * II), LI.setMonth(0, 1), LI.setHours(0, 0, 0, 0)
    }), ((LI, eI) => {
      LI.setFullYear(LI.getFullYear() + eI * II)
    })) : null;
    vA.range;
    const cA = ie((II => {
      II.setUTCMonth(0, 1), II.setUTCHours(0, 0, 0, 0)
    }), ((II, LI) => {
      II.setUTCFullYear(II.getUTCFullYear() + LI)
    }), ((II, LI) => LI.getUTCFullYear() - II.getUTCFullYear()), (II => II.getUTCFullYear()));
    cA.every = II => isFinite(II = Math.floor(II)) && II > 0 ? ie((LI => {
      LI.setUTCFullYear(Math.floor(LI.getUTCFullYear() / II) * II), LI.setUTCMonth(0, 1), LI.setUTCHours(0, 0, 0, 0)
    }), ((LI, eI) => {
      LI.setUTCFullYear(LI.getUTCFullYear() + eI * II)
    })) : null;
    cA.range;

    function JA(II, LI, eI, AI, XI, aI) {
      const KI = [
        [Ee, 1, le],
        [Ee, 5, 5e3],
        [Ee, 15, 15e3],
        [Ee, 30, 3e4],
        [aI, 1, ne],
        [aI, 5, 3e5],
        [aI, 15, 9e5],
        [aI, 30, 18e5],
        [XI, 1, De],
        [XI, 3, 108e5],
        [XI, 6, 216e5],
        [XI, 12, 432e5],
        [AI, 1, Oe],
        [AI, 2, 1728e5],
        [eI, 1, Me],
        [LI, 1, Ne],
        [LI, 3, 7776e6],
        [II, 1, Ze]
      ];

      function SI(LI, eI, AI) {
        const XI = Math.abs(eI - LI) / AI,
          aI = vI((II => {
            let [, , LI] = II;
            return LI
          })).right(KI, XI);
        if (aI === KI.length) return II.every(yI(LI / Ze, eI / Ze, AI));
        if (0 === aI) return Ve.every(Math.max(yI(LI, eI, AI), 1));
        const [SI, fI] = KI[XI / KI[aI - 1][2] < KI[aI][2] / XI ? aI - 1 : aI];
        return SI.every(fI)
      }
      return [function(II, LI, eI) {
        const AI = LI < II;
        AI && ([II, LI] = [LI, II]);
        const XI = eI && "function" === typeof eI.range ? eI : SI(II, LI, eI),
          aI = XI ? XI.range(II, +LI + 1) : [];
        return AI ? aI.reverse() : aI
      }, SI]
    }
    const [BA, hA] = JA(cA, HA, aA, ge, Re, Ye), [pA, zA] = JA(vA, TA, be, qe, re, xe);

    function dA(II) {
      if (0 <= II.y && II.y < 100) {
        var LI = new Date(-1, II.m, II.d, II.H, II.M, II.S, II.L);
        return LI.setFullYear(II.y), LI
      }
      return new Date(II.y, II.m, II.d, II.H, II.M, II.S, II.L)
    }

    function CA(II) {
      if (0 <= II.y && II.y < 100) {
        var LI = new Date(Date.UTC(-1, II.m, II.d, II.H, II.M, II.S, II.L));
        return LI.setUTCFullYear(II.y), LI
      }
      return new Date(Date.UTC(II.y, II.m, II.d, II.H, II.M, II.S, II.L))
    }

    function wA(II, LI, eI) {
      return {
        y: II,
        m: LI,
        d: eI,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var mA, UA, sA, WA = {
        "-": "",
        _: " ",
        0: "0"
      },
      FA = /^\s*\d+/,
      lA = /^%/,
      nA = /[\\^$*+?|[\]().{}]/g;

    function DA(II, LI, eI) {
      var AI = II < 0 ? "-" : "",
        XI = (AI ? -II : II) + "",
        aI = XI.length;
      return AI + (aI < eI ? new Array(eI - aI + 1).join(LI) + XI : XI)
    }

    function OA(II) {
      return II.replace(nA, "\\$&")
    }

    function MA(II) {
      return new RegExp("^(?:" + II.map(OA).join("|") + ")", "i")
    }

    function NA(II) {
      return new Map(II.map(((II, LI) => [II.toLowerCase(), LI])))
    }

    function ZA(II, LI, eI) {
      var AI = FA.exec(LI.slice(eI, eI + 1));
      return AI ? (II.w = +AI[0], eI + AI[0].length) : -1
    }

    function jA(II, LI, eI) {
      var AI = FA.exec(LI.slice(eI, eI + 1));
      return AI ? (II.u = +AI[0], eI + AI[0].length) : -1
    }

    function QA(II, LI, eI) {
      var AI = FA.exec(LI.slice(eI, eI + 2));
      return AI ? (II.U = +AI[0], eI + AI[0].length) : -1
    }

    function iA(II, LI, eI) {
      var AI = FA.exec(LI.slice(eI, eI + 2));
      return AI ? (II.V = +AI[0], eI + AI[0].length) : -1
    }

    function VA(II, LI, eI) {
      var AI = FA.exec(LI.slice(eI, eI + 2));
      return AI ? (II.W = +AI[0], eI + AI[0].length) : -1
    }

    function EA(II, LI, eI) {
      var AI = FA.exec(LI.slice(eI, eI + 4));
      return AI ? (II.y = +AI[0], eI + AI[0].length) : -1
    }

    function xA(II, LI, eI) {
      var AI = FA.exec(LI.slice(eI, eI + 2));
      return AI ? (II.y = +AI[0] + (+AI[0] > 68 ? 1900 : 2e3), eI + AI[0].length) : -1
    }

    function YA(II, LI, eI) {
      var AI = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(LI.slice(eI, eI + 6));
      return AI ? (II.Z = AI[1] ? 0 : -(AI[2] + (AI[3] || "00")), eI + AI[0].length) : -1
    }

    function rA(II, LI, eI) {
      var AI = FA.exec(LI.slice(eI, eI + 1));
      return AI ? (II.q = 3 * AI[0] - 3, eI + AI[0].length) : -1
    }

    function RA(II, LI, eI) {
      var AI = FA.exec(LI.slice(eI, eI + 2));
      return AI ? (II.m = AI[0] - 1, eI + AI[0].length) : -1
    }

    function qA(II, LI, eI) {
      var AI = FA.exec(LI.slice(eI, eI + 2));
      return AI ? (II.d = +AI[0], eI + AI[0].length) : -1
    }

    function tA(II, LI, eI) {
      var AI = FA.exec(LI.slice(eI, eI + 3));
      return AI ? (II.m = 0, II.d = +AI[0], eI + AI[0].length) : -1
    }

    function gA(II, LI, eI) {
      var AI = FA.exec(LI.slice(eI, eI + 2));
      return AI ? (II.H = +AI[0], eI + AI[0].length) : -1
    }

    function PA(II, LI, eI) {
      var AI = FA.exec(LI.slice(eI, eI + 2));
      return AI ? (II.M = +AI[0], eI + AI[0].length) : -1
    }

    function bA(II, LI, eI) {
      var AI = FA.exec(LI.slice(eI, eI + 2));
      return AI ? (II.S = +AI[0], eI + AI[0].length) : -1
    }

    function kA(II, LI, eI) {
      var AI = FA.exec(LI.slice(eI, eI + 3));
      return AI ? (II.L = +AI[0], eI + AI[0].length) : -1
    }

    function oA(II, LI, eI) {
      var AI = FA.exec(LI.slice(eI, eI + 6));
      return AI ? (II.L = Math.floor(AI[0] / 1e3), eI + AI[0].length) : -1
    }

    function IX(II, LI, eI) {
      var AI = lA.exec(LI.slice(eI, eI + 1));
      return AI ? eI + AI[0].length : -1
    }

    function LX(II, LI, eI) {
      var AI = FA.exec(LI.slice(eI));
      return AI ? (II.Q = +AI[0], eI + AI[0].length) : -1
    }

    function eX(II, LI, eI) {
      var AI = FA.exec(LI.slice(eI));
      return AI ? (II.s = +AI[0], eI + AI[0].length) : -1
    }

    function AX(II, LI) {
      return DA(II.getDate(), LI, 2)
    }

    function XX(II, LI) {
      return DA(II.getHours(), LI, 2)
    }

    function aX(II, LI) {
      return DA(II.getHours() % 12 || 12, LI, 2)
    }

    function KX(II, LI) {
      return DA(1 + qe.count(vA(II), II), LI, 3)
    }

    function SX(II, LI) {
      return DA(II.getMilliseconds(), LI, 3)
    }

    function fX(II, LI) {
      return SX(II, LI) + "000"
    }

    function GX(II, LI) {
      return DA(II.getMonth() + 1, LI, 2)
    }

    function uX(II, LI) {
      return DA(II.getMinutes(), LI, 2)
    }

    function yX(II, LI) {
      return DA(II.getSeconds(), LI, 2)
    }

    function TX(II) {
      var LI = II.getDay();
      return 0 === LI ? 7 : LI
    }

    function HX(II, LI) {
      return DA(be.count(vA(II) - 1, II), LI, 2)
    }

    function vX(II) {
      var LI = II.getDay();
      return LI >= 4 || 0 === LI ? LA(II) : LA.ceil(II)
    }

    function cX(II, LI) {
      return II = vX(II), DA(LA.count(vA(II), II) + (4 === vA(II).getDay()), LI, 2)
    }

    function JX(II) {
      return II.getDay()
    }

    function BX(II, LI) {
      return DA(ke.count(vA(II) - 1, II), LI, 2)
    }

    function hX(II, LI) {
      return DA(II.getFullYear() % 100, LI, 2)
    }

    function pX(II, LI) {
      return DA((II = vX(II)).getFullYear() % 100, LI, 2)
    }

    function zX(II, LI) {
      return DA(II.getFullYear() % 1e4, LI, 4)
    }

    function dX(II, LI) {
      var eI = II.getDay();
      return DA((II = eI >= 4 || 0 === eI ? LA(II) : LA.ceil(II)).getFullYear() % 1e4, LI, 4)
    }

    function CX(II) {
      var LI = II.getTimezoneOffset();
      return (LI > 0 ? "-" : (LI *= -1, "+")) + DA(LI / 60 | 0, "0", 2) + DA(LI % 60, "0", 2)
    }

    function wX(II, LI) {
      return DA(II.getUTCDate(), LI, 2)
    }

    function mX(II, LI) {
      return DA(II.getUTCHours(), LI, 2)
    }

    function UX(II, LI) {
      return DA(II.getUTCHours() % 12 || 12, LI, 2)
    }

    function sX(II, LI) {
      return DA(1 + te.count(cA(II), II), LI, 3)
    }

    function WX(II, LI) {
      return DA(II.getUTCMilliseconds(), LI, 3)
    }

    function FX(II, LI) {
      return WX(II, LI) + "000"
    }

    function lX(II, LI) {
      return DA(II.getUTCMonth() + 1, LI, 2)
    }

    function nX(II, LI) {
      return DA(II.getUTCMinutes(), LI, 2)
    }

    function DX(II, LI) {
      return DA(II.getUTCSeconds(), LI, 2)
    }

    function OX(II) {
      var LI = II.getUTCDay();
      return 0 === LI ? 7 : LI
    }

    function MX(II, LI) {
      return DA(aA.count(cA(II) - 1, II), LI, 2)
    }

    function NX(II) {
      var LI = II.getUTCDay();
      return LI >= 4 || 0 === LI ? GA(II) : GA.ceil(II)
    }

    function ZX(II, LI) {
      return II = NX(II), DA(GA.count(cA(II), II) + (4 === cA(II).getUTCDay()), LI, 2)
    }

    function jX(II) {
      return II.getUTCDay()
    }

    function QX(II, LI) {
      return DA(KA.count(cA(II) - 1, II), LI, 2)
    }

    function iX(II, LI) {
      return DA(II.getUTCFullYear() % 100, LI, 2)
    }

    function VX(II, LI) {
      return DA((II = NX(II)).getUTCFullYear() % 100, LI, 2)
    }

    function EX(II, LI) {
      return DA(II.getUTCFullYear() % 1e4, LI, 4)
    }

    function xX(II, LI) {
      var eI = II.getUTCDay();
      return DA((II = eI >= 4 || 0 === eI ? GA(II) : GA.ceil(II)).getUTCFullYear() % 1e4, LI, 4)
    }

    function YX() {
      return "+0000"
    }

    function rX() {
      return "%"
    }

    function RX(II) {
      return +II
    }

    function qX(II) {
      return Math.floor(+II / 1e3)
    }

    function tX(II) {
      return new Date(II)
    }

    function gX(II) {
      return II instanceof Date ? +II : +new Date(+II)
    }

    function PX(II, LI, eI, AI, XI, aI, KI, SI, fI, GI) {
      var uI = WL(),
        yI = uI.invert,
        TI = uI.domain,
        HI = GI(".%L"),
        vI = GI(":%S"),
        cI = GI("%I:%M"),
        JI = GI("%I %p"),
        BI = GI("%a %d"),
        hI = GI("%b %d"),
        pI = GI("%B"),
        zI = GI("%Y");

      function dI(II) {
        return (fI(II) < II ? HI : SI(II) < II ? vI : KI(II) < II ? cI : aI(II) < II ? JI : AI(II) < II ? XI(II) < II ? BI : hI : eI(II) < II ? pI : zI)(II)
      }
      return uI.invert = function(II) {
        return new Date(yI(II))
      }, uI.domain = function(II) {
        return arguments.length ? TI(Array.from(II, gX)) : TI().map(tX)
      }, uI.ticks = function(LI) {
        var eI = TI();
        return II(eI[0], eI[eI.length - 1], null == LI ? 10 : LI)
      }, uI.tickFormat = function(II, LI) {
        return null == LI ? dI : GI(LI)
      }, uI.nice = function(II) {
        var eI = TI();
        return II && "function" === typeof II.range || (II = LI(eI[0], eI[eI.length - 1], null == II ? 10 : II)), II ? TI(PL(eI, II)) : uI
      }, uI.copy = function() {
        return UL(uI, PX(II, LI, eI, AI, XI, aI, KI, SI, fI, GI))
      }, uI
    }

    function bX() {
      return lL.f.apply(PX(pA, zA, vA, TA, be, qe, re, xe, Ee, UA).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function kX() {
      return lL.f.apply(PX(BA, hA, cA, HA, aA, te, Re, Ye, Ee, sA).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function oX() {
      var II, LI, eI, AI, XI, aI = 0,
        KI = 1,
        SI = dL,
        fI = !1;

      function GI(LI) {
        return null == LI || isNaN(LI = +LI) ? XI : SI(0 === eI ? .5 : (LI = (AI(LI) - II) * eI, fI ? Math.max(0, Math.min(1, LI)) : LI))
      }

      function uI(II) {
        return function(LI) {
          var eI, AI;
          return arguments.length ? ([eI, AI] = LI, SI = II(eI, AI), GI) : [SI(0), SI(1)]
        }
      }
      return GI.domain = function(XI) {
          return arguments.length ? ([aI, KI] = XI, II = AI(aI = +aI), LI = AI(KI = +KI), eI = II === LI ? 0 : 1 / (LI - II), GI) : [aI, KI]
        }, GI.clamp = function(II) {
          return arguments.length ? (fI = !!II, GI) : fI
        }, GI.interpolator = function(II) {
          return arguments.length ? (SI = II, GI) : SI
        }, GI.range = uI(BL), GI.rangeRound = uI(hL), GI.unknown = function(II) {
          return arguments.length ? (XI = II, GI) : XI
        },
        function(XI) {
          return AI = XI, II = XI(aI), LI = XI(KI), eI = II === LI ? 0 : 1 / (LI - II), GI
        }
    }

    function Ia(II, LI) {
      return LI.domain(II.domain()).interpolator(II.interpolator()).clamp(II.clamp()).unknown(II.unknown())
    }

    function La() {
      var II = qL(oX()(dL));
      return II.copy = function() {
        return Ia(II, La())
      }, lL.b.apply(II, arguments)
    }

    function ea() {
      var II = Ae(oX()).domain([1, 10]);
      return II.copy = function() {
        return Ia(II, ea()).base(II.base())
      }, lL.b.apply(II, arguments)
    }

    function Aa() {
      var II = Se(oX());
      return II.copy = function() {
        return Ia(II, Aa()).constant(II.constant())
      }, lL.b.apply(II, arguments)
    }

    function Xa() {
      var II = He(oX());
      return II.copy = function() {
        return Ia(II, Xa()).exponent(II.exponent())
      }, lL.b.apply(II, arguments)
    }

    function aa() {
      return Xa.apply(null, arguments).exponent(.5)
    }

    function Ka() {
      var II = [],
        LI = dL;

      function eI(eI) {
        if (null != eI && !isNaN(eI = +eI)) return LI((pI(II, eI, 1) - 1) / (II.length - 1))
      }
      return eI.domain = function(LI) {
        if (!arguments.length) return II.slice();
        II = [];
        for (let eI of LI) null == eI || isNaN(eI = +eI) || II.push(eI);
        return II.sort(TI), eI
      }, eI.interpolator = function(II) {
        return arguments.length ? (LI = II, eI) : LI
      }, eI.range = function() {
        return II.map(((eI, AI) => LI(AI / (II.length - 1))))
      }, eI.quantiles = function(LI) {
        return Array.from({
          length: LI + 1
        }, ((eI, AI) => me(II, AI / LI)))
      }, eI.copy = function() {
        return Ka(LI).domain(II)
      }, lL.b.apply(eI, arguments)
    }

    function Sa() {
      var II, LI, eI, AI, XI, aI, KI, SI = 0,
        fI = .5,
        GI = 1,
        uI = 1,
        yI = dL,
        TI = !1;

      function HI(II) {
        return isNaN(II = +II) ? KI : (II = .5 + ((II = +aI(II)) - LI) * (uI * II < uI * LI ? AI : XI), yI(TI ? Math.max(0, Math.min(1, II)) : II))
      }

      function vI(II) {
        return function(LI) {
          var eI, AI, XI;
          return arguments.length ? ([eI, AI, XI] = LI, yI = function(II, LI) {
            void 0 === LI && (LI = II, II = BL);
            for (var eI = 0, AI = LI.length - 1, XI = LI[0], aI = new Array(AI < 0 ? 0 : AI); eI < AI;) aI[eI] = II(XI, XI = LI[++eI]);
            return function(II) {
              var LI = Math.max(0, Math.min(AI - 1, Math.floor(II *= AI)));
              return aI[LI](II - LI)
            }
          }(II, [eI, AI, XI]), HI) : [yI(0), yI(.5), yI(1)]
        }
      }
      return HI.domain = function(KI) {
          return arguments.length ? ([SI, fI, GI] = KI, II = aI(SI = +SI), LI = aI(fI = +fI), eI = aI(GI = +GI), AI = II === LI ? 0 : .5 / (LI - II), XI = LI === eI ? 0 : .5 / (eI - LI), uI = LI < II ? -1 : 1, HI) : [SI, fI, GI]
        }, HI.clamp = function(II) {
          return arguments.length ? (TI = !!II, HI) : TI
        }, HI.interpolator = function(II) {
          return arguments.length ? (yI = II, HI) : yI
        }, HI.range = vI(BL), HI.rangeRound = vI(hL), HI.unknown = function(II) {
          return arguments.length ? (KI = II, HI) : KI
        },
        function(KI) {
          return aI = KI, II = KI(SI), LI = KI(fI), eI = KI(GI), AI = II === LI ? 0 : .5 / (LI - II), XI = LI === eI ? 0 : .5 / (eI - LI), uI = LI < II ? -1 : 1, HI
        }
    }

    function fa() {
      var II = qL(Sa()(dL));
      return II.copy = function() {
        return Ia(II, fa())
      }, lL.b.apply(II, arguments)
    }

    function Ga() {
      var II = Ae(Sa()).domain([.1, 1, 10]);
      return II.copy = function() {
        return Ia(II, Ga()).base(II.base())
      }, lL.b.apply(II, arguments)
    }

    function ua() {
      var II = Se(Sa());
      return II.copy = function() {
        return Ia(II, ua()).constant(II.constant())
      }, lL.b.apply(II, arguments)
    }

    function ya() {
      var II = He(Sa());
      return II.copy = function() {
        return Ia(II, ya()).exponent(II.exponent())
      }, lL.b.apply(II, arguments)
    }

    function Ta() {
      return ya.apply(null, arguments).exponent(.5)
    }

    function Ha(II, LI) {
      if ((XI = II.length) > 1)
        for (var eI, AI, XI, aI = 1, KI = II[LI[0]], SI = KI.length; aI < XI; ++aI)
          for (AI = KI, KI = II[LI[aI]], eI = 0; eI < SI; ++eI) KI[eI][1] += KI[eI][0] = isNaN(AI[eI][1]) ? AI[eI][0] : AI[eI][1]
    }! function(II) {
      mA = function(II) {
        var LI = II.dateTime,
          eI = II.date,
          AI = II.time,
          XI = II.periods,
          aI = II.days,
          KI = II.shortDays,
          SI = II.months,
          fI = II.shortMonths,
          GI = MA(XI),
          uI = NA(XI),
          yI = MA(aI),
          TI = NA(aI),
          HI = MA(KI),
          vI = NA(KI),
          cI = MA(SI),
          JI = NA(SI),
          BI = MA(fI),
          hI = NA(fI),
          pI = {
            a: function(II) {
              return KI[II.getDay()]
            },
            A: function(II) {
              return aI[II.getDay()]
            },
            b: function(II) {
              return fI[II.getMonth()]
            },
            B: function(II) {
              return SI[II.getMonth()]
            },
            c: null,
            d: AX,
            e: AX,
            f: fX,
            g: pX,
            G: dX,
            H: XX,
            I: aX,
            j: KX,
            L: SX,
            m: GX,
            M: uX,
            p: function(II) {
              return XI[+(II.getHours() >= 12)]
            },
            q: function(II) {
              return 1 + ~~(II.getMonth() / 3)
            },
            Q: RX,
            s: qX,
            S: yX,
            u: TX,
            U: HX,
            V: cX,
            w: JX,
            W: BX,
            x: null,
            X: null,
            y: hX,
            Y: zX,
            Z: CX,
            "%": rX
          },
          zI = {
            a: function(II) {
              return KI[II.getUTCDay()]
            },
            A: function(II) {
              return aI[II.getUTCDay()]
            },
            b: function(II) {
              return fI[II.getUTCMonth()]
            },
            B: function(II) {
              return SI[II.getUTCMonth()]
            },
            c: null,
            d: wX,
            e: wX,
            f: FX,
            g: VX,
            G: xX,
            H: mX,
            I: UX,
            j: sX,
            L: WX,
            m: lX,
            M: nX,
            p: function(II) {
              return XI[+(II.getUTCHours() >= 12)]
            },
            q: function(II) {
              return 1 + ~~(II.getUTCMonth() / 3)
            },
            Q: RX,
            s: qX,
            S: DX,
            u: OX,
            U: MX,
            V: ZX,
            w: jX,
            W: QX,
            x: null,
            X: null,
            y: iX,
            Y: EX,
            Z: YX,
            "%": rX
          },
          dI = {
            a: function(II, LI, eI) {
              var AI = HI.exec(LI.slice(eI));
              return AI ? (II.w = vI.get(AI[0].toLowerCase()), eI + AI[0].length) : -1
            },
            A: function(II, LI, eI) {
              var AI = yI.exec(LI.slice(eI));
              return AI ? (II.w = TI.get(AI[0].toLowerCase()), eI + AI[0].length) : -1
            },
            b: function(II, LI, eI) {
              var AI = BI.exec(LI.slice(eI));
              return AI ? (II.m = hI.get(AI[0].toLowerCase()), eI + AI[0].length) : -1
            },
            B: function(II, LI, eI) {
              var AI = cI.exec(LI.slice(eI));
              return AI ? (II.m = JI.get(AI[0].toLowerCase()), eI + AI[0].length) : -1
            },
            c: function(II, eI, AI) {
              return mI(II, LI, eI, AI)
            },
            d: qA,
            e: qA,
            f: oA,
            g: xA,
            G: EA,
            H: gA,
            I: gA,
            j: tA,
            L: kA,
            m: RA,
            M: PA,
            p: function(II, LI, eI) {
              var AI = GI.exec(LI.slice(eI));
              return AI ? (II.p = uI.get(AI[0].toLowerCase()), eI + AI[0].length) : -1
            },
            q: rA,
            Q: LX,
            s: eX,
            S: bA,
            u: jA,
            U: QA,
            V: iA,
            w: ZA,
            W: VA,
            x: function(II, LI, AI) {
              return mI(II, eI, LI, AI)
            },
            X: function(II, LI, eI) {
              return mI(II, AI, LI, eI)
            },
            y: xA,
            Y: EA,
            Z: YA,
            "%": IX
          };

        function CI(II, LI) {
          return function(eI) {
            var AI, XI, aI, KI = [],
              SI = -1,
              fI = 0,
              GI = II.length;
            for (eI instanceof Date || (eI = new Date(+eI)); ++SI < GI;) 37 === II.charCodeAt(SI) && (KI.push(II.slice(fI, SI)), null != (XI = WA[AI = II.charAt(++SI)]) ? AI = II.charAt(++SI) : XI = "e" === AI ? " " : "0", (aI = LI[AI]) && (AI = aI(eI, XI)), KI.push(AI), fI = SI + 1);
            return KI.push(II.slice(fI, SI)), KI.join("")
          }
        }

        function wI(II, LI) {
          return function(eI) {
            var AI, XI, aI = wA(1900, void 0, 1);
            if (mI(aI, II, eI += "", 0) != eI.length) return null;
            if ("Q" in aI) return new Date(aI.Q);
            if ("s" in aI) return new Date(1e3 * aI.s + ("L" in aI ? aI.L : 0));
            if (LI && !("Z" in aI) && (aI.Z = 0), "p" in aI && (aI.H = aI.H % 12 + 12 * aI.p), void 0 === aI.m && (aI.m = "q" in aI ? aI.q : 0), "V" in aI) {
              if (aI.V < 1 || aI.V > 53) return null;
              "w" in aI || (aI.w = 1), "Z" in aI ? (XI = (AI = CA(wA(aI.y, 0, 1))).getUTCDay(), AI = XI > 4 || 0 === XI ? KA.ceil(AI) : KA(AI), AI = te.offset(AI, 7 * (aI.V - 1)), aI.y = AI.getUTCFullYear(), aI.m = AI.getUTCMonth(), aI.d = AI.getUTCDate() + (aI.w + 6) % 7) : (XI = (AI = dA(wA(aI.y, 0, 1))).getDay(), AI = XI > 4 || 0 === XI ? ke.ceil(AI) : ke(AI), AI = qe.offset(AI, 7 * (aI.V - 1)), aI.y = AI.getFullYear(), aI.m = AI.getMonth(), aI.d = AI.getDate() + (aI.w + 6) % 7)
            } else("W" in aI || "U" in aI) && ("w" in aI || (aI.w = "u" in aI ? aI.u % 7 : "W" in aI ? 1 : 0), XI = "Z" in aI ? CA(wA(aI.y, 0, 1)).getUTCDay() : dA(wA(aI.y, 0, 1)).getDay(), aI.m = 0, aI.d = "W" in aI ? (aI.w + 6) % 7 + 7 * aI.W - (XI + 5) % 7 : aI.w + 7 * aI.U - (XI + 6) % 7);
            return "Z" in aI ? (aI.H += aI.Z / 100 | 0, aI.M += aI.Z % 100, CA(aI)) : dA(aI)
          }
        }

        function mI(II, LI, eI, AI) {
          for (var XI, aI, KI = 0, SI = LI.length, fI = eI.length; KI < SI;) {
            if (AI >= fI) return -1;
            if (37 === (XI = LI.charCodeAt(KI++))) {
              if (XI = LI.charAt(KI++), !(aI = dI[XI in WA ? LI.charAt(KI++) : XI]) || (AI = aI(II, eI, AI)) < 0) return -1
            } else if (XI != eI.charCodeAt(AI++)) return -1
          }
          return AI
        }
        return pI.x = CI(eI, pI), pI.X = CI(AI, pI), pI.c = CI(LI, pI), zI.x = CI(eI, zI), zI.X = CI(AI, zI), zI.c = CI(LI, zI), {
          format: function(II) {
            var LI = CI(II += "", pI);
            return LI.toString = function() {
              return II
            }, LI
          },
          parse: function(II) {
            var LI = wI(II += "", !1);
            return LI.toString = function() {
              return II
            }, LI
          },
          utcFormat: function(II) {
            var LI = CI(II += "", zI);
            return LI.toString = function() {
              return II
            }, LI
          },
          utcParse: function(II) {
            var LI = wI(II += "", !0);
            return LI.toString = function() {
              return II
            }, LI
          }
        }
      }(II), UA = mA.format, mA.parse, sA = mA.utcFormat, mA.utcParse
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
    var va = eI(9068),
      ca = eI(8934);

    function Ja(II) {
      for (var LI = II.length, eI = new Array(LI); --LI >= 0;) eI[LI] = LI;
      return eI
    }

    function Ba(II, LI) {
      return II[LI]
    }

    function ha(II) {
      const LI = [];
      return LI.key = II, LI
    }
    var pa = eI(8994),
      za = eI.n(pa),
      da = eI(9011),
      Ca = eI.n(da),
      wa = eI(8293),
      ma = eI.n(wa),
      Ua = eI(8156),
      sa = eI.n(Ua),
      Wa = eI(8061),
      Fa = eI.n(Wa),
      la = eI(8084),
      na = eI.n(la),
      Da = eI(9022),
      Oa = eI.n(Da),
      Ma = eI(8076),
      Na = eI.n(Ma),
      Za = eI(8884),
      ja = eI.n(Za),
      Qa = eI(9039),
      ia = eI.n(Qa),
      Va = eI(8392),
      Ea = eI.n(Va),
      xa = eI(9047),
      Ya = eI.n(xa);

    function ra(II) {
      return function(II) {
        if (Array.isArray(II)) return Ra(II)
      }(II) || function(II) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(II)) return Array.from(II)
      }(II) || function(II, LI) {
        if (!II) return;
        if ("string" === typeof II) return Ra(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        "Object" === eI && II.constructor && (eI = II.constructor.name);
        if ("Map" === eI || "Set" === eI) return Array.from(II);
        if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return Ra(II, LI)
      }(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ra(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }
    var qa = function(II) {
        return II
      },
      ta = {
        "@@functional/placeholder": !0
      },
      ga = function(II) {
        return II === ta
      },
      Pa = function(II) {
        return function LI() {
          return 0 === arguments.length || 1 === arguments.length && ga(arguments.length <= 0 ? void 0 : arguments[0]) ? LI : II.apply(void 0, arguments)
        }
      },
      ba = function II(LI, eI) {
        return 1 === LI ? eI : Pa((function() {
          for (var AI = arguments.length, XI = new Array(AI), aI = 0; aI < AI; aI++) XI[aI] = arguments[aI];
          var KI = XI.filter((function(II) {
            return II !== ta
          })).length;
          return KI >= LI ? eI.apply(void 0, XI) : II(LI - KI, Pa((function() {
            for (var II = arguments.length, LI = new Array(II), AI = 0; AI < II; AI++) LI[AI] = arguments[AI];
            var aI = XI.map((function(II) {
              return ga(II) ? LI.shift() : II
            }));
            return eI.apply(void 0, ra(aI).concat(LI))
          })))
        }))
      },
      ka = function(II) {
        return ba(II.length, II)
      },
      oa = function(II, LI) {
        for (var eI = [], AI = II; AI < LI; ++AI) eI[AI - II] = AI;
        return eI
      },
      IK = ka((function(II, LI) {
        return Array.isArray(LI) ? LI.map(II) : Object.keys(LI).map((function(II) {
          return LI[II]
        })).map(II)
      })),
      LK = function() {
        for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
        if (!LI.length) return qa;
        var AI = LI.reverse(),
          XI = AI[0],
          aI = AI.slice(1);
        return function() {
          return aI.reduce((function(II, LI) {
            return LI(II)
          }), XI.apply(void 0, arguments))
        }
      },
      eK = function(II) {
        return Array.isArray(II) ? II.reverse() : II.split("").reverse.join("")
      },
      AK = function(II) {
        var LI = null,
          eI = null;
        return function() {
          for (var AI = arguments.length, XI = new Array(AI), aI = 0; aI < AI; aI++) XI[aI] = arguments[aI];
          return LI && XI.every((function(II, eI) {
            return II === LI[eI]
          })) ? eI : (LI = XI, eI = II.apply(void 0, XI))
        }
      };
    const XK = {
      rangeStep: function(II, LI, eI) {
        for (var AI = new(Ya())(II), XI = 0, aI = []; AI.lt(LI) && XI < 1e5;) aI.push(AI.toNumber()), AI = AI.add(eI), XI++;
        return aI
      },
      getDigitCount: function(II) {
        return 0 === II ? 1 : Math.floor(new(Ya())(II).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: ka((function(II, LI, eI) {
        var AI = +II;
        return AI + eI * (+LI - AI)
      })),
      uninterpolateNumber: ka((function(II, LI, eI) {
        var AI = LI - +II;
        return (eI - II) / (AI = AI || 1 / 0)
      })),
      uninterpolateTruncation: ka((function(II, LI, eI) {
        var AI = LI - +II;
        return AI = AI || 1 / 0, Math.max(0, Math.min(1, (eI - II) / AI))
      }))
    };

    function aK(II) {
      return function(II) {
        if (Array.isArray(II)) return fK(II)
      }(II) || function(II) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(II)) return Array.from(II)
      }(II) || SK(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function KK(II, LI) {
      return function(II) {
        if (Array.isArray(II)) return II
      }(II) || function(II, LI) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(II))) return;
        var eI = [],
          AI = !0,
          XI = !1,
          aI = void 0;
        try {
          for (var KI, SI = II[Symbol.iterator](); !(AI = (KI = SI.next()).done) && (eI.push(KI.value), !LI || eI.length !== LI); AI = !0);
        } catch (fI) {
          XI = !0, aI = fI
        } finally {
          try {
            AI || null == SI.return || SI.return()
          } finally {
            if (XI) throw aI
          }
        }
        return eI
      }(II, LI) || SK(II, LI) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function SK(II, LI) {
      if (II) {
        if ("string" === typeof II) return fK(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        return "Object" === eI && II.constructor && (eI = II.constructor.name), "Map" === eI || "Set" === eI ? Array.from(II) : "Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI) ? fK(II, LI) : void 0
      }
    }

    function fK(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }

    function GK(II) {
      var LI = KK(II, 2),
        eI = LI[0],
        AI = LI[1],
        XI = eI,
        aI = AI;
      return eI > AI && (XI = AI, aI = eI), [XI, aI]
    }

    function uK(II, LI, eI) {
      if (II.lte(0)) return new(Ya())(0);
      var AI = XK.getDigitCount(II.toNumber()),
        XI = new(Ya())(10).pow(AI),
        aI = II.div(XI),
        KI = 1 !== AI ? .05 : .1,
        SI = new(Ya())(Math.ceil(aI.div(KI).toNumber())).add(eI).mul(KI).mul(XI);
      return LI ? SI : new(Ya())(Math.ceil(SI))
    }

    function yK(II, LI, eI) {
      var AI = 1,
        XI = new(Ya())(II);
      if (!XI.isint() && eI) {
        var aI = Math.abs(II);
        aI < 1 ? (AI = new(Ya())(10).pow(XK.getDigitCount(II) - 1), XI = new(Ya())(Math.floor(XI.div(AI).toNumber())).mul(AI)) : aI > 1 && (XI = new(Ya())(Math.floor(II)))
      } else 0 === II ? XI = new(Ya())(Math.floor((LI - 1) / 2)) : eI || (XI = new(Ya())(Math.floor(II)));
      var KI = Math.floor((LI - 1) / 2);
      return LK(IK((function(II) {
        return XI.add(new(Ya())(II - KI).mul(AI)).toNumber()
      })), oa)(0, LI)
    }

    function TK(II, LI, eI, AI) {
      var XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((LI - II) / (eI - 1))) return {
        step: new(Ya())(0),
        tickMin: new(Ya())(0),
        tickMax: new(Ya())(0)
      };
      var aI, KI = uK(new(Ya())(LI).sub(II).div(eI - 1), AI, XI);
      aI = II <= 0 && LI >= 0 ? new(Ya())(0) : (aI = new(Ya())(II).add(LI).div(2)).sub(new(Ya())(aI).mod(KI));
      var SI = Math.ceil(aI.sub(II).div(KI).toNumber()),
        fI = Math.ceil(new(Ya())(LI).sub(aI).div(KI).toNumber()),
        GI = SI + fI + 1;
      return GI > eI ? TK(II, LI, eI, AI, XI + 1) : (GI < eI && (fI = LI > 0 ? fI + (eI - GI) : fI, SI = LI > 0 ? SI : SI + (eI - GI)), {
        step: KI,
        tickMin: aI.sub(new(Ya())(SI).mul(KI)),
        tickMax: aI.add(new(Ya())(fI).mul(KI))
      })
    }
    var HK = AK((function(II) {
        var LI = KK(II, 2),
          eI = LI[0],
          AI = LI[1],
          XI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          aI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          KI = Math.max(XI, 2),
          SI = KK(GK([eI, AI]), 2),
          fI = SI[0],
          GI = SI[1];
        if (fI === -1 / 0 || GI === 1 / 0) {
          var uI = GI === 1 / 0 ? [fI].concat(aK(oa(0, XI - 1).map((function() {
            return 1 / 0
          })))) : [].concat(aK(oa(0, XI - 1).map((function() {
            return -1 / 0
          }))), [GI]);
          return eI > AI ? eK(uI) : uI
        }
        if (fI === GI) return yK(fI, XI, aI);
        var yI = TK(fI, GI, KI, aI),
          TI = yI.step,
          HI = yI.tickMin,
          vI = yI.tickMax,
          cI = XK.rangeStep(HI, vI.add(new(Ya())(.1).mul(TI)), TI);
        return eI > AI ? eK(cI) : cI
      })),
      vK = (AK((function(II) {
        var LI = KK(II, 2),
          eI = LI[0],
          AI = LI[1],
          XI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          aI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          KI = Math.max(XI, 2),
          SI = KK(GK([eI, AI]), 2),
          fI = SI[0],
          GI = SI[1];
        if (fI === -1 / 0 || GI === 1 / 0) return [eI, AI];
        if (fI === GI) return yK(fI, XI, aI);
        var uI = uK(new(Ya())(GI).sub(fI).div(KI - 1), aI, 0),
          yI = LK(IK((function(II) {
            return new(Ya())(fI).add(new(Ya())(II).mul(uI)).toNumber()
          })), oa)(0, KI).filter((function(II) {
            return II >= fI && II <= GI
          }));
        return eI > AI ? eK(yI) : yI
      })), AK((function(II, LI) {
        var eI = KK(II, 2),
          AI = eI[0],
          XI = eI[1],
          aI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          KI = KK(GK([AI, XI]), 2),
          SI = KI[0],
          fI = KI[1];
        if (SI === -1 / 0 || fI === 1 / 0) return [AI, XI];
        if (SI === fI) return [SI];
        var GI = Math.max(LI, 2),
          uI = uK(new(Ya())(fI).sub(SI).div(GI - 1), aI, 0),
          yI = [].concat(aK(XK.rangeStep(new(Ya())(SI), new(Ya())(fI).sub(new(Ya())(.99).mul(uI)), uI)), [fI]);
        return AI > XI ? eK(yI) : yI
      }))),
      cK = eI(9053),
      JK = eI(8056),
      BK = eI(8299),
      hK = eI(9062);

    function pK(II) {
      return pK = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, pK(II)
    }

    function zK(II) {
      return function(II) {
        if (Array.isArray(II)) return dK(II)
      }(II) || function(II) {
        if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
      }(II) || function(II, LI) {
        if (!II) return;
        if ("string" === typeof II) return dK(II, LI);
        var eI = Object.prototype.toString.call(II).slice(8, -1);
        "Object" === eI && II.constructor && (eI = II.constructor.name);
        if ("Map" === eI || "Set" === eI) return Array.from(II);
        if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return dK(II, LI)
      }(II) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dK(II, LI) {
      (null == LI || LI > II.length) && (LI = II.length);
      for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
      return AI
    }

    function CK(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function wK(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? CK(Object(eI), !0).forEach((function(LI) {
          mK(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : CK(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function mK(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != pK(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != pK(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == pK(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }

    function UK(II, LI, eI) {
      return ma()(II) || ma()(LI) ? eI : (0, JK.w)(LI) ? na()(II, LI, eI) : sa()(LI) ? LI(II) : eI
    }

    function sK(II, LI, eI, AI) {
      var XI = Oa()(II, (function(II) {
        return UK(II, LI)
      }));
      if ("number" === eI) {
        var aI = XI.filter((function(II) {
          return (0, JK.y)(II) || parseFloat(II)
        }));
        return aI.length ? [Ca()(aI), za()(aI)] : [1 / 0, -1 / 0]
      }
      return (AI ? XI.filter((function(II) {
        return !ma()(II)
      })) : XI).map((function(II) {
        return (0, JK.w)(II) || II instanceof Date ? II : ""
      }))
    }
    var WK = function(II) {
        var LI, eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          AI = arguments.length > 2 ? arguments[2] : void 0,
          XI = arguments.length > 3 ? arguments[3] : void 0,
          aI = -1,
          KI = null !== (LI = null === eI || void 0 === eI ? void 0 : eI.length) && void 0 !== LI ? LI : 0;
        if (KI <= 1) return 0;
        if (XI && "angleAxis" === XI.axisType && Math.abs(Math.abs(XI.range[1] - XI.range[0]) - 360) <= 1e-6)
          for (var SI = XI.range, fI = 0; fI < KI; fI++) {
            var GI = fI > 0 ? AI[fI - 1].coordinate : AI[KI - 1].coordinate,
              uI = AI[fI].coordinate,
              yI = fI >= KI - 1 ? AI[0].coordinate : AI[fI + 1].coordinate,
              TI = void 0;
            if ((0, JK.D)(uI - GI) !== (0, JK.D)(yI - uI)) {
              var HI = [];
              if ((0, JK.D)(yI - uI) === (0, JK.D)(SI[1] - SI[0])) {
                TI = yI;
                var vI = uI + SI[1] - SI[0];
                HI[0] = Math.min(vI, (vI + GI) / 2), HI[1] = Math.max(vI, (vI + GI) / 2)
              } else {
                TI = GI;
                var cI = yI + SI[1] - SI[0];
                HI[0] = Math.min(uI, (cI + uI) / 2), HI[1] = Math.max(uI, (cI + uI) / 2)
              }
              var JI = [Math.min(uI, (TI + uI) / 2), Math.max(uI, (TI + uI) / 2)];
              if (II > JI[0] && II <= JI[1] || II >= HI[0] && II <= HI[1]) {
                aI = AI[fI].index;
                break
              }
            } else {
              var BI = Math.min(GI, yI),
                hI = Math.max(GI, yI);
              if (II > (BI + uI) / 2 && II <= (hI + uI) / 2) {
                aI = AI[fI].index;
                break
              }
            }
          } else
            for (var pI = 0; pI < KI; pI++)
              if (0 === pI && II <= (eI[pI].coordinate + eI[pI + 1].coordinate) / 2 || pI > 0 && pI < KI - 1 && II > (eI[pI].coordinate + eI[pI - 1].coordinate) / 2 && II <= (eI[pI].coordinate + eI[pI + 1].coordinate) / 2 || pI === KI - 1 && II > (eI[pI].coordinate + eI[pI - 1].coordinate) / 2) {
                aI = eI[pI].index;
                break
              } return aI
      },
      FK = function(II) {
        var LI, eI, AI = II.type.displayName,
          XI = null !== (LI = II.type) && void 0 !== LI && LI.defaultProps ? wK(wK({}, II.type.defaultProps), II.props) : II.props,
          aI = XI.stroke,
          KI = XI.fill;
        switch (AI) {
          case "Line":
            eI = aI;
            break;
          case "Area":
          case "Radar":
            eI = aI && "none" !== aI ? aI : KI;
            break;
          default:
            eI = KI
        }
        return eI
      },
      lK = function(II) {
        var LI = II.barSize,
          eI = II.totalSize,
          AI = II.stackGroups,
          XI = void 0 === AI ? {} : AI;
        if (!XI) return {};
        for (var aI = {}, KI = Object.keys(XI), SI = 0, fI = KI.length; SI < fI; SI++)
          for (var GI = XI[KI[SI]].stackGroups, uI = Object.keys(GI), yI = 0, TI = uI.length; yI < TI; yI++) {
            var HI = GI[uI[yI]],
              vI = HI.items,
              cI = HI.cateAxisId,
              JI = vI.filter((function(II) {
                return (0, BK.n)(II.type).indexOf("Bar") >= 0
              }));
            if (JI && JI.length) {
              var BI = JI[0].type.defaultProps,
                hI = void 0 !== BI ? wK(wK({}, BI), JI[0].props) : JI[0].props,
                pI = hI.barSize,
                zI = hI[cI];
              aI[zI] || (aI[zI] = []);
              var dI = ma()(pI) ? LI : pI;
              aI[zI].push({
                item: JI[0],
                stackList: JI.slice(1),
                barSize: ma()(dI) ? void 0 : (0, JK.k)(dI, eI, 0)
              })
            }
          }
        return aI
      },
      nK = function(II) {
        var LI = II.barGap,
          eI = II.barCategoryGap,
          AI = II.bandSize,
          XI = II.sizeList,
          aI = void 0 === XI ? [] : XI,
          KI = II.maxBarSize,
          SI = aI.length;
        if (SI < 1) return null;
        var fI, GI = (0, JK.k)(LI, AI, 0, !0),
          uI = [];
        if (aI[0].barSize === +aI[0].barSize) {
          var yI = !1,
            TI = AI / SI,
            HI = aI.reduce((function(II, LI) {
              return II + LI.barSize || 0
            }), 0);
          (HI += (SI - 1) * GI) >= AI && (HI -= (SI - 1) * GI, GI = 0), HI >= AI && TI > 0 && (yI = !0, HI = SI * (TI *= .9));
          var vI = {
            offset: ((AI - HI) / 2 | 0) - GI,
            size: 0
          };
          fI = aI.reduce((function(II, LI) {
            var eI = {
                item: LI.item,
                position: {
                  offset: vI.offset + vI.size + GI,
                  size: yI ? TI : LI.barSize
                }
              },
              AI = [].concat(zK(II), [eI]);
            return vI = AI[AI.length - 1].position, LI.stackList && LI.stackList.length && LI.stackList.forEach((function(II) {
              AI.push({
                item: II,
                position: vI
              })
            })), AI
          }), uI)
        } else {
          var cI = (0, JK.k)(eI, AI, 0, !0);
          AI - 2 * cI - (SI - 1) * GI <= 0 && (GI = 0);
          var JI = (AI - 2 * cI - (SI - 1) * GI) / SI;
          JI > 1 && (JI >>= 0);
          var BI = KI === +KI ? Math.min(JI, KI) : JI;
          fI = aI.reduce((function(II, LI, eI) {
            var AI = [].concat(zK(II), [{
              item: LI.item,
              position: {
                offset: cI + (JI + GI) * eI + (JI - BI) / 2,
                size: BI
              }
            }]);
            return LI.stackList && LI.stackList.length && LI.stackList.forEach((function(II) {
              AI.push({
                item: II,
                position: AI[AI.length - 1].position
              })
            })), AI
          }), uI)
        }
        return fI
      },
      DK = function(II, LI, eI, AI) {
        var XI = eI.children,
          aI = eI.width,
          KI = eI.margin,
          SI = aI - (KI.left || 0) - (KI.right || 0),
          fI = (0, hK.d)({
            children: XI,
            legendWidth: SI
          });
        if (fI) {
          var GI = AI || {},
            uI = GI.width,
            yI = GI.height,
            TI = fI.align,
            HI = fI.verticalAlign,
            vI = fI.layout;
          if (("vertical" === vI || "horizontal" === vI && "middle" === HI) && "center" !== TI && (0, JK.y)(II[TI])) return wK(wK({}, II), {}, mK({}, TI, II[TI] + (uI || 0)));
          if (("horizontal" === vI || "vertical" === vI && "center" === TI) && "middle" !== HI && (0, JK.y)(II[HI])) return wK(wK({}, II), {}, mK({}, HI, II[HI] + (yI || 0)))
        }
        return II
      },
      OK = function(II, LI, eI, AI, XI) {
        var aI = LI.props.children,
          KI = (0, BK.i)(aI, cK.c).filter((function(II) {
            return function(II, LI, eI) {
              return !!ma()(LI) || ("horizontal" === II ? "yAxis" === LI : "vertical" === II || "x" === eI ? "xAxis" === LI : "y" !== eI || "yAxis" === LI)
            }(AI, XI, II.props.direction)
          }));
        if (KI && KI.length) {
          var SI = KI.map((function(II) {
            return II.props.dataKey
          }));
          return II.reduce((function(II, LI) {
            var AI = UK(LI, eI);
            if (ma()(AI)) return II;
            var XI = Array.isArray(AI) ? [Ca()(AI), za()(AI)] : [AI, AI],
              aI = SI.reduce((function(II, eI) {
                var AI = UK(LI, eI, 0),
                  aI = XI[0] - Math.abs(Array.isArray(AI) ? AI[0] : AI),
                  KI = XI[1] + Math.abs(Array.isArray(AI) ? AI[1] : AI);
                return [Math.min(aI, II[0]), Math.max(KI, II[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(aI[0], II[0]), Math.max(aI[1], II[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      MK = function(II, LI, eI, AI, XI) {
        var aI = LI.map((function(LI) {
          return OK(II, LI, eI, XI, AI)
        })).filter((function(II) {
          return !ma()(II)
        }));
        return aI && aI.length ? aI.reduce((function(II, LI) {
          return [Math.min(II[0], LI[0]), Math.max(II[1], LI[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      NK = function(II, LI, eI, AI, XI) {
        var aI = LI.map((function(LI) {
          var aI = LI.props.dataKey;
          return "number" === eI && aI && OK(II, LI, aI, AI) || sK(II, aI, eI, XI)
        }));
        if ("number" === eI) return aI.reduce((function(II, LI) {
          return [Math.min(II[0], LI[0]), Math.max(II[1], LI[1])]
        }), [1 / 0, -1 / 0]);
        var KI = {};
        return aI.reduce((function(II, LI) {
          for (var eI = 0, AI = LI.length; eI < AI; eI++) KI[LI[eI]] || (KI[LI[eI]] = !0, II.push(LI[eI]));
          return II
        }), [])
      },
      ZK = function(II, LI) {
        return "horizontal" === II && "xAxis" === LI || "vertical" === II && "yAxis" === LI || "centric" === II && "angleAxis" === LI || "radial" === II && "radiusAxis" === LI
      },
      jK = function(II, LI, eI, AI) {
        if (AI) return II.map((function(II) {
          return II.coordinate
        }));
        var XI, aI, KI = II.map((function(II) {
          return II.coordinate === LI && (XI = !0), II.coordinate === eI && (aI = !0), II.coordinate
        }));
        return XI || KI.push(LI), aI || KI.push(eI), KI
      },
      QK = function(II, LI, eI) {
        if (!II) return null;
        var AI = II.scale,
          XI = II.duplicateDomain,
          aI = II.type,
          KI = II.range,
          SI = "scaleBand" === II.realScaleType ? AI.bandwidth() / 2 : 2,
          fI = (LI || eI) && "category" === aI && AI.bandwidth ? AI.bandwidth() / SI : 0;
        return fI = "angleAxis" === II.axisType && (null === KI || void 0 === KI ? void 0 : KI.length) >= 2 ? 2 * (0, JK.D)(KI[0] - KI[1]) * fI : fI, LI && (II.ticks || II.niceTicks) ? (II.ticks || II.niceTicks).map((function(II) {
          var LI = XI ? XI.indexOf(II) : II;
          return {
            coordinate: AI(LI) + fI,
            value: II,
            offset: fI
          }
        })).filter((function(II) {
          return !Na()(II.coordinate)
        })) : II.isCategorical && II.categoricalDomain ? II.categoricalDomain.map((function(II, LI) {
          return {
            coordinate: AI(II) + fI,
            value: II,
            index: LI,
            offset: fI
          }
        })) : AI.ticks && !eI ? AI.ticks(II.tickCount).map((function(II) {
          return {
            coordinate: AI(II) + fI,
            value: II,
            offset: fI
          }
        })) : AI.domain().map((function(II, LI) {
          return {
            coordinate: AI(II) + fI,
            value: XI ? XI[II] : II,
            index: LI,
            offset: fI
          }
        }))
      },
      iK = new WeakMap,
      VK = function(II, LI) {
        if ("function" !== typeof LI) return II;
        iK.has(II) || iK.set(II, new WeakMap);
        var eI = iK.get(II);
        if (eI.has(LI)) return eI.get(LI);
        var AI = function() {
          II.apply(void 0, arguments), LI.apply(void 0, arguments)
        };
        return eI.set(LI, AI), AI
      },
      EK = function(II, LI, eI) {
        var aI = II.scale,
          KI = II.type,
          SI = II.layout,
          fI = II.axisType;
        if ("auto" === aI) return "radial" === SI && "radiusAxis" === fI ? {
          scale: XI.e(),
          realScaleType: "band"
        } : "radial" === SI && "angleAxis" === fI ? {
          scale: tL(),
          realScaleType: "linear"
        } : "category" === KI && LI && (LI.indexOf("LineChart") >= 0 || LI.indexOf("AreaChart") >= 0 || LI.indexOf("ComposedChart") >= 0 && !eI) ? {
          scale: XI.f(),
          realScaleType: "point"
        } : "category" === KI ? {
          scale: XI.e(),
          realScaleType: "band"
        } : {
          scale: tL(),
          realScaleType: "linear"
        };
        if (Fa()(aI)) {
          var GI = "scale".concat(ja()(aI));
          return {
            scale: (AI[GI] || XI.f)(),
            realScaleType: AI[GI] ? GI : "point"
          }
        }
        return sa()(aI) ? {
          scale: aI
        } : {
          scale: XI.f(),
          realScaleType: "point"
        }
      },
      xK = 1e-4,
      YK = function(II) {
        var LI = II.domain();
        if (LI && !(LI.length <= 2)) {
          var eI = LI.length,
            AI = II.range(),
            XI = Math.min(AI[0], AI[1]) - xK,
            aI = Math.max(AI[0], AI[1]) + xK,
            KI = II(LI[0]),
            SI = II(LI[eI - 1]);
          (KI < XI || KI > aI || SI < XI || SI > aI) && II.domain([LI[0], LI[eI - 1]])
        }
      },
      rK = function(II, LI) {
        if (!II) return null;
        for (var eI = 0, AI = II.length; eI < AI; eI++)
          if (II[eI].item === LI) return II[eI].position;
        return null
      },
      RK = function(II, LI) {
        if (!LI || 2 !== LI.length || !(0, JK.y)(LI[0]) || !(0, JK.y)(LI[1])) return II;
        var eI = Math.min(LI[0], LI[1]),
          AI = Math.max(LI[0], LI[1]),
          XI = [II[0], II[1]];
        return (!(0, JK.y)(II[0]) || II[0] < eI) && (XI[0] = eI), (!(0, JK.y)(II[1]) || II[1] > AI) && (XI[1] = AI), XI[0] > AI && (XI[0] = AI), XI[1] < eI && (XI[1] = eI), XI
      },
      qK = {
        sign: function(II) {
          var LI = II.length;
          if (!(LI <= 0))
            for (var eI = 0, AI = II[0].length; eI < AI; ++eI)
              for (var XI = 0, aI = 0, KI = 0; KI < LI; ++KI) {
                var SI = Na()(II[KI][eI][1]) ? II[KI][eI][0] : II[KI][eI][1];
                SI >= 0 ? (II[KI][eI][0] = XI, II[KI][eI][1] = XI + SI, XI = II[KI][eI][1]) : (II[KI][eI][0] = aI, II[KI][eI][1] = aI + SI, aI = II[KI][eI][1])
              }
        },
        expand: function(II, LI) {
          if ((AI = II.length) > 0) {
            for (var eI, AI, XI, aI = 0, KI = II[0].length; aI < KI; ++aI) {
              for (XI = eI = 0; eI < AI; ++eI) XI += II[eI][aI][1] || 0;
              if (XI)
                for (eI = 0; eI < AI; ++eI) II[eI][aI][1] /= XI
            }
            Ha(II, LI)
          }
        },
        none: Ha,
        silhouette: function(II, LI) {
          if ((eI = II.length) > 0) {
            for (var eI, AI = 0, XI = II[LI[0]], aI = XI.length; AI < aI; ++AI) {
              for (var KI = 0, SI = 0; KI < eI; ++KI) SI += II[KI][AI][1] || 0;
              XI[AI][1] += XI[AI][0] = -SI / 2
            }
            Ha(II, LI)
          }
        },
        wiggle: function(II, LI) {
          if ((XI = II.length) > 0 && (AI = (eI = II[LI[0]]).length) > 0) {
            for (var eI, AI, XI, aI = 0, KI = 1; KI < AI; ++KI) {
              for (var SI = 0, fI = 0, GI = 0; SI < XI; ++SI) {
                for (var uI = II[LI[SI]], yI = uI[KI][1] || 0, TI = (yI - (uI[KI - 1][1] || 0)) / 2, HI = 0; HI < SI; ++HI) {
                  var vI = II[LI[HI]];
                  TI += (vI[KI][1] || 0) - (vI[KI - 1][1] || 0)
                }
                fI += yI, GI += TI * yI
              }
              eI[KI - 1][1] += eI[KI - 1][0] = aI, fI && (aI -= GI / fI)
            }
            eI[KI - 1][1] += eI[KI - 1][0] = aI, Ha(II, LI)
          }
        },
        positive: function(II) {
          var LI = II.length;
          if (!(LI <= 0))
            for (var eI = 0, AI = II[0].length; eI < AI; ++eI)
              for (var XI = 0, aI = 0; aI < LI; ++aI) {
                var KI = Na()(II[aI][eI][1]) ? II[aI][eI][0] : II[aI][eI][1];
                KI >= 0 ? (II[aI][eI][0] = XI, II[aI][eI][1] = XI + KI, XI = II[aI][eI][1]) : (II[aI][eI][0] = 0, II[aI][eI][1] = 0)
              }
        }
      },
      tK = function(II, LI, eI) {
        var AI = LI.map((function(II) {
            return II.props.dataKey
          })),
          XI = qK[eI],
          aI = function() {
            var II = (0, ca.c)([]),
              LI = Ja,
              eI = Ha,
              AI = Ba;

            function XI(XI) {
              var aI, KI, SI = Array.from(II.apply(this, arguments), ha),
                fI = SI.length,
                GI = -1;
              for (const II of XI)
                for (aI = 0, ++GI; aI < fI; ++aI)(SI[aI][GI] = [0, +AI(II, SI[aI].key, GI, XI)]).data = II;
              for (aI = 0, KI = (0, va.c)(LI(SI)); aI < fI; ++aI) SI[KI[aI]].index = aI;
              return eI(SI, KI), SI
            }
            return XI.keys = function(LI) {
              return arguments.length ? (II = "function" === typeof LI ? LI : (0, ca.c)(Array.from(LI)), XI) : II
            }, XI.value = function(II) {
              return arguments.length ? (AI = "function" === typeof II ? II : (0, ca.c)(+II), XI) : AI
            }, XI.order = function(II) {
              return arguments.length ? (LI = null == II ? Ja : "function" === typeof II ? II : (0, ca.c)(Array.from(II)), XI) : LI
            }, XI.offset = function(II) {
              return arguments.length ? (eI = null == II ? Ha : II, XI) : eI
            }, XI
          }().keys(AI).value((function(II, LI) {
            return +UK(II, LI, 0)
          })).order(Ja).offset(XI);
        return aI(II)
      },
      gK = function(II, LI, eI, AI, XI, aI) {
        if (!II) return null;
        var KI = (aI ? LI.reverse() : LI).reduce((function(II, LI) {
          var XI, aI = null !== (XI = LI.type) && void 0 !== XI && XI.defaultProps ? wK(wK({}, LI.type.defaultProps), LI.props) : LI.props,
            KI = aI.stackId;
          if (aI.hide) return II;
          var SI = aI[eI],
            fI = II[SI] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, JK.w)(KI)) {
            var GI = fI.stackGroups[KI] || {
              numericAxisId: eI,
              cateAxisId: AI,
              items: []
            };
            GI.items.push(LI), fI.hasStack = !0, fI.stackGroups[KI] = GI
          } else fI.stackGroups[(0, JK.H)("_stackId_")] = {
            numericAxisId: eI,
            cateAxisId: AI,
            items: [LI]
          };
          return wK(wK({}, II), {}, mK({}, SI, fI))
        }), {});
        return Object.keys(KI).reduce((function(LI, aI) {
          var SI = KI[aI];
          if (SI.hasStack) {
            SI.stackGroups = Object.keys(SI.stackGroups).reduce((function(LI, aI) {
              var KI = SI.stackGroups[aI];
              return wK(wK({}, LI), {}, mK({}, aI, {
                numericAxisId: eI,
                cateAxisId: AI,
                items: KI.items,
                stackedData: tK(II, KI.items, XI)
              }))
            }), {})
          }
          return wK(wK({}, LI), {}, mK({}, aI, SI))
        }), {})
      },
      PK = function(II, LI) {
        var eI = LI.realScaleType,
          AI = LI.type,
          XI = LI.tickCount,
          aI = LI.originalDomain,
          KI = LI.allowDecimals,
          SI = eI || LI.scale;
        if ("auto" !== SI && "linear" !== SI) return null;
        if (XI && "number" === AI && aI && ("auto" === aI[0] || "auto" === aI[1])) {
          var fI = II.domain();
          if (!fI.length) return null;
          var GI = HK(fI, XI, KI);
          return II.domain([Ca()(GI), za()(GI)]), {
            niceTicks: GI
          }
        }
        if (XI && "number" === AI) {
          var uI = II.domain();
          return {
            niceTicks: vK(uI, XI, KI)
          }
        }
        return null
      };

    function bK(II) {
      var LI = II.axis,
        eI = II.ticks,
        AI = II.bandSize,
        XI = II.entry,
        aI = II.index,
        KI = II.dataKey;
      if ("category" === LI.type) {
        if (!LI.allowDuplicatedCategory && LI.dataKey && !ma()(XI[LI.dataKey])) {
          var SI = (0, JK.d)(eI, "value", XI[LI.dataKey]);
          if (SI) return SI.coordinate + AI / 2
        }
        return eI[aI] ? eI[aI].coordinate + AI / 2 : null
      }
      var fI = UK(XI, ma()(KI) ? LI.dataKey : KI);
      return ma()(fI) ? null : LI.scale(fI)
    }
    var kK = function(II) {
        var LI = II.axis,
          eI = II.ticks,
          AI = II.offset,
          XI = II.bandSize,
          aI = II.entry,
          KI = II.index;
        if ("category" === LI.type) return eI[KI] ? eI[KI].coordinate + AI : null;
        var SI = UK(aI, LI.dataKey, LI.domain[KI]);
        return ma()(SI) ? null : LI.scale(SI) - XI / 2 + AI
      },
      oK = function(II) {
        var LI = II.numericAxis,
          eI = LI.scale.domain();
        if ("number" === LI.type) {
          var AI = Math.min(eI[0], eI[1]),
            XI = Math.max(eI[0], eI[1]);
          return AI <= 0 && XI >= 0 ? 0 : XI < 0 ? XI : AI
        }
        return eI[0]
      },
      IS = function(II, LI) {
        var eI, AI = (null !== (eI = II.type) && void 0 !== eI && eI.defaultProps ? wK(wK({}, II.type.defaultProps), II.props) : II.props).stackId;
        if ((0, JK.w)(AI)) {
          var XI = LI[AI];
          if (XI) {
            var aI = XI.items.indexOf(II);
            return aI >= 0 ? XI.stackedData[aI] : null
          }
        }
        return null
      },
      LS = function(II, LI, eI) {
        return Object.keys(II).reduce((function(AI, XI) {
          var aI = II[XI].stackedData.reduce((function(II, AI) {
            var XI = AI.slice(LI, eI + 1).reduce((function(II, LI) {
              return [Ca()(LI.concat([II[0]]).filter(JK.y)), za()(LI.concat([II[1]]).filter(JK.y))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(II[0], XI[0]), Math.max(II[1], XI[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(aI[0], AI[0]), Math.max(aI[1], AI[1])]
        }), [1 / 0, -1 / 0]).map((function(II) {
          return II === 1 / 0 || II === -1 / 0 ? 0 : II
        }))
      },
      eS = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      AS = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      XS = function(II, LI, eI) {
        if (sa()(II)) return II(LI, eI);
        if (!Array.isArray(II)) return LI;
        var AI = [];
        if ((0, JK.y)(II[0])) AI[0] = eI ? II[0] : Math.min(II[0], LI[0]);
        else if (eS.test(II[0])) {
          var XI = +eS.exec(II[0])[1];
          AI[0] = LI[0] - XI
        } else sa()(II[0]) ? AI[0] = II[0](LI[0]) : AI[0] = LI[0];
        if ((0, JK.y)(II[1])) AI[1] = eI ? II[1] : Math.max(II[1], LI[1]);
        else if (AS.test(II[1])) {
          var aI = +AS.exec(II[1])[1];
          AI[1] = LI[1] + aI
        } else sa()(II[1]) ? AI[1] = II[1](LI[1]) : AI[1] = LI[1];
        return AI
      },
      aS = function(II, LI, eI) {
        if (II && II.scale && II.scale.bandwidth) {
          var AI = II.scale.bandwidth();
          if (!eI || AI > 0) return AI
        }
        if (II && LI && LI.length >= 2) {
          for (var XI = Ea()(LI, (function(II) {
              return II.coordinate
            })), aI = 1 / 0, KI = 1, SI = XI.length; KI < SI; KI++) {
            var fI = XI[KI],
              GI = XI[KI - 1];
            aI = Math.min((fI.coordinate || 0) - (GI.coordinate || 0), aI)
          }
          return aI === 1 / 0 ? 0 : aI
        }
        return eI ? void 0 : 0
      },
      KS = function(II, LI, eI) {
        return II && II.length ? ia()(II, na()(eI, "type.defaultProps.domain")) ? LI : II : LI
      },
      SS = function(II, LI) {
        var eI = II.type.defaultProps ? wK(wK({}, II.type.defaultProps), II.props) : II.props,
          AI = eI.dataKey,
          XI = eI.name,
          aI = eI.unit,
          KI = eI.formatter,
          SI = eI.tooltipType,
          fI = eI.chartType,
          GI = eI.hide;
        return wK(wK({}, (0, BK.e)(II, !1)), {}, {
          dataKey: AI,
          unit: aI,
          formatter: KI,
          name: XI || AI,
          color: FK(II),
          value: UK(LI, AI),
          type: SI,
          payload: LI,
          chartType: fI,
          hide: GI
        })
      }
  },
  8963: (II, LI, eI) => {
    eI.d(LI, {
      d: () => TI,
      h: () => yI
    });
    var AI = eI(8818);

    function XI(II) {
      return XI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, XI(II)
    }

    function aI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function KI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? aI(Object(eI), !0).forEach((function(LI) {
          SI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : aI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function SI(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != XI(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != XI(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == XI(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }
    var fI = {
        widthCache: {},
        cacheCount: 0
      },
      GI = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      uI = "recharts_measurement_span";
    var yI = function(II) {
        var LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === II || null === II || AI.b.isSsr) return {
          width: 0,
          height: 0
        };
        var eI = function(II) {
            var LI = KI({}, II);
            return Object.keys(LI).forEach((function(II) {
              LI[II] || delete LI[II]
            })), LI
          }(LI),
          XI = JSON.stringify({
            text: II,
            copyStyle: eI
          });
        if (fI.widthCache[XI]) return fI.widthCache[XI];
        try {
          var aI = document.getElementById(uI);
          aI || ((aI = document.createElement("span")).setAttribute("id", uI), aI.setAttribute("aria-hidden", "true"), document.body.appendChild(aI));
          var SI = KI(KI({}, GI), eI);
          Object.assign(aI.style, SI), aI.textContent = "".concat(II);
          var yI = aI.getBoundingClientRect(),
            TI = {
              width: yI.width,
              height: yI.height
            };
          return fI.widthCache[XI] = TI, ++fI.cacheCount > 2e3 && (fI.cacheCount = 0, fI.widthCache = {}), TI
        } catch (HI) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      TI = function(II) {
        return {
          top: II.top + window.scrollY - document.documentElement.clientTop,
          left: II.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  8056: (II, LI, eI) => {
    eI.d(LI, {
      B: () => vI,
      D: () => HI,
      H: () => pI,
      b: () => sI,
      d: () => mI,
      e: () => dI,
      h: () => UI,
      k: () => zI,
      m: () => CI,
      q: () => wI,
      s: () => JI,
      w: () => BI,
      y: () => cI
    });
    var AI = eI(8061),
      XI = eI.n(AI),
      aI = eI(8076),
      KI = eI.n(aI),
      SI = eI(8084),
      fI = eI.n(SI),
      GI = eI(8080),
      uI = eI.n(GI),
      yI = eI(8293),
      TI = eI.n(yI),
      HI = function(II) {
        return 0 === II ? 0 : II > 0 ? 1 : -1
      },
      vI = function(II) {
        return XI()(II) && II.indexOf("%") === II.length - 1
      },
      cI = function(II) {
        return uI()(II) && !KI()(II)
      },
      JI = function(II) {
        return TI()(II)
      },
      BI = function(II) {
        return cI(II) || XI()(II)
      },
      hI = 0,
      pI = function(II) {
        var LI = ++hI;
        return "".concat(II || "").concat(LI)
      },
      zI = function(II, LI) {
        var eI, AI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          aI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!cI(II) && !XI()(II)) return AI;
        if (vI(II)) {
          var SI = II.indexOf("%");
          eI = LI * parseFloat(II.slice(0, SI)) / 100
        } else eI = +II;
        return KI()(eI) && (eI = AI), aI && eI > LI && (eI = LI), eI
      },
      dI = function(II) {
        if (!II) return null;
        var LI = Object.keys(II);
        return LI && LI.length ? II[LI[0]] : null
      },
      CI = function(II) {
        if (!Array.isArray(II)) return !1;
        for (var LI = II.length, eI = {}, AI = 0; AI < LI; AI++) {
          if (eI[II[AI]]) return !0;
          eI[II[AI]] = !0
        }
        return !1
      },
      wI = function(II, LI) {
        return cI(II) && cI(LI) ? function(eI) {
          return II + eI * (LI - II)
        } : function() {
          return LI
        }
      };

    function mI(II, LI, eI) {
      return II && II.length ? II.find((function(II) {
        return II && ("function" === typeof LI ? LI(II) : fI()(II, LI)) === eI
      })) : null
    }
    var UI = function(II) {
        if (!II || !II.length) return null;
        for (var LI = II.length, eI = 0, AI = 0, XI = 0, aI = 0, KI = 1 / 0, SI = -1 / 0, fI = 0, GI = 0, uI = 0; uI < LI; uI++) eI += fI = II[uI].cx || 0, AI += GI = II[uI].cy || 0, XI += fI * GI, aI += fI * fI, KI = Math.min(KI, fI), SI = Math.max(SI, fI);
        var yI = LI * aI !== eI * eI ? (LI * XI - eI * AI) / (LI * aI - eI * eI) : 0;
        return {
          xmin: KI,
          xmax: SI,
          a: yI,
          b: (AI - yI * eI) / LI
        }
      },
      sI = function(II, LI) {
        return cI(II) && cI(LI) ? II - LI : XI()(II) && XI()(LI) ? II.localeCompare(LI) : II instanceof Date && LI instanceof Date ? II.getTime() - LI.getTime() : String(II).localeCompare(String(LI))
      }
  },
  8818: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI
    });
    var AI = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(II) {
        return AI[II]
      },
      set: function(II, LI) {
        if ("string" === typeof II) AI[II] = LI;
        else {
          var eI = Object.keys(II);
          eI && eI.length && eI.forEach((function(LI) {
            AI[LI] = II[LI]
          }))
        }
      }
    }
  },
  9086: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI
    });
    var AI = function(II, LI) {
      var eI = II.alwaysShow,
        AI = II.ifOverflow;
      return eI && (AI = "extendDomain"), AI === LI
    }
  },
  8296: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI
    });
    var AI = function(II, LI) {
      for (var eI = arguments.length, AI = new Array(eI > 2 ? eI - 2 : 0), XI = 2; XI < eI; XI++) AI[XI - 2] = arguments[XI]
    }
  },
  9077: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI,
      i: () => TI,
      j: () => GI
    });
    eI(8293), eI(73), eI(8156);

    function AI(II) {
      return AI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, AI(II)
    }

    function XI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function aI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? XI(Object(eI), !0).forEach((function(LI) {
          KI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : XI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function KI(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != AI(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var XI = eI.call(II, LI || "default");
            if ("object" != AI(XI)) return XI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == AI(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }
    var SI = Math.PI / 180,
      fI = function(II) {
        return 180 * II / Math.PI
      },
      GI = function(II, LI, eI, AI) {
        return {
          x: II + Math.cos(-SI * AI) * eI,
          y: LI + Math.sin(-SI * AI) * eI
        }
      },
      uI = function(II, LI) {
        var eI = II.x,
          AI = II.y,
          XI = LI.cx,
          aI = LI.cy,
          KI = function(II, LI) {
            var eI = II.x,
              AI = II.y,
              XI = LI.x,
              aI = LI.y;
            return Math.sqrt(Math.pow(eI - XI, 2) + Math.pow(AI - aI, 2))
          }({
            x: eI,
            y: AI
          }, {
            x: XI,
            y: aI
          });
        if (KI <= 0) return {
          radius: KI
        };
        var SI = (eI - XI) / KI,
          GI = Math.acos(SI);
        return AI > aI && (GI = 2 * Math.PI - GI), {
          radius: KI,
          angle: fI(GI),
          angleInRadian: GI
        }
      },
      yI = function(II, LI) {
        var eI = LI.startAngle,
          AI = LI.endAngle,
          XI = Math.floor(eI / 360),
          aI = Math.floor(AI / 360);
        return II + 360 * Math.min(XI, aI)
      },
      TI = function(II, LI) {
        var eI = II.x,
          AI = II.y,
          XI = uI({
            x: eI,
            y: AI
          }, LI),
          KI = XI.radius,
          SI = XI.angle,
          fI = LI.innerRadius,
          GI = LI.outerRadius;
        if (KI < fI || KI > GI) return !1;
        if (0 === KI) return !0;
        var TI, HI = function(II) {
            var LI = II.startAngle,
              eI = II.endAngle,
              AI = Math.floor(LI / 360),
              XI = Math.floor(eI / 360),
              aI = Math.min(AI, XI);
            return {
              startAngle: LI - 360 * aI,
              endAngle: eI - 360 * aI
            }
          }(LI),
          vI = HI.startAngle,
          cI = HI.endAngle,
          JI = SI;
        if (vI <= cI) {
          for (; JI > cI;) JI -= 360;
          for (; JI < vI;) JI += 360;
          TI = JI >= vI && JI <= cI
        } else {
          for (; JI > vI;) JI -= 360;
          for (; JI < cI;) JI += 360;
          TI = JI >= cI && JI <= vI
        }
        return TI ? aI(aI({}, LI), {}, {
          radius: KI,
          angle: yI(JI, LI)
        }) : null
      }
  },
  8299: (II, LI, eI) => {
    eI.d(LI, {
      B: () => iI,
      E: () => jI,
      G: () => lI,
      e: () => MI,
      i: () => WI,
      l: () => FI,
      n: () => wI,
      q: () => QI,
      u: () => OI,
      x: () => NI
    });
    var AI = eI(8084),
      XI = eI.n(AI),
      aI = eI(8293),
      KI = eI.n(aI),
      SI = eI(8061),
      fI = eI.n(SI),
      GI = eI(8156),
      uI = eI.n(GI),
      yI = eI(7987),
      TI = eI.n(yI),
      HI = eI(73),
      vI = eI(8305),
      cI = eI(8056),
      JI = eI(8317),
      BI = eI(8326),
      hI = ["children"],
      pI = ["children"];

    function zI(II, LI) {
      if (null == II) return {};
      var eI, AI, XI = function(II, LI) {
        if (null == II) return {};
        var eI = {};
        for (var AI in II)
          if (Object.prototype.hasOwnProperty.call(II, AI)) {
            if (LI.indexOf(AI) >= 0) continue;
            eI[AI] = II[AI]
          } return eI
      }(II, LI);
      if (Object.getOwnPropertySymbols) {
        var aI = Object.getOwnPropertySymbols(II);
        for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
      }
      return XI
    }

    function dI(II) {
      return dI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, dI(II)
    }
    var CI = {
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
      wI = function(II) {
        return "string" === typeof II ? II : II ? II.displayName || II.name || "Component" : ""
      },
      mI = null,
      UI = null,
      sI = function II(LI) {
        if (LI === mI && Array.isArray(UI)) return UI;
        var eI = [];
        return HI.Children.forEach(LI, (function(LI) {
          KI()(LI) || ((0, vI.isFragment)(LI) ? eI = eI.concat(II(LI.props.children)) : eI.push(LI))
        })), UI = eI, mI = LI, eI
      };

    function WI(II, LI) {
      var eI = [],
        AI = [];
      return AI = Array.isArray(LI) ? LI.map((function(II) {
        return wI(II)
      })) : [wI(LI)], sI(II).forEach((function(II) {
        var LI = XI()(II, "type.displayName") || XI()(II, "type.name"); - 1 !== AI.indexOf(LI) && eI.push(II)
      })), eI
    }

    function FI(II, LI) {
      var eI = WI(II, LI);
      return eI && eI[0]
    }
    var lI = function(II) {
        if (!II || !II.props) return !1;
        var LI = II.props,
          eI = LI.width,
          AI = LI.height;
        return !(!(0, cI.y)(eI) || eI <= 0 || !(0, cI.y)(AI) || AI <= 0)
      },
      nI = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      DI = function(II) {
        return II && II.type && fI()(II.type) && nI.indexOf(II.type) >= 0
      },
      OI = function(II) {
        return II && "object" === dI(II) && "clipDot" in II
      },
      MI = function(II, LI, eI) {
        if (!II || "function" === typeof II || "boolean" === typeof II) return null;
        var AI = II;
        if ((0, HI.isValidElement)(II) && (AI = II.props), !TI()(AI)) return null;
        var XI = {};
        return Object.keys(AI).forEach((function(II) {
          var aI;
          (function(II, LI, eI, AI) {
            var XI, aI = null !== (XI = null === BI.f || void 0 === BI.f ? void 0 : BI.f[AI]) && void 0 !== XI ? XI : [];
            return LI.startsWith("data-") || !uI()(II) && (AI && aI.includes(LI) || BI.i.includes(LI)) || eI && BI.c.includes(LI)
          })(null === (aI = AI) || void 0 === aI ? void 0 : aI[II], II, LI, eI) && (XI[II] = AI[II])
        })), XI
      },
      NI = function II(LI, eI) {
        if (LI === eI) return !0;
        var AI = HI.Children.count(LI);
        if (AI !== HI.Children.count(eI)) return !1;
        if (0 === AI) return !0;
        if (1 === AI) return ZI(Array.isArray(LI) ? LI[0] : LI, Array.isArray(eI) ? eI[0] : eI);
        for (var XI = 0; XI < AI; XI++) {
          var aI = LI[XI],
            KI = eI[XI];
          if (Array.isArray(aI) || Array.isArray(KI)) {
            if (!II(aI, KI)) return !1
          } else if (!ZI(aI, KI)) return !1
        }
        return !0
      },
      ZI = function(II, LI) {
        if (KI()(II) && KI()(LI)) return !0;
        if (!KI()(II) && !KI()(LI)) {
          var eI = II.props || {},
            AI = eI.children,
            XI = zI(eI, hI),
            aI = LI.props || {},
            SI = aI.children,
            fI = zI(aI, pI);
          return AI && SI ? (0, JI.d)(XI, fI) && NI(AI, SI) : !AI && !SI && (0, JI.d)(XI, fI)
        }
        return !1
      },
      jI = function(II, LI) {
        var eI = [],
          AI = {};
        return sI(II).forEach((function(II, XI) {
          if (DI(II)) eI.push(II);
          else if (II) {
            var aI = wI(II.type),
              KI = LI[aI] || {},
              SI = KI.handler,
              fI = KI.once;
            if (SI && (!fI || !AI[aI])) {
              var GI = SI(II, aI, XI);
              eI.push(GI), AI[aI] = !0
            }
          }
        })), eI
      },
      QI = function(II) {
        var LI = II && II.type;
        return LI && CI[LI] ? CI[LI] : null
      },
      iI = function(II, LI) {
        return sI(LI).indexOf(II)
      }
  },
  8317: (II, LI, eI) => {
    function AI(II, LI) {
      for (var eI in II)
        if ({}.hasOwnProperty.call(II, eI) && (!{}.hasOwnProperty.call(LI, eI) || II[eI] !== LI[eI])) return !1;
      for (var AI in LI)
        if ({}.hasOwnProperty.call(LI, AI) && !{}.hasOwnProperty.call(II, AI)) return !1;
      return !0
    }
    eI.d(LI, {
      d: () => AI
    })
  },
  9062: (II, LI, eI) => {
    eI.d(LI, {
      d: () => uI
    });
    var AI = eI(8876),
      XI = eI(8972),
      aI = eI(8299);

    function KI(II) {
      return KI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, KI(II)
    }

    function SI(II, LI) {
      var eI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var AI = Object.getOwnPropertySymbols(II);
        LI && (AI = AI.filter((function(LI) {
          return Object.getOwnPropertyDescriptor(II, LI).enumerable
        }))), eI.push.apply(eI, AI)
      }
      return eI
    }

    function fI(II) {
      for (var LI = 1; LI < arguments.length; LI++) {
        var eI = null != arguments[LI] ? arguments[LI] : {};
        LI % 2 ? SI(Object(eI), !0).forEach((function(LI) {
          GI(II, LI, eI[LI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : SI(Object(eI)).forEach((function(LI) {
          Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
        }))
      }
      return II
    }

    function GI(II, LI, eI) {
      return (LI = function(II) {
        var LI = function(II, LI) {
          if ("object" != KI(II) || !II) return II;
          var eI = II[Symbol.toPrimitive];
          if (void 0 !== eI) {
            var AI = eI.call(II, LI || "default");
            if ("object" != KI(AI)) return AI;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === LI ? String : Number)(II)
        }(II, "string");
        return "symbol" == KI(LI) ? LI : LI + ""
      }(LI)) in II ? Object.defineProperty(II, LI, {
        value: eI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[LI] = eI, II
    }
    var uI = function(II) {
      var LI = II.children,
        eI = II.formattedGraphicalItems,
        KI = II.legendWidth,
        SI = II.legendContent,
        GI = (0, aI.l)(LI, AI.e);
      if (!GI) return null;
      var uI, yI = AI.e.defaultProps,
        TI = void 0 !== yI ? fI(fI({}, yI), GI.props) : {};
      return uI = GI.props && GI.props.payload ? GI.props && GI.props.payload : "children" === SI ? (eI || []).reduce((function(II, LI) {
        var eI = LI.item,
          AI = LI.props,
          XI = AI.sectors || AI.data || [];
        return II.concat(XI.map((function(II) {
          return {
            type: GI.props.iconType || eI.props.legendType,
            value: II.name,
            color: II.fill,
            payload: II
          }
        })))
      }), []) : (eI || []).map((function(II) {
        var LI = II.item,
          eI = LI.type.defaultProps,
          AI = void 0 !== eI ? fI(fI({}, eI), LI.props) : {},
          aI = AI.dataKey,
          KI = AI.name,
          SI = AI.legendType;
        return {
          inactive: AI.hide,
          dataKey: aI,
          type: TI.iconType || SI || "square",
          color: (0, XI.L)(LI),
          value: KI || aI,
          payload: AI
        }
      })), fI(fI(fI({}, TI), AI.e.getWithHeight(GI, KI)), {}, {
        payload: uI,
        item: GI
      })
    }
  },
  8827: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI
    });
    var AI = eI(8833),
      XI = eI.n(AI),
      aI = eI(8156),
      KI = eI.n(aI);

    function SI(II, LI, eI) {
      return !0 === LI ? XI()(II, eI) : KI()(LI) ? XI()(II, LI) : II
    }
  },
  8326: (II, LI, eI) => {
    eI.d(LI, {
      c: () => uI,
      f: () => GI,
      i: () => SI,
      m: () => yI,
      q: () => TI
    });
    var AI = eI(73),
      XI = eI(7987),
      aI = eI.n(XI);

    function KI(II) {
      return KI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, KI(II)
    }
    var SI = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "iy", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      fI = ["points", "pathLength"],
      GI = {
        svg: ["viewBox", "children"],
        polygon: fI,
        polyline: fI
      },
      uI = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      yI = function(II, LI) {
        if (!II || "function" === typeof II || "boolean" === typeof II) return null;
        var eI = II;
        if ((0, AI.isValidElement)(II) && (eI = II.props), !aI()(eI)) return null;
        var XI = {};
        return Object.keys(eI).forEach((function(II) {
          uI.includes(II) && (XI[II] = LI || function(LI) {
            return eI[II](eI, LI)
          })
        })), XI
      },
      TI = function(II, LI, eI) {
        if (!aI()(II) || "object" !== KI(II)) return null;
        var AI = null;
        return Object.keys(II).forEach((function(XI) {
          var aI = II[XI];
          uI.includes(XI) && "function" === typeof aI && (AI || (AI = {}), AI[XI] = function(II, LI, eI) {
            return function(AI) {
              return II(LI, eI, AI), null
            }
          }(aI, LI, eI))
        })), AI
      }
  },
  8314: (II, LI) => {
    var eI, AI = Symbol.for("react.element"),
      XI = Symbol.for("react.portal"),
      aI = Symbol.for("react.fragment"),
      KI = Symbol.for("react.strict_mode"),
      SI = Symbol.for("react.profiler"),
      fI = Symbol.for("react.provider"),
      GI = Symbol.for("react.context"),
      uI = Symbol.for("react.server_context"),
      yI = Symbol.for("react.forward_ref"),
      TI = Symbol.for("react.suspense"),
      HI = Symbol.for("react.suspense_list"),
      vI = Symbol.for("react.memo"),
      cI = Symbol.for("react.lazy"),
      JI = Symbol.for("react.offscreen");

    function BI(II) {
      if ("object" === typeof II && null !== II) {
        var LI = II.$$typeof;
        switch (LI) {
          case AI:
            switch (II = II.type) {
              case aI:
              case SI:
              case KI:
              case TI:
              case HI:
                return II;
              default:
                switch (II = II && II.$$typeof) {
                  case uI:
                  case GI:
                  case yI:
                  case cI:
                  case vI:
                  case fI:
                    return II;
                  default:
                    return LI
                }
            }
          case XI:
            return LI
        }
      }
    }
    eI = Symbol.for("react.module.reference"), LI.isFragment = function(II) {
      return BI(II) === aI
    }
  },
  8305: (II, LI, eI) => {
    II.exports = eI(8314)
  },
  7970: (II, LI, eI) => {
    function AI(II) {
      var LI, eI, XI = "";
      if ("string" == typeof II || "number" == typeof II) XI += II;
      else if ("object" == typeof II)
        if (Array.isArray(II)) {
          var aI = II.length;
          for (LI = 0; LI < aI; LI++) II[LI] && (eI = AI(II[LI])) && (XI && (XI += " "), XI += eI)
        } else
          for (eI in II) II[eI] && (XI && (XI += " "), XI += eI);
      return XI
    }
    eI.d(LI, {
      c: () => XI
    });
    const XI = function() {
      for (var II, LI, eI = 0, XI = "", aI = arguments.length; eI < aI; eI++)(II = arguments[eI]) && (LI = AI(II)) && (XI && (XI += " "), XI += LI);
      return XI
    }
  },
  8975: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI,
      f: () => SI
    });
    var AI = eI(8981),
      XI = eI(8987);

    function aI() {
      var II, LI, eI = (0, XI.b)().unknown(void 0),
        KI = eI.domain,
        SI = eI.range,
        fI = 0,
        GI = 1,
        uI = !1,
        yI = 0,
        TI = 0,
        HI = .5;

      function vI() {
        var eI = KI().length,
          AI = GI < fI,
          XI = AI ? GI : fI,
          aI = AI ? fI : GI;
        II = (aI - XI) / Math.max(1, eI - yI + 2 * TI), uI && (II = Math.floor(II)), XI += (aI - XI - II * (eI - yI)) * HI, LI = II * (1 - yI), uI && (XI = Math.round(XI), LI = Math.round(LI));
        var vI = function(II, LI, eI) {
          II = +II, LI = +LI, eI = (XI = arguments.length) < 2 ? (LI = II, II = 0, 1) : XI < 3 ? 1 : +eI;
          for (var AI = -1, XI = 0 | Math.max(0, Math.ceil((LI - II) / eI)), aI = new Array(XI); ++AI < XI;) aI[AI] = II + AI * eI;
          return aI
        }(eI).map((function(LI) {
          return XI + II * LI
        }));
        return SI(AI ? vI.reverse() : vI)
      }
      return delete eI.unknown, eI.domain = function(II) {
        return arguments.length ? (KI(II), vI()) : KI()
      }, eI.range = function(II) {
        return arguments.length ? ([fI, GI] = II, fI = +fI, GI = +GI, vI()) : [fI, GI]
      }, eI.rangeRound = function(II) {
        return [fI, GI] = II, fI = +fI, GI = +GI, uI = !0, vI()
      }, eI.bandwidth = function() {
        return LI
      }, eI.step = function() {
        return II
      }, eI.round = function(II) {
        return arguments.length ? (uI = !!II, vI()) : uI
      }, eI.padding = function(II) {
        return arguments.length ? (yI = Math.min(1, TI = +II), vI()) : yI
      }, eI.paddingInner = function(II) {
        return arguments.length ? (yI = Math.min(1, II), vI()) : yI
      }, eI.paddingOuter = function(II) {
        return arguments.length ? (TI = +II, vI()) : TI
      }, eI.align = function(II) {
        return arguments.length ? (HI = Math.max(0, Math.min(1, II)), vI()) : HI
      }, eI.copy = function() {
        return aI(KI(), [fI, GI]).round(uI).paddingInner(yI).paddingOuter(TI).align(HI)
      }, AI.f.apply(vI(), arguments)
    }

    function KI(II) {
      var LI = II.copy;
      return II.padding = II.paddingOuter, delete II.paddingInner, delete II.paddingOuter, II.copy = function() {
        return KI(LI())
      }, II
    }

    function SI() {
      return KI(aI.apply(null, arguments).paddingInner(1))
    }
  },
  8981: (II, LI, eI) => {
    function AI(II, LI) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(II);
          break;
        default:
          this.range(LI).domain(II)
      }
      return this
    }

    function XI(II, LI) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof II ? this.interpolator(II) : this.range(II);
          break;
        default:
          this.domain(II), "function" === typeof LI ? this.interpolator(LI) : this.range(LI)
      }
      return this
    }
    eI.d(LI, {
      b: () => XI,
      f: () => AI
    })
  },
  8987: (II, LI, eI) => {
    eI.d(LI, {
      b: () => uI,
      d: () => GI
    });
    class AI extends Map {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SI;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: LI
            }
          }), null != II)
          for (const [eI, AI] of II) this.set(eI, AI)
      }
      get(II) {
        return super.get(XI(this, II))
      }
      has(II) {
        return super.has(XI(this, II))
      }
      set(II, LI) {
        return super.set(aI(this, II), LI)
      }
      delete(II) {
        return super.delete(KI(this, II))
      }
    }
    Set;

    function XI(II, LI) {
      let {
        _intern: eI,
        _key: AI
      } = II;
      const XI = AI(LI);
      return eI.has(XI) ? eI.get(XI) : LI
    }

    function aI(II, LI) {
      let {
        _intern: eI,
        _key: AI
      } = II;
      const XI = AI(LI);
      return eI.has(XI) ? eI.get(XI) : (eI.set(XI, LI), LI)
    }

    function KI(II, LI) {
      let {
        _intern: eI,
        _key: AI
      } = II;
      const XI = AI(LI);
      return eI.has(XI) && (LI = eI.get(XI), eI.delete(XI)), LI
    }

    function SI(II) {
      return null !== II && "object" === typeof II ? II.valueOf() : II
    }
    var fI = eI(8981);
    const GI = Symbol("implicit");

    function uI() {
      var II = new AI,
        LI = [],
        eI = [],
        XI = GI;

      function aI(AI) {
        let aI = II.get(AI);
        if (void 0 === aI) {
          if (XI !== GI) return XI;
          II.set(AI, aI = LI.push(AI) - 1)
        }
        return eI[aI % eI.length]
      }
      return aI.domain = function(eI) {
        if (!arguments.length) return LI.slice();
        LI = [], II = new AI;
        for (const AI of eI) II.has(AI) || II.set(AI, LI.push(AI) - 1);
        return aI
      }, aI.range = function(II) {
        return arguments.length ? (eI = Array.from(II), aI) : eI.slice()
      }, aI.unknown = function(II) {
        return arguments.length ? (XI = II, aI) : XI
      }, aI.copy = function() {
        return uI(LI, eI).unknown(XI)
      }, fI.f.apply(aI, arguments), aI
    }
  },
  9068: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI
    });
    Array.prototype.slice;

    function AI(II) {
      return "object" === typeof II && "length" in II ? II : Array.from(II)
    }
  },
  8934: (II, LI, eI) => {
    function AI(II) {
      return function() {
        return II
      }
    }
    eI.d(LI, {
      c: () => AI
    })
  },
  8943: (II, LI, eI) => {
    eI.d(LI, {
      b: () => GI
    });
    const AI = Math.PI,
      XI = 2 * AI,
      aI = 1e-6,
      KI = XI - aI;

    function SI(II) {
      this._ += II[0];
      for (let LI = 1, eI = II.length; LI < eI; ++LI) this._ += arguments[LI] + II[LI]
    }
    class fI {
      constructor(II) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == II ? SI : function(II) {
          let LI = Math.floor(II);
          if (!(LI >= 0)) throw new Error(`invalid digits: ${II}`);
          if (LI > 15) return SI;
          const eI = 10 ** LI;
          return function(II) {
            this._ += II[0];
            for (let LI = 1, AI = II.length; LI < AI; ++LI) this._ += Math.round(arguments[LI] * eI) / eI + II[LI]
          }
        }(II)
      }
      moveTo(II, LI) {
        this._append`M${this._x0=this._x1=+II},${this._y0=this._y1=+LI}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(II, LI) {
        this._append`L${this._x1=+II},${this._y1=+LI}`
      }
      quadraticCurveTo(II, LI, eI, AI) {
        this._append`Q${+II},${+LI},${this._x1=+eI},${this._y1=+AI}`
      }
      bezierCurveTo(II, LI, eI, AI, XI, aI) {
        this._append`C${+II},${+LI},${+eI},${+AI},${this._x1=+XI},${this._y1=+aI}`
      }
      arcTo(II, LI, eI, XI, KI) {
        if (II = +II, LI = +LI, eI = +eI, XI = +XI, (KI = +KI) < 0) throw new Error(`negative radius: ${KI}`);
        let SI = this._x1,
          fI = this._y1,
          GI = eI - II,
          uI = XI - LI,
          yI = SI - II,
          TI = fI - LI,
          HI = yI * yI + TI * TI;
        if (null === this._x1) this._append`M${this._x1=II},${this._y1=LI}`;
        else if (HI > aI)
          if (Math.abs(TI * GI - uI * yI) > aI && KI) {
            let vI = eI - SI,
              cI = XI - fI,
              JI = GI * GI + uI * uI,
              BI = vI * vI + cI * cI,
              hI = Math.sqrt(JI),
              pI = Math.sqrt(HI),
              zI = KI * Math.tan((AI - Math.acos((JI + HI - BI) / (2 * hI * pI))) / 2),
              dI = zI / pI,
              CI = zI / hI;
            Math.abs(dI - 1) > aI && this._append`L${II+dI*yI},${LI+dI*TI}`, this._append`A${KI},${KI},0,0,${+(TI*vI>yI*cI)},${this._x1=II+CI*GI},${this._y1=LI+CI*uI}`
          } else this._append`L${this._x1=II},${this._y1=LI}`;
        else;
      }
      arc(II, LI, eI, SI, fI, GI) {
        if (II = +II, LI = +LI, GI = !!GI, (eI = +eI) < 0) throw new Error(`negative radius: ${eI}`);
        let uI = eI * Math.cos(SI),
          yI = eI * Math.sin(SI),
          TI = II + uI,
          HI = LI + yI,
          vI = 1 ^ GI,
          cI = GI ? SI - fI : fI - SI;
        null === this._x1 ? this._append`M${TI},${HI}` : (Math.abs(this._x1 - TI) > aI || Math.abs(this._y1 - HI) > aI) && this._append`L${TI},${HI}`, eI && (cI < 0 && (cI = cI % XI + XI), cI > KI ? this._append`A${eI},${eI},0,1,${vI},${II-uI},${LI-yI}A${eI},${eI},0,1,${vI},${this._x1=TI},${this._y1=HI}` : cI > aI && this._append`A${eI},${eI},0,${+(cI>=AI)},${vI},${this._x1=II+eI*Math.cos(fI)},${this._y1=LI+eI*Math.sin(fI)}`)
      }
      rect(II, LI, eI, AI) {
        this._append`M${this._x0=this._x1=+II},${this._y0=this._y1=+LI}h${eI=+eI}v${+AI}h${-eI}Z`
      }
      toString() {
        return this._
      }
    }

    function GI(II) {
      let LI = 3;
      return II.digits = function(eI) {
        if (!arguments.length) return LI;
        if (null == eI) LI = null;
        else {
          const II = Math.floor(eI);
          if (!(II >= 0)) throw new RangeError(`invalid digits: ${eI}`);
          LI = II
        }
        return II
      }, () => new fI(LI)
    }
    fI.prototype
  },
  8797: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI
    });
    var AI = !0,
      XI = "Invariant failed";

    function aI(II, LI) {
      if (!II) {
        if (AI) throw new Error(XI);
        var eI = "function" === typeof LI ? LI() : LI,
          aI = eI ? "".concat(XI, ": ").concat(eI) : XI;
        throw new Error(aI)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);