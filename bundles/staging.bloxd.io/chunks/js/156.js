/*! For license information please see damc28.156.b4eea5d8.chunk.js.LICENSE.txt */
export const id = 156;
export const ids = [156];
export const modules = {
  9899: function(ww, dw, xw) {
    var sw;
    ! function() {
      var Kw, ow = 1e9,
        vw = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        Ow = !0,
        Ww = "[DecimalError] ",
        Sw = Ww + "Invalid argument: ",
        Cw = Ww + "Exponent out of range: ",
        Hw = Math.floor,
        bw = Math.pow,
        mw = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        Dw = 1e7,
        Yw = 9007199254740991,
        tw = Hw(1286742750677284.5),
        Mw = {};

      function nw(ww, dw) {
        var xw, sw, Kw, ow, vw, Ww, Sw, Cw, Hw = ww.constructor,
          bw = Hw.precision;
        if (!ww.s || !dw.s) return dw.s || (dw = new Hw(ww)), Ow ? Tw(dw, bw) : dw;
        if (Sw = ww.d, Cw = dw.d, vw = ww.e, Kw = dw.e, Sw = Sw.slice(), ow = vw - Kw) {
          for (ow < 0 ? (sw = Sw, ow = -ow, Ww = Cw.length) : (sw = Cw, Kw = vw, Ww = Sw.length), ow > (Ww = (vw = Math.ceil(bw / 7)) > Ww ? vw + 1 : Ww + 1) && (ow = Ww, sw.length = 1), sw.reverse(); ow--;) sw.push(0);
          sw.reverse()
        }
        for ((Ww = Sw.length) - (ow = Cw.length) < 0 && (ow = Ww, sw = Cw, Cw = Sw, Sw = sw), xw = 0; ow;) xw = (Sw[--ow] = Sw[ow] + Cw[ow] + xw) / Dw | 0, Sw[ow] %= Dw;
        for (xw && (Sw.unshift(xw), ++Kw), Ww = Sw.length; 0 == Sw[--Ww];) Sw.pop();
        return dw.d = Sw, dw.e = Kw, Ow ? Tw(dw, bw) : dw
      }

      function Vw(ww, dw, xw) {
        if (ww !== ~~ww || ww < dw || ww > xw) throw Error(Sw + ww)
      }

      function Iw(ww) {
        var dw, xw, sw, Kw = ww.length - 1,
          ow = "",
          vw = ww[0];
        if (Kw > 0) {
          for (ow += vw, dw = 1; dw < Kw; dw++)(xw = 7 - (sw = ww[dw] + "").length) && (ow += fw(xw)), ow += sw;
          (xw = 7 - (sw = (vw = ww[dw]) + "").length) && (ow += fw(xw))
        } else if (0 === vw) return "0";
        for (; vw % 10 === 0;) vw /= 10;
        return ow + vw
      }
      Mw.absoluteValue = Mw.abs = function() {
        var ww = new this.constructor(this);
        return ww.s && (ww.s = 1), ww
      }, Mw.comparedTo = Mw.cmp = function(ww) {
        var dw, xw, sw, Kw, ow = this;
        if (ww = new ow.constructor(ww), ow.s !== ww.s) return ow.s || -ww.s;
        if (ow.e !== ww.e) return ow.e > ww.e ^ ow.s < 0 ? 1 : -1;
        for (dw = 0, xw = (sw = ow.d.length) < (Kw = ww.d.length) ? sw : Kw; dw < xw; ++dw)
          if (ow.d[dw] !== ww.d[dw]) return ow.d[dw] > ww.d[dw] ^ ow.s < 0 ? 1 : -1;
        return sw === Kw ? 0 : sw > Kw ^ ow.s < 0 ? 1 : -1
      }, Mw.decimalPlaces = Mw.dp = function() {
        var ww = this,
          dw = ww.d.length - 1,
          xw = 7 * (dw - ww.e);
        if (dw = ww.d[dw])
          for (; dw % 10 == 0; dw /= 10) xw--;
        return xw < 0 ? 0 : xw
      }, Mw.dividedBy = Mw.div = function(ww) {
        return Nw(this, new this.constructor(ww))
      }, Mw.dividedToIntegerBy = Mw.idiv = function(ww) {
        var dw = this.constructor;
        return Tw(Nw(this, new dw(ww), 0, 1), dw.precision)
      }, Mw.equals = Mw.eq = function(ww) {
        return !this.cmp(ww)
      }, Mw.exponent = function() {
        return yw(this)
      }, Mw.greaterThan = Mw.gt = function(ww) {
        return this.cmp(ww) > 0
      }, Mw.greaterThanOrEqualTo = Mw.gte = function(ww) {
        return this.cmp(ww) >= 0
      }, Mw.isInteger = Mw.isint = function() {
        return this.e > this.d.length - 2
      }, Mw.isNegative = Mw.isneg = function() {
        return this.s < 0
      }, Mw.isPositive = Mw.ispos = function() {
        return this.s > 0
      }, Mw.isZero = function() {
        return 0 === this.s
      }, Mw.lessThan = Mw.lt = function(ww) {
        return this.cmp(ww) < 0
      }, Mw.lessThanOrEqualTo = Mw.lte = function(ww) {
        return this.cmp(ww) < 1
      }, Mw.logarithm = Mw.log = function(ww) {
        var dw, xw = this,
          sw = xw.constructor,
          ow = sw.precision,
          vw = ow + 5;
        if (void 0 === ww) ww = new sw(10);
        else if ((ww = new sw(ww)).s < 1 || ww.eq(Kw)) throw Error(Ww + "NaN");
        if (xw.s < 1) throw Error(Ww + (xw.s ? "NaN" : "-Infinity"));
        return xw.eq(Kw) ? new sw(0) : (Ow = !1, dw = Nw(Jw(xw, vw), Jw(ww, vw), vw), Ow = !0, Tw(dw, ow))
      }, Mw.minus = Mw.sub = function(ww) {
        var dw = this;
        return ww = new dw.constructor(ww), dw.s == ww.s ? Uw(dw, ww) : nw(dw, (ww.s = -ww.s, ww))
      }, Mw.modulo = Mw.mod = function(ww) {
        var dw, xw = this,
          sw = xw.constructor,
          Kw = sw.precision;
        if (!(ww = new sw(ww)).s) throw Error(Ww + "NaN");
        return xw.s ? (Ow = !1, dw = Nw(xw, ww, 0, 1).times(ww), Ow = !0, xw.minus(dw)) : Tw(new sw(xw), Kw)
      }, Mw.naturalExponential = Mw.exp = function() {
        return Pw(this)
      }, Mw.naturalLogarithm = Mw.ln = function() {
        return Jw(this)
      }, Mw.negated = Mw.neg = function() {
        var ww = new this.constructor(this);
        return ww.s = -ww.s || 0, ww
      }, Mw.plus = Mw.add = function(ww) {
        var dw = this;
        return ww = new dw.constructor(ww), dw.s == ww.s ? nw(dw, ww) : Uw(dw, (ww.s = -ww.s, ww))
      }, Mw.precision = Mw.sd = function(ww) {
        var dw, xw, sw, Kw = this;
        if (void 0 !== ww && ww !== !!ww && 1 !== ww && 0 !== ww) throw Error(Sw + ww);
        if (dw = yw(Kw) + 1, xw = 7 * (sw = Kw.d.length - 1) + 1, sw = Kw.d[sw]) {
          for (; sw % 10 == 0; sw /= 10) xw--;
          for (sw = Kw.d[0]; sw >= 10; sw /= 10) xw++
        }
        return ww && dw > xw ? dw : xw
      }, Mw.squareRoot = Mw.sqrt = function() {
        var ww, dw, xw, sw, Kw, ow, vw, Sw = this,
          Cw = Sw.constructor;
        if (Sw.s < 1) {
          if (!Sw.s) return new Cw(0);
          throw Error(Ww + "NaN")
        }
        for (ww = yw(Sw), Ow = !1, 0 == (Kw = Math.sqrt(+Sw)) || Kw == 1 / 0 ? (((dw = Iw(Sw.d)).length + ww) % 2 == 0 && (dw += "0"), Kw = Math.sqrt(dw), ww = Hw((ww + 1) / 2) - (ww < 0 || ww % 2), sw = new Cw(dw = Kw == 1 / 0 ? "1e" + ww : (dw = Kw.toExponential()).slice(0, dw.indexOf("e") + 1) + ww)) : sw = new Cw(Kw.toString()), Kw = vw = (xw = Cw.precision) + 3;;)
          if (sw = (ow = sw).plus(Nw(Sw, ow, vw + 2)).times(.5), Iw(ow.d).slice(0, vw) === (dw = Iw(sw.d)).slice(0, vw)) {
            if (dw = dw.slice(vw - 3, vw + 1), Kw == vw && "4999" == dw) {
              if (Tw(ow, xw + 1, 0), ow.times(ow).eq(Sw)) {
                sw = ow;
                break
              }
            } else if ("9999" != dw) break;
            vw += 4
          } return Ow = !0, Tw(sw, xw)
      }, Mw.times = Mw.mul = function(ww) {
        var dw, xw, sw, Kw, ow, vw, Ww, Sw, Cw, Hw = this,
          bw = Hw.constructor,
          mw = Hw.d,
          Yw = (ww = new bw(ww)).d;
        if (!Hw.s || !ww.s) return new bw(0);
        for (ww.s *= Hw.s, xw = Hw.e + ww.e, (Sw = mw.length) < (Cw = Yw.length) && (ow = mw, mw = Yw, Yw = ow, vw = Sw, Sw = Cw, Cw = vw), ow = [], sw = vw = Sw + Cw; sw--;) ow.push(0);
        for (sw = Cw; --sw >= 0;) {
          for (dw = 0, Kw = Sw + sw; Kw > sw;) Ww = ow[Kw] + Yw[sw] * mw[Kw - sw - 1] + dw, ow[Kw--] = Ww % Dw | 0, dw = Ww / Dw | 0;
          ow[Kw] = (ow[Kw] + dw) % Dw | 0
        }
        for (; !ow[--vw];) ow.pop();
        return dw ? ++xw : ow.shift(), ww.d = ow, ww.e = xw, Ow ? Tw(ww, bw.precision) : ww
      }, Mw.toDecimalPlaces = Mw.todp = function(ww, dw) {
        var xw = this,
          sw = xw.constructor;
        return xw = new sw(xw), void 0 === ww ? xw : (Vw(ww, 0, ow), void 0 === dw ? dw = sw.rounding : Vw(dw, 0, 8), Tw(xw, ww + yw(xw) + 1, dw))
      }, Mw.toExponential = function(ww, dw) {
        var xw, sw = this,
          Kw = sw.constructor;
        return void 0 === ww ? xw = iw(sw, !0) : (Vw(ww, 0, ow), void 0 === dw ? dw = Kw.rounding : Vw(dw, 0, 8), xw = iw(sw = Tw(new Kw(sw), ww + 1, dw), !0, ww + 1)), xw
      }, Mw.toFixed = function(ww, dw) {
        var xw, sw, Kw = this,
          vw = Kw.constructor;
        return void 0 === ww ? iw(Kw) : (Vw(ww, 0, ow), void 0 === dw ? dw = vw.rounding : Vw(dw, 0, 8), xw = iw((sw = Tw(new vw(Kw), ww + yw(Kw) + 1, dw)).abs(), !1, ww + yw(sw) + 1), Kw.isneg() && !Kw.isZero() ? "-" + xw : xw)
      }, Mw.toInteger = Mw.toint = function() {
        var ww = this,
          dw = ww.constructor;
        return Tw(new dw(ww), yw(ww) + 1, dw.rounding)
      }, Mw.toNumber = function() {
        return +this
      }, Mw.toPower = Mw.pow = function(ww) {
        var dw, xw, sw, ow, vw, Sw, Cw = this,
          bw = Cw.constructor,
          mw = +(ww = new bw(ww));
        if (!ww.s) return new bw(Kw);
        if (!(Cw = new bw(Cw)).s) {
          if (ww.s < 1) throw Error(Ww + "Infinity");
          return Cw
        }
        if (Cw.eq(Kw)) return Cw;
        if (sw = bw.precision, ww.eq(Kw)) return Tw(Cw, sw);
        if (Sw = (dw = ww.e) >= (xw = ww.d.length - 1), vw = Cw.s, Sw) {
          if ((xw = mw < 0 ? -mw : mw) <= Yw) {
            for (ow = new bw(Kw), dw = Math.ceil(sw / 7 + 4), Ow = !1; xw % 2 && aw((ow = ow.times(Cw)).d, dw), 0 !== (xw = Hw(xw / 2));) aw((Cw = Cw.times(Cw)).d, dw);
            return Ow = !0, ww.s < 0 ? new bw(Kw).div(ow) : Tw(ow, sw)
          }
        } else if (vw < 0) throw Error(Ww + "NaN");
        return vw = vw < 0 && 1 & ww.d[Math.max(dw, xw)] ? -1 : 1, Cw.s = 1, Ow = !1, ow = ww.times(Jw(Cw, sw + 12)), Ow = !0, (ow = Pw(ow)).s = vw, ow
      }, Mw.toPrecision = function(ww, dw) {
        var xw, sw, Kw = this,
          vw = Kw.constructor;
        return void 0 === ww ? sw = iw(Kw, (xw = yw(Kw)) <= vw.toExpNeg || xw >= vw.toExpPos) : (Vw(ww, 1, ow), void 0 === dw ? dw = vw.rounding : Vw(dw, 0, 8), sw = iw(Kw = Tw(new vw(Kw), ww, dw), ww <= (xw = yw(Kw)) || xw <= vw.toExpNeg, ww)), sw
      }, Mw.toSignificantDigits = Mw.tosd = function(ww, dw) {
        var xw = this.constructor;
        return void 0 === ww ? (ww = xw.precision, dw = xw.rounding) : (Vw(ww, 1, ow), void 0 === dw ? dw = xw.rounding : Vw(dw, 0, 8)), Tw(new xw(this), ww, dw)
      }, Mw.toString = Mw.valueOf = Mw.val = Mw.toJSON = function() {
        var ww = this,
          dw = yw(ww),
          xw = ww.constructor;
        return iw(ww, dw <= xw.toExpNeg || dw >= xw.toExpPos)
      };
      var Nw = function() {
        function ww(ww, dw) {
          var xw, sw = 0,
            Kw = ww.length;
          for (ww = ww.slice(); Kw--;) xw = ww[Kw] * dw + sw, ww[Kw] = xw % Dw | 0, sw = xw / Dw | 0;
          return sw && ww.unshift(sw), ww
        }

        function dw(ww, dw, xw, sw) {
          var Kw, ow;
          if (xw != sw) ow = xw > sw ? 1 : -1;
          else
            for (Kw = ow = 0; Kw < xw; Kw++)
              if (ww[Kw] != dw[Kw]) {
                ow = ww[Kw] > dw[Kw] ? 1 : -1;
                break
              } return ow
        }

        function xw(ww, dw, xw) {
          for (var sw = 0; xw--;) ww[xw] -= sw, sw = ww[xw] < dw[xw] ? 1 : 0, ww[xw] = sw * Dw + ww[xw] - dw[xw];
          for (; !ww[0] && ww.length > 1;) ww.shift()
        }
        return function(sw, Kw, ow, vw) {
          var Ow, Sw, Cw, Hw, bw, mw, Yw, tw, Mw, nw, Vw, Iw, Nw, Pw, Ew, fw, Jw, pw, Uw = sw.constructor,
            iw = sw.s == Kw.s ? 1 : -1,
            aw = sw.d,
            Aw = Kw.d;
          if (!sw.s) return new Uw(sw);
          if (!Kw.s) throw Error(Ww + "Division by zero");
          for (Sw = sw.e - Kw.e, Jw = Aw.length, Ew = aw.length, tw = (Yw = new Uw(iw)).d = [], Cw = 0; Aw[Cw] == (aw[Cw] || 0);) ++Cw;
          if (Aw[Cw] > (aw[Cw] || 0) && --Sw, (Iw = null == ow ? ow = Uw.precision : vw ? ow + (yw(sw) - yw(Kw)) + 1 : ow) < 0) return new Uw(0);
          if (Iw = Iw / 7 + 2 | 0, Cw = 0, 1 == Jw)
            for (Hw = 0, Aw = Aw[0], Iw++;
              (Cw < Ew || Hw) && Iw--; Cw++) Nw = Hw * Dw + (aw[Cw] || 0), tw[Cw] = Nw / Aw | 0, Hw = Nw % Aw | 0;
          else {
            for ((Hw = Dw / (Aw[0] + 1) | 0) > 1 && (Aw = ww(Aw, Hw), aw = ww(aw, Hw), Jw = Aw.length, Ew = aw.length), Pw = Jw, nw = (Mw = aw.slice(0, Jw)).length; nw < Jw;) Mw[nw++] = 0;
            (pw = Aw.slice()).unshift(0), fw = Aw[0], Aw[1] >= Dw / 2 && ++fw;
            do {
              Hw = 0, (Ow = dw(Aw, Mw, Jw, nw)) < 0 ? (Vw = Mw[0], Jw != nw && (Vw = Vw * Dw + (Mw[1] || 0)), (Hw = Vw / fw | 0) > 1 ? (Hw >= Dw && (Hw = Dw - 1), 1 == (Ow = dw(bw = ww(Aw, Hw), Mw, mw = bw.length, nw = Mw.length)) && (Hw--, xw(bw, Jw < mw ? pw : Aw, mw))) : (0 == Hw && (Ow = Hw = 1), bw = Aw.slice()), (mw = bw.length) < nw && bw.unshift(0), xw(Mw, bw, nw), -1 == Ow && (Ow = dw(Aw, Mw, Jw, nw = Mw.length)) < 1 && (Hw++, xw(Mw, Jw < nw ? pw : Aw, nw)), nw = Mw.length) : 0 === Ow && (Hw++, Mw = [0]), tw[Cw++] = Hw, Ow && Mw[0] ? Mw[nw++] = aw[Pw] || 0 : (Mw = [aw[Pw]], nw = 1)
            } while ((Pw++ < Ew || void 0 !== Mw[0]) && Iw--)
          }
          return tw[0] || tw.shift(), Yw.e = Sw, Tw(Yw, vw ? ow + yw(Yw) + 1 : ow)
        }
      }();

      function Pw(ww, dw) {
        var xw, sw, ow, vw, Ww, Sw = 0,
          Hw = 0,
          mw = ww.constructor,
          Dw = mw.precision;
        if (yw(ww) > 16) throw Error(Cw + yw(ww));
        if (!ww.s) return new mw(Kw);
        for (null == dw ? (Ow = !1, Ww = Dw) : Ww = dw, vw = new mw(.03125); ww.abs().gte(.1);) ww = ww.times(vw), Hw += 5;
        for (Ww += Math.log(bw(2, Hw)) / Math.LN10 * 2 + 5 | 0, xw = sw = ow = new mw(Kw), mw.precision = Ww;;) {
          if (sw = Tw(sw.times(ww), Ww), xw = xw.times(++Sw), Iw((vw = ow.plus(Nw(sw, xw, Ww))).d).slice(0, Ww) === Iw(ow.d).slice(0, Ww)) {
            for (; Hw--;) ow = Tw(ow.times(ow), Ww);
            return mw.precision = Dw, null == dw ? (Ow = !0, Tw(ow, Dw)) : ow
          }
          ow = vw
        }
      }

      function yw(ww) {
        for (var dw = 7 * ww.e, xw = ww.d[0]; xw >= 10; xw /= 10) dw++;
        return dw
      }

      function Ew(ww, dw, xw) {
        if (dw > ww.LN10.sd()) throw Ow = !0, xw && (ww.precision = xw), Error(Ww + "LN10 precision limit exceeded");
        return Tw(new ww(ww.LN10), dw)
      }

      function fw(ww) {
        for (var dw = ""; ww--;) dw += "0";
        return dw
      }

      function Jw(ww, dw) {
        var xw, sw, ow, vw, Sw, Cw, Hw, bw, mw, Dw = 1,
          Yw = ww,
          tw = Yw.d,
          Mw = Yw.constructor,
          nw = Mw.precision;
        if (Yw.s < 1) throw Error(Ww + (Yw.s ? "NaN" : "-Infinity"));
        if (Yw.eq(Kw)) return new Mw(0);
        if (null == dw ? (Ow = !1, bw = nw) : bw = dw, Yw.eq(10)) return null == dw && (Ow = !0), Ew(Mw, bw);
        if (bw += 10, Mw.precision = bw, sw = (xw = Iw(tw)).charAt(0), vw = yw(Yw), !(Math.abs(vw) < 15e14)) return Hw = Ew(Mw, bw + 2, nw).times(vw + ""), Yw = Jw(new Mw(sw + "." + xw.slice(1)), bw - 10).plus(Hw), Mw.precision = nw, null == dw ? (Ow = !0, Tw(Yw, nw)) : Yw;
        for (; sw < 7 && 1 != sw || 1 == sw && xw.charAt(1) > 3;) sw = (xw = Iw((Yw = Yw.times(ww)).d)).charAt(0), Dw++;
        for (vw = yw(Yw), sw > 1 ? (Yw = new Mw("0." + xw), vw++) : Yw = new Mw(sw + "." + xw.slice(1)), Cw = Sw = Yw = Nw(Yw.minus(Kw), Yw.plus(Kw), bw), mw = Tw(Yw.times(Yw), bw), ow = 3;;) {
          if (Sw = Tw(Sw.times(mw), bw), Iw((Hw = Cw.plus(Nw(Sw, new Mw(ow), bw))).d).slice(0, bw) === Iw(Cw.d).slice(0, bw)) return Cw = Cw.times(2), 0 !== vw && (Cw = Cw.plus(Ew(Mw, bw + 2, nw).times(vw + ""))), Cw = Nw(Cw, new Mw(Dw), bw), Mw.precision = nw, null == dw ? (Ow = !0, Tw(Cw, nw)) : Cw;
          Cw = Hw, ow += 2
        }
      }

      function pw(ww, dw) {
        var xw, sw, Kw;
        for ((xw = dw.indexOf(".")) > -1 && (dw = dw.replace(".", "")), (sw = dw.search(/e/i)) > 0 ? (xw < 0 && (xw = sw), xw += +dw.slice(sw + 1), dw = dw.substring(0, sw)) : xw < 0 && (xw = dw.length), sw = 0; 48 === dw.charCodeAt(sw);) ++sw;
        for (Kw = dw.length; 48 === dw.charCodeAt(Kw - 1);) --Kw;
        if (dw = dw.slice(sw, Kw)) {
          if (Kw -= sw, xw = xw - sw - 1, ww.e = Hw(xw / 7), ww.d = [], sw = (xw + 1) % 7, xw < 0 && (sw += 7), sw < Kw) {
            for (sw && ww.d.push(+dw.slice(0, sw)), Kw -= 7; sw < Kw;) ww.d.push(+dw.slice(sw, sw += 7));
            sw = 7 - (dw = dw.slice(sw)).length
          } else sw -= Kw;
          for (; sw--;) dw += "0";
          if (ww.d.push(+dw), Ow && (ww.e > tw || ww.e < -tw)) throw Error(Cw + xw)
        } else ww.s = 0, ww.e = 0, ww.d = [0];
        return ww
      }

      function Tw(ww, dw, xw) {
        var sw, Kw, ow, vw, Ww, Sw, mw, Yw, Mw = ww.d;
        for (vw = 1, ow = Mw[0]; ow >= 10; ow /= 10) vw++;
        if ((sw = dw - vw) < 0) sw += 7, Kw = dw, mw = Mw[Yw = 0];
        else {
          if ((Yw = Math.ceil((sw + 1) / 7)) >= (ow = Mw.length)) return ww;
          for (mw = ow = Mw[Yw], vw = 1; ow >= 10; ow /= 10) vw++;
          Kw = (sw %= 7) - 7 + vw
        }
        if (void 0 !== xw && (Ww = mw / (ow = bw(10, vw - Kw - 1)) % 10 | 0, Sw = dw < 0 || void 0 !== Mw[Yw + 1] || mw % ow, Sw = xw < 4 ? (Ww || Sw) && (0 == xw || xw == (ww.s < 0 ? 3 : 2)) : Ww > 5 || 5 == Ww && (4 == xw || Sw || 6 == xw && (sw > 0 ? Kw > 0 ? mw / bw(10, vw - Kw) : 0 : Mw[Yw - 1]) % 10 & 1 || xw == (ww.s < 0 ? 8 : 7))), dw < 1 || !Mw[0]) return Sw ? (ow = yw(ww), Mw.length = 1, dw = dw - ow - 1, Mw[0] = bw(10, (7 - dw % 7) % 7), ww.e = Hw(-dw / 7) || 0) : (Mw.length = 1, Mw[0] = ww.e = ww.s = 0), ww;
        if (0 == sw ? (Mw.length = Yw, ow = 1, Yw--) : (Mw.length = Yw + 1, ow = bw(10, 7 - sw), Mw[Yw] = Kw > 0 ? (mw / bw(10, vw - Kw) % bw(10, Kw) | 0) * ow : 0), Sw)
          for (;;) {
            if (0 == Yw) {
              (Mw[0] += ow) == Dw && (Mw[0] = 1, ++ww.e);
              break
            }
            if (Mw[Yw] += ow, Mw[Yw] != Dw) break;
            Mw[Yw--] = 0, ow = 1
          }
        for (sw = Mw.length; 0 === Mw[--sw];) Mw.pop();
        if (Ow && (ww.e > tw || ww.e < -tw)) throw Error(Cw + yw(ww));
        return ww
      }

      function Uw(ww, dw) {
        var xw, sw, Kw, ow, vw, Ww, Sw, Cw, Hw, bw, mw = ww.constructor,
          Yw = mw.precision;
        if (!ww.s || !dw.s) return dw.s ? dw.s = -dw.s : dw = new mw(ww), Ow ? Tw(dw, Yw) : dw;
        if (Sw = ww.d, bw = dw.d, sw = dw.e, Cw = ww.e, Sw = Sw.slice(), vw = Cw - sw) {
          for ((Hw = vw < 0) ? (xw = Sw, vw = -vw, Ww = bw.length) : (xw = bw, sw = Cw, Ww = Sw.length), vw > (Kw = Math.max(Math.ceil(Yw / 7), Ww) + 2) && (vw = Kw, xw.length = 1), xw.reverse(), Kw = vw; Kw--;) xw.push(0);
          xw.reverse()
        } else {
          for ((Hw = (Kw = Sw.length) < (Ww = bw.length)) && (Ww = Kw), Kw = 0; Kw < Ww; Kw++)
            if (Sw[Kw] != bw[Kw]) {
              Hw = Sw[Kw] < bw[Kw];
              break
            } vw = 0
        }
        for (Hw && (xw = Sw, Sw = bw, bw = xw, dw.s = -dw.s), Ww = Sw.length, Kw = bw.length - Ww; Kw > 0; --Kw) Sw[Ww++] = 0;
        for (Kw = bw.length; Kw > vw;) {
          if (Sw[--Kw] < bw[Kw]) {
            for (ow = Kw; ow && 0 === Sw[--ow];) Sw[ow] = Dw - 1;
            --Sw[ow], Sw[Kw] += Dw
          }
          Sw[Kw] -= bw[Kw]
        }
        for (; 0 === Sw[--Ww];) Sw.pop();
        for (; 0 === Sw[0]; Sw.shift()) --sw;
        return Sw[0] ? (dw.d = Sw, dw.e = sw, Ow ? Tw(dw, Yw) : dw) : new mw(0)
      }

      function iw(ww, dw, xw) {
        var sw, Kw = yw(ww),
          ow = Iw(ww.d),
          vw = ow.length;
        return dw ? (xw && (sw = xw - vw) > 0 ? ow = ow.charAt(0) + "." + ow.slice(1) + fw(sw) : vw > 1 && (ow = ow.charAt(0) + "." + ow.slice(1)), ow = ow + (Kw < 0 ? "e" : "e+") + Kw) : Kw < 0 ? (ow = "0." + fw(-Kw - 1) + ow, xw && (sw = xw - vw) > 0 && (ow += fw(sw))) : Kw >= vw ? (ow += fw(Kw + 1 - vw), xw && (sw = xw - Kw - 1) > 0 && (ow = ow + "." + fw(sw))) : ((sw = Kw + 1) < vw && (ow = ow.slice(0, sw) + "." + ow.slice(sw)), xw && (sw = xw - vw) > 0 && (Kw + 1 === vw && (ow += "."), ow += fw(sw))), ww.s < 0 ? "-" + ow : ow
      }

      function aw(ww, dw) {
        if (ww.length > dw) return ww.length = dw, !0
      }

      function Aw(ww) {
        if (!ww || "object" !== typeof ww) throw Error(Ww + "Object expected");
        var dw, xw, sw, Kw = ["precision", 1, ow, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (dw = 0; dw < Kw.length; dw += 3)
          if (void 0 !== (sw = ww[xw = Kw[dw]])) {
            if (!(Hw(sw) === sw && sw >= Kw[dw + 1] && sw <= Kw[dw + 2])) throw Error(Sw + xw + ": " + sw);
            this[xw] = sw
          } if (void 0 !== (sw = ww[xw = "LN10"])) {
          if (sw != Math.LN10) throw Error(Sw + xw + ": " + sw);
          this[xw] = new this(sw)
        }
        return this
      }
      vw = function ww(dw) {
        var xw, sw, Kw;

        function ow(ww) {
          var dw = this;
          if (!(dw instanceof ow)) return new ow(ww);
          if (dw.constructor = ow, ww instanceof ow) return dw.s = ww.s, dw.e = ww.e, void(dw.d = (ww = ww.d) ? ww.slice() : ww);
          if ("number" === typeof ww) {
            if (0 * ww !== 0) throw Error(Sw + ww);
            if (ww > 0) dw.s = 1;
            else {
              if (!(ww < 0)) return dw.s = 0, dw.e = 0, void(dw.d = [0]);
              ww = -ww, dw.s = -1
            }
            return ww === ~~ww && ww < 1e7 ? (dw.e = 0, void(dw.d = [ww])) : pw(dw, ww.toString())
          }
          if ("string" !== typeof ww) throw Error(Sw + ww);
          if (45 === ww.charCodeAt(0) ? (ww = ww.slice(1), dw.s = -1) : dw.s = 1, !mw.test(ww)) throw Error(Sw + ww);
          pw(dw, ww)
        }
        if (ow.prototype = Mw, ow.ROUND_UP = 0, ow.ROUND_DOWN = 1, ow.ROUND_CEIL = 2, ow.ROUND_FLOOR = 3, ow.ROUND_HALF_UP = 4, ow.ROUND_HALF_DOWN = 5, ow.ROUND_HALF_EVEN = 6, ow.ROUND_HALF_CEIL = 7, ow.ROUND_HALF_FLOOR = 8, ow.clone = ww, ow.config = ow.set = Aw, void 0 === dw && (dw = {}), dw)
          for (Kw = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], xw = 0; xw < Kw.length;) dw.hasOwnProperty(sw = Kw[xw++]) || (dw[sw] = this[sw]);
        return ow.config(dw), ow
      }(vw), vw.default = vw.Decimal = vw, Kw = new vw(1), void 0 === (sw = function() {
        return vw
      }.call(dw, xw, dw, ww)) || (ww.exports = sw)
    }()
  },
  9494: (ww, dw, xw) => {
    var sw = xw(8972)(xw(8819), "DataView");
    ww.exports = sw
  },
  8960: (ww, dw, xw) => {
    var sw = xw(8963),
      Kw = xw(9003),
      ow = xw(9007),
      vw = xw(9011),
      Ow = xw(9018);

    function Ww(ww) {
      var dw = -1,
        xw = null == ww ? 0 : ww.length;
      for (this.clear(); ++dw < xw;) {
        var sw = ww[dw];
        this.set(sw[0], sw[1])
      }
    }
    Ww.prototype.clear = sw, Ww.prototype.delete = Kw, Ww.prototype.get = ow, Ww.prototype.has = vw, Ww.prototype.set = Ow, ww.exports = Ww
  },
  9026: (ww, dw, xw) => {
    var sw = xw(9030),
      Kw = xw(9034),
      ow = xw(9044),
      vw = xw(9049),
      Ow = xw(9058);

    function Ww(ww) {
      var dw = -1,
        xw = null == ww ? 0 : ww.length;
      for (this.clear(); ++dw < xw;) {
        var sw = ww[dw];
        this.set(sw[0], sw[1])
      }
    }
    Ww.prototype.clear = sw, Ww.prototype.delete = Kw, Ww.prototype.get = ow, Ww.prototype.has = vw, Ww.prototype.set = Ow, ww.exports = Ww
  },
  9060: (ww, dw, xw) => {
    var sw = xw(8972)(xw(8819), "Map");
    ww.exports = sw
  },
  8950: (ww, dw, xw) => {
    var sw = xw(8956),
      Kw = xw(9067),
      ow = xw(9089),
      vw = xw(9098),
      Ow = xw(9105);

    function Ww(ww) {
      var dw = -1,
        xw = null == ww ? 0 : ww.length;
      for (this.clear(); ++dw < xw;) {
        var sw = ww[dw];
        this.set(sw[0], sw[1])
      }
    }
    Ww.prototype.clear = sw, Ww.prototype.delete = Kw, Ww.prototype.get = ow, Ww.prototype.has = vw, Ww.prototype.set = Ow, ww.exports = Ww
  },
  9497: (ww, dw, xw) => {
    var sw = xw(8972)(xw(8819), "Promise");
    ww.exports = sw
  },
  9501: (ww, dw, xw) => {
    var sw = xw(8972)(xw(8819), "Set");
    ww.exports = sw
  },
  9341: (ww, dw, xw) => {
    var sw = xw(8950),
      Kw = xw(9345),
      ow = xw(9349);

    function vw(ww) {
      var dw = -1,
        xw = null == ww ? 0 : ww.length;
      for (this.__data__ = new sw; ++dw < xw;) this.add(ww[dw])
    }
    vw.prototype.add = vw.prototype.push = Kw, vw.prototype.has = ow, ww.exports = vw
  },
  9284: (ww, dw, xw) => {
    var sw = xw(9026),
      Kw = xw(9289),
      ow = xw(9297),
      vw = xw(9300),
      Ow = xw(9309),
      Ww = xw(9318);

    function Sw(ww) {
      var dw = this.__data__ = new sw(ww);
      this.size = dw.size
    }
    Sw.prototype.clear = Kw, Sw.prototype.delete = ow, Sw.prototype.get = vw, Sw.prototype.has = Ow, Sw.prototype.set = Ww, ww.exports = Sw
  },
  8861: (ww, dw, xw) => {
    var sw = xw(8819).Symbol;
    ww.exports = sw
  },
  9370: (ww, dw, xw) => {
    var sw = xw(8819).Uint8Array;
    ww.exports = sw
  },
  9507: (ww, dw, xw) => {
    var sw = xw(8972)(xw(8819), "WeakMap");
    ww.exports = sw
  },
  9623: ww => {
    ww.exports = function(ww, dw, xw) {
      switch (xw.length) {
        case 0:
          return ww.call(dw);
        case 1:
          return ww.call(dw, xw[0]);
        case 2:
          return ww.call(dw, xw[0], xw[1]);
        case 3:
          return ww.call(dw, xw[0], xw[1], xw[2])
      }
      return ww.apply(dw, xw)
    }
  },
  9953: ww => {
    ww.exports = function(ww, dw) {
      for (var xw = -1, sw = null == ww ? 0 : ww.length; ++xw < sw;)
        if (!dw(ww[xw], xw, ww)) return !1;
      return !0
    }
  },
  9408: ww => {
    ww.exports = function(ww, dw) {
      for (var xw = -1, sw = null == ww ? 0 : ww.length, Kw = 0, ow = []; ++xw < sw;) {
        var vw = ww[xw];
        dw(vw, xw, ww) && (ow[Kw++] = vw)
      }
      return ow
    }
  },
  9691: (ww, dw, xw) => {
    var sw = xw(9698);
    ww.exports = function(ww, dw) {
      return !!(null == ww ? 0 : ww.length) && sw(ww, dw, 0) > -1
    }
  },
  9729: ww => {
    ww.exports = function(ww, dw, xw) {
      for (var sw = -1, Kw = null == ww ? 0 : ww.length; ++sw < Kw;)
        if (xw(dw, ww[sw])) return !0;
      return !1
    }
  },
  9424: (ww, dw, xw) => {
    var sw = xw(9429),
      Kw = xw(9260),
      ow = xw(8897),
      vw = xw(9436),
      Ow = xw(9232),
      Ww = xw(9449),
      Sw = Object.prototype.hasOwnProperty;
    ww.exports = function(ww, dw) {
      var xw = ow(ww),
        Cw = !xw && Kw(ww),
        Hw = !xw && !Cw && vw(ww),
        bw = !xw && !Cw && !Hw && Ww(ww),
        mw = xw || Cw || Hw || bw,
        Dw = mw ? sw(ww.length, String) : [],
        Yw = Dw.length;
      for (var tw in ww) !dw && !Sw.call(ww, tw) || mw && ("length" == tw || Hw && ("offset" == tw || "parent" == tw) || bw && ("buffer" == tw || "byteLength" == tw || "byteOffset" == tw) || Ow(tw, Yw)) || Dw.push(tw);
      return Dw
    }
  },
  9119: ww => {
    ww.exports = function(ww, dw) {
      for (var xw = -1, sw = null == ww ? 0 : ww.length, Kw = Array(sw); ++xw < sw;) Kw[xw] = dw(ww[xw], xw, ww);
      return Kw
    }
  },
  9249: ww => {
    ww.exports = function(ww, dw) {
      for (var xw = -1, sw = dw.length, Kw = ww.length; ++xw < sw;) ww[Kw + xw] = dw[xw];
      return ww
    }
  },
  9352: ww => {
    ww.exports = function(ww, dw) {
      for (var xw = -1, sw = null == ww ? 0 : ww.length; ++xw < sw;)
        if (dw(ww[xw], xw, ww)) return !0;
      return !1
    }
  },
  9787: ww => {
    ww.exports = function(ww) {
      return ww.split("")
    }
  },
  9036: (ww, dw, xw) => {
    var sw = xw(9041);
    ww.exports = function(ww, dw) {
      for (var xw = ww.length; xw--;)
        if (sw(ww[xw][0], dw)) return xw;
      return -1
    }
  },
  9942: (ww, dw, xw) => {
    var sw = xw(9645);
    ww.exports = function(ww, dw, xw) {
      "__proto__" == dw && sw ? sw(ww, dw, {
        configurable: !0,
        enumerable: !0,
        value: xw,
        writable: !0
      }) : ww[dw] = xw
    }
  },
  9572: (ww, dw, xw) => {
    var sw = xw(9576),
      Kw = xw(9593)(sw);
    ww.exports = Kw
  },
  9955: (ww, dw, xw) => {
    var sw = xw(9572);
    ww.exports = function(ww, dw) {
      var xw = !0;
      return sw(ww, (function(ww, sw, Kw) {
        return xw = !!dw(ww, sw, Kw)
      })), xw
    }
  },
  9852: (ww, dw, xw) => {
    var sw = xw(8852);
    ww.exports = function(ww, dw, xw) {
      for (var Kw = -1, ow = ww.length; ++Kw < ow;) {
        var vw = ww[Kw],
          Ow = dw(vw);
        if (null != Ow && (void 0 === Ww ? Ow === Ow && !sw(Ow) : xw(Ow, Ww))) var Ww = Ow,
          Sw = vw
      }
      return Sw
    }
  },
  9706: ww => {
    ww.exports = function(ww, dw, xw, sw) {
      for (var Kw = ww.length, ow = xw + (sw ? 1 : -1); sw ? ow-- : ++ow < Kw;)
        if (dw(ww[ow], ow, ww)) return ow;
      return -1
    }
  },
  9243: (ww, dw, xw) => {
    var sw = xw(9249),
      Kw = xw(9252);
    ww.exports = function ww(dw, xw, ow, vw, Ow) {
      var Ww = -1,
        Sw = dw.length;
      for (ow || (ow = Kw), Ow || (Ow = []); ++Ww < Sw;) {
        var Cw = dw[Ww];
        xw > 0 && ow(Cw) ? xw > 1 ? ww(Cw, xw - 1, ow, vw, Ow) : sw(Ow, Cw) : vw || (Ow[Ow.length] = Cw)
      }
      return Ow
    }
  },
  9584: (ww, dw, xw) => {
    var sw = xw(9590)();
    ww.exports = sw
  },
  9576: (ww, dw, xw) => {
    var sw = xw(9584),
      Kw = xw(9418);
    ww.exports = function(ww, dw) {
      return ww && sw(ww, dw, Kw)
    }
  },
  8923: (ww, dw, xw) => {
    var sw = xw(8925),
      Kw = xw(9127);
    ww.exports = function(ww, dw) {
      for (var xw = 0, ow = (dw = sw(dw, ww)).length; null != ww && xw < ow;) ww = ww[Kw(dw[xw++])];
      return xw && xw == ow ? ww : void 0
    }
  },
  9395: (ww, dw, xw) => {
    var sw = xw(9249),
      Kw = xw(8897);
    ww.exports = function(ww, dw, xw) {
      var ow = dw(ww);
      return Kw(ww) ? ow : sw(ow, xw(ww))
    }
  },
  8856: (ww, dw, xw) => {
    var sw = xw(8861),
      Kw = xw(8866),
      ow = xw(8868),
      vw = sw ? sw.toStringTag : void 0;
    ww.exports = function(ww) {
      return null == ww ? void 0 === ww ? "[object Undefined]" : "[object Null]" : vw && vw in Object(ww) ? Kw(ww) : ow(ww)
    }
  },
  9860: ww => {
    ww.exports = function(ww, dw) {
      return ww > dw
    }
  },
  9537: ww => {
    ww.exports = function(ww, dw) {
      return null != ww && dw in Object(ww)
    }
  },
  9698: (ww, dw, xw) => {
    var sw = xw(9706),
      Kw = xw(9711),
      ow = xw(9720);
    ww.exports = function(ww, dw, xw) {
      return dw === dw ? ow(ww, dw, xw) : sw(ww, Kw, xw)
    }
  },
  9266: (ww, dw, xw) => {
    var sw = xw(8856),
      Kw = xw(8872);
    ww.exports = function(ww) {
      return Kw(ww) && "[object Arguments]" == sw(ww)
    }
  },
  9324: (ww, dw, xw) => {
    var sw = xw(9329),
      Kw = xw(8872);
    ww.exports = function ww(dw, xw, ow, vw, Ow) {
      return dw === xw || (null == dw || null == xw || !Kw(dw) && !Kw(xw) ? dw !== dw && xw !== xw : sw(dw, xw, ow, vw, ww, Ow))
    }
  },
  9329: (ww, dw, xw) => {
    var sw = xw(9284),
      Kw = xw(9334),
      ow = xw(9366),
      vw = xw(9383),
      Ow = xw(9492),
      Ww = xw(8897),
      Sw = xw(9436),
      Cw = xw(9449),
      Hw = "[object Arguments]",
      bw = "[object Array]",
      mw = "[object Object]",
      Dw = Object.prototype.hasOwnProperty;
    ww.exports = function(ww, dw, xw, Yw, tw, Mw) {
      var nw = Ww(ww),
        Vw = Ww(dw),
        Iw = nw ? bw : Ow(ww),
        Nw = Vw ? bw : Ow(dw),
        Pw = (Iw = Iw == Hw ? mw : Iw) == mw,
        yw = (Nw = Nw == Hw ? mw : Nw) == mw,
        Ew = Iw == Nw;
      if (Ew && Sw(ww)) {
        if (!Sw(dw)) return !1;
        nw = !0, Pw = !1
      }
      if (Ew && !Pw) return Mw || (Mw = new sw), nw || Cw(ww) ? Kw(ww, dw, xw, Yw, tw, Mw) : ow(ww, dw, Iw, xw, Yw, tw, Mw);
      if (!(1 & xw)) {
        var fw = Pw && Dw.call(ww, "__wrapped__"),
          Jw = yw && Dw.call(dw, "__wrapped__");
        if (fw || Jw) {
          var pw = fw ? ww.value() : ww,
            Tw = Jw ? dw.value() : dw;
          return Mw || (Mw = new sw), tw(pw, Tw, xw, Yw, Mw)
        }
      }
      return !!Ew && (Mw || (Mw = new sw), vw(ww, dw, xw, Yw, tw, Mw))
    }
  },
  9280: (ww, dw, xw) => {
    var sw = xw(9284),
      Kw = xw(9324);
    ww.exports = function(ww, dw, xw, ow) {
      var vw = xw.length,
        Ow = vw,
        Ww = !ow;
      if (null == ww) return !Ow;
      for (ww = Object(ww); vw--;) {
        var Sw = xw[vw];
        if (Ww && Sw[2] ? Sw[1] !== ww[Sw[0]] : !(Sw[0] in ww)) return !1
      }
      for (; ++vw < Ow;) {
        var Cw = (Sw = xw[vw])[0],
          Hw = ww[Cw],
          bw = Sw[1];
        if (Ww && Sw[2]) {
          if (void 0 === Hw && !(Cw in ww)) return !1
        } else {
          var mw = new sw;
          if (ow) var Dw = ow(Hw, bw, Cw, ww, dw, mw);
          if (!(void 0 === Dw ? Kw(bw, Hw, 3, ow, mw) : Dw)) return !1
        }
      }
      return !0
    }
  },
  9711: ww => {
    ww.exports = function(ww) {
      return ww !== ww
    }
  },
  8977: (ww, dw, xw) => {
    var sw = xw(8979),
      Kw = xw(8982),
      ow = xw(8809),
      vw = xw(8996),
      Ow = /^\[object .+?Constructor\]$/,
      Ww = Function.prototype,
      Sw = Object.prototype,
      Cw = Ww.toString,
      Hw = Sw.hasOwnProperty,
      bw = RegExp("^" + Cw.call(Hw).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    ww.exports = function(ww) {
      return !(!ow(ww) || Kw(ww)) && (sw(ww) ? bw : Ow).test(vw(ww))
    }
  },
  9456: (ww, dw, xw) => {
    var sw = xw(8856),
      Kw = xw(9223),
      ow = xw(8872),
      vw = {};
    vw["[object Float32Array]"] = vw["[object Float64Array]"] = vw["[object Int8Array]"] = vw["[object Int16Array]"] = vw["[object Int32Array]"] = vw["[object Uint8Array]"] = vw["[object Uint8ClampedArray]"] = vw["[object Uint16Array]"] = vw["[object Uint32Array]"] = !0, vw["[object Arguments]"] = vw["[object Array]"] = vw["[object ArrayBuffer]"] = vw["[object Boolean]"] = vw["[object DataView]"] = vw["[object Date]"] = vw["[object Error]"] = vw["[object Function]"] = vw["[object Map]"] = vw["[object Number]"] = vw["[object Object]"] = vw["[object RegExp]"] = vw["[object Set]"] = vw["[object String]"] = vw["[object WeakMap]"] = !1, ww.exports = function(ww) {
      return ow(ww) && Kw(ww.length) && !!vw[sw(ww)]
    }
  },
  9276: (ww, dw, xw) => {
    var sw = xw(9278),
      Kw = xw(9526),
      ow = xw(9550),
      vw = xw(8897),
      Ow = xw(9553);
    ww.exports = function(ww) {
      return "function" == typeof ww ? ww : null == ww ? ow : "object" == typeof ww ? vw(ww) ? Kw(ww[0], ww[1]) : sw(ww) : Ow(ww)
    }
  },
  9471: (ww, dw, xw) => {
    var sw = xw(9475),
      Kw = xw(9483),
      ow = Object.prototype.hasOwnProperty;
    ww.exports = function(ww) {
      if (!sw(ww)) return Kw(ww);
      var dw = [];
      for (var xw in Object(ww)) ow.call(ww, xw) && "constructor" != xw && dw.push(xw);
      return dw
    }
  },
  9873: ww => {
    ww.exports = function(ww, dw) {
      return ww < dw
    }
  },
  9563: (ww, dw, xw) => {
    var sw = xw(9572),
      Kw = xw(9214);
    ww.exports = function(ww, dw) {
      var xw = -1,
        ow = Kw(ww) ? Array(ww.length) : [];
      return sw(ww, (function(ww, sw, Kw) {
        ow[++xw] = dw(ww, sw, Kw)
      })), ow
    }
  },
  9278: (ww, dw, xw) => {
    var sw = xw(9280),
      Kw = xw(9511),
      ow = xw(9520);
    ww.exports = function(ww) {
      var dw = Kw(ww);
      return 1 == dw.length && dw[0][2] ? ow(dw[0][0], dw[0][1]) : function(xw) {
        return xw === ww || sw(xw, ww, dw)
      }
    }
  },
  9526: (ww, dw, xw) => {
    var sw = xw(9324),
      Kw = xw(8917),
      ow = xw(9535),
      vw = xw(8929),
      Ow = xw(9514),
      Ww = xw(9520),
      Sw = xw(9127);
    ww.exports = function(ww, dw) {
      return vw(ww) && Ow(dw) ? Ww(Sw(ww), dw) : function(xw) {
        var vw = Kw(xw, ww);
        return void 0 === vw && vw === dw ? ow(xw, ww) : sw(dw, vw, 3)
      }
    }
  },
  9273: (ww, dw, xw) => {
    var sw = xw(9119),
      Kw = xw(8923),
      ow = xw(9276),
      vw = xw(9563),
      Ow = xw(9596),
      Ww = xw(9462),
      Sw = xw(9598),
      Cw = xw(9550),
      Hw = xw(8897);
    ww.exports = function(ww, dw, xw) {
      dw = dw.length ? sw(dw, (function(ww) {
        return Hw(ww) ? function(dw) {
          return Kw(dw, 1 === ww.length ? ww[0] : ww)
        } : ww
      })) : [Cw];
      var bw = -1;
      dw = sw(dw, Ww(ow));
      var mw = vw(ww, (function(ww, xw, Kw) {
        return {
          criteria: sw(dw, (function(dw) {
            return dw(ww)
          })),
          index: ++bw,
          value: ww
        }
      }));
      return Ow(mw, (function(ww, dw) {
        return Sw(ww, dw, xw)
      }))
    }
  },
  9558: ww => {
    ww.exports = function(ww) {
      return function(dw) {
        return null == dw ? void 0 : dw[ww]
      }
    }
  },
  9560: (ww, dw, xw) => {
    var sw = xw(8923);
    ww.exports = function(ww) {
      return function(dw) {
        return sw(dw, ww)
      }
    }
  },
  9208: ww => {
    var dw = Math.ceil,
      xw = Math.max;
    ww.exports = function(ww, sw, Kw, ow) {
      for (var vw = -1, Ow = xw(dw((sw - ww) / (Kw || 1)), 0), Ww = Array(Ow); Ow--;) Ww[ow ? Ow : ++vw] = ww, ww += Kw;
      return Ww
    }
  },
  9611: (ww, dw, xw) => {
    var sw = xw(9550),
      Kw = xw(9614),
      ow = xw(9628);
    ww.exports = function(ww, dw) {
      return ow(Kw(ww, dw, sw), ww + "")
    }
  },
  9634: (ww, dw, xw) => {
    var sw = xw(9637),
      Kw = xw(9645),
      ow = xw(9550),
      vw = Kw ? function(ww, dw) {
        return Kw(ww, "toString", {
          configurable: !0,
          enumerable: !1,
          value: sw(dw),
          writable: !0
        })
      } : ow;
    ww.exports = vw
  },
  9771: ww => {
    ww.exports = function(ww, dw, xw) {
      var sw = -1,
        Kw = ww.length;
      dw < 0 && (dw = -dw > Kw ? 0 : Kw + dw), (xw = xw > Kw ? Kw : xw) < 0 && (xw += Kw), Kw = dw > xw ? 0 : xw - dw >>> 0, dw >>>= 0;
      for (var ow = Array(Kw); ++sw < Kw;) ow[sw] = ww[sw + dw];
      return ow
    }
  },
  10011: (ww, dw, xw) => {
    var sw = xw(9572);
    ww.exports = function(ww, dw) {
      var xw;
      return sw(ww, (function(ww, sw, Kw) {
        return !(xw = dw(ww, sw, Kw))
      })), !!xw
    }
  },
  9596: ww => {
    ww.exports = function(ww, dw) {
      var xw = ww.length;
      for (ww.sort(dw); xw--;) ww[xw] = ww[xw].value;
      return ww
    }
  },
  9429: ww => {
    ww.exports = function(ww, dw) {
      for (var xw = -1, sw = Array(ww); ++xw < ww;) sw[xw] = dw(xw);
      return sw
    }
  },
  9116: (ww, dw, xw) => {
    var sw = xw(8861),
      Kw = xw(9119),
      ow = xw(8897),
      vw = xw(8852),
      Ow = sw ? sw.prototype : void 0,
      Ww = Ow ? Ow.toString : void 0;
    ww.exports = function ww(dw) {
      if ("string" == typeof dw) return dw;
      if (ow(dw)) return Kw(dw, ww) + "";
      if (vw(dw)) return Ww ? Ww.call(dw) : "";
      var xw = dw + "";
      return "0" == xw && 1 / dw == -1 / 0 ? "-0" : xw
    }
  },
  8841: (ww, dw, xw) => {
    var sw = xw(8846),
      Kw = /^\s+/;
    ww.exports = function(ww) {
      return ww ? ww.slice(0, sw(ww) + 1).replace(Kw, "") : ww
    }
  },
  9462: ww => {
    ww.exports = function(ww) {
      return function(dw) {
        return ww(dw)
      }
    }
  },
  9688: (ww, dw, xw) => {
    var sw = xw(9341),
      Kw = xw(9691),
      ow = xw(9729),
      vw = xw(9358),
      Ow = xw(9736),
      Ww = xw(9381);
    ww.exports = function(ww, dw, xw) {
      var Sw = -1,
        Cw = Kw,
        Hw = ww.length,
        bw = !0,
        mw = [],
        Dw = mw;
      if (xw) bw = !1, Cw = ow;
      else if (Hw >= 200) {
        var Yw = dw ? null : Ow(ww);
        if (Yw) return Ww(Yw);
        bw = !1, Cw = vw, Dw = new sw
      } else Dw = dw ? [] : mw;
      ww: for (; ++Sw < Hw;) {
        var tw = ww[Sw],
          Mw = dw ? dw(tw) : tw;
        if (tw = xw || 0 !== tw ? tw : 0, bw && Mw === Mw) {
          for (var nw = Dw.length; nw--;)
            if (Dw[nw] === Mw) continue ww;
          dw && Dw.push(Mw), mw.push(tw)
        } else Cw(Dw, Mw, xw) || (Dw !== mw && Dw.push(Mw), mw.push(tw))
      }
      return mw
    }
  },
  9358: ww => {
    ww.exports = function(ww, dw) {
      return ww.has(dw)
    }
  },
  8925: (ww, dw, xw) => {
    var sw = xw(8897),
      Kw = xw(8929),
      ow = xw(8938),
      vw = xw(9113);
    ww.exports = function(ww, dw) {
      return sw(ww) ? ww : Kw(ww, dw) ? [ww] : ow(vw(ww))
    }
  },
  9764: (ww, dw, xw) => {
    var sw = xw(9771);
    ww.exports = function(ww, dw, xw) {
      var Kw = ww.length;
      return xw = void 0 === xw ? Kw : xw, !dw && xw >= Kw ? ww : sw(ww, dw, xw)
    }
  },
  9605: (ww, dw, xw) => {
    var sw = xw(8852);
    ww.exports = function(ww, dw) {
      if (ww !== dw) {
        var xw = void 0 !== ww,
          Kw = null === ww,
          ow = ww === ww,
          vw = sw(ww),
          Ow = void 0 !== dw,
          Ww = null === dw,
          Sw = dw === dw,
          Cw = sw(dw);
        if (!Ww && !Cw && !vw && ww > dw || vw && Ow && Sw && !Ww && !Cw || Kw && Ow && Sw || !xw && Sw || !ow) return 1;
        if (!Kw && !vw && !Cw && ww < dw || Cw && xw && ow && !Kw && !vw || Ww && xw && ow || !Ow && ow || !Sw) return -1
      }
      return 0
    }
  },
  9598: (ww, dw, xw) => {
    var sw = xw(9605);
    ww.exports = function(ww, dw, xw) {
      for (var Kw = -1, ow = ww.criteria, vw = dw.criteria, Ow = ow.length, Ww = xw.length; ++Kw < Ow;) {
        var Sw = sw(ow[Kw], vw[Kw]);
        if (Sw) return Kw >= Ww ? Sw : Sw * ("desc" == xw[Kw] ? -1 : 1)
      }
      return ww.index - dw.index
    }
  },
  8987: (ww, dw, xw) => {
    var sw = xw(8819)["__core-js_shared__"];
    ww.exports = sw
  },
  9593: (ww, dw, xw) => {
    var sw = xw(9214);
    ww.exports = function(ww, dw) {
      return function(xw, Kw) {
        if (null == xw) return xw;
        if (!sw(xw)) return ww(xw, Kw);
        for (var ow = xw.length, vw = dw ? ow : -1, Ow = Object(xw);
          (dw ? vw-- : ++vw < ow) && !1 !== Kw(Ow[vw], vw, Ow););
        return xw
      }
    }
  },
  9590: ww => {
    ww.exports = function(ww) {
      return function(dw, xw, sw) {
        for (var Kw = -1, ow = Object(dw), vw = sw(dw), Ow = vw.length; Ow--;) {
          var Ww = vw[ww ? Ow : ++Kw];
          if (!1 === xw(ow[Ww], Ww, ow)) break
        }
        return dw
      }
    }
  },
  9762: (ww, dw, xw) => {
    var sw = xw(9764),
      Kw = xw(9773),
      ow = xw(9780),
      vw = xw(9113);
    ww.exports = function(ww) {
      return function(dw) {
        dw = vw(dw);
        var xw = Kw(dw) ? ow(dw) : void 0,
          Ow = xw ? xw[0] : dw.charAt(0),
          Ww = xw ? sw(xw, 1).join("") : dw.slice(1);
        return Ow[ww]() + Ww
      }
    }
  },
  10028: (ww, dw, xw) => {
    var sw = xw(9276),
      Kw = xw(9214),
      ow = xw(9418);
    ww.exports = function(ww) {
      return function(dw, xw, vw) {
        var Ow = Object(dw);
        if (!Kw(dw)) {
          var Ww = sw(xw, 3);
          dw = ow(dw), xw = function(ww) {
            return Ww(Ow[ww], ww, Ow)
          }
        }
        var Sw = ww(dw, xw, vw);
        return Sw > -1 ? Ow[Ww ? dw[Sw] : Sw] : void 0
      }
    }
  },
  9200: (ww, dw, xw) => {
    var sw = xw(9208),
      Kw = xw(9210),
      ow = xw(9238);
    ww.exports = function(ww) {
      return function(dw, xw, vw) {
        return vw && "number" != typeof vw && Kw(dw, xw, vw) && (xw = vw = void 0), dw = ow(dw), void 0 === xw ? (xw = dw, dw = 0) : xw = ow(xw), vw = void 0 === vw ? dw < xw ? 1 : -1 : ow(vw), sw(dw, xw, vw, ww)
      }
    }
  },
  9736: (ww, dw, xw) => {
    var sw = xw(9501),
      Kw = xw(9740),
      ow = xw(9381),
      vw = sw && 1 / ow(new sw([, -0]))[1] == 1 / 0 ? function(ww) {
        return new sw(ww)
      } : Kw;
    ww.exports = vw
  },
  9645: (ww, dw, xw) => {
    var sw = xw(8972),
      Kw = function() {
        try {
          var ww = sw(Object, "defineProperty");
          return ww({}, "", {}), ww
        } catch (dw) {}
      }();
    ww.exports = Kw
  },
  9334: (ww, dw, xw) => {
    var sw = xw(9341),
      Kw = xw(9352),
      ow = xw(9358);
    ww.exports = function(ww, dw, xw, vw, Ow, Ww) {
      var Sw = 1 & xw,
        Cw = ww.length,
        Hw = dw.length;
      if (Cw != Hw && !(Sw && Hw > Cw)) return !1;
      var bw = Ww.get(ww),
        mw = Ww.get(dw);
      if (bw && mw) return bw == dw && mw == ww;
      var Dw = -1,
        Yw = !0,
        tw = 2 & xw ? new sw : void 0;
      for (Ww.set(ww, dw), Ww.set(dw, ww); ++Dw < Cw;) {
        var Mw = ww[Dw],
          nw = dw[Dw];
        if (vw) var Vw = Sw ? vw(nw, Mw, Dw, dw, ww, Ww) : vw(Mw, nw, Dw, ww, dw, Ww);
        if (void 0 !== Vw) {
          if (Vw) continue;
          Yw = !1;
          break
        }
        if (tw) {
          if (!Kw(dw, (function(ww, dw) {
              if (!ow(tw, dw) && (Mw === ww || Ow(Mw, ww, xw, vw, Ww))) return tw.push(dw)
            }))) {
            Yw = !1;
            break
          }
        } else if (Mw !== nw && !Ow(Mw, nw, xw, vw, Ww)) {
          Yw = !1;
          break
        }
      }
      return Ww.delete(ww), Ww.delete(dw), Yw
    }
  },
  9366: (ww, dw, xw) => {
    var sw = xw(8861),
      Kw = xw(9370),
      ow = xw(9041),
      vw = xw(9334),
      Ow = xw(9374),
      Ww = xw(9381),
      Sw = sw ? sw.prototype : void 0,
      Cw = Sw ? Sw.valueOf : void 0;
    ww.exports = function(ww, dw, xw, sw, Sw, Hw, bw) {
      switch (xw) {
        case "[object DataView]":
          if (ww.byteLength != dw.byteLength || ww.byteOffset != dw.byteOffset) return !1;
          ww = ww.buffer, dw = dw.buffer;
        case "[object ArrayBuffer]":
          return !(ww.byteLength != dw.byteLength || !Hw(new Kw(ww), new Kw(dw)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return ow(+ww, +dw);
        case "[object Error]":
          return ww.name == dw.name && ww.message == dw.message;
        case "[object RegExp]":
        case "[object String]":
          return ww == dw + "";
        case "[object Map]":
          var mw = Ow;
        case "[object Set]":
          var Dw = 1 & sw;
          if (mw || (mw = Ww), ww.size != dw.size && !Dw) return !1;
          var Yw = bw.get(ww);
          if (Yw) return Yw == dw;
          sw |= 2, bw.set(ww, dw);
          var tw = vw(mw(ww), mw(dw), sw, Sw, Hw, bw);
          return bw.delete(ww), tw;
        case "[object Symbol]":
          if (Cw) return Cw.call(ww) == Cw.call(dw)
      }
      return !1
    }
  },
  9383: (ww, dw, xw) => {
    var sw = xw(9390),
      Kw = Object.prototype.hasOwnProperty;
    ww.exports = function(ww, dw, xw, ow, vw, Ow) {
      var Ww = 1 & xw,
        Sw = sw(ww),
        Cw = Sw.length;
      if (Cw != sw(dw).length && !Ww) return !1;
      for (var Hw = Cw; Hw--;) {
        var bw = Sw[Hw];
        if (!(Ww ? bw in dw : Kw.call(dw, bw))) return !1
      }
      var mw = Ow.get(ww),
        Dw = Ow.get(dw);
      if (mw && Dw) return mw == dw && Dw == ww;
      var Yw = !0;
      Ow.set(ww, dw), Ow.set(dw, ww);
      for (var tw = Ww; ++Hw < Cw;) {
        var Mw = ww[bw = Sw[Hw]],
          nw = dw[bw];
        if (ow) var Vw = Ww ? ow(nw, Mw, bw, dw, ww, Ow) : ow(Mw, nw, bw, ww, dw, Ow);
        if (!(void 0 === Vw ? Mw === nw || vw(Mw, nw, xw, ow, Ow) : Vw)) {
          Yw = !1;
          break
        }
        tw || (tw = "constructor" == bw)
      }
      if (Yw && !tw) {
        var Iw = ww.constructor,
          Nw = dw.constructor;
        Iw == Nw || !("constructor" in ww) || !("constructor" in dw) || "function" == typeof Iw && Iw instanceof Iw && "function" == typeof Nw && Nw instanceof Nw || (Yw = !1)
      }
      return Ow.delete(ww), Ow.delete(dw), Yw
    }
  },
  8828: (ww, dw, xw) => {
    var sw = "object" == typeof xw.g && xw.g && xw.g.Object === Object && xw.g;
    ww.exports = sw
  },
  9390: (ww, dw, xw) => {
    var sw = xw(9395),
      Kw = xw(9400),
      ow = xw(9418);
    ww.exports = function(ww) {
      return sw(ww, ow, Kw)
    }
  },
  9076: (ww, dw, xw) => {
    var sw = xw(9083);
    ww.exports = function(ww, dw) {
      var xw = ww.__data__;
      return sw(dw) ? xw["string" == typeof dw ? "string" : "hash"] : xw.map
    }
  },
  9511: (ww, dw, xw) => {
    var sw = xw(9514),
      Kw = xw(9418);
    ww.exports = function(ww) {
      for (var dw = Kw(ww), xw = dw.length; xw--;) {
        var ow = dw[xw],
          vw = ww[ow];
        dw[xw] = [ow, vw, sw(vw)]
      }
      return dw
    }
  },
  8972: (ww, dw, xw) => {
    var sw = xw(8977),
      Kw = xw(9e3);
    ww.exports = function(ww, dw) {
      var xw = Kw(ww, dw);
      return sw(xw) ? xw : void 0
    }
  },
  9983: (ww, dw, xw) => {
    var sw = xw(9489)(Object.getPrototypeOf, Object);
    ww.exports = sw
  },
  8866: (ww, dw, xw) => {
    var sw = xw(8861),
      Kw = Object.prototype,
      ow = Kw.hasOwnProperty,
      vw = Kw.toString,
      Ow = sw ? sw.toStringTag : void 0;
    ww.exports = function(ww) {
      var dw = ow.call(ww, Ow),
        xw = ww[Ow];
      try {
        ww[Ow] = void 0;
        var sw = !0
      } catch (Ww) {}
      var Kw = vw.call(ww);
      return sw && (dw ? ww[Ow] = xw : delete ww[Ow]), Kw
    }
  },
  9400: (ww, dw, xw) => {
    var sw = xw(9408),
      Kw = xw(9416),
      ow = Object.prototype.propertyIsEnumerable,
      vw = Object.getOwnPropertySymbols,
      Ow = vw ? function(ww) {
        return null == ww ? [] : (ww = Object(ww), sw(vw(ww), (function(dw) {
          return ow.call(ww, dw)
        })))
      } : Kw;
    ww.exports = Ow
  },
  9492: (ww, dw, xw) => {
    var sw = xw(9494),
      Kw = xw(9060),
      ow = xw(9497),
      vw = xw(9501),
      Ow = xw(9507),
      Ww = xw(8856),
      Sw = xw(8996),
      Cw = "[object Map]",
      Hw = "[object Promise]",
      bw = "[object Set]",
      mw = "[object WeakMap]",
      Dw = "[object DataView]",
      Yw = Sw(sw),
      tw = Sw(Kw),
      Mw = Sw(ow),
      nw = Sw(vw),
      Vw = Sw(Ow),
      Iw = Ww;
    (sw && Iw(new sw(new ArrayBuffer(1))) != Dw || Kw && Iw(new Kw) != Cw || ow && Iw(ow.resolve()) != Hw || vw && Iw(new vw) != bw || Ow && Iw(new Ow) != mw) && (Iw = function(ww) {
      var dw = Ww(ww),
        xw = "[object Object]" == dw ? ww.constructor : void 0,
        sw = xw ? Sw(xw) : "";
      if (sw) switch (sw) {
        case Yw:
          return Dw;
        case tw:
          return Cw;
        case Mw:
          return Hw;
        case nw:
          return bw;
        case Vw:
          return mw
      }
      return dw
    }), ww.exports = Iw
  },
  9e3: ww => {
    ww.exports = function(ww, dw) {
      return null == ww ? void 0 : ww[dw]
    }
  },
  9544: (ww, dw, xw) => {
    var sw = xw(8925),
      Kw = xw(9260),
      ow = xw(8897),
      vw = xw(9232),
      Ow = xw(9223),
      Ww = xw(9127);
    ww.exports = function(ww, dw, xw) {
      for (var Sw = -1, Cw = (dw = sw(dw, ww)).length, Hw = !1; ++Sw < Cw;) {
        var bw = Ww(dw[Sw]);
        if (!(Hw = null != ww && xw(ww, bw))) break;
        ww = ww[bw]
      }
      return Hw || ++Sw != Cw ? Hw : !!(Cw = null == ww ? 0 : ww.length) && Ow(Cw) && vw(bw, Cw) && (ow(ww) || Kw(ww))
    }
  },
  9773: ww => {
    var dw = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    ww.exports = function(ww) {
      return dw.test(ww)
    }
  },
  8963: (ww, dw, xw) => {
    var sw = xw(8967);
    ww.exports = function() {
      this.__data__ = sw ? sw(null) : {}, this.size = 0
    }
  },
  9003: ww => {
    ww.exports = function(ww) {
      var dw = this.has(ww) && delete this.__data__[ww];
      return this.size -= dw ? 1 : 0, dw
    }
  },
  9007: (ww, dw, xw) => {
    var sw = xw(8967),
      Kw = Object.prototype.hasOwnProperty;
    ww.exports = function(ww) {
      var dw = this.__data__;
      if (sw) {
        var xw = dw[ww];
        return "__lodash_hash_undefined__" === xw ? void 0 : xw
      }
      return Kw.call(dw, ww) ? dw[ww] : void 0
    }
  },
  9011: (ww, dw, xw) => {
    var sw = xw(8967),
      Kw = Object.prototype.hasOwnProperty;
    ww.exports = function(ww) {
      var dw = this.__data__;
      return sw ? void 0 !== dw[ww] : Kw.call(dw, ww)
    }
  },
  9018: (ww, dw, xw) => {
    var sw = xw(8967);
    ww.exports = function(ww, dw) {
      var xw = this.__data__;
      return this.size += this.has(ww) ? 0 : 1, xw[ww] = sw && void 0 === dw ? "__lodash_hash_undefined__" : dw, this
    }
  },
  9252: (ww, dw, xw) => {
    var sw = xw(8861),
      Kw = xw(9260),
      ow = xw(8897),
      vw = sw ? sw.isConcatSpreadable : void 0;
    ww.exports = function(ww) {
      return ow(ww) || Kw(ww) || !!(vw && ww && ww[vw])
    }
  },
  9232: ww => {
    var dw = /^(?:0|[1-9]\d*)$/;
    ww.exports = function(ww, xw) {
      var sw = typeof ww;
      return !!(xw = null == xw ? 9007199254740991 : xw) && ("number" == sw || "symbol" != sw && dw.test(ww)) && ww > -1 && ww % 1 == 0 && ww < xw
    }
  },
  9210: (ww, dw, xw) => {
    var sw = xw(9041),
      Kw = xw(9214),
      ow = xw(9232),
      vw = xw(8809);
    ww.exports = function(ww, dw, xw) {
      if (!vw(xw)) return !1;
      var Ow = typeof dw;
      return !!("number" == Ow ? Kw(xw) && ow(dw, xw.length) : "string" == Ow && dw in xw) && sw(xw[dw], ww)
    }
  },
  8929: (ww, dw, xw) => {
    var sw = xw(8897),
      Kw = xw(8852),
      ow = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      vw = /^\w*$/;
    ww.exports = function(ww, dw) {
      if (sw(ww)) return !1;
      var xw = typeof ww;
      return !("number" != xw && "symbol" != xw && "boolean" != xw && null != ww && !Kw(ww)) || (vw.test(ww) || !ow.test(ww) || null != dw && ww in Object(dw))
    }
  },
  9083: ww => {
    ww.exports = function(ww) {
      var dw = typeof ww;
      return "string" == dw || "number" == dw || "symbol" == dw || "boolean" == dw ? "__proto__" !== ww : null === ww
    }
  },
  8982: (ww, dw, xw) => {
    var sw = xw(8987),
      Kw = function() {
        var ww = /[^.]+$/.exec(sw && sw.keys && sw.keys.IE_PROTO || "");
        return ww ? "Symbol(src)_1." + ww : ""
      }();
    ww.exports = function(ww) {
      return !!Kw && Kw in ww
    }
  },
  9475: ww => {
    var dw = Object.prototype;
    ww.exports = function(ww) {
      var xw = ww && ww.constructor;
      return ww === ("function" == typeof xw && xw.prototype || dw)
    }
  },
  9514: (ww, dw, xw) => {
    var sw = xw(8809);
    ww.exports = function(ww) {
      return ww === ww && !sw(ww)
    }
  },
  9030: ww => {
    ww.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  9034: (ww, dw, xw) => {
    var sw = xw(9036),
      Kw = Array.prototype.splice;
    ww.exports = function(ww) {
      var dw = this.__data__,
        xw = sw(dw, ww);
      return !(xw < 0) && (xw == dw.length - 1 ? dw.pop() : Kw.call(dw, xw, 1), --this.size, !0)
    }
  },
  9044: (ww, dw, xw) => {
    var sw = xw(9036);
    ww.exports = function(ww) {
      var dw = this.__data__,
        xw = sw(dw, ww);
      return xw < 0 ? void 0 : dw[xw][1]
    }
  },
  9049: (ww, dw, xw) => {
    var sw = xw(9036);
    ww.exports = function(ww) {
      return sw(this.__data__, ww) > -1
    }
  },
  9058: (ww, dw, xw) => {
    var sw = xw(9036);
    ww.exports = function(ww, dw) {
      var xw = this.__data__,
        Kw = sw(xw, ww);
      return Kw < 0 ? (++this.size, xw.push([ww, dw])) : xw[Kw][1] = dw, this
    }
  },
  8956: (ww, dw, xw) => {
    var sw = xw(8960),
      Kw = xw(9026),
      ow = xw(9060);
    ww.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new sw,
        map: new(ow || Kw),
        string: new sw
      }
    }
  },
  9067: (ww, dw, xw) => {
    var sw = xw(9076);
    ww.exports = function(ww) {
      var dw = sw(this, ww).delete(ww);
      return this.size -= dw ? 1 : 0, dw
    }
  },
  9089: (ww, dw, xw) => {
    var sw = xw(9076);
    ww.exports = function(ww) {
      return sw(this, ww).get(ww)
    }
  },
  9098: (ww, dw, xw) => {
    var sw = xw(9076);
    ww.exports = function(ww) {
      return sw(this, ww).has(ww)
    }
  },
  9105: (ww, dw, xw) => {
    var sw = xw(9076);
    ww.exports = function(ww, dw) {
      var xw = sw(this, ww),
        Kw = xw.size;
      return xw.set(ww, dw), this.size += xw.size == Kw ? 0 : 1, this
    }
  },
  9374: ww => {
    ww.exports = function(ww) {
      var dw = -1,
        xw = Array(ww.size);
      return ww.forEach((function(ww, sw) {
        xw[++dw] = [sw, ww]
      })), xw
    }
  },
  9520: ww => {
    ww.exports = function(ww, dw) {
      return function(xw) {
        return null != xw && (xw[ww] === dw && (void 0 !== dw || ww in Object(xw)))
      }
    }
  },
  8940: (ww, dw, xw) => {
    var sw = xw(8943);
    ww.exports = function(ww) {
      var dw = sw(ww, (function(ww) {
          return 500 === xw.size && xw.clear(), ww
        })),
        xw = dw.cache;
      return dw
    }
  },
  8967: (ww, dw, xw) => {
    var sw = xw(8972)(Object, "create");
    ww.exports = sw
  },
  9483: (ww, dw, xw) => {
    var sw = xw(9489)(Object.keys, Object);
    ww.exports = sw
  },
  9468: (ww, dw, xw) => {
    ww = xw.nmd(ww);
    var sw = xw(8828),
      Kw = dw && !dw.nodeType && dw,
      ow = Kw && ww && !ww.nodeType && ww,
      vw = ow && ow.exports === Kw && sw.process,
      Ow = function() {
        try {
          var ww = ow && ow.require && ow.require("util").types;
          return ww || vw && vw.binding && vw.binding("util")
        } catch (dw) {}
      }();
    ww.exports = Ow
  },
  8868: ww => {
    var dw = Object.prototype.toString;
    ww.exports = function(ww) {
      return dw.call(ww)
    }
  },
  9489: ww => {
    ww.exports = function(ww, dw) {
      return function(xw) {
        return ww(dw(xw))
      }
    }
  },
  9614: (ww, dw, xw) => {
    var sw = xw(9623),
      Kw = Math.max;
    ww.exports = function(ww, dw, xw) {
      return dw = Kw(void 0 === dw ? ww.length - 1 : dw, 0),
        function() {
          for (var ow = arguments, vw = -1, Ow = Kw(ow.length - dw, 0), Ww = Array(Ow); ++vw < Ow;) Ww[vw] = ow[dw + vw];
          vw = -1;
          for (var Sw = Array(dw + 1); ++vw < dw;) Sw[vw] = ow[vw];
          return Sw[dw] = xw(Ww), sw(ww, this, Sw)
        }
    }
  },
  8819: (ww, dw, xw) => {
    var sw = xw(8828),
      Kw = "object" == typeof self && self && self.Object === Object && self,
      ow = sw || Kw || Function("return this")();
    ww.exports = ow
  },
  9345: ww => {
    ww.exports = function(ww) {
      return this.__data__.set(ww, "__lodash_hash_undefined__"), this
    }
  },
  9349: ww => {
    ww.exports = function(ww) {
      return this.__data__.has(ww)
    }
  },
  9381: ww => {
    ww.exports = function(ww) {
      var dw = -1,
        xw = Array(ww.size);
      return ww.forEach((function(ww) {
        xw[++dw] = ww
      })), xw
    }
  },
  9628: (ww, dw, xw) => {
    var sw = xw(9634),
      Kw = xw(9648)(sw);
    ww.exports = Kw
  },
  9648: ww => {
    var dw = Date.now;
    ww.exports = function(ww) {
      var xw = 0,
        sw = 0;
      return function() {
        var Kw = dw(),
          ow = 16 - (Kw - sw);
        if (sw = Kw, ow > 0) {
          if (++xw >= 800) return arguments[0]
        } else xw = 0;
        return ww.apply(void 0, arguments)
      }
    }
  },
  9289: (ww, dw, xw) => {
    var sw = xw(9026);
    ww.exports = function() {
      this.__data__ = new sw, this.size = 0
    }
  },
  9297: ww => {
    ww.exports = function(ww) {
      var dw = this.__data__,
        xw = dw.delete(ww);
      return this.size = dw.size, xw
    }
  },
  9300: ww => {
    ww.exports = function(ww) {
      return this.__data__.get(ww)
    }
  },
  9309: ww => {
    ww.exports = function(ww) {
      return this.__data__.has(ww)
    }
  },
  9318: (ww, dw, xw) => {
    var sw = xw(9026),
      Kw = xw(9060),
      ow = xw(8950);
    ww.exports = function(ww, dw) {
      var xw = this.__data__;
      if (xw instanceof sw) {
        var vw = xw.__data__;
        if (!Kw || vw.length < 199) return vw.push([ww, dw]), this.size = ++xw.size, this;
        xw = this.__data__ = new ow(vw)
      }
      return xw.set(ww, dw), this.size = xw.size, this
    }
  },
  9720: ww => {
    ww.exports = function(ww, dw, xw) {
      for (var sw = xw - 1, Kw = ww.length; ++sw < Kw;)
        if (ww[sw] === dw) return sw;
      return -1
    }
  },
  9780: (ww, dw, xw) => {
    var sw = xw(9787),
      Kw = xw(9773),
      ow = xw(9791);
    ww.exports = function(ww) {
      return Kw(ww) ? ow(ww) : sw(ww)
    }
  },
  8938: (ww, dw, xw) => {
    var sw = xw(8940),
      Kw = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      ow = /\\(\\)?/g,
      vw = sw((function(ww) {
        var dw = [];
        return 46 === ww.charCodeAt(0) && dw.push(""), ww.replace(Kw, (function(ww, xw, sw, Kw) {
          dw.push(sw ? Kw.replace(ow, "$1") : xw || ww)
        })), dw
      }));
    ww.exports = vw
  },
  9127: (ww, dw, xw) => {
    var sw = xw(8852);
    ww.exports = function(ww) {
      if ("string" == typeof ww || sw(ww)) return ww;
      var dw = ww + "";
      return "0" == dw && 1 / ww == -1 / 0 ? "-0" : dw
    }
  },
  8996: ww => {
    var dw = Function.prototype.toString;
    ww.exports = function(ww) {
      if (null != ww) {
        try {
          return dw.call(ww)
        } catch (xw) {}
        try {
          return ww + ""
        } catch (xw) {}
      }
      return ""
    }
  },
  8846: ww => {
    var dw = /\s/;
    ww.exports = function(ww) {
      for (var xw = ww.length; xw-- && dw.test(ww.charAt(xw)););
      return xw
    }
  },
  9791: ww => {
    var dw = "\\ud800-\\udfff",
      xw = "[" + dw + "]",
      sw = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      Kw = "\\ud83c[\\udffb-\\udfff]",
      ow = "[^" + dw + "]",
      vw = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      Ow = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      Ww = "(?:" + sw + "|" + Kw + ")" + "?",
      Sw = "[\\ufe0e\\ufe0f]?",
      Cw = Sw + Ww + ("(?:\\u200d(?:" + [ow, vw, Ow].join("|") + ")" + Sw + Ww + ")*"),
      Hw = "(?:" + [ow + sw + "?", sw, vw, Ow, xw].join("|") + ")",
      bw = RegExp(Kw + "(?=" + Kw + ")|" + Hw + Cw, "g");
    ww.exports = function(ww) {
      return ww.match(bw) || []
    }
  },
  9637: ww => {
    ww.exports = function(ww) {
      return function() {
        return ww
      }
    }
  },
  8800: (ww, dw, xw) => {
    var sw = xw(8809),
      Kw = xw(8811),
      ow = xw(8834),
      vw = Math.max,
      Ow = Math.min;
    ww.exports = function(ww, dw, xw) {
      var Ww, Sw, Cw, Hw, bw, mw, Dw = 0,
        Yw = !1,
        tw = !1,
        Mw = !0;
      if ("function" != typeof ww) throw new TypeError("Expected a function");

      function nw(dw) {
        var xw = Ww,
          sw = Sw;
        return Ww = Sw = void 0, Dw = dw, Hw = ww.apply(sw, xw)
      }

      function Vw(ww) {
        var xw = ww - mw;
        return void 0 === mw || xw >= dw || xw < 0 || tw && ww - Dw >= Cw
      }

      function Iw() {
        var ww = Kw();
        if (Vw(ww)) return Nw(ww);
        bw = setTimeout(Iw, function(ww) {
          var xw = dw - (ww - mw);
          return tw ? Ow(xw, Cw - (ww - Dw)) : xw
        }(ww))
      }

      function Nw(ww) {
        return bw = void 0, Mw && Ww ? nw(ww) : (Ww = Sw = void 0, Hw)
      }

      function Pw() {
        var ww = Kw(),
          xw = Vw(ww);
        if (Ww = arguments, Sw = this, mw = ww, xw) {
          if (void 0 === bw) return function(ww) {
            return Dw = ww, bw = setTimeout(Iw, dw), Yw ? nw(ww) : Hw
          }(mw);
          if (tw) return clearTimeout(bw), bw = setTimeout(Iw, dw), nw(mw)
        }
        return void 0 === bw && (bw = setTimeout(Iw, dw)), Hw
      }
      return dw = ow(dw) || 0, sw(xw) && (Yw = !!xw.leading, Cw = (tw = "maxWait" in xw) ? vw(ow(xw.maxWait) || 0, dw) : Cw, Mw = "trailing" in xw ? !!xw.trailing : Mw), Pw.cancel = function() {
        void 0 !== bw && clearTimeout(bw), Dw = 0, Ww = mw = Sw = bw = void 0
      }, Pw.flush = function() {
        return void 0 === bw ? Hw : Nw(Kw())
      }, Pw
    }
  },
  9041: ww => {
    ww.exports = function(ww, dw) {
      return ww === dw || ww !== ww && dw !== dw
    }
  },
  9946: (ww, dw, xw) => {
    var sw = xw(9953),
      Kw = xw(9955),
      ow = xw(9276),
      vw = xw(8897),
      Ow = xw(9210);
    ww.exports = function(ww, dw, xw) {
      var Ww = vw(ww) ? sw : Kw;
      return xw && Ow(ww, dw, xw) && (dw = void 0), Ww(ww, ow(dw, 3))
    }
  },
  10021: (ww, dw, xw) => {
    var sw = xw(10028)(xw(10036));
    ww.exports = sw
  },
  10036: (ww, dw, xw) => {
    var sw = xw(9706),
      Kw = xw(9276),
      ow = xw(10040),
      vw = Math.max;
    ww.exports = function(ww, dw, xw) {
      var Ow = null == ww ? 0 : ww.length;
      if (!Ow) return -1;
      var Ww = null == xw ? 0 : ow(xw);
      return Ww < 0 && (Ww = vw(Ow + Ww, 0)), sw(ww, Kw(dw, 3), Ww)
    }
  },
  9881: (ww, dw, xw) => {
    var sw = xw(9243),
      Kw = xw(9888);
    ww.exports = function(ww, dw) {
      return sw(Kw(ww, dw), 1)
    }
  },
  8917: (ww, dw, xw) => {
    var sw = xw(8923);
    ww.exports = function(ww, dw, xw) {
      var Kw = null == ww ? void 0 : sw(ww, dw);
      return void 0 === Kw ? xw : Kw
    }
  },
  9535: (ww, dw, xw) => {
    var sw = xw(9537),
      Kw = xw(9544);
    ww.exports = function(ww, dw) {
      return null != ww && Kw(ww, dw, sw)
    }
  },
  9550: ww => {
    ww.exports = function(ww) {
      return ww
    }
  },
  9260: (ww, dw, xw) => {
    var sw = xw(9266),
      Kw = xw(8872),
      ow = Object.prototype,
      vw = ow.hasOwnProperty,
      Ow = ow.propertyIsEnumerable,
      Ww = sw(function() {
        return arguments
      }()) ? sw : function(ww) {
        return Kw(ww) && vw.call(ww, "callee") && !Ow.call(ww, "callee")
      };
    ww.exports = Ww
  },
  8897: ww => {
    var dw = Array.isArray;
    ww.exports = dw
  },
  9214: (ww, dw, xw) => {
    var sw = xw(8979),
      Kw = xw(9223);
    ww.exports = function(ww) {
      return null != ww && Kw(ww.length) && !sw(ww)
    }
  },
  9989: (ww, dw, xw) => {
    var sw = xw(8856),
      Kw = xw(8872);
    ww.exports = function(ww) {
      return !0 === ww || !1 === ww || Kw(ww) && "[object Boolean]" == sw(ww)
    }
  },
  9436: (ww, dw, xw) => {
    ww = xw.nmd(ww);
    var sw = xw(8819),
      Kw = xw(9442),
      ow = dw && !dw.nodeType && dw,
      vw = ow && ww && !ww.nodeType && ww,
      Ow = vw && vw.exports === ow ? sw.nb : void 0,
      Ww = (Ow ? Ow.isBuffer : void 0) || Kw;
    ww.exports = Ww
  },
  9892: (ww, dw, xw) => {
    var sw = xw(9324);
    ww.exports = function(ww, dw) {
      return sw(ww, dw)
    }
  },
  8979: (ww, dw, xw) => {
    var sw = xw(8856),
      Kw = xw(8809);
    ww.exports = function(ww) {
      if (!Kw(ww)) return !1;
      var dw = sw(ww);
      return "[object Function]" == dw || "[object GeneratorFunction]" == dw || "[object AsyncFunction]" == dw || "[object Proxy]" == dw
    }
  },
  9223: ww => {
    ww.exports = function(ww) {
      return "number" == typeof ww && ww > -1 && ww % 1 == 0 && ww <= 9007199254740991
    }
  },
  8904: (ww, dw, xw) => {
    var sw = xw(8913);
    ww.exports = function(ww) {
      return sw(ww) && ww != +ww
    }
  },
  9135: ww => {
    ww.exports = function(ww) {
      return null == ww
    }
  },
  8913: (ww, dw, xw) => {
    var sw = xw(8856),
      Kw = xw(8872);
    ww.exports = function(ww) {
      return "number" == typeof ww || Kw(ww) && "[object Number]" == sw(ww)
    }
  },
  8809: ww => {
    ww.exports = function(ww) {
      var dw = typeof ww;
      return null != ww && ("object" == dw || "function" == dw)
    }
  },
  8872: ww => {
    ww.exports = function(ww) {
      return null != ww && "object" == typeof ww
    }
  },
  9981: (ww, dw, xw) => {
    var sw = xw(8856),
      Kw = xw(9983),
      ow = xw(8872),
      vw = Function.prototype,
      Ow = Object.prototype,
      Ww = vw.toString,
      Sw = Ow.hasOwnProperty,
      Cw = Ww.call(Object);
    ww.exports = function(ww) {
      if (!ow(ww) || "[object Object]" != sw(ww)) return !1;
      var dw = Kw(ww);
      if (null === dw) return !0;
      var xw = Sw.call(dw, "constructor") && dw.constructor;
      return "function" == typeof xw && xw instanceof xw && Ww.call(xw) == Cw
    }
  },
  8888: (ww, dw, xw) => {
    var sw = xw(8856),
      Kw = xw(8897),
      ow = xw(8872);
    ww.exports = function(ww) {
      return "string" == typeof ww || !Kw(ww) && ow(ww) && "[object String]" == sw(ww)
    }
  },
  8852: (ww, dw, xw) => {
    var sw = xw(8856),
      Kw = xw(8872);
    ww.exports = function(ww) {
      return "symbol" == typeof ww || Kw(ww) && "[object Symbol]" == sw(ww)
    }
  },
  9449: (ww, dw, xw) => {
    var sw = xw(9456),
      Kw = xw(9462),
      ow = xw(9468),
      vw = ow && ow.isTypedArray,
      Ow = vw ? Kw(vw) : sw;
    ww.exports = Ow
  },
  9418: (ww, dw, xw) => {
    var sw = xw(9424),
      Kw = xw(9471),
      ow = xw(9214);
    ww.exports = function(ww) {
      return ow(ww) ? sw(ww) : Kw(ww)
    }
  },
  9976: ww => {
    ww.exports = function(ww) {
      var dw = null == ww ? 0 : ww.length;
      return dw ? ww[dw - 1] : void 0
    }
  },
  9888: (ww, dw, xw) => {
    var sw = xw(9119),
      Kw = xw(9276),
      ow = xw(9563),
      vw = xw(8897);
    ww.exports = function(ww, dw) {
      return (vw(ww) ? sw : ow)(ww, Kw(dw, 3))
    }
  },
  9940: (ww, dw, xw) => {
    var sw = xw(9942),
      Kw = xw(9576),
      ow = xw(9276);
    ww.exports = function(ww, dw) {
      var xw = {};
      return dw = ow(dw, 3), Kw(ww, (function(ww, Kw, ow) {
        sw(xw, Kw, dw(ww, Kw, ow))
      })), xw
    }
  },
  9850: (ww, dw, xw) => {
    var sw = xw(9852),
      Kw = xw(9860),
      ow = xw(9550);
    ww.exports = function(ww) {
      return ww && ww.length ? sw(ww, ow, Kw) : void 0
    }
  },
  8943: (ww, dw, xw) => {
    var sw = xw(8950);

    function Kw(ww, dw) {
      if ("function" != typeof ww || null != dw && "function" != typeof dw) throw new TypeError("Expected a function");
      var xw = function() {
        var sw = arguments,
          Kw = dw ? dw.apply(this, sw) : sw[0],
          ow = xw.cache;
        if (ow.has(Kw)) return ow.get(Kw);
        var vw = ww.apply(this, sw);
        return xw.cache = ow.set(Kw, vw) || ow, vw
      };
      return xw.cache = new(Kw.Cache || sw), xw
    }
    Kw.Cache = sw, ww.exports = Kw
  },
  9869: (ww, dw, xw) => {
    var sw = xw(9852),
      Kw = xw(9873),
      ow = xw(9550);
    ww.exports = function(ww) {
      return ww && ww.length ? sw(ww, ow, Kw) : void 0
    }
  },
  9740: ww => {
    ww.exports = function() {}
  },
  8811: (ww, dw, xw) => {
    var sw = xw(8819);
    ww.exports = function() {
      return sw.Date.now()
    }
  },
  9553: (ww, dw, xw) => {
    var sw = xw(9558),
      Kw = xw(9560),
      ow = xw(8929),
      vw = xw(9127);
    ww.exports = function(ww) {
      return ow(ww) ? sw(vw(ww)) : Kw(ww)
    }
  },
  9193: (ww, dw, xw) => {
    var sw = xw(9200)();
    ww.exports = sw
  },
  10008: (ww, dw, xw) => {
    var sw = xw(9352),
      Kw = xw(9276),
      ow = xw(10011),
      vw = xw(8897),
      Ow = xw(9210);
    ww.exports = function(ww, dw, xw) {
      var Ww = vw(ww) ? sw : ow;
      return xw && Ow(ww, dw, xw) && (dw = void 0), Ww(ww, Kw(dw, 3))
    }
  },
  9241: (ww, dw, xw) => {
    var sw = xw(9243),
      Kw = xw(9273),
      ow = xw(9611),
      vw = xw(9210),
      Ow = ow((function(ww, dw) {
        if (null == ww) return [];
        var xw = dw.length;
        return xw > 1 && vw(ww, dw[0], dw[1]) ? dw = [] : xw > 2 && vw(dw[0], dw[1], dw[2]) && (dw = [dw[0]]), Kw(ww, sw(dw, 1), [])
      }));
    ww.exports = Ow
  },
  9416: ww => {
    ww.exports = function() {
      return []
    }
  },
  9442: ww => {
    ww.exports = function() {
      return !1
    }
  },
  8791: (ww, dw, xw) => {
    var sw = xw(8800),
      Kw = xw(8809);
    ww.exports = function(ww, dw, xw) {
      var ow = !0,
        vw = !0;
      if ("function" != typeof ww) throw new TypeError("Expected a function");
      return Kw(xw) && (ow = "leading" in xw ? !!xw.leading : ow, vw = "trailing" in xw ? !!xw.trailing : vw), sw(ww, dw, {
        leading: ow,
        maxWait: dw,
        trailing: vw
      })
    }
  },
  9238: (ww, dw, xw) => {
    var sw = xw(8834),
      Kw = 1 / 0;
    ww.exports = function(ww) {
      return ww ? (ww = sw(ww)) === Kw || ww === -1 / 0 ? 17976931348623157e292 * (ww < 0 ? -1 : 1) : ww === ww ? ww : 0 : 0 === ww ? ww : 0
    }
  },
  10040: (ww, dw, xw) => {
    var sw = xw(9238);
    ww.exports = function(ww) {
      var dw = sw(ww),
        xw = dw % 1;
      return dw === dw ? xw ? dw - xw : dw : 0
    }
  },
  8834: (ww, dw, xw) => {
    var sw = xw(8841),
      Kw = xw(8809),
      ow = xw(8852),
      vw = /^[-+]0x[0-9a-f]+$/i,
      Ow = /^0b[01]+$/i,
      Ww = /^0o[0-7]+$/i,
      Sw = parseInt;
    ww.exports = function(ww) {
      if ("number" == typeof ww) return ww;
      if (ow(ww)) return NaN;
      if (Kw(ww)) {
        var dw = "function" == typeof ww.valueOf ? ww.valueOf() : ww;
        ww = Kw(dw) ? dw + "" : dw
      }
      if ("string" != typeof ww) return 0 === ww ? ww : +ww;
      ww = sw(ww);
      var xw = Ow.test(ww);
      return xw || Ww.test(ww) ? Sw(ww.slice(2), xw ? 2 : 8) : vw.test(ww) ? NaN : +ww
    }
  },
  9113: (ww, dw, xw) => {
    var sw = xw(9116);
    ww.exports = function(ww) {
      return null == ww ? "" : sw(ww)
    }
  },
  9686: (ww, dw, xw) => {
    var sw = xw(9276),
      Kw = xw(9688);
    ww.exports = function(ww, dw) {
      return ww && ww.length ? Kw(ww, sw(dw, 2)) : []
    }
  },
  9760: (ww, dw, xw) => {
    var sw = xw(9762)("toUpperCase");
    ww.exports = sw
  },
  8716: (ww, dw, xw) => {
    var sw = xw(8718);

    function Kw() {}

    function ow() {}
    ow.resetWarningCache = Kw, ww.exports = function() {
      function ww(ww, dw, xw, Kw, ow, vw) {
        if (vw !== sw) {
          var Ow = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Ow.name = "Invariant Violation", Ow
        }
      }

      function dw() {
        return ww
      }
      ww.isRequired = ww;
      var xw = {
        array: ww,
        bigint: ww,
        bool: ww,
        func: ww,
        number: ww,
        object: ww,
        string: ww,
        symbol: ww,
        any: ww,
        arrayOf: dw,
        element: ww,
        elementType: ww,
        instanceOf: dw,
        node: ww,
        objectOf: dw,
        oneOf: dw,
        oneOfType: dw,
        shape: dw,
        exact: dw,
        checkPropTypes: ow,
        resetWarningCache: Kw
      };
      return xw.PropTypes = xw, xw
    }
  },
  8708: (ww, dw, xw) => {
    ww.exports = xw(8716)()
  },
  8718: ww => {
    ww.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9812: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => rd
    });
    var sw = xw(66),
      Kw = xw(8708),
      ow = xw.n(Kw);
    const {
      getOwnPropertyNames: vw,
      getOwnPropertySymbols: Ow
    } = Object, {
      hasOwnProperty: Ww
    } = Object.prototype;

    function Sw(ww, dw) {
      return function(xw, sw, Kw) {
        return ww(xw, sw, Kw) && dw(xw, sw, Kw)
      }
    }

    function Cw(ww) {
      return function(dw, xw, sw) {
        if (!dw || !xw || "object" !== typeof dw || "object" !== typeof xw) return ww(dw, xw, sw);
        const {
          cache: Kw
        } = sw, ow = Kw.get(dw), vw = Kw.get(xw);
        if (ow && vw) return ow === xw && vw === dw;
        Kw.set(dw, xw), Kw.set(xw, dw);
        const Ow = ww(dw, xw, sw);
        return Kw.delete(dw), Kw.delete(xw), Ow
      }
    }

    function Hw(ww) {
      return vw(ww).concat(Ow(ww))
    }
    const bw = Object.hasOwn || ((ww, dw) => Ww.call(ww, dw));

    function mw(ww, dw) {
      return ww === dw || !ww && !dw && ww !== ww && dw !== dw
    }
    const {
      getOwnPropertyDescriptor: Dw,
      keys: Yw
    } = Object;

    function tw(ww, dw) {
      return ww.byteLength === dw.byteLength && Uw(new Uint8Array(ww), new Uint8Array(dw))
    }

    function Mw(ww, dw, xw) {
      let sw = ww.length;
      if (dw.length !== sw) return !1;
      for (; sw-- > 0;)
        if (!xw.equals(ww[sw], dw[sw], sw, sw, ww, dw, xw)) return !1;
      return !0
    }

    function nw(ww, dw) {
      return ww.byteLength === dw.byteLength && Uw(new Uint8Array(ww.buffer, ww.byteOffset, ww.byteLength), new Uint8Array(dw.buffer, dw.byteOffset, dw.byteLength))
    }

    function Vw(ww, dw) {
      return mw(ww.getTime(), dw.getTime())
    }

    function Iw(ww, dw) {
      return ww.name === dw.name && ww.message === dw.message && ww.cause === dw.cause && ww.stack === dw.stack
    }

    function Nw(ww, dw) {
      return ww === dw
    }

    function Pw(ww, dw, xw) {
      const sw = ww.size;
      if (sw !== dw.size) return !1;
      if (!sw) return !0;
      const Kw = new Array(sw),
        ow = ww.entries();
      let vw, Ow, Ww = 0;
      for (;
        (vw = ow.next()) && !vw.done;) {
        const sw = dw.entries();
        let ow = !1,
          Sw = 0;
        for (;
          (Ow = sw.next()) && !Ow.done;) {
          if (Kw[Sw]) {
            Sw++;
            continue
          }
          const sw = vw.value,
            Cw = Ow.value;
          if (xw.equals(sw[0], Cw[0], Ww, Sw, ww, dw, xw) && xw.equals(sw[1], Cw[1], sw[0], Cw[0], ww, dw, xw)) {
            ow = Kw[Sw] = !0;
            break
          }
          Sw++
        }
        if (!ow) return !1;
        Ww++
      }
      return !0
    }
    const yw = mw;

    function Ew(ww, dw, xw) {
      const sw = Yw(ww);
      let Kw = sw.length;
      if (Yw(dw).length !== Kw) return !1;
      for (; Kw-- > 0;)
        if (!aw(ww, dw, xw, sw[Kw])) return !1;
      return !0
    }

    function fw(ww, dw, xw) {
      const sw = Hw(ww);
      let Kw, ow, vw, Ow = sw.length;
      if (Hw(dw).length !== Ow) return !1;
      for (; Ow-- > 0;) {
        if (Kw = sw[Ow], !aw(ww, dw, xw, Kw)) return !1;
        if (ow = Dw(ww, Kw), vw = Dw(dw, Kw), (ow || vw) && (!ow || !vw || ow.configurable !== vw.configurable || ow.enumerable !== vw.enumerable || ow.writable !== vw.writable)) return !1
      }
      return !0
    }

    function Jw(ww, dw) {
      return mw(ww.valueOf(), dw.valueOf())
    }

    function pw(ww, dw) {
      return ww.source === dw.source && ww.flags === dw.flags
    }

    function Tw(ww, dw, xw) {
      const sw = ww.size;
      if (sw !== dw.size) return !1;
      if (!sw) return !0;
      const Kw = new Array(sw),
        ow = ww.values();
      let vw, Ow;
      for (;
        (vw = ow.next()) && !vw.done;) {
        const sw = dw.values();
        let ow = !1,
          Ww = 0;
        for (;
          (Ow = sw.next()) && !Ow.done;) {
          if (!Kw[Ww] && xw.equals(vw.value, Ow.value, vw.value, Ow.value, ww, dw, xw)) {
            ow = Kw[Ww] = !0;
            break
          }
          Ww++
        }
        if (!ow) return !1
      }
      return !0
    }

    function Uw(ww, dw) {
      let xw = ww.byteLength;
      if (dw.byteLength !== xw || ww.byteOffset !== dw.byteOffset) return !1;
      for (; xw-- > 0;)
        if (ww[xw] !== dw[xw]) return !1;
      return !0
    }

    function iw(ww, dw) {
      return ww.hostname === dw.hostname && ww.pathname === dw.pathname && ww.protocol === dw.protocol && ww.port === dw.port && ww.hash === dw.hash && ww.username === dw.username && ww.password === dw.password
    }

    function aw(ww, dw, xw, sw) {
      return !("_owner" !== sw && "__o" !== sw && "__v" !== sw || !ww.$$typeof && !dw.$$typeof) || bw(dw, sw) && xw.equals(ww[sw], dw[sw], sw, sw, ww, dw, xw)
    }
    const Aw = {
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
      jw = Object.prototype.toString;

    function hw(ww) {
      let {
        areArrayBuffersEqual: dw,
        areArraysEqual: xw,
        areDataViewsEqual: sw,
        areDatesEqual: Kw,
        areErrorsEqual: ow,
        areFunctionsEqual: vw,
        areMapsEqual: Ow,
        areNumbersEqual: Ww,
        areObjectsEqual: Sw,
        arePrimitiveWrappersEqual: Cw,
        areRegExpsEqual: Hw,
        areSetsEqual: bw,
        areTypedArraysEqual: mw,
        areUrlsEqual: Dw,
        unknownTagComparators: Yw
      } = ww;
      return function(ww, tw, Mw) {
        if (ww === tw) return !0;
        if (null == ww || null == tw) return !1;
        const nw = typeof ww;
        if (nw !== typeof tw) return !1;
        if ("object" !== nw) return "number" === nw ? Ww(ww, tw, Mw) : "function" === nw && vw(ww, tw, Mw);
        const Vw = ww.constructor;
        if (Vw !== tw.constructor) return !1;
        if (Vw === Object) return Sw(ww, tw, Mw);
        if (Array.isArray(ww)) return xw(ww, tw, Mw);
        if (Vw === Date) return Kw(ww, tw, Mw);
        if (Vw === RegExp) return Hw(ww, tw, Mw);
        if (Vw === Map) return Ow(ww, tw, Mw);
        if (Vw === Set) return bw(ww, tw, Mw);
        const Iw = jw.call(ww);
        if ("[object Date]" === Iw) return Kw(ww, tw, Mw);
        if ("[object RegExp]" === Iw) return Hw(ww, tw, Mw);
        if ("[object Map]" === Iw) return Ow(ww, tw, Mw);
        if ("[object Set]" === Iw) return bw(ww, tw, Mw);
        if ("[object Object]" === Iw) return "function" !== typeof ww.then && "function" !== typeof tw.then && Sw(ww, tw, Mw);
        if ("[object URL]" === Iw) return Dw(ww, tw, Mw);
        if ("[object Error]" === Iw) return ow(ww, tw, Mw);
        if ("[object Arguments]" === Iw) return Sw(ww, tw, Mw);
        if (Aw[Iw]) return mw(ww, tw, Mw);
        if ("[object ArrayBuffer]" === Iw) return dw(ww, tw, Mw);
        if ("[object DataView]" === Iw) return sw(ww, tw, Mw);
        if ("[object Boolean]" === Iw || "[object Number]" === Iw || "[object String]" === Iw) return Cw(ww, tw, Mw);
        if (Yw) {
          let dw = Yw[Iw];
          if (!dw) {
            const xw = null != (Nw = ww) ? Nw[Symbol.toStringTag] : void 0;
            xw && (dw = Yw[xw])
          }
          if (dw) return dw(ww, tw, Mw)
        }
        var Nw;
        return !1
      }
    }
    const qw = uw();
    uw({
      strict: !0
    }), uw({
      circular: !0
    }), uw({
      circular: !0,
      strict: !0
    }), uw({
      createInternalComparator: () => mw
    }), uw({
      strict: !0,
      createInternalComparator: () => mw
    }), uw({
      circular: !0,
      createInternalComparator: () => mw
    }), uw({
      circular: !0,
      createInternalComparator: () => mw,
      strict: !0
    });

    function uw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: dw = !1,
        createInternalComparator: xw,
        createState: sw,
        strict: Kw = !1
      } = ww, ow = function(ww) {
        let {
          circular: dw,
          createCustomConfig: xw,
          strict: sw
        } = ww, Kw = {
          areArrayBuffersEqual: tw,
          areArraysEqual: sw ? fw : Mw,
          areDataViewsEqual: nw,
          areDatesEqual: Vw,
          areErrorsEqual: Iw,
          areFunctionsEqual: Nw,
          areMapsEqual: sw ? Sw(Pw, fw) : Pw,
          areNumbersEqual: yw,
          areObjectsEqual: sw ? fw : Ew,
          arePrimitiveWrappersEqual: Jw,
          areRegExpsEqual: pw,
          areSetsEqual: sw ? Sw(Tw, fw) : Tw,
          areTypedArraysEqual: sw ? Sw(Uw, fw) : Uw,
          areUrlsEqual: iw,
          unknownTagComparators: void 0
        };
        if (xw && (Kw = Object.assign({}, Kw, xw(Kw))), dw) {
          const ww = Cw(Kw.areArraysEqual),
            dw = Cw(Kw.areMapsEqual),
            xw = Cw(Kw.areObjectsEqual),
            sw = Cw(Kw.areSetsEqual);
          Kw = Object.assign({}, Kw, {
            areArraysEqual: ww,
            areMapsEqual: dw,
            areObjectsEqual: xw,
            areSetsEqual: sw
          })
        }
        return Kw
      }(ww), vw = hw(ow);
      var Ow;
      return function(ww) {
        let {
          circular: dw,
          comparator: xw,
          createState: sw,
          equals: Kw,
          strict: ow
        } = ww;
        if (sw) return function(ww, vw) {
          const {
            cache: Ow = (dw ? new WeakMap : void 0),
            meta: Ww
          } = sw();
          return xw(ww, vw, {
            cache: Ow,
            equals: Kw,
            meta: Ww,
            strict: ow
          })
        };
        if (dw) return function(ww, dw) {
          return xw(ww, dw, {
            cache: new WeakMap,
            equals: Kw,
            meta: void 0,
            strict: ow
          })
        };
        const vw = {
          cache: void 0,
          equals: Kw,
          meta: void 0,
          strict: ow
        };
        return function(ww, dw) {
          return xw(ww, dw, vw)
        }
      }({
        circular: dw,
        comparator: vw,
        createState: sw,
        equals: xw ? xw(vw) : (Ow = vw, function(ww, dw, xw, sw, Kw, ow, vw) {
          return Ow(ww, dw, vw)
        }),
        strict: Kw
      })
    }

    function rw(ww) {
      var dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        xw = -1;
      requestAnimationFrame((function sw(Kw) {
        xw < 0 && (xw = Kw), Kw - xw > dw ? (ww(Kw), xw = -1) : function(ww) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(ww)
        }(sw)
      }))
    }

    function lw(ww) {
      return lw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, lw(ww)
    }

    function kw(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || function(ww, dw) {
        if (!ww) return;
        if ("string" === typeof ww) return Qw(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === xw && ww.constructor && (xw = ww.constructor.name);
        if ("Map" === xw || "Set" === xw) return Array.from(ww);
        if ("Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw)) return Qw(ww, dw)
      }(ww) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Qw(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }

    function Rw() {
      var ww = function() {
          return null
        },
        dw = !1,
        xw = function xw(sw) {
          if (!dw) {
            if (Array.isArray(sw)) {
              if (!sw.length) return;
              var Kw = kw(sw),
                ow = Kw[0],
                vw = Kw.slice(1);
              return "number" === typeof ow ? void rw(xw.bind(null, vw), ow) : (xw(ow), void rw(xw.bind(null, vw)))
            }
            "object" === lw(sw) && ww(sw), "function" === typeof sw && sw()
          }
        };
      return {
        stop: function() {
          dw = !0
        },
        start: function(ww) {
          dw = !1, xw(ww)
        },
        subscribe: function(dw) {
          return ww = dw,
            function() {
              ww = function() {
                return null
              }
            }
        }
      }
    }

    function zw(ww) {
      return zw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, zw(ww)
    }

    function ew(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Gw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? ew(Object(xw), !0).forEach((function(dw) {
          Fw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : ew(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Fw(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" !== zw(ww) || null === ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" !== zw(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" === zw(dw) ? dw : String(dw)
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }
    var Zw = function(ww) {
        return ww
      },
      Xw = function(ww, dw) {
        return Object.keys(dw).reduce((function(xw, sw) {
          return Gw(Gw({}, xw), {}, Fw({}, sw, ww(sw, dw[sw])))
        }), {})
      },
      Bw = function(ww, dw, xw) {
        return ww.map((function(ww) {
          return "".concat((sw = ww, sw.replace(/([A-Z])/g, (function(ww) {
            return "-".concat(ww.toLowerCase())
          }))), " ").concat(dw, "ms ").concat(xw);
          var sw
        })).join(",")
      };

    function Lw(ww, dw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, dw) {
        var xw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != xw) {
          var sw, Kw, ow, vw, Ow = [],
            Ww = !0,
            Sw = !1;
          try {
            if (ow = (xw = xw.call(ww)).next, 0 === dw) {
              if (Object(xw) !== xw) return;
              Ww = !1
            } else
              for (; !(Ww = (sw = ow.call(xw)).done) && (Ow.push(sw.value), Ow.length !== dw); Ww = !0);
          } catch (ww) {
            Sw = !0, Kw = ww
          } finally {
            try {
              if (!Ww && null != xw.return && (vw = xw.return(), Object(vw) !== vw)) return
            } finally {
              if (Sw) throw Kw
            }
          }
          return Ow
        }
      }(ww, dw) || wd(ww, dw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function gw(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return dd(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || wd(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function wd(ww, dw) {
      if (ww) {
        if ("string" === typeof ww) return dd(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        return "Object" === xw && ww.constructor && (xw = ww.constructor.name), "Map" === xw || "Set" === xw ? Array.from(ww) : "Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw) ? dd(ww, dw) : void 0
      }
    }

    function dd(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }
    var xd = 1e-4,
      sd = function(ww, dw) {
        return [0, 3 * ww, 3 * dw - 6 * ww, 3 * ww - 3 * dw + 1]
      },
      Kd = function(ww, dw) {
        return ww.map((function(ww, xw) {
          return ww * Math.pow(dw, xw)
        })).reduce((function(ww, dw) {
          return ww + dw
        }))
      },
      od = function(ww, dw) {
        return function(xw) {
          var sw = sd(ww, dw);
          return Kd(sw, xw)
        }
      },
      vd = function() {
        for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
        var sw = dw[0],
          Kw = dw[1],
          ow = dw[2],
          vw = dw[3];
        if (1 === dw.length) switch (dw[0]) {
          case "linear":
            sw = 0, Kw = 0, ow = 1, vw = 1;
            break;
          case "ease":
            sw = .25, Kw = .1, ow = .25, vw = 1;
            break;
          case "ease-in":
            sw = .42, Kw = 0, ow = 1, vw = 1;
            break;
          case "ease-out":
            sw = .42, Kw = 0, ow = .58, vw = 1;
            break;
          case "ease-in-out":
            sw = 0, Kw = 0, ow = .58, vw = 1;
            break;
          default:
            var Ow = dw[0].split("(");
            if ("cubic-bezier" === Ow[0] && 4 === Ow[1].split(")")[0].split(",").length) {
              var Ww = Lw(Ow[1].split(")")[0].split(",").map((function(ww) {
                return parseFloat(ww)
              })), 4);
              sw = Ww[0], Kw = Ww[1], ow = Ww[2], vw = Ww[3]
            }
        } [sw, ow, Kw, vw].every((function(ww) {
          return "number" === typeof ww && ww >= 0 && ww <= 1
        }));
        var Sw, Cw, Hw = od(sw, ow),
          bw = od(Kw, vw),
          mw = (Sw = sw, Cw = ow, function(ww) {
            var dw = sd(Sw, Cw),
              xw = [].concat(gw(dw.map((function(ww, dw) {
                return ww * dw
              })).slice(1)), [0]);
            return Kd(xw, ww)
          }),
          Dw = function(ww) {
            for (var dw, xw = ww > 1 ? 1 : ww, sw = xw, Kw = 0; Kw < 8; ++Kw) {
              var ow = Hw(sw) - xw,
                vw = mw(sw);
              if (Math.abs(ow - xw) < xd || vw < xd) return bw(sw);
              sw = (dw = sw - ow / vw) > 1 ? 1 : dw < 0 ? 0 : dw
            }
            return bw(sw)
          };
        return Dw.isStepper = !1, Dw
      },
      Od = function() {
        for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
        var sw = dw[0];
        if ("string" === typeof sw) switch (sw) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return vd(sw);
          case "spring":
            return function() {
              var ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                dw = ww.stiff,
                xw = void 0 === dw ? 100 : dw,
                sw = ww.damping,
                Kw = void 0 === sw ? 8 : sw,
                ow = ww.dt,
                vw = void 0 === ow ? 17 : ow,
                Ow = function(ww, dw, sw) {
                  var ow = sw + (-(ww - dw) * xw - sw * Kw) * vw / 1e3,
                    Ow = sw * vw / 1e3 + ww;
                  return Math.abs(Ow - dw) < xd && Math.abs(ow) < xd ? [dw, 0] : [Ow, ow]
                };
              return Ow.isStepper = !0, Ow.dt = vw, Ow
            }();
          default:
            if ("cubic-bezier" === sw.split("(")[0]) return vd(sw)
        }
        return "function" === typeof sw ? sw : null
      };

    function Wd(ww) {
      return Wd = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Wd(ww)
    }

    function Sd(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return Yd(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || Dd(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Cd(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Hd(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Cd(Object(xw), !0).forEach((function(dw) {
          bd(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Cd(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function bd(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" !== Wd(ww) || null === ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" !== Wd(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" === Wd(dw) ? dw : String(dw)
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function md(ww, dw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, dw) {
        var xw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != xw) {
          var sw, Kw, ow, vw, Ow = [],
            Ww = !0,
            Sw = !1;
          try {
            if (ow = (xw = xw.call(ww)).next, 0 === dw) {
              if (Object(xw) !== xw) return;
              Ww = !1
            } else
              for (; !(Ww = (sw = ow.call(xw)).done) && (Ow.push(sw.value), Ow.length !== dw); Ww = !0);
          } catch (ww) {
            Sw = !0, Kw = ww
          } finally {
            try {
              if (!Ww && null != xw.return && (vw = xw.return(), Object(vw) !== vw)) return
            } finally {
              if (Sw) throw Kw
            }
          }
          return Ow
        }
      }(ww, dw) || Dd(ww, dw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Dd(ww, dw) {
      if (ww) {
        if ("string" === typeof ww) return Yd(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        return "Object" === xw && ww.constructor && (xw = ww.constructor.name), "Map" === xw || "Set" === xw ? Array.from(ww) : "Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw) ? Yd(ww, dw) : void 0
      }
    }

    function Yd(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }
    var td = function(ww, dw, xw) {
        return ww + (dw - ww) * xw
      },
      cd = function(ww) {
        return ww.from !== ww.to
      },
      Md = function ww(dw, xw, sw) {
        var Kw = Xw((function(ww, xw) {
          if (cd(xw)) {
            var sw = md(dw(xw.from, xw.to, xw.RJ), 2),
              Kw = sw[0],
              ow = sw[1];
            return Hd(Hd({}, xw), {}, {
              from: Kw,
              RJ: ow
            })
          }
          return xw
        }), xw);
        return sw < 1 ? Xw((function(ww, dw) {
          return cd(dw) ? Hd(Hd({}, dw), {}, {
            RJ: td(dw.RJ, Kw[ww].RJ, sw),
            from: td(dw.from, Kw[ww].from, sw)
          }) : dw
        }), xw) : ww(dw, Kw, sw - 1)
      };
    const nd = function(ww, dw, xw, sw, Kw) {
      var ow, vw, Ow, Ww, Sw = (ow = ww, vw = dw, [Object.keys(ow), Object.keys(vw)].reduce((function(ww, dw) {
          return ww.filter((function(ww) {
            return dw.includes(ww)
          }))
        }))),
        Cw = Sw.reduce((function(xw, sw) {
          return Hd(Hd({}, xw), {}, bd({}, sw, [ww[sw], dw[sw]]))
        }), {}),
        Hw = Sw.reduce((function(xw, sw) {
          return Hd(Hd({}, xw), {}, bd({}, sw, {
            from: ww[sw],
            RJ: 0,
            to: dw[sw]
          }))
        }), {}),
        bw = -1,
        mw = function() {
          return null
        };
      return mw = xw.isStepper ? function(sw) {
          Ow || (Ow = sw);
          var ow = (sw - Ow) / xw.dt;
          Hw = Md(xw, Hw, ow), Kw(Hd(Hd(Hd({}, ww), dw), Xw((function(ww, dw) {
            return dw.from
          }), Hw))), Ow = sw, Object.values(Hw).filter(cd).length && (bw = requestAnimationFrame(mw))
        } : function(ow) {
          Ww || (Ww = ow);
          var vw = (ow - Ww) / sw,
            Ow = Xw((function(ww, dw) {
              return td.apply(void 0, Sd(dw).concat([xw(vw)]))
            }), Cw);
          if (Kw(Hd(Hd(Hd({}, ww), dw), Ow)), vw < 1) bw = requestAnimationFrame(mw);
          else {
            var Sw = Xw((function(ww, dw) {
              return td.apply(void 0, Sd(dw).concat([xw(1)]))
            }), Cw);
            Kw(Hd(Hd(Hd({}, ww), dw), Sw))
          }
        },
        function() {
          return requestAnimationFrame(mw),
            function() {
              cancelAnimationFrame(bw)
            }
        }
    };

    function Vd(ww) {
      return Vd = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Vd(ww)
    }
    var Id = ["children", "ab", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function Nd(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw, sw, Kw = {},
          ow = Object.keys(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || (Kw[xw] = ww[xw]);
        return Kw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }

    function Pd(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return yd(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || function(ww, dw) {
        if (!ww) return;
        if ("string" === typeof ww) return yd(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === xw && ww.constructor && (xw = ww.constructor.name);
        if ("Map" === xw || "Set" === xw) return Array.from(ww);
        if ("Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw)) return yd(ww, dw)
      }(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function yd(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }

    function Ed(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function fd(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Ed(Object(xw), !0).forEach((function(dw) {
          Jd(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Ed(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Jd(ww, dw, xw) {
      return (dw = Td(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function pd(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, Td(sw.key), sw)
      }
    }

    function Td(ww) {
      var dw = function(ww, dw) {
        if ("object" !== Vd(ww) || null === ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" !== Vd(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" === Vd(dw) ? dw : String(dw)
    }

    function Ud(ww, dw) {
      return Ud = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, dw) {
        return ww.__proto__ = dw, ww
      }, Ud(ww, dw)
    }

    function Ad(ww) {
      var dw = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (ww) {
          return !1
        }
      }();
      return function() {
        var xw, sw = qd(ww);
        if (dw) {
          var Kw = qd(this).constructor;
          xw = Reflect.construct(sw, arguments, Kw)
        } else xw = sw.apply(this, arguments);
        return jd(this, xw)
      }
    }

    function jd(ww, dw) {
      if (dw && ("object" === Vd(dw) || "function" === typeof dw)) return dw;
      if (void 0 !== dw) throw new TypeError("Derived constructors may only return object or undefined");
      return hd(ww)
    }

    function hd(ww) {
      if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return ww
    }

    function qd(ww) {
      return qd = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, qd(ww)
    }
    var ud = function(ww) {
      ! function(ww, dw) {
        if ("function" !== typeof dw && null !== dw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(dw && dw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), dw && Ud(ww, dw)
      }(vw, ww);
      var dw, xw, Kw, ow = Ad(vw);

      function vw(ww, dw) {
        var xw;
        ! function(ww, dw) {
          if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
        }(this, vw);
        var sw = (xw = ow.call(this, ww, dw)).props,
          Kw = sw.isActive,
          Ow = sw.attributeName,
          Ww = sw.from,
          Sw = sw.to,
          Cw = sw.steps,
          Hw = sw.children,
          bw = sw.duration;
        if (xw.handleStyleChange = xw.handleStyleChange.bind(hd(xw)), xw.changeStyle = xw.changeStyle.bind(hd(xw)), !Kw || bw <= 0) return xw.state = {
          style: {}
        }, "function" === typeof Hw && (xw.state = {
          style: Sw
        }), jd(xw);
        if (Cw && Cw.length) xw.state = {
          style: Cw[0].style
        };
        else if (Ww) {
          if ("function" === typeof Hw) return xw.state = {
            style: Ww
          }, jd(xw);
          xw.state = {
            style: Ow ? Jd({}, Ow, Ww) : Ww
          }
        } else xw.state = {
          style: {}
        };
        return xw
      }
      return dw = vw, (xw = [{
        key: "componentDidMount",
        value: function() {
          var ww = this.props,
            dw = ww.isActive,
            xw = ww.canBegin;
          this.mounted = !0, dw && xw && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(ww) {
          var dw = this.props,
            xw = dw.isActive,
            sw = dw.canBegin,
            Kw = dw.attributeName,
            ow = dw.shouldReAnimate,
            vw = dw.to,
            Ow = dw.from,
            Ww = this.state.style;
          if (sw)
            if (xw) {
              if (!(qw(ww.to, vw) && ww.canBegin && ww.isActive)) {
                var Sw = !ww.canBegin || !ww.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var Cw = Sw || ow ? Ow : ww.to;
                if (this.state && Ww) {
                  var Hw = {
                    style: Kw ? Jd({}, Kw, Cw) : Cw
                  };
                  (Kw && Ww[Kw] !== Cw || !Kw && Ww !== Cw) && this.setState(Hw)
                }
                this.runAnimation(fd(fd({}, this.props), {}, {
                  from: Cw,
                  ab: 0
                }))
              }
            } else {
              var bw = {
                style: Kw ? Jd({}, Kw, vw) : vw
              };
              this.state && Ww && (Kw && Ww[Kw] !== vw || !Kw && Ww !== vw) && this.setState(bw)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var ww = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), ww && ww()
        }
      }, {
        key: "handleStyleChange",
        value: function(ww) {
          this.changeStyle(ww)
        }
      }, {
        key: "changeStyle",
        value: function(ww) {
          this.mounted && this.setState({
            style: ww
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(ww) {
          var dw = this,
            xw = ww.from,
            sw = ww.to,
            Kw = ww.duration,
            ow = ww.easing,
            vw = ww.ab,
            Ow = ww.onAnimationEnd,
            Ww = ww.onAnimationStart,
            Sw = nd(xw, sw, Od(ow), Kw, this.changeStyle);
          this.manager.start([Ww, vw, function() {
            dw.stopJSAnimation = Sw()
          }, Kw, Ow])
        }
      }, {
        key: "runStepAnimation",
        value: function(ww) {
          var dw = this,
            xw = ww.steps,
            sw = ww.ab,
            Kw = ww.onAnimationStart,
            ow = xw[0],
            vw = ow.style,
            Ow = ow.duration,
            Ww = void 0 === Ow ? 0 : Ow;
          return this.manager.start([Kw].concat(Pd(xw.reduce((function(ww, sw, Kw) {
            if (0 === Kw) return ww;
            var ow = sw.duration,
              vw = sw.easing,
              Ow = void 0 === vw ? "ease" : vw,
              Ww = sw.style,
              Sw = sw.properties,
              Cw = sw.onAnimationEnd,
              Hw = Kw > 0 ? xw[Kw - 1] : sw,
              bw = Sw || Object.keys(Ww);
            if ("function" === typeof Ow || "spring" === Ow) return [].concat(Pd(ww), [dw.runJSAnimation.bind(dw, {
              from: Hw.style,
              to: Ww,
              duration: ow,
              easing: Ow
            }), ow]);
            var mw = Bw(bw, ow, Ow),
              Dw = fd(fd(fd({}, Hw.style), Ww), {}, {
                transition: mw
              });
            return [].concat(Pd(ww), [Dw, ow, Cw]).filter(Zw)
          }), [vw, Math.max(Ww, sw)])), [ww.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(ww) {
          this.manager || (this.manager = Rw());
          var dw = ww.ab,
            xw = ww.duration,
            sw = ww.attributeName,
            Kw = ww.to,
            ow = ww.easing,
            vw = ww.onAnimationStart,
            Ow = ww.onAnimationEnd,
            Ww = ww.steps,
            Sw = ww.children,
            Cw = this.manager;
          if (this.unSubscribe = Cw.subscribe(this.handleStyleChange), "function" !== typeof ow && "function" !== typeof Sw && "spring" !== ow)
            if (Ww.length > 1) this.runStepAnimation(ww);
            else {
              var Hw = sw ? Jd({}, sw, Kw) : Kw,
                bw = Bw(Object.keys(Hw), xw, ow);
              Cw.start([vw, dw, fd(fd({}, Hw), {}, {
                transition: bw
              }), xw, Ow])
            }
          else this.runJSAnimation(ww)
        }
      }, {
        key: "render",
        value: function() {
          var ww = this.props,
            dw = ww.children,
            xw = (ww.ab, ww.duration),
            Kw = (ww.attributeName, ww.easing, ww.isActive),
            ow = (ww.steps, ww.from, ww.to, ww.canBegin, ww.onAnimationEnd, ww.shouldReAnimate, ww.onAnimationReStart, Nd(ww, Id)),
            vw = sw.Children.count(dw),
            Ow = this.state.style;
          if ("function" === typeof dw) return dw(Ow);
          if (!Kw || 0 === vw || xw <= 0) return dw;
          var Ww = function(ww) {
            var dw = ww.props,
              xw = dw.style,
              Kw = void 0 === xw ? {} : xw,
              vw = dw.className;
            return (0, sw.cloneElement)(ww, fd(fd({}, ow), {}, {
              style: fd(fd({}, Kw), Ow),
              className: vw
            }))
          };
          return 1 === vw ? Ww(sw.Children.only(dw)) : sw.createElement("div", null, sw.Children.map(dw, (function(ww) {
            return Ww(ww)
          })))
        }
      }]) && pd(dw.prototype, xw), Kw && pd(dw, Kw), Object.defineProperty(dw, "prototype", {
        writable: !1
      }), vw
    }(sw.PureComponent);
    ud.displayName = "Animate", ud.defaultProps = {
      ab: 0,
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
    }, ud.propTypes = {
      from: ow().oneOfType([ow().object, ow().string]),
      to: ow().oneOfType([ow().object, ow().string]),
      attributeName: ow().string,
      duration: ow().number,
      ab: ow().number,
      easing: ow().oneOfType([ow().string, ow().func]),
      steps: ow().arrayOf(ow().shape({
        duration: ow().number.isRequired,
        style: ow().object.isRequired,
        easing: ow().oneOfType([ow().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), ow().func]),
        properties: ow().arrayOf("string"),
        onAnimationEnd: ow().func
      })),
      children: ow().oneOfType([ow().node, ow().func]),
      isActive: ow().bool,
      canBegin: ow().bool,
      onAnimationEnd: ow().func,
      shouldReAnimate: ow().bool,
      onAnimationStart: ow().func,
      onAnimationReStart: ow().func
    };
    const rd = ud
  },
  10050: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => kw
    });
    var sw, Kw = xw(66),
      ow = xw(8788),
      vw = xw(9812),
      Ow = xw(8979),
      Ww = xw.n(Ow),
      Sw = xw(9850),
      Cw = xw.n(Sw),
      Hw = xw(9135),
      bw = xw.n(Hw),
      mw = xw(8904),
      Dw = xw.n(mw),
      Yw = xw(9892),
      tw = xw.n(Yw),
      Mw = xw(10046),
      nw = xw(9803),
      Vw = xw(9661),
      Iw = xw(9969),
      Nw = xw(9672),
      Pw = xw(8879),
      yw = xw(9828),
      Ew = xw(9143),
      fw = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      Jw = ["key"];

    function pw(ww) {
      return pw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, pw(ww)
    }

    function Tw(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, sw)) {
            if (dw.indexOf(sw) >= 0) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }

    function Uw() {
      return Uw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, Uw.apply(this, arguments)
    }

    function iw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function aw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? iw(Object(xw), !0).forEach((function(dw) {
          rw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : iw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Aw(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, lw(sw.key), sw)
      }
    }

    function jw(ww, dw, xw) {
      return dw = qw(dw),
        function(ww, dw) {
          if (dw && ("object" === pw(dw) || "function" === typeof dw)) return dw;
          if (void 0 !== dw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, hw() ? Reflect.construct(dw, xw || [], qw(ww).constructor) : dw.apply(ww, xw))
    }

    function hw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (hw = function() {
        return !!ww
      })()
    }

    function qw(ww) {
      return qw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, qw(ww)
    }

    function uw(ww, dw) {
      return uw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, dw) {
        return ww.__proto__ = dw, ww
      }, uw(ww, dw)
    }

    function rw(ww, dw, xw) {
      return (dw = lw(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function lw(ww) {
      var dw = function(ww, dw) {
        if ("object" != pw(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != pw(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == pw(dw) ? dw : dw + ""
    }
    var kw = function(ww) {
      function dw() {
        var ww;
        ! function(ww, dw) {
          if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
        }(this, dw);
        for (var xw = arguments.length, sw = new Array(xw), Kw = 0; Kw < xw; Kw++) sw[Kw] = arguments[Kw];
        return rw(ww = jw(this, dw, [].concat(sw)), "state", {
          isAnimationFinished: !0
        }), rw(ww, "id", (0, Pw.G)("recharts-area-")), rw(ww, "handleAnimationEnd", (function() {
          var dw = ww.props.onAnimationEnd;
          ww.setState({
            isAnimationFinished: !0
          }), Ww()(dw) && dw()
        })), rw(ww, "handleAnimationStart", (function() {
          var dw = ww.props.onAnimationStart;
          ww.setState({
            isAnimationFinished: !1
          }), Ww()(dw) && dw()
        })), ww
      }
      return function(ww, dw) {
        if ("function" !== typeof dw && null !== dw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(dw && dw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), dw && uw(ww, dw)
      }(dw, ww), xw = dw, sw = [{
        key: "renderDots",
        value: function(ww, xw, sw) {
          var ow = this.props.isAnimationActive,
            vw = this.state.isAnimationFinished;
          if (ow && !vw) return null;
          var Ow = this.props,
            Ww = Ow.dot,
            Sw = Ow.points,
            Cw = Ow.dataKey,
            Hw = (0, Ew.d)(this.props, !1),
            bw = (0, Ew.d)(Ww, !0),
            mw = Sw.map((function(ww, xw) {
              var sw = aw(aw(aw({
                key: "dot-".concat(xw),
                r: 3
              }, Hw), bw), {}, {
                index: xw,
                cx: ww.x,
                cy: ww.y,
                dataKey: Cw,
                value: ww.value,
                payload: ww.payload,
                points: Sw
              });
              return dw.renderDotItem(Ww, sw)
            })),
            Dw = {
              clipPath: ww ? "url(#clipPath-".concat(xw ? "" : "dots-").concat(sw, ")") : null
            };
          return Kw.createElement(Vw.b, Uw({
            className: "recharts-area-dots"
          }, Dw), mw)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(ww) {
          var dw = this.props,
            xw = dw.baseLine,
            sw = dw.points,
            ow = dw.strokeWidth,
            vw = sw[0].x,
            Ow = sw[sw.length - 1].x,
            Ww = ww * Math.abs(vw - Ow),
            Sw = Cw()(sw.map((function(ww) {
              return ww.y || 0
            })));
          return (0, Pw.C)(xw) && "number" === typeof xw ? Sw = Math.max(xw, Sw) : xw && Array.isArray(xw) && xw.length && (Sw = Math.max(Cw()(xw.map((function(ww) {
            return ww.y || 0
          }))), Sw)), (0, Pw.C)(Sw) ? Kw.createElement("rect", {
            x: vw < Ow ? vw : vw - Ww,
            y: 0,
            width: Ww,
            height: Math.floor(Sw + (ow ? parseInt("".concat(ow), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(ww) {
          var dw = this.props,
            xw = dw.baseLine,
            sw = dw.points,
            ow = dw.strokeWidth,
            vw = sw[0].y,
            Ow = sw[sw.length - 1].y,
            Ww = ww * Math.abs(vw - Ow),
            Sw = Cw()(sw.map((function(ww) {
              return ww.x || 0
            })));
          return (0, Pw.C)(xw) && "number" === typeof xw ? Sw = Math.max(xw, Sw) : xw && Array.isArray(xw) && xw.length && (Sw = Math.max(Cw()(xw.map((function(ww) {
            return ww.x || 0
          }))), Sw)), (0, Pw.C)(Sw) ? Kw.createElement("rect", {
            x: 0,
            y: vw < Ow ? vw : vw - Ww,
            width: Sw + (ow ? parseInt("".concat(ow), 10) : 1),
            height: Math.floor(Ww)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(ww) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(ww) : this.renderHorizontalRect(ww)
        }
      }, {
        key: "renderAreaStatically",
        value: function(ww, dw, xw, sw) {
          var ow = this.props,
            vw = ow.layout,
            Ow = ow.type,
            Ww = ow.stroke,
            Sw = ow.connectNulls,
            Cw = ow.isRange,
            Hw = (ow.ref, Tw(ow, fw));
          return Kw.createElement(Vw.b, {
            clipPath: xw ? "url(#clipPath-".concat(sw, ")") : null
          }, Kw.createElement(Mw.d, Uw({}, (0, Ew.d)(Hw, !0), {
            points: ww,
            connectNulls: Sw,
            type: Ow,
            baseLine: dw,
            layout: vw,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== Ww && Kw.createElement(Mw.d, Uw({}, (0, Ew.d)(this.props, !1), {
            className: "recharts-area-curve",
            layout: vw,
            type: Ow,
            connectNulls: Sw,
            fill: "none",
            points: ww
          })), "none" !== Ww && Cw && Kw.createElement(Mw.d, Uw({}, (0, Ew.d)(this.props, !1), {
            className: "recharts-area-curve",
            layout: vw,
            type: Ow,
            connectNulls: Sw,
            fill: "none",
            points: dw
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(ww, dw) {
          var xw = this,
            sw = this.props,
            ow = sw.points,
            Ow = sw.baseLine,
            Ww = sw.isAnimationActive,
            Sw = sw.animationBegin,
            Cw = sw.animationDuration,
            Hw = sw.animationEasing,
            mw = sw.animationId,
            Yw = this.state,
            tw = Yw.prevPoints,
            Mw = Yw.prevBaseLine;
          return Kw.createElement(vw.b, {
            ab: Sw,
            duration: Cw,
            isActive: Ww,
            easing: Hw,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(mw),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(sw) {
            var vw = sw.t;
            if (tw) {
              var Ww, Sw = tw.length / ow.length,
                Cw = ow.map((function(ww, dw) {
                  var xw = Math.floor(dw * Sw);
                  if (tw[xw]) {
                    var sw = tw[xw],
                      Kw = (0, Pw.v)(sw.x, ww.x),
                      ow = (0, Pw.v)(sw.y, ww.y);
                    return aw(aw({}, ww), {}, {
                      x: Kw(vw),
                      y: ow(vw)
                    })
                  }
                  return ww
                }));
              return Ww = (0, Pw.C)(Ow) && "number" === typeof Ow ? (0, Pw.v)(Mw, Ow)(vw) : bw()(Ow) || Dw()(Ow) ? (0, Pw.v)(Mw, 0)(vw) : Ow.map((function(ww, dw) {
                var xw = Math.floor(dw * Sw);
                if (Mw[xw]) {
                  var sw = Mw[xw],
                    Kw = (0, Pw.v)(sw.x, ww.x),
                    ow = (0, Pw.v)(sw.y, ww.y);
                  return aw(aw({}, ww), {}, {
                    x: Kw(vw),
                    y: ow(vw)
                  })
                }
                return ww
              })), xw.renderAreaStatically(Cw, Ww, ww, dw)
            }
            return Kw.createElement(Vw.b, null, Kw.createElement("defs", null, Kw.createElement("clipPath", {
              id: "animationClipPath-".concat(dw)
            }, xw.renderClipRect(vw))), Kw.createElement(Vw.b, {
              clipPath: "url(#animationClipPath-".concat(dw, ")")
            }, xw.renderAreaStatically(ow, Ow, ww, dw)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(ww, dw) {
          var xw = this.props,
            sw = xw.points,
            Kw = xw.baseLine,
            ow = xw.isAnimationActive,
            vw = this.state,
            Ow = vw.prevPoints,
            Ww = vw.prevBaseLine,
            Sw = vw.totalLength;
          return ow && sw && sw.length && (!Ow && Sw > 0 || !tw()(Ow, sw) || !tw()(Ww, Kw)) ? this.renderAreaWithAnimation(ww, dw) : this.renderAreaStatically(sw, Kw, ww, dw)
        }
      }, {
        key: "render",
        value: function() {
          var ww, dw = this.props,
            xw = dw.hide,
            sw = dw.dot,
            vw = dw.points,
            Ow = dw.className,
            Ww = dw.top,
            Sw = dw.left,
            Cw = dw.xAxis,
            Hw = dw.yAxis,
            mw = dw.width,
            Dw = dw.height,
            Yw = dw.isAnimationActive,
            tw = dw.id;
          if (xw || !vw || !vw.length) return null;
          var Mw = this.state.isAnimationFinished,
            nw = 1 === vw.length,
            Nw = (0, ow.c)("recharts-area", Ow),
            Pw = Cw && Cw.allowDataOverflow,
            yw = Hw && Hw.allowDataOverflow,
            fw = Pw || yw,
            Jw = bw()(tw) ? this.id : tw,
            pw = null !== (ww = (0, Ew.d)(sw, !1)) && void 0 !== ww ? ww : {
              r: 3,
              strokeWidth: 2
            },
            Tw = pw.r,
            Uw = void 0 === Tw ? 3 : Tw,
            iw = pw.strokeWidth,
            aw = void 0 === iw ? 2 : iw,
            Aw = ((0, Ew.p)(sw) ? sw : {}).clipDot,
            jw = void 0 === Aw || Aw,
            hw = 2 * Uw + aw;
          return Kw.createElement(Vw.b, {
            className: Nw
          }, Pw || yw ? Kw.createElement("defs", null, Kw.createElement("clipPath", {
            id: "clipPath-".concat(Jw)
          }, Kw.createElement("rect", {
            x: Pw ? Sw : Sw - mw / 2,
            y: yw ? Ww : Ww - Dw / 2,
            width: Pw ? mw : 2 * mw,
            height: yw ? Dw : 2 * Dw
          })), !jw && Kw.createElement("clipPath", {
            id: "clipPath-dots-".concat(Jw)
          }, Kw.createElement("rect", {
            x: Sw - hw / 2,
            y: Ww - hw / 2,
            width: mw + hw,
            height: Dw + hw
          }))) : null, nw ? null : this.renderArea(fw, Jw), (sw || nw) && this.renderDots(fw, jw, Jw), (!Yw || Mw) && Iw.d.renderCallByParent(this.props, vw))
        }
      }], Ow = [{
        key: "getDerivedStateFromProps",
        value: function(ww, dw) {
          return ww.animationId !== dw.prevAnimationId ? {
            prevAnimationId: ww.animationId,
            curPoints: ww.points,
            curBaseLine: ww.baseLine,
            prevPoints: dw.curPoints,
            prevBaseLine: dw.curBaseLine
          } : ww.points !== dw.curPoints || ww.baseLine !== dw.curBaseLine ? {
            curPoints: ww.points,
            curBaseLine: ww.baseLine
          } : null
        }
      }], sw && Aw(xw.prototype, sw), Ow && Aw(xw, Ow), Object.defineProperty(xw, "prototype", {
        writable: !1
      }), xw;
      var xw, sw, Ow
    }(Kw.PureComponent);
    sw = kw, rw(kw, "displayName", "Area"), rw(kw, "defaultProps", {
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
      isAnimationActive: !Nw.d.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), rw(kw, "getBaseValue", (function(ww, dw, xw, sw) {
      var Kw = ww.layout,
        ow = ww.baseValue,
        vw = dw.props.baseValue,
        Ow = null !== vw && void 0 !== vw ? vw : ow;
      if ((0, Pw.C)(Ow) && "number" === typeof Ow) return Ow;
      var Ww = "horizontal" === Kw ? sw : xw,
        Sw = Ww.scale.domain();
      if ("number" === Ww.type) {
        var Cw = Math.max(Sw[0], Sw[1]),
          Hw = Math.min(Sw[0], Sw[1]);
        return "dataMin" === Ow ? Hw : "dataMax" === Ow || Cw < 0 ? Cw : Math.max(Math.min(Sw[0], Sw[1]), 0)
      }
      return "dataMin" === Ow ? Sw[0] : "dataMax" === Ow ? Sw[1] : Sw[0]
    })), rw(kw, "getComposedData", (function(ww) {
      var dw, xw = ww.props,
        Kw = ww.item,
        ow = ww.xAxis,
        vw = ww.yAxis,
        Ow = ww.xAxisTicks,
        Ww = ww.yAxisTicks,
        Sw = ww.bandSize,
        Cw = ww.dataKey,
        Hw = ww.stackedData,
        bw = ww.dataStartIndex,
        mw = ww.displayedData,
        Dw = ww.offset,
        Yw = xw.layout,
        tw = Hw && Hw.length,
        Mw = sw.getBaseValue(xw, Kw, ow, vw),
        nw = "horizontal" === Yw,
        Vw = !1,
        Iw = mw.map((function(ww, dw) {
          var xw;
          tw ? xw = Hw[bw + dw] : (xw = (0, yw.fb)(ww, Cw), Array.isArray(xw) ? Vw = !0 : xw = [Mw, xw]);
          var sw = null == xw[1] || tw && null == (0, yw.fb)(ww, Cw);
          return nw ? {
            x: (0, yw.G)({
              axis: ow,
              ticks: Ow,
              bandSize: Sw,
              entry: ww,
              index: dw
            }),
            y: sw ? null : vw.scale(xw[1]),
            value: xw,
            payload: ww
          } : {
            x: sw ? null : ow.scale(xw[1]),
            y: (0, yw.G)({
              axis: vw,
              ticks: Ww,
              bandSize: Sw,
              entry: ww,
              index: dw
            }),
            value: xw,
            payload: ww
          }
        }));
      return dw = tw || Vw ? Iw.map((function(ww) {
        var dw = Array.isArray(ww.value) ? ww.value[0] : null;
        return nw ? {
          x: ww.x,
          y: null != dw && null != ww.y ? vw.scale(dw) : null
        } : {
          x: null != dw ? ow.scale(dw) : null,
          y: ww.y
        }
      })) : nw ? vw.scale(Mw) : ow.scale(Mw), aw({
        points: Iw,
        baseLine: dw,
        layout: Yw,
        isRange: Vw
      }, Dw)
    })), rw(kw, "renderDotItem", (function(ww, dw) {
      var xw;
      if (Kw.isValidElement(ww)) xw = Kw.cloneElement(ww, dw);
      else if (Ww()(ww)) xw = ww(dw);
      else {
        var sw = (0, ow.c)("recharts-area-dot", "boolean" !== typeof ww ? ww.className : ""),
          vw = dw.key,
          Ow = Tw(dw, Jw);
        xw = Kw.createElement(nw.e, Uw({}, Ow, {
          key: vw,
          className: sw
        }))
      }
      return xw
    }))
  },
  9957: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Gw
    });
    var sw = xw(66),
      Kw = xw(8788),
      ow = xw(9812),
      vw = xw(9892),
      Ow = xw.n(vw),
      Ww = xw(9135),
      Sw = xw.n(Ww),
      Cw = xw(9661),
      Hw = xw(9905),
      bw = xw(9960),
      mw = xw(9969),
      Dw = xw(8879),
      Yw = xw(9143),
      tw = xw(9672),
      Mw = xw(9828),
      nw = xw(9175),
      Vw = xw(9650),
      Iw = xw(9979),
      Nw = ["x", "y"];

    function Pw(ww) {
      return Pw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Pw(ww)
    }

    function yw() {
      return yw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, yw.apply(this, arguments)
    }

    function Ew(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function fw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Ew(Object(xw), !0).forEach((function(dw) {
          Jw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Ew(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Jw(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != Pw(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != Pw(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Pw(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function pw(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, sw)) {
            if (dw.indexOf(sw) >= 0) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }

    function Tw(ww, dw) {
      var xw = ww.x,
        sw = ww.y,
        Kw = pw(ww, Nw),
        ow = "".concat(xw),
        vw = parseInt(ow, 10),
        Ow = "".concat(sw),
        Ww = parseInt(Ow, 10),
        Sw = "".concat(dw.height || Kw.height),
        Cw = parseInt(Sw, 10),
        Hw = "".concat(dw.width || Kw.width),
        bw = parseInt(Hw, 10);
      return fw(fw(fw(fw(fw({}, dw), Kw), vw ? {
        x: vw
      } : {}), Ww ? {
        y: Ww
      } : {}), {}, {
        height: Cw,
        width: bw,
        name: dw.name,
        radius: dw.radius
      })
    }

    function Uw(ww) {
      return sw.createElement(Iw.d, yw({
        shapeType: "rectangle",
        propTransformer: Tw,
        activeClassName: "recharts-active-bar"
      }, ww))
    }
    var iw, aw = ["value", "background"];

    function Aw(ww) {
      return Aw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Aw(ww)
    }

    function jw(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, sw)) {
            if (dw.indexOf(sw) >= 0) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }

    function hw() {
      return hw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, hw.apply(this, arguments)
    }

    function qw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function uw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? qw(Object(xw), !0).forEach((function(dw) {
          zw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : qw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function rw(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, ew(sw.key), sw)
      }
    }

    function lw(ww, dw, xw) {
      return dw = Qw(dw),
        function(ww, dw) {
          if (dw && ("object" === Aw(dw) || "function" === typeof dw)) return dw;
          if (void 0 !== dw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, kw() ? Reflect.construct(dw, xw || [], Qw(ww).constructor) : dw.apply(ww, xw))
    }

    function kw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (kw = function() {
        return !!ww
      })()
    }

    function Qw(ww) {
      return Qw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, Qw(ww)
    }

    function Rw(ww, dw) {
      return Rw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, dw) {
        return ww.__proto__ = dw, ww
      }, Rw(ww, dw)
    }

    function zw(ww, dw, xw) {
      return (dw = ew(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function ew(ww) {
      var dw = function(ww, dw) {
        if ("object" != Aw(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != Aw(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == Aw(dw) ? dw : dw + ""
    }
    var Gw = function(ww) {
      function dw() {
        var ww;
        ! function(ww, dw) {
          if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
        }(this, dw);
        for (var xw = arguments.length, sw = new Array(xw), Kw = 0; Kw < xw; Kw++) sw[Kw] = arguments[Kw];
        return zw(ww = lw(this, dw, [].concat(sw)), "state", {
          isAnimationFinished: !1
        }), zw(ww, "id", (0, Dw.G)("recharts-bar-")), zw(ww, "handleAnimationEnd", (function() {
          var dw = ww.props.onAnimationEnd;
          ww.setState({
            isAnimationFinished: !0
          }), dw && dw()
        })), zw(ww, "handleAnimationStart", (function() {
          var dw = ww.props.onAnimationStart;
          ww.setState({
            isAnimationFinished: !1
          }), dw && dw()
        })), ww
      }
      return function(ww, dw) {
        if ("function" !== typeof dw && null !== dw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(dw && dw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), dw && Rw(ww, dw)
      }(dw, ww), xw = dw, vw = [{
        key: "renderRectanglesStatically",
        value: function(ww) {
          var dw = this,
            xw = this.props,
            Kw = xw.shape,
            ow = xw.dataKey,
            vw = xw.activeIndex,
            Ow = xw.activeBar,
            Ww = (0, Yw.d)(this.props, !1);
          return ww && ww.map((function(ww, xw) {
            var Sw = xw === vw,
              Hw = Sw ? Ow : Kw,
              bw = uw(uw(uw({}, Ww), ww), {}, {
                isActive: Sw,
                option: Hw,
                index: xw,
                dataKey: ow,
                onAnimationStart: dw.handleAnimationStart,
                onAnimationEnd: dw.handleAnimationEnd
              });
            return sw.createElement(Cw.b, hw({
              className: "recharts-bar-rectangle"
            }, (0, nw.p)(dw.props, ww, xw), {
              key: "rectangle-".concat(null === ww || void 0 === ww ? void 0 : ww.x, "-").concat(null === ww || void 0 === ww ? void 0 : ww.y, "-").concat(null === ww || void 0 === ww ? void 0 : ww.value, "-").concat(xw)
            }), sw.createElement(Uw, bw))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var ww = this,
            dw = this.props,
            xw = dw.data,
            Kw = dw.layout,
            vw = dw.isAnimationActive,
            Ow = dw.animationBegin,
            Ww = dw.animationDuration,
            Sw = dw.animationEasing,
            Hw = dw.animationId,
            bw = this.state.prevData;
          return sw.createElement(ow.b, {
            ab: Ow,
            duration: Ww,
            isActive: vw,
            easing: Sw,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(Hw),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(dw) {
            var ow = dw.t,
              vw = xw.map((function(ww, dw) {
                var xw = bw && bw[dw];
                if (xw) {
                  var sw = (0, Dw.v)(xw.x, ww.x),
                    vw = (0, Dw.v)(xw.y, ww.y),
                    Ow = (0, Dw.v)(xw.width, ww.width),
                    Ww = (0, Dw.v)(xw.height, ww.height);
                  return uw(uw({}, ww), {}, {
                    x: sw(ow),
                    y: vw(ow),
                    width: Ow(ow),
                    height: Ww(ow)
                  })
                }
                if ("horizontal" === Kw) {
                  var Sw = (0, Dw.v)(0, ww.height)(ow);
                  return uw(uw({}, ww), {}, {
                    y: ww.y + ww.height - Sw,
                    height: Sw
                  })
                }
                var Cw = (0, Dw.v)(0, ww.width)(ow);
                return uw(uw({}, ww), {}, {
                  width: Cw
                })
              }));
            return sw.createElement(Cw.b, null, ww.renderRectanglesStatically(vw))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var ww = this.props,
            dw = ww.data,
            xw = ww.isAnimationActive,
            sw = this.state.prevData;
          return !(xw && dw && dw.length) || sw && Ow()(sw, dw) ? this.renderRectanglesStatically(dw) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var ww = this,
            dw = this.props,
            xw = dw.data,
            Kw = dw.dataKey,
            ow = dw.activeIndex,
            vw = (0, Yw.d)(this.props.background, !1);
          return xw.map((function(dw, xw) {
            dw.value;
            var Ow = dw.background,
              Ww = jw(dw, aw);
            if (!Ow) return null;
            var Sw = uw(uw(uw(uw(uw({}, Ww), {}, {
              fill: "#eee"
            }, Ow), vw), (0, nw.p)(ww.props, dw, xw)), {}, {
              onAnimationStart: ww.handleAnimationStart,
              onAnimationEnd: ww.handleAnimationEnd,
              dataKey: Kw,
              index: xw,
              className: "recharts-bar-background-rectangle"
            });
            return sw.createElement(Uw, hw({
              key: "background-bar-".concat(xw),
              option: ww.props.background,
              isActive: xw === ow
            }, Sw))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(ww, dw) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var xw = this.props,
            Kw = xw.data,
            ow = xw.xAxis,
            vw = xw.yAxis,
            Ow = xw.layout,
            Ww = xw.children,
            Sw = (0, Yw.g)(Ww, Hw.e);
          if (!Sw) return null;
          var bw = "vertical" === Ow ? Kw[0].height / 2 : Kw[0].width / 2,
            mw = function(ww, dw) {
              var xw = Array.isArray(ww.value) ? ww.value[1] : ww.value;
              return {
                x: ww.x,
                y: ww.y,
                value: xw,
                errorVal: (0, Mw.fb)(ww, dw)
              }
            },
            Dw = {
              clipPath: ww ? "url(#clipPath-".concat(dw, ")") : null
            };
          return sw.createElement(Cw.b, Dw, Sw.map((function(ww) {
            return sw.cloneElement(ww, {
              key: "error-bar-".concat(dw, "-").concat(ww.props.dataKey),
              data: Kw,
              xAxis: ow,
              yAxis: vw,
              layout: Ow,
              offset: bw,
              dataPointFormatter: mw
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var ww = this.props,
            dw = ww.hide,
            xw = ww.data,
            ow = ww.className,
            vw = ww.xAxis,
            Ow = ww.yAxis,
            Ww = ww.left,
            Hw = ww.top,
            bw = ww.width,
            Dw = ww.height,
            Yw = ww.isAnimationActive,
            tw = ww.background,
            Mw = ww.id;
          if (dw || !xw || !xw.length) return null;
          var nw = this.state.isAnimationFinished,
            Vw = (0, Kw.c)("recharts-bar", ow),
            Iw = vw && vw.allowDataOverflow,
            Nw = Ow && Ow.allowDataOverflow,
            Pw = Iw || Nw,
            yw = Sw()(Mw) ? this.id : Mw;
          return sw.createElement(Cw.b, {
            className: Vw
          }, Iw || Nw ? sw.createElement("defs", null, sw.createElement("clipPath", {
            id: "clipPath-".concat(yw)
          }, sw.createElement("rect", {
            x: Iw ? Ww : Ww - bw / 2,
            y: Nw ? Hw : Hw - Dw / 2,
            width: Iw ? bw : 2 * bw,
            height: Nw ? Dw : 2 * Dw
          }))) : null, sw.createElement(Cw.b, {
            className: "recharts-bar-rectangles",
            clipPath: Pw ? "url(#clipPath-".concat(yw, ")") : null
          }, tw ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(Pw, yw), (!Yw || nw) && mw.d.renderCallByParent(this.props, xw))
        }
      }], Ww = [{
        key: "getDerivedStateFromProps",
        value: function(ww, dw) {
          return ww.animationId !== dw.prevAnimationId ? {
            prevAnimationId: ww.animationId,
            curData: ww.data,
            prevData: dw.curData
          } : ww.data !== dw.curData ? {
            curData: ww.data
          } : null
        }
      }], vw && rw(xw.prototype, vw), Ww && rw(xw, Ww), Object.defineProperty(xw, "prototype", {
        writable: !1
      }), xw;
      var xw, vw, Ww
    }(sw.PureComponent);
    iw = Gw, zw(Gw, "displayName", "Bar"), zw(Gw, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !tw.d.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), zw(Gw, "getComposedData", (function(ww) {
      var dw = ww.props,
        xw = ww.item,
        sw = ww.barPosition,
        Kw = ww.bandSize,
        ow = ww.xAxis,
        vw = ww.yAxis,
        Ow = ww.xAxisTicks,
        Ww = ww.yAxisTicks,
        Sw = ww.stackedData,
        Cw = ww.dataStartIndex,
        Hw = ww.displayedData,
        mw = ww.offset,
        tw = (0, Mw.s)(sw, xw);
      if (!tw) return null;
      var nw = dw.layout,
        Iw = xw.type.defaultProps,
        Nw = void 0 !== Iw ? uw(uw({}, Iw), xw.props) : xw.props,
        Pw = Nw.dataKey,
        yw = Nw.children,
        Ew = Nw.minPointSize,
        fw = "horizontal" === nw ? vw : ow,
        Jw = Sw ? fw.scale.domain() : null,
        pw = (0, Mw.B)({
          numericAxis: fw
        }),
        Tw = (0, Yw.g)(yw, bw.c),
        Uw = Hw.map((function(ww, dw) {
          var sw, Hw, bw, mw, Yw, Iw;
          Sw ? sw = (0, Mw.sb)(Sw[Cw + dw], Jw) : (sw = (0, Mw.fb)(ww, Pw), Array.isArray(sw) || (sw = [pw, sw]));
          var Nw = function(ww) {
            var dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(xw, sw) {
              if ("number" === typeof ww) return ww;
              var Kw = (0, Dw.C)(xw) || (0, Dw.w)(xw);
              return Kw ? ww(xw, sw) : (Kw || (0, Vw.e)(!1), dw)
            }
          }(Ew, iw.defaultProps.minPointSize)(sw[1], dw);
          if ("horizontal" === nw) {
            var yw, fw = [vw.scale(sw[0]), vw.scale(sw[1])],
              Uw = fw[0],
              aw = fw[1];
            Hw = (0, Mw.C)({
              axis: ow,
              ticks: Ow,
              bandSize: Kw,
              offset: tw.offset,
              entry: ww,
              index: dw
            }), bw = null !== (yw = null !== aw && void 0 !== aw ? aw : Uw) && void 0 !== yw ? yw : void 0, mw = tw.size;
            var Aw = Uw - aw;
            if (Yw = Number.isNaN(Aw) ? 0 : Aw, Iw = {
                x: Hw,
                y: vw.y,
                width: mw,
                height: vw.height
              }, Math.abs(Nw) > 0 && Math.abs(Yw) < Math.abs(Nw)) {
              var jw = (0, Dw.E)(Yw || Nw) * (Math.abs(Nw) - Math.abs(Yw));
              bw -= jw, Yw += jw
            }
          } else {
            var hw = [ow.scale(sw[0]), ow.scale(sw[1])],
              qw = hw[0],
              rw = hw[1];
            if (Hw = qw, bw = (0, Mw.C)({
                axis: vw,
                ticks: Ww,
                bandSize: Kw,
                offset: tw.offset,
                entry: ww,
                index: dw
              }), mw = rw - qw, Yw = tw.size, Iw = {
                x: ow.x,
                y: bw,
                width: ow.width,
                height: Yw
              }, Math.abs(Nw) > 0 && Math.abs(mw) < Math.abs(Nw)) mw += (0, Dw.E)(mw || Nw) * (Math.abs(Nw) - Math.abs(mw))
          }
          return uw(uw(uw({}, ww), {}, {
            x: Hw,
            y: bw,
            width: mw,
            height: Yw,
            value: Sw ? sw : sw[1],
            payload: ww,
            background: Iw
          }, Tw && Tw[dw] && Tw[dw].props), {}, {
            tooltipPayload: [(0, Mw.db)(xw, ww)],
            tooltipPosition: {
              x: Hw + mw / 2,
              y: bw + Yw / 2
            }
          })
        }));
      return uw({
        data: Uw,
        layout: nw
      }, mw)
    }))
  },
  10065: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Aw
    });
    var sw = xw(66),
      Kw = xw(8979),
      ow = xw.n(Kw),
      vw = xw(8917),
      Ow = xw.n(vw),
      Ww = xw(8788),
      Sw = xw(9168),
      Cw = xw(9661),
      Hw = xw(9818),
      bw = xw(9918),
      mw = xw(8879),
      Dw = xw(9175),
      Yw = xw(9143),
      tw = xw(10070),
      Mw = ["viewBox"],
      nw = ["viewBox"],
      Vw = ["ticks"];

    function Iw(ww) {
      return Iw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Iw(ww)
    }

    function Nw() {
      return Nw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, Nw.apply(this, arguments)
    }

    function Pw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function yw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Pw(Object(xw), !0).forEach((function(dw) {
          iw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Pw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Ew(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, sw)) {
            if (dw.indexOf(sw) >= 0) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }

    function fw(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, aw(sw.key), sw)
      }
    }

    function Jw(ww, dw, xw) {
      return dw = Tw(dw),
        function(ww, dw) {
          if (dw && ("object" === Iw(dw) || "function" === typeof dw)) return dw;
          if (void 0 !== dw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, pw() ? Reflect.construct(dw, xw || [], Tw(ww).constructor) : dw.apply(ww, xw))
    }

    function pw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (pw = function() {
        return !!ww
      })()
    }

    function Tw(ww) {
      return Tw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, Tw(ww)
    }

    function Uw(ww, dw) {
      return Uw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, dw) {
        return ww.__proto__ = dw, ww
      }, Uw(ww, dw)
    }

    function iw(ww, dw, xw) {
      return (dw = aw(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function aw(ww) {
      var dw = function(ww, dw) {
        if ("object" != Iw(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != Iw(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == Iw(dw) ? dw : dw + ""
    }
    var Aw = function(ww) {
      function dw(ww) {
        var xw;
        return function(ww, dw) {
          if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
        }(this, dw), (xw = Jw(this, dw, [ww])).state = {
          fontSize: "",
          letterSpacing: ""
        }, xw
      }
      return function(ww, dw) {
        if ("function" !== typeof dw && null !== dw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(dw && dw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), dw && Uw(ww, dw)
      }(dw, ww), xw = dw, vw = [{
        key: "renderTickItem",
        value: function(ww, dw, xw) {
          var Kw = (0, Ww.c)(dw.className, "recharts-cartesian-axis-tick-value");
          return sw.isValidElement(ww) ? sw.cloneElement(ww, yw(yw({}, dw), {}, {
            className: Kw
          })) : ow()(ww) ? ww(yw(yw({}, dw), {}, {
            className: Kw
          })) : sw.createElement(Hw.c, Nw({}, dw, {
            className: "recharts-cartesian-axis-tick-value"
          }), xw)
        }
      }], (Kw = [{
        key: "shouldComponentUpdate",
        value: function(ww, dw) {
          var xw = ww.viewBox,
            sw = Ew(ww, Mw),
            Kw = this.props,
            ow = Kw.viewBox,
            vw = Ew(Kw, nw);
          return !(0, Sw.b)(xw, ow) || !(0, Sw.b)(sw, vw) || !(0, Sw.b)(dw, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var ww = this.layerReference;
          if (ww) {
            var dw = ww.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            dw && this.setState({
              fontSize: window.getComputedStyle(dw).fontSize,
              letterSpacing: window.getComputedStyle(dw).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(ww) {
          var dw, xw, sw, Kw, ow, vw, Ow = this.props,
            Ww = Ow.x,
            Sw = Ow.y,
            Cw = Ow.width,
            Hw = Ow.height,
            bw = Ow.orientation,
            Dw = Ow.tickSize,
            Yw = Ow.mirror,
            tw = Ow.tickMargin,
            Mw = Yw ? -1 : 1,
            nw = ww.tickSize || Dw,
            Vw = (0, mw.C)(ww.tickCoord) ? ww.tickCoord : ww.coordinate;
          switch (bw) {
            case "top":
              dw = xw = ww.coordinate, vw = (sw = (Kw = Sw + +!Yw * Hw) - Mw * nw) - Mw * tw, ow = Vw;
              break;
            case "left":
              sw = Kw = ww.coordinate, ow = (dw = (xw = Ww + +!Yw * Cw) - Mw * nw) - Mw * tw, vw = Vw;
              break;
            case "right":
              sw = Kw = ww.coordinate, ow = (dw = (xw = Ww + +Yw * Cw) + Mw * nw) + Mw * tw, vw = Vw;
              break;
            default:
              dw = xw = ww.coordinate, vw = (sw = (Kw = Sw + +Yw * Hw) + Mw * nw) + Mw * tw, ow = Vw
          }
          return {
            line: {
              x1: dw,
              y1: sw,
              x2: xw,
              y2: Kw
            },
            rb: {
              x: ow,
              y: vw
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var ww, dw = this.props,
            xw = dw.orientation,
            sw = dw.mirror;
          switch (xw) {
            case "left":
              ww = sw ? "start" : "end";
              break;
            case "right":
              ww = sw ? "end" : "start";
              break;
            default:
              ww = "middle"
          }
          return ww
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var ww = this.props,
            dw = ww.orientation,
            xw = ww.mirror,
            sw = "end";
          switch (dw) {
            case "left":
            case "right":
              sw = "middle";
              break;
            case "top":
              sw = xw ? "start" : "end";
              break;
            default:
              sw = xw ? "end" : "start"
          }
          return sw
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var ww = this.props,
            dw = ww.x,
            xw = ww.y,
            Kw = ww.width,
            ow = ww.height,
            vw = ww.orientation,
            Sw = ww.mirror,
            Cw = ww.axisLine,
            Hw = yw(yw(yw({}, (0, Yw.d)(this.props, !1)), (0, Yw.d)(Cw, !1)), {}, {
              fill: "none"
            });
          if ("top" === vw || "bottom" === vw) {
            var bw = +("top" === vw && !Sw || "bottom" === vw && Sw);
            Hw = yw(yw({}, Hw), {}, {
              x1: dw,
              y1: xw + bw * ow,
              x2: dw + Kw,
              y2: xw + bw * ow
            })
          } else {
            var mw = +("left" === vw && !Sw || "right" === vw && Sw);
            Hw = yw(yw({}, Hw), {}, {
              x1: dw + mw * Kw,
              y1: xw,
              x2: dw + mw * Kw,
              y2: xw + ow
            })
          }
          return sw.createElement("line", Nw({}, Hw, {
            className: (0, Ww.c)("recharts-cartesian-axis-line", Ow()(Cw, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(ww, xw, Kw) {
          var vw = this,
            Sw = this.props,
            Hw = Sw.tickLine,
            bw = Sw.stroke,
            mw = Sw.rb,
            Mw = Sw.tickFormatter,
            nw = Sw.unit,
            Vw = (0, tw.b)(yw(yw({}, this.props), {}, {
              ticks: ww
            }), xw, Kw),
            Iw = this.getTickTextAnchor(),
            Pw = this.getTickVerticalAnchor(),
            Ew = (0, Yw.d)(this.props, !1),
            fw = (0, Yw.d)(mw, !1),
            Jw = yw(yw({}, Ew), {}, {
              fill: "none"
            }, (0, Yw.d)(Hw, !1)),
            pw = Vw.map((function(ww, xw) {
              var Kw = vw.getTickLineCoord(ww),
                Sw = Kw.line,
                Yw = Kw.rb,
                tw = yw(yw(yw(yw({
                  textAnchor: Iw,
                  verticalAnchor: Pw
                }, Ew), {}, {
                  stroke: "none",
                  fill: bw
                }, fw), Yw), {}, {
                  index: xw,
                  payload: ww,
                  visibleTicksCount: Vw.length,
                  tickFormatter: Mw
                });
              return sw.createElement(Cw.b, Nw({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(ww.value, "-").concat(ww.coordinate, "-").concat(ww.tickCoord)
              }, (0, Dw.p)(vw.props, ww, xw)), Hw && sw.createElement("line", Nw({}, Jw, Sw, {
                className: (0, Ww.c)("recharts-cartesian-axis-tick-line", Ow()(Hw, "className"))
              })), mw && dw.renderTickItem(mw, tw, "".concat(ow()(Mw) ? Mw(ww.value, xw) : ww.value).concat(nw || "")))
            }));
          return sw.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, pw)
        }
      }, {
        key: "render",
        value: function() {
          var ww = this,
            dw = this.props,
            xw = dw.axisLine,
            Kw = dw.width,
            vw = dw.height,
            Ow = dw.ticksGenerator,
            Sw = dw.className;
          if (dw.hide) return null;
          var Hw = this.props,
            mw = Hw.ticks,
            Dw = Ew(Hw, Vw),
            Yw = mw;
          return ow()(Ow) && (Yw = mw && mw.length > 0 ? Ow(this.props) : Ow(Dw)), Kw <= 0 || vw <= 0 || !Yw || !Yw.length ? null : sw.createElement(Cw.b, {
            className: (0, Ww.c)("recharts-cartesian-axis", Sw),
            ref: function(dw) {
              ww.layerReference = dw
            }
          }, xw && this.renderAxisLine(), this.renderTicks(Yw, this.state.fontSize, this.state.letterSpacing), bw.e.renderCallByParent(this.props))
        }
      }]) && fw(xw.prototype, Kw), vw && fw(xw, vw), Object.defineProperty(xw, "prototype", {
        writable: !1
      }), xw;
      var xw, Kw, vw
    }(sw.Component);
    iw(Aw, "displayName", "CartesianAxis"), iw(Aw, "defaultProps", {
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
      rb: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  10080: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => iw
    });
    var sw = xw(66),
      Kw = xw(8979),
      ow = xw.n(Kw),
      vw = xw(9139),
      Ow = xw(8879),
      Ww = xw(9143),
      Sw = xw(9828),
      Cw = xw(10070),
      Hw = xw(10065),
      bw = xw(10018),
      mw = ["x1", "y1", "x2", "y2", "key"],
      Dw = ["offset"];

    function Yw(ww) {
      return Yw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Yw(ww)
    }

    function tw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Mw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? tw(Object(xw), !0).forEach((function(dw) {
          nw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : tw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function nw(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != Yw(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != Yw(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Yw(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Vw() {
      return Vw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, Vw.apply(this, arguments)
    }

    function Iw(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, sw)) {
            if (dw.indexOf(sw) >= 0) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }
    var Nw = function(ww) {
      var dw = ww.fill;
      if (!dw || "none" === dw) return null;
      var xw = ww.fillOpacity,
        Kw = ww.x,
        ow = ww.y,
        vw = ww.width,
        Ow = ww.height,
        Ww = ww.ry;
      return sw.createElement("rect", {
        x: Kw,
        y: ow,
        ry: Ww,
        width: vw,
        height: Ow,
        stroke: "none",
        fill: dw,
        fillOpacity: xw,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function Pw(ww, dw) {
      var xw;
      if (sw.isValidElement(ww)) xw = sw.cloneElement(ww, dw);
      else if (ow()(ww)) xw = ww(dw);
      else {
        var Kw = dw.x1,
          vw = dw.y1,
          Ow = dw.x2,
          Sw = dw.y2,
          Cw = dw.key,
          Hw = Iw(dw, mw),
          bw = (0, Ww.d)(Hw, !1),
          Yw = (bw.offset, Iw(bw, Dw));
        xw = sw.createElement("line", Vw({}, Yw, {
          x1: Kw,
          y1: vw,
          x2: Ow,
          y2: Sw,
          fill: "none",
          key: Cw
        }))
      }
      return xw
    }

    function yw(ww) {
      var dw = ww.x,
        xw = ww.width,
        Kw = ww.horizontal,
        ow = void 0 === Kw || Kw,
        vw = ww.horizontalPoints;
      if (!ow || !vw || !vw.length) return null;
      var Ow = vw.map((function(sw, Kw) {
        var vw = Mw(Mw({}, ww), {}, {
          x1: dw,
          y1: sw,
          x2: dw + xw,
          y2: sw,
          key: "line-".concat(Kw),
          index: Kw
        });
        return Pw(ow, vw)
      }));
      return sw.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, Ow)
    }

    function Ew(ww) {
      var dw = ww.y,
        xw = ww.height,
        Kw = ww.vertical,
        ow = void 0 === Kw || Kw,
        vw = ww.verticalPoints;
      if (!ow || !vw || !vw.length) return null;
      var Ow = vw.map((function(sw, Kw) {
        var vw = Mw(Mw({}, ww), {}, {
          x1: sw,
          y1: dw,
          x2: sw,
          y2: dw + xw,
          key: "line-".concat(Kw),
          index: Kw
        });
        return Pw(ow, vw)
      }));
      return sw.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, Ow)
    }

    function fw(ww) {
      var dw = ww.horizontalFill,
        xw = ww.fillOpacity,
        Kw = ww.x,
        ow = ww.y,
        vw = ww.width,
        Ow = ww.height,
        Ww = ww.horizontalPoints,
        Sw = ww.horizontal;
      if (!(void 0 === Sw || Sw) || !dw || !dw.length) return null;
      var Cw = Ww.map((function(ww) {
        return Math.round(ww + ow - ow)
      })).sort((function(ww, dw) {
        return ww - dw
      }));
      ow !== Cw[0] && Cw.unshift(0);
      var Hw = Cw.map((function(ww, Ww) {
        var Sw = !Cw[Ww + 1] ? ow + Ow - ww : Cw[Ww + 1] - ww;
        if (Sw <= 0) return null;
        var Hw = Ww % dw.length;
        return sw.createElement("rect", {
          key: "react-".concat(Ww),
          y: ww,
          x: Kw,
          height: Sw,
          width: vw,
          stroke: "none",
          fill: dw[Hw],
          fillOpacity: xw,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return sw.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, Hw)
    }

    function Jw(ww) {
      var dw = ww.vertical,
        xw = void 0 === dw || dw,
        Kw = ww.verticalFill,
        ow = ww.fillOpacity,
        vw = ww.x,
        Ow = ww.y,
        Ww = ww.width,
        Sw = ww.height,
        Cw = ww.verticalPoints;
      if (!xw || !Kw || !Kw.length) return null;
      var Hw = Cw.map((function(ww) {
        return Math.round(ww + vw - vw)
      })).sort((function(ww, dw) {
        return ww - dw
      }));
      vw !== Hw[0] && Hw.unshift(0);
      var bw = Hw.map((function(ww, dw) {
        var xw = !Hw[dw + 1] ? vw + Ww - ww : Hw[dw + 1] - ww;
        if (xw <= 0) return null;
        var Cw = dw % Kw.length;
        return sw.createElement("rect", {
          key: "react-".concat(dw),
          x: ww,
          y: Ow,
          width: xw,
          height: Sw,
          stroke: "none",
          fill: Kw[Cw],
          fillOpacity: ow,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return sw.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, bw)
    }
    var pw = function(ww, dw) {
        var xw = ww.xAxis,
          sw = ww.width,
          Kw = ww.height,
          ow = ww.offset;
        return (0, Sw.K)((0, Cw.b)(Mw(Mw(Mw({}, Hw.b.defaultProps), xw), {}, {
          ticks: (0, Sw.$)(xw, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: sw,
            height: Kw
          }
        })), ow.left, ow.left + ow.width, dw)
      },
      Tw = function(ww, dw) {
        var xw = ww.yAxis,
          sw = ww.width,
          Kw = ww.height,
          ow = ww.offset;
        return (0, Sw.K)((0, Cw.b)(Mw(Mw(Mw({}, Hw.b.defaultProps), xw), {}, {
          ticks: (0, Sw.$)(xw, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: sw,
            height: Kw
          }
        })), ow.top, ow.top + ow.height, dw)
      },
      Uw = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function iw(ww) {
      var dw, xw, Kw, Ww, Sw, Cw, Hw = (0, bw.m)(),
        mw = (0, bw.j)(),
        Dw = (0, bw.r)(),
        tw = Mw(Mw({}, ww), {}, {
          stroke: null !== (dw = ww.stroke) && void 0 !== dw ? dw : Uw.stroke,
          fill: null !== (xw = ww.fill) && void 0 !== xw ? xw : Uw.fill,
          horizontal: null !== (Kw = ww.horizontal) && void 0 !== Kw ? Kw : Uw.horizontal,
          horizontalFill: null !== (Ww = ww.horizontalFill) && void 0 !== Ww ? Ww : Uw.horizontalFill,
          vertical: null !== (Sw = ww.vertical) && void 0 !== Sw ? Sw : Uw.vertical,
          verticalFill: null !== (Cw = ww.verticalFill) && void 0 !== Cw ? Cw : Uw.verticalFill,
          x: (0, Ow.C)(ww.x) ? ww.x : Dw.left,
          y: (0, Ow.C)(ww.y) ? ww.y : Dw.top,
          width: (0, Ow.C)(ww.width) ? ww.width : Dw.width,
          height: (0, Ow.C)(ww.height) ? ww.height : Dw.height
        }),
        nw = tw.x,
        Iw = tw.y,
        Pw = tw.width,
        iw = tw.height,
        aw = tw.syncWithTicks,
        Aw = tw.horizontalValues,
        jw = tw.verticalValues,
        hw = (0, bw.i)(),
        qw = (0, bw.B)();
      if (!(0, Ow.C)(Pw) || Pw <= 0 || !(0, Ow.C)(iw) || iw <= 0 || !(0, Ow.C)(nw) || nw !== +nw || !(0, Ow.C)(Iw) || Iw !== +Iw) return null;
      var uw = tw.verticalCoordinatesGenerator || pw,
        rw = tw.horizontalCoordinatesGenerator || Tw,
        lw = tw.horizontalPoints,
        kw = tw.verticalPoints;
      if ((!lw || !lw.length) && ow()(rw)) {
        var Qw = Aw && Aw.length,
          Rw = rw({
            yAxis: qw ? Mw(Mw({}, qw), {}, {
              ticks: Qw ? Aw : qw.ticks
            }) : void 0,
            width: Hw,
            height: mw,
            offset: Dw
          }, !!Qw || aw);
        (0, vw.e)(Array.isArray(Rw), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(Yw(Rw), "]")), Array.isArray(Rw) && (lw = Rw)
      }
      if ((!kw || !kw.length) && ow()(uw)) {
        var zw = jw && jw.length,
          ew = uw({
            xAxis: hw ? Mw(Mw({}, hw), {}, {
              ticks: zw ? jw : hw.ticks
            }) : void 0,
            width: Hw,
            height: mw,
            offset: Dw
          }, !!zw || aw);
        (0, vw.e)(Array.isArray(ew), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(Yw(ew), "]")), Array.isArray(ew) && (kw = ew)
      }
      return sw.createElement("g", {
        className: "recharts-cartesian-grid"
      }, sw.createElement(Nw, {
        fill: tw.fill,
        fillOpacity: tw.fillOpacity,
        x: tw.x,
        y: tw.y,
        width: tw.width,
        height: tw.height,
        ry: tw.ry
      }), sw.createElement(yw, Vw({}, tw, {
        offset: Dw,
        horizontalPoints: lw,
        xAxis: hw,
        yAxis: qw
      })), sw.createElement(Ew, Vw({}, tw, {
        offset: Dw,
        verticalPoints: kw,
        xAxis: hw,
        yAxis: qw
      })), sw.createElement(fw, Vw({}, tw, {
        horizontalPoints: lw
      })), sw.createElement(Jw, Vw({}, tw, {
        verticalPoints: kw
      })))
    }
    iw.displayName = "CartesianGrid"
  },
  9905: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Iw
    });
    var sw = xw(66),
      Kw = xw(9650),
      ow = xw(9661),
      vw = xw(9143),
      Ow = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function Ww(ww) {
      return Ww = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Ww(ww)
    }

    function Sw() {
      return Sw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, Sw.apply(this, arguments)
    }

    function Cw(ww, dw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, dw) {
        var xw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != xw) {
          var sw, Kw, ow, vw, Ow = [],
            Ww = !0,
            Sw = !1;
          try {
            if (ow = (xw = xw.call(ww)).next, 0 === dw) {
              if (Object(xw) !== xw) return;
              Ww = !1
            } else
              for (; !(Ww = (sw = ow.call(xw)).done) && (Ow.push(sw.value), Ow.length !== dw); Ww = !0);
          } catch (ww) {
            Sw = !0, Kw = ww
          } finally {
            try {
              if (!Ww && null != xw.return && (vw = xw.return(), Object(vw) !== vw)) return
            } finally {
              if (Sw) throw Kw
            }
          }
          return Ow
        }
      }(ww, dw) || function(ww, dw) {
        if (!ww) return;
        if ("string" === typeof ww) return Hw(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === xw && ww.constructor && (xw = ww.constructor.name);
        if ("Map" === xw || "Set" === xw) return Array.from(ww);
        if ("Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw)) return Hw(ww, dw)
      }(ww, dw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Hw(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }

    function bw(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, sw)) {
            if (dw.indexOf(sw) >= 0) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }

    function mw(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, Vw(sw.key), sw)
      }
    }

    function Dw(ww, dw, xw) {
      return dw = tw(dw),
        function(ww, dw) {
          if (dw && ("object" === Ww(dw) || "function" === typeof dw)) return dw;
          if (void 0 !== dw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, Yw() ? Reflect.construct(dw, xw || [], tw(ww).constructor) : dw.apply(ww, xw))
    }

    function Yw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (Yw = function() {
        return !!ww
      })()
    }

    function tw(ww) {
      return tw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, tw(ww)
    }

    function Mw(ww, dw) {
      return Mw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, dw) {
        return ww.__proto__ = dw, ww
      }, Mw(ww, dw)
    }

    function nw(ww, dw, xw) {
      return (dw = Vw(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Vw(ww) {
      var dw = function(ww, dw) {
        if ("object" != Ww(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != Ww(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == Ww(dw) ? dw : dw + ""
    }
    var Iw = function(ww) {
      function dw() {
        return function(ww, dw) {
          if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
        }(this, dw), Dw(this, dw, arguments)
      }
      return function(ww, dw) {
        if ("function" !== typeof dw && null !== dw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(dw && dw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), dw && Mw(ww, dw)
      }(dw, ww), xw = dw, (Ww = [{
        key: "render",
        value: function() {
          var ww = this.props,
            dw = ww.offset,
            xw = ww.layout,
            Ww = ww.width,
            Hw = ww.dataKey,
            mw = ww.data,
            Dw = ww.dataPointFormatter,
            Yw = ww.xAxis,
            tw = ww.yAxis,
            Mw = bw(ww, Ow),
            nw = (0, vw.d)(Mw, !1);
          "x" === this.props.direction && "number" !== Yw.type && (0, Kw.e)(!1);
          var Vw = mw.map((function(ww) {
            var Kw = Dw(ww, Hw),
              vw = Kw.x,
              Ow = Kw.y,
              bw = Kw.value,
              mw = Kw.errorVal;
            if (!mw) return null;
            var Mw, Vw, Iw = [];
            if (Array.isArray(mw)) {
              var Nw = Cw(mw, 2);
              Mw = Nw[0], Vw = Nw[1]
            } else Mw = Vw = mw;
            if ("vertical" === xw) {
              var Pw = Yw.scale,
                yw = Ow + dw,
                Ew = yw + Ww,
                fw = yw - Ww,
                Jw = Pw(bw - Mw),
                pw = Pw(bw + Vw);
              Iw.push({
                x1: pw,
                y1: Ew,
                x2: pw,
                y2: fw
              }), Iw.push({
                x1: Jw,
                y1: yw,
                x2: pw,
                y2: yw
              }), Iw.push({
                x1: Jw,
                y1: Ew,
                x2: Jw,
                y2: fw
              })
            } else if ("horizontal" === xw) {
              var Tw = tw.scale,
                Uw = vw + dw,
                iw = Uw - Ww,
                aw = Uw + Ww,
                Aw = Tw(bw - Mw),
                jw = Tw(bw + Vw);
              Iw.push({
                x1: iw,
                y1: jw,
                x2: aw,
                y2: jw
              }), Iw.push({
                x1: Uw,
                y1: Aw,
                x2: Uw,
                y2: jw
              }), Iw.push({
                x1: iw,
                y1: Aw,
                x2: aw,
                y2: Aw
              })
            }
            return sw.createElement(ow.b, Sw({
              className: "recharts-errorBar",
              key: "bar-".concat(Iw.map((function(ww) {
                return "".concat(ww.x1, "-").concat(ww.x2, "-").concat(ww.y1, "-").concat(ww.y2)
              })))
            }, nw), Iw.map((function(ww) {
              return sw.createElement("line", Sw({}, ww, {
                key: "line-".concat(ww.x1, "-").concat(ww.x2, "-").concat(ww.y1, "-").concat(ww.y2)
              }))
            })))
          }));
          return sw.createElement(ow.b, {
            className: "recharts-errorBars"
          }, Vw)
        }
      }]) && mw(xw.prototype, Ww), Hw && mw(xw, Hw), Object.defineProperty(xw, "prototype", {
        writable: !1
      }), xw;
      var xw, Ww, Hw
    }(sw.Component);
    nw(Iw, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), nw(Iw, "displayName", "ErrorBar")
  },
  10052: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => rw
    });
    var sw = xw(66),
      Kw = xw(9812),
      ow = xw(8979),
      vw = xw.n(ow),
      Ow = xw(9135),
      Ww = xw.n(Ow),
      Sw = xw(9892),
      Cw = xw.n(Sw),
      Hw = xw(8788),
      bw = xw(10046),
      mw = xw(9803),
      Dw = xw(9661),
      Yw = xw(9969),
      tw = xw(9905),
      Mw = xw(8879),
      nw = xw(9143),
      Vw = xw(9672),
      Iw = xw(9828),
      Nw = ["type", "layout", "connectNulls", "ref"],
      Pw = ["key"];

    function yw(ww) {
      return yw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, yw(ww)
    }

    function Ew(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, sw)) {
            if (dw.indexOf(sw) >= 0) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }

    function fw() {
      return fw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, fw.apply(this, arguments)
    }

    function Jw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function pw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Jw(Object(xw), !0).forEach((function(dw) {
          qw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Jw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Tw(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return Uw(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || function(ww, dw) {
        if (!ww) return;
        if ("string" === typeof ww) return Uw(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === xw && ww.constructor && (xw = ww.constructor.name);
        if ("Map" === xw || "Set" === xw) return Array.from(ww);
        if ("Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw)) return Uw(ww, dw)
      }(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Uw(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }

    function iw(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, uw(sw.key), sw)
      }
    }

    function aw(ww, dw, xw) {
      return dw = jw(dw),
        function(ww, dw) {
          if (dw && ("object" === yw(dw) || "function" === typeof dw)) return dw;
          if (void 0 !== dw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, Aw() ? Reflect.construct(dw, xw || [], jw(ww).constructor) : dw.apply(ww, xw))
    }

    function Aw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (Aw = function() {
        return !!ww
      })()
    }

    function jw(ww) {
      return jw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, jw(ww)
    }

    function hw(ww, dw) {
      return hw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, dw) {
        return ww.__proto__ = dw, ww
      }, hw(ww, dw)
    }

    function qw(ww, dw, xw) {
      return (dw = uw(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function uw(ww) {
      var dw = function(ww, dw) {
        if ("object" != yw(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != yw(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == yw(dw) ? dw : dw + ""
    }
    var rw = function(ww) {
      function dw() {
        var ww;
        ! function(ww, dw) {
          if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
        }(this, dw);
        for (var xw = arguments.length, sw = new Array(xw), Kw = 0; Kw < xw; Kw++) sw[Kw] = arguments[Kw];
        return qw(ww = aw(this, dw, [].concat(sw)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), qw(ww, "generateSimpleStrokeDasharray", (function(ww, dw) {
          return "".concat(dw, "px ").concat(ww - dw, "px")
        })), qw(ww, "getStrokeDasharray", (function(xw, sw, Kw) {
          var ow = Kw.reduce((function(ww, dw) {
            return ww + dw
          }));
          if (!ow) return ww.generateSimpleStrokeDasharray(sw, xw);
          for (var vw = Math.floor(xw / ow), Ow = xw % ow, Ww = sw - xw, Sw = [], Cw = 0, Hw = 0; Cw < Kw.length; Hw += Kw[Cw], ++Cw)
            if (Hw + Kw[Cw] > Ow) {
              Sw = [].concat(Tw(Kw.slice(0, Cw)), [Ow - Hw]);
              break
            } var bw = Sw.length % 2 === 0 ? [0, Ww] : [Ww];
          return [].concat(Tw(dw.repeat(Kw, vw)), Tw(Sw), bw).map((function(ww) {
            return "".concat(ww, "px")
          })).join(", ")
        })), qw(ww, "id", (0, Mw.G)("recharts-line-")), qw(ww, "pathRef", (function(dw) {
          ww.mainCurve = dw
        })), qw(ww, "handleAnimationEnd", (function() {
          ww.setState({
            isAnimationFinished: !0
          }), ww.props.onAnimationEnd && ww.props.onAnimationEnd()
        })), qw(ww, "handleAnimationStart", (function() {
          ww.setState({
            isAnimationFinished: !1
          }), ww.props.onAnimationStart && ww.props.onAnimationStart()
        })), ww
      }
      return function(ww, dw) {
        if ("function" !== typeof dw && null !== dw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(dw && dw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), dw && hw(ww, dw)
      }(dw, ww), xw = dw, ow = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var ww = this.getTotalLength();
            this.setState({
              totalLength: ww
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var ww = this.getTotalLength();
            ww !== this.state.totalLength && this.setState({
              totalLength: ww
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var ww = this.mainCurve;
          try {
            return ww && ww.getTotalLength && ww.getTotalLength() || 0
          } catch (dw) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(ww, dw) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var xw = this.props,
            Kw = xw.points,
            ow = xw.xAxis,
            vw = xw.yAxis,
            Ow = xw.layout,
            Ww = xw.children,
            Sw = (0, nw.g)(Ww, tw.e);
          if (!Sw) return null;
          var Cw = function(ww, dw) {
              return {
                x: ww.x,
                y: ww.y,
                value: ww.value,
                errorVal: (0, Iw.fb)(ww.payload, dw)
              }
            },
            Hw = {
              clipPath: ww ? "url(#clipPath-".concat(dw, ")") : null
            };
          return sw.createElement(Dw.b, Hw, Sw.map((function(ww) {
            return sw.cloneElement(ww, {
              key: "bar-".concat(ww.props.dataKey),
              data: Kw,
              xAxis: ow,
              yAxis: vw,
              layout: Ow,
              dataPointFormatter: Cw
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(ww, xw, Kw) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var ow = this.props,
            vw = ow.dot,
            Ow = ow.points,
            Ww = ow.dataKey,
            Sw = (0, nw.d)(this.props, !1),
            Cw = (0, nw.d)(vw, !0),
            Hw = Ow.map((function(ww, xw) {
              var sw = pw(pw(pw({
                key: "dot-".concat(xw),
                r: 3
              }, Sw), Cw), {}, {
                index: xw,
                cx: ww.x,
                cy: ww.y,
                value: ww.value,
                dataKey: Ww,
                payload: ww.payload,
                points: Ow
              });
              return dw.renderDotItem(vw, sw)
            })),
            bw = {
              clipPath: ww ? "url(#clipPath-".concat(xw ? "" : "dots-").concat(Kw, ")") : null
            };
          return sw.createElement(Dw.b, fw({
            className: "recharts-line-dots",
            key: "dots"
          }, bw), Hw)
        }
      }, {
        key: "renderCurveStatically",
        value: function(ww, dw, xw, Kw) {
          var ow = this.props,
            vw = ow.type,
            Ow = ow.layout,
            Ww = ow.connectNulls,
            Sw = (ow.ref, Ew(ow, Nw)),
            Cw = pw(pw(pw({}, (0, nw.d)(Sw, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: dw ? "url(#clipPath-".concat(xw, ")") : null,
              points: ww
            }, Kw), {}, {
              type: vw,
              layout: Ow,
              connectNulls: Ww
            });
          return sw.createElement(bw.d, fw({}, Cw, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(ww, dw) {
          var xw = this,
            ow = this.props,
            vw = ow.points,
            Ow = ow.strokeDasharray,
            Ww = ow.isAnimationActive,
            Sw = ow.animationBegin,
            Cw = ow.animationDuration,
            Hw = ow.animationEasing,
            bw = ow.animationId,
            mw = ow.animateNewValues,
            Dw = ow.width,
            Yw = ow.height,
            tw = this.state,
            nw = tw.prevPoints,
            Vw = tw.totalLength;
          return sw.createElement(Kw.b, {
            ab: Sw,
            duration: Cw,
            isActive: Ww,
            easing: Hw,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(bw),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(sw) {
            var Kw = sw.t;
            if (nw) {
              var ow = nw.length / vw.length,
                Ww = vw.map((function(ww, dw) {
                  var xw = Math.floor(dw * ow);
                  if (nw[xw]) {
                    var sw = nw[xw],
                      vw = (0, Mw.v)(sw.x, ww.x),
                      Ow = (0, Mw.v)(sw.y, ww.y);
                    return pw(pw({}, ww), {}, {
                      x: vw(Kw),
                      y: Ow(Kw)
                    })
                  }
                  if (mw) {
                    var Ww = (0, Mw.v)(2 * Dw, ww.x),
                      Sw = (0, Mw.v)(Yw / 2, ww.y);
                    return pw(pw({}, ww), {}, {
                      x: Ww(Kw),
                      y: Sw(Kw)
                    })
                  }
                  return pw(pw({}, ww), {}, {
                    x: ww.x,
                    y: ww.y
                  })
                }));
              return xw.renderCurveStatically(Ww, ww, dw)
            }
            var Sw, Cw = (0, Mw.v)(0, Vw)(Kw);
            if (Ow) {
              var Hw = "".concat(Ow).split(/[,\s]+/gim).map((function(ww) {
                return parseFloat(ww)
              }));
              Sw = xw.getStrokeDasharray(Cw, Vw, Hw)
            } else Sw = xw.generateSimpleStrokeDasharray(Vw, Cw);
            return xw.renderCurveStatically(vw, ww, dw, {
              strokeDasharray: Sw
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(ww, dw) {
          var xw = this.props,
            sw = xw.points,
            Kw = xw.isAnimationActive,
            ow = this.state,
            vw = ow.prevPoints,
            Ow = ow.totalLength;
          return Kw && sw && sw.length && (!vw && Ow > 0 || !Cw()(vw, sw)) ? this.renderCurveWithAnimation(ww, dw) : this.renderCurveStatically(sw, ww, dw)
        }
      }, {
        key: "render",
        value: function() {
          var ww, dw = this.props,
            xw = dw.hide,
            Kw = dw.dot,
            ow = dw.points,
            vw = dw.className,
            Ow = dw.xAxis,
            Sw = dw.yAxis,
            Cw = dw.top,
            bw = dw.left,
            mw = dw.width,
            tw = dw.height,
            Mw = dw.isAnimationActive,
            Vw = dw.id;
          if (xw || !ow || !ow.length) return null;
          var Iw = this.state.isAnimationFinished,
            Nw = 1 === ow.length,
            Pw = (0, Hw.c)("recharts-line", vw),
            yw = Ow && Ow.allowDataOverflow,
            Ew = Sw && Sw.allowDataOverflow,
            fw = yw || Ew,
            Jw = Ww()(Vw) ? this.id : Vw,
            pw = null !== (ww = (0, nw.d)(Kw, !1)) && void 0 !== ww ? ww : {
              r: 3,
              strokeWidth: 2
            },
            Tw = pw.r,
            Uw = void 0 === Tw ? 3 : Tw,
            iw = pw.strokeWidth,
            aw = void 0 === iw ? 2 : iw,
            Aw = ((0, nw.p)(Kw) ? Kw : {}).clipDot,
            jw = void 0 === Aw || Aw,
            hw = 2 * Uw + aw;
          return sw.createElement(Dw.b, {
            className: Pw
          }, yw || Ew ? sw.createElement("defs", null, sw.createElement("clipPath", {
            id: "clipPath-".concat(Jw)
          }, sw.createElement("rect", {
            x: yw ? bw : bw - mw / 2,
            y: Ew ? Cw : Cw - tw / 2,
            width: yw ? mw : 2 * mw,
            height: Ew ? tw : 2 * tw
          })), !jw && sw.createElement("clipPath", {
            id: "clipPath-dots-".concat(Jw)
          }, sw.createElement("rect", {
            x: bw - hw / 2,
            y: Cw - hw / 2,
            width: mw + hw,
            height: tw + hw
          }))) : null, !Nw && this.renderCurve(fw, Jw), this.renderErrorBar(fw, Jw), (Nw || Kw) && this.renderDots(fw, jw, Jw), (!Mw || Iw) && Yw.d.renderCallByParent(this.props, ow))
        }
      }], Ow = [{
        key: "getDerivedStateFromProps",
        value: function(ww, dw) {
          return ww.animationId !== dw.prevAnimationId ? {
            prevAnimationId: ww.animationId,
            curPoints: ww.points,
            prevPoints: dw.curPoints
          } : ww.points !== dw.curPoints ? {
            curPoints: ww.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(ww, dw) {
          for (var xw = ww.length % 2 !== 0 ? [].concat(Tw(ww), [0]) : ww, sw = [], Kw = 0; Kw < dw; ++Kw) sw = [].concat(Tw(sw), Tw(xw));
          return sw
        }
      }, {
        key: "renderDotItem",
        value: function(ww, dw) {
          var xw;
          if (sw.isValidElement(ww)) xw = sw.cloneElement(ww, dw);
          else if (vw()(ww)) xw = ww(dw);
          else {
            var Kw = dw.key,
              ow = Ew(dw, Pw),
              Ow = (0, Hw.c)("recharts-line-dot", "boolean" !== typeof ww ? ww.className : "");
            xw = sw.createElement(mw.e, fw({
              key: Kw
            }, ow, {
              className: Ow
            }))
          }
          return xw
        }
      }], ow && iw(xw.prototype, ow), Ow && iw(xw, Ow), Object.defineProperty(xw, "prototype", {
        writable: !1
      }), xw;
      var xw, ow, Ow
    }(sw.PureComponent);
    qw(rw, "displayName", "Line"), qw(rw, "defaultProps", {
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
      isAnimationActive: !Vw.d.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), qw(rw, "getComposedData", (function(ww) {
      var dw = ww.props,
        xw = ww.xAxis,
        sw = ww.yAxis,
        Kw = ww.xAxisTicks,
        ow = ww.yAxisTicks,
        vw = ww.dataKey,
        Ow = ww.bandSize,
        Sw = ww.displayedData,
        Cw = ww.offset,
        Hw = dw.layout;
      return pw({
        points: Sw.map((function(ww, dw) {
          var Sw = (0, Iw.fb)(ww, vw);
          return "horizontal" === Hw ? {
            x: (0, Iw.G)({
              axis: xw,
              ticks: Kw,
              bandSize: Ow,
              entry: ww,
              index: dw
            }),
            y: Ww()(Sw) ? null : sw.scale(Sw),
            value: Sw,
            payload: ww
          } : {
            x: Ww()(Sw) ? null : xw.scale(Sw),
            y: (0, Iw.G)({
              axis: sw,
              ticks: ow,
              bandSize: Ow,
              entry: ww,
              index: dw
            }),
            value: Sw,
            payload: ww
          }
        })),
        layout: Hw
      }, Cw)
    }))
  },
  9999: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => aw
    });
    var sw = xw(66),
      Kw = xw(8979),
      ow = xw.n(Kw),
      vw = xw(10008),
      Ow = xw.n(vw),
      Ww = xw(8788),
      Sw = xw(9661),
      Cw = xw(9918),
      Hw = xw(9930),
      bw = xw(8879),
      mw = xw(9932),
      Dw = xw(9139),
      Yw = xw(9143),
      tw = xw(10018);

    function Mw(ww) {
      return Mw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Mw(ww)
    }

    function nw(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, Jw(sw.key), sw)
      }
    }

    function Vw(ww, dw, xw) {
      return dw = Nw(dw),
        function(ww, dw) {
          if (dw && ("object" === Mw(dw) || "function" === typeof dw)) return dw;
          if (void 0 !== dw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, Iw() ? Reflect.construct(dw, xw || [], Nw(ww).constructor) : dw.apply(ww, xw))
    }

    function Iw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (Iw = function() {
        return !!ww
      })()
    }

    function Nw(ww) {
      return Nw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, Nw(ww)
    }

    function Pw(ww, dw) {
      return Pw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, dw) {
        return ww.__proto__ = dw, ww
      }, Pw(ww, dw)
    }

    function yw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Ew(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? yw(Object(xw), !0).forEach((function(dw) {
          fw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : yw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function fw(ww, dw, xw) {
      return (dw = Jw(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Jw(ww) {
      var dw = function(ww, dw) {
        if ("object" != Mw(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != Mw(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == Mw(dw) ? dw : dw + ""
    }

    function pw(ww, dw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, dw) {
        var xw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != xw) {
          var sw, Kw, ow, vw, Ow = [],
            Ww = !0,
            Sw = !1;
          try {
            if (ow = (xw = xw.call(ww)).next, 0 === dw) {
              if (Object(xw) !== xw) return;
              Ww = !1
            } else
              for (; !(Ww = (sw = ow.call(xw)).done) && (Ow.push(sw.value), Ow.length !== dw); Ww = !0);
          } catch (ww) {
            Sw = !0, Kw = ww
          } finally {
            try {
              if (!Ww && null != xw.return && (vw = xw.return(), Object(vw) !== vw)) return
            } finally {
              if (Sw) throw Kw
            }
          }
          return Ow
        }
      }(ww, dw) || function(ww, dw) {
        if (!ww) return;
        if ("string" === typeof ww) return Tw(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === xw && ww.constructor && (xw = ww.constructor.name);
        if ("Map" === xw || "Set" === xw) return Array.from(ww);
        if ("Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw)) return Tw(ww, dw)
      }(ww, dw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Tw(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }

    function Uw() {
      return Uw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, Uw.apply(this, arguments)
    }

    function iw(ww) {
      var dw = ww.x,
        xw = ww.y,
        Kw = ww.segment,
        vw = ww.xAxisId,
        Mw = ww.yAxisId,
        nw = ww.shape,
        Vw = ww.className,
        Iw = ww.alwaysShow,
        Nw = (0, tw.n)(),
        Pw = (0, tw.w)(vw),
        yw = (0, tw.A)(Mw),
        fw = (0, tw.s)();
      if (!Nw || !fw) return null;
      (0, Dw.e)(void 0 === Iw, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var Jw = function(ww, dw, xw, sw, Kw, ow, vw, Ww, Sw) {
        var Cw = Kw.x,
          bw = Kw.y,
          mw = Kw.width,
          Dw = Kw.height;
        if (xw) {
          var Yw = Sw.y,
            tw = ww.y.apply(Yw, {
              position: ow
            });
          if ((0, Hw.c)(Sw, "discard") && !ww.y.isInRange(tw)) return null;
          var Mw = [{
            x: Cw + mw,
            y: tw
          }, {
            x: Cw,
            y: tw
          }];
          return "left" === Ww ? Mw.reverse() : Mw
        }
        if (dw) {
          var nw = Sw.x,
            Vw = ww.x.apply(nw, {
              position: ow
            });
          if ((0, Hw.c)(Sw, "discard") && !ww.x.isInRange(Vw)) return null;
          var Iw = [{
            x: Vw,
            y: bw + Dw
          }, {
            x: Vw,
            y: bw
          }];
          return "top" === vw ? Iw.reverse() : Iw
        }
        if (sw) {
          var Nw = Sw.segment.map((function(dw) {
            return ww.apply(dw, {
              position: ow
            })
          }));
          return (0, Hw.c)(Sw, "discard") && Ow()(Nw, (function(dw) {
            return !ww.isInRange(dw)
          })) ? null : Nw
        }
        return null
      }((0, mw.d)({
        x: Pw.scale,
        y: yw.scale
      }), (0, bw.y)(dw), (0, bw.y)(xw), Kw && 2 === Kw.length, fw, ww.position, Pw.orientation, yw.orientation, ww);
      if (!Jw) return null;
      var Tw = pw(Jw, 2),
        iw = Tw[0],
        aw = iw.x,
        Aw = iw.y,
        jw = Tw[1],
        hw = jw.x,
        qw = jw.y,
        uw = Ew(Ew({
          clipPath: (0, Hw.c)(ww, "hidden") ? "url(#".concat(Nw, ")") : void 0
        }, (0, Yw.d)(ww, !0)), {}, {
          x1: aw,
          y1: Aw,
          x2: hw,
          y2: qw
        });
      return sw.createElement(Sw.b, {
        className: (0, Ww.c)("recharts-reference-line", Vw)
      }, function(ww, dw) {
        return sw.isValidElement(ww) ? sw.cloneElement(ww, dw) : ow()(ww) ? ww(dw) : sw.createElement("line", Uw({}, dw, {
          className: "recharts-reference-line-line"
        }))
      }(nw, uw), Cw.e.renderCallByParent(ww, (0, mw.j)({
        x1: aw,
        y1: Aw,
        x2: hw,
        y2: qw
      })))
    }
    var aw = function(ww) {
      function dw() {
        return function(ww, dw) {
          if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
        }(this, dw), Vw(this, dw, arguments)
      }
      return function(ww, dw) {
        if ("function" !== typeof dw && null !== dw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(dw && dw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), dw && Pw(ww, dw)
      }(dw, ww), xw = dw, (Kw = [{
        key: "render",
        value: function() {
          return sw.createElement(iw, this.props)
        }
      }]) && nw(xw.prototype, Kw), ow && nw(xw, ow), Object.defineProperty(xw, "prototype", {
        writable: !1
      }), xw;
      var xw, Kw, ow
    }(sw.Component);
    fw(aw, "displayName", "ReferenceLine"), fw(aw, "defaultProps", {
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
  10061: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => nw
    });
    var sw = xw(66),
      Kw = xw(8788),
      ow = xw(10018),
      vw = xw(10065),
      Ow = xw(9828);

    function Ww(ww) {
      return Ww = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Ww(ww)
    }

    function Sw(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, Yw(sw.key), sw)
      }
    }

    function Cw(ww, dw, xw) {
      return dw = bw(dw),
        function(ww, dw) {
          if (dw && ("object" === Ww(dw) || "function" === typeof dw)) return dw;
          if (void 0 !== dw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, Hw() ? Reflect.construct(dw, xw || [], bw(ww).constructor) : dw.apply(ww, xw))
    }

    function Hw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (Hw = function() {
        return !!ww
      })()
    }

    function bw(ww) {
      return bw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, bw(ww)
    }

    function mw(ww, dw) {
      return mw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, dw) {
        return ww.__proto__ = dw, ww
      }, mw(ww, dw)
    }

    function Dw(ww, dw, xw) {
      return (dw = Yw(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Yw(ww) {
      var dw = function(ww, dw) {
        if ("object" != Ww(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != Ww(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == Ww(dw) ? dw : dw + ""
    }

    function tw() {
      return tw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, tw.apply(this, arguments)
    }

    function Mw(ww) {
      var dw = ww.xAxisId,
        xw = (0, ow.m)(),
        Ww = (0, ow.j)(),
        Sw = (0, ow.w)(dw);
      return null == Sw ? null : sw.createElement(vw.b, tw({}, Sw, {
        className: (0, Kw.c)("recharts-".concat(Sw.axisType, " ").concat(Sw.axisType), Sw.className),
        viewBox: {
          x: 0,
          y: 0,
          width: xw,
          height: Ww
        },
        ticksGenerator: function(ww) {
          return (0, Ow.$)(ww, !0)
        }
      }))
    }
    var nw = function(ww) {
      function dw() {
        return function(ww, dw) {
          if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
        }(this, dw), Cw(this, dw, arguments)
      }
      return function(ww, dw) {
        if ("function" !== typeof dw && null !== dw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(dw && dw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), dw && mw(ww, dw)
      }(dw, ww), xw = dw, (Kw = [{
        key: "render",
        value: function() {
          return sw.createElement(Mw, this.props)
        }
      }]) && Sw(xw.prototype, Kw), ow && Sw(xw, ow), Object.defineProperty(xw, "prototype", {
        writable: !1
      }), xw;
      var xw, Kw, ow
    }(sw.Component);
    Dw(nw, "displayName", "XAxis"), Dw(nw, "defaultProps", {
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
  10073: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => nw
    });
    var sw = xw(66),
      Kw = xw(8788),
      ow = xw(10018),
      vw = xw(10065),
      Ow = xw(9828);

    function Ww(ww) {
      return Ww = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Ww(ww)
    }

    function Sw(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, Yw(sw.key), sw)
      }
    }

    function Cw(ww, dw, xw) {
      return dw = bw(dw),
        function(ww, dw) {
          if (dw && ("object" === Ww(dw) || "function" === typeof dw)) return dw;
          if (void 0 !== dw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, Hw() ? Reflect.construct(dw, xw || [], bw(ww).constructor) : dw.apply(ww, xw))
    }

    function Hw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (Hw = function() {
        return !!ww
      })()
    }

    function bw(ww) {
      return bw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, bw(ww)
    }

    function mw(ww, dw) {
      return mw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, dw) {
        return ww.__proto__ = dw, ww
      }, mw(ww, dw)
    }

    function Dw(ww, dw, xw) {
      return (dw = Yw(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Yw(ww) {
      var dw = function(ww, dw) {
        if ("object" != Ww(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != Ww(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == Ww(dw) ? dw : dw + ""
    }

    function tw() {
      return tw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, tw.apply(this, arguments)
    }
    var Mw = function(ww) {
        var dw = ww.yAxisId,
          xw = (0, ow.m)(),
          Ww = (0, ow.j)(),
          Sw = (0, ow.A)(dw);
        return null == Sw ? null : sw.createElement(vw.b, tw({}, Sw, {
          className: (0, Kw.c)("recharts-".concat(Sw.axisType, " ").concat(Sw.axisType), Sw.className),
          viewBox: {
            x: 0,
            y: 0,
            width: xw,
            height: Ww
          },
          ticksGenerator: function(ww) {
            return (0, Ow.$)(ww, !0)
          }
        }))
      },
      nw = function(ww) {
        function dw() {
          return function(ww, dw) {
            if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
          }(this, dw), Cw(this, dw, arguments)
        }
        return function(ww, dw) {
          if ("function" !== typeof dw && null !== dw) throw new TypeError("Super expression must either be null or a function");
          ww.prototype = Object.create(dw && dw.prototype, {
            constructor: {
              value: ww,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ww, "prototype", {
            writable: !1
          }), dw && mw(ww, dw)
        }(dw, ww), xw = dw, (Kw = [{
          key: "render",
          value: function() {
            return sw.createElement(Mw, this.props)
          }
        }]) && Sw(xw.prototype, Kw), ow && Sw(xw, ow), Object.defineProperty(xw, "prototype", {
          writable: !1
        }), xw;
        var xw, Kw, ow
      }(sw.Component);
    Dw(nw, "displayName", "YAxis"), Dw(nw, "defaultProps", {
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
  10070: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Yw
    });
    var sw = xw(8979),
      Kw = xw.n(sw),
      ow = xw(8879),
      vw = xw(9826),
      Ow = xw(9672),
      Ww = xw(9932);

    function Sw(ww, dw, xw) {
      if (dw < 1) return [];
      if (1 === dw && void 0 === xw) return ww;
      for (var sw = [], Kw = 0; Kw < ww.length; Kw += dw) {
        if (void 0 !== xw && !0 !== xw(ww[Kw])) return;
        sw.push(ww[Kw])
      }
      return sw
    }

    function Cw(ww, dw, xw, sw, Kw) {
      if (ww * dw < ww * sw || ww * dw > ww * Kw) return !1;
      var ow = xw();
      return ww * (dw - ww * ow / 2 - sw) >= 0 && ww * (dw + ww * ow / 2 - Kw) <= 0
    }

    function Hw(ww) {
      return Hw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Hw(ww)
    }

    function bw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function mw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? bw(Object(xw), !0).forEach((function(dw) {
          Dw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : bw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Dw(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != Hw(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != Hw(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Hw(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Yw(ww, dw, xw) {
      var sw = ww.rb,
        Hw = ww.ticks,
        bw = ww.viewBox,
        Dw = ww.minTickGap,
        Yw = ww.orientation,
        tw = ww.interval,
        Mw = ww.tickFormatter,
        nw = ww.unit,
        Vw = ww.angle;
      if (!Hw || !Hw.length || !sw) return [];
      if ((0, ow.C)(tw) || Ow.d.isSsr) return function(ww, dw) {
        return Sw(ww, dw + 1)
      }(Hw, "number" === typeof tw && (0, ow.C)(tw) ? tw : 0);
      var Iw = [],
        Nw = "top" === Yw || "bottom" === Yw ? "width" : "height",
        Pw = nw && "width" === Nw ? (0, vw.d)(nw, {
          fontSize: dw,
          letterSpacing: xw
        }) : {
          width: 0,
          height: 0
        },
        yw = function(ww, sw) {
          var ow = Kw()(Mw) ? Mw(ww.value, sw) : ww.value;
          return "width" === Nw ? function(ww, dw, xw) {
            var sw = {
              width: ww.width + dw.width,
              height: ww.height + dw.height
            };
            return (0, Ww.g)(sw, xw)
          }((0, vw.d)(ow, {
            fontSize: dw,
            letterSpacing: xw
          }), Pw, Vw) : (0, vw.d)(ow, {
            fontSize: dw,
            letterSpacing: xw
          })[Nw]
        },
        Ew = Hw.length >= 2 ? (0, ow.E)(Hw[1].coordinate - Hw[0].coordinate) : 1,
        fw = function(ww, dw, xw) {
          var sw = "width" === xw,
            Kw = ww.x,
            ow = ww.y,
            vw = ww.width,
            Ow = ww.height;
          return 1 === dw ? {
            start: sw ? Kw : ow,
            end: sw ? Kw + vw : ow + Ow
          } : {
            start: sw ? Kw + vw : ow + Ow,
            end: sw ? Kw : ow
          }
        }(bw, Ew, Nw);
      return "equidistantPreserveStart" === tw ? function(ww, dw, xw, sw, Kw) {
        for (var ow, vw = (sw || []).slice(), Ow = dw.start, Ww = dw.end, Hw = 0, bw = 1, mw = Ow, Dw = function() {
            var dw = null === sw || void 0 === sw ? void 0 : sw[Hw];
            if (void 0 === dw) return {
              v: Sw(sw, bw)
            };
            var ow, vw = Hw,
              Dw = function() {
                return void 0 === ow && (ow = xw(dw, vw)), ow
              },
              Yw = dw.coordinate,
              tw = 0 === Hw || Cw(ww, Yw, Dw, mw, Ww);
            tw || (Hw = 0, mw = Ow, bw += 1), tw && (mw = Yw + ww * (Dw() / 2 + Kw), Hw += bw)
          }; bw <= vw.length;)
          if (ow = Dw()) return ow.v;
        return []
      }(Ew, fw, yw, Hw, Dw) : (Iw = "preserveStart" === tw || "preserveStartEnd" === tw ? function(ww, dw, xw, sw, Kw, ow) {
        var vw = (sw || []).slice(),
          Ow = vw.length,
          Ww = dw.start,
          Sw = dw.end;
        if (ow) {
          var Hw = sw[Ow - 1],
            bw = xw(Hw, Ow - 1),
            Dw = ww * (Hw.coordinate + ww * bw / 2 - Sw);
          vw[Ow - 1] = Hw = mw(mw({}, Hw), {}, {
            tickCoord: Dw > 0 ? Hw.coordinate - Dw * ww : Hw.coordinate
          }), Cw(ww, Hw.tickCoord, (function() {
            return bw
          }), Ww, Sw) && (Sw = Hw.tickCoord - ww * (bw / 2 + Kw), vw[Ow - 1] = mw(mw({}, Hw), {}, {
            isShow: !0
          }))
        }
        for (var Yw = ow ? Ow - 1 : Ow, tw = function(dw) {
            var sw, ow = vw[dw],
              Ow = function() {
                return void 0 === sw && (sw = xw(ow, dw)), sw
              };
            if (0 === dw) {
              var Hw = ww * (ow.coordinate - ww * Ow() / 2 - Ww);
              vw[dw] = ow = mw(mw({}, ow), {}, {
                tickCoord: Hw < 0 ? ow.coordinate - Hw * ww : ow.coordinate
              })
            } else vw[dw] = ow = mw(mw({}, ow), {}, {
              tickCoord: ow.coordinate
            });
            Cw(ww, ow.tickCoord, Ow, Ww, Sw) && (Ww = ow.tickCoord + ww * (Ow() / 2 + Kw), vw[dw] = mw(mw({}, ow), {}, {
              isShow: !0
            }))
          }, Mw = 0; Mw < Yw; Mw++) tw(Mw);
        return vw
      }(Ew, fw, yw, Hw, Dw, "preserveStartEnd" === tw) : function(ww, dw, xw, sw, Kw) {
        for (var ow = (sw || []).slice(), vw = ow.length, Ow = dw.start, Ww = dw.end, Sw = function(dw) {
            var sw, Sw = ow[dw],
              Hw = function() {
                return void 0 === sw && (sw = xw(Sw, dw)), sw
              };
            if (dw === vw - 1) {
              var bw = ww * (Sw.coordinate + ww * Hw() / 2 - Ww);
              ow[dw] = Sw = mw(mw({}, Sw), {}, {
                tickCoord: bw > 0 ? Sw.coordinate - bw * ww : Sw.coordinate
              })
            } else ow[dw] = Sw = mw(mw({}, Sw), {}, {
              tickCoord: Sw.coordinate
            });
            Cw(ww, Sw.tickCoord, Hw, Ow, Ww) && (Ww = Sw.tickCoord - ww * (Hw() / 2 + Kw), ow[dw] = mw(mw({}, Sw), {}, {
              isShow: !0
            }))
          }, Hw = vw - 1; Hw >= 0; Hw--) Sw(Hw);
        return ow
      }(Ew, fw, yw, Hw, Dw), Iw.filter((function(ww) {
        return ww.isShow
      })))
    }
  },
  10088: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ww
    });
    var sw = xw(9188),
      Kw = xw(9957),
      ow = xw(10061),
      vw = xw(10073),
      Ow = xw(9932),
      Ww = (0, sw.d)({
        chartName: "BarChart",
        GraphicalChild: Kw.d,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: ow.b
        }, {
          axisType: "yAxis",
          AxisComp: vw.e
        }],
        formatAxisMap: Ow.e
      })
  },
  9182: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => od
    });
    var sw = xw(9188),
      Kw = xw(10050),
      ow = xw(9957),
      vw = xw(10052),
      Ow = xw(66),
      Ww = xw(9812),
      Sw = xw(9135),
      Cw = xw.n(Sw),
      Hw = xw(9892),
      bw = xw.n(Hw),
      mw = xw(8979),
      Dw = xw.n(mw),
      Yw = xw(8788),
      tw = xw(9661),
      Mw = xw(9969),
      nw = xw(9143),
      Vw = xw(9672);

    function Iw(ww) {
      return Iw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Iw(ww)
    }

    function Nw(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, pw(sw.key), sw)
      }
    }

    function Pw(ww, dw, xw) {
      return dw = Ew(dw),
        function(ww, dw) {
          if (dw && ("object" === Iw(dw) || "function" === typeof dw)) return dw;
          if (void 0 !== dw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, yw() ? Reflect.construct(dw, xw || [], Ew(ww).constructor) : dw.apply(ww, xw))
    }

    function yw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (yw = function() {
        return !!ww
      })()
    }

    function Ew(ww) {
      return Ew = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, Ew(ww)
    }

    function fw(ww, dw) {
      return fw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, dw) {
        return ww.__proto__ = dw, ww
      }, fw(ww, dw)
    }

    function Jw(ww, dw, xw) {
      return (dw = pw(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function pw(ww) {
      var dw = function(ww, dw) {
        if ("object" != Iw(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != Iw(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == Iw(dw) ? dw : dw + ""
    }
    var Tw = function(ww) {
      function dw() {
        return function(ww, dw) {
          if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
        }(this, dw), Pw(this, dw, arguments)
      }
      return function(ww, dw) {
        if ("function" !== typeof dw && null !== dw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(dw && dw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), dw && fw(ww, dw)
      }(dw, ww), xw = dw, (sw = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && Nw(xw.prototype, sw), Kw && Nw(xw, Kw), Object.defineProperty(xw, "prototype", {
        writable: !1
      }), xw;
      var xw, sw, Kw
    }(Ow.Component);
    Jw(Tw, "displayName", "ZAxis"), Jw(Tw, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var Uw = xw(10046),
      iw = xw(9905),
      aw = xw(9960),
      Aw = xw(8879),
      jw = xw(9828),
      hw = xw(9175),
      qw = xw(9753),
      uw = xw(9979),
      rw = ["option", "isActive"];

    function lw() {
      return lw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, lw.apply(this, arguments)
    }

    function kw(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, sw)) {
            if (dw.indexOf(sw) >= 0) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }

    function Qw(ww) {
      var dw = ww.option,
        xw = ww.isActive,
        sw = kw(ww, rw);
      return "string" === typeof dw ? Ow.createElement(uw.d, lw({
        option: Ow.createElement(qw.c, lw({
          type: dw
        }, sw)),
        isActive: xw,
        shapeType: "symbols"
      }, sw)) : Ow.createElement(uw.d, lw({
        option: dw,
        isActive: xw,
        shapeType: "symbols"
      }, sw))
    }

    function Rw(ww) {
      return Rw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Rw(ww)
    }

    function zw() {
      return zw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, zw.apply(this, arguments)
    }

    function ew(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Gw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? ew(Object(xw), !0).forEach((function(dw) {
          gw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : ew(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Fw(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, wd(sw.key), sw)
      }
    }

    function Zw(ww, dw, xw) {
      return dw = Bw(dw),
        function(ww, dw) {
          if (dw && ("object" === Rw(dw) || "function" === typeof dw)) return dw;
          if (void 0 !== dw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, Xw() ? Reflect.construct(dw, xw || [], Bw(ww).constructor) : dw.apply(ww, xw))
    }

    function Xw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (Xw = function() {
        return !!ww
      })()
    }

    function Bw(ww) {
      return Bw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, Bw(ww)
    }

    function Lw(ww, dw) {
      return Lw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, dw) {
        return ww.__proto__ = dw, ww
      }, Lw(ww, dw)
    }

    function gw(ww, dw, xw) {
      return (dw = wd(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function wd(ww) {
      var dw = function(ww, dw) {
        if ("object" != Rw(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != Rw(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == Rw(dw) ? dw : dw + ""
    }
    var dd = function(ww) {
      function dw() {
        var ww;
        ! function(ww, dw) {
          if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
        }(this, dw);
        for (var xw = arguments.length, sw = new Array(xw), Kw = 0; Kw < xw; Kw++) sw[Kw] = arguments[Kw];
        return gw(ww = Zw(this, dw, [].concat(sw)), "state", {
          isAnimationFinished: !1
        }), gw(ww, "handleAnimationEnd", (function() {
          ww.setState({
            isAnimationFinished: !0
          })
        })), gw(ww, "handleAnimationStart", (function() {
          ww.setState({
            isAnimationFinished: !1
          })
        })), gw(ww, "id", (0, Aw.G)("recharts-scatter-")), ww
      }
      return function(ww, dw) {
        if ("function" !== typeof dw && null !== dw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(dw && dw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), dw && Lw(ww, dw)
      }(dw, ww), xw = dw, sw = [{
        key: "renderSymbolsStatically",
        value: function(ww) {
          var dw = this,
            xw = this.props,
            sw = xw.shape,
            Kw = xw.activeShape,
            ow = xw.activeIndex,
            vw = (0, nw.d)(this.props, !1);
          return ww.map((function(ww, xw) {
            var Ww = ow === xw,
              Sw = Ww ? Kw : sw,
              Cw = Gw(Gw({}, vw), ww);
            return Ow.createElement(tw.b, zw({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === ww || void 0 === ww ? void 0 : ww.cx, "-").concat(null === ww || void 0 === ww ? void 0 : ww.cy, "-").concat(null === ww || void 0 === ww ? void 0 : ww.size, "-").concat(xw)
            }, (0, hw.p)(dw.props, ww, xw), {
              role: "img"
            }), Ow.createElement(Qw, zw({
              option: Sw,
              isActive: Ww,
              key: "symbol-".concat(xw)
            }, Cw)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var ww = this,
            dw = this.props,
            xw = dw.points,
            sw = dw.isAnimationActive,
            Kw = dw.animationBegin,
            ow = dw.animationDuration,
            vw = dw.animationEasing,
            Sw = dw.animationId,
            Cw = this.state.prevPoints;
          return Ow.createElement(Ww.b, {
            ab: Kw,
            duration: ow,
            isActive: sw,
            easing: vw,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(Sw),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(dw) {
            var sw = dw.t,
              Kw = xw.map((function(ww, dw) {
                var xw = Cw && Cw[dw];
                if (xw) {
                  var Kw = (0, Aw.v)(xw.cx, ww.cx),
                    ow = (0, Aw.v)(xw.cy, ww.cy),
                    vw = (0, Aw.v)(xw.size, ww.size);
                  return Gw(Gw({}, ww), {}, {
                    cx: Kw(sw),
                    cy: ow(sw),
                    size: vw(sw)
                  })
                }
                var Ow = (0, Aw.v)(0, ww.size);
                return Gw(Gw({}, ww), {}, {
                  size: Ow(sw)
                })
              }));
            return Ow.createElement(tw.b, null, ww.renderSymbolsStatically(Kw))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var ww = this.props,
            dw = ww.points,
            xw = ww.isAnimationActive,
            sw = this.state.prevPoints;
          return !(xw && dw && dw.length) || sw && bw()(sw, dw) ? this.renderSymbolsStatically(dw) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var ww = this.props,
            dw = ww.points,
            xw = ww.xAxis,
            sw = ww.yAxis,
            Kw = ww.children,
            ow = (0, nw.g)(Kw, iw.e);
          return ow ? ow.map((function(ww, Kw) {
            var ow = ww.props,
              vw = ow.direction,
              Ww = ow.dataKey;
            return Ow.cloneElement(ww, {
              key: "".concat(vw, "-").concat(Ww, "-").concat(dw[Kw]),
              data: dw,
              xAxis: xw,
              yAxis: sw,
              layout: "x" === vw ? "vertical" : "horizontal",
              dataPointFormatter: function(ww, dw) {
                return {
                  x: ww.cx,
                  y: ww.cy,
                  value: "x" === vw ? +ww.node.x : +ww.node.y,
                  errorVal: (0, jw.fb)(ww, dw)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var ww, dw, xw = this.props,
            sw = xw.points,
            Kw = xw.line,
            ow = xw.lineType,
            vw = xw.lineJointType,
            Ww = (0, nw.d)(this.props, !1),
            Sw = (0, nw.d)(Kw, !1);
          if ("joint" === ow) ww = sw.map((function(ww) {
            return {
              x: ww.cx,
              y: ww.cy
            }
          }));
          else if ("fitting" === ow) {
            var Cw = (0, Aw.n)(sw),
              Hw = Cw.xmin,
              bw = Cw.xmax,
              mw = Cw.a,
              Yw = Cw.b,
              Mw = function(ww) {
                return mw * ww + Yw
              };
            ww = [{
              x: Hw,
              y: Mw(Hw)
            }, {
              x: bw,
              y: Mw(bw)
            }]
          }
          var Vw = Gw(Gw(Gw({}, Ww), {}, {
            fill: "none",
            stroke: Ww && Ww.fill
          }, Sw), {}, {
            points: ww
          });
          return dw = Ow.isValidElement(Kw) ? Ow.cloneElement(Kw, Vw) : Dw()(Kw) ? Kw(Vw) : Ow.createElement(Uw.d, zw({}, Vw, {
            type: vw
          })), Ow.createElement(tw.b, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, dw)
        }
      }, {
        key: "render",
        value: function() {
          var ww = this.props,
            dw = ww.hide,
            xw = ww.points,
            sw = ww.line,
            Kw = ww.className,
            ow = ww.xAxis,
            vw = ww.yAxis,
            Ww = ww.left,
            Sw = ww.top,
            Hw = ww.width,
            bw = ww.height,
            mw = ww.id,
            Dw = ww.isAnimationActive;
          if (dw || !xw || !xw.length) return null;
          var nw = this.state.isAnimationFinished,
            Vw = (0, Yw.c)("recharts-scatter", Kw),
            Iw = ow && ow.allowDataOverflow,
            Nw = vw && vw.allowDataOverflow,
            Pw = Iw || Nw,
            yw = Cw()(mw) ? this.id : mw;
          return Ow.createElement(tw.b, {
            className: Vw,
            clipPath: Pw ? "url(#clipPath-".concat(yw, ")") : null
          }, Iw || Nw ? Ow.createElement("defs", null, Ow.createElement("clipPath", {
            id: "clipPath-".concat(yw)
          }, Ow.createElement("rect", {
            x: Iw ? Ww : Ww - Hw / 2,
            y: Nw ? Sw : Sw - bw / 2,
            width: Iw ? Hw : 2 * Hw,
            height: Nw ? bw : 2 * bw
          }))) : null, sw && this.renderLine(), this.renderErrorBar(), Ow.createElement(tw.b, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!Dw || nw) && Mw.d.renderCallByParent(this.props, xw))
        }
      }], Kw = [{
        key: "getDerivedStateFromProps",
        value: function(ww, dw) {
          return ww.animationId !== dw.prevAnimationId ? {
            prevAnimationId: ww.animationId,
            curPoints: ww.points,
            prevPoints: dw.curPoints
          } : ww.points !== dw.curPoints ? {
            curPoints: ww.points
          } : null
        }
      }], sw && Fw(xw.prototype, sw), Kw && Fw(xw, Kw), Object.defineProperty(xw, "prototype", {
        writable: !1
      }), xw;
      var xw, sw, Kw
    }(Ow.PureComponent);
    gw(dd, "displayName", "Scatter"), gw(dd, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !Vw.d.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), gw(dd, "getComposedData", (function(ww) {
      var dw = ww.xAxis,
        xw = ww.yAxis,
        sw = ww.zAxis,
        Kw = ww.item,
        ow = ww.displayedData,
        vw = ww.xAxisTicks,
        Ow = ww.yAxisTicks,
        Ww = ww.offset,
        Sw = Kw.props.tooltipType,
        Hw = (0, nw.g)(Kw.props.children, aw.c),
        bw = Cw()(dw.dataKey) ? Kw.props.dataKey : dw.dataKey,
        mw = Cw()(xw.dataKey) ? Kw.props.dataKey : xw.dataKey,
        Dw = sw && sw.dataKey,
        Yw = sw ? sw.range : Tw.defaultProps.range,
        tw = Yw && Yw[0],
        Mw = dw.scale.bandwidth ? dw.scale.bandwidth() : 0,
        Vw = xw.scale.bandwidth ? xw.scale.bandwidth() : 0,
        Iw = ow.map((function(ww, ow) {
          var Ww = (0, jw.fb)(ww, bw),
            Yw = (0, jw.fb)(ww, mw),
            nw = !Cw()(Dw) && (0, jw.fb)(ww, Dw) || "-",
            Iw = [{
              name: Cw()(dw.dataKey) ? Kw.props.name : dw.name || dw.dataKey,
              unit: dw.unit || "",
              value: Ww,
              payload: ww,
              dataKey: bw,
              type: Sw
            }, {
              name: Cw()(xw.dataKey) ? Kw.props.name : xw.name || xw.dataKey,
              unit: xw.unit || "",
              value: Yw,
              payload: ww,
              dataKey: mw,
              type: Sw
            }];
          "-" !== nw && Iw.push({
            name: sw.name || sw.dataKey,
            unit: sw.unit || "",
            value: nw,
            payload: ww,
            dataKey: Dw,
            type: Sw
          });
          var Nw = (0, jw.G)({
              axis: dw,
              ticks: vw,
              bandSize: Mw,
              entry: ww,
              index: ow,
              dataKey: bw
            }),
            Pw = (0, jw.G)({
              axis: xw,
              ticks: Ow,
              bandSize: Vw,
              entry: ww,
              index: ow,
              dataKey: mw
            }),
            yw = "-" !== nw ? sw.scale(nw) : tw,
            Ew = Math.sqrt(Math.max(yw, 0) / Math.PI);
          return Gw(Gw({}, ww), {}, {
            cx: Nw,
            cy: Pw,
            x: Nw - Ew,
            y: Pw - Ew,
            xAxis: dw,
            yAxis: xw,
            zAxis: sw,
            width: 2 * Ew,
            height: 2 * Ew,
            size: yw,
            node: {
              x: Ww,
              y: Yw,
              z: nw
            },
            tooltipPayload: Iw,
            tooltipPosition: {
              x: Nw,
              y: Pw
            },
            payload: ww
          }, Hw && Hw[ow] && Hw[ow].props)
        }));
      return Gw({
        points: Iw
      }, Ww)
    }));
    var xd = xw(10061),
      sd = xw(10073),
      Kd = xw(9932),
      od = (0, sw.d)({
        chartName: "ComposedChart",
        GraphicalChild: [vw.c, Kw.c, ow.d, dd],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: xd.b
        }, {
          axisType: "yAxis",
          AxisComp: sd.e
        }, {
          axisType: "zAxis",
          AxisComp: Tw
        }],
        formatAxisMap: Kd.e
      })
  },
  9188: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Qx
    });
    var sw = xw(66),
      Kw = xw(9135),
      ow = xw.n(Kw),
      vw = xw(8979),
      Ow = xw.n(vw),
      Ww = xw(9193),
      Sw = xw.n(Ww),
      Cw = xw(8917),
      Hw = xw.n(Cw),
      bw = xw(9241),
      mw = xw.n(bw),
      Dw = xw(8791),
      Yw = xw.n(Dw),
      tw = xw(8788),
      Mw = xw(9650),
      nw = xw(9659),
      Vw = xw(9661),
      Iw = xw(9664),
      Nw = xw(9747),
      Pw = xw(9803),
      yw = xw(9808),
      Ew = xw(9143),
      fw = xw(9832),
      Jw = xw(9818),
      pw = xw(9828),
      Tw = xw(8879);

    function Uw(ww) {
      return Uw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Uw(ww)
    }

    function iw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function aw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? iw(Object(xw), !0).forEach((function(dw) {
          Aw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : iw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Aw(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != Uw(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != Uw(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Uw(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }
    var jw = ["Webkit", "Moz", "O", "ms"];

    function hw(ww) {
      return hw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, hw(ww)
    }

    function qw() {
      return qw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, qw.apply(this, arguments)
    }

    function uw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function rw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? uw(Object(xw), !0).forEach((function(dw) {
          ew(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : uw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function lw(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, Gw(sw.key), sw)
      }
    }

    function kw(ww, dw, xw) {
      return dw = Rw(dw),
        function(ww, dw) {
          if (dw && ("object" === hw(dw) || "function" === typeof dw)) return dw;
          if (void 0 !== dw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, Qw() ? Reflect.construct(dw, xw || [], Rw(ww).constructor) : dw.apply(ww, xw))
    }

    function Qw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (Qw = function() {
        return !!ww
      })()
    }

    function Rw(ww) {
      return Rw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, Rw(ww)
    }

    function zw(ww, dw) {
      return zw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, dw) {
        return ww.__proto__ = dw, ww
      }, zw(ww, dw)
    }

    function ew(ww, dw, xw) {
      return (dw = Gw(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Gw(ww) {
      var dw = function(ww, dw) {
        if ("object" != hw(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != hw(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == hw(dw) ? dw : dw + ""
    }
    var Fw = function(ww) {
        return ww.changedTouches && !!ww.changedTouches.length
      },
      Zw = function(ww) {
        function dw(ww) {
          var xw;
          return function(ww, dw) {
            if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
          }(this, dw), ew(xw = kw(this, dw, [ww]), "handleDrag", (function(ww) {
            xw.leaveTimer && (clearTimeout(xw.leaveTimer), xw.leaveTimer = null), xw.state.isTravellerMoving ? xw.handleTravellerMove(ww) : xw.state.isSlideMoving && xw.handleSlideDrag(ww)
          })), ew(xw, "handleTouchMove", (function(ww) {
            null != ww.changedTouches && ww.changedTouches.length > 0 && xw.handleDrag(ww.changedTouches[0])
          })), ew(xw, "handleDragEnd", (function() {
            xw.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var ww = xw.props,
                dw = ww.endIndex,
                sw = ww.onDragEnd,
                Kw = ww.startIndex;
              null === sw || void 0 === sw || sw({
                endIndex: dw,
                startIndex: Kw
              })
            })), xw.detachDragEndListener()
          })), ew(xw, "handleLeaveWrapper", (function() {
            (xw.state.isTravellerMoving || xw.state.isSlideMoving) && (xw.leaveTimer = window.setTimeout(xw.handleDragEnd, xw.props.leaveTimeOut))
          })), ew(xw, "handleEnterSlideOrTraveller", (function() {
            xw.setState({
              isTextActive: !0
            })
          })), ew(xw, "handleLeaveSlideOrTraveller", (function() {
            xw.setState({
              isTextActive: !1
            })
          })), ew(xw, "handleSlideDragStart", (function(ww) {
            var dw = Fw(ww) ? ww.changedTouches[0] : ww;
            xw.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: dw.pageX
            }), xw.attachDragEndListener()
          })), xw.travellerDragStartHandlers = {
            startX: xw.handleTravellerDragStart.bind(xw, "startX"),
            endX: xw.handleTravellerDragStart.bind(xw, "endX")
          }, xw.state = {}, xw
        }
        return function(ww, dw) {
          if ("function" !== typeof dw && null !== dw) throw new TypeError("Super expression must either be null or a function");
          ww.prototype = Object.create(dw && dw.prototype, {
            constructor: {
              value: ww,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ww, "prototype", {
            writable: !1
          }), dw && zw(ww, dw)
        }(dw, ww), xw = dw, Kw = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(ww) {
            var xw = ww.startX,
              sw = ww.endX,
              Kw = this.state.scaleValues,
              ow = this.props,
              vw = ow.gap,
              Ow = ow.data.length - 1,
              Ww = Math.min(xw, sw),
              Sw = Math.max(xw, sw),
              Cw = dw.getIndexInRange(Kw, Ww),
              Hw = dw.getIndexInRange(Kw, Sw);
            return {
              startIndex: Cw - Cw % vw,
              endIndex: Hw === Ow ? Ow : Hw - Hw % vw
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(ww) {
            var dw = this.props,
              xw = dw.data,
              sw = dw.tickFormatter,
              Kw = dw.dataKey,
              ow = (0, pw.fb)(xw[ww], Kw, ww);
            return Ow()(sw) ? sw(ow, ww) : ow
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
          value: function(ww) {
            var dw = this.state,
              xw = dw.slideMoveStartX,
              sw = dw.startX,
              Kw = dw.endX,
              ow = this.props,
              vw = ow.x,
              Ow = ow.width,
              Ww = ow.travellerWidth,
              Sw = ow.startIndex,
              Cw = ow.endIndex,
              Hw = ow.onChange,
              bw = ww.pageX - xw;
            bw > 0 ? bw = Math.min(bw, vw + Ow - Ww - Kw, vw + Ow - Ww - sw) : bw < 0 && (bw = Math.max(bw, vw - sw, vw - Kw));
            var mw = this.getIndex({
              startX: sw + bw,
              endX: Kw + bw
            });
            mw.startIndex === Sw && mw.endIndex === Cw || !Hw || Hw(mw), this.setState({
              startX: sw + bw,
              endX: Kw + bw,
              slideMoveStartX: ww.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(ww, dw) {
            var xw = Fw(dw) ? dw.changedTouches[0] : dw;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: ww,
              brushMoveStartX: xw.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(ww) {
            var dw = this.state,
              xw = dw.brushMoveStartX,
              sw = dw.movingTravellerId,
              Kw = dw.endX,
              ow = dw.startX,
              vw = this.state[sw],
              Ow = this.props,
              Ww = Ow.x,
              Sw = Ow.width,
              Cw = Ow.travellerWidth,
              Hw = Ow.onChange,
              bw = Ow.gap,
              mw = Ow.data,
              Dw = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              Yw = ww.pageX - xw;
            Yw > 0 ? Yw = Math.min(Yw, Ww + Sw - Cw - vw) : Yw < 0 && (Yw = Math.max(Yw, Ww - vw)), Dw[sw] = vw + Yw;
            var tw = this.getIndex(Dw),
              Mw = tw.startIndex,
              nw = tw.endIndex;
            this.setState(ew(ew({}, sw, vw + Yw), "brushMoveStartX", ww.pageX), (function() {
              Hw && function() {
                var ww = mw.length - 1;
                return "startX" === sw && (Kw > ow ? Mw % bw === 0 : nw % bw === 0) || Kw < ow && nw === ww || "endX" === sw && (Kw > ow ? nw % bw === 0 : Mw % bw === 0) || Kw > ow && nw === ww
              }() && Hw(tw)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(ww, dw) {
            var xw = this,
              sw = this.state,
              Kw = sw.scaleValues,
              ow = sw.startX,
              vw = sw.endX,
              Ow = this.state[dw],
              Ww = Kw.indexOf(Ow);
            if (-1 !== Ww) {
              var Sw = Ww + ww;
              if (!(-1 === Sw || Sw >= Kw.length)) {
                var Cw = Kw[Sw];
                "startX" === dw && Cw >= vw || "endX" === dw && Cw <= ow || this.setState(ew({}, dw, Cw), (function() {
                  xw.props.onChange(xw.getIndex({
                    startX: xw.state.startX,
                    endX: xw.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var ww = this.props,
              dw = ww.x,
              xw = ww.y,
              Kw = ww.width,
              ow = ww.height,
              vw = ww.fill,
              Ow = ww.stroke;
            return sw.createElement("rect", {
              stroke: Ow,
              fill: vw,
              x: dw,
              y: xw,
              width: Kw,
              height: ow
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var ww = this.props,
              dw = ww.x,
              xw = ww.y,
              Kw = ww.width,
              ow = ww.height,
              vw = ww.data,
              Ow = ww.children,
              Ww = ww.padding,
              Sw = sw.Children.only(Ow);
            return Sw ? sw.cloneElement(Sw, {
              x: dw,
              y: xw,
              width: Kw,
              height: ow,
              margin: Ww,
              compact: !0,
              data: vw
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(ww, xw) {
            var Kw, ow, vw = this,
              Ow = this.props,
              Ww = Ow.y,
              Sw = Ow.travellerWidth,
              Cw = Ow.height,
              Hw = Ow.traveller,
              bw = Ow.ariaLabel,
              mw = Ow.data,
              Dw = Ow.startIndex,
              Yw = Ow.endIndex,
              tw = Math.max(ww, this.props.x),
              Mw = rw(rw({}, (0, Ew.d)(this.props, !1)), {}, {
                x: tw,
                y: Ww,
                width: Sw,
                height: Cw
              }),
              nw = bw || "Min value: ".concat(null === (Kw = mw[Dw]) || void 0 === Kw ? void 0 : Kw.name, ", Max value: ").concat(null === (ow = mw[Yw]) || void 0 === ow ? void 0 : ow.name);
            return sw.createElement(Vw.b, {
              tabIndex: 0,
              role: "slider",
              "aria-label": nw,
              "aria-valuenow": ww,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[xw],
              onTouchStart: this.travellerDragStartHandlers[xw],
              onKeyDown: function(ww) {
                ["ArrowLeft", "ArrowRight"].includes(ww.key) && (ww.preventDefault(), ww.stopPropagation(), vw.handleTravellerMoveKeyboard("ArrowRight" === ww.key ? 1 : -1, xw))
              },
              onFocus: function() {
                vw.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                vw.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, dw.renderTraveller(Hw, Mw))
          }
        }, {
          key: "renderSlide",
          value: function(ww, dw) {
            var xw = this.props,
              Kw = xw.y,
              ow = xw.height,
              vw = xw.stroke,
              Ow = xw.travellerWidth,
              Ww = Math.min(ww, dw) + Ow,
              Sw = Math.max(Math.abs(dw - ww) - Ow, 0);
            return sw.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: vw,
              fillOpacity: .2,
              x: Ww,
              y: Kw,
              width: Sw,
              height: ow
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var ww = this.props,
              dw = ww.startIndex,
              xw = ww.endIndex,
              Kw = ww.y,
              ow = ww.height,
              vw = ww.travellerWidth,
              Ow = ww.stroke,
              Ww = this.state,
              Sw = Ww.startX,
              Cw = Ww.endX,
              Hw = {
                pointerEvents: "none",
                fill: Ow
              };
            return sw.createElement(Vw.b, {
              className: "recharts-brush-texts"
            }, sw.createElement(Jw.c, qw({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(Sw, Cw) - 5,
              y: Kw + ow / 2
            }, Hw), this.getTextOfTick(dw)), sw.createElement(Jw.c, qw({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(Sw, Cw) + vw + 5,
              y: Kw + ow / 2
            }, Hw), this.getTextOfTick(xw)))
          }
        }, {
          key: "render",
          value: function() {
            var ww = this.props,
              dw = ww.data,
              xw = ww.className,
              Kw = ww.children,
              ow = ww.x,
              vw = ww.y,
              Ow = ww.width,
              Ww = ww.height,
              Sw = ww.alwaysShowText,
              Cw = this.state,
              Hw = Cw.startX,
              bw = Cw.endX,
              mw = Cw.isTextActive,
              Dw = Cw.isSlideMoving,
              Yw = Cw.isTravellerMoving,
              Mw = Cw.isTravellerFocused;
            if (!dw || !dw.length || !(0, Tw.C)(ow) || !(0, Tw.C)(vw) || !(0, Tw.C)(Ow) || !(0, Tw.C)(Ww) || Ow <= 0 || Ww <= 0) return null;
            var nw = (0, tw.c)("recharts-brush", xw),
              Iw = 1 === sw.Children.count(Kw),
              Nw = function(ww, dw) {
                if (!ww) return null;
                var xw = ww.replace(/(\w)/, (function(ww) {
                    return ww.toUpperCase()
                  })),
                  sw = jw.reduce((function(ww, sw) {
                    return aw(aw({}, ww), {}, Aw({}, sw + xw, dw))
                  }), {});
                return sw[ww] = dw, sw
              }("userSelect", "none");
            return sw.createElement(Vw.b, {
              className: nw,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: Nw
            }, this.renderBackground(), Iw && this.renderPanorama(), this.renderSlide(Hw, bw), this.renderTravellerLayer(Hw, "startX"), this.renderTravellerLayer(bw, "endX"), (mw || Dw || Yw || Mw || Sw) && this.renderText())
          }
        }], ow = [{
          key: "renderDefaultTraveller",
          value: function(ww) {
            var dw = ww.x,
              xw = ww.y,
              Kw = ww.width,
              ow = ww.height,
              vw = ww.stroke,
              Ow = Math.floor(xw + ow / 2) - 1;
            return sw.createElement(sw.Fragment, null, sw.createElement("rect", {
              x: dw,
              y: xw,
              width: Kw,
              height: ow,
              fill: vw,
              stroke: "none"
            }), sw.createElement("line", {
              x1: dw + 1,
              y1: Ow,
              x2: dw + Kw - 1,
              y2: Ow,
              fill: "none",
              stroke: "#fff"
            }), sw.createElement("line", {
              x1: dw + 1,
              y1: Ow + 2,
              x2: dw + Kw - 1,
              y2: Ow + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(ww, xw) {
            return sw.isValidElement(ww) ? sw.cloneElement(ww, xw) : Ow()(ww) ? ww(xw) : dw.renderDefaultTraveller(xw)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(ww, dw) {
            var xw = ww.data,
              sw = ww.width,
              Kw = ww.x,
              ow = ww.travellerWidth,
              vw = ww.updateId,
              Ow = ww.startIndex,
              Ww = ww.endIndex;
            if (xw !== dw.prevData || vw !== dw.prevUpdateId) return rw({
              prevData: xw,
              prevTravellerWidth: ow,
              prevUpdateId: vw,
              prevX: Kw,
              prevWidth: sw
            }, xw && xw.length ? function(ww) {
              var dw = ww.data,
                xw = ww.startIndex,
                sw = ww.endIndex,
                Kw = ww.x,
                ow = ww.width,
                vw = ww.travellerWidth;
              if (!dw || !dw.length) return {};
              var Ow = dw.length,
                Ww = (0, fw.f)().domain(Sw()(0, Ow)).range([Kw, Kw + ow - vw]),
                Cw = Ww.domain().map((function(ww) {
                  return Ww(ww)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: Ww(xw),
                endX: Ww(sw),
                scale: Ww,
                scaleValues: Cw
              }
            }({
              data: xw,
              width: sw,
              x: Kw,
              travellerWidth: ow,
              startIndex: Ow,
              endIndex: Ww
            }) : {
              scale: null,
              scaleValues: null
            });
            if (dw.scale && (sw !== dw.prevWidth || Kw !== dw.prevX || ow !== dw.prevTravellerWidth)) {
              dw.scale.range([Kw, Kw + sw - ow]);
              var Cw = dw.scale.domain().map((function(ww) {
                return dw.scale(ww)
              }));
              return {
                prevData: xw,
                prevTravellerWidth: ow,
                prevUpdateId: vw,
                prevX: Kw,
                prevWidth: sw,
                startX: dw.scale(ww.startIndex),
                endX: dw.scale(ww.endIndex),
                scaleValues: Cw
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(ww, dw) {
            for (var xw = 0, sw = ww.length - 1; sw - xw > 1;) {
              var Kw = Math.floor((xw + sw) / 2);
              ww[Kw] > dw ? sw = Kw : xw = Kw
            }
            return dw >= ww[sw] ? sw : xw
          }
        }], Kw && lw(xw.prototype, Kw), ow && lw(xw, ow), Object.defineProperty(xw, "prototype", {
          writable: !1
        }), xw;
        var xw, Kw, ow
      }(sw.PureComponent);
    ew(Zw, "displayName", "Brush"), ew(Zw, "defaultProps", {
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
    var Xw = xw(9826),
      Bw = xw(9910),
      Lw = xw(9918),
      gw = xw(9930),
      wd = xw(9932),
      dd = xw(9139);

    function xd() {
      return xd = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, xd.apply(this, arguments)
    }

    function sd(ww) {
      return sd = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, sd(ww)
    }

    function Kd(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function od(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Kd(Object(xw), !0).forEach((function(dw) {
          Hd(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Kd(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function vd(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, bd(sw.key), sw)
      }
    }

    function Od(ww, dw, xw) {
      return dw = Sd(dw),
        function(ww, dw) {
          if (dw && ("object" === sd(dw) || "function" === typeof dw)) return dw;
          if (void 0 !== dw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, Wd() ? Reflect.construct(dw, xw || [], Sd(ww).constructor) : dw.apply(ww, xw))
    }

    function Wd() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (Wd = function() {
        return !!ww
      })()
    }

    function Sd(ww) {
      return Sd = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, Sd(ww)
    }

    function Cd(ww, dw) {
      return Cd = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, dw) {
        return ww.__proto__ = dw, ww
      }, Cd(ww, dw)
    }

    function Hd(ww, dw, xw) {
      return (dw = bd(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function bd(ww) {
      var dw = function(ww, dw) {
        if ("object" != sd(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != sd(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == sd(dw) ? dw : dw + ""
    }
    var md = function(ww) {
      function dw() {
        return function(ww, dw) {
          if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
        }(this, dw), Od(this, dw, arguments)
      }
      return function(ww, dw) {
        if ("function" !== typeof dw && null !== dw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(dw && dw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), dw && Cd(ww, dw)
      }(dw, ww), xw = dw, (Kw = [{
        key: "render",
        value: function() {
          var ww = this.props,
            xw = ww.x,
            Kw = ww.y,
            ow = ww.r,
            vw = ww.alwaysShow,
            Ow = ww.clipPathId,
            Ww = (0, Tw.y)(xw),
            Sw = (0, Tw.y)(Kw);
          if ((0, dd.e)(void 0 === vw, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !Ww || !Sw) return null;
          var Cw = function(ww) {
            var dw = ww.x,
              xw = ww.y,
              sw = ww.xAxis,
              Kw = ww.yAxis,
              ow = (0, wd.d)({
                x: sw.scale,
                y: Kw.scale
              }),
              vw = ow.apply({
                x: dw,
                y: xw
              }, {
                bandAware: !0
              });
            return (0, gw.c)(ww, "discard") && !ow.isInRange(vw) ? null : vw
          }(this.props);
          if (!Cw) return null;
          var Hw = Cw.x,
            bw = Cw.y,
            mw = this.props,
            Dw = mw.shape,
            Yw = mw.className,
            Mw = od(od({
              clipPath: (0, gw.c)(this.props, "hidden") ? "url(#".concat(Ow, ")") : void 0
            }, (0, Ew.d)(this.props, !0)), {}, {
              cx: Hw,
              cy: bw
            });
          return sw.createElement(Vw.b, {
            className: (0, tw.c)("recharts-reference-dot", Yw)
          }, dw.renderDot(Dw, Mw), Lw.e.renderCallByParent(this.props, {
            x: Hw - ow,
            y: bw - ow,
            width: 2 * ow,
            height: 2 * ow
          }))
        }
      }]) && vd(xw.prototype, Kw), ow && vd(xw, ow), Object.defineProperty(xw, "prototype", {
        writable: !1
      }), xw;
      var xw, Kw, ow
    }(sw.Component);
    Hd(md, "displayName", "ReferenceDot"), Hd(md, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), Hd(md, "renderDot", (function(ww, dw) {
      return sw.isValidElement(ww) ? sw.cloneElement(ww, dw) : Ow()(ww) ? ww(dw) : sw.createElement(Pw.e, xd({}, dw, {
        cx: dw.cx,
        cy: dw.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var Dd = xw(9999);

    function Yd() {
      return Yd = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, Yd.apply(this, arguments)
    }

    function td(ww) {
      return td = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, td(ww)
    }

    function cd(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Md(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? cd(Object(xw), !0).forEach((function(dw) {
          yd(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : cd(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function nd(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, Ed(sw.key), sw)
      }
    }

    function Vd(ww, dw, xw) {
      return dw = Nd(dw),
        function(ww, dw) {
          if (dw && ("object" === td(dw) || "function" === typeof dw)) return dw;
          if (void 0 !== dw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, Id() ? Reflect.construct(dw, xw || [], Nd(ww).constructor) : dw.apply(ww, xw))
    }

    function Id() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (Id = function() {
        return !!ww
      })()
    }

    function Nd(ww) {
      return Nd = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, Nd(ww)
    }

    function Pd(ww, dw) {
      return Pd = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, dw) {
        return ww.__proto__ = dw, ww
      }, Pd(ww, dw)
    }

    function yd(ww, dw, xw) {
      return (dw = Ed(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Ed(ww) {
      var dw = function(ww, dw) {
        if ("object" != td(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != td(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == td(dw) ? dw : dw + ""
    }
    var fd = function(ww) {
      function dw() {
        return function(ww, dw) {
          if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
        }(this, dw), Vd(this, dw, arguments)
      }
      return function(ww, dw) {
        if ("function" !== typeof dw && null !== dw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(dw && dw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), dw && Pd(ww, dw)
      }(dw, ww), xw = dw, (Kw = [{
        key: "render",
        value: function() {
          var ww = this.props,
            xw = ww.x1,
            Kw = ww.x2,
            ow = ww.y1,
            vw = ww.y2,
            Ow = ww.className,
            Ww = ww.alwaysShow,
            Sw = ww.clipPathId;
          (0, dd.e)(void 0 === Ww, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var Cw = (0, Tw.y)(xw),
            Hw = (0, Tw.y)(Kw),
            bw = (0, Tw.y)(ow),
            mw = (0, Tw.y)(vw),
            Dw = this.props.shape;
          if (!Cw && !Hw && !bw && !mw && !Dw) return null;
          var Yw = function(ww, dw, xw, sw, Kw) {
            var ow = Kw.x1,
              vw = Kw.x2,
              Ow = Kw.y1,
              Ww = Kw.y2,
              Sw = Kw.xAxis,
              Cw = Kw.yAxis;
            if (!Sw || !Cw) return null;
            var Hw = (0, wd.d)({
                x: Sw.scale,
                y: Cw.scale
              }),
              bw = {
                x: ww ? Hw.x.apply(ow, {
                  position: "start"
                }) : Hw.x.rangeMin,
                y: xw ? Hw.y.apply(Ow, {
                  position: "start"
                }) : Hw.y.rangeMin
              },
              mw = {
                x: dw ? Hw.x.apply(vw, {
                  position: "end"
                }) : Hw.x.rangeMax,
                y: sw ? Hw.y.apply(Ww, {
                  position: "end"
                }) : Hw.y.rangeMax
              };
            return !(0, gw.c)(Kw, "discard") || Hw.isInRange(bw) && Hw.isInRange(mw) ? (0, wd.n)(bw, mw) : null
          }(Cw, Hw, bw, mw, this.props);
          if (!Yw && !Dw) return null;
          var Mw = (0, gw.c)(this.props, "hidden") ? "url(#".concat(Sw, ")") : void 0;
          return sw.createElement(Vw.b, {
            className: (0, tw.c)("recharts-reference-area", Ow)
          }, dw.renderRect(Dw, Md(Md({
            clipPath: Mw
          }, (0, Ew.d)(this.props, !0)), Yw)), Lw.e.renderCallByParent(this.props, Yw))
        }
      }]) && nd(xw.prototype, Kw), ow && nd(xw, ow), Object.defineProperty(xw, "prototype", {
        writable: !1
      }), xw;
      var xw, Kw, ow
    }(sw.Component);

    function Jd(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return pd(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || function(ww, dw) {
        if (!ww) return;
        if ("string" === typeof ww) return pd(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === xw && ww.constructor && (xw = ww.constructor.name);
        if ("Map" === xw || "Set" === xw) return Array.from(ww);
        if ("Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw)) return pd(ww, dw)
      }(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function pd(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }
    yd(fd, "displayName", "ReferenceArea"), yd(fd, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), yd(fd, "renderRect", (function(ww, dw) {
      return sw.isValidElement(ww) ? sw.cloneElement(ww, dw) : Ow()(ww) ? ww(dw) : sw.createElement(yw.b, Yd({}, dw, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var Td = function(ww, dw, xw, sw, Kw) {
        var ow = (0, Ew.g)(ww, Dd.c),
          vw = (0, Ew.g)(ww, md),
          Ow = [].concat(Jd(ow), Jd(vw)),
          Ww = (0, Ew.g)(ww, fd),
          Sw = "".concat(sw, "Id"),
          Cw = sw[0],
          Hw = dw;
        if (Ow.length && (Hw = Ow.reduce((function(ww, dw) {
            if (dw.props[Sw] === xw && (0, gw.c)(dw.props, "extendDomain") && (0, Tw.C)(dw.props[Cw])) {
              var sw = dw.props[Cw];
              return [Math.min(ww[0], sw), Math.max(ww[1], sw)]
            }
            return ww
          }), Hw)), Ww.length) {
          var bw = "".concat(Cw, "1"),
            mw = "".concat(Cw, "2");
          Hw = Ww.reduce((function(ww, dw) {
            if (dw.props[Sw] === xw && (0, gw.c)(dw.props, "extendDomain") && (0, Tw.C)(dw.props[bw]) && (0, Tw.C)(dw.props[mw])) {
              var sw = dw.props[bw],
                Kw = dw.props[mw];
              return [Math.min(ww[0], sw, Kw), Math.max(ww[1], sw, Kw)]
            }
            return ww
          }), Hw)
        }
        return Kw && Kw.length && (Hw = Kw.reduce((function(ww, dw) {
          return (0, Tw.C)(dw) ? [Math.min(ww[0], dw), Math.max(ww[1], dw)] : ww
        }), Hw)), Hw
      },
      Ud = xw(9925),
      Ad = xw(9168),
      jd = xw(26),
      hd = new(xw.n(jd)()),
      qd = "recharts.syncMouseEvents",
      ud = xw(9175);

    function rd(ww) {
      return rd = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, rd(ww)
    }

    function ld(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, Qd(sw.key), sw)
      }
    }

    function kd(ww, dw, xw) {
      return (dw = Qd(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Qd(ww) {
      var dw = function(ww, dw) {
        if ("object" != rd(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != rd(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == rd(dw) ? dw : dw + ""
    }
    var Rd = function() {
      return ww = function ww() {
        ! function(ww, dw) {
          if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
        }(this, ww), kd(this, "activeIndex", 0), kd(this, "coordinateList", []), kd(this, "layout", "horizontal")
      }, (dw = [{
        key: "setDetails",
        value: function(ww) {
          var dw, xw = ww.coordinateList,
            sw = void 0 === xw ? null : xw,
            Kw = ww.container,
            ow = void 0 === Kw ? null : Kw,
            vw = ww.layout,
            Ow = void 0 === vw ? null : vw,
            Ww = ww.offset,
            Sw = void 0 === Ww ? null : Ww,
            Cw = ww.mouseHandlerCallback,
            Hw = void 0 === Cw ? null : Cw;
          this.coordinateList = null !== (dw = null !== sw && void 0 !== sw ? sw : this.coordinateList) && void 0 !== dw ? dw : [], this.container = null !== ow && void 0 !== ow ? ow : this.container, this.layout = null !== Ow && void 0 !== Ow ? Ow : this.layout, this.offset = null !== Sw && void 0 !== Sw ? Sw : this.offset, this.mouseHandlerCallback = null !== Hw && void 0 !== Hw ? Hw : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(ww) {
          if (0 !== this.coordinateList.length) switch (ww.key) {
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
        value: function(ww) {
          this.activeIndex = ww
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var ww, dw;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var xw = this.container.getBoundingClientRect(),
              sw = xw.x,
              Kw = xw.y,
              ow = xw.height,
              vw = this.coordinateList[this.activeIndex].coordinate,
              Ow = (null === (ww = window) || void 0 === ww ? void 0 : ww.scrollX) || 0,
              Ww = (null === (dw = window) || void 0 === dw ? void 0 : dw.scrollY) || 0,
              Sw = sw + vw + Ow,
              Cw = Kw + this.offset.top + ow / 2 + Ww;
            this.mouseHandlerCallback({
              pageX: Sw,
              pageY: Cw
            })
          }
        }
      }]) && ld(ww.prototype, dw), xw && ld(ww, xw), Object.defineProperty(ww, "prototype", {
        writable: !1
      }), ww;
      var ww, dw, xw
    }();
    var zd = xw(9979),
      ed = xw(10046);

    function Gd(ww) {
      return Gd = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Gd(ww)
    }
    var Fd = ["x", "y", "top", "left", "width", "height", "className"];

    function Zd() {
      return Zd = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, Zd.apply(this, arguments)
    }

    function Xd(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Bd(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != Gd(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != Gd(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Gd(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Ld(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, sw)) {
            if (dw.indexOf(sw) >= 0) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }
    var gd = function(ww, dw, xw, sw, Kw, ow) {
        return "M".concat(ww, ",").concat(Kw, "v").concat(sw, "M").concat(ow, ",").concat(dw, "h").concat(xw)
      },
      wx = function(ww) {
        var dw = ww.x,
          xw = void 0 === dw ? 0 : dw,
          Kw = ww.y,
          ow = void 0 === Kw ? 0 : Kw,
          vw = ww.top,
          Ow = void 0 === vw ? 0 : vw,
          Ww = ww.left,
          Sw = void 0 === Ww ? 0 : Ww,
          Cw = ww.width,
          Hw = void 0 === Cw ? 0 : Cw,
          bw = ww.height,
          mw = void 0 === bw ? 0 : bw,
          Dw = ww.className,
          Yw = function(ww) {
            for (var dw = 1; dw < arguments.length; dw++) {
              var xw = null != arguments[dw] ? arguments[dw] : {};
              dw % 2 ? Xd(Object(xw), !0).forEach((function(dw) {
                Bd(ww, dw, xw[dw])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Xd(Object(xw)).forEach((function(dw) {
                Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
              }))
            }
            return ww
          }({
            x: xw,
            y: ow,
            top: Ow,
            left: Sw,
            width: Hw,
            height: mw
          }, Ld(ww, Fd));
        return (0, Tw.C)(xw) && (0, Tw.C)(ow) && (0, Tw.C)(Hw) && (0, Tw.C)(mw) && (0, Tw.C)(Ow) && (0, Tw.C)(Sw) ? sw.createElement("path", Zd({}, (0, Ew.d)(Yw, !0), {
          className: (0, tw.c)("recharts-cross", Dw),
          d: gd(xw, ow, Hw, mw, Ow, Sw)
        })) : null
      };

    function dx(ww) {
      var dw = ww.cx,
        xw = ww.cy,
        sw = ww.radius,
        Kw = ww.startAngle,
        ow = ww.endAngle;
      return {
        points: [(0, Ud.i)(dw, xw, sw, Kw), (0, Ud.i)(dw, xw, sw, ow)],
        cx: dw,
        cy: xw,
        radius: sw,
        startAngle: Kw,
        endAngle: ow
      }
    }
    var xx = xw(9994);

    function sx(ww, dw, xw) {
      var sw, Kw, ow, vw;
      if ("horizontal" === ww) ow = sw = dw.x, Kw = xw.top, vw = xw.top + xw.height;
      else if ("vertical" === ww) vw = Kw = dw.y, sw = xw.left, ow = xw.left + xw.width;
      else if (null != dw.cx && null != dw.cy) {
        if ("centric" !== ww) return dx(dw);
        var Ow = dw.cx,
          Ww = dw.cy,
          Sw = dw.innerRadius,
          Cw = dw.outerRadius,
          Hw = dw.angle,
          bw = (0, Ud.i)(Ow, Ww, Sw, Hw),
          mw = (0, Ud.i)(Ow, Ww, Cw, Hw);
        sw = bw.x, Kw = bw.y, ow = mw.x, vw = mw.y
      }
      return [{
        x: sw,
        y: Kw
      }, {
        x: ow,
        y: vw
      }]
    }

    function Kx(ww) {
      return Kx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Kx(ww)
    }

    function ox(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function vx(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? ox(Object(xw), !0).forEach((function(dw) {
          Ox(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : ox(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Ox(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != Kx(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != Kx(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Kx(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Wx(ww) {
      var dw, xw, Kw, ow = ww.element,
        vw = ww.tooltipEventType,
        Ow = ww.isActive,
        Ww = ww.activeCoordinate,
        Sw = ww.activePayload,
        Cw = ww.offset,
        Hw = ww.activeTooltipIndex,
        bw = ww.tooltipAxisBandSize,
        mw = ww.layout,
        Dw = ww.chartName,
        Yw = null !== (dw = ow.props.cursor) && void 0 !== dw ? dw : null === (xw = ow.type.defaultProps) || void 0 === xw ? void 0 : xw.cursor;
      if (!ow || !Yw || !Ow || !Ww || "ScatterChart" !== Dw && "axis" !== vw) return null;
      var Mw = ed.d;
      if ("ScatterChart" === Dw) Kw = Ww, Mw = wx;
      else if ("BarChart" === Dw) Kw = function(ww, dw, xw, sw) {
        var Kw = sw / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === ww ? dw.x - Kw : xw.left + .5,
          y: "horizontal" === ww ? xw.top + .5 : dw.y - Kw,
          width: "horizontal" === ww ? sw : xw.width - 1,
          height: "horizontal" === ww ? xw.height - 1 : sw
        }
      }(mw, Ww, Cw, bw), Mw = yw.b;
      else if ("radial" === mw) {
        var nw = dx(Ww),
          Vw = nw.cx,
          Iw = nw.cy,
          Nw = nw.radius;
        Kw = {
          cx: Vw,
          cy: Iw,
          startAngle: nw.startAngle,
          endAngle: nw.endAngle,
          innerRadius: Nw,
          outerRadius: Nw
        }, Mw = xx.b
      } else Kw = {
        points: sx(mw, Ww, Cw)
      }, Mw = ed.d;
      var Pw = vx(vx(vx(vx({
        stroke: "#ccc",
        pointerEvents: "none"
      }, Cw), Kw), (0, Ew.d)(Yw, !1)), {}, {
        payload: Sw,
        payloadIndex: Hw,
        className: (0, tw.c)("recharts-tooltip-cursor", Yw.className)
      });
      return (0, sw.isValidElement)(Yw) ? (0, sw.cloneElement)(Yw, Pw) : (0, sw.createElement)(Mw, Pw)
    }
    var Sx = xw(10018),
      Cx = ["item"],
      Hx = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function bx(ww) {
      return bx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, bx(ww)
    }

    function mx() {
      return mx = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, mx.apply(this, arguments)
    }

    function Dx(ww, dw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, dw) {
        var xw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != xw) {
          var sw, Kw, ow, vw, Ow = [],
            Ww = !0,
            Sw = !1;
          try {
            if (ow = (xw = xw.call(ww)).next, 0 === dw) {
              if (Object(xw) !== xw) return;
              Ww = !1
            } else
              for (; !(Ww = (sw = ow.call(xw)).done) && (Ow.push(sw.value), Ow.length !== dw); Ww = !0);
          } catch (ww) {
            Sw = !0, Kw = ww
          } finally {
            try {
              if (!Ww && null != xw.return && (vw = xw.return(), Object(vw) !== vw)) return
            } finally {
              if (Sw) throw Kw
            }
          }
          return Ow
        }
      }(ww, dw) || Nx(ww, dw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Yx(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, sw)) {
            if (dw.indexOf(sw) >= 0) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }

    function tx(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, Jx(sw.key), sw)
      }
    }

    function cx(ww, dw, xw) {
      return dw = nx(dw),
        function(ww, dw) {
          if (dw && ("object" === bx(dw) || "function" === typeof dw)) return dw;
          if (void 0 !== dw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, Mx() ? Reflect.construct(dw, xw || [], nx(ww).constructor) : dw.apply(ww, xw))
    }

    function Mx() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (Mx = function() {
        return !!ww
      })()
    }

    function nx(ww) {
      return nx = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, nx(ww)
    }

    function Vx(ww, dw) {
      return Vx = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, dw) {
        return ww.__proto__ = dw, ww
      }, Vx(ww, dw)
    }

    function Ix(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return Px(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || Nx(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Nx(ww, dw) {
      if (ww) {
        if ("string" === typeof ww) return Px(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        return "Object" === xw && ww.constructor && (xw = ww.constructor.name), "Map" === xw || "Set" === xw ? Array.from(ww) : "Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw) ? Px(ww, dw) : void 0
      }
    }

    function Px(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }

    function yx(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Ex(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? yx(Object(xw), !0).forEach((function(dw) {
          fx(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : yx(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function fx(ww, dw, xw) {
      return (dw = Jx(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Jx(ww) {
      var dw = function(ww, dw) {
        if ("object" != bx(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != bx(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == bx(dw) ? dw : dw + ""
    }
    var px = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      Tx = {
        width: "100%",
        height: "100%"
      },
      Ux = {
        x: 0,
        y: 0
      };

    function ix(ww) {
      return ww
    }
    var ax = function(ww, dw) {
      var xw = dw.graphicalItems,
        sw = dw.dataStartIndex,
        Kw = dw.dataEndIndex,
        ow = (null !== xw && void 0 !== xw ? xw : []).reduce((function(ww, dw) {
          var xw = dw.props.data;
          return xw && xw.length ? [].concat(Ix(ww), Ix(xw)) : ww
        }), []);
      return ow.length > 0 ? ow : ww && ww.length && (0, Tw.C)(sw) && (0, Tw.C)(Kw) ? ww.slice(sw, Kw + 1) : []
    };

    function Ax(ww) {
      return "number" === ww ? [0, "auto"] : void 0
    }
    var jx = function(ww, dw, xw, sw) {
        var Kw = ww.graphicalItems,
          ow = ww.tooltipAxis,
          vw = ax(dw, ww);
        return xw < 0 || !Kw || !Kw.length || xw >= vw.length ? null : Kw.reduce((function(Kw, Ow) {
          var Ww, Sw, Cw = null !== (Ww = Ow.props.data) && void 0 !== Ww ? Ww : dw;
          if (Cw && ww.dataStartIndex + ww.dataEndIndex !== 0 && ww.dataEndIndex - ww.dataStartIndex >= xw && (Cw = Cw.slice(ww.dataStartIndex, ww.dataEndIndex + 1)), ow.dataKey && !ow.allowDuplicatedCategory) {
            var Hw = void 0 === Cw ? vw : Cw;
            Sw = (0, Tw.g)(Hw, ow.dataKey, sw)
          } else Sw = Cw && Cw[xw] || vw[xw];
          return Sw ? [].concat(Ix(Kw), [(0, pw.db)(Ow, Sw)]) : Kw
        }), [])
      },
      hx = function(ww, dw, xw, sw) {
        var Kw = sw || {
            x: ww.chartX,
            y: ww.chartY
          },
          ow = function(ww, dw) {
            return "horizontal" === dw ? ww.x : "vertical" === dw ? ww.y : "centric" === dw ? ww.angle : ww.radius
          }(Kw, xw),
          vw = ww.orderedTooltipTicks,
          Ow = ww.tooltipAxis,
          Ww = ww.tooltipTicks,
          Sw = (0, pw.h)(ow, vw, Ww, Ow);
        if (Sw >= 0 && Ww) {
          var Cw = Ww[Sw] && Ww[Sw].value,
            Hw = jx(ww, dw, Sw, Cw),
            bw = function(ww, dw, xw, sw) {
              var Kw = dw.find((function(ww) {
                return ww && ww.index === xw
              }));
              if (Kw) {
                if ("horizontal" === ww) return {
                  x: Kw.coordinate,
                  y: sw.y
                };
                if ("vertical" === ww) return {
                  x: sw.x,
                  y: Kw.coordinate
                };
                if ("centric" === ww) {
                  var ow = Kw.coordinate,
                    vw = sw.radius;
                  return Ex(Ex(Ex({}, sw), (0, Ud.i)(sw.cx, sw.cy, vw, ow)), {}, {
                    angle: ow,
                    radius: vw
                  })
                }
                var Ow = Kw.coordinate,
                  Ww = sw.angle;
                return Ex(Ex(Ex({}, sw), (0, Ud.i)(sw.cx, sw.cy, Ow, Ww)), {}, {
                  angle: Ww,
                  radius: Ow
                })
              }
              return Ux
            }(xw, vw, Sw, Kw);
          return {
            activeTooltipIndex: Sw,
            activeLabel: Cw,
            activePayload: Hw,
            activeCoordinate: bw
          }
        }
        return null
      },
      qx = function(ww, dw) {
        var xw = dw.axes,
          sw = dw.graphicalItems,
          Kw = dw.axisType,
          vw = dw.axisIdKey,
          Ow = dw.stackGroups,
          Ww = dw.dataStartIndex,
          Cw = dw.dataEndIndex,
          Hw = ww.layout,
          bw = ww.children,
          mw = ww.stackOffset,
          Dw = (0, pw.gb)(Hw, Kw);
        return xw.reduce((function(dw, xw) {
          var Yw, tw = void 0 !== xw.type.defaultProps ? Ex(Ex({}, xw.type.defaultProps), xw.props) : xw.props,
            Mw = tw.type,
            nw = tw.dataKey,
            Vw = tw.allowDataOverflow,
            Iw = tw.allowDuplicatedCategory,
            Nw = tw.scale,
            Pw = tw.ticks,
            yw = tw.includeHidden,
            Ew = tw[vw];
          if (dw[Ew]) return dw;
          var fw, Jw, Uw, iw = ax(ww.data, {
              graphicalItems: sw.filter((function(ww) {
                var dw;
                return (vw in ww.props ? ww.props[vw] : null === (dw = ww.type.defaultProps) || void 0 === dw ? void 0 : dw[vw]) === Ew
              })),
              dataStartIndex: Ww,
              dataEndIndex: Cw
            }),
            aw = iw.length;
          (function(ww, dw, xw) {
            if ("number" === xw && !0 === dw && Array.isArray(ww)) {
              var sw = null === ww || void 0 === ww ? void 0 : ww[0],
                Kw = null === ww || void 0 === ww ? void 0 : ww[1];
              if (sw && Kw && (0, Tw.C)(sw) && (0, Tw.C)(Kw)) return !0
            }
            return !1
          })(tw.domain, Vw, Mw) && (fw = (0, pw.rb)(tw.domain, null, Vw), !Dw || "number" !== Mw && "auto" === Nw || (Uw = (0, pw.M)(iw, nw, "category")));
          var Aw = Ax(Mw);
          if (!fw || 0 === fw.length) {
            var jw, hw = null !== (jw = tw.domain) && void 0 !== jw ? jw : Aw;
            if (nw) {
              if (fw = (0, pw.M)(iw, nw, Mw), "category" === Mw && Dw) {
                var qw = (0, Tw.s)(fw);
                Iw && qw ? (Jw = fw, fw = Sw()(0, aw)) : Iw || (fw = (0, pw.ib)(hw, fw, xw).reduce((function(ww, dw) {
                  return ww.indexOf(dw) >= 0 ? ww : [].concat(Ix(ww), [dw])
                }), []))
              } else if ("category" === Mw) fw = Iw ? fw.filter((function(ww) {
                return "" !== ww && !ow()(ww)
              })) : (0, pw.ib)(hw, fw, xw).reduce((function(ww, dw) {
                return ww.indexOf(dw) >= 0 || "" === dw || ow()(dw) ? ww : [].concat(Ix(ww), [dw])
              }), []);
              else if ("number" === Mw) {
                var uw = (0, pw.mb)(iw, sw.filter((function(ww) {
                  var dw, xw, sw = vw in ww.props ? ww.props[vw] : null === (dw = ww.type.defaultProps) || void 0 === dw ? void 0 : dw[vw],
                    Kw = "hide" in ww.props ? ww.props.hide : null === (xw = ww.type.defaultProps) || void 0 === xw ? void 0 : xw.hide;
                  return sw === Ew && (yw || !Kw)
                })), nw, Kw, Hw);
                uw && (fw = uw)
              }!Dw || "number" !== Mw && "auto" === Nw || (Uw = (0, pw.M)(iw, nw, "category"))
            } else fw = Dw ? Sw()(0, aw) : Ow && Ow[Ew] && Ow[Ew].hasStack && "number" === Mw ? "expand" === mw ? [0, 1] : (0, pw.R)(Ow[Ew].stackGroups, Ww, Cw) : (0, pw.O)(iw, sw.filter((function(ww) {
              var dw = vw in ww.props ? ww.props[vw] : ww.type.defaultProps[vw],
                xw = "hide" in ww.props ? ww.props.hide : ww.type.defaultProps.hide;
              return dw === Ew && (yw || !xw)
            })), Mw, Hw, !0);
            if ("number" === Mw) fw = Td(bw, fw, Ew, Kw, Pw), hw && (fw = (0, pw.rb)(hw, fw, Vw));
            else if ("category" === Mw && hw) {
              var rw = hw;
              fw.every((function(ww) {
                return rw.indexOf(ww) >= 0
              })) && (fw = rw)
            }
          }
          return Ex(Ex({}, dw), {}, fx({}, Ew, Ex(Ex({}, tw), {}, {
            axisType: Kw,
            domain: fw,
            categoricalDomain: Uw,
            duplicateDomain: Jw,
            originalDomain: null !== (Yw = tw.domain) && void 0 !== Yw ? Yw : Aw,
            isCategorical: Dw,
            layout: Hw
          })))
        }), {})
      },
      ux = function(ww, dw) {
        var xw = dw.axisType,
          sw = void 0 === xw ? "xAxis" : xw,
          Kw = dw.AxisComp,
          ow = dw.graphicalItems,
          vw = dw.stackGroups,
          Ow = dw.dataStartIndex,
          Ww = dw.dataEndIndex,
          Cw = ww.children,
          bw = "".concat(sw, "Id"),
          mw = (0, Ew.g)(Cw, Kw),
          Dw = {};
        return mw && mw.length ? Dw = qx(ww, {
          axes: mw,
          graphicalItems: ow,
          axisType: sw,
          axisIdKey: bw,
          stackGroups: vw,
          dataStartIndex: Ow,
          dataEndIndex: Ww
        }) : ow && ow.length && (Dw = function(ww, dw) {
          var xw = dw.graphicalItems,
            sw = dw.Axis,
            Kw = dw.axisType,
            ow = dw.axisIdKey,
            vw = dw.stackGroups,
            Ow = dw.dataStartIndex,
            Ww = dw.dataEndIndex,
            Cw = ww.layout,
            bw = ww.children,
            mw = ax(ww.data, {
              graphicalItems: xw,
              dataStartIndex: Ow,
              dataEndIndex: Ww
            }),
            Dw = mw.length,
            Yw = (0, pw.gb)(Cw, Kw),
            tw = -1;
          return xw.reduce((function(ww, dw) {
            var Mw, nw = (void 0 !== dw.type.defaultProps ? Ex(Ex({}, dw.type.defaultProps), dw.props) : dw.props)[ow],
              Vw = Ax("number");
            return ww[nw] ? ww : (tw++, Yw ? Mw = Sw()(0, Dw) : vw && vw[nw] && vw[nw].hasStack ? (Mw = (0, pw.R)(vw[nw].stackGroups, Ow, Ww), Mw = Td(bw, Mw, nw, Kw)) : (Mw = (0, pw.rb)(Vw, (0, pw.O)(mw, xw.filter((function(ww) {
              var dw, xw, sw = ow in ww.props ? ww.props[ow] : null === (dw = ww.type.defaultProps) || void 0 === dw ? void 0 : dw[ow],
                Kw = "hide" in ww.props ? ww.props.hide : null === (xw = ww.type.defaultProps) || void 0 === xw ? void 0 : xw.hide;
              return sw === nw && !Kw
            })), "number", Cw), sw.defaultProps.allowDataOverflow), Mw = Td(bw, Mw, nw, Kw)), Ex(Ex({}, ww), {}, fx({}, nw, Ex(Ex({
              axisType: Kw
            }, sw.defaultProps), {}, {
              hide: !0,
              orientation: Hw()(px, "".concat(Kw, ".").concat(tw % 2), null),
              domain: Mw,
              originalDomain: Vw,
              isCategorical: Yw,
              layout: Cw
            }))))
          }), {})
        }(ww, {
          Axis: Kw,
          graphicalItems: ow,
          axisType: sw,
          axisIdKey: bw,
          stackGroups: vw,
          dataStartIndex: Ow,
          dataEndIndex: Ww
        })), Dw
      },
      rx = function(ww) {
        var dw = ww.children,
          xw = ww.defaultShowTooltip,
          sw = (0, Ew.j)(dw, Zw),
          Kw = 0,
          ow = 0;
        return ww.data && 0 !== ww.data.length && (ow = ww.data.length - 1), sw && sw.props && (sw.props.startIndex >= 0 && (Kw = sw.props.startIndex), sw.props.endIndex >= 0 && (ow = sw.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: Kw,
          dataEndIndex: ow,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(xw)
        }
      },
      lx = function(ww) {
        return "horizontal" === ww ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === ww ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === ww ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      kx = function(ww, dw) {
        return "xAxis" === dw ? ww[dw].width : "yAxis" === dw ? ww[dw].height : void 0
      },
      Qx = function(ww) {
        var dw = ww.chartName,
          xw = ww.GraphicalChild,
          Kw = ww.defaultTooltipEventType,
          vw = void 0 === Kw ? "axis" : Kw,
          Ww = ww.validateTooltipEventTypes,
          Sw = void 0 === Ww ? ["axis"] : Ww,
          Cw = ww.axisComponents,
          bw = ww.legendContent,
          Dw = ww.formatAxisMap,
          fw = ww.defaultProps,
          Jw = function(ww, dw) {
            var xw = dw.graphicalItems,
              sw = dw.stackGroups,
              Kw = dw.offset,
              vw = dw.updateId,
              Ow = dw.dataStartIndex,
              Ww = dw.dataEndIndex,
              Sw = ww.barSize,
              Hw = ww.layout,
              bw = ww.barGap,
              mw = ww.barCategoryGap,
              Dw = ww.maxBarSize,
              Yw = lx(Hw),
              tw = Yw.numericAxisName,
              nw = Yw.cateAxisName,
              Vw = function(ww) {
                return !(!ww || !ww.length) && ww.some((function(ww) {
                  var dw = (0, Ew.k)(ww && ww.type);
                  return dw && dw.indexOf("Bar") >= 0
                }))
              }(xw),
              Iw = [];
            return xw.forEach((function(xw, Yw) {
              var Nw = ax(ww.data, {
                  graphicalItems: [xw],
                  dataStartIndex: Ow,
                  dataEndIndex: Ww
                }),
                Pw = void 0 !== xw.type.defaultProps ? Ex(Ex({}, xw.type.defaultProps), xw.props) : xw.props,
                yw = Pw.dataKey,
                fw = Pw.maxBarSize,
                Jw = Pw["".concat(tw, "Id")],
                Tw = Pw["".concat(nw, "Id")],
                Uw = Cw.reduce((function(ww, xw) {
                  var sw = dw["".concat(xw.axisType, "Map")],
                    Kw = Pw["".concat(xw.axisType, "Id")];
                  sw && sw[Kw] || "zAxis" === xw.axisType || (0, Mw.e)(!1);
                  var ow = sw[Kw];
                  return Ex(Ex({}, ww), {}, fx(fx({}, xw.axisType, ow), "".concat(xw.axisType, "Ticks"), (0, pw.$)(ow)))
                }), {}),
                iw = Uw[nw],
                aw = Uw["".concat(nw, "Ticks")],
                Aw = sw && sw[Jw] && sw[Jw].hasStack && (0, pw._)(xw, sw[Jw].stackGroups),
                jw = (0, Ew.k)(xw.type).indexOf("Bar") >= 0,
                hw = (0, pw.t)(iw, aw),
                qw = [],
                uw = Vw && (0, pw.y)({
                  barSize: Sw,
                  stackGroups: sw,
                  totalSize: kx(Uw, nw)
                });
              if (jw) {
                var rw, lw, kw = ow()(fw) ? Dw : fw,
                  Qw = null !== (rw = null !== (lw = (0, pw.t)(iw, aw, !0)) && void 0 !== lw ? lw : kw) && void 0 !== rw ? rw : 0;
                qw = (0, pw.u)({
                  barGap: bw,
                  barCategoryGap: mw,
                  bandSize: Qw !== hw ? Qw : hw,
                  sizeList: uw[Tw],
                  maxBarSize: kw
                }), Qw !== hw && (qw = qw.map((function(ww) {
                  return Ex(Ex({}, ww), {}, {
                    position: Ex(Ex({}, ww.position), {}, {
                      offset: ww.position.offset - Qw / 2
                    })
                  })
                })))
              }
              var Rw = xw && xw.type && xw.type.getComposedData;
              Rw && Iw.push({
                props: Ex(Ex({}, Rw(Ex(Ex({}, Uw), {}, {
                  displayedData: Nw,
                  props: ww,
                  dataKey: yw,
                  item: xw,
                  bandSize: hw,
                  barPosition: qw,
                  offset: Kw,
                  stackedData: Aw,
                  layout: Hw,
                  dataStartIndex: Ow,
                  dataEndIndex: Ww
                }))), {}, fx(fx(fx({
                  key: xw.key || "item-".concat(Yw)
                }, tw, Uw[tw]), nw, Uw[nw]), "animationId", vw)),
                childIndex: (0, Ew.t)(xw, ww.children),
                item: xw
              })
            })), Iw
          },
          Uw = function(ww, sw) {
            var Kw = ww.props,
              ow = ww.dataStartIndex,
              vw = ww.dataEndIndex,
              Ow = ww.updateId;
            if (!(0, Ew.y)({
                props: Kw
              })) return null;
            var Ww = Kw.children,
              Sw = Kw.layout,
              bw = Kw.stackOffset,
              Yw = Kw.data,
              tw = Kw.reverseStackOrder,
              Mw = lx(Sw),
              nw = Mw.numericAxisName,
              Vw = Mw.cateAxisName,
              Iw = (0, Ew.g)(Ww, xw),
              Pw = (0, pw.W)(Yw, Iw, "".concat(nw, "Id"), "".concat(Vw, "Id"), bw, tw),
              yw = Cw.reduce((function(ww, dw) {
                var xw = "".concat(dw.axisType, "Map");
                return Ex(Ex({}, ww), {}, fx({}, xw, ux(Kw, Ex(Ex({}, dw), {}, {
                  graphicalItems: Iw,
                  stackGroups: dw.axisType === nw && Pw,
                  dataStartIndex: ow,
                  dataEndIndex: vw
                }))))
              }), {}),
              fw = function(ww, dw) {
                var xw = ww.props,
                  sw = ww.graphicalItems,
                  Kw = ww.xAxisMap,
                  ow = void 0 === Kw ? {} : Kw,
                  vw = ww.yAxisMap,
                  Ow = void 0 === vw ? {} : vw,
                  Ww = xw.width,
                  Sw = xw.height,
                  Cw = xw.children,
                  bw = xw.margin || {},
                  mw = (0, Ew.j)(Cw, Zw),
                  Dw = (0, Ew.j)(Cw, Nw.b),
                  Yw = Object.keys(Ow).reduce((function(ww, dw) {
                    var xw = Ow[dw],
                      sw = xw.orientation;
                    return xw.mirror || xw.hide ? ww : Ex(Ex({}, ww), {}, fx({}, sw, ww[sw] + xw.width))
                  }), {
                    left: bw.left || 0,
                    right: bw.right || 0
                  }),
                  tw = Object.keys(ow).reduce((function(ww, dw) {
                    var xw = ow[dw],
                      sw = xw.orientation;
                    return xw.mirror || xw.hide ? ww : Ex(Ex({}, ww), {}, fx({}, sw, Hw()(ww, "".concat(sw)) + xw.height))
                  }), {
                    top: bw.top || 0,
                    bottom: bw.bottom || 0
                  }),
                  Mw = Ex(Ex({}, tw), Yw),
                  nw = Mw.bottom;
                mw && (Mw.bottom += mw.props.height || Zw.defaultProps.height), Dw && dw && (Mw = (0, pw.d)(Mw, sw, xw, dw));
                var Vw = Ww - Mw.left - Mw.right,
                  Iw = Sw - Mw.top - Mw.bottom;
                return Ex(Ex({
                  brushBottom: nw
                }, Mw), {}, {
                  width: Math.max(Vw, 0),
                  height: Math.max(Iw, 0)
                })
              }(Ex(Ex({}, yw), {}, {
                props: Kw,
                graphicalItems: Iw
              }), null === sw || void 0 === sw ? void 0 : sw.legendBBox);
            Object.keys(yw).forEach((function(ww) {
              yw[ww] = Dw(Kw, yw[ww], fw, ww.replace("Map", ""), dw)
            }));
            var Uw = function(ww) {
                var dw = (0, Tw.k)(ww),
                  xw = (0, pw.$)(dw, !1, !0);
                return {
                  tooltipTicks: xw,
                  orderedTooltipTicks: mw()(xw, (function(ww) {
                    return ww.coordinate
                  })),
                  tooltipAxis: dw,
                  tooltipAxisBandSize: (0, pw.t)(dw, xw)
                }
              }(yw["".concat(Vw, "Map")]),
              iw = Jw(Kw, Ex(Ex({}, yw), {}, {
                dataStartIndex: ow,
                dataEndIndex: vw,
                updateId: Ow,
                graphicalItems: Iw,
                stackGroups: Pw,
                offset: fw
              }));
            return Ex(Ex({
              formattedGraphicalItems: iw,
              graphicalItems: Iw,
              offset: fw,
              stackGroups: Pw
            }, Uw), yw)
          },
          iw = function(ww) {
            function xw(ww) {
              var Kw, vw, Ww;
              return function(ww, dw) {
                if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
              }(this, xw), fx(Ww = cx(this, xw, [ww]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), fx(Ww, "accessibilityManager", new Rd), fx(Ww, "handleLegendBBoxUpdate", (function(ww) {
                if (ww) {
                  var dw = Ww.state,
                    xw = dw.dataStartIndex,
                    sw = dw.dataEndIndex,
                    Kw = dw.updateId;
                  Ww.setState(Ex({
                    legendBBox: ww
                  }, Uw({
                    props: Ww.props,
                    dataStartIndex: xw,
                    dataEndIndex: sw,
                    updateId: Kw
                  }, Ex(Ex({}, Ww.state), {}, {
                    legendBBox: ww
                  }))))
                }
              })), fx(Ww, "handleReceiveSyncEvent", (function(ww, dw, xw) {
                if (Ww.props.syncId === ww) {
                  if (xw === Ww.eventEmitterSymbol && "function" !== typeof Ww.props.syncMethod) return;
                  Ww.applySyncEvent(dw)
                }
              })), fx(Ww, "handleBrushChange", (function(ww) {
                var dw = ww.startIndex,
                  xw = ww.endIndex;
                if (dw !== Ww.state.dataStartIndex || xw !== Ww.state.dataEndIndex) {
                  var sw = Ww.state.updateId;
                  Ww.setState((function() {
                    return Ex({
                      dataStartIndex: dw,
                      dataEndIndex: xw
                    }, Uw({
                      props: Ww.props,
                      dataStartIndex: dw,
                      dataEndIndex: xw,
                      updateId: sw
                    }, Ww.state))
                  })), Ww.triggerSyncEvent({
                    dataStartIndex: dw,
                    dataEndIndex: xw
                  })
                }
              })), fx(Ww, "handleMouseEnter", (function(ww) {
                var dw = Ww.getMouseInfo(ww);
                if (dw) {
                  var xw = Ex(Ex({}, dw), {}, {
                    isTooltipActive: !0
                  });
                  Ww.setState(xw), Ww.triggerSyncEvent(xw);
                  var sw = Ww.props.onMouseEnter;
                  Ow()(sw) && sw(xw, ww)
                }
              })), fx(Ww, "triggeredAfterMouseMove", (function(ww) {
                var dw = Ww.getMouseInfo(ww),
                  xw = dw ? Ex(Ex({}, dw), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                Ww.setState(xw), Ww.triggerSyncEvent(xw);
                var sw = Ww.props.onMouseMove;
                Ow()(sw) && sw(xw, ww)
              })), fx(Ww, "handleItemMouseEnter", (function(ww) {
                Ww.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: ww,
                    activePayload: ww.tooltipPayload,
                    activeCoordinate: ww.tooltipPosition || {
                      x: ww.cx,
                      y: ww.cy
                    }
                  }
                }))
              })), fx(Ww, "handleItemMouseLeave", (function() {
                Ww.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), fx(Ww, "handleMouseMove", (function(ww) {
                ww.persist(), Ww.throttleTriggeredAfterMouseMove(ww)
              })), fx(Ww, "handleMouseLeave", (function(ww) {
                Ww.throttleTriggeredAfterMouseMove.cancel();
                var dw = {
                  isTooltipActive: !1
                };
                Ww.setState(dw), Ww.triggerSyncEvent(dw);
                var xw = Ww.props.onMouseLeave;
                Ow()(xw) && xw(dw, ww)
              })), fx(Ww, "handleOuterEvent", (function(ww) {
                var dw, xw = (0, Ew.n)(ww),
                  sw = Hw()(Ww.props, "".concat(xw));
                xw && Ow()(sw) && sw(null !== (dw = /.*touch.*/i.test(xw) ? Ww.getMouseInfo(ww.changedTouches[0]) : Ww.getMouseInfo(ww)) && void 0 !== dw ? dw : {}, ww)
              })), fx(Ww, "handleClick", (function(ww) {
                var dw = Ww.getMouseInfo(ww);
                if (dw) {
                  var xw = Ex(Ex({}, dw), {}, {
                    isTooltipActive: !0
                  });
                  Ww.setState(xw), Ww.triggerSyncEvent(xw);
                  var sw = Ww.props.onClick;
                  Ow()(sw) && sw(xw, ww)
                }
              })), fx(Ww, "handleMouseDown", (function(ww) {
                var dw = Ww.props.onMouseDown;
                Ow()(dw) && dw(Ww.getMouseInfo(ww), ww)
              })), fx(Ww, "handleMouseUp", (function(ww) {
                var dw = Ww.props.onMouseUp;
                Ow()(dw) && dw(Ww.getMouseInfo(ww), ww)
              })), fx(Ww, "handleTouchMove", (function(ww) {
                null != ww.changedTouches && ww.changedTouches.length > 0 && Ww.throttleTriggeredAfterMouseMove(ww.changedTouches[0])
              })), fx(Ww, "handleTouchStart", (function(ww) {
                null != ww.changedTouches && ww.changedTouches.length > 0 && Ww.handleMouseDown(ww.changedTouches[0])
              })), fx(Ww, "handleTouchEnd", (function(ww) {
                null != ww.changedTouches && ww.changedTouches.length > 0 && Ww.handleMouseUp(ww.changedTouches[0])
              })), fx(Ww, "handleDoubleClick", (function(ww) {
                var dw = Ww.props.onDoubleClick;
                Ow()(dw) && dw(Ww.getMouseInfo(ww), ww)
              })), fx(Ww, "handleContextMenu", (function(ww) {
                var dw = Ww.props.onContextMenu;
                Ow()(dw) && dw(Ww.getMouseInfo(ww), ww)
              })), fx(Ww, "triggerSyncEvent", (function(ww) {
                void 0 !== Ww.props.syncId && hd.emit(qd, Ww.props.syncId, ww, Ww.eventEmitterSymbol)
              })), fx(Ww, "applySyncEvent", (function(ww) {
                var dw = Ww.props,
                  xw = dw.layout,
                  sw = dw.syncMethod,
                  Kw = Ww.state.updateId,
                  ow = ww.dataStartIndex,
                  vw = ww.dataEndIndex;
                if (void 0 !== ww.dataStartIndex || void 0 !== ww.dataEndIndex) Ww.setState(Ex({
                  dataStartIndex: ow,
                  dataEndIndex: vw
                }, Uw({
                  props: Ww.props,
                  dataStartIndex: ow,
                  dataEndIndex: vw,
                  updateId: Kw
                }, Ww.state)));
                else if (void 0 !== ww.activeTooltipIndex) {
                  var Ow = ww.chartX,
                    Sw = ww.chartY,
                    Cw = ww.activeTooltipIndex,
                    Hw = Ww.state,
                    bw = Hw.offset,
                    mw = Hw.tooltipTicks;
                  if (!bw) return;
                  if ("function" === typeof sw) Cw = sw(mw, ww);
                  else if ("value" === sw) {
                    Cw = -1;
                    for (var Dw = 0; Dw < mw.length; Dw++)
                      if (mw[Dw].value === ww.activeLabel) {
                        Cw = Dw;
                        break
                      }
                  }
                  var Yw = Ex(Ex({}, bw), {}, {
                      x: bw.left,
                      y: bw.top
                    }),
                    tw = Math.min(Ow, Yw.x + Yw.width),
                    Mw = Math.min(Sw, Yw.y + Yw.height),
                    nw = mw[Cw] && mw[Cw].value,
                    Vw = jx(Ww.state, Ww.props.data, Cw),
                    Iw = mw[Cw] ? {
                      x: "horizontal" === xw ? mw[Cw].coordinate : tw,
                      y: "horizontal" === xw ? Mw : mw[Cw].coordinate
                    } : Ux;
                  Ww.setState(Ex(Ex({}, ww), {}, {
                    activeLabel: nw,
                    activeCoordinate: Iw,
                    activePayload: Vw,
                    activeTooltipIndex: Cw
                  }))
                } else Ww.setState(ww)
              })), fx(Ww, "renderCursor", (function(ww) {
                var xw, Kw = Ww.state,
                  ow = Kw.isTooltipActive,
                  vw = Kw.activeCoordinate,
                  Ow = Kw.activePayload,
                  Sw = Kw.offset,
                  Cw = Kw.activeTooltipIndex,
                  Hw = Kw.tooltipAxisBandSize,
                  bw = Ww.getTooltipEventType(),
                  mw = null !== (xw = ww.props.active) && void 0 !== xw ? xw : ow,
                  Dw = Ww.props.layout,
                  Yw = ww.key || "_recharts-cursor";
                return sw.createElement(Wx, {
                  key: Yw,
                  activeCoordinate: vw,
                  activePayload: Ow,
                  activeTooltipIndex: Cw,
                  chartName: dw,
                  element: ww,
                  isActive: mw,
                  layout: Dw,
                  offset: Sw,
                  tooltipAxisBandSize: Hw,
                  tooltipEventType: bw
                })
              })), fx(Ww, "renderPolarAxis", (function(ww, dw, xw) {
                var Kw = Hw()(ww, "type.axisType"),
                  ow = Hw()(Ww.state, "".concat(Kw, "Map")),
                  vw = ww.type.defaultProps,
                  Ow = void 0 !== vw ? Ex(Ex({}, vw), ww.props) : ww.props,
                  Sw = ow && ow[Ow["".concat(Kw, "Id")]];
                return (0, sw.cloneElement)(ww, Ex(Ex({}, Sw), {}, {
                  className: (0, tw.c)(Kw, Sw.className),
                  key: ww.key || "".concat(dw, "-").concat(xw),
                  ticks: (0, pw.$)(Sw, !0)
                }))
              })), fx(Ww, "renderPolarGrid", (function(ww) {
                var dw = ww.props,
                  xw = dw.radialLines,
                  Kw = dw.polarAngles,
                  ow = dw.polarRadius,
                  vw = Ww.state,
                  Ow = vw.radiusAxisMap,
                  Sw = vw.angleAxisMap,
                  Cw = (0, Tw.k)(Ow),
                  Hw = (0, Tw.k)(Sw),
                  bw = Hw.cx,
                  mw = Hw.cy,
                  Dw = Hw.innerRadius,
                  Yw = Hw.outerRadius;
                return (0, sw.cloneElement)(ww, {
                  polarAngles: Array.isArray(Kw) ? Kw : (0, pw.$)(Hw, !0).map((function(ww) {
                    return ww.coordinate
                  })),
                  polarRadius: Array.isArray(ow) ? ow : (0, pw.$)(Cw, !0).map((function(ww) {
                    return ww.coordinate
                  })),
                  cx: bw,
                  cy: mw,
                  innerRadius: Dw,
                  outerRadius: Yw,
                  key: ww.key || "polar-grid",
                  radialLines: xw
                })
              })), fx(Ww, "renderLegend", (function() {
                var ww = Ww.state.formattedGraphicalItems,
                  dw = Ww.props,
                  xw = dw.children,
                  Kw = dw.width,
                  ow = dw.height,
                  vw = Ww.props.margin || {},
                  Ow = Kw - (vw.left || 0) - (vw.right || 0),
                  Sw = (0, Bw.c)({
                    children: xw,
                    formattedGraphicalItems: ww,
                    legendWidth: Ow,
                    legendContent: bw
                  });
                if (!Sw) return null;
                var Cw = Sw.item,
                  Hw = Yx(Sw, Cx);
                return (0, sw.cloneElement)(Cw, Ex(Ex({}, Hw), {}, {
                  chartWidth: Kw,
                  chartHeight: ow,
                  margin: vw,
                  onBBoxUpdate: Ww.handleLegendBBoxUpdate
                }))
              })), fx(Ww, "renderTooltip", (function() {
                var ww, dw = Ww.props,
                  xw = dw.children,
                  Kw = dw.accessibilityLayer,
                  ow = (0, Ew.j)(xw, Iw.b);
                if (!ow) return null;
                var vw = Ww.state,
                  Ow = vw.isTooltipActive,
                  Sw = vw.activeCoordinate,
                  Cw = vw.activePayload,
                  Hw = vw.activeLabel,
                  bw = vw.offset,
                  mw = null !== (ww = ow.props.active) && void 0 !== ww ? ww : Ow;
                return (0, sw.cloneElement)(ow, {
                  viewBox: Ex(Ex({}, bw), {}, {
                    x: bw.left,
                    y: bw.top
                  }),
                  active: mw,
                  label: Hw,
                  payload: mw ? Cw : [],
                  coordinate: Sw,
                  accessibilityLayer: Kw
                })
              })), fx(Ww, "renderBrush", (function(ww) {
                var dw = Ww.props,
                  xw = dw.margin,
                  Kw = dw.data,
                  ow = Ww.state,
                  vw = ow.offset,
                  Ow = ow.dataStartIndex,
                  Sw = ow.dataEndIndex,
                  Cw = ow.updateId;
                return (0, sw.cloneElement)(ww, {
                  key: ww.key || "_recharts-brush",
                  onChange: (0, pw.p)(Ww.handleBrushChange, ww.props.onChange),
                  data: Kw,
                  x: (0, Tw.C)(ww.props.x) ? ww.props.x : vw.left,
                  y: (0, Tw.C)(ww.props.y) ? ww.props.y : vw.top + vw.height + vw.brushBottom - (xw.bottom || 0),
                  width: (0, Tw.C)(ww.props.width) ? ww.props.width : vw.width,
                  startIndex: Ow,
                  endIndex: Sw,
                  updateId: "brush-".concat(Cw)
                })
              })), fx(Ww, "renderReferenceElement", (function(ww, dw, xw) {
                if (!ww) return null;
                var Kw = Ww.clipPathId,
                  ow = Ww.state,
                  vw = ow.xAxisMap,
                  Ow = ow.yAxisMap,
                  Sw = ow.offset,
                  Cw = ww.type.defaultProps || {},
                  Hw = ww.props,
                  bw = Hw.xAxisId,
                  mw = void 0 === bw ? Cw.xAxisId : bw,
                  Dw = Hw.yAxisId,
                  Yw = void 0 === Dw ? Cw.yAxisId : Dw;
                return (0, sw.cloneElement)(ww, {
                  key: ww.key || "".concat(dw, "-").concat(xw),
                  xAxis: vw[mw],
                  yAxis: Ow[Yw],
                  viewBox: {
                    x: Sw.left,
                    y: Sw.top,
                    width: Sw.width,
                    height: Sw.height
                  },
                  clipPathId: Kw
                })
              })), fx(Ww, "renderActivePoints", (function(ww) {
                var dw = ww.item,
                  sw = ww.activePoint,
                  Kw = ww.basePoint,
                  ow = ww.childIndex,
                  vw = ww.isRange,
                  Ow = [],
                  Ww = dw.props.key,
                  Sw = void 0 !== dw.item.type.defaultProps ? Ex(Ex({}, dw.item.type.defaultProps), dw.item.props) : dw.item.props,
                  Cw = Sw.activeDot,
                  Hw = Ex(Ex({
                    index: ow,
                    dataKey: Sw.dataKey,
                    cx: sw.x,
                    cy: sw.y,
                    r: 4,
                    fill: (0, pw.T)(dw.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: sw.payload,
                    value: sw.value
                  }, (0, Ew.d)(Cw, !1)), (0, ud.n)(Cw));
                return Ow.push(xw.renderActiveDot(Cw, Hw, "".concat(Ww, "-activePoint-").concat(ow))), Kw ? Ow.push(xw.renderActiveDot(Cw, Ex(Ex({}, Hw), {}, {
                  cx: Kw.x,
                  cy: Kw.y
                }), "".concat(Ww, "-basePoint-").concat(ow))) : vw && Ow.push(null), Ow
              })), fx(Ww, "renderGraphicChild", (function(ww, dw, xw) {
                var Kw = Ww.filterFormatItem(ww, dw, xw);
                if (!Kw) return null;
                var vw = Ww.getTooltipEventType(),
                  Ow = Ww.state,
                  Sw = Ow.isTooltipActive,
                  Cw = Ow.tooltipAxis,
                  Hw = Ow.activeTooltipIndex,
                  bw = Ow.activeLabel,
                  mw = Ww.props.children,
                  Dw = (0, Ew.j)(mw, Iw.b),
                  Yw = Kw.props,
                  tw = Yw.points,
                  Mw = Yw.isRange,
                  nw = Yw.baseLine,
                  Vw = void 0 !== Kw.item.type.defaultProps ? Ex(Ex({}, Kw.item.type.defaultProps), Kw.item.props) : Kw.item.props,
                  Nw = Vw.activeDot,
                  Pw = Vw.hide,
                  yw = Vw.activeBar,
                  fw = Vw.activeShape,
                  Jw = Boolean(!Pw && Sw && Dw && (Nw || yw || fw)),
                  Uw = {};
                "axis" !== vw && Dw && "click" === Dw.props.trigger ? Uw = {
                  onClick: (0, pw.p)(Ww.handleItemMouseEnter, ww.props.onClick)
                } : "axis" !== vw && (Uw = {
                  onMouseLeave: (0, pw.p)(Ww.handleItemMouseLeave, ww.props.onMouseLeave),
                  onMouseEnter: (0, pw.p)(Ww.handleItemMouseEnter, ww.props.onMouseEnter)
                });
                var iw = (0, sw.cloneElement)(ww, Ex(Ex({}, Kw.props), Uw));
                if (Jw) {
                  if (!(Hw >= 0)) {
                    var aw, Aw = (null !== (aw = Ww.getItemByXY(Ww.state.activeCoordinate)) && void 0 !== aw ? aw : {
                        graphicalItem: iw
                      }).graphicalItem,
                      jw = Aw.item,
                      hw = void 0 === jw ? ww : jw,
                      qw = Aw.childIndex,
                      uw = Ex(Ex(Ex({}, Kw.props), Uw), {}, {
                        activeIndex: qw
                      });
                    return [(0, sw.cloneElement)(hw, uw), null, null]
                  }
                  var rw, lw;
                  if (Cw.dataKey && !Cw.allowDuplicatedCategory) {
                    var kw = "function" === typeof Cw.dataKey ? function(ww) {
                      return "function" === typeof Cw.dataKey ? Cw.dataKey(ww.payload) : null
                    } : "payload.".concat(Cw.dataKey.toString());
                    rw = (0, Tw.g)(tw, kw, bw), lw = Mw && nw && (0, Tw.g)(nw, kw, bw)
                  } else rw = null === tw || void 0 === tw ? void 0 : tw[Hw], lw = Mw && nw && nw[Hw];
                  if (fw || yw) {
                    var Qw = void 0 !== ww.props.activeIndex ? ww.props.activeIndex : Hw;
                    return [(0, sw.cloneElement)(ww, Ex(Ex(Ex({}, Kw.props), Uw), {}, {
                      activeIndex: Qw
                    })), null, null]
                  }
                  if (!ow()(rw)) return [iw].concat(Ix(Ww.renderActivePoints({
                    item: Kw,
                    activePoint: rw,
                    basePoint: lw,
                    childIndex: Hw,
                    isRange: Mw
                  })))
                }
                return Mw ? [iw, null, null] : [iw, null]
              })), fx(Ww, "renderCustomized", (function(ww, dw, xw) {
                return (0, sw.cloneElement)(ww, Ex(Ex({
                  key: "recharts-customized-".concat(xw)
                }, Ww.props), Ww.state))
              })), fx(Ww, "renderMap", {
                CartesianGrid: {
                  handler: ix,
                  once: !0
                },
                ReferenceArea: {
                  handler: Ww.renderReferenceElement
                },
                ReferenceLine: {
                  handler: ix
                },
                ReferenceDot: {
                  handler: Ww.renderReferenceElement
                },
                XAxis: {
                  handler: ix
                },
                YAxis: {
                  handler: ix
                },
                Brush: {
                  handler: Ww.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: Ww.renderGraphicChild
                },
                Line: {
                  handler: Ww.renderGraphicChild
                },
                Area: {
                  handler: Ww.renderGraphicChild
                },
                Radar: {
                  handler: Ww.renderGraphicChild
                },
                RadialBar: {
                  handler: Ww.renderGraphicChild
                },
                Scatter: {
                  handler: Ww.renderGraphicChild
                },
                Pie: {
                  handler: Ww.renderGraphicChild
                },
                Funnel: {
                  handler: Ww.renderGraphicChild
                },
                Tooltip: {
                  handler: Ww.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: Ww.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: Ww.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: Ww.renderPolarAxis
                },
                Customized: {
                  handler: Ww.renderCustomized
                }
              }), Ww.clipPathId = "".concat(null !== (Kw = ww.id) && void 0 !== Kw ? Kw : (0, Tw.G)("recharts"), "-clip"), Ww.throttleTriggeredAfterMouseMove = Yw()(Ww.triggeredAfterMouseMove, null !== (vw = ww.throttleDelay) && void 0 !== vw ? vw : 1e3 / 60), Ww.state = {}, Ww
            }
            return function(ww, dw) {
              if ("function" !== typeof dw && null !== dw) throw new TypeError("Super expression must either be null or a function");
              ww.prototype = Object.create(dw && dw.prototype, {
                constructor: {
                  value: ww,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(ww, "prototype", {
                writable: !1
              }), dw && Vx(ww, dw)
            }(xw, ww), Kw = xw, Ww = [{
              key: "componentDidMount",
              value: function() {
                var ww, dw;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (ww = this.props.margin.left) && void 0 !== ww ? ww : 0,
                    top: null !== (dw = this.props.margin.top) && void 0 !== dw ? dw : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var ww = this.props,
                  dw = ww.children,
                  xw = ww.data,
                  sw = ww.height,
                  Kw = ww.layout,
                  ow = (0, Ew.j)(dw, Iw.b);
                if (ow) {
                  var vw = ow.props.defaultIndex;
                  if (!("number" !== typeof vw || vw < 0 || vw > this.state.tooltipTicks.length - 1)) {
                    var Ow = this.state.tooltipTicks[vw] && this.state.tooltipTicks[vw].value,
                      Ww = jx(this.state, xw, vw, Ow),
                      Sw = this.state.tooltipTicks[vw].coordinate,
                      Cw = (this.state.offset.top + sw) / 2,
                      Hw = "horizontal" === Kw ? {
                        x: Sw,
                        y: Cw
                      } : {
                        y: Sw,
                        x: Cw
                      },
                      bw = this.state.formattedGraphicalItems.find((function(ww) {
                        return "Scatter" === ww.item.type.name
                      }));
                    bw && (Hw = Ex(Ex({}, Hw), bw.props.points[vw].tooltipPosition), Ww = bw.props.points[vw].tooltipPayload);
                    var mw = {
                      activeTooltipIndex: vw,
                      isTooltipActive: !0,
                      activeLabel: Ow,
                      activePayload: Ww,
                      activeCoordinate: Hw
                    };
                    this.setState(mw), this.renderCursor(ow), this.accessibilityManager.setIndex(vw)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(ww, dw) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== dw.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== ww.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== ww.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (xw = this.props.margin.left) && void 0 !== xw ? xw : 0,
                    top: null !== (sw = this.props.margin.top) && void 0 !== sw ? sw : 0
                  }
                }), null) : null;
                var xw, sw
              }
            }, {
              key: "componentDidUpdate",
              value: function(ww) {
                (0, Ew.r)([(0, Ew.j)(ww.children, Iw.b)], [(0, Ew.j)(this.props.children, Iw.b)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var ww = (0, Ew.j)(this.props.children, Iw.b);
                if (ww && "boolean" === typeof ww.props.shared) {
                  var dw = ww.props.shared ? "axis" : "item";
                  return Sw.indexOf(dw) >= 0 ? dw : vw
                }
                return vw
              }
            }, {
              key: "getMouseInfo",
              value: function(ww) {
                if (!this.container) return null;
                var dw = this.container,
                  xw = dw.getBoundingClientRect(),
                  sw = (0, Xw.b)(xw),
                  Kw = {
                    chartX: Math.round(ww.pageX - sw.left),
                    chartY: Math.round(ww.pageY - sw.top)
                  },
                  ow = xw.width / dw.offsetWidth || 1,
                  vw = this.inRange(Kw.chartX, Kw.chartY, ow);
                if (!vw) return null;
                var Ow = this.state,
                  Ww = Ow.xAxisMap,
                  Sw = Ow.yAxisMap,
                  Cw = this.getTooltipEventType(),
                  Hw = hx(this.state, this.props.data, this.props.layout, vw);
                if ("axis" !== Cw && Ww && Sw) {
                  var bw = (0, Tw.k)(Ww).scale,
                    mw = (0, Tw.k)(Sw).scale,
                    Dw = bw && bw.invert ? bw.invert(Kw.chartX) : null,
                    Yw = mw && mw.invert ? mw.invert(Kw.chartY) : null;
                  return Ex(Ex({}, Kw), {}, {
                    xValue: Dw,
                    yValue: Yw
                  }, Hw)
                }
                return Hw ? Ex(Ex({}, Kw), Hw) : null
              }
            }, {
              key: "inRange",
              value: function(ww, dw) {
                var xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  sw = this.props.layout,
                  Kw = ww / xw,
                  ow = dw / xw;
                if ("horizontal" === sw || "vertical" === sw) {
                  var vw = this.state.offset;
                  return Kw >= vw.left && Kw <= vw.left + vw.width && ow >= vw.top && ow <= vw.top + vw.height ? {
                    x: Kw,
                    y: ow
                  } : null
                }
                var Ow = this.state,
                  Ww = Ow.angleAxisMap,
                  Sw = Ow.radiusAxisMap;
                if (Ww && Sw) {
                  var Cw = (0, Tw.k)(Ww);
                  return (0, Ud.f)({
                    x: Kw,
                    y: ow
                  }, Cw)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var ww = this.props.children,
                  dw = this.getTooltipEventType(),
                  xw = (0, Ew.j)(ww, Iw.b),
                  sw = {};
                return xw && "axis" === dw && (sw = "click" === xw.props.trigger ? {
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
                }), Ex(Ex({}, (0, ud.n)(this.props, this.handleOuterEvent)), sw)
              }
            }, {
              key: "addListener",
              value: function() {
                hd.on(qd, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                hd.removeListener(qd, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(ww, dw, xw) {
                for (var sw = this.state.formattedGraphicalItems, Kw = 0, ow = sw.length; Kw < ow; Kw++) {
                  var vw = sw[Kw];
                  if (vw.item === ww || vw.props.key === ww.key || dw === (0, Ew.k)(vw.item.type) && xw === vw.childIndex) return vw
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var ww = this.clipPathId,
                  dw = this.state.offset,
                  xw = dw.left,
                  Kw = dw.top,
                  ow = dw.height,
                  vw = dw.width;
                return sw.createElement("defs", null, sw.createElement("clipPath", {
                  id: ww
                }, sw.createElement("rect", {
                  x: xw,
                  y: Kw,
                  height: ow,
                  width: vw
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var ww = this.state.xAxisMap;
                return ww ? Object.entries(ww).reduce((function(ww, dw) {
                  var xw = Dx(dw, 2),
                    sw = xw[0],
                    Kw = xw[1];
                  return Ex(Ex({}, ww), {}, fx({}, sw, Kw.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var ww = this.state.yAxisMap;
                return ww ? Object.entries(ww).reduce((function(ww, dw) {
                  var xw = Dx(dw, 2),
                    sw = xw[0],
                    Kw = xw[1];
                  return Ex(Ex({}, ww), {}, fx({}, sw, Kw.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(ww) {
                var dw;
                return null === (dw = this.state.xAxisMap) || void 0 === dw || null === (dw = dw[ww]) || void 0 === dw ? void 0 : dw.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(ww) {
                var dw;
                return null === (dw = this.state.yAxisMap) || void 0 === dw || null === (dw = dw[ww]) || void 0 === dw ? void 0 : dw.scale
              }
            }, {
              key: "getItemByXY",
              value: function(ww) {
                var dw = this.state,
                  xw = dw.formattedGraphicalItems,
                  sw = dw.activeItem;
                if (xw && xw.length)
                  for (var Kw = 0, ow = xw.length; Kw < ow; Kw++) {
                    var vw = xw[Kw],
                      Ow = vw.props,
                      Ww = vw.item,
                      Sw = void 0 !== Ww.type.defaultProps ? Ex(Ex({}, Ww.type.defaultProps), Ww.props) : Ww.props,
                      Cw = (0, Ew.k)(Ww.type);
                    if ("Bar" === Cw) {
                      var Hw = (Ow.data || []).find((function(dw) {
                        return (0, yw.e)(ww, dw)
                      }));
                      if (Hw) return {
                        graphicalItem: vw,
                        payload: Hw
                      }
                    } else if ("RadialBar" === Cw) {
                      var bw = (Ow.data || []).find((function(dw) {
                        return (0, Ud.f)(ww, dw)
                      }));
                      if (bw) return {
                        graphicalItem: vw,
                        payload: bw
                      }
                    } else if ((0, zd.i)(vw, sw) || (0, zd.l)(vw, sw) || (0, zd.n)(vw, sw)) {
                      var mw = (0, zd.g)({
                          graphicalItem: vw,
                          activeTooltipItem: sw,
                          itemData: Sw.data
                        }),
                        Dw = void 0 === Sw.activeIndex ? mw : Sw.activeIndex;
                      return {
                        graphicalItem: Ex(Ex({}, vw), {}, {
                          childIndex: Dw
                        }),
                        payload: (0, zd.n)(vw, sw) ? Sw.data[mw] : vw.props.data[mw]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var ww = this;
                if (!(0, Ew.y)(this)) return null;
                var dw, xw, Kw = this.props,
                  ow = Kw.children,
                  vw = Kw.className,
                  Ow = Kw.width,
                  Ww = Kw.height,
                  Sw = Kw.style,
                  Cw = Kw.compact,
                  Hw = Kw.title,
                  bw = Kw.desc,
                  mw = Yx(Kw, Hx),
                  Dw = (0, Ew.d)(mw, !1);
                if (Cw) return sw.createElement(Sx.e, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, sw.createElement(nw.b, mx({}, Dw, {
                  width: Ow,
                  height: Ww,
                  title: Hw,
                  desc: bw
                }), this.renderClipPath(), (0, Ew.w)(ow, this.renderMap)));
                this.props.accessibilityLayer && (Dw.tabIndex = null !== (dw = this.props.tabIndex) && void 0 !== dw ? dw : 0, Dw.role = null !== (xw = this.props.role) && void 0 !== xw ? xw : "application", Dw.onKeyDown = function(dw) {
                  ww.accessibilityManager.keyboardEvent(dw)
                }, Dw.onFocus = function() {
                  ww.accessibilityManager.focus()
                });
                var Yw = this.parseEventsOfWrapper();
                return sw.createElement(Sx.e, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, sw.createElement("div", mx({
                  className: (0, tw.c)("recharts-wrapper", vw),
                  style: Ex({
                    position: "relative",
                    cursor: "default",
                    width: Ow,
                    height: Ww
                  }, Sw)
                }, Yw, {
                  ref: function(dw) {
                    ww.container = dw
                  }
                }), sw.createElement(nw.b, mx({}, Dw, {
                  width: Ow,
                  height: Ww,
                  title: Hw,
                  desc: bw,
                  style: Tx
                }), this.renderClipPath(), (0, Ew.w)(ow, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], Ww && tx(Kw.prototype, Ww), Cw && tx(Kw, Cw), Object.defineProperty(Kw, "prototype", {
              writable: !1
            }), Kw;
            var Kw, Ww, Cw
          }(sw.Component);
        fx(iw, "displayName", dw), fx(iw, "defaultProps", Ex({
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
        }, fw)), fx(iw, "getDerivedStateFromProps", (function(ww, dw) {
          var xw = ww.dataKey,
            sw = ww.data,
            Kw = ww.children,
            vw = ww.width,
            Ow = ww.height,
            Ww = ww.layout,
            Sw = ww.stackOffset,
            Cw = ww.margin,
            Hw = dw.dataStartIndex,
            bw = dw.dataEndIndex;
          if (void 0 === dw.updateId) {
            var mw = rx(ww);
            return Ex(Ex(Ex({}, mw), {}, {
              updateId: 0
            }, Uw(Ex(Ex({
              props: ww
            }, mw), {}, {
              updateId: 0
            }), dw)), {}, {
              prevDataKey: xw,
              prevData: sw,
              prevWidth: vw,
              prevHeight: Ow,
              prevLayout: Ww,
              prevStackOffset: Sw,
              prevMargin: Cw,
              prevChildren: Kw
            })
          }
          if (xw !== dw.prevDataKey || sw !== dw.prevData || vw !== dw.prevWidth || Ow !== dw.prevHeight || Ww !== dw.prevLayout || Sw !== dw.prevStackOffset || !(0, Ad.b)(Cw, dw.prevMargin)) {
            var Dw = rx(ww),
              Yw = {
                chartX: dw.chartX,
                chartY: dw.chartY,
                isTooltipActive: dw.isTooltipActive
              },
              tw = Ex(Ex({}, hx(dw, sw, Ww)), {}, {
                updateId: dw.updateId + 1
              }),
              Mw = Ex(Ex(Ex({}, Dw), Yw), tw);
            return Ex(Ex(Ex({}, Mw), Uw(Ex({
              props: ww
            }, Mw), dw)), {}, {
              prevDataKey: xw,
              prevData: sw,
              prevWidth: vw,
              prevHeight: Ow,
              prevLayout: Ww,
              prevStackOffset: Sw,
              prevMargin: Cw,
              prevChildren: Kw
            })
          }
          if (!(0, Ew.r)(Kw, dw.prevChildren)) {
            var nw, Vw, Iw, Nw, Pw = (0, Ew.j)(Kw, Zw),
              yw = Pw && null !== (nw = null === (Vw = Pw.props) || void 0 === Vw ? void 0 : Vw.startIndex) && void 0 !== nw ? nw : Hw,
              fw = Pw && null !== (Iw = null === (Nw = Pw.props) || void 0 === Nw ? void 0 : Nw.endIndex) && void 0 !== Iw ? Iw : bw,
              Jw = yw !== Hw || fw !== bw,
              pw = !ow()(sw) && !Jw ? dw.updateId : dw.updateId + 1;
            return Ex(Ex({
              updateId: pw
            }, Uw(Ex(Ex({
              props: ww
            }, dw), {}, {
              updateId: pw,
              dataStartIndex: yw,
              dataEndIndex: fw
            }), dw)), {}, {
              prevChildren: Kw,
              dataStartIndex: yw,
              dataEndIndex: fw
            })
          }
          return null
        })), fx(iw, "renderActiveDot", (function(ww, dw, xw) {
          var Kw;
          return Kw = (0, sw.isValidElement)(ww) ? (0, sw.cloneElement)(ww, dw) : Ow()(ww) ? ww(dw) : sw.createElement(Pw.e, dw), sw.createElement(Vw.b, {
            className: "recharts-active-dot",
            key: xw
          }, Kw)
        }));
        var aw = (0, sw.forwardRef)((function(ww, dw) {
          return sw.createElement(iw, mx({}, ww, {
            ref: dw
          }))
        }));
        return aw.displayName = iw.displayName, aw
      }
  },
  9960: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    var sw = function(ww) {
      return null
    };
    sw.displayName = "Cell"
  },
  9918: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Uw
    });
    var sw = xw(66),
      Kw = xw(9135),
      ow = xw.n(Kw),
      vw = xw(8979),
      Ow = xw.n(vw),
      Ww = xw(8809),
      Sw = xw.n(Ww),
      Cw = xw(8788),
      Hw = xw(9818),
      bw = xw(9143),
      mw = xw(8879),
      Dw = xw(9925);

    function Yw(ww) {
      return Yw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Yw(ww)
    }
    var tw = ["offset"];

    function Mw(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return nw(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || function(ww, dw) {
        if (!ww) return;
        if ("string" === typeof ww) return nw(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === xw && ww.constructor && (xw = ww.constructor.name);
        if ("Map" === xw || "Set" === xw) return Array.from(ww);
        if ("Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw)) return nw(ww, dw)
      }(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function nw(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }

    function Vw(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, sw)) {
            if (dw.indexOf(sw) >= 0) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }

    function Iw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Nw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Iw(Object(xw), !0).forEach((function(dw) {
          Pw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Iw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Pw(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != Yw(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != Yw(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Yw(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function yw() {
      return yw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, yw.apply(this, arguments)
    }
    var Ew = function(ww) {
        var dw = ww.value,
          xw = ww.formatter,
          sw = ow()(ww.children) ? dw : ww.children;
        return Ow()(xw) ? xw(sw) : sw
      },
      fw = function(ww, dw, xw) {
        var Kw, vw, Ow = ww.position,
          Ww = ww.viewBox,
          Sw = ww.offset,
          Hw = ww.className,
          bw = Ww,
          Yw = bw.cx,
          tw = bw.cy,
          Mw = bw.innerRadius,
          nw = bw.outerRadius,
          Vw = bw.startAngle,
          Iw = bw.endAngle,
          Nw = bw.clockWise,
          Pw = (Mw + nw) / 2,
          Ew = function(ww, dw) {
            return (0, mw.E)(dw - ww) * Math.min(Math.abs(dw - ww), 360)
          }(Vw, Iw),
          fw = Ew >= 0 ? 1 : -1;
        "insideStart" === Ow ? (Kw = Vw + fw * Sw, vw = Nw) : "insideEnd" === Ow ? (Kw = Iw - fw * Sw, vw = !Nw) : "end" === Ow && (Kw = Iw + fw * Sw, vw = Nw), vw = Ew <= 0 ? vw : !vw;
        var Jw = (0, Dw.i)(Yw, tw, Pw, Kw),
          pw = (0, Dw.i)(Yw, tw, Pw, Kw + 359 * (vw ? 1 : -1)),
          Tw = "M".concat(Jw.x, ",").concat(Jw.y, "\n    A").concat(Pw, ",").concat(Pw, ",0,1,").concat(vw ? 0 : 1, ",\n    ").concat(pw.x, ",").concat(pw.y),
          Uw = ow()(ww.id) ? (0, mw.G)("recharts-radial-line-") : ww.id;
        return sw.createElement("text", yw({}, xw, {
          dominantBaseline: "central",
          className: (0, Cw.c)("recharts-radial-bar-label", Hw)
        }), sw.createElement("defs", null, sw.createElement("path", {
          id: Uw,
          d: Tw
        })), sw.createElement("textPath", {
          xlinkHref: "#".concat(Uw)
        }, dw))
      },
      Jw = function(ww) {
        var dw = ww.viewBox,
          xw = ww.offset,
          sw = ww.position,
          Kw = dw,
          ow = Kw.cx,
          vw = Kw.cy,
          Ow = Kw.innerRadius,
          Ww = Kw.outerRadius,
          Sw = (Kw.startAngle + Kw.endAngle) / 2;
        if ("outside" === sw) {
          var Cw = (0, Dw.i)(ow, vw, Ww + xw, Sw),
            Hw = Cw.x;
          return {
            x: Hw,
            y: Cw.y,
            textAnchor: Hw >= ow ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === sw) return {
          x: ow,
          y: vw,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === sw) return {
          x: ow,
          y: vw,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === sw) return {
          x: ow,
          y: vw,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var bw = (Ow + Ww) / 2,
          mw = (0, Dw.i)(ow, vw, bw, Sw);
        return {
          x: mw.x,
          y: mw.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      pw = function(ww) {
        var dw = ww.viewBox,
          xw = ww.parentViewBox,
          sw = ww.offset,
          Kw = ww.position,
          ow = dw,
          vw = ow.x,
          Ow = ow.y,
          Ww = ow.width,
          Cw = ow.height,
          Hw = Cw >= 0 ? 1 : -1,
          bw = Hw * sw,
          Dw = Hw > 0 ? "end" : "start",
          Yw = Hw > 0 ? "start" : "end",
          tw = Ww >= 0 ? 1 : -1,
          Mw = tw * sw,
          nw = tw > 0 ? "end" : "start",
          Vw = tw > 0 ? "start" : "end";
        if ("top" === Kw) return Nw(Nw({}, {
          x: vw + Ww / 2,
          y: Ow - Hw * sw,
          textAnchor: "middle",
          verticalAnchor: Dw
        }), xw ? {
          height: Math.max(Ow - xw.y, 0),
          width: Ww
        } : {});
        if ("bottom" === Kw) return Nw(Nw({}, {
          x: vw + Ww / 2,
          y: Ow + Cw + bw,
          textAnchor: "middle",
          verticalAnchor: Yw
        }), xw ? {
          height: Math.max(xw.y + xw.height - (Ow + Cw), 0),
          width: Ww
        } : {});
        if ("left" === Kw) {
          var Iw = {
            x: vw - Mw,
            y: Ow + Cw / 2,
            textAnchor: nw,
            verticalAnchor: "middle"
          };
          return Nw(Nw({}, Iw), xw ? {
            width: Math.max(Iw.x - xw.x, 0),
            height: Cw
          } : {})
        }
        if ("right" === Kw) {
          var Pw = {
            x: vw + Ww + Mw,
            y: Ow + Cw / 2,
            textAnchor: Vw,
            verticalAnchor: "middle"
          };
          return Nw(Nw({}, Pw), xw ? {
            width: Math.max(xw.x + xw.width - Pw.x, 0),
            height: Cw
          } : {})
        }
        var yw = xw ? {
          width: Ww,
          height: Cw
        } : {};
        return "insideLeft" === Kw ? Nw({
          x: vw + Mw,
          y: Ow + Cw / 2,
          textAnchor: Vw,
          verticalAnchor: "middle"
        }, yw) : "insideRight" === Kw ? Nw({
          x: vw + Ww - Mw,
          y: Ow + Cw / 2,
          textAnchor: nw,
          verticalAnchor: "middle"
        }, yw) : "insideTop" === Kw ? Nw({
          x: vw + Ww / 2,
          y: Ow + bw,
          textAnchor: "middle",
          verticalAnchor: Yw
        }, yw) : "insideBottom" === Kw ? Nw({
          x: vw + Ww / 2,
          y: Ow + Cw - bw,
          textAnchor: "middle",
          verticalAnchor: Dw
        }, yw) : "insideTopLeft" === Kw ? Nw({
          x: vw + Mw,
          y: Ow + bw,
          textAnchor: Vw,
          verticalAnchor: Yw
        }, yw) : "insideTopRight" === Kw ? Nw({
          x: vw + Ww - Mw,
          y: Ow + bw,
          textAnchor: nw,
          verticalAnchor: Yw
        }, yw) : "insideBottomLeft" === Kw ? Nw({
          x: vw + Mw,
          y: Ow + Cw - bw,
          textAnchor: Vw,
          verticalAnchor: Dw
        }, yw) : "insideBottomRight" === Kw ? Nw({
          x: vw + Ww - Mw,
          y: Ow + Cw - bw,
          textAnchor: nw,
          verticalAnchor: Dw
        }, yw) : Sw()(Kw) && ((0, mw.C)(Kw.x) || (0, mw.D)(Kw.x)) && ((0, mw.C)(Kw.y) || (0, mw.D)(Kw.y)) ? Nw({
          x: vw + (0, mw.r)(Kw.x, Ww),
          y: Ow + (0, mw.r)(Kw.y, Cw),
          textAnchor: "end",
          verticalAnchor: "end"
        }, yw) : Nw({
          x: vw + Ww / 2,
          y: Ow + Cw / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, yw)
      },
      Tw = function(ww) {
        return "cx" in ww && (0, mw.C)(ww.cx)
      };

    function Uw(ww) {
      var dw, xw = ww.offset,
        Kw = Nw({
          offset: void 0 === xw ? 5 : xw
        }, Vw(ww, tw)),
        vw = Kw.viewBox,
        Ww = Kw.position,
        Sw = Kw.value,
        mw = Kw.children,
        Dw = Kw.content,
        Yw = Kw.className,
        Mw = void 0 === Yw ? "" : Yw,
        nw = Kw.textBreakAll;
      if (!vw || ow()(Sw) && ow()(mw) && !(0, sw.isValidElement)(Dw) && !Ow()(Dw)) return null;
      if ((0, sw.isValidElement)(Dw)) return (0, sw.cloneElement)(Dw, Kw);
      if (Ow()(Dw)) {
        if (dw = (0, sw.createElement)(Dw, Kw), (0, sw.isValidElement)(dw)) return dw
      } else dw = Ew(Kw);
      var Iw = Tw(vw),
        Pw = (0, bw.d)(Kw, !0);
      if (Iw && ("insideStart" === Ww || "insideEnd" === Ww || "end" === Ww)) return fw(Kw, dw, Pw);
      var Uw = Iw ? Jw(Kw) : pw(Kw);
      return sw.createElement(Hw.c, yw({
        className: (0, Cw.c)("recharts-label", Mw)
      }, Pw, Uw, {
        breakAll: nw
      }), dw)
    }
    Uw.displayName = "Label";
    var iw = function(ww) {
      var dw = ww.cx,
        xw = ww.cy,
        sw = ww.angle,
        Kw = ww.startAngle,
        ow = ww.endAngle,
        vw = ww.r,
        Ow = ww.radius,
        Ww = ww.innerRadius,
        Sw = ww.outerRadius,
        Cw = ww.x,
        Hw = ww.y,
        bw = ww.top,
        Dw = ww.left,
        Yw = ww.width,
        tw = ww.height,
        Mw = ww.clockWise,
        nw = ww.labelViewBox;
      if (nw) return nw;
      if ((0, mw.C)(Yw) && (0, mw.C)(tw)) {
        if ((0, mw.C)(Cw) && (0, mw.C)(Hw)) return {
          x: Cw,
          y: Hw,
          width: Yw,
          height: tw
        };
        if ((0, mw.C)(bw) && (0, mw.C)(Dw)) return {
          x: bw,
          y: Dw,
          width: Yw,
          height: tw
        }
      }
      return (0, mw.C)(Cw) && (0, mw.C)(Hw) ? {
        x: Cw,
        y: Hw,
        width: 0,
        height: 0
      } : (0, mw.C)(dw) && (0, mw.C)(xw) ? {
        cx: dw,
        cy: xw,
        startAngle: Kw || sw || 0,
        endAngle: ow || sw || 0,
        innerRadius: Ww || 0,
        outerRadius: Sw || Ow || vw || 0,
        clockWise: Mw
      } : ww.viewBox ? ww.viewBox : {}
    };
    Uw.parseViewBox = iw, Uw.renderCallByParent = function(ww, dw) {
      var xw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!ww || !ww.children && xw && !ww.label) return null;
      var Kw = ww.children,
        ow = iw(ww),
        vw = (0, bw.g)(Kw, Uw).map((function(ww, xw) {
          return (0, sw.cloneElement)(ww, {
            viewBox: dw || ow,
            key: "label-".concat(xw)
          })
        }));
      if (!xw) return vw;
      var Ww = function(ww, dw) {
        return ww ? !0 === ww ? sw.createElement(Uw, {
          key: "label-implicit",
          viewBox: dw
        }) : (0, mw.y)(ww) ? sw.createElement(Uw, {
          key: "label-implicit",
          viewBox: dw,
          value: ww
        }) : (0, sw.isValidElement)(ww) ? ww.type === Uw ? (0, sw.cloneElement)(ww, {
          key: "label-implicit",
          viewBox: dw
        }) : sw.createElement(Uw, {
          key: "label-implicit",
          content: ww,
          viewBox: dw
        }) : Ow()(ww) ? sw.createElement(Uw, {
          key: "label-implicit",
          content: ww,
          viewBox: dw
        }) : Sw()(ww) ? sw.createElement(Uw, yw({
          viewBox: dw
        }, ww, {
          key: "label-implicit"
        })) : null : null
      }(ww.label, dw || ow);
      return [Ww].concat(Mw(vw))
    }
  },
  9969: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => pw
    });
    var sw = xw(66),
      Kw = xw(9135),
      ow = xw.n(Kw),
      vw = xw(8809),
      Ow = xw.n(vw),
      Ww = xw(8979),
      Sw = xw.n(Ww),
      Cw = xw(9976),
      Hw = xw.n(Cw),
      bw = xw(9918),
      mw = xw(9661),
      Dw = xw(9143),
      Yw = xw(9828);

    function tw(ww) {
      return tw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, tw(ww)
    }
    var Mw = ["valueAccessor"],
      nw = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function Vw(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return Iw(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || function(ww, dw) {
        if (!ww) return;
        if ("string" === typeof ww) return Iw(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === xw && ww.constructor && (xw = ww.constructor.name);
        if ("Map" === xw || "Set" === xw) return Array.from(ww);
        if ("Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw)) return Iw(ww, dw)
      }(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Iw(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }

    function Nw() {
      return Nw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, Nw.apply(this, arguments)
    }

    function Pw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function yw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Pw(Object(xw), !0).forEach((function(dw) {
          Ew(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Pw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Ew(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != tw(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != tw(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == tw(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function fw(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, sw)) {
            if (dw.indexOf(sw) >= 0) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }
    var Jw = function(ww) {
      return Array.isArray(ww.value) ? Hw()(ww.value) : ww.value
    };

    function pw(ww) {
      var dw = ww.valueAccessor,
        xw = void 0 === dw ? Jw : dw,
        Kw = fw(ww, Mw),
        vw = Kw.data,
        Ow = Kw.dataKey,
        Ww = Kw.clockWise,
        Sw = Kw.id,
        Cw = Kw.textBreakAll,
        Hw = fw(Kw, nw);
      return vw && vw.length ? sw.createElement(mw.b, {
        className: "recharts-label-list"
      }, vw.map((function(ww, dw) {
        var Kw = ow()(Ow) ? xw(ww, dw) : (0, Yw.fb)(ww && ww.payload, Ow),
          vw = ow()(Sw) ? {} : {
            id: "".concat(Sw, "-").concat(dw)
          };
        return sw.createElement(bw.e, Nw({}, (0, Dw.d)(ww, !0), Hw, vw, {
          parentViewBox: ww.parentViewBox,
          value: Kw,
          textBreakAll: Cw,
          viewBox: bw.e.parseViewBox(ow()(Ww) ? ww : yw(yw({}, ww), {}, {
            clockWise: Ww
          })),
          key: "label-".concat(dw),
          index: dw
        }))
      }))) : null
    }
    pw.displayName = "LabelList", pw.renderCallByParent = function(ww, dw) {
      var xw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!ww || !ww.children && xw && !ww.label) return null;
      var Kw = ww.children,
        ow = (0, Dw.g)(Kw, pw).map((function(ww, xw) {
          return (0, sw.cloneElement)(ww, {
            data: dw,
            key: "labelList-".concat(xw)
          })
        }));
      return xw ? [function(ww, dw) {
        return ww ? !0 === ww ? sw.createElement(pw, {
          key: "labelList-implicit",
          data: dw
        }) : sw.isValidElement(ww) || Sw()(ww) ? sw.createElement(pw, {
          key: "labelList-implicit",
          data: dw,
          content: ww
        }) : Ow()(ww) ? sw.createElement(pw, Nw({
          data: dw
        }, ww, {
          key: "labelList-implicit"
        })) : null : null
      }(ww.label, dw)].concat(Vw(ow)) : ow
    }
  },
  9747: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => lw
    });
    var sw = xw(66),
      Kw = xw(8979),
      ow = xw.n(Kw),
      vw = xw(8788),
      Ow = xw(9139),
      Ww = xw(9659),
      Sw = xw(9753),
      Cw = xw(9175);

    function Hw(ww) {
      return Hw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Hw(ww)
    }

    function bw() {
      return bw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, bw.apply(this, arguments)
    }

    function mw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Dw(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, Iw(sw.key), sw)
      }
    }

    function Yw(ww, dw, xw) {
      return dw = Mw(dw),
        function(ww, dw) {
          if (dw && ("object" === Hw(dw) || "function" === typeof dw)) return dw;
          if (void 0 !== dw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, tw() ? Reflect.construct(dw, xw || [], Mw(ww).constructor) : dw.apply(ww, xw))
    }

    function tw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (tw = function() {
        return !!ww
      })()
    }

    function Mw(ww) {
      return Mw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, Mw(ww)
    }

    function nw(ww, dw) {
      return nw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, dw) {
        return ww.__proto__ = dw, ww
      }, nw(ww, dw)
    }

    function Vw(ww, dw, xw) {
      return (dw = Iw(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Iw(ww) {
      var dw = function(ww, dw) {
        if ("object" != Hw(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != Hw(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == Hw(dw) ? dw : dw + ""
    }
    var Nw = 32,
      Pw = function(ww) {
        function dw() {
          return function(ww, dw) {
            if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
          }(this, dw), Yw(this, dw, arguments)
        }
        return function(ww, dw) {
          if ("function" !== typeof dw && null !== dw) throw new TypeError("Super expression must either be null or a function");
          ww.prototype = Object.create(dw && dw.prototype, {
            constructor: {
              value: ww,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ww, "prototype", {
            writable: !1
          }), dw && nw(ww, dw)
        }(dw, ww), xw = dw, Kw = [{
          key: "renderIcon",
          value: function(ww) {
            var dw = this.props.inactiveColor,
              xw = 16,
              Kw = Nw / 6,
              ow = Nw / 3,
              vw = ww.inactive ? dw : ww.color;
            if ("plainline" === ww.type) return sw.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: vw,
              strokeDasharray: ww.payload.strokeDasharray,
              x1: 0,
              y1: xw,
              x2: Nw,
              y2: xw,
              className: "recharts-legend-icon"
            });
            if ("line" === ww.type) return sw.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: vw,
              d: "M0,".concat(xw, "h").concat(ow, "\n            A").concat(Kw, ",").concat(Kw, ",0,1,1,").concat(2 * ow, ",").concat(xw, "\n            H").concat(Nw, "M").concat(2 * ow, ",").concat(xw, "\n            A").concat(Kw, ",").concat(Kw, ",0,1,1,").concat(ow, ",").concat(xw),
              className: "recharts-legend-icon"
            });
            if ("rect" === ww.type) return sw.createElement("path", {
              stroke: "none",
              fill: vw,
              d: "M0,".concat(4, "h").concat(Nw, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (sw.isValidElement(ww.legendIcon)) {
              var Ow = function(ww) {
                for (var dw = 1; dw < arguments.length; dw++) {
                  var xw = null != arguments[dw] ? arguments[dw] : {};
                  dw % 2 ? mw(Object(xw), !0).forEach((function(dw) {
                    Vw(ww, dw, xw[dw])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : mw(Object(xw)).forEach((function(dw) {
                    Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
                  }))
                }
                return ww
              }({}, ww);
              return delete Ow.legendIcon, sw.cloneElement(ww.legendIcon, Ow)
            }
            return sw.createElement(Sw.c, {
              fill: vw,
              cx: xw,
              cy: xw,
              size: Nw,
              sizeType: "diameter",
              type: ww.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var ww = this,
              dw = this.props,
              xw = dw.payload,
              Kw = dw.iconSize,
              Sw = dw.layout,
              Hw = dw.formatter,
              mw = dw.inactiveColor,
              Dw = {
                x: 0,
                y: 0,
                width: Nw,
                height: Nw
              },
              Yw = {
                display: "horizontal" === Sw ? "inline-block" : "block",
                marginRight: 10
              },
              tw = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return xw.map((function(dw, xw) {
              var Sw = dw.formatter || Hw,
                Mw = (0, vw.c)(Vw(Vw({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(xw), !0), "inactive", dw.inactive));
              if ("none" === dw.type) return null;
              var nw = ow()(dw.value) ? null : dw.value;
              (0, Ow.e)(!ow()(dw.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var Iw = dw.inactive ? mw : dw.color;
              return sw.createElement("li", bw({
                className: Mw,
                style: Yw,
                key: "legend-item-".concat(xw)
              }, (0, Cw.p)(ww.props, dw, xw)), sw.createElement(Ww.b, {
                width: Kw,
                height: Kw,
                viewBox: Dw,
                style: tw
              }, ww.renderIcon(dw)), sw.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: Iw
                }
              }, Sw ? Sw(nw, dw, xw) : nw))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var ww = this.props,
              dw = ww.payload,
              xw = ww.layout,
              Kw = ww.align;
            if (!dw || !dw.length) return null;
            var ow = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === xw ? Kw : "left"
            };
            return sw.createElement("ul", {
              className: "recharts-default-legend",
              style: ow
            }, this.renderItems())
          }
        }], Kw && Dw(xw.prototype, Kw), Hw && Dw(xw, Hw), Object.defineProperty(xw, "prototype", {
          writable: !1
        }), xw;
        var xw, Kw, Hw
      }(sw.PureComponent);
    Vw(Pw, "displayName", "Legend"), Vw(Pw, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var yw = xw(8879),
      Ew = xw(9679);

    function fw(ww) {
      return fw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, fw(ww)
    }
    var Jw = ["ref"];

    function pw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Tw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? pw(Object(xw), !0).forEach((function(dw) {
          hw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : pw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Uw(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, qw(sw.key), sw)
      }
    }

    function iw(ww, dw, xw) {
      return dw = Aw(dw),
        function(ww, dw) {
          if (dw && ("object" === fw(dw) || "function" === typeof dw)) return dw;
          if (void 0 !== dw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, aw() ? Reflect.construct(dw, xw || [], Aw(ww).constructor) : dw.apply(ww, xw))
    }

    function aw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (aw = function() {
        return !!ww
      })()
    }

    function Aw(ww) {
      return Aw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, Aw(ww)
    }

    function jw(ww, dw) {
      return jw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, dw) {
        return ww.__proto__ = dw, ww
      }, jw(ww, dw)
    }

    function hw(ww, dw, xw) {
      return (dw = qw(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function qw(ww) {
      var dw = function(ww, dw) {
        if ("object" != fw(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != fw(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == fw(dw) ? dw : dw + ""
    }

    function uw(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, sw)) {
            if (dw.indexOf(sw) >= 0) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }

    function rw(ww) {
      return ww.value
    }
    var lw = function(ww) {
      function dw() {
        var ww;
        ! function(ww, dw) {
          if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
        }(this, dw);
        for (var xw = arguments.length, sw = new Array(xw), Kw = 0; Kw < xw; Kw++) sw[Kw] = arguments[Kw];
        return hw(ww = iw(this, dw, [].concat(sw)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), ww
      }
      return function(ww, dw) {
        if ("function" !== typeof dw && null !== dw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(dw && dw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), dw && jw(ww, dw)
      }(dw, ww), xw = dw, ow = [{
        key: "getWithHeight",
        value: function(ww, dw) {
          var xw = Tw(Tw({}, this.defaultProps), ww.props).layout;
          return "vertical" === xw && (0, yw.C)(ww.props.height) ? {
            height: ww.props.height
          } : "horizontal" === xw ? {
            width: ww.props.width || dw
          } : null
        }
      }], (Kw = [{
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
            var ww = this.wrapperNode.getBoundingClientRect();
            return ww.height = this.wrapperNode.offsetHeight, ww.width = this.wrapperNode.offsetWidth, ww
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var ww = this.props.onBBoxUpdate,
            dw = this.getBBox();
          dw ? (Math.abs(dw.width - this.lastBoundingBox.width) > 1 || Math.abs(dw.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = dw.width, this.lastBoundingBox.height = dw.height, ww && ww(dw)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, ww && ww(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? Tw({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(ww) {
          var dw, xw, sw = this.props,
            Kw = sw.layout,
            ow = sw.align,
            vw = sw.verticalAlign,
            Ow = sw.margin,
            Ww = sw.chartWidth,
            Sw = sw.chartHeight;
          return ww && (void 0 !== ww.left && null !== ww.left || void 0 !== ww.right && null !== ww.right) || (dw = "center" === ow && "vertical" === Kw ? {
            left: ((Ww || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === ow ? {
            right: Ow && Ow.right || 0
          } : {
            left: Ow && Ow.left || 0
          }), ww && (void 0 !== ww.top && null !== ww.top || void 0 !== ww.bottom && null !== ww.bottom) || (xw = "middle" === vw ? {
            top: ((Sw || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === vw ? {
            bottom: Ow && Ow.bottom || 0
          } : {
            top: Ow && Ow.top || 0
          }), Tw(Tw({}, dw), xw)
        }
      }, {
        key: "render",
        value: function() {
          var ww = this,
            dw = this.props,
            xw = dw.content,
            Kw = dw.width,
            ow = dw.height,
            vw = dw.wrapperStyle,
            Ow = dw.payloadUniqBy,
            Ww = dw.payload,
            Sw = Tw(Tw({
              position: "absolute",
              width: Kw || "auto",
              height: ow || "auto"
            }, this.getDefaultPosition(vw)), vw);
          return sw.createElement("div", {
            className: "recharts-legend-wrapper",
            style: Sw,
            ref: function(dw) {
              ww.wrapperNode = dw
            }
          }, function(ww, dw) {
            if (sw.isValidElement(ww)) return sw.cloneElement(ww, dw);
            if ("function" === typeof ww) return sw.createElement(ww, dw);
            dw.ref;
            var xw = uw(dw, Jw);
            return sw.createElement(Pw, xw)
          }(xw, Tw(Tw({}, this.props), {}, {
            payload: (0, Ew.d)(Ww, Ow, rw)
          })))
        }
      }]) && Uw(xw.prototype, Kw), ow && Uw(xw, ow), Object.defineProperty(xw, "prototype", {
        writable: !1
      }), xw;
      var xw, Kw, ow
    }(sw.PureComponent);
    hw(lw, "displayName", "Legend"), hw(lw, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  8782: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => tw
    });
    var sw = xw(8788),
      Kw = xw(66),
      ow = xw(8791),
      vw = xw.n(ow),
      Ow = xw(8879),
      Ww = xw(9139),
      Sw = xw(9143);

    function Cw(ww) {
      return Cw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Cw(ww)
    }

    function Hw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function bw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Hw(Object(xw), !0).forEach((function(dw) {
          mw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Hw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function mw(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != Cw(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != Cw(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Cw(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Dw(ww, dw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, dw) {
        var xw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != xw) {
          var sw, Kw, ow, vw, Ow = [],
            Ww = !0,
            Sw = !1;
          try {
            if (ow = (xw = xw.call(ww)).next, 0 === dw) {
              if (Object(xw) !== xw) return;
              Ww = !1
            } else
              for (; !(Ww = (sw = ow.call(xw)).done) && (Ow.push(sw.value), Ow.length !== dw); Ww = !0);
          } catch (ww) {
            Sw = !0, Kw = ww
          } finally {
            try {
              if (!Ww && null != xw.return && (vw = xw.return(), Object(vw) !== vw)) return
            } finally {
              if (Sw) throw Kw
            }
          }
          return Ow
        }
      }(ww, dw) || function(ww, dw) {
        if (!ww) return;
        if ("string" === typeof ww) return Yw(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === xw && ww.constructor && (xw = ww.constructor.name);
        if ("Map" === xw || "Set" === xw) return Array.from(ww);
        if ("Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw)) return Yw(ww, dw)
      }(ww, dw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Yw(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }
    var tw = (0, Kw.forwardRef)((function(ww, dw) {
      var xw = ww.aspect,
        ow = ww.initialDimension,
        Cw = void 0 === ow ? {
          width: -1,
          height: -1
        } : ow,
        Hw = ww.width,
        mw = void 0 === Hw ? "100%" : Hw,
        Yw = ww.height,
        tw = void 0 === Yw ? "100%" : Yw,
        Mw = ww.minWidth,
        nw = void 0 === Mw ? 0 : Mw,
        Vw = ww.minHeight,
        Iw = ww.maxHeight,
        Nw = ww.children,
        Pw = ww.debounce,
        yw = void 0 === Pw ? 0 : Pw,
        Ew = ww.id,
        fw = ww.className,
        Jw = ww.mV,
        pw = ww.style,
        Tw = void 0 === pw ? {} : pw,
        Uw = (0, Kw.useRef)(null),
        iw = (0, Kw.useRef)();
      iw.current = Jw, (0, Kw.useImperativeHandle)(dw, (function() {
        return Object.defineProperty(Uw.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), Uw.current
          },
          configurable: !0
        })
      }));
      var aw = Dw((0, Kw.useState)({
          containerWidth: Cw.width,
          containerHeight: Cw.height
        }), 2),
        Aw = aw[0],
        jw = aw[1],
        hw = (0, Kw.useCallback)((function(ww, dw) {
          jw((function(xw) {
            var sw = Math.round(ww),
              Kw = Math.round(dw);
            return xw.containerWidth === sw && xw.containerHeight === Kw ? xw : {
              containerWidth: sw,
              containerHeight: Kw
            }
          }))
        }), []);
      (0, Kw.useEffect)((function() {
        var ww = function(ww) {
          var dw, xw = ww[0].contentRect,
            sw = xw.width,
            Kw = xw.height;
          hw(sw, Kw), null === (dw = iw.current) || void 0 === dw || dw.call(iw, sw, Kw)
        };
        yw > 0 && (ww = vw()(ww, yw, {
          trailing: !0,
          leading: !1
        }));
        var dw = new ResizeObserver(ww),
          xw = Uw.current.getBoundingClientRect(),
          sw = xw.width,
          Kw = xw.height;
        return hw(sw, Kw), dw.observe(Uw.current),
          function() {
            dw.disconnect()
          }
      }), [hw, yw]);
      var qw = (0, Kw.useMemo)((function() {
        var ww = Aw.containerWidth,
          dw = Aw.containerHeight;
        if (ww < 0 || dw < 0) return null;
        (0, Ww.e)((0, Ow.D)(mw) || (0, Ow.D)(tw), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", mw, tw), (0, Ww.e)(!xw || xw > 0, "The aspect(%s) must be greater than zero.", xw);
        var sw = (0, Ow.D)(mw) ? ww : mw,
          ow = (0, Ow.D)(tw) ? dw : tw;
        xw && xw > 0 && (sw ? ow = sw / xw : ow && (sw = ow * xw), Iw && ow > Iw && (ow = Iw)), (0, Ww.e)(sw > 0 || ow > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", sw, ow, mw, tw, nw, Vw, xw);
        var vw = !Array.isArray(Nw) && (0, Sw.k)(Nw.type).endsWith("Chart");
        return Kw.Children.map(Nw, (function(ww) {
          return Kw.isValidElement(ww) ? (0, Kw.cloneElement)(ww, bw({
            width: sw,
            height: ow
          }, vw ? {
            style: bw({
              height: "100%",
              width: "100%",
              maxHeight: ow,
              maxWidth: sw
            }, ww.props.style)
          } : {})) : ww
        }))
      }), [xw, Nw, tw, Iw, Vw, nw, Aw, mw]);
      return Kw.createElement("div", {
        id: Ew ? "".concat(Ew) : void 0,
        className: (0, sw.c)("recharts-responsive-container", fw),
        style: bw(bw({}, Tw), {}, {
          width: mw,
          height: tw,
          minWidth: nw,
          minHeight: Vw,
          maxHeight: Iw
        }),
        ref: Uw
      }, qw)
    }))
  },
  9818: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => kw
    });
    var sw = xw(66),
      Kw = xw(9135),
      ow = xw.n(Kw),
      vw = xw(8788),
      Ow = xw(8879),
      Ww = xw(9672),
      Sw = xw(9143),
      Cw = xw(9826);

    function Hw(ww) {
      return Hw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Hw(ww)
    }

    function bw(ww, dw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, dw) {
        var xw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != xw) {
          var sw, Kw, ow, vw, Ow = [],
            Ww = !0,
            Sw = !1;
          try {
            if (ow = (xw = xw.call(ww)).next, 0 === dw) {
              if (Object(xw) !== xw) return;
              Ww = !1
            } else
              for (; !(Ww = (sw = ow.call(xw)).done) && (Ow.push(sw.value), Ow.length !== dw); Ww = !0);
          } catch (ww) {
            Sw = !0, Kw = ww
          } finally {
            try {
              if (!Ww && null != xw.return && (vw = xw.return(), Object(vw) !== vw)) return
            } finally {
              if (Sw) throw Kw
            }
          }
          return Ow
        }
      }(ww, dw) || function(ww, dw) {
        if (!ww) return;
        if ("string" === typeof ww) return mw(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === xw && ww.constructor && (xw = ww.constructor.name);
        if ("Map" === xw || "Set" === xw) return Array.from(ww);
        if ("Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw)) return mw(ww, dw)
      }(ww, dw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function mw(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }

    function Dw(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, Yw(sw.key), sw)
      }
    }

    function Yw(ww) {
      var dw = function(ww, dw) {
        if ("object" != Hw(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != Hw(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == Hw(dw) ? dw : dw + ""
    }
    var tw = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      Mw = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      nw = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      Vw = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      Iw = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      Nw = Object.keys(Iw),
      Pw = "NaN";
    var yw = function() {
      function ww(dw, xw) {
        ! function(ww, dw) {
          if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
        }(this, ww), this.num = dw, this.unit = xw, this.num = dw, this.unit = xw, Number.isNaN(dw) && (this.unit = ""), "" === xw || nw.test(xw) || (this.num = NaN, this.unit = ""), Nw.includes(xw) && (this.num = function(ww, dw) {
          return ww * Iw[dw]
        }(dw, xw), this.unit = "px")
      }
      return dw = ww, sw = [{
        key: "parse",
        value: function(dw) {
          var xw, sw = bw(null !== (xw = Vw.exec(dw)) && void 0 !== xw ? xw : [], 3),
            Kw = sw[1],
            ow = sw[2];
          return new ww(parseFloat(Kw), null !== ow && void 0 !== ow ? ow : "")
        }
      }], (xw = [{
        key: "add",
        value: function(dw) {
          return this.unit !== dw.unit ? new ww(NaN, "") : new ww(this.num + dw.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(dw) {
          return this.unit !== dw.unit ? new ww(NaN, "") : new ww(this.num - dw.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(dw) {
          return "" !== this.unit && "" !== dw.unit && this.unit !== dw.unit ? new ww(NaN, "") : new ww(this.num * dw.num, this.unit || dw.unit)
        }
      }, {
        key: "divide",
        value: function(dw) {
          return "" !== this.unit && "" !== dw.unit && this.unit !== dw.unit ? new ww(NaN, "") : new ww(this.num / dw.num, this.unit || dw.unit)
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
      }]) && Dw(dw.prototype, xw), sw && Dw(dw, sw), Object.defineProperty(dw, "prototype", {
        writable: !1
      }), dw;
      var dw, xw, sw
    }();

    function Ew(ww) {
      if (ww.includes(Pw)) return Pw;
      for (var dw = ww; dw.includes("*") || dw.includes("/");) {
        var xw, sw = bw(null !== (xw = tw.exec(dw)) && void 0 !== xw ? xw : [], 4),
          Kw = sw[1],
          ow = sw[2],
          vw = sw[3],
          Ow = yw.parse(null !== Kw && void 0 !== Kw ? Kw : ""),
          Ww = yw.parse(null !== vw && void 0 !== vw ? vw : ""),
          Sw = "*" === ow ? Ow.multiply(Ww) : Ow.divide(Ww);
        if (Sw.isNaN()) return Pw;
        dw = dw.replace(tw, Sw.toString())
      }
      for (; dw.includes("+") || /.-\d+(?:\.\d+)?/.test(dw);) {
        var Cw, Hw = bw(null !== (Cw = Mw.exec(dw)) && void 0 !== Cw ? Cw : [], 4),
          mw = Hw[1],
          Dw = Hw[2],
          Yw = Hw[3],
          nw = yw.parse(null !== mw && void 0 !== mw ? mw : ""),
          Vw = yw.parse(null !== Yw && void 0 !== Yw ? Yw : ""),
          Iw = "+" === Dw ? nw.add(Vw) : nw.subtract(Vw);
        if (Iw.isNaN()) return Pw;
        dw = dw.replace(Mw, Iw.toString())
      }
      return dw
    }
    var fw = /\(([^()]*)\)/;

    function Jw(ww) {
      var dw = ww.replace(/\s+/g, "");
      return dw = function(ww) {
        for (var dw = ww; dw.includes("(");) {
          var xw = bw(fw.exec(dw), 2)[1];
          dw = dw.replace(fw, Ew(xw))
        }
        return dw
      }(dw), dw = Ew(dw)
    }

    function pw(ww) {
      var dw = function(ww) {
        try {
          return Jw(ww)
        } catch (dw) {
          return Pw
        }
      }(ww.slice(5, -1));
      return dw === Pw ? "" : dw
    }
    var Tw = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      Uw = ["dx", "dy", "angle", "className", "breakAll"];

    function iw() {
      return iw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, iw.apply(this, arguments)
    }

    function aw(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, sw)) {
            if (dw.indexOf(sw) >= 0) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }

    function Aw(ww, dw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, dw) {
        var xw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != xw) {
          var sw, Kw, ow, vw, Ow = [],
            Ww = !0,
            Sw = !1;
          try {
            if (ow = (xw = xw.call(ww)).next, 0 === dw) {
              if (Object(xw) !== xw) return;
              Ww = !1
            } else
              for (; !(Ww = (sw = ow.call(xw)).done) && (Ow.push(sw.value), Ow.length !== dw); Ww = !0);
          } catch (ww) {
            Sw = !0, Kw = ww
          } finally {
            try {
              if (!Ww && null != xw.return && (vw = xw.return(), Object(vw) !== vw)) return
            } finally {
              if (Sw) throw Kw
            }
          }
          return Ow
        }
      }(ww, dw) || function(ww, dw) {
        if (!ww) return;
        if ("string" === typeof ww) return jw(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === xw && ww.constructor && (xw = ww.constructor.name);
        if ("Map" === xw || "Set" === xw) return Array.from(ww);
        if ("Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw)) return jw(ww, dw)
      }(ww, dw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function jw(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }
    var hw = /[ \f\n\r\t\v\u2028\u2029]+/,
      qw = function(ww) {
        var dw = ww.children,
          xw = ww.breakAll,
          sw = ww.style;
        try {
          var Kw = [];
          return ow()(dw) || (Kw = xw ? dw.toString().split("") : dw.toString().split(hw)), {
            wordsWithComputedWidth: Kw.map((function(ww) {
              return {
                word: ww,
                width: (0, Cw.d)(ww, sw).width
              }
            })),
            spaceWidth: xw ? 0 : (0, Cw.d)("\xa0", sw).width
          }
        } catch (vw) {
          return null
        }
      },
      uw = function(ww) {
        return [{
          words: ow()(ww) ? [] : ww.toString().split(hw)
        }]
      },
      rw = function(ww) {
        var dw = ww.width,
          xw = ww.scaleToFit,
          sw = ww.children,
          Kw = ww.style,
          ow = ww.breakAll,
          vw = ww.maxLines;
        if ((dw || xw) && !Ww.d.isSsr) {
          var Sw = qw({
            breakAll: ow,
            children: sw,
            style: Kw
          });
          return Sw ? function(ww, dw, xw, sw, Kw) {
            var ow = ww.maxLines,
              vw = ww.children,
              Ww = ww.style,
              Sw = ww.breakAll,
              Cw = (0, Ow.C)(ow),
              Hw = vw,
              bw = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(ww, dw) {
                  var ow = dw.word,
                    vw = dw.width,
                    Ow = ww[ww.length - 1];
                  if (Ow && (null == sw || Kw || Ow.width + vw + xw < Number(sw))) Ow.words.push(ow), Ow.width += vw + xw;
                  else {
                    var Ww = {
                      words: [ow],
                      width: vw
                    };
                    ww.push(Ww)
                  }
                  return ww
                }), [])
              },
              mw = bw(dw);
            if (!Cw) return mw;
            for (var Dw, Yw = function(ww) {
                var dw = Hw.slice(0, ww),
                  xw = qw({
                    breakAll: Sw,
                    style: Ww,
                    children: dw + "\u2026"
                  }).wordsWithComputedWidth,
                  Kw = bw(xw),
                  vw = Kw.length > ow || function(ww) {
                    return ww.reduce((function(ww, dw) {
                      return ww.width > dw.width ? ww : dw
                    }))
                  }(Kw).width > Number(sw);
                return [vw, Kw]
              }, tw = 0, Mw = Hw.length - 1, nw = 0; tw <= Mw && nw <= Hw.length - 1;) {
              var Vw = Math.floor((tw + Mw) / 2),
                Iw = Aw(Yw(Vw - 1), 2),
                Nw = Iw[0],
                Pw = Iw[1],
                yw = Aw(Yw(Vw), 1)[0];
              if (Nw || yw || (tw = Vw + 1), Nw && yw && (Mw = Vw - 1), !Nw && yw) {
                Dw = Pw;
                break
              }
              nw++
            }
            return Dw || mw
          }({
            breakAll: ow,
            children: sw,
            maxLines: vw,
            style: Kw
          }, Sw.wordsWithComputedWidth, Sw.spaceWidth, dw, xw) : uw(sw)
        }
        return uw(sw)
      },
      lw = "#808080",
      kw = function(ww) {
        var dw = ww.x,
          xw = void 0 === dw ? 0 : dw,
          Kw = ww.y,
          ow = void 0 === Kw ? 0 : Kw,
          Ww = ww.lineHeight,
          Cw = void 0 === Ww ? "1em" : Ww,
          Hw = ww.capHeight,
          bw = void 0 === Hw ? "0.71em" : Hw,
          mw = ww.scaleToFit,
          Dw = void 0 !== mw && mw,
          Yw = ww.textAnchor,
          tw = void 0 === Yw ? "start" : Yw,
          Mw = ww.verticalAnchor,
          nw = void 0 === Mw ? "end" : Mw,
          Vw = ww.fill,
          Iw = void 0 === Vw ? lw : Vw,
          Nw = aw(ww, Tw),
          Pw = (0, sw.useMemo)((function() {
            return rw({
              breakAll: Nw.breakAll,
              children: Nw.children,
              maxLines: Nw.maxLines,
              scaleToFit: Dw,
              style: Nw.style,
              width: Nw.width
            })
          }), [Nw.breakAll, Nw.children, Nw.maxLines, Dw, Nw.style, Nw.width]),
          yw = Nw.dx,
          Ew = Nw.dy,
          fw = Nw.angle,
          Jw = Nw.className,
          Aw = Nw.breakAll,
          jw = aw(Nw, Uw);
        if (!(0, Ow.y)(xw) || !(0, Ow.y)(ow)) return null;
        var hw, qw = xw + ((0, Ow.C)(yw) ? yw : 0),
          uw = ow + ((0, Ow.C)(Ew) ? Ew : 0);
        switch (nw) {
          case "start":
            hw = pw("calc(".concat(bw, ")"));
            break;
          case "middle":
            hw = pw("calc(".concat((Pw.length - 1) / 2, " * -").concat(Cw, " + (").concat(bw, " / 2))"));
            break;
          default:
            hw = pw("calc(".concat(Pw.length - 1, " * -").concat(Cw, ")"))
        }
        var kw = [];
        if (Dw) {
          var Qw = Pw[0].width,
            Rw = Nw.width;
          kw.push("scale(".concat(((0, Ow.C)(Rw) ? Rw / Qw : 1) / Qw, ")"))
        }
        return fw && kw.push("rotate(".concat(fw, ", ").concat(qw, ", ").concat(uw, ")")), kw.length && (jw.transform = kw.join(" ")), sw.createElement("text", iw({}, (0, Sw.d)(jw, !0), {
          x: qw,
          y: uw,
          className: (0, vw.c)("recharts-text", Jw),
          textAnchor: tw,
          fill: Iw.includes("url") ? lw : Iw
        }), Pw.map((function(ww, dw) {
          var xw = ww.words.join(Aw ? "" : " ");
          return sw.createElement("tspan", {
            x: qw,
            dy: 0 === dw ? hw : Cw,
            key: "".concat(xw, "-").concat(dw)
          }, xw)
        })))
      }
  },
  9664: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Lw
    });
    var sw = xw(66),
      Kw = xw(9241),
      ow = xw.n(Kw),
      vw = xw(9135),
      Ow = xw.n(vw),
      Ww = xw(8788),
      Sw = xw(8879);

    function Cw(ww) {
      return Cw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Cw(ww)
    }

    function Hw() {
      return Hw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, Hw.apply(this, arguments)
    }

    function bw(ww, dw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, dw) {
        var xw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != xw) {
          var sw, Kw, ow, vw, Ow = [],
            Ww = !0,
            Sw = !1;
          try {
            if (ow = (xw = xw.call(ww)).next, 0 === dw) {
              if (Object(xw) !== xw) return;
              Ww = !1
            } else
              for (; !(Ww = (sw = ow.call(xw)).done) && (Ow.push(sw.value), Ow.length !== dw); Ww = !0);
          } catch (ww) {
            Sw = !0, Kw = ww
          } finally {
            try {
              if (!Ww && null != xw.return && (vw = xw.return(), Object(vw) !== vw)) return
            } finally {
              if (Sw) throw Kw
            }
          }
          return Ow
        }
      }(ww, dw) || function(ww, dw) {
        if (!ww) return;
        if ("string" === typeof ww) return mw(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === xw && ww.constructor && (xw = ww.constructor.name);
        if ("Map" === xw || "Set" === xw) return Array.from(ww);
        if ("Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw)) return mw(ww, dw)
      }(ww, dw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function mw(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }

    function Dw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Yw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Dw(Object(xw), !0).forEach((function(dw) {
          tw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Dw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function tw(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != Cw(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != Cw(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Cw(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Mw(ww) {
      return Array.isArray(ww) && (0, Sw.y)(ww[0]) && (0, Sw.y)(ww[1]) ? ww.join(" ~ ") : ww
    }
    var nw = function(ww) {
      var dw = ww.separator,
        xw = void 0 === dw ? " : " : dw,
        Kw = ww.contentStyle,
        vw = void 0 === Kw ? {} : Kw,
        Cw = ww.itemStyle,
        mw = void 0 === Cw ? {} : Cw,
        Dw = ww.labelStyle,
        tw = void 0 === Dw ? {} : Dw,
        nw = ww.payload,
        Vw = ww.formatter,
        Iw = ww.itemSorter,
        Nw = ww.wrapperClassName,
        Pw = ww.labelClassName,
        yw = ww.label,
        Ew = ww.labelFormatter,
        fw = ww.accessibilityLayer,
        Jw = void 0 !== fw && fw,
        pw = Yw({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, vw),
        Tw = Yw({
          margin: 0
        }, tw),
        Uw = !Ow()(yw),
        iw = Uw ? yw : "",
        aw = (0, Ww.c)("recharts-default-tooltip", Nw),
        Aw = (0, Ww.c)("recharts-tooltip-label", Pw);
      Uw && Ew && void 0 !== nw && null !== nw && (iw = Ew(yw, nw));
      var jw = Jw ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return sw.createElement("div", Hw({
        className: aw,
        style: pw
      }, jw), sw.createElement("p", {
        className: Aw,
        style: Tw
      }, sw.isValidElement(iw) ? iw : "".concat(iw)), function() {
        if (nw && nw.length) {
          var ww = (Iw ? ow()(nw, Iw) : nw).map((function(ww, dw) {
            if ("none" === ww.type) return null;
            var Kw = Yw({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: ww.color || "#000"
              }, mw),
              ow = ww.formatter || Vw || Mw,
              vw = ww.value,
              Ow = ww.name,
              Ww = vw,
              Cw = Ow;
            if (ow && null != Ww && null != Cw) {
              var Hw = ow(vw, Ow, ww, dw, nw);
              if (Array.isArray(Hw)) {
                var Dw = bw(Hw, 2);
                Ww = Dw[0], Cw = Dw[1]
              } else Ww = Hw
            }
            return sw.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(dw),
              style: Kw
            }, (0, Sw.y)(Cw) ? sw.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, Cw) : null, (0, Sw.y)(Cw) ? sw.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, xw) : null, sw.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, Ww), sw.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, ww.unit || ""))
          }));
          return sw.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, ww)
        }
        return null
      }())
    };

    function Vw(ww) {
      return Vw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Vw(ww)
    }

    function Iw(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != Vw(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != Vw(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Vw(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }
    var Nw = "recharts-tooltip-wrapper",
      Pw = {
        visibility: "hidden"
      };

    function yw(ww) {
      var dw = ww.coordinate,
        xw = ww.translateX,
        sw = ww.translateY;
      return (0, Ww.c)(Nw, Iw(Iw(Iw(Iw({}, "".concat(Nw, "-right"), (0, Sw.C)(xw) && dw && (0, Sw.C)(dw.x) && xw >= dw.x), "".concat(Nw, "-left"), (0, Sw.C)(xw) && dw && (0, Sw.C)(dw.x) && xw < dw.x), "".concat(Nw, "-bottom"), (0, Sw.C)(sw) && dw && (0, Sw.C)(dw.y) && sw >= dw.y), "".concat(Nw, "-top"), (0, Sw.C)(sw) && dw && (0, Sw.C)(dw.y) && sw < dw.y))
    }

    function Ew(ww) {
      var dw = ww.allowEscapeViewBox,
        xw = ww.coordinate,
        sw = ww.key,
        Kw = ww.offsetTopLeft,
        ow = ww.position,
        vw = ww.reverseDirection,
        Ow = ww.tooltipDimension,
        Ww = ww.viewBox,
        Cw = ww.viewBoxDimension;
      if (ow && (0, Sw.C)(ow[sw])) return ow[sw];
      var Hw = xw[sw] - Ow - Kw,
        bw = xw[sw] + Kw;
      return dw[sw] ? vw[sw] ? Hw : bw : vw[sw] ? Hw < Ww[sw] ? Math.max(bw, Ww[sw]) : Math.max(Hw, Ww[sw]) : bw + Ow > Ww[sw] + Cw ? Math.max(Hw, Ww[sw]) : Math.max(bw, Ww[sw])
    }

    function fw(ww) {
      return fw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, fw(ww)
    }

    function Jw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function pw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Jw(Object(xw), !0).forEach((function(dw) {
          jw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Jw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Tw(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, hw(sw.key), sw)
      }
    }

    function Uw(ww, dw, xw) {
      return dw = aw(dw),
        function(ww, dw) {
          if (dw && ("object" === fw(dw) || "function" === typeof dw)) return dw;
          if (void 0 !== dw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, iw() ? Reflect.construct(dw, xw || [], aw(ww).constructor) : dw.apply(ww, xw))
    }

    function iw() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (iw = function() {
        return !!ww
      })()
    }

    function aw(ww) {
      return aw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, aw(ww)
    }

    function Aw(ww, dw) {
      return Aw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, dw) {
        return ww.__proto__ = dw, ww
      }, Aw(ww, dw)
    }

    function jw(ww, dw, xw) {
      return (dw = hw(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function hw(ww) {
      var dw = function(ww, dw) {
        if ("object" != fw(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != fw(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == fw(dw) ? dw : dw + ""
    }
    var qw = function(ww) {
        function dw() {
          var ww;
          ! function(ww, dw) {
            if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
          }(this, dw);
          for (var xw = arguments.length, sw = new Array(xw), Kw = 0; Kw < xw; Kw++) sw[Kw] = arguments[Kw];
          return jw(ww = Uw(this, dw, [].concat(sw)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), jw(ww, "handleKeyDown", (function(dw) {
            var xw, sw, Kw, ow;
            "Escape" === dw.key && ww.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (xw = null === (sw = ww.props.coordinate) || void 0 === sw ? void 0 : sw.x) && void 0 !== xw ? xw : 0,
                y: null !== (Kw = null === (ow = ww.props.coordinate) || void 0 === ow ? void 0 : ow.y) && void 0 !== Kw ? Kw : 0
              }
            })
          })), ww
        }
        return function(ww, dw) {
          if ("function" !== typeof dw && null !== dw) throw new TypeError("Super expression must either be null or a function");
          ww.prototype = Object.create(dw && dw.prototype, {
            constructor: {
              value: ww,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ww, "prototype", {
            writable: !1
          }), dw && Aw(ww, dw)
        }(dw, ww), xw = dw, (Kw = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var ww = this.wrapperNode.getBoundingClientRect();
              (Math.abs(ww.width - this.state.lastBoundingBox.width) > 1 || Math.abs(ww.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: ww.width,
                  height: ww.height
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
            var ww, dw;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (ww = this.props.coordinate) || void 0 === ww ? void 0 : ww.x) === this.state.dismissedAtCoordinate.x && (null === (dw = this.props.coordinate) || void 0 === dw ? void 0 : dw.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var ww = this,
              dw = this.props,
              xw = dw.active,
              Kw = dw.allowEscapeViewBox,
              ow = dw.animationDuration,
              vw = dw.animationEasing,
              Ow = dw.children,
              Ww = dw.coordinate,
              Sw = dw.hasPayload,
              Cw = dw.isAnimationActive,
              Hw = dw.offset,
              bw = dw.position,
              mw = dw.reverseDirection,
              Dw = dw.useTranslate3d,
              Yw = dw.viewBox,
              tw = dw.wrapperStyle,
              Mw = function(ww) {
                var dw, xw, sw = ww.allowEscapeViewBox,
                  Kw = ww.coordinate,
                  ow = ww.offsetTopLeft,
                  vw = ww.position,
                  Ow = ww.reverseDirection,
                  Ww = ww.tooltipBox,
                  Sw = ww.useTranslate3d,
                  Cw = ww.viewBox;
                return {
                  cssProperties: Ww.height > 0 && Ww.width > 0 && Kw ? function(ww) {
                    var dw = ww.translateX,
                      xw = ww.translateY;
                    return {
                      transform: ww.useTranslate3d ? "translate3d(".concat(dw, "px, ").concat(xw, "px, 0)") : "translate(".concat(dw, "px, ").concat(xw, "px)")
                    }
                  }({
                    translateX: dw = Ew({
                      allowEscapeViewBox: sw,
                      coordinate: Kw,
                      key: "x",
                      offsetTopLeft: ow,
                      position: vw,
                      reverseDirection: Ow,
                      tooltipDimension: Ww.width,
                      viewBox: Cw,
                      viewBoxDimension: Cw.width
                    }),
                    translateY: xw = Ew({
                      allowEscapeViewBox: sw,
                      coordinate: Kw,
                      key: "y",
                      offsetTopLeft: ow,
                      position: vw,
                      reverseDirection: Ow,
                      tooltipDimension: Ww.height,
                      viewBox: Cw,
                      viewBoxDimension: Cw.height
                    }),
                    useTranslate3d: Sw
                  }) : Pw,
                  cssClasses: yw({
                    translateX: dw,
                    translateY: xw,
                    coordinate: Kw
                  })
                }
              }({
                allowEscapeViewBox: Kw,
                coordinate: Ww,
                offsetTopLeft: Hw,
                position: bw,
                reverseDirection: mw,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: Dw,
                viewBox: Yw
              }),
              nw = Mw.cssClasses,
              Vw = Mw.cssProperties,
              Iw = pw(pw({
                transition: Cw && xw ? "transform ".concat(ow, "ms ").concat(vw) : void 0
              }, Vw), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && xw && Sw ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, tw);
            return sw.createElement("div", {
              tabIndex: -1,
              className: nw,
              style: Iw,
              ref: function(dw) {
                ww.wrapperNode = dw
              }
            }, Ow)
          }
        }]) && Tw(xw.prototype, Kw), ow && Tw(xw, ow), Object.defineProperty(xw, "prototype", {
          writable: !1
        }), xw;
        var xw, Kw, ow
      }(sw.PureComponent),
      uw = xw(9672),
      rw = xw(9679);

    function lw(ww) {
      return lw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, lw(ww)
    }

    function kw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Qw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? kw(Object(xw), !0).forEach((function(dw) {
          Zw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : kw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Rw(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, Xw(sw.key), sw)
      }
    }

    function zw(ww, dw, xw) {
      return dw = Gw(dw),
        function(ww, dw) {
          if (dw && ("object" === lw(dw) || "function" === typeof dw)) return dw;
          if (void 0 !== dw) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ww) {
            if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ww
          }(ww)
        }(ww, ew() ? Reflect.construct(dw, xw || [], Gw(ww).constructor) : dw.apply(ww, xw))
    }

    function ew() {
      try {
        var ww = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ww) {}
      return (ew = function() {
        return !!ww
      })()
    }

    function Gw(ww) {
      return Gw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, Gw(ww)
    }

    function Fw(ww, dw) {
      return Fw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ww, dw) {
        return ww.__proto__ = dw, ww
      }, Fw(ww, dw)
    }

    function Zw(ww, dw, xw) {
      return (dw = Xw(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Xw(ww) {
      var dw = function(ww, dw) {
        if ("object" != lw(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != lw(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == lw(dw) ? dw : dw + ""
    }

    function Bw(ww) {
      return ww.dataKey
    }
    var Lw = function(ww) {
      function dw() {
        return function(ww, dw) {
          if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
        }(this, dw), zw(this, dw, arguments)
      }
      return function(ww, dw) {
        if ("function" !== typeof dw && null !== dw) throw new TypeError("Super expression must either be null or a function");
        ww.prototype = Object.create(dw && dw.prototype, {
          constructor: {
            value: ww,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ww, "prototype", {
          writable: !1
        }), dw && Fw(ww, dw)
      }(dw, ww), xw = dw, (Kw = [{
        key: "render",
        value: function() {
          var ww = this,
            dw = this.props,
            xw = dw.active,
            Kw = dw.allowEscapeViewBox,
            ow = dw.animationDuration,
            vw = dw.animationEasing,
            Ow = dw.content,
            Ww = dw.coordinate,
            Sw = dw.filterNull,
            Cw = dw.isAnimationActive,
            Hw = dw.offset,
            bw = dw.payload,
            mw = dw.payloadUniqBy,
            Dw = dw.position,
            Yw = dw.reverseDirection,
            tw = dw.useTranslate3d,
            Mw = dw.viewBox,
            Vw = dw.wrapperStyle,
            Iw = null !== bw && void 0 !== bw ? bw : [];
          Sw && Iw.length && (Iw = (0, rw.d)(bw.filter((function(dw) {
            return null != dw.value && (!0 !== dw.hide || ww.props.includeHidden)
          })), mw, Bw));
          var Nw = Iw.length > 0;
          return sw.createElement(qw, {
            allowEscapeViewBox: Kw,
            animationDuration: ow,
            animationEasing: vw,
            isAnimationActive: Cw,
            active: xw,
            coordinate: Ww,
            hasPayload: Nw,
            offset: Hw,
            position: Dw,
            reverseDirection: Yw,
            useTranslate3d: tw,
            viewBox: Mw,
            wrapperStyle: Vw
          }, function(ww, dw) {
            return sw.isValidElement(ww) ? sw.cloneElement(ww, dw) : "function" === typeof ww ? sw.createElement(ww, dw) : sw.createElement(nw, dw)
          }(Ow, Qw(Qw({}, this.props), {}, {
            payload: Iw
          })))
        }
      }]) && Rw(xw.prototype, Kw), ow && Rw(xw, ow), Object.defineProperty(xw, "prototype", {
        writable: !1
      }), xw;
      var xw, Kw, ow
    }(sw.PureComponent);
    Zw(Lw, "displayName", "Tooltip"), Zw(Lw, "defaultProps", {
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
      isAnimationActive: !uw.d.isSsr,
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
  9661: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Sw
    });
    var sw = xw(66),
      Kw = xw(8788),
      ow = xw(9143),
      vw = ["children", "className"];

    function Ow() {
      return Ow = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, Ow.apply(this, arguments)
    }

    function Ww(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, sw)) {
            if (dw.indexOf(sw) >= 0) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }
    var Sw = sw.forwardRef((function(ww, dw) {
      var xw = ww.children,
        Sw = ww.className,
        Cw = Ww(ww, vw),
        Hw = (0, Kw.c)("recharts-layer", Sw);
      return sw.createElement("g", Ow({
        className: Hw
      }, (0, ow.d)(Cw, !0), {
        ref: dw
      }), xw)
    }))
  },
  9659: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Sw
    });
    var sw = xw(66),
      Kw = xw(8788),
      ow = xw(9143),
      vw = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function Ow() {
      return Ow = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, Ow.apply(this, arguments)
    }

    function Ww(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, sw)) {
            if (dw.indexOf(sw) >= 0) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }

    function Sw(ww) {
      var dw = ww.children,
        xw = ww.width,
        Sw = ww.height,
        Cw = ww.viewBox,
        Hw = ww.className,
        bw = ww.style,
        mw = ww.title,
        Dw = ww.desc,
        Yw = Ww(ww, vw),
        tw = Cw || {
          width: xw,
          height: Sw,
          x: 0,
          y: 0
        },
        Mw = (0, Kw.c)("recharts-surface", Hw);
      return sw.createElement("svg", Ow({}, (0, ow.d)(Yw, !0, "svg"), {
        className: Mw,
        width: xw,
        height: Sw,
        style: bw,
        viewBox: "".concat(tw.x, " ").concat(tw.y, " ").concat(tw.width, " ").concat(tw.height)
      }), sw.createElement("title", null, mw), sw.createElement("desc", null, Dw), dw)
    }
  },
  10018: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Vw,
      i: () => Pw,
      j: () => Tw,
      m: () => pw,
      n: () => Iw,
      r: () => Jw,
      s: () => fw,
      w: () => Nw,
      A: () => Ew,
      B: () => yw
    });
    var sw = xw(66),
      Kw = xw(9650),
      ow = xw(10021),
      vw = xw.n(ow),
      Ow = xw(9946),
      Ww = xw.n(Ow),
      Sw = xw(8943),
      Cw = xw.n(Sw)()((function(ww) {
        return {
          x: ww.left,
          y: ww.top,
          width: ww.width,
          height: ww.height
        }
      }), (function(ww) {
        return ["l", ww.left, "t", ww.top, "w", ww.width, "h", ww.height].join("")
      })),
      Hw = xw(8879);
    var bw = (0, sw.createContext)(void 0),
      mw = (0, sw.createContext)(void 0),
      Dw = (0, sw.createContext)(void 0),
      Yw = (0, sw.createContext)({}),
      tw = (0, sw.createContext)(void 0),
      Mw = (0, sw.createContext)(0),
      nw = (0, sw.createContext)(0),
      Vw = function(ww) {
        var dw = ww.state,
          xw = dw.xAxisMap,
          Kw = dw.yAxisMap,
          ow = dw.offset,
          vw = ww.clipPathId,
          Ow = ww.children,
          Ww = ww.width,
          Sw = ww.height,
          Hw = Cw(ow);
        return sw.createElement(bw.Provider, {
          value: xw
        }, sw.createElement(mw.Provider, {
          value: Kw
        }, sw.createElement(Yw.Provider, {
          value: ow
        }, sw.createElement(Dw.Provider, {
          value: Hw
        }, sw.createElement(tw.Provider, {
          value: vw
        }, sw.createElement(Mw.Provider, {
          value: Sw
        }, sw.createElement(nw.Provider, {
          value: Ww
        }, Ow)))))))
      },
      Iw = function() {
        return (0, sw.useContext)(tw)
      };
    var Nw = function(ww) {
        var dw = (0, sw.useContext)(bw);
        null == dw && (0, Kw.e)(!1);
        var xw = dw[ww];
        return null == xw && (0, Kw.e)(!1), xw
      },
      Pw = function() {
        var ww = (0, sw.useContext)(bw);
        return (0, Hw.k)(ww)
      },
      yw = function() {
        var ww = (0, sw.useContext)(mw);
        return vw()(ww, (function(ww) {
          return Ww()(ww.domain, Number.isFinite)
        })) || (0, Hw.k)(ww)
      },
      Ew = function(ww) {
        var dw = (0, sw.useContext)(mw);
        null == dw && (0, Kw.e)(!1);
        var xw = dw[ww];
        return null == xw && (0, Kw.e)(!1), xw
      },
      fw = function() {
        return (0, sw.useContext)(Dw)
      },
      Jw = function() {
        return (0, sw.useContext)(Yw)
      },
      pw = function() {
        return (0, sw.useContext)(nw)
      },
      Tw = function() {
        return (0, sw.useContext)(Mw)
      }
  },
  10046: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Bw
    });
    var sw = xw(66);

    function Kw() {}

    function ow(ww, dw, xw) {
      ww._context.bezierCurveTo((2 * ww._x0 + ww._x1) / 3, (2 * ww._y0 + ww._y1) / 3, (ww._x0 + 2 * ww._x1) / 3, (ww._y0 + 2 * ww._y1) / 3, (ww._x0 + 4 * ww._x1 + dw) / 6, (ww._y0 + 4 * ww._y1 + xw) / 6)
    }

    function vw(ww) {
      this._context = ww
    }

    function Ow(ww) {
      this._context = ww
    }

    function Ww(ww) {
      this._context = ww
    }
    vw.prototype = {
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
            ow(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(ww, dw) {
        switch (ww = +ww, dw = +dw, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ww, dw) : this._context.moveTo(ww, dw);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            ow(this, ww, dw)
        }
        this._x0 = this._x1, this._x1 = ww, this._y0 = this._y1, this._y1 = dw
      }
    }, Ow.prototype = {
      areaStart: Kw,
      areaEnd: Kw,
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
      point: function(ww, dw) {
        switch (ww = +ww, dw = +dw, this._point) {
          case 0:
            this._point = 1, this._x2 = ww, this._y2 = dw;
            break;
          case 1:
            this._point = 2, this._x3 = ww, this._y3 = dw;
            break;
          case 2:
            this._point = 3, this._x4 = ww, this._y4 = dw, this._context.moveTo((this._x0 + 4 * this._x1 + ww) / 6, (this._y0 + 4 * this._y1 + dw) / 6);
            break;
          default:
            ow(this, ww, dw)
        }
        this._x0 = this._x1, this._x1 = ww, this._y0 = this._y1, this._y1 = dw
      }
    }, Ww.prototype = {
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
      point: function(ww, dw) {
        switch (ww = +ww, dw = +dw, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var xw = (this._x0 + 4 * this._x1 + ww) / 6,
              sw = (this._y0 + 4 * this._y1 + dw) / 6;
            this._line ? this._context.lineTo(xw, sw) : this._context.moveTo(xw, sw);
            break;
          case 3:
            this._point = 4;
          default:
            ow(this, ww, dw)
        }
        this._x0 = this._x1, this._x1 = ww, this._y0 = this._y1, this._y1 = dw
      }
    };
    class Sw {
      constructor(ww, dw) {
        this._context = ww, this._x = dw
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
      point(ww, dw) {
        switch (ww = +ww, dw = +dw, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ww, dw) : this._context.moveTo(ww, dw);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + ww) / 2, this._y0, this._x0, dw, ww, dw) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + dw) / 2, ww, this._y0, ww, dw)
        }
        this._x0 = ww, this._y0 = dw
      }
    }

    function Cw(ww) {
      this._context = ww
    }

    function Hw(ww) {
      this._context = ww
    }

    function bw(ww) {
      return new Hw(ww)
    }

    function mw(ww) {
      return ww < 0 ? -1 : 1
    }

    function Dw(ww, dw, xw) {
      var sw = ww._x1 - ww._x0,
        Kw = dw - ww._x1,
        ow = (ww._y1 - ww._y0) / (sw || Kw < 0 && -0),
        vw = (xw - ww._y1) / (Kw || sw < 0 && -0),
        Ow = (ow * Kw + vw * sw) / (sw + Kw);
      return (mw(ow) + mw(vw)) * Math.min(Math.abs(ow), Math.abs(vw), .5 * Math.abs(Ow)) || 0
    }

    function Yw(ww, dw) {
      var xw = ww._x1 - ww._x0;
      return xw ? (3 * (ww._y1 - ww._y0) / xw - dw) / 2 : dw
    }

    function tw(ww, dw, xw) {
      var sw = ww._x0,
        Kw = ww._y0,
        ow = ww._x1,
        vw = ww._y1,
        Ow = (ow - sw) / 3;
      ww._context.bezierCurveTo(sw + Ow, Kw + Ow * dw, ow - Ow, vw - Ow * xw, ow, vw)
    }

    function Mw(ww) {
      this._context = ww
    }

    function nw(ww) {
      this._context = new Vw(ww)
    }

    function Vw(ww) {
      this._context = ww
    }

    function Iw(ww) {
      this._context = ww
    }

    function Nw(ww) {
      var dw, xw, sw = ww.length - 1,
        Kw = new Array(sw),
        ow = new Array(sw),
        vw = new Array(sw);
      for (Kw[0] = 0, ow[0] = 2, vw[0] = ww[0] + 2 * ww[1], dw = 1; dw < sw - 1; ++dw) Kw[dw] = 1, ow[dw] = 4, vw[dw] = 4 * ww[dw] + 2 * ww[dw + 1];
      for (Kw[sw - 1] = 2, ow[sw - 1] = 7, vw[sw - 1] = 8 * ww[sw - 1] + ww[sw], dw = 1; dw < sw; ++dw) xw = Kw[dw] / ow[dw - 1], ow[dw] -= xw, vw[dw] -= xw * vw[dw - 1];
      for (Kw[sw - 1] = vw[sw - 1] / ow[sw - 1], dw = sw - 2; dw >= 0; --dw) Kw[dw] = (vw[dw] - Kw[dw + 1]) / ow[dw];
      for (ow[sw - 1] = (ww[sw] + Kw[sw - 1]) / 2, dw = 0; dw < sw - 1; ++dw) ow[dw] = 2 * ww[dw + 1] - Kw[dw + 1];
      return [Kw, ow]
    }

    function Pw(ww, dw) {
      this._context = ww, this._t = dw
    }
    Cw.prototype = {
      areaStart: Kw,
      areaEnd: Kw,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(ww, dw) {
        ww = +ww, dw = +dw, this._point ? this._context.lineTo(ww, dw) : (this._point = 1, this._context.moveTo(ww, dw))
      }
    }, Hw.prototype = {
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
      point: function(ww, dw) {
        switch (ww = +ww, dw = +dw, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ww, dw) : this._context.moveTo(ww, dw);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(ww, dw)
        }
      }
    }, Mw.prototype = {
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
            tw(this, this._t0, Yw(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(ww, dw) {
        var xw = NaN;
        if (dw = +dw, (ww = +ww) !== this._x1 || dw !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(ww, dw) : this._context.moveTo(ww, dw);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, tw(this, Yw(this, xw = Dw(this, ww, dw)), xw);
              break;
            default:
              tw(this, this._t0, xw = Dw(this, ww, dw))
          }
          this._x0 = this._x1, this._x1 = ww, this._y0 = this._y1, this._y1 = dw, this._t0 = xw
        }
      }
    }, (nw.prototype = Object.create(Mw.prototype)).point = function(ww, dw) {
      Mw.prototype.point.call(this, dw, ww)
    }, Vw.prototype = {
      moveTo: function(ww, dw) {
        this._context.moveTo(dw, ww)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(ww, dw) {
        this._context.lineTo(dw, ww)
      },
      bezierCurveTo: function(ww, dw, xw, sw, Kw, ow) {
        this._context.bezierCurveTo(dw, ww, sw, xw, ow, Kw)
      }
    }, Iw.prototype = {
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
        var ww = this._x,
          dw = this._y,
          xw = ww.length;
        if (xw)
          if (this._line ? this._context.lineTo(ww[0], dw[0]) : this._context.moveTo(ww[0], dw[0]), 2 === xw) this._context.lineTo(ww[1], dw[1]);
          else
            for (var sw = Nw(ww), Kw = Nw(dw), ow = 0, vw = 1; vw < xw; ++ow, ++vw) this._context.bezierCurveTo(sw[0][ow], Kw[0][ow], sw[1][ow], Kw[1][ow], ww[vw], dw[vw]);
        (this._line || 0 !== this._line && 1 === xw) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(ww, dw) {
        this._x.push(+ww), this._y.push(+dw)
      }
    }, Pw.prototype = {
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
      point: function(ww, dw) {
        switch (ww = +ww, dw = +dw, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ww, dw) : this._context.moveTo(ww, dw);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, dw), this._context.lineTo(ww, dw);
            else {
              var xw = this._x * (1 - this._t) + ww * this._t;
              this._context.lineTo(xw, this._y), this._context.lineTo(xw, dw)
            }
        }
        this._x = ww, this._y = dw
      }
    };
    var yw = xw(9915),
      Ew = xw(9795),
      fw = xw(9798);

    function Jw(ww) {
      return ww[0]
    }

    function pw(ww) {
      return ww[1]
    }

    function Tw(ww, dw) {
      var xw = (0, Ew.e)(!0),
        sw = null,
        Kw = bw,
        ow = null,
        vw = (0, fw.e)(Ow);

      function Ow(Ow) {
        var Ww, Sw, Cw, Hw = (Ow = (0, yw.b)(Ow)).length,
          bw = !1;
        for (null == sw && (ow = Kw(Cw = vw())), Ww = 0; Ww <= Hw; ++Ww) !(Ww < Hw && xw(Sw = Ow[Ww], Ww, Ow)) === bw && ((bw = !bw) ? ow.lineStart() : ow.lineEnd()), bw && ow.point(+ww(Sw, Ww, Ow), +dw(Sw, Ww, Ow));
        if (Cw) return ow = null, Cw + "" || null
      }
      return ww = "function" === typeof ww ? ww : void 0 === ww ? Jw : (0, Ew.e)(ww), dw = "function" === typeof dw ? dw : void 0 === dw ? pw : (0, Ew.e)(dw), Ow.x = function(dw) {
        return arguments.length ? (ww = "function" === typeof dw ? dw : (0, Ew.e)(+dw), Ow) : ww
      }, Ow.y = function(ww) {
        return arguments.length ? (dw = "function" === typeof ww ? ww : (0, Ew.e)(+ww), Ow) : dw
      }, Ow.defined = function(ww) {
        return arguments.length ? (xw = "function" === typeof ww ? ww : (0, Ew.e)(!!ww), Ow) : xw
      }, Ow.curve = function(ww) {
        return arguments.length ? (Kw = ww, null != sw && (ow = Kw(sw)), Ow) : Kw
      }, Ow.context = function(ww) {
        return arguments.length ? (null == ww ? sw = ow = null : ow = Kw(sw = ww), Ow) : sw
      }, Ow
    }

    function Uw(ww, dw, xw) {
      var sw = null,
        Kw = (0, Ew.e)(!0),
        ow = null,
        vw = bw,
        Ow = null,
        Ww = (0, fw.e)(Sw);

      function Sw(Sw) {
        var Cw, Hw, bw, mw, Dw, Yw = (Sw = (0, yw.b)(Sw)).length,
          tw = !1,
          Mw = new Array(Yw),
          nw = new Array(Yw);
        for (null == ow && (Ow = vw(Dw = Ww())), Cw = 0; Cw <= Yw; ++Cw) {
          if (!(Cw < Yw && Kw(mw = Sw[Cw], Cw, Sw)) === tw)
            if (tw = !tw) Hw = Cw, Ow.areaStart(), Ow.lineStart();
            else {
              for (Ow.lineEnd(), Ow.lineStart(), bw = Cw - 1; bw >= Hw; --bw) Ow.point(Mw[bw], nw[bw]);
              Ow.lineEnd(), Ow.areaEnd()
            } tw && (Mw[Cw] = +ww(mw, Cw, Sw), nw[Cw] = +dw(mw, Cw, Sw), Ow.point(sw ? +sw(mw, Cw, Sw) : Mw[Cw], xw ? +xw(mw, Cw, Sw) : nw[Cw]))
        }
        if (Dw) return Ow = null, Dw + "" || null
      }

      function Cw() {
        return Tw().defined(Kw).curve(vw).context(ow)
      }
      return ww = "function" === typeof ww ? ww : void 0 === ww ? Jw : (0, Ew.e)(+ww), dw = "function" === typeof dw ? dw : void 0 === dw ? (0, Ew.e)(0) : (0, Ew.e)(+dw), xw = "function" === typeof xw ? xw : void 0 === xw ? pw : (0, Ew.e)(+xw), Sw.x = function(dw) {
        return arguments.length ? (ww = "function" === typeof dw ? dw : (0, Ew.e)(+dw), sw = null, Sw) : ww
      }, Sw.x0 = function(dw) {
        return arguments.length ? (ww = "function" === typeof dw ? dw : (0, Ew.e)(+dw), Sw) : ww
      }, Sw.x1 = function(ww) {
        return arguments.length ? (sw = null == ww ? null : "function" === typeof ww ? ww : (0, Ew.e)(+ww), Sw) : sw
      }, Sw.y = function(ww) {
        return arguments.length ? (dw = "function" === typeof ww ? ww : (0, Ew.e)(+ww), xw = null, Sw) : dw
      }, Sw.y0 = function(ww) {
        return arguments.length ? (dw = "function" === typeof ww ? ww : (0, Ew.e)(+ww), Sw) : dw
      }, Sw.y1 = function(ww) {
        return arguments.length ? (xw = null == ww ? null : "function" === typeof ww ? ww : (0, Ew.e)(+ww), Sw) : xw
      }, Sw.lineX0 = Sw.lineY0 = function() {
        return Cw().x(ww).y(dw)
      }, Sw.lineY1 = function() {
        return Cw().x(ww).y(xw)
      }, Sw.lineX1 = function() {
        return Cw().x(sw).y(dw)
      }, Sw.defined = function(ww) {
        return arguments.length ? (Kw = "function" === typeof ww ? ww : (0, Ew.e)(!!ww), Sw) : Kw
      }, Sw.curve = function(ww) {
        return arguments.length ? (vw = ww, null != ow && (Ow = vw(ow)), Sw) : vw
      }, Sw.context = function(ww) {
        return arguments.length ? (null == ww ? ow = Ow = null : Ow = vw(ow = ww), Sw) : ow
      }, Sw
    }
    var iw = xw(9760),
      aw = xw.n(iw),
      Aw = xw(8979),
      jw = xw.n(Aw),
      hw = xw(8788),
      qw = xw(9175),
      uw = xw(9143),
      rw = xw(8879);

    function lw(ww) {
      return lw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, lw(ww)
    }

    function kw() {
      return kw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, kw.apply(this, arguments)
    }

    function Qw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Rw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Qw(Object(xw), !0).forEach((function(dw) {
          zw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Qw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function zw(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != lw(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != lw(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == lw(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }
    var ew = {
        curveBasisClosed: function(ww) {
          return new Ow(ww)
        },
        curveBasisOpen: function(ww) {
          return new Ww(ww)
        },
        curveBasis: function(ww) {
          return new vw(ww)
        },
        curveBumpX: function(ww) {
          return new Sw(ww, !0)
        },
        curveBumpY: function(ww) {
          return new Sw(ww, !1)
        },
        curveLinearClosed: function(ww) {
          return new Cw(ww)
        },
        curveLinear: bw,
        curveMonotoneX: function(ww) {
          return new Mw(ww)
        },
        curveMonotoneY: function(ww) {
          return new nw(ww)
        },
        curveNatural: function(ww) {
          return new Iw(ww)
        },
        curveStep: function(ww) {
          return new Pw(ww, .5)
        },
        curveStepAfter: function(ww) {
          return new Pw(ww, 1)
        },
        curveStepBefore: function(ww) {
          return new Pw(ww, 0)
        }
      },
      Gw = function(ww) {
        return ww.x === +ww.x && ww.y === +ww.y
      },
      Fw = function(ww) {
        return ww.x
      },
      Zw = function(ww) {
        return ww.y
      },
      Xw = function(ww) {
        var dw, xw = ww.type,
          sw = void 0 === xw ? "linear" : xw,
          Kw = ww.points,
          ow = void 0 === Kw ? [] : Kw,
          vw = ww.baseLine,
          Ow = ww.layout,
          Ww = ww.connectNulls,
          Sw = void 0 !== Ww && Ww,
          Cw = function(ww, dw) {
            if (jw()(ww)) return ww;
            var xw = "curve".concat(aw()(ww));
            return "curveMonotone" !== xw && "curveBump" !== xw || !dw ? ew[xw] || bw : ew["".concat(xw).concat("vertical" === dw ? "Y" : "X")]
          }(sw, Ow),
          Hw = Sw ? ow.filter((function(ww) {
            return Gw(ww)
          })) : ow;
        if (Array.isArray(vw)) {
          var mw = Sw ? vw.filter((function(ww) {
              return Gw(ww)
            })) : vw,
            Dw = Hw.map((function(ww, dw) {
              return Rw(Rw({}, ww), {}, {
                base: mw[dw]
              })
            }));
          return (dw = "vertical" === Ow ? Uw().y(Zw).x1(Fw).x0((function(ww) {
            return ww.base.x
          })) : Uw().x(Fw).y1(Zw).y0((function(ww) {
            return ww.base.y
          }))).defined(Gw).curve(Cw), dw(Dw)
        }
        return (dw = "vertical" === Ow && (0, rw.C)(vw) ? Uw().y(Zw).x1(Fw).x0(vw) : (0, rw.C)(vw) ? Uw().x(Fw).y1(Zw).y0(vw) : Tw().x(Fw).y(Zw)).defined(Gw).curve(Cw), dw(Hw)
      },
      Bw = function(ww) {
        var dw = ww.className,
          xw = ww.points,
          Kw = ww.path,
          ow = ww.pathRef;
        if ((!xw || !xw.length) && !Kw) return null;
        var vw = xw && xw.length ? Xw(ww) : Kw;
        return sw.createElement("path", kw({}, (0, uw.d)(ww, !1), (0, qw.n)(ww), {
          className: (0, hw.c)("recharts-curve", dw),
          d: vw,
          ref: ow
        }))
      }
  },
  9803: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ww
    });
    var sw = xw(66),
      Kw = xw(8788),
      ow = xw(9175),
      vw = xw(9143);

    function Ow() {
      return Ow = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, Ow.apply(this, arguments)
    }
    var Ww = function(ww) {
      var dw = ww.cx,
        xw = ww.cy,
        Ww = ww.r,
        Sw = ww.className,
        Cw = (0, Kw.c)("recharts-dot", Sw);
      return dw === +dw && xw === +xw && Ww === +Ww ? sw.createElement("circle", Ow({}, (0, vw.d)(ww, !1), (0, ow.n)(ww), {
        className: Cw,
        cx: dw,
        cy: xw,
        r: Ww
      })) : null
    }
  },
  9808: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Mw,
      e: () => Yw
    });
    var sw = xw(66),
      Kw = xw(8788),
      ow = xw(9812),
      vw = xw(9143);

    function Ow(ww) {
      return Ow = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Ow(ww)
    }

    function Ww() {
      return Ww = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, Ww.apply(this, arguments)
    }

    function Sw(ww, dw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, dw) {
        var xw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != xw) {
          var sw, Kw, ow, vw, Ow = [],
            Ww = !0,
            Sw = !1;
          try {
            if (ow = (xw = xw.call(ww)).next, 0 === dw) {
              if (Object(xw) !== xw) return;
              Ww = !1
            } else
              for (; !(Ww = (sw = ow.call(xw)).done) && (Ow.push(sw.value), Ow.length !== dw); Ww = !0);
          } catch (ww) {
            Sw = !0, Kw = ww
          } finally {
            try {
              if (!Ww && null != xw.return && (vw = xw.return(), Object(vw) !== vw)) return
            } finally {
              if (Sw) throw Kw
            }
          }
          return Ow
        }
      }(ww, dw) || function(ww, dw) {
        if (!ww) return;
        if ("string" === typeof ww) return Cw(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === xw && ww.constructor && (xw = ww.constructor.name);
        if ("Map" === xw || "Set" === xw) return Array.from(ww);
        if ("Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw)) return Cw(ww, dw)
      }(ww, dw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Cw(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }

    function Hw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function bw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Hw(Object(xw), !0).forEach((function(dw) {
          mw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Hw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function mw(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != Ow(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != Ow(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Ow(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }
    var Dw = function(ww, dw, xw, sw, Kw) {
        var ow, vw = Math.min(Math.abs(xw) / 2, Math.abs(sw) / 2),
          Ow = sw >= 0 ? 1 : -1,
          Ww = xw >= 0 ? 1 : -1,
          Sw = sw >= 0 && xw >= 0 || sw < 0 && xw < 0 ? 1 : 0;
        if (vw > 0 && Kw instanceof Array) {
          for (var Cw = [0, 0, 0, 0], Hw = 0; Hw < 4; Hw++) Cw[Hw] = Kw[Hw] > vw ? vw : Kw[Hw];
          ow = "M".concat(ww, ",").concat(dw + Ow * Cw[0]), Cw[0] > 0 && (ow += "A ".concat(Cw[0], ",").concat(Cw[0], ",0,0,").concat(Sw, ",").concat(ww + Ww * Cw[0], ",").concat(dw)), ow += "L ".concat(ww + xw - Ww * Cw[1], ",").concat(dw), Cw[1] > 0 && (ow += "A ".concat(Cw[1], ",").concat(Cw[1], ",0,0,").concat(Sw, ",\n        ").concat(ww + xw, ",").concat(dw + Ow * Cw[1])), ow += "L ".concat(ww + xw, ",").concat(dw + sw - Ow * Cw[2]), Cw[2] > 0 && (ow += "A ".concat(Cw[2], ",").concat(Cw[2], ",0,0,").concat(Sw, ",\n        ").concat(ww + xw - Ww * Cw[2], ",").concat(dw + sw)), ow += "L ".concat(ww + Ww * Cw[3], ",").concat(dw + sw), Cw[3] > 0 && (ow += "A ".concat(Cw[3], ",").concat(Cw[3], ",0,0,").concat(Sw, ",\n        ").concat(ww, ",").concat(dw + sw - Ow * Cw[3])), ow += "Z"
        } else if (vw > 0 && Kw === +Kw && Kw > 0) {
          var bw = Math.min(vw, Kw);
          ow = "M ".concat(ww, ",").concat(dw + Ow * bw, "\n            A ").concat(bw, ",").concat(bw, ",0,0,").concat(Sw, ",").concat(ww + Ww * bw, ",").concat(dw, "\n            L ").concat(ww + xw - Ww * bw, ",").concat(dw, "\n            A ").concat(bw, ",").concat(bw, ",0,0,").concat(Sw, ",").concat(ww + xw, ",").concat(dw + Ow * bw, "\n            L ").concat(ww + xw, ",").concat(dw + sw - Ow * bw, "\n            A ").concat(bw, ",").concat(bw, ",0,0,").concat(Sw, ",").concat(ww + xw - Ww * bw, ",").concat(dw + sw, "\n            L ").concat(ww + Ww * bw, ",").concat(dw + sw, "\n            A ").concat(bw, ",").concat(bw, ",0,0,").concat(Sw, ",").concat(ww, ",").concat(dw + sw - Ow * bw, " Z")
        } else ow = "M ".concat(ww, ",").concat(dw, " h ").concat(xw, " v ").concat(sw, " h ").concat(-xw, " Z");
        return ow
      },
      Yw = function(ww, dw) {
        if (!ww || !dw) return !1;
        var xw = ww.x,
          sw = ww.y,
          Kw = dw.x,
          ow = dw.y,
          vw = dw.width,
          Ow = dw.height;
        if (Math.abs(vw) > 0 && Math.abs(Ow) > 0) {
          var Ww = Math.min(Kw, Kw + vw),
            Sw = Math.max(Kw, Kw + vw),
            Cw = Math.min(ow, ow + Ow),
            Hw = Math.max(ow, ow + Ow);
          return xw >= Ww && xw <= Sw && sw >= Cw && sw <= Hw
        }
        return !1
      },
      tw = {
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
      Mw = function(ww) {
        var dw = bw(bw({}, tw), ww),
          xw = (0, sw.useRef)(),
          Ow = Sw((0, sw.useState)(-1), 2),
          Cw = Ow[0],
          Hw = Ow[1];
        (0, sw.useEffect)((function() {
          if (xw.current && xw.current.getTotalLength) try {
            var ww = xw.current.getTotalLength();
            ww && Hw(ww)
          } catch (dw) {}
        }), []);
        var mw = dw.x,
          Yw = dw.y,
          Mw = dw.width,
          nw = dw.height,
          Vw = dw.radius,
          Iw = dw.className,
          Nw = dw.animationEasing,
          Pw = dw.animationDuration,
          yw = dw.animationBegin,
          Ew = dw.isAnimationActive,
          fw = dw.isUpdateAnimationActive;
        if (mw !== +mw || Yw !== +Yw || Mw !== +Mw || nw !== +nw || 0 === Mw || 0 === nw) return null;
        var Jw = (0, Kw.c)("recharts-rectangle", Iw);
        return fw ? sw.createElement(ow.b, {
          canBegin: Cw > 0,
          from: {
            width: Mw,
            height: nw,
            x: mw,
            y: Yw
          },
          to: {
            width: Mw,
            height: nw,
            x: mw,
            y: Yw
          },
          duration: Pw,
          animationEasing: Nw,
          isActive: fw
        }, (function(ww) {
          var Kw = ww.width,
            Ow = ww.height,
            Sw = ww.x,
            Hw = ww.y;
          return sw.createElement(ow.b, {
            canBegin: Cw > 0,
            from: "0px ".concat(-1 === Cw ? 1 : Cw, "px"),
            to: "".concat(Cw, "px 0px"),
            attributeName: "strokeDasharray",
            ab: yw,
            duration: Pw,
            isActive: Ew,
            easing: Nw
          }, sw.createElement("path", Ww({}, (0, vw.d)(dw, !0), {
            className: Jw,
            d: Dw(Sw, Hw, Kw, Ow, Vw),
            ref: xw
          })))
        })) : sw.createElement("path", Ww({}, (0, vw.d)(dw, !0), {
          className: Jw,
          d: Dw(mw, Yw, Mw, nw, Vw)
        }))
      }
  },
  9994: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => tw
    });
    var sw = xw(66),
      Kw = xw(8788),
      ow = xw(9143),
      vw = xw(9925),
      Ow = xw(8879);

    function Ww(ww) {
      return Ww = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Ww(ww)
    }

    function Sw() {
      return Sw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, Sw.apply(this, arguments)
    }

    function Cw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Hw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Cw(Object(xw), !0).forEach((function(dw) {
          bw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Cw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function bw(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != Ww(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != Ww(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Ww(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }
    var mw = function(ww) {
        var dw = ww.cx,
          xw = ww.cy,
          sw = ww.radius,
          Kw = ww.angle,
          ow = ww.sign,
          Ow = ww.isExternal,
          Ww = ww.cornerRadius,
          Sw = ww.cornerIsExternal,
          Cw = Ww * (Ow ? 1 : -1) + sw,
          Hw = Math.asin(Ww / Cw) / vw.d,
          bw = Sw ? Kw : Kw + ow * Hw,
          mw = Sw ? Kw - ow * Hw : Kw;
        return {
          center: (0, vw.i)(dw, xw, Cw, bw),
          circleTangency: (0, vw.i)(dw, xw, sw, bw),
          lineTangency: (0, vw.i)(dw, xw, Cw * Math.cos(Hw * vw.d), mw),
          Nb: Hw
        }
      },
      Dw = function(ww) {
        var dw = ww.cx,
          xw = ww.cy,
          sw = ww.innerRadius,
          Kw = ww.outerRadius,
          ow = ww.startAngle,
          Ww = function(ww, dw) {
            return (0, Ow.E)(dw - ww) * Math.min(Math.abs(dw - ww), 359.999)
          }(ow, ww.endAngle),
          Sw = ow + Ww,
          Cw = (0, vw.i)(dw, xw, Kw, ow),
          Hw = (0, vw.i)(dw, xw, Kw, Sw),
          bw = "M ".concat(Cw.x, ",").concat(Cw.y, "\n    A ").concat(Kw, ",").concat(Kw, ",0,\n    ").concat(+(Math.abs(Ww) > 180), ",").concat(+(ow > Sw), ",\n    ").concat(Hw.x, ",").concat(Hw.y, "\n  ");
        if (sw > 0) {
          var mw = (0, vw.i)(dw, xw, sw, ow),
            Dw = (0, vw.i)(dw, xw, sw, Sw);
          bw += "L ".concat(Dw.x, ",").concat(Dw.y, "\n            A ").concat(sw, ",").concat(sw, ",0,\n            ").concat(+(Math.abs(Ww) > 180), ",").concat(+(ow <= Sw), ",\n            ").concat(mw.x, ",").concat(mw.y, " Z")
        } else bw += "L ".concat(dw, ",").concat(xw, " Z");
        return bw
      },
      Yw = {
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
      tw = function(ww) {
        var dw = Hw(Hw({}, Yw), ww),
          xw = dw.cx,
          vw = dw.cy,
          Ww = dw.innerRadius,
          Cw = dw.outerRadius,
          bw = dw.cornerRadius,
          tw = dw.forceCornerRadius,
          Mw = dw.cornerIsExternal,
          nw = dw.startAngle,
          Vw = dw.endAngle,
          Iw = dw.className;
        if (Cw < Ww || nw === Vw) return null;
        var Nw, Pw = (0, Kw.c)("recharts-sector", Iw),
          yw = Cw - Ww,
          Ew = (0, Ow.r)(bw, yw, 0, !0);
        return Nw = Ew > 0 && Math.abs(nw - Vw) < 360 ? function(ww) {
          var dw = ww.cx,
            xw = ww.cy,
            sw = ww.innerRadius,
            Kw = ww.outerRadius,
            ow = ww.cornerRadius,
            vw = ww.forceCornerRadius,
            Ww = ww.cornerIsExternal,
            Sw = ww.startAngle,
            Cw = ww.endAngle,
            Hw = (0, Ow.E)(Cw - Sw),
            bw = mw({
              cx: dw,
              cy: xw,
              radius: Kw,
              angle: Sw,
              sign: Hw,
              cornerRadius: ow,
              cornerIsExternal: Ww
            }),
            Yw = bw.circleTangency,
            tw = bw.lineTangency,
            Mw = bw.Nb,
            nw = mw({
              cx: dw,
              cy: xw,
              radius: Kw,
              angle: Cw,
              sign: -Hw,
              cornerRadius: ow,
              cornerIsExternal: Ww
            }),
            Vw = nw.circleTangency,
            Iw = nw.lineTangency,
            Nw = nw.Nb,
            Pw = Ww ? Math.abs(Sw - Cw) : Math.abs(Sw - Cw) - Mw - Nw;
          if (Pw < 0) return vw ? "M ".concat(tw.x, ",").concat(tw.y, "\n        a").concat(ow, ",").concat(ow, ",0,0,1,").concat(2 * ow, ",0\n        a").concat(ow, ",").concat(ow, ",0,0,1,").concat(2 * -ow, ",0\n      ") : Dw({
            cx: dw,
            cy: xw,
            innerRadius: sw,
            outerRadius: Kw,
            startAngle: Sw,
            endAngle: Cw
          });
          var yw = "M ".concat(tw.x, ",").concat(tw.y, "\n    A").concat(ow, ",").concat(ow, ",0,0,").concat(+(Hw < 0), ",").concat(Yw.x, ",").concat(Yw.y, "\n    A").concat(Kw, ",").concat(Kw, ",0,").concat(+(Pw > 180), ",").concat(+(Hw < 0), ",").concat(Vw.x, ",").concat(Vw.y, "\n    A").concat(ow, ",").concat(ow, ",0,0,").concat(+(Hw < 0), ",").concat(Iw.x, ",").concat(Iw.y, "\n  ");
          if (sw > 0) {
            var Ew = mw({
                cx: dw,
                cy: xw,
                radius: sw,
                angle: Sw,
                sign: Hw,
                isExternal: !0,
                cornerRadius: ow,
                cornerIsExternal: Ww
              }),
              fw = Ew.circleTangency,
              Jw = Ew.lineTangency,
              pw = Ew.Nb,
              Tw = mw({
                cx: dw,
                cy: xw,
                radius: sw,
                angle: Cw,
                sign: -Hw,
                isExternal: !0,
                cornerRadius: ow,
                cornerIsExternal: Ww
              }),
              Uw = Tw.circleTangency,
              iw = Tw.lineTangency,
              aw = Tw.Nb,
              Aw = Ww ? Math.abs(Sw - Cw) : Math.abs(Sw - Cw) - pw - aw;
            if (Aw < 0 && 0 === ow) return "".concat(yw, "L").concat(dw, ",").concat(xw, "Z");
            yw += "L".concat(iw.x, ",").concat(iw.y, "\n      A").concat(ow, ",").concat(ow, ",0,0,").concat(+(Hw < 0), ",").concat(Uw.x, ",").concat(Uw.y, "\n      A").concat(sw, ",").concat(sw, ",0,").concat(+(Aw > 180), ",").concat(+(Hw > 0), ",").concat(fw.x, ",").concat(fw.y, "\n      A").concat(ow, ",").concat(ow, ",0,0,").concat(+(Hw < 0), ",").concat(Jw.x, ",").concat(Jw.y, "Z")
          } else yw += "L".concat(dw, ",").concat(xw, "Z");
          return yw
        }({
          cx: xw,
          cy: vw,
          innerRadius: Ww,
          outerRadius: Cw,
          cornerRadius: Math.min(Ew, yw / 2),
          forceCornerRadius: tw,
          cornerIsExternal: Mw,
          startAngle: nw,
          endAngle: Vw
        }) : Dw({
          cx: xw,
          cy: vw,
          innerRadius: Ww,
          outerRadius: Cw,
          startAngle: nw,
          endAngle: Vw
        }), sw.createElement("path", Sw({}, (0, ow.d)(dw, !0), {
          className: Pw,
          d: Nw,
          role: "img"
        }))
      }
  },
  9753: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Rw
    });
    var sw = xw(66),
      Kw = xw(9760),
      ow = xw.n(Kw);
    Math.abs, Math.atan2;
    const vw = Math.cos,
      Ow = (Math.max, Math.min, Math.sin),
      Ww = Math.sqrt,
      Sw = Math.PI,
      Cw = 2 * Sw;
    const Hw = {
        draw(ww, dw) {
          const xw = Ww(dw / Sw);
          ww.moveTo(xw, 0), ww.arc(0, 0, xw, 0, Cw)
        }
      },
      bw = {
        draw(ww, dw) {
          const xw = Ww(dw / 5) / 2;
          ww.moveTo(-3 * xw, -xw), ww.lineTo(-xw, -xw), ww.lineTo(-xw, -3 * xw), ww.lineTo(xw, -3 * xw), ww.lineTo(xw, -xw), ww.lineTo(3 * xw, -xw), ww.lineTo(3 * xw, xw), ww.lineTo(xw, xw), ww.lineTo(xw, 3 * xw), ww.lineTo(-xw, 3 * xw), ww.lineTo(-xw, xw), ww.lineTo(-3 * xw, xw), ww.closePath()
        }
      },
      mw = Ww(1 / 3),
      Dw = 2 * mw,
      Yw = {
        draw(ww, dw) {
          const xw = Ww(dw / Dw),
            sw = xw * mw;
          ww.moveTo(0, -xw), ww.lineTo(sw, 0), ww.lineTo(0, xw), ww.lineTo(-sw, 0), ww.closePath()
        }
      },
      tw = {
        draw(ww, dw) {
          const xw = Ww(dw),
            sw = -xw / 2;
          ww.rect(sw, sw, xw, xw)
        }
      },
      Mw = Ow(Sw / 10) / Ow(7 * Sw / 10),
      nw = Ow(Cw / 10) * Mw,
      Vw = -vw(Cw / 10) * Mw,
      Iw = {
        draw(ww, dw) {
          const xw = Ww(.8908130915292852 * dw),
            sw = nw * xw,
            Kw = Vw * xw;
          ww.moveTo(0, -xw), ww.lineTo(sw, Kw);
          for (let ow = 1; ow < 5; ++ow) {
            const dw = Cw * ow / 5,
              Ww = vw(dw),
              Sw = Ow(dw);
            ww.lineTo(Sw * xw, -Ww * xw), ww.lineTo(Ww * sw - Sw * Kw, Sw * sw + Ww * Kw)
          }
          ww.closePath()
        }
      },
      Nw = Ww(3),
      Pw = {
        draw(ww, dw) {
          const xw = -Ww(dw / (3 * Nw));
          ww.moveTo(0, 2 * xw), ww.lineTo(-Nw * xw, -xw), ww.lineTo(Nw * xw, -xw), ww.closePath()
        }
      },
      yw = -.5,
      Ew = Ww(3) / 2,
      fw = 1 / Ww(12),
      Jw = 3 * (fw / 2 + 1),
      pw = {
        draw(ww, dw) {
          const xw = Ww(dw / Jw),
            sw = xw / 2,
            Kw = xw * fw,
            ow = sw,
            vw = xw * fw + xw,
            Ow = -ow,
            Sw = vw;
          ww.moveTo(sw, Kw), ww.lineTo(ow, vw), ww.lineTo(Ow, Sw), ww.lineTo(yw * sw - Ew * Kw, Ew * sw + yw * Kw), ww.lineTo(yw * ow - Ew * vw, Ew * ow + yw * vw), ww.lineTo(yw * Ow - Ew * Sw, Ew * Ow + yw * Sw), ww.lineTo(yw * sw + Ew * Kw, yw * Kw - Ew * sw), ww.lineTo(yw * ow + Ew * vw, yw * vw - Ew * ow), ww.lineTo(yw * Ow + Ew * Sw, yw * Sw - Ew * Ow), ww.closePath()
        }
      };
    var Tw = xw(9795),
      Uw = xw(9798);
    Ww(3), Ww(3);
    var iw = xw(8788),
      aw = xw(9143);

    function Aw(ww) {
      return Aw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Aw(ww)
    }
    var jw = ["type", "size", "sizeType"];

    function hw() {
      return hw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, hw.apply(this, arguments)
    }

    function qw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function uw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? qw(Object(xw), !0).forEach((function(dw) {
          rw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : qw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function rw(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != Aw(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != Aw(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Aw(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function lw(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, sw)) {
            if (dw.indexOf(sw) >= 0) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }
    var kw = {
        symbolCircle: Hw,
        symbolCross: bw,
        symbolDiamond: Yw,
        symbolSquare: tw,
        symbolStar: Iw,
        symbolTriangle: Pw,
        symbolWye: pw
      },
      Qw = Math.PI / 180,
      Rw = function(ww) {
        var dw = ww.type,
          xw = void 0 === dw ? "circle" : dw,
          Kw = ww.size,
          vw = void 0 === Kw ? 64 : Kw,
          Ow = ww.sizeType,
          Ww = void 0 === Ow ? "area" : Ow,
          Sw = uw(uw({}, lw(ww, jw)), {}, {
            type: xw,
            size: vw,
            sizeType: Ww
          }),
          Cw = Sw.className,
          bw = Sw.cx,
          mw = Sw.cy,
          Dw = (0, aw.d)(Sw, !0);
        return bw === +bw && mw === +mw && vw === +vw ? sw.createElement("path", hw({}, Dw, {
          className: (0, iw.c)("recharts-symbols", Cw),
          transform: "translate(".concat(bw, ", ").concat(mw, ")"),
          d: function() {
            var ww = function(ww) {
                var dw = "symbol".concat(ow()(ww));
                return kw[dw] || Hw
              }(xw),
              dw = function(ww, dw) {
                let xw = null,
                  sw = (0, Uw.e)(Kw);

                function Kw() {
                  let Kw;
                  if (xw || (xw = Kw = sw()), ww.apply(this, arguments).draw(xw, +dw.apply(this, arguments)), Kw) return xw = null, Kw + "" || null
                }
                return ww = "function" === typeof ww ? ww : (0, Tw.e)(ww || Hw), dw = "function" === typeof dw ? dw : (0, Tw.e)(void 0 === dw ? 64 : +dw), Kw.type = function(dw) {
                  return arguments.length ? (ww = "function" === typeof dw ? dw : (0, Tw.e)(dw), Kw) : ww
                }, Kw.size = function(ww) {
                  return arguments.length ? (dw = "function" === typeof ww ? ww : (0, Tw.e)(+ww), Kw) : dw
                }, Kw.context = function(ww) {
                  return arguments.length ? (xw = null == ww ? null : ww, Kw) : xw
                }, Kw
              }().type(ww).size(function(ww, dw, xw) {
                if ("area" === dw) return ww;
                switch (xw) {
                  case "cross":
                    return 5 * ww * ww / 9;
                  case "diamond":
                    return .5 * ww * ww / Math.sqrt(3);
                  case "square":
                    return ww * ww;
                  case "star":
                    var sw = 18 * Qw;
                    return 1.25 * ww * ww * (Math.tan(sw) - Math.tan(2 * sw) * Math.pow(Math.tan(sw), 2));
                  case "triangle":
                    return Math.sqrt(3) * ww * ww / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * ww * ww / 8;
                  default:
                    return Math.PI * ww * ww / 4
                }
              }(vw, Ww, xw));
            return dw()
          }()
        })) : null
      };
    Rw.registerSymbol = function(ww, dw) {
      kw["symbol".concat(ow()(ww))] = dw
    }
  },
  9979: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => rw,
      g: () => Gw,
      i: () => lw,
      l: () => kw,
      n: () => Qw
    });
    var sw = xw(66),
      Kw = xw(8979),
      ow = xw.n(Kw),
      vw = xw(9981),
      Ow = xw.n(vw),
      Ww = xw(9989),
      Sw = xw.n(Ww),
      Cw = xw(9892),
      Hw = xw.n(Cw),
      bw = xw(9808),
      mw = xw(8788),
      Dw = xw(9812),
      Yw = xw(9143);

    function tw(ww) {
      return tw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, tw(ww)
    }

    function Mw() {
      return Mw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var dw = 1; dw < arguments.length; dw++) {
          var xw = arguments[dw];
          for (var sw in xw) Object.prototype.hasOwnProperty.call(xw, sw) && (ww[sw] = xw[sw])
        }
        return ww
      }, Mw.apply(this, arguments)
    }

    function nw(ww, dw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, dw) {
        var xw = null == ww ? null : "undefined" != typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null != xw) {
          var sw, Kw, ow, vw, Ow = [],
            Ww = !0,
            Sw = !1;
          try {
            if (ow = (xw = xw.call(ww)).next, 0 === dw) {
              if (Object(xw) !== xw) return;
              Ww = !1
            } else
              for (; !(Ww = (sw = ow.call(xw)).done) && (Ow.push(sw.value), Ow.length !== dw); Ww = !0);
          } catch (ww) {
            Sw = !0, Kw = ww
          } finally {
            try {
              if (!Ww && null != xw.return && (vw = xw.return(), Object(vw) !== vw)) return
            } finally {
              if (Sw) throw Kw
            }
          }
          return Ow
        }
      }(ww, dw) || function(ww, dw) {
        if (!ww) return;
        if ("string" === typeof ww) return Vw(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === xw && ww.constructor && (xw = ww.constructor.name);
        if ("Map" === xw || "Set" === xw) return Array.from(ww);
        if ("Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw)) return Vw(ww, dw)
      }(ww, dw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Vw(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }

    function Iw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Nw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Iw(Object(xw), !0).forEach((function(dw) {
          Pw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Iw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Pw(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != tw(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != tw(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == tw(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }
    var yw = function(ww, dw, xw, sw, Kw) {
        var ow, vw = xw - sw;
        return ow = "M ".concat(ww, ",").concat(dw), ow += "L ".concat(ww + xw, ",").concat(dw), ow += "L ".concat(ww + xw - vw / 2, ",").concat(dw + Kw), ow += "L ".concat(ww + xw - vw / 2 - sw, ",").concat(dw + Kw), ow += "L ".concat(ww, ",").concat(dw, " Z")
      },
      Ew = {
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
      fw = function(ww) {
        var dw = Nw(Nw({}, Ew), ww),
          xw = (0, sw.useRef)(),
          Kw = nw((0, sw.useState)(-1), 2),
          ow = Kw[0],
          vw = Kw[1];
        (0, sw.useEffect)((function() {
          if (xw.current && xw.current.getTotalLength) try {
            var ww = xw.current.getTotalLength();
            ww && vw(ww)
          } catch (dw) {}
        }), []);
        var Ow = dw.x,
          Ww = dw.y,
          Sw = dw.upperWidth,
          Cw = dw.lowerWidth,
          Hw = dw.height,
          bw = dw.className,
          tw = dw.animationEasing,
          Vw = dw.animationDuration,
          Iw = dw.animationBegin,
          Pw = dw.isUpdateAnimationActive;
        if (Ow !== +Ow || Ww !== +Ww || Sw !== +Sw || Cw !== +Cw || Hw !== +Hw || 0 === Sw && 0 === Cw || 0 === Hw) return null;
        var fw = (0, mw.c)("recharts-trapezoid", bw);
        return Pw ? sw.createElement(Dw.b, {
          canBegin: ow > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: Hw,
            x: Ow,
            y: Ww
          },
          to: {
            upperWidth: Sw,
            lowerWidth: Cw,
            height: Hw,
            x: Ow,
            y: Ww
          },
          duration: Vw,
          animationEasing: tw,
          isActive: Pw
        }, (function(ww) {
          var Kw = ww.upperWidth,
            vw = ww.lowerWidth,
            Ow = ww.height,
            Ww = ww.x,
            Sw = ww.y;
          return sw.createElement(Dw.b, {
            canBegin: ow > 0,
            from: "0px ".concat(-1 === ow ? 1 : ow, "px"),
            to: "".concat(ow, "px 0px"),
            attributeName: "strokeDasharray",
            ab: Iw,
            duration: Vw,
            easing: tw
          }, sw.createElement("path", Mw({}, (0, Yw.d)(dw, !0), {
            className: fw,
            d: yw(Ww, Sw, Kw, vw, Ow),
            ref: xw
          })))
        })) : sw.createElement("g", null, sw.createElement("path", Mw({}, (0, Yw.d)(dw, !0), {
          className: fw,
          d: yw(Ow, Ww, Sw, Cw, Hw)
        })))
      },
      Jw = xw(9994),
      pw = xw(9661),
      Tw = xw(9753),
      Uw = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function iw(ww) {
      return iw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, iw(ww)
    }

    function aw(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, sw)) {
            if (dw.indexOf(sw) >= 0) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }

    function Aw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function jw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Aw(Object(xw), !0).forEach((function(dw) {
          hw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Aw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function hw(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != iw(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != iw(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == iw(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function qw(ww, dw) {
      return jw(jw({}, dw), ww)
    }

    function uw(ww) {
      var dw = ww.shapeType,
        xw = ww.elementProps;
      switch (dw) {
        case "rectangle":
          return sw.createElement(bw.b, xw);
        case "trapezoid":
          return sw.createElement(fw, xw);
        case "sector":
          return sw.createElement(Jw.b, xw);
        case "symbols":
          if (function(ww) {
              return "symbols" === ww
            }(dw)) return sw.createElement(Tw.c, xw);
          break;
        default:
          return null
      }
    }

    function rw(ww) {
      var dw, xw = ww.option,
        Kw = ww.shapeType,
        vw = ww.propTransformer,
        Ww = void 0 === vw ? qw : vw,
        Cw = ww.activeClassName,
        Hw = void 0 === Cw ? "recharts-active-shape" : Cw,
        bw = ww.isActive,
        mw = aw(ww, Uw);
      if ((0, sw.isValidElement)(xw)) dw = (0, sw.cloneElement)(xw, jw(jw({}, mw), function(ww) {
        return (0, sw.isValidElement)(ww) ? ww.props : ww
      }(xw)));
      else if (ow()(xw)) dw = xw(mw);
      else if (Ow()(xw) && !Sw()(xw)) {
        var Dw = Ww(xw, mw);
        dw = sw.createElement(uw, {
          shapeType: Kw,
          elementProps: Dw
        })
      } else {
        var Yw = mw;
        dw = sw.createElement(uw, {
          shapeType: Kw,
          elementProps: Yw
        })
      }
      return bw ? sw.createElement(pw.b, {
        className: Hw
      }, dw) : dw
    }

    function lw(ww, dw) {
      return null != dw && "trapezoids" in ww.props
    }

    function kw(ww, dw) {
      return null != dw && "sectors" in ww.props
    }

    function Qw(ww, dw) {
      return null != dw && "points" in ww.props
    }

    function Rw(ww, dw) {
      var xw, sw, Kw = ww.x === (null === dw || void 0 === dw || null === (xw = dw.labelViewBox) || void 0 === xw ? void 0 : xw.x) || ww.x === dw.x,
        ow = ww.y === (null === dw || void 0 === dw || null === (sw = dw.labelViewBox) || void 0 === sw ? void 0 : sw.y) || ww.y === dw.y;
      return Kw && ow
    }

    function zw(ww, dw) {
      var xw = ww.endAngle === dw.endAngle,
        sw = ww.startAngle === dw.startAngle;
      return xw && sw
    }

    function ew(ww, dw) {
      var xw = ww.x === dw.x,
        sw = ww.y === dw.y,
        Kw = ww.z === dw.z;
      return xw && sw && Kw
    }

    function Gw(ww) {
      var dw = ww.activeTooltipItem,
        xw = ww.graphicalItem,
        sw = ww.itemData,
        Kw = function(ww, dw) {
          var xw;
          return lw(ww, dw) ? xw = "trapezoids" : kw(ww, dw) ? xw = "sectors" : Qw(ww, dw) && (xw = "points"), xw
        }(xw, dw),
        ow = function(ww, dw) {
          var xw, sw;
          return lw(ww, dw) ? null === (xw = dw.tooltipPayload) || void 0 === xw || null === (xw = xw[0]) || void 0 === xw || null === (xw = xw.payload) || void 0 === xw ? void 0 : xw.payload : kw(ww, dw) ? null === (sw = dw.tooltipPayload) || void 0 === sw || null === (sw = sw[0]) || void 0 === sw || null === (sw = sw.payload) || void 0 === sw ? void 0 : sw.payload : Qw(ww, dw) ? dw.payload : {}
        }(xw, dw),
        vw = sw.filter((function(ww, sw) {
          var vw = Hw()(ow, ww),
            Ow = xw.props[Kw].filter((function(ww) {
              var sw = function(ww, dw) {
                var xw;
                return lw(ww, dw) ? xw = Rw : kw(ww, dw) ? xw = zw : Qw(ww, dw) && (xw = ew), xw
              }(xw, dw);
              return sw(ww, dw)
            })),
            Ww = xw.props[Kw].indexOf(Ow[Ow.length - 1]);
          return vw && sw === Ww
        }));
      return sw.indexOf(vw[vw.length - 1])
    }
  },
  9932: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Nw,
      e: () => Mw,
      g: () => Pw,
      j: () => Vw,
      n: () => nw
    });
    var sw = xw(9940),
      Kw = xw.n(sw),
      ow = xw(9946),
      vw = xw.n(ow),
      Ow = xw(9828),
      Ww = xw(9143),
      Sw = xw(8879),
      Cw = xw(9957);

    function Hw(ww) {
      return Hw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Hw(ww)
    }

    function bw(ww, dw) {
      for (var xw = 0; xw < dw.length; xw++) {
        var sw = dw[xw];
        sw.enumerable = sw.enumerable || !1, sw.configurable = !0, "value" in sw && (sw.writable = !0), Object.defineProperty(ww, tw(sw.key), sw)
      }
    }

    function mw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Dw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? mw(Object(xw), !0).forEach((function(dw) {
          Yw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : mw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Yw(ww, dw, xw) {
      return (dw = tw(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function tw(ww) {
      var dw = function(ww, dw) {
        if ("object" != Hw(ww) || !ww) return ww;
        var xw = ww[Symbol.toPrimitive];
        if (void 0 !== xw) {
          var sw = xw.call(ww, dw || "default");
          if ("object" != Hw(sw)) return sw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === dw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == Hw(dw) ? dw : dw + ""
    }
    var Mw = function(ww, dw, xw, sw, Kw) {
        var ow = ww.width,
          vw = ww.height,
          Hw = ww.layout,
          bw = ww.children,
          mw = Object.keys(dw),
          tw = {
            left: xw.left,
            leftMirror: xw.left,
            right: ow - xw.right,
            rightMirror: ow - xw.right,
            top: xw.top,
            topMirror: xw.top,
            bottom: vw - xw.bottom,
            bottomMirror: vw - xw.bottom
          },
          Mw = !!(0, Ww.j)(bw, Cw.d);
        return mw.reduce((function(ow, vw) {
          var Ww, Cw, bw, mw, nw, Vw = dw[vw],
            Iw = Vw.orientation,
            Nw = Vw.domain,
            Pw = Vw.padding,
            yw = void 0 === Pw ? {} : Pw,
            Ew = Vw.mirror,
            fw = Vw.reversed,
            Jw = "".concat(Iw).concat(Ew ? "Mirror" : "");
          if ("number" === Vw.type && ("gap" === Vw.padding || "no-gap" === Vw.padding)) {
            var pw = Nw[1] - Nw[0],
              Tw = 1 / 0,
              Uw = Vw.categoricalDomain.sort(Sw.d);
            if (Uw.forEach((function(ww, dw) {
                dw > 0 && (Tw = Math.min((ww || 0) - (Uw[dw - 1] || 0), Tw))
              })), Number.isFinite(Tw)) {
              var iw = Tw / pw,
                aw = "vertical" === Vw.layout ? xw.height : xw.width;
              if ("gap" === Vw.padding && (Ww = iw * aw / 2), "no-gap" === Vw.padding) {
                var Aw = (0, Sw.r)(ww.barCategoryGap, iw * aw),
                  jw = iw * aw / 2;
                Ww = jw - Aw - (jw - Aw) / aw * Aw
              }
            }
          }
          Cw = "xAxis" === sw ? [xw.left + (yw.left || 0) + (Ww || 0), xw.left + xw.width - (yw.right || 0) - (Ww || 0)] : "yAxis" === sw ? "horizontal" === Hw ? [xw.top + xw.height - (yw.bottom || 0), xw.top + (yw.top || 0)] : [xw.top + (yw.top || 0) + (Ww || 0), xw.top + xw.height - (yw.bottom || 0) - (Ww || 0)] : Vw.range, fw && (Cw = [Cw[1], Cw[0]]);
          var hw = (0, Ow.ob)(Vw, Kw, Mw),
            qw = hw.scale,
            uw = hw.realScaleType;
          qw.domain(Nw).range(Cw), (0, Ow.l)(qw);
          var rw = (0, Ow.cb)(qw, Dw(Dw({}, Vw), {}, {
            realScaleType: uw
          }));
          "xAxis" === sw ? (nw = "top" === Iw && !Ew || "bottom" === Iw && Ew, bw = xw.left, mw = tw[Jw] - nw * Vw.height) : "yAxis" === sw && (nw = "left" === Iw && !Ew || "right" === Iw && Ew, bw = tw[Jw] - nw * Vw.width, mw = xw.top);
          var lw = Dw(Dw(Dw({}, Vw), rw), {}, {
            realScaleType: uw,
            x: bw,
            y: mw,
            scale: qw,
            width: "xAxis" === sw ? xw.width : Vw.width,
            height: "yAxis" === sw ? xw.height : Vw.height
          });
          return lw.bandSize = (0, Ow.t)(lw, rw), Vw.hide || "xAxis" !== sw ? Vw.hide || (tw[Jw] += (nw ? -1 : 1) * lw.width) : tw[Jw] += (nw ? -1 : 1) * lw.height, Dw(Dw({}, ow), {}, Yw({}, vw, lw))
        }), {})
      },
      nw = function(ww, dw) {
        var xw = ww.x,
          sw = ww.y,
          Kw = dw.x,
          ow = dw.y;
        return {
          x: Math.min(xw, Kw),
          y: Math.min(sw, ow),
          width: Math.abs(Kw - xw),
          height: Math.abs(ow - sw)
        }
      },
      Vw = function(ww) {
        var dw = ww.x1,
          xw = ww.y1,
          sw = ww.x2,
          Kw = ww.y2;
        return nw({
          x: dw,
          y: xw
        }, {
          x: sw,
          y: Kw
        })
      },
      Iw = function() {
        function ww(dw) {
          ! function(ww, dw) {
            if (!(ww instanceof dw)) throw new TypeError("Cannot call a class as a function")
          }(this, ww), this.scale = dw
        }
        return dw = ww, xw = [{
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
          value: function(ww) {
            var dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              xw = dw.bandAware,
              sw = dw.position;
            if (void 0 !== ww) {
              if (sw) switch (sw) {
                case "start":
                default:
                  return this.scale(ww);
                case "middle":
                  var Kw = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(ww) + Kw;
                case "end":
                  var ow = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(ww) + ow
              }
              if (xw) {
                var vw = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(ww) + vw
              }
              return this.scale(ww)
            }
          }
        }, {
          key: "isInRange",
          value: function(ww) {
            var dw = this.range(),
              xw = dw[0],
              sw = dw[dw.length - 1];
            return xw <= sw ? ww >= xw && ww <= sw : ww >= sw && ww <= xw
          }
        }], sw = [{
          key: "create",
          value: function(dw) {
            return new ww(dw)
          }
        }], xw && bw(dw.prototype, xw), sw && bw(dw, sw), Object.defineProperty(dw, "prototype", {
          writable: !1
        }), dw;
        var dw, xw, sw
      }();
    Yw(Iw, "EPS", 1e-4);
    var Nw = function(ww) {
      var dw = Object.keys(ww).reduce((function(dw, xw) {
        return Dw(Dw({}, dw), {}, Yw({}, xw, Iw.create(ww[xw])))
      }), {});
      return Dw(Dw({}, dw), {}, {
        apply: function(ww) {
          var xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            sw = xw.bandAware,
            ow = xw.position;
          return Kw()(ww, (function(ww, xw) {
            return dw[xw].apply(ww, {
              bandAware: sw,
              position: ow
            })
          }))
        },
        isInRange: function(ww) {
          return vw()(ww, (function(ww, xw) {
            return dw[xw].isInRange(ww)
          }))
        }
      })
    };
    var Pw = function(ww) {
      var dw = ww.width,
        xw = ww.height,
        sw = function(ww) {
          return (ww % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        Kw = sw * Math.PI / 180,
        ow = Math.atan(xw / dw),
        vw = Kw > ow && Kw < Math.PI - ow ? xw / Math.sin(Kw) : dw / Math.cos(Kw);
      return Math.abs(vw)
    }
  },
  9828: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => lv,
      h: () => hv,
      l: () => Lv,
      p: () => Zv,
      s: () => gv,
      t: () => mO,
      u: () => rv,
      y: () => uv,
      B: () => OO,
      C: () => vO,
      G: () => oO,
      K: () => ev,
      M: () => jv,
      O: () => Rv,
      R: () => SO,
      T: () => qv,
      W: () => sO,
      _: () => WO,
      $: () => Gv,
      cb: () => KO,
      db: () => YO,
      fb: () => Av,
      gb: () => zv,
      ib: () => DO,
      mb: () => Qv,
      ob: () => Xv,
      rb: () => bO,
      sb: () => wO
    });
    var sw = {};
    xw.r(sw), xw.d(sw, {
      scaleBand: () => Kw.c,
      scaleDiverging: () => Yo,
      scaleDivergingLog: () => to,
      scaleDivergingPow: () => Mo,
      scaleDivergingSqrt: () => no,
      scaleDivergingSymlog: () => co,
      scaleIdentity: () => Ld,
      scaleImplicit: () => bx.c,
      scaleLinear: () => Bd,
      scaleLog: () => Ox,
      scaleOrdinal: () => bx.b,
      scalePoint: () => Kw.f,
      scalePow: () => cx,
      scaleQuantile: () => Tx,
      scaleQuantize: () => Ux,
      scaleRadial: () => Vx,
      scaleSequential: () => Wo,
      scaleSequentialLog: () => So,
      scaleSequentialPow: () => Ho,
      scaleSequentialQuantile: () => mo,
      scaleSequentialSqrt: () => bo,
      scaleSequentialSymlog: () => Co,
      scaleSqrt: () => Mx,
      scaleSymlog: () => Hx,
      scaleThreshold: () => ix,
      scaleTime: () => Ko,
      scaleUtc: () => oo,
      tickFormat: () => Zd
    });
    var Kw = xw(9832);
    const ow = Math.sqrt(50),
      vw = Math.sqrt(10),
      Ow = Math.sqrt(2);

    function Ww(ww, dw, xw) {
      const sw = (dw - ww) / Math.max(0, xw),
        Kw = Math.floor(Math.log10(sw)),
        Sw = sw / Math.pow(10, Kw),
        Cw = Sw >= ow ? 10 : Sw >= vw ? 5 : Sw >= Ow ? 2 : 1;
      let Hw, bw, mw;
      return Kw < 0 ? (mw = Math.pow(10, -Kw) / Cw, Hw = Math.round(ww * mw), bw = Math.round(dw * mw), Hw / mw < ww && ++Hw, bw / mw > dw && --bw, mw = -mw) : (mw = Math.pow(10, Kw) * Cw, Hw = Math.round(ww / mw), bw = Math.round(dw / mw), Hw * mw < ww && ++Hw, bw * mw > dw && --bw), bw < Hw && .5 <= xw && xw < 2 ? Ww(ww, dw, 2 * xw) : [Hw, bw, mw]
    }

    function Sw(ww, dw, xw) {
      if (!((xw = +xw) > 0)) return [];
      if ((ww = +ww) === (dw = +dw)) return [ww];
      const sw = dw < ww,
        [Kw, ow, vw] = sw ? Ww(dw, ww, xw) : Ww(ww, dw, xw);
      if (!(ow >= Kw)) return [];
      const Ow = ow - Kw + 1,
        Sw = new Array(Ow);
      if (sw)
        if (vw < 0)
          for (let Ww = 0; Ww < Ow; ++Ww) Sw[Ww] = (ow - Ww) / -vw;
        else
          for (let Ww = 0; Ww < Ow; ++Ww) Sw[Ww] = (ow - Ww) * vw;
      else if (vw < 0)
        for (let Ww = 0; Ww < Ow; ++Ww) Sw[Ww] = (Kw + Ww) / -vw;
      else
        for (let Ww = 0; Ww < Ow; ++Ww) Sw[Ww] = (Kw + Ww) * vw;
      return Sw
    }

    function Cw(ww, dw, xw) {
      return Ww(ww = +ww, dw = +dw, xw = +xw)[2]
    }

    function Hw(ww, dw, xw) {
      xw = +xw;
      const sw = (dw = +dw) < (ww = +ww),
        Kw = sw ? Cw(dw, ww, xw) : Cw(ww, dw, xw);
      return (sw ? -1 : 1) * (Kw < 0 ? 1 / -Kw : Kw)
    }

    function bw(ww, dw) {
      return null == ww || null == dw ? NaN : ww < dw ? -1 : ww > dw ? 1 : ww >= dw ? 0 : NaN
    }

    function mw(ww, dw) {
      return null == ww || null == dw ? NaN : dw < ww ? -1 : dw > ww ? 1 : dw >= ww ? 0 : NaN
    }

    function Dw(ww) {
      let dw, xw, sw;

      function Kw(ww, sw) {
        let Kw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ow = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ww.length;
        if (Kw < ow) {
          if (0 !== dw(sw, sw)) return ow;
          do {
            const dw = Kw + ow >>> 1;
            xw(ww[dw], sw) < 0 ? Kw = dw + 1 : ow = dw
          } while (Kw < ow)
        }
        return Kw
      }
      return 2 !== ww.length ? (dw = bw, xw = (dw, xw) => bw(ww(dw), xw), sw = (dw, xw) => ww(dw) - xw) : (dw = ww === bw || ww === mw ? ww : Yw, xw = ww, sw = ww), {
        left: Kw,
        center: function(ww, dw) {
          let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const ow = Kw(ww, dw, xw, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ww.length) - 1);
          return ow > xw && sw(ww[ow - 1], dw) > -sw(ww[ow], dw) ? ow - 1 : ow
        },
        right: function(ww, sw) {
          let Kw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            ow = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ww.length;
          if (Kw < ow) {
            if (0 !== dw(sw, sw)) return ow;
            do {
              const dw = Kw + ow >>> 1;
              xw(ww[dw], sw) <= 0 ? Kw = dw + 1 : ow = dw
            } while (Kw < ow)
          }
          return Kw
        }
      }
    }

    function Yw() {
      return 0
    }

    function tw(ww) {
      return null === ww ? NaN : +ww
    }
    const Mw = Dw(bw),
      nw = Mw.right,
      Vw = (Mw.left, Dw(tw).center, nw);

    function Iw(ww, dw, xw) {
      ww.prototype = dw.prototype = xw, xw.constructor = ww
    }

    function Nw(ww, dw) {
      var xw = Object.create(ww.prototype);
      for (var sw in dw) xw[sw] = dw[sw];
      return xw
    }

    function Pw() {}
    var yw = .7,
      Ew = 1 / yw,
      fw = "\\s*([+-]?\\d+)\\s*",
      Jw = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      pw = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      Tw = /^#([0-9a-f]{3,8})$/,
      Uw = new RegExp(`^rgb\\(${fw},${fw},${fw}\\)$`),
      iw = new RegExp(`^rgb\\(${pw},${pw},${pw}\\)$`),
      aw = new RegExp(`^rgba\\(${fw},${fw},${fw},${Jw}\\)$`),
      Aw = new RegExp(`^rgba\\(${pw},${pw},${pw},${Jw}\\)$`),
      jw = new RegExp(`^hsl\\(${Jw},${pw},${pw}\\)$`),
      hw = new RegExp(`^hsla\\(${Jw},${pw},${pw},${Jw}\\)$`),
      qw = {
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

    function uw() {
      return this.rgb().formatHex()
    }

    function rw() {
      return this.rgb().formatRgb()
    }

    function lw(ww) {
      var dw, xw;
      return ww = (ww + "").trim().toLowerCase(), (dw = Tw.exec(ww)) ? (xw = dw[1].length, dw = parseInt(dw[1], 16), 6 === xw ? kw(dw) : 3 === xw ? new zw(dw >> 8 & 15 | dw >> 4 & 240, dw >> 4 & 15 | 240 & dw, (15 & dw) << 4 | 15 & dw, 1) : 8 === xw ? Qw(dw >> 24 & 255, dw >> 16 & 255, dw >> 8 & 255, (255 & dw) / 255) : 4 === xw ? Qw(dw >> 12 & 15 | dw >> 8 & 240, dw >> 8 & 15 | dw >> 4 & 240, dw >> 4 & 15 | 240 & dw, ((15 & dw) << 4 | 15 & dw) / 255) : null) : (dw = Uw.exec(ww)) ? new zw(dw[1], dw[2], dw[3], 1) : (dw = iw.exec(ww)) ? new zw(255 * dw[1] / 100, 255 * dw[2] / 100, 255 * dw[3] / 100, 1) : (dw = aw.exec(ww)) ? Qw(dw[1], dw[2], dw[3], dw[4]) : (dw = Aw.exec(ww)) ? Qw(255 * dw[1] / 100, 255 * dw[2] / 100, 255 * dw[3] / 100, dw[4]) : (dw = jw.exec(ww)) ? Bw(dw[1], dw[2] / 100, dw[3] / 100, 1) : (dw = hw.exec(ww)) ? Bw(dw[1], dw[2] / 100, dw[3] / 100, dw[4]) : qw.hasOwnProperty(ww) ? kw(qw[ww]) : "transparent" === ww ? new zw(NaN, NaN, NaN, 0) : null
    }

    function kw(ww) {
      return new zw(ww >> 16 & 255, ww >> 8 & 255, 255 & ww, 1)
    }

    function Qw(ww, dw, xw, sw) {
      return sw <= 0 && (ww = dw = xw = NaN), new zw(ww, dw, xw, sw)
    }

    function Rw(ww, dw, xw, sw) {
      return 1 === arguments.length ? ((Kw = ww) instanceof Pw || (Kw = lw(Kw)), Kw ? new zw((Kw = Kw.rgb()).r, Kw.g, Kw.b, Kw.opacity) : new zw) : new zw(ww, dw, xw, null == sw ? 1 : sw);
      var Kw
    }

    function zw(ww, dw, xw, sw) {
      this.r = +ww, this.g = +dw, this.b = +xw, this.opacity = +sw
    }

    function ew() {
      return `#${Xw(this.r)}${Xw(this.g)}${Xw(this.b)}`
    }

    function Gw() {
      const ww = Fw(this.opacity);
      return `${1===ww?"rgb(":"rgba("}${Zw(this.r)}, ${Zw(this.g)}, ${Zw(this.b)}${1===ww?")":`, ${ww})`}`
    }

    function Fw(ww) {
      return isNaN(ww) ? 1 : Math.max(0, Math.min(1, ww))
    }

    function Zw(ww) {
      return Math.max(0, Math.min(255, Math.round(ww) || 0))
    }

    function Xw(ww) {
      return ((ww = Zw(ww)) < 16 ? "0" : "") + ww.toString(16)
    }

    function Bw(ww, dw, xw, sw) {
      return sw <= 0 ? ww = dw = xw = NaN : xw <= 0 || xw >= 1 ? ww = dw = NaN : dw <= 0 && (ww = NaN), new gw(ww, dw, xw, sw)
    }

    function Lw(ww) {
      if (ww instanceof gw) return new gw(ww.h, ww.s, ww.l, ww.opacity);
      if (ww instanceof Pw || (ww = lw(ww)), !ww) return new gw;
      if (ww instanceof gw) return ww;
      var dw = (ww = ww.rgb()).r / 255,
        xw = ww.g / 255,
        sw = ww.b / 255,
        Kw = Math.min(dw, xw, sw),
        ow = Math.max(dw, xw, sw),
        vw = NaN,
        Ow = ow - Kw,
        Ww = (ow + Kw) / 2;
      return Ow ? (vw = dw === ow ? (xw - sw) / Ow + 6 * (xw < sw) : xw === ow ? (sw - dw) / Ow + 2 : (dw - xw) / Ow + 4, Ow /= Ww < .5 ? ow + Kw : 2 - ow - Kw, vw *= 60) : Ow = Ww > 0 && Ww < 1 ? 0 : vw, new gw(vw, Ow, Ww, ww.opacity)
    }

    function gw(ww, dw, xw, sw) {
      this.h = +ww, this.s = +dw, this.l = +xw, this.opacity = +sw
    }

    function wd(ww) {
      return (ww = (ww || 0) % 360) < 0 ? ww + 360 : ww
    }

    function dd(ww) {
      return Math.max(0, Math.min(1, ww || 0))
    }

    function xd(ww, dw, xw) {
      return 255 * (ww < 60 ? dw + (xw - dw) * ww / 60 : ww < 180 ? xw : ww < 240 ? dw + (xw - dw) * (240 - ww) / 60 : dw)
    }

    function sd(ww, dw, xw, sw, Kw) {
      var ow = ww * ww,
        vw = ow * ww;
      return ((1 - 3 * ww + 3 * ow - vw) * dw + (4 - 6 * ow + 3 * vw) * xw + (1 + 3 * ww + 3 * ow - 3 * vw) * sw + vw * Kw) / 6
    }
    Iw(Pw, lw, {
      copy(ww) {
        return Object.assign(new this.constructor, this, ww)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: uw,
      formatHex: uw,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return Lw(this).formatHsl()
      },
      formatRgb: rw,
      toString: rw
    }), Iw(zw, Rw, Nw(Pw, {
      brighter(ww) {
        return ww = null == ww ? Ew : Math.pow(Ew, ww), new zw(this.r * ww, this.g * ww, this.b * ww, this.opacity)
      },
      darker(ww) {
        return ww = null == ww ? yw : Math.pow(yw, ww), new zw(this.r * ww, this.g * ww, this.b * ww, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new zw(Zw(this.r), Zw(this.g), Zw(this.b), Fw(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: ew,
      formatHex: ew,
      formatHex8: function() {
        return `#${Xw(this.r)}${Xw(this.g)}${Xw(this.b)}${Xw(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: Gw,
      toString: Gw
    })), Iw(gw, (function(ww, dw, xw, sw) {
      return 1 === arguments.length ? Lw(ww) : new gw(ww, dw, xw, null == sw ? 1 : sw)
    }), Nw(Pw, {
      brighter(ww) {
        return ww = null == ww ? Ew : Math.pow(Ew, ww), new gw(this.h, this.s, this.l * ww, this.opacity)
      },
      darker(ww) {
        return ww = null == ww ? yw : Math.pow(yw, ww), new gw(this.h, this.s, this.l * ww, this.opacity)
      },
      rgb() {
        var ww = this.h % 360 + 360 * (this.h < 0),
          dw = isNaN(ww) || isNaN(this.s) ? 0 : this.s,
          xw = this.l,
          sw = xw + (xw < .5 ? xw : 1 - xw) * dw,
          Kw = 2 * xw - sw;
        return new zw(xd(ww >= 240 ? ww - 240 : ww + 120, Kw, sw), xd(ww, Kw, sw), xd(ww < 120 ? ww + 240 : ww - 120, Kw, sw), this.opacity)
      },
      clamp() {
        return new gw(wd(this.h), dd(this.s), dd(this.l), Fw(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const ww = Fw(this.opacity);
        return `${1===ww?"hsl(":"hsla("}${wd(this.h)}, ${100*dd(this.s)}%, ${100*dd(this.l)}%${1===ww?")":`, ${ww})`}`
      }
    }));
    const Kd = ww => () => ww;

    function od(ww, dw) {
      return function(xw) {
        return ww + xw * dw
      }
    }

    function vd(ww) {
      return 1 === (ww = +ww) ? Od : function(dw, xw) {
        return xw - dw ? function(ww, dw, xw) {
          return ww = Math.pow(ww, xw), dw = Math.pow(dw, xw) - ww, xw = 1 / xw,
            function(sw) {
              return Math.pow(ww + sw * dw, xw)
            }
        }(dw, xw, ww) : Kd(isNaN(dw) ? xw : dw)
      }
    }

    function Od(ww, dw) {
      var xw = dw - ww;
      return xw ? od(ww, xw) : Kd(isNaN(ww) ? dw : ww)
    }
    const Wd = function ww(dw) {
      var xw = vd(dw);

      function sw(ww, dw) {
        var sw = xw((ww = Rw(ww)).r, (dw = Rw(dw)).r),
          Kw = xw(ww.g, dw.g),
          ow = xw(ww.b, dw.b),
          vw = Od(ww.opacity, dw.opacity);
        return function(dw) {
          return ww.r = sw(dw), ww.g = Kw(dw), ww.b = ow(dw), ww.opacity = vw(dw), ww + ""
        }
      }
      return sw.gamma = ww, sw
    }(1);

    function Sd(ww) {
      return function(dw) {
        var xw, sw, Kw = dw.length,
          ow = new Array(Kw),
          vw = new Array(Kw),
          Ow = new Array(Kw);
        for (xw = 0; xw < Kw; ++xw) sw = Rw(dw[xw]), ow[xw] = sw.r || 0, vw[xw] = sw.g || 0, Ow[xw] = sw.b || 0;
        return ow = ww(ow), vw = ww(vw), Ow = ww(Ow), sw.opacity = 1,
          function(ww) {
            return sw.r = ow(ww), sw.g = vw(ww), sw.b = Ow(ww), sw + ""
          }
      }
    }
    Sd((function(ww) {
      var dw = ww.length - 1;
      return function(xw) {
        var sw = xw <= 0 ? xw = 0 : xw >= 1 ? (xw = 1, dw - 1) : Math.floor(xw * dw),
          Kw = ww[sw],
          ow = ww[sw + 1],
          vw = sw > 0 ? ww[sw - 1] : 2 * Kw - ow,
          Ow = sw < dw - 1 ? ww[sw + 2] : 2 * ow - Kw;
        return sd((xw - sw / dw) * dw, vw, Kw, ow, Ow)
      }
    })), Sd((function(ww) {
      var dw = ww.length;
      return function(xw) {
        var sw = Math.floor(((xw %= 1) < 0 ? ++xw : xw) * dw),
          Kw = ww[(sw + dw - 1) % dw],
          ow = ww[sw % dw],
          vw = ww[(sw + 1) % dw],
          Ow = ww[(sw + 2) % dw];
        return sd((xw - sw / dw) * dw, Kw, ow, vw, Ow)
      }
    }));

    function Cd(ww, dw) {
      var xw, sw = dw ? dw.length : 0,
        Kw = ww ? Math.min(sw, ww.length) : 0,
        ow = new Array(Kw),
        vw = new Array(sw);
      for (xw = 0; xw < Kw; ++xw) ow[xw] = Md(ww[xw], dw[xw]);
      for (; xw < sw; ++xw) vw[xw] = dw[xw];
      return function(ww) {
        for (xw = 0; xw < Kw; ++xw) vw[xw] = ow[xw](ww);
        return vw
      }
    }

    function Hd(ww, dw) {
      var xw = new Date;
      return ww = +ww, dw = +dw,
        function(sw) {
          return xw.setTime(ww * (1 - sw) + dw * sw), xw
        }
    }

    function bd(ww, dw) {
      return ww = +ww, dw = +dw,
        function(xw) {
          return ww * (1 - xw) + dw * xw
        }
    }

    function md(ww, dw) {
      var xw, sw = {},
        Kw = {};
      for (xw in null !== ww && "object" === typeof ww || (ww = {}), null !== dw && "object" === typeof dw || (dw = {}), dw) xw in ww ? sw[xw] = Md(ww[xw], dw[xw]) : Kw[xw] = dw[xw];
      return function(ww) {
        for (xw in sw) Kw[xw] = sw[xw](ww);
        return Kw
      }
    }
    var Dd = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      Yd = new RegExp(Dd.source, "g");

    function td(ww, dw) {
      var xw, sw, Kw, ow = Dd.lastIndex = Yd.lastIndex = 0,
        vw = -1,
        Ow = [],
        Ww = [];
      for (ww += "", dw += "";
        (xw = Dd.exec(ww)) && (sw = Yd.exec(dw));)(Kw = sw.index) > ow && (Kw = dw.slice(ow, Kw), Ow[vw] ? Ow[vw] += Kw : Ow[++vw] = Kw), (xw = xw[0]) === (sw = sw[0]) ? Ow[vw] ? Ow[vw] += sw : Ow[++vw] = sw : (Ow[++vw] = null, Ww.push({
        i: vw,
        x: bd(xw, sw)
      })), ow = Yd.lastIndex;
      return ow < dw.length && (Kw = dw.slice(ow), Ow[vw] ? Ow[vw] += Kw : Ow[++vw] = Kw), Ow.length < 2 ? Ww[0] ? function(ww) {
        return function(dw) {
          return ww(dw) + ""
        }
      }(Ww[0].x) : function(ww) {
        return function() {
          return ww
        }
      }(dw) : (dw = Ww.length, function(ww) {
        for (var xw, sw = 0; sw < dw; ++sw) Ow[(xw = Ww[sw]).i] = xw.x(ww);
        return Ow.join("")
      })
    }

    function cd(ww, dw) {
      dw || (dw = []);
      var xw, sw = ww ? Math.min(dw.length, ww.length) : 0,
        Kw = dw.slice();
      return function(ow) {
        for (xw = 0; xw < sw; ++xw) Kw[xw] = ww[xw] * (1 - ow) + dw[xw] * ow;
        return Kw
      }
    }

    function Md(ww, dw) {
      var xw, sw, Kw = typeof dw;
      return null == dw || "boolean" === Kw ? Kd(dw) : ("number" === Kw ? bd : "string" === Kw ? (xw = lw(dw)) ? (dw = xw, Wd) : td : dw instanceof lw ? Wd : dw instanceof Date ? Hd : (sw = dw, !ArrayBuffer.isView(sw) || sw instanceof DataView ? Array.isArray(dw) ? Cd : "function" !== typeof dw.valueOf && "function" !== typeof dw.toString || isNaN(dw) ? md : bd : cd))(ww, dw)
    }

    function nd(ww, dw) {
      return ww = +ww, dw = +dw,
        function(xw) {
          return Math.round(ww * (1 - xw) + dw * xw)
        }
    }

    function Vd(ww) {
      return +ww
    }
    var Id = [0, 1];

    function Nd(ww) {
      return ww
    }

    function Pd(ww, dw) {
      return (dw -= ww = +ww) ? function(xw) {
        return (xw - ww) / dw
      } : (xw = isNaN(dw) ? NaN : .5, function() {
        return xw
      });
      var xw
    }

    function yd(ww, dw, xw) {
      var sw = ww[0],
        Kw = ww[1],
        ow = dw[0],
        vw = dw[1];
      return Kw < sw ? (sw = Pd(Kw, sw), ow = xw(vw, ow)) : (sw = Pd(sw, Kw), ow = xw(ow, vw)),
        function(ww) {
          return ow(sw(ww))
        }
    }

    function Ed(ww, dw, xw) {
      var sw = Math.min(ww.length, dw.length) - 1,
        Kw = new Array(sw),
        ow = new Array(sw),
        vw = -1;
      for (ww[sw] < ww[0] && (ww = ww.slice().reverse(), dw = dw.slice().reverse()); ++vw < sw;) Kw[vw] = Pd(ww[vw], ww[vw + 1]), ow[vw] = xw(dw[vw], dw[vw + 1]);
      return function(dw) {
        var xw = Vw(ww, dw, 1, sw) - 1;
        return ow[xw](Kw[xw](dw))
      }
    }

    function fd(ww, dw) {
      return dw.domain(ww.domain()).range(ww.range()).interpolate(ww.interpolate()).clamp(ww.clamp()).unknown(ww.unknown())
    }

    function Jd() {
      var ww, dw, xw, sw, Kw, ow, vw = Id,
        Ow = Id,
        Ww = Md,
        Sw = Nd;

      function Cw() {
        var ww = Math.min(vw.length, Ow.length);
        return Sw !== Nd && (Sw = function(ww, dw) {
          var xw;
          return ww > dw && (xw = ww, ww = dw, dw = xw),
            function(xw) {
              return Math.max(ww, Math.min(dw, xw))
            }
        }(vw[0], vw[ww - 1])), sw = ww > 2 ? Ed : yd, Kw = ow = null, Hw
      }

      function Hw(dw) {
        return null == dw || isNaN(dw = +dw) ? xw : (Kw || (Kw = sw(vw.map(ww), Ow, Ww)))(ww(Sw(dw)))
      }
      return Hw.invert = function(xw) {
          return Sw(dw((ow || (ow = sw(Ow, vw.map(ww), bd)))(xw)))
        }, Hw.domain = function(ww) {
          return arguments.length ? (vw = Array.from(ww, Vd), Cw()) : vw.slice()
        }, Hw.range = function(ww) {
          return arguments.length ? (Ow = Array.from(ww), Cw()) : Ow.slice()
        }, Hw.rangeRound = function(ww) {
          return Ow = Array.from(ww), Ww = nd, Cw()
        }, Hw.clamp = function(ww) {
          return arguments.length ? (Sw = !!ww || Nd, Cw()) : Sw !== Nd
        }, Hw.interpolate = function(ww) {
          return arguments.length ? (Ww = ww, Cw()) : Ww
        }, Hw.unknown = function(ww) {
          return arguments.length ? (xw = ww, Hw) : xw
        },
        function(xw, sw) {
          return ww = xw, dw = sw, Cw()
        }
    }

    function pd() {
      return Jd()(Nd, Nd)
    }
    var Td, Ud = xw(9841),
      Ad = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function jd(ww) {
      if (!(dw = Ad.exec(ww))) throw new Error("invalid format: " + ww);
      var dw;
      return new hd({
        fill: dw[1],
        align: dw[2],
        sign: dw[3],
        symbol: dw[4],
        zero: dw[5],
        width: dw[6],
        comma: dw[7],
        precision: dw[8] && dw[8].slice(1),
        trim: dw[9],
        type: dw[10]
      })
    }

    function hd(ww) {
      this.fill = void 0 === ww.fill ? " " : ww.fill + "", this.align = void 0 === ww.align ? ">" : ww.align + "", this.sign = void 0 === ww.sign ? "-" : ww.sign + "", this.symbol = void 0 === ww.symbol ? "" : ww.symbol + "", this.zero = !!ww.zero, this.width = void 0 === ww.width ? void 0 : +ww.width, this.comma = !!ww.comma, this.precision = void 0 === ww.precision ? void 0 : +ww.precision, this.trim = !!ww.trim, this.type = void 0 === ww.type ? "" : ww.type + ""
    }

    function qd(ww, dw) {
      if (!isFinite(ww) || 0 === ww) return null;
      var xw = (ww = dw ? ww.toExponential(dw - 1) : ww.toExponential()).indexOf("e"),
        sw = ww.slice(0, xw);
      return [sw.length > 1 ? sw[0] + sw.slice(2) : sw, +ww.slice(xw + 1)]
    }

    function ud(ww) {
      return (ww = qd(Math.abs(ww))) ? ww[1] : NaN
    }

    function rd(ww, dw) {
      var xw = qd(ww, dw);
      if (!xw) return ww + "";
      var sw = xw[0],
        Kw = xw[1];
      return Kw < 0 ? "0." + new Array(-Kw).join("0") + sw : sw.length > Kw + 1 ? sw.slice(0, Kw + 1) + "." + sw.slice(Kw + 1) : sw + new Array(Kw - sw.length + 2).join("0")
    }
    jd.prototype = hd.prototype, hd.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const ld = {
      "%": (ww, dw) => (100 * ww).toFixed(dw),
      b: ww => Math.round(ww).toString(2),
      c: ww => ww + "",
      d: function(ww) {
        return Math.abs(ww = Math.round(ww)) >= 1e21 ? ww.toLocaleString("en").replace(/,/g, "") : ww.toString(10)
      },
      e: (ww, dw) => ww.toExponential(dw),
      f: (ww, dw) => ww.toFixed(dw),
      g: (ww, dw) => ww.toPrecision(dw),
      o: ww => Math.round(ww).toString(8),
      p: (ww, dw) => rd(100 * ww, dw),
      r: rd,
      s: function(ww, dw) {
        var xw = qd(ww, dw);
        if (!xw) return Td = void 0, ww.toPrecision(dw);
        var sw = xw[0],
          Kw = xw[1],
          ow = Kw - (Td = 3 * Math.max(-8, Math.min(8, Math.floor(Kw / 3)))) + 1,
          vw = sw.length;
        return ow === vw ? sw : ow > vw ? sw + new Array(ow - vw + 1).join("0") : ow > 0 ? sw.slice(0, ow) + "." + sw.slice(ow) : "0." + new Array(1 - ow).join("0") + qd(ww, Math.max(0, dw + ow - 1))[0]
      },
      X: ww => Math.round(ww).toString(16).toUpperCase(),
      x: ww => Math.round(ww).toString(16)
    };

    function kd(ww) {
      return ww
    }
    var Qd, Rd, zd, ed = Array.prototype.map,
      Gd = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function Fd(ww) {
      var dw, xw, sw = void 0 === ww.grouping || void 0 === ww.thousands ? kd : (dw = ed.call(ww.grouping, Number), xw = ww.thousands + "", function(ww, sw) {
          for (var Kw = ww.length, ow = [], vw = 0, Ow = dw[0], Ww = 0; Kw > 0 && Ow > 0 && (Ww + Ow + 1 > sw && (Ow = Math.max(1, sw - Ww)), ow.push(ww.substring(Kw -= Ow, Kw + Ow)), !((Ww += Ow + 1) > sw));) Ow = dw[vw = (vw + 1) % dw.length];
          return ow.reverse().join(xw)
        }),
        Kw = void 0 === ww.currency ? "" : ww.currency[0] + "",
        ow = void 0 === ww.currency ? "" : ww.currency[1] + "",
        vw = void 0 === ww.decimal ? "." : ww.decimal + "",
        Ow = void 0 === ww.numerals ? kd : function(ww) {
          return function(dw) {
            return dw.replace(/[0-9]/g, (function(dw) {
              return ww[+dw]
            }))
          }
        }(ed.call(ww.numerals, String)),
        Ww = void 0 === ww.percent ? "%" : ww.percent + "",
        Sw = void 0 === ww.minus ? "\u2212" : ww.minus + "",
        Cw = void 0 === ww.nan ? "NaN" : ww.nan + "";

      function Hw(ww, dw) {
        var xw = (ww = jd(ww)).fill,
          Hw = ww.align,
          bw = ww.sign,
          mw = ww.symbol,
          Dw = ww.zero,
          Yw = ww.width,
          tw = ww.comma,
          Mw = ww.precision,
          nw = ww.trim,
          Vw = ww.type;
        "n" === Vw ? (tw = !0, Vw = "g") : ld[Vw] || (void 0 === Mw && (Mw = 12), nw = !0, Vw = "g"), (Dw || "0" === xw && "=" === Hw) && (Dw = !0, xw = "0", Hw = "=");
        var Iw = (dw && void 0 !== dw.prefix ? dw.prefix : "") + ("$" === mw ? Kw : "#" === mw && /[boxX]/.test(Vw) ? "0" + Vw.toLowerCase() : ""),
          Nw = ("$" === mw ? ow : /[%p]/.test(Vw) ? Ww : "") + (dw && void 0 !== dw.suffix ? dw.suffix : ""),
          Pw = ld[Vw],
          yw = /[defgprs%]/.test(Vw);

        function Ew(ww) {
          var dw, Kw, ow, Ww = Iw,
            mw = Nw;
          if ("c" === Vw) mw = Pw(ww) + mw, ww = "";
          else {
            var Ew = (ww = +ww) < 0 || 1 / ww < 0;
            if (ww = isNaN(ww) ? Cw : Pw(Math.abs(ww), Mw), nw && (ww = function(ww) {
                ww: for (var dw, xw = ww.length, sw = 1, Kw = -1; sw < xw; ++sw) switch (ww[sw]) {
                  case ".":
                    Kw = dw = sw;
                    break;
                  case "0":
                    0 === Kw && (Kw = sw), dw = sw;
                    break;
                  default:
                    if (!+ww[sw]) break ww;
                    Kw > 0 && (Kw = 0)
                }
                return Kw > 0 ? ww.slice(0, Kw) + ww.slice(dw + 1) : ww
              }(ww)), Ew && 0 === +ww && "+" !== bw && (Ew = !1), Ww = (Ew ? "(" === bw ? bw : Sw : "-" === bw || "(" === bw ? "" : bw) + Ww, mw = ("s" !== Vw || isNaN(ww) || void 0 === Td ? "" : Gd[8 + Td / 3]) + mw + (Ew && "(" === bw ? ")" : ""), yw)
              for (dw = -1, Kw = ww.length; ++dw < Kw;)
                if (48 > (ow = ww.charCodeAt(dw)) || ow > 57) {
                  mw = (46 === ow ? vw + ww.slice(dw + 1) : ww.slice(dw)) + mw, ww = ww.slice(0, dw);
                  break
                }
          }
          tw && !Dw && (ww = sw(ww, 1 / 0));
          var fw = Ww.length + ww.length + mw.length,
            Jw = fw < Yw ? new Array(Yw - fw + 1).join(xw) : "";
          switch (tw && Dw && (ww = sw(Jw + ww, Jw.length ? Yw - mw.length : 1 / 0), Jw = ""), Hw) {
            case "<":
              ww = Ww + ww + mw + Jw;
              break;
            case "=":
              ww = Ww + Jw + ww + mw;
              break;
            case "^":
              ww = Jw.slice(0, fw = Jw.length >> 1) + Ww + ww + mw + Jw.slice(fw);
              break;
            default:
              ww = Jw + Ww + ww + mw
          }
          return Ow(ww)
        }
        return Mw = void 0 === Mw ? 6 : /[gprs]/.test(Vw) ? Math.max(1, Math.min(21, Mw)) : Math.max(0, Math.min(20, Mw)), Ew.toString = function() {
          return ww + ""
        }, Ew
      }
      return {
        format: Hw,
        formatPrefix: function(ww, dw) {
          var xw = 3 * Math.max(-8, Math.min(8, Math.floor(ud(dw) / 3))),
            sw = Math.pow(10, -xw),
            Kw = Hw(((ww = jd(ww)).type = "f", ww), {
              suffix: Gd[8 + xw / 3]
            });
          return function(ww) {
            return Kw(sw * ww)
          }
        }
      }
    }

    function Zd(ww, dw, xw, sw) {
      var Kw, ow = Hw(ww, dw, xw);
      switch ((sw = jd(null == sw ? ",f" : sw)).type) {
        case "s":
          var vw = Math.max(Math.abs(ww), Math.abs(dw));
          return null != sw.precision || isNaN(Kw = function(ww, dw) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(ud(dw) / 3))) - ud(Math.abs(ww)))
          }(ow, vw)) || (sw.precision = Kw), zd(sw, vw);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != sw.precision || isNaN(Kw = function(ww, dw) {
            return ww = Math.abs(ww), dw = Math.abs(dw) - ww, Math.max(0, ud(dw) - ud(ww)) + 1
          }(ow, Math.max(Math.abs(ww), Math.abs(dw)))) || (sw.precision = Kw - ("e" === sw.type));
          break;
        case "f":
        case "%":
          null != sw.precision || isNaN(Kw = function(ww) {
            return Math.max(0, -ud(Math.abs(ww)))
          }(ow)) || (sw.precision = Kw - 2 * ("%" === sw.type))
      }
      return Rd(sw)
    }

    function Xd(ww) {
      var dw = ww.domain;
      return ww.ticks = function(ww) {
        var xw = dw();
        return Sw(xw[0], xw[xw.length - 1], null == ww ? 10 : ww)
      }, ww.tickFormat = function(ww, xw) {
        var sw = dw();
        return Zd(sw[0], sw[sw.length - 1], null == ww ? 10 : ww, xw)
      }, ww.nice = function(xw) {
        null == xw && (xw = 10);
        var sw, Kw, ow = dw(),
          vw = 0,
          Ow = ow.length - 1,
          Ww = ow[vw],
          Sw = ow[Ow],
          Hw = 10;
        for (Sw < Ww && (Kw = Ww, Ww = Sw, Sw = Kw, Kw = vw, vw = Ow, Ow = Kw); Hw-- > 0;) {
          if ((Kw = Cw(Ww, Sw, xw)) === sw) return ow[vw] = Ww, ow[Ow] = Sw, dw(ow);
          if (Kw > 0) Ww = Math.floor(Ww / Kw) * Kw, Sw = Math.ceil(Sw / Kw) * Kw;
          else {
            if (!(Kw < 0)) break;
            Ww = Math.ceil(Ww * Kw) / Kw, Sw = Math.floor(Sw * Kw) / Kw
          }
          sw = Kw
        }
        return ww
      }, ww
    }

    function Bd() {
      var ww = pd();
      return ww.copy = function() {
        return fd(ww, Bd())
      }, Ud.f.apply(ww, arguments), Xd(ww)
    }

    function Ld(ww) {
      var dw;

      function xw(ww) {
        return null == ww || isNaN(ww = +ww) ? dw : ww
      }
      return xw.invert = xw, xw.domain = xw.range = function(dw) {
        return arguments.length ? (ww = Array.from(dw, Vd), xw) : ww.slice()
      }, xw.unknown = function(ww) {
        return arguments.length ? (dw = ww, xw) : dw
      }, xw.copy = function() {
        return Ld(ww).unknown(dw)
      }, ww = arguments.length ? Array.from(ww, Vd) : [0, 1], Xd(xw)
    }

    function gd(ww, dw) {
      var xw, sw = 0,
        Kw = (ww = ww.slice()).length - 1,
        ow = ww[sw],
        vw = ww[Kw];
      return vw < ow && (xw = sw, sw = Kw, Kw = xw, xw = ow, ow = vw, vw = xw), ww[sw] = dw.floor(ow), ww[Kw] = dw.ceil(vw), ww
    }

    function wx(ww) {
      return Math.log(ww)
    }

    function dx(ww) {
      return Math.exp(ww)
    }

    function xx(ww) {
      return -Math.log(-ww)
    }

    function sx(ww) {
      return -Math.exp(-ww)
    }

    function Kx(ww) {
      return isFinite(ww) ? +("1e" + ww) : ww < 0 ? 0 : ww
    }

    function ox(ww) {
      return (dw, xw) => -ww(-dw, xw)
    }

    function vx(ww) {
      const dw = ww(wx, dx),
        xw = dw.domain;
      let sw, Kw, ow = 10;

      function vw() {
        return sw = function(ww) {
          return ww === Math.E ? Math.log : 10 === ww && Math.log10 || 2 === ww && Math.log2 || (ww = Math.log(ww), dw => Math.log(dw) / ww)
        }(ow), Kw = function(ww) {
          return 10 === ww ? Kx : ww === Math.E ? Math.exp : dw => Math.pow(ww, dw)
        }(ow), xw()[0] < 0 ? (sw = ox(sw), Kw = ox(Kw), ww(xx, sx)) : ww(wx, dx), dw
      }
      return dw.base = function(ww) {
        return arguments.length ? (ow = +ww, vw()) : ow
      }, dw.domain = function(ww) {
        return arguments.length ? (xw(ww), vw()) : xw()
      }, dw.ticks = ww => {
        const dw = xw();
        let vw = dw[0],
          Ow = dw[dw.length - 1];
        const Ww = Ow < vw;
        Ww && ([vw, Ow] = [Ow, vw]);
        let Cw, Hw, bw = sw(vw),
          mw = sw(Ow);
        const Dw = null == ww ? 10 : +ww;
        let Yw = [];
        if (!(ow % 1) && mw - bw < Dw) {
          if (bw = Math.floor(bw), mw = Math.ceil(mw), vw > 0) {
            for (; bw <= mw; ++bw)
              for (Cw = 1; Cw < ow; ++Cw)
                if (Hw = bw < 0 ? Cw / Kw(-bw) : Cw * Kw(bw), !(Hw < vw)) {
                  if (Hw > Ow) break;
                  Yw.push(Hw)
                }
          } else
            for (; bw <= mw; ++bw)
              for (Cw = ow - 1; Cw >= 1; --Cw)
                if (Hw = bw > 0 ? Cw / Kw(-bw) : Cw * Kw(bw), !(Hw < vw)) {
                  if (Hw > Ow) break;
                  Yw.push(Hw)
                } 2 * Yw.length < Dw && (Yw = Sw(vw, Ow, Dw))
        } else Yw = Sw(bw, mw, Math.min(mw - bw, Dw)).map(Kw);
        return Ww ? Yw.reverse() : Yw
      }, dw.tickFormat = (ww, xw) => {
        if (null == ww && (ww = 10), null == xw && (xw = 10 === ow ? "s" : ","), "function" !== typeof xw && (ow % 1 || null != (xw = jd(xw)).precision || (xw.trim = !0), xw = Rd(xw)), ww === 1 / 0) return xw;
        const vw = Math.max(1, ow * ww / dw.ticks().length);
        return ww => {
          let dw = ww / Kw(Math.round(sw(ww)));
          return dw * ow < ow - .5 && (dw *= ow), dw <= vw ? xw(ww) : ""
        }
      }, dw.nice = () => xw(gd(xw(), {
        floor: ww => Kw(Math.floor(sw(ww))),
        ceil: ww => Kw(Math.ceil(sw(ww)))
      })), dw
    }

    function Ox() {
      const ww = vx(Jd()).domain([1, 10]);
      return ww.copy = () => fd(ww, Ox()).base(ww.base()), Ud.f.apply(ww, arguments), ww
    }

    function Wx(ww) {
      return function(dw) {
        return Math.sign(dw) * Math.log1p(Math.abs(dw / ww))
      }
    }

    function Sx(ww) {
      return function(dw) {
        return Math.sign(dw) * Math.expm1(Math.abs(dw)) * ww
      }
    }

    function Cx(ww) {
      var dw = 1,
        xw = ww(Wx(dw), Sx(dw));
      return xw.constant = function(xw) {
        return arguments.length ? ww(Wx(dw = +xw), Sx(dw)) : dw
      }, Xd(xw)
    }

    function Hx() {
      var ww = Cx(Jd());
      return ww.copy = function() {
        return fd(ww, Hx()).constant(ww.constant())
      }, Ud.f.apply(ww, arguments)
    }
    Qd = Fd({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), Rd = Qd.format, zd = Qd.formatPrefix;
    var bx = xw(9848);

    function mx(ww) {
      return function(dw) {
        return dw < 0 ? -Math.pow(-dw, ww) : Math.pow(dw, ww)
      }
    }

    function Dx(ww) {
      return ww < 0 ? -Math.sqrt(-ww) : Math.sqrt(ww)
    }

    function Yx(ww) {
      return ww < 0 ? -ww * ww : ww * ww
    }

    function tx(ww) {
      var dw = ww(Nd, Nd),
        xw = 1;
      return dw.exponent = function(dw) {
        return arguments.length ? 1 === (xw = +dw) ? ww(Nd, Nd) : .5 === xw ? ww(Dx, Yx) : ww(mx(xw), mx(1 / xw)) : xw
      }, Xd(dw)
    }

    function cx() {
      var ww = tx(Jd());
      return ww.copy = function() {
        return fd(ww, cx()).exponent(ww.exponent())
      }, Ud.f.apply(ww, arguments), ww
    }

    function Mx() {
      return cx.apply(null, arguments).exponent(.5)
    }

    function nx(ww) {
      return Math.sign(ww) * ww * ww
    }

    function Vx() {
      var ww, dw = pd(),
        xw = [0, 1],
        sw = !1;

      function Kw(xw) {
        var Kw = function(ww) {
          return Math.sign(ww) * Math.sqrt(Math.abs(ww))
        }(dw(xw));
        return isNaN(Kw) ? ww : sw ? Math.round(Kw) : Kw
      }
      return Kw.invert = function(ww) {
        return dw.invert(nx(ww))
      }, Kw.domain = function(ww) {
        return arguments.length ? (dw.domain(ww), Kw) : dw.domain()
      }, Kw.range = function(ww) {
        return arguments.length ? (dw.range((xw = Array.from(ww, Vd)).map(nx)), Kw) : xw.slice()
      }, Kw.rangeRound = function(ww) {
        return Kw.range(ww).round(!0)
      }, Kw.round = function(ww) {
        return arguments.length ? (sw = !!ww, Kw) : sw
      }, Kw.clamp = function(ww) {
        return arguments.length ? (dw.clamp(ww), Kw) : dw.clamp()
      }, Kw.unknown = function(dw) {
        return arguments.length ? (ww = dw, Kw) : ww
      }, Kw.copy = function() {
        return Vx(dw.domain(), xw).round(sw).clamp(dw.clamp()).unknown(ww)
      }, Ud.f.apply(Kw, arguments), Xd(Kw)
    }

    function Ix(ww, dw) {
      let xw;
      if (void 0 === dw)
        for (const sw of ww) null != sw && (xw < sw || void 0 === xw && sw >= sw) && (xw = sw);
      else {
        let sw = -1;
        for (let Kw of ww) null != (Kw = dw(Kw, ++sw, ww)) && (xw < Kw || void 0 === xw && Kw >= Kw) && (xw = Kw)
      }
      return xw
    }

    function Nx(ww, dw) {
      let xw;
      if (void 0 === dw)
        for (const sw of ww) null != sw && (xw > sw || void 0 === xw && sw >= sw) && (xw = sw);
      else {
        let sw = -1;
        for (let Kw of ww) null != (Kw = dw(Kw, ++sw, ww)) && (xw > Kw || void 0 === xw && Kw >= Kw) && (xw = Kw)
      }
      return xw
    }

    function Px() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bw;
      if (ww === bw) return yx;
      if ("function" !== typeof ww) throw new TypeError("compare is not a function");
      return (dw, xw) => {
        const sw = ww(dw, xw);
        return sw || 0 === sw ? sw : (0 === ww(xw, xw)) - (0 === ww(dw, dw))
      }
    }

    function yx(ww, dw) {
      return (null == ww || !(ww >= ww)) - (null == dw || !(dw >= dw)) || (ww < dw ? -1 : ww > dw ? 1 : 0)
    }

    function Ex(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        Kw = arguments.length > 4 ? arguments[4] : void 0;
      if (dw = Math.floor(dw), xw = Math.floor(Math.max(0, xw)), sw = Math.floor(Math.min(ww.length - 1, sw)), !(xw <= dw && dw <= sw)) return ww;
      for (Kw = void 0 === Kw ? yx : Px(Kw); sw > xw;) {
        if (sw - xw > 600) {
          const ow = sw - xw + 1,
            vw = dw - xw + 1,
            Ow = Math.log(ow),
            Ww = .5 * Math.exp(2 * Ow / 3),
            Sw = .5 * Math.sqrt(Ow * Ww * (ow - Ww) / ow) * (vw - ow / 2 < 0 ? -1 : 1);
          Ex(ww, dw, Math.max(xw, Math.floor(dw - vw * Ww / ow + Sw)), Math.min(sw, Math.floor(dw + (ow - vw) * Ww / ow + Sw)), Kw)
        }
        const ow = ww[dw];
        let vw = xw,
          Ow = sw;
        for (fx(ww, xw, dw), Kw(ww[sw], ow) > 0 && fx(ww, xw, sw); vw < Ow;) {
          for (fx(ww, vw, Ow), ++vw, --Ow; Kw(ww[vw], ow) < 0;) ++vw;
          for (; Kw(ww[Ow], ow) > 0;) --Ow
        }
        0 === Kw(ww[xw], ow) ? fx(ww, xw, Ow) : (++Ow, fx(ww, Ow, sw)), Ow <= dw && (xw = Ow + 1), dw <= Ow && (sw = Ow - 1)
      }
      return ww
    }

    function fx(ww, dw, xw) {
      const sw = ww[dw];
      ww[dw] = ww[xw], ww[xw] = sw
    }

    function Jx(ww, dw, xw) {
      if (ww = Float64Array.from(function*(ww, dw) {
          if (void 0 === dw)
            for (let xw of ww) null != xw && (xw = +xw) >= xw && (yield xw);
          else {
            let xw = -1;
            for (let sw of ww) null != (sw = dw(sw, ++xw, ww)) && (sw = +sw) >= sw && (yield sw)
          }
        }(ww, xw)), (sw = ww.length) && !isNaN(dw = +dw)) {
        if (dw <= 0 || sw < 2) return Nx(ww);
        if (dw >= 1) return Ix(ww);
        var sw, Kw = (sw - 1) * dw,
          ow = Math.floor(Kw),
          vw = Ix(Ex(ww, ow).subarray(0, ow + 1));
        return vw + (Nx(ww.subarray(ow + 1)) - vw) * (Kw - ow)
      }
    }

    function px(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tw;
      if ((sw = ww.length) && !isNaN(dw = +dw)) {
        if (dw <= 0 || sw < 2) return +xw(ww[0], 0, ww);
        if (dw >= 1) return +xw(ww[sw - 1], sw - 1, ww);
        var sw, Kw = (sw - 1) * dw,
          ow = Math.floor(Kw),
          vw = +xw(ww[ow], ow, ww);
        return vw + (+xw(ww[ow + 1], ow + 1, ww) - vw) * (Kw - ow)
      }
    }

    function Tx() {
      var ww, dw = [],
        xw = [],
        sw = [];

      function Kw() {
        var ww = 0,
          Kw = Math.max(1, xw.length);
        for (sw = new Array(Kw - 1); ++ww < Kw;) sw[ww - 1] = px(dw, ww / Kw);
        return ow
      }

      function ow(dw) {
        return null == dw || isNaN(dw = +dw) ? ww : xw[Vw(sw, dw)]
      }
      return ow.invertExtent = function(ww) {
        var Kw = xw.indexOf(ww);
        return Kw < 0 ? [NaN, NaN] : [Kw > 0 ? sw[Kw - 1] : dw[0], Kw < sw.length ? sw[Kw] : dw[dw.length - 1]]
      }, ow.domain = function(ww) {
        if (!arguments.length) return dw.slice();
        dw = [];
        for (let xw of ww) null == xw || isNaN(xw = +xw) || dw.push(xw);
        return dw.sort(bw), Kw()
      }, ow.range = function(ww) {
        return arguments.length ? (xw = Array.from(ww), Kw()) : xw.slice()
      }, ow.unknown = function(dw) {
        return arguments.length ? (ww = dw, ow) : ww
      }, ow.quantiles = function() {
        return sw.slice()
      }, ow.copy = function() {
        return Tx().domain(dw).range(xw).unknown(ww)
      }, Ud.f.apply(ow, arguments)
    }

    function Ux() {
      var ww, dw = 0,
        xw = 1,
        sw = 1,
        Kw = [.5],
        ow = [0, 1];

      function vw(dw) {
        return null != dw && dw <= dw ? ow[Vw(Kw, dw, 0, sw)] : ww
      }

      function Ow() {
        var ww = -1;
        for (Kw = new Array(sw); ++ww < sw;) Kw[ww] = ((ww + 1) * xw - (ww - sw) * dw) / (sw + 1);
        return vw
      }
      return vw.domain = function(ww) {
        return arguments.length ? ([dw, xw] = ww, dw = +dw, xw = +xw, Ow()) : [dw, xw]
      }, vw.range = function(ww) {
        return arguments.length ? (sw = (ow = Array.from(ww)).length - 1, Ow()) : ow.slice()
      }, vw.invertExtent = function(ww) {
        var vw = ow.indexOf(ww);
        return vw < 0 ? [NaN, NaN] : vw < 1 ? [dw, Kw[0]] : vw >= sw ? [Kw[sw - 1], xw] : [Kw[vw - 1], Kw[vw]]
      }, vw.unknown = function(dw) {
        return arguments.length ? (ww = dw, vw) : vw
      }, vw.thresholds = function() {
        return Kw.slice()
      }, vw.copy = function() {
        return Ux().domain([dw, xw]).range(ow).unknown(ww)
      }, Ud.f.apply(Xd(vw), arguments)
    }

    function ix() {
      var ww, dw = [.5],
        xw = [0, 1],
        sw = 1;

      function Kw(Kw) {
        return null != Kw && Kw <= Kw ? xw[Vw(dw, Kw, 0, sw)] : ww
      }
      return Kw.domain = function(ww) {
        return arguments.length ? (dw = Array.from(ww), sw = Math.min(dw.length, xw.length - 1), Kw) : dw.slice()
      }, Kw.range = function(ww) {
        return arguments.length ? (xw = Array.from(ww), sw = Math.min(dw.length, xw.length - 1), Kw) : xw.slice()
      }, Kw.invertExtent = function(ww) {
        var sw = xw.indexOf(ww);
        return [dw[sw - 1], dw[sw]]
      }, Kw.unknown = function(dw) {
        return arguments.length ? (ww = dw, Kw) : ww
      }, Kw.copy = function() {
        return ix().domain(dw).range(xw).unknown(ww)
      }, Ud.f.apply(Kw, arguments)
    }
    const ax = 1e3,
      Ax = 6e4,
      jx = 36e5,
      hx = 864e5,
      qx = 6048e5,
      ux = 2592e6,
      rx = 31536e6,
      lx = new Date,
      kx = new Date;

    function Qx(ww, dw, xw, sw) {
      function Kw(dw) {
        return ww(dw = 0 === arguments.length ? new Date : new Date(+dw)), dw
      }
      return Kw.floor = dw => (ww(dw = new Date(+dw)), dw), Kw.ceil = xw => (ww(xw = new Date(xw - 1)), dw(xw, 1), ww(xw), xw), Kw.round = ww => {
        const dw = Kw(ww),
          xw = Kw.ceil(ww);
        return ww - dw < xw - ww ? dw : xw
      }, Kw.offset = (ww, xw) => (dw(ww = new Date(+ww), null == xw ? 1 : Math.floor(xw)), ww), Kw.range = (xw, sw, ow) => {
        const vw = [];
        if (xw = Kw.ceil(xw), ow = null == ow ? 1 : Math.floor(ow), !(xw < sw) || !(ow > 0)) return vw;
        let Ow;
        do {
          vw.push(Ow = new Date(+xw)), dw(xw, ow), ww(xw)
        } while (Ow < xw && xw < sw);
        return vw
      }, Kw.filter = xw => Qx((dw => {
        if (dw >= dw)
          for (; ww(dw), !xw(dw);) dw.setTime(dw - 1)
      }), ((ww, sw) => {
        if (ww >= ww)
          if (sw < 0)
            for (; ++sw <= 0;)
              for (; dw(ww, -1), !xw(ww););
          else
            for (; --sw >= 0;)
              for (; dw(ww, 1), !xw(ww););
      })), xw && (Kw.count = (dw, sw) => (lx.setTime(+dw), kx.setTime(+sw), ww(lx), ww(kx), Math.floor(xw(lx, kx))), Kw.every = ww => (ww = Math.floor(ww), isFinite(ww) && ww > 0 ? ww > 1 ? Kw.filter(sw ? dw => sw(dw) % ww === 0 : dw => Kw.count(0, dw) % ww === 0) : Kw : null)), Kw
    }
    const Rx = Qx((() => {}), ((ww, dw) => {
      ww.setTime(+ww + dw)
    }), ((ww, dw) => dw - ww));
    Rx.every = ww => (ww = Math.floor(ww), isFinite(ww) && ww > 0 ? ww > 1 ? Qx((dw => {
      dw.setTime(Math.floor(dw / ww) * ww)
    }), ((dw, xw) => {
      dw.setTime(+dw + xw * ww)
    }), ((dw, xw) => (xw - dw) / ww)) : Rx : null);
    Rx.range;
    const zx = Qx((ww => {
        ww.setTime(ww - ww.getMilliseconds())
      }), ((ww, dw) => {
        ww.setTime(+ww + dw * ax)
      }), ((ww, dw) => (dw - ww) / ax), (ww => ww.getUTCSeconds())),
      ex = (zx.range, Qx((ww => {
        ww.setTime(ww - ww.getMilliseconds() - ww.getSeconds() * ax)
      }), ((ww, dw) => {
        ww.setTime(+ww + dw * Ax)
      }), ((ww, dw) => (dw - ww) / Ax), (ww => ww.getMinutes()))),
      Gx = (ex.range, Qx((ww => {
        ww.setUTCSeconds(0, 0)
      }), ((ww, dw) => {
        ww.setTime(+ww + dw * Ax)
      }), ((ww, dw) => (dw - ww) / Ax), (ww => ww.getUTCMinutes()))),
      Fx = (Gx.range, Qx((ww => {
        ww.setTime(ww - ww.getMilliseconds() - ww.getSeconds() * ax - ww.getMinutes() * Ax)
      }), ((ww, dw) => {
        ww.setTime(+ww + dw * jx)
      }), ((ww, dw) => (dw - ww) / jx), (ww => ww.getHours()))),
      Zx = (Fx.range, Qx((ww => {
        ww.setUTCMinutes(0, 0, 0)
      }), ((ww, dw) => {
        ww.setTime(+ww + dw * jx)
      }), ((ww, dw) => (dw - ww) / jx), (ww => ww.getUTCHours()))),
      Xx = (Zx.range, Qx((ww => ww.setHours(0, 0, 0, 0)), ((ww, dw) => ww.setDate(ww.getDate() + dw)), ((ww, dw) => (dw - ww - (dw.getTimezoneOffset() - ww.getTimezoneOffset()) * Ax) / hx), (ww => ww.getDate() - 1))),
      Bx = (Xx.range, Qx((ww => {
        ww.setUTCHours(0, 0, 0, 0)
      }), ((ww, dw) => {
        ww.setUTCDate(ww.getUTCDate() + dw)
      }), ((ww, dw) => (dw - ww) / hx), (ww => ww.getUTCDate() - 1))),
      Lx = (Bx.range, Qx((ww => {
        ww.setUTCHours(0, 0, 0, 0)
      }), ((ww, dw) => {
        ww.setUTCDate(ww.getUTCDate() + dw)
      }), ((ww, dw) => (dw - ww) / hx), (ww => Math.floor(ww / hx))));
    Lx.range;

    function gx(ww) {
      return Qx((dw => {
        dw.setDate(dw.getDate() - (dw.getDay() + 7 - ww) % 7), dw.setHours(0, 0, 0, 0)
      }), ((ww, dw) => {
        ww.setDate(ww.getDate() + 7 * dw)
      }), ((ww, dw) => (dw - ww - (dw.getTimezoneOffset() - ww.getTimezoneOffset()) * Ax) / qx))
    }
    const ws = gx(0),
      ds = gx(1),
      xs = gx(2),
      ss = gx(3),
      Ks = gx(4),
      os = gx(5),
      vs = gx(6);
    ws.range, ds.range, xs.range, ss.range, Ks.range, os.range, vs.range;

    function Os(ww) {
      return Qx((dw => {
        dw.setUTCDate(dw.getUTCDate() - (dw.getUTCDay() + 7 - ww) % 7), dw.setUTCHours(0, 0, 0, 0)
      }), ((ww, dw) => {
        ww.setUTCDate(ww.getUTCDate() + 7 * dw)
      }), ((ww, dw) => (dw - ww) / qx))
    }
    const Ws = Os(0),
      Ss = Os(1),
      Cs = Os(2),
      Hs = Os(3),
      bs = Os(4),
      ms = Os(5),
      Ds = Os(6),
      Ys = (Ws.range, Ss.range, Cs.range, Hs.range, bs.range, ms.range, Ds.range, Qx((ww => {
        ww.setDate(1), ww.setHours(0, 0, 0, 0)
      }), ((ww, dw) => {
        ww.setMonth(ww.getMonth() + dw)
      }), ((ww, dw) => dw.getMonth() - ww.getMonth() + 12 * (dw.getFullYear() - ww.getFullYear())), (ww => ww.getMonth()))),
      ts = (Ys.range, Qx((ww => {
        ww.setUTCDate(1), ww.setUTCHours(0, 0, 0, 0)
      }), ((ww, dw) => {
        ww.setUTCMonth(ww.getUTCMonth() + dw)
      }), ((ww, dw) => dw.getUTCMonth() - ww.getUTCMonth() + 12 * (dw.getUTCFullYear() - ww.getUTCFullYear())), (ww => ww.getUTCMonth()))),
      cs = (ts.range, Qx((ww => {
        ww.setMonth(0, 1), ww.setHours(0, 0, 0, 0)
      }), ((ww, dw) => {
        ww.setFullYear(ww.getFullYear() + dw)
      }), ((ww, dw) => dw.getFullYear() - ww.getFullYear()), (ww => ww.getFullYear())));
    cs.every = ww => isFinite(ww = Math.floor(ww)) && ww > 0 ? Qx((dw => {
      dw.setFullYear(Math.floor(dw.getFullYear() / ww) * ww), dw.setMonth(0, 1), dw.setHours(0, 0, 0, 0)
    }), ((dw, xw) => {
      dw.setFullYear(dw.getFullYear() + xw * ww)
    })) : null;
    cs.range;
    const Ms = Qx((ww => {
      ww.setUTCMonth(0, 1), ww.setUTCHours(0, 0, 0, 0)
    }), ((ww, dw) => {
      ww.setUTCFullYear(ww.getUTCFullYear() + dw)
    }), ((ww, dw) => dw.getUTCFullYear() - ww.getUTCFullYear()), (ww => ww.getUTCFullYear()));
    Ms.every = ww => isFinite(ww = Math.floor(ww)) && ww > 0 ? Qx((dw => {
      dw.setUTCFullYear(Math.floor(dw.getUTCFullYear() / ww) * ww), dw.setUTCMonth(0, 1), dw.setUTCHours(0, 0, 0, 0)
    }), ((dw, xw) => {
      dw.setUTCFullYear(dw.getUTCFullYear() + xw * ww)
    })) : null;
    Ms.range;

    function ns(ww, dw, xw, sw, Kw, ow) {
      const vw = [
        [zx, 1, ax],
        [zx, 5, 5e3],
        [zx, 15, 15e3],
        [zx, 30, 3e4],
        [ow, 1, Ax],
        [ow, 5, 3e5],
        [ow, 15, 9e5],
        [ow, 30, 18e5],
        [Kw, 1, jx],
        [Kw, 3, 108e5],
        [Kw, 6, 216e5],
        [Kw, 12, 432e5],
        [sw, 1, hx],
        [sw, 2, 1728e5],
        [xw, 1, qx],
        [dw, 1, ux],
        [dw, 3, 7776e6],
        [ww, 1, rx]
      ];

      function Ow(dw, xw, sw) {
        const Kw = Math.abs(xw - dw) / sw,
          ow = Dw((ww => {
            let [, , dw] = ww;
            return dw
          })).right(vw, Kw);
        if (ow === vw.length) return ww.every(Hw(dw / rx, xw / rx, sw));
        if (0 === ow) return Rx.every(Math.max(Hw(dw, xw, sw), 1));
        const [Ow, Ww] = vw[Kw / vw[ow - 1][2] < vw[ow][2] / Kw ? ow - 1 : ow];
        return Ow.every(Ww)
      }
      return [function(ww, dw, xw) {
        const sw = dw < ww;
        sw && ([ww, dw] = [dw, ww]);
        const Kw = xw && "function" === typeof xw.range ? xw : Ow(ww, dw, xw),
          ow = Kw ? Kw.range(ww, +dw + 1) : [];
        return sw ? ow.reverse() : ow
      }, Ow]
    }
    const [Vs, Is] = ns(Ms, ts, Ws, Lx, Zx, Gx), [Ns, Ps] = ns(cs, Ys, ws, Xx, Fx, ex);

    function ys(ww) {
      if (0 <= ww.y && ww.y < 100) {
        var dw = new Date(-1, ww.m, ww.d, ww.H, ww.M, ww.S, ww.L);
        return dw.setFullYear(ww.y), dw
      }
      return new Date(ww.y, ww.m, ww.d, ww.H, ww.M, ww.S, ww.L)
    }

    function Es(ww) {
      if (0 <= ww.y && ww.y < 100) {
        var dw = new Date(Date.UTC(-1, ww.m, ww.d, ww.H, ww.M, ww.S, ww.L));
        return dw.setUTCFullYear(ww.y), dw
      }
      return new Date(Date.UTC(ww.y, ww.m, ww.d, ww.H, ww.M, ww.S, ww.L))
    }

    function fs(ww, dw, xw) {
      return {
        y: ww,
        m: dw,
        d: xw,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var ps, Ts, Us, as = {
        "-": "",
        _: " ",
        0: "0"
      },
      As = /^\s*\d+/,
      hs = /^%/,
      qs = /[\\^$*+?|[\]().{}]/g;

    function us(ww, dw, xw) {
      var sw = ww < 0 ? "-" : "",
        Kw = (sw ? -ww : ww) + "",
        ow = Kw.length;
      return sw + (ow < xw ? new Array(xw - ow + 1).join(dw) + Kw : Kw)
    }

    function rs(ww) {
      return ww.replace(qs, "\\$&")
    }

    function ls(ww) {
      return new RegExp("^(?:" + ww.map(rs).join("|") + ")", "i")
    }

    function ks(ww) {
      return new Map(ww.map(((ww, dw) => [ww.toLowerCase(), dw])))
    }

    function Qs(ww, dw, xw) {
      var sw = As.exec(dw.slice(xw, xw + 1));
      return sw ? (ww.w = +sw[0], xw + sw[0].length) : -1
    }

    function Rs(ww, dw, xw) {
      var sw = As.exec(dw.slice(xw, xw + 1));
      return sw ? (ww.u = +sw[0], xw + sw[0].length) : -1
    }

    function zs(ww, dw, xw) {
      var sw = As.exec(dw.slice(xw, xw + 2));
      return sw ? (ww.U = +sw[0], xw + sw[0].length) : -1
    }

    function es(ww, dw, xw) {
      var sw = As.exec(dw.slice(xw, xw + 2));
      return sw ? (ww.V = +sw[0], xw + sw[0].length) : -1
    }

    function Gs(ww, dw, xw) {
      var sw = As.exec(dw.slice(xw, xw + 2));
      return sw ? (ww.W = +sw[0], xw + sw[0].length) : -1
    }

    function Fs(ww, dw, xw) {
      var sw = As.exec(dw.slice(xw, xw + 4));
      return sw ? (ww.y = +sw[0], xw + sw[0].length) : -1
    }

    function Zs(ww, dw, xw) {
      var sw = As.exec(dw.slice(xw, xw + 2));
      return sw ? (ww.y = +sw[0] + (+sw[0] > 68 ? 1900 : 2e3), xw + sw[0].length) : -1
    }

    function Xs(ww, dw, xw) {
      var sw = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(dw.slice(xw, xw + 6));
      return sw ? (ww.Z = sw[1] ? 0 : -(sw[2] + (sw[3] || "00")), xw + sw[0].length) : -1
    }

    function Bs(ww, dw, xw) {
      var sw = As.exec(dw.slice(xw, xw + 1));
      return sw ? (ww.q = 3 * sw[0] - 3, xw + sw[0].length) : -1
    }

    function Ls(ww, dw, xw) {
      var sw = As.exec(dw.slice(xw, xw + 2));
      return sw ? (ww.m = sw[0] - 1, xw + sw[0].length) : -1
    }

    function gs(ww, dw, xw) {
      var sw = As.exec(dw.slice(xw, xw + 2));
      return sw ? (ww.d = +sw[0], xw + sw[0].length) : -1
    }

    function wK(ww, dw, xw) {
      var sw = As.exec(dw.slice(xw, xw + 3));
      return sw ? (ww.m = 0, ww.d = +sw[0], xw + sw[0].length) : -1
    }

    function dK(ww, dw, xw) {
      var sw = As.exec(dw.slice(xw, xw + 2));
      return sw ? (ww.H = +sw[0], xw + sw[0].length) : -1
    }

    function xK(ww, dw, xw) {
      var sw = As.exec(dw.slice(xw, xw + 2));
      return sw ? (ww.M = +sw[0], xw + sw[0].length) : -1
    }

    function sK(ww, dw, xw) {
      var sw = As.exec(dw.slice(xw, xw + 2));
      return sw ? (ww.S = +sw[0], xw + sw[0].length) : -1
    }

    function KK(ww, dw, xw) {
      var sw = As.exec(dw.slice(xw, xw + 3));
      return sw ? (ww.L = +sw[0], xw + sw[0].length) : -1
    }

    function oK(ww, dw, xw) {
      var sw = As.exec(dw.slice(xw, xw + 6));
      return sw ? (ww.L = Math.floor(sw[0] / 1e3), xw + sw[0].length) : -1
    }

    function vK(ww, dw, xw) {
      var sw = hs.exec(dw.slice(xw, xw + 1));
      return sw ? xw + sw[0].length : -1
    }

    function OK(ww, dw, xw) {
      var sw = As.exec(dw.slice(xw));
      return sw ? (ww.Q = +sw[0], xw + sw[0].length) : -1
    }

    function WK(ww, dw, xw) {
      var sw = As.exec(dw.slice(xw));
      return sw ? (ww.s = +sw[0], xw + sw[0].length) : -1
    }

    function SK(ww, dw) {
      return us(ww.getDate(), dw, 2)
    }

    function CK(ww, dw) {
      return us(ww.getHours(), dw, 2)
    }

    function HK(ww, dw) {
      return us(ww.getHours() % 12 || 12, dw, 2)
    }

    function bK(ww, dw) {
      return us(1 + Xx.count(cs(ww), ww), dw, 3)
    }

    function mK(ww, dw) {
      return us(ww.getMilliseconds(), dw, 3)
    }

    function DK(ww, dw) {
      return mK(ww, dw) + "000"
    }

    function YK(ww, dw) {
      return us(ww.getMonth() + 1, dw, 2)
    }

    function tK(ww, dw) {
      return us(ww.getMinutes(), dw, 2)
    }

    function cK(ww, dw) {
      return us(ww.getSeconds(), dw, 2)
    }

    function MK(ww) {
      var dw = ww.getDay();
      return 0 === dw ? 7 : dw
    }

    function nK(ww, dw) {
      return us(ws.count(cs(ww) - 1, ww), dw, 2)
    }

    function VK(ww) {
      var dw = ww.getDay();
      return dw >= 4 || 0 === dw ? Ks(ww) : Ks.ceil(ww)
    }

    function IK(ww, dw) {
      return ww = VK(ww), us(Ks.count(cs(ww), ww) + (4 === cs(ww).getDay()), dw, 2)
    }

    function NK(ww) {
      return ww.getDay()
    }

    function PK(ww, dw) {
      return us(ds.count(cs(ww) - 1, ww), dw, 2)
    }

    function yK(ww, dw) {
      return us(ww.getFullYear() % 100, dw, 2)
    }

    function EK(ww, dw) {
      return us((ww = VK(ww)).getFullYear() % 100, dw, 2)
    }

    function fK(ww, dw) {
      return us(ww.getFullYear() % 1e4, dw, 4)
    }

    function JK(ww, dw) {
      var xw = ww.getDay();
      return us((ww = xw >= 4 || 0 === xw ? Ks(ww) : Ks.ceil(ww)).getFullYear() % 1e4, dw, 4)
    }

    function pK(ww) {
      var dw = ww.getTimezoneOffset();
      return (dw > 0 ? "-" : (dw *= -1, "+")) + us(dw / 60 | 0, "0", 2) + us(dw % 60, "0", 2)
    }

    function TK(ww, dw) {
      return us(ww.getUTCDate(), dw, 2)
    }

    function UK(ww, dw) {
      return us(ww.getUTCHours(), dw, 2)
    }

    function iK(ww, dw) {
      return us(ww.getUTCHours() % 12 || 12, dw, 2)
    }

    function aK(ww, dw) {
      return us(1 + Bx.count(Ms(ww), ww), dw, 3)
    }

    function AK(ww, dw) {
      return us(ww.getUTCMilliseconds(), dw, 3)
    }

    function jK(ww, dw) {
      return AK(ww, dw) + "000"
    }

    function hK(ww, dw) {
      return us(ww.getUTCMonth() + 1, dw, 2)
    }

    function qK(ww, dw) {
      return us(ww.getUTCMinutes(), dw, 2)
    }

    function uK(ww, dw) {
      return us(ww.getUTCSeconds(), dw, 2)
    }

    function rK(ww) {
      var dw = ww.getUTCDay();
      return 0 === dw ? 7 : dw
    }

    function lK(ww, dw) {
      return us(Ws.count(Ms(ww) - 1, ww), dw, 2)
    }

    function kK(ww) {
      var dw = ww.getUTCDay();
      return dw >= 4 || 0 === dw ? bs(ww) : bs.ceil(ww)
    }

    function QK(ww, dw) {
      return ww = kK(ww), us(bs.count(Ms(ww), ww) + (4 === Ms(ww).getUTCDay()), dw, 2)
    }

    function RK(ww) {
      return ww.getUTCDay()
    }

    function zK(ww, dw) {
      return us(Ss.count(Ms(ww) - 1, ww), dw, 2)
    }

    function eK(ww, dw) {
      return us(ww.getUTCFullYear() % 100, dw, 2)
    }

    function GK(ww, dw) {
      return us((ww = kK(ww)).getUTCFullYear() % 100, dw, 2)
    }

    function FK(ww, dw) {
      return us(ww.getUTCFullYear() % 1e4, dw, 4)
    }

    function ZK(ww, dw) {
      var xw = ww.getUTCDay();
      return us((ww = xw >= 4 || 0 === xw ? bs(ww) : bs.ceil(ww)).getUTCFullYear() % 1e4, dw, 4)
    }

    function XK() {
      return "+0000"
    }

    function BK() {
      return "%"
    }

    function LK(ww) {
      return +ww
    }

    function gK(ww) {
      return Math.floor(+ww / 1e3)
    }

    function wo(ww) {
      return new Date(ww)
    }

    function xo(ww) {
      return ww instanceof Date ? +ww : +new Date(+ww)
    }

    function so(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw) {
      var Cw = pd(),
        Hw = Cw.invert,
        bw = Cw.domain,
        mw = Sw(".%L"),
        Dw = Sw(":%S"),
        Yw = Sw("%I:%M"),
        tw = Sw("%I %p"),
        Mw = Sw("%a %d"),
        nw = Sw("%b %d"),
        Vw = Sw("%B"),
        Iw = Sw("%Y");

      function Nw(ww) {
        return (Ww(ww) < ww ? mw : Ow(ww) < ww ? Dw : vw(ww) < ww ? Yw : ow(ww) < ww ? tw : sw(ww) < ww ? Kw(ww) < ww ? Mw : nw : xw(ww) < ww ? Vw : Iw)(ww)
      }
      return Cw.invert = function(ww) {
        return new Date(Hw(ww))
      }, Cw.domain = function(ww) {
        return arguments.length ? bw(Array.from(ww, xo)) : bw().map(wo)
      }, Cw.ticks = function(dw) {
        var xw = bw();
        return ww(xw[0], xw[xw.length - 1], null == dw ? 10 : dw)
      }, Cw.tickFormat = function(ww, dw) {
        return null == dw ? Nw : Sw(dw)
      }, Cw.nice = function(ww) {
        var xw = bw();
        return ww && "function" === typeof ww.range || (ww = dw(xw[0], xw[xw.length - 1], null == ww ? 10 : ww)), ww ? bw(gd(xw, ww)) : Cw
      }, Cw.copy = function() {
        return fd(Cw, so(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw))
      }, Cw
    }

    function Ko() {
      return Ud.f.apply(so(Ns, Ps, cs, Ys, ws, Xx, Fx, ex, zx, Ts).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function oo() {
      return Ud.f.apply(so(Vs, Is, Ms, ts, Ws, Bx, Zx, Gx, zx, Us).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function vo() {
      var ww, dw, xw, sw, Kw, ow = 0,
        vw = 1,
        Ow = Nd,
        Ww = !1;

      function Sw(dw) {
        return null == dw || isNaN(dw = +dw) ? Kw : Ow(0 === xw ? .5 : (dw = (sw(dw) - ww) * xw, Ww ? Math.max(0, Math.min(1, dw)) : dw))
      }

      function Cw(ww) {
        return function(dw) {
          var xw, sw;
          return arguments.length ? ([xw, sw] = dw, Ow = ww(xw, sw), Sw) : [Ow(0), Ow(1)]
        }
      }
      return Sw.domain = function(Kw) {
          return arguments.length ? ([ow, vw] = Kw, ww = sw(ow = +ow), dw = sw(vw = +vw), xw = ww === dw ? 0 : 1 / (dw - ww), Sw) : [ow, vw]
        }, Sw.clamp = function(ww) {
          return arguments.length ? (Ww = !!ww, Sw) : Ww
        }, Sw.interpolator = function(ww) {
          return arguments.length ? (Ow = ww, Sw) : Ow
        }, Sw.range = Cw(Md), Sw.rangeRound = Cw(nd), Sw.unknown = function(ww) {
          return arguments.length ? (Kw = ww, Sw) : Kw
        },
        function(Kw) {
          return sw = Kw, ww = Kw(ow), dw = Kw(vw), xw = ww === dw ? 0 : 1 / (dw - ww), Sw
        }
    }

    function Oo(ww, dw) {
      return dw.domain(ww.domain()).interpolator(ww.interpolator()).clamp(ww.clamp()).unknown(ww.unknown())
    }

    function Wo() {
      var ww = Xd(vo()(Nd));
      return ww.copy = function() {
        return Oo(ww, Wo())
      }, Ud.e.apply(ww, arguments)
    }

    function So() {
      var ww = vx(vo()).domain([1, 10]);
      return ww.copy = function() {
        return Oo(ww, So()).base(ww.base())
      }, Ud.e.apply(ww, arguments)
    }

    function Co() {
      var ww = Cx(vo());
      return ww.copy = function() {
        return Oo(ww, Co()).constant(ww.constant())
      }, Ud.e.apply(ww, arguments)
    }

    function Ho() {
      var ww = tx(vo());
      return ww.copy = function() {
        return Oo(ww, Ho()).exponent(ww.exponent())
      }, Ud.e.apply(ww, arguments)
    }

    function bo() {
      return Ho.apply(null, arguments).exponent(.5)
    }

    function mo() {
      var ww = [],
        dw = Nd;

      function xw(xw) {
        if (null != xw && !isNaN(xw = +xw)) return dw((Vw(ww, xw, 1) - 1) / (ww.length - 1))
      }
      return xw.domain = function(dw) {
        if (!arguments.length) return ww.slice();
        ww = [];
        for (let xw of dw) null == xw || isNaN(xw = +xw) || ww.push(xw);
        return ww.sort(bw), xw
      }, xw.interpolator = function(ww) {
        return arguments.length ? (dw = ww, xw) : dw
      }, xw.range = function() {
        return ww.map(((xw, sw) => dw(sw / (ww.length - 1))))
      }, xw.quantiles = function(dw) {
        return Array.from({
          length: dw + 1
        }, ((xw, sw) => Jx(ww, sw / dw)))
      }, xw.copy = function() {
        return mo(dw).domain(ww)
      }, Ud.e.apply(xw, arguments)
    }

    function Do() {
      var ww, dw, xw, sw, Kw, ow, vw, Ow = 0,
        Ww = .5,
        Sw = 1,
        Cw = 1,
        Hw = Nd,
        bw = !1;

      function mw(ww) {
        return isNaN(ww = +ww) ? vw : (ww = .5 + ((ww = +ow(ww)) - dw) * (Cw * ww < Cw * dw ? sw : Kw), Hw(bw ? Math.max(0, Math.min(1, ww)) : ww))
      }

      function Dw(ww) {
        return function(dw) {
          var xw, sw, Kw;
          return arguments.length ? ([xw, sw, Kw] = dw, Hw = function(ww, dw) {
            void 0 === dw && (dw = ww, ww = Md);
            for (var xw = 0, sw = dw.length - 1, Kw = dw[0], ow = new Array(sw < 0 ? 0 : sw); xw < sw;) ow[xw] = ww(Kw, Kw = dw[++xw]);
            return function(ww) {
              var dw = Math.max(0, Math.min(sw - 1, Math.floor(ww *= sw)));
              return ow[dw](ww - dw)
            }
          }(ww, [xw, sw, Kw]), mw) : [Hw(0), Hw(.5), Hw(1)]
        }
      }
      return mw.domain = function(vw) {
          return arguments.length ? ([Ow, Ww, Sw] = vw, ww = ow(Ow = +Ow), dw = ow(Ww = +Ww), xw = ow(Sw = +Sw), sw = ww === dw ? 0 : .5 / (dw - ww), Kw = dw === xw ? 0 : .5 / (xw - dw), Cw = dw < ww ? -1 : 1, mw) : [Ow, Ww, Sw]
        }, mw.clamp = function(ww) {
          return arguments.length ? (bw = !!ww, mw) : bw
        }, mw.interpolator = function(ww) {
          return arguments.length ? (Hw = ww, mw) : Hw
        }, mw.range = Dw(Md), mw.rangeRound = Dw(nd), mw.unknown = function(ww) {
          return arguments.length ? (vw = ww, mw) : vw
        },
        function(vw) {
          return ow = vw, ww = vw(Ow), dw = vw(Ww), xw = vw(Sw), sw = ww === dw ? 0 : .5 / (dw - ww), Kw = dw === xw ? 0 : .5 / (xw - dw), Cw = dw < ww ? -1 : 1, mw
        }
    }

    function Yo() {
      var ww = Xd(Do()(Nd));
      return ww.copy = function() {
        return Oo(ww, Yo())
      }, Ud.e.apply(ww, arguments)
    }

    function to() {
      var ww = vx(Do()).domain([.1, 1, 10]);
      return ww.copy = function() {
        return Oo(ww, to()).base(ww.base())
      }, Ud.e.apply(ww, arguments)
    }

    function co() {
      var ww = Cx(Do());
      return ww.copy = function() {
        return Oo(ww, co()).constant(ww.constant())
      }, Ud.e.apply(ww, arguments)
    }

    function Mo() {
      var ww = tx(Do());
      return ww.copy = function() {
        return Oo(ww, Mo()).exponent(ww.exponent())
      }, Ud.e.apply(ww, arguments)
    }

    function no() {
      return Mo.apply(null, arguments).exponent(.5)
    }

    function Vo(ww, dw) {
      if ((Kw = ww.length) > 1)
        for (var xw, sw, Kw, ow = 1, vw = ww[dw[0]], Ow = vw.length; ow < Kw; ++ow)
          for (sw = vw, vw = ww[dw[ow]], xw = 0; xw < Ow; ++xw) vw[xw][1] += vw[xw][0] = isNaN(sw[xw][1]) ? sw[xw][0] : sw[xw][1]
    }! function(ww) {
      ps = function(ww) {
        var dw = ww.dateTime,
          xw = ww.date,
          sw = ww.time,
          Kw = ww.periods,
          ow = ww.days,
          vw = ww.shortDays,
          Ow = ww.months,
          Ww = ww.shortMonths,
          Sw = ls(Kw),
          Cw = ks(Kw),
          Hw = ls(ow),
          bw = ks(ow),
          mw = ls(vw),
          Dw = ks(vw),
          Yw = ls(Ow),
          tw = ks(Ow),
          Mw = ls(Ww),
          nw = ks(Ww),
          Vw = {
            a: function(ww) {
              return vw[ww.getDay()]
            },
            A: function(ww) {
              return ow[ww.getDay()]
            },
            b: function(ww) {
              return Ww[ww.getMonth()]
            },
            B: function(ww) {
              return Ow[ww.getMonth()]
            },
            c: null,
            d: SK,
            e: SK,
            f: DK,
            g: EK,
            G: JK,
            H: CK,
            I: HK,
            j: bK,
            L: mK,
            m: YK,
            M: tK,
            p: function(ww) {
              return Kw[+(ww.getHours() >= 12)]
            },
            q: function(ww) {
              return 1 + ~~(ww.getMonth() / 3)
            },
            Q: LK,
            s: gK,
            S: cK,
            u: MK,
            U: nK,
            V: IK,
            w: NK,
            W: PK,
            x: null,
            X: null,
            y: yK,
            Y: fK,
            Z: pK,
            "%": BK
          },
          Iw = {
            a: function(ww) {
              return vw[ww.getUTCDay()]
            },
            A: function(ww) {
              return ow[ww.getUTCDay()]
            },
            b: function(ww) {
              return Ww[ww.getUTCMonth()]
            },
            B: function(ww) {
              return Ow[ww.getUTCMonth()]
            },
            c: null,
            d: TK,
            e: TK,
            f: jK,
            g: GK,
            G: ZK,
            H: UK,
            I: iK,
            j: aK,
            L: AK,
            m: hK,
            M: qK,
            p: function(ww) {
              return Kw[+(ww.getUTCHours() >= 12)]
            },
            q: function(ww) {
              return 1 + ~~(ww.getUTCMonth() / 3)
            },
            Q: LK,
            s: gK,
            S: uK,
            u: rK,
            U: lK,
            V: QK,
            w: RK,
            W: zK,
            x: null,
            X: null,
            y: eK,
            Y: FK,
            Z: XK,
            "%": BK
          },
          Nw = {
            a: function(ww, dw, xw) {
              var sw = mw.exec(dw.slice(xw));
              return sw ? (ww.w = Dw.get(sw[0].toLowerCase()), xw + sw[0].length) : -1
            },
            A: function(ww, dw, xw) {
              var sw = Hw.exec(dw.slice(xw));
              return sw ? (ww.w = bw.get(sw[0].toLowerCase()), xw + sw[0].length) : -1
            },
            b: function(ww, dw, xw) {
              var sw = Mw.exec(dw.slice(xw));
              return sw ? (ww.m = nw.get(sw[0].toLowerCase()), xw + sw[0].length) : -1
            },
            B: function(ww, dw, xw) {
              var sw = Yw.exec(dw.slice(xw));
              return sw ? (ww.m = tw.get(sw[0].toLowerCase()), xw + sw[0].length) : -1
            },
            c: function(ww, xw, sw) {
              return Ew(ww, dw, xw, sw)
            },
            d: gs,
            e: gs,
            f: oK,
            g: Zs,
            G: Fs,
            H: dK,
            I: dK,
            j: wK,
            L: KK,
            m: Ls,
            M: xK,
            p: function(ww, dw, xw) {
              var sw = Sw.exec(dw.slice(xw));
              return sw ? (ww.p = Cw.get(sw[0].toLowerCase()), xw + sw[0].length) : -1
            },
            q: Bs,
            Q: OK,
            s: WK,
            S: sK,
            u: Rs,
            U: zs,
            V: es,
            w: Qs,
            W: Gs,
            x: function(ww, dw, sw) {
              return Ew(ww, xw, dw, sw)
            },
            X: function(ww, dw, xw) {
              return Ew(ww, sw, dw, xw)
            },
            y: Zs,
            Y: Fs,
            Z: Xs,
            "%": vK
          };

        function Pw(ww, dw) {
          return function(xw) {
            var sw, Kw, ow, vw = [],
              Ow = -1,
              Ww = 0,
              Sw = ww.length;
            for (xw instanceof Date || (xw = new Date(+xw)); ++Ow < Sw;) 37 === ww.charCodeAt(Ow) && (vw.push(ww.slice(Ww, Ow)), null != (Kw = as[sw = ww.charAt(++Ow)]) ? sw = ww.charAt(++Ow) : Kw = "e" === sw ? " " : "0", (ow = dw[sw]) && (sw = ow(xw, Kw)), vw.push(sw), Ww = Ow + 1);
            return vw.push(ww.slice(Ww, Ow)), vw.join("")
          }
        }

        function yw(ww, dw) {
          return function(xw) {
            var sw, Kw, ow = fs(1900, void 0, 1);
            if (Ew(ow, ww, xw += "", 0) != xw.length) return null;
            if ("Q" in ow) return new Date(ow.Q);
            if ("s" in ow) return new Date(1e3 * ow.s + ("L" in ow ? ow.L : 0));
            if (dw && !("Z" in ow) && (ow.Z = 0), "p" in ow && (ow.H = ow.H % 12 + 12 * ow.p), void 0 === ow.m && (ow.m = "q" in ow ? ow.q : 0), "V" in ow) {
              if (ow.V < 1 || ow.V > 53) return null;
              "w" in ow || (ow.w = 1), "Z" in ow ? (Kw = (sw = Es(fs(ow.y, 0, 1))).getUTCDay(), sw = Kw > 4 || 0 === Kw ? Ss.ceil(sw) : Ss(sw), sw = Bx.offset(sw, 7 * (ow.V - 1)), ow.y = sw.getUTCFullYear(), ow.m = sw.getUTCMonth(), ow.d = sw.getUTCDate() + (ow.w + 6) % 7) : (Kw = (sw = ys(fs(ow.y, 0, 1))).getDay(), sw = Kw > 4 || 0 === Kw ? ds.ceil(sw) : ds(sw), sw = Xx.offset(sw, 7 * (ow.V - 1)), ow.y = sw.getFullYear(), ow.m = sw.getMonth(), ow.d = sw.getDate() + (ow.w + 6) % 7)
            } else("W" in ow || "U" in ow) && ("w" in ow || (ow.w = "u" in ow ? ow.u % 7 : "W" in ow ? 1 : 0), Kw = "Z" in ow ? Es(fs(ow.y, 0, 1)).getUTCDay() : ys(fs(ow.y, 0, 1)).getDay(), ow.m = 0, ow.d = "W" in ow ? (ow.w + 6) % 7 + 7 * ow.W - (Kw + 5) % 7 : ow.w + 7 * ow.U - (Kw + 6) % 7);
            return "Z" in ow ? (ow.H += ow.Z / 100 | 0, ow.M += ow.Z % 100, Es(ow)) : ys(ow)
          }
        }

        function Ew(ww, dw, xw, sw) {
          for (var Kw, ow, vw = 0, Ow = dw.length, Ww = xw.length; vw < Ow;) {
            if (sw >= Ww) return -1;
            if (37 === (Kw = dw.charCodeAt(vw++))) {
              if (Kw = dw.charAt(vw++), !(ow = Nw[Kw in as ? dw.charAt(vw++) : Kw]) || (sw = ow(ww, xw, sw)) < 0) return -1
            } else if (Kw != xw.charCodeAt(sw++)) return -1
          }
          return sw
        }
        return Vw.x = Pw(xw, Vw), Vw.X = Pw(sw, Vw), Vw.c = Pw(dw, Vw), Iw.x = Pw(xw, Iw), Iw.X = Pw(sw, Iw), Iw.c = Pw(dw, Iw), {
          format: function(ww) {
            var dw = Pw(ww += "", Vw);
            return dw.toString = function() {
              return ww
            }, dw
          },
          parse: function(ww) {
            var dw = yw(ww += "", !1);
            return dw.toString = function() {
              return ww
            }, dw
          },
          utcFormat: function(ww) {
            var dw = Pw(ww += "", Iw);
            return dw.toString = function() {
              return ww
            }, dw
          },
          utcParse: function(ww) {
            var dw = yw(ww += "", !0);
            return dw.toString = function() {
              return ww
            }, dw
          }
        }
      }(ww), Ts = ps.format, ps.parse, Us = ps.utcFormat, ps.utcParse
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
    var Io = xw(9915),
      No = xw(9795);

    function Po(ww) {
      for (var dw = ww.length, xw = new Array(dw); --dw >= 0;) xw[dw] = dw;
      return xw
    }

    function yo(ww, dw) {
      return ww[dw]
    }

    function Eo(ww) {
      const dw = [];
      return dw.key = ww, dw
    }
    var fo = xw(9850),
      Jo = xw.n(fo),
      po = xw(9869),
      To = xw.n(po),
      Uo = xw(9135),
      io = xw.n(Uo),
      ao = xw(8979),
      Ao = xw.n(ao),
      jo = xw(8888),
      ho = xw.n(jo),
      qo = xw(8917),
      uo = xw.n(qo),
      ro = xw(9881),
      ko = xw.n(ro),
      Qo = xw(8904),
      Ro = xw.n(Qo),
      zo = xw(9760),
      eo = xw.n(zo),
      Go = xw(9892),
      Fo = xw.n(Go),
      Zo = xw(9241),
      Xo = xw.n(Zo),
      Bo = xw(9899),
      Lo = xw.n(Bo);

    function go(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return wv(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(ww)) return Array.from(ww)
      }(ww) || function(ww, dw) {
        if (!ww) return;
        if ("string" === typeof ww) return wv(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === xw && ww.constructor && (xw = ww.constructor.name);
        if ("Map" === xw || "Set" === xw) return Array.from(ww);
        if ("Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw)) return wv(ww, dw)
      }(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function wv(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }
    var dv = function(ww) {
        return ww
      },
      xv = {
        "@@functional/placeholder": !0
      },
      sv = function(ww) {
        return ww === xv
      },
      Kv = function(ww) {
        return function dw() {
          return 0 === arguments.length || 1 === arguments.length && sv(arguments.length <= 0 ? void 0 : arguments[0]) ? dw : ww.apply(void 0, arguments)
        }
      },
      ov = function ww(dw, xw) {
        return 1 === dw ? xw : Kv((function() {
          for (var sw = arguments.length, Kw = new Array(sw), ow = 0; ow < sw; ow++) Kw[ow] = arguments[ow];
          var vw = Kw.filter((function(ww) {
            return ww !== xv
          })).length;
          return vw >= dw ? xw.apply(void 0, Kw) : ww(dw - vw, Kv((function() {
            for (var ww = arguments.length, dw = new Array(ww), sw = 0; sw < ww; sw++) dw[sw] = arguments[sw];
            var ow = Kw.map((function(ww) {
              return sv(ww) ? dw.shift() : ww
            }));
            return xw.apply(void 0, go(ow).concat(dw))
          })))
        }))
      },
      vv = function(ww) {
        return ov(ww.length, ww)
      },
      Ov = function(ww, dw) {
        for (var xw = [], sw = ww; sw < dw; ++sw) xw[sw - ww] = sw;
        return xw
      },
      Wv = vv((function(ww, dw) {
        return Array.isArray(dw) ? dw.map(ww) : Object.keys(dw).map((function(ww) {
          return dw[ww]
        })).map(ww)
      })),
      Sv = function() {
        for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
        if (!dw.length) return dv;
        var sw = dw.reverse(),
          Kw = sw[0],
          ow = sw.slice(1);
        return function() {
          return ow.reduce((function(ww, dw) {
            return dw(ww)
          }), Kw.apply(void 0, arguments))
        }
      },
      Cv = function(ww) {
        return Array.isArray(ww) ? ww.reverse() : ww.split("").reverse.join("")
      },
      Hv = function(ww) {
        var dw = null,
          xw = null;
        return function() {
          for (var sw = arguments.length, Kw = new Array(sw), ow = 0; ow < sw; ow++) Kw[ow] = arguments[ow];
          return dw && Kw.every((function(ww, xw) {
            return ww === dw[xw]
          })) ? xw : (dw = Kw, xw = ww.apply(void 0, Kw))
        }
      };
    const bv = {
      rangeStep: function(ww, dw, xw) {
        for (var sw = new(Lo())(ww), Kw = 0, ow = []; sw.lt(dw) && Kw < 1e5;) ow.push(sw.toNumber()), sw = sw.add(xw), Kw++;
        return ow
      },
      getDigitCount: function(ww) {
        return 0 === ww ? 1 : Math.floor(new(Lo())(ww).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: vv((function(ww, dw, xw) {
        var sw = +ww;
        return sw + xw * (+dw - sw)
      })),
      uninterpolateNumber: vv((function(ww, dw, xw) {
        var sw = dw - +ww;
        return (xw - ww) / (sw = sw || 1 / 0)
      })),
      uninterpolateTruncation: vv((function(ww, dw, xw) {
        var sw = dw - +ww;
        return sw = sw || 1 / 0, Math.max(0, Math.min(1, (xw - ww) / sw))
      }))
    };

    function mv(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return tv(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(ww)) return Array.from(ww)
      }(ww) || Yv(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Dv(ww, dw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, dw) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(ww))) return;
        var xw = [],
          sw = !0,
          Kw = !1,
          ow = void 0;
        try {
          for (var vw, Ow = ww[Symbol.iterator](); !(sw = (vw = Ow.next()).done) && (xw.push(vw.value), !dw || xw.length !== dw); sw = !0);
        } catch (Ww) {
          Kw = !0, ow = Ww
        } finally {
          try {
            sw || null == Ow.return || Ow.return()
          } finally {
            if (Kw) throw ow
          }
        }
        return xw
      }(ww, dw) || Yv(ww, dw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Yv(ww, dw) {
      if (ww) {
        if ("string" === typeof ww) return tv(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        return "Object" === xw && ww.constructor && (xw = ww.constructor.name), "Map" === xw || "Set" === xw ? Array.from(ww) : "Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw) ? tv(ww, dw) : void 0
      }
    }

    function tv(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }

    function cv(ww) {
      var dw = Dv(ww, 2),
        xw = dw[0],
        sw = dw[1],
        Kw = xw,
        ow = sw;
      return xw > sw && (Kw = sw, ow = xw), [Kw, ow]
    }

    function Mv(ww, dw, xw) {
      if (ww.lte(0)) return new(Lo())(0);
      var sw = bv.getDigitCount(ww.toNumber()),
        Kw = new(Lo())(10).pow(sw),
        ow = ww.div(Kw),
        vw = 1 !== sw ? .05 : .1,
        Ow = new(Lo())(Math.ceil(ow.div(vw).toNumber())).add(xw).mul(vw).mul(Kw);
      return dw ? Ow : new(Lo())(Math.ceil(Ow))
    }

    function nv(ww, dw, xw) {
      var sw = 1,
        Kw = new(Lo())(ww);
      if (!Kw.isint() && xw) {
        var ow = Math.abs(ww);
        ow < 1 ? (sw = new(Lo())(10).pow(bv.getDigitCount(ww) - 1), Kw = new(Lo())(Math.floor(Kw.div(sw).toNumber())).mul(sw)) : ow > 1 && (Kw = new(Lo())(Math.floor(ww)))
      } else 0 === ww ? Kw = new(Lo())(Math.floor((dw - 1) / 2)) : xw || (Kw = new(Lo())(Math.floor(ww)));
      var vw = Math.floor((dw - 1) / 2);
      return Sv(Wv((function(ww) {
        return Kw.add(new(Lo())(ww - vw).mul(sw)).toNumber()
      })), Ov)(0, dw)
    }

    function Vv(ww, dw, xw, sw) {
      var Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((dw - ww) / (xw - 1))) return {
        step: new(Lo())(0),
        tickMin: new(Lo())(0),
        tickMax: new(Lo())(0)
      };
      var ow, vw = Mv(new(Lo())(dw).sub(ww).div(xw - 1), sw, Kw);
      ow = ww <= 0 && dw >= 0 ? new(Lo())(0) : (ow = new(Lo())(ww).add(dw).div(2)).sub(new(Lo())(ow).mod(vw));
      var Ow = Math.ceil(ow.sub(ww).div(vw).toNumber()),
        Ww = Math.ceil(new(Lo())(dw).sub(ow).div(vw).toNumber()),
        Sw = Ow + Ww + 1;
      return Sw > xw ? Vv(ww, dw, xw, sw, Kw + 1) : (Sw < xw && (Ww = dw > 0 ? Ww + (xw - Sw) : Ww, Ow = dw > 0 ? Ow : Ow + (xw - Sw)), {
        step: vw,
        tickMin: ow.sub(new(Lo())(Ow).mul(vw)),
        tickMax: ow.add(new(Lo())(Ww).mul(vw))
      })
    }
    var Iv = Hv((function(ww) {
        var dw = Dv(ww, 2),
          xw = dw[0],
          sw = dw[1],
          Kw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          ow = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          vw = Math.max(Kw, 2),
          Ow = Dv(cv([xw, sw]), 2),
          Ww = Ow[0],
          Sw = Ow[1];
        if (Ww === -1 / 0 || Sw === 1 / 0) {
          var Cw = Sw === 1 / 0 ? [Ww].concat(mv(Ov(0, Kw - 1).map((function() {
            return 1 / 0
          })))) : [].concat(mv(Ov(0, Kw - 1).map((function() {
            return -1 / 0
          }))), [Sw]);
          return xw > sw ? Cv(Cw) : Cw
        }
        if (Ww === Sw) return nv(Ww, Kw, ow);
        var Hw = Vv(Ww, Sw, vw, ow),
          bw = Hw.step,
          mw = Hw.tickMin,
          Dw = Hw.tickMax,
          Yw = bv.rangeStep(mw, Dw.add(new(Lo())(.1).mul(bw)), bw);
        return xw > sw ? Cv(Yw) : Yw
      })),
      Nv = (Hv((function(ww) {
        var dw = Dv(ww, 2),
          xw = dw[0],
          sw = dw[1],
          Kw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          ow = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          vw = Math.max(Kw, 2),
          Ow = Dv(cv([xw, sw]), 2),
          Ww = Ow[0],
          Sw = Ow[1];
        if (Ww === -1 / 0 || Sw === 1 / 0) return [xw, sw];
        if (Ww === Sw) return nv(Ww, Kw, ow);
        var Cw = Mv(new(Lo())(Sw).sub(Ww).div(vw - 1), ow, 0),
          Hw = Sv(Wv((function(ww) {
            return new(Lo())(Ww).add(new(Lo())(ww).mul(Cw)).toNumber()
          })), Ov)(0, vw).filter((function(ww) {
            return ww >= Ww && ww <= Sw
          }));
        return xw > sw ? Cv(Hw) : Hw
      })), Hv((function(ww, dw) {
        var xw = Dv(ww, 2),
          sw = xw[0],
          Kw = xw[1],
          ow = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          vw = Dv(cv([sw, Kw]), 2),
          Ow = vw[0],
          Ww = vw[1];
        if (Ow === -1 / 0 || Ww === 1 / 0) return [sw, Kw];
        if (Ow === Ww) return [Ow];
        var Sw = Math.max(dw, 2),
          Cw = Mv(new(Lo())(Ww).sub(Ow).div(Sw - 1), ow, 0),
          Hw = [].concat(mv(bv.rangeStep(new(Lo())(Ow), new(Lo())(Ww).sub(new(Lo())(.99).mul(Cw)), Cw)), [Ww]);
        return sw > Kw ? Cv(Hw) : Hw
      }))),
      Pv = xw(9905),
      yv = xw(8879),
      Ev = xw(9143),
      fv = xw(9910);

    function Jv(ww) {
      return Jv = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Jv(ww)
    }

    function pv(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return Tv(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || function(ww, dw) {
        if (!ww) return;
        if ("string" === typeof ww) return Tv(ww, dw);
        var xw = Object.prototype.toString.call(ww).slice(8, -1);
        "Object" === xw && ww.constructor && (xw = ww.constructor.name);
        if ("Map" === xw || "Set" === xw) return Array.from(ww);
        if ("Arguments" === xw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xw)) return Tv(ww, dw)
      }(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Tv(ww, dw) {
      (null == dw || dw > ww.length) && (dw = ww.length);
      for (var xw = 0, sw = new Array(dw); xw < dw; xw++) sw[xw] = ww[xw];
      return sw
    }

    function Uv(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function iv(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Uv(Object(xw), !0).forEach((function(dw) {
          av(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Uv(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function av(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != Jv(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != Jv(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Jv(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }

    function Av(ww, dw, xw) {
      return io()(ww) || io()(dw) ? xw : (0, yv.y)(dw) ? uo()(ww, dw, xw) : Ao()(dw) ? dw(ww) : xw
    }

    function jv(ww, dw, xw, sw) {
      var Kw = ko()(ww, (function(ww) {
        return Av(ww, dw)
      }));
      if ("number" === xw) {
        var ow = Kw.filter((function(ww) {
          return (0, yv.C)(ww) || parseFloat(ww)
        }));
        return ow.length ? [To()(ow), Jo()(ow)] : [1 / 0, -1 / 0]
      }
      return (sw ? Kw.filter((function(ww) {
        return !io()(ww)
      })) : Kw).map((function(ww) {
        return (0, yv.y)(ww) || ww instanceof Date ? ww : ""
      }))
    }
    var hv = function(ww) {
        var dw, xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          sw = arguments.length > 2 ? arguments[2] : void 0,
          Kw = arguments.length > 3 ? arguments[3] : void 0,
          ow = -1,
          vw = null !== (dw = null === xw || void 0 === xw ? void 0 : xw.length) && void 0 !== dw ? dw : 0;
        if (vw <= 1) return 0;
        if (Kw && "angleAxis" === Kw.axisType && Math.abs(Math.abs(Kw.range[1] - Kw.range[0]) - 360) <= 1e-6)
          for (var Ow = Kw.range, Ww = 0; Ww < vw; Ww++) {
            var Sw = Ww > 0 ? sw[Ww - 1].coordinate : sw[vw - 1].coordinate,
              Cw = sw[Ww].coordinate,
              Hw = Ww >= vw - 1 ? sw[0].coordinate : sw[Ww + 1].coordinate,
              bw = void 0;
            if ((0, yv.E)(Cw - Sw) !== (0, yv.E)(Hw - Cw)) {
              var mw = [];
              if ((0, yv.E)(Hw - Cw) === (0, yv.E)(Ow[1] - Ow[0])) {
                bw = Hw;
                var Dw = Cw + Ow[1] - Ow[0];
                mw[0] = Math.min(Dw, (Dw + Sw) / 2), mw[1] = Math.max(Dw, (Dw + Sw) / 2)
              } else {
                bw = Sw;
                var Yw = Hw + Ow[1] - Ow[0];
                mw[0] = Math.min(Cw, (Yw + Cw) / 2), mw[1] = Math.max(Cw, (Yw + Cw) / 2)
              }
              var tw = [Math.min(Cw, (bw + Cw) / 2), Math.max(Cw, (bw + Cw) / 2)];
              if (ww > tw[0] && ww <= tw[1] || ww >= mw[0] && ww <= mw[1]) {
                ow = sw[Ww].index;
                break
              }
            } else {
              var Mw = Math.min(Sw, Hw),
                nw = Math.max(Sw, Hw);
              if (ww > (Mw + Cw) / 2 && ww <= (nw + Cw) / 2) {
                ow = sw[Ww].index;
                break
              }
            }
          } else
            for (var Vw = 0; Vw < vw; Vw++)
              if (0 === Vw && ww <= (xw[Vw].coordinate + xw[Vw + 1].coordinate) / 2 || Vw > 0 && Vw < vw - 1 && ww > (xw[Vw].coordinate + xw[Vw - 1].coordinate) / 2 && ww <= (xw[Vw].coordinate + xw[Vw + 1].coordinate) / 2 || Vw === vw - 1 && ww > (xw[Vw].coordinate + xw[Vw - 1].coordinate) / 2) {
                ow = xw[Vw].index;
                break
              } return ow
      },
      qv = function(ww) {
        var dw, xw, sw = ww.type.displayName,
          Kw = null !== (dw = ww.type) && void 0 !== dw && dw.defaultProps ? iv(iv({}, ww.type.defaultProps), ww.props) : ww.props,
          ow = Kw.stroke,
          vw = Kw.fill;
        switch (sw) {
          case "Line":
            xw = ow;
            break;
          case "Area":
          case "Radar":
            xw = ow && "none" !== ow ? ow : vw;
            break;
          default:
            xw = vw
        }
        return xw
      },
      uv = function(ww) {
        var dw = ww.barSize,
          xw = ww.totalSize,
          sw = ww.stackGroups,
          Kw = void 0 === sw ? {} : sw;
        if (!Kw) return {};
        for (var ow = {}, vw = Object.keys(Kw), Ow = 0, Ww = vw.length; Ow < Ww; Ow++)
          for (var Sw = Kw[vw[Ow]].stackGroups, Cw = Object.keys(Sw), Hw = 0, bw = Cw.length; Hw < bw; Hw++) {
            var mw = Sw[Cw[Hw]],
              Dw = mw.items,
              Yw = mw.cateAxisId,
              tw = Dw.filter((function(ww) {
                return (0, Ev.k)(ww.type).indexOf("Bar") >= 0
              }));
            if (tw && tw.length) {
              var Mw = tw[0].type.defaultProps,
                nw = void 0 !== Mw ? iv(iv({}, Mw), tw[0].props) : tw[0].props,
                Vw = nw.barSize,
                Iw = nw[Yw];
              ow[Iw] || (ow[Iw] = []);
              var Nw = io()(Vw) ? dw : Vw;
              ow[Iw].push({
                item: tw[0],
                stackList: tw.slice(1),
                barSize: io()(Nw) ? void 0 : (0, yv.r)(Nw, xw, 0)
              })
            }
          }
        return ow
      },
      rv = function(ww) {
        var dw = ww.barGap,
          xw = ww.barCategoryGap,
          sw = ww.bandSize,
          Kw = ww.sizeList,
          ow = void 0 === Kw ? [] : Kw,
          vw = ww.maxBarSize,
          Ow = ow.length;
        if (Ow < 1) return null;
        var Ww, Sw = (0, yv.r)(dw, sw, 0, !0),
          Cw = [];
        if (ow[0].barSize === +ow[0].barSize) {
          var Hw = !1,
            bw = sw / Ow,
            mw = ow.reduce((function(ww, dw) {
              return ww + dw.barSize || 0
            }), 0);
          (mw += (Ow - 1) * Sw) >= sw && (mw -= (Ow - 1) * Sw, Sw = 0), mw >= sw && bw > 0 && (Hw = !0, mw = Ow * (bw *= .9));
          var Dw = {
            offset: ((sw - mw) / 2 | 0) - Sw,
            size: 0
          };
          Ww = ow.reduce((function(ww, dw) {
            var xw = {
                item: dw.item,
                position: {
                  offset: Dw.offset + Dw.size + Sw,
                  size: Hw ? bw : dw.barSize
                }
              },
              sw = [].concat(pv(ww), [xw]);
            return Dw = sw[sw.length - 1].position, dw.stackList && dw.stackList.length && dw.stackList.forEach((function(ww) {
              sw.push({
                item: ww,
                position: Dw
              })
            })), sw
          }), Cw)
        } else {
          var Yw = (0, yv.r)(xw, sw, 0, !0);
          sw - 2 * Yw - (Ow - 1) * Sw <= 0 && (Sw = 0);
          var tw = (sw - 2 * Yw - (Ow - 1) * Sw) / Ow;
          tw > 1 && (tw >>= 0);
          var Mw = vw === +vw ? Math.min(tw, vw) : tw;
          Ww = ow.reduce((function(ww, dw, xw) {
            var sw = [].concat(pv(ww), [{
              item: dw.item,
              position: {
                offset: Yw + (tw + Sw) * xw + (tw - Mw) / 2,
                size: Mw
              }
            }]);
            return dw.stackList && dw.stackList.length && dw.stackList.forEach((function(ww) {
              sw.push({
                item: ww,
                position: sw[sw.length - 1].position
              })
            })), sw
          }), Cw)
        }
        return Ww
      },
      lv = function(ww, dw, xw, sw) {
        var Kw = xw.children,
          ow = xw.width,
          vw = xw.margin,
          Ow = ow - (vw.left || 0) - (vw.right || 0),
          Ww = (0, fv.c)({
            children: Kw,
            legendWidth: Ow
          });
        if (Ww) {
          var Sw = sw || {},
            Cw = Sw.width,
            Hw = Sw.height,
            bw = Ww.align,
            mw = Ww.verticalAlign,
            Dw = Ww.layout;
          if (("vertical" === Dw || "horizontal" === Dw && "middle" === mw) && "center" !== bw && (0, yv.C)(ww[bw])) return iv(iv({}, ww), {}, av({}, bw, ww[bw] + (Cw || 0)));
          if (("horizontal" === Dw || "vertical" === Dw && "center" === bw) && "middle" !== mw && (0, yv.C)(ww[mw])) return iv(iv({}, ww), {}, av({}, mw, ww[mw] + (Hw || 0)))
        }
        return ww
      },
      kv = function(ww, dw, xw, sw, Kw) {
        var ow = dw.props.children,
          vw = (0, Ev.g)(ow, Pv.e).filter((function(ww) {
            return function(ww, dw, xw) {
              return !!io()(dw) || ("horizontal" === ww ? "yAxis" === dw : "vertical" === ww || "x" === xw ? "xAxis" === dw : "y" !== xw || "yAxis" === dw)
            }(sw, Kw, ww.props.direction)
          }));
        if (vw && vw.length) {
          var Ow = vw.map((function(ww) {
            return ww.props.dataKey
          }));
          return ww.reduce((function(ww, dw) {
            var sw = Av(dw, xw);
            if (io()(sw)) return ww;
            var Kw = Array.isArray(sw) ? [To()(sw), Jo()(sw)] : [sw, sw],
              ow = Ow.reduce((function(ww, xw) {
                var sw = Av(dw, xw, 0),
                  ow = Kw[0] - Math.abs(Array.isArray(sw) ? sw[0] : sw),
                  vw = Kw[1] + Math.abs(Array.isArray(sw) ? sw[1] : sw);
                return [Math.min(ow, ww[0]), Math.max(vw, ww[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(ow[0], ww[0]), Math.max(ow[1], ww[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      Qv = function(ww, dw, xw, sw, Kw) {
        var ow = dw.map((function(dw) {
          return kv(ww, dw, xw, Kw, sw)
        })).filter((function(ww) {
          return !io()(ww)
        }));
        return ow && ow.length ? ow.reduce((function(ww, dw) {
          return [Math.min(ww[0], dw[0]), Math.max(ww[1], dw[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      Rv = function(ww, dw, xw, sw, Kw) {
        var ow = dw.map((function(dw) {
          var ow = dw.props.dataKey;
          return "number" === xw && ow && kv(ww, dw, ow, sw) || jv(ww, ow, xw, Kw)
        }));
        if ("number" === xw) return ow.reduce((function(ww, dw) {
          return [Math.min(ww[0], dw[0]), Math.max(ww[1], dw[1])]
        }), [1 / 0, -1 / 0]);
        var vw = {};
        return ow.reduce((function(ww, dw) {
          for (var xw = 0, sw = dw.length; xw < sw; xw++) vw[dw[xw]] || (vw[dw[xw]] = !0, ww.push(dw[xw]));
          return ww
        }), [])
      },
      zv = function(ww, dw) {
        return "horizontal" === ww && "xAxis" === dw || "vertical" === ww && "yAxis" === dw || "centric" === ww && "angleAxis" === dw || "radial" === ww && "radiusAxis" === dw
      },
      ev = function(ww, dw, xw, sw) {
        if (sw) return ww.map((function(ww) {
          return ww.coordinate
        }));
        var Kw, ow, vw = ww.map((function(ww) {
          return ww.coordinate === dw && (Kw = !0), ww.coordinate === xw && (ow = !0), ww.coordinate
        }));
        return Kw || vw.push(dw), ow || vw.push(xw), vw
      },
      Gv = function(ww, dw, xw) {
        if (!ww) return null;
        var sw = ww.scale,
          Kw = ww.duplicateDomain,
          ow = ww.type,
          vw = ww.range,
          Ow = "scaleBand" === ww.realScaleType ? sw.bandwidth() / 2 : 2,
          Ww = (dw || xw) && "category" === ow && sw.bandwidth ? sw.bandwidth() / Ow : 0;
        return Ww = "angleAxis" === ww.axisType && (null === vw || void 0 === vw ? void 0 : vw.length) >= 2 ? 2 * (0, yv.E)(vw[0] - vw[1]) * Ww : Ww, dw && (ww.ticks || ww.niceTicks) ? (ww.ticks || ww.niceTicks).map((function(ww) {
          var dw = Kw ? Kw.indexOf(ww) : ww;
          return {
            coordinate: sw(dw) + Ww,
            value: ww,
            offset: Ww
          }
        })).filter((function(ww) {
          return !Ro()(ww.coordinate)
        })) : ww.isCategorical && ww.categoricalDomain ? ww.categoricalDomain.map((function(ww, dw) {
          return {
            coordinate: sw(ww) + Ww,
            value: ww,
            index: dw,
            offset: Ww
          }
        })) : sw.ticks && !xw ? sw.ticks(ww.tickCount).map((function(ww) {
          return {
            coordinate: sw(ww) + Ww,
            value: ww,
            offset: Ww
          }
        })) : sw.domain().map((function(ww, dw) {
          return {
            coordinate: sw(ww) + Ww,
            value: Kw ? Kw[ww] : ww,
            index: dw,
            offset: Ww
          }
        }))
      },
      Fv = new WeakMap,
      Zv = function(ww, dw) {
        if ("function" !== typeof dw) return ww;
        Fv.has(ww) || Fv.set(ww, new WeakMap);
        var xw = Fv.get(ww);
        if (xw.has(dw)) return xw.get(dw);
        var sw = function() {
          ww.apply(void 0, arguments), dw.apply(void 0, arguments)
        };
        return xw.set(dw, sw), sw
      },
      Xv = function(ww, dw, xw) {
        var ow = ww.scale,
          vw = ww.type,
          Ow = ww.layout,
          Ww = ww.axisType;
        if ("auto" === ow) return "radial" === Ow && "radiusAxis" === Ww ? {
          scale: Kw.c(),
          realScaleType: "band"
        } : "radial" === Ow && "angleAxis" === Ww ? {
          scale: Bd(),
          realScaleType: "linear"
        } : "category" === vw && dw && (dw.indexOf("LineChart") >= 0 || dw.indexOf("AreaChart") >= 0 || dw.indexOf("ComposedChart") >= 0 && !xw) ? {
          scale: Kw.f(),
          realScaleType: "point"
        } : "category" === vw ? {
          scale: Kw.c(),
          realScaleType: "band"
        } : {
          scale: Bd(),
          realScaleType: "linear"
        };
        if (ho()(ow)) {
          var Sw = "scale".concat(eo()(ow));
          return {
            scale: (sw[Sw] || Kw.f)(),
            realScaleType: sw[Sw] ? Sw : "point"
          }
        }
        return Ao()(ow) ? {
          scale: ow
        } : {
          scale: Kw.f(),
          realScaleType: "point"
        }
      },
      Bv = 1e-4,
      Lv = function(ww) {
        var dw = ww.domain();
        if (dw && !(dw.length <= 2)) {
          var xw = dw.length,
            sw = ww.range(),
            Kw = Math.min(sw[0], sw[1]) - Bv,
            ow = Math.max(sw[0], sw[1]) + Bv,
            vw = ww(dw[0]),
            Ow = ww(dw[xw - 1]);
          (vw < Kw || vw > ow || Ow < Kw || Ow > ow) && ww.domain([dw[0], dw[xw - 1]])
        }
      },
      gv = function(ww, dw) {
        if (!ww) return null;
        for (var xw = 0, sw = ww.length; xw < sw; xw++)
          if (ww[xw].item === dw) return ww[xw].position;
        return null
      },
      wO = function(ww, dw) {
        if (!dw || 2 !== dw.length || !(0, yv.C)(dw[0]) || !(0, yv.C)(dw[1])) return ww;
        var xw = Math.min(dw[0], dw[1]),
          sw = Math.max(dw[0], dw[1]),
          Kw = [ww[0], ww[1]];
        return (!(0, yv.C)(ww[0]) || ww[0] < xw) && (Kw[0] = xw), (!(0, yv.C)(ww[1]) || ww[1] > sw) && (Kw[1] = sw), Kw[0] > sw && (Kw[0] = sw), Kw[1] < xw && (Kw[1] = xw), Kw
      },
      dO = {
        sign: function(ww) {
          var dw = ww.length;
          if (!(dw <= 0))
            for (var xw = 0, sw = ww[0].length; xw < sw; ++xw)
              for (var Kw = 0, ow = 0, vw = 0; vw < dw; ++vw) {
                var Ow = Ro()(ww[vw][xw][1]) ? ww[vw][xw][0] : ww[vw][xw][1];
                Ow >= 0 ? (ww[vw][xw][0] = Kw, ww[vw][xw][1] = Kw + Ow, Kw = ww[vw][xw][1]) : (ww[vw][xw][0] = ow, ww[vw][xw][1] = ow + Ow, ow = ww[vw][xw][1])
              }
        },
        expand: function(ww, dw) {
          if ((sw = ww.length) > 0) {
            for (var xw, sw, Kw, ow = 0, vw = ww[0].length; ow < vw; ++ow) {
              for (Kw = xw = 0; xw < sw; ++xw) Kw += ww[xw][ow][1] || 0;
              if (Kw)
                for (xw = 0; xw < sw; ++xw) ww[xw][ow][1] /= Kw
            }
            Vo(ww, dw)
          }
        },
        none: Vo,
        silhouette: function(ww, dw) {
          if ((xw = ww.length) > 0) {
            for (var xw, sw = 0, Kw = ww[dw[0]], ow = Kw.length; sw < ow; ++sw) {
              for (var vw = 0, Ow = 0; vw < xw; ++vw) Ow += ww[vw][sw][1] || 0;
              Kw[sw][1] += Kw[sw][0] = -Ow / 2
            }
            Vo(ww, dw)
          }
        },
        wiggle: function(ww, dw) {
          if ((Kw = ww.length) > 0 && (sw = (xw = ww[dw[0]]).length) > 0) {
            for (var xw, sw, Kw, ow = 0, vw = 1; vw < sw; ++vw) {
              for (var Ow = 0, Ww = 0, Sw = 0; Ow < Kw; ++Ow) {
                for (var Cw = ww[dw[Ow]], Hw = Cw[vw][1] || 0, bw = (Hw - (Cw[vw - 1][1] || 0)) / 2, mw = 0; mw < Ow; ++mw) {
                  var Dw = ww[dw[mw]];
                  bw += (Dw[vw][1] || 0) - (Dw[vw - 1][1] || 0)
                }
                Ww += Hw, Sw += bw * Hw
              }
              xw[vw - 1][1] += xw[vw - 1][0] = ow, Ww && (ow -= Sw / Ww)
            }
            xw[vw - 1][1] += xw[vw - 1][0] = ow, Vo(ww, dw)
          }
        },
        positive: function(ww) {
          var dw = ww.length;
          if (!(dw <= 0))
            for (var xw = 0, sw = ww[0].length; xw < sw; ++xw)
              for (var Kw = 0, ow = 0; ow < dw; ++ow) {
                var vw = Ro()(ww[ow][xw][1]) ? ww[ow][xw][0] : ww[ow][xw][1];
                vw >= 0 ? (ww[ow][xw][0] = Kw, ww[ow][xw][1] = Kw + vw, Kw = ww[ow][xw][1]) : (ww[ow][xw][0] = 0, ww[ow][xw][1] = 0)
              }
        }
      },
      xO = function(ww, dw, xw) {
        var sw = dw.map((function(ww) {
            return ww.props.dataKey
          })),
          Kw = dO[xw],
          ow = function() {
            var ww = (0, No.e)([]),
              dw = Po,
              xw = Vo,
              sw = yo;

            function Kw(Kw) {
              var ow, vw, Ow = Array.from(ww.apply(this, arguments), Eo),
                Ww = Ow.length,
                Sw = -1;
              for (const ww of Kw)
                for (ow = 0, ++Sw; ow < Ww; ++ow)(Ow[ow][Sw] = [0, +sw(ww, Ow[ow].key, Sw, Kw)]).data = ww;
              for (ow = 0, vw = (0, Io.b)(dw(Ow)); ow < Ww; ++ow) Ow[vw[ow]].index = ow;
              return xw(Ow, vw), Ow
            }
            return Kw.keys = function(dw) {
              return arguments.length ? (ww = "function" === typeof dw ? dw : (0, No.e)(Array.from(dw)), Kw) : ww
            }, Kw.value = function(ww) {
              return arguments.length ? (sw = "function" === typeof ww ? ww : (0, No.e)(+ww), Kw) : sw
            }, Kw.order = function(ww) {
              return arguments.length ? (dw = null == ww ? Po : "function" === typeof ww ? ww : (0, No.e)(Array.from(ww)), Kw) : dw
            }, Kw.offset = function(ww) {
              return arguments.length ? (xw = null == ww ? Vo : ww, Kw) : xw
            }, Kw
          }().keys(sw).value((function(ww, dw) {
            return +Av(ww, dw, 0)
          })).order(Po).offset(Kw);
        return ow(ww)
      },
      sO = function(ww, dw, xw, sw, Kw, ow) {
        if (!ww) return null;
        var vw = (ow ? dw.reverse() : dw).reduce((function(ww, dw) {
          var Kw, ow = null !== (Kw = dw.type) && void 0 !== Kw && Kw.defaultProps ? iv(iv({}, dw.type.defaultProps), dw.props) : dw.props,
            vw = ow.stackId;
          if (ow.hide) return ww;
          var Ow = ow[xw],
            Ww = ww[Ow] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, yv.y)(vw)) {
            var Sw = Ww.stackGroups[vw] || {
              numericAxisId: xw,
              cateAxisId: sw,
              items: []
            };
            Sw.items.push(dw), Ww.hasStack = !0, Ww.stackGroups[vw] = Sw
          } else Ww.stackGroups[(0, yv.G)("_stackId_")] = {
            numericAxisId: xw,
            cateAxisId: sw,
            items: [dw]
          };
          return iv(iv({}, ww), {}, av({}, Ow, Ww))
        }), {});
        return Object.keys(vw).reduce((function(dw, ow) {
          var Ow = vw[ow];
          if (Ow.hasStack) {
            Ow.stackGroups = Object.keys(Ow.stackGroups).reduce((function(dw, ow) {
              var vw = Ow.stackGroups[ow];
              return iv(iv({}, dw), {}, av({}, ow, {
                numericAxisId: xw,
                cateAxisId: sw,
                items: vw.items,
                stackedData: xO(ww, vw.items, Kw)
              }))
            }), {})
          }
          return iv(iv({}, dw), {}, av({}, ow, Ow))
        }), {})
      },
      KO = function(ww, dw) {
        var xw = dw.realScaleType,
          sw = dw.type,
          Kw = dw.tickCount,
          ow = dw.originalDomain,
          vw = dw.allowDecimals,
          Ow = xw || dw.scale;
        if ("auto" !== Ow && "linear" !== Ow) return null;
        if (Kw && "number" === sw && ow && ("auto" === ow[0] || "auto" === ow[1])) {
          var Ww = ww.domain();
          if (!Ww.length) return null;
          var Sw = Iv(Ww, Kw, vw);
          return ww.domain([To()(Sw), Jo()(Sw)]), {
            niceTicks: Sw
          }
        }
        if (Kw && "number" === sw) {
          var Cw = ww.domain();
          return {
            niceTicks: Nv(Cw, Kw, vw)
          }
        }
        return null
      };

    function oO(ww) {
      var dw = ww.axis,
        xw = ww.ticks,
        sw = ww.bandSize,
        Kw = ww.entry,
        ow = ww.index,
        vw = ww.dataKey;
      if ("category" === dw.type) {
        if (!dw.allowDuplicatedCategory && dw.dataKey && !io()(Kw[dw.dataKey])) {
          var Ow = (0, yv.g)(xw, "value", Kw[dw.dataKey]);
          if (Ow) return Ow.coordinate + sw / 2
        }
        return xw[ow] ? xw[ow].coordinate + sw / 2 : null
      }
      var Ww = Av(Kw, io()(vw) ? dw.dataKey : vw);
      return io()(Ww) ? null : dw.scale(Ww)
    }
    var vO = function(ww) {
        var dw = ww.axis,
          xw = ww.ticks,
          sw = ww.offset,
          Kw = ww.bandSize,
          ow = ww.entry,
          vw = ww.index;
        if ("category" === dw.type) return xw[vw] ? xw[vw].coordinate + sw : null;
        var Ow = Av(ow, dw.dataKey, dw.domain[vw]);
        return io()(Ow) ? null : dw.scale(Ow) - Kw / 2 + sw
      },
      OO = function(ww) {
        var dw = ww.numericAxis,
          xw = dw.scale.domain();
        if ("number" === dw.type) {
          var sw = Math.min(xw[0], xw[1]),
            Kw = Math.max(xw[0], xw[1]);
          return sw <= 0 && Kw >= 0 ? 0 : Kw < 0 ? Kw : sw
        }
        return xw[0]
      },
      WO = function(ww, dw) {
        var xw, sw = (null !== (xw = ww.type) && void 0 !== xw && xw.defaultProps ? iv(iv({}, ww.type.defaultProps), ww.props) : ww.props).stackId;
        if ((0, yv.y)(sw)) {
          var Kw = dw[sw];
          if (Kw) {
            var ow = Kw.items.indexOf(ww);
            return ow >= 0 ? Kw.stackedData[ow] : null
          }
        }
        return null
      },
      SO = function(ww, dw, xw) {
        return Object.keys(ww).reduce((function(sw, Kw) {
          var ow = ww[Kw].stackedData.reduce((function(ww, sw) {
            var Kw = sw.slice(dw, xw + 1).reduce((function(ww, dw) {
              return [To()(dw.concat([ww[0]]).filter(yv.C)), Jo()(dw.concat([ww[1]]).filter(yv.C))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(ww[0], Kw[0]), Math.max(ww[1], Kw[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(ow[0], sw[0]), Math.max(ow[1], sw[1])]
        }), [1 / 0, -1 / 0]).map((function(ww) {
          return ww === 1 / 0 || ww === -1 / 0 ? 0 : ww
        }))
      },
      CO = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      HO = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      bO = function(ww, dw, xw) {
        if (Ao()(ww)) return ww(dw, xw);
        if (!Array.isArray(ww)) return dw;
        var sw = [];
        if ((0, yv.C)(ww[0])) sw[0] = xw ? ww[0] : Math.min(ww[0], dw[0]);
        else if (CO.test(ww[0])) {
          var Kw = +CO.exec(ww[0])[1];
          sw[0] = dw[0] - Kw
        } else Ao()(ww[0]) ? sw[0] = ww[0](dw[0]) : sw[0] = dw[0];
        if ((0, yv.C)(ww[1])) sw[1] = xw ? ww[1] : Math.max(ww[1], dw[1]);
        else if (HO.test(ww[1])) {
          var ow = +HO.exec(ww[1])[1];
          sw[1] = dw[1] + ow
        } else Ao()(ww[1]) ? sw[1] = ww[1](dw[1]) : sw[1] = dw[1];
        return sw
      },
      mO = function(ww, dw, xw) {
        if (ww && ww.scale && ww.scale.bandwidth) {
          var sw = ww.scale.bandwidth();
          if (!xw || sw > 0) return sw
        }
        if (ww && dw && dw.length >= 2) {
          for (var Kw = Xo()(dw, (function(ww) {
              return ww.coordinate
            })), ow = 1 / 0, vw = 1, Ow = Kw.length; vw < Ow; vw++) {
            var Ww = Kw[vw],
              Sw = Kw[vw - 1];
            ow = Math.min((Ww.coordinate || 0) - (Sw.coordinate || 0), ow)
          }
          return ow === 1 / 0 ? 0 : ow
        }
        return xw ? void 0 : 0
      },
      DO = function(ww, dw, xw) {
        return ww && ww.length ? Fo()(ww, uo()(xw, "type.defaultProps.domain")) ? dw : ww : dw
      },
      YO = function(ww, dw) {
        var xw = ww.type.defaultProps ? iv(iv({}, ww.type.defaultProps), ww.props) : ww.props,
          sw = xw.dataKey,
          Kw = xw.name,
          ow = xw.unit,
          vw = xw.formatter,
          Ow = xw.tooltipType,
          Ww = xw.chartType,
          Sw = xw.hide;
        return iv(iv({}, (0, Ev.d)(ww, !1)), {}, {
          dataKey: sw,
          unit: ow,
          formatter: vw,
          name: Kw || sw,
          color: qv(ww),
          value: Av(dw, sw),
          type: Ow,
          payload: dw,
          chartType: Ww,
          hide: Sw
        })
      }
  },
  9826: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => bw,
      d: () => Hw
    });
    var sw = xw(9672);

    function Kw(ww) {
      return Kw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Kw(ww)
    }

    function ow(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function vw(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? ow(Object(xw), !0).forEach((function(dw) {
          Ow(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : ow(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Ow(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != Kw(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != Kw(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == Kw(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }
    var Ww = {
        widthCache: {},
        cacheCount: 0
      },
      Sw = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      Cw = "recharts_measurement_span";
    var Hw = function(ww) {
        var dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === ww || null === ww || sw.d.isSsr) return {
          width: 0,
          height: 0
        };
        var xw = function(ww) {
            var dw = vw({}, ww);
            return Object.keys(dw).forEach((function(ww) {
              dw[ww] || delete dw[ww]
            })), dw
          }(dw),
          Kw = JSON.stringify({
            text: ww,
            copyStyle: xw
          });
        if (Ww.widthCache[Kw]) return Ww.widthCache[Kw];
        try {
          var ow = document.getElementById(Cw);
          ow || ((ow = document.createElement("span")).setAttribute("id", Cw), ow.setAttribute("aria-hidden", "true"), document.body.appendChild(ow));
          var Ow = vw(vw({}, Sw), xw);
          Object.assign(ow.style, Ow), ow.textContent = "".concat(ww);
          var Hw = ow.getBoundingClientRect(),
            bw = {
              width: Hw.width,
              height: Hw.height
            };
          return Ww.widthCache[Kw] = bw, ++Ww.cacheCount > 2e3 && (Ww.cacheCount = 0, Ww.widthCache = {}), bw
        } catch (mw) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      bw = function(ww) {
        return {
          top: ww.top + window.scrollY - document.documentElement.clientTop,
          left: ww.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  8879: (ww, dw, xw) => {
    xw.d(dw, {
      C: () => Yw,
      D: () => Dw,
      E: () => mw,
      G: () => Vw,
      d: () => Jw,
      g: () => Ew,
      k: () => Nw,
      n: () => fw,
      r: () => Iw,
      s: () => Pw,
      v: () => yw,
      w: () => tw,
      y: () => Mw
    });
    var sw = xw(8888),
      Kw = xw.n(sw),
      ow = xw(8904),
      vw = xw.n(ow),
      Ow = xw(8917),
      Ww = xw.n(Ow),
      Sw = xw(8913),
      Cw = xw.n(Sw),
      Hw = xw(9135),
      bw = xw.n(Hw),
      mw = function(ww) {
        return 0 === ww ? 0 : ww > 0 ? 1 : -1
      },
      Dw = function(ww) {
        return Kw()(ww) && ww.indexOf("%") === ww.length - 1
      },
      Yw = function(ww) {
        return Cw()(ww) && !vw()(ww)
      },
      tw = function(ww) {
        return bw()(ww)
      },
      Mw = function(ww) {
        return Yw(ww) || Kw()(ww)
      },
      nw = 0,
      Vw = function(ww) {
        var dw = ++nw;
        return "".concat(ww || "").concat(dw)
      },
      Iw = function(ww, dw) {
        var xw, sw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ow = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!Yw(ww) && !Kw()(ww)) return sw;
        if (Dw(ww)) {
          var Ow = ww.indexOf("%");
          xw = dw * parseFloat(ww.slice(0, Ow)) / 100
        } else xw = +ww;
        return vw()(xw) && (xw = sw), ow && xw > dw && (xw = dw), xw
      },
      Nw = function(ww) {
        if (!ww) return null;
        var dw = Object.keys(ww);
        return dw && dw.length ? ww[dw[0]] : null
      },
      Pw = function(ww) {
        if (!Array.isArray(ww)) return !1;
        for (var dw = ww.length, xw = {}, sw = 0; sw < dw; sw++) {
          if (xw[ww[sw]]) return !0;
          xw[ww[sw]] = !0
        }
        return !1
      },
      yw = function(ww, dw) {
        return Yw(ww) && Yw(dw) ? function(xw) {
          return ww + xw * (dw - ww)
        } : function() {
          return dw
        }
      };

    function Ew(ww, dw, xw) {
      return ww && ww.length ? ww.find((function(ww) {
        return ww && ("function" === typeof dw ? dw(ww) : Ww()(ww, dw)) === xw
      })) : null
    }
    var fw = function(ww) {
        if (!ww || !ww.length) return null;
        for (var dw = ww.length, xw = 0, sw = 0, Kw = 0, ow = 0, vw = 1 / 0, Ow = -1 / 0, Ww = 0, Sw = 0, Cw = 0; Cw < dw; Cw++) xw += Ww = ww[Cw].cx || 0, sw += Sw = ww[Cw].cy || 0, Kw += Ww * Sw, ow += Ww * Ww, vw = Math.min(vw, Ww), Ow = Math.max(Ow, Ww);
        var Hw = dw * ow !== xw * xw ? (dw * Kw - xw * sw) / (dw * ow - xw * xw) : 0;
        return {
          xmin: vw,
          xmax: Ow,
          a: Hw,
          b: (sw - Hw * xw) / dw
        }
      },
      Jw = function(ww, dw) {
        return Yw(ww) && Yw(dw) ? ww - dw : Kw()(ww) && Kw()(dw) ? ww.localeCompare(dw) : ww instanceof Date && dw instanceof Date ? ww.getTime() - dw.getTime() : String(ww).localeCompare(String(dw))
      }
  },
  9672: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => sw
    });
    var sw = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(ww) {
        return sw[ww]
      },
      set: function(ww, dw) {
        if ("string" === typeof ww) sw[ww] = dw;
        else {
          var xw = Object.keys(ww);
          xw && xw.length && xw.forEach((function(dw) {
            sw[dw] = ww[dw]
          }))
        }
      }
    }
  },
  9930: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    var sw = function(ww, dw) {
      var xw = ww.alwaysShow,
        sw = ww.ifOverflow;
      return xw && (sw = "extendDomain"), sw === dw
    }
  },
  9139: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw
    });
    var sw = function(ww, dw) {
      for (var xw = arguments.length, sw = new Array(xw > 2 ? xw - 2 : 0), Kw = 2; Kw < xw; Kw++) sw[Kw - 2] = arguments[Kw]
    }
  },
  9925: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      f: () => bw,
      i: () => Sw
    });
    xw(9135), xw(66), xw(8979);

    function sw(ww) {
      return sw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, sw(ww)
    }

    function Kw(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function ow(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Kw(Object(xw), !0).forEach((function(dw) {
          vw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Kw(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function vw(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != sw(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var Kw = xw.call(ww, dw || "default");
            if ("object" != sw(Kw)) return Kw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == sw(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }
    var Ow = Math.PI / 180,
      Ww = function(ww) {
        return 180 * ww / Math.PI
      },
      Sw = function(ww, dw, xw, sw) {
        return {
          x: ww + Math.cos(-Ow * sw) * xw,
          y: dw + Math.sin(-Ow * sw) * xw
        }
      },
      Cw = function(ww, dw) {
        var xw = ww.x,
          sw = ww.y,
          Kw = dw.cx,
          ow = dw.cy,
          vw = function(ww, dw) {
            var xw = ww.x,
              sw = ww.y,
              Kw = dw.x,
              ow = dw.y;
            return Math.sqrt(Math.pow(xw - Kw, 2) + Math.pow(sw - ow, 2))
          }({
            x: xw,
            y: sw
          }, {
            x: Kw,
            y: ow
          });
        if (vw <= 0) return {
          radius: vw
        };
        var Ow = (xw - Kw) / vw,
          Sw = Math.acos(Ow);
        return sw > ow && (Sw = 2 * Math.PI - Sw), {
          radius: vw,
          angle: Ww(Sw),
          angleInRadian: Sw
        }
      },
      Hw = function(ww, dw) {
        var xw = dw.startAngle,
          sw = dw.endAngle,
          Kw = Math.floor(xw / 360),
          ow = Math.floor(sw / 360);
        return ww + 360 * Math.min(Kw, ow)
      },
      bw = function(ww, dw) {
        var xw = ww.x,
          sw = ww.y,
          Kw = Cw({
            x: xw,
            y: sw
          }, dw),
          vw = Kw.radius,
          Ow = Kw.angle,
          Ww = dw.innerRadius,
          Sw = dw.outerRadius;
        if (vw < Ww || vw > Sw) return !1;
        if (0 === vw) return !0;
        var bw, mw = function(ww) {
            var dw = ww.startAngle,
              xw = ww.endAngle,
              sw = Math.floor(dw / 360),
              Kw = Math.floor(xw / 360),
              ow = Math.min(sw, Kw);
            return {
              startAngle: dw - 360 * ow,
              endAngle: xw - 360 * ow
            }
          }(dw),
          Dw = mw.startAngle,
          Yw = mw.endAngle,
          tw = Ow;
        if (Dw <= Yw) {
          for (; tw > Yw;) tw -= 360;
          for (; tw < Dw;) tw += 360;
          bw = tw >= Dw && tw <= Yw
        } else {
          for (; tw > Dw;) tw -= 360;
          for (; tw < Yw;) tw += 360;
          bw = tw >= Yw && tw <= Dw
        }
        return bw ? ow(ow({}, dw), {}, {
          radius: vw,
          angle: Hw(tw, dw)
        }) : null
      }
  },
  9143: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => jw,
      g: () => pw,
      j: () => Tw,
      k: () => yw,
      n: () => rw,
      p: () => Aw,
      r: () => hw,
      t: () => lw,
      w: () => uw,
      y: () => Uw
    });
    var sw = xw(8917),
      Kw = xw.n(sw),
      ow = xw(9135),
      vw = xw.n(ow),
      Ow = xw(8888),
      Ww = xw.n(Ow),
      Sw = xw(8979),
      Cw = xw.n(Sw),
      Hw = xw(8809),
      bw = xw.n(Hw),
      mw = xw(66),
      Dw = xw(9152),
      Yw = xw(8879),
      tw = xw(9168),
      Mw = xw(9175),
      nw = ["children"],
      Vw = ["children"];

    function Iw(ww, dw) {
      if (null == ww) return {};
      var xw, sw, Kw = function(ww, dw) {
        if (null == ww) return {};
        var xw = {};
        for (var sw in ww)
          if (Object.prototype.hasOwnProperty.call(ww, sw)) {
            if (dw.indexOf(sw) >= 0) continue;
            xw[sw] = ww[sw]
          } return xw
      }(ww, dw);
      if (Object.getOwnPropertySymbols) {
        var ow = Object.getOwnPropertySymbols(ww);
        for (sw = 0; sw < ow.length; sw++) xw = ow[sw], dw.indexOf(xw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, xw) && (Kw[xw] = ww[xw])
      }
      return Kw
    }

    function Nw(ww) {
      return Nw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Nw(ww)
    }
    var Pw = {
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
      yw = function(ww) {
        return "string" === typeof ww ? ww : ww ? ww.displayName || ww.name || "Component" : ""
      },
      Ew = null,
      fw = null,
      Jw = function ww(dw) {
        if (dw === Ew && Array.isArray(fw)) return fw;
        var xw = [];
        return mw.Children.forEach(dw, (function(dw) {
          vw()(dw) || ((0, Dw.isFragment)(dw) ? xw = xw.concat(ww(dw.props.children)) : xw.push(dw))
        })), fw = xw, Ew = dw, xw
      };

    function pw(ww, dw) {
      var xw = [],
        sw = [];
      return sw = Array.isArray(dw) ? dw.map((function(ww) {
        return yw(ww)
      })) : [yw(dw)], Jw(ww).forEach((function(ww) {
        var dw = Kw()(ww, "type.displayName") || Kw()(ww, "type.name"); - 1 !== sw.indexOf(dw) && xw.push(ww)
      })), xw
    }

    function Tw(ww, dw) {
      var xw = pw(ww, dw);
      return xw && xw[0]
    }
    var Uw = function(ww) {
        if (!ww || !ww.props) return !1;
        var dw = ww.props,
          xw = dw.width,
          sw = dw.height;
        return !(!(0, Yw.C)(xw) || xw <= 0 || !(0, Yw.C)(sw) || sw <= 0)
      },
      iw = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      aw = function(ww) {
        return ww && ww.type && Ww()(ww.type) && iw.indexOf(ww.type) >= 0
      },
      Aw = function(ww) {
        return ww && "object" === Nw(ww) && "clipDot" in ww
      },
      jw = function(ww, dw, xw) {
        if (!ww || "function" === typeof ww || "boolean" === typeof ww) return null;
        var sw = ww;
        if ((0, mw.isValidElement)(ww) && (sw = ww.props), !bw()(sw)) return null;
        var Kw = {};
        return Object.keys(sw).forEach((function(ww) {
          var ow;
          (function(ww, dw, xw, sw) {
            var Kw, ow = null !== (Kw = null === Mw.f || void 0 === Mw.f ? void 0 : Mw.f[sw]) && void 0 !== Kw ? Kw : [];
            return dw.startsWith("data-") || !Cw()(ww) && (sw && ow.includes(dw) || Mw.j.includes(dw)) || xw && Mw.c.includes(dw)
          })(null === (ow = sw) || void 0 === ow ? void 0 : ow[ww], ww, dw, xw) && (Kw[ww] = sw[ww])
        })), Kw
      },
      hw = function ww(dw, xw) {
        if (dw === xw) return !0;
        var sw = mw.Children.count(dw);
        if (sw !== mw.Children.count(xw)) return !1;
        if (0 === sw) return !0;
        if (1 === sw) return qw(Array.isArray(dw) ? dw[0] : dw, Array.isArray(xw) ? xw[0] : xw);
        for (var Kw = 0; Kw < sw; Kw++) {
          var ow = dw[Kw],
            vw = xw[Kw];
          if (Array.isArray(ow) || Array.isArray(vw)) {
            if (!ww(ow, vw)) return !1
          } else if (!qw(ow, vw)) return !1
        }
        return !0
      },
      qw = function(ww, dw) {
        if (vw()(ww) && vw()(dw)) return !0;
        if (!vw()(ww) && !vw()(dw)) {
          var xw = ww.props || {},
            sw = xw.children,
            Kw = Iw(xw, nw),
            ow = dw.props || {},
            Ow = ow.children,
            Ww = Iw(ow, Vw);
          return sw && Ow ? (0, tw.b)(Kw, Ww) && hw(sw, Ow) : !sw && !Ow && (0, tw.b)(Kw, Ww)
        }
        return !1
      },
      uw = function(ww, dw) {
        var xw = [],
          sw = {};
        return Jw(ww).forEach((function(ww, Kw) {
          if (aw(ww)) xw.push(ww);
          else if (ww) {
            var ow = yw(ww.type),
              vw = dw[ow] || {},
              Ow = vw.handler,
              Ww = vw.once;
            if (Ow && (!Ww || !sw[ow])) {
              var Sw = Ow(ww, ow, Kw);
              xw.push(Sw), sw[ow] = !0
            }
          }
        })), xw
      },
      rw = function(ww) {
        var dw = ww && ww.type;
        return dw && Pw[dw] ? Pw[dw] : null
      },
      lw = function(ww, dw) {
        return Jw(dw).indexOf(ww)
      }
  },
  9168: (ww, dw, xw) => {
    function sw(ww, dw) {
      for (var xw in ww)
        if ({}.hasOwnProperty.call(ww, xw) && (!{}.hasOwnProperty.call(dw, xw) || ww[xw] !== dw[xw])) return !1;
      for (var sw in dw)
        if ({}.hasOwnProperty.call(dw, sw) && !{}.hasOwnProperty.call(ww, sw)) return !1;
      return !0
    }
    xw.d(dw, {
      b: () => sw
    })
  },
  9910: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Cw
    });
    var sw = xw(9747),
      Kw = xw(9828),
      ow = xw(9143);

    function vw(ww) {
      return vw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, vw(ww)
    }

    function Ow(ww, dw) {
      var xw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var sw = Object.getOwnPropertySymbols(ww);
        dw && (sw = sw.filter((function(dw) {
          return Object.getOwnPropertyDescriptor(ww, dw).enumerable
        }))), xw.push.apply(xw, sw)
      }
      return xw
    }

    function Ww(ww) {
      for (var dw = 1; dw < arguments.length; dw++) {
        var xw = null != arguments[dw] ? arguments[dw] : {};
        dw % 2 ? Ow(Object(xw), !0).forEach((function(dw) {
          Sw(ww, dw, xw[dw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(xw)) : Ow(Object(xw)).forEach((function(dw) {
          Object.defineProperty(ww, dw, Object.getOwnPropertyDescriptor(xw, dw))
        }))
      }
      return ww
    }

    function Sw(ww, dw, xw) {
      return (dw = function(ww) {
        var dw = function(ww, dw) {
          if ("object" != vw(ww) || !ww) return ww;
          var xw = ww[Symbol.toPrimitive];
          if (void 0 !== xw) {
            var sw = xw.call(ww, dw || "default");
            if ("object" != vw(sw)) return sw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === dw ? String : Number)(ww)
        }(ww, "string");
        return "symbol" == vw(dw) ? dw : dw + ""
      }(dw)) in ww ? Object.defineProperty(ww, dw, {
        value: xw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[dw] = xw, ww
    }
    var Cw = function(ww) {
      var dw = ww.children,
        xw = ww.formattedGraphicalItems,
        vw = ww.legendWidth,
        Ow = ww.legendContent,
        Sw = (0, ow.j)(dw, sw.b);
      if (!Sw) return null;
      var Cw, Hw = sw.b.defaultProps,
        bw = void 0 !== Hw ? Ww(Ww({}, Hw), Sw.props) : {};
      return Cw = Sw.props && Sw.props.payload ? Sw.props && Sw.props.payload : "children" === Ow ? (xw || []).reduce((function(ww, dw) {
        var xw = dw.item,
          sw = dw.props,
          Kw = sw.sectors || sw.data || [];
        return ww.concat(Kw.map((function(ww) {
          return {
            type: Sw.props.iconType || xw.props.legendType,
            value: ww.name,
            color: ww.fill,
            payload: ww
          }
        })))
      }), []) : (xw || []).map((function(ww) {
        var dw = ww.item,
          xw = dw.type.defaultProps,
          sw = void 0 !== xw ? Ww(Ww({}, xw), dw.props) : {},
          ow = sw.dataKey,
          vw = sw.name,
          Ow = sw.legendType;
        return {
          inactive: sw.hide,
          dataKey: ow,
          type: bw.iconType || Ow || "square",
          color: (0, Kw.T)(dw),
          value: vw || ow,
          payload: sw
        }
      })), Ww(Ww(Ww({}, bw), sw.b.getWithHeight(Sw, vw)), {}, {
        payload: Cw,
        item: Sw
      })
    }
  },
  9679: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow
    });
    var sw = xw(9686),
      Kw = xw.n(sw),
      ow = xw(8979),
      vw = xw.n(ow);

    function Ow(ww, dw, xw) {
      return !0 === dw ? Kw()(ww, xw) : vw()(dw) ? Kw()(ww, dw) : ww
    }
  },
  9175: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Cw,
      f: () => Sw,
      j: () => Ow,
      n: () => Hw,
      p: () => bw
    });
    var sw = xw(66),
      Kw = xw(8809),
      ow = xw.n(Kw);

    function vw(ww) {
      return vw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, vw(ww)
    }
    var Ow = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "ab", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      Ww = ["points", "pathLength"],
      Sw = {
        svg: ["viewBox", "children"],
        polygon: Ww,
        polyline: Ww
      },
      Cw = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      Hw = function(ww, dw) {
        if (!ww || "function" === typeof ww || "boolean" === typeof ww) return null;
        var xw = ww;
        if ((0, sw.isValidElement)(ww) && (xw = ww.props), !ow()(xw)) return null;
        var Kw = {};
        return Object.keys(xw).forEach((function(ww) {
          Cw.includes(ww) && (Kw[ww] = dw || function(dw) {
            return xw[ww](xw, dw)
          })
        })), Kw
      },
      bw = function(ww, dw, xw) {
        if (!ow()(ww) || "object" !== vw(ww)) return null;
        var sw = null;
        return Object.keys(ww).forEach((function(Kw) {
          var ow = ww[Kw];
          Cw.includes(Kw) && "function" === typeof ow && (sw || (sw = {}), sw[Kw] = function(ww, dw, xw) {
            return function(sw) {
              return ww(dw, xw, sw), null
            }
          }(ow, dw, xw))
        })), sw
      }
  },
  9160: (ww, dw) => {
    var xw, sw = Symbol.for("react.element"),
      Kw = Symbol.for("react.portal"),
      ow = Symbol.for("react.fragment"),
      vw = Symbol.for("react.strict_mode"),
      Ow = Symbol.for("react.profiler"),
      Ww = Symbol.for("react.provider"),
      Sw = Symbol.for("react.context"),
      Cw = Symbol.for("react.server_context"),
      Hw = Symbol.for("react.forward_ref"),
      bw = Symbol.for("react.suspense"),
      mw = Symbol.for("react.suspense_list"),
      Dw = Symbol.for("react.memo"),
      Yw = Symbol.for("react.lazy"),
      tw = Symbol.for("react.offscreen");

    function Mw(ww) {
      if ("object" === typeof ww && null !== ww) {
        var dw = ww.$$typeof;
        switch (dw) {
          case sw:
            switch (ww = ww.type) {
              case ow:
              case Ow:
              case vw:
              case bw:
              case mw:
                return ww;
              default:
                switch (ww = ww && ww.$$typeof) {
                  case Cw:
                  case Sw:
                  case Hw:
                  case Yw:
                  case Dw:
                  case Ww:
                    return ww;
                  default:
                    return dw
                }
            }
          case Kw:
            return dw
        }
      }
    }
    xw = Symbol.for("react.module.reference"), dw.isFragment = function(ww) {
      return Mw(ww) === ow
    }
  },
  9152: (ww, dw, xw) => {
    ww.exports = xw(9160)
  },
  8788: (ww, dw, xw) => {
    function sw(ww) {
      var dw, xw, Kw = "";
      if ("string" == typeof ww || "number" == typeof ww) Kw += ww;
      else if ("object" == typeof ww)
        if (Array.isArray(ww)) {
          var ow = ww.length;
          for (dw = 0; dw < ow; dw++) ww[dw] && (xw = sw(ww[dw])) && (Kw && (Kw += " "), Kw += xw)
        } else
          for (xw in ww) ww[xw] && (Kw && (Kw += " "), Kw += xw);
      return Kw
    }
    xw.d(dw, {
      c: () => Kw
    });
    const Kw = function() {
      for (var ww, dw, xw = 0, Kw = "", ow = arguments.length; xw < ow; xw++)(ww = arguments[xw]) && (dw = sw(ww)) && (Kw && (Kw += " "), Kw += dw);
      return Kw
    }
  },
  9832: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow,
      f: () => Ow
    });
    var sw = xw(9841),
      Kw = xw(9848);

    function ow() {
      var ww, dw, xw = (0, Kw.b)().unknown(void 0),
        vw = xw.domain,
        Ow = xw.range,
        Ww = 0,
        Sw = 1,
        Cw = !1,
        Hw = 0,
        bw = 0,
        mw = .5;

      function Dw() {
        var xw = vw().length,
          sw = Sw < Ww,
          Kw = sw ? Sw : Ww,
          ow = sw ? Ww : Sw;
        ww = (ow - Kw) / Math.max(1, xw - Hw + 2 * bw), Cw && (ww = Math.floor(ww)), Kw += (ow - Kw - ww * (xw - Hw)) * mw, dw = ww * (1 - Hw), Cw && (Kw = Math.round(Kw), dw = Math.round(dw));
        var Dw = function(ww, dw, xw) {
          ww = +ww, dw = +dw, xw = (Kw = arguments.length) < 2 ? (dw = ww, ww = 0, 1) : Kw < 3 ? 1 : +xw;
          for (var sw = -1, Kw = 0 | Math.max(0, Math.ceil((dw - ww) / xw)), ow = new Array(Kw); ++sw < Kw;) ow[sw] = ww + sw * xw;
          return ow
        }(xw).map((function(dw) {
          return Kw + ww * dw
        }));
        return Ow(sw ? Dw.reverse() : Dw)
      }
      return delete xw.unknown, xw.domain = function(ww) {
        return arguments.length ? (vw(ww), Dw()) : vw()
      }, xw.range = function(ww) {
        return arguments.length ? ([Ww, Sw] = ww, Ww = +Ww, Sw = +Sw, Dw()) : [Ww, Sw]
      }, xw.rangeRound = function(ww) {
        return [Ww, Sw] = ww, Ww = +Ww, Sw = +Sw, Cw = !0, Dw()
      }, xw.bandwidth = function() {
        return dw
      }, xw.step = function() {
        return ww
      }, xw.round = function(ww) {
        return arguments.length ? (Cw = !!ww, Dw()) : Cw
      }, xw.padding = function(ww) {
        return arguments.length ? (Hw = Math.min(1, bw = +ww), Dw()) : Hw
      }, xw.paddingInner = function(ww) {
        return arguments.length ? (Hw = Math.min(1, ww), Dw()) : Hw
      }, xw.paddingOuter = function(ww) {
        return arguments.length ? (bw = +ww, Dw()) : bw
      }, xw.align = function(ww) {
        return arguments.length ? (mw = Math.max(0, Math.min(1, ww)), Dw()) : mw
      }, xw.copy = function() {
        return ow(vw(), [Ww, Sw]).round(Cw).paddingInner(Hw).paddingOuter(bw).align(mw)
      }, sw.f.apply(Dw(), arguments)
    }

    function vw(ww) {
      var dw = ww.copy;
      return ww.padding = ww.paddingOuter, delete ww.paddingInner, delete ww.paddingOuter, ww.copy = function() {
        return vw(dw())
      }, ww
    }

    function Ow() {
      return vw(ow.apply(null, arguments).paddingInner(1))
    }
  },
  9841: (ww, dw, xw) => {
    function sw(ww, dw) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(ww);
          break;
        default:
          this.range(dw).domain(ww)
      }
      return this
    }

    function Kw(ww, dw) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof ww ? this.interpolator(ww) : this.range(ww);
          break;
        default:
          this.domain(ww), "function" === typeof dw ? this.interpolator(dw) : this.range(dw)
      }
      return this
    }
    xw.d(dw, {
      e: () => Kw,
      f: () => sw
    })
  },
  9848: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Cw,
      c: () => Sw
    });
    class sw extends Map {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ow;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: dw
            }
          }), null != ww)
          for (const [xw, sw] of ww) this.set(xw, sw)
      }
      get(ww) {
        return super.get(Kw(this, ww))
      }
      has(ww) {
        return super.has(Kw(this, ww))
      }
      set(ww, dw) {
        return super.set(ow(this, ww), dw)
      }
      delete(ww) {
        return super.delete(vw(this, ww))
      }
    }
    Set;

    function Kw(ww, dw) {
      let {
        _intern: xw,
        _key: sw
      } = ww;
      const Kw = sw(dw);
      return xw.has(Kw) ? xw.get(Kw) : dw
    }

    function ow(ww, dw) {
      let {
        _intern: xw,
        _key: sw
      } = ww;
      const Kw = sw(dw);
      return xw.has(Kw) ? xw.get(Kw) : (xw.set(Kw, dw), dw)
    }

    function vw(ww, dw) {
      let {
        _intern: xw,
        _key: sw
      } = ww;
      const Kw = sw(dw);
      return xw.has(Kw) && (dw = xw.get(Kw), xw.delete(Kw)), dw
    }

    function Ow(ww) {
      return null !== ww && "object" === typeof ww ? ww.valueOf() : ww
    }
    var Ww = xw(9841);
    const Sw = Symbol("implicit");

    function Cw() {
      var ww = new sw,
        dw = [],
        xw = [],
        Kw = Sw;

      function ow(sw) {
        let ow = ww.get(sw);
        if (void 0 === ow) {
          if (Kw !== Sw) return Kw;
          ww.set(sw, ow = dw.push(sw) - 1)
        }
        return xw[ow % xw.length]
      }
      return ow.domain = function(xw) {
        if (!arguments.length) return dw.slice();
        dw = [], ww = new sw;
        for (const sw of xw) ww.has(sw) || ww.set(sw, dw.push(sw) - 1);
        return ow
      }, ow.range = function(ww) {
        return arguments.length ? (xw = Array.from(ww), ow) : xw.slice()
      }, ow.unknown = function(ww) {
        return arguments.length ? (Kw = ww, ow) : Kw
      }, ow.copy = function() {
        return Cw(dw, xw).unknown(Kw)
      }, Ww.f.apply(ow, arguments), ow
    }
  },
  9915: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw
    });
    Array.prototype.slice;

    function sw(ww) {
      return "object" === typeof ww && "length" in ww ? ww : Array.from(ww)
    }
  },
  9795: (ww, dw, xw) => {
    function sw(ww) {
      return function() {
        return ww
      }
    }
    xw.d(dw, {
      e: () => sw
    })
  },
  9798: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Sw
    });
    const sw = Math.PI,
      Kw = 2 * sw,
      ow = 1e-6,
      vw = Kw - ow;

    function Ow(ww) {
      this._ += ww[0];
      for (let dw = 1, xw = ww.length; dw < xw; ++dw) this._ += arguments[dw] + ww[dw]
    }
    class Ww {
      constructor(ww) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == ww ? Ow : function(ww) {
          let dw = Math.floor(ww);
          if (!(dw >= 0)) throw new Error(`invalid digits: ${ww}`);
          if (dw > 15) return Ow;
          const xw = 10 ** dw;
          return function(ww) {
            this._ += ww[0];
            for (let dw = 1, sw = ww.length; dw < sw; ++dw) this._ += Math.round(arguments[dw] * xw) / xw + ww[dw]
          }
        }(ww)
      }
      moveTo(ww, dw) {
        this._append`M${this._x0=this._x1=+ww},${this._y0=this._y1=+dw}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(ww, dw) {
        this._append`L${this._x1=+ww},${this._y1=+dw}`
      }
      quadraticCurveTo(ww, dw, xw, sw) {
        this._append`Q${+ww},${+dw},${this._x1=+xw},${this._y1=+sw}`
      }
      bezierCurveTo(ww, dw, xw, sw, Kw, ow) {
        this._append`C${+ww},${+dw},${+xw},${+sw},${this._x1=+Kw},${this._y1=+ow}`
      }
      arcTo(ww, dw, xw, Kw, vw) {
        if (ww = +ww, dw = +dw, xw = +xw, Kw = +Kw, (vw = +vw) < 0) throw new Error(`negative radius: ${vw}`);
        let Ow = this._x1,
          Ww = this._y1,
          Sw = xw - ww,
          Cw = Kw - dw,
          Hw = Ow - ww,
          bw = Ww - dw,
          mw = Hw * Hw + bw * bw;
        if (null === this._x1) this._append`M${this._x1=ww},${this._y1=dw}`;
        else if (mw > ow)
          if (Math.abs(bw * Sw - Cw * Hw) > ow && vw) {
            let Dw = xw - Ow,
              Yw = Kw - Ww,
              tw = Sw * Sw + Cw * Cw,
              Mw = Dw * Dw + Yw * Yw,
              nw = Math.sqrt(tw),
              Vw = Math.sqrt(mw),
              Iw = vw * Math.tan((sw - Math.acos((tw + mw - Mw) / (2 * nw * Vw))) / 2),
              Nw = Iw / Vw,
              Pw = Iw / nw;
            Math.abs(Nw - 1) > ow && this._append`L${ww+Nw*Hw},${dw+Nw*bw}`, this._append`A${vw},${vw},0,0,${+(bw*Dw>Hw*Yw)},${this._x1=ww+Pw*Sw},${this._y1=dw+Pw*Cw}`
          } else this._append`L${this._x1=ww},${this._y1=dw}`;
        else;
      }
      arc(ww, dw, xw, Ow, Ww, Sw) {
        if (ww = +ww, dw = +dw, Sw = !!Sw, (xw = +xw) < 0) throw new Error(`negative radius: ${xw}`);
        let Cw = xw * Math.cos(Ow),
          Hw = xw * Math.sin(Ow),
          bw = ww + Cw,
          mw = dw + Hw,
          Dw = 1 ^ Sw,
          Yw = Sw ? Ow - Ww : Ww - Ow;
        null === this._x1 ? this._append`M${bw},${mw}` : (Math.abs(this._x1 - bw) > ow || Math.abs(this._y1 - mw) > ow) && this._append`L${bw},${mw}`, xw && (Yw < 0 && (Yw = Yw % Kw + Kw), Yw > vw ? this._append`A${xw},${xw},0,1,${Dw},${ww-Cw},${dw-Hw}A${xw},${xw},0,1,${Dw},${this._x1=bw},${this._y1=mw}` : Yw > ow && this._append`A${xw},${xw},0,${+(Yw>=sw)},${Dw},${this._x1=ww+xw*Math.cos(Ww)},${this._y1=dw+xw*Math.sin(Ww)}`)
      }
      rect(ww, dw, xw, sw) {
        this._append`M${this._x0=this._x1=+ww},${this._y0=this._y1=+dw}h${xw=+xw}v${+sw}h${-xw}Z`
      }
      toString() {
        return this._
      }
    }

    function Sw(ww) {
      let dw = 3;
      return ww.digits = function(xw) {
        if (!arguments.length) return dw;
        if (null == xw) dw = null;
        else {
          const ww = Math.floor(xw);
          if (!(ww >= 0)) throw new RangeError(`invalid digits: ${xw}`);
          dw = ww
        }
        return ww
      }, () => new Ww(dw)
    }
    Ww.prototype
  },
  9650: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow
    });
    var sw = !0,
      Kw = "Invariant failed";

    function ow(ww, dw) {
      if (!ww) {
        if (sw) throw new Error(Kw);
        var xw = "function" === typeof dw ? dw() : dw,
          ow = xw ? "".concat(Kw, ": ").concat(xw) : Kw;
        throw new Error(ow)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);