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
  const II = Math.SQRT1_2,
    LI = Math.SQRT1_2 / 2,
    eI = Math.sqrt(3) / 2,
    AI = 2 * II,
    XI = 2 * LI + eI;

  function aI(LI, eI) {
    const AI = eI > 0 ? eI + 1 : 0,
      aI = .6 * LI - eI / II;
    return Math.max(0, Math.min(aI, (LI - 2 * AI) / XI))
  }
  const KI = [15, 15, 15],
    SI = {
      top: 1,
      left: .85,
      right: .7
    };

  function fI(II, LI, eI, KI) {
    const {
      vertices: SI,
      uvs: fI,
      indices: GI,
      shades: uI
    } = II, TI = function(II, LI) {
      const eI = aI(II, LI),
        KI = AI * eI,
        SI = XI * eI;
      return {
        left: (II - KI) / 2,
        top: (II - SI) / 2,
        width: KI,
        height: SI
      }
    }(eI, KI), HI = new Float32Array(SI.length);
    for (let AI = 0; AI < SI.length; AI += 3) HI[AI] = TI.left + SI[AI] * TI.width, HI[AI + 1] = TI.top + SI[AI + 1] * TI.height, HI[AI + 2] = SI[AI + 2];
    const vI = new Float32Array(eI * eI).fill(-1 / 0),
      cI = new Uint8ClampedArray(eI * eI * 4),
      JI = 255 * II.alphaCutoff;
    for (let AI = 0; AI < GI.length; AI += 3) {
      const [II, XI, aI] = [GI[AI], GI[AI + 1], GI[AI + 2]], [KI, SI, yI] = [3 * II, 3 * XI, 3 * aI], [TI, BI, hI, pI, zI, dI] = [HI[KI], HI[KI + 1], HI[SI], HI[SI + 1], HI[yI], HI[yI + 1]], CI = (hI - TI) * (dI - BI) - (zI - TI) * (pI - BI);
      if (Math.abs(CI) < 1e-9) continue;
      const wI = uI[AI / 3],
        [mI, UI, sI, WI, FI, lI] = [fI[2 * II], fI[2 * II + 1], fI[2 * XI], fI[2 * XI + 1], fI[2 * aI], fI[2 * aI + 1]],
        nI = Math.max(0, Math.floor(Math.min(TI, hI, zI))),
        DI = Math.min(eI - 1, Math.ceil(Math.max(TI, hI, zI))),
        OI = Math.max(0, Math.floor(Math.min(BI, pI, dI))),
        MI = Math.min(eI - 1, Math.ceil(Math.max(BI, pI, dI)));
      for (let AI = OI; AI <= MI; AI++)
        for (let II = nI; II <= DI; II++) {
          const [XI, aI] = [II + .5, AI + .5], fI = ((XI - TI) * (dI - BI) - (zI - TI) * (aI - BI)) / CI, GI = ((hI - TI) * (aI - BI) - (XI - TI) * (pI - BI)) / CI, uI = 1 - fI - GI;
          if (uI < 0 || fI < 0 || GI < 0) continue;
          const nI = uI * HI[KI + 2] + fI * HI[SI + 2] + GI * HI[yI + 2],
            DI = AI * eI + II;
          if (nI <= vI[DI]) continue;
          const OI = Math.max(0, Math.min(LI.width - 1, Math.floor((uI * mI + fI * sI + GI * FI) * LI.width))),
            MI = 4 * (Math.max(0, Math.min(LI.height - 1, Math.floor((uI * UI + fI * WI + GI * lI) * LI.height))) * LI.width + OI);
          LI.pixels[MI + 3] < JI || (vI[DI] = nI, cI[4 * DI] = LI.pixels[MI] * wI, cI[4 * DI + 1] = LI.pixels[MI + 1] * wI, cI[4 * DI + 2] = LI.pixels[MI + 2] * wI, cI[4 * DI + 3] = 255)
        }
    }
    return yI(cI, eI, KI), cI
  }
  let GI = NaN,
    uI = new Int32Array(0);

  function yI(II, LI, eI) {
    let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LI => 0 !== II[4 * LI + 3];
    const XI = new Uint8Array(LI * LI);
    for (let KI = 0; KI < LI * LI; KI++) XI[KI] = AI(KI) ? 1 : 0;
    const aI = (II, eI) => II >= 0 && eI >= 0 && II < LI && eI < LI && 0 === XI[eI * LI + II],
      SI = new Float32Array(LI * LI).fill(1 / 0),
      fI = function(II) {
        if (II !== GI) {
          const LI = Math.ceil(II + 1),
            eI = [];
          for (let AI = -LI; AI <= LI; AI++)
            for (let XI = -LI; XI <= LI; XI++) {
              const LI = XI * XI + AI * AI;
              LI > 0 && LI < (II + 1) ** 2 && eI.push(XI, AI, LI)
            }
          GI = II, uI = Int32Array.from(eI)
        }
        return uI
      }(eI);
    for (let KI = 0; KI < LI; KI++)
      for (let II = 0; II < LI; II++) {
        if (1 === XI[KI * LI + II] && (aI(II - 1, KI) || aI(II + 1, KI) || aI(II, KI - 1) || aI(II, KI + 1)))
          for (let eI = 0; eI < fI.length; eI += 3) {
            const AI = II + fI[eI],
              XI = KI + fI[eI + 1];
            if (AI >= 0 && XI >= 0 && AI < LI && XI < LI) {
              const II = XI * LI + AI;
              SI[II] = Math.min(SI[II], fI[eI + 2])
            }
          }
      }
    for (let GI = 0; GI < LI * LI; GI++) 1 !== XI[GI] && SI[GI] !== 1 / 0 && (II.set(KI, 4 * GI), II[4 * GI + 3] = Math.round(255 * Math.min(1, eI + 1 - Math.sqrt(SI[GI]))))
  }
  const TI = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    HI = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    vI = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    },
    cI = {
      boxes: [
        [0, 0, 7 / 16, 1, 1, 9 / 16]
      ],
      cropFaces: !0,
      frameEdges: !0
    },
    JI = 1 / 32;
  const BI = 1e-6;

  function hI(II, LI, eI, AI) {
    let {
      origin: XI,
      across: aI,
      down: KI,
      texture: SI,
      rect: [fI, GI, uI, yI],
      shade: TI
    } = AI;
    const HI = aI.x * KI.y - aI.y * KI.x;
    if (Math.abs(HI) < 1e-9) return;
    const vI = [XI.x, XI.x + aI.x, XI.x + KI.x, XI.x + aI.x + KI.x],
      cI = [XI.y, XI.y + aI.y, XI.y + KI.y, XI.y + aI.y + KI.y],
      JI = Math.max(0, Math.floor(Math.min(...vI))),
      hI = Math.min(eI - 1, Math.ceil(Math.max(...vI))),
      pI = Math.max(0, Math.floor(Math.min(...cI))),
      zI = Math.min(eI - 1, Math.ceil(Math.max(...cI)));
    for (let dI = pI; dI <= zI; dI++)
      for (let AI = JI; AI <= hI; AI++) {
        const vI = AI + .5 - XI.x,
          cI = dI + .5 - XI.y,
          JI = (vI * KI.y - cI * KI.x) / HI,
          hI = (aI.x * cI - aI.y * vI) / HI;
        if (JI < -BI || JI > 1 + BI || hI < -BI || hI > 1 + BI) continue;
        const pI = dI * eI + AI;
        LI[pI] = 1;
        const zI = fI + Math.min(Math.max(JI, 0), 1) * (uI - fI),
          CI = GI + Math.min(Math.max(hI, 0), 1) * (yI - GI),
          wI = Math.min(SI.width - 1, Math.floor(zI * SI.width)),
          mI = 4 * (Math.min(SI.height - 1, Math.floor(CI * SI.height)) * SI.width + wI),
          UI = SI.pixels[mI + 3] / 255;
        if (0 === UI) continue;
        const sI = 4 * pI,
          WI = II[sI + 3] / 255 * (1 - UI),
          FI = UI + WI;
        for (let LI = 0; LI < 3; LI++) II[sI + LI] = (SI.pixels[mI + LI] * TI * UI + II[sI + LI] * WI) / FI;
        II[sI + 3] = 255 * FI
      }
  }

  function pI(II, LI, eI) {
    const AI = II.get(LI);
    if (void 0 === AI) throw new Error(`no ${eI} was sent for ${LI.slice(0,100)}`);
    return AI
  }
  const zI = {
      pixelsOf(II) {
        const LI = new OffscreenCanvas(II.width, II.height),
          eI = LI.getContext("2d");
        if (!eI) throw new Error("no 2D context");
        return eI.drawImage(II, 0, 0), II.close(), {
          width: LI.width,
          height: LI.height,
          pixels: eI.getImageData(0, 0, LI.width, LI.height).data
        }
      },
      async encode(II, LI) {
        const eI = new OffscreenCanvas(LI, LI),
          AI = eI.getContext("2d");
        if (!AI) throw new Error("no 2D context");
        AI.putImageData(new ImageData(II, LI, LI), 0, 0);
        const XI = await eI.convertToBlob();
        return new Promise(((II, LI) => {
          const eI = new FileReader;
          eI.onload = () => {
            II(eI.result)
          }, eI.onerror = () => {
            var II;
            LI(null !== (II = eI.error) && void 0 !== II ? II : new Error("the icon did not encode"))
          }, eI.readAsDataURL(XI)
        }))
      }
    },
    dI = globalThis.WorkerGlobalScope;
  void 0 !== dI && globalThis instanceof dI && function(AI, XI) {
    const KI = new Map,
      GI = new Map,
      uI = (II, LI, eI) => {
        (async () => {
          try {
            AI.postMessage({
              type: "drawn",
              id: II,
              url: await XI.encode(eI(), LI)
            })
          } catch (aI) {
            AI.postMessage({
              type: "failed",
              message: String(aI)
            })
          }
        })()
      };
    AI.onmessage = AI => {
      let {
        data: BI
      } = AI;
      if ("texture" === BI.type) KI.set(BI.url, XI.pixelsOf(BI.bitmap));
      else if ("model" === BI.type) GI.set(BI.name, {
        geometry: BI.geometry,
        texture: XI.pixelsOf(BI.bitmap)
      });
      else if ("draw" === BI.type) {
        const {
          id: AI,
          top: XI,
          left: fI,
          right: GI,
          itemType: zI,
          size: dI,
          outlineWidth: CI
        } = BI;
        uI(AI, dI, (() => function(AI, XI, KI, fI) {
          const GI = aI(KI, fI),
            uI = GI * II,
            TI = GI * LI,
            HI = GI * eI,
            vI = Math.max(...XI.boxes.map((II => II[4]))),
            cI = KI / 2,
            BI = TI + (KI - TI - TI - vI * HI) / 2,
            pI = (II, LI, eI) => ({
              x: cI + (II - eI) * uI,
              y: BI - TI + (II + eI) * TI + (vI - LI) * HI
            }),
            zI = (II, LI, eI, AI, aI, KI) => ({
              origin: II,
              across: {
                x: LI.x - II.x,
                y: LI.y - II.y
              },
              down: {
                x: eI.x - II.x,
                y: eI.y - II.y
              },
              texture: AI,
              rect: XI.cropFaces ? aI : [0, 0, 1, 1],
              shade: KI
            }),
            dI = new Uint8ClampedArray(KI * KI * 4),
            CI = new Uint8Array(KI * KI),
            wI = SI;
          for (const [II, LI, eI, aI, SI, yI] of XI.boxes) {
            const fI = zI(pI(aI, SI, yI), pI(aI, SI, eI), pI(aI, LI, yI), AI.right, XI.frameEdges ? [0, 1 - SI, JI, 1 - LI] : [1 - yI, 1 - SI, 1 - eI, 1 - LI], wI.right),
              GI = zI(pI(II, SI, yI), pI(aI, SI, yI), pI(II, LI, yI), AI.left, [II, 1 - SI, aI, 1 - LI], wI.left),
              uI = zI(pI(II, SI, eI), pI(aI, SI, eI), pI(II, SI, yI), AI.top, XI.frameEdges ? [II, .96875, aI, 1] : [II, eI, aI, yI], wI.top);
            for (const II of [fI, GI, uI]) hI(dI, CI, KI, II)
          }
          return yI(dI, KI, fI, (II => 1 === CI[II])), dI
        }({
          top: pI(KI, XI, "texture"),
          left: pI(KI, fI, "texture"),
          right: pI(KI, GI, "texture")
        }, function(II) {
          return "SlabBlock" === II ? HI : "PaneBlock" === II ? cI : "StairsBlock" === II ? vI : TI
        }(zI), dI, CI)))
      } else {
        const {
          id: II,
          name: LI,
          size: eI,
          outlineWidth: AI
        } = BI;
        uI(II, eI, (() => {
          const {
            geometry: II,
            texture: XI
          } = pI(GI, LI, "model");
          return fI(II, XI, eI, AI)
        }))
      }
    }, AI.postMessage({
      type: "started"
    })
  }(globalThis, zI)
})();