export const id = 1;
export const ids = [1];
export const modules = {
  44964: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      drawBlockIcon: () => gK,
      drawBlockIconUrl: () => IK,
      getDrawnBlockIcon: () => qK,
      resetBlockIconDrawingForTests: () => PK
    });
    var pK = iK(44973);
    const aK = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      AK = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      XK = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      },
      VK = {
        boxes: [
          [0, 0, 7 / 16, 1, 1, 9 / 16]
        ],
        cropFaces: !0,
        frameEdges: !0
      },
      rK = 1 / 32;
    const QK = 1e-6;

    function WK(KK, wK, iK, pK) {
      let {
        origin: aK,
        across: AK,
        down: XK,
        texture: VK,
        rect: [rK, WK, UK, vK],
        shade: sK
      } = pK;
      const jK = AK.x * XK.y - AK.y * XK.x;
      if (Math.abs(jK) < 1e-9) return;
      const tK = [aK.x, aK.x + AK.x, aK.x + XK.x, aK.x + AK.x + XK.x],
        RK = [aK.y, aK.y + AK.y, aK.y + XK.y, aK.y + AK.y + XK.y],
        cK = Math.max(0, Math.floor(Math.min(...tK))),
        PK = Math.min(iK - 1, Math.ceil(Math.max(...tK))),
        uK = Math.max(0, Math.floor(Math.min(...RK))),
        YK = Math.min(iK - 1, Math.ceil(Math.max(...RK)));
      for (let qK = uK; qK <= YK; qK++)
        for (let pK = cK; pK <= PK; pK++) {
          const tK = pK + .5 - aK.x,
            RK = qK + .5 - aK.y,
            cK = (tK * XK.y - RK * XK.x) / jK,
            PK = (AK.x * RK - AK.y * tK) / jK;
          if (cK < -QK || cK > 1 + QK || PK < -QK || PK > 1 + QK) continue;
          const uK = qK * iK + pK;
          wK[uK] = 1;
          const YK = rK + Math.min(Math.max(cK, 0), 1) * (UK - rK),
            gK = WK + Math.min(Math.max(PK, 0), 1) * (vK - WK),
            IK = Math.min(VK.width - 1, Math.floor(YK * VK.width)),
            LK = 4 * (Math.min(VK.height - 1, Math.floor(gK * VK.height)) * VK.width + IK),
            HK = VK.pixels[LK + 3] / 255;
          if (0 === HK) continue;
          const hK = 4 * uK,
            NK = KK[hK + 3] / 255 * (1 - HK),
            bK = HK + NK;
          for (let wK = 0; wK < 3; wK++) KK[hK + wK] = (VK.pixels[LK + wK] * sK * HK + KK[hK + wK] * NK) / bK;
          KK[hK + 3] = 255 * bK
        }
    }
    var UK = iK(44729),
      vK = iK(44706),
      sK = iK(44734);
    const jK = new Map,
      tK = new Map,
      RK = new Map,
      cK = new Map;

    function PK() {
      jK.clear(), tK.clear(), RK.clear(), cK.clear()
    }

    function uK(KK, wK, iK) {
      return `${wK}|${iK}|${KK}`
    }

    function YK(KK, wK, iK) {
      let pK = KK.get(wK);
      return void 0 === pK && (pK = iK().catch((iK => {
        throw KK.delete(wK), iK
      })), KK.set(wK, pK)), pK
    }

    function qK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return tK.get(uK(KK, wK, iK))
    }

    function gK(KK, wK, iK, pK) {
      const aK = uK(KK, wK, iK);
      return YK(jK, aK, (async () => {
        const AK = await LK(pK(KK), wK, iK);
        return tK.set(aK, AK), AK
      }))
    }

    function IK(KK, wK, iK, pK) {
      return YK(RK, uK(KK, wK, iK), (async () => {
        const aK = pK(KK),
          AK = await (0, vK.b)(aK, wK, iK);
        if (null !== AK) return AK;
        const XK = await LK(aK, wK, iK);
        return (0, sK.q)("encodeMs", (() => XK.toDataURL()))
      }))
    }
    async function LK(KK, wK, iK) {
      let {
        top: QK,
        left: UK,
        right: vK,
        itemType: jK
      } = KK;
      const [tK, RK, cK] = await Promise.all([HK(QK), HK(UK), HK(vK)]);
      return (0, sK.l)(!1), (0, sK.q)("rasterMs", (() => {
        const KK = function(KK, wK, iK, aK) {
            const AK = (0, pK.j)(iK, aK),
              XK = AK * pK.e.across,
              VK = AK * pK.e.down,
              QK = AK * pK.e.up,
              UK = Math.max(...wK.boxes.map((KK => KK[4]))),
              vK = iK / 2,
              sK = VK + (iK - VK - VK - UK * QK) / 2,
              jK = (KK, wK, iK) => ({
                x: vK + (KK - iK) * XK,
                y: sK - VK + (KK + iK) * VK + (UK - wK) * QK
              }),
              tK = (KK, iK, pK, aK, AK, XK) => ({
                origin: KK,
                across: {
                  x: iK.x - KK.x,
                  y: iK.y - KK.y
                },
                down: {
                  x: pK.x - KK.x,
                  y: pK.y - KK.y
                },
                texture: aK,
                rect: wK.cropFaces ? AK : [0, 0, 1, 1],
                shade: XK
              }),
              RK = new Uint8ClampedArray(iK * iK * 4),
              cK = new Uint8Array(iK * iK),
              PK = pK.h;
            for (const [pK, uK, YK, qK, gK, IK] of wK.boxes) {
              const aK = tK(jK(qK, gK, IK), jK(qK, gK, YK), jK(qK, uK, IK), KK.right, wK.frameEdges ? [0, 1 - gK, rK, 1 - uK] : [1 - IK, 1 - gK, 1 - YK, 1 - uK], PK.right),
                AK = tK(jK(pK, gK, IK), jK(qK, gK, IK), jK(pK, uK, IK), KK.left, [pK, 1 - gK, qK, 1 - uK], PK.left),
                XK = tK(jK(pK, gK, YK), jK(qK, gK, YK), jK(pK, gK, IK), KK.top, wK.frameEdges ? [pK, 1 - rK, qK, 1] : [pK, YK, qK, IK], PK.top);
              for (const KK of [aK, AK, XK]) WK(RK, cK, iK, KK)
            }
            return (0, pK.k)(RK, iK, aK, (KK => 1 === cK[KK])), RK
          }({
            top: tK,
            left: RK,
            right: cK
          }, function(KK) {
            return "SlabBlock" === KK ? AK : "PaneBlock" === KK ? VK : "StairsBlock" === KK ? XK : aK
          }(jK), wK, iK),
          QK = document.createElement("canvas");
        QK.width = wK, QK.height = wK;
        const UK = QK.getContext("2d", {
          willReadFrequently: !0
        });
        if (!UK) throw new Error("Failed to get 2D context");
        return UK.putImageData(new ImageData(KK, wK, wK), 0, 0), QK
      }))
    }

    function HK(KK) {
      return YK(cK, (0, UK.f)(KK), (async () => {
        if ("string" === typeof KK) return hK(KK);
        const {
          sheetUrl: wK,
          top: iK,
          size: pK,
          fileUrl: aK
        } = KK;
        try {
          return NK(await (0, vK.q)(wK), iK, pK, pK)
        } catch {
          return hK(aK)
        }
      }))
    }
    async function hK(KK) {
      const wK = await (0, vK.p)(KK);
      return NK(wK, 0, wK.width, wK.height)
    }

    function NK(KK, wK, iK, pK) {
      return (0, sK.q)("textureMs", (() => {
        const aK = document.createElement("canvas");
        aK.width = iK, aK.height = pK;
        const AK = aK.getContext("2d", {
          willReadFrequently: !0
        });
        if (!AK) throw new Error("Failed to get 2D context");
        return AK.drawImage(KK, 0, wK, iK, pK, 0, 0, iK, pK), {
          width: iK,
          height: pK,
          pixels: AK.getImageData(0, 0, iK, pK).data
        }
      }))
    }
  },
  44973: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK,
      h: () => rK,
      j: () => XK,
      k: () => vK,
      o: () => QK
    });
    const pK = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      aK = .6,
      AK = {
        width: 2 * pK.across,
        height: 2 * pK.down + pK.up
      };

    function XK(KK, wK) {
      const iK = wK > 0 ? wK + 1 : 0,
        XK = KK * aK - wK / pK.across;
      return Math.max(0, Math.min(XK, (KK - 2 * iK) / AK.height))
    }
    const VK = [15, 15, 15],
      rK = {
        top: 1,
        left: .85,
        right: .7
      };

    function QK(KK, wK, iK, pK) {
      const {
        vertices: aK,
        uvs: VK,
        indices: rK,
        shades: QK
      } = KK, WK = function(KK, wK) {
        const iK = XK(KK, wK),
          pK = AK.width * iK,
          aK = AK.height * iK;
        return {
          left: (KK - pK) / 2,
          top: (KK - aK) / 2,
          width: pK,
          height: aK
        }
      }(iK, pK), UK = new Float32Array(aK.length);
      for (let AK = 0; AK < aK.length; AK += 3) UK[AK] = WK.left + aK[AK] * WK.width, UK[AK + 1] = WK.top + aK[AK + 1] * WK.height, UK[AK + 2] = aK[AK + 2];
      const sK = new Float32Array(iK * iK).fill(-1 / 0),
        jK = new Uint8ClampedArray(iK * iK * 4),
        tK = 255 * KK.alphaCutoff;
      for (let AK = 0; AK < rK.length; AK += 3) {
        const [KK, pK, aK] = [rK[AK], rK[AK + 1], rK[AK + 2]], [XK, WK, vK] = [3 * KK, 3 * pK, 3 * aK], [RK, cK, PK, uK, YK, qK] = [UK[XK], UK[XK + 1], UK[WK], UK[WK + 1], UK[vK], UK[vK + 1]], gK = (PK - RK) * (qK - cK) - (YK - RK) * (uK - cK);
        if (Math.abs(gK) < 1e-9) continue;
        const IK = QK[AK / 3],
          [LK, HK, hK, NK, bK, CK] = [VK[2 * KK], VK[2 * KK + 1], VK[2 * pK], VK[2 * pK + 1], VK[2 * aK], VK[2 * aK + 1]],
          DK = Math.max(0, Math.floor(Math.min(RK, PK, YK))),
          JK = Math.min(iK - 1, Math.ceil(Math.max(RK, PK, YK))),
          MK = Math.max(0, Math.floor(Math.min(cK, uK, qK))),
          OK = Math.min(iK - 1, Math.ceil(Math.max(cK, uK, qK)));
        for (let AK = MK; AK <= OK; AK++)
          for (let KK = DK; KK <= JK; KK++) {
            const [pK, aK] = [KK + .5, AK + .5], VK = ((pK - RK) * (qK - cK) - (YK - RK) * (aK - cK)) / gK, rK = ((PK - RK) * (aK - cK) - (pK - RK) * (uK - cK)) / gK, QK = 1 - VK - rK;
            if (QK < 0 || VK < 0 || rK < 0) continue;
            const DK = QK * UK[XK + 2] + VK * UK[WK + 2] + rK * UK[vK + 2],
              JK = AK * iK + KK;
            if (DK <= sK[JK]) continue;
            const MK = Math.max(0, Math.min(wK.width - 1, Math.floor((QK * LK + VK * hK + rK * bK) * wK.width))),
              OK = 4 * (Math.max(0, Math.min(wK.height - 1, Math.floor((QK * HK + VK * NK + rK * CK) * wK.height))) * wK.width + MK);
            wK.pixels[OK + 3] < tK || (sK[JK] = DK, jK[4 * JK] = wK.pixels[OK] * IK, jK[4 * JK + 1] = wK.pixels[OK + 1] * IK, jK[4 * JK + 2] = wK.pixels[OK + 2] * IK, jK[4 * JK + 3] = 255)
          }
      }
      return vK(jK, iK, pK), jK
    }
    let WK = NaN,
      UK = new Int32Array(0);

    function vK(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : wK => 0 !== KK[4 * wK + 3];
      const aK = new Uint8Array(wK * wK);
      for (let VK = 0; VK < wK * wK; VK++) aK[VK] = pK(VK) ? 1 : 0;
      const AK = (KK, iK) => KK >= 0 && iK >= 0 && KK < wK && iK < wK && 0 === aK[iK * wK + KK],
        XK = new Float32Array(wK * wK).fill(1 / 0),
        rK = function(KK) {
          if (KK !== WK) {
            const wK = Math.ceil(KK + 1),
              iK = [];
            for (let pK = -wK; pK <= wK; pK++)
              for (let aK = -wK; aK <= wK; aK++) {
                const wK = aK * aK + pK * pK;
                wK > 0 && wK < (KK + 1) ** 2 && iK.push(aK, pK, wK)
              }
            WK = KK, UK = Int32Array.from(iK)
          }
          return UK
        }(iK);
      for (let VK = 0; VK < wK; VK++)
        for (let KK = 0; KK < wK; KK++) {
          if (1 === aK[VK * wK + KK] && (AK(KK - 1, VK) || AK(KK + 1, VK) || AK(KK, VK - 1) || AK(KK, VK + 1)))
            for (let iK = 0; iK < rK.length; iK += 3) {
              const pK = KK + rK[iK],
                aK = VK + rK[iK + 1];
              if (pK >= 0 && aK >= 0 && pK < wK && aK < wK) {
                const KK = aK * wK + pK;
                XK[KK] = Math.min(XK[KK], rK[iK + 2])
              }
            }
        }
      for (let QK = 0; QK < wK * wK; QK++) 1 !== aK[QK] && XK[QK] !== 1 / 0 && (KK.set(VK, 4 * QK), KK[4 * QK + 3] = Math.round(255 * Math.min(1, iK + 1 - Math.sqrt(XK[QK]))))
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);