(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var CC = __webpack_require__.u,
        FC = __webpack_require__.e,
        zC = {},
        IC = {},
        wC = function(CC) {
          return 500 * Math.pow(2, CC) * (.75 + .5 * Math.random())
        },
        cC = function(CC) {
          return (403 === CC.status || 429 === CC.status || CC.status >= 500) && CC.headers.has("cf-ray")
        },
        gC = __webpack_require__.miniCssF;
      gC && (__webpack_require__.miniCssF = function(CC) {
        return gC(CC) + (zC.hasOwnProperty(CC) ? "?" + zC[CC] : "")
      });
      var yC = {},
        kC = [],
        GC = null,
        vC = 0;

      function nC() {
        return "cache-bust=" + (vC = Math.max(Date.now(), vC + 1))
      }
      var pC = {};

      function MC(CC) {
        var FC = "cache-bust=" + Math.floor(Date.now() / 3e4);
        return pC[CC] === FC ? nC() : (pC[CC] = FC, FC)
      }

      function NC(CC) {
        return new Promise((function(FC) {
          setTimeout(FC, CC)
        }))
      }

      function iC(CC) {
        var FC = fetch(__webpack_require__.p + CC + "?" + nC(), {
          method: "HEAD",
          cache: "no-store"
        }).then((function(CC) {
          return cC(CC) ? "refused" : CC.ok ? "served" : 404 === CC.status ? "gone" : "answered " + CC.status
        }), (function() {
          return "unanswered"
        }));
        return Promise.race([FC, NC(1e4).then((function() {
          return "unanswered"
        }))])
      }

      function tC(CC) {
        if (kC.push(CC), !GC) {
          var FC = Date.now(),
            zC = 0,
            IC = 0,
            wC = function() {
              var CC = Date.now() - FC;
              return NC(Math.min(Math.max(CC / 2, 5e3), 3e4) * (.75 + .5 * Math.random())).then((function() {
                return iC(kC[zC++ % kC.length])
              })).then((function(CC) {
                return IC = "unanswered" === CC ? IC + 1 : 0, ("refused" === CC || 1 === IC) && Date.now() - FC < 3e5 ? wC() : (kC = [], GC = null, CC)
              }))
            };
          GC = wC()
        }
        return GC
      }

      function JC(CC, FC) {
        var zC = [];
        return __webpack_require__.f[CC] && __webpack_require__.f[CC](FC, zC), Promise.all(zC)
      }

      function fC(FC, IC, wC) {
        var cC = FC + IC;
        if (yC[cC]) return yC[cC];
        var kC = "miniCss" === FC,
          GC = Date.now(),
          vC = 0,
          pC = !1,
          fC = function(wC) {
            var yC = kC ? gC(IC) : CC(IC);
            return iC(yC).then((function(CC) {
              var gC = ("refused" === CC || pC && "unanswered" === CC) && Date.now() - GC < 3e5;
              if (!gC && !("served" === CC && vC++ < 2)) throw wC.message = "Loading " + (kC ? "CSS " : "") + "chunk " + IC + " failed after 4 retries.\n(" + yC + ") " + CC, wC.request = yC, zC[IC] = nC(), wC;
              gC && (vC = 0, self.refusedChunks = (self.refusedChunks || 0) + (kC ? 0 : 1));
              var iC = GC + 3e5 - Date.now();
              return (gC ? Promise.race([tC(yC), NC(iC)]) : Promise.resolve()).then((function(CC) {
                return gC && (pC = "unanswered" !== CC), NC(1e3 + 2e3 * Math.random())
              })).then((function() {
                return gC && !kC && self.refusedChunks--, zC[IC] = MC(cC), JC(FC, IC).catch(fC)
              }))
            }))
          },
          UC = function() {
            delete yC[cC]
          };
        return yC[cC] = (wC ? Promise.reject(wC) : JC(FC, IC)).catch(fC), yC[cC].then(UC, UC), yC[cC]
      }

      function UC(CC, FC) {
        zC[CC] = nC(), setTimeout((function() {
          delete IC[CC]
        }), 0);
        var wC = "CSS_CHUNK_LOAD_FAILED" === FC.code,
          cC = fC("j", CC, wC ? void 0 : FC);
        return fC("miniCss", CC, wC ? FC : void 0).catch((function(CC) {
          cC.then((function() {
            "function" === typeof reportError ? reportError(CC) : console.error(CC)
          }), (function() {}))
        })), cC
      }
      __webpack_require__.u = function(FC) {
        return CC(FC) + (zC.hasOwnProperty(FC) ? "?" + zC[FC] : "")
      }, __webpack_require__.e = function(cC) {
        return FC(cC).catch((function(FC) {
          var gC = IC.hasOwnProperty(cC) ? IC[cC] : 4;
          if (gC < 1) {
            var yC = CC(cC);
            return FC.message = "Loading chunk " + cC + " failed after 4 retries.\n(" + yC + ")", FC.request = yC, UC(cC, FC)
          }
          return new Promise((function(CC) {
            var FC = 4 - gC + 1;
            setTimeout((function() {
              var FC = nC();
              zC[cC] = FC, IC[cC] = gC - 1, CC(__webpack_require__.e(cC))
            }), wC(FC))
          }))
        }))
      }
    }
  })();

  function CC(CC) {
    return CC instanceof Error ? CC.message : String(CC)
  }
  const FC = ArrayBuffer,
    zC = Uint8Array,
    IC = Uint16Array,
    wC = Int16Array,
    cC = Int32Array,
    gC = (CC, FC, IC) => {
      if (zC.prototype.slice) return zC.prototype.slice.call(CC, FC, IC);
      (null == FC || FC < 0) && (FC = 0), (null == IC || IC > CC.length) && (IC = CC.length);
      const wC = new zC(IC - FC);
      return wC.set(CC.subarray(FC, IC)), wC
    },
    yC = (CC, FC, IC, wC) => {
      if (zC.prototype.fill) return zC.prototype.fill.call(CC, FC, IC, wC);
      for ((null == IC || IC < 0) && (IC = 0), (null == wC || wC > CC.length) && (wC = CC.length); IC < wC; ++IC) CC[IC] = FC;
      return CC
    },
    kC = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    GC = (CC, FC, zC) => {
      const IC = new Error(FC || kC[CC]);
      if (IC.code = CC, Error.captureStackTrace && Error.captureStackTrace(IC, GC), !zC) throw IC;
      return IC
    },
    vC = (CC, FC, zC) => {
      let IC = 0,
        wC = 0;
      for (; IC < zC; ++IC) wC |= CC[FC++] << (IC << 3);
      return wC
    },
    pC = (CC, FC) => {
      const IC = CC[0] | CC[1] << 8 | CC[2] << 16;
      if (3126568 == IC && 253 == CC[3]) {
        const IC = CC[4],
          wC = IC >> 5 & 1,
          gC = IC >> 2 & 1,
          yC = 3 & IC,
          kC = IC >> 6;
        8 & IC && GC(0);
        let pC = 6 - wC;
        const nC = 3 == yC ? 4 : yC,
          MC = vC(CC, pC, nC);
        pC += nC;
        const NC = kC ? 1 << kC : wC,
          iC = vC(CC, pC, NC) + (1 == kC && 256);
        let tC = iC;
        if (!wC) {
          const FC = 1 << 10 + (CC[5] >> 3);
          tC = FC + (FC >> 3) * (7 & CC[5])
        }
        tC > 2145386496 && GC(1);
        const JC = new zC((1 == FC ? iC || tC : FC ? 0 : tC) + 12);
        return JC[0] = 1, JC[4] = 4, JC[8] = 8, {
          b: pC + NC,
          y: 0,
          l: 0,
          d: MC,
          w: FC && 1 != FC ? FC : JC.subarray(12),
          e: tC,
          o: new cC(JC.buffer, 0, 3),
          u: iC,
          c: gC,
          m: Math.min(131072, tC)
        }
      }
      if (25481893 == (IC >> 4 | CC[3] << 20)) return 8 + (((wC = CC)[gC = 4] | wC[gC + 1] << 8 | wC[gC + 2] << 16 | wC[gC + 3] << 24) >>> 0);
      var wC, gC;
      GC(0)
    },
    nC = CC => {
      let FC = 0;
      for (; 1 << FC <= CC; ++FC);
      return FC - 1
    },
    MC = (CC, cC, gC) => {
      let yC = 4 + (cC << 3);
      const kC = 5 + (15 & CC[cC]);
      kC > gC && GC(3);
      const vC = 1 << kC;
      let pC = vC,
        MC = -1,
        NC = -1,
        iC = -1,
        tC = vC;
      const JC = new FC(512 + (vC << 2)),
        fC = new wC(JC, 0, 256),
        UC = new IC(JC, 0, 256),
        SC = new IC(JC, 512, vC),
        PC = 512 + (vC << 1),
        WC = new zC(JC, PC, vC),
        VC = new zC(JC, PC + vC);
      for (; MC < 255 && pC > 0;) {
        const FC = nC(pC + 1),
          zC = yC >> 3,
          IC = (1 << FC + 1) - 1;
        let wC = (CC[zC] | CC[zC + 1] << 8 | CC[zC + 2] << 16) >> (7 & yC) & IC;
        const cC = (1 << FC) - 1,
          gC = IC - pC - 1,
          kC = wC & cC;
        if (kC < gC ? (yC += FC, wC = kC) : (yC += FC + 1, wC > cC && (wC -= gC)), fC[++MC] = --wC, -1 == wC ? (pC += wC, WC[--tC] = MC) : pC -= wC, !wC)
          do {
            const FC = yC >> 3;
            NC = (CC[FC] | CC[FC + 1] << 8) >> (7 & yC) & 3, yC += 2, MC += NC
          } while (3 == NC)
      }(MC > 255 || pC) && GC(0);
      let aC = 0;
      const HC = (vC >> 1) + (vC >> 3) + 3,
        RC = vC - 1;
      for (let FC = 0; FC <= MC; ++FC) {
        const CC = fC[FC];
        if (CC < 1) UC[FC] = -CC;
        else
          for (iC = 0; iC < CC; ++iC) {
            WC[aC] = FC;
            do {
              aC = aC + HC & RC
            } while (aC >= tC)
          }
      }
      for (aC && GC(0), iC = 0; iC < vC; ++iC) {
        const CC = UC[WC[iC]]++,
          FC = VC[iC] = kC - nC(CC);
        SC[iC] = (CC << FC) - vC
      }
      return [yC + 7 >> 3, {
        b: kC,
        s: WC,
        n: VC,
        t: SC
      }]
    },
    NC = (CC, FC) => {
      let wC = 0,
        cC = -1;
      const gC = new zC(292),
        kC = CC[FC],
        vC = gC.subarray(0, 256),
        pC = gC.subarray(256, 268),
        NC = new IC(gC.buffer, 268);
      if (kC < 128) {
        const [zC, IC] = MC(CC, FC + 1, 6), wC = zC << 3, gC = CC[FC += kC];
        gC || GC(0);
        let yC = 0,
          pC = 0,
          NC = IC.b,
          iC = NC,
          tC = (++FC << 3) - 8 + nC(gC);
        for (; cC > 254 && GC(0), tC -= NC, !(tC < wC);) {
          let FC = tC >> 3;
          if (yC += (CC[FC] | CC[FC + 1] << 8) >> (7 & tC) & (1 << NC) - 1, vC[++cC] = IC.s[yC], tC -= iC, tC < wC) break;
          FC = tC >> 3, pC += (CC[FC] | CC[FC + 1] << 8) >> (7 & tC) & (1 << iC) - 1, vC[++cC] = IC.s[pC], NC = IC.n[yC], yC = IC.t[yC], iC = IC.n[pC], pC = IC.t[pC]
        }++cC > 255 && GC(0)
      } else {
        for (cC = kC - 127; wC < cC; wC += 2) {
          const zC = CC[++FC];
          vC[wC] = zC >> 4, vC[wC + 1] = 15 & zC
        }++FC
      }
      let iC = 0;
      for (wC = 0; wC < cC; ++wC) {
        const CC = vC[wC];
        CC > 11 && GC(0), iC += CC && 1 << CC - 1
      }
      const tC = nC(iC) + 1,
        JC = 1 << tC,
        fC = JC - iC;
      for (fC & fC - 1 && GC(0), vC[cC++] = nC(fC) + 1, wC = 0; wC < cC; ++wC) {
        const CC = vC[wC];
        ++pC[vC[wC] = CC && tC + 1 - CC]
      }
      const UC = new zC(JC << 1),
        SC = UC.subarray(0, JC),
        PC = UC.subarray(JC);
      for (NC[tC] = 0, wC = tC; wC > 0; --wC) {
        const CC = NC[wC];
        yC(PC, wC, CC, NC[wC - 1] = CC + pC[wC] * (1 << tC - wC))
      }
      for (NC[0] != JC && GC(0), wC = 0; wC < cC; ++wC) {
        const CC = vC[wC];
        if (CC) {
          const FC = NC[CC];
          yC(SC, wC, FC, NC[CC] = FC + (1 << tC - CC))
        }
      }
      return [FC, {
        n: PC,
        b: tC,
        s: SC
      }]
    },
    iC = MC(new zC([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    tC = MC(new zC([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    JC = MC(new zC([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    fC = (CC, FC) => {
      const zC = CC.length,
        IC = new cC(zC);
      for (let wC = 0; wC < zC; ++wC) IC[wC] = FC, FC += 1 << CC[wC];
      return IC
    },
    UC = new zC(new cC([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    SC = fC(UC, 0),
    PC = new zC(new cC([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    WC = fC(PC, 3),
    VC = (CC, FC, zC) => {
      const IC = CC.length,
        wC = FC.length,
        cC = CC[IC - 1],
        gC = (1 << zC.b) - 1,
        yC = -zC.b;
      cC || GC(0);
      let kC = 0,
        vC = zC.b,
        pC = (IC << 3) - 8 + nC(cC) - vC,
        MC = -1;
      for (; pC > yC && MC < wC;) {
        const IC = pC >> 3;
        kC = (kC << vC | (CC[IC] | CC[IC + 1] << 8 | CC[IC + 2] << 16) >> (7 & pC)) & gC, FC[++MC] = zC.s[kC], pC -= vC = zC.n[kC]
      }
      pC == yC && MC + 1 == wC || GC(0)
    },
    aC = (CC, FC, zC) => {
      let IC = 6;
      const wC = FC.length + 3 >> 2,
        cC = wC << 1,
        gC = wC + cC;
      VC(CC.subarray(IC, IC += CC[0] | CC[1] << 8), FC.subarray(0, wC), zC), VC(CC.subarray(IC, IC += CC[2] | CC[3] << 8), FC.subarray(wC, cC), zC), VC(CC.subarray(IC, IC += CC[4] | CC[5] << 8), FC.subarray(cC, gC), zC), VC(CC.subarray(IC), FC.subarray(gC), zC)
    },
    HC = (CC, FC, wC) => {
      let cC = FC.b;
      const kC = CC[cC],
        vC = kC >> 1 & 3;
      FC.l = 1 & kC;
      const pC = kC >> 3 | CC[cC + 1] << 5 | CC[cC + 2] << 13,
        fC = (cC += 3) + pC;
      if (1 == vC) {
        if (cC >= CC.length) return;
        return FC.b = cC + 1, wC ? (yC(wC, CC[cC], FC.y, FC.y += pC), wC) : yC(new zC(pC), CC[cC])
      }
      if (!(fC > CC.length)) {
        if (0 == vC) return FC.b = fC, wC ? (wC.set(CC.subarray(cC, fC), FC.y), FC.y += pC, wC) : gC(CC, cC, fC);
        if (2 == vC) {
          const kC = CC[cC],
            vC = 3 & kC,
            pC = kC >> 2 & 3;
          let HC = kC >> 4,
            RC = 0,
            OC = 0;
          vC < 2 ? 1 & pC ? HC |= CC[++cC] << 4 | (2 & pC && CC[++cC] << 12) : HC = kC >> 3 : (OC = pC, pC < 2 ? (HC |= (63 & CC[++cC]) << 4, RC = CC[cC] >> 6 | CC[++cC] << 2) : 2 == pC ? (HC |= CC[++cC] << 4 | (3 & CC[++cC]) << 12, RC = CC[cC] >> 2 | CC[++cC] << 6) : (HC |= CC[++cC] << 4 | (63 & CC[++cC]) << 12, RC = CC[cC] >> 6 | CC[++cC] << 2 | CC[++cC] << 10)), ++cC;
          let bC = wC ? wC.subarray(FC.y, FC.y + FC.m) : new zC(FC.m),
            xC = bC.length - HC;
          if (xC < 0 && GC(0), 0 == vC) bC.set(CC.subarray(cC, cC += HC), xC);
          else if (1 == vC) yC(bC, CC[cC++], xC);
          else {
            let zC = FC.h;
            if (2 == vC) {
              const IC = NC(CC, cC);
              RC += cC - (cC = IC[0]), FC.h = zC = IC[1]
            } else zC || GC(0);
            (OC ? aC : VC)(CC.subarray(cC, cC += RC), bC.subarray(xC), zC)
          }
          let ZC = CC[cC++];
          if (ZC) {
            255 == ZC ? ZC = 32512 + (CC[cC++] | CC[cC++] << 8) : ZC > 127 && (ZC = ZC - 128 << 8 | CC[cC++]);
            const yC = CC[cC++];
            3 & yC && GC(0);
            const kC = [tC, JC, iC];
            for (let wC = 2; wC > -1; --wC) {
              const gC = yC >> 2 + (wC << 1) & 3;
              if (1 == gC) {
                const FC = new zC([0, 0, CC[cC++]]);
                kC[wC] = {
                  s: FC.subarray(2, 3),
                  n: FC.subarray(0, 1),
                  t: new IC(FC.buffer, 0, 1),
                  b: 0
                }
              } else 2 == gC ? [cC, kC[wC]] = MC(CC, cC, 9 - (1 & wC)) : 3 == gC && (FC.t || GC(0), kC[wC] = FC.t[wC])
            }
            const [vC, pC, NC] = FC.t = kC, VC = CC[fC - 1];
            VC || GC(0);
            let aC = (fC << 3) - 8 + nC(VC) - NC.b,
              HC = aC >> 3,
              RC = 0,
              OC = (CC[HC] | CC[HC + 1] << 8) >> (7 & aC) & (1 << NC.b) - 1;
            HC = (aC -= pC.b) >> 3;
            let EC = (CC[HC] | CC[HC + 1] << 8) >> (7 & aC) & (1 << pC.b) - 1;
            HC = (aC -= vC.b) >> 3;
            let QC = (CC[HC] | CC[HC + 1] << 8) >> (7 & aC) & (1 << vC.b) - 1;
            for (++ZC; --ZC;) {
              const zC = NC.s[OC],
                IC = NC.n[OC],
                wC = vC.s[QC],
                cC = vC.n[QC],
                gC = pC.s[EC],
                yC = pC.n[EC];
              HC = (aC -= gC) >> 3;
              const kC = 1 << gC;
              let nC = kC + ((CC[HC] | CC[HC + 1] << 8 | CC[HC + 2] << 16 | CC[HC + 3] << 24) >>> (7 & aC) & kC - 1);
              HC = (aC -= PC[wC]) >> 3;
              let MC = WC[wC] + ((CC[HC] | CC[HC + 1] << 8 | CC[HC + 2] << 16) >> (7 & aC) & (1 << PC[wC]) - 1);
              HC = (aC -= UC[zC]) >> 3;
              const iC = SC[zC] + ((CC[HC] | CC[HC + 1] << 8 | CC[HC + 2] << 16) >> (7 & aC) & (1 << UC[zC]) - 1);
              if ((aC < 0 || xC + iC > bC.length || RC + iC + MC > bC.length) && GC(0), HC = (aC -= IC) >> 3, OC = NC.t[OC] + ((CC[HC] | CC[HC + 1] << 8) >> (7 & aC) & (1 << IC) - 1), HC = (aC -= cC) >> 3, QC = vC.t[QC] + ((CC[HC] | CC[HC + 1] << 8) >> (7 & aC) & (1 << cC) - 1), HC = (aC -= yC) >> 3, EC = pC.t[EC] + ((CC[HC] | CC[HC + 1] << 8) >> (7 & aC) & (1 << yC) - 1), nC > 3) FC.o[2] = FC.o[1], FC.o[1] = FC.o[0], FC.o[0] = nC -= 3;
              else {
                const CC = nC - (0 != iC);
                CC ? (nC = 3 == CC ? FC.o[0] - 1 : FC.o[CC], CC > 1 && (FC.o[2] = FC.o[1]), FC.o[1] = FC.o[0], FC.o[0] = nC) : nC = FC.o[0]
              }
              for (let CC = 0; CC < iC; ++CC) bC[RC + CC] = bC[xC + CC];
              RC += iC, xC += iC;
              let tC = RC - nC;
              if (tC < 0) {
                let CC = -tC;
                const zC = FC.e + tC;
                zC < 0 && GC(4), CC > MC && (CC = MC);
                for (let IC = 0; IC < CC; ++IC) bC[RC + IC] = FC.w[zC + IC];
                RC += CC, MC -= CC, tC = 0
              }
              for (let CC = 0; CC < MC; ++CC) bC[RC + CC] = bC[tC + CC];
              RC += MC
            }
            if (RC != xC)
              for (; xC < bC.length;) bC[RC++] = bC[xC++];
            else RC = bC.length;
            wC ? FC.y += RC : bC = gC(bC, 0, RC)
          } else if (wC) {
            if (FC.y += HC, xC)
              for (let CC = 0; CC < HC; ++CC) bC[CC] = bC[xC + CC]
          } else xC && (bC = gC(bC, xC));
          return FC.b = fC, bC
        }
        GC(2)
      }
    },
    RC = (CC, FC) => {
      if (1 == CC.length) return CC[0];
      const IC = new zC(FC);
      for (let zC = 0, wC = 0; zC < CC.length; ++zC) {
        const FC = CC[zC];
        IC.set(FC, wC), wC += FC.length
      }
      return IC
    };
  class OC {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(CC) {
      this.size = CC
    }
    push(CC) {
      if (this.done) return;
      if (this.parts.push(CC), this.held += CC.length, this.held < this.needed) return;
      const FC = RC(this.parts, this.held);
      let IC = this.st;
      if (!IC) {
        const CC = pC(FC, new zC(0));
        "number" != typeof CC && CC.u === this.size || GC(0, `not a zstd frame of ${this.size} bytes`), IC = this.st = pC(FC, 1), IC.e = 0, this.output = IC.w
      }
      for (;;) {
        const CC = FC.length - IC.b;
        if (CC < 3) {
          this.needed = 3;
          break
        }
        const zC = FC[IC.b],
          wC = zC >> 1 & 3;
        3 == wC && GC(2);
        const cC = zC >> 3 | FC[IC.b + 1] << 5 | FC[IC.b + 2] << 13;
        cC > IC.m && GC(0), 0 == wC && IC.y + cC > IC.u && GC(0);
        const gC = 1 == wC ? 4 : 3 + cC;
        if (CC < gC) {
          this.needed = gC;
          break
        }
        if (HC(FC, IC, IC.w) || GC(5), IC.e = IC.y, (IC.y > IC.u || IC.l && IC.y != IC.u) && GC(0), IC.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = IC.y;
      const wC = FC.subarray(IC.b);
      this.parts = wC.length ? [wC] : [], this.held = wC.length, IC.b = 0
    }
  }
  class bC {
    post;
    href = "";
    Cn = null;
    given = 0;
    stopped = !1;
    constructor(CC) {
      this.post = CC
    }
    take(FC) {
      if (!this.stopped) try {
        this.answer(FC)
      } catch (zC) {
        this.stop(zC instanceof RangeError ? `out of memory decoding ${this.href}: ${CC(zC)}` : `${this.href} did not decode: ${CC(zC)}`)
      }
    }
    answer(CC) {
      if (null === this.Cn) {
        const [FC, zC] = CC;
        return this.href = FC, void(this.Cn = new OC(zC))
      }
      if (null === CC) return void this.stop(`${this.href} ended before its module did`);
      const FC = this.Cn;
      FC.push(CC);
      const {
        output: zC,
        decoded: IC
      } = FC;
      if (null !== zC && IC > this.given) {
        const CC = zC.slice(this.given, IC).buffer;
        this.given = IC, this.post(CC, [CC])
      }
      FC.done && this.stop(!0)
    }
    stop(CC) {
      this.stopped = !0, this.post(CC)
    }
  }
  const xC = globalThis.WorkerGlobalScope;
  if (void 0 !== xC && globalThis instanceof xC) {
    const CC = globalThis,
      FC = new bC((function(FC) {
        let zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        CC.postMessage(FC, zC)
      }));
    CC.addEventListener("message", (CC => {
      let {
        data: zC
      } = CC;
      FC.take(zC)
    }))
  }
})();