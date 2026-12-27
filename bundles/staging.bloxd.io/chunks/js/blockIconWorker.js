(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ZZ = __webpack_require__.u,
        fZ = __webpack_require__.e,
        QZ = {},
        aZ = {};
      __webpack_require__.u = function(fZ) {
        return ZZ(fZ) + (QZ.hasOwnProperty(fZ) ? "?" + QZ[fZ] : "")
      }, __webpack_require__.e = function(sZ) {
        return fZ(sZ).catch((function(fZ) {
          var GZ = aZ.hasOwnProperty(sZ) ? aZ[sZ] : 4;
          if (GZ < 1) {
            var pZ = ZZ(sZ);
            if (fZ.message = "Loading chunk " + sZ + " failed after 4 retries.\n(" + pZ + ")", fZ.request = pZ, QZ[sZ] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete aZ[sZ]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === fZ.code) {
              var yZ = __webpack_require__.miniCssF(sZ);
              fZ.message = fZ.message.replace("Loading chunk", "Loading CSS chunk").replace(pZ, yZ), fZ.request = yZ, "function" === typeof reportError ? reportError(fZ) : console.error(fZ);
              var rZ = [];
              return __webpack_require__.f.j(sZ, rZ), Promise.all(rZ)
            }
            throw fZ
          }
          return new Promise((function(ZZ) {
            var fZ = 4 - GZ + 1;
            setTimeout((function() {
              var fZ = "cache-bust=" + Date.now();
              QZ[sZ] = fZ, aZ[sZ] = GZ - 1, ZZ(__webpack_require__.e(sZ))
            }), function(ZZ) {
              return 500 * Math.pow(2, ZZ)
            }(fZ))
          }))
        }))
      }
    }
  })();
  const ZZ = Math.SQRT1_2,
    fZ = Math.SQRT1_2 / 2,
    QZ = Math.sqrt(3) / 2,
    aZ = 2 * ZZ,
    sZ = 2 * fZ + QZ;

  function GZ(fZ, QZ) {
    const aZ = QZ > 0 ? QZ + 1 : 0,
      GZ = .6 * fZ - QZ / ZZ;
    return Math.max(0, Math.min(GZ, (fZ - 2 * aZ) / sZ))
  }
  const pZ = [15, 15, 15],
    yZ = {
      top: 1,
      left: .85,
      right: .7
    };

  function rZ(ZZ, fZ, QZ, pZ) {
    const {
      vertices: yZ,
      uvs: rZ,
      indices: NZ,
      shades: gZ
    } = ZZ, CZ = function(ZZ, fZ) {
      const QZ = GZ(ZZ, fZ),
        pZ = aZ * QZ,
        yZ = sZ * QZ;
      return {
        left: (ZZ - pZ) / 2,
        top: (ZZ - yZ) / 2,
        width: pZ,
        height: yZ
      }
    }(QZ, pZ), KZ = new Float32Array(yZ.length);
    for (let aZ = 0; aZ < yZ.length; aZ += 3) KZ[aZ] = CZ.left + yZ[aZ] * CZ.width, KZ[aZ + 1] = CZ.top + yZ[aZ + 1] * CZ.height, KZ[aZ + 2] = yZ[aZ + 2];
    const vZ = new Float32Array(QZ * QZ).fill(-1 / 0),
      uZ = new Uint8ClampedArray(QZ * QZ * 4),
      qZ = 255 * ZZ.alphaCutoff;
    for (let aZ = 0; aZ < NZ.length; aZ += 3) {
      const [ZZ, sZ, GZ] = [NZ[aZ], NZ[aZ + 1], NZ[aZ + 2]], [pZ, yZ, IZ] = [3 * ZZ, 3 * sZ, 3 * GZ], [CZ, zZ, hZ, oZ, nZ, JZ] = [KZ[pZ], KZ[pZ + 1], KZ[yZ], KZ[yZ + 1], KZ[IZ], KZ[IZ + 1]], cZ = (hZ - CZ) * (JZ - zZ) - (nZ - CZ) * (oZ - zZ);
      if (Math.abs(cZ) < 1e-9) continue;
      const bZ = gZ[aZ / 3],
        [AZ, WZ, SZ, LZ, eZ, MZ] = [rZ[2 * ZZ], rZ[2 * ZZ + 1], rZ[2 * sZ], rZ[2 * sZ + 1], rZ[2 * GZ], rZ[2 * GZ + 1]],
        XZ = Math.max(0, Math.floor(Math.min(CZ, hZ, nZ))),
        dZ = Math.min(QZ - 1, Math.ceil(Math.max(CZ, hZ, nZ))),
        EZ = Math.max(0, Math.floor(Math.min(zZ, oZ, JZ))),
        tZ = Math.min(QZ - 1, Math.ceil(Math.max(zZ, oZ, JZ)));
      for (let aZ = EZ; aZ <= tZ; aZ++)
        for (let ZZ = XZ; ZZ <= dZ; ZZ++) {
          const [sZ, GZ] = [ZZ + .5, aZ + .5], rZ = ((sZ - CZ) * (JZ - zZ) - (nZ - CZ) * (GZ - zZ)) / cZ, NZ = ((hZ - CZ) * (GZ - zZ) - (sZ - CZ) * (oZ - zZ)) / cZ, gZ = 1 - rZ - NZ;
          if (gZ < 0 || rZ < 0 || NZ < 0) continue;
          const XZ = gZ * KZ[pZ + 2] + rZ * KZ[yZ + 2] + NZ * KZ[IZ + 2],
            dZ = aZ * QZ + ZZ;
          if (XZ <= vZ[dZ]) continue;
          const EZ = Math.max(0, Math.min(fZ.width - 1, Math.floor((gZ * AZ + rZ * SZ + NZ * eZ) * fZ.width))),
            tZ = 4 * (Math.max(0, Math.min(fZ.height - 1, Math.floor((gZ * WZ + rZ * LZ + NZ * MZ) * fZ.height))) * fZ.width + EZ);
          fZ.pixels[tZ + 3] < qZ || (vZ[dZ] = XZ, uZ[4 * dZ] = fZ.pixels[tZ] * bZ, uZ[4 * dZ + 1] = fZ.pixels[tZ + 1] * bZ, uZ[4 * dZ + 2] = fZ.pixels[tZ + 2] * bZ, uZ[4 * dZ + 3] = 255)
        }
    }
    return IZ(uZ, QZ, pZ), uZ
  }
  let NZ = NaN,
    gZ = new Int32Array(0);

  function IZ(ZZ, fZ, QZ) {
    let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fZ => 0 !== ZZ[4 * fZ + 3];
    const sZ = new Uint8Array(fZ * fZ);
    for (let pZ = 0; pZ < fZ * fZ; pZ++) sZ[pZ] = aZ(pZ) ? 1 : 0;
    const GZ = (ZZ, QZ) => ZZ >= 0 && QZ >= 0 && ZZ < fZ && QZ < fZ && 0 === sZ[QZ * fZ + ZZ],
      yZ = new Float32Array(fZ * fZ).fill(1 / 0),
      rZ = function(ZZ) {
        if (ZZ !== NZ) {
          const fZ = Math.ceil(ZZ + 1),
            QZ = [];
          for (let aZ = -fZ; aZ <= fZ; aZ++)
            for (let sZ = -fZ; sZ <= fZ; sZ++) {
              const fZ = sZ * sZ + aZ * aZ;
              fZ > 0 && fZ < (ZZ + 1) ** 2 && QZ.push(sZ, aZ, fZ)
            }
          NZ = ZZ, gZ = Int32Array.from(QZ)
        }
        return gZ
      }(QZ);
    for (let pZ = 0; pZ < fZ; pZ++)
      for (let ZZ = 0; ZZ < fZ; ZZ++) {
        if (1 === sZ[pZ * fZ + ZZ] && (GZ(ZZ - 1, pZ) || GZ(ZZ + 1, pZ) || GZ(ZZ, pZ - 1) || GZ(ZZ, pZ + 1)))
          for (let QZ = 0; QZ < rZ.length; QZ += 3) {
            const aZ = ZZ + rZ[QZ],
              sZ = pZ + rZ[QZ + 1];
            if (aZ >= 0 && sZ >= 0 && aZ < fZ && sZ < fZ) {
              const ZZ = sZ * fZ + aZ;
              yZ[ZZ] = Math.min(yZ[ZZ], rZ[QZ + 2])
            }
          }
      }
    for (let NZ = 0; NZ < fZ * fZ; NZ++) 1 !== sZ[NZ] && yZ[NZ] !== 1 / 0 && (ZZ.set(pZ, 4 * NZ), ZZ[4 * NZ + 3] = Math.round(255 * Math.min(1, QZ + 1 - Math.sqrt(yZ[NZ]))))
  }
  const CZ = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    KZ = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    vZ = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    },
    uZ = {
      boxes: [
        [0, 0, 7 / 16, 1, 1, 9 / 16]
      ],
      cropFaces: !0,
      frameEdges: !0
    },
    qZ = 1 / 32;
  const zZ = 1e-6;

  function hZ(ZZ, fZ, QZ, aZ) {
    let {
      origin: sZ,
      across: GZ,
      down: pZ,
      texture: yZ,
      rect: [rZ, NZ, gZ, IZ],
      shade: CZ
    } = aZ;
    const KZ = GZ.x * pZ.y - GZ.y * pZ.x;
    if (Math.abs(KZ) < 1e-9) return;
    const vZ = [sZ.x, sZ.x + GZ.x, sZ.x + pZ.x, sZ.x + GZ.x + pZ.x],
      uZ = [sZ.y, sZ.y + GZ.y, sZ.y + pZ.y, sZ.y + GZ.y + pZ.y],
      qZ = Math.max(0, Math.floor(Math.min(...vZ))),
      hZ = Math.min(QZ - 1, Math.ceil(Math.max(...vZ))),
      oZ = Math.max(0, Math.floor(Math.min(...uZ))),
      nZ = Math.min(QZ - 1, Math.ceil(Math.max(...uZ)));
    for (let JZ = oZ; JZ <= nZ; JZ++)
      for (let aZ = qZ; aZ <= hZ; aZ++) {
        const vZ = aZ + .5 - sZ.x,
          uZ = JZ + .5 - sZ.y,
          qZ = (vZ * pZ.y - uZ * pZ.x) / KZ,
          hZ = (GZ.x * uZ - GZ.y * vZ) / KZ;
        if (qZ < -zZ || qZ > 1 + zZ || hZ < -zZ || hZ > 1 + zZ) continue;
        const oZ = JZ * QZ + aZ;
        fZ[oZ] = 1;
        const nZ = rZ + Math.min(Math.max(qZ, 0), 1) * (gZ - rZ),
          cZ = NZ + Math.min(Math.max(hZ, 0), 1) * (IZ - NZ),
          bZ = Math.min(yZ.width - 1, Math.floor(nZ * yZ.width)),
          AZ = 4 * (Math.min(yZ.height - 1, Math.floor(cZ * yZ.height)) * yZ.width + bZ),
          WZ = yZ.pixels[AZ + 3] / 255;
        if (0 === WZ) continue;
        const SZ = 4 * oZ,
          LZ = ZZ[SZ + 3] / 255 * (1 - WZ),
          eZ = WZ + LZ;
        for (let fZ = 0; fZ < 3; fZ++) ZZ[SZ + fZ] = (yZ.pixels[AZ + fZ] * CZ * WZ + ZZ[SZ + fZ] * LZ) / eZ;
        ZZ[SZ + 3] = 255 * eZ
      }
  }
  const oZ = {
    0: 1,
    2: 3,
    3: 1,
    4: 2,
    6: 4
  };
  async function nZ(ZZ) {
    const fZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength);
    if (ZZ.length < 33 || 2303741511 !== fZ.getUint32(0) || 218765834 !== fZ.getUint32(4)) throw new Error("not a PNG");
    const QZ = fZ.getUint32(16),
      aZ = fZ.getUint32(20),
      [sZ, GZ, , , pZ] = ZZ.subarray(24, 29),
      yZ = oZ[GZ],
      rZ = 3 === GZ;
    if (void 0 === yZ || 0 !== pZ || !(8 === sZ || 1 === yZ && [1, 2, 4].includes(sZ))) throw new Error(`a PNG of colour type ${GZ}, ${sZ} bits, interlace ${pZ}`);
    if (QZ < 1 || aZ < 1 || QZ * aZ > 1048576) throw new Error(`a PNG of ${QZ}x${aZ}`);
    let NZ = new Uint8Array(0);
    const gZ = [];
    for (let qZ = 33; qZ + 12 <= ZZ.length;) {
      const QZ = fZ.getUint32(qZ),
        aZ = String.fromCharCode(...ZZ.subarray(qZ + 4, qZ + 8)),
        sZ = ZZ.slice(qZ + 8, qZ + 8 + QZ);
      if ("PLTE" === aZ) {
        NZ = new Uint8Array(QZ / 3 * 4).fill(255);
        for (let ZZ = 0; ZZ < QZ; ZZ++) NZ[4 * Math.floor(ZZ / 3) + ZZ % 3] = sZ[ZZ]
      } else if ("tRNS" === aZ) {
        if (!rZ) throw new Error("a PNG with a transparent colour key");
        for (let ZZ = 0; ZZ < QZ; ZZ++) NZ[4 * ZZ + 3] = sZ[ZZ]
      } else "IDAT" === aZ && gZ.push(sZ);
      qZ += 12 + QZ
    }
    const IZ = new Uint8Array(await new Response(new Blob(gZ).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),
      CZ = Math.ceil(QZ * yZ * sZ / 8);
    if (IZ.length !== (CZ + 1) * aZ) throw new Error(`a PNG's image data is ${IZ.length} bytes, not ${(CZ+1)*aZ}`);
    ! function(ZZ, fZ, QZ, aZ) {
      for (let sZ = 0; sZ < QZ; sZ++) {
        const QZ = sZ * (fZ + 1) + 1,
          GZ = ZZ[QZ - 1];
        if (GZ > 4) throw new Error(`a PNG row filter ${GZ}`);
        for (let pZ = 0; 0 !== GZ && pZ < fZ; pZ++) {
          const yZ = pZ >= aZ ? ZZ[QZ + pZ - aZ] : 0,
            rZ = sZ > 0 ? ZZ[QZ + pZ - fZ - 1] : 0;
          let NZ = yZ;
          if (2 === GZ) NZ = rZ;
          else if (3 === GZ) NZ = yZ + rZ >> 1;
          else if (4 === GZ) {
            const GZ = pZ >= aZ && sZ > 0 ? ZZ[QZ + pZ - fZ - 1 - aZ] : 0,
              gZ = Math.abs(rZ - GZ),
              IZ = Math.abs(yZ - GZ),
              CZ = Math.abs(yZ + rZ - 2 * GZ);
            NZ = gZ <= IZ && gZ <= CZ ? yZ : IZ <= CZ ? rZ : GZ
          }
          ZZ[QZ + pZ] += NZ
        }
      }
    }(IZ, CZ, aZ, Math.ceil(yZ * sZ / 8));
    const KZ = new Uint8Array(QZ * aZ * 4),
      vZ = (1 << sZ) - 1,
      uZ = 255 / vZ;
    for (let qZ = 0, zZ = 0; qZ < aZ; qZ++) {
      const ZZ = qZ * (CZ + 1) + 1;
      for (let fZ = 0; fZ < QZ; fZ++, zZ += 4) {
        if (1 === yZ) {
          const QZ = fZ * sZ,
            aZ = IZ[ZZ + (QZ >> 3)] >> 8 - sZ - (7 & QZ) & vZ;
          if (rZ) {
            if (4 * aZ >= NZ.length) throw new Error("a PNG palette index past its palette");
            KZ.set(NZ.subarray(4 * aZ, 4 * aZ + 4), zZ)
          } else KZ.fill(aZ * uZ, zZ, zZ + 3), KZ[zZ + 3] = 255;
          continue
        }
        const QZ = ZZ + fZ * yZ,
          aZ = yZ > 2;
        KZ[zZ] = IZ[QZ], KZ[zZ + 1] = IZ[aZ ? QZ + 1 : QZ], KZ[zZ + 2] = IZ[aZ ? QZ + 2 : QZ], KZ[zZ + 3] = yZ % 2 === 0 ? IZ[QZ + yZ - 1] : 255
      }
    }
    return {
      width: QZ,
      height: aZ,
      pixels: KZ
    }
  }

  function JZ(ZZ, fZ, QZ, aZ, sZ) {
    let [GZ, pZ] = fZ, [yZ, rZ] = aZ;
    const NZ = new Float64Array(7),
      gZ = (fZ, QZ, aZ, sZ) => {
        NZ.fill(0);
        for (let pZ = QZ; pZ < sZ; pZ++)
          for (let QZ = fZ; QZ < aZ; QZ++) {
            const fZ = 4 * (pZ * GZ + QZ),
              aZ = ZZ[fZ + 3];
            NZ[3] += aZ;
            for (let QZ = 0; QZ < 3; QZ++) NZ[QZ] += ZZ[fZ + QZ] * aZ, NZ[4 + QZ] += ZZ[fZ + QZ]
          }
      },
      IZ = (ZZ, fZ, QZ) => Math.floor(Math.max(ZZ, 0) * QZ / fZ),
      CZ = (ZZ, fZ, QZ) => Math.min(Math.ceil((Math.min(ZZ, fZ - 1) + 1) * QZ / fZ), QZ);
    for (let KZ = 0, vZ = 0; KZ < rZ; KZ++) {
      const [ZZ, fZ] = [IZ(KZ, rZ, pZ), CZ(KZ, rZ, pZ)];
      for (let aZ = 0; aZ < yZ; aZ++, vZ += 4) {
        const [uZ, qZ] = [IZ(aZ, yZ, GZ), CZ(aZ, yZ, GZ)], zZ = (qZ - uZ) * (fZ - ZZ);
        gZ(uZ, ZZ, qZ, fZ);
        let [hZ, oZ] = [NZ[3], 0];
        if (QZ[vZ + 3] = Math.round(hZ / zZ), 0 === hZ) {
          const [ZZ, fZ, QZ] = NZ.subarray(4);
          sZ && (gZ(IZ(aZ - 2, yZ, GZ), IZ(KZ - 2, rZ, pZ), CZ(aZ + 2, yZ, GZ), CZ(KZ + 2, rZ, pZ)), hZ = NZ[3]), 0 === hZ && (NZ.set([ZZ, fZ, QZ], 4), [hZ, oZ] = [zZ, 4])
        }
        for (let ZZ = 0; ZZ < 3; ZZ++) QZ[vZ + ZZ] = Math.round(NZ[oZ + ZZ] / hZ)
      }
    }
  }
  async function cZ(ZZ, fZ, QZ) {
    const aZ = await nZ(ZZ);
    if (fZ) {
      const ZZ = 4 * aZ.width,
        fZ = new Uint8Array(aZ.pixels.length);
      for (let QZ = 0; QZ < aZ.height; QZ++) fZ.set(aZ.pixels.subarray(QZ * ZZ, (QZ + 1) * ZZ), (aZ.height - 1 - QZ) * ZZ);
      aZ.pixels = fZ
    }
    return function(ZZ, fZ) {
      const {
        width: QZ,
        height: aZ
      } = ZZ, sZ = 32 - Math.clz32(Math.max(QZ, aZ)), GZ = Array.from({
        length: sZ
      }, ((ZZ, fZ) => [Math.max(QZ >> fZ, 1), Math.max(aZ >> fZ, 1)])), pZ = new Uint8Array(GZ.reduce(((ZZ, fZ) => {
        let [QZ, aZ] = fZ;
        return ZZ + QZ * aZ * 4
      }), 0));
      let yZ = ZZ.pixels,
        rZ = GZ[0],
        NZ = 0;
      for (const [gZ, IZ] of GZ.entries()) {
        const ZZ = pZ.subarray(NZ, NZ + IZ[0] * IZ[1] * 4);
        0 !== gZ || fZ ? JZ(yZ, rZ, ZZ, IZ, fZ) : ZZ.set(yZ), yZ = ZZ, rZ = IZ, NZ += ZZ.length
      }
      return {
        width: QZ,
        height: aZ,
        texels: pZ
      }
    }(aZ, QZ)
  }

  function bZ(ZZ, fZ, QZ) {
    const aZ = ZZ.get(fZ);
    if (void 0 === aZ) throw new Error(`no ${QZ} was sent for ${fZ.slice(0,100)}`);
    return aZ
  }
  const AZ = {
      pixelsOf(ZZ) {
        const fZ = new OffscreenCanvas(ZZ.width, ZZ.height),
          QZ = fZ.getContext("2d", {
            willReadFrequently: !0
          });
        if (!QZ) throw new Error("no 2D context");
        return QZ.drawImage(ZZ, 0, 0), ZZ.close(), {
          width: fZ.width,
          height: fZ.height,
          pixels: QZ.getImageData(0, 0, fZ.width, fZ.height).data
        }
      },
      async encode(ZZ, fZ) {
        const QZ = new OffscreenCanvas(fZ, fZ),
          aZ = QZ.getContext("2d", {
            willReadFrequently: !0
          });
        if (!aZ) throw new Error("no 2D context");
        aZ.putImageData(new ImageData(ZZ, fZ, fZ), 0, 0);
        const sZ = await QZ.convertToBlob();
        return new Promise(((ZZ, fZ) => {
          const QZ = new FileReader;
          QZ.onload = () => {
            ZZ(QZ.result)
          }, QZ.onerror = () => {
            var ZZ;
            fZ(null !== (ZZ = QZ.error) && void 0 !== ZZ ? ZZ : new Error("the icon did not encode"))
          }, QZ.readAsDataURL(sZ)
        }))
      }
    },
    WZ = globalThis.WorkerGlobalScope;
  void 0 !== WZ && globalThis instanceof WZ && function(aZ, sZ) {
    const pZ = new Map,
      NZ = new Map,
      gZ = (ZZ, fZ, QZ) => {
        (async () => {
          try {
            aZ.postMessage({
              type: "drawn",
              id: ZZ,
              url: await sZ.encode(QZ(), fZ)
            })
          } catch (GZ) {
            aZ.postMessage({
              type: "failed",
              message: String(GZ)
            })
          }
        })()
      };
    aZ.onmessage = zZ => {
      let {
        data: oZ
      } = zZ;
      if ("texture" === oZ.type) pZ.set(oZ.key, sZ.pixelsOf(oZ.bitmap));
      else if ("sheet" === oZ.type) {
        const {
          width: ZZ,
          pixels: fZ
        } = sZ.pixelsOf(oZ.bitmap);
        for (const {
            key: QZ,
            top: aZ,
            size: sZ
          }
          of oZ.cells) pZ.set(QZ, {
          width: sZ,
          height: sZ,
          pixels: fZ.slice(aZ * ZZ * 4, (aZ + sZ) * ZZ * 4)
        })
      } else if ("model" === oZ.type) NZ.set(oZ.name, {
        geometry: oZ.geometry,
        texture: sZ.pixelsOf(oZ.bitmap)
      });
      else if ("draw" === oZ.type) {
        const {
          id: aZ,
          top: sZ,
          left: rZ,
          right: NZ,
          itemType: zZ,
          size: nZ,
          outlineWidth: JZ
        } = oZ;
        gZ(aZ, nZ, (() => function(aZ, sZ, pZ, rZ) {
          const NZ = GZ(pZ, rZ),
            gZ = NZ * ZZ,
            CZ = NZ * fZ,
            KZ = NZ * QZ,
            vZ = Math.max(...sZ.boxes.map((ZZ => ZZ[4]))),
            uZ = pZ / 2,
            zZ = CZ + (pZ - CZ - CZ - vZ * KZ) / 2,
            oZ = (ZZ, fZ, QZ) => ({
              x: uZ + (ZZ - QZ) * gZ,
              y: zZ - CZ + (ZZ + QZ) * CZ + (vZ - fZ) * KZ
            }),
            nZ = (ZZ, fZ, QZ, aZ, GZ, pZ) => ({
              origin: ZZ,
              across: {
                x: fZ.x - ZZ.x,
                y: fZ.y - ZZ.y
              },
              down: {
                x: QZ.x - ZZ.x,
                y: QZ.y - ZZ.y
              },
              texture: aZ,
              rect: sZ.cropFaces ? GZ : [0, 0, 1, 1],
              shade: pZ
            }),
            JZ = new Uint8ClampedArray(pZ * pZ * 4),
            cZ = new Uint8Array(pZ * pZ),
            bZ = yZ;
          for (const [ZZ, fZ, QZ, GZ, yZ, IZ] of sZ.boxes) {
            const rZ = nZ(oZ(GZ, yZ, IZ), oZ(GZ, yZ, QZ), oZ(GZ, fZ, IZ), aZ.right, sZ.frameEdges ? [0, 1 - yZ, qZ, 1 - fZ] : [1 - IZ, 1 - yZ, 1 - QZ, 1 - fZ], bZ.right),
              NZ = nZ(oZ(ZZ, yZ, IZ), oZ(GZ, yZ, IZ), oZ(ZZ, fZ, IZ), aZ.left, [ZZ, 1 - yZ, GZ, 1 - fZ], bZ.left),
              gZ = nZ(oZ(ZZ, yZ, QZ), oZ(GZ, yZ, QZ), oZ(ZZ, yZ, IZ), aZ.top, sZ.frameEdges ? [ZZ, .96875, GZ, 1] : [ZZ, QZ, GZ, IZ], bZ.top);
            for (const ZZ of [rZ, NZ, gZ]) hZ(JZ, cZ, pZ, ZZ)
          }
          return IZ(JZ, pZ, rZ, (ZZ => 1 === cZ[ZZ])), JZ
        }({
          top: bZ(pZ, sZ, "texture"),
          left: bZ(pZ, rZ, "texture"),
          right: bZ(pZ, NZ, "texture")
        }, function(ZZ) {
          return "SlabBlock" === ZZ ? KZ : "PaneBlock" === ZZ ? uZ : "StairsBlock" === ZZ ? vZ : CZ
        }(zZ), nZ, JZ)))
      } else if ("levels" === oZ.type) {
        const {
          id: ZZ,
          png: fZ,
          flipY: QZ,
          bleed: sZ
        } = oZ;
        cZ(fZ, QZ, sZ).then((fZ => {
          aZ.postMessage({
            type: "levels",
            id: ZZ,
            image: fZ
          }, [fZ.texels.buffer])
        }), (fZ => {
          console.warn("[blockIconWorker] the GPU makes an image's levels", fZ), aZ.postMessage({
            type: "levels",
            id: ZZ,
            image: null
          })
        }))
      } else {
        const {
          id: ZZ,
          name: fZ,
          size: QZ,
          outlineWidth: aZ
        } = oZ;
        gZ(ZZ, QZ, (() => {
          const {
            geometry: ZZ,
            texture: sZ
          } = bZ(NZ, fZ, "model");
          return rZ(ZZ, sZ, QZ, aZ)
        }))
      }
    }, aZ.postMessage({
      type: "started"
    })
  }(globalThis, AZ)
})();