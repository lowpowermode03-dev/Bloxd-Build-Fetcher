(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var VV = __webpack_require__.u,
        GV = __webpack_require__.e,
        FV = {},
        kV = {};
      __webpack_require__.u = function(GV) {
        return VV(GV) + (FV.hasOwnProperty(GV) ? "?" + FV[GV] : "")
      }, __webpack_require__.e = function(iV) {
        return GV(iV).catch((function(GV) {
          var lV = kV.hasOwnProperty(iV) ? kV[iV] : 4;
          if (lV < 1) {
            var fV = VV(iV);
            if (GV.message = "Loading chunk " + iV + " failed after 4 retries.\n(" + fV + ")", GV.request = fV, FV[iV] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete kV[iV]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === GV.code) {
              var KV = __webpack_require__.miniCssF(iV);
              GV.message = GV.message.replace("Loading chunk", "Loading CSS chunk").replace(fV, KV), GV.request = KV, "function" === typeof reportError ? reportError(GV) : console.error(GV);
              var yV = [];
              return __webpack_require__.f.j(iV, yV), Promise.all(yV)
            }
            throw GV
          }
          return new Promise((function(VV) {
            var GV = 4 - lV + 1;
            setTimeout((function() {
              var GV = "cache-bust=" + Date.now();
              FV[iV] = GV, kV[iV] = lV - 1, VV(__webpack_require__.e(iV))
            }), function(VV) {
              return 500 * Math.pow(2, VV)
            }(GV))
          }))
        }))
      }
    }
  })();
  const VV = Math.SQRT1_2,
    GV = Math.SQRT1_2 / 2,
    FV = Math.sqrt(3) / 2,
    kV = 2 * VV,
    iV = 2 * GV + FV;

  function lV(GV, FV) {
    const kV = FV > 0 ? FV + 1 : 0,
      lV = .6 * GV - FV / VV;
    return Math.max(0, Math.min(lV, (GV - 2 * kV) / iV))
  }
  const fV = [15, 15, 15],
    KV = {
      top: 1,
      left: .85,
      right: .7
    };

  function yV(VV, GV, FV, fV) {
    const {
      vertices: KV,
      uvs: yV,
      indices: IV,
      shades: dV
    } = VV, MV = function(VV, GV) {
      const FV = lV(VV, GV),
        fV = kV * FV,
        KV = iV * FV;
      return {
        left: (VV - fV) / 2,
        top: (VV - KV) / 2,
        width: fV,
        height: KV
      }
    }(FV, fV), LV = new Float32Array(KV.length);
    for (let kV = 0; kV < KV.length; kV += 3) LV[kV] = MV.left + KV[kV] * MV.width, LV[kV + 1] = MV.top + KV[kV + 1] * MV.height, LV[kV + 2] = KV[kV + 2];
    const jV = new Float32Array(FV * FV).fill(-1 / 0),
      RV = new Uint8ClampedArray(FV * FV * 4),
      eV = 255 * VV.alphaCutoff;
    for (let kV = 0; kV < IV.length; kV += 3) {
      const [VV, iV, lV] = [IV[kV], IV[kV + 1], IV[kV + 2]], [fV, KV, XV] = [3 * VV, 3 * iV, 3 * lV], [MV, gV, YV, wV, oV, OV] = [LV[fV], LV[fV + 1], LV[KV], LV[KV + 1], LV[XV], LV[XV + 1]], tV = (YV - MV) * (OV - gV) - (oV - MV) * (wV - gV);
      if (Math.abs(tV) < 1e-9) continue;
      const qV = dV[kV / 3],
        [AV, TV, cV, pV, aV, BV] = [yV[2 * VV], yV[2 * VV + 1], yV[2 * iV], yV[2 * iV + 1], yV[2 * lV], yV[2 * lV + 1]],
        mV = Math.max(0, Math.floor(Math.min(MV, YV, oV))),
        DV = Math.min(FV - 1, Math.ceil(Math.max(MV, YV, oV))),
        CV = Math.max(0, Math.floor(Math.min(gV, wV, OV))),
        UV = Math.min(FV - 1, Math.ceil(Math.max(gV, wV, OV)));
      for (let kV = CV; kV <= UV; kV++)
        for (let VV = mV; VV <= DV; VV++) {
          const [iV, lV] = [VV + .5, kV + .5], yV = ((iV - MV) * (OV - gV) - (oV - MV) * (lV - gV)) / tV, IV = ((YV - MV) * (lV - gV) - (iV - MV) * (wV - gV)) / tV, dV = 1 - yV - IV;
          if (dV < 0 || yV < 0 || IV < 0) continue;
          const mV = dV * LV[fV + 2] + yV * LV[KV + 2] + IV * LV[XV + 2],
            DV = kV * FV + VV;
          if (mV <= jV[DV]) continue;
          const CV = Math.max(0, Math.min(GV.width - 1, Math.floor((dV * AV + yV * cV + IV * aV) * GV.width))),
            UV = 4 * (Math.max(0, Math.min(GV.height - 1, Math.floor((dV * TV + yV * pV + IV * BV) * GV.height))) * GV.width + CV);
          GV.pixels[UV + 3] < eV || (jV[DV] = mV, RV[4 * DV] = GV.pixels[UV] * qV, RV[4 * DV + 1] = GV.pixels[UV + 1] * qV, RV[4 * DV + 2] = GV.pixels[UV + 2] * qV, RV[4 * DV + 3] = 255)
        }
    }
    return XV(RV, FV, fV), RV
  }
  let IV = NaN,
    dV = new Int32Array(0);

  function XV(VV, GV, FV) {
    let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : GV => 0 !== VV[4 * GV + 3];
    const iV = new Uint8Array(GV * GV);
    for (let fV = 0; fV < GV * GV; fV++) iV[fV] = kV(fV) ? 1 : 0;
    const lV = (VV, FV) => VV >= 0 && FV >= 0 && VV < GV && FV < GV && 0 === iV[FV * GV + VV],
      KV = new Float32Array(GV * GV).fill(1 / 0),
      yV = function(VV) {
        if (VV !== IV) {
          const GV = Math.ceil(VV + 1),
            FV = [];
          for (let kV = -GV; kV <= GV; kV++)
            for (let iV = -GV; iV <= GV; iV++) {
              const GV = iV * iV + kV * kV;
              GV > 0 && GV < (VV + 1) ** 2 && FV.push(iV, kV, GV)
            }
          IV = VV, dV = Int32Array.from(FV)
        }
        return dV
      }(FV);
    for (let fV = 0; fV < GV; fV++)
      for (let VV = 0; VV < GV; VV++) {
        if (1 === iV[fV * GV + VV] && (lV(VV - 1, fV) || lV(VV + 1, fV) || lV(VV, fV - 1) || lV(VV, fV + 1)))
          for (let FV = 0; FV < yV.length; FV += 3) {
            const kV = VV + yV[FV],
              iV = fV + yV[FV + 1];
            if (kV >= 0 && iV >= 0 && kV < GV && iV < GV) {
              const VV = iV * GV + kV;
              KV[VV] = Math.min(KV[VV], yV[FV + 2])
            }
          }
      }
    for (let IV = 0; IV < GV * GV; IV++) 1 !== iV[IV] && KV[IV] !== 1 / 0 && (VV.set(fV, 4 * IV), VV[4 * IV + 3] = Math.round(255 * Math.min(1, FV + 1 - Math.sqrt(KV[IV]))))
  }
  const MV = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    LV = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    jV = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    },
    RV = {
      boxes: [
        [0, 0, 7 / 16, 1, 1, 9 / 16]
      ],
      cropFaces: !0,
      frameEdges: !0
    },
    eV = 1 / 32;
  const gV = 1e-6;

  function YV(VV, GV, FV, kV) {
    let {
      origin: iV,
      across: lV,
      down: fV,
      texture: KV,
      rect: [yV, IV, dV, XV],
      shade: MV
    } = kV;
    const LV = lV.x * fV.y - lV.y * fV.x;
    if (Math.abs(LV) < 1e-9) return;
    const jV = [iV.x, iV.x + lV.x, iV.x + fV.x, iV.x + lV.x + fV.x],
      RV = [iV.y, iV.y + lV.y, iV.y + fV.y, iV.y + lV.y + fV.y],
      eV = Math.max(0, Math.floor(Math.min(...jV))),
      YV = Math.min(FV - 1, Math.ceil(Math.max(...jV))),
      wV = Math.max(0, Math.floor(Math.min(...RV))),
      oV = Math.min(FV - 1, Math.ceil(Math.max(...RV)));
    for (let OV = wV; OV <= oV; OV++)
      for (let kV = eV; kV <= YV; kV++) {
        const jV = kV + .5 - iV.x,
          RV = OV + .5 - iV.y,
          eV = (jV * fV.y - RV * fV.x) / LV,
          YV = (lV.x * RV - lV.y * jV) / LV;
        if (eV < -gV || eV > 1 + gV || YV < -gV || YV > 1 + gV) continue;
        const wV = OV * FV + kV;
        GV[wV] = 1;
        const oV = yV + Math.min(Math.max(eV, 0), 1) * (dV - yV),
          tV = IV + Math.min(Math.max(YV, 0), 1) * (XV - IV),
          qV = Math.min(KV.width - 1, Math.floor(oV * KV.width)),
          AV = 4 * (Math.min(KV.height - 1, Math.floor(tV * KV.height)) * KV.width + qV),
          TV = KV.pixels[AV + 3] / 255;
        if (0 === TV) continue;
        const cV = 4 * wV,
          pV = VV[cV + 3] / 255 * (1 - TV),
          aV = TV + pV;
        for (let GV = 0; GV < 3; GV++) VV[cV + GV] = (KV.pixels[AV + GV] * MV * TV + VV[cV + GV] * pV) / aV;
        VV[cV + 3] = 255 * aV
      }
  }

  function wV(VV, GV, FV) {
    const kV = VV.get(GV);
    if (void 0 === kV) throw new Error(`no ${FV} was sent for ${GV.slice(0,100)}`);
    return kV
  }
  const oV = {
      pixelsOf(VV) {
        const GV = new OffscreenCanvas(VV.width, VV.height),
          FV = GV.getContext("2d", {
            willReadFrequently: !0
          });
        if (!FV) throw new Error("no 2D context");
        return FV.drawImage(VV, 0, 0), VV.close(), {
          width: GV.width,
          height: GV.height,
          pixels: FV.getImageData(0, 0, GV.width, GV.height).data
        }
      },
      async encode(VV, GV) {
        const FV = new OffscreenCanvas(GV, GV),
          kV = FV.getContext("2d", {
            willReadFrequently: !0
          });
        if (!kV) throw new Error("no 2D context");
        kV.putImageData(new ImageData(VV, GV, GV), 0, 0);
        const iV = await FV.convertToBlob();
        return new Promise(((VV, GV) => {
          const FV = new FileReader;
          FV.onload = () => {
            VV(FV.result)
          }, FV.onerror = () => {
            var VV;
            GV(null !== (VV = FV.error) && void 0 !== VV ? VV : new Error("the icon did not encode"))
          }, FV.readAsDataURL(iV)
        }))
      }
    },
    OV = globalThis.WorkerGlobalScope;
  void 0 !== OV && globalThis instanceof OV && function(kV, iV) {
    const fV = new Map,
      IV = new Map,
      dV = (VV, GV, FV) => {
        (async () => {
          try {
            kV.postMessage({
              type: "drawn",
              id: VV,
              url: await iV.encode(FV(), GV)
            })
          } catch (lV) {
            kV.postMessage({
              type: "failed",
              message: String(lV)
            })
          }
        })()
      };
    kV.onmessage = kV => {
      let {
        data: gV
      } = kV;
      if ("texture" === gV.type) fV.set(gV.url, iV.pixelsOf(gV.bitmap));
      else if ("model" === gV.type) IV.set(gV.name, {
        geometry: gV.geometry,
        texture: iV.pixelsOf(gV.bitmap)
      });
      else if ("draw" === gV.type) {
        const {
          id: kV,
          top: iV,
          left: yV,
          right: IV,
          itemType: oV,
          size: OV,
          outlineWidth: tV
        } = gV;
        dV(kV, OV, (() => function(kV, iV, fV, yV) {
          const IV = lV(fV, yV),
            dV = IV * VV,
            MV = IV * GV,
            LV = IV * FV,
            jV = Math.max(...iV.boxes.map((VV => VV[4]))),
            RV = fV / 2,
            gV = MV + (fV - MV - MV - jV * LV) / 2,
            wV = (VV, GV, FV) => ({
              x: RV + (VV - FV) * dV,
              y: gV - MV + (VV + FV) * MV + (jV - GV) * LV
            }),
            oV = (VV, GV, FV, kV, lV, fV) => ({
              origin: VV,
              across: {
                x: GV.x - VV.x,
                y: GV.y - VV.y
              },
              down: {
                x: FV.x - VV.x,
                y: FV.y - VV.y
              },
              texture: kV,
              rect: iV.cropFaces ? lV : [0, 0, 1, 1],
              shade: fV
            }),
            OV = new Uint8ClampedArray(fV * fV * 4),
            tV = new Uint8Array(fV * fV),
            qV = KV;
          for (const [VV, GV, FV, lV, KV, XV] of iV.boxes) {
            const yV = oV(wV(lV, KV, XV), wV(lV, KV, FV), wV(lV, GV, XV), kV.right, iV.frameEdges ? [0, 1 - KV, eV, 1 - GV] : [1 - XV, 1 - KV, 1 - FV, 1 - GV], qV.right),
              IV = oV(wV(VV, KV, XV), wV(lV, KV, XV), wV(VV, GV, XV), kV.left, [VV, 1 - KV, lV, 1 - GV], qV.left),
              dV = oV(wV(VV, KV, FV), wV(lV, KV, FV), wV(VV, KV, XV), kV.top, iV.frameEdges ? [VV, .96875, lV, 1] : [VV, FV, lV, XV], qV.top);
            for (const VV of [yV, IV, dV]) YV(OV, tV, fV, VV)
          }
          return XV(OV, fV, yV, (VV => 1 === tV[VV])), OV
        }({
          top: wV(fV, iV, "texture"),
          left: wV(fV, yV, "texture"),
          right: wV(fV, IV, "texture")
        }, function(VV) {
          return "SlabBlock" === VV ? LV : "PaneBlock" === VV ? RV : "StairsBlock" === VV ? jV : MV
        }(oV), OV, tV)))
      } else {
        const {
          id: VV,
          name: GV,
          size: FV,
          outlineWidth: kV
        } = gV;
        dV(VV, FV, (() => {
          const {
            geometry: VV,
            texture: iV
          } = wV(IV, GV, "model");
          return yV(VV, iV, FV, kV)
        }))
      }
    }, kV.postMessage({
      type: "started"
    })
  }(globalThis, oV)
})();