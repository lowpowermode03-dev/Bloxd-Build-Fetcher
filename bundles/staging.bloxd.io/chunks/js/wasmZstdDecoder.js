(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var hh = __webpack_require__.u,
        bh = __webpack_require__.e,
        Bh = {},
        xh = {};
      __webpack_require__.u = function(bh) {
        return hh(bh) + (Bh.hasOwnProperty(bh) ? "?" + Bh[bh] : "")
      }, __webpack_require__.e = function(Vh) {
        return bh(Vh).catch((function(bh) {
          var kh = xh.hasOwnProperty(Vh) ? xh[Vh] : 4;
          if (kh < 1) {
            var Oh = hh(Vh);
            if (bh.message = "Loading chunk " + Vh + " failed after 4 retries.\n(" + Oh + ")", bh.request = Oh, Bh[Vh] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete xh[Vh]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === bh.code) {
              var vh = __webpack_require__.miniCssF(Vh);
              bh.message = bh.message.replace("Loading chunk", "Loading CSS chunk").replace(Oh, vh), bh.request = vh, "function" === typeof reportError ? reportError(bh) : console.error(bh);
              var Zh = [];
              return __webpack_require__.f.j(Vh, Zh), Promise.all(Zh)
            }
            throw bh
          }
          return new Promise((function(hh) {
            var bh = 4 - kh + 1;
            setTimeout((function() {
              var bh = "cache-bust=" + Date.now();
              Bh[Vh] = bh, xh[Vh] = kh - 1, hh(__webpack_require__.e(Vh))
            }), function(hh) {
              return 500 * Math.pow(2, hh)
            }(bh))
          }))
        }))
      }
    }
  })();

  function hh(hh) {
    return hh instanceof Error ? hh.message : String(hh)
  }
  const bh = ArrayBuffer,
    Bh = Uint8Array,
    xh = Uint16Array,
    Vh = Int16Array,
    kh = Int32Array,
    Oh = (hh, bh, xh) => {
      if (Bh.prototype.slice) return Bh.prototype.slice.call(hh, bh, xh);
      (null == bh || bh < 0) && (bh = 0), (null == xh || xh > hh.length) && (xh = hh.length);
      const Vh = new Bh(xh - bh);
      return Vh.set(hh.subarray(bh, xh)), Vh
    },
    vh = (hh, bh, xh, Vh) => {
      if (Bh.prototype.fill) return Bh.prototype.fill.call(hh, bh, xh, Vh);
      for ((null == xh || xh < 0) && (xh = 0), (null == Vh || Vh > hh.length) && (Vh = hh.length); xh < Vh; ++xh) hh[xh] = bh;
      return hh
    },
    Zh = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    Rh = (hh, bh, Bh) => {
      const xh = new Error(bh || Zh[hh]);
      if (xh.code = hh, Error.captureStackTrace && Error.captureStackTrace(xh, Rh), !Bh) throw xh;
      return xh
    },
    nh = (hh, bh, Bh) => {
      let xh = 0,
        Vh = 0;
      for (; xh < Bh; ++xh) Vh |= hh[bh++] << (xh << 3);
      return Vh
    },
    oh = (hh, bh) => {
      const xh = hh[0] | hh[1] << 8 | hh[2] << 16;
      if (3126568 == xh && 253 == hh[3]) {
        const xh = hh[4],
          Vh = xh >> 5 & 1,
          Oh = xh >> 2 & 1,
          vh = 3 & xh,
          Zh = xh >> 6;
        8 & xh && Rh(0);
        let oh = 6 - Vh;
        const Wh = 3 == vh ? 4 : vh,
          Th = nh(hh, oh, Wh);
        oh += Wh;
        const Hh = Zh ? 1 << Zh : Vh,
          th = nh(hh, oh, Hh) + (1 == Zh && 256);
        let fh = th;
        if (!Vh) {
          const bh = 1 << 10 + (hh[5] >> 3);
          fh = bh + (bh >> 3) * (7 & hh[5])
        }
        fh > 2145386496 && Rh(1);
        const Xh = new Bh((1 == bh ? th || fh : bh ? 0 : fh) + 12);
        return Xh[0] = 1, Xh[4] = 4, Xh[8] = 8, {
          b: oh + Hh,
          y: 0,
          l: 0,
          d: Th,
          w: bh && 1 != bh ? bh : Xh.subarray(12),
          e: fh,
          o: new kh(Xh.buffer, 0, 3),
          u: th,
          c: Oh,
          m: Math.min(131072, fh)
        }
      }
      if (25481893 == (xh >> 4 | hh[3] << 20)) return 8 + (((Vh = hh)[Oh = 4] | Vh[Oh + 1] << 8 | Vh[Oh + 2] << 16 | Vh[Oh + 3] << 24) >>> 0);
      var Vh, Oh;
      Rh(0)
    },
    Wh = hh => {
      let bh = 0;
      for (; 1 << bh <= hh; ++bh);
      return bh - 1
    },
    Th = (hh, kh, Oh) => {
      let vh = 4 + (kh << 3);
      const Zh = 5 + (15 & hh[kh]);
      Zh > Oh && Rh(3);
      const nh = 1 << Zh;
      let oh = nh,
        Th = -1,
        Hh = -1,
        th = -1,
        fh = nh;
      const Xh = new bh(512 + (nh << 2)),
        Kh = new Vh(Xh, 0, 256),
        mh = new xh(Xh, 0, 256),
        wh = new xh(Xh, 512, nh),
        lh = 512 + (nh << 1),
        Ch = new Bh(Xh, lh, nh),
        ih = new Bh(Xh, lh + nh);
      for (; Th < 255 && oh > 0;) {
        const bh = Wh(oh + 1),
          Bh = vh >> 3,
          xh = (1 << bh + 1) - 1;
        let Vh = (hh[Bh] | hh[Bh + 1] << 8 | hh[Bh + 2] << 16) >> (7 & vh) & xh;
        const kh = (1 << bh) - 1,
          Oh = xh - oh - 1,
          Zh = Vh & kh;
        if (Zh < Oh ? (vh += bh, Vh = Zh) : (vh += bh + 1, Vh > kh && (Vh -= Oh)), Kh[++Th] = --Vh, -1 == Vh ? (oh += Vh, Ch[--fh] = Th) : oh -= Vh, !Vh)
          do {
            const bh = vh >> 3;
            Hh = (hh[bh] | hh[bh + 1] << 8) >> (7 & vh) & 3, vh += 2, Th += Hh
          } while (3 == Hh)
      }(Th > 255 || oh) && Rh(0);
      let Yh = 0;
      const Qh = (nh >> 1) + (nh >> 3) + 3,
        Lh = nh - 1;
      for (let bh = 0; bh <= Th; ++bh) {
        const hh = Kh[bh];
        if (hh < 1) mh[bh] = -hh;
        else
          for (th = 0; th < hh; ++th) {
            Ch[Yh] = bh;
            do {
              Yh = Yh + Qh & Lh
            } while (Yh >= fh)
          }
      }
      for (Yh && Rh(0), th = 0; th < nh; ++th) {
        const hh = mh[Ch[th]]++,
          bh = ih[th] = Zh - Wh(hh);
        wh[th] = (hh << bh) - nh
      }
      return [vh + 7 >> 3, {
        b: Zh,
        s: Ch,
        n: ih,
        t: wh
      }]
    },
    Hh = Th(new Bh([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    th = Th(new Bh([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    fh = Th(new Bh([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    Xh = (hh, bh) => {
      const Bh = hh.length,
        xh = new kh(Bh);
      for (let Vh = 0; Vh < Bh; ++Vh) xh[Vh] = bh, bh += 1 << hh[Vh];
      return xh
    },
    Kh = new Bh(new kh([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    mh = Xh(Kh, 0),
    wh = new Bh(new kh([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    lh = Xh(wh, 3),
    Ch = (hh, bh, Bh) => {
      const xh = hh.length,
        Vh = bh.length,
        kh = hh[xh - 1],
        Oh = (1 << Bh.b) - 1,
        vh = -Bh.b;
      kh || Rh(0);
      let Zh = 0,
        nh = Bh.b,
        oh = (xh << 3) - 8 + Wh(kh) - nh,
        Th = -1;
      for (; oh > vh && Th < Vh;) {
        const xh = oh >> 3;
        Zh = (Zh << nh | (hh[xh] | hh[xh + 1] << 8 | hh[xh + 2] << 16) >> (7 & oh)) & Oh, bh[++Th] = Bh.s[Zh], oh -= nh = Bh.n[Zh]
      }
      oh == vh && Th + 1 == Vh || Rh(0)
    },
    ih = (hh, bh, Bh) => {
      let xh = 6;
      const Vh = bh.length + 3 >> 2,
        kh = Vh << 1,
        Oh = Vh + kh;
      Ch(hh.subarray(xh, xh += hh[0] | hh[1] << 8), bh.subarray(0, Vh), Bh), Ch(hh.subarray(xh, xh += hh[2] | hh[3] << 8), bh.subarray(Vh, kh), Bh), Ch(hh.subarray(xh, xh += hh[4] | hh[5] << 8), bh.subarray(kh, Oh), Bh), Ch(hh.subarray(xh), bh.subarray(Oh), Bh)
    },
    Yh = (hh, bh, Vh) => {
      let kh = bh.b;
      const Zh = hh[kh],
        nh = Zh >> 1 & 3;
      bh.l = 1 & Zh;
      const oh = Zh >> 3 | hh[kh + 1] << 5 | hh[kh + 2] << 13,
        Xh = (kh += 3) + oh;
      if (1 == nh) {
        if (kh >= hh.length) return;
        return bh.b = kh + 1, Vh ? (vh(Vh, hh[kh], bh.y, bh.y += oh), Vh) : vh(new Bh(oh), hh[kh])
      }
      if (!(Xh > hh.length)) {
        if (0 == nh) return bh.b = Xh, Vh ? (Vh.set(hh.subarray(kh, Xh), bh.y), bh.y += oh, Vh) : Oh(hh, kh, Xh);
        if (2 == nh) {
          const Zh = hh[kh],
            nh = 3 & Zh,
            oh = Zh >> 2 & 3;
          let Yh = Zh >> 4,
            Qh = 0,
            Lh = 0;
          nh < 2 ? 1 & oh ? Yh |= hh[++kh] << 4 | (2 & oh && hh[++kh] << 12) : Yh = Zh >> 3 : (Lh = oh, oh < 2 ? (Yh |= (63 & hh[++kh]) << 4, Qh = hh[kh] >> 6 | hh[++kh] << 2) : 2 == oh ? (Yh |= hh[++kh] << 4 | (3 & hh[++kh]) << 12, Qh = hh[kh] >> 2 | hh[++kh] << 6) : (Yh |= hh[++kh] << 4 | (63 & hh[++kh]) << 12, Qh = hh[kh] >> 6 | hh[++kh] << 2 | hh[++kh] << 10)), ++kh;
          let ph = Vh ? Vh.subarray(bh.y, bh.y + bh.m) : new Bh(bh.m),
            dh = ph.length - Yh;
          if (dh < 0 && Rh(0), 0 == nh) ph.set(hh.subarray(kh, kh += Yh), dh);
          else if (1 == nh) vh(ph, hh[kh++], dh);
          else {
            let Vh = bh.h;
            if (2 == nh) {
              const Oh = ((hh, bh) => {
                let Vh = 0,
                  kh = -1;
                const Oh = new Bh(292),
                  Zh = hh[bh],
                  nh = Oh.subarray(0, 256),
                  oh = Oh.subarray(256, 268),
                  Hh = new xh(Oh.buffer, 268);
                if (Zh < 128) {
                  const [Bh, xh] = Th(hh, bh + 1, 6), Vh = Bh << 3, Oh = hh[bh += Zh];
                  Oh || Rh(0);
                  let vh = 0,
                    oh = 0,
                    Hh = xh.b,
                    th = Hh,
                    fh = (++bh << 3) - 8 + Wh(Oh);
                  for (; kh > 254 && Rh(0), fh -= Hh, !(fh < Vh);) {
                    let bh = fh >> 3;
                    if (vh += (hh[bh] | hh[bh + 1] << 8) >> (7 & fh) & (1 << Hh) - 1, nh[++kh] = xh.s[vh], fh -= th, fh < Vh) break;
                    bh = fh >> 3, oh += (hh[bh] | hh[bh + 1] << 8) >> (7 & fh) & (1 << th) - 1, nh[++kh] = xh.s[oh], Hh = xh.n[vh], vh = xh.t[vh], th = xh.n[oh], oh = xh.t[oh]
                  }++kh > 255 && Rh(0)
                } else {
                  for (kh = Zh - 127; Vh < kh; Vh += 2) {
                    const Bh = hh[++bh];
                    nh[Vh] = Bh >> 4, nh[Vh + 1] = 15 & Bh
                  }++bh
                }
                let th = 0;
                for (Vh = 0; Vh < kh; ++Vh) {
                  const hh = nh[Vh];
                  hh > 11 && Rh(0), th += hh && 1 << hh - 1
                }
                const fh = Wh(th) + 1,
                  Xh = 1 << fh,
                  Kh = Xh - th;
                for (Kh & Kh - 1 && Rh(0), nh[kh++] = Wh(Kh) + 1, Vh = 0; Vh < kh; ++Vh) {
                  const hh = nh[Vh];
                  ++oh[nh[Vh] = hh && fh + 1 - hh]
                }
                const mh = new Bh(Xh << 1),
                  wh = mh.subarray(0, Xh),
                  lh = mh.subarray(Xh);
                for (Hh[fh] = 0, Vh = fh; Vh > 0; --Vh) {
                  const hh = Hh[Vh];
                  vh(lh, Vh, hh, Hh[Vh - 1] = hh + oh[Vh] * (1 << fh - Vh))
                }
                for (Hh[0] != Xh && Rh(0), Vh = 0; Vh < kh; ++Vh) {
                  const hh = nh[Vh];
                  if (hh) {
                    const bh = Hh[hh];
                    vh(wh, Vh, bh, Hh[hh] = bh + (1 << fh - hh))
                  }
                }
                return [bh, {
                  n: lh,
                  b: fh,
                  s: wh
                }]
              })(hh, kh);
              Qh += kh - (kh = Oh[0]), bh.h = Vh = Oh[1]
            } else Vh || Rh(0);
            (Lh ? ih : Ch)(hh.subarray(kh, kh += Qh), ph.subarray(dh), Vh)
          }
          let Ih = hh[kh++];
          if (Ih) {
            255 == Ih ? Ih = 32512 + (hh[kh++] | hh[kh++] << 8) : Ih > 127 && (Ih = Ih - 128 << 8 | hh[kh++]);
            const vh = hh[kh++];
            3 & vh && Rh(0);
            const Zh = [th, fh, Hh];
            for (let Vh = 2; Vh > -1; --Vh) {
              const Oh = vh >> 2 + (Vh << 1) & 3;
              if (1 == Oh) {
                const bh = new Bh([0, 0, hh[kh++]]);
                Zh[Vh] = {
                  s: bh.subarray(2, 3),
                  n: bh.subarray(0, 1),
                  t: new xh(bh.buffer, 0, 1),
                  b: 0
                }
              } else 2 == Oh ? [kh, Zh[Vh]] = Th(hh, kh, 9 - (1 & Vh)) : 3 == Oh && (bh.t || Rh(0), Zh[Vh] = bh.t[Vh])
            }
            const [nh, oh, Ch] = bh.t = Zh, ih = hh[Xh - 1];
            ih || Rh(0);
            let Yh = (Xh << 3) - 8 + Wh(ih) - Ch.b,
              Qh = Yh >> 3,
              Lh = 0,
              Jh = (hh[Qh] | hh[Qh + 1] << 8) >> (7 & Yh) & (1 << Ch.b) - 1;
            Qh = (Yh -= oh.b) >> 3;
            let Sh = (hh[Qh] | hh[Qh + 1] << 8) >> (7 & Yh) & (1 << oh.b) - 1;
            Qh = (Yh -= nh.b) >> 3;
            let ah = (hh[Qh] | hh[Qh + 1] << 8) >> (7 & Yh) & (1 << nh.b) - 1;
            for (++Ih; --Ih;) {
              const Bh = Ch.s[Jh],
                xh = Ch.n[Jh],
                Vh = nh.s[ah],
                kh = nh.n[ah],
                Oh = oh.s[Sh],
                vh = oh.n[Sh];
              Qh = (Yh -= Oh) >> 3;
              const Zh = 1 << Oh;
              let Wh = Zh + ((hh[Qh] | hh[Qh + 1] << 8 | hh[Qh + 2] << 16 | hh[Qh + 3] << 24) >>> (7 & Yh) & Zh - 1);
              Qh = (Yh -= wh[Vh]) >> 3;
              let Th = lh[Vh] + ((hh[Qh] | hh[Qh + 1] << 8 | hh[Qh + 2] << 16) >> (7 & Yh) & (1 << wh[Vh]) - 1);
              Qh = (Yh -= Kh[Bh]) >> 3;
              const Hh = mh[Bh] + ((hh[Qh] | hh[Qh + 1] << 8 | hh[Qh + 2] << 16) >> (7 & Yh) & (1 << Kh[Bh]) - 1);
              if ((Yh < 0 || dh + Hh > ph.length || Lh + Hh + Th > ph.length) && Rh(0), Qh = (Yh -= xh) >> 3, Jh = Ch.t[Jh] + ((hh[Qh] | hh[Qh + 1] << 8) >> (7 & Yh) & (1 << xh) - 1), Qh = (Yh -= kh) >> 3, ah = nh.t[ah] + ((hh[Qh] | hh[Qh + 1] << 8) >> (7 & Yh) & (1 << kh) - 1), Qh = (Yh -= vh) >> 3, Sh = oh.t[Sh] + ((hh[Qh] | hh[Qh + 1] << 8) >> (7 & Yh) & (1 << vh) - 1), Wh > 3) bh.o[2] = bh.o[1], bh.o[1] = bh.o[0], bh.o[0] = Wh -= 3;
              else {
                const hh = Wh - (0 != Hh);
                hh ? (Wh = 3 == hh ? bh.o[0] - 1 : bh.o[hh], hh > 1 && (bh.o[2] = bh.o[1]), bh.o[1] = bh.o[0], bh.o[0] = Wh) : Wh = bh.o[0]
              }
              for (let hh = 0; hh < Hh; ++hh) ph[Lh + hh] = ph[dh + hh];
              Lh += Hh, dh += Hh;
              let th = Lh - Wh;
              if (th < 0) {
                let hh = -th;
                const Bh = bh.e + th;
                Bh < 0 && Rh(4), hh > Th && (hh = Th);
                for (let xh = 0; xh < hh; ++xh) ph[Lh + xh] = bh.w[Bh + xh];
                Lh += hh, Th -= hh, th = 0
              }
              for (let hh = 0; hh < Th; ++hh) ph[Lh + hh] = ph[th + hh];
              Lh += Th
            }
            if (Lh != dh)
              for (; dh < ph.length;) ph[Lh++] = ph[dh++];
            else Lh = ph.length;
            Vh ? bh.y += Lh : ph = Oh(ph, 0, Lh)
          } else if (Vh) {
            if (bh.y += Yh, dh)
              for (let hh = 0; hh < Yh; ++hh) ph[hh] = ph[dh + hh]
          } else dh && (ph = Oh(ph, dh));
          return bh.b = Xh, ph
        }
        Rh(2)
      }
    };
  class Qh {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(hh) {
      this.size = hh
    }
    push(hh) {
      if (this.done) return;
      if (this.parts.push(hh), this.held += hh.length, this.held < this.needed) return;
      const bh = ((hh, bh) => {
        if (1 == hh.length) return hh[0];
        const xh = new Bh(bh);
        for (let Bh = 0, Vh = 0; Bh < hh.length; ++Bh) {
          const bh = hh[Bh];
          xh.set(bh, Vh), Vh += bh.length
        }
        return xh
      })(this.parts, this.held);
      let xh = this.st;
      if (!xh) {
        const hh = oh(bh, new Bh(0));
        "number" != typeof hh && hh.u === this.size || Rh(0, `not a zstd frame of ${this.size} bytes`), xh = this.st = oh(bh, 1), xh.e = 0, this.output = xh.w
      }
      for (;;) {
        const hh = bh.length - xh.b;
        if (hh < 3) {
          this.needed = 3;
          break
        }
        const Bh = bh[xh.b],
          Vh = Bh >> 1 & 3;
        3 == Vh && Rh(2);
        const kh = Bh >> 3 | bh[xh.b + 1] << 5 | bh[xh.b + 2] << 13;
        kh > xh.m && Rh(0), 0 == Vh && xh.y + kh > xh.u && Rh(0);
        const Oh = 1 == Vh ? 4 : 3 + kh;
        if (hh < Oh) {
          this.needed = Oh;
          break
        }
        if (Yh(bh, xh, xh.w) || Rh(5), xh.e = xh.y, (xh.y > xh.u || xh.l && xh.y != xh.u) && Rh(0), xh.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = xh.y;
      const Vh = bh.subarray(xh.b);
      this.parts = Vh.length ? [Vh] : [], this.held = Vh.length, xh.b = 0
    }
  }
  class Lh {
    post;
    href = "";
    WW = null;
    given = 0;
    stopped = !1;
    constructor(hh) {
      this.post = hh
    }
    take(bh) {
      if (!this.stopped) try {
        this.answer(bh)
      } catch (Bh) {
        this.stop(Bh instanceof RangeError ? `out of memory decoding ${this.href}: ${hh(Bh)}` : `${this.href} did not decode: ${hh(Bh)}`)
      }
    }
    answer(hh) {
      if (null === this.WW) {
        const [bh, Bh] = hh;
        return this.href = bh, void(this.WW = new Qh(Bh))
      }
      if (null === hh) return void this.stop(`${this.href} ended before its module did`);
      const bh = this.WW;
      bh.push(hh);
      const {
        output: Bh,
        decoded: xh
      } = bh;
      if (null !== Bh && xh > this.given) {
        const hh = Bh.slice(this.given, xh).buffer;
        this.given = xh, this.post(hh, [hh])
      }
      bh.done && this.stop(!0)
    }
    stop(hh) {
      this.stopped = !0, this.post(hh)
    }
  }
  const ph = globalThis.WorkerGlobalScope;
  if (void 0 !== ph && globalThis instanceof ph) {
    const hh = globalThis,
      bh = new Lh((function(bh) {
        let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        hh.postMessage(bh, Bh)
      }));
    hh.addEventListener("message", (hh => {
      let {
        data: Bh
      } = hh;
      bh.take(Bh)
    }))
  }
})();