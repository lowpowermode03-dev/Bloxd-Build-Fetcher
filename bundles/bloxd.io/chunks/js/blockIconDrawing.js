export const id = 1;
export const ids = [1];
export const modules = {
  65319: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      drawBlockIcon: () => dI,
      drawBlockIconUrl: () => CI,
      getDrawnBlockIcon: () => zI,
      resetBlockIconDrawingForTests: () => BI
    });
    var AI = eI(55086);
    const XI = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      aI = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      KI = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      },
      SI = {
        boxes: [
          [0, 0, 7 / 16, 1, 1, 9 / 16]
        ],
        cropFaces: !0,
        frameEdges: !0
      },
      fI = 1 / 32;
    const GI = 1e-6;

    function uI(II, LI, eI, AI) {
      let {
        origin: XI,
        across: aI,
        down: KI,
        texture: SI,
        rect: [fI, uI, yI, TI],
        shade: HI
      } = AI;
      const vI = aI.x * KI.y - aI.y * KI.x;
      if (Math.abs(vI) < 1e-9) return;
      const cI = [XI.x, XI.x + aI.x, XI.x + KI.x, XI.x + aI.x + KI.x],
        JI = [XI.y, XI.y + aI.y, XI.y + KI.y, XI.y + aI.y + KI.y],
        BI = Math.max(0, Math.floor(Math.min(...cI))),
        hI = Math.min(eI - 1, Math.ceil(Math.max(...cI))),
        pI = Math.max(0, Math.floor(Math.min(...JI))),
        zI = Math.min(eI - 1, Math.ceil(Math.max(...JI)));
      for (let dI = pI; dI <= zI; dI++)
        for (let AI = BI; AI <= hI; AI++) {
          const cI = AI + .5 - XI.x,
            JI = dI + .5 - XI.y,
            BI = (cI * KI.y - JI * KI.x) / vI,
            hI = (aI.x * JI - aI.y * cI) / vI;
          if (BI < -GI || BI > 1 + GI || hI < -GI || hI > 1 + GI) continue;
          const pI = dI * eI + AI;
          LI[pI] = 1;
          const zI = fI + Math.min(Math.max(BI, 0), 1) * (yI - fI),
            CI = uI + Math.min(Math.max(hI, 0), 1) * (TI - uI),
            wI = Math.min(SI.width - 1, Math.floor(zI * SI.width)),
            mI = 4 * (Math.min(SI.height - 1, Math.floor(CI * SI.height)) * SI.width + wI),
            UI = SI.pixels[mI + 3] / 255;
          if (0 === UI) continue;
          const sI = 4 * pI,
            WI = II[sI + 3] / 255 * (1 - UI),
            FI = UI + WI;
          for (let LI = 0; LI < 3; LI++) II[sI + LI] = (SI.pixels[mI + LI] * HI * UI + II[sI + LI] * WI) / FI;
          II[sI + 3] = 255 * FI
        }
    }
    var yI = eI(44296),
      TI = eI(44303);
    const HI = new Map,
      vI = new Map,
      cI = new Map,
      JI = new Map;

    function BI() {
      HI.clear(), vI.clear(), cI.clear(), JI.clear()
    }

    function hI(II, LI, eI) {
      return `${LI}|${eI}|${II}`
    }

    function pI(II, LI, eI) {
      let AI = II.get(LI);
      return void 0 === AI && (AI = eI().catch((eI => {
        throw II.delete(LI), eI
      })), II.set(LI, AI)), AI
    }

    function zI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return vI.get(hI(II, LI, eI))
    }

    function dI(II, LI, eI, AI) {
      const XI = hI(II, LI, eI);
      return pI(HI, XI, (async () => {
        const aI = await wI(AI(II), LI, eI);
        return vI.set(XI, aI), aI
      }))
    }

    function CI(II, LI, eI, AI) {
      return pI(cI, hI(II, LI, eI), (async () => {
        const XI = AI(II),
          aI = await (0, yI.b)(XI, LI, eI);
        if (null !== aI) return aI;
        const KI = await wI(XI, LI, eI);
        return (0, TI.p)("encodeMs", (() => KI.toDataURL()))
      }))
    }
    async function wI(II, LI, eI) {
      let {
        top: GI,
        left: yI,
        right: HI,
        itemType: vI
      } = II;
      const [cI, JI, BI] = await Promise.all([mI(GI), mI(yI), mI(HI)]);
      return (0, TI.l)(!1), (0, TI.p)("rasterMs", (() => {
        const II = function(II, LI, eI, XI) {
            const aI = (0, AI.g)(eI, XI),
              KI = aI * AI.b.across,
              SI = aI * AI.b.down,
              GI = aI * AI.b.up,
              yI = Math.max(...LI.boxes.map((II => II[4]))),
              TI = eI / 2,
              HI = SI + (eI - SI - SI - yI * GI) / 2,
              vI = (II, LI, eI) => ({
                x: TI + (II - eI) * KI,
                y: HI - SI + (II + eI) * SI + (yI - LI) * GI
              }),
              cI = (II, eI, AI, XI, aI, KI) => ({
                origin: II,
                across: {
                  x: eI.x - II.x,
                  y: eI.y - II.y
                },
                down: {
                  x: AI.x - II.x,
                  y: AI.y - II.y
                },
                texture: XI,
                rect: LI.cropFaces ? aI : [0, 0, 1, 1],
                shade: KI
              }),
              JI = new Uint8ClampedArray(eI * eI * 4),
              BI = new Uint8Array(eI * eI),
              hI = AI.e;
            for (const [AI, pI, zI, dI, CI, wI] of LI.boxes) {
              const XI = cI(vI(dI, CI, wI), vI(dI, CI, zI), vI(dI, pI, wI), II.right, LI.frameEdges ? [0, 1 - CI, fI, 1 - pI] : [1 - wI, 1 - CI, 1 - zI, 1 - pI], hI.right),
                aI = cI(vI(AI, CI, wI), vI(dI, CI, wI), vI(AI, pI, wI), II.left, [AI, 1 - CI, dI, 1 - pI], hI.left),
                KI = cI(vI(AI, CI, zI), vI(dI, CI, zI), vI(AI, CI, wI), II.top, LI.frameEdges ? [AI, 1 - fI, dI, 1] : [AI, zI, dI, wI], hI.top);
              for (const II of [XI, aI, KI]) uI(JI, BI, eI, II)
            }
            return (0, AI.j)(JI, eI, XI, (II => 1 === BI[II])), JI
          }({
            top: cI,
            left: JI,
            right: BI
          }, function(II) {
            return "SlabBlock" === II ? aI : "PaneBlock" === II ? SI : "StairsBlock" === II ? KI : XI
          }(vI), LI, eI),
          GI = document.createElement("canvas");
        GI.width = LI, GI.height = LI;
        const yI = GI.getContext("2d", {
          willReadFrequently: !0
        });
        if (!yI) throw new Error("Failed to get 2D context");
        return yI.putImageData(new ImageData(II, LI, LI), 0, 0), GI
      }))
    }

    function mI(II) {
      return pI(JI, II, (async () => {
        const LI = await (0, yI.i)(II);
        return (0, TI.p)("textureMs", (() => {
          const II = document.createElement("canvas");
          II.width = LI.width, II.height = LI.height;
          const eI = II.getContext("2d", {
            willReadFrequently: !0
          });
          if (!eI) throw new Error("Failed to get 2D context");
          return eI.drawImage(LI, 0, 0), {
            width: LI.width,
            height: LI.height,
            pixels: eI.getImageData(0, 0, LI.width, LI.height).data
          }
        }))
      }))
    }
  },
  55086: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI,
      e: () => fI,
      g: () => KI,
      j: () => TI,
      n: () => GI
    });
    const AI = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      XI = .6,
      aI = {
        width: 2 * AI.across,
        height: 2 * AI.down + AI.up
      };

    function KI(II, LI) {
      const eI = LI > 0 ? LI + 1 : 0,
        KI = II * XI - LI / AI.across;
      return Math.max(0, Math.min(KI, (II - 2 * eI) / aI.height))
    }
    const SI = [15, 15, 15],
      fI = {
        top: 1,
        left: .85,
        right: .7
      };

    function GI(II, LI, eI, AI) {
      const {
        vertices: XI,
        uvs: SI,
        indices: fI,
        shades: GI
      } = II, uI = function(II, LI) {
        const eI = KI(II, LI),
          AI = aI.width * eI,
          XI = aI.height * eI;
        return {
          left: (II - AI) / 2,
          top: (II - XI) / 2,
          width: AI,
          height: XI
        }
      }(eI, AI), yI = new Float32Array(XI.length);
      for (let aI = 0; aI < XI.length; aI += 3) yI[aI] = uI.left + XI[aI] * uI.width, yI[aI + 1] = uI.top + XI[aI + 1] * uI.height, yI[aI + 2] = XI[aI + 2];
      const HI = new Float32Array(eI * eI).fill(-1 / 0),
        vI = new Uint8ClampedArray(eI * eI * 4),
        cI = 255 * II.alphaCutoff;
      for (let aI = 0; aI < fI.length; aI += 3) {
        const [II, AI, XI] = [fI[aI], fI[aI + 1], fI[aI + 2]], [KI, uI, TI] = [3 * II, 3 * AI, 3 * XI], [JI, BI, hI, pI, zI, dI] = [yI[KI], yI[KI + 1], yI[uI], yI[uI + 1], yI[TI], yI[TI + 1]], CI = (hI - JI) * (dI - BI) - (zI - JI) * (pI - BI);
        if (Math.abs(CI) < 1e-9) continue;
        const wI = GI[aI / 3],
          [mI, UI, sI, WI, FI, lI] = [SI[2 * II], SI[2 * II + 1], SI[2 * AI], SI[2 * AI + 1], SI[2 * XI], SI[2 * XI + 1]],
          nI = Math.max(0, Math.floor(Math.min(JI, hI, zI))),
          DI = Math.min(eI - 1, Math.ceil(Math.max(JI, hI, zI))),
          OI = Math.max(0, Math.floor(Math.min(BI, pI, dI))),
          MI = Math.min(eI - 1, Math.ceil(Math.max(BI, pI, dI)));
        for (let aI = OI; aI <= MI; aI++)
          for (let II = nI; II <= DI; II++) {
            const [AI, XI] = [II + .5, aI + .5], SI = ((AI - JI) * (dI - BI) - (zI - JI) * (XI - BI)) / CI, fI = ((hI - JI) * (XI - BI) - (AI - JI) * (pI - BI)) / CI, GI = 1 - SI - fI;
            if (GI < 0 || SI < 0 || fI < 0) continue;
            const nI = GI * yI[KI + 2] + SI * yI[uI + 2] + fI * yI[TI + 2],
              DI = aI * eI + II;
            if (nI <= HI[DI]) continue;
            const OI = Math.max(0, Math.min(LI.width - 1, Math.floor((GI * mI + SI * sI + fI * FI) * LI.width))),
              MI = 4 * (Math.max(0, Math.min(LI.height - 1, Math.floor((GI * UI + SI * WI + fI * lI) * LI.height))) * LI.width + OI);
            LI.pixels[MI + 3] < cI || (HI[DI] = nI, vI[4 * DI] = LI.pixels[MI] * wI, vI[4 * DI + 1] = LI.pixels[MI + 1] * wI, vI[4 * DI + 2] = LI.pixels[MI + 2] * wI, vI[4 * DI + 3] = 255)
          }
      }
      return TI(vI, eI, AI), vI
    }
    let uI = NaN,
      yI = new Int32Array(0);

    function TI(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LI => 0 !== II[4 * LI + 3];
      const XI = new Uint8Array(LI * LI);
      for (let SI = 0; SI < LI * LI; SI++) XI[SI] = AI(SI) ? 1 : 0;
      const aI = (II, eI) => II >= 0 && eI >= 0 && II < LI && eI < LI && 0 === XI[eI * LI + II],
        KI = new Float32Array(LI * LI).fill(1 / 0),
        fI = function(II) {
          if (II !== uI) {
            const LI = Math.ceil(II + 1),
              eI = [];
            for (let AI = -LI; AI <= LI; AI++)
              for (let XI = -LI; XI <= LI; XI++) {
                const LI = XI * XI + AI * AI;
                LI > 0 && LI < (II + 1) ** 2 && eI.push(XI, AI, LI)
              }
            uI = II, yI = Int32Array.from(eI)
          }
          return yI
        }(eI);
      for (let SI = 0; SI < LI; SI++)
        for (let II = 0; II < LI; II++) {
          if (1 === XI[SI * LI + II] && (aI(II - 1, SI) || aI(II + 1, SI) || aI(II, SI - 1) || aI(II, SI + 1)))
            for (let eI = 0; eI < fI.length; eI += 3) {
              const AI = II + fI[eI],
                XI = SI + fI[eI + 1];
              if (AI >= 0 && XI >= 0 && AI < LI && XI < LI) {
                const II = XI * LI + AI;
                KI[II] = Math.min(KI[II], fI[eI + 2])
              }
            }
        }
      for (let GI = 0; GI < LI * LI; GI++) 1 !== XI[GI] && KI[GI] !== 1 / 0 && (II.set(SI, 4 * GI), II[4 * GI + 3] = Math.round(255 * Math.min(1, eI + 1 - Math.sqrt(KI[GI]))))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);