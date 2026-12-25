/*! For license information please see bh5xp.156.b3c5c081.chunk.js.LICENSE.txt */
export const id = 156;
export const ids = [156];
export const modules = {
  9502: function(tt, rt, Bt) {
    var kt;
    ! function() {
      var St, Nt = 1e9,
        gt = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        Lt = !0,
        Yt = "[DecimalError] ",
        Dt = Yt + "Invalid argument: ",
        dt = Yt + "Exponent out of range: ",
        xt = Math.floor,
        nt = Math.pow,
        Ut = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        Mt = 1e7,
        it = 9007199254740991,
        Wt = xt(1286742750677284.5),
        ft = {};

      function Kt(tt, rt) {
        var Bt, kt, St, Nt, gt, Yt, Dt, dt, xt = tt.constructor,
          nt = xt.precision;
        if (!tt.s || !rt.s) return rt.s || (rt = new xt(tt)), Lt ? bt(rt, nt) : rt;
        if (Dt = tt.d, dt = rt.d, gt = tt.e, St = rt.e, Dt = Dt.slice(), Nt = gt - St) {
          for (Nt < 0 ? (kt = Dt, Nt = -Nt, Yt = dt.length) : (kt = dt, St = gt, Yt = Dt.length), Nt > (Yt = (gt = Math.ceil(nt / 7)) > Yt ? gt + 1 : Yt + 1) && (Nt = Yt, kt.length = 1), kt.reverse(); Nt--;) kt.push(0);
          kt.reverse()
        }
        for ((Yt = Dt.length) - (Nt = dt.length) < 0 && (Nt = Yt, kt = dt, dt = Dt, Dt = kt), Bt = 0; Nt;) Bt = (Dt[--Nt] = Dt[Nt] + dt[Nt] + Bt) / Mt | 0, Dt[Nt] %= Mt;
        for (Bt && (Dt.unshift(Bt), ++St), Yt = Dt.length; 0 == Dt[--Yt];) Dt.pop();
        return rt.d = Dt, rt.e = St, Lt ? bt(rt, nt) : rt
      }

      function Zt(tt, rt, Bt) {
        if (tt !== ~~tt || tt < rt || tt > Bt) throw Error(Dt + tt)
      }

      function Xt(tt) {
        var rt, Bt, kt, St = tt.length - 1,
          Nt = "",
          gt = tt[0];
        if (St > 0) {
          for (Nt += gt, rt = 1; rt < St; rt++)(Bt = 7 - (kt = tt[rt] + "").length) && (Nt += jt(Bt)), Nt += kt;
          (Bt = 7 - (kt = (gt = tt[rt]) + "").length) && (Nt += jt(Bt))
        } else if (0 === gt) return "0";
        for (; gt % 10 === 0;) gt /= 10;
        return Nt + gt
      }
      ft.absoluteValue = ft.abs = function() {
        var tt = new this.constructor(this);
        return tt.s && (tt.s = 1), tt
      }, ft.comparedTo = ft.cmp = function(tt) {
        var rt, Bt, kt, St, Nt = this;
        if (tt = new Nt.constructor(tt), Nt.s !== tt.s) return Nt.s || -tt.s;
        if (Nt.e !== tt.e) return Nt.e > tt.e ^ Nt.s < 0 ? 1 : -1;
        for (rt = 0, Bt = (kt = Nt.d.length) < (St = tt.d.length) ? kt : St; rt < Bt; ++rt)
          if (Nt.d[rt] !== tt.d[rt]) return Nt.d[rt] > tt.d[rt] ^ Nt.s < 0 ? 1 : -1;
        return kt === St ? 0 : kt > St ^ Nt.s < 0 ? 1 : -1
      }, ft.decimalPlaces = ft.dp = function() {
        var tt = this,
          rt = tt.d.length - 1,
          Bt = 7 * (rt - tt.e);
        if (rt = tt.d[rt])
          for (; rt % 10 == 0; rt /= 10) Bt--;
        return Bt < 0 ? 0 : Bt
      }, ft.dividedBy = ft.div = function(tt) {
        return Qt(this, new this.constructor(tt))
      }, ft.dividedToIntegerBy = ft.idiv = function(tt) {
        var rt = this.constructor;
        return bt(Qt(this, new rt(tt), 0, 1), rt.precision)
      }, ft.equals = ft.eq = function(tt) {
        return !this.cmp(tt)
      }, ft.exponent = function() {
        return ht(this)
      }, ft.greaterThan = ft.gt = function(tt) {
        return this.cmp(tt) > 0
      }, ft.greaterThanOrEqualTo = ft.gte = function(tt) {
        return this.cmp(tt) >= 0
      }, ft.isInteger = ft.isint = function() {
        return this.e > this.d.length - 2
      }, ft.isNegative = ft.isneg = function() {
        return this.s < 0
      }, ft.isPositive = ft.ispos = function() {
        return this.s > 0
      }, ft.isZero = function() {
        return 0 === this.s
      }, ft.lessThan = ft.lt = function(tt) {
        return this.cmp(tt) < 0
      }, ft.lessThanOrEqualTo = ft.lte = function(tt) {
        return this.cmp(tt) < 1
      }, ft.logarithm = ft.log = function(tt) {
        var rt, Bt = this,
          kt = Bt.constructor,
          Nt = kt.precision,
          gt = Nt + 5;
        if (void 0 === tt) tt = new kt(10);
        else if ((tt = new kt(tt)).s < 1 || tt.eq(St)) throw Error(Yt + "NaN");
        if (Bt.s < 1) throw Error(Yt + (Bt.s ? "NaN" : "-Infinity"));
        return Bt.eq(St) ? new kt(0) : (Lt = !1, rt = Qt(Pt(Bt, gt), Pt(tt, gt), gt), Lt = !0, bt(rt, Nt))
      }, ft.minus = ft.sub = function(tt) {
        var rt = this;
        return tt = new rt.constructor(tt), rt.s == tt.s ? mt(rt, tt) : Kt(rt, (tt.s = -tt.s, tt))
      }, ft.modulo = ft.mod = function(tt) {
        var rt, Bt = this,
          kt = Bt.constructor,
          St = kt.precision;
        if (!(tt = new kt(tt)).s) throw Error(Yt + "NaN");
        return Bt.s ? (Lt = !1, rt = Qt(Bt, tt, 0, 1).times(tt), Lt = !0, Bt.minus(rt)) : bt(new kt(Bt), St)
      }, ft.naturalExponential = ft.exp = function() {
        return wt(this)
      }, ft.naturalLogarithm = ft.ln = function() {
        return Pt(this)
      }, ft.negated = ft.neg = function() {
        var tt = new this.constructor(this);
        return tt.s = -tt.s || 0, tt
      }, ft.plus = ft.add = function(tt) {
        var rt = this;
        return tt = new rt.constructor(tt), rt.s == tt.s ? Kt(rt, tt) : mt(rt, (tt.s = -tt.s, tt))
      }, ft.precision = ft.sd = function(tt) {
        var rt, Bt, kt, St = this;
        if (void 0 !== tt && tt !== !!tt && 1 !== tt && 0 !== tt) throw Error(Dt + tt);
        if (rt = ht(St) + 1, Bt = 7 * (kt = St.d.length - 1) + 1, kt = St.d[kt]) {
          for (; kt % 10 == 0; kt /= 10) Bt--;
          for (kt = St.d[0]; kt >= 10; kt /= 10) Bt++
        }
        return tt && rt > Bt ? rt : Bt
      }, ft.squareRoot = ft.sqrt = function() {
        var tt, rt, Bt, kt, St, Nt, gt, Dt = this,
          dt = Dt.constructor;
        if (Dt.s < 1) {
          if (!Dt.s) return new dt(0);
          throw Error(Yt + "NaN")
        }
        for (tt = ht(Dt), Lt = !1, 0 == (St = Math.sqrt(+Dt)) || St == 1 / 0 ? (((rt = Xt(Dt.d)).length + tt) % 2 == 0 && (rt += "0"), St = Math.sqrt(rt), tt = xt((tt + 1) / 2) - (tt < 0 || tt % 2), kt = new dt(rt = St == 1 / 0 ? "1e" + tt : (rt = St.toExponential()).slice(0, rt.indexOf("e") + 1) + tt)) : kt = new dt(St.toString()), St = gt = (Bt = dt.precision) + 3;;)
          if (kt = (Nt = kt).plus(Qt(Dt, Nt, gt + 2)).times(.5), Xt(Nt.d).slice(0, gt) === (rt = Xt(kt.d)).slice(0, gt)) {
            if (rt = rt.slice(gt - 3, gt + 1), St == gt && "4999" == rt) {
              if (bt(Nt, Bt + 1, 0), Nt.times(Nt).eq(Dt)) {
                kt = Nt;
                break
              }
            } else if ("9999" != rt) break;
            gt += 4
          } return Lt = !0, bt(kt, Bt)
      }, ft.times = ft.mul = function(tt) {
        var rt, Bt, kt, St, Nt, gt, Yt, Dt, dt, xt = this,
          nt = xt.constructor,
          Ut = xt.d,
          it = (tt = new nt(tt)).d;
        if (!xt.s || !tt.s) return new nt(0);
        for (tt.s *= xt.s, Bt = xt.e + tt.e, (Dt = Ut.length) < (dt = it.length) && (Nt = Ut, Ut = it, it = Nt, gt = Dt, Dt = dt, dt = gt), Nt = [], kt = gt = Dt + dt; kt--;) Nt.push(0);
        for (kt = dt; --kt >= 0;) {
          for (rt = 0, St = Dt + kt; St > kt;) Yt = Nt[St] + it[kt] * Ut[St - kt - 1] + rt, Nt[St--] = Yt % Mt | 0, rt = Yt / Mt | 0;
          Nt[St] = (Nt[St] + rt) % Mt | 0
        }
        for (; !Nt[--gt];) Nt.pop();
        return rt ? ++Bt : Nt.shift(), tt.d = Nt, tt.e = Bt, Lt ? bt(tt, nt.precision) : tt
      }, ft.toDecimalPlaces = ft.todp = function(tt, rt) {
        var Bt = this,
          kt = Bt.constructor;
        return Bt = new kt(Bt), void 0 === tt ? Bt : (Zt(tt, 0, Nt), void 0 === rt ? rt = kt.rounding : Zt(rt, 0, 8), bt(Bt, tt + ht(Bt) + 1, rt))
      }, ft.toExponential = function(tt, rt) {
        var Bt, kt = this,
          St = kt.constructor;
        return void 0 === tt ? Bt = yt(kt, !0) : (Zt(tt, 0, Nt), void 0 === rt ? rt = St.rounding : Zt(rt, 0, 8), Bt = yt(kt = bt(new St(kt), tt + 1, rt), !0, tt + 1)), Bt
      }, ft.toFixed = function(tt, rt) {
        var Bt, kt, St = this,
          gt = St.constructor;
        return void 0 === tt ? yt(St) : (Zt(tt, 0, Nt), void 0 === rt ? rt = gt.rounding : Zt(rt, 0, 8), Bt = yt((kt = bt(new gt(St), tt + ht(St) + 1, rt)).abs(), !1, tt + ht(kt) + 1), St.isneg() && !St.isZero() ? "-" + Bt : Bt)
      }, ft.toInteger = ft.toint = function() {
        var tt = this,
          rt = tt.constructor;
        return bt(new rt(tt), ht(tt) + 1, rt.rounding)
      }, ft.toNumber = function() {
        return +this
      }, ft.toPower = ft.pow = function(tt) {
        var rt, Bt, kt, Nt, gt, Dt, dt = this,
          nt = dt.constructor,
          Ut = +(tt = new nt(tt));
        if (!tt.s) return new nt(St);
        if (!(dt = new nt(dt)).s) {
          if (tt.s < 1) throw Error(Yt + "Infinity");
          return dt
        }
        if (dt.eq(St)) return dt;
        if (kt = nt.precision, tt.eq(St)) return bt(dt, kt);
        if (Dt = (rt = tt.e) >= (Bt = tt.d.length - 1), gt = dt.s, Dt) {
          if ((Bt = Ut < 0 ? -Ut : Ut) <= it) {
            for (Nt = new nt(St), rt = Math.ceil(kt / 7 + 4), Lt = !1; Bt % 2 && Ft((Nt = Nt.times(dt)).d, rt), 0 !== (Bt = xt(Bt / 2));) Ft((dt = dt.times(dt)).d, rt);
            return Lt = !0, tt.s < 0 ? new nt(St).div(Nt) : bt(Nt, kt)
          }
        } else if (gt < 0) throw Error(Yt + "NaN");
        return gt = gt < 0 && 1 & tt.d[Math.max(rt, Bt)] ? -1 : 1, dt.s = 1, Lt = !1, Nt = tt.times(Pt(dt, kt + 12)), Lt = !0, (Nt = wt(Nt)).s = gt, Nt
      }, ft.toPrecision = function(tt, rt) {
        var Bt, kt, St = this,
          gt = St.constructor;
        return void 0 === tt ? kt = yt(St, (Bt = ht(St)) <= gt.toExpNeg || Bt >= gt.toExpPos) : (Zt(tt, 1, Nt), void 0 === rt ? rt = gt.rounding : Zt(rt, 0, 8), kt = yt(St = bt(new gt(St), tt, rt), tt <= (Bt = ht(St)) || Bt <= gt.toExpNeg, tt)), kt
      }, ft.toSignificantDigits = ft.tosd = function(tt, rt) {
        var Bt = this.constructor;
        return void 0 === tt ? (tt = Bt.precision, rt = Bt.rounding) : (Zt(tt, 1, Nt), void 0 === rt ? rt = Bt.rounding : Zt(rt, 0, 8)), bt(new Bt(this), tt, rt)
      }, ft.toString = ft.valueOf = ft.val = ft.toJSON = function() {
        var tt = this,
          rt = ht(tt),
          Bt = tt.constructor;
        return yt(tt, rt <= Bt.toExpNeg || rt >= Bt.toExpPos)
      };
      var Qt = function() {
        function tt(tt, rt) {
          var Bt, kt = 0,
            St = tt.length;
          for (tt = tt.slice(); St--;) Bt = tt[St] * rt + kt, tt[St] = Bt % Mt | 0, kt = Bt / Mt | 0;
          return kt && tt.unshift(kt), tt
        }

        function rt(tt, rt, Bt, kt) {
          var St, Nt;
          if (Bt != kt) Nt = Bt > kt ? 1 : -1;
          else
            for (St = Nt = 0; St < Bt; St++)
              if (tt[St] != rt[St]) {
                Nt = tt[St] > rt[St] ? 1 : -1;
                break
              } return Nt
        }

        function Bt(tt, rt, Bt) {
          for (var kt = 0; Bt--;) tt[Bt] -= kt, kt = tt[Bt] < rt[Bt] ? 1 : 0, tt[Bt] = kt * Mt + tt[Bt] - rt[Bt];
          for (; !tt[0] && tt.length > 1;) tt.shift()
        }
        return function(kt, St, Nt, gt) {
          var Lt, Dt, dt, xt, nt, Ut, it, Wt, ft, Kt, Zt, Xt, Qt, wt, Ot, jt, Pt, ct, mt = kt.constructor,
            yt = kt.s == St.s ? 1 : -1,
            Ft = kt.d,
            pt = St.d;
          if (!kt.s) return new mt(kt);
          if (!St.s) throw Error(Yt + "Division by zero");
          for (Dt = kt.e - St.e, Pt = pt.length, Ot = Ft.length, Wt = (it = new mt(yt)).d = [], dt = 0; pt[dt] == (Ft[dt] || 0);) ++dt;
          if (pt[dt] > (Ft[dt] || 0) && --Dt, (Xt = null == Nt ? Nt = mt.precision : gt ? Nt + (ht(kt) - ht(St)) + 1 : Nt) < 0) return new mt(0);
          if (Xt = Xt / 7 + 2 | 0, dt = 0, 1 == Pt)
            for (xt = 0, pt = pt[0], Xt++;
              (dt < Ot || xt) && Xt--; dt++) Qt = xt * Mt + (Ft[dt] || 0), Wt[dt] = Qt / pt | 0, xt = Qt % pt | 0;
          else {
            for ((xt = Mt / (pt[0] + 1) | 0) > 1 && (pt = tt(pt, xt), Ft = tt(Ft, xt), Pt = pt.length, Ot = Ft.length), wt = Pt, Kt = (ft = Ft.slice(0, Pt)).length; Kt < Pt;) ft[Kt++] = 0;
            (ct = pt.slice()).unshift(0), jt = pt[0], pt[1] >= Mt / 2 && ++jt;
            do {
              xt = 0, (Lt = rt(pt, ft, Pt, Kt)) < 0 ? (Zt = ft[0], Pt != Kt && (Zt = Zt * Mt + (ft[1] || 0)), (xt = Zt / jt | 0) > 1 ? (xt >= Mt && (xt = Mt - 1), 1 == (Lt = rt(nt = tt(pt, xt), ft, Ut = nt.length, Kt = ft.length)) && (xt--, Bt(nt, Pt < Ut ? ct : pt, Ut))) : (0 == xt && (Lt = xt = 1), nt = pt.slice()), (Ut = nt.length) < Kt && nt.unshift(0), Bt(ft, nt, Kt), -1 == Lt && (Lt = rt(pt, ft, Pt, Kt = ft.length)) < 1 && (xt++, Bt(ft, Pt < Kt ? ct : pt, Kt)), Kt = ft.length) : 0 === Lt && (xt++, ft = [0]), Wt[dt++] = xt, Lt && ft[0] ? ft[Kt++] = Ft[wt] || 0 : (ft = [Ft[wt]], Kt = 1)
            } while ((wt++ < Ot || void 0 !== ft[0]) && Xt--)
          }
          return Wt[0] || Wt.shift(), it.e = Dt, bt(it, gt ? Nt + ht(it) + 1 : Nt)
        }
      }();

      function wt(tt, rt) {
        var Bt, kt, Nt, gt, Yt, Dt = 0,
          xt = 0,
          Ut = tt.constructor,
          Mt = Ut.precision;
        if (ht(tt) > 16) throw Error(dt + ht(tt));
        if (!tt.s) return new Ut(St);
        for (null == rt ? (Lt = !1, Yt = Mt) : Yt = rt, gt = new Ut(.03125); tt.abs().gte(.1);) tt = tt.times(gt), xt += 5;
        for (Yt += Math.log(nt(2, xt)) / Math.LN10 * 2 + 5 | 0, Bt = kt = Nt = new Ut(St), Ut.precision = Yt;;) {
          if (kt = bt(kt.times(tt), Yt), Bt = Bt.times(++Dt), Xt((gt = Nt.plus(Qt(kt, Bt, Yt))).d).slice(0, Yt) === Xt(Nt.d).slice(0, Yt)) {
            for (; xt--;) Nt = bt(Nt.times(Nt), Yt);
            return Ut.precision = Mt, null == rt ? (Lt = !0, bt(Nt, Mt)) : Nt
          }
          Nt = gt
        }
      }

      function ht(tt) {
        for (var rt = 7 * tt.e, Bt = tt.d[0]; Bt >= 10; Bt /= 10) rt++;
        return rt
      }

      function Ot(tt, rt, Bt) {
        if (rt > tt.LN10.sd()) throw Lt = !0, Bt && (tt.precision = Bt), Error(Yt + "LN10 precision limit exceeded");
        return bt(new tt(tt.LN10), rt)
      }

      function jt(tt) {
        for (var rt = ""; tt--;) rt += "0";
        return rt
      }

      function Pt(tt, rt) {
        var Bt, kt, Nt, gt, Dt, dt, xt, nt, Ut, Mt = 1,
          it = tt,
          Wt = it.d,
          ft = it.constructor,
          Kt = ft.precision;
        if (it.s < 1) throw Error(Yt + (it.s ? "NaN" : "-Infinity"));
        if (it.eq(St)) return new ft(0);
        if (null == rt ? (Lt = !1, nt = Kt) : nt = rt, it.eq(10)) return null == rt && (Lt = !0), Ot(ft, nt);
        if (nt += 10, ft.precision = nt, kt = (Bt = Xt(Wt)).charAt(0), gt = ht(it), !(Math.abs(gt) < 15e14)) return xt = Ot(ft, nt + 2, Kt).times(gt + ""), it = Pt(new ft(kt + "." + Bt.slice(1)), nt - 10).plus(xt), ft.precision = Kt, null == rt ? (Lt = !0, bt(it, Kt)) : it;
        for (; kt < 7 && 1 != kt || 1 == kt && Bt.charAt(1) > 3;) kt = (Bt = Xt((it = it.times(tt)).d)).charAt(0), Mt++;
        for (gt = ht(it), kt > 1 ? (it = new ft("0." + Bt), gt++) : it = new ft(kt + "." + Bt.slice(1)), dt = Dt = it = Qt(it.minus(St), it.plus(St), nt), Ut = bt(it.times(it), nt), Nt = 3;;) {
          if (Dt = bt(Dt.times(Ut), nt), Xt((xt = dt.plus(Qt(Dt, new ft(Nt), nt))).d).slice(0, nt) === Xt(dt.d).slice(0, nt)) return dt = dt.times(2), 0 !== gt && (dt = dt.plus(Ot(ft, nt + 2, Kt).times(gt + ""))), dt = Qt(dt, new ft(Mt), nt), ft.precision = Kt, null == rt ? (Lt = !0, bt(dt, Kt)) : dt;
          dt = xt, Nt += 2
        }
      }

      function ct(tt, rt) {
        var Bt, kt, St;
        for ((Bt = rt.indexOf(".")) > -1 && (rt = rt.replace(".", "")), (kt = rt.search(/e/i)) > 0 ? (Bt < 0 && (Bt = kt), Bt += +rt.slice(kt + 1), rt = rt.substring(0, kt)) : Bt < 0 && (Bt = rt.length), kt = 0; 48 === rt.charCodeAt(kt);) ++kt;
        for (St = rt.length; 48 === rt.charCodeAt(St - 1);) --St;
        if (rt = rt.slice(kt, St)) {
          if (St -= kt, Bt = Bt - kt - 1, tt.e = xt(Bt / 7), tt.d = [], kt = (Bt + 1) % 7, Bt < 0 && (kt += 7), kt < St) {
            for (kt && tt.d.push(+rt.slice(0, kt)), St -= 7; kt < St;) tt.d.push(+rt.slice(kt, kt += 7));
            kt = 7 - (rt = rt.slice(kt)).length
          } else kt -= St;
          for (; kt--;) rt += "0";
          if (tt.d.push(+rt), Lt && (tt.e > Wt || tt.e < -Wt)) throw Error(dt + Bt)
        } else tt.s = 0, tt.e = 0, tt.d = [0];
        return tt
      }

      function bt(tt, rt, Bt) {
        var kt, St, Nt, gt, Yt, Dt, Ut, it, ft = tt.d;
        for (gt = 1, Nt = ft[0]; Nt >= 10; Nt /= 10) gt++;
        if ((kt = rt - gt) < 0) kt += 7, St = rt, Ut = ft[it = 0];
        else {
          if ((it = Math.ceil((kt + 1) / 7)) >= (Nt = ft.length)) return tt;
          for (Ut = Nt = ft[it], gt = 1; Nt >= 10; Nt /= 10) gt++;
          St = (kt %= 7) - 7 + gt
        }
        if (void 0 !== Bt && (Yt = Ut / (Nt = nt(10, gt - St - 1)) % 10 | 0, Dt = rt < 0 || void 0 !== ft[it + 1] || Ut % Nt, Dt = Bt < 4 ? (Yt || Dt) && (0 == Bt || Bt == (tt.s < 0 ? 3 : 2)) : Yt > 5 || 5 == Yt && (4 == Bt || Dt || 6 == Bt && (kt > 0 ? St > 0 ? Ut / nt(10, gt - St) : 0 : ft[it - 1]) % 10 & 1 || Bt == (tt.s < 0 ? 8 : 7))), rt < 1 || !ft[0]) return Dt ? (Nt = ht(tt), ft.length = 1, rt = rt - Nt - 1, ft[0] = nt(10, (7 - rt % 7) % 7), tt.e = xt(-rt / 7) || 0) : (ft.length = 1, ft[0] = tt.e = tt.s = 0), tt;
        if (0 == kt ? (ft.length = it, Nt = 1, it--) : (ft.length = it + 1, Nt = nt(10, 7 - kt), ft[it] = St > 0 ? (Ut / nt(10, gt - St) % nt(10, St) | 0) * Nt : 0), Dt)
          for (;;) {
            if (0 == it) {
              (ft[0] += Nt) == Mt && (ft[0] = 1, ++tt.e);
              break
            }
            if (ft[it] += Nt, ft[it] != Mt) break;
            ft[it--] = 0, Nt = 1
          }
        for (kt = ft.length; 0 === ft[--kt];) ft.pop();
        if (Lt && (tt.e > Wt || tt.e < -Wt)) throw Error(dt + ht(tt));
        return tt
      }

      function mt(tt, rt) {
        var Bt, kt, St, Nt, gt, Yt, Dt, dt, xt, nt, Ut = tt.constructor,
          it = Ut.precision;
        if (!tt.s || !rt.s) return rt.s ? rt.s = -rt.s : rt = new Ut(tt), Lt ? bt(rt, it) : rt;
        if (Dt = tt.d, nt = rt.d, kt = rt.e, dt = tt.e, Dt = Dt.slice(), gt = dt - kt) {
          for ((xt = gt < 0) ? (Bt = Dt, gt = -gt, Yt = nt.length) : (Bt = nt, kt = dt, Yt = Dt.length), gt > (St = Math.max(Math.ceil(it / 7), Yt) + 2) && (gt = St, Bt.length = 1), Bt.reverse(), St = gt; St--;) Bt.push(0);
          Bt.reverse()
        } else {
          for ((xt = (St = Dt.length) < (Yt = nt.length)) && (Yt = St), St = 0; St < Yt; St++)
            if (Dt[St] != nt[St]) {
              xt = Dt[St] < nt[St];
              break
            } gt = 0
        }
        for (xt && (Bt = Dt, Dt = nt, nt = Bt, rt.s = -rt.s), Yt = Dt.length, St = nt.length - Yt; St > 0; --St) Dt[Yt++] = 0;
        for (St = nt.length; St > gt;) {
          if (Dt[--St] < nt[St]) {
            for (Nt = St; Nt && 0 === Dt[--Nt];) Dt[Nt] = Mt - 1;
            --Dt[Nt], Dt[St] += Mt
          }
          Dt[St] -= nt[St]
        }
        for (; 0 === Dt[--Yt];) Dt.pop();
        for (; 0 === Dt[0]; Dt.shift()) --kt;
        return Dt[0] ? (rt.d = Dt, rt.e = kt, Lt ? bt(rt, it) : rt) : new Ut(0)
      }

      function yt(tt, rt, Bt) {
        var kt, St = ht(tt),
          Nt = Xt(tt.d),
          gt = Nt.length;
        return rt ? (Bt && (kt = Bt - gt) > 0 ? Nt = Nt.charAt(0) + "." + Nt.slice(1) + jt(kt) : gt > 1 && (Nt = Nt.charAt(0) + "." + Nt.slice(1)), Nt = Nt + (St < 0 ? "e" : "e+") + St) : St < 0 ? (Nt = "0." + jt(-St - 1) + Nt, Bt && (kt = Bt - gt) > 0 && (Nt += jt(kt))) : St >= gt ? (Nt += jt(St + 1 - gt), Bt && (kt = Bt - St - 1) > 0 && (Nt = Nt + "." + jt(kt))) : ((kt = St + 1) < gt && (Nt = Nt.slice(0, kt) + "." + Nt.slice(kt)), Bt && (kt = Bt - gt) > 0 && (St + 1 === gt && (Nt += "."), Nt += jt(kt))), tt.s < 0 ? "-" + Nt : Nt
      }

      function Ft(tt, rt) {
        if (tt.length > rt) return tt.length = rt, !0
      }

      function pt(tt) {
        if (!tt || "object" !== typeof tt) throw Error(Yt + "Object expected");
        var rt, Bt, kt, St = ["precision", 1, Nt, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (rt = 0; rt < St.length; rt += 3)
          if (void 0 !== (kt = tt[Bt = St[rt]])) {
            if (!(xt(kt) === kt && kt >= St[rt + 1] && kt <= St[rt + 2])) throw Error(Dt + Bt + ": " + kt);
            this[Bt] = kt
          } if (void 0 !== (kt = tt[Bt = "LN10"])) {
          if (kt != Math.LN10) throw Error(Dt + Bt + ": " + kt);
          this[Bt] = new this(kt)
        }
        return this
      }
      gt = function tt(rt) {
        var Bt, kt, St;

        function Nt(tt) {
          var rt = this;
          if (!(rt instanceof Nt)) return new Nt(tt);
          if (rt.constructor = Nt, tt instanceof Nt) return rt.s = tt.s, rt.e = tt.e, void(rt.d = (tt = tt.d) ? tt.slice() : tt);
          if ("number" === typeof tt) {
            if (0 * tt !== 0) throw Error(Dt + tt);
            if (tt > 0) rt.s = 1;
            else {
              if (!(tt < 0)) return rt.s = 0, rt.e = 0, void(rt.d = [0]);
              tt = -tt, rt.s = -1
            }
            return tt === ~~tt && tt < 1e7 ? (rt.e = 0, void(rt.d = [tt])) : ct(rt, tt.toString())
          }
          if ("string" !== typeof tt) throw Error(Dt + tt);
          if (45 === tt.charCodeAt(0) ? (tt = tt.slice(1), rt.s = -1) : rt.s = 1, !Ut.test(tt)) throw Error(Dt + tt);
          ct(rt, tt)
        }
        if (Nt.prototype = ft, Nt.ROUND_UP = 0, Nt.ROUND_DOWN = 1, Nt.ROUND_CEIL = 2, Nt.ROUND_FLOOR = 3, Nt.ROUND_HALF_UP = 4, Nt.ROUND_HALF_DOWN = 5, Nt.ROUND_HALF_EVEN = 6, Nt.ROUND_HALF_CEIL = 7, Nt.ROUND_HALF_FLOOR = 8, Nt.clone = tt, Nt.config = Nt.set = pt, void 0 === rt && (rt = {}), rt)
          for (St = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Bt = 0; Bt < St.length;) rt.hasOwnProperty(kt = St[Bt++]) || (rt[kt] = this[kt]);
        return Nt.config(rt), Nt
      }(gt), gt.default = gt.Decimal = gt, St = new gt(1), void 0 === (kt = function() {
        return gt
      }.call(rt, Bt, rt, tt)) || (tt.exports = kt)
    }()
  },
  9104: (tt, rt, Bt) => {
    var kt = Bt(8555)(Bt(8398), "DataView");
    tt.exports = kt
  },
  8540: (tt, rt, Bt) => {
    var kt = Bt(8548),
      St = Bt(8586),
      Nt = Bt(8594),
      gt = Bt(8600),
      Lt = Bt(8607);

    function Yt(tt) {
      var rt = -1,
        Bt = null == tt ? 0 : tt.length;
      for (this.clear(); ++rt < Bt;) {
        var kt = tt[rt];
        this.set(kt[0], kt[1])
      }
    }
    Yt.prototype.clear = kt, Yt.prototype.delete = St, Yt.prototype.get = Nt, Yt.prototype.has = gt, Yt.prototype.set = Lt, tt.exports = Yt
  },
  8616: (tt, rt, Bt) => {
    var kt = Bt(8620),
      St = Bt(8625),
      Nt = Bt(8649),
      gt = Bt(8655),
      Lt = Bt(8663);

    function Yt(tt) {
      var rt = -1,
        Bt = null == tt ? 0 : tt.length;
      for (this.clear(); ++rt < Bt;) {
        var kt = tt[rt];
        this.set(kt[0], kt[1])
      }
    }
    Yt.prototype.clear = kt, Yt.prototype.delete = St, Yt.prototype.get = Nt, Yt.prototype.has = gt, Yt.prototype.set = Lt, tt.exports = Yt
  },
  8665: (tt, rt, Bt) => {
    var kt = Bt(8555)(Bt(8398), "Map");
    tt.exports = kt
  },
  8523: (tt, rt, Bt) => {
    var kt = Bt(8531),
      St = Bt(8667),
      Nt = Bt(8686),
      gt = Bt(8691),
      Lt = Bt(8694);

    function Yt(tt) {
      var rt = -1,
        Bt = null == tt ? 0 : tt.length;
      for (this.clear(); ++rt < Bt;) {
        var kt = tt[rt];
        this.set(kt[0], kt[1])
      }
    }
    Yt.prototype.clear = kt, Yt.prototype.delete = St, Yt.prototype.get = Nt, Yt.prototype.has = gt, Yt.prototype.set = Lt, tt.exports = Yt
  },
  9107: (tt, rt, Bt) => {
    var kt = Bt(8555)(Bt(8398), "Promise");
    tt.exports = kt
  },
  9113: (tt, rt, Bt) => {
    var kt = Bt(8555)(Bt(8398), "Set");
    tt.exports = kt
  },
  8937: (tt, rt, Bt) => {
    var kt = Bt(8523),
      St = Bt(8940),
      Nt = Bt(8946);

    function gt(tt) {
      var rt = -1,
        Bt = null == tt ? 0 : tt.length;
      for (this.__data__ = new kt; ++rt < Bt;) this.add(tt[rt])
    }
    gt.prototype.add = gt.prototype.push = St, gt.prototype.has = Nt, tt.exports = gt
  },
  8890: (tt, rt, Bt) => {
    var kt = Bt(8616),
      St = Bt(8895),
      Nt = Bt(8897),
      gt = Bt(8901),
      Lt = Bt(8905),
      Yt = Bt(8909);

    function Dt(tt) {
      var rt = this.__data__ = new kt(tt);
      this.size = rt.size
    }
    Dt.prototype.clear = St, Dt.prototype.delete = Nt, Dt.prototype.get = gt, Dt.prototype.has = Lt, Dt.prototype.set = Yt, tt.exports = Dt
  },
  8436: (tt, rt, Bt) => {
    var kt = Bt(8398).Symbol;
    tt.exports = kt
  },
  8969: (tt, rt, Bt) => {
    var kt = Bt(8398).Uint8Array;
    tt.exports = kt
  },
  9121: (tt, rt, Bt) => {
    var kt = Bt(8555)(Bt(8398), "WeakMap");
    tt.exports = kt
  },
  9251: tt => {
    tt.exports = function(tt, rt, Bt) {
      switch (Bt.length) {
        case 0:
          return tt.call(rt);
        case 1:
          return tt.call(rt, Bt[0]);
        case 2:
          return tt.call(rt, Bt[0], Bt[1]);
        case 3:
          return tt.call(rt, Bt[0], Bt[1], Bt[2])
      }
      return tt.apply(rt, Bt)
    }
  },
  9562: tt => {
    tt.exports = function(tt, rt) {
      for (var Bt = -1, kt = null == tt ? 0 : tt.length; ++Bt < kt;)
        if (!rt(tt[Bt], Bt, tt)) return !1;
      return !0
    }
  },
  9013: tt => {
    tt.exports = function(tt, rt) {
      for (var Bt = -1, kt = null == tt ? 0 : tt.length, St = 0, Nt = []; ++Bt < kt;) {
        var gt = tt[Bt];
        rt(gt, Bt, tt) && (Nt[St++] = gt)
      }
      return Nt
    }
  },
  9324: (tt, rt, Bt) => {
    var kt = Bt(9332);
    tt.exports = function(tt, rt) {
      return !!(null == tt ? 0 : tt.length) && kt(tt, rt, 0) > -1
    }
  },
  9352: tt => {
    tt.exports = function(tt, rt, Bt) {
      for (var kt = -1, St = null == tt ? 0 : tt.length; ++kt < St;)
        if (Bt(rt, tt[kt])) return !0;
      return !1
    }
  },
  9033: (tt, rt, Bt) => {
    var kt = Bt(9036),
      St = Bt(8855),
      Nt = Bt(8474),
      gt = Bt(9044),
      Lt = Bt(8817),
      Yt = Bt(9054),
      Dt = Object.prototype.hasOwnProperty;
    tt.exports = function(tt, rt) {
      var Bt = Nt(tt),
        dt = !Bt && St(tt),
        xt = !Bt && !dt && gt(tt),
        nt = !Bt && !dt && !xt && Yt(tt),
        Ut = Bt || dt || xt || nt,
        Mt = Ut ? kt(tt.length, String) : [],
        it = Mt.length;
      for (var Wt in tt) !rt && !Dt.call(tt, Wt) || Ut && ("length" == Wt || xt && ("offset" == Wt || "parent" == Wt) || nt && ("buffer" == Wt || "byteLength" == Wt || "byteOffset" == Wt) || Lt(Wt, it)) || Mt.push(Wt);
      return Mt
    }
  },
  8713: tt => {
    tt.exports = function(tt, rt) {
      for (var Bt = -1, kt = null == tt ? 0 : tt.length, St = Array(kt); ++Bt < kt;) St[Bt] = rt(tt[Bt], Bt, tt);
      return St
    }
  },
  8847: tt => {
    tt.exports = function(tt, rt) {
      for (var Bt = -1, kt = rt.length, St = tt.length; ++Bt < kt;) tt[St + Bt] = rt[Bt];
      return tt
    }
  },
  8952: tt => {
    tt.exports = function(tt, rt) {
      for (var Bt = -1, kt = null == tt ? 0 : tt.length; ++Bt < kt;)
        if (rt(tt[Bt], Bt, tt)) return !0;
      return !1
    }
  },
  9400: tt => {
    tt.exports = function(tt) {
      return tt.split("")
    }
  },
  8633: (tt, rt, Bt) => {
    var kt = Bt(8642);
    tt.exports = function(tt, rt) {
      for (var Bt = tt.length; Bt--;)
        if (kt(tt[Bt][0], rt)) return Bt;
      return -1
    }
  },
  9551: (tt, rt, Bt) => {
    var kt = Bt(9270);
    tt.exports = function(tt, rt, Bt) {
      "__proto__" == rt && kt ? kt(tt, rt, {
        configurable: !0,
        enumerable: !0,
        value: Bt,
        writable: !0
      }) : tt[rt] = Bt
    }
  },
  9187: (tt, rt, Bt) => {
    var kt = Bt(9194),
      St = Bt(9212)(kt);
    tt.exports = St
  },
  9567: (tt, rt, Bt) => {
    var kt = Bt(9187);
    tt.exports = function(tt, rt) {
      var Bt = !0;
      return kt(tt, (function(tt, kt, St) {
        return Bt = !!rt(tt, kt, St)
      })), Bt
    }
  },
  9469: (tt, rt, Bt) => {
    var kt = Bt(8424);
    tt.exports = function(tt, rt, Bt) {
      for (var St = -1, Nt = tt.length; ++St < Nt;) {
        var gt = tt[St],
          Lt = rt(gt);
        if (null != Lt && (void 0 === Yt ? Lt === Lt && !kt(Lt) : Bt(Lt, Yt))) var Yt = Lt,
          Dt = gt
      }
      return Dt
    }
  },
  9339: tt => {
    tt.exports = function(tt, rt, Bt, kt) {
      for (var St = tt.length, Nt = Bt + (kt ? 1 : -1); kt ? Nt-- : ++Nt < St;)
        if (rt(tt[Nt], Nt, tt)) return Nt;
      return -1
    }
  },
  8839: (tt, rt, Bt) => {
    var kt = Bt(8847),
      St = Bt(8850);
    tt.exports = function tt(rt, Bt, Nt, gt, Lt) {
      var Yt = -1,
        Dt = rt.length;
      for (Nt || (Nt = St), Lt || (Lt = []); ++Yt < Dt;) {
        var dt = rt[Yt];
        Bt > 0 && Nt(dt) ? Bt > 1 ? tt(dt, Bt - 1, Nt, gt, Lt) : kt(Lt, dt) : gt || (Lt[Lt.length] = dt)
      }
      return Lt
    }
  },
  9203: (tt, rt, Bt) => {
    var kt = Bt(9206)();
    tt.exports = kt
  },
  9194: (tt, rt, Bt) => {
    var kt = Bt(9203),
      St = Bt(9024);
    tt.exports = function(tt, rt) {
      return tt && kt(tt, rt, St)
    }
  },
  8495: (tt, rt, Bt) => {
    var kt = Bt(8498),
      St = Bt(8717);
    tt.exports = function(tt, rt) {
      for (var Bt = 0, Nt = (rt = kt(rt, tt)).length; null != tt && Bt < Nt;) tt = tt[St(rt[Bt++])];
      return Bt && Bt == Nt ? tt : void 0
    }
  },
  9003: (tt, rt, Bt) => {
    var kt = Bt(8847),
      St = Bt(8474);
    tt.exports = function(tt, rt, Bt) {
      var Nt = rt(tt);
      return St(tt) ? Nt : kt(Nt, Bt(tt))
    }
  },
  8427: (tt, rt, Bt) => {
    var kt = Bt(8436),
      St = Bt(8440),
      Nt = Bt(8449),
      gt = kt ? kt.toStringTag : void 0;
    tt.exports = function(tt) {
      return null == tt ? void 0 === tt ? "[object Undefined]" : "[object Null]" : gt && gt in Object(tt) ? St(tt) : Nt(tt)
    }
  },
  9472: tt => {
    tt.exports = function(tt, rt) {
      return tt > rt
    }
  },
  9156: tt => {
    tt.exports = function(tt, rt) {
      return null != tt && rt in Object(tt)
    }
  },
  9332: (tt, rt, Bt) => {
    var kt = Bt(9339),
      St = Bt(9346),
      Nt = Bt(9348);
    tt.exports = function(tt, rt, Bt) {
      return rt === rt ? Nt(tt, rt, Bt) : kt(tt, St, Bt)
    }
  },
  8864: (tt, rt, Bt) => {
    var kt = Bt(8427),
      St = Bt(8453);
    tt.exports = function(tt) {
      return St(tt) && "[object Arguments]" == kt(tt)
    }
  },
  8915: (tt, rt, Bt) => {
    var kt = Bt(8921),
      St = Bt(8453);
    tt.exports = function tt(rt, Bt, Nt, gt, Lt) {
      return rt === Bt || (null == rt || null == Bt || !St(rt) && !St(Bt) ? rt !== rt && Bt !== Bt : kt(rt, Bt, Nt, gt, tt, Lt))
    }
  },
  8921: (tt, rt, Bt) => {
    var kt = Bt(8890),
      St = Bt(8928),
      Nt = Bt(8960),
      gt = Bt(8986),
      Lt = Bt(9099),
      Yt = Bt(8474),
      Dt = Bt(9044),
      dt = Bt(9054),
      xt = "[object Arguments]",
      nt = "[object Array]",
      Ut = "[object Object]",
      Mt = Object.prototype.hasOwnProperty;
    tt.exports = function(tt, rt, Bt, it, Wt, ft) {
      var Kt = Yt(tt),
        Zt = Yt(rt),
        Xt = Kt ? nt : Lt(tt),
        Qt = Zt ? nt : Lt(rt),
        wt = (Xt = Xt == xt ? Ut : Xt) == Ut,
        ht = (Qt = Qt == xt ? Ut : Qt) == Ut,
        Ot = Xt == Qt;
      if (Ot && Dt(tt)) {
        if (!Dt(rt)) return !1;
        Kt = !0, wt = !1
      }
      if (Ot && !wt) return ft || (ft = new kt), Kt || dt(tt) ? St(tt, rt, Bt, it, Wt, ft) : Nt(tt, rt, Xt, Bt, it, Wt, ft);
      if (!(1 & Bt)) {
        var jt = wt && Mt.call(tt, "__wrapped__"),
          Pt = ht && Mt.call(rt, "__wrapped__");
        if (jt || Pt) {
          var ct = jt ? tt.value() : tt,
            bt = Pt ? rt.value() : rt;
          return ft || (ft = new kt), Wt(ct, bt, Bt, it, ft)
        }
      }
      return !!Ot && (ft || (ft = new kt), gt(tt, rt, Bt, it, Wt, ft))
    }
  },
  8881: (tt, rt, Bt) => {
    var kt = Bt(8890),
      St = Bt(8915);
    tt.exports = function(tt, rt, Bt, Nt) {
      var gt = Bt.length,
        Lt = gt,
        Yt = !Nt;
      if (null == tt) return !Lt;
      for (tt = Object(tt); gt--;) {
        var Dt = Bt[gt];
        if (Yt && Dt[2] ? Dt[1] !== tt[Dt[0]] : !(Dt[0] in tt)) return !1
      }
      for (; ++gt < Lt;) {
        var dt = (Dt = Bt[gt])[0],
          xt = tt[dt],
          nt = Dt[1];
        if (Yt && Dt[2]) {
          if (void 0 === xt && !(dt in tt)) return !1
        } else {
          var Ut = new kt;
          if (Nt) var Mt = Nt(xt, nt, dt, tt, rt, Ut);
          if (!(void 0 === Mt ? St(nt, xt, 3, Nt, Ut) : Mt)) return !1
        }
      }
      return !0
    }
  },
  9346: tt => {
    tt.exports = function(tt) {
      return tt !== tt
    }
  },
  8557: (tt, rt, Bt) => {
    var kt = Bt(8564),
      St = Bt(8567),
      Nt = Bt(8383),
      gt = Bt(8574),
      Lt = /^\[object .+?Constructor\]$/,
      Yt = Function.prototype,
      Dt = Object.prototype,
      dt = Yt.toString,
      xt = Dt.hasOwnProperty,
      nt = RegExp("^" + dt.call(xt).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    tt.exports = function(tt) {
      return !(!Nt(tt) || St(tt)) && (kt(tt) ? nt : Lt).test(gt(tt))
    }
  },
  9060: (tt, rt, Bt) => {
    var kt = Bt(8427),
      St = Bt(8808),
      Nt = Bt(8453),
      gt = {};
    gt["[object Float32Array]"] = gt["[object Float64Array]"] = gt["[object Int8Array]"] = gt["[object Int16Array]"] = gt["[object Int32Array]"] = gt["[object Uint8Array]"] = gt["[object Uint8ClampedArray]"] = gt["[object Uint16Array]"] = gt["[object Uint32Array]"] = !0, gt["[object Arguments]"] = gt["[object Array]"] = gt["[object ArrayBuffer]"] = gt["[object Boolean]"] = gt["[object DataView]"] = gt["[object Date]"] = gt["[object Error]"] = gt["[object Function]"] = gt["[object Map]"] = gt["[object Number]"] = gt["[object Object]"] = gt["[object RegExp]"] = gt["[object Set]"] = gt["[object String]"] = gt["[object WeakMap]"] = !1, tt.exports = function(tt) {
      return Nt(tt) && St(tt.length) && !!gt[kt(tt)]
    }
  },
  8876: (tt, rt, Bt) => {
    var kt = Bt(8879),
      St = Bt(9145),
      Nt = Bt(9168),
      gt = Bt(8474),
      Lt = Bt(9172);
    tt.exports = function(tt) {
      return "function" == typeof tt ? tt : null == tt ? Nt : "object" == typeof tt ? gt(tt) ? St(tt[0], tt[1]) : kt(tt) : Lt(tt)
    }
  },
  9075: (tt, rt, Bt) => {
    var kt = Bt(9079),
      St = Bt(9088),
      Nt = Object.prototype.hasOwnProperty;
    tt.exports = function(tt) {
      if (!kt(tt)) return St(tt);
      var rt = [];
      for (var Bt in Object(tt)) Nt.call(tt, Bt) && "constructor" != Bt && rt.push(Bt);
      return rt
    }
  },
  9481: tt => {
    tt.exports = function(tt, rt) {
      return tt < rt
    }
  },
  9185: (tt, rt, Bt) => {
    var kt = Bt(9187),
      St = Bt(8800);
    tt.exports = function(tt, rt) {
      var Bt = -1,
        Nt = St(tt) ? Array(tt.length) : [];
      return kt(tt, (function(tt, kt, St) {
        Nt[++Bt] = rt(tt, kt, St)
      })), Nt
    }
  },
  8879: (tt, rt, Bt) => {
    var kt = Bt(8881),
      St = Bt(9129),
      Nt = Bt(9141);
    tt.exports = function(tt) {
      var rt = St(tt);
      return 1 == rt.length && rt[0][2] ? Nt(rt[0][0], rt[0][1]) : function(Bt) {
        return Bt === tt || kt(Bt, tt, rt)
      }
    }
  },
  9145: (tt, rt, Bt) => {
    var kt = Bt(8915),
      St = Bt(8486),
      Nt = Bt(9153),
      gt = Bt(8504),
      Lt = Bt(9136),
      Yt = Bt(9141),
      Dt = Bt(8717);
    tt.exports = function(tt, rt) {
      return gt(tt) && Lt(rt) ? Yt(Dt(tt), rt) : function(Bt) {
        var gt = St(Bt, tt);
        return void 0 === gt && gt === rt ? Nt(Bt, tt) : kt(rt, gt, 3)
      }
    }
  },
  8867: (tt, rt, Bt) => {
    var kt = Bt(8713),
      St = Bt(8495),
      Nt = Bt(8876),
      gt = Bt(9185),
      Lt = Bt(9220),
      Yt = Bt(9062),
      Dt = Bt(9227),
      dt = Bt(9168),
      xt = Bt(8474);
    tt.exports = function(tt, rt, Bt) {
      rt = rt.length ? kt(rt, (function(tt) {
        return xt(tt) ? function(rt) {
          return St(rt, 1 === tt.length ? tt[0] : tt)
        } : tt
      })) : [dt];
      var nt = -1;
      rt = kt(rt, Yt(Nt));
      var Ut = gt(tt, (function(tt, Bt, St) {
        return {
          criteria: kt(rt, (function(rt) {
            return rt(tt)
          })),
          index: ++nt,
          value: tt
        }
      }));
      return Lt(Ut, (function(tt, rt) {
        return Dt(tt, rt, Bt)
      }))
    }
  },
  9175: tt => {
    tt.exports = function(tt) {
      return function(rt) {
        return null == rt ? void 0 : rt[tt]
      }
    }
  },
  9180: (tt, rt, Bt) => {
    var kt = Bt(8495);
    tt.exports = function(tt) {
      return function(rt) {
        return kt(rt, tt)
      }
    }
  },
  8784: tt => {
    var rt = Math.ceil,
      Bt = Math.max;
    tt.exports = function(tt, kt, St, Nt) {
      for (var gt = -1, Lt = Bt(rt((kt - tt) / (St || 1)), 0), Yt = Array(Lt); Lt--;) Yt[Nt ? Lt : ++gt] = tt, tt += St;
      return Yt
    }
  },
  9237: (tt, rt, Bt) => {
    var kt = Bt(9168),
      St = Bt(9242),
      Nt = Bt(9256);
    tt.exports = function(tt, rt) {
      return Nt(St(tt, rt, kt), tt + "")
    }
  },
  9264: (tt, rt, Bt) => {
    var kt = Bt(9268),
      St = Bt(9270),
      Nt = Bt(9168),
      gt = St ? function(tt, rt) {
        return St(tt, "toString", {
          configurable: !0,
          enumerable: !1,
          value: kt(rt),
          writable: !0
        })
      } : Nt;
    tt.exports = gt
  },
  9381: tt => {
    tt.exports = function(tt, rt, Bt) {
      var kt = -1,
        St = tt.length;
      rt < 0 && (rt = -rt > St ? 0 : St + rt), (Bt = Bt > St ? St : Bt) < 0 && (Bt += St), St = rt > Bt ? 0 : Bt - rt >>> 0, rt >>>= 0;
      for (var Nt = Array(St); ++kt < St;) Nt[kt] = tt[kt + rt];
      return Nt
    }
  },
  9642: (tt, rt, Bt) => {
    var kt = Bt(9187);
    tt.exports = function(tt, rt) {
      var Bt;
      return kt(tt, (function(tt, kt, St) {
        return !(Bt = rt(tt, kt, St))
      })), !!Bt
    }
  },
  9220: tt => {
    tt.exports = function(tt, rt) {
      var Bt = tt.length;
      for (tt.sort(rt); Bt--;) tt[Bt] = tt[Bt].value;
      return tt
    }
  },
  9036: tt => {
    tt.exports = function(tt, rt) {
      for (var Bt = -1, kt = Array(tt); ++Bt < tt;) kt[Bt] = rt(Bt);
      return kt
    }
  },
  8705: (tt, rt, Bt) => {
    var kt = Bt(8436),
      St = Bt(8713),
      Nt = Bt(8474),
      gt = Bt(8424),
      Lt = kt ? kt.prototype : void 0,
      Yt = Lt ? Lt.toString : void 0;
    tt.exports = function tt(rt) {
      if ("string" == typeof rt) return rt;
      if (Nt(rt)) return St(rt, tt) + "";
      if (gt(rt)) return Yt ? Yt.call(rt) : "";
      var Bt = rt + "";
      return "0" == Bt && 1 / rt == -1 / 0 ? "-0" : Bt
    }
  },
  8408: (tt, rt, Bt) => {
    var kt = Bt(8416),
      St = /^\s+/;
    tt.exports = function(tt) {
      return tt ? tt.slice(0, kt(tt) + 1).replace(St, "") : tt
    }
  },
  9062: tt => {
    tt.exports = function(tt) {
      return function(rt) {
        return tt(rt)
      }
    }
  },
  9320: (tt, rt, Bt) => {
    var kt = Bt(8937),
      St = Bt(9324),
      Nt = Bt(9352),
      gt = Bt(8956),
      Lt = Bt(9354),
      Yt = Bt(8983);
    tt.exports = function(tt, rt, Bt) {
      var Dt = -1,
        dt = St,
        xt = tt.length,
        nt = !0,
        Ut = [],
        Mt = Ut;
      if (Bt) nt = !1, dt = Nt;
      else if (xt >= 200) {
        var it = rt ? null : Lt(tt);
        if (it) return Yt(it);
        nt = !1, dt = gt, Mt = new kt
      } else Mt = rt ? [] : Ut;
      tt: for (; ++Dt < xt;) {
        var Wt = tt[Dt],
          ft = rt ? rt(Wt) : Wt;
        if (Wt = Bt || 0 !== Wt ? Wt : 0, nt && ft === ft) {
          for (var Kt = Mt.length; Kt--;)
            if (Mt[Kt] === ft) continue tt;
          rt && Mt.push(ft), Ut.push(Wt)
        } else dt(Mt, ft, Bt) || (Mt !== Ut && Mt.push(ft), Ut.push(Wt))
      }
      return Ut
    }
  },
  8956: tt => {
    tt.exports = function(tt, rt) {
      return tt.has(rt)
    }
  },
  8498: (tt, rt, Bt) => {
    var kt = Bt(8474),
      St = Bt(8504),
      Nt = Bt(8509),
      gt = Bt(8702);
    tt.exports = function(tt, rt) {
      return kt(tt) ? tt : St(tt, rt) ? [tt] : Nt(gt(tt))
    }
  },
  9379: (tt, rt, Bt) => {
    var kt = Bt(9381);
    tt.exports = function(tt, rt, Bt) {
      var St = tt.length;
      return Bt = void 0 === Bt ? St : Bt, !rt && Bt >= St ? tt : kt(tt, rt, Bt)
    }
  },
  9232: (tt, rt, Bt) => {
    var kt = Bt(8424);
    tt.exports = function(tt, rt) {
      if (tt !== rt) {
        var Bt = void 0 !== tt,
          St = null === tt,
          Nt = tt === tt,
          gt = kt(tt),
          Lt = void 0 !== rt,
          Yt = null === rt,
          Dt = rt === rt,
          dt = kt(rt);
        if (!Yt && !dt && !gt && tt > rt || gt && Lt && Dt && !Yt && !dt || St && Lt && Dt || !Bt && Dt || !Nt) return 1;
        if (!St && !gt && !dt && tt < rt || dt && Bt && Nt && !St && !gt || Yt && Bt && Nt || !Lt && Nt || !Dt) return -1
      }
      return 0
    }
  },
  9227: (tt, rt, Bt) => {
    var kt = Bt(9232);
    tt.exports = function(tt, rt, Bt) {
      for (var St = -1, Nt = tt.criteria, gt = rt.criteria, Lt = Nt.length, Yt = Bt.length; ++St < Lt;) {
        var Dt = kt(Nt[St], gt[St]);
        if (Dt) return St >= Yt ? Dt : Dt * ("desc" == Bt[St] ? -1 : 1)
      }
      return tt.index - rt.index
    }
  },
  8572: (tt, rt, Bt) => {
    var kt = Bt(8398)["__core-js_shared__"];
    tt.exports = kt
  },
  9212: (tt, rt, Bt) => {
    var kt = Bt(8800);
    tt.exports = function(tt, rt) {
      return function(Bt, St) {
        if (null == Bt) return Bt;
        if (!kt(Bt)) return tt(Bt, St);
        for (var Nt = Bt.length, gt = rt ? Nt : -1, Lt = Object(Bt);
          (rt ? gt-- : ++gt < Nt) && !1 !== St(Lt[gt], gt, Lt););
        return Bt
      }
    }
  },
  9206: tt => {
    tt.exports = function(tt) {
      return function(rt, Bt, kt) {
        for (var St = -1, Nt = Object(rt), gt = kt(rt), Lt = gt.length; Lt--;) {
          var Yt = gt[tt ? Lt : ++St];
          if (!1 === Bt(Nt[Yt], Yt, Nt)) break
        }
        return rt
      }
    }
  },
  9377: (tt, rt, Bt) => {
    var kt = Bt(9379),
      St = Bt(9388),
      Nt = Bt(9397),
      gt = Bt(8702);
    tt.exports = function(tt) {
      return function(rt) {
        rt = gt(rt);
        var Bt = St(rt) ? Nt(rt) : void 0,
          Lt = Bt ? Bt[0] : rt.charAt(0),
          Yt = Bt ? kt(Bt, 1).join("") : rt.slice(1);
        return Lt[tt]() + Yt
      }
    }
  },
  9662: (tt, rt, Bt) => {
    var kt = Bt(8876),
      St = Bt(8800),
      Nt = Bt(9024);
    tt.exports = function(tt) {
      return function(rt, Bt, gt) {
        var Lt = Object(rt);
        if (!St(rt)) {
          var Yt = kt(Bt, 3);
          rt = Nt(rt), Bt = function(tt) {
            return Yt(Lt[tt], tt, Lt)
          }
        }
        var Dt = tt(rt, Bt, gt);
        return Dt > -1 ? Lt[Yt ? rt[Dt] : Dt] : void 0
      }
    }
  },
  8782: (tt, rt, Bt) => {
    var kt = Bt(8784),
      St = Bt(8793),
      Nt = Bt(8826);
    tt.exports = function(tt) {
      return function(rt, Bt, gt) {
        return gt && "number" != typeof gt && St(rt, Bt, gt) && (Bt = gt = void 0), rt = Nt(rt), void 0 === Bt ? (Bt = rt, rt = 0) : Bt = Nt(Bt), gt = void 0 === gt ? rt < Bt ? 1 : -1 : Nt(gt), kt(rt, Bt, gt, tt)
      }
    }
  },
  9354: (tt, rt, Bt) => {
    var kt = Bt(9113),
      St = Bt(9359),
      Nt = Bt(8983),
      gt = kt && 1 / Nt(new kt([, -0]))[1] == 1 / 0 ? function(tt) {
        return new kt(tt)
      } : St;
    tt.exports = gt
  },
  9270: (tt, rt, Bt) => {
    var kt = Bt(8555),
      St = function() {
        try {
          var tt = kt(Object, "defineProperty");
          return tt({}, "", {}), tt
        } catch (rt) {}
      }();
    tt.exports = St
  },
  8928: (tt, rt, Bt) => {
    var kt = Bt(8937),
      St = Bt(8952),
      Nt = Bt(8956);
    tt.exports = function(tt, rt, Bt, gt, Lt, Yt) {
      var Dt = 1 & Bt,
        dt = tt.length,
        xt = rt.length;
      if (dt != xt && !(Dt && xt > dt)) return !1;
      var nt = Yt.get(tt),
        Ut = Yt.get(rt);
      if (nt && Ut) return nt == rt && Ut == tt;
      var Mt = -1,
        it = !0,
        Wt = 2 & Bt ? new kt : void 0;
      for (Yt.set(tt, rt), Yt.set(rt, tt); ++Mt < dt;) {
        var ft = tt[Mt],
          Kt = rt[Mt];
        if (gt) var Zt = Dt ? gt(Kt, ft, Mt, rt, tt, Yt) : gt(ft, Kt, Mt, tt, rt, Yt);
        if (void 0 !== Zt) {
          if (Zt) continue;
          it = !1;
          break
        }
        if (Wt) {
          if (!St(rt, (function(tt, rt) {
              if (!Nt(Wt, rt) && (ft === tt || Lt(ft, tt, Bt, gt, Yt))) return Wt.push(rt)
            }))) {
            it = !1;
            break
          }
        } else if (ft !== Kt && !Lt(ft, Kt, Bt, gt, Yt)) {
          it = !1;
          break
        }
      }
      return Yt.delete(tt), Yt.delete(rt), it
    }
  },
  8960: (tt, rt, Bt) => {
    var kt = Bt(8436),
      St = Bt(8969),
      Nt = Bt(8642),
      gt = Bt(8928),
      Lt = Bt(8976),
      Yt = Bt(8983),
      Dt = kt ? kt.prototype : void 0,
      dt = Dt ? Dt.valueOf : void 0;
    tt.exports = function(tt, rt, Bt, kt, Dt, xt, nt) {
      switch (Bt) {
        case "[object DataView]":
          if (tt.byteLength != rt.byteLength || tt.byteOffset != rt.byteOffset) return !1;
          tt = tt.buffer, rt = rt.buffer;
        case "[object ArrayBuffer]":
          return !(tt.byteLength != rt.byteLength || !xt(new St(tt), new St(rt)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return Nt(+tt, +rt);
        case "[object Error]":
          return tt.name == rt.name && tt.message == rt.message;
        case "[object RegExp]":
        case "[object String]":
          return tt == rt + "";
        case "[object Map]":
          var Ut = Lt;
        case "[object Set]":
          var Mt = 1 & kt;
          if (Ut || (Ut = Yt), tt.size != rt.size && !Mt) return !1;
          var it = nt.get(tt);
          if (it) return it == rt;
          kt |= 2, nt.set(tt, rt);
          var Wt = gt(Ut(tt), Ut(rt), kt, Dt, xt, nt);
          return nt.delete(tt), Wt;
        case "[object Symbol]":
          if (dt) return dt.call(tt) == dt.call(rt)
      }
      return !1
    }
  },
  8986: (tt, rt, Bt) => {
    var kt = Bt(8994),
      St = Object.prototype.hasOwnProperty;
    tt.exports = function(tt, rt, Bt, Nt, gt, Lt) {
      var Yt = 1 & Bt,
        Dt = kt(tt),
        dt = Dt.length;
      if (dt != kt(rt).length && !Yt) return !1;
      for (var xt = dt; xt--;) {
        var nt = Dt[xt];
        if (!(Yt ? nt in rt : St.call(rt, nt))) return !1
      }
      var Ut = Lt.get(tt),
        Mt = Lt.get(rt);
      if (Ut && Mt) return Ut == rt && Mt == tt;
      var it = !0;
      Lt.set(tt, rt), Lt.set(rt, tt);
      for (var Wt = Yt; ++xt < dt;) {
        var ft = tt[nt = Dt[xt]],
          Kt = rt[nt];
        if (Nt) var Zt = Yt ? Nt(Kt, ft, nt, rt, tt, Lt) : Nt(ft, Kt, nt, tt, rt, Lt);
        if (!(void 0 === Zt ? ft === Kt || gt(ft, Kt, Bt, Nt, Lt) : Zt)) {
          it = !1;
          break
        }
        Wt || (Wt = "constructor" == nt)
      }
      if (it && !Wt) {
        var Xt = tt.constructor,
          Qt = rt.constructor;
        Xt == Qt || !("constructor" in tt) || !("constructor" in rt) || "function" == typeof Xt && Xt instanceof Xt && "function" == typeof Qt && Qt instanceof Qt || (it = !1)
      }
      return Lt.delete(tt), Lt.delete(rt), it
    }
  },
  8402: (tt, rt, Bt) => {
    var kt = "object" == typeof Bt.g && Bt.g && Bt.g.Object === Object && Bt.g;
    tt.exports = kt
  },
  8994: (tt, rt, Bt) => {
    var kt = Bt(9003),
      St = Bt(9006),
      Nt = Bt(9024);
    tt.exports = function(tt) {
      return kt(tt, Nt, St)
    }
  },
  8674: (tt, rt, Bt) => {
    var kt = Bt(8677);
    tt.exports = function(tt, rt) {
      var Bt = tt.__data__;
      return kt(rt) ? Bt["string" == typeof rt ? "string" : "hash"] : Bt.map
    }
  },
  9129: (tt, rt, Bt) => {
    var kt = Bt(9136),
      St = Bt(9024);
    tt.exports = function(tt) {
      for (var rt = St(tt), Bt = rt.length; Bt--;) {
        var Nt = rt[Bt],
          gt = tt[Nt];
        rt[Bt] = [Nt, gt, kt(gt)]
      }
      return rt
    }
  },
  8555: (tt, rt, Bt) => {
    var kt = Bt(8557),
      St = Bt(8580);
    tt.exports = function(tt, rt) {
      var Bt = St(tt, rt);
      return kt(Bt) ? Bt : void 0
    }
  },
  9609: (tt, rt, Bt) => {
    var kt = Bt(9092)(Object.getPrototypeOf, Object);
    tt.exports = kt
  },
  8440: (tt, rt, Bt) => {
    var kt = Bt(8436),
      St = Object.prototype,
      Nt = St.hasOwnProperty,
      gt = St.toString,
      Lt = kt ? kt.toStringTag : void 0;
    tt.exports = function(tt) {
      var rt = Nt.call(tt, Lt),
        Bt = tt[Lt];
      try {
        tt[Lt] = void 0;
        var kt = !0
      } catch (Yt) {}
      var St = gt.call(tt);
      return kt && (rt ? tt[Lt] = Bt : delete tt[Lt]), St
    }
  },
  9006: (tt, rt, Bt) => {
    var kt = Bt(9013),
      St = Bt(9018),
      Nt = Object.prototype.propertyIsEnumerable,
      gt = Object.getOwnPropertySymbols,
      Lt = gt ? function(tt) {
        return null == tt ? [] : (tt = Object(tt), kt(gt(tt), (function(rt) {
          return Nt.call(tt, rt)
        })))
      } : St;
    tt.exports = Lt
  },
  9099: (tt, rt, Bt) => {
    var kt = Bt(9104),
      St = Bt(8665),
      Nt = Bt(9107),
      gt = Bt(9113),
      Lt = Bt(9121),
      Yt = Bt(8427),
      Dt = Bt(8574),
      dt = "[object Map]",
      xt = "[object Promise]",
      nt = "[object Set]",
      Ut = "[object WeakMap]",
      Mt = "[object DataView]",
      it = Dt(kt),
      Wt = Dt(St),
      ft = Dt(Nt),
      Kt = Dt(gt),
      Zt = Dt(Lt),
      Xt = Yt;
    (kt && Xt(new kt(new ArrayBuffer(1))) != Mt || St && Xt(new St) != dt || Nt && Xt(Nt.resolve()) != xt || gt && Xt(new gt) != nt || Lt && Xt(new Lt) != Ut) && (Xt = function(tt) {
      var rt = Yt(tt),
        Bt = "[object Object]" == rt ? tt.constructor : void 0,
        kt = Bt ? Dt(Bt) : "";
      if (kt) switch (kt) {
        case it:
          return Mt;
        case Wt:
          return dt;
        case ft:
          return xt;
        case Kt:
          return nt;
        case Zt:
          return Ut
      }
      return rt
    }), tt.exports = Xt
  },
  8580: tt => {
    tt.exports = function(tt, rt) {
      return null == tt ? void 0 : tt[rt]
    }
  },
  9160: (tt, rt, Bt) => {
    var kt = Bt(8498),
      St = Bt(8855),
      Nt = Bt(8474),
      gt = Bt(8817),
      Lt = Bt(8808),
      Yt = Bt(8717);
    tt.exports = function(tt, rt, Bt) {
      for (var Dt = -1, dt = (rt = kt(rt, tt)).length, xt = !1; ++Dt < dt;) {
        var nt = Yt(rt[Dt]);
        if (!(xt = null != tt && Bt(tt, nt))) break;
        tt = tt[nt]
      }
      return xt || ++Dt != dt ? xt : !!(dt = null == tt ? 0 : tt.length) && Lt(dt) && gt(nt, dt) && (Nt(tt) || St(tt))
    }
  },
  9388: tt => {
    var rt = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    tt.exports = function(tt) {
      return rt.test(tt)
    }
  },
  8548: (tt, rt, Bt) => {
    var kt = Bt(8551);
    tt.exports = function() {
      this.__data__ = kt ? kt(null) : {}, this.size = 0
    }
  },
  8586: tt => {
    tt.exports = function(tt) {
      var rt = this.has(tt) && delete this.__data__[tt];
      return this.size -= rt ? 1 : 0, rt
    }
  },
  8594: (tt, rt, Bt) => {
    var kt = Bt(8551),
      St = Object.prototype.hasOwnProperty;
    tt.exports = function(tt) {
      var rt = this.__data__;
      if (kt) {
        var Bt = rt[tt];
        return "__lodash_hash_undefined__" === Bt ? void 0 : Bt
      }
      return St.call(rt, tt) ? rt[tt] : void 0
    }
  },
  8600: (tt, rt, Bt) => {
    var kt = Bt(8551),
      St = Object.prototype.hasOwnProperty;
    tt.exports = function(tt) {
      var rt = this.__data__;
      return kt ? void 0 !== rt[tt] : St.call(rt, tt)
    }
  },
  8607: (tt, rt, Bt) => {
    var kt = Bt(8551);
    tt.exports = function(tt, rt) {
      var Bt = this.__data__;
      return this.size += this.has(tt) ? 0 : 1, Bt[tt] = kt && void 0 === rt ? "__lodash_hash_undefined__" : rt, this
    }
  },
  8850: (tt, rt, Bt) => {
    var kt = Bt(8436),
      St = Bt(8855),
      Nt = Bt(8474),
      gt = kt ? kt.isConcatSpreadable : void 0;
    tt.exports = function(tt) {
      return Nt(tt) || St(tt) || !!(gt && tt && tt[gt])
    }
  },
  8817: tt => {
    var rt = /^(?:0|[1-9]\d*)$/;
    tt.exports = function(tt, Bt) {
      var kt = typeof tt;
      return !!(Bt = null == Bt ? 9007199254740991 : Bt) && ("number" == kt || "symbol" != kt && rt.test(tt)) && tt > -1 && tt % 1 == 0 && tt < Bt
    }
  },
  8793: (tt, rt, Bt) => {
    var kt = Bt(8642),
      St = Bt(8800),
      Nt = Bt(8817),
      gt = Bt(8383);
    tt.exports = function(tt, rt, Bt) {
      if (!gt(Bt)) return !1;
      var Lt = typeof rt;
      return !!("number" == Lt ? St(Bt) && Nt(rt, Bt.length) : "string" == Lt && rt in Bt) && kt(Bt[rt], tt)
    }
  },
  8504: (tt, rt, Bt) => {
    var kt = Bt(8474),
      St = Bt(8424),
      Nt = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      gt = /^\w*$/;
    tt.exports = function(tt, rt) {
      if (kt(tt)) return !1;
      var Bt = typeof tt;
      return !("number" != Bt && "symbol" != Bt && "boolean" != Bt && null != tt && !St(tt)) || (gt.test(tt) || !Nt.test(tt) || null != rt && tt in Object(rt))
    }
  },
  8677: tt => {
    tt.exports = function(tt) {
      var rt = typeof tt;
      return "string" == rt || "number" == rt || "symbol" == rt || "boolean" == rt ? "__proto__" !== tt : null === tt
    }
  },
  8567: (tt, rt, Bt) => {
    var kt = Bt(8572),
      St = function() {
        var tt = /[^.]+$/.exec(kt && kt.keys && kt.keys.IE_PROTO || "");
        return tt ? "Symbol(src)_1." + tt : ""
      }();
    tt.exports = function(tt) {
      return !!St && St in tt
    }
  },
  9079: tt => {
    var rt = Object.prototype;
    tt.exports = function(tt) {
      var Bt = tt && tt.constructor;
      return tt === ("function" == typeof Bt && Bt.prototype || rt)
    }
  },
  9136: (tt, rt, Bt) => {
    var kt = Bt(8383);
    tt.exports = function(tt) {
      return tt === tt && !kt(tt)
    }
  },
  8620: tt => {
    tt.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  8625: (tt, rt, Bt) => {
    var kt = Bt(8633),
      St = Array.prototype.splice;
    tt.exports = function(tt) {
      var rt = this.__data__,
        Bt = kt(rt, tt);
      return !(Bt < 0) && (Bt == rt.length - 1 ? rt.pop() : St.call(rt, Bt, 1), --this.size, !0)
    }
  },
  8649: (tt, rt, Bt) => {
    var kt = Bt(8633);
    tt.exports = function(tt) {
      var rt = this.__data__,
        Bt = kt(rt, tt);
      return Bt < 0 ? void 0 : rt[Bt][1]
    }
  },
  8655: (tt, rt, Bt) => {
    var kt = Bt(8633);
    tt.exports = function(tt) {
      return kt(this.__data__, tt) > -1
    }
  },
  8663: (tt, rt, Bt) => {
    var kt = Bt(8633);
    tt.exports = function(tt, rt) {
      var Bt = this.__data__,
        St = kt(Bt, tt);
      return St < 0 ? (++this.size, Bt.push([tt, rt])) : Bt[St][1] = rt, this
    }
  },
  8531: (tt, rt, Bt) => {
    var kt = Bt(8540),
      St = Bt(8616),
      Nt = Bt(8665);
    tt.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new kt,
        map: new(Nt || St),
        string: new kt
      }
    }
  },
  8667: (tt, rt, Bt) => {
    var kt = Bt(8674);
    tt.exports = function(tt) {
      var rt = kt(this, tt).delete(tt);
      return this.size -= rt ? 1 : 0, rt
    }
  },
  8686: (tt, rt, Bt) => {
    var kt = Bt(8674);
    tt.exports = function(tt) {
      return kt(this, tt).get(tt)
    }
  },
  8691: (tt, rt, Bt) => {
    var kt = Bt(8674);
    tt.exports = function(tt) {
      return kt(this, tt).has(tt)
    }
  },
  8694: (tt, rt, Bt) => {
    var kt = Bt(8674);
    tt.exports = function(tt, rt) {
      var Bt = kt(this, tt),
        St = Bt.size;
      return Bt.set(tt, rt), this.size += Bt.size == St ? 0 : 1, this
    }
  },
  8976: tt => {
    tt.exports = function(tt) {
      var rt = -1,
        Bt = Array(tt.size);
      return tt.forEach((function(tt, kt) {
        Bt[++rt] = [kt, tt]
      })), Bt
    }
  },
  9141: tt => {
    tt.exports = function(tt, rt) {
      return function(Bt) {
        return null != Bt && (Bt[tt] === rt && (void 0 !== rt || tt in Object(Bt)))
      }
    }
  },
  8515: (tt, rt, Bt) => {
    var kt = Bt(8520);
    tt.exports = function(tt) {
      var rt = kt(tt, (function(tt) {
          return 500 === Bt.size && Bt.clear(), tt
        })),
        Bt = rt.cache;
      return rt
    }
  },
  8551: (tt, rt, Bt) => {
    var kt = Bt(8555)(Object, "create");
    tt.exports = kt
  },
  9088: (tt, rt, Bt) => {
    var kt = Bt(9092)(Object.keys, Object);
    tt.exports = kt
  },
  9070: (tt, rt, Bt) => {
    tt = Bt.nmd(tt);
    var kt = Bt(8402),
      St = rt && !rt.nodeType && rt,
      Nt = St && tt && !tt.nodeType && tt,
      gt = Nt && Nt.exports === St && kt.process,
      Lt = function() {
        try {
          var tt = Nt && Nt.require && Nt.require("util").types;
          return tt || gt && gt.binding && gt.binding("util")
        } catch (rt) {}
      }();
    tt.exports = Lt
  },
  8449: tt => {
    var rt = Object.prototype.toString;
    tt.exports = function(tt) {
      return rt.call(tt)
    }
  },
  9092: tt => {
    tt.exports = function(tt, rt) {
      return function(Bt) {
        return tt(rt(Bt))
      }
    }
  },
  9242: (tt, rt, Bt) => {
    var kt = Bt(9251),
      St = Math.max;
    tt.exports = function(tt, rt, Bt) {
      return rt = St(void 0 === rt ? tt.length - 1 : rt, 0),
        function() {
          for (var Nt = arguments, gt = -1, Lt = St(Nt.length - rt, 0), Yt = Array(Lt); ++gt < Lt;) Yt[gt] = Nt[rt + gt];
          gt = -1;
          for (var Dt = Array(rt + 1); ++gt < rt;) Dt[gt] = Nt[gt];
          return Dt[rt] = Bt(Yt), kt(tt, this, Dt)
        }
    }
  },
  8398: (tt, rt, Bt) => {
    var kt = Bt(8402),
      St = "object" == typeof self && self && self.Object === Object && self,
      Nt = kt || St || Function("return this")();
    tt.exports = Nt
  },
  8940: tt => {
    tt.exports = function(tt) {
      return this.__data__.set(tt, "__lodash_hash_undefined__"), this
    }
  },
  8946: tt => {
    tt.exports = function(tt) {
      return this.__data__.has(tt)
    }
  },
  8983: tt => {
    tt.exports = function(tt) {
      var rt = -1,
        Bt = Array(tt.size);
      return tt.forEach((function(tt) {
        Bt[++rt] = tt
      })), Bt
    }
  },
  9256: (tt, rt, Bt) => {
    var kt = Bt(9264),
      St = Bt(9277)(kt);
    tt.exports = St
  },
  9277: tt => {
    var rt = Date.now;
    tt.exports = function(tt) {
      var Bt = 0,
        kt = 0;
      return function() {
        var St = rt(),
          Nt = 16 - (St - kt);
        if (kt = St, Nt > 0) {
          if (++Bt >= 800) return arguments[0]
        } else Bt = 0;
        return tt.apply(void 0, arguments)
      }
    }
  },
  8895: (tt, rt, Bt) => {
    var kt = Bt(8616);
    tt.exports = function() {
      this.__data__ = new kt, this.size = 0
    }
  },
  8897: tt => {
    tt.exports = function(tt) {
      var rt = this.__data__,
        Bt = rt.delete(tt);
      return this.size = rt.size, Bt
    }
  },
  8901: tt => {
    tt.exports = function(tt) {
      return this.__data__.get(tt)
    }
  },
  8905: tt => {
    tt.exports = function(tt) {
      return this.__data__.has(tt)
    }
  },
  8909: (tt, rt, Bt) => {
    var kt = Bt(8616),
      St = Bt(8665),
      Nt = Bt(8523);
    tt.exports = function(tt, rt) {
      var Bt = this.__data__;
      if (Bt instanceof kt) {
        var gt = Bt.__data__;
        if (!St || gt.length < 199) return gt.push([tt, rt]), this.size = ++Bt.size, this;
        Bt = this.__data__ = new Nt(gt)
      }
      return Bt.set(tt, rt), this.size = Bt.size, this
    }
  },
  9348: tt => {
    tt.exports = function(tt, rt, Bt) {
      for (var kt = Bt - 1, St = tt.length; ++kt < St;)
        if (tt[kt] === rt) return kt;
      return -1
    }
  },
  9397: (tt, rt, Bt) => {
    var kt = Bt(9400),
      St = Bt(9388),
      Nt = Bt(9402);
    tt.exports = function(tt) {
      return St(tt) ? Nt(tt) : kt(tt)
    }
  },
  8509: (tt, rt, Bt) => {
    var kt = Bt(8515),
      St = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      Nt = /\\(\\)?/g,
      gt = kt((function(tt) {
        var rt = [];
        return 46 === tt.charCodeAt(0) && rt.push(""), tt.replace(St, (function(tt, Bt, kt, St) {
          rt.push(kt ? St.replace(Nt, "$1") : Bt || tt)
        })), rt
      }));
    tt.exports = gt
  },
  8717: (tt, rt, Bt) => {
    var kt = Bt(8424);
    tt.exports = function(tt) {
      if ("string" == typeof tt || kt(tt)) return tt;
      var rt = tt + "";
      return "0" == rt && 1 / tt == -1 / 0 ? "-0" : rt
    }
  },
  8574: tt => {
    var rt = Function.prototype.toString;
    tt.exports = function(tt) {
      if (null != tt) {
        try {
          return rt.call(tt)
        } catch (Bt) {}
        try {
          return tt + ""
        } catch (Bt) {}
      }
      return ""
    }
  },
  8416: tt => {
    var rt = /\s/;
    tt.exports = function(tt) {
      for (var Bt = tt.length; Bt-- && rt.test(tt.charAt(Bt)););
      return Bt
    }
  },
  9402: tt => {
    var rt = "\\ud800-\\udfff",
      Bt = "[" + rt + "]",
      kt = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      St = "\\ud83c[\\udffb-\\udfff]",
      Nt = "[^" + rt + "]",
      gt = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      Lt = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      Yt = "(?:" + kt + "|" + St + ")" + "?",
      Dt = "[\\ufe0e\\ufe0f]?",
      dt = Dt + Yt + ("(?:\\u200d(?:" + [Nt, gt, Lt].join("|") + ")" + Dt + Yt + ")*"),
      xt = "(?:" + [Nt + kt + "?", kt, gt, Lt, Bt].join("|") + ")",
      nt = RegExp(St + "(?=" + St + ")|" + xt + dt, "g");
    tt.exports = function(tt) {
      return tt.match(nt) || []
    }
  },
  9268: tt => {
    tt.exports = function(tt) {
      return function() {
        return tt
      }
    }
  },
  8380: (tt, rt, Bt) => {
    var kt = Bt(8383),
      St = Bt(8392),
      Nt = Bt(8405),
      gt = Math.max,
      Lt = Math.min;
    tt.exports = function(tt, rt, Bt) {
      var Yt, Dt, dt, xt, nt, Ut, Mt = 0,
        it = !1,
        Wt = !1,
        ft = !0;
      if ("function" != typeof tt) throw new TypeError("Expected a function");

      function Kt(rt) {
        var Bt = Yt,
          kt = Dt;
        return Yt = Dt = void 0, Mt = rt, xt = tt.apply(kt, Bt)
      }

      function Zt(tt) {
        var Bt = tt - Ut;
        return void 0 === Ut || Bt >= rt || Bt < 0 || Wt && tt - Mt >= dt
      }

      function Xt() {
        var tt = St();
        if (Zt(tt)) return Qt(tt);
        nt = setTimeout(Xt, function(tt) {
          var Bt = rt - (tt - Ut);
          return Wt ? Lt(Bt, dt - (tt - Mt)) : Bt
        }(tt))
      }

      function Qt(tt) {
        return nt = void 0, ft && Yt ? Kt(tt) : (Yt = Dt = void 0, xt)
      }

      function wt() {
        var tt = St(),
          Bt = Zt(tt);
        if (Yt = arguments, Dt = this, Ut = tt, Bt) {
          if (void 0 === nt) return function(tt) {
            return Mt = tt, nt = setTimeout(Xt, rt), it ? Kt(tt) : xt
          }(Ut);
          if (Wt) return clearTimeout(nt), nt = setTimeout(Xt, rt), Kt(Ut)
        }
        return void 0 === nt && (nt = setTimeout(Xt, rt)), xt
      }
      return rt = Nt(rt) || 0, kt(Bt) && (it = !!Bt.leading, dt = (Wt = "maxWait" in Bt) ? gt(Nt(Bt.maxWait) || 0, rt) : dt, ft = "trailing" in Bt ? !!Bt.trailing : ft), wt.cancel = function() {
        void 0 !== nt && clearTimeout(nt), Mt = 0, Yt = Ut = Dt = nt = void 0
      }, wt.flush = function() {
        return void 0 === nt ? xt : Qt(St())
      }, wt
    }
  },
  8642: tt => {
    tt.exports = function(tt, rt) {
      return tt === rt || tt !== tt && rt !== rt
    }
  },
  9557: (tt, rt, Bt) => {
    var kt = Bt(9562),
      St = Bt(9567),
      Nt = Bt(8876),
      gt = Bt(8474),
      Lt = Bt(8793);
    tt.exports = function(tt, rt, Bt) {
      var Yt = gt(tt) ? kt : St;
      return Bt && Lt(tt, rt, Bt) && (rt = void 0), Yt(tt, Nt(rt, 3))
    }
  },
  9654: (tt, rt, Bt) => {
    var kt = Bt(9662)(Bt(9670));
    tt.exports = kt
  },
  9670: (tt, rt, Bt) => {
    var kt = Bt(9339),
      St = Bt(8876),
      Nt = Bt(9673),
      gt = Math.max;
    tt.exports = function(tt, rt, Bt) {
      var Lt = null == tt ? 0 : tt.length;
      if (!Lt) return -1;
      var Yt = null == Bt ? 0 : Nt(Bt);
      return Yt < 0 && (Yt = gt(Lt + Yt, 0)), kt(tt, St(rt, 3), Yt)
    }
  },
  9487: (tt, rt, Bt) => {
    var kt = Bt(8839),
      St = Bt(9496);
    tt.exports = function(tt, rt) {
      return kt(St(tt, rt), 1)
    }
  },
  8486: (tt, rt, Bt) => {
    var kt = Bt(8495);
    tt.exports = function(tt, rt, Bt) {
      var St = null == tt ? void 0 : kt(tt, rt);
      return void 0 === St ? Bt : St
    }
  },
  9153: (tt, rt, Bt) => {
    var kt = Bt(9156),
      St = Bt(9160);
    tt.exports = function(tt, rt) {
      return null != tt && St(tt, rt, kt)
    }
  },
  9168: tt => {
    tt.exports = function(tt) {
      return tt
    }
  },
  8855: (tt, rt, Bt) => {
    var kt = Bt(8864),
      St = Bt(8453),
      Nt = Object.prototype,
      gt = Nt.hasOwnProperty,
      Lt = Nt.propertyIsEnumerable,
      Yt = kt(function() {
        return arguments
      }()) ? kt : function(tt) {
        return St(tt) && gt.call(tt, "callee") && !Lt.call(tt, "callee")
      };
    tt.exports = Yt
  },
  8474: tt => {
    var rt = Array.isArray;
    tt.exports = rt
  },
  8800: (tt, rt, Bt) => {
    var kt = Bt(8564),
      St = Bt(8808);
    tt.exports = function(tt) {
      return null != tt && St(tt.length) && !kt(tt)
    }
  },
  9617: (tt, rt, Bt) => {
    var kt = Bt(8427),
      St = Bt(8453);
    tt.exports = function(tt) {
      return !0 === tt || !1 === tt || St(tt) && "[object Boolean]" == kt(tt)
    }
  },
  9044: (tt, rt, Bt) => {
    tt = Bt.nmd(tt);
    var kt = Bt(8398),
      St = Bt(9047),
      Nt = rt && !rt.nodeType && rt,
      gt = Nt && tt && !tt.nodeType && tt,
      Lt = gt && gt.exports === Nt ? kt.Cx : void 0,
      Yt = (Lt ? Lt.isBuffer : void 0) || St;
    tt.exports = Yt
  },
  9500: (tt, rt, Bt) => {
    var kt = Bt(8915);
    tt.exports = function(tt, rt) {
      return kt(tt, rt)
    }
  },
  8564: (tt, rt, Bt) => {
    var kt = Bt(8427),
      St = Bt(8383);
    tt.exports = function(tt) {
      if (!St(tt)) return !1;
      var rt = kt(tt);
      return "[object Function]" == rt || "[object GeneratorFunction]" == rt || "[object AsyncFunction]" == rt || "[object Proxy]" == rt
    }
  },
  8808: tt => {
    tt.exports = function(tt) {
      return "number" == typeof tt && tt > -1 && tt % 1 == 0 && tt <= 9007199254740991
    }
  },
  8482: (tt, rt, Bt) => {
    var kt = Bt(8484);
    tt.exports = function(tt) {
      return kt(tt) && tt != +tt
    }
  },
  8726: tt => {
    tt.exports = function(tt) {
      return null == tt
    }
  },
  8484: (tt, rt, Bt) => {
    var kt = Bt(8427),
      St = Bt(8453);
    tt.exports = function(tt) {
      return "number" == typeof tt || St(tt) && "[object Number]" == kt(tt)
    }
  },
  8383: tt => {
    tt.exports = function(tt) {
      var rt = typeof tt;
      return null != tt && ("object" == rt || "function" == rt)
    }
  },
  8453: tt => {
    tt.exports = function(tt) {
      return null != tt && "object" == typeof tt
    }
  },
  9601: (tt, rt, Bt) => {
    var kt = Bt(8427),
      St = Bt(9609),
      Nt = Bt(8453),
      gt = Function.prototype,
      Lt = Object.prototype,
      Yt = gt.toString,
      Dt = Lt.hasOwnProperty,
      dt = Yt.call(Object);
    tt.exports = function(tt) {
      if (!Nt(tt) || "[object Object]" != kt(tt)) return !1;
      var rt = St(tt);
      if (null === rt) return !0;
      var Bt = Dt.call(rt, "constructor") && rt.constructor;
      return "function" == typeof Bt && Bt instanceof Bt && Yt.call(Bt) == dt
    }
  },
  8467: (tt, rt, Bt) => {
    var kt = Bt(8427),
      St = Bt(8474),
      Nt = Bt(8453);
    tt.exports = function(tt) {
      return "string" == typeof tt || !St(tt) && Nt(tt) && "[object String]" == kt(tt)
    }
  },
  8424: (tt, rt, Bt) => {
    var kt = Bt(8427),
      St = Bt(8453);
    tt.exports = function(tt) {
      return "symbol" == typeof tt || St(tt) && "[object Symbol]" == kt(tt)
    }
  },
  9054: (tt, rt, Bt) => {
    var kt = Bt(9060),
      St = Bt(9062),
      Nt = Bt(9070),
      gt = Nt && Nt.isTypedArray,
      Lt = gt ? St(gt) : kt;
    tt.exports = Lt
  },
  9024: (tt, rt, Bt) => {
    var kt = Bt(9033),
      St = Bt(9075),
      Nt = Bt(8800);
    tt.exports = function(tt) {
      return Nt(tt) ? kt(tt) : St(tt)
    }
  },
  9594: tt => {
    tt.exports = function(tt) {
      var rt = null == tt ? 0 : tt.length;
      return rt ? tt[rt - 1] : void 0
    }
  },
  9496: (tt, rt, Bt) => {
    var kt = Bt(8713),
      St = Bt(8876),
      Nt = Bt(9185),
      gt = Bt(8474);
    tt.exports = function(tt, rt) {
      return (gt(tt) ? kt : Nt)(tt, St(rt, 3))
    }
  },
  9544: (tt, rt, Bt) => {
    var kt = Bt(9551),
      St = Bt(9194),
      Nt = Bt(8876);
    tt.exports = function(tt, rt) {
      var Bt = {};
      return rt = Nt(rt, 3), St(tt, (function(tt, St, Nt) {
        kt(Bt, St, rt(tt, St, Nt))
      })), Bt
    }
  },
  9464: (tt, rt, Bt) => {
    var kt = Bt(9469),
      St = Bt(9472),
      Nt = Bt(9168);
    tt.exports = function(tt) {
      return tt && tt.length ? kt(tt, Nt, St) : void 0
    }
  },
  8520: (tt, rt, Bt) => {
    var kt = Bt(8523);

    function St(tt, rt) {
      if ("function" != typeof tt || null != rt && "function" != typeof rt) throw new TypeError("Expected a function");
      var Bt = function() {
        var kt = arguments,
          St = rt ? rt.apply(this, kt) : kt[0],
          Nt = Bt.cache;
        if (Nt.has(St)) return Nt.get(St);
        var gt = tt.apply(this, kt);
        return Bt.cache = Nt.set(St, gt) || Nt, gt
      };
      return Bt.cache = new(St.Cache || kt), Bt
    }
    St.Cache = kt, tt.exports = St
  },
  9479: (tt, rt, Bt) => {
    var kt = Bt(9469),
      St = Bt(9481),
      Nt = Bt(9168);
    tt.exports = function(tt) {
      return tt && tt.length ? kt(tt, Nt, St) : void 0
    }
  },
  9359: tt => {
    tt.exports = function() {}
  },
  8392: (tt, rt, Bt) => {
    var kt = Bt(8398);
    tt.exports = function() {
      return kt.Date.now()
    }
  },
  9172: (tt, rt, Bt) => {
    var kt = Bt(9175),
      St = Bt(9180),
      Nt = Bt(8504),
      gt = Bt(8717);
    tt.exports = function(tt) {
      return Nt(tt) ? kt(gt(tt)) : St(tt)
    }
  },
  8778: (tt, rt, Bt) => {
    var kt = Bt(8782)();
    tt.exports = kt
  },
  9634: (tt, rt, Bt) => {
    var kt = Bt(8952),
      St = Bt(8876),
      Nt = Bt(9642),
      gt = Bt(8474),
      Lt = Bt(8793);
    tt.exports = function(tt, rt, Bt) {
      var Yt = gt(tt) ? kt : Nt;
      return Bt && Lt(tt, rt, Bt) && (rt = void 0), Yt(tt, St(rt, 3))
    }
  },
  8833: (tt, rt, Bt) => {
    var kt = Bt(8839),
      St = Bt(8867),
      Nt = Bt(9237),
      gt = Bt(8793),
      Lt = Nt((function(tt, rt) {
        if (null == tt) return [];
        var Bt = rt.length;
        return Bt > 1 && gt(tt, rt[0], rt[1]) ? rt = [] : Bt > 2 && gt(rt[0], rt[1], rt[2]) && (rt = [rt[0]]), St(tt, kt(rt, 1), [])
      }));
    tt.exports = Lt
  },
  9018: tt => {
    tt.exports = function() {
      return []
    }
  },
  9047: tt => {
    tt.exports = function() {
      return !1
    }
  },
  8378: (tt, rt, Bt) => {
    var kt = Bt(8380),
      St = Bt(8383);
    tt.exports = function(tt, rt, Bt) {
      var Nt = !0,
        gt = !0;
      if ("function" != typeof tt) throw new TypeError("Expected a function");
      return St(Bt) && (Nt = "leading" in Bt ? !!Bt.leading : Nt, gt = "trailing" in Bt ? !!Bt.trailing : gt), kt(tt, rt, {
        leading: Nt,
        maxWait: rt,
        trailing: gt
      })
    }
  },
  8826: (tt, rt, Bt) => {
    var kt = Bt(8405),
      St = 1 / 0;
    tt.exports = function(tt) {
      return tt ? (tt = kt(tt)) === St || tt === -1 / 0 ? 17976931348623157e292 * (tt < 0 ? -1 : 1) : tt === tt ? tt : 0 : 0 === tt ? tt : 0
    }
  },
  9673: (tt, rt, Bt) => {
    var kt = Bt(8826);
    tt.exports = function(tt) {
      var rt = kt(tt),
        Bt = rt % 1;
      return rt === rt ? Bt ? rt - Bt : rt : 0
    }
  },
  8405: (tt, rt, Bt) => {
    var kt = Bt(8408),
      St = Bt(8383),
      Nt = Bt(8424),
      gt = /^[-+]0x[0-9a-f]+$/i,
      Lt = /^0b[01]+$/i,
      Yt = /^0o[0-7]+$/i,
      Dt = parseInt;
    tt.exports = function(tt) {
      if ("number" == typeof tt) return tt;
      if (Nt(tt)) return NaN;
      if (St(tt)) {
        var rt = "function" == typeof tt.valueOf ? tt.valueOf() : tt;
        tt = St(rt) ? rt + "" : rt
      }
      if ("string" != typeof tt) return 0 === tt ? tt : +tt;
      tt = kt(tt);
      var Bt = Lt.test(tt);
      return Bt || Yt.test(tt) ? Dt(tt.slice(2), Bt ? 2 : 8) : gt.test(tt) ? NaN : +tt
    }
  },
  8702: (tt, rt, Bt) => {
    var kt = Bt(8705);
    tt.exports = function(tt) {
      return null == tt ? "" : kt(tt)
    }
  },
  9314: (tt, rt, Bt) => {
    var kt = Bt(8876),
      St = Bt(9320);
    tt.exports = function(tt, rt) {
      return tt && tt.length ? St(tt, kt(rt, 2)) : []
    }
  },
  9375: (tt, rt, Bt) => {
    var kt = Bt(9377)("toUpperCase");
    tt.exports = kt
  },
  8279: (tt, rt, Bt) => {
    var kt = Bt(8287);

    function St() {}

    function Nt() {}
    Nt.resetWarningCache = St, tt.exports = function() {
      function tt(tt, rt, Bt, St, Nt, gt) {
        if (gt !== kt) {
          var Lt = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Lt.name = "Invariant Violation", Lt
        }
      }

      function rt() {
        return tt
      }
      tt.isRequired = tt;
      var Bt = {
        array: tt,
        bigint: tt,
        bool: tt,
        func: tt,
        number: tt,
        object: tt,
        string: tt,
        symbol: tt,
        any: tt,
        arrayOf: rt,
        element: tt,
        elementType: tt,
        instanceOf: rt,
        node: tt,
        objectOf: rt,
        oneOf: rt,
        oneOfType: rt,
        shape: rt,
        exact: rt,
        checkPropTypes: Nt,
        resetWarningCache: St
      };
      return Bt.PropTypes = Bt, Bt
    }
  },
  8271: (tt, rt, Bt) => {
    tt.exports = Bt(8279)()
  },
  8287: tt => {
    tt.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9432: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Vr
    });
    var kt = Bt(69),
      St = Bt(8271),
      Nt = Bt.n(St);
    const {
      getOwnPropertyNames: gt,
      getOwnPropertySymbols: Lt
    } = Object, {
      hasOwnProperty: Yt
    } = Object.prototype;

    function Dt(tt, rt) {
      return function(Bt, kt, St) {
        return tt(Bt, kt, St) && rt(Bt, kt, St)
      }
    }

    function dt(tt) {
      return function(rt, Bt, kt) {
        if (!rt || !Bt || "object" !== typeof rt || "object" !== typeof Bt) return tt(rt, Bt, kt);
        const {
          cache: St
        } = kt, Nt = St.get(rt), gt = St.get(Bt);
        if (Nt && gt) return Nt === Bt && gt === rt;
        St.set(rt, Bt), St.set(Bt, rt);
        const Lt = tt(rt, Bt, kt);
        return St.delete(rt), St.delete(Bt), Lt
      }
    }

    function xt(tt) {
      return gt(tt).concat(Lt(tt))
    }
    const nt = Object.hasOwn || ((tt, rt) => Yt.call(tt, rt));

    function Ut(tt, rt) {
      return tt === rt || !tt && !rt && tt !== tt && rt !== rt
    }
    const {
      getOwnPropertyDescriptor: Mt,
      keys: it
    } = Object;

    function Wt(tt, rt) {
      return tt.byteLength === rt.byteLength && mt(new Uint8Array(tt), new Uint8Array(rt))
    }

    function ft(tt, rt, Bt) {
      let kt = tt.length;
      if (rt.length !== kt) return !1;
      for (; kt-- > 0;)
        if (!Bt.equals(tt[kt], rt[kt], kt, kt, tt, rt, Bt)) return !1;
      return !0
    }

    function Kt(tt, rt) {
      return tt.byteLength === rt.byteLength && mt(new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength), new Uint8Array(rt.buffer, rt.byteOffset, rt.byteLength))
    }

    function Zt(tt, rt) {
      return Ut(tt.getTime(), rt.getTime())
    }

    function Xt(tt, rt) {
      return tt.name === rt.name && tt.message === rt.message && tt.cause === rt.cause && tt.stack === rt.stack
    }

    function Qt(tt, rt) {
      return tt === rt
    }

    function wt(tt, rt, Bt) {
      const kt = tt.size;
      if (kt !== rt.size) return !1;
      if (!kt) return !0;
      const St = new Array(kt),
        Nt = tt.entries();
      let gt, Lt, Yt = 0;
      for (;
        (gt = Nt.next()) && !gt.done;) {
        const kt = rt.entries();
        let Nt = !1,
          Dt = 0;
        for (;
          (Lt = kt.next()) && !Lt.done;) {
          if (St[Dt]) {
            Dt++;
            continue
          }
          const kt = gt.value,
            dt = Lt.value;
          if (Bt.equals(kt[0], dt[0], Yt, Dt, tt, rt, Bt) && Bt.equals(kt[1], dt[1], kt[0], dt[0], tt, rt, Bt)) {
            Nt = St[Dt] = !0;
            break
          }
          Dt++
        }
        if (!Nt) return !1;
        Yt++
      }
      return !0
    }
    const ht = Ut;

    function Ot(tt, rt, Bt) {
      const kt = it(tt);
      let St = kt.length;
      if (it(rt).length !== St) return !1;
      for (; St-- > 0;)
        if (!Ft(tt, rt, Bt, kt[St])) return !1;
      return !0
    }

    function jt(tt, rt, Bt) {
      const kt = xt(tt);
      let St, Nt, gt, Lt = kt.length;
      if (xt(rt).length !== Lt) return !1;
      for (; Lt-- > 0;) {
        if (St = kt[Lt], !Ft(tt, rt, Bt, St)) return !1;
        if (Nt = Mt(tt, St), gt = Mt(rt, St), (Nt || gt) && (!Nt || !gt || Nt.configurable !== gt.configurable || Nt.enumerable !== gt.enumerable || Nt.writable !== gt.writable)) return !1
      }
      return !0
    }

    function Pt(tt, rt) {
      return Ut(tt.valueOf(), rt.valueOf())
    }

    function ct(tt, rt) {
      return tt.source === rt.source && tt.flags === rt.flags
    }

    function bt(tt, rt, Bt) {
      const kt = tt.size;
      if (kt !== rt.size) return !1;
      if (!kt) return !0;
      const St = new Array(kt),
        Nt = tt.values();
      let gt, Lt;
      for (;
        (gt = Nt.next()) && !gt.done;) {
        const kt = rt.values();
        let Nt = !1,
          Yt = 0;
        for (;
          (Lt = kt.next()) && !Lt.done;) {
          if (!St[Yt] && Bt.equals(gt.value, Lt.value, gt.value, Lt.value, tt, rt, Bt)) {
            Nt = St[Yt] = !0;
            break
          }
          Yt++
        }
        if (!Nt) return !1
      }
      return !0
    }

    function mt(tt, rt) {
      let Bt = tt.byteLength;
      if (rt.byteLength !== Bt || tt.byteOffset !== rt.byteOffset) return !1;
      for (; Bt-- > 0;)
        if (tt[Bt] !== rt[Bt]) return !1;
      return !0
    }

    function yt(tt, rt) {
      return tt.hostname === rt.hostname && tt.pathname === rt.pathname && tt.protocol === rt.protocol && tt.port === rt.port && tt.hash === rt.hash && tt.username === rt.username && tt.password === rt.password
    }

    function Ft(tt, rt, Bt, kt) {
      return !("_owner" !== kt && "__o" !== kt && "__v" !== kt || !tt.$$typeof && !rt.$$typeof) || nt(rt, kt) && Bt.equals(tt[kt], rt[kt], kt, kt, tt, rt, Bt)
    }
    const pt = {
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
      st = Object.prototype.toString;

    function Ct(tt) {
      let {
        areArrayBuffersEqual: rt,
        areArraysEqual: Bt,
        areDataViewsEqual: kt,
        areDatesEqual: St,
        areErrorsEqual: Nt,
        areFunctionsEqual: gt,
        areMapsEqual: Lt,
        areNumbersEqual: Yt,
        areObjectsEqual: Dt,
        arePrimitiveWrappersEqual: dt,
        areRegExpsEqual: xt,
        areSetsEqual: nt,
        areTypedArraysEqual: Ut,
        areUrlsEqual: Mt,
        unknownTagComparators: it
      } = tt;
      return function(tt, Wt, ft) {
        if (tt === Wt) return !0;
        if (null == tt || null == Wt) return !1;
        const Kt = typeof tt;
        if (Kt !== typeof Wt) return !1;
        if ("object" !== Kt) return "number" === Kt ? Yt(tt, Wt, ft) : "function" === Kt && gt(tt, Wt, ft);
        const Zt = tt.constructor;
        if (Zt !== Wt.constructor) return !1;
        if (Zt === Object) return Dt(tt, Wt, ft);
        if (Array.isArray(tt)) return Bt(tt, Wt, ft);
        if (Zt === Date) return St(tt, Wt, ft);
        if (Zt === RegExp) return xt(tt, Wt, ft);
        if (Zt === Map) return Lt(tt, Wt, ft);
        if (Zt === Set) return nt(tt, Wt, ft);
        const Xt = st.call(tt);
        if ("[object Date]" === Xt) return St(tt, Wt, ft);
        if ("[object RegExp]" === Xt) return xt(tt, Wt, ft);
        if ("[object Map]" === Xt) return Lt(tt, Wt, ft);
        if ("[object Set]" === Xt) return nt(tt, Wt, ft);
        if ("[object Object]" === Xt) return "function" !== typeof tt.then && "function" !== typeof Wt.then && Dt(tt, Wt, ft);
        if ("[object URL]" === Xt) return Mt(tt, Wt, ft);
        if ("[object Error]" === Xt) return Nt(tt, Wt, ft);
        if ("[object Arguments]" === Xt) return Dt(tt, Wt, ft);
        if (pt[Xt]) return Ut(tt, Wt, ft);
        if ("[object ArrayBuffer]" === Xt) return rt(tt, Wt, ft);
        if ("[object DataView]" === Xt) return kt(tt, Wt, ft);
        if ("[object Boolean]" === Xt || "[object Number]" === Xt || "[object String]" === Xt) return dt(tt, Wt, ft);
        if (it) {
          let rt = it[Xt];
          if (!rt) {
            const Bt = null != (Qt = tt) ? Qt[Symbol.toStringTag] : void 0;
            Bt && (rt = it[Bt])
          }
          if (rt) return rt(tt, Wt, ft)
        }
        var Qt;
        return !1
      }
    }
    const Vt = Tt();
    Tt({
      strict: !0
    }), Tt({
      circular: !0
    }), Tt({
      circular: !0,
      strict: !0
    }), Tt({
      createInternalComparator: () => Ut
    }), Tt({
      strict: !0,
      createInternalComparator: () => Ut
    }), Tt({
      circular: !0,
      createInternalComparator: () => Ut
    }), Tt({
      circular: !0,
      createInternalComparator: () => Ut,
      strict: !0
    });

    function Tt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: rt = !1,
        createInternalComparator: Bt,
        createState: kt,
        strict: St = !1
      } = tt, Nt = function(tt) {
        let {
          circular: rt,
          createCustomConfig: Bt,
          strict: kt
        } = tt, St = {
          areArrayBuffersEqual: Wt,
          areArraysEqual: kt ? jt : ft,
          areDataViewsEqual: Kt,
          areDatesEqual: Zt,
          areErrorsEqual: Xt,
          areFunctionsEqual: Qt,
          areMapsEqual: kt ? Dt(wt, jt) : wt,
          areNumbersEqual: ht,
          areObjectsEqual: kt ? jt : Ot,
          arePrimitiveWrappersEqual: Pt,
          areRegExpsEqual: ct,
          areSetsEqual: kt ? Dt(bt, jt) : bt,
          areTypedArraysEqual: kt ? Dt(mt, jt) : mt,
          areUrlsEqual: yt,
          unknownTagComparators: void 0
        };
        if (Bt && (St = Object.assign({}, St, Bt(St))), rt) {
          const tt = dt(St.areArraysEqual),
            rt = dt(St.areMapsEqual),
            Bt = dt(St.areObjectsEqual),
            kt = dt(St.areSetsEqual);
          St = Object.assign({}, St, {
            areArraysEqual: tt,
            areMapsEqual: rt,
            areObjectsEqual: Bt,
            areSetsEqual: kt
          })
        }
        return St
      }(tt), gt = Ct(Nt);
      var Lt;
      return function(tt) {
        let {
          circular: rt,
          comparator: Bt,
          createState: kt,
          equals: St,
          strict: Nt
        } = tt;
        if (kt) return function(tt, gt) {
          const {
            cache: Lt = (rt ? new WeakMap : void 0),
            meta: Yt
          } = kt();
          return Bt(tt, gt, {
            cache: Lt,
            equals: St,
            meta: Yt,
            strict: Nt
          })
        };
        if (rt) return function(tt, rt) {
          return Bt(tt, rt, {
            cache: new WeakMap,
            equals: St,
            meta: void 0,
            strict: Nt
          })
        };
        const gt = {
          cache: void 0,
          equals: St,
          meta: void 0,
          strict: Nt
        };
        return function(tt, rt) {
          return Bt(tt, rt, gt)
        }
      }({
        circular: rt,
        comparator: gt,
        createState: kt,
        equals: Bt ? Bt(gt) : (Lt = gt, function(tt, rt, Bt, kt, St, Nt, gt) {
          return Lt(tt, rt, gt)
        }),
        strict: St
      })
    }

    function ut(tt) {
      var rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Bt = -1;
      requestAnimationFrame((function kt(St) {
        Bt < 0 && (Bt = St), St - Bt > rt ? (tt(St), Bt = -1) : function(tt) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(tt)
        }(kt)
      }))
    }

    function Jt(tt) {
      return Jt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Jt(tt)
    }

    function At(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt) {
        if ("undefined" !== typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || function(tt, rt) {
        if (!tt) return;
        if ("string" === typeof tt) return qt(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        "Object" === Bt && tt.constructor && (Bt = tt.constructor.name);
        if ("Map" === Bt || "Set" === Bt) return Array.from(tt);
        if ("Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt)) return qt(tt, rt)
      }(tt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qt(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }

    function zt() {
      var tt = function() {
          return null
        },
        rt = !1,
        Bt = function Bt(kt) {
          if (!rt) {
            if (Array.isArray(kt)) {
              if (!kt.length) return;
              var St = At(kt),
                Nt = St[0],
                gt = St.slice(1);
              return "number" === typeof Nt ? void ut(Bt.bind(null, gt), Nt) : (Bt(Nt), void ut(Bt.bind(null, gt)))
            }
            "object" === Jt(kt) && tt(kt), "function" === typeof kt && kt()
          }
        };
      return {
        stop: function() {
          rt = !0
        },
        start: function(tt) {
          rt = !1, Bt(tt)
        },
        subscribe: function(rt) {
          return tt = rt,
            function() {
              tt = function() {
                return null
              }
            }
        }
      }
    }

    function lt(tt) {
      return lt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, lt(tt)
    }

    function ot(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function et(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? ot(Object(Bt), !0).forEach((function(rt) {
          Ht(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : ot(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function Ht(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" !== lt(tt) || null === tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" !== lt(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" === lt(rt) ? rt : String(rt)
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }
    var vt = function(tt) {
        return tt
      },
      It = function(tt, rt) {
        return Object.keys(rt).reduce((function(Bt, kt) {
          return et(et({}, Bt), {}, Ht({}, kt, tt(kt, rt[kt])))
        }), {})
      },
      Gt = function(tt, rt, Bt) {
        return tt.map((function(tt) {
          return "".concat((kt = tt, kt.replace(/([A-Z])/g, (function(tt) {
            return "-".concat(tt.toLowerCase())
          }))), " ").concat(rt, "ms ").concat(Bt);
          var kt
        })).join(",")
      };

    function Rt(tt, rt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, rt) {
        var Bt = null == tt ? null : "undefined" != typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null != Bt) {
          var kt, St, Nt, gt, Lt = [],
            Yt = !0,
            Dt = !1;
          try {
            if (Nt = (Bt = Bt.call(tt)).next, 0 === rt) {
              if (Object(Bt) !== Bt) return;
              Yt = !1
            } else
              for (; !(Yt = (kt = Nt.call(Bt)).done) && (Lt.push(kt.value), Lt.length !== rt); Yt = !0);
          } catch (tt) {
            Dt = !0, St = tt
          } finally {
            try {
              if (!Yt && null != Bt.return && (gt = Bt.return(), Object(gt) !== gt)) return
            } finally {
              if (Dt) throw St
            }
          }
          return Lt
        }
      }(tt, rt) || tr(tt, rt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Et(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return rr(tt)
      }(tt) || function(tt) {
        if ("undefined" !== typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || tr(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function tr(tt, rt) {
      if (tt) {
        if ("string" === typeof tt) return rr(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        return "Object" === Bt && tt.constructor && (Bt = tt.constructor.name), "Map" === Bt || "Set" === Bt ? Array.from(tt) : "Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt) ? rr(tt, rt) : void 0
      }
    }

    function rr(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }
    var Br = 1e-4,
      kr = function(tt, rt) {
        return [0, 3 * tt, 3 * rt - 6 * tt, 3 * tt - 3 * rt + 1]
      },
      Sr = function(tt, rt) {
        return tt.map((function(tt, Bt) {
          return tt * Math.pow(rt, Bt)
        })).reduce((function(tt, rt) {
          return tt + rt
        }))
      },
      Nr = function(tt, rt) {
        return function(Bt) {
          var kt = kr(tt, rt);
          return Sr(kt, Bt)
        }
      },
      gr = function() {
        for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
        var kt = rt[0],
          St = rt[1],
          Nt = rt[2],
          gt = rt[3];
        if (1 === rt.length) switch (rt[0]) {
          case "linear":
            kt = 0, St = 0, Nt = 1, gt = 1;
            break;
          case "ease":
            kt = .25, St = .1, Nt = .25, gt = 1;
            break;
          case "ease-in":
            kt = .42, St = 0, Nt = 1, gt = 1;
            break;
          case "ease-out":
            kt = .42, St = 0, Nt = .58, gt = 1;
            break;
          case "ease-in-out":
            kt = 0, St = 0, Nt = .58, gt = 1;
            break;
          default:
            var Lt = rt[0].split("(");
            if ("cubic-bezier" === Lt[0] && 4 === Lt[1].split(")")[0].split(",").length) {
              var Yt = Rt(Lt[1].split(")")[0].split(",").map((function(tt) {
                return parseFloat(tt)
              })), 4);
              kt = Yt[0], St = Yt[1], Nt = Yt[2], gt = Yt[3]
            }
        } [kt, Nt, St, gt].every((function(tt) {
          return "number" === typeof tt && tt >= 0 && tt <= 1
        }));
        var Dt, dt, xt = Nr(kt, Nt),
          nt = Nr(St, gt),
          Ut = (Dt = kt, dt = Nt, function(tt) {
            var rt = kr(Dt, dt),
              Bt = [].concat(Et(rt.map((function(tt, rt) {
                return tt * rt
              })).slice(1)), [0]);
            return Sr(Bt, tt)
          }),
          Mt = function(tt) {
            for (var rt, Bt = tt > 1 ? 1 : tt, kt = Bt, St = 0; St < 8; ++St) {
              var Nt = xt(kt) - Bt,
                gt = Ut(kt);
              if (Math.abs(Nt - Bt) < Br || gt < Br) return nt(kt);
              kt = (rt = kt - Nt / gt) > 1 ? 1 : rt < 0 ? 0 : rt
            }
            return nt(kt)
          };
        return Mt.isStepper = !1, Mt
      },
      Lr = function() {
        for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
        var kt = rt[0];
        if ("string" === typeof kt) switch (kt) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return gr(kt);
          case "spring":
            return function() {
              var tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                rt = tt.stiff,
                Bt = void 0 === rt ? 100 : rt,
                kt = tt.damping,
                St = void 0 === kt ? 8 : kt,
                Nt = tt.dt,
                gt = void 0 === Nt ? 17 : Nt,
                Lt = function(tt, rt, kt) {
                  var Nt = kt + (-(tt - rt) * Bt - kt * St) * gt / 1e3,
                    Lt = kt * gt / 1e3 + tt;
                  return Math.abs(Lt - rt) < Br && Math.abs(Nt) < Br ? [rt, 0] : [Lt, Nt]
                };
              return Lt.isStepper = !0, Lt.dt = gt, Lt
            }();
          default:
            if ("cubic-bezier" === kt.split("(")[0]) return gr(kt)
        }
        return "function" === typeof kt ? kt : null
      };

    function Yr(tt) {
      return Yr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Yr(tt)
    }

    function Dr(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return ir(tt)
      }(tt) || function(tt) {
        if ("undefined" !== typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || Mr(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dr(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function xr(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? dr(Object(Bt), !0).forEach((function(rt) {
          nr(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : dr(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function nr(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" !== Yr(tt) || null === tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" !== Yr(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" === Yr(rt) ? rt : String(rt)
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function Ur(tt, rt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, rt) {
        var Bt = null == tt ? null : "undefined" != typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null != Bt) {
          var kt, St, Nt, gt, Lt = [],
            Yt = !0,
            Dt = !1;
          try {
            if (Nt = (Bt = Bt.call(tt)).next, 0 === rt) {
              if (Object(Bt) !== Bt) return;
              Yt = !1
            } else
              for (; !(Yt = (kt = Nt.call(Bt)).done) && (Lt.push(kt.value), Lt.length !== rt); Yt = !0);
          } catch (tt) {
            Dt = !0, St = tt
          } finally {
            try {
              if (!Yt && null != Bt.return && (gt = Bt.return(), Object(gt) !== gt)) return
            } finally {
              if (Dt) throw St
            }
          }
          return Lt
        }
      }(tt, rt) || Mr(tt, rt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Mr(tt, rt) {
      if (tt) {
        if ("string" === typeof tt) return ir(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        return "Object" === Bt && tt.constructor && (Bt = tt.constructor.name), "Map" === Bt || "Set" === Bt ? Array.from(tt) : "Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt) ? ir(tt, rt) : void 0
      }
    }

    function ir(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }
    var Wr = function(tt, rt, Bt) {
        return tt + (rt - tt) * Bt
      },
      fr = function(tt) {
        return tt.from !== tt.to
      },
      Kr = function tt(rt, Bt, kt) {
        var St = It((function(tt, Bt) {
          if (fr(Bt)) {
            var kt = Ur(rt(Bt.from, Bt.to, Bt.mF), 2),
              St = kt[0],
              Nt = kt[1];
            return xr(xr({}, Bt), {}, {
              from: St,
              mF: Nt
            })
          }
          return Bt
        }), Bt);
        return kt < 1 ? It((function(tt, rt) {
          return fr(rt) ? xr(xr({}, rt), {}, {
            mF: Wr(rt.mF, St[tt].mF, kt),
            from: Wr(rt.from, St[tt].from, kt)
          }) : rt
        }), Bt) : tt(rt, St, kt - 1)
      };
    const Zr = function(tt, rt, Bt, kt, St) {
      var Nt, gt, Lt, Yt, Dt = (Nt = tt, gt = rt, [Object.keys(Nt), Object.keys(gt)].reduce((function(tt, rt) {
          return tt.filter((function(tt) {
            return rt.includes(tt)
          }))
        }))),
        dt = Dt.reduce((function(Bt, kt) {
          return xr(xr({}, Bt), {}, nr({}, kt, [tt[kt], rt[kt]]))
        }), {}),
        xt = Dt.reduce((function(Bt, kt) {
          return xr(xr({}, Bt), {}, nr({}, kt, {
            from: tt[kt],
            mF: 0,
            to: rt[kt]
          }))
        }), {}),
        nt = -1,
        Ut = function() {
          return null
        };
      return Ut = Bt.isStepper ? function(kt) {
          Lt || (Lt = kt);
          var Nt = (kt - Lt) / Bt.dt;
          xt = Kr(Bt, xt, Nt), St(xr(xr(xr({}, tt), rt), It((function(tt, rt) {
            return rt.from
          }), xt))), Lt = kt, Object.values(xt).filter(fr).length && (nt = requestAnimationFrame(Ut))
        } : function(Nt) {
          Yt || (Yt = Nt);
          var gt = (Nt - Yt) / kt,
            Lt = It((function(tt, rt) {
              return Wr.apply(void 0, Dr(rt).concat([Bt(gt)]))
            }), dt);
          if (St(xr(xr(xr({}, tt), rt), Lt)), gt < 1) nt = requestAnimationFrame(Ut);
          else {
            var Dt = It((function(tt, rt) {
              return Wr.apply(void 0, Dr(rt).concat([Bt(1)]))
            }), dt);
            St(xr(xr(xr({}, tt), rt), Dt))
          }
        },
        function() {
          return requestAnimationFrame(Ut),
            function() {
              cancelAnimationFrame(nt)
            }
        }
    };

    function Xr(tt) {
      return Xr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Xr(tt)
    }
    var Qr = ["children", "Gx", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function wr(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt, kt, St = {},
          Nt = Object.keys(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || (St[Bt] = tt[Bt]);
        return St
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }

    function hr(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return Or(tt)
      }(tt) || function(tt) {
        if ("undefined" !== typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || function(tt, rt) {
        if (!tt) return;
        if ("string" === typeof tt) return Or(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        "Object" === Bt && tt.constructor && (Bt = tt.constructor.name);
        if ("Map" === Bt || "Set" === Bt) return Array.from(tt);
        if ("Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt)) return Or(tt, rt)
      }(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Or(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }

    function jr(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function Pr(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? jr(Object(Bt), !0).forEach((function(rt) {
          cr(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : jr(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function cr(tt, rt, Bt) {
      return (rt = mr(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function br(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, mr(kt.key), kt)
      }
    }

    function mr(tt) {
      var rt = function(tt, rt) {
        if ("object" !== Xr(tt) || null === tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" !== Xr(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" === Xr(rt) ? rt : String(rt)
    }

    function yr(tt, rt) {
      return yr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(tt, rt) {
        return tt.__proto__ = rt, tt
      }, yr(tt, rt)
    }

    function Fr(tt) {
      var rt = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (tt) {
          return !1
        }
      }();
      return function() {
        var Bt, kt = sr(tt);
        if (rt) {
          var St = sr(this).constructor;
          Bt = Reflect.construct(kt, arguments, St)
        } else Bt = kt.apply(this, arguments);
        return pr(this, Bt)
      }
    }

    function pr(tt, rt) {
      if (rt && ("object" === Xr(rt) || "function" === typeof rt)) return rt;
      if (void 0 !== rt) throw new TypeError("Derived constructors may only return object or undefined");
      return ar(tt)
    }

    function ar(tt) {
      if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return tt
    }

    function sr(tt) {
      return sr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, sr(tt)
    }
    var Cr = function(tt) {
      ! function(tt, rt) {
        if ("function" !== typeof rt && null !== rt) throw new TypeError("Super expression must either be null or a function");
        tt.prototype = Object.create(rt && rt.prototype, {
          constructor: {
            value: tt,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(tt, "prototype", {
          writable: !1
        }), rt && yr(tt, rt)
      }(gt, tt);
      var rt, Bt, St, Nt = Fr(gt);

      function gt(tt, rt) {
        var Bt;
        ! function(tt, rt) {
          if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
        }(this, gt);
        var kt = (Bt = Nt.call(this, tt, rt)).props,
          St = kt.isActive,
          Lt = kt.attributeName,
          Yt = kt.from,
          Dt = kt.to,
          dt = kt.steps,
          xt = kt.children,
          nt = kt.duration;
        if (Bt.handleStyleChange = Bt.handleStyleChange.bind(ar(Bt)), Bt.changeStyle = Bt.changeStyle.bind(ar(Bt)), !St || nt <= 0) return Bt.state = {
          style: {}
        }, "function" === typeof xt && (Bt.state = {
          style: Dt
        }), pr(Bt);
        if (dt && dt.length) Bt.state = {
          style: dt[0].style
        };
        else if (Yt) {
          if ("function" === typeof xt) return Bt.state = {
            style: Yt
          }, pr(Bt);
          Bt.state = {
            style: Lt ? cr({}, Lt, Yt) : Yt
          }
        } else Bt.state = {
          style: {}
        };
        return Bt
      }
      return rt = gt, (Bt = [{
        key: "componentDidMount",
        value: function() {
          var tt = this.props,
            rt = tt.isActive,
            Bt = tt.canBegin;
          this.mounted = !0, rt && Bt && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(tt) {
          var rt = this.props,
            Bt = rt.isActive,
            kt = rt.canBegin,
            St = rt.attributeName,
            Nt = rt.shouldReAnimate,
            gt = rt.to,
            Lt = rt.from,
            Yt = this.state.style;
          if (kt)
            if (Bt) {
              if (!(Vt(tt.to, gt) && tt.canBegin && tt.isActive)) {
                var Dt = !tt.canBegin || !tt.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var dt = Dt || Nt ? Lt : tt.to;
                if (this.state && Yt) {
                  var xt = {
                    style: St ? cr({}, St, dt) : dt
                  };
                  (St && Yt[St] !== dt || !St && Yt !== dt) && this.setState(xt)
                }
                this.runAnimation(Pr(Pr({}, this.props), {}, {
                  from: dt,
                  Gx: 0
                }))
              }
            } else {
              var nt = {
                style: St ? cr({}, St, gt) : gt
              };
              this.state && Yt && (St && Yt[St] !== gt || !St && Yt !== gt) && this.setState(nt)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var tt = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), tt && tt()
        }
      }, {
        key: "handleStyleChange",
        value: function(tt) {
          this.changeStyle(tt)
        }
      }, {
        key: "changeStyle",
        value: function(tt) {
          this.mounted && this.setState({
            style: tt
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(tt) {
          var rt = this,
            Bt = tt.from,
            kt = tt.to,
            St = tt.duration,
            Nt = tt.easing,
            gt = tt.Gx,
            Lt = tt.onAnimationEnd,
            Yt = tt.onAnimationStart,
            Dt = Zr(Bt, kt, Lr(Nt), St, this.changeStyle);
          this.manager.start([Yt, gt, function() {
            rt.stopJSAnimation = Dt()
          }, St, Lt])
        }
      }, {
        key: "runStepAnimation",
        value: function(tt) {
          var rt = this,
            Bt = tt.steps,
            kt = tt.Gx,
            St = tt.onAnimationStart,
            Nt = Bt[0],
            gt = Nt.style,
            Lt = Nt.duration,
            Yt = void 0 === Lt ? 0 : Lt;
          return this.manager.start([St].concat(hr(Bt.reduce((function(tt, kt, St) {
            if (0 === St) return tt;
            var Nt = kt.duration,
              gt = kt.easing,
              Lt = void 0 === gt ? "ease" : gt,
              Yt = kt.style,
              Dt = kt.properties,
              dt = kt.onAnimationEnd,
              xt = St > 0 ? Bt[St - 1] : kt,
              nt = Dt || Object.keys(Yt);
            if ("function" === typeof Lt || "spring" === Lt) return [].concat(hr(tt), [rt.runJSAnimation.bind(rt, {
              from: xt.style,
              to: Yt,
              duration: Nt,
              easing: Lt
            }), Nt]);
            var Ut = Gt(nt, Nt, Lt),
              Mt = Pr(Pr(Pr({}, xt.style), Yt), {}, {
                transition: Ut
              });
            return [].concat(hr(tt), [Mt, Nt, dt]).filter(vt)
          }), [gt, Math.max(Yt, kt)])), [tt.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(tt) {
          this.manager || (this.manager = zt());
          var rt = tt.Gx,
            Bt = tt.duration,
            kt = tt.attributeName,
            St = tt.to,
            Nt = tt.easing,
            gt = tt.onAnimationStart,
            Lt = tt.onAnimationEnd,
            Yt = tt.steps,
            Dt = tt.children,
            dt = this.manager;
          if (this.unSubscribe = dt.subscribe(this.handleStyleChange), "function" !== typeof Nt && "function" !== typeof Dt && "spring" !== Nt)
            if (Yt.length > 1) this.runStepAnimation(tt);
            else {
              var xt = kt ? cr({}, kt, St) : St,
                nt = Gt(Object.keys(xt), Bt, Nt);
              dt.start([gt, rt, Pr(Pr({}, xt), {}, {
                transition: nt
              }), Bt, Lt])
            }
          else this.runJSAnimation(tt)
        }
      }, {
        key: "render",
        value: function() {
          var tt = this.props,
            rt = tt.children,
            Bt = (tt.Gx, tt.duration),
            St = (tt.attributeName, tt.easing, tt.isActive),
            Nt = (tt.steps, tt.from, tt.to, tt.canBegin, tt.onAnimationEnd, tt.shouldReAnimate, tt.onAnimationReStart, wr(tt, Qr)),
            gt = kt.Children.count(rt),
            Lt = this.state.style;
          if ("function" === typeof rt) return rt(Lt);
          if (!St || 0 === gt || Bt <= 0) return rt;
          var Yt = function(tt) {
            var rt = tt.props,
              Bt = rt.style,
              St = void 0 === Bt ? {} : Bt,
              gt = rt.className;
            return (0, kt.cloneElement)(tt, Pr(Pr({}, Nt), {}, {
              style: Pr(Pr({}, St), Lt),
              className: gt
            }))
          };
          return 1 === gt ? Yt(kt.Children.only(rt)) : kt.createElement("div", null, kt.Children.map(rt, (function(tt) {
            return Yt(tt)
          })))
        }
      }]) && br(rt.prototype, Bt), St && br(rt, St), Object.defineProperty(rt, "prototype", {
        writable: !1
      }), gt
    }(kt.PureComponent);
    Cr.displayName = "Animate", Cr.defaultProps = {
      Gx: 0,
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
    }, Cr.propTypes = {
      from: Nt().oneOfType([Nt().object, Nt().string]),
      to: Nt().oneOfType([Nt().object, Nt().string]),
      attributeName: Nt().string,
      duration: Nt().number,
      Gx: Nt().number,
      easing: Nt().oneOfType([Nt().string, Nt().func]),
      steps: Nt().arrayOf(Nt().shape({
        duration: Nt().number.isRequired,
        style: Nt().object.isRequired,
        easing: Nt().oneOfType([Nt().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), Nt().func]),
        properties: Nt().arrayOf("string"),
        onAnimationEnd: Nt().func
      })),
      children: Nt().oneOfType([Nt().node, Nt().func]),
      isActive: Nt().bool,
      canBegin: Nt().bool,
      onAnimationEnd: Nt().func,
      shouldReAnimate: Nt().bool,
      onAnimationStart: Nt().func,
      onAnimationReStart: Nt().func
    };
    const Vr = Cr
  },
  9685: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => At
    });
    var kt, St = Bt(69),
      Nt = Bt(8372),
      gt = Bt(9432),
      Lt = Bt(8564),
      Yt = Bt.n(Lt),
      Dt = Bt(9464),
      dt = Bt.n(Dt),
      xt = Bt(8726),
      nt = Bt.n(xt),
      Ut = Bt(8482),
      Mt = Bt.n(Ut),
      it = Bt(9500),
      Wt = Bt.n(it),
      ft = Bt(9679),
      Kt = Bt(9421),
      Zt = Bt(9290),
      Xt = Bt(9589),
      Qt = Bt(9304),
      wt = Bt(8459),
      ht = Bt(9452),
      Ot = Bt(8738),
      jt = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      Pt = ["key"];

    function ct(tt) {
      return ct = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, ct(tt)
    }

    function bt(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, kt)) {
            if (rt.indexOf(kt) >= 0) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }

    function mt() {
      return mt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, mt.apply(this, arguments)
    }

    function yt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function Ft(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? yt(Object(Bt), !0).forEach((function(rt) {
          ut(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : yt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function pt(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, Jt(kt.key), kt)
      }
    }

    function st(tt, rt, Bt) {
      return rt = Vt(rt),
        function(tt, rt) {
          if (rt && ("object" === ct(rt) || "function" === typeof rt)) return rt;
          if (void 0 !== rt) throw new TypeError("Derived constructors may only return object or undefined");
          return function(tt) {
            if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return tt
          }(tt)
        }(tt, Ct() ? Reflect.construct(rt, Bt || [], Vt(tt).constructor) : rt.apply(tt, Bt))
    }

    function Ct() {
      try {
        var tt = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (tt) {}
      return (Ct = function() {
        return !!tt
      })()
    }

    function Vt(tt) {
      return Vt = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, Vt(tt)
    }

    function Tt(tt, rt) {
      return Tt = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(tt, rt) {
        return tt.__proto__ = rt, tt
      }, Tt(tt, rt)
    }

    function ut(tt, rt, Bt) {
      return (rt = Jt(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function Jt(tt) {
      var rt = function(tt, rt) {
        if ("object" != ct(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != ct(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == ct(rt) ? rt : rt + ""
    }
    var At = function(tt) {
      function rt() {
        var tt;
        ! function(tt, rt) {
          if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
        }(this, rt);
        for (var Bt = arguments.length, kt = new Array(Bt), St = 0; St < Bt; St++) kt[St] = arguments[St];
        return ut(tt = st(this, rt, [].concat(kt)), "state", {
          isAnimationFinished: !0
        }), ut(tt, "id", (0, wt.F)("recharts-area-")), ut(tt, "handleAnimationEnd", (function() {
          var rt = tt.props.onAnimationEnd;
          tt.setState({
            isAnimationFinished: !0
          }), Yt()(rt) && rt()
        })), ut(tt, "handleAnimationStart", (function() {
          var rt = tt.props.onAnimationStart;
          tt.setState({
            isAnimationFinished: !1
          }), Yt()(rt) && rt()
        })), tt
      }
      return function(tt, rt) {
        if ("function" !== typeof rt && null !== rt) throw new TypeError("Super expression must either be null or a function");
        tt.prototype = Object.create(rt && rt.prototype, {
          constructor: {
            value: tt,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(tt, "prototype", {
          writable: !1
        }), rt && Tt(tt, rt)
      }(rt, tt), Bt = rt, kt = [{
        key: "renderDots",
        value: function(tt, Bt, kt) {
          var Nt = this.props.isAnimationActive,
            gt = this.state.isAnimationFinished;
          if (Nt && !gt) return null;
          var Lt = this.props,
            Yt = Lt.dot,
            Dt = Lt.points,
            dt = Lt.dataKey,
            xt = (0, Ot.e)(this.props, !1),
            nt = (0, Ot.e)(Yt, !0),
            Ut = Dt.map((function(tt, Bt) {
              var kt = Ft(Ft(Ft({
                key: "dot-".concat(Bt),
                r: 3
              }, xt), nt), {}, {
                index: Bt,
                cx: tt.x,
                cy: tt.y,
                dataKey: dt,
                value: tt.value,
                payload: tt.payload,
                points: Dt
              });
              return rt.renderDotItem(Yt, kt)
            })),
            Mt = {
              clipPath: tt ? "url(#clipPath-".concat(Bt ? "" : "dots-").concat(kt, ")") : null
            };
          return St.createElement(Zt.d, mt({
            className: "recharts-area-dots"
          }, Mt), Ut)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(tt) {
          var rt = this.props,
            Bt = rt.baseLine,
            kt = rt.points,
            Nt = rt.strokeWidth,
            gt = kt[0].x,
            Lt = kt[kt.length - 1].x,
            Yt = tt * Math.abs(gt - Lt),
            Dt = dt()(kt.map((function(tt) {
              return tt.y || 0
            })));
          return (0, wt.C)(Bt) && "number" === typeof Bt ? Dt = Math.max(Bt, Dt) : Bt && Array.isArray(Bt) && Bt.length && (Dt = Math.max(dt()(Bt.map((function(tt) {
            return tt.y || 0
          }))), Dt)), (0, wt.C)(Dt) ? St.createElement("rect", {
            x: gt < Lt ? gt : gt - Yt,
            y: 0,
            width: Yt,
            height: Math.floor(Dt + (Nt ? parseInt("".concat(Nt), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(tt) {
          var rt = this.props,
            Bt = rt.baseLine,
            kt = rt.points,
            Nt = rt.strokeWidth,
            gt = kt[0].y,
            Lt = kt[kt.length - 1].y,
            Yt = tt * Math.abs(gt - Lt),
            Dt = dt()(kt.map((function(tt) {
              return tt.x || 0
            })));
          return (0, wt.C)(Bt) && "number" === typeof Bt ? Dt = Math.max(Bt, Dt) : Bt && Array.isArray(Bt) && Bt.length && (Dt = Math.max(dt()(Bt.map((function(tt) {
            return tt.x || 0
          }))), Dt)), (0, wt.C)(Dt) ? St.createElement("rect", {
            x: 0,
            y: gt < Lt ? gt : gt - Yt,
            width: Dt + (Nt ? parseInt("".concat(Nt), 10) : 1),
            height: Math.floor(Yt)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(tt) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(tt) : this.renderHorizontalRect(tt)
        }
      }, {
        key: "renderAreaStatically",
        value: function(tt, rt, Bt, kt) {
          var Nt = this.props,
            gt = Nt.layout,
            Lt = Nt.type,
            Yt = Nt.stroke,
            Dt = Nt.connectNulls,
            dt = Nt.isRange,
            xt = (Nt.ref, bt(Nt, jt));
          return St.createElement(Zt.d, {
            clipPath: Bt ? "url(#clipPath-".concat(kt, ")") : null
          }, St.createElement(ft.e, mt({}, (0, Ot.e)(xt, !0), {
            points: tt,
            connectNulls: Dt,
            type: Lt,
            baseLine: rt,
            layout: gt,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== Yt && St.createElement(ft.e, mt({}, (0, Ot.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: gt,
            type: Lt,
            connectNulls: Dt,
            fill: "none",
            points: tt
          })), "none" !== Yt && dt && St.createElement(ft.e, mt({}, (0, Ot.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: gt,
            type: Lt,
            connectNulls: Dt,
            fill: "none",
            points: rt
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(tt, rt) {
          var Bt = this,
            kt = this.props,
            Nt = kt.points,
            Lt = kt.baseLine,
            Yt = kt.isAnimationActive,
            Dt = kt.animationBegin,
            dt = kt.animationDuration,
            xt = kt.animationEasing,
            Ut = kt.animationId,
            it = this.state,
            Wt = it.prevPoints,
            ft = it.prevBaseLine;
          return St.createElement(gt.c, {
            Gx: Dt,
            duration: dt,
            isActive: Yt,
            easing: xt,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(Ut),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(kt) {
            var gt = kt.t;
            if (Wt) {
              var Yt, Dt = Wt.length / Nt.length,
                dt = Nt.map((function(tt, rt) {
                  var Bt = Math.floor(rt * Dt);
                  if (Wt[Bt]) {
                    var kt = Wt[Bt],
                      St = (0, wt.t)(kt.x, tt.x),
                      Nt = (0, wt.t)(kt.y, tt.y);
                    return Ft(Ft({}, tt), {}, {
                      x: St(gt),
                      y: Nt(gt)
                    })
                  }
                  return tt
                }));
              return Yt = (0, wt.C)(Lt) && "number" === typeof Lt ? (0, wt.t)(ft, Lt)(gt) : nt()(Lt) || Mt()(Lt) ? (0, wt.t)(ft, 0)(gt) : Lt.map((function(tt, rt) {
                var Bt = Math.floor(rt * Dt);
                if (ft[Bt]) {
                  var kt = ft[Bt],
                    St = (0, wt.t)(kt.x, tt.x),
                    Nt = (0, wt.t)(kt.y, tt.y);
                  return Ft(Ft({}, tt), {}, {
                    x: St(gt),
                    y: Nt(gt)
                  })
                }
                return tt
              })), Bt.renderAreaStatically(dt, Yt, tt, rt)
            }
            return St.createElement(Zt.d, null, St.createElement("defs", null, St.createElement("clipPath", {
              id: "animationClipPath-".concat(rt)
            }, Bt.renderClipRect(gt))), St.createElement(Zt.d, {
              clipPath: "url(#animationClipPath-".concat(rt, ")")
            }, Bt.renderAreaStatically(Nt, Lt, tt, rt)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(tt, rt) {
          var Bt = this.props,
            kt = Bt.points,
            St = Bt.baseLine,
            Nt = Bt.isAnimationActive,
            gt = this.state,
            Lt = gt.prevPoints,
            Yt = gt.prevBaseLine,
            Dt = gt.totalLength;
          return Nt && kt && kt.length && (!Lt && Dt > 0 || !Wt()(Lt, kt) || !Wt()(Yt, St)) ? this.renderAreaWithAnimation(tt, rt) : this.renderAreaStatically(kt, St, tt, rt)
        }
      }, {
        key: "render",
        value: function() {
          var tt, rt = this.props,
            Bt = rt.hide,
            kt = rt.dot,
            gt = rt.points,
            Lt = rt.className,
            Yt = rt.top,
            Dt = rt.left,
            dt = rt.xAxis,
            xt = rt.yAxis,
            Ut = rt.width,
            Mt = rt.height,
            it = rt.isAnimationActive,
            Wt = rt.id;
          if (Bt || !gt || !gt.length) return null;
          var ft = this.state.isAnimationFinished,
            Kt = 1 === gt.length,
            Qt = (0, Nt.d)("recharts-area", Lt),
            wt = dt && dt.allowDataOverflow,
            ht = xt && xt.allowDataOverflow,
            jt = wt || ht,
            Pt = nt()(Wt) ? this.id : Wt,
            ct = null !== (tt = (0, Ot.e)(kt, !1)) && void 0 !== tt ? tt : {
              r: 3,
              strokeWidth: 2
            },
            bt = ct.r,
            mt = void 0 === bt ? 3 : bt,
            yt = ct.strokeWidth,
            Ft = void 0 === yt ? 2 : yt,
            pt = ((0, Ot.q)(kt) ? kt : {}).clipDot,
            st = void 0 === pt || pt,
            Ct = 2 * mt + Ft;
          return St.createElement(Zt.d, {
            className: Qt
          }, wt || ht ? St.createElement("defs", null, St.createElement("clipPath", {
            id: "clipPath-".concat(Pt)
          }, St.createElement("rect", {
            x: wt ? Dt : Dt - Ut / 2,
            y: ht ? Yt : Yt - Mt / 2,
            width: wt ? Ut : 2 * Ut,
            height: ht ? Mt : 2 * Mt
          })), !st && St.createElement("clipPath", {
            id: "clipPath-dots-".concat(Pt)
          }, St.createElement("rect", {
            x: Dt - Ct / 2,
            y: Yt - Ct / 2,
            width: Ut + Ct,
            height: Mt + Ct
          }))) : null, Kt ? null : this.renderArea(jt, Pt), (kt || Kt) && this.renderDots(jt, st, Pt), (!it || ft) && Xt.d.renderCallByParent(this.props, gt))
        }
      }], Lt = [{
        key: "getDerivedStateFromProps",
        value: function(tt, rt) {
          return tt.animationId !== rt.prevAnimationId ? {
            prevAnimationId: tt.animationId,
            curPoints: tt.points,
            curBaseLine: tt.baseLine,
            prevPoints: rt.curPoints,
            prevBaseLine: rt.curBaseLine
          } : tt.points !== rt.curPoints || tt.baseLine !== rt.curBaseLine ? {
            curPoints: tt.points,
            curBaseLine: tt.baseLine
          } : null
        }
      }], kt && pt(Bt.prototype, kt), Lt && pt(Bt, Lt), Object.defineProperty(Bt, "prototype", {
        writable: !1
      }), Bt;
      var Bt, kt, Lt
    }(St.PureComponent);
    kt = At, ut(At, "displayName", "Area"), ut(At, "defaultProps", {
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
      isAnimationActive: !Qt.c.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), ut(At, "getBaseValue", (function(tt, rt, Bt, kt) {
      var St = tt.layout,
        Nt = tt.baseValue,
        gt = rt.props.baseValue,
        Lt = null !== gt && void 0 !== gt ? gt : Nt;
      if ((0, wt.C)(Lt) && "number" === typeof Lt) return Lt;
      var Yt = "horizontal" === St ? kt : Bt,
        Dt = Yt.scale.domain();
      if ("number" === Yt.type) {
        var dt = Math.max(Dt[0], Dt[1]),
          xt = Math.min(Dt[0], Dt[1]);
        return "dataMin" === Lt ? xt : "dataMax" === Lt || dt < 0 ? dt : Math.max(Math.min(Dt[0], Dt[1]), 0)
      }
      return "dataMin" === Lt ? Dt[0] : "dataMax" === Lt ? Dt[1] : Dt[0]
    })), ut(At, "getComposedData", (function(tt) {
      var rt, Bt = tt.props,
        St = tt.item,
        Nt = tt.xAxis,
        gt = tt.yAxis,
        Lt = tt.xAxisTicks,
        Yt = tt.yAxisTicks,
        Dt = tt.bandSize,
        dt = tt.dataKey,
        xt = tt.stackedData,
        nt = tt.dataStartIndex,
        Ut = tt.displayedData,
        Mt = tt.offset,
        it = Bt.layout,
        Wt = xt && xt.length,
        ft = kt.getBaseValue(Bt, St, Nt, gt),
        Kt = "horizontal" === it,
        Zt = !1,
        Xt = Ut.map((function(tt, rt) {
          var Bt;
          Wt ? Bt = xt[nt + rt] : (Bt = (0, ht._)(tt, dt), Array.isArray(Bt) ? Zt = !0 : Bt = [ft, Bt]);
          var kt = null == Bt[1] || Wt && null == (0, ht._)(tt, dt);
          return Kt ? {
            x: (0, ht.B)({
              axis: Nt,
              ticks: Lt,
              bandSize: Dt,
              entry: tt,
              index: rt
            }),
            y: kt ? null : gt.scale(Bt[1]),
            value: Bt,
            payload: tt
          } : {
            x: kt ? null : Nt.scale(Bt[1]),
            y: (0, ht.B)({
              axis: gt,
              ticks: Yt,
              bandSize: Dt,
              entry: tt,
              index: rt
            }),
            value: Bt,
            payload: tt
          }
        }));
      return rt = Wt || Zt ? Xt.map((function(tt) {
        var rt = Array.isArray(tt.value) ? tt.value[0] : null;
        return Kt ? {
          x: tt.x,
          y: null != rt && null != tt.y ? gt.scale(rt) : null
        } : {
          x: null != rt ? Nt.scale(rt) : null,
          y: tt.y
        }
      })) : Kt ? gt.scale(ft) : Nt.scale(ft), Ft({
        points: Xt,
        baseLine: rt,
        layout: it,
        isRange: Zt
      }, Mt)
    })), ut(At, "renderDotItem", (function(tt, rt) {
      var Bt;
      if (St.isValidElement(tt)) Bt = St.cloneElement(tt, rt);
      else if (Yt()(tt)) Bt = tt(rt);
      else {
        var kt = (0, Nt.d)("recharts-area-dot", "boolean" !== typeof tt ? tt.className : ""),
          gt = rt.key,
          Lt = bt(rt, Pt);
        Bt = St.createElement(Kt.d, mt({}, Lt, {
          key: gt,
          className: kt
        }))
      }
      return Bt
    }))
  },
  9575: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => et
    });
    var kt = Bt(69),
      St = Bt(8372),
      Nt = Bt(9432),
      gt = Bt(9500),
      Lt = Bt.n(gt),
      Yt = Bt(8726),
      Dt = Bt.n(Yt),
      dt = Bt(9290),
      xt = Bt(9511),
      nt = Bt(9584),
      Ut = Bt(9589),
      Mt = Bt(8459),
      it = Bt(8738),
      Wt = Bt(9304),
      ft = Bt(9452),
      Kt = Bt(8759),
      Zt = Bt(9283),
      Xt = Bt(9598),
      Qt = ["x", "y"];

    function wt(tt) {
      return wt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, wt(tt)
    }

    function ht() {
      return ht = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, ht.apply(this, arguments)
    }

    function Ot(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function jt(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? Ot(Object(Bt), !0).forEach((function(rt) {
          Pt(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Ot(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function Pt(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != wt(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != wt(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == wt(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function ct(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, kt)) {
            if (rt.indexOf(kt) >= 0) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }

    function bt(tt, rt) {
      var Bt = tt.x,
        kt = tt.y,
        St = ct(tt, Qt),
        Nt = "".concat(Bt),
        gt = parseInt(Nt, 10),
        Lt = "".concat(kt),
        Yt = parseInt(Lt, 10),
        Dt = "".concat(rt.height || St.height),
        dt = parseInt(Dt, 10),
        xt = "".concat(rt.width || St.width),
        nt = parseInt(xt, 10);
      return jt(jt(jt(jt(jt({}, rt), St), gt ? {
        x: gt
      } : {}), Yt ? {
        y: Yt
      } : {}), {}, {
        height: dt,
        width: nt,
        name: rt.name,
        radius: rt.radius
      })
    }

    function mt(tt) {
      return kt.createElement(Xt.d, ht({
        shapeType: "rectangle",
        propTransformer: bt,
        activeClassName: "recharts-active-bar"
      }, tt))
    }
    var yt, Ft = ["value", "background"];

    function pt(tt) {
      return pt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, pt(tt)
    }

    function st(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, kt)) {
            if (rt.indexOf(kt) >= 0) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }

    function Ct() {
      return Ct = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, Ct.apply(this, arguments)
    }

    function Vt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function Tt(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? Vt(Object(Bt), !0).forEach((function(rt) {
          lt(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Vt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function ut(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, ot(kt.key), kt)
      }
    }

    function Jt(tt, rt, Bt) {
      return rt = qt(rt),
        function(tt, rt) {
          if (rt && ("object" === pt(rt) || "function" === typeof rt)) return rt;
          if (void 0 !== rt) throw new TypeError("Derived constructors may only return object or undefined");
          return function(tt) {
            if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return tt
          }(tt)
        }(tt, At() ? Reflect.construct(rt, Bt || [], qt(tt).constructor) : rt.apply(tt, Bt))
    }

    function At() {
      try {
        var tt = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (tt) {}
      return (At = function() {
        return !!tt
      })()
    }

    function qt(tt) {
      return qt = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, qt(tt)
    }

    function zt(tt, rt) {
      return zt = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(tt, rt) {
        return tt.__proto__ = rt, tt
      }, zt(tt, rt)
    }

    function lt(tt, rt, Bt) {
      return (rt = ot(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function ot(tt) {
      var rt = function(tt, rt) {
        if ("object" != pt(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != pt(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == pt(rt) ? rt : rt + ""
    }
    var et = function(tt) {
      function rt() {
        var tt;
        ! function(tt, rt) {
          if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
        }(this, rt);
        for (var Bt = arguments.length, kt = new Array(Bt), St = 0; St < Bt; St++) kt[St] = arguments[St];
        return lt(tt = Jt(this, rt, [].concat(kt)), "state", {
          isAnimationFinished: !1
        }), lt(tt, "id", (0, Mt.F)("recharts-bar-")), lt(tt, "handleAnimationEnd", (function() {
          var rt = tt.props.onAnimationEnd;
          tt.setState({
            isAnimationFinished: !0
          }), rt && rt()
        })), lt(tt, "handleAnimationStart", (function() {
          var rt = tt.props.onAnimationStart;
          tt.setState({
            isAnimationFinished: !1
          }), rt && rt()
        })), tt
      }
      return function(tt, rt) {
        if ("function" !== typeof rt && null !== rt) throw new TypeError("Super expression must either be null or a function");
        tt.prototype = Object.create(rt && rt.prototype, {
          constructor: {
            value: tt,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(tt, "prototype", {
          writable: !1
        }), rt && zt(tt, rt)
      }(rt, tt), Bt = rt, gt = [{
        key: "renderRectanglesStatically",
        value: function(tt) {
          var rt = this,
            Bt = this.props,
            St = Bt.shape,
            Nt = Bt.dataKey,
            gt = Bt.activeIndex,
            Lt = Bt.activeBar,
            Yt = (0, it.e)(this.props, !1);
          return tt && tt.map((function(tt, Bt) {
            var Dt = Bt === gt,
              xt = Dt ? Lt : St,
              nt = Tt(Tt(Tt({}, Yt), tt), {}, {
                isActive: Dt,
                option: xt,
                index: Bt,
                dataKey: Nt,
                onAnimationStart: rt.handleAnimationStart,
                onAnimationEnd: rt.handleAnimationEnd
              });
            return kt.createElement(dt.d, Ct({
              className: "recharts-bar-rectangle"
            }, (0, Kt.n)(rt.props, tt, Bt), {
              key: "rectangle-".concat(null === tt || void 0 === tt ? void 0 : tt.x, "-").concat(null === tt || void 0 === tt ? void 0 : tt.y, "-").concat(null === tt || void 0 === tt ? void 0 : tt.value, "-").concat(Bt)
            }), kt.createElement(mt, nt))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var tt = this,
            rt = this.props,
            Bt = rt.data,
            St = rt.layout,
            gt = rt.isAnimationActive,
            Lt = rt.animationBegin,
            Yt = rt.animationDuration,
            Dt = rt.animationEasing,
            xt = rt.animationId,
            nt = this.state.prevData;
          return kt.createElement(Nt.c, {
            Gx: Lt,
            duration: Yt,
            isActive: gt,
            easing: Dt,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(xt),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(rt) {
            var Nt = rt.t,
              gt = Bt.map((function(tt, rt) {
                var Bt = nt && nt[rt];
                if (Bt) {
                  var kt = (0, Mt.t)(Bt.x, tt.x),
                    gt = (0, Mt.t)(Bt.y, tt.y),
                    Lt = (0, Mt.t)(Bt.width, tt.width),
                    Yt = (0, Mt.t)(Bt.height, tt.height);
                  return Tt(Tt({}, tt), {}, {
                    x: kt(Nt),
                    y: gt(Nt),
                    width: Lt(Nt),
                    height: Yt(Nt)
                  })
                }
                if ("horizontal" === St) {
                  var Dt = (0, Mt.t)(0, tt.height)(Nt);
                  return Tt(Tt({}, tt), {}, {
                    y: tt.y + tt.height - Dt,
                    height: Dt
                  })
                }
                var dt = (0, Mt.t)(0, tt.width)(Nt);
                return Tt(Tt({}, tt), {}, {
                  width: dt
                })
              }));
            return kt.createElement(dt.d, null, tt.renderRectanglesStatically(gt))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var tt = this.props,
            rt = tt.data,
            Bt = tt.isAnimationActive,
            kt = this.state.prevData;
          return !(Bt && rt && rt.length) || kt && Lt()(kt, rt) ? this.renderRectanglesStatically(rt) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var tt = this,
            rt = this.props,
            Bt = rt.data,
            St = rt.dataKey,
            Nt = rt.activeIndex,
            gt = (0, it.e)(this.props.background, !1);
          return Bt.map((function(rt, Bt) {
            rt.value;
            var Lt = rt.background,
              Yt = st(rt, Ft);
            if (!Lt) return null;
            var Dt = Tt(Tt(Tt(Tt(Tt({}, Yt), {}, {
              fill: "#eee"
            }, Lt), gt), (0, Kt.n)(tt.props, rt, Bt)), {}, {
              onAnimationStart: tt.handleAnimationStart,
              onAnimationEnd: tt.handleAnimationEnd,
              dataKey: St,
              index: Bt,
              className: "recharts-bar-background-rectangle"
            });
            return kt.createElement(mt, Ct({
              key: "background-bar-".concat(Bt),
              option: tt.props.background,
              isActive: Bt === Nt
            }, Dt))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(tt, rt) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var Bt = this.props,
            St = Bt.data,
            Nt = Bt.xAxis,
            gt = Bt.yAxis,
            Lt = Bt.layout,
            Yt = Bt.children,
            Dt = (0, it.h)(Yt, xt.d);
          if (!Dt) return null;
          var nt = "vertical" === Lt ? St[0].height / 2 : St[0].width / 2,
            Ut = function(tt, rt) {
              var Bt = Array.isArray(tt.value) ? tt.value[1] : tt.value;
              return {
                x: tt.x,
                y: tt.y,
                value: Bt,
                errorVal: (0, ft._)(tt, rt)
              }
            },
            Mt = {
              clipPath: tt ? "url(#clipPath-".concat(rt, ")") : null
            };
          return kt.createElement(dt.d, Mt, Dt.map((function(tt) {
            return kt.cloneElement(tt, {
              key: "error-bar-".concat(rt, "-").concat(tt.props.dataKey),
              data: St,
              xAxis: Nt,
              yAxis: gt,
              layout: Lt,
              offset: nt,
              dataPointFormatter: Ut
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var tt = this.props,
            rt = tt.hide,
            Bt = tt.data,
            Nt = tt.className,
            gt = tt.xAxis,
            Lt = tt.yAxis,
            Yt = tt.left,
            xt = tt.top,
            nt = tt.width,
            Mt = tt.height,
            it = tt.isAnimationActive,
            Wt = tt.background,
            ft = tt.id;
          if (rt || !Bt || !Bt.length) return null;
          var Kt = this.state.isAnimationFinished,
            Zt = (0, St.d)("recharts-bar", Nt),
            Xt = gt && gt.allowDataOverflow,
            Qt = Lt && Lt.allowDataOverflow,
            wt = Xt || Qt,
            ht = Dt()(ft) ? this.id : ft;
          return kt.createElement(dt.d, {
            className: Zt
          }, Xt || Qt ? kt.createElement("defs", null, kt.createElement("clipPath", {
            id: "clipPath-".concat(ht)
          }, kt.createElement("rect", {
            x: Xt ? Yt : Yt - nt / 2,
            y: Qt ? xt : xt - Mt / 2,
            width: Xt ? nt : 2 * nt,
            height: Qt ? Mt : 2 * Mt
          }))) : null, kt.createElement(dt.d, {
            className: "recharts-bar-rectangles",
            clipPath: wt ? "url(#clipPath-".concat(ht, ")") : null
          }, Wt ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(wt, ht), (!it || Kt) && Ut.d.renderCallByParent(this.props, Bt))
        }
      }], Yt = [{
        key: "getDerivedStateFromProps",
        value: function(tt, rt) {
          return tt.animationId !== rt.prevAnimationId ? {
            prevAnimationId: tt.animationId,
            curData: tt.data,
            prevData: rt.curData
          } : tt.data !== rt.curData ? {
            curData: tt.data
          } : null
        }
      }], gt && ut(Bt.prototype, gt), Yt && ut(Bt, Yt), Object.defineProperty(Bt, "prototype", {
        writable: !1
      }), Bt;
      var Bt, gt, Yt
    }(kt.PureComponent);
    yt = et, lt(et, "displayName", "Bar"), lt(et, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !Wt.c.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), lt(et, "getComposedData", (function(tt) {
      var rt = tt.props,
        Bt = tt.item,
        kt = tt.barPosition,
        St = tt.bandSize,
        Nt = tt.xAxis,
        gt = tt.yAxis,
        Lt = tt.xAxisTicks,
        Yt = tt.yAxisTicks,
        Dt = tt.stackedData,
        dt = tt.dataStartIndex,
        xt = tt.displayedData,
        Ut = tt.offset,
        Wt = (0, ft.n)(kt, Bt);
      if (!Wt) return null;
      var Kt = rt.layout,
        Xt = Bt.type.defaultProps,
        Qt = void 0 !== Xt ? Tt(Tt({}, Xt), Bt.props) : Bt.props,
        wt = Qt.dataKey,
        ht = Qt.children,
        Ot = Qt.minPointSize,
        jt = "horizontal" === Kt ? gt : Nt,
        Pt = Dt ? jt.scale.domain() : null,
        ct = (0, ft.w)({
          numericAxis: jt
        }),
        bt = (0, it.h)(ht, nt.e),
        mt = xt.map((function(tt, rt) {
          var kt, xt, nt, Ut, it, Xt;
          Dt ? kt = (0, ft.lb)(Dt[dt + rt], Pt) : (kt = (0, ft._)(tt, wt), Array.isArray(kt) || (kt = [ct, kt]));
          var Qt = function(tt) {
            var rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(Bt, kt) {
              if ("number" === typeof tt) return tt;
              var St = (0, Mt.C)(Bt) || (0, Mt.x)(Bt);
              return St ? tt(Bt, kt) : (St || (0, Zt.e)(!1), rt)
            }
          }(Ot, yt.defaultProps.minPointSize)(kt[1], rt);
          if ("horizontal" === Kt) {
            var ht, jt = [gt.scale(kt[0]), gt.scale(kt[1])],
              mt = jt[0],
              Ft = jt[1];
            xt = (0, ft.x)({
              axis: Nt,
              ticks: Lt,
              bandSize: St,
              offset: Wt.offset,
              entry: tt,
              index: rt
            }), nt = null !== (ht = null !== Ft && void 0 !== Ft ? Ft : mt) && void 0 !== ht ? ht : void 0, Ut = Wt.size;
            var pt = mt - Ft;
            if (it = Number.isNaN(pt) ? 0 : pt, Xt = {
                x: xt,
                y: gt.y,
                width: Ut,
                height: gt.height
              }, Math.abs(Qt) > 0 && Math.abs(it) < Math.abs(Qt)) {
              var st = (0, Mt.E)(it || Qt) * (Math.abs(Qt) - Math.abs(it));
              nt -= st, it += st
            }
          } else {
            var Ct = [Nt.scale(kt[0]), Nt.scale(kt[1])],
              Vt = Ct[0],
              ut = Ct[1];
            if (xt = Vt, nt = (0, ft.x)({
                axis: gt,
                ticks: Yt,
                bandSize: St,
                offset: Wt.offset,
                entry: tt,
                index: rt
              }), Ut = ut - Vt, it = Wt.size, Xt = {
                x: Nt.x,
                y: nt,
                width: Nt.width,
                height: it
              }, Math.abs(Qt) > 0 && Math.abs(Ut) < Math.abs(Qt)) Ut += (0, Mt.E)(Ut || Qt) * (Math.abs(Qt) - Math.abs(Ut))
          }
          return Tt(Tt(Tt({}, tt), {}, {
            x: xt,
            y: nt,
            width: Ut,
            height: it,
            value: Dt ? kt : kt[1],
            payload: tt,
            background: Xt
          }, bt && bt[rt] && bt[rt].props), {}, {
            tooltipPayload: [(0, ft.Y)(Bt, tt)],
            tooltipPosition: {
              x: xt + Ut / 2,
              y: nt + it / 2
            }
          })
        }));
      return Tt({
        data: mt,
        layout: Kt
      }, Ut)
    }))
  },
  9698: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => pt
    });
    var kt = Bt(69),
      St = Bt(8564),
      Nt = Bt.n(St),
      gt = Bt(8486),
      Lt = Bt.n(gt),
      Yt = Bt(8372),
      Dt = Bt(8754),
      dt = Bt(9290),
      xt = Bt(9438),
      nt = Bt(9526),
      Ut = Bt(8459),
      Mt = Bt(8759),
      it = Bt(8738),
      Wt = Bt(9700),
      ft = ["viewBox"],
      Kt = ["viewBox"],
      Zt = ["ticks"];

    function Xt(tt) {
      return Xt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Xt(tt)
    }

    function Qt() {
      return Qt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, Qt.apply(this, arguments)
    }

    function wt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function ht(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? wt(Object(Bt), !0).forEach((function(rt) {
          yt(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : wt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function Ot(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, kt)) {
            if (rt.indexOf(kt) >= 0) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }

    function jt(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, Ft(kt.key), kt)
      }
    }

    function Pt(tt, rt, Bt) {
      return rt = bt(rt),
        function(tt, rt) {
          if (rt && ("object" === Xt(rt) || "function" === typeof rt)) return rt;
          if (void 0 !== rt) throw new TypeError("Derived constructors may only return object or undefined");
          return function(tt) {
            if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return tt
          }(tt)
        }(tt, ct() ? Reflect.construct(rt, Bt || [], bt(tt).constructor) : rt.apply(tt, Bt))
    }

    function ct() {
      try {
        var tt = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (tt) {}
      return (ct = function() {
        return !!tt
      })()
    }

    function bt(tt) {
      return bt = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, bt(tt)
    }

    function mt(tt, rt) {
      return mt = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(tt, rt) {
        return tt.__proto__ = rt, tt
      }, mt(tt, rt)
    }

    function yt(tt, rt, Bt) {
      return (rt = Ft(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function Ft(tt) {
      var rt = function(tt, rt) {
        if ("object" != Xt(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != Xt(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == Xt(rt) ? rt : rt + ""
    }
    var pt = function(tt) {
      function rt(tt) {
        var Bt;
        return function(tt, rt) {
          if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
        }(this, rt), (Bt = Pt(this, rt, [tt])).state = {
          fontSize: "",
          letterSpacing: ""
        }, Bt
      }
      return function(tt, rt) {
        if ("function" !== typeof rt && null !== rt) throw new TypeError("Super expression must either be null or a function");
        tt.prototype = Object.create(rt && rt.prototype, {
          constructor: {
            value: tt,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(tt, "prototype", {
          writable: !1
        }), rt && mt(tt, rt)
      }(rt, tt), Bt = rt, gt = [{
        key: "renderTickItem",
        value: function(tt, rt, Bt) {
          var St = (0, Yt.d)(rt.className, "recharts-cartesian-axis-tick-value");
          return kt.isValidElement(tt) ? kt.cloneElement(tt, ht(ht({}, rt), {}, {
            className: St
          })) : Nt()(tt) ? tt(ht(ht({}, rt), {}, {
            className: St
          })) : kt.createElement(xt.e, Qt({}, rt, {
            className: "recharts-cartesian-axis-tick-value"
          }), Bt)
        }
      }], (St = [{
        key: "shouldComponentUpdate",
        value: function(tt, rt) {
          var Bt = tt.viewBox,
            kt = Ot(tt, ft),
            St = this.props,
            Nt = St.viewBox,
            gt = Ot(St, Kt);
          return !(0, Dt.b)(Bt, Nt) || !(0, Dt.b)(kt, gt) || !(0, Dt.b)(rt, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var tt = this.layerReference;
          if (tt) {
            var rt = tt.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            rt && this.setState({
              fontSize: window.getComputedStyle(rt).fontSize,
              letterSpacing: window.getComputedStyle(rt).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(tt) {
          var rt, Bt, kt, St, Nt, gt, Lt = this.props,
            Yt = Lt.x,
            Dt = Lt.y,
            dt = Lt.width,
            xt = Lt.height,
            nt = Lt.orientation,
            Mt = Lt.tickSize,
            it = Lt.mirror,
            Wt = Lt.tickMargin,
            ft = it ? -1 : 1,
            Kt = tt.tickSize || Mt,
            Zt = (0, Ut.C)(tt.tickCoord) ? tt.tickCoord : tt.coordinate;
          switch (nt) {
            case "top":
              rt = Bt = tt.coordinate, gt = (kt = (St = Dt + +!it * xt) - ft * Kt) - ft * Wt, Nt = Zt;
              break;
            case "left":
              kt = St = tt.coordinate, Nt = (rt = (Bt = Yt + +!it * dt) - ft * Kt) - ft * Wt, gt = Zt;
              break;
            case "right":
              kt = St = tt.coordinate, Nt = (rt = (Bt = Yt + +it * dt) + ft * Kt) + ft * Wt, gt = Zt;
              break;
            default:
              rt = Bt = tt.coordinate, gt = (kt = (St = Dt + +it * xt) + ft * Kt) + ft * Wt, Nt = Zt
          }
          return {
            line: {
              x1: rt,
              y1: kt,
              x2: Bt,
              y2: St
            },
            kn: {
              x: Nt,
              y: gt
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var tt, rt = this.props,
            Bt = rt.orientation,
            kt = rt.mirror;
          switch (Bt) {
            case "left":
              tt = kt ? "start" : "end";
              break;
            case "right":
              tt = kt ? "end" : "start";
              break;
            default:
              tt = "middle"
          }
          return tt
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var tt = this.props,
            rt = tt.orientation,
            Bt = tt.mirror,
            kt = "end";
          switch (rt) {
            case "left":
            case "right":
              kt = "middle";
              break;
            case "top":
              kt = Bt ? "start" : "end";
              break;
            default:
              kt = Bt ? "end" : "start"
          }
          return kt
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var tt = this.props,
            rt = tt.x,
            Bt = tt.y,
            St = tt.width,
            Nt = tt.height,
            gt = tt.orientation,
            Dt = tt.mirror,
            dt = tt.axisLine,
            xt = ht(ht(ht({}, (0, it.e)(this.props, !1)), (0, it.e)(dt, !1)), {}, {
              fill: "none"
            });
          if ("top" === gt || "bottom" === gt) {
            var nt = +("top" === gt && !Dt || "bottom" === gt && Dt);
            xt = ht(ht({}, xt), {}, {
              x1: rt,
              y1: Bt + nt * Nt,
              x2: rt + St,
              y2: Bt + nt * Nt
            })
          } else {
            var Ut = +("left" === gt && !Dt || "right" === gt && Dt);
            xt = ht(ht({}, xt), {}, {
              x1: rt + Ut * St,
              y1: Bt,
              x2: rt + Ut * St,
              y2: Bt + Nt
            })
          }
          return kt.createElement("line", Qt({}, xt, {
            className: (0, Yt.d)("recharts-cartesian-axis-line", Lt()(dt, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(tt, Bt, St) {
          var gt = this,
            Dt = this.props,
            xt = Dt.tickLine,
            nt = Dt.stroke,
            Ut = Dt.kn,
            ft = Dt.tickFormatter,
            Kt = Dt.unit,
            Zt = (0, Wt.c)(ht(ht({}, this.props), {}, {
              ticks: tt
            }), Bt, St),
            Xt = this.getTickTextAnchor(),
            wt = this.getTickVerticalAnchor(),
            Ot = (0, it.e)(this.props, !1),
            jt = (0, it.e)(Ut, !1),
            Pt = ht(ht({}, Ot), {}, {
              fill: "none"
            }, (0, it.e)(xt, !1)),
            ct = Zt.map((function(tt, Bt) {
              var St = gt.getTickLineCoord(tt),
                Dt = St.line,
                it = St.kn,
                Wt = ht(ht(ht(ht({
                  textAnchor: Xt,
                  verticalAnchor: wt
                }, Ot), {}, {
                  stroke: "none",
                  fill: nt
                }, jt), it), {}, {
                  index: Bt,
                  payload: tt,
                  visibleTicksCount: Zt.length,
                  tickFormatter: ft
                });
              return kt.createElement(dt.d, Qt({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(tt.value, "-").concat(tt.coordinate, "-").concat(tt.tickCoord)
              }, (0, Mt.n)(gt.props, tt, Bt)), xt && kt.createElement("line", Qt({}, Pt, Dt, {
                className: (0, Yt.d)("recharts-cartesian-axis-tick-line", Lt()(xt, "className"))
              })), Ut && rt.renderTickItem(Ut, Wt, "".concat(Nt()(ft) ? ft(tt.value, Bt) : tt.value).concat(Kt || "")))
            }));
          return kt.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, ct)
        }
      }, {
        key: "render",
        value: function() {
          var tt = this,
            rt = this.props,
            Bt = rt.axisLine,
            St = rt.width,
            gt = rt.height,
            Lt = rt.ticksGenerator,
            Dt = rt.className;
          if (rt.hide) return null;
          var xt = this.props,
            Ut = xt.ticks,
            Mt = Ot(xt, Zt),
            it = Ut;
          return Nt()(Lt) && (it = Ut && Ut.length > 0 ? Lt(this.props) : Lt(Mt)), St <= 0 || gt <= 0 || !it || !it.length ? null : kt.createElement(dt.d, {
            className: (0, Yt.d)("recharts-cartesian-axis", Dt),
            ref: function(rt) {
              tt.layerReference = rt
            }
          }, Bt && this.renderAxisLine(), this.renderTicks(it, this.state.fontSize, this.state.letterSpacing), nt.d.renderCallByParent(this.props))
        }
      }]) && jt(Bt.prototype, St), gt && jt(Bt, gt), Object.defineProperty(Bt, "prototype", {
        writable: !1
      }), Bt;
      var Bt, St, gt
    }(kt.Component);
    yt(pt, "displayName", "CartesianAxis"), yt(pt, "defaultProps", {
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
      kn: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  9708: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => yt
    });
    var kt = Bt(69),
      St = Bt(8564),
      Nt = Bt.n(St),
      gt = Bt(8733),
      Lt = Bt(8459),
      Yt = Bt(8738),
      Dt = Bt(9452),
      dt = Bt(9700),
      xt = Bt(9698),
      nt = Bt(9646),
      Ut = ["x1", "y1", "x2", "y2", "key"],
      Mt = ["offset"];

    function it(tt) {
      return it = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, it(tt)
    }

    function Wt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function ft(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? Wt(Object(Bt), !0).forEach((function(rt) {
          Kt(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Wt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function Kt(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != it(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != it(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == it(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function Zt() {
      return Zt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, Zt.apply(this, arguments)
    }

    function Xt(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, kt)) {
            if (rt.indexOf(kt) >= 0) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }
    var Qt = function(tt) {
      var rt = tt.fill;
      if (!rt || "none" === rt) return null;
      var Bt = tt.fillOpacity,
        St = tt.x,
        Nt = tt.y,
        gt = tt.width,
        Lt = tt.height,
        Yt = tt.ry;
      return kt.createElement("rect", {
        x: St,
        y: Nt,
        ry: Yt,
        width: gt,
        height: Lt,
        stroke: "none",
        fill: rt,
        fillOpacity: Bt,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function wt(tt, rt) {
      var Bt;
      if (kt.isValidElement(tt)) Bt = kt.cloneElement(tt, rt);
      else if (Nt()(tt)) Bt = tt(rt);
      else {
        var St = rt.x1,
          gt = rt.y1,
          Lt = rt.x2,
          Dt = rt.y2,
          dt = rt.key,
          xt = Xt(rt, Ut),
          nt = (0, Yt.e)(xt, !1),
          it = (nt.offset, Xt(nt, Mt));
        Bt = kt.createElement("line", Zt({}, it, {
          x1: St,
          y1: gt,
          x2: Lt,
          y2: Dt,
          fill: "none",
          key: dt
        }))
      }
      return Bt
    }

    function ht(tt) {
      var rt = tt.x,
        Bt = tt.width,
        St = tt.horizontal,
        Nt = void 0 === St || St,
        gt = tt.horizontalPoints;
      if (!Nt || !gt || !gt.length) return null;
      var Lt = gt.map((function(kt, St) {
        var gt = ft(ft({}, tt), {}, {
          x1: rt,
          y1: kt,
          x2: rt + Bt,
          y2: kt,
          key: "line-".concat(St),
          index: St
        });
        return wt(Nt, gt)
      }));
      return kt.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, Lt)
    }

    function Ot(tt) {
      var rt = tt.y,
        Bt = tt.height,
        St = tt.vertical,
        Nt = void 0 === St || St,
        gt = tt.verticalPoints;
      if (!Nt || !gt || !gt.length) return null;
      var Lt = gt.map((function(kt, St) {
        var gt = ft(ft({}, tt), {}, {
          x1: kt,
          y1: rt,
          x2: kt,
          y2: rt + Bt,
          key: "line-".concat(St),
          index: St
        });
        return wt(Nt, gt)
      }));
      return kt.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, Lt)
    }

    function jt(tt) {
      var rt = tt.horizontalFill,
        Bt = tt.fillOpacity,
        St = tt.x,
        Nt = tt.y,
        gt = tt.width,
        Lt = tt.height,
        Yt = tt.horizontalPoints,
        Dt = tt.horizontal;
      if (!(void 0 === Dt || Dt) || !rt || !rt.length) return null;
      var dt = Yt.map((function(tt) {
        return Math.round(tt + Nt - Nt)
      })).sort((function(tt, rt) {
        return tt - rt
      }));
      Nt !== dt[0] && dt.unshift(0);
      var xt = dt.map((function(tt, Yt) {
        var Dt = !dt[Yt + 1] ? Nt + Lt - tt : dt[Yt + 1] - tt;
        if (Dt <= 0) return null;
        var xt = Yt % rt.length;
        return kt.createElement("rect", {
          key: "react-".concat(Yt),
          y: tt,
          x: St,
          height: Dt,
          width: gt,
          stroke: "none",
          fill: rt[xt],
          fillOpacity: Bt,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return kt.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, xt)
    }

    function Pt(tt) {
      var rt = tt.vertical,
        Bt = void 0 === rt || rt,
        St = tt.verticalFill,
        Nt = tt.fillOpacity,
        gt = tt.x,
        Lt = tt.y,
        Yt = tt.width,
        Dt = tt.height,
        dt = tt.verticalPoints;
      if (!Bt || !St || !St.length) return null;
      var xt = dt.map((function(tt) {
        return Math.round(tt + gt - gt)
      })).sort((function(tt, rt) {
        return tt - rt
      }));
      gt !== xt[0] && xt.unshift(0);
      var nt = xt.map((function(tt, rt) {
        var Bt = !xt[rt + 1] ? gt + Yt - tt : xt[rt + 1] - tt;
        if (Bt <= 0) return null;
        var dt = rt % St.length;
        return kt.createElement("rect", {
          key: "react-".concat(rt),
          x: tt,
          y: Lt,
          width: Bt,
          height: Dt,
          stroke: "none",
          fill: St[dt],
          fillOpacity: Nt,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return kt.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, nt)
    }
    var ct = function(tt, rt) {
        var Bt = tt.xAxis,
          kt = tt.width,
          St = tt.height,
          Nt = tt.offset;
        return (0, Dt.D)((0, dt.c)(ft(ft(ft({}, xt.d.defaultProps), Bt), {}, {
          ticks: (0, Dt.U)(Bt, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: kt,
            height: St
          }
        })), Nt.left, Nt.left + Nt.width, rt)
      },
      bt = function(tt, rt) {
        var Bt = tt.yAxis,
          kt = tt.width,
          St = tt.height,
          Nt = tt.offset;
        return (0, Dt.D)((0, dt.c)(ft(ft(ft({}, xt.d.defaultProps), Bt), {}, {
          ticks: (0, Dt.U)(Bt, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: kt,
            height: St
          }
        })), Nt.top, Nt.top + Nt.height, rt)
      },
      mt = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function yt(tt) {
      var rt, Bt, St, Yt, Dt, dt, xt = (0, nt.m)(),
        Ut = (0, nt.i)(),
        Mt = (0, nt.q)(),
        Wt = ft(ft({}, tt), {}, {
          stroke: null !== (rt = tt.stroke) && void 0 !== rt ? rt : mt.stroke,
          fill: null !== (Bt = tt.fill) && void 0 !== Bt ? Bt : mt.fill,
          horizontal: null !== (St = tt.horizontal) && void 0 !== St ? St : mt.horizontal,
          horizontalFill: null !== (Yt = tt.horizontalFill) && void 0 !== Yt ? Yt : mt.horizontalFill,
          vertical: null !== (Dt = tt.vertical) && void 0 !== Dt ? Dt : mt.vertical,
          verticalFill: null !== (dt = tt.verticalFill) && void 0 !== dt ? dt : mt.verticalFill,
          x: (0, Lt.C)(tt.x) ? tt.x : Mt.left,
          y: (0, Lt.C)(tt.y) ? tt.y : Mt.top,
          width: (0, Lt.C)(tt.width) ? tt.width : Mt.width,
          height: (0, Lt.C)(tt.height) ? tt.height : Mt.height
        }),
        Kt = Wt.x,
        Xt = Wt.y,
        wt = Wt.width,
        yt = Wt.height,
        Ft = Wt.syncWithTicks,
        pt = Wt.horizontalValues,
        st = Wt.verticalValues,
        Ct = (0, nt.e)(),
        Vt = (0, nt.z)();
      if (!(0, Lt.C)(wt) || wt <= 0 || !(0, Lt.C)(yt) || yt <= 0 || !(0, Lt.C)(Kt) || Kt !== +Kt || !(0, Lt.C)(Xt) || Xt !== +Xt) return null;
      var Tt = Wt.verticalCoordinatesGenerator || ct,
        ut = Wt.horizontalCoordinatesGenerator || bt,
        Jt = Wt.horizontalPoints,
        At = Wt.verticalPoints;
      if ((!Jt || !Jt.length) && Nt()(ut)) {
        var qt = pt && pt.length,
          zt = ut({
            yAxis: Vt ? ft(ft({}, Vt), {}, {
              ticks: qt ? pt : Vt.ticks
            }) : void 0,
            width: xt,
            height: Ut,
            offset: Mt
          }, !!qt || Ft);
        (0, gt.e)(Array.isArray(zt), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(it(zt), "]")), Array.isArray(zt) && (Jt = zt)
      }
      if ((!At || !At.length) && Nt()(Tt)) {
        var lt = st && st.length,
          ot = Tt({
            xAxis: Ct ? ft(ft({}, Ct), {}, {
              ticks: lt ? st : Ct.ticks
            }) : void 0,
            width: xt,
            height: Ut,
            offset: Mt
          }, !!lt || Ft);
        (0, gt.e)(Array.isArray(ot), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(it(ot), "]")), Array.isArray(ot) && (At = ot)
      }
      return kt.createElement("g", {
        className: "recharts-cartesian-grid"
      }, kt.createElement(Qt, {
        fill: Wt.fill,
        fillOpacity: Wt.fillOpacity,
        x: Wt.x,
        y: Wt.y,
        width: Wt.width,
        height: Wt.height,
        ry: Wt.ry
      }), kt.createElement(ht, Zt({}, Wt, {
        offset: Mt,
        horizontalPoints: Jt,
        xAxis: Ct,
        yAxis: Vt
      })), kt.createElement(Ot, Zt({}, Wt, {
        offset: Mt,
        verticalPoints: At,
        xAxis: Ct,
        yAxis: Vt
      })), kt.createElement(jt, Zt({}, Wt, {
        horizontalPoints: Jt
      })), kt.createElement(Pt, Zt({}, Wt, {
        verticalPoints: At
      })))
    }
    yt.displayName = "CartesianGrid"
  },
  9511: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Xt
    });
    var kt = Bt(69),
      St = Bt(9283),
      Nt = Bt(9290),
      gt = Bt(8738),
      Lt = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function Yt(tt) {
      return Yt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Yt(tt)
    }

    function Dt() {
      return Dt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, Dt.apply(this, arguments)
    }

    function dt(tt, rt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, rt) {
        var Bt = null == tt ? null : "undefined" != typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null != Bt) {
          var kt, St, Nt, gt, Lt = [],
            Yt = !0,
            Dt = !1;
          try {
            if (Nt = (Bt = Bt.call(tt)).next, 0 === rt) {
              if (Object(Bt) !== Bt) return;
              Yt = !1
            } else
              for (; !(Yt = (kt = Nt.call(Bt)).done) && (Lt.push(kt.value), Lt.length !== rt); Yt = !0);
          } catch (tt) {
            Dt = !0, St = tt
          } finally {
            try {
              if (!Yt && null != Bt.return && (gt = Bt.return(), Object(gt) !== gt)) return
            } finally {
              if (Dt) throw St
            }
          }
          return Lt
        }
      }(tt, rt) || function(tt, rt) {
        if (!tt) return;
        if ("string" === typeof tt) return xt(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        "Object" === Bt && tt.constructor && (Bt = tt.constructor.name);
        if ("Map" === Bt || "Set" === Bt) return Array.from(tt);
        if ("Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt)) return xt(tt, rt)
      }(tt, rt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function xt(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }

    function nt(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, kt)) {
            if (rt.indexOf(kt) >= 0) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }

    function Ut(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, Zt(kt.key), kt)
      }
    }

    function Mt(tt, rt, Bt) {
      return rt = Wt(rt),
        function(tt, rt) {
          if (rt && ("object" === Yt(rt) || "function" === typeof rt)) return rt;
          if (void 0 !== rt) throw new TypeError("Derived constructors may only return object or undefined");
          return function(tt) {
            if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return tt
          }(tt)
        }(tt, it() ? Reflect.construct(rt, Bt || [], Wt(tt).constructor) : rt.apply(tt, Bt))
    }

    function it() {
      try {
        var tt = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (tt) {}
      return (it = function() {
        return !!tt
      })()
    }

    function Wt(tt) {
      return Wt = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, Wt(tt)
    }

    function ft(tt, rt) {
      return ft = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(tt, rt) {
        return tt.__proto__ = rt, tt
      }, ft(tt, rt)
    }

    function Kt(tt, rt, Bt) {
      return (rt = Zt(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function Zt(tt) {
      var rt = function(tt, rt) {
        if ("object" != Yt(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != Yt(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == Yt(rt) ? rt : rt + ""
    }
    var Xt = function(tt) {
      function rt() {
        return function(tt, rt) {
          if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
        }(this, rt), Mt(this, rt, arguments)
      }
      return function(tt, rt) {
        if ("function" !== typeof rt && null !== rt) throw new TypeError("Super expression must either be null or a function");
        tt.prototype = Object.create(rt && rt.prototype, {
          constructor: {
            value: tt,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(tt, "prototype", {
          writable: !1
        }), rt && ft(tt, rt)
      }(rt, tt), Bt = rt, (Yt = [{
        key: "render",
        value: function() {
          var tt = this.props,
            rt = tt.offset,
            Bt = tt.layout,
            Yt = tt.width,
            xt = tt.dataKey,
            Ut = tt.data,
            Mt = tt.dataPointFormatter,
            it = tt.xAxis,
            Wt = tt.yAxis,
            ft = nt(tt, Lt),
            Kt = (0, gt.e)(ft, !1);
          "x" === this.props.direction && "number" !== it.type && (0, St.e)(!1);
          var Zt = Ut.map((function(tt) {
            var St = Mt(tt, xt),
              gt = St.x,
              Lt = St.y,
              nt = St.value,
              Ut = St.errorVal;
            if (!Ut) return null;
            var ft, Zt, Xt = [];
            if (Array.isArray(Ut)) {
              var Qt = dt(Ut, 2);
              ft = Qt[0], Zt = Qt[1]
            } else ft = Zt = Ut;
            if ("vertical" === Bt) {
              var wt = it.scale,
                ht = Lt + rt,
                Ot = ht + Yt,
                jt = ht - Yt,
                Pt = wt(nt - ft),
                ct = wt(nt + Zt);
              Xt.push({
                x1: ct,
                y1: Ot,
                x2: ct,
                y2: jt
              }), Xt.push({
                x1: Pt,
                y1: ht,
                x2: ct,
                y2: ht
              }), Xt.push({
                x1: Pt,
                y1: Ot,
                x2: Pt,
                y2: jt
              })
            } else if ("horizontal" === Bt) {
              var bt = Wt.scale,
                mt = gt + rt,
                yt = mt - Yt,
                Ft = mt + Yt,
                pt = bt(nt - ft),
                st = bt(nt + Zt);
              Xt.push({
                x1: yt,
                y1: st,
                x2: Ft,
                y2: st
              }), Xt.push({
                x1: mt,
                y1: pt,
                x2: mt,
                y2: st
              }), Xt.push({
                x1: yt,
                y1: pt,
                x2: Ft,
                y2: pt
              })
            }
            return kt.createElement(Nt.d, Dt({
              className: "recharts-errorBar",
              key: "bar-".concat(Xt.map((function(tt) {
                return "".concat(tt.x1, "-").concat(tt.x2, "-").concat(tt.y1, "-").concat(tt.y2)
              })))
            }, Kt), Xt.map((function(tt) {
              return kt.createElement("line", Dt({}, tt, {
                key: "line-".concat(tt.x1, "-").concat(tt.x2, "-").concat(tt.y1, "-").concat(tt.y2)
              }))
            })))
          }));
          return kt.createElement(Nt.d, {
            className: "recharts-errorBars"
          }, Zt)
        }
      }]) && Ut(Bt.prototype, Yt), xt && Ut(Bt, xt), Object.defineProperty(Bt, "prototype", {
        writable: !1
      }), Bt;
      var Bt, Yt, xt
    }(kt.Component);
    Kt(Xt, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), Kt(Xt, "displayName", "ErrorBar")
  },
  9692: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => ut
    });
    var kt = Bt(69),
      St = Bt(9432),
      Nt = Bt(8564),
      gt = Bt.n(Nt),
      Lt = Bt(8726),
      Yt = Bt.n(Lt),
      Dt = Bt(9500),
      dt = Bt.n(Dt),
      xt = Bt(8372),
      nt = Bt(9679),
      Ut = Bt(9421),
      Mt = Bt(9290),
      it = Bt(9589),
      Wt = Bt(9511),
      ft = Bt(8459),
      Kt = Bt(8738),
      Zt = Bt(9304),
      Xt = Bt(9452),
      Qt = ["type", "layout", "connectNulls", "ref"],
      wt = ["key"];

    function ht(tt) {
      return ht = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, ht(tt)
    }

    function Ot(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, kt)) {
            if (rt.indexOf(kt) >= 0) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }

    function jt() {
      return jt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, jt.apply(this, arguments)
    }

    function Pt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function ct(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? Pt(Object(Bt), !0).forEach((function(rt) {
          Vt(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Pt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function bt(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return mt(tt)
      }(tt) || function(tt) {
        if ("undefined" !== typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || function(tt, rt) {
        if (!tt) return;
        if ("string" === typeof tt) return mt(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        "Object" === Bt && tt.constructor && (Bt = tt.constructor.name);
        if ("Map" === Bt || "Set" === Bt) return Array.from(tt);
        if ("Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt)) return mt(tt, rt)
      }(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function mt(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }

    function yt(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, Tt(kt.key), kt)
      }
    }

    function Ft(tt, rt, Bt) {
      return rt = st(rt),
        function(tt, rt) {
          if (rt && ("object" === ht(rt) || "function" === typeof rt)) return rt;
          if (void 0 !== rt) throw new TypeError("Derived constructors may only return object or undefined");
          return function(tt) {
            if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return tt
          }(tt)
        }(tt, pt() ? Reflect.construct(rt, Bt || [], st(tt).constructor) : rt.apply(tt, Bt))
    }

    function pt() {
      try {
        var tt = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (tt) {}
      return (pt = function() {
        return !!tt
      })()
    }

    function st(tt) {
      return st = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, st(tt)
    }

    function Ct(tt, rt) {
      return Ct = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(tt, rt) {
        return tt.__proto__ = rt, tt
      }, Ct(tt, rt)
    }

    function Vt(tt, rt, Bt) {
      return (rt = Tt(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function Tt(tt) {
      var rt = function(tt, rt) {
        if ("object" != ht(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != ht(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == ht(rt) ? rt : rt + ""
    }
    var ut = function(tt) {
      function rt() {
        var tt;
        ! function(tt, rt) {
          if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
        }(this, rt);
        for (var Bt = arguments.length, kt = new Array(Bt), St = 0; St < Bt; St++) kt[St] = arguments[St];
        return Vt(tt = Ft(this, rt, [].concat(kt)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), Vt(tt, "generateSimpleStrokeDasharray", (function(tt, rt) {
          return "".concat(rt, "px ").concat(tt - rt, "px")
        })), Vt(tt, "getStrokeDasharray", (function(Bt, kt, St) {
          var Nt = St.reduce((function(tt, rt) {
            return tt + rt
          }));
          if (!Nt) return tt.generateSimpleStrokeDasharray(kt, Bt);
          for (var gt = Math.floor(Bt / Nt), Lt = Bt % Nt, Yt = kt - Bt, Dt = [], dt = 0, xt = 0; dt < St.length; xt += St[dt], ++dt)
            if (xt + St[dt] > Lt) {
              Dt = [].concat(bt(St.slice(0, dt)), [Lt - xt]);
              break
            } var nt = Dt.length % 2 === 0 ? [0, Yt] : [Yt];
          return [].concat(bt(rt.repeat(St, gt)), bt(Dt), nt).map((function(tt) {
            return "".concat(tt, "px")
          })).join(", ")
        })), Vt(tt, "id", (0, ft.F)("recharts-line-")), Vt(tt, "pathRef", (function(rt) {
          tt.mainCurve = rt
        })), Vt(tt, "handleAnimationEnd", (function() {
          tt.setState({
            isAnimationFinished: !0
          }), tt.props.onAnimationEnd && tt.props.onAnimationEnd()
        })), Vt(tt, "handleAnimationStart", (function() {
          tt.setState({
            isAnimationFinished: !1
          }), tt.props.onAnimationStart && tt.props.onAnimationStart()
        })), tt
      }
      return function(tt, rt) {
        if ("function" !== typeof rt && null !== rt) throw new TypeError("Super expression must either be null or a function");
        tt.prototype = Object.create(rt && rt.prototype, {
          constructor: {
            value: tt,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(tt, "prototype", {
          writable: !1
        }), rt && Ct(tt, rt)
      }(rt, tt), Bt = rt, Nt = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var tt = this.getTotalLength();
            this.setState({
              totalLength: tt
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var tt = this.getTotalLength();
            tt !== this.state.totalLength && this.setState({
              totalLength: tt
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var tt = this.mainCurve;
          try {
            return tt && tt.getTotalLength && tt.getTotalLength() || 0
          } catch (rt) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(tt, rt) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var Bt = this.props,
            St = Bt.points,
            Nt = Bt.xAxis,
            gt = Bt.yAxis,
            Lt = Bt.layout,
            Yt = Bt.children,
            Dt = (0, Kt.h)(Yt, Wt.d);
          if (!Dt) return null;
          var dt = function(tt, rt) {
              return {
                x: tt.x,
                y: tt.y,
                value: tt.value,
                errorVal: (0, Xt._)(tt.payload, rt)
              }
            },
            xt = {
              clipPath: tt ? "url(#clipPath-".concat(rt, ")") : null
            };
          return kt.createElement(Mt.d, xt, Dt.map((function(tt) {
            return kt.cloneElement(tt, {
              key: "bar-".concat(tt.props.dataKey),
              data: St,
              xAxis: Nt,
              yAxis: gt,
              layout: Lt,
              dataPointFormatter: dt
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(tt, Bt, St) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var Nt = this.props,
            gt = Nt.dot,
            Lt = Nt.points,
            Yt = Nt.dataKey,
            Dt = (0, Kt.e)(this.props, !1),
            dt = (0, Kt.e)(gt, !0),
            xt = Lt.map((function(tt, Bt) {
              var kt = ct(ct(ct({
                key: "dot-".concat(Bt),
                r: 3
              }, Dt), dt), {}, {
                index: Bt,
                cx: tt.x,
                cy: tt.y,
                value: tt.value,
                dataKey: Yt,
                payload: tt.payload,
                points: Lt
              });
              return rt.renderDotItem(gt, kt)
            })),
            nt = {
              clipPath: tt ? "url(#clipPath-".concat(Bt ? "" : "dots-").concat(St, ")") : null
            };
          return kt.createElement(Mt.d, jt({
            className: "recharts-line-dots",
            key: "dots"
          }, nt), xt)
        }
      }, {
        key: "renderCurveStatically",
        value: function(tt, rt, Bt, St) {
          var Nt = this.props,
            gt = Nt.type,
            Lt = Nt.layout,
            Yt = Nt.connectNulls,
            Dt = (Nt.ref, Ot(Nt, Qt)),
            dt = ct(ct(ct({}, (0, Kt.e)(Dt, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: rt ? "url(#clipPath-".concat(Bt, ")") : null,
              points: tt
            }, St), {}, {
              type: gt,
              layout: Lt,
              connectNulls: Yt
            });
          return kt.createElement(nt.e, jt({}, dt, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(tt, rt) {
          var Bt = this,
            Nt = this.props,
            gt = Nt.points,
            Lt = Nt.strokeDasharray,
            Yt = Nt.isAnimationActive,
            Dt = Nt.animationBegin,
            dt = Nt.animationDuration,
            xt = Nt.animationEasing,
            nt = Nt.animationId,
            Ut = Nt.animateNewValues,
            Mt = Nt.width,
            it = Nt.height,
            Wt = this.state,
            Kt = Wt.prevPoints,
            Zt = Wt.totalLength;
          return kt.createElement(St.c, {
            Gx: Dt,
            duration: dt,
            isActive: Yt,
            easing: xt,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(nt),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(kt) {
            var St = kt.t;
            if (Kt) {
              var Nt = Kt.length / gt.length,
                Yt = gt.map((function(tt, rt) {
                  var Bt = Math.floor(rt * Nt);
                  if (Kt[Bt]) {
                    var kt = Kt[Bt],
                      gt = (0, ft.t)(kt.x, tt.x),
                      Lt = (0, ft.t)(kt.y, tt.y);
                    return ct(ct({}, tt), {}, {
                      x: gt(St),
                      y: Lt(St)
                    })
                  }
                  if (Ut) {
                    var Yt = (0, ft.t)(2 * Mt, tt.x),
                      Dt = (0, ft.t)(it / 2, tt.y);
                    return ct(ct({}, tt), {}, {
                      x: Yt(St),
                      y: Dt(St)
                    })
                  }
                  return ct(ct({}, tt), {}, {
                    x: tt.x,
                    y: tt.y
                  })
                }));
              return Bt.renderCurveStatically(Yt, tt, rt)
            }
            var Dt, dt = (0, ft.t)(0, Zt)(St);
            if (Lt) {
              var xt = "".concat(Lt).split(/[,\s]+/gim).map((function(tt) {
                return parseFloat(tt)
              }));
              Dt = Bt.getStrokeDasharray(dt, Zt, xt)
            } else Dt = Bt.generateSimpleStrokeDasharray(Zt, dt);
            return Bt.renderCurveStatically(gt, tt, rt, {
              strokeDasharray: Dt
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(tt, rt) {
          var Bt = this.props,
            kt = Bt.points,
            St = Bt.isAnimationActive,
            Nt = this.state,
            gt = Nt.prevPoints,
            Lt = Nt.totalLength;
          return St && kt && kt.length && (!gt && Lt > 0 || !dt()(gt, kt)) ? this.renderCurveWithAnimation(tt, rt) : this.renderCurveStatically(kt, tt, rt)
        }
      }, {
        key: "render",
        value: function() {
          var tt, rt = this.props,
            Bt = rt.hide,
            St = rt.dot,
            Nt = rt.points,
            gt = rt.className,
            Lt = rt.xAxis,
            Dt = rt.yAxis,
            dt = rt.top,
            nt = rt.left,
            Ut = rt.width,
            Wt = rt.height,
            ft = rt.isAnimationActive,
            Zt = rt.id;
          if (Bt || !Nt || !Nt.length) return null;
          var Xt = this.state.isAnimationFinished,
            Qt = 1 === Nt.length,
            wt = (0, xt.d)("recharts-line", gt),
            ht = Lt && Lt.allowDataOverflow,
            Ot = Dt && Dt.allowDataOverflow,
            jt = ht || Ot,
            Pt = Yt()(Zt) ? this.id : Zt,
            ct = null !== (tt = (0, Kt.e)(St, !1)) && void 0 !== tt ? tt : {
              r: 3,
              strokeWidth: 2
            },
            bt = ct.r,
            mt = void 0 === bt ? 3 : bt,
            yt = ct.strokeWidth,
            Ft = void 0 === yt ? 2 : yt,
            pt = ((0, Kt.q)(St) ? St : {}).clipDot,
            st = void 0 === pt || pt,
            Ct = 2 * mt + Ft;
          return kt.createElement(Mt.d, {
            className: wt
          }, ht || Ot ? kt.createElement("defs", null, kt.createElement("clipPath", {
            id: "clipPath-".concat(Pt)
          }, kt.createElement("rect", {
            x: ht ? nt : nt - Ut / 2,
            y: Ot ? dt : dt - Wt / 2,
            width: ht ? Ut : 2 * Ut,
            height: Ot ? Wt : 2 * Wt
          })), !st && kt.createElement("clipPath", {
            id: "clipPath-dots-".concat(Pt)
          }, kt.createElement("rect", {
            x: nt - Ct / 2,
            y: dt - Ct / 2,
            width: Ut + Ct,
            height: Wt + Ct
          }))) : null, !Qt && this.renderCurve(jt, Pt), this.renderErrorBar(jt, Pt), (Qt || St) && this.renderDots(jt, st, Pt), (!ft || Xt) && it.d.renderCallByParent(this.props, Nt))
        }
      }], Lt = [{
        key: "getDerivedStateFromProps",
        value: function(tt, rt) {
          return tt.animationId !== rt.prevAnimationId ? {
            prevAnimationId: tt.animationId,
            curPoints: tt.points,
            prevPoints: rt.curPoints
          } : tt.points !== rt.curPoints ? {
            curPoints: tt.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(tt, rt) {
          for (var Bt = tt.length % 2 !== 0 ? [].concat(bt(tt), [0]) : tt, kt = [], St = 0; St < rt; ++St) kt = [].concat(bt(kt), bt(Bt));
          return kt
        }
      }, {
        key: "renderDotItem",
        value: function(tt, rt) {
          var Bt;
          if (kt.isValidElement(tt)) Bt = kt.cloneElement(tt, rt);
          else if (gt()(tt)) Bt = tt(rt);
          else {
            var St = rt.key,
              Nt = Ot(rt, wt),
              Lt = (0, xt.d)("recharts-line-dot", "boolean" !== typeof tt ? tt.className : "");
            Bt = kt.createElement(Ut.d, jt({
              key: St
            }, Nt, {
              className: Lt
            }))
          }
          return Bt
        }
      }], Nt && yt(Bt.prototype, Nt), Lt && yt(Bt, Lt), Object.defineProperty(Bt, "prototype", {
        writable: !1
      }), Bt;
      var Bt, Nt, Lt
    }(kt.PureComponent);
    Vt(ut, "displayName", "Line"), Vt(ut, "defaultProps", {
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
      isAnimationActive: !Zt.c.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), Vt(ut, "getComposedData", (function(tt) {
      var rt = tt.props,
        Bt = tt.xAxis,
        kt = tt.yAxis,
        St = tt.xAxisTicks,
        Nt = tt.yAxisTicks,
        gt = tt.dataKey,
        Lt = tt.bandSize,
        Dt = tt.displayedData,
        dt = tt.offset,
        xt = rt.layout;
      return ct({
        points: Dt.map((function(tt, rt) {
          var Dt = (0, Xt._)(tt, gt);
          return "horizontal" === xt ? {
            x: (0, Xt.B)({
              axis: Bt,
              ticks: St,
              bandSize: Lt,
              entry: tt,
              index: rt
            }),
            y: Yt()(Dt) ? null : kt.scale(Dt),
            value: Dt,
            payload: tt
          } : {
            x: Yt()(Dt) ? null : Bt.scale(Dt),
            y: (0, Xt.B)({
              axis: kt,
              ticks: Nt,
              bandSize: Lt,
              entry: tt,
              index: rt
            }),
            value: Dt,
            payload: tt
          }
        })),
        layout: xt
      }, dt)
    }))
  },
  9629: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Ft
    });
    var kt = Bt(69),
      St = Bt(8564),
      Nt = Bt.n(St),
      gt = Bt(9634),
      Lt = Bt.n(gt),
      Yt = Bt(8372),
      Dt = Bt(9290),
      dt = Bt(9526),
      xt = Bt(9537),
      nt = Bt(8459),
      Ut = Bt(9542),
      Mt = Bt(8733),
      it = Bt(8738),
      Wt = Bt(9646);

    function ft(tt) {
      return ft = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, ft(tt)
    }

    function Kt(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, Pt(kt.key), kt)
      }
    }

    function Zt(tt, rt, Bt) {
      return rt = Qt(rt),
        function(tt, rt) {
          if (rt && ("object" === ft(rt) || "function" === typeof rt)) return rt;
          if (void 0 !== rt) throw new TypeError("Derived constructors may only return object or undefined");
          return function(tt) {
            if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return tt
          }(tt)
        }(tt, Xt() ? Reflect.construct(rt, Bt || [], Qt(tt).constructor) : rt.apply(tt, Bt))
    }

    function Xt() {
      try {
        var tt = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (tt) {}
      return (Xt = function() {
        return !!tt
      })()
    }

    function Qt(tt) {
      return Qt = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, Qt(tt)
    }

    function wt(tt, rt) {
      return wt = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(tt, rt) {
        return tt.__proto__ = rt, tt
      }, wt(tt, rt)
    }

    function ht(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function Ot(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? ht(Object(Bt), !0).forEach((function(rt) {
          jt(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : ht(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function jt(tt, rt, Bt) {
      return (rt = Pt(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function Pt(tt) {
      var rt = function(tt, rt) {
        if ("object" != ft(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != ft(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == ft(rt) ? rt : rt + ""
    }

    function ct(tt, rt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, rt) {
        var Bt = null == tt ? null : "undefined" != typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null != Bt) {
          var kt, St, Nt, gt, Lt = [],
            Yt = !0,
            Dt = !1;
          try {
            if (Nt = (Bt = Bt.call(tt)).next, 0 === rt) {
              if (Object(Bt) !== Bt) return;
              Yt = !1
            } else
              for (; !(Yt = (kt = Nt.call(Bt)).done) && (Lt.push(kt.value), Lt.length !== rt); Yt = !0);
          } catch (tt) {
            Dt = !0, St = tt
          } finally {
            try {
              if (!Yt && null != Bt.return && (gt = Bt.return(), Object(gt) !== gt)) return
            } finally {
              if (Dt) throw St
            }
          }
          return Lt
        }
      }(tt, rt) || function(tt, rt) {
        if (!tt) return;
        if ("string" === typeof tt) return bt(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        "Object" === Bt && tt.constructor && (Bt = tt.constructor.name);
        if ("Map" === Bt || "Set" === Bt) return Array.from(tt);
        if ("Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt)) return bt(tt, rt)
      }(tt, rt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function bt(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }

    function mt() {
      return mt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, mt.apply(this, arguments)
    }

    function yt(tt) {
      var rt = tt.x,
        Bt = tt.y,
        St = tt.segment,
        gt = tt.xAxisId,
        ft = tt.yAxisId,
        Kt = tt.shape,
        Zt = tt.className,
        Xt = tt.alwaysShow,
        Qt = (0, Wt.o)(),
        wt = (0, Wt.w)(gt),
        ht = (0, Wt.x)(ft),
        jt = (0, Wt.s)();
      if (!Qt || !jt) return null;
      (0, Mt.e)(void 0 === Xt, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var Pt = function(tt, rt, Bt, kt, St, Nt, gt, Yt, Dt) {
        var dt = St.x,
          nt = St.y,
          Ut = St.width,
          Mt = St.height;
        if (Bt) {
          var it = Dt.y,
            Wt = tt.y.apply(it, {
              position: Nt
            });
          if ((0, xt.e)(Dt, "discard") && !tt.y.isInRange(Wt)) return null;
          var ft = [{
            x: dt + Ut,
            y: Wt
          }, {
            x: dt,
            y: Wt
          }];
          return "left" === Yt ? ft.reverse() : ft
        }
        if (rt) {
          var Kt = Dt.x,
            Zt = tt.x.apply(Kt, {
              position: Nt
            });
          if ((0, xt.e)(Dt, "discard") && !tt.x.isInRange(Zt)) return null;
          var Xt = [{
            x: Zt,
            y: nt + Mt
          }, {
            x: Zt,
            y: nt
          }];
          return "top" === gt ? Xt.reverse() : Xt
        }
        if (kt) {
          var Qt = Dt.segment.map((function(rt) {
            return tt.apply(rt, {
              position: Nt
            })
          }));
          return (0, xt.e)(Dt, "discard") && Lt()(Qt, (function(rt) {
            return !tt.isInRange(rt)
          })) ? null : Qt
        }
        return null
      }((0, Ut.b)({
        x: wt.scale,
        y: ht.scale
      }), (0, nt.B)(rt), (0, nt.B)(Bt), St && 2 === St.length, jt, tt.position, wt.orientation, ht.orientation, tt);
      if (!Pt) return null;
      var bt = ct(Pt, 2),
        yt = bt[0],
        Ft = yt.x,
        pt = yt.y,
        st = bt[1],
        Ct = st.x,
        Vt = st.y,
        Tt = Ot(Ot({
          clipPath: (0, xt.e)(tt, "hidden") ? "url(#".concat(Qt, ")") : void 0
        }, (0, it.e)(tt, !0)), {}, {
          x1: Ft,
          y1: pt,
          x2: Ct,
          y2: Vt
        });
      return kt.createElement(Dt.d, {
        className: (0, Yt.d)("recharts-reference-line", Zt)
      }, function(tt, rt) {
        return kt.isValidElement(tt) ? kt.cloneElement(tt, rt) : Nt()(tt) ? tt(rt) : kt.createElement("line", mt({}, rt, {
          className: "recharts-reference-line-line"
        }))
      }(Kt, Tt), dt.d.renderCallByParent(tt, (0, Ut.k)({
        x1: Ft,
        y1: pt,
        x2: Ct,
        y2: Vt
      })))
    }
    var Ft = function(tt) {
      function rt() {
        return function(tt, rt) {
          if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
        }(this, rt), Zt(this, rt, arguments)
      }
      return function(tt, rt) {
        if ("function" !== typeof rt && null !== rt) throw new TypeError("Super expression must either be null or a function");
        tt.prototype = Object.create(rt && rt.prototype, {
          constructor: {
            value: tt,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(tt, "prototype", {
          writable: !1
        }), rt && wt(tt, rt)
      }(rt, tt), Bt = rt, (St = [{
        key: "render",
        value: function() {
          return kt.createElement(yt, this.props)
        }
      }]) && Kt(Bt.prototype, St), Nt && Kt(Bt, Nt), Object.defineProperty(Bt, "prototype", {
        writable: !1
      }), Bt;
      var Bt, St, Nt
    }(kt.Component);
    jt(Ft, "displayName", "ReferenceLine"), jt(Ft, "defaultProps", {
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
  9694: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Kt
    });
    var kt = Bt(69),
      St = Bt(8372),
      Nt = Bt(9646),
      gt = Bt(9698),
      Lt = Bt(9452);

    function Yt(tt) {
      return Yt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Yt(tt)
    }

    function Dt(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, it(kt.key), kt)
      }
    }

    function dt(tt, rt, Bt) {
      return rt = nt(rt),
        function(tt, rt) {
          if (rt && ("object" === Yt(rt) || "function" === typeof rt)) return rt;
          if (void 0 !== rt) throw new TypeError("Derived constructors may only return object or undefined");
          return function(tt) {
            if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return tt
          }(tt)
        }(tt, xt() ? Reflect.construct(rt, Bt || [], nt(tt).constructor) : rt.apply(tt, Bt))
    }

    function xt() {
      try {
        var tt = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (tt) {}
      return (xt = function() {
        return !!tt
      })()
    }

    function nt(tt) {
      return nt = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, nt(tt)
    }

    function Ut(tt, rt) {
      return Ut = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(tt, rt) {
        return tt.__proto__ = rt, tt
      }, Ut(tt, rt)
    }

    function Mt(tt, rt, Bt) {
      return (rt = it(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function it(tt) {
      var rt = function(tt, rt) {
        if ("object" != Yt(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != Yt(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == Yt(rt) ? rt : rt + ""
    }

    function Wt() {
      return Wt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, Wt.apply(this, arguments)
    }

    function ft(tt) {
      var rt = tt.xAxisId,
        Bt = (0, Nt.m)(),
        Yt = (0, Nt.i)(),
        Dt = (0, Nt.w)(rt);
      return null == Dt ? null : kt.createElement(gt.d, Wt({}, Dt, {
        className: (0, St.d)("recharts-".concat(Dt.axisType, " ").concat(Dt.axisType), Dt.className),
        viewBox: {
          x: 0,
          y: 0,
          width: Bt,
          height: Yt
        },
        ticksGenerator: function(tt) {
          return (0, Lt.U)(tt, !0)
        }
      }))
    }
    var Kt = function(tt) {
      function rt() {
        return function(tt, rt) {
          if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
        }(this, rt), dt(this, rt, arguments)
      }
      return function(tt, rt) {
        if ("function" !== typeof rt && null !== rt) throw new TypeError("Super expression must either be null or a function");
        tt.prototype = Object.create(rt && rt.prototype, {
          constructor: {
            value: tt,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(tt, "prototype", {
          writable: !1
        }), rt && Ut(tt, rt)
      }(rt, tt), Bt = rt, (St = [{
        key: "render",
        value: function() {
          return kt.createElement(ft, this.props)
        }
      }]) && Dt(Bt.prototype, St), Nt && Dt(Bt, Nt), Object.defineProperty(Bt, "prototype", {
        writable: !1
      }), Bt;
      var Bt, St, Nt
    }(kt.Component);
    Mt(Kt, "displayName", "XAxis"), Mt(Kt, "defaultProps", {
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
  9705: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Kt
    });
    var kt = Bt(69),
      St = Bt(8372),
      Nt = Bt(9646),
      gt = Bt(9698),
      Lt = Bt(9452);

    function Yt(tt) {
      return Yt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Yt(tt)
    }

    function Dt(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, it(kt.key), kt)
      }
    }

    function dt(tt, rt, Bt) {
      return rt = nt(rt),
        function(tt, rt) {
          if (rt && ("object" === Yt(rt) || "function" === typeof rt)) return rt;
          if (void 0 !== rt) throw new TypeError("Derived constructors may only return object or undefined");
          return function(tt) {
            if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return tt
          }(tt)
        }(tt, xt() ? Reflect.construct(rt, Bt || [], nt(tt).constructor) : rt.apply(tt, Bt))
    }

    function xt() {
      try {
        var tt = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (tt) {}
      return (xt = function() {
        return !!tt
      })()
    }

    function nt(tt) {
      return nt = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, nt(tt)
    }

    function Ut(tt, rt) {
      return Ut = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(tt, rt) {
        return tt.__proto__ = rt, tt
      }, Ut(tt, rt)
    }

    function Mt(tt, rt, Bt) {
      return (rt = it(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function it(tt) {
      var rt = function(tt, rt) {
        if ("object" != Yt(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != Yt(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == Yt(rt) ? rt : rt + ""
    }

    function Wt() {
      return Wt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, Wt.apply(this, arguments)
    }
    var ft = function(tt) {
        var rt = tt.yAxisId,
          Bt = (0, Nt.m)(),
          Yt = (0, Nt.i)(),
          Dt = (0, Nt.x)(rt);
        return null == Dt ? null : kt.createElement(gt.d, Wt({}, Dt, {
          className: (0, St.d)("recharts-".concat(Dt.axisType, " ").concat(Dt.axisType), Dt.className),
          viewBox: {
            x: 0,
            y: 0,
            width: Bt,
            height: Yt
          },
          ticksGenerator: function(tt) {
            return (0, Lt.U)(tt, !0)
          }
        }))
      },
      Kt = function(tt) {
        function rt() {
          return function(tt, rt) {
            if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
          }(this, rt), dt(this, rt, arguments)
        }
        return function(tt, rt) {
          if ("function" !== typeof rt && null !== rt) throw new TypeError("Super expression must either be null or a function");
          tt.prototype = Object.create(rt && rt.prototype, {
            constructor: {
              value: tt,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(tt, "prototype", {
            writable: !1
          }), rt && Ut(tt, rt)
        }(rt, tt), Bt = rt, (St = [{
          key: "render",
          value: function() {
            return kt.createElement(ft, this.props)
          }
        }]) && Dt(Bt.prototype, St), Nt && Dt(Bt, Nt), Object.defineProperty(Bt, "prototype", {
          writable: !1
        }), Bt;
        var Bt, St, Nt
      }(kt.Component);
    Mt(Kt, "displayName", "YAxis"), Mt(Kt, "defaultProps", {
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
  9700: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => it
    });
    var kt = Bt(8564),
      St = Bt.n(kt),
      Nt = Bt(8459),
      gt = Bt(9445),
      Lt = Bt(9304),
      Yt = Bt(9542);

    function Dt(tt, rt, Bt) {
      if (rt < 1) return [];
      if (1 === rt && void 0 === Bt) return tt;
      for (var kt = [], St = 0; St < tt.length; St += rt) {
        if (void 0 !== Bt && !0 !== Bt(tt[St])) return;
        kt.push(tt[St])
      }
      return kt
    }

    function dt(tt, rt, Bt, kt, St) {
      if (tt * rt < tt * kt || tt * rt > tt * St) return !1;
      var Nt = Bt();
      return tt * (rt - tt * Nt / 2 - kt) >= 0 && tt * (rt + tt * Nt / 2 - St) <= 0
    }

    function xt(tt) {
      return xt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, xt(tt)
    }

    function nt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function Ut(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? nt(Object(Bt), !0).forEach((function(rt) {
          Mt(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : nt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function Mt(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != xt(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != xt(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == xt(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function it(tt, rt, Bt) {
      var kt = tt.kn,
        xt = tt.ticks,
        nt = tt.viewBox,
        Mt = tt.minTickGap,
        it = tt.orientation,
        Wt = tt.interval,
        ft = tt.tickFormatter,
        Kt = tt.unit,
        Zt = tt.angle;
      if (!xt || !xt.length || !kt) return [];
      if ((0, Nt.C)(Wt) || Lt.c.isSsr) return function(tt, rt) {
        return Dt(tt, rt + 1)
      }(xt, "number" === typeof Wt && (0, Nt.C)(Wt) ? Wt : 0);
      var Xt = [],
        Qt = "top" === it || "bottom" === it ? "width" : "height",
        wt = Kt && "width" === Qt ? (0, gt.f)(Kt, {
          fontSize: rt,
          letterSpacing: Bt
        }) : {
          width: 0,
          height: 0
        },
        ht = function(tt, kt) {
          var Nt = St()(ft) ? ft(tt.value, kt) : tt.value;
          return "width" === Qt ? function(tt, rt, Bt) {
            var kt = {
              width: tt.width + rt.width,
              height: tt.height + rt.height
            };
            return (0, Yt.g)(kt, Bt)
          }((0, gt.f)(Nt, {
            fontSize: rt,
            letterSpacing: Bt
          }), wt, Zt) : (0, gt.f)(Nt, {
            fontSize: rt,
            letterSpacing: Bt
          })[Qt]
        },
        Ot = xt.length >= 2 ? (0, Nt.E)(xt[1].coordinate - xt[0].coordinate) : 1,
        jt = function(tt, rt, Bt) {
          var kt = "width" === Bt,
            St = tt.x,
            Nt = tt.y,
            gt = tt.width,
            Lt = tt.height;
          return 1 === rt ? {
            start: kt ? St : Nt,
            end: kt ? St + gt : Nt + Lt
          } : {
            start: kt ? St + gt : Nt + Lt,
            end: kt ? St : Nt
          }
        }(nt, Ot, Qt);
      return "equidistantPreserveStart" === Wt ? function(tt, rt, Bt, kt, St) {
        for (var Nt, gt = (kt || []).slice(), Lt = rt.start, Yt = rt.end, xt = 0, nt = 1, Ut = Lt, Mt = function() {
            var rt = null === kt || void 0 === kt ? void 0 : kt[xt];
            if (void 0 === rt) return {
              v: Dt(kt, nt)
            };
            var Nt, gt = xt,
              Mt = function() {
                return void 0 === Nt && (Nt = Bt(rt, gt)), Nt
              },
              it = rt.coordinate,
              Wt = 0 === xt || dt(tt, it, Mt, Ut, Yt);
            Wt || (xt = 0, Ut = Lt, nt += 1), Wt && (Ut = it + tt * (Mt() / 2 + St), xt += nt)
          }; nt <= gt.length;)
          if (Nt = Mt()) return Nt.v;
        return []
      }(Ot, jt, ht, xt, Mt) : (Xt = "preserveStart" === Wt || "preserveStartEnd" === Wt ? function(tt, rt, Bt, kt, St, Nt) {
        var gt = (kt || []).slice(),
          Lt = gt.length,
          Yt = rt.start,
          Dt = rt.end;
        if (Nt) {
          var xt = kt[Lt - 1],
            nt = Bt(xt, Lt - 1),
            Mt = tt * (xt.coordinate + tt * nt / 2 - Dt);
          gt[Lt - 1] = xt = Ut(Ut({}, xt), {}, {
            tickCoord: Mt > 0 ? xt.coordinate - Mt * tt : xt.coordinate
          }), dt(tt, xt.tickCoord, (function() {
            return nt
          }), Yt, Dt) && (Dt = xt.tickCoord - tt * (nt / 2 + St), gt[Lt - 1] = Ut(Ut({}, xt), {}, {
            isShow: !0
          }))
        }
        for (var it = Nt ? Lt - 1 : Lt, Wt = function(rt) {
            var kt, Nt = gt[rt],
              Lt = function() {
                return void 0 === kt && (kt = Bt(Nt, rt)), kt
              };
            if (0 === rt) {
              var xt = tt * (Nt.coordinate - tt * Lt() / 2 - Yt);
              gt[rt] = Nt = Ut(Ut({}, Nt), {}, {
                tickCoord: xt < 0 ? Nt.coordinate - xt * tt : Nt.coordinate
              })
            } else gt[rt] = Nt = Ut(Ut({}, Nt), {}, {
              tickCoord: Nt.coordinate
            });
            dt(tt, Nt.tickCoord, Lt, Yt, Dt) && (Yt = Nt.tickCoord + tt * (Lt() / 2 + St), gt[rt] = Ut(Ut({}, Nt), {}, {
              isShow: !0
            }))
          }, ft = 0; ft < it; ft++) Wt(ft);
        return gt
      }(Ot, jt, ht, xt, Mt, "preserveStartEnd" === Wt) : function(tt, rt, Bt, kt, St) {
        for (var Nt = (kt || []).slice(), gt = Nt.length, Lt = rt.start, Yt = rt.end, Dt = function(rt) {
            var kt, Dt = Nt[rt],
              xt = function() {
                return void 0 === kt && (kt = Bt(Dt, rt)), kt
              };
            if (rt === gt - 1) {
              var nt = tt * (Dt.coordinate + tt * xt() / 2 - Yt);
              Nt[rt] = Dt = Ut(Ut({}, Dt), {}, {
                tickCoord: nt > 0 ? Dt.coordinate - nt * tt : Dt.coordinate
              })
            } else Nt[rt] = Dt = Ut(Ut({}, Dt), {}, {
              tickCoord: Dt.coordinate
            });
            dt(tt, Dt.tickCoord, xt, Lt, Yt) && (Yt = Dt.tickCoord - tt * (xt() / 2 + St), Nt[rt] = Ut(Ut({}, Dt), {}, {
              isShow: !0
            }))
          }, xt = gt - 1; xt >= 0; xt--) Dt(xt);
        return Nt
      }(Ot, jt, ht, xt, Mt), Xt.filter((function(tt) {
        return tt.isShow
      })))
    }
  },
  9713: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt
    });
    var kt = Bt(8770),
      St = Bt(9575),
      Nt = Bt(9694),
      gt = Bt(9705),
      Lt = Bt(9542),
      Yt = (0, kt.c)({
        chartName: "BarChart",
        GraphicalChild: St.c,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: Nt.b
        }, {
          axisType: "yAxis",
          AxisComp: gt.e
        }],
        formatAxisMap: Lt.f
      })
  },
  8768: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nr
    });
    var kt = Bt(8770),
      St = Bt(9685),
      Nt = Bt(9575),
      gt = Bt(9692),
      Lt = Bt(69),
      Yt = Bt(9432),
      Dt = Bt(8726),
      dt = Bt.n(Dt),
      xt = Bt(9500),
      nt = Bt.n(xt),
      Ut = Bt(8564),
      Mt = Bt.n(Ut),
      it = Bt(8372),
      Wt = Bt(9290),
      ft = Bt(9589),
      Kt = Bt(8738),
      Zt = Bt(9304);

    function Xt(tt) {
      return Xt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Xt(tt)
    }

    function Qt(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, ct(kt.key), kt)
      }
    }

    function wt(tt, rt, Bt) {
      return rt = Ot(rt),
        function(tt, rt) {
          if (rt && ("object" === Xt(rt) || "function" === typeof rt)) return rt;
          if (void 0 !== rt) throw new TypeError("Derived constructors may only return object or undefined");
          return function(tt) {
            if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return tt
          }(tt)
        }(tt, ht() ? Reflect.construct(rt, Bt || [], Ot(tt).constructor) : rt.apply(tt, Bt))
    }

    function ht() {
      try {
        var tt = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (tt) {}
      return (ht = function() {
        return !!tt
      })()
    }

    function Ot(tt) {
      return Ot = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, Ot(tt)
    }

    function jt(tt, rt) {
      return jt = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(tt, rt) {
        return tt.__proto__ = rt, tt
      }, jt(tt, rt)
    }

    function Pt(tt, rt, Bt) {
      return (rt = ct(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function ct(tt) {
      var rt = function(tt, rt) {
        if ("object" != Xt(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != Xt(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == Xt(rt) ? rt : rt + ""
    }
    var bt = function(tt) {
      function rt() {
        return function(tt, rt) {
          if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
        }(this, rt), wt(this, rt, arguments)
      }
      return function(tt, rt) {
        if ("function" !== typeof rt && null !== rt) throw new TypeError("Super expression must either be null or a function");
        tt.prototype = Object.create(rt && rt.prototype, {
          constructor: {
            value: tt,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(tt, "prototype", {
          writable: !1
        }), rt && jt(tt, rt)
      }(rt, tt), Bt = rt, (kt = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && Qt(Bt.prototype, kt), St && Qt(Bt, St), Object.defineProperty(Bt, "prototype", {
        writable: !1
      }), Bt;
      var Bt, kt, St
    }(Lt.Component);
    Pt(bt, "displayName", "ZAxis"), Pt(bt, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var mt = Bt(9679),
      yt = Bt(9511),
      Ft = Bt(9584),
      pt = Bt(8459),
      st = Bt(9452),
      Ct = Bt(8759),
      Vt = Bt(9371),
      Tt = Bt(9598),
      ut = ["option", "isActive"];

    function Jt() {
      return Jt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, Jt.apply(this, arguments)
    }

    function At(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, kt)) {
            if (rt.indexOf(kt) >= 0) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }

    function qt(tt) {
      var rt = tt.option,
        Bt = tt.isActive,
        kt = At(tt, ut);
      return "string" === typeof rt ? Lt.createElement(Tt.d, Jt({
        option: Lt.createElement(Vt.b, Jt({
          type: rt
        }, kt)),
        isActive: Bt,
        shapeType: "symbols"
      }, kt)) : Lt.createElement(Tt.d, Jt({
        option: rt,
        isActive: Bt,
        shapeType: "symbols"
      }, kt))
    }

    function zt(tt) {
      return zt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, zt(tt)
    }

    function lt() {
      return lt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, lt.apply(this, arguments)
    }

    function ot(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function et(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? ot(Object(Bt), !0).forEach((function(rt) {
          Et(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : ot(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function Ht(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, tr(kt.key), kt)
      }
    }

    function vt(tt, rt, Bt) {
      return rt = Gt(rt),
        function(tt, rt) {
          if (rt && ("object" === zt(rt) || "function" === typeof rt)) return rt;
          if (void 0 !== rt) throw new TypeError("Derived constructors may only return object or undefined");
          return function(tt) {
            if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return tt
          }(tt)
        }(tt, It() ? Reflect.construct(rt, Bt || [], Gt(tt).constructor) : rt.apply(tt, Bt))
    }

    function It() {
      try {
        var tt = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (tt) {}
      return (It = function() {
        return !!tt
      })()
    }

    function Gt(tt) {
      return Gt = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, Gt(tt)
    }

    function Rt(tt, rt) {
      return Rt = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(tt, rt) {
        return tt.__proto__ = rt, tt
      }, Rt(tt, rt)
    }

    function Et(tt, rt, Bt) {
      return (rt = tr(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function tr(tt) {
      var rt = function(tt, rt) {
        if ("object" != zt(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != zt(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == zt(rt) ? rt : rt + ""
    }
    var rr = function(tt) {
      function rt() {
        var tt;
        ! function(tt, rt) {
          if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
        }(this, rt);
        for (var Bt = arguments.length, kt = new Array(Bt), St = 0; St < Bt; St++) kt[St] = arguments[St];
        return Et(tt = vt(this, rt, [].concat(kt)), "state", {
          isAnimationFinished: !1
        }), Et(tt, "handleAnimationEnd", (function() {
          tt.setState({
            isAnimationFinished: !0
          })
        })), Et(tt, "handleAnimationStart", (function() {
          tt.setState({
            isAnimationFinished: !1
          })
        })), Et(tt, "id", (0, pt.F)("recharts-scatter-")), tt
      }
      return function(tt, rt) {
        if ("function" !== typeof rt && null !== rt) throw new TypeError("Super expression must either be null or a function");
        tt.prototype = Object.create(rt && rt.prototype, {
          constructor: {
            value: tt,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(tt, "prototype", {
          writable: !1
        }), rt && Rt(tt, rt)
      }(rt, tt), Bt = rt, kt = [{
        key: "renderSymbolsStatically",
        value: function(tt) {
          var rt = this,
            Bt = this.props,
            kt = Bt.shape,
            St = Bt.activeShape,
            Nt = Bt.activeIndex,
            gt = (0, Kt.e)(this.props, !1);
          return tt.map((function(tt, Bt) {
            var Yt = Nt === Bt,
              Dt = Yt ? St : kt,
              dt = et(et({}, gt), tt);
            return Lt.createElement(Wt.d, lt({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === tt || void 0 === tt ? void 0 : tt.cx, "-").concat(null === tt || void 0 === tt ? void 0 : tt.cy, "-").concat(null === tt || void 0 === tt ? void 0 : tt.size, "-").concat(Bt)
            }, (0, Ct.n)(rt.props, tt, Bt), {
              role: "img"
            }), Lt.createElement(qt, lt({
              option: Dt,
              isActive: Yt,
              key: "symbol-".concat(Bt)
            }, dt)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var tt = this,
            rt = this.props,
            Bt = rt.points,
            kt = rt.isAnimationActive,
            St = rt.animationBegin,
            Nt = rt.animationDuration,
            gt = rt.animationEasing,
            Dt = rt.animationId,
            dt = this.state.prevPoints;
          return Lt.createElement(Yt.c, {
            Gx: St,
            duration: Nt,
            isActive: kt,
            easing: gt,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(Dt),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(rt) {
            var kt = rt.t,
              St = Bt.map((function(tt, rt) {
                var Bt = dt && dt[rt];
                if (Bt) {
                  var St = (0, pt.t)(Bt.cx, tt.cx),
                    Nt = (0, pt.t)(Bt.cy, tt.cy),
                    gt = (0, pt.t)(Bt.size, tt.size);
                  return et(et({}, tt), {}, {
                    cx: St(kt),
                    cy: Nt(kt),
                    size: gt(kt)
                  })
                }
                var Lt = (0, pt.t)(0, tt.size);
                return et(et({}, tt), {}, {
                  size: Lt(kt)
                })
              }));
            return Lt.createElement(Wt.d, null, tt.renderSymbolsStatically(St))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var tt = this.props,
            rt = tt.points,
            Bt = tt.isAnimationActive,
            kt = this.state.prevPoints;
          return !(Bt && rt && rt.length) || kt && nt()(kt, rt) ? this.renderSymbolsStatically(rt) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var tt = this.props,
            rt = tt.points,
            Bt = tt.xAxis,
            kt = tt.yAxis,
            St = tt.children,
            Nt = (0, Kt.h)(St, yt.d);
          return Nt ? Nt.map((function(tt, St) {
            var Nt = tt.props,
              gt = Nt.direction,
              Yt = Nt.dataKey;
            return Lt.cloneElement(tt, {
              key: "".concat(gt, "-").concat(Yt, "-").concat(rt[St]),
              data: rt,
              xAxis: Bt,
              yAxis: kt,
              layout: "x" === gt ? "vertical" : "horizontal",
              dataPointFormatter: function(tt, rt) {
                return {
                  x: tt.cx,
                  y: tt.cy,
                  value: "x" === gt ? +tt.node.x : +tt.node.y,
                  errorVal: (0, st._)(tt, rt)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var tt, rt, Bt = this.props,
            kt = Bt.points,
            St = Bt.line,
            Nt = Bt.lineType,
            gt = Bt.lineJointType,
            Yt = (0, Kt.e)(this.props, !1),
            Dt = (0, Kt.e)(St, !1);
          if ("joint" === Nt) tt = kt.map((function(tt) {
            return {
              x: tt.cx,
              y: tt.cy
            }
          }));
          else if ("fitting" === Nt) {
            var dt = (0, pt.m)(kt),
              xt = dt.xmin,
              nt = dt.xmax,
              Ut = dt.a,
              it = dt.b,
              ft = function(tt) {
                return Ut * tt + it
              };
            tt = [{
              x: xt,
              y: ft(xt)
            }, {
              x: nt,
              y: ft(nt)
            }]
          }
          var Zt = et(et(et({}, Yt), {}, {
            fill: "none",
            stroke: Yt && Yt.fill
          }, Dt), {}, {
            points: tt
          });
          return rt = Lt.isValidElement(St) ? Lt.cloneElement(St, Zt) : Mt()(St) ? St(Zt) : Lt.createElement(mt.e, lt({}, Zt, {
            type: gt
          })), Lt.createElement(Wt.d, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, rt)
        }
      }, {
        key: "render",
        value: function() {
          var tt = this.props,
            rt = tt.hide,
            Bt = tt.points,
            kt = tt.line,
            St = tt.className,
            Nt = tt.xAxis,
            gt = tt.yAxis,
            Yt = tt.left,
            Dt = tt.top,
            xt = tt.width,
            nt = tt.height,
            Ut = tt.id,
            Mt = tt.isAnimationActive;
          if (rt || !Bt || !Bt.length) return null;
          var Kt = this.state.isAnimationFinished,
            Zt = (0, it.d)("recharts-scatter", St),
            Xt = Nt && Nt.allowDataOverflow,
            Qt = gt && gt.allowDataOverflow,
            wt = Xt || Qt,
            ht = dt()(Ut) ? this.id : Ut;
          return Lt.createElement(Wt.d, {
            className: Zt,
            clipPath: wt ? "url(#clipPath-".concat(ht, ")") : null
          }, Xt || Qt ? Lt.createElement("defs", null, Lt.createElement("clipPath", {
            id: "clipPath-".concat(ht)
          }, Lt.createElement("rect", {
            x: Xt ? Yt : Yt - xt / 2,
            y: Qt ? Dt : Dt - nt / 2,
            width: Xt ? xt : 2 * xt,
            height: Qt ? nt : 2 * nt
          }))) : null, kt && this.renderLine(), this.renderErrorBar(), Lt.createElement(Wt.d, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!Mt || Kt) && ft.d.renderCallByParent(this.props, Bt))
        }
      }], St = [{
        key: "getDerivedStateFromProps",
        value: function(tt, rt) {
          return tt.animationId !== rt.prevAnimationId ? {
            prevAnimationId: tt.animationId,
            curPoints: tt.points,
            prevPoints: rt.curPoints
          } : tt.points !== rt.curPoints ? {
            curPoints: tt.points
          } : null
        }
      }], kt && Ht(Bt.prototype, kt), St && Ht(Bt, St), Object.defineProperty(Bt, "prototype", {
        writable: !1
      }), Bt;
      var Bt, kt, St
    }(Lt.PureComponent);
    Et(rr, "displayName", "Scatter"), Et(rr, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !Zt.c.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), Et(rr, "getComposedData", (function(tt) {
      var rt = tt.xAxis,
        Bt = tt.yAxis,
        kt = tt.zAxis,
        St = tt.item,
        Nt = tt.displayedData,
        gt = tt.xAxisTicks,
        Lt = tt.yAxisTicks,
        Yt = tt.offset,
        Dt = St.props.tooltipType,
        xt = (0, Kt.h)(St.props.children, Ft.e),
        nt = dt()(rt.dataKey) ? St.props.dataKey : rt.dataKey,
        Ut = dt()(Bt.dataKey) ? St.props.dataKey : Bt.dataKey,
        Mt = kt && kt.dataKey,
        it = kt ? kt.range : bt.defaultProps.range,
        Wt = it && it[0],
        ft = rt.scale.bandwidth ? rt.scale.bandwidth() : 0,
        Zt = Bt.scale.bandwidth ? Bt.scale.bandwidth() : 0,
        Xt = Nt.map((function(tt, Nt) {
          var Yt = (0, st._)(tt, nt),
            it = (0, st._)(tt, Ut),
            Kt = !dt()(Mt) && (0, st._)(tt, Mt) || "-",
            Xt = [{
              name: dt()(rt.dataKey) ? St.props.name : rt.name || rt.dataKey,
              unit: rt.unit || "",
              value: Yt,
              payload: tt,
              dataKey: nt,
              type: Dt
            }, {
              name: dt()(Bt.dataKey) ? St.props.name : Bt.name || Bt.dataKey,
              unit: Bt.unit || "",
              value: it,
              payload: tt,
              dataKey: Ut,
              type: Dt
            }];
          "-" !== Kt && Xt.push({
            name: kt.name || kt.dataKey,
            unit: kt.unit || "",
            value: Kt,
            payload: tt,
            dataKey: Mt,
            type: Dt
          });
          var Qt = (0, st.B)({
              axis: rt,
              ticks: gt,
              bandSize: ft,
              entry: tt,
              index: Nt,
              dataKey: nt
            }),
            wt = (0, st.B)({
              axis: Bt,
              ticks: Lt,
              bandSize: Zt,
              entry: tt,
              index: Nt,
              dataKey: Ut
            }),
            ht = "-" !== Kt ? kt.scale(Kt) : Wt,
            Ot = Math.sqrt(Math.max(ht, 0) / Math.PI);
          return et(et({}, tt), {}, {
            cx: Qt,
            cy: wt,
            x: Qt - Ot,
            y: wt - Ot,
            xAxis: rt,
            yAxis: Bt,
            zAxis: kt,
            width: 2 * Ot,
            height: 2 * Ot,
            size: ht,
            node: {
              x: Yt,
              y: it,
              z: Kt
            },
            tooltipPayload: Xt,
            tooltipPosition: {
              x: Qt,
              y: wt
            },
            payload: tt
          }, xt && xt[Nt] && xt[Nt].props)
        }));
      return et({
        points: Xt
      }, Yt)
    }));
    var Br = Bt(9694),
      kr = Bt(9705),
      Sr = Bt(9542),
      Nr = (0, kt.c)({
        chartName: "ComposedChart",
        GraphicalChild: [gt.e, St.b, Nt.c, rr],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: Br.b
        }, {
          axisType: "yAxis",
          AxisComp: kr.e
        }, {
          axisType: "zAxis",
          AxisComp: bt
        }],
        formatAxisMap: Sr.f
      })
  },
  8770: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => JB
    });
    var kt = Bt(69),
      St = Bt(8726),
      Nt = Bt.n(St),
      gt = Bt(8564),
      Lt = Bt.n(gt),
      Yt = Bt(8778),
      Dt = Bt.n(Yt),
      dt = Bt(8486),
      xt = Bt.n(dt),
      nt = Bt(8833),
      Ut = Bt.n(nt),
      Mt = Bt(8378),
      it = Bt.n(Mt),
      Wt = Bt(8372),
      ft = Bt(9283),
      Kt = Bt(9287),
      Zt = Bt(9290),
      Xt = Bt(9298),
      Qt = Bt(9362),
      wt = Bt(9421),
      ht = Bt(9430),
      Ot = Bt(8738),
      jt = Bt(9455),
      Pt = Bt(9438),
      ct = Bt(9452),
      bt = Bt(8459);

    function mt(tt) {
      return mt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, mt(tt)
    }

    function yt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function Ft(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? yt(Object(Bt), !0).forEach((function(rt) {
          pt(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : yt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function pt(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != mt(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != mt(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == mt(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }
    var st = ["Webkit", "Moz", "O", "ms"];

    function Ct(tt) {
      return Ct = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Ct(tt)
    }

    function Vt() {
      return Vt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, Vt.apply(this, arguments)
    }

    function Tt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function ut(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? Tt(Object(Bt), !0).forEach((function(rt) {
          ot(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Tt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function Jt(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, et(kt.key), kt)
      }
    }

    function At(tt, rt, Bt) {
      return rt = zt(rt),
        function(tt, rt) {
          if (rt && ("object" === Ct(rt) || "function" === typeof rt)) return rt;
          if (void 0 !== rt) throw new TypeError("Derived constructors may only return object or undefined");
          return function(tt) {
            if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return tt
          }(tt)
        }(tt, qt() ? Reflect.construct(rt, Bt || [], zt(tt).constructor) : rt.apply(tt, Bt))
    }

    function qt() {
      try {
        var tt = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (tt) {}
      return (qt = function() {
        return !!tt
      })()
    }

    function zt(tt) {
      return zt = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, zt(tt)
    }

    function lt(tt, rt) {
      return lt = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(tt, rt) {
        return tt.__proto__ = rt, tt
      }, lt(tt, rt)
    }

    function ot(tt, rt, Bt) {
      return (rt = et(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function et(tt) {
      var rt = function(tt, rt) {
        if ("object" != Ct(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != Ct(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == Ct(rt) ? rt : rt + ""
    }
    var Ht = function(tt) {
        return tt.changedTouches && !!tt.changedTouches.length
      },
      vt = function(tt) {
        function rt(tt) {
          var Bt;
          return function(tt, rt) {
            if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
          }(this, rt), ot(Bt = At(this, rt, [tt]), "handleDrag", (function(tt) {
            Bt.leaveTimer && (clearTimeout(Bt.leaveTimer), Bt.leaveTimer = null), Bt.state.isTravellerMoving ? Bt.handleTravellerMove(tt) : Bt.state.isSlideMoving && Bt.handleSlideDrag(tt)
          })), ot(Bt, "handleTouchMove", (function(tt) {
            null != tt.changedTouches && tt.changedTouches.length > 0 && Bt.handleDrag(tt.changedTouches[0])
          })), ot(Bt, "handleDragEnd", (function() {
            Bt.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var tt = Bt.props,
                rt = tt.endIndex,
                kt = tt.onDragEnd,
                St = tt.startIndex;
              null === kt || void 0 === kt || kt({
                endIndex: rt,
                startIndex: St
              })
            })), Bt.detachDragEndListener()
          })), ot(Bt, "handleLeaveWrapper", (function() {
            (Bt.state.isTravellerMoving || Bt.state.isSlideMoving) && (Bt.leaveTimer = window.setTimeout(Bt.handleDragEnd, Bt.props.leaveTimeOut))
          })), ot(Bt, "handleEnterSlideOrTraveller", (function() {
            Bt.setState({
              isTextActive: !0
            })
          })), ot(Bt, "handleLeaveSlideOrTraveller", (function() {
            Bt.setState({
              isTextActive: !1
            })
          })), ot(Bt, "handleSlideDragStart", (function(tt) {
            var rt = Ht(tt) ? tt.changedTouches[0] : tt;
            Bt.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: rt.pageX
            }), Bt.attachDragEndListener()
          })), Bt.travellerDragStartHandlers = {
            startX: Bt.handleTravellerDragStart.bind(Bt, "startX"),
            endX: Bt.handleTravellerDragStart.bind(Bt, "endX")
          }, Bt.state = {}, Bt
        }
        return function(tt, rt) {
          if ("function" !== typeof rt && null !== rt) throw new TypeError("Super expression must either be null or a function");
          tt.prototype = Object.create(rt && rt.prototype, {
            constructor: {
              value: tt,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(tt, "prototype", {
            writable: !1
          }), rt && lt(tt, rt)
        }(rt, tt), Bt = rt, St = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(tt) {
            var Bt = tt.startX,
              kt = tt.endX,
              St = this.state.scaleValues,
              Nt = this.props,
              gt = Nt.gap,
              Lt = Nt.data.length - 1,
              Yt = Math.min(Bt, kt),
              Dt = Math.max(Bt, kt),
              dt = rt.getIndexInRange(St, Yt),
              xt = rt.getIndexInRange(St, Dt);
            return {
              startIndex: dt - dt % gt,
              endIndex: xt === Lt ? Lt : xt - xt % gt
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(tt) {
            var rt = this.props,
              Bt = rt.data,
              kt = rt.tickFormatter,
              St = rt.dataKey,
              Nt = (0, ct._)(Bt[tt], St, tt);
            return Lt()(kt) ? kt(Nt, tt) : Nt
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
          value: function(tt) {
            var rt = this.state,
              Bt = rt.slideMoveStartX,
              kt = rt.startX,
              St = rt.endX,
              Nt = this.props,
              gt = Nt.x,
              Lt = Nt.width,
              Yt = Nt.travellerWidth,
              Dt = Nt.startIndex,
              dt = Nt.endIndex,
              xt = Nt.onChange,
              nt = tt.pageX - Bt;
            nt > 0 ? nt = Math.min(nt, gt + Lt - Yt - St, gt + Lt - Yt - kt) : nt < 0 && (nt = Math.max(nt, gt - kt, gt - St));
            var Ut = this.getIndex({
              startX: kt + nt,
              endX: St + nt
            });
            Ut.startIndex === Dt && Ut.endIndex === dt || !xt || xt(Ut), this.setState({
              startX: kt + nt,
              endX: St + nt,
              slideMoveStartX: tt.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(tt, rt) {
            var Bt = Ht(rt) ? rt.changedTouches[0] : rt;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: tt,
              brushMoveStartX: Bt.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(tt) {
            var rt = this.state,
              Bt = rt.brushMoveStartX,
              kt = rt.movingTravellerId,
              St = rt.endX,
              Nt = rt.startX,
              gt = this.state[kt],
              Lt = this.props,
              Yt = Lt.x,
              Dt = Lt.width,
              dt = Lt.travellerWidth,
              xt = Lt.onChange,
              nt = Lt.gap,
              Ut = Lt.data,
              Mt = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              it = tt.pageX - Bt;
            it > 0 ? it = Math.min(it, Yt + Dt - dt - gt) : it < 0 && (it = Math.max(it, Yt - gt)), Mt[kt] = gt + it;
            var Wt = this.getIndex(Mt),
              ft = Wt.startIndex,
              Kt = Wt.endIndex;
            this.setState(ot(ot({}, kt, gt + it), "brushMoveStartX", tt.pageX), (function() {
              xt && function() {
                var tt = Ut.length - 1;
                return "startX" === kt && (St > Nt ? ft % nt === 0 : Kt % nt === 0) || St < Nt && Kt === tt || "endX" === kt && (St > Nt ? Kt % nt === 0 : ft % nt === 0) || St > Nt && Kt === tt
              }() && xt(Wt)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(tt, rt) {
            var Bt = this,
              kt = this.state,
              St = kt.scaleValues,
              Nt = kt.startX,
              gt = kt.endX,
              Lt = this.state[rt],
              Yt = St.indexOf(Lt);
            if (-1 !== Yt) {
              var Dt = Yt + tt;
              if (!(-1 === Dt || Dt >= St.length)) {
                var dt = St[Dt];
                "startX" === rt && dt >= gt || "endX" === rt && dt <= Nt || this.setState(ot({}, rt, dt), (function() {
                  Bt.props.onChange(Bt.getIndex({
                    startX: Bt.state.startX,
                    endX: Bt.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var tt = this.props,
              rt = tt.x,
              Bt = tt.y,
              St = tt.width,
              Nt = tt.height,
              gt = tt.fill,
              Lt = tt.stroke;
            return kt.createElement("rect", {
              stroke: Lt,
              fill: gt,
              x: rt,
              y: Bt,
              width: St,
              height: Nt
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var tt = this.props,
              rt = tt.x,
              Bt = tt.y,
              St = tt.width,
              Nt = tt.height,
              gt = tt.data,
              Lt = tt.children,
              Yt = tt.padding,
              Dt = kt.Children.only(Lt);
            return Dt ? kt.cloneElement(Dt, {
              x: rt,
              y: Bt,
              width: St,
              height: Nt,
              margin: Yt,
              compact: !0,
              data: gt
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(tt, Bt) {
            var St, Nt, gt = this,
              Lt = this.props,
              Yt = Lt.y,
              Dt = Lt.travellerWidth,
              dt = Lt.height,
              xt = Lt.traveller,
              nt = Lt.ariaLabel,
              Ut = Lt.data,
              Mt = Lt.startIndex,
              it = Lt.endIndex,
              Wt = Math.max(tt, this.props.x),
              ft = ut(ut({}, (0, Ot.e)(this.props, !1)), {}, {
                x: Wt,
                y: Yt,
                width: Dt,
                height: dt
              }),
              Kt = nt || "Min value: ".concat(null === (St = Ut[Mt]) || void 0 === St ? void 0 : St.name, ", Max value: ").concat(null === (Nt = Ut[it]) || void 0 === Nt ? void 0 : Nt.name);
            return kt.createElement(Zt.d, {
              tabIndex: 0,
              role: "slider",
              "aria-label": Kt,
              "aria-valuenow": tt,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[Bt],
              onTouchStart: this.travellerDragStartHandlers[Bt],
              onKeyDown: function(tt) {
                ["ArrowLeft", "ArrowRight"].includes(tt.key) && (tt.preventDefault(), tt.stopPropagation(), gt.handleTravellerMoveKeyboard("ArrowRight" === tt.key ? 1 : -1, Bt))
              },
              onFocus: function() {
                gt.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                gt.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, rt.renderTraveller(xt, ft))
          }
        }, {
          key: "renderSlide",
          value: function(tt, rt) {
            var Bt = this.props,
              St = Bt.y,
              Nt = Bt.height,
              gt = Bt.stroke,
              Lt = Bt.travellerWidth,
              Yt = Math.min(tt, rt) + Lt,
              Dt = Math.max(Math.abs(rt - tt) - Lt, 0);
            return kt.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: gt,
              fillOpacity: .2,
              x: Yt,
              y: St,
              width: Dt,
              height: Nt
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var tt = this.props,
              rt = tt.startIndex,
              Bt = tt.endIndex,
              St = tt.y,
              Nt = tt.height,
              gt = tt.travellerWidth,
              Lt = tt.stroke,
              Yt = this.state,
              Dt = Yt.startX,
              dt = Yt.endX,
              xt = {
                pointerEvents: "none",
                fill: Lt
              };
            return kt.createElement(Zt.d, {
              className: "recharts-brush-texts"
            }, kt.createElement(Pt.e, Vt({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(Dt, dt) - 5,
              y: St + Nt / 2
            }, xt), this.getTextOfTick(rt)), kt.createElement(Pt.e, Vt({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(Dt, dt) + gt + 5,
              y: St + Nt / 2
            }, xt), this.getTextOfTick(Bt)))
          }
        }, {
          key: "render",
          value: function() {
            var tt = this.props,
              rt = tt.data,
              Bt = tt.className,
              St = tt.children,
              Nt = tt.x,
              gt = tt.y,
              Lt = tt.width,
              Yt = tt.height,
              Dt = tt.alwaysShowText,
              dt = this.state,
              xt = dt.startX,
              nt = dt.endX,
              Ut = dt.isTextActive,
              Mt = dt.isSlideMoving,
              it = dt.isTravellerMoving,
              ft = dt.isTravellerFocused;
            if (!rt || !rt.length || !(0, bt.C)(Nt) || !(0, bt.C)(gt) || !(0, bt.C)(Lt) || !(0, bt.C)(Yt) || Lt <= 0 || Yt <= 0) return null;
            var Kt = (0, Wt.d)("recharts-brush", Bt),
              Xt = 1 === kt.Children.count(St),
              Qt = function(tt, rt) {
                if (!tt) return null;
                var Bt = tt.replace(/(\w)/, (function(tt) {
                    return tt.toUpperCase()
                  })),
                  kt = st.reduce((function(tt, kt) {
                    return Ft(Ft({}, tt), {}, pt({}, kt + Bt, rt))
                  }), {});
                return kt[tt] = rt, kt
              }("userSelect", "none");
            return kt.createElement(Zt.d, {
              className: Kt,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: Qt
            }, this.renderBackground(), Xt && this.renderPanorama(), this.renderSlide(xt, nt), this.renderTravellerLayer(xt, "startX"), this.renderTravellerLayer(nt, "endX"), (Ut || Mt || it || ft || Dt) && this.renderText())
          }
        }], Nt = [{
          key: "renderDefaultTraveller",
          value: function(tt) {
            var rt = tt.x,
              Bt = tt.y,
              St = tt.width,
              Nt = tt.height,
              gt = tt.stroke,
              Lt = Math.floor(Bt + Nt / 2) - 1;
            return kt.createElement(kt.Fragment, null, kt.createElement("rect", {
              x: rt,
              y: Bt,
              width: St,
              height: Nt,
              fill: gt,
              stroke: "none"
            }), kt.createElement("line", {
              x1: rt + 1,
              y1: Lt,
              x2: rt + St - 1,
              y2: Lt,
              fill: "none",
              stroke: "#fff"
            }), kt.createElement("line", {
              x1: rt + 1,
              y1: Lt + 2,
              x2: rt + St - 1,
              y2: Lt + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(tt, Bt) {
            return kt.isValidElement(tt) ? kt.cloneElement(tt, Bt) : Lt()(tt) ? tt(Bt) : rt.renderDefaultTraveller(Bt)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(tt, rt) {
            var Bt = tt.data,
              kt = tt.width,
              St = tt.x,
              Nt = tt.travellerWidth,
              gt = tt.updateId,
              Lt = tt.startIndex,
              Yt = tt.endIndex;
            if (Bt !== rt.prevData || gt !== rt.prevUpdateId) return ut({
              prevData: Bt,
              prevTravellerWidth: Nt,
              prevUpdateId: gt,
              prevX: St,
              prevWidth: kt
            }, Bt && Bt.length ? function(tt) {
              var rt = tt.data,
                Bt = tt.startIndex,
                kt = tt.endIndex,
                St = tt.x,
                Nt = tt.width,
                gt = tt.travellerWidth;
              if (!rt || !rt.length) return {};
              var Lt = rt.length,
                Yt = (0, jt.f)().domain(Dt()(0, Lt)).range([St, St + Nt - gt]),
                dt = Yt.domain().map((function(tt) {
                  return Yt(tt)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: Yt(Bt),
                endX: Yt(kt),
                scale: Yt,
                scaleValues: dt
              }
            }({
              data: Bt,
              width: kt,
              x: St,
              travellerWidth: Nt,
              startIndex: Lt,
              endIndex: Yt
            }) : {
              scale: null,
              scaleValues: null
            });
            if (rt.scale && (kt !== rt.prevWidth || St !== rt.prevX || Nt !== rt.prevTravellerWidth)) {
              rt.scale.range([St, St + kt - Nt]);
              var dt = rt.scale.domain().map((function(tt) {
                return rt.scale(tt)
              }));
              return {
                prevData: Bt,
                prevTravellerWidth: Nt,
                prevUpdateId: gt,
                prevX: St,
                prevWidth: kt,
                startX: rt.scale(tt.startIndex),
                endX: rt.scale(tt.endIndex),
                scaleValues: dt
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(tt, rt) {
            for (var Bt = 0, kt = tt.length - 1; kt - Bt > 1;) {
              var St = Math.floor((Bt + kt) / 2);
              tt[St] > rt ? kt = St : Bt = St
            }
            return rt >= tt[kt] ? kt : Bt
          }
        }], St && Jt(Bt.prototype, St), Nt && Jt(Bt, Nt), Object.defineProperty(Bt, "prototype", {
          writable: !1
        }), Bt;
        var Bt, St, Nt
      }(kt.PureComponent);
    ot(vt, "displayName", "Brush"), ot(vt, "defaultProps", {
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
    var It = Bt(9445),
      Gt = Bt(9513),
      Rt = Bt(9526),
      Et = Bt(9537),
      tr = Bt(9542),
      rr = Bt(8733);

    function Br() {
      return Br = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, Br.apply(this, arguments)
    }

    function kr(tt) {
      return kr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, kr(tt)
    }

    function Sr(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function Nr(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? Sr(Object(Bt), !0).forEach((function(rt) {
          xr(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Sr(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function gr(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, nr(kt.key), kt)
      }
    }

    function Lr(tt, rt, Bt) {
      return rt = Dr(rt),
        function(tt, rt) {
          if (rt && ("object" === kr(rt) || "function" === typeof rt)) return rt;
          if (void 0 !== rt) throw new TypeError("Derived constructors may only return object or undefined");
          return function(tt) {
            if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return tt
          }(tt)
        }(tt, Yr() ? Reflect.construct(rt, Bt || [], Dr(tt).constructor) : rt.apply(tt, Bt))
    }

    function Yr() {
      try {
        var tt = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (tt) {}
      return (Yr = function() {
        return !!tt
      })()
    }

    function Dr(tt) {
      return Dr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, Dr(tt)
    }

    function dr(tt, rt) {
      return dr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(tt, rt) {
        return tt.__proto__ = rt, tt
      }, dr(tt, rt)
    }

    function xr(tt, rt, Bt) {
      return (rt = nr(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function nr(tt) {
      var rt = function(tt, rt) {
        if ("object" != kr(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != kr(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == kr(rt) ? rt : rt + ""
    }
    var Ur = function(tt) {
      function rt() {
        return function(tt, rt) {
          if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
        }(this, rt), Lr(this, rt, arguments)
      }
      return function(tt, rt) {
        if ("function" !== typeof rt && null !== rt) throw new TypeError("Super expression must either be null or a function");
        tt.prototype = Object.create(rt && rt.prototype, {
          constructor: {
            value: tt,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(tt, "prototype", {
          writable: !1
        }), rt && dr(tt, rt)
      }(rt, tt), Bt = rt, (St = [{
        key: "render",
        value: function() {
          var tt = this.props,
            Bt = tt.x,
            St = tt.y,
            Nt = tt.r,
            gt = tt.alwaysShow,
            Lt = tt.clipPathId,
            Yt = (0, bt.B)(Bt),
            Dt = (0, bt.B)(St);
          if ((0, rr.e)(void 0 === gt, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !Yt || !Dt) return null;
          var dt = function(tt) {
            var rt = tt.x,
              Bt = tt.y,
              kt = tt.xAxis,
              St = tt.yAxis,
              Nt = (0, tr.b)({
                x: kt.scale,
                y: St.scale
              }),
              gt = Nt.apply({
                x: rt,
                y: Bt
              }, {
                bandAware: !0
              });
            return (0, Et.e)(tt, "discard") && !Nt.isInRange(gt) ? null : gt
          }(this.props);
          if (!dt) return null;
          var xt = dt.x,
            nt = dt.y,
            Ut = this.props,
            Mt = Ut.shape,
            it = Ut.className,
            ft = Nr(Nr({
              clipPath: (0, Et.e)(this.props, "hidden") ? "url(#".concat(Lt, ")") : void 0
            }, (0, Ot.e)(this.props, !0)), {}, {
              cx: xt,
              cy: nt
            });
          return kt.createElement(Zt.d, {
            className: (0, Wt.d)("recharts-reference-dot", it)
          }, rt.renderDot(Mt, ft), Rt.d.renderCallByParent(this.props, {
            x: xt - Nt,
            y: nt - Nt,
            width: 2 * Nt,
            height: 2 * Nt
          }))
        }
      }]) && gr(Bt.prototype, St), Nt && gr(Bt, Nt), Object.defineProperty(Bt, "prototype", {
        writable: !1
      }), Bt;
      var Bt, St, Nt
    }(kt.Component);
    xr(Ur, "displayName", "ReferenceDot"), xr(Ur, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), xr(Ur, "renderDot", (function(tt, rt) {
      return kt.isValidElement(tt) ? kt.cloneElement(tt, rt) : Lt()(tt) ? tt(rt) : kt.createElement(wt.d, Br({}, rt, {
        cx: rt.cx,
        cy: rt.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var Mr = Bt(9629);

    function ir() {
      return ir = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, ir.apply(this, arguments)
    }

    function Wr(tt) {
      return Wr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Wr(tt)
    }

    function fr(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function Kr(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? fr(Object(Bt), !0).forEach((function(rt) {
          Or(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : fr(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function Zr(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, jr(kt.key), kt)
      }
    }

    function Xr(tt, rt, Bt) {
      return rt = wr(rt),
        function(tt, rt) {
          if (rt && ("object" === Wr(rt) || "function" === typeof rt)) return rt;
          if (void 0 !== rt) throw new TypeError("Derived constructors may only return object or undefined");
          return function(tt) {
            if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return tt
          }(tt)
        }(tt, Qr() ? Reflect.construct(rt, Bt || [], wr(tt).constructor) : rt.apply(tt, Bt))
    }

    function Qr() {
      try {
        var tt = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (tt) {}
      return (Qr = function() {
        return !!tt
      })()
    }

    function wr(tt) {
      return wr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, wr(tt)
    }

    function hr(tt, rt) {
      return hr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(tt, rt) {
        return tt.__proto__ = rt, tt
      }, hr(tt, rt)
    }

    function Or(tt, rt, Bt) {
      return (rt = jr(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function jr(tt) {
      var rt = function(tt, rt) {
        if ("object" != Wr(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != Wr(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == Wr(rt) ? rt : rt + ""
    }
    var Pr = function(tt) {
      function rt() {
        return function(tt, rt) {
          if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
        }(this, rt), Xr(this, rt, arguments)
      }
      return function(tt, rt) {
        if ("function" !== typeof rt && null !== rt) throw new TypeError("Super expression must either be null or a function");
        tt.prototype = Object.create(rt && rt.prototype, {
          constructor: {
            value: tt,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(tt, "prototype", {
          writable: !1
        }), rt && hr(tt, rt)
      }(rt, tt), Bt = rt, (St = [{
        key: "render",
        value: function() {
          var tt = this.props,
            Bt = tt.x1,
            St = tt.x2,
            Nt = tt.y1,
            gt = tt.y2,
            Lt = tt.className,
            Yt = tt.alwaysShow,
            Dt = tt.clipPathId;
          (0, rr.e)(void 0 === Yt, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var dt = (0, bt.B)(Bt),
            xt = (0, bt.B)(St),
            nt = (0, bt.B)(Nt),
            Ut = (0, bt.B)(gt),
            Mt = this.props.shape;
          if (!dt && !xt && !nt && !Ut && !Mt) return null;
          var it = function(tt, rt, Bt, kt, St) {
            var Nt = St.x1,
              gt = St.x2,
              Lt = St.y1,
              Yt = St.y2,
              Dt = St.xAxis,
              dt = St.yAxis;
            if (!Dt || !dt) return null;
            var xt = (0, tr.b)({
                x: Dt.scale,
                y: dt.scale
              }),
              nt = {
                x: tt ? xt.x.apply(Nt, {
                  position: "start"
                }) : xt.x.rangeMin,
                y: Bt ? xt.y.apply(Lt, {
                  position: "start"
                }) : xt.y.rangeMin
              },
              Ut = {
                x: rt ? xt.x.apply(gt, {
                  position: "end"
                }) : xt.x.rangeMax,
                y: kt ? xt.y.apply(Yt, {
                  position: "end"
                }) : xt.y.rangeMax
              };
            return !(0, Et.e)(St, "discard") || xt.isInRange(nt) && xt.isInRange(Ut) ? (0, tr.o)(nt, Ut) : null
          }(dt, xt, nt, Ut, this.props);
          if (!it && !Mt) return null;
          var ft = (0, Et.e)(this.props, "hidden") ? "url(#".concat(Dt, ")") : void 0;
          return kt.createElement(Zt.d, {
            className: (0, Wt.d)("recharts-reference-area", Lt)
          }, rt.renderRect(Mt, Kr(Kr({
            clipPath: ft
          }, (0, Ot.e)(this.props, !0)), it)), Rt.d.renderCallByParent(this.props, it))
        }
      }]) && Zr(Bt.prototype, St), Nt && Zr(Bt, Nt), Object.defineProperty(Bt, "prototype", {
        writable: !1
      }), Bt;
      var Bt, St, Nt
    }(kt.Component);

    function cr(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return br(tt)
      }(tt) || function(tt) {
        if ("undefined" !== typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || function(tt, rt) {
        if (!tt) return;
        if ("string" === typeof tt) return br(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        "Object" === Bt && tt.constructor && (Bt = tt.constructor.name);
        if ("Map" === Bt || "Set" === Bt) return Array.from(tt);
        if ("Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt)) return br(tt, rt)
      }(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function br(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }
    Or(Pr, "displayName", "ReferenceArea"), Or(Pr, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), Or(Pr, "renderRect", (function(tt, rt) {
      return kt.isValidElement(tt) ? kt.cloneElement(tt, rt) : Lt()(tt) ? tt(rt) : kt.createElement(ht.b, ir({}, rt, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var mr = function(tt, rt, Bt, kt, St) {
        var Nt = (0, Ot.h)(tt, Mr.b),
          gt = (0, Ot.h)(tt, Ur),
          Lt = [].concat(cr(Nt), cr(gt)),
          Yt = (0, Ot.h)(tt, Pr),
          Dt = "".concat(kt, "Id"),
          dt = kt[0],
          xt = rt;
        if (Lt.length && (xt = Lt.reduce((function(tt, rt) {
            if (rt.props[Dt] === Bt && (0, Et.e)(rt.props, "extendDomain") && (0, bt.C)(rt.props[dt])) {
              var kt = rt.props[dt];
              return [Math.min(tt[0], kt), Math.max(tt[1], kt)]
            }
            return tt
          }), xt)), Yt.length) {
          var nt = "".concat(dt, "1"),
            Ut = "".concat(dt, "2");
          xt = Yt.reduce((function(tt, rt) {
            if (rt.props[Dt] === Bt && (0, Et.e)(rt.props, "extendDomain") && (0, bt.C)(rt.props[nt]) && (0, bt.C)(rt.props[Ut])) {
              var kt = rt.props[nt],
                St = rt.props[Ut];
              return [Math.min(tt[0], kt, St), Math.max(tt[1], kt, St)]
            }
            return tt
          }), xt)
        }
        return St && St.length && (xt = St.reduce((function(tt, rt) {
          return (0, bt.C)(rt) ? [Math.min(tt[0], rt), Math.max(tt[1], rt)] : tt
        }), xt)), xt
      },
      yr = Bt(9528),
      Fr = Bt(8754),
      pr = Bt(23),
      ar = new(Bt.n(pr)()),
      sr = "recharts.syncMouseEvents",
      Cr = Bt(8759);

    function Vr(tt) {
      return Vr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Vr(tt)
    }

    function Tr(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, Jr(kt.key), kt)
      }
    }

    function ur(tt, rt, Bt) {
      return (rt = Jr(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function Jr(tt) {
      var rt = function(tt, rt) {
        if ("object" != Vr(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != Vr(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == Vr(rt) ? rt : rt + ""
    }
    var Ar = function() {
      return tt = function tt() {
        ! function(tt, rt) {
          if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
        }(this, tt), ur(this, "activeIndex", 0), ur(this, "coordinateList", []), ur(this, "layout", "horizontal")
      }, (rt = [{
        key: "setDetails",
        value: function(tt) {
          var rt, Bt = tt.coordinateList,
            kt = void 0 === Bt ? null : Bt,
            St = tt.container,
            Nt = void 0 === St ? null : St,
            gt = tt.layout,
            Lt = void 0 === gt ? null : gt,
            Yt = tt.offset,
            Dt = void 0 === Yt ? null : Yt,
            dt = tt.mouseHandlerCallback,
            xt = void 0 === dt ? null : dt;
          this.coordinateList = null !== (rt = null !== kt && void 0 !== kt ? kt : this.coordinateList) && void 0 !== rt ? rt : [], this.container = null !== Nt && void 0 !== Nt ? Nt : this.container, this.layout = null !== Lt && void 0 !== Lt ? Lt : this.layout, this.offset = null !== Dt && void 0 !== Dt ? Dt : this.offset, this.mouseHandlerCallback = null !== xt && void 0 !== xt ? xt : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(tt) {
          if (0 !== this.coordinateList.length) switch (tt.key) {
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
        value: function(tt) {
          this.activeIndex = tt
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var tt, rt;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var Bt = this.container.getBoundingClientRect(),
              kt = Bt.x,
              St = Bt.y,
              Nt = Bt.height,
              gt = this.coordinateList[this.activeIndex].coordinate,
              Lt = (null === (tt = window) || void 0 === tt ? void 0 : tt.scrollX) || 0,
              Yt = (null === (rt = window) || void 0 === rt ? void 0 : rt.scrollY) || 0,
              Dt = kt + gt + Lt,
              dt = St + this.offset.top + Nt / 2 + Yt;
            this.mouseHandlerCallback({
              pageX: Dt,
              pageY: dt
            })
          }
        }
      }]) && Tr(tt.prototype, rt), Bt && Tr(tt, Bt), Object.defineProperty(tt, "prototype", {
        writable: !1
      }), tt;
      var tt, rt, Bt
    }();
    var qr = Bt(9598),
      zr = Bt(9679);

    function lr(tt) {
      return lr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, lr(tt)
    }
    var or = ["x", "y", "top", "left", "width", "height", "className"];

    function er() {
      return er = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, er.apply(this, arguments)
    }

    function Hr(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function vr(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != lr(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != lr(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == lr(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function Ir(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, kt)) {
            if (rt.indexOf(kt) >= 0) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }
    var Gr = function(tt, rt, Bt, kt, St, Nt) {
        return "M".concat(tt, ",").concat(St, "v").concat(kt, "M").concat(Nt, ",").concat(rt, "h").concat(Bt)
      },
      Rr = function(tt) {
        var rt = tt.x,
          Bt = void 0 === rt ? 0 : rt,
          St = tt.y,
          Nt = void 0 === St ? 0 : St,
          gt = tt.top,
          Lt = void 0 === gt ? 0 : gt,
          Yt = tt.left,
          Dt = void 0 === Yt ? 0 : Yt,
          dt = tt.width,
          xt = void 0 === dt ? 0 : dt,
          nt = tt.height,
          Ut = void 0 === nt ? 0 : nt,
          Mt = tt.className,
          it = function(tt) {
            for (var rt = 1; rt < arguments.length; rt++) {
              var Bt = null != arguments[rt] ? arguments[rt] : {};
              rt % 2 ? Hr(Object(Bt), !0).forEach((function(rt) {
                vr(tt, rt, Bt[rt])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Hr(Object(Bt)).forEach((function(rt) {
                Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
              }))
            }
            return tt
          }({
            x: Bt,
            y: Nt,
            top: Lt,
            left: Dt,
            width: xt,
            height: Ut
          }, Ir(tt, or));
        return (0, bt.C)(Bt) && (0, bt.C)(Nt) && (0, bt.C)(xt) && (0, bt.C)(Ut) && (0, bt.C)(Lt) && (0, bt.C)(Dt) ? kt.createElement("path", er({}, (0, Ot.e)(it, !0), {
          className: (0, Wt.d)("recharts-cross", Mt),
          d: Gr(Bt, Nt, xt, Ut, Lt, Dt)
        })) : null
      };

    function Er(tt) {
      var rt = tt.cx,
        Bt = tt.cy,
        kt = tt.radius,
        St = tt.startAngle,
        Nt = tt.endAngle;
      return {
        points: [(0, yr.g)(rt, Bt, kt, St), (0, yr.g)(rt, Bt, kt, Nt)],
        cx: rt,
        cy: Bt,
        radius: kt,
        startAngle: St,
        endAngle: Nt
      }
    }
    var tB = Bt(9621);

    function rB(tt, rt, Bt) {
      var kt, St, Nt, gt;
      if ("horizontal" === tt) Nt = kt = rt.x, St = Bt.top, gt = Bt.top + Bt.height;
      else if ("vertical" === tt) gt = St = rt.y, kt = Bt.left, Nt = Bt.left + Bt.width;
      else if (null != rt.cx && null != rt.cy) {
        if ("centric" !== tt) return Er(rt);
        var Lt = rt.cx,
          Yt = rt.cy,
          Dt = rt.innerRadius,
          dt = rt.outerRadius,
          xt = rt.angle,
          nt = (0, yr.g)(Lt, Yt, Dt, xt),
          Ut = (0, yr.g)(Lt, Yt, dt, xt);
        kt = nt.x, St = nt.y, Nt = Ut.x, gt = Ut.y
      }
      return [{
        x: kt,
        y: St
      }, {
        x: Nt,
        y: gt
      }]
    }

    function BB(tt) {
      return BB = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, BB(tt)
    }

    function kB(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function SB(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? kB(Object(Bt), !0).forEach((function(rt) {
          NB(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : kB(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function NB(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != BB(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != BB(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == BB(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function gB(tt) {
      var rt, Bt, St, Nt = tt.element,
        gt = tt.tooltipEventType,
        Lt = tt.isActive,
        Yt = tt.activeCoordinate,
        Dt = tt.activePayload,
        dt = tt.offset,
        xt = tt.activeTooltipIndex,
        nt = tt.tooltipAxisBandSize,
        Ut = tt.layout,
        Mt = tt.chartName,
        it = null !== (rt = Nt.props.cursor) && void 0 !== rt ? rt : null === (Bt = Nt.type.defaultProps) || void 0 === Bt ? void 0 : Bt.cursor;
      if (!Nt || !it || !Lt || !Yt || "ScatterChart" !== Mt && "axis" !== gt) return null;
      var ft = zr.e;
      if ("ScatterChart" === Mt) St = Yt, ft = Rr;
      else if ("BarChart" === Mt) St = function(tt, rt, Bt, kt) {
        var St = kt / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === tt ? rt.x - St : Bt.left + .5,
          y: "horizontal" === tt ? Bt.top + .5 : rt.y - St,
          width: "horizontal" === tt ? kt : Bt.width - 1,
          height: "horizontal" === tt ? Bt.height - 1 : kt
        }
      }(Ut, Yt, dt, nt), ft = ht.b;
      else if ("radial" === Ut) {
        var Kt = Er(Yt),
          Zt = Kt.cx,
          Xt = Kt.cy,
          Qt = Kt.radius;
        St = {
          cx: Zt,
          cy: Xt,
          startAngle: Kt.startAngle,
          endAngle: Kt.endAngle,
          innerRadius: Qt,
          outerRadius: Qt
        }, ft = tB.d
      } else St = {
        points: rB(Ut, Yt, dt)
      }, ft = zr.e;
      var wt = SB(SB(SB(SB({
        stroke: "#ccc",
        pointerEvents: "none"
      }, dt), St), (0, Ot.e)(it, !1)), {}, {
        payload: Dt,
        payloadIndex: xt,
        className: (0, Wt.d)("recharts-tooltip-cursor", it.className)
      });
      return (0, kt.isValidElement)(it) ? (0, kt.cloneElement)(it, wt) : (0, kt.createElement)(ft, wt)
    }
    var LB = Bt(9646),
      YB = ["item"],
      DB = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function dB(tt) {
      return dB = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, dB(tt)
    }

    function xB() {
      return xB = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, xB.apply(this, arguments)
    }

    function nB(tt, rt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, rt) {
        var Bt = null == tt ? null : "undefined" != typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null != Bt) {
          var kt, St, Nt, gt, Lt = [],
            Yt = !0,
            Dt = !1;
          try {
            if (Nt = (Bt = Bt.call(tt)).next, 0 === rt) {
              if (Object(Bt) !== Bt) return;
              Yt = !1
            } else
              for (; !(Yt = (kt = Nt.call(Bt)).done) && (Lt.push(kt.value), Lt.length !== rt); Yt = !0);
          } catch (tt) {
            Dt = !0, St = tt
          } finally {
            try {
              if (!Yt && null != Bt.return && (gt = Bt.return(), Object(gt) !== gt)) return
            } finally {
              if (Dt) throw St
            }
          }
          return Lt
        }
      }(tt, rt) || XB(tt, rt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function UB(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, kt)) {
            if (rt.indexOf(kt) >= 0) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }

    function MB(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, jB(kt.key), kt)
      }
    }

    function iB(tt, rt, Bt) {
      return rt = fB(rt),
        function(tt, rt) {
          if (rt && ("object" === dB(rt) || "function" === typeof rt)) return rt;
          if (void 0 !== rt) throw new TypeError("Derived constructors may only return object or undefined");
          return function(tt) {
            if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return tt
          }(tt)
        }(tt, WB() ? Reflect.construct(rt, Bt || [], fB(tt).constructor) : rt.apply(tt, Bt))
    }

    function WB() {
      try {
        var tt = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (tt) {}
      return (WB = function() {
        return !!tt
      })()
    }

    function fB(tt) {
      return fB = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, fB(tt)
    }

    function KB(tt, rt) {
      return KB = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(tt, rt) {
        return tt.__proto__ = rt, tt
      }, KB(tt, rt)
    }

    function ZB(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return QB(tt)
      }(tt) || function(tt) {
        if ("undefined" !== typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || XB(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function XB(tt, rt) {
      if (tt) {
        if ("string" === typeof tt) return QB(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        return "Object" === Bt && tt.constructor && (Bt = tt.constructor.name), "Map" === Bt || "Set" === Bt ? Array.from(tt) : "Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt) ? QB(tt, rt) : void 0
      }
    }

    function QB(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }

    function wB(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function hB(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? wB(Object(Bt), !0).forEach((function(rt) {
          OB(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : wB(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function OB(tt, rt, Bt) {
      return (rt = jB(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function jB(tt) {
      var rt = function(tt, rt) {
        if ("object" != dB(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != dB(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == dB(rt) ? rt : rt + ""
    }
    var PB = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      cB = {
        width: "100%",
        height: "100%"
      },
      bB = {
        x: 0,
        y: 0
      };

    function mB(tt) {
      return tt
    }
    var yB = function(tt, rt) {
      var Bt = rt.graphicalItems,
        kt = rt.dataStartIndex,
        St = rt.dataEndIndex,
        Nt = (null !== Bt && void 0 !== Bt ? Bt : []).reduce((function(tt, rt) {
          var Bt = rt.props.data;
          return Bt && Bt.length ? [].concat(ZB(tt), ZB(Bt)) : tt
        }), []);
      return Nt.length > 0 ? Nt : tt && tt.length && (0, bt.C)(kt) && (0, bt.C)(St) ? tt.slice(kt, St + 1) : []
    };

    function FB(tt) {
      return "number" === tt ? [0, "auto"] : void 0
    }
    var pB = function(tt, rt, Bt, kt) {
        var St = tt.graphicalItems,
          Nt = tt.tooltipAxis,
          gt = yB(rt, tt);
        return Bt < 0 || !St || !St.length || Bt >= gt.length ? null : St.reduce((function(St, Lt) {
          var Yt, Dt, dt = null !== (Yt = Lt.props.data) && void 0 !== Yt ? Yt : rt;
          if (dt && tt.dataStartIndex + tt.dataEndIndex !== 0 && tt.dataEndIndex - tt.dataStartIndex >= Bt && (dt = dt.slice(tt.dataStartIndex, tt.dataEndIndex + 1)), Nt.dataKey && !Nt.allowDuplicatedCategory) {
            var xt = void 0 === dt ? gt : dt;
            Dt = (0, bt.h)(xt, Nt.dataKey, kt)
          } else Dt = dt && dt[Bt] || gt[Bt];
          return Dt ? [].concat(ZB(St), [(0, ct.Y)(Lt, Dt)]) : St
        }), [])
      },
      aB = function(tt, rt, Bt, kt) {
        var St = kt || {
            x: tt.chartX,
            y: tt.chartY
          },
          Nt = function(tt, rt) {
            return "horizontal" === rt ? tt.x : "vertical" === rt ? tt.y : "centric" === rt ? tt.angle : tt.radius
          }(St, Bt),
          gt = tt.orderedTooltipTicks,
          Lt = tt.tooltipAxis,
          Yt = tt.tooltipTicks,
          Dt = (0, ct.g)(Nt, gt, Yt, Lt);
        if (Dt >= 0 && Yt) {
          var dt = Yt[Dt] && Yt[Dt].value,
            xt = pB(tt, rt, Dt, dt),
            nt = function(tt, rt, Bt, kt) {
              var St = rt.find((function(tt) {
                return tt && tt.index === Bt
              }));
              if (St) {
                if ("horizontal" === tt) return {
                  x: St.coordinate,
                  y: kt.y
                };
                if ("vertical" === tt) return {
                  x: kt.x,
                  y: St.coordinate
                };
                if ("centric" === tt) {
                  var Nt = St.coordinate,
                    gt = kt.radius;
                  return hB(hB(hB({}, kt), (0, yr.g)(kt.cx, kt.cy, gt, Nt)), {}, {
                    angle: Nt,
                    radius: gt
                  })
                }
                var Lt = St.coordinate,
                  Yt = kt.angle;
                return hB(hB(hB({}, kt), (0, yr.g)(kt.cx, kt.cy, Lt, Yt)), {}, {
                  angle: Yt,
                  radius: Lt
                })
              }
              return bB
            }(Bt, gt, Dt, St);
          return {
            activeTooltipIndex: Dt,
            activeLabel: dt,
            activePayload: xt,
            activeCoordinate: nt
          }
        }
        return null
      },
      sB = function(tt, rt) {
        var Bt = rt.axes,
          kt = rt.graphicalItems,
          St = rt.axisType,
          gt = rt.axisIdKey,
          Lt = rt.stackGroups,
          Yt = rt.dataStartIndex,
          dt = rt.dataEndIndex,
          xt = tt.layout,
          nt = tt.children,
          Ut = tt.stackOffset,
          Mt = (0, ct.$)(xt, St);
        return Bt.reduce((function(rt, Bt) {
          var it, Wt = void 0 !== Bt.type.defaultProps ? hB(hB({}, Bt.type.defaultProps), Bt.props) : Bt.props,
            ft = Wt.type,
            Kt = Wt.dataKey,
            Zt = Wt.allowDataOverflow,
            Xt = Wt.allowDuplicatedCategory,
            Qt = Wt.scale,
            wt = Wt.ticks,
            ht = Wt.includeHidden,
            Ot = Wt[gt];
          if (rt[Ot]) return rt;
          var jt, Pt, mt, yt = yB(tt.data, {
              graphicalItems: kt.filter((function(tt) {
                var rt;
                return (gt in tt.props ? tt.props[gt] : null === (rt = tt.type.defaultProps) || void 0 === rt ? void 0 : rt[gt]) === Ot
              })),
              dataStartIndex: Yt,
              dataEndIndex: dt
            }),
            Ft = yt.length;
          (function(tt, rt, Bt) {
            if ("number" === Bt && !0 === rt && Array.isArray(tt)) {
              var kt = null === tt || void 0 === tt ? void 0 : tt[0],
                St = null === tt || void 0 === tt ? void 0 : tt[1];
              if (kt && St && (0, bt.C)(kt) && (0, bt.C)(St)) return !0
            }
            return !1
          })(Wt.domain, Zt, ft) && (jt = (0, ct.kb)(Wt.domain, null, Zt), !Mt || "number" !== ft && "auto" === Qt || (mt = (0, ct.G)(yt, Kt, "category")));
          var pt = FB(ft);
          if (!jt || 0 === jt.length) {
            var st, Ct = null !== (st = Wt.domain) && void 0 !== st ? st : pt;
            if (Kt) {
              if (jt = (0, ct.G)(yt, Kt, ft), "category" === ft && Mt) {
                var Vt = (0, bt.q)(jt);
                Xt && Vt ? (Pt = jt, jt = Dt()(0, Ft)) : Xt || (jt = (0, ct.db)(Ct, jt, Bt).reduce((function(tt, rt) {
                  return tt.indexOf(rt) >= 0 ? tt : [].concat(ZB(tt), [rt])
                }), []))
              } else if ("category" === ft) jt = Xt ? jt.filter((function(tt) {
                return "" !== tt && !Nt()(tt)
              })) : (0, ct.db)(Ct, jt, Bt).reduce((function(tt, rt) {
                return tt.indexOf(rt) >= 0 || "" === rt || Nt()(rt) ? tt : [].concat(ZB(tt), [rt])
              }), []);
              else if ("number" === ft) {
                var Tt = (0, ct.fb)(yt, kt.filter((function(tt) {
                  var rt, Bt, kt = gt in tt.props ? tt.props[gt] : null === (rt = tt.type.defaultProps) || void 0 === rt ? void 0 : rt[gt],
                    St = "hide" in tt.props ? tt.props.hide : null === (Bt = tt.type.defaultProps) || void 0 === Bt ? void 0 : Bt.hide;
                  return kt === Ot && (ht || !St)
                })), Kt, St, xt);
                Tt && (jt = Tt)
              }!Mt || "number" !== ft && "auto" === Qt || (mt = (0, ct.G)(yt, Kt, "category"))
            } else jt = Mt ? Dt()(0, Ft) : Lt && Lt[Ot] && Lt[Ot].hasStack && "number" === ft ? "expand" === Ut ? [0, 1] : (0, ct.L)(Lt[Ot].stackGroups, Yt, dt) : (0, ct.I)(yt, kt.filter((function(tt) {
              var rt = gt in tt.props ? tt.props[gt] : tt.type.defaultProps[gt],
                Bt = "hide" in tt.props ? tt.props.hide : tt.type.defaultProps.hide;
              return rt === Ot && (ht || !Bt)
            })), ft, xt, !0);
            if ("number" === ft) jt = mr(nt, jt, Ot, St, wt), Ct && (jt = (0, ct.kb)(Ct, jt, Zt));
            else if ("category" === ft && Ct) {
              var ut = Ct;
              jt.every((function(tt) {
                return ut.indexOf(tt) >= 0
              })) && (jt = ut)
            }
          }
          return hB(hB({}, rt), {}, OB({}, Ot, hB(hB({}, Wt), {}, {
            axisType: St,
            domain: jt,
            categoricalDomain: mt,
            duplicateDomain: Pt,
            originalDomain: null !== (it = Wt.domain) && void 0 !== it ? it : pt,
            isCategorical: Mt,
            layout: xt
          })))
        }), {})
      },
      CB = function(tt, rt) {
        var Bt = rt.axisType,
          kt = void 0 === Bt ? "xAxis" : Bt,
          St = rt.AxisComp,
          Nt = rt.graphicalItems,
          gt = rt.stackGroups,
          Lt = rt.dataStartIndex,
          Yt = rt.dataEndIndex,
          dt = tt.children,
          nt = "".concat(kt, "Id"),
          Ut = (0, Ot.h)(dt, St),
          Mt = {};
        return Ut && Ut.length ? Mt = sB(tt, {
          axes: Ut,
          graphicalItems: Nt,
          axisType: kt,
          axisIdKey: nt,
          stackGroups: gt,
          dataStartIndex: Lt,
          dataEndIndex: Yt
        }) : Nt && Nt.length && (Mt = function(tt, rt) {
          var Bt = rt.graphicalItems,
            kt = rt.Axis,
            St = rt.axisType,
            Nt = rt.axisIdKey,
            gt = rt.stackGroups,
            Lt = rt.dataStartIndex,
            Yt = rt.dataEndIndex,
            dt = tt.layout,
            nt = tt.children,
            Ut = yB(tt.data, {
              graphicalItems: Bt,
              dataStartIndex: Lt,
              dataEndIndex: Yt
            }),
            Mt = Ut.length,
            it = (0, ct.$)(dt, St),
            Wt = -1;
          return Bt.reduce((function(tt, rt) {
            var ft, Kt = (void 0 !== rt.type.defaultProps ? hB(hB({}, rt.type.defaultProps), rt.props) : rt.props)[Nt],
              Zt = FB("number");
            return tt[Kt] ? tt : (Wt++, it ? ft = Dt()(0, Mt) : gt && gt[Kt] && gt[Kt].hasStack ? (ft = (0, ct.L)(gt[Kt].stackGroups, Lt, Yt), ft = mr(nt, ft, Kt, St)) : (ft = (0, ct.kb)(Zt, (0, ct.I)(Ut, Bt.filter((function(tt) {
              var rt, Bt, kt = Nt in tt.props ? tt.props[Nt] : null === (rt = tt.type.defaultProps) || void 0 === rt ? void 0 : rt[Nt],
                St = "hide" in tt.props ? tt.props.hide : null === (Bt = tt.type.defaultProps) || void 0 === Bt ? void 0 : Bt.hide;
              return kt === Kt && !St
            })), "number", dt), kt.defaultProps.allowDataOverflow), ft = mr(nt, ft, Kt, St)), hB(hB({}, tt), {}, OB({}, Kt, hB(hB({
              axisType: St
            }, kt.defaultProps), {}, {
              hide: !0,
              orientation: xt()(PB, "".concat(St, ".").concat(Wt % 2), null),
              domain: ft,
              originalDomain: Zt,
              isCategorical: it,
              layout: dt
            }))))
          }), {})
        }(tt, {
          Axis: St,
          graphicalItems: Nt,
          axisType: kt,
          axisIdKey: nt,
          stackGroups: gt,
          dataStartIndex: Lt,
          dataEndIndex: Yt
        })), Mt
      },
      VB = function(tt) {
        var rt = tt.children,
          Bt = tt.defaultShowTooltip,
          kt = (0, Ot.i)(rt, vt),
          St = 0,
          Nt = 0;
        return tt.data && 0 !== tt.data.length && (Nt = tt.data.length - 1), kt && kt.props && (kt.props.startIndex >= 0 && (St = kt.props.startIndex), kt.props.endIndex >= 0 && (Nt = kt.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: St,
          dataEndIndex: Nt,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(Bt)
        }
      },
      TB = function(tt) {
        return "horizontal" === tt ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === tt ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === tt ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      uB = function(tt, rt) {
        return "xAxis" === rt ? tt[rt].width : "yAxis" === rt ? tt[rt].height : void 0
      },
      JB = function(tt) {
        var rt = tt.chartName,
          Bt = tt.GraphicalChild,
          St = tt.defaultTooltipEventType,
          gt = void 0 === St ? "axis" : St,
          Yt = tt.validateTooltipEventTypes,
          Dt = void 0 === Yt ? ["axis"] : Yt,
          dt = tt.axisComponents,
          nt = tt.legendContent,
          Mt = tt.formatAxisMap,
          jt = tt.defaultProps,
          Pt = function(tt, rt) {
            var Bt = rt.graphicalItems,
              kt = rt.stackGroups,
              St = rt.offset,
              gt = rt.updateId,
              Lt = rt.dataStartIndex,
              Yt = rt.dataEndIndex,
              Dt = tt.barSize,
              xt = tt.layout,
              nt = tt.barGap,
              Ut = tt.barCategoryGap,
              Mt = tt.maxBarSize,
              it = TB(xt),
              Wt = it.numericAxisName,
              Kt = it.cateAxisName,
              Zt = function(tt) {
                return !(!tt || !tt.length) && tt.some((function(tt) {
                  var rt = (0, Ot.l)(tt && tt.type);
                  return rt && rt.indexOf("Bar") >= 0
                }))
              }(Bt),
              Xt = [];
            return Bt.forEach((function(Bt, it) {
              var Qt = yB(tt.data, {
                  graphicalItems: [Bt],
                  dataStartIndex: Lt,
                  dataEndIndex: Yt
                }),
                wt = void 0 !== Bt.type.defaultProps ? hB(hB({}, Bt.type.defaultProps), Bt.props) : Bt.props,
                ht = wt.dataKey,
                jt = wt.maxBarSize,
                Pt = wt["".concat(Wt, "Id")],
                bt = wt["".concat(Kt, "Id")],
                mt = dt.reduce((function(tt, Bt) {
                  var kt = rt["".concat(Bt.axisType, "Map")],
                    St = wt["".concat(Bt.axisType, "Id")];
                  kt && kt[St] || "zAxis" === Bt.axisType || (0, ft.e)(!1);
                  var Nt = kt[St];
                  return hB(hB({}, tt), {}, OB(OB({}, Bt.axisType, Nt), "".concat(Bt.axisType, "Ticks"), (0, ct.U)(Nt)))
                }), {}),
                yt = mt[Kt],
                Ft = mt["".concat(Kt, "Ticks")],
                pt = kt && kt[Pt] && kt[Pt].hasStack && (0, ct.T)(Bt, kt[Pt].stackGroups),
                st = (0, Ot.l)(Bt.type).indexOf("Bar") >= 0,
                Ct = (0, ct.p)(yt, Ft),
                Vt = [],
                Tt = Zt && (0, ct.s)({
                  barSize: Dt,
                  stackGroups: kt,
                  totalSize: uB(mt, Kt)
                });
              if (st) {
                var ut, Jt, At = Nt()(jt) ? Mt : jt,
                  qt = null !== (ut = null !== (Jt = (0, ct.p)(yt, Ft, !0)) && void 0 !== Jt ? Jt : At) && void 0 !== ut ? ut : 0;
                Vt = (0, ct.r)({
                  barGap: nt,
                  barCategoryGap: Ut,
                  bandSize: qt !== Ct ? qt : Ct,
                  sizeList: Tt[bt],
                  maxBarSize: At
                }), qt !== Ct && (Vt = Vt.map((function(tt) {
                  return hB(hB({}, tt), {}, {
                    position: hB(hB({}, tt.position), {}, {
                      offset: tt.position.offset - qt / 2
                    })
                  })
                })))
              }
              var zt = Bt && Bt.type && Bt.type.getComposedData;
              zt && Xt.push({
                props: hB(hB({}, zt(hB(hB({}, mt), {}, {
                  displayedData: Qt,
                  props: tt,
                  dataKey: ht,
                  item: Bt,
                  bandSize: Ct,
                  barPosition: Vt,
                  offset: St,
                  stackedData: pt,
                  layout: xt,
                  dataStartIndex: Lt,
                  dataEndIndex: Yt
                }))), {}, OB(OB(OB({
                  key: Bt.key || "item-".concat(it)
                }, Wt, mt[Wt]), Kt, mt[Kt]), "animationId", gt)),
                childIndex: (0, Ot.x)(Bt, tt.children),
                item: Bt
              })
            })), Xt
          },
          mt = function(tt, kt) {
            var St = tt.props,
              Nt = tt.dataStartIndex,
              gt = tt.dataEndIndex,
              Lt = tt.updateId;
            if (!(0, Ot.B)({
                props: St
              })) return null;
            var Yt = St.children,
              Dt = St.layout,
              nt = St.stackOffset,
              it = St.data,
              Wt = St.reverseStackOrder,
              ft = TB(Dt),
              Kt = ft.numericAxisName,
              Zt = ft.cateAxisName,
              Xt = (0, Ot.h)(Yt, Bt),
              wt = (0, ct.S)(it, Xt, "".concat(Kt, "Id"), "".concat(Zt, "Id"), nt, Wt),
              ht = dt.reduce((function(tt, rt) {
                var Bt = "".concat(rt.axisType, "Map");
                return hB(hB({}, tt), {}, OB({}, Bt, CB(St, hB(hB({}, rt), {}, {
                  graphicalItems: Xt,
                  stackGroups: rt.axisType === Kt && wt,
                  dataStartIndex: Nt,
                  dataEndIndex: gt
                }))))
              }), {}),
              jt = function(tt, rt) {
                var Bt = tt.props,
                  kt = tt.graphicalItems,
                  St = tt.xAxisMap,
                  Nt = void 0 === St ? {} : St,
                  gt = tt.yAxisMap,
                  Lt = void 0 === gt ? {} : gt,
                  Yt = Bt.width,
                  Dt = Bt.height,
                  dt = Bt.children,
                  nt = Bt.margin || {},
                  Ut = (0, Ot.i)(dt, vt),
                  Mt = (0, Ot.i)(dt, Qt.d),
                  it = Object.keys(Lt).reduce((function(tt, rt) {
                    var Bt = Lt[rt],
                      kt = Bt.orientation;
                    return Bt.mirror || Bt.hide ? tt : hB(hB({}, tt), {}, OB({}, kt, tt[kt] + Bt.width))
                  }), {
                    left: nt.left || 0,
                    right: nt.right || 0
                  }),
                  Wt = Object.keys(Nt).reduce((function(tt, rt) {
                    var Bt = Nt[rt],
                      kt = Bt.orientation;
                    return Bt.mirror || Bt.hide ? tt : hB(hB({}, tt), {}, OB({}, kt, xt()(tt, "".concat(kt)) + Bt.height))
                  }), {
                    top: nt.top || 0,
                    bottom: nt.bottom || 0
                  }),
                  ft = hB(hB({}, Wt), it),
                  Kt = ft.bottom;
                Ut && (ft.bottom += Ut.props.height || vt.defaultProps.height), Mt && rt && (ft = (0, ct.d)(ft, kt, Bt, rt));
                var Zt = Yt - ft.left - ft.right,
                  Xt = Dt - ft.top - ft.bottom;
                return hB(hB({
                  brushBottom: Kt
                }, ft), {}, {
                  width: Math.max(Zt, 0),
                  height: Math.max(Xt, 0)
                })
              }(hB(hB({}, ht), {}, {
                props: St,
                graphicalItems: Xt
              }), null === kt || void 0 === kt ? void 0 : kt.legendBBox);
            Object.keys(ht).forEach((function(tt) {
              ht[tt] = Mt(St, ht[tt], jt, tt.replace("Map", ""), rt)
            }));
            var mt = function(tt) {
                var rt = (0, bt.i)(tt),
                  Bt = (0, ct.U)(rt, !1, !0);
                return {
                  tooltipTicks: Bt,
                  orderedTooltipTicks: Ut()(Bt, (function(tt) {
                    return tt.coordinate
                  })),
                  tooltipAxis: rt,
                  tooltipAxisBandSize: (0, ct.p)(rt, Bt)
                }
              }(ht["".concat(Zt, "Map")]),
              yt = Pt(St, hB(hB({}, ht), {}, {
                dataStartIndex: Nt,
                dataEndIndex: gt,
                updateId: Lt,
                graphicalItems: Xt,
                stackGroups: wt,
                offset: jt
              }));
            return hB(hB({
              formattedGraphicalItems: yt,
              graphicalItems: Xt,
              offset: jt,
              stackGroups: wt
            }, mt), ht)
          },
          yt = function(tt) {
            function Bt(tt) {
              var St, gt, Yt;
              return function(tt, rt) {
                if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
              }(this, Bt), OB(Yt = iB(this, Bt, [tt]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), OB(Yt, "accessibilityManager", new Ar), OB(Yt, "handleLegendBBoxUpdate", (function(tt) {
                if (tt) {
                  var rt = Yt.state,
                    Bt = rt.dataStartIndex,
                    kt = rt.dataEndIndex,
                    St = rt.updateId;
                  Yt.setState(hB({
                    legendBBox: tt
                  }, mt({
                    props: Yt.props,
                    dataStartIndex: Bt,
                    dataEndIndex: kt,
                    updateId: St
                  }, hB(hB({}, Yt.state), {}, {
                    legendBBox: tt
                  }))))
                }
              })), OB(Yt, "handleReceiveSyncEvent", (function(tt, rt, Bt) {
                if (Yt.props.syncId === tt) {
                  if (Bt === Yt.eventEmitterSymbol && "function" !== typeof Yt.props.syncMethod) return;
                  Yt.applySyncEvent(rt)
                }
              })), OB(Yt, "handleBrushChange", (function(tt) {
                var rt = tt.startIndex,
                  Bt = tt.endIndex;
                if (rt !== Yt.state.dataStartIndex || Bt !== Yt.state.dataEndIndex) {
                  var kt = Yt.state.updateId;
                  Yt.setState((function() {
                    return hB({
                      dataStartIndex: rt,
                      dataEndIndex: Bt
                    }, mt({
                      props: Yt.props,
                      dataStartIndex: rt,
                      dataEndIndex: Bt,
                      updateId: kt
                    }, Yt.state))
                  })), Yt.triggerSyncEvent({
                    dataStartIndex: rt,
                    dataEndIndex: Bt
                  })
                }
              })), OB(Yt, "handleMouseEnter", (function(tt) {
                var rt = Yt.getMouseInfo(tt);
                if (rt) {
                  var Bt = hB(hB({}, rt), {}, {
                    isTooltipActive: !0
                  });
                  Yt.setState(Bt), Yt.triggerSyncEvent(Bt);
                  var kt = Yt.props.onMouseEnter;
                  Lt()(kt) && kt(Bt, tt)
                }
              })), OB(Yt, "triggeredAfterMouseMove", (function(tt) {
                var rt = Yt.getMouseInfo(tt),
                  Bt = rt ? hB(hB({}, rt), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                Yt.setState(Bt), Yt.triggerSyncEvent(Bt);
                var kt = Yt.props.onMouseMove;
                Lt()(kt) && kt(Bt, tt)
              })), OB(Yt, "handleItemMouseEnter", (function(tt) {
                Yt.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: tt,
                    activePayload: tt.tooltipPayload,
                    activeCoordinate: tt.tooltipPosition || {
                      x: tt.cx,
                      y: tt.cy
                    }
                  }
                }))
              })), OB(Yt, "handleItemMouseLeave", (function() {
                Yt.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), OB(Yt, "handleMouseMove", (function(tt) {
                tt.persist(), Yt.throttleTriggeredAfterMouseMove(tt)
              })), OB(Yt, "handleMouseLeave", (function(tt) {
                Yt.throttleTriggeredAfterMouseMove.cancel();
                var rt = {
                  isTooltipActive: !1
                };
                Yt.setState(rt), Yt.triggerSyncEvent(rt);
                var Bt = Yt.props.onMouseLeave;
                Lt()(Bt) && Bt(rt, tt)
              })), OB(Yt, "handleOuterEvent", (function(tt) {
                var rt, Bt = (0, Ot.m)(tt),
                  kt = xt()(Yt.props, "".concat(Bt));
                Bt && Lt()(kt) && kt(null !== (rt = /.*touch.*/i.test(Bt) ? Yt.getMouseInfo(tt.changedTouches[0]) : Yt.getMouseInfo(tt)) && void 0 !== rt ? rt : {}, tt)
              })), OB(Yt, "handleClick", (function(tt) {
                var rt = Yt.getMouseInfo(tt);
                if (rt) {
                  var Bt = hB(hB({}, rt), {}, {
                    isTooltipActive: !0
                  });
                  Yt.setState(Bt), Yt.triggerSyncEvent(Bt);
                  var kt = Yt.props.onClick;
                  Lt()(kt) && kt(Bt, tt)
                }
              })), OB(Yt, "handleMouseDown", (function(tt) {
                var rt = Yt.props.onMouseDown;
                Lt()(rt) && rt(Yt.getMouseInfo(tt), tt)
              })), OB(Yt, "handleMouseUp", (function(tt) {
                var rt = Yt.props.onMouseUp;
                Lt()(rt) && rt(Yt.getMouseInfo(tt), tt)
              })), OB(Yt, "handleTouchMove", (function(tt) {
                null != tt.changedTouches && tt.changedTouches.length > 0 && Yt.throttleTriggeredAfterMouseMove(tt.changedTouches[0])
              })), OB(Yt, "handleTouchStart", (function(tt) {
                null != tt.changedTouches && tt.changedTouches.length > 0 && Yt.handleMouseDown(tt.changedTouches[0])
              })), OB(Yt, "handleTouchEnd", (function(tt) {
                null != tt.changedTouches && tt.changedTouches.length > 0 && Yt.handleMouseUp(tt.changedTouches[0])
              })), OB(Yt, "handleDoubleClick", (function(tt) {
                var rt = Yt.props.onDoubleClick;
                Lt()(rt) && rt(Yt.getMouseInfo(tt), tt)
              })), OB(Yt, "handleContextMenu", (function(tt) {
                var rt = Yt.props.onContextMenu;
                Lt()(rt) && rt(Yt.getMouseInfo(tt), tt)
              })), OB(Yt, "triggerSyncEvent", (function(tt) {
                void 0 !== Yt.props.syncId && ar.emit(sr, Yt.props.syncId, tt, Yt.eventEmitterSymbol)
              })), OB(Yt, "applySyncEvent", (function(tt) {
                var rt = Yt.props,
                  Bt = rt.layout,
                  kt = rt.syncMethod,
                  St = Yt.state.updateId,
                  Nt = tt.dataStartIndex,
                  gt = tt.dataEndIndex;
                if (void 0 !== tt.dataStartIndex || void 0 !== tt.dataEndIndex) Yt.setState(hB({
                  dataStartIndex: Nt,
                  dataEndIndex: gt
                }, mt({
                  props: Yt.props,
                  dataStartIndex: Nt,
                  dataEndIndex: gt,
                  updateId: St
                }, Yt.state)));
                else if (void 0 !== tt.activeTooltipIndex) {
                  var Lt = tt.chartX,
                    Dt = tt.chartY,
                    dt = tt.activeTooltipIndex,
                    xt = Yt.state,
                    nt = xt.offset,
                    Ut = xt.tooltipTicks;
                  if (!nt) return;
                  if ("function" === typeof kt) dt = kt(Ut, tt);
                  else if ("value" === kt) {
                    dt = -1;
                    for (var Mt = 0; Mt < Ut.length; Mt++)
                      if (Ut[Mt].value === tt.activeLabel) {
                        dt = Mt;
                        break
                      }
                  }
                  var it = hB(hB({}, nt), {}, {
                      x: nt.left,
                      y: nt.top
                    }),
                    Wt = Math.min(Lt, it.x + it.width),
                    ft = Math.min(Dt, it.y + it.height),
                    Kt = Ut[dt] && Ut[dt].value,
                    Zt = pB(Yt.state, Yt.props.data, dt),
                    Xt = Ut[dt] ? {
                      x: "horizontal" === Bt ? Ut[dt].coordinate : Wt,
                      y: "horizontal" === Bt ? ft : Ut[dt].coordinate
                    } : bB;
                  Yt.setState(hB(hB({}, tt), {}, {
                    activeLabel: Kt,
                    activeCoordinate: Xt,
                    activePayload: Zt,
                    activeTooltipIndex: dt
                  }))
                } else Yt.setState(tt)
              })), OB(Yt, "renderCursor", (function(tt) {
                var Bt, St = Yt.state,
                  Nt = St.isTooltipActive,
                  gt = St.activeCoordinate,
                  Lt = St.activePayload,
                  Dt = St.offset,
                  dt = St.activeTooltipIndex,
                  xt = St.tooltipAxisBandSize,
                  nt = Yt.getTooltipEventType(),
                  Ut = null !== (Bt = tt.props.active) && void 0 !== Bt ? Bt : Nt,
                  Mt = Yt.props.layout,
                  it = tt.key || "_recharts-cursor";
                return kt.createElement(gB, {
                  key: it,
                  activeCoordinate: gt,
                  activePayload: Lt,
                  activeTooltipIndex: dt,
                  chartName: rt,
                  element: tt,
                  isActive: Ut,
                  layout: Mt,
                  offset: Dt,
                  tooltipAxisBandSize: xt,
                  tooltipEventType: nt
                })
              })), OB(Yt, "renderPolarAxis", (function(tt, rt, Bt) {
                var St = xt()(tt, "type.axisType"),
                  Nt = xt()(Yt.state, "".concat(St, "Map")),
                  gt = tt.type.defaultProps,
                  Lt = void 0 !== gt ? hB(hB({}, gt), tt.props) : tt.props,
                  Dt = Nt && Nt[Lt["".concat(St, "Id")]];
                return (0, kt.cloneElement)(tt, hB(hB({}, Dt), {}, {
                  className: (0, Wt.d)(St, Dt.className),
                  key: tt.key || "".concat(rt, "-").concat(Bt),
                  ticks: (0, ct.U)(Dt, !0)
                }))
              })), OB(Yt, "renderPolarGrid", (function(tt) {
                var rt = tt.props,
                  Bt = rt.radialLines,
                  St = rt.polarAngles,
                  Nt = rt.polarRadius,
                  gt = Yt.state,
                  Lt = gt.radiusAxisMap,
                  Dt = gt.angleAxisMap,
                  dt = (0, bt.i)(Lt),
                  xt = (0, bt.i)(Dt),
                  nt = xt.cx,
                  Ut = xt.cy,
                  Mt = xt.innerRadius,
                  it = xt.outerRadius;
                return (0, kt.cloneElement)(tt, {
                  polarAngles: Array.isArray(St) ? St : (0, ct.U)(xt, !0).map((function(tt) {
                    return tt.coordinate
                  })),
                  polarRadius: Array.isArray(Nt) ? Nt : (0, ct.U)(dt, !0).map((function(tt) {
                    return tt.coordinate
                  })),
                  cx: nt,
                  cy: Ut,
                  innerRadius: Mt,
                  outerRadius: it,
                  key: tt.key || "polar-grid",
                  radialLines: Bt
                })
              })), OB(Yt, "renderLegend", (function() {
                var tt = Yt.state.formattedGraphicalItems,
                  rt = Yt.props,
                  Bt = rt.children,
                  St = rt.width,
                  Nt = rt.height,
                  gt = Yt.props.margin || {},
                  Lt = St - (gt.left || 0) - (gt.right || 0),
                  Dt = (0, Gt.e)({
                    children: Bt,
                    formattedGraphicalItems: tt,
                    legendWidth: Lt,
                    legendContent: nt
                  });
                if (!Dt) return null;
                var dt = Dt.item,
                  xt = UB(Dt, YB);
                return (0, kt.cloneElement)(dt, hB(hB({}, xt), {}, {
                  chartWidth: St,
                  chartHeight: Nt,
                  margin: gt,
                  onBBoxUpdate: Yt.handleLegendBBoxUpdate
                }))
              })), OB(Yt, "renderTooltip", (function() {
                var tt, rt = Yt.props,
                  Bt = rt.children,
                  St = rt.accessibilityLayer,
                  Nt = (0, Ot.i)(Bt, Xt.e);
                if (!Nt) return null;
                var gt = Yt.state,
                  Lt = gt.isTooltipActive,
                  Dt = gt.activeCoordinate,
                  dt = gt.activePayload,
                  xt = gt.activeLabel,
                  nt = gt.offset,
                  Ut = null !== (tt = Nt.props.active) && void 0 !== tt ? tt : Lt;
                return (0, kt.cloneElement)(Nt, {
                  viewBox: hB(hB({}, nt), {}, {
                    x: nt.left,
                    y: nt.top
                  }),
                  active: Ut,
                  label: xt,
                  payload: Ut ? dt : [],
                  coordinate: Dt,
                  accessibilityLayer: St
                })
              })), OB(Yt, "renderBrush", (function(tt) {
                var rt = Yt.props,
                  Bt = rt.margin,
                  St = rt.data,
                  Nt = Yt.state,
                  gt = Nt.offset,
                  Lt = Nt.dataStartIndex,
                  Dt = Nt.dataEndIndex,
                  dt = Nt.updateId;
                return (0, kt.cloneElement)(tt, {
                  key: tt.key || "_recharts-brush",
                  onChange: (0, ct.l)(Yt.handleBrushChange, tt.props.onChange),
                  data: St,
                  x: (0, bt.C)(tt.props.x) ? tt.props.x : gt.left,
                  y: (0, bt.C)(tt.props.y) ? tt.props.y : gt.top + gt.height + gt.brushBottom - (Bt.bottom || 0),
                  width: (0, bt.C)(tt.props.width) ? tt.props.width : gt.width,
                  startIndex: Lt,
                  endIndex: Dt,
                  updateId: "brush-".concat(dt)
                })
              })), OB(Yt, "renderReferenceElement", (function(tt, rt, Bt) {
                if (!tt) return null;
                var St = Yt.clipPathId,
                  Nt = Yt.state,
                  gt = Nt.xAxisMap,
                  Lt = Nt.yAxisMap,
                  Dt = Nt.offset,
                  dt = tt.type.defaultProps || {},
                  xt = tt.props,
                  nt = xt.xAxisId,
                  Ut = void 0 === nt ? dt.xAxisId : nt,
                  Mt = xt.yAxisId,
                  it = void 0 === Mt ? dt.yAxisId : Mt;
                return (0, kt.cloneElement)(tt, {
                  key: tt.key || "".concat(rt, "-").concat(Bt),
                  xAxis: gt[Ut],
                  yAxis: Lt[it],
                  viewBox: {
                    x: Dt.left,
                    y: Dt.top,
                    width: Dt.width,
                    height: Dt.height
                  },
                  clipPathId: St
                })
              })), OB(Yt, "renderActivePoints", (function(tt) {
                var rt = tt.item,
                  kt = tt.activePoint,
                  St = tt.basePoint,
                  Nt = tt.childIndex,
                  gt = tt.isRange,
                  Lt = [],
                  Yt = rt.props.key,
                  Dt = void 0 !== rt.item.type.defaultProps ? hB(hB({}, rt.item.type.defaultProps), rt.item.props) : rt.item.props,
                  dt = Dt.activeDot,
                  xt = hB(hB({
                    index: Nt,
                    dataKey: Dt.dataKey,
                    cx: kt.x,
                    cy: kt.y,
                    r: 4,
                    fill: (0, ct.P)(rt.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: kt.payload,
                    value: kt.value
                  }, (0, Ot.e)(dt, !1)), (0, Cr.m)(dt));
                return Lt.push(Bt.renderActiveDot(dt, xt, "".concat(Yt, "-activePoint-").concat(Nt))), St ? Lt.push(Bt.renderActiveDot(dt, hB(hB({}, xt), {}, {
                  cx: St.x,
                  cy: St.y
                }), "".concat(Yt, "-basePoint-").concat(Nt))) : gt && Lt.push(null), Lt
              })), OB(Yt, "renderGraphicChild", (function(tt, rt, Bt) {
                var St = Yt.filterFormatItem(tt, rt, Bt);
                if (!St) return null;
                var gt = Yt.getTooltipEventType(),
                  Lt = Yt.state,
                  Dt = Lt.isTooltipActive,
                  dt = Lt.tooltipAxis,
                  xt = Lt.activeTooltipIndex,
                  nt = Lt.activeLabel,
                  Ut = Yt.props.children,
                  Mt = (0, Ot.i)(Ut, Xt.e),
                  it = St.props,
                  Wt = it.points,
                  ft = it.isRange,
                  Kt = it.baseLine,
                  Zt = void 0 !== St.item.type.defaultProps ? hB(hB({}, St.item.type.defaultProps), St.item.props) : St.item.props,
                  Qt = Zt.activeDot,
                  wt = Zt.hide,
                  ht = Zt.activeBar,
                  jt = Zt.activeShape,
                  Pt = Boolean(!wt && Dt && Mt && (Qt || ht || jt)),
                  mt = {};
                "axis" !== gt && Mt && "click" === Mt.props.trigger ? mt = {
                  onClick: (0, ct.l)(Yt.handleItemMouseEnter, tt.props.onClick)
                } : "axis" !== gt && (mt = {
                  onMouseLeave: (0, ct.l)(Yt.handleItemMouseLeave, tt.props.onMouseLeave),
                  onMouseEnter: (0, ct.l)(Yt.handleItemMouseEnter, tt.props.onMouseEnter)
                });
                var yt = (0, kt.cloneElement)(tt, hB(hB({}, St.props), mt));
                if (Pt) {
                  if (!(xt >= 0)) {
                    var Ft, pt = (null !== (Ft = Yt.getItemByXY(Yt.state.activeCoordinate)) && void 0 !== Ft ? Ft : {
                        graphicalItem: yt
                      }).graphicalItem,
                      st = pt.item,
                      Ct = void 0 === st ? tt : st,
                      Vt = pt.childIndex,
                      Tt = hB(hB(hB({}, St.props), mt), {}, {
                        activeIndex: Vt
                      });
                    return [(0, kt.cloneElement)(Ct, Tt), null, null]
                  }
                  var ut, Jt;
                  if (dt.dataKey && !dt.allowDuplicatedCategory) {
                    var At = "function" === typeof dt.dataKey ? function(tt) {
                      return "function" === typeof dt.dataKey ? dt.dataKey(tt.payload) : null
                    } : "payload.".concat(dt.dataKey.toString());
                    ut = (0, bt.h)(Wt, At, nt), Jt = ft && Kt && (0, bt.h)(Kt, At, nt)
                  } else ut = null === Wt || void 0 === Wt ? void 0 : Wt[xt], Jt = ft && Kt && Kt[xt];
                  if (jt || ht) {
                    var qt = void 0 !== tt.props.activeIndex ? tt.props.activeIndex : xt;
                    return [(0, kt.cloneElement)(tt, hB(hB(hB({}, St.props), mt), {}, {
                      activeIndex: qt
                    })), null, null]
                  }
                  if (!Nt()(ut)) return [yt].concat(ZB(Yt.renderActivePoints({
                    item: St,
                    activePoint: ut,
                    basePoint: Jt,
                    childIndex: xt,
                    isRange: ft
                  })))
                }
                return ft ? [yt, null, null] : [yt, null]
              })), OB(Yt, "renderCustomized", (function(tt, rt, Bt) {
                return (0, kt.cloneElement)(tt, hB(hB({
                  key: "recharts-customized-".concat(Bt)
                }, Yt.props), Yt.state))
              })), OB(Yt, "renderMap", {
                CartesianGrid: {
                  handler: mB,
                  once: !0
                },
                ReferenceArea: {
                  handler: Yt.renderReferenceElement
                },
                ReferenceLine: {
                  handler: mB
                },
                ReferenceDot: {
                  handler: Yt.renderReferenceElement
                },
                XAxis: {
                  handler: mB
                },
                YAxis: {
                  handler: mB
                },
                Brush: {
                  handler: Yt.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: Yt.renderGraphicChild
                },
                Line: {
                  handler: Yt.renderGraphicChild
                },
                Area: {
                  handler: Yt.renderGraphicChild
                },
                Radar: {
                  handler: Yt.renderGraphicChild
                },
                RadialBar: {
                  handler: Yt.renderGraphicChild
                },
                Scatter: {
                  handler: Yt.renderGraphicChild
                },
                Pie: {
                  handler: Yt.renderGraphicChild
                },
                Funnel: {
                  handler: Yt.renderGraphicChild
                },
                Tooltip: {
                  handler: Yt.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: Yt.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: Yt.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: Yt.renderPolarAxis
                },
                Customized: {
                  handler: Yt.renderCustomized
                }
              }), Yt.clipPathId = "".concat(null !== (St = tt.id) && void 0 !== St ? St : (0, bt.F)("recharts"), "-clip"), Yt.throttleTriggeredAfterMouseMove = it()(Yt.triggeredAfterMouseMove, null !== (gt = tt.throttleDelay) && void 0 !== gt ? gt : 1e3 / 60), Yt.state = {}, Yt
            }
            return function(tt, rt) {
              if ("function" !== typeof rt && null !== rt) throw new TypeError("Super expression must either be null or a function");
              tt.prototype = Object.create(rt && rt.prototype, {
                constructor: {
                  value: tt,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(tt, "prototype", {
                writable: !1
              }), rt && KB(tt, rt)
            }(Bt, tt), St = Bt, Yt = [{
              key: "componentDidMount",
              value: function() {
                var tt, rt;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (tt = this.props.margin.left) && void 0 !== tt ? tt : 0,
                    top: null !== (rt = this.props.margin.top) && void 0 !== rt ? rt : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var tt = this.props,
                  rt = tt.children,
                  Bt = tt.data,
                  kt = tt.height,
                  St = tt.layout,
                  Nt = (0, Ot.i)(rt, Xt.e);
                if (Nt) {
                  var gt = Nt.props.defaultIndex;
                  if (!("number" !== typeof gt || gt < 0 || gt > this.state.tooltipTicks.length - 1)) {
                    var Lt = this.state.tooltipTicks[gt] && this.state.tooltipTicks[gt].value,
                      Yt = pB(this.state, Bt, gt, Lt),
                      Dt = this.state.tooltipTicks[gt].coordinate,
                      dt = (this.state.offset.top + kt) / 2,
                      xt = "horizontal" === St ? {
                        x: Dt,
                        y: dt
                      } : {
                        y: Dt,
                        x: dt
                      },
                      nt = this.state.formattedGraphicalItems.find((function(tt) {
                        return "Scatter" === tt.item.type.name
                      }));
                    nt && (xt = hB(hB({}, xt), nt.props.points[gt].tooltipPosition), Yt = nt.props.points[gt].tooltipPayload);
                    var Ut = {
                      activeTooltipIndex: gt,
                      isTooltipActive: !0,
                      activeLabel: Lt,
                      activePayload: Yt,
                      activeCoordinate: xt
                    };
                    this.setState(Ut), this.renderCursor(Nt), this.accessibilityManager.setIndex(gt)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(tt, rt) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== rt.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== tt.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== tt.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (Bt = this.props.margin.left) && void 0 !== Bt ? Bt : 0,
                    top: null !== (kt = this.props.margin.top) && void 0 !== kt ? kt : 0
                  }
                }), null) : null;
                var Bt, kt
              }
            }, {
              key: "componentDidUpdate",
              value: function(tt) {
                (0, Ot.u)([(0, Ot.i)(tt.children, Xt.e)], [(0, Ot.i)(this.props.children, Xt.e)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var tt = (0, Ot.i)(this.props.children, Xt.e);
                if (tt && "boolean" === typeof tt.props.shared) {
                  var rt = tt.props.shared ? "axis" : "item";
                  return Dt.indexOf(rt) >= 0 ? rt : gt
                }
                return gt
              }
            }, {
              key: "getMouseInfo",
              value: function(tt) {
                if (!this.container) return null;
                var rt = this.container,
                  Bt = rt.getBoundingClientRect(),
                  kt = (0, It.b)(Bt),
                  St = {
                    chartX: Math.round(tt.pageX - kt.left),
                    chartY: Math.round(tt.pageY - kt.top)
                  },
                  Nt = Bt.width / rt.offsetWidth || 1,
                  gt = this.inRange(St.chartX, St.chartY, Nt);
                if (!gt) return null;
                var Lt = this.state,
                  Yt = Lt.xAxisMap,
                  Dt = Lt.yAxisMap,
                  dt = this.getTooltipEventType(),
                  xt = aB(this.state, this.props.data, this.props.layout, gt);
                if ("axis" !== dt && Yt && Dt) {
                  var nt = (0, bt.i)(Yt).scale,
                    Ut = (0, bt.i)(Dt).scale,
                    Mt = nt && nt.invert ? nt.invert(St.chartX) : null,
                    it = Ut && Ut.invert ? Ut.invert(St.chartY) : null;
                  return hB(hB({}, St), {}, {
                    xValue: Mt,
                    yValue: it
                  }, xt)
                }
                return xt ? hB(hB({}, St), xt) : null
              }
            }, {
              key: "inRange",
              value: function(tt, rt) {
                var Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  kt = this.props.layout,
                  St = tt / Bt,
                  Nt = rt / Bt;
                if ("horizontal" === kt || "vertical" === kt) {
                  var gt = this.state.offset;
                  return St >= gt.left && St <= gt.left + gt.width && Nt >= gt.top && Nt <= gt.top + gt.height ? {
                    x: St,
                    y: Nt
                  } : null
                }
                var Lt = this.state,
                  Yt = Lt.angleAxisMap,
                  Dt = Lt.radiusAxisMap;
                if (Yt && Dt) {
                  var dt = (0, bt.i)(Yt);
                  return (0, yr.d)({
                    x: St,
                    y: Nt
                  }, dt)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var tt = this.props.children,
                  rt = this.getTooltipEventType(),
                  Bt = (0, Ot.i)(tt, Xt.e),
                  kt = {};
                return Bt && "axis" === rt && (kt = "click" === Bt.props.trigger ? {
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
                }), hB(hB({}, (0, Cr.m)(this.props, this.handleOuterEvent)), kt)
              }
            }, {
              key: "addListener",
              value: function() {
                ar.on(sr, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                ar.removeListener(sr, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(tt, rt, Bt) {
                for (var kt = this.state.formattedGraphicalItems, St = 0, Nt = kt.length; St < Nt; St++) {
                  var gt = kt[St];
                  if (gt.item === tt || gt.props.key === tt.key || rt === (0, Ot.l)(gt.item.type) && Bt === gt.childIndex) return gt
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var tt = this.clipPathId,
                  rt = this.state.offset,
                  Bt = rt.left,
                  St = rt.top,
                  Nt = rt.height,
                  gt = rt.width;
                return kt.createElement("defs", null, kt.createElement("clipPath", {
                  id: tt
                }, kt.createElement("rect", {
                  x: Bt,
                  y: St,
                  height: Nt,
                  width: gt
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var tt = this.state.xAxisMap;
                return tt ? Object.entries(tt).reduce((function(tt, rt) {
                  var Bt = nB(rt, 2),
                    kt = Bt[0],
                    St = Bt[1];
                  return hB(hB({}, tt), {}, OB({}, kt, St.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var tt = this.state.yAxisMap;
                return tt ? Object.entries(tt).reduce((function(tt, rt) {
                  var Bt = nB(rt, 2),
                    kt = Bt[0],
                    St = Bt[1];
                  return hB(hB({}, tt), {}, OB({}, kt, St.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(tt) {
                var rt;
                return null === (rt = this.state.xAxisMap) || void 0 === rt || null === (rt = rt[tt]) || void 0 === rt ? void 0 : rt.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(tt) {
                var rt;
                return null === (rt = this.state.yAxisMap) || void 0 === rt || null === (rt = rt[tt]) || void 0 === rt ? void 0 : rt.scale
              }
            }, {
              key: "getItemByXY",
              value: function(tt) {
                var rt = this.state,
                  Bt = rt.formattedGraphicalItems,
                  kt = rt.activeItem;
                if (Bt && Bt.length)
                  for (var St = 0, Nt = Bt.length; St < Nt; St++) {
                    var gt = Bt[St],
                      Lt = gt.props,
                      Yt = gt.item,
                      Dt = void 0 !== Yt.type.defaultProps ? hB(hB({}, Yt.type.defaultProps), Yt.props) : Yt.props,
                      dt = (0, Ot.l)(Yt.type);
                    if ("Bar" === dt) {
                      var xt = (Lt.data || []).find((function(rt) {
                        return (0, ht.f)(tt, rt)
                      }));
                      if (xt) return {
                        graphicalItem: gt,
                        payload: xt
                      }
                    } else if ("RadialBar" === dt) {
                      var nt = (Lt.data || []).find((function(rt) {
                        return (0, yr.d)(tt, rt)
                      }));
                      if (nt) return {
                        graphicalItem: gt,
                        payload: nt
                      }
                    } else if ((0, qr.h)(gt, kt) || (0, qr.k)(gt, kt) || (0, qr.l)(gt, kt)) {
                      var Ut = (0, qr.e)({
                          graphicalItem: gt,
                          activeTooltipItem: kt,
                          itemData: Dt.data
                        }),
                        Mt = void 0 === Dt.activeIndex ? Ut : Dt.activeIndex;
                      return {
                        graphicalItem: hB(hB({}, gt), {}, {
                          childIndex: Mt
                        }),
                        payload: (0, qr.l)(gt, kt) ? Dt.data[Ut] : gt.props.data[Ut]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var tt = this;
                if (!(0, Ot.B)(this)) return null;
                var rt, Bt, St = this.props,
                  Nt = St.children,
                  gt = St.className,
                  Lt = St.width,
                  Yt = St.height,
                  Dt = St.style,
                  dt = St.compact,
                  xt = St.title,
                  nt = St.desc,
                  Ut = UB(St, DB),
                  Mt = (0, Ot.e)(Ut, !1);
                if (dt) return kt.createElement(LB.c, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, kt.createElement(Kt.b, xB({}, Mt, {
                  width: Lt,
                  height: Yt,
                  title: xt,
                  desc: nt
                }), this.renderClipPath(), (0, Ot.z)(Nt, this.renderMap)));
                this.props.accessibilityLayer && (Mt.tabIndex = null !== (rt = this.props.tabIndex) && void 0 !== rt ? rt : 0, Mt.role = null !== (Bt = this.props.role) && void 0 !== Bt ? Bt : "application", Mt.onKeyDown = function(rt) {
                  tt.accessibilityManager.keyboardEvent(rt)
                }, Mt.onFocus = function() {
                  tt.accessibilityManager.focus()
                });
                var it = this.parseEventsOfWrapper();
                return kt.createElement(LB.c, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, kt.createElement("div", xB({
                  className: (0, Wt.d)("recharts-wrapper", gt),
                  style: hB({
                    position: "relative",
                    cursor: "default",
                    width: Lt,
                    height: Yt
                  }, Dt)
                }, it, {
                  ref: function(rt) {
                    tt.container = rt
                  }
                }), kt.createElement(Kt.b, xB({}, Mt, {
                  width: Lt,
                  height: Yt,
                  title: xt,
                  desc: nt,
                  style: cB
                }), this.renderClipPath(), (0, Ot.z)(Nt, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], Yt && MB(St.prototype, Yt), dt && MB(St, dt), Object.defineProperty(St, "prototype", {
              writable: !1
            }), St;
            var St, Yt, dt
          }(kt.Component);
        OB(yt, "displayName", rt), OB(yt, "defaultProps", hB({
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
        }, jt)), OB(yt, "getDerivedStateFromProps", (function(tt, rt) {
          var Bt = tt.dataKey,
            kt = tt.data,
            St = tt.children,
            gt = tt.width,
            Lt = tt.height,
            Yt = tt.layout,
            Dt = tt.stackOffset,
            dt = tt.margin,
            xt = rt.dataStartIndex,
            nt = rt.dataEndIndex;
          if (void 0 === rt.updateId) {
            var Ut = VB(tt);
            return hB(hB(hB({}, Ut), {}, {
              updateId: 0
            }, mt(hB(hB({
              props: tt
            }, Ut), {}, {
              updateId: 0
            }), rt)), {}, {
              prevDataKey: Bt,
              prevData: kt,
              prevWidth: gt,
              prevHeight: Lt,
              prevLayout: Yt,
              prevStackOffset: Dt,
              prevMargin: dt,
              prevChildren: St
            })
          }
          if (Bt !== rt.prevDataKey || kt !== rt.prevData || gt !== rt.prevWidth || Lt !== rt.prevHeight || Yt !== rt.prevLayout || Dt !== rt.prevStackOffset || !(0, Fr.b)(dt, rt.prevMargin)) {
            var Mt = VB(tt),
              it = {
                chartX: rt.chartX,
                chartY: rt.chartY,
                isTooltipActive: rt.isTooltipActive
              },
              Wt = hB(hB({}, aB(rt, kt, Yt)), {}, {
                updateId: rt.updateId + 1
              }),
              ft = hB(hB(hB({}, Mt), it), Wt);
            return hB(hB(hB({}, ft), mt(hB({
              props: tt
            }, ft), rt)), {}, {
              prevDataKey: Bt,
              prevData: kt,
              prevWidth: gt,
              prevHeight: Lt,
              prevLayout: Yt,
              prevStackOffset: Dt,
              prevMargin: dt,
              prevChildren: St
            })
          }
          if (!(0, Ot.u)(St, rt.prevChildren)) {
            var Kt, Zt, Xt, Qt, wt = (0, Ot.i)(St, vt),
              ht = wt && null !== (Kt = null === (Zt = wt.props) || void 0 === Zt ? void 0 : Zt.startIndex) && void 0 !== Kt ? Kt : xt,
              jt = wt && null !== (Xt = null === (Qt = wt.props) || void 0 === Qt ? void 0 : Qt.endIndex) && void 0 !== Xt ? Xt : nt,
              Pt = ht !== xt || jt !== nt,
              ct = !Nt()(kt) && !Pt ? rt.updateId : rt.updateId + 1;
            return hB(hB({
              updateId: ct
            }, mt(hB(hB({
              props: tt
            }, rt), {}, {
              updateId: ct,
              dataStartIndex: ht,
              dataEndIndex: jt
            }), rt)), {}, {
              prevChildren: St,
              dataStartIndex: ht,
              dataEndIndex: jt
            })
          }
          return null
        })), OB(yt, "renderActiveDot", (function(tt, rt, Bt) {
          var St;
          return St = (0, kt.isValidElement)(tt) ? (0, kt.cloneElement)(tt, rt) : Lt()(tt) ? tt(rt) : kt.createElement(wt.d, rt), kt.createElement(Zt.d, {
            className: "recharts-active-dot",
            key: Bt
          }, St)
        }));
        var Ft = (0, kt.forwardRef)((function(tt, rt) {
          return kt.createElement(yt, xB({}, tt, {
            ref: rt
          }))
        }));
        return Ft.displayName = yt.displayName, Ft
      }
  },
  9584: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    var kt = function(tt) {
      return null
    };
    kt.displayName = "Cell"
  },
  9526: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => mt
    });
    var kt = Bt(69),
      St = Bt(8726),
      Nt = Bt.n(St),
      gt = Bt(8564),
      Lt = Bt.n(gt),
      Yt = Bt(8383),
      Dt = Bt.n(Yt),
      dt = Bt(8372),
      xt = Bt(9438),
      nt = Bt(8738),
      Ut = Bt(8459),
      Mt = Bt(9528);

    function it(tt) {
      return it = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, it(tt)
    }
    var Wt = ["offset"];

    function ft(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return Kt(tt)
      }(tt) || function(tt) {
        if ("undefined" !== typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || function(tt, rt) {
        if (!tt) return;
        if ("string" === typeof tt) return Kt(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        "Object" === Bt && tt.constructor && (Bt = tt.constructor.name);
        if ("Map" === Bt || "Set" === Bt) return Array.from(tt);
        if ("Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt)) return Kt(tt, rt)
      }(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Kt(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }

    function Zt(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, kt)) {
            if (rt.indexOf(kt) >= 0) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }

    function Xt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function Qt(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? Xt(Object(Bt), !0).forEach((function(rt) {
          wt(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Xt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function wt(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != it(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != it(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == it(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function ht() {
      return ht = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, ht.apply(this, arguments)
    }
    var Ot = function(tt) {
        var rt = tt.value,
          Bt = tt.formatter,
          kt = Nt()(tt.children) ? rt : tt.children;
        return Lt()(Bt) ? Bt(kt) : kt
      },
      jt = function(tt, rt, Bt) {
        var St, gt, Lt = tt.position,
          Yt = tt.viewBox,
          Dt = tt.offset,
          xt = tt.className,
          nt = Yt,
          it = nt.cx,
          Wt = nt.cy,
          ft = nt.innerRadius,
          Kt = nt.outerRadius,
          Zt = nt.startAngle,
          Xt = nt.endAngle,
          Qt = nt.clockWise,
          wt = (ft + Kt) / 2,
          Ot = function(tt, rt) {
            return (0, Ut.E)(rt - tt) * Math.min(Math.abs(rt - tt), 360)
          }(Zt, Xt),
          jt = Ot >= 0 ? 1 : -1;
        "insideStart" === Lt ? (St = Zt + jt * Dt, gt = Qt) : "insideEnd" === Lt ? (St = Xt - jt * Dt, gt = !Qt) : "end" === Lt && (St = Xt + jt * Dt, gt = Qt), gt = Ot <= 0 ? gt : !gt;
        var Pt = (0, Mt.g)(it, Wt, wt, St),
          ct = (0, Mt.g)(it, Wt, wt, St + 359 * (gt ? 1 : -1)),
          bt = "M".concat(Pt.x, ",").concat(Pt.y, "\n    A").concat(wt, ",").concat(wt, ",0,1,").concat(gt ? 0 : 1, ",\n    ").concat(ct.x, ",").concat(ct.y),
          mt = Nt()(tt.id) ? (0, Ut.F)("recharts-radial-line-") : tt.id;
        return kt.createElement("text", ht({}, Bt, {
          dominantBaseline: "central",
          className: (0, dt.d)("recharts-radial-bar-label", xt)
        }), kt.createElement("defs", null, kt.createElement("path", {
          id: mt,
          d: bt
        })), kt.createElement("textPath", {
          xlinkHref: "#".concat(mt)
        }, rt))
      },
      Pt = function(tt) {
        var rt = tt.viewBox,
          Bt = tt.offset,
          kt = tt.position,
          St = rt,
          Nt = St.cx,
          gt = St.cy,
          Lt = St.innerRadius,
          Yt = St.outerRadius,
          Dt = (St.startAngle + St.endAngle) / 2;
        if ("outside" === kt) {
          var dt = (0, Mt.g)(Nt, gt, Yt + Bt, Dt),
            xt = dt.x;
          return {
            x: xt,
            y: dt.y,
            textAnchor: xt >= Nt ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === kt) return {
          x: Nt,
          y: gt,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === kt) return {
          x: Nt,
          y: gt,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === kt) return {
          x: Nt,
          y: gt,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var nt = (Lt + Yt) / 2,
          Ut = (0, Mt.g)(Nt, gt, nt, Dt);
        return {
          x: Ut.x,
          y: Ut.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      ct = function(tt) {
        var rt = tt.viewBox,
          Bt = tt.parentViewBox,
          kt = tt.offset,
          St = tt.position,
          Nt = rt,
          gt = Nt.x,
          Lt = Nt.y,
          Yt = Nt.width,
          dt = Nt.height,
          xt = dt >= 0 ? 1 : -1,
          nt = xt * kt,
          Mt = xt > 0 ? "end" : "start",
          it = xt > 0 ? "start" : "end",
          Wt = Yt >= 0 ? 1 : -1,
          ft = Wt * kt,
          Kt = Wt > 0 ? "end" : "start",
          Zt = Wt > 0 ? "start" : "end";
        if ("top" === St) return Qt(Qt({}, {
          x: gt + Yt / 2,
          y: Lt - xt * kt,
          textAnchor: "middle",
          verticalAnchor: Mt
        }), Bt ? {
          height: Math.max(Lt - Bt.y, 0),
          width: Yt
        } : {});
        if ("bottom" === St) return Qt(Qt({}, {
          x: gt + Yt / 2,
          y: Lt + dt + nt,
          textAnchor: "middle",
          verticalAnchor: it
        }), Bt ? {
          height: Math.max(Bt.y + Bt.height - (Lt + dt), 0),
          width: Yt
        } : {});
        if ("left" === St) {
          var Xt = {
            x: gt - ft,
            y: Lt + dt / 2,
            textAnchor: Kt,
            verticalAnchor: "middle"
          };
          return Qt(Qt({}, Xt), Bt ? {
            width: Math.max(Xt.x - Bt.x, 0),
            height: dt
          } : {})
        }
        if ("right" === St) {
          var wt = {
            x: gt + Yt + ft,
            y: Lt + dt / 2,
            textAnchor: Zt,
            verticalAnchor: "middle"
          };
          return Qt(Qt({}, wt), Bt ? {
            width: Math.max(Bt.x + Bt.width - wt.x, 0),
            height: dt
          } : {})
        }
        var ht = Bt ? {
          width: Yt,
          height: dt
        } : {};
        return "insideLeft" === St ? Qt({
          x: gt + ft,
          y: Lt + dt / 2,
          textAnchor: Zt,
          verticalAnchor: "middle"
        }, ht) : "insideRight" === St ? Qt({
          x: gt + Yt - ft,
          y: Lt + dt / 2,
          textAnchor: Kt,
          verticalAnchor: "middle"
        }, ht) : "insideTop" === St ? Qt({
          x: gt + Yt / 2,
          y: Lt + nt,
          textAnchor: "middle",
          verticalAnchor: it
        }, ht) : "insideBottom" === St ? Qt({
          x: gt + Yt / 2,
          y: Lt + dt - nt,
          textAnchor: "middle",
          verticalAnchor: Mt
        }, ht) : "insideTopLeft" === St ? Qt({
          x: gt + ft,
          y: Lt + nt,
          textAnchor: Zt,
          verticalAnchor: it
        }, ht) : "insideTopRight" === St ? Qt({
          x: gt + Yt - ft,
          y: Lt + nt,
          textAnchor: Kt,
          verticalAnchor: it
        }, ht) : "insideBottomLeft" === St ? Qt({
          x: gt + ft,
          y: Lt + dt - nt,
          textAnchor: Zt,
          verticalAnchor: Mt
        }, ht) : "insideBottomRight" === St ? Qt({
          x: gt + Yt - ft,
          y: Lt + dt - nt,
          textAnchor: Kt,
          verticalAnchor: Mt
        }, ht) : Dt()(St) && ((0, Ut.C)(St.x) || (0, Ut.D)(St.x)) && ((0, Ut.C)(St.y) || (0, Ut.D)(St.y)) ? Qt({
          x: gt + (0, Ut.n)(St.x, Yt),
          y: Lt + (0, Ut.n)(St.y, dt),
          textAnchor: "end",
          verticalAnchor: "end"
        }, ht) : Qt({
          x: gt + Yt / 2,
          y: Lt + dt / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, ht)
      },
      bt = function(tt) {
        return "cx" in tt && (0, Ut.C)(tt.cx)
      };

    function mt(tt) {
      var rt, Bt = tt.offset,
        St = Qt({
          offset: void 0 === Bt ? 5 : Bt
        }, Zt(tt, Wt)),
        gt = St.viewBox,
        Yt = St.position,
        Dt = St.value,
        Ut = St.children,
        Mt = St.content,
        it = St.className,
        ft = void 0 === it ? "" : it,
        Kt = St.textBreakAll;
      if (!gt || Nt()(Dt) && Nt()(Ut) && !(0, kt.isValidElement)(Mt) && !Lt()(Mt)) return null;
      if ((0, kt.isValidElement)(Mt)) return (0, kt.cloneElement)(Mt, St);
      if (Lt()(Mt)) {
        if (rt = (0, kt.createElement)(Mt, St), (0, kt.isValidElement)(rt)) return rt
      } else rt = Ot(St);
      var Xt = bt(gt),
        wt = (0, nt.e)(St, !0);
      if (Xt && ("insideStart" === Yt || "insideEnd" === Yt || "end" === Yt)) return jt(St, rt, wt);
      var mt = Xt ? Pt(St) : ct(St);
      return kt.createElement(xt.e, ht({
        className: (0, dt.d)("recharts-label", ft)
      }, wt, mt, {
        breakAll: Kt
      }), rt)
    }
    mt.displayName = "Label";
    var yt = function(tt) {
      var rt = tt.cx,
        Bt = tt.cy,
        kt = tt.angle,
        St = tt.startAngle,
        Nt = tt.endAngle,
        gt = tt.r,
        Lt = tt.radius,
        Yt = tt.innerRadius,
        Dt = tt.outerRadius,
        dt = tt.x,
        xt = tt.y,
        nt = tt.top,
        Mt = tt.left,
        it = tt.width,
        Wt = tt.height,
        ft = tt.clockWise,
        Kt = tt.labelViewBox;
      if (Kt) return Kt;
      if ((0, Ut.C)(it) && (0, Ut.C)(Wt)) {
        if ((0, Ut.C)(dt) && (0, Ut.C)(xt)) return {
          x: dt,
          y: xt,
          width: it,
          height: Wt
        };
        if ((0, Ut.C)(nt) && (0, Ut.C)(Mt)) return {
          x: nt,
          y: Mt,
          width: it,
          height: Wt
        }
      }
      return (0, Ut.C)(dt) && (0, Ut.C)(xt) ? {
        x: dt,
        y: xt,
        width: 0,
        height: 0
      } : (0, Ut.C)(rt) && (0, Ut.C)(Bt) ? {
        cx: rt,
        cy: Bt,
        startAngle: St || kt || 0,
        endAngle: Nt || kt || 0,
        innerRadius: Yt || 0,
        outerRadius: Dt || Lt || gt || 0,
        clockWise: ft
      } : tt.viewBox ? tt.viewBox : {}
    };
    mt.parseViewBox = yt, mt.renderCallByParent = function(tt, rt) {
      var Bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!tt || !tt.children && Bt && !tt.label) return null;
      var St = tt.children,
        Nt = yt(tt),
        gt = (0, nt.h)(St, mt).map((function(tt, Bt) {
          return (0, kt.cloneElement)(tt, {
            viewBox: rt || Nt,
            key: "label-".concat(Bt)
          })
        }));
      if (!Bt) return gt;
      var Yt = function(tt, rt) {
        return tt ? !0 === tt ? kt.createElement(mt, {
          key: "label-implicit",
          viewBox: rt
        }) : (0, Ut.B)(tt) ? kt.createElement(mt, {
          key: "label-implicit",
          viewBox: rt,
          value: tt
        }) : (0, kt.isValidElement)(tt) ? tt.type === mt ? (0, kt.cloneElement)(tt, {
          key: "label-implicit",
          viewBox: rt
        }) : kt.createElement(mt, {
          key: "label-implicit",
          content: tt,
          viewBox: rt
        }) : Lt()(tt) ? kt.createElement(mt, {
          key: "label-implicit",
          content: tt,
          viewBox: rt
        }) : Dt()(tt) ? kt.createElement(mt, ht({
          viewBox: rt
        }, tt, {
          key: "label-implicit"
        })) : null : null
      }(tt.label, rt || Nt);
      return [Yt].concat(ft(gt))
    }
  },
  9589: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => ct
    });
    var kt = Bt(69),
      St = Bt(8726),
      Nt = Bt.n(St),
      gt = Bt(8383),
      Lt = Bt.n(gt),
      Yt = Bt(8564),
      Dt = Bt.n(Yt),
      dt = Bt(9594),
      xt = Bt.n(dt),
      nt = Bt(9526),
      Ut = Bt(9290),
      Mt = Bt(8738),
      it = Bt(9452);

    function Wt(tt) {
      return Wt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Wt(tt)
    }
    var ft = ["valueAccessor"],
      Kt = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function Zt(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return Xt(tt)
      }(tt) || function(tt) {
        if ("undefined" !== typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || function(tt, rt) {
        if (!tt) return;
        if ("string" === typeof tt) return Xt(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        "Object" === Bt && tt.constructor && (Bt = tt.constructor.name);
        if ("Map" === Bt || "Set" === Bt) return Array.from(tt);
        if ("Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt)) return Xt(tt, rt)
      }(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Xt(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }

    function Qt() {
      return Qt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, Qt.apply(this, arguments)
    }

    function wt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function ht(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? wt(Object(Bt), !0).forEach((function(rt) {
          Ot(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : wt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function Ot(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != Wt(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != Wt(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == Wt(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function jt(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, kt)) {
            if (rt.indexOf(kt) >= 0) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }
    var Pt = function(tt) {
      return Array.isArray(tt.value) ? xt()(tt.value) : tt.value
    };

    function ct(tt) {
      var rt = tt.valueAccessor,
        Bt = void 0 === rt ? Pt : rt,
        St = jt(tt, ft),
        gt = St.data,
        Lt = St.dataKey,
        Yt = St.clockWise,
        Dt = St.id,
        dt = St.textBreakAll,
        xt = jt(St, Kt);
      return gt && gt.length ? kt.createElement(Ut.d, {
        className: "recharts-label-list"
      }, gt.map((function(tt, rt) {
        var St = Nt()(Lt) ? Bt(tt, rt) : (0, it._)(tt && tt.payload, Lt),
          gt = Nt()(Dt) ? {} : {
            id: "".concat(Dt, "-").concat(rt)
          };
        return kt.createElement(nt.d, Qt({}, (0, Mt.e)(tt, !0), xt, gt, {
          parentViewBox: tt.parentViewBox,
          value: St,
          textBreakAll: dt,
          viewBox: nt.d.parseViewBox(Nt()(Yt) ? tt : ht(ht({}, tt), {}, {
            clockWise: Yt
          })),
          key: "label-".concat(rt),
          index: rt
        }))
      }))) : null
    }
    ct.displayName = "LabelList", ct.renderCallByParent = function(tt, rt) {
      var Bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!tt || !tt.children && Bt && !tt.label) return null;
      var St = tt.children,
        Nt = (0, Mt.h)(St, ct).map((function(tt, Bt) {
          return (0, kt.cloneElement)(tt, {
            data: rt,
            key: "labelList-".concat(Bt)
          })
        }));
      return Bt ? [function(tt, rt) {
        return tt ? !0 === tt ? kt.createElement(ct, {
          key: "labelList-implicit",
          data: rt
        }) : kt.isValidElement(tt) || Dt()(tt) ? kt.createElement(ct, {
          key: "labelList-implicit",
          data: rt,
          content: tt
        }) : Lt()(tt) ? kt.createElement(ct, Qt({
          data: rt
        }, tt, {
          key: "labelList-implicit"
        })) : null : null
      }(tt.label, rt)].concat(Zt(Nt)) : Nt
    }
  },
  9362: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Jt
    });
    var kt = Bt(69),
      St = Bt(8564),
      Nt = Bt.n(St),
      gt = Bt(8372),
      Lt = Bt(8733),
      Yt = Bt(9287),
      Dt = Bt(9371),
      dt = Bt(8759);

    function xt(tt) {
      return xt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, xt(tt)
    }

    function nt() {
      return nt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, nt.apply(this, arguments)
    }

    function Ut(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function Mt(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, Xt(kt.key), kt)
      }
    }

    function it(tt, rt, Bt) {
      return rt = ft(rt),
        function(tt, rt) {
          if (rt && ("object" === xt(rt) || "function" === typeof rt)) return rt;
          if (void 0 !== rt) throw new TypeError("Derived constructors may only return object or undefined");
          return function(tt) {
            if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return tt
          }(tt)
        }(tt, Wt() ? Reflect.construct(rt, Bt || [], ft(tt).constructor) : rt.apply(tt, Bt))
    }

    function Wt() {
      try {
        var tt = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (tt) {}
      return (Wt = function() {
        return !!tt
      })()
    }

    function ft(tt) {
      return ft = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, ft(tt)
    }

    function Kt(tt, rt) {
      return Kt = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(tt, rt) {
        return tt.__proto__ = rt, tt
      }, Kt(tt, rt)
    }

    function Zt(tt, rt, Bt) {
      return (rt = Xt(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function Xt(tt) {
      var rt = function(tt, rt) {
        if ("object" != xt(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != xt(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == xt(rt) ? rt : rt + ""
    }
    var Qt = 32,
      wt = function(tt) {
        function rt() {
          return function(tt, rt) {
            if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
          }(this, rt), it(this, rt, arguments)
        }
        return function(tt, rt) {
          if ("function" !== typeof rt && null !== rt) throw new TypeError("Super expression must either be null or a function");
          tt.prototype = Object.create(rt && rt.prototype, {
            constructor: {
              value: tt,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(tt, "prototype", {
            writable: !1
          }), rt && Kt(tt, rt)
        }(rt, tt), Bt = rt, St = [{
          key: "renderIcon",
          value: function(tt) {
            var rt = this.props.inactiveColor,
              Bt = 16,
              St = Qt / 6,
              Nt = Qt / 3,
              gt = tt.inactive ? rt : tt.color;
            if ("plainline" === tt.type) return kt.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: gt,
              strokeDasharray: tt.payload.strokeDasharray,
              x1: 0,
              y1: Bt,
              x2: Qt,
              y2: Bt,
              className: "recharts-legend-icon"
            });
            if ("line" === tt.type) return kt.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: gt,
              d: "M0,".concat(Bt, "h").concat(Nt, "\n            A").concat(St, ",").concat(St, ",0,1,1,").concat(2 * Nt, ",").concat(Bt, "\n            H").concat(Qt, "M").concat(2 * Nt, ",").concat(Bt, "\n            A").concat(St, ",").concat(St, ",0,1,1,").concat(Nt, ",").concat(Bt),
              className: "recharts-legend-icon"
            });
            if ("rect" === tt.type) return kt.createElement("path", {
              stroke: "none",
              fill: gt,
              d: "M0,".concat(4, "h").concat(Qt, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (kt.isValidElement(tt.legendIcon)) {
              var Lt = function(tt) {
                for (var rt = 1; rt < arguments.length; rt++) {
                  var Bt = null != arguments[rt] ? arguments[rt] : {};
                  rt % 2 ? Ut(Object(Bt), !0).forEach((function(rt) {
                    Zt(tt, rt, Bt[rt])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Ut(Object(Bt)).forEach((function(rt) {
                    Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
                  }))
                }
                return tt
              }({}, tt);
              return delete Lt.legendIcon, kt.cloneElement(tt.legendIcon, Lt)
            }
            return kt.createElement(Dt.b, {
              fill: gt,
              cx: Bt,
              cy: Bt,
              size: Qt,
              sizeType: "diameter",
              type: tt.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var tt = this,
              rt = this.props,
              Bt = rt.payload,
              St = rt.iconSize,
              Dt = rt.layout,
              xt = rt.formatter,
              Ut = rt.inactiveColor,
              Mt = {
                x: 0,
                y: 0,
                width: Qt,
                height: Qt
              },
              it = {
                display: "horizontal" === Dt ? "inline-block" : "block",
                marginRight: 10
              },
              Wt = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return Bt.map((function(rt, Bt) {
              var Dt = rt.formatter || xt,
                ft = (0, gt.d)(Zt(Zt({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(Bt), !0), "inactive", rt.inactive));
              if ("none" === rt.type) return null;
              var Kt = Nt()(rt.value) ? null : rt.value;
              (0, Lt.e)(!Nt()(rt.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var Xt = rt.inactive ? Ut : rt.color;
              return kt.createElement("li", nt({
                className: ft,
                style: it,
                key: "legend-item-".concat(Bt)
              }, (0, dt.n)(tt.props, rt, Bt)), kt.createElement(Yt.b, {
                width: St,
                height: St,
                viewBox: Mt,
                style: Wt
              }, tt.renderIcon(rt)), kt.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: Xt
                }
              }, Dt ? Dt(Kt, rt, Bt) : Kt))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var tt = this.props,
              rt = tt.payload,
              Bt = tt.layout,
              St = tt.align;
            if (!rt || !rt.length) return null;
            var Nt = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === Bt ? St : "left"
            };
            return kt.createElement("ul", {
              className: "recharts-default-legend",
              style: Nt
            }, this.renderItems())
          }
        }], St && Mt(Bt.prototype, St), xt && Mt(Bt, xt), Object.defineProperty(Bt, "prototype", {
          writable: !1
        }), Bt;
        var Bt, St, xt
      }(kt.PureComponent);
    Zt(wt, "displayName", "Legend"), Zt(wt, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var ht = Bt(8459),
      Ot = Bt(9306);

    function jt(tt) {
      return jt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, jt(tt)
    }
    var Pt = ["ref"];

    function ct(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function bt(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? ct(Object(Bt), !0).forEach((function(rt) {
          Ct(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : ct(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function mt(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, Vt(kt.key), kt)
      }
    }

    function yt(tt, rt, Bt) {
      return rt = pt(rt),
        function(tt, rt) {
          if (rt && ("object" === jt(rt) || "function" === typeof rt)) return rt;
          if (void 0 !== rt) throw new TypeError("Derived constructors may only return object or undefined");
          return function(tt) {
            if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return tt
          }(tt)
        }(tt, Ft() ? Reflect.construct(rt, Bt || [], pt(tt).constructor) : rt.apply(tt, Bt))
    }

    function Ft() {
      try {
        var tt = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (tt) {}
      return (Ft = function() {
        return !!tt
      })()
    }

    function pt(tt) {
      return pt = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, pt(tt)
    }

    function st(tt, rt) {
      return st = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(tt, rt) {
        return tt.__proto__ = rt, tt
      }, st(tt, rt)
    }

    function Ct(tt, rt, Bt) {
      return (rt = Vt(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function Vt(tt) {
      var rt = function(tt, rt) {
        if ("object" != jt(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != jt(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == jt(rt) ? rt : rt + ""
    }

    function Tt(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, kt)) {
            if (rt.indexOf(kt) >= 0) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }

    function ut(tt) {
      return tt.value
    }
    var Jt = function(tt) {
      function rt() {
        var tt;
        ! function(tt, rt) {
          if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
        }(this, rt);
        for (var Bt = arguments.length, kt = new Array(Bt), St = 0; St < Bt; St++) kt[St] = arguments[St];
        return Ct(tt = yt(this, rt, [].concat(kt)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), tt
      }
      return function(tt, rt) {
        if ("function" !== typeof rt && null !== rt) throw new TypeError("Super expression must either be null or a function");
        tt.prototype = Object.create(rt && rt.prototype, {
          constructor: {
            value: tt,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(tt, "prototype", {
          writable: !1
        }), rt && st(tt, rt)
      }(rt, tt), Bt = rt, Nt = [{
        key: "getWithHeight",
        value: function(tt, rt) {
          var Bt = bt(bt({}, this.defaultProps), tt.props).layout;
          return "vertical" === Bt && (0, ht.C)(tt.props.height) ? {
            height: tt.props.height
          } : "horizontal" === Bt ? {
            width: tt.props.width || rt
          } : null
        }
      }], (St = [{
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
            var tt = this.wrapperNode.getBoundingClientRect();
            return tt.height = this.wrapperNode.offsetHeight, tt.width = this.wrapperNode.offsetWidth, tt
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var tt = this.props.onBBoxUpdate,
            rt = this.getBBox();
          rt ? (Math.abs(rt.width - this.lastBoundingBox.width) > 1 || Math.abs(rt.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = rt.width, this.lastBoundingBox.height = rt.height, tt && tt(rt)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, tt && tt(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? bt({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(tt) {
          var rt, Bt, kt = this.props,
            St = kt.layout,
            Nt = kt.align,
            gt = kt.verticalAlign,
            Lt = kt.margin,
            Yt = kt.chartWidth,
            Dt = kt.chartHeight;
          return tt && (void 0 !== tt.left && null !== tt.left || void 0 !== tt.right && null !== tt.right) || (rt = "center" === Nt && "vertical" === St ? {
            left: ((Yt || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === Nt ? {
            right: Lt && Lt.right || 0
          } : {
            left: Lt && Lt.left || 0
          }), tt && (void 0 !== tt.top && null !== tt.top || void 0 !== tt.bottom && null !== tt.bottom) || (Bt = "middle" === gt ? {
            top: ((Dt || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === gt ? {
            bottom: Lt && Lt.bottom || 0
          } : {
            top: Lt && Lt.top || 0
          }), bt(bt({}, rt), Bt)
        }
      }, {
        key: "render",
        value: function() {
          var tt = this,
            rt = this.props,
            Bt = rt.content,
            St = rt.width,
            Nt = rt.height,
            gt = rt.wrapperStyle,
            Lt = rt.payloadUniqBy,
            Yt = rt.payload,
            Dt = bt(bt({
              position: "absolute",
              width: St || "auto",
              height: Nt || "auto"
            }, this.getDefaultPosition(gt)), gt);
          return kt.createElement("div", {
            className: "recharts-legend-wrapper",
            style: Dt,
            ref: function(rt) {
              tt.wrapperNode = rt
            }
          }, function(tt, rt) {
            if (kt.isValidElement(tt)) return kt.cloneElement(tt, rt);
            if ("function" === typeof tt) return kt.createElement(tt, rt);
            rt.ref;
            var Bt = Tt(rt, Pt);
            return kt.createElement(wt, Bt)
          }(Bt, bt(bt({}, this.props), {}, {
            payload: (0, Ot.d)(Yt, Lt, ut)
          })))
        }
      }]) && mt(Bt.prototype, St), Nt && mt(Bt, Nt), Object.defineProperty(Bt, "prototype", {
        writable: !1
      }), Bt;
      var Bt, St, Nt
    }(kt.PureComponent);
    Ct(Jt, "displayName", "Legend"), Ct(Jt, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  8370: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Wt
    });
    var kt = Bt(8372),
      St = Bt(69),
      Nt = Bt(8378),
      gt = Bt.n(Nt),
      Lt = Bt(8459),
      Yt = Bt(8733),
      Dt = Bt(8738);

    function dt(tt) {
      return dt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, dt(tt)
    }

    function xt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function nt(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? xt(Object(Bt), !0).forEach((function(rt) {
          Ut(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : xt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function Ut(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != dt(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != dt(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == dt(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function Mt(tt, rt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, rt) {
        var Bt = null == tt ? null : "undefined" != typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null != Bt) {
          var kt, St, Nt, gt, Lt = [],
            Yt = !0,
            Dt = !1;
          try {
            if (Nt = (Bt = Bt.call(tt)).next, 0 === rt) {
              if (Object(Bt) !== Bt) return;
              Yt = !1
            } else
              for (; !(Yt = (kt = Nt.call(Bt)).done) && (Lt.push(kt.value), Lt.length !== rt); Yt = !0);
          } catch (tt) {
            Dt = !0, St = tt
          } finally {
            try {
              if (!Yt && null != Bt.return && (gt = Bt.return(), Object(gt) !== gt)) return
            } finally {
              if (Dt) throw St
            }
          }
          return Lt
        }
      }(tt, rt) || function(tt, rt) {
        if (!tt) return;
        if ("string" === typeof tt) return it(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        "Object" === Bt && tt.constructor && (Bt = tt.constructor.name);
        if ("Map" === Bt || "Set" === Bt) return Array.from(tt);
        if ("Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt)) return it(tt, rt)
      }(tt, rt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function it(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }
    var Wt = (0, St.forwardRef)((function(tt, rt) {
      var Bt = tt.aspect,
        Nt = tt.initialDimension,
        dt = void 0 === Nt ? {
          width: -1,
          height: -1
        } : Nt,
        xt = tt.width,
        Ut = void 0 === xt ? "100%" : xt,
        it = tt.height,
        Wt = void 0 === it ? "100%" : it,
        ft = tt.minWidth,
        Kt = void 0 === ft ? 0 : ft,
        Zt = tt.minHeight,
        Xt = tt.maxHeight,
        Qt = tt.children,
        wt = tt.debounce,
        ht = void 0 === wt ? 0 : wt,
        Ot = tt.id,
        jt = tt.className,
        Pt = tt.jK,
        ct = tt.style,
        bt = void 0 === ct ? {} : ct,
        mt = (0, St.useRef)(null),
        yt = (0, St.useRef)();
      yt.current = Pt, (0, St.useImperativeHandle)(rt, (function() {
        return Object.defineProperty(mt.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), mt.current
          },
          configurable: !0
        })
      }));
      var Ft = Mt((0, St.useState)({
          containerWidth: dt.width,
          containerHeight: dt.height
        }), 2),
        pt = Ft[0],
        st = Ft[1],
        Ct = (0, St.useCallback)((function(tt, rt) {
          st((function(Bt) {
            var kt = Math.round(tt),
              St = Math.round(rt);
            return Bt.containerWidth === kt && Bt.containerHeight === St ? Bt : {
              containerWidth: kt,
              containerHeight: St
            }
          }))
        }), []);
      (0, St.useEffect)((function() {
        var tt = function(tt) {
          var rt, Bt = tt[0].contentRect,
            kt = Bt.width,
            St = Bt.height;
          Ct(kt, St), null === (rt = yt.current) || void 0 === rt || rt.call(yt, kt, St)
        };
        ht > 0 && (tt = gt()(tt, ht, {
          trailing: !0,
          leading: !1
        }));
        var rt = new ResizeObserver(tt),
          Bt = mt.current.getBoundingClientRect(),
          kt = Bt.width,
          St = Bt.height;
        return Ct(kt, St), rt.observe(mt.current),
          function() {
            rt.disconnect()
          }
      }), [Ct, ht]);
      var Vt = (0, St.useMemo)((function() {
        var tt = pt.containerWidth,
          rt = pt.containerHeight;
        if (tt < 0 || rt < 0) return null;
        (0, Yt.e)((0, Lt.D)(Ut) || (0, Lt.D)(Wt), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", Ut, Wt), (0, Yt.e)(!Bt || Bt > 0, "The aspect(%s) must be greater than zero.", Bt);
        var kt = (0, Lt.D)(Ut) ? tt : Ut,
          Nt = (0, Lt.D)(Wt) ? rt : Wt;
        Bt && Bt > 0 && (kt ? Nt = kt / Bt : Nt && (kt = Nt * Bt), Xt && Nt > Xt && (Nt = Xt)), (0, Yt.e)(kt > 0 || Nt > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", kt, Nt, Ut, Wt, Kt, Zt, Bt);
        var gt = !Array.isArray(Qt) && (0, Dt.l)(Qt.type).endsWith("Chart");
        return St.Children.map(Qt, (function(tt) {
          return St.isValidElement(tt) ? (0, St.cloneElement)(tt, nt({
            width: kt,
            height: Nt
          }, gt ? {
            style: nt({
              height: "100%",
              width: "100%",
              maxHeight: Nt,
              maxWidth: kt
            }, tt.props.style)
          } : {})) : tt
        }))
      }), [Bt, Qt, Wt, Xt, Zt, Kt, pt, Ut]);
      return St.createElement("div", {
        id: Ot ? "".concat(Ot) : void 0,
        className: (0, kt.d)("recharts-responsive-container", jt),
        style: nt(nt({}, bt), {}, {
          width: Ut,
          height: Wt,
          minWidth: Kt,
          minHeight: Zt,
          maxHeight: Xt
        }),
        ref: mt
      }, Vt)
    }))
  },
  9438: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => At
    });
    var kt = Bt(69),
      St = Bt(8726),
      Nt = Bt.n(St),
      gt = Bt(8372),
      Lt = Bt(8459),
      Yt = Bt(9304),
      Dt = Bt(8738),
      dt = Bt(9445);

    function xt(tt) {
      return xt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, xt(tt)
    }

    function nt(tt, rt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, rt) {
        var Bt = null == tt ? null : "undefined" != typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null != Bt) {
          var kt, St, Nt, gt, Lt = [],
            Yt = !0,
            Dt = !1;
          try {
            if (Nt = (Bt = Bt.call(tt)).next, 0 === rt) {
              if (Object(Bt) !== Bt) return;
              Yt = !1
            } else
              for (; !(Yt = (kt = Nt.call(Bt)).done) && (Lt.push(kt.value), Lt.length !== rt); Yt = !0);
          } catch (tt) {
            Dt = !0, St = tt
          } finally {
            try {
              if (!Yt && null != Bt.return && (gt = Bt.return(), Object(gt) !== gt)) return
            } finally {
              if (Dt) throw St
            }
          }
          return Lt
        }
      }(tt, rt) || function(tt, rt) {
        if (!tt) return;
        if ("string" === typeof tt) return Ut(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        "Object" === Bt && tt.constructor && (Bt = tt.constructor.name);
        if ("Map" === Bt || "Set" === Bt) return Array.from(tt);
        if ("Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt)) return Ut(tt, rt)
      }(tt, rt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ut(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }

    function Mt(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, it(kt.key), kt)
      }
    }

    function it(tt) {
      var rt = function(tt, rt) {
        if ("object" != xt(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != xt(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == xt(rt) ? rt : rt + ""
    }
    var Wt = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      ft = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      Kt = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      Zt = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      Xt = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      Qt = Object.keys(Xt),
      wt = "NaN";
    var ht = function() {
      function tt(rt, Bt) {
        ! function(tt, rt) {
          if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
        }(this, tt), this.num = rt, this.unit = Bt, this.num = rt, this.unit = Bt, Number.isNaN(rt) && (this.unit = ""), "" === Bt || Kt.test(Bt) || (this.num = NaN, this.unit = ""), Qt.includes(Bt) && (this.num = function(tt, rt) {
          return tt * Xt[rt]
        }(rt, Bt), this.unit = "px")
      }
      return rt = tt, kt = [{
        key: "parse",
        value: function(rt) {
          var Bt, kt = nt(null !== (Bt = Zt.exec(rt)) && void 0 !== Bt ? Bt : [], 3),
            St = kt[1],
            Nt = kt[2];
          return new tt(parseFloat(St), null !== Nt && void 0 !== Nt ? Nt : "")
        }
      }], (Bt = [{
        key: "add",
        value: function(rt) {
          return this.unit !== rt.unit ? new tt(NaN, "") : new tt(this.num + rt.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(rt) {
          return this.unit !== rt.unit ? new tt(NaN, "") : new tt(this.num - rt.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(rt) {
          return "" !== this.unit && "" !== rt.unit && this.unit !== rt.unit ? new tt(NaN, "") : new tt(this.num * rt.num, this.unit || rt.unit)
        }
      }, {
        key: "divide",
        value: function(rt) {
          return "" !== this.unit && "" !== rt.unit && this.unit !== rt.unit ? new tt(NaN, "") : new tt(this.num / rt.num, this.unit || rt.unit)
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
      }]) && Mt(rt.prototype, Bt), kt && Mt(rt, kt), Object.defineProperty(rt, "prototype", {
        writable: !1
      }), rt;
      var rt, Bt, kt
    }();

    function Ot(tt) {
      if (tt.includes(wt)) return wt;
      for (var rt = tt; rt.includes("*") || rt.includes("/");) {
        var Bt, kt = nt(null !== (Bt = Wt.exec(rt)) && void 0 !== Bt ? Bt : [], 4),
          St = kt[1],
          Nt = kt[2],
          gt = kt[3],
          Lt = ht.parse(null !== St && void 0 !== St ? St : ""),
          Yt = ht.parse(null !== gt && void 0 !== gt ? gt : ""),
          Dt = "*" === Nt ? Lt.multiply(Yt) : Lt.divide(Yt);
        if (Dt.isNaN()) return wt;
        rt = rt.replace(Wt, Dt.toString())
      }
      for (; rt.includes("+") || /.-\d+(?:\.\d+)?/.test(rt);) {
        var dt, xt = nt(null !== (dt = ft.exec(rt)) && void 0 !== dt ? dt : [], 4),
          Ut = xt[1],
          Mt = xt[2],
          it = xt[3],
          Kt = ht.parse(null !== Ut && void 0 !== Ut ? Ut : ""),
          Zt = ht.parse(null !== it && void 0 !== it ? it : ""),
          Xt = "+" === Mt ? Kt.add(Zt) : Kt.subtract(Zt);
        if (Xt.isNaN()) return wt;
        rt = rt.replace(ft, Xt.toString())
      }
      return rt
    }
    var jt = /\(([^()]*)\)/;

    function Pt(tt) {
      var rt = tt.replace(/\s+/g, "");
      return rt = function(tt) {
        for (var rt = tt; rt.includes("(");) {
          var Bt = nt(jt.exec(rt), 2)[1];
          rt = rt.replace(jt, Ot(Bt))
        }
        return rt
      }(rt), rt = Ot(rt)
    }

    function ct(tt) {
      var rt = function(tt) {
        try {
          return Pt(tt)
        } catch (rt) {
          return wt
        }
      }(tt.slice(5, -1));
      return rt === wt ? "" : rt
    }
    var bt = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      mt = ["dx", "dy", "angle", "className", "breakAll"];

    function yt() {
      return yt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, yt.apply(this, arguments)
    }

    function Ft(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, kt)) {
            if (rt.indexOf(kt) >= 0) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }

    function pt(tt, rt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, rt) {
        var Bt = null == tt ? null : "undefined" != typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null != Bt) {
          var kt, St, Nt, gt, Lt = [],
            Yt = !0,
            Dt = !1;
          try {
            if (Nt = (Bt = Bt.call(tt)).next, 0 === rt) {
              if (Object(Bt) !== Bt) return;
              Yt = !1
            } else
              for (; !(Yt = (kt = Nt.call(Bt)).done) && (Lt.push(kt.value), Lt.length !== rt); Yt = !0);
          } catch (tt) {
            Dt = !0, St = tt
          } finally {
            try {
              if (!Yt && null != Bt.return && (gt = Bt.return(), Object(gt) !== gt)) return
            } finally {
              if (Dt) throw St
            }
          }
          return Lt
        }
      }(tt, rt) || function(tt, rt) {
        if (!tt) return;
        if ("string" === typeof tt) return st(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        "Object" === Bt && tt.constructor && (Bt = tt.constructor.name);
        if ("Map" === Bt || "Set" === Bt) return Array.from(tt);
        if ("Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt)) return st(tt, rt)
      }(tt, rt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function st(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }
    var Ct = /[ \f\n\r\t\v\u2028\u2029]+/,
      Vt = function(tt) {
        var rt = tt.children,
          Bt = tt.breakAll,
          kt = tt.style;
        try {
          var St = [];
          return Nt()(rt) || (St = Bt ? rt.toString().split("") : rt.toString().split(Ct)), {
            wordsWithComputedWidth: St.map((function(tt) {
              return {
                word: tt,
                width: (0, dt.f)(tt, kt).width
              }
            })),
            spaceWidth: Bt ? 0 : (0, dt.f)("\xa0", kt).width
          }
        } catch (gt) {
          return null
        }
      },
      Tt = function(tt) {
        return [{
          words: Nt()(tt) ? [] : tt.toString().split(Ct)
        }]
      },
      ut = function(tt) {
        var rt = tt.width,
          Bt = tt.scaleToFit,
          kt = tt.children,
          St = tt.style,
          Nt = tt.breakAll,
          gt = tt.maxLines;
        if ((rt || Bt) && !Yt.c.isSsr) {
          var Dt = Vt({
            breakAll: Nt,
            children: kt,
            style: St
          });
          return Dt ? function(tt, rt, Bt, kt, St) {
            var Nt = tt.maxLines,
              gt = tt.children,
              Yt = tt.style,
              Dt = tt.breakAll,
              dt = (0, Lt.C)(Nt),
              xt = gt,
              nt = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(tt, rt) {
                  var Nt = rt.word,
                    gt = rt.width,
                    Lt = tt[tt.length - 1];
                  if (Lt && (null == kt || St || Lt.width + gt + Bt < Number(kt))) Lt.words.push(Nt), Lt.width += gt + Bt;
                  else {
                    var Yt = {
                      words: [Nt],
                      width: gt
                    };
                    tt.push(Yt)
                  }
                  return tt
                }), [])
              },
              Ut = nt(rt);
            if (!dt) return Ut;
            for (var Mt, it = function(tt) {
                var rt = xt.slice(0, tt),
                  Bt = Vt({
                    breakAll: Dt,
                    style: Yt,
                    children: rt + "\u2026"
                  }).wordsWithComputedWidth,
                  St = nt(Bt),
                  gt = St.length > Nt || function(tt) {
                    return tt.reduce((function(tt, rt) {
                      return tt.width > rt.width ? tt : rt
                    }))
                  }(St).width > Number(kt);
                return [gt, St]
              }, Wt = 0, ft = xt.length - 1, Kt = 0; Wt <= ft && Kt <= xt.length - 1;) {
              var Zt = Math.floor((Wt + ft) / 2),
                Xt = pt(it(Zt - 1), 2),
                Qt = Xt[0],
                wt = Xt[1],
                ht = pt(it(Zt), 1)[0];
              if (Qt || ht || (Wt = Zt + 1), Qt && ht && (ft = Zt - 1), !Qt && ht) {
                Mt = wt;
                break
              }
              Kt++
            }
            return Mt || Ut
          }({
            breakAll: Nt,
            children: kt,
            maxLines: gt,
            style: St
          }, Dt.wordsWithComputedWidth, Dt.spaceWidth, rt, Bt) : Tt(kt)
        }
        return Tt(kt)
      },
      Jt = "#808080",
      At = function(tt) {
        var rt = tt.x,
          Bt = void 0 === rt ? 0 : rt,
          St = tt.y,
          Nt = void 0 === St ? 0 : St,
          Yt = tt.lineHeight,
          dt = void 0 === Yt ? "1em" : Yt,
          xt = tt.capHeight,
          nt = void 0 === xt ? "0.71em" : xt,
          Ut = tt.scaleToFit,
          Mt = void 0 !== Ut && Ut,
          it = tt.textAnchor,
          Wt = void 0 === it ? "start" : it,
          ft = tt.verticalAnchor,
          Kt = void 0 === ft ? "end" : ft,
          Zt = tt.fill,
          Xt = void 0 === Zt ? Jt : Zt,
          Qt = Ft(tt, bt),
          wt = (0, kt.useMemo)((function() {
            return ut({
              breakAll: Qt.breakAll,
              children: Qt.children,
              maxLines: Qt.maxLines,
              scaleToFit: Mt,
              style: Qt.style,
              width: Qt.width
            })
          }), [Qt.breakAll, Qt.children, Qt.maxLines, Mt, Qt.style, Qt.width]),
          ht = Qt.dx,
          Ot = Qt.dy,
          jt = Qt.angle,
          Pt = Qt.className,
          pt = Qt.breakAll,
          st = Ft(Qt, mt);
        if (!(0, Lt.B)(Bt) || !(0, Lt.B)(Nt)) return null;
        var Ct, Vt = Bt + ((0, Lt.C)(ht) ? ht : 0),
          Tt = Nt + ((0, Lt.C)(Ot) ? Ot : 0);
        switch (Kt) {
          case "start":
            Ct = ct("calc(".concat(nt, ")"));
            break;
          case "middle":
            Ct = ct("calc(".concat((wt.length - 1) / 2, " * -").concat(dt, " + (").concat(nt, " / 2))"));
            break;
          default:
            Ct = ct("calc(".concat(wt.length - 1, " * -").concat(dt, ")"))
        }
        var At = [];
        if (Mt) {
          var qt = wt[0].width,
            zt = Qt.width;
          At.push("scale(".concat(((0, Lt.C)(zt) ? zt / qt : 1) / qt, ")"))
        }
        return jt && At.push("rotate(".concat(jt, ", ").concat(Vt, ", ").concat(Tt, ")")), At.length && (st.transform = At.join(" ")), kt.createElement("text", yt({}, (0, Dt.e)(st, !0), {
          x: Vt,
          y: Tt,
          className: (0, gt.d)("recharts-text", Pt),
          textAnchor: Wt,
          fill: Xt.includes("url") ? Jt : Xt
        }), wt.map((function(tt, rt) {
          var Bt = tt.words.join(pt ? "" : " ");
          return kt.createElement("tspan", {
            x: Vt,
            dy: 0 === rt ? Ct : dt,
            key: "".concat(Bt, "-").concat(rt)
          }, Bt)
        })))
      }
  },
  9298: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Rt
    });
    var kt = Bt(69),
      St = Bt(8833),
      Nt = Bt.n(St),
      gt = Bt(8726),
      Lt = Bt.n(gt),
      Yt = Bt(8372),
      Dt = Bt(8459);

    function dt(tt) {
      return dt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, dt(tt)
    }

    function xt() {
      return xt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, xt.apply(this, arguments)
    }

    function nt(tt, rt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, rt) {
        var Bt = null == tt ? null : "undefined" != typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null != Bt) {
          var kt, St, Nt, gt, Lt = [],
            Yt = !0,
            Dt = !1;
          try {
            if (Nt = (Bt = Bt.call(tt)).next, 0 === rt) {
              if (Object(Bt) !== Bt) return;
              Yt = !1
            } else
              for (; !(Yt = (kt = Nt.call(Bt)).done) && (Lt.push(kt.value), Lt.length !== rt); Yt = !0);
          } catch (tt) {
            Dt = !0, St = tt
          } finally {
            try {
              if (!Yt && null != Bt.return && (gt = Bt.return(), Object(gt) !== gt)) return
            } finally {
              if (Dt) throw St
            }
          }
          return Lt
        }
      }(tt, rt) || function(tt, rt) {
        if (!tt) return;
        if ("string" === typeof tt) return Ut(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        "Object" === Bt && tt.constructor && (Bt = tt.constructor.name);
        if ("Map" === Bt || "Set" === Bt) return Array.from(tt);
        if ("Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt)) return Ut(tt, rt)
      }(tt, rt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ut(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }

    function Mt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function it(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? Mt(Object(Bt), !0).forEach((function(rt) {
          Wt(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Mt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function Wt(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != dt(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != dt(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == dt(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function ft(tt) {
      return Array.isArray(tt) && (0, Dt.B)(tt[0]) && (0, Dt.B)(tt[1]) ? tt.join(" ~ ") : tt
    }
    var Kt = function(tt) {
      var rt = tt.separator,
        Bt = void 0 === rt ? " : " : rt,
        St = tt.contentStyle,
        gt = void 0 === St ? {} : St,
        dt = tt.itemStyle,
        Ut = void 0 === dt ? {} : dt,
        Mt = tt.labelStyle,
        Wt = void 0 === Mt ? {} : Mt,
        Kt = tt.payload,
        Zt = tt.formatter,
        Xt = tt.itemSorter,
        Qt = tt.wrapperClassName,
        wt = tt.labelClassName,
        ht = tt.label,
        Ot = tt.labelFormatter,
        jt = tt.accessibilityLayer,
        Pt = void 0 !== jt && jt,
        ct = it({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, gt),
        bt = it({
          margin: 0
        }, Wt),
        mt = !Lt()(ht),
        yt = mt ? ht : "",
        Ft = (0, Yt.d)("recharts-default-tooltip", Qt),
        pt = (0, Yt.d)("recharts-tooltip-label", wt);
      mt && Ot && void 0 !== Kt && null !== Kt && (yt = Ot(ht, Kt));
      var st = Pt ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return kt.createElement("div", xt({
        className: Ft,
        style: ct
      }, st), kt.createElement("p", {
        className: pt,
        style: bt
      }, kt.isValidElement(yt) ? yt : "".concat(yt)), function() {
        if (Kt && Kt.length) {
          var tt = (Xt ? Nt()(Kt, Xt) : Kt).map((function(tt, rt) {
            if ("none" === tt.type) return null;
            var St = it({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: tt.color || "#000"
              }, Ut),
              Nt = tt.formatter || Zt || ft,
              gt = tt.value,
              Lt = tt.name,
              Yt = gt,
              dt = Lt;
            if (Nt && null != Yt && null != dt) {
              var xt = Nt(gt, Lt, tt, rt, Kt);
              if (Array.isArray(xt)) {
                var Mt = nt(xt, 2);
                Yt = Mt[0], dt = Mt[1]
              } else Yt = xt
            }
            return kt.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(rt),
              style: St
            }, (0, Dt.B)(dt) ? kt.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, dt) : null, (0, Dt.B)(dt) ? kt.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, Bt) : null, kt.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, Yt), kt.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, tt.unit || ""))
          }));
          return kt.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, tt)
        }
        return null
      }())
    };

    function Zt(tt) {
      return Zt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Zt(tt)
    }

    function Xt(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != Zt(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != Zt(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == Zt(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }
    var Qt = "recharts-tooltip-wrapper",
      wt = {
        visibility: "hidden"
      };

    function ht(tt) {
      var rt = tt.coordinate,
        Bt = tt.translateX,
        kt = tt.translateY;
      return (0, Yt.d)(Qt, Xt(Xt(Xt(Xt({}, "".concat(Qt, "-right"), (0, Dt.C)(Bt) && rt && (0, Dt.C)(rt.x) && Bt >= rt.x), "".concat(Qt, "-left"), (0, Dt.C)(Bt) && rt && (0, Dt.C)(rt.x) && Bt < rt.x), "".concat(Qt, "-bottom"), (0, Dt.C)(kt) && rt && (0, Dt.C)(rt.y) && kt >= rt.y), "".concat(Qt, "-top"), (0, Dt.C)(kt) && rt && (0, Dt.C)(rt.y) && kt < rt.y))
    }

    function Ot(tt) {
      var rt = tt.allowEscapeViewBox,
        Bt = tt.coordinate,
        kt = tt.key,
        St = tt.offsetTopLeft,
        Nt = tt.position,
        gt = tt.reverseDirection,
        Lt = tt.tooltipDimension,
        Yt = tt.viewBox,
        dt = tt.viewBoxDimension;
      if (Nt && (0, Dt.C)(Nt[kt])) return Nt[kt];
      var xt = Bt[kt] - Lt - St,
        nt = Bt[kt] + St;
      return rt[kt] ? gt[kt] ? xt : nt : gt[kt] ? xt < Yt[kt] ? Math.max(nt, Yt[kt]) : Math.max(xt, Yt[kt]) : nt + Lt > Yt[kt] + dt ? Math.max(xt, Yt[kt]) : Math.max(nt, Yt[kt])
    }

    function jt(tt) {
      return jt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, jt(tt)
    }

    function Pt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function ct(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? Pt(Object(Bt), !0).forEach((function(rt) {
          st(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Pt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function bt(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, Ct(kt.key), kt)
      }
    }

    function mt(tt, rt, Bt) {
      return rt = Ft(rt),
        function(tt, rt) {
          if (rt && ("object" === jt(rt) || "function" === typeof rt)) return rt;
          if (void 0 !== rt) throw new TypeError("Derived constructors may only return object or undefined");
          return function(tt) {
            if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return tt
          }(tt)
        }(tt, yt() ? Reflect.construct(rt, Bt || [], Ft(tt).constructor) : rt.apply(tt, Bt))
    }

    function yt() {
      try {
        var tt = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (tt) {}
      return (yt = function() {
        return !!tt
      })()
    }

    function Ft(tt) {
      return Ft = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, Ft(tt)
    }

    function pt(tt, rt) {
      return pt = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(tt, rt) {
        return tt.__proto__ = rt, tt
      }, pt(tt, rt)
    }

    function st(tt, rt, Bt) {
      return (rt = Ct(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function Ct(tt) {
      var rt = function(tt, rt) {
        if ("object" != jt(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != jt(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == jt(rt) ? rt : rt + ""
    }
    var Vt = function(tt) {
        function rt() {
          var tt;
          ! function(tt, rt) {
            if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
          }(this, rt);
          for (var Bt = arguments.length, kt = new Array(Bt), St = 0; St < Bt; St++) kt[St] = arguments[St];
          return st(tt = mt(this, rt, [].concat(kt)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), st(tt, "handleKeyDown", (function(rt) {
            var Bt, kt, St, Nt;
            "Escape" === rt.key && tt.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (Bt = null === (kt = tt.props.coordinate) || void 0 === kt ? void 0 : kt.x) && void 0 !== Bt ? Bt : 0,
                y: null !== (St = null === (Nt = tt.props.coordinate) || void 0 === Nt ? void 0 : Nt.y) && void 0 !== St ? St : 0
              }
            })
          })), tt
        }
        return function(tt, rt) {
          if ("function" !== typeof rt && null !== rt) throw new TypeError("Super expression must either be null or a function");
          tt.prototype = Object.create(rt && rt.prototype, {
            constructor: {
              value: tt,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(tt, "prototype", {
            writable: !1
          }), rt && pt(tt, rt)
        }(rt, tt), Bt = rt, (St = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var tt = this.wrapperNode.getBoundingClientRect();
              (Math.abs(tt.width - this.state.lastBoundingBox.width) > 1 || Math.abs(tt.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: tt.width,
                  height: tt.height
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
            var tt, rt;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (tt = this.props.coordinate) || void 0 === tt ? void 0 : tt.x) === this.state.dismissedAtCoordinate.x && (null === (rt = this.props.coordinate) || void 0 === rt ? void 0 : rt.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var tt = this,
              rt = this.props,
              Bt = rt.active,
              St = rt.allowEscapeViewBox,
              Nt = rt.animationDuration,
              gt = rt.animationEasing,
              Lt = rt.children,
              Yt = rt.coordinate,
              Dt = rt.hasPayload,
              dt = rt.isAnimationActive,
              xt = rt.offset,
              nt = rt.position,
              Ut = rt.reverseDirection,
              Mt = rt.useTranslate3d,
              it = rt.viewBox,
              Wt = rt.wrapperStyle,
              ft = function(tt) {
                var rt, Bt, kt = tt.allowEscapeViewBox,
                  St = tt.coordinate,
                  Nt = tt.offsetTopLeft,
                  gt = tt.position,
                  Lt = tt.reverseDirection,
                  Yt = tt.tooltipBox,
                  Dt = tt.useTranslate3d,
                  dt = tt.viewBox;
                return {
                  cssProperties: Yt.height > 0 && Yt.width > 0 && St ? function(tt) {
                    var rt = tt.translateX,
                      Bt = tt.translateY;
                    return {
                      transform: tt.useTranslate3d ? "translate3d(".concat(rt, "px, ").concat(Bt, "px, 0)") : "translate(".concat(rt, "px, ").concat(Bt, "px)")
                    }
                  }({
                    translateX: rt = Ot({
                      allowEscapeViewBox: kt,
                      coordinate: St,
                      key: "x",
                      offsetTopLeft: Nt,
                      position: gt,
                      reverseDirection: Lt,
                      tooltipDimension: Yt.width,
                      viewBox: dt,
                      viewBoxDimension: dt.width
                    }),
                    translateY: Bt = Ot({
                      allowEscapeViewBox: kt,
                      coordinate: St,
                      key: "y",
                      offsetTopLeft: Nt,
                      position: gt,
                      reverseDirection: Lt,
                      tooltipDimension: Yt.height,
                      viewBox: dt,
                      viewBoxDimension: dt.height
                    }),
                    useTranslate3d: Dt
                  }) : wt,
                  cssClasses: ht({
                    translateX: rt,
                    translateY: Bt,
                    coordinate: St
                  })
                }
              }({
                allowEscapeViewBox: St,
                coordinate: Yt,
                offsetTopLeft: xt,
                position: nt,
                reverseDirection: Ut,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: Mt,
                viewBox: it
              }),
              Kt = ft.cssClasses,
              Zt = ft.cssProperties,
              Xt = ct(ct({
                transition: dt && Bt ? "transform ".concat(Nt, "ms ").concat(gt) : void 0
              }, Zt), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && Bt && Dt ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, Wt);
            return kt.createElement("div", {
              tabIndex: -1,
              className: Kt,
              style: Xt,
              ref: function(rt) {
                tt.wrapperNode = rt
              }
            }, Lt)
          }
        }]) && bt(Bt.prototype, St), Nt && bt(Bt, Nt), Object.defineProperty(Bt, "prototype", {
          writable: !1
        }), Bt;
        var Bt, St, Nt
      }(kt.PureComponent),
      Tt = Bt(9304),
      ut = Bt(9306);

    function Jt(tt) {
      return Jt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Jt(tt)
    }

    function At(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function qt(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? At(Object(Bt), !0).forEach((function(rt) {
          vt(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : At(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function zt(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, It(kt.key), kt)
      }
    }

    function lt(tt, rt, Bt) {
      return rt = et(rt),
        function(tt, rt) {
          if (rt && ("object" === Jt(rt) || "function" === typeof rt)) return rt;
          if (void 0 !== rt) throw new TypeError("Derived constructors may only return object or undefined");
          return function(tt) {
            if (void 0 === tt) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return tt
          }(tt)
        }(tt, ot() ? Reflect.construct(rt, Bt || [], et(tt).constructor) : rt.apply(tt, Bt))
    }

    function ot() {
      try {
        var tt = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (tt) {}
      return (ot = function() {
        return !!tt
      })()
    }

    function et(tt) {
      return et = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(tt) {
        return tt.__proto__ || Object.getPrototypeOf(tt)
      }, et(tt)
    }

    function Ht(tt, rt) {
      return Ht = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(tt, rt) {
        return tt.__proto__ = rt, tt
      }, Ht(tt, rt)
    }

    function vt(tt, rt, Bt) {
      return (rt = It(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function It(tt) {
      var rt = function(tt, rt) {
        if ("object" != Jt(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != Jt(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == Jt(rt) ? rt : rt + ""
    }

    function Gt(tt) {
      return tt.dataKey
    }
    var Rt = function(tt) {
      function rt() {
        return function(tt, rt) {
          if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
        }(this, rt), lt(this, rt, arguments)
      }
      return function(tt, rt) {
        if ("function" !== typeof rt && null !== rt) throw new TypeError("Super expression must either be null or a function");
        tt.prototype = Object.create(rt && rt.prototype, {
          constructor: {
            value: tt,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(tt, "prototype", {
          writable: !1
        }), rt && Ht(tt, rt)
      }(rt, tt), Bt = rt, (St = [{
        key: "render",
        value: function() {
          var tt = this,
            rt = this.props,
            Bt = rt.active,
            St = rt.allowEscapeViewBox,
            Nt = rt.animationDuration,
            gt = rt.animationEasing,
            Lt = rt.content,
            Yt = rt.coordinate,
            Dt = rt.filterNull,
            dt = rt.isAnimationActive,
            xt = rt.offset,
            nt = rt.payload,
            Ut = rt.payloadUniqBy,
            Mt = rt.position,
            it = rt.reverseDirection,
            Wt = rt.useTranslate3d,
            ft = rt.viewBox,
            Zt = rt.wrapperStyle,
            Xt = null !== nt && void 0 !== nt ? nt : [];
          Dt && Xt.length && (Xt = (0, ut.d)(nt.filter((function(rt) {
            return null != rt.value && (!0 !== rt.hide || tt.props.includeHidden)
          })), Ut, Gt));
          var Qt = Xt.length > 0;
          return kt.createElement(Vt, {
            allowEscapeViewBox: St,
            animationDuration: Nt,
            animationEasing: gt,
            isAnimationActive: dt,
            active: Bt,
            coordinate: Yt,
            hasPayload: Qt,
            offset: xt,
            position: Mt,
            reverseDirection: it,
            useTranslate3d: Wt,
            viewBox: ft,
            wrapperStyle: Zt
          }, function(tt, rt) {
            return kt.isValidElement(tt) ? kt.cloneElement(tt, rt) : "function" === typeof tt ? kt.createElement(tt, rt) : kt.createElement(Kt, rt)
          }(Lt, qt(qt({}, this.props), {}, {
            payload: Xt
          })))
        }
      }]) && zt(Bt.prototype, St), Nt && zt(Bt, Nt), Object.defineProperty(Bt, "prototype", {
        writable: !1
      }), Bt;
      var Bt, St, Nt
    }(kt.PureComponent);
    vt(Rt, "displayName", "Tooltip"), vt(Rt, "defaultProps", {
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
      isAnimationActive: !Tt.c.isSsr,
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
  9290: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Dt
    });
    var kt = Bt(69),
      St = Bt(8372),
      Nt = Bt(8738),
      gt = ["children", "className"];

    function Lt() {
      return Lt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, Lt.apply(this, arguments)
    }

    function Yt(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, kt)) {
            if (rt.indexOf(kt) >= 0) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }
    var Dt = kt.forwardRef((function(tt, rt) {
      var Bt = tt.children,
        Dt = tt.className,
        dt = Yt(tt, gt),
        xt = (0, St.d)("recharts-layer", Dt);
      return kt.createElement("g", Lt({
        className: xt
      }, (0, Nt.e)(dt, !0), {
        ref: rt
      }), Bt)
    }))
  },
  9287: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Dt
    });
    var kt = Bt(69),
      St = Bt(8372),
      Nt = Bt(8738),
      gt = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function Lt() {
      return Lt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, Lt.apply(this, arguments)
    }

    function Yt(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, kt)) {
            if (rt.indexOf(kt) >= 0) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }

    function Dt(tt) {
      var rt = tt.children,
        Bt = tt.width,
        Dt = tt.height,
        dt = tt.viewBox,
        xt = tt.className,
        nt = tt.style,
        Ut = tt.title,
        Mt = tt.desc,
        it = Yt(tt, gt),
        Wt = dt || {
          width: Bt,
          height: Dt,
          x: 0,
          y: 0
        },
        ft = (0, St.d)("recharts-surface", xt);
      return kt.createElement("svg", Lt({}, (0, Nt.e)(it, !0, "svg"), {
        className: ft,
        width: Bt,
        height: Dt,
        style: nt,
        viewBox: "".concat(Wt.x, " ").concat(Wt.y, " ").concat(Wt.width, " ").concat(Wt.height)
      }), kt.createElement("title", null, Ut), kt.createElement("desc", null, Mt), rt)
    }
  },
  9646: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Zt,
      e: () => wt,
      i: () => bt,
      m: () => ct,
      o: () => Xt,
      q: () => Pt,
      s: () => jt,
      w: () => Qt,
      x: () => Ot,
      z: () => ht
    });
    var kt = Bt(69),
      St = Bt(9283),
      Nt = Bt(9654),
      gt = Bt.n(Nt),
      Lt = Bt(9557),
      Yt = Bt.n(Lt),
      Dt = Bt(8520),
      dt = Bt.n(Dt)()((function(tt) {
        return {
          x: tt.left,
          y: tt.top,
          width: tt.width,
          height: tt.height
        }
      }), (function(tt) {
        return ["l", tt.left, "t", tt.top, "w", tt.width, "h", tt.height].join("")
      })),
      xt = Bt(8459);
    var nt = (0, kt.createContext)(void 0),
      Ut = (0, kt.createContext)(void 0),
      Mt = (0, kt.createContext)(void 0),
      it = (0, kt.createContext)({}),
      Wt = (0, kt.createContext)(void 0),
      ft = (0, kt.createContext)(0),
      Kt = (0, kt.createContext)(0),
      Zt = function(tt) {
        var rt = tt.state,
          Bt = rt.xAxisMap,
          St = rt.yAxisMap,
          Nt = rt.offset,
          gt = tt.clipPathId,
          Lt = tt.children,
          Yt = tt.width,
          Dt = tt.height,
          xt = dt(Nt);
        return kt.createElement(nt.Provider, {
          value: Bt
        }, kt.createElement(Ut.Provider, {
          value: St
        }, kt.createElement(it.Provider, {
          value: Nt
        }, kt.createElement(Mt.Provider, {
          value: xt
        }, kt.createElement(Wt.Provider, {
          value: gt
        }, kt.createElement(ft.Provider, {
          value: Dt
        }, kt.createElement(Kt.Provider, {
          value: Yt
        }, Lt)))))))
      },
      Xt = function() {
        return (0, kt.useContext)(Wt)
      };
    var Qt = function(tt) {
        var rt = (0, kt.useContext)(nt);
        null == rt && (0, St.e)(!1);
        var Bt = rt[tt];
        return null == Bt && (0, St.e)(!1), Bt
      },
      wt = function() {
        var tt = (0, kt.useContext)(nt);
        return (0, xt.i)(tt)
      },
      ht = function() {
        var tt = (0, kt.useContext)(Ut);
        return gt()(tt, (function(tt) {
          return Yt()(tt.domain, Number.isFinite)
        })) || (0, xt.i)(tt)
      },
      Ot = function(tt) {
        var rt = (0, kt.useContext)(Ut);
        null == rt && (0, St.e)(!1);
        var Bt = rt[tt];
        return null == Bt && (0, St.e)(!1), Bt
      },
      jt = function() {
        return (0, kt.useContext)(Mt)
      },
      Pt = function() {
        return (0, kt.useContext)(it)
      },
      ct = function() {
        return (0, kt.useContext)(Kt)
      },
      bt = function() {
        return (0, kt.useContext)(ft)
      }
  },
  9679: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Gt
    });
    var kt = Bt(69);

    function St() {}

    function Nt(tt, rt, Bt) {
      tt._context.bezierCurveTo((2 * tt._x0 + tt._x1) / 3, (2 * tt._y0 + tt._y1) / 3, (tt._x0 + 2 * tt._x1) / 3, (tt._y0 + 2 * tt._y1) / 3, (tt._x0 + 4 * tt._x1 + rt) / 6, (tt._y0 + 4 * tt._y1 + Bt) / 6)
    }

    function gt(tt) {
      this._context = tt
    }

    function Lt(tt) {
      this._context = tt
    }

    function Yt(tt) {
      this._context = tt
    }
    gt.prototype = {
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
            Nt(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(tt, rt) {
        switch (tt = +tt, rt = +rt, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(tt, rt) : this._context.moveTo(tt, rt);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            Nt(this, tt, rt)
        }
        this._x0 = this._x1, this._x1 = tt, this._y0 = this._y1, this._y1 = rt
      }
    }, Lt.prototype = {
      areaStart: St,
      areaEnd: St,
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
      point: function(tt, rt) {
        switch (tt = +tt, rt = +rt, this._point) {
          case 0:
            this._point = 1, this._x2 = tt, this._y2 = rt;
            break;
          case 1:
            this._point = 2, this._x3 = tt, this._y3 = rt;
            break;
          case 2:
            this._point = 3, this._x4 = tt, this._y4 = rt, this._context.moveTo((this._x0 + 4 * this._x1 + tt) / 6, (this._y0 + 4 * this._y1 + rt) / 6);
            break;
          default:
            Nt(this, tt, rt)
        }
        this._x0 = this._x1, this._x1 = tt, this._y0 = this._y1, this._y1 = rt
      }
    }, Yt.prototype = {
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
      point: function(tt, rt) {
        switch (tt = +tt, rt = +rt, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var Bt = (this._x0 + 4 * this._x1 + tt) / 6,
              kt = (this._y0 + 4 * this._y1 + rt) / 6;
            this._line ? this._context.lineTo(Bt, kt) : this._context.moveTo(Bt, kt);
            break;
          case 3:
            this._point = 4;
          default:
            Nt(this, tt, rt)
        }
        this._x0 = this._x1, this._x1 = tt, this._y0 = this._y1, this._y1 = rt
      }
    };
    class Dt {
      constructor(tt, rt) {
        this._context = tt, this._x = rt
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
      point(tt, rt) {
        switch (tt = +tt, rt = +rt, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(tt, rt) : this._context.moveTo(tt, rt);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + tt) / 2, this._y0, this._x0, rt, tt, rt) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + rt) / 2, tt, this._y0, tt, rt)
        }
        this._x0 = tt, this._y0 = rt
      }
    }

    function dt(tt) {
      this._context = tt
    }

    function xt(tt) {
      this._context = tt
    }

    function nt(tt) {
      return new xt(tt)
    }

    function Ut(tt) {
      return tt < 0 ? -1 : 1
    }

    function Mt(tt, rt, Bt) {
      var kt = tt._x1 - tt._x0,
        St = rt - tt._x1,
        Nt = (tt._y1 - tt._y0) / (kt || St < 0 && -0),
        gt = (Bt - tt._y1) / (St || kt < 0 && -0),
        Lt = (Nt * St + gt * kt) / (kt + St);
      return (Ut(Nt) + Ut(gt)) * Math.min(Math.abs(Nt), Math.abs(gt), .5 * Math.abs(Lt)) || 0
    }

    function it(tt, rt) {
      var Bt = tt._x1 - tt._x0;
      return Bt ? (3 * (tt._y1 - tt._y0) / Bt - rt) / 2 : rt
    }

    function Wt(tt, rt, Bt) {
      var kt = tt._x0,
        St = tt._y0,
        Nt = tt._x1,
        gt = tt._y1,
        Lt = (Nt - kt) / 3;
      tt._context.bezierCurveTo(kt + Lt, St + Lt * rt, Nt - Lt, gt - Lt * Bt, Nt, gt)
    }

    function ft(tt) {
      this._context = tt
    }

    function Kt(tt) {
      this._context = new Zt(tt)
    }

    function Zt(tt) {
      this._context = tt
    }

    function Xt(tt) {
      this._context = tt
    }

    function Qt(tt) {
      var rt, Bt, kt = tt.length - 1,
        St = new Array(kt),
        Nt = new Array(kt),
        gt = new Array(kt);
      for (St[0] = 0, Nt[0] = 2, gt[0] = tt[0] + 2 * tt[1], rt = 1; rt < kt - 1; ++rt) St[rt] = 1, Nt[rt] = 4, gt[rt] = 4 * tt[rt] + 2 * tt[rt + 1];
      for (St[kt - 1] = 2, Nt[kt - 1] = 7, gt[kt - 1] = 8 * tt[kt - 1] + tt[kt], rt = 1; rt < kt; ++rt) Bt = St[rt] / Nt[rt - 1], Nt[rt] -= Bt, gt[rt] -= Bt * gt[rt - 1];
      for (St[kt - 1] = gt[kt - 1] / Nt[kt - 1], rt = kt - 2; rt >= 0; --rt) St[rt] = (gt[rt] - St[rt + 1]) / Nt[rt];
      for (Nt[kt - 1] = (tt[kt] + St[kt - 1]) / 2, rt = 0; rt < kt - 1; ++rt) Nt[rt] = 2 * tt[rt + 1] - St[rt + 1];
      return [St, Nt]
    }

    function wt(tt, rt) {
      this._context = tt, this._t = rt
    }
    dt.prototype = {
      areaStart: St,
      areaEnd: St,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(tt, rt) {
        tt = +tt, rt = +rt, this._point ? this._context.lineTo(tt, rt) : (this._point = 1, this._context.moveTo(tt, rt))
      }
    }, xt.prototype = {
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
      point: function(tt, rt) {
        switch (tt = +tt, rt = +rt, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(tt, rt) : this._context.moveTo(tt, rt);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(tt, rt)
        }
      }
    }, ft.prototype = {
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
            Wt(this, this._t0, it(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(tt, rt) {
        var Bt = NaN;
        if (rt = +rt, (tt = +tt) !== this._x1 || rt !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(tt, rt) : this._context.moveTo(tt, rt);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, Wt(this, it(this, Bt = Mt(this, tt, rt)), Bt);
              break;
            default:
              Wt(this, this._t0, Bt = Mt(this, tt, rt))
          }
          this._x0 = this._x1, this._x1 = tt, this._y0 = this._y1, this._y1 = rt, this._t0 = Bt
        }
      }
    }, (Kt.prototype = Object.create(ft.prototype)).point = function(tt, rt) {
      ft.prototype.point.call(this, rt, tt)
    }, Zt.prototype = {
      moveTo: function(tt, rt) {
        this._context.moveTo(rt, tt)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(tt, rt) {
        this._context.lineTo(rt, tt)
      },
      bezierCurveTo: function(tt, rt, Bt, kt, St, Nt) {
        this._context.bezierCurveTo(rt, tt, kt, Bt, Nt, St)
      }
    }, Xt.prototype = {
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
        var tt = this._x,
          rt = this._y,
          Bt = tt.length;
        if (Bt)
          if (this._line ? this._context.lineTo(tt[0], rt[0]) : this._context.moveTo(tt[0], rt[0]), 2 === Bt) this._context.lineTo(tt[1], rt[1]);
          else
            for (var kt = Qt(tt), St = Qt(rt), Nt = 0, gt = 1; gt < Bt; ++Nt, ++gt) this._context.bezierCurveTo(kt[0][Nt], St[0][Nt], kt[1][Nt], St[1][Nt], tt[gt], rt[gt]);
        (this._line || 0 !== this._line && 1 === Bt) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(tt, rt) {
        this._x.push(+tt), this._y.push(+rt)
      }
    }, wt.prototype = {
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
      point: function(tt, rt) {
        switch (tt = +tt, rt = +rt, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(tt, rt) : this._context.moveTo(tt, rt);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, rt), this._context.lineTo(tt, rt);
            else {
              var Bt = this._x * (1 - this._t) + tt * this._t;
              this._context.lineTo(Bt, this._y), this._context.lineTo(Bt, rt)
            }
        }
        this._x = tt, this._y = rt
      }
    };
    var ht = Bt(9517),
      Ot = Bt(9411),
      jt = Bt(9418);

    function Pt(tt) {
      return tt[0]
    }

    function ct(tt) {
      return tt[1]
    }

    function bt(tt, rt) {
      var Bt = (0, Ot.b)(!0),
        kt = null,
        St = nt,
        Nt = null,
        gt = (0, jt.d)(Lt);

      function Lt(Lt) {
        var Yt, Dt, dt, xt = (Lt = (0, ht.e)(Lt)).length,
          nt = !1;
        for (null == kt && (Nt = St(dt = gt())), Yt = 0; Yt <= xt; ++Yt) !(Yt < xt && Bt(Dt = Lt[Yt], Yt, Lt)) === nt && ((nt = !nt) ? Nt.lineStart() : Nt.lineEnd()), nt && Nt.point(+tt(Dt, Yt, Lt), +rt(Dt, Yt, Lt));
        if (dt) return Nt = null, dt + "" || null
      }
      return tt = "function" === typeof tt ? tt : void 0 === tt ? Pt : (0, Ot.b)(tt), rt = "function" === typeof rt ? rt : void 0 === rt ? ct : (0, Ot.b)(rt), Lt.x = function(rt) {
        return arguments.length ? (tt = "function" === typeof rt ? rt : (0, Ot.b)(+rt), Lt) : tt
      }, Lt.y = function(tt) {
        return arguments.length ? (rt = "function" === typeof tt ? tt : (0, Ot.b)(+tt), Lt) : rt
      }, Lt.defined = function(tt) {
        return arguments.length ? (Bt = "function" === typeof tt ? tt : (0, Ot.b)(!!tt), Lt) : Bt
      }, Lt.curve = function(tt) {
        return arguments.length ? (St = tt, null != kt && (Nt = St(kt)), Lt) : St
      }, Lt.context = function(tt) {
        return arguments.length ? (null == tt ? kt = Nt = null : Nt = St(kt = tt), Lt) : kt
      }, Lt
    }

    function mt(tt, rt, Bt) {
      var kt = null,
        St = (0, Ot.b)(!0),
        Nt = null,
        gt = nt,
        Lt = null,
        Yt = (0, jt.d)(Dt);

      function Dt(Dt) {
        var dt, xt, nt, Ut, Mt, it = (Dt = (0, ht.e)(Dt)).length,
          Wt = !1,
          ft = new Array(it),
          Kt = new Array(it);
        for (null == Nt && (Lt = gt(Mt = Yt())), dt = 0; dt <= it; ++dt) {
          if (!(dt < it && St(Ut = Dt[dt], dt, Dt)) === Wt)
            if (Wt = !Wt) xt = dt, Lt.areaStart(), Lt.lineStart();
            else {
              for (Lt.lineEnd(), Lt.lineStart(), nt = dt - 1; nt >= xt; --nt) Lt.point(ft[nt], Kt[nt]);
              Lt.lineEnd(), Lt.areaEnd()
            } Wt && (ft[dt] = +tt(Ut, dt, Dt), Kt[dt] = +rt(Ut, dt, Dt), Lt.point(kt ? +kt(Ut, dt, Dt) : ft[dt], Bt ? +Bt(Ut, dt, Dt) : Kt[dt]))
        }
        if (Mt) return Lt = null, Mt + "" || null
      }

      function dt() {
        return bt().defined(St).curve(gt).context(Nt)
      }
      return tt = "function" === typeof tt ? tt : void 0 === tt ? Pt : (0, Ot.b)(+tt), rt = "function" === typeof rt ? rt : void 0 === rt ? (0, Ot.b)(0) : (0, Ot.b)(+rt), Bt = "function" === typeof Bt ? Bt : void 0 === Bt ? ct : (0, Ot.b)(+Bt), Dt.x = function(rt) {
        return arguments.length ? (tt = "function" === typeof rt ? rt : (0, Ot.b)(+rt), kt = null, Dt) : tt
      }, Dt.x0 = function(rt) {
        return arguments.length ? (tt = "function" === typeof rt ? rt : (0, Ot.b)(+rt), Dt) : tt
      }, Dt.x1 = function(tt) {
        return arguments.length ? (kt = null == tt ? null : "function" === typeof tt ? tt : (0, Ot.b)(+tt), Dt) : kt
      }, Dt.y = function(tt) {
        return arguments.length ? (rt = "function" === typeof tt ? tt : (0, Ot.b)(+tt), Bt = null, Dt) : rt
      }, Dt.y0 = function(tt) {
        return arguments.length ? (rt = "function" === typeof tt ? tt : (0, Ot.b)(+tt), Dt) : rt
      }, Dt.y1 = function(tt) {
        return arguments.length ? (Bt = null == tt ? null : "function" === typeof tt ? tt : (0, Ot.b)(+tt), Dt) : Bt
      }, Dt.lineX0 = Dt.lineY0 = function() {
        return dt().x(tt).y(rt)
      }, Dt.lineY1 = function() {
        return dt().x(tt).y(Bt)
      }, Dt.lineX1 = function() {
        return dt().x(kt).y(rt)
      }, Dt.defined = function(tt) {
        return arguments.length ? (St = "function" === typeof tt ? tt : (0, Ot.b)(!!tt), Dt) : St
      }, Dt.curve = function(tt) {
        return arguments.length ? (gt = tt, null != Nt && (Lt = gt(Nt)), Dt) : gt
      }, Dt.context = function(tt) {
        return arguments.length ? (null == tt ? Nt = Lt = null : Lt = gt(Nt = tt), Dt) : Nt
      }, Dt
    }
    var yt = Bt(9375),
      Ft = Bt.n(yt),
      pt = Bt(8564),
      st = Bt.n(pt),
      Ct = Bt(8372),
      Vt = Bt(8759),
      Tt = Bt(8738),
      ut = Bt(8459);

    function Jt(tt) {
      return Jt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Jt(tt)
    }

    function At() {
      return At = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, At.apply(this, arguments)
    }

    function qt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function zt(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? qt(Object(Bt), !0).forEach((function(rt) {
          lt(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : qt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function lt(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != Jt(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != Jt(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == Jt(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }
    var ot = {
        curveBasisClosed: function(tt) {
          return new Lt(tt)
        },
        curveBasisOpen: function(tt) {
          return new Yt(tt)
        },
        curveBasis: function(tt) {
          return new gt(tt)
        },
        curveBumpX: function(tt) {
          return new Dt(tt, !0)
        },
        curveBumpY: function(tt) {
          return new Dt(tt, !1)
        },
        curveLinearClosed: function(tt) {
          return new dt(tt)
        },
        curveLinear: nt,
        curveMonotoneX: function(tt) {
          return new ft(tt)
        },
        curveMonotoneY: function(tt) {
          return new Kt(tt)
        },
        curveNatural: function(tt) {
          return new Xt(tt)
        },
        curveStep: function(tt) {
          return new wt(tt, .5)
        },
        curveStepAfter: function(tt) {
          return new wt(tt, 1)
        },
        curveStepBefore: function(tt) {
          return new wt(tt, 0)
        }
      },
      et = function(tt) {
        return tt.x === +tt.x && tt.y === +tt.y
      },
      Ht = function(tt) {
        return tt.x
      },
      vt = function(tt) {
        return tt.y
      },
      It = function(tt) {
        var rt, Bt = tt.type,
          kt = void 0 === Bt ? "linear" : Bt,
          St = tt.points,
          Nt = void 0 === St ? [] : St,
          gt = tt.baseLine,
          Lt = tt.layout,
          Yt = tt.connectNulls,
          Dt = void 0 !== Yt && Yt,
          dt = function(tt, rt) {
            if (st()(tt)) return tt;
            var Bt = "curve".concat(Ft()(tt));
            return "curveMonotone" !== Bt && "curveBump" !== Bt || !rt ? ot[Bt] || nt : ot["".concat(Bt).concat("vertical" === rt ? "Y" : "X")]
          }(kt, Lt),
          xt = Dt ? Nt.filter((function(tt) {
            return et(tt)
          })) : Nt;
        if (Array.isArray(gt)) {
          var Ut = Dt ? gt.filter((function(tt) {
              return et(tt)
            })) : gt,
            Mt = xt.map((function(tt, rt) {
              return zt(zt({}, tt), {}, {
                base: Ut[rt]
              })
            }));
          return (rt = "vertical" === Lt ? mt().y(vt).x1(Ht).x0((function(tt) {
            return tt.base.x
          })) : mt().x(Ht).y1(vt).y0((function(tt) {
            return tt.base.y
          }))).defined(et).curve(dt), rt(Mt)
        }
        return (rt = "vertical" === Lt && (0, ut.C)(gt) ? mt().y(vt).x1(Ht).x0(gt) : (0, ut.C)(gt) ? mt().x(Ht).y1(vt).y0(gt) : bt().x(Ht).y(vt)).defined(et).curve(dt), rt(xt)
      },
      Gt = function(tt) {
        var rt = tt.className,
          Bt = tt.points,
          St = tt.path,
          Nt = tt.pathRef;
        if ((!Bt || !Bt.length) && !St) return null;
        var gt = Bt && Bt.length ? It(tt) : St;
        return kt.createElement("path", At({}, (0, Tt.e)(tt, !1), (0, Vt.m)(tt), {
          className: (0, Ct.d)("recharts-curve", rt),
          d: gt,
          ref: Nt
        }))
      }
  },
  9421: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Yt
    });
    var kt = Bt(69),
      St = Bt(8372),
      Nt = Bt(8759),
      gt = Bt(8738);

    function Lt() {
      return Lt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, Lt.apply(this, arguments)
    }
    var Yt = function(tt) {
      var rt = tt.cx,
        Bt = tt.cy,
        Yt = tt.r,
        Dt = tt.className,
        dt = (0, St.d)("recharts-dot", Dt);
      return rt === +rt && Bt === +Bt && Yt === +Yt ? kt.createElement("circle", Lt({}, (0, gt.e)(tt, !1), (0, Nt.m)(tt), {
        className: dt,
        cx: rt,
        cy: Bt,
        r: Yt
      })) : null
    }
  },
  9430: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => ft,
      f: () => it
    });
    var kt = Bt(69),
      St = Bt(8372),
      Nt = Bt(9432),
      gt = Bt(8738);

    function Lt(tt) {
      return Lt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Lt(tt)
    }

    function Yt() {
      return Yt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, Yt.apply(this, arguments)
    }

    function Dt(tt, rt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, rt) {
        var Bt = null == tt ? null : "undefined" != typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null != Bt) {
          var kt, St, Nt, gt, Lt = [],
            Yt = !0,
            Dt = !1;
          try {
            if (Nt = (Bt = Bt.call(tt)).next, 0 === rt) {
              if (Object(Bt) !== Bt) return;
              Yt = !1
            } else
              for (; !(Yt = (kt = Nt.call(Bt)).done) && (Lt.push(kt.value), Lt.length !== rt); Yt = !0);
          } catch (tt) {
            Dt = !0, St = tt
          } finally {
            try {
              if (!Yt && null != Bt.return && (gt = Bt.return(), Object(gt) !== gt)) return
            } finally {
              if (Dt) throw St
            }
          }
          return Lt
        }
      }(tt, rt) || function(tt, rt) {
        if (!tt) return;
        if ("string" === typeof tt) return dt(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        "Object" === Bt && tt.constructor && (Bt = tt.constructor.name);
        if ("Map" === Bt || "Set" === Bt) return Array.from(tt);
        if ("Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt)) return dt(tt, rt)
      }(tt, rt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dt(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }

    function xt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function nt(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? xt(Object(Bt), !0).forEach((function(rt) {
          Ut(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : xt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function Ut(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != Lt(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != Lt(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == Lt(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }
    var Mt = function(tt, rt, Bt, kt, St) {
        var Nt, gt = Math.min(Math.abs(Bt) / 2, Math.abs(kt) / 2),
          Lt = kt >= 0 ? 1 : -1,
          Yt = Bt >= 0 ? 1 : -1,
          Dt = kt >= 0 && Bt >= 0 || kt < 0 && Bt < 0 ? 1 : 0;
        if (gt > 0 && St instanceof Array) {
          for (var dt = [0, 0, 0, 0], xt = 0; xt < 4; xt++) dt[xt] = St[xt] > gt ? gt : St[xt];
          Nt = "M".concat(tt, ",").concat(rt + Lt * dt[0]), dt[0] > 0 && (Nt += "A ".concat(dt[0], ",").concat(dt[0], ",0,0,").concat(Dt, ",").concat(tt + Yt * dt[0], ",").concat(rt)), Nt += "L ".concat(tt + Bt - Yt * dt[1], ",").concat(rt), dt[1] > 0 && (Nt += "A ".concat(dt[1], ",").concat(dt[1], ",0,0,").concat(Dt, ",\n        ").concat(tt + Bt, ",").concat(rt + Lt * dt[1])), Nt += "L ".concat(tt + Bt, ",").concat(rt + kt - Lt * dt[2]), dt[2] > 0 && (Nt += "A ".concat(dt[2], ",").concat(dt[2], ",0,0,").concat(Dt, ",\n        ").concat(tt + Bt - Yt * dt[2], ",").concat(rt + kt)), Nt += "L ".concat(tt + Yt * dt[3], ",").concat(rt + kt), dt[3] > 0 && (Nt += "A ".concat(dt[3], ",").concat(dt[3], ",0,0,").concat(Dt, ",\n        ").concat(tt, ",").concat(rt + kt - Lt * dt[3])), Nt += "Z"
        } else if (gt > 0 && St === +St && St > 0) {
          var nt = Math.min(gt, St);
          Nt = "M ".concat(tt, ",").concat(rt + Lt * nt, "\n            A ").concat(nt, ",").concat(nt, ",0,0,").concat(Dt, ",").concat(tt + Yt * nt, ",").concat(rt, "\n            L ").concat(tt + Bt - Yt * nt, ",").concat(rt, "\n            A ").concat(nt, ",").concat(nt, ",0,0,").concat(Dt, ",").concat(tt + Bt, ",").concat(rt + Lt * nt, "\n            L ").concat(tt + Bt, ",").concat(rt + kt - Lt * nt, "\n            A ").concat(nt, ",").concat(nt, ",0,0,").concat(Dt, ",").concat(tt + Bt - Yt * nt, ",").concat(rt + kt, "\n            L ").concat(tt + Yt * nt, ",").concat(rt + kt, "\n            A ").concat(nt, ",").concat(nt, ",0,0,").concat(Dt, ",").concat(tt, ",").concat(rt + kt - Lt * nt, " Z")
        } else Nt = "M ".concat(tt, ",").concat(rt, " h ").concat(Bt, " v ").concat(kt, " h ").concat(-Bt, " Z");
        return Nt
      },
      it = function(tt, rt) {
        if (!tt || !rt) return !1;
        var Bt = tt.x,
          kt = tt.y,
          St = rt.x,
          Nt = rt.y,
          gt = rt.width,
          Lt = rt.height;
        if (Math.abs(gt) > 0 && Math.abs(Lt) > 0) {
          var Yt = Math.min(St, St + gt),
            Dt = Math.max(St, St + gt),
            dt = Math.min(Nt, Nt + Lt),
            xt = Math.max(Nt, Nt + Lt);
          return Bt >= Yt && Bt <= Dt && kt >= dt && kt <= xt
        }
        return !1
      },
      Wt = {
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
      ft = function(tt) {
        var rt = nt(nt({}, Wt), tt),
          Bt = (0, kt.useRef)(),
          Lt = Dt((0, kt.useState)(-1), 2),
          dt = Lt[0],
          xt = Lt[1];
        (0, kt.useEffect)((function() {
          if (Bt.current && Bt.current.getTotalLength) try {
            var tt = Bt.current.getTotalLength();
            tt && xt(tt)
          } catch (rt) {}
        }), []);
        var Ut = rt.x,
          it = rt.y,
          ft = rt.width,
          Kt = rt.height,
          Zt = rt.radius,
          Xt = rt.className,
          Qt = rt.animationEasing,
          wt = rt.animationDuration,
          ht = rt.animationBegin,
          Ot = rt.isAnimationActive,
          jt = rt.isUpdateAnimationActive;
        if (Ut !== +Ut || it !== +it || ft !== +ft || Kt !== +Kt || 0 === ft || 0 === Kt) return null;
        var Pt = (0, St.d)("recharts-rectangle", Xt);
        return jt ? kt.createElement(Nt.c, {
          canBegin: dt > 0,
          from: {
            width: ft,
            height: Kt,
            x: Ut,
            y: it
          },
          to: {
            width: ft,
            height: Kt,
            x: Ut,
            y: it
          },
          duration: wt,
          animationEasing: Qt,
          isActive: jt
        }, (function(tt) {
          var St = tt.width,
            Lt = tt.height,
            Dt = tt.x,
            xt = tt.y;
          return kt.createElement(Nt.c, {
            canBegin: dt > 0,
            from: "0px ".concat(-1 === dt ? 1 : dt, "px"),
            to: "".concat(dt, "px 0px"),
            attributeName: "strokeDasharray",
            Gx: ht,
            duration: wt,
            isActive: Ot,
            easing: Qt
          }, kt.createElement("path", Yt({}, (0, gt.e)(rt, !0), {
            className: Pt,
            d: Mt(Dt, xt, St, Lt, Zt),
            ref: Bt
          })))
        })) : kt.createElement("path", Yt({}, (0, gt.e)(rt, !0), {
          className: Pt,
          d: Mt(Ut, it, ft, Kt, Zt)
        }))
      }
  },
  9621: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Wt
    });
    var kt = Bt(69),
      St = Bt(8372),
      Nt = Bt(8738),
      gt = Bt(9528),
      Lt = Bt(8459);

    function Yt(tt) {
      return Yt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Yt(tt)
    }

    function Dt() {
      return Dt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, Dt.apply(this, arguments)
    }

    function dt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function xt(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? dt(Object(Bt), !0).forEach((function(rt) {
          nt(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : dt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function nt(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != Yt(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != Yt(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == Yt(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }
    var Ut = function(tt) {
        var rt = tt.cx,
          Bt = tt.cy,
          kt = tt.radius,
          St = tt.angle,
          Nt = tt.sign,
          Lt = tt.isExternal,
          Yt = tt.cornerRadius,
          Dt = tt.cornerIsExternal,
          dt = Yt * (Lt ? 1 : -1) + kt,
          xt = Math.asin(Yt / dt) / gt.c,
          nt = Dt ? St : St + Nt * xt,
          Ut = Dt ? St - Nt * xt : St;
        return {
          center: (0, gt.g)(rt, Bt, dt, nt),
          circleTangency: (0, gt.g)(rt, Bt, kt, nt),
          lineTangency: (0, gt.g)(rt, Bt, dt * Math.cos(xt * gt.c), Ut),
          ux: xt
        }
      },
      Mt = function(tt) {
        var rt = tt.cx,
          Bt = tt.cy,
          kt = tt.innerRadius,
          St = tt.outerRadius,
          Nt = tt.startAngle,
          Yt = function(tt, rt) {
            return (0, Lt.E)(rt - tt) * Math.min(Math.abs(rt - tt), 359.999)
          }(Nt, tt.endAngle),
          Dt = Nt + Yt,
          dt = (0, gt.g)(rt, Bt, St, Nt),
          xt = (0, gt.g)(rt, Bt, St, Dt),
          nt = "M ".concat(dt.x, ",").concat(dt.y, "\n    A ").concat(St, ",").concat(St, ",0,\n    ").concat(+(Math.abs(Yt) > 180), ",").concat(+(Nt > Dt), ",\n    ").concat(xt.x, ",").concat(xt.y, "\n  ");
        if (kt > 0) {
          var Ut = (0, gt.g)(rt, Bt, kt, Nt),
            Mt = (0, gt.g)(rt, Bt, kt, Dt);
          nt += "L ".concat(Mt.x, ",").concat(Mt.y, "\n            A ").concat(kt, ",").concat(kt, ",0,\n            ").concat(+(Math.abs(Yt) > 180), ",").concat(+(Nt <= Dt), ",\n            ").concat(Ut.x, ",").concat(Ut.y, " Z")
        } else nt += "L ".concat(rt, ",").concat(Bt, " Z");
        return nt
      },
      it = {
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
      Wt = function(tt) {
        var rt = xt(xt({}, it), tt),
          Bt = rt.cx,
          gt = rt.cy,
          Yt = rt.innerRadius,
          dt = rt.outerRadius,
          nt = rt.cornerRadius,
          Wt = rt.forceCornerRadius,
          ft = rt.cornerIsExternal,
          Kt = rt.startAngle,
          Zt = rt.endAngle,
          Xt = rt.className;
        if (dt < Yt || Kt === Zt) return null;
        var Qt, wt = (0, St.d)("recharts-sector", Xt),
          ht = dt - Yt,
          Ot = (0, Lt.n)(nt, ht, 0, !0);
        return Qt = Ot > 0 && Math.abs(Kt - Zt) < 360 ? function(tt) {
          var rt = tt.cx,
            Bt = tt.cy,
            kt = tt.innerRadius,
            St = tt.outerRadius,
            Nt = tt.cornerRadius,
            gt = tt.forceCornerRadius,
            Yt = tt.cornerIsExternal,
            Dt = tt.startAngle,
            dt = tt.endAngle,
            xt = (0, Lt.E)(dt - Dt),
            nt = Ut({
              cx: rt,
              cy: Bt,
              radius: St,
              angle: Dt,
              sign: xt,
              cornerRadius: Nt,
              cornerIsExternal: Yt
            }),
            it = nt.circleTangency,
            Wt = nt.lineTangency,
            ft = nt.ux,
            Kt = Ut({
              cx: rt,
              cy: Bt,
              radius: St,
              angle: dt,
              sign: -xt,
              cornerRadius: Nt,
              cornerIsExternal: Yt
            }),
            Zt = Kt.circleTangency,
            Xt = Kt.lineTangency,
            Qt = Kt.ux,
            wt = Yt ? Math.abs(Dt - dt) : Math.abs(Dt - dt) - ft - Qt;
          if (wt < 0) return gt ? "M ".concat(Wt.x, ",").concat(Wt.y, "\n        a").concat(Nt, ",").concat(Nt, ",0,0,1,").concat(2 * Nt, ",0\n        a").concat(Nt, ",").concat(Nt, ",0,0,1,").concat(2 * -Nt, ",0\n      ") : Mt({
            cx: rt,
            cy: Bt,
            innerRadius: kt,
            outerRadius: St,
            startAngle: Dt,
            endAngle: dt
          });
          var ht = "M ".concat(Wt.x, ",").concat(Wt.y, "\n    A").concat(Nt, ",").concat(Nt, ",0,0,").concat(+(xt < 0), ",").concat(it.x, ",").concat(it.y, "\n    A").concat(St, ",").concat(St, ",0,").concat(+(wt > 180), ",").concat(+(xt < 0), ",").concat(Zt.x, ",").concat(Zt.y, "\n    A").concat(Nt, ",").concat(Nt, ",0,0,").concat(+(xt < 0), ",").concat(Xt.x, ",").concat(Xt.y, "\n  ");
          if (kt > 0) {
            var Ot = Ut({
                cx: rt,
                cy: Bt,
                radius: kt,
                angle: Dt,
                sign: xt,
                isExternal: !0,
                cornerRadius: Nt,
                cornerIsExternal: Yt
              }),
              jt = Ot.circleTangency,
              Pt = Ot.lineTangency,
              ct = Ot.ux,
              bt = Ut({
                cx: rt,
                cy: Bt,
                radius: kt,
                angle: dt,
                sign: -xt,
                isExternal: !0,
                cornerRadius: Nt,
                cornerIsExternal: Yt
              }),
              mt = bt.circleTangency,
              yt = bt.lineTangency,
              Ft = bt.ux,
              pt = Yt ? Math.abs(Dt - dt) : Math.abs(Dt - dt) - ct - Ft;
            if (pt < 0 && 0 === Nt) return "".concat(ht, "L").concat(rt, ",").concat(Bt, "Z");
            ht += "L".concat(yt.x, ",").concat(yt.y, "\n      A").concat(Nt, ",").concat(Nt, ",0,0,").concat(+(xt < 0), ",").concat(mt.x, ",").concat(mt.y, "\n      A").concat(kt, ",").concat(kt, ",0,").concat(+(pt > 180), ",").concat(+(xt > 0), ",").concat(jt.x, ",").concat(jt.y, "\n      A").concat(Nt, ",").concat(Nt, ",0,0,").concat(+(xt < 0), ",").concat(Pt.x, ",").concat(Pt.y, "Z")
          } else ht += "L".concat(rt, ",").concat(Bt, "Z");
          return ht
        }({
          cx: Bt,
          cy: gt,
          innerRadius: Yt,
          outerRadius: dt,
          cornerRadius: Math.min(Ot, ht / 2),
          forceCornerRadius: Wt,
          cornerIsExternal: ft,
          startAngle: Kt,
          endAngle: Zt
        }) : Mt({
          cx: Bt,
          cy: gt,
          innerRadius: Yt,
          outerRadius: dt,
          startAngle: Kt,
          endAngle: Zt
        }), kt.createElement("path", Dt({}, (0, Nt.e)(rt, !0), {
          className: wt,
          d: Qt,
          role: "img"
        }))
      }
  },
  9371: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => zt
    });
    var kt = Bt(69),
      St = Bt(9375),
      Nt = Bt.n(St);
    Math.abs, Math.atan2;
    const gt = Math.cos,
      Lt = (Math.max, Math.min, Math.sin),
      Yt = Math.sqrt,
      Dt = Math.PI,
      dt = 2 * Dt;
    const xt = {
        draw(tt, rt) {
          const Bt = Yt(rt / Dt);
          tt.moveTo(Bt, 0), tt.arc(0, 0, Bt, 0, dt)
        }
      },
      nt = {
        draw(tt, rt) {
          const Bt = Yt(rt / 5) / 2;
          tt.moveTo(-3 * Bt, -Bt), tt.lineTo(-Bt, -Bt), tt.lineTo(-Bt, -3 * Bt), tt.lineTo(Bt, -3 * Bt), tt.lineTo(Bt, -Bt), tt.lineTo(3 * Bt, -Bt), tt.lineTo(3 * Bt, Bt), tt.lineTo(Bt, Bt), tt.lineTo(Bt, 3 * Bt), tt.lineTo(-Bt, 3 * Bt), tt.lineTo(-Bt, Bt), tt.lineTo(-3 * Bt, Bt), tt.closePath()
        }
      },
      Ut = Yt(1 / 3),
      Mt = 2 * Ut,
      it = {
        draw(tt, rt) {
          const Bt = Yt(rt / Mt),
            kt = Bt * Ut;
          tt.moveTo(0, -Bt), tt.lineTo(kt, 0), tt.lineTo(0, Bt), tt.lineTo(-kt, 0), tt.closePath()
        }
      },
      Wt = {
        draw(tt, rt) {
          const Bt = Yt(rt),
            kt = -Bt / 2;
          tt.rect(kt, kt, Bt, Bt)
        }
      },
      ft = Lt(Dt / 10) / Lt(7 * Dt / 10),
      Kt = Lt(dt / 10) * ft,
      Zt = -gt(dt / 10) * ft,
      Xt = {
        draw(tt, rt) {
          const Bt = Yt(.8908130915292852 * rt),
            kt = Kt * Bt,
            St = Zt * Bt;
          tt.moveTo(0, -Bt), tt.lineTo(kt, St);
          for (let Nt = 1; Nt < 5; ++Nt) {
            const rt = dt * Nt / 5,
              Yt = gt(rt),
              Dt = Lt(rt);
            tt.lineTo(Dt * Bt, -Yt * Bt), tt.lineTo(Yt * kt - Dt * St, Dt * kt + Yt * St)
          }
          tt.closePath()
        }
      },
      Qt = Yt(3),
      wt = {
        draw(tt, rt) {
          const Bt = -Yt(rt / (3 * Qt));
          tt.moveTo(0, 2 * Bt), tt.lineTo(-Qt * Bt, -Bt), tt.lineTo(Qt * Bt, -Bt), tt.closePath()
        }
      },
      ht = -.5,
      Ot = Yt(3) / 2,
      jt = 1 / Yt(12),
      Pt = 3 * (jt / 2 + 1),
      ct = {
        draw(tt, rt) {
          const Bt = Yt(rt / Pt),
            kt = Bt / 2,
            St = Bt * jt,
            Nt = kt,
            gt = Bt * jt + Bt,
            Lt = -Nt,
            Dt = gt;
          tt.moveTo(kt, St), tt.lineTo(Nt, gt), tt.lineTo(Lt, Dt), tt.lineTo(ht * kt - Ot * St, Ot * kt + ht * St), tt.lineTo(ht * Nt - Ot * gt, Ot * Nt + ht * gt), tt.lineTo(ht * Lt - Ot * Dt, Ot * Lt + ht * Dt), tt.lineTo(ht * kt + Ot * St, ht * St - Ot * kt), tt.lineTo(ht * Nt + Ot * gt, ht * gt - Ot * Nt), tt.lineTo(ht * Lt + Ot * Dt, ht * Dt - Ot * Lt), tt.closePath()
        }
      };
    var bt = Bt(9411),
      mt = Bt(9418);
    Yt(3), Yt(3);
    var yt = Bt(8372),
      Ft = Bt(8738);

    function pt(tt) {
      return pt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, pt(tt)
    }
    var st = ["type", "size", "sizeType"];

    function Ct() {
      return Ct = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, Ct.apply(this, arguments)
    }

    function Vt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function Tt(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? Vt(Object(Bt), !0).forEach((function(rt) {
          ut(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Vt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function ut(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != pt(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != pt(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == pt(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function Jt(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, kt)) {
            if (rt.indexOf(kt) >= 0) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }
    var At = {
        symbolCircle: xt,
        symbolCross: nt,
        symbolDiamond: it,
        symbolSquare: Wt,
        symbolStar: Xt,
        symbolTriangle: wt,
        symbolWye: ct
      },
      qt = Math.PI / 180,
      zt = function(tt) {
        var rt = tt.type,
          Bt = void 0 === rt ? "circle" : rt,
          St = tt.size,
          gt = void 0 === St ? 64 : St,
          Lt = tt.sizeType,
          Yt = void 0 === Lt ? "area" : Lt,
          Dt = Tt(Tt({}, Jt(tt, st)), {}, {
            type: Bt,
            size: gt,
            sizeType: Yt
          }),
          dt = Dt.className,
          nt = Dt.cx,
          Ut = Dt.cy,
          Mt = (0, Ft.e)(Dt, !0);
        return nt === +nt && Ut === +Ut && gt === +gt ? kt.createElement("path", Ct({}, Mt, {
          className: (0, yt.d)("recharts-symbols", dt),
          transform: "translate(".concat(nt, ", ").concat(Ut, ")"),
          d: function() {
            var tt = function(tt) {
                var rt = "symbol".concat(Nt()(tt));
                return At[rt] || xt
              }(Bt),
              rt = function(tt, rt) {
                let Bt = null,
                  kt = (0, mt.d)(St);

                function St() {
                  let St;
                  if (Bt || (Bt = St = kt()), tt.apply(this, arguments).draw(Bt, +rt.apply(this, arguments)), St) return Bt = null, St + "" || null
                }
                return tt = "function" === typeof tt ? tt : (0, bt.b)(tt || xt), rt = "function" === typeof rt ? rt : (0, bt.b)(void 0 === rt ? 64 : +rt), St.type = function(rt) {
                  return arguments.length ? (tt = "function" === typeof rt ? rt : (0, bt.b)(rt), St) : tt
                }, St.size = function(tt) {
                  return arguments.length ? (rt = "function" === typeof tt ? tt : (0, bt.b)(+tt), St) : rt
                }, St.context = function(tt) {
                  return arguments.length ? (Bt = null == tt ? null : tt, St) : Bt
                }, St
              }().type(tt).size(function(tt, rt, Bt) {
                if ("area" === rt) return tt;
                switch (Bt) {
                  case "cross":
                    return 5 * tt * tt / 9;
                  case "diamond":
                    return .5 * tt * tt / Math.sqrt(3);
                  case "square":
                    return tt * tt;
                  case "star":
                    var kt = 18 * qt;
                    return 1.25 * tt * tt * (Math.tan(kt) - Math.tan(2 * kt) * Math.pow(Math.tan(kt), 2));
                  case "triangle":
                    return Math.sqrt(3) * tt * tt / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * tt * tt / 8;
                  default:
                    return Math.PI * tt * tt / 4
                }
              }(gt, Yt, Bt));
            return rt()
          }()
        })) : null
      };
    zt.registerSymbol = function(tt, rt) {
      At["symbol".concat(Nt()(tt))] = rt
    }
  },
  9598: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => ut,
      e: () => et,
      h: () => Jt,
      k: () => At,
      l: () => qt
    });
    var kt = Bt(69),
      St = Bt(8564),
      Nt = Bt.n(St),
      gt = Bt(9601),
      Lt = Bt.n(gt),
      Yt = Bt(9617),
      Dt = Bt.n(Yt),
      dt = Bt(9500),
      xt = Bt.n(dt),
      nt = Bt(9430),
      Ut = Bt(8372),
      Mt = Bt(9432),
      it = Bt(8738);

    function Wt(tt) {
      return Wt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Wt(tt)
    }

    function ft() {
      return ft = Object.assign ? Object.assign.bind() : function(tt) {
        for (var rt = 1; rt < arguments.length; rt++) {
          var Bt = arguments[rt];
          for (var kt in Bt) Object.prototype.hasOwnProperty.call(Bt, kt) && (tt[kt] = Bt[kt])
        }
        return tt
      }, ft.apply(this, arguments)
    }

    function Kt(tt, rt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, rt) {
        var Bt = null == tt ? null : "undefined" != typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null != Bt) {
          var kt, St, Nt, gt, Lt = [],
            Yt = !0,
            Dt = !1;
          try {
            if (Nt = (Bt = Bt.call(tt)).next, 0 === rt) {
              if (Object(Bt) !== Bt) return;
              Yt = !1
            } else
              for (; !(Yt = (kt = Nt.call(Bt)).done) && (Lt.push(kt.value), Lt.length !== rt); Yt = !0);
          } catch (tt) {
            Dt = !0, St = tt
          } finally {
            try {
              if (!Yt && null != Bt.return && (gt = Bt.return(), Object(gt) !== gt)) return
            } finally {
              if (Dt) throw St
            }
          }
          return Lt
        }
      }(tt, rt) || function(tt, rt) {
        if (!tt) return;
        if ("string" === typeof tt) return Zt(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        "Object" === Bt && tt.constructor && (Bt = tt.constructor.name);
        if ("Map" === Bt || "Set" === Bt) return Array.from(tt);
        if ("Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt)) return Zt(tt, rt)
      }(tt, rt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Zt(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }

    function Xt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function Qt(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? Xt(Object(Bt), !0).forEach((function(rt) {
          wt(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Xt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function wt(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != Wt(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != Wt(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == Wt(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }
    var ht = function(tt, rt, Bt, kt, St) {
        var Nt, gt = Bt - kt;
        return Nt = "M ".concat(tt, ",").concat(rt), Nt += "L ".concat(tt + Bt, ",").concat(rt), Nt += "L ".concat(tt + Bt - gt / 2, ",").concat(rt + St), Nt += "L ".concat(tt + Bt - gt / 2 - kt, ",").concat(rt + St), Nt += "L ".concat(tt, ",").concat(rt, " Z")
      },
      Ot = {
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
      jt = function(tt) {
        var rt = Qt(Qt({}, Ot), tt),
          Bt = (0, kt.useRef)(),
          St = Kt((0, kt.useState)(-1), 2),
          Nt = St[0],
          gt = St[1];
        (0, kt.useEffect)((function() {
          if (Bt.current && Bt.current.getTotalLength) try {
            var tt = Bt.current.getTotalLength();
            tt && gt(tt)
          } catch (rt) {}
        }), []);
        var Lt = rt.x,
          Yt = rt.y,
          Dt = rt.upperWidth,
          dt = rt.lowerWidth,
          xt = rt.height,
          nt = rt.className,
          Wt = rt.animationEasing,
          Zt = rt.animationDuration,
          Xt = rt.animationBegin,
          wt = rt.isUpdateAnimationActive;
        if (Lt !== +Lt || Yt !== +Yt || Dt !== +Dt || dt !== +dt || xt !== +xt || 0 === Dt && 0 === dt || 0 === xt) return null;
        var jt = (0, Ut.d)("recharts-trapezoid", nt);
        return wt ? kt.createElement(Mt.c, {
          canBegin: Nt > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: xt,
            x: Lt,
            y: Yt
          },
          to: {
            upperWidth: Dt,
            lowerWidth: dt,
            height: xt,
            x: Lt,
            y: Yt
          },
          duration: Zt,
          animationEasing: Wt,
          isActive: wt
        }, (function(tt) {
          var St = tt.upperWidth,
            gt = tt.lowerWidth,
            Lt = tt.height,
            Yt = tt.x,
            Dt = tt.y;
          return kt.createElement(Mt.c, {
            canBegin: Nt > 0,
            from: "0px ".concat(-1 === Nt ? 1 : Nt, "px"),
            to: "".concat(Nt, "px 0px"),
            attributeName: "strokeDasharray",
            Gx: Xt,
            duration: Zt,
            easing: Wt
          }, kt.createElement("path", ft({}, (0, it.e)(rt, !0), {
            className: jt,
            d: ht(Yt, Dt, St, gt, Lt),
            ref: Bt
          })))
        })) : kt.createElement("g", null, kt.createElement("path", ft({}, (0, it.e)(rt, !0), {
          className: jt,
          d: ht(Lt, Yt, Dt, dt, xt)
        })))
      },
      Pt = Bt(9621),
      ct = Bt(9290),
      bt = Bt(9371),
      mt = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function yt(tt) {
      return yt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, yt(tt)
    }

    function Ft(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, kt)) {
            if (rt.indexOf(kt) >= 0) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }

    function pt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function st(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? pt(Object(Bt), !0).forEach((function(rt) {
          Ct(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : pt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function Ct(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != yt(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != yt(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == yt(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function Vt(tt, rt) {
      return st(st({}, rt), tt)
    }

    function Tt(tt) {
      var rt = tt.shapeType,
        Bt = tt.elementProps;
      switch (rt) {
        case "rectangle":
          return kt.createElement(nt.b, Bt);
        case "trapezoid":
          return kt.createElement(jt, Bt);
        case "sector":
          return kt.createElement(Pt.d, Bt);
        case "symbols":
          if (function(tt) {
              return "symbols" === tt
            }(rt)) return kt.createElement(bt.b, Bt);
          break;
        default:
          return null
      }
    }

    function ut(tt) {
      var rt, Bt = tt.option,
        St = tt.shapeType,
        gt = tt.propTransformer,
        Yt = void 0 === gt ? Vt : gt,
        dt = tt.activeClassName,
        xt = void 0 === dt ? "recharts-active-shape" : dt,
        nt = tt.isActive,
        Ut = Ft(tt, mt);
      if ((0, kt.isValidElement)(Bt)) rt = (0, kt.cloneElement)(Bt, st(st({}, Ut), function(tt) {
        return (0, kt.isValidElement)(tt) ? tt.props : tt
      }(Bt)));
      else if (Nt()(Bt)) rt = Bt(Ut);
      else if (Lt()(Bt) && !Dt()(Bt)) {
        var Mt = Yt(Bt, Ut);
        rt = kt.createElement(Tt, {
          shapeType: St,
          elementProps: Mt
        })
      } else {
        var it = Ut;
        rt = kt.createElement(Tt, {
          shapeType: St,
          elementProps: it
        })
      }
      return nt ? kt.createElement(ct.d, {
        className: xt
      }, rt) : rt
    }

    function Jt(tt, rt) {
      return null != rt && "trapezoids" in tt.props
    }

    function At(tt, rt) {
      return null != rt && "sectors" in tt.props
    }

    function qt(tt, rt) {
      return null != rt && "points" in tt.props
    }

    function zt(tt, rt) {
      var Bt, kt, St = tt.x === (null === rt || void 0 === rt || null === (Bt = rt.labelViewBox) || void 0 === Bt ? void 0 : Bt.x) || tt.x === rt.x,
        Nt = tt.y === (null === rt || void 0 === rt || null === (kt = rt.labelViewBox) || void 0 === kt ? void 0 : kt.y) || tt.y === rt.y;
      return St && Nt
    }

    function lt(tt, rt) {
      var Bt = tt.endAngle === rt.endAngle,
        kt = tt.startAngle === rt.startAngle;
      return Bt && kt
    }

    function ot(tt, rt) {
      var Bt = tt.x === rt.x,
        kt = tt.y === rt.y,
        St = tt.z === rt.z;
      return Bt && kt && St
    }

    function et(tt) {
      var rt = tt.activeTooltipItem,
        Bt = tt.graphicalItem,
        kt = tt.itemData,
        St = function(tt, rt) {
          var Bt;
          return Jt(tt, rt) ? Bt = "trapezoids" : At(tt, rt) ? Bt = "sectors" : qt(tt, rt) && (Bt = "points"), Bt
        }(Bt, rt),
        Nt = function(tt, rt) {
          var Bt, kt;
          return Jt(tt, rt) ? null === (Bt = rt.tooltipPayload) || void 0 === Bt || null === (Bt = Bt[0]) || void 0 === Bt || null === (Bt = Bt.payload) || void 0 === Bt ? void 0 : Bt.payload : At(tt, rt) ? null === (kt = rt.tooltipPayload) || void 0 === kt || null === (kt = kt[0]) || void 0 === kt || null === (kt = kt.payload) || void 0 === kt ? void 0 : kt.payload : qt(tt, rt) ? rt.payload : {}
        }(Bt, rt),
        gt = kt.filter((function(tt, kt) {
          var gt = xt()(Nt, tt),
            Lt = Bt.props[St].filter((function(tt) {
              var kt = function(tt, rt) {
                var Bt;
                return Jt(tt, rt) ? Bt = zt : At(tt, rt) ? Bt = lt : qt(tt, rt) && (Bt = ot), Bt
              }(Bt, rt);
              return kt(tt, rt)
            })),
            Yt = Bt.props[St].indexOf(Lt[Lt.length - 1]);
          return gt && kt === Yt
        }));
      return kt.indexOf(gt[gt.length - 1])
    }
  },
  9542: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Qt,
      f: () => ft,
      g: () => wt,
      k: () => Zt,
      o: () => Kt
    });
    var kt = Bt(9544),
      St = Bt.n(kt),
      Nt = Bt(9557),
      gt = Bt.n(Nt),
      Lt = Bt(9452),
      Yt = Bt(8738),
      Dt = Bt(8459),
      dt = Bt(9575);

    function xt(tt) {
      return xt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, xt(tt)
    }

    function nt(tt, rt) {
      for (var Bt = 0; Bt < rt.length; Bt++) {
        var kt = rt[Bt];
        kt.enumerable = kt.enumerable || !1, kt.configurable = !0, "value" in kt && (kt.writable = !0), Object.defineProperty(tt, Wt(kt.key), kt)
      }
    }

    function Ut(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function Mt(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? Ut(Object(Bt), !0).forEach((function(rt) {
          it(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Ut(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function it(tt, rt, Bt) {
      return (rt = Wt(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function Wt(tt) {
      var rt = function(tt, rt) {
        if ("object" != xt(tt) || !tt) return tt;
        var Bt = tt[Symbol.toPrimitive];
        if (void 0 !== Bt) {
          var kt = Bt.call(tt, rt || "default");
          if ("object" != xt(kt)) return kt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === rt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == xt(rt) ? rt : rt + ""
    }
    var ft = function(tt, rt, Bt, kt, St) {
        var Nt = tt.width,
          gt = tt.height,
          xt = tt.layout,
          nt = tt.children,
          Ut = Object.keys(rt),
          Wt = {
            left: Bt.left,
            leftMirror: Bt.left,
            right: Nt - Bt.right,
            rightMirror: Nt - Bt.right,
            top: Bt.top,
            topMirror: Bt.top,
            bottom: gt - Bt.bottom,
            bottomMirror: gt - Bt.bottom
          },
          ft = !!(0, Yt.i)(nt, dt.c);
        return Ut.reduce((function(Nt, gt) {
          var Yt, dt, nt, Ut, Kt, Zt = rt[gt],
            Xt = Zt.orientation,
            Qt = Zt.domain,
            wt = Zt.padding,
            ht = void 0 === wt ? {} : wt,
            Ot = Zt.mirror,
            jt = Zt.reversed,
            Pt = "".concat(Xt).concat(Ot ? "Mirror" : "");
          if ("number" === Zt.type && ("gap" === Zt.padding || "no-gap" === Zt.padding)) {
            var ct = Qt[1] - Qt[0],
              bt = 1 / 0,
              mt = Zt.categoricalDomain.sort(Dt.e);
            if (mt.forEach((function(tt, rt) {
                rt > 0 && (bt = Math.min((tt || 0) - (mt[rt - 1] || 0), bt))
              })), Number.isFinite(bt)) {
              var yt = bt / ct,
                Ft = "vertical" === Zt.layout ? Bt.height : Bt.width;
              if ("gap" === Zt.padding && (Yt = yt * Ft / 2), "no-gap" === Zt.padding) {
                var pt = (0, Dt.n)(tt.barCategoryGap, yt * Ft),
                  st = yt * Ft / 2;
                Yt = st - pt - (st - pt) / Ft * pt
              }
            }
          }
          dt = "xAxis" === kt ? [Bt.left + (ht.left || 0) + (Yt || 0), Bt.left + Bt.width - (ht.right || 0) - (Yt || 0)] : "yAxis" === kt ? "horizontal" === xt ? [Bt.top + Bt.height - (ht.bottom || 0), Bt.top + (ht.top || 0)] : [Bt.top + (ht.top || 0) + (Yt || 0), Bt.top + Bt.height - (ht.bottom || 0) - (Yt || 0)] : Zt.range, jt && (dt = [dt[1], dt[0]]);
          var Ct = (0, Lt.hb)(Zt, St, ft),
            Vt = Ct.scale,
            Tt = Ct.realScaleType;
          Vt.domain(Qt).range(dt), (0, Lt.k)(Vt);
          var ut = (0, Lt.W)(Vt, Mt(Mt({}, Zt), {}, {
            realScaleType: Tt
          }));
          "xAxis" === kt ? (Kt = "top" === Xt && !Ot || "bottom" === Xt && Ot, nt = Bt.left, Ut = Wt[Pt] - Kt * Zt.height) : "yAxis" === kt && (Kt = "left" === Xt && !Ot || "right" === Xt && Ot, nt = Wt[Pt] - Kt * Zt.width, Ut = Bt.top);
          var Jt = Mt(Mt(Mt({}, Zt), ut), {}, {
            realScaleType: Tt,
            x: nt,
            y: Ut,
            scale: Vt,
            width: "xAxis" === kt ? Bt.width : Zt.width,
            height: "yAxis" === kt ? Bt.height : Zt.height
          });
          return Jt.bandSize = (0, Lt.p)(Jt, ut), Zt.hide || "xAxis" !== kt ? Zt.hide || (Wt[Pt] += (Kt ? -1 : 1) * Jt.width) : Wt[Pt] += (Kt ? -1 : 1) * Jt.height, Mt(Mt({}, Nt), {}, it({}, gt, Jt))
        }), {})
      },
      Kt = function(tt, rt) {
        var Bt = tt.x,
          kt = tt.y,
          St = rt.x,
          Nt = rt.y;
        return {
          x: Math.min(Bt, St),
          y: Math.min(kt, Nt),
          width: Math.abs(St - Bt),
          height: Math.abs(Nt - kt)
        }
      },
      Zt = function(tt) {
        var rt = tt.x1,
          Bt = tt.y1,
          kt = tt.x2,
          St = tt.y2;
        return Kt({
          x: rt,
          y: Bt
        }, {
          x: kt,
          y: St
        })
      },
      Xt = function() {
        function tt(rt) {
          ! function(tt, rt) {
            if (!(tt instanceof rt)) throw new TypeError("Cannot call a class as a function")
          }(this, tt), this.scale = rt
        }
        return rt = tt, Bt = [{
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
          value: function(tt) {
            var rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Bt = rt.bandAware,
              kt = rt.position;
            if (void 0 !== tt) {
              if (kt) switch (kt) {
                case "start":
                default:
                  return this.scale(tt);
                case "middle":
                  var St = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(tt) + St;
                case "end":
                  var Nt = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(tt) + Nt
              }
              if (Bt) {
                var gt = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(tt) + gt
              }
              return this.scale(tt)
            }
          }
        }, {
          key: "isInRange",
          value: function(tt) {
            var rt = this.range(),
              Bt = rt[0],
              kt = rt[rt.length - 1];
            return Bt <= kt ? tt >= Bt && tt <= kt : tt >= kt && tt <= Bt
          }
        }], kt = [{
          key: "create",
          value: function(rt) {
            return new tt(rt)
          }
        }], Bt && nt(rt.prototype, Bt), kt && nt(rt, kt), Object.defineProperty(rt, "prototype", {
          writable: !1
        }), rt;
        var rt, Bt, kt
      }();
    it(Xt, "EPS", 1e-4);
    var Qt = function(tt) {
      var rt = Object.keys(tt).reduce((function(rt, Bt) {
        return Mt(Mt({}, rt), {}, it({}, Bt, Xt.create(tt[Bt])))
      }), {});
      return Mt(Mt({}, rt), {}, {
        apply: function(tt) {
          var Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            kt = Bt.bandAware,
            Nt = Bt.position;
          return St()(tt, (function(tt, Bt) {
            return rt[Bt].apply(tt, {
              bandAware: kt,
              position: Nt
            })
          }))
        },
        isInRange: function(tt) {
          return gt()(tt, (function(tt, Bt) {
            return rt[Bt].isInRange(tt)
          }))
        }
      })
    };
    var wt = function(tt) {
      var rt = tt.width,
        Bt = tt.height,
        kt = function(tt) {
          return (tt % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        St = kt * Math.PI / 180,
        Nt = Math.atan(Bt / rt),
        gt = St > Nt && St < Math.PI - Nt ? Bt / Math.sin(St) : rt / Math.cos(St);
      return Math.abs(gt)
    }
  },
  9452: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => ag,
      g: () => mg,
      k: () => og,
      l: () => qg,
      n: () => eg,
      p: () => LL,
      r: () => pg,
      s: () => Fg,
      w: () => rL,
      x: () => tL,
      B: () => Eg,
      D: () => ug,
      G: () => bg,
      I: () => Vg,
      L: () => kL,
      P: () => yg,
      S: () => Gg,
      T: () => BL,
      U: () => Jg,
      W: () => Rg,
      Y: () => DL,
      _: () => cg,
      $: () => Tg,
      db: () => YL,
      fb: () => Cg,
      hb: () => zg,
      kb: () => gL,
      lb: () => Hg
    });
    var kt = {};
    Bt.r(kt), Bt.d(kt, {
      scaleBand: () => St.e,
      scaleDiverging: () => dN,
      scaleDivergingLog: () => xN,
      scaleDivergingPow: () => UN,
      scaleDivergingSqrt: () => MN,
      scaleDivergingSymlog: () => nN,
      scaleIdentity: () => Ir,
      scaleImplicit: () => dB.e,
      scaleLinear: () => vr,
      scaleLog: () => NB,
      scaleOrdinal: () => dB.c,
      scalePoint: () => St.f,
      scalePow: () => iB,
      scaleQuantile: () => cB,
      scaleQuantize: () => bB,
      scaleRadial: () => KB,
      scaleSequential: () => kN,
      scaleSequentialLog: () => SN,
      scaleSequentialPow: () => gN,
      scaleSequentialQuantile: () => YN,
      scaleSequentialSqrt: () => LN,
      scaleSequentialSymlog: () => NN,
      scaleSqrt: () => WB,
      scaleSymlog: () => DB,
      scaleThreshold: () => mB,
      scaleTime: () => ES,
      scaleUtc: () => tN,
      tickFormat: () => er
    });
    var St = Bt(9455);
    const Nt = Math.sqrt(50),
      gt = Math.sqrt(10),
      Lt = Math.sqrt(2);

    function Yt(tt, rt, Bt) {
      const kt = (rt - tt) / Math.max(0, Bt),
        St = Math.floor(Math.log10(kt)),
        Dt = kt / Math.pow(10, St),
        dt = Dt >= Nt ? 10 : Dt >= gt ? 5 : Dt >= Lt ? 2 : 1;
      let xt, nt, Ut;
      return St < 0 ? (Ut = Math.pow(10, -St) / dt, xt = Math.round(tt * Ut), nt = Math.round(rt * Ut), xt / Ut < tt && ++xt, nt / Ut > rt && --nt, Ut = -Ut) : (Ut = Math.pow(10, St) * dt, xt = Math.round(tt / Ut), nt = Math.round(rt / Ut), xt * Ut < tt && ++xt, nt * Ut > rt && --nt), nt < xt && .5 <= Bt && Bt < 2 ? Yt(tt, rt, 2 * Bt) : [xt, nt, Ut]
    }

    function Dt(tt, rt, Bt) {
      if (!((Bt = +Bt) > 0)) return [];
      if ((tt = +tt) === (rt = +rt)) return [tt];
      const kt = rt < tt,
        [St, Nt, gt] = kt ? Yt(rt, tt, Bt) : Yt(tt, rt, Bt);
      if (!(Nt >= St)) return [];
      const Lt = Nt - St + 1,
        Dt = new Array(Lt);
      if (kt)
        if (gt < 0)
          for (let Yt = 0; Yt < Lt; ++Yt) Dt[Yt] = (Nt - Yt) / -gt;
        else
          for (let Yt = 0; Yt < Lt; ++Yt) Dt[Yt] = (Nt - Yt) * gt;
      else if (gt < 0)
        for (let Yt = 0; Yt < Lt; ++Yt) Dt[Yt] = (St + Yt) / -gt;
      else
        for (let Yt = 0; Yt < Lt; ++Yt) Dt[Yt] = (St + Yt) * gt;
      return Dt
    }

    function dt(tt, rt, Bt) {
      return Yt(tt = +tt, rt = +rt, Bt = +Bt)[2]
    }

    function xt(tt, rt, Bt) {
      Bt = +Bt;
      const kt = (rt = +rt) < (tt = +tt),
        St = kt ? dt(rt, tt, Bt) : dt(tt, rt, Bt);
      return (kt ? -1 : 1) * (St < 0 ? 1 / -St : St)
    }

    function nt(tt, rt) {
      return null == tt || null == rt ? NaN : tt < rt ? -1 : tt > rt ? 1 : tt >= rt ? 0 : NaN
    }

    function Ut(tt, rt) {
      return null == tt || null == rt ? NaN : rt < tt ? -1 : rt > tt ? 1 : rt >= tt ? 0 : NaN
    }

    function Mt(tt) {
      let rt, Bt, kt;

      function St(tt, kt) {
        let St = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Nt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.length;
        if (St < Nt) {
          if (0 !== rt(kt, kt)) return Nt;
          do {
            const rt = St + Nt >>> 1;
            Bt(tt[rt], kt) < 0 ? St = rt + 1 : Nt = rt
          } while (St < Nt)
        }
        return St
      }
      return 2 !== tt.length ? (rt = nt, Bt = (rt, Bt) => nt(tt(rt), Bt), kt = (rt, Bt) => tt(rt) - Bt) : (rt = tt === nt || tt === Ut ? tt : it, Bt = tt, kt = tt), {
        left: St,
        center: function(tt, rt) {
          let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const Nt = St(tt, rt, Bt, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.length) - 1);
          return Nt > Bt && kt(tt[Nt - 1], rt) > -kt(tt[Nt], rt) ? Nt - 1 : Nt
        },
        right: function(tt, kt) {
          let St = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Nt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.length;
          if (St < Nt) {
            if (0 !== rt(kt, kt)) return Nt;
            do {
              const rt = St + Nt >>> 1;
              Bt(tt[rt], kt) <= 0 ? St = rt + 1 : Nt = rt
            } while (St < Nt)
          }
          return St
        }
      }
    }

    function it() {
      return 0
    }

    function Wt(tt) {
      return null === tt ? NaN : +tt
    }
    const ft = Mt(nt),
      Kt = ft.right,
      Zt = (ft.left, Mt(Wt).center, Kt);

    function Xt(tt, rt, Bt) {
      tt.prototype = rt.prototype = Bt, Bt.constructor = tt
    }

    function Qt(tt, rt) {
      var Bt = Object.create(tt.prototype);
      for (var kt in rt) Bt[kt] = rt[kt];
      return Bt
    }

    function wt() {}
    var ht = .7,
      Ot = 1 / ht,
      jt = "\\s*([+-]?\\d+)\\s*",
      Pt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      ct = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      bt = /^#([0-9a-f]{3,8})$/,
      mt = new RegExp(`^rgb\\(${jt},${jt},${jt}\\)$`),
      yt = new RegExp(`^rgb\\(${ct},${ct},${ct}\\)$`),
      Ft = new RegExp(`^rgba\\(${jt},${jt},${jt},${Pt}\\)$`),
      pt = new RegExp(`^rgba\\(${ct},${ct},${ct},${Pt}\\)$`),
      st = new RegExp(`^hsl\\(${Pt},${ct},${ct}\\)$`),
      Ct = new RegExp(`^hsla\\(${Pt},${ct},${ct},${Pt}\\)$`),
      Vt = {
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

    function Tt() {
      return this.rgb().formatHex()
    }

    function ut() {
      return this.rgb().formatRgb()
    }

    function Jt(tt) {
      var rt, Bt;
      return tt = (tt + "").trim().toLowerCase(), (rt = bt.exec(tt)) ? (Bt = rt[1].length, rt = parseInt(rt[1], 16), 6 === Bt ? At(rt) : 3 === Bt ? new lt(rt >> 8 & 15 | rt >> 4 & 240, rt >> 4 & 15 | 240 & rt, (15 & rt) << 4 | 15 & rt, 1) : 8 === Bt ? qt(rt >> 24 & 255, rt >> 16 & 255, rt >> 8 & 255, (255 & rt) / 255) : 4 === Bt ? qt(rt >> 12 & 15 | rt >> 8 & 240, rt >> 8 & 15 | rt >> 4 & 240, rt >> 4 & 15 | 240 & rt, ((15 & rt) << 4 | 15 & rt) / 255) : null) : (rt = mt.exec(tt)) ? new lt(rt[1], rt[2], rt[3], 1) : (rt = yt.exec(tt)) ? new lt(255 * rt[1] / 100, 255 * rt[2] / 100, 255 * rt[3] / 100, 1) : (rt = Ft.exec(tt)) ? qt(rt[1], rt[2], rt[3], rt[4]) : (rt = pt.exec(tt)) ? qt(255 * rt[1] / 100, 255 * rt[2] / 100, 255 * rt[3] / 100, rt[4]) : (rt = st.exec(tt)) ? Gt(rt[1], rt[2] / 100, rt[3] / 100, 1) : (rt = Ct.exec(tt)) ? Gt(rt[1], rt[2] / 100, rt[3] / 100, rt[4]) : Vt.hasOwnProperty(tt) ? At(Vt[tt]) : "transparent" === tt ? new lt(NaN, NaN, NaN, 0) : null
    }

    function At(tt) {
      return new lt(tt >> 16 & 255, tt >> 8 & 255, 255 & tt, 1)
    }

    function qt(tt, rt, Bt, kt) {
      return kt <= 0 && (tt = rt = Bt = NaN), new lt(tt, rt, Bt, kt)
    }

    function zt(tt, rt, Bt, kt) {
      return 1 === arguments.length ? ((St = tt) instanceof wt || (St = Jt(St)), St ? new lt((St = St.rgb()).r, St.g, St.b, St.opacity) : new lt) : new lt(tt, rt, Bt, null == kt ? 1 : kt);
      var St
    }

    function lt(tt, rt, Bt, kt) {
      this.r = +tt, this.g = +rt, this.b = +Bt, this.opacity = +kt
    }

    function ot() {
      return `#${It(this.r)}${It(this.g)}${It(this.b)}`
    }

    function et() {
      const tt = Ht(this.opacity);
      return `${1===tt?"rgb(":"rgba("}${vt(this.r)}, ${vt(this.g)}, ${vt(this.b)}${1===tt?")":`, ${tt})`}`
    }

    function Ht(tt) {
      return isNaN(tt) ? 1 : Math.max(0, Math.min(1, tt))
    }

    function vt(tt) {
      return Math.max(0, Math.min(255, Math.round(tt) || 0))
    }

    function It(tt) {
      return ((tt = vt(tt)) < 16 ? "0" : "") + tt.toString(16)
    }

    function Gt(tt, rt, Bt, kt) {
      return kt <= 0 ? tt = rt = Bt = NaN : Bt <= 0 || Bt >= 1 ? tt = rt = NaN : rt <= 0 && (tt = NaN), new Et(tt, rt, Bt, kt)
    }

    function Rt(tt) {
      if (tt instanceof Et) return new Et(tt.h, tt.s, tt.l, tt.opacity);
      if (tt instanceof wt || (tt = Jt(tt)), !tt) return new Et;
      if (tt instanceof Et) return tt;
      var rt = (tt = tt.rgb()).r / 255,
        Bt = tt.g / 255,
        kt = tt.b / 255,
        St = Math.min(rt, Bt, kt),
        Nt = Math.max(rt, Bt, kt),
        gt = NaN,
        Lt = Nt - St,
        Yt = (Nt + St) / 2;
      return Lt ? (gt = rt === Nt ? (Bt - kt) / Lt + 6 * (Bt < kt) : Bt === Nt ? (kt - rt) / Lt + 2 : (rt - Bt) / Lt + 4, Lt /= Yt < .5 ? Nt + St : 2 - Nt - St, gt *= 60) : Lt = Yt > 0 && Yt < 1 ? 0 : gt, new Et(gt, Lt, Yt, tt.opacity)
    }

    function Et(tt, rt, Bt, kt) {
      this.h = +tt, this.s = +rt, this.l = +Bt, this.opacity = +kt
    }

    function tr(tt) {
      return (tt = (tt || 0) % 360) < 0 ? tt + 360 : tt
    }

    function rr(tt) {
      return Math.max(0, Math.min(1, tt || 0))
    }

    function Br(tt, rt, Bt) {
      return 255 * (tt < 60 ? rt + (Bt - rt) * tt / 60 : tt < 180 ? Bt : tt < 240 ? rt + (Bt - rt) * (240 - tt) / 60 : rt)
    }

    function kr(tt, rt, Bt, kt, St) {
      var Nt = tt * tt,
        gt = Nt * tt;
      return ((1 - 3 * tt + 3 * Nt - gt) * rt + (4 - 6 * Nt + 3 * gt) * Bt + (1 + 3 * tt + 3 * Nt - 3 * gt) * kt + gt * St) / 6
    }
    Xt(wt, Jt, {
      copy(tt) {
        return Object.assign(new this.constructor, this, tt)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: Tt,
      formatHex: Tt,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return Rt(this).formatHsl()
      },
      formatRgb: ut,
      toString: ut
    }), Xt(lt, zt, Qt(wt, {
      brighter(tt) {
        return tt = null == tt ? Ot : Math.pow(Ot, tt), new lt(this.r * tt, this.g * tt, this.b * tt, this.opacity)
      },
      darker(tt) {
        return tt = null == tt ? ht : Math.pow(ht, tt), new lt(this.r * tt, this.g * tt, this.b * tt, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new lt(vt(this.r), vt(this.g), vt(this.b), Ht(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: ot,
      formatHex: ot,
      formatHex8: function() {
        return `#${It(this.r)}${It(this.g)}${It(this.b)}${It(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: et,
      toString: et
    })), Xt(Et, (function(tt, rt, Bt, kt) {
      return 1 === arguments.length ? Rt(tt) : new Et(tt, rt, Bt, null == kt ? 1 : kt)
    }), Qt(wt, {
      brighter(tt) {
        return tt = null == tt ? Ot : Math.pow(Ot, tt), new Et(this.h, this.s, this.l * tt, this.opacity)
      },
      darker(tt) {
        return tt = null == tt ? ht : Math.pow(ht, tt), new Et(this.h, this.s, this.l * tt, this.opacity)
      },
      rgb() {
        var tt = this.h % 360 + 360 * (this.h < 0),
          rt = isNaN(tt) || isNaN(this.s) ? 0 : this.s,
          Bt = this.l,
          kt = Bt + (Bt < .5 ? Bt : 1 - Bt) * rt,
          St = 2 * Bt - kt;
        return new lt(Br(tt >= 240 ? tt - 240 : tt + 120, St, kt), Br(tt, St, kt), Br(tt < 120 ? tt + 240 : tt - 120, St, kt), this.opacity)
      },
      clamp() {
        return new Et(tr(this.h), rr(this.s), rr(this.l), Ht(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const tt = Ht(this.opacity);
        return `${1===tt?"hsl(":"hsla("}${tr(this.h)}, ${100*rr(this.s)}%, ${100*rr(this.l)}%${1===tt?")":`, ${tt})`}`
      }
    }));
    const Sr = tt => () => tt;

    function Nr(tt, rt) {
      return function(Bt) {
        return tt + Bt * rt
      }
    }

    function gr(tt) {
      return 1 === (tt = +tt) ? Lr : function(rt, Bt) {
        return Bt - rt ? function(tt, rt, Bt) {
          return tt = Math.pow(tt, Bt), rt = Math.pow(rt, Bt) - tt, Bt = 1 / Bt,
            function(kt) {
              return Math.pow(tt + kt * rt, Bt)
            }
        }(rt, Bt, tt) : Sr(isNaN(rt) ? Bt : rt)
      }
    }

    function Lr(tt, rt) {
      var Bt = rt - tt;
      return Bt ? Nr(tt, Bt) : Sr(isNaN(tt) ? rt : tt)
    }
    const Yr = function tt(rt) {
      var Bt = gr(rt);

      function kt(tt, rt) {
        var kt = Bt((tt = zt(tt)).r, (rt = zt(rt)).r),
          St = Bt(tt.g, rt.g),
          Nt = Bt(tt.b, rt.b),
          gt = Lr(tt.opacity, rt.opacity);
        return function(rt) {
          return tt.r = kt(rt), tt.g = St(rt), tt.b = Nt(rt), tt.opacity = gt(rt), tt + ""
        }
      }
      return kt.gamma = tt, kt
    }(1);

    function Dr(tt) {
      return function(rt) {
        var Bt, kt, St = rt.length,
          Nt = new Array(St),
          gt = new Array(St),
          Lt = new Array(St);
        for (Bt = 0; Bt < St; ++Bt) kt = zt(rt[Bt]), Nt[Bt] = kt.r || 0, gt[Bt] = kt.g || 0, Lt[Bt] = kt.b || 0;
        return Nt = tt(Nt), gt = tt(gt), Lt = tt(Lt), kt.opacity = 1,
          function(tt) {
            return kt.r = Nt(tt), kt.g = gt(tt), kt.b = Lt(tt), kt + ""
          }
      }
    }
    Dr((function(tt) {
      var rt = tt.length - 1;
      return function(Bt) {
        var kt = Bt <= 0 ? Bt = 0 : Bt >= 1 ? (Bt = 1, rt - 1) : Math.floor(Bt * rt),
          St = tt[kt],
          Nt = tt[kt + 1],
          gt = kt > 0 ? tt[kt - 1] : 2 * St - Nt,
          Lt = kt < rt - 1 ? tt[kt + 2] : 2 * Nt - St;
        return kr((Bt - kt / rt) * rt, gt, St, Nt, Lt)
      }
    })), Dr((function(tt) {
      var rt = tt.length;
      return function(Bt) {
        var kt = Math.floor(((Bt %= 1) < 0 ? ++Bt : Bt) * rt),
          St = tt[(kt + rt - 1) % rt],
          Nt = tt[kt % rt],
          gt = tt[(kt + 1) % rt],
          Lt = tt[(kt + 2) % rt];
        return kr((Bt - kt / rt) * rt, St, Nt, gt, Lt)
      }
    }));

    function dr(tt, rt) {
      var Bt, kt = rt ? rt.length : 0,
        St = tt ? Math.min(kt, tt.length) : 0,
        Nt = new Array(St),
        gt = new Array(kt);
      for (Bt = 0; Bt < St; ++Bt) Nt[Bt] = Kr(tt[Bt], rt[Bt]);
      for (; Bt < kt; ++Bt) gt[Bt] = rt[Bt];
      return function(tt) {
        for (Bt = 0; Bt < St; ++Bt) gt[Bt] = Nt[Bt](tt);
        return gt
      }
    }

    function xr(tt, rt) {
      var Bt = new Date;
      return tt = +tt, rt = +rt,
        function(kt) {
          return Bt.setTime(tt * (1 - kt) + rt * kt), Bt
        }
    }

    function nr(tt, rt) {
      return tt = +tt, rt = +rt,
        function(Bt) {
          return tt * (1 - Bt) + rt * Bt
        }
    }

    function Ur(tt, rt) {
      var Bt, kt = {},
        St = {};
      for (Bt in null !== tt && "object" === typeof tt || (tt = {}), null !== rt && "object" === typeof rt || (rt = {}), rt) Bt in tt ? kt[Bt] = Kr(tt[Bt], rt[Bt]) : St[Bt] = rt[Bt];
      return function(tt) {
        for (Bt in kt) St[Bt] = kt[Bt](tt);
        return St
      }
    }
    var Mr = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      ir = new RegExp(Mr.source, "g");

    function Wr(tt, rt) {
      var Bt, kt, St, Nt = Mr.lastIndex = ir.lastIndex = 0,
        gt = -1,
        Lt = [],
        Yt = [];
      for (tt += "", rt += "";
        (Bt = Mr.exec(tt)) && (kt = ir.exec(rt));)(St = kt.index) > Nt && (St = rt.slice(Nt, St), Lt[gt] ? Lt[gt] += St : Lt[++gt] = St), (Bt = Bt[0]) === (kt = kt[0]) ? Lt[gt] ? Lt[gt] += kt : Lt[++gt] = kt : (Lt[++gt] = null, Yt.push({
        i: gt,
        x: nr(Bt, kt)
      })), Nt = ir.lastIndex;
      return Nt < rt.length && (St = rt.slice(Nt), Lt[gt] ? Lt[gt] += St : Lt[++gt] = St), Lt.length < 2 ? Yt[0] ? function(tt) {
        return function(rt) {
          return tt(rt) + ""
        }
      }(Yt[0].x) : function(tt) {
        return function() {
          return tt
        }
      }(rt) : (rt = Yt.length, function(tt) {
        for (var Bt, kt = 0; kt < rt; ++kt) Lt[(Bt = Yt[kt]).i] = Bt.x(tt);
        return Lt.join("")
      })
    }

    function fr(tt, rt) {
      rt || (rt = []);
      var Bt, kt = tt ? Math.min(rt.length, tt.length) : 0,
        St = rt.slice();
      return function(Nt) {
        for (Bt = 0; Bt < kt; ++Bt) St[Bt] = tt[Bt] * (1 - Nt) + rt[Bt] * Nt;
        return St
      }
    }

    function Kr(tt, rt) {
      var Bt, kt, St = typeof rt;
      return null == rt || "boolean" === St ? Sr(rt) : ("number" === St ? nr : "string" === St ? (Bt = Jt(rt)) ? (rt = Bt, Yr) : Wr : rt instanceof Jt ? Yr : rt instanceof Date ? xr : (kt = rt, !ArrayBuffer.isView(kt) || kt instanceof DataView ? Array.isArray(rt) ? dr : "function" !== typeof rt.valueOf && "function" !== typeof rt.toString || isNaN(rt) ? Ur : nr : fr))(tt, rt)
    }

    function Zr(tt, rt) {
      return tt = +tt, rt = +rt,
        function(Bt) {
          return Math.round(tt * (1 - Bt) + rt * Bt)
        }
    }

    function Xr(tt) {
      return +tt
    }
    var Qr = [0, 1];

    function wr(tt) {
      return tt
    }

    function hr(tt, rt) {
      return (rt -= tt = +tt) ? function(Bt) {
        return (Bt - tt) / rt
      } : (Bt = isNaN(rt) ? NaN : .5, function() {
        return Bt
      });
      var Bt
    }

    function Or(tt, rt, Bt) {
      var kt = tt[0],
        St = tt[1],
        Nt = rt[0],
        gt = rt[1];
      return St < kt ? (kt = hr(St, kt), Nt = Bt(gt, Nt)) : (kt = hr(kt, St), Nt = Bt(Nt, gt)),
        function(tt) {
          return Nt(kt(tt))
        }
    }

    function jr(tt, rt, Bt) {
      var kt = Math.min(tt.length, rt.length) - 1,
        St = new Array(kt),
        Nt = new Array(kt),
        gt = -1;
      for (tt[kt] < tt[0] && (tt = tt.slice().reverse(), rt = rt.slice().reverse()); ++gt < kt;) St[gt] = hr(tt[gt], tt[gt + 1]), Nt[gt] = Bt(rt[gt], rt[gt + 1]);
      return function(rt) {
        var Bt = Zt(tt, rt, 1, kt) - 1;
        return Nt[Bt](St[Bt](rt))
      }
    }

    function Pr(tt, rt) {
      return rt.domain(tt.domain()).range(tt.range()).interpolate(tt.interpolate()).clamp(tt.clamp()).unknown(tt.unknown())
    }

    function cr() {
      var tt, rt, Bt, kt, St, Nt, gt = Qr,
        Lt = Qr,
        Yt = Kr,
        Dt = wr;

      function dt() {
        var tt = Math.min(gt.length, Lt.length);
        return Dt !== wr && (Dt = function(tt, rt) {
          var Bt;
          return tt > rt && (Bt = tt, tt = rt, rt = Bt),
            function(Bt) {
              return Math.max(tt, Math.min(rt, Bt))
            }
        }(gt[0], gt[tt - 1])), kt = tt > 2 ? jr : Or, St = Nt = null, xt
      }

      function xt(rt) {
        return null == rt || isNaN(rt = +rt) ? Bt : (St || (St = kt(gt.map(tt), Lt, Yt)))(tt(Dt(rt)))
      }
      return xt.invert = function(Bt) {
          return Dt(rt((Nt || (Nt = kt(Lt, gt.map(tt), nr)))(Bt)))
        }, xt.domain = function(tt) {
          return arguments.length ? (gt = Array.from(tt, Xr), dt()) : gt.slice()
        }, xt.range = function(tt) {
          return arguments.length ? (Lt = Array.from(tt), dt()) : Lt.slice()
        }, xt.rangeRound = function(tt) {
          return Lt = Array.from(tt), Yt = Zr, dt()
        }, xt.clamp = function(tt) {
          return arguments.length ? (Dt = !!tt || wr, dt()) : Dt !== wr
        }, xt.interpolate = function(tt) {
          return arguments.length ? (Yt = tt, dt()) : Yt
        }, xt.unknown = function(tt) {
          return arguments.length ? (Bt = tt, xt) : Bt
        },
        function(Bt, kt) {
          return tt = Bt, rt = kt, dt()
        }
    }

    function br() {
      return cr()(wr, wr)
    }
    var mr, yr = Bt(9457),
      Fr = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function pr(tt) {
      if (!(rt = Fr.exec(tt))) throw new Error("invalid format: " + tt);
      var rt;
      return new ar({
        fill: rt[1],
        align: rt[2],
        sign: rt[3],
        symbol: rt[4],
        zero: rt[5],
        width: rt[6],
        comma: rt[7],
        precision: rt[8] && rt[8].slice(1),
        trim: rt[9],
        type: rt[10]
      })
    }

    function ar(tt) {
      this.fill = void 0 === tt.fill ? " " : tt.fill + "", this.align = void 0 === tt.align ? ">" : tt.align + "", this.sign = void 0 === tt.sign ? "-" : tt.sign + "", this.symbol = void 0 === tt.symbol ? "" : tt.symbol + "", this.zero = !!tt.zero, this.width = void 0 === tt.width ? void 0 : +tt.width, this.comma = !!tt.comma, this.precision = void 0 === tt.precision ? void 0 : +tt.precision, this.trim = !!tt.trim, this.type = void 0 === tt.type ? "" : tt.type + ""
    }

    function sr(tt, rt) {
      if (!isFinite(tt) || 0 === tt) return null;
      var Bt = (tt = rt ? tt.toExponential(rt - 1) : tt.toExponential()).indexOf("e"),
        kt = tt.slice(0, Bt);
      return [kt.length > 1 ? kt[0] + kt.slice(2) : kt, +tt.slice(Bt + 1)]
    }

    function Cr(tt) {
      return (tt = sr(Math.abs(tt))) ? tt[1] : NaN
    }

    function Vr(tt, rt) {
      var Bt = sr(tt, rt);
      if (!Bt) return tt + "";
      var kt = Bt[0],
        St = Bt[1];
      return St < 0 ? "0." + new Array(-St).join("0") + kt : kt.length > St + 1 ? kt.slice(0, St + 1) + "." + kt.slice(St + 1) : kt + new Array(St - kt.length + 2).join("0")
    }
    pr.prototype = ar.prototype, ar.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const Tr = {
      "%": (tt, rt) => (100 * tt).toFixed(rt),
      b: tt => Math.round(tt).toString(2),
      c: tt => tt + "",
      d: function(tt) {
        return Math.abs(tt = Math.round(tt)) >= 1e21 ? tt.toLocaleString("en").replace(/,/g, "") : tt.toString(10)
      },
      e: (tt, rt) => tt.toExponential(rt),
      f: (tt, rt) => tt.toFixed(rt),
      g: (tt, rt) => tt.toPrecision(rt),
      o: tt => Math.round(tt).toString(8),
      p: (tt, rt) => Vr(100 * tt, rt),
      r: Vr,
      s: function(tt, rt) {
        var Bt = sr(tt, rt);
        if (!Bt) return mr = void 0, tt.toPrecision(rt);
        var kt = Bt[0],
          St = Bt[1],
          Nt = St - (mr = 3 * Math.max(-8, Math.min(8, Math.floor(St / 3)))) + 1,
          gt = kt.length;
        return Nt === gt ? kt : Nt > gt ? kt + new Array(Nt - gt + 1).join("0") : Nt > 0 ? kt.slice(0, Nt) + "." + kt.slice(Nt) : "0." + new Array(1 - Nt).join("0") + sr(tt, Math.max(0, rt + Nt - 1))[0]
      },
      X: tt => Math.round(tt).toString(16).toUpperCase(),
      x: tt => Math.round(tt).toString(16)
    };

    function ur(tt) {
      return tt
    }
    var Jr, Ar, qr, zr = Array.prototype.map,
      lr = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function or(tt) {
      var rt, Bt, kt = void 0 === tt.grouping || void 0 === tt.thousands ? ur : (rt = zr.call(tt.grouping, Number), Bt = tt.thousands + "", function(tt, kt) {
          for (var St = tt.length, Nt = [], gt = 0, Lt = rt[0], Yt = 0; St > 0 && Lt > 0 && (Yt + Lt + 1 > kt && (Lt = Math.max(1, kt - Yt)), Nt.push(tt.substring(St -= Lt, St + Lt)), !((Yt += Lt + 1) > kt));) Lt = rt[gt = (gt + 1) % rt.length];
          return Nt.reverse().join(Bt)
        }),
        St = void 0 === tt.currency ? "" : tt.currency[0] + "",
        Nt = void 0 === tt.currency ? "" : tt.currency[1] + "",
        gt = void 0 === tt.decimal ? "." : tt.decimal + "",
        Lt = void 0 === tt.numerals ? ur : function(tt) {
          return function(rt) {
            return rt.replace(/[0-9]/g, (function(rt) {
              return tt[+rt]
            }))
          }
        }(zr.call(tt.numerals, String)),
        Yt = void 0 === tt.percent ? "%" : tt.percent + "",
        Dt = void 0 === tt.minus ? "\u2212" : tt.minus + "",
        dt = void 0 === tt.nan ? "NaN" : tt.nan + "";

      function xt(tt, rt) {
        var Bt = (tt = pr(tt)).fill,
          xt = tt.align,
          nt = tt.sign,
          Ut = tt.symbol,
          Mt = tt.zero,
          it = tt.width,
          Wt = tt.comma,
          ft = tt.precision,
          Kt = tt.trim,
          Zt = tt.type;
        "n" === Zt ? (Wt = !0, Zt = "g") : Tr[Zt] || (void 0 === ft && (ft = 12), Kt = !0, Zt = "g"), (Mt || "0" === Bt && "=" === xt) && (Mt = !0, Bt = "0", xt = "=");
        var Xt = (rt && void 0 !== rt.prefix ? rt.prefix : "") + ("$" === Ut ? St : "#" === Ut && /[boxX]/.test(Zt) ? "0" + Zt.toLowerCase() : ""),
          Qt = ("$" === Ut ? Nt : /[%p]/.test(Zt) ? Yt : "") + (rt && void 0 !== rt.suffix ? rt.suffix : ""),
          wt = Tr[Zt],
          ht = /[defgprs%]/.test(Zt);

        function Ot(tt) {
          var rt, St, Nt, Yt = Xt,
            Ut = Qt;
          if ("c" === Zt) Ut = wt(tt) + Ut, tt = "";
          else {
            var Ot = (tt = +tt) < 0 || 1 / tt < 0;
            if (tt = isNaN(tt) ? dt : wt(Math.abs(tt), ft), Kt && (tt = function(tt) {
                tt: for (var rt, Bt = tt.length, kt = 1, St = -1; kt < Bt; ++kt) switch (tt[kt]) {
                  case ".":
                    St = rt = kt;
                    break;
                  case "0":
                    0 === St && (St = kt), rt = kt;
                    break;
                  default:
                    if (!+tt[kt]) break tt;
                    St > 0 && (St = 0)
                }
                return St > 0 ? tt.slice(0, St) + tt.slice(rt + 1) : tt
              }(tt)), Ot && 0 === +tt && "+" !== nt && (Ot = !1), Yt = (Ot ? "(" === nt ? nt : Dt : "-" === nt || "(" === nt ? "" : nt) + Yt, Ut = ("s" !== Zt || isNaN(tt) || void 0 === mr ? "" : lr[8 + mr / 3]) + Ut + (Ot && "(" === nt ? ")" : ""), ht)
              for (rt = -1, St = tt.length; ++rt < St;)
                if (48 > (Nt = tt.charCodeAt(rt)) || Nt > 57) {
                  Ut = (46 === Nt ? gt + tt.slice(rt + 1) : tt.slice(rt)) + Ut, tt = tt.slice(0, rt);
                  break
                }
          }
          Wt && !Mt && (tt = kt(tt, 1 / 0));
          var jt = Yt.length + tt.length + Ut.length,
            Pt = jt < it ? new Array(it - jt + 1).join(Bt) : "";
          switch (Wt && Mt && (tt = kt(Pt + tt, Pt.length ? it - Ut.length : 1 / 0), Pt = ""), xt) {
            case "<":
              tt = Yt + tt + Ut + Pt;
              break;
            case "=":
              tt = Yt + Pt + tt + Ut;
              break;
            case "^":
              tt = Pt.slice(0, jt = Pt.length >> 1) + Yt + tt + Ut + Pt.slice(jt);
              break;
            default:
              tt = Pt + Yt + tt + Ut
          }
          return Lt(tt)
        }
        return ft = void 0 === ft ? 6 : /[gprs]/.test(Zt) ? Math.max(1, Math.min(21, ft)) : Math.max(0, Math.min(20, ft)), Ot.toString = function() {
          return tt + ""
        }, Ot
      }
      return {
        format: xt,
        formatPrefix: function(tt, rt) {
          var Bt = 3 * Math.max(-8, Math.min(8, Math.floor(Cr(rt) / 3))),
            kt = Math.pow(10, -Bt),
            St = xt(((tt = pr(tt)).type = "f", tt), {
              suffix: lr[8 + Bt / 3]
            });
          return function(tt) {
            return St(kt * tt)
          }
        }
      }
    }

    function er(tt, rt, Bt, kt) {
      var St, Nt = xt(tt, rt, Bt);
      switch ((kt = pr(null == kt ? ",f" : kt)).type) {
        case "s":
          var gt = Math.max(Math.abs(tt), Math.abs(rt));
          return null != kt.precision || isNaN(St = function(tt, rt) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(Cr(rt) / 3))) - Cr(Math.abs(tt)))
          }(Nt, gt)) || (kt.precision = St), qr(kt, gt);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != kt.precision || isNaN(St = function(tt, rt) {
            return tt = Math.abs(tt), rt = Math.abs(rt) - tt, Math.max(0, Cr(rt) - Cr(tt)) + 1
          }(Nt, Math.max(Math.abs(tt), Math.abs(rt)))) || (kt.precision = St - ("e" === kt.type));
          break;
        case "f":
        case "%":
          null != kt.precision || isNaN(St = function(tt) {
            return Math.max(0, -Cr(Math.abs(tt)))
          }(Nt)) || (kt.precision = St - 2 * ("%" === kt.type))
      }
      return Ar(kt)
    }

    function Hr(tt) {
      var rt = tt.domain;
      return tt.ticks = function(tt) {
        var Bt = rt();
        return Dt(Bt[0], Bt[Bt.length - 1], null == tt ? 10 : tt)
      }, tt.tickFormat = function(tt, Bt) {
        var kt = rt();
        return er(kt[0], kt[kt.length - 1], null == tt ? 10 : tt, Bt)
      }, tt.nice = function(Bt) {
        null == Bt && (Bt = 10);
        var kt, St, Nt = rt(),
          gt = 0,
          Lt = Nt.length - 1,
          Yt = Nt[gt],
          Dt = Nt[Lt],
          xt = 10;
        for (Dt < Yt && (St = Yt, Yt = Dt, Dt = St, St = gt, gt = Lt, Lt = St); xt-- > 0;) {
          if ((St = dt(Yt, Dt, Bt)) === kt) return Nt[gt] = Yt, Nt[Lt] = Dt, rt(Nt);
          if (St > 0) Yt = Math.floor(Yt / St) * St, Dt = Math.ceil(Dt / St) * St;
          else {
            if (!(St < 0)) break;
            Yt = Math.ceil(Yt * St) / St, Dt = Math.floor(Dt * St) / St
          }
          kt = St
        }
        return tt
      }, tt
    }

    function vr() {
      var tt = br();
      return tt.copy = function() {
        return Pr(tt, vr())
      }, yr.g.apply(tt, arguments), Hr(tt)
    }

    function Ir(tt) {
      var rt;

      function Bt(tt) {
        return null == tt || isNaN(tt = +tt) ? rt : tt
      }
      return Bt.invert = Bt, Bt.domain = Bt.range = function(rt) {
        return arguments.length ? (tt = Array.from(rt, Xr), Bt) : tt.slice()
      }, Bt.unknown = function(tt) {
        return arguments.length ? (rt = tt, Bt) : rt
      }, Bt.copy = function() {
        return Ir(tt).unknown(rt)
      }, tt = arguments.length ? Array.from(tt, Xr) : [0, 1], Hr(Bt)
    }

    function Gr(tt, rt) {
      var Bt, kt = 0,
        St = (tt = tt.slice()).length - 1,
        Nt = tt[kt],
        gt = tt[St];
      return gt < Nt && (Bt = kt, kt = St, St = Bt, Bt = Nt, Nt = gt, gt = Bt), tt[kt] = rt.floor(Nt), tt[St] = rt.ceil(gt), tt
    }

    function Rr(tt) {
      return Math.log(tt)
    }

    function Er(tt) {
      return Math.exp(tt)
    }

    function tB(tt) {
      return -Math.log(-tt)
    }

    function rB(tt) {
      return -Math.exp(-tt)
    }

    function BB(tt) {
      return isFinite(tt) ? +("1e" + tt) : tt < 0 ? 0 : tt
    }

    function kB(tt) {
      return (rt, Bt) => -tt(-rt, Bt)
    }

    function SB(tt) {
      const rt = tt(Rr, Er),
        Bt = rt.domain;
      let kt, St, Nt = 10;

      function gt() {
        return kt = function(tt) {
          return tt === Math.E ? Math.log : 10 === tt && Math.log10 || 2 === tt && Math.log2 || (tt = Math.log(tt), rt => Math.log(rt) / tt)
        }(Nt), St = function(tt) {
          return 10 === tt ? BB : tt === Math.E ? Math.exp : rt => Math.pow(tt, rt)
        }(Nt), Bt()[0] < 0 ? (kt = kB(kt), St = kB(St), tt(tB, rB)) : tt(Rr, Er), rt
      }
      return rt.base = function(tt) {
        return arguments.length ? (Nt = +tt, gt()) : Nt
      }, rt.domain = function(tt) {
        return arguments.length ? (Bt(tt), gt()) : Bt()
      }, rt.ticks = tt => {
        const rt = Bt();
        let gt = rt[0],
          Lt = rt[rt.length - 1];
        const Yt = Lt < gt;
        Yt && ([gt, Lt] = [Lt, gt]);
        let dt, xt, nt = kt(gt),
          Ut = kt(Lt);
        const Mt = null == tt ? 10 : +tt;
        let it = [];
        if (!(Nt % 1) && Ut - nt < Mt) {
          if (nt = Math.floor(nt), Ut = Math.ceil(Ut), gt > 0) {
            for (; nt <= Ut; ++nt)
              for (dt = 1; dt < Nt; ++dt)
                if (xt = nt < 0 ? dt / St(-nt) : dt * St(nt), !(xt < gt)) {
                  if (xt > Lt) break;
                  it.push(xt)
                }
          } else
            for (; nt <= Ut; ++nt)
              for (dt = Nt - 1; dt >= 1; --dt)
                if (xt = nt > 0 ? dt / St(-nt) : dt * St(nt), !(xt < gt)) {
                  if (xt > Lt) break;
                  it.push(xt)
                } 2 * it.length < Mt && (it = Dt(gt, Lt, Mt))
        } else it = Dt(nt, Ut, Math.min(Ut - nt, Mt)).map(St);
        return Yt ? it.reverse() : it
      }, rt.tickFormat = (tt, Bt) => {
        if (null == tt && (tt = 10), null == Bt && (Bt = 10 === Nt ? "s" : ","), "function" !== typeof Bt && (Nt % 1 || null != (Bt = pr(Bt)).precision || (Bt.trim = !0), Bt = Ar(Bt)), tt === 1 / 0) return Bt;
        const gt = Math.max(1, Nt * tt / rt.ticks().length);
        return tt => {
          let rt = tt / St(Math.round(kt(tt)));
          return rt * Nt < Nt - .5 && (rt *= Nt), rt <= gt ? Bt(tt) : ""
        }
      }, rt.nice = () => Bt(Gr(Bt(), {
        floor: tt => St(Math.floor(kt(tt))),
        ceil: tt => St(Math.ceil(kt(tt)))
      })), rt
    }

    function NB() {
      const tt = SB(cr()).domain([1, 10]);
      return tt.copy = () => Pr(tt, NB()).base(tt.base()), yr.g.apply(tt, arguments), tt
    }

    function gB(tt) {
      return function(rt) {
        return Math.sign(rt) * Math.log1p(Math.abs(rt / tt))
      }
    }

    function LB(tt) {
      return function(rt) {
        return Math.sign(rt) * Math.expm1(Math.abs(rt)) * tt
      }
    }

    function YB(tt) {
      var rt = 1,
        Bt = tt(gB(rt), LB(rt));
      return Bt.constant = function(Bt) {
        return arguments.length ? tt(gB(rt = +Bt), LB(rt)) : rt
      }, Hr(Bt)
    }

    function DB() {
      var tt = YB(cr());
      return tt.copy = function() {
        return Pr(tt, DB()).constant(tt.constant())
      }, yr.g.apply(tt, arguments)
    }
    Jr = or({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), Ar = Jr.format, qr = Jr.formatPrefix;
    var dB = Bt(9460);

    function xB(tt) {
      return function(rt) {
        return rt < 0 ? -Math.pow(-rt, tt) : Math.pow(rt, tt)
      }
    }

    function nB(tt) {
      return tt < 0 ? -Math.sqrt(-tt) : Math.sqrt(tt)
    }

    function UB(tt) {
      return tt < 0 ? -tt * tt : tt * tt
    }

    function MB(tt) {
      var rt = tt(wr, wr),
        Bt = 1;
      return rt.exponent = function(rt) {
        return arguments.length ? 1 === (Bt = +rt) ? tt(wr, wr) : .5 === Bt ? tt(nB, UB) : tt(xB(Bt), xB(1 / Bt)) : Bt
      }, Hr(rt)
    }

    function iB() {
      var tt = MB(cr());
      return tt.copy = function() {
        return Pr(tt, iB()).exponent(tt.exponent())
      }, yr.g.apply(tt, arguments), tt
    }

    function WB() {
      return iB.apply(null, arguments).exponent(.5)
    }

    function fB(tt) {
      return Math.sign(tt) * tt * tt
    }

    function KB() {
      var tt, rt = br(),
        Bt = [0, 1],
        kt = !1;

      function St(Bt) {
        var St = function(tt) {
          return Math.sign(tt) * Math.sqrt(Math.abs(tt))
        }(rt(Bt));
        return isNaN(St) ? tt : kt ? Math.round(St) : St
      }
      return St.invert = function(tt) {
        return rt.invert(fB(tt))
      }, St.domain = function(tt) {
        return arguments.length ? (rt.domain(tt), St) : rt.domain()
      }, St.range = function(tt) {
        return arguments.length ? (rt.range((Bt = Array.from(tt, Xr)).map(fB)), St) : Bt.slice()
      }, St.rangeRound = function(tt) {
        return St.range(tt).round(!0)
      }, St.round = function(tt) {
        return arguments.length ? (kt = !!tt, St) : kt
      }, St.clamp = function(tt) {
        return arguments.length ? (rt.clamp(tt), St) : rt.clamp()
      }, St.unknown = function(rt) {
        return arguments.length ? (tt = rt, St) : tt
      }, St.copy = function() {
        return KB(rt.domain(), Bt).round(kt).clamp(rt.clamp()).unknown(tt)
      }, yr.g.apply(St, arguments), Hr(St)
    }

    function ZB(tt, rt) {
      let Bt;
      if (void 0 === rt)
        for (const kt of tt) null != kt && (Bt < kt || void 0 === Bt && kt >= kt) && (Bt = kt);
      else {
        let kt = -1;
        for (let St of tt) null != (St = rt(St, ++kt, tt)) && (Bt < St || void 0 === Bt && St >= St) && (Bt = St)
      }
      return Bt
    }

    function XB(tt, rt) {
      let Bt;
      if (void 0 === rt)
        for (const kt of tt) null != kt && (Bt > kt || void 0 === Bt && kt >= kt) && (Bt = kt);
      else {
        let kt = -1;
        for (let St of tt) null != (St = rt(St, ++kt, tt)) && (Bt > St || void 0 === Bt && St >= St) && (Bt = St)
      }
      return Bt
    }

    function QB() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nt;
      if (tt === nt) return wB;
      if ("function" !== typeof tt) throw new TypeError("compare is not a function");
      return (rt, Bt) => {
        const kt = tt(rt, Bt);
        return kt || 0 === kt ? kt : (0 === tt(Bt, Bt)) - (0 === tt(rt, rt))
      }
    }

    function wB(tt, rt) {
      return (null == tt || !(tt >= tt)) - (null == rt || !(rt >= rt)) || (tt < rt ? -1 : tt > rt ? 1 : 0)
    }

    function hB(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        St = arguments.length > 4 ? arguments[4] : void 0;
      if (rt = Math.floor(rt), Bt = Math.floor(Math.max(0, Bt)), kt = Math.floor(Math.min(tt.length - 1, kt)), !(Bt <= rt && rt <= kt)) return tt;
      for (St = void 0 === St ? wB : QB(St); kt > Bt;) {
        if (kt - Bt > 600) {
          const Nt = kt - Bt + 1,
            gt = rt - Bt + 1,
            Lt = Math.log(Nt),
            Yt = .5 * Math.exp(2 * Lt / 3),
            Dt = .5 * Math.sqrt(Lt * Yt * (Nt - Yt) / Nt) * (gt - Nt / 2 < 0 ? -1 : 1);
          hB(tt, rt, Math.max(Bt, Math.floor(rt - gt * Yt / Nt + Dt)), Math.min(kt, Math.floor(rt + (Nt - gt) * Yt / Nt + Dt)), St)
        }
        const Nt = tt[rt];
        let gt = Bt,
          Lt = kt;
        for (OB(tt, Bt, rt), St(tt[kt], Nt) > 0 && OB(tt, Bt, kt); gt < Lt;) {
          for (OB(tt, gt, Lt), ++gt, --Lt; St(tt[gt], Nt) < 0;) ++gt;
          for (; St(tt[Lt], Nt) > 0;) --Lt
        }
        0 === St(tt[Bt], Nt) ? OB(tt, Bt, Lt) : (++Lt, OB(tt, Lt, kt)), Lt <= rt && (Bt = Lt + 1), rt <= Lt && (kt = Lt - 1)
      }
      return tt
    }

    function OB(tt, rt, Bt) {
      const kt = tt[rt];
      tt[rt] = tt[Bt], tt[Bt] = kt
    }

    function jB(tt, rt, Bt) {
      if (tt = Float64Array.from(function*(tt, rt) {
          if (void 0 === rt)
            for (let Bt of tt) null != Bt && (Bt = +Bt) >= Bt && (yield Bt);
          else {
            let Bt = -1;
            for (let kt of tt) null != (kt = rt(kt, ++Bt, tt)) && (kt = +kt) >= kt && (yield kt)
          }
        }(tt, Bt)), (kt = tt.length) && !isNaN(rt = +rt)) {
        if (rt <= 0 || kt < 2) return XB(tt);
        if (rt >= 1) return ZB(tt);
        var kt, St = (kt - 1) * rt,
          Nt = Math.floor(St),
          gt = ZB(hB(tt, Nt).subarray(0, Nt + 1));
        return gt + (XB(tt.subarray(Nt + 1)) - gt) * (St - Nt)
      }
    }

    function PB(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Wt;
      if ((kt = tt.length) && !isNaN(rt = +rt)) {
        if (rt <= 0 || kt < 2) return +Bt(tt[0], 0, tt);
        if (rt >= 1) return +Bt(tt[kt - 1], kt - 1, tt);
        var kt, St = (kt - 1) * rt,
          Nt = Math.floor(St),
          gt = +Bt(tt[Nt], Nt, tt);
        return gt + (+Bt(tt[Nt + 1], Nt + 1, tt) - gt) * (St - Nt)
      }
    }

    function cB() {
      var tt, rt = [],
        Bt = [],
        kt = [];

      function St() {
        var tt = 0,
          St = Math.max(1, Bt.length);
        for (kt = new Array(St - 1); ++tt < St;) kt[tt - 1] = PB(rt, tt / St);
        return Nt
      }

      function Nt(rt) {
        return null == rt || isNaN(rt = +rt) ? tt : Bt[Zt(kt, rt)]
      }
      return Nt.invertExtent = function(tt) {
        var St = Bt.indexOf(tt);
        return St < 0 ? [NaN, NaN] : [St > 0 ? kt[St - 1] : rt[0], St < kt.length ? kt[St] : rt[rt.length - 1]]
      }, Nt.domain = function(tt) {
        if (!arguments.length) return rt.slice();
        rt = [];
        for (let Bt of tt) null == Bt || isNaN(Bt = +Bt) || rt.push(Bt);
        return rt.sort(nt), St()
      }, Nt.range = function(tt) {
        return arguments.length ? (Bt = Array.from(tt), St()) : Bt.slice()
      }, Nt.unknown = function(rt) {
        return arguments.length ? (tt = rt, Nt) : tt
      }, Nt.quantiles = function() {
        return kt.slice()
      }, Nt.copy = function() {
        return cB().domain(rt).range(Bt).unknown(tt)
      }, yr.g.apply(Nt, arguments)
    }

    function bB() {
      var tt, rt = 0,
        Bt = 1,
        kt = 1,
        St = [.5],
        Nt = [0, 1];

      function gt(rt) {
        return null != rt && rt <= rt ? Nt[Zt(St, rt, 0, kt)] : tt
      }

      function Lt() {
        var tt = -1;
        for (St = new Array(kt); ++tt < kt;) St[tt] = ((tt + 1) * Bt - (tt - kt) * rt) / (kt + 1);
        return gt
      }
      return gt.domain = function(tt) {
        return arguments.length ? ([rt, Bt] = tt, rt = +rt, Bt = +Bt, Lt()) : [rt, Bt]
      }, gt.range = function(tt) {
        return arguments.length ? (kt = (Nt = Array.from(tt)).length - 1, Lt()) : Nt.slice()
      }, gt.invertExtent = function(tt) {
        var gt = Nt.indexOf(tt);
        return gt < 0 ? [NaN, NaN] : gt < 1 ? [rt, St[0]] : gt >= kt ? [St[kt - 1], Bt] : [St[gt - 1], St[gt]]
      }, gt.unknown = function(rt) {
        return arguments.length ? (tt = rt, gt) : gt
      }, gt.thresholds = function() {
        return St.slice()
      }, gt.copy = function() {
        return bB().domain([rt, Bt]).range(Nt).unknown(tt)
      }, yr.g.apply(Hr(gt), arguments)
    }

    function mB() {
      var tt, rt = [.5],
        Bt = [0, 1],
        kt = 1;

      function St(St) {
        return null != St && St <= St ? Bt[Zt(rt, St, 0, kt)] : tt
      }
      return St.domain = function(tt) {
        return arguments.length ? (rt = Array.from(tt), kt = Math.min(rt.length, Bt.length - 1), St) : rt.slice()
      }, St.range = function(tt) {
        return arguments.length ? (Bt = Array.from(tt), kt = Math.min(rt.length, Bt.length - 1), St) : Bt.slice()
      }, St.invertExtent = function(tt) {
        var kt = Bt.indexOf(tt);
        return [rt[kt - 1], rt[kt]]
      }, St.unknown = function(rt) {
        return arguments.length ? (tt = rt, St) : tt
      }, St.copy = function() {
        return mB().domain(rt).range(Bt).unknown(tt)
      }, yr.g.apply(St, arguments)
    }
    const yB = 1e3,
      FB = 6e4,
      pB = 36e5,
      aB = 864e5,
      sB = 6048e5,
      CB = 2592e6,
      VB = 31536e6,
      TB = new Date,
      uB = new Date;

    function JB(tt, rt, Bt, kt) {
      function St(rt) {
        return tt(rt = 0 === arguments.length ? new Date : new Date(+rt)), rt
      }
      return St.floor = rt => (tt(rt = new Date(+rt)), rt), St.ceil = Bt => (tt(Bt = new Date(Bt - 1)), rt(Bt, 1), tt(Bt), Bt), St.round = tt => {
        const rt = St(tt),
          Bt = St.ceil(tt);
        return tt - rt < Bt - tt ? rt : Bt
      }, St.offset = (tt, Bt) => (rt(tt = new Date(+tt), null == Bt ? 1 : Math.floor(Bt)), tt), St.range = (Bt, kt, Nt) => {
        const gt = [];
        if (Bt = St.ceil(Bt), Nt = null == Nt ? 1 : Math.floor(Nt), !(Bt < kt) || !(Nt > 0)) return gt;
        let Lt;
        do {
          gt.push(Lt = new Date(+Bt)), rt(Bt, Nt), tt(Bt)
        } while (Lt < Bt && Bt < kt);
        return gt
      }, St.filter = Bt => JB((rt => {
        if (rt >= rt)
          for (; tt(rt), !Bt(rt);) rt.setTime(rt - 1)
      }), ((tt, kt) => {
        if (tt >= tt)
          if (kt < 0)
            for (; ++kt <= 0;)
              for (; rt(tt, -1), !Bt(tt););
          else
            for (; --kt >= 0;)
              for (; rt(tt, 1), !Bt(tt););
      })), Bt && (St.count = (rt, kt) => (TB.setTime(+rt), uB.setTime(+kt), tt(TB), tt(uB), Math.floor(Bt(TB, uB))), St.every = tt => (tt = Math.floor(tt), isFinite(tt) && tt > 0 ? tt > 1 ? St.filter(kt ? rt => kt(rt) % tt === 0 : rt => St.count(0, rt) % tt === 0) : St : null)), St
    }
    const AB = JB((() => {}), ((tt, rt) => {
      tt.setTime(+tt + rt)
    }), ((tt, rt) => rt - tt));
    AB.every = tt => (tt = Math.floor(tt), isFinite(tt) && tt > 0 ? tt > 1 ? JB((rt => {
      rt.setTime(Math.floor(rt / tt) * tt)
    }), ((rt, Bt) => {
      rt.setTime(+rt + Bt * tt)
    }), ((rt, Bt) => (Bt - rt) / tt)) : AB : null);
    AB.range;
    const qB = JB((tt => {
        tt.setTime(tt - tt.getMilliseconds())
      }), ((tt, rt) => {
        tt.setTime(+tt + rt * yB)
      }), ((tt, rt) => (rt - tt) / yB), (tt => tt.getUTCSeconds())),
      zB = (qB.range, JB((tt => {
        tt.setTime(tt - tt.getMilliseconds() - tt.getSeconds() * yB)
      }), ((tt, rt) => {
        tt.setTime(+tt + rt * FB)
      }), ((tt, rt) => (rt - tt) / FB), (tt => tt.getMinutes()))),
      lB = (zB.range, JB((tt => {
        tt.setUTCSeconds(0, 0)
      }), ((tt, rt) => {
        tt.setTime(+tt + rt * FB)
      }), ((tt, rt) => (rt - tt) / FB), (tt => tt.getUTCMinutes()))),
      oB = (lB.range, JB((tt => {
        tt.setTime(tt - tt.getMilliseconds() - tt.getSeconds() * yB - tt.getMinutes() * FB)
      }), ((tt, rt) => {
        tt.setTime(+tt + rt * pB)
      }), ((tt, rt) => (rt - tt) / pB), (tt => tt.getHours()))),
      eB = (oB.range, JB((tt => {
        tt.setUTCMinutes(0, 0, 0)
      }), ((tt, rt) => {
        tt.setTime(+tt + rt * pB)
      }), ((tt, rt) => (rt - tt) / pB), (tt => tt.getUTCHours()))),
      HB = (eB.range, JB((tt => tt.setHours(0, 0, 0, 0)), ((tt, rt) => tt.setDate(tt.getDate() + rt)), ((tt, rt) => (rt - tt - (rt.getTimezoneOffset() - tt.getTimezoneOffset()) * FB) / aB), (tt => tt.getDate() - 1))),
      vB = (HB.range, JB((tt => {
        tt.setUTCHours(0, 0, 0, 0)
      }), ((tt, rt) => {
        tt.setUTCDate(tt.getUTCDate() + rt)
      }), ((tt, rt) => (rt - tt) / aB), (tt => tt.getUTCDate() - 1))),
      IB = (vB.range, JB((tt => {
        tt.setUTCHours(0, 0, 0, 0)
      }), ((tt, rt) => {
        tt.setUTCDate(tt.getUTCDate() + rt)
      }), ((tt, rt) => (rt - tt) / aB), (tt => Math.floor(tt / aB))));
    IB.range;

    function GB(tt) {
      return JB((rt => {
        rt.setDate(rt.getDate() - (rt.getDay() + 7 - tt) % 7), rt.setHours(0, 0, 0, 0)
      }), ((tt, rt) => {
        tt.setDate(tt.getDate() + 7 * rt)
      }), ((tt, rt) => (rt - tt - (rt.getTimezoneOffset() - tt.getTimezoneOffset()) * FB) / sB))
    }
    const RB = GB(0),
      EB = GB(1),
      tk = GB(2),
      rk = GB(3),
      Bk = GB(4),
      kk = GB(5),
      Sk = GB(6);
    RB.range, EB.range, tk.range, rk.range, Bk.range, kk.range, Sk.range;

    function Nk(tt) {
      return JB((rt => {
        rt.setUTCDate(rt.getUTCDate() - (rt.getUTCDay() + 7 - tt) % 7), rt.setUTCHours(0, 0, 0, 0)
      }), ((tt, rt) => {
        tt.setUTCDate(tt.getUTCDate() + 7 * rt)
      }), ((tt, rt) => (rt - tt) / sB))
    }
    const gk = Nk(0),
      Lk = Nk(1),
      Yk = Nk(2),
      Dk = Nk(3),
      dk = Nk(4),
      xk = Nk(5),
      nk = Nk(6),
      Uk = (gk.range, Lk.range, Yk.range, Dk.range, dk.range, xk.range, nk.range, JB((tt => {
        tt.setDate(1), tt.setHours(0, 0, 0, 0)
      }), ((tt, rt) => {
        tt.setMonth(tt.getMonth() + rt)
      }), ((tt, rt) => rt.getMonth() - tt.getMonth() + 12 * (rt.getFullYear() - tt.getFullYear())), (tt => tt.getMonth()))),
      Mk = (Uk.range, JB((tt => {
        tt.setUTCDate(1), tt.setUTCHours(0, 0, 0, 0)
      }), ((tt, rt) => {
        tt.setUTCMonth(tt.getUTCMonth() + rt)
      }), ((tt, rt) => rt.getUTCMonth() - tt.getUTCMonth() + 12 * (rt.getUTCFullYear() - tt.getUTCFullYear())), (tt => tt.getUTCMonth()))),
      ik = (Mk.range, JB((tt => {
        tt.setMonth(0, 1), tt.setHours(0, 0, 0, 0)
      }), ((tt, rt) => {
        tt.setFullYear(tt.getFullYear() + rt)
      }), ((tt, rt) => rt.getFullYear() - tt.getFullYear()), (tt => tt.getFullYear())));
    ik.every = tt => isFinite(tt = Math.floor(tt)) && tt > 0 ? JB((rt => {
      rt.setFullYear(Math.floor(rt.getFullYear() / tt) * tt), rt.setMonth(0, 1), rt.setHours(0, 0, 0, 0)
    }), ((rt, Bt) => {
      rt.setFullYear(rt.getFullYear() + Bt * tt)
    })) : null;
    ik.range;
    const Wk = JB((tt => {
      tt.setUTCMonth(0, 1), tt.setUTCHours(0, 0, 0, 0)
    }), ((tt, rt) => {
      tt.setUTCFullYear(tt.getUTCFullYear() + rt)
    }), ((tt, rt) => rt.getUTCFullYear() - tt.getUTCFullYear()), (tt => tt.getUTCFullYear()));
    Wk.every = tt => isFinite(tt = Math.floor(tt)) && tt > 0 ? JB((rt => {
      rt.setUTCFullYear(Math.floor(rt.getUTCFullYear() / tt) * tt), rt.setUTCMonth(0, 1), rt.setUTCHours(0, 0, 0, 0)
    }), ((rt, Bt) => {
      rt.setUTCFullYear(rt.getUTCFullYear() + Bt * tt)
    })) : null;
    Wk.range;

    function fk(tt, rt, Bt, kt, St, Nt) {
      const gt = [
        [qB, 1, yB],
        [qB, 5, 5e3],
        [qB, 15, 15e3],
        [qB, 30, 3e4],
        [Nt, 1, FB],
        [Nt, 5, 3e5],
        [Nt, 15, 9e5],
        [Nt, 30, 18e5],
        [St, 1, pB],
        [St, 3, 108e5],
        [St, 6, 216e5],
        [St, 12, 432e5],
        [kt, 1, aB],
        [kt, 2, 1728e5],
        [Bt, 1, sB],
        [rt, 1, CB],
        [rt, 3, 7776e6],
        [tt, 1, VB]
      ];

      function Lt(rt, Bt, kt) {
        const St = Math.abs(Bt - rt) / kt,
          Nt = Mt((tt => {
            let [, , rt] = tt;
            return rt
          })).right(gt, St);
        if (Nt === gt.length) return tt.every(xt(rt / VB, Bt / VB, kt));
        if (0 === Nt) return AB.every(Math.max(xt(rt, Bt, kt), 1));
        const [Lt, Yt] = gt[St / gt[Nt - 1][2] < gt[Nt][2] / St ? Nt - 1 : Nt];
        return Lt.every(Yt)
      }
      return [function(tt, rt, Bt) {
        const kt = rt < tt;
        kt && ([tt, rt] = [rt, tt]);
        const St = Bt && "function" === typeof Bt.range ? Bt : Lt(tt, rt, Bt),
          Nt = St ? St.range(tt, +rt + 1) : [];
        return kt ? Nt.reverse() : Nt
      }, Lt]
    }
    const [Kk, Zk] = fk(Wk, Mk, gk, IB, eB, lB), [Xk, Qk] = fk(ik, Uk, RB, HB, oB, zB);

    function wk(tt) {
      if (0 <= tt.y && tt.y < 100) {
        var rt = new Date(-1, tt.m, tt.d, tt.H, tt.M, tt.S, tt.L);
        return rt.setFullYear(tt.y), rt
      }
      return new Date(tt.y, tt.m, tt.d, tt.H, tt.M, tt.S, tt.L)
    }

    function hk(tt) {
      if (0 <= tt.y && tt.y < 100) {
        var rt = new Date(Date.UTC(-1, tt.m, tt.d, tt.H, tt.M, tt.S, tt.L));
        return rt.setUTCFullYear(tt.y), rt
      }
      return new Date(Date.UTC(tt.y, tt.m, tt.d, tt.H, tt.M, tt.S, tt.L))
    }

    function Ok(tt, rt, Bt) {
      return {
        y: tt,
        m: rt,
        d: Bt,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var jk, Pk, ck, bk = {
        "-": "",
        _: " ",
        0: "0"
      },
      mk = /^\s*\d+/,
      yk = /^%/,
      Fk = /[\\^$*+?|[\]().{}]/g;

    function pk(tt, rt, Bt) {
      var kt = tt < 0 ? "-" : "",
        St = (kt ? -tt : tt) + "",
        Nt = St.length;
      return kt + (Nt < Bt ? new Array(Bt - Nt + 1).join(rt) + St : St)
    }

    function ak(tt) {
      return tt.replace(Fk, "\\$&")
    }

    function sk(tt) {
      return new RegExp("^(?:" + tt.map(ak).join("|") + ")", "i")
    }

    function Ck(tt) {
      return new Map(tt.map(((tt, rt) => [tt.toLowerCase(), rt])))
    }

    function Vk(tt, rt, Bt) {
      var kt = mk.exec(rt.slice(Bt, Bt + 1));
      return kt ? (tt.w = +kt[0], Bt + kt[0].length) : -1
    }

    function Tk(tt, rt, Bt) {
      var kt = mk.exec(rt.slice(Bt, Bt + 1));
      return kt ? (tt.u = +kt[0], Bt + kt[0].length) : -1
    }

    function uk(tt, rt, Bt) {
      var kt = mk.exec(rt.slice(Bt, Bt + 2));
      return kt ? (tt.U = +kt[0], Bt + kt[0].length) : -1
    }

    function Jk(tt, rt, Bt) {
      var kt = mk.exec(rt.slice(Bt, Bt + 2));
      return kt ? (tt.V = +kt[0], Bt + kt[0].length) : -1
    }

    function Ak(tt, rt, Bt) {
      var kt = mk.exec(rt.slice(Bt, Bt + 2));
      return kt ? (tt.W = +kt[0], Bt + kt[0].length) : -1
    }

    function qk(tt, rt, Bt) {
      var kt = mk.exec(rt.slice(Bt, Bt + 4));
      return kt ? (tt.y = +kt[0], Bt + kt[0].length) : -1
    }

    function zk(tt, rt, Bt) {
      var kt = mk.exec(rt.slice(Bt, Bt + 2));
      return kt ? (tt.y = +kt[0] + (+kt[0] > 68 ? 1900 : 2e3), Bt + kt[0].length) : -1
    }

    function lk(tt, rt, Bt) {
      var kt = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(rt.slice(Bt, Bt + 6));
      return kt ? (tt.Z = kt[1] ? 0 : -(kt[2] + (kt[3] || "00")), Bt + kt[0].length) : -1
    }

    function ek(tt, rt, Bt) {
      var kt = mk.exec(rt.slice(Bt, Bt + 1));
      return kt ? (tt.q = 3 * kt[0] - 3, Bt + kt[0].length) : -1
    }

    function Hk(tt, rt, Bt) {
      var kt = mk.exec(rt.slice(Bt, Bt + 2));
      return kt ? (tt.m = kt[0] - 1, Bt + kt[0].length) : -1
    }

    function vk(tt, rt, Bt) {
      var kt = mk.exec(rt.slice(Bt, Bt + 2));
      return kt ? (tt.d = +kt[0], Bt + kt[0].length) : -1
    }

    function Ik(tt, rt, Bt) {
      var kt = mk.exec(rt.slice(Bt, Bt + 3));
      return kt ? (tt.m = 0, tt.d = +kt[0], Bt + kt[0].length) : -1
    }

    function Gk(tt, rt, Bt) {
      var kt = mk.exec(rt.slice(Bt, Bt + 2));
      return kt ? (tt.H = +kt[0], Bt + kt[0].length) : -1
    }

    function Rk(tt, rt, Bt) {
      var kt = mk.exec(rt.slice(Bt, Bt + 2));
      return kt ? (tt.M = +kt[0], Bt + kt[0].length) : -1
    }

    function Ek(tt, rt, Bt) {
      var kt = mk.exec(rt.slice(Bt, Bt + 2));
      return kt ? (tt.S = +kt[0], Bt + kt[0].length) : -1
    }

    function tS(tt, rt, Bt) {
      var kt = mk.exec(rt.slice(Bt, Bt + 3));
      return kt ? (tt.L = +kt[0], Bt + kt[0].length) : -1
    }

    function rS(tt, rt, Bt) {
      var kt = mk.exec(rt.slice(Bt, Bt + 6));
      return kt ? (tt.L = Math.floor(kt[0] / 1e3), Bt + kt[0].length) : -1
    }

    function BS(tt, rt, Bt) {
      var kt = yk.exec(rt.slice(Bt, Bt + 1));
      return kt ? Bt + kt[0].length : -1
    }

    function kS(tt, rt, Bt) {
      var kt = mk.exec(rt.slice(Bt));
      return kt ? (tt.Q = +kt[0], Bt + kt[0].length) : -1
    }

    function SS(tt, rt, Bt) {
      var kt = mk.exec(rt.slice(Bt));
      return kt ? (tt.s = +kt[0], Bt + kt[0].length) : -1
    }

    function NS(tt, rt) {
      return pk(tt.getDate(), rt, 2)
    }

    function gS(tt, rt) {
      return pk(tt.getHours(), rt, 2)
    }

    function LS(tt, rt) {
      return pk(tt.getHours() % 12 || 12, rt, 2)
    }

    function YS(tt, rt) {
      return pk(1 + HB.count(ik(tt), tt), rt, 3)
    }

    function DS(tt, rt) {
      return pk(tt.getMilliseconds(), rt, 3)
    }

    function dS(tt, rt) {
      return DS(tt, rt) + "000"
    }

    function xS(tt, rt) {
      return pk(tt.getMonth() + 1, rt, 2)
    }

    function nS(tt, rt) {
      return pk(tt.getMinutes(), rt, 2)
    }

    function US(tt, rt) {
      return pk(tt.getSeconds(), rt, 2)
    }

    function MS(tt) {
      var rt = tt.getDay();
      return 0 === rt ? 7 : rt
    }

    function iS(tt, rt) {
      return pk(RB.count(ik(tt) - 1, tt), rt, 2)
    }

    function WS(tt) {
      var rt = tt.getDay();
      return rt >= 4 || 0 === rt ? Bk(tt) : Bk.ceil(tt)
    }

    function fS(tt, rt) {
      return tt = WS(tt), pk(Bk.count(ik(tt), tt) + (4 === ik(tt).getDay()), rt, 2)
    }

    function KS(tt) {
      return tt.getDay()
    }

    function ZS(tt, rt) {
      return pk(EB.count(ik(tt) - 1, tt), rt, 2)
    }

    function XS(tt, rt) {
      return pk(tt.getFullYear() % 100, rt, 2)
    }

    function QS(tt, rt) {
      return pk((tt = WS(tt)).getFullYear() % 100, rt, 2)
    }

    function wS(tt, rt) {
      return pk(tt.getFullYear() % 1e4, rt, 4)
    }

    function hS(tt, rt) {
      var Bt = tt.getDay();
      return pk((tt = Bt >= 4 || 0 === Bt ? Bk(tt) : Bk.ceil(tt)).getFullYear() % 1e4, rt, 4)
    }

    function OS(tt) {
      var rt = tt.getTimezoneOffset();
      return (rt > 0 ? "-" : (rt *= -1, "+")) + pk(rt / 60 | 0, "0", 2) + pk(rt % 60, "0", 2)
    }

    function jS(tt, rt) {
      return pk(tt.getUTCDate(), rt, 2)
    }

    function PS(tt, rt) {
      return pk(tt.getUTCHours(), rt, 2)
    }

    function cS(tt, rt) {
      return pk(tt.getUTCHours() % 12 || 12, rt, 2)
    }

    function bS(tt, rt) {
      return pk(1 + vB.count(Wk(tt), tt), rt, 3)
    }

    function mS(tt, rt) {
      return pk(tt.getUTCMilliseconds(), rt, 3)
    }

    function yS(tt, rt) {
      return mS(tt, rt) + "000"
    }

    function FS(tt, rt) {
      return pk(tt.getUTCMonth() + 1, rt, 2)
    }

    function pS(tt, rt) {
      return pk(tt.getUTCMinutes(), rt, 2)
    }

    function aS(tt, rt) {
      return pk(tt.getUTCSeconds(), rt, 2)
    }

    function sS(tt) {
      var rt = tt.getUTCDay();
      return 0 === rt ? 7 : rt
    }

    function CS(tt, rt) {
      return pk(gk.count(Wk(tt) - 1, tt), rt, 2)
    }

    function VS(tt) {
      var rt = tt.getUTCDay();
      return rt >= 4 || 0 === rt ? dk(tt) : dk.ceil(tt)
    }

    function TS(tt, rt) {
      return tt = VS(tt), pk(dk.count(Wk(tt), tt) + (4 === Wk(tt).getUTCDay()), rt, 2)
    }

    function uS(tt) {
      return tt.getUTCDay()
    }

    function JS(tt, rt) {
      return pk(Lk.count(Wk(tt) - 1, tt), rt, 2)
    }

    function AS(tt, rt) {
      return pk(tt.getUTCFullYear() % 100, rt, 2)
    }

    function qS(tt, rt) {
      return pk((tt = VS(tt)).getUTCFullYear() % 100, rt, 2)
    }

    function zS(tt, rt) {
      return pk(tt.getUTCFullYear() % 1e4, rt, 4)
    }

    function lS(tt, rt) {
      var Bt = tt.getUTCDay();
      return pk((tt = Bt >= 4 || 0 === Bt ? dk(tt) : dk.ceil(tt)).getUTCFullYear() % 1e4, rt, 4)
    }

    function oS() {
      return "+0000"
    }

    function eS() {
      return "%"
    }

    function HS(tt) {
      return +tt
    }

    function vS(tt) {
      return Math.floor(+tt / 1e3)
    }

    function IS(tt) {
      return new Date(tt)
    }

    function GS(tt) {
      return tt instanceof Date ? +tt : +new Date(+tt)
    }

    function RS(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt) {
      var dt = br(),
        xt = dt.invert,
        nt = dt.domain,
        Ut = Dt(".%L"),
        Mt = Dt(":%S"),
        it = Dt("%I:%M"),
        Wt = Dt("%I %p"),
        ft = Dt("%a %d"),
        Kt = Dt("%b %d"),
        Zt = Dt("%B"),
        Xt = Dt("%Y");

      function Qt(tt) {
        return (Yt(tt) < tt ? Ut : Lt(tt) < tt ? Mt : gt(tt) < tt ? it : Nt(tt) < tt ? Wt : kt(tt) < tt ? St(tt) < tt ? ft : Kt : Bt(tt) < tt ? Zt : Xt)(tt)
      }
      return dt.invert = function(tt) {
        return new Date(xt(tt))
      }, dt.domain = function(tt) {
        return arguments.length ? nt(Array.from(tt, GS)) : nt().map(IS)
      }, dt.ticks = function(rt) {
        var Bt = nt();
        return tt(Bt[0], Bt[Bt.length - 1], null == rt ? 10 : rt)
      }, dt.tickFormat = function(tt, rt) {
        return null == rt ? Qt : Dt(rt)
      }, dt.nice = function(tt) {
        var Bt = nt();
        return tt && "function" === typeof tt.range || (tt = rt(Bt[0], Bt[Bt.length - 1], null == tt ? 10 : tt)), tt ? nt(Gr(Bt, tt)) : dt
      }, dt.copy = function() {
        return Pr(dt, RS(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt))
      }, dt
    }

    function ES() {
      return yr.g.apply(RS(Xk, Qk, ik, Uk, RB, HB, oB, zB, qB, Pk).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function tN() {
      return yr.g.apply(RS(Kk, Zk, Wk, Mk, gk, vB, eB, lB, qB, ck).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function rN() {
      var tt, rt, Bt, kt, St, Nt = 0,
        gt = 1,
        Lt = wr,
        Yt = !1;

      function Dt(rt) {
        return null == rt || isNaN(rt = +rt) ? St : Lt(0 === Bt ? .5 : (rt = (kt(rt) - tt) * Bt, Yt ? Math.max(0, Math.min(1, rt)) : rt))
      }

      function dt(tt) {
        return function(rt) {
          var Bt, kt;
          return arguments.length ? ([Bt, kt] = rt, Lt = tt(Bt, kt), Dt) : [Lt(0), Lt(1)]
        }
      }
      return Dt.domain = function(St) {
          return arguments.length ? ([Nt, gt] = St, tt = kt(Nt = +Nt), rt = kt(gt = +gt), Bt = tt === rt ? 0 : 1 / (rt - tt), Dt) : [Nt, gt]
        }, Dt.clamp = function(tt) {
          return arguments.length ? (Yt = !!tt, Dt) : Yt
        }, Dt.interpolator = function(tt) {
          return arguments.length ? (Lt = tt, Dt) : Lt
        }, Dt.range = dt(Kr), Dt.rangeRound = dt(Zr), Dt.unknown = function(tt) {
          return arguments.length ? (St = tt, Dt) : St
        },
        function(St) {
          return kt = St, tt = St(Nt), rt = St(gt), Bt = tt === rt ? 0 : 1 / (rt - tt), Dt
        }
    }

    function BN(tt, rt) {
      return rt.domain(tt.domain()).interpolator(tt.interpolator()).clamp(tt.clamp()).unknown(tt.unknown())
    }

    function kN() {
      var tt = Hr(rN()(wr));
      return tt.copy = function() {
        return BN(tt, kN())
      }, yr.e.apply(tt, arguments)
    }

    function SN() {
      var tt = SB(rN()).domain([1, 10]);
      return tt.copy = function() {
        return BN(tt, SN()).base(tt.base())
      }, yr.e.apply(tt, arguments)
    }

    function NN() {
      var tt = YB(rN());
      return tt.copy = function() {
        return BN(tt, NN()).constant(tt.constant())
      }, yr.e.apply(tt, arguments)
    }

    function gN() {
      var tt = MB(rN());
      return tt.copy = function() {
        return BN(tt, gN()).exponent(tt.exponent())
      }, yr.e.apply(tt, arguments)
    }

    function LN() {
      return gN.apply(null, arguments).exponent(.5)
    }

    function YN() {
      var tt = [],
        rt = wr;

      function Bt(Bt) {
        if (null != Bt && !isNaN(Bt = +Bt)) return rt((Zt(tt, Bt, 1) - 1) / (tt.length - 1))
      }
      return Bt.domain = function(rt) {
        if (!arguments.length) return tt.slice();
        tt = [];
        for (let Bt of rt) null == Bt || isNaN(Bt = +Bt) || tt.push(Bt);
        return tt.sort(nt), Bt
      }, Bt.interpolator = function(tt) {
        return arguments.length ? (rt = tt, Bt) : rt
      }, Bt.range = function() {
        return tt.map(((Bt, kt) => rt(kt / (tt.length - 1))))
      }, Bt.quantiles = function(rt) {
        return Array.from({
          length: rt + 1
        }, ((Bt, kt) => jB(tt, kt / rt)))
      }, Bt.copy = function() {
        return YN(rt).domain(tt)
      }, yr.e.apply(Bt, arguments)
    }

    function DN() {
      var tt, rt, Bt, kt, St, Nt, gt, Lt = 0,
        Yt = .5,
        Dt = 1,
        dt = 1,
        xt = wr,
        nt = !1;

      function Ut(tt) {
        return isNaN(tt = +tt) ? gt : (tt = .5 + ((tt = +Nt(tt)) - rt) * (dt * tt < dt * rt ? kt : St), xt(nt ? Math.max(0, Math.min(1, tt)) : tt))
      }

      function Mt(tt) {
        return function(rt) {
          var Bt, kt, St;
          return arguments.length ? ([Bt, kt, St] = rt, xt = function(tt, rt) {
            void 0 === rt && (rt = tt, tt = Kr);
            for (var Bt = 0, kt = rt.length - 1, St = rt[0], Nt = new Array(kt < 0 ? 0 : kt); Bt < kt;) Nt[Bt] = tt(St, St = rt[++Bt]);
            return function(tt) {
              var rt = Math.max(0, Math.min(kt - 1, Math.floor(tt *= kt)));
              return Nt[rt](tt - rt)
            }
          }(tt, [Bt, kt, St]), Ut) : [xt(0), xt(.5), xt(1)]
        }
      }
      return Ut.domain = function(gt) {
          return arguments.length ? ([Lt, Yt, Dt] = gt, tt = Nt(Lt = +Lt), rt = Nt(Yt = +Yt), Bt = Nt(Dt = +Dt), kt = tt === rt ? 0 : .5 / (rt - tt), St = rt === Bt ? 0 : .5 / (Bt - rt), dt = rt < tt ? -1 : 1, Ut) : [Lt, Yt, Dt]
        }, Ut.clamp = function(tt) {
          return arguments.length ? (nt = !!tt, Ut) : nt
        }, Ut.interpolator = function(tt) {
          return arguments.length ? (xt = tt, Ut) : xt
        }, Ut.range = Mt(Kr), Ut.rangeRound = Mt(Zr), Ut.unknown = function(tt) {
          return arguments.length ? (gt = tt, Ut) : gt
        },
        function(gt) {
          return Nt = gt, tt = gt(Lt), rt = gt(Yt), Bt = gt(Dt), kt = tt === rt ? 0 : .5 / (rt - tt), St = rt === Bt ? 0 : .5 / (Bt - rt), dt = rt < tt ? -1 : 1, Ut
        }
    }

    function dN() {
      var tt = Hr(DN()(wr));
      return tt.copy = function() {
        return BN(tt, dN())
      }, yr.e.apply(tt, arguments)
    }

    function xN() {
      var tt = SB(DN()).domain([.1, 1, 10]);
      return tt.copy = function() {
        return BN(tt, xN()).base(tt.base())
      }, yr.e.apply(tt, arguments)
    }

    function nN() {
      var tt = YB(DN());
      return tt.copy = function() {
        return BN(tt, nN()).constant(tt.constant())
      }, yr.e.apply(tt, arguments)
    }

    function UN() {
      var tt = MB(DN());
      return tt.copy = function() {
        return BN(tt, UN()).exponent(tt.exponent())
      }, yr.e.apply(tt, arguments)
    }

    function MN() {
      return UN.apply(null, arguments).exponent(.5)
    }

    function iN(tt, rt) {
      if ((St = tt.length) > 1)
        for (var Bt, kt, St, Nt = 1, gt = tt[rt[0]], Lt = gt.length; Nt < St; ++Nt)
          for (kt = gt, gt = tt[rt[Nt]], Bt = 0; Bt < Lt; ++Bt) gt[Bt][1] += gt[Bt][0] = isNaN(kt[Bt][1]) ? kt[Bt][0] : kt[Bt][1]
    }! function(tt) {
      jk = function(tt) {
        var rt = tt.dateTime,
          Bt = tt.date,
          kt = tt.time,
          St = tt.periods,
          Nt = tt.days,
          gt = tt.shortDays,
          Lt = tt.months,
          Yt = tt.shortMonths,
          Dt = sk(St),
          dt = Ck(St),
          xt = sk(Nt),
          nt = Ck(Nt),
          Ut = sk(gt),
          Mt = Ck(gt),
          it = sk(Lt),
          Wt = Ck(Lt),
          ft = sk(Yt),
          Kt = Ck(Yt),
          Zt = {
            a: function(tt) {
              return gt[tt.getDay()]
            },
            A: function(tt) {
              return Nt[tt.getDay()]
            },
            b: function(tt) {
              return Yt[tt.getMonth()]
            },
            B: function(tt) {
              return Lt[tt.getMonth()]
            },
            c: null,
            d: NS,
            e: NS,
            f: dS,
            g: QS,
            G: hS,
            H: gS,
            I: LS,
            j: YS,
            L: DS,
            m: xS,
            M: nS,
            p: function(tt) {
              return St[+(tt.getHours() >= 12)]
            },
            q: function(tt) {
              return 1 + ~~(tt.getMonth() / 3)
            },
            Q: HS,
            s: vS,
            S: US,
            u: MS,
            U: iS,
            V: fS,
            w: KS,
            W: ZS,
            x: null,
            X: null,
            y: XS,
            Y: wS,
            Z: OS,
            "%": eS
          },
          Xt = {
            a: function(tt) {
              return gt[tt.getUTCDay()]
            },
            A: function(tt) {
              return Nt[tt.getUTCDay()]
            },
            b: function(tt) {
              return Yt[tt.getUTCMonth()]
            },
            B: function(tt) {
              return Lt[tt.getUTCMonth()]
            },
            c: null,
            d: jS,
            e: jS,
            f: yS,
            g: qS,
            G: lS,
            H: PS,
            I: cS,
            j: bS,
            L: mS,
            m: FS,
            M: pS,
            p: function(tt) {
              return St[+(tt.getUTCHours() >= 12)]
            },
            q: function(tt) {
              return 1 + ~~(tt.getUTCMonth() / 3)
            },
            Q: HS,
            s: vS,
            S: aS,
            u: sS,
            U: CS,
            V: TS,
            w: uS,
            W: JS,
            x: null,
            X: null,
            y: AS,
            Y: zS,
            Z: oS,
            "%": eS
          },
          Qt = {
            a: function(tt, rt, Bt) {
              var kt = Ut.exec(rt.slice(Bt));
              return kt ? (tt.w = Mt.get(kt[0].toLowerCase()), Bt + kt[0].length) : -1
            },
            A: function(tt, rt, Bt) {
              var kt = xt.exec(rt.slice(Bt));
              return kt ? (tt.w = nt.get(kt[0].toLowerCase()), Bt + kt[0].length) : -1
            },
            b: function(tt, rt, Bt) {
              var kt = ft.exec(rt.slice(Bt));
              return kt ? (tt.m = Kt.get(kt[0].toLowerCase()), Bt + kt[0].length) : -1
            },
            B: function(tt, rt, Bt) {
              var kt = it.exec(rt.slice(Bt));
              return kt ? (tt.m = Wt.get(kt[0].toLowerCase()), Bt + kt[0].length) : -1
            },
            c: function(tt, Bt, kt) {
              return Ot(tt, rt, Bt, kt)
            },
            d: vk,
            e: vk,
            f: rS,
            g: zk,
            G: qk,
            H: Gk,
            I: Gk,
            j: Ik,
            L: tS,
            m: Hk,
            M: Rk,
            p: function(tt, rt, Bt) {
              var kt = Dt.exec(rt.slice(Bt));
              return kt ? (tt.p = dt.get(kt[0].toLowerCase()), Bt + kt[0].length) : -1
            },
            q: ek,
            Q: kS,
            s: SS,
            S: Ek,
            u: Tk,
            U: uk,
            V: Jk,
            w: Vk,
            W: Ak,
            x: function(tt, rt, kt) {
              return Ot(tt, Bt, rt, kt)
            },
            X: function(tt, rt, Bt) {
              return Ot(tt, kt, rt, Bt)
            },
            y: zk,
            Y: qk,
            Z: lk,
            "%": BS
          };

        function wt(tt, rt) {
          return function(Bt) {
            var kt, St, Nt, gt = [],
              Lt = -1,
              Yt = 0,
              Dt = tt.length;
            for (Bt instanceof Date || (Bt = new Date(+Bt)); ++Lt < Dt;) 37 === tt.charCodeAt(Lt) && (gt.push(tt.slice(Yt, Lt)), null != (St = bk[kt = tt.charAt(++Lt)]) ? kt = tt.charAt(++Lt) : St = "e" === kt ? " " : "0", (Nt = rt[kt]) && (kt = Nt(Bt, St)), gt.push(kt), Yt = Lt + 1);
            return gt.push(tt.slice(Yt, Lt)), gt.join("")
          }
        }

        function ht(tt, rt) {
          return function(Bt) {
            var kt, St, Nt = Ok(1900, void 0, 1);
            if (Ot(Nt, tt, Bt += "", 0) != Bt.length) return null;
            if ("Q" in Nt) return new Date(Nt.Q);
            if ("s" in Nt) return new Date(1e3 * Nt.s + ("L" in Nt ? Nt.L : 0));
            if (rt && !("Z" in Nt) && (Nt.Z = 0), "p" in Nt && (Nt.H = Nt.H % 12 + 12 * Nt.p), void 0 === Nt.m && (Nt.m = "q" in Nt ? Nt.q : 0), "V" in Nt) {
              if (Nt.V < 1 || Nt.V > 53) return null;
              "w" in Nt || (Nt.w = 1), "Z" in Nt ? (St = (kt = hk(Ok(Nt.y, 0, 1))).getUTCDay(), kt = St > 4 || 0 === St ? Lk.ceil(kt) : Lk(kt), kt = vB.offset(kt, 7 * (Nt.V - 1)), Nt.y = kt.getUTCFullYear(), Nt.m = kt.getUTCMonth(), Nt.d = kt.getUTCDate() + (Nt.w + 6) % 7) : (St = (kt = wk(Ok(Nt.y, 0, 1))).getDay(), kt = St > 4 || 0 === St ? EB.ceil(kt) : EB(kt), kt = HB.offset(kt, 7 * (Nt.V - 1)), Nt.y = kt.getFullYear(), Nt.m = kt.getMonth(), Nt.d = kt.getDate() + (Nt.w + 6) % 7)
            } else("W" in Nt || "U" in Nt) && ("w" in Nt || (Nt.w = "u" in Nt ? Nt.u % 7 : "W" in Nt ? 1 : 0), St = "Z" in Nt ? hk(Ok(Nt.y, 0, 1)).getUTCDay() : wk(Ok(Nt.y, 0, 1)).getDay(), Nt.m = 0, Nt.d = "W" in Nt ? (Nt.w + 6) % 7 + 7 * Nt.W - (St + 5) % 7 : Nt.w + 7 * Nt.U - (St + 6) % 7);
            return "Z" in Nt ? (Nt.H += Nt.Z / 100 | 0, Nt.M += Nt.Z % 100, hk(Nt)) : wk(Nt)
          }
        }

        function Ot(tt, rt, Bt, kt) {
          for (var St, Nt, gt = 0, Lt = rt.length, Yt = Bt.length; gt < Lt;) {
            if (kt >= Yt) return -1;
            if (37 === (St = rt.charCodeAt(gt++))) {
              if (St = rt.charAt(gt++), !(Nt = Qt[St in bk ? rt.charAt(gt++) : St]) || (kt = Nt(tt, Bt, kt)) < 0) return -1
            } else if (St != Bt.charCodeAt(kt++)) return -1
          }
          return kt
        }
        return Zt.x = wt(Bt, Zt), Zt.X = wt(kt, Zt), Zt.c = wt(rt, Zt), Xt.x = wt(Bt, Xt), Xt.X = wt(kt, Xt), Xt.c = wt(rt, Xt), {
          format: function(tt) {
            var rt = wt(tt += "", Zt);
            return rt.toString = function() {
              return tt
            }, rt
          },
          parse: function(tt) {
            var rt = ht(tt += "", !1);
            return rt.toString = function() {
              return tt
            }, rt
          },
          utcFormat: function(tt) {
            var rt = wt(tt += "", Xt);
            return rt.toString = function() {
              return tt
            }, rt
          },
          utcParse: function(tt) {
            var rt = ht(tt += "", !0);
            return rt.toString = function() {
              return tt
            }, rt
          }
        }
      }(tt), Pk = jk.format, jk.parse, ck = jk.utcFormat, jk.utcParse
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
    var WN = Bt(9517),
      fN = Bt(9411);

    function KN(tt) {
      for (var rt = tt.length, Bt = new Array(rt); --rt >= 0;) Bt[rt] = rt;
      return Bt
    }

    function ZN(tt, rt) {
      return tt[rt]
    }

    function XN(tt) {
      const rt = [];
      return rt.key = tt, rt
    }
    var QN = Bt(9464),
      wN = Bt.n(QN),
      hN = Bt(9479),
      ON = Bt.n(hN),
      jN = Bt(8726),
      PN = Bt.n(jN),
      cN = Bt(8564),
      bN = Bt.n(cN),
      mN = Bt(8467),
      yN = Bt.n(mN),
      FN = Bt(8486),
      pN = Bt.n(FN),
      aN = Bt(9487),
      sN = Bt.n(aN),
      CN = Bt(8482),
      VN = Bt.n(CN),
      TN = Bt(9375),
      uN = Bt.n(TN),
      JN = Bt(9500),
      AN = Bt.n(JN),
      qN = Bt(8833),
      zN = Bt.n(qN),
      lN = Bt(9502),
      oN = Bt.n(lN);

    function eN(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return HN(tt)
      }(tt) || function(tt) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(tt)) return Array.from(tt)
      }(tt) || function(tt, rt) {
        if (!tt) return;
        if ("string" === typeof tt) return HN(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        "Object" === Bt && tt.constructor && (Bt = tt.constructor.name);
        if ("Map" === Bt || "Set" === Bt) return Array.from(tt);
        if ("Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt)) return HN(tt, rt)
      }(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function HN(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }
    var vN = function(tt) {
        return tt
      },
      IN = {
        "@@functional/placeholder": !0
      },
      GN = function(tt) {
        return tt === IN
      },
      RN = function(tt) {
        return function rt() {
          return 0 === arguments.length || 1 === arguments.length && GN(arguments.length <= 0 ? void 0 : arguments[0]) ? rt : tt.apply(void 0, arguments)
        }
      },
      EN = function tt(rt, Bt) {
        return 1 === rt ? Bt : RN((function() {
          for (var kt = arguments.length, St = new Array(kt), Nt = 0; Nt < kt; Nt++) St[Nt] = arguments[Nt];
          var gt = St.filter((function(tt) {
            return tt !== IN
          })).length;
          return gt >= rt ? Bt.apply(void 0, St) : tt(rt - gt, RN((function() {
            for (var tt = arguments.length, rt = new Array(tt), kt = 0; kt < tt; kt++) rt[kt] = arguments[kt];
            var Nt = St.map((function(tt) {
              return GN(tt) ? rt.shift() : tt
            }));
            return Bt.apply(void 0, eN(Nt).concat(rt))
          })))
        }))
      },
      tg = function(tt) {
        return EN(tt.length, tt)
      },
      rg = function(tt, rt) {
        for (var Bt = [], kt = tt; kt < rt; ++kt) Bt[kt - tt] = kt;
        return Bt
      },
      Bg = tg((function(tt, rt) {
        return Array.isArray(rt) ? rt.map(tt) : Object.keys(rt).map((function(tt) {
          return rt[tt]
        })).map(tt)
      })),
      kg = function() {
        for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
        if (!rt.length) return vN;
        var kt = rt.reverse(),
          St = kt[0],
          Nt = kt.slice(1);
        return function() {
          return Nt.reduce((function(tt, rt) {
            return rt(tt)
          }), St.apply(void 0, arguments))
        }
      },
      Sg = function(tt) {
        return Array.isArray(tt) ? tt.reverse() : tt.split("").reverse.join("")
      },
      Ng = function(tt) {
        var rt = null,
          Bt = null;
        return function() {
          for (var kt = arguments.length, St = new Array(kt), Nt = 0; Nt < kt; Nt++) St[Nt] = arguments[Nt];
          return rt && St.every((function(tt, Bt) {
            return tt === rt[Bt]
          })) ? Bt : (rt = St, Bt = tt.apply(void 0, St))
        }
      };
    const gg = {
      rangeStep: function(tt, rt, Bt) {
        for (var kt = new(oN())(tt), St = 0, Nt = []; kt.lt(rt) && St < 1e5;) Nt.push(kt.toNumber()), kt = kt.add(Bt), St++;
        return Nt
      },
      getDigitCount: function(tt) {
        return 0 === tt ? 1 : Math.floor(new(oN())(tt).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: tg((function(tt, rt, Bt) {
        var kt = +tt;
        return kt + Bt * (+rt - kt)
      })),
      uninterpolateNumber: tg((function(tt, rt, Bt) {
        var kt = rt - +tt;
        return (Bt - tt) / (kt = kt || 1 / 0)
      })),
      uninterpolateTruncation: tg((function(tt, rt, Bt) {
        var kt = rt - +tt;
        return kt = kt || 1 / 0, Math.max(0, Math.min(1, (Bt - tt) / kt))
      }))
    };

    function Lg(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return dg(tt)
      }(tt) || function(tt) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(tt)) return Array.from(tt)
      }(tt) || Dg(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Yg(tt, rt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, rt) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(tt))) return;
        var Bt = [],
          kt = !0,
          St = !1,
          Nt = void 0;
        try {
          for (var gt, Lt = tt[Symbol.iterator](); !(kt = (gt = Lt.next()).done) && (Bt.push(gt.value), !rt || Bt.length !== rt); kt = !0);
        } catch (Yt) {
          St = !0, Nt = Yt
        } finally {
          try {
            kt || null == Lt.return || Lt.return()
          } finally {
            if (St) throw Nt
          }
        }
        return Bt
      }(tt, rt) || Dg(tt, rt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Dg(tt, rt) {
      if (tt) {
        if ("string" === typeof tt) return dg(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        return "Object" === Bt && tt.constructor && (Bt = tt.constructor.name), "Map" === Bt || "Set" === Bt ? Array.from(tt) : "Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt) ? dg(tt, rt) : void 0
      }
    }

    function dg(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }

    function xg(tt) {
      var rt = Yg(tt, 2),
        Bt = rt[0],
        kt = rt[1],
        St = Bt,
        Nt = kt;
      return Bt > kt && (St = kt, Nt = Bt), [St, Nt]
    }

    function ng(tt, rt, Bt) {
      if (tt.lte(0)) return new(oN())(0);
      var kt = gg.getDigitCount(tt.toNumber()),
        St = new(oN())(10).pow(kt),
        Nt = tt.div(St),
        gt = 1 !== kt ? .05 : .1,
        Lt = new(oN())(Math.ceil(Nt.div(gt).toNumber())).add(Bt).mul(gt).mul(St);
      return rt ? Lt : new(oN())(Math.ceil(Lt))
    }

    function Ug(tt, rt, Bt) {
      var kt = 1,
        St = new(oN())(tt);
      if (!St.isint() && Bt) {
        var Nt = Math.abs(tt);
        Nt < 1 ? (kt = new(oN())(10).pow(gg.getDigitCount(tt) - 1), St = new(oN())(Math.floor(St.div(kt).toNumber())).mul(kt)) : Nt > 1 && (St = new(oN())(Math.floor(tt)))
      } else 0 === tt ? St = new(oN())(Math.floor((rt - 1) / 2)) : Bt || (St = new(oN())(Math.floor(tt)));
      var gt = Math.floor((rt - 1) / 2);
      return kg(Bg((function(tt) {
        return St.add(new(oN())(tt - gt).mul(kt)).toNumber()
      })), rg)(0, rt)
    }

    function Mg(tt, rt, Bt, kt) {
      var St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((rt - tt) / (Bt - 1))) return {
        step: new(oN())(0),
        tickMin: new(oN())(0),
        tickMax: new(oN())(0)
      };
      var Nt, gt = ng(new(oN())(rt).sub(tt).div(Bt - 1), kt, St);
      Nt = tt <= 0 && rt >= 0 ? new(oN())(0) : (Nt = new(oN())(tt).add(rt).div(2)).sub(new(oN())(Nt).mod(gt));
      var Lt = Math.ceil(Nt.sub(tt).div(gt).toNumber()),
        Yt = Math.ceil(new(oN())(rt).sub(Nt).div(gt).toNumber()),
        Dt = Lt + Yt + 1;
      return Dt > Bt ? Mg(tt, rt, Bt, kt, St + 1) : (Dt < Bt && (Yt = rt > 0 ? Yt + (Bt - Dt) : Yt, Lt = rt > 0 ? Lt : Lt + (Bt - Dt)), {
        step: gt,
        tickMin: Nt.sub(new(oN())(Lt).mul(gt)),
        tickMax: Nt.add(new(oN())(Yt).mul(gt))
      })
    }
    var ig = Ng((function(tt) {
        var rt = Yg(tt, 2),
          Bt = rt[0],
          kt = rt[1],
          St = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          Nt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          gt = Math.max(St, 2),
          Lt = Yg(xg([Bt, kt]), 2),
          Yt = Lt[0],
          Dt = Lt[1];
        if (Yt === -1 / 0 || Dt === 1 / 0) {
          var dt = Dt === 1 / 0 ? [Yt].concat(Lg(rg(0, St - 1).map((function() {
            return 1 / 0
          })))) : [].concat(Lg(rg(0, St - 1).map((function() {
            return -1 / 0
          }))), [Dt]);
          return Bt > kt ? Sg(dt) : dt
        }
        if (Yt === Dt) return Ug(Yt, St, Nt);
        var xt = Mg(Yt, Dt, gt, Nt),
          nt = xt.step,
          Ut = xt.tickMin,
          Mt = xt.tickMax,
          it = gg.rangeStep(Ut, Mt.add(new(oN())(.1).mul(nt)), nt);
        return Bt > kt ? Sg(it) : it
      })),
      Wg = (Ng((function(tt) {
        var rt = Yg(tt, 2),
          Bt = rt[0],
          kt = rt[1],
          St = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          Nt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          gt = Math.max(St, 2),
          Lt = Yg(xg([Bt, kt]), 2),
          Yt = Lt[0],
          Dt = Lt[1];
        if (Yt === -1 / 0 || Dt === 1 / 0) return [Bt, kt];
        if (Yt === Dt) return Ug(Yt, St, Nt);
        var dt = ng(new(oN())(Dt).sub(Yt).div(gt - 1), Nt, 0),
          xt = kg(Bg((function(tt) {
            return new(oN())(Yt).add(new(oN())(tt).mul(dt)).toNumber()
          })), rg)(0, gt).filter((function(tt) {
            return tt >= Yt && tt <= Dt
          }));
        return Bt > kt ? Sg(xt) : xt
      })), Ng((function(tt, rt) {
        var Bt = Yg(tt, 2),
          kt = Bt[0],
          St = Bt[1],
          Nt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          gt = Yg(xg([kt, St]), 2),
          Lt = gt[0],
          Yt = gt[1];
        if (Lt === -1 / 0 || Yt === 1 / 0) return [kt, St];
        if (Lt === Yt) return [Lt];
        var Dt = Math.max(rt, 2),
          dt = ng(new(oN())(Yt).sub(Lt).div(Dt - 1), Nt, 0),
          xt = [].concat(Lg(gg.rangeStep(new(oN())(Lt), new(oN())(Yt).sub(new(oN())(.99).mul(dt)), dt)), [Yt]);
        return kt > St ? Sg(xt) : xt
      }))),
      fg = Bt(9511),
      Kg = Bt(8459),
      Zg = Bt(8738),
      Xg = Bt(9513);

    function Qg(tt) {
      return Qg = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Qg(tt)
    }

    function wg(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return hg(tt)
      }(tt) || function(tt) {
        if ("undefined" !== typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || function(tt, rt) {
        if (!tt) return;
        if ("string" === typeof tt) return hg(tt, rt);
        var Bt = Object.prototype.toString.call(tt).slice(8, -1);
        "Object" === Bt && tt.constructor && (Bt = tt.constructor.name);
        if ("Map" === Bt || "Set" === Bt) return Array.from(tt);
        if ("Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt)) return hg(tt, rt)
      }(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hg(tt, rt) {
      (null == rt || rt > tt.length) && (rt = tt.length);
      for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
      return kt
    }

    function Og(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function jg(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? Og(Object(Bt), !0).forEach((function(rt) {
          Pg(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Og(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function Pg(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != Qg(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != Qg(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == Qg(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }

    function cg(tt, rt, Bt) {
      return PN()(tt) || PN()(rt) ? Bt : (0, Kg.B)(rt) ? pN()(tt, rt, Bt) : bN()(rt) ? rt(tt) : Bt
    }

    function bg(tt, rt, Bt, kt) {
      var St = sN()(tt, (function(tt) {
        return cg(tt, rt)
      }));
      if ("number" === Bt) {
        var Nt = St.filter((function(tt) {
          return (0, Kg.C)(tt) || parseFloat(tt)
        }));
        return Nt.length ? [ON()(Nt), wN()(Nt)] : [1 / 0, -1 / 0]
      }
      return (kt ? St.filter((function(tt) {
        return !PN()(tt)
      })) : St).map((function(tt) {
        return (0, Kg.B)(tt) || tt instanceof Date ? tt : ""
      }))
    }
    var mg = function(tt) {
        var rt, Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          kt = arguments.length > 2 ? arguments[2] : void 0,
          St = arguments.length > 3 ? arguments[3] : void 0,
          Nt = -1,
          gt = null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.length) && void 0 !== rt ? rt : 0;
        if (gt <= 1) return 0;
        if (St && "angleAxis" === St.axisType && Math.abs(Math.abs(St.range[1] - St.range[0]) - 360) <= 1e-6)
          for (var Lt = St.range, Yt = 0; Yt < gt; Yt++) {
            var Dt = Yt > 0 ? kt[Yt - 1].coordinate : kt[gt - 1].coordinate,
              dt = kt[Yt].coordinate,
              xt = Yt >= gt - 1 ? kt[0].coordinate : kt[Yt + 1].coordinate,
              nt = void 0;
            if ((0, Kg.E)(dt - Dt) !== (0, Kg.E)(xt - dt)) {
              var Ut = [];
              if ((0, Kg.E)(xt - dt) === (0, Kg.E)(Lt[1] - Lt[0])) {
                nt = xt;
                var Mt = dt + Lt[1] - Lt[0];
                Ut[0] = Math.min(Mt, (Mt + Dt) / 2), Ut[1] = Math.max(Mt, (Mt + Dt) / 2)
              } else {
                nt = Dt;
                var it = xt + Lt[1] - Lt[0];
                Ut[0] = Math.min(dt, (it + dt) / 2), Ut[1] = Math.max(dt, (it + dt) / 2)
              }
              var Wt = [Math.min(dt, (nt + dt) / 2), Math.max(dt, (nt + dt) / 2)];
              if (tt > Wt[0] && tt <= Wt[1] || tt >= Ut[0] && tt <= Ut[1]) {
                Nt = kt[Yt].index;
                break
              }
            } else {
              var ft = Math.min(Dt, xt),
                Kt = Math.max(Dt, xt);
              if (tt > (ft + dt) / 2 && tt <= (Kt + dt) / 2) {
                Nt = kt[Yt].index;
                break
              }
            }
          } else
            for (var Zt = 0; Zt < gt; Zt++)
              if (0 === Zt && tt <= (Bt[Zt].coordinate + Bt[Zt + 1].coordinate) / 2 || Zt > 0 && Zt < gt - 1 && tt > (Bt[Zt].coordinate + Bt[Zt - 1].coordinate) / 2 && tt <= (Bt[Zt].coordinate + Bt[Zt + 1].coordinate) / 2 || Zt === gt - 1 && tt > (Bt[Zt].coordinate + Bt[Zt - 1].coordinate) / 2) {
                Nt = Bt[Zt].index;
                break
              } return Nt
      },
      yg = function(tt) {
        var rt, Bt, kt = tt.type.displayName,
          St = null !== (rt = tt.type) && void 0 !== rt && rt.defaultProps ? jg(jg({}, tt.type.defaultProps), tt.props) : tt.props,
          Nt = St.stroke,
          gt = St.fill;
        switch (kt) {
          case "Line":
            Bt = Nt;
            break;
          case "Area":
          case "Radar":
            Bt = Nt && "none" !== Nt ? Nt : gt;
            break;
          default:
            Bt = gt
        }
        return Bt
      },
      Fg = function(tt) {
        var rt = tt.barSize,
          Bt = tt.totalSize,
          kt = tt.stackGroups,
          St = void 0 === kt ? {} : kt;
        if (!St) return {};
        for (var Nt = {}, gt = Object.keys(St), Lt = 0, Yt = gt.length; Lt < Yt; Lt++)
          for (var Dt = St[gt[Lt]].stackGroups, dt = Object.keys(Dt), xt = 0, nt = dt.length; xt < nt; xt++) {
            var Ut = Dt[dt[xt]],
              Mt = Ut.items,
              it = Ut.cateAxisId,
              Wt = Mt.filter((function(tt) {
                return (0, Zg.l)(tt.type).indexOf("Bar") >= 0
              }));
            if (Wt && Wt.length) {
              var ft = Wt[0].type.defaultProps,
                Kt = void 0 !== ft ? jg(jg({}, ft), Wt[0].props) : Wt[0].props,
                Zt = Kt.barSize,
                Xt = Kt[it];
              Nt[Xt] || (Nt[Xt] = []);
              var Qt = PN()(Zt) ? rt : Zt;
              Nt[Xt].push({
                item: Wt[0],
                stackList: Wt.slice(1),
                barSize: PN()(Qt) ? void 0 : (0, Kg.n)(Qt, Bt, 0)
              })
            }
          }
        return Nt
      },
      pg = function(tt) {
        var rt = tt.barGap,
          Bt = tt.barCategoryGap,
          kt = tt.bandSize,
          St = tt.sizeList,
          Nt = void 0 === St ? [] : St,
          gt = tt.maxBarSize,
          Lt = Nt.length;
        if (Lt < 1) return null;
        var Yt, Dt = (0, Kg.n)(rt, kt, 0, !0),
          dt = [];
        if (Nt[0].barSize === +Nt[0].barSize) {
          var xt = !1,
            nt = kt / Lt,
            Ut = Nt.reduce((function(tt, rt) {
              return tt + rt.barSize || 0
            }), 0);
          (Ut += (Lt - 1) * Dt) >= kt && (Ut -= (Lt - 1) * Dt, Dt = 0), Ut >= kt && nt > 0 && (xt = !0, Ut = Lt * (nt *= .9));
          var Mt = {
            offset: ((kt - Ut) / 2 | 0) - Dt,
            size: 0
          };
          Yt = Nt.reduce((function(tt, rt) {
            var Bt = {
                item: rt.item,
                position: {
                  offset: Mt.offset + Mt.size + Dt,
                  size: xt ? nt : rt.barSize
                }
              },
              kt = [].concat(wg(tt), [Bt]);
            return Mt = kt[kt.length - 1].position, rt.stackList && rt.stackList.length && rt.stackList.forEach((function(tt) {
              kt.push({
                item: tt,
                position: Mt
              })
            })), kt
          }), dt)
        } else {
          var it = (0, Kg.n)(Bt, kt, 0, !0);
          kt - 2 * it - (Lt - 1) * Dt <= 0 && (Dt = 0);
          var Wt = (kt - 2 * it - (Lt - 1) * Dt) / Lt;
          Wt > 1 && (Wt >>= 0);
          var ft = gt === +gt ? Math.min(Wt, gt) : Wt;
          Yt = Nt.reduce((function(tt, rt, Bt) {
            var kt = [].concat(wg(tt), [{
              item: rt.item,
              position: {
                offset: it + (Wt + Dt) * Bt + (Wt - ft) / 2,
                size: ft
              }
            }]);
            return rt.stackList && rt.stackList.length && rt.stackList.forEach((function(tt) {
              kt.push({
                item: tt,
                position: kt[kt.length - 1].position
              })
            })), kt
          }), dt)
        }
        return Yt
      },
      ag = function(tt, rt, Bt, kt) {
        var St = Bt.children,
          Nt = Bt.width,
          gt = Bt.margin,
          Lt = Nt - (gt.left || 0) - (gt.right || 0),
          Yt = (0, Xg.e)({
            children: St,
            legendWidth: Lt
          });
        if (Yt) {
          var Dt = kt || {},
            dt = Dt.width,
            xt = Dt.height,
            nt = Yt.align,
            Ut = Yt.verticalAlign,
            Mt = Yt.layout;
          if (("vertical" === Mt || "horizontal" === Mt && "middle" === Ut) && "center" !== nt && (0, Kg.C)(tt[nt])) return jg(jg({}, tt), {}, Pg({}, nt, tt[nt] + (dt || 0)));
          if (("horizontal" === Mt || "vertical" === Mt && "center" === nt) && "middle" !== Ut && (0, Kg.C)(tt[Ut])) return jg(jg({}, tt), {}, Pg({}, Ut, tt[Ut] + (xt || 0)))
        }
        return tt
      },
      sg = function(tt, rt, Bt, kt, St) {
        var Nt = rt.props.children,
          gt = (0, Zg.h)(Nt, fg.d).filter((function(tt) {
            return function(tt, rt, Bt) {
              return !!PN()(rt) || ("horizontal" === tt ? "yAxis" === rt : "vertical" === tt || "x" === Bt ? "xAxis" === rt : "y" !== Bt || "yAxis" === rt)
            }(kt, St, tt.props.direction)
          }));
        if (gt && gt.length) {
          var Lt = gt.map((function(tt) {
            return tt.props.dataKey
          }));
          return tt.reduce((function(tt, rt) {
            var kt = cg(rt, Bt);
            if (PN()(kt)) return tt;
            var St = Array.isArray(kt) ? [ON()(kt), wN()(kt)] : [kt, kt],
              Nt = Lt.reduce((function(tt, Bt) {
                var kt = cg(rt, Bt, 0),
                  Nt = St[0] - Math.abs(Array.isArray(kt) ? kt[0] : kt),
                  gt = St[1] + Math.abs(Array.isArray(kt) ? kt[1] : kt);
                return [Math.min(Nt, tt[0]), Math.max(gt, tt[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(Nt[0], tt[0]), Math.max(Nt[1], tt[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      Cg = function(tt, rt, Bt, kt, St) {
        var Nt = rt.map((function(rt) {
          return sg(tt, rt, Bt, St, kt)
        })).filter((function(tt) {
          return !PN()(tt)
        }));
        return Nt && Nt.length ? Nt.reduce((function(tt, rt) {
          return [Math.min(tt[0], rt[0]), Math.max(tt[1], rt[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      Vg = function(tt, rt, Bt, kt, St) {
        var Nt = rt.map((function(rt) {
          var Nt = rt.props.dataKey;
          return "number" === Bt && Nt && sg(tt, rt, Nt, kt) || bg(tt, Nt, Bt, St)
        }));
        if ("number" === Bt) return Nt.reduce((function(tt, rt) {
          return [Math.min(tt[0], rt[0]), Math.max(tt[1], rt[1])]
        }), [1 / 0, -1 / 0]);
        var gt = {};
        return Nt.reduce((function(tt, rt) {
          for (var Bt = 0, kt = rt.length; Bt < kt; Bt++) gt[rt[Bt]] || (gt[rt[Bt]] = !0, tt.push(rt[Bt]));
          return tt
        }), [])
      },
      Tg = function(tt, rt) {
        return "horizontal" === tt && "xAxis" === rt || "vertical" === tt && "yAxis" === rt || "centric" === tt && "angleAxis" === rt || "radial" === tt && "radiusAxis" === rt
      },
      ug = function(tt, rt, Bt, kt) {
        if (kt) return tt.map((function(tt) {
          return tt.coordinate
        }));
        var St, Nt, gt = tt.map((function(tt) {
          return tt.coordinate === rt && (St = !0), tt.coordinate === Bt && (Nt = !0), tt.coordinate
        }));
        return St || gt.push(rt), Nt || gt.push(Bt), gt
      },
      Jg = function(tt, rt, Bt) {
        if (!tt) return null;
        var kt = tt.scale,
          St = tt.duplicateDomain,
          Nt = tt.type,
          gt = tt.range,
          Lt = "scaleBand" === tt.realScaleType ? kt.bandwidth() / 2 : 2,
          Yt = (rt || Bt) && "category" === Nt && kt.bandwidth ? kt.bandwidth() / Lt : 0;
        return Yt = "angleAxis" === tt.axisType && (null === gt || void 0 === gt ? void 0 : gt.length) >= 2 ? 2 * (0, Kg.E)(gt[0] - gt[1]) * Yt : Yt, rt && (tt.ticks || tt.niceTicks) ? (tt.ticks || tt.niceTicks).map((function(tt) {
          var rt = St ? St.indexOf(tt) : tt;
          return {
            coordinate: kt(rt) + Yt,
            value: tt,
            offset: Yt
          }
        })).filter((function(tt) {
          return !VN()(tt.coordinate)
        })) : tt.isCategorical && tt.categoricalDomain ? tt.categoricalDomain.map((function(tt, rt) {
          return {
            coordinate: kt(tt) + Yt,
            value: tt,
            index: rt,
            offset: Yt
          }
        })) : kt.ticks && !Bt ? kt.ticks(tt.tickCount).map((function(tt) {
          return {
            coordinate: kt(tt) + Yt,
            value: tt,
            offset: Yt
          }
        })) : kt.domain().map((function(tt, rt) {
          return {
            coordinate: kt(tt) + Yt,
            value: St ? St[tt] : tt,
            index: rt,
            offset: Yt
          }
        }))
      },
      Ag = new WeakMap,
      qg = function(tt, rt) {
        if ("function" !== typeof rt) return tt;
        Ag.has(tt) || Ag.set(tt, new WeakMap);
        var Bt = Ag.get(tt);
        if (Bt.has(rt)) return Bt.get(rt);
        var kt = function() {
          tt.apply(void 0, arguments), rt.apply(void 0, arguments)
        };
        return Bt.set(rt, kt), kt
      },
      zg = function(tt, rt, Bt) {
        var Nt = tt.scale,
          gt = tt.type,
          Lt = tt.layout,
          Yt = tt.axisType;
        if ("auto" === Nt) return "radial" === Lt && "radiusAxis" === Yt ? {
          scale: St.e(),
          realScaleType: "band"
        } : "radial" === Lt && "angleAxis" === Yt ? {
          scale: vr(),
          realScaleType: "linear"
        } : "category" === gt && rt && (rt.indexOf("LineChart") >= 0 || rt.indexOf("AreaChart") >= 0 || rt.indexOf("ComposedChart") >= 0 && !Bt) ? {
          scale: St.f(),
          realScaleType: "point"
        } : "category" === gt ? {
          scale: St.e(),
          realScaleType: "band"
        } : {
          scale: vr(),
          realScaleType: "linear"
        };
        if (yN()(Nt)) {
          var Dt = "scale".concat(uN()(Nt));
          return {
            scale: (kt[Dt] || St.f)(),
            realScaleType: kt[Dt] ? Dt : "point"
          }
        }
        return bN()(Nt) ? {
          scale: Nt
        } : {
          scale: St.f(),
          realScaleType: "point"
        }
      },
      lg = 1e-4,
      og = function(tt) {
        var rt = tt.domain();
        if (rt && !(rt.length <= 2)) {
          var Bt = rt.length,
            kt = tt.range(),
            St = Math.min(kt[0], kt[1]) - lg,
            Nt = Math.max(kt[0], kt[1]) + lg,
            gt = tt(rt[0]),
            Lt = tt(rt[Bt - 1]);
          (gt < St || gt > Nt || Lt < St || Lt > Nt) && tt.domain([rt[0], rt[Bt - 1]])
        }
      },
      eg = function(tt, rt) {
        if (!tt) return null;
        for (var Bt = 0, kt = tt.length; Bt < kt; Bt++)
          if (tt[Bt].item === rt) return tt[Bt].position;
        return null
      },
      Hg = function(tt, rt) {
        if (!rt || 2 !== rt.length || !(0, Kg.C)(rt[0]) || !(0, Kg.C)(rt[1])) return tt;
        var Bt = Math.min(rt[0], rt[1]),
          kt = Math.max(rt[0], rt[1]),
          St = [tt[0], tt[1]];
        return (!(0, Kg.C)(tt[0]) || tt[0] < Bt) && (St[0] = Bt), (!(0, Kg.C)(tt[1]) || tt[1] > kt) && (St[1] = kt), St[0] > kt && (St[0] = kt), St[1] < Bt && (St[1] = Bt), St
      },
      vg = {
        sign: function(tt) {
          var rt = tt.length;
          if (!(rt <= 0))
            for (var Bt = 0, kt = tt[0].length; Bt < kt; ++Bt)
              for (var St = 0, Nt = 0, gt = 0; gt < rt; ++gt) {
                var Lt = VN()(tt[gt][Bt][1]) ? tt[gt][Bt][0] : tt[gt][Bt][1];
                Lt >= 0 ? (tt[gt][Bt][0] = St, tt[gt][Bt][1] = St + Lt, St = tt[gt][Bt][1]) : (tt[gt][Bt][0] = Nt, tt[gt][Bt][1] = Nt + Lt, Nt = tt[gt][Bt][1])
              }
        },
        expand: function(tt, rt) {
          if ((kt = tt.length) > 0) {
            for (var Bt, kt, St, Nt = 0, gt = tt[0].length; Nt < gt; ++Nt) {
              for (St = Bt = 0; Bt < kt; ++Bt) St += tt[Bt][Nt][1] || 0;
              if (St)
                for (Bt = 0; Bt < kt; ++Bt) tt[Bt][Nt][1] /= St
            }
            iN(tt, rt)
          }
        },
        none: iN,
        silhouette: function(tt, rt) {
          if ((Bt = tt.length) > 0) {
            for (var Bt, kt = 0, St = tt[rt[0]], Nt = St.length; kt < Nt; ++kt) {
              for (var gt = 0, Lt = 0; gt < Bt; ++gt) Lt += tt[gt][kt][1] || 0;
              St[kt][1] += St[kt][0] = -Lt / 2
            }
            iN(tt, rt)
          }
        },
        wiggle: function(tt, rt) {
          if ((St = tt.length) > 0 && (kt = (Bt = tt[rt[0]]).length) > 0) {
            for (var Bt, kt, St, Nt = 0, gt = 1; gt < kt; ++gt) {
              for (var Lt = 0, Yt = 0, Dt = 0; Lt < St; ++Lt) {
                for (var dt = tt[rt[Lt]], xt = dt[gt][1] || 0, nt = (xt - (dt[gt - 1][1] || 0)) / 2, Ut = 0; Ut < Lt; ++Ut) {
                  var Mt = tt[rt[Ut]];
                  nt += (Mt[gt][1] || 0) - (Mt[gt - 1][1] || 0)
                }
                Yt += xt, Dt += nt * xt
              }
              Bt[gt - 1][1] += Bt[gt - 1][0] = Nt, Yt && (Nt -= Dt / Yt)
            }
            Bt[gt - 1][1] += Bt[gt - 1][0] = Nt, iN(tt, rt)
          }
        },
        positive: function(tt) {
          var rt = tt.length;
          if (!(rt <= 0))
            for (var Bt = 0, kt = tt[0].length; Bt < kt; ++Bt)
              for (var St = 0, Nt = 0; Nt < rt; ++Nt) {
                var gt = VN()(tt[Nt][Bt][1]) ? tt[Nt][Bt][0] : tt[Nt][Bt][1];
                gt >= 0 ? (tt[Nt][Bt][0] = St, tt[Nt][Bt][1] = St + gt, St = tt[Nt][Bt][1]) : (tt[Nt][Bt][0] = 0, tt[Nt][Bt][1] = 0)
              }
        }
      },
      Ig = function(tt, rt, Bt) {
        var kt = rt.map((function(tt) {
            return tt.props.dataKey
          })),
          St = vg[Bt],
          Nt = function() {
            var tt = (0, fN.b)([]),
              rt = KN,
              Bt = iN,
              kt = ZN;

            function St(St) {
              var Nt, gt, Lt = Array.from(tt.apply(this, arguments), XN),
                Yt = Lt.length,
                Dt = -1;
              for (const tt of St)
                for (Nt = 0, ++Dt; Nt < Yt; ++Nt)(Lt[Nt][Dt] = [0, +kt(tt, Lt[Nt].key, Dt, St)]).data = tt;
              for (Nt = 0, gt = (0, WN.e)(rt(Lt)); Nt < Yt; ++Nt) Lt[gt[Nt]].index = Nt;
              return Bt(Lt, gt), Lt
            }
            return St.keys = function(rt) {
              return arguments.length ? (tt = "function" === typeof rt ? rt : (0, fN.b)(Array.from(rt)), St) : tt
            }, St.value = function(tt) {
              return arguments.length ? (kt = "function" === typeof tt ? tt : (0, fN.b)(+tt), St) : kt
            }, St.order = function(tt) {
              return arguments.length ? (rt = null == tt ? KN : "function" === typeof tt ? tt : (0, fN.b)(Array.from(tt)), St) : rt
            }, St.offset = function(tt) {
              return arguments.length ? (Bt = null == tt ? iN : tt, St) : Bt
            }, St
          }().keys(kt).value((function(tt, rt) {
            return +cg(tt, rt, 0)
          })).order(KN).offset(St);
        return Nt(tt)
      },
      Gg = function(tt, rt, Bt, kt, St, Nt) {
        if (!tt) return null;
        var gt = (Nt ? rt.reverse() : rt).reduce((function(tt, rt) {
          var St, Nt = null !== (St = rt.type) && void 0 !== St && St.defaultProps ? jg(jg({}, rt.type.defaultProps), rt.props) : rt.props,
            gt = Nt.stackId;
          if (Nt.hide) return tt;
          var Lt = Nt[Bt],
            Yt = tt[Lt] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, Kg.B)(gt)) {
            var Dt = Yt.stackGroups[gt] || {
              numericAxisId: Bt,
              cateAxisId: kt,
              items: []
            };
            Dt.items.push(rt), Yt.hasStack = !0, Yt.stackGroups[gt] = Dt
          } else Yt.stackGroups[(0, Kg.F)("_stackId_")] = {
            numericAxisId: Bt,
            cateAxisId: kt,
            items: [rt]
          };
          return jg(jg({}, tt), {}, Pg({}, Lt, Yt))
        }), {});
        return Object.keys(gt).reduce((function(rt, Nt) {
          var Lt = gt[Nt];
          if (Lt.hasStack) {
            Lt.stackGroups = Object.keys(Lt.stackGroups).reduce((function(rt, Nt) {
              var gt = Lt.stackGroups[Nt];
              return jg(jg({}, rt), {}, Pg({}, Nt, {
                numericAxisId: Bt,
                cateAxisId: kt,
                items: gt.items,
                stackedData: Ig(tt, gt.items, St)
              }))
            }), {})
          }
          return jg(jg({}, rt), {}, Pg({}, Nt, Lt))
        }), {})
      },
      Rg = function(tt, rt) {
        var Bt = rt.realScaleType,
          kt = rt.type,
          St = rt.tickCount,
          Nt = rt.originalDomain,
          gt = rt.allowDecimals,
          Lt = Bt || rt.scale;
        if ("auto" !== Lt && "linear" !== Lt) return null;
        if (St && "number" === kt && Nt && ("auto" === Nt[0] || "auto" === Nt[1])) {
          var Yt = tt.domain();
          if (!Yt.length) return null;
          var Dt = ig(Yt, St, gt);
          return tt.domain([ON()(Dt), wN()(Dt)]), {
            niceTicks: Dt
          }
        }
        if (St && "number" === kt) {
          var dt = tt.domain();
          return {
            niceTicks: Wg(dt, St, gt)
          }
        }
        return null
      };

    function Eg(tt) {
      var rt = tt.axis,
        Bt = tt.ticks,
        kt = tt.bandSize,
        St = tt.entry,
        Nt = tt.index,
        gt = tt.dataKey;
      if ("category" === rt.type) {
        if (!rt.allowDuplicatedCategory && rt.dataKey && !PN()(St[rt.dataKey])) {
          var Lt = (0, Kg.h)(Bt, "value", St[rt.dataKey]);
          if (Lt) return Lt.coordinate + kt / 2
        }
        return Bt[Nt] ? Bt[Nt].coordinate + kt / 2 : null
      }
      var Yt = cg(St, PN()(gt) ? rt.dataKey : gt);
      return PN()(Yt) ? null : rt.scale(Yt)
    }
    var tL = function(tt) {
        var rt = tt.axis,
          Bt = tt.ticks,
          kt = tt.offset,
          St = tt.bandSize,
          Nt = tt.entry,
          gt = tt.index;
        if ("category" === rt.type) return Bt[gt] ? Bt[gt].coordinate + kt : null;
        var Lt = cg(Nt, rt.dataKey, rt.domain[gt]);
        return PN()(Lt) ? null : rt.scale(Lt) - St / 2 + kt
      },
      rL = function(tt) {
        var rt = tt.numericAxis,
          Bt = rt.scale.domain();
        if ("number" === rt.type) {
          var kt = Math.min(Bt[0], Bt[1]),
            St = Math.max(Bt[0], Bt[1]);
          return kt <= 0 && St >= 0 ? 0 : St < 0 ? St : kt
        }
        return Bt[0]
      },
      BL = function(tt, rt) {
        var Bt, kt = (null !== (Bt = tt.type) && void 0 !== Bt && Bt.defaultProps ? jg(jg({}, tt.type.defaultProps), tt.props) : tt.props).stackId;
        if ((0, Kg.B)(kt)) {
          var St = rt[kt];
          if (St) {
            var Nt = St.items.indexOf(tt);
            return Nt >= 0 ? St.stackedData[Nt] : null
          }
        }
        return null
      },
      kL = function(tt, rt, Bt) {
        return Object.keys(tt).reduce((function(kt, St) {
          var Nt = tt[St].stackedData.reduce((function(tt, kt) {
            var St = kt.slice(rt, Bt + 1).reduce((function(tt, rt) {
              return [ON()(rt.concat([tt[0]]).filter(Kg.C)), wN()(rt.concat([tt[1]]).filter(Kg.C))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(tt[0], St[0]), Math.max(tt[1], St[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(Nt[0], kt[0]), Math.max(Nt[1], kt[1])]
        }), [1 / 0, -1 / 0]).map((function(tt) {
          return tt === 1 / 0 || tt === -1 / 0 ? 0 : tt
        }))
      },
      SL = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      NL = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      gL = function(tt, rt, Bt) {
        if (bN()(tt)) return tt(rt, Bt);
        if (!Array.isArray(tt)) return rt;
        var kt = [];
        if ((0, Kg.C)(tt[0])) kt[0] = Bt ? tt[0] : Math.min(tt[0], rt[0]);
        else if (SL.test(tt[0])) {
          var St = +SL.exec(tt[0])[1];
          kt[0] = rt[0] - St
        } else bN()(tt[0]) ? kt[0] = tt[0](rt[0]) : kt[0] = rt[0];
        if ((0, Kg.C)(tt[1])) kt[1] = Bt ? tt[1] : Math.max(tt[1], rt[1]);
        else if (NL.test(tt[1])) {
          var Nt = +NL.exec(tt[1])[1];
          kt[1] = rt[1] + Nt
        } else bN()(tt[1]) ? kt[1] = tt[1](rt[1]) : kt[1] = rt[1];
        return kt
      },
      LL = function(tt, rt, Bt) {
        if (tt && tt.scale && tt.scale.bandwidth) {
          var kt = tt.scale.bandwidth();
          if (!Bt || kt > 0) return kt
        }
        if (tt && rt && rt.length >= 2) {
          for (var St = zN()(rt, (function(tt) {
              return tt.coordinate
            })), Nt = 1 / 0, gt = 1, Lt = St.length; gt < Lt; gt++) {
            var Yt = St[gt],
              Dt = St[gt - 1];
            Nt = Math.min((Yt.coordinate || 0) - (Dt.coordinate || 0), Nt)
          }
          return Nt === 1 / 0 ? 0 : Nt
        }
        return Bt ? void 0 : 0
      },
      YL = function(tt, rt, Bt) {
        return tt && tt.length ? AN()(tt, pN()(Bt, "type.defaultProps.domain")) ? rt : tt : rt
      },
      DL = function(tt, rt) {
        var Bt = tt.type.defaultProps ? jg(jg({}, tt.type.defaultProps), tt.props) : tt.props,
          kt = Bt.dataKey,
          St = Bt.name,
          Nt = Bt.unit,
          gt = Bt.formatter,
          Lt = Bt.tooltipType,
          Yt = Bt.chartType,
          Dt = Bt.hide;
        return jg(jg({}, (0, Zg.e)(tt, !1)), {}, {
          dataKey: kt,
          unit: Nt,
          formatter: gt,
          name: St || kt,
          color: yg(tt),
          value: cg(rt, kt),
          type: Lt,
          payload: rt,
          chartType: Yt,
          hide: Dt
        })
      }
  },
  9445: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => nt,
      f: () => xt
    });
    var kt = Bt(9304);

    function St(tt) {
      return St = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, St(tt)
    }

    function Nt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function gt(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? Nt(Object(Bt), !0).forEach((function(rt) {
          Lt(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Nt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function Lt(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != St(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != St(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == St(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }
    var Yt = {
        widthCache: {},
        cacheCount: 0
      },
      Dt = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      dt = "recharts_measurement_span";
    var xt = function(tt) {
        var rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === tt || null === tt || kt.c.isSsr) return {
          width: 0,
          height: 0
        };
        var Bt = function(tt) {
            var rt = gt({}, tt);
            return Object.keys(rt).forEach((function(tt) {
              rt[tt] || delete rt[tt]
            })), rt
          }(rt),
          St = JSON.stringify({
            text: tt,
            copyStyle: Bt
          });
        if (Yt.widthCache[St]) return Yt.widthCache[St];
        try {
          var Nt = document.getElementById(dt);
          Nt || ((Nt = document.createElement("span")).setAttribute("id", dt), Nt.setAttribute("aria-hidden", "true"), document.body.appendChild(Nt));
          var Lt = gt(gt({}, Dt), Bt);
          Object.assign(Nt.style, Lt), Nt.textContent = "".concat(tt);
          var xt = Nt.getBoundingClientRect(),
            nt = {
              width: xt.width,
              height: xt.height
            };
          return Yt.widthCache[St] = nt, ++Yt.cacheCount > 2e3 && (Yt.cacheCount = 0, Yt.widthCache = {}), nt
        } catch (Ut) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      nt = function(tt) {
        return {
          top: tt.top + window.scrollY - document.documentElement.clientTop,
          left: tt.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  8459: (tt, rt, Bt) => {
    Bt.d(rt, {
      B: () => ft,
      C: () => it,
      D: () => Mt,
      E: () => Ut,
      F: () => Zt,
      e: () => Pt,
      h: () => Ot,
      i: () => Qt,
      m: () => jt,
      n: () => Xt,
      q: () => wt,
      t: () => ht,
      x: () => Wt
    });
    var kt = Bt(8467),
      St = Bt.n(kt),
      Nt = Bt(8482),
      gt = Bt.n(Nt),
      Lt = Bt(8486),
      Yt = Bt.n(Lt),
      Dt = Bt(8484),
      dt = Bt.n(Dt),
      xt = Bt(8726),
      nt = Bt.n(xt),
      Ut = function(tt) {
        return 0 === tt ? 0 : tt > 0 ? 1 : -1
      },
      Mt = function(tt) {
        return St()(tt) && tt.indexOf("%") === tt.length - 1
      },
      it = function(tt) {
        return dt()(tt) && !gt()(tt)
      },
      Wt = function(tt) {
        return nt()(tt)
      },
      ft = function(tt) {
        return it(tt) || St()(tt)
      },
      Kt = 0,
      Zt = function(tt) {
        var rt = ++Kt;
        return "".concat(tt || "").concat(rt)
      },
      Xt = function(tt, rt) {
        var Bt, kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Nt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!it(tt) && !St()(tt)) return kt;
        if (Mt(tt)) {
          var Lt = tt.indexOf("%");
          Bt = rt * parseFloat(tt.slice(0, Lt)) / 100
        } else Bt = +tt;
        return gt()(Bt) && (Bt = kt), Nt && Bt > rt && (Bt = rt), Bt
      },
      Qt = function(tt) {
        if (!tt) return null;
        var rt = Object.keys(tt);
        return rt && rt.length ? tt[rt[0]] : null
      },
      wt = function(tt) {
        if (!Array.isArray(tt)) return !1;
        for (var rt = tt.length, Bt = {}, kt = 0; kt < rt; kt++) {
          if (Bt[tt[kt]]) return !0;
          Bt[tt[kt]] = !0
        }
        return !1
      },
      ht = function(tt, rt) {
        return it(tt) && it(rt) ? function(Bt) {
          return tt + Bt * (rt - tt)
        } : function() {
          return rt
        }
      };

    function Ot(tt, rt, Bt) {
      return tt && tt.length ? tt.find((function(tt) {
        return tt && ("function" === typeof rt ? rt(tt) : Yt()(tt, rt)) === Bt
      })) : null
    }
    var jt = function(tt) {
        if (!tt || !tt.length) return null;
        for (var rt = tt.length, Bt = 0, kt = 0, St = 0, Nt = 0, gt = 1 / 0, Lt = -1 / 0, Yt = 0, Dt = 0, dt = 0; dt < rt; dt++) Bt += Yt = tt[dt].cx || 0, kt += Dt = tt[dt].cy || 0, St += Yt * Dt, Nt += Yt * Yt, gt = Math.min(gt, Yt), Lt = Math.max(Lt, Yt);
        var xt = rt * Nt !== Bt * Bt ? (rt * St - Bt * kt) / (rt * Nt - Bt * Bt) : 0;
        return {
          xmin: gt,
          xmax: Lt,
          a: xt,
          b: (kt - xt * Bt) / rt
        }
      },
      Pt = function(tt, rt) {
        return it(tt) && it(rt) ? tt - rt : St()(tt) && St()(rt) ? tt.localeCompare(rt) : tt instanceof Date && rt instanceof Date ? tt.getTime() - rt.getTime() : String(tt).localeCompare(String(rt))
      }
  },
  9304: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => kt
    });
    var kt = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(tt) {
        return kt[tt]
      },
      set: function(tt, rt) {
        if ("string" === typeof tt) kt[tt] = rt;
        else {
          var Bt = Object.keys(tt);
          Bt && Bt.length && Bt.forEach((function(rt) {
            kt[rt] = tt[rt]
          }))
        }
      }
    }
  },
  9537: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    var kt = function(tt, rt) {
      var Bt = tt.alwaysShow,
        kt = tt.ifOverflow;
      return Bt && (kt = "extendDomain"), kt === rt
    }
  },
  8733: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    var kt = function(tt, rt) {
      for (var Bt = arguments.length, kt = new Array(Bt > 2 ? Bt - 2 : 0), St = 2; St < Bt; St++) kt[St - 2] = arguments[St]
    }
  },
  9528: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt,
      d: () => nt,
      g: () => Dt
    });
    Bt(8726), Bt(69), Bt(8564);

    function kt(tt) {
      return kt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, kt(tt)
    }

    function St(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function Nt(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? St(Object(Bt), !0).forEach((function(rt) {
          gt(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : St(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function gt(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != kt(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var St = Bt.call(tt, rt || "default");
            if ("object" != kt(St)) return St;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == kt(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }
    var Lt = Math.PI / 180,
      Yt = function(tt) {
        return 180 * tt / Math.PI
      },
      Dt = function(tt, rt, Bt, kt) {
        return {
          x: tt + Math.cos(-Lt * kt) * Bt,
          y: rt + Math.sin(-Lt * kt) * Bt
        }
      },
      dt = function(tt, rt) {
        var Bt = tt.x,
          kt = tt.y,
          St = rt.cx,
          Nt = rt.cy,
          gt = function(tt, rt) {
            var Bt = tt.x,
              kt = tt.y,
              St = rt.x,
              Nt = rt.y;
            return Math.sqrt(Math.pow(Bt - St, 2) + Math.pow(kt - Nt, 2))
          }({
            x: Bt,
            y: kt
          }, {
            x: St,
            y: Nt
          });
        if (gt <= 0) return {
          radius: gt
        };
        var Lt = (Bt - St) / gt,
          Dt = Math.acos(Lt);
        return kt > Nt && (Dt = 2 * Math.PI - Dt), {
          radius: gt,
          angle: Yt(Dt),
          angleInRadian: Dt
        }
      },
      xt = function(tt, rt) {
        var Bt = rt.startAngle,
          kt = rt.endAngle,
          St = Math.floor(Bt / 360),
          Nt = Math.floor(kt / 360);
        return tt + 360 * Math.min(St, Nt)
      },
      nt = function(tt, rt) {
        var Bt = tt.x,
          kt = tt.y,
          St = dt({
            x: Bt,
            y: kt
          }, rt),
          gt = St.radius,
          Lt = St.angle,
          Yt = rt.innerRadius,
          Dt = rt.outerRadius;
        if (gt < Yt || gt > Dt) return !1;
        if (0 === gt) return !0;
        var nt, Ut = function(tt) {
            var rt = tt.startAngle,
              Bt = tt.endAngle,
              kt = Math.floor(rt / 360),
              St = Math.floor(Bt / 360),
              Nt = Math.min(kt, St);
            return {
              startAngle: rt - 360 * Nt,
              endAngle: Bt - 360 * Nt
            }
          }(rt),
          Mt = Ut.startAngle,
          it = Ut.endAngle,
          Wt = Lt;
        if (Mt <= it) {
          for (; Wt > it;) Wt -= 360;
          for (; Wt < Mt;) Wt += 360;
          nt = Wt >= Mt && Wt <= it
        } else {
          for (; Wt > Mt;) Wt -= 360;
          for (; Wt < it;) Wt += 360;
          nt = Wt >= it && Wt <= Mt
        }
        return nt ? Nt(Nt({}, rt), {}, {
          radius: gt,
          angle: xt(Wt, rt)
        }) : null
      }
  },
  8738: (tt, rt, Bt) => {
    Bt.d(rt, {
      B: () => mt,
      e: () => st,
      h: () => ct,
      i: () => bt,
      l: () => ht,
      m: () => ut,
      q: () => pt,
      u: () => Ct,
      x: () => Jt,
      z: () => Tt
    });
    var kt = Bt(8486),
      St = Bt.n(kt),
      Nt = Bt(8726),
      gt = Bt.n(Nt),
      Lt = Bt(8467),
      Yt = Bt.n(Lt),
      Dt = Bt(8564),
      dt = Bt.n(Dt),
      xt = Bt(8383),
      nt = Bt.n(xt),
      Ut = Bt(69),
      Mt = Bt(8744),
      it = Bt(8459),
      Wt = Bt(8754),
      ft = Bt(8759),
      Kt = ["children"],
      Zt = ["children"];

    function Xt(tt, rt) {
      if (null == tt) return {};
      var Bt, kt, St = function(tt, rt) {
        if (null == tt) return {};
        var Bt = {};
        for (var kt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, kt)) {
            if (rt.indexOf(kt) >= 0) continue;
            Bt[kt] = tt[kt]
          } return Bt
      }(tt, rt);
      if (Object.getOwnPropertySymbols) {
        var Nt = Object.getOwnPropertySymbols(tt);
        for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
      }
      return St
    }

    function Qt(tt) {
      return Qt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Qt(tt)
    }
    var wt = {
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
      ht = function(tt) {
        return "string" === typeof tt ? tt : tt ? tt.displayName || tt.name || "Component" : ""
      },
      Ot = null,
      jt = null,
      Pt = function tt(rt) {
        if (rt === Ot && Array.isArray(jt)) return jt;
        var Bt = [];
        return Ut.Children.forEach(rt, (function(rt) {
          gt()(rt) || ((0, Mt.isFragment)(rt) ? Bt = Bt.concat(tt(rt.props.children)) : Bt.push(rt))
        })), jt = Bt, Ot = rt, Bt
      };

    function ct(tt, rt) {
      var Bt = [],
        kt = [];
      return kt = Array.isArray(rt) ? rt.map((function(tt) {
        return ht(tt)
      })) : [ht(rt)], Pt(tt).forEach((function(tt) {
        var rt = St()(tt, "type.displayName") || St()(tt, "type.name"); - 1 !== kt.indexOf(rt) && Bt.push(tt)
      })), Bt
    }

    function bt(tt, rt) {
      var Bt = ct(tt, rt);
      return Bt && Bt[0]
    }
    var mt = function(tt) {
        if (!tt || !tt.props) return !1;
        var rt = tt.props,
          Bt = rt.width,
          kt = rt.height;
        return !(!(0, it.C)(Bt) || Bt <= 0 || !(0, it.C)(kt) || kt <= 0)
      },
      yt = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      Ft = function(tt) {
        return tt && tt.type && Yt()(tt.type) && yt.indexOf(tt.type) >= 0
      },
      pt = function(tt) {
        return tt && "object" === Qt(tt) && "clipDot" in tt
      },
      st = function(tt, rt, Bt) {
        if (!tt || "function" === typeof tt || "boolean" === typeof tt) return null;
        var kt = tt;
        if ((0, Ut.isValidElement)(tt) && (kt = tt.props), !nt()(kt)) return null;
        var St = {};
        return Object.keys(kt).forEach((function(tt) {
          var Nt;
          (function(tt, rt, Bt, kt) {
            var St, Nt = null !== (St = null === ft.f || void 0 === ft.f ? void 0 : ft.f[kt]) && void 0 !== St ? St : [];
            return rt.startsWith("data-") || !dt()(tt) && (kt && Nt.includes(rt) || ft.j.includes(rt)) || Bt && ft.b.includes(rt)
          })(null === (Nt = kt) || void 0 === Nt ? void 0 : Nt[tt], tt, rt, Bt) && (St[tt] = kt[tt])
        })), St
      },
      Ct = function tt(rt, Bt) {
        if (rt === Bt) return !0;
        var kt = Ut.Children.count(rt);
        if (kt !== Ut.Children.count(Bt)) return !1;
        if (0 === kt) return !0;
        if (1 === kt) return Vt(Array.isArray(rt) ? rt[0] : rt, Array.isArray(Bt) ? Bt[0] : Bt);
        for (var St = 0; St < kt; St++) {
          var Nt = rt[St],
            gt = Bt[St];
          if (Array.isArray(Nt) || Array.isArray(gt)) {
            if (!tt(Nt, gt)) return !1
          } else if (!Vt(Nt, gt)) return !1
        }
        return !0
      },
      Vt = function(tt, rt) {
        if (gt()(tt) && gt()(rt)) return !0;
        if (!gt()(tt) && !gt()(rt)) {
          var Bt = tt.props || {},
            kt = Bt.children,
            St = Xt(Bt, Kt),
            Nt = rt.props || {},
            Lt = Nt.children,
            Yt = Xt(Nt, Zt);
          return kt && Lt ? (0, Wt.b)(St, Yt) && Ct(kt, Lt) : !kt && !Lt && (0, Wt.b)(St, Yt)
        }
        return !1
      },
      Tt = function(tt, rt) {
        var Bt = [],
          kt = {};
        return Pt(tt).forEach((function(tt, St) {
          if (Ft(tt)) Bt.push(tt);
          else if (tt) {
            var Nt = ht(tt.type),
              gt = rt[Nt] || {},
              Lt = gt.handler,
              Yt = gt.once;
            if (Lt && (!Yt || !kt[Nt])) {
              var Dt = Lt(tt, Nt, St);
              Bt.push(Dt), kt[Nt] = !0
            }
          }
        })), Bt
      },
      ut = function(tt) {
        var rt = tt && tt.type;
        return rt && wt[rt] ? wt[rt] : null
      },
      Jt = function(tt, rt) {
        return Pt(rt).indexOf(tt)
      }
  },
  8754: (tt, rt, Bt) => {
    function kt(tt, rt) {
      for (var Bt in tt)
        if ({}.hasOwnProperty.call(tt, Bt) && (!{}.hasOwnProperty.call(rt, Bt) || tt[Bt] !== rt[Bt])) return !1;
      for (var kt in rt)
        if ({}.hasOwnProperty.call(rt, kt) && !{}.hasOwnProperty.call(tt, kt)) return !1;
      return !0
    }
    Bt.d(rt, {
      b: () => kt
    })
  },
  9513: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => dt
    });
    var kt = Bt(9362),
      St = Bt(9452),
      Nt = Bt(8738);

    function gt(tt) {
      return gt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, gt(tt)
    }

    function Lt(tt, rt) {
      var Bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var kt = Object.getOwnPropertySymbols(tt);
        rt && (kt = kt.filter((function(rt) {
          return Object.getOwnPropertyDescriptor(tt, rt).enumerable
        }))), Bt.push.apply(Bt, kt)
      }
      return Bt
    }

    function Yt(tt) {
      for (var rt = 1; rt < arguments.length; rt++) {
        var Bt = null != arguments[rt] ? arguments[rt] : {};
        rt % 2 ? Lt(Object(Bt), !0).forEach((function(rt) {
          Dt(tt, rt, Bt[rt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Lt(Object(Bt)).forEach((function(rt) {
          Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
        }))
      }
      return tt
    }

    function Dt(tt, rt, Bt) {
      return (rt = function(tt) {
        var rt = function(tt, rt) {
          if ("object" != gt(tt) || !tt) return tt;
          var Bt = tt[Symbol.toPrimitive];
          if (void 0 !== Bt) {
            var kt = Bt.call(tt, rt || "default");
            if ("object" != gt(kt)) return kt;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === rt ? String : Number)(tt)
        }(tt, "string");
        return "symbol" == gt(rt) ? rt : rt + ""
      }(rt)) in tt ? Object.defineProperty(tt, rt, {
        value: Bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[rt] = Bt, tt
    }
    var dt = function(tt) {
      var rt = tt.children,
        Bt = tt.formattedGraphicalItems,
        gt = tt.legendWidth,
        Lt = tt.legendContent,
        Dt = (0, Nt.i)(rt, kt.d);
      if (!Dt) return null;
      var dt, xt = kt.d.defaultProps,
        nt = void 0 !== xt ? Yt(Yt({}, xt), Dt.props) : {};
      return dt = Dt.props && Dt.props.payload ? Dt.props && Dt.props.payload : "children" === Lt ? (Bt || []).reduce((function(tt, rt) {
        var Bt = rt.item,
          kt = rt.props,
          St = kt.sectors || kt.data || [];
        return tt.concat(St.map((function(tt) {
          return {
            type: Dt.props.iconType || Bt.props.legendType,
            value: tt.name,
            color: tt.fill,
            payload: tt
          }
        })))
      }), []) : (Bt || []).map((function(tt) {
        var rt = tt.item,
          Bt = rt.type.defaultProps,
          kt = void 0 !== Bt ? Yt(Yt({}, Bt), rt.props) : {},
          Nt = kt.dataKey,
          gt = kt.name,
          Lt = kt.legendType;
        return {
          inactive: kt.hide,
          dataKey: Nt,
          type: nt.iconType || Lt || "square",
          color: (0, St.P)(rt),
          value: gt || Nt,
          payload: kt
        }
      })), Yt(Yt(Yt({}, nt), kt.d.getWithHeight(Dt, gt)), {}, {
        payload: dt,
        item: Dt
      })
    }
  },
  9306: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt
    });
    var kt = Bt(9314),
      St = Bt.n(kt),
      Nt = Bt(8564),
      gt = Bt.n(Nt);

    function Lt(tt, rt, Bt) {
      return !0 === rt ? St()(tt, Bt) : gt()(rt) ? St()(tt, rt) : tt
    }
  },
  8759: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt,
      f: () => Dt,
      j: () => Lt,
      m: () => xt,
      n: () => nt
    });
    var kt = Bt(69),
      St = Bt(8383),
      Nt = Bt.n(St);

    function gt(tt) {
      return gt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, gt(tt)
    }
    var Lt = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "Gx", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      Yt = ["points", "pathLength"],
      Dt = {
        svg: ["viewBox", "children"],
        polygon: Yt,
        polyline: Yt
      },
      dt = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      xt = function(tt, rt) {
        if (!tt || "function" === typeof tt || "boolean" === typeof tt) return null;
        var Bt = tt;
        if ((0, kt.isValidElement)(tt) && (Bt = tt.props), !Nt()(Bt)) return null;
        var St = {};
        return Object.keys(Bt).forEach((function(tt) {
          dt.includes(tt) && (St[tt] = rt || function(rt) {
            return Bt[tt](Bt, rt)
          })
        })), St
      },
      nt = function(tt, rt, Bt) {
        if (!Nt()(tt) || "object" !== gt(tt)) return null;
        var kt = null;
        return Object.keys(tt).forEach((function(St) {
          var Nt = tt[St];
          dt.includes(St) && "function" === typeof Nt && (kt || (kt = {}), kt[St] = function(tt, rt, Bt) {
            return function(kt) {
              return tt(rt, Bt, kt), null
            }
          }(Nt, rt, Bt))
        })), kt
      }
  },
  8749: (tt, rt) => {
    var Bt, kt = Symbol.for("react.element"),
      St = Symbol.for("react.portal"),
      Nt = Symbol.for("react.fragment"),
      gt = Symbol.for("react.strict_mode"),
      Lt = Symbol.for("react.profiler"),
      Yt = Symbol.for("react.provider"),
      Dt = Symbol.for("react.context"),
      dt = Symbol.for("react.server_context"),
      xt = Symbol.for("react.forward_ref"),
      nt = Symbol.for("react.suspense"),
      Ut = Symbol.for("react.suspense_list"),
      Mt = Symbol.for("react.memo"),
      it = Symbol.for("react.lazy"),
      Wt = Symbol.for("react.offscreen");

    function ft(tt) {
      if ("object" === typeof tt && null !== tt) {
        var rt = tt.$$typeof;
        switch (rt) {
          case kt:
            switch (tt = tt.type) {
              case Nt:
              case Lt:
              case gt:
              case nt:
              case Ut:
                return tt;
              default:
                switch (tt = tt && tt.$$typeof) {
                  case dt:
                  case Dt:
                  case xt:
                  case it:
                  case Mt:
                  case Yt:
                    return tt;
                  default:
                    return rt
                }
            }
          case St:
            return rt
        }
      }
    }
    Bt = Symbol.for("react.module.reference"), rt.isFragment = function(tt) {
      return ft(tt) === Nt
    }
  },
  8744: (tt, rt, Bt) => {
    tt.exports = Bt(8749)
  },
  8372: (tt, rt, Bt) => {
    function kt(tt) {
      var rt, Bt, St = "";
      if ("string" == typeof tt || "number" == typeof tt) St += tt;
      else if ("object" == typeof tt)
        if (Array.isArray(tt)) {
          var Nt = tt.length;
          for (rt = 0; rt < Nt; rt++) tt[rt] && (Bt = kt(tt[rt])) && (St && (St += " "), St += Bt)
        } else
          for (Bt in tt) tt[Bt] && (St && (St += " "), St += Bt);
      return St
    }
    Bt.d(rt, {
      d: () => St
    });
    const St = function() {
      for (var tt, rt, Bt = 0, St = "", Nt = arguments.length; Bt < Nt; Bt++)(tt = arguments[Bt]) && (rt = kt(tt)) && (St && (St += " "), St += rt);
      return St
    }
  },
  9455: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      f: () => Lt
    });
    var kt = Bt(9457),
      St = Bt(9460);

    function Nt() {
      var tt, rt, Bt = (0, St.c)().unknown(void 0),
        gt = Bt.domain,
        Lt = Bt.range,
        Yt = 0,
        Dt = 1,
        dt = !1,
        xt = 0,
        nt = 0,
        Ut = .5;

      function Mt() {
        var Bt = gt().length,
          kt = Dt < Yt,
          St = kt ? Dt : Yt,
          Nt = kt ? Yt : Dt;
        tt = (Nt - St) / Math.max(1, Bt - xt + 2 * nt), dt && (tt = Math.floor(tt)), St += (Nt - St - tt * (Bt - xt)) * Ut, rt = tt * (1 - xt), dt && (St = Math.round(St), rt = Math.round(rt));
        var Mt = function(tt, rt, Bt) {
          tt = +tt, rt = +rt, Bt = (St = arguments.length) < 2 ? (rt = tt, tt = 0, 1) : St < 3 ? 1 : +Bt;
          for (var kt = -1, St = 0 | Math.max(0, Math.ceil((rt - tt) / Bt)), Nt = new Array(St); ++kt < St;) Nt[kt] = tt + kt * Bt;
          return Nt
        }(Bt).map((function(rt) {
          return St + tt * rt
        }));
        return Lt(kt ? Mt.reverse() : Mt)
      }
      return delete Bt.unknown, Bt.domain = function(tt) {
        return arguments.length ? (gt(tt), Mt()) : gt()
      }, Bt.range = function(tt) {
        return arguments.length ? ([Yt, Dt] = tt, Yt = +Yt, Dt = +Dt, Mt()) : [Yt, Dt]
      }, Bt.rangeRound = function(tt) {
        return [Yt, Dt] = tt, Yt = +Yt, Dt = +Dt, dt = !0, Mt()
      }, Bt.bandwidth = function() {
        return rt
      }, Bt.step = function() {
        return tt
      }, Bt.round = function(tt) {
        return arguments.length ? (dt = !!tt, Mt()) : dt
      }, Bt.padding = function(tt) {
        return arguments.length ? (xt = Math.min(1, nt = +tt), Mt()) : xt
      }, Bt.paddingInner = function(tt) {
        return arguments.length ? (xt = Math.min(1, tt), Mt()) : xt
      }, Bt.paddingOuter = function(tt) {
        return arguments.length ? (nt = +tt, Mt()) : nt
      }, Bt.align = function(tt) {
        return arguments.length ? (Ut = Math.max(0, Math.min(1, tt)), Mt()) : Ut
      }, Bt.copy = function() {
        return Nt(gt(), [Yt, Dt]).round(dt).paddingInner(xt).paddingOuter(nt).align(Ut)
      }, kt.g.apply(Mt(), arguments)
    }

    function gt(tt) {
      var rt = tt.copy;
      return tt.padding = tt.paddingOuter, delete tt.paddingInner, delete tt.paddingOuter, tt.copy = function() {
        return gt(rt())
      }, tt
    }

    function Lt() {
      return gt(Nt.apply(null, arguments).paddingInner(1))
    }
  },
  9457: (tt, rt, Bt) => {
    function kt(tt, rt) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(tt);
          break;
        default:
          this.range(rt).domain(tt)
      }
      return this
    }

    function St(tt, rt) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof tt ? this.interpolator(tt) : this.range(tt);
          break;
        default:
          this.domain(tt), "function" === typeof rt ? this.interpolator(rt) : this.range(rt)
      }
      return this
    }
    Bt.d(rt, {
      e: () => St,
      g: () => kt
    })
  },
  9460: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => dt,
      e: () => Dt
    });
    class kt extends Map {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: rt
            }
          }), null != tt)
          for (const [Bt, kt] of tt) this.set(Bt, kt)
      }
      get(tt) {
        return super.get(St(this, tt))
      }
      has(tt) {
        return super.has(St(this, tt))
      }
      set(tt, rt) {
        return super.set(Nt(this, tt), rt)
      }
      delete(tt) {
        return super.delete(gt(this, tt))
      }
    }
    Set;

    function St(tt, rt) {
      let {
        _intern: Bt,
        _key: kt
      } = tt;
      const St = kt(rt);
      return Bt.has(St) ? Bt.get(St) : rt
    }

    function Nt(tt, rt) {
      let {
        _intern: Bt,
        _key: kt
      } = tt;
      const St = kt(rt);
      return Bt.has(St) ? Bt.get(St) : (Bt.set(St, rt), rt)
    }

    function gt(tt, rt) {
      let {
        _intern: Bt,
        _key: kt
      } = tt;
      const St = kt(rt);
      return Bt.has(St) && (rt = Bt.get(St), Bt.delete(St)), rt
    }

    function Lt(tt) {
      return null !== tt && "object" === typeof tt ? tt.valueOf() : tt
    }
    var Yt = Bt(9457);
    const Dt = Symbol("implicit");

    function dt() {
      var tt = new kt,
        rt = [],
        Bt = [],
        St = Dt;

      function Nt(kt) {
        let Nt = tt.get(kt);
        if (void 0 === Nt) {
          if (St !== Dt) return St;
          tt.set(kt, Nt = rt.push(kt) - 1)
        }
        return Bt[Nt % Bt.length]
      }
      return Nt.domain = function(Bt) {
        if (!arguments.length) return rt.slice();
        rt = [], tt = new kt;
        for (const kt of Bt) tt.has(kt) || tt.set(kt, rt.push(kt) - 1);
        return Nt
      }, Nt.range = function(tt) {
        return arguments.length ? (Bt = Array.from(tt), Nt) : Bt.slice()
      }, Nt.unknown = function(tt) {
        return arguments.length ? (St = tt, Nt) : St
      }, Nt.copy = function() {
        return dt(rt, Bt).unknown(St)
      }, Yt.g.apply(Nt, arguments), Nt
    }
  },
  9517: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    Array.prototype.slice;

    function kt(tt) {
      return "object" === typeof tt && "length" in tt ? tt : Array.from(tt)
    }
  },
  9411: (tt, rt, Bt) => {
    function kt(tt) {
      return function() {
        return tt
      }
    }
    Bt.d(rt, {
      b: () => kt
    })
  },
  9418: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Dt
    });
    const kt = Math.PI,
      St = 2 * kt,
      Nt = 1e-6,
      gt = St - Nt;

    function Lt(tt) {
      this._ += tt[0];
      for (let rt = 1, Bt = tt.length; rt < Bt; ++rt) this._ += arguments[rt] + tt[rt]
    }
    class Yt {
      constructor(tt) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == tt ? Lt : function(tt) {
          let rt = Math.floor(tt);
          if (!(rt >= 0)) throw new Error(`invalid digits: ${tt}`);
          if (rt > 15) return Lt;
          const Bt = 10 ** rt;
          return function(tt) {
            this._ += tt[0];
            for (let rt = 1, kt = tt.length; rt < kt; ++rt) this._ += Math.round(arguments[rt] * Bt) / Bt + tt[rt]
          }
        }(tt)
      }
      moveTo(tt, rt) {
        this._append`M${this._x0=this._x1=+tt},${this._y0=this._y1=+rt}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(tt, rt) {
        this._append`L${this._x1=+tt},${this._y1=+rt}`
      }
      quadraticCurveTo(tt, rt, Bt, kt) {
        this._append`Q${+tt},${+rt},${this._x1=+Bt},${this._y1=+kt}`
      }
      bezierCurveTo(tt, rt, Bt, kt, St, Nt) {
        this._append`C${+tt},${+rt},${+Bt},${+kt},${this._x1=+St},${this._y1=+Nt}`
      }
      arcTo(tt, rt, Bt, St, gt) {
        if (tt = +tt, rt = +rt, Bt = +Bt, St = +St, (gt = +gt) < 0) throw new Error(`negative radius: ${gt}`);
        let Lt = this._x1,
          Yt = this._y1,
          Dt = Bt - tt,
          dt = St - rt,
          xt = Lt - tt,
          nt = Yt - rt,
          Ut = xt * xt + nt * nt;
        if (null === this._x1) this._append`M${this._x1=tt},${this._y1=rt}`;
        else if (Ut > Nt)
          if (Math.abs(nt * Dt - dt * xt) > Nt && gt) {
            let Mt = Bt - Lt,
              it = St - Yt,
              Wt = Dt * Dt + dt * dt,
              ft = Mt * Mt + it * it,
              Kt = Math.sqrt(Wt),
              Zt = Math.sqrt(Ut),
              Xt = gt * Math.tan((kt - Math.acos((Wt + Ut - ft) / (2 * Kt * Zt))) / 2),
              Qt = Xt / Zt,
              wt = Xt / Kt;
            Math.abs(Qt - 1) > Nt && this._append`L${tt+Qt*xt},${rt+Qt*nt}`, this._append`A${gt},${gt},0,0,${+(nt*Mt>xt*it)},${this._x1=tt+wt*Dt},${this._y1=rt+wt*dt}`
          } else this._append`L${this._x1=tt},${this._y1=rt}`;
        else;
      }
      arc(tt, rt, Bt, Lt, Yt, Dt) {
        if (tt = +tt, rt = +rt, Dt = !!Dt, (Bt = +Bt) < 0) throw new Error(`negative radius: ${Bt}`);
        let dt = Bt * Math.cos(Lt),
          xt = Bt * Math.sin(Lt),
          nt = tt + dt,
          Ut = rt + xt,
          Mt = 1 ^ Dt,
          it = Dt ? Lt - Yt : Yt - Lt;
        null === this._x1 ? this._append`M${nt},${Ut}` : (Math.abs(this._x1 - nt) > Nt || Math.abs(this._y1 - Ut) > Nt) && this._append`L${nt},${Ut}`, Bt && (it < 0 && (it = it % St + St), it > gt ? this._append`A${Bt},${Bt},0,1,${Mt},${tt-dt},${rt-xt}A${Bt},${Bt},0,1,${Mt},${this._x1=nt},${this._y1=Ut}` : it > Nt && this._append`A${Bt},${Bt},0,${+(it>=kt)},${Mt},${this._x1=tt+Bt*Math.cos(Yt)},${this._y1=rt+Bt*Math.sin(Yt)}`)
      }
      rect(tt, rt, Bt, kt) {
        this._append`M${this._x0=this._x1=+tt},${this._y0=this._y1=+rt}h${Bt=+Bt}v${+kt}h${-Bt}Z`
      }
      toString() {
        return this._
      }
    }

    function Dt(tt) {
      let rt = 3;
      return tt.digits = function(Bt) {
        if (!arguments.length) return rt;
        if (null == Bt) rt = null;
        else {
          const tt = Math.floor(Bt);
          if (!(tt >= 0)) throw new RangeError(`invalid digits: ${Bt}`);
          rt = tt
        }
        return tt
      }, () => new Yt(rt)
    }
    Yt.prototype
  },
  9283: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt
    });
    var kt = !0,
      St = "Invariant failed";

    function Nt(tt, rt) {
      if (!tt) {
        if (kt) throw new Error(St);
        var Bt = "function" === typeof rt ? rt() : rt,
          Nt = Bt ? "".concat(St, ": ").concat(Bt) : St;
        throw new Error(Nt)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);