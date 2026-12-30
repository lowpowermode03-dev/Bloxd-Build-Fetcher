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
  const DD = Math.SQRT1_2,
    ED = Math.SQRT1_2 / 2,
    aD = Math.sqrt(3) / 2,
    cD = 2 * DD,
    mD = 2 * ED + aD;

  function kD(ED, aD) {
    const cD = aD > 0 ? aD + 1 : 0,
      kD = .6 * ED - aD / DD;
    return Math.max(0, Math.min(kD, (ED - 2 * cD) / mD))
  }
  const TD = [15, 15, 15],
    vD = {
      top: 1,
      left: .85,
      right: .7
    };

  function nD(DD, ED, aD, TD) {
    const {
      vertices: vD,
      uvs: nD,
      indices: sD,
      shades: ID
    } = DD, yD = function(DD, ED) {
      const aD = kD(DD, ED),
        TD = cD * aD,
        vD = mD * aD;
      return {
        left: (DD - TD) / 2,
        top: (DD - vD) / 2,
        width: TD,
        height: vD
      }
    }(aD, TD), SD = new Float32Array(vD.length);
    for (let cD = 0; cD < vD.length; cD += 3) SD[cD] = yD.left + vD[cD] * yD.width, SD[cD + 1] = yD.top + vD[cD + 1] * yD.height, SD[cD + 2] = vD[cD + 2];
    const CD = new Float32Array(aD * aD).fill(-1 / 0),
      FD = new Uint8ClampedArray(aD * aD * 4),
      jD = 255 * DD.alphaCutoff;
    for (let cD = 0; cD < sD.length; cD += 3) {
      const [DD, mD, kD] = [sD[cD], sD[cD + 1], sD[cD + 2]], [TD, vD, uD] = [3 * DD, 3 * mD, 3 * kD], [yD, VD, eD, bD, WD, wD] = [SD[TD], SD[TD + 1], SD[vD], SD[vD + 1], SD[uD], SD[uD + 1]], MD = (eD - yD) * (wD - VD) - (WD - yD) * (bD - VD);
      if (Math.abs(MD) < 1e-9) continue;
      const AD = ID[cD / 3],
        [PD, ND, GD, tD, KD, HD] = [nD[2 * DD], nD[2 * DD + 1], nD[2 * mD], nD[2 * mD + 1], nD[2 * kD], nD[2 * kD + 1]],
        QD = Math.max(0, Math.floor(Math.min(yD, eD, WD))),
        rD = Math.min(aD - 1, Math.ceil(Math.max(yD, eD, WD))),
        qD = Math.max(0, Math.floor(Math.min(VD, bD, wD))),
        BD = Math.min(aD - 1, Math.ceil(Math.max(VD, bD, wD)));
      for (let cD = qD; cD <= BD; cD++)
        for (let DD = QD; DD <= rD; DD++) {
          const [mD, kD] = [DD + .5, cD + .5], nD = ((mD - yD) * (wD - VD) - (WD - yD) * (kD - VD)) / MD, sD = ((eD - yD) * (kD - VD) - (mD - yD) * (bD - VD)) / MD, ID = 1 - nD - sD;
          if (ID < 0 || nD < 0 || sD < 0) continue;
          const QD = ID * SD[TD + 2] + nD * SD[vD + 2] + sD * SD[uD + 2],
            rD = cD * aD + DD;
          if (QD <= CD[rD]) continue;
          const qD = Math.max(0, Math.min(ED.width - 1, Math.floor((ID * PD + nD * GD + sD * KD) * ED.width))),
            BD = 4 * (Math.max(0, Math.min(ED.height - 1, Math.floor((ID * ND + nD * tD + sD * HD) * ED.height))) * ED.width + qD);
          ED.pixels[BD + 3] < jD || (CD[rD] = QD, FD[4 * rD] = ED.pixels[BD] * AD, FD[4 * rD + 1] = ED.pixels[BD + 1] * AD, FD[4 * rD + 2] = ED.pixels[BD + 2] * AD, FD[4 * rD + 3] = 255)
        }
    }
    return uD(FD, aD, TD), FD
  }
  let sD = NaN,
    ID = new Int32Array(0);

  function uD(DD, ED, aD) {
    let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ED => 0 !== DD[4 * ED + 3];
    const mD = new Uint8Array(ED * ED);
    for (let TD = 0; TD < ED * ED; TD++) mD[TD] = cD(TD) ? 1 : 0;
    const kD = (DD, aD) => DD >= 0 && aD >= 0 && DD < ED && aD < ED && 0 === mD[aD * ED + DD],
      vD = new Float32Array(ED * ED).fill(1 / 0),
      nD = function(DD) {
        if (DD !== sD) {
          const ED = Math.ceil(DD + 1),
            aD = [];
          for (let cD = -ED; cD <= ED; cD++)
            for (let mD = -ED; mD <= ED; mD++) {
              const ED = mD * mD + cD * cD;
              ED > 0 && ED < (DD + 1) ** 2 && aD.push(mD, cD, ED)
            }
          sD = DD, ID = Int32Array.from(aD)
        }
        return ID
      }(aD);
    for (let TD = 0; TD < ED; TD++)
      for (let DD = 0; DD < ED; DD++) {
        if (1 === mD[TD * ED + DD] && (kD(DD - 1, TD) || kD(DD + 1, TD) || kD(DD, TD - 1) || kD(DD, TD + 1)))
          for (let aD = 0; aD < nD.length; aD += 3) {
            const cD = DD + nD[aD],
              mD = TD + nD[aD + 1];
            if (cD >= 0 && mD >= 0 && cD < ED && mD < ED) {
              const DD = mD * ED + cD;
              vD[DD] = Math.min(vD[DD], nD[aD + 2])
            }
          }
      }
    for (let sD = 0; sD < ED * ED; sD++) 1 !== mD[sD] && vD[sD] !== 1 / 0 && (DD.set(TD, 4 * sD), DD[4 * sD + 3] = Math.round(255 * Math.min(1, aD + 1 - Math.sqrt(vD[sD]))))
  }
  const yD = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    SD = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    CD = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    },
    FD = {
      boxes: [
        [0, 0, 7 / 16, 1, 1, 9 / 16]
      ],
      cropFaces: !0,
      frameEdges: {
        corner: 1 / 8
      }
    },
    jD = {
      ...FD,
      frameEdges: {
        corner: 0
      }
    },
    VD = 1 / 32;
  const eD = 1e-6;

  function bD(DD, ED, aD) {
    const cD = (Math.min(ED - 1, Math.floor(DD * ED)) + .5) / ED;
    return Math.floor((cD < aD ? cD + aD : cD > 1 - aD ? cD - aD : cD) * ED)
  }

  function WD(DD, ED, aD, cD) {
    let {
      origin: mD,
      across: kD,
      down: TD,
      texture: vD,
      rect: [nD, sD, ID, uD],
      shade: yD,
      corners: SD
    } = cD;
    const CD = kD.x * TD.y - kD.y * TD.x;
    if (Math.abs(CD) < 1e-9) return;
    const FD = [mD.x, mD.x + kD.x, mD.x + TD.x, mD.x + kD.x + TD.x],
      jD = [mD.y, mD.y + kD.y, mD.y + TD.y, mD.y + kD.y + TD.y],
      VD = Math.max(0, Math.floor(Math.min(...FD))),
      WD = Math.min(aD - 1, Math.ceil(Math.max(...FD))),
      wD = Math.max(0, Math.floor(Math.min(...jD))),
      MD = Math.min(aD - 1, Math.ceil(Math.max(...jD)));
    for (let AD = wD; AD <= MD; AD++)
      for (let cD = VD; cD <= WD; cD++) {
        const FD = cD + .5 - mD.x,
          jD = AD + .5 - mD.y,
          VD = (FD * TD.y - jD * TD.x) / CD,
          WD = (kD.x * jD - kD.y * FD) / CD;
        if (VD < -eD || VD > 1 + eD || WD < -eD || WD > 1 + eD) continue;
        const wD = AD * aD + cD;
        ED[wD] = 1;
        const MD = nD + Math.min(Math.max(VD, 0), 1) * (ID - nD),
          PD = sD + Math.min(Math.max(WD, 0), 1) * (uD - sD),
          ND = bD(MD, vD.width, SD.u),
          GD = 4 * (bD(PD, vD.height, SD.v) * vD.width + ND),
          tD = vD.pixels[GD + 3] / 255;
        if (0 === tD) continue;
        const KD = 4 * wD,
          HD = DD[KD + 3] / 255 * (1 - tD),
          QD = tD + HD;
        for (let ED = 0; ED < 3; ED++) DD[KD + ED] = (vD.pixels[GD + ED] * yD * tD + DD[KD + ED] * HD) / QD;
        DD[KD + 3] = 255 * QD
      }
  }
  const wD = {
    0: 1,
    2: 3,
    3: 1,
    4: 2,
    6: 4
  };
  async function MD(DD) {
    const ED = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
    if (DD.length < 33 || 2303741511 !== ED.getUint32(0) || 218765834 !== ED.getUint32(4)) throw new Error("not a PNG");
    const aD = ED.getUint32(16),
      cD = ED.getUint32(20),
      [mD, kD, , , TD] = DD.subarray(24, 29),
      vD = wD[kD],
      nD = 3 === kD;
    if (void 0 === vD || 0 !== TD || !(8 === mD || 1 === vD && [1, 2, 4].includes(mD))) throw new Error(`a PNG of colour type ${kD}, ${mD} bits, interlace ${TD}`);
    if (aD < 1 || cD < 1 || aD * cD > 1048576) throw new Error(`a PNG of ${aD}x${cD}`);
    let sD = new Uint8Array(0);
    const ID = [];
    for (let jD = 33; jD + 12 <= DD.length;) {
      const aD = ED.getUint32(jD),
        cD = String.fromCharCode(...DD.subarray(jD + 4, jD + 8)),
        mD = DD.slice(jD + 8, jD + 8 + aD);
      if ("PLTE" === cD) {
        sD = new Uint8Array(aD / 3 * 4).fill(255);
        for (let DD = 0; DD < aD; DD++) sD[4 * Math.floor(DD / 3) + DD % 3] = mD[DD]
      } else if ("tRNS" === cD) {
        if (!nD) throw new Error("a PNG with a transparent colour key");
        for (let DD = 0; DD < aD; DD++) sD[4 * DD + 3] = mD[DD]
      } else "IDAT" === cD && ID.push(mD);
      jD += 12 + aD
    }
    const uD = new Uint8Array(await new Response(new Blob(ID).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),
      yD = Math.ceil(aD * vD * mD / 8);
    if (uD.length !== (yD + 1) * cD) throw new Error(`a PNG's image data is ${uD.length} bytes, not ${(yD+1)*cD}`);
    ! function(DD, ED, aD, cD) {
      for (let mD = 0; mD < aD; mD++) {
        const aD = mD * (ED + 1) + 1,
          kD = DD[aD - 1];
        if (kD > 4) throw new Error(`a PNG row filter ${kD}`);
        for (let TD = 0; 0 !== kD && TD < ED; TD++) {
          const vD = TD >= cD ? DD[aD + TD - cD] : 0,
            nD = mD > 0 ? DD[aD + TD - ED - 1] : 0;
          let sD = vD;
          if (2 === kD) sD = nD;
          else if (3 === kD) sD = vD + nD >> 1;
          else if (4 === kD) {
            const kD = TD >= cD && mD > 0 ? DD[aD + TD - ED - 1 - cD] : 0,
              ID = Math.abs(nD - kD),
              uD = Math.abs(vD - kD),
              yD = Math.abs(vD + nD - 2 * kD);
            sD = ID <= uD && ID <= yD ? vD : uD <= yD ? nD : kD
          }
          DD[aD + TD] += sD
        }
      }
    }(uD, yD, cD, Math.ceil(vD * mD / 8));
    const SD = new Uint8Array(aD * cD * 4),
      CD = (1 << mD) - 1,
      FD = 255 / CD;
    for (let jD = 0, VD = 0; jD < cD; jD++) {
      const DD = jD * (yD + 1) + 1;
      for (let ED = 0; ED < aD; ED++, VD += 4) {
        if (1 === vD) {
          const aD = ED * mD,
            cD = uD[DD + (aD >> 3)] >> 8 - mD - (7 & aD) & CD;
          if (nD) {
            if (4 * cD >= sD.length) throw new Error("a PNG palette index past its palette");
            SD.set(sD.subarray(4 * cD, 4 * cD + 4), VD)
          } else SD.fill(cD * FD, VD, VD + 3), SD[VD + 3] = 255;
          continue
        }
        const aD = DD + ED * vD,
          cD = vD > 2;
        SD[VD] = uD[aD], SD[VD + 1] = uD[cD ? aD + 1 : aD], SD[VD + 2] = uD[cD ? aD + 2 : aD], SD[VD + 3] = vD % 2 === 0 ? uD[aD + vD - 1] : 255
      }
    }
    return {
      width: aD,
      height: cD,
      pixels: SD
    }
  }

  function AD(DD, ED, aD, cD, mD) {
    let [kD, TD] = ED, [vD, nD] = cD;
    const sD = new Float64Array(7),
      ID = (ED, aD, cD, mD) => {
        sD.fill(0);
        for (let TD = aD; TD < mD; TD++)
          for (let aD = ED; aD < cD; aD++) {
            const ED = 4 * (TD * kD + aD),
              cD = DD[ED + 3];
            sD[3] += cD;
            for (let aD = 0; aD < 3; aD++) sD[aD] += DD[ED + aD] * cD, sD[4 + aD] += DD[ED + aD]
          }
      },
      uD = (DD, ED, aD) => Math.floor(Math.max(DD, 0) * aD / ED),
      yD = (DD, ED, aD) => Math.min(Math.ceil((Math.min(DD, ED - 1) + 1) * aD / ED), aD);
    for (let SD = 0, CD = 0; SD < nD; SD++) {
      const [DD, ED] = [uD(SD, nD, TD), yD(SD, nD, TD)];
      for (let cD = 0; cD < vD; cD++, CD += 4) {
        const [FD, jD] = [uD(cD, vD, kD), yD(cD, vD, kD)], VD = (jD - FD) * (ED - DD);
        ID(FD, DD, jD, ED);
        let [eD, bD] = [sD[3], 0];
        if (aD[CD + 3] = Math.round(eD / VD), 0 === eD) {
          const [DD, ED, aD] = sD.subarray(4);
          mD && (ID(uD(cD - 2, vD, kD), uD(SD - 2, nD, TD), yD(cD + 2, vD, kD), yD(SD + 2, nD, TD)), eD = sD[3]), 0 === eD && (sD.set([DD, ED, aD], 4), [eD, bD] = [VD, 4])
        }
        for (let DD = 0; DD < 3; DD++) aD[CD + DD] = Math.round(sD[bD + DD] / eD)
      }
    }
  }
  async function PD(DD, ED, aD) {
    const cD = await MD(DD);
    if (ED) {
      const DD = 4 * cD.width,
        ED = new Uint8Array(cD.pixels.length);
      for (let aD = 0; aD < cD.height; aD++) ED.set(cD.pixels.subarray(aD * DD, (aD + 1) * DD), (cD.height - 1 - aD) * DD);
      cD.pixels = ED
    }
    return function(DD, ED) {
      const {
        width: aD,
        height: cD
      } = DD, mD = 32 - Math.clz32(Math.max(aD, cD)), kD = Array.from({
        length: mD
      }, ((DD, ED) => [Math.max(aD >> ED, 1), Math.max(cD >> ED, 1)])), TD = new Uint8Array(kD.reduce(((DD, ED) => {
        let [aD, cD] = ED;
        return DD + aD * cD * 4
      }), 0));
      let vD = DD.pixels,
        nD = kD[0],
        sD = 0;
      for (const [ID, uD] of kD.entries()) {
        const DD = TD.subarray(sD, sD + uD[0] * uD[1] * 4);
        0 !== ID || ED ? AD(vD, nD, DD, uD, ED) : DD.set(vD), vD = DD, nD = uD, sD += DD.length
      }
      return {
        width: aD,
        height: cD,
        texels: TD
      }
    }(cD, aD)
  }

  function ND(DD, ED, aD) {
    const cD = DD.get(ED);
    if (void 0 === cD) throw new Error(`no ${aD} was sent for ${ED.slice(0,100)}`);
    return cD
  }
  const GD = {
      pixelsOf(DD) {
        const ED = new OffscreenCanvas(DD.width, DD.height),
          aD = ED.getContext("2d", {
            willReadFrequently: !0
          });
        if (!aD) throw new Error("no 2D context");
        return aD.drawImage(DD, 0, 0), DD.close(), {
          width: ED.width,
          height: ED.height,
          pixels: aD.getImageData(0, 0, ED.width, ED.height).data
        }
      },
      async encode(DD, ED) {
        const aD = new OffscreenCanvas(ED, ED),
          cD = aD.getContext("2d", {
            willReadFrequently: !0
          });
        if (!cD) throw new Error("no 2D context");
        cD.putImageData(new ImageData(DD, ED, ED), 0, 0);
        const mD = await aD.convertToBlob();
        return new Promise(((DD, ED) => {
          const aD = new FileReader;
          aD.onload = () => {
            DD(aD.result)
          }, aD.onerror = () => {
            var DD;
            ED(null !== (DD = aD.error) && void 0 !== DD ? DD : new Error("the icon did not encode"))
          }, aD.readAsDataURL(mD)
        }))
      }
    },
    tD = globalThis.WorkerGlobalScope;
  void 0 !== tD && globalThis instanceof tD && function(cD, mD) {
    const TD = new Map,
      sD = new Map,
      ID = (DD, ED, aD) => {
        (async () => {
          try {
            cD.postMessage({
              type: "drawn",
              id: DD,
              url: await mD.encode(aD(), ED)
            })
          } catch (kD) {
            cD.postMessage({
              type: "failed",
              message: String(kD)
            })
          }
        })()
      };
    cD.onmessage = eD => {
      let {
        data: bD
      } = eD;
      if ("texture" === bD.type) TD.set(bD.key, mD.pixelsOf(bD.bitmap));
      else if ("sheet" === bD.type) {
        const {
          width: DD,
          pixels: ED
        } = mD.pixelsOf(bD.bitmap);
        for (const {
            key: aD,
            top: cD,
            size: mD
          }
          of bD.cells) TD.set(aD, {
          width: mD,
          height: mD,
          pixels: ED.slice(cD * DD * 4, (cD + mD) * DD * 4)
        })
      } else if ("model" === bD.type) sD.set(bD.name, {
        geometry: bD.geometry,
        texture: mD.pixelsOf(bD.bitmap)
      });
      else if ("draw" === bD.type) {
        const {
          id: cD,
          top: mD,
          left: nD,
          right: sD,
          itemType: eD,
          size: wD,
          outlineWidth: MD
        } = bD;
        ID(cD, wD, (() => function(cD, mD, TD, nD) {
          var sD, ID;
          const yD = kD(TD, nD),
            SD = yD * DD,
            CD = yD * ED,
            FD = yD * aD,
            jD = Math.max(...mD.boxes.map((DD => DD[4]))),
            eD = TD / 2,
            bD = CD + (TD - CD - CD - jD * FD) / 2,
            wD = (DD, ED, aD) => ({
              x: eD + (DD - aD) * SD,
              y: bD - CD + (DD + aD) * CD + (jD - ED) * FD
            }),
            MD = function(DD, ED, aD, cD, kD, TD) {
              let vD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
                u: 0,
                v: 0
              };
              return {
                origin: DD,
                across: {
                  x: ED.x - DD.x,
                  y: ED.y - DD.y
                },
                down: {
                  x: aD.x - DD.x,
                  y: aD.y - DD.y
                },
                texture: cD,
                rect: mD.cropFaces ? kD : [0, 0, 1, 1],
                shade: TD,
                corners: vD
              }
            },
            AD = new Uint8ClampedArray(TD * TD * 4),
            PD = new Uint8Array(TD * TD),
            ND = vD,
            GD = null !== (sD = null === (ID = mD.frameEdges) || void 0 === ID ? void 0 : ID.corner) && void 0 !== sD ? sD : 0;
          for (const [DD, ED, aD, kD, vD, uD] of mD.boxes) {
            const nD = MD(wD(kD, vD, uD), wD(kD, vD, aD), wD(kD, ED, uD), cD.right, mD.frameEdges ? [0, 1 - vD, VD, 1 - ED] : [1 - uD, 1 - vD, 1 - aD, 1 - ED], ND.right, {
                u: 0,
                v: GD
              }),
              sD = MD(wD(DD, vD, uD), wD(kD, vD, uD), wD(DD, ED, uD), cD.left, [DD, 1 - vD, kD, 1 - ED], ND.left),
              ID = MD(wD(DD, vD, aD), wD(kD, vD, aD), wD(DD, vD, uD), cD.top, mD.frameEdges ? [DD, .96875, kD, 1] : [DD, aD, kD, uD], ND.top, {
                u: GD,
                v: 0
              });
            for (const DD of [nD, sD, ID]) WD(AD, PD, TD, DD)
          }
          return uD(AD, TD, nD, (DD => 1 === PD[DD])), AD
        }({
          top: ND(TD, mD, "texture"),
          left: ND(TD, nD, "texture"),
          right: ND(TD, sD, "texture")
        }, function(DD) {
          switch (DD) {
            case "CubeBlock":
              return yD;
            case "SlabBlock":
              return SD;
            case "StairsBlock":
              return CD;
            case "PaneBlock":
              return FD;
            case "PatternedPaneBlock":
              return jD
          }
        }(eD), wD, MD)))
      } else if ("levels" === bD.type) {
        const {
          id: DD,
          png: ED,
          flipY: aD,
          bleed: mD
        } = bD;
        PD(ED, aD, mD).then((ED => {
          cD.postMessage({
            type: "levels",
            id: DD,
            image: ED
          }, [ED.texels.buffer])
        }), (ED => {
          console.warn("[blockIconWorker] the GPU makes an image's levels", ED), cD.postMessage({
            type: "levels",
            id: DD,
            image: null
          })
        }))
      } else {
        const {
          id: DD,
          name: ED,
          size: aD,
          outlineWidth: cD
        } = bD;
        ID(DD, aD, (() => {
          const {
            geometry: DD,
            texture: mD
          } = ND(sD, ED, "model");
          return nD(DD, mD, aD, cD)
        }))
      }
    }, cD.postMessage({
      type: "started"
    })
  }(globalThis, GD)
})();