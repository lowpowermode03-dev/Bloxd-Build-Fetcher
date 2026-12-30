(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var KK = __webpack_require__.u,
        wK = __webpack_require__.e,
        iK = {},
        pK = {};
      __webpack_require__.u = function(wK) {
        return KK(wK) + (iK.hasOwnProperty(wK) ? "?" + iK[wK] : "")
      }, __webpack_require__.e = function(aK) {
        return wK(aK).catch((function(wK) {
          var AK = pK.hasOwnProperty(aK) ? pK[aK] : 4;
          if (AK < 1) {
            var XK = KK(aK);
            if (wK.message = "Loading chunk " + aK + " failed after 4 retries.\n(" + XK + ")", wK.request = XK, iK[aK] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete pK[aK]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === wK.code) {
              var VK = __webpack_require__.miniCssF(aK);
              wK.message = wK.message.replace("Loading chunk", "Loading CSS chunk").replace(XK, VK), wK.request = VK, "function" === typeof reportError ? reportError(wK) : console.error(wK);
              var rK = [];
              return __webpack_require__.f.j(aK, rK), Promise.all(rK)
            }
            throw wK
          }
          return new Promise((function(KK) {
            var wK = 4 - AK + 1;
            setTimeout((function() {
              var wK = "cache-bust=" + Date.now();
              iK[aK] = wK, pK[aK] = AK - 1, KK(__webpack_require__.e(aK))
            }), function(KK) {
              return 500 * Math.pow(2, KK)
            }(wK))
          }))
        }))
      }
    }
  })();
  const KK = Math.SQRT1_2,
    wK = Math.SQRT1_2 / 2,
    iK = Math.sqrt(3) / 2,
    pK = 2 * KK,
    aK = 2 * wK + iK;

  function AK(wK, iK) {
    const pK = iK > 0 ? iK + 1 : 0,
      AK = .6 * wK - iK / KK;
    return Math.max(0, Math.min(AK, (wK - 2 * pK) / aK))
  }
  const XK = [15, 15, 15],
    VK = {
      top: 1,
      left: .85,
      right: .7
    };

  function rK(KK, wK, iK, XK) {
    const {
      vertices: VK,
      uvs: rK,
      indices: QK,
      shades: WK
    } = KK, vK = function(KK, wK) {
      const iK = AK(KK, wK),
        XK = pK * iK,
        VK = aK * iK;
      return {
        left: (KK - XK) / 2,
        top: (KK - VK) / 2,
        width: XK,
        height: VK
      }
    }(iK, XK), sK = new Float32Array(VK.length);
    for (let pK = 0; pK < VK.length; pK += 3) sK[pK] = vK.left + VK[pK] * vK.width, sK[pK + 1] = vK.top + VK[pK + 1] * vK.height, sK[pK + 2] = VK[pK + 2];
    const jK = new Float32Array(iK * iK).fill(-1 / 0),
      tK = new Uint8ClampedArray(iK * iK * 4),
      RK = 255 * KK.alphaCutoff;
    for (let pK = 0; pK < QK.length; pK += 3) {
      const [KK, aK, AK] = [QK[pK], QK[pK + 1], QK[pK + 2]], [XK, VK, UK] = [3 * KK, 3 * aK, 3 * AK], [vK, cK, PK, uK, YK, qK] = [sK[XK], sK[XK + 1], sK[VK], sK[VK + 1], sK[UK], sK[UK + 1]], gK = (PK - vK) * (qK - cK) - (YK - vK) * (uK - cK);
      if (Math.abs(gK) < 1e-9) continue;
      const IK = WK[pK / 3],
        [LK, HK, hK, NK, bK, CK] = [rK[2 * KK], rK[2 * KK + 1], rK[2 * aK], rK[2 * aK + 1], rK[2 * AK], rK[2 * AK + 1]],
        DK = Math.max(0, Math.floor(Math.min(vK, PK, YK))),
        JK = Math.min(iK - 1, Math.ceil(Math.max(vK, PK, YK))),
        MK = Math.max(0, Math.floor(Math.min(cK, uK, qK))),
        OK = Math.min(iK - 1, Math.ceil(Math.max(cK, uK, qK)));
      for (let pK = MK; pK <= OK; pK++)
        for (let KK = DK; KK <= JK; KK++) {
          const [aK, AK] = [KK + .5, pK + .5], rK = ((aK - vK) * (qK - cK) - (YK - vK) * (AK - cK)) / gK, QK = ((PK - vK) * (AK - cK) - (aK - vK) * (uK - cK)) / gK, WK = 1 - rK - QK;
          if (WK < 0 || rK < 0 || QK < 0) continue;
          const DK = WK * sK[XK + 2] + rK * sK[VK + 2] + QK * sK[UK + 2],
            JK = pK * iK + KK;
          if (DK <= jK[JK]) continue;
          const MK = Math.max(0, Math.min(wK.width - 1, Math.floor((WK * LK + rK * hK + QK * bK) * wK.width))),
            OK = 4 * (Math.max(0, Math.min(wK.height - 1, Math.floor((WK * HK + rK * NK + QK * CK) * wK.height))) * wK.width + MK);
          wK.pixels[OK + 3] < RK || (jK[JK] = DK, tK[4 * JK] = wK.pixels[OK] * IK, tK[4 * JK + 1] = wK.pixels[OK + 1] * IK, tK[4 * JK + 2] = wK.pixels[OK + 2] * IK, tK[4 * JK + 3] = 255)
        }
    }
    return UK(tK, iK, XK), tK
  }
  let QK = NaN,
    WK = new Int32Array(0);

  function UK(KK, wK, iK) {
    let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : wK => 0 !== KK[4 * wK + 3];
    const aK = new Uint8Array(wK * wK);
    for (let XK = 0; XK < wK * wK; XK++) aK[XK] = pK(XK) ? 1 : 0;
    const AK = (KK, iK) => KK >= 0 && iK >= 0 && KK < wK && iK < wK && 0 === aK[iK * wK + KK],
      VK = new Float32Array(wK * wK).fill(1 / 0),
      rK = function(KK) {
        if (KK !== QK) {
          const wK = Math.ceil(KK + 1),
            iK = [];
          for (let pK = -wK; pK <= wK; pK++)
            for (let aK = -wK; aK <= wK; aK++) {
              const wK = aK * aK + pK * pK;
              wK > 0 && wK < (KK + 1) ** 2 && iK.push(aK, pK, wK)
            }
          QK = KK, WK = Int32Array.from(iK)
        }
        return WK
      }(iK);
    for (let XK = 0; XK < wK; XK++)
      for (let KK = 0; KK < wK; KK++) {
        if (1 === aK[XK * wK + KK] && (AK(KK - 1, XK) || AK(KK + 1, XK) || AK(KK, XK - 1) || AK(KK, XK + 1)))
          for (let iK = 0; iK < rK.length; iK += 3) {
            const pK = KK + rK[iK],
              aK = XK + rK[iK + 1];
            if (pK >= 0 && aK >= 0 && pK < wK && aK < wK) {
              const KK = aK * wK + pK;
              VK[KK] = Math.min(VK[KK], rK[iK + 2])
            }
          }
      }
    for (let QK = 0; QK < wK * wK; QK++) 1 !== aK[QK] && VK[QK] !== 1 / 0 && (KK.set(XK, 4 * QK), KK[4 * QK + 3] = Math.round(255 * Math.min(1, iK + 1 - Math.sqrt(VK[QK]))))
  }
  const vK = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    sK = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    jK = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    },
    tK = {
      boxes: [
        [0, 0, 7 / 16, 1, 1, 9 / 16]
      ],
      cropFaces: !0,
      frameEdges: !0
    },
    RK = 1 / 32;
  const cK = 1e-6;

  function PK(KK, wK, iK, pK) {
    let {
      origin: aK,
      across: AK,
      down: XK,
      texture: VK,
      rect: [rK, QK, WK, UK],
      shade: vK
    } = pK;
    const sK = AK.x * XK.y - AK.y * XK.x;
    if (Math.abs(sK) < 1e-9) return;
    const jK = [aK.x, aK.x + AK.x, aK.x + XK.x, aK.x + AK.x + XK.x],
      tK = [aK.y, aK.y + AK.y, aK.y + XK.y, aK.y + AK.y + XK.y],
      RK = Math.max(0, Math.floor(Math.min(...jK))),
      PK = Math.min(iK - 1, Math.ceil(Math.max(...jK))),
      uK = Math.max(0, Math.floor(Math.min(...tK))),
      YK = Math.min(iK - 1, Math.ceil(Math.max(...tK)));
    for (let qK = uK; qK <= YK; qK++)
      for (let pK = RK; pK <= PK; pK++) {
        const jK = pK + .5 - aK.x,
          tK = qK + .5 - aK.y,
          RK = (jK * XK.y - tK * XK.x) / sK,
          PK = (AK.x * tK - AK.y * jK) / sK;
        if (RK < -cK || RK > 1 + cK || PK < -cK || PK > 1 + cK) continue;
        const uK = qK * iK + pK;
        wK[uK] = 1;
        const YK = rK + Math.min(Math.max(RK, 0), 1) * (WK - rK),
          gK = QK + Math.min(Math.max(PK, 0), 1) * (UK - QK),
          IK = Math.min(VK.width - 1, Math.floor(YK * VK.width)),
          LK = 4 * (Math.min(VK.height - 1, Math.floor(gK * VK.height)) * VK.width + IK),
          HK = VK.pixels[LK + 3] / 255;
        if (0 === HK) continue;
        const hK = 4 * uK,
          NK = KK[hK + 3] / 255 * (1 - HK),
          bK = HK + NK;
        for (let wK = 0; wK < 3; wK++) KK[hK + wK] = (VK.pixels[LK + wK] * vK * HK + KK[hK + wK] * NK) / bK;
        KK[hK + 3] = 255 * bK
      }
  }
  const uK = {
    0: 1,
    2: 3,
    3: 1,
    4: 2,
    6: 4
  };
  async function YK(KK) {
    const wK = new DataView(KK.buffer, KK.byteOffset, KK.byteLength);
    if (KK.length < 33 || 2303741511 !== wK.getUint32(0) || 218765834 !== wK.getUint32(4)) throw new Error("not a PNG");
    const iK = wK.getUint32(16),
      pK = wK.getUint32(20),
      [aK, AK, , , XK] = KK.subarray(24, 29),
      VK = uK[AK],
      rK = 3 === AK;
    if (void 0 === VK || 0 !== XK || !(8 === aK || 1 === VK && [1, 2, 4].includes(aK))) throw new Error(`a PNG of colour type ${AK}, ${aK} bits, interlace ${XK}`);
    if (iK < 1 || pK < 1 || iK * pK > 1048576) throw new Error(`a PNG of ${iK}x${pK}`);
    let QK = new Uint8Array(0);
    const WK = [];
    for (let RK = 33; RK + 12 <= KK.length;) {
      const iK = wK.getUint32(RK),
        pK = String.fromCharCode(...KK.subarray(RK + 4, RK + 8)),
        aK = KK.slice(RK + 8, RK + 8 + iK);
      if ("PLTE" === pK) {
        QK = new Uint8Array(iK / 3 * 4).fill(255);
        for (let KK = 0; KK < iK; KK++) QK[4 * Math.floor(KK / 3) + KK % 3] = aK[KK]
      } else if ("tRNS" === pK) {
        if (!rK) throw new Error("a PNG with a transparent colour key");
        for (let KK = 0; KK < iK; KK++) QK[4 * KK + 3] = aK[KK]
      } else "IDAT" === pK && WK.push(aK);
      RK += 12 + iK
    }
    const UK = new Uint8Array(await new Response(new Blob(WK).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),
      vK = Math.ceil(iK * VK * aK / 8);
    if (UK.length !== (vK + 1) * pK) throw new Error(`a PNG's image data is ${UK.length} bytes, not ${(vK+1)*pK}`);
    ! function(KK, wK, iK, pK) {
      for (let aK = 0; aK < iK; aK++) {
        const iK = aK * (wK + 1) + 1,
          AK = KK[iK - 1];
        if (AK > 4) throw new Error(`a PNG row filter ${AK}`);
        for (let XK = 0; 0 !== AK && XK < wK; XK++) {
          const VK = XK >= pK ? KK[iK + XK - pK] : 0,
            rK = aK > 0 ? KK[iK + XK - wK - 1] : 0;
          let QK = VK;
          if (2 === AK) QK = rK;
          else if (3 === AK) QK = VK + rK >> 1;
          else if (4 === AK) {
            const AK = XK >= pK && aK > 0 ? KK[iK + XK - wK - 1 - pK] : 0,
              WK = Math.abs(rK - AK),
              UK = Math.abs(VK - AK),
              vK = Math.abs(VK + rK - 2 * AK);
            QK = WK <= UK && WK <= vK ? VK : UK <= vK ? rK : AK
          }
          KK[iK + XK] += QK
        }
      }
    }(UK, vK, pK, Math.ceil(VK * aK / 8));
    const sK = new Uint8Array(iK * pK * 4),
      jK = (1 << aK) - 1,
      tK = 255 / jK;
    for (let RK = 0, cK = 0; RK < pK; RK++) {
      const KK = RK * (vK + 1) + 1;
      for (let wK = 0; wK < iK; wK++, cK += 4) {
        if (1 === VK) {
          const iK = wK * aK,
            pK = UK[KK + (iK >> 3)] >> 8 - aK - (7 & iK) & jK;
          if (rK) {
            if (4 * pK >= QK.length) throw new Error("a PNG palette index past its palette");
            sK.set(QK.subarray(4 * pK, 4 * pK + 4), cK)
          } else sK.fill(pK * tK, cK, cK + 3), sK[cK + 3] = 255;
          continue
        }
        const iK = KK + wK * VK,
          pK = VK > 2;
        sK[cK] = UK[iK], sK[cK + 1] = UK[pK ? iK + 1 : iK], sK[cK + 2] = UK[pK ? iK + 2 : iK], sK[cK + 3] = VK % 2 === 0 ? UK[iK + VK - 1] : 255
      }
    }
    return {
      width: iK,
      height: pK,
      pixels: sK
    }
  }

  function qK(KK, wK, iK, pK, aK) {
    let [AK, XK] = wK, [VK, rK] = pK;
    const QK = new Float64Array(7),
      WK = (wK, iK, pK, aK) => {
        QK.fill(0);
        for (let XK = iK; XK < aK; XK++)
          for (let iK = wK; iK < pK; iK++) {
            const wK = 4 * (XK * AK + iK),
              pK = KK[wK + 3];
            QK[3] += pK;
            for (let iK = 0; iK < 3; iK++) QK[iK] += KK[wK + iK] * pK, QK[4 + iK] += KK[wK + iK]
          }
      },
      UK = (KK, wK, iK) => Math.floor(Math.max(KK, 0) * iK / wK),
      vK = (KK, wK, iK) => Math.min(Math.ceil((Math.min(KK, wK - 1) + 1) * iK / wK), iK);
    for (let sK = 0, jK = 0; sK < rK; sK++) {
      const [KK, wK] = [UK(sK, rK, XK), vK(sK, rK, XK)];
      for (let pK = 0; pK < VK; pK++, jK += 4) {
        const [tK, RK] = [UK(pK, VK, AK), vK(pK, VK, AK)], cK = (RK - tK) * (wK - KK);
        WK(tK, KK, RK, wK);
        let [PK, uK] = [QK[3], 0];
        if (iK[jK + 3] = Math.round(PK / cK), 0 === PK) {
          const [KK, wK, iK] = QK.subarray(4);
          aK && (WK(UK(pK - 2, VK, AK), UK(sK - 2, rK, XK), vK(pK + 2, VK, AK), vK(sK + 2, rK, XK)), PK = QK[3]), 0 === PK && (QK.set([KK, wK, iK], 4), [PK, uK] = [cK, 4])
        }
        for (let KK = 0; KK < 3; KK++) iK[jK + KK] = Math.round(QK[uK + KK] / PK)
      }
    }
  }
  async function gK(KK, wK, iK) {
    const pK = await YK(KK);
    if (wK) {
      const KK = 4 * pK.width,
        wK = new Uint8Array(pK.pixels.length);
      for (let iK = 0; iK < pK.height; iK++) wK.set(pK.pixels.subarray(iK * KK, (iK + 1) * KK), (pK.height - 1 - iK) * KK);
      pK.pixels = wK
    }
    return function(KK, wK) {
      const {
        width: iK,
        height: pK
      } = KK, aK = 32 - Math.clz32(Math.max(iK, pK)), AK = Array.from({
        length: aK
      }, ((KK, wK) => [Math.max(iK >> wK, 1), Math.max(pK >> wK, 1)])), XK = new Uint8Array(AK.reduce(((KK, wK) => {
        let [iK, pK] = wK;
        return KK + iK * pK * 4
      }), 0));
      let VK = KK.pixels,
        rK = AK[0],
        QK = 0;
      for (const [WK, UK] of AK.entries()) {
        const KK = XK.subarray(QK, QK + UK[0] * UK[1] * 4);
        0 !== WK || wK ? qK(VK, rK, KK, UK, wK) : KK.set(VK), VK = KK, rK = UK, QK += KK.length
      }
      return {
        width: iK,
        height: pK,
        texels: XK
      }
    }(pK, iK)
  }

  function IK(KK, wK, iK) {
    const pK = KK.get(wK);
    if (void 0 === pK) throw new Error(`no ${iK} was sent for ${wK.slice(0,100)}`);
    return pK
  }
  const LK = {
      pixelsOf(KK) {
        const wK = new OffscreenCanvas(KK.width, KK.height),
          iK = wK.getContext("2d", {
            willReadFrequently: !0
          });
        if (!iK) throw new Error("no 2D context");
        return iK.drawImage(KK, 0, 0), KK.close(), {
          width: wK.width,
          height: wK.height,
          pixels: iK.getImageData(0, 0, wK.width, wK.height).data
        }
      },
      async encode(KK, wK) {
        const iK = new OffscreenCanvas(wK, wK),
          pK = iK.getContext("2d", {
            willReadFrequently: !0
          });
        if (!pK) throw new Error("no 2D context");
        pK.putImageData(new ImageData(KK, wK, wK), 0, 0);
        const aK = await iK.convertToBlob();
        return new Promise(((KK, wK) => {
          const iK = new FileReader;
          iK.onload = () => {
            KK(iK.result)
          }, iK.onerror = () => {
            var KK;
            wK(null !== (KK = iK.error) && void 0 !== KK ? KK : new Error("the icon did not encode"))
          }, iK.readAsDataURL(aK)
        }))
      }
    },
    HK = globalThis.WorkerGlobalScope;
  void 0 !== HK && globalThis instanceof HK && function(pK, aK) {
    const XK = new Map,
      QK = new Map,
      WK = (KK, wK, iK) => {
        (async () => {
          try {
            pK.postMessage({
              type: "drawn",
              id: KK,
              url: await aK.encode(iK(), wK)
            })
          } catch (AK) {
            pK.postMessage({
              type: "failed",
              message: String(AK)
            })
          }
        })()
      };
    pK.onmessage = cK => {
      let {
        data: uK
      } = cK;
      if ("texture" === uK.type) XK.set(uK.key, aK.pixelsOf(uK.bitmap));
      else if ("sheet" === uK.type) {
        const {
          width: KK,
          pixels: wK
        } = aK.pixelsOf(uK.bitmap);
        for (const {
            key: iK,
            top: pK,
            size: aK
          }
          of uK.cells) XK.set(iK, {
          width: aK,
          height: aK,
          pixels: wK.slice(pK * KK * 4, (pK + aK) * KK * 4)
        })
      } else if ("model" === uK.type) QK.set(uK.name, {
        geometry: uK.geometry,
        texture: aK.pixelsOf(uK.bitmap)
      });
      else if ("draw" === uK.type) {
        const {
          id: pK,
          top: aK,
          left: rK,
          right: QK,
          itemType: cK,
          size: YK,
          outlineWidth: qK
        } = uK;
        WK(pK, YK, (() => function(pK, aK, XK, rK) {
          const QK = AK(XK, rK),
            WK = QK * KK,
            vK = QK * wK,
            sK = QK * iK,
            jK = Math.max(...aK.boxes.map((KK => KK[4]))),
            tK = XK / 2,
            cK = vK + (XK - vK - vK - jK * sK) / 2,
            uK = (KK, wK, iK) => ({
              x: tK + (KK - iK) * WK,
              y: cK - vK + (KK + iK) * vK + (jK - wK) * sK
            }),
            YK = (KK, wK, iK, pK, AK, XK) => ({
              origin: KK,
              across: {
                x: wK.x - KK.x,
                y: wK.y - KK.y
              },
              down: {
                x: iK.x - KK.x,
                y: iK.y - KK.y
              },
              texture: pK,
              rect: aK.cropFaces ? AK : [0, 0, 1, 1],
              shade: XK
            }),
            qK = new Uint8ClampedArray(XK * XK * 4),
            gK = new Uint8Array(XK * XK),
            IK = VK;
          for (const [KK, wK, iK, AK, VK, UK] of aK.boxes) {
            const rK = YK(uK(AK, VK, UK), uK(AK, VK, iK), uK(AK, wK, UK), pK.right, aK.frameEdges ? [0, 1 - VK, RK, 1 - wK] : [1 - UK, 1 - VK, 1 - iK, 1 - wK], IK.right),
              QK = YK(uK(KK, VK, UK), uK(AK, VK, UK), uK(KK, wK, UK), pK.left, [KK, 1 - VK, AK, 1 - wK], IK.left),
              WK = YK(uK(KK, VK, iK), uK(AK, VK, iK), uK(KK, VK, UK), pK.top, aK.frameEdges ? [KK, .96875, AK, 1] : [KK, iK, AK, UK], IK.top);
            for (const KK of [rK, QK, WK]) PK(qK, gK, XK, KK)
          }
          return UK(qK, XK, rK, (KK => 1 === gK[KK])), qK
        }({
          top: IK(XK, aK, "texture"),
          left: IK(XK, rK, "texture"),
          right: IK(XK, QK, "texture")
        }, function(KK) {
          return "SlabBlock" === KK ? sK : "PaneBlock" === KK ? tK : "StairsBlock" === KK ? jK : vK
        }(cK), YK, qK)))
      } else if ("levels" === uK.type) {
        const {
          id: KK,
          png: wK,
          flipY: iK,
          bleed: aK
        } = uK;
        gK(wK, iK, aK).then((wK => {
          pK.postMessage({
            type: "levels",
            id: KK,
            image: wK
          }, [wK.texels.buffer])
        }), (wK => {
          console.warn("[blockIconWorker] the GPU makes an image's levels", wK), pK.postMessage({
            type: "levels",
            id: KK,
            image: null
          })
        }))
      } else {
        const {
          id: KK,
          name: wK,
          size: iK,
          outlineWidth: pK
        } = uK;
        WK(KK, iK, (() => {
          const {
            geometry: KK,
            texture: aK
          } = IK(QK, wK, "model");
          return rK(KK, aK, iK, pK)
        }))
      }
    }, pK.postMessage({
      type: "started"
    })
  }(globalThis, LK)
})();