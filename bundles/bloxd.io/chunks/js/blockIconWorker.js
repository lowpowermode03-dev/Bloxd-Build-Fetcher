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
  const EE = Math.SQRT1_2,
    mE = Math.SQRT1_2 / 2,
    XE = Math.sqrt(3) / 2,
    uE = 2 * EE,
    OE = 2 * mE + XE;

  function pE(mE, XE) {
    const uE = XE > 0 ? XE + 1 : 0,
      pE = .6 * mE - XE / EE;
    return Math.max(0, Math.min(pE, (mE - 2 * uE) / OE))
  }
  const lE = [15, 15, 15],
    UE = {
      top: 1,
      left: .85,
      right: .7
    };

  function DE(EE, mE, XE, lE) {
    const {
      vertices: UE,
      uvs: DE,
      indices: qE,
      shades: CE
    } = EE, cE = function(EE, mE) {
      const XE = pE(EE, mE),
        lE = uE * XE,
        UE = OE * XE;
      return {
        left: (EE - lE) / 2,
        top: (EE - UE) / 2,
        width: lE,
        height: UE
      }
    }(XE, lE), LE = new Float32Array(UE.length);
    for (let uE = 0; uE < UE.length; uE += 3) LE[uE] = cE.left + UE[uE] * cE.width, LE[uE + 1] = cE.top + UE[uE + 1] * cE.height, LE[uE + 2] = UE[uE + 2];
    const ME = new Float32Array(XE * XE).fill(-1 / 0),
      eE = new Uint8ClampedArray(XE * XE * 4),
      AE = 255 * EE.alphaCutoff;
    for (let uE = 0; uE < qE.length; uE += 3) {
      const [EE, OE, pE] = [qE[uE], qE[uE + 1], qE[uE + 2]], [lE, UE, IE] = [3 * EE, 3 * OE, 3 * pE], [cE, PE, oE, JE, TE, yE] = [LE[lE], LE[lE + 1], LE[UE], LE[UE + 1], LE[IE], LE[IE + 1]], bE = (oE - cE) * (yE - PE) - (TE - cE) * (JE - PE);
      if (Math.abs(bE) < 1e-9) continue;
      const HE = CE[uE / 3],
        [hE, jE, zE, QE, SE, iE] = [DE[2 * EE], DE[2 * EE + 1], DE[2 * OE], DE[2 * OE + 1], DE[2 * pE], DE[2 * pE + 1]],
        sE = Math.max(0, Math.floor(Math.min(cE, oE, TE))),
        RE = Math.min(XE - 1, Math.ceil(Math.max(cE, oE, TE))),
        BE = Math.max(0, Math.floor(Math.min(PE, JE, yE))),
        fE = Math.min(XE - 1, Math.ceil(Math.max(PE, JE, yE)));
      for (let uE = BE; uE <= fE; uE++)
        for (let EE = sE; EE <= RE; EE++) {
          const [OE, pE] = [EE + .5, uE + .5], DE = ((OE - cE) * (yE - PE) - (TE - cE) * (pE - PE)) / bE, qE = ((oE - cE) * (pE - PE) - (OE - cE) * (JE - PE)) / bE, CE = 1 - DE - qE;
          if (CE < 0 || DE < 0 || qE < 0) continue;
          const sE = CE * LE[lE + 2] + DE * LE[UE + 2] + qE * LE[IE + 2],
            RE = uE * XE + EE;
          if (sE <= ME[RE]) continue;
          const BE = Math.max(0, Math.min(mE.width - 1, Math.floor((CE * hE + DE * zE + qE * SE) * mE.width))),
            fE = 4 * (Math.max(0, Math.min(mE.height - 1, Math.floor((CE * jE + DE * QE + qE * iE) * mE.height))) * mE.width + BE);
          mE.pixels[fE + 3] < AE || (ME[RE] = sE, eE[4 * RE] = mE.pixels[fE] * HE, eE[4 * RE + 1] = mE.pixels[fE + 1] * HE, eE[4 * RE + 2] = mE.pixels[fE + 2] * HE, eE[4 * RE + 3] = 255)
        }
    }
    return IE(eE, XE, lE), eE
  }
  let qE = NaN,
    CE = new Int32Array(0);

  function IE(EE, mE, XE) {
    let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mE => 0 !== EE[4 * mE + 3];
    const OE = new Uint8Array(mE * mE);
    for (let lE = 0; lE < mE * mE; lE++) OE[lE] = uE(lE) ? 1 : 0;
    const pE = (EE, XE) => EE >= 0 && XE >= 0 && EE < mE && XE < mE && 0 === OE[XE * mE + EE],
      UE = new Float32Array(mE * mE).fill(1 / 0),
      DE = function(EE) {
        if (EE !== qE) {
          const mE = Math.ceil(EE + 1),
            XE = [];
          for (let uE = -mE; uE <= mE; uE++)
            for (let OE = -mE; OE <= mE; OE++) {
              const mE = OE * OE + uE * uE;
              mE > 0 && mE < (EE + 1) ** 2 && XE.push(OE, uE, mE)
            }
          qE = EE, CE = Int32Array.from(XE)
        }
        return CE
      }(XE);
    for (let lE = 0; lE < mE; lE++)
      for (let EE = 0; EE < mE; EE++) {
        if (1 === OE[lE * mE + EE] && (pE(EE - 1, lE) || pE(EE + 1, lE) || pE(EE, lE - 1) || pE(EE, lE + 1)))
          for (let XE = 0; XE < DE.length; XE += 3) {
            const uE = EE + DE[XE],
              OE = lE + DE[XE + 1];
            if (uE >= 0 && OE >= 0 && uE < mE && OE < mE) {
              const EE = OE * mE + uE;
              UE[EE] = Math.min(UE[EE], DE[XE + 2])
            }
          }
      }
    for (let qE = 0; qE < mE * mE; qE++) 1 !== OE[qE] && UE[qE] !== 1 / 0 && (EE.set(lE, 4 * qE), EE[4 * qE + 3] = Math.round(255 * Math.min(1, XE + 1 - Math.sqrt(UE[qE]))))
  }
  const cE = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    LE = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    ME = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const eE = 1e-6;

  function AE(EE, mE, XE, uE) {
    let {
      origin: OE,
      across: pE,
      down: lE,
      texture: UE,
      rect: [DE, qE, CE, IE],
      shade: cE
    } = uE;
    const LE = pE.x * lE.y - pE.y * lE.x;
    if (Math.abs(LE) < 1e-9) return;
    const ME = [OE.x, OE.x + pE.x, OE.x + lE.x, OE.x + pE.x + lE.x],
      AE = [OE.y, OE.y + pE.y, OE.y + lE.y, OE.y + pE.y + lE.y],
      PE = Math.max(0, Math.floor(Math.min(...ME))),
      oE = Math.min(XE - 1, Math.ceil(Math.max(...ME))),
      JE = Math.max(0, Math.floor(Math.min(...AE))),
      TE = Math.min(XE - 1, Math.ceil(Math.max(...AE)));
    for (let yE = JE; yE <= TE; yE++)
      for (let uE = PE; uE <= oE; uE++) {
        const ME = uE + .5 - OE.x,
          AE = yE + .5 - OE.y,
          PE = (ME * lE.y - AE * lE.x) / LE,
          oE = (pE.x * AE - pE.y * ME) / LE;
        if (PE < -eE || PE > 1 + eE || oE < -eE || oE > 1 + eE) continue;
        const JE = yE * XE + uE;
        mE[JE] = 1;
        const TE = DE + Math.min(Math.max(PE, 0), 1) * (CE - DE),
          bE = qE + Math.min(Math.max(oE, 0), 1) * (IE - qE),
          HE = Math.min(UE.width - 1, Math.floor(TE * UE.width)),
          hE = 4 * (Math.min(UE.height - 1, Math.floor(bE * UE.height)) * UE.width + HE),
          jE = UE.pixels[hE + 3] / 255;
        if (0 === jE) continue;
        const zE = 4 * JE,
          QE = EE[zE + 3] / 255 * (1 - jE),
          SE = jE + QE;
        for (let mE = 0; mE < 3; mE++) EE[zE + mE] = (UE.pixels[hE + mE] * cE * jE + EE[zE + mE] * QE) / SE;
        EE[zE + 3] = 255 * SE
      }
  }

  function PE(EE, mE, XE) {
    const uE = EE.get(mE);
    if (void 0 === uE) throw new Error(`no ${XE} was sent for ${mE.slice(0,100)}`);
    return uE
  }
  const oE = {
      pixelsOf(EE) {
        const mE = new OffscreenCanvas(EE.width, EE.height),
          XE = mE.getContext("2d");
        if (!XE) throw new Error("no 2D context");
        return XE.drawImage(EE, 0, 0), EE.close(), {
          width: mE.width,
          height: mE.height,
          pixels: XE.getImageData(0, 0, mE.width, mE.height).data
        }
      },
      async encode(EE, mE) {
        const XE = new OffscreenCanvas(mE, mE),
          uE = XE.getContext("2d");
        if (!uE) throw new Error("no 2D context");
        uE.putImageData(new ImageData(EE, mE, mE), 0, 0);
        const OE = await XE.convertToBlob();
        return new Promise(((EE, mE) => {
          const XE = new FileReader;
          XE.onload = () => {
            EE(XE.result)
          }, XE.onerror = () => {
            var EE;
            mE(null !== (EE = XE.error) && void 0 !== EE ? EE : new Error("the icon did not encode"))
          }, XE.readAsDataURL(OE)
        }))
      }
    },
    JE = globalThis.WorkerGlobalScope;
  void 0 !== JE && globalThis instanceof JE && function(uE, OE) {
    const lE = new Map,
      qE = new Map,
      CE = (EE, mE, XE) => {
        (async () => {
          try {
            uE.postMessage({
              type: "drawn",
              id: EE,
              url: await OE.encode(XE(), mE)
            })
          } catch (pE) {
            uE.postMessage({
              type: "failed",
              message: String(pE)
            })
          }
        })()
      };
    uE.onmessage = uE => {
      let {
        data: eE
      } = uE;
      if ("texture" === eE.type) lE.set(eE.url, OE.pixelsOf(eE.bitmap));
      else if ("model" === eE.type) qE.set(eE.name, {
        geometry: eE.geometry,
        texture: OE.pixelsOf(eE.bitmap)
      });
      else if ("draw" === eE.type) {
        const {
          id: uE,
          top: OE,
          left: DE,
          right: qE,
          itemType: oE,
          size: JE,
          outlineWidth: TE
        } = eE;
        CE(uE, JE, (() => function(uE, OE, lE, DE) {
          const qE = pE(lE, DE),
            CE = qE * EE,
            cE = qE * mE,
            LE = qE * XE,
            ME = Math.max(...OE.boxes.map((EE => EE[4]))),
            eE = lE / 2,
            PE = cE + (lE - cE - cE - ME * LE) / 2,
            oE = (EE, mE, XE) => ({
              x: eE + (EE - XE) * CE,
              y: PE - cE + (EE + XE) * cE + (ME - mE) * LE
            }),
            JE = (EE, mE, XE, uE, pE, lE) => ({
              origin: EE,
              across: {
                x: mE.x - EE.x,
                y: mE.y - EE.y
              },
              down: {
                x: XE.x - EE.x,
                y: XE.y - EE.y
              },
              texture: uE,
              rect: OE.cropFaces ? pE : [0, 0, 1, 1],
              shade: lE
            }),
            TE = new Uint8ClampedArray(lE * lE * 4),
            yE = new Uint8Array(lE * lE),
            bE = UE;
          for (const [EE, mE, XE, pE, UE, IE] of OE.boxes) {
            const OE = JE(oE(pE, UE, IE), oE(pE, UE, XE), oE(pE, mE, IE), uE.right, [1 - IE, 1 - UE, 1 - XE, 1 - mE], bE.right),
              DE = JE(oE(EE, UE, IE), oE(pE, UE, IE), oE(EE, mE, IE), uE.left, [EE, 1 - UE, pE, 1 - mE], bE.left),
              qE = JE(oE(EE, UE, XE), oE(pE, UE, XE), oE(EE, UE, IE), uE.top, [EE, XE, pE, IE], bE.top);
            for (const EE of [OE, DE, qE]) AE(TE, yE, lE, EE)
          }
          return IE(TE, lE, DE, (EE => 1 === yE[EE])), TE
        }({
          top: PE(lE, OE, "texture"),
          left: PE(lE, DE, "texture"),
          right: PE(lE, qE, "texture")
        }, function(EE) {
          return "SlabBlock" === EE ? LE : "StairsBlock" === EE ? ME : cE
        }(oE), JE, TE)))
      } else {
        const {
          id: EE,
          name: mE,
          size: XE,
          outlineWidth: uE
        } = eE;
        CE(EE, XE, (() => {
          const {
            geometry: EE,
            texture: OE
          } = PE(qE, mE, "model");
          return DE(EE, OE, XE, uE)
        }))
      }
    }, uE.postMessage({
      type: "started"
    })
  }(globalThis, oE)
})();