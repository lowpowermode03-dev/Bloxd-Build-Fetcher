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
  const CC = Math.SQRT1_2,
    FC = Math.SQRT1_2 / 2,
    zC = Math.sqrt(3) / 2,
    IC = 2 * CC,
    wC = 2 * FC + zC;

  function cC(FC, zC) {
    const IC = zC > 0 ? zC + 1 : 0,
      cC = .6 * FC - zC / CC;
    return Math.max(0, Math.min(cC, (FC - 2 * IC) / wC))
  }

  function gC(CC, FC) {
    const zC = cC(CC, FC),
      gC = IC * zC,
      yC = wC * zC;
    return {
      left: (CC - gC) / 2,
      top: (CC - yC) / 2,
      width: gC,
      height: yC
    }
  }
  const yC = [15, 15, 15],
    kC = {
      top: 1,
      left: .85,
      right: .7
    };

  function GC(CC, FC, zC, IC) {
    const {
      vertices: wC,
      uvs: cC,
      indices: yC,
      shades: kC
    } = CC, GC = gC(zC, IC), vC = new Float32Array(wC.length);
    for (let gC = 0; gC < wC.length; gC += 3) vC[gC] = GC.left + wC[gC] * GC.width, vC[gC + 1] = GC.top + wC[gC + 1] * GC.height, vC[gC + 2] = wC[gC + 2];
    const pC = new Float32Array(zC * zC).fill(-1 / 0),
      nC = new Uint8ClampedArray(zC * zC * 4),
      NC = 255 * CC.alphaCutoff;
    for (let gC = 0; gC < yC.length; gC += 3) {
      const [CC, IC, wC] = [yC[gC], yC[gC + 1], yC[gC + 2]], [GC, MC, iC] = [3 * CC, 3 * IC, 3 * wC], [tC, JC, fC, UC, SC, PC] = [vC[GC], vC[GC + 1], vC[MC], vC[MC + 1], vC[iC], vC[iC + 1]], WC = (fC - tC) * (PC - JC) - (SC - tC) * (UC - JC);
      if (Math.abs(WC) < 1e-9) continue;
      const VC = kC[gC / 3],
        [aC, HC, RC, OC, bC, xC] = [cC[2 * CC], cC[2 * CC + 1], cC[2 * IC], cC[2 * IC + 1], cC[2 * wC], cC[2 * wC + 1]],
        ZC = Math.max(0, Math.floor(Math.min(tC, fC, SC))),
        EC = Math.min(zC - 1, Math.ceil(Math.max(tC, fC, SC))),
        QC = Math.max(0, Math.floor(Math.min(JC, UC, PC))),
        DC = Math.min(zC - 1, Math.ceil(Math.max(JC, UC, PC)));
      for (let cC = QC; cC <= DC; cC++)
        for (let CC = ZC; CC <= EC; CC++) {
          const [IC, wC] = [CC + .5, cC + .5], gC = ((IC - tC) * (PC - JC) - (SC - tC) * (wC - JC)) / WC, yC = ((fC - tC) * (wC - JC) - (IC - tC) * (UC - JC)) / WC, kC = 1 - gC - yC;
          if (kC < 0 || gC < 0 || yC < 0) continue;
          const ZC = kC * vC[GC + 2] + gC * vC[MC + 2] + yC * vC[iC + 2],
            EC = cC * zC + CC;
          if (ZC <= pC[EC]) continue;
          const QC = Math.max(0, Math.min(FC.width - 1, Math.floor((kC * aC + gC * RC + yC * bC) * FC.width))),
            DC = 4 * (Math.max(0, Math.min(FC.height - 1, Math.floor((kC * HC + gC * OC + yC * xC) * FC.height))) * FC.width + QC);
          FC.pixels[DC + 3] < NC || (pC[EC] = ZC, nC[4 * EC] = FC.pixels[DC] * VC, nC[4 * EC + 1] = FC.pixels[DC + 1] * VC, nC[4 * EC + 2] = FC.pixels[DC + 2] * VC, nC[4 * EC + 3] = 255)
        }
    }
    return MC(nC, zC, IC), nC
  }
  let vC = NaN,
    pC = new Int32Array(0);

  function nC(CC) {
    if (CC !== vC) {
      const FC = Math.ceil(CC + 1),
        zC = [];
      for (let IC = -FC; IC <= FC; IC++)
        for (let wC = -FC; wC <= FC; wC++) {
          const FC = wC * wC + IC * IC;
          FC > 0 && FC < (CC + 1) ** 2 && zC.push(wC, IC, FC)
        }
      vC = CC, pC = Int32Array.from(zC)
    }
    return pC
  }

  function MC(CC, FC, zC) {
    let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FC => 0 !== CC[4 * FC + 3];
    const wC = new Uint8Array(FC * FC);
    for (let yC = 0; yC < FC * FC; yC++) wC[yC] = IC(yC) ? 1 : 0;
    const cC = (CC, zC) => CC >= 0 && zC >= 0 && CC < FC && zC < FC && 0 === wC[zC * FC + CC],
      gC = new Float32Array(FC * FC).fill(1 / 0),
      kC = nC(zC);
    for (let yC = 0; yC < FC; yC++)
      for (let CC = 0; CC < FC; CC++) {
        if (1 === wC[yC * FC + CC] && (cC(CC - 1, yC) || cC(CC + 1, yC) || cC(CC, yC - 1) || cC(CC, yC + 1)))
          for (let zC = 0; zC < kC.length; zC += 3) {
            const IC = CC + kC[zC],
              wC = yC + kC[zC + 1];
            if (IC >= 0 && wC >= 0 && IC < FC && wC < FC) {
              const CC = wC * FC + IC;
              gC[CC] = Math.min(gC[CC], kC[zC + 2])
            }
          }
      }
    for (let GC = 0; GC < FC * FC; GC++) 1 !== wC[GC] && gC[GC] !== 1 / 0 && (CC.set(yC, 4 * GC), CC[4 * GC + 3] = Math.round(255 * Math.min(1, zC + 1 - Math.sqrt(gC[GC]))))
  }
  const NC = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    iC = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    tC = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    },
    JC = {
      boxes: [
        [0, 0, 7 / 16, 1, 1, 9 / 16]
      ],
      cropFaces: !0,
      frameEdges: {
        corner: 1 / 8
      }
    },
    fC = {
      ...JC,
      frameEdges: {
        corner: 0
      }
    },
    UC = 1 / 32;

  function SC(CC) {
    switch (CC) {
      case "CubeBlock":
        return NC;
      case "SlabBlock":
        return iC;
      case "StairsBlock":
        return tC;
      case "PaneBlock":
        return JC;
      case "PatternedPaneBlock":
        return fC
    }
  }

  function PC(IC, wC, gC, yC) {
    var GC, vC;
    const pC = cC(gC, yC),
      nC = pC * CC,
      NC = pC * FC,
      iC = pC * zC,
      tC = Math.max(...wC.boxes.map((CC => CC[4]))),
      JC = gC / 2,
      fC = NC + (gC - NC - NC - tC * iC) / 2,
      SC = (CC, FC, zC) => ({
        x: JC + (CC - zC) * nC,
        y: fC - NC + (CC + zC) * NC + (tC - FC) * iC
      }),
      PC = function(CC, FC, zC, IC, cC, gC) {
        let yC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
          u: 0,
          v: 0
        };
        return {
          origin: CC,
          across: {
            x: FC.x - CC.x,
            y: FC.y - CC.y
          },
          down: {
            x: zC.x - CC.x,
            y: zC.y - CC.y
          },
          texture: IC,
          rect: wC.cropFaces ? cC : [0, 0, 1, 1],
          shade: gC,
          corners: yC
        }
      },
      WC = new Uint8ClampedArray(gC * gC * 4),
      VC = new Uint8Array(gC * gC),
      HC = kC,
      RC = null !== (GC = null === (vC = wC.frameEdges) || void 0 === vC ? void 0 : vC.corner) && void 0 !== GC ? GC : 0;
    for (const [CC, FC, zC, cC, kC, MC] of wC.boxes) {
      const yC = PC(SC(cC, kC, MC), SC(cC, kC, zC), SC(cC, FC, MC), IC.right, wC.frameEdges ? [0, 1 - kC, UC, 1 - FC] : [1 - MC, 1 - kC, 1 - zC, 1 - FC], HC.right, {
          u: 0,
          v: RC
        }),
        GC = PC(SC(CC, kC, MC), SC(cC, kC, MC), SC(CC, FC, MC), IC.left, [CC, 1 - kC, cC, 1 - FC], HC.left),
        vC = PC(SC(CC, kC, zC), SC(cC, kC, zC), SC(CC, kC, MC), IC.top, wC.frameEdges ? [CC, .96875, cC, 1] : [CC, zC, cC, MC], HC.top, {
          u: RC,
          v: 0
        });
      for (const CC of [yC, GC, vC]) aC(WC, VC, gC, CC)
    }
    return MC(WC, gC, yC, (CC => 1 === VC[CC])), WC
  }
  const WC = 1e-6;

  function VC(CC, FC, zC) {
    const IC = (Math.min(FC - 1, Math.floor(CC * FC)) + .5) / FC;
    return Math.floor((IC < zC ? IC + zC : IC > 1 - zC ? IC - zC : IC) * FC)
  }

  function aC(CC, FC, zC, IC) {
    let {
      origin: wC,
      across: cC,
      down: gC,
      texture: yC,
      rect: [kC, GC, vC, pC],
      shade: nC,
      corners: MC
    } = IC;
    const NC = cC.x * gC.y - cC.y * gC.x;
    if (Math.abs(NC) < 1e-9) return;
    const iC = [wC.x, wC.x + cC.x, wC.x + gC.x, wC.x + cC.x + gC.x],
      tC = [wC.y, wC.y + cC.y, wC.y + gC.y, wC.y + cC.y + gC.y],
      JC = Math.max(0, Math.floor(Math.min(...iC))),
      fC = Math.min(zC - 1, Math.ceil(Math.max(...iC))),
      UC = Math.max(0, Math.floor(Math.min(...tC))),
      SC = Math.min(zC - 1, Math.ceil(Math.max(...tC)));
    for (let PC = UC; PC <= SC; PC++)
      for (let IC = JC; IC <= fC; IC++) {
        const iC = IC + .5 - wC.x,
          tC = PC + .5 - wC.y,
          JC = (iC * gC.y - tC * gC.x) / NC,
          fC = (cC.x * tC - cC.y * iC) / NC;
        if (JC < -WC || JC > 1 + WC || fC < -WC || fC > 1 + WC) continue;
        const UC = PC * zC + IC;
        FC[UC] = 1;
        const SC = kC + Math.min(Math.max(JC, 0), 1) * (vC - kC),
          aC = GC + Math.min(Math.max(fC, 0), 1) * (pC - GC),
          HC = VC(SC, yC.width, MC.u),
          RC = 4 * (VC(aC, yC.height, MC.v) * yC.width + HC),
          OC = yC.pixels[RC + 3] / 255;
        if (0 === OC) continue;
        const bC = 4 * UC,
          xC = CC[bC + 3] / 255 * (1 - OC),
          ZC = OC + xC;
        for (let FC = 0; FC < 3; FC++) CC[bC + FC] = (yC.pixels[RC + FC] * nC * OC + CC[bC + FC] * xC) / ZC;
        CC[bC + 3] = 255 * ZC
      }
  }
  const HC = {
    0: 1,
    2: 3,
    3: 1,
    4: 2,
    6: 4
  };
  async function RC(CC) {
    const FC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
    if (CC.length < 33 || 2303741511 !== FC.getUint32(0) || 218765834 !== FC.getUint32(4)) throw new Error("not a PNG");
    const zC = FC.getUint32(16),
      IC = FC.getUint32(20),
      [wC, cC, , , gC] = CC.subarray(24, 29),
      yC = HC[cC],
      kC = 3 === cC;
    if (void 0 === yC || 0 !== gC || !(8 === wC || 1 === yC && [1, 2, 4].includes(wC))) throw new Error(`a PNG of colour type ${cC}, ${wC} bits, interlace ${gC}`);
    if (zC < 1 || IC < 1 || zC * IC > 1048576) throw new Error(`a PNG of ${zC}x${IC}`);
    let GC = new Uint8Array(0);
    const vC = [];
    for (let tC = 33; tC + 12 <= CC.length;) {
      const zC = FC.getUint32(tC),
        IC = String.fromCharCode(...CC.subarray(tC + 4, tC + 8)),
        wC = CC.slice(tC + 8, tC + 8 + zC);
      if ("PLTE" === IC) {
        GC = new Uint8Array(zC / 3 * 4).fill(255);
        for (let CC = 0; CC < zC; CC++) GC[4 * Math.floor(CC / 3) + CC % 3] = wC[CC]
      } else if ("tRNS" === IC) {
        if (!kC) throw new Error("a PNG with a transparent colour key");
        for (let CC = 0; CC < zC; CC++) GC[4 * CC + 3] = wC[CC]
      } else "IDAT" === IC && vC.push(wC);
      tC += 12 + zC
    }
    const pC = new Uint8Array(await new Response(new Blob(vC).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),
      nC = Math.ceil(zC * yC * wC / 8);
    if (pC.length !== (nC + 1) * IC) throw new Error(`a PNG's image data is ${pC.length} bytes, not ${(nC+1)*IC}`);
    OC(pC, nC, IC, Math.ceil(yC * wC / 8));
    const MC = new Uint8Array(zC * IC * 4),
      NC = (1 << wC) - 1,
      iC = 255 / NC;
    for (let tC = 0, JC = 0; tC < IC; tC++) {
      const CC = tC * (nC + 1) + 1;
      for (let FC = 0; FC < zC; FC++, JC += 4) {
        if (1 === yC) {
          const zC = FC * wC,
            IC = pC[CC + (zC >> 3)] >> 8 - wC - (7 & zC) & NC;
          if (kC) {
            if (4 * IC >= GC.length) throw new Error("a PNG palette index past its palette");
            MC.set(GC.subarray(4 * IC, 4 * IC + 4), JC)
          } else MC.fill(IC * iC, JC, JC + 3), MC[JC + 3] = 255;
          continue
        }
        const zC = CC + FC * yC,
          IC = yC > 2;
        MC[JC] = pC[zC], MC[JC + 1] = pC[IC ? zC + 1 : zC], MC[JC + 2] = pC[IC ? zC + 2 : zC], MC[JC + 3] = yC % 2 === 0 ? pC[zC + yC - 1] : 255
      }
    }
    return {
      width: zC,
      height: IC,
      pixels: MC
    }
  }

  function OC(CC, FC, zC, IC) {
    for (let wC = 0; wC < zC; wC++) {
      const zC = wC * (FC + 1) + 1,
        cC = CC[zC - 1];
      if (cC > 4) throw new Error(`a PNG row filter ${cC}`);
      for (let gC = 0; 0 !== cC && gC < FC; gC++) {
        const yC = gC >= IC ? CC[zC + gC - IC] : 0,
          kC = wC > 0 ? CC[zC + gC - FC - 1] : 0;
        let GC = yC;
        if (2 === cC) GC = kC;
        else if (3 === cC) GC = yC + kC >> 1;
        else if (4 === cC) {
          const cC = gC >= IC && wC > 0 ? CC[zC + gC - FC - 1 - IC] : 0,
            vC = Math.abs(kC - cC),
            pC = Math.abs(yC - cC),
            nC = Math.abs(yC + kC - 2 * cC);
          GC = vC <= pC && vC <= nC ? yC : pC <= nC ? kC : cC
        }
        CC[zC + gC] += GC
      }
    }
  }

  function bC(CC, FC) {
    const {
      width: zC,
      height: IC
    } = CC, wC = 32 - Math.clz32(Math.max(zC, IC)), cC = Array.from({
      length: wC
    }, ((CC, FC) => [Math.max(zC >> FC, 1), Math.max(IC >> FC, 1)])), gC = new Uint8Array(cC.reduce(((CC, FC) => {
      let [zC, IC] = FC;
      return CC + zC * IC * 4
    }), 0));
    let yC = CC.pixels,
      kC = cC[0],
      GC = 0;
    for (const [vC, pC] of cC.entries()) {
      const CC = gC.subarray(GC, GC + pC[0] * pC[1] * 4);
      0 !== vC || FC ? xC(yC, kC, CC, pC, FC) : CC.set(yC), yC = CC, kC = pC, GC += CC.length
    }
    return {
      width: zC,
      height: IC,
      texels: gC
    }
  }

  function xC(CC, FC, zC, IC, wC) {
    let [cC, gC] = FC, [yC, kC] = IC;
    const GC = new Float64Array(7),
      vC = (FC, zC, IC, wC) => {
        GC.fill(0);
        for (let gC = zC; gC < wC; gC++)
          for (let zC = FC; zC < IC; zC++) {
            const FC = 4 * (gC * cC + zC),
              IC = CC[FC + 3];
            GC[3] += IC;
            for (let zC = 0; zC < 3; zC++) GC[zC] += CC[FC + zC] * IC, GC[4 + zC] += CC[FC + zC]
          }
      },
      pC = (CC, FC, zC) => Math.floor(Math.max(CC, 0) * zC / FC),
      nC = (CC, FC, zC) => Math.min(Math.ceil((Math.min(CC, FC - 1) + 1) * zC / FC), zC);
    for (let MC = 0, NC = 0; MC < kC; MC++) {
      const [CC, FC] = [pC(MC, kC, gC), nC(MC, kC, gC)];
      for (let IC = 0; IC < yC; IC++, NC += 4) {
        const [iC, tC] = [pC(IC, yC, cC), nC(IC, yC, cC)], JC = (tC - iC) * (FC - CC);
        vC(iC, CC, tC, FC);
        let [fC, UC] = [GC[3], 0];
        if (zC[NC + 3] = Math.round(fC / JC), 0 === fC) {
          const [CC, FC, zC] = GC.subarray(4);
          wC && (vC(pC(IC - 2, yC, cC), pC(MC - 2, kC, gC), nC(IC + 2, yC, cC), nC(MC + 2, kC, gC)), fC = GC[3]), 0 === fC && (GC.set([CC, FC, zC], 4), [fC, UC] = [JC, 4])
        }
        for (let CC = 0; CC < 3; CC++) zC[NC + CC] = Math.round(GC[UC + CC] / fC)
      }
    }
  }
  async function ZC(CC, FC, zC) {
    const IC = await RC(CC);
    if (FC) {
      const CC = 4 * IC.width,
        FC = new Uint8Array(IC.pixels.length);
      for (let zC = 0; zC < IC.height; zC++) FC.set(IC.pixels.subarray(zC * CC, (zC + 1) * CC), (IC.height - 1 - zC) * CC);
      IC.pixels = FC
    }
    return bC(IC, zC)
  }

  function EC(CC, FC, zC) {
    const IC = CC.get(FC);
    if (void 0 === IC) throw new Error(`no ${zC} was sent for ${FC.slice(0,100)}`);
    return IC
  }
  const QC = {
      pixelsOf(CC) {
        const FC = new OffscreenCanvas(CC.width, CC.height),
          zC = FC.getContext("2d", {
            willReadFrequently: !0
          });
        if (!zC) throw new Error("no 2D context");
        return zC.drawImage(CC, 0, 0), CC.close(), {
          width: FC.width,
          height: FC.height,
          pixels: zC.getImageData(0, 0, FC.width, FC.height).data
        }
      },
      async encode(CC, FC) {
        const zC = new OffscreenCanvas(FC, FC),
          IC = zC.getContext("2d", {
            willReadFrequently: !0
          });
        if (!IC) throw new Error("no 2D context");
        IC.putImageData(new ImageData(CC, FC, FC), 0, 0);
        const wC = await zC.convertToBlob();
        return new Promise(((CC, FC) => {
          const zC = new FileReader;
          zC.onload = () => {
            CC(zC.result)
          }, zC.onerror = () => {
            var CC;
            FC(null !== (CC = zC.error) && void 0 !== CC ? CC : new Error("the icon did not encode"))
          }, zC.readAsDataURL(wC)
        }))
      }
    },
    DC = globalThis.WorkerGlobalScope;
  void 0 !== DC && globalThis instanceof DC && function(CC, FC) {
    const zC = new Map,
      IC = new Map,
      wC = (zC, IC, wC) => {
        (async () => {
          try {
            CC.postMessage({
              type: "drawn",
              id: zC,
              url: await FC.encode(wC(), IC)
            })
          } catch (cC) {
            CC.postMessage({
              type: "failed",
              message: String(cC)
            })
          }
        })()
      };
    CC.onmessage = cC => {
      let {
        data: gC
      } = cC;
      if ("texture" === gC.type) zC.set(gC.key, FC.pixelsOf(gC.bitmap));
      else if ("sheet" === gC.type) {
        const {
          width: CC,
          pixels: IC
        } = FC.pixelsOf(gC.bitmap);
        for (const {
            key: FC,
            top: wC,
            size: cC
          }
          of gC.cells) zC.set(FC, {
          width: cC,
          height: cC,
          pixels: IC.slice(wC * CC * 4, (wC + cC) * CC * 4)
        })
      } else if ("model" === gC.type) IC.set(gC.name, {
        geometry: gC.geometry,
        texture: FC.pixelsOf(gC.bitmap)
      });
      else if ("draw" === gC.type) {
        const {
          id: CC,
          top: FC,
          left: IC,
          right: cC,
          itemType: yC,
          size: kC,
          outlineWidth: GC
        } = gC;
        wC(CC, kC, (() => PC({
          top: EC(zC, FC, "texture"),
          left: EC(zC, IC, "texture"),
          right: EC(zC, cC, "texture")
        }, SC(yC), kC, GC)))
      } else if ("levels" === gC.type) {
        const {
          id: FC,
          png: zC,
          flipY: IC,
          bleed: wC
        } = gC;
        ZC(zC, IC, wC).then((zC => {
          CC.postMessage({
            type: "levels",
            id: FC,
            image: zC
          }, [zC.texels.buffer])
        }), (zC => {
          console.warn("[blockIconWorker] the GPU makes an image's levels", zC), CC.postMessage({
            type: "levels",
            id: FC,
            image: null
          })
        }))
      } else {
        const {
          id: CC,
          name: FC,
          size: zC,
          outlineWidth: cC
        } = gC;
        wC(CC, zC, (() => {
          const {
            geometry: CC,
            texture: wC
          } = EC(IC, FC, "model");
          return GC(CC, wC, zC, cC)
        }))
      }
    }, CC.postMessage({
      type: "started"
    })
  }(globalThis, QC)
})();