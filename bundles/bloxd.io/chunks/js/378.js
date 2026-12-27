export const id = 378;
export const ids = [378];
export const modules = {
  55584: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      ReadExrDataAsync: () => If,
      _ExrTextureLoader: () => gf
    });
    var aZ = QZ(43838),
      sZ = QZ(43990),
      GZ = QZ(44092);
    const pZ = 4,
      yZ = 4,
      rZ = 1,
      NZ = 2,
      gZ = 8,
      IZ = 65536,
      CZ = IZ >> 3,
      KZ = 14,
      vZ = 65537,
      uZ = 1 << KZ,
      qZ = uZ - 1,
      zZ = 59,
      hZ = 63,
      oZ = 2 + hZ - zZ;
    var nZ, JZ;

    function cZ(ZZ, fZ) {
      const QZ = new Uint8Array(ZZ);
      let aZ = 0;
      for (; 0 != QZ[fZ.value + aZ];) aZ += 1;
      const sZ = (new TextDecoder).decode(QZ.slice(fZ.value, fZ.value + aZ));
      return fZ.value = fZ.value + aZ + 1, sZ
    }

    function bZ(ZZ, fZ) {
      const QZ = ZZ.getInt32(fZ.value, !0);
      return fZ.value += pZ, QZ
    }

    function AZ(ZZ, fZ) {
      const QZ = ZZ.getUint32(fZ.value, !0);
      return fZ.value += pZ, QZ
    }

    function WZ(ZZ, fZ) {
      const QZ = ZZ.getUint8(fZ.value);
      return fZ.value += rZ, QZ
    }

    function SZ(ZZ, fZ) {
      const QZ = ZZ.getUint16(fZ.value, !0);
      return fZ.value += NZ, QZ
    }

    function LZ(ZZ, fZ) {
      const QZ = ZZ[fZ.value];
      return fZ.value += rZ, QZ
    }

    function eZ(ZZ, fZ) {
      let QZ;
      return QZ = "getBigInt64" in DataView.prototype ? Number(ZZ.getBigInt64(fZ.value, !0)) : ZZ.getUint32(fZ.value + 4, !0) + Number(ZZ.getUint32(fZ.value, !0) << 32), fZ.value += gZ, QZ
    }

    function MZ(ZZ, fZ) {
      const QZ = ZZ.getFloat32(fZ.value, !0);
      return fZ.value += yZ, QZ
    }

    function XZ(ZZ, fZ) {
      return (0, GZ.d)(SZ(ZZ, fZ))
    }

    function dZ(ZZ, fZ) {
      return (0, GZ.f)((0, sZ.e)(MZ(ZZ, fZ), -GZ.e, GZ.e))
    }

    function EZ(ZZ, fZ, QZ, aZ) {
      switch (QZ) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(ZZ, fZ, QZ) {
            const aZ = (new TextDecoder).decode(new Uint8Array(ZZ).slice(fZ.value, fZ.value + QZ));
            return fZ.value = fZ.value + QZ, aZ
          }(ZZ.buffer, fZ, aZ);
        case "chlist":
          return function(ZZ, fZ, QZ) {
            const aZ = fZ.value,
              sZ = [];
            for (; fZ.value < aZ + QZ - 1;) {
              const QZ = cZ(ZZ.buffer, fZ),
                aZ = bZ(ZZ, fZ),
                GZ = WZ(ZZ, fZ);
              fZ.value += 3;
              const pZ = bZ(ZZ, fZ),
                yZ = bZ(ZZ, fZ);
              sZ.push({
                name: QZ,
                pixelType: aZ,
                pLinear: GZ,
                xSampling: pZ,
                ySampling: yZ
              })
            }
            return fZ.value += 1, sZ
          }(ZZ, fZ, aZ);
        case "chromaticities":
          return function(ZZ, fZ) {
            return {
              redX: MZ(ZZ, fZ),
              redY: MZ(ZZ, fZ),
              greenX: MZ(ZZ, fZ),
              greenY: MZ(ZZ, fZ),
              blueX: MZ(ZZ, fZ),
              blueY: MZ(ZZ, fZ),
              whiteX: MZ(ZZ, fZ),
              whiteY: MZ(ZZ, fZ)
            }
          }(ZZ, fZ);
        case "compression":
          return function(ZZ, fZ) {
            return WZ(ZZ, fZ)
          }(ZZ, fZ);
        case "box2i":
          return function(ZZ, fZ) {
            return {
              xMin: bZ(ZZ, fZ),
              yMin: bZ(ZZ, fZ),
              xMax: bZ(ZZ, fZ),
              yMax: bZ(ZZ, fZ)
            }
          }(ZZ, fZ);
        case "lineOrder":
          return function(ZZ, fZ) {
            const QZ = WZ(ZZ, fZ);
            return JZ[QZ]
          }(ZZ, fZ);
        case "float":
          return MZ(ZZ, fZ);
        case "v2f":
          return function(ZZ, fZ) {
            return [MZ(ZZ, fZ), MZ(ZZ, fZ)]
          }(ZZ, fZ);
        case "v3f":
          return function(ZZ, fZ) {
            return [MZ(ZZ, fZ), MZ(ZZ, fZ), MZ(ZZ, fZ)]
          }(ZZ, fZ);
        case "int":
          return bZ(ZZ, fZ);
        case "rational":
          return function(ZZ, fZ) {
            return [bZ(ZZ, fZ), AZ(ZZ, fZ)]
          }(ZZ, fZ);
        case "timecode":
          return function(ZZ, fZ) {
            return [AZ(ZZ, fZ), AZ(ZZ, fZ)]
          }(ZZ, fZ);
        case "preview":
          return fZ.value += aZ, "skipped";
        default:
          return void(fZ.value += aZ)
      }
    }

    function tZ(ZZ) {
      for (let fZ = 1; fZ < ZZ.length; fZ++) {
        const QZ = ZZ[fZ - 1] + ZZ[fZ] - 128;
        ZZ[fZ] = QZ
      }
    }

    function iZ(ZZ, fZ) {
      let QZ = 0,
        aZ = Math.floor((ZZ.length + 1) / 2),
        sZ = 0;
      const GZ = ZZ.length - 1;
      for (; !(sZ > GZ) && (fZ[sZ++] = ZZ[QZ++], !(sZ > GZ));) fZ[sZ++] = ZZ[aZ++]
    }! function(ZZ) {
      ZZ[ZZ.NO_COMPRESSION = 0] = "NO_COMPRESSION", ZZ[ZZ.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", ZZ[ZZ.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", ZZ[ZZ.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", ZZ[ZZ.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", ZZ[ZZ.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(nZ || (nZ = {})),
    function(ZZ) {
      ZZ[ZZ.INCREASING_Y = 0] = "INCREASING_Y", ZZ[ZZ.DECREASING_Y = 1] = "DECREASING_Y"
    }(JZ || (JZ = {}));
    const HZ = 20000630;

    function PZ(ZZ, fZ) {
      if (ZZ.getUint32(0, !0) != HZ) throw new Error("Incorrect OpenEXR format");
      const QZ = ZZ.getUint8(4),
        sZ = ZZ.getUint8(5),
        GZ = {
          singleTile: !!(2 & sZ),
          longName: !!(4 & sZ),
          deepFormat: !!(8 & sZ),
          multiPart: !!(16 & sZ)
        };
      fZ.value = 8;
      const pZ = {};
      let yZ = !0;
      for (; yZ;) {
        const QZ = cZ(ZZ.buffer, fZ);
        if (QZ) {
          const sZ = cZ(ZZ.buffer, fZ),
            GZ = EZ(ZZ, fZ, sZ, AZ(ZZ, fZ));
          void 0 === GZ ? aZ.b.Warn(`Unknown header attribute type ${sZ}'.`) : pZ[QZ] = GZ
        } else yZ = !1
      }
      if (0 != (-5 & sZ)) throw new Error("Unsupported file format");
      return {
        version: QZ,
        spec: GZ,
        ...pZ
      }
    }
    const UZ = 32768,
      kZ = 65535;

    function VZ(ZZ, fZ, QZ, aZ, sZ) {
      for (; QZ < ZZ;) fZ = fZ << 8 | LZ(aZ, sZ), QZ += 8;
      return {
        l: fZ >> (QZ -= ZZ) & (1 << ZZ) - 1,
        c: fZ,
        lc: QZ
      }
    }

    function DZ(ZZ, fZ, QZ, aZ) {
      return {
        c: ZZ = ZZ << 8 | LZ(QZ, aZ),
        lc: fZ += 8
      }
    }

    function YZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
      if (ZZ == fZ) {
        if (aZ < 8) {
          const ZZ = DZ(QZ, aZ, sZ, GZ);
          QZ = ZZ.c, aZ = ZZ.lc
        }
        let ZZ = QZ >> (aZ -= 8);
        if (ZZ = new Uint8Array([ZZ])[0], yZ.value + ZZ > rZ) return null;
        const fZ = pZ[yZ.value - 1];
        for (; ZZ-- > 0;) pZ[yZ.value++] = fZ
      } else {
        if (!(yZ.value < rZ)) return null;
        pZ[yZ.value++] = ZZ
      }
      return {
        c: QZ,
        lc: aZ
      }
    }
    const OZ = new Array(59);

    function FZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
      const pZ = fZ;
      let yZ = 0,
        rZ = 0;
      for (; aZ <= sZ; aZ++) {
        if (pZ.value - fZ.value > QZ) return;
        let NZ = VZ(6, yZ, rZ, ZZ, pZ);
        const gZ = NZ.l;
        if (yZ = NZ.c, rZ = NZ.lc, GZ[aZ] = gZ, gZ == hZ) {
          if (pZ.value - fZ.value > QZ) throw new Error("Error in HufUnpackEncTable");
          NZ = VZ(8, yZ, rZ, ZZ, pZ);
          let gZ = NZ.l + oZ;
          if (yZ = NZ.c, rZ = NZ.lc, aZ + gZ > sZ + 1) throw new Error("Error in HufUnpackEncTable");
          for (; gZ--;) GZ[aZ++] = 0;
          aZ--
        } else if (gZ >= zZ) {
          let ZZ = gZ - zZ + 2;
          if (aZ + ZZ > sZ + 1) throw new Error("Error in HufUnpackEncTable");
          for (; ZZ--;) GZ[aZ++] = 0;
          aZ--
        }
      }! function(ZZ) {
        for (let QZ = 0; QZ <= 58; ++QZ) OZ[QZ] = 0;
        for (let QZ = 0; QZ < vZ; ++QZ) OZ[ZZ[QZ]] += 1;
        let fZ = 0;
        for (let QZ = 58; QZ > 0; --QZ) {
          const ZZ = fZ + OZ[QZ] >> 1;
          OZ[QZ] = fZ, fZ = ZZ
        }
        for (let QZ = 0; QZ < vZ; ++QZ) {
          const fZ = ZZ[QZ];
          fZ > 0 && (ZZ[QZ] = fZ | OZ[fZ]++ << 6)
        }
      }(GZ)
    }

    function TZ(ZZ) {
      return 63 & ZZ
    }

    function RZ(ZZ) {
      return ZZ >> 6
    }

    function mZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
      const pZ = QZ.value,
        yZ = AZ(fZ, QZ),
        rZ = AZ(fZ, QZ);
      QZ.value += 4;
      const NZ = AZ(fZ, QZ);
      if (QZ.value += 4, yZ < 0 || yZ >= vZ || rZ < 0 || rZ >= vZ) throw new Error("Wrong HUF_ENCSIZE");
      const gZ = new Array(vZ),
        IZ = new Array(uZ);
      ! function(ZZ) {
        for (let fZ = 0; fZ < uZ; fZ++) ZZ[fZ] = {}, ZZ[fZ].len = 0, ZZ[fZ].lit = 0, ZZ[fZ].p = null
      }(IZ);
      if (FZ(ZZ, QZ, aZ - (QZ.value - pZ), yZ, rZ, gZ), NZ > 8 * (aZ - (QZ.value - pZ))) throw new Error("Wrong hufUncompress");
      ! function(ZZ, fZ, QZ, aZ) {
        for (; fZ <= QZ; fZ++) {
          const QZ = RZ(ZZ[fZ]),
            sZ = TZ(ZZ[fZ]);
          if (QZ >> sZ) throw new Error("Invalid table entry");
          if (sZ > KZ) {
            const ZZ = aZ[QZ >> sZ - KZ];
            if (ZZ.len) throw new Error("Invalid table entry");
            if (ZZ.lit++, ZZ.p) {
              const fZ = ZZ.p;
              ZZ.p = new Array(ZZ.lit);
              for (let QZ = 0; QZ < ZZ.lit - 1; ++QZ) ZZ.p[QZ] = fZ[QZ]
            } else ZZ.p = new Array(1);
            ZZ.p[ZZ.lit - 1] = fZ
          } else if (sZ) {
            let ZZ = 0;
            for (let GZ = 1 << KZ - sZ; GZ > 0; GZ--) {
              const GZ = aZ[(QZ << KZ - sZ) + ZZ];
              if (GZ.len || GZ.p) throw new Error("Invalid table entry");
              GZ.len = sZ, GZ.lit = fZ, ZZ++
            }
          }
        }
      }(gZ, yZ, rZ, IZ),
      function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
        let NZ = 0,
          gZ = 0;
        const IZ = pZ,
          CZ = Math.trunc(aZ.value + (sZ + 7) / 8);
        for (; aZ.value < CZ;) {
          let sZ = DZ(NZ, gZ, QZ, aZ);
          for (NZ = sZ.c, gZ = sZ.lc; gZ >= KZ;) {
            const pZ = fZ[NZ >> gZ - KZ & qZ];
            if (pZ.len) {
              gZ -= pZ.len;
              const ZZ = YZ(pZ.lit, GZ, NZ, gZ, QZ, aZ, yZ, rZ, IZ);
              ZZ && (NZ = ZZ.c, gZ = ZZ.lc)
            } else {
              if (!pZ.p) throw new Error("hufDecode issues");
              let fZ;
              for (fZ = 0; fZ < pZ.lit; fZ++) {
                const KZ = TZ(ZZ[pZ.p[fZ]]);
                for (; gZ < KZ && aZ.value < CZ;) sZ = DZ(NZ, gZ, QZ, aZ), NZ = sZ.c, gZ = sZ.lc;
                if (gZ >= KZ && RZ(ZZ[pZ.p[fZ]]) == (NZ >> gZ - KZ & (1 << KZ) - 1)) {
                  gZ -= KZ;
                  const ZZ = YZ(pZ.p[fZ], GZ, NZ, gZ, QZ, aZ, yZ, rZ, IZ);
                  ZZ && (NZ = ZZ.c, gZ = ZZ.lc);
                  break
                }
              }
              if (fZ == pZ.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const vZ = 8 - sZ & 7;
        for (NZ >>= vZ, gZ -= vZ; gZ > 0;) {
          const ZZ = fZ[NZ << KZ - gZ & qZ];
          if (!ZZ.len) throw new Error("HufDecode issues");
          {
            gZ -= ZZ.len;
            const fZ = YZ(ZZ.lit, GZ, NZ, gZ, QZ, aZ, yZ, rZ, IZ);
            fZ && (NZ = fZ.c, gZ = fZ.lc)
          }
        }
      }(gZ, IZ, ZZ, QZ, NZ, rZ, GZ, sZ, {
        value: 0
      })
    }

    function lZ(ZZ) {
      return 65535 & ZZ
    }

    function xZ(ZZ) {
      const fZ = lZ(ZZ);
      return fZ > 32767 ? fZ - 65536 : fZ
    }

    function wZ(ZZ, fZ) {
      const QZ = xZ(ZZ),
        aZ = xZ(fZ),
        sZ = QZ + (1 & aZ) + (aZ >> 1);
      return {
        a: sZ,
        b: sZ - aZ
      }
    }

    function jZ(ZZ, fZ) {
      const QZ = lZ(ZZ),
        aZ = lZ(fZ),
        sZ = QZ - (aZ >> 1) & kZ;
      return {
        a: aZ + sZ - UZ & kZ,
        b: sZ
      }
    }

    function BZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
      const yZ = pZ < 16384,
        rZ = QZ > sZ ? sZ : QZ;
      let NZ, gZ, IZ = 1;
      for (; IZ <= rZ;) IZ <<= 1;
      for (IZ >>= 1, NZ = IZ, IZ >>= 1; IZ >= 1;) {
        gZ = 0;
        const pZ = gZ + GZ * (sZ - NZ),
          rZ = GZ * IZ,
          CZ = GZ * NZ,
          KZ = aZ * IZ,
          vZ = aZ * NZ;
        let uZ, qZ, zZ, hZ;
        for (; gZ <= pZ; gZ += CZ) {
          let sZ = gZ;
          const GZ = gZ + aZ * (QZ - NZ);
          for (; sZ <= GZ; sZ += vZ) {
            const QZ = sZ + KZ,
              aZ = sZ + rZ,
              GZ = aZ + KZ;
            if (yZ) {
              let pZ = wZ(ZZ[sZ + fZ], ZZ[aZ + fZ]);
              uZ = pZ.a, zZ = pZ.b, pZ = wZ(ZZ[QZ + fZ], ZZ[GZ + fZ]), qZ = pZ.a, hZ = pZ.b, pZ = wZ(uZ, qZ), ZZ[sZ + fZ] = pZ.a, ZZ[QZ + fZ] = pZ.b, pZ = wZ(zZ, hZ), ZZ[aZ + fZ] = pZ.a, ZZ[GZ + fZ] = pZ.b
            } else {
              let pZ = jZ(ZZ[sZ + fZ], ZZ[aZ + fZ]);
              uZ = pZ.a, zZ = pZ.b, pZ = jZ(ZZ[QZ + fZ], ZZ[GZ + fZ]), qZ = pZ.a, hZ = pZ.b, pZ = jZ(uZ, qZ), ZZ[sZ + fZ] = pZ.a, ZZ[QZ + fZ] = pZ.b, pZ = jZ(zZ, hZ), ZZ[aZ + fZ] = pZ.a, ZZ[GZ + fZ] = pZ.b
            }
          }
          if (QZ & IZ) {
            const QZ = sZ + rZ;
            let aZ;
            aZ = yZ ? wZ(ZZ[sZ + fZ], ZZ[QZ + fZ]) : jZ(ZZ[sZ + fZ], ZZ[QZ + fZ]), uZ = aZ.a, ZZ[QZ + fZ] = aZ.b, ZZ[sZ + fZ] = uZ
          }
        }
        if (sZ & IZ) {
          let sZ = gZ;
          const GZ = gZ + aZ * (QZ - NZ);
          for (; sZ <= GZ; sZ += vZ) {
            const QZ = sZ + KZ;
            let aZ;
            aZ = yZ ? wZ(ZZ[sZ + fZ], ZZ[QZ + fZ]) : jZ(ZZ[sZ + fZ], ZZ[QZ + fZ]), uZ = aZ.a, ZZ[QZ + fZ] = aZ.b, ZZ[sZ + fZ] = uZ
          }
        }
        NZ = IZ, IZ >>= 1
      }
      return gZ
    }

    function Zf(ZZ) {
      return new DataView(ZZ.array.buffer, ZZ.offset.value, ZZ.size)
    }

    function ff(ZZ) {
      const fZ = ZZ.viewer.buffer.slice(ZZ.offset.value, ZZ.offset.value + ZZ.size),
        QZ = new Uint8Array(function(ZZ) {
          let fZ = ZZ.byteLength;
          const QZ = [];
          let aZ = 0;
          const sZ = new DataView(ZZ);
          for (; fZ > 0;) {
            const ZZ = sZ.getInt8(aZ++);
            if (ZZ < 0) {
              const GZ = -ZZ;
              fZ -= GZ + 1;
              for (let ZZ = 0; ZZ < GZ; ZZ++) QZ.push(sZ.getUint8(aZ++))
            } else {
              const GZ = ZZ;
              fZ -= 2;
              const pZ = sZ.getUint8(aZ++);
              for (let ZZ = 0; ZZ < GZ + 1; ZZ++) QZ.push(pZ)
            }
          }
          return QZ
        }(fZ)),
        aZ = new Uint8Array(QZ.length);
      return tZ(QZ), iZ(QZ, aZ), new DataView(aZ.buffer)
    }

    function Qf(ZZ) {
      const fZ = ZZ.array.slice(ZZ.offset.value, ZZ.offset.value + ZZ.size),
        QZ = fflate.unzlibSync(fZ),
        aZ = new Uint8Array(QZ.length);
      return tZ(QZ), iZ(QZ, aZ), new DataView(aZ.buffer)
    }

    function af(ZZ) {
      const fZ = ZZ.array.slice(ZZ.offset.value, ZZ.offset.value + ZZ.size),
        QZ = fflate.unzlibSync(fZ),
        aZ = ZZ.lines * ZZ.channels * ZZ.width,
        sZ = 1 == ZZ.type ? new Uint16Array(aZ) : new Uint32Array(aZ);
      let GZ = 0,
        pZ = 0;
      const yZ = new Array(4);
      for (let rZ = 0; rZ < ZZ.lines; rZ++)
        for (let fZ = 0; fZ < ZZ.channels; fZ++) {
          let fZ = 0;
          switch (ZZ.type) {
            case 1:
              yZ[0] = GZ, yZ[1] = yZ[0] + ZZ.width, GZ = yZ[1] + ZZ.width;
              for (let aZ = 0; aZ < ZZ.width; ++aZ) {
                fZ += QZ[yZ[0]++] << 8 | QZ[yZ[1]++], sZ[pZ] = fZ, pZ++
              }
              break;
            case 2:
              yZ[0] = GZ, yZ[1] = yZ[0] + ZZ.width, yZ[2] = yZ[1] + ZZ.width, GZ = yZ[2] + ZZ.width;
              for (let aZ = 0; aZ < ZZ.width; ++aZ) {
                fZ += QZ[yZ[0]++] << 24 | QZ[yZ[1]++] << 16 | QZ[yZ[2]++] << 8, sZ[pZ] = fZ, pZ++
              }
          }
        }
      return new DataView(sZ.buffer)
    }

    function sf(ZZ) {
      const fZ = ZZ.viewer,
        QZ = {
          value: ZZ.offset.value
        },
        aZ = new Uint16Array(ZZ.width * ZZ.scanlineBlockSize * (ZZ.channels * ZZ.type)),
        sZ = new Uint8Array(CZ);
      let GZ = 0;
      const pZ = new Array(ZZ.channels);
      for (let NZ = 0; NZ < ZZ.channels; NZ++) pZ[NZ] = {}, pZ[NZ].start = GZ, pZ[NZ].end = pZ[NZ].start, pZ[NZ].nx = ZZ.width, pZ[NZ].ny = ZZ.lines, pZ[NZ].size = ZZ.type, GZ += pZ[NZ].nx * pZ[NZ].ny * pZ[NZ].size;
      const yZ = SZ(fZ, QZ),
        rZ = SZ(fZ, QZ);
      if (rZ >= CZ) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (yZ <= rZ)
        for (let NZ = 0; NZ < rZ - yZ + 1; NZ++) sZ[NZ + yZ] = WZ(fZ, QZ);
      const gZ = new Uint16Array(IZ),
        KZ = function(ZZ, fZ) {
          let QZ = 0;
          for (let sZ = 0; sZ < IZ; ++sZ)(0 == sZ || ZZ[sZ >> 3] & 1 << (7 & sZ)) && (fZ[QZ++] = sZ);
          const aZ = QZ - 1;
          for (; QZ < IZ;) fZ[QZ++] = 0;
          return aZ
        }(sZ, gZ),
        vZ = AZ(fZ, QZ);
      mZ(ZZ.array, fZ, QZ, vZ, aZ, GZ);
      for (let NZ = 0; NZ < ZZ.channels; ++NZ) {
        const ZZ = pZ[NZ];
        for (let fZ = 0; fZ < pZ[NZ].size; ++fZ) BZ(aZ, ZZ.start + fZ, ZZ.nx, ZZ.size, ZZ.ny, ZZ.nx * ZZ.size, KZ)
      }! function(ZZ, fZ, QZ) {
        for (let aZ = 0; aZ < QZ; ++aZ) fZ[aZ] = ZZ[fZ[aZ]]
      }(gZ, aZ, GZ);
      let uZ = 0;
      const qZ = new Uint8Array(aZ.buffer.byteLength);
      for (let IZ = 0; IZ < ZZ.lines; IZ++)
        for (let fZ = 0; fZ < ZZ.channels; fZ++) {
          const ZZ = pZ[fZ],
            QZ = ZZ.nx * ZZ.size,
            sZ = new Uint8Array(aZ.buffer, ZZ.end * NZ, QZ * NZ);
          qZ.set(sZ, uZ), uZ += QZ * NZ, ZZ.end += QZ
        }
      return new DataView(qZ.buffer)
    }
    var Gf, pf = QZ(44107);
    ! function(ZZ) {
      ZZ[ZZ.Float = 0] = "Float", ZZ[ZZ.HalfFloat = 1] = "HalfFloat"
    }(Gf || (Gf = {}));
    class yf {}
    async function rf(ZZ, fZ, QZ, aZ) {
      const sZ = {
        size: 0,
        viewer: fZ,
        array: new Uint8Array(fZ.buffer),
        offset: QZ,
        width: ZZ.dataWindow.xMax - ZZ.dataWindow.xMin + 1,
        height: ZZ.dataWindow.yMax - ZZ.dataWindow.yMin + 1,
        channels: ZZ.channels.length,
        channelLineOffsets: {},
        scanOrder: () => 0,
        bytesPerLine: 0,
        outLineWidth: 0,
        lines: 0,
        scanlineBlockSize: 0,
        inputSize: null,
        type: 0,
        uncompress: null,
        getter: () => 0,
        format: 5,
        outputChannels: 0,
        decodeChannels: {},
        blockCount: null,
        byteArray: null,
        linearSpace: !1,
        textureType: 0
      };
      switch (ZZ.compression) {
        case nZ.NO_COMPRESSION:
          sZ.lines = 1, sZ.uncompress = Zf;
          break;
        case nZ.RLE_COMPRESSION:
          sZ.lines = 1, sZ.uncompress = ff;
          break;
        case nZ.ZIPS_COMPRESSION:
          sZ.lines = 1, sZ.uncompress = Qf, await pf.e.LoadScriptAsync(yf.FFLATEUrl);
          break;
        case nZ.ZIP_COMPRESSION:
          sZ.lines = 16, sZ.uncompress = Qf, await pf.e.LoadScriptAsync(yf.FFLATEUrl);
          break;
        case nZ.PIZ_COMPRESSION:
          sZ.lines = 32, sZ.uncompress = sf;
          break;
        case nZ.PXR24_COMPRESSION:
          sZ.lines = 16, sZ.uncompress = af, await pf.e.LoadScriptAsync(yf.FFLATEUrl);
          break;
        default:
          throw new Error(nZ[ZZ.compression] + " is unsupported")
      }
      sZ.scanlineBlockSize = sZ.lines;
      const GZ = {};
      for (const yZ of ZZ.channels) switch (yZ.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          GZ[yZ.name] = !0, sZ.type = yZ.pixelType
      }
      let pZ = !1;
      if (GZ.R && GZ.G && GZ.B && GZ.A) sZ.outputChannels = 4, sZ.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (GZ.R && GZ.G && GZ.B) pZ = !0, sZ.outputChannels = 4, sZ.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (GZ.R && GZ.G) sZ.outputChannels = 2, sZ.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (GZ.R) sZ.outputChannels = 1, sZ.decodeChannels = {
        R: 0
      };
      else {
        if (!GZ.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        sZ.outputChannels = 1, sZ.decodeChannels = {
          Y: 0
        }
      }
      if (1 === sZ.type) switch (aZ) {
        case Gf.Float:
          sZ.getter = XZ, sZ.inputSize = NZ;
          break;
        case Gf.HalfFloat:
          sZ.getter = SZ, sZ.inputSize = NZ
      } else {
        if (2 !== sZ.type) throw new Error("Unsupported pixelType " + sZ.type + " for " + ZZ.compression);
        switch (aZ) {
          case Gf.Float:
            sZ.getter = MZ, sZ.inputSize = yZ;
            break;
          case Gf.HalfFloat:
            sZ.getter = dZ, sZ.inputSize = yZ
        }
      }
      sZ.blockCount = sZ.height / sZ.scanlineBlockSize;
      for (let yZ = 0; yZ < sZ.blockCount; yZ++) eZ(fZ, QZ);
      const rZ = sZ.width * sZ.height * sZ.outputChannels;
      switch (aZ) {
        case Gf.Float:
          sZ.byteArray = new Float32Array(rZ), sZ.textureType = 1, pZ && sZ.byteArray.fill(1, 0, rZ);
          break;
        case Gf.HalfFloat:
          sZ.byteArray = new Uint16Array(rZ), sZ.textureType = 2, pZ && sZ.byteArray.fill(15360, 0, rZ);
          break;
        default:
          throw new Error("Unsupported type: " + aZ)
      }
      let gZ = 0;
      for (const yZ of ZZ.channels) void 0 !== sZ.decodeChannels[yZ.name] && (sZ.channelLineOffsets[yZ.name] = gZ * sZ.width), gZ += 2 * yZ.pixelType;
      return sZ.bytesPerLine = sZ.width * gZ, sZ.outLineWidth = sZ.width * sZ.outputChannels, "INCREASING_Y" === ZZ.lineOrder ? sZ.scanOrder = ZZ => ZZ : sZ.scanOrder = ZZ => sZ.height - 1 - ZZ, 4 == sZ.outputChannels ? (sZ.format = 5, sZ.linearSpace = !0) : (sZ.format = 6, sZ.linearSpace = !1), sZ
    }

    function Nf(ZZ, fZ, QZ, aZ) {
      const sZ = {
        value: 0
      };
      for (let GZ = 0; GZ < ZZ.height / ZZ.scanlineBlockSize; GZ++) {
        const pZ = bZ(QZ, aZ) - fZ.dataWindow.yMin;
        ZZ.size = AZ(QZ, aZ), ZZ.lines = pZ + ZZ.scanlineBlockSize > ZZ.height ? ZZ.height - pZ : ZZ.scanlineBlockSize;
        const yZ = ZZ.size < ZZ.lines * ZZ.bytesPerLine && ZZ.uncompress ? ZZ.uncompress(ZZ) : Zf(ZZ);
        aZ.value += ZZ.size;
        for (let QZ = 0; QZ < ZZ.scanlineBlockSize; QZ++) {
          const aZ = GZ * ZZ.scanlineBlockSize,
            pZ = QZ + ZZ.scanOrder(aZ);
          if (pZ >= ZZ.height) continue;
          const rZ = QZ * ZZ.bytesPerLine,
            NZ = (ZZ.height - 1 - pZ) * ZZ.outLineWidth;
          for (let QZ = 0; QZ < ZZ.channels; QZ++) {
            const aZ = fZ.channels[QZ].name,
              GZ = ZZ.channelLineOffsets[aZ],
              pZ = ZZ.decodeChannels[aZ];
            if (void 0 !== pZ) {
              sZ.value = rZ + GZ;
              for (let fZ = 0; fZ < ZZ.width; fZ++) {
                const QZ = NZ + fZ * ZZ.outputChannels + pZ;
                ZZ.byteArray && (ZZ.byteArray[QZ] = ZZ.getter(yZ, sZ))
              }
            }
          }
        }
      }
    }
    yf.DefaultOutputType = Gf.HalfFloat, yf.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class gf {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ZZ, fZ, QZ, aZ, sZ) {
        throw ".exr not supported in Cube."
      }
      loadData(ZZ, fZ, QZ) {
        const sZ = new DataView(ZZ.buffer),
          GZ = {
            value: 0
          },
          pZ = PZ(sZ, GZ);
        rf(pZ, sZ, GZ, yf.DefaultOutputType).then((ZZ => {
          Nf(ZZ, pZ, sZ, GZ);
          const aZ = pZ.dataWindow.xMax - pZ.dataWindow.xMin + 1,
            yZ = pZ.dataWindow.yMax - pZ.dataWindow.yMin + 1;
          QZ(aZ, yZ, fZ.generateMipMaps, !1, (() => {
            const QZ = fZ.qJ();
            fZ.format = pZ.format, fZ.type = ZZ.textureType, fZ.invertY = !1, fZ._gammaSpace = !pZ.linearSpace, ZZ.byteArray && QZ._uploadDataToTextureDirectly(fZ, ZZ.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((ZZ => {
          aZ.b.Error("Failed to load EXR texture: ", ZZ)
        }))
      }
    }
    async function If(ZZ) {
      const fZ = new DataView(ZZ),
        QZ = {
          value: 0
        },
        sZ = PZ(fZ, QZ);
      try {
        const ZZ = await rf(sZ, fZ, QZ, Gf.Float);
        return Nf(ZZ, sZ, fZ, QZ), ZZ.byteArray ? {
          width: sZ.dataWindow.xMax - sZ.dataWindow.xMin + 1,
          height: sZ.dataWindow.yMax - sZ.dataWindow.yMin + 1,
          data: new Float32Array(ZZ.byteArray)
        } : (aZ.b.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (GZ) {
        aZ.b.Error("Failed to load EXR data: ", GZ)
      }
      return {
        width: 0,
        height: 0,
        data: null
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);