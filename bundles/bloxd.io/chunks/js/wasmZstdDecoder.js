(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var tt = __webpack_require__.u,
        rt = __webpack_require__.e,
        Bt = {},
        kt = {};
      __webpack_require__.u = function(rt) {
        return tt(rt) + (Bt.hasOwnProperty(rt) ? "?" + Bt[rt] : "")
      }, __webpack_require__.e = function(St) {
        return rt(St).catch((function(rt) {
          var Nt = kt.hasOwnProperty(St) ? kt[St] : 4;
          if (Nt < 1) {
            var gt = tt(St);
            if (rt.message = "Loading chunk " + St + " failed after 4 retries.\n(" + gt + ")", rt.request = gt, Bt[St] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete kt[St]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === rt.code) {
              var Lt = __webpack_require__.miniCssF(St);
              rt.message = rt.message.replace("Loading chunk", "Loading CSS chunk").replace(gt, Lt), rt.request = Lt, "function" === typeof reportError ? reportError(rt) : console.error(rt);
              var Yt = [];
              return __webpack_require__.f.j(St, Yt), Promise.all(Yt)
            }
            throw rt
          }
          return new Promise((function(tt) {
            var rt = 4 - Nt + 1;
            setTimeout((function() {
              var rt = "cache-bust=" + Date.now();
              Bt[St] = rt, kt[St] = Nt - 1, tt(__webpack_require__.e(St))
            }), function(tt) {
              return 500 * Math.pow(2, tt)
            }(rt))
          }))
        }))
      }
    }
  })();

  function tt(tt) {
    return tt instanceof Error ? tt.message : String(tt)
  }
  const rt = ArrayBuffer,
    Bt = Uint8Array,
    kt = Uint16Array,
    St = Int16Array,
    Nt = Int32Array,
    gt = (tt, rt, kt) => {
      if (Bt.prototype.slice) return Bt.prototype.slice.call(tt, rt, kt);
      (null == rt || rt < 0) && (rt = 0), (null == kt || kt > tt.length) && (kt = tt.length);
      const St = new Bt(kt - rt);
      return St.set(tt.subarray(rt, kt)), St
    },
    Lt = (tt, rt, kt, St) => {
      if (Bt.prototype.fill) return Bt.prototype.fill.call(tt, rt, kt, St);
      for ((null == kt || kt < 0) && (kt = 0), (null == St || St > tt.length) && (St = tt.length); kt < St; ++kt) tt[kt] = rt;
      return tt
    },
    Yt = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    Dt = (tt, rt, Bt) => {
      const kt = new Error(rt || Yt[tt]);
      if (kt.code = tt, Error.captureStackTrace && Error.captureStackTrace(kt, Dt), !Bt) throw kt;
      return kt
    },
    dt = (tt, rt, Bt) => {
      let kt = 0,
        St = 0;
      for (; kt < Bt; ++kt) St |= tt[rt++] << (kt << 3);
      return St
    },
    xt = (tt, rt) => {
      const kt = tt[0] | tt[1] << 8 | tt[2] << 16;
      if (3126568 == kt && 253 == tt[3]) {
        const kt = tt[4],
          St = kt >> 5 & 1,
          gt = kt >> 2 & 1,
          Lt = 3 & kt,
          Yt = kt >> 6;
        8 & kt && Dt(0);
        let xt = 6 - St;
        const nt = 3 == Lt ? 4 : Lt,
          Ut = dt(tt, xt, nt);
        xt += nt;
        const Mt = Yt ? 1 << Yt : St,
          it = dt(tt, xt, Mt) + (1 == Yt && 256);
        let Wt = it;
        if (!St) {
          const rt = 1 << 10 + (tt[5] >> 3);
          Wt = rt + (rt >> 3) * (7 & tt[5])
        }
        Wt > 2145386496 && Dt(1);
        const ft = new Bt((1 == rt ? it || Wt : rt ? 0 : Wt) + 12);
        return ft[0] = 1, ft[4] = 4, ft[8] = 8, {
          b: xt + Mt,
          y: 0,
          l: 0,
          d: Ut,
          w: rt && 1 != rt ? rt : ft.subarray(12),
          e: Wt,
          o: new Nt(ft.buffer, 0, 3),
          u: it,
          c: gt,
          m: Math.min(131072, Wt)
        }
      }
      if (25481893 == (kt >> 4 | tt[3] << 20)) return 8 + (((St = tt)[gt = 4] | St[gt + 1] << 8 | St[gt + 2] << 16 | St[gt + 3] << 24) >>> 0);
      var St, gt;
      Dt(0)
    },
    nt = tt => {
      let rt = 0;
      for (; 1 << rt <= tt; ++rt);
      return rt - 1
    },
    Ut = (tt, Nt, gt) => {
      let Lt = 4 + (Nt << 3);
      const Yt = 5 + (15 & tt[Nt]);
      Yt > gt && Dt(3);
      const dt = 1 << Yt;
      let xt = dt,
        Ut = -1,
        Mt = -1,
        it = -1,
        Wt = dt;
      const ft = new rt(512 + (dt << 2)),
        Kt = new St(ft, 0, 256),
        Zt = new kt(ft, 0, 256),
        Xt = new kt(ft, 512, dt),
        Qt = 512 + (dt << 1),
        wt = new Bt(ft, Qt, dt),
        ht = new Bt(ft, Qt + dt);
      for (; Ut < 255 && xt > 0;) {
        const rt = nt(xt + 1),
          Bt = Lt >> 3,
          kt = (1 << rt + 1) - 1;
        let St = (tt[Bt] | tt[Bt + 1] << 8 | tt[Bt + 2] << 16) >> (7 & Lt) & kt;
        const Nt = (1 << rt) - 1,
          gt = kt - xt - 1,
          Yt = St & Nt;
        if (Yt < gt ? (Lt += rt, St = Yt) : (Lt += rt + 1, St > Nt && (St -= gt)), Kt[++Ut] = --St, -1 == St ? (xt += St, wt[--Wt] = Ut) : xt -= St, !St)
          do {
            const rt = Lt >> 3;
            Mt = (tt[rt] | tt[rt + 1] << 8) >> (7 & Lt) & 3, Lt += 2, Ut += Mt
          } while (3 == Mt)
      }(Ut > 255 || xt) && Dt(0);
      let Ot = 0;
      const jt = (dt >> 1) + (dt >> 3) + 3,
        Pt = dt - 1;
      for (let rt = 0; rt <= Ut; ++rt) {
        const tt = Kt[rt];
        if (tt < 1) Zt[rt] = -tt;
        else
          for (it = 0; it < tt; ++it) {
            wt[Ot] = rt;
            do {
              Ot = Ot + jt & Pt
            } while (Ot >= Wt)
          }
      }
      for (Ot && Dt(0), it = 0; it < dt; ++it) {
        const tt = Zt[wt[it]]++,
          rt = ht[it] = Yt - nt(tt);
        Xt[it] = (tt << rt) - dt
      }
      return [Lt + 7 >> 3, {
        b: Yt,
        s: wt,
        n: ht,
        t: Xt
      }]
    },
    Mt = Ut(new Bt([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    it = Ut(new Bt([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    Wt = Ut(new Bt([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    ft = (tt, rt) => {
      const Bt = tt.length,
        kt = new Nt(Bt);
      for (let St = 0; St < Bt; ++St) kt[St] = rt, rt += 1 << tt[St];
      return kt
    },
    Kt = new Bt(new Nt([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    Zt = ft(Kt, 0),
    Xt = new Bt(new Nt([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    Qt = ft(Xt, 3),
    wt = (tt, rt, Bt) => {
      const kt = tt.length,
        St = rt.length,
        Nt = tt[kt - 1],
        gt = (1 << Bt.b) - 1,
        Lt = -Bt.b;
      Nt || Dt(0);
      let Yt = 0,
        dt = Bt.b,
        xt = (kt << 3) - 8 + nt(Nt) - dt,
        Ut = -1;
      for (; xt > Lt && Ut < St;) {
        const kt = xt >> 3;
        Yt = (Yt << dt | (tt[kt] | tt[kt + 1] << 8 | tt[kt + 2] << 16) >> (7 & xt)) & gt, rt[++Ut] = Bt.s[Yt], xt -= dt = Bt.n[Yt]
      }
      xt == Lt && Ut + 1 == St || Dt(0)
    },
    ht = (tt, rt, Bt) => {
      let kt = 6;
      const St = rt.length + 3 >> 2,
        Nt = St << 1,
        gt = St + Nt;
      wt(tt.subarray(kt, kt += tt[0] | tt[1] << 8), rt.subarray(0, St), Bt), wt(tt.subarray(kt, kt += tt[2] | tt[3] << 8), rt.subarray(St, Nt), Bt), wt(tt.subarray(kt, kt += tt[4] | tt[5] << 8), rt.subarray(Nt, gt), Bt), wt(tt.subarray(kt), rt.subarray(gt), Bt)
    },
    Ot = (tt, rt, St) => {
      let Nt = rt.b;
      const Yt = tt[Nt],
        dt = Yt >> 1 & 3;
      rt.l = 1 & Yt;
      const xt = Yt >> 3 | tt[Nt + 1] << 5 | tt[Nt + 2] << 13,
        ft = (Nt += 3) + xt;
      if (1 == dt) {
        if (Nt >= tt.length) return;
        return rt.b = Nt + 1, St ? (Lt(St, tt[Nt], rt.y, rt.y += xt), St) : Lt(new Bt(xt), tt[Nt])
      }
      if (!(ft > tt.length)) {
        if (0 == dt) return rt.b = ft, St ? (St.set(tt.subarray(Nt, ft), rt.y), rt.y += xt, St) : gt(tt, Nt, ft);
        if (2 == dt) {
          const Yt = tt[Nt],
            dt = 3 & Yt,
            xt = Yt >> 2 & 3;
          let Ot = Yt >> 4,
            jt = 0,
            Pt = 0;
          dt < 2 ? 1 & xt ? Ot |= tt[++Nt] << 4 | (2 & xt && tt[++Nt] << 12) : Ot = Yt >> 3 : (Pt = xt, xt < 2 ? (Ot |= (63 & tt[++Nt]) << 4, jt = tt[Nt] >> 6 | tt[++Nt] << 2) : 2 == xt ? (Ot |= tt[++Nt] << 4 | (3 & tt[++Nt]) << 12, jt = tt[Nt] >> 2 | tt[++Nt] << 6) : (Ot |= tt[++Nt] << 4 | (63 & tt[++Nt]) << 12, jt = tt[Nt] >> 6 | tt[++Nt] << 2 | tt[++Nt] << 10)), ++Nt;
          let ct = St ? St.subarray(rt.y, rt.y + rt.m) : new Bt(rt.m),
            bt = ct.length - Ot;
          if (bt < 0 && Dt(0), 0 == dt) ct.set(tt.subarray(Nt, Nt += Ot), bt);
          else if (1 == dt) Lt(ct, tt[Nt++], bt);
          else {
            let St = rt.h;
            if (2 == dt) {
              const gt = ((tt, rt) => {
                let St = 0,
                  Nt = -1;
                const gt = new Bt(292),
                  Yt = tt[rt],
                  dt = gt.subarray(0, 256),
                  xt = gt.subarray(256, 268),
                  Mt = new kt(gt.buffer, 268);
                if (Yt < 128) {
                  const [Bt, kt] = Ut(tt, rt + 1, 6), St = Bt << 3, gt = tt[rt += Yt];
                  gt || Dt(0);
                  let Lt = 0,
                    xt = 0,
                    Mt = kt.b,
                    it = Mt,
                    Wt = (++rt << 3) - 8 + nt(gt);
                  for (; Nt > 254 && Dt(0), Wt -= Mt, !(Wt < St);) {
                    let rt = Wt >> 3;
                    if (Lt += (tt[rt] | tt[rt + 1] << 8) >> (7 & Wt) & (1 << Mt) - 1, dt[++Nt] = kt.s[Lt], Wt -= it, Wt < St) break;
                    rt = Wt >> 3, xt += (tt[rt] | tt[rt + 1] << 8) >> (7 & Wt) & (1 << it) - 1, dt[++Nt] = kt.s[xt], Mt = kt.n[Lt], Lt = kt.t[Lt], it = kt.n[xt], xt = kt.t[xt]
                  }++Nt > 255 && Dt(0)
                } else {
                  for (Nt = Yt - 127; St < Nt; St += 2) {
                    const Bt = tt[++rt];
                    dt[St] = Bt >> 4, dt[St + 1] = 15 & Bt
                  }++rt
                }
                let it = 0;
                for (St = 0; St < Nt; ++St) {
                  const tt = dt[St];
                  tt > 11 && Dt(0), it += tt && 1 << tt - 1
                }
                const Wt = nt(it) + 1,
                  ft = 1 << Wt,
                  Kt = ft - it;
                for (Kt & Kt - 1 && Dt(0), dt[Nt++] = nt(Kt) + 1, St = 0; St < Nt; ++St) {
                  const tt = dt[St];
                  ++xt[dt[St] = tt && Wt + 1 - tt]
                }
                const Zt = new Bt(ft << 1),
                  Xt = Zt.subarray(0, ft),
                  Qt = Zt.subarray(ft);
                for (Mt[Wt] = 0, St = Wt; St > 0; --St) {
                  const tt = Mt[St];
                  Lt(Qt, St, tt, Mt[St - 1] = tt + xt[St] * (1 << Wt - St))
                }
                for (Mt[0] != ft && Dt(0), St = 0; St < Nt; ++St) {
                  const tt = dt[St];
                  if (tt) {
                    const rt = Mt[tt];
                    Lt(Xt, St, rt, Mt[tt] = rt + (1 << Wt - tt))
                  }
                }
                return [rt, {
                  n: Qt,
                  b: Wt,
                  s: Xt
                }]
              })(tt, Nt);
              jt += Nt - (Nt = gt[0]), rt.h = St = gt[1]
            } else St || Dt(0);
            (Pt ? ht : wt)(tt.subarray(Nt, Nt += jt), ct.subarray(bt), St)
          }
          let mt = tt[Nt++];
          if (mt) {
            255 == mt ? mt = 32512 + (tt[Nt++] | tt[Nt++] << 8) : mt > 127 && (mt = mt - 128 << 8 | tt[Nt++]);
            const Lt = tt[Nt++];
            3 & Lt && Dt(0);
            const Yt = [it, Wt, Mt];
            for (let St = 2; St > -1; --St) {
              const gt = Lt >> 2 + (St << 1) & 3;
              if (1 == gt) {
                const rt = new Bt([0, 0, tt[Nt++]]);
                Yt[St] = {
                  s: rt.subarray(2, 3),
                  n: rt.subarray(0, 1),
                  t: new kt(rt.buffer, 0, 1),
                  b: 0
                }
              } else 2 == gt ? [Nt, Yt[St]] = Ut(tt, Nt, 9 - (1 & St)) : 3 == gt && (rt.t || Dt(0), Yt[St] = rt.t[St])
            }
            const [dt, xt, wt] = rt.t = Yt, ht = tt[ft - 1];
            ht || Dt(0);
            let Ot = (ft << 3) - 8 + nt(ht) - wt.b,
              jt = Ot >> 3,
              Pt = 0,
              yt = (tt[jt] | tt[jt + 1] << 8) >> (7 & Ot) & (1 << wt.b) - 1;
            jt = (Ot -= xt.b) >> 3;
            let Ft = (tt[jt] | tt[jt + 1] << 8) >> (7 & Ot) & (1 << xt.b) - 1;
            jt = (Ot -= dt.b) >> 3;
            let pt = (tt[jt] | tt[jt + 1] << 8) >> (7 & Ot) & (1 << dt.b) - 1;
            for (++mt; --mt;) {
              const Bt = wt.s[yt],
                kt = wt.n[yt],
                St = dt.s[pt],
                Nt = dt.n[pt],
                gt = xt.s[Ft],
                Lt = xt.n[Ft];
              jt = (Ot -= gt) >> 3;
              const Yt = 1 << gt;
              let nt = Yt + ((tt[jt] | tt[jt + 1] << 8 | tt[jt + 2] << 16 | tt[jt + 3] << 24) >>> (7 & Ot) & Yt - 1);
              jt = (Ot -= Xt[St]) >> 3;
              let Ut = Qt[St] + ((tt[jt] | tt[jt + 1] << 8 | tt[jt + 2] << 16) >> (7 & Ot) & (1 << Xt[St]) - 1);
              jt = (Ot -= Kt[Bt]) >> 3;
              const Mt = Zt[Bt] + ((tt[jt] | tt[jt + 1] << 8 | tt[jt + 2] << 16) >> (7 & Ot) & (1 << Kt[Bt]) - 1);
              if ((Ot < 0 || bt + Mt > ct.length || Pt + Mt + Ut > ct.length) && Dt(0), jt = (Ot -= kt) >> 3, yt = wt.t[yt] + ((tt[jt] | tt[jt + 1] << 8) >> (7 & Ot) & (1 << kt) - 1), jt = (Ot -= Nt) >> 3, pt = dt.t[pt] + ((tt[jt] | tt[jt + 1] << 8) >> (7 & Ot) & (1 << Nt) - 1), jt = (Ot -= Lt) >> 3, Ft = xt.t[Ft] + ((tt[jt] | tt[jt + 1] << 8) >> (7 & Ot) & (1 << Lt) - 1), nt > 3) rt.o[2] = rt.o[1], rt.o[1] = rt.o[0], rt.o[0] = nt -= 3;
              else {
                const tt = nt - (0 != Mt);
                tt ? (nt = 3 == tt ? rt.o[0] - 1 : rt.o[tt], tt > 1 && (rt.o[2] = rt.o[1]), rt.o[1] = rt.o[0], rt.o[0] = nt) : nt = rt.o[0]
              }
              for (let tt = 0; tt < Mt; ++tt) ct[Pt + tt] = ct[bt + tt];
              Pt += Mt, bt += Mt;
              let it = Pt - nt;
              if (it < 0) {
                let tt = -it;
                const Bt = rt.e + it;
                Bt < 0 && Dt(4), tt > Ut && (tt = Ut);
                for (let kt = 0; kt < tt; ++kt) ct[Pt + kt] = rt.w[Bt + kt];
                Pt += tt, Ut -= tt, it = 0
              }
              for (let tt = 0; tt < Ut; ++tt) ct[Pt + tt] = ct[it + tt];
              Pt += Ut
            }
            if (Pt != bt)
              for (; bt < ct.length;) ct[Pt++] = ct[bt++];
            else Pt = ct.length;
            St ? rt.y += Pt : ct = gt(ct, 0, Pt)
          } else if (St) {
            if (rt.y += Ot, bt)
              for (let tt = 0; tt < Ot; ++tt) ct[tt] = ct[bt + tt]
          } else bt && (ct = gt(ct, bt));
          return rt.b = ft, ct
        }
        Dt(2)
      }
    };
  class jt {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(tt) {
      this.size = tt
    }
    push(tt) {
      if (this.done) return;
      if (this.parts.push(tt), this.held += tt.length, this.held < this.needed) return;
      const rt = ((tt, rt) => {
        if (1 == tt.length) return tt[0];
        const kt = new Bt(rt);
        for (let Bt = 0, St = 0; Bt < tt.length; ++Bt) {
          const rt = tt[Bt];
          kt.set(rt, St), St += rt.length
        }
        return kt
      })(this.parts, this.held);
      let kt = this.st;
      if (!kt) {
        const tt = xt(rt, new Bt(0));
        "number" != typeof tt && tt.u === this.size || Dt(0, `not a zstd frame of ${this.size} bytes`), kt = this.st = xt(rt, 1), kt.e = 0, this.output = kt.w
      }
      for (;;) {
        const tt = rt.length - kt.b;
        if (tt < 3) {
          this.needed = 3;
          break
        }
        const Bt = rt[kt.b],
          St = Bt >> 1 & 3;
        3 == St && Dt(2);
        const Nt = Bt >> 3 | rt[kt.b + 1] << 5 | rt[kt.b + 2] << 13;
        Nt > kt.m && Dt(0), 0 == St && kt.y + Nt > kt.u && Dt(0);
        const gt = 1 == St ? 4 : 3 + Nt;
        if (tt < gt) {
          this.needed = gt;
          break
        }
        if (Ot(rt, kt, kt.w) || Dt(5), kt.e = kt.y, (kt.y > kt.u || kt.l && kt.y != kt.u) && Dt(0), kt.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = kt.y;
      const St = rt.subarray(kt.b);
      this.parts = St.length ? [St] : [], this.held = St.length, kt.b = 0
    }
  }
  class Pt {
    post;
    href = "";
    Ax = null;
    given = 0;
    stopped = !1;
    constructor(tt) {
      this.post = tt
    }
    take(rt) {
      if (!this.stopped) try {
        this.answer(rt)
      } catch (Bt) {
        this.stop(Bt instanceof RangeError ? `out of memory decoding ${this.href}: ${tt(Bt)}` : `${this.href} did not decode: ${tt(Bt)}`)
      }
    }
    answer(tt) {
      if (null === this.Ax) {
        const [rt, Bt] = tt;
        return this.href = rt, void(this.Ax = new jt(Bt))
      }
      if (null === tt) return void this.stop(`${this.href} ended before its module did`);
      const rt = this.Ax;
      rt.push(tt);
      const {
        output: Bt,
        decoded: kt
      } = rt;
      if (null !== Bt && kt > this.given) {
        const tt = Bt.slice(this.given, kt).buffer;
        this.given = kt, this.post(tt, [tt])
      }
      rt.done && this.stop(!0)
    }
    stop(tt) {
      this.stopped = !0, this.post(tt)
    }
  }
  const ct = globalThis.WorkerGlobalScope;
  if (void 0 !== ct && globalThis instanceof ct) {
    const tt = globalThis,
      rt = new Pt((function(rt) {
        let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        tt.postMessage(rt, Bt)
      }));
    tt.addEventListener("message", (tt => {
      let {
        data: Bt
      } = tt;
      rt.take(Bt)
    }))
  }
})();