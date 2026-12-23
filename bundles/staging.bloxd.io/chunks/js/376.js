export const id = 376;
export const ids = [376];
export const modules = {
  54913: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      ReadExrDataAsync: () => XG,
      _ExrTextureLoader: () => dG
    });
    var kV = FV(43335),
      iV = FV(43487),
      lV = FV(43581);
    const fV = 4,
      KV = 4,
      yV = 1,
      IV = 2,
      dV = 8,
      XV = 65536,
      MV = XV >> 3,
      LV = 14,
      jV = 65537,
      RV = 1 << LV,
      eV = RV - 1,
      gV = 59,
      YV = 63,
      wV = 2 + YV - gV;
    var oV, OV;

    function tV(VV, GV) {
      const FV = new Uint8Array(VV);
      let kV = 0;
      for (; 0 != FV[GV.value + kV];) kV += 1;
      const iV = (new TextDecoder).decode(FV.slice(GV.value, GV.value + kV));
      return GV.value = GV.value + kV + 1, iV
    }

    function qV(VV, GV) {
      const FV = VV.getInt32(GV.value, !0);
      return GV.value += fV, FV
    }

    function AV(VV, GV) {
      const FV = VV.getUint32(GV.value, !0);
      return GV.value += fV, FV
    }

    function TV(VV, GV) {
      const FV = VV.getUint8(GV.value);
      return GV.value += yV, FV
    }

    function cV(VV, GV) {
      const FV = VV.getUint16(GV.value, !0);
      return GV.value += IV, FV
    }

    function pV(VV, GV) {
      const FV = VV[GV.value];
      return GV.value += yV, FV
    }

    function aV(VV, GV) {
      let FV;
      return FV = "getBigInt64" in DataView.prototype ? Number(VV.getBigInt64(GV.value, !0)) : VV.getUint32(GV.value + 4, !0) + Number(VV.getUint32(GV.value, !0) << 32), GV.value += dV, FV
    }

    function BV(VV, GV) {
      const FV = VV.getFloat32(GV.value, !0);
      return GV.value += KV, FV
    }

    function mV(VV, GV) {
      return (0, lV.d)(cV(VV, GV))
    }

    function DV(VV, GV) {
      return (0, lV.j)((0, iV.d)(BV(VV, GV), -lV.g, lV.g))
    }

    function CV(VV, GV, FV, kV) {
      switch (FV) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(VV, GV, FV) {
            const kV = (new TextDecoder).decode(new Uint8Array(VV).slice(GV.value, GV.value + FV));
            return GV.value = GV.value + FV, kV
          }(VV.buffer, GV, kV);
        case "chlist":
          return function(VV, GV, FV) {
            const kV = GV.value,
              iV = [];
            for (; GV.value < kV + FV - 1;) {
              const FV = tV(VV.buffer, GV),
                kV = qV(VV, GV),
                lV = TV(VV, GV);
              GV.value += 3;
              const fV = qV(VV, GV),
                KV = qV(VV, GV);
              iV.push({
                name: FV,
                pixelType: kV,
                pLinear: lV,
                xSampling: fV,
                ySampling: KV
              })
            }
            return GV.value += 1, iV
          }(VV, GV, kV);
        case "chromaticities":
          return function(VV, GV) {
            return {
              redX: BV(VV, GV),
              redY: BV(VV, GV),
              greenX: BV(VV, GV),
              greenY: BV(VV, GV),
              blueX: BV(VV, GV),
              blueY: BV(VV, GV),
              whiteX: BV(VV, GV),
              whiteY: BV(VV, GV)
            }
          }(VV, GV);
        case "compression":
          return function(VV, GV) {
            return TV(VV, GV)
          }(VV, GV);
        case "box2i":
          return function(VV, GV) {
            return {
              xMin: qV(VV, GV),
              yMin: qV(VV, GV),
              xMax: qV(VV, GV),
              yMax: qV(VV, GV)
            }
          }(VV, GV);
        case "lineOrder":
          return function(VV, GV) {
            const FV = TV(VV, GV);
            return OV[FV]
          }(VV, GV);
        case "float":
          return BV(VV, GV);
        case "v2f":
          return function(VV, GV) {
            return [BV(VV, GV), BV(VV, GV)]
          }(VV, GV);
        case "v3f":
          return function(VV, GV) {
            return [BV(VV, GV), BV(VV, GV), BV(VV, GV)]
          }(VV, GV);
        case "int":
          return qV(VV, GV);
        case "rational":
          return function(VV, GV) {
            return [qV(VV, GV), AV(VV, GV)]
          }(VV, GV);
        case "timecode":
          return function(VV, GV) {
            return [AV(VV, GV), AV(VV, GV)]
          }(VV, GV);
        case "preview":
          return GV.value += kV, "skipped";
        default:
          return void(GV.value += kV)
      }
    }

    function UV(VV) {
      for (let GV = 1; GV < VV.length; GV++) {
        const FV = VV[GV - 1] + VV[GV] - 128;
        VV[GV] = FV
      }
    }

    function JV(VV, GV) {
      let FV = 0,
        kV = Math.floor((VV.length + 1) / 2),
        iV = 0;
      const lV = VV.length - 1;
      for (; !(iV > lV) && (GV[iV++] = VV[FV++], !(iV > lV));) GV[iV++] = VV[kV++]
    }! function(VV) {
      VV[VV.NO_COMPRESSION = 0] = "NO_COMPRESSION", VV[VV.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", VV[VV.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", VV[VV.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", VV[VV.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", VV[VV.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(oV || (oV = {})),
    function(VV) {
      VV[VV.INCREASING_Y = 0] = "INCREASING_Y", VV[VV.DECREASING_Y = 1] = "DECREASING_Y"
    }(OV || (OV = {}));
    const EV = 20000630;

    function uV(VV, GV) {
      if (VV.getUint32(0, !0) != EV) throw new Error("Incorrect OpenEXR format");
      const FV = VV.getUint8(4),
        iV = VV.getUint8(5),
        lV = {
          singleTile: !!(2 & iV),
          longName: !!(4 & iV),
          deepFormat: !!(8 & iV),
          multiPart: !!(16 & iV)
        };
      GV.value = 8;
      const fV = {};
      let KV = !0;
      for (; KV;) {
        const FV = tV(VV.buffer, GV);
        if (FV) {
          const iV = tV(VV.buffer, GV),
            lV = CV(VV, GV, iV, AV(VV, GV));
          void 0 === lV ? kV.e.Warn(`Unknown header attribute type ${iV}'.`) : fV[FV] = lV
        } else KV = !1
      }
      if (0 != (-5 & iV)) throw new Error("Unsupported file format");
      return {
        version: FV,
        spec: lV,
        ...fV
      }
    }
    const rV = 32768,
      ZV = 65535;

    function WV(VV, GV, FV, kV, iV) {
      for (; FV < VV;) GV = GV << 8 | pV(kV, iV), FV += 8;
      return {
        l: GV >> (FV -= VV) & (1 << VV) - 1,
        c: GV,
        lc: FV
      }
    }

    function vV(VV, GV, FV, kV) {
      return {
        c: VV = VV << 8 | pV(FV, kV),
        lc: GV += 8
      }
    }

    function SV(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
      if (VV == GV) {
        if (kV < 8) {
          const VV = vV(FV, kV, iV, lV);
          FV = VV.c, kV = VV.lc
        }
        let VV = FV >> (kV -= 8);
        if (VV = new Uint8Array([VV])[0], KV.value + VV > yV) return null;
        const GV = fV[KV.value - 1];
        for (; VV-- > 0;) fV[KV.value++] = GV
      } else {
        if (!(KV.value < yV)) return null;
        fV[KV.value++] = VV
      }
      return {
        c: FV,
        lc: kV
      }
    }
    const PV = new Array(59);

    function HV(VV, GV, FV, kV, iV, lV) {
      const fV = GV;
      let KV = 0,
        yV = 0;
      for (; kV <= iV; kV++) {
        if (fV.value - GV.value > FV) return;
        let IV = WV(6, KV, yV, VV, fV);
        const dV = IV.l;
        if (KV = IV.c, yV = IV.lc, lV[kV] = dV, dV == YV) {
          if (fV.value - GV.value > FV) throw new Error("Error in HufUnpackEncTable");
          IV = WV(8, KV, yV, VV, fV);
          let dV = IV.l + wV;
          if (KV = IV.c, yV = IV.lc, kV + dV > iV + 1) throw new Error("Error in HufUnpackEncTable");
          for (; dV--;) lV[kV++] = 0;
          kV--
        } else if (dV >= gV) {
          let VV = dV - gV + 2;
          if (kV + VV > iV + 1) throw new Error("Error in HufUnpackEncTable");
          for (; VV--;) lV[kV++] = 0;
          kV--
        }
      }! function(VV) {
        for (let FV = 0; FV <= 58; ++FV) PV[FV] = 0;
        for (let FV = 0; FV < jV; ++FV) PV[VV[FV]] += 1;
        let GV = 0;
        for (let FV = 58; FV > 0; --FV) {
          const VV = GV + PV[FV] >> 1;
          PV[FV] = GV, GV = VV
        }
        for (let FV = 0; FV < jV; ++FV) {
          const GV = VV[FV];
          GV > 0 && (VV[FV] = GV | PV[GV]++ << 6)
        }
      }(lV)
    }

    function nV(VV) {
      return 63 & VV
    }

    function xV(VV) {
      return VV >> 6
    }

    function sV(VV, GV, FV, kV, iV, lV) {
      const fV = FV.value,
        KV = AV(GV, FV),
        yV = AV(GV, FV);
      FV.value += 4;
      const IV = AV(GV, FV);
      if (FV.value += 4, KV < 0 || KV >= jV || yV < 0 || yV >= jV) throw new Error("Wrong HUF_ENCSIZE");
      const dV = new Array(jV),
        XV = new Array(RV);
      ! function(VV) {
        for (let GV = 0; GV < RV; GV++) VV[GV] = {}, VV[GV].len = 0, VV[GV].lit = 0, VV[GV].p = null
      }(XV);
      if (HV(VV, FV, kV - (FV.value - fV), KV, yV, dV), IV > 8 * (kV - (FV.value - fV))) throw new Error("Wrong hufUncompress");
      ! function(VV, GV, FV, kV) {
        for (; GV <= FV; GV++) {
          const FV = xV(VV[GV]),
            iV = nV(VV[GV]);
          if (FV >> iV) throw new Error("Invalid table entry");
          if (iV > LV) {
            const VV = kV[FV >> iV - LV];
            if (VV.len) throw new Error("Invalid table entry");
            if (VV.lit++, VV.p) {
              const GV = VV.p;
              VV.p = new Array(VV.lit);
              for (let FV = 0; FV < VV.lit - 1; ++FV) VV.p[FV] = GV[FV]
            } else VV.p = new Array(1);
            VV.p[VV.lit - 1] = GV
          } else if (iV) {
            let VV = 0;
            for (let lV = 1 << LV - iV; lV > 0; lV--) {
              const lV = kV[(FV << LV - iV) + VV];
              if (lV.len || lV.p) throw new Error("Invalid table entry");
              lV.len = iV, lV.lit = GV, VV++
            }
          }
        }
      }(dV, KV, yV, XV),
      function(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
        let IV = 0,
          dV = 0;
        const XV = fV,
          MV = Math.trunc(kV.value + (iV + 7) / 8);
        for (; kV.value < MV;) {
          let iV = vV(IV, dV, FV, kV);
          for (IV = iV.c, dV = iV.lc; dV >= LV;) {
            const fV = GV[IV >> dV - LV & eV];
            if (fV.len) {
              dV -= fV.len;
              const VV = SV(fV.lit, lV, IV, dV, FV, kV, KV, yV, XV);
              VV && (IV = VV.c, dV = VV.lc)
            } else {
              if (!fV.p) throw new Error("hufDecode issues");
              let GV;
              for (GV = 0; GV < fV.lit; GV++) {
                const LV = nV(VV[fV.p[GV]]);
                for (; dV < LV && kV.value < MV;) iV = vV(IV, dV, FV, kV), IV = iV.c, dV = iV.lc;
                if (dV >= LV && xV(VV[fV.p[GV]]) == (IV >> dV - LV & (1 << LV) - 1)) {
                  dV -= LV;
                  const VV = SV(fV.p[GV], lV, IV, dV, FV, kV, KV, yV, XV);
                  VV && (IV = VV.c, dV = VV.lc);
                  break
                }
              }
              if (GV == fV.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const jV = 8 - iV & 7;
        for (IV >>= jV, dV -= jV; dV > 0;) {
          const VV = GV[IV << LV - dV & eV];
          if (!VV.len) throw new Error("HufDecode issues");
          {
            dV -= VV.len;
            const GV = SV(VV.lit, lV, IV, dV, FV, kV, KV, yV, XV);
            GV && (IV = GV.c, dV = GV.lc)
          }
        }
      }(dV, XV, VV, FV, IV, yV, lV, iV, {
        value: 0
      })
    }

    function NV(VV) {
      return 65535 & VV
    }

    function zV(VV) {
      const GV = NV(VV);
      return GV > 32767 ? GV - 65536 : GV
    }

    function bV(VV, GV) {
      const FV = zV(VV),
        kV = zV(GV),
        iV = FV + (1 & kV) + (kV >> 1);
      return {
        a: iV,
        b: iV - kV
      }
    }

    function hV(VV, GV) {
      const FV = NV(VV),
        kV = NV(GV),
        iV = FV - (kV >> 1) & ZV;
      return {
        a: kV + iV - rV & ZV,
        b: iV
      }
    }

    function QV(VV, GV, FV, kV, iV, lV, fV) {
      const KV = fV < 16384,
        yV = FV > iV ? iV : FV;
      let IV, dV, XV = 1;
      for (; XV <= yV;) XV <<= 1;
      for (XV >>= 1, IV = XV, XV >>= 1; XV >= 1;) {
        dV = 0;
        const fV = dV + lV * (iV - IV),
          yV = lV * XV,
          MV = lV * IV,
          LV = kV * XV,
          jV = kV * IV;
        let RV, eV, gV, YV;
        for (; dV <= fV; dV += MV) {
          let iV = dV;
          const lV = dV + kV * (FV - IV);
          for (; iV <= lV; iV += jV) {
            const FV = iV + LV,
              kV = iV + yV,
              lV = kV + LV;
            if (KV) {
              let fV = bV(VV[iV + GV], VV[kV + GV]);
              RV = fV.a, gV = fV.b, fV = bV(VV[FV + GV], VV[lV + GV]), eV = fV.a, YV = fV.b, fV = bV(RV, eV), VV[iV + GV] = fV.a, VV[FV + GV] = fV.b, fV = bV(gV, YV), VV[kV + GV] = fV.a, VV[lV + GV] = fV.b
            } else {
              let fV = hV(VV[iV + GV], VV[kV + GV]);
              RV = fV.a, gV = fV.b, fV = hV(VV[FV + GV], VV[lV + GV]), eV = fV.a, YV = fV.b, fV = hV(RV, eV), VV[iV + GV] = fV.a, VV[FV + GV] = fV.b, fV = hV(gV, YV), VV[kV + GV] = fV.a, VV[lV + GV] = fV.b
            }
          }
          if (FV & XV) {
            const FV = iV + yV;
            let kV;
            kV = KV ? bV(VV[iV + GV], VV[FV + GV]) : hV(VV[iV + GV], VV[FV + GV]), RV = kV.a, VV[FV + GV] = kV.b, VV[iV + GV] = RV
          }
        }
        if (iV & XV) {
          let iV = dV;
          const lV = dV + kV * (FV - IV);
          for (; iV <= lV; iV += jV) {
            const FV = iV + LV;
            let kV;
            kV = KV ? bV(VV[iV + GV], VV[FV + GV]) : hV(VV[iV + GV], VV[FV + GV]), RV = kV.a, VV[FV + GV] = kV.b, VV[iV + GV] = RV
          }
        }
        IV = XV, XV >>= 1
      }
      return dV
    }

    function VG(VV) {
      return new DataView(VV.array.buffer, VV.offset.value, VV.size)
    }

    function GG(VV) {
      const GV = VV.viewer.buffer.slice(VV.offset.value, VV.offset.value + VV.size),
        FV = new Uint8Array(function(VV) {
          let GV = VV.byteLength;
          const FV = [];
          let kV = 0;
          const iV = new DataView(VV);
          for (; GV > 0;) {
            const VV = iV.getInt8(kV++);
            if (VV < 0) {
              const lV = -VV;
              GV -= lV + 1;
              for (let VV = 0; VV < lV; VV++) FV.push(iV.getUint8(kV++))
            } else {
              const lV = VV;
              GV -= 2;
              const fV = iV.getUint8(kV++);
              for (let VV = 0; VV < lV + 1; VV++) FV.push(fV)
            }
          }
          return FV
        }(GV)),
        kV = new Uint8Array(FV.length);
      return UV(FV), JV(FV, kV), new DataView(kV.buffer)
    }

    function FG(VV) {
      const GV = VV.array.slice(VV.offset.value, VV.offset.value + VV.size),
        FV = fflate.unzlibSync(GV),
        kV = new Uint8Array(FV.length);
      return UV(FV), JV(FV, kV), new DataView(kV.buffer)
    }

    function kG(VV) {
      const GV = VV.array.slice(VV.offset.value, VV.offset.value + VV.size),
        FV = fflate.unzlibSync(GV),
        kV = VV.lines * VV.channels * VV.width,
        iV = 1 == VV.type ? new Uint16Array(kV) : new Uint32Array(kV);
      let lV = 0,
        fV = 0;
      const KV = new Array(4);
      for (let yV = 0; yV < VV.lines; yV++)
        for (let GV = 0; GV < VV.channels; GV++) {
          let GV = 0;
          switch (VV.type) {
            case 1:
              KV[0] = lV, KV[1] = KV[0] + VV.width, lV = KV[1] + VV.width;
              for (let kV = 0; kV < VV.width; ++kV) {
                GV += FV[KV[0]++] << 8 | FV[KV[1]++], iV[fV] = GV, fV++
              }
              break;
            case 2:
              KV[0] = lV, KV[1] = KV[0] + VV.width, KV[2] = KV[1] + VV.width, lV = KV[2] + VV.width;
              for (let kV = 0; kV < VV.width; ++kV) {
                GV += FV[KV[0]++] << 24 | FV[KV[1]++] << 16 | FV[KV[2]++] << 8, iV[fV] = GV, fV++
              }
          }
        }
      return new DataView(iV.buffer)
    }

    function iG(VV) {
      const GV = VV.viewer,
        FV = {
          value: VV.offset.value
        },
        kV = new Uint16Array(VV.width * VV.scanlineBlockSize * (VV.channels * VV.type)),
        iV = new Uint8Array(MV);
      let lV = 0;
      const fV = new Array(VV.channels);
      for (let IV = 0; IV < VV.channels; IV++) fV[IV] = {}, fV[IV].start = lV, fV[IV].end = fV[IV].start, fV[IV].nx = VV.width, fV[IV].ny = VV.lines, fV[IV].size = VV.type, lV += fV[IV].nx * fV[IV].ny * fV[IV].size;
      const KV = cV(GV, FV),
        yV = cV(GV, FV);
      if (yV >= MV) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (KV <= yV)
        for (let IV = 0; IV < yV - KV + 1; IV++) iV[IV + KV] = TV(GV, FV);
      const dV = new Uint16Array(XV),
        LV = function(VV, GV) {
          let FV = 0;
          for (let iV = 0; iV < XV; ++iV)(0 == iV || VV[iV >> 3] & 1 << (7 & iV)) && (GV[FV++] = iV);
          const kV = FV - 1;
          for (; FV < XV;) GV[FV++] = 0;
          return kV
        }(iV, dV),
        jV = AV(GV, FV);
      sV(VV.array, GV, FV, jV, kV, lV);
      for (let IV = 0; IV < VV.channels; ++IV) {
        const VV = fV[IV];
        for (let GV = 0; GV < fV[IV].size; ++GV) QV(kV, VV.start + GV, VV.nx, VV.size, VV.ny, VV.nx * VV.size, LV)
      }! function(VV, GV, FV) {
        for (let kV = 0; kV < FV; ++kV) GV[kV] = VV[GV[kV]]
      }(dV, kV, lV);
      let RV = 0;
      const eV = new Uint8Array(kV.buffer.byteLength);
      for (let XV = 0; XV < VV.lines; XV++)
        for (let GV = 0; GV < VV.channels; GV++) {
          const VV = fV[GV],
            FV = VV.nx * VV.size,
            iV = new Uint8Array(kV.buffer, VV.end * IV, FV * IV);
          eV.set(iV, RV), RV += FV * IV, VV.end += FV
        }
      return new DataView(eV.buffer)
    }
    var lG, fG = FV(43599);
    ! function(VV) {
      VV[VV.Float = 0] = "Float", VV[VV.HalfFloat = 1] = "HalfFloat"
    }(lG || (lG = {}));
    class KG {}
    async function yG(VV, GV, FV, kV) {
      const iV = {
        size: 0,
        viewer: GV,
        array: new Uint8Array(GV.buffer),
        offset: FV,
        width: VV.dataWindow.xMax - VV.dataWindow.xMin + 1,
        height: VV.dataWindow.yMax - VV.dataWindow.yMin + 1,
        channels: VV.channels.length,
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
      switch (VV.compression) {
        case oV.NO_COMPRESSION:
          iV.lines = 1, iV.uncompress = VG;
          break;
        case oV.RLE_COMPRESSION:
          iV.lines = 1, iV.uncompress = GG;
          break;
        case oV.ZIPS_COMPRESSION:
          iV.lines = 1, iV.uncompress = FG, await fG.f.LoadScriptAsync(KG.FFLATEUrl);
          break;
        case oV.ZIP_COMPRESSION:
          iV.lines = 16, iV.uncompress = FG, await fG.f.LoadScriptAsync(KG.FFLATEUrl);
          break;
        case oV.PIZ_COMPRESSION:
          iV.lines = 32, iV.uncompress = iG;
          break;
        case oV.PXR24_COMPRESSION:
          iV.lines = 16, iV.uncompress = kG, await fG.f.LoadScriptAsync(KG.FFLATEUrl);
          break;
        default:
          throw new Error(oV[VV.compression] + " is unsupported")
      }
      iV.scanlineBlockSize = iV.lines;
      const lV = {};
      for (const KV of VV.channels) switch (KV.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          lV[KV.name] = !0, iV.type = KV.pixelType
      }
      let fV = !1;
      if (lV.R && lV.G && lV.B && lV.A) iV.outputChannels = 4, iV.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (lV.R && lV.G && lV.B) fV = !0, iV.outputChannels = 4, iV.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (lV.R && lV.G) iV.outputChannels = 2, iV.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (lV.R) iV.outputChannels = 1, iV.decodeChannels = {
        R: 0
      };
      else {
        if (!lV.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        iV.outputChannels = 1, iV.decodeChannels = {
          Y: 0
        }
      }
      if (1 === iV.type) switch (kV) {
        case lG.Float:
          iV.getter = mV, iV.inputSize = IV;
          break;
        case lG.HalfFloat:
          iV.getter = cV, iV.inputSize = IV
      } else {
        if (2 !== iV.type) throw new Error("Unsupported pixelType " + iV.type + " for " + VV.compression);
        switch (kV) {
          case lG.Float:
            iV.getter = BV, iV.inputSize = KV;
            break;
          case lG.HalfFloat:
            iV.getter = DV, iV.inputSize = KV
        }
      }
      iV.blockCount = iV.height / iV.scanlineBlockSize;
      for (let KV = 0; KV < iV.blockCount; KV++) aV(GV, FV);
      const yV = iV.width * iV.height * iV.outputChannels;
      switch (kV) {
        case lG.Float:
          iV.byteArray = new Float32Array(yV), iV.textureType = 1, fV && iV.byteArray.fill(1, 0, yV);
          break;
        case lG.HalfFloat:
          iV.byteArray = new Uint16Array(yV), iV.textureType = 2, fV && iV.byteArray.fill(15360, 0, yV);
          break;
        default:
          throw new Error("Unsupported type: " + kV)
      }
      let dV = 0;
      for (const KV of VV.channels) void 0 !== iV.decodeChannels[KV.name] && (iV.channelLineOffsets[KV.name] = dV * iV.width), dV += 2 * KV.pixelType;
      return iV.bytesPerLine = iV.width * dV, iV.outLineWidth = iV.width * iV.outputChannels, "INCREASING_Y" === VV.lineOrder ? iV.scanOrder = VV => VV : iV.scanOrder = VV => iV.height - 1 - VV, 4 == iV.outputChannels ? (iV.format = 5, iV.linearSpace = !0) : (iV.format = 6, iV.linearSpace = !1), iV
    }

    function IG(VV, GV, FV, kV) {
      const iV = {
        value: 0
      };
      for (let lV = 0; lV < VV.height / VV.scanlineBlockSize; lV++) {
        const fV = qV(FV, kV) - GV.dataWindow.yMin;
        VV.size = AV(FV, kV), VV.lines = fV + VV.scanlineBlockSize > VV.height ? VV.height - fV : VV.scanlineBlockSize;
        const KV = VV.size < VV.lines * VV.bytesPerLine && VV.uncompress ? VV.uncompress(VV) : VG(VV);
        kV.value += VV.size;
        for (let FV = 0; FV < VV.scanlineBlockSize; FV++) {
          const kV = lV * VV.scanlineBlockSize,
            fV = FV + VV.scanOrder(kV);
          if (fV >= VV.height) continue;
          const yV = FV * VV.bytesPerLine,
            IV = (VV.height - 1 - fV) * VV.outLineWidth;
          for (let FV = 0; FV < VV.channels; FV++) {
            const kV = GV.channels[FV].name,
              lV = VV.channelLineOffsets[kV],
              fV = VV.decodeChannels[kV];
            if (void 0 !== fV) {
              iV.value = yV + lV;
              for (let GV = 0; GV < VV.width; GV++) {
                const FV = IV + GV * VV.outputChannels + fV;
                VV.byteArray && (VV.byteArray[FV] = VV.getter(KV, iV))
              }
            }
          }
        }
      }
    }
    KG.DefaultOutputType = lG.HalfFloat, KG.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class dG {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(VV, GV, FV, kV, iV) {
        throw ".exr not supported in Cube."
      }
      loadData(VV, GV, FV) {
        const iV = new DataView(VV.buffer),
          lV = {
            value: 0
          },
          fV = uV(iV, lV);
        yG(fV, iV, lV, KG.DefaultOutputType).then((VV => {
          IG(VV, fV, iV, lV);
          const kV = fV.dataWindow.xMax - fV.dataWindow.xMin + 1,
            KV = fV.dataWindow.yMax - fV.dataWindow.yMin + 1;
          FV(kV, KV, GV.generateMipMaps, !1, (() => {
            const FV = GV.JR();
            GV.format = fV.format, GV.type = VV.textureType, GV.invertY = !1, GV._gammaSpace = !fV.linearSpace, VV.byteArray && FV._uploadDataToTextureDirectly(GV, VV.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((VV => {
          kV.e.Error("Failed to load EXR texture: ", VV)
        }))
      }
    }
    async function XG(VV) {
      const GV = new DataView(VV),
        FV = {
          value: 0
        },
        iV = uV(GV, FV);
      try {
        const VV = await yG(iV, GV, FV, lG.Float);
        return IG(VV, iV, GV, FV), VV.byteArray ? {
          width: iV.dataWindow.xMax - iV.dataWindow.xMin + 1,
          height: iV.dataWindow.yMax - iV.dataWindow.yMin + 1,
          data: new Float32Array(VV.byteArray)
        } : (kV.e.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (lV) {
        kV.e.Error("Failed to load EXR data: ", lV)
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
for (const VV in modules) Object.freeze(modules[VV]);