export const id = 370;
export const ids = [370];
export const modules = {
  54479: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      ReadExrDataAsync: () => Im,
      _ExrTextureLoader: () => Cm
    });
    var uE = XE(42898),
      OE = XE(43048),
      pE = XE(43145);
    const lE = 4,
      UE = 4,
      DE = 1,
      qE = 2,
      CE = 8,
      IE = 65536,
      cE = IE >> 3,
      LE = 14,
      ME = 65537,
      eE = 1 << LE,
      AE = eE - 1,
      PE = 59,
      oE = 63,
      JE = 2 + oE - PE;
    var TE, yE;

    function bE(EE, mE) {
      const XE = new Uint8Array(EE);
      let uE = 0;
      for (; 0 != XE[mE.value + uE];) uE += 1;
      const OE = (new TextDecoder).decode(XE.slice(mE.value, mE.value + uE));
      return mE.value = mE.value + uE + 1, OE
    }

    function HE(EE, mE) {
      const XE = EE.getInt32(mE.value, !0);
      return mE.value += lE, XE
    }

    function hE(EE, mE) {
      const XE = EE.getUint32(mE.value, !0);
      return mE.value += lE, XE
    }

    function jE(EE, mE) {
      const XE = EE.getUint8(mE.value);
      return mE.value += DE, XE
    }

    function zE(EE, mE) {
      const XE = EE.getUint16(mE.value, !0);
      return mE.value += qE, XE
    }

    function QE(EE, mE) {
      const XE = EE[mE.value];
      return mE.value += DE, XE
    }

    function SE(EE, mE) {
      let XE;
      return XE = "getBigInt64" in DataView.prototype ? Number(EE.getBigInt64(mE.value, !0)) : EE.getUint32(mE.value + 4, !0) + Number(EE.getUint32(mE.value, !0) << 32), mE.value += CE, XE
    }

    function iE(EE, mE) {
      const XE = EE.getFloat32(mE.value, !0);
      return mE.value += UE, XE
    }

    function sE(EE, mE) {
      return (0, pE.b)(zE(EE, mE))
    }

    function RE(EE, mE) {
      return (0, pE.f)((0, OE.c)(iE(EE, mE), -pE.d, pE.d))
    }

    function BE(EE, mE, XE, uE) {
      switch (XE) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(EE, mE, XE) {
            const uE = (new TextDecoder).decode(new Uint8Array(EE).slice(mE.value, mE.value + XE));
            return mE.value = mE.value + XE, uE
          }(EE.buffer, mE, uE);
        case "chlist":
          return function(EE, mE, XE) {
            const uE = mE.value,
              OE = [];
            for (; mE.value < uE + XE - 1;) {
              const XE = bE(EE.buffer, mE),
                uE = HE(EE, mE),
                pE = jE(EE, mE);
              mE.value += 3;
              const lE = HE(EE, mE),
                UE = HE(EE, mE);
              OE.push({
                name: XE,
                pixelType: uE,
                pLinear: pE,
                xSampling: lE,
                ySampling: UE
              })
            }
            return mE.value += 1, OE
          }(EE, mE, uE);
        case "chromaticities":
          return function(EE, mE) {
            return {
              redX: iE(EE, mE),
              redY: iE(EE, mE),
              greenX: iE(EE, mE),
              greenY: iE(EE, mE),
              blueX: iE(EE, mE),
              blueY: iE(EE, mE),
              whiteX: iE(EE, mE),
              whiteY: iE(EE, mE)
            }
          }(EE, mE);
        case "compression":
          return function(EE, mE) {
            return jE(EE, mE)
          }(EE, mE);
        case "box2i":
          return function(EE, mE) {
            return {
              xMin: HE(EE, mE),
              yMin: HE(EE, mE),
              xMax: HE(EE, mE),
              yMax: HE(EE, mE)
            }
          }(EE, mE);
        case "lineOrder":
          return function(EE, mE) {
            const XE = jE(EE, mE);
            return yE[XE]
          }(EE, mE);
        case "float":
          return iE(EE, mE);
        case "v2f":
          return function(EE, mE) {
            return [iE(EE, mE), iE(EE, mE)]
          }(EE, mE);
        case "v3f":
          return function(EE, mE) {
            return [iE(EE, mE), iE(EE, mE), iE(EE, mE)]
          }(EE, mE);
        case "int":
          return HE(EE, mE);
        case "rational":
          return function(EE, mE) {
            return [HE(EE, mE), hE(EE, mE)]
          }(EE, mE);
        case "timecode":
          return function(EE, mE) {
            return [hE(EE, mE), hE(EE, mE)]
          }(EE, mE);
        case "preview":
          return mE.value += uE, "skipped";
        default:
          return void(mE.value += uE)
      }
    }

    function fE(EE) {
      for (let mE = 1; mE < EE.length; mE++) {
        const XE = EE[mE - 1] + EE[mE] - 128;
        EE[mE] = XE
      }
    }

    function KE(EE, mE) {
      let XE = 0,
        uE = Math.floor((EE.length + 1) / 2),
        OE = 0;
      const pE = EE.length - 1;
      for (; !(OE > pE) && (mE[OE++] = EE[XE++], !(OE > pE));) mE[OE++] = EE[uE++]
    }! function(EE) {
      EE[EE.NO_COMPRESSION = 0] = "NO_COMPRESSION", EE[EE.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", EE[EE.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", EE[EE.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", EE[EE.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", EE[EE.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(TE || (TE = {})),
    function(EE) {
      EE[EE.INCREASING_Y = 0] = "INCREASING_Y", EE[EE.DECREASING_Y = 1] = "DECREASING_Y"
    }(yE || (yE = {}));
    const gE = 20000630;

    function WE(EE, mE) {
      if (EE.getUint32(0, !0) != gE) throw new Error("Incorrect OpenEXR format");
      const XE = EE.getUint8(4),
        OE = EE.getUint8(5),
        pE = {
          singleTile: !!(2 & OE),
          longName: !!(4 & OE),
          deepFormat: !!(8 & OE),
          multiPart: !!(16 & OE)
        };
      mE.value = 8;
      const lE = {};
      let UE = !0;
      for (; UE;) {
        const XE = bE(EE.buffer, mE);
        if (XE) {
          const OE = bE(EE.buffer, mE),
            pE = BE(EE, mE, OE, hE(EE, mE));
          void 0 === pE ? uE.d.Warn(`Unknown header attribute type ${OE}'.`) : lE[XE] = pE
        } else UE = !1
      }
      if (0 != (-5 & OE)) throw new Error("Unsupported file format");
      return {
        version: XE,
        spec: pE,
        ...lE
      }
    }
    const xE = 32768,
      NE = 65535;

    function FE(EE, mE, XE, uE, OE) {
      for (; XE < EE;) mE = mE << 8 | QE(uE, OE), XE += 8;
      return {
        l: mE >> (XE -= EE) & (1 << EE) - 1,
        c: mE,
        lc: XE
      }
    }

    function wE(EE, mE, XE, uE) {
      return {
        c: EE = EE << 8 | QE(XE, uE),
        lc: mE += 8
      }
    }

    function GE(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
      if (EE == mE) {
        if (uE < 8) {
          const EE = wE(XE, uE, OE, pE);
          XE = EE.c, uE = EE.lc
        }
        let EE = XE >> (uE -= 8);
        if (EE = new Uint8Array([EE])[0], UE.value + EE > DE) return null;
        const mE = lE[UE.value - 1];
        for (; EE-- > 0;) lE[UE.value++] = mE
      } else {
        if (!(UE.value < DE)) return null;
        lE[UE.value++] = EE
      }
      return {
        c: XE,
        lc: uE
      }
    }
    const vE = new Array(59);

    function nE(EE, mE, XE, uE, OE, pE) {
      const lE = mE;
      let UE = 0,
        DE = 0;
      for (; uE <= OE; uE++) {
        if (lE.value - mE.value > XE) return;
        let qE = FE(6, UE, DE, EE, lE);
        const CE = qE.l;
        if (UE = qE.c, DE = qE.lc, pE[uE] = CE, CE == oE) {
          if (lE.value - mE.value > XE) throw new Error("Error in HufUnpackEncTable");
          qE = FE(8, UE, DE, EE, lE);
          let CE = qE.l + JE;
          if (UE = qE.c, DE = qE.lc, uE + CE > OE + 1) throw new Error("Error in HufUnpackEncTable");
          for (; CE--;) pE[uE++] = 0;
          uE--
        } else if (CE >= PE) {
          let EE = CE - PE + 2;
          if (uE + EE > OE + 1) throw new Error("Error in HufUnpackEncTable");
          for (; EE--;) pE[uE++] = 0;
          uE--
        }
      }! function(EE) {
        for (let XE = 0; XE <= 58; ++XE) vE[XE] = 0;
        for (let XE = 0; XE < ME; ++XE) vE[EE[XE]] += 1;
        let mE = 0;
        for (let XE = 58; XE > 0; --XE) {
          const EE = mE + vE[XE] >> 1;
          vE[XE] = mE, mE = EE
        }
        for (let XE = 0; XE < ME; ++XE) {
          const mE = EE[XE];
          mE > 0 && (EE[XE] = mE | vE[mE]++ << 6)
        }
      }(pE)
    }

    function VE(EE) {
      return 63 & EE
    }

    function YE(EE) {
      return EE >> 6
    }

    function kE(EE, mE, XE, uE, OE, pE) {
      const lE = XE.value,
        UE = hE(mE, XE),
        DE = hE(mE, XE);
      XE.value += 4;
      const qE = hE(mE, XE);
      if (XE.value += 4, UE < 0 || UE >= ME || DE < 0 || DE >= ME) throw new Error("Wrong HUF_ENCSIZE");
      const CE = new Array(ME),
        IE = new Array(eE);
      ! function(EE) {
        for (let mE = 0; mE < eE; mE++) EE[mE] = {}, EE[mE].len = 0, EE[mE].lit = 0, EE[mE].p = null
      }(IE);
      if (nE(EE, XE, uE - (XE.value - lE), UE, DE, CE), qE > 8 * (uE - (XE.value - lE))) throw new Error("Wrong hufUncompress");
      ! function(EE, mE, XE, uE) {
        for (; mE <= XE; mE++) {
          const XE = YE(EE[mE]),
            OE = VE(EE[mE]);
          if (XE >> OE) throw new Error("Invalid table entry");
          if (OE > LE) {
            const EE = uE[XE >> OE - LE];
            if (EE.len) throw new Error("Invalid table entry");
            if (EE.lit++, EE.p) {
              const mE = EE.p;
              EE.p = new Array(EE.lit);
              for (let XE = 0; XE < EE.lit - 1; ++XE) EE.p[XE] = mE[XE]
            } else EE.p = new Array(1);
            EE.p[EE.lit - 1] = mE
          } else if (OE) {
            let EE = 0;
            for (let pE = 1 << LE - OE; pE > 0; pE--) {
              const pE = uE[(XE << LE - OE) + EE];
              if (pE.len || pE.p) throw new Error("Invalid table entry");
              pE.len = OE, pE.lit = mE, EE++
            }
          }
        }
      }(CE, UE, DE, IE),
      function(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
        let qE = 0,
          CE = 0;
        const IE = lE,
          cE = Math.trunc(uE.value + (OE + 7) / 8);
        for (; uE.value < cE;) {
          let OE = wE(qE, CE, XE, uE);
          for (qE = OE.c, CE = OE.lc; CE >= LE;) {
            const lE = mE[qE >> CE - LE & AE];
            if (lE.len) {
              CE -= lE.len;
              const EE = GE(lE.lit, pE, qE, CE, XE, uE, UE, DE, IE);
              EE && (qE = EE.c, CE = EE.lc)
            } else {
              if (!lE.p) throw new Error("hufDecode issues");
              let mE;
              for (mE = 0; mE < lE.lit; mE++) {
                const LE = VE(EE[lE.p[mE]]);
                for (; CE < LE && uE.value < cE;) OE = wE(qE, CE, XE, uE), qE = OE.c, CE = OE.lc;
                if (CE >= LE && YE(EE[lE.p[mE]]) == (qE >> CE - LE & (1 << LE) - 1)) {
                  CE -= LE;
                  const EE = GE(lE.p[mE], pE, qE, CE, XE, uE, UE, DE, IE);
                  EE && (qE = EE.c, CE = EE.lc);
                  break
                }
              }
              if (mE == lE.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const ME = 8 - OE & 7;
        for (qE >>= ME, CE -= ME; CE > 0;) {
          const EE = mE[qE << LE - CE & AE];
          if (!EE.len) throw new Error("HufDecode issues");
          {
            CE -= EE.len;
            const mE = GE(EE.lit, pE, qE, CE, XE, uE, UE, DE, IE);
            mE && (qE = mE.c, CE = mE.lc)
          }
        }
      }(CE, IE, EE, XE, qE, DE, pE, OE, {
        value: 0
      })
    }

    function rE(EE) {
      return 65535 & EE
    }

    function ZE(EE) {
      const mE = rE(EE);
      return mE > 32767 ? mE - 65536 : mE
    }

    function dE(EE, mE) {
      const XE = ZE(EE),
        uE = ZE(mE),
        OE = XE + (1 & uE) + (uE >> 1);
      return {
        a: OE,
        b: OE - uE
      }
    }

    function aE(EE, mE) {
      const XE = rE(EE),
        uE = rE(mE),
        OE = XE - (uE >> 1) & NE;
      return {
        a: uE + OE - xE & NE,
        b: OE
      }
    }

    function tE(EE, mE, XE, uE, OE, pE, lE) {
      const UE = lE < 16384,
        DE = XE > OE ? OE : XE;
      let qE, CE, IE = 1;
      for (; IE <= DE;) IE <<= 1;
      for (IE >>= 1, qE = IE, IE >>= 1; IE >= 1;) {
        CE = 0;
        const lE = CE + pE * (OE - qE),
          DE = pE * IE,
          cE = pE * qE,
          LE = uE * IE,
          ME = uE * qE;
        let eE, AE, PE, oE;
        for (; CE <= lE; CE += cE) {
          let OE = CE;
          const pE = CE + uE * (XE - qE);
          for (; OE <= pE; OE += ME) {
            const XE = OE + LE,
              uE = OE + DE,
              pE = uE + LE;
            if (UE) {
              let lE = dE(EE[OE + mE], EE[uE + mE]);
              eE = lE.a, PE = lE.b, lE = dE(EE[XE + mE], EE[pE + mE]), AE = lE.a, oE = lE.b, lE = dE(eE, AE), EE[OE + mE] = lE.a, EE[XE + mE] = lE.b, lE = dE(PE, oE), EE[uE + mE] = lE.a, EE[pE + mE] = lE.b
            } else {
              let lE = aE(EE[OE + mE], EE[uE + mE]);
              eE = lE.a, PE = lE.b, lE = aE(EE[XE + mE], EE[pE + mE]), AE = lE.a, oE = lE.b, lE = aE(eE, AE), EE[OE + mE] = lE.a, EE[XE + mE] = lE.b, lE = aE(PE, oE), EE[uE + mE] = lE.a, EE[pE + mE] = lE.b
            }
          }
          if (XE & IE) {
            const XE = OE + DE;
            let uE;
            uE = UE ? dE(EE[OE + mE], EE[XE + mE]) : aE(EE[OE + mE], EE[XE + mE]), eE = uE.a, EE[XE + mE] = uE.b, EE[OE + mE] = eE
          }
        }
        if (OE & IE) {
          let OE = CE;
          const pE = CE + uE * (XE - qE);
          for (; OE <= pE; OE += ME) {
            const XE = OE + LE;
            let uE;
            uE = UE ? dE(EE[OE + mE], EE[XE + mE]) : aE(EE[OE + mE], EE[XE + mE]), eE = uE.a, EE[XE + mE] = uE.b, EE[OE + mE] = eE
          }
        }
        qE = IE, IE >>= 1
      }
      return CE
    }

    function Em(EE) {
      return new DataView(EE.array.buffer, EE.offset.value, EE.size)
    }

    function mm(EE) {
      const mE = EE.viewer.buffer.slice(EE.offset.value, EE.offset.value + EE.size),
        XE = new Uint8Array(function(EE) {
          let mE = EE.byteLength;
          const XE = [];
          let uE = 0;
          const OE = new DataView(EE);
          for (; mE > 0;) {
            const EE = OE.getInt8(uE++);
            if (EE < 0) {
              const pE = -EE;
              mE -= pE + 1;
              for (let EE = 0; EE < pE; EE++) XE.push(OE.getUint8(uE++))
            } else {
              const pE = EE;
              mE -= 2;
              const lE = OE.getUint8(uE++);
              for (let EE = 0; EE < pE + 1; EE++) XE.push(lE)
            }
          }
          return XE
        }(mE)),
        uE = new Uint8Array(XE.length);
      return fE(XE), KE(XE, uE), new DataView(uE.buffer)
    }

    function Xm(EE) {
      const mE = EE.array.slice(EE.offset.value, EE.offset.value + EE.size),
        XE = fflate.unzlibSync(mE),
        uE = new Uint8Array(XE.length);
      return fE(XE), KE(XE, uE), new DataView(uE.buffer)
    }

    function um(EE) {
      const mE = EE.array.slice(EE.offset.value, EE.offset.value + EE.size),
        XE = fflate.unzlibSync(mE),
        uE = EE.lines * EE.channels * EE.width,
        OE = 1 == EE.type ? new Uint16Array(uE) : new Uint32Array(uE);
      let pE = 0,
        lE = 0;
      const UE = new Array(4);
      for (let DE = 0; DE < EE.lines; DE++)
        for (let mE = 0; mE < EE.channels; mE++) {
          let mE = 0;
          switch (EE.type) {
            case 1:
              UE[0] = pE, UE[1] = UE[0] + EE.width, pE = UE[1] + EE.width;
              for (let uE = 0; uE < EE.width; ++uE) {
                mE += XE[UE[0]++] << 8 | XE[UE[1]++], OE[lE] = mE, lE++
              }
              break;
            case 2:
              UE[0] = pE, UE[1] = UE[0] + EE.width, UE[2] = UE[1] + EE.width, pE = UE[2] + EE.width;
              for (let uE = 0; uE < EE.width; ++uE) {
                mE += XE[UE[0]++] << 24 | XE[UE[1]++] << 16 | XE[UE[2]++] << 8, OE[lE] = mE, lE++
              }
          }
        }
      return new DataView(OE.buffer)
    }

    function Om(EE) {
      const mE = EE.viewer,
        XE = {
          value: EE.offset.value
        },
        uE = new Uint16Array(EE.width * EE.scanlineBlockSize * (EE.channels * EE.type)),
        OE = new Uint8Array(cE);
      let pE = 0;
      const lE = new Array(EE.channels);
      for (let qE = 0; qE < EE.channels; qE++) lE[qE] = {}, lE[qE].start = pE, lE[qE].end = lE[qE].start, lE[qE].nx = EE.width, lE[qE].ny = EE.lines, lE[qE].size = EE.type, pE += lE[qE].nx * lE[qE].ny * lE[qE].size;
      const UE = zE(mE, XE),
        DE = zE(mE, XE);
      if (DE >= cE) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (UE <= DE)
        for (let qE = 0; qE < DE - UE + 1; qE++) OE[qE + UE] = jE(mE, XE);
      const CE = new Uint16Array(IE),
        LE = function(EE, mE) {
          let XE = 0;
          for (let OE = 0; OE < IE; ++OE)(0 == OE || EE[OE >> 3] & 1 << (7 & OE)) && (mE[XE++] = OE);
          const uE = XE - 1;
          for (; XE < IE;) mE[XE++] = 0;
          return uE
        }(OE, CE),
        ME = hE(mE, XE);
      kE(EE.array, mE, XE, ME, uE, pE);
      for (let qE = 0; qE < EE.channels; ++qE) {
        const EE = lE[qE];
        for (let mE = 0; mE < lE[qE].size; ++mE) tE(uE, EE.start + mE, EE.nx, EE.size, EE.ny, EE.nx * EE.size, LE)
      }! function(EE, mE, XE) {
        for (let uE = 0; uE < XE; ++uE) mE[uE] = EE[mE[uE]]
      }(CE, uE, pE);
      let eE = 0;
      const AE = new Uint8Array(uE.buffer.byteLength);
      for (let IE = 0; IE < EE.lines; IE++)
        for (let mE = 0; mE < EE.channels; mE++) {
          const EE = lE[mE],
            XE = EE.nx * EE.size,
            OE = new Uint8Array(uE.buffer, EE.end * qE, XE * qE);
          AE.set(OE, eE), eE += XE * qE, EE.end += XE
        }
      return new DataView(AE.buffer)
    }
    var pm, lm = XE(43166);
    ! function(EE) {
      EE[EE.Float = 0] = "Float", EE[EE.HalfFloat = 1] = "HalfFloat"
    }(pm || (pm = {}));
    class Um {}
    async function Dm(EE, mE, XE, uE) {
      const OE = {
        size: 0,
        viewer: mE,
        array: new Uint8Array(mE.buffer),
        offset: XE,
        width: EE.dataWindow.xMax - EE.dataWindow.xMin + 1,
        height: EE.dataWindow.yMax - EE.dataWindow.yMin + 1,
        channels: EE.channels.length,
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
      switch (EE.compression) {
        case TE.NO_COMPRESSION:
          OE.lines = 1, OE.uncompress = Em;
          break;
        case TE.RLE_COMPRESSION:
          OE.lines = 1, OE.uncompress = mm;
          break;
        case TE.ZIPS_COMPRESSION:
          OE.lines = 1, OE.uncompress = Xm, await lm.g.LoadScriptAsync(Um.FFLATEUrl);
          break;
        case TE.ZIP_COMPRESSION:
          OE.lines = 16, OE.uncompress = Xm, await lm.g.LoadScriptAsync(Um.FFLATEUrl);
          break;
        case TE.PIZ_COMPRESSION:
          OE.lines = 32, OE.uncompress = Om;
          break;
        case TE.PXR24_COMPRESSION:
          OE.lines = 16, OE.uncompress = um, await lm.g.LoadScriptAsync(Um.FFLATEUrl);
          break;
        default:
          throw new Error(TE[EE.compression] + " is unsupported")
      }
      OE.scanlineBlockSize = OE.lines;
      const pE = {};
      for (const UE of EE.channels) switch (UE.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          pE[UE.name] = !0, OE.type = UE.pixelType
      }
      let lE = !1;
      if (pE.R && pE.G && pE.B && pE.A) OE.outputChannels = 4, OE.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (pE.R && pE.G && pE.B) lE = !0, OE.outputChannels = 4, OE.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (pE.R && pE.G) OE.outputChannels = 2, OE.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (pE.R) OE.outputChannels = 1, OE.decodeChannels = {
        R: 0
      };
      else {
        if (!pE.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        OE.outputChannels = 1, OE.decodeChannels = {
          Y: 0
        }
      }
      if (1 === OE.type) switch (uE) {
        case pm.Float:
          OE.getter = sE, OE.inputSize = qE;
          break;
        case pm.HalfFloat:
          OE.getter = zE, OE.inputSize = qE
      } else {
        if (2 !== OE.type) throw new Error("Unsupported pixelType " + OE.type + " for " + EE.compression);
        switch (uE) {
          case pm.Float:
            OE.getter = iE, OE.inputSize = UE;
            break;
          case pm.HalfFloat:
            OE.getter = RE, OE.inputSize = UE
        }
      }
      OE.blockCount = OE.height / OE.scanlineBlockSize;
      for (let UE = 0; UE < OE.blockCount; UE++) SE(mE, XE);
      const DE = OE.width * OE.height * OE.outputChannels;
      switch (uE) {
        case pm.Float:
          OE.byteArray = new Float32Array(DE), OE.textureType = 1, lE && OE.byteArray.fill(1, 0, DE);
          break;
        case pm.HalfFloat:
          OE.byteArray = new Uint16Array(DE), OE.textureType = 2, lE && OE.byteArray.fill(15360, 0, DE);
          break;
        default:
          throw new Error("Unsupported type: " + uE)
      }
      let CE = 0;
      for (const UE of EE.channels) void 0 !== OE.decodeChannels[UE.name] && (OE.channelLineOffsets[UE.name] = CE * OE.width), CE += 2 * UE.pixelType;
      return OE.bytesPerLine = OE.width * CE, OE.outLineWidth = OE.width * OE.outputChannels, "INCREASING_Y" === EE.lineOrder ? OE.scanOrder = EE => EE : OE.scanOrder = EE => OE.height - 1 - EE, 4 == OE.outputChannels ? (OE.format = 5, OE.linearSpace = !0) : (OE.format = 6, OE.linearSpace = !1), OE
    }

    function qm(EE, mE, XE, uE) {
      const OE = {
        value: 0
      };
      for (let pE = 0; pE < EE.height / EE.scanlineBlockSize; pE++) {
        const lE = HE(XE, uE) - mE.dataWindow.yMin;
        EE.size = hE(XE, uE), EE.lines = lE + EE.scanlineBlockSize > EE.height ? EE.height - lE : EE.scanlineBlockSize;
        const UE = EE.size < EE.lines * EE.bytesPerLine && EE.uncompress ? EE.uncompress(EE) : Em(EE);
        uE.value += EE.size;
        for (let XE = 0; XE < EE.scanlineBlockSize; XE++) {
          const uE = pE * EE.scanlineBlockSize,
            lE = XE + EE.scanOrder(uE);
          if (lE >= EE.height) continue;
          const DE = XE * EE.bytesPerLine,
            qE = (EE.height - 1 - lE) * EE.outLineWidth;
          for (let XE = 0; XE < EE.channels; XE++) {
            const uE = mE.channels[XE].name,
              pE = EE.channelLineOffsets[uE],
              lE = EE.decodeChannels[uE];
            if (void 0 !== lE) {
              OE.value = DE + pE;
              for (let mE = 0; mE < EE.width; mE++) {
                const XE = qE + mE * EE.outputChannels + lE;
                EE.byteArray && (EE.byteArray[XE] = EE.getter(UE, OE))
              }
            }
          }
        }
      }
    }
    Um.DefaultOutputType = pm.HalfFloat, Um.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Cm {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(EE, mE, XE, uE, OE) {
        throw ".exr not supported in Cube."
      }
      loadData(EE, mE, XE) {
        const OE = new DataView(EE.buffer),
          pE = {
            value: 0
          },
          lE = WE(OE, pE);
        Dm(lE, OE, pE, Um.DefaultOutputType).then((EE => {
          qm(EE, lE, OE, pE);
          const uE = lE.dataWindow.xMax - lE.dataWindow.xMin + 1,
            UE = lE.dataWindow.yMax - lE.dataWindow.yMin + 1;
          XE(uE, UE, mE.generateMipMaps, !1, (() => {
            const XE = mE.LJ();
            mE.format = lE.format, mE.type = EE.textureType, mE.invertY = !1, mE._gammaSpace = !lE.linearSpace, EE.byteArray && XE._uploadDataToTextureDirectly(mE, EE.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((EE => {
          uE.d.Error("Failed to load EXR texture: ", EE)
        }))
      }
    }
    async function Im(EE) {
      const mE = new DataView(EE),
        XE = {
          value: 0
        },
        OE = WE(mE, XE);
      try {
        const EE = await Dm(OE, mE, XE, pm.Float);
        return qm(EE, OE, mE, XE), EE.byteArray ? {
          width: OE.dataWindow.xMax - OE.dataWindow.xMin + 1,
          height: OE.dataWindow.yMax - OE.dataWindow.yMin + 1,
          data: new Float32Array(EE.byteArray)
        } : (uE.d.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (pE) {
        uE.d.Error("Failed to load EXR data: ", pE)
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
for (const EE in modules) Object.freeze(modules[EE]);