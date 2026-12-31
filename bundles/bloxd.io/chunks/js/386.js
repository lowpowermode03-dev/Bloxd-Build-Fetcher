export const id = 386;
export const ids = [386];
export const modules = {
  56255: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      ReadExrDataAsync: () => Ip,
      _ExrTextureLoader: () => Pp
    });
    var EU = aU(44317),
      cU = aU(44477),
      XU = aU(44557);
    const dU = 4,
      HU = 4,
      sU = 1,
      hU = 2,
      DU = 8,
      vU = 65536,
      AU = vU >> 3,
      nU = 14,
      MU = 65537,
      KU = 1 << nU,
      VU = KU - 1,
      bU = 59,
      CU = 63,
      rU = 2 + CU - bU;
    var TU, fU;

    function WU(UU, pU) {
      const aU = new Uint8Array(UU);
      let EU = 0;
      for (; 0 != aU[pU.value + EU];) EU += 1;
      const cU = (new TextDecoder).decode(aU.slice(pU.value, pU.value + EU));
      return pU.value = pU.value + EU + 1, cU
    }

    function qU(UU, pU) {
      const aU = UU.getInt32(pU.value, !0);
      return pU.value += dU, aU
    }

    function lU(UU, pU) {
      const aU = UU.getUint32(pU.value, !0);
      return pU.value += dU, aU
    }

    function RU(UU, pU) {
      const aU = UU.getUint8(pU.value);
      return pU.value += sU, aU
    }

    function FU(UU, pU) {
      const aU = UU.getUint16(pU.value, !0);
      return pU.value += hU, aU
    }

    function PU(UU, pU) {
      const aU = UU[pU.value];
      return pU.value += sU, aU
    }

    function IU(UU, pU) {
      let aU;
      return aU = "getBigInt64" in DataView.prototype ? Number(UU.getBigInt64(pU.value, !0)) : UU.getUint32(pU.value + 4, !0) + Number(UU.getUint32(pU.value, !0) << 32), pU.value += DU, aU
    }

    function ZU(UU, pU) {
      const aU = UU.getFloat32(pU.value, !0);
      return pU.value += HU, aU
    }

    function xU(UU, pU) {
      return (0, XU.c)(FU(UU, pU))
    }

    function zU(UU, pU) {
      return (0, XU.f)((0, cU.d)(ZU(UU, pU), -XU.d, XU.d))
    }

    function BU(UU, pU, aU) {
      const EU = (new TextDecoder).decode(new Uint8Array(UU).slice(pU.value, pU.value + aU));
      return pU.value = pU.value + aU, EU
    }

    function uU(UU, pU) {
      return [qU(UU, pU), lU(UU, pU)]
    }

    function YU(UU, pU) {
      return [lU(UU, pU), lU(UU, pU)]
    }

    function NU(UU, pU) {
      return [ZU(UU, pU), ZU(UU, pU)]
    }

    function LU(UU, pU) {
      return [ZU(UU, pU), ZU(UU, pU), ZU(UU, pU)]
    }

    function GU(UU, pU, aU) {
      const EU = pU.value,
        cU = [];
      for (; pU.value < EU + aU - 1;) {
        const aU = WU(UU.buffer, pU),
          EU = qU(UU, pU),
          XU = RU(UU, pU);
        pU.value += 3;
        const dU = qU(UU, pU),
          HU = qU(UU, pU);
        cU.push({
          name: aU,
          pixelType: EU,
          pLinear: XU,
          xSampling: dU,
          ySampling: HU
        })
      }
      return pU.value += 1, cU
    }

    function SU(UU, pU) {
      return {
        redX: ZU(UU, pU),
        redY: ZU(UU, pU),
        greenX: ZU(UU, pU),
        greenY: ZU(UU, pU),
        blueX: ZU(UU, pU),
        blueY: ZU(UU, pU),
        whiteX: ZU(UU, pU),
        whiteY: ZU(UU, pU)
      }
    }

    function iU(UU, pU) {
      return RU(UU, pU)
    }

    function jU(UU, pU) {
      return {
        xMin: qU(UU, pU),
        yMin: qU(UU, pU),
        xMax: qU(UU, pU),
        yMax: qU(UU, pU)
      }
    }

    function eU(UU, pU) {
      const aU = RU(UU, pU);
      return fU[aU]
    }

    function QU(UU, pU, aU, EU) {
      switch (aU) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return BU(UU.buffer, pU, EU);
        case "chlist":
          return GU(UU, pU, EU);
        case "chromaticities":
          return SU(UU, pU);
        case "compression":
          return iU(UU, pU);
        case "box2i":
          return jU(UU, pU);
        case "lineOrder":
          return eU(UU, pU);
        case "float":
          return ZU(UU, pU);
        case "v2f":
          return NU(UU, pU);
        case "v3f":
          return LU(UU, pU);
        case "int":
          return qU(UU, pU);
        case "rational":
          return uU(UU, pU);
        case "timecode":
          return YU(UU, pU);
        case "preview":
          return pU.value += EU, "skipped";
        default:
          return void(pU.value += EU)
      }
    }

    function tU(UU) {
      for (let pU = 1; pU < UU.length; pU++) {
        const aU = UU[pU - 1] + UU[pU] - 128;
        UU[pU] = aU
      }
    }

    function JU(UU, pU) {
      let aU = 0,
        EU = Math.floor((UU.length + 1) / 2),
        cU = 0;
      const XU = UU.length - 1;
      for (; !(cU > XU) && (pU[cU++] = UU[aU++], !(cU > XU));) pU[cU++] = UU[EU++]
    }! function(UU) {
      UU[UU.NO_COMPRESSION = 0] = "NO_COMPRESSION", UU[UU.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", UU[UU.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", UU[UU.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", UU[UU.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", UU[UU.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(TU || (TU = {})),
    function(UU) {
      UU[UU.INCREASING_Y = 0] = "INCREASING_Y", UU[UU.DECREASING_Y = 1] = "DECREASING_Y"
    }(fU || (fU = {}));
    const yU = 20000630;

    function kU(UU, pU) {
      if (UU.getUint32(0, !0) != yU) throw new Error("Incorrect OpenEXR format");
      const aU = UU.getUint8(4),
        cU = UU.getUint8(5),
        XU = {
          singleTile: !!(2 & cU),
          longName: !!(4 & cU),
          deepFormat: !!(8 & cU),
          multiPart: !!(16 & cU)
        };
      pU.value = 8;
      const dU = {};
      let HU = !0;
      for (; HU;) {
        const aU = WU(UU.buffer, pU);
        if (aU) {
          const cU = WU(UU.buffer, pU),
            XU = QU(UU, pU, cU, lU(UU, pU));
          void 0 === XU ? EU.b.Warn(`Unknown header attribute type ${cU}'.`) : dU[aU] = XU
        } else HU = !1
      }
      if (0 != (-5 & cU)) throw new Error("Unsupported file format");
      return {
        version: aU,
        spec: XU,
        ...dU
      }
    }
    const oU = 32768,
      gU = 65535;

    function mU(UU, pU) {
      let aU = 0;
      for (let cU = 0; cU < vU; ++cU)(0 == cU || UU[cU >> 3] & 1 << (7 & cU)) && (pU[aU++] = cU);
      const EU = aU - 1;
      for (; aU < vU;) pU[aU++] = 0;
      return EU
    }

    function wU(UU) {
      for (let pU = 0; pU < KU; pU++) UU[pU] = {}, UU[pU].len = 0, UU[pU].lit = 0, UU[pU].p = null
    }

    function OU(UU, pU, aU, EU, cU) {
      for (; aU < UU;) pU = pU << 8 | PU(EU, cU), aU += 8;
      return {
        l: pU >> (aU -= UU) & (1 << UU) - 1,
        c: pU,
        lc: aU
      }
    }

    function Up(UU, pU, aU, EU) {
      return {
        c: UU = UU << 8 | PU(aU, EU),
        lc: pU += 8
      }
    }

    function pp(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
      if (UU == pU) {
        if (EU < 8) {
          const UU = Up(aU, EU, cU, XU);
          aU = UU.c, EU = UU.lc
        }
        let UU = aU >> (EU -= 8);
        if (UU = new Uint8Array([UU])[0], HU.value + UU > sU) return null;
        const pU = dU[HU.value - 1];
        for (; UU-- > 0;) dU[HU.value++] = pU
      } else {
        if (!(HU.value < sU)) return null;
        dU[HU.value++] = UU
      }
      return {
        c: aU,
        lc: EU
      }
    }
    const ap = new Array(59);

    function Ep(UU) {
      for (let aU = 0; aU <= 58; ++aU) ap[aU] = 0;
      for (let aU = 0; aU < MU; ++aU) ap[UU[aU]] += 1;
      let pU = 0;
      for (let aU = 58; aU > 0; --aU) {
        const UU = pU + ap[aU] >> 1;
        ap[aU] = pU, pU = UU
      }
      for (let aU = 0; aU < MU; ++aU) {
        const pU = UU[aU];
        pU > 0 && (UU[aU] = pU | ap[pU]++ << 6)
      }
    }

    function cp(UU, pU, aU, EU, cU, XU) {
      const dU = pU;
      let HU = 0,
        sU = 0;
      for (; EU <= cU; EU++) {
        if (dU.value - pU.value > aU) return;
        let hU = OU(6, HU, sU, UU, dU);
        const DU = hU.l;
        if (HU = hU.c, sU = hU.lc, XU[EU] = DU, DU == CU) {
          if (dU.value - pU.value > aU) throw new Error("Error in HufUnpackEncTable");
          hU = OU(8, HU, sU, UU, dU);
          let DU = hU.l + rU;
          if (HU = hU.c, sU = hU.lc, EU + DU > cU + 1) throw new Error("Error in HufUnpackEncTable");
          for (; DU--;) XU[EU++] = 0;
          EU--
        } else if (DU >= bU) {
          let UU = DU - bU + 2;
          if (EU + UU > cU + 1) throw new Error("Error in HufUnpackEncTable");
          for (; UU--;) XU[EU++] = 0;
          EU--
        }
      }
      Ep(XU)
    }

    function Xp(UU) {
      return 63 & UU
    }

    function dp(UU) {
      return UU >> 6
    }

    function Hp(UU, pU, aU, EU) {
      for (; pU <= aU; pU++) {
        const aU = dp(UU[pU]),
          cU = Xp(UU[pU]);
        if (aU >> cU) throw new Error("Invalid table entry");
        if (cU > nU) {
          const UU = EU[aU >> cU - nU];
          if (UU.len) throw new Error("Invalid table entry");
          if (UU.lit++, UU.p) {
            const pU = UU.p;
            UU.p = new Array(UU.lit);
            for (let aU = 0; aU < UU.lit - 1; ++aU) UU.p[aU] = pU[aU]
          } else UU.p = new Array(1);
          UU.p[UU.lit - 1] = pU
        } else if (cU) {
          let UU = 0;
          for (let XU = 1 << nU - cU; XU > 0; XU--) {
            const XU = EU[(aU << nU - cU) + UU];
            if (XU.len || XU.p) throw new Error("Invalid table entry");
            XU.len = cU, XU.lit = pU, UU++
          }
        }
      }
      return !0
    }

    function sp(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
      let hU = 0,
        DU = 0;
      const vU = dU,
        AU = Math.trunc(EU.value + (cU + 7) / 8);
      for (; EU.value < AU;) {
        let cU = Up(hU, DU, aU, EU);
        for (hU = cU.c, DU = cU.lc; DU >= nU;) {
          const dU = pU[hU >> DU - nU & VU];
          if (dU.len) {
            DU -= dU.len;
            const UU = pp(dU.lit, XU, hU, DU, aU, EU, HU, sU, vU);
            UU && (hU = UU.c, DU = UU.lc)
          } else {
            if (!dU.p) throw new Error("hufDecode issues");
            let pU;
            for (pU = 0; pU < dU.lit; pU++) {
              const nU = Xp(UU[dU.p[pU]]);
              for (; DU < nU && EU.value < AU;) cU = Up(hU, DU, aU, EU), hU = cU.c, DU = cU.lc;
              if (DU >= nU && dp(UU[dU.p[pU]]) == (hU >> DU - nU & (1 << nU) - 1)) {
                DU -= nU;
                const UU = pp(dU.p[pU], XU, hU, DU, aU, EU, HU, sU, vU);
                UU && (hU = UU.c, DU = UU.lc);
                break
              }
            }
            if (pU == dU.lit) throw new Error("HufDecode issues")
          }
        }
      }
      const MU = 8 - cU & 7;
      for (hU >>= MU, DU -= MU; DU > 0;) {
        const UU = pU[hU << nU - DU & VU];
        if (!UU.len) throw new Error("HufDecode issues");
        {
          DU -= UU.len;
          const pU = pp(UU.lit, XU, hU, DU, aU, EU, HU, sU, vU);
          pU && (hU = pU.c, DU = pU.lc)
        }
      }
      return !0
    }

    function hp(UU, pU, aU, EU, cU, XU) {
      const dU = aU.value,
        HU = lU(pU, aU),
        sU = lU(pU, aU);
      aU.value += 4;
      const hU = lU(pU, aU);
      if (aU.value += 4, HU < 0 || HU >= MU || sU < 0 || sU >= MU) throw new Error("Wrong HUF_ENCSIZE");
      const DU = new Array(MU),
        vU = new Array(KU);
      wU(vU);
      if (cp(UU, aU, EU - (aU.value - dU), HU, sU, DU), hU > 8 * (EU - (aU.value - dU))) throw new Error("Wrong hufUncompress");
      Hp(DU, HU, sU, vU), sp(DU, vU, UU, aU, hU, sU, XU, cU, {
        value: 0
      })
    }

    function Dp(UU) {
      return 65535 & UU
    }

    function vp(UU) {
      const pU = Dp(UU);
      return pU > 32767 ? pU - 65536 : pU
    }

    function Ap(UU, pU) {
      const aU = vp(UU),
        EU = vp(pU),
        cU = aU + (1 & EU) + (EU >> 1);
      return {
        a: cU,
        b: cU - EU
      }
    }

    function np(UU, pU) {
      const aU = Dp(UU),
        EU = Dp(pU),
        cU = aU - (EU >> 1) & gU;
      return {
        a: EU + cU - oU & gU,
        b: cU
      }
    }

    function Mp(UU, pU, aU, EU, cU, XU, dU) {
      const HU = dU < 16384,
        sU = aU > cU ? cU : aU;
      let hU, DU, vU = 1;
      for (; vU <= sU;) vU <<= 1;
      for (vU >>= 1, hU = vU, vU >>= 1; vU >= 1;) {
        DU = 0;
        const dU = DU + XU * (cU - hU),
          sU = XU * vU,
          AU = XU * hU,
          nU = EU * vU,
          MU = EU * hU;
        let KU, VU, bU, CU;
        for (; DU <= dU; DU += AU) {
          let cU = DU;
          const XU = DU + EU * (aU - hU);
          for (; cU <= XU; cU += MU) {
            const aU = cU + nU,
              EU = cU + sU,
              XU = EU + nU;
            if (HU) {
              let dU = Ap(UU[cU + pU], UU[EU + pU]);
              KU = dU.a, bU = dU.b, dU = Ap(UU[aU + pU], UU[XU + pU]), VU = dU.a, CU = dU.b, dU = Ap(KU, VU), UU[cU + pU] = dU.a, UU[aU + pU] = dU.b, dU = Ap(bU, CU), UU[EU + pU] = dU.a, UU[XU + pU] = dU.b
            } else {
              let dU = np(UU[cU + pU], UU[EU + pU]);
              KU = dU.a, bU = dU.b, dU = np(UU[aU + pU], UU[XU + pU]), VU = dU.a, CU = dU.b, dU = np(KU, VU), UU[cU + pU] = dU.a, UU[aU + pU] = dU.b, dU = np(bU, CU), UU[EU + pU] = dU.a, UU[XU + pU] = dU.b
            }
          }
          if (aU & vU) {
            const aU = cU + sU;
            let EU;
            EU = HU ? Ap(UU[cU + pU], UU[aU + pU]) : np(UU[cU + pU], UU[aU + pU]), KU = EU.a, UU[aU + pU] = EU.b, UU[cU + pU] = KU
          }
        }
        if (cU & vU) {
          let cU = DU;
          const XU = DU + EU * (aU - hU);
          for (; cU <= XU; cU += MU) {
            const aU = cU + nU;
            let EU;
            EU = HU ? Ap(UU[cU + pU], UU[aU + pU]) : np(UU[cU + pU], UU[aU + pU]), KU = EU.a, UU[aU + pU] = EU.b, UU[cU + pU] = KU
          }
        }
        hU = vU, vU >>= 1
      }
      return DU
    }

    function Kp(UU, pU, aU) {
      for (let EU = 0; EU < aU; ++EU) pU[EU] = UU[pU[EU]]
    }

    function Vp(UU) {
      let pU = UU.byteLength;
      const aU = [];
      let EU = 0;
      const cU = new DataView(UU);
      for (; pU > 0;) {
        const UU = cU.getInt8(EU++);
        if (UU < 0) {
          const XU = -UU;
          pU -= XU + 1;
          for (let UU = 0; UU < XU; UU++) aU.push(cU.getUint8(EU++))
        } else {
          const XU = UU;
          pU -= 2;
          const dU = cU.getUint8(EU++);
          for (let UU = 0; UU < XU + 1; UU++) aU.push(dU)
        }
      }
      return aU
    }

    function bp(UU) {
      return new DataView(UU.array.buffer, UU.offset.value, UU.size)
    }

    function Cp(UU) {
      const pU = UU.viewer.buffer.slice(UU.offset.value, UU.offset.value + UU.size),
        aU = new Uint8Array(Vp(pU)),
        EU = new Uint8Array(aU.length);
      return tU(aU), JU(aU, EU), new DataView(EU.buffer)
    }

    function rp(UU) {
      const pU = UU.array.slice(UU.offset.value, UU.offset.value + UU.size),
        aU = fflate.unzlibSync(pU),
        EU = new Uint8Array(aU.length);
      return tU(aU), JU(aU, EU), new DataView(EU.buffer)
    }

    function Tp(UU) {
      const pU = UU.array.slice(UU.offset.value, UU.offset.value + UU.size),
        aU = fflate.unzlibSync(pU),
        EU = UU.lines * UU.channels * UU.width,
        cU = 1 == UU.type ? new Uint16Array(EU) : new Uint32Array(EU);
      let XU = 0,
        dU = 0;
      const HU = new Array(4);
      for (let sU = 0; sU < UU.lines; sU++)
        for (let pU = 0; pU < UU.channels; pU++) {
          let pU = 0;
          switch (UU.type) {
            case 1:
              HU[0] = XU, HU[1] = HU[0] + UU.width, XU = HU[1] + UU.width;
              for (let EU = 0; EU < UU.width; ++EU) {
                pU += aU[HU[0]++] << 8 | aU[HU[1]++], cU[dU] = pU, dU++
              }
              break;
            case 2:
              HU[0] = XU, HU[1] = HU[0] + UU.width, HU[2] = HU[1] + UU.width, XU = HU[2] + UU.width;
              for (let EU = 0; EU < UU.width; ++EU) {
                pU += aU[HU[0]++] << 24 | aU[HU[1]++] << 16 | aU[HU[2]++] << 8, cU[dU] = pU, dU++
              }
          }
        }
      return new DataView(cU.buffer)
    }

    function fp(UU) {
      const pU = UU.viewer,
        aU = {
          value: UU.offset.value
        },
        EU = new Uint16Array(UU.width * UU.scanlineBlockSize * (UU.channels * UU.type)),
        cU = new Uint8Array(AU);
      let XU = 0;
      const dU = new Array(UU.channels);
      for (let hU = 0; hU < UU.channels; hU++) dU[hU] = {}, dU[hU].start = XU, dU[hU].end = dU[hU].start, dU[hU].nx = UU.width, dU[hU].ny = UU.lines, dU[hU].size = UU.type, XU += dU[hU].nx * dU[hU].ny * dU[hU].size;
      const HU = FU(pU, aU),
        sU = FU(pU, aU);
      if (sU >= AU) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (HU <= sU)
        for (let hU = 0; hU < sU - HU + 1; hU++) cU[hU + HU] = RU(pU, aU);
      const DU = new Uint16Array(vU),
        nU = mU(cU, DU),
        MU = lU(pU, aU);
      hp(UU.array, pU, aU, MU, EU, XU);
      for (let hU = 0; hU < UU.channels; ++hU) {
        const UU = dU[hU];
        for (let pU = 0; pU < dU[hU].size; ++pU) Mp(EU, UU.start + pU, UU.nx, UU.size, UU.ny, UU.nx * UU.size, nU)
      }
      Kp(DU, EU, XU);
      let KU = 0;
      const VU = new Uint8Array(EU.buffer.byteLength);
      for (let vU = 0; vU < UU.lines; vU++)
        for (let pU = 0; pU < UU.channels; pU++) {
          const UU = dU[pU],
            aU = UU.nx * UU.size,
            cU = new Uint8Array(EU.buffer, UU.end * hU, aU * hU);
          VU.set(cU, KU), KU += aU * hU, UU.end += aU
        }
      return new DataView(VU.buffer)
    }
    var Wp, qp = aU(44573);
    ! function(UU) {
      UU[UU.Float = 0] = "Float", UU[UU.HalfFloat = 1] = "HalfFloat"
    }(Wp || (Wp = {}));
    class lp {}
    async function Rp(UU, pU, aU, EU) {
      const cU = {
        size: 0,
        viewer: pU,
        array: new Uint8Array(pU.buffer),
        offset: aU,
        width: UU.dataWindow.xMax - UU.dataWindow.xMin + 1,
        height: UU.dataWindow.yMax - UU.dataWindow.yMin + 1,
        channels: UU.channels.length,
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
      switch (UU.compression) {
        case TU.NO_COMPRESSION:
          cU.lines = 1, cU.uncompress = bp;
          break;
        case TU.RLE_COMPRESSION:
          cU.lines = 1, cU.uncompress = Cp;
          break;
        case TU.ZIPS_COMPRESSION:
          cU.lines = 1, cU.uncompress = rp, await qp.g.LoadScriptAsync(lp.FFLATEUrl);
          break;
        case TU.ZIP_COMPRESSION:
          cU.lines = 16, cU.uncompress = rp, await qp.g.LoadScriptAsync(lp.FFLATEUrl);
          break;
        case TU.PIZ_COMPRESSION:
          cU.lines = 32, cU.uncompress = fp;
          break;
        case TU.PXR24_COMPRESSION:
          cU.lines = 16, cU.uncompress = Tp, await qp.g.LoadScriptAsync(lp.FFLATEUrl);
          break;
        default:
          throw new Error(TU[UU.compression] + " is unsupported")
      }
      cU.scanlineBlockSize = cU.lines;
      const XU = {};
      for (const HU of UU.channels) switch (HU.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          XU[HU.name] = !0, cU.type = HU.pixelType
      }
      let dU = !1;
      if (XU.R && XU.G && XU.B && XU.A) cU.outputChannels = 4, cU.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (XU.R && XU.G && XU.B) dU = !0, cU.outputChannels = 4, cU.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (XU.R && XU.G) cU.outputChannels = 2, cU.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (XU.R) cU.outputChannels = 1, cU.decodeChannels = {
        R: 0
      };
      else {
        if (!XU.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        cU.outputChannels = 1, cU.decodeChannels = {
          Y: 0
        }
      }
      if (1 === cU.type) switch (EU) {
        case Wp.Float:
          cU.getter = xU, cU.inputSize = hU;
          break;
        case Wp.HalfFloat:
          cU.getter = FU, cU.inputSize = hU
      } else {
        if (2 !== cU.type) throw new Error("Unsupported pixelType " + cU.type + " for " + UU.compression);
        switch (EU) {
          case Wp.Float:
            cU.getter = ZU, cU.inputSize = HU;
            break;
          case Wp.HalfFloat:
            cU.getter = zU, cU.inputSize = HU
        }
      }
      cU.blockCount = cU.height / cU.scanlineBlockSize;
      for (let HU = 0; HU < cU.blockCount; HU++) IU(pU, aU);
      const sU = cU.width * cU.height * cU.outputChannels;
      switch (EU) {
        case Wp.Float:
          cU.byteArray = new Float32Array(sU), cU.textureType = 1, dU && cU.byteArray.fill(1, 0, sU);
          break;
        case Wp.HalfFloat:
          cU.byteArray = new Uint16Array(sU), cU.textureType = 2, dU && cU.byteArray.fill(15360, 0, sU);
          break;
        default:
          throw new Error("Unsupported type: " + EU)
      }
      let DU = 0;
      for (const HU of UU.channels) void 0 !== cU.decodeChannels[HU.name] && (cU.channelLineOffsets[HU.name] = DU * cU.width), DU += 2 * HU.pixelType;
      return cU.bytesPerLine = cU.width * DU, cU.outLineWidth = cU.width * cU.outputChannels, "INCREASING_Y" === UU.lineOrder ? cU.scanOrder = UU => UU : cU.scanOrder = UU => cU.height - 1 - UU, 4 == cU.outputChannels ? (cU.format = 5, cU.linearSpace = !0) : (cU.format = 6, cU.linearSpace = !1), cU
    }

    function Fp(UU, pU, aU, EU) {
      const cU = {
        value: 0
      };
      for (let XU = 0; XU < UU.height / UU.scanlineBlockSize; XU++) {
        const dU = qU(aU, EU) - pU.dataWindow.yMin;
        UU.size = lU(aU, EU), UU.lines = dU + UU.scanlineBlockSize > UU.height ? UU.height - dU : UU.scanlineBlockSize;
        const HU = UU.size < UU.lines * UU.bytesPerLine && UU.uncompress ? UU.uncompress(UU) : bp(UU);
        EU.value += UU.size;
        for (let aU = 0; aU < UU.scanlineBlockSize; aU++) {
          const EU = XU * UU.scanlineBlockSize,
            dU = aU + UU.scanOrder(EU);
          if (dU >= UU.height) continue;
          const sU = aU * UU.bytesPerLine,
            hU = (UU.height - 1 - dU) * UU.outLineWidth;
          for (let aU = 0; aU < UU.channels; aU++) {
            const EU = pU.channels[aU].name,
              XU = UU.channelLineOffsets[EU],
              dU = UU.decodeChannels[EU];
            if (void 0 !== dU) {
              cU.value = sU + XU;
              for (let pU = 0; pU < UU.width; pU++) {
                const aU = hU + pU * UU.outputChannels + dU;
                UU.byteArray && (UU.byteArray[aU] = UU.getter(HU, cU))
              }
            }
          }
        }
      }
    }
    lp.DefaultOutputType = Wp.HalfFloat, lp.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Pp {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(UU, pU, aU, EU, cU) {
        throw ".exr not supported in Cube."
      }
      loadData(UU, pU, aU) {
        const cU = new DataView(UU.buffer),
          XU = {
            value: 0
          },
          dU = kU(cU, XU);
        Rp(dU, cU, XU, lp.DefaultOutputType).then((UU => {
          Fp(UU, dU, cU, XU);
          const EU = dU.dataWindow.xMax - dU.dataWindow.xMin + 1,
            HU = dU.dataWindow.yMax - dU.dataWindow.yMin + 1;
          aU(EU, HU, pU.generateMipMaps, !1, (() => {
            const aU = pU.KV();
            pU.format = dU.format, pU.type = UU.textureType, pU.invertY = !1, pU._gammaSpace = !dU.linearSpace, UU.byteArray && aU._uploadDataToTextureDirectly(pU, UU.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((UU => {
          EU.b.Error("Failed to load EXR texture: ", UU)
        }))
      }
    }
    async function Ip(UU) {
      const pU = new DataView(UU),
        aU = {
          value: 0
        },
        cU = kU(pU, aU);
      try {
        const UU = await Rp(cU, pU, aU, Wp.Float);
        return Fp(UU, cU, pU, aU), UU.byteArray ? {
          width: cU.dataWindow.xMax - cU.dataWindow.xMin + 1,
          height: cU.dataWindow.yMax - cU.dataWindow.yMin + 1,
          data: new Float32Array(UU.byteArray)
        } : (EU.b.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (XU) {
        EU.b.Error("Failed to load EXR data: ", XU)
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
for (const UU in modules) Object.freeze(modules[UU]);