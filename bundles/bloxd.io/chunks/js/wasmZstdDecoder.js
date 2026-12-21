(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var EE = __webpack_require__.u,
        mE = __webpack_require__.e,
        XE = {},
        uE = {};
      __webpack_require__.u = function(mE) {
        return EE(mE) + (XE.hasOwnProperty(mE) ? "?" + XE[mE] : "")
      }, __webpack_require__.e = function(OE) {
        return mE(OE).catch((function(mE) {
          var pE = uE.hasOwnProperty(OE) ? uE[OE] : 4;
          if (pE < 1) {
            var lE = EE(OE);
            if (mE.message = "Loading chunk " + OE + " failed after 4 retries.\n(" + lE + ")", mE.request = lE, XE[OE] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete uE[OE]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === mE.code) {
              var UE = __webpack_require__.miniCssF(OE);
              mE.message = mE.message.replace("Loading chunk", "Loading CSS chunk").replace(lE, UE), mE.request = UE, "function" === typeof reportError ? reportError(mE) : console.error(mE);
              var DE = [];
              return __webpack_require__.f.j(OE, DE), Promise.all(DE)
            }
            throw mE
          }
          return new Promise((function(EE) {
            var mE = 4 - pE + 1;
            setTimeout((function() {
              var mE = "cache-bust=" + Date.now();
              XE[OE] = mE, uE[OE] = pE - 1, EE(__webpack_require__.e(OE))
            }), function(EE) {
              return 500 * Math.pow(2, EE)
            }(mE))
          }))
        }))
      }
    }
  })();

  function EE(EE) {
    return EE instanceof Error ? EE.message : String(EE)
  }
  const mE = ArrayBuffer,
    XE = Uint8Array,
    uE = Uint16Array,
    OE = Int16Array,
    pE = Int32Array,
    lE = (EE, mE, uE) => {
      if (XE.prototype.slice) return XE.prototype.slice.call(EE, mE, uE);
      (null == mE || mE < 0) && (mE = 0), (null == uE || uE > EE.length) && (uE = EE.length);
      const OE = new XE(uE - mE);
      return OE.set(EE.subarray(mE, uE)), OE
    },
    UE = (EE, mE, uE, OE) => {
      if (XE.prototype.fill) return XE.prototype.fill.call(EE, mE, uE, OE);
      for ((null == uE || uE < 0) && (uE = 0), (null == OE || OE > EE.length) && (OE = EE.length); uE < OE; ++uE) EE[uE] = mE;
      return EE
    },
    DE = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    qE = (EE, mE, XE) => {
      const uE = new Error(mE || DE[EE]);
      if (uE.code = EE, Error.captureStackTrace && Error.captureStackTrace(uE, qE), !XE) throw uE;
      return uE
    },
    CE = (EE, mE, XE) => {
      let uE = 0,
        OE = 0;
      for (; uE < XE; ++uE) OE |= EE[mE++] << (uE << 3);
      return OE
    },
    IE = (EE, mE) => {
      const uE = EE[0] | EE[1] << 8 | EE[2] << 16;
      if (3126568 == uE && 253 == EE[3]) {
        const uE = EE[4],
          OE = uE >> 5 & 1,
          lE = uE >> 2 & 1,
          UE = 3 & uE,
          DE = uE >> 6;
        8 & uE && qE(0);
        let IE = 6 - OE;
        const cE = 3 == UE ? 4 : UE,
          LE = CE(EE, IE, cE);
        IE += cE;
        const ME = DE ? 1 << DE : OE,
          eE = CE(EE, IE, ME) + (1 == DE && 256);
        let AE = eE;
        if (!OE) {
          const mE = 1 << 10 + (EE[5] >> 3);
          AE = mE + (mE >> 3) * (7 & EE[5])
        }
        AE > 2145386496 && qE(1);
        const PE = new XE((1 == mE ? eE || AE : mE ? 0 : AE) + 12);
        return PE[0] = 1, PE[4] = 4, PE[8] = 8, {
          b: IE + ME,
          y: 0,
          l: 0,
          d: LE,
          w: mE && 1 != mE ? mE : PE.subarray(12),
          e: AE,
          o: new pE(PE.buffer, 0, 3),
          u: eE,
          c: lE,
          m: Math.min(131072, AE)
        }
      }
      if (25481893 == (uE >> 4 | EE[3] << 20)) return 8 + (((OE = EE)[lE = 4] | OE[lE + 1] << 8 | OE[lE + 2] << 16 | OE[lE + 3] << 24) >>> 0);
      var OE, lE;
      qE(0)
    },
    cE = EE => {
      let mE = 0;
      for (; 1 << mE <= EE; ++mE);
      return mE - 1
    },
    LE = (EE, pE, lE) => {
      let UE = 4 + (pE << 3);
      const DE = 5 + (15 & EE[pE]);
      DE > lE && qE(3);
      const CE = 1 << DE;
      let IE = CE,
        LE = -1,
        ME = -1,
        eE = -1,
        AE = CE;
      const PE = new mE(512 + (CE << 2)),
        oE = new OE(PE, 0, 256),
        JE = new uE(PE, 0, 256),
        TE = new uE(PE, 512, CE),
        yE = 512 + (CE << 1),
        bE = new XE(PE, yE, CE),
        HE = new XE(PE, yE + CE);
      for (; LE < 255 && IE > 0;) {
        const mE = cE(IE + 1),
          XE = UE >> 3,
          uE = (1 << mE + 1) - 1;
        let OE = (EE[XE] | EE[XE + 1] << 8 | EE[XE + 2] << 16) >> (7 & UE) & uE;
        const pE = (1 << mE) - 1,
          lE = uE - IE - 1,
          DE = OE & pE;
        if (DE < lE ? (UE += mE, OE = DE) : (UE += mE + 1, OE > pE && (OE -= lE)), oE[++LE] = --OE, -1 == OE ? (IE += OE, bE[--AE] = LE) : IE -= OE, !OE)
          do {
            const mE = UE >> 3;
            ME = (EE[mE] | EE[mE + 1] << 8) >> (7 & UE) & 3, UE += 2, LE += ME
          } while (3 == ME)
      }(LE > 255 || IE) && qE(0);
      let hE = 0;
      const jE = (CE >> 1) + (CE >> 3) + 3,
        zE = CE - 1;
      for (let mE = 0; mE <= LE; ++mE) {
        const EE = oE[mE];
        if (EE < 1) JE[mE] = -EE;
        else
          for (eE = 0; eE < EE; ++eE) {
            bE[hE] = mE;
            do {
              hE = hE + jE & zE
            } while (hE >= AE)
          }
      }
      for (hE && qE(0), eE = 0; eE < CE; ++eE) {
        const EE = JE[bE[eE]]++,
          mE = HE[eE] = DE - cE(EE);
        TE[eE] = (EE << mE) - CE
      }
      return [UE + 7 >> 3, {
        b: DE,
        s: bE,
        n: HE,
        t: TE
      }]
    },
    ME = LE(new XE([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    eE = LE(new XE([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    AE = LE(new XE([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    PE = (EE, mE) => {
      const XE = EE.length,
        uE = new pE(XE);
      for (let OE = 0; OE < XE; ++OE) uE[OE] = mE, mE += 1 << EE[OE];
      return uE
    },
    oE = new XE(new pE([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    JE = PE(oE, 0),
    TE = new XE(new pE([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    yE = PE(TE, 3),
    bE = (EE, mE, XE) => {
      const uE = EE.length,
        OE = mE.length,
        pE = EE[uE - 1],
        lE = (1 << XE.b) - 1,
        UE = -XE.b;
      pE || qE(0);
      let DE = 0,
        CE = XE.b,
        IE = (uE << 3) - 8 + cE(pE) - CE,
        LE = -1;
      for (; IE > UE && LE < OE;) {
        const uE = IE >> 3;
        DE = (DE << CE | (EE[uE] | EE[uE + 1] << 8 | EE[uE + 2] << 16) >> (7 & IE)) & lE, mE[++LE] = XE.s[DE], IE -= CE = XE.n[DE]
      }
      IE == UE && LE + 1 == OE || qE(0)
    },
    HE = (EE, mE, XE) => {
      let uE = 6;
      const OE = mE.length + 3 >> 2,
        pE = OE << 1,
        lE = OE + pE;
      bE(EE.subarray(uE, uE += EE[0] | EE[1] << 8), mE.subarray(0, OE), XE), bE(EE.subarray(uE, uE += EE[2] | EE[3] << 8), mE.subarray(OE, pE), XE), bE(EE.subarray(uE, uE += EE[4] | EE[5] << 8), mE.subarray(pE, lE), XE), bE(EE.subarray(uE), mE.subarray(lE), XE)
    },
    hE = (EE, mE, OE) => {
      let pE = mE.b;
      const DE = EE[pE],
        CE = DE >> 1 & 3;
      mE.l = 1 & DE;
      const IE = DE >> 3 | EE[pE + 1] << 5 | EE[pE + 2] << 13,
        PE = (pE += 3) + IE;
      if (1 == CE) {
        if (pE >= EE.length) return;
        return mE.b = pE + 1, OE ? (UE(OE, EE[pE], mE.y, mE.y += IE), OE) : UE(new XE(IE), EE[pE])
      }
      if (!(PE > EE.length)) {
        if (0 == CE) return mE.b = PE, OE ? (OE.set(EE.subarray(pE, PE), mE.y), mE.y += IE, OE) : lE(EE, pE, PE);
        if (2 == CE) {
          const DE = EE[pE],
            CE = 3 & DE,
            IE = DE >> 2 & 3;
          let hE = DE >> 4,
            jE = 0,
            zE = 0;
          CE < 2 ? 1 & IE ? hE |= EE[++pE] << 4 | (2 & IE && EE[++pE] << 12) : hE = DE >> 3 : (zE = IE, IE < 2 ? (hE |= (63 & EE[++pE]) << 4, jE = EE[pE] >> 6 | EE[++pE] << 2) : 2 == IE ? (hE |= EE[++pE] << 4 | (3 & EE[++pE]) << 12, jE = EE[pE] >> 2 | EE[++pE] << 6) : (hE |= EE[++pE] << 4 | (63 & EE[++pE]) << 12, jE = EE[pE] >> 6 | EE[++pE] << 2 | EE[++pE] << 10)), ++pE;
          let QE = OE ? OE.subarray(mE.y, mE.y + mE.m) : new XE(mE.m),
            SE = QE.length - hE;
          if (SE < 0 && qE(0), 0 == CE) QE.set(EE.subarray(pE, pE += hE), SE);
          else if (1 == CE) UE(QE, EE[pE++], SE);
          else {
            let OE = mE.h;
            if (2 == CE) {
              const lE = ((EE, mE) => {
                let OE = 0,
                  pE = -1;
                const lE = new XE(292),
                  DE = EE[mE],
                  CE = lE.subarray(0, 256),
                  IE = lE.subarray(256, 268),
                  ME = new uE(lE.buffer, 268);
                if (DE < 128) {
                  const [XE, uE] = LE(EE, mE + 1, 6), OE = XE << 3, lE = EE[mE += DE];
                  lE || qE(0);
                  let UE = 0,
                    IE = 0,
                    ME = uE.b,
                    eE = ME,
                    AE = (++mE << 3) - 8 + cE(lE);
                  for (; pE > 254 && qE(0), AE -= ME, !(AE < OE);) {
                    let mE = AE >> 3;
                    if (UE += (EE[mE] | EE[mE + 1] << 8) >> (7 & AE) & (1 << ME) - 1, CE[++pE] = uE.s[UE], AE -= eE, AE < OE) break;
                    mE = AE >> 3, IE += (EE[mE] | EE[mE + 1] << 8) >> (7 & AE) & (1 << eE) - 1, CE[++pE] = uE.s[IE], ME = uE.n[UE], UE = uE.t[UE], eE = uE.n[IE], IE = uE.t[IE]
                  }++pE > 255 && qE(0)
                } else {
                  for (pE = DE - 127; OE < pE; OE += 2) {
                    const XE = EE[++mE];
                    CE[OE] = XE >> 4, CE[OE + 1] = 15 & XE
                  }++mE
                }
                let eE = 0;
                for (OE = 0; OE < pE; ++OE) {
                  const EE = CE[OE];
                  EE > 11 && qE(0), eE += EE && 1 << EE - 1
                }
                const AE = cE(eE) + 1,
                  PE = 1 << AE,
                  oE = PE - eE;
                for (oE & oE - 1 && qE(0), CE[pE++] = cE(oE) + 1, OE = 0; OE < pE; ++OE) {
                  const EE = CE[OE];
                  ++IE[CE[OE] = EE && AE + 1 - EE]
                }
                const JE = new XE(PE << 1),
                  TE = JE.subarray(0, PE),
                  yE = JE.subarray(PE);
                for (ME[AE] = 0, OE = AE; OE > 0; --OE) {
                  const EE = ME[OE];
                  UE(yE, OE, EE, ME[OE - 1] = EE + IE[OE] * (1 << AE - OE))
                }
                for (ME[0] != PE && qE(0), OE = 0; OE < pE; ++OE) {
                  const EE = CE[OE];
                  if (EE) {
                    const mE = ME[EE];
                    UE(TE, OE, mE, ME[EE] = mE + (1 << AE - EE))
                  }
                }
                return [mE, {
                  n: yE,
                  b: AE,
                  s: TE
                }]
              })(EE, pE);
              jE += pE - (pE = lE[0]), mE.h = OE = lE[1]
            } else OE || qE(0);
            (zE ? HE : bE)(EE.subarray(pE, pE += jE), QE.subarray(SE), OE)
          }
          let iE = EE[pE++];
          if (iE) {
            255 == iE ? iE = 32512 + (EE[pE++] | EE[pE++] << 8) : iE > 127 && (iE = iE - 128 << 8 | EE[pE++]);
            const UE = EE[pE++];
            3 & UE && qE(0);
            const DE = [eE, AE, ME];
            for (let OE = 2; OE > -1; --OE) {
              const lE = UE >> 2 + (OE << 1) & 3;
              if (1 == lE) {
                const mE = new XE([0, 0, EE[pE++]]);
                DE[OE] = {
                  s: mE.subarray(2, 3),
                  n: mE.subarray(0, 1),
                  t: new uE(mE.buffer, 0, 1),
                  b: 0
                }
              } else 2 == lE ? [pE, DE[OE]] = LE(EE, pE, 9 - (1 & OE)) : 3 == lE && (mE.t || qE(0), DE[OE] = mE.t[OE])
            }
            const [CE, IE, bE] = mE.t = DE, HE = EE[PE - 1];
            HE || qE(0);
            let hE = (PE << 3) - 8 + cE(HE) - bE.b,
              jE = hE >> 3,
              zE = 0,
              sE = (EE[jE] | EE[jE + 1] << 8) >> (7 & hE) & (1 << bE.b) - 1;
            jE = (hE -= IE.b) >> 3;
            let RE = (EE[jE] | EE[jE + 1] << 8) >> (7 & hE) & (1 << IE.b) - 1;
            jE = (hE -= CE.b) >> 3;
            let BE = (EE[jE] | EE[jE + 1] << 8) >> (7 & hE) & (1 << CE.b) - 1;
            for (++iE; --iE;) {
              const XE = bE.s[sE],
                uE = bE.n[sE],
                OE = CE.s[BE],
                pE = CE.n[BE],
                lE = IE.s[RE],
                UE = IE.n[RE];
              jE = (hE -= lE) >> 3;
              const DE = 1 << lE;
              let cE = DE + ((EE[jE] | EE[jE + 1] << 8 | EE[jE + 2] << 16 | EE[jE + 3] << 24) >>> (7 & hE) & DE - 1);
              jE = (hE -= TE[OE]) >> 3;
              let LE = yE[OE] + ((EE[jE] | EE[jE + 1] << 8 | EE[jE + 2] << 16) >> (7 & hE) & (1 << TE[OE]) - 1);
              jE = (hE -= oE[XE]) >> 3;
              const ME = JE[XE] + ((EE[jE] | EE[jE + 1] << 8 | EE[jE + 2] << 16) >> (7 & hE) & (1 << oE[XE]) - 1);
              if ((hE < 0 || SE + ME > QE.length || zE + ME + LE > QE.length) && qE(0), jE = (hE -= uE) >> 3, sE = bE.t[sE] + ((EE[jE] | EE[jE + 1] << 8) >> (7 & hE) & (1 << uE) - 1), jE = (hE -= pE) >> 3, BE = CE.t[BE] + ((EE[jE] | EE[jE + 1] << 8) >> (7 & hE) & (1 << pE) - 1), jE = (hE -= UE) >> 3, RE = IE.t[RE] + ((EE[jE] | EE[jE + 1] << 8) >> (7 & hE) & (1 << UE) - 1), cE > 3) mE.o[2] = mE.o[1], mE.o[1] = mE.o[0], mE.o[0] = cE -= 3;
              else {
                const EE = cE - (0 != ME);
                EE ? (cE = 3 == EE ? mE.o[0] - 1 : mE.o[EE], EE > 1 && (mE.o[2] = mE.o[1]), mE.o[1] = mE.o[0], mE.o[0] = cE) : cE = mE.o[0]
              }
              for (let EE = 0; EE < ME; ++EE) QE[zE + EE] = QE[SE + EE];
              zE += ME, SE += ME;
              let eE = zE - cE;
              if (eE < 0) {
                let EE = -eE;
                const XE = mE.e + eE;
                XE < 0 && qE(4), EE > LE && (EE = LE);
                for (let uE = 0; uE < EE; ++uE) QE[zE + uE] = mE.w[XE + uE];
                zE += EE, LE -= EE, eE = 0
              }
              for (let EE = 0; EE < LE; ++EE) QE[zE + EE] = QE[eE + EE];
              zE += LE
            }
            if (zE != SE)
              for (; SE < QE.length;) QE[zE++] = QE[SE++];
            else zE = QE.length;
            OE ? mE.y += zE : QE = lE(QE, 0, zE)
          } else if (OE) {
            if (mE.y += hE, SE)
              for (let EE = 0; EE < hE; ++EE) QE[EE] = QE[SE + EE]
          } else SE && (QE = lE(QE, SE));
          return mE.b = PE, QE
        }
        qE(2)
      }
    };
  class jE {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(EE) {
      this.size = EE
    }
    push(EE) {
      if (this.done) return;
      if (this.parts.push(EE), this.held += EE.length, this.held < this.needed) return;
      const mE = ((EE, mE) => {
        if (1 == EE.length) return EE[0];
        const uE = new XE(mE);
        for (let XE = 0, OE = 0; XE < EE.length; ++XE) {
          const mE = EE[XE];
          uE.set(mE, OE), OE += mE.length
        }
        return uE
      })(this.parts, this.held);
      let uE = this.st;
      if (!uE) {
        const EE = IE(mE, new XE(0));
        "number" != typeof EE && EE.u === this.size || qE(0, `not a zstd frame of ${this.size} bytes`), uE = this.st = IE(mE, 1), uE.e = 0, this.output = uE.w
      }
      for (;;) {
        const EE = mE.length - uE.b;
        if (EE < 3) {
          this.needed = 3;
          break
        }
        const XE = mE[uE.b],
          OE = XE >> 1 & 3;
        3 == OE && qE(2);
        const pE = XE >> 3 | mE[uE.b + 1] << 5 | mE[uE.b + 2] << 13;
        pE > uE.m && qE(0), 0 == OE && uE.y + pE > uE.u && qE(0);
        const lE = 1 == OE ? 4 : 3 + pE;
        if (EE < lE) {
          this.needed = lE;
          break
        }
        if (hE(mE, uE, uE.w) || qE(5), uE.e = uE.y, (uE.y > uE.u || uE.l && uE.y != uE.u) && qE(0), uE.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = uE.y;
      const OE = mE.subarray(uE.b);
      this.parts = OE.length ? [OE] : [], this.held = OE.length, uE.b = 0
    }
  }
  class zE {
    post;
    href = "";
    oI = null;
    given = 0;
    stopped = !1;
    constructor(EE) {
      this.post = EE
    }
    take(mE) {
      if (!this.stopped) try {
        this.answer(mE)
      } catch (XE) {
        this.stop(XE instanceof RangeError ? `out of memory decoding ${this.href}: ${EE(XE)}` : `${this.href} did not decode: ${EE(XE)}`)
      }
    }
    answer(EE) {
      if (null === this.oI) {
        const [mE, XE] = EE;
        return this.href = mE, void(this.oI = new jE(XE))
      }
      if (null === EE) return void this.stop(`${this.href} ended before its module did`);
      const mE = this.oI;
      mE.push(EE);
      const {
        output: XE,
        decoded: uE
      } = mE;
      if (null !== XE && uE > this.given) {
        const EE = XE.slice(this.given, uE).buffer;
        this.given = uE, this.post(EE, [EE])
      }
      mE.done && this.stop(!0)
    }
    stop(EE) {
      this.stopped = !0, this.post(EE)
    }
  }
  const QE = globalThis.WorkerGlobalScope;
  if (void 0 !== QE && globalThis instanceof QE) {
    const EE = globalThis,
      mE = new zE((function(mE) {
        let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        EE.postMessage(mE, XE)
      }));
    EE.addEventListener("message", (EE => {
      let {
        data: XE
      } = EE;
      mE.take(XE)
    }))
  }
})();