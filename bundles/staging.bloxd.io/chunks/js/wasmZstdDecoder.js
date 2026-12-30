(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ww = __webpack_require__.u,
        dw = __webpack_require__.e,
        xw = {},
        sw = {};
      __webpack_require__.u = function(dw) {
        return ww(dw) + (xw.hasOwnProperty(dw) ? "?" + xw[dw] : "")
      }, __webpack_require__.e = function(Kw) {
        return dw(Kw).catch((function(dw) {
          var ow = sw.hasOwnProperty(Kw) ? sw[Kw] : 4;
          if (ow < 1) {
            var vw = ww(Kw);
            if (dw.message = "Loading chunk " + Kw + " failed after 4 retries.\n(" + vw + ")", dw.request = vw, xw[Kw] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete sw[Kw]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === dw.code) {
              var Ow = __webpack_require__.miniCssF(Kw);
              dw.message = dw.message.replace("Loading chunk", "Loading CSS chunk").replace(vw, Ow), dw.request = Ow, "function" === typeof reportError ? reportError(dw) : console.error(dw);
              var Ww = [];
              return __webpack_require__.f.j(Kw, Ww), Promise.all(Ww)
            }
            throw dw
          }
          return new Promise((function(ww) {
            var dw = 4 - ow + 1;
            setTimeout((function() {
              var dw = "cache-bust=" + Date.now();
              xw[Kw] = dw, sw[Kw] = ow - 1, ww(__webpack_require__.e(Kw))
            }), function(ww) {
              return 500 * Math.pow(2, ww)
            }(dw))
          }))
        }))
      }
    }
  })();

  function ww(ww) {
    return ww instanceof Error ? ww.message : String(ww)
  }
  const dw = ArrayBuffer,
    xw = Uint8Array,
    sw = Uint16Array,
    Kw = Int16Array,
    ow = Int32Array,
    vw = (ww, dw, sw) => {
      if (xw.prototype.slice) return xw.prototype.slice.call(ww, dw, sw);
      (null == dw || dw < 0) && (dw = 0), (null == sw || sw > ww.length) && (sw = ww.length);
      const Kw = new xw(sw - dw);
      return Kw.set(ww.subarray(dw, sw)), Kw
    },
    Ow = (ww, dw, sw, Kw) => {
      if (xw.prototype.fill) return xw.prototype.fill.call(ww, dw, sw, Kw);
      for ((null == sw || sw < 0) && (sw = 0), (null == Kw || Kw > ww.length) && (Kw = ww.length); sw < Kw; ++sw) ww[sw] = dw;
      return ww
    },
    Ww = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    Sw = (ww, dw, xw) => {
      const sw = new Error(dw || Ww[ww]);
      if (sw.code = ww, Error.captureStackTrace && Error.captureStackTrace(sw, Sw), !xw) throw sw;
      return sw
    },
    Cw = (ww, dw, xw) => {
      let sw = 0,
        Kw = 0;
      for (; sw < xw; ++sw) Kw |= ww[dw++] << (sw << 3);
      return Kw
    },
    Hw = (ww, dw) => {
      const sw = ww[0] | ww[1] << 8 | ww[2] << 16;
      if (3126568 == sw && 253 == ww[3]) {
        const sw = ww[4],
          Kw = sw >> 5 & 1,
          vw = sw >> 2 & 1,
          Ow = 3 & sw,
          Ww = sw >> 6;
        8 & sw && Sw(0);
        let Hw = 6 - Kw;
        const bw = 3 == Ow ? 4 : Ow,
          mw = Cw(ww, Hw, bw);
        Hw += bw;
        const Dw = Ww ? 1 << Ww : Kw,
          Yw = Cw(ww, Hw, Dw) + (1 == Ww && 256);
        let tw = Yw;
        if (!Kw) {
          const dw = 1 << 10 + (ww[5] >> 3);
          tw = dw + (dw >> 3) * (7 & ww[5])
        }
        tw > 2145386496 && Sw(1);
        const Mw = new xw((1 == dw ? Yw || tw : dw ? 0 : tw) + 12);
        return Mw[0] = 1, Mw[4] = 4, Mw[8] = 8, {
          b: Hw + Dw,
          y: 0,
          l: 0,
          d: mw,
          w: dw && 1 != dw ? dw : Mw.subarray(12),
          e: tw,
          o: new ow(Mw.buffer, 0, 3),
          u: Yw,
          c: vw,
          m: Math.min(131072, tw)
        }
      }
      if (25481893 == (sw >> 4 | ww[3] << 20)) return 8 + (((Kw = ww)[vw = 4] | Kw[vw + 1] << 8 | Kw[vw + 2] << 16 | Kw[vw + 3] << 24) >>> 0);
      var Kw, vw;
      Sw(0)
    },
    bw = ww => {
      let dw = 0;
      for (; 1 << dw <= ww; ++dw);
      return dw - 1
    },
    mw = (ww, ow, vw) => {
      let Ow = 4 + (ow << 3);
      const Ww = 5 + (15 & ww[ow]);
      Ww > vw && Sw(3);
      const Cw = 1 << Ww;
      let Hw = Cw,
        mw = -1,
        Dw = -1,
        Yw = -1,
        tw = Cw;
      const Mw = new dw(512 + (Cw << 2)),
        nw = new Kw(Mw, 0, 256),
        Vw = new sw(Mw, 0, 256),
        Iw = new sw(Mw, 512, Cw),
        Nw = 512 + (Cw << 1),
        Pw = new xw(Mw, Nw, Cw),
        yw = new xw(Mw, Nw + Cw);
      for (; mw < 255 && Hw > 0;) {
        const dw = bw(Hw + 1),
          xw = Ow >> 3,
          sw = (1 << dw + 1) - 1;
        let Kw = (ww[xw] | ww[xw + 1] << 8 | ww[xw + 2] << 16) >> (7 & Ow) & sw;
        const ow = (1 << dw) - 1,
          vw = sw - Hw - 1,
          Ww = Kw & ow;
        if (Ww < vw ? (Ow += dw, Kw = Ww) : (Ow += dw + 1, Kw > ow && (Kw -= vw)), nw[++mw] = --Kw, -1 == Kw ? (Hw += Kw, Pw[--tw] = mw) : Hw -= Kw, !Kw)
          do {
            const dw = Ow >> 3;
            Dw = (ww[dw] | ww[dw + 1] << 8) >> (7 & Ow) & 3, Ow += 2, mw += Dw
          } while (3 == Dw)
      }(mw > 255 || Hw) && Sw(0);
      let Ew = 0;
      const fw = (Cw >> 1) + (Cw >> 3) + 3,
        Jw = Cw - 1;
      for (let dw = 0; dw <= mw; ++dw) {
        const ww = nw[dw];
        if (ww < 1) Vw[dw] = -ww;
        else
          for (Yw = 0; Yw < ww; ++Yw) {
            Pw[Ew] = dw;
            do {
              Ew = Ew + fw & Jw
            } while (Ew >= tw)
          }
      }
      for (Ew && Sw(0), Yw = 0; Yw < Cw; ++Yw) {
        const ww = Vw[Pw[Yw]]++,
          dw = yw[Yw] = Ww - bw(ww);
        Iw[Yw] = (ww << dw) - Cw
      }
      return [Ow + 7 >> 3, {
        b: Ww,
        s: Pw,
        n: yw,
        t: Iw
      }]
    },
    Dw = mw(new xw([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    Yw = mw(new xw([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    tw = mw(new xw([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    Mw = (ww, dw) => {
      const xw = ww.length,
        sw = new ow(xw);
      for (let Kw = 0; Kw < xw; ++Kw) sw[Kw] = dw, dw += 1 << ww[Kw];
      return sw
    },
    nw = new xw(new ow([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    Vw = Mw(nw, 0),
    Iw = new xw(new ow([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    Nw = Mw(Iw, 3),
    Pw = (ww, dw, xw) => {
      const sw = ww.length,
        Kw = dw.length,
        ow = ww[sw - 1],
        vw = (1 << xw.b) - 1,
        Ow = -xw.b;
      ow || Sw(0);
      let Ww = 0,
        Cw = xw.b,
        Hw = (sw << 3) - 8 + bw(ow) - Cw,
        mw = -1;
      for (; Hw > Ow && mw < Kw;) {
        const sw = Hw >> 3;
        Ww = (Ww << Cw | (ww[sw] | ww[sw + 1] << 8 | ww[sw + 2] << 16) >> (7 & Hw)) & vw, dw[++mw] = xw.s[Ww], Hw -= Cw = xw.n[Ww]
      }
      Hw == Ow && mw + 1 == Kw || Sw(0)
    },
    yw = (ww, dw, xw) => {
      let sw = 6;
      const Kw = dw.length + 3 >> 2,
        ow = Kw << 1,
        vw = Kw + ow;
      Pw(ww.subarray(sw, sw += ww[0] | ww[1] << 8), dw.subarray(0, Kw), xw), Pw(ww.subarray(sw, sw += ww[2] | ww[3] << 8), dw.subarray(Kw, ow), xw), Pw(ww.subarray(sw, sw += ww[4] | ww[5] << 8), dw.subarray(ow, vw), xw), Pw(ww.subarray(sw), dw.subarray(vw), xw)
    },
    Ew = (ww, dw, Kw) => {
      let ow = dw.b;
      const Ww = ww[ow],
        Cw = Ww >> 1 & 3;
      dw.l = 1 & Ww;
      const Hw = Ww >> 3 | ww[ow + 1] << 5 | ww[ow + 2] << 13,
        Mw = (ow += 3) + Hw;
      if (1 == Cw) {
        if (ow >= ww.length) return;
        return dw.b = ow + 1, Kw ? (Ow(Kw, ww[ow], dw.y, dw.y += Hw), Kw) : Ow(new xw(Hw), ww[ow])
      }
      if (!(Mw > ww.length)) {
        if (0 == Cw) return dw.b = Mw, Kw ? (Kw.set(ww.subarray(ow, Mw), dw.y), dw.y += Hw, Kw) : vw(ww, ow, Mw);
        if (2 == Cw) {
          const Ww = ww[ow],
            Cw = 3 & Ww,
            Hw = Ww >> 2 & 3;
          let Ew = Ww >> 4,
            fw = 0,
            Jw = 0;
          Cw < 2 ? 1 & Hw ? Ew |= ww[++ow] << 4 | (2 & Hw && ww[++ow] << 12) : Ew = Ww >> 3 : (Jw = Hw, Hw < 2 ? (Ew |= (63 & ww[++ow]) << 4, fw = ww[ow] >> 6 | ww[++ow] << 2) : 2 == Hw ? (Ew |= ww[++ow] << 4 | (3 & ww[++ow]) << 12, fw = ww[ow] >> 2 | ww[++ow] << 6) : (Ew |= ww[++ow] << 4 | (63 & ww[++ow]) << 12, fw = ww[ow] >> 6 | ww[++ow] << 2 | ww[++ow] << 10)), ++ow;
          let pw = Kw ? Kw.subarray(dw.y, dw.y + dw.m) : new xw(dw.m),
            Tw = pw.length - Ew;
          if (Tw < 0 && Sw(0), 0 == Cw) pw.set(ww.subarray(ow, ow += Ew), Tw);
          else if (1 == Cw) Ow(pw, ww[ow++], Tw);
          else {
            let Kw = dw.h;
            if (2 == Cw) {
              const vw = ((ww, dw) => {
                let Kw = 0,
                  ow = -1;
                const vw = new xw(292),
                  Ww = ww[dw],
                  Cw = vw.subarray(0, 256),
                  Hw = vw.subarray(256, 268),
                  Dw = new sw(vw.buffer, 268);
                if (Ww < 128) {
                  const [xw, sw] = mw(ww, dw + 1, 6), Kw = xw << 3, vw = ww[dw += Ww];
                  vw || Sw(0);
                  let Ow = 0,
                    Hw = 0,
                    Dw = sw.b,
                    Yw = Dw,
                    tw = (++dw << 3) - 8 + bw(vw);
                  for (; ow > 254 && Sw(0), tw -= Dw, !(tw < Kw);) {
                    let dw = tw >> 3;
                    if (Ow += (ww[dw] | ww[dw + 1] << 8) >> (7 & tw) & (1 << Dw) - 1, Cw[++ow] = sw.s[Ow], tw -= Yw, tw < Kw) break;
                    dw = tw >> 3, Hw += (ww[dw] | ww[dw + 1] << 8) >> (7 & tw) & (1 << Yw) - 1, Cw[++ow] = sw.s[Hw], Dw = sw.n[Ow], Ow = sw.t[Ow], Yw = sw.n[Hw], Hw = sw.t[Hw]
                  }++ow > 255 && Sw(0)
                } else {
                  for (ow = Ww - 127; Kw < ow; Kw += 2) {
                    const xw = ww[++dw];
                    Cw[Kw] = xw >> 4, Cw[Kw + 1] = 15 & xw
                  }++dw
                }
                let Yw = 0;
                for (Kw = 0; Kw < ow; ++Kw) {
                  const ww = Cw[Kw];
                  ww > 11 && Sw(0), Yw += ww && 1 << ww - 1
                }
                const tw = bw(Yw) + 1,
                  Mw = 1 << tw,
                  nw = Mw - Yw;
                for (nw & nw - 1 && Sw(0), Cw[ow++] = bw(nw) + 1, Kw = 0; Kw < ow; ++Kw) {
                  const ww = Cw[Kw];
                  ++Hw[Cw[Kw] = ww && tw + 1 - ww]
                }
                const Vw = new xw(Mw << 1),
                  Iw = Vw.subarray(0, Mw),
                  Nw = Vw.subarray(Mw);
                for (Dw[tw] = 0, Kw = tw; Kw > 0; --Kw) {
                  const ww = Dw[Kw];
                  Ow(Nw, Kw, ww, Dw[Kw - 1] = ww + Hw[Kw] * (1 << tw - Kw))
                }
                for (Dw[0] != Mw && Sw(0), Kw = 0; Kw < ow; ++Kw) {
                  const ww = Cw[Kw];
                  if (ww) {
                    const dw = Dw[ww];
                    Ow(Iw, Kw, dw, Dw[ww] = dw + (1 << tw - ww))
                  }
                }
                return [dw, {
                  n: Nw,
                  b: tw,
                  s: Iw
                }]
              })(ww, ow);
              fw += ow - (ow = vw[0]), dw.h = Kw = vw[1]
            } else Kw || Sw(0);
            (Jw ? yw : Pw)(ww.subarray(ow, ow += fw), pw.subarray(Tw), Kw)
          }
          let Uw = ww[ow++];
          if (Uw) {
            255 == Uw ? Uw = 32512 + (ww[ow++] | ww[ow++] << 8) : Uw > 127 && (Uw = Uw - 128 << 8 | ww[ow++]);
            const Ow = ww[ow++];
            3 & Ow && Sw(0);
            const Ww = [Yw, tw, Dw];
            for (let Kw = 2; Kw > -1; --Kw) {
              const vw = Ow >> 2 + (Kw << 1) & 3;
              if (1 == vw) {
                const dw = new xw([0, 0, ww[ow++]]);
                Ww[Kw] = {
                  s: dw.subarray(2, 3),
                  n: dw.subarray(0, 1),
                  t: new sw(dw.buffer, 0, 1),
                  b: 0
                }
              } else 2 == vw ? [ow, Ww[Kw]] = mw(ww, ow, 9 - (1 & Kw)) : 3 == vw && (dw.t || Sw(0), Ww[Kw] = dw.t[Kw])
            }
            const [Cw, Hw, Pw] = dw.t = Ww, yw = ww[Mw - 1];
            yw || Sw(0);
            let Ew = (Mw << 3) - 8 + bw(yw) - Pw.b,
              fw = Ew >> 3,
              Jw = 0,
              iw = (ww[fw] | ww[fw + 1] << 8) >> (7 & Ew) & (1 << Pw.b) - 1;
            fw = (Ew -= Hw.b) >> 3;
            let aw = (ww[fw] | ww[fw + 1] << 8) >> (7 & Ew) & (1 << Hw.b) - 1;
            fw = (Ew -= Cw.b) >> 3;
            let Aw = (ww[fw] | ww[fw + 1] << 8) >> (7 & Ew) & (1 << Cw.b) - 1;
            for (++Uw; --Uw;) {
              const xw = Pw.s[iw],
                sw = Pw.n[iw],
                Kw = Cw.s[Aw],
                ow = Cw.n[Aw],
                vw = Hw.s[aw],
                Ow = Hw.n[aw];
              fw = (Ew -= vw) >> 3;
              const Ww = 1 << vw;
              let bw = Ww + ((ww[fw] | ww[fw + 1] << 8 | ww[fw + 2] << 16 | ww[fw + 3] << 24) >>> (7 & Ew) & Ww - 1);
              fw = (Ew -= Iw[Kw]) >> 3;
              let mw = Nw[Kw] + ((ww[fw] | ww[fw + 1] << 8 | ww[fw + 2] << 16) >> (7 & Ew) & (1 << Iw[Kw]) - 1);
              fw = (Ew -= nw[xw]) >> 3;
              const Dw = Vw[xw] + ((ww[fw] | ww[fw + 1] << 8 | ww[fw + 2] << 16) >> (7 & Ew) & (1 << nw[xw]) - 1);
              if ((Ew < 0 || Tw + Dw > pw.length || Jw + Dw + mw > pw.length) && Sw(0), fw = (Ew -= sw) >> 3, iw = Pw.t[iw] + ((ww[fw] | ww[fw + 1] << 8) >> (7 & Ew) & (1 << sw) - 1), fw = (Ew -= ow) >> 3, Aw = Cw.t[Aw] + ((ww[fw] | ww[fw + 1] << 8) >> (7 & Ew) & (1 << ow) - 1), fw = (Ew -= Ow) >> 3, aw = Hw.t[aw] + ((ww[fw] | ww[fw + 1] << 8) >> (7 & Ew) & (1 << Ow) - 1), bw > 3) dw.o[2] = dw.o[1], dw.o[1] = dw.o[0], dw.o[0] = bw -= 3;
              else {
                const ww = bw - (0 != Dw);
                ww ? (bw = 3 == ww ? dw.o[0] - 1 : dw.o[ww], ww > 1 && (dw.o[2] = dw.o[1]), dw.o[1] = dw.o[0], dw.o[0] = bw) : bw = dw.o[0]
              }
              for (let ww = 0; ww < Dw; ++ww) pw[Jw + ww] = pw[Tw + ww];
              Jw += Dw, Tw += Dw;
              let Yw = Jw - bw;
              if (Yw < 0) {
                let ww = -Yw;
                const xw = dw.e + Yw;
                xw < 0 && Sw(4), ww > mw && (ww = mw);
                for (let sw = 0; sw < ww; ++sw) pw[Jw + sw] = dw.w[xw + sw];
                Jw += ww, mw -= ww, Yw = 0
              }
              for (let ww = 0; ww < mw; ++ww) pw[Jw + ww] = pw[Yw + ww];
              Jw += mw
            }
            if (Jw != Tw)
              for (; Tw < pw.length;) pw[Jw++] = pw[Tw++];
            else Jw = pw.length;
            Kw ? dw.y += Jw : pw = vw(pw, 0, Jw)
          } else if (Kw) {
            if (dw.y += Ew, Tw)
              for (let ww = 0; ww < Ew; ++ww) pw[ww] = pw[Tw + ww]
          } else Tw && (pw = vw(pw, Tw));
          return dw.b = Mw, pw
        }
        Sw(2)
      }
    };
  class fw {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(ww) {
      this.size = ww
    }
    push(ww) {
      if (this.done) return;
      if (this.parts.push(ww), this.held += ww.length, this.held < this.needed) return;
      const dw = ((ww, dw) => {
        if (1 == ww.length) return ww[0];
        const sw = new xw(dw);
        for (let xw = 0, Kw = 0; xw < ww.length; ++xw) {
          const dw = ww[xw];
          sw.set(dw, Kw), Kw += dw.length
        }
        return sw
      })(this.parts, this.held);
      let sw = this.st;
      if (!sw) {
        const ww = Hw(dw, new xw(0));
        "number" != typeof ww && ww.u === this.size || Sw(0, `not a zstd frame of ${this.size} bytes`), sw = this.st = Hw(dw, 1), sw.e = 0, this.output = sw.w
      }
      for (;;) {
        const ww = dw.length - sw.b;
        if (ww < 3) {
          this.needed = 3;
          break
        }
        const xw = dw[sw.b],
          Kw = xw >> 1 & 3;
        3 == Kw && Sw(2);
        const ow = xw >> 3 | dw[sw.b + 1] << 5 | dw[sw.b + 2] << 13;
        ow > sw.m && Sw(0), 0 == Kw && sw.y + ow > sw.u && Sw(0);
        const vw = 1 == Kw ? 4 : 3 + ow;
        if (ww < vw) {
          this.needed = vw;
          break
        }
        if (Ew(dw, sw, sw.w) || Sw(5), sw.e = sw.y, (sw.y > sw.u || sw.l && sw.y != sw.u) && Sw(0), sw.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = sw.y;
      const Kw = dw.subarray(sw.b);
      this.parts = Kw.length ? [Kw] : [], this.held = Kw.length, sw.b = 0
    }
  }
  class Jw {
    post;
    href = "";
    yb = null;
    given = 0;
    stopped = !1;
    constructor(ww) {
      this.post = ww
    }
    take(dw) {
      if (!this.stopped) try {
        this.answer(dw)
      } catch (xw) {
        this.stop(xw instanceof RangeError ? `out of memory decoding ${this.href}: ${ww(xw)}` : `${this.href} did not decode: ${ww(xw)}`)
      }
    }
    answer(ww) {
      if (null === this.yb) {
        const [dw, xw] = ww;
        return this.href = dw, void(this.yb = new fw(xw))
      }
      if (null === ww) return void this.stop(`${this.href} ended before its module did`);
      const dw = this.yb;
      dw.push(ww);
      const {
        output: xw,
        decoded: sw
      } = dw;
      if (null !== xw && sw > this.given) {
        const ww = xw.slice(this.given, sw).buffer;
        this.given = sw, this.post(ww, [ww])
      }
      dw.done && this.stop(!0)
    }
    stop(ww) {
      this.stopped = !0, this.post(ww)
    }
  }
  const pw = globalThis.WorkerGlobalScope;
  if (void 0 !== pw && globalThis instanceof pw) {
    const ww = globalThis,
      dw = new Jw((function(dw) {
        let xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        ww.postMessage(dw, xw)
      }));
    ww.addEventListener("message", (ww => {
      let {
        data: xw
      } = ww;
      dw.take(xw)
    }))
  }
})();