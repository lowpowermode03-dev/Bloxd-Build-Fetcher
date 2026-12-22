(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var kk = __webpack_require__.u,
        mk = __webpack_require__.e,
        Gk = {},
        Qk = {};
      __webpack_require__.u = function(mk) {
        return kk(mk) + (Gk.hasOwnProperty(mk) ? "?" + Gk[mk] : "")
      }, __webpack_require__.e = function(hk) {
        return mk(hk).catch((function(mk) {
          var ck = Qk.hasOwnProperty(hk) ? Qk[hk] : 4;
          if (ck < 1) {
            var xk = kk(hk);
            if (mk.message = "Loading chunk " + hk + " failed after 4 retries.\n(" + xk + ")", mk.request = xk, Gk[hk] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Qk[hk]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === mk.code) {
              var Hk = __webpack_require__.miniCssF(hk);
              mk.message = mk.message.replace("Loading chunk", "Loading CSS chunk").replace(xk, Hk), mk.request = Hk, "function" === typeof reportError ? reportError(mk) : console.error(mk);
              var Jk = [];
              return __webpack_require__.f.j(hk, Jk), Promise.all(Jk)
            }
            throw mk
          }
          return new Promise((function(kk) {
            var mk = 4 - ck + 1;
            setTimeout((function() {
              var mk = "cache-bust=" + Date.now();
              Gk[hk] = mk, Qk[hk] = ck - 1, kk(__webpack_require__.e(hk))
            }), function(kk) {
              return 500 * Math.pow(2, kk)
            }(mk))
          }))
        }))
      }
    }
  })();

  function kk(kk) {
    return kk instanceof Error ? kk.message : String(kk)
  }
  const mk = ArrayBuffer,
    Gk = Uint8Array,
    Qk = Uint16Array,
    hk = Int16Array,
    ck = Int32Array,
    xk = (kk, mk, Qk) => {
      if (Gk.prototype.slice) return Gk.prototype.slice.call(kk, mk, Qk);
      (null == mk || mk < 0) && (mk = 0), (null == Qk || Qk > kk.length) && (Qk = kk.length);
      const hk = new Gk(Qk - mk);
      return hk.set(kk.subarray(mk, Qk)), hk
    },
    Hk = (kk, mk, Qk, hk) => {
      if (Gk.prototype.fill) return Gk.prototype.fill.call(kk, mk, Qk, hk);
      for ((null == Qk || Qk < 0) && (Qk = 0), (null == hk || hk > kk.length) && (hk = kk.length); Qk < hk; ++Qk) kk[Qk] = mk;
      return kk
    },
    Jk = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    dk = (kk, mk, Gk) => {
      const Qk = new Error(mk || Jk[kk]);
      if (Qk.code = kk, Error.captureStackTrace && Error.captureStackTrace(Qk, dk), !Gk) throw Qk;
      return Qk
    },
    Zk = (kk, mk, Gk) => {
      let Qk = 0,
        hk = 0;
      for (; Qk < Gk; ++Qk) hk |= kk[mk++] << (Qk << 3);
      return hk
    },
    jk = (kk, mk) => {
      const Qk = kk[0] | kk[1] << 8 | kk[2] << 16;
      if (3126568 == Qk && 253 == kk[3]) {
        const Qk = kk[4],
          hk = Qk >> 5 & 1,
          xk = Qk >> 2 & 1,
          Hk = 3 & Qk,
          Jk = Qk >> 6;
        8 & Qk && dk(0);
        let jk = 6 - hk;
        const Mk = 3 == Hk ? 4 : Hk,
          nk = Zk(kk, jk, Mk);
        jk += Mk;
        const ek = Jk ? 1 << Jk : hk,
          Xk = Zk(kk, jk, ek) + (1 == Jk && 256);
        let Uk = Xk;
        if (!hk) {
          const mk = 1 << 10 + (kk[5] >> 3);
          Uk = mk + (mk >> 3) * (7 & kk[5])
        }
        Uk > 2145386496 && dk(1);
        const gk = new Gk((1 == mk ? Xk || Uk : mk ? 0 : Uk) + 12);
        return gk[0] = 1, gk[4] = 4, gk[8] = 8, {
          b: jk + ek,
          y: 0,
          l: 0,
          d: nk,
          w: mk && 1 != mk ? mk : gk.subarray(12),
          e: Uk,
          o: new ck(gk.buffer, 0, 3),
          u: Xk,
          c: xk,
          m: Math.min(131072, Uk)
        }
      }
      if (25481893 == (Qk >> 4 | kk[3] << 20)) return 8 + (((hk = kk)[xk = 4] | hk[xk + 1] << 8 | hk[xk + 2] << 16 | hk[xk + 3] << 24) >>> 0);
      var hk, xk;
      dk(0)
    },
    Mk = kk => {
      let mk = 0;
      for (; 1 << mk <= kk; ++mk);
      return mk - 1
    },
    nk = (kk, ck, xk) => {
      let Hk = 4 + (ck << 3);
      const Jk = 5 + (15 & kk[ck]);
      Jk > xk && dk(3);
      const Zk = 1 << Jk;
      let jk = Zk,
        nk = -1,
        ek = -1,
        Xk = -1,
        Uk = Zk;
      const gk = new mk(512 + (Zk << 2)),
        lk = new hk(gk, 0, 256),
        pk = new Qk(gk, 0, 256),
        qk = new Qk(gk, 512, Zk),
        Ck = 512 + (Zk << 1),
        Rk = new Gk(gk, Ck, Zk),
        Pk = new Gk(gk, Ck + Zk);
      for (; nk < 255 && jk > 0;) {
        const mk = Mk(jk + 1),
          Gk = Hk >> 3,
          Qk = (1 << mk + 1) - 1;
        let hk = (kk[Gk] | kk[Gk + 1] << 8 | kk[Gk + 2] << 16) >> (7 & Hk) & Qk;
        const ck = (1 << mk) - 1,
          xk = Qk - jk - 1,
          Jk = hk & ck;
        if (Jk < xk ? (Hk += mk, hk = Jk) : (Hk += mk + 1, hk > ck && (hk -= xk)), lk[++nk] = --hk, -1 == hk ? (jk += hk, Rk[--Uk] = nk) : jk -= hk, !hk)
          do {
            const mk = Hk >> 3;
            ek = (kk[mk] | kk[mk + 1] << 8) >> (7 & Hk) & 3, Hk += 2, nk += ek
          } while (3 == ek)
      }(nk > 255 || jk) && dk(0);
      let Lk = 0;
      const ik = (Zk >> 1) + (Zk >> 3) + 3,
        Ik = Zk - 1;
      for (let mk = 0; mk <= nk; ++mk) {
        const kk = lk[mk];
        if (kk < 1) pk[mk] = -kk;
        else
          for (Xk = 0; Xk < kk; ++Xk) {
            Rk[Lk] = mk;
            do {
              Lk = Lk + ik & Ik
            } while (Lk >= Uk)
          }
      }
      for (Lk && dk(0), Xk = 0; Xk < Zk; ++Xk) {
        const kk = pk[Rk[Xk]]++,
          mk = Pk[Xk] = Jk - Mk(kk);
        qk[Xk] = (kk << mk) - Zk
      }
      return [Hk + 7 >> 3, {
        b: Jk,
        s: Rk,
        n: Pk,
        t: qk
      }]
    },
    ek = nk(new Gk([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    Xk = nk(new Gk([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    Uk = nk(new Gk([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    gk = (kk, mk) => {
      const Gk = kk.length,
        Qk = new ck(Gk);
      for (let hk = 0; hk < Gk; ++hk) Qk[hk] = mk, mk += 1 << kk[hk];
      return Qk
    },
    lk = new Gk(new ck([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    pk = gk(lk, 0),
    qk = new Gk(new ck([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    Ck = gk(qk, 3),
    Rk = (kk, mk, Gk) => {
      const Qk = kk.length,
        hk = mk.length,
        ck = kk[Qk - 1],
        xk = (1 << Gk.b) - 1,
        Hk = -Gk.b;
      ck || dk(0);
      let Jk = 0,
        Zk = Gk.b,
        jk = (Qk << 3) - 8 + Mk(ck) - Zk,
        nk = -1;
      for (; jk > Hk && nk < hk;) {
        const Qk = jk >> 3;
        Jk = (Jk << Zk | (kk[Qk] | kk[Qk + 1] << 8 | kk[Qk + 2] << 16) >> (7 & jk)) & xk, mk[++nk] = Gk.s[Jk], jk -= Zk = Gk.n[Jk]
      }
      jk == Hk && nk + 1 == hk || dk(0)
    },
    Pk = (kk, mk, Gk) => {
      let Qk = 6;
      const hk = mk.length + 3 >> 2,
        ck = hk << 1,
        xk = hk + ck;
      Rk(kk.subarray(Qk, Qk += kk[0] | kk[1] << 8), mk.subarray(0, hk), Gk), Rk(kk.subarray(Qk, Qk += kk[2] | kk[3] << 8), mk.subarray(hk, ck), Gk), Rk(kk.subarray(Qk, Qk += kk[4] | kk[5] << 8), mk.subarray(ck, xk), Gk), Rk(kk.subarray(Qk), mk.subarray(xk), Gk)
    },
    Lk = (kk, mk, hk) => {
      let ck = mk.b;
      const Jk = kk[ck],
        Zk = Jk >> 1 & 3;
      mk.l = 1 & Jk;
      const jk = Jk >> 3 | kk[ck + 1] << 5 | kk[ck + 2] << 13,
        gk = (ck += 3) + jk;
      if (1 == Zk) {
        if (ck >= kk.length) return;
        return mk.b = ck + 1, hk ? (Hk(hk, kk[ck], mk.y, mk.y += jk), hk) : Hk(new Gk(jk), kk[ck])
      }
      if (!(gk > kk.length)) {
        if (0 == Zk) return mk.b = gk, hk ? (hk.set(kk.subarray(ck, gk), mk.y), mk.y += jk, hk) : xk(kk, ck, gk);
        if (2 == Zk) {
          const Jk = kk[ck],
            Zk = 3 & Jk,
            jk = Jk >> 2 & 3;
          let Lk = Jk >> 4,
            ik = 0,
            Ik = 0;
          Zk < 2 ? 1 & jk ? Lk |= kk[++ck] << 4 | (2 & jk && kk[++ck] << 12) : Lk = Jk >> 3 : (Ik = jk, jk < 2 ? (Lk |= (63 & kk[++ck]) << 4, ik = kk[ck] >> 6 | kk[++ck] << 2) : 2 == jk ? (Lk |= kk[++ck] << 4 | (3 & kk[++ck]) << 12, ik = kk[ck] >> 2 | kk[++ck] << 6) : (Lk |= kk[++ck] << 4 | (63 & kk[++ck]) << 12, ik = kk[ck] >> 6 | kk[++ck] << 2 | kk[++ck] << 10)), ++ck;
          let Tk = hk ? hk.subarray(mk.y, mk.y + mk.m) : new Gk(mk.m),
            vk = Tk.length - Lk;
          if (vk < 0 && dk(0), 0 == Zk) Tk.set(kk.subarray(ck, ck += Lk), vk);
          else if (1 == Zk) Hk(Tk, kk[ck++], vk);
          else {
            let hk = mk.h;
            if (2 == Zk) {
              const xk = ((kk, mk) => {
                let hk = 0,
                  ck = -1;
                const xk = new Gk(292),
                  Jk = kk[mk],
                  Zk = xk.subarray(0, 256),
                  jk = xk.subarray(256, 268),
                  ek = new Qk(xk.buffer, 268);
                if (Jk < 128) {
                  const [Gk, Qk] = nk(kk, mk + 1, 6), hk = Gk << 3, xk = kk[mk += Jk];
                  xk || dk(0);
                  let Hk = 0,
                    jk = 0,
                    ek = Qk.b,
                    Xk = ek,
                    Uk = (++mk << 3) - 8 + Mk(xk);
                  for (; ck > 254 && dk(0), Uk -= ek, !(Uk < hk);) {
                    let mk = Uk >> 3;
                    if (Hk += (kk[mk] | kk[mk + 1] << 8) >> (7 & Uk) & (1 << ek) - 1, Zk[++ck] = Qk.s[Hk], Uk -= Xk, Uk < hk) break;
                    mk = Uk >> 3, jk += (kk[mk] | kk[mk + 1] << 8) >> (7 & Uk) & (1 << Xk) - 1, Zk[++ck] = Qk.s[jk], ek = Qk.n[Hk], Hk = Qk.t[Hk], Xk = Qk.n[jk], jk = Qk.t[jk]
                  }++ck > 255 && dk(0)
                } else {
                  for (ck = Jk - 127; hk < ck; hk += 2) {
                    const Gk = kk[++mk];
                    Zk[hk] = Gk >> 4, Zk[hk + 1] = 15 & Gk
                  }++mk
                }
                let Xk = 0;
                for (hk = 0; hk < ck; ++hk) {
                  const kk = Zk[hk];
                  kk > 11 && dk(0), Xk += kk && 1 << kk - 1
                }
                const Uk = Mk(Xk) + 1,
                  gk = 1 << Uk,
                  lk = gk - Xk;
                for (lk & lk - 1 && dk(0), Zk[ck++] = Mk(lk) + 1, hk = 0; hk < ck; ++hk) {
                  const kk = Zk[hk];
                  ++jk[Zk[hk] = kk && Uk + 1 - kk]
                }
                const pk = new Gk(gk << 1),
                  qk = pk.subarray(0, gk),
                  Ck = pk.subarray(gk);
                for (ek[Uk] = 0, hk = Uk; hk > 0; --hk) {
                  const kk = ek[hk];
                  Hk(Ck, hk, kk, ek[hk - 1] = kk + jk[hk] * (1 << Uk - hk))
                }
                for (ek[0] != gk && dk(0), hk = 0; hk < ck; ++hk) {
                  const kk = Zk[hk];
                  if (kk) {
                    const mk = ek[kk];
                    Hk(qk, hk, mk, ek[kk] = mk + (1 << Uk - kk))
                  }
                }
                return [mk, {
                  n: Ck,
                  b: Uk,
                  s: qk
                }]
              })(kk, ck);
              ik += ck - (ck = xk[0]), mk.h = hk = xk[1]
            } else hk || dk(0);
            (Ik ? Pk : Rk)(kk.subarray(ck, ck += ik), Tk.subarray(vk), hk)
          }
          let Sk = kk[ck++];
          if (Sk) {
            255 == Sk ? Sk = 32512 + (kk[ck++] | kk[ck++] << 8) : Sk > 127 && (Sk = Sk - 128 << 8 | kk[ck++]);
            const Hk = kk[ck++];
            3 & Hk && dk(0);
            const Jk = [Xk, Uk, ek];
            for (let hk = 2; hk > -1; --hk) {
              const xk = Hk >> 2 + (hk << 1) & 3;
              if (1 == xk) {
                const mk = new Gk([0, 0, kk[ck++]]);
                Jk[hk] = {
                  s: mk.subarray(2, 3),
                  n: mk.subarray(0, 1),
                  t: new Qk(mk.buffer, 0, 1),
                  b: 0
                }
              } else 2 == xk ? [ck, Jk[hk]] = nk(kk, ck, 9 - (1 & hk)) : 3 == xk && (mk.t || dk(0), Jk[hk] = mk.t[hk])
            }
            const [Zk, jk, Rk] = mk.t = Jk, Pk = kk[gk - 1];
            Pk || dk(0);
            let Lk = (gk << 3) - 8 + Mk(Pk) - Rk.b,
              ik = Lk >> 3,
              Ik = 0,
              uk = (kk[ik] | kk[ik + 1] << 8) >> (7 & Lk) & (1 << Rk.b) - 1;
            ik = (Lk -= jk.b) >> 3;
            let Dk = (kk[ik] | kk[ik + 1] << 8) >> (7 & Lk) & (1 << jk.b) - 1;
            ik = (Lk -= Zk.b) >> 3;
            let ak = (kk[ik] | kk[ik + 1] << 8) >> (7 & Lk) & (1 << Zk.b) - 1;
            for (++Sk; --Sk;) {
              const Gk = Rk.s[uk],
                Qk = Rk.n[uk],
                hk = Zk.s[ak],
                ck = Zk.n[ak],
                xk = jk.s[Dk],
                Hk = jk.n[Dk];
              ik = (Lk -= xk) >> 3;
              const Jk = 1 << xk;
              let Mk = Jk + ((kk[ik] | kk[ik + 1] << 8 | kk[ik + 2] << 16 | kk[ik + 3] << 24) >>> (7 & Lk) & Jk - 1);
              ik = (Lk -= qk[hk]) >> 3;
              let nk = Ck[hk] + ((kk[ik] | kk[ik + 1] << 8 | kk[ik + 2] << 16) >> (7 & Lk) & (1 << qk[hk]) - 1);
              ik = (Lk -= lk[Gk]) >> 3;
              const ek = pk[Gk] + ((kk[ik] | kk[ik + 1] << 8 | kk[ik + 2] << 16) >> (7 & Lk) & (1 << lk[Gk]) - 1);
              if ((Lk < 0 || vk + ek > Tk.length || Ik + ek + nk > Tk.length) && dk(0), ik = (Lk -= Qk) >> 3, uk = Rk.t[uk] + ((kk[ik] | kk[ik + 1] << 8) >> (7 & Lk) & (1 << Qk) - 1), ik = (Lk -= ck) >> 3, ak = Zk.t[ak] + ((kk[ik] | kk[ik + 1] << 8) >> (7 & Lk) & (1 << ck) - 1), ik = (Lk -= Hk) >> 3, Dk = jk.t[Dk] + ((kk[ik] | kk[ik + 1] << 8) >> (7 & Lk) & (1 << Hk) - 1), Mk > 3) mk.o[2] = mk.o[1], mk.o[1] = mk.o[0], mk.o[0] = Mk -= 3;
              else {
                const kk = Mk - (0 != ek);
                kk ? (Mk = 3 == kk ? mk.o[0] - 1 : mk.o[kk], kk > 1 && (mk.o[2] = mk.o[1]), mk.o[1] = mk.o[0], mk.o[0] = Mk) : Mk = mk.o[0]
              }
              for (let kk = 0; kk < ek; ++kk) Tk[Ik + kk] = Tk[vk + kk];
              Ik += ek, vk += ek;
              let Xk = Ik - Mk;
              if (Xk < 0) {
                let kk = -Xk;
                const Gk = mk.e + Xk;
                Gk < 0 && dk(4), kk > nk && (kk = nk);
                for (let Qk = 0; Qk < kk; ++Qk) Tk[Ik + Qk] = mk.w[Gk + Qk];
                Ik += kk, nk -= kk, Xk = 0
              }
              for (let kk = 0; kk < nk; ++kk) Tk[Ik + kk] = Tk[Xk + kk];
              Ik += nk
            }
            if (Ik != vk)
              for (; vk < Tk.length;) Tk[Ik++] = Tk[vk++];
            else Ik = Tk.length;
            hk ? mk.y += Ik : Tk = xk(Tk, 0, Ik)
          } else if (hk) {
            if (mk.y += Lk, vk)
              for (let kk = 0; kk < Lk; ++kk) Tk[kk] = Tk[vk + kk]
          } else vk && (Tk = xk(Tk, vk));
          return mk.b = gk, Tk
        }
        dk(2)
      }
    };
  class ik {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(kk) {
      this.size = kk
    }
    push(kk) {
      if (this.done) return;
      if (this.parts.push(kk), this.held += kk.length, this.held < this.needed) return;
      const mk = ((kk, mk) => {
        if (1 == kk.length) return kk[0];
        const Qk = new Gk(mk);
        for (let Gk = 0, hk = 0; Gk < kk.length; ++Gk) {
          const mk = kk[Gk];
          Qk.set(mk, hk), hk += mk.length
        }
        return Qk
      })(this.parts, this.held);
      let Qk = this.st;
      if (!Qk) {
        const kk = jk(mk, new Gk(0));
        "number" != typeof kk && kk.u === this.size || dk(0, `not a zstd frame of ${this.size} bytes`), Qk = this.st = jk(mk, 1), Qk.e = 0, this.output = Qk.w
      }
      for (;;) {
        const kk = mk.length - Qk.b;
        if (kk < 3) {
          this.needed = 3;
          break
        }
        const Gk = mk[Qk.b],
          hk = Gk >> 1 & 3;
        3 == hk && dk(2);
        const ck = Gk >> 3 | mk[Qk.b + 1] << 5 | mk[Qk.b + 2] << 13;
        ck > Qk.m && dk(0), 0 == hk && Qk.y + ck > Qk.u && dk(0);
        const xk = 1 == hk ? 4 : 3 + ck;
        if (kk < xk) {
          this.needed = xk;
          break
        }
        if (Lk(mk, Qk, Qk.w) || dk(5), Qk.e = Qk.y, (Qk.y > Qk.u || Qk.l && Qk.y != Qk.u) && dk(0), Qk.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = Qk.y;
      const hk = mk.subarray(Qk.b);
      this.parts = hk.length ? [hk] : [], this.held = hk.length, Qk.b = 0
    }
  }
  class Ik {
    post;
    href = "";
    Yj = null;
    given = 0;
    stopped = !1;
    constructor(kk) {
      this.post = kk
    }
    take(mk) {
      if (!this.stopped) try {
        this.answer(mk)
      } catch (Gk) {
        this.stop(Gk instanceof RangeError ? `out of memory decoding ${this.href}: ${kk(Gk)}` : `${this.href} did not decode: ${kk(Gk)}`)
      }
    }
    answer(kk) {
      if (null === this.Yj) {
        const [mk, Gk] = kk;
        return this.href = mk, void(this.Yj = new ik(Gk))
      }
      if (null === kk) return void this.stop(`${this.href} ended before its module did`);
      const mk = this.Yj;
      mk.push(kk);
      const {
        output: Gk,
        decoded: Qk
      } = mk;
      if (null !== Gk && Qk > this.given) {
        const kk = Gk.slice(this.given, Qk).buffer;
        this.given = Qk, this.post(kk, [kk])
      }
      mk.done && this.stop(!0)
    }
    stop(kk) {
      this.stopped = !0, this.post(kk)
    }
  }
  const Tk = globalThis.WorkerGlobalScope;
  if (void 0 !== Tk && globalThis instanceof Tk) {
    const kk = globalThis,
      mk = new Ik((function(mk) {
        let Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        kk.postMessage(mk, Gk)
      }));
    kk.addEventListener("message", (kk => {
      let {
        data: Gk
      } = kk;
      mk.take(Gk)
    }))
  }
})();