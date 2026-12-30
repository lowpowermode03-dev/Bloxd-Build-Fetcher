(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var DD = __webpack_require__.u,
        ED = __webpack_require__.e,
        aD = {},
        cD = {};
      __webpack_require__.u = function(ED) {
        return DD(ED) + (aD.hasOwnProperty(ED) ? "?" + aD[ED] : "")
      }, __webpack_require__.e = function(mD) {
        return ED(mD).catch((function(ED) {
          var kD = cD.hasOwnProperty(mD) ? cD[mD] : 4;
          if (kD < 1) {
            var TD = DD(mD);
            if (ED.message = "Loading chunk " + mD + " failed after 4 retries.\n(" + TD + ")", ED.request = TD, aD[mD] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete cD[mD]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === ED.code) {
              var vD = __webpack_require__.miniCssF(mD);
              ED.message = ED.message.replace("Loading chunk", "Loading CSS chunk").replace(TD, vD), ED.request = vD, "function" === typeof reportError ? reportError(ED) : console.error(ED);
              var nD = [];
              return __webpack_require__.f.j(mD, nD), Promise.all(nD)
            }
            throw ED
          }
          return new Promise((function(DD) {
            var ED = 4 - kD + 1;
            setTimeout((function() {
              var ED = "cache-bust=" + Date.now();
              aD[mD] = ED, cD[mD] = kD - 1, DD(__webpack_require__.e(mD))
            }), function(DD) {
              return 500 * Math.pow(2, DD)
            }(ED))
          }))
        }))
      }
    }
  })();

  function DD(DD) {
    return DD instanceof Error ? DD.message : String(DD)
  }
  const ED = ArrayBuffer,
    aD = Uint8Array,
    cD = Uint16Array,
    mD = Int16Array,
    kD = Int32Array,
    TD = (DD, ED, cD) => {
      if (aD.prototype.slice) return aD.prototype.slice.call(DD, ED, cD);
      (null == ED || ED < 0) && (ED = 0), (null == cD || cD > DD.length) && (cD = DD.length);
      const mD = new aD(cD - ED);
      return mD.set(DD.subarray(ED, cD)), mD
    },
    vD = (DD, ED, cD, mD) => {
      if (aD.prototype.fill) return aD.prototype.fill.call(DD, ED, cD, mD);
      for ((null == cD || cD < 0) && (cD = 0), (null == mD || mD > DD.length) && (mD = DD.length); cD < mD; ++cD) DD[cD] = ED;
      return DD
    },
    nD = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    sD = (DD, ED, aD) => {
      const cD = new Error(ED || nD[DD]);
      if (cD.code = DD, Error.captureStackTrace && Error.captureStackTrace(cD, sD), !aD) throw cD;
      return cD
    },
    ID = (DD, ED, aD) => {
      let cD = 0,
        mD = 0;
      for (; cD < aD; ++cD) mD |= DD[ED++] << (cD << 3);
      return mD
    },
    uD = (DD, ED) => {
      const cD = DD[0] | DD[1] << 8 | DD[2] << 16;
      if (3126568 == cD && 253 == DD[3]) {
        const cD = DD[4],
          mD = cD >> 5 & 1,
          TD = cD >> 2 & 1,
          vD = 3 & cD,
          nD = cD >> 6;
        8 & cD && sD(0);
        let uD = 6 - mD;
        const yD = 3 == vD ? 4 : vD,
          SD = ID(DD, uD, yD);
        uD += yD;
        const CD = nD ? 1 << nD : mD,
          FD = ID(DD, uD, CD) + (1 == nD && 256);
        let jD = FD;
        if (!mD) {
          const ED = 1 << 10 + (DD[5] >> 3);
          jD = ED + (ED >> 3) * (7 & DD[5])
        }
        jD > 2145386496 && sD(1);
        const VD = new aD((1 == ED ? FD || jD : ED ? 0 : jD) + 12);
        return VD[0] = 1, VD[4] = 4, VD[8] = 8, {
          b: uD + CD,
          y: 0,
          l: 0,
          d: SD,
          w: ED && 1 != ED ? ED : VD.subarray(12),
          e: jD,
          o: new kD(VD.buffer, 0, 3),
          u: FD,
          c: TD,
          m: Math.min(131072, jD)
        }
      }
      if (25481893 == (cD >> 4 | DD[3] << 20)) return 8 + (((mD = DD)[TD = 4] | mD[TD + 1] << 8 | mD[TD + 2] << 16 | mD[TD + 3] << 24) >>> 0);
      var mD, TD;
      sD(0)
    },
    yD = DD => {
      let ED = 0;
      for (; 1 << ED <= DD; ++ED);
      return ED - 1
    },
    SD = (DD, kD, TD) => {
      let vD = 4 + (kD << 3);
      const nD = 5 + (15 & DD[kD]);
      nD > TD && sD(3);
      const ID = 1 << nD;
      let uD = ID,
        SD = -1,
        CD = -1,
        FD = -1,
        jD = ID;
      const VD = new ED(512 + (ID << 2)),
        eD = new mD(VD, 0, 256),
        bD = new cD(VD, 0, 256),
        WD = new cD(VD, 512, ID),
        wD = 512 + (ID << 1),
        MD = new aD(VD, wD, ID),
        AD = new aD(VD, wD + ID);
      for (; SD < 255 && uD > 0;) {
        const ED = yD(uD + 1),
          aD = vD >> 3,
          cD = (1 << ED + 1) - 1;
        let mD = (DD[aD] | DD[aD + 1] << 8 | DD[aD + 2] << 16) >> (7 & vD) & cD;
        const kD = (1 << ED) - 1,
          TD = cD - uD - 1,
          nD = mD & kD;
        if (nD < TD ? (vD += ED, mD = nD) : (vD += ED + 1, mD > kD && (mD -= TD)), eD[++SD] = --mD, -1 == mD ? (uD += mD, MD[--jD] = SD) : uD -= mD, !mD)
          do {
            const ED = vD >> 3;
            CD = (DD[ED] | DD[ED + 1] << 8) >> (7 & vD) & 3, vD += 2, SD += CD
          } while (3 == CD)
      }(SD > 255 || uD) && sD(0);
      let PD = 0;
      const ND = (ID >> 1) + (ID >> 3) + 3,
        GD = ID - 1;
      for (let ED = 0; ED <= SD; ++ED) {
        const DD = eD[ED];
        if (DD < 1) bD[ED] = -DD;
        else
          for (FD = 0; FD < DD; ++FD) {
            MD[PD] = ED;
            do {
              PD = PD + ND & GD
            } while (PD >= jD)
          }
      }
      for (PD && sD(0), FD = 0; FD < ID; ++FD) {
        const DD = bD[MD[FD]]++,
          ED = AD[FD] = nD - yD(DD);
        WD[FD] = (DD << ED) - ID
      }
      return [vD + 7 >> 3, {
        b: nD,
        s: MD,
        n: AD,
        t: WD
      }]
    },
    CD = SD(new aD([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    FD = SD(new aD([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    jD = SD(new aD([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    VD = (DD, ED) => {
      const aD = DD.length,
        cD = new kD(aD);
      for (let mD = 0; mD < aD; ++mD) cD[mD] = ED, ED += 1 << DD[mD];
      return cD
    },
    eD = new aD(new kD([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    bD = VD(eD, 0),
    WD = new aD(new kD([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    wD = VD(WD, 3),
    MD = (DD, ED, aD) => {
      const cD = DD.length,
        mD = ED.length,
        kD = DD[cD - 1],
        TD = (1 << aD.b) - 1,
        vD = -aD.b;
      kD || sD(0);
      let nD = 0,
        ID = aD.b,
        uD = (cD << 3) - 8 + yD(kD) - ID,
        SD = -1;
      for (; uD > vD && SD < mD;) {
        const cD = uD >> 3;
        nD = (nD << ID | (DD[cD] | DD[cD + 1] << 8 | DD[cD + 2] << 16) >> (7 & uD)) & TD, ED[++SD] = aD.s[nD], uD -= ID = aD.n[nD]
      }
      uD == vD && SD + 1 == mD || sD(0)
    },
    AD = (DD, ED, aD) => {
      let cD = 6;
      const mD = ED.length + 3 >> 2,
        kD = mD << 1,
        TD = mD + kD;
      MD(DD.subarray(cD, cD += DD[0] | DD[1] << 8), ED.subarray(0, mD), aD), MD(DD.subarray(cD, cD += DD[2] | DD[3] << 8), ED.subarray(mD, kD), aD), MD(DD.subarray(cD, cD += DD[4] | DD[5] << 8), ED.subarray(kD, TD), aD), MD(DD.subarray(cD), ED.subarray(TD), aD)
    },
    PD = (DD, ED, mD) => {
      let kD = ED.b;
      const nD = DD[kD],
        ID = nD >> 1 & 3;
      ED.l = 1 & nD;
      const uD = nD >> 3 | DD[kD + 1] << 5 | DD[kD + 2] << 13,
        VD = (kD += 3) + uD;
      if (1 == ID) {
        if (kD >= DD.length) return;
        return ED.b = kD + 1, mD ? (vD(mD, DD[kD], ED.y, ED.y += uD), mD) : vD(new aD(uD), DD[kD])
      }
      if (!(VD > DD.length)) {
        if (0 == ID) return ED.b = VD, mD ? (mD.set(DD.subarray(kD, VD), ED.y), ED.y += uD, mD) : TD(DD, kD, VD);
        if (2 == ID) {
          const nD = DD[kD],
            ID = 3 & nD,
            uD = nD >> 2 & 3;
          let PD = nD >> 4,
            ND = 0,
            GD = 0;
          ID < 2 ? 1 & uD ? PD |= DD[++kD] << 4 | (2 & uD && DD[++kD] << 12) : PD = nD >> 3 : (GD = uD, uD < 2 ? (PD |= (63 & DD[++kD]) << 4, ND = DD[kD] >> 6 | DD[++kD] << 2) : 2 == uD ? (PD |= DD[++kD] << 4 | (3 & DD[++kD]) << 12, ND = DD[kD] >> 2 | DD[++kD] << 6) : (PD |= DD[++kD] << 4 | (63 & DD[++kD]) << 12, ND = DD[kD] >> 6 | DD[++kD] << 2 | DD[++kD] << 10)), ++kD;
          let tD = mD ? mD.subarray(ED.y, ED.y + ED.m) : new aD(ED.m),
            KD = tD.length - PD;
          if (KD < 0 && sD(0), 0 == ID) tD.set(DD.subarray(kD, kD += PD), KD);
          else if (1 == ID) vD(tD, DD[kD++], KD);
          else {
            let mD = ED.h;
            if (2 == ID) {
              const TD = ((DD, ED) => {
                let mD = 0,
                  kD = -1;
                const TD = new aD(292),
                  nD = DD[ED],
                  ID = TD.subarray(0, 256),
                  uD = TD.subarray(256, 268),
                  CD = new cD(TD.buffer, 268);
                if (nD < 128) {
                  const [aD, cD] = SD(DD, ED + 1, 6), mD = aD << 3, TD = DD[ED += nD];
                  TD || sD(0);
                  let vD = 0,
                    uD = 0,
                    CD = cD.b,
                    FD = CD,
                    jD = (++ED << 3) - 8 + yD(TD);
                  for (; kD > 254 && sD(0), jD -= CD, !(jD < mD);) {
                    let ED = jD >> 3;
                    if (vD += (DD[ED] | DD[ED + 1] << 8) >> (7 & jD) & (1 << CD) - 1, ID[++kD] = cD.s[vD], jD -= FD, jD < mD) break;
                    ED = jD >> 3, uD += (DD[ED] | DD[ED + 1] << 8) >> (7 & jD) & (1 << FD) - 1, ID[++kD] = cD.s[uD], CD = cD.n[vD], vD = cD.t[vD], FD = cD.n[uD], uD = cD.t[uD]
                  }++kD > 255 && sD(0)
                } else {
                  for (kD = nD - 127; mD < kD; mD += 2) {
                    const aD = DD[++ED];
                    ID[mD] = aD >> 4, ID[mD + 1] = 15 & aD
                  }++ED
                }
                let FD = 0;
                for (mD = 0; mD < kD; ++mD) {
                  const DD = ID[mD];
                  DD > 11 && sD(0), FD += DD && 1 << DD - 1
                }
                const jD = yD(FD) + 1,
                  VD = 1 << jD,
                  eD = VD - FD;
                for (eD & eD - 1 && sD(0), ID[kD++] = yD(eD) + 1, mD = 0; mD < kD; ++mD) {
                  const DD = ID[mD];
                  ++uD[ID[mD] = DD && jD + 1 - DD]
                }
                const bD = new aD(VD << 1),
                  WD = bD.subarray(0, VD),
                  wD = bD.subarray(VD);
                for (CD[jD] = 0, mD = jD; mD > 0; --mD) {
                  const DD = CD[mD];
                  vD(wD, mD, DD, CD[mD - 1] = DD + uD[mD] * (1 << jD - mD))
                }
                for (CD[0] != VD && sD(0), mD = 0; mD < kD; ++mD) {
                  const DD = ID[mD];
                  if (DD) {
                    const ED = CD[DD];
                    vD(WD, mD, ED, CD[DD] = ED + (1 << jD - DD))
                  }
                }
                return [ED, {
                  n: wD,
                  b: jD,
                  s: WD
                }]
              })(DD, kD);
              ND += kD - (kD = TD[0]), ED.h = mD = TD[1]
            } else mD || sD(0);
            (GD ? AD : MD)(DD.subarray(kD, kD += ND), tD.subarray(KD), mD)
          }
          let HD = DD[kD++];
          if (HD) {
            255 == HD ? HD = 32512 + (DD[kD++] | DD[kD++] << 8) : HD > 127 && (HD = HD - 128 << 8 | DD[kD++]);
            const vD = DD[kD++];
            3 & vD && sD(0);
            const nD = [FD, jD, CD];
            for (let mD = 2; mD > -1; --mD) {
              const TD = vD >> 2 + (mD << 1) & 3;
              if (1 == TD) {
                const ED = new aD([0, 0, DD[kD++]]);
                nD[mD] = {
                  s: ED.subarray(2, 3),
                  n: ED.subarray(0, 1),
                  t: new cD(ED.buffer, 0, 1),
                  b: 0
                }
              } else 2 == TD ? [kD, nD[mD]] = SD(DD, kD, 9 - (1 & mD)) : 3 == TD && (ED.t || sD(0), nD[mD] = ED.t[mD])
            }
            const [ID, uD, MD] = ED.t = nD, AD = DD[VD - 1];
            AD || sD(0);
            let PD = (VD << 3) - 8 + yD(AD) - MD.b,
              ND = PD >> 3,
              GD = 0,
              QD = (DD[ND] | DD[ND + 1] << 8) >> (7 & PD) & (1 << MD.b) - 1;
            ND = (PD -= uD.b) >> 3;
            let rD = (DD[ND] | DD[ND + 1] << 8) >> (7 & PD) & (1 << uD.b) - 1;
            ND = (PD -= ID.b) >> 3;
            let qD = (DD[ND] | DD[ND + 1] << 8) >> (7 & PD) & (1 << ID.b) - 1;
            for (++HD; --HD;) {
              const aD = MD.s[QD],
                cD = MD.n[QD],
                mD = ID.s[qD],
                kD = ID.n[qD],
                TD = uD.s[rD],
                vD = uD.n[rD];
              ND = (PD -= TD) >> 3;
              const nD = 1 << TD;
              let yD = nD + ((DD[ND] | DD[ND + 1] << 8 | DD[ND + 2] << 16 | DD[ND + 3] << 24) >>> (7 & PD) & nD - 1);
              ND = (PD -= WD[mD]) >> 3;
              let SD = wD[mD] + ((DD[ND] | DD[ND + 1] << 8 | DD[ND + 2] << 16) >> (7 & PD) & (1 << WD[mD]) - 1);
              ND = (PD -= eD[aD]) >> 3;
              const CD = bD[aD] + ((DD[ND] | DD[ND + 1] << 8 | DD[ND + 2] << 16) >> (7 & PD) & (1 << eD[aD]) - 1);
              if ((PD < 0 || KD + CD > tD.length || GD + CD + SD > tD.length) && sD(0), ND = (PD -= cD) >> 3, QD = MD.t[QD] + ((DD[ND] | DD[ND + 1] << 8) >> (7 & PD) & (1 << cD) - 1), ND = (PD -= kD) >> 3, qD = ID.t[qD] + ((DD[ND] | DD[ND + 1] << 8) >> (7 & PD) & (1 << kD) - 1), ND = (PD -= vD) >> 3, rD = uD.t[rD] + ((DD[ND] | DD[ND + 1] << 8) >> (7 & PD) & (1 << vD) - 1), yD > 3) ED.o[2] = ED.o[1], ED.o[1] = ED.o[0], ED.o[0] = yD -= 3;
              else {
                const DD = yD - (0 != CD);
                DD ? (yD = 3 == DD ? ED.o[0] - 1 : ED.o[DD], DD > 1 && (ED.o[2] = ED.o[1]), ED.o[1] = ED.o[0], ED.o[0] = yD) : yD = ED.o[0]
              }
              for (let DD = 0; DD < CD; ++DD) tD[GD + DD] = tD[KD + DD];
              GD += CD, KD += CD;
              let FD = GD - yD;
              if (FD < 0) {
                let DD = -FD;
                const aD = ED.e + FD;
                aD < 0 && sD(4), DD > SD && (DD = SD);
                for (let cD = 0; cD < DD; ++cD) tD[GD + cD] = ED.w[aD + cD];
                GD += DD, SD -= DD, FD = 0
              }
              for (let DD = 0; DD < SD; ++DD) tD[GD + DD] = tD[FD + DD];
              GD += SD
            }
            if (GD != KD)
              for (; KD < tD.length;) tD[GD++] = tD[KD++];
            else GD = tD.length;
            mD ? ED.y += GD : tD = TD(tD, 0, GD)
          } else if (mD) {
            if (ED.y += PD, KD)
              for (let DD = 0; DD < PD; ++DD) tD[DD] = tD[KD + DD]
          } else KD && (tD = TD(tD, KD));
          return ED.b = VD, tD
        }
        sD(2)
      }
    };
  class ND {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(DD) {
      this.size = DD
    }
    push(DD) {
      if (this.done) return;
      if (this.parts.push(DD), this.held += DD.length, this.held < this.needed) return;
      const ED = ((DD, ED) => {
        if (1 == DD.length) return DD[0];
        const cD = new aD(ED);
        for (let aD = 0, mD = 0; aD < DD.length; ++aD) {
          const ED = DD[aD];
          cD.set(ED, mD), mD += ED.length
        }
        return cD
      })(this.parts, this.held);
      let cD = this.st;
      if (!cD) {
        const DD = uD(ED, new aD(0));
        "number" != typeof DD && DD.u === this.size || sD(0, `not a zstd frame of ${this.size} bytes`), cD = this.st = uD(ED, 1), cD.e = 0, this.output = cD.w
      }
      for (;;) {
        const DD = ED.length - cD.b;
        if (DD < 3) {
          this.needed = 3;
          break
        }
        const aD = ED[cD.b],
          mD = aD >> 1 & 3;
        3 == mD && sD(2);
        const kD = aD >> 3 | ED[cD.b + 1] << 5 | ED[cD.b + 2] << 13;
        kD > cD.m && sD(0), 0 == mD && cD.y + kD > cD.u && sD(0);
        const TD = 1 == mD ? 4 : 3 + kD;
        if (DD < TD) {
          this.needed = TD;
          break
        }
        if (PD(ED, cD, cD.w) || sD(5), cD.e = cD.y, (cD.y > cD.u || cD.l && cD.y != cD.u) && sD(0), cD.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = cD.y;
      const mD = ED.subarray(cD.b);
      this.parts = mD.length ? [mD] : [], this.held = mD.length, cD.b = 0
    }
  }
  class GD {
    post;
    href = "";
    Ty = null;
    given = 0;
    stopped = !1;
    constructor(DD) {
      this.post = DD
    }
    take(ED) {
      if (!this.stopped) try {
        this.answer(ED)
      } catch (aD) {
        this.stop(aD instanceof RangeError ? `out of memory decoding ${this.href}: ${DD(aD)}` : `${this.href} did not decode: ${DD(aD)}`)
      }
    }
    answer(DD) {
      if (null === this.Ty) {
        const [ED, aD] = DD;
        return this.href = ED, void(this.Ty = new ND(aD))
      }
      if (null === DD) return void this.stop(`${this.href} ended before its module did`);
      const ED = this.Ty;
      ED.push(DD);
      const {
        output: aD,
        decoded: cD
      } = ED;
      if (null !== aD && cD > this.given) {
        const DD = aD.slice(this.given, cD).buffer;
        this.given = cD, this.post(DD, [DD])
      }
      ED.done && this.stop(!0)
    }
    stop(DD) {
      this.stopped = !0, this.post(DD)
    }
  }
  const tD = globalThis.WorkerGlobalScope;
  if (void 0 !== tD && globalThis instanceof tD) {
    const DD = globalThis,
      ED = new GD((function(ED) {
        let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        DD.postMessage(ED, aD)
      }));
    DD.addEventListener("message", (DD => {
      let {
        data: aD
      } = DD;
      ED.take(aD)
    }))
  }
})();