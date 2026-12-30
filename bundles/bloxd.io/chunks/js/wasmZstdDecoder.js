(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var mm = __webpack_require__.u,
        Hm = __webpack_require__.e,
        Um = {},
        dm = {};
      __webpack_require__.u = function(Hm) {
        return mm(Hm) + (Um.hasOwnProperty(Hm) ? "?" + Um[Hm] : "")
      }, __webpack_require__.e = function(xm) {
        return Hm(xm).catch((function(Hm) {
          var Am = dm.hasOwnProperty(xm) ? dm[xm] : 4;
          if (Am < 1) {
            var Dm = mm(xm);
            if (Hm.message = "Loading chunk " + xm + " failed after 4 retries.\n(" + Dm + ")", Hm.request = Dm, Um[xm] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete dm[xm]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Hm.code) {
              var Bm = __webpack_require__.miniCssF(xm);
              Hm.message = Hm.message.replace("Loading chunk", "Loading CSS chunk").replace(Dm, Bm), Hm.request = Bm, "function" === typeof reportError ? reportError(Hm) : console.error(Hm);
              var Pm = [];
              return __webpack_require__.f.j(xm, Pm), Promise.all(Pm)
            }
            throw Hm
          }
          return new Promise((function(mm) {
            var Hm = 4 - Am + 1;
            setTimeout((function() {
              var Hm = "cache-bust=" + Date.now();
              Um[xm] = Hm, dm[xm] = Am - 1, mm(__webpack_require__.e(xm))
            }), function(mm) {
              return 500 * Math.pow(2, mm)
            }(Hm))
          }))
        }))
      }
    }
  })();

  function mm(mm) {
    return mm instanceof Error ? mm.message : String(mm)
  }
  const Hm = ArrayBuffer,
    Um = Uint8Array,
    dm = Uint16Array,
    xm = Int16Array,
    Am = Int32Array,
    Dm = (mm, Hm, dm) => {
      if (Um.prototype.slice) return Um.prototype.slice.call(mm, Hm, dm);
      (null == Hm || Hm < 0) && (Hm = 0), (null == dm || dm > mm.length) && (dm = mm.length);
      const xm = new Um(dm - Hm);
      return xm.set(mm.subarray(Hm, dm)), xm
    },
    Bm = (mm, Hm, dm, xm) => {
      if (Um.prototype.fill) return Um.prototype.fill.call(mm, Hm, dm, xm);
      for ((null == dm || dm < 0) && (dm = 0), (null == xm || xm > mm.length) && (xm = mm.length); dm < xm; ++dm) mm[dm] = Hm;
      return mm
    },
    Pm = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    Lm = (mm, Hm, Um) => {
      const dm = new Error(Hm || Pm[mm]);
      if (dm.code = mm, Error.captureStackTrace && Error.captureStackTrace(dm, Lm), !Um) throw dm;
      return dm
    },
    Fm = (mm, Hm, Um) => {
      let dm = 0,
        xm = 0;
      for (; dm < Um; ++dm) xm |= mm[Hm++] << (dm << 3);
      return xm
    },
    hm = (mm, Hm) => {
      const dm = mm[0] | mm[1] << 8 | mm[2] << 16;
      if (3126568 == dm && 253 == mm[3]) {
        const dm = mm[4],
          xm = dm >> 5 & 1,
          Dm = dm >> 2 & 1,
          Bm = 3 & dm,
          Pm = dm >> 6;
        8 & dm && Lm(0);
        let hm = 6 - xm;
        const bm = 3 == Bm ? 4 : Bm,
          am = Fm(mm, hm, bm);
        hm += bm;
        const km = Pm ? 1 << Pm : xm,
          Rm = Fm(mm, hm, km) + (1 == Pm && 256);
        let lm = Rm;
        if (!xm) {
          const Hm = 1 << 10 + (mm[5] >> 3);
          lm = Hm + (Hm >> 3) * (7 & mm[5])
        }
        lm > 2145386496 && Lm(1);
        const Im = new Um((1 == Hm ? Rm || lm : Hm ? 0 : lm) + 12);
        return Im[0] = 1, Im[4] = 4, Im[8] = 8, {
          b: hm + km,
          y: 0,
          l: 0,
          d: am,
          w: Hm && 1 != Hm ? Hm : Im.subarray(12),
          e: lm,
          o: new Am(Im.buffer, 0, 3),
          u: Rm,
          c: Dm,
          m: Math.min(131072, lm)
        }
      }
      if (25481893 == (dm >> 4 | mm[3] << 20)) return 8 + (((xm = mm)[Dm = 4] | xm[Dm + 1] << 8 | xm[Dm + 2] << 16 | xm[Dm + 3] << 24) >>> 0);
      var xm, Dm;
      Lm(0)
    },
    bm = mm => {
      let Hm = 0;
      for (; 1 << Hm <= mm; ++Hm);
      return Hm - 1
    },
    am = (mm, Am, Dm) => {
      let Bm = 4 + (Am << 3);
      const Pm = 5 + (15 & mm[Am]);
      Pm > Dm && Lm(3);
      const Fm = 1 << Pm;
      let hm = Fm,
        am = -1,
        km = -1,
        Rm = -1,
        lm = Fm;
      const Im = new Hm(512 + (Fm << 2)),
        Nm = new xm(Im, 0, 256),
        sm = new dm(Im, 0, 256),
        pm = new dm(Im, 512, Fm),
        Mm = 512 + (Fm << 1),
        Km = new Um(Im, Mm, Fm),
        Qm = new Um(Im, Mm + Fm);
      for (; am < 255 && hm > 0;) {
        const Hm = bm(hm + 1),
          Um = Bm >> 3,
          dm = (1 << Hm + 1) - 1;
        let xm = (mm[Um] | mm[Um + 1] << 8 | mm[Um + 2] << 16) >> (7 & Bm) & dm;
        const Am = (1 << Hm) - 1,
          Dm = dm - hm - 1,
          Pm = xm & Am;
        if (Pm < Dm ? (Bm += Hm, xm = Pm) : (Bm += Hm + 1, xm > Am && (xm -= Dm)), Nm[++am] = --xm, -1 == xm ? (hm += xm, Km[--lm] = am) : hm -= xm, !xm)
          do {
            const Hm = Bm >> 3;
            km = (mm[Hm] | mm[Hm + 1] << 8) >> (7 & Bm) & 3, Bm += 2, am += km
          } while (3 == km)
      }(am > 255 || hm) && Lm(0);
      let qm = 0;
      const cm = (Fm >> 1) + (Fm >> 3) + 3,
        Xm = Fm - 1;
      for (let Hm = 0; Hm <= am; ++Hm) {
        const mm = Nm[Hm];
        if (mm < 1) sm[Hm] = -mm;
        else
          for (Rm = 0; Rm < mm; ++Rm) {
            Km[qm] = Hm;
            do {
              qm = qm + cm & Xm
            } while (qm >= lm)
          }
      }
      for (qm && Lm(0), Rm = 0; Rm < Fm; ++Rm) {
        const mm = sm[Km[Rm]]++,
          Hm = Qm[Rm] = Pm - bm(mm);
        pm[Rm] = (mm << Hm) - Fm
      }
      return [Bm + 7 >> 3, {
        b: Pm,
        s: Km,
        n: Qm,
        t: pm
      }]
    },
    km = am(new Um([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    Rm = am(new Um([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    lm = am(new Um([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    Im = (mm, Hm) => {
      const Um = mm.length,
        dm = new Am(Um);
      for (let xm = 0; xm < Um; ++xm) dm[xm] = Hm, Hm += 1 << mm[xm];
      return dm
    },
    Nm = new Um(new Am([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    sm = Im(Nm, 0),
    pm = new Um(new Am([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    Mm = Im(pm, 3),
    Km = (mm, Hm, Um) => {
      const dm = mm.length,
        xm = Hm.length,
        Am = mm[dm - 1],
        Dm = (1 << Um.b) - 1,
        Bm = -Um.b;
      Am || Lm(0);
      let Pm = 0,
        Fm = Um.b,
        hm = (dm << 3) - 8 + bm(Am) - Fm,
        am = -1;
      for (; hm > Bm && am < xm;) {
        const dm = hm >> 3;
        Pm = (Pm << Fm | (mm[dm] | mm[dm + 1] << 8 | mm[dm + 2] << 16) >> (7 & hm)) & Dm, Hm[++am] = Um.s[Pm], hm -= Fm = Um.n[Pm]
      }
      hm == Bm && am + 1 == xm || Lm(0)
    },
    Qm = (mm, Hm, Um) => {
      let dm = 6;
      const xm = Hm.length + 3 >> 2,
        Am = xm << 1,
        Dm = xm + Am;
      Km(mm.subarray(dm, dm += mm[0] | mm[1] << 8), Hm.subarray(0, xm), Um), Km(mm.subarray(dm, dm += mm[2] | mm[3] << 8), Hm.subarray(xm, Am), Um), Km(mm.subarray(dm, dm += mm[4] | mm[5] << 8), Hm.subarray(Am, Dm), Um), Km(mm.subarray(dm), Hm.subarray(Dm), Um)
    },
    qm = (mm, Hm, xm) => {
      let Am = Hm.b;
      const Pm = mm[Am],
        Fm = Pm >> 1 & 3;
      Hm.l = 1 & Pm;
      const hm = Pm >> 3 | mm[Am + 1] << 5 | mm[Am + 2] << 13,
        Im = (Am += 3) + hm;
      if (1 == Fm) {
        if (Am >= mm.length) return;
        return Hm.b = Am + 1, xm ? (Bm(xm, mm[Am], Hm.y, Hm.y += hm), xm) : Bm(new Um(hm), mm[Am])
      }
      if (!(Im > mm.length)) {
        if (0 == Fm) return Hm.b = Im, xm ? (xm.set(mm.subarray(Am, Im), Hm.y), Hm.y += hm, xm) : Dm(mm, Am, Im);
        if (2 == Fm) {
          const Pm = mm[Am],
            Fm = 3 & Pm,
            hm = Pm >> 2 & 3;
          let qm = Pm >> 4,
            cm = 0,
            Xm = 0;
          Fm < 2 ? 1 & hm ? qm |= mm[++Am] << 4 | (2 & hm && mm[++Am] << 12) : qm = Pm >> 3 : (Xm = hm, hm < 2 ? (qm |= (63 & mm[++Am]) << 4, cm = mm[Am] >> 6 | mm[++Am] << 2) : 2 == hm ? (qm |= mm[++Am] << 4 | (3 & mm[++Am]) << 12, cm = mm[Am] >> 2 | mm[++Am] << 6) : (qm |= mm[++Am] << 4 | (63 & mm[++Am]) << 12, cm = mm[Am] >> 6 | mm[++Am] << 2 | mm[++Am] << 10)), ++Am;
          let tm = xm ? xm.subarray(Hm.y, Hm.y + Hm.m) : new Um(Hm.m),
            jm = tm.length - qm;
          if (jm < 0 && Lm(0), 0 == Fm) tm.set(mm.subarray(Am, Am += qm), jm);
          else if (1 == Fm) Bm(tm, mm[Am++], jm);
          else {
            let xm = Hm.h;
            if (2 == Fm) {
              const Dm = ((mm, Hm) => {
                let xm = 0,
                  Am = -1;
                const Dm = new Um(292),
                  Pm = mm[Hm],
                  Fm = Dm.subarray(0, 256),
                  hm = Dm.subarray(256, 268),
                  km = new dm(Dm.buffer, 268);
                if (Pm < 128) {
                  const [Um, dm] = am(mm, Hm + 1, 6), xm = Um << 3, Dm = mm[Hm += Pm];
                  Dm || Lm(0);
                  let Bm = 0,
                    hm = 0,
                    km = dm.b,
                    Rm = km,
                    lm = (++Hm << 3) - 8 + bm(Dm);
                  for (; Am > 254 && Lm(0), lm -= km, !(lm < xm);) {
                    let Hm = lm >> 3;
                    if (Bm += (mm[Hm] | mm[Hm + 1] << 8) >> (7 & lm) & (1 << km) - 1, Fm[++Am] = dm.s[Bm], lm -= Rm, lm < xm) break;
                    Hm = lm >> 3, hm += (mm[Hm] | mm[Hm + 1] << 8) >> (7 & lm) & (1 << Rm) - 1, Fm[++Am] = dm.s[hm], km = dm.n[Bm], Bm = dm.t[Bm], Rm = dm.n[hm], hm = dm.t[hm]
                  }++Am > 255 && Lm(0)
                } else {
                  for (Am = Pm - 127; xm < Am; xm += 2) {
                    const Um = mm[++Hm];
                    Fm[xm] = Um >> 4, Fm[xm + 1] = 15 & Um
                  }++Hm
                }
                let Rm = 0;
                for (xm = 0; xm < Am; ++xm) {
                  const mm = Fm[xm];
                  mm > 11 && Lm(0), Rm += mm && 1 << mm - 1
                }
                const lm = bm(Rm) + 1,
                  Im = 1 << lm,
                  Nm = Im - Rm;
                for (Nm & Nm - 1 && Lm(0), Fm[Am++] = bm(Nm) + 1, xm = 0; xm < Am; ++xm) {
                  const mm = Fm[xm];
                  ++hm[Fm[xm] = mm && lm + 1 - mm]
                }
                const sm = new Um(Im << 1),
                  pm = sm.subarray(0, Im),
                  Mm = sm.subarray(Im);
                for (km[lm] = 0, xm = lm; xm > 0; --xm) {
                  const mm = km[xm];
                  Bm(Mm, xm, mm, km[xm - 1] = mm + hm[xm] * (1 << lm - xm))
                }
                for (km[0] != Im && Lm(0), xm = 0; xm < Am; ++xm) {
                  const mm = Fm[xm];
                  if (mm) {
                    const Hm = km[mm];
                    Bm(pm, xm, Hm, km[mm] = Hm + (1 << lm - mm))
                  }
                }
                return [Hm, {
                  n: Mm,
                  b: lm,
                  s: pm
                }]
              })(mm, Am);
              cm += Am - (Am = Dm[0]), Hm.h = xm = Dm[1]
            } else xm || Lm(0);
            (Xm ? Qm : Km)(mm.subarray(Am, Am += cm), tm.subarray(jm), xm)
          }
          let Zm = mm[Am++];
          if (Zm) {
            255 == Zm ? Zm = 32512 + (mm[Am++] | mm[Am++] << 8) : Zm > 127 && (Zm = Zm - 128 << 8 | mm[Am++]);
            const Bm = mm[Am++];
            3 & Bm && Lm(0);
            const Pm = [Rm, lm, km];
            for (let xm = 2; xm > -1; --xm) {
              const Dm = Bm >> 2 + (xm << 1) & 3;
              if (1 == Dm) {
                const Hm = new Um([0, 0, mm[Am++]]);
                Pm[xm] = {
                  s: Hm.subarray(2, 3),
                  n: Hm.subarray(0, 1),
                  t: new dm(Hm.buffer, 0, 1),
                  b: 0
                }
              } else 2 == Dm ? [Am, Pm[xm]] = am(mm, Am, 9 - (1 & xm)) : 3 == Dm && (Hm.t || Lm(0), Pm[xm] = Hm.t[xm])
            }
            const [Fm, hm, Km] = Hm.t = Pm, Qm = mm[Im - 1];
            Qm || Lm(0);
            let qm = (Im << 3) - 8 + bm(Qm) - Km.b,
              cm = qm >> 3,
              Xm = 0,
              Cm = (mm[cm] | mm[cm + 1] << 8) >> (7 & qm) & (1 << Km.b) - 1;
            cm = (qm -= hm.b) >> 3;
            let nm = (mm[cm] | mm[cm + 1] << 8) >> (7 & qm) & (1 << hm.b) - 1;
            cm = (qm -= Fm.b) >> 3;
            let om = (mm[cm] | mm[cm + 1] << 8) >> (7 & qm) & (1 << Fm.b) - 1;
            for (++Zm; --Zm;) {
              const Um = Km.s[Cm],
                dm = Km.n[Cm],
                xm = Fm.s[om],
                Am = Fm.n[om],
                Dm = hm.s[nm],
                Bm = hm.n[nm];
              cm = (qm -= Dm) >> 3;
              const Pm = 1 << Dm;
              let bm = Pm + ((mm[cm] | mm[cm + 1] << 8 | mm[cm + 2] << 16 | mm[cm + 3] << 24) >>> (7 & qm) & Pm - 1);
              cm = (qm -= pm[xm]) >> 3;
              let am = Mm[xm] + ((mm[cm] | mm[cm + 1] << 8 | mm[cm + 2] << 16) >> (7 & qm) & (1 << pm[xm]) - 1);
              cm = (qm -= Nm[Um]) >> 3;
              const km = sm[Um] + ((mm[cm] | mm[cm + 1] << 8 | mm[cm + 2] << 16) >> (7 & qm) & (1 << Nm[Um]) - 1);
              if ((qm < 0 || jm + km > tm.length || Xm + km + am > tm.length) && Lm(0), cm = (qm -= dm) >> 3, Cm = Km.t[Cm] + ((mm[cm] | mm[cm + 1] << 8) >> (7 & qm) & (1 << dm) - 1), cm = (qm -= Am) >> 3, om = Fm.t[om] + ((mm[cm] | mm[cm + 1] << 8) >> (7 & qm) & (1 << Am) - 1), cm = (qm -= Bm) >> 3, nm = hm.t[nm] + ((mm[cm] | mm[cm + 1] << 8) >> (7 & qm) & (1 << Bm) - 1), bm > 3) Hm.o[2] = Hm.o[1], Hm.o[1] = Hm.o[0], Hm.o[0] = bm -= 3;
              else {
                const mm = bm - (0 != km);
                mm ? (bm = 3 == mm ? Hm.o[0] - 1 : Hm.o[mm], mm > 1 && (Hm.o[2] = Hm.o[1]), Hm.o[1] = Hm.o[0], Hm.o[0] = bm) : bm = Hm.o[0]
              }
              for (let mm = 0; mm < km; ++mm) tm[Xm + mm] = tm[jm + mm];
              Xm += km, jm += km;
              let Rm = Xm - bm;
              if (Rm < 0) {
                let mm = -Rm;
                const Um = Hm.e + Rm;
                Um < 0 && Lm(4), mm > am && (mm = am);
                for (let dm = 0; dm < mm; ++dm) tm[Xm + dm] = Hm.w[Um + dm];
                Xm += mm, am -= mm, Rm = 0
              }
              for (let mm = 0; mm < am; ++mm) tm[Xm + mm] = tm[Rm + mm];
              Xm += am
            }
            if (Xm != jm)
              for (; jm < tm.length;) tm[Xm++] = tm[jm++];
            else Xm = tm.length;
            xm ? Hm.y += Xm : tm = Dm(tm, 0, Xm)
          } else if (xm) {
            if (Hm.y += qm, jm)
              for (let mm = 0; mm < qm; ++mm) tm[mm] = tm[jm + mm]
          } else jm && (tm = Dm(tm, jm));
          return Hm.b = Im, tm
        }
        Lm(2)
      }
    };
  class cm {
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
      const Hm = ((mm, Hm) => {
        if (1 == mm.length) return mm[0];
        const dm = new Um(Hm);
        for (let Um = 0, xm = 0; Um < mm.length; ++Um) {
          const Hm = mm[Um];
          dm.set(Hm, xm), xm += Hm.length
        }
        return dm
      })(this.parts, this.held);
      let dm = this.st;
      if (!dm) {
        const mm = hm(Hm, new Um(0));
        "number" != typeof mm && mm.u === this.size || Lm(0, `not a zstd frame of ${this.size} bytes`), dm = this.st = hm(Hm, 1), dm.e = 0, this.output = dm.w
      }
      for (;;) {
        const mm = Hm.length - dm.b;
        if (mm < 3) {
          this.needed = 3;
          break
        }
        const Um = Hm[dm.b],
          xm = Um >> 1 & 3;
        3 == xm && Lm(2);
        const Am = Um >> 3 | Hm[dm.b + 1] << 5 | Hm[dm.b + 2] << 13;
        Am > dm.m && Lm(0), 0 == xm && dm.y + Am > dm.u && Lm(0);
        const Dm = 1 == xm ? 4 : 3 + Am;
        if (mm < Dm) {
          this.needed = Dm;
          break
        }
        if (qm(Hm, dm, dm.w) || Lm(5), dm.e = dm.y, (dm.y > dm.u || dm.l && dm.y != dm.u) && Lm(0), dm.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = dm.y;
      const xm = Hm.subarray(dm.b);
      this.parts = xm.length ? [xm] : [], this.held = xm.length, dm.b = 0
    }
  }
  class Xm {
    post;
    href = "";
    mb = null;
    given = 0;
    stopped = !1;
    constructor(mm) {
      this.post = mm
    }
    take(Hm) {
      if (!this.stopped) try {
        this.answer(Hm)
      } catch (Um) {
        this.stop(Um instanceof RangeError ? `out of memory decoding ${this.href}: ${mm(Um)}` : `${this.href} did not decode: ${mm(Um)}`)
      }
    }
    answer(mm) {
      if (null === this.mb) {
        const [Hm, Um] = mm;
        return this.href = Hm, void(this.mb = new cm(Um))
      }
      if (null === mm) return void this.stop(`${this.href} ended before its module did`);
      const Hm = this.mb;
      Hm.push(mm);
      const {
        output: Um,
        decoded: dm
      } = Hm;
      if (null !== Um && dm > this.given) {
        const mm = Um.slice(this.given, dm).buffer;
        this.given = dm, this.post(mm, [mm])
      }
      Hm.done && this.stop(!0)
    }
    stop(mm) {
      this.stopped = !0, this.post(mm)
    }
  }
  const tm = globalThis.WorkerGlobalScope;
  if (void 0 !== tm && globalThis instanceof tm) {
    const mm = globalThis,
      Hm = new Xm((function(Hm) {
        let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        mm.postMessage(Hm, Um)
      }));
    mm.addEventListener("message", (mm => {
      let {
        data: Um
      } = mm;
      Hm.take(Um)
    }))
  }
})();