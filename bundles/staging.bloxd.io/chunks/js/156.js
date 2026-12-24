/*! For license information please see 4rici8.156.9e8093db.chunk.js.LICENSE.txt */
export const id = 156;
export const ids = [156];
export const modules = {
  9542: function(ii, ui, Ui) {
    var ei;
    ! function() {
      var Ri, Wi = 1e9,
        mi = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        li = !0,
        Gi = "[DecimalError] ",
        Ii = Gi + "Invalid argument: ",
        vi = Gi + "Exponent out of range: ",
        Si = Math.floor,
        Pi = Math.pow,
        Di = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        Zi = 1e7,
        Xi = 9007199254740991,
        Qi = Si(1286742750677284.5),
        zi = {};

      function Yi(ii, ui) {
        var Ui, ei, Ri, Wi, mi, Gi, Ii, vi, Si = ii.constructor,
          Pi = Si.precision;
        if (!ii.s || !ui.s) return ui.s || (ui = new Si(ii)), li ? ji(ui, Pi) : ui;
        if (Ii = ii.d, vi = ui.d, mi = ii.e, Ri = ui.e, Ii = Ii.slice(), Wi = mi - Ri) {
          for (Wi < 0 ? (ei = Ii, Wi = -Wi, Gi = vi.length) : (ei = vi, Ri = mi, Gi = Ii.length), Wi > (Gi = (mi = Math.ceil(Pi / 7)) > Gi ? mi + 1 : Gi + 1) && (Wi = Gi, ei.length = 1), ei.reverse(); Wi--;) ei.push(0);
          ei.reverse()
        }
        for ((Gi = Ii.length) - (Wi = vi.length) < 0 && (Wi = Gi, ei = vi, vi = Ii, Ii = ei), Ui = 0; Wi;) Ui = (Ii[--Wi] = Ii[Wi] + vi[Wi] + Ui) / Zi | 0, Ii[Wi] %= Zi;
        for (Ui && (Ii.unshift(Ui), ++Ri), Gi = Ii.length; 0 == Ii[--Gi];) Ii.pop();
        return ui.d = Ii, ui.e = Ri, li ? ji(ui, Pi) : ui
      }

      function di(ii, ui, Ui) {
        if (ii !== ~~ii || ii < ui || ii > Ui) throw Error(Ii + ii)
      }

      function si(ii) {
        var ui, Ui, ei, Ri = ii.length - 1,
          Wi = "",
          mi = ii[0];
        if (Ri > 0) {
          for (Wi += mi, ui = 1; ui < Ri; ui++)(Ui = 7 - (ei = ii[ui] + "").length) && (Wi += gi(Ui)), Wi += ei;
          (Ui = 7 - (ei = (mi = ii[ui]) + "").length) && (Wi += gi(Ui))
        } else if (0 === mi) return "0";
        for (; mi % 10 === 0;) mi /= 10;
        return Wi + mi
      }
      zi.absoluteValue = zi.abs = function() {
        var ii = new this.constructor(this);
        return ii.s && (ii.s = 1), ii
      }, zi.comparedTo = zi.cmp = function(ii) {
        var ui, Ui, ei, Ri, Wi = this;
        if (ii = new Wi.constructor(ii), Wi.s !== ii.s) return Wi.s || -ii.s;
        if (Wi.e !== ii.e) return Wi.e > ii.e ^ Wi.s < 0 ? 1 : -1;
        for (ui = 0, Ui = (ei = Wi.d.length) < (Ri = ii.d.length) ? ei : Ri; ui < Ui; ++ui)
          if (Wi.d[ui] !== ii.d[ui]) return Wi.d[ui] > ii.d[ui] ^ Wi.s < 0 ? 1 : -1;
        return ei === Ri ? 0 : ei > Ri ^ Wi.s < 0 ? 1 : -1
      }, zi.decimalPlaces = zi.dp = function() {
        var ii = this,
          ui = ii.d.length - 1,
          Ui = 7 * (ui - ii.e);
        if (ui = ii.d[ui])
          for (; ui % 10 == 0; ui /= 10) Ui--;
        return Ui < 0 ? 0 : Ui
      }, zi.dividedBy = zi.div = function(ii) {
        return Oi(this, new this.constructor(ii))
      }, zi.dividedToIntegerBy = zi.idiv = function(ii) {
        var ui = this.constructor;
        return ji(Oi(this, new ui(ii), 0, 1), ui.precision)
      }, zi.equals = zi.eq = function(ii) {
        return !this.cmp(ii)
      }, zi.exponent = function() {
        return Ti(this)
      }, zi.greaterThan = zi.gt = function(ii) {
        return this.cmp(ii) > 0
      }, zi.greaterThanOrEqualTo = zi.gte = function(ii) {
        return this.cmp(ii) >= 0
      }, zi.isInteger = zi.isint = function() {
        return this.e > this.d.length - 2
      }, zi.isNegative = zi.isneg = function() {
        return this.s < 0
      }, zi.isPositive = zi.ispos = function() {
        return this.s > 0
      }, zi.isZero = function() {
        return 0 === this.s
      }, zi.lessThan = zi.lt = function(ii) {
        return this.cmp(ii) < 0
      }, zi.lessThanOrEqualTo = zi.lte = function(ii) {
        return this.cmp(ii) < 1
      }, zi.logarithm = zi.log = function(ii) {
        var ui, Ui = this,
          ei = Ui.constructor,
          Wi = ei.precision,
          mi = Wi + 5;
        if (void 0 === ii) ii = new ei(10);
        else if ((ii = new ei(ii)).s < 1 || ii.eq(Ri)) throw Error(Gi + "NaN");
        if (Ui.s < 1) throw Error(Gi + (Ui.s ? "NaN" : "-Infinity"));
        return Ui.eq(Ri) ? new ei(0) : (li = !1, ui = Oi(ri(Ui, mi), ri(ii, mi), mi), li = !0, ji(ui, Wi))
      }, zi.minus = zi.sub = function(ii) {
        var ui = this;
        return ii = new ui.constructor(ii), ui.s == ii.s ? ni(ui, ii) : Yi(ui, (ii.s = -ii.s, ii))
      }, zi.modulo = zi.mod = function(ii) {
        var ui, Ui = this,
          ei = Ui.constructor,
          Ri = ei.precision;
        if (!(ii = new ei(ii)).s) throw Error(Gi + "NaN");
        return Ui.s ? (li = !1, ui = Oi(Ui, ii, 0, 1).times(ii), li = !0, Ui.minus(ui)) : ji(new ei(Ui), Ri)
      }, zi.naturalExponential = zi.exp = function() {
        return ti(this)
      }, zi.naturalLogarithm = zi.ln = function() {
        return ri(this)
      }, zi.negated = zi.neg = function() {
        var ii = new this.constructor(this);
        return ii.s = -ii.s || 0, ii
      }, zi.plus = zi.add = function(ii) {
        var ui = this;
        return ii = new ui.constructor(ii), ui.s == ii.s ? Yi(ui, ii) : ni(ui, (ii.s = -ii.s, ii))
      }, zi.precision = zi.sd = function(ii) {
        var ui, Ui, ei, Ri = this;
        if (void 0 !== ii && ii !== !!ii && 1 !== ii && 0 !== ii) throw Error(Ii + ii);
        if (ui = Ti(Ri) + 1, Ui = 7 * (ei = Ri.d.length - 1) + 1, ei = Ri.d[ei]) {
          for (; ei % 10 == 0; ei /= 10) Ui--;
          for (ei = Ri.d[0]; ei >= 10; ei /= 10) Ui++
        }
        return ii && ui > Ui ? ui : Ui
      }, zi.squareRoot = zi.sqrt = function() {
        var ii, ui, Ui, ei, Ri, Wi, mi, Ii = this,
          vi = Ii.constructor;
        if (Ii.s < 1) {
          if (!Ii.s) return new vi(0);
          throw Error(Gi + "NaN")
        }
        for (ii = Ti(Ii), li = !1, 0 == (Ri = Math.sqrt(+Ii)) || Ri == 1 / 0 ? (((ui = si(Ii.d)).length + ii) % 2 == 0 && (ui += "0"), Ri = Math.sqrt(ui), ii = Si((ii + 1) / 2) - (ii < 0 || ii % 2), ei = new vi(ui = Ri == 1 / 0 ? "1e" + ii : (ui = Ri.toExponential()).slice(0, ui.indexOf("e") + 1) + ii)) : ei = new vi(Ri.toString()), Ri = mi = (Ui = vi.precision) + 3;;)
          if (ei = (Wi = ei).plus(Oi(Ii, Wi, mi + 2)).times(.5), si(Wi.d).slice(0, mi) === (ui = si(ei.d)).slice(0, mi)) {
            if (ui = ui.slice(mi - 3, mi + 1), Ri == mi && "4999" == ui) {
              if (ji(Wi, Ui + 1, 0), Wi.times(Wi).eq(Ii)) {
                ei = Wi;
                break
              }
            } else if ("9999" != ui) break;
            mi += 4
          } return li = !0, ji(ei, Ui)
      }, zi.times = zi.mul = function(ii) {
        var ui, Ui, ei, Ri, Wi, mi, Gi, Ii, vi, Si = this,
          Pi = Si.constructor,
          Di = Si.d,
          Xi = (ii = new Pi(ii)).d;
        if (!Si.s || !ii.s) return new Pi(0);
        for (ii.s *= Si.s, Ui = Si.e + ii.e, (Ii = Di.length) < (vi = Xi.length) && (Wi = Di, Di = Xi, Xi = Wi, mi = Ii, Ii = vi, vi = mi), Wi = [], ei = mi = Ii + vi; ei--;) Wi.push(0);
        for (ei = vi; --ei >= 0;) {
          for (ui = 0, Ri = Ii + ei; Ri > ei;) Gi = Wi[Ri] + Xi[ei] * Di[Ri - ei - 1] + ui, Wi[Ri--] = Gi % Zi | 0, ui = Gi / Zi | 0;
          Wi[Ri] = (Wi[Ri] + ui) % Zi | 0
        }
        for (; !Wi[--mi];) Wi.pop();
        return ui ? ++Ui : Wi.shift(), ii.d = Wi, ii.e = Ui, li ? ji(ii, Pi.precision) : ii
      }, zi.toDecimalPlaces = zi.todp = function(ii, ui) {
        var Ui = this,
          ei = Ui.constructor;
        return Ui = new ei(Ui), void 0 === ii ? Ui : (di(ii, 0, Wi), void 0 === ui ? ui = ei.rounding : di(ui, 0, 8), ji(Ui, ii + Ti(Ui) + 1, ui))
      }, zi.toExponential = function(ii, ui) {
        var Ui, ei = this,
          Ri = ei.constructor;
        return void 0 === ii ? Ui = Vi(ei, !0) : (di(ii, 0, Wi), void 0 === ui ? ui = Ri.rounding : di(ui, 0, 8), Ui = Vi(ei = ji(new Ri(ei), ii + 1, ui), !0, ii + 1)), Ui
      }, zi.toFixed = function(ii, ui) {
        var Ui, ei, Ri = this,
          mi = Ri.constructor;
        return void 0 === ii ? Vi(Ri) : (di(ii, 0, Wi), void 0 === ui ? ui = mi.rounding : di(ui, 0, 8), Ui = Vi((ei = ji(new mi(Ri), ii + Ti(Ri) + 1, ui)).abs(), !1, ii + Ti(ei) + 1), Ri.isneg() && !Ri.isZero() ? "-" + Ui : Ui)
      }, zi.toInteger = zi.toint = function() {
        var ii = this,
          ui = ii.constructor;
        return ji(new ui(ii), Ti(ii) + 1, ui.rounding)
      }, zi.toNumber = function() {
        return +this
      }, zi.toPower = zi.pow = function(ii) {
        var ui, Ui, ei, Wi, mi, Ii, vi = this,
          Pi = vi.constructor,
          Di = +(ii = new Pi(ii));
        if (!ii.s) return new Pi(Ri);
        if (!(vi = new Pi(vi)).s) {
          if (ii.s < 1) throw Error(Gi + "Infinity");
          return vi
        }
        if (vi.eq(Ri)) return vi;
        if (ei = Pi.precision, ii.eq(Ri)) return ji(vi, ei);
        if (Ii = (ui = ii.e) >= (Ui = ii.d.length - 1), mi = vi.s, Ii) {
          if ((Ui = Di < 0 ? -Di : Di) <= Xi) {
            for (Wi = new Pi(Ri), ui = Math.ceil(ei / 7 + 4), li = !1; Ui % 2 && Hi((Wi = Wi.times(vi)).d, ui), 0 !== (Ui = Si(Ui / 2));) Hi((vi = vi.times(vi)).d, ui);
            return li = !0, ii.s < 0 ? new Pi(Ri).div(Wi) : ji(Wi, ei)
          }
        } else if (mi < 0) throw Error(Gi + "NaN");
        return mi = mi < 0 && 1 & ii.d[Math.max(ui, Ui)] ? -1 : 1, vi.s = 1, li = !1, Wi = ii.times(ri(vi, ei + 12)), li = !0, (Wi = ti(Wi)).s = mi, Wi
      }, zi.toPrecision = function(ii, ui) {
        var Ui, ei, Ri = this,
          mi = Ri.constructor;
        return void 0 === ii ? ei = Vi(Ri, (Ui = Ti(Ri)) <= mi.toExpNeg || Ui >= mi.toExpPos) : (di(ii, 1, Wi), void 0 === ui ? ui = mi.rounding : di(ui, 0, 8), ei = Vi(Ri = ji(new mi(Ri), ii, ui), ii <= (Ui = Ti(Ri)) || Ui <= mi.toExpNeg, ii)), ei
      }, zi.toSignificantDigits = zi.tosd = function(ii, ui) {
        var Ui = this.constructor;
        return void 0 === ii ? (ii = Ui.precision, ui = Ui.rounding) : (di(ii, 1, Wi), void 0 === ui ? ui = Ui.rounding : di(ui, 0, 8)), ji(new Ui(this), ii, ui)
      }, zi.toString = zi.valueOf = zi.val = zi.toJSON = function() {
        var ii = this,
          ui = Ti(ii),
          Ui = ii.constructor;
        return Vi(ii, ui <= Ui.toExpNeg || ui >= Ui.toExpPos)
      };
      var Oi = function() {
        function ii(ii, ui) {
          var Ui, ei = 0,
            Ri = ii.length;
          for (ii = ii.slice(); Ri--;) Ui = ii[Ri] * ui + ei, ii[Ri] = Ui % Zi | 0, ei = Ui / Zi | 0;
          return ei && ii.unshift(ei), ii
        }

        function ui(ii, ui, Ui, ei) {
          var Ri, Wi;
          if (Ui != ei) Wi = Ui > ei ? 1 : -1;
          else
            for (Ri = Wi = 0; Ri < Ui; Ri++)
              if (ii[Ri] != ui[Ri]) {
                Wi = ii[Ri] > ui[Ri] ? 1 : -1;
                break
              } return Wi
        }

        function Ui(ii, ui, Ui) {
          for (var ei = 0; Ui--;) ii[Ui] -= ei, ei = ii[Ui] < ui[Ui] ? 1 : 0, ii[Ui] = ei * Zi + ii[Ui] - ui[Ui];
          for (; !ii[0] && ii.length > 1;) ii.shift()
        }
        return function(ei, Ri, Wi, mi) {
          var li, Ii, vi, Si, Pi, Di, Xi, Qi, zi, Yi, di, si, Oi, ti, qi, gi, ri, ki, ni = ei.constructor,
            Vi = ei.s == Ri.s ? 1 : -1,
            Hi = ei.d,
            Ei = Ri.d;
          if (!ei.s) return new ni(ei);
          if (!Ri.s) throw Error(Gi + "Division by zero");
          for (Ii = ei.e - Ri.e, ri = Ei.length, qi = Hi.length, Qi = (Xi = new ni(Vi)).d = [], vi = 0; Ei[vi] == (Hi[vi] || 0);) ++vi;
          if (Ei[vi] > (Hi[vi] || 0) && --Ii, (si = null == Wi ? Wi = ni.precision : mi ? Wi + (Ti(ei) - Ti(Ri)) + 1 : Wi) < 0) return new ni(0);
          if (si = si / 7 + 2 | 0, vi = 0, 1 == ri)
            for (Si = 0, Ei = Ei[0], si++;
              (vi < qi || Si) && si--; vi++) Oi = Si * Zi + (Hi[vi] || 0), Qi[vi] = Oi / Ei | 0, Si = Oi % Ei | 0;
          else {
            for ((Si = Zi / (Ei[0] + 1) | 0) > 1 && (Ei = ii(Ei, Si), Hi = ii(Hi, Si), ri = Ei.length, qi = Hi.length), ti = ri, Yi = (zi = Hi.slice(0, ri)).length; Yi < ri;) zi[Yi++] = 0;
            (ki = Ei.slice()).unshift(0), gi = Ei[0], Ei[1] >= Zi / 2 && ++gi;
            do {
              Si = 0, (li = ui(Ei, zi, ri, Yi)) < 0 ? (di = zi[0], ri != Yi && (di = di * Zi + (zi[1] || 0)), (Si = di / gi | 0) > 1 ? (Si >= Zi && (Si = Zi - 1), 1 == (li = ui(Pi = ii(Ei, Si), zi, Di = Pi.length, Yi = zi.length)) && (Si--, Ui(Pi, ri < Di ? ki : Ei, Di))) : (0 == Si && (li = Si = 1), Pi = Ei.slice()), (Di = Pi.length) < Yi && Pi.unshift(0), Ui(zi, Pi, Yi), -1 == li && (li = ui(Ei, zi, ri, Yi = zi.length)) < 1 && (Si++, Ui(zi, ri < Yi ? ki : Ei, Yi)), Yi = zi.length) : 0 === li && (Si++, zi = [0]), Qi[vi++] = Si, li && zi[0] ? zi[Yi++] = Hi[ti] || 0 : (zi = [Hi[ti]], Yi = 1)
            } while ((ti++ < qi || void 0 !== zi[0]) && si--)
          }
          return Qi[0] || Qi.shift(), Xi.e = Ii, ji(Xi, mi ? Wi + Ti(Xi) + 1 : Wi)
        }
      }();

      function ti(ii, ui) {
        var Ui, ei, Wi, mi, Gi, Ii = 0,
          Si = 0,
          Di = ii.constructor,
          Zi = Di.precision;
        if (Ti(ii) > 16) throw Error(vi + Ti(ii));
        if (!ii.s) return new Di(Ri);
        for (null == ui ? (li = !1, Gi = Zi) : Gi = ui, mi = new Di(.03125); ii.abs().gte(.1);) ii = ii.times(mi), Si += 5;
        for (Gi += Math.log(Pi(2, Si)) / Math.LN10 * 2 + 5 | 0, Ui = ei = Wi = new Di(Ri), Di.precision = Gi;;) {
          if (ei = ji(ei.times(ii), Gi), Ui = Ui.times(++Ii), si((mi = Wi.plus(Oi(ei, Ui, Gi))).d).slice(0, Gi) === si(Wi.d).slice(0, Gi)) {
            for (; Si--;) Wi = ji(Wi.times(Wi), Gi);
            return Di.precision = Zi, null == ui ? (li = !0, ji(Wi, Zi)) : Wi
          }
          Wi = mi
        }
      }

      function Ti(ii) {
        for (var ui = 7 * ii.e, Ui = ii.d[0]; Ui >= 10; Ui /= 10) ui++;
        return ui
      }

      function qi(ii, ui, Ui) {
        if (ui > ii.LN10.sd()) throw li = !0, Ui && (ii.precision = Ui), Error(Gi + "LN10 precision limit exceeded");
        return ji(new ii(ii.LN10), ui)
      }

      function gi(ii) {
        for (var ui = ""; ii--;) ui += "0";
        return ui
      }

      function ri(ii, ui) {
        var Ui, ei, Wi, mi, Ii, vi, Si, Pi, Di, Zi = 1,
          Xi = ii,
          Qi = Xi.d,
          zi = Xi.constructor,
          Yi = zi.precision;
        if (Xi.s < 1) throw Error(Gi + (Xi.s ? "NaN" : "-Infinity"));
        if (Xi.eq(Ri)) return new zi(0);
        if (null == ui ? (li = !1, Pi = Yi) : Pi = ui, Xi.eq(10)) return null == ui && (li = !0), qi(zi, Pi);
        if (Pi += 10, zi.precision = Pi, ei = (Ui = si(Qi)).charAt(0), mi = Ti(Xi), !(Math.abs(mi) < 15e14)) return Si = qi(zi, Pi + 2, Yi).times(mi + ""), Xi = ri(new zi(ei + "." + Ui.slice(1)), Pi - 10).plus(Si), zi.precision = Yi, null == ui ? (li = !0, ji(Xi, Yi)) : Xi;
        for (; ei < 7 && 1 != ei || 1 == ei && Ui.charAt(1) > 3;) ei = (Ui = si((Xi = Xi.times(ii)).d)).charAt(0), Zi++;
        for (mi = Ti(Xi), ei > 1 ? (Xi = new zi("0." + Ui), mi++) : Xi = new zi(ei + "." + Ui.slice(1)), vi = Ii = Xi = Oi(Xi.minus(Ri), Xi.plus(Ri), Pi), Di = ji(Xi.times(Xi), Pi), Wi = 3;;) {
          if (Ii = ji(Ii.times(Di), Pi), si((Si = vi.plus(Oi(Ii, new zi(Wi), Pi))).d).slice(0, Pi) === si(vi.d).slice(0, Pi)) return vi = vi.times(2), 0 !== mi && (vi = vi.plus(qi(zi, Pi + 2, Yi).times(mi + ""))), vi = Oi(vi, new zi(Zi), Pi), zi.precision = Yi, null == ui ? (li = !0, ji(vi, Yi)) : vi;
          vi = Si, Wi += 2
        }
      }

      function ki(ii, ui) {
        var Ui, ei, Ri;
        for ((Ui = ui.indexOf(".")) > -1 && (ui = ui.replace(".", "")), (ei = ui.search(/e/i)) > 0 ? (Ui < 0 && (Ui = ei), Ui += +ui.slice(ei + 1), ui = ui.substring(0, ei)) : Ui < 0 && (Ui = ui.length), ei = 0; 48 === ui.charCodeAt(ei);) ++ei;
        for (Ri = ui.length; 48 === ui.charCodeAt(Ri - 1);) --Ri;
        if (ui = ui.slice(ei, Ri)) {
          if (Ri -= ei, Ui = Ui - ei - 1, ii.e = Si(Ui / 7), ii.d = [], ei = (Ui + 1) % 7, Ui < 0 && (ei += 7), ei < Ri) {
            for (ei && ii.d.push(+ui.slice(0, ei)), Ri -= 7; ei < Ri;) ii.d.push(+ui.slice(ei, ei += 7));
            ei = 7 - (ui = ui.slice(ei)).length
          } else ei -= Ri;
          for (; ei--;) ui += "0";
          if (ii.d.push(+ui), li && (ii.e > Qi || ii.e < -Qi)) throw Error(vi + Ui)
        } else ii.s = 0, ii.e = 0, ii.d = [0];
        return ii
      }

      function ji(ii, ui, Ui) {
        var ei, Ri, Wi, mi, Gi, Ii, Di, Xi, zi = ii.d;
        for (mi = 1, Wi = zi[0]; Wi >= 10; Wi /= 10) mi++;
        if ((ei = ui - mi) < 0) ei += 7, Ri = ui, Di = zi[Xi = 0];
        else {
          if ((Xi = Math.ceil((ei + 1) / 7)) >= (Wi = zi.length)) return ii;
          for (Di = Wi = zi[Xi], mi = 1; Wi >= 10; Wi /= 10) mi++;
          Ri = (ei %= 7) - 7 + mi
        }
        if (void 0 !== Ui && (Gi = Di / (Wi = Pi(10, mi - Ri - 1)) % 10 | 0, Ii = ui < 0 || void 0 !== zi[Xi + 1] || Di % Wi, Ii = Ui < 4 ? (Gi || Ii) && (0 == Ui || Ui == (ii.s < 0 ? 3 : 2)) : Gi > 5 || 5 == Gi && (4 == Ui || Ii || 6 == Ui && (ei > 0 ? Ri > 0 ? Di / Pi(10, mi - Ri) : 0 : zi[Xi - 1]) % 10 & 1 || Ui == (ii.s < 0 ? 8 : 7))), ui < 1 || !zi[0]) return Ii ? (Wi = Ti(ii), zi.length = 1, ui = ui - Wi - 1, zi[0] = Pi(10, (7 - ui % 7) % 7), ii.e = Si(-ui / 7) || 0) : (zi.length = 1, zi[0] = ii.e = ii.s = 0), ii;
        if (0 == ei ? (zi.length = Xi, Wi = 1, Xi--) : (zi.length = Xi + 1, Wi = Pi(10, 7 - ei), zi[Xi] = Ri > 0 ? (Di / Pi(10, mi - Ri) % Pi(10, Ri) | 0) * Wi : 0), Ii)
          for (;;) {
            if (0 == Xi) {
              (zi[0] += Wi) == Zi && (zi[0] = 1, ++ii.e);
              break
            }
            if (zi[Xi] += Wi, zi[Xi] != Zi) break;
            zi[Xi--] = 0, Wi = 1
          }
        for (ei = zi.length; 0 === zi[--ei];) zi.pop();
        if (li && (ii.e > Qi || ii.e < -Qi)) throw Error(vi + Ti(ii));
        return ii
      }

      function ni(ii, ui) {
        var Ui, ei, Ri, Wi, mi, Gi, Ii, vi, Si, Pi, Di = ii.constructor,
          Xi = Di.precision;
        if (!ii.s || !ui.s) return ui.s ? ui.s = -ui.s : ui = new Di(ii), li ? ji(ui, Xi) : ui;
        if (Ii = ii.d, Pi = ui.d, ei = ui.e, vi = ii.e, Ii = Ii.slice(), mi = vi - ei) {
          for ((Si = mi < 0) ? (Ui = Ii, mi = -mi, Gi = Pi.length) : (Ui = Pi, ei = vi, Gi = Ii.length), mi > (Ri = Math.max(Math.ceil(Xi / 7), Gi) + 2) && (mi = Ri, Ui.length = 1), Ui.reverse(), Ri = mi; Ri--;) Ui.push(0);
          Ui.reverse()
        } else {
          for ((Si = (Ri = Ii.length) < (Gi = Pi.length)) && (Gi = Ri), Ri = 0; Ri < Gi; Ri++)
            if (Ii[Ri] != Pi[Ri]) {
              Si = Ii[Ri] < Pi[Ri];
              break
            } mi = 0
        }
        for (Si && (Ui = Ii, Ii = Pi, Pi = Ui, ui.s = -ui.s), Gi = Ii.length, Ri = Pi.length - Gi; Ri > 0; --Ri) Ii[Gi++] = 0;
        for (Ri = Pi.length; Ri > mi;) {
          if (Ii[--Ri] < Pi[Ri]) {
            for (Wi = Ri; Wi && 0 === Ii[--Wi];) Ii[Wi] = Zi - 1;
            --Ii[Wi], Ii[Ri] += Zi
          }
          Ii[Ri] -= Pi[Ri]
        }
        for (; 0 === Ii[--Gi];) Ii.pop();
        for (; 0 === Ii[0]; Ii.shift()) --ei;
        return Ii[0] ? (ui.d = Ii, ui.e = ei, li ? ji(ui, Xi) : ui) : new Di(0)
      }

      function Vi(ii, ui, Ui) {
        var ei, Ri = Ti(ii),
          Wi = si(ii.d),
          mi = Wi.length;
        return ui ? (Ui && (ei = Ui - mi) > 0 ? Wi = Wi.charAt(0) + "." + Wi.slice(1) + gi(ei) : mi > 1 && (Wi = Wi.charAt(0) + "." + Wi.slice(1)), Wi = Wi + (Ri < 0 ? "e" : "e+") + Ri) : Ri < 0 ? (Wi = "0." + gi(-Ri - 1) + Wi, Ui && (ei = Ui - mi) > 0 && (Wi += gi(ei))) : Ri >= mi ? (Wi += gi(Ri + 1 - mi), Ui && (ei = Ui - Ri - 1) > 0 && (Wi = Wi + "." + gi(ei))) : ((ei = Ri + 1) < mi && (Wi = Wi.slice(0, ei) + "." + Wi.slice(ei)), Ui && (ei = Ui - mi) > 0 && (Ri + 1 === mi && (Wi += "."), Wi += gi(ei))), ii.s < 0 ? "-" + Wi : Wi
      }

      function Hi(ii, ui) {
        if (ii.length > ui) return ii.length = ui, !0
      }

      function Ei(ii) {
        if (!ii || "object" !== typeof ii) throw Error(Gi + "Object expected");
        var ui, Ui, ei, Ri = ["precision", 1, Wi, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (ui = 0; ui < Ri.length; ui += 3)
          if (void 0 !== (ei = ii[Ui = Ri[ui]])) {
            if (!(Si(ei) === ei && ei >= Ri[ui + 1] && ei <= Ri[ui + 2])) throw Error(Ii + Ui + ": " + ei);
            this[Ui] = ei
          } if (void 0 !== (ei = ii[Ui = "LN10"])) {
          if (ei != Math.LN10) throw Error(Ii + Ui + ": " + ei);
          this[Ui] = new this(ei)
        }
        return this
      }
      mi = function ii(ui) {
        var Ui, ei, Ri;

        function Wi(ii) {
          var ui = this;
          if (!(ui instanceof Wi)) return new Wi(ii);
          if (ui.constructor = Wi, ii instanceof Wi) return ui.s = ii.s, ui.e = ii.e, void(ui.d = (ii = ii.d) ? ii.slice() : ii);
          if ("number" === typeof ii) {
            if (0 * ii !== 0) throw Error(Ii + ii);
            if (ii > 0) ui.s = 1;
            else {
              if (!(ii < 0)) return ui.s = 0, ui.e = 0, void(ui.d = [0]);
              ii = -ii, ui.s = -1
            }
            return ii === ~~ii && ii < 1e7 ? (ui.e = 0, void(ui.d = [ii])) : ki(ui, ii.toString())
          }
          if ("string" !== typeof ii) throw Error(Ii + ii);
          if (45 === ii.charCodeAt(0) ? (ii = ii.slice(1), ui.s = -1) : ui.s = 1, !Di.test(ii)) throw Error(Ii + ii);
          ki(ui, ii)
        }
        if (Wi.prototype = zi, Wi.ROUND_UP = 0, Wi.ROUND_DOWN = 1, Wi.ROUND_CEIL = 2, Wi.ROUND_FLOOR = 3, Wi.ROUND_HALF_UP = 4, Wi.ROUND_HALF_DOWN = 5, Wi.ROUND_HALF_EVEN = 6, Wi.ROUND_HALF_CEIL = 7, Wi.ROUND_HALF_FLOOR = 8, Wi.clone = ii, Wi.config = Wi.set = Ei, void 0 === ui && (ui = {}), ui)
          for (Ri = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Ui = 0; Ui < Ri.length;) ui.hasOwnProperty(ei = Ri[Ui++]) || (ui[ei] = this[ei]);
        return Wi.config(ui), Wi
      }(mi), mi.default = mi.Decimal = mi, Ri = new mi(1), void 0 === (ei = function() {
        return mi
      }.call(ui, Ui, ui, ii)) || (ii.exports = ei)
    }()
  },
  9123: (ii, ui, Ui) => {
    var ei = Ui(8584)(Ui(8443), "DataView");
    ii.exports = ei
  },
  8574: (ii, ui, Ui) => {
    var ei = Ui(8576),
      Ri = Ui(8615),
      Wi = Ui(8617),
      mi = Ui(8622),
      li = Ui(8631);

    function Gi(ii) {
      var ui = -1,
        Ui = null == ii ? 0 : ii.length;
      for (this.clear(); ++ui < Ui;) {
        var ei = ii[ui];
        this.set(ei[0], ei[1])
      }
    }
    Gi.prototype.clear = ei, Gi.prototype.delete = Ri, Gi.prototype.get = Wi, Gi.prototype.has = mi, Gi.prototype.set = li, ii.exports = Gi
  },
  8639: (ii, ui, Ui) => {
    var ei = Ui(8647),
      Ri = Ui(8654),
      Wi = Ui(8678),
      mi = Ui(8683),
      li = Ui(8689);

    function Gi(ii) {
      var ui = -1,
        Ui = null == ii ? 0 : ii.length;
      for (this.clear(); ++ui < Ui;) {
        var ei = ii[ui];
        this.set(ei[0], ei[1])
      }
    }
    Gi.prototype.clear = ei, Gi.prototype.delete = Ri, Gi.prototype.get = Wi, Gi.prototype.has = mi, Gi.prototype.set = li, ii.exports = Gi
  },
  8693: (ii, ui, Ui) => {
    var ei = Ui(8584)(Ui(8443), "Map");
    ii.exports = ei
  },
  8562: (ii, ui, Ui) => {
    var ei = Ui(8566),
      Ri = Ui(8702),
      Wi = Ui(8723),
      mi = Ui(8726),
      li = Ui(8732);

    function Gi(ii) {
      var ui = -1,
        Ui = null == ii ? 0 : ii.length;
      for (this.clear(); ++ui < Ui;) {
        var ei = ii[ui];
        this.set(ei[0], ei[1])
      }
    }
    Gi.prototype.clear = ei, Gi.prototype.delete = Ri, Gi.prototype.get = Wi, Gi.prototype.has = mi, Gi.prototype.set = li, ii.exports = Gi
  },
  9130: (ii, ui, Ui) => {
    var ei = Ui(8584)(Ui(8443), "Promise");
    ii.exports = ei
  },
  9132: (ii, ui, Ui) => {
    var ei = Ui(8584)(Ui(8443), "Set");
    ii.exports = ei
  },
  8956: (ii, ui, Ui) => {
    var ei = Ui(8562),
      Ri = Ui(8963),
      Wi = Ui(8970);

    function mi(ii) {
      var ui = -1,
        Ui = null == ii ? 0 : ii.length;
      for (this.__data__ = new ei; ++ui < Ui;) this.add(ii[ui])
    }
    mi.prototype.add = mi.prototype.push = Ri, mi.prototype.has = Wi, ii.exports = mi
  },
  8899: (ii, ui, Ui) => {
    var ei = Ui(8639),
      Ri = Ui(8906),
      Wi = Ui(8912),
      mi = Ui(8915),
      li = Ui(8924),
      Gi = Ui(8931);

    function Ii(ii) {
      var ui = this.__data__ = new ei(ii);
      this.size = ui.size
    }
    Ii.prototype.clear = Ri, Ii.prototype.delete = Wi, Ii.prototype.get = mi, Ii.prototype.has = li, Ii.prototype.set = Gi, ii.exports = Ii
  },
  8481: (ii, ui, Ui) => {
    var ei = Ui(8443).Symbol;
    ii.exports = ei
  },
  8999: (ii, ui, Ui) => {
    var ei = Ui(8443).Uint8Array;
    ii.exports = ei
  },
  9134: (ii, ui, Ui) => {
    var ei = Ui(8584)(Ui(8443), "WeakMap");
    ii.exports = ei
  },
  9261: ii => {
    ii.exports = function(ii, ui, Ui) {
      switch (Ui.length) {
        case 0:
          return ii.call(ui);
        case 1:
          return ii.call(ui, Ui[0]);
        case 2:
          return ii.call(ui, Ui[0], Ui[1]);
        case 3:
          return ii.call(ui, Ui[0], Ui[1], Ui[2])
      }
      return ii.apply(ui, Ui)
    }
  },
  9597: ii => {
    ii.exports = function(ii, ui) {
      for (var Ui = -1, ei = null == ii ? 0 : ii.length; ++Ui < ei;)
        if (!ui(ii[Ui], Ui, ii)) return !1;
      return !0
    }
  },
  9030: ii => {
    ii.exports = function(ii, ui) {
      for (var Ui = -1, ei = null == ii ? 0 : ii.length, Ri = 0, Wi = []; ++Ui < ei;) {
        var mi = ii[Ui];
        ui(mi, Ui, ii) && (Wi[Ri++] = mi)
      }
      return Wi
    }
  },
  9329: (ii, ui, Ui) => {
    var ei = Ui(9333);
    ii.exports = function(ii, ui) {
      return !!(null == ii ? 0 : ii.length) && ei(ii, ui, 0) > -1
    }
  },
  9350: ii => {
    ii.exports = function(ii, ui, Ui) {
      for (var ei = -1, Ri = null == ii ? 0 : ii.length; ++ei < Ri;)
        if (Ui(ui, ii[ei])) return !0;
      return !1
    }
  },
  9041: (ii, ui, Ui) => {
    var ei = Ui(9045),
      Ri = Ui(8876),
      Wi = Ui(8513),
      mi = Ui(9053),
      li = Ui(8848),
      Gi = Ui(9065),
      Ii = Object.prototype.hasOwnProperty;
    ii.exports = function(ii, ui) {
      var Ui = Wi(ii),
        vi = !Ui && Ri(ii),
        Si = !Ui && !vi && mi(ii),
        Pi = !Ui && !vi && !Si && Gi(ii),
        Di = Ui || vi || Si || Pi,
        Zi = Di ? ei(ii.length, String) : [],
        Xi = Zi.length;
      for (var Qi in ii) !ui && !Ii.call(ii, Qi) || Di && ("length" == Qi || Si && ("offset" == Qi || "parent" == Qi) || Pi && ("buffer" == Qi || "byteLength" == Qi || "byteOffset" == Qi) || li(Qi, Xi)) || Zi.push(Qi);
      return Zi
    }
  },
  8749: ii => {
    ii.exports = function(ii, ui) {
      for (var Ui = -1, ei = null == ii ? 0 : ii.length, Ri = Array(ei); ++Ui < ei;) Ri[Ui] = ui(ii[Ui], Ui, ii);
      return Ri
    }
  },
  8865: ii => {
    ii.exports = function(ii, ui) {
      for (var Ui = -1, ei = ui.length, Ri = ii.length; ++Ui < ei;) ii[Ri + Ui] = ui[Ui];
      return ii
    }
  },
  8976: ii => {
    ii.exports = function(ii, ui) {
      for (var Ui = -1, ei = null == ii ? 0 : ii.length; ++Ui < ei;)
        if (ui(ii[Ui], Ui, ii)) return !0;
      return !1
    }
  },
  9412: ii => {
    ii.exports = function(ii) {
      return ii.split("")
    }
  },
  8662: (ii, ui, Ui) => {
    var ei = Ui(8671);
    ii.exports = function(ii, ui) {
      for (var Ui = ii.length; Ui--;)
        if (ei(ii[Ui][0], ui)) return Ui;
      return -1
    }
  },
  9586: (ii, ui, Ui) => {
    var ei = Ui(9277);
    ii.exports = function(ii, ui, Ui) {
      "__proto__" == ui && ei ? ei(ii, ui, {
        configurable: !0,
        enumerable: !0,
        value: Ui,
        writable: !0
      }) : ii[ui] = Ui
    }
  },
  9210: (ii, ui, Ui) => {
    var ei = Ui(9216),
      Ri = Ui(9236)(ei);
    ii.exports = Ri
  },
  9601: (ii, ui, Ui) => {
    var ei = Ui(9210);
    ii.exports = function(ii, ui) {
      var Ui = !0;
      return ei(ii, (function(ii, ei, Ri) {
        return Ui = !!ui(ii, ei, Ri)
      })), Ui
    }
  },
  9501: (ii, ui, Ui) => {
    var ei = Ui(8466);
    ii.exports = function(ii, ui, Ui) {
      for (var Ri = -1, Wi = ii.length; ++Ri < Wi;) {
        var mi = ii[Ri],
          li = ui(mi);
        if (null != li && (void 0 === Gi ? li === li && !ei(li) : Ui(li, Gi))) var Gi = li,
          Ii = mi
      }
      return Ii
    }
  },
  9335: ii => {
    ii.exports = function(ii, ui, Ui, ei) {
      for (var Ri = ii.length, Wi = Ui + (ei ? 1 : -1); ei ? Wi-- : ++Wi < Ri;)
        if (ui(ii[Wi], Wi, ii)) return Wi;
      return -1
    }
  },
  8862: (ii, ui, Ui) => {
    var ei = Ui(8865),
      Ri = Ui(8874);
    ii.exports = function ii(ui, Ui, Wi, mi, li) {
      var Gi = -1,
        Ii = ui.length;
      for (Wi || (Wi = Ri), li || (li = []); ++Gi < Ii;) {
        var vi = ui[Gi];
        Ui > 0 && Wi(vi) ? Ui > 1 ? ii(vi, Ui - 1, Wi, mi, li) : ei(li, vi) : mi || (li[li.length] = vi)
      }
      return li
    }
  },
  9219: (ii, ui, Ui) => {
    var ei = Ui(9227)();
    ii.exports = ei
  },
  9216: (ii, ui, Ui) => {
    var ei = Ui(9219),
      Ri = Ui(9036);
    ii.exports = function(ii, ui) {
      return ii && ei(ii, ui, Ri)
    }
  },
  8536: (ii, ui, Ui) => {
    var ei = Ui(8541),
      Ri = Ui(8756);
    ii.exports = function(ii, ui) {
      for (var Ui = 0, Wi = (ui = ei(ui, ii)).length; null != ii && Ui < Wi;) ii = ii[Ri(ui[Ui++])];
      return Ui && Ui == Wi ? ii : void 0
    }
  },
  9019: (ii, ui, Ui) => {
    var ei = Ui(8865),
      Ri = Ui(8513);
    ii.exports = function(ii, ui, Ui) {
      var Wi = ui(ii);
      return Ri(ii) ? Wi : ei(Wi, Ui(ii))
    }
  },
  8474: (ii, ui, Ui) => {
    var ei = Ui(8481),
      Ri = Ui(8483),
      Wi = Ui(8490),
      mi = ei ? ei.toStringTag : void 0;
    ii.exports = function(ii) {
      return null == ii ? void 0 === ii ? "[object Undefined]" : "[object Null]" : mi && mi in Object(ii) ? Ri(ii) : Wi(ii)
    }
  },
  9508: ii => {
    ii.exports = function(ii, ui) {
      return ii > ui
    }
  },
  9164: ii => {
    ii.exports = function(ii, ui) {
      return null != ii && ui in Object(ii)
    }
  },
  9333: (ii, ui, Ui) => {
    var ei = Ui(9335),
      Ri = Ui(9340),
      Wi = Ui(9343);
    ii.exports = function(ii, ui, Ui) {
      return ui === ui ? Wi(ii, ui, Ui) : ei(ii, Ri, Ui)
    }
  },
  8879: (ii, ui, Ui) => {
    var ei = Ui(8474),
      Ri = Ui(8498);
    ii.exports = function(ii) {
      return Ri(ii) && "[object Arguments]" == ei(ii)
    }
  },
  8939: (ii, ui, Ui) => {
    var ei = Ui(8943),
      Ri = Ui(8498);
    ii.exports = function ii(ui, Ui, Wi, mi, li) {
      return ui === Ui || (null == ui || null == Ui || !Ri(ui) && !Ri(Ui) ? ui !== ui && Ui !== Ui : ei(ui, Ui, Wi, mi, ii, li))
    }
  },
  8943: (ii, ui, Ui) => {
    var ei = Ui(8899),
      Ri = Ui(8951),
      Wi = Ui(8993),
      mi = Ui(9010),
      li = Ui(9117),
      Gi = Ui(8513),
      Ii = Ui(9053),
      vi = Ui(9065),
      Si = "[object Arguments]",
      Pi = "[object Array]",
      Di = "[object Object]",
      Zi = Object.prototype.hasOwnProperty;
    ii.exports = function(ii, ui, Ui, Xi, Qi, zi) {
      var Yi = Gi(ii),
        di = Gi(ui),
        si = Yi ? Pi : li(ii),
        Oi = di ? Pi : li(ui),
        ti = (si = si == Si ? Di : si) == Di,
        Ti = (Oi = Oi == Si ? Di : Oi) == Di,
        qi = si == Oi;
      if (qi && Ii(ii)) {
        if (!Ii(ui)) return !1;
        Yi = !0, ti = !1
      }
      if (qi && !ti) return zi || (zi = new ei), Yi || vi(ii) ? Ri(ii, ui, Ui, Xi, Qi, zi) : Wi(ii, ui, si, Ui, Xi, Qi, zi);
      if (!(1 & Ui)) {
        var gi = ti && Zi.call(ii, "__wrapped__"),
          ri = Ti && Zi.call(ui, "__wrapped__");
        if (gi || ri) {
          var ki = gi ? ii.value() : ii,
            ji = ri ? ui.value() : ui;
          return zi || (zi = new ei), Qi(ki, ji, Ui, Xi, zi)
        }
      }
      return !!qi && (zi || (zi = new ei), mi(ii, ui, Ui, Xi, Qi, zi))
    }
  },
  8893: (ii, ui, Ui) => {
    var ei = Ui(8899),
      Ri = Ui(8939);
    ii.exports = function(ii, ui, Ui, Wi) {
      var mi = Ui.length,
        li = mi,
        Gi = !Wi;
      if (null == ii) return !li;
      for (ii = Object(ii); mi--;) {
        var Ii = Ui[mi];
        if (Gi && Ii[2] ? Ii[1] !== ii[Ii[0]] : !(Ii[0] in ii)) return !1
      }
      for (; ++mi < li;) {
        var vi = (Ii = Ui[mi])[0],
          Si = ii[vi],
          Pi = Ii[1];
        if (Gi && Ii[2]) {
          if (void 0 === Si && !(vi in ii)) return !1
        } else {
          var Di = new ei;
          if (Wi) var Zi = Wi(Si, Pi, vi, ii, ui, Di);
          if (!(void 0 === Zi ? Ri(Pi, Si, 3, Wi, Di) : Zi)) return !1
        }
      }
      return !0
    }
  },
  9340: ii => {
    ii.exports = function(ii) {
      return ii !== ii
    }
  },
  8588: (ii, ui, Ui) => {
    var ei = Ui(8590),
      Ri = Ui(8594),
      Wi = Ui(8432),
      mi = Ui(8607),
      li = /^\[object .+?Constructor\]$/,
      Gi = Function.prototype,
      Ii = Object.prototype,
      vi = Gi.toString,
      Si = Ii.hasOwnProperty,
      Pi = RegExp("^" + vi.call(Si).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    ii.exports = function(ii) {
      return !(!Wi(ii) || Ri(ii)) && (ei(ii) ? Pi : li).test(mi(ii))
    }
  },
  9074: (ii, ui, Ui) => {
    var ei = Ui(8474),
      Ri = Ui(8839),
      Wi = Ui(8498),
      mi = {};
    mi["[object Float32Array]"] = mi["[object Float64Array]"] = mi["[object Int8Array]"] = mi["[object Int16Array]"] = mi["[object Int32Array]"] = mi["[object Uint8Array]"] = mi["[object Uint8ClampedArray]"] = mi["[object Uint16Array]"] = mi["[object Uint32Array]"] = !0, mi["[object Arguments]"] = mi["[object Array]"] = mi["[object ArrayBuffer]"] = mi["[object Boolean]"] = mi["[object DataView]"] = mi["[object Date]"] = mi["[object Error]"] = mi["[object Function]"] = mi["[object Map]"] = mi["[object Number]"] = mi["[object Object]"] = mi["[object RegExp]"] = mi["[object Set]"] = mi["[object String]"] = mi["[object WeakMap]"] = !1, ii.exports = function(ii) {
      return Wi(ii) && Ri(ii.length) && !!mi[ei(ii)]
    }
  },
  8887: (ii, ui, Ui) => {
    var ei = Ui(8890),
      Ri = Ui(9158),
      Wi = Ui(9176),
      mi = Ui(8513),
      li = Ui(9184);
    ii.exports = function(ii) {
      return "function" == typeof ii ? ii : null == ii ? Wi : "object" == typeof ii ? mi(ii) ? Ri(ii[0], ii[1]) : ei(ii) : li(ii)
    }
  },
  9093: (ii, ui, Ui) => {
    var ei = Ui(9098),
      Ri = Ui(9103),
      Wi = Object.prototype.hasOwnProperty;
    ii.exports = function(ii) {
      if (!ei(ii)) return Ri(ii);
      var ui = [];
      for (var Ui in Object(ii)) Wi.call(ii, Ui) && "constructor" != Ui && ui.push(Ui);
      return ui
    }
  },
  9521: ii => {
    ii.exports = function(ii, ui) {
      return ii < ui
    }
  },
  9201: (ii, ui, Ui) => {
    var ei = Ui(9210),
      Ri = Ui(8833);
    ii.exports = function(ii, ui) {
      var Ui = -1,
        Wi = Ri(ii) ? Array(ii.length) : [];
      return ei(ii, (function(ii, ei, Ri) {
        Wi[++Ui] = ui(ii, ei, Ri)
      })), Wi
    }
  },
  8890: (ii, ui, Ui) => {
    var ei = Ui(8893),
      Ri = Ui(9137),
      Wi = Ui(9150);
    ii.exports = function(ii) {
      var ui = Ri(ii);
      return 1 == ui.length && ui[0][2] ? Wi(ui[0][0], ui[0][1]) : function(Ui) {
        return Ui === ii || ei(Ui, ii, ui)
      }
    }
  },
  9158: (ii, ui, Ui) => {
    var ei = Ui(8939),
      Ri = Ui(8528),
      Wi = Ui(9161),
      mi = Ui(8545),
      li = Ui(9144),
      Gi = Ui(9150),
      Ii = Ui(8756);
    ii.exports = function(ii, ui) {
      return mi(ii) && li(ui) ? Gi(Ii(ii), ui) : function(Ui) {
        var mi = Ri(Ui, ii);
        return void 0 === mi && mi === ui ? Wi(Ui, ii) : ei(ui, mi, 3)
      }
    }
  },
  8885: (ii, ui, Ui) => {
    var ei = Ui(8749),
      Ri = Ui(8536),
      Wi = Ui(8887),
      mi = Ui(9201),
      li = Ui(9242),
      Gi = Ui(9081),
      Ii = Ui(9247),
      vi = Ui(9176),
      Si = Ui(8513);
    ii.exports = function(ii, ui, Ui) {
      ui = ui.length ? ei(ui, (function(ii) {
        return Si(ii) ? function(ui) {
          return Ri(ui, 1 === ii.length ? ii[0] : ii)
        } : ii
      })) : [vi];
      var Pi = -1;
      ui = ei(ui, Gi(Wi));
      var Di = mi(ii, (function(ii, Ui, Ri) {
        return {
          criteria: ei(ui, (function(ui) {
            return ui(ii)
          })),
          index: ++Pi,
          value: ii
        }
      }));
      return li(Di, (function(ii, ui) {
        return Ii(ii, ui, Ui)
      }))
    }
  },
  9193: ii => {
    ii.exports = function(ii) {
      return function(ui) {
        return null == ui ? void 0 : ui[ii]
      }
    }
  },
  9199: (ii, ui, Ui) => {
    var ei = Ui(8536);
    ii.exports = function(ii) {
      return function(ui) {
        return ei(ui, ii)
      }
    }
  },
  8820: ii => {
    var ui = Math.ceil,
      Ui = Math.max;
    ii.exports = function(ii, ei, Ri, Wi) {
      for (var mi = -1, li = Ui(ui((ei - ii) / (Ri || 1)), 0), Gi = Array(li); li--;) Gi[Wi ? li : ++mi] = ii, ii += Ri;
      return Gi
    }
  },
  9255: (ii, ui, Ui) => {
    var ei = Ui(9176),
      Ri = Ui(9258),
      Wi = Ui(9268);
    ii.exports = function(ii, ui) {
      return Wi(Ri(ii, ui, ei), ii + "")
    }
  },
  9273: (ii, ui, Ui) => {
    var ei = Ui(9275),
      Ri = Ui(9277),
      Wi = Ui(9176),
      mi = Ri ? function(ii, ui) {
        return Ri(ii, "toString", {
          configurable: !0,
          enumerable: !1,
          value: ei(ui),
          writable: !0
        })
      } : Wi;
    ii.exports = mi
  },
  9395: ii => {
    ii.exports = function(ii, ui, Ui) {
      var ei = -1,
        Ri = ii.length;
      ui < 0 && (ui = -ui > Ri ? 0 : Ri + ui), (Ui = Ui > Ri ? Ri : Ui) < 0 && (Ui += Ri), Ri = ui > Ui ? 0 : Ui - ui >>> 0, ui >>>= 0;
      for (var Wi = Array(Ri); ++ei < Ri;) Wi[ei] = ii[ei + ui];
      return Wi
    }
  },
  9666: (ii, ui, Ui) => {
    var ei = Ui(9210);
    ii.exports = function(ii, ui) {
      var Ui;
      return ei(ii, (function(ii, ei, Ri) {
        return !(Ui = ui(ii, ei, Ri))
      })), !!Ui
    }
  },
  9242: ii => {
    ii.exports = function(ii, ui) {
      var Ui = ii.length;
      for (ii.sort(ui); Ui--;) ii[Ui] = ii[Ui].value;
      return ii
    }
  },
  9045: ii => {
    ii.exports = function(ii, ui) {
      for (var Ui = -1, ei = Array(ii); ++Ui < ii;) ei[Ui] = ui(Ui);
      return ei
    }
  },
  8743: (ii, ui, Ui) => {
    var ei = Ui(8481),
      Ri = Ui(8749),
      Wi = Ui(8513),
      mi = Ui(8466),
      li = ei ? ei.prototype : void 0,
      Gi = li ? li.toString : void 0;
    ii.exports = function ii(ui) {
      if ("string" == typeof ui) return ui;
      if (Wi(ui)) return Ri(ui, ii) + "";
      if (mi(ui)) return Gi ? Gi.call(ui) : "";
      var Ui = ui + "";
      return "0" == Ui && 1 / ui == -1 / 0 ? "-0" : Ui
    }
  },
  8456: (ii, ui, Ui) => {
    var ei = Ui(8461),
      Ri = /^\s+/;
    ii.exports = function(ii) {
      return ii ? ii.slice(0, ei(ii) + 1).replace(Ri, "") : ii
    }
  },
  9081: ii => {
    ii.exports = function(ii) {
      return function(ui) {
        return ii(ui)
      }
    }
  },
  9322: (ii, ui, Ui) => {
    var ei = Ui(8956),
      Ri = Ui(9329),
      Wi = Ui(9350),
      mi = Ui(8985),
      li = Ui(9357),
      Gi = Ui(9005);
    ii.exports = function(ii, ui, Ui) {
      var Ii = -1,
        vi = Ri,
        Si = ii.length,
        Pi = !0,
        Di = [],
        Zi = Di;
      if (Ui) Pi = !1, vi = Wi;
      else if (Si >= 200) {
        var Xi = ui ? null : li(ii);
        if (Xi) return Gi(Xi);
        Pi = !1, vi = mi, Zi = new ei
      } else Zi = ui ? [] : Di;
      ii: for (; ++Ii < Si;) {
        var Qi = ii[Ii],
          zi = ui ? ui(Qi) : Qi;
        if (Qi = Ui || 0 !== Qi ? Qi : 0, Pi && zi === zi) {
          for (var Yi = Zi.length; Yi--;)
            if (Zi[Yi] === zi) continue ii;
          ui && Zi.push(zi), Di.push(Qi)
        } else vi(Zi, zi, Ui) || (Zi !== Di && Zi.push(zi), Di.push(Qi))
      }
      return Di
    }
  },
  8985: ii => {
    ii.exports = function(ii, ui) {
      return ii.has(ui)
    }
  },
  8541: (ii, ui, Ui) => {
    var ei = Ui(8513),
      Ri = Ui(8545),
      Wi = Ui(8547),
      mi = Ui(8734);
    ii.exports = function(ii, ui) {
      return ei(ii) ? ii : Ri(ii, ui) ? [ii] : Wi(mi(ii))
    }
  },
  9392: (ii, ui, Ui) => {
    var ei = Ui(9395);
    ii.exports = function(ii, ui, Ui) {
      var Ri = ii.length;
      return Ui = void 0 === Ui ? Ri : Ui, !ui && Ui >= Ri ? ii : ei(ii, ui, Ui)
    }
  },
  9251: (ii, ui, Ui) => {
    var ei = Ui(8466);
    ii.exports = function(ii, ui) {
      if (ii !== ui) {
        var Ui = void 0 !== ii,
          Ri = null === ii,
          Wi = ii === ii,
          mi = ei(ii),
          li = void 0 !== ui,
          Gi = null === ui,
          Ii = ui === ui,
          vi = ei(ui);
        if (!Gi && !vi && !mi && ii > ui || mi && li && Ii && !Gi && !vi || Ri && li && Ii || !Ui && Ii || !Wi) return 1;
        if (!Ri && !mi && !vi && ii < ui || vi && Ui && Wi && !Ri && !mi || Gi && Ui && Wi || !li && Wi || !Ii) return -1
      }
      return 0
    }
  },
  9247: (ii, ui, Ui) => {
    var ei = Ui(9251);
    ii.exports = function(ii, ui, Ui) {
      for (var Ri = -1, Wi = ii.criteria, mi = ui.criteria, li = Wi.length, Gi = Ui.length; ++Ri < li;) {
        var Ii = ei(Wi[Ri], mi[Ri]);
        if (Ii) return Ri >= Gi ? Ii : Ii * ("desc" == Ui[Ri] ? -1 : 1)
      }
      return ii.index - ui.index
    }
  },
  8601: (ii, ui, Ui) => {
    var ei = Ui(8443)["__core-js_shared__"];
    ii.exports = ei
  },
  9236: (ii, ui, Ui) => {
    var ei = Ui(8833);
    ii.exports = function(ii, ui) {
      return function(Ui, Ri) {
        if (null == Ui) return Ui;
        if (!ei(Ui)) return ii(Ui, Ri);
        for (var Wi = Ui.length, mi = ui ? Wi : -1, li = Object(Ui);
          (ui ? mi-- : ++mi < Wi) && !1 !== Ri(li[mi], mi, li););
        return Ui
      }
    }
  },
  9227: ii => {
    ii.exports = function(ii) {
      return function(ui, Ui, ei) {
        for (var Ri = -1, Wi = Object(ui), mi = ei(ui), li = mi.length; li--;) {
          var Gi = mi[ii ? li : ++Ri];
          if (!1 === Ui(Wi[Gi], Gi, Wi)) break
        }
        return ui
      }
    }
  },
  9384: (ii, ui, Ui) => {
    var ei = Ui(9392),
      Ri = Ui(9402),
      Wi = Ui(9409),
      mi = Ui(8734);
    ii.exports = function(ii) {
      return function(ui) {
        ui = mi(ui);
        var Ui = Ri(ui) ? Wi(ui) : void 0,
          li = Ui ? Ui[0] : ui.charAt(0),
          Gi = Ui ? ei(Ui, 1).join("") : ui.slice(1);
        return li[ii]() + Gi
      }
    }
  },
  9683: (ii, ui, Ui) => {
    var ei = Ui(8887),
      Ri = Ui(8833),
      Wi = Ui(9036);
    ii.exports = function(ii) {
      return function(ui, Ui, mi) {
        var li = Object(ui);
        if (!Ri(ui)) {
          var Gi = ei(Ui, 3);
          ui = Wi(ui), Ui = function(ii) {
            return Gi(li[ii], ii, li)
          }
        }
        var Ii = ii(ui, Ui, mi);
        return Ii > -1 ? li[Gi ? ui[Ii] : Ii] : void 0
      }
    }
  },
  8815: (ii, ui, Ui) => {
    var ei = Ui(8820),
      Ri = Ui(8826),
      Wi = Ui(8853);
    ii.exports = function(ii) {
      return function(ui, Ui, mi) {
        return mi && "number" != typeof mi && Ri(ui, Ui, mi) && (Ui = mi = void 0), ui = Wi(ui), void 0 === Ui ? (Ui = ui, ui = 0) : Ui = Wi(Ui), mi = void 0 === mi ? ui < Ui ? 1 : -1 : Wi(mi), ei(ui, Ui, mi, ii)
      }
    }
  },
  9357: (ii, ui, Ui) => {
    var ei = Ui(9132),
      Ri = Ui(9362),
      Wi = Ui(9005),
      mi = ei && 1 / Wi(new ei([, -0]))[1] == 1 / 0 ? function(ii) {
        return new ei(ii)
      } : Ri;
    ii.exports = mi
  },
  9277: (ii, ui, Ui) => {
    var ei = Ui(8584),
      Ri = function() {
        try {
          var ii = ei(Object, "defineProperty");
          return ii({}, "", {}), ii
        } catch (ui) {}
      }();
    ii.exports = Ri
  },
  8951: (ii, ui, Ui) => {
    var ei = Ui(8956),
      Ri = Ui(8976),
      Wi = Ui(8985);
    ii.exports = function(ii, ui, Ui, mi, li, Gi) {
      var Ii = 1 & Ui,
        vi = ii.length,
        Si = ui.length;
      if (vi != Si && !(Ii && Si > vi)) return !1;
      var Pi = Gi.get(ii),
        Di = Gi.get(ui);
      if (Pi && Di) return Pi == ui && Di == ii;
      var Zi = -1,
        Xi = !0,
        Qi = 2 & Ui ? new ei : void 0;
      for (Gi.set(ii, ui), Gi.set(ui, ii); ++Zi < vi;) {
        var zi = ii[Zi],
          Yi = ui[Zi];
        if (mi) var di = Ii ? mi(Yi, zi, Zi, ui, ii, Gi) : mi(zi, Yi, Zi, ii, ui, Gi);
        if (void 0 !== di) {
          if (di) continue;
          Xi = !1;
          break
        }
        if (Qi) {
          if (!Ri(ui, (function(ii, ui) {
              if (!Wi(Qi, ui) && (zi === ii || li(zi, ii, Ui, mi, Gi))) return Qi.push(ui)
            }))) {
            Xi = !1;
            break
          }
        } else if (zi !== Yi && !li(zi, Yi, Ui, mi, Gi)) {
          Xi = !1;
          break
        }
      }
      return Gi.delete(ii), Gi.delete(ui), Xi
    }
  },
  8993: (ii, ui, Ui) => {
    var ei = Ui(8481),
      Ri = Ui(8999),
      Wi = Ui(8671),
      mi = Ui(8951),
      li = Ui(9001),
      Gi = Ui(9005),
      Ii = ei ? ei.prototype : void 0,
      vi = Ii ? Ii.valueOf : void 0;
    ii.exports = function(ii, ui, Ui, ei, Ii, Si, Pi) {
      switch (Ui) {
        case "[object DataView]":
          if (ii.byteLength != ui.byteLength || ii.byteOffset != ui.byteOffset) return !1;
          ii = ii.buffer, ui = ui.buffer;
        case "[object ArrayBuffer]":
          return !(ii.byteLength != ui.byteLength || !Si(new Ri(ii), new Ri(ui)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return Wi(+ii, +ui);
        case "[object Error]":
          return ii.name == ui.name && ii.message == ui.message;
        case "[object RegExp]":
        case "[object String]":
          return ii == ui + "";
        case "[object Map]":
          var Di = li;
        case "[object Set]":
          var Zi = 1 & ei;
          if (Di || (Di = Gi), ii.size != ui.size && !Zi) return !1;
          var Xi = Pi.get(ii);
          if (Xi) return Xi == ui;
          ei |= 2, Pi.set(ii, ui);
          var Qi = mi(Di(ii), Di(ui), ei, Ii, Si, Pi);
          return Pi.delete(ii), Qi;
        case "[object Symbol]":
          if (vi) return vi.call(ii) == vi.call(ui)
      }
      return !1
    }
  },
  9010: (ii, ui, Ui) => {
    var ei = Ui(9013),
      Ri = Object.prototype.hasOwnProperty;
    ii.exports = function(ii, ui, Ui, Wi, mi, li) {
      var Gi = 1 & Ui,
        Ii = ei(ii),
        vi = Ii.length;
      if (vi != ei(ui).length && !Gi) return !1;
      for (var Si = vi; Si--;) {
        var Pi = Ii[Si];
        if (!(Gi ? Pi in ui : Ri.call(ui, Pi))) return !1
      }
      var Di = li.get(ii),
        Zi = li.get(ui);
      if (Di && Zi) return Di == ui && Zi == ii;
      var Xi = !0;
      li.set(ii, ui), li.set(ui, ii);
      for (var Qi = Gi; ++Si < vi;) {
        var zi = ii[Pi = Ii[Si]],
          Yi = ui[Pi];
        if (Wi) var di = Gi ? Wi(Yi, zi, Pi, ui, ii, li) : Wi(zi, Yi, Pi, ii, ui, li);
        if (!(void 0 === di ? zi === Yi || mi(zi, Yi, Ui, Wi, li) : di)) {
          Xi = !1;
          break
        }
        Qi || (Qi = "constructor" == Pi)
      }
      if (Xi && !Qi) {
        var si = ii.constructor,
          Oi = ui.constructor;
        si == Oi || !("constructor" in ii) || !("constructor" in ui) || "function" == typeof si && si instanceof si && "function" == typeof Oi && Oi instanceof Oi || (Xi = !1)
      }
      return li.delete(ii), li.delete(ui), Xi
    }
  },
  8446: (ii, ui, Ui) => {
    var ei = "object" == typeof Ui.g && Ui.g && Ui.g.Object === Object && Ui.g;
    ii.exports = ei
  },
  9013: (ii, ui, Ui) => {
    var ei = Ui(9019),
      Ri = Ui(9021),
      Wi = Ui(9036);
    ii.exports = function(ii) {
      return ei(ii, Wi, Ri)
    }
  },
  8710: (ii, ui, Ui) => {
    var ei = Ui(8718);
    ii.exports = function(ii, ui) {
      var Ui = ii.__data__;
      return ei(ui) ? Ui["string" == typeof ui ? "string" : "hash"] : Ui.map
    }
  },
  9137: (ii, ui, Ui) => {
    var ei = Ui(9144),
      Ri = Ui(9036);
    ii.exports = function(ii) {
      for (var ui = Ri(ii), Ui = ui.length; Ui--;) {
        var Wi = ui[Ui],
          mi = ii[Wi];
        ui[Ui] = [Wi, mi, ei(mi)]
      }
      return ui
    }
  },
  8584: (ii, ui, Ui) => {
    var ei = Ui(8588),
      Ri = Ui(8613);
    ii.exports = function(ii, ui) {
      var Ui = Ri(ii, ui);
      return ei(Ui) ? Ui : void 0
    }
  },
  9643: (ii, ui, Ui) => {
    var ei = Ui(9109)(Object.getPrototypeOf, Object);
    ii.exports = ei
  },
  8483: (ii, ui, Ui) => {
    var ei = Ui(8481),
      Ri = Object.prototype,
      Wi = Ri.hasOwnProperty,
      mi = Ri.toString,
      li = ei ? ei.toStringTag : void 0;
    ii.exports = function(ii) {
      var ui = Wi.call(ii, li),
        Ui = ii[li];
      try {
        ii[li] = void 0;
        var ei = !0
      } catch (Gi) {}
      var Ri = mi.call(ii);
      return ei && (ui ? ii[li] = Ui : delete ii[li]), Ri
    }
  },
  9021: (ii, ui, Ui) => {
    var ei = Ui(9030),
      Ri = Ui(9034),
      Wi = Object.prototype.propertyIsEnumerable,
      mi = Object.getOwnPropertySymbols,
      li = mi ? function(ii) {
        return null == ii ? [] : (ii = Object(ii), ei(mi(ii), (function(ui) {
          return Wi.call(ii, ui)
        })))
      } : Ri;
    ii.exports = li
  },
  9117: (ii, ui, Ui) => {
    var ei = Ui(9123),
      Ri = Ui(8693),
      Wi = Ui(9130),
      mi = Ui(9132),
      li = Ui(9134),
      Gi = Ui(8474),
      Ii = Ui(8607),
      vi = "[object Map]",
      Si = "[object Promise]",
      Pi = "[object Set]",
      Di = "[object WeakMap]",
      Zi = "[object DataView]",
      Xi = Ii(ei),
      Qi = Ii(Ri),
      zi = Ii(Wi),
      Yi = Ii(mi),
      di = Ii(li),
      si = Gi;
    (ei && si(new ei(new ArrayBuffer(1))) != Zi || Ri && si(new Ri) != vi || Wi && si(Wi.resolve()) != Si || mi && si(new mi) != Pi || li && si(new li) != Di) && (si = function(ii) {
      var ui = Gi(ii),
        Ui = "[object Object]" == ui ? ii.constructor : void 0,
        ei = Ui ? Ii(Ui) : "";
      if (ei) switch (ei) {
        case Xi:
          return Zi;
        case Qi:
          return vi;
        case zi:
          return Si;
        case Yi:
          return Pi;
        case di:
          return Di
      }
      return ui
    }), ii.exports = si
  },
  8613: ii => {
    ii.exports = function(ii, ui) {
      return null == ii ? void 0 : ii[ui]
    }
  },
  9172: (ii, ui, Ui) => {
    var ei = Ui(8541),
      Ri = Ui(8876),
      Wi = Ui(8513),
      mi = Ui(8848),
      li = Ui(8839),
      Gi = Ui(8756);
    ii.exports = function(ii, ui, Ui) {
      for (var Ii = -1, vi = (ui = ei(ui, ii)).length, Si = !1; ++Ii < vi;) {
        var Pi = Gi(ui[Ii]);
        if (!(Si = null != ii && Ui(ii, Pi))) break;
        ii = ii[Pi]
      }
      return Si || ++Ii != vi ? Si : !!(vi = null == ii ? 0 : ii.length) && li(vi) && mi(Pi, vi) && (Wi(ii) || Ri(ii))
    }
  },
  9402: ii => {
    var ui = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    ii.exports = function(ii) {
      return ui.test(ii)
    }
  },
  8576: (ii, ui, Ui) => {
    var ei = Ui(8581);
    ii.exports = function() {
      this.__data__ = ei ? ei(null) : {}, this.size = 0
    }
  },
  8615: ii => {
    ii.exports = function(ii) {
      var ui = this.has(ii) && delete this.__data__[ii];
      return this.size -= ui ? 1 : 0, ui
    }
  },
  8617: (ii, ui, Ui) => {
    var ei = Ui(8581),
      Ri = Object.prototype.hasOwnProperty;
    ii.exports = function(ii) {
      var ui = this.__data__;
      if (ei) {
        var Ui = ui[ii];
        return "__lodash_hash_undefined__" === Ui ? void 0 : Ui
      }
      return Ri.call(ui, ii) ? ui[ii] : void 0
    }
  },
  8622: (ii, ui, Ui) => {
    var ei = Ui(8581),
      Ri = Object.prototype.hasOwnProperty;
    ii.exports = function(ii) {
      var ui = this.__data__;
      return ei ? void 0 !== ui[ii] : Ri.call(ui, ii)
    }
  },
  8631: (ii, ui, Ui) => {
    var ei = Ui(8581);
    ii.exports = function(ii, ui) {
      var Ui = this.__data__;
      return this.size += this.has(ii) ? 0 : 1, Ui[ii] = ei && void 0 === ui ? "__lodash_hash_undefined__" : ui, this
    }
  },
  8874: (ii, ui, Ui) => {
    var ei = Ui(8481),
      Ri = Ui(8876),
      Wi = Ui(8513),
      mi = ei ? ei.isConcatSpreadable : void 0;
    ii.exports = function(ii) {
      return Wi(ii) || Ri(ii) || !!(mi && ii && ii[mi])
    }
  },
  8848: ii => {
    var ui = /^(?:0|[1-9]\d*)$/;
    ii.exports = function(ii, Ui) {
      var ei = typeof ii;
      return !!(Ui = null == Ui ? 9007199254740991 : Ui) && ("number" == ei || "symbol" != ei && ui.test(ii)) && ii > -1 && ii % 1 == 0 && ii < Ui
    }
  },
  8826: (ii, ui, Ui) => {
    var ei = Ui(8671),
      Ri = Ui(8833),
      Wi = Ui(8848),
      mi = Ui(8432);
    ii.exports = function(ii, ui, Ui) {
      if (!mi(Ui)) return !1;
      var li = typeof ui;
      return !!("number" == li ? Ri(Ui) && Wi(ui, Ui.length) : "string" == li && ui in Ui) && ei(Ui[ui], ii)
    }
  },
  8545: (ii, ui, Ui) => {
    var ei = Ui(8513),
      Ri = Ui(8466),
      Wi = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      mi = /^\w*$/;
    ii.exports = function(ii, ui) {
      if (ei(ii)) return !1;
      var Ui = typeof ii;
      return !("number" != Ui && "symbol" != Ui && "boolean" != Ui && null != ii && !Ri(ii)) || (mi.test(ii) || !Wi.test(ii) || null != ui && ii in Object(ui))
    }
  },
  8718: ii => {
    ii.exports = function(ii) {
      var ui = typeof ii;
      return "string" == ui || "number" == ui || "symbol" == ui || "boolean" == ui ? "__proto__" !== ii : null === ii
    }
  },
  8594: (ii, ui, Ui) => {
    var ei = Ui(8601),
      Ri = function() {
        var ii = /[^.]+$/.exec(ei && ei.keys && ei.keys.IE_PROTO || "");
        return ii ? "Symbol(src)_1." + ii : ""
      }();
    ii.exports = function(ii) {
      return !!Ri && Ri in ii
    }
  },
  9098: ii => {
    var ui = Object.prototype;
    ii.exports = function(ii) {
      var Ui = ii && ii.constructor;
      return ii === ("function" == typeof Ui && Ui.prototype || ui)
    }
  },
  9144: (ii, ui, Ui) => {
    var ei = Ui(8432);
    ii.exports = function(ii) {
      return ii === ii && !ei(ii)
    }
  },
  8647: ii => {
    ii.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  8654: (ii, ui, Ui) => {
    var ei = Ui(8662),
      Ri = Array.prototype.splice;
    ii.exports = function(ii) {
      var ui = this.__data__,
        Ui = ei(ui, ii);
      return !(Ui < 0) && (Ui == ui.length - 1 ? ui.pop() : Ri.call(ui, Ui, 1), --this.size, !0)
    }
  },
  8678: (ii, ui, Ui) => {
    var ei = Ui(8662);
    ii.exports = function(ii) {
      var ui = this.__data__,
        Ui = ei(ui, ii);
      return Ui < 0 ? void 0 : ui[Ui][1]
    }
  },
  8683: (ii, ui, Ui) => {
    var ei = Ui(8662);
    ii.exports = function(ii) {
      return ei(this.__data__, ii) > -1
    }
  },
  8689: (ii, ui, Ui) => {
    var ei = Ui(8662);
    ii.exports = function(ii, ui) {
      var Ui = this.__data__,
        Ri = ei(Ui, ii);
      return Ri < 0 ? (++this.size, Ui.push([ii, ui])) : Ui[Ri][1] = ui, this
    }
  },
  8566: (ii, ui, Ui) => {
    var ei = Ui(8574),
      Ri = Ui(8639),
      Wi = Ui(8693);
    ii.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new ei,
        map: new(Wi || Ri),
        string: new ei
      }
    }
  },
  8702: (ii, ui, Ui) => {
    var ei = Ui(8710);
    ii.exports = function(ii) {
      var ui = ei(this, ii).delete(ii);
      return this.size -= ui ? 1 : 0, ui
    }
  },
  8723: (ii, ui, Ui) => {
    var ei = Ui(8710);
    ii.exports = function(ii) {
      return ei(this, ii).get(ii)
    }
  },
  8726: (ii, ui, Ui) => {
    var ei = Ui(8710);
    ii.exports = function(ii) {
      return ei(this, ii).has(ii)
    }
  },
  8732: (ii, ui, Ui) => {
    var ei = Ui(8710);
    ii.exports = function(ii, ui) {
      var Ui = ei(this, ii),
        Ri = Ui.size;
      return Ui.set(ii, ui), this.size += Ui.size == Ri ? 0 : 1, this
    }
  },
  9001: ii => {
    ii.exports = function(ii) {
      var ui = -1,
        Ui = Array(ii.size);
      return ii.forEach((function(ii, ei) {
        Ui[++ui] = [ei, ii]
      })), Ui
    }
  },
  9150: ii => {
    ii.exports = function(ii, ui) {
      return function(Ui) {
        return null != Ui && (Ui[ii] === ui && (void 0 !== ui || ii in Object(Ui)))
      }
    }
  },
  8556: (ii, ui, Ui) => {
    var ei = Ui(8558);
    ii.exports = function(ii) {
      var ui = ei(ii, (function(ii) {
          return 500 === Ui.size && Ui.clear(), ii
        })),
        Ui = ui.cache;
      return ui
    }
  },
  8581: (ii, ui, Ui) => {
    var ei = Ui(8584)(Object, "create");
    ii.exports = ei
  },
  9103: (ii, ui, Ui) => {
    var ei = Ui(9109)(Object.keys, Object);
    ii.exports = ei
  },
  9087: (ii, ui, Ui) => {
    ii = Ui.nmd(ii);
    var ei = Ui(8446),
      Ri = ui && !ui.nodeType && ui,
      Wi = Ri && ii && !ii.nodeType && ii,
      mi = Wi && Wi.exports === Ri && ei.process,
      li = function() {
        try {
          var ii = Wi && Wi.require && Wi.require("util").types;
          return ii || mi && mi.binding && mi.binding("util")
        } catch (ui) {}
      }();
    ii.exports = li
  },
  8490: ii => {
    var ui = Object.prototype.toString;
    ii.exports = function(ii) {
      return ui.call(ii)
    }
  },
  9109: ii => {
    ii.exports = function(ii, ui) {
      return function(Ui) {
        return ii(ui(Ui))
      }
    }
  },
  9258: (ii, ui, Ui) => {
    var ei = Ui(9261),
      Ri = Math.max;
    ii.exports = function(ii, ui, Ui) {
      return ui = Ri(void 0 === ui ? ii.length - 1 : ui, 0),
        function() {
          for (var Wi = arguments, mi = -1, li = Ri(Wi.length - ui, 0), Gi = Array(li); ++mi < li;) Gi[mi] = Wi[ui + mi];
          mi = -1;
          for (var Ii = Array(ui + 1); ++mi < ui;) Ii[mi] = Wi[mi];
          return Ii[ui] = Ui(Gi), ei(ii, this, Ii)
        }
    }
  },
  8443: (ii, ui, Ui) => {
    var ei = Ui(8446),
      Ri = "object" == typeof self && self && self.Object === Object && self,
      Wi = ei || Ri || Function("return this")();
    ii.exports = Wi
  },
  8963: ii => {
    ii.exports = function(ii) {
      return this.__data__.set(ii, "__lodash_hash_undefined__"), this
    }
  },
  8970: ii => {
    ii.exports = function(ii) {
      return this.__data__.has(ii)
    }
  },
  9005: ii => {
    ii.exports = function(ii) {
      var ui = -1,
        Ui = Array(ii.size);
      return ii.forEach((function(ii) {
        Ui[++ui] = ii
      })), Ui
    }
  },
  9268: (ii, ui, Ui) => {
    var ei = Ui(9273),
      Ri = Ui(9282)(ei);
    ii.exports = Ri
  },
  9282: ii => {
    var ui = Date.now;
    ii.exports = function(ii) {
      var Ui = 0,
        ei = 0;
      return function() {
        var Ri = ui(),
          Wi = 16 - (Ri - ei);
        if (ei = Ri, Wi > 0) {
          if (++Ui >= 800) return arguments[0]
        } else Ui = 0;
        return ii.apply(void 0, arguments)
      }
    }
  },
  8906: (ii, ui, Ui) => {
    var ei = Ui(8639);
    ii.exports = function() {
      this.__data__ = new ei, this.size = 0
    }
  },
  8912: ii => {
    ii.exports = function(ii) {
      var ui = this.__data__,
        Ui = ui.delete(ii);
      return this.size = ui.size, Ui
    }
  },
  8915: ii => {
    ii.exports = function(ii) {
      return this.__data__.get(ii)
    }
  },
  8924: ii => {
    ii.exports = function(ii) {
      return this.__data__.has(ii)
    }
  },
  8931: (ii, ui, Ui) => {
    var ei = Ui(8639),
      Ri = Ui(8693),
      Wi = Ui(8562);
    ii.exports = function(ii, ui) {
      var Ui = this.__data__;
      if (Ui instanceof ei) {
        var mi = Ui.__data__;
        if (!Ri || mi.length < 199) return mi.push([ii, ui]), this.size = ++Ui.size, this;
        Ui = this.__data__ = new Wi(mi)
      }
      return Ui.set(ii, ui), this.size = Ui.size, this
    }
  },
  9343: ii => {
    ii.exports = function(ii, ui, Ui) {
      for (var ei = Ui - 1, Ri = ii.length; ++ei < Ri;)
        if (ii[ei] === ui) return ei;
      return -1
    }
  },
  9409: (ii, ui, Ui) => {
    var ei = Ui(9412),
      Ri = Ui(9402),
      Wi = Ui(9416);
    ii.exports = function(ii) {
      return Ri(ii) ? Wi(ii) : ei(ii)
    }
  },
  8547: (ii, ui, Ui) => {
    var ei = Ui(8556),
      Ri = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      Wi = /\\(\\)?/g,
      mi = ei((function(ii) {
        var ui = [];
        return 46 === ii.charCodeAt(0) && ui.push(""), ii.replace(Ri, (function(ii, Ui, ei, Ri) {
          ui.push(ei ? Ri.replace(Wi, "$1") : Ui || ii)
        })), ui
      }));
    ii.exports = mi
  },
  8756: (ii, ui, Ui) => {
    var ei = Ui(8466);
    ii.exports = function(ii) {
      if ("string" == typeof ii || ei(ii)) return ii;
      var ui = ii + "";
      return "0" == ui && 1 / ii == -1 / 0 ? "-0" : ui
    }
  },
  8607: ii => {
    var ui = Function.prototype.toString;
    ii.exports = function(ii) {
      if (null != ii) {
        try {
          return ui.call(ii)
        } catch (Ui) {}
        try {
          return ii + ""
        } catch (Ui) {}
      }
      return ""
    }
  },
  8461: ii => {
    var ui = /\s/;
    ii.exports = function(ii) {
      for (var Ui = ii.length; Ui-- && ui.test(ii.charAt(Ui)););
      return Ui
    }
  },
  9416: ii => {
    var ui = "\\ud800-\\udfff",
      Ui = "[" + ui + "]",
      ei = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      Ri = "\\ud83c[\\udffb-\\udfff]",
      Wi = "[^" + ui + "]",
      mi = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      li = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      Gi = "(?:" + ei + "|" + Ri + ")" + "?",
      Ii = "[\\ufe0e\\ufe0f]?",
      vi = Ii + Gi + ("(?:\\u200d(?:" + [Wi, mi, li].join("|") + ")" + Ii + Gi + ")*"),
      Si = "(?:" + [Wi + ei + "?", ei, mi, li, Ui].join("|") + ")",
      Pi = RegExp(Ri + "(?=" + Ri + ")|" + Si + vi, "g");
    ii.exports = function(ii) {
      return ii.match(Pi) || []
    }
  },
  9275: ii => {
    ii.exports = function(ii) {
      return function() {
        return ii
      }
    }
  },
  8430: (ii, ui, Ui) => {
    var ei = Ui(8432),
      Ri = Ui(8441),
      Wi = Ui(8451),
      mi = Math.max,
      li = Math.min;
    ii.exports = function(ii, ui, Ui) {
      var Gi, Ii, vi, Si, Pi, Di, Zi = 0,
        Xi = !1,
        Qi = !1,
        zi = !0;
      if ("function" != typeof ii) throw new TypeError("Expected a function");

      function Yi(ui) {
        var Ui = Gi,
          ei = Ii;
        return Gi = Ii = void 0, Zi = ui, Si = ii.apply(ei, Ui)
      }

      function di(ii) {
        var Ui = ii - Di;
        return void 0 === Di || Ui >= ui || Ui < 0 || Qi && ii - Zi >= vi
      }

      function si() {
        var ii = Ri();
        if (di(ii)) return Oi(ii);
        Pi = setTimeout(si, function(ii) {
          var Ui = ui - (ii - Di);
          return Qi ? li(Ui, vi - (ii - Zi)) : Ui
        }(ii))
      }

      function Oi(ii) {
        return Pi = void 0, zi && Gi ? Yi(ii) : (Gi = Ii = void 0, Si)
      }

      function ti() {
        var ii = Ri(),
          Ui = di(ii);
        if (Gi = arguments, Ii = this, Di = ii, Ui) {
          if (void 0 === Pi) return function(ii) {
            return Zi = ii, Pi = setTimeout(si, ui), Xi ? Yi(ii) : Si
          }(Di);
          if (Qi) return clearTimeout(Pi), Pi = setTimeout(si, ui), Yi(Di)
        }
        return void 0 === Pi && (Pi = setTimeout(si, ui)), Si
      }
      return ui = Wi(ui) || 0, ei(Ui) && (Xi = !!Ui.leading, vi = (Qi = "maxWait" in Ui) ? mi(Wi(Ui.maxWait) || 0, ui) : vi, zi = "trailing" in Ui ? !!Ui.trailing : zi), ti.cancel = function() {
        void 0 !== Pi && clearTimeout(Pi), Zi = 0, Gi = Di = Ii = Pi = void 0
      }, ti.flush = function() {
        return void 0 === Pi ? Si : Oi(Ri())
      }, ti
    }
  },
  8671: ii => {
    ii.exports = function(ii, ui) {
      return ii === ui || ii !== ii && ui !== ui
    }
  },
  9589: (ii, ui, Ui) => {
    var ei = Ui(9597),
      Ri = Ui(9601),
      Wi = Ui(8887),
      mi = Ui(8513),
      li = Ui(8826);
    ii.exports = function(ii, ui, Ui) {
      var Gi = mi(ii) ? ei : Ri;
      return Ui && li(ii, ui, Ui) && (ui = void 0), Gi(ii, Wi(ui, 3))
    }
  },
  9677: (ii, ui, Ui) => {
    var ei = Ui(9683)(Ui(9685));
    ii.exports = ei
  },
  9685: (ii, ui, Ui) => {
    var ei = Ui(9335),
      Ri = Ui(8887),
      Wi = Ui(9692),
      mi = Math.max;
    ii.exports = function(ii, ui, Ui) {
      var li = null == ii ? 0 : ii.length;
      if (!li) return -1;
      var Gi = null == Ui ? 0 : Wi(Ui);
      return Gi < 0 && (Gi = mi(li + Gi, 0)), ei(ii, Ri(ui, 3), Gi)
    }
  },
  9524: (ii, ui, Ui) => {
    var ei = Ui(8862),
      Ri = Ui(9531);
    ii.exports = function(ii, ui) {
      return ei(Ri(ii, ui), 1)
    }
  },
  8528: (ii, ui, Ui) => {
    var ei = Ui(8536);
    ii.exports = function(ii, ui, Ui) {
      var Ri = null == ii ? void 0 : ei(ii, ui);
      return void 0 === Ri ? Ui : Ri
    }
  },
  9161: (ii, ui, Ui) => {
    var ei = Ui(9164),
      Ri = Ui(9172);
    ii.exports = function(ii, ui) {
      return null != ii && Ri(ii, ui, ei)
    }
  },
  9176: ii => {
    ii.exports = function(ii) {
      return ii
    }
  },
  8876: (ii, ui, Ui) => {
    var ei = Ui(8879),
      Ri = Ui(8498),
      Wi = Object.prototype,
      mi = Wi.hasOwnProperty,
      li = Wi.propertyIsEnumerable,
      Gi = ei(function() {
        return arguments
      }()) ? ei : function(ii) {
        return Ri(ii) && mi.call(ii, "callee") && !li.call(ii, "callee")
      };
    ii.exports = Gi
  },
  8513: ii => {
    var ui = Array.isArray;
    ii.exports = ui
  },
  8833: (ii, ui, Ui) => {
    var ei = Ui(8590),
      Ri = Ui(8839);
    ii.exports = function(ii) {
      return null != ii && Ri(ii.length) && !ei(ii)
    }
  },
  9650: (ii, ui, Ui) => {
    var ei = Ui(8474),
      Ri = Ui(8498);
    ii.exports = function(ii) {
      return !0 === ii || !1 === ii || Ri(ii) && "[object Boolean]" == ei(ii)
    }
  },
  9053: (ii, ui, Ui) => {
    ii = Ui.nmd(ii);
    var ei = Ui(8443),
      Ri = Ui(9060),
      Wi = ui && !ui.nodeType && ui,
      mi = Wi && ii && !ii.nodeType && ii,
      li = mi && mi.exports === Wi ? ei.sS : void 0,
      Gi = (li ? li.isBuffer : void 0) || Ri;
    ii.exports = Gi
  },
  9533: (ii, ui, Ui) => {
    var ei = Ui(8939);
    ii.exports = function(ii, ui) {
      return ei(ii, ui)
    }
  },
  8590: (ii, ui, Ui) => {
    var ei = Ui(8474),
      Ri = Ui(8432);
    ii.exports = function(ii) {
      if (!Ri(ii)) return !1;
      var ui = ei(ii);
      return "[object Function]" == ui || "[object GeneratorFunction]" == ui || "[object AsyncFunction]" == ui || "[object Proxy]" == ui
    }
  },
  8839: ii => {
    ii.exports = function(ii) {
      return "number" == typeof ii && ii > -1 && ii % 1 == 0 && ii <= 9007199254740991
    }
  },
  8515: (ii, ui, Ui) => {
    var ei = Ui(8520);
    ii.exports = function(ii) {
      return ei(ii) && ii != +ii
    }
  },
  8760: ii => {
    ii.exports = function(ii) {
      return null == ii
    }
  },
  8520: (ii, ui, Ui) => {
    var ei = Ui(8474),
      Ri = Ui(8498);
    ii.exports = function(ii) {
      return "number" == typeof ii || Ri(ii) && "[object Number]" == ei(ii)
    }
  },
  8432: ii => {
    ii.exports = function(ii) {
      var ui = typeof ii;
      return null != ii && ("object" == ui || "function" == ui)
    }
  },
  8498: ii => {
    ii.exports = function(ii) {
      return null != ii && "object" == typeof ii
    }
  },
  9637: (ii, ui, Ui) => {
    var ei = Ui(8474),
      Ri = Ui(9643),
      Wi = Ui(8498),
      mi = Function.prototype,
      li = Object.prototype,
      Gi = mi.toString,
      Ii = li.hasOwnProperty,
      vi = Gi.call(Object);
    ii.exports = function(ii) {
      if (!Wi(ii) || "[object Object]" != ei(ii)) return !1;
      var ui = Ri(ii);
      if (null === ui) return !0;
      var Ui = Ii.call(ui, "constructor") && ui.constructor;
      return "function" == typeof Ui && Ui instanceof Ui && Gi.call(Ui) == vi
    }
  },
  8506: (ii, ui, Ui) => {
    var ei = Ui(8474),
      Ri = Ui(8513),
      Wi = Ui(8498);
    ii.exports = function(ii) {
      return "string" == typeof ii || !Ri(ii) && Wi(ii) && "[object String]" == ei(ii)
    }
  },
  8466: (ii, ui, Ui) => {
    var ei = Ui(8474),
      Ri = Ui(8498);
    ii.exports = function(ii) {
      return "symbol" == typeof ii || Ri(ii) && "[object Symbol]" == ei(ii)
    }
  },
  9065: (ii, ui, Ui) => {
    var ei = Ui(9074),
      Ri = Ui(9081),
      Wi = Ui(9087),
      mi = Wi && Wi.isTypedArray,
      li = mi ? Ri(mi) : ei;
    ii.exports = li
  },
  9036: (ii, ui, Ui) => {
    var ei = Ui(9041),
      Ri = Ui(9093),
      Wi = Ui(8833);
    ii.exports = function(ii) {
      return Wi(ii) ? ei(ii) : Ri(ii)
    }
  },
  9623: ii => {
    ii.exports = function(ii) {
      var ui = null == ii ? 0 : ii.length;
      return ui ? ii[ui - 1] : void 0
    }
  },
  9531: (ii, ui, Ui) => {
    var ei = Ui(8749),
      Ri = Ui(8887),
      Wi = Ui(9201),
      mi = Ui(8513);
    ii.exports = function(ii, ui) {
      return (mi(ii) ? ei : Wi)(ii, Ri(ui, 3))
    }
  },
  9578: (ii, ui, Ui) => {
    var ei = Ui(9586),
      Ri = Ui(9216),
      Wi = Ui(8887);
    ii.exports = function(ii, ui) {
      var Ui = {};
      return ui = Wi(ui, 3), Ri(ii, (function(ii, Ri, Wi) {
        ei(Ui, Ri, ui(ii, Ri, Wi))
      })), Ui
    }
  },
  9492: (ii, ui, Ui) => {
    var ei = Ui(9501),
      Ri = Ui(9508),
      Wi = Ui(9176);
    ii.exports = function(ii) {
      return ii && ii.length ? ei(ii, Wi, Ri) : void 0
    }
  },
  8558: (ii, ui, Ui) => {
    var ei = Ui(8562);

    function Ri(ii, ui) {
      if ("function" != typeof ii || null != ui && "function" != typeof ui) throw new TypeError("Expected a function");
      var Ui = function() {
        var ei = arguments,
          Ri = ui ? ui.apply(this, ei) : ei[0],
          Wi = Ui.cache;
        if (Wi.has(Ri)) return Wi.get(Ri);
        var mi = ii.apply(this, ei);
        return Ui.cache = Wi.set(Ri, mi) || Wi, mi
      };
      return Ui.cache = new(Ri.Cache || ei), Ui
    }
    Ri.Cache = ei, ii.exports = Ri
  },
  9514: (ii, ui, Ui) => {
    var ei = Ui(9501),
      Ri = Ui(9521),
      Wi = Ui(9176);
    ii.exports = function(ii) {
      return ii && ii.length ? ei(ii, Wi, Ri) : void 0
    }
  },
  9362: ii => {
    ii.exports = function() {}
  },
  8441: (ii, ui, Ui) => {
    var ei = Ui(8443);
    ii.exports = function() {
      return ei.Date.now()
    }
  },
  9184: (ii, ui, Ui) => {
    var ei = Ui(9193),
      Ri = Ui(9199),
      Wi = Ui(8545),
      mi = Ui(8756);
    ii.exports = function(ii) {
      return Wi(ii) ? ei(mi(ii)) : Ri(ii)
    }
  },
  8811: (ii, ui, Ui) => {
    var ei = Ui(8815)();
    ii.exports = ei
  },
  9662: (ii, ui, Ui) => {
    var ei = Ui(8976),
      Ri = Ui(8887),
      Wi = Ui(9666),
      mi = Ui(8513),
      li = Ui(8826);
    ii.exports = function(ii, ui, Ui) {
      var Gi = mi(ii) ? ei : Wi;
      return Ui && li(ii, ui, Ui) && (ui = void 0), Gi(ii, Ri(ui, 3))
    }
  },
  8855: (ii, ui, Ui) => {
    var ei = Ui(8862),
      Ri = Ui(8885),
      Wi = Ui(9255),
      mi = Ui(8826),
      li = Wi((function(ii, ui) {
        if (null == ii) return [];
        var Ui = ui.length;
        return Ui > 1 && mi(ii, ui[0], ui[1]) ? ui = [] : Ui > 2 && mi(ui[0], ui[1], ui[2]) && (ui = [ui[0]]), Ri(ii, ei(ui, 1), [])
      }));
    ii.exports = li
  },
  9034: ii => {
    ii.exports = function() {
      return []
    }
  },
  9060: ii => {
    ii.exports = function() {
      return !1
    }
  },
  8428: (ii, ui, Ui) => {
    var ei = Ui(8430),
      Ri = Ui(8432);
    ii.exports = function(ii, ui, Ui) {
      var Wi = !0,
        mi = !0;
      if ("function" != typeof ii) throw new TypeError("Expected a function");
      return Ri(Ui) && (Wi = "leading" in Ui ? !!Ui.leading : Wi, mi = "trailing" in Ui ? !!Ui.trailing : mi), ei(ii, ui, {
        leading: Wi,
        maxWait: ui,
        trailing: mi
      })
    }
  },
  8853: (ii, ui, Ui) => {
    var ei = Ui(8451),
      Ri = 1 / 0;
    ii.exports = function(ii) {
      return ii ? (ii = ei(ii)) === Ri || ii === -1 / 0 ? 17976931348623157e292 * (ii < 0 ? -1 : 1) : ii === ii ? ii : 0 : 0 === ii ? ii : 0
    }
  },
  9692: (ii, ui, Ui) => {
    var ei = Ui(8853);
    ii.exports = function(ii) {
      var ui = ei(ii),
        Ui = ui % 1;
      return ui === ui ? Ui ? ui - Ui : ui : 0
    }
  },
  8451: (ii, ui, Ui) => {
    var ei = Ui(8456),
      Ri = Ui(8432),
      Wi = Ui(8466),
      mi = /^[-+]0x[0-9a-f]+$/i,
      li = /^0b[01]+$/i,
      Gi = /^0o[0-7]+$/i,
      Ii = parseInt;
    ii.exports = function(ii) {
      if ("number" == typeof ii) return ii;
      if (Wi(ii)) return NaN;
      if (Ri(ii)) {
        var ui = "function" == typeof ii.valueOf ? ii.valueOf() : ii;
        ii = Ri(ui) ? ui + "" : ui
      }
      if ("string" != typeof ii) return 0 === ii ? ii : +ii;
      ii = ei(ii);
      var Ui = li.test(ii);
      return Ui || Gi.test(ii) ? Ii(ii.slice(2), Ui ? 2 : 8) : mi.test(ii) ? NaN : +ii
    }
  },
  8734: (ii, ui, Ui) => {
    var ei = Ui(8743);
    ii.exports = function(ii) {
      return null == ii ? "" : ei(ii)
    }
  },
  9314: (ii, ui, Ui) => {
    var ei = Ui(8887),
      Ri = Ui(9322);
    ii.exports = function(ii, ui) {
      return ii && ii.length ? Ri(ii, ei(ui, 2)) : []
    }
  },
  9376: (ii, ui, Ui) => {
    var ei = Ui(9384)("toUpperCase");
    ii.exports = ei
  },
  8339: (ii, ui, Ui) => {
    var ei = Ui(8345);

    function Ri() {}

    function Wi() {}
    Wi.resetWarningCache = Ri, ii.exports = function() {
      function ii(ii, ui, Ui, Ri, Wi, mi) {
        if (mi !== ei) {
          var li = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw li.name = "Invariant Violation", li
        }
      }

      function ui() {
        return ii
      }
      ii.isRequired = ii;
      var Ui = {
        array: ii,
        bigint: ii,
        bool: ii,
        func: ii,
        number: ii,
        object: ii,
        string: ii,
        symbol: ii,
        any: ii,
        arrayOf: ui,
        element: ii,
        elementType: ii,
        instanceOf: ui,
        node: ii,
        objectOf: ui,
        oneOf: ui,
        oneOfType: ui,
        shape: ui,
        exact: ui,
        checkPropTypes: Wi,
        resetWarningCache: Ri
      };
      return Ui.PropTypes = Ui, Ui
    }
  },
  8330: (ii, ui, Ui) => {
    ii.exports = Ui(8339)()
  },
  8345: ii => {
    ii.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9450: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ku
    });
    var ei = Ui(80),
      Ri = Ui(8330),
      Wi = Ui.n(Ri);
    const {
      getOwnPropertyNames: mi,
      getOwnPropertySymbols: li
    } = Object, {
      hasOwnProperty: Gi
    } = Object.prototype;

    function Ii(ii, ui) {
      return function(Ui, ei, Ri) {
        return ii(Ui, ei, Ri) && ui(Ui, ei, Ri)
      }
    }

    function vi(ii) {
      return function(ui, Ui, ei) {
        if (!ui || !Ui || "object" !== typeof ui || "object" !== typeof Ui) return ii(ui, Ui, ei);
        const {
          cache: Ri
        } = ei, Wi = Ri.get(ui), mi = Ri.get(Ui);
        if (Wi && mi) return Wi === Ui && mi === ui;
        Ri.set(ui, Ui), Ri.set(Ui, ui);
        const li = ii(ui, Ui, ei);
        return Ri.delete(ui), Ri.delete(Ui), li
      }
    }

    function Si(ii) {
      return mi(ii).concat(li(ii))
    }
    const Pi = Object.hasOwn || ((ii, ui) => Gi.call(ii, ui));

    function Di(ii, ui) {
      return ii === ui || !ii && !ui && ii !== ii && ui !== ui
    }
    const {
      getOwnPropertyDescriptor: Zi,
      keys: Xi
    } = Object;

    function Qi(ii, ui) {
      return ii.byteLength === ui.byteLength && ni(new Uint8Array(ii), new Uint8Array(ui))
    }

    function zi(ii, ui, Ui) {
      let ei = ii.length;
      if (ui.length !== ei) return !1;
      for (; ei-- > 0;)
        if (!Ui.equals(ii[ei], ui[ei], ei, ei, ii, ui, Ui)) return !1;
      return !0
    }

    function Yi(ii, ui) {
      return ii.byteLength === ui.byteLength && ni(new Uint8Array(ii.buffer, ii.byteOffset, ii.byteLength), new Uint8Array(ui.buffer, ui.byteOffset, ui.byteLength))
    }

    function di(ii, ui) {
      return Di(ii.getTime(), ui.getTime())
    }

    function si(ii, ui) {
      return ii.name === ui.name && ii.message === ui.message && ii.cause === ui.cause && ii.stack === ui.stack
    }

    function Oi(ii, ui) {
      return ii === ui
    }

    function ti(ii, ui, Ui) {
      const ei = ii.size;
      if (ei !== ui.size) return !1;
      if (!ei) return !0;
      const Ri = new Array(ei),
        Wi = ii.entries();
      let mi, li, Gi = 0;
      for (;
        (mi = Wi.next()) && !mi.done;) {
        const ei = ui.entries();
        let Wi = !1,
          Ii = 0;
        for (;
          (li = ei.next()) && !li.done;) {
          if (Ri[Ii]) {
            Ii++;
            continue
          }
          const ei = mi.value,
            vi = li.value;
          if (Ui.equals(ei[0], vi[0], Gi, Ii, ii, ui, Ui) && Ui.equals(ei[1], vi[1], ei[0], vi[0], ii, ui, Ui)) {
            Wi = Ri[Ii] = !0;
            break
          }
          Ii++
        }
        if (!Wi) return !1;
        Gi++
      }
      return !0
    }
    const Ti = Di;

    function qi(ii, ui, Ui) {
      const ei = Xi(ii);
      let Ri = ei.length;
      if (Xi(ui).length !== Ri) return !1;
      for (; Ri-- > 0;)
        if (!Hi(ii, ui, Ui, ei[Ri])) return !1;
      return !0
    }

    function gi(ii, ui, Ui) {
      const ei = Si(ii);
      let Ri, Wi, mi, li = ei.length;
      if (Si(ui).length !== li) return !1;
      for (; li-- > 0;) {
        if (Ri = ei[li], !Hi(ii, ui, Ui, Ri)) return !1;
        if (Wi = Zi(ii, Ri), mi = Zi(ui, Ri), (Wi || mi) && (!Wi || !mi || Wi.configurable !== mi.configurable || Wi.enumerable !== mi.enumerable || Wi.writable !== mi.writable)) return !1
      }
      return !0
    }

    function ri(ii, ui) {
      return Di(ii.valueOf(), ui.valueOf())
    }

    function ki(ii, ui) {
      return ii.source === ui.source && ii.flags === ui.flags
    }

    function ji(ii, ui, Ui) {
      const ei = ii.size;
      if (ei !== ui.size) return !1;
      if (!ei) return !0;
      const Ri = new Array(ei),
        Wi = ii.values();
      let mi, li;
      for (;
        (mi = Wi.next()) && !mi.done;) {
        const ei = ui.values();
        let Wi = !1,
          Gi = 0;
        for (;
          (li = ei.next()) && !li.done;) {
          if (!Ri[Gi] && Ui.equals(mi.value, li.value, mi.value, li.value, ii, ui, Ui)) {
            Wi = Ri[Gi] = !0;
            break
          }
          Gi++
        }
        if (!Wi) return !1
      }
      return !0
    }

    function ni(ii, ui) {
      let Ui = ii.byteLength;
      if (ui.byteLength !== Ui || ii.byteOffset !== ui.byteOffset) return !1;
      for (; Ui-- > 0;)
        if (ii[Ui] !== ui[Ui]) return !1;
      return !0
    }

    function Vi(ii, ui) {
      return ii.hostname === ui.hostname && ii.pathname === ui.pathname && ii.protocol === ui.protocol && ii.port === ui.port && ii.hash === ui.hash && ii.username === ui.username && ii.password === ui.password
    }

    function Hi(ii, ui, Ui, ei) {
      return !("_owner" !== ei && "__o" !== ei && "__v" !== ei || !ii.$$typeof && !ui.$$typeof) || Pi(ui, ei) && Ui.equals(ii[ei], ui[ei], ei, ei, ii, ui, Ui)
    }
    const Ei = {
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
      fi = Object.prototype.toString;

    function Ni(ii) {
      let {
        areArrayBuffersEqual: ui,
        areArraysEqual: Ui,
        areDataViewsEqual: ei,
        areDatesEqual: Ri,
        areErrorsEqual: Wi,
        areFunctionsEqual: mi,
        areMapsEqual: li,
        areNumbersEqual: Gi,
        areObjectsEqual: Ii,
        arePrimitiveWrappersEqual: vi,
        areRegExpsEqual: Si,
        areSetsEqual: Pi,
        areTypedArraysEqual: Di,
        areUrlsEqual: Zi,
        unknownTagComparators: Xi
      } = ii;
      return function(ii, Qi, zi) {
        if (ii === Qi) return !0;
        if (null == ii || null == Qi) return !1;
        const Yi = typeof ii;
        if (Yi !== typeof Qi) return !1;
        if ("object" !== Yi) return "number" === Yi ? Gi(ii, Qi, zi) : "function" === Yi && mi(ii, Qi, zi);
        const di = ii.constructor;
        if (di !== Qi.constructor) return !1;
        if (di === Object) return Ii(ii, Qi, zi);
        if (Array.isArray(ii)) return Ui(ii, Qi, zi);
        if (di === Date) return Ri(ii, Qi, zi);
        if (di === RegExp) return Si(ii, Qi, zi);
        if (di === Map) return li(ii, Qi, zi);
        if (di === Set) return Pi(ii, Qi, zi);
        const si = fi.call(ii);
        if ("[object Date]" === si) return Ri(ii, Qi, zi);
        if ("[object RegExp]" === si) return Si(ii, Qi, zi);
        if ("[object Map]" === si) return li(ii, Qi, zi);
        if ("[object Set]" === si) return Pi(ii, Qi, zi);
        if ("[object Object]" === si) return "function" !== typeof ii.then && "function" !== typeof Qi.then && Ii(ii, Qi, zi);
        if ("[object URL]" === si) return Zi(ii, Qi, zi);
        if ("[object Error]" === si) return Wi(ii, Qi, zi);
        if ("[object Arguments]" === si) return Ii(ii, Qi, zi);
        if (Ei[si]) return Di(ii, Qi, zi);
        if ("[object ArrayBuffer]" === si) return ui(ii, Qi, zi);
        if ("[object DataView]" === si) return ei(ii, Qi, zi);
        if ("[object Boolean]" === si || "[object Number]" === si || "[object String]" === si) return vi(ii, Qi, zi);
        if (Xi) {
          let ui = Xi[si];
          if (!ui) {
            const Ui = null != (Oi = ii) ? Oi[Symbol.toStringTag] : void 0;
            Ui && (ui = Xi[Ui])
          }
          if (ui) return ui(ii, Qi, zi)
        }
        var Oi;
        return !1
      }
    }
    const yi = Ki();
    Ki({
      strict: !0
    }), Ki({
      circular: !0
    }), Ki({
      circular: !0,
      strict: !0
    }), Ki({
      createInternalComparator: () => Di
    }), Ki({
      strict: !0,
      createInternalComparator: () => Di
    }), Ki({
      circular: !0,
      createInternalComparator: () => Di
    }), Ki({
      circular: !0,
      createInternalComparator: () => Di,
      strict: !0
    });

    function Ki() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: ui = !1,
        createInternalComparator: Ui,
        createState: ei,
        strict: Ri = !1
      } = ii, Wi = function(ii) {
        let {
          circular: ui,
          createCustomConfig: Ui,
          strict: ei
        } = ii, Ri = {
          areArrayBuffersEqual: Qi,
          areArraysEqual: ei ? gi : zi,
          areDataViewsEqual: Yi,
          areDatesEqual: di,
          areErrorsEqual: si,
          areFunctionsEqual: Oi,
          areMapsEqual: ei ? Ii(ti, gi) : ti,
          areNumbersEqual: Ti,
          areObjectsEqual: ei ? gi : qi,
          arePrimitiveWrappersEqual: ri,
          areRegExpsEqual: ki,
          areSetsEqual: ei ? Ii(ji, gi) : ji,
          areTypedArraysEqual: ei ? Ii(ni, gi) : ni,
          areUrlsEqual: Vi,
          unknownTagComparators: void 0
        };
        if (Ui && (Ri = Object.assign({}, Ri, Ui(Ri))), ui) {
          const ii = vi(Ri.areArraysEqual),
            ui = vi(Ri.areMapsEqual),
            Ui = vi(Ri.areObjectsEqual),
            ei = vi(Ri.areSetsEqual);
          Ri = Object.assign({}, Ri, {
            areArraysEqual: ii,
            areMapsEqual: ui,
            areObjectsEqual: Ui,
            areSetsEqual: ei
          })
        }
        return Ri
      }(ii), mi = Ni(Wi);
      var li;
      return function(ii) {
        let {
          circular: ui,
          comparator: Ui,
          createState: ei,
          equals: Ri,
          strict: Wi
        } = ii;
        if (ei) return function(ii, mi) {
          const {
            cache: li = (ui ? new WeakMap : void 0),
            meta: Gi
          } = ei();
          return Ui(ii, mi, {
            cache: li,
            equals: Ri,
            meta: Gi,
            strict: Wi
          })
        };
        if (ui) return function(ii, ui) {
          return Ui(ii, ui, {
            cache: new WeakMap,
            equals: Ri,
            meta: void 0,
            strict: Wi
          })
        };
        const mi = {
          cache: void 0,
          equals: Ri,
          meta: void 0,
          strict: Wi
        };
        return function(ii, ui) {
          return Ui(ii, ui, mi)
        }
      }({
        circular: ui,
        comparator: mi,
        createState: ei,
        equals: Ui ? Ui(mi) : (li = mi, function(ii, ui, Ui, ei, Ri, Wi, mi) {
          return li(ii, ui, mi)
        }),
        strict: Ri
      })
    }

    function ci(ii) {
      var ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Ui = -1;
      requestAnimationFrame((function ei(Ri) {
        Ui < 0 && (Ui = Ri), Ri - Ui > ui ? (ii(Ri), Ui = -1) : function(ii) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(ii)
        }(ei)
      }))
    }

    function oi(ii) {
      return oi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, oi(ii)
    }

    function Fi(ii) {
      return function(ii) {
        if (Array.isArray(ii)) return ii
      }(ii) || function(ii) {
        if ("undefined" !== typeof Symbol && null != ii[Symbol.iterator] || null != ii["@@iterator"]) return Array.from(ii)
      }(ii) || function(ii, ui) {
        if (!ii) return;
        if ("string" === typeof ii) return xi(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        "Object" === Ui && ii.constructor && (Ui = ii.constructor.name);
        if ("Map" === Ui || "Set" === Ui) return Array.from(ii);
        if ("Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui)) return xi(ii, ui)
      }(ii) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function xi(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }

    function ai() {
      var ii = function() {
          return null
        },
        ui = !1,
        Ui = function Ui(ei) {
          if (!ui) {
            if (Array.isArray(ei)) {
              if (!ei.length) return;
              var Ri = Fi(ei),
                Wi = Ri[0],
                mi = Ri.slice(1);
              return "number" === typeof Wi ? void ci(Ui.bind(null, mi), Wi) : (Ui(Wi), void ci(Ui.bind(null, mi)))
            }
            "object" === oi(ei) && ii(ei), "function" === typeof ei && ei()
          }
        };
      return {
        stop: function() {
          ui = !0
        },
        start: function(ii) {
          ui = !1, Ui(ii)
        },
        subscribe: function(ui) {
          return ii = ui,
            function() {
              ii = function() {
                return null
              }
            }
        }
      }
    }

    function Ai(ii) {
      return Ai = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Ai(ii)
    }

    function Mi(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function bi(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Mi(Object(Ui), !0).forEach((function(ui) {
          Ji(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Mi(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function Ji(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" !== Ai(ii) || null === ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" !== Ai(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" === Ai(ui) ? ui : String(ui)
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }
    var wi = function(ii) {
        return ii
      },
      Bi = function(ii, ui) {
        return Object.keys(ui).reduce((function(Ui, ei) {
          return bi(bi({}, Ui), {}, Ji({}, ei, ii(ei, ui[ei])))
        }), {})
      },
      Li = function(ii, ui, Ui) {
        return ii.map((function(ii) {
          return "".concat((ei = ii, ei.replace(/([A-Z])/g, (function(ii) {
            return "-".concat(ii.toLowerCase())
          }))), " ").concat(ui, "ms ").concat(Ui);
          var ei
        })).join(",")
      };

    function Ci(ii, ui) {
      return function(ii) {
        if (Array.isArray(ii)) return ii
      }(ii) || function(ii, ui) {
        var Ui = null == ii ? null : "undefined" != typeof Symbol && ii[Symbol.iterator] || ii["@@iterator"];
        if (null != Ui) {
          var ei, Ri, Wi, mi, li = [],
            Gi = !0,
            Ii = !1;
          try {
            if (Wi = (Ui = Ui.call(ii)).next, 0 === ui) {
              if (Object(Ui) !== Ui) return;
              Gi = !1
            } else
              for (; !(Gi = (ei = Wi.call(Ui)).done) && (li.push(ei.value), li.length !== ui); Gi = !0);
          } catch (ii) {
            Ii = !0, Ri = ii
          } finally {
            try {
              if (!Gi && null != Ui.return && (mi = Ui.return(), Object(mi) !== mi)) return
            } finally {
              if (Ii) throw Ri
            }
          }
          return li
        }
      }(ii, ui) || uu(ii, ui) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function iu(ii) {
      return function(ii) {
        if (Array.isArray(ii)) return Uu(ii)
      }(ii) || function(ii) {
        if ("undefined" !== typeof Symbol && null != ii[Symbol.iterator] || null != ii["@@iterator"]) return Array.from(ii)
      }(ii) || uu(ii) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function uu(ii, ui) {
      if (ii) {
        if ("string" === typeof ii) return Uu(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        return "Object" === Ui && ii.constructor && (Ui = ii.constructor.name), "Map" === Ui || "Set" === Ui ? Array.from(ii) : "Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui) ? Uu(ii, ui) : void 0
      }
    }

    function Uu(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }
    var eu = 1e-4,
      Ru = function(ii, ui) {
        return [0, 3 * ii, 3 * ui - 6 * ii, 3 * ii - 3 * ui + 1]
      },
      Wu = function(ii, ui) {
        return ii.map((function(ii, Ui) {
          return ii * Math.pow(ui, Ui)
        })).reduce((function(ii, ui) {
          return ii + ui
        }))
      },
      mu = function(ii, ui) {
        return function(Ui) {
          var ei = Ru(ii, ui);
          return Wu(ei, Ui)
        }
      },
      lu = function() {
        for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
        var ei = ui[0],
          Ri = ui[1],
          Wi = ui[2],
          mi = ui[3];
        if (1 === ui.length) switch (ui[0]) {
          case "linear":
            ei = 0, Ri = 0, Wi = 1, mi = 1;
            break;
          case "ease":
            ei = .25, Ri = .1, Wi = .25, mi = 1;
            break;
          case "ease-in":
            ei = .42, Ri = 0, Wi = 1, mi = 1;
            break;
          case "ease-out":
            ei = .42, Ri = 0, Wi = .58, mi = 1;
            break;
          case "ease-in-out":
            ei = 0, Ri = 0, Wi = .58, mi = 1;
            break;
          default:
            var li = ui[0].split("(");
            if ("cubic-bezier" === li[0] && 4 === li[1].split(")")[0].split(",").length) {
              var Gi = Ci(li[1].split(")")[0].split(",").map((function(ii) {
                return parseFloat(ii)
              })), 4);
              ei = Gi[0], Ri = Gi[1], Wi = Gi[2], mi = Gi[3]
            }
        } [ei, Wi, Ri, mi].every((function(ii) {
          return "number" === typeof ii && ii >= 0 && ii <= 1
        }));
        var Ii, vi, Si = mu(ei, Wi),
          Pi = mu(Ri, mi),
          Di = (Ii = ei, vi = Wi, function(ii) {
            var ui = Ru(Ii, vi),
              Ui = [].concat(iu(ui.map((function(ii, ui) {
                return ii * ui
              })).slice(1)), [0]);
            return Wu(Ui, ii)
          }),
          Zi = function(ii) {
            for (var ui, Ui = ii > 1 ? 1 : ii, ei = Ui, Ri = 0; Ri < 8; ++Ri) {
              var Wi = Si(ei) - Ui,
                mi = Di(ei);
              if (Math.abs(Wi - Ui) < eu || mi < eu) return Pi(ei);
              ei = (ui = ei - Wi / mi) > 1 ? 1 : ui < 0 ? 0 : ui
            }
            return Pi(ei)
          };
        return Zi.isStepper = !1, Zi
      },
      Gu = function() {
        for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
        var ei = ui[0];
        if ("string" === typeof ei) switch (ei) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return lu(ei);
          case "spring":
            return function() {
              var ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                ui = ii.stiff,
                Ui = void 0 === ui ? 100 : ui,
                ei = ii.damping,
                Ri = void 0 === ei ? 8 : ei,
                Wi = ii.dt,
                mi = void 0 === Wi ? 17 : Wi,
                li = function(ii, ui, ei) {
                  var Wi = ei + (-(ii - ui) * Ui - ei * Ri) * mi / 1e3,
                    li = ei * mi / 1e3 + ii;
                  return Math.abs(li - ui) < eu && Math.abs(Wi) < eu ? [ui, 0] : [li, Wi]
                };
              return li.isStepper = !0, li.dt = mi, li
            }();
          default:
            if ("cubic-bezier" === ei.split("(")[0]) return lu(ei)
        }
        return "function" === typeof ei ? ei : null
      };

    function Iu(ii) {
      return Iu = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Iu(ii)
    }

    function vu(ii) {
      return function(ii) {
        if (Array.isArray(ii)) return Qu(ii)
      }(ii) || function(ii) {
        if ("undefined" !== typeof Symbol && null != ii[Symbol.iterator] || null != ii["@@iterator"]) return Array.from(ii)
      }(ii) || Xu(ii) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Su(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Pu(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Su(Object(Ui), !0).forEach((function(ui) {
          Du(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Su(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function Du(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" !== Iu(ii) || null === ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" !== Iu(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" === Iu(ui) ? ui : String(ui)
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function Zu(ii, ui) {
      return function(ii) {
        if (Array.isArray(ii)) return ii
      }(ii) || function(ii, ui) {
        var Ui = null == ii ? null : "undefined" != typeof Symbol && ii[Symbol.iterator] || ii["@@iterator"];
        if (null != Ui) {
          var ei, Ri, Wi, mi, li = [],
            Gi = !0,
            Ii = !1;
          try {
            if (Wi = (Ui = Ui.call(ii)).next, 0 === ui) {
              if (Object(Ui) !== Ui) return;
              Gi = !1
            } else
              for (; !(Gi = (ei = Wi.call(Ui)).done) && (li.push(ei.value), li.length !== ui); Gi = !0);
          } catch (ii) {
            Ii = !0, Ri = ii
          } finally {
            try {
              if (!Gi && null != Ui.return && (mi = Ui.return(), Object(mi) !== mi)) return
            } finally {
              if (Ii) throw Ri
            }
          }
          return li
        }
      }(ii, ui) || Xu(ii, ui) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Xu(ii, ui) {
      if (ii) {
        if ("string" === typeof ii) return Qu(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        return "Object" === Ui && ii.constructor && (Ui = ii.constructor.name), "Map" === Ui || "Set" === Ui ? Array.from(ii) : "Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui) ? Qu(ii, ui) : void 0
      }
    }

    function Qu(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }
    var zu = function(ii, ui, Ui) {
        return ii + (ui - ii) * Ui
      },
      Yu = function(ii) {
        return ii.from !== ii.to
      },
      du = function ii(ui, Ui, ei) {
        var Ri = Bi((function(ii, Ui) {
          if (Yu(Ui)) {
            var ei = Zu(ui(Ui.from, Ui.to, Ui.jH), 2),
              Ri = ei[0],
              Wi = ei[1];
            return Pu(Pu({}, Ui), {}, {
              from: Ri,
              jH: Wi
            })
          }
          return Ui
        }), Ui);
        return ei < 1 ? Bi((function(ii, ui) {
          return Yu(ui) ? Pu(Pu({}, ui), {}, {
            jH: zu(ui.jH, Ri[ii].jH, ei),
            from: zu(ui.from, Ri[ii].from, ei)
          }) : ui
        }), Ui) : ii(ui, Ri, ei - 1)
      };
    const su = function(ii, ui, Ui, ei, Ri) {
      var Wi, mi, li, Gi, Ii = (Wi = ii, mi = ui, [Object.keys(Wi), Object.keys(mi)].reduce((function(ii, ui) {
          return ii.filter((function(ii) {
            return ui.includes(ii)
          }))
        }))),
        vi = Ii.reduce((function(Ui, ei) {
          return Pu(Pu({}, Ui), {}, Du({}, ei, [ii[ei], ui[ei]]))
        }), {}),
        Si = Ii.reduce((function(Ui, ei) {
          return Pu(Pu({}, Ui), {}, Du({}, ei, {
            from: ii[ei],
            jH: 0,
            to: ui[ei]
          }))
        }), {}),
        Pi = -1,
        Di = function() {
          return null
        };
      return Di = Ui.isStepper ? function(ei) {
          li || (li = ei);
          var Wi = (ei - li) / Ui.dt;
          Si = du(Ui, Si, Wi), Ri(Pu(Pu(Pu({}, ii), ui), Bi((function(ii, ui) {
            return ui.from
          }), Si))), li = ei, Object.values(Si).filter(Yu).length && (Pi = requestAnimationFrame(Di))
        } : function(Wi) {
          Gi || (Gi = Wi);
          var mi = (Wi - Gi) / ei,
            li = Bi((function(ii, ui) {
              return zu.apply(void 0, vu(ui).concat([Ui(mi)]))
            }), vi);
          if (Ri(Pu(Pu(Pu({}, ii), ui), li)), mi < 1) Pi = requestAnimationFrame(Di);
          else {
            var Ii = Bi((function(ii, ui) {
              return zu.apply(void 0, vu(ui).concat([Ui(1)]))
            }), vi);
            Ri(Pu(Pu(Pu({}, ii), ui), Ii))
          }
        },
        function() {
          return requestAnimationFrame(Di),
            function() {
              cancelAnimationFrame(Pi)
            }
        }
    };

    function Ou(ii) {
      return Ou = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Ou(ii)
    }
    var tu = ["children", "NS", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function Tu(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui, ei, Ri = {},
          Wi = Object.keys(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || (Ri[Ui] = ii[Ui]);
        return Ri
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }

    function qu(ii) {
      return function(ii) {
        if (Array.isArray(ii)) return hu(ii)
      }(ii) || function(ii) {
        if ("undefined" !== typeof Symbol && null != ii[Symbol.iterator] || null != ii["@@iterator"]) return Array.from(ii)
      }(ii) || function(ii, ui) {
        if (!ii) return;
        if ("string" === typeof ii) return hu(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        "Object" === Ui && ii.constructor && (Ui = ii.constructor.name);
        if ("Map" === Ui || "Set" === Ui) return Array.from(ii);
        if ("Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui)) return hu(ii, ui)
      }(ii) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hu(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }

    function gu(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function ru(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? gu(Object(Ui), !0).forEach((function(ui) {
          ku(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : gu(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function ku(ii, ui, Ui) {
      return (ui = nu(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function ju(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, nu(ei.key), ei)
      }
    }

    function nu(ii) {
      var ui = function(ii, ui) {
        if ("object" !== Ou(ii) || null === ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" !== Ou(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" === Ou(ui) ? ui : String(ui)
    }

    function Vu(ii, ui) {
      return Vu = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ii, ui) {
        return ii.__proto__ = ui, ii
      }, Vu(ii, ui)
    }

    function Hu(ii) {
      var ui = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (ii) {
          return !1
        }
      }();
      return function() {
        var Ui, ei = Nu(ii);
        if (ui) {
          var Ri = Nu(this).constructor;
          Ui = Reflect.construct(ei, arguments, Ri)
        } else Ui = ei.apply(this, arguments);
        return Eu(this, Ui)
      }
    }

    function Eu(ii, ui) {
      if (ui && ("object" === Ou(ui) || "function" === typeof ui)) return ui;
      if (void 0 !== ui) throw new TypeError("Derived constructors may only return object or undefined");
      return fu(ii)
    }

    function fu(ii) {
      if (void 0 === ii) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return ii
    }

    function Nu(ii) {
      return Nu = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ii) {
        return ii.__proto__ || Object.getPrototypeOf(ii)
      }, Nu(ii)
    }
    var yu = function(ii) {
      ! function(ii, ui) {
        if ("function" !== typeof ui && null !== ui) throw new TypeError("Super expression must either be null or a function");
        ii.prototype = Object.create(ui && ui.prototype, {
          constructor: {
            value: ii,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ii, "prototype", {
          writable: !1
        }), ui && Vu(ii, ui)
      }(mi, ii);
      var ui, Ui, Ri, Wi = Hu(mi);

      function mi(ii, ui) {
        var Ui;
        ! function(ii, ui) {
          if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
        }(this, mi);
        var ei = (Ui = Wi.call(this, ii, ui)).props,
          Ri = ei.isActive,
          li = ei.attributeName,
          Gi = ei.from,
          Ii = ei.to,
          vi = ei.steps,
          Si = ei.children,
          Pi = ei.duration;
        if (Ui.handleStyleChange = Ui.handleStyleChange.bind(fu(Ui)), Ui.changeStyle = Ui.changeStyle.bind(fu(Ui)), !Ri || Pi <= 0) return Ui.state = {
          style: {}
        }, "function" === typeof Si && (Ui.state = {
          style: Ii
        }), Eu(Ui);
        if (vi && vi.length) Ui.state = {
          style: vi[0].style
        };
        else if (Gi) {
          if ("function" === typeof Si) return Ui.state = {
            style: Gi
          }, Eu(Ui);
          Ui.state = {
            style: li ? ku({}, li, Gi) : Gi
          }
        } else Ui.state = {
          style: {}
        };
        return Ui
      }
      return ui = mi, (Ui = [{
        key: "componentDidMount",
        value: function() {
          var ii = this.props,
            ui = ii.isActive,
            Ui = ii.canBegin;
          this.mounted = !0, ui && Ui && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(ii) {
          var ui = this.props,
            Ui = ui.isActive,
            ei = ui.canBegin,
            Ri = ui.attributeName,
            Wi = ui.shouldReAnimate,
            mi = ui.to,
            li = ui.from,
            Gi = this.state.style;
          if (ei)
            if (Ui) {
              if (!(yi(ii.to, mi) && ii.canBegin && ii.isActive)) {
                var Ii = !ii.canBegin || !ii.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var vi = Ii || Wi ? li : ii.to;
                if (this.state && Gi) {
                  var Si = {
                    style: Ri ? ku({}, Ri, vi) : vi
                  };
                  (Ri && Gi[Ri] !== vi || !Ri && Gi !== vi) && this.setState(Si)
                }
                this.runAnimation(ru(ru({}, this.props), {}, {
                  from: vi,
                  NS: 0
                }))
              }
            } else {
              var Pi = {
                style: Ri ? ku({}, Ri, mi) : mi
              };
              this.state && Gi && (Ri && Gi[Ri] !== mi || !Ri && Gi !== mi) && this.setState(Pi)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var ii = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), ii && ii()
        }
      }, {
        key: "handleStyleChange",
        value: function(ii) {
          this.changeStyle(ii)
        }
      }, {
        key: "changeStyle",
        value: function(ii) {
          this.mounted && this.setState({
            style: ii
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(ii) {
          var ui = this,
            Ui = ii.from,
            ei = ii.to,
            Ri = ii.duration,
            Wi = ii.easing,
            mi = ii.NS,
            li = ii.onAnimationEnd,
            Gi = ii.onAnimationStart,
            Ii = su(Ui, ei, Gu(Wi), Ri, this.changeStyle);
          this.manager.start([Gi, mi, function() {
            ui.stopJSAnimation = Ii()
          }, Ri, li])
        }
      }, {
        key: "runStepAnimation",
        value: function(ii) {
          var ui = this,
            Ui = ii.steps,
            ei = ii.NS,
            Ri = ii.onAnimationStart,
            Wi = Ui[0],
            mi = Wi.style,
            li = Wi.duration,
            Gi = void 0 === li ? 0 : li;
          return this.manager.start([Ri].concat(qu(Ui.reduce((function(ii, ei, Ri) {
            if (0 === Ri) return ii;
            var Wi = ei.duration,
              mi = ei.easing,
              li = void 0 === mi ? "ease" : mi,
              Gi = ei.style,
              Ii = ei.properties,
              vi = ei.onAnimationEnd,
              Si = Ri > 0 ? Ui[Ri - 1] : ei,
              Pi = Ii || Object.keys(Gi);
            if ("function" === typeof li || "spring" === li) return [].concat(qu(ii), [ui.runJSAnimation.bind(ui, {
              from: Si.style,
              to: Gi,
              duration: Wi,
              easing: li
            }), Wi]);
            var Di = Li(Pi, Wi, li),
              Zi = ru(ru(ru({}, Si.style), Gi), {}, {
                transition: Di
              });
            return [].concat(qu(ii), [Zi, Wi, vi]).filter(wi)
          }), [mi, Math.max(Gi, ei)])), [ii.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(ii) {
          this.manager || (this.manager = ai());
          var ui = ii.NS,
            Ui = ii.duration,
            ei = ii.attributeName,
            Ri = ii.to,
            Wi = ii.easing,
            mi = ii.onAnimationStart,
            li = ii.onAnimationEnd,
            Gi = ii.steps,
            Ii = ii.children,
            vi = this.manager;
          if (this.unSubscribe = vi.subscribe(this.handleStyleChange), "function" !== typeof Wi && "function" !== typeof Ii && "spring" !== Wi)
            if (Gi.length > 1) this.runStepAnimation(ii);
            else {
              var Si = ei ? ku({}, ei, Ri) : Ri,
                Pi = Li(Object.keys(Si), Ui, Wi);
              vi.start([mi, ui, ru(ru({}, Si), {}, {
                transition: Pi
              }), Ui, li])
            }
          else this.runJSAnimation(ii)
        }
      }, {
        key: "render",
        value: function() {
          var ii = this.props,
            ui = ii.children,
            Ui = (ii.NS, ii.duration),
            Ri = (ii.attributeName, ii.easing, ii.isActive),
            Wi = (ii.steps, ii.from, ii.to, ii.canBegin, ii.onAnimationEnd, ii.shouldReAnimate, ii.onAnimationReStart, Tu(ii, tu)),
            mi = ei.Children.count(ui),
            li = this.state.style;
          if ("function" === typeof ui) return ui(li);
          if (!Ri || 0 === mi || Ui <= 0) return ui;
          var Gi = function(ii) {
            var ui = ii.props,
              Ui = ui.style,
              Ri = void 0 === Ui ? {} : Ui,
              mi = ui.className;
            return (0, ei.cloneElement)(ii, ru(ru({}, Wi), {}, {
              style: ru(ru({}, Ri), li),
              className: mi
            }))
          };
          return 1 === mi ? Gi(ei.Children.only(ui)) : ei.createElement("div", null, ei.Children.map(ui, (function(ii) {
            return Gi(ii)
          })))
        }
      }]) && ju(ui.prototype, Ui), Ri && ju(ui, Ri), Object.defineProperty(ui, "prototype", {
        writable: !1
      }), mi
    }(ei.PureComponent);
    yu.displayName = "Animate", yu.defaultProps = {
      NS: 0,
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
    }, yu.propTypes = {
      from: Wi().oneOfType([Wi().object, Wi().string]),
      to: Wi().oneOfType([Wi().object, Wi().string]),
      attributeName: Wi().string,
      duration: Wi().number,
      NS: Wi().number,
      easing: Wi().oneOfType([Wi().string, Wi().func]),
      steps: Wi().arrayOf(Wi().shape({
        duration: Wi().number.isRequired,
        style: Wi().object.isRequired,
        easing: Wi().oneOfType([Wi().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), Wi().func]),
        properties: Wi().arrayOf("string"),
        onAnimationEnd: Wi().func
      })),
      children: Wi().oneOfType([Wi().node, Wi().func]),
      isActive: Wi().bool,
      canBegin: Wi().bool,
      onAnimationEnd: Wi().func,
      shouldReAnimate: Wi().bool,
      onAnimationStart: Wi().func,
      onAnimationReStart: Wi().func
    };
    const Ku = yu
  },
  9698: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Fi
    });
    var ei, Ri = Ui(80),
      Wi = Ui(8421),
      mi = Ui(9450),
      li = Ui(8590),
      Gi = Ui.n(li),
      Ii = Ui(9492),
      vi = Ui.n(Ii),
      Si = Ui(8760),
      Pi = Ui.n(Si),
      Di = Ui(8515),
      Zi = Ui.n(Di),
      Xi = Ui(9533),
      Qi = Ui.n(Xi),
      zi = Ui(9695),
      Yi = Ui(9434),
      di = Ui(9300),
      si = Ui(9615),
      Oi = Ui(9307),
      ti = Ui(8501),
      Ti = Ui(9471),
      qi = Ui(8774),
      gi = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      ri = ["key"];

    function ki(ii) {
      return ki = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, ki(ii)
    }

    function ji(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if (Object.prototype.hasOwnProperty.call(ii, ei)) {
            if (ui.indexOf(ei) >= 0) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }

    function ni() {
      return ni = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, ni.apply(this, arguments)
    }

    function Vi(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Hi(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Vi(Object(Ui), !0).forEach((function(ui) {
          ci(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Vi(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function Ei(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, oi(ei.key), ei)
      }
    }

    function fi(ii, ui, Ui) {
      return ui = yi(ui),
        function(ii, ui) {
          if (ui && ("object" === ki(ui) || "function" === typeof ui)) return ui;
          if (void 0 !== ui) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ii) {
            if (void 0 === ii) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ii
          }(ii)
        }(ii, Ni() ? Reflect.construct(ui, Ui || [], yi(ii).constructor) : ui.apply(ii, Ui))
    }

    function Ni() {
      try {
        var ii = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ii) {}
      return (Ni = function() {
        return !!ii
      })()
    }

    function yi(ii) {
      return yi = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ii) {
        return ii.__proto__ || Object.getPrototypeOf(ii)
      }, yi(ii)
    }

    function Ki(ii, ui) {
      return Ki = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ii, ui) {
        return ii.__proto__ = ui, ii
      }, Ki(ii, ui)
    }

    function ci(ii, ui, Ui) {
      return (ui = oi(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function oi(ii) {
      var ui = function(ii, ui) {
        if ("object" != ki(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != ki(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == ki(ui) ? ui : ui + ""
    }
    var Fi = function(ii) {
      function ui() {
        var ii;
        ! function(ii, ui) {
          if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
        }(this, ui);
        for (var Ui = arguments.length, ei = new Array(Ui), Ri = 0; Ri < Ui; Ri++) ei[Ri] = arguments[Ri];
        return ci(ii = fi(this, ui, [].concat(ei)), "state", {
          isAnimationFinished: !0
        }), ci(ii, "id", (0, ti.K)("recharts-area-")), ci(ii, "handleAnimationEnd", (function() {
          var ui = ii.props.onAnimationEnd;
          ii.setState({
            isAnimationFinished: !0
          }), Gi()(ui) && ui()
        })), ci(ii, "handleAnimationStart", (function() {
          var ui = ii.props.onAnimationStart;
          ii.setState({
            isAnimationFinished: !1
          }), Gi()(ui) && ui()
        })), ii
      }
      return function(ii, ui) {
        if ("function" !== typeof ui && null !== ui) throw new TypeError("Super expression must either be null or a function");
        ii.prototype = Object.create(ui && ui.prototype, {
          constructor: {
            value: ii,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ii, "prototype", {
          writable: !1
        }), ui && Ki(ii, ui)
      }(ui, ii), Ui = ui, ei = [{
        key: "renderDots",
        value: function(ii, Ui, ei) {
          var Wi = this.props.isAnimationActive,
            mi = this.state.isAnimationFinished;
          if (Wi && !mi) return null;
          var li = this.props,
            Gi = li.dot,
            Ii = li.points,
            vi = li.dataKey,
            Si = (0, qi.e)(this.props, !1),
            Pi = (0, qi.e)(Gi, !0),
            Di = Ii.map((function(ii, Ui) {
              var ei = Hi(Hi(Hi({
                key: "dot-".concat(Ui),
                r: 3
              }, Si), Pi), {}, {
                index: Ui,
                cx: ii.x,
                cy: ii.y,
                dataKey: vi,
                value: ii.value,
                payload: ii.payload,
                points: Ii
              });
              return ui.renderDotItem(Gi, ei)
            })),
            Zi = {
              clipPath: ii ? "url(#clipPath-".concat(Ui ? "" : "dots-").concat(ei, ")") : null
            };
          return Ri.createElement(di.d, ni({
            className: "recharts-area-dots"
          }, Zi), Di)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(ii) {
          var ui = this.props,
            Ui = ui.baseLine,
            ei = ui.points,
            Wi = ui.strokeWidth,
            mi = ei[0].x,
            li = ei[ei.length - 1].x,
            Gi = ii * Math.abs(mi - li),
            Ii = vi()(ei.map((function(ii) {
              return ii.y || 0
            })));
          return (0, ti.E)(Ui) && "number" === typeof Ui ? Ii = Math.max(Ui, Ii) : Ui && Array.isArray(Ui) && Ui.length && (Ii = Math.max(vi()(Ui.map((function(ii) {
            return ii.y || 0
          }))), Ii)), (0, ti.E)(Ii) ? Ri.createElement("rect", {
            x: mi < li ? mi : mi - Gi,
            y: 0,
            width: Gi,
            height: Math.floor(Ii + (Wi ? parseInt("".concat(Wi), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(ii) {
          var ui = this.props,
            Ui = ui.baseLine,
            ei = ui.points,
            Wi = ui.strokeWidth,
            mi = ei[0].y,
            li = ei[ei.length - 1].y,
            Gi = ii * Math.abs(mi - li),
            Ii = vi()(ei.map((function(ii) {
              return ii.x || 0
            })));
          return (0, ti.E)(Ui) && "number" === typeof Ui ? Ii = Math.max(Ui, Ii) : Ui && Array.isArray(Ui) && Ui.length && (Ii = Math.max(vi()(Ui.map((function(ii) {
            return ii.x || 0
          }))), Ii)), (0, ti.E)(Ii) ? Ri.createElement("rect", {
            x: 0,
            y: mi < li ? mi : mi - Gi,
            width: Ii + (Wi ? parseInt("".concat(Wi), 10) : 1),
            height: Math.floor(Gi)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(ii) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(ii) : this.renderHorizontalRect(ii)
        }
      }, {
        key: "renderAreaStatically",
        value: function(ii, ui, Ui, ei) {
          var Wi = this.props,
            mi = Wi.layout,
            li = Wi.type,
            Gi = Wi.stroke,
            Ii = Wi.connectNulls,
            vi = Wi.isRange,
            Si = (Wi.ref, ji(Wi, gi));
          return Ri.createElement(di.d, {
            clipPath: Ui ? "url(#clipPath-".concat(ei, ")") : null
          }, Ri.createElement(zi.b, ni({}, (0, qi.e)(Si, !0), {
            points: ii,
            connectNulls: Ii,
            type: li,
            baseLine: ui,
            layout: mi,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== Gi && Ri.createElement(zi.b, ni({}, (0, qi.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: mi,
            type: li,
            connectNulls: Ii,
            fill: "none",
            points: ii
          })), "none" !== Gi && vi && Ri.createElement(zi.b, ni({}, (0, qi.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: mi,
            type: li,
            connectNulls: Ii,
            fill: "none",
            points: ui
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(ii, ui) {
          var Ui = this,
            ei = this.props,
            Wi = ei.points,
            li = ei.baseLine,
            Gi = ei.isAnimationActive,
            Ii = ei.animationBegin,
            vi = ei.animationDuration,
            Si = ei.animationEasing,
            Di = ei.animationId,
            Xi = this.state,
            Qi = Xi.prevPoints,
            zi = Xi.prevBaseLine;
          return Ri.createElement(mi.d, {
            NS: Ii,
            duration: vi,
            isActive: Gi,
            easing: Si,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(Di),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(ei) {
            var mi = ei.t;
            if (Qi) {
              var Gi, Ii = Qi.length / Wi.length,
                vi = Wi.map((function(ii, ui) {
                  var Ui = Math.floor(ui * Ii);
                  if (Qi[Ui]) {
                    var ei = Qi[Ui],
                      Ri = (0, ti.w)(ei.x, ii.x),
                      Wi = (0, ti.w)(ei.y, ii.y);
                    return Hi(Hi({}, ii), {}, {
                      x: Ri(mi),
                      y: Wi(mi)
                    })
                  }
                  return ii
                }));
              return Gi = (0, ti.E)(li) && "number" === typeof li ? (0, ti.w)(zi, li)(mi) : Pi()(li) || Zi()(li) ? (0, ti.w)(zi, 0)(mi) : li.map((function(ii, ui) {
                var Ui = Math.floor(ui * Ii);
                if (zi[Ui]) {
                  var ei = zi[Ui],
                    Ri = (0, ti.w)(ei.x, ii.x),
                    Wi = (0, ti.w)(ei.y, ii.y);
                  return Hi(Hi({}, ii), {}, {
                    x: Ri(mi),
                    y: Wi(mi)
                  })
                }
                return ii
              })), Ui.renderAreaStatically(vi, Gi, ii, ui)
            }
            return Ri.createElement(di.d, null, Ri.createElement("defs", null, Ri.createElement("clipPath", {
              id: "animationClipPath-".concat(ui)
            }, Ui.renderClipRect(mi))), Ri.createElement(di.d, {
              clipPath: "url(#animationClipPath-".concat(ui, ")")
            }, Ui.renderAreaStatically(Wi, li, ii, ui)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(ii, ui) {
          var Ui = this.props,
            ei = Ui.points,
            Ri = Ui.baseLine,
            Wi = Ui.isAnimationActive,
            mi = this.state,
            li = mi.prevPoints,
            Gi = mi.prevBaseLine,
            Ii = mi.totalLength;
          return Wi && ei && ei.length && (!li && Ii > 0 || !Qi()(li, ei) || !Qi()(Gi, Ri)) ? this.renderAreaWithAnimation(ii, ui) : this.renderAreaStatically(ei, Ri, ii, ui)
        }
      }, {
        key: "render",
        value: function() {
          var ii, ui = this.props,
            Ui = ui.hide,
            ei = ui.dot,
            mi = ui.points,
            li = ui.className,
            Gi = ui.top,
            Ii = ui.left,
            vi = ui.xAxis,
            Si = ui.yAxis,
            Di = ui.width,
            Zi = ui.height,
            Xi = ui.isAnimationActive,
            Qi = ui.id;
          if (Ui || !mi || !mi.length) return null;
          var zi = this.state.isAnimationFinished,
            Yi = 1 === mi.length,
            Oi = (0, Wi.c)("recharts-area", li),
            ti = vi && vi.allowDataOverflow,
            Ti = Si && Si.allowDataOverflow,
            gi = ti || Ti,
            ri = Pi()(Qi) ? this.id : Qi,
            ki = null !== (ii = (0, qi.e)(ei, !1)) && void 0 !== ii ? ii : {
              r: 3,
              strokeWidth: 2
            },
            ji = ki.r,
            ni = void 0 === ji ? 3 : ji,
            Vi = ki.strokeWidth,
            Hi = void 0 === Vi ? 2 : Vi,
            Ei = ((0, qi.s)(ei) ? ei : {}).clipDot,
            fi = void 0 === Ei || Ei,
            Ni = 2 * ni + Hi;
          return Ri.createElement(di.d, {
            className: Oi
          }, ti || Ti ? Ri.createElement("defs", null, Ri.createElement("clipPath", {
            id: "clipPath-".concat(ri)
          }, Ri.createElement("rect", {
            x: ti ? Ii : Ii - Di / 2,
            y: Ti ? Gi : Gi - Zi / 2,
            width: ti ? Di : 2 * Di,
            height: Ti ? Zi : 2 * Zi
          })), !fi && Ri.createElement("clipPath", {
            id: "clipPath-dots-".concat(ri)
          }, Ri.createElement("rect", {
            x: Ii - Ni / 2,
            y: Gi - Ni / 2,
            width: Di + Ni,
            height: Zi + Ni
          }))) : null, Yi ? null : this.renderArea(gi, ri), (ei || Yi) && this.renderDots(gi, fi, ri), (!Xi || zi) && si.b.renderCallByParent(this.props, mi))
        }
      }], li = [{
        key: "getDerivedStateFromProps",
        value: function(ii, ui) {
          return ii.animationId !== ui.prevAnimationId ? {
            prevAnimationId: ii.animationId,
            curPoints: ii.points,
            curBaseLine: ii.baseLine,
            prevPoints: ui.curPoints,
            prevBaseLine: ui.curBaseLine
          } : ii.points !== ui.curPoints || ii.baseLine !== ui.curBaseLine ? {
            curPoints: ii.points,
            curBaseLine: ii.baseLine
          } : null
        }
      }], ei && Ei(Ui.prototype, ei), li && Ei(Ui, li), Object.defineProperty(Ui, "prototype", {
        writable: !1
      }), Ui;
      var Ui, ei, li
    }(Ri.PureComponent);
    ei = Fi, ci(Fi, "displayName", "Area"), ci(Fi, "defaultProps", {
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
      isAnimationActive: !Oi.e.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), ci(Fi, "getBaseValue", (function(ii, ui, Ui, ei) {
      var Ri = ii.layout,
        Wi = ii.baseValue,
        mi = ui.props.baseValue,
        li = null !== mi && void 0 !== mi ? mi : Wi;
      if ((0, ti.E)(li) && "number" === typeof li) return li;
      var Gi = "horizontal" === Ri ? ei : Ui,
        Ii = Gi.scale.domain();
      if ("number" === Gi.type) {
        var vi = Math.max(Ii[0], Ii[1]),
          Si = Math.min(Ii[0], Ii[1]);
        return "dataMin" === li ? Si : "dataMax" === li || vi < 0 ? vi : Math.max(Math.min(Ii[0], Ii[1]), 0)
      }
      return "dataMin" === li ? Ii[0] : "dataMax" === li ? Ii[1] : Ii[0]
    })), ci(Fi, "getComposedData", (function(ii) {
      var ui, Ui = ii.props,
        Ri = ii.item,
        Wi = ii.xAxis,
        mi = ii.yAxis,
        li = ii.xAxisTicks,
        Gi = ii.yAxisTicks,
        Ii = ii.bandSize,
        vi = ii.dataKey,
        Si = ii.stackedData,
        Pi = ii.dataStartIndex,
        Di = ii.displayedData,
        Zi = ii.offset,
        Xi = Ui.layout,
        Qi = Si && Si.length,
        zi = ei.getBaseValue(Ui, Ri, Wi, mi),
        Yi = "horizontal" === Xi,
        di = !1,
        si = Di.map((function(ii, ui) {
          var Ui;
          Qi ? Ui = Si[Pi + ui] : (Ui = (0, Ti.hb)(ii, vi), Array.isArray(Ui) ? di = !0 : Ui = [zi, Ui]);
          var ei = null == Ui[1] || Qi && null == (0, Ti.hb)(ii, vi);
          return Yi ? {
            x: (0, Ti.E)({
              axis: Wi,
              ticks: li,
              bandSize: Ii,
              entry: ii,
              index: ui
            }),
            y: ei ? null : mi.scale(Ui[1]),
            value: Ui,
            payload: ii
          } : {
            x: ei ? null : Wi.scale(Ui[1]),
            y: (0, Ti.E)({
              axis: mi,
              ticks: Gi,
              bandSize: Ii,
              entry: ii,
              index: ui
            }),
            value: Ui,
            payload: ii
          }
        }));
      return ui = Qi || di ? si.map((function(ii) {
        var ui = Array.isArray(ii.value) ? ii.value[0] : null;
        return Yi ? {
          x: ii.x,
          y: null != ui && null != ii.y ? mi.scale(ui) : null
        } : {
          x: null != ui ? Wi.scale(ui) : null,
          y: ii.y
        }
      })) : Yi ? mi.scale(zi) : Wi.scale(zi), Hi({
        points: si,
        baseLine: ui,
        layout: Xi,
        isRange: di
      }, Zi)
    })), ci(Fi, "renderDotItem", (function(ii, ui) {
      var Ui;
      if (Ri.isValidElement(ii)) Ui = Ri.cloneElement(ii, ui);
      else if (Gi()(ii)) Ui = ii(ui);
      else {
        var ei = (0, Wi.c)("recharts-area-dot", "boolean" !== typeof ii ? ii.className : ""),
          mi = ui.key,
          li = ji(ui, ri);
        Ui = Ri.createElement(Yi.e, ni({}, li, {
          key: mi,
          className: ei
        }))
      }
      return Ui
    }))
  },
  9604: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => bi
    });
    var ei = Ui(80),
      Ri = Ui(8421),
      Wi = Ui(9450),
      mi = Ui(9533),
      li = Ui.n(mi),
      Gi = Ui(8760),
      Ii = Ui.n(Gi),
      vi = Ui(9300),
      Si = Ui(9548),
      Pi = Ui(9611),
      Di = Ui(9615),
      Zi = Ui(8501),
      Xi = Ui(8774),
      Qi = Ui(9307),
      zi = Ui(9471),
      Yi = Ui(8793),
      di = Ui(9289),
      si = Ui(9629),
      Oi = ["x", "y"];

    function ti(ii) {
      return ti = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, ti(ii)
    }

    function Ti() {
      return Ti = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, Ti.apply(this, arguments)
    }

    function qi(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function gi(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? qi(Object(Ui), !0).forEach((function(ui) {
          ri(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : qi(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function ri(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != ti(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != ti(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == ti(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function ki(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if (Object.prototype.hasOwnProperty.call(ii, ei)) {
            if (ui.indexOf(ei) >= 0) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }

    function ji(ii, ui) {
      var Ui = ii.x,
        ei = ii.y,
        Ri = ki(ii, Oi),
        Wi = "".concat(Ui),
        mi = parseInt(Wi, 10),
        li = "".concat(ei),
        Gi = parseInt(li, 10),
        Ii = "".concat(ui.height || Ri.height),
        vi = parseInt(Ii, 10),
        Si = "".concat(ui.width || Ri.width),
        Pi = parseInt(Si, 10);
      return gi(gi(gi(gi(gi({}, ui), Ri), mi ? {
        x: mi
      } : {}), Gi ? {
        y: Gi
      } : {}), {}, {
        height: vi,
        width: Pi,
        name: ui.name,
        radius: ui.radius
      })
    }

    function ni(ii) {
      return ei.createElement(si.c, Ti({
        shapeType: "rectangle",
        propTransformer: ji,
        activeClassName: "recharts-active-bar"
      }, ii))
    }
    var Vi, Hi = ["value", "background"];

    function Ei(ii) {
      return Ei = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Ei(ii)
    }

    function fi(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if (Object.prototype.hasOwnProperty.call(ii, ei)) {
            if (ui.indexOf(ei) >= 0) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }

    function Ni() {
      return Ni = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, Ni.apply(this, arguments)
    }

    function yi(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Ki(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? yi(Object(Ui), !0).forEach((function(ui) {
          Ai(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : yi(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function ci(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, Mi(ei.key), ei)
      }
    }

    function oi(ii, ui, Ui) {
      return ui = xi(ui),
        function(ii, ui) {
          if (ui && ("object" === Ei(ui) || "function" === typeof ui)) return ui;
          if (void 0 !== ui) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ii) {
            if (void 0 === ii) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ii
          }(ii)
        }(ii, Fi() ? Reflect.construct(ui, Ui || [], xi(ii).constructor) : ui.apply(ii, Ui))
    }

    function Fi() {
      try {
        var ii = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ii) {}
      return (Fi = function() {
        return !!ii
      })()
    }

    function xi(ii) {
      return xi = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ii) {
        return ii.__proto__ || Object.getPrototypeOf(ii)
      }, xi(ii)
    }

    function ai(ii, ui) {
      return ai = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ii, ui) {
        return ii.__proto__ = ui, ii
      }, ai(ii, ui)
    }

    function Ai(ii, ui, Ui) {
      return (ui = Mi(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function Mi(ii) {
      var ui = function(ii, ui) {
        if ("object" != Ei(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != Ei(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == Ei(ui) ? ui : ui + ""
    }
    var bi = function(ii) {
      function ui() {
        var ii;
        ! function(ii, ui) {
          if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
        }(this, ui);
        for (var Ui = arguments.length, ei = new Array(Ui), Ri = 0; Ri < Ui; Ri++) ei[Ri] = arguments[Ri];
        return Ai(ii = oi(this, ui, [].concat(ei)), "state", {
          isAnimationFinished: !1
        }), Ai(ii, "id", (0, Zi.K)("recharts-bar-")), Ai(ii, "handleAnimationEnd", (function() {
          var ui = ii.props.onAnimationEnd;
          ii.setState({
            isAnimationFinished: !0
          }), ui && ui()
        })), Ai(ii, "handleAnimationStart", (function() {
          var ui = ii.props.onAnimationStart;
          ii.setState({
            isAnimationFinished: !1
          }), ui && ui()
        })), ii
      }
      return function(ii, ui) {
        if ("function" !== typeof ui && null !== ui) throw new TypeError("Super expression must either be null or a function");
        ii.prototype = Object.create(ui && ui.prototype, {
          constructor: {
            value: ii,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ii, "prototype", {
          writable: !1
        }), ui && ai(ii, ui)
      }(ui, ii), Ui = ui, mi = [{
        key: "renderRectanglesStatically",
        value: function(ii) {
          var ui = this,
            Ui = this.props,
            Ri = Ui.shape,
            Wi = Ui.dataKey,
            mi = Ui.activeIndex,
            li = Ui.activeBar,
            Gi = (0, Xi.e)(this.props, !1);
          return ii && ii.map((function(ii, Ui) {
            var Ii = Ui === mi,
              Si = Ii ? li : Ri,
              Pi = Ki(Ki(Ki({}, Gi), ii), {}, {
                isActive: Ii,
                option: Si,
                index: Ui,
                dataKey: Wi,
                onAnimationStart: ui.handleAnimationStart,
                onAnimationEnd: ui.handleAnimationEnd
              });
            return ei.createElement(vi.d, Ni({
              className: "recharts-bar-rectangle"
            }, (0, Yi.s)(ui.props, ii, Ui), {
              key: "rectangle-".concat(null === ii || void 0 === ii ? void 0 : ii.x, "-").concat(null === ii || void 0 === ii ? void 0 : ii.y, "-").concat(null === ii || void 0 === ii ? void 0 : ii.value, "-").concat(Ui)
            }), ei.createElement(ni, Pi))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var ii = this,
            ui = this.props,
            Ui = ui.data,
            Ri = ui.layout,
            mi = ui.isAnimationActive,
            li = ui.animationBegin,
            Gi = ui.animationDuration,
            Ii = ui.animationEasing,
            Si = ui.animationId,
            Pi = this.state.prevData;
          return ei.createElement(Wi.d, {
            NS: li,
            duration: Gi,
            isActive: mi,
            easing: Ii,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(Si),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(ui) {
            var Wi = ui.t,
              mi = Ui.map((function(ii, ui) {
                var Ui = Pi && Pi[ui];
                if (Ui) {
                  var ei = (0, Zi.w)(Ui.x, ii.x),
                    mi = (0, Zi.w)(Ui.y, ii.y),
                    li = (0, Zi.w)(Ui.width, ii.width),
                    Gi = (0, Zi.w)(Ui.height, ii.height);
                  return Ki(Ki({}, ii), {}, {
                    x: ei(Wi),
                    y: mi(Wi),
                    width: li(Wi),
                    height: Gi(Wi)
                  })
                }
                if ("horizontal" === Ri) {
                  var Ii = (0, Zi.w)(0, ii.height)(Wi);
                  return Ki(Ki({}, ii), {}, {
                    y: ii.y + ii.height - Ii,
                    height: Ii
                  })
                }
                var vi = (0, Zi.w)(0, ii.width)(Wi);
                return Ki(Ki({}, ii), {}, {
                  width: vi
                })
              }));
            return ei.createElement(vi.d, null, ii.renderRectanglesStatically(mi))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var ii = this.props,
            ui = ii.data,
            Ui = ii.isAnimationActive,
            ei = this.state.prevData;
          return !(Ui && ui && ui.length) || ei && li()(ei, ui) ? this.renderRectanglesStatically(ui) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var ii = this,
            ui = this.props,
            Ui = ui.data,
            Ri = ui.dataKey,
            Wi = ui.activeIndex,
            mi = (0, Xi.e)(this.props.background, !1);
          return Ui.map((function(ui, Ui) {
            ui.value;
            var li = ui.background,
              Gi = fi(ui, Hi);
            if (!li) return null;
            var Ii = Ki(Ki(Ki(Ki(Ki({}, Gi), {}, {
              fill: "#eee"
            }, li), mi), (0, Yi.s)(ii.props, ui, Ui)), {}, {
              onAnimationStart: ii.handleAnimationStart,
              onAnimationEnd: ii.handleAnimationEnd,
              dataKey: Ri,
              index: Ui,
              className: "recharts-bar-background-rectangle"
            });
            return ei.createElement(ni, Ni({
              key: "background-bar-".concat(Ui),
              option: ii.props.background,
              isActive: Ui === Wi
            }, Ii))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(ii, ui) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var Ui = this.props,
            Ri = Ui.data,
            Wi = Ui.xAxis,
            mi = Ui.yAxis,
            li = Ui.layout,
            Gi = Ui.children,
            Ii = (0, Xi.i)(Gi, Si.e);
          if (!Ii) return null;
          var Pi = "vertical" === li ? Ri[0].height / 2 : Ri[0].width / 2,
            Di = function(ii, ui) {
              var Ui = Array.isArray(ii.value) ? ii.value[1] : ii.value;
              return {
                x: ii.x,
                y: ii.y,
                value: Ui,
                errorVal: (0, zi.hb)(ii, ui)
              }
            },
            Zi = {
              clipPath: ii ? "url(#clipPath-".concat(ui, ")") : null
            };
          return ei.createElement(vi.d, Zi, Ii.map((function(ii) {
            return ei.cloneElement(ii, {
              key: "error-bar-".concat(ui, "-").concat(ii.props.dataKey),
              data: Ri,
              xAxis: Wi,
              yAxis: mi,
              layout: li,
              offset: Pi,
              dataPointFormatter: Di
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var ii = this.props,
            ui = ii.hide,
            Ui = ii.data,
            Wi = ii.className,
            mi = ii.xAxis,
            li = ii.yAxis,
            Gi = ii.left,
            Si = ii.top,
            Pi = ii.width,
            Zi = ii.height,
            Xi = ii.isAnimationActive,
            Qi = ii.background,
            zi = ii.id;
          if (ui || !Ui || !Ui.length) return null;
          var Yi = this.state.isAnimationFinished,
            di = (0, Ri.c)("recharts-bar", Wi),
            si = mi && mi.allowDataOverflow,
            Oi = li && li.allowDataOverflow,
            ti = si || Oi,
            Ti = Ii()(zi) ? this.id : zi;
          return ei.createElement(vi.d, {
            className: di
          }, si || Oi ? ei.createElement("defs", null, ei.createElement("clipPath", {
            id: "clipPath-".concat(Ti)
          }, ei.createElement("rect", {
            x: si ? Gi : Gi - Pi / 2,
            y: Oi ? Si : Si - Zi / 2,
            width: si ? Pi : 2 * Pi,
            height: Oi ? Zi : 2 * Zi
          }))) : null, ei.createElement(vi.d, {
            className: "recharts-bar-rectangles",
            clipPath: ti ? "url(#clipPath-".concat(Ti, ")") : null
          }, Qi ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(ti, Ti), (!Xi || Yi) && Di.b.renderCallByParent(this.props, Ui))
        }
      }], Gi = [{
        key: "getDerivedStateFromProps",
        value: function(ii, ui) {
          return ii.animationId !== ui.prevAnimationId ? {
            prevAnimationId: ii.animationId,
            curData: ii.data,
            prevData: ui.curData
          } : ii.data !== ui.curData ? {
            curData: ii.data
          } : null
        }
      }], mi && ci(Ui.prototype, mi), Gi && ci(Ui, Gi), Object.defineProperty(Ui, "prototype", {
        writable: !1
      }), Ui;
      var Ui, mi, Gi
    }(ei.PureComponent);
    Vi = bi, Ai(bi, "displayName", "Bar"), Ai(bi, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !Qi.e.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), Ai(bi, "getComposedData", (function(ii) {
      var ui = ii.props,
        Ui = ii.item,
        ei = ii.barPosition,
        Ri = ii.bandSize,
        Wi = ii.xAxis,
        mi = ii.yAxis,
        li = ii.xAxisTicks,
        Gi = ii.yAxisTicks,
        Ii = ii.stackedData,
        vi = ii.dataStartIndex,
        Si = ii.displayedData,
        Di = ii.offset,
        Qi = (0, zi.m)(ei, Ui);
      if (!Qi) return null;
      var Yi = ui.layout,
        si = Ui.type.defaultProps,
        Oi = void 0 !== si ? Ki(Ki({}, si), Ui.props) : Ui.props,
        ti = Oi.dataKey,
        Ti = Oi.children,
        qi = Oi.minPointSize,
        gi = "horizontal" === Yi ? mi : Wi,
        ri = Ii ? gi.scale.domain() : null,
        ki = (0, zi.y)({
          numericAxis: gi
        }),
        ji = (0, Xi.i)(Ti, Pi.d),
        ni = Si.map((function(ii, ui) {
          var ei, Si, Pi, Di, Xi, si;
          Ii ? ei = (0, zi.rb)(Ii[vi + ui], ri) : (ei = (0, zi.hb)(ii, ti), Array.isArray(ei) || (ei = [ki, ei]));
          var Oi = function(ii) {
            var ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(Ui, ei) {
              if ("number" === typeof ii) return ii;
              var Ri = (0, Zi.E)(Ui) || (0, Zi.y)(Ui);
              return Ri ? ii(Ui, ei) : (Ri || (0, di.d)(!1), ui)
            }
          }(qi, Vi.defaultProps.minPointSize)(ei[1], ui);
          if ("horizontal" === Yi) {
            var Ti, gi = [mi.scale(ei[0]), mi.scale(ei[1])],
              ni = gi[0],
              Hi = gi[1];
            Si = (0, zi.B)({
              axis: Wi,
              ticks: li,
              bandSize: Ri,
              offset: Qi.offset,
              entry: ii,
              index: ui
            }), Pi = null !== (Ti = null !== Hi && void 0 !== Hi ? Hi : ni) && void 0 !== Ti ? Ti : void 0, Di = Qi.size;
            var Ei = ni - Hi;
            if (Xi = Number.isNaN(Ei) ? 0 : Ei, si = {
                x: Si,
                y: mi.y,
                width: Di,
                height: mi.height
              }, Math.abs(Oi) > 0 && Math.abs(Xi) < Math.abs(Oi)) {
              var fi = (0, Zi.J)(Xi || Oi) * (Math.abs(Oi) - Math.abs(Xi));
              Pi -= fi, Xi += fi
            }
          } else {
            var Ni = [Wi.scale(ei[0]), Wi.scale(ei[1])],
              yi = Ni[0],
              ci = Ni[1];
            if (Si = yi, Pi = (0, zi.B)({
                axis: mi,
                ticks: Gi,
                bandSize: Ri,
                offset: Qi.offset,
                entry: ii,
                index: ui
              }), Di = ci - yi, Xi = Qi.size, si = {
                x: Wi.x,
                y: Pi,
                width: Wi.width,
                height: Xi
              }, Math.abs(Oi) > 0 && Math.abs(Di) < Math.abs(Oi)) Di += (0, Zi.J)(Di || Oi) * (Math.abs(Oi) - Math.abs(Di))
          }
          return Ki(Ki(Ki({}, ii), {}, {
            x: Si,
            y: Pi,
            width: Di,
            height: Xi,
            value: Ii ? ei : ei[1],
            payload: ii,
            background: si
          }, ji && ji[ui] && ji[ui].props), {}, {
            tooltipPayload: [(0, zi.gb)(Ui, ii)],
            tooltipPosition: {
              x: Si + Di / 2,
              y: Pi + Xi / 2
            }
          })
        }));
      return Ki({
        data: ni,
        layout: Yi
      }, Di)
    }))
  },
  9719: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ei
    });
    var ei = Ui(80),
      Ri = Ui(8590),
      Wi = Ui.n(Ri),
      mi = Ui(8528),
      li = Ui.n(mi),
      Gi = Ui(8421),
      Ii = Ui(8786),
      vi = Ui(9300),
      Si = Ui(9455),
      Pi = Ui(9559),
      Di = Ui(8501),
      Zi = Ui(8793),
      Xi = Ui(8774),
      Qi = Ui(9722),
      zi = ["viewBox"],
      Yi = ["viewBox"],
      di = ["ticks"];

    function si(ii) {
      return si = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, si(ii)
    }

    function Oi() {
      return Oi = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, Oi.apply(this, arguments)
    }

    function ti(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Ti(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? ti(Object(Ui), !0).forEach((function(ui) {
          Vi(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : ti(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function qi(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if (Object.prototype.hasOwnProperty.call(ii, ei)) {
            if (ui.indexOf(ei) >= 0) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }

    function gi(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, Hi(ei.key), ei)
      }
    }

    function ri(ii, ui, Ui) {
      return ui = ji(ui),
        function(ii, ui) {
          if (ui && ("object" === si(ui) || "function" === typeof ui)) return ui;
          if (void 0 !== ui) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ii) {
            if (void 0 === ii) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ii
          }(ii)
        }(ii, ki() ? Reflect.construct(ui, Ui || [], ji(ii).constructor) : ui.apply(ii, Ui))
    }

    function ki() {
      try {
        var ii = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ii) {}
      return (ki = function() {
        return !!ii
      })()
    }

    function ji(ii) {
      return ji = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ii) {
        return ii.__proto__ || Object.getPrototypeOf(ii)
      }, ji(ii)
    }

    function ni(ii, ui) {
      return ni = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ii, ui) {
        return ii.__proto__ = ui, ii
      }, ni(ii, ui)
    }

    function Vi(ii, ui, Ui) {
      return (ui = Hi(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function Hi(ii) {
      var ui = function(ii, ui) {
        if ("object" != si(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != si(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == si(ui) ? ui : ui + ""
    }
    var Ei = function(ii) {
      function ui(ii) {
        var Ui;
        return function(ii, ui) {
          if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
        }(this, ui), (Ui = ri(this, ui, [ii])).state = {
          fontSize: "",
          letterSpacing: ""
        }, Ui
      }
      return function(ii, ui) {
        if ("function" !== typeof ui && null !== ui) throw new TypeError("Super expression must either be null or a function");
        ii.prototype = Object.create(ui && ui.prototype, {
          constructor: {
            value: ii,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ii, "prototype", {
          writable: !1
        }), ui && ni(ii, ui)
      }(ui, ii), Ui = ui, mi = [{
        key: "renderTickItem",
        value: function(ii, ui, Ui) {
          var Ri = (0, Gi.c)(ui.className, "recharts-cartesian-axis-tick-value");
          return ei.isValidElement(ii) ? ei.cloneElement(ii, Ti(Ti({}, ui), {}, {
            className: Ri
          })) : Wi()(ii) ? ii(Ti(Ti({}, ui), {}, {
            className: Ri
          })) : ei.createElement(Si.b, Oi({}, ui, {
            className: "recharts-cartesian-axis-tick-value"
          }), Ui)
        }
      }], (Ri = [{
        key: "shouldComponentUpdate",
        value: function(ii, ui) {
          var Ui = ii.viewBox,
            ei = qi(ii, zi),
            Ri = this.props,
            Wi = Ri.viewBox,
            mi = qi(Ri, Yi);
          return !(0, Ii.e)(Ui, Wi) || !(0, Ii.e)(ei, mi) || !(0, Ii.e)(ui, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var ii = this.layerReference;
          if (ii) {
            var ui = ii.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            ui && this.setState({
              fontSize: window.getComputedStyle(ui).fontSize,
              letterSpacing: window.getComputedStyle(ui).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(ii) {
          var ui, Ui, ei, Ri, Wi, mi, li = this.props,
            Gi = li.x,
            Ii = li.y,
            vi = li.width,
            Si = li.height,
            Pi = li.orientation,
            Zi = li.tickSize,
            Xi = li.mirror,
            Qi = li.tickMargin,
            zi = Xi ? -1 : 1,
            Yi = ii.tickSize || Zi,
            di = (0, Di.E)(ii.tickCoord) ? ii.tickCoord : ii.coordinate;
          switch (Pi) {
            case "top":
              ui = Ui = ii.coordinate, mi = (ei = (Ri = Ii + +!Xi * Si) - zi * Yi) - zi * Qi, Wi = di;
              break;
            case "left":
              ei = Ri = ii.coordinate, Wi = (ui = (Ui = Gi + +!Xi * vi) - zi * Yi) - zi * Qi, mi = di;
              break;
            case "right":
              ei = Ri = ii.coordinate, Wi = (ui = (Ui = Gi + +Xi * vi) + zi * Yi) + zi * Qi, mi = di;
              break;
            default:
              ui = Ui = ii.coordinate, mi = (ei = (Ri = Ii + +Xi * Si) + zi * Yi) + zi * Qi, Wi = di
          }
          return {
            line: {
              x1: ui,
              y1: ei,
              x2: Ui,
              y2: Ri
            },
            xS: {
              x: Wi,
              y: mi
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var ii, ui = this.props,
            Ui = ui.orientation,
            ei = ui.mirror;
          switch (Ui) {
            case "left":
              ii = ei ? "start" : "end";
              break;
            case "right":
              ii = ei ? "end" : "start";
              break;
            default:
              ii = "middle"
          }
          return ii
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var ii = this.props,
            ui = ii.orientation,
            Ui = ii.mirror,
            ei = "end";
          switch (ui) {
            case "left":
            case "right":
              ei = "middle";
              break;
            case "top":
              ei = Ui ? "start" : "end";
              break;
            default:
              ei = Ui ? "end" : "start"
          }
          return ei
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var ii = this.props,
            ui = ii.x,
            Ui = ii.y,
            Ri = ii.width,
            Wi = ii.height,
            mi = ii.orientation,
            Ii = ii.mirror,
            vi = ii.axisLine,
            Si = Ti(Ti(Ti({}, (0, Xi.e)(this.props, !1)), (0, Xi.e)(vi, !1)), {}, {
              fill: "none"
            });
          if ("top" === mi || "bottom" === mi) {
            var Pi = +("top" === mi && !Ii || "bottom" === mi && Ii);
            Si = Ti(Ti({}, Si), {}, {
              x1: ui,
              y1: Ui + Pi * Wi,
              x2: ui + Ri,
              y2: Ui + Pi * Wi
            })
          } else {
            var Di = +("left" === mi && !Ii || "right" === mi && Ii);
            Si = Ti(Ti({}, Si), {}, {
              x1: ui + Di * Ri,
              y1: Ui,
              x2: ui + Di * Ri,
              y2: Ui + Wi
            })
          }
          return ei.createElement("line", Oi({}, Si, {
            className: (0, Gi.c)("recharts-cartesian-axis-line", li()(vi, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(ii, Ui, Ri) {
          var mi = this,
            Ii = this.props,
            Si = Ii.tickLine,
            Pi = Ii.stroke,
            Di = Ii.xS,
            zi = Ii.tickFormatter,
            Yi = Ii.unit,
            di = (0, Qi.e)(Ti(Ti({}, this.props), {}, {
              ticks: ii
            }), Ui, Ri),
            si = this.getTickTextAnchor(),
            ti = this.getTickVerticalAnchor(),
            qi = (0, Xi.e)(this.props, !1),
            gi = (0, Xi.e)(Di, !1),
            ri = Ti(Ti({}, qi), {}, {
              fill: "none"
            }, (0, Xi.e)(Si, !1)),
            ki = di.map((function(ii, Ui) {
              var Ri = mi.getTickLineCoord(ii),
                Ii = Ri.line,
                Xi = Ri.xS,
                Qi = Ti(Ti(Ti(Ti({
                  textAnchor: si,
                  verticalAnchor: ti
                }, qi), {}, {
                  stroke: "none",
                  fill: Pi
                }, gi), Xi), {}, {
                  index: Ui,
                  payload: ii,
                  visibleTicksCount: di.length,
                  tickFormatter: zi
                });
              return ei.createElement(vi.d, Oi({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(ii.value, "-").concat(ii.coordinate, "-").concat(ii.tickCoord)
              }, (0, Zi.s)(mi.props, ii, Ui)), Si && ei.createElement("line", Oi({}, ri, Ii, {
                className: (0, Gi.c)("recharts-cartesian-axis-tick-line", li()(Si, "className"))
              })), Di && ui.renderTickItem(Di, Qi, "".concat(Wi()(zi) ? zi(ii.value, Ui) : ii.value).concat(Yi || "")))
            }));
          return ei.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, ki)
        }
      }, {
        key: "render",
        value: function() {
          var ii = this,
            ui = this.props,
            Ui = ui.axisLine,
            Ri = ui.width,
            mi = ui.height,
            li = ui.ticksGenerator,
            Ii = ui.className;
          if (ui.hide) return null;
          var Si = this.props,
            Di = Si.ticks,
            Zi = qi(Si, di),
            Xi = Di;
          return Wi()(li) && (Xi = Di && Di.length > 0 ? li(this.props) : li(Zi)), Ri <= 0 || mi <= 0 || !Xi || !Xi.length ? null : ei.createElement(vi.d, {
            className: (0, Gi.c)("recharts-cartesian-axis", Ii),
            ref: function(ui) {
              ii.layerReference = ui
            }
          }, Ui && this.renderAxisLine(), this.renderTicks(Xi, this.state.fontSize, this.state.letterSpacing), Pi.c.renderCallByParent(this.props))
        }
      }]) && gi(Ui.prototype, Ri), mi && gi(Ui, mi), Object.defineProperty(Ui, "prototype", {
        writable: !1
      }), Ui;
      var Ui, Ri, mi
    }(ei.Component);
    Vi(Ei, "displayName", "CartesianAxis"), Vi(Ei, "defaultProps", {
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
      xS: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  9728: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Vi
    });
    var ei = Ui(80),
      Ri = Ui(8590),
      Wi = Ui.n(Ri),
      mi = Ui(8769),
      li = Ui(8501),
      Gi = Ui(8774),
      Ii = Ui(9471),
      vi = Ui(9722),
      Si = Ui(9719),
      Pi = Ui(9674),
      Di = ["x1", "y1", "x2", "y2", "key"],
      Zi = ["offset"];

    function Xi(ii) {
      return Xi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Xi(ii)
    }

    function Qi(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function zi(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Qi(Object(Ui), !0).forEach((function(ui) {
          Yi(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Qi(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function Yi(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != Xi(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != Xi(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == Xi(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function di() {
      return di = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, di.apply(this, arguments)
    }

    function si(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if (Object.prototype.hasOwnProperty.call(ii, ei)) {
            if (ui.indexOf(ei) >= 0) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }
    var Oi = function(ii) {
      var ui = ii.fill;
      if (!ui || "none" === ui) return null;
      var Ui = ii.fillOpacity,
        Ri = ii.x,
        Wi = ii.y,
        mi = ii.width,
        li = ii.height,
        Gi = ii.ry;
      return ei.createElement("rect", {
        x: Ri,
        y: Wi,
        ry: Gi,
        width: mi,
        height: li,
        stroke: "none",
        fill: ui,
        fillOpacity: Ui,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function ti(ii, ui) {
      var Ui;
      if (ei.isValidElement(ii)) Ui = ei.cloneElement(ii, ui);
      else if (Wi()(ii)) Ui = ii(ui);
      else {
        var Ri = ui.x1,
          mi = ui.y1,
          li = ui.x2,
          Ii = ui.y2,
          vi = ui.key,
          Si = si(ui, Di),
          Pi = (0, Gi.e)(Si, !1),
          Xi = (Pi.offset, si(Pi, Zi));
        Ui = ei.createElement("line", di({}, Xi, {
          x1: Ri,
          y1: mi,
          x2: li,
          y2: Ii,
          fill: "none",
          key: vi
        }))
      }
      return Ui
    }

    function Ti(ii) {
      var ui = ii.x,
        Ui = ii.width,
        Ri = ii.horizontal,
        Wi = void 0 === Ri || Ri,
        mi = ii.horizontalPoints;
      if (!Wi || !mi || !mi.length) return null;
      var li = mi.map((function(ei, Ri) {
        var mi = zi(zi({}, ii), {}, {
          x1: ui,
          y1: ei,
          x2: ui + Ui,
          y2: ei,
          key: "line-".concat(Ri),
          index: Ri
        });
        return ti(Wi, mi)
      }));
      return ei.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, li)
    }

    function qi(ii) {
      var ui = ii.y,
        Ui = ii.height,
        Ri = ii.vertical,
        Wi = void 0 === Ri || Ri,
        mi = ii.verticalPoints;
      if (!Wi || !mi || !mi.length) return null;
      var li = mi.map((function(ei, Ri) {
        var mi = zi(zi({}, ii), {}, {
          x1: ei,
          y1: ui,
          x2: ei,
          y2: ui + Ui,
          key: "line-".concat(Ri),
          index: Ri
        });
        return ti(Wi, mi)
      }));
      return ei.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, li)
    }

    function gi(ii) {
      var ui = ii.horizontalFill,
        Ui = ii.fillOpacity,
        Ri = ii.x,
        Wi = ii.y,
        mi = ii.width,
        li = ii.height,
        Gi = ii.horizontalPoints,
        Ii = ii.horizontal;
      if (!(void 0 === Ii || Ii) || !ui || !ui.length) return null;
      var vi = Gi.map((function(ii) {
        return Math.round(ii + Wi - Wi)
      })).sort((function(ii, ui) {
        return ii - ui
      }));
      Wi !== vi[0] && vi.unshift(0);
      var Si = vi.map((function(ii, Gi) {
        var Ii = !vi[Gi + 1] ? Wi + li - ii : vi[Gi + 1] - ii;
        if (Ii <= 0) return null;
        var Si = Gi % ui.length;
        return ei.createElement("rect", {
          key: "react-".concat(Gi),
          y: ii,
          x: Ri,
          height: Ii,
          width: mi,
          stroke: "none",
          fill: ui[Si],
          fillOpacity: Ui,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return ei.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, Si)
    }

    function ri(ii) {
      var ui = ii.vertical,
        Ui = void 0 === ui || ui,
        Ri = ii.verticalFill,
        Wi = ii.fillOpacity,
        mi = ii.x,
        li = ii.y,
        Gi = ii.width,
        Ii = ii.height,
        vi = ii.verticalPoints;
      if (!Ui || !Ri || !Ri.length) return null;
      var Si = vi.map((function(ii) {
        return Math.round(ii + mi - mi)
      })).sort((function(ii, ui) {
        return ii - ui
      }));
      mi !== Si[0] && Si.unshift(0);
      var Pi = Si.map((function(ii, ui) {
        var Ui = !Si[ui + 1] ? mi + Gi - ii : Si[ui + 1] - ii;
        if (Ui <= 0) return null;
        var vi = ui % Ri.length;
        return ei.createElement("rect", {
          key: "react-".concat(ui),
          x: ii,
          y: li,
          width: Ui,
          height: Ii,
          stroke: "none",
          fill: Ri[vi],
          fillOpacity: Wi,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return ei.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, Pi)
    }
    var ki = function(ii, ui) {
        var Ui = ii.xAxis,
          ei = ii.width,
          Ri = ii.height,
          Wi = ii.offset;
        return (0, Ii.I)((0, vi.e)(zi(zi(zi({}, Si.b.defaultProps), Ui), {}, {
          ticks: (0, Ii.$)(Ui, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: ei,
            height: Ri
          }
        })), Wi.left, Wi.left + Wi.width, ui)
      },
      ji = function(ii, ui) {
        var Ui = ii.yAxis,
          ei = ii.width,
          Ri = ii.height,
          Wi = ii.offset;
        return (0, Ii.I)((0, vi.e)(zi(zi(zi({}, Si.b.defaultProps), Ui), {}, {
          ticks: (0, Ii.$)(Ui, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: ei,
            height: Ri
          }
        })), Wi.top, Wi.top + Wi.height, ui)
      },
      ni = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function Vi(ii) {
      var ui, Ui, Ri, Gi, Ii, vi, Si = (0, Pi.l)(),
        Di = (0, Pi.i)(),
        Zi = (0, Pi.r)(),
        Qi = zi(zi({}, ii), {}, {
          stroke: null !== (ui = ii.stroke) && void 0 !== ui ? ui : ni.stroke,
          fill: null !== (Ui = ii.fill) && void 0 !== Ui ? Ui : ni.fill,
          horizontal: null !== (Ri = ii.horizontal) && void 0 !== Ri ? Ri : ni.horizontal,
          horizontalFill: null !== (Gi = ii.horizontalFill) && void 0 !== Gi ? Gi : ni.horizontalFill,
          vertical: null !== (Ii = ii.vertical) && void 0 !== Ii ? Ii : ni.vertical,
          verticalFill: null !== (vi = ii.verticalFill) && void 0 !== vi ? vi : ni.verticalFill,
          x: (0, li.E)(ii.x) ? ii.x : Zi.left,
          y: (0, li.E)(ii.y) ? ii.y : Zi.top,
          width: (0, li.E)(ii.width) ? ii.width : Zi.width,
          height: (0, li.E)(ii.height) ? ii.height : Zi.height
        }),
        Yi = Qi.x,
        si = Qi.y,
        ti = Qi.width,
        Vi = Qi.height,
        Hi = Qi.syncWithTicks,
        Ei = Qi.horizontalValues,
        fi = Qi.verticalValues,
        Ni = (0, Pi.f)(),
        yi = (0, Pi.C)();
      if (!(0, li.E)(ti) || ti <= 0 || !(0, li.E)(Vi) || Vi <= 0 || !(0, li.E)(Yi) || Yi !== +Yi || !(0, li.E)(si) || si !== +si) return null;
      var Ki = Qi.verticalCoordinatesGenerator || ki,
        ci = Qi.horizontalCoordinatesGenerator || ji,
        oi = Qi.horizontalPoints,
        Fi = Qi.verticalPoints;
      if ((!oi || !oi.length) && Wi()(ci)) {
        var xi = Ei && Ei.length,
          ai = ci({
            yAxis: yi ? zi(zi({}, yi), {}, {
              ticks: xi ? Ei : yi.ticks
            }) : void 0,
            width: Si,
            height: Di,
            offset: Zi
          }, !!xi || Hi);
        (0, mi.c)(Array.isArray(ai), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(Xi(ai), "]")), Array.isArray(ai) && (oi = ai)
      }
      if ((!Fi || !Fi.length) && Wi()(Ki)) {
        var Ai = fi && fi.length,
          Mi = Ki({
            xAxis: Ni ? zi(zi({}, Ni), {}, {
              ticks: Ai ? fi : Ni.ticks
            }) : void 0,
            width: Si,
            height: Di,
            offset: Zi
          }, !!Ai || Hi);
        (0, mi.c)(Array.isArray(Mi), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(Xi(Mi), "]")), Array.isArray(Mi) && (Fi = Mi)
      }
      return ei.createElement("g", {
        className: "recharts-cartesian-grid"
      }, ei.createElement(Oi, {
        fill: Qi.fill,
        fillOpacity: Qi.fillOpacity,
        x: Qi.x,
        y: Qi.y,
        width: Qi.width,
        height: Qi.height,
        ry: Qi.ry
      }), ei.createElement(Ti, di({}, Qi, {
        offset: Zi,
        horizontalPoints: oi,
        xAxis: Ni,
        yAxis: yi
      })), ei.createElement(qi, di({}, Qi, {
        offset: Zi,
        verticalPoints: Fi,
        xAxis: Ni,
        yAxis: yi
      })), ei.createElement(gi, di({}, Qi, {
        horizontalPoints: oi
      })), ei.createElement(ri, di({}, Qi, {
        verticalPoints: Fi
      })))
    }
    Vi.displayName = "CartesianGrid"
  },
  9548: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => si
    });
    var ei = Ui(80),
      Ri = Ui(9289),
      Wi = Ui(9300),
      mi = Ui(8774),
      li = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function Gi(ii) {
      return Gi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Gi(ii)
    }

    function Ii() {
      return Ii = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, Ii.apply(this, arguments)
    }

    function vi(ii, ui) {
      return function(ii) {
        if (Array.isArray(ii)) return ii
      }(ii) || function(ii, ui) {
        var Ui = null == ii ? null : "undefined" != typeof Symbol && ii[Symbol.iterator] || ii["@@iterator"];
        if (null != Ui) {
          var ei, Ri, Wi, mi, li = [],
            Gi = !0,
            Ii = !1;
          try {
            if (Wi = (Ui = Ui.call(ii)).next, 0 === ui) {
              if (Object(Ui) !== Ui) return;
              Gi = !1
            } else
              for (; !(Gi = (ei = Wi.call(Ui)).done) && (li.push(ei.value), li.length !== ui); Gi = !0);
          } catch (ii) {
            Ii = !0, Ri = ii
          } finally {
            try {
              if (!Gi && null != Ui.return && (mi = Ui.return(), Object(mi) !== mi)) return
            } finally {
              if (Ii) throw Ri
            }
          }
          return li
        }
      }(ii, ui) || function(ii, ui) {
        if (!ii) return;
        if ("string" === typeof ii) return Si(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        "Object" === Ui && ii.constructor && (Ui = ii.constructor.name);
        if ("Map" === Ui || "Set" === Ui) return Array.from(ii);
        if ("Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui)) return Si(ii, ui)
      }(ii, ui) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Si(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }

    function Pi(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if (Object.prototype.hasOwnProperty.call(ii, ei)) {
            if (ui.indexOf(ei) >= 0) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }

    function Di(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, di(ei.key), ei)
      }
    }

    function Zi(ii, ui, Ui) {
      return ui = Qi(ui),
        function(ii, ui) {
          if (ui && ("object" === Gi(ui) || "function" === typeof ui)) return ui;
          if (void 0 !== ui) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ii) {
            if (void 0 === ii) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ii
          }(ii)
        }(ii, Xi() ? Reflect.construct(ui, Ui || [], Qi(ii).constructor) : ui.apply(ii, Ui))
    }

    function Xi() {
      try {
        var ii = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ii) {}
      return (Xi = function() {
        return !!ii
      })()
    }

    function Qi(ii) {
      return Qi = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ii) {
        return ii.__proto__ || Object.getPrototypeOf(ii)
      }, Qi(ii)
    }

    function zi(ii, ui) {
      return zi = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ii, ui) {
        return ii.__proto__ = ui, ii
      }, zi(ii, ui)
    }

    function Yi(ii, ui, Ui) {
      return (ui = di(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function di(ii) {
      var ui = function(ii, ui) {
        if ("object" != Gi(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != Gi(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == Gi(ui) ? ui : ui + ""
    }
    var si = function(ii) {
      function ui() {
        return function(ii, ui) {
          if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
        }(this, ui), Zi(this, ui, arguments)
      }
      return function(ii, ui) {
        if ("function" !== typeof ui && null !== ui) throw new TypeError("Super expression must either be null or a function");
        ii.prototype = Object.create(ui && ui.prototype, {
          constructor: {
            value: ii,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ii, "prototype", {
          writable: !1
        }), ui && zi(ii, ui)
      }(ui, ii), Ui = ui, (Gi = [{
        key: "render",
        value: function() {
          var ii = this.props,
            ui = ii.offset,
            Ui = ii.layout,
            Gi = ii.width,
            Si = ii.dataKey,
            Di = ii.data,
            Zi = ii.dataPointFormatter,
            Xi = ii.xAxis,
            Qi = ii.yAxis,
            zi = Pi(ii, li),
            Yi = (0, mi.e)(zi, !1);
          "x" === this.props.direction && "number" !== Xi.type && (0, Ri.d)(!1);
          var di = Di.map((function(ii) {
            var Ri = Zi(ii, Si),
              mi = Ri.x,
              li = Ri.y,
              Pi = Ri.value,
              Di = Ri.errorVal;
            if (!Di) return null;
            var zi, di, si = [];
            if (Array.isArray(Di)) {
              var Oi = vi(Di, 2);
              zi = Oi[0], di = Oi[1]
            } else zi = di = Di;
            if ("vertical" === Ui) {
              var ti = Xi.scale,
                Ti = li + ui,
                qi = Ti + Gi,
                gi = Ti - Gi,
                ri = ti(Pi - zi),
                ki = ti(Pi + di);
              si.push({
                x1: ki,
                y1: qi,
                x2: ki,
                y2: gi
              }), si.push({
                x1: ri,
                y1: Ti,
                x2: ki,
                y2: Ti
              }), si.push({
                x1: ri,
                y1: qi,
                x2: ri,
                y2: gi
              })
            } else if ("horizontal" === Ui) {
              var ji = Qi.scale,
                ni = mi + ui,
                Vi = ni - Gi,
                Hi = ni + Gi,
                Ei = ji(Pi - zi),
                fi = ji(Pi + di);
              si.push({
                x1: Vi,
                y1: fi,
                x2: Hi,
                y2: fi
              }), si.push({
                x1: ni,
                y1: Ei,
                x2: ni,
                y2: fi
              }), si.push({
                x1: Vi,
                y1: Ei,
                x2: Hi,
                y2: Ei
              })
            }
            return ei.createElement(Wi.d, Ii({
              className: "recharts-errorBar",
              key: "bar-".concat(si.map((function(ii) {
                return "".concat(ii.x1, "-").concat(ii.x2, "-").concat(ii.y1, "-").concat(ii.y2)
              })))
            }, Yi), si.map((function(ii) {
              return ei.createElement("line", Ii({}, ii, {
                key: "line-".concat(ii.x1, "-").concat(ii.x2, "-").concat(ii.y1, "-").concat(ii.y2)
              }))
            })))
          }));
          return ei.createElement(Wi.d, {
            className: "recharts-errorBars"
          }, di)
        }
      }]) && Di(Ui.prototype, Gi), Si && Di(Ui, Si), Object.defineProperty(Ui, "prototype", {
        writable: !1
      }), Ui;
      var Ui, Gi, Si
    }(ei.Component);
    Yi(si, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), Yi(si, "displayName", "ErrorBar")
  },
  9705: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ci
    });
    var ei = Ui(80),
      Ri = Ui(9450),
      Wi = Ui(8590),
      mi = Ui.n(Wi),
      li = Ui(8760),
      Gi = Ui.n(li),
      Ii = Ui(9533),
      vi = Ui.n(Ii),
      Si = Ui(8421),
      Pi = Ui(9695),
      Di = Ui(9434),
      Zi = Ui(9300),
      Xi = Ui(9615),
      Qi = Ui(9548),
      zi = Ui(8501),
      Yi = Ui(8774),
      di = Ui(9307),
      si = Ui(9471),
      Oi = ["type", "layout", "connectNulls", "ref"],
      ti = ["key"];

    function Ti(ii) {
      return Ti = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Ti(ii)
    }

    function qi(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if (Object.prototype.hasOwnProperty.call(ii, ei)) {
            if (ui.indexOf(ei) >= 0) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }

    function gi() {
      return gi = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, gi.apply(this, arguments)
    }

    function ri(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function ki(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? ri(Object(Ui), !0).forEach((function(ui) {
          yi(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : ri(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function ji(ii) {
      return function(ii) {
        if (Array.isArray(ii)) return ni(ii)
      }(ii) || function(ii) {
        if ("undefined" !== typeof Symbol && null != ii[Symbol.iterator] || null != ii["@@iterator"]) return Array.from(ii)
      }(ii) || function(ii, ui) {
        if (!ii) return;
        if ("string" === typeof ii) return ni(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        "Object" === Ui && ii.constructor && (Ui = ii.constructor.name);
        if ("Map" === Ui || "Set" === Ui) return Array.from(ii);
        if ("Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui)) return ni(ii, ui)
      }(ii) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ni(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }

    function Vi(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, Ki(ei.key), ei)
      }
    }

    function Hi(ii, ui, Ui) {
      return ui = fi(ui),
        function(ii, ui) {
          if (ui && ("object" === Ti(ui) || "function" === typeof ui)) return ui;
          if (void 0 !== ui) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ii) {
            if (void 0 === ii) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ii
          }(ii)
        }(ii, Ei() ? Reflect.construct(ui, Ui || [], fi(ii).constructor) : ui.apply(ii, Ui))
    }

    function Ei() {
      try {
        var ii = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ii) {}
      return (Ei = function() {
        return !!ii
      })()
    }

    function fi(ii) {
      return fi = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ii) {
        return ii.__proto__ || Object.getPrototypeOf(ii)
      }, fi(ii)
    }

    function Ni(ii, ui) {
      return Ni = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ii, ui) {
        return ii.__proto__ = ui, ii
      }, Ni(ii, ui)
    }

    function yi(ii, ui, Ui) {
      return (ui = Ki(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function Ki(ii) {
      var ui = function(ii, ui) {
        if ("object" != Ti(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != Ti(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == Ti(ui) ? ui : ui + ""
    }
    var ci = function(ii) {
      function ui() {
        var ii;
        ! function(ii, ui) {
          if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
        }(this, ui);
        for (var Ui = arguments.length, ei = new Array(Ui), Ri = 0; Ri < Ui; Ri++) ei[Ri] = arguments[Ri];
        return yi(ii = Hi(this, ui, [].concat(ei)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), yi(ii, "generateSimpleStrokeDasharray", (function(ii, ui) {
          return "".concat(ui, "px ").concat(ii - ui, "px")
        })), yi(ii, "getStrokeDasharray", (function(Ui, ei, Ri) {
          var Wi = Ri.reduce((function(ii, ui) {
            return ii + ui
          }));
          if (!Wi) return ii.generateSimpleStrokeDasharray(ei, Ui);
          for (var mi = Math.floor(Ui / Wi), li = Ui % Wi, Gi = ei - Ui, Ii = [], vi = 0, Si = 0; vi < Ri.length; Si += Ri[vi], ++vi)
            if (Si + Ri[vi] > li) {
              Ii = [].concat(ji(Ri.slice(0, vi)), [li - Si]);
              break
            } var Pi = Ii.length % 2 === 0 ? [0, Gi] : [Gi];
          return [].concat(ji(ui.repeat(Ri, mi)), ji(Ii), Pi).map((function(ii) {
            return "".concat(ii, "px")
          })).join(", ")
        })), yi(ii, "id", (0, zi.K)("recharts-line-")), yi(ii, "pathRef", (function(ui) {
          ii.mainCurve = ui
        })), yi(ii, "handleAnimationEnd", (function() {
          ii.setState({
            isAnimationFinished: !0
          }), ii.props.onAnimationEnd && ii.props.onAnimationEnd()
        })), yi(ii, "handleAnimationStart", (function() {
          ii.setState({
            isAnimationFinished: !1
          }), ii.props.onAnimationStart && ii.props.onAnimationStart()
        })), ii
      }
      return function(ii, ui) {
        if ("function" !== typeof ui && null !== ui) throw new TypeError("Super expression must either be null or a function");
        ii.prototype = Object.create(ui && ui.prototype, {
          constructor: {
            value: ii,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ii, "prototype", {
          writable: !1
        }), ui && Ni(ii, ui)
      }(ui, ii), Ui = ui, Wi = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var ii = this.getTotalLength();
            this.setState({
              totalLength: ii
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var ii = this.getTotalLength();
            ii !== this.state.totalLength && this.setState({
              totalLength: ii
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var ii = this.mainCurve;
          try {
            return ii && ii.getTotalLength && ii.getTotalLength() || 0
          } catch (ui) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(ii, ui) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var Ui = this.props,
            Ri = Ui.points,
            Wi = Ui.xAxis,
            mi = Ui.yAxis,
            li = Ui.layout,
            Gi = Ui.children,
            Ii = (0, Yi.i)(Gi, Qi.e);
          if (!Ii) return null;
          var vi = function(ii, ui) {
              return {
                x: ii.x,
                y: ii.y,
                value: ii.value,
                errorVal: (0, si.hb)(ii.payload, ui)
              }
            },
            Si = {
              clipPath: ii ? "url(#clipPath-".concat(ui, ")") : null
            };
          return ei.createElement(Zi.d, Si, Ii.map((function(ii) {
            return ei.cloneElement(ii, {
              key: "bar-".concat(ii.props.dataKey),
              data: Ri,
              xAxis: Wi,
              yAxis: mi,
              layout: li,
              dataPointFormatter: vi
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(ii, Ui, Ri) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var Wi = this.props,
            mi = Wi.dot,
            li = Wi.points,
            Gi = Wi.dataKey,
            Ii = (0, Yi.e)(this.props, !1),
            vi = (0, Yi.e)(mi, !0),
            Si = li.map((function(ii, Ui) {
              var ei = ki(ki(ki({
                key: "dot-".concat(Ui),
                r: 3
              }, Ii), vi), {}, {
                index: Ui,
                cx: ii.x,
                cy: ii.y,
                value: ii.value,
                dataKey: Gi,
                payload: ii.payload,
                points: li
              });
              return ui.renderDotItem(mi, ei)
            })),
            Pi = {
              clipPath: ii ? "url(#clipPath-".concat(Ui ? "" : "dots-").concat(Ri, ")") : null
            };
          return ei.createElement(Zi.d, gi({
            className: "recharts-line-dots",
            key: "dots"
          }, Pi), Si)
        }
      }, {
        key: "renderCurveStatically",
        value: function(ii, ui, Ui, Ri) {
          var Wi = this.props,
            mi = Wi.type,
            li = Wi.layout,
            Gi = Wi.connectNulls,
            Ii = (Wi.ref, qi(Wi, Oi)),
            vi = ki(ki(ki({}, (0, Yi.e)(Ii, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: ui ? "url(#clipPath-".concat(Ui, ")") : null,
              points: ii
            }, Ri), {}, {
              type: mi,
              layout: li,
              connectNulls: Gi
            });
          return ei.createElement(Pi.b, gi({}, vi, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(ii, ui) {
          var Ui = this,
            Wi = this.props,
            mi = Wi.points,
            li = Wi.strokeDasharray,
            Gi = Wi.isAnimationActive,
            Ii = Wi.animationBegin,
            vi = Wi.animationDuration,
            Si = Wi.animationEasing,
            Pi = Wi.animationId,
            Di = Wi.animateNewValues,
            Zi = Wi.width,
            Xi = Wi.height,
            Qi = this.state,
            Yi = Qi.prevPoints,
            di = Qi.totalLength;
          return ei.createElement(Ri.d, {
            NS: Ii,
            duration: vi,
            isActive: Gi,
            easing: Si,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(Pi),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(ei) {
            var Ri = ei.t;
            if (Yi) {
              var Wi = Yi.length / mi.length,
                Gi = mi.map((function(ii, ui) {
                  var Ui = Math.floor(ui * Wi);
                  if (Yi[Ui]) {
                    var ei = Yi[Ui],
                      mi = (0, zi.w)(ei.x, ii.x),
                      li = (0, zi.w)(ei.y, ii.y);
                    return ki(ki({}, ii), {}, {
                      x: mi(Ri),
                      y: li(Ri)
                    })
                  }
                  if (Di) {
                    var Gi = (0, zi.w)(2 * Zi, ii.x),
                      Ii = (0, zi.w)(Xi / 2, ii.y);
                    return ki(ki({}, ii), {}, {
                      x: Gi(Ri),
                      y: Ii(Ri)
                    })
                  }
                  return ki(ki({}, ii), {}, {
                    x: ii.x,
                    y: ii.y
                  })
                }));
              return Ui.renderCurveStatically(Gi, ii, ui)
            }
            var Ii, vi = (0, zi.w)(0, di)(Ri);
            if (li) {
              var Si = "".concat(li).split(/[,\s]+/gim).map((function(ii) {
                return parseFloat(ii)
              }));
              Ii = Ui.getStrokeDasharray(vi, di, Si)
            } else Ii = Ui.generateSimpleStrokeDasharray(di, vi);
            return Ui.renderCurveStatically(mi, ii, ui, {
              strokeDasharray: Ii
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(ii, ui) {
          var Ui = this.props,
            ei = Ui.points,
            Ri = Ui.isAnimationActive,
            Wi = this.state,
            mi = Wi.prevPoints,
            li = Wi.totalLength;
          return Ri && ei && ei.length && (!mi && li > 0 || !vi()(mi, ei)) ? this.renderCurveWithAnimation(ii, ui) : this.renderCurveStatically(ei, ii, ui)
        }
      }, {
        key: "render",
        value: function() {
          var ii, ui = this.props,
            Ui = ui.hide,
            Ri = ui.dot,
            Wi = ui.points,
            mi = ui.className,
            li = ui.xAxis,
            Ii = ui.yAxis,
            vi = ui.top,
            Pi = ui.left,
            Di = ui.width,
            Qi = ui.height,
            zi = ui.isAnimationActive,
            di = ui.id;
          if (Ui || !Wi || !Wi.length) return null;
          var si = this.state.isAnimationFinished,
            Oi = 1 === Wi.length,
            ti = (0, Si.c)("recharts-line", mi),
            Ti = li && li.allowDataOverflow,
            qi = Ii && Ii.allowDataOverflow,
            gi = Ti || qi,
            ri = Gi()(di) ? this.id : di,
            ki = null !== (ii = (0, Yi.e)(Ri, !1)) && void 0 !== ii ? ii : {
              r: 3,
              strokeWidth: 2
            },
            ji = ki.r,
            ni = void 0 === ji ? 3 : ji,
            Vi = ki.strokeWidth,
            Hi = void 0 === Vi ? 2 : Vi,
            Ei = ((0, Yi.s)(Ri) ? Ri : {}).clipDot,
            fi = void 0 === Ei || Ei,
            Ni = 2 * ni + Hi;
          return ei.createElement(Zi.d, {
            className: ti
          }, Ti || qi ? ei.createElement("defs", null, ei.createElement("clipPath", {
            id: "clipPath-".concat(ri)
          }, ei.createElement("rect", {
            x: Ti ? Pi : Pi - Di / 2,
            y: qi ? vi : vi - Qi / 2,
            width: Ti ? Di : 2 * Di,
            height: qi ? Qi : 2 * Qi
          })), !fi && ei.createElement("clipPath", {
            id: "clipPath-dots-".concat(ri)
          }, ei.createElement("rect", {
            x: Pi - Ni / 2,
            y: vi - Ni / 2,
            width: Di + Ni,
            height: Qi + Ni
          }))) : null, !Oi && this.renderCurve(gi, ri), this.renderErrorBar(gi, ri), (Oi || Ri) && this.renderDots(gi, fi, ri), (!zi || si) && Xi.b.renderCallByParent(this.props, Wi))
        }
      }], li = [{
        key: "getDerivedStateFromProps",
        value: function(ii, ui) {
          return ii.animationId !== ui.prevAnimationId ? {
            prevAnimationId: ii.animationId,
            curPoints: ii.points,
            prevPoints: ui.curPoints
          } : ii.points !== ui.curPoints ? {
            curPoints: ii.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(ii, ui) {
          for (var Ui = ii.length % 2 !== 0 ? [].concat(ji(ii), [0]) : ii, ei = [], Ri = 0; Ri < ui; ++Ri) ei = [].concat(ji(ei), ji(Ui));
          return ei
        }
      }, {
        key: "renderDotItem",
        value: function(ii, ui) {
          var Ui;
          if (ei.isValidElement(ii)) Ui = ei.cloneElement(ii, ui);
          else if (mi()(ii)) Ui = ii(ui);
          else {
            var Ri = ui.key,
              Wi = qi(ui, ti),
              li = (0, Si.c)("recharts-line-dot", "boolean" !== typeof ii ? ii.className : "");
            Ui = ei.createElement(Di.e, gi({
              key: Ri
            }, Wi, {
              className: li
            }))
          }
          return Ui
        }
      }], Wi && Vi(Ui.prototype, Wi), li && Vi(Ui, li), Object.defineProperty(Ui, "prototype", {
        writable: !1
      }), Ui;
      var Ui, Wi, li
    }(ei.PureComponent);
    yi(ci, "displayName", "Line"), yi(ci, "defaultProps", {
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
      isAnimationActive: !di.e.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), yi(ci, "getComposedData", (function(ii) {
      var ui = ii.props,
        Ui = ii.xAxis,
        ei = ii.yAxis,
        Ri = ii.xAxisTicks,
        Wi = ii.yAxisTicks,
        mi = ii.dataKey,
        li = ii.bandSize,
        Ii = ii.displayedData,
        vi = ii.offset,
        Si = ui.layout;
      return ki({
        points: Ii.map((function(ii, ui) {
          var Ii = (0, si.hb)(ii, mi);
          return "horizontal" === Si ? {
            x: (0, si.E)({
              axis: Ui,
              ticks: Ri,
              bandSize: li,
              entry: ii,
              index: ui
            }),
            y: Gi()(Ii) ? null : ei.scale(Ii),
            value: Ii,
            payload: ii
          } : {
            x: Gi()(Ii) ? null : Ui.scale(Ii),
            y: (0, si.E)({
              axis: ei,
              ticks: Wi,
              bandSize: li,
              entry: ii,
              index: ui
            }),
            value: Ii,
            payload: ii
          }
        })),
        layout: Si
      }, vi)
    }))
  },
  9655: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Hi
    });
    var ei = Ui(80),
      Ri = Ui(8590),
      Wi = Ui.n(Ri),
      mi = Ui(9662),
      li = Ui.n(mi),
      Gi = Ui(8421),
      Ii = Ui(9300),
      vi = Ui(9559),
      Si = Ui(9564),
      Pi = Ui(8501),
      Di = Ui(9573),
      Zi = Ui(8769),
      Xi = Ui(8774),
      Qi = Ui(9674);

    function zi(ii) {
      return zi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, zi(ii)
    }

    function Yi(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, ri(ei.key), ei)
      }
    }

    function di(ii, ui, Ui) {
      return ui = Oi(ui),
        function(ii, ui) {
          if (ui && ("object" === zi(ui) || "function" === typeof ui)) return ui;
          if (void 0 !== ui) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ii) {
            if (void 0 === ii) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ii
          }(ii)
        }(ii, si() ? Reflect.construct(ui, Ui || [], Oi(ii).constructor) : ui.apply(ii, Ui))
    }

    function si() {
      try {
        var ii = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ii) {}
      return (si = function() {
        return !!ii
      })()
    }

    function Oi(ii) {
      return Oi = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ii) {
        return ii.__proto__ || Object.getPrototypeOf(ii)
      }, Oi(ii)
    }

    function ti(ii, ui) {
      return ti = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ii, ui) {
        return ii.__proto__ = ui, ii
      }, ti(ii, ui)
    }

    function Ti(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function qi(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Ti(Object(Ui), !0).forEach((function(ui) {
          gi(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Ti(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function gi(ii, ui, Ui) {
      return (ui = ri(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function ri(ii) {
      var ui = function(ii, ui) {
        if ("object" != zi(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != zi(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == zi(ui) ? ui : ui + ""
    }

    function ki(ii, ui) {
      return function(ii) {
        if (Array.isArray(ii)) return ii
      }(ii) || function(ii, ui) {
        var Ui = null == ii ? null : "undefined" != typeof Symbol && ii[Symbol.iterator] || ii["@@iterator"];
        if (null != Ui) {
          var ei, Ri, Wi, mi, li = [],
            Gi = !0,
            Ii = !1;
          try {
            if (Wi = (Ui = Ui.call(ii)).next, 0 === ui) {
              if (Object(Ui) !== Ui) return;
              Gi = !1
            } else
              for (; !(Gi = (ei = Wi.call(Ui)).done) && (li.push(ei.value), li.length !== ui); Gi = !0);
          } catch (ii) {
            Ii = !0, Ri = ii
          } finally {
            try {
              if (!Gi && null != Ui.return && (mi = Ui.return(), Object(mi) !== mi)) return
            } finally {
              if (Ii) throw Ri
            }
          }
          return li
        }
      }(ii, ui) || function(ii, ui) {
        if (!ii) return;
        if ("string" === typeof ii) return ji(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        "Object" === Ui && ii.constructor && (Ui = ii.constructor.name);
        if ("Map" === Ui || "Set" === Ui) return Array.from(ii);
        if ("Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui)) return ji(ii, ui)
      }(ii, ui) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ji(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }

    function ni() {
      return ni = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, ni.apply(this, arguments)
    }

    function Vi(ii) {
      var ui = ii.x,
        Ui = ii.y,
        Ri = ii.segment,
        mi = ii.xAxisId,
        zi = ii.yAxisId,
        Yi = ii.shape,
        di = ii.className,
        si = ii.alwaysShow,
        Oi = (0, Qi.o)(),
        ti = (0, Qi.v)(mi),
        Ti = (0, Qi.y)(zi),
        gi = (0, Qi.u)();
      if (!Oi || !gi) return null;
      (0, Zi.c)(void 0 === si, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var ri = function(ii, ui, Ui, ei, Ri, Wi, mi, Gi, Ii) {
        var vi = Ri.x,
          Pi = Ri.y,
          Di = Ri.width,
          Zi = Ri.height;
        if (Ui) {
          var Xi = Ii.y,
            Qi = ii.y.apply(Xi, {
              position: Wi
            });
          if ((0, Si.b)(Ii, "discard") && !ii.y.isInRange(Qi)) return null;
          var zi = [{
            x: vi + Di,
            y: Qi
          }, {
            x: vi,
            y: Qi
          }];
          return "left" === Gi ? zi.reverse() : zi
        }
        if (ui) {
          var Yi = Ii.x,
            di = ii.x.apply(Yi, {
              position: Wi
            });
          if ((0, Si.b)(Ii, "discard") && !ii.x.isInRange(di)) return null;
          var si = [{
            x: di,
            y: Pi + Zi
          }, {
            x: di,
            y: Pi
          }];
          return "top" === mi ? si.reverse() : si
        }
        if (ei) {
          var Oi = Ii.segment.map((function(ui) {
            return ii.apply(ui, {
              position: Wi
            })
          }));
          return (0, Si.b)(Ii, "discard") && li()(Oi, (function(ui) {
            return !ii.isInRange(ui)
          })) ? null : Oi
        }
        return null
      }((0, Di.d)({
        x: ti.scale,
        y: Ti.scale
      }), (0, Pi.C)(ui), (0, Pi.C)(Ui), Ri && 2 === Ri.length, gi, ii.position, ti.orientation, Ti.orientation, ii);
      if (!ri) return null;
      var ji = ki(ri, 2),
        Vi = ji[0],
        Hi = Vi.x,
        Ei = Vi.y,
        fi = ji[1],
        Ni = fi.x,
        yi = fi.y,
        Ki = qi(qi({
          clipPath: (0, Si.b)(ii, "hidden") ? "url(#".concat(Oi, ")") : void 0
        }, (0, Xi.e)(ii, !0)), {}, {
          x1: Hi,
          y1: Ei,
          x2: Ni,
          y2: yi
        });
      return ei.createElement(Ii.d, {
        className: (0, Gi.c)("recharts-reference-line", di)
      }, function(ii, ui) {
        return ei.isValidElement(ii) ? ei.cloneElement(ii, ui) : Wi()(ii) ? ii(ui) : ei.createElement("line", ni({}, ui, {
          className: "recharts-reference-line-line"
        }))
      }(Yi, Ki), vi.c.renderCallByParent(ii, (0, Di.i)({
        x1: Hi,
        y1: Ei,
        x2: Ni,
        y2: yi
      })))
    }
    var Hi = function(ii) {
      function ui() {
        return function(ii, ui) {
          if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
        }(this, ui), di(this, ui, arguments)
      }
      return function(ii, ui) {
        if ("function" !== typeof ui && null !== ui) throw new TypeError("Super expression must either be null or a function");
        ii.prototype = Object.create(ui && ui.prototype, {
          constructor: {
            value: ii,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ii, "prototype", {
          writable: !1
        }), ui && ti(ii, ui)
      }(ui, ii), Ui = ui, (Ri = [{
        key: "render",
        value: function() {
          return ei.createElement(Vi, this.props)
        }
      }]) && Yi(Ui.prototype, Ri), Wi && Yi(Ui, Wi), Object.defineProperty(Ui, "prototype", {
        writable: !1
      }), Ui;
      var Ui, Ri, Wi
    }(ei.Component);
    gi(Hi, "displayName", "ReferenceLine"), gi(Hi, "defaultProps", {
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
  9710: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Yi
    });
    var ei = Ui(80),
      Ri = Ui(8421),
      Wi = Ui(9674),
      mi = Ui(9719),
      li = Ui(9471);

    function Gi(ii) {
      return Gi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Gi(ii)
    }

    function Ii(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, Xi(ei.key), ei)
      }
    }

    function vi(ii, ui, Ui) {
      return ui = Pi(ui),
        function(ii, ui) {
          if (ui && ("object" === Gi(ui) || "function" === typeof ui)) return ui;
          if (void 0 !== ui) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ii) {
            if (void 0 === ii) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ii
          }(ii)
        }(ii, Si() ? Reflect.construct(ui, Ui || [], Pi(ii).constructor) : ui.apply(ii, Ui))
    }

    function Si() {
      try {
        var ii = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ii) {}
      return (Si = function() {
        return !!ii
      })()
    }

    function Pi(ii) {
      return Pi = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ii) {
        return ii.__proto__ || Object.getPrototypeOf(ii)
      }, Pi(ii)
    }

    function Di(ii, ui) {
      return Di = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ii, ui) {
        return ii.__proto__ = ui, ii
      }, Di(ii, ui)
    }

    function Zi(ii, ui, Ui) {
      return (ui = Xi(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function Xi(ii) {
      var ui = function(ii, ui) {
        if ("object" != Gi(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != Gi(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == Gi(ui) ? ui : ui + ""
    }

    function Qi() {
      return Qi = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, Qi.apply(this, arguments)
    }

    function zi(ii) {
      var ui = ii.xAxisId,
        Ui = (0, Wi.l)(),
        Gi = (0, Wi.i)(),
        Ii = (0, Wi.v)(ui);
      return null == Ii ? null : ei.createElement(mi.b, Qi({}, Ii, {
        className: (0, Ri.c)("recharts-".concat(Ii.axisType, " ").concat(Ii.axisType), Ii.className),
        viewBox: {
          x: 0,
          y: 0,
          width: Ui,
          height: Gi
        },
        ticksGenerator: function(ii) {
          return (0, li.$)(ii, !0)
        }
      }))
    }
    var Yi = function(ii) {
      function ui() {
        return function(ii, ui) {
          if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
        }(this, ui), vi(this, ui, arguments)
      }
      return function(ii, ui) {
        if ("function" !== typeof ui && null !== ui) throw new TypeError("Super expression must either be null or a function");
        ii.prototype = Object.create(ui && ui.prototype, {
          constructor: {
            value: ii,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ii, "prototype", {
          writable: !1
        }), ui && Di(ii, ui)
      }(ui, ii), Ui = ui, (Ri = [{
        key: "render",
        value: function() {
          return ei.createElement(zi, this.props)
        }
      }]) && Ii(Ui.prototype, Ri), Wi && Ii(Ui, Wi), Object.defineProperty(Ui, "prototype", {
        writable: !1
      }), Ui;
      var Ui, Ri, Wi
    }(ei.Component);
    Zi(Yi, "displayName", "XAxis"), Zi(Yi, "defaultProps", {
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
  9724: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Yi
    });
    var ei = Ui(80),
      Ri = Ui(8421),
      Wi = Ui(9674),
      mi = Ui(9719),
      li = Ui(9471);

    function Gi(ii) {
      return Gi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Gi(ii)
    }

    function Ii(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, Xi(ei.key), ei)
      }
    }

    function vi(ii, ui, Ui) {
      return ui = Pi(ui),
        function(ii, ui) {
          if (ui && ("object" === Gi(ui) || "function" === typeof ui)) return ui;
          if (void 0 !== ui) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ii) {
            if (void 0 === ii) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ii
          }(ii)
        }(ii, Si() ? Reflect.construct(ui, Ui || [], Pi(ii).constructor) : ui.apply(ii, Ui))
    }

    function Si() {
      try {
        var ii = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ii) {}
      return (Si = function() {
        return !!ii
      })()
    }

    function Pi(ii) {
      return Pi = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ii) {
        return ii.__proto__ || Object.getPrototypeOf(ii)
      }, Pi(ii)
    }

    function Di(ii, ui) {
      return Di = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ii, ui) {
        return ii.__proto__ = ui, ii
      }, Di(ii, ui)
    }

    function Zi(ii, ui, Ui) {
      return (ui = Xi(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function Xi(ii) {
      var ui = function(ii, ui) {
        if ("object" != Gi(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != Gi(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == Gi(ui) ? ui : ui + ""
    }

    function Qi() {
      return Qi = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, Qi.apply(this, arguments)
    }
    var zi = function(ii) {
        var ui = ii.yAxisId,
          Ui = (0, Wi.l)(),
          Gi = (0, Wi.i)(),
          Ii = (0, Wi.y)(ui);
        return null == Ii ? null : ei.createElement(mi.b, Qi({}, Ii, {
          className: (0, Ri.c)("recharts-".concat(Ii.axisType, " ").concat(Ii.axisType), Ii.className),
          viewBox: {
            x: 0,
            y: 0,
            width: Ui,
            height: Gi
          },
          ticksGenerator: function(ii) {
            return (0, li.$)(ii, !0)
          }
        }))
      },
      Yi = function(ii) {
        function ui() {
          return function(ii, ui) {
            if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
          }(this, ui), vi(this, ui, arguments)
        }
        return function(ii, ui) {
          if ("function" !== typeof ui && null !== ui) throw new TypeError("Super expression must either be null or a function");
          ii.prototype = Object.create(ui && ui.prototype, {
            constructor: {
              value: ii,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ii, "prototype", {
            writable: !1
          }), ui && Di(ii, ui)
        }(ui, ii), Ui = ui, (Ri = [{
          key: "render",
          value: function() {
            return ei.createElement(zi, this.props)
          }
        }]) && Ii(Ui.prototype, Ri), Wi && Ii(Ui, Wi), Object.defineProperty(Ui, "prototype", {
          writable: !1
        }), Ui;
        var Ui, Ri, Wi
      }(ei.Component);
    Zi(Yi, "displayName", "YAxis"), Zi(Yi, "defaultProps", {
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
  9722: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Xi
    });
    var ei = Ui(8590),
      Ri = Ui.n(ei),
      Wi = Ui(8501),
      mi = Ui(9463),
      li = Ui(9307),
      Gi = Ui(9573);

    function Ii(ii, ui, Ui) {
      if (ui < 1) return [];
      if (1 === ui && void 0 === Ui) return ii;
      for (var ei = [], Ri = 0; Ri < ii.length; Ri += ui) {
        if (void 0 !== Ui && !0 !== Ui(ii[Ri])) return;
        ei.push(ii[Ri])
      }
      return ei
    }

    function vi(ii, ui, Ui, ei, Ri) {
      if (ii * ui < ii * ei || ii * ui > ii * Ri) return !1;
      var Wi = Ui();
      return ii * (ui - ii * Wi / 2 - ei) >= 0 && ii * (ui + ii * Wi / 2 - Ri) <= 0
    }

    function Si(ii) {
      return Si = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Si(ii)
    }

    function Pi(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Di(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Pi(Object(Ui), !0).forEach((function(ui) {
          Zi(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Pi(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function Zi(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != Si(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != Si(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == Si(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function Xi(ii, ui, Ui) {
      var ei = ii.xS,
        Si = ii.ticks,
        Pi = ii.viewBox,
        Zi = ii.minTickGap,
        Xi = ii.orientation,
        Qi = ii.interval,
        zi = ii.tickFormatter,
        Yi = ii.unit,
        di = ii.angle;
      if (!Si || !Si.length || !ei) return [];
      if ((0, Wi.E)(Qi) || li.e.isSsr) return function(ii, ui) {
        return Ii(ii, ui + 1)
      }(Si, "number" === typeof Qi && (0, Wi.E)(Qi) ? Qi : 0);
      var si = [],
        Oi = "top" === Xi || "bottom" === Xi ? "width" : "height",
        ti = Yi && "width" === Oi ? (0, mi.h)(Yi, {
          fontSize: ui,
          letterSpacing: Ui
        }) : {
          width: 0,
          height: 0
        },
        Ti = function(ii, ei) {
          var Wi = Ri()(zi) ? zi(ii.value, ei) : ii.value;
          return "width" === Oi ? function(ii, ui, Ui) {
            var ei = {
              width: ii.width + ui.width,
              height: ii.height + ui.height
            };
            return (0, Gi.h)(ei, Ui)
          }((0, mi.h)(Wi, {
            fontSize: ui,
            letterSpacing: Ui
          }), ti, di) : (0, mi.h)(Wi, {
            fontSize: ui,
            letterSpacing: Ui
          })[Oi]
        },
        qi = Si.length >= 2 ? (0, Wi.J)(Si[1].coordinate - Si[0].coordinate) : 1,
        gi = function(ii, ui, Ui) {
          var ei = "width" === Ui,
            Ri = ii.x,
            Wi = ii.y,
            mi = ii.width,
            li = ii.height;
          return 1 === ui ? {
            start: ei ? Ri : Wi,
            end: ei ? Ri + mi : Wi + li
          } : {
            start: ei ? Ri + mi : Wi + li,
            end: ei ? Ri : Wi
          }
        }(Pi, qi, Oi);
      return "equidistantPreserveStart" === Qi ? function(ii, ui, Ui, ei, Ri) {
        for (var Wi, mi = (ei || []).slice(), li = ui.start, Gi = ui.end, Si = 0, Pi = 1, Di = li, Zi = function() {
            var ui = null === ei || void 0 === ei ? void 0 : ei[Si];
            if (void 0 === ui) return {
              v: Ii(ei, Pi)
            };
            var Wi, mi = Si,
              Zi = function() {
                return void 0 === Wi && (Wi = Ui(ui, mi)), Wi
              },
              Xi = ui.coordinate,
              Qi = 0 === Si || vi(ii, Xi, Zi, Di, Gi);
            Qi || (Si = 0, Di = li, Pi += 1), Qi && (Di = Xi + ii * (Zi() / 2 + Ri), Si += Pi)
          }; Pi <= mi.length;)
          if (Wi = Zi()) return Wi.v;
        return []
      }(qi, gi, Ti, Si, Zi) : (si = "preserveStart" === Qi || "preserveStartEnd" === Qi ? function(ii, ui, Ui, ei, Ri, Wi) {
        var mi = (ei || []).slice(),
          li = mi.length,
          Gi = ui.start,
          Ii = ui.end;
        if (Wi) {
          var Si = ei[li - 1],
            Pi = Ui(Si, li - 1),
            Zi = ii * (Si.coordinate + ii * Pi / 2 - Ii);
          mi[li - 1] = Si = Di(Di({}, Si), {}, {
            tickCoord: Zi > 0 ? Si.coordinate - Zi * ii : Si.coordinate
          }), vi(ii, Si.tickCoord, (function() {
            return Pi
          }), Gi, Ii) && (Ii = Si.tickCoord - ii * (Pi / 2 + Ri), mi[li - 1] = Di(Di({}, Si), {}, {
            isShow: !0
          }))
        }
        for (var Xi = Wi ? li - 1 : li, Qi = function(ui) {
            var ei, Wi = mi[ui],
              li = function() {
                return void 0 === ei && (ei = Ui(Wi, ui)), ei
              };
            if (0 === ui) {
              var Si = ii * (Wi.coordinate - ii * li() / 2 - Gi);
              mi[ui] = Wi = Di(Di({}, Wi), {}, {
                tickCoord: Si < 0 ? Wi.coordinate - Si * ii : Wi.coordinate
              })
            } else mi[ui] = Wi = Di(Di({}, Wi), {}, {
              tickCoord: Wi.coordinate
            });
            vi(ii, Wi.tickCoord, li, Gi, Ii) && (Gi = Wi.tickCoord + ii * (li() / 2 + Ri), mi[ui] = Di(Di({}, Wi), {}, {
              isShow: !0
            }))
          }, zi = 0; zi < Xi; zi++) Qi(zi);
        return mi
      }(qi, gi, Ti, Si, Zi, "preserveStartEnd" === Qi) : function(ii, ui, Ui, ei, Ri) {
        for (var Wi = (ei || []).slice(), mi = Wi.length, li = ui.start, Gi = ui.end, Ii = function(ui) {
            var ei, Ii = Wi[ui],
              Si = function() {
                return void 0 === ei && (ei = Ui(Ii, ui)), ei
              };
            if (ui === mi - 1) {
              var Pi = ii * (Ii.coordinate + ii * Si() / 2 - Gi);
              Wi[ui] = Ii = Di(Di({}, Ii), {}, {
                tickCoord: Pi > 0 ? Ii.coordinate - Pi * ii : Ii.coordinate
              })
            } else Wi[ui] = Ii = Di(Di({}, Ii), {}, {
              tickCoord: Ii.coordinate
            });
            vi(ii, Ii.tickCoord, Si, li, Gi) && (Gi = Ii.tickCoord - ii * (Si() / 2 + Ri), Wi[ui] = Di(Di({}, Ii), {}, {
              isShow: !0
            }))
          }, Si = mi - 1; Si >= 0; Si--) Ii(Si);
        return Wi
      }(qi, gi, Ti, Si, Zi), si.filter((function(ii) {
        return ii.isShow
      })))
    }
  },
  9736: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Gi
    });
    var ei = Ui(8804),
      Ri = Ui(9604),
      Wi = Ui(9710),
      mi = Ui(9724),
      li = Ui(9573),
      Gi = (0, ei.e)({
        chartName: "BarChart",
        GraphicalChild: Ri.e,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: Wi.e
        }, {
          axisType: "yAxis",
          AxisComp: mi.b
        }],
        formatAxisMap: li.f
      })
  },
  8798: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mu
    });
    var ei = Ui(8804),
      Ri = Ui(9698),
      Wi = Ui(9604),
      mi = Ui(9705),
      li = Ui(80),
      Gi = Ui(9450),
      Ii = Ui(8760),
      vi = Ui.n(Ii),
      Si = Ui(9533),
      Pi = Ui.n(Si),
      Di = Ui(8590),
      Zi = Ui.n(Di),
      Xi = Ui(8421),
      Qi = Ui(9300),
      zi = Ui(9615),
      Yi = Ui(8774),
      di = Ui(9307);

    function si(ii) {
      return si = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, si(ii)
    }

    function Oi(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, ki(ei.key), ei)
      }
    }

    function ti(ii, ui, Ui) {
      return ui = qi(ui),
        function(ii, ui) {
          if (ui && ("object" === si(ui) || "function" === typeof ui)) return ui;
          if (void 0 !== ui) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ii) {
            if (void 0 === ii) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ii
          }(ii)
        }(ii, Ti() ? Reflect.construct(ui, Ui || [], qi(ii).constructor) : ui.apply(ii, Ui))
    }

    function Ti() {
      try {
        var ii = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ii) {}
      return (Ti = function() {
        return !!ii
      })()
    }

    function qi(ii) {
      return qi = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ii) {
        return ii.__proto__ || Object.getPrototypeOf(ii)
      }, qi(ii)
    }

    function gi(ii, ui) {
      return gi = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ii, ui) {
        return ii.__proto__ = ui, ii
      }, gi(ii, ui)
    }

    function ri(ii, ui, Ui) {
      return (ui = ki(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function ki(ii) {
      var ui = function(ii, ui) {
        if ("object" != si(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != si(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == si(ui) ? ui : ui + ""
    }
    var ji = function(ii) {
      function ui() {
        return function(ii, ui) {
          if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
        }(this, ui), ti(this, ui, arguments)
      }
      return function(ii, ui) {
        if ("function" !== typeof ui && null !== ui) throw new TypeError("Super expression must either be null or a function");
        ii.prototype = Object.create(ui && ui.prototype, {
          constructor: {
            value: ii,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ii, "prototype", {
          writable: !1
        }), ui && gi(ii, ui)
      }(ui, ii), Ui = ui, (ei = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && Oi(Ui.prototype, ei), Ri && Oi(Ui, Ri), Object.defineProperty(Ui, "prototype", {
        writable: !1
      }), Ui;
      var Ui, ei, Ri
    }(li.Component);
    ri(ji, "displayName", "ZAxis"), ri(ji, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var ni = Ui(9695),
      Vi = Ui(9548),
      Hi = Ui(9611),
      Ei = Ui(8501),
      fi = Ui(9471),
      Ni = Ui(8793),
      yi = Ui(9371),
      Ki = Ui(9629),
      ci = ["option", "isActive"];

    function oi() {
      return oi = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, oi.apply(this, arguments)
    }

    function Fi(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if (Object.prototype.hasOwnProperty.call(ii, ei)) {
            if (ui.indexOf(ei) >= 0) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }

    function xi(ii) {
      var ui = ii.option,
        Ui = ii.isActive,
        ei = Fi(ii, ci);
      return "string" === typeof ui ? li.createElement(Ki.c, oi({
        option: li.createElement(yi.d, oi({
          type: ui
        }, ei)),
        isActive: Ui,
        shapeType: "symbols"
      }, ei)) : li.createElement(Ki.c, oi({
        option: ui,
        isActive: Ui,
        shapeType: "symbols"
      }, ei))
    }

    function ai(ii) {
      return ai = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, ai(ii)
    }

    function Ai() {
      return Ai = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, Ai.apply(this, arguments)
    }

    function Mi(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function bi(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Mi(Object(Ui), !0).forEach((function(ui) {
          iu(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Mi(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function Ji(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, uu(ei.key), ei)
      }
    }

    function wi(ii, ui, Ui) {
      return ui = Li(ui),
        function(ii, ui) {
          if (ui && ("object" === ai(ui) || "function" === typeof ui)) return ui;
          if (void 0 !== ui) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ii) {
            if (void 0 === ii) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ii
          }(ii)
        }(ii, Bi() ? Reflect.construct(ui, Ui || [], Li(ii).constructor) : ui.apply(ii, Ui))
    }

    function Bi() {
      try {
        var ii = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ii) {}
      return (Bi = function() {
        return !!ii
      })()
    }

    function Li(ii) {
      return Li = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ii) {
        return ii.__proto__ || Object.getPrototypeOf(ii)
      }, Li(ii)
    }

    function Ci(ii, ui) {
      return Ci = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ii, ui) {
        return ii.__proto__ = ui, ii
      }, Ci(ii, ui)
    }

    function iu(ii, ui, Ui) {
      return (ui = uu(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function uu(ii) {
      var ui = function(ii, ui) {
        if ("object" != ai(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != ai(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == ai(ui) ? ui : ui + ""
    }
    var Uu = function(ii) {
      function ui() {
        var ii;
        ! function(ii, ui) {
          if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
        }(this, ui);
        for (var Ui = arguments.length, ei = new Array(Ui), Ri = 0; Ri < Ui; Ri++) ei[Ri] = arguments[Ri];
        return iu(ii = wi(this, ui, [].concat(ei)), "state", {
          isAnimationFinished: !1
        }), iu(ii, "handleAnimationEnd", (function() {
          ii.setState({
            isAnimationFinished: !0
          })
        })), iu(ii, "handleAnimationStart", (function() {
          ii.setState({
            isAnimationFinished: !1
          })
        })), iu(ii, "id", (0, Ei.K)("recharts-scatter-")), ii
      }
      return function(ii, ui) {
        if ("function" !== typeof ui && null !== ui) throw new TypeError("Super expression must either be null or a function");
        ii.prototype = Object.create(ui && ui.prototype, {
          constructor: {
            value: ii,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ii, "prototype", {
          writable: !1
        }), ui && Ci(ii, ui)
      }(ui, ii), Ui = ui, ei = [{
        key: "renderSymbolsStatically",
        value: function(ii) {
          var ui = this,
            Ui = this.props,
            ei = Ui.shape,
            Ri = Ui.activeShape,
            Wi = Ui.activeIndex,
            mi = (0, Yi.e)(this.props, !1);
          return ii.map((function(ii, Ui) {
            var Gi = Wi === Ui,
              Ii = Gi ? Ri : ei,
              vi = bi(bi({}, mi), ii);
            return li.createElement(Qi.d, Ai({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === ii || void 0 === ii ? void 0 : ii.cx, "-").concat(null === ii || void 0 === ii ? void 0 : ii.cy, "-").concat(null === ii || void 0 === ii ? void 0 : ii.size, "-").concat(Ui)
            }, (0, Ni.s)(ui.props, ii, Ui), {
              role: "img"
            }), li.createElement(xi, Ai({
              option: Ii,
              isActive: Gi,
              key: "symbol-".concat(Ui)
            }, vi)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var ii = this,
            ui = this.props,
            Ui = ui.points,
            ei = ui.isAnimationActive,
            Ri = ui.animationBegin,
            Wi = ui.animationDuration,
            mi = ui.animationEasing,
            Ii = ui.animationId,
            vi = this.state.prevPoints;
          return li.createElement(Gi.d, {
            NS: Ri,
            duration: Wi,
            isActive: ei,
            easing: mi,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(Ii),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(ui) {
            var ei = ui.t,
              Ri = Ui.map((function(ii, ui) {
                var Ui = vi && vi[ui];
                if (Ui) {
                  var Ri = (0, Ei.w)(Ui.cx, ii.cx),
                    Wi = (0, Ei.w)(Ui.cy, ii.cy),
                    mi = (0, Ei.w)(Ui.size, ii.size);
                  return bi(bi({}, ii), {}, {
                    cx: Ri(ei),
                    cy: Wi(ei),
                    size: mi(ei)
                  })
                }
                var li = (0, Ei.w)(0, ii.size);
                return bi(bi({}, ii), {}, {
                  size: li(ei)
                })
              }));
            return li.createElement(Qi.d, null, ii.renderSymbolsStatically(Ri))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var ii = this.props,
            ui = ii.points,
            Ui = ii.isAnimationActive,
            ei = this.state.prevPoints;
          return !(Ui && ui && ui.length) || ei && Pi()(ei, ui) ? this.renderSymbolsStatically(ui) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var ii = this.props,
            ui = ii.points,
            Ui = ii.xAxis,
            ei = ii.yAxis,
            Ri = ii.children,
            Wi = (0, Yi.i)(Ri, Vi.e);
          return Wi ? Wi.map((function(ii, Ri) {
            var Wi = ii.props,
              mi = Wi.direction,
              Gi = Wi.dataKey;
            return li.cloneElement(ii, {
              key: "".concat(mi, "-").concat(Gi, "-").concat(ui[Ri]),
              data: ui,
              xAxis: Ui,
              yAxis: ei,
              layout: "x" === mi ? "vertical" : "horizontal",
              dataPointFormatter: function(ii, ui) {
                return {
                  x: ii.cx,
                  y: ii.cy,
                  value: "x" === mi ? +ii.node.x : +ii.node.y,
                  errorVal: (0, fi.hb)(ii, ui)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var ii, ui, Ui = this.props,
            ei = Ui.points,
            Ri = Ui.line,
            Wi = Ui.lineType,
            mi = Ui.lineJointType,
            Gi = (0, Yi.e)(this.props, !1),
            Ii = (0, Yi.e)(Ri, !1);
          if ("joint" === Wi) ii = ei.map((function(ii) {
            return {
              x: ii.cx,
              y: ii.cy
            }
          }));
          else if ("fitting" === Wi) {
            var vi = (0, Ei.m)(ei),
              Si = vi.xmin,
              Pi = vi.xmax,
              Di = vi.a,
              Xi = vi.b,
              zi = function(ii) {
                return Di * ii + Xi
              };
            ii = [{
              x: Si,
              y: zi(Si)
            }, {
              x: Pi,
              y: zi(Pi)
            }]
          }
          var di = bi(bi(bi({}, Gi), {}, {
            fill: "none",
            stroke: Gi && Gi.fill
          }, Ii), {}, {
            points: ii
          });
          return ui = li.isValidElement(Ri) ? li.cloneElement(Ri, di) : Zi()(Ri) ? Ri(di) : li.createElement(ni.b, Ai({}, di, {
            type: mi
          })), li.createElement(Qi.d, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, ui)
        }
      }, {
        key: "render",
        value: function() {
          var ii = this.props,
            ui = ii.hide,
            Ui = ii.points,
            ei = ii.line,
            Ri = ii.className,
            Wi = ii.xAxis,
            mi = ii.yAxis,
            Gi = ii.left,
            Ii = ii.top,
            Si = ii.width,
            Pi = ii.height,
            Di = ii.id,
            Zi = ii.isAnimationActive;
          if (ui || !Ui || !Ui.length) return null;
          var Yi = this.state.isAnimationFinished,
            di = (0, Xi.c)("recharts-scatter", Ri),
            si = Wi && Wi.allowDataOverflow,
            Oi = mi && mi.allowDataOverflow,
            ti = si || Oi,
            Ti = vi()(Di) ? this.id : Di;
          return li.createElement(Qi.d, {
            className: di,
            clipPath: ti ? "url(#clipPath-".concat(Ti, ")") : null
          }, si || Oi ? li.createElement("defs", null, li.createElement("clipPath", {
            id: "clipPath-".concat(Ti)
          }, li.createElement("rect", {
            x: si ? Gi : Gi - Si / 2,
            y: Oi ? Ii : Ii - Pi / 2,
            width: si ? Si : 2 * Si,
            height: Oi ? Pi : 2 * Pi
          }))) : null, ei && this.renderLine(), this.renderErrorBar(), li.createElement(Qi.d, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!Zi || Yi) && zi.b.renderCallByParent(this.props, Ui))
        }
      }], Ri = [{
        key: "getDerivedStateFromProps",
        value: function(ii, ui) {
          return ii.animationId !== ui.prevAnimationId ? {
            prevAnimationId: ii.animationId,
            curPoints: ii.points,
            prevPoints: ui.curPoints
          } : ii.points !== ui.curPoints ? {
            curPoints: ii.points
          } : null
        }
      }], ei && Ji(Ui.prototype, ei), Ri && Ji(Ui, Ri), Object.defineProperty(Ui, "prototype", {
        writable: !1
      }), Ui;
      var Ui, ei, Ri
    }(li.PureComponent);
    iu(Uu, "displayName", "Scatter"), iu(Uu, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !di.e.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), iu(Uu, "getComposedData", (function(ii) {
      var ui = ii.xAxis,
        Ui = ii.yAxis,
        ei = ii.zAxis,
        Ri = ii.item,
        Wi = ii.displayedData,
        mi = ii.xAxisTicks,
        li = ii.yAxisTicks,
        Gi = ii.offset,
        Ii = Ri.props.tooltipType,
        Si = (0, Yi.i)(Ri.props.children, Hi.d),
        Pi = vi()(ui.dataKey) ? Ri.props.dataKey : ui.dataKey,
        Di = vi()(Ui.dataKey) ? Ri.props.dataKey : Ui.dataKey,
        Zi = ei && ei.dataKey,
        Xi = ei ? ei.range : ji.defaultProps.range,
        Qi = Xi && Xi[0],
        zi = ui.scale.bandwidth ? ui.scale.bandwidth() : 0,
        di = Ui.scale.bandwidth ? Ui.scale.bandwidth() : 0,
        si = Wi.map((function(ii, Wi) {
          var Gi = (0, fi.hb)(ii, Pi),
            Xi = (0, fi.hb)(ii, Di),
            Yi = !vi()(Zi) && (0, fi.hb)(ii, Zi) || "-",
            si = [{
              name: vi()(ui.dataKey) ? Ri.props.name : ui.name || ui.dataKey,
              unit: ui.unit || "",
              value: Gi,
              payload: ii,
              dataKey: Pi,
              type: Ii
            }, {
              name: vi()(Ui.dataKey) ? Ri.props.name : Ui.name || Ui.dataKey,
              unit: Ui.unit || "",
              value: Xi,
              payload: ii,
              dataKey: Di,
              type: Ii
            }];
          "-" !== Yi && si.push({
            name: ei.name || ei.dataKey,
            unit: ei.unit || "",
            value: Yi,
            payload: ii,
            dataKey: Zi,
            type: Ii
          });
          var Oi = (0, fi.E)({
              axis: ui,
              ticks: mi,
              bandSize: zi,
              entry: ii,
              index: Wi,
              dataKey: Pi
            }),
            ti = (0, fi.E)({
              axis: Ui,
              ticks: li,
              bandSize: di,
              entry: ii,
              index: Wi,
              dataKey: Di
            }),
            Ti = "-" !== Yi ? ei.scale(Yi) : Qi,
            qi = Math.sqrt(Math.max(Ti, 0) / Math.PI);
          return bi(bi({}, ii), {}, {
            cx: Oi,
            cy: ti,
            x: Oi - qi,
            y: ti - qi,
            xAxis: ui,
            yAxis: Ui,
            zAxis: ei,
            width: 2 * qi,
            height: 2 * qi,
            size: Ti,
            node: {
              x: Gi,
              y: Xi,
              z: Yi
            },
            tooltipPayload: si,
            tooltipPosition: {
              x: Oi,
              y: ti
            },
            payload: ii
          }, Si && Si[Wi] && Si[Wi].props)
        }));
      return bi({
        points: si
      }, Gi)
    }));
    var eu = Ui(9710),
      Ru = Ui(9724),
      Wu = Ui(9573),
      mu = (0, ei.e)({
        chartName: "ComposedChart",
        GraphicalChild: [mi.c, Ri.c, Wi.e, Uu],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: eu.e
        }, {
          axisType: "yAxis",
          AxisComp: Ru.b
        }, {
          axisType: "zAxis",
          AxisComp: ji
        }],
        formatAxisMap: Wu.f
      })
  },
  8804: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => FU
    });
    var ei = Ui(80),
      Ri = Ui(8760),
      Wi = Ui.n(Ri),
      mi = Ui(8590),
      li = Ui.n(mi),
      Gi = Ui(8811),
      Ii = Ui.n(Gi),
      vi = Ui(8528),
      Si = Ui.n(vi),
      Pi = Ui(8855),
      Di = Ui.n(Pi),
      Zi = Ui(8428),
      Xi = Ui.n(Zi),
      Qi = Ui(8421),
      zi = Ui(9289),
      Yi = Ui(9296),
      di = Ui(9300),
      si = Ui(9304),
      Oi = Ui(9366),
      ti = Ui(9434),
      Ti = Ui(9443),
      qi = Ui(8774),
      gi = Ui(9476),
      ri = Ui(9455),
      ki = Ui(9471),
      ji = Ui(8501);

    function ni(ii) {
      return ni = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, ni(ii)
    }

    function Vi(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Hi(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Vi(Object(Ui), !0).forEach((function(ui) {
          Ei(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Vi(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function Ei(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != ni(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != ni(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == ni(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }
    var fi = ["Webkit", "Moz", "O", "ms"];

    function Ni(ii) {
      return Ni = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Ni(ii)
    }

    function yi() {
      return yi = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, yi.apply(this, arguments)
    }

    function Ki(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function ci(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Ki(Object(Ui), !0).forEach((function(ui) {
          Mi(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Ki(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function oi(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, bi(ei.key), ei)
      }
    }

    function Fi(ii, ui, Ui) {
      return ui = ai(ui),
        function(ii, ui) {
          if (ui && ("object" === Ni(ui) || "function" === typeof ui)) return ui;
          if (void 0 !== ui) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ii) {
            if (void 0 === ii) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ii
          }(ii)
        }(ii, xi() ? Reflect.construct(ui, Ui || [], ai(ii).constructor) : ui.apply(ii, Ui))
    }

    function xi() {
      try {
        var ii = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ii) {}
      return (xi = function() {
        return !!ii
      })()
    }

    function ai(ii) {
      return ai = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ii) {
        return ii.__proto__ || Object.getPrototypeOf(ii)
      }, ai(ii)
    }

    function Ai(ii, ui) {
      return Ai = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ii, ui) {
        return ii.__proto__ = ui, ii
      }, Ai(ii, ui)
    }

    function Mi(ii, ui, Ui) {
      return (ui = bi(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function bi(ii) {
      var ui = function(ii, ui) {
        if ("object" != Ni(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != Ni(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == Ni(ui) ? ui : ui + ""
    }
    var Ji = function(ii) {
        return ii.changedTouches && !!ii.changedTouches.length
      },
      wi = function(ii) {
        function ui(ii) {
          var Ui;
          return function(ii, ui) {
            if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
          }(this, ui), Mi(Ui = Fi(this, ui, [ii]), "handleDrag", (function(ii) {
            Ui.leaveTimer && (clearTimeout(Ui.leaveTimer), Ui.leaveTimer = null), Ui.state.isTravellerMoving ? Ui.handleTravellerMove(ii) : Ui.state.isSlideMoving && Ui.handleSlideDrag(ii)
          })), Mi(Ui, "handleTouchMove", (function(ii) {
            null != ii.changedTouches && ii.changedTouches.length > 0 && Ui.handleDrag(ii.changedTouches[0])
          })), Mi(Ui, "handleDragEnd", (function() {
            Ui.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var ii = Ui.props,
                ui = ii.endIndex,
                ei = ii.onDragEnd,
                Ri = ii.startIndex;
              null === ei || void 0 === ei || ei({
                endIndex: ui,
                startIndex: Ri
              })
            })), Ui.detachDragEndListener()
          })), Mi(Ui, "handleLeaveWrapper", (function() {
            (Ui.state.isTravellerMoving || Ui.state.isSlideMoving) && (Ui.leaveTimer = window.setTimeout(Ui.handleDragEnd, Ui.props.leaveTimeOut))
          })), Mi(Ui, "handleEnterSlideOrTraveller", (function() {
            Ui.setState({
              isTextActive: !0
            })
          })), Mi(Ui, "handleLeaveSlideOrTraveller", (function() {
            Ui.setState({
              isTextActive: !1
            })
          })), Mi(Ui, "handleSlideDragStart", (function(ii) {
            var ui = Ji(ii) ? ii.changedTouches[0] : ii;
            Ui.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: ui.pageX
            }), Ui.attachDragEndListener()
          })), Ui.travellerDragStartHandlers = {
            startX: Ui.handleTravellerDragStart.bind(Ui, "startX"),
            endX: Ui.handleTravellerDragStart.bind(Ui, "endX")
          }, Ui.state = {}, Ui
        }
        return function(ii, ui) {
          if ("function" !== typeof ui && null !== ui) throw new TypeError("Super expression must either be null or a function");
          ii.prototype = Object.create(ui && ui.prototype, {
            constructor: {
              value: ii,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ii, "prototype", {
            writable: !1
          }), ui && Ai(ii, ui)
        }(ui, ii), Ui = ui, Ri = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(ii) {
            var Ui = ii.startX,
              ei = ii.endX,
              Ri = this.state.scaleValues,
              Wi = this.props,
              mi = Wi.gap,
              li = Wi.data.length - 1,
              Gi = Math.min(Ui, ei),
              Ii = Math.max(Ui, ei),
              vi = ui.getIndexInRange(Ri, Gi),
              Si = ui.getIndexInRange(Ri, Ii);
            return {
              startIndex: vi - vi % mi,
              endIndex: Si === li ? li : Si - Si % mi
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(ii) {
            var ui = this.props,
              Ui = ui.data,
              ei = ui.tickFormatter,
              Ri = ui.dataKey,
              Wi = (0, ki.hb)(Ui[ii], Ri, ii);
            return li()(ei) ? ei(Wi, ii) : Wi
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
          value: function(ii) {
            var ui = this.state,
              Ui = ui.slideMoveStartX,
              ei = ui.startX,
              Ri = ui.endX,
              Wi = this.props,
              mi = Wi.x,
              li = Wi.width,
              Gi = Wi.travellerWidth,
              Ii = Wi.startIndex,
              vi = Wi.endIndex,
              Si = Wi.onChange,
              Pi = ii.pageX - Ui;
            Pi > 0 ? Pi = Math.min(Pi, mi + li - Gi - Ri, mi + li - Gi - ei) : Pi < 0 && (Pi = Math.max(Pi, mi - ei, mi - Ri));
            var Di = this.getIndex({
              startX: ei + Pi,
              endX: Ri + Pi
            });
            Di.startIndex === Ii && Di.endIndex === vi || !Si || Si(Di), this.setState({
              startX: ei + Pi,
              endX: Ri + Pi,
              slideMoveStartX: ii.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(ii, ui) {
            var Ui = Ji(ui) ? ui.changedTouches[0] : ui;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: ii,
              brushMoveStartX: Ui.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(ii) {
            var ui = this.state,
              Ui = ui.brushMoveStartX,
              ei = ui.movingTravellerId,
              Ri = ui.endX,
              Wi = ui.startX,
              mi = this.state[ei],
              li = this.props,
              Gi = li.x,
              Ii = li.width,
              vi = li.travellerWidth,
              Si = li.onChange,
              Pi = li.gap,
              Di = li.data,
              Zi = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              Xi = ii.pageX - Ui;
            Xi > 0 ? Xi = Math.min(Xi, Gi + Ii - vi - mi) : Xi < 0 && (Xi = Math.max(Xi, Gi - mi)), Zi[ei] = mi + Xi;
            var Qi = this.getIndex(Zi),
              zi = Qi.startIndex,
              Yi = Qi.endIndex;
            this.setState(Mi(Mi({}, ei, mi + Xi), "brushMoveStartX", ii.pageX), (function() {
              Si && function() {
                var ii = Di.length - 1;
                return "startX" === ei && (Ri > Wi ? zi % Pi === 0 : Yi % Pi === 0) || Ri < Wi && Yi === ii || "endX" === ei && (Ri > Wi ? Yi % Pi === 0 : zi % Pi === 0) || Ri > Wi && Yi === ii
              }() && Si(Qi)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(ii, ui) {
            var Ui = this,
              ei = this.state,
              Ri = ei.scaleValues,
              Wi = ei.startX,
              mi = ei.endX,
              li = this.state[ui],
              Gi = Ri.indexOf(li);
            if (-1 !== Gi) {
              var Ii = Gi + ii;
              if (!(-1 === Ii || Ii >= Ri.length)) {
                var vi = Ri[Ii];
                "startX" === ui && vi >= mi || "endX" === ui && vi <= Wi || this.setState(Mi({}, ui, vi), (function() {
                  Ui.props.onChange(Ui.getIndex({
                    startX: Ui.state.startX,
                    endX: Ui.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var ii = this.props,
              ui = ii.x,
              Ui = ii.y,
              Ri = ii.width,
              Wi = ii.height,
              mi = ii.fill,
              li = ii.stroke;
            return ei.createElement("rect", {
              stroke: li,
              fill: mi,
              x: ui,
              y: Ui,
              width: Ri,
              height: Wi
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var ii = this.props,
              ui = ii.x,
              Ui = ii.y,
              Ri = ii.width,
              Wi = ii.height,
              mi = ii.data,
              li = ii.children,
              Gi = ii.padding,
              Ii = ei.Children.only(li);
            return Ii ? ei.cloneElement(Ii, {
              x: ui,
              y: Ui,
              width: Ri,
              height: Wi,
              margin: Gi,
              compact: !0,
              data: mi
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(ii, Ui) {
            var Ri, Wi, mi = this,
              li = this.props,
              Gi = li.y,
              Ii = li.travellerWidth,
              vi = li.height,
              Si = li.traveller,
              Pi = li.ariaLabel,
              Di = li.data,
              Zi = li.startIndex,
              Xi = li.endIndex,
              Qi = Math.max(ii, this.props.x),
              zi = ci(ci({}, (0, qi.e)(this.props, !1)), {}, {
                x: Qi,
                y: Gi,
                width: Ii,
                height: vi
              }),
              Yi = Pi || "Min value: ".concat(null === (Ri = Di[Zi]) || void 0 === Ri ? void 0 : Ri.name, ", Max value: ").concat(null === (Wi = Di[Xi]) || void 0 === Wi ? void 0 : Wi.name);
            return ei.createElement(di.d, {
              tabIndex: 0,
              role: "slider",
              "aria-label": Yi,
              "aria-valuenow": ii,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[Ui],
              onTouchStart: this.travellerDragStartHandlers[Ui],
              onKeyDown: function(ii) {
                ["ArrowLeft", "ArrowRight"].includes(ii.key) && (ii.preventDefault(), ii.stopPropagation(), mi.handleTravellerMoveKeyboard("ArrowRight" === ii.key ? 1 : -1, Ui))
              },
              onFocus: function() {
                mi.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                mi.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, ui.renderTraveller(Si, zi))
          }
        }, {
          key: "renderSlide",
          value: function(ii, ui) {
            var Ui = this.props,
              Ri = Ui.y,
              Wi = Ui.height,
              mi = Ui.stroke,
              li = Ui.travellerWidth,
              Gi = Math.min(ii, ui) + li,
              Ii = Math.max(Math.abs(ui - ii) - li, 0);
            return ei.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: mi,
              fillOpacity: .2,
              x: Gi,
              y: Ri,
              width: Ii,
              height: Wi
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var ii = this.props,
              ui = ii.startIndex,
              Ui = ii.endIndex,
              Ri = ii.y,
              Wi = ii.height,
              mi = ii.travellerWidth,
              li = ii.stroke,
              Gi = this.state,
              Ii = Gi.startX,
              vi = Gi.endX,
              Si = {
                pointerEvents: "none",
                fill: li
              };
            return ei.createElement(di.d, {
              className: "recharts-brush-texts"
            }, ei.createElement(ri.b, yi({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(Ii, vi) - 5,
              y: Ri + Wi / 2
            }, Si), this.getTextOfTick(ui)), ei.createElement(ri.b, yi({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(Ii, vi) + mi + 5,
              y: Ri + Wi / 2
            }, Si), this.getTextOfTick(Ui)))
          }
        }, {
          key: "render",
          value: function() {
            var ii = this.props,
              ui = ii.data,
              Ui = ii.className,
              Ri = ii.children,
              Wi = ii.x,
              mi = ii.y,
              li = ii.width,
              Gi = ii.height,
              Ii = ii.alwaysShowText,
              vi = this.state,
              Si = vi.startX,
              Pi = vi.endX,
              Di = vi.isTextActive,
              Zi = vi.isSlideMoving,
              Xi = vi.isTravellerMoving,
              zi = vi.isTravellerFocused;
            if (!ui || !ui.length || !(0, ji.E)(Wi) || !(0, ji.E)(mi) || !(0, ji.E)(li) || !(0, ji.E)(Gi) || li <= 0 || Gi <= 0) return null;
            var Yi = (0, Qi.c)("recharts-brush", Ui),
              si = 1 === ei.Children.count(Ri),
              Oi = function(ii, ui) {
                if (!ii) return null;
                var Ui = ii.replace(/(\w)/, (function(ii) {
                    return ii.toUpperCase()
                  })),
                  ei = fi.reduce((function(ii, ei) {
                    return Hi(Hi({}, ii), {}, Ei({}, ei + Ui, ui))
                  }), {});
                return ei[ii] = ui, ei
              }("userSelect", "none");
            return ei.createElement(di.d, {
              className: Yi,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: Oi
            }, this.renderBackground(), si && this.renderPanorama(), this.renderSlide(Si, Pi), this.renderTravellerLayer(Si, "startX"), this.renderTravellerLayer(Pi, "endX"), (Di || Zi || Xi || zi || Ii) && this.renderText())
          }
        }], Wi = [{
          key: "renderDefaultTraveller",
          value: function(ii) {
            var ui = ii.x,
              Ui = ii.y,
              Ri = ii.width,
              Wi = ii.height,
              mi = ii.stroke,
              li = Math.floor(Ui + Wi / 2) - 1;
            return ei.createElement(ei.Fragment, null, ei.createElement("rect", {
              x: ui,
              y: Ui,
              width: Ri,
              height: Wi,
              fill: mi,
              stroke: "none"
            }), ei.createElement("line", {
              x1: ui + 1,
              y1: li,
              x2: ui + Ri - 1,
              y2: li,
              fill: "none",
              stroke: "#fff"
            }), ei.createElement("line", {
              x1: ui + 1,
              y1: li + 2,
              x2: ui + Ri - 1,
              y2: li + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(ii, Ui) {
            return ei.isValidElement(ii) ? ei.cloneElement(ii, Ui) : li()(ii) ? ii(Ui) : ui.renderDefaultTraveller(Ui)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(ii, ui) {
            var Ui = ii.data,
              ei = ii.width,
              Ri = ii.x,
              Wi = ii.travellerWidth,
              mi = ii.updateId,
              li = ii.startIndex,
              Gi = ii.endIndex;
            if (Ui !== ui.prevData || mi !== ui.prevUpdateId) return ci({
              prevData: Ui,
              prevTravellerWidth: Wi,
              prevUpdateId: mi,
              prevX: Ri,
              prevWidth: ei
            }, Ui && Ui.length ? function(ii) {
              var ui = ii.data,
                Ui = ii.startIndex,
                ei = ii.endIndex,
                Ri = ii.x,
                Wi = ii.width,
                mi = ii.travellerWidth;
              if (!ui || !ui.length) return {};
              var li = ui.length,
                Gi = (0, gi.i)().domain(Ii()(0, li)).range([Ri, Ri + Wi - mi]),
                vi = Gi.domain().map((function(ii) {
                  return Gi(ii)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: Gi(Ui),
                endX: Gi(ei),
                scale: Gi,
                scaleValues: vi
              }
            }({
              data: Ui,
              width: ei,
              x: Ri,
              travellerWidth: Wi,
              startIndex: li,
              endIndex: Gi
            }) : {
              scale: null,
              scaleValues: null
            });
            if (ui.scale && (ei !== ui.prevWidth || Ri !== ui.prevX || Wi !== ui.prevTravellerWidth)) {
              ui.scale.range([Ri, Ri + ei - Wi]);
              var vi = ui.scale.domain().map((function(ii) {
                return ui.scale(ii)
              }));
              return {
                prevData: Ui,
                prevTravellerWidth: Wi,
                prevUpdateId: mi,
                prevX: Ri,
                prevWidth: ei,
                startX: ui.scale(ii.startIndex),
                endX: ui.scale(ii.endIndex),
                scaleValues: vi
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(ii, ui) {
            for (var Ui = 0, ei = ii.length - 1; ei - Ui > 1;) {
              var Ri = Math.floor((Ui + ei) / 2);
              ii[Ri] > ui ? ei = Ri : Ui = Ri
            }
            return ui >= ii[ei] ? ei : Ui
          }
        }], Ri && oi(Ui.prototype, Ri), Wi && oi(Ui, Wi), Object.defineProperty(Ui, "prototype", {
          writable: !1
        }), Ui;
        var Ui, Ri, Wi
      }(ei.PureComponent);
    Mi(wi, "displayName", "Brush"), Mi(wi, "defaultProps", {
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
    var Bi = Ui(9463),
      Li = Ui(9550),
      Ci = Ui(9559),
      iu = Ui(9564),
      uu = Ui(9573),
      Uu = Ui(8769);

    function eu() {
      return eu = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, eu.apply(this, arguments)
    }

    function Ru(ii) {
      return Ru = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Ru(ii)
    }

    function Wu(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function mu(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Wu(Object(Ui), !0).forEach((function(ui) {
          Pu(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Wu(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function lu(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, Du(ei.key), ei)
      }
    }

    function Gu(ii, ui, Ui) {
      return ui = vu(ui),
        function(ii, ui) {
          if (ui && ("object" === Ru(ui) || "function" === typeof ui)) return ui;
          if (void 0 !== ui) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ii) {
            if (void 0 === ii) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ii
          }(ii)
        }(ii, Iu() ? Reflect.construct(ui, Ui || [], vu(ii).constructor) : ui.apply(ii, Ui))
    }

    function Iu() {
      try {
        var ii = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ii) {}
      return (Iu = function() {
        return !!ii
      })()
    }

    function vu(ii) {
      return vu = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ii) {
        return ii.__proto__ || Object.getPrototypeOf(ii)
      }, vu(ii)
    }

    function Su(ii, ui) {
      return Su = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ii, ui) {
        return ii.__proto__ = ui, ii
      }, Su(ii, ui)
    }

    function Pu(ii, ui, Ui) {
      return (ui = Du(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function Du(ii) {
      var ui = function(ii, ui) {
        if ("object" != Ru(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != Ru(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == Ru(ui) ? ui : ui + ""
    }
    var Zu = function(ii) {
      function ui() {
        return function(ii, ui) {
          if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
        }(this, ui), Gu(this, ui, arguments)
      }
      return function(ii, ui) {
        if ("function" !== typeof ui && null !== ui) throw new TypeError("Super expression must either be null or a function");
        ii.prototype = Object.create(ui && ui.prototype, {
          constructor: {
            value: ii,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ii, "prototype", {
          writable: !1
        }), ui && Su(ii, ui)
      }(ui, ii), Ui = ui, (Ri = [{
        key: "render",
        value: function() {
          var ii = this.props,
            Ui = ii.x,
            Ri = ii.y,
            Wi = ii.r,
            mi = ii.alwaysShow,
            li = ii.clipPathId,
            Gi = (0, ji.C)(Ui),
            Ii = (0, ji.C)(Ri);
          if ((0, Uu.c)(void 0 === mi, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !Gi || !Ii) return null;
          var vi = function(ii) {
            var ui = ii.x,
              Ui = ii.y,
              ei = ii.xAxis,
              Ri = ii.yAxis,
              Wi = (0, uu.d)({
                x: ei.scale,
                y: Ri.scale
              }),
              mi = Wi.apply({
                x: ui,
                y: Ui
              }, {
                bandAware: !0
              });
            return (0, iu.b)(ii, "discard") && !Wi.isInRange(mi) ? null : mi
          }(this.props);
          if (!vi) return null;
          var Si = vi.x,
            Pi = vi.y,
            Di = this.props,
            Zi = Di.shape,
            Xi = Di.className,
            zi = mu(mu({
              clipPath: (0, iu.b)(this.props, "hidden") ? "url(#".concat(li, ")") : void 0
            }, (0, qi.e)(this.props, !0)), {}, {
              cx: Si,
              cy: Pi
            });
          return ei.createElement(di.d, {
            className: (0, Qi.c)("recharts-reference-dot", Xi)
          }, ui.renderDot(Zi, zi), Ci.c.renderCallByParent(this.props, {
            x: Si - Wi,
            y: Pi - Wi,
            width: 2 * Wi,
            height: 2 * Wi
          }))
        }
      }]) && lu(Ui.prototype, Ri), Wi && lu(Ui, Wi), Object.defineProperty(Ui, "prototype", {
        writable: !1
      }), Ui;
      var Ui, Ri, Wi
    }(ei.Component);
    Pu(Zu, "displayName", "ReferenceDot"), Pu(Zu, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), Pu(Zu, "renderDot", (function(ii, ui) {
      return ei.isValidElement(ii) ? ei.cloneElement(ii, ui) : li()(ii) ? ii(ui) : ei.createElement(ti.e, eu({}, ui, {
        cx: ui.cx,
        cy: ui.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var Xu = Ui(9655);

    function Qu() {
      return Qu = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, Qu.apply(this, arguments)
    }

    function zu(ii) {
      return zu = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, zu(ii)
    }

    function Yu(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function du(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Yu(Object(Ui), !0).forEach((function(ui) {
          hu(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Yu(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function su(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, gu(ei.key), ei)
      }
    }

    function Ou(ii, ui, Ui) {
      return ui = Tu(ui),
        function(ii, ui) {
          if (ui && ("object" === zu(ui) || "function" === typeof ui)) return ui;
          if (void 0 !== ui) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ii) {
            if (void 0 === ii) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ii
          }(ii)
        }(ii, tu() ? Reflect.construct(ui, Ui || [], Tu(ii).constructor) : ui.apply(ii, Ui))
    }

    function tu() {
      try {
        var ii = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ii) {}
      return (tu = function() {
        return !!ii
      })()
    }

    function Tu(ii) {
      return Tu = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ii) {
        return ii.__proto__ || Object.getPrototypeOf(ii)
      }, Tu(ii)
    }

    function qu(ii, ui) {
      return qu = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ii, ui) {
        return ii.__proto__ = ui, ii
      }, qu(ii, ui)
    }

    function hu(ii, ui, Ui) {
      return (ui = gu(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function gu(ii) {
      var ui = function(ii, ui) {
        if ("object" != zu(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != zu(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == zu(ui) ? ui : ui + ""
    }
    var ru = function(ii) {
      function ui() {
        return function(ii, ui) {
          if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
        }(this, ui), Ou(this, ui, arguments)
      }
      return function(ii, ui) {
        if ("function" !== typeof ui && null !== ui) throw new TypeError("Super expression must either be null or a function");
        ii.prototype = Object.create(ui && ui.prototype, {
          constructor: {
            value: ii,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ii, "prototype", {
          writable: !1
        }), ui && qu(ii, ui)
      }(ui, ii), Ui = ui, (Ri = [{
        key: "render",
        value: function() {
          var ii = this.props,
            Ui = ii.x1,
            Ri = ii.x2,
            Wi = ii.y1,
            mi = ii.y2,
            li = ii.className,
            Gi = ii.alwaysShow,
            Ii = ii.clipPathId;
          (0, Uu.c)(void 0 === Gi, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var vi = (0, ji.C)(Ui),
            Si = (0, ji.C)(Ri),
            Pi = (0, ji.C)(Wi),
            Di = (0, ji.C)(mi),
            Zi = this.props.shape;
          if (!vi && !Si && !Pi && !Di && !Zi) return null;
          var Xi = function(ii, ui, Ui, ei, Ri) {
            var Wi = Ri.x1,
              mi = Ri.x2,
              li = Ri.y1,
              Gi = Ri.y2,
              Ii = Ri.xAxis,
              vi = Ri.yAxis;
            if (!Ii || !vi) return null;
            var Si = (0, uu.d)({
                x: Ii.scale,
                y: vi.scale
              }),
              Pi = {
                x: ii ? Si.x.apply(Wi, {
                  position: "start"
                }) : Si.x.rangeMin,
                y: Ui ? Si.y.apply(li, {
                  position: "start"
                }) : Si.y.rangeMin
              },
              Di = {
                x: ui ? Si.x.apply(mi, {
                  position: "end"
                }) : Si.x.rangeMax,
                y: ei ? Si.y.apply(Gi, {
                  position: "end"
                }) : Si.y.rangeMax
              };
            return !(0, iu.b)(Ri, "discard") || Si.isInRange(Pi) && Si.isInRange(Di) ? (0, uu.k)(Pi, Di) : null
          }(vi, Si, Pi, Di, this.props);
          if (!Xi && !Zi) return null;
          var zi = (0, iu.b)(this.props, "hidden") ? "url(#".concat(Ii, ")") : void 0;
          return ei.createElement(di.d, {
            className: (0, Qi.c)("recharts-reference-area", li)
          }, ui.renderRect(Zi, du(du({
            clipPath: zi
          }, (0, qi.e)(this.props, !0)), Xi)), Ci.c.renderCallByParent(this.props, Xi))
        }
      }]) && su(Ui.prototype, Ri), Wi && su(Ui, Wi), Object.defineProperty(Ui, "prototype", {
        writable: !1
      }), Ui;
      var Ui, Ri, Wi
    }(ei.Component);

    function ku(ii) {
      return function(ii) {
        if (Array.isArray(ii)) return ju(ii)
      }(ii) || function(ii) {
        if ("undefined" !== typeof Symbol && null != ii[Symbol.iterator] || null != ii["@@iterator"]) return Array.from(ii)
      }(ii) || function(ii, ui) {
        if (!ii) return;
        if ("string" === typeof ii) return ju(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        "Object" === Ui && ii.constructor && (Ui = ii.constructor.name);
        if ("Map" === Ui || "Set" === Ui) return Array.from(ii);
        if ("Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui)) return ju(ii, ui)
      }(ii) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ju(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }
    hu(ru, "displayName", "ReferenceArea"), hu(ru, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), hu(ru, "renderRect", (function(ii, ui) {
      return ei.isValidElement(ii) ? ei.cloneElement(ii, ui) : li()(ii) ? ii(ui) : ei.createElement(Ti.c, Qu({}, ui, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var nu = function(ii, ui, Ui, ei, Ri) {
        var Wi = (0, qi.i)(ii, Xu.c),
          mi = (0, qi.i)(ii, Zu),
          li = [].concat(ku(Wi), ku(mi)),
          Gi = (0, qi.i)(ii, ru),
          Ii = "".concat(ei, "Id"),
          vi = ei[0],
          Si = ui;
        if (li.length && (Si = li.reduce((function(ii, ui) {
            if (ui.props[Ii] === Ui && (0, iu.b)(ui.props, "extendDomain") && (0, ji.E)(ui.props[vi])) {
              var ei = ui.props[vi];
              return [Math.min(ii[0], ei), Math.max(ii[1], ei)]
            }
            return ii
          }), Si)), Gi.length) {
          var Pi = "".concat(vi, "1"),
            Di = "".concat(vi, "2");
          Si = Gi.reduce((function(ii, ui) {
            if (ui.props[Ii] === Ui && (0, iu.b)(ui.props, "extendDomain") && (0, ji.E)(ui.props[Pi]) && (0, ji.E)(ui.props[Di])) {
              var ei = ui.props[Pi],
                Ri = ui.props[Di];
              return [Math.min(ii[0], ei, Ri), Math.max(ii[1], ei, Ri)]
            }
            return ii
          }), Si)
        }
        return Ri && Ri.length && (Si = Ri.reduce((function(ii, ui) {
          return (0, ji.E)(ui) ? [Math.min(ii[0], ui), Math.max(ii[1], ui)] : ii
        }), Si)), Si
      },
      Vu = Ui(9562),
      Hu = Ui(8786),
      Eu = Ui(36),
      fu = new(Ui.n(Eu)()),
      Nu = "recharts.syncMouseEvents",
      yu = Ui(8793);

    function Ku(ii) {
      return Ku = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Ku(ii)
    }

    function cu(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, Fu(ei.key), ei)
      }
    }

    function ou(ii, ui, Ui) {
      return (ui = Fu(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function Fu(ii) {
      var ui = function(ii, ui) {
        if ("object" != Ku(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != Ku(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == Ku(ui) ? ui : ui + ""
    }
    var xu = function() {
      return ii = function ii() {
        ! function(ii, ui) {
          if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
        }(this, ii), ou(this, "activeIndex", 0), ou(this, "coordinateList", []), ou(this, "layout", "horizontal")
      }, (ui = [{
        key: "setDetails",
        value: function(ii) {
          var ui, Ui = ii.coordinateList,
            ei = void 0 === Ui ? null : Ui,
            Ri = ii.container,
            Wi = void 0 === Ri ? null : Ri,
            mi = ii.layout,
            li = void 0 === mi ? null : mi,
            Gi = ii.offset,
            Ii = void 0 === Gi ? null : Gi,
            vi = ii.mouseHandlerCallback,
            Si = void 0 === vi ? null : vi;
          this.coordinateList = null !== (ui = null !== ei && void 0 !== ei ? ei : this.coordinateList) && void 0 !== ui ? ui : [], this.container = null !== Wi && void 0 !== Wi ? Wi : this.container, this.layout = null !== li && void 0 !== li ? li : this.layout, this.offset = null !== Ii && void 0 !== Ii ? Ii : this.offset, this.mouseHandlerCallback = null !== Si && void 0 !== Si ? Si : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(ii) {
          if (0 !== this.coordinateList.length) switch (ii.key) {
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
        value: function(ii) {
          this.activeIndex = ii
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var ii, ui;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var Ui = this.container.getBoundingClientRect(),
              ei = Ui.x,
              Ri = Ui.y,
              Wi = Ui.height,
              mi = this.coordinateList[this.activeIndex].coordinate,
              li = (null === (ii = window) || void 0 === ii ? void 0 : ii.scrollX) || 0,
              Gi = (null === (ui = window) || void 0 === ui ? void 0 : ui.scrollY) || 0,
              Ii = ei + mi + li,
              vi = Ri + this.offset.top + Wi / 2 + Gi;
            this.mouseHandlerCallback({
              pageX: Ii,
              pageY: vi
            })
          }
        }
      }]) && cu(ii.prototype, ui), Ui && cu(ii, Ui), Object.defineProperty(ii, "prototype", {
        writable: !1
      }), ii;
      var ii, ui, Ui
    }();
    var au = Ui(9629),
      Au = Ui(9695);

    function Mu(ii) {
      return Mu = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Mu(ii)
    }
    var bu = ["x", "y", "top", "left", "width", "height", "className"];

    function Ju() {
      return Ju = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, Ju.apply(this, arguments)
    }

    function wu(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Bu(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != Mu(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != Mu(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == Mu(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function pu(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if (Object.prototype.hasOwnProperty.call(ii, ei)) {
            if (ui.indexOf(ei) >= 0) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }
    var Lu = function(ii, ui, Ui, ei, Ri, Wi) {
        return "M".concat(ii, ",").concat(Ri, "v").concat(ei, "M").concat(Wi, ",").concat(ui, "h").concat(Ui)
      },
      Cu = function(ii) {
        var ui = ii.x,
          Ui = void 0 === ui ? 0 : ui,
          Ri = ii.y,
          Wi = void 0 === Ri ? 0 : Ri,
          mi = ii.top,
          li = void 0 === mi ? 0 : mi,
          Gi = ii.left,
          Ii = void 0 === Gi ? 0 : Gi,
          vi = ii.width,
          Si = void 0 === vi ? 0 : vi,
          Pi = ii.height,
          Di = void 0 === Pi ? 0 : Pi,
          Zi = ii.className,
          Xi = function(ii) {
            for (var ui = 1; ui < arguments.length; ui++) {
              var Ui = null != arguments[ui] ? arguments[ui] : {};
              ui % 2 ? wu(Object(Ui), !0).forEach((function(ui) {
                Bu(ii, ui, Ui[ui])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : wu(Object(Ui)).forEach((function(ui) {
                Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
              }))
            }
            return ii
          }({
            x: Ui,
            y: Wi,
            top: li,
            left: Ii,
            width: Si,
            height: Di
          }, pu(ii, bu));
        return (0, ji.E)(Ui) && (0, ji.E)(Wi) && (0, ji.E)(Si) && (0, ji.E)(Di) && (0, ji.E)(li) && (0, ji.E)(Ii) ? ei.createElement("path", Ju({}, (0, qi.e)(Xi, !0), {
          className: (0, Qi.c)("recharts-cross", Zi),
          d: Lu(Ui, Wi, Si, Di, li, Ii)
        })) : null
      };

    function iU(ii) {
      var ui = ii.cx,
        Ui = ii.cy,
        ei = ii.radius,
        Ri = ii.startAngle,
        Wi = ii.endAngle;
      return {
        points: [(0, Vu.h)(ui, Ui, ei, Ri), (0, Vu.h)(ui, Ui, ei, Wi)],
        cx: ui,
        cy: Ui,
        radius: ei,
        startAngle: Ri,
        endAngle: Wi
      }
    }
    var uU = Ui(9652);

    function UU(ii, ui, Ui) {
      var ei, Ri, Wi, mi;
      if ("horizontal" === ii) Wi = ei = ui.x, Ri = Ui.top, mi = Ui.top + Ui.height;
      else if ("vertical" === ii) mi = Ri = ui.y, ei = Ui.left, Wi = Ui.left + Ui.width;
      else if (null != ui.cx && null != ui.cy) {
        if ("centric" !== ii) return iU(ui);
        var li = ui.cx,
          Gi = ui.cy,
          Ii = ui.innerRadius,
          vi = ui.outerRadius,
          Si = ui.angle,
          Pi = (0, Vu.h)(li, Gi, Ii, Si),
          Di = (0, Vu.h)(li, Gi, vi, Si);
        ei = Pi.x, Ri = Pi.y, Wi = Di.x, mi = Di.y
      }
      return [{
        x: ei,
        y: Ri
      }, {
        x: Wi,
        y: mi
      }]
    }

    function eU(ii) {
      return eU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, eU(ii)
    }

    function RU(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function WU(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? RU(Object(Ui), !0).forEach((function(ui) {
          mU(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : RU(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function mU(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != eU(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != eU(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == eU(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function lU(ii) {
      var ui, Ui, Ri, Wi = ii.element,
        mi = ii.tooltipEventType,
        li = ii.isActive,
        Gi = ii.activeCoordinate,
        Ii = ii.activePayload,
        vi = ii.offset,
        Si = ii.activeTooltipIndex,
        Pi = ii.tooltipAxisBandSize,
        Di = ii.layout,
        Zi = ii.chartName,
        Xi = null !== (ui = Wi.props.cursor) && void 0 !== ui ? ui : null === (Ui = Wi.type.defaultProps) || void 0 === Ui ? void 0 : Ui.cursor;
      if (!Wi || !Xi || !li || !Gi || "ScatterChart" !== Zi && "axis" !== mi) return null;
      var zi = Au.b;
      if ("ScatterChart" === Zi) Ri = Gi, zi = Cu;
      else if ("BarChart" === Zi) Ri = function(ii, ui, Ui, ei) {
        var Ri = ei / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === ii ? ui.x - Ri : Ui.left + .5,
          y: "horizontal" === ii ? Ui.top + .5 : ui.y - Ri,
          width: "horizontal" === ii ? ei : Ui.width - 1,
          height: "horizontal" === ii ? Ui.height - 1 : ei
        }
      }(Di, Gi, vi, Pi), zi = Ti.c;
      else if ("radial" === Di) {
        var Yi = iU(Gi),
          di = Yi.cx,
          si = Yi.cy,
          Oi = Yi.radius;
        Ri = {
          cx: di,
          cy: si,
          startAngle: Yi.startAngle,
          endAngle: Yi.endAngle,
          innerRadius: Oi,
          outerRadius: Oi
        }, zi = uU.e
      } else Ri = {
        points: UU(Di, Gi, vi)
      }, zi = Au.b;
      var ti = WU(WU(WU(WU({
        stroke: "#ccc",
        pointerEvents: "none"
      }, vi), Ri), (0, qi.e)(Xi, !1)), {}, {
        payload: Ii,
        payloadIndex: Si,
        className: (0, Qi.c)("recharts-tooltip-cursor", Xi.className)
      });
      return (0, ei.isValidElement)(Xi) ? (0, ei.cloneElement)(Xi, ti) : (0, ei.createElement)(zi, ti)
    }
    var GU = Ui(9674),
      IU = ["item"],
      vU = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function SU(ii) {
      return SU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, SU(ii)
    }

    function PU() {
      return PU = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, PU.apply(this, arguments)
    }

    function DU(ii, ui) {
      return function(ii) {
        if (Array.isArray(ii)) return ii
      }(ii) || function(ii, ui) {
        var Ui = null == ii ? null : "undefined" != typeof Symbol && ii[Symbol.iterator] || ii["@@iterator"];
        if (null != Ui) {
          var ei, Ri, Wi, mi, li = [],
            Gi = !0,
            Ii = !1;
          try {
            if (Wi = (Ui = Ui.call(ii)).next, 0 === ui) {
              if (Object(Ui) !== Ui) return;
              Gi = !1
            } else
              for (; !(Gi = (ei = Wi.call(Ui)).done) && (li.push(ei.value), li.length !== ui); Gi = !0);
          } catch (ii) {
            Ii = !0, Ri = ii
          } finally {
            try {
              if (!Gi && null != Ui.return && (mi = Ui.return(), Object(mi) !== mi)) return
            } finally {
              if (Ii) throw Ri
            }
          }
          return li
        }
      }(ii, ui) || OU(ii, ui) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ZU(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if (Object.prototype.hasOwnProperty.call(ii, ei)) {
            if (ui.indexOf(ei) >= 0) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }

    function XU(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, gU(ei.key), ei)
      }
    }

    function QU(ii, ui, Ui) {
      return ui = YU(ui),
        function(ii, ui) {
          if (ui && ("object" === SU(ui) || "function" === typeof ui)) return ui;
          if (void 0 !== ui) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ii) {
            if (void 0 === ii) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ii
          }(ii)
        }(ii, zU() ? Reflect.construct(ui, Ui || [], YU(ii).constructor) : ui.apply(ii, Ui))
    }

    function zU() {
      try {
        var ii = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ii) {}
      return (zU = function() {
        return !!ii
      })()
    }

    function YU(ii) {
      return YU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ii) {
        return ii.__proto__ || Object.getPrototypeOf(ii)
      }, YU(ii)
    }

    function dU(ii, ui) {
      return dU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ii, ui) {
        return ii.__proto__ = ui, ii
      }, dU(ii, ui)
    }

    function sU(ii) {
      return function(ii) {
        if (Array.isArray(ii)) return tU(ii)
      }(ii) || function(ii) {
        if ("undefined" !== typeof Symbol && null != ii[Symbol.iterator] || null != ii["@@iterator"]) return Array.from(ii)
      }(ii) || OU(ii) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function OU(ii, ui) {
      if (ii) {
        if ("string" === typeof ii) return tU(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        return "Object" === Ui && ii.constructor && (Ui = ii.constructor.name), "Map" === Ui || "Set" === Ui ? Array.from(ii) : "Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui) ? tU(ii, ui) : void 0
      }
    }

    function tU(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }

    function TU(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function qU(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? TU(Object(Ui), !0).forEach((function(ui) {
          hU(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : TU(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function hU(ii, ui, Ui) {
      return (ui = gU(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function gU(ii) {
      var ui = function(ii, ui) {
        if ("object" != SU(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != SU(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == SU(ui) ? ui : ui + ""
    }
    var rU = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      kU = {
        width: "100%",
        height: "100%"
      },
      jU = {
        x: 0,
        y: 0
      };

    function nU(ii) {
      return ii
    }
    var VU = function(ii, ui) {
      var Ui = ui.graphicalItems,
        ei = ui.dataStartIndex,
        Ri = ui.dataEndIndex,
        Wi = (null !== Ui && void 0 !== Ui ? Ui : []).reduce((function(ii, ui) {
          var Ui = ui.props.data;
          return Ui && Ui.length ? [].concat(sU(ii), sU(Ui)) : ii
        }), []);
      return Wi.length > 0 ? Wi : ii && ii.length && (0, ji.E)(ei) && (0, ji.E)(Ri) ? ii.slice(ei, Ri + 1) : []
    };

    function HU(ii) {
      return "number" === ii ? [0, "auto"] : void 0
    }
    var EU = function(ii, ui, Ui, ei) {
        var Ri = ii.graphicalItems,
          Wi = ii.tooltipAxis,
          mi = VU(ui, ii);
        return Ui < 0 || !Ri || !Ri.length || Ui >= mi.length ? null : Ri.reduce((function(Ri, li) {
          var Gi, Ii, vi = null !== (Gi = li.props.data) && void 0 !== Gi ? Gi : ui;
          if (vi && ii.dataStartIndex + ii.dataEndIndex !== 0 && ii.dataEndIndex - ii.dataStartIndex >= Ui && (vi = vi.slice(ii.dataStartIndex, ii.dataEndIndex + 1)), Wi.dataKey && !Wi.allowDuplicatedCategory) {
            var Si = void 0 === vi ? mi : vi;
            Ii = (0, ji.i)(Si, Wi.dataKey, ei)
          } else Ii = vi && vi[Ui] || mi[Ui];
          return Ii ? [].concat(sU(Ri), [(0, ki.gb)(li, Ii)]) : Ri
        }), [])
      },
      fU = function(ii, ui, Ui, ei) {
        var Ri = ei || {
            x: ii.chartX,
            y: ii.chartY
          },
          Wi = function(ii, ui) {
            return "horizontal" === ui ? ii.x : "vertical" === ui ? ii.y : "centric" === ui ? ii.angle : ii.radius
          }(Ri, Ui),
          mi = ii.orderedTooltipTicks,
          li = ii.tooltipAxis,
          Gi = ii.tooltipTicks,
          Ii = (0, ki.d)(Wi, mi, Gi, li);
        if (Ii >= 0 && Gi) {
          var vi = Gi[Ii] && Gi[Ii].value,
            Si = EU(ii, ui, Ii, vi),
            Pi = function(ii, ui, Ui, ei) {
              var Ri = ui.find((function(ii) {
                return ii && ii.index === Ui
              }));
              if (Ri) {
                if ("horizontal" === ii) return {
                  x: Ri.coordinate,
                  y: ei.y
                };
                if ("vertical" === ii) return {
                  x: ei.x,
                  y: Ri.coordinate
                };
                if ("centric" === ii) {
                  var Wi = Ri.coordinate,
                    mi = ei.radius;
                  return qU(qU(qU({}, ei), (0, Vu.h)(ei.cx, ei.cy, mi, Wi)), {}, {
                    angle: Wi,
                    radius: mi
                  })
                }
                var li = Ri.coordinate,
                  Gi = ei.angle;
                return qU(qU(qU({}, ei), (0, Vu.h)(ei.cx, ei.cy, li, Gi)), {}, {
                  angle: Gi,
                  radius: li
                })
              }
              return jU
            }(Ui, mi, Ii, Ri);
          return {
            activeTooltipIndex: Ii,
            activeLabel: vi,
            activePayload: Si,
            activeCoordinate: Pi
          }
        }
        return null
      },
      NU = function(ii, ui) {
        var Ui = ui.axes,
          ei = ui.graphicalItems,
          Ri = ui.axisType,
          mi = ui.axisIdKey,
          li = ui.stackGroups,
          Gi = ui.dataStartIndex,
          vi = ui.dataEndIndex,
          Si = ii.layout,
          Pi = ii.children,
          Di = ii.stackOffset,
          Zi = (0, ki.ib)(Si, Ri);
        return Ui.reduce((function(ui, Ui) {
          var Xi, Qi = void 0 !== Ui.type.defaultProps ? qU(qU({}, Ui.type.defaultProps), Ui.props) : Ui.props,
            zi = Qi.type,
            Yi = Qi.dataKey,
            di = Qi.allowDataOverflow,
            si = Qi.allowDuplicatedCategory,
            Oi = Qi.scale,
            ti = Qi.ticks,
            Ti = Qi.includeHidden,
            qi = Qi[mi];
          if (ui[qi]) return ui;
          var gi, ri, ni, Vi = VU(ii.data, {
              graphicalItems: ei.filter((function(ii) {
                var ui;
                return (mi in ii.props ? ii.props[mi] : null === (ui = ii.type.defaultProps) || void 0 === ui ? void 0 : ui[mi]) === qi
              })),
              dataStartIndex: Gi,
              dataEndIndex: vi
            }),
            Hi = Vi.length;
          (function(ii, ui, Ui) {
            if ("number" === Ui && !0 === ui && Array.isArray(ii)) {
              var ei = null === ii || void 0 === ii ? void 0 : ii[0],
                Ri = null === ii || void 0 === ii ? void 0 : ii[1];
              if (ei && Ri && (0, ji.E)(ei) && (0, ji.E)(Ri)) return !0
            }
            return !1
          })(Qi.domain, di, zi) && (gi = (0, ki.ob)(Qi.domain, null, di), !Zi || "number" !== zi && "auto" === Oi || (ni = (0, ki.M)(Vi, Yi, "category")));
          var Ei = HU(zi);
          if (!gi || 0 === gi.length) {
            var fi, Ni = null !== (fi = Qi.domain) && void 0 !== fi ? fi : Ei;
            if (Yi) {
              if (gi = (0, ki.M)(Vi, Yi, zi), "category" === zi && Zi) {
                var yi = (0, ji.s)(gi);
                si && yi ? (ri = gi, gi = Ii()(0, Hi)) : si || (gi = (0, ki.jb)(Ni, gi, Ui).reduce((function(ii, ui) {
                  return ii.indexOf(ui) >= 0 ? ii : [].concat(sU(ii), [ui])
                }), []))
              } else if ("category" === zi) gi = si ? gi.filter((function(ii) {
                return "" !== ii && !Wi()(ii)
              })) : (0, ki.jb)(Ni, gi, Ui).reduce((function(ii, ui) {
                return ii.indexOf(ui) >= 0 || "" === ui || Wi()(ui) ? ii : [].concat(sU(ii), [ui])
              }), []);
              else if ("number" === zi) {
                var Ki = (0, ki.mb)(Vi, ei.filter((function(ii) {
                  var ui, Ui, ei = mi in ii.props ? ii.props[mi] : null === (ui = ii.type.defaultProps) || void 0 === ui ? void 0 : ui[mi],
                    Ri = "hide" in ii.props ? ii.props.hide : null === (Ui = ii.type.defaultProps) || void 0 === Ui ? void 0 : Ui.hide;
                  return ei === qi && (Ti || !Ri)
                })), Yi, Ri, Si);
                Ki && (gi = Ki)
              }!Zi || "number" !== zi && "auto" === Oi || (ni = (0, ki.M)(Vi, Yi, "category"))
            } else gi = Zi ? Ii()(0, Hi) : li && li[qi] && li[qi].hasStack && "number" === zi ? "expand" === Di ? [0, 1] : (0, ki.R)(li[qi].stackGroups, Gi, vi) : (0, ki.Q)(Vi, ei.filter((function(ii) {
              var ui = mi in ii.props ? ii.props[mi] : ii.type.defaultProps[mi],
                Ui = "hide" in ii.props ? ii.props.hide : ii.type.defaultProps.hide;
              return ui === qi && (Ti || !Ui)
            })), zi, Si, !0);
            if ("number" === zi) gi = nu(Pi, gi, qi, Ri, ti), Ni && (gi = (0, ki.ob)(Ni, gi, di));
            else if ("category" === zi && Ni) {
              var ci = Ni;
              gi.every((function(ii) {
                return ci.indexOf(ii) >= 0
              })) && (gi = ci)
            }
          }
          return qU(qU({}, ui), {}, hU({}, qi, qU(qU({}, Qi), {}, {
            axisType: Ri,
            domain: gi,
            categoricalDomain: ni,
            duplicateDomain: ri,
            originalDomain: null !== (Xi = Qi.domain) && void 0 !== Xi ? Xi : Ei,
            isCategorical: Zi,
            layout: Si
          })))
        }), {})
      },
      yU = function(ii, ui) {
        var Ui = ui.axisType,
          ei = void 0 === Ui ? "xAxis" : Ui,
          Ri = ui.AxisComp,
          Wi = ui.graphicalItems,
          mi = ui.stackGroups,
          li = ui.dataStartIndex,
          Gi = ui.dataEndIndex,
          vi = ii.children,
          Pi = "".concat(ei, "Id"),
          Di = (0, qi.i)(vi, Ri),
          Zi = {};
        return Di && Di.length ? Zi = NU(ii, {
          axes: Di,
          graphicalItems: Wi,
          axisType: ei,
          axisIdKey: Pi,
          stackGroups: mi,
          dataStartIndex: li,
          dataEndIndex: Gi
        }) : Wi && Wi.length && (Zi = function(ii, ui) {
          var Ui = ui.graphicalItems,
            ei = ui.Axis,
            Ri = ui.axisType,
            Wi = ui.axisIdKey,
            mi = ui.stackGroups,
            li = ui.dataStartIndex,
            Gi = ui.dataEndIndex,
            vi = ii.layout,
            Pi = ii.children,
            Di = VU(ii.data, {
              graphicalItems: Ui,
              dataStartIndex: li,
              dataEndIndex: Gi
            }),
            Zi = Di.length,
            Xi = (0, ki.ib)(vi, Ri),
            Qi = -1;
          return Ui.reduce((function(ii, ui) {
            var zi, Yi = (void 0 !== ui.type.defaultProps ? qU(qU({}, ui.type.defaultProps), ui.props) : ui.props)[Wi],
              di = HU("number");
            return ii[Yi] ? ii : (Qi++, Xi ? zi = Ii()(0, Zi) : mi && mi[Yi] && mi[Yi].hasStack ? (zi = (0, ki.R)(mi[Yi].stackGroups, li, Gi), zi = nu(Pi, zi, Yi, Ri)) : (zi = (0, ki.ob)(di, (0, ki.Q)(Di, Ui.filter((function(ii) {
              var ui, Ui, ei = Wi in ii.props ? ii.props[Wi] : null === (ui = ii.type.defaultProps) || void 0 === ui ? void 0 : ui[Wi],
                Ri = "hide" in ii.props ? ii.props.hide : null === (Ui = ii.type.defaultProps) || void 0 === Ui ? void 0 : Ui.hide;
              return ei === Yi && !Ri
            })), "number", vi), ei.defaultProps.allowDataOverflow), zi = nu(Pi, zi, Yi, Ri)), qU(qU({}, ii), {}, hU({}, Yi, qU(qU({
              axisType: Ri
            }, ei.defaultProps), {}, {
              hide: !0,
              orientation: Si()(rU, "".concat(Ri, ".").concat(Qi % 2), null),
              domain: zi,
              originalDomain: di,
              isCategorical: Xi,
              layout: vi
            }))))
          }), {})
        }(ii, {
          Axis: Ri,
          graphicalItems: Wi,
          axisType: ei,
          axisIdKey: Pi,
          stackGroups: mi,
          dataStartIndex: li,
          dataEndIndex: Gi
        })), Zi
      },
      KU = function(ii) {
        var ui = ii.children,
          Ui = ii.defaultShowTooltip,
          ei = (0, qi.l)(ui, wi),
          Ri = 0,
          Wi = 0;
        return ii.data && 0 !== ii.data.length && (Wi = ii.data.length - 1), ei && ei.props && (ei.props.startIndex >= 0 && (Ri = ei.props.startIndex), ei.props.endIndex >= 0 && (Wi = ei.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: Ri,
          dataEndIndex: Wi,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(Ui)
        }
      },
      cU = function(ii) {
        return "horizontal" === ii ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === ii ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === ii ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      oU = function(ii, ui) {
        return "xAxis" === ui ? ii[ui].width : "yAxis" === ui ? ii[ui].height : void 0
      },
      FU = function(ii) {
        var ui = ii.chartName,
          Ui = ii.GraphicalChild,
          Ri = ii.defaultTooltipEventType,
          mi = void 0 === Ri ? "axis" : Ri,
          Gi = ii.validateTooltipEventTypes,
          Ii = void 0 === Gi ? ["axis"] : Gi,
          vi = ii.axisComponents,
          Pi = ii.legendContent,
          Zi = ii.formatAxisMap,
          gi = ii.defaultProps,
          ri = function(ii, ui) {
            var Ui = ui.graphicalItems,
              ei = ui.stackGroups,
              Ri = ui.offset,
              mi = ui.updateId,
              li = ui.dataStartIndex,
              Gi = ui.dataEndIndex,
              Ii = ii.barSize,
              Si = ii.layout,
              Pi = ii.barGap,
              Di = ii.barCategoryGap,
              Zi = ii.maxBarSize,
              Xi = cU(Si),
              Qi = Xi.numericAxisName,
              Yi = Xi.cateAxisName,
              di = function(ii) {
                return !(!ii || !ii.length) && ii.some((function(ii) {
                  var ui = (0, qi.o)(ii && ii.type);
                  return ui && ui.indexOf("Bar") >= 0
                }))
              }(Ui),
              si = [];
            return Ui.forEach((function(Ui, Xi) {
              var Oi = VU(ii.data, {
                  graphicalItems: [Ui],
                  dataStartIndex: li,
                  dataEndIndex: Gi
                }),
                ti = void 0 !== Ui.type.defaultProps ? qU(qU({}, Ui.type.defaultProps), Ui.props) : Ui.props,
                Ti = ti.dataKey,
                gi = ti.maxBarSize,
                ri = ti["".concat(Qi, "Id")],
                ji = ti["".concat(Yi, "Id")],
                ni = vi.reduce((function(ii, Ui) {
                  var ei = ui["".concat(Ui.axisType, "Map")],
                    Ri = ti["".concat(Ui.axisType, "Id")];
                  ei && ei[Ri] || "zAxis" === Ui.axisType || (0, zi.d)(!1);
                  var Wi = ei[Ri];
                  return qU(qU({}, ii), {}, hU(hU({}, Ui.axisType, Wi), "".concat(Ui.axisType, "Ticks"), (0, ki.$)(Wi)))
                }), {}),
                Vi = ni[Yi],
                Hi = ni["".concat(Yi, "Ticks")],
                Ei = ei && ei[ri] && ei[ri].hasStack && (0, ki.Z)(Ui, ei[ri].stackGroups),
                fi = (0, qi.o)(Ui.type).indexOf("Bar") >= 0,
                Ni = (0, ki.p)(Vi, Hi),
                yi = [],
                Ki = di && (0, ki.u)({
                  barSize: Ii,
                  stackGroups: ei,
                  totalSize: oU(ni, Yi)
                });
              if (fi) {
                var ci, oi, Fi = Wi()(gi) ? Zi : gi,
                  xi = null !== (ci = null !== (oi = (0, ki.p)(Vi, Hi, !0)) && void 0 !== oi ? oi : Fi) && void 0 !== ci ? ci : 0;
                yi = (0, ki.r)({
                  barGap: Pi,
                  barCategoryGap: Di,
                  bandSize: xi !== Ni ? xi : Ni,
                  sizeList: Ki[ji],
                  maxBarSize: Fi
                }), xi !== Ni && (yi = yi.map((function(ii) {
                  return qU(qU({}, ii), {}, {
                    position: qU(qU({}, ii.position), {}, {
                      offset: ii.position.offset - xi / 2
                    })
                  })
                })))
              }
              var ai = Ui && Ui.type && Ui.type.getComposedData;
              ai && si.push({
                props: qU(qU({}, ai(qU(qU({}, ni), {}, {
                  displayedData: Oi,
                  props: ii,
                  dataKey: Ti,
                  item: Ui,
                  bandSize: Ni,
                  barPosition: yi,
                  offset: Ri,
                  stackedData: Ei,
                  layout: Si,
                  dataStartIndex: li,
                  dataEndIndex: Gi
                }))), {}, hU(hU(hU({
                  key: Ui.key || "item-".concat(Xi)
                }, Qi, ni[Qi]), Yi, ni[Yi]), "animationId", mi)),
                childIndex: (0, qi.w)(Ui, ii.children),
                item: Ui
              })
            })), si
          },
          ni = function(ii, ei) {
            var Ri = ii.props,
              Wi = ii.dataStartIndex,
              mi = ii.dataEndIndex,
              li = ii.updateId;
            if (!(0, qi.C)({
                props: Ri
              })) return null;
            var Gi = Ri.children,
              Ii = Ri.layout,
              Pi = Ri.stackOffset,
              Xi = Ri.data,
              Qi = Ri.reverseStackOrder,
              zi = cU(Ii),
              Yi = zi.numericAxisName,
              di = zi.cateAxisName,
              si = (0, qi.i)(Gi, Ui),
              ti = (0, ki.W)(Xi, si, "".concat(Yi, "Id"), "".concat(di, "Id"), Pi, Qi),
              Ti = vi.reduce((function(ii, ui) {
                var Ui = "".concat(ui.axisType, "Map");
                return qU(qU({}, ii), {}, hU({}, Ui, yU(Ri, qU(qU({}, ui), {}, {
                  graphicalItems: si,
                  stackGroups: ui.axisType === Yi && ti,
                  dataStartIndex: Wi,
                  dataEndIndex: mi
                }))))
              }), {}),
              gi = function(ii, ui) {
                var Ui = ii.props,
                  ei = ii.graphicalItems,
                  Ri = ii.xAxisMap,
                  Wi = void 0 === Ri ? {} : Ri,
                  mi = ii.yAxisMap,
                  li = void 0 === mi ? {} : mi,
                  Gi = Ui.width,
                  Ii = Ui.height,
                  vi = Ui.children,
                  Pi = Ui.margin || {},
                  Di = (0, qi.l)(vi, wi),
                  Zi = (0, qi.l)(vi, Oi.e),
                  Xi = Object.keys(li).reduce((function(ii, ui) {
                    var Ui = li[ui],
                      ei = Ui.orientation;
                    return Ui.mirror || Ui.hide ? ii : qU(qU({}, ii), {}, hU({}, ei, ii[ei] + Ui.width))
                  }), {
                    left: Pi.left || 0,
                    right: Pi.right || 0
                  }),
                  Qi = Object.keys(Wi).reduce((function(ii, ui) {
                    var Ui = Wi[ui],
                      ei = Ui.orientation;
                    return Ui.mirror || Ui.hide ? ii : qU(qU({}, ii), {}, hU({}, ei, Si()(ii, "".concat(ei)) + Ui.height))
                  }), {
                    top: Pi.top || 0,
                    bottom: Pi.bottom || 0
                  }),
                  zi = qU(qU({}, Qi), Xi),
                  Yi = zi.bottom;
                Di && (zi.bottom += Di.props.height || wi.defaultProps.height), Zi && ui && (zi = (0, ki.c)(zi, ei, Ui, ui));
                var di = Gi - zi.left - zi.right,
                  si = Ii - zi.top - zi.bottom;
                return qU(qU({
                  brushBottom: Yi
                }, zi), {}, {
                  width: Math.max(di, 0),
                  height: Math.max(si, 0)
                })
              }(qU(qU({}, Ti), {}, {
                props: Ri,
                graphicalItems: si
              }), null === ei || void 0 === ei ? void 0 : ei.legendBBox);
            Object.keys(Ti).forEach((function(ii) {
              Ti[ii] = Zi(Ri, Ti[ii], gi, ii.replace("Map", ""), ui)
            }));
            var ni = function(ii) {
                var ui = (0, ji.k)(ii),
                  Ui = (0, ki.$)(ui, !1, !0);
                return {
                  tooltipTicks: Ui,
                  orderedTooltipTicks: Di()(Ui, (function(ii) {
                    return ii.coordinate
                  })),
                  tooltipAxis: ui,
                  tooltipAxisBandSize: (0, ki.p)(ui, Ui)
                }
              }(Ti["".concat(di, "Map")]),
              Vi = ri(Ri, qU(qU({}, Ti), {}, {
                dataStartIndex: Wi,
                dataEndIndex: mi,
                updateId: li,
                graphicalItems: si,
                stackGroups: ti,
                offset: gi
              }));
            return qU(qU({
              formattedGraphicalItems: Vi,
              graphicalItems: si,
              offset: gi,
              stackGroups: ti
            }, ni), Ti)
          },
          Vi = function(ii) {
            function Ui(ii) {
              var Ri, mi, Gi;
              return function(ii, ui) {
                if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
              }(this, Ui), hU(Gi = QU(this, Ui, [ii]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), hU(Gi, "accessibilityManager", new xu), hU(Gi, "handleLegendBBoxUpdate", (function(ii) {
                if (ii) {
                  var ui = Gi.state,
                    Ui = ui.dataStartIndex,
                    ei = ui.dataEndIndex,
                    Ri = ui.updateId;
                  Gi.setState(qU({
                    legendBBox: ii
                  }, ni({
                    props: Gi.props,
                    dataStartIndex: Ui,
                    dataEndIndex: ei,
                    updateId: Ri
                  }, qU(qU({}, Gi.state), {}, {
                    legendBBox: ii
                  }))))
                }
              })), hU(Gi, "handleReceiveSyncEvent", (function(ii, ui, Ui) {
                if (Gi.props.syncId === ii) {
                  if (Ui === Gi.eventEmitterSymbol && "function" !== typeof Gi.props.syncMethod) return;
                  Gi.applySyncEvent(ui)
                }
              })), hU(Gi, "handleBrushChange", (function(ii) {
                var ui = ii.startIndex,
                  Ui = ii.endIndex;
                if (ui !== Gi.state.dataStartIndex || Ui !== Gi.state.dataEndIndex) {
                  var ei = Gi.state.updateId;
                  Gi.setState((function() {
                    return qU({
                      dataStartIndex: ui,
                      dataEndIndex: Ui
                    }, ni({
                      props: Gi.props,
                      dataStartIndex: ui,
                      dataEndIndex: Ui,
                      updateId: ei
                    }, Gi.state))
                  })), Gi.triggerSyncEvent({
                    dataStartIndex: ui,
                    dataEndIndex: Ui
                  })
                }
              })), hU(Gi, "handleMouseEnter", (function(ii) {
                var ui = Gi.getMouseInfo(ii);
                if (ui) {
                  var Ui = qU(qU({}, ui), {}, {
                    isTooltipActive: !0
                  });
                  Gi.setState(Ui), Gi.triggerSyncEvent(Ui);
                  var ei = Gi.props.onMouseEnter;
                  li()(ei) && ei(Ui, ii)
                }
              })), hU(Gi, "triggeredAfterMouseMove", (function(ii) {
                var ui = Gi.getMouseInfo(ii),
                  Ui = ui ? qU(qU({}, ui), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                Gi.setState(Ui), Gi.triggerSyncEvent(Ui);
                var ei = Gi.props.onMouseMove;
                li()(ei) && ei(Ui, ii)
              })), hU(Gi, "handleItemMouseEnter", (function(ii) {
                Gi.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: ii,
                    activePayload: ii.tooltipPayload,
                    activeCoordinate: ii.tooltipPosition || {
                      x: ii.cx,
                      y: ii.cy
                    }
                  }
                }))
              })), hU(Gi, "handleItemMouseLeave", (function() {
                Gi.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), hU(Gi, "handleMouseMove", (function(ii) {
                ii.persist(), Gi.throttleTriggeredAfterMouseMove(ii)
              })), hU(Gi, "handleMouseLeave", (function(ii) {
                Gi.throttleTriggeredAfterMouseMove.cancel();
                var ui = {
                  isTooltipActive: !1
                };
                Gi.setState(ui), Gi.triggerSyncEvent(ui);
                var Ui = Gi.props.onMouseLeave;
                li()(Ui) && Ui(ui, ii)
              })), hU(Gi, "handleOuterEvent", (function(ii) {
                var ui, Ui = (0, qi.q)(ii),
                  ei = Si()(Gi.props, "".concat(Ui));
                Ui && li()(ei) && ei(null !== (ui = /.*touch.*/i.test(Ui) ? Gi.getMouseInfo(ii.changedTouches[0]) : Gi.getMouseInfo(ii)) && void 0 !== ui ? ui : {}, ii)
              })), hU(Gi, "handleClick", (function(ii) {
                var ui = Gi.getMouseInfo(ii);
                if (ui) {
                  var Ui = qU(qU({}, ui), {}, {
                    isTooltipActive: !0
                  });
                  Gi.setState(Ui), Gi.triggerSyncEvent(Ui);
                  var ei = Gi.props.onClick;
                  li()(ei) && ei(Ui, ii)
                }
              })), hU(Gi, "handleMouseDown", (function(ii) {
                var ui = Gi.props.onMouseDown;
                li()(ui) && ui(Gi.getMouseInfo(ii), ii)
              })), hU(Gi, "handleMouseUp", (function(ii) {
                var ui = Gi.props.onMouseUp;
                li()(ui) && ui(Gi.getMouseInfo(ii), ii)
              })), hU(Gi, "handleTouchMove", (function(ii) {
                null != ii.changedTouches && ii.changedTouches.length > 0 && Gi.throttleTriggeredAfterMouseMove(ii.changedTouches[0])
              })), hU(Gi, "handleTouchStart", (function(ii) {
                null != ii.changedTouches && ii.changedTouches.length > 0 && Gi.handleMouseDown(ii.changedTouches[0])
              })), hU(Gi, "handleTouchEnd", (function(ii) {
                null != ii.changedTouches && ii.changedTouches.length > 0 && Gi.handleMouseUp(ii.changedTouches[0])
              })), hU(Gi, "handleDoubleClick", (function(ii) {
                var ui = Gi.props.onDoubleClick;
                li()(ui) && ui(Gi.getMouseInfo(ii), ii)
              })), hU(Gi, "handleContextMenu", (function(ii) {
                var ui = Gi.props.onContextMenu;
                li()(ui) && ui(Gi.getMouseInfo(ii), ii)
              })), hU(Gi, "triggerSyncEvent", (function(ii) {
                void 0 !== Gi.props.syncId && fu.emit(Nu, Gi.props.syncId, ii, Gi.eventEmitterSymbol)
              })), hU(Gi, "applySyncEvent", (function(ii) {
                var ui = Gi.props,
                  Ui = ui.layout,
                  ei = ui.syncMethod,
                  Ri = Gi.state.updateId,
                  Wi = ii.dataStartIndex,
                  mi = ii.dataEndIndex;
                if (void 0 !== ii.dataStartIndex || void 0 !== ii.dataEndIndex) Gi.setState(qU({
                  dataStartIndex: Wi,
                  dataEndIndex: mi
                }, ni({
                  props: Gi.props,
                  dataStartIndex: Wi,
                  dataEndIndex: mi,
                  updateId: Ri
                }, Gi.state)));
                else if (void 0 !== ii.activeTooltipIndex) {
                  var li = ii.chartX,
                    Ii = ii.chartY,
                    vi = ii.activeTooltipIndex,
                    Si = Gi.state,
                    Pi = Si.offset,
                    Di = Si.tooltipTicks;
                  if (!Pi) return;
                  if ("function" === typeof ei) vi = ei(Di, ii);
                  else if ("value" === ei) {
                    vi = -1;
                    for (var Zi = 0; Zi < Di.length; Zi++)
                      if (Di[Zi].value === ii.activeLabel) {
                        vi = Zi;
                        break
                      }
                  }
                  var Xi = qU(qU({}, Pi), {}, {
                      x: Pi.left,
                      y: Pi.top
                    }),
                    Qi = Math.min(li, Xi.x + Xi.width),
                    zi = Math.min(Ii, Xi.y + Xi.height),
                    Yi = Di[vi] && Di[vi].value,
                    di = EU(Gi.state, Gi.props.data, vi),
                    si = Di[vi] ? {
                      x: "horizontal" === Ui ? Di[vi].coordinate : Qi,
                      y: "horizontal" === Ui ? zi : Di[vi].coordinate
                    } : jU;
                  Gi.setState(qU(qU({}, ii), {}, {
                    activeLabel: Yi,
                    activeCoordinate: si,
                    activePayload: di,
                    activeTooltipIndex: vi
                  }))
                } else Gi.setState(ii)
              })), hU(Gi, "renderCursor", (function(ii) {
                var Ui, Ri = Gi.state,
                  Wi = Ri.isTooltipActive,
                  mi = Ri.activeCoordinate,
                  li = Ri.activePayload,
                  Ii = Ri.offset,
                  vi = Ri.activeTooltipIndex,
                  Si = Ri.tooltipAxisBandSize,
                  Pi = Gi.getTooltipEventType(),
                  Di = null !== (Ui = ii.props.active) && void 0 !== Ui ? Ui : Wi,
                  Zi = Gi.props.layout,
                  Xi = ii.key || "_recharts-cursor";
                return ei.createElement(lU, {
                  key: Xi,
                  activeCoordinate: mi,
                  activePayload: li,
                  activeTooltipIndex: vi,
                  chartName: ui,
                  element: ii,
                  isActive: Di,
                  layout: Zi,
                  offset: Ii,
                  tooltipAxisBandSize: Si,
                  tooltipEventType: Pi
                })
              })), hU(Gi, "renderPolarAxis", (function(ii, ui, Ui) {
                var Ri = Si()(ii, "type.axisType"),
                  Wi = Si()(Gi.state, "".concat(Ri, "Map")),
                  mi = ii.type.defaultProps,
                  li = void 0 !== mi ? qU(qU({}, mi), ii.props) : ii.props,
                  Ii = Wi && Wi[li["".concat(Ri, "Id")]];
                return (0, ei.cloneElement)(ii, qU(qU({}, Ii), {}, {
                  className: (0, Qi.c)(Ri, Ii.className),
                  key: ii.key || "".concat(ui, "-").concat(Ui),
                  ticks: (0, ki.$)(Ii, !0)
                }))
              })), hU(Gi, "renderPolarGrid", (function(ii) {
                var ui = ii.props,
                  Ui = ui.radialLines,
                  Ri = ui.polarAngles,
                  Wi = ui.polarRadius,
                  mi = Gi.state,
                  li = mi.radiusAxisMap,
                  Ii = mi.angleAxisMap,
                  vi = (0, ji.k)(li),
                  Si = (0, ji.k)(Ii),
                  Pi = Si.cx,
                  Di = Si.cy,
                  Zi = Si.innerRadius,
                  Xi = Si.outerRadius;
                return (0, ei.cloneElement)(ii, {
                  polarAngles: Array.isArray(Ri) ? Ri : (0, ki.$)(Si, !0).map((function(ii) {
                    return ii.coordinate
                  })),
                  polarRadius: Array.isArray(Wi) ? Wi : (0, ki.$)(vi, !0).map((function(ii) {
                    return ii.coordinate
                  })),
                  cx: Pi,
                  cy: Di,
                  innerRadius: Zi,
                  outerRadius: Xi,
                  key: ii.key || "polar-grid",
                  radialLines: Ui
                })
              })), hU(Gi, "renderLegend", (function() {
                var ii = Gi.state.formattedGraphicalItems,
                  ui = Gi.props,
                  Ui = ui.children,
                  Ri = ui.width,
                  Wi = ui.height,
                  mi = Gi.props.margin || {},
                  li = Ri - (mi.left || 0) - (mi.right || 0),
                  Ii = (0, Li.e)({
                    children: Ui,
                    formattedGraphicalItems: ii,
                    legendWidth: li,
                    legendContent: Pi
                  });
                if (!Ii) return null;
                var vi = Ii.item,
                  Si = ZU(Ii, IU);
                return (0, ei.cloneElement)(vi, qU(qU({}, Si), {}, {
                  chartWidth: Ri,
                  chartHeight: Wi,
                  margin: mi,
                  onBBoxUpdate: Gi.handleLegendBBoxUpdate
                }))
              })), hU(Gi, "renderTooltip", (function() {
                var ii, ui = Gi.props,
                  Ui = ui.children,
                  Ri = ui.accessibilityLayer,
                  Wi = (0, qi.l)(Ui, si.c);
                if (!Wi) return null;
                var mi = Gi.state,
                  li = mi.isTooltipActive,
                  Ii = mi.activeCoordinate,
                  vi = mi.activePayload,
                  Si = mi.activeLabel,
                  Pi = mi.offset,
                  Di = null !== (ii = Wi.props.active) && void 0 !== ii ? ii : li;
                return (0, ei.cloneElement)(Wi, {
                  viewBox: qU(qU({}, Pi), {}, {
                    x: Pi.left,
                    y: Pi.top
                  }),
                  active: Di,
                  label: Si,
                  payload: Di ? vi : [],
                  coordinate: Ii,
                  accessibilityLayer: Ri
                })
              })), hU(Gi, "renderBrush", (function(ii) {
                var ui = Gi.props,
                  Ui = ui.margin,
                  Ri = ui.data,
                  Wi = Gi.state,
                  mi = Wi.offset,
                  li = Wi.dataStartIndex,
                  Ii = Wi.dataEndIndex,
                  vi = Wi.updateId;
                return (0, ei.cloneElement)(ii, {
                  key: ii.key || "_recharts-brush",
                  onChange: (0, ki.k)(Gi.handleBrushChange, ii.props.onChange),
                  data: Ri,
                  x: (0, ji.E)(ii.props.x) ? ii.props.x : mi.left,
                  y: (0, ji.E)(ii.props.y) ? ii.props.y : mi.top + mi.height + mi.brushBottom - (Ui.bottom || 0),
                  width: (0, ji.E)(ii.props.width) ? ii.props.width : mi.width,
                  startIndex: li,
                  endIndex: Ii,
                  updateId: "brush-".concat(vi)
                })
              })), hU(Gi, "renderReferenceElement", (function(ii, ui, Ui) {
                if (!ii) return null;
                var Ri = Gi.clipPathId,
                  Wi = Gi.state,
                  mi = Wi.xAxisMap,
                  li = Wi.yAxisMap,
                  Ii = Wi.offset,
                  vi = ii.type.defaultProps || {},
                  Si = ii.props,
                  Pi = Si.xAxisId,
                  Di = void 0 === Pi ? vi.xAxisId : Pi,
                  Zi = Si.yAxisId,
                  Xi = void 0 === Zi ? vi.yAxisId : Zi;
                return (0, ei.cloneElement)(ii, {
                  key: ii.key || "".concat(ui, "-").concat(Ui),
                  xAxis: mi[Di],
                  yAxis: li[Xi],
                  viewBox: {
                    x: Ii.left,
                    y: Ii.top,
                    width: Ii.width,
                    height: Ii.height
                  },
                  clipPathId: Ri
                })
              })), hU(Gi, "renderActivePoints", (function(ii) {
                var ui = ii.item,
                  ei = ii.activePoint,
                  Ri = ii.basePoint,
                  Wi = ii.childIndex,
                  mi = ii.isRange,
                  li = [],
                  Gi = ui.props.key,
                  Ii = void 0 !== ui.item.type.defaultProps ? qU(qU({}, ui.item.type.defaultProps), ui.item.props) : ui.item.props,
                  vi = Ii.activeDot,
                  Si = qU(qU({
                    index: Wi,
                    dataKey: Ii.dataKey,
                    cx: ei.x,
                    cy: ei.y,
                    r: 4,
                    fill: (0, ki.U)(ui.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: ei.payload,
                    value: ei.value
                  }, (0, qi.e)(vi, !1)), (0, yu.o)(vi));
                return li.push(Ui.renderActiveDot(vi, Si, "".concat(Gi, "-activePoint-").concat(Wi))), Ri ? li.push(Ui.renderActiveDot(vi, qU(qU({}, Si), {}, {
                  cx: Ri.x,
                  cy: Ri.y
                }), "".concat(Gi, "-basePoint-").concat(Wi))) : mi && li.push(null), li
              })), hU(Gi, "renderGraphicChild", (function(ii, ui, Ui) {
                var Ri = Gi.filterFormatItem(ii, ui, Ui);
                if (!Ri) return null;
                var mi = Gi.getTooltipEventType(),
                  li = Gi.state,
                  Ii = li.isTooltipActive,
                  vi = li.tooltipAxis,
                  Si = li.activeTooltipIndex,
                  Pi = li.activeLabel,
                  Di = Gi.props.children,
                  Zi = (0, qi.l)(Di, si.c),
                  Xi = Ri.props,
                  Qi = Xi.points,
                  zi = Xi.isRange,
                  Yi = Xi.baseLine,
                  di = void 0 !== Ri.item.type.defaultProps ? qU(qU({}, Ri.item.type.defaultProps), Ri.item.props) : Ri.item.props,
                  Oi = di.activeDot,
                  ti = di.hide,
                  Ti = di.activeBar,
                  gi = di.activeShape,
                  ri = Boolean(!ti && Ii && Zi && (Oi || Ti || gi)),
                  ni = {};
                "axis" !== mi && Zi && "click" === Zi.props.trigger ? ni = {
                  onClick: (0, ki.k)(Gi.handleItemMouseEnter, ii.props.onClick)
                } : "axis" !== mi && (ni = {
                  onMouseLeave: (0, ki.k)(Gi.handleItemMouseLeave, ii.props.onMouseLeave),
                  onMouseEnter: (0, ki.k)(Gi.handleItemMouseEnter, ii.props.onMouseEnter)
                });
                var Vi = (0, ei.cloneElement)(ii, qU(qU({}, Ri.props), ni));
                if (ri) {
                  if (!(Si >= 0)) {
                    var Hi, Ei = (null !== (Hi = Gi.getItemByXY(Gi.state.activeCoordinate)) && void 0 !== Hi ? Hi : {
                        graphicalItem: Vi
                      }).graphicalItem,
                      fi = Ei.item,
                      Ni = void 0 === fi ? ii : fi,
                      yi = Ei.childIndex,
                      Ki = qU(qU(qU({}, Ri.props), ni), {}, {
                        activeIndex: yi
                      });
                    return [(0, ei.cloneElement)(Ni, Ki), null, null]
                  }
                  var ci, oi;
                  if (vi.dataKey && !vi.allowDuplicatedCategory) {
                    var Fi = "function" === typeof vi.dataKey ? function(ii) {
                      return "function" === typeof vi.dataKey ? vi.dataKey(ii.payload) : null
                    } : "payload.".concat(vi.dataKey.toString());
                    ci = (0, ji.i)(Qi, Fi, Pi), oi = zi && Yi && (0, ji.i)(Yi, Fi, Pi)
                  } else ci = null === Qi || void 0 === Qi ? void 0 : Qi[Si], oi = zi && Yi && Yi[Si];
                  if (gi || Ti) {
                    var xi = void 0 !== ii.props.activeIndex ? ii.props.activeIndex : Si;
                    return [(0, ei.cloneElement)(ii, qU(qU(qU({}, Ri.props), ni), {}, {
                      activeIndex: xi
                    })), null, null]
                  }
                  if (!Wi()(ci)) return [Vi].concat(sU(Gi.renderActivePoints({
                    item: Ri,
                    activePoint: ci,
                    basePoint: oi,
                    childIndex: Si,
                    isRange: zi
                  })))
                }
                return zi ? [Vi, null, null] : [Vi, null]
              })), hU(Gi, "renderCustomized", (function(ii, ui, Ui) {
                return (0, ei.cloneElement)(ii, qU(qU({
                  key: "recharts-customized-".concat(Ui)
                }, Gi.props), Gi.state))
              })), hU(Gi, "renderMap", {
                CartesianGrid: {
                  handler: nU,
                  once: !0
                },
                ReferenceArea: {
                  handler: Gi.renderReferenceElement
                },
                ReferenceLine: {
                  handler: nU
                },
                ReferenceDot: {
                  handler: Gi.renderReferenceElement
                },
                XAxis: {
                  handler: nU
                },
                YAxis: {
                  handler: nU
                },
                Brush: {
                  handler: Gi.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: Gi.renderGraphicChild
                },
                Line: {
                  handler: Gi.renderGraphicChild
                },
                Area: {
                  handler: Gi.renderGraphicChild
                },
                Radar: {
                  handler: Gi.renderGraphicChild
                },
                RadialBar: {
                  handler: Gi.renderGraphicChild
                },
                Scatter: {
                  handler: Gi.renderGraphicChild
                },
                Pie: {
                  handler: Gi.renderGraphicChild
                },
                Funnel: {
                  handler: Gi.renderGraphicChild
                },
                Tooltip: {
                  handler: Gi.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: Gi.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: Gi.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: Gi.renderPolarAxis
                },
                Customized: {
                  handler: Gi.renderCustomized
                }
              }), Gi.clipPathId = "".concat(null !== (Ri = ii.id) && void 0 !== Ri ? Ri : (0, ji.K)("recharts"), "-clip"), Gi.throttleTriggeredAfterMouseMove = Xi()(Gi.triggeredAfterMouseMove, null !== (mi = ii.throttleDelay) && void 0 !== mi ? mi : 1e3 / 60), Gi.state = {}, Gi
            }
            return function(ii, ui) {
              if ("function" !== typeof ui && null !== ui) throw new TypeError("Super expression must either be null or a function");
              ii.prototype = Object.create(ui && ui.prototype, {
                constructor: {
                  value: ii,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(ii, "prototype", {
                writable: !1
              }), ui && dU(ii, ui)
            }(Ui, ii), Ri = Ui, Gi = [{
              key: "componentDidMount",
              value: function() {
                var ii, ui;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (ii = this.props.margin.left) && void 0 !== ii ? ii : 0,
                    top: null !== (ui = this.props.margin.top) && void 0 !== ui ? ui : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var ii = this.props,
                  ui = ii.children,
                  Ui = ii.data,
                  ei = ii.height,
                  Ri = ii.layout,
                  Wi = (0, qi.l)(ui, si.c);
                if (Wi) {
                  var mi = Wi.props.defaultIndex;
                  if (!("number" !== typeof mi || mi < 0 || mi > this.state.tooltipTicks.length - 1)) {
                    var li = this.state.tooltipTicks[mi] && this.state.tooltipTicks[mi].value,
                      Gi = EU(this.state, Ui, mi, li),
                      Ii = this.state.tooltipTicks[mi].coordinate,
                      vi = (this.state.offset.top + ei) / 2,
                      Si = "horizontal" === Ri ? {
                        x: Ii,
                        y: vi
                      } : {
                        y: Ii,
                        x: vi
                      },
                      Pi = this.state.formattedGraphicalItems.find((function(ii) {
                        return "Scatter" === ii.item.type.name
                      }));
                    Pi && (Si = qU(qU({}, Si), Pi.props.points[mi].tooltipPosition), Gi = Pi.props.points[mi].tooltipPayload);
                    var Di = {
                      activeTooltipIndex: mi,
                      isTooltipActive: !0,
                      activeLabel: li,
                      activePayload: Gi,
                      activeCoordinate: Si
                    };
                    this.setState(Di), this.renderCursor(Wi), this.accessibilityManager.setIndex(mi)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(ii, ui) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== ui.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== ii.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== ii.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (Ui = this.props.margin.left) && void 0 !== Ui ? Ui : 0,
                    top: null !== (ei = this.props.margin.top) && void 0 !== ei ? ei : 0
                  }
                }), null) : null;
                var Ui, ei
              }
            }, {
              key: "componentDidUpdate",
              value: function(ii) {
                (0, qi.u)([(0, qi.l)(ii.children, si.c)], [(0, qi.l)(this.props.children, si.c)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var ii = (0, qi.l)(this.props.children, si.c);
                if (ii && "boolean" === typeof ii.props.shared) {
                  var ui = ii.props.shared ? "axis" : "item";
                  return Ii.indexOf(ui) >= 0 ? ui : mi
                }
                return mi
              }
            }, {
              key: "getMouseInfo",
              value: function(ii) {
                if (!this.container) return null;
                var ui = this.container,
                  Ui = ui.getBoundingClientRect(),
                  ei = (0, Bi.e)(Ui),
                  Ri = {
                    chartX: Math.round(ii.pageX - ei.left),
                    chartY: Math.round(ii.pageY - ei.top)
                  },
                  Wi = Ui.width / ui.offsetWidth || 1,
                  mi = this.inRange(Ri.chartX, Ri.chartY, Wi);
                if (!mi) return null;
                var li = this.state,
                  Gi = li.xAxisMap,
                  Ii = li.yAxisMap,
                  vi = this.getTooltipEventType(),
                  Si = fU(this.state, this.props.data, this.props.layout, mi);
                if ("axis" !== vi && Gi && Ii) {
                  var Pi = (0, ji.k)(Gi).scale,
                    Di = (0, ji.k)(Ii).scale,
                    Zi = Pi && Pi.invert ? Pi.invert(Ri.chartX) : null,
                    Xi = Di && Di.invert ? Di.invert(Ri.chartY) : null;
                  return qU(qU({}, Ri), {}, {
                    xValue: Zi,
                    yValue: Xi
                  }, Si)
                }
                return Si ? qU(qU({}, Ri), Si) : null
              }
            }, {
              key: "inRange",
              value: function(ii, ui) {
                var Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  ei = this.props.layout,
                  Ri = ii / Ui,
                  Wi = ui / Ui;
                if ("horizontal" === ei || "vertical" === ei) {
                  var mi = this.state.offset;
                  return Ri >= mi.left && Ri <= mi.left + mi.width && Wi >= mi.top && Wi <= mi.top + mi.height ? {
                    x: Ri,
                    y: Wi
                  } : null
                }
                var li = this.state,
                  Gi = li.angleAxisMap,
                  Ii = li.radiusAxisMap;
                if (Gi && Ii) {
                  var vi = (0, ji.k)(Gi);
                  return (0, Vu.e)({
                    x: Ri,
                    y: Wi
                  }, vi)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var ii = this.props.children,
                  ui = this.getTooltipEventType(),
                  Ui = (0, qi.l)(ii, si.c),
                  ei = {};
                return Ui && "axis" === ui && (ei = "click" === Ui.props.trigger ? {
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
                }), qU(qU({}, (0, yu.o)(this.props, this.handleOuterEvent)), ei)
              }
            }, {
              key: "addListener",
              value: function() {
                fu.on(Nu, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                fu.removeListener(Nu, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(ii, ui, Ui) {
                for (var ei = this.state.formattedGraphicalItems, Ri = 0, Wi = ei.length; Ri < Wi; Ri++) {
                  var mi = ei[Ri];
                  if (mi.item === ii || mi.props.key === ii.key || ui === (0, qi.o)(mi.item.type) && Ui === mi.childIndex) return mi
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var ii = this.clipPathId,
                  ui = this.state.offset,
                  Ui = ui.left,
                  Ri = ui.top,
                  Wi = ui.height,
                  mi = ui.width;
                return ei.createElement("defs", null, ei.createElement("clipPath", {
                  id: ii
                }, ei.createElement("rect", {
                  x: Ui,
                  y: Ri,
                  height: Wi,
                  width: mi
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var ii = this.state.xAxisMap;
                return ii ? Object.entries(ii).reduce((function(ii, ui) {
                  var Ui = DU(ui, 2),
                    ei = Ui[0],
                    Ri = Ui[1];
                  return qU(qU({}, ii), {}, hU({}, ei, Ri.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var ii = this.state.yAxisMap;
                return ii ? Object.entries(ii).reduce((function(ii, ui) {
                  var Ui = DU(ui, 2),
                    ei = Ui[0],
                    Ri = Ui[1];
                  return qU(qU({}, ii), {}, hU({}, ei, Ri.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(ii) {
                var ui;
                return null === (ui = this.state.xAxisMap) || void 0 === ui || null === (ui = ui[ii]) || void 0 === ui ? void 0 : ui.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(ii) {
                var ui;
                return null === (ui = this.state.yAxisMap) || void 0 === ui || null === (ui = ui[ii]) || void 0 === ui ? void 0 : ui.scale
              }
            }, {
              key: "getItemByXY",
              value: function(ii) {
                var ui = this.state,
                  Ui = ui.formattedGraphicalItems,
                  ei = ui.activeItem;
                if (Ui && Ui.length)
                  for (var Ri = 0, Wi = Ui.length; Ri < Wi; Ri++) {
                    var mi = Ui[Ri],
                      li = mi.props,
                      Gi = mi.item,
                      Ii = void 0 !== Gi.type.defaultProps ? qU(qU({}, Gi.type.defaultProps), Gi.props) : Gi.props,
                      vi = (0, qi.o)(Gi.type);
                    if ("Bar" === vi) {
                      var Si = (li.data || []).find((function(ui) {
                        return (0, Ti.d)(ii, ui)
                      }));
                      if (Si) return {
                        graphicalItem: mi,
                        payload: Si
                      }
                    } else if ("RadialBar" === vi) {
                      var Pi = (li.data || []).find((function(ui) {
                        return (0, Vu.e)(ii, ui)
                      }));
                      if (Pi) return {
                        graphicalItem: mi,
                        payload: Pi
                      }
                    } else if ((0, au.j)(mi, ei) || (0, au.k)(mi, ei) || (0, au.n)(mi, ei)) {
                      var Di = (0, au.f)({
                          graphicalItem: mi,
                          activeTooltipItem: ei,
                          itemData: Ii.data
                        }),
                        Zi = void 0 === Ii.activeIndex ? Di : Ii.activeIndex;
                      return {
                        graphicalItem: qU(qU({}, mi), {}, {
                          childIndex: Zi
                        }),
                        payload: (0, au.n)(mi, ei) ? Ii.data[Di] : mi.props.data[Di]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var ii = this;
                if (!(0, qi.C)(this)) return null;
                var ui, Ui, Ri = this.props,
                  Wi = Ri.children,
                  mi = Ri.className,
                  li = Ri.width,
                  Gi = Ri.height,
                  Ii = Ri.style,
                  vi = Ri.compact,
                  Si = Ri.title,
                  Pi = Ri.desc,
                  Di = ZU(Ri, vU),
                  Zi = (0, qi.e)(Di, !1);
                if (vi) return ei.createElement(GU.c, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, ei.createElement(Yi.d, PU({}, Zi, {
                  width: li,
                  height: Gi,
                  title: Si,
                  desc: Pi
                }), this.renderClipPath(), (0, qi.z)(Wi, this.renderMap)));
                this.props.accessibilityLayer && (Zi.tabIndex = null !== (ui = this.props.tabIndex) && void 0 !== ui ? ui : 0, Zi.role = null !== (Ui = this.props.role) && void 0 !== Ui ? Ui : "application", Zi.onKeyDown = function(ui) {
                  ii.accessibilityManager.keyboardEvent(ui)
                }, Zi.onFocus = function() {
                  ii.accessibilityManager.focus()
                });
                var Xi = this.parseEventsOfWrapper();
                return ei.createElement(GU.c, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, ei.createElement("div", PU({
                  className: (0, Qi.c)("recharts-wrapper", mi),
                  style: qU({
                    position: "relative",
                    cursor: "default",
                    width: li,
                    height: Gi
                  }, Ii)
                }, Xi, {
                  ref: function(ui) {
                    ii.container = ui
                  }
                }), ei.createElement(Yi.d, PU({}, Zi, {
                  width: li,
                  height: Gi,
                  title: Si,
                  desc: Pi,
                  style: kU
                }), this.renderClipPath(), (0, qi.z)(Wi, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], Gi && XU(Ri.prototype, Gi), vi && XU(Ri, vi), Object.defineProperty(Ri, "prototype", {
              writable: !1
            }), Ri;
            var Ri, Gi, vi
          }(ei.Component);
        hU(Vi, "displayName", ui), hU(Vi, "defaultProps", qU({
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
        }, gi)), hU(Vi, "getDerivedStateFromProps", (function(ii, ui) {
          var Ui = ii.dataKey,
            ei = ii.data,
            Ri = ii.children,
            mi = ii.width,
            li = ii.height,
            Gi = ii.layout,
            Ii = ii.stackOffset,
            vi = ii.margin,
            Si = ui.dataStartIndex,
            Pi = ui.dataEndIndex;
          if (void 0 === ui.updateId) {
            var Di = KU(ii);
            return qU(qU(qU({}, Di), {}, {
              updateId: 0
            }, ni(qU(qU({
              props: ii
            }, Di), {}, {
              updateId: 0
            }), ui)), {}, {
              prevDataKey: Ui,
              prevData: ei,
              prevWidth: mi,
              prevHeight: li,
              prevLayout: Gi,
              prevStackOffset: Ii,
              prevMargin: vi,
              prevChildren: Ri
            })
          }
          if (Ui !== ui.prevDataKey || ei !== ui.prevData || mi !== ui.prevWidth || li !== ui.prevHeight || Gi !== ui.prevLayout || Ii !== ui.prevStackOffset || !(0, Hu.e)(vi, ui.prevMargin)) {
            var Zi = KU(ii),
              Xi = {
                chartX: ui.chartX,
                chartY: ui.chartY,
                isTooltipActive: ui.isTooltipActive
              },
              Qi = qU(qU({}, fU(ui, ei, Gi)), {}, {
                updateId: ui.updateId + 1
              }),
              zi = qU(qU(qU({}, Zi), Xi), Qi);
            return qU(qU(qU({}, zi), ni(qU({
              props: ii
            }, zi), ui)), {}, {
              prevDataKey: Ui,
              prevData: ei,
              prevWidth: mi,
              prevHeight: li,
              prevLayout: Gi,
              prevStackOffset: Ii,
              prevMargin: vi,
              prevChildren: Ri
            })
          }
          if (!(0, qi.u)(Ri, ui.prevChildren)) {
            var Yi, di, si, Oi, ti = (0, qi.l)(Ri, wi),
              Ti = ti && null !== (Yi = null === (di = ti.props) || void 0 === di ? void 0 : di.startIndex) && void 0 !== Yi ? Yi : Si,
              gi = ti && null !== (si = null === (Oi = ti.props) || void 0 === Oi ? void 0 : Oi.endIndex) && void 0 !== si ? si : Pi,
              ri = Ti !== Si || gi !== Pi,
              ki = !Wi()(ei) && !ri ? ui.updateId : ui.updateId + 1;
            return qU(qU({
              updateId: ki
            }, ni(qU(qU({
              props: ii
            }, ui), {}, {
              updateId: ki,
              dataStartIndex: Ti,
              dataEndIndex: gi
            }), ui)), {}, {
              prevChildren: Ri,
              dataStartIndex: Ti,
              dataEndIndex: gi
            })
          }
          return null
        })), hU(Vi, "renderActiveDot", (function(ii, ui, Ui) {
          var Ri;
          return Ri = (0, ei.isValidElement)(ii) ? (0, ei.cloneElement)(ii, ui) : li()(ii) ? ii(ui) : ei.createElement(ti.e, ui), ei.createElement(di.d, {
            className: "recharts-active-dot",
            key: Ui
          }, Ri)
        }));
        var Hi = (0, ei.forwardRef)((function(ii, ui) {
          return ei.createElement(Vi, PU({}, ii, {
            ref: ui
          }))
        }));
        return Hi.displayName = Vi.displayName, Hi
      }
  },
  9611: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei
    });
    var ei = function(ii) {
      return null
    };
    ei.displayName = "Cell"
  },
  9559: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ni
    });
    var ei = Ui(80),
      Ri = Ui(8760),
      Wi = Ui.n(Ri),
      mi = Ui(8590),
      li = Ui.n(mi),
      Gi = Ui(8432),
      Ii = Ui.n(Gi),
      vi = Ui(8421),
      Si = Ui(9455),
      Pi = Ui(8774),
      Di = Ui(8501),
      Zi = Ui(9562);

    function Xi(ii) {
      return Xi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Xi(ii)
    }
    var Qi = ["offset"];

    function zi(ii) {
      return function(ii) {
        if (Array.isArray(ii)) return Yi(ii)
      }(ii) || function(ii) {
        if ("undefined" !== typeof Symbol && null != ii[Symbol.iterator] || null != ii["@@iterator"]) return Array.from(ii)
      }(ii) || function(ii, ui) {
        if (!ii) return;
        if ("string" === typeof ii) return Yi(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        "Object" === Ui && ii.constructor && (Ui = ii.constructor.name);
        if ("Map" === Ui || "Set" === Ui) return Array.from(ii);
        if ("Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui)) return Yi(ii, ui)
      }(ii) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Yi(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }

    function di(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if (Object.prototype.hasOwnProperty.call(ii, ei)) {
            if (ui.indexOf(ei) >= 0) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }

    function si(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Oi(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? si(Object(Ui), !0).forEach((function(ui) {
          ti(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : si(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function ti(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != Xi(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != Xi(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == Xi(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function Ti() {
      return Ti = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, Ti.apply(this, arguments)
    }
    var qi = function(ii) {
        var ui = ii.value,
          Ui = ii.formatter,
          ei = Wi()(ii.children) ? ui : ii.children;
        return li()(Ui) ? Ui(ei) : ei
      },
      gi = function(ii, ui, Ui) {
        var Ri, mi, li = ii.position,
          Gi = ii.viewBox,
          Ii = ii.offset,
          Si = ii.className,
          Pi = Gi,
          Xi = Pi.cx,
          Qi = Pi.cy,
          zi = Pi.innerRadius,
          Yi = Pi.outerRadius,
          di = Pi.startAngle,
          si = Pi.endAngle,
          Oi = Pi.clockWise,
          ti = (zi + Yi) / 2,
          qi = function(ii, ui) {
            return (0, Di.J)(ui - ii) * Math.min(Math.abs(ui - ii), 360)
          }(di, si),
          gi = qi >= 0 ? 1 : -1;
        "insideStart" === li ? (Ri = di + gi * Ii, mi = Oi) : "insideEnd" === li ? (Ri = si - gi * Ii, mi = !Oi) : "end" === li && (Ri = si + gi * Ii, mi = Oi), mi = qi <= 0 ? mi : !mi;
        var ri = (0, Zi.h)(Xi, Qi, ti, Ri),
          ki = (0, Zi.h)(Xi, Qi, ti, Ri + 359 * (mi ? 1 : -1)),
          ji = "M".concat(ri.x, ",").concat(ri.y, "\n    A").concat(ti, ",").concat(ti, ",0,1,").concat(mi ? 0 : 1, ",\n    ").concat(ki.x, ",").concat(ki.y),
          ni = Wi()(ii.id) ? (0, Di.K)("recharts-radial-line-") : ii.id;
        return ei.createElement("text", Ti({}, Ui, {
          dominantBaseline: "central",
          className: (0, vi.c)("recharts-radial-bar-label", Si)
        }), ei.createElement("defs", null, ei.createElement("path", {
          id: ni,
          d: ji
        })), ei.createElement("textPath", {
          xlinkHref: "#".concat(ni)
        }, ui))
      },
      ri = function(ii) {
        var ui = ii.viewBox,
          Ui = ii.offset,
          ei = ii.position,
          Ri = ui,
          Wi = Ri.cx,
          mi = Ri.cy,
          li = Ri.innerRadius,
          Gi = Ri.outerRadius,
          Ii = (Ri.startAngle + Ri.endAngle) / 2;
        if ("outside" === ei) {
          var vi = (0, Zi.h)(Wi, mi, Gi + Ui, Ii),
            Si = vi.x;
          return {
            x: Si,
            y: vi.y,
            textAnchor: Si >= Wi ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === ei) return {
          x: Wi,
          y: mi,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === ei) return {
          x: Wi,
          y: mi,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === ei) return {
          x: Wi,
          y: mi,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var Pi = (li + Gi) / 2,
          Di = (0, Zi.h)(Wi, mi, Pi, Ii);
        return {
          x: Di.x,
          y: Di.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      ki = function(ii) {
        var ui = ii.viewBox,
          Ui = ii.parentViewBox,
          ei = ii.offset,
          Ri = ii.position,
          Wi = ui,
          mi = Wi.x,
          li = Wi.y,
          Gi = Wi.width,
          vi = Wi.height,
          Si = vi >= 0 ? 1 : -1,
          Pi = Si * ei,
          Zi = Si > 0 ? "end" : "start",
          Xi = Si > 0 ? "start" : "end",
          Qi = Gi >= 0 ? 1 : -1,
          zi = Qi * ei,
          Yi = Qi > 0 ? "end" : "start",
          di = Qi > 0 ? "start" : "end";
        if ("top" === Ri) return Oi(Oi({}, {
          x: mi + Gi / 2,
          y: li - Si * ei,
          textAnchor: "middle",
          verticalAnchor: Zi
        }), Ui ? {
          height: Math.max(li - Ui.y, 0),
          width: Gi
        } : {});
        if ("bottom" === Ri) return Oi(Oi({}, {
          x: mi + Gi / 2,
          y: li + vi + Pi,
          textAnchor: "middle",
          verticalAnchor: Xi
        }), Ui ? {
          height: Math.max(Ui.y + Ui.height - (li + vi), 0),
          width: Gi
        } : {});
        if ("left" === Ri) {
          var si = {
            x: mi - zi,
            y: li + vi / 2,
            textAnchor: Yi,
            verticalAnchor: "middle"
          };
          return Oi(Oi({}, si), Ui ? {
            width: Math.max(si.x - Ui.x, 0),
            height: vi
          } : {})
        }
        if ("right" === Ri) {
          var ti = {
            x: mi + Gi + zi,
            y: li + vi / 2,
            textAnchor: di,
            verticalAnchor: "middle"
          };
          return Oi(Oi({}, ti), Ui ? {
            width: Math.max(Ui.x + Ui.width - ti.x, 0),
            height: vi
          } : {})
        }
        var Ti = Ui ? {
          width: Gi,
          height: vi
        } : {};
        return "insideLeft" === Ri ? Oi({
          x: mi + zi,
          y: li + vi / 2,
          textAnchor: di,
          verticalAnchor: "middle"
        }, Ti) : "insideRight" === Ri ? Oi({
          x: mi + Gi - zi,
          y: li + vi / 2,
          textAnchor: Yi,
          verticalAnchor: "middle"
        }, Ti) : "insideTop" === Ri ? Oi({
          x: mi + Gi / 2,
          y: li + Pi,
          textAnchor: "middle",
          verticalAnchor: Xi
        }, Ti) : "insideBottom" === Ri ? Oi({
          x: mi + Gi / 2,
          y: li + vi - Pi,
          textAnchor: "middle",
          verticalAnchor: Zi
        }, Ti) : "insideTopLeft" === Ri ? Oi({
          x: mi + zi,
          y: li + Pi,
          textAnchor: di,
          verticalAnchor: Xi
        }, Ti) : "insideTopRight" === Ri ? Oi({
          x: mi + Gi - zi,
          y: li + Pi,
          textAnchor: Yi,
          verticalAnchor: Xi
        }, Ti) : "insideBottomLeft" === Ri ? Oi({
          x: mi + zi,
          y: li + vi - Pi,
          textAnchor: di,
          verticalAnchor: Zi
        }, Ti) : "insideBottomRight" === Ri ? Oi({
          x: mi + Gi - zi,
          y: li + vi - Pi,
          textAnchor: Yi,
          verticalAnchor: Zi
        }, Ti) : Ii()(Ri) && ((0, Di.E)(Ri.x) || (0, Di.H)(Ri.x)) && ((0, Di.E)(Ri.y) || (0, Di.H)(Ri.y)) ? Oi({
          x: mi + (0, Di.p)(Ri.x, Gi),
          y: li + (0, Di.p)(Ri.y, vi),
          textAnchor: "end",
          verticalAnchor: "end"
        }, Ti) : Oi({
          x: mi + Gi / 2,
          y: li + vi / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, Ti)
      },
      ji = function(ii) {
        return "cx" in ii && (0, Di.E)(ii.cx)
      };

    function ni(ii) {
      var ui, Ui = ii.offset,
        Ri = Oi({
          offset: void 0 === Ui ? 5 : Ui
        }, di(ii, Qi)),
        mi = Ri.viewBox,
        Gi = Ri.position,
        Ii = Ri.value,
        Di = Ri.children,
        Zi = Ri.content,
        Xi = Ri.className,
        zi = void 0 === Xi ? "" : Xi,
        Yi = Ri.textBreakAll;
      if (!mi || Wi()(Ii) && Wi()(Di) && !(0, ei.isValidElement)(Zi) && !li()(Zi)) return null;
      if ((0, ei.isValidElement)(Zi)) return (0, ei.cloneElement)(Zi, Ri);
      if (li()(Zi)) {
        if (ui = (0, ei.createElement)(Zi, Ri), (0, ei.isValidElement)(ui)) return ui
      } else ui = qi(Ri);
      var si = ji(mi),
        ti = (0, Pi.e)(Ri, !0);
      if (si && ("insideStart" === Gi || "insideEnd" === Gi || "end" === Gi)) return gi(Ri, ui, ti);
      var ni = si ? ri(Ri) : ki(Ri);
      return ei.createElement(Si.b, Ti({
        className: (0, vi.c)("recharts-label", zi)
      }, ti, ni, {
        breakAll: Yi
      }), ui)
    }
    ni.displayName = "Label";
    var Vi = function(ii) {
      var ui = ii.cx,
        Ui = ii.cy,
        ei = ii.angle,
        Ri = ii.startAngle,
        Wi = ii.endAngle,
        mi = ii.r,
        li = ii.radius,
        Gi = ii.innerRadius,
        Ii = ii.outerRadius,
        vi = ii.x,
        Si = ii.y,
        Pi = ii.top,
        Zi = ii.left,
        Xi = ii.width,
        Qi = ii.height,
        zi = ii.clockWise,
        Yi = ii.labelViewBox;
      if (Yi) return Yi;
      if ((0, Di.E)(Xi) && (0, Di.E)(Qi)) {
        if ((0, Di.E)(vi) && (0, Di.E)(Si)) return {
          x: vi,
          y: Si,
          width: Xi,
          height: Qi
        };
        if ((0, Di.E)(Pi) && (0, Di.E)(Zi)) return {
          x: Pi,
          y: Zi,
          width: Xi,
          height: Qi
        }
      }
      return (0, Di.E)(vi) && (0, Di.E)(Si) ? {
        x: vi,
        y: Si,
        width: 0,
        height: 0
      } : (0, Di.E)(ui) && (0, Di.E)(Ui) ? {
        cx: ui,
        cy: Ui,
        startAngle: Ri || ei || 0,
        endAngle: Wi || ei || 0,
        innerRadius: Gi || 0,
        outerRadius: Ii || li || mi || 0,
        clockWise: zi
      } : ii.viewBox ? ii.viewBox : {}
    };
    ni.parseViewBox = Vi, ni.renderCallByParent = function(ii, ui) {
      var Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!ii || !ii.children && Ui && !ii.label) return null;
      var Ri = ii.children,
        Wi = Vi(ii),
        mi = (0, Pi.i)(Ri, ni).map((function(ii, Ui) {
          return (0, ei.cloneElement)(ii, {
            viewBox: ui || Wi,
            key: "label-".concat(Ui)
          })
        }));
      if (!Ui) return mi;
      var Gi = function(ii, ui) {
        return ii ? !0 === ii ? ei.createElement(ni, {
          key: "label-implicit",
          viewBox: ui
        }) : (0, Di.C)(ii) ? ei.createElement(ni, {
          key: "label-implicit",
          viewBox: ui,
          value: ii
        }) : (0, ei.isValidElement)(ii) ? ii.type === ni ? (0, ei.cloneElement)(ii, {
          key: "label-implicit",
          viewBox: ui
        }) : ei.createElement(ni, {
          key: "label-implicit",
          content: ii,
          viewBox: ui
        }) : li()(ii) ? ei.createElement(ni, {
          key: "label-implicit",
          content: ii,
          viewBox: ui
        }) : Ii()(ii) ? ei.createElement(ni, Ti({
          viewBox: ui
        }, ii, {
          key: "label-implicit"
        })) : null : null
      }(ii.label, ui || Wi);
      return [Gi].concat(zi(mi))
    }
  },
  9615: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ki
    });
    var ei = Ui(80),
      Ri = Ui(8760),
      Wi = Ui.n(Ri),
      mi = Ui(8432),
      li = Ui.n(mi),
      Gi = Ui(8590),
      Ii = Ui.n(Gi),
      vi = Ui(9623),
      Si = Ui.n(vi),
      Pi = Ui(9559),
      Di = Ui(9300),
      Zi = Ui(8774),
      Xi = Ui(9471);

    function Qi(ii) {
      return Qi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Qi(ii)
    }
    var zi = ["valueAccessor"],
      Yi = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function di(ii) {
      return function(ii) {
        if (Array.isArray(ii)) return si(ii)
      }(ii) || function(ii) {
        if ("undefined" !== typeof Symbol && null != ii[Symbol.iterator] || null != ii["@@iterator"]) return Array.from(ii)
      }(ii) || function(ii, ui) {
        if (!ii) return;
        if ("string" === typeof ii) return si(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        "Object" === Ui && ii.constructor && (Ui = ii.constructor.name);
        if ("Map" === Ui || "Set" === Ui) return Array.from(ii);
        if ("Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui)) return si(ii, ui)
      }(ii) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function si(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }

    function Oi() {
      return Oi = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, Oi.apply(this, arguments)
    }

    function ti(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Ti(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? ti(Object(Ui), !0).forEach((function(ui) {
          qi(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : ti(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function qi(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != Qi(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != Qi(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == Qi(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function gi(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if (Object.prototype.hasOwnProperty.call(ii, ei)) {
            if (ui.indexOf(ei) >= 0) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }
    var ri = function(ii) {
      return Array.isArray(ii.value) ? Si()(ii.value) : ii.value
    };

    function ki(ii) {
      var ui = ii.valueAccessor,
        Ui = void 0 === ui ? ri : ui,
        Ri = gi(ii, zi),
        mi = Ri.data,
        li = Ri.dataKey,
        Gi = Ri.clockWise,
        Ii = Ri.id,
        vi = Ri.textBreakAll,
        Si = gi(Ri, Yi);
      return mi && mi.length ? ei.createElement(Di.d, {
        className: "recharts-label-list"
      }, mi.map((function(ii, ui) {
        var Ri = Wi()(li) ? Ui(ii, ui) : (0, Xi.hb)(ii && ii.payload, li),
          mi = Wi()(Ii) ? {} : {
            id: "".concat(Ii, "-").concat(ui)
          };
        return ei.createElement(Pi.c, Oi({}, (0, Zi.e)(ii, !0), Si, mi, {
          parentViewBox: ii.parentViewBox,
          value: Ri,
          textBreakAll: vi,
          viewBox: Pi.c.parseViewBox(Wi()(Gi) ? ii : Ti(Ti({}, ii), {}, {
            clockWise: Gi
          })),
          key: "label-".concat(ui),
          index: ui
        }))
      }))) : null
    }
    ki.displayName = "LabelList", ki.renderCallByParent = function(ii, ui) {
      var Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!ii || !ii.children && Ui && !ii.label) return null;
      var Ri = ii.children,
        Wi = (0, Zi.i)(Ri, ki).map((function(ii, Ui) {
          return (0, ei.cloneElement)(ii, {
            data: ui,
            key: "labelList-".concat(Ui)
          })
        }));
      return Ui ? [function(ii, ui) {
        return ii ? !0 === ii ? ei.createElement(ki, {
          key: "labelList-implicit",
          data: ui
        }) : ei.isValidElement(ii) || Ii()(ii) ? ei.createElement(ki, {
          key: "labelList-implicit",
          data: ui,
          content: ii
        }) : li()(ii) ? ei.createElement(ki, Oi({
          data: ui
        }, ii, {
          key: "labelList-implicit"
        })) : null : null
      }(ii.label, ui)].concat(di(Wi)) : Wi
    }
  },
  9366: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => oi
    });
    var ei = Ui(80),
      Ri = Ui(8590),
      Wi = Ui.n(Ri),
      mi = Ui(8421),
      li = Ui(8769),
      Gi = Ui(9296),
      Ii = Ui(9371),
      vi = Ui(8793);

    function Si(ii) {
      return Si = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Si(ii)
    }

    function Pi() {
      return Pi = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, Pi.apply(this, arguments)
    }

    function Di(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Zi(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, si(ei.key), ei)
      }
    }

    function Xi(ii, ui, Ui) {
      return ui = zi(ui),
        function(ii, ui) {
          if (ui && ("object" === Si(ui) || "function" === typeof ui)) return ui;
          if (void 0 !== ui) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ii) {
            if (void 0 === ii) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ii
          }(ii)
        }(ii, Qi() ? Reflect.construct(ui, Ui || [], zi(ii).constructor) : ui.apply(ii, Ui))
    }

    function Qi() {
      try {
        var ii = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ii) {}
      return (Qi = function() {
        return !!ii
      })()
    }

    function zi(ii) {
      return zi = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ii) {
        return ii.__proto__ || Object.getPrototypeOf(ii)
      }, zi(ii)
    }

    function Yi(ii, ui) {
      return Yi = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ii, ui) {
        return ii.__proto__ = ui, ii
      }, Yi(ii, ui)
    }

    function di(ii, ui, Ui) {
      return (ui = si(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function si(ii) {
      var ui = function(ii, ui) {
        if ("object" != Si(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != Si(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == Si(ui) ? ui : ui + ""
    }
    var Oi = 32,
      ti = function(ii) {
        function ui() {
          return function(ii, ui) {
            if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
          }(this, ui), Xi(this, ui, arguments)
        }
        return function(ii, ui) {
          if ("function" !== typeof ui && null !== ui) throw new TypeError("Super expression must either be null or a function");
          ii.prototype = Object.create(ui && ui.prototype, {
            constructor: {
              value: ii,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ii, "prototype", {
            writable: !1
          }), ui && Yi(ii, ui)
        }(ui, ii), Ui = ui, Ri = [{
          key: "renderIcon",
          value: function(ii) {
            var ui = this.props.inactiveColor,
              Ui = 16,
              Ri = Oi / 6,
              Wi = Oi / 3,
              mi = ii.inactive ? ui : ii.color;
            if ("plainline" === ii.type) return ei.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: mi,
              strokeDasharray: ii.payload.strokeDasharray,
              x1: 0,
              y1: Ui,
              x2: Oi,
              y2: Ui,
              className: "recharts-legend-icon"
            });
            if ("line" === ii.type) return ei.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: mi,
              d: "M0,".concat(Ui, "h").concat(Wi, "\n            A").concat(Ri, ",").concat(Ri, ",0,1,1,").concat(2 * Wi, ",").concat(Ui, "\n            H").concat(Oi, "M").concat(2 * Wi, ",").concat(Ui, "\n            A").concat(Ri, ",").concat(Ri, ",0,1,1,").concat(Wi, ",").concat(Ui),
              className: "recharts-legend-icon"
            });
            if ("rect" === ii.type) return ei.createElement("path", {
              stroke: "none",
              fill: mi,
              d: "M0,".concat(4, "h").concat(Oi, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (ei.isValidElement(ii.legendIcon)) {
              var li = function(ii) {
                for (var ui = 1; ui < arguments.length; ui++) {
                  var Ui = null != arguments[ui] ? arguments[ui] : {};
                  ui % 2 ? Di(Object(Ui), !0).forEach((function(ui) {
                    di(ii, ui, Ui[ui])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Di(Object(Ui)).forEach((function(ui) {
                    Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
                  }))
                }
                return ii
              }({}, ii);
              return delete li.legendIcon, ei.cloneElement(ii.legendIcon, li)
            }
            return ei.createElement(Ii.d, {
              fill: mi,
              cx: Ui,
              cy: Ui,
              size: Oi,
              sizeType: "diameter",
              type: ii.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var ii = this,
              ui = this.props,
              Ui = ui.payload,
              Ri = ui.iconSize,
              Ii = ui.layout,
              Si = ui.formatter,
              Di = ui.inactiveColor,
              Zi = {
                x: 0,
                y: 0,
                width: Oi,
                height: Oi
              },
              Xi = {
                display: "horizontal" === Ii ? "inline-block" : "block",
                marginRight: 10
              },
              Qi = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return Ui.map((function(ui, Ui) {
              var Ii = ui.formatter || Si,
                zi = (0, mi.c)(di(di({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(Ui), !0), "inactive", ui.inactive));
              if ("none" === ui.type) return null;
              var Yi = Wi()(ui.value) ? null : ui.value;
              (0, li.c)(!Wi()(ui.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var si = ui.inactive ? Di : ui.color;
              return ei.createElement("li", Pi({
                className: zi,
                style: Xi,
                key: "legend-item-".concat(Ui)
              }, (0, vi.s)(ii.props, ui, Ui)), ei.createElement(Gi.d, {
                width: Ri,
                height: Ri,
                viewBox: Zi,
                style: Qi
              }, ii.renderIcon(ui)), ei.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: si
                }
              }, Ii ? Ii(Yi, ui, Ui) : Yi))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var ii = this.props,
              ui = ii.payload,
              Ui = ii.layout,
              Ri = ii.align;
            if (!ui || !ui.length) return null;
            var Wi = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === Ui ? Ri : "left"
            };
            return ei.createElement("ul", {
              className: "recharts-default-legend",
              style: Wi
            }, this.renderItems())
          }
        }], Ri && Zi(Ui.prototype, Ri), Si && Zi(Ui, Si), Object.defineProperty(Ui, "prototype", {
          writable: !1
        }), Ui;
        var Ui, Ri, Si
      }(ei.PureComponent);
    di(ti, "displayName", "Legend"), di(ti, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var Ti = Ui(8501),
      qi = Ui(9311);

    function gi(ii) {
      return gi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, gi(ii)
    }
    var ri = ["ref"];

    function ki(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function ji(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? ki(Object(Ui), !0).forEach((function(ui) {
          Ni(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : ki(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function ni(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, yi(ei.key), ei)
      }
    }

    function Vi(ii, ui, Ui) {
      return ui = Ei(ui),
        function(ii, ui) {
          if (ui && ("object" === gi(ui) || "function" === typeof ui)) return ui;
          if (void 0 !== ui) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ii) {
            if (void 0 === ii) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ii
          }(ii)
        }(ii, Hi() ? Reflect.construct(ui, Ui || [], Ei(ii).constructor) : ui.apply(ii, Ui))
    }

    function Hi() {
      try {
        var ii = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ii) {}
      return (Hi = function() {
        return !!ii
      })()
    }

    function Ei(ii) {
      return Ei = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ii) {
        return ii.__proto__ || Object.getPrototypeOf(ii)
      }, Ei(ii)
    }

    function fi(ii, ui) {
      return fi = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ii, ui) {
        return ii.__proto__ = ui, ii
      }, fi(ii, ui)
    }

    function Ni(ii, ui, Ui) {
      return (ui = yi(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function yi(ii) {
      var ui = function(ii, ui) {
        if ("object" != gi(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != gi(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == gi(ui) ? ui : ui + ""
    }

    function Ki(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if (Object.prototype.hasOwnProperty.call(ii, ei)) {
            if (ui.indexOf(ei) >= 0) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }

    function ci(ii) {
      return ii.value
    }
    var oi = function(ii) {
      function ui() {
        var ii;
        ! function(ii, ui) {
          if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
        }(this, ui);
        for (var Ui = arguments.length, ei = new Array(Ui), Ri = 0; Ri < Ui; Ri++) ei[Ri] = arguments[Ri];
        return Ni(ii = Vi(this, ui, [].concat(ei)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), ii
      }
      return function(ii, ui) {
        if ("function" !== typeof ui && null !== ui) throw new TypeError("Super expression must either be null or a function");
        ii.prototype = Object.create(ui && ui.prototype, {
          constructor: {
            value: ii,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ii, "prototype", {
          writable: !1
        }), ui && fi(ii, ui)
      }(ui, ii), Ui = ui, Wi = [{
        key: "getWithHeight",
        value: function(ii, ui) {
          var Ui = ji(ji({}, this.defaultProps), ii.props).layout;
          return "vertical" === Ui && (0, Ti.E)(ii.props.height) ? {
            height: ii.props.height
          } : "horizontal" === Ui ? {
            width: ii.props.width || ui
          } : null
        }
      }], (Ri = [{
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
            var ii = this.wrapperNode.getBoundingClientRect();
            return ii.height = this.wrapperNode.offsetHeight, ii.width = this.wrapperNode.offsetWidth, ii
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var ii = this.props.onBBoxUpdate,
            ui = this.getBBox();
          ui ? (Math.abs(ui.width - this.lastBoundingBox.width) > 1 || Math.abs(ui.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = ui.width, this.lastBoundingBox.height = ui.height, ii && ii(ui)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, ii && ii(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? ji({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(ii) {
          var ui, Ui, ei = this.props,
            Ri = ei.layout,
            Wi = ei.align,
            mi = ei.verticalAlign,
            li = ei.margin,
            Gi = ei.chartWidth,
            Ii = ei.chartHeight;
          return ii && (void 0 !== ii.left && null !== ii.left || void 0 !== ii.right && null !== ii.right) || (ui = "center" === Wi && "vertical" === Ri ? {
            left: ((Gi || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === Wi ? {
            right: li && li.right || 0
          } : {
            left: li && li.left || 0
          }), ii && (void 0 !== ii.top && null !== ii.top || void 0 !== ii.bottom && null !== ii.bottom) || (Ui = "middle" === mi ? {
            top: ((Ii || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === mi ? {
            bottom: li && li.bottom || 0
          } : {
            top: li && li.top || 0
          }), ji(ji({}, ui), Ui)
        }
      }, {
        key: "render",
        value: function() {
          var ii = this,
            ui = this.props,
            Ui = ui.content,
            Ri = ui.width,
            Wi = ui.height,
            mi = ui.wrapperStyle,
            li = ui.payloadUniqBy,
            Gi = ui.payload,
            Ii = ji(ji({
              position: "absolute",
              width: Ri || "auto",
              height: Wi || "auto"
            }, this.getDefaultPosition(mi)), mi);
          return ei.createElement("div", {
            className: "recharts-legend-wrapper",
            style: Ii,
            ref: function(ui) {
              ii.wrapperNode = ui
            }
          }, function(ii, ui) {
            if (ei.isValidElement(ii)) return ei.cloneElement(ii, ui);
            if ("function" === typeof ii) return ei.createElement(ii, ui);
            ui.ref;
            var Ui = Ki(ui, ri);
            return ei.createElement(ti, Ui)
          }(Ui, ji(ji({}, this.props), {}, {
            payload: (0, qi.b)(Gi, li, ci)
          })))
        }
      }]) && ni(Ui.prototype, Ri), Wi && ni(Ui, Wi), Object.defineProperty(Ui, "prototype", {
        writable: !1
      }), Ui;
      var Ui, Ri, Wi
    }(ei.PureComponent);
    Ni(oi, "displayName", "Legend"), Ni(oi, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  8417: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Qi
    });
    var ei = Ui(8421),
      Ri = Ui(80),
      Wi = Ui(8428),
      mi = Ui.n(Wi),
      li = Ui(8501),
      Gi = Ui(8769),
      Ii = Ui(8774);

    function vi(ii) {
      return vi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, vi(ii)
    }

    function Si(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Pi(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Si(Object(Ui), !0).forEach((function(ui) {
          Di(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Si(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function Di(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != vi(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != vi(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == vi(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function Zi(ii, ui) {
      return function(ii) {
        if (Array.isArray(ii)) return ii
      }(ii) || function(ii, ui) {
        var Ui = null == ii ? null : "undefined" != typeof Symbol && ii[Symbol.iterator] || ii["@@iterator"];
        if (null != Ui) {
          var ei, Ri, Wi, mi, li = [],
            Gi = !0,
            Ii = !1;
          try {
            if (Wi = (Ui = Ui.call(ii)).next, 0 === ui) {
              if (Object(Ui) !== Ui) return;
              Gi = !1
            } else
              for (; !(Gi = (ei = Wi.call(Ui)).done) && (li.push(ei.value), li.length !== ui); Gi = !0);
          } catch (ii) {
            Ii = !0, Ri = ii
          } finally {
            try {
              if (!Gi && null != Ui.return && (mi = Ui.return(), Object(mi) !== mi)) return
            } finally {
              if (Ii) throw Ri
            }
          }
          return li
        }
      }(ii, ui) || function(ii, ui) {
        if (!ii) return;
        if ("string" === typeof ii) return Xi(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        "Object" === Ui && ii.constructor && (Ui = ii.constructor.name);
        if ("Map" === Ui || "Set" === Ui) return Array.from(ii);
        if ("Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui)) return Xi(ii, ui)
      }(ii, ui) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Xi(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }
    var Qi = (0, Ri.forwardRef)((function(ii, ui) {
      var Ui = ii.aspect,
        Wi = ii.initialDimension,
        vi = void 0 === Wi ? {
          width: -1,
          height: -1
        } : Wi,
        Si = ii.width,
        Di = void 0 === Si ? "100%" : Si,
        Xi = ii.height,
        Qi = void 0 === Xi ? "100%" : Xi,
        zi = ii.minWidth,
        Yi = void 0 === zi ? 0 : zi,
        di = ii.minHeight,
        si = ii.maxHeight,
        Oi = ii.children,
        ti = ii.debounce,
        Ti = void 0 === ti ? 0 : ti,
        qi = ii.id,
        gi = ii.className,
        ri = ii.vY,
        ki = ii.style,
        ji = void 0 === ki ? {} : ki,
        ni = (0, Ri.useRef)(null),
        Vi = (0, Ri.useRef)();
      Vi.current = ri, (0, Ri.useImperativeHandle)(ui, (function() {
        return Object.defineProperty(ni.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), ni.current
          },
          configurable: !0
        })
      }));
      var Hi = Zi((0, Ri.useState)({
          containerWidth: vi.width,
          containerHeight: vi.height
        }), 2),
        Ei = Hi[0],
        fi = Hi[1],
        Ni = (0, Ri.useCallback)((function(ii, ui) {
          fi((function(Ui) {
            var ei = Math.round(ii),
              Ri = Math.round(ui);
            return Ui.containerWidth === ei && Ui.containerHeight === Ri ? Ui : {
              containerWidth: ei,
              containerHeight: Ri
            }
          }))
        }), []);
      (0, Ri.useEffect)((function() {
        var ii = function(ii) {
          var ui, Ui = ii[0].contentRect,
            ei = Ui.width,
            Ri = Ui.height;
          Ni(ei, Ri), null === (ui = Vi.current) || void 0 === ui || ui.call(Vi, ei, Ri)
        };
        Ti > 0 && (ii = mi()(ii, Ti, {
          trailing: !0,
          leading: !1
        }));
        var ui = new ResizeObserver(ii),
          Ui = ni.current.getBoundingClientRect(),
          ei = Ui.width,
          Ri = Ui.height;
        return Ni(ei, Ri), ui.observe(ni.current),
          function() {
            ui.disconnect()
          }
      }), [Ni, Ti]);
      var yi = (0, Ri.useMemo)((function() {
        var ii = Ei.containerWidth,
          ui = Ei.containerHeight;
        if (ii < 0 || ui < 0) return null;
        (0, Gi.c)((0, li.H)(Di) || (0, li.H)(Qi), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", Di, Qi), (0, Gi.c)(!Ui || Ui > 0, "The aspect(%s) must be greater than zero.", Ui);
        var ei = (0, li.H)(Di) ? ii : Di,
          Wi = (0, li.H)(Qi) ? ui : Qi;
        Ui && Ui > 0 && (ei ? Wi = ei / Ui : Wi && (ei = Wi * Ui), si && Wi > si && (Wi = si)), (0, Gi.c)(ei > 0 || Wi > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", ei, Wi, Di, Qi, Yi, di, Ui);
        var mi = !Array.isArray(Oi) && (0, Ii.o)(Oi.type).endsWith("Chart");
        return Ri.Children.map(Oi, (function(ii) {
          return Ri.isValidElement(ii) ? (0, Ri.cloneElement)(ii, Pi({
            width: ei,
            height: Wi
          }, mi ? {
            style: Pi({
              height: "100%",
              width: "100%",
              maxHeight: Wi,
              maxWidth: ei
            }, ii.props.style)
          } : {})) : ii
        }))
      }), [Ui, Oi, Qi, si, di, Yi, Ei, Di]);
      return Ri.createElement("div", {
        id: qi ? "".concat(qi) : void 0,
        className: (0, ei.c)("recharts-responsive-container", gi),
        style: Pi(Pi({}, ji), {}, {
          width: Di,
          height: Qi,
          minWidth: Yi,
          minHeight: di,
          maxHeight: si
        }),
        ref: ni
      }, yi)
    }))
  },
  9455: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Fi
    });
    var ei = Ui(80),
      Ri = Ui(8760),
      Wi = Ui.n(Ri),
      mi = Ui(8421),
      li = Ui(8501),
      Gi = Ui(9307),
      Ii = Ui(8774),
      vi = Ui(9463);

    function Si(ii) {
      return Si = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Si(ii)
    }

    function Pi(ii, ui) {
      return function(ii) {
        if (Array.isArray(ii)) return ii
      }(ii) || function(ii, ui) {
        var Ui = null == ii ? null : "undefined" != typeof Symbol && ii[Symbol.iterator] || ii["@@iterator"];
        if (null != Ui) {
          var ei, Ri, Wi, mi, li = [],
            Gi = !0,
            Ii = !1;
          try {
            if (Wi = (Ui = Ui.call(ii)).next, 0 === ui) {
              if (Object(Ui) !== Ui) return;
              Gi = !1
            } else
              for (; !(Gi = (ei = Wi.call(Ui)).done) && (li.push(ei.value), li.length !== ui); Gi = !0);
          } catch (ii) {
            Ii = !0, Ri = ii
          } finally {
            try {
              if (!Gi && null != Ui.return && (mi = Ui.return(), Object(mi) !== mi)) return
            } finally {
              if (Ii) throw Ri
            }
          }
          return li
        }
      }(ii, ui) || function(ii, ui) {
        if (!ii) return;
        if ("string" === typeof ii) return Di(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        "Object" === Ui && ii.constructor && (Ui = ii.constructor.name);
        if ("Map" === Ui || "Set" === Ui) return Array.from(ii);
        if ("Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui)) return Di(ii, ui)
      }(ii, ui) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Di(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }

    function Zi(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, Xi(ei.key), ei)
      }
    }

    function Xi(ii) {
      var ui = function(ii, ui) {
        if ("object" != Si(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != Si(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == Si(ui) ? ui : ui + ""
    }
    var Qi = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      zi = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      Yi = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      di = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      si = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      Oi = Object.keys(si),
      ti = "NaN";
    var Ti = function() {
      function ii(ui, Ui) {
        ! function(ii, ui) {
          if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
        }(this, ii), this.num = ui, this.unit = Ui, this.num = ui, this.unit = Ui, Number.isNaN(ui) && (this.unit = ""), "" === Ui || Yi.test(Ui) || (this.num = NaN, this.unit = ""), Oi.includes(Ui) && (this.num = function(ii, ui) {
          return ii * si[ui]
        }(ui, Ui), this.unit = "px")
      }
      return ui = ii, ei = [{
        key: "parse",
        value: function(ui) {
          var Ui, ei = Pi(null !== (Ui = di.exec(ui)) && void 0 !== Ui ? Ui : [], 3),
            Ri = ei[1],
            Wi = ei[2];
          return new ii(parseFloat(Ri), null !== Wi && void 0 !== Wi ? Wi : "")
        }
      }], (Ui = [{
        key: "add",
        value: function(ui) {
          return this.unit !== ui.unit ? new ii(NaN, "") : new ii(this.num + ui.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(ui) {
          return this.unit !== ui.unit ? new ii(NaN, "") : new ii(this.num - ui.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(ui) {
          return "" !== this.unit && "" !== ui.unit && this.unit !== ui.unit ? new ii(NaN, "") : new ii(this.num * ui.num, this.unit || ui.unit)
        }
      }, {
        key: "divide",
        value: function(ui) {
          return "" !== this.unit && "" !== ui.unit && this.unit !== ui.unit ? new ii(NaN, "") : new ii(this.num / ui.num, this.unit || ui.unit)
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
      }]) && Zi(ui.prototype, Ui), ei && Zi(ui, ei), Object.defineProperty(ui, "prototype", {
        writable: !1
      }), ui;
      var ui, Ui, ei
    }();

    function qi(ii) {
      if (ii.includes(ti)) return ti;
      for (var ui = ii; ui.includes("*") || ui.includes("/");) {
        var Ui, ei = Pi(null !== (Ui = Qi.exec(ui)) && void 0 !== Ui ? Ui : [], 4),
          Ri = ei[1],
          Wi = ei[2],
          mi = ei[3],
          li = Ti.parse(null !== Ri && void 0 !== Ri ? Ri : ""),
          Gi = Ti.parse(null !== mi && void 0 !== mi ? mi : ""),
          Ii = "*" === Wi ? li.multiply(Gi) : li.divide(Gi);
        if (Ii.isNaN()) return ti;
        ui = ui.replace(Qi, Ii.toString())
      }
      for (; ui.includes("+") || /.-\d+(?:\.\d+)?/.test(ui);) {
        var vi, Si = Pi(null !== (vi = zi.exec(ui)) && void 0 !== vi ? vi : [], 4),
          Di = Si[1],
          Zi = Si[2],
          Xi = Si[3],
          Yi = Ti.parse(null !== Di && void 0 !== Di ? Di : ""),
          di = Ti.parse(null !== Xi && void 0 !== Xi ? Xi : ""),
          si = "+" === Zi ? Yi.add(di) : Yi.subtract(di);
        if (si.isNaN()) return ti;
        ui = ui.replace(zi, si.toString())
      }
      return ui
    }
    var gi = /\(([^()]*)\)/;

    function ri(ii) {
      var ui = ii.replace(/\s+/g, "");
      return ui = function(ii) {
        for (var ui = ii; ui.includes("(");) {
          var Ui = Pi(gi.exec(ui), 2)[1];
          ui = ui.replace(gi, qi(Ui))
        }
        return ui
      }(ui), ui = qi(ui)
    }

    function ki(ii) {
      var ui = function(ii) {
        try {
          return ri(ii)
        } catch (ui) {
          return ti
        }
      }(ii.slice(5, -1));
      return ui === ti ? "" : ui
    }
    var ji = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      ni = ["dx", "dy", "angle", "className", "breakAll"];

    function Vi() {
      return Vi = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, Vi.apply(this, arguments)
    }

    function Hi(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if (Object.prototype.hasOwnProperty.call(ii, ei)) {
            if (ui.indexOf(ei) >= 0) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }

    function Ei(ii, ui) {
      return function(ii) {
        if (Array.isArray(ii)) return ii
      }(ii) || function(ii, ui) {
        var Ui = null == ii ? null : "undefined" != typeof Symbol && ii[Symbol.iterator] || ii["@@iterator"];
        if (null != Ui) {
          var ei, Ri, Wi, mi, li = [],
            Gi = !0,
            Ii = !1;
          try {
            if (Wi = (Ui = Ui.call(ii)).next, 0 === ui) {
              if (Object(Ui) !== Ui) return;
              Gi = !1
            } else
              for (; !(Gi = (ei = Wi.call(Ui)).done) && (li.push(ei.value), li.length !== ui); Gi = !0);
          } catch (ii) {
            Ii = !0, Ri = ii
          } finally {
            try {
              if (!Gi && null != Ui.return && (mi = Ui.return(), Object(mi) !== mi)) return
            } finally {
              if (Ii) throw Ri
            }
          }
          return li
        }
      }(ii, ui) || function(ii, ui) {
        if (!ii) return;
        if ("string" === typeof ii) return fi(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        "Object" === Ui && ii.constructor && (Ui = ii.constructor.name);
        if ("Map" === Ui || "Set" === Ui) return Array.from(ii);
        if ("Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui)) return fi(ii, ui)
      }(ii, ui) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function fi(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }
    var Ni = /[ \f\n\r\t\v\u2028\u2029]+/,
      yi = function(ii) {
        var ui = ii.children,
          Ui = ii.breakAll,
          ei = ii.style;
        try {
          var Ri = [];
          return Wi()(ui) || (Ri = Ui ? ui.toString().split("") : ui.toString().split(Ni)), {
            wordsWithComputedWidth: Ri.map((function(ii) {
              return {
                word: ii,
                width: (0, vi.h)(ii, ei).width
              }
            })),
            spaceWidth: Ui ? 0 : (0, vi.h)("\xa0", ei).width
          }
        } catch (mi) {
          return null
        }
      },
      Ki = function(ii) {
        return [{
          words: Wi()(ii) ? [] : ii.toString().split(Ni)
        }]
      },
      ci = function(ii) {
        var ui = ii.width,
          Ui = ii.scaleToFit,
          ei = ii.children,
          Ri = ii.style,
          Wi = ii.breakAll,
          mi = ii.maxLines;
        if ((ui || Ui) && !Gi.e.isSsr) {
          var Ii = yi({
            breakAll: Wi,
            children: ei,
            style: Ri
          });
          return Ii ? function(ii, ui, Ui, ei, Ri) {
            var Wi = ii.maxLines,
              mi = ii.children,
              Gi = ii.style,
              Ii = ii.breakAll,
              vi = (0, li.E)(Wi),
              Si = mi,
              Pi = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(ii, ui) {
                  var Wi = ui.word,
                    mi = ui.width,
                    li = ii[ii.length - 1];
                  if (li && (null == ei || Ri || li.width + mi + Ui < Number(ei))) li.words.push(Wi), li.width += mi + Ui;
                  else {
                    var Gi = {
                      words: [Wi],
                      width: mi
                    };
                    ii.push(Gi)
                  }
                  return ii
                }), [])
              },
              Di = Pi(ui);
            if (!vi) return Di;
            for (var Zi, Xi = function(ii) {
                var ui = Si.slice(0, ii),
                  Ui = yi({
                    breakAll: Ii,
                    style: Gi,
                    children: ui + "\u2026"
                  }).wordsWithComputedWidth,
                  Ri = Pi(Ui),
                  mi = Ri.length > Wi || function(ii) {
                    return ii.reduce((function(ii, ui) {
                      return ii.width > ui.width ? ii : ui
                    }))
                  }(Ri).width > Number(ei);
                return [mi, Ri]
              }, Qi = 0, zi = Si.length - 1, Yi = 0; Qi <= zi && Yi <= Si.length - 1;) {
              var di = Math.floor((Qi + zi) / 2),
                si = Ei(Xi(di - 1), 2),
                Oi = si[0],
                ti = si[1],
                Ti = Ei(Xi(di), 1)[0];
              if (Oi || Ti || (Qi = di + 1), Oi && Ti && (zi = di - 1), !Oi && Ti) {
                Zi = ti;
                break
              }
              Yi++
            }
            return Zi || Di
          }({
            breakAll: Wi,
            children: ei,
            maxLines: mi,
            style: Ri
          }, Ii.wordsWithComputedWidth, Ii.spaceWidth, ui, Ui) : Ki(ei)
        }
        return Ki(ei)
      },
      oi = "#808080",
      Fi = function(ii) {
        var ui = ii.x,
          Ui = void 0 === ui ? 0 : ui,
          Ri = ii.y,
          Wi = void 0 === Ri ? 0 : Ri,
          Gi = ii.lineHeight,
          vi = void 0 === Gi ? "1em" : Gi,
          Si = ii.capHeight,
          Pi = void 0 === Si ? "0.71em" : Si,
          Di = ii.scaleToFit,
          Zi = void 0 !== Di && Di,
          Xi = ii.textAnchor,
          Qi = void 0 === Xi ? "start" : Xi,
          zi = ii.verticalAnchor,
          Yi = void 0 === zi ? "end" : zi,
          di = ii.fill,
          si = void 0 === di ? oi : di,
          Oi = Hi(ii, ji),
          ti = (0, ei.useMemo)((function() {
            return ci({
              breakAll: Oi.breakAll,
              children: Oi.children,
              maxLines: Oi.maxLines,
              scaleToFit: Zi,
              style: Oi.style,
              width: Oi.width
            })
          }), [Oi.breakAll, Oi.children, Oi.maxLines, Zi, Oi.style, Oi.width]),
          Ti = Oi.dx,
          qi = Oi.dy,
          gi = Oi.angle,
          ri = Oi.className,
          Ei = Oi.breakAll,
          fi = Hi(Oi, ni);
        if (!(0, li.C)(Ui) || !(0, li.C)(Wi)) return null;
        var Ni, yi = Ui + ((0, li.E)(Ti) ? Ti : 0),
          Ki = Wi + ((0, li.E)(qi) ? qi : 0);
        switch (Yi) {
          case "start":
            Ni = ki("calc(".concat(Pi, ")"));
            break;
          case "middle":
            Ni = ki("calc(".concat((ti.length - 1) / 2, " * -").concat(vi, " + (").concat(Pi, " / 2))"));
            break;
          default:
            Ni = ki("calc(".concat(ti.length - 1, " * -").concat(vi, ")"))
        }
        var Fi = [];
        if (Zi) {
          var xi = ti[0].width,
            ai = Oi.width;
          Fi.push("scale(".concat(((0, li.E)(ai) ? ai / xi : 1) / xi, ")"))
        }
        return gi && Fi.push("rotate(".concat(gi, ", ").concat(yi, ", ").concat(Ki, ")")), Fi.length && (fi.transform = Fi.join(" ")), ei.createElement("text", Vi({}, (0, Ii.e)(fi, !0), {
          x: yi,
          y: Ki,
          className: (0, mi.c)("recharts-text", ri),
          textAnchor: Qi,
          fill: si.includes("url") ? oi : si
        }), ti.map((function(ii, ui) {
          var Ui = ii.words.join(Ei ? "" : " ");
          return ei.createElement("tspan", {
            x: yi,
            dy: 0 === ui ? Ni : vi,
            key: "".concat(Ui, "-").concat(ui)
          }, Ui)
        })))
      }
  },
  9304: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ci
    });
    var ei = Ui(80),
      Ri = Ui(8855),
      Wi = Ui.n(Ri),
      mi = Ui(8760),
      li = Ui.n(mi),
      Gi = Ui(8421),
      Ii = Ui(8501);

    function vi(ii) {
      return vi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, vi(ii)
    }

    function Si() {
      return Si = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, Si.apply(this, arguments)
    }

    function Pi(ii, ui) {
      return function(ii) {
        if (Array.isArray(ii)) return ii
      }(ii) || function(ii, ui) {
        var Ui = null == ii ? null : "undefined" != typeof Symbol && ii[Symbol.iterator] || ii["@@iterator"];
        if (null != Ui) {
          var ei, Ri, Wi, mi, li = [],
            Gi = !0,
            Ii = !1;
          try {
            if (Wi = (Ui = Ui.call(ii)).next, 0 === ui) {
              if (Object(Ui) !== Ui) return;
              Gi = !1
            } else
              for (; !(Gi = (ei = Wi.call(Ui)).done) && (li.push(ei.value), li.length !== ui); Gi = !0);
          } catch (ii) {
            Ii = !0, Ri = ii
          } finally {
            try {
              if (!Gi && null != Ui.return && (mi = Ui.return(), Object(mi) !== mi)) return
            } finally {
              if (Ii) throw Ri
            }
          }
          return li
        }
      }(ii, ui) || function(ii, ui) {
        if (!ii) return;
        if ("string" === typeof ii) return Di(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        "Object" === Ui && ii.constructor && (Ui = ii.constructor.name);
        if ("Map" === Ui || "Set" === Ui) return Array.from(ii);
        if ("Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui)) return Di(ii, ui)
      }(ii, ui) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Di(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }

    function Zi(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Xi(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Zi(Object(Ui), !0).forEach((function(ui) {
          Qi(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Zi(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function Qi(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != vi(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != vi(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == vi(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function zi(ii) {
      return Array.isArray(ii) && (0, Ii.C)(ii[0]) && (0, Ii.C)(ii[1]) ? ii.join(" ~ ") : ii
    }
    var Yi = function(ii) {
      var ui = ii.separator,
        Ui = void 0 === ui ? " : " : ui,
        Ri = ii.contentStyle,
        mi = void 0 === Ri ? {} : Ri,
        vi = ii.itemStyle,
        Di = void 0 === vi ? {} : vi,
        Zi = ii.labelStyle,
        Qi = void 0 === Zi ? {} : Zi,
        Yi = ii.payload,
        di = ii.formatter,
        si = ii.itemSorter,
        Oi = ii.wrapperClassName,
        ti = ii.labelClassName,
        Ti = ii.label,
        qi = ii.labelFormatter,
        gi = ii.accessibilityLayer,
        ri = void 0 !== gi && gi,
        ki = Xi({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, mi),
        ji = Xi({
          margin: 0
        }, Qi),
        ni = !li()(Ti),
        Vi = ni ? Ti : "",
        Hi = (0, Gi.c)("recharts-default-tooltip", Oi),
        Ei = (0, Gi.c)("recharts-tooltip-label", ti);
      ni && qi && void 0 !== Yi && null !== Yi && (Vi = qi(Ti, Yi));
      var fi = ri ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return ei.createElement("div", Si({
        className: Hi,
        style: ki
      }, fi), ei.createElement("p", {
        className: Ei,
        style: ji
      }, ei.isValidElement(Vi) ? Vi : "".concat(Vi)), function() {
        if (Yi && Yi.length) {
          var ii = (si ? Wi()(Yi, si) : Yi).map((function(ii, ui) {
            if ("none" === ii.type) return null;
            var Ri = Xi({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: ii.color || "#000"
              }, Di),
              Wi = ii.formatter || di || zi,
              mi = ii.value,
              li = ii.name,
              Gi = mi,
              vi = li;
            if (Wi && null != Gi && null != vi) {
              var Si = Wi(mi, li, ii, ui, Yi);
              if (Array.isArray(Si)) {
                var Zi = Pi(Si, 2);
                Gi = Zi[0], vi = Zi[1]
              } else Gi = Si
            }
            return ei.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(ui),
              style: Ri
            }, (0, Ii.C)(vi) ? ei.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, vi) : null, (0, Ii.C)(vi) ? ei.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, Ui) : null, ei.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, Gi), ei.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, ii.unit || ""))
          }));
          return ei.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, ii)
        }
        return null
      }())
    };

    function di(ii) {
      return di = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, di(ii)
    }

    function si(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != di(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != di(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == di(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }
    var Oi = "recharts-tooltip-wrapper",
      ti = {
        visibility: "hidden"
      };

    function Ti(ii) {
      var ui = ii.coordinate,
        Ui = ii.translateX,
        ei = ii.translateY;
      return (0, Gi.c)(Oi, si(si(si(si({}, "".concat(Oi, "-right"), (0, Ii.E)(Ui) && ui && (0, Ii.E)(ui.x) && Ui >= ui.x), "".concat(Oi, "-left"), (0, Ii.E)(Ui) && ui && (0, Ii.E)(ui.x) && Ui < ui.x), "".concat(Oi, "-bottom"), (0, Ii.E)(ei) && ui && (0, Ii.E)(ui.y) && ei >= ui.y), "".concat(Oi, "-top"), (0, Ii.E)(ei) && ui && (0, Ii.E)(ui.y) && ei < ui.y))
    }

    function qi(ii) {
      var ui = ii.allowEscapeViewBox,
        Ui = ii.coordinate,
        ei = ii.key,
        Ri = ii.offsetTopLeft,
        Wi = ii.position,
        mi = ii.reverseDirection,
        li = ii.tooltipDimension,
        Gi = ii.viewBox,
        vi = ii.viewBoxDimension;
      if (Wi && (0, Ii.E)(Wi[ei])) return Wi[ei];
      var Si = Ui[ei] - li - Ri,
        Pi = Ui[ei] + Ri;
      return ui[ei] ? mi[ei] ? Si : Pi : mi[ei] ? Si < Gi[ei] ? Math.max(Pi, Gi[ei]) : Math.max(Si, Gi[ei]) : Pi + li > Gi[ei] + vi ? Math.max(Si, Gi[ei]) : Math.max(Pi, Gi[ei])
    }

    function gi(ii) {
      return gi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, gi(ii)
    }

    function ri(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function ki(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? ri(Object(Ui), !0).forEach((function(ui) {
          fi(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : ri(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function ji(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, Ni(ei.key), ei)
      }
    }

    function ni(ii, ui, Ui) {
      return ui = Hi(ui),
        function(ii, ui) {
          if (ui && ("object" === gi(ui) || "function" === typeof ui)) return ui;
          if (void 0 !== ui) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ii) {
            if (void 0 === ii) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ii
          }(ii)
        }(ii, Vi() ? Reflect.construct(ui, Ui || [], Hi(ii).constructor) : ui.apply(ii, Ui))
    }

    function Vi() {
      try {
        var ii = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ii) {}
      return (Vi = function() {
        return !!ii
      })()
    }

    function Hi(ii) {
      return Hi = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ii) {
        return ii.__proto__ || Object.getPrototypeOf(ii)
      }, Hi(ii)
    }

    function Ei(ii, ui) {
      return Ei = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ii, ui) {
        return ii.__proto__ = ui, ii
      }, Ei(ii, ui)
    }

    function fi(ii, ui, Ui) {
      return (ui = Ni(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function Ni(ii) {
      var ui = function(ii, ui) {
        if ("object" != gi(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != gi(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == gi(ui) ? ui : ui + ""
    }
    var yi = function(ii) {
        function ui() {
          var ii;
          ! function(ii, ui) {
            if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
          }(this, ui);
          for (var Ui = arguments.length, ei = new Array(Ui), Ri = 0; Ri < Ui; Ri++) ei[Ri] = arguments[Ri];
          return fi(ii = ni(this, ui, [].concat(ei)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), fi(ii, "handleKeyDown", (function(ui) {
            var Ui, ei, Ri, Wi;
            "Escape" === ui.key && ii.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (Ui = null === (ei = ii.props.coordinate) || void 0 === ei ? void 0 : ei.x) && void 0 !== Ui ? Ui : 0,
                y: null !== (Ri = null === (Wi = ii.props.coordinate) || void 0 === Wi ? void 0 : Wi.y) && void 0 !== Ri ? Ri : 0
              }
            })
          })), ii
        }
        return function(ii, ui) {
          if ("function" !== typeof ui && null !== ui) throw new TypeError("Super expression must either be null or a function");
          ii.prototype = Object.create(ui && ui.prototype, {
            constructor: {
              value: ii,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ii, "prototype", {
            writable: !1
          }), ui && Ei(ii, ui)
        }(ui, ii), Ui = ui, (Ri = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var ii = this.wrapperNode.getBoundingClientRect();
              (Math.abs(ii.width - this.state.lastBoundingBox.width) > 1 || Math.abs(ii.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: ii.width,
                  height: ii.height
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
            var ii, ui;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (ii = this.props.coordinate) || void 0 === ii ? void 0 : ii.x) === this.state.dismissedAtCoordinate.x && (null === (ui = this.props.coordinate) || void 0 === ui ? void 0 : ui.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var ii = this,
              ui = this.props,
              Ui = ui.active,
              Ri = ui.allowEscapeViewBox,
              Wi = ui.animationDuration,
              mi = ui.animationEasing,
              li = ui.children,
              Gi = ui.coordinate,
              Ii = ui.hasPayload,
              vi = ui.isAnimationActive,
              Si = ui.offset,
              Pi = ui.position,
              Di = ui.reverseDirection,
              Zi = ui.useTranslate3d,
              Xi = ui.viewBox,
              Qi = ui.wrapperStyle,
              zi = function(ii) {
                var ui, Ui, ei = ii.allowEscapeViewBox,
                  Ri = ii.coordinate,
                  Wi = ii.offsetTopLeft,
                  mi = ii.position,
                  li = ii.reverseDirection,
                  Gi = ii.tooltipBox,
                  Ii = ii.useTranslate3d,
                  vi = ii.viewBox;
                return {
                  cssProperties: Gi.height > 0 && Gi.width > 0 && Ri ? function(ii) {
                    var ui = ii.translateX,
                      Ui = ii.translateY;
                    return {
                      transform: ii.useTranslate3d ? "translate3d(".concat(ui, "px, ").concat(Ui, "px, 0)") : "translate(".concat(ui, "px, ").concat(Ui, "px)")
                    }
                  }({
                    translateX: ui = qi({
                      allowEscapeViewBox: ei,
                      coordinate: Ri,
                      key: "x",
                      offsetTopLeft: Wi,
                      position: mi,
                      reverseDirection: li,
                      tooltipDimension: Gi.width,
                      viewBox: vi,
                      viewBoxDimension: vi.width
                    }),
                    translateY: Ui = qi({
                      allowEscapeViewBox: ei,
                      coordinate: Ri,
                      key: "y",
                      offsetTopLeft: Wi,
                      position: mi,
                      reverseDirection: li,
                      tooltipDimension: Gi.height,
                      viewBox: vi,
                      viewBoxDimension: vi.height
                    }),
                    useTranslate3d: Ii
                  }) : ti,
                  cssClasses: Ti({
                    translateX: ui,
                    translateY: Ui,
                    coordinate: Ri
                  })
                }
              }({
                allowEscapeViewBox: Ri,
                coordinate: Gi,
                offsetTopLeft: Si,
                position: Pi,
                reverseDirection: Di,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: Zi,
                viewBox: Xi
              }),
              Yi = zi.cssClasses,
              di = zi.cssProperties,
              si = ki(ki({
                transition: vi && Ui ? "transform ".concat(Wi, "ms ").concat(mi) : void 0
              }, di), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && Ui && Ii ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, Qi);
            return ei.createElement("div", {
              tabIndex: -1,
              className: Yi,
              style: si,
              ref: function(ui) {
                ii.wrapperNode = ui
              }
            }, li)
          }
        }]) && ji(Ui.prototype, Ri), Wi && ji(Ui, Wi), Object.defineProperty(Ui, "prototype", {
          writable: !1
        }), Ui;
        var Ui, Ri, Wi
      }(ei.PureComponent),
      Ki = Ui(9307),
      ci = Ui(9311);

    function oi(ii) {
      return oi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, oi(ii)
    }

    function Fi(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function xi(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Fi(Object(Ui), !0).forEach((function(ui) {
          wi(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Fi(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function ai(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, Bi(ei.key), ei)
      }
    }

    function Ai(ii, ui, Ui) {
      return ui = bi(ui),
        function(ii, ui) {
          if (ui && ("object" === oi(ui) || "function" === typeof ui)) return ui;
          if (void 0 !== ui) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ii) {
            if (void 0 === ii) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ii
          }(ii)
        }(ii, Mi() ? Reflect.construct(ui, Ui || [], bi(ii).constructor) : ui.apply(ii, Ui))
    }

    function Mi() {
      try {
        var ii = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ii) {}
      return (Mi = function() {
        return !!ii
      })()
    }

    function bi(ii) {
      return bi = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ii) {
        return ii.__proto__ || Object.getPrototypeOf(ii)
      }, bi(ii)
    }

    function Ji(ii, ui) {
      return Ji = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ii, ui) {
        return ii.__proto__ = ui, ii
      }, Ji(ii, ui)
    }

    function wi(ii, ui, Ui) {
      return (ui = Bi(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function Bi(ii) {
      var ui = function(ii, ui) {
        if ("object" != oi(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != oi(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == oi(ui) ? ui : ui + ""
    }

    function Li(ii) {
      return ii.dataKey
    }
    var Ci = function(ii) {
      function ui() {
        return function(ii, ui) {
          if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
        }(this, ui), Ai(this, ui, arguments)
      }
      return function(ii, ui) {
        if ("function" !== typeof ui && null !== ui) throw new TypeError("Super expression must either be null or a function");
        ii.prototype = Object.create(ui && ui.prototype, {
          constructor: {
            value: ii,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ii, "prototype", {
          writable: !1
        }), ui && Ji(ii, ui)
      }(ui, ii), Ui = ui, (Ri = [{
        key: "render",
        value: function() {
          var ii = this,
            ui = this.props,
            Ui = ui.active,
            Ri = ui.allowEscapeViewBox,
            Wi = ui.animationDuration,
            mi = ui.animationEasing,
            li = ui.content,
            Gi = ui.coordinate,
            Ii = ui.filterNull,
            vi = ui.isAnimationActive,
            Si = ui.offset,
            Pi = ui.payload,
            Di = ui.payloadUniqBy,
            Zi = ui.position,
            Xi = ui.reverseDirection,
            Qi = ui.useTranslate3d,
            zi = ui.viewBox,
            di = ui.wrapperStyle,
            si = null !== Pi && void 0 !== Pi ? Pi : [];
          Ii && si.length && (si = (0, ci.b)(Pi.filter((function(ui) {
            return null != ui.value && (!0 !== ui.hide || ii.props.includeHidden)
          })), Di, Li));
          var Oi = si.length > 0;
          return ei.createElement(yi, {
            allowEscapeViewBox: Ri,
            animationDuration: Wi,
            animationEasing: mi,
            isAnimationActive: vi,
            active: Ui,
            coordinate: Gi,
            hasPayload: Oi,
            offset: Si,
            position: Zi,
            reverseDirection: Xi,
            useTranslate3d: Qi,
            viewBox: zi,
            wrapperStyle: di
          }, function(ii, ui) {
            return ei.isValidElement(ii) ? ei.cloneElement(ii, ui) : "function" === typeof ii ? ei.createElement(ii, ui) : ei.createElement(Yi, ui)
          }(li, xi(xi({}, this.props), {}, {
            payload: si
          })))
        }
      }]) && ai(Ui.prototype, Ri), Wi && ai(Ui, Wi), Object.defineProperty(Ui, "prototype", {
        writable: !1
      }), Ui;
      var Ui, Ri, Wi
    }(ei.PureComponent);
    wi(Ci, "displayName", "Tooltip"), wi(Ci, "defaultProps", {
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
      isAnimationActive: !Ki.e.isSsr,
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
  9300: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ii
    });
    var ei = Ui(80),
      Ri = Ui(8421),
      Wi = Ui(8774),
      mi = ["children", "className"];

    function li() {
      return li = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, li.apply(this, arguments)
    }

    function Gi(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if (Object.prototype.hasOwnProperty.call(ii, ei)) {
            if (ui.indexOf(ei) >= 0) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }
    var Ii = ei.forwardRef((function(ii, ui) {
      var Ui = ii.children,
        Ii = ii.className,
        vi = Gi(ii, mi),
        Si = (0, Ri.c)("recharts-layer", Ii);
      return ei.createElement("g", li({
        className: Si
      }, (0, Wi.e)(vi, !0), {
        ref: ui
      }), Ui)
    }))
  },
  9296: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ii
    });
    var ei = Ui(80),
      Ri = Ui(8421),
      Wi = Ui(8774),
      mi = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function li() {
      return li = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, li.apply(this, arguments)
    }

    function Gi(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if (Object.prototype.hasOwnProperty.call(ii, ei)) {
            if (ui.indexOf(ei) >= 0) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }

    function Ii(ii) {
      var ui = ii.children,
        Ui = ii.width,
        Ii = ii.height,
        vi = ii.viewBox,
        Si = ii.className,
        Pi = ii.style,
        Di = ii.title,
        Zi = ii.desc,
        Xi = Gi(ii, mi),
        Qi = vi || {
          width: Ui,
          height: Ii,
          x: 0,
          y: 0
        },
        zi = (0, Ri.c)("recharts-surface", Si);
      return ei.createElement("svg", li({}, (0, Wi.e)(Xi, !0, "svg"), {
        className: zi,
        width: Ui,
        height: Ii,
        style: Pi,
        viewBox: "".concat(Qi.x, " ").concat(Qi.y, " ").concat(Qi.width, " ").concat(Qi.height)
      }), ei.createElement("title", null, Di), ei.createElement("desc", null, Zi), ui)
    }
  },
  9674: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => di,
      f: () => ti,
      i: () => ji,
      l: () => ki,
      o: () => si,
      r: () => ri,
      u: () => gi,
      v: () => Oi,
      y: () => qi,
      C: () => Ti
    });
    var ei = Ui(80),
      Ri = Ui(9289),
      Wi = Ui(9677),
      mi = Ui.n(Wi),
      li = Ui(9589),
      Gi = Ui.n(li),
      Ii = Ui(8558),
      vi = Ui.n(Ii)()((function(ii) {
        return {
          x: ii.left,
          y: ii.top,
          width: ii.width,
          height: ii.height
        }
      }), (function(ii) {
        return ["l", ii.left, "t", ii.top, "w", ii.width, "h", ii.height].join("")
      })),
      Si = Ui(8501);
    var Pi = (0, ei.createContext)(void 0),
      Di = (0, ei.createContext)(void 0),
      Zi = (0, ei.createContext)(void 0),
      Xi = (0, ei.createContext)({}),
      Qi = (0, ei.createContext)(void 0),
      zi = (0, ei.createContext)(0),
      Yi = (0, ei.createContext)(0),
      di = function(ii) {
        var ui = ii.state,
          Ui = ui.xAxisMap,
          Ri = ui.yAxisMap,
          Wi = ui.offset,
          mi = ii.clipPathId,
          li = ii.children,
          Gi = ii.width,
          Ii = ii.height,
          Si = vi(Wi);
        return ei.createElement(Pi.Provider, {
          value: Ui
        }, ei.createElement(Di.Provider, {
          value: Ri
        }, ei.createElement(Xi.Provider, {
          value: Wi
        }, ei.createElement(Zi.Provider, {
          value: Si
        }, ei.createElement(Qi.Provider, {
          value: mi
        }, ei.createElement(zi.Provider, {
          value: Ii
        }, ei.createElement(Yi.Provider, {
          value: Gi
        }, li)))))))
      },
      si = function() {
        return (0, ei.useContext)(Qi)
      };
    var Oi = function(ii) {
        var ui = (0, ei.useContext)(Pi);
        null == ui && (0, Ri.d)(!1);
        var Ui = ui[ii];
        return null == Ui && (0, Ri.d)(!1), Ui
      },
      ti = function() {
        var ii = (0, ei.useContext)(Pi);
        return (0, Si.k)(ii)
      },
      Ti = function() {
        var ii = (0, ei.useContext)(Di);
        return mi()(ii, (function(ii) {
          return Gi()(ii.domain, Number.isFinite)
        })) || (0, Si.k)(ii)
      },
      qi = function(ii) {
        var ui = (0, ei.useContext)(Di);
        null == ui && (0, Ri.d)(!1);
        var Ui = ui[ii];
        return null == Ui && (0, Ri.d)(!1), Ui
      },
      gi = function() {
        return (0, ei.useContext)(Zi)
      },
      ri = function() {
        return (0, ei.useContext)(Xi)
      },
      ki = function() {
        return (0, ei.useContext)(Yi)
      },
      ji = function() {
        return (0, ei.useContext)(zi)
      }
  },
  9695: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Li
    });
    var ei = Ui(80);

    function Ri() {}

    function Wi(ii, ui, Ui) {
      ii._context.bezierCurveTo((2 * ii._x0 + ii._x1) / 3, (2 * ii._y0 + ii._y1) / 3, (ii._x0 + 2 * ii._x1) / 3, (ii._y0 + 2 * ii._y1) / 3, (ii._x0 + 4 * ii._x1 + ui) / 6, (ii._y0 + 4 * ii._y1 + Ui) / 6)
    }

    function mi(ii) {
      this._context = ii
    }

    function li(ii) {
      this._context = ii
    }

    function Gi(ii) {
      this._context = ii
    }
    mi.prototype = {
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
            Wi(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(ii, ui) {
        switch (ii = +ii, ui = +ui, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ii, ui) : this._context.moveTo(ii, ui);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            Wi(this, ii, ui)
        }
        this._x0 = this._x1, this._x1 = ii, this._y0 = this._y1, this._y1 = ui
      }
    }, li.prototype = {
      areaStart: Ri,
      areaEnd: Ri,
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
      point: function(ii, ui) {
        switch (ii = +ii, ui = +ui, this._point) {
          case 0:
            this._point = 1, this._x2 = ii, this._y2 = ui;
            break;
          case 1:
            this._point = 2, this._x3 = ii, this._y3 = ui;
            break;
          case 2:
            this._point = 3, this._x4 = ii, this._y4 = ui, this._context.moveTo((this._x0 + 4 * this._x1 + ii) / 6, (this._y0 + 4 * this._y1 + ui) / 6);
            break;
          default:
            Wi(this, ii, ui)
        }
        this._x0 = this._x1, this._x1 = ii, this._y0 = this._y1, this._y1 = ui
      }
    }, Gi.prototype = {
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
      point: function(ii, ui) {
        switch (ii = +ii, ui = +ui, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var Ui = (this._x0 + 4 * this._x1 + ii) / 6,
              ei = (this._y0 + 4 * this._y1 + ui) / 6;
            this._line ? this._context.lineTo(Ui, ei) : this._context.moveTo(Ui, ei);
            break;
          case 3:
            this._point = 4;
          default:
            Wi(this, ii, ui)
        }
        this._x0 = this._x1, this._x1 = ii, this._y0 = this._y1, this._y1 = ui
      }
    };
    class Ii {
      constructor(ii, ui) {
        this._context = ii, this._x = ui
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
      point(ii, ui) {
        switch (ii = +ii, ui = +ui, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ii, ui) : this._context.moveTo(ii, ui);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + ii) / 2, this._y0, this._x0, ui, ii, ui) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + ui) / 2, ii, this._y0, ii, ui)
        }
        this._x0 = ii, this._y0 = ui
      }
    }

    function vi(ii) {
      this._context = ii
    }

    function Si(ii) {
      this._context = ii
    }

    function Pi(ii) {
      return new Si(ii)
    }

    function Di(ii) {
      return ii < 0 ? -1 : 1
    }

    function Zi(ii, ui, Ui) {
      var ei = ii._x1 - ii._x0,
        Ri = ui - ii._x1,
        Wi = (ii._y1 - ii._y0) / (ei || Ri < 0 && -0),
        mi = (Ui - ii._y1) / (Ri || ei < 0 && -0),
        li = (Wi * Ri + mi * ei) / (ei + Ri);
      return (Di(Wi) + Di(mi)) * Math.min(Math.abs(Wi), Math.abs(mi), .5 * Math.abs(li)) || 0
    }

    function Xi(ii, ui) {
      var Ui = ii._x1 - ii._x0;
      return Ui ? (3 * (ii._y1 - ii._y0) / Ui - ui) / 2 : ui
    }

    function Qi(ii, ui, Ui) {
      var ei = ii._x0,
        Ri = ii._y0,
        Wi = ii._x1,
        mi = ii._y1,
        li = (Wi - ei) / 3;
      ii._context.bezierCurveTo(ei + li, Ri + li * ui, Wi - li, mi - li * Ui, Wi, mi)
    }

    function zi(ii) {
      this._context = ii
    }

    function Yi(ii) {
      this._context = new di(ii)
    }

    function di(ii) {
      this._context = ii
    }

    function si(ii) {
      this._context = ii
    }

    function Oi(ii) {
      var ui, Ui, ei = ii.length - 1,
        Ri = new Array(ei),
        Wi = new Array(ei),
        mi = new Array(ei);
      for (Ri[0] = 0, Wi[0] = 2, mi[0] = ii[0] + 2 * ii[1], ui = 1; ui < ei - 1; ++ui) Ri[ui] = 1, Wi[ui] = 4, mi[ui] = 4 * ii[ui] + 2 * ii[ui + 1];
      for (Ri[ei - 1] = 2, Wi[ei - 1] = 7, mi[ei - 1] = 8 * ii[ei - 1] + ii[ei], ui = 1; ui < ei; ++ui) Ui = Ri[ui] / Wi[ui - 1], Wi[ui] -= Ui, mi[ui] -= Ui * mi[ui - 1];
      for (Ri[ei - 1] = mi[ei - 1] / Wi[ei - 1], ui = ei - 2; ui >= 0; --ui) Ri[ui] = (mi[ui] - Ri[ui + 1]) / Wi[ui];
      for (Wi[ei - 1] = (ii[ei] + Ri[ei - 1]) / 2, ui = 0; ui < ei - 1; ++ui) Wi[ui] = 2 * ii[ui + 1] - Ri[ui + 1];
      return [Ri, Wi]
    }

    function ti(ii, ui) {
      this._context = ii, this._t = ui
    }
    vi.prototype = {
      areaStart: Ri,
      areaEnd: Ri,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(ii, ui) {
        ii = +ii, ui = +ui, this._point ? this._context.lineTo(ii, ui) : (this._point = 1, this._context.moveTo(ii, ui))
      }
    }, Si.prototype = {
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
      point: function(ii, ui) {
        switch (ii = +ii, ui = +ui, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ii, ui) : this._context.moveTo(ii, ui);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(ii, ui)
        }
      }
    }, zi.prototype = {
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
            Qi(this, this._t0, Xi(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(ii, ui) {
        var Ui = NaN;
        if (ui = +ui, (ii = +ii) !== this._x1 || ui !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(ii, ui) : this._context.moveTo(ii, ui);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, Qi(this, Xi(this, Ui = Zi(this, ii, ui)), Ui);
              break;
            default:
              Qi(this, this._t0, Ui = Zi(this, ii, ui))
          }
          this._x0 = this._x1, this._x1 = ii, this._y0 = this._y1, this._y1 = ui, this._t0 = Ui
        }
      }
    }, (Yi.prototype = Object.create(zi.prototype)).point = function(ii, ui) {
      zi.prototype.point.call(this, ui, ii)
    }, di.prototype = {
      moveTo: function(ii, ui) {
        this._context.moveTo(ui, ii)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(ii, ui) {
        this._context.lineTo(ui, ii)
      },
      bezierCurveTo: function(ii, ui, Ui, ei, Ri, Wi) {
        this._context.bezierCurveTo(ui, ii, ei, Ui, Wi, Ri)
      }
    }, si.prototype = {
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
        var ii = this._x,
          ui = this._y,
          Ui = ii.length;
        if (Ui)
          if (this._line ? this._context.lineTo(ii[0], ui[0]) : this._context.moveTo(ii[0], ui[0]), 2 === Ui) this._context.lineTo(ii[1], ui[1]);
          else
            for (var ei = Oi(ii), Ri = Oi(ui), Wi = 0, mi = 1; mi < Ui; ++Wi, ++mi) this._context.bezierCurveTo(ei[0][Wi], Ri[0][Wi], ei[1][Wi], Ri[1][Wi], ii[mi], ui[mi]);
        (this._line || 0 !== this._line && 1 === Ui) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(ii, ui) {
        this._x.push(+ii), this._y.push(+ui)
      }
    }, ti.prototype = {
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
      point: function(ii, ui) {
        switch (ii = +ii, ui = +ui, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ii, ui) : this._context.moveTo(ii, ui);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, ui), this._context.lineTo(ii, ui);
            else {
              var Ui = this._x * (1 - this._t) + ii * this._t;
              this._context.lineTo(Ui, this._y), this._context.lineTo(Ui, ui)
            }
        }
        this._x = ii, this._y = ui
      }
    };
    var Ti = Ui(9556),
      qi = Ui(9424),
      gi = Ui(9430);

    function ri(ii) {
      return ii[0]
    }

    function ki(ii) {
      return ii[1]
    }

    function ji(ii, ui) {
      var Ui = (0, qi.b)(!0),
        ei = null,
        Ri = Pi,
        Wi = null,
        mi = (0, gi.c)(li);

      function li(li) {
        var Gi, Ii, vi, Si = (li = (0, Ti.b)(li)).length,
          Pi = !1;
        for (null == ei && (Wi = Ri(vi = mi())), Gi = 0; Gi <= Si; ++Gi) !(Gi < Si && Ui(Ii = li[Gi], Gi, li)) === Pi && ((Pi = !Pi) ? Wi.lineStart() : Wi.lineEnd()), Pi && Wi.point(+ii(Ii, Gi, li), +ui(Ii, Gi, li));
        if (vi) return Wi = null, vi + "" || null
      }
      return ii = "function" === typeof ii ? ii : void 0 === ii ? ri : (0, qi.b)(ii), ui = "function" === typeof ui ? ui : void 0 === ui ? ki : (0, qi.b)(ui), li.x = function(ui) {
        return arguments.length ? (ii = "function" === typeof ui ? ui : (0, qi.b)(+ui), li) : ii
      }, li.y = function(ii) {
        return arguments.length ? (ui = "function" === typeof ii ? ii : (0, qi.b)(+ii), li) : ui
      }, li.defined = function(ii) {
        return arguments.length ? (Ui = "function" === typeof ii ? ii : (0, qi.b)(!!ii), li) : Ui
      }, li.curve = function(ii) {
        return arguments.length ? (Ri = ii, null != ei && (Wi = Ri(ei)), li) : Ri
      }, li.context = function(ii) {
        return arguments.length ? (null == ii ? ei = Wi = null : Wi = Ri(ei = ii), li) : ei
      }, li
    }

    function ni(ii, ui, Ui) {
      var ei = null,
        Ri = (0, qi.b)(!0),
        Wi = null,
        mi = Pi,
        li = null,
        Gi = (0, gi.c)(Ii);

      function Ii(Ii) {
        var vi, Si, Pi, Di, Zi, Xi = (Ii = (0, Ti.b)(Ii)).length,
          Qi = !1,
          zi = new Array(Xi),
          Yi = new Array(Xi);
        for (null == Wi && (li = mi(Zi = Gi())), vi = 0; vi <= Xi; ++vi) {
          if (!(vi < Xi && Ri(Di = Ii[vi], vi, Ii)) === Qi)
            if (Qi = !Qi) Si = vi, li.areaStart(), li.lineStart();
            else {
              for (li.lineEnd(), li.lineStart(), Pi = vi - 1; Pi >= Si; --Pi) li.point(zi[Pi], Yi[Pi]);
              li.lineEnd(), li.areaEnd()
            } Qi && (zi[vi] = +ii(Di, vi, Ii), Yi[vi] = +ui(Di, vi, Ii), li.point(ei ? +ei(Di, vi, Ii) : zi[vi], Ui ? +Ui(Di, vi, Ii) : Yi[vi]))
        }
        if (Zi) return li = null, Zi + "" || null
      }

      function vi() {
        return ji().defined(Ri).curve(mi).context(Wi)
      }
      return ii = "function" === typeof ii ? ii : void 0 === ii ? ri : (0, qi.b)(+ii), ui = "function" === typeof ui ? ui : void 0 === ui ? (0, qi.b)(0) : (0, qi.b)(+ui), Ui = "function" === typeof Ui ? Ui : void 0 === Ui ? ki : (0, qi.b)(+Ui), Ii.x = function(ui) {
        return arguments.length ? (ii = "function" === typeof ui ? ui : (0, qi.b)(+ui), ei = null, Ii) : ii
      }, Ii.x0 = function(ui) {
        return arguments.length ? (ii = "function" === typeof ui ? ui : (0, qi.b)(+ui), Ii) : ii
      }, Ii.x1 = function(ii) {
        return arguments.length ? (ei = null == ii ? null : "function" === typeof ii ? ii : (0, qi.b)(+ii), Ii) : ei
      }, Ii.y = function(ii) {
        return arguments.length ? (ui = "function" === typeof ii ? ii : (0, qi.b)(+ii), Ui = null, Ii) : ui
      }, Ii.y0 = function(ii) {
        return arguments.length ? (ui = "function" === typeof ii ? ii : (0, qi.b)(+ii), Ii) : ui
      }, Ii.y1 = function(ii) {
        return arguments.length ? (Ui = null == ii ? null : "function" === typeof ii ? ii : (0, qi.b)(+ii), Ii) : Ui
      }, Ii.lineX0 = Ii.lineY0 = function() {
        return vi().x(ii).y(ui)
      }, Ii.lineY1 = function() {
        return vi().x(ii).y(Ui)
      }, Ii.lineX1 = function() {
        return vi().x(ei).y(ui)
      }, Ii.defined = function(ii) {
        return arguments.length ? (Ri = "function" === typeof ii ? ii : (0, qi.b)(!!ii), Ii) : Ri
      }, Ii.curve = function(ii) {
        return arguments.length ? (mi = ii, null != Wi && (li = mi(Wi)), Ii) : mi
      }, Ii.context = function(ii) {
        return arguments.length ? (null == ii ? Wi = li = null : li = mi(Wi = ii), Ii) : Wi
      }, Ii
    }
    var Vi = Ui(9376),
      Hi = Ui.n(Vi),
      Ei = Ui(8590),
      fi = Ui.n(Ei),
      Ni = Ui(8421),
      yi = Ui(8793),
      Ki = Ui(8774),
      ci = Ui(8501);

    function oi(ii) {
      return oi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, oi(ii)
    }

    function Fi() {
      return Fi = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, Fi.apply(this, arguments)
    }

    function xi(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function ai(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? xi(Object(Ui), !0).forEach((function(ui) {
          Ai(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : xi(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function Ai(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != oi(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != oi(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == oi(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }
    var Mi = {
        curveBasisClosed: function(ii) {
          return new li(ii)
        },
        curveBasisOpen: function(ii) {
          return new Gi(ii)
        },
        curveBasis: function(ii) {
          return new mi(ii)
        },
        curveBumpX: function(ii) {
          return new Ii(ii, !0)
        },
        curveBumpY: function(ii) {
          return new Ii(ii, !1)
        },
        curveLinearClosed: function(ii) {
          return new vi(ii)
        },
        curveLinear: Pi,
        curveMonotoneX: function(ii) {
          return new zi(ii)
        },
        curveMonotoneY: function(ii) {
          return new Yi(ii)
        },
        curveNatural: function(ii) {
          return new si(ii)
        },
        curveStep: function(ii) {
          return new ti(ii, .5)
        },
        curveStepAfter: function(ii) {
          return new ti(ii, 1)
        },
        curveStepBefore: function(ii) {
          return new ti(ii, 0)
        }
      },
      bi = function(ii) {
        return ii.x === +ii.x && ii.y === +ii.y
      },
      Ji = function(ii) {
        return ii.x
      },
      wi = function(ii) {
        return ii.y
      },
      Bi = function(ii) {
        var ui, Ui = ii.type,
          ei = void 0 === Ui ? "linear" : Ui,
          Ri = ii.points,
          Wi = void 0 === Ri ? [] : Ri,
          mi = ii.baseLine,
          li = ii.layout,
          Gi = ii.connectNulls,
          Ii = void 0 !== Gi && Gi,
          vi = function(ii, ui) {
            if (fi()(ii)) return ii;
            var Ui = "curve".concat(Hi()(ii));
            return "curveMonotone" !== Ui && "curveBump" !== Ui || !ui ? Mi[Ui] || Pi : Mi["".concat(Ui).concat("vertical" === ui ? "Y" : "X")]
          }(ei, li),
          Si = Ii ? Wi.filter((function(ii) {
            return bi(ii)
          })) : Wi;
        if (Array.isArray(mi)) {
          var Di = Ii ? mi.filter((function(ii) {
              return bi(ii)
            })) : mi,
            Zi = Si.map((function(ii, ui) {
              return ai(ai({}, ii), {}, {
                base: Di[ui]
              })
            }));
          return (ui = "vertical" === li ? ni().y(wi).x1(Ji).x0((function(ii) {
            return ii.base.x
          })) : ni().x(Ji).y1(wi).y0((function(ii) {
            return ii.base.y
          }))).defined(bi).curve(vi), ui(Zi)
        }
        return (ui = "vertical" === li && (0, ci.E)(mi) ? ni().y(wi).x1(Ji).x0(mi) : (0, ci.E)(mi) ? ni().x(Ji).y1(wi).y0(mi) : ji().x(Ji).y(wi)).defined(bi).curve(vi), ui(Si)
      },
      Li = function(ii) {
        var ui = ii.className,
          Ui = ii.points,
          Ri = ii.path,
          Wi = ii.pathRef;
        if ((!Ui || !Ui.length) && !Ri) return null;
        var mi = Ui && Ui.length ? Bi(ii) : Ri;
        return ei.createElement("path", Fi({}, (0, Ki.e)(ii, !1), (0, yi.o)(ii), {
          className: (0, Ni.c)("recharts-curve", ui),
          d: mi,
          ref: Wi
        }))
      }
  },
  9434: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi
    });
    var ei = Ui(80),
      Ri = Ui(8421),
      Wi = Ui(8793),
      mi = Ui(8774);

    function li() {
      return li = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, li.apply(this, arguments)
    }
    var Gi = function(ii) {
      var ui = ii.cx,
        Ui = ii.cy,
        Gi = ii.r,
        Ii = ii.className,
        vi = (0, Ri.c)("recharts-dot", Ii);
      return ui === +ui && Ui === +Ui && Gi === +Gi ? ei.createElement("circle", li({}, (0, mi.e)(ii, !1), (0, Wi.o)(ii), {
        className: vi,
        cx: ui,
        cy: Ui,
        r: Gi
      })) : null
    }
  },
  9443: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => zi,
      d: () => Xi
    });
    var ei = Ui(80),
      Ri = Ui(8421),
      Wi = Ui(9450),
      mi = Ui(8774);

    function li(ii) {
      return li = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, li(ii)
    }

    function Gi() {
      return Gi = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, Gi.apply(this, arguments)
    }

    function Ii(ii, ui) {
      return function(ii) {
        if (Array.isArray(ii)) return ii
      }(ii) || function(ii, ui) {
        var Ui = null == ii ? null : "undefined" != typeof Symbol && ii[Symbol.iterator] || ii["@@iterator"];
        if (null != Ui) {
          var ei, Ri, Wi, mi, li = [],
            Gi = !0,
            Ii = !1;
          try {
            if (Wi = (Ui = Ui.call(ii)).next, 0 === ui) {
              if (Object(Ui) !== Ui) return;
              Gi = !1
            } else
              for (; !(Gi = (ei = Wi.call(Ui)).done) && (li.push(ei.value), li.length !== ui); Gi = !0);
          } catch (ii) {
            Ii = !0, Ri = ii
          } finally {
            try {
              if (!Gi && null != Ui.return && (mi = Ui.return(), Object(mi) !== mi)) return
            } finally {
              if (Ii) throw Ri
            }
          }
          return li
        }
      }(ii, ui) || function(ii, ui) {
        if (!ii) return;
        if ("string" === typeof ii) return vi(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        "Object" === Ui && ii.constructor && (Ui = ii.constructor.name);
        if ("Map" === Ui || "Set" === Ui) return Array.from(ii);
        if ("Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui)) return vi(ii, ui)
      }(ii, ui) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function vi(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }

    function Si(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Pi(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Si(Object(Ui), !0).forEach((function(ui) {
          Di(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Si(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function Di(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != li(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != li(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == li(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }
    var Zi = function(ii, ui, Ui, ei, Ri) {
        var Wi, mi = Math.min(Math.abs(Ui) / 2, Math.abs(ei) / 2),
          li = ei >= 0 ? 1 : -1,
          Gi = Ui >= 0 ? 1 : -1,
          Ii = ei >= 0 && Ui >= 0 || ei < 0 && Ui < 0 ? 1 : 0;
        if (mi > 0 && Ri instanceof Array) {
          for (var vi = [0, 0, 0, 0], Si = 0; Si < 4; Si++) vi[Si] = Ri[Si] > mi ? mi : Ri[Si];
          Wi = "M".concat(ii, ",").concat(ui + li * vi[0]), vi[0] > 0 && (Wi += "A ".concat(vi[0], ",").concat(vi[0], ",0,0,").concat(Ii, ",").concat(ii + Gi * vi[0], ",").concat(ui)), Wi += "L ".concat(ii + Ui - Gi * vi[1], ",").concat(ui), vi[1] > 0 && (Wi += "A ".concat(vi[1], ",").concat(vi[1], ",0,0,").concat(Ii, ",\n        ").concat(ii + Ui, ",").concat(ui + li * vi[1])), Wi += "L ".concat(ii + Ui, ",").concat(ui + ei - li * vi[2]), vi[2] > 0 && (Wi += "A ".concat(vi[2], ",").concat(vi[2], ",0,0,").concat(Ii, ",\n        ").concat(ii + Ui - Gi * vi[2], ",").concat(ui + ei)), Wi += "L ".concat(ii + Gi * vi[3], ",").concat(ui + ei), vi[3] > 0 && (Wi += "A ".concat(vi[3], ",").concat(vi[3], ",0,0,").concat(Ii, ",\n        ").concat(ii, ",").concat(ui + ei - li * vi[3])), Wi += "Z"
        } else if (mi > 0 && Ri === +Ri && Ri > 0) {
          var Pi = Math.min(mi, Ri);
          Wi = "M ".concat(ii, ",").concat(ui + li * Pi, "\n            A ").concat(Pi, ",").concat(Pi, ",0,0,").concat(Ii, ",").concat(ii + Gi * Pi, ",").concat(ui, "\n            L ").concat(ii + Ui - Gi * Pi, ",").concat(ui, "\n            A ").concat(Pi, ",").concat(Pi, ",0,0,").concat(Ii, ",").concat(ii + Ui, ",").concat(ui + li * Pi, "\n            L ").concat(ii + Ui, ",").concat(ui + ei - li * Pi, "\n            A ").concat(Pi, ",").concat(Pi, ",0,0,").concat(Ii, ",").concat(ii + Ui - Gi * Pi, ",").concat(ui + ei, "\n            L ").concat(ii + Gi * Pi, ",").concat(ui + ei, "\n            A ").concat(Pi, ",").concat(Pi, ",0,0,").concat(Ii, ",").concat(ii, ",").concat(ui + ei - li * Pi, " Z")
        } else Wi = "M ".concat(ii, ",").concat(ui, " h ").concat(Ui, " v ").concat(ei, " h ").concat(-Ui, " Z");
        return Wi
      },
      Xi = function(ii, ui) {
        if (!ii || !ui) return !1;
        var Ui = ii.x,
          ei = ii.y,
          Ri = ui.x,
          Wi = ui.y,
          mi = ui.width,
          li = ui.height;
        if (Math.abs(mi) > 0 && Math.abs(li) > 0) {
          var Gi = Math.min(Ri, Ri + mi),
            Ii = Math.max(Ri, Ri + mi),
            vi = Math.min(Wi, Wi + li),
            Si = Math.max(Wi, Wi + li);
          return Ui >= Gi && Ui <= Ii && ei >= vi && ei <= Si
        }
        return !1
      },
      Qi = {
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
      zi = function(ii) {
        var ui = Pi(Pi({}, Qi), ii),
          Ui = (0, ei.useRef)(),
          li = Ii((0, ei.useState)(-1), 2),
          vi = li[0],
          Si = li[1];
        (0, ei.useEffect)((function() {
          if (Ui.current && Ui.current.getTotalLength) try {
            var ii = Ui.current.getTotalLength();
            ii && Si(ii)
          } catch (ui) {}
        }), []);
        var Di = ui.x,
          Xi = ui.y,
          zi = ui.width,
          Yi = ui.height,
          di = ui.radius,
          si = ui.className,
          Oi = ui.animationEasing,
          ti = ui.animationDuration,
          Ti = ui.animationBegin,
          qi = ui.isAnimationActive,
          gi = ui.isUpdateAnimationActive;
        if (Di !== +Di || Xi !== +Xi || zi !== +zi || Yi !== +Yi || 0 === zi || 0 === Yi) return null;
        var ri = (0, Ri.c)("recharts-rectangle", si);
        return gi ? ei.createElement(Wi.d, {
          canBegin: vi > 0,
          from: {
            width: zi,
            height: Yi,
            x: Di,
            y: Xi
          },
          to: {
            width: zi,
            height: Yi,
            x: Di,
            y: Xi
          },
          duration: ti,
          animationEasing: Oi,
          isActive: gi
        }, (function(ii) {
          var Ri = ii.width,
            li = ii.height,
            Ii = ii.x,
            Si = ii.y;
          return ei.createElement(Wi.d, {
            canBegin: vi > 0,
            from: "0px ".concat(-1 === vi ? 1 : vi, "px"),
            to: "".concat(vi, "px 0px"),
            attributeName: "strokeDasharray",
            NS: Ti,
            duration: ti,
            isActive: qi,
            easing: Oi
          }, ei.createElement("path", Gi({}, (0, mi.e)(ui, !0), {
            className: ri,
            d: Zi(Ii, Si, Ri, li, di),
            ref: Ui
          })))
        })) : ei.createElement("path", Gi({}, (0, mi.e)(ui, !0), {
          className: ri,
          d: Zi(Di, Xi, zi, Yi, di)
        }))
      }
  },
  9652: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Qi
    });
    var ei = Ui(80),
      Ri = Ui(8421),
      Wi = Ui(8774),
      mi = Ui(9562),
      li = Ui(8501);

    function Gi(ii) {
      return Gi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Gi(ii)
    }

    function Ii() {
      return Ii = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, Ii.apply(this, arguments)
    }

    function vi(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Si(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? vi(Object(Ui), !0).forEach((function(ui) {
          Pi(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : vi(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function Pi(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != Gi(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != Gi(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == Gi(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }
    var Di = function(ii) {
        var ui = ii.cx,
          Ui = ii.cy,
          ei = ii.radius,
          Ri = ii.angle,
          Wi = ii.sign,
          li = ii.isExternal,
          Gi = ii.cornerRadius,
          Ii = ii.cornerIsExternal,
          vi = Gi * (li ? 1 : -1) + ei,
          Si = Math.asin(Gi / vi) / mi.d,
          Pi = Ii ? Ri : Ri + Wi * Si,
          Di = Ii ? Ri - Wi * Si : Ri;
        return {
          center: (0, mi.h)(ui, Ui, vi, Pi),
          circleTangency: (0, mi.h)(ui, Ui, ei, Pi),
          lineTangency: (0, mi.h)(ui, Ui, vi * Math.cos(Si * mi.d), Di),
          qS: Si
        }
      },
      Zi = function(ii) {
        var ui = ii.cx,
          Ui = ii.cy,
          ei = ii.innerRadius,
          Ri = ii.outerRadius,
          Wi = ii.startAngle,
          Gi = function(ii, ui) {
            return (0, li.J)(ui - ii) * Math.min(Math.abs(ui - ii), 359.999)
          }(Wi, ii.endAngle),
          Ii = Wi + Gi,
          vi = (0, mi.h)(ui, Ui, Ri, Wi),
          Si = (0, mi.h)(ui, Ui, Ri, Ii),
          Pi = "M ".concat(vi.x, ",").concat(vi.y, "\n    A ").concat(Ri, ",").concat(Ri, ",0,\n    ").concat(+(Math.abs(Gi) > 180), ",").concat(+(Wi > Ii), ",\n    ").concat(Si.x, ",").concat(Si.y, "\n  ");
        if (ei > 0) {
          var Di = (0, mi.h)(ui, Ui, ei, Wi),
            Zi = (0, mi.h)(ui, Ui, ei, Ii);
          Pi += "L ".concat(Zi.x, ",").concat(Zi.y, "\n            A ").concat(ei, ",").concat(ei, ",0,\n            ").concat(+(Math.abs(Gi) > 180), ",").concat(+(Wi <= Ii), ",\n            ").concat(Di.x, ",").concat(Di.y, " Z")
        } else Pi += "L ".concat(ui, ",").concat(Ui, " Z");
        return Pi
      },
      Xi = {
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
      Qi = function(ii) {
        var ui = Si(Si({}, Xi), ii),
          Ui = ui.cx,
          mi = ui.cy,
          Gi = ui.innerRadius,
          vi = ui.outerRadius,
          Pi = ui.cornerRadius,
          Qi = ui.forceCornerRadius,
          zi = ui.cornerIsExternal,
          Yi = ui.startAngle,
          di = ui.endAngle,
          si = ui.className;
        if (vi < Gi || Yi === di) return null;
        var Oi, ti = (0, Ri.c)("recharts-sector", si),
          Ti = vi - Gi,
          qi = (0, li.p)(Pi, Ti, 0, !0);
        return Oi = qi > 0 && Math.abs(Yi - di) < 360 ? function(ii) {
          var ui = ii.cx,
            Ui = ii.cy,
            ei = ii.innerRadius,
            Ri = ii.outerRadius,
            Wi = ii.cornerRadius,
            mi = ii.forceCornerRadius,
            Gi = ii.cornerIsExternal,
            Ii = ii.startAngle,
            vi = ii.endAngle,
            Si = (0, li.J)(vi - Ii),
            Pi = Di({
              cx: ui,
              cy: Ui,
              radius: Ri,
              angle: Ii,
              sign: Si,
              cornerRadius: Wi,
              cornerIsExternal: Gi
            }),
            Xi = Pi.circleTangency,
            Qi = Pi.lineTangency,
            zi = Pi.qS,
            Yi = Di({
              cx: ui,
              cy: Ui,
              radius: Ri,
              angle: vi,
              sign: -Si,
              cornerRadius: Wi,
              cornerIsExternal: Gi
            }),
            di = Yi.circleTangency,
            si = Yi.lineTangency,
            Oi = Yi.qS,
            ti = Gi ? Math.abs(Ii - vi) : Math.abs(Ii - vi) - zi - Oi;
          if (ti < 0) return mi ? "M ".concat(Qi.x, ",").concat(Qi.y, "\n        a").concat(Wi, ",").concat(Wi, ",0,0,1,").concat(2 * Wi, ",0\n        a").concat(Wi, ",").concat(Wi, ",0,0,1,").concat(2 * -Wi, ",0\n      ") : Zi({
            cx: ui,
            cy: Ui,
            innerRadius: ei,
            outerRadius: Ri,
            startAngle: Ii,
            endAngle: vi
          });
          var Ti = "M ".concat(Qi.x, ",").concat(Qi.y, "\n    A").concat(Wi, ",").concat(Wi, ",0,0,").concat(+(Si < 0), ",").concat(Xi.x, ",").concat(Xi.y, "\n    A").concat(Ri, ",").concat(Ri, ",0,").concat(+(ti > 180), ",").concat(+(Si < 0), ",").concat(di.x, ",").concat(di.y, "\n    A").concat(Wi, ",").concat(Wi, ",0,0,").concat(+(Si < 0), ",").concat(si.x, ",").concat(si.y, "\n  ");
          if (ei > 0) {
            var qi = Di({
                cx: ui,
                cy: Ui,
                radius: ei,
                angle: Ii,
                sign: Si,
                isExternal: !0,
                cornerRadius: Wi,
                cornerIsExternal: Gi
              }),
              gi = qi.circleTangency,
              ri = qi.lineTangency,
              ki = qi.qS,
              ji = Di({
                cx: ui,
                cy: Ui,
                radius: ei,
                angle: vi,
                sign: -Si,
                isExternal: !0,
                cornerRadius: Wi,
                cornerIsExternal: Gi
              }),
              ni = ji.circleTangency,
              Vi = ji.lineTangency,
              Hi = ji.qS,
              Ei = Gi ? Math.abs(Ii - vi) : Math.abs(Ii - vi) - ki - Hi;
            if (Ei < 0 && 0 === Wi) return "".concat(Ti, "L").concat(ui, ",").concat(Ui, "Z");
            Ti += "L".concat(Vi.x, ",").concat(Vi.y, "\n      A").concat(Wi, ",").concat(Wi, ",0,0,").concat(+(Si < 0), ",").concat(ni.x, ",").concat(ni.y, "\n      A").concat(ei, ",").concat(ei, ",0,").concat(+(Ei > 180), ",").concat(+(Si > 0), ",").concat(gi.x, ",").concat(gi.y, "\n      A").concat(Wi, ",").concat(Wi, ",0,0,").concat(+(Si < 0), ",").concat(ri.x, ",").concat(ri.y, "Z")
          } else Ti += "L".concat(ui, ",").concat(Ui, "Z");
          return Ti
        }({
          cx: Ui,
          cy: mi,
          innerRadius: Gi,
          outerRadius: vi,
          cornerRadius: Math.min(qi, Ti / 2),
          forceCornerRadius: Qi,
          cornerIsExternal: zi,
          startAngle: Yi,
          endAngle: di
        }) : Zi({
          cx: Ui,
          cy: mi,
          innerRadius: Gi,
          outerRadius: vi,
          startAngle: Yi,
          endAngle: di
        }), ei.createElement("path", Ii({}, (0, Wi.e)(ui, !0), {
          className: ti,
          d: Oi,
          role: "img"
        }))
      }
  },
  9371: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ai
    });
    var ei = Ui(80),
      Ri = Ui(9376),
      Wi = Ui.n(Ri);
    Math.abs, Math.atan2;
    const mi = Math.cos,
      li = (Math.max, Math.min, Math.sin),
      Gi = Math.sqrt,
      Ii = Math.PI,
      vi = 2 * Ii;
    const Si = {
        draw(ii, ui) {
          const Ui = Gi(ui / Ii);
          ii.moveTo(Ui, 0), ii.arc(0, 0, Ui, 0, vi)
        }
      },
      Pi = {
        draw(ii, ui) {
          const Ui = Gi(ui / 5) / 2;
          ii.moveTo(-3 * Ui, -Ui), ii.lineTo(-Ui, -Ui), ii.lineTo(-Ui, -3 * Ui), ii.lineTo(Ui, -3 * Ui), ii.lineTo(Ui, -Ui), ii.lineTo(3 * Ui, -Ui), ii.lineTo(3 * Ui, Ui), ii.lineTo(Ui, Ui), ii.lineTo(Ui, 3 * Ui), ii.lineTo(-Ui, 3 * Ui), ii.lineTo(-Ui, Ui), ii.lineTo(-3 * Ui, Ui), ii.closePath()
        }
      },
      Di = Gi(1 / 3),
      Zi = 2 * Di,
      Xi = {
        draw(ii, ui) {
          const Ui = Gi(ui / Zi),
            ei = Ui * Di;
          ii.moveTo(0, -Ui), ii.lineTo(ei, 0), ii.lineTo(0, Ui), ii.lineTo(-ei, 0), ii.closePath()
        }
      },
      Qi = {
        draw(ii, ui) {
          const Ui = Gi(ui),
            ei = -Ui / 2;
          ii.rect(ei, ei, Ui, Ui)
        }
      },
      zi = li(Ii / 10) / li(7 * Ii / 10),
      Yi = li(vi / 10) * zi,
      di = -mi(vi / 10) * zi,
      si = {
        draw(ii, ui) {
          const Ui = Gi(.8908130915292852 * ui),
            ei = Yi * Ui,
            Ri = di * Ui;
          ii.moveTo(0, -Ui), ii.lineTo(ei, Ri);
          for (let Wi = 1; Wi < 5; ++Wi) {
            const ui = vi * Wi / 5,
              Gi = mi(ui),
              Ii = li(ui);
            ii.lineTo(Ii * Ui, -Gi * Ui), ii.lineTo(Gi * ei - Ii * Ri, Ii * ei + Gi * Ri)
          }
          ii.closePath()
        }
      },
      Oi = Gi(3),
      ti = {
        draw(ii, ui) {
          const Ui = -Gi(ui / (3 * Oi));
          ii.moveTo(0, 2 * Ui), ii.lineTo(-Oi * Ui, -Ui), ii.lineTo(Oi * Ui, -Ui), ii.closePath()
        }
      },
      Ti = -.5,
      qi = Gi(3) / 2,
      gi = 1 / Gi(12),
      ri = 3 * (gi / 2 + 1),
      ki = {
        draw(ii, ui) {
          const Ui = Gi(ui / ri),
            ei = Ui / 2,
            Ri = Ui * gi,
            Wi = ei,
            mi = Ui * gi + Ui,
            li = -Wi,
            Ii = mi;
          ii.moveTo(ei, Ri), ii.lineTo(Wi, mi), ii.lineTo(li, Ii), ii.lineTo(Ti * ei - qi * Ri, qi * ei + Ti * Ri), ii.lineTo(Ti * Wi - qi * mi, qi * Wi + Ti * mi), ii.lineTo(Ti * li - qi * Ii, qi * li + Ti * Ii), ii.lineTo(Ti * ei + qi * Ri, Ti * Ri - qi * ei), ii.lineTo(Ti * Wi + qi * mi, Ti * mi - qi * Wi), ii.lineTo(Ti * li + qi * Ii, Ti * Ii - qi * li), ii.closePath()
        }
      };
    var ji = Ui(9424),
      ni = Ui(9430);
    Gi(3), Gi(3);
    var Vi = Ui(8421),
      Hi = Ui(8774);

    function Ei(ii) {
      return Ei = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Ei(ii)
    }
    var fi = ["type", "size", "sizeType"];

    function Ni() {
      return Ni = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, Ni.apply(this, arguments)
    }

    function yi(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Ki(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? yi(Object(Ui), !0).forEach((function(ui) {
          ci(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : yi(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function ci(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != Ei(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != Ei(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == Ei(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function oi(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if (Object.prototype.hasOwnProperty.call(ii, ei)) {
            if (ui.indexOf(ei) >= 0) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }
    var Fi = {
        symbolCircle: Si,
        symbolCross: Pi,
        symbolDiamond: Xi,
        symbolSquare: Qi,
        symbolStar: si,
        symbolTriangle: ti,
        symbolWye: ki
      },
      xi = Math.PI / 180,
      ai = function(ii) {
        var ui = ii.type,
          Ui = void 0 === ui ? "circle" : ui,
          Ri = ii.size,
          mi = void 0 === Ri ? 64 : Ri,
          li = ii.sizeType,
          Gi = void 0 === li ? "area" : li,
          Ii = Ki(Ki({}, oi(ii, fi)), {}, {
            type: Ui,
            size: mi,
            sizeType: Gi
          }),
          vi = Ii.className,
          Pi = Ii.cx,
          Di = Ii.cy,
          Zi = (0, Hi.e)(Ii, !0);
        return Pi === +Pi && Di === +Di && mi === +mi ? ei.createElement("path", Ni({}, Zi, {
          className: (0, Vi.c)("recharts-symbols", vi),
          transform: "translate(".concat(Pi, ", ").concat(Di, ")"),
          d: function() {
            var ii = function(ii) {
                var ui = "symbol".concat(Wi()(ii));
                return Fi[ui] || Si
              }(Ui),
              ui = function(ii, ui) {
                let Ui = null,
                  ei = (0, ni.c)(Ri);

                function Ri() {
                  let Ri;
                  if (Ui || (Ui = Ri = ei()), ii.apply(this, arguments).draw(Ui, +ui.apply(this, arguments)), Ri) return Ui = null, Ri + "" || null
                }
                return ii = "function" === typeof ii ? ii : (0, ji.b)(ii || Si), ui = "function" === typeof ui ? ui : (0, ji.b)(void 0 === ui ? 64 : +ui), Ri.type = function(ui) {
                  return arguments.length ? (ii = "function" === typeof ui ? ui : (0, ji.b)(ui), Ri) : ii
                }, Ri.size = function(ii) {
                  return arguments.length ? (ui = "function" === typeof ii ? ii : (0, ji.b)(+ii), Ri) : ui
                }, Ri.context = function(ii) {
                  return arguments.length ? (Ui = null == ii ? null : ii, Ri) : Ui
                }, Ri
              }().type(ii).size(function(ii, ui, Ui) {
                if ("area" === ui) return ii;
                switch (Ui) {
                  case "cross":
                    return 5 * ii * ii / 9;
                  case "diamond":
                    return .5 * ii * ii / Math.sqrt(3);
                  case "square":
                    return ii * ii;
                  case "star":
                    var ei = 18 * xi;
                    return 1.25 * ii * ii * (Math.tan(ei) - Math.tan(2 * ei) * Math.pow(Math.tan(ei), 2));
                  case "triangle":
                    return Math.sqrt(3) * ii * ii / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * ii * ii / 8;
                  default:
                    return Math.PI * ii * ii / 4
                }
              }(mi, Gi, Ui));
            return ui()
          }()
        })) : null
      };
    ai.registerSymbol = function(ii, ui) {
      Fi["symbol".concat(Wi()(ii))] = ui
    }
  },
  9629: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ci,
      f: () => bi,
      j: () => oi,
      k: () => Fi,
      n: () => xi
    });
    var ei = Ui(80),
      Ri = Ui(8590),
      Wi = Ui.n(Ri),
      mi = Ui(9637),
      li = Ui.n(mi),
      Gi = Ui(9650),
      Ii = Ui.n(Gi),
      vi = Ui(9533),
      Si = Ui.n(vi),
      Pi = Ui(9443),
      Di = Ui(8421),
      Zi = Ui(9450),
      Xi = Ui(8774);

    function Qi(ii) {
      return Qi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Qi(ii)
    }

    function zi() {
      return zi = Object.assign ? Object.assign.bind() : function(ii) {
        for (var ui = 1; ui < arguments.length; ui++) {
          var Ui = arguments[ui];
          for (var ei in Ui) Object.prototype.hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
        }
        return ii
      }, zi.apply(this, arguments)
    }

    function Yi(ii, ui) {
      return function(ii) {
        if (Array.isArray(ii)) return ii
      }(ii) || function(ii, ui) {
        var Ui = null == ii ? null : "undefined" != typeof Symbol && ii[Symbol.iterator] || ii["@@iterator"];
        if (null != Ui) {
          var ei, Ri, Wi, mi, li = [],
            Gi = !0,
            Ii = !1;
          try {
            if (Wi = (Ui = Ui.call(ii)).next, 0 === ui) {
              if (Object(Ui) !== Ui) return;
              Gi = !1
            } else
              for (; !(Gi = (ei = Wi.call(Ui)).done) && (li.push(ei.value), li.length !== ui); Gi = !0);
          } catch (ii) {
            Ii = !0, Ri = ii
          } finally {
            try {
              if (!Gi && null != Ui.return && (mi = Ui.return(), Object(mi) !== mi)) return
            } finally {
              if (Ii) throw Ri
            }
          }
          return li
        }
      }(ii, ui) || function(ii, ui) {
        if (!ii) return;
        if ("string" === typeof ii) return di(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        "Object" === Ui && ii.constructor && (Ui = ii.constructor.name);
        if ("Map" === Ui || "Set" === Ui) return Array.from(ii);
        if ("Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui)) return di(ii, ui)
      }(ii, ui) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function di(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }

    function si(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Oi(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? si(Object(Ui), !0).forEach((function(ui) {
          ti(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : si(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function ti(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != Qi(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != Qi(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == Qi(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }
    var Ti = function(ii, ui, Ui, ei, Ri) {
        var Wi, mi = Ui - ei;
        return Wi = "M ".concat(ii, ",").concat(ui), Wi += "L ".concat(ii + Ui, ",").concat(ui), Wi += "L ".concat(ii + Ui - mi / 2, ",").concat(ui + Ri), Wi += "L ".concat(ii + Ui - mi / 2 - ei, ",").concat(ui + Ri), Wi += "L ".concat(ii, ",").concat(ui, " Z")
      },
      qi = {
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
      gi = function(ii) {
        var ui = Oi(Oi({}, qi), ii),
          Ui = (0, ei.useRef)(),
          Ri = Yi((0, ei.useState)(-1), 2),
          Wi = Ri[0],
          mi = Ri[1];
        (0, ei.useEffect)((function() {
          if (Ui.current && Ui.current.getTotalLength) try {
            var ii = Ui.current.getTotalLength();
            ii && mi(ii)
          } catch (ui) {}
        }), []);
        var li = ui.x,
          Gi = ui.y,
          Ii = ui.upperWidth,
          vi = ui.lowerWidth,
          Si = ui.height,
          Pi = ui.className,
          Qi = ui.animationEasing,
          di = ui.animationDuration,
          si = ui.animationBegin,
          ti = ui.isUpdateAnimationActive;
        if (li !== +li || Gi !== +Gi || Ii !== +Ii || vi !== +vi || Si !== +Si || 0 === Ii && 0 === vi || 0 === Si) return null;
        var gi = (0, Di.c)("recharts-trapezoid", Pi);
        return ti ? ei.createElement(Zi.d, {
          canBegin: Wi > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: Si,
            x: li,
            y: Gi
          },
          to: {
            upperWidth: Ii,
            lowerWidth: vi,
            height: Si,
            x: li,
            y: Gi
          },
          duration: di,
          animationEasing: Qi,
          isActive: ti
        }, (function(ii) {
          var Ri = ii.upperWidth,
            mi = ii.lowerWidth,
            li = ii.height,
            Gi = ii.x,
            Ii = ii.y;
          return ei.createElement(Zi.d, {
            canBegin: Wi > 0,
            from: "0px ".concat(-1 === Wi ? 1 : Wi, "px"),
            to: "".concat(Wi, "px 0px"),
            attributeName: "strokeDasharray",
            NS: si,
            duration: di,
            easing: Qi
          }, ei.createElement("path", zi({}, (0, Xi.e)(ui, !0), {
            className: gi,
            d: Ti(Gi, Ii, Ri, mi, li),
            ref: Ui
          })))
        })) : ei.createElement("g", null, ei.createElement("path", zi({}, (0, Xi.e)(ui, !0), {
          className: gi,
          d: Ti(li, Gi, Ii, vi, Si)
        })))
      },
      ri = Ui(9652),
      ki = Ui(9300),
      ji = Ui(9371),
      ni = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function Vi(ii) {
      return Vi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Vi(ii)
    }

    function Hi(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if (Object.prototype.hasOwnProperty.call(ii, ei)) {
            if (ui.indexOf(ei) >= 0) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }

    function Ei(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function fi(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Ei(Object(Ui), !0).forEach((function(ui) {
          Ni(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Ei(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function Ni(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != Vi(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != Vi(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == Vi(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function yi(ii, ui) {
      return fi(fi({}, ui), ii)
    }

    function Ki(ii) {
      var ui = ii.shapeType,
        Ui = ii.elementProps;
      switch (ui) {
        case "rectangle":
          return ei.createElement(Pi.c, Ui);
        case "trapezoid":
          return ei.createElement(gi, Ui);
        case "sector":
          return ei.createElement(ri.e, Ui);
        case "symbols":
          if (function(ii) {
              return "symbols" === ii
            }(ui)) return ei.createElement(ji.d, Ui);
          break;
        default:
          return null
      }
    }

    function ci(ii) {
      var ui, Ui = ii.option,
        Ri = ii.shapeType,
        mi = ii.propTransformer,
        Gi = void 0 === mi ? yi : mi,
        vi = ii.activeClassName,
        Si = void 0 === vi ? "recharts-active-shape" : vi,
        Pi = ii.isActive,
        Di = Hi(ii, ni);
      if ((0, ei.isValidElement)(Ui)) ui = (0, ei.cloneElement)(Ui, fi(fi({}, Di), function(ii) {
        return (0, ei.isValidElement)(ii) ? ii.props : ii
      }(Ui)));
      else if (Wi()(Ui)) ui = Ui(Di);
      else if (li()(Ui) && !Ii()(Ui)) {
        var Zi = Gi(Ui, Di);
        ui = ei.createElement(Ki, {
          shapeType: Ri,
          elementProps: Zi
        })
      } else {
        var Xi = Di;
        ui = ei.createElement(Ki, {
          shapeType: Ri,
          elementProps: Xi
        })
      }
      return Pi ? ei.createElement(ki.d, {
        className: Si
      }, ui) : ui
    }

    function oi(ii, ui) {
      return null != ui && "trapezoids" in ii.props
    }

    function Fi(ii, ui) {
      return null != ui && "sectors" in ii.props
    }

    function xi(ii, ui) {
      return null != ui && "points" in ii.props
    }

    function ai(ii, ui) {
      var Ui, ei, Ri = ii.x === (null === ui || void 0 === ui || null === (Ui = ui.labelViewBox) || void 0 === Ui ? void 0 : Ui.x) || ii.x === ui.x,
        Wi = ii.y === (null === ui || void 0 === ui || null === (ei = ui.labelViewBox) || void 0 === ei ? void 0 : ei.y) || ii.y === ui.y;
      return Ri && Wi
    }

    function Ai(ii, ui) {
      var Ui = ii.endAngle === ui.endAngle,
        ei = ii.startAngle === ui.startAngle;
      return Ui && ei
    }

    function Mi(ii, ui) {
      var Ui = ii.x === ui.x,
        ei = ii.y === ui.y,
        Ri = ii.z === ui.z;
      return Ui && ei && Ri
    }

    function bi(ii) {
      var ui = ii.activeTooltipItem,
        Ui = ii.graphicalItem,
        ei = ii.itemData,
        Ri = function(ii, ui) {
          var Ui;
          return oi(ii, ui) ? Ui = "trapezoids" : Fi(ii, ui) ? Ui = "sectors" : xi(ii, ui) && (Ui = "points"), Ui
        }(Ui, ui),
        Wi = function(ii, ui) {
          var Ui, ei;
          return oi(ii, ui) ? null === (Ui = ui.tooltipPayload) || void 0 === Ui || null === (Ui = Ui[0]) || void 0 === Ui || null === (Ui = Ui.payload) || void 0 === Ui ? void 0 : Ui.payload : Fi(ii, ui) ? null === (ei = ui.tooltipPayload) || void 0 === ei || null === (ei = ei[0]) || void 0 === ei || null === (ei = ei.payload) || void 0 === ei ? void 0 : ei.payload : xi(ii, ui) ? ui.payload : {}
        }(Ui, ui),
        mi = ei.filter((function(ii, ei) {
          var mi = Si()(Wi, ii),
            li = Ui.props[Ri].filter((function(ii) {
              var ei = function(ii, ui) {
                var Ui;
                return oi(ii, ui) ? Ui = ai : Fi(ii, ui) ? Ui = Ai : xi(ii, ui) && (Ui = Mi), Ui
              }(Ui, ui);
              return ei(ii, ui)
            })),
            Gi = Ui.props[Ri].indexOf(li[li.length - 1]);
          return mi && ei === Gi
        }));
      return ei.indexOf(mi[mi.length - 1])
    }
  },
  9573: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Oi,
      f: () => zi,
      h: () => ti,
      i: () => di,
      k: () => Yi
    });
    var ei = Ui(9578),
      Ri = Ui.n(ei),
      Wi = Ui(9589),
      mi = Ui.n(Wi),
      li = Ui(9471),
      Gi = Ui(8774),
      Ii = Ui(8501),
      vi = Ui(9604);

    function Si(ii) {
      return Si = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Si(ii)
    }

    function Pi(ii, ui) {
      for (var Ui = 0; Ui < ui.length; Ui++) {
        var ei = ui[Ui];
        ei.enumerable = ei.enumerable || !1, ei.configurable = !0, "value" in ei && (ei.writable = !0), Object.defineProperty(ii, Qi(ei.key), ei)
      }
    }

    function Di(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Zi(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Di(Object(Ui), !0).forEach((function(ui) {
          Xi(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Di(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function Xi(ii, ui, Ui) {
      return (ui = Qi(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function Qi(ii) {
      var ui = function(ii, ui) {
        if ("object" != Si(ii) || !ii) return ii;
        var Ui = ii[Symbol.toPrimitive];
        if (void 0 !== Ui) {
          var ei = Ui.call(ii, ui || "default");
          if ("object" != Si(ei)) return ei;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ui ? String : Number)(ii)
      }(ii, "string");
      return "symbol" == Si(ui) ? ui : ui + ""
    }
    var zi = function(ii, ui, Ui, ei, Ri) {
        var Wi = ii.width,
          mi = ii.height,
          Si = ii.layout,
          Pi = ii.children,
          Di = Object.keys(ui),
          Qi = {
            left: Ui.left,
            leftMirror: Ui.left,
            right: Wi - Ui.right,
            rightMirror: Wi - Ui.right,
            top: Ui.top,
            topMirror: Ui.top,
            bottom: mi - Ui.bottom,
            bottomMirror: mi - Ui.bottom
          },
          zi = !!(0, Gi.l)(Pi, vi.e);
        return Di.reduce((function(Wi, mi) {
          var Gi, vi, Pi, Di, Yi, di = ui[mi],
            si = di.orientation,
            Oi = di.domain,
            ti = di.padding,
            Ti = void 0 === ti ? {} : ti,
            qi = di.mirror,
            gi = di.reversed,
            ri = "".concat(si).concat(qi ? "Mirror" : "");
          if ("number" === di.type && ("gap" === di.padding || "no-gap" === di.padding)) {
            var ki = Oi[1] - Oi[0],
              ji = 1 / 0,
              ni = di.categoricalDomain.sort(Ii.e);
            if (ni.forEach((function(ii, ui) {
                ui > 0 && (ji = Math.min((ii || 0) - (ni[ui - 1] || 0), ji))
              })), Number.isFinite(ji)) {
              var Vi = ji / ki,
                Hi = "vertical" === di.layout ? Ui.height : Ui.width;
              if ("gap" === di.padding && (Gi = Vi * Hi / 2), "no-gap" === di.padding) {
                var Ei = (0, Ii.p)(ii.barCategoryGap, Vi * Hi),
                  fi = Vi * Hi / 2;
                Gi = fi - Ei - (fi - Ei) / Hi * Ei
              }
            }
          }
          vi = "xAxis" === ei ? [Ui.left + (Ti.left || 0) + (Gi || 0), Ui.left + Ui.width - (Ti.right || 0) - (Gi || 0)] : "yAxis" === ei ? "horizontal" === Si ? [Ui.top + Ui.height - (Ti.bottom || 0), Ui.top + (Ti.top || 0)] : [Ui.top + (Ti.top || 0) + (Gi || 0), Ui.top + Ui.height - (Ti.bottom || 0) - (Gi || 0)] : di.range, gi && (vi = [vi[1], vi[0]]);
          var Ni = (0, li.nb)(di, Ri, zi),
            yi = Ni.scale,
            Ki = Ni.realScaleType;
          yi.domain(Oi).range(vi), (0, li.g)(yi);
          var ci = (0, li.cb)(yi, Zi(Zi({}, di), {}, {
            realScaleType: Ki
          }));
          "xAxis" === ei ? (Yi = "top" === si && !qi || "bottom" === si && qi, Pi = Ui.left, Di = Qi[ri] - Yi * di.height) : "yAxis" === ei && (Yi = "left" === si && !qi || "right" === si && qi, Pi = Qi[ri] - Yi * di.width, Di = Ui.top);
          var oi = Zi(Zi(Zi({}, di), ci), {}, {
            realScaleType: Ki,
            x: Pi,
            y: Di,
            scale: yi,
            width: "xAxis" === ei ? Ui.width : di.width,
            height: "yAxis" === ei ? Ui.height : di.height
          });
          return oi.bandSize = (0, li.p)(oi, ci), di.hide || "xAxis" !== ei ? di.hide || (Qi[ri] += (Yi ? -1 : 1) * oi.width) : Qi[ri] += (Yi ? -1 : 1) * oi.height, Zi(Zi({}, Wi), {}, Xi({}, mi, oi))
        }), {})
      },
      Yi = function(ii, ui) {
        var Ui = ii.x,
          ei = ii.y,
          Ri = ui.x,
          Wi = ui.y;
        return {
          x: Math.min(Ui, Ri),
          y: Math.min(ei, Wi),
          width: Math.abs(Ri - Ui),
          height: Math.abs(Wi - ei)
        }
      },
      di = function(ii) {
        var ui = ii.x1,
          Ui = ii.y1,
          ei = ii.x2,
          Ri = ii.y2;
        return Yi({
          x: ui,
          y: Ui
        }, {
          x: ei,
          y: Ri
        })
      },
      si = function() {
        function ii(ui) {
          ! function(ii, ui) {
            if (!(ii instanceof ui)) throw new TypeError("Cannot call a class as a function")
          }(this, ii), this.scale = ui
        }
        return ui = ii, Ui = [{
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
          value: function(ii) {
            var ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Ui = ui.bandAware,
              ei = ui.position;
            if (void 0 !== ii) {
              if (ei) switch (ei) {
                case "start":
                default:
                  return this.scale(ii);
                case "middle":
                  var Ri = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(ii) + Ri;
                case "end":
                  var Wi = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(ii) + Wi
              }
              if (Ui) {
                var mi = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(ii) + mi
              }
              return this.scale(ii)
            }
          }
        }, {
          key: "isInRange",
          value: function(ii) {
            var ui = this.range(),
              Ui = ui[0],
              ei = ui[ui.length - 1];
            return Ui <= ei ? ii >= Ui && ii <= ei : ii >= ei && ii <= Ui
          }
        }], ei = [{
          key: "create",
          value: function(ui) {
            return new ii(ui)
          }
        }], Ui && Pi(ui.prototype, Ui), ei && Pi(ui, ei), Object.defineProperty(ui, "prototype", {
          writable: !1
        }), ui;
        var ui, Ui, ei
      }();
    Xi(si, "EPS", 1e-4);
    var Oi = function(ii) {
      var ui = Object.keys(ii).reduce((function(ui, Ui) {
        return Zi(Zi({}, ui), {}, Xi({}, Ui, si.create(ii[Ui])))
      }), {});
      return Zi(Zi({}, ui), {}, {
        apply: function(ii) {
          var Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            ei = Ui.bandAware,
            Wi = Ui.position;
          return Ri()(ii, (function(ii, Ui) {
            return ui[Ui].apply(ii, {
              bandAware: ei,
              position: Wi
            })
          }))
        },
        isInRange: function(ii) {
          return mi()(ii, (function(ii, Ui) {
            return ui[Ui].isInRange(ii)
          }))
        }
      })
    };
    var ti = function(ii) {
      var ui = ii.width,
        Ui = ii.height,
        ei = function(ii) {
          return (ii % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        Ri = ei * Math.PI / 180,
        Wi = Math.atan(Ui / ui),
        mi = Ri > Wi && Ri < Math.PI - Wi ? Ui / Math.sin(Ri) : ui / Math.cos(Ri);
      return Math.abs(mi)
    }
  },
  9471: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => fm,
      d: () => nm,
      g: () => bm,
      k: () => am,
      m: () => Jm,
      p: () => Gl,
      r: () => Em,
      u: () => Hm,
      y: () => Ul,
      B: () => ul,
      E: () => il,
      I: () => om,
      M: () => jm,
      Q: () => Km,
      R: () => Rl,
      U: () => Vm,
      W: () => Lm,
      Z: () => el,
      $: () => Fm,
      cb: () => Cm,
      gb: () => vl,
      hb: () => km,
      ib: () => cm,
      jb: () => Il,
      mb: () => ym,
      nb: () => Am,
      ob: () => ll,
      rb: () => wm
    });
    var ei = {};
    Ui.r(ei), Ui.d(ei, {
      scaleBand: () => Ri.e,
      scaleDiverging: () => vW,
      scaleDivergingLog: () => SW,
      scaleDivergingPow: () => DW,
      scaleDivergingSqrt: () => ZW,
      scaleDivergingSymlog: () => PW,
      scaleIdentity: () => pu,
      scaleImplicit: () => SU.h,
      scaleLinear: () => Bu,
      scaleLog: () => mU,
      scaleOrdinal: () => SU.e,
      scalePoint: () => Ri.i,
      scalePow: () => QU,
      scaleQuantile: () => kU,
      scaleQuantize: () => jU,
      scaleRadial: () => dU,
      scaleSequential: () => eW,
      scaleSequentialLog: () => RW,
      scaleSequentialPow: () => mW,
      scaleSequentialQuantile: () => GW,
      scaleSequentialSqrt: () => lW,
      scaleSequentialSymlog: () => WW,
      scaleSqrt: () => zU,
      scaleSymlog: () => vU,
      scaleThreshold: () => nU,
      scaleTime: () => CR,
      scaleUtc: () => iW,
      tickFormat: () => Ju
    });
    var Ri = Ui(9476);
    const Wi = Math.sqrt(50),
      mi = Math.sqrt(10),
      li = Math.sqrt(2);

    function Gi(ii, ui, Ui) {
      const ei = (ui - ii) / Math.max(0, Ui),
        Ri = Math.floor(Math.log10(ei)),
        Ii = ei / Math.pow(10, Ri),
        vi = Ii >= Wi ? 10 : Ii >= mi ? 5 : Ii >= li ? 2 : 1;
      let Si, Pi, Di;
      return Ri < 0 ? (Di = Math.pow(10, -Ri) / vi, Si = Math.round(ii * Di), Pi = Math.round(ui * Di), Si / Di < ii && ++Si, Pi / Di > ui && --Pi, Di = -Di) : (Di = Math.pow(10, Ri) * vi, Si = Math.round(ii / Di), Pi = Math.round(ui / Di), Si * Di < ii && ++Si, Pi * Di > ui && --Pi), Pi < Si && .5 <= Ui && Ui < 2 ? Gi(ii, ui, 2 * Ui) : [Si, Pi, Di]
    }

    function Ii(ii, ui, Ui) {
      if (!((Ui = +Ui) > 0)) return [];
      if ((ii = +ii) === (ui = +ui)) return [ii];
      const ei = ui < ii,
        [Ri, Wi, mi] = ei ? Gi(ui, ii, Ui) : Gi(ii, ui, Ui);
      if (!(Wi >= Ri)) return [];
      const li = Wi - Ri + 1,
        Ii = new Array(li);
      if (ei)
        if (mi < 0)
          for (let Gi = 0; Gi < li; ++Gi) Ii[Gi] = (Wi - Gi) / -mi;
        else
          for (let Gi = 0; Gi < li; ++Gi) Ii[Gi] = (Wi - Gi) * mi;
      else if (mi < 0)
        for (let Gi = 0; Gi < li; ++Gi) Ii[Gi] = (Ri + Gi) / -mi;
      else
        for (let Gi = 0; Gi < li; ++Gi) Ii[Gi] = (Ri + Gi) * mi;
      return Ii
    }

    function vi(ii, ui, Ui) {
      return Gi(ii = +ii, ui = +ui, Ui = +Ui)[2]
    }

    function Si(ii, ui, Ui) {
      Ui = +Ui;
      const ei = (ui = +ui) < (ii = +ii),
        Ri = ei ? vi(ui, ii, Ui) : vi(ii, ui, Ui);
      return (ei ? -1 : 1) * (Ri < 0 ? 1 / -Ri : Ri)
    }

    function Pi(ii, ui) {
      return null == ii || null == ui ? NaN : ii < ui ? -1 : ii > ui ? 1 : ii >= ui ? 0 : NaN
    }

    function Di(ii, ui) {
      return null == ii || null == ui ? NaN : ui < ii ? -1 : ui > ii ? 1 : ui >= ii ? 0 : NaN
    }

    function Zi(ii) {
      let ui, Ui, ei;

      function Ri(ii, ei) {
        let Ri = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Wi = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ii.length;
        if (Ri < Wi) {
          if (0 !== ui(ei, ei)) return Wi;
          do {
            const ui = Ri + Wi >>> 1;
            Ui(ii[ui], ei) < 0 ? Ri = ui + 1 : Wi = ui
          } while (Ri < Wi)
        }
        return Ri
      }
      return 2 !== ii.length ? (ui = Pi, Ui = (ui, Ui) => Pi(ii(ui), Ui), ei = (ui, Ui) => ii(ui) - Ui) : (ui = ii === Pi || ii === Di ? ii : Xi, Ui = ii, ei = ii), {
        left: Ri,
        center: function(ii, ui) {
          let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const Wi = Ri(ii, ui, Ui, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ii.length) - 1);
          return Wi > Ui && ei(ii[Wi - 1], ui) > -ei(ii[Wi], ui) ? Wi - 1 : Wi
        },
        right: function(ii, ei) {
          let Ri = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Wi = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ii.length;
          if (Ri < Wi) {
            if (0 !== ui(ei, ei)) return Wi;
            do {
              const ui = Ri + Wi >>> 1;
              Ui(ii[ui], ei) <= 0 ? Ri = ui + 1 : Wi = ui
            } while (Ri < Wi)
          }
          return Ri
        }
      }
    }

    function Xi() {
      return 0
    }

    function Qi(ii) {
      return null === ii ? NaN : +ii
    }
    const zi = Zi(Pi),
      Yi = zi.right,
      di = (zi.left, Zi(Qi).center, Yi);

    function si(ii, ui, Ui) {
      ii.prototype = ui.prototype = Ui, Ui.constructor = ii
    }

    function Oi(ii, ui) {
      var Ui = Object.create(ii.prototype);
      for (var ei in ui) Ui[ei] = ui[ei];
      return Ui
    }

    function ti() {}
    var Ti = .7,
      qi = 1 / Ti,
      gi = "\\s*([+-]?\\d+)\\s*",
      ri = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      ki = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      ji = /^#([0-9a-f]{3,8})$/,
      ni = new RegExp(`^rgb\\(${gi},${gi},${gi}\\)$`),
      Vi = new RegExp(`^rgb\\(${ki},${ki},${ki}\\)$`),
      Hi = new RegExp(`^rgba\\(${gi},${gi},${gi},${ri}\\)$`),
      Ei = new RegExp(`^rgba\\(${ki},${ki},${ki},${ri}\\)$`),
      fi = new RegExp(`^hsl\\(${ri},${ki},${ki}\\)$`),
      Ni = new RegExp(`^hsla\\(${ri},${ki},${ki},${ri}\\)$`),
      yi = {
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

    function Ki() {
      return this.rgb().formatHex()
    }

    function ci() {
      return this.rgb().formatRgb()
    }

    function oi(ii) {
      var ui, Ui;
      return ii = (ii + "").trim().toLowerCase(), (ui = ji.exec(ii)) ? (Ui = ui[1].length, ui = parseInt(ui[1], 16), 6 === Ui ? Fi(ui) : 3 === Ui ? new Ai(ui >> 8 & 15 | ui >> 4 & 240, ui >> 4 & 15 | 240 & ui, (15 & ui) << 4 | 15 & ui, 1) : 8 === Ui ? xi(ui >> 24 & 255, ui >> 16 & 255, ui >> 8 & 255, (255 & ui) / 255) : 4 === Ui ? xi(ui >> 12 & 15 | ui >> 8 & 240, ui >> 8 & 15 | ui >> 4 & 240, ui >> 4 & 15 | 240 & ui, ((15 & ui) << 4 | 15 & ui) / 255) : null) : (ui = ni.exec(ii)) ? new Ai(ui[1], ui[2], ui[3], 1) : (ui = Vi.exec(ii)) ? new Ai(255 * ui[1] / 100, 255 * ui[2] / 100, 255 * ui[3] / 100, 1) : (ui = Hi.exec(ii)) ? xi(ui[1], ui[2], ui[3], ui[4]) : (ui = Ei.exec(ii)) ? xi(255 * ui[1] / 100, 255 * ui[2] / 100, 255 * ui[3] / 100, ui[4]) : (ui = fi.exec(ii)) ? Li(ui[1], ui[2] / 100, ui[3] / 100, 1) : (ui = Ni.exec(ii)) ? Li(ui[1], ui[2] / 100, ui[3] / 100, ui[4]) : yi.hasOwnProperty(ii) ? Fi(yi[ii]) : "transparent" === ii ? new Ai(NaN, NaN, NaN, 0) : null
    }

    function Fi(ii) {
      return new Ai(ii >> 16 & 255, ii >> 8 & 255, 255 & ii, 1)
    }

    function xi(ii, ui, Ui, ei) {
      return ei <= 0 && (ii = ui = Ui = NaN), new Ai(ii, ui, Ui, ei)
    }

    function ai(ii, ui, Ui, ei) {
      return 1 === arguments.length ? ((Ri = ii) instanceof ti || (Ri = oi(Ri)), Ri ? new Ai((Ri = Ri.rgb()).r, Ri.g, Ri.b, Ri.opacity) : new Ai) : new Ai(ii, ui, Ui, null == ei ? 1 : ei);
      var Ri
    }

    function Ai(ii, ui, Ui, ei) {
      this.r = +ii, this.g = +ui, this.b = +Ui, this.opacity = +ei
    }

    function Mi() {
      return `#${Bi(this.r)}${Bi(this.g)}${Bi(this.b)}`
    }

    function bi() {
      const ii = Ji(this.opacity);
      return `${1===ii?"rgb(":"rgba("}${wi(this.r)}, ${wi(this.g)}, ${wi(this.b)}${1===ii?")":`, ${ii})`}`
    }

    function Ji(ii) {
      return isNaN(ii) ? 1 : Math.max(0, Math.min(1, ii))
    }

    function wi(ii) {
      return Math.max(0, Math.min(255, Math.round(ii) || 0))
    }

    function Bi(ii) {
      return ((ii = wi(ii)) < 16 ? "0" : "") + ii.toString(16)
    }

    function Li(ii, ui, Ui, ei) {
      return ei <= 0 ? ii = ui = Ui = NaN : Ui <= 0 || Ui >= 1 ? ii = ui = NaN : ui <= 0 && (ii = NaN), new iu(ii, ui, Ui, ei)
    }

    function Ci(ii) {
      if (ii instanceof iu) return new iu(ii.h, ii.s, ii.l, ii.opacity);
      if (ii instanceof ti || (ii = oi(ii)), !ii) return new iu;
      if (ii instanceof iu) return ii;
      var ui = (ii = ii.rgb()).r / 255,
        Ui = ii.g / 255,
        ei = ii.b / 255,
        Ri = Math.min(ui, Ui, ei),
        Wi = Math.max(ui, Ui, ei),
        mi = NaN,
        li = Wi - Ri,
        Gi = (Wi + Ri) / 2;
      return li ? (mi = ui === Wi ? (Ui - ei) / li + 6 * (Ui < ei) : Ui === Wi ? (ei - ui) / li + 2 : (ui - Ui) / li + 4, li /= Gi < .5 ? Wi + Ri : 2 - Wi - Ri, mi *= 60) : li = Gi > 0 && Gi < 1 ? 0 : mi, new iu(mi, li, Gi, ii.opacity)
    }

    function iu(ii, ui, Ui, ei) {
      this.h = +ii, this.s = +ui, this.l = +Ui, this.opacity = +ei
    }

    function uu(ii) {
      return (ii = (ii || 0) % 360) < 0 ? ii + 360 : ii
    }

    function Uu(ii) {
      return Math.max(0, Math.min(1, ii || 0))
    }

    function eu(ii, ui, Ui) {
      return 255 * (ii < 60 ? ui + (Ui - ui) * ii / 60 : ii < 180 ? Ui : ii < 240 ? ui + (Ui - ui) * (240 - ii) / 60 : ui)
    }

    function Ru(ii, ui, Ui, ei, Ri) {
      var Wi = ii * ii,
        mi = Wi * ii;
      return ((1 - 3 * ii + 3 * Wi - mi) * ui + (4 - 6 * Wi + 3 * mi) * Ui + (1 + 3 * ii + 3 * Wi - 3 * mi) * ei + mi * Ri) / 6
    }
    si(ti, oi, {
      copy(ii) {
        return Object.assign(new this.constructor, this, ii)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: Ki,
      formatHex: Ki,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return Ci(this).formatHsl()
      },
      formatRgb: ci,
      toString: ci
    }), si(Ai, ai, Oi(ti, {
      brighter(ii) {
        return ii = null == ii ? qi : Math.pow(qi, ii), new Ai(this.r * ii, this.g * ii, this.b * ii, this.opacity)
      },
      darker(ii) {
        return ii = null == ii ? Ti : Math.pow(Ti, ii), new Ai(this.r * ii, this.g * ii, this.b * ii, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new Ai(wi(this.r), wi(this.g), wi(this.b), Ji(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: Mi,
      formatHex: Mi,
      formatHex8: function() {
        return `#${Bi(this.r)}${Bi(this.g)}${Bi(this.b)}${Bi(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: bi,
      toString: bi
    })), si(iu, (function(ii, ui, Ui, ei) {
      return 1 === arguments.length ? Ci(ii) : new iu(ii, ui, Ui, null == ei ? 1 : ei)
    }), Oi(ti, {
      brighter(ii) {
        return ii = null == ii ? qi : Math.pow(qi, ii), new iu(this.h, this.s, this.l * ii, this.opacity)
      },
      darker(ii) {
        return ii = null == ii ? Ti : Math.pow(Ti, ii), new iu(this.h, this.s, this.l * ii, this.opacity)
      },
      rgb() {
        var ii = this.h % 360 + 360 * (this.h < 0),
          ui = isNaN(ii) || isNaN(this.s) ? 0 : this.s,
          Ui = this.l,
          ei = Ui + (Ui < .5 ? Ui : 1 - Ui) * ui,
          Ri = 2 * Ui - ei;
        return new Ai(eu(ii >= 240 ? ii - 240 : ii + 120, Ri, ei), eu(ii, Ri, ei), eu(ii < 120 ? ii + 240 : ii - 120, Ri, ei), this.opacity)
      },
      clamp() {
        return new iu(uu(this.h), Uu(this.s), Uu(this.l), Ji(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const ii = Ji(this.opacity);
        return `${1===ii?"hsl(":"hsla("}${uu(this.h)}, ${100*Uu(this.s)}%, ${100*Uu(this.l)}%${1===ii?")":`, ${ii})`}`
      }
    }));
    const Wu = ii => () => ii;

    function mu(ii, ui) {
      return function(Ui) {
        return ii + Ui * ui
      }
    }

    function lu(ii) {
      return 1 === (ii = +ii) ? Gu : function(ui, Ui) {
        return Ui - ui ? function(ii, ui, Ui) {
          return ii = Math.pow(ii, Ui), ui = Math.pow(ui, Ui) - ii, Ui = 1 / Ui,
            function(ei) {
              return Math.pow(ii + ei * ui, Ui)
            }
        }(ui, Ui, ii) : Wu(isNaN(ui) ? Ui : ui)
      }
    }

    function Gu(ii, ui) {
      var Ui = ui - ii;
      return Ui ? mu(ii, Ui) : Wu(isNaN(ii) ? ui : ii)
    }
    const Iu = function ii(ui) {
      var Ui = lu(ui);

      function ei(ii, ui) {
        var ei = Ui((ii = ai(ii)).r, (ui = ai(ui)).r),
          Ri = Ui(ii.g, ui.g),
          Wi = Ui(ii.b, ui.b),
          mi = Gu(ii.opacity, ui.opacity);
        return function(ui) {
          return ii.r = ei(ui), ii.g = Ri(ui), ii.b = Wi(ui), ii.opacity = mi(ui), ii + ""
        }
      }
      return ei.gamma = ii, ei
    }(1);

    function vu(ii) {
      return function(ui) {
        var Ui, ei, Ri = ui.length,
          Wi = new Array(Ri),
          mi = new Array(Ri),
          li = new Array(Ri);
        for (Ui = 0; Ui < Ri; ++Ui) ei = ai(ui[Ui]), Wi[Ui] = ei.r || 0, mi[Ui] = ei.g || 0, li[Ui] = ei.b || 0;
        return Wi = ii(Wi), mi = ii(mi), li = ii(li), ei.opacity = 1,
          function(ii) {
            return ei.r = Wi(ii), ei.g = mi(ii), ei.b = li(ii), ei + ""
          }
      }
    }
    vu((function(ii) {
      var ui = ii.length - 1;
      return function(Ui) {
        var ei = Ui <= 0 ? Ui = 0 : Ui >= 1 ? (Ui = 1, ui - 1) : Math.floor(Ui * ui),
          Ri = ii[ei],
          Wi = ii[ei + 1],
          mi = ei > 0 ? ii[ei - 1] : 2 * Ri - Wi,
          li = ei < ui - 1 ? ii[ei + 2] : 2 * Wi - Ri;
        return Ru((Ui - ei / ui) * ui, mi, Ri, Wi, li)
      }
    })), vu((function(ii) {
      var ui = ii.length;
      return function(Ui) {
        var ei = Math.floor(((Ui %= 1) < 0 ? ++Ui : Ui) * ui),
          Ri = ii[(ei + ui - 1) % ui],
          Wi = ii[ei % ui],
          mi = ii[(ei + 1) % ui],
          li = ii[(ei + 2) % ui];
        return Ru((Ui - ei / ui) * ui, Ri, Wi, mi, li)
      }
    }));

    function Su(ii, ui) {
      var Ui, ei = ui ? ui.length : 0,
        Ri = ii ? Math.min(ei, ii.length) : 0,
        Wi = new Array(Ri),
        mi = new Array(ei);
      for (Ui = 0; Ui < Ri; ++Ui) Wi[Ui] = du(ii[Ui], ui[Ui]);
      for (; Ui < ei; ++Ui) mi[Ui] = ui[Ui];
      return function(ii) {
        for (Ui = 0; Ui < Ri; ++Ui) mi[Ui] = Wi[Ui](ii);
        return mi
      }
    }

    function Pu(ii, ui) {
      var Ui = new Date;
      return ii = +ii, ui = +ui,
        function(ei) {
          return Ui.setTime(ii * (1 - ei) + ui * ei), Ui
        }
    }

    function Du(ii, ui) {
      return ii = +ii, ui = +ui,
        function(Ui) {
          return ii * (1 - Ui) + ui * Ui
        }
    }

    function Zu(ii, ui) {
      var Ui, ei = {},
        Ri = {};
      for (Ui in null !== ii && "object" === typeof ii || (ii = {}), null !== ui && "object" === typeof ui || (ui = {}), ui) Ui in ii ? ei[Ui] = du(ii[Ui], ui[Ui]) : Ri[Ui] = ui[Ui];
      return function(ii) {
        for (Ui in ei) Ri[Ui] = ei[Ui](ii);
        return Ri
      }
    }
    var Xu = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      Qu = new RegExp(Xu.source, "g");

    function zu(ii, ui) {
      var Ui, ei, Ri, Wi = Xu.lastIndex = Qu.lastIndex = 0,
        mi = -1,
        li = [],
        Gi = [];
      for (ii += "", ui += "";
        (Ui = Xu.exec(ii)) && (ei = Qu.exec(ui));)(Ri = ei.index) > Wi && (Ri = ui.slice(Wi, Ri), li[mi] ? li[mi] += Ri : li[++mi] = Ri), (Ui = Ui[0]) === (ei = ei[0]) ? li[mi] ? li[mi] += ei : li[++mi] = ei : (li[++mi] = null, Gi.push({
        i: mi,
        x: Du(Ui, ei)
      })), Wi = Qu.lastIndex;
      return Wi < ui.length && (Ri = ui.slice(Wi), li[mi] ? li[mi] += Ri : li[++mi] = Ri), li.length < 2 ? Gi[0] ? function(ii) {
        return function(ui) {
          return ii(ui) + ""
        }
      }(Gi[0].x) : function(ii) {
        return function() {
          return ii
        }
      }(ui) : (ui = Gi.length, function(ii) {
        for (var Ui, ei = 0; ei < ui; ++ei) li[(Ui = Gi[ei]).i] = Ui.x(ii);
        return li.join("")
      })
    }

    function Yu(ii, ui) {
      ui || (ui = []);
      var Ui, ei = ii ? Math.min(ui.length, ii.length) : 0,
        Ri = ui.slice();
      return function(Wi) {
        for (Ui = 0; Ui < ei; ++Ui) Ri[Ui] = ii[Ui] * (1 - Wi) + ui[Ui] * Wi;
        return Ri
      }
    }

    function du(ii, ui) {
      var Ui, ei, Ri = typeof ui;
      return null == ui || "boolean" === Ri ? Wu(ui) : ("number" === Ri ? Du : "string" === Ri ? (Ui = oi(ui)) ? (ui = Ui, Iu) : zu : ui instanceof oi ? Iu : ui instanceof Date ? Pu : (ei = ui, !ArrayBuffer.isView(ei) || ei instanceof DataView ? Array.isArray(ui) ? Su : "function" !== typeof ui.valueOf && "function" !== typeof ui.toString || isNaN(ui) ? Zu : Du : Yu))(ii, ui)
    }

    function su(ii, ui) {
      return ii = +ii, ui = +ui,
        function(Ui) {
          return Math.round(ii * (1 - Ui) + ui * Ui)
        }
    }

    function Ou(ii) {
      return +ii
    }
    var tu = [0, 1];

    function Tu(ii) {
      return ii
    }

    function qu(ii, ui) {
      return (ui -= ii = +ii) ? function(Ui) {
        return (Ui - ii) / ui
      } : (Ui = isNaN(ui) ? NaN : .5, function() {
        return Ui
      });
      var Ui
    }

    function hu(ii, ui, Ui) {
      var ei = ii[0],
        Ri = ii[1],
        Wi = ui[0],
        mi = ui[1];
      return Ri < ei ? (ei = qu(Ri, ei), Wi = Ui(mi, Wi)) : (ei = qu(ei, Ri), Wi = Ui(Wi, mi)),
        function(ii) {
          return Wi(ei(ii))
        }
    }

    function gu(ii, ui, Ui) {
      var ei = Math.min(ii.length, ui.length) - 1,
        Ri = new Array(ei),
        Wi = new Array(ei),
        mi = -1;
      for (ii[ei] < ii[0] && (ii = ii.slice().reverse(), ui = ui.slice().reverse()); ++mi < ei;) Ri[mi] = qu(ii[mi], ii[mi + 1]), Wi[mi] = Ui(ui[mi], ui[mi + 1]);
      return function(ui) {
        var Ui = di(ii, ui, 1, ei) - 1;
        return Wi[Ui](Ri[Ui](ui))
      }
    }

    function ru(ii, ui) {
      return ui.domain(ii.domain()).range(ii.range()).interpolate(ii.interpolate()).clamp(ii.clamp()).unknown(ii.unknown())
    }

    function ku() {
      var ii, ui, Ui, ei, Ri, Wi, mi = tu,
        li = tu,
        Gi = du,
        Ii = Tu;

      function vi() {
        var ii = Math.min(mi.length, li.length);
        return Ii !== Tu && (Ii = function(ii, ui) {
          var Ui;
          return ii > ui && (Ui = ii, ii = ui, ui = Ui),
            function(Ui) {
              return Math.max(ii, Math.min(ui, Ui))
            }
        }(mi[0], mi[ii - 1])), ei = ii > 2 ? gu : hu, Ri = Wi = null, Si
      }

      function Si(ui) {
        return null == ui || isNaN(ui = +ui) ? Ui : (Ri || (Ri = ei(mi.map(ii), li, Gi)))(ii(Ii(ui)))
      }
      return Si.invert = function(Ui) {
          return Ii(ui((Wi || (Wi = ei(li, mi.map(ii), Du)))(Ui)))
        }, Si.domain = function(ii) {
          return arguments.length ? (mi = Array.from(ii, Ou), vi()) : mi.slice()
        }, Si.range = function(ii) {
          return arguments.length ? (li = Array.from(ii), vi()) : li.slice()
        }, Si.rangeRound = function(ii) {
          return li = Array.from(ii), Gi = su, vi()
        }, Si.clamp = function(ii) {
          return arguments.length ? (Ii = !!ii || Tu, vi()) : Ii !== Tu
        }, Si.interpolate = function(ii) {
          return arguments.length ? (Gi = ii, vi()) : Gi
        }, Si.unknown = function(ii) {
          return arguments.length ? (Ui = ii, Si) : Ui
        },
        function(Ui, ei) {
          return ii = Ui, ui = ei, vi()
        }
    }

    function ju() {
      return ku()(Tu, Tu)
    }
    var nu, Vu = Ui(9482),
      Hu = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function Eu(ii) {
      if (!(ui = Hu.exec(ii))) throw new Error("invalid format: " + ii);
      var ui;
      return new fu({
        fill: ui[1],
        align: ui[2],
        sign: ui[3],
        symbol: ui[4],
        zero: ui[5],
        width: ui[6],
        comma: ui[7],
        precision: ui[8] && ui[8].slice(1),
        trim: ui[9],
        type: ui[10]
      })
    }

    function fu(ii) {
      this.fill = void 0 === ii.fill ? " " : ii.fill + "", this.align = void 0 === ii.align ? ">" : ii.align + "", this.sign = void 0 === ii.sign ? "-" : ii.sign + "", this.symbol = void 0 === ii.symbol ? "" : ii.symbol + "", this.zero = !!ii.zero, this.width = void 0 === ii.width ? void 0 : +ii.width, this.comma = !!ii.comma, this.precision = void 0 === ii.precision ? void 0 : +ii.precision, this.trim = !!ii.trim, this.type = void 0 === ii.type ? "" : ii.type + ""
    }

    function Nu(ii, ui) {
      if (!isFinite(ii) || 0 === ii) return null;
      var Ui = (ii = ui ? ii.toExponential(ui - 1) : ii.toExponential()).indexOf("e"),
        ei = ii.slice(0, Ui);
      return [ei.length > 1 ? ei[0] + ei.slice(2) : ei, +ii.slice(Ui + 1)]
    }

    function yu(ii) {
      return (ii = Nu(Math.abs(ii))) ? ii[1] : NaN
    }

    function Ku(ii, ui) {
      var Ui = Nu(ii, ui);
      if (!Ui) return ii + "";
      var ei = Ui[0],
        Ri = Ui[1];
      return Ri < 0 ? "0." + new Array(-Ri).join("0") + ei : ei.length > Ri + 1 ? ei.slice(0, Ri + 1) + "." + ei.slice(Ri + 1) : ei + new Array(Ri - ei.length + 2).join("0")
    }
    Eu.prototype = fu.prototype, fu.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const cu = {
      "%": (ii, ui) => (100 * ii).toFixed(ui),
      b: ii => Math.round(ii).toString(2),
      c: ii => ii + "",
      d: function(ii) {
        return Math.abs(ii = Math.round(ii)) >= 1e21 ? ii.toLocaleString("en").replace(/,/g, "") : ii.toString(10)
      },
      e: (ii, ui) => ii.toExponential(ui),
      f: (ii, ui) => ii.toFixed(ui),
      g: (ii, ui) => ii.toPrecision(ui),
      o: ii => Math.round(ii).toString(8),
      p: (ii, ui) => Ku(100 * ii, ui),
      r: Ku,
      s: function(ii, ui) {
        var Ui = Nu(ii, ui);
        if (!Ui) return nu = void 0, ii.toPrecision(ui);
        var ei = Ui[0],
          Ri = Ui[1],
          Wi = Ri - (nu = 3 * Math.max(-8, Math.min(8, Math.floor(Ri / 3)))) + 1,
          mi = ei.length;
        return Wi === mi ? ei : Wi > mi ? ei + new Array(Wi - mi + 1).join("0") : Wi > 0 ? ei.slice(0, Wi) + "." + ei.slice(Wi) : "0." + new Array(1 - Wi).join("0") + Nu(ii, Math.max(0, ui + Wi - 1))[0]
      },
      X: ii => Math.round(ii).toString(16).toUpperCase(),
      x: ii => Math.round(ii).toString(16)
    };

    function ou(ii) {
      return ii
    }
    var Fu, xu, au, Au = Array.prototype.map,
      Mu = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function bu(ii) {
      var ui, Ui, ei = void 0 === ii.grouping || void 0 === ii.thousands ? ou : (ui = Au.call(ii.grouping, Number), Ui = ii.thousands + "", function(ii, ei) {
          for (var Ri = ii.length, Wi = [], mi = 0, li = ui[0], Gi = 0; Ri > 0 && li > 0 && (Gi + li + 1 > ei && (li = Math.max(1, ei - Gi)), Wi.push(ii.substring(Ri -= li, Ri + li)), !((Gi += li + 1) > ei));) li = ui[mi = (mi + 1) % ui.length];
          return Wi.reverse().join(Ui)
        }),
        Ri = void 0 === ii.currency ? "" : ii.currency[0] + "",
        Wi = void 0 === ii.currency ? "" : ii.currency[1] + "",
        mi = void 0 === ii.decimal ? "." : ii.decimal + "",
        li = void 0 === ii.numerals ? ou : function(ii) {
          return function(ui) {
            return ui.replace(/[0-9]/g, (function(ui) {
              return ii[+ui]
            }))
          }
        }(Au.call(ii.numerals, String)),
        Gi = void 0 === ii.percent ? "%" : ii.percent + "",
        Ii = void 0 === ii.minus ? "\u2212" : ii.minus + "",
        vi = void 0 === ii.nan ? "NaN" : ii.nan + "";

      function Si(ii, ui) {
        var Ui = (ii = Eu(ii)).fill,
          Si = ii.align,
          Pi = ii.sign,
          Di = ii.symbol,
          Zi = ii.zero,
          Xi = ii.width,
          Qi = ii.comma,
          zi = ii.precision,
          Yi = ii.trim,
          di = ii.type;
        "n" === di ? (Qi = !0, di = "g") : cu[di] || (void 0 === zi && (zi = 12), Yi = !0, di = "g"), (Zi || "0" === Ui && "=" === Si) && (Zi = !0, Ui = "0", Si = "=");
        var si = (ui && void 0 !== ui.prefix ? ui.prefix : "") + ("$" === Di ? Ri : "#" === Di && /[boxX]/.test(di) ? "0" + di.toLowerCase() : ""),
          Oi = ("$" === Di ? Wi : /[%p]/.test(di) ? Gi : "") + (ui && void 0 !== ui.suffix ? ui.suffix : ""),
          ti = cu[di],
          Ti = /[defgprs%]/.test(di);

        function qi(ii) {
          var ui, Ri, Wi, Gi = si,
            Di = Oi;
          if ("c" === di) Di = ti(ii) + Di, ii = "";
          else {
            var qi = (ii = +ii) < 0 || 1 / ii < 0;
            if (ii = isNaN(ii) ? vi : ti(Math.abs(ii), zi), Yi && (ii = function(ii) {
                ii: for (var ui, Ui = ii.length, ei = 1, Ri = -1; ei < Ui; ++ei) switch (ii[ei]) {
                  case ".":
                    Ri = ui = ei;
                    break;
                  case "0":
                    0 === Ri && (Ri = ei), ui = ei;
                    break;
                  default:
                    if (!+ii[ei]) break ii;
                    Ri > 0 && (Ri = 0)
                }
                return Ri > 0 ? ii.slice(0, Ri) + ii.slice(ui + 1) : ii
              }(ii)), qi && 0 === +ii && "+" !== Pi && (qi = !1), Gi = (qi ? "(" === Pi ? Pi : Ii : "-" === Pi || "(" === Pi ? "" : Pi) + Gi, Di = ("s" !== di || isNaN(ii) || void 0 === nu ? "" : Mu[8 + nu / 3]) + Di + (qi && "(" === Pi ? ")" : ""), Ti)
              for (ui = -1, Ri = ii.length; ++ui < Ri;)
                if (48 > (Wi = ii.charCodeAt(ui)) || Wi > 57) {
                  Di = (46 === Wi ? mi + ii.slice(ui + 1) : ii.slice(ui)) + Di, ii = ii.slice(0, ui);
                  break
                }
          }
          Qi && !Zi && (ii = ei(ii, 1 / 0));
          var gi = Gi.length + ii.length + Di.length,
            ri = gi < Xi ? new Array(Xi - gi + 1).join(Ui) : "";
          switch (Qi && Zi && (ii = ei(ri + ii, ri.length ? Xi - Di.length : 1 / 0), ri = ""), Si) {
            case "<":
              ii = Gi + ii + Di + ri;
              break;
            case "=":
              ii = Gi + ri + ii + Di;
              break;
            case "^":
              ii = ri.slice(0, gi = ri.length >> 1) + Gi + ii + Di + ri.slice(gi);
              break;
            default:
              ii = ri + Gi + ii + Di
          }
          return li(ii)
        }
        return zi = void 0 === zi ? 6 : /[gprs]/.test(di) ? Math.max(1, Math.min(21, zi)) : Math.max(0, Math.min(20, zi)), qi.toString = function() {
          return ii + ""
        }, qi
      }
      return {
        format: Si,
        formatPrefix: function(ii, ui) {
          var Ui = 3 * Math.max(-8, Math.min(8, Math.floor(yu(ui) / 3))),
            ei = Math.pow(10, -Ui),
            Ri = Si(((ii = Eu(ii)).type = "f", ii), {
              suffix: Mu[8 + Ui / 3]
            });
          return function(ii) {
            return Ri(ei * ii)
          }
        }
      }
    }

    function Ju(ii, ui, Ui, ei) {
      var Ri, Wi = Si(ii, ui, Ui);
      switch ((ei = Eu(null == ei ? ",f" : ei)).type) {
        case "s":
          var mi = Math.max(Math.abs(ii), Math.abs(ui));
          return null != ei.precision || isNaN(Ri = function(ii, ui) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(yu(ui) / 3))) - yu(Math.abs(ii)))
          }(Wi, mi)) || (ei.precision = Ri), au(ei, mi);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != ei.precision || isNaN(Ri = function(ii, ui) {
            return ii = Math.abs(ii), ui = Math.abs(ui) - ii, Math.max(0, yu(ui) - yu(ii)) + 1
          }(Wi, Math.max(Math.abs(ii), Math.abs(ui)))) || (ei.precision = Ri - ("e" === ei.type));
          break;
        case "f":
        case "%":
          null != ei.precision || isNaN(Ri = function(ii) {
            return Math.max(0, -yu(Math.abs(ii)))
          }(Wi)) || (ei.precision = Ri - 2 * ("%" === ei.type))
      }
      return xu(ei)
    }

    function wu(ii) {
      var ui = ii.domain;
      return ii.ticks = function(ii) {
        var Ui = ui();
        return Ii(Ui[0], Ui[Ui.length - 1], null == ii ? 10 : ii)
      }, ii.tickFormat = function(ii, Ui) {
        var ei = ui();
        return Ju(ei[0], ei[ei.length - 1], null == ii ? 10 : ii, Ui)
      }, ii.nice = function(Ui) {
        null == Ui && (Ui = 10);
        var ei, Ri, Wi = ui(),
          mi = 0,
          li = Wi.length - 1,
          Gi = Wi[mi],
          Ii = Wi[li],
          Si = 10;
        for (Ii < Gi && (Ri = Gi, Gi = Ii, Ii = Ri, Ri = mi, mi = li, li = Ri); Si-- > 0;) {
          if ((Ri = vi(Gi, Ii, Ui)) === ei) return Wi[mi] = Gi, Wi[li] = Ii, ui(Wi);
          if (Ri > 0) Gi = Math.floor(Gi / Ri) * Ri, Ii = Math.ceil(Ii / Ri) * Ri;
          else {
            if (!(Ri < 0)) break;
            Gi = Math.ceil(Gi * Ri) / Ri, Ii = Math.floor(Ii * Ri) / Ri
          }
          ei = Ri
        }
        return ii
      }, ii
    }

    function Bu() {
      var ii = ju();
      return ii.copy = function() {
        return ru(ii, Bu())
      }, Vu.f.apply(ii, arguments), wu(ii)
    }

    function pu(ii) {
      var ui;

      function Ui(ii) {
        return null == ii || isNaN(ii = +ii) ? ui : ii
      }
      return Ui.invert = Ui, Ui.domain = Ui.range = function(ui) {
        return arguments.length ? (ii = Array.from(ui, Ou), Ui) : ii.slice()
      }, Ui.unknown = function(ii) {
        return arguments.length ? (ui = ii, Ui) : ui
      }, Ui.copy = function() {
        return pu(ii).unknown(ui)
      }, ii = arguments.length ? Array.from(ii, Ou) : [0, 1], wu(Ui)
    }

    function Lu(ii, ui) {
      var Ui, ei = 0,
        Ri = (ii = ii.slice()).length - 1,
        Wi = ii[ei],
        mi = ii[Ri];
      return mi < Wi && (Ui = ei, ei = Ri, Ri = Ui, Ui = Wi, Wi = mi, mi = Ui), ii[ei] = ui.floor(Wi), ii[Ri] = ui.ceil(mi), ii
    }

    function Cu(ii) {
      return Math.log(ii)
    }

    function iU(ii) {
      return Math.exp(ii)
    }

    function uU(ii) {
      return -Math.log(-ii)
    }

    function UU(ii) {
      return -Math.exp(-ii)
    }

    function eU(ii) {
      return isFinite(ii) ? +("1e" + ii) : ii < 0 ? 0 : ii
    }

    function RU(ii) {
      return (ui, Ui) => -ii(-ui, Ui)
    }

    function WU(ii) {
      const ui = ii(Cu, iU),
        Ui = ui.domain;
      let ei, Ri, Wi = 10;

      function mi() {
        return ei = function(ii) {
          return ii === Math.E ? Math.log : 10 === ii && Math.log10 || 2 === ii && Math.log2 || (ii = Math.log(ii), ui => Math.log(ui) / ii)
        }(Wi), Ri = function(ii) {
          return 10 === ii ? eU : ii === Math.E ? Math.exp : ui => Math.pow(ii, ui)
        }(Wi), Ui()[0] < 0 ? (ei = RU(ei), Ri = RU(Ri), ii(uU, UU)) : ii(Cu, iU), ui
      }
      return ui.base = function(ii) {
        return arguments.length ? (Wi = +ii, mi()) : Wi
      }, ui.domain = function(ii) {
        return arguments.length ? (Ui(ii), mi()) : Ui()
      }, ui.ticks = ii => {
        const ui = Ui();
        let mi = ui[0],
          li = ui[ui.length - 1];
        const Gi = li < mi;
        Gi && ([mi, li] = [li, mi]);
        let vi, Si, Pi = ei(mi),
          Di = ei(li);
        const Zi = null == ii ? 10 : +ii;
        let Xi = [];
        if (!(Wi % 1) && Di - Pi < Zi) {
          if (Pi = Math.floor(Pi), Di = Math.ceil(Di), mi > 0) {
            for (; Pi <= Di; ++Pi)
              for (vi = 1; vi < Wi; ++vi)
                if (Si = Pi < 0 ? vi / Ri(-Pi) : vi * Ri(Pi), !(Si < mi)) {
                  if (Si > li) break;
                  Xi.push(Si)
                }
          } else
            for (; Pi <= Di; ++Pi)
              for (vi = Wi - 1; vi >= 1; --vi)
                if (Si = Pi > 0 ? vi / Ri(-Pi) : vi * Ri(Pi), !(Si < mi)) {
                  if (Si > li) break;
                  Xi.push(Si)
                } 2 * Xi.length < Zi && (Xi = Ii(mi, li, Zi))
        } else Xi = Ii(Pi, Di, Math.min(Di - Pi, Zi)).map(Ri);
        return Gi ? Xi.reverse() : Xi
      }, ui.tickFormat = (ii, Ui) => {
        if (null == ii && (ii = 10), null == Ui && (Ui = 10 === Wi ? "s" : ","), "function" !== typeof Ui && (Wi % 1 || null != (Ui = Eu(Ui)).precision || (Ui.trim = !0), Ui = xu(Ui)), ii === 1 / 0) return Ui;
        const mi = Math.max(1, Wi * ii / ui.ticks().length);
        return ii => {
          let ui = ii / Ri(Math.round(ei(ii)));
          return ui * Wi < Wi - .5 && (ui *= Wi), ui <= mi ? Ui(ii) : ""
        }
      }, ui.nice = () => Ui(Lu(Ui(), {
        floor: ii => Ri(Math.floor(ei(ii))),
        ceil: ii => Ri(Math.ceil(ei(ii)))
      })), ui
    }

    function mU() {
      const ii = WU(ku()).domain([1, 10]);
      return ii.copy = () => ru(ii, mU()).base(ii.base()), Vu.f.apply(ii, arguments), ii
    }

    function lU(ii) {
      return function(ui) {
        return Math.sign(ui) * Math.log1p(Math.abs(ui / ii))
      }
    }

    function GU(ii) {
      return function(ui) {
        return Math.sign(ui) * Math.expm1(Math.abs(ui)) * ii
      }
    }

    function IU(ii) {
      var ui = 1,
        Ui = ii(lU(ui), GU(ui));
      return Ui.constant = function(Ui) {
        return arguments.length ? ii(lU(ui = +Ui), GU(ui)) : ui
      }, wu(Ui)
    }

    function vU() {
      var ii = IU(ku());
      return ii.copy = function() {
        return ru(ii, vU()).constant(ii.constant())
      }, Vu.f.apply(ii, arguments)
    }
    Fu = bu({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), xu = Fu.format, au = Fu.formatPrefix;
    var SU = Ui(9485);

    function PU(ii) {
      return function(ui) {
        return ui < 0 ? -Math.pow(-ui, ii) : Math.pow(ui, ii)
      }
    }

    function DU(ii) {
      return ii < 0 ? -Math.sqrt(-ii) : Math.sqrt(ii)
    }

    function ZU(ii) {
      return ii < 0 ? -ii * ii : ii * ii
    }

    function XU(ii) {
      var ui = ii(Tu, Tu),
        Ui = 1;
      return ui.exponent = function(ui) {
        return arguments.length ? 1 === (Ui = +ui) ? ii(Tu, Tu) : .5 === Ui ? ii(DU, ZU) : ii(PU(Ui), PU(1 / Ui)) : Ui
      }, wu(ui)
    }

    function QU() {
      var ii = XU(ku());
      return ii.copy = function() {
        return ru(ii, QU()).exponent(ii.exponent())
      }, Vu.f.apply(ii, arguments), ii
    }

    function zU() {
      return QU.apply(null, arguments).exponent(.5)
    }

    function YU(ii) {
      return Math.sign(ii) * ii * ii
    }

    function dU() {
      var ii, ui = ju(),
        Ui = [0, 1],
        ei = !1;

      function Ri(Ui) {
        var Ri = function(ii) {
          return Math.sign(ii) * Math.sqrt(Math.abs(ii))
        }(ui(Ui));
        return isNaN(Ri) ? ii : ei ? Math.round(Ri) : Ri
      }
      return Ri.invert = function(ii) {
        return ui.invert(YU(ii))
      }, Ri.domain = function(ii) {
        return arguments.length ? (ui.domain(ii), Ri) : ui.domain()
      }, Ri.range = function(ii) {
        return arguments.length ? (ui.range((Ui = Array.from(ii, Ou)).map(YU)), Ri) : Ui.slice()
      }, Ri.rangeRound = function(ii) {
        return Ri.range(ii).round(!0)
      }, Ri.round = function(ii) {
        return arguments.length ? (ei = !!ii, Ri) : ei
      }, Ri.clamp = function(ii) {
        return arguments.length ? (ui.clamp(ii), Ri) : ui.clamp()
      }, Ri.unknown = function(ui) {
        return arguments.length ? (ii = ui, Ri) : ii
      }, Ri.copy = function() {
        return dU(ui.domain(), Ui).round(ei).clamp(ui.clamp()).unknown(ii)
      }, Vu.f.apply(Ri, arguments), wu(Ri)
    }

    function sU(ii, ui) {
      let Ui;
      if (void 0 === ui)
        for (const ei of ii) null != ei && (Ui < ei || void 0 === Ui && ei >= ei) && (Ui = ei);
      else {
        let ei = -1;
        for (let Ri of ii) null != (Ri = ui(Ri, ++ei, ii)) && (Ui < Ri || void 0 === Ui && Ri >= Ri) && (Ui = Ri)
      }
      return Ui
    }

    function OU(ii, ui) {
      let Ui;
      if (void 0 === ui)
        for (const ei of ii) null != ei && (Ui > ei || void 0 === Ui && ei >= ei) && (Ui = ei);
      else {
        let ei = -1;
        for (let Ri of ii) null != (Ri = ui(Ri, ++ei, ii)) && (Ui > Ri || void 0 === Ui && Ri >= Ri) && (Ui = Ri)
      }
      return Ui
    }

    function tU() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pi;
      if (ii === Pi) return TU;
      if ("function" !== typeof ii) throw new TypeError("compare is not a function");
      return (ui, Ui) => {
        const ei = ii(ui, Ui);
        return ei || 0 === ei ? ei : (0 === ii(Ui, Ui)) - (0 === ii(ui, ui))
      }
    }

    function TU(ii, ui) {
      return (null == ii || !(ii >= ii)) - (null == ui || !(ui >= ui)) || (ii < ui ? -1 : ii > ui ? 1 : 0)
    }

    function qU(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        Ri = arguments.length > 4 ? arguments[4] : void 0;
      if (ui = Math.floor(ui), Ui = Math.floor(Math.max(0, Ui)), ei = Math.floor(Math.min(ii.length - 1, ei)), !(Ui <= ui && ui <= ei)) return ii;
      for (Ri = void 0 === Ri ? TU : tU(Ri); ei > Ui;) {
        if (ei - Ui > 600) {
          const Wi = ei - Ui + 1,
            mi = ui - Ui + 1,
            li = Math.log(Wi),
            Gi = .5 * Math.exp(2 * li / 3),
            Ii = .5 * Math.sqrt(li * Gi * (Wi - Gi) / Wi) * (mi - Wi / 2 < 0 ? -1 : 1);
          qU(ii, ui, Math.max(Ui, Math.floor(ui - mi * Gi / Wi + Ii)), Math.min(ei, Math.floor(ui + (Wi - mi) * Gi / Wi + Ii)), Ri)
        }
        const Wi = ii[ui];
        let mi = Ui,
          li = ei;
        for (hU(ii, Ui, ui), Ri(ii[ei], Wi) > 0 && hU(ii, Ui, ei); mi < li;) {
          for (hU(ii, mi, li), ++mi, --li; Ri(ii[mi], Wi) < 0;) ++mi;
          for (; Ri(ii[li], Wi) > 0;) --li
        }
        0 === Ri(ii[Ui], Wi) ? hU(ii, Ui, li) : (++li, hU(ii, li, ei)), li <= ui && (Ui = li + 1), ui <= li && (ei = li - 1)
      }
      return ii
    }

    function hU(ii, ui, Ui) {
      const ei = ii[ui];
      ii[ui] = ii[Ui], ii[Ui] = ei
    }

    function gU(ii, ui, Ui) {
      if (ii = Float64Array.from(function*(ii, ui) {
          if (void 0 === ui)
            for (let Ui of ii) null != Ui && (Ui = +Ui) >= Ui && (yield Ui);
          else {
            let Ui = -1;
            for (let ei of ii) null != (ei = ui(ei, ++Ui, ii)) && (ei = +ei) >= ei && (yield ei)
          }
        }(ii, Ui)), (ei = ii.length) && !isNaN(ui = +ui)) {
        if (ui <= 0 || ei < 2) return OU(ii);
        if (ui >= 1) return sU(ii);
        var ei, Ri = (ei - 1) * ui,
          Wi = Math.floor(Ri),
          mi = sU(qU(ii, Wi).subarray(0, Wi + 1));
        return mi + (OU(ii.subarray(Wi + 1)) - mi) * (Ri - Wi)
      }
    }

    function rU(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qi;
      if ((ei = ii.length) && !isNaN(ui = +ui)) {
        if (ui <= 0 || ei < 2) return +Ui(ii[0], 0, ii);
        if (ui >= 1) return +Ui(ii[ei - 1], ei - 1, ii);
        var ei, Ri = (ei - 1) * ui,
          Wi = Math.floor(Ri),
          mi = +Ui(ii[Wi], Wi, ii);
        return mi + (+Ui(ii[Wi + 1], Wi + 1, ii) - mi) * (Ri - Wi)
      }
    }

    function kU() {
      var ii, ui = [],
        Ui = [],
        ei = [];

      function Ri() {
        var ii = 0,
          Ri = Math.max(1, Ui.length);
        for (ei = new Array(Ri - 1); ++ii < Ri;) ei[ii - 1] = rU(ui, ii / Ri);
        return Wi
      }

      function Wi(ui) {
        return null == ui || isNaN(ui = +ui) ? ii : Ui[di(ei, ui)]
      }
      return Wi.invertExtent = function(ii) {
        var Ri = Ui.indexOf(ii);
        return Ri < 0 ? [NaN, NaN] : [Ri > 0 ? ei[Ri - 1] : ui[0], Ri < ei.length ? ei[Ri] : ui[ui.length - 1]]
      }, Wi.domain = function(ii) {
        if (!arguments.length) return ui.slice();
        ui = [];
        for (let Ui of ii) null == Ui || isNaN(Ui = +Ui) || ui.push(Ui);
        return ui.sort(Pi), Ri()
      }, Wi.range = function(ii) {
        return arguments.length ? (Ui = Array.from(ii), Ri()) : Ui.slice()
      }, Wi.unknown = function(ui) {
        return arguments.length ? (ii = ui, Wi) : ii
      }, Wi.quantiles = function() {
        return ei.slice()
      }, Wi.copy = function() {
        return kU().domain(ui).range(Ui).unknown(ii)
      }, Vu.f.apply(Wi, arguments)
    }

    function jU() {
      var ii, ui = 0,
        Ui = 1,
        ei = 1,
        Ri = [.5],
        Wi = [0, 1];

      function mi(ui) {
        return null != ui && ui <= ui ? Wi[di(Ri, ui, 0, ei)] : ii
      }

      function li() {
        var ii = -1;
        for (Ri = new Array(ei); ++ii < ei;) Ri[ii] = ((ii + 1) * Ui - (ii - ei) * ui) / (ei + 1);
        return mi
      }
      return mi.domain = function(ii) {
        return arguments.length ? ([ui, Ui] = ii, ui = +ui, Ui = +Ui, li()) : [ui, Ui]
      }, mi.range = function(ii) {
        return arguments.length ? (ei = (Wi = Array.from(ii)).length - 1, li()) : Wi.slice()
      }, mi.invertExtent = function(ii) {
        var mi = Wi.indexOf(ii);
        return mi < 0 ? [NaN, NaN] : mi < 1 ? [ui, Ri[0]] : mi >= ei ? [Ri[ei - 1], Ui] : [Ri[mi - 1], Ri[mi]]
      }, mi.unknown = function(ui) {
        return arguments.length ? (ii = ui, mi) : mi
      }, mi.thresholds = function() {
        return Ri.slice()
      }, mi.copy = function() {
        return jU().domain([ui, Ui]).range(Wi).unknown(ii)
      }, Vu.f.apply(wu(mi), arguments)
    }

    function nU() {
      var ii, ui = [.5],
        Ui = [0, 1],
        ei = 1;

      function Ri(Ri) {
        return null != Ri && Ri <= Ri ? Ui[di(ui, Ri, 0, ei)] : ii
      }
      return Ri.domain = function(ii) {
        return arguments.length ? (ui = Array.from(ii), ei = Math.min(ui.length, Ui.length - 1), Ri) : ui.slice()
      }, Ri.range = function(ii) {
        return arguments.length ? (Ui = Array.from(ii), ei = Math.min(ui.length, Ui.length - 1), Ri) : Ui.slice()
      }, Ri.invertExtent = function(ii) {
        var ei = Ui.indexOf(ii);
        return [ui[ei - 1], ui[ei]]
      }, Ri.unknown = function(ui) {
        return arguments.length ? (ii = ui, Ri) : ii
      }, Ri.copy = function() {
        return nU().domain(ui).range(Ui).unknown(ii)
      }, Vu.f.apply(Ri, arguments)
    }
    const VU = 1e3,
      HU = 6e4,
      EU = 36e5,
      fU = 864e5,
      NU = 6048e5,
      yU = 2592e6,
      KU = 31536e6,
      cU = new Date,
      oU = new Date;

    function FU(ii, ui, Ui, ei) {
      function Ri(ui) {
        return ii(ui = 0 === arguments.length ? new Date : new Date(+ui)), ui
      }
      return Ri.floor = ui => (ii(ui = new Date(+ui)), ui), Ri.ceil = Ui => (ii(Ui = new Date(Ui - 1)), ui(Ui, 1), ii(Ui), Ui), Ri.round = ii => {
        const ui = Ri(ii),
          Ui = Ri.ceil(ii);
        return ii - ui < Ui - ii ? ui : Ui
      }, Ri.offset = (ii, Ui) => (ui(ii = new Date(+ii), null == Ui ? 1 : Math.floor(Ui)), ii), Ri.range = (Ui, ei, Wi) => {
        const mi = [];
        if (Ui = Ri.ceil(Ui), Wi = null == Wi ? 1 : Math.floor(Wi), !(Ui < ei) || !(Wi > 0)) return mi;
        let li;
        do {
          mi.push(li = new Date(+Ui)), ui(Ui, Wi), ii(Ui)
        } while (li < Ui && Ui < ei);
        return mi
      }, Ri.filter = Ui => FU((ui => {
        if (ui >= ui)
          for (; ii(ui), !Ui(ui);) ui.setTime(ui - 1)
      }), ((ii, ei) => {
        if (ii >= ii)
          if (ei < 0)
            for (; ++ei <= 0;)
              for (; ui(ii, -1), !Ui(ii););
          else
            for (; --ei >= 0;)
              for (; ui(ii, 1), !Ui(ii););
      })), Ui && (Ri.count = (ui, ei) => (cU.setTime(+ui), oU.setTime(+ei), ii(cU), ii(oU), Math.floor(Ui(cU, oU))), Ri.every = ii => (ii = Math.floor(ii), isFinite(ii) && ii > 0 ? ii > 1 ? Ri.filter(ei ? ui => ei(ui) % ii === 0 : ui => Ri.count(0, ui) % ii === 0) : Ri : null)), Ri
    }
    const xU = FU((() => {}), ((ii, ui) => {
      ii.setTime(+ii + ui)
    }), ((ii, ui) => ui - ii));
    xU.every = ii => (ii = Math.floor(ii), isFinite(ii) && ii > 0 ? ii > 1 ? FU((ui => {
      ui.setTime(Math.floor(ui / ii) * ii)
    }), ((ui, Ui) => {
      ui.setTime(+ui + Ui * ii)
    }), ((ui, Ui) => (Ui - ui) / ii)) : xU : null);
    xU.range;
    const aU = FU((ii => {
        ii.setTime(ii - ii.getMilliseconds())
      }), ((ii, ui) => {
        ii.setTime(+ii + ui * VU)
      }), ((ii, ui) => (ui - ii) / VU), (ii => ii.getUTCSeconds())),
      AU = (aU.range, FU((ii => {
        ii.setTime(ii - ii.getMilliseconds() - ii.getSeconds() * VU)
      }), ((ii, ui) => {
        ii.setTime(+ii + ui * HU)
      }), ((ii, ui) => (ui - ii) / HU), (ii => ii.getMinutes()))),
      MU = (AU.range, FU((ii => {
        ii.setUTCSeconds(0, 0)
      }), ((ii, ui) => {
        ii.setTime(+ii + ui * HU)
      }), ((ii, ui) => (ui - ii) / HU), (ii => ii.getUTCMinutes()))),
      bU = (MU.range, FU((ii => {
        ii.setTime(ii - ii.getMilliseconds() - ii.getSeconds() * VU - ii.getMinutes() * HU)
      }), ((ii, ui) => {
        ii.setTime(+ii + ui * EU)
      }), ((ii, ui) => (ui - ii) / EU), (ii => ii.getHours()))),
      JU = (bU.range, FU((ii => {
        ii.setUTCMinutes(0, 0, 0)
      }), ((ii, ui) => {
        ii.setTime(+ii + ui * EU)
      }), ((ii, ui) => (ui - ii) / EU), (ii => ii.getUTCHours()))),
      wU = (JU.range, FU((ii => ii.setHours(0, 0, 0, 0)), ((ii, ui) => ii.setDate(ii.getDate() + ui)), ((ii, ui) => (ui - ii - (ui.getTimezoneOffset() - ii.getTimezoneOffset()) * HU) / fU), (ii => ii.getDate() - 1))),
      BU = (wU.range, FU((ii => {
        ii.setUTCHours(0, 0, 0, 0)
      }), ((ii, ui) => {
        ii.setUTCDate(ii.getUTCDate() + ui)
      }), ((ii, ui) => (ui - ii) / fU), (ii => ii.getUTCDate() - 1))),
      pU = (BU.range, FU((ii => {
        ii.setUTCHours(0, 0, 0, 0)
      }), ((ii, ui) => {
        ii.setUTCDate(ii.getUTCDate() + ui)
      }), ((ii, ui) => (ui - ii) / fU), (ii => Math.floor(ii / fU))));
    pU.range;

    function LU(ii) {
      return FU((ui => {
        ui.setDate(ui.getDate() - (ui.getDay() + 7 - ii) % 7), ui.setHours(0, 0, 0, 0)
      }), ((ii, ui) => {
        ii.setDate(ii.getDate() + 7 * ui)
      }), ((ii, ui) => (ui - ii - (ui.getTimezoneOffset() - ii.getTimezoneOffset()) * HU) / NU))
    }
    const CU = LU(0),
      ie = LU(1),
      ue = LU(2),
      Ue = LU(3),
      ee = LU(4),
      Re = LU(5),
      We = LU(6);
    CU.range, ie.range, ue.range, Ue.range, ee.range, Re.range, We.range;

    function me(ii) {
      return FU((ui => {
        ui.setUTCDate(ui.getUTCDate() - (ui.getUTCDay() + 7 - ii) % 7), ui.setUTCHours(0, 0, 0, 0)
      }), ((ii, ui) => {
        ii.setUTCDate(ii.getUTCDate() + 7 * ui)
      }), ((ii, ui) => (ui - ii) / NU))
    }
    const le = me(0),
      Ge = me(1),
      Ie = me(2),
      ve = me(3),
      Se = me(4),
      Pe = me(5),
      De = me(6),
      Ze = (le.range, Ge.range, Ie.range, ve.range, Se.range, Pe.range, De.range, FU((ii => {
        ii.setDate(1), ii.setHours(0, 0, 0, 0)
      }), ((ii, ui) => {
        ii.setMonth(ii.getMonth() + ui)
      }), ((ii, ui) => ui.getMonth() - ii.getMonth() + 12 * (ui.getFullYear() - ii.getFullYear())), (ii => ii.getMonth()))),
      Xe = (Ze.range, FU((ii => {
        ii.setUTCDate(1), ii.setUTCHours(0, 0, 0, 0)
      }), ((ii, ui) => {
        ii.setUTCMonth(ii.getUTCMonth() + ui)
      }), ((ii, ui) => ui.getUTCMonth() - ii.getUTCMonth() + 12 * (ui.getUTCFullYear() - ii.getUTCFullYear())), (ii => ii.getUTCMonth()))),
      Qe = (Xe.range, FU((ii => {
        ii.setMonth(0, 1), ii.setHours(0, 0, 0, 0)
      }), ((ii, ui) => {
        ii.setFullYear(ii.getFullYear() + ui)
      }), ((ii, ui) => ui.getFullYear() - ii.getFullYear()), (ii => ii.getFullYear())));
    Qe.every = ii => isFinite(ii = Math.floor(ii)) && ii > 0 ? FU((ui => {
      ui.setFullYear(Math.floor(ui.getFullYear() / ii) * ii), ui.setMonth(0, 1), ui.setHours(0, 0, 0, 0)
    }), ((ui, Ui) => {
      ui.setFullYear(ui.getFullYear() + Ui * ii)
    })) : null;
    Qe.range;
    const ze = FU((ii => {
      ii.setUTCMonth(0, 1), ii.setUTCHours(0, 0, 0, 0)
    }), ((ii, ui) => {
      ii.setUTCFullYear(ii.getUTCFullYear() + ui)
    }), ((ii, ui) => ui.getUTCFullYear() - ii.getUTCFullYear()), (ii => ii.getUTCFullYear()));
    ze.every = ii => isFinite(ii = Math.floor(ii)) && ii > 0 ? FU((ui => {
      ui.setUTCFullYear(Math.floor(ui.getUTCFullYear() / ii) * ii), ui.setUTCMonth(0, 1), ui.setUTCHours(0, 0, 0, 0)
    }), ((ui, Ui) => {
      ui.setUTCFullYear(ui.getUTCFullYear() + Ui * ii)
    })) : null;
    ze.range;

    function Ye(ii, ui, Ui, ei, Ri, Wi) {
      const mi = [
        [aU, 1, VU],
        [aU, 5, 5e3],
        [aU, 15, 15e3],
        [aU, 30, 3e4],
        [Wi, 1, HU],
        [Wi, 5, 3e5],
        [Wi, 15, 9e5],
        [Wi, 30, 18e5],
        [Ri, 1, EU],
        [Ri, 3, 108e5],
        [Ri, 6, 216e5],
        [Ri, 12, 432e5],
        [ei, 1, fU],
        [ei, 2, 1728e5],
        [Ui, 1, NU],
        [ui, 1, yU],
        [ui, 3, 7776e6],
        [ii, 1, KU]
      ];

      function li(ui, Ui, ei) {
        const Ri = Math.abs(Ui - ui) / ei,
          Wi = Zi((ii => {
            let [, , ui] = ii;
            return ui
          })).right(mi, Ri);
        if (Wi === mi.length) return ii.every(Si(ui / KU, Ui / KU, ei));
        if (0 === Wi) return xU.every(Math.max(Si(ui, Ui, ei), 1));
        const [li, Gi] = mi[Ri / mi[Wi - 1][2] < mi[Wi][2] / Ri ? Wi - 1 : Wi];
        return li.every(Gi)
      }
      return [function(ii, ui, Ui) {
        const ei = ui < ii;
        ei && ([ii, ui] = [ui, ii]);
        const Ri = Ui && "function" === typeof Ui.range ? Ui : li(ii, ui, Ui),
          Wi = Ri ? Ri.range(ii, +ui + 1) : [];
        return ei ? Wi.reverse() : Wi
      }, li]
    }
    const [de, se] = Ye(ze, Xe, le, pU, JU, MU), [Oe, te] = Ye(Qe, Ze, CU, wU, bU, AU);

    function Te(ii) {
      if (0 <= ii.y && ii.y < 100) {
        var ui = new Date(-1, ii.m, ii.d, ii.H, ii.M, ii.S, ii.L);
        return ui.setFullYear(ii.y), ui
      }
      return new Date(ii.y, ii.m, ii.d, ii.H, ii.M, ii.S, ii.L)
    }

    function qe(ii) {
      if (0 <= ii.y && ii.y < 100) {
        var ui = new Date(Date.UTC(-1, ii.m, ii.d, ii.H, ii.M, ii.S, ii.L));
        return ui.setUTCFullYear(ii.y), ui
      }
      return new Date(Date.UTC(ii.y, ii.m, ii.d, ii.H, ii.M, ii.S, ii.L))
    }

    function he(ii, ui, Ui) {
      return {
        y: ii,
        m: ui,
        d: Ui,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var ge, re, ke, je = {
        "-": "",
        _: " ",
        0: "0"
      },
      ne = /^\s*\d+/,
      Ve = /^%/,
      He = /[\\^$*+?|[\]().{}]/g;

    function Ee(ii, ui, Ui) {
      var ei = ii < 0 ? "-" : "",
        Ri = (ei ? -ii : ii) + "",
        Wi = Ri.length;
      return ei + (Wi < Ui ? new Array(Ui - Wi + 1).join(ui) + Ri : Ri)
    }

    function fe(ii) {
      return ii.replace(He, "\\$&")
    }

    function Ne(ii) {
      return new RegExp("^(?:" + ii.map(fe).join("|") + ")", "i")
    }

    function ye(ii) {
      return new Map(ii.map(((ii, ui) => [ii.toLowerCase(), ui])))
    }

    function Ke(ii, ui, Ui) {
      var ei = ne.exec(ui.slice(Ui, Ui + 1));
      return ei ? (ii.w = +ei[0], Ui + ei[0].length) : -1
    }

    function ce(ii, ui, Ui) {
      var ei = ne.exec(ui.slice(Ui, Ui + 1));
      return ei ? (ii.u = +ei[0], Ui + ei[0].length) : -1
    }

    function oe(ii, ui, Ui) {
      var ei = ne.exec(ui.slice(Ui, Ui + 2));
      return ei ? (ii.U = +ei[0], Ui + ei[0].length) : -1
    }

    function Fe(ii, ui, Ui) {
      var ei = ne.exec(ui.slice(Ui, Ui + 2));
      return ei ? (ii.V = +ei[0], Ui + ei[0].length) : -1
    }

    function xe(ii, ui, Ui) {
      var ei = ne.exec(ui.slice(Ui, Ui + 2));
      return ei ? (ii.W = +ei[0], Ui + ei[0].length) : -1
    }

    function ae(ii, ui, Ui) {
      var ei = ne.exec(ui.slice(Ui, Ui + 4));
      return ei ? (ii.y = +ei[0], Ui + ei[0].length) : -1
    }

    function Ae(ii, ui, Ui) {
      var ei = ne.exec(ui.slice(Ui, Ui + 2));
      return ei ? (ii.y = +ei[0] + (+ei[0] > 68 ? 1900 : 2e3), Ui + ei[0].length) : -1
    }

    function Me(ii, ui, Ui) {
      var ei = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(ui.slice(Ui, Ui + 6));
      return ei ? (ii.Z = ei[1] ? 0 : -(ei[2] + (ei[3] || "00")), Ui + ei[0].length) : -1
    }

    function be(ii, ui, Ui) {
      var ei = ne.exec(ui.slice(Ui, Ui + 1));
      return ei ? (ii.q = 3 * ei[0] - 3, Ui + ei[0].length) : -1
    }

    function Je(ii, ui, Ui) {
      var ei = ne.exec(ui.slice(Ui, Ui + 2));
      return ei ? (ii.m = ei[0] - 1, Ui + ei[0].length) : -1
    }

    function we(ii, ui, Ui) {
      var ei = ne.exec(ui.slice(Ui, Ui + 2));
      return ei ? (ii.d = +ei[0], Ui + ei[0].length) : -1
    }

    function Be(ii, ui, Ui) {
      var ei = ne.exec(ui.slice(Ui, Ui + 3));
      return ei ? (ii.m = 0, ii.d = +ei[0], Ui + ei[0].length) : -1
    }

    function pe(ii, ui, Ui) {
      var ei = ne.exec(ui.slice(Ui, Ui + 2));
      return ei ? (ii.H = +ei[0], Ui + ei[0].length) : -1
    }

    function Le(ii, ui, Ui) {
      var ei = ne.exec(ui.slice(Ui, Ui + 2));
      return ei ? (ii.M = +ei[0], Ui + ei[0].length) : -1
    }

    function Ce(ii, ui, Ui) {
      var ei = ne.exec(ui.slice(Ui, Ui + 2));
      return ei ? (ii.S = +ei[0], Ui + ei[0].length) : -1
    }

    function iR(ii, ui, Ui) {
      var ei = ne.exec(ui.slice(Ui, Ui + 3));
      return ei ? (ii.L = +ei[0], Ui + ei[0].length) : -1
    }

    function uR(ii, ui, Ui) {
      var ei = ne.exec(ui.slice(Ui, Ui + 6));
      return ei ? (ii.L = Math.floor(ei[0] / 1e3), Ui + ei[0].length) : -1
    }

    function UR(ii, ui, Ui) {
      var ei = Ve.exec(ui.slice(Ui, Ui + 1));
      return ei ? Ui + ei[0].length : -1
    }

    function eR(ii, ui, Ui) {
      var ei = ne.exec(ui.slice(Ui));
      return ei ? (ii.Q = +ei[0], Ui + ei[0].length) : -1
    }

    function RR(ii, ui, Ui) {
      var ei = ne.exec(ui.slice(Ui));
      return ei ? (ii.s = +ei[0], Ui + ei[0].length) : -1
    }

    function WR(ii, ui) {
      return Ee(ii.getDate(), ui, 2)
    }

    function mR(ii, ui) {
      return Ee(ii.getHours(), ui, 2)
    }

    function lR(ii, ui) {
      return Ee(ii.getHours() % 12 || 12, ui, 2)
    }

    function GR(ii, ui) {
      return Ee(1 + wU.count(Qe(ii), ii), ui, 3)
    }

    function IR(ii, ui) {
      return Ee(ii.getMilliseconds(), ui, 3)
    }

    function vR(ii, ui) {
      return IR(ii, ui) + "000"
    }

    function SR(ii, ui) {
      return Ee(ii.getMonth() + 1, ui, 2)
    }

    function PR(ii, ui) {
      return Ee(ii.getMinutes(), ui, 2)
    }

    function DR(ii, ui) {
      return Ee(ii.getSeconds(), ui, 2)
    }

    function ZR(ii) {
      var ui = ii.getDay();
      return 0 === ui ? 7 : ui
    }

    function XR(ii, ui) {
      return Ee(CU.count(Qe(ii) - 1, ii), ui, 2)
    }

    function QR(ii) {
      var ui = ii.getDay();
      return ui >= 4 || 0 === ui ? ee(ii) : ee.ceil(ii)
    }

    function zR(ii, ui) {
      return ii = QR(ii), Ee(ee.count(Qe(ii), ii) + (4 === Qe(ii).getDay()), ui, 2)
    }

    function YR(ii) {
      return ii.getDay()
    }

    function dR(ii, ui) {
      return Ee(ie.count(Qe(ii) - 1, ii), ui, 2)
    }

    function sR(ii, ui) {
      return Ee(ii.getFullYear() % 100, ui, 2)
    }

    function OR(ii, ui) {
      return Ee((ii = QR(ii)).getFullYear() % 100, ui, 2)
    }

    function tR(ii, ui) {
      return Ee(ii.getFullYear() % 1e4, ui, 4)
    }

    function TR(ii, ui) {
      var Ui = ii.getDay();
      return Ee((ii = Ui >= 4 || 0 === Ui ? ee(ii) : ee.ceil(ii)).getFullYear() % 1e4, ui, 4)
    }

    function qR(ii) {
      var ui = ii.getTimezoneOffset();
      return (ui > 0 ? "-" : (ui *= -1, "+")) + Ee(ui / 60 | 0, "0", 2) + Ee(ui % 60, "0", 2)
    }

    function hR(ii, ui) {
      return Ee(ii.getUTCDate(), ui, 2)
    }

    function gR(ii, ui) {
      return Ee(ii.getUTCHours(), ui, 2)
    }

    function rR(ii, ui) {
      return Ee(ii.getUTCHours() % 12 || 12, ui, 2)
    }

    function kR(ii, ui) {
      return Ee(1 + BU.count(ze(ii), ii), ui, 3)
    }

    function jR(ii, ui) {
      return Ee(ii.getUTCMilliseconds(), ui, 3)
    }

    function nR(ii, ui) {
      return jR(ii, ui) + "000"
    }

    function VR(ii, ui) {
      return Ee(ii.getUTCMonth() + 1, ui, 2)
    }

    function HR(ii, ui) {
      return Ee(ii.getUTCMinutes(), ui, 2)
    }

    function ER(ii, ui) {
      return Ee(ii.getUTCSeconds(), ui, 2)
    }

    function fR(ii) {
      var ui = ii.getUTCDay();
      return 0 === ui ? 7 : ui
    }

    function NR(ii, ui) {
      return Ee(le.count(ze(ii) - 1, ii), ui, 2)
    }

    function yR(ii) {
      var ui = ii.getUTCDay();
      return ui >= 4 || 0 === ui ? Se(ii) : Se.ceil(ii)
    }

    function KR(ii, ui) {
      return ii = yR(ii), Ee(Se.count(ze(ii), ii) + (4 === ze(ii).getUTCDay()), ui, 2)
    }

    function cR(ii) {
      return ii.getUTCDay()
    }

    function oR(ii, ui) {
      return Ee(Ge.count(ze(ii) - 1, ii), ui, 2)
    }

    function FR(ii, ui) {
      return Ee(ii.getUTCFullYear() % 100, ui, 2)
    }

    function xR(ii, ui) {
      return Ee((ii = yR(ii)).getUTCFullYear() % 100, ui, 2)
    }

    function aR(ii, ui) {
      return Ee(ii.getUTCFullYear() % 1e4, ui, 4)
    }

    function AR(ii, ui) {
      var Ui = ii.getUTCDay();
      return Ee((ii = Ui >= 4 || 0 === Ui ? Se(ii) : Se.ceil(ii)).getUTCFullYear() % 1e4, ui, 4)
    }

    function MR() {
      return "+0000"
    }

    function bR() {
      return "%"
    }

    function JR(ii) {
      return +ii
    }

    function wR(ii) {
      return Math.floor(+ii / 1e3)
    }

    function BR(ii) {
      return new Date(ii)
    }

    function pR(ii) {
      return ii instanceof Date ? +ii : +new Date(+ii)
    }

    function LR(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii) {
      var vi = ju(),
        Si = vi.invert,
        Pi = vi.domain,
        Di = Ii(".%L"),
        Zi = Ii(":%S"),
        Xi = Ii("%I:%M"),
        Qi = Ii("%I %p"),
        zi = Ii("%a %d"),
        Yi = Ii("%b %d"),
        di = Ii("%B"),
        si = Ii("%Y");

      function Oi(ii) {
        return (Gi(ii) < ii ? Di : li(ii) < ii ? Zi : mi(ii) < ii ? Xi : Wi(ii) < ii ? Qi : ei(ii) < ii ? Ri(ii) < ii ? zi : Yi : Ui(ii) < ii ? di : si)(ii)
      }
      return vi.invert = function(ii) {
        return new Date(Si(ii))
      }, vi.domain = function(ii) {
        return arguments.length ? Pi(Array.from(ii, pR)) : Pi().map(BR)
      }, vi.ticks = function(ui) {
        var Ui = Pi();
        return ii(Ui[0], Ui[Ui.length - 1], null == ui ? 10 : ui)
      }, vi.tickFormat = function(ii, ui) {
        return null == ui ? Oi : Ii(ui)
      }, vi.nice = function(ii) {
        var Ui = Pi();
        return ii && "function" === typeof ii.range || (ii = ui(Ui[0], Ui[Ui.length - 1], null == ii ? 10 : ii)), ii ? Pi(Lu(Ui, ii)) : vi
      }, vi.copy = function() {
        return ru(vi, LR(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii))
      }, vi
    }

    function CR() {
      return Vu.f.apply(LR(Oe, te, Qe, Ze, CU, wU, bU, AU, aU, re).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function iW() {
      return Vu.f.apply(LR(de, se, ze, Xe, le, BU, JU, MU, aU, ke).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function uW() {
      var ii, ui, Ui, ei, Ri, Wi = 0,
        mi = 1,
        li = Tu,
        Gi = !1;

      function Ii(ui) {
        return null == ui || isNaN(ui = +ui) ? Ri : li(0 === Ui ? .5 : (ui = (ei(ui) - ii) * Ui, Gi ? Math.max(0, Math.min(1, ui)) : ui))
      }

      function vi(ii) {
        return function(ui) {
          var Ui, ei;
          return arguments.length ? ([Ui, ei] = ui, li = ii(Ui, ei), Ii) : [li(0), li(1)]
        }
      }
      return Ii.domain = function(Ri) {
          return arguments.length ? ([Wi, mi] = Ri, ii = ei(Wi = +Wi), ui = ei(mi = +mi), Ui = ii === ui ? 0 : 1 / (ui - ii), Ii) : [Wi, mi]
        }, Ii.clamp = function(ii) {
          return arguments.length ? (Gi = !!ii, Ii) : Gi
        }, Ii.interpolator = function(ii) {
          return arguments.length ? (li = ii, Ii) : li
        }, Ii.range = vi(du), Ii.rangeRound = vi(su), Ii.unknown = function(ii) {
          return arguments.length ? (Ri = ii, Ii) : Ri
        },
        function(Ri) {
          return ei = Ri, ii = Ri(Wi), ui = Ri(mi), Ui = ii === ui ? 0 : 1 / (ui - ii), Ii
        }
    }

    function UW(ii, ui) {
      return ui.domain(ii.domain()).interpolator(ii.interpolator()).clamp(ii.clamp()).unknown(ii.unknown())
    }

    function eW() {
      var ii = wu(uW()(Tu));
      return ii.copy = function() {
        return UW(ii, eW())
      }, Vu.d.apply(ii, arguments)
    }

    function RW() {
      var ii = WU(uW()).domain([1, 10]);
      return ii.copy = function() {
        return UW(ii, RW()).base(ii.base())
      }, Vu.d.apply(ii, arguments)
    }

    function WW() {
      var ii = IU(uW());
      return ii.copy = function() {
        return UW(ii, WW()).constant(ii.constant())
      }, Vu.d.apply(ii, arguments)
    }

    function mW() {
      var ii = XU(uW());
      return ii.copy = function() {
        return UW(ii, mW()).exponent(ii.exponent())
      }, Vu.d.apply(ii, arguments)
    }

    function lW() {
      return mW.apply(null, arguments).exponent(.5)
    }

    function GW() {
      var ii = [],
        ui = Tu;

      function Ui(Ui) {
        if (null != Ui && !isNaN(Ui = +Ui)) return ui((di(ii, Ui, 1) - 1) / (ii.length - 1))
      }
      return Ui.domain = function(ui) {
        if (!arguments.length) return ii.slice();
        ii = [];
        for (let Ui of ui) null == Ui || isNaN(Ui = +Ui) || ii.push(Ui);
        return ii.sort(Pi), Ui
      }, Ui.interpolator = function(ii) {
        return arguments.length ? (ui = ii, Ui) : ui
      }, Ui.range = function() {
        return ii.map(((Ui, ei) => ui(ei / (ii.length - 1))))
      }, Ui.quantiles = function(ui) {
        return Array.from({
          length: ui + 1
        }, ((Ui, ei) => gU(ii, ei / ui)))
      }, Ui.copy = function() {
        return GW(ui).domain(ii)
      }, Vu.d.apply(Ui, arguments)
    }

    function IW() {
      var ii, ui, Ui, ei, Ri, Wi, mi, li = 0,
        Gi = .5,
        Ii = 1,
        vi = 1,
        Si = Tu,
        Pi = !1;

      function Di(ii) {
        return isNaN(ii = +ii) ? mi : (ii = .5 + ((ii = +Wi(ii)) - ui) * (vi * ii < vi * ui ? ei : Ri), Si(Pi ? Math.max(0, Math.min(1, ii)) : ii))
      }

      function Zi(ii) {
        return function(ui) {
          var Ui, ei, Ri;
          return arguments.length ? ([Ui, ei, Ri] = ui, Si = function(ii, ui) {
            void 0 === ui && (ui = ii, ii = du);
            for (var Ui = 0, ei = ui.length - 1, Ri = ui[0], Wi = new Array(ei < 0 ? 0 : ei); Ui < ei;) Wi[Ui] = ii(Ri, Ri = ui[++Ui]);
            return function(ii) {
              var ui = Math.max(0, Math.min(ei - 1, Math.floor(ii *= ei)));
              return Wi[ui](ii - ui)
            }
          }(ii, [Ui, ei, Ri]), Di) : [Si(0), Si(.5), Si(1)]
        }
      }
      return Di.domain = function(mi) {
          return arguments.length ? ([li, Gi, Ii] = mi, ii = Wi(li = +li), ui = Wi(Gi = +Gi), Ui = Wi(Ii = +Ii), ei = ii === ui ? 0 : .5 / (ui - ii), Ri = ui === Ui ? 0 : .5 / (Ui - ui), vi = ui < ii ? -1 : 1, Di) : [li, Gi, Ii]
        }, Di.clamp = function(ii) {
          return arguments.length ? (Pi = !!ii, Di) : Pi
        }, Di.interpolator = function(ii) {
          return arguments.length ? (Si = ii, Di) : Si
        }, Di.range = Zi(du), Di.rangeRound = Zi(su), Di.unknown = function(ii) {
          return arguments.length ? (mi = ii, Di) : mi
        },
        function(mi) {
          return Wi = mi, ii = mi(li), ui = mi(Gi), Ui = mi(Ii), ei = ii === ui ? 0 : .5 / (ui - ii), Ri = ui === Ui ? 0 : .5 / (Ui - ui), vi = ui < ii ? -1 : 1, Di
        }
    }

    function vW() {
      var ii = wu(IW()(Tu));
      return ii.copy = function() {
        return UW(ii, vW())
      }, Vu.d.apply(ii, arguments)
    }

    function SW() {
      var ii = WU(IW()).domain([.1, 1, 10]);
      return ii.copy = function() {
        return UW(ii, SW()).base(ii.base())
      }, Vu.d.apply(ii, arguments)
    }

    function PW() {
      var ii = IU(IW());
      return ii.copy = function() {
        return UW(ii, PW()).constant(ii.constant())
      }, Vu.d.apply(ii, arguments)
    }

    function DW() {
      var ii = XU(IW());
      return ii.copy = function() {
        return UW(ii, DW()).exponent(ii.exponent())
      }, Vu.d.apply(ii, arguments)
    }

    function ZW() {
      return DW.apply(null, arguments).exponent(.5)
    }

    function XW(ii, ui) {
      if ((Ri = ii.length) > 1)
        for (var Ui, ei, Ri, Wi = 1, mi = ii[ui[0]], li = mi.length; Wi < Ri; ++Wi)
          for (ei = mi, mi = ii[ui[Wi]], Ui = 0; Ui < li; ++Ui) mi[Ui][1] += mi[Ui][0] = isNaN(ei[Ui][1]) ? ei[Ui][0] : ei[Ui][1]
    }! function(ii) {
      ge = function(ii) {
        var ui = ii.dateTime,
          Ui = ii.date,
          ei = ii.time,
          Ri = ii.periods,
          Wi = ii.days,
          mi = ii.shortDays,
          li = ii.months,
          Gi = ii.shortMonths,
          Ii = Ne(Ri),
          vi = ye(Ri),
          Si = Ne(Wi),
          Pi = ye(Wi),
          Di = Ne(mi),
          Zi = ye(mi),
          Xi = Ne(li),
          Qi = ye(li),
          zi = Ne(Gi),
          Yi = ye(Gi),
          di = {
            a: function(ii) {
              return mi[ii.getDay()]
            },
            A: function(ii) {
              return Wi[ii.getDay()]
            },
            b: function(ii) {
              return Gi[ii.getMonth()]
            },
            B: function(ii) {
              return li[ii.getMonth()]
            },
            c: null,
            d: WR,
            e: WR,
            f: vR,
            g: OR,
            G: TR,
            H: mR,
            I: lR,
            j: GR,
            L: IR,
            m: SR,
            M: PR,
            p: function(ii) {
              return Ri[+(ii.getHours() >= 12)]
            },
            q: function(ii) {
              return 1 + ~~(ii.getMonth() / 3)
            },
            Q: JR,
            s: wR,
            S: DR,
            u: ZR,
            U: XR,
            V: zR,
            w: YR,
            W: dR,
            x: null,
            X: null,
            y: sR,
            Y: tR,
            Z: qR,
            "%": bR
          },
          si = {
            a: function(ii) {
              return mi[ii.getUTCDay()]
            },
            A: function(ii) {
              return Wi[ii.getUTCDay()]
            },
            b: function(ii) {
              return Gi[ii.getUTCMonth()]
            },
            B: function(ii) {
              return li[ii.getUTCMonth()]
            },
            c: null,
            d: hR,
            e: hR,
            f: nR,
            g: xR,
            G: AR,
            H: gR,
            I: rR,
            j: kR,
            L: jR,
            m: VR,
            M: HR,
            p: function(ii) {
              return Ri[+(ii.getUTCHours() >= 12)]
            },
            q: function(ii) {
              return 1 + ~~(ii.getUTCMonth() / 3)
            },
            Q: JR,
            s: wR,
            S: ER,
            u: fR,
            U: NR,
            V: KR,
            w: cR,
            W: oR,
            x: null,
            X: null,
            y: FR,
            Y: aR,
            Z: MR,
            "%": bR
          },
          Oi = {
            a: function(ii, ui, Ui) {
              var ei = Di.exec(ui.slice(Ui));
              return ei ? (ii.w = Zi.get(ei[0].toLowerCase()), Ui + ei[0].length) : -1
            },
            A: function(ii, ui, Ui) {
              var ei = Si.exec(ui.slice(Ui));
              return ei ? (ii.w = Pi.get(ei[0].toLowerCase()), Ui + ei[0].length) : -1
            },
            b: function(ii, ui, Ui) {
              var ei = zi.exec(ui.slice(Ui));
              return ei ? (ii.m = Yi.get(ei[0].toLowerCase()), Ui + ei[0].length) : -1
            },
            B: function(ii, ui, Ui) {
              var ei = Xi.exec(ui.slice(Ui));
              return ei ? (ii.m = Qi.get(ei[0].toLowerCase()), Ui + ei[0].length) : -1
            },
            c: function(ii, Ui, ei) {
              return qi(ii, ui, Ui, ei)
            },
            d: we,
            e: we,
            f: uR,
            g: Ae,
            G: ae,
            H: pe,
            I: pe,
            j: Be,
            L: iR,
            m: Je,
            M: Le,
            p: function(ii, ui, Ui) {
              var ei = Ii.exec(ui.slice(Ui));
              return ei ? (ii.p = vi.get(ei[0].toLowerCase()), Ui + ei[0].length) : -1
            },
            q: be,
            Q: eR,
            s: RR,
            S: Ce,
            u: ce,
            U: oe,
            V: Fe,
            w: Ke,
            W: xe,
            x: function(ii, ui, ei) {
              return qi(ii, Ui, ui, ei)
            },
            X: function(ii, ui, Ui) {
              return qi(ii, ei, ui, Ui)
            },
            y: Ae,
            Y: ae,
            Z: Me,
            "%": UR
          };

        function ti(ii, ui) {
          return function(Ui) {
            var ei, Ri, Wi, mi = [],
              li = -1,
              Gi = 0,
              Ii = ii.length;
            for (Ui instanceof Date || (Ui = new Date(+Ui)); ++li < Ii;) 37 === ii.charCodeAt(li) && (mi.push(ii.slice(Gi, li)), null != (Ri = je[ei = ii.charAt(++li)]) ? ei = ii.charAt(++li) : Ri = "e" === ei ? " " : "0", (Wi = ui[ei]) && (ei = Wi(Ui, Ri)), mi.push(ei), Gi = li + 1);
            return mi.push(ii.slice(Gi, li)), mi.join("")
          }
        }

        function Ti(ii, ui) {
          return function(Ui) {
            var ei, Ri, Wi = he(1900, void 0, 1);
            if (qi(Wi, ii, Ui += "", 0) != Ui.length) return null;
            if ("Q" in Wi) return new Date(Wi.Q);
            if ("s" in Wi) return new Date(1e3 * Wi.s + ("L" in Wi ? Wi.L : 0));
            if (ui && !("Z" in Wi) && (Wi.Z = 0), "p" in Wi && (Wi.H = Wi.H % 12 + 12 * Wi.p), void 0 === Wi.m && (Wi.m = "q" in Wi ? Wi.q : 0), "V" in Wi) {
              if (Wi.V < 1 || Wi.V > 53) return null;
              "w" in Wi || (Wi.w = 1), "Z" in Wi ? (Ri = (ei = qe(he(Wi.y, 0, 1))).getUTCDay(), ei = Ri > 4 || 0 === Ri ? Ge.ceil(ei) : Ge(ei), ei = BU.offset(ei, 7 * (Wi.V - 1)), Wi.y = ei.getUTCFullYear(), Wi.m = ei.getUTCMonth(), Wi.d = ei.getUTCDate() + (Wi.w + 6) % 7) : (Ri = (ei = Te(he(Wi.y, 0, 1))).getDay(), ei = Ri > 4 || 0 === Ri ? ie.ceil(ei) : ie(ei), ei = wU.offset(ei, 7 * (Wi.V - 1)), Wi.y = ei.getFullYear(), Wi.m = ei.getMonth(), Wi.d = ei.getDate() + (Wi.w + 6) % 7)
            } else("W" in Wi || "U" in Wi) && ("w" in Wi || (Wi.w = "u" in Wi ? Wi.u % 7 : "W" in Wi ? 1 : 0), Ri = "Z" in Wi ? qe(he(Wi.y, 0, 1)).getUTCDay() : Te(he(Wi.y, 0, 1)).getDay(), Wi.m = 0, Wi.d = "W" in Wi ? (Wi.w + 6) % 7 + 7 * Wi.W - (Ri + 5) % 7 : Wi.w + 7 * Wi.U - (Ri + 6) % 7);
            return "Z" in Wi ? (Wi.H += Wi.Z / 100 | 0, Wi.M += Wi.Z % 100, qe(Wi)) : Te(Wi)
          }
        }

        function qi(ii, ui, Ui, ei) {
          for (var Ri, Wi, mi = 0, li = ui.length, Gi = Ui.length; mi < li;) {
            if (ei >= Gi) return -1;
            if (37 === (Ri = ui.charCodeAt(mi++))) {
              if (Ri = ui.charAt(mi++), !(Wi = Oi[Ri in je ? ui.charAt(mi++) : Ri]) || (ei = Wi(ii, Ui, ei)) < 0) return -1
            } else if (Ri != Ui.charCodeAt(ei++)) return -1
          }
          return ei
        }
        return di.x = ti(Ui, di), di.X = ti(ei, di), di.c = ti(ui, di), si.x = ti(Ui, si), si.X = ti(ei, si), si.c = ti(ui, si), {
          format: function(ii) {
            var ui = ti(ii += "", di);
            return ui.toString = function() {
              return ii
            }, ui
          },
          parse: function(ii) {
            var ui = Ti(ii += "", !1);
            return ui.toString = function() {
              return ii
            }, ui
          },
          utcFormat: function(ii) {
            var ui = ti(ii += "", si);
            return ui.toString = function() {
              return ii
            }, ui
          },
          utcParse: function(ii) {
            var ui = Ti(ii += "", !0);
            return ui.toString = function() {
              return ii
            }, ui
          }
        }
      }(ii), re = ge.format, ge.parse, ke = ge.utcFormat, ge.utcParse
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
    var QW = Ui(9556),
      zW = Ui(9424);

    function YW(ii) {
      for (var ui = ii.length, Ui = new Array(ui); --ui >= 0;) Ui[ui] = ui;
      return Ui
    }

    function dW(ii, ui) {
      return ii[ui]
    }

    function sW(ii) {
      const ui = [];
      return ui.key = ii, ui
    }
    var OW = Ui(9492),
      tW = Ui.n(OW),
      TW = Ui(9514),
      qW = Ui.n(TW),
      hW = Ui(8760),
      gW = Ui.n(hW),
      rW = Ui(8590),
      kW = Ui.n(rW),
      jW = Ui(8506),
      nW = Ui.n(jW),
      VW = Ui(8528),
      HW = Ui.n(VW),
      EW = Ui(9524),
      fW = Ui.n(EW),
      NW = Ui(8515),
      yW = Ui.n(NW),
      KW = Ui(9376),
      cW = Ui.n(KW),
      oW = Ui(9533),
      FW = Ui.n(oW),
      xW = Ui(8855),
      aW = Ui.n(xW),
      AW = Ui(9542),
      MW = Ui.n(AW);

    function bW(ii) {
      return function(ii) {
        if (Array.isArray(ii)) return JW(ii)
      }(ii) || function(ii) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(ii)) return Array.from(ii)
      }(ii) || function(ii, ui) {
        if (!ii) return;
        if ("string" === typeof ii) return JW(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        "Object" === Ui && ii.constructor && (Ui = ii.constructor.name);
        if ("Map" === Ui || "Set" === Ui) return Array.from(ii);
        if ("Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui)) return JW(ii, ui)
      }(ii) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function JW(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }
    var wW = function(ii) {
        return ii
      },
      BW = {
        "@@functional/placeholder": !0
      },
      pW = function(ii) {
        return ii === BW
      },
      LW = function(ii) {
        return function ui() {
          return 0 === arguments.length || 1 === arguments.length && pW(arguments.length <= 0 ? void 0 : arguments[0]) ? ui : ii.apply(void 0, arguments)
        }
      },
      CW = function ii(ui, Ui) {
        return 1 === ui ? Ui : LW((function() {
          for (var ei = arguments.length, Ri = new Array(ei), Wi = 0; Wi < ei; Wi++) Ri[Wi] = arguments[Wi];
          var mi = Ri.filter((function(ii) {
            return ii !== BW
          })).length;
          return mi >= ui ? Ui.apply(void 0, Ri) : ii(ui - mi, LW((function() {
            for (var ii = arguments.length, ui = new Array(ii), ei = 0; ei < ii; ei++) ui[ei] = arguments[ei];
            var Wi = Ri.map((function(ii) {
              return pW(ii) ? ui.shift() : ii
            }));
            return Ui.apply(void 0, bW(Wi).concat(ui))
          })))
        }))
      },
      im = function(ii) {
        return CW(ii.length, ii)
      },
      um = function(ii, ui) {
        for (var Ui = [], ei = ii; ei < ui; ++ei) Ui[ei - ii] = ei;
        return Ui
      },
      Um = im((function(ii, ui) {
        return Array.isArray(ui) ? ui.map(ii) : Object.keys(ui).map((function(ii) {
          return ui[ii]
        })).map(ii)
      })),
      em = function() {
        for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
        if (!ui.length) return wW;
        var ei = ui.reverse(),
          Ri = ei[0],
          Wi = ei.slice(1);
        return function() {
          return Wi.reduce((function(ii, ui) {
            return ui(ii)
          }), Ri.apply(void 0, arguments))
        }
      },
      Rm = function(ii) {
        return Array.isArray(ii) ? ii.reverse() : ii.split("").reverse.join("")
      },
      Wm = function(ii) {
        var ui = null,
          Ui = null;
        return function() {
          for (var ei = arguments.length, Ri = new Array(ei), Wi = 0; Wi < ei; Wi++) Ri[Wi] = arguments[Wi];
          return ui && Ri.every((function(ii, Ui) {
            return ii === ui[Ui]
          })) ? Ui : (ui = Ri, Ui = ii.apply(void 0, Ri))
        }
      };
    const mm = {
      rangeStep: function(ii, ui, Ui) {
        for (var ei = new(MW())(ii), Ri = 0, Wi = []; ei.lt(ui) && Ri < 1e5;) Wi.push(ei.toNumber()), ei = ei.add(Ui), Ri++;
        return Wi
      },
      getDigitCount: function(ii) {
        return 0 === ii ? 1 : Math.floor(new(MW())(ii).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: im((function(ii, ui, Ui) {
        var ei = +ii;
        return ei + Ui * (+ui - ei)
      })),
      uninterpolateNumber: im((function(ii, ui, Ui) {
        var ei = ui - +ii;
        return (Ui - ii) / (ei = ei || 1 / 0)
      })),
      uninterpolateTruncation: im((function(ii, ui, Ui) {
        var ei = ui - +ii;
        return ei = ei || 1 / 0, Math.max(0, Math.min(1, (Ui - ii) / ei))
      }))
    };

    function lm(ii) {
      return function(ii) {
        if (Array.isArray(ii)) return Sm(ii)
      }(ii) || function(ii) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(ii)) return Array.from(ii)
      }(ii) || Im(ii) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Gm(ii, ui) {
      return function(ii) {
        if (Array.isArray(ii)) return ii
      }(ii) || function(ii, ui) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(ii))) return;
        var Ui = [],
          ei = !0,
          Ri = !1,
          Wi = void 0;
        try {
          for (var mi, li = ii[Symbol.iterator](); !(ei = (mi = li.next()).done) && (Ui.push(mi.value), !ui || Ui.length !== ui); ei = !0);
        } catch (Gi) {
          Ri = !0, Wi = Gi
        } finally {
          try {
            ei || null == li.return || li.return()
          } finally {
            if (Ri) throw Wi
          }
        }
        return Ui
      }(ii, ui) || Im(ii, ui) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Im(ii, ui) {
      if (ii) {
        if ("string" === typeof ii) return Sm(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        return "Object" === Ui && ii.constructor && (Ui = ii.constructor.name), "Map" === Ui || "Set" === Ui ? Array.from(ii) : "Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui) ? Sm(ii, ui) : void 0
      }
    }

    function Sm(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }

    function Pm(ii) {
      var ui = Gm(ii, 2),
        Ui = ui[0],
        ei = ui[1],
        Ri = Ui,
        Wi = ei;
      return Ui > ei && (Ri = ei, Wi = Ui), [Ri, Wi]
    }

    function Dm(ii, ui, Ui) {
      if (ii.lte(0)) return new(MW())(0);
      var ei = mm.getDigitCount(ii.toNumber()),
        Ri = new(MW())(10).pow(ei),
        Wi = ii.div(Ri),
        mi = 1 !== ei ? .05 : .1,
        li = new(MW())(Math.ceil(Wi.div(mi).toNumber())).add(Ui).mul(mi).mul(Ri);
      return ui ? li : new(MW())(Math.ceil(li))
    }

    function Zm(ii, ui, Ui) {
      var ei = 1,
        Ri = new(MW())(ii);
      if (!Ri.isint() && Ui) {
        var Wi = Math.abs(ii);
        Wi < 1 ? (ei = new(MW())(10).pow(mm.getDigitCount(ii) - 1), Ri = new(MW())(Math.floor(Ri.div(ei).toNumber())).mul(ei)) : Wi > 1 && (Ri = new(MW())(Math.floor(ii)))
      } else 0 === ii ? Ri = new(MW())(Math.floor((ui - 1) / 2)) : Ui || (Ri = new(MW())(Math.floor(ii)));
      var mi = Math.floor((ui - 1) / 2);
      return em(Um((function(ii) {
        return Ri.add(new(MW())(ii - mi).mul(ei)).toNumber()
      })), um)(0, ui)
    }

    function Xm(ii, ui, Ui, ei) {
      var Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((ui - ii) / (Ui - 1))) return {
        step: new(MW())(0),
        tickMin: new(MW())(0),
        tickMax: new(MW())(0)
      };
      var Wi, mi = Dm(new(MW())(ui).sub(ii).div(Ui - 1), ei, Ri);
      Wi = ii <= 0 && ui >= 0 ? new(MW())(0) : (Wi = new(MW())(ii).add(ui).div(2)).sub(new(MW())(Wi).mod(mi));
      var li = Math.ceil(Wi.sub(ii).div(mi).toNumber()),
        Gi = Math.ceil(new(MW())(ui).sub(Wi).div(mi).toNumber()),
        Ii = li + Gi + 1;
      return Ii > Ui ? Xm(ii, ui, Ui, ei, Ri + 1) : (Ii < Ui && (Gi = ui > 0 ? Gi + (Ui - Ii) : Gi, li = ui > 0 ? li : li + (Ui - Ii)), {
        step: mi,
        tickMin: Wi.sub(new(MW())(li).mul(mi)),
        tickMax: Wi.add(new(MW())(Gi).mul(mi))
      })
    }
    var Qm = Wm((function(ii) {
        var ui = Gm(ii, 2),
          Ui = ui[0],
          ei = ui[1],
          Ri = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          Wi = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          mi = Math.max(Ri, 2),
          li = Gm(Pm([Ui, ei]), 2),
          Gi = li[0],
          Ii = li[1];
        if (Gi === -1 / 0 || Ii === 1 / 0) {
          var vi = Ii === 1 / 0 ? [Gi].concat(lm(um(0, Ri - 1).map((function() {
            return 1 / 0
          })))) : [].concat(lm(um(0, Ri - 1).map((function() {
            return -1 / 0
          }))), [Ii]);
          return Ui > ei ? Rm(vi) : vi
        }
        if (Gi === Ii) return Zm(Gi, Ri, Wi);
        var Si = Xm(Gi, Ii, mi, Wi),
          Pi = Si.step,
          Di = Si.tickMin,
          Zi = Si.tickMax,
          Xi = mm.rangeStep(Di, Zi.add(new(MW())(.1).mul(Pi)), Pi);
        return Ui > ei ? Rm(Xi) : Xi
      })),
      zm = (Wm((function(ii) {
        var ui = Gm(ii, 2),
          Ui = ui[0],
          ei = ui[1],
          Ri = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          Wi = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          mi = Math.max(Ri, 2),
          li = Gm(Pm([Ui, ei]), 2),
          Gi = li[0],
          Ii = li[1];
        if (Gi === -1 / 0 || Ii === 1 / 0) return [Ui, ei];
        if (Gi === Ii) return Zm(Gi, Ri, Wi);
        var vi = Dm(new(MW())(Ii).sub(Gi).div(mi - 1), Wi, 0),
          Si = em(Um((function(ii) {
            return new(MW())(Gi).add(new(MW())(ii).mul(vi)).toNumber()
          })), um)(0, mi).filter((function(ii) {
            return ii >= Gi && ii <= Ii
          }));
        return Ui > ei ? Rm(Si) : Si
      })), Wm((function(ii, ui) {
        var Ui = Gm(ii, 2),
          ei = Ui[0],
          Ri = Ui[1],
          Wi = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          mi = Gm(Pm([ei, Ri]), 2),
          li = mi[0],
          Gi = mi[1];
        if (li === -1 / 0 || Gi === 1 / 0) return [ei, Ri];
        if (li === Gi) return [li];
        var Ii = Math.max(ui, 2),
          vi = Dm(new(MW())(Gi).sub(li).div(Ii - 1), Wi, 0),
          Si = [].concat(lm(mm.rangeStep(new(MW())(li), new(MW())(Gi).sub(new(MW())(.99).mul(vi)), vi)), [Gi]);
        return ei > Ri ? Rm(Si) : Si
      }))),
      Ym = Ui(9548),
      dm = Ui(8501),
      sm = Ui(8774),
      Om = Ui(9550);

    function tm(ii) {
      return tm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, tm(ii)
    }

    function Tm(ii) {
      return function(ii) {
        if (Array.isArray(ii)) return qm(ii)
      }(ii) || function(ii) {
        if ("undefined" !== typeof Symbol && null != ii[Symbol.iterator] || null != ii["@@iterator"]) return Array.from(ii)
      }(ii) || function(ii, ui) {
        if (!ii) return;
        if ("string" === typeof ii) return qm(ii, ui);
        var Ui = Object.prototype.toString.call(ii).slice(8, -1);
        "Object" === Ui && ii.constructor && (Ui = ii.constructor.name);
        if ("Map" === Ui || "Set" === Ui) return Array.from(ii);
        if ("Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui)) return qm(ii, ui)
      }(ii) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qm(ii, ui) {
      (null == ui || ui > ii.length) && (ui = ii.length);
      for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
      return ei
    }

    function hm(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function gm(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? hm(Object(Ui), !0).forEach((function(ui) {
          rm(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : hm(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function rm(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != tm(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != tm(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == tm(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }

    function km(ii, ui, Ui) {
      return gW()(ii) || gW()(ui) ? Ui : (0, dm.C)(ui) ? HW()(ii, ui, Ui) : kW()(ui) ? ui(ii) : Ui
    }

    function jm(ii, ui, Ui, ei) {
      var Ri = fW()(ii, (function(ii) {
        return km(ii, ui)
      }));
      if ("number" === Ui) {
        var Wi = Ri.filter((function(ii) {
          return (0, dm.E)(ii) || parseFloat(ii)
        }));
        return Wi.length ? [qW()(Wi), tW()(Wi)] : [1 / 0, -1 / 0]
      }
      return (ei ? Ri.filter((function(ii) {
        return !gW()(ii)
      })) : Ri).map((function(ii) {
        return (0, dm.C)(ii) || ii instanceof Date ? ii : ""
      }))
    }
    var nm = function(ii) {
        var ui, Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          ei = arguments.length > 2 ? arguments[2] : void 0,
          Ri = arguments.length > 3 ? arguments[3] : void 0,
          Wi = -1,
          mi = null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.length) && void 0 !== ui ? ui : 0;
        if (mi <= 1) return 0;
        if (Ri && "angleAxis" === Ri.axisType && Math.abs(Math.abs(Ri.range[1] - Ri.range[0]) - 360) <= 1e-6)
          for (var li = Ri.range, Gi = 0; Gi < mi; Gi++) {
            var Ii = Gi > 0 ? ei[Gi - 1].coordinate : ei[mi - 1].coordinate,
              vi = ei[Gi].coordinate,
              Si = Gi >= mi - 1 ? ei[0].coordinate : ei[Gi + 1].coordinate,
              Pi = void 0;
            if ((0, dm.J)(vi - Ii) !== (0, dm.J)(Si - vi)) {
              var Di = [];
              if ((0, dm.J)(Si - vi) === (0, dm.J)(li[1] - li[0])) {
                Pi = Si;
                var Zi = vi + li[1] - li[0];
                Di[0] = Math.min(Zi, (Zi + Ii) / 2), Di[1] = Math.max(Zi, (Zi + Ii) / 2)
              } else {
                Pi = Ii;
                var Xi = Si + li[1] - li[0];
                Di[0] = Math.min(vi, (Xi + vi) / 2), Di[1] = Math.max(vi, (Xi + vi) / 2)
              }
              var Qi = [Math.min(vi, (Pi + vi) / 2), Math.max(vi, (Pi + vi) / 2)];
              if (ii > Qi[0] && ii <= Qi[1] || ii >= Di[0] && ii <= Di[1]) {
                Wi = ei[Gi].index;
                break
              }
            } else {
              var zi = Math.min(Ii, Si),
                Yi = Math.max(Ii, Si);
              if (ii > (zi + vi) / 2 && ii <= (Yi + vi) / 2) {
                Wi = ei[Gi].index;
                break
              }
            }
          } else
            for (var di = 0; di < mi; di++)
              if (0 === di && ii <= (Ui[di].coordinate + Ui[di + 1].coordinate) / 2 || di > 0 && di < mi - 1 && ii > (Ui[di].coordinate + Ui[di - 1].coordinate) / 2 && ii <= (Ui[di].coordinate + Ui[di + 1].coordinate) / 2 || di === mi - 1 && ii > (Ui[di].coordinate + Ui[di - 1].coordinate) / 2) {
                Wi = Ui[di].index;
                break
              } return Wi
      },
      Vm = function(ii) {
        var ui, Ui, ei = ii.type.displayName,
          Ri = null !== (ui = ii.type) && void 0 !== ui && ui.defaultProps ? gm(gm({}, ii.type.defaultProps), ii.props) : ii.props,
          Wi = Ri.stroke,
          mi = Ri.fill;
        switch (ei) {
          case "Line":
            Ui = Wi;
            break;
          case "Area":
          case "Radar":
            Ui = Wi && "none" !== Wi ? Wi : mi;
            break;
          default:
            Ui = mi
        }
        return Ui
      },
      Hm = function(ii) {
        var ui = ii.barSize,
          Ui = ii.totalSize,
          ei = ii.stackGroups,
          Ri = void 0 === ei ? {} : ei;
        if (!Ri) return {};
        for (var Wi = {}, mi = Object.keys(Ri), li = 0, Gi = mi.length; li < Gi; li++)
          for (var Ii = Ri[mi[li]].stackGroups, vi = Object.keys(Ii), Si = 0, Pi = vi.length; Si < Pi; Si++) {
            var Di = Ii[vi[Si]],
              Zi = Di.items,
              Xi = Di.cateAxisId,
              Qi = Zi.filter((function(ii) {
                return (0, sm.o)(ii.type).indexOf("Bar") >= 0
              }));
            if (Qi && Qi.length) {
              var zi = Qi[0].type.defaultProps,
                Yi = void 0 !== zi ? gm(gm({}, zi), Qi[0].props) : Qi[0].props,
                di = Yi.barSize,
                si = Yi[Xi];
              Wi[si] || (Wi[si] = []);
              var Oi = gW()(di) ? ui : di;
              Wi[si].push({
                item: Qi[0],
                stackList: Qi.slice(1),
                barSize: gW()(Oi) ? void 0 : (0, dm.p)(Oi, Ui, 0)
              })
            }
          }
        return Wi
      },
      Em = function(ii) {
        var ui = ii.barGap,
          Ui = ii.barCategoryGap,
          ei = ii.bandSize,
          Ri = ii.sizeList,
          Wi = void 0 === Ri ? [] : Ri,
          mi = ii.maxBarSize,
          li = Wi.length;
        if (li < 1) return null;
        var Gi, Ii = (0, dm.p)(ui, ei, 0, !0),
          vi = [];
        if (Wi[0].barSize === +Wi[0].barSize) {
          var Si = !1,
            Pi = ei / li,
            Di = Wi.reduce((function(ii, ui) {
              return ii + ui.barSize || 0
            }), 0);
          (Di += (li - 1) * Ii) >= ei && (Di -= (li - 1) * Ii, Ii = 0), Di >= ei && Pi > 0 && (Si = !0, Di = li * (Pi *= .9));
          var Zi = {
            offset: ((ei - Di) / 2 | 0) - Ii,
            size: 0
          };
          Gi = Wi.reduce((function(ii, ui) {
            var Ui = {
                item: ui.item,
                position: {
                  offset: Zi.offset + Zi.size + Ii,
                  size: Si ? Pi : ui.barSize
                }
              },
              ei = [].concat(Tm(ii), [Ui]);
            return Zi = ei[ei.length - 1].position, ui.stackList && ui.stackList.length && ui.stackList.forEach((function(ii) {
              ei.push({
                item: ii,
                position: Zi
              })
            })), ei
          }), vi)
        } else {
          var Xi = (0, dm.p)(Ui, ei, 0, !0);
          ei - 2 * Xi - (li - 1) * Ii <= 0 && (Ii = 0);
          var Qi = (ei - 2 * Xi - (li - 1) * Ii) / li;
          Qi > 1 && (Qi >>= 0);
          var zi = mi === +mi ? Math.min(Qi, mi) : Qi;
          Gi = Wi.reduce((function(ii, ui, Ui) {
            var ei = [].concat(Tm(ii), [{
              item: ui.item,
              position: {
                offset: Xi + (Qi + Ii) * Ui + (Qi - zi) / 2,
                size: zi
              }
            }]);
            return ui.stackList && ui.stackList.length && ui.stackList.forEach((function(ii) {
              ei.push({
                item: ii,
                position: ei[ei.length - 1].position
              })
            })), ei
          }), vi)
        }
        return Gi
      },
      fm = function(ii, ui, Ui, ei) {
        var Ri = Ui.children,
          Wi = Ui.width,
          mi = Ui.margin,
          li = Wi - (mi.left || 0) - (mi.right || 0),
          Gi = (0, Om.e)({
            children: Ri,
            legendWidth: li
          });
        if (Gi) {
          var Ii = ei || {},
            vi = Ii.width,
            Si = Ii.height,
            Pi = Gi.align,
            Di = Gi.verticalAlign,
            Zi = Gi.layout;
          if (("vertical" === Zi || "horizontal" === Zi && "middle" === Di) && "center" !== Pi && (0, dm.E)(ii[Pi])) return gm(gm({}, ii), {}, rm({}, Pi, ii[Pi] + (vi || 0)));
          if (("horizontal" === Zi || "vertical" === Zi && "center" === Pi) && "middle" !== Di && (0, dm.E)(ii[Di])) return gm(gm({}, ii), {}, rm({}, Di, ii[Di] + (Si || 0)))
        }
        return ii
      },
      Nm = function(ii, ui, Ui, ei, Ri) {
        var Wi = ui.props.children,
          mi = (0, sm.i)(Wi, Ym.e).filter((function(ii) {
            return function(ii, ui, Ui) {
              return !!gW()(ui) || ("horizontal" === ii ? "yAxis" === ui : "vertical" === ii || "x" === Ui ? "xAxis" === ui : "y" !== Ui || "yAxis" === ui)
            }(ei, Ri, ii.props.direction)
          }));
        if (mi && mi.length) {
          var li = mi.map((function(ii) {
            return ii.props.dataKey
          }));
          return ii.reduce((function(ii, ui) {
            var ei = km(ui, Ui);
            if (gW()(ei)) return ii;
            var Ri = Array.isArray(ei) ? [qW()(ei), tW()(ei)] : [ei, ei],
              Wi = li.reduce((function(ii, Ui) {
                var ei = km(ui, Ui, 0),
                  Wi = Ri[0] - Math.abs(Array.isArray(ei) ? ei[0] : ei),
                  mi = Ri[1] + Math.abs(Array.isArray(ei) ? ei[1] : ei);
                return [Math.min(Wi, ii[0]), Math.max(mi, ii[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(Wi[0], ii[0]), Math.max(Wi[1], ii[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      ym = function(ii, ui, Ui, ei, Ri) {
        var Wi = ui.map((function(ui) {
          return Nm(ii, ui, Ui, Ri, ei)
        })).filter((function(ii) {
          return !gW()(ii)
        }));
        return Wi && Wi.length ? Wi.reduce((function(ii, ui) {
          return [Math.min(ii[0], ui[0]), Math.max(ii[1], ui[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      Km = function(ii, ui, Ui, ei, Ri) {
        var Wi = ui.map((function(ui) {
          var Wi = ui.props.dataKey;
          return "number" === Ui && Wi && Nm(ii, ui, Wi, ei) || jm(ii, Wi, Ui, Ri)
        }));
        if ("number" === Ui) return Wi.reduce((function(ii, ui) {
          return [Math.min(ii[0], ui[0]), Math.max(ii[1], ui[1])]
        }), [1 / 0, -1 / 0]);
        var mi = {};
        return Wi.reduce((function(ii, ui) {
          for (var Ui = 0, ei = ui.length; Ui < ei; Ui++) mi[ui[Ui]] || (mi[ui[Ui]] = !0, ii.push(ui[Ui]));
          return ii
        }), [])
      },
      cm = function(ii, ui) {
        return "horizontal" === ii && "xAxis" === ui || "vertical" === ii && "yAxis" === ui || "centric" === ii && "angleAxis" === ui || "radial" === ii && "radiusAxis" === ui
      },
      om = function(ii, ui, Ui, ei) {
        if (ei) return ii.map((function(ii) {
          return ii.coordinate
        }));
        var Ri, Wi, mi = ii.map((function(ii) {
          return ii.coordinate === ui && (Ri = !0), ii.coordinate === Ui && (Wi = !0), ii.coordinate
        }));
        return Ri || mi.push(ui), Wi || mi.push(Ui), mi
      },
      Fm = function(ii, ui, Ui) {
        if (!ii) return null;
        var ei = ii.scale,
          Ri = ii.duplicateDomain,
          Wi = ii.type,
          mi = ii.range,
          li = "scaleBand" === ii.realScaleType ? ei.bandwidth() / 2 : 2,
          Gi = (ui || Ui) && "category" === Wi && ei.bandwidth ? ei.bandwidth() / li : 0;
        return Gi = "angleAxis" === ii.axisType && (null === mi || void 0 === mi ? void 0 : mi.length) >= 2 ? 2 * (0, dm.J)(mi[0] - mi[1]) * Gi : Gi, ui && (ii.ticks || ii.niceTicks) ? (ii.ticks || ii.niceTicks).map((function(ii) {
          var ui = Ri ? Ri.indexOf(ii) : ii;
          return {
            coordinate: ei(ui) + Gi,
            value: ii,
            offset: Gi
          }
        })).filter((function(ii) {
          return !yW()(ii.coordinate)
        })) : ii.isCategorical && ii.categoricalDomain ? ii.categoricalDomain.map((function(ii, ui) {
          return {
            coordinate: ei(ii) + Gi,
            value: ii,
            index: ui,
            offset: Gi
          }
        })) : ei.ticks && !Ui ? ei.ticks(ii.tickCount).map((function(ii) {
          return {
            coordinate: ei(ii) + Gi,
            value: ii,
            offset: Gi
          }
        })) : ei.domain().map((function(ii, ui) {
          return {
            coordinate: ei(ii) + Gi,
            value: Ri ? Ri[ii] : ii,
            index: ui,
            offset: Gi
          }
        }))
      },
      xm = new WeakMap,
      am = function(ii, ui) {
        if ("function" !== typeof ui) return ii;
        xm.has(ii) || xm.set(ii, new WeakMap);
        var Ui = xm.get(ii);
        if (Ui.has(ui)) return Ui.get(ui);
        var ei = function() {
          ii.apply(void 0, arguments), ui.apply(void 0, arguments)
        };
        return Ui.set(ui, ei), ei
      },
      Am = function(ii, ui, Ui) {
        var Wi = ii.scale,
          mi = ii.type,
          li = ii.layout,
          Gi = ii.axisType;
        if ("auto" === Wi) return "radial" === li && "radiusAxis" === Gi ? {
          scale: Ri.e(),
          realScaleType: "band"
        } : "radial" === li && "angleAxis" === Gi ? {
          scale: Bu(),
          realScaleType: "linear"
        } : "category" === mi && ui && (ui.indexOf("LineChart") >= 0 || ui.indexOf("AreaChart") >= 0 || ui.indexOf("ComposedChart") >= 0 && !Ui) ? {
          scale: Ri.i(),
          realScaleType: "point"
        } : "category" === mi ? {
          scale: Ri.e(),
          realScaleType: "band"
        } : {
          scale: Bu(),
          realScaleType: "linear"
        };
        if (nW()(Wi)) {
          var Ii = "scale".concat(cW()(Wi));
          return {
            scale: (ei[Ii] || Ri.i)(),
            realScaleType: ei[Ii] ? Ii : "point"
          }
        }
        return kW()(Wi) ? {
          scale: Wi
        } : {
          scale: Ri.i(),
          realScaleType: "point"
        }
      },
      Mm = 1e-4,
      bm = function(ii) {
        var ui = ii.domain();
        if (ui && !(ui.length <= 2)) {
          var Ui = ui.length,
            ei = ii.range(),
            Ri = Math.min(ei[0], ei[1]) - Mm,
            Wi = Math.max(ei[0], ei[1]) + Mm,
            mi = ii(ui[0]),
            li = ii(ui[Ui - 1]);
          (mi < Ri || mi > Wi || li < Ri || li > Wi) && ii.domain([ui[0], ui[Ui - 1]])
        }
      },
      Jm = function(ii, ui) {
        if (!ii) return null;
        for (var Ui = 0, ei = ii.length; Ui < ei; Ui++)
          if (ii[Ui].item === ui) return ii[Ui].position;
        return null
      },
      wm = function(ii, ui) {
        if (!ui || 2 !== ui.length || !(0, dm.E)(ui[0]) || !(0, dm.E)(ui[1])) return ii;
        var Ui = Math.min(ui[0], ui[1]),
          ei = Math.max(ui[0], ui[1]),
          Ri = [ii[0], ii[1]];
        return (!(0, dm.E)(ii[0]) || ii[0] < Ui) && (Ri[0] = Ui), (!(0, dm.E)(ii[1]) || ii[1] > ei) && (Ri[1] = ei), Ri[0] > ei && (Ri[0] = ei), Ri[1] < Ui && (Ri[1] = Ui), Ri
      },
      Bm = {
        sign: function(ii) {
          var ui = ii.length;
          if (!(ui <= 0))
            for (var Ui = 0, ei = ii[0].length; Ui < ei; ++Ui)
              for (var Ri = 0, Wi = 0, mi = 0; mi < ui; ++mi) {
                var li = yW()(ii[mi][Ui][1]) ? ii[mi][Ui][0] : ii[mi][Ui][1];
                li >= 0 ? (ii[mi][Ui][0] = Ri, ii[mi][Ui][1] = Ri + li, Ri = ii[mi][Ui][1]) : (ii[mi][Ui][0] = Wi, ii[mi][Ui][1] = Wi + li, Wi = ii[mi][Ui][1])
              }
        },
        expand: function(ii, ui) {
          if ((ei = ii.length) > 0) {
            for (var Ui, ei, Ri, Wi = 0, mi = ii[0].length; Wi < mi; ++Wi) {
              for (Ri = Ui = 0; Ui < ei; ++Ui) Ri += ii[Ui][Wi][1] || 0;
              if (Ri)
                for (Ui = 0; Ui < ei; ++Ui) ii[Ui][Wi][1] /= Ri
            }
            XW(ii, ui)
          }
        },
        none: XW,
        silhouette: function(ii, ui) {
          if ((Ui = ii.length) > 0) {
            for (var Ui, ei = 0, Ri = ii[ui[0]], Wi = Ri.length; ei < Wi; ++ei) {
              for (var mi = 0, li = 0; mi < Ui; ++mi) li += ii[mi][ei][1] || 0;
              Ri[ei][1] += Ri[ei][0] = -li / 2
            }
            XW(ii, ui)
          }
        },
        wiggle: function(ii, ui) {
          if ((Ri = ii.length) > 0 && (ei = (Ui = ii[ui[0]]).length) > 0) {
            for (var Ui, ei, Ri, Wi = 0, mi = 1; mi < ei; ++mi) {
              for (var li = 0, Gi = 0, Ii = 0; li < Ri; ++li) {
                for (var vi = ii[ui[li]], Si = vi[mi][1] || 0, Pi = (Si - (vi[mi - 1][1] || 0)) / 2, Di = 0; Di < li; ++Di) {
                  var Zi = ii[ui[Di]];
                  Pi += (Zi[mi][1] || 0) - (Zi[mi - 1][1] || 0)
                }
                Gi += Si, Ii += Pi * Si
              }
              Ui[mi - 1][1] += Ui[mi - 1][0] = Wi, Gi && (Wi -= Ii / Gi)
            }
            Ui[mi - 1][1] += Ui[mi - 1][0] = Wi, XW(ii, ui)
          }
        },
        positive: function(ii) {
          var ui = ii.length;
          if (!(ui <= 0))
            for (var Ui = 0, ei = ii[0].length; Ui < ei; ++Ui)
              for (var Ri = 0, Wi = 0; Wi < ui; ++Wi) {
                var mi = yW()(ii[Wi][Ui][1]) ? ii[Wi][Ui][0] : ii[Wi][Ui][1];
                mi >= 0 ? (ii[Wi][Ui][0] = Ri, ii[Wi][Ui][1] = Ri + mi, Ri = ii[Wi][Ui][1]) : (ii[Wi][Ui][0] = 0, ii[Wi][Ui][1] = 0)
              }
        }
      },
      pm = function(ii, ui, Ui) {
        var ei = ui.map((function(ii) {
            return ii.props.dataKey
          })),
          Ri = Bm[Ui],
          Wi = function() {
            var ii = (0, zW.b)([]),
              ui = YW,
              Ui = XW,
              ei = dW;

            function Ri(Ri) {
              var Wi, mi, li = Array.from(ii.apply(this, arguments), sW),
                Gi = li.length,
                Ii = -1;
              for (const ii of Ri)
                for (Wi = 0, ++Ii; Wi < Gi; ++Wi)(li[Wi][Ii] = [0, +ei(ii, li[Wi].key, Ii, Ri)]).data = ii;
              for (Wi = 0, mi = (0, QW.b)(ui(li)); Wi < Gi; ++Wi) li[mi[Wi]].index = Wi;
              return Ui(li, mi), li
            }
            return Ri.keys = function(ui) {
              return arguments.length ? (ii = "function" === typeof ui ? ui : (0, zW.b)(Array.from(ui)), Ri) : ii
            }, Ri.value = function(ii) {
              return arguments.length ? (ei = "function" === typeof ii ? ii : (0, zW.b)(+ii), Ri) : ei
            }, Ri.order = function(ii) {
              return arguments.length ? (ui = null == ii ? YW : "function" === typeof ii ? ii : (0, zW.b)(Array.from(ii)), Ri) : ui
            }, Ri.offset = function(ii) {
              return arguments.length ? (Ui = null == ii ? XW : ii, Ri) : Ui
            }, Ri
          }().keys(ei).value((function(ii, ui) {
            return +km(ii, ui, 0)
          })).order(YW).offset(Ri);
        return Wi(ii)
      },
      Lm = function(ii, ui, Ui, ei, Ri, Wi) {
        if (!ii) return null;
        var mi = (Wi ? ui.reverse() : ui).reduce((function(ii, ui) {
          var Ri, Wi = null !== (Ri = ui.type) && void 0 !== Ri && Ri.defaultProps ? gm(gm({}, ui.type.defaultProps), ui.props) : ui.props,
            mi = Wi.stackId;
          if (Wi.hide) return ii;
          var li = Wi[Ui],
            Gi = ii[li] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, dm.C)(mi)) {
            var Ii = Gi.stackGroups[mi] || {
              numericAxisId: Ui,
              cateAxisId: ei,
              items: []
            };
            Ii.items.push(ui), Gi.hasStack = !0, Gi.stackGroups[mi] = Ii
          } else Gi.stackGroups[(0, dm.K)("_stackId_")] = {
            numericAxisId: Ui,
            cateAxisId: ei,
            items: [ui]
          };
          return gm(gm({}, ii), {}, rm({}, li, Gi))
        }), {});
        return Object.keys(mi).reduce((function(ui, Wi) {
          var li = mi[Wi];
          if (li.hasStack) {
            li.stackGroups = Object.keys(li.stackGroups).reduce((function(ui, Wi) {
              var mi = li.stackGroups[Wi];
              return gm(gm({}, ui), {}, rm({}, Wi, {
                numericAxisId: Ui,
                cateAxisId: ei,
                items: mi.items,
                stackedData: pm(ii, mi.items, Ri)
              }))
            }), {})
          }
          return gm(gm({}, ui), {}, rm({}, Wi, li))
        }), {})
      },
      Cm = function(ii, ui) {
        var Ui = ui.realScaleType,
          ei = ui.type,
          Ri = ui.tickCount,
          Wi = ui.originalDomain,
          mi = ui.allowDecimals,
          li = Ui || ui.scale;
        if ("auto" !== li && "linear" !== li) return null;
        if (Ri && "number" === ei && Wi && ("auto" === Wi[0] || "auto" === Wi[1])) {
          var Gi = ii.domain();
          if (!Gi.length) return null;
          var Ii = Qm(Gi, Ri, mi);
          return ii.domain([qW()(Ii), tW()(Ii)]), {
            niceTicks: Ii
          }
        }
        if (Ri && "number" === ei) {
          var vi = ii.domain();
          return {
            niceTicks: zm(vi, Ri, mi)
          }
        }
        return null
      };

    function il(ii) {
      var ui = ii.axis,
        Ui = ii.ticks,
        ei = ii.bandSize,
        Ri = ii.entry,
        Wi = ii.index,
        mi = ii.dataKey;
      if ("category" === ui.type) {
        if (!ui.allowDuplicatedCategory && ui.dataKey && !gW()(Ri[ui.dataKey])) {
          var li = (0, dm.i)(Ui, "value", Ri[ui.dataKey]);
          if (li) return li.coordinate + ei / 2
        }
        return Ui[Wi] ? Ui[Wi].coordinate + ei / 2 : null
      }
      var Gi = km(Ri, gW()(mi) ? ui.dataKey : mi);
      return gW()(Gi) ? null : ui.scale(Gi)
    }
    var ul = function(ii) {
        var ui = ii.axis,
          Ui = ii.ticks,
          ei = ii.offset,
          Ri = ii.bandSize,
          Wi = ii.entry,
          mi = ii.index;
        if ("category" === ui.type) return Ui[mi] ? Ui[mi].coordinate + ei : null;
        var li = km(Wi, ui.dataKey, ui.domain[mi]);
        return gW()(li) ? null : ui.scale(li) - Ri / 2 + ei
      },
      Ul = function(ii) {
        var ui = ii.numericAxis,
          Ui = ui.scale.domain();
        if ("number" === ui.type) {
          var ei = Math.min(Ui[0], Ui[1]),
            Ri = Math.max(Ui[0], Ui[1]);
          return ei <= 0 && Ri >= 0 ? 0 : Ri < 0 ? Ri : ei
        }
        return Ui[0]
      },
      el = function(ii, ui) {
        var Ui, ei = (null !== (Ui = ii.type) && void 0 !== Ui && Ui.defaultProps ? gm(gm({}, ii.type.defaultProps), ii.props) : ii.props).stackId;
        if ((0, dm.C)(ei)) {
          var Ri = ui[ei];
          if (Ri) {
            var Wi = Ri.items.indexOf(ii);
            return Wi >= 0 ? Ri.stackedData[Wi] : null
          }
        }
        return null
      },
      Rl = function(ii, ui, Ui) {
        return Object.keys(ii).reduce((function(ei, Ri) {
          var Wi = ii[Ri].stackedData.reduce((function(ii, ei) {
            var Ri = ei.slice(ui, Ui + 1).reduce((function(ii, ui) {
              return [qW()(ui.concat([ii[0]]).filter(dm.E)), tW()(ui.concat([ii[1]]).filter(dm.E))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(ii[0], Ri[0]), Math.max(ii[1], Ri[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(Wi[0], ei[0]), Math.max(Wi[1], ei[1])]
        }), [1 / 0, -1 / 0]).map((function(ii) {
          return ii === 1 / 0 || ii === -1 / 0 ? 0 : ii
        }))
      },
      Wl = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      ml = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      ll = function(ii, ui, Ui) {
        if (kW()(ii)) return ii(ui, Ui);
        if (!Array.isArray(ii)) return ui;
        var ei = [];
        if ((0, dm.E)(ii[0])) ei[0] = Ui ? ii[0] : Math.min(ii[0], ui[0]);
        else if (Wl.test(ii[0])) {
          var Ri = +Wl.exec(ii[0])[1];
          ei[0] = ui[0] - Ri
        } else kW()(ii[0]) ? ei[0] = ii[0](ui[0]) : ei[0] = ui[0];
        if ((0, dm.E)(ii[1])) ei[1] = Ui ? ii[1] : Math.max(ii[1], ui[1]);
        else if (ml.test(ii[1])) {
          var Wi = +ml.exec(ii[1])[1];
          ei[1] = ui[1] + Wi
        } else kW()(ii[1]) ? ei[1] = ii[1](ui[1]) : ei[1] = ui[1];
        return ei
      },
      Gl = function(ii, ui, Ui) {
        if (ii && ii.scale && ii.scale.bandwidth) {
          var ei = ii.scale.bandwidth();
          if (!Ui || ei > 0) return ei
        }
        if (ii && ui && ui.length >= 2) {
          for (var Ri = aW()(ui, (function(ii) {
              return ii.coordinate
            })), Wi = 1 / 0, mi = 1, li = Ri.length; mi < li; mi++) {
            var Gi = Ri[mi],
              Ii = Ri[mi - 1];
            Wi = Math.min((Gi.coordinate || 0) - (Ii.coordinate || 0), Wi)
          }
          return Wi === 1 / 0 ? 0 : Wi
        }
        return Ui ? void 0 : 0
      },
      Il = function(ii, ui, Ui) {
        return ii && ii.length ? FW()(ii, HW()(Ui, "type.defaultProps.domain")) ? ui : ii : ui
      },
      vl = function(ii, ui) {
        var Ui = ii.type.defaultProps ? gm(gm({}, ii.type.defaultProps), ii.props) : ii.props,
          ei = Ui.dataKey,
          Ri = Ui.name,
          Wi = Ui.unit,
          mi = Ui.formatter,
          li = Ui.tooltipType,
          Gi = Ui.chartType,
          Ii = Ui.hide;
        return gm(gm({}, (0, sm.e)(ii, !1)), {}, {
          dataKey: ei,
          unit: Wi,
          formatter: mi,
          name: Ri || ei,
          color: Vm(ii),
          value: km(ui, ei),
          type: li,
          payload: ui,
          chartType: Gi,
          hide: Ii
        })
      }
  },
  9463: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Pi,
      h: () => Si
    });
    var ei = Ui(9307);

    function Ri(ii) {
      return Ri = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Ri(ii)
    }

    function Wi(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function mi(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Wi(Object(Ui), !0).forEach((function(ui) {
          li(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Wi(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function li(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != Ri(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != Ri(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == Ri(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }
    var Gi = {
        widthCache: {},
        cacheCount: 0
      },
      Ii = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      vi = "recharts_measurement_span";
    var Si = function(ii) {
        var ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === ii || null === ii || ei.e.isSsr) return {
          width: 0,
          height: 0
        };
        var Ui = function(ii) {
            var ui = mi({}, ii);
            return Object.keys(ui).forEach((function(ii) {
              ui[ii] || delete ui[ii]
            })), ui
          }(ui),
          Ri = JSON.stringify({
            text: ii,
            copyStyle: Ui
          });
        if (Gi.widthCache[Ri]) return Gi.widthCache[Ri];
        try {
          var Wi = document.getElementById(vi);
          Wi || ((Wi = document.createElement("span")).setAttribute("id", vi), Wi.setAttribute("aria-hidden", "true"), document.body.appendChild(Wi));
          var li = mi(mi({}, Ii), Ui);
          Object.assign(Wi.style, li), Wi.textContent = "".concat(ii);
          var Si = Wi.getBoundingClientRect(),
            Pi = {
              width: Si.width,
              height: Si.height
            };
          return Gi.widthCache[Ri] = Pi, ++Gi.cacheCount > 2e3 && (Gi.cacheCount = 0, Gi.widthCache = {}), Pi
        } catch (Di) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      Pi = function(ii) {
        return {
          top: ii.top + window.scrollY - document.documentElement.clientTop,
          left: ii.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  8501: (ii, ui, Ui) => {
    Ui.d(ui, {
      C: () => zi,
      E: () => Xi,
      H: () => Zi,
      J: () => Di,
      K: () => di,
      e: () => ri,
      i: () => qi,
      k: () => Oi,
      m: () => gi,
      p: () => si,
      s: () => ti,
      w: () => Ti,
      y: () => Qi
    });
    var ei = Ui(8506),
      Ri = Ui.n(ei),
      Wi = Ui(8515),
      mi = Ui.n(Wi),
      li = Ui(8528),
      Gi = Ui.n(li),
      Ii = Ui(8520),
      vi = Ui.n(Ii),
      Si = Ui(8760),
      Pi = Ui.n(Si),
      Di = function(ii) {
        return 0 === ii ? 0 : ii > 0 ? 1 : -1
      },
      Zi = function(ii) {
        return Ri()(ii) && ii.indexOf("%") === ii.length - 1
      },
      Xi = function(ii) {
        return vi()(ii) && !mi()(ii)
      },
      Qi = function(ii) {
        return Pi()(ii)
      },
      zi = function(ii) {
        return Xi(ii) || Ri()(ii)
      },
      Yi = 0,
      di = function(ii) {
        var ui = ++Yi;
        return "".concat(ii || "").concat(ui)
      },
      si = function(ii, ui) {
        var Ui, ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Wi = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!Xi(ii) && !Ri()(ii)) return ei;
        if (Zi(ii)) {
          var li = ii.indexOf("%");
          Ui = ui * parseFloat(ii.slice(0, li)) / 100
        } else Ui = +ii;
        return mi()(Ui) && (Ui = ei), Wi && Ui > ui && (Ui = ui), Ui
      },
      Oi = function(ii) {
        if (!ii) return null;
        var ui = Object.keys(ii);
        return ui && ui.length ? ii[ui[0]] : null
      },
      ti = function(ii) {
        if (!Array.isArray(ii)) return !1;
        for (var ui = ii.length, Ui = {}, ei = 0; ei < ui; ei++) {
          if (Ui[ii[ei]]) return !0;
          Ui[ii[ei]] = !0
        }
        return !1
      },
      Ti = function(ii, ui) {
        return Xi(ii) && Xi(ui) ? function(Ui) {
          return ii + Ui * (ui - ii)
        } : function() {
          return ui
        }
      };

    function qi(ii, ui, Ui) {
      return ii && ii.length ? ii.find((function(ii) {
        return ii && ("function" === typeof ui ? ui(ii) : Gi()(ii, ui)) === Ui
      })) : null
    }
    var gi = function(ii) {
        if (!ii || !ii.length) return null;
        for (var ui = ii.length, Ui = 0, ei = 0, Ri = 0, Wi = 0, mi = 1 / 0, li = -1 / 0, Gi = 0, Ii = 0, vi = 0; vi < ui; vi++) Ui += Gi = ii[vi].cx || 0, ei += Ii = ii[vi].cy || 0, Ri += Gi * Ii, Wi += Gi * Gi, mi = Math.min(mi, Gi), li = Math.max(li, Gi);
        var Si = ui * Wi !== Ui * Ui ? (ui * Ri - Ui * ei) / (ui * Wi - Ui * Ui) : 0;
        return {
          xmin: mi,
          xmax: li,
          a: Si,
          b: (ei - Si * Ui) / ui
        }
      },
      ri = function(ii, ui) {
        return Xi(ii) && Xi(ui) ? ii - ui : Ri()(ii) && Ri()(ui) ? ii.localeCompare(ui) : ii instanceof Date && ui instanceof Date ? ii.getTime() - ui.getTime() : String(ii).localeCompare(String(ui))
      }
  },
  9307: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei
    });
    var ei = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(ii) {
        return ei[ii]
      },
      set: function(ii, ui) {
        if ("string" === typeof ii) ei[ii] = ui;
        else {
          var Ui = Object.keys(ii);
          Ui && Ui.length && Ui.forEach((function(ui) {
            ei[ui] = ii[ui]
          }))
        }
      }
    }
  },
  9564: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ei
    });
    var ei = function(ii, ui) {
      var Ui = ii.alwaysShow,
        ei = ii.ifOverflow;
      return Ui && (ei = "extendDomain"), ei === ui
    }
  },
  8769: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei
    });
    var ei = function(ii, ui) {
      for (var Ui = arguments.length, ei = new Array(Ui > 2 ? Ui - 2 : 0), Ri = 2; Ri < Ui; Ri++) ei[Ri - 2] = arguments[Ri]
    }
  },
  9562: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li,
      e: () => Pi,
      h: () => Ii
    });
    Ui(8760), Ui(80), Ui(8590);

    function ei(ii) {
      return ei = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, ei(ii)
    }

    function Ri(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Wi(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? Ri(Object(Ui), !0).forEach((function(ui) {
          mi(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Ri(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function mi(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != ei(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var Ri = Ui.call(ii, ui || "default");
            if ("object" != ei(Ri)) return Ri;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == ei(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }
    var li = Math.PI / 180,
      Gi = function(ii) {
        return 180 * ii / Math.PI
      },
      Ii = function(ii, ui, Ui, ei) {
        return {
          x: ii + Math.cos(-li * ei) * Ui,
          y: ui + Math.sin(-li * ei) * Ui
        }
      },
      vi = function(ii, ui) {
        var Ui = ii.x,
          ei = ii.y,
          Ri = ui.cx,
          Wi = ui.cy,
          mi = function(ii, ui) {
            var Ui = ii.x,
              ei = ii.y,
              Ri = ui.x,
              Wi = ui.y;
            return Math.sqrt(Math.pow(Ui - Ri, 2) + Math.pow(ei - Wi, 2))
          }({
            x: Ui,
            y: ei
          }, {
            x: Ri,
            y: Wi
          });
        if (mi <= 0) return {
          radius: mi
        };
        var li = (Ui - Ri) / mi,
          Ii = Math.acos(li);
        return ei > Wi && (Ii = 2 * Math.PI - Ii), {
          radius: mi,
          angle: Gi(Ii),
          angleInRadian: Ii
        }
      },
      Si = function(ii, ui) {
        var Ui = ui.startAngle,
          ei = ui.endAngle,
          Ri = Math.floor(Ui / 360),
          Wi = Math.floor(ei / 360);
        return ii + 360 * Math.min(Ri, Wi)
      },
      Pi = function(ii, ui) {
        var Ui = ii.x,
          ei = ii.y,
          Ri = vi({
            x: Ui,
            y: ei
          }, ui),
          mi = Ri.radius,
          li = Ri.angle,
          Gi = ui.innerRadius,
          Ii = ui.outerRadius;
        if (mi < Gi || mi > Ii) return !1;
        if (0 === mi) return !0;
        var Pi, Di = function(ii) {
            var ui = ii.startAngle,
              Ui = ii.endAngle,
              ei = Math.floor(ui / 360),
              Ri = Math.floor(Ui / 360),
              Wi = Math.min(ei, Ri);
            return {
              startAngle: ui - 360 * Wi,
              endAngle: Ui - 360 * Wi
            }
          }(ui),
          Zi = Di.startAngle,
          Xi = Di.endAngle,
          Qi = li;
        if (Zi <= Xi) {
          for (; Qi > Xi;) Qi -= 360;
          for (; Qi < Zi;) Qi += 360;
          Pi = Qi >= Zi && Qi <= Xi
        } else {
          for (; Qi > Zi;) Qi -= 360;
          for (; Qi < Xi;) Qi += 360;
          Pi = Qi >= Xi && Qi <= Zi
        }
        return Pi ? Wi(Wi({}, ui), {}, {
          radius: mi,
          angle: Si(Qi, ui)
        }) : null
      }
  },
  8774: (ii, ui, Ui) => {
    Ui.d(ui, {
      C: () => ni,
      e: () => fi,
      i: () => ki,
      l: () => ji,
      o: () => Ti,
      q: () => ci,
      s: () => Ei,
      u: () => Ni,
      w: () => oi,
      z: () => Ki
    });
    var ei = Ui(8528),
      Ri = Ui.n(ei),
      Wi = Ui(8760),
      mi = Ui.n(Wi),
      li = Ui(8506),
      Gi = Ui.n(li),
      Ii = Ui(8590),
      vi = Ui.n(Ii),
      Si = Ui(8432),
      Pi = Ui.n(Si),
      Di = Ui(80),
      Zi = Ui(8781),
      Xi = Ui(8501),
      Qi = Ui(8786),
      zi = Ui(8793),
      Yi = ["children"],
      di = ["children"];

    function si(ii, ui) {
      if (null == ii) return {};
      var Ui, ei, Ri = function(ii, ui) {
        if (null == ii) return {};
        var Ui = {};
        for (var ei in ii)
          if (Object.prototype.hasOwnProperty.call(ii, ei)) {
            if (ui.indexOf(ei) >= 0) continue;
            Ui[ei] = ii[ei]
          } return Ui
      }(ii, ui);
      if (Object.getOwnPropertySymbols) {
        var Wi = Object.getOwnPropertySymbols(ii);
        for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
      }
      return Ri
    }

    function Oi(ii) {
      return Oi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, Oi(ii)
    }
    var ti = {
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
      Ti = function(ii) {
        return "string" === typeof ii ? ii : ii ? ii.displayName || ii.name || "Component" : ""
      },
      qi = null,
      gi = null,
      ri = function ii(ui) {
        if (ui === qi && Array.isArray(gi)) return gi;
        var Ui = [];
        return Di.Children.forEach(ui, (function(ui) {
          mi()(ui) || ((0, Zi.isFragment)(ui) ? Ui = Ui.concat(ii(ui.props.children)) : Ui.push(ui))
        })), gi = Ui, qi = ui, Ui
      };

    function ki(ii, ui) {
      var Ui = [],
        ei = [];
      return ei = Array.isArray(ui) ? ui.map((function(ii) {
        return Ti(ii)
      })) : [Ti(ui)], ri(ii).forEach((function(ii) {
        var ui = Ri()(ii, "type.displayName") || Ri()(ii, "type.name"); - 1 !== ei.indexOf(ui) && Ui.push(ii)
      })), Ui
    }

    function ji(ii, ui) {
      var Ui = ki(ii, ui);
      return Ui && Ui[0]
    }
    var ni = function(ii) {
        if (!ii || !ii.props) return !1;
        var ui = ii.props,
          Ui = ui.width,
          ei = ui.height;
        return !(!(0, Xi.E)(Ui) || Ui <= 0 || !(0, Xi.E)(ei) || ei <= 0)
      },
      Vi = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      Hi = function(ii) {
        return ii && ii.type && Gi()(ii.type) && Vi.indexOf(ii.type) >= 0
      },
      Ei = function(ii) {
        return ii && "object" === Oi(ii) && "clipDot" in ii
      },
      fi = function(ii, ui, Ui) {
        if (!ii || "function" === typeof ii || "boolean" === typeof ii) return null;
        var ei = ii;
        if ((0, Di.isValidElement)(ii) && (ei = ii.props), !Pi()(ei)) return null;
        var Ri = {};
        return Object.keys(ei).forEach((function(ii) {
          var Wi;
          (function(ii, ui, Ui, ei) {
            var Ri, Wi = null !== (Ri = null === zi.g || void 0 === zi.g ? void 0 : zi.g[ei]) && void 0 !== Ri ? Ri : [];
            return ui.startsWith("data-") || !vi()(ii) && (ei && Wi.includes(ui) || zi.k.includes(ui)) || Ui && zi.d.includes(ui)
          })(null === (Wi = ei) || void 0 === Wi ? void 0 : Wi[ii], ii, ui, Ui) && (Ri[ii] = ei[ii])
        })), Ri
      },
      Ni = function ii(ui, Ui) {
        if (ui === Ui) return !0;
        var ei = Di.Children.count(ui);
        if (ei !== Di.Children.count(Ui)) return !1;
        if (0 === ei) return !0;
        if (1 === ei) return yi(Array.isArray(ui) ? ui[0] : ui, Array.isArray(Ui) ? Ui[0] : Ui);
        for (var Ri = 0; Ri < ei; Ri++) {
          var Wi = ui[Ri],
            mi = Ui[Ri];
          if (Array.isArray(Wi) || Array.isArray(mi)) {
            if (!ii(Wi, mi)) return !1
          } else if (!yi(Wi, mi)) return !1
        }
        return !0
      },
      yi = function(ii, ui) {
        if (mi()(ii) && mi()(ui)) return !0;
        if (!mi()(ii) && !mi()(ui)) {
          var Ui = ii.props || {},
            ei = Ui.children,
            Ri = si(Ui, Yi),
            Wi = ui.props || {},
            li = Wi.children,
            Gi = si(Wi, di);
          return ei && li ? (0, Qi.e)(Ri, Gi) && Ni(ei, li) : !ei && !li && (0, Qi.e)(Ri, Gi)
        }
        return !1
      },
      Ki = function(ii, ui) {
        var Ui = [],
          ei = {};
        return ri(ii).forEach((function(ii, Ri) {
          if (Hi(ii)) Ui.push(ii);
          else if (ii) {
            var Wi = Ti(ii.type),
              mi = ui[Wi] || {},
              li = mi.handler,
              Gi = mi.once;
            if (li && (!Gi || !ei[Wi])) {
              var Ii = li(ii, Wi, Ri);
              Ui.push(Ii), ei[Wi] = !0
            }
          }
        })), Ui
      },
      ci = function(ii) {
        var ui = ii && ii.type;
        return ui && ti[ui] ? ti[ui] : null
      },
      oi = function(ii, ui) {
        return ri(ui).indexOf(ii)
      }
  },
  8786: (ii, ui, Ui) => {
    function ei(ii, ui) {
      for (var Ui in ii)
        if ({}.hasOwnProperty.call(ii, Ui) && (!{}.hasOwnProperty.call(ui, Ui) || ii[Ui] !== ui[Ui])) return !1;
      for (var ei in ui)
        if ({}.hasOwnProperty.call(ui, ei) && !{}.hasOwnProperty.call(ii, ei)) return !1;
      return !0
    }
    Ui.d(ui, {
      e: () => ei
    })
  },
  9550: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi
    });
    var ei = Ui(9366),
      Ri = Ui(9471),
      Wi = Ui(8774);

    function mi(ii) {
      return mi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, mi(ii)
    }

    function li(ii, ui) {
      var Ui = Object.keys(ii);
      if (Object.getOwnPropertySymbols) {
        var ei = Object.getOwnPropertySymbols(ii);
        ui && (ei = ei.filter((function(ui) {
          return Object.getOwnPropertyDescriptor(ii, ui).enumerable
        }))), Ui.push.apply(Ui, ei)
      }
      return Ui
    }

    function Gi(ii) {
      for (var ui = 1; ui < arguments.length; ui++) {
        var Ui = null != arguments[ui] ? arguments[ui] : {};
        ui % 2 ? li(Object(Ui), !0).forEach((function(ui) {
          Ii(ii, ui, Ui[ui])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : li(Object(Ui)).forEach((function(ui) {
          Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
        }))
      }
      return ii
    }

    function Ii(ii, ui, Ui) {
      return (ui = function(ii) {
        var ui = function(ii, ui) {
          if ("object" != mi(ii) || !ii) return ii;
          var Ui = ii[Symbol.toPrimitive];
          if (void 0 !== Ui) {
            var ei = Ui.call(ii, ui || "default");
            if ("object" != mi(ei)) return ei;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === ui ? String : Number)(ii)
        }(ii, "string");
        return "symbol" == mi(ui) ? ui : ui + ""
      }(ui)) in ii ? Object.defineProperty(ii, ui, {
        value: Ui,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ii[ui] = Ui, ii
    }
    var vi = function(ii) {
      var ui = ii.children,
        Ui = ii.formattedGraphicalItems,
        mi = ii.legendWidth,
        li = ii.legendContent,
        Ii = (0, Wi.l)(ui, ei.e);
      if (!Ii) return null;
      var vi, Si = ei.e.defaultProps,
        Pi = void 0 !== Si ? Gi(Gi({}, Si), Ii.props) : {};
      return vi = Ii.props && Ii.props.payload ? Ii.props && Ii.props.payload : "children" === li ? (Ui || []).reduce((function(ii, ui) {
        var Ui = ui.item,
          ei = ui.props,
          Ri = ei.sectors || ei.data || [];
        return ii.concat(Ri.map((function(ii) {
          return {
            type: Ii.props.iconType || Ui.props.legendType,
            value: ii.name,
            color: ii.fill,
            payload: ii
          }
        })))
      }), []) : (Ui || []).map((function(ii) {
        var ui = ii.item,
          Ui = ui.type.defaultProps,
          ei = void 0 !== Ui ? Gi(Gi({}, Ui), ui.props) : {},
          Wi = ei.dataKey,
          mi = ei.name,
          li = ei.legendType;
        return {
          inactive: ei.hide,
          dataKey: Wi,
          type: Pi.iconType || li || "square",
          color: (0, Ri.U)(ui),
          value: mi || Wi,
          payload: ei
        }
      })), Gi(Gi(Gi({}, Pi), ei.e.getWithHeight(Ii, mi)), {}, {
        payload: vi,
        item: Ii
      })
    }
  },
  9311: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li
    });
    var ei = Ui(9314),
      Ri = Ui.n(ei),
      Wi = Ui(8590),
      mi = Ui.n(Wi);

    function li(ii, ui, Ui) {
      return !0 === ui ? Ri()(ii, Ui) : mi()(ui) ? Ri()(ii, ui) : ii
    }
  },
  8793: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => vi,
      g: () => Ii,
      k: () => li,
      o: () => Si,
      s: () => Pi
    });
    var ei = Ui(80),
      Ri = Ui(8432),
      Wi = Ui.n(Ri);

    function mi(ii) {
      return mi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
        return typeof ii
      } : function(ii) {
        return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
      }, mi(ii)
    }
    var li = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "NS", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      Gi = ["points", "pathLength"],
      Ii = {
        svg: ["viewBox", "children"],
        polygon: Gi,
        polyline: Gi
      },
      vi = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      Si = function(ii, ui) {
        if (!ii || "function" === typeof ii || "boolean" === typeof ii) return null;
        var Ui = ii;
        if ((0, ei.isValidElement)(ii) && (Ui = ii.props), !Wi()(Ui)) return null;
        var Ri = {};
        return Object.keys(Ui).forEach((function(ii) {
          vi.includes(ii) && (Ri[ii] = ui || function(ui) {
            return Ui[ii](Ui, ui)
          })
        })), Ri
      },
      Pi = function(ii, ui, Ui) {
        if (!Wi()(ii) || "object" !== mi(ii)) return null;
        var ei = null;
        return Object.keys(ii).forEach((function(Ri) {
          var Wi = ii[Ri];
          vi.includes(Ri) && "function" === typeof Wi && (ei || (ei = {}), ei[Ri] = function(ii, ui, Ui) {
            return function(ei) {
              return ii(ui, Ui, ei), null
            }
          }(Wi, ui, Ui))
        })), ei
      }
  },
  8784: (ii, ui) => {
    var Ui, ei = Symbol.for("react.element"),
      Ri = Symbol.for("react.portal"),
      Wi = Symbol.for("react.fragment"),
      mi = Symbol.for("react.strict_mode"),
      li = Symbol.for("react.profiler"),
      Gi = Symbol.for("react.provider"),
      Ii = Symbol.for("react.context"),
      vi = Symbol.for("react.server_context"),
      Si = Symbol.for("react.forward_ref"),
      Pi = Symbol.for("react.suspense"),
      Di = Symbol.for("react.suspense_list"),
      Zi = Symbol.for("react.memo"),
      Xi = Symbol.for("react.lazy"),
      Qi = Symbol.for("react.offscreen");

    function zi(ii) {
      if ("object" === typeof ii && null !== ii) {
        var ui = ii.$$typeof;
        switch (ui) {
          case ei:
            switch (ii = ii.type) {
              case Wi:
              case li:
              case mi:
              case Pi:
              case Di:
                return ii;
              default:
                switch (ii = ii && ii.$$typeof) {
                  case vi:
                  case Ii:
                  case Si:
                  case Xi:
                  case Zi:
                  case Gi:
                    return ii;
                  default:
                    return ui
                }
            }
          case Ri:
            return ui
        }
      }
    }
    Ui = Symbol.for("react.module.reference"), ui.isFragment = function(ii) {
      return zi(ii) === Wi
    }
  },
  8781: (ii, ui, Ui) => {
    ii.exports = Ui(8784)
  },
  8421: (ii, ui, Ui) => {
    function ei(ii) {
      var ui, Ui, Ri = "";
      if ("string" == typeof ii || "number" == typeof ii) Ri += ii;
      else if ("object" == typeof ii)
        if (Array.isArray(ii)) {
          var Wi = ii.length;
          for (ui = 0; ui < Wi; ui++) ii[ui] && (Ui = ei(ii[ui])) && (Ri && (Ri += " "), Ri += Ui)
        } else
          for (Ui in ii) ii[Ui] && (Ri && (Ri += " "), Ri += Ui);
      return Ri
    }
    Ui.d(ui, {
      c: () => Ri
    });
    const Ri = function() {
      for (var ii, ui, Ui = 0, Ri = "", Wi = arguments.length; Ui < Wi; Ui++)(ii = arguments[Ui]) && (ui = ei(ii)) && (Ri && (Ri += " "), Ri += ui);
      return Ri
    }
  },
  9476: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      i: () => li
    });
    var ei = Ui(9482),
      Ri = Ui(9485);

    function Wi() {
      var ii, ui, Ui = (0, Ri.e)().unknown(void 0),
        mi = Ui.domain,
        li = Ui.range,
        Gi = 0,
        Ii = 1,
        vi = !1,
        Si = 0,
        Pi = 0,
        Di = .5;

      function Zi() {
        var Ui = mi().length,
          ei = Ii < Gi,
          Ri = ei ? Ii : Gi,
          Wi = ei ? Gi : Ii;
        ii = (Wi - Ri) / Math.max(1, Ui - Si + 2 * Pi), vi && (ii = Math.floor(ii)), Ri += (Wi - Ri - ii * (Ui - Si)) * Di, ui = ii * (1 - Si), vi && (Ri = Math.round(Ri), ui = Math.round(ui));
        var Zi = function(ii, ui, Ui) {
          ii = +ii, ui = +ui, Ui = (Ri = arguments.length) < 2 ? (ui = ii, ii = 0, 1) : Ri < 3 ? 1 : +Ui;
          for (var ei = -1, Ri = 0 | Math.max(0, Math.ceil((ui - ii) / Ui)), Wi = new Array(Ri); ++ei < Ri;) Wi[ei] = ii + ei * Ui;
          return Wi
        }(Ui).map((function(ui) {
          return Ri + ii * ui
        }));
        return li(ei ? Zi.reverse() : Zi)
      }
      return delete Ui.unknown, Ui.domain = function(ii) {
        return arguments.length ? (mi(ii), Zi()) : mi()
      }, Ui.range = function(ii) {
        return arguments.length ? ([Gi, Ii] = ii, Gi = +Gi, Ii = +Ii, Zi()) : [Gi, Ii]
      }, Ui.rangeRound = function(ii) {
        return [Gi, Ii] = ii, Gi = +Gi, Ii = +Ii, vi = !0, Zi()
      }, Ui.bandwidth = function() {
        return ui
      }, Ui.step = function() {
        return ii
      }, Ui.round = function(ii) {
        return arguments.length ? (vi = !!ii, Zi()) : vi
      }, Ui.padding = function(ii) {
        return arguments.length ? (Si = Math.min(1, Pi = +ii), Zi()) : Si
      }, Ui.paddingInner = function(ii) {
        return arguments.length ? (Si = Math.min(1, ii), Zi()) : Si
      }, Ui.paddingOuter = function(ii) {
        return arguments.length ? (Pi = +ii, Zi()) : Pi
      }, Ui.align = function(ii) {
        return arguments.length ? (Di = Math.max(0, Math.min(1, ii)), Zi()) : Di
      }, Ui.copy = function() {
        return Wi(mi(), [Gi, Ii]).round(vi).paddingInner(Si).paddingOuter(Pi).align(Di)
      }, ei.f.apply(Zi(), arguments)
    }

    function mi(ii) {
      var ui = ii.copy;
      return ii.padding = ii.paddingOuter, delete ii.paddingInner, delete ii.paddingOuter, ii.copy = function() {
        return mi(ui())
      }, ii
    }

    function li() {
      return mi(Wi.apply(null, arguments).paddingInner(1))
    }
  },
  9482: (ii, ui, Ui) => {
    function ei(ii, ui) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(ii);
          break;
        default:
          this.range(ui).domain(ii)
      }
      return this
    }

    function Ri(ii, ui) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof ii ? this.interpolator(ii) : this.range(ii);
          break;
        default:
          this.domain(ii), "function" === typeof ui ? this.interpolator(ui) : this.range(ui)
      }
      return this
    }
    Ui.d(ui, {
      d: () => Ri,
      f: () => ei
    })
  },
  9485: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi,
      h: () => Ii
    });
    class ei extends Map {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : li;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: ui
            }
          }), null != ii)
          for (const [Ui, ei] of ii) this.set(Ui, ei)
      }
      get(ii) {
        return super.get(Ri(this, ii))
      }
      has(ii) {
        return super.has(Ri(this, ii))
      }
      set(ii, ui) {
        return super.set(Wi(this, ii), ui)
      }
      delete(ii) {
        return super.delete(mi(this, ii))
      }
    }
    Set;

    function Ri(ii, ui) {
      let {
        _intern: Ui,
        _key: ei
      } = ii;
      const Ri = ei(ui);
      return Ui.has(Ri) ? Ui.get(Ri) : ui
    }

    function Wi(ii, ui) {
      let {
        _intern: Ui,
        _key: ei
      } = ii;
      const Ri = ei(ui);
      return Ui.has(Ri) ? Ui.get(Ri) : (Ui.set(Ri, ui), ui)
    }

    function mi(ii, ui) {
      let {
        _intern: Ui,
        _key: ei
      } = ii;
      const Ri = ei(ui);
      return Ui.has(Ri) && (ui = Ui.get(Ri), Ui.delete(Ri)), ui
    }

    function li(ii) {
      return null !== ii && "object" === typeof ii ? ii.valueOf() : ii
    }
    var Gi = Ui(9482);
    const Ii = Symbol("implicit");

    function vi() {
      var ii = new ei,
        ui = [],
        Ui = [],
        Ri = Ii;

      function Wi(ei) {
        let Wi = ii.get(ei);
        if (void 0 === Wi) {
          if (Ri !== Ii) return Ri;
          ii.set(ei, Wi = ui.push(ei) - 1)
        }
        return Ui[Wi % Ui.length]
      }
      return Wi.domain = function(Ui) {
        if (!arguments.length) return ui.slice();
        ui = [], ii = new ei;
        for (const ei of Ui) ii.has(ei) || ii.set(ei, ui.push(ei) - 1);
        return Wi
      }, Wi.range = function(ii) {
        return arguments.length ? (Ui = Array.from(ii), Wi) : Ui.slice()
      }, Wi.unknown = function(ii) {
        return arguments.length ? (Ri = ii, Wi) : Ri
      }, Wi.copy = function() {
        return vi(ui, Ui).unknown(Ri)
      }, Gi.f.apply(Wi, arguments), Wi
    }
  },
  9556: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ei
    });
    Array.prototype.slice;

    function ei(ii) {
      return "object" === typeof ii && "length" in ii ? ii : Array.from(ii)
    }
  },
  9424: (ii, ui, Ui) => {
    function ei(ii) {
      return function() {
        return ii
      }
    }
    Ui.d(ui, {
      b: () => ei
    })
  },
  9430: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ii
    });
    const ei = Math.PI,
      Ri = 2 * ei,
      Wi = 1e-6,
      mi = Ri - Wi;

    function li(ii) {
      this._ += ii[0];
      for (let ui = 1, Ui = ii.length; ui < Ui; ++ui) this._ += arguments[ui] + ii[ui]
    }
    class Gi {
      constructor(ii) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == ii ? li : function(ii) {
          let ui = Math.floor(ii);
          if (!(ui >= 0)) throw new Error(`invalid digits: ${ii}`);
          if (ui > 15) return li;
          const Ui = 10 ** ui;
          return function(ii) {
            this._ += ii[0];
            for (let ui = 1, ei = ii.length; ui < ei; ++ui) this._ += Math.round(arguments[ui] * Ui) / Ui + ii[ui]
          }
        }(ii)
      }
      moveTo(ii, ui) {
        this._append`M${this._x0=this._x1=+ii},${this._y0=this._y1=+ui}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(ii, ui) {
        this._append`L${this._x1=+ii},${this._y1=+ui}`
      }
      quadraticCurveTo(ii, ui, Ui, ei) {
        this._append`Q${+ii},${+ui},${this._x1=+Ui},${this._y1=+ei}`
      }
      bezierCurveTo(ii, ui, Ui, ei, Ri, Wi) {
        this._append`C${+ii},${+ui},${+Ui},${+ei},${this._x1=+Ri},${this._y1=+Wi}`
      }
      arcTo(ii, ui, Ui, Ri, mi) {
        if (ii = +ii, ui = +ui, Ui = +Ui, Ri = +Ri, (mi = +mi) < 0) throw new Error(`negative radius: ${mi}`);
        let li = this._x1,
          Gi = this._y1,
          Ii = Ui - ii,
          vi = Ri - ui,
          Si = li - ii,
          Pi = Gi - ui,
          Di = Si * Si + Pi * Pi;
        if (null === this._x1) this._append`M${this._x1=ii},${this._y1=ui}`;
        else if (Di > Wi)
          if (Math.abs(Pi * Ii - vi * Si) > Wi && mi) {
            let Zi = Ui - li,
              Xi = Ri - Gi,
              Qi = Ii * Ii + vi * vi,
              zi = Zi * Zi + Xi * Xi,
              Yi = Math.sqrt(Qi),
              di = Math.sqrt(Di),
              si = mi * Math.tan((ei - Math.acos((Qi + Di - zi) / (2 * Yi * di))) / 2),
              Oi = si / di,
              ti = si / Yi;
            Math.abs(Oi - 1) > Wi && this._append`L${ii+Oi*Si},${ui+Oi*Pi}`, this._append`A${mi},${mi},0,0,${+(Pi*Zi>Si*Xi)},${this._x1=ii+ti*Ii},${this._y1=ui+ti*vi}`
          } else this._append`L${this._x1=ii},${this._y1=ui}`;
        else;
      }
      arc(ii, ui, Ui, li, Gi, Ii) {
        if (ii = +ii, ui = +ui, Ii = !!Ii, (Ui = +Ui) < 0) throw new Error(`negative radius: ${Ui}`);
        let vi = Ui * Math.cos(li),
          Si = Ui * Math.sin(li),
          Pi = ii + vi,
          Di = ui + Si,
          Zi = 1 ^ Ii,
          Xi = Ii ? li - Gi : Gi - li;
        null === this._x1 ? this._append`M${Pi},${Di}` : (Math.abs(this._x1 - Pi) > Wi || Math.abs(this._y1 - Di) > Wi) && this._append`L${Pi},${Di}`, Ui && (Xi < 0 && (Xi = Xi % Ri + Ri), Xi > mi ? this._append`A${Ui},${Ui},0,1,${Zi},${ii-vi},${ui-Si}A${Ui},${Ui},0,1,${Zi},${this._x1=Pi},${this._y1=Di}` : Xi > Wi && this._append`A${Ui},${Ui},0,${+(Xi>=ei)},${Zi},${this._x1=ii+Ui*Math.cos(Gi)},${this._y1=ui+Ui*Math.sin(Gi)}`)
      }
      rect(ii, ui, Ui, ei) {
        this._append`M${this._x0=this._x1=+ii},${this._y0=this._y1=+ui}h${Ui=+Ui}v${+ei}h${-Ui}Z`
      }
      toString() {
        return this._
      }
    }

    function Ii(ii) {
      let ui = 3;
      return ii.digits = function(Ui) {
        if (!arguments.length) return ui;
        if (null == Ui) ui = null;
        else {
          const ii = Math.floor(Ui);
          if (!(ii >= 0)) throw new RangeError(`invalid digits: ${Ui}`);
          ui = ii
        }
        return ii
      }, () => new Gi(ui)
    }
    Gi.prototype
  },
  9289: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi
    });
    var ei = !0,
      Ri = "Invariant failed";

    function Wi(ii, ui) {
      if (!ii) {
        if (ei) throw new Error(Ri);
        var Ui = "function" === typeof ui ? ui() : ui,
          Wi = Ui ? "".concat(Ri, ": ").concat(Ui) : Ri;
        throw new Error(Wi)
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);