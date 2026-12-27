export const id = 1;
export const ids = [1];
export const modules = {
  45027: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      drawBlockIcon: () => cZ,
      drawBlockIconUrl: () => bZ,
      getDrawnBlockIcon: () => JZ,
      resetBlockIconDrawingForTests: () => hZ
    });
    var aZ = QZ(45031);
    const sZ = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      GZ = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      pZ = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      },
      yZ = {
        boxes: [
          [0, 0, 7 / 16, 1, 1, 9 / 16]
        ],
        cropFaces: !0,
        frameEdges: !0
      },
      rZ = 1 / 32;
    const NZ = 1e-6;

    function gZ(ZZ, fZ, QZ, aZ) {
      let {
        origin: sZ,
        across: GZ,
        down: pZ,
        texture: yZ,
        rect: [rZ, gZ, IZ, CZ],
        shade: KZ
      } = aZ;
      const vZ = GZ.x * pZ.y - GZ.y * pZ.x;
      if (Math.abs(vZ) < 1e-9) return;
      const uZ = [sZ.x, sZ.x + GZ.x, sZ.x + pZ.x, sZ.x + GZ.x + pZ.x],
        qZ = [sZ.y, sZ.y + GZ.y, sZ.y + pZ.y, sZ.y + GZ.y + pZ.y],
        zZ = Math.max(0, Math.floor(Math.min(...uZ))),
        hZ = Math.min(QZ - 1, Math.ceil(Math.max(...uZ))),
        oZ = Math.max(0, Math.floor(Math.min(...qZ))),
        nZ = Math.min(QZ - 1, Math.ceil(Math.max(...qZ)));
      for (let JZ = oZ; JZ <= nZ; JZ++)
        for (let aZ = zZ; aZ <= hZ; aZ++) {
          const uZ = aZ + .5 - sZ.x,
            qZ = JZ + .5 - sZ.y,
            zZ = (uZ * pZ.y - qZ * pZ.x) / vZ,
            hZ = (GZ.x * qZ - GZ.y * uZ) / vZ;
          if (zZ < -NZ || zZ > 1 + NZ || hZ < -NZ || hZ > 1 + NZ) continue;
          const oZ = JZ * QZ + aZ;
          fZ[oZ] = 1;
          const nZ = rZ + Math.min(Math.max(zZ, 0), 1) * (IZ - rZ),
            cZ = gZ + Math.min(Math.max(hZ, 0), 1) * (CZ - gZ),
            bZ = Math.min(yZ.width - 1, Math.floor(nZ * yZ.width)),
            AZ = 4 * (Math.min(yZ.height - 1, Math.floor(cZ * yZ.height)) * yZ.width + bZ),
            WZ = yZ.pixels[AZ + 3] / 255;
          if (0 === WZ) continue;
          const SZ = 4 * oZ,
            LZ = ZZ[SZ + 3] / 255 * (1 - WZ),
            eZ = WZ + LZ;
          for (let fZ = 0; fZ < 3; fZ++) ZZ[SZ + fZ] = (yZ.pixels[AZ + fZ] * KZ * WZ + ZZ[SZ + fZ] * LZ) / eZ;
          ZZ[SZ + 3] = 255 * eZ
        }
    }
    var IZ = QZ(44747),
      CZ = QZ(44742),
      KZ = QZ(44752);
    const vZ = new Map,
      uZ = new Map,
      qZ = new Map,
      zZ = new Map;

    function hZ() {
      vZ.clear(), uZ.clear(), qZ.clear(), zZ.clear()
    }

    function oZ(ZZ, fZ, QZ) {
      return `${fZ}|${QZ}|${ZZ}`
    }

    function nZ(ZZ, fZ, QZ) {
      let aZ = ZZ.get(fZ);
      return void 0 === aZ && (aZ = QZ().catch((QZ => {
        throw ZZ.delete(fZ), QZ
      })), ZZ.set(fZ, aZ)), aZ
    }

    function JZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return uZ.get(oZ(ZZ, fZ, QZ))
    }

    function cZ(ZZ, fZ, QZ, aZ) {
      const sZ = oZ(ZZ, fZ, QZ);
      return nZ(vZ, sZ, (async () => {
        const GZ = await AZ(aZ(ZZ), fZ, QZ);
        return uZ.set(sZ, GZ), GZ
      }))
    }

    function bZ(ZZ, fZ, QZ, aZ) {
      return nZ(qZ, oZ(ZZ, fZ, QZ), (async () => {
        const sZ = aZ(ZZ),
          GZ = await (0, CZ.c)(sZ, fZ, QZ);
        if (null !== GZ) return GZ;
        const pZ = await AZ(sZ, fZ, QZ);
        return (0, KZ.r)("encodeMs", (() => pZ.toDataURL()))
      }))
    }
    async function AZ(ZZ, fZ, QZ) {
      let {
        top: NZ,
        left: IZ,
        right: CZ,
        itemType: vZ
      } = ZZ;
      const [uZ, qZ, zZ] = await Promise.all([WZ(NZ), WZ(IZ), WZ(CZ)]);
      return (0, KZ.k)(!1), (0, KZ.r)("rasterMs", (() => {
        const ZZ = function(ZZ, fZ, QZ, sZ) {
            const GZ = (0, aZ.j)(QZ, sZ),
              pZ = GZ * aZ.d.across,
              yZ = GZ * aZ.d.down,
              NZ = GZ * aZ.d.up,
              IZ = Math.max(...fZ.boxes.map((ZZ => ZZ[4]))),
              CZ = QZ / 2,
              KZ = yZ + (QZ - yZ - yZ - IZ * NZ) / 2,
              vZ = (ZZ, fZ, QZ) => ({
                x: CZ + (ZZ - QZ) * pZ,
                y: KZ - yZ + (ZZ + QZ) * yZ + (IZ - fZ) * NZ
              }),
              uZ = (ZZ, QZ, aZ, sZ, GZ, pZ) => ({
                origin: ZZ,
                across: {
                  x: QZ.x - ZZ.x,
                  y: QZ.y - ZZ.y
                },
                down: {
                  x: aZ.x - ZZ.x,
                  y: aZ.y - ZZ.y
                },
                texture: sZ,
                rect: fZ.cropFaces ? GZ : [0, 0, 1, 1],
                shade: pZ
              }),
              qZ = new Uint8ClampedArray(QZ * QZ * 4),
              zZ = new Uint8Array(QZ * QZ),
              hZ = aZ.h;
            for (const [aZ, oZ, nZ, JZ, cZ, bZ] of fZ.boxes) {
              const sZ = uZ(vZ(JZ, cZ, bZ), vZ(JZ, cZ, nZ), vZ(JZ, oZ, bZ), ZZ.right, fZ.frameEdges ? [0, 1 - cZ, rZ, 1 - oZ] : [1 - bZ, 1 - cZ, 1 - nZ, 1 - oZ], hZ.right),
                GZ = uZ(vZ(aZ, cZ, bZ), vZ(JZ, cZ, bZ), vZ(aZ, oZ, bZ), ZZ.left, [aZ, 1 - cZ, JZ, 1 - oZ], hZ.left),
                pZ = uZ(vZ(aZ, cZ, nZ), vZ(JZ, cZ, nZ), vZ(aZ, cZ, bZ), ZZ.top, fZ.frameEdges ? [aZ, 1 - rZ, JZ, 1] : [aZ, nZ, JZ, bZ], hZ.top);
              for (const ZZ of [sZ, GZ, pZ]) gZ(qZ, zZ, QZ, ZZ)
            }
            return (0, aZ.m)(qZ, QZ, sZ, (ZZ => 1 === zZ[ZZ])), qZ
          }({
            top: uZ,
            left: qZ,
            right: zZ
          }, function(ZZ) {
            return "SlabBlock" === ZZ ? GZ : "PaneBlock" === ZZ ? yZ : "StairsBlock" === ZZ ? pZ : sZ
          }(vZ), fZ, QZ),
          NZ = document.createElement("canvas");
        NZ.width = fZ, NZ.height = fZ;
        const IZ = NZ.getContext("2d", {
          willReadFrequently: !0
        });
        if (!IZ) throw new Error("Failed to get 2D context");
        return IZ.putImageData(new ImageData(ZZ, fZ, fZ), 0, 0), NZ
      }))
    }

    function WZ(ZZ) {
      return nZ(zZ, (0, IZ.d)(ZZ), (async () => {
        if ("string" === typeof ZZ) return SZ(ZZ);
        const {
          sheetUrl: fZ,
          top: QZ,
          size: aZ,
          fileUrl: sZ
        } = ZZ;
        try {
          return LZ(await (0, CZ.n)(fZ), QZ, aZ, aZ)
        } catch {
          return SZ(sZ)
        }
      }))
    }
    async function SZ(ZZ) {
      const fZ = await (0, CZ.l)(ZZ);
      return LZ(fZ, 0, fZ.width, fZ.height)
    }

    function LZ(ZZ, fZ, QZ, aZ) {
      return (0, KZ.r)("textureMs", (() => {
        const sZ = document.createElement("canvas");
        sZ.width = QZ, sZ.height = aZ;
        const GZ = sZ.getContext("2d", {
          willReadFrequently: !0
        });
        if (!GZ) throw new Error("Failed to get 2D context");
        return GZ.drawImage(ZZ, 0, fZ, QZ, aZ, 0, 0, QZ, aZ), {
          width: QZ,
          height: aZ,
          pixels: GZ.getImageData(0, 0, QZ, aZ).data
        }
      }))
    }
  },
  45031: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ,
      h: () => rZ,
      j: () => pZ,
      m: () => CZ,
      n: () => NZ
    });
    const aZ = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      sZ = .6,
      GZ = {
        width: 2 * aZ.across,
        height: 2 * aZ.down + aZ.up
      };

    function pZ(ZZ, fZ) {
      const QZ = fZ > 0 ? fZ + 1 : 0,
        pZ = ZZ * sZ - fZ / aZ.across;
      return Math.max(0, Math.min(pZ, (ZZ - 2 * QZ) / GZ.height))
    }
    const yZ = [15, 15, 15],
      rZ = {
        top: 1,
        left: .85,
        right: .7
      };

    function NZ(ZZ, fZ, QZ, aZ) {
      const {
        vertices: sZ,
        uvs: yZ,
        indices: rZ,
        shades: NZ
      } = ZZ, gZ = function(ZZ, fZ) {
        const QZ = pZ(ZZ, fZ),
          aZ = GZ.width * QZ,
          sZ = GZ.height * QZ;
        return {
          left: (ZZ - aZ) / 2,
          top: (ZZ - sZ) / 2,
          width: aZ,
          height: sZ
        }
      }(QZ, aZ), IZ = new Float32Array(sZ.length);
      for (let GZ = 0; GZ < sZ.length; GZ += 3) IZ[GZ] = gZ.left + sZ[GZ] * gZ.width, IZ[GZ + 1] = gZ.top + sZ[GZ + 1] * gZ.height, IZ[GZ + 2] = sZ[GZ + 2];
      const KZ = new Float32Array(QZ * QZ).fill(-1 / 0),
        vZ = new Uint8ClampedArray(QZ * QZ * 4),
        uZ = 255 * ZZ.alphaCutoff;
      for (let GZ = 0; GZ < rZ.length; GZ += 3) {
        const [ZZ, aZ, sZ] = [rZ[GZ], rZ[GZ + 1], rZ[GZ + 2]], [pZ, gZ, CZ] = [3 * ZZ, 3 * aZ, 3 * sZ], [qZ, zZ, hZ, oZ, nZ, JZ] = [IZ[pZ], IZ[pZ + 1], IZ[gZ], IZ[gZ + 1], IZ[CZ], IZ[CZ + 1]], cZ = (hZ - qZ) * (JZ - zZ) - (nZ - qZ) * (oZ - zZ);
        if (Math.abs(cZ) < 1e-9) continue;
        const bZ = NZ[GZ / 3],
          [AZ, WZ, SZ, LZ, eZ, MZ] = [yZ[2 * ZZ], yZ[2 * ZZ + 1], yZ[2 * aZ], yZ[2 * aZ + 1], yZ[2 * sZ], yZ[2 * sZ + 1]],
          XZ = Math.max(0, Math.floor(Math.min(qZ, hZ, nZ))),
          dZ = Math.min(QZ - 1, Math.ceil(Math.max(qZ, hZ, nZ))),
          EZ = Math.max(0, Math.floor(Math.min(zZ, oZ, JZ))),
          tZ = Math.min(QZ - 1, Math.ceil(Math.max(zZ, oZ, JZ)));
        for (let GZ = EZ; GZ <= tZ; GZ++)
          for (let ZZ = XZ; ZZ <= dZ; ZZ++) {
            const [aZ, sZ] = [ZZ + .5, GZ + .5], yZ = ((aZ - qZ) * (JZ - zZ) - (nZ - qZ) * (sZ - zZ)) / cZ, rZ = ((hZ - qZ) * (sZ - zZ) - (aZ - qZ) * (oZ - zZ)) / cZ, NZ = 1 - yZ - rZ;
            if (NZ < 0 || yZ < 0 || rZ < 0) continue;
            const XZ = NZ * IZ[pZ + 2] + yZ * IZ[gZ + 2] + rZ * IZ[CZ + 2],
              dZ = GZ * QZ + ZZ;
            if (XZ <= KZ[dZ]) continue;
            const EZ = Math.max(0, Math.min(fZ.width - 1, Math.floor((NZ * AZ + yZ * SZ + rZ * eZ) * fZ.width))),
              tZ = 4 * (Math.max(0, Math.min(fZ.height - 1, Math.floor((NZ * WZ + yZ * LZ + rZ * MZ) * fZ.height))) * fZ.width + EZ);
            fZ.pixels[tZ + 3] < uZ || (KZ[dZ] = XZ, vZ[4 * dZ] = fZ.pixels[tZ] * bZ, vZ[4 * dZ + 1] = fZ.pixels[tZ + 1] * bZ, vZ[4 * dZ + 2] = fZ.pixels[tZ + 2] * bZ, vZ[4 * dZ + 3] = 255)
          }
      }
      return CZ(vZ, QZ, aZ), vZ
    }
    let gZ = NaN,
      IZ = new Int32Array(0);

    function CZ(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fZ => 0 !== ZZ[4 * fZ + 3];
      const sZ = new Uint8Array(fZ * fZ);
      for (let yZ = 0; yZ < fZ * fZ; yZ++) sZ[yZ] = aZ(yZ) ? 1 : 0;
      const GZ = (ZZ, QZ) => ZZ >= 0 && QZ >= 0 && ZZ < fZ && QZ < fZ && 0 === sZ[QZ * fZ + ZZ],
        pZ = new Float32Array(fZ * fZ).fill(1 / 0),
        rZ = function(ZZ) {
          if (ZZ !== gZ) {
            const fZ = Math.ceil(ZZ + 1),
              QZ = [];
            for (let aZ = -fZ; aZ <= fZ; aZ++)
              for (let sZ = -fZ; sZ <= fZ; sZ++) {
                const fZ = sZ * sZ + aZ * aZ;
                fZ > 0 && fZ < (ZZ + 1) ** 2 && QZ.push(sZ, aZ, fZ)
              }
            gZ = ZZ, IZ = Int32Array.from(QZ)
          }
          return IZ
        }(QZ);
      for (let yZ = 0; yZ < fZ; yZ++)
        for (let ZZ = 0; ZZ < fZ; ZZ++) {
          if (1 === sZ[yZ * fZ + ZZ] && (GZ(ZZ - 1, yZ) || GZ(ZZ + 1, yZ) || GZ(ZZ, yZ - 1) || GZ(ZZ, yZ + 1)))
            for (let QZ = 0; QZ < rZ.length; QZ += 3) {
              const aZ = ZZ + rZ[QZ],
                sZ = yZ + rZ[QZ + 1];
              if (aZ >= 0 && sZ >= 0 && aZ < fZ && sZ < fZ) {
                const ZZ = sZ * fZ + aZ;
                pZ[ZZ] = Math.min(pZ[ZZ], rZ[QZ + 2])
              }
            }
        }
      for (let NZ = 0; NZ < fZ * fZ; NZ++) 1 !== sZ[NZ] && pZ[NZ] !== 1 / 0 && (ZZ.set(yZ, 4 * NZ), ZZ[4 * NZ + 3] = Math.round(255 * Math.min(1, QZ + 1 - Math.sqrt(pZ[NZ]))))
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);