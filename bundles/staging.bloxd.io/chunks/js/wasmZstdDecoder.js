(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var II = __webpack_require__.u,
        LI = __webpack_require__.e,
        eI = {},
        AI = {};
      __webpack_require__.u = function(LI) {
        return II(LI) + (eI.hasOwnProperty(LI) ? "?" + eI[LI] : "")
      }, __webpack_require__.e = function(XI) {
        return LI(XI).catch((function(LI) {
          var aI = AI.hasOwnProperty(XI) ? AI[XI] : 4;
          if (aI < 1) {
            var KI = II(XI);
            if (LI.message = "Loading chunk " + XI + " failed after 4 retries.\n(" + KI + ")", LI.request = KI, eI[XI] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete AI[XI]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === LI.code) {
              var SI = __webpack_require__.miniCssF(XI);
              LI.message = LI.message.replace("Loading chunk", "Loading CSS chunk").replace(KI, SI), LI.request = SI, "function" === typeof reportError ? reportError(LI) : console.error(LI);
              var fI = [];
              return __webpack_require__.f.j(XI, fI), Promise.all(fI)
            }
            throw LI
          }
          return new Promise((function(II) {
            var LI = 4 - aI + 1;
            setTimeout((function() {
              var LI = "cache-bust=" + Date.now();
              eI[XI] = LI, AI[XI] = aI - 1, II(__webpack_require__.e(XI))
            }), function(II) {
              return 500 * Math.pow(2, II)
            }(LI))
          }))
        }))
      }
    }
  })();

  function II(II) {
    return II instanceof Error ? II.message : String(II)
  }
  const LI = ArrayBuffer,
    eI = Uint8Array,
    AI = Uint16Array,
    XI = Int16Array,
    aI = Int32Array,
    KI = (II, LI, AI) => {
      if (eI.prototype.slice) return eI.prototype.slice.call(II, LI, AI);
      (null == LI || LI < 0) && (LI = 0), (null == AI || AI > II.length) && (AI = II.length);
      const XI = new eI(AI - LI);
      return XI.set(II.subarray(LI, AI)), XI
    },
    SI = (II, LI, AI, XI) => {
      if (eI.prototype.fill) return eI.prototype.fill.call(II, LI, AI, XI);
      for ((null == AI || AI < 0) && (AI = 0), (null == XI || XI > II.length) && (XI = II.length); AI < XI; ++AI) II[AI] = LI;
      return II
    },
    fI = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    GI = (II, LI, eI) => {
      const AI = new Error(LI || fI[II]);
      if (AI.code = II, Error.captureStackTrace && Error.captureStackTrace(AI, GI), !eI) throw AI;
      return AI
    },
    uI = (II, LI, eI) => {
      let AI = 0,
        XI = 0;
      for (; AI < eI; ++AI) XI |= II[LI++] << (AI << 3);
      return XI
    },
    yI = (II, LI) => {
      const AI = II[0] | II[1] << 8 | II[2] << 16;
      if (3126568 == AI && 253 == II[3]) {
        const AI = II[4],
          XI = AI >> 5 & 1,
          KI = AI >> 2 & 1,
          SI = 3 & AI,
          fI = AI >> 6;
        8 & AI && GI(0);
        let yI = 6 - XI;
        const TI = 3 == SI ? 4 : SI,
          HI = uI(II, yI, TI);
        yI += TI;
        const vI = fI ? 1 << fI : XI,
          cI = uI(II, yI, vI) + (1 == fI && 256);
        let JI = cI;
        if (!XI) {
          const LI = 1 << 10 + (II[5] >> 3);
          JI = LI + (LI >> 3) * (7 & II[5])
        }
        JI > 2145386496 && GI(1);
        const BI = new eI((1 == LI ? cI || JI : LI ? 0 : JI) + 12);
        return BI[0] = 1, BI[4] = 4, BI[8] = 8, {
          b: yI + vI,
          y: 0,
          l: 0,
          d: HI,
          w: LI && 1 != LI ? LI : BI.subarray(12),
          e: JI,
          o: new aI(BI.buffer, 0, 3),
          u: cI,
          c: KI,
          m: Math.min(131072, JI)
        }
      }
      if (25481893 == (AI >> 4 | II[3] << 20)) return 8 + (((XI = II)[KI = 4] | XI[KI + 1] << 8 | XI[KI + 2] << 16 | XI[KI + 3] << 24) >>> 0);
      var XI, KI;
      GI(0)
    },
    TI = II => {
      let LI = 0;
      for (; 1 << LI <= II; ++LI);
      return LI - 1
    },
    HI = (II, aI, KI) => {
      let SI = 4 + (aI << 3);
      const fI = 5 + (15 & II[aI]);
      fI > KI && GI(3);
      const uI = 1 << fI;
      let yI = uI,
        HI = -1,
        vI = -1,
        cI = -1,
        JI = uI;
      const BI = new LI(512 + (uI << 2)),
        hI = new XI(BI, 0, 256),
        pI = new AI(BI, 0, 256),
        zI = new AI(BI, 512, uI),
        dI = 512 + (uI << 1),
        CI = new eI(BI, dI, uI),
        wI = new eI(BI, dI + uI);
      for (; HI < 255 && yI > 0;) {
        const LI = TI(yI + 1),
          eI = SI >> 3,
          AI = (1 << LI + 1) - 1;
        let XI = (II[eI] | II[eI + 1] << 8 | II[eI + 2] << 16) >> (7 & SI) & AI;
        const aI = (1 << LI) - 1,
          KI = AI - yI - 1,
          fI = XI & aI;
        if (fI < KI ? (SI += LI, XI = fI) : (SI += LI + 1, XI > aI && (XI -= KI)), hI[++HI] = --XI, -1 == XI ? (yI += XI, CI[--JI] = HI) : yI -= XI, !XI)
          do {
            const LI = SI >> 3;
            vI = (II[LI] | II[LI + 1] << 8) >> (7 & SI) & 3, SI += 2, HI += vI
          } while (3 == vI)
      }(HI > 255 || yI) && GI(0);
      let mI = 0;
      const UI = (uI >> 1) + (uI >> 3) + 3,
        sI = uI - 1;
      for (let LI = 0; LI <= HI; ++LI) {
        const II = hI[LI];
        if (II < 1) pI[LI] = -II;
        else
          for (cI = 0; cI < II; ++cI) {
            CI[mI] = LI;
            do {
              mI = mI + UI & sI
            } while (mI >= JI)
          }
      }
      for (mI && GI(0), cI = 0; cI < uI; ++cI) {
        const II = pI[CI[cI]]++,
          LI = wI[cI] = fI - TI(II);
        zI[cI] = (II << LI) - uI
      }
      return [SI + 7 >> 3, {
        b: fI,
        s: CI,
        n: wI,
        t: zI
      }]
    },
    vI = HI(new eI([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    cI = HI(new eI([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    JI = HI(new eI([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    BI = (II, LI) => {
      const eI = II.length,
        AI = new aI(eI);
      for (let XI = 0; XI < eI; ++XI) AI[XI] = LI, LI += 1 << II[XI];
      return AI
    },
    hI = new eI(new aI([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    pI = BI(hI, 0),
    zI = new eI(new aI([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    dI = BI(zI, 3),
    CI = (II, LI, eI) => {
      const AI = II.length,
        XI = LI.length,
        aI = II[AI - 1],
        KI = (1 << eI.b) - 1,
        SI = -eI.b;
      aI || GI(0);
      let fI = 0,
        uI = eI.b,
        yI = (AI << 3) - 8 + TI(aI) - uI,
        HI = -1;
      for (; yI > SI && HI < XI;) {
        const AI = yI >> 3;
        fI = (fI << uI | (II[AI] | II[AI + 1] << 8 | II[AI + 2] << 16) >> (7 & yI)) & KI, LI[++HI] = eI.s[fI], yI -= uI = eI.n[fI]
      }
      yI == SI && HI + 1 == XI || GI(0)
    },
    wI = (II, LI, eI) => {
      let AI = 6;
      const XI = LI.length + 3 >> 2,
        aI = XI << 1,
        KI = XI + aI;
      CI(II.subarray(AI, AI += II[0] | II[1] << 8), LI.subarray(0, XI), eI), CI(II.subarray(AI, AI += II[2] | II[3] << 8), LI.subarray(XI, aI), eI), CI(II.subarray(AI, AI += II[4] | II[5] << 8), LI.subarray(aI, KI), eI), CI(II.subarray(AI), LI.subarray(KI), eI)
    },
    mI = (II, LI, XI) => {
      let aI = LI.b;
      const fI = II[aI],
        uI = fI >> 1 & 3;
      LI.l = 1 & fI;
      const yI = fI >> 3 | II[aI + 1] << 5 | II[aI + 2] << 13,
        BI = (aI += 3) + yI;
      if (1 == uI) {
        if (aI >= II.length) return;
        return LI.b = aI + 1, XI ? (SI(XI, II[aI], LI.y, LI.y += yI), XI) : SI(new eI(yI), II[aI])
      }
      if (!(BI > II.length)) {
        if (0 == uI) return LI.b = BI, XI ? (XI.set(II.subarray(aI, BI), LI.y), LI.y += yI, XI) : KI(II, aI, BI);
        if (2 == uI) {
          const fI = II[aI],
            uI = 3 & fI,
            yI = fI >> 2 & 3;
          let mI = fI >> 4,
            UI = 0,
            sI = 0;
          uI < 2 ? 1 & yI ? mI |= II[++aI] << 4 | (2 & yI && II[++aI] << 12) : mI = fI >> 3 : (sI = yI, yI < 2 ? (mI |= (63 & II[++aI]) << 4, UI = II[aI] >> 6 | II[++aI] << 2) : 2 == yI ? (mI |= II[++aI] << 4 | (3 & II[++aI]) << 12, UI = II[aI] >> 2 | II[++aI] << 6) : (mI |= II[++aI] << 4 | (63 & II[++aI]) << 12, UI = II[aI] >> 6 | II[++aI] << 2 | II[++aI] << 10)), ++aI;
          let WI = XI ? XI.subarray(LI.y, LI.y + LI.m) : new eI(LI.m),
            FI = WI.length - mI;
          if (FI < 0 && GI(0), 0 == uI) WI.set(II.subarray(aI, aI += mI), FI);
          else if (1 == uI) SI(WI, II[aI++], FI);
          else {
            let XI = LI.h;
            if (2 == uI) {
              const KI = ((II, LI) => {
                let XI = 0,
                  aI = -1;
                const KI = new eI(292),
                  fI = II[LI],
                  uI = KI.subarray(0, 256),
                  yI = KI.subarray(256, 268),
                  vI = new AI(KI.buffer, 268);
                if (fI < 128) {
                  const [eI, AI] = HI(II, LI + 1, 6), XI = eI << 3, KI = II[LI += fI];
                  KI || GI(0);
                  let SI = 0,
                    yI = 0,
                    vI = AI.b,
                    cI = vI,
                    JI = (++LI << 3) - 8 + TI(KI);
                  for (; aI > 254 && GI(0), JI -= vI, !(JI < XI);) {
                    let LI = JI >> 3;
                    if (SI += (II[LI] | II[LI + 1] << 8) >> (7 & JI) & (1 << vI) - 1, uI[++aI] = AI.s[SI], JI -= cI, JI < XI) break;
                    LI = JI >> 3, yI += (II[LI] | II[LI + 1] << 8) >> (7 & JI) & (1 << cI) - 1, uI[++aI] = AI.s[yI], vI = AI.n[SI], SI = AI.t[SI], cI = AI.n[yI], yI = AI.t[yI]
                  }++aI > 255 && GI(0)
                } else {
                  for (aI = fI - 127; XI < aI; XI += 2) {
                    const eI = II[++LI];
                    uI[XI] = eI >> 4, uI[XI + 1] = 15 & eI
                  }++LI
                }
                let cI = 0;
                for (XI = 0; XI < aI; ++XI) {
                  const II = uI[XI];
                  II > 11 && GI(0), cI += II && 1 << II - 1
                }
                const JI = TI(cI) + 1,
                  BI = 1 << JI,
                  hI = BI - cI;
                for (hI & hI - 1 && GI(0), uI[aI++] = TI(hI) + 1, XI = 0; XI < aI; ++XI) {
                  const II = uI[XI];
                  ++yI[uI[XI] = II && JI + 1 - II]
                }
                const pI = new eI(BI << 1),
                  zI = pI.subarray(0, BI),
                  dI = pI.subarray(BI);
                for (vI[JI] = 0, XI = JI; XI > 0; --XI) {
                  const II = vI[XI];
                  SI(dI, XI, II, vI[XI - 1] = II + yI[XI] * (1 << JI - XI))
                }
                for (vI[0] != BI && GI(0), XI = 0; XI < aI; ++XI) {
                  const II = uI[XI];
                  if (II) {
                    const LI = vI[II];
                    SI(zI, XI, LI, vI[II] = LI + (1 << JI - II))
                  }
                }
                return [LI, {
                  n: dI,
                  b: JI,
                  s: zI
                }]
              })(II, aI);
              UI += aI - (aI = KI[0]), LI.h = XI = KI[1]
            } else XI || GI(0);
            (sI ? wI : CI)(II.subarray(aI, aI += UI), WI.subarray(FI), XI)
          }
          let lI = II[aI++];
          if (lI) {
            255 == lI ? lI = 32512 + (II[aI++] | II[aI++] << 8) : lI > 127 && (lI = lI - 128 << 8 | II[aI++]);
            const SI = II[aI++];
            3 & SI && GI(0);
            const fI = [cI, JI, vI];
            for (let XI = 2; XI > -1; --XI) {
              const KI = SI >> 2 + (XI << 1) & 3;
              if (1 == KI) {
                const LI = new eI([0, 0, II[aI++]]);
                fI[XI] = {
                  s: LI.subarray(2, 3),
                  n: LI.subarray(0, 1),
                  t: new AI(LI.buffer, 0, 1),
                  b: 0
                }
              } else 2 == KI ? [aI, fI[XI]] = HI(II, aI, 9 - (1 & XI)) : 3 == KI && (LI.t || GI(0), fI[XI] = LI.t[XI])
            }
            const [uI, yI, CI] = LI.t = fI, wI = II[BI - 1];
            wI || GI(0);
            let mI = (BI << 3) - 8 + TI(wI) - CI.b,
              UI = mI >> 3,
              sI = 0,
              nI = (II[UI] | II[UI + 1] << 8) >> (7 & mI) & (1 << CI.b) - 1;
            UI = (mI -= yI.b) >> 3;
            let DI = (II[UI] | II[UI + 1] << 8) >> (7 & mI) & (1 << yI.b) - 1;
            UI = (mI -= uI.b) >> 3;
            let OI = (II[UI] | II[UI + 1] << 8) >> (7 & mI) & (1 << uI.b) - 1;
            for (++lI; --lI;) {
              const eI = CI.s[nI],
                AI = CI.n[nI],
                XI = uI.s[OI],
                aI = uI.n[OI],
                KI = yI.s[DI],
                SI = yI.n[DI];
              UI = (mI -= KI) >> 3;
              const fI = 1 << KI;
              let TI = fI + ((II[UI] | II[UI + 1] << 8 | II[UI + 2] << 16 | II[UI + 3] << 24) >>> (7 & mI) & fI - 1);
              UI = (mI -= zI[XI]) >> 3;
              let HI = dI[XI] + ((II[UI] | II[UI + 1] << 8 | II[UI + 2] << 16) >> (7 & mI) & (1 << zI[XI]) - 1);
              UI = (mI -= hI[eI]) >> 3;
              const vI = pI[eI] + ((II[UI] | II[UI + 1] << 8 | II[UI + 2] << 16) >> (7 & mI) & (1 << hI[eI]) - 1);
              if ((mI < 0 || FI + vI > WI.length || sI + vI + HI > WI.length) && GI(0), UI = (mI -= AI) >> 3, nI = CI.t[nI] + ((II[UI] | II[UI + 1] << 8) >> (7 & mI) & (1 << AI) - 1), UI = (mI -= aI) >> 3, OI = uI.t[OI] + ((II[UI] | II[UI + 1] << 8) >> (7 & mI) & (1 << aI) - 1), UI = (mI -= SI) >> 3, DI = yI.t[DI] + ((II[UI] | II[UI + 1] << 8) >> (7 & mI) & (1 << SI) - 1), TI > 3) LI.o[2] = LI.o[1], LI.o[1] = LI.o[0], LI.o[0] = TI -= 3;
              else {
                const II = TI - (0 != vI);
                II ? (TI = 3 == II ? LI.o[0] - 1 : LI.o[II], II > 1 && (LI.o[2] = LI.o[1]), LI.o[1] = LI.o[0], LI.o[0] = TI) : TI = LI.o[0]
              }
              for (let II = 0; II < vI; ++II) WI[sI + II] = WI[FI + II];
              sI += vI, FI += vI;
              let cI = sI - TI;
              if (cI < 0) {
                let II = -cI;
                const eI = LI.e + cI;
                eI < 0 && GI(4), II > HI && (II = HI);
                for (let AI = 0; AI < II; ++AI) WI[sI + AI] = LI.w[eI + AI];
                sI += II, HI -= II, cI = 0
              }
              for (let II = 0; II < HI; ++II) WI[sI + II] = WI[cI + II];
              sI += HI
            }
            if (sI != FI)
              for (; FI < WI.length;) WI[sI++] = WI[FI++];
            else sI = WI.length;
            XI ? LI.y += sI : WI = KI(WI, 0, sI)
          } else if (XI) {
            if (LI.y += mI, FI)
              for (let II = 0; II < mI; ++II) WI[II] = WI[FI + II]
          } else FI && (WI = KI(WI, FI));
          return LI.b = BI, WI
        }
        GI(2)
      }
    };
  class UI {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(II) {
      this.size = II
    }
    push(II) {
      if (this.done) return;
      if (this.parts.push(II), this.held += II.length, this.held < this.needed) return;
      const LI = ((II, LI) => {
        if (1 == II.length) return II[0];
        const AI = new eI(LI);
        for (let eI = 0, XI = 0; eI < II.length; ++eI) {
          const LI = II[eI];
          AI.set(LI, XI), XI += LI.length
        }
        return AI
      })(this.parts, this.held);
      let AI = this.st;
      if (!AI) {
        const II = yI(LI, new eI(0));
        "number" != typeof II && II.u === this.size || GI(0, `not a zstd frame of ${this.size} bytes`), AI = this.st = yI(LI, 1), AI.e = 0, this.output = AI.w
      }
      for (;;) {
        const II = LI.length - AI.b;
        if (II < 3) {
          this.needed = 3;
          break
        }
        const eI = LI[AI.b],
          XI = eI >> 1 & 3;
        3 == XI && GI(2);
        const aI = eI >> 3 | LI[AI.b + 1] << 5 | LI[AI.b + 2] << 13;
        aI > AI.m && GI(0), 0 == XI && AI.y + aI > AI.u && GI(0);
        const KI = 1 == XI ? 4 : 3 + aI;
        if (II < KI) {
          this.needed = KI;
          break
        }
        if (mI(LI, AI, AI.w) || GI(5), AI.e = AI.y, (AI.y > AI.u || AI.l && AI.y != AI.u) && GI(0), AI.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = AI.y;
      const XI = LI.subarray(AI.b);
      this.parts = XI.length ? [XI] : [], this.held = XI.length, AI.b = 0
    }
  }
  class sI {
    post;
    href = "";
    ny = null;
    given = 0;
    stopped = !1;
    constructor(II) {
      this.post = II
    }
    take(LI) {
      if (!this.stopped) try {
        this.answer(LI)
      } catch (eI) {
        this.stop(eI instanceof RangeError ? `out of memory decoding ${this.href}: ${II(eI)}` : `${this.href} did not decode: ${II(eI)}`)
      }
    }
    answer(II) {
      if (null === this.ny) {
        const [LI, eI] = II;
        return this.href = LI, void(this.ny = new UI(eI))
      }
      if (null === II) return void this.stop(`${this.href} ended before its module did`);
      const LI = this.ny;
      LI.push(II);
      const {
        output: eI,
        decoded: AI
      } = LI;
      if (null !== eI && AI > this.given) {
        const II = eI.slice(this.given, AI).buffer;
        this.given = AI, this.post(II, [II])
      }
      LI.done && this.stop(!0)
    }
    stop(II) {
      this.stopped = !0, this.post(II)
    }
  }
  const WI = globalThis.WorkerGlobalScope;
  if (void 0 !== WI && globalThis instanceof WI) {
    const II = globalThis,
      LI = new sI((function(LI) {
        let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        II.postMessage(LI, eI)
      }));
    II.addEventListener("message", (II => {
      let {
        data: eI
      } = II;
      LI.take(eI)
    }))
  }
})();