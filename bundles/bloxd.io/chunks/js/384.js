export const id = 384;
export const ids = [384];
export const modules = {
  55980: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      ReadExrDataAsync: () => uE,
      _ExrTextureLoader: () => IE
    });
    var cD = aD(44106),
      mD = aD(44259),
      kD = aD(44342);
    const TD = 4,
      vD = 4,
      nD = 1,
      sD = 2,
      ID = 8,
      uD = 65536,
      yD = uD >> 3,
      SD = 14,
      CD = 65537,
      FD = 1 << SD,
      jD = FD - 1,
      VD = 59,
      eD = 63,
      bD = 2 + eD - VD;
    var WD, wD;

    function MD(DD, ED) {
      const aD = new Uint8Array(DD);
      let cD = 0;
      for (; 0 != aD[ED.value + cD];) cD += 1;
      const mD = (new TextDecoder).decode(aD.slice(ED.value, ED.value + cD));
      return ED.value = ED.value + cD + 1, mD
    }

    function AD(DD, ED) {
      const aD = DD.getInt32(ED.value, !0);
      return ED.value += TD, aD
    }

    function PD(DD, ED) {
      const aD = DD.getUint32(ED.value, !0);
      return ED.value += TD, aD
    }

    function ND(DD, ED) {
      const aD = DD.getUint8(ED.value);
      return ED.value += nD, aD
    }

    function GD(DD, ED) {
      const aD = DD.getUint16(ED.value, !0);
      return ED.value += sD, aD
    }

    function tD(DD, ED) {
      const aD = DD[ED.value];
      return ED.value += nD, aD
    }

    function KD(DD, ED) {
      let aD;
      return aD = "getBigInt64" in DataView.prototype ? Number(DD.getBigInt64(ED.value, !0)) : DD.getUint32(ED.value + 4, !0) + Number(DD.getUint32(ED.value, !0) << 32), ED.value += ID, aD
    }

    function HD(DD, ED) {
      const aD = DD.getFloat32(ED.value, !0);
      return ED.value += vD, aD
    }

    function QD(DD, ED) {
      return (0, kD.d)(GD(DD, ED))
    }

    function rD(DD, ED) {
      return (0, kD.h)((0, mD.b)(HD(DD, ED), -kD.g, kD.g))
    }

    function qD(DD, ED, aD, cD) {
      switch (aD) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(DD, ED, aD) {
            const cD = (new TextDecoder).decode(new Uint8Array(DD).slice(ED.value, ED.value + aD));
            return ED.value = ED.value + aD, cD
          }(DD.buffer, ED, cD);
        case "chlist":
          return function(DD, ED, aD) {
            const cD = ED.value,
              mD = [];
            for (; ED.value < cD + aD - 1;) {
              const aD = MD(DD.buffer, ED),
                cD = AD(DD, ED),
                kD = ND(DD, ED);
              ED.value += 3;
              const TD = AD(DD, ED),
                vD = AD(DD, ED);
              mD.push({
                name: aD,
                pixelType: cD,
                pLinear: kD,
                xSampling: TD,
                ySampling: vD
              })
            }
            return ED.value += 1, mD
          }(DD, ED, cD);
        case "chromaticities":
          return function(DD, ED) {
            return {
              redX: HD(DD, ED),
              redY: HD(DD, ED),
              greenX: HD(DD, ED),
              greenY: HD(DD, ED),
              blueX: HD(DD, ED),
              blueY: HD(DD, ED),
              whiteX: HD(DD, ED),
              whiteY: HD(DD, ED)
            }
          }(DD, ED);
        case "compression":
          return function(DD, ED) {
            return ND(DD, ED)
          }(DD, ED);
        case "box2i":
          return function(DD, ED) {
            return {
              xMin: AD(DD, ED),
              yMin: AD(DD, ED),
              xMax: AD(DD, ED),
              yMax: AD(DD, ED)
            }
          }(DD, ED);
        case "lineOrder":
          return function(DD, ED) {
            const aD = ND(DD, ED);
            return wD[aD]
          }(DD, ED);
        case "float":
          return HD(DD, ED);
        case "v2f":
          return function(DD, ED) {
            return [HD(DD, ED), HD(DD, ED)]
          }(DD, ED);
        case "v3f":
          return function(DD, ED) {
            return [HD(DD, ED), HD(DD, ED), HD(DD, ED)]
          }(DD, ED);
        case "int":
          return AD(DD, ED);
        case "rational":
          return function(DD, ED) {
            return [AD(DD, ED), PD(DD, ED)]
          }(DD, ED);
        case "timecode":
          return function(DD, ED) {
            return [PD(DD, ED), PD(DD, ED)]
          }(DD, ED);
        case "preview":
          return ED.value += cD, "skipped";
        default:
          return void(ED.value += cD)
      }
    }

    function BD(DD) {
      for (let ED = 1; ED < DD.length; ED++) {
        const aD = DD[ED - 1] + DD[ED] - 128;
        DD[ED] = aD
      }
    }

    function JD(DD, ED) {
      let aD = 0,
        cD = Math.floor((DD.length + 1) / 2),
        mD = 0;
      const kD = DD.length - 1;
      for (; !(mD > kD) && (ED[mD++] = DD[aD++], !(mD > kD));) ED[mD++] = DD[cD++]
    }! function(DD) {
      DD[DD.NO_COMPRESSION = 0] = "NO_COMPRESSION", DD[DD.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", DD[DD.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", DD[DD.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", DD[DD.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", DD[DD.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(WD || (WD = {})),
    function(DD) {
      DD[DD.INCREASING_Y = 0] = "INCREASING_Y", DD[DD.DECREASING_Y = 1] = "DECREASING_Y"
    }(wD || (wD = {}));
    const RD = 20000630;

    function XD(DD, ED) {
      if (DD.getUint32(0, !0) != RD) throw new Error("Incorrect OpenEXR format");
      const aD = DD.getUint8(4),
        mD = DD.getUint8(5),
        kD = {
          singleTile: !!(2 & mD),
          longName: !!(4 & mD),
          deepFormat: !!(8 & mD),
          multiPart: !!(16 & mD)
        };
      ED.value = 8;
      const TD = {};
      let vD = !0;
      for (; vD;) {
        const aD = MD(DD.buffer, ED);
        if (aD) {
          const mD = MD(DD.buffer, ED),
            kD = qD(DD, ED, mD, PD(DD, ED));
          void 0 === kD ? cD.b.Warn(`Unknown header attribute type ${mD}'.`) : TD[aD] = kD
        } else vD = !1
      }
      if (0 != (-5 & mD)) throw new Error("Unsupported file format");
      return {
        version: aD,
        spec: kD,
        ...TD
      }
    }
    const oD = 32768,
      LD = 65535;

    function xD(DD, ED, aD, cD, mD) {
      for (; aD < DD;) ED = ED << 8 | tD(cD, mD), aD += 8;
      return {
        l: ED >> (aD -= DD) & (1 << DD) - 1,
        c: ED,
        lc: aD
      }
    }

    function iD(DD, ED, aD, cD) {
      return {
        c: DD = DD << 8 | tD(aD, cD),
        lc: ED += 8
      }
    }

    function zD(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
      if (DD == ED) {
        if (cD < 8) {
          const DD = iD(aD, cD, mD, kD);
          aD = DD.c, cD = DD.lc
        }
        let DD = aD >> (cD -= 8);
        if (DD = new Uint8Array([DD])[0], vD.value + DD > nD) return null;
        const ED = TD[vD.value - 1];
        for (; DD-- > 0;) TD[vD.value++] = ED
      } else {
        if (!(vD.value < nD)) return null;
        TD[vD.value++] = DD
      }
      return {
        c: aD,
        lc: cD
      }
    }
    const fD = new Array(59);

    function lD(DD, ED, aD, cD, mD, kD) {
      const TD = ED;
      let vD = 0,
        nD = 0;
      for (; cD <= mD; cD++) {
        if (TD.value - ED.value > aD) return;
        let sD = xD(6, vD, nD, DD, TD);
        const ID = sD.l;
        if (vD = sD.c, nD = sD.lc, kD[cD] = ID, ID == eD) {
          if (TD.value - ED.value > aD) throw new Error("Error in HufUnpackEncTable");
          sD = xD(8, vD, nD, DD, TD);
          let ID = sD.l + bD;
          if (vD = sD.c, nD = sD.lc, cD + ID > mD + 1) throw new Error("Error in HufUnpackEncTable");
          for (; ID--;) kD[cD++] = 0;
          cD--
        } else if (ID >= VD) {
          let DD = ID - VD + 2;
          if (cD + DD > mD + 1) throw new Error("Error in HufUnpackEncTable");
          for (; DD--;) kD[cD++] = 0;
          cD--
        }
      }! function(DD) {
        for (let aD = 0; aD <= 58; ++aD) fD[aD] = 0;
        for (let aD = 0; aD < CD; ++aD) fD[DD[aD]] += 1;
        let ED = 0;
        for (let aD = 58; aD > 0; --aD) {
          const DD = ED + fD[aD] >> 1;
          fD[aD] = ED, ED = DD
        }
        for (let aD = 0; aD < CD; ++aD) {
          const ED = DD[aD];
          ED > 0 && (DD[aD] = ED | fD[ED]++ << 6)
        }
      }(kD)
    }

    function hD(DD) {
      return 63 & DD
    }

    function YD(DD) {
      return DD >> 6
    }

    function UD(DD, ED, aD, cD, mD, kD) {
      const TD = aD.value,
        vD = PD(ED, aD),
        nD = PD(ED, aD);
      aD.value += 4;
      const sD = PD(ED, aD);
      if (aD.value += 4, vD < 0 || vD >= CD || nD < 0 || nD >= CD) throw new Error("Wrong HUF_ENCSIZE");
      const ID = new Array(CD),
        uD = new Array(FD);
      ! function(DD) {
        for (let ED = 0; ED < FD; ED++) DD[ED] = {}, DD[ED].len = 0, DD[ED].lit = 0, DD[ED].p = null
      }(uD);
      if (lD(DD, aD, cD - (aD.value - TD), vD, nD, ID), sD > 8 * (cD - (aD.value - TD))) throw new Error("Wrong hufUncompress");
      ! function(DD, ED, aD, cD) {
        for (; ED <= aD; ED++) {
          const aD = YD(DD[ED]),
            mD = hD(DD[ED]);
          if (aD >> mD) throw new Error("Invalid table entry");
          if (mD > SD) {
            const DD = cD[aD >> mD - SD];
            if (DD.len) throw new Error("Invalid table entry");
            if (DD.lit++, DD.p) {
              const ED = DD.p;
              DD.p = new Array(DD.lit);
              for (let aD = 0; aD < DD.lit - 1; ++aD) DD.p[aD] = ED[aD]
            } else DD.p = new Array(1);
            DD.p[DD.lit - 1] = ED
          } else if (mD) {
            let DD = 0;
            for (let kD = 1 << SD - mD; kD > 0; kD--) {
              const kD = cD[(aD << SD - mD) + DD];
              if (kD.len || kD.p) throw new Error("Invalid table entry");
              kD.len = mD, kD.lit = ED, DD++
            }
          }
        }
      }(ID, vD, nD, uD),
      function(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
        let sD = 0,
          ID = 0;
        const uD = TD,
          yD = Math.trunc(cD.value + (mD + 7) / 8);
        for (; cD.value < yD;) {
          let mD = iD(sD, ID, aD, cD);
          for (sD = mD.c, ID = mD.lc; ID >= SD;) {
            const TD = ED[sD >> ID - SD & jD];
            if (TD.len) {
              ID -= TD.len;
              const DD = zD(TD.lit, kD, sD, ID, aD, cD, vD, nD, uD);
              DD && (sD = DD.c, ID = DD.lc)
            } else {
              if (!TD.p) throw new Error("hufDecode issues");
              let ED;
              for (ED = 0; ED < TD.lit; ED++) {
                const SD = hD(DD[TD.p[ED]]);
                for (; ID < SD && cD.value < yD;) mD = iD(sD, ID, aD, cD), sD = mD.c, ID = mD.lc;
                if (ID >= SD && YD(DD[TD.p[ED]]) == (sD >> ID - SD & (1 << SD) - 1)) {
                  ID -= SD;
                  const DD = zD(TD.p[ED], kD, sD, ID, aD, cD, vD, nD, uD);
                  DD && (sD = DD.c, ID = DD.lc);
                  break
                }
              }
              if (ED == TD.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const CD = 8 - mD & 7;
        for (sD >>= CD, ID -= CD; ID > 0;) {
          const DD = ED[sD << SD - ID & jD];
          if (!DD.len) throw new Error("HufDecode issues");
          {
            ID -= DD.len;
            const ED = zD(DD.lit, kD, sD, ID, aD, cD, vD, nD, uD);
            ED && (sD = ED.c, ID = ED.lc)
          }
        }
      }(ID, uD, DD, aD, sD, nD, kD, mD, {
        value: 0
      })
    }

    function pD(DD) {
      return 65535 & DD
    }

    function gD(DD) {
      const ED = pD(DD);
      return ED > 32767 ? ED - 65536 : ED
    }

    function ZD(DD, ED) {
      const aD = gD(DD),
        cD = gD(ED),
        mD = aD + (1 & cD) + (cD >> 1);
      return {
        a: mD,
        b: mD - cD
      }
    }

    function OD(DD, ED) {
      const aD = pD(DD),
        cD = pD(ED),
        mD = aD - (cD >> 1) & LD;
      return {
        a: cD + mD - oD & LD,
        b: mD
      }
    }

    function dD(DD, ED, aD, cD, mD, kD, TD) {
      const vD = TD < 16384,
        nD = aD > mD ? mD : aD;
      let sD, ID, uD = 1;
      for (; uD <= nD;) uD <<= 1;
      for (uD >>= 1, sD = uD, uD >>= 1; uD >= 1;) {
        ID = 0;
        const TD = ID + kD * (mD - sD),
          nD = kD * uD,
          yD = kD * sD,
          SD = cD * uD,
          CD = cD * sD;
        let FD, jD, VD, eD;
        for (; ID <= TD; ID += yD) {
          let mD = ID;
          const kD = ID + cD * (aD - sD);
          for (; mD <= kD; mD += CD) {
            const aD = mD + SD,
              cD = mD + nD,
              kD = cD + SD;
            if (vD) {
              let TD = ZD(DD[mD + ED], DD[cD + ED]);
              FD = TD.a, VD = TD.b, TD = ZD(DD[aD + ED], DD[kD + ED]), jD = TD.a, eD = TD.b, TD = ZD(FD, jD), DD[mD + ED] = TD.a, DD[aD + ED] = TD.b, TD = ZD(VD, eD), DD[cD + ED] = TD.a, DD[kD + ED] = TD.b
            } else {
              let TD = OD(DD[mD + ED], DD[cD + ED]);
              FD = TD.a, VD = TD.b, TD = OD(DD[aD + ED], DD[kD + ED]), jD = TD.a, eD = TD.b, TD = OD(FD, jD), DD[mD + ED] = TD.a, DD[aD + ED] = TD.b, TD = OD(VD, eD), DD[cD + ED] = TD.a, DD[kD + ED] = TD.b
            }
          }
          if (aD & uD) {
            const aD = mD + nD;
            let cD;
            cD = vD ? ZD(DD[mD + ED], DD[aD + ED]) : OD(DD[mD + ED], DD[aD + ED]), FD = cD.a, DD[aD + ED] = cD.b, DD[mD + ED] = FD
          }
        }
        if (mD & uD) {
          let mD = ID;
          const kD = ID + cD * (aD - sD);
          for (; mD <= kD; mD += CD) {
            const aD = mD + SD;
            let cD;
            cD = vD ? ZD(DD[mD + ED], DD[aD + ED]) : OD(DD[mD + ED], DD[aD + ED]), FD = cD.a, DD[aD + ED] = cD.b, DD[mD + ED] = FD
          }
        }
        sD = uD, uD >>= 1
      }
      return ID
    }

    function DE(DD) {
      return new DataView(DD.array.buffer, DD.offset.value, DD.size)
    }

    function EE(DD) {
      const ED = DD.viewer.buffer.slice(DD.offset.value, DD.offset.value + DD.size),
        aD = new Uint8Array(function(DD) {
          let ED = DD.byteLength;
          const aD = [];
          let cD = 0;
          const mD = new DataView(DD);
          for (; ED > 0;) {
            const DD = mD.getInt8(cD++);
            if (DD < 0) {
              const kD = -DD;
              ED -= kD + 1;
              for (let DD = 0; DD < kD; DD++) aD.push(mD.getUint8(cD++))
            } else {
              const kD = DD;
              ED -= 2;
              const TD = mD.getUint8(cD++);
              for (let DD = 0; DD < kD + 1; DD++) aD.push(TD)
            }
          }
          return aD
        }(ED)),
        cD = new Uint8Array(aD.length);
      return BD(aD), JD(aD, cD), new DataView(cD.buffer)
    }

    function aE(DD) {
      const ED = DD.array.slice(DD.offset.value, DD.offset.value + DD.size),
        aD = fflate.unzlibSync(ED),
        cD = new Uint8Array(aD.length);
      return BD(aD), JD(aD, cD), new DataView(cD.buffer)
    }

    function cE(DD) {
      const ED = DD.array.slice(DD.offset.value, DD.offset.value + DD.size),
        aD = fflate.unzlibSync(ED),
        cD = DD.lines * DD.channels * DD.width,
        mD = 1 == DD.type ? new Uint16Array(cD) : new Uint32Array(cD);
      let kD = 0,
        TD = 0;
      const vD = new Array(4);
      for (let nD = 0; nD < DD.lines; nD++)
        for (let ED = 0; ED < DD.channels; ED++) {
          let ED = 0;
          switch (DD.type) {
            case 1:
              vD[0] = kD, vD[1] = vD[0] + DD.width, kD = vD[1] + DD.width;
              for (let cD = 0; cD < DD.width; ++cD) {
                ED += aD[vD[0]++] << 8 | aD[vD[1]++], mD[TD] = ED, TD++
              }
              break;
            case 2:
              vD[0] = kD, vD[1] = vD[0] + DD.width, vD[2] = vD[1] + DD.width, kD = vD[2] + DD.width;
              for (let cD = 0; cD < DD.width; ++cD) {
                ED += aD[vD[0]++] << 24 | aD[vD[1]++] << 16 | aD[vD[2]++] << 8, mD[TD] = ED, TD++
              }
          }
        }
      return new DataView(mD.buffer)
    }

    function mE(DD) {
      const ED = DD.viewer,
        aD = {
          value: DD.offset.value
        },
        cD = new Uint16Array(DD.width * DD.scanlineBlockSize * (DD.channels * DD.type)),
        mD = new Uint8Array(yD);
      let kD = 0;
      const TD = new Array(DD.channels);
      for (let sD = 0; sD < DD.channels; sD++) TD[sD] = {}, TD[sD].start = kD, TD[sD].end = TD[sD].start, TD[sD].nx = DD.width, TD[sD].ny = DD.lines, TD[sD].size = DD.type, kD += TD[sD].nx * TD[sD].ny * TD[sD].size;
      const vD = GD(ED, aD),
        nD = GD(ED, aD);
      if (nD >= yD) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (vD <= nD)
        for (let sD = 0; sD < nD - vD + 1; sD++) mD[sD + vD] = ND(ED, aD);
      const ID = new Uint16Array(uD),
        SD = function(DD, ED) {
          let aD = 0;
          for (let mD = 0; mD < uD; ++mD)(0 == mD || DD[mD >> 3] & 1 << (7 & mD)) && (ED[aD++] = mD);
          const cD = aD - 1;
          for (; aD < uD;) ED[aD++] = 0;
          return cD
        }(mD, ID),
        CD = PD(ED, aD);
      UD(DD.array, ED, aD, CD, cD, kD);
      for (let sD = 0; sD < DD.channels; ++sD) {
        const DD = TD[sD];
        for (let ED = 0; ED < TD[sD].size; ++ED) dD(cD, DD.start + ED, DD.nx, DD.size, DD.ny, DD.nx * DD.size, SD)
      }! function(DD, ED, aD) {
        for (let cD = 0; cD < aD; ++cD) ED[cD] = DD[ED[cD]]
      }(ID, cD, kD);
      let FD = 0;
      const jD = new Uint8Array(cD.buffer.byteLength);
      for (let uD = 0; uD < DD.lines; uD++)
        for (let ED = 0; ED < DD.channels; ED++) {
          const DD = TD[ED],
            aD = DD.nx * DD.size,
            mD = new Uint8Array(cD.buffer, DD.end * sD, aD * sD);
          jD.set(mD, FD), FD += aD * sD, DD.end += aD
        }
      return new DataView(jD.buffer)
    }
    var kE, TE = aD(44355);
    ! function(DD) {
      DD[DD.Float = 0] = "Float", DD[DD.HalfFloat = 1] = "HalfFloat"
    }(kE || (kE = {}));
    class vE {}
    async function nE(DD, ED, aD, cD) {
      const mD = {
        size: 0,
        viewer: ED,
        array: new Uint8Array(ED.buffer),
        offset: aD,
        width: DD.dataWindow.xMax - DD.dataWindow.xMin + 1,
        height: DD.dataWindow.yMax - DD.dataWindow.yMin + 1,
        channels: DD.channels.length,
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
      switch (DD.compression) {
        case WD.NO_COMPRESSION:
          mD.lines = 1, mD.uncompress = DE;
          break;
        case WD.RLE_COMPRESSION:
          mD.lines = 1, mD.uncompress = EE;
          break;
        case WD.ZIPS_COMPRESSION:
          mD.lines = 1, mD.uncompress = aE, await TE.e.LoadScriptAsync(vE.FFLATEUrl);
          break;
        case WD.ZIP_COMPRESSION:
          mD.lines = 16, mD.uncompress = aE, await TE.e.LoadScriptAsync(vE.FFLATEUrl);
          break;
        case WD.PIZ_COMPRESSION:
          mD.lines = 32, mD.uncompress = mE;
          break;
        case WD.PXR24_COMPRESSION:
          mD.lines = 16, mD.uncompress = cE, await TE.e.LoadScriptAsync(vE.FFLATEUrl);
          break;
        default:
          throw new Error(WD[DD.compression] + " is unsupported")
      }
      mD.scanlineBlockSize = mD.lines;
      const kD = {};
      for (const vD of DD.channels) switch (vD.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          kD[vD.name] = !0, mD.type = vD.pixelType
      }
      let TD = !1;
      if (kD.R && kD.G && kD.B && kD.A) mD.outputChannels = 4, mD.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (kD.R && kD.G && kD.B) TD = !0, mD.outputChannels = 4, mD.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (kD.R && kD.G) mD.outputChannels = 2, mD.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (kD.R) mD.outputChannels = 1, mD.decodeChannels = {
        R: 0
      };
      else {
        if (!kD.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        mD.outputChannels = 1, mD.decodeChannels = {
          Y: 0
        }
      }
      if (1 === mD.type) switch (cD) {
        case kE.Float:
          mD.getter = QD, mD.inputSize = sD;
          break;
        case kE.HalfFloat:
          mD.getter = GD, mD.inputSize = sD
      } else {
        if (2 !== mD.type) throw new Error("Unsupported pixelType " + mD.type + " for " + DD.compression);
        switch (cD) {
          case kE.Float:
            mD.getter = HD, mD.inputSize = vD;
            break;
          case kE.HalfFloat:
            mD.getter = rD, mD.inputSize = vD
        }
      }
      mD.blockCount = mD.height / mD.scanlineBlockSize;
      for (let vD = 0; vD < mD.blockCount; vD++) KD(ED, aD);
      const nD = mD.width * mD.height * mD.outputChannels;
      switch (cD) {
        case kE.Float:
          mD.byteArray = new Float32Array(nD), mD.textureType = 1, TD && mD.byteArray.fill(1, 0, nD);
          break;
        case kE.HalfFloat:
          mD.byteArray = new Uint16Array(nD), mD.textureType = 2, TD && mD.byteArray.fill(15360, 0, nD);
          break;
        default:
          throw new Error("Unsupported type: " + cD)
      }
      let ID = 0;
      for (const vD of DD.channels) void 0 !== mD.decodeChannels[vD.name] && (mD.channelLineOffsets[vD.name] = ID * mD.width), ID += 2 * vD.pixelType;
      return mD.bytesPerLine = mD.width * ID, mD.outLineWidth = mD.width * mD.outputChannels, "INCREASING_Y" === DD.lineOrder ? mD.scanOrder = DD => DD : mD.scanOrder = DD => mD.height - 1 - DD, 4 == mD.outputChannels ? (mD.format = 5, mD.linearSpace = !0) : (mD.format = 6, mD.linearSpace = !1), mD
    }

    function sE(DD, ED, aD, cD) {
      const mD = {
        value: 0
      };
      for (let kD = 0; kD < DD.height / DD.scanlineBlockSize; kD++) {
        const TD = AD(aD, cD) - ED.dataWindow.yMin;
        DD.size = PD(aD, cD), DD.lines = TD + DD.scanlineBlockSize > DD.height ? DD.height - TD : DD.scanlineBlockSize;
        const vD = DD.size < DD.lines * DD.bytesPerLine && DD.uncompress ? DD.uncompress(DD) : DE(DD);
        cD.value += DD.size;
        for (let aD = 0; aD < DD.scanlineBlockSize; aD++) {
          const cD = kD * DD.scanlineBlockSize,
            TD = aD + DD.scanOrder(cD);
          if (TD >= DD.height) continue;
          const nD = aD * DD.bytesPerLine,
            sD = (DD.height - 1 - TD) * DD.outLineWidth;
          for (let aD = 0; aD < DD.channels; aD++) {
            const cD = ED.channels[aD].name,
              kD = DD.channelLineOffsets[cD],
              TD = DD.decodeChannels[cD];
            if (void 0 !== TD) {
              mD.value = nD + kD;
              for (let ED = 0; ED < DD.width; ED++) {
                const aD = sD + ED * DD.outputChannels + TD;
                DD.byteArray && (DD.byteArray[aD] = DD.getter(vD, mD))
              }
            }
          }
        }
      }
    }
    vE.DefaultOutputType = kE.HalfFloat, vE.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class IE {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(DD, ED, aD, cD, mD) {
        throw ".exr not supported in Cube."
      }
      loadData(DD, ED, aD) {
        const mD = new DataView(DD.buffer),
          kD = {
            value: 0
          },
          TD = XD(mD, kD);
        nE(TD, mD, kD, vE.DefaultOutputType).then((DD => {
          sE(DD, TD, mD, kD);
          const cD = TD.dataWindow.xMax - TD.dataWindow.xMin + 1,
            vD = TD.dataWindow.yMax - TD.dataWindow.yMin + 1;
          aD(cD, vD, ED.generateMipMaps, !1, (() => {
            const aD = ED.bV();
            ED.format = TD.format, ED.type = DD.textureType, ED.invertY = !1, ED._gammaSpace = !TD.linearSpace, DD.byteArray && aD._uploadDataToTextureDirectly(ED, DD.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((DD => {
          cD.b.Error("Failed to load EXR texture: ", DD)
        }))
      }
    }
    async function uE(DD) {
      const ED = new DataView(DD),
        aD = {
          value: 0
        },
        mD = XD(ED, aD);
      try {
        const DD = await nE(mD, ED, aD, kE.Float);
        return sE(DD, mD, ED, aD), DD.byteArray ? {
          width: mD.dataWindow.xMax - mD.dataWindow.xMin + 1,
          height: mD.dataWindow.yMax - mD.dataWindow.yMin + 1,
          data: new Float32Array(DD.byteArray)
        } : (cD.b.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (kD) {
        cD.b.Error("Failed to load EXR data: ", kD)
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
for (const DD in modules) Object.freeze(modules[DD]);