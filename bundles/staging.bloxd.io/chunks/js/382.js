export const id = 382;
export const ids = [382];
export const modules = {
  55774: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      ReadExrDataAsync: () => Uw,
      _ExrTextureLoader: () => Ww
    });
    var pK = iK(43770),
      aK = iK(43912),
      AK = iK(44002);
    const XK = 4,
      VK = 4,
      rK = 1,
      QK = 2,
      WK = 8,
      UK = 65536,
      vK = UK >> 3,
      sK = 14,
      jK = 65537,
      tK = 1 << sK,
      RK = tK - 1,
      cK = 59,
      PK = 63,
      uK = 2 + PK - cK;
    var YK, qK;

    function gK(KK, wK) {
      const iK = new Uint8Array(KK);
      let pK = 0;
      for (; 0 != iK[wK.value + pK];) pK += 1;
      const aK = (new TextDecoder).decode(iK.slice(wK.value, wK.value + pK));
      return wK.value = wK.value + pK + 1, aK
    }

    function IK(KK, wK) {
      const iK = KK.getInt32(wK.value, !0);
      return wK.value += XK, iK
    }

    function LK(KK, wK) {
      const iK = KK.getUint32(wK.value, !0);
      return wK.value += XK, iK
    }

    function HK(KK, wK) {
      const iK = KK.getUint8(wK.value);
      return wK.value += rK, iK
    }

    function hK(KK, wK) {
      const iK = KK.getUint16(wK.value, !0);
      return wK.value += QK, iK
    }

    function NK(KK, wK) {
      const iK = KK[wK.value];
      return wK.value += rK, iK
    }

    function bK(KK, wK) {
      let iK;
      return iK = "getBigInt64" in DataView.prototype ? Number(KK.getBigInt64(wK.value, !0)) : KK.getUint32(wK.value + 4, !0) + Number(KK.getUint32(wK.value, !0) << 32), wK.value += WK, iK
    }

    function CK(KK, wK) {
      const iK = KK.getFloat32(wK.value, !0);
      return wK.value += VK, iK
    }

    function DK(KK, wK) {
      return (0, AK.c)(hK(KK, wK))
    }

    function JK(KK, wK) {
      return (0, AK.i)((0, aK.c)(CK(KK, wK), -AK.g, AK.g))
    }

    function MK(KK, wK, iK, pK) {
      switch (iK) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(KK, wK, iK) {
            const pK = (new TextDecoder).decode(new Uint8Array(KK).slice(wK.value, wK.value + iK));
            return wK.value = wK.value + iK, pK
          }(KK.buffer, wK, pK);
        case "chlist":
          return function(KK, wK, iK) {
            const pK = wK.value,
              aK = [];
            for (; wK.value < pK + iK - 1;) {
              const iK = gK(KK.buffer, wK),
                pK = IK(KK, wK),
                AK = HK(KK, wK);
              wK.value += 3;
              const XK = IK(KK, wK),
                VK = IK(KK, wK);
              aK.push({
                name: iK,
                pixelType: pK,
                pLinear: AK,
                xSampling: XK,
                ySampling: VK
              })
            }
            return wK.value += 1, aK
          }(KK, wK, pK);
        case "chromaticities":
          return function(KK, wK) {
            return {
              redX: CK(KK, wK),
              redY: CK(KK, wK),
              greenX: CK(KK, wK),
              greenY: CK(KK, wK),
              blueX: CK(KK, wK),
              blueY: CK(KK, wK),
              whiteX: CK(KK, wK),
              whiteY: CK(KK, wK)
            }
          }(KK, wK);
        case "compression":
          return function(KK, wK) {
            return HK(KK, wK)
          }(KK, wK);
        case "box2i":
          return function(KK, wK) {
            return {
              xMin: IK(KK, wK),
              yMin: IK(KK, wK),
              xMax: IK(KK, wK),
              yMax: IK(KK, wK)
            }
          }(KK, wK);
        case "lineOrder":
          return function(KK, wK) {
            const iK = HK(KK, wK);
            return qK[iK]
          }(KK, wK);
        case "float":
          return CK(KK, wK);
        case "v2f":
          return function(KK, wK) {
            return [CK(KK, wK), CK(KK, wK)]
          }(KK, wK);
        case "v3f":
          return function(KK, wK) {
            return [CK(KK, wK), CK(KK, wK), CK(KK, wK)]
          }(KK, wK);
        case "int":
          return IK(KK, wK);
        case "rational":
          return function(KK, wK) {
            return [IK(KK, wK), LK(KK, wK)]
          }(KK, wK);
        case "timecode":
          return function(KK, wK) {
            return [LK(KK, wK), LK(KK, wK)]
          }(KK, wK);
        case "preview":
          return wK.value += pK, "skipped";
        default:
          return void(wK.value += pK)
      }
    }

    function OK(KK) {
      for (let wK = 1; wK < KK.length; wK++) {
        const iK = KK[wK - 1] + KK[wK] - 128;
        KK[wK] = iK
      }
    }

    function dK(KK, wK) {
      let iK = 0,
        pK = Math.floor((KK.length + 1) / 2),
        aK = 0;
      const AK = KK.length - 1;
      for (; !(aK > AK) && (wK[aK++] = KK[iK++], !(aK > AK));) wK[aK++] = KK[pK++]
    }! function(KK) {
      KK[KK.NO_COMPRESSION = 0] = "NO_COMPRESSION", KK[KK.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", KK[KK.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", KK[KK.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", KK[KK.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", KK[KK.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(YK || (YK = {})),
    function(KK) {
      KK[KK.INCREASING_Y = 0] = "INCREASING_Y", KK[KK.DECREASING_Y = 1] = "DECREASING_Y"
    }(qK || (qK = {}));
    const fK = 20000630;

    function eK(KK, wK) {
      if (KK.getUint32(0, !0) != fK) throw new Error("Incorrect OpenEXR format");
      const iK = KK.getUint8(4),
        aK = KK.getUint8(5),
        AK = {
          singleTile: !!(2 & aK),
          longName: !!(4 & aK),
          deepFormat: !!(8 & aK),
          multiPart: !!(16 & aK)
        };
      wK.value = 8;
      const XK = {};
      let VK = !0;
      for (; VK;) {
        const iK = gK(KK.buffer, wK);
        if (iK) {
          const aK = gK(KK.buffer, wK),
            AK = MK(KK, wK, aK, LK(KK, wK));
          void 0 === AK ? pK.d.Warn(`Unknown header attribute type ${aK}'.`) : XK[iK] = AK
        } else VK = !1
      }
      if (0 != (-5 & aK)) throw new Error("Unsupported file format");
      return {
        version: iK,
        spec: AK,
        ...XK
      }
    }
    const oK = 32768,
      FK = 65535;

    function ZK(KK, wK, iK, pK, aK) {
      for (; iK < KK;) wK = wK << 8 | NK(pK, aK), iK += 8;
      return {
        l: wK >> (iK -= KK) & (1 << KK) - 1,
        c: wK,
        lc: iK
      }
    }

    function xK(KK, wK, iK, pK) {
      return {
        c: KK = KK << 8 | NK(iK, pK),
        lc: wK += 8
      }
    }

    function yK(KK, wK, iK, pK, aK, AK, XK, VK, rK) {
      if (KK == wK) {
        if (pK < 8) {
          const KK = xK(iK, pK, aK, AK);
          iK = KK.c, pK = KK.lc
        }
        let KK = iK >> (pK -= 8);
        if (KK = new Uint8Array([KK])[0], VK.value + KK > rK) return null;
        const wK = XK[VK.value - 1];
        for (; KK-- > 0;) XK[VK.value++] = wK
      } else {
        if (!(VK.value < rK)) return null;
        XK[VK.value++] = KK
      }
      return {
        c: iK,
        lc: pK
      }
    }
    const zK = new Array(59);

    function SK(KK, wK, iK, pK, aK, AK) {
      const XK = wK;
      let VK = 0,
        rK = 0;
      for (; pK <= aK; pK++) {
        if (XK.value - wK.value > iK) return;
        let QK = ZK(6, VK, rK, KK, XK);
        const WK = QK.l;
        if (VK = QK.c, rK = QK.lc, AK[pK] = WK, WK == PK) {
          if (XK.value - wK.value > iK) throw new Error("Error in HufUnpackEncTable");
          QK = ZK(8, VK, rK, KK, XK);
          let WK = QK.l + uK;
          if (VK = QK.c, rK = QK.lc, pK + WK > aK + 1) throw new Error("Error in HufUnpackEncTable");
          for (; WK--;) AK[pK++] = 0;
          pK--
        } else if (WK >= cK) {
          let KK = WK - cK + 2;
          if (pK + KK > aK + 1) throw new Error("Error in HufUnpackEncTable");
          for (; KK--;) AK[pK++] = 0;
          pK--
        }
      }! function(KK) {
        for (let iK = 0; iK <= 58; ++iK) zK[iK] = 0;
        for (let iK = 0; iK < jK; ++iK) zK[KK[iK]] += 1;
        let wK = 0;
        for (let iK = 58; iK > 0; --iK) {
          const KK = wK + zK[iK] >> 1;
          zK[iK] = wK, wK = KK
        }
        for (let iK = 0; iK < jK; ++iK) {
          const wK = KK[iK];
          wK > 0 && (KK[iK] = wK | zK[wK]++ << 6)
        }
      }(AK)
    }

    function mK(KK) {
      return 63 & KK
    }

    function TK(KK) {
      return KK >> 6
    }

    function GK(KK, wK, iK, pK, aK, AK) {
      const XK = iK.value,
        VK = LK(wK, iK),
        rK = LK(wK, iK);
      iK.value += 4;
      const QK = LK(wK, iK);
      if (iK.value += 4, VK < 0 || VK >= jK || rK < 0 || rK >= jK) throw new Error("Wrong HUF_ENCSIZE");
      const WK = new Array(jK),
        UK = new Array(tK);
      ! function(KK) {
        for (let wK = 0; wK < tK; wK++) KK[wK] = {}, KK[wK].len = 0, KK[wK].lit = 0, KK[wK].p = null
      }(UK);
      if (SK(KK, iK, pK - (iK.value - XK), VK, rK, WK), QK > 8 * (pK - (iK.value - XK))) throw new Error("Wrong hufUncompress");
      ! function(KK, wK, iK, pK) {
        for (; wK <= iK; wK++) {
          const iK = TK(KK[wK]),
            aK = mK(KK[wK]);
          if (iK >> aK) throw new Error("Invalid table entry");
          if (aK > sK) {
            const KK = pK[iK >> aK - sK];
            if (KK.len) throw new Error("Invalid table entry");
            if (KK.lit++, KK.p) {
              const wK = KK.p;
              KK.p = new Array(KK.lit);
              for (let iK = 0; iK < KK.lit - 1; ++iK) KK.p[iK] = wK[iK]
            } else KK.p = new Array(1);
            KK.p[KK.lit - 1] = wK
          } else if (aK) {
            let KK = 0;
            for (let AK = 1 << sK - aK; AK > 0; AK--) {
              const AK = pK[(iK << sK - aK) + KK];
              if (AK.len || AK.p) throw new Error("Invalid table entry");
              AK.len = aK, AK.lit = wK, KK++
            }
          }
        }
      }(WK, VK, rK, UK),
      function(KK, wK, iK, pK, aK, AK, XK, VK, rK) {
        let QK = 0,
          WK = 0;
        const UK = XK,
          vK = Math.trunc(pK.value + (aK + 7) / 8);
        for (; pK.value < vK;) {
          let aK = xK(QK, WK, iK, pK);
          for (QK = aK.c, WK = aK.lc; WK >= sK;) {
            const XK = wK[QK >> WK - sK & RK];
            if (XK.len) {
              WK -= XK.len;
              const KK = yK(XK.lit, AK, QK, WK, iK, pK, VK, rK, UK);
              KK && (QK = KK.c, WK = KK.lc)
            } else {
              if (!XK.p) throw new Error("hufDecode issues");
              let wK;
              for (wK = 0; wK < XK.lit; wK++) {
                const sK = mK(KK[XK.p[wK]]);
                for (; WK < sK && pK.value < vK;) aK = xK(QK, WK, iK, pK), QK = aK.c, WK = aK.lc;
                if (WK >= sK && TK(KK[XK.p[wK]]) == (QK >> WK - sK & (1 << sK) - 1)) {
                  WK -= sK;
                  const KK = yK(XK.p[wK], AK, QK, WK, iK, pK, VK, rK, UK);
                  KK && (QK = KK.c, WK = KK.lc);
                  break
                }
              }
              if (wK == XK.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const jK = 8 - aK & 7;
        for (QK >>= jK, WK -= jK; WK > 0;) {
          const KK = wK[QK << sK - WK & RK];
          if (!KK.len) throw new Error("HufDecode issues");
          {
            WK -= KK.len;
            const wK = yK(KK.lit, AK, QK, WK, iK, pK, VK, rK, UK);
            wK && (QK = wK.c, WK = wK.lc)
          }
        }
      }(WK, UK, KK, iK, QK, rK, AK, aK, {
        value: 0
      })
    }

    function EK(KK) {
      return 65535 & KK
    }

    function kK(KK) {
      const wK = EK(KK);
      return wK > 32767 ? wK - 65536 : wK
    }

    function lK(KK, wK) {
      const iK = kK(KK),
        pK = kK(wK),
        aK = iK + (1 & pK) + (pK >> 1);
      return {
        a: aK,
        b: aK - pK
      }
    }

    function nK(KK, wK) {
      const iK = EK(KK),
        pK = EK(wK),
        aK = iK - (pK >> 1) & FK;
      return {
        a: pK + aK - oK & FK,
        b: aK
      }
    }

    function BK(KK, wK, iK, pK, aK, AK, XK) {
      const VK = XK < 16384,
        rK = iK > aK ? aK : iK;
      let QK, WK, UK = 1;
      for (; UK <= rK;) UK <<= 1;
      for (UK >>= 1, QK = UK, UK >>= 1; UK >= 1;) {
        WK = 0;
        const XK = WK + AK * (aK - QK),
          rK = AK * UK,
          vK = AK * QK,
          sK = pK * UK,
          jK = pK * QK;
        let tK, RK, cK, PK;
        for (; WK <= XK; WK += vK) {
          let aK = WK;
          const AK = WK + pK * (iK - QK);
          for (; aK <= AK; aK += jK) {
            const iK = aK + sK,
              pK = aK + rK,
              AK = pK + sK;
            if (VK) {
              let XK = lK(KK[aK + wK], KK[pK + wK]);
              tK = XK.a, cK = XK.b, XK = lK(KK[iK + wK], KK[AK + wK]), RK = XK.a, PK = XK.b, XK = lK(tK, RK), KK[aK + wK] = XK.a, KK[iK + wK] = XK.b, XK = lK(cK, PK), KK[pK + wK] = XK.a, KK[AK + wK] = XK.b
            } else {
              let XK = nK(KK[aK + wK], KK[pK + wK]);
              tK = XK.a, cK = XK.b, XK = nK(KK[iK + wK], KK[AK + wK]), RK = XK.a, PK = XK.b, XK = nK(tK, RK), KK[aK + wK] = XK.a, KK[iK + wK] = XK.b, XK = nK(cK, PK), KK[pK + wK] = XK.a, KK[AK + wK] = XK.b
            }
          }
          if (iK & UK) {
            const iK = aK + rK;
            let pK;
            pK = VK ? lK(KK[aK + wK], KK[iK + wK]) : nK(KK[aK + wK], KK[iK + wK]), tK = pK.a, KK[iK + wK] = pK.b, KK[aK + wK] = tK
          }
        }
        if (aK & UK) {
          let aK = WK;
          const AK = WK + pK * (iK - QK);
          for (; aK <= AK; aK += jK) {
            const iK = aK + sK;
            let pK;
            pK = VK ? lK(KK[aK + wK], KK[iK + wK]) : nK(KK[aK + wK], KK[iK + wK]), tK = pK.a, KK[iK + wK] = pK.b, KK[aK + wK] = tK
          }
        }
        QK = UK, UK >>= 1
      }
      return WK
    }

    function Kw(KK) {
      return new DataView(KK.array.buffer, KK.offset.value, KK.size)
    }

    function ww(KK) {
      const wK = KK.viewer.buffer.slice(KK.offset.value, KK.offset.value + KK.size),
        iK = new Uint8Array(function(KK) {
          let wK = KK.byteLength;
          const iK = [];
          let pK = 0;
          const aK = new DataView(KK);
          for (; wK > 0;) {
            const KK = aK.getInt8(pK++);
            if (KK < 0) {
              const AK = -KK;
              wK -= AK + 1;
              for (let KK = 0; KK < AK; KK++) iK.push(aK.getUint8(pK++))
            } else {
              const AK = KK;
              wK -= 2;
              const XK = aK.getUint8(pK++);
              for (let KK = 0; KK < AK + 1; KK++) iK.push(XK)
            }
          }
          return iK
        }(wK)),
        pK = new Uint8Array(iK.length);
      return OK(iK), dK(iK, pK), new DataView(pK.buffer)
    }

    function iw(KK) {
      const wK = KK.array.slice(KK.offset.value, KK.offset.value + KK.size),
        iK = fflate.unzlibSync(wK),
        pK = new Uint8Array(iK.length);
      return OK(iK), dK(iK, pK), new DataView(pK.buffer)
    }

    function pw(KK) {
      const wK = KK.array.slice(KK.offset.value, KK.offset.value + KK.size),
        iK = fflate.unzlibSync(wK),
        pK = KK.lines * KK.channels * KK.width,
        aK = 1 == KK.type ? new Uint16Array(pK) : new Uint32Array(pK);
      let AK = 0,
        XK = 0;
      const VK = new Array(4);
      for (let rK = 0; rK < KK.lines; rK++)
        for (let wK = 0; wK < KK.channels; wK++) {
          let wK = 0;
          switch (KK.type) {
            case 1:
              VK[0] = AK, VK[1] = VK[0] + KK.width, AK = VK[1] + KK.width;
              for (let pK = 0; pK < KK.width; ++pK) {
                wK += iK[VK[0]++] << 8 | iK[VK[1]++], aK[XK] = wK, XK++
              }
              break;
            case 2:
              VK[0] = AK, VK[1] = VK[0] + KK.width, VK[2] = VK[1] + KK.width, AK = VK[2] + KK.width;
              for (let pK = 0; pK < KK.width; ++pK) {
                wK += iK[VK[0]++] << 24 | iK[VK[1]++] << 16 | iK[VK[2]++] << 8, aK[XK] = wK, XK++
              }
          }
        }
      return new DataView(aK.buffer)
    }

    function aw(KK) {
      const wK = KK.viewer,
        iK = {
          value: KK.offset.value
        },
        pK = new Uint16Array(KK.width * KK.scanlineBlockSize * (KK.channels * KK.type)),
        aK = new Uint8Array(vK);
      let AK = 0;
      const XK = new Array(KK.channels);
      for (let QK = 0; QK < KK.channels; QK++) XK[QK] = {}, XK[QK].start = AK, XK[QK].end = XK[QK].start, XK[QK].nx = KK.width, XK[QK].ny = KK.lines, XK[QK].size = KK.type, AK += XK[QK].nx * XK[QK].ny * XK[QK].size;
      const VK = hK(wK, iK),
        rK = hK(wK, iK);
      if (rK >= vK) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (VK <= rK)
        for (let QK = 0; QK < rK - VK + 1; QK++) aK[QK + VK] = HK(wK, iK);
      const WK = new Uint16Array(UK),
        sK = function(KK, wK) {
          let iK = 0;
          for (let aK = 0; aK < UK; ++aK)(0 == aK || KK[aK >> 3] & 1 << (7 & aK)) && (wK[iK++] = aK);
          const pK = iK - 1;
          for (; iK < UK;) wK[iK++] = 0;
          return pK
        }(aK, WK),
        jK = LK(wK, iK);
      GK(KK.array, wK, iK, jK, pK, AK);
      for (let QK = 0; QK < KK.channels; ++QK) {
        const KK = XK[QK];
        for (let wK = 0; wK < XK[QK].size; ++wK) BK(pK, KK.start + wK, KK.nx, KK.size, KK.ny, KK.nx * KK.size, sK)
      }! function(KK, wK, iK) {
        for (let pK = 0; pK < iK; ++pK) wK[pK] = KK[wK[pK]]
      }(WK, pK, AK);
      let tK = 0;
      const RK = new Uint8Array(pK.buffer.byteLength);
      for (let UK = 0; UK < KK.lines; UK++)
        for (let wK = 0; wK < KK.channels; wK++) {
          const KK = XK[wK],
            iK = KK.nx * KK.size,
            aK = new Uint8Array(pK.buffer, KK.end * QK, iK * QK);
          RK.set(aK, tK), tK += iK * QK, KK.end += iK
        }
      return new DataView(RK.buffer)
    }
    var Aw, Xw = iK(44026);
    ! function(KK) {
      KK[KK.Float = 0] = "Float", KK[KK.HalfFloat = 1] = "HalfFloat"
    }(Aw || (Aw = {}));
    class Vw {}
    async function rw(KK, wK, iK, pK) {
      const aK = {
        size: 0,
        viewer: wK,
        array: new Uint8Array(wK.buffer),
        offset: iK,
        width: KK.dataWindow.xMax - KK.dataWindow.xMin + 1,
        height: KK.dataWindow.yMax - KK.dataWindow.yMin + 1,
        channels: KK.channels.length,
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
      switch (KK.compression) {
        case YK.NO_COMPRESSION:
          aK.lines = 1, aK.uncompress = Kw;
          break;
        case YK.RLE_COMPRESSION:
          aK.lines = 1, aK.uncompress = ww;
          break;
        case YK.ZIPS_COMPRESSION:
          aK.lines = 1, aK.uncompress = iw, await Xw.g.LoadScriptAsync(Vw.FFLATEUrl);
          break;
        case YK.ZIP_COMPRESSION:
          aK.lines = 16, aK.uncompress = iw, await Xw.g.LoadScriptAsync(Vw.FFLATEUrl);
          break;
        case YK.PIZ_COMPRESSION:
          aK.lines = 32, aK.uncompress = aw;
          break;
        case YK.PXR24_COMPRESSION:
          aK.lines = 16, aK.uncompress = pw, await Xw.g.LoadScriptAsync(Vw.FFLATEUrl);
          break;
        default:
          throw new Error(YK[KK.compression] + " is unsupported")
      }
      aK.scanlineBlockSize = aK.lines;
      const AK = {};
      for (const VK of KK.channels) switch (VK.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          AK[VK.name] = !0, aK.type = VK.pixelType
      }
      let XK = !1;
      if (AK.R && AK.G && AK.B && AK.A) aK.outputChannels = 4, aK.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (AK.R && AK.G && AK.B) XK = !0, aK.outputChannels = 4, aK.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (AK.R && AK.G) aK.outputChannels = 2, aK.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (AK.R) aK.outputChannels = 1, aK.decodeChannels = {
        R: 0
      };
      else {
        if (!AK.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        aK.outputChannels = 1, aK.decodeChannels = {
          Y: 0
        }
      }
      if (1 === aK.type) switch (pK) {
        case Aw.Float:
          aK.getter = DK, aK.inputSize = QK;
          break;
        case Aw.HalfFloat:
          aK.getter = hK, aK.inputSize = QK
      } else {
        if (2 !== aK.type) throw new Error("Unsupported pixelType " + aK.type + " for " + KK.compression);
        switch (pK) {
          case Aw.Float:
            aK.getter = CK, aK.inputSize = VK;
            break;
          case Aw.HalfFloat:
            aK.getter = JK, aK.inputSize = VK
        }
      }
      aK.blockCount = aK.height / aK.scanlineBlockSize;
      for (let VK = 0; VK < aK.blockCount; VK++) bK(wK, iK);
      const rK = aK.width * aK.height * aK.outputChannels;
      switch (pK) {
        case Aw.Float:
          aK.byteArray = new Float32Array(rK), aK.textureType = 1, XK && aK.byteArray.fill(1, 0, rK);
          break;
        case Aw.HalfFloat:
          aK.byteArray = new Uint16Array(rK), aK.textureType = 2, XK && aK.byteArray.fill(15360, 0, rK);
          break;
        default:
          throw new Error("Unsupported type: " + pK)
      }
      let WK = 0;
      for (const VK of KK.channels) void 0 !== aK.decodeChannels[VK.name] && (aK.channelLineOffsets[VK.name] = WK * aK.width), WK += 2 * VK.pixelType;
      return aK.bytesPerLine = aK.width * WK, aK.outLineWidth = aK.width * aK.outputChannels, "INCREASING_Y" === KK.lineOrder ? aK.scanOrder = KK => KK : aK.scanOrder = KK => aK.height - 1 - KK, 4 == aK.outputChannels ? (aK.format = 5, aK.linearSpace = !0) : (aK.format = 6, aK.linearSpace = !1), aK
    }

    function Qw(KK, wK, iK, pK) {
      const aK = {
        value: 0
      };
      for (let AK = 0; AK < KK.height / KK.scanlineBlockSize; AK++) {
        const XK = IK(iK, pK) - wK.dataWindow.yMin;
        KK.size = LK(iK, pK), KK.lines = XK + KK.scanlineBlockSize > KK.height ? KK.height - XK : KK.scanlineBlockSize;
        const VK = KK.size < KK.lines * KK.bytesPerLine && KK.uncompress ? KK.uncompress(KK) : Kw(KK);
        pK.value += KK.size;
        for (let iK = 0; iK < KK.scanlineBlockSize; iK++) {
          const pK = AK * KK.scanlineBlockSize,
            XK = iK + KK.scanOrder(pK);
          if (XK >= KK.height) continue;
          const rK = iK * KK.bytesPerLine,
            QK = (KK.height - 1 - XK) * KK.outLineWidth;
          for (let iK = 0; iK < KK.channels; iK++) {
            const pK = wK.channels[iK].name,
              AK = KK.channelLineOffsets[pK],
              XK = KK.decodeChannels[pK];
            if (void 0 !== XK) {
              aK.value = rK + AK;
              for (let wK = 0; wK < KK.width; wK++) {
                const iK = QK + wK * KK.outputChannels + XK;
                KK.byteArray && (KK.byteArray[iK] = KK.getter(VK, aK))
              }
            }
          }
        }
      }
    }
    Vw.DefaultOutputType = Aw.HalfFloat, Vw.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Ww {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(KK, wK, iK, pK, aK) {
        throw ".exr not supported in Cube."
      }
      loadData(KK, wK, iK) {
        const aK = new DataView(KK.buffer),
          AK = {
            value: 0
          },
          XK = eK(aK, AK);
        rw(XK, aK, AK, Vw.DefaultOutputType).then((KK => {
          Qw(KK, XK, aK, AK);
          const pK = XK.dataWindow.xMax - XK.dataWindow.xMin + 1,
            VK = XK.dataWindow.yMax - XK.dataWindow.yMin + 1;
          iK(pK, VK, wK.generateMipMaps, !1, (() => {
            const iK = wK.RY();
            wK.format = XK.format, wK.type = KK.textureType, wK.invertY = !1, wK._gammaSpace = !XK.linearSpace, KK.byteArray && iK._uploadDataToTextureDirectly(wK, KK.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((KK => {
          pK.d.Error("Failed to load EXR texture: ", KK)
        }))
      }
    }
    async function Uw(KK) {
      const wK = new DataView(KK),
        iK = {
          value: 0
        },
        aK = eK(wK, iK);
      try {
        const KK = await rw(aK, wK, iK, Aw.Float);
        return Qw(KK, aK, wK, iK), KK.byteArray ? {
          width: aK.dataWindow.xMax - aK.dataWindow.xMin + 1,
          height: aK.dataWindow.yMax - aK.dataWindow.yMin + 1,
          data: new Float32Array(KK.byteArray)
        } : (pK.d.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (AK) {
        pK.d.Error("Failed to load EXR data: ", AK)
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
for (const KK in modules) Object.freeze(modules[KK]);