(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var mm = __webpack_require__.u,
        xm = __webpack_require__.e,
        Qm = {},
        am = {};
      __webpack_require__.u = function(xm) {
        return mm(xm) + (Qm.hasOwnProperty(xm) ? "?" + Qm[xm] : "")
      }, __webpack_require__.e = function(Xm) {
        return xm(Xm).catch((function(xm) {
          var Om = am.hasOwnProperty(Xm) ? am[Xm] : 4;
          if (Om < 1) {
            var nm = mm(Xm);
            if (xm.message = "Loading chunk " + Xm + " failed after 4 retries.\n(" + nm + ")", xm.request = nm, Qm[Xm] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete am[Xm]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === xm.code) {
              var gm = __webpack_require__.miniCssF(Xm);
              xm.message = xm.message.replace("Loading chunk", "Loading CSS chunk").replace(nm, gm), xm.request = gm, "function" === typeof reportError ? reportError(xm) : console.error(xm);
              var Ym = [];
              return __webpack_require__.f.j(Xm, Ym), Promise.all(Ym)
            }
            throw xm
          }
          return new Promise((function(mm) {
            var xm = 4 - Om + 1;
            setTimeout((function() {
              var xm = "cache-bust=" + Date.now();
              Qm[Xm] = xm, am[Xm] = Om - 1, mm(__webpack_require__.e(Xm))
            }), function(mm) {
              return 500 * Math.pow(2, mm)
            }(xm))
          }))
        }))
      }
    }
  })();

  function mm(mm) {
    return mm instanceof Error ? mm.message : String(mm)
  }
  const xm = ArrayBuffer,
    Qm = Uint8Array,
    am = Uint16Array,
    Xm = Int16Array,
    Om = Int32Array,
    nm = (mm, xm, am) => {
      if (Qm.prototype.slice) return Qm.prototype.slice.call(mm, xm, am);
      (null == xm || xm < 0) && (xm = 0), (null == am || am > mm.length) && (am = mm.length);
      const Xm = new Qm(am - xm);
      return Xm.set(mm.subarray(xm, am)), Xm
    },
    gm = (mm, xm, am, Xm) => {
      if (Qm.prototype.fill) return Qm.prototype.fill.call(mm, xm, am, Xm);
      for ((null == am || am < 0) && (am = 0), (null == Xm || Xm > mm.length) && (Xm = mm.length); am < Xm; ++am) mm[am] = xm;
      return mm
    },
    Ym = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    cm = (mm, xm, Qm) => {
      const am = new Error(xm || Ym[mm]);
      if (am.code = mm, Error.captureStackTrace && Error.captureStackTrace(am, cm), !Qm) throw am;
      return am
    },
    Km = (mm, xm, Qm) => {
      let am = 0,
        Xm = 0;
      for (; am < Qm; ++am) Xm |= mm[xm++] << (am << 3);
      return Xm
    },
    ym = (mm, xm) => {
      const am = mm[0] | mm[1] << 8 | mm[2] << 16;
      if (3126568 == am && 253 == mm[3]) {
        const am = mm[4],
          Xm = am >> 5 & 1,
          nm = am >> 2 & 1,
          gm = 3 & am,
          Ym = am >> 6;
        8 & am && cm(0);
        let ym = 6 - Xm;
        const em = 3 == gm ? 4 : gm,
          Fm = Km(mm, ym, em);
        ym += em;
        const bm = Ym ? 1 << Ym : Xm,
          Vm = Km(mm, ym, bm) + (1 == Ym && 256);
        let Dm = Vm;
        if (!Xm) {
          const xm = 1 << 10 + (mm[5] >> 3);
          Dm = xm + (xm >> 3) * (7 & mm[5])
        }
        Dm > 2145386496 && cm(1);
        const um = new Qm((1 == xm ? Vm || Dm : xm ? 0 : Dm) + 12);
        return um[0] = 1, um[4] = 4, um[8] = 8, {
          b: ym + bm,
          y: 0,
          l: 0,
          d: Fm,
          w: xm && 1 != xm ? xm : um.subarray(12),
          e: Dm,
          o: new Om(um.buffer, 0, 3),
          u: Vm,
          c: nm,
          m: Math.min(131072, Dm)
        }
      }
      if (25481893 == (am >> 4 | mm[3] << 20)) return 8 + (((Xm = mm)[nm = 4] | Xm[nm + 1] << 8 | Xm[nm + 2] << 16 | Xm[nm + 3] << 24) >>> 0);
      var Xm, nm;
      cm(0)
    },
    em = mm => {
      let xm = 0;
      for (; 1 << xm <= mm; ++xm);
      return xm - 1
    },
    Fm = (mm, Om, nm) => {
      let gm = 4 + (Om << 3);
      const Ym = 5 + (15 & mm[Om]);
      Ym > nm && cm(3);
      const Km = 1 << Ym;
      let ym = Km,
        Fm = -1,
        bm = -1,
        Vm = -1,
        Dm = Km;
      const um = new xm(512 + (Km << 2)),
        Pm = new Xm(um, 0, 256),
        tm = new am(um, 0, 256),
        Jm = new am(um, 512, Km),
        Am = 512 + (Km << 1),
        Zm = new Qm(um, Am, Km),
        km = new Qm(um, Am + Km);
      for (; Fm < 255 && ym > 0;) {
        const xm = em(ym + 1),
          Qm = gm >> 3,
          am = (1 << xm + 1) - 1;
        let Xm = (mm[Qm] | mm[Qm + 1] << 8 | mm[Qm + 2] << 16) >> (7 & gm) & am;
        const Om = (1 << xm) - 1,
          nm = am - ym - 1,
          Ym = Xm & Om;
        if (Ym < nm ? (gm += xm, Xm = Ym) : (gm += xm + 1, Xm > Om && (Xm -= nm)), Pm[++Fm] = --Xm, -1 == Xm ? (ym += Xm, Zm[--Dm] = Fm) : ym -= Xm, !Xm)
          do {
            const xm = gm >> 3;
            bm = (mm[xm] | mm[xm + 1] << 8) >> (7 & gm) & 3, gm += 2, Fm += bm
          } while (3 == bm)
      }(Fm > 255 || ym) && cm(0);
      let om = 0;
      const Sm = (Km >> 1) + (Km >> 3) + 3,
        Tm = Km - 1;
      for (let xm = 0; xm <= Fm; ++xm) {
        const mm = Pm[xm];
        if (mm < 1) tm[xm] = -mm;
        else
          for (Vm = 0; Vm < mm; ++Vm) {
            Zm[om] = xm;
            do {
              om = om + Sm & Tm
            } while (om >= Dm)
          }
      }
      for (om && cm(0), Vm = 0; Vm < Km; ++Vm) {
        const mm = tm[Zm[Vm]]++,
          xm = km[Vm] = Ym - em(mm);
        Jm[Vm] = (mm << xm) - Km
      }
      return [gm + 7 >> 3, {
        b: Ym,
        s: Zm,
        n: km,
        t: Jm
      }]
    },
    bm = Fm(new Qm([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    Vm = Fm(new Qm([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    Dm = Fm(new Qm([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    um = (mm, xm) => {
      const Qm = mm.length,
        am = new Om(Qm);
      for (let Xm = 0; Xm < Qm; ++Xm) am[Xm] = xm, xm += 1 << mm[Xm];
      return am
    },
    Pm = new Qm(new Om([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    tm = um(Pm, 0),
    Jm = new Qm(new Om([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    Am = um(Jm, 3),
    Zm = (mm, xm, Qm) => {
      const am = mm.length,
        Xm = xm.length,
        Om = mm[am - 1],
        nm = (1 << Qm.b) - 1,
        gm = -Qm.b;
      Om || cm(0);
      let Ym = 0,
        Km = Qm.b,
        ym = (am << 3) - 8 + em(Om) - Km,
        Fm = -1;
      for (; ym > gm && Fm < Xm;) {
        const am = ym >> 3;
        Ym = (Ym << Km | (mm[am] | mm[am + 1] << 8 | mm[am + 2] << 16) >> (7 & ym)) & nm, xm[++Fm] = Qm.s[Ym], ym -= Km = Qm.n[Ym]
      }
      ym == gm && Fm + 1 == Xm || cm(0)
    },
    km = (mm, xm, Qm) => {
      let am = 6;
      const Xm = xm.length + 3 >> 2,
        Om = Xm << 1,
        nm = Xm + Om;
      Zm(mm.subarray(am, am += mm[0] | mm[1] << 8), xm.subarray(0, Xm), Qm), Zm(mm.subarray(am, am += mm[2] | mm[3] << 8), xm.subarray(Xm, Om), Qm), Zm(mm.subarray(am, am += mm[4] | mm[5] << 8), xm.subarray(Om, nm), Qm), Zm(mm.subarray(am), xm.subarray(nm), Qm)
    },
    om = (mm, xm, Xm) => {
      let Om = xm.b;
      const Ym = mm[Om],
        Km = Ym >> 1 & 3;
      xm.l = 1 & Ym;
      const ym = Ym >> 3 | mm[Om + 1] << 5 | mm[Om + 2] << 13,
        um = (Om += 3) + ym;
      if (1 == Km) {
        if (Om >= mm.length) return;
        return xm.b = Om + 1, Xm ? (gm(Xm, mm[Om], xm.y, xm.y += ym), Xm) : gm(new Qm(ym), mm[Om])
      }
      if (!(um > mm.length)) {
        if (0 == Km) return xm.b = um, Xm ? (Xm.set(mm.subarray(Om, um), xm.y), xm.y += ym, Xm) : nm(mm, Om, um);
        if (2 == Km) {
          const Ym = mm[Om],
            Km = 3 & Ym,
            ym = Ym >> 2 & 3;
          let om = Ym >> 4,
            Sm = 0,
            Tm = 0;
          Km < 2 ? 1 & ym ? om |= mm[++Om] << 4 | (2 & ym && mm[++Om] << 12) : om = Ym >> 3 : (Tm = ym, ym < 2 ? (om |= (63 & mm[++Om]) << 4, Sm = mm[Om] >> 6 | mm[++Om] << 2) : 2 == ym ? (om |= mm[++Om] << 4 | (3 & mm[++Om]) << 12, Sm = mm[Om] >> 2 | mm[++Om] << 6) : (om |= mm[++Om] << 4 | (63 & mm[++Om]) << 12, Sm = mm[Om] >> 6 | mm[++Om] << 2 | mm[++Om] << 10)), ++Om;
          let rm = Xm ? Xm.subarray(xm.y, xm.y + xm.m) : new Qm(xm.m),
            dm = rm.length - om;
          if (dm < 0 && cm(0), 0 == Km) rm.set(mm.subarray(Om, Om += om), dm);
          else if (1 == Km) gm(rm, mm[Om++], dm);
          else {
            let Xm = xm.h;
            if (2 == Km) {
              const nm = ((mm, xm) => {
                let Xm = 0,
                  Om = -1;
                const nm = new Qm(292),
                  Ym = mm[xm],
                  Km = nm.subarray(0, 256),
                  ym = nm.subarray(256, 268),
                  bm = new am(nm.buffer, 268);
                if (Ym < 128) {
                  const [Qm, am] = Fm(mm, xm + 1, 6), Xm = Qm << 3, nm = mm[xm += Ym];
                  nm || cm(0);
                  let gm = 0,
                    ym = 0,
                    bm = am.b,
                    Vm = bm,
                    Dm = (++xm << 3) - 8 + em(nm);
                  for (; Om > 254 && cm(0), Dm -= bm, !(Dm < Xm);) {
                    let xm = Dm >> 3;
                    if (gm += (mm[xm] | mm[xm + 1] << 8) >> (7 & Dm) & (1 << bm) - 1, Km[++Om] = am.s[gm], Dm -= Vm, Dm < Xm) break;
                    xm = Dm >> 3, ym += (mm[xm] | mm[xm + 1] << 8) >> (7 & Dm) & (1 << Vm) - 1, Km[++Om] = am.s[ym], bm = am.n[gm], gm = am.t[gm], Vm = am.n[ym], ym = am.t[ym]
                  }++Om > 255 && cm(0)
                } else {
                  for (Om = Ym - 127; Xm < Om; Xm += 2) {
                    const Qm = mm[++xm];
                    Km[Xm] = Qm >> 4, Km[Xm + 1] = 15 & Qm
                  }++xm
                }
                let Vm = 0;
                for (Xm = 0; Xm < Om; ++Xm) {
                  const mm = Km[Xm];
                  mm > 11 && cm(0), Vm += mm && 1 << mm - 1
                }
                const Dm = em(Vm) + 1,
                  um = 1 << Dm,
                  Pm = um - Vm;
                for (Pm & Pm - 1 && cm(0), Km[Om++] = em(Pm) + 1, Xm = 0; Xm < Om; ++Xm) {
                  const mm = Km[Xm];
                  ++ym[Km[Xm] = mm && Dm + 1 - mm]
                }
                const tm = new Qm(um << 1),
                  Jm = tm.subarray(0, um),
                  Am = tm.subarray(um);
                for (bm[Dm] = 0, Xm = Dm; Xm > 0; --Xm) {
                  const mm = bm[Xm];
                  gm(Am, Xm, mm, bm[Xm - 1] = mm + ym[Xm] * (1 << Dm - Xm))
                }
                for (bm[0] != um && cm(0), Xm = 0; Xm < Om; ++Xm) {
                  const mm = Km[Xm];
                  if (mm) {
                    const xm = bm[mm];
                    gm(Jm, Xm, xm, bm[mm] = xm + (1 << Dm - mm))
                  }
                }
                return [xm, {
                  n: Am,
                  b: Dm,
                  s: Jm
                }]
              })(mm, Om);
              Sm += Om - (Om = nm[0]), xm.h = Xm = nm[1]
            } else Xm || cm(0);
            (Tm ? km : Zm)(mm.subarray(Om, Om += Sm), rm.subarray(dm), Xm)
          }
          let sm = mm[Om++];
          if (sm) {
            255 == sm ? sm = 32512 + (mm[Om++] | mm[Om++] << 8) : sm > 127 && (sm = sm - 128 << 8 | mm[Om++]);
            const gm = mm[Om++];
            3 & gm && cm(0);
            const Ym = [Vm, Dm, bm];
            for (let Xm = 2; Xm > -1; --Xm) {
              const nm = gm >> 2 + (Xm << 1) & 3;
              if (1 == nm) {
                const xm = new Qm([0, 0, mm[Om++]]);
                Ym[Xm] = {
                  s: xm.subarray(2, 3),
                  n: xm.subarray(0, 1),
                  t: new am(xm.buffer, 0, 1),
                  b: 0
                }
              } else 2 == nm ? [Om, Ym[Xm]] = Fm(mm, Om, 9 - (1 & Xm)) : 3 == nm && (xm.t || cm(0), Ym[Xm] = xm.t[Xm])
            }
            const [Km, ym, Zm] = xm.t = Ym, km = mm[um - 1];
            km || cm(0);
            let om = (um << 3) - 8 + em(km) - Zm.b,
              Sm = om >> 3,
              Tm = 0,
              Gm = (mm[Sm] | mm[Sm + 1] << 8) >> (7 & om) & (1 << Zm.b) - 1;
            Sm = (om -= ym.b) >> 3;
            let fm = (mm[Sm] | mm[Sm + 1] << 8) >> (7 & om) & (1 << ym.b) - 1;
            Sm = (om -= Km.b) >> 3;
            let hm = (mm[Sm] | mm[Sm + 1] << 8) >> (7 & om) & (1 << Km.b) - 1;
            for (++sm; --sm;) {
              const Qm = Zm.s[Gm],
                am = Zm.n[Gm],
                Xm = Km.s[hm],
                Om = Km.n[hm],
                nm = ym.s[fm],
                gm = ym.n[fm];
              Sm = (om -= nm) >> 3;
              const Ym = 1 << nm;
              let em = Ym + ((mm[Sm] | mm[Sm + 1] << 8 | mm[Sm + 2] << 16 | mm[Sm + 3] << 24) >>> (7 & om) & Ym - 1);
              Sm = (om -= Jm[Xm]) >> 3;
              let Fm = Am[Xm] + ((mm[Sm] | mm[Sm + 1] << 8 | mm[Sm + 2] << 16) >> (7 & om) & (1 << Jm[Xm]) - 1);
              Sm = (om -= Pm[Qm]) >> 3;
              const bm = tm[Qm] + ((mm[Sm] | mm[Sm + 1] << 8 | mm[Sm + 2] << 16) >> (7 & om) & (1 << Pm[Qm]) - 1);
              if ((om < 0 || dm + bm > rm.length || Tm + bm + Fm > rm.length) && cm(0), Sm = (om -= am) >> 3, Gm = Zm.t[Gm] + ((mm[Sm] | mm[Sm + 1] << 8) >> (7 & om) & (1 << am) - 1), Sm = (om -= Om) >> 3, hm = Km.t[hm] + ((mm[Sm] | mm[Sm + 1] << 8) >> (7 & om) & (1 << Om) - 1), Sm = (om -= gm) >> 3, fm = ym.t[fm] + ((mm[Sm] | mm[Sm + 1] << 8) >> (7 & om) & (1 << gm) - 1), em > 3) xm.o[2] = xm.o[1], xm.o[1] = xm.o[0], xm.o[0] = em -= 3;
              else {
                const mm = em - (0 != bm);
                mm ? (em = 3 == mm ? xm.o[0] - 1 : xm.o[mm], mm > 1 && (xm.o[2] = xm.o[1]), xm.o[1] = xm.o[0], xm.o[0] = em) : em = xm.o[0]
              }
              for (let mm = 0; mm < bm; ++mm) rm[Tm + mm] = rm[dm + mm];
              Tm += bm, dm += bm;
              let Vm = Tm - em;
              if (Vm < 0) {
                let mm = -Vm;
                const Qm = xm.e + Vm;
                Qm < 0 && cm(4), mm > Fm && (mm = Fm);
                for (let am = 0; am < mm; ++am) rm[Tm + am] = xm.w[Qm + am];
                Tm += mm, Fm -= mm, Vm = 0
              }
              for (let mm = 0; mm < Fm; ++mm) rm[Tm + mm] = rm[Vm + mm];
              Tm += Fm
            }
            if (Tm != dm)
              for (; dm < rm.length;) rm[Tm++] = rm[dm++];
            else Tm = rm.length;
            Xm ? xm.y += Tm : rm = nm(rm, 0, Tm)
          } else if (Xm) {
            if (xm.y += om, dm)
              for (let mm = 0; mm < om; ++mm) rm[mm] = rm[dm + mm]
          } else dm && (rm = nm(rm, dm));
          return xm.b = um, rm
        }
        cm(2)
      }
    };
  class Sm {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(mm) {
      this.size = mm
    }
    push(mm) {
      if (this.done) return;
      if (this.parts.push(mm), this.held += mm.length, this.held < this.needed) return;
      const xm = ((mm, xm) => {
        if (1 == mm.length) return mm[0];
        const am = new Qm(xm);
        for (let Qm = 0, Xm = 0; Qm < mm.length; ++Qm) {
          const xm = mm[Qm];
          am.set(xm, Xm), Xm += xm.length
        }
        return am
      })(this.parts, this.held);
      let am = this.st;
      if (!am) {
        const mm = ym(xm, new Qm(0));
        "number" != typeof mm && mm.u === this.size || cm(0, `not a zstd frame of ${this.size} bytes`), am = this.st = ym(xm, 1), am.e = 0, this.output = am.w
      }
      for (;;) {
        const mm = xm.length - am.b;
        if (mm < 3) {
          this.needed = 3;
          break
        }
        const Qm = xm[am.b],
          Xm = Qm >> 1 & 3;
        3 == Xm && cm(2);
        const Om = Qm >> 3 | xm[am.b + 1] << 5 | xm[am.b + 2] << 13;
        Om > am.m && cm(0), 0 == Xm && am.y + Om > am.u && cm(0);
        const nm = 1 == Xm ? 4 : 3 + Om;
        if (mm < nm) {
          this.needed = nm;
          break
        }
        if (om(xm, am, am.w) || cm(5), am.e = am.y, (am.y > am.u || am.l && am.y != am.u) && cm(0), am.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = am.y;
      const Xm = xm.subarray(am.b);
      this.parts = Xm.length ? [Xm] : [], this.held = Xm.length, am.b = 0
    }
  }
  class Tm {
    post;
    href = "";
    Qy = null;
    given = 0;
    stopped = !1;
    constructor(mm) {
      this.post = mm
    }
    take(xm) {
      if (!this.stopped) try {
        this.answer(xm)
      } catch (Qm) {
        this.stop(Qm instanceof RangeError ? `out of memory decoding ${this.href}: ${mm(Qm)}` : `${this.href} did not decode: ${mm(Qm)}`)
      }
    }
    answer(mm) {
      if (null === this.Qy) {
        const [xm, Qm] = mm;
        return this.href = xm, void(this.Qy = new Sm(Qm))
      }
      if (null === mm) return void this.stop(`${this.href} ended before its module did`);
      const xm = this.Qy;
      xm.push(mm);
      const {
        output: Qm,
        decoded: am
      } = xm;
      if (null !== Qm && am > this.given) {
        const mm = Qm.slice(this.given, am).buffer;
        this.given = am, this.post(mm, [mm])
      }
      xm.done && this.stop(!0)
    }
    stop(mm) {
      this.stopped = !0, this.post(mm)
    }
  }
  const rm = globalThis.WorkerGlobalScope;
  if (void 0 !== rm && globalThis instanceof rm) {
    const mm = globalThis,
      xm = new Tm((function(xm) {
        let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        mm.postMessage(xm, Qm)
      }));
    mm.addEventListener("message", (mm => {
      let {
        data: Qm
      } = mm;
      xm.take(Qm)
    }))
  }
})();