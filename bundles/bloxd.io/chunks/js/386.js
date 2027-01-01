export const id = 386;
export const ids = [386];
export const modules = {
  55832: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      ReadExrDataAsync: () => bF,
      _ExrTextureLoader: () => OF
    });
    var IC = zC(44084),
      wC = zC(44223),
      cC = zC(44334);
    const gC = 4,
      yC = 4,
      kC = 1,
      GC = 2,
      vC = 8,
      pC = 65536,
      nC = pC >> 3,
      MC = 14,
      NC = 65537,
      iC = 1 << MC,
      tC = iC - 1,
      JC = 59,
      fC = 63,
      UC = 2 + fC - JC;
    var SC, PC;

    function WC(CC, FC) {
      const zC = new Uint8Array(CC);
      let IC = 0;
      for (; 0 != zC[FC.value + IC];) IC += 1;
      const wC = (new TextDecoder).decode(zC.slice(FC.value, FC.value + IC));
      return FC.value = FC.value + IC + 1, wC
    }

    function VC(CC, FC) {
      const zC = CC.getInt32(FC.value, !0);
      return FC.value += gC, zC
    }

    function aC(CC, FC) {
      const zC = CC.getUint32(FC.value, !0);
      return FC.value += gC, zC
    }

    function HC(CC, FC) {
      const zC = CC.getUint8(FC.value);
      return FC.value += kC, zC
    }

    function RC(CC, FC) {
      const zC = CC.getUint16(FC.value, !0);
      return FC.value += GC, zC
    }

    function OC(CC, FC) {
      const zC = CC[FC.value];
      return FC.value += kC, zC
    }

    function bC(CC, FC) {
      let zC;
      return zC = "getBigInt64" in DataView.prototype ? Number(CC.getBigInt64(FC.value, !0)) : CC.getUint32(FC.value + 4, !0) + Number(CC.getUint32(FC.value, !0) << 32), FC.value += vC, zC
    }

    function xC(CC, FC) {
      const zC = CC.getFloat32(FC.value, !0);
      return FC.value += yC, zC
    }

    function ZC(CC, FC) {
      return (0, cC.b)(RC(CC, FC))
    }

    function EC(CC, FC) {
      return (0, cC.g)((0, wC.b)(xC(CC, FC), -cC.c, cC.c))
    }

    function QC(CC, FC, zC) {
      const IC = (new TextDecoder).decode(new Uint8Array(CC).slice(FC.value, FC.value + zC));
      return FC.value = FC.value + zC, IC
    }

    function DC(CC, FC) {
      return [VC(CC, FC), aC(CC, FC)]
    }

    function uC(CC, FC) {
      return [aC(CC, FC), aC(CC, FC)]
    }

    function qC(CC, FC) {
      return [xC(CC, FC), xC(CC, FC)]
    }

    function dC(CC, FC) {
      return [xC(CC, FC), xC(CC, FC), xC(CC, FC)]
    }

    function hC(CC, FC, zC) {
      const IC = FC.value,
        wC = [];
      for (; FC.value < IC + zC - 1;) {
        const zC = WC(CC.buffer, FC),
          IC = VC(CC, FC),
          cC = HC(CC, FC);
        FC.value += 3;
        const gC = VC(CC, FC),
          yC = VC(CC, FC);
        wC.push({
          name: zC,
          pixelType: IC,
          pLinear: cC,
          xSampling: gC,
          ySampling: yC
        })
      }
      return FC.value += 1, wC
    }

    function TC(CC, FC) {
      return {
        redX: xC(CC, FC),
        redY: xC(CC, FC),
        greenX: xC(CC, FC),
        greenY: xC(CC, FC),
        blueX: xC(CC, FC),
        blueY: xC(CC, FC),
        whiteX: xC(CC, FC),
        whiteY: xC(CC, FC)
      }
    }

    function BC(CC, FC) {
      return HC(CC, FC)
    }

    function XC(CC, FC) {
      return {
        xMin: VC(CC, FC),
        yMin: VC(CC, FC),
        xMax: VC(CC, FC),
        yMax: VC(CC, FC)
      }
    }

    function mC(CC, FC) {
      const zC = HC(CC, FC);
      return PC[zC]
    }

    function LC(CC, FC, zC, IC) {
      switch (zC) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return QC(CC.buffer, FC, IC);
        case "chlist":
          return hC(CC, FC, IC);
        case "chromaticities":
          return TC(CC, FC);
        case "compression":
          return BC(CC, FC);
        case "box2i":
          return XC(CC, FC);
        case "lineOrder":
          return mC(CC, FC);
        case "float":
          return xC(CC, FC);
        case "v2f":
          return qC(CC, FC);
        case "v3f":
          return dC(CC, FC);
        case "int":
          return VC(CC, FC);
        case "rational":
          return DC(CC, FC);
        case "timecode":
          return uC(CC, FC);
        case "preview":
          return FC.value += IC, "skipped";
        default:
          return void(FC.value += IC)
      }
    }

    function lC(CC) {
      for (let FC = 1; FC < CC.length; FC++) {
        const zC = CC[FC - 1] + CC[FC] - 128;
        CC[FC] = zC
      }
    }

    function eC(CC, FC) {
      let zC = 0,
        IC = Math.floor((CC.length + 1) / 2),
        wC = 0;
      const cC = CC.length - 1;
      for (; !(wC > cC) && (FC[wC++] = CC[zC++], !(wC > cC));) FC[wC++] = CC[IC++]
    }! function(CC) {
      CC[CC.NO_COMPRESSION = 0] = "NO_COMPRESSION", CC[CC.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", CC[CC.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", CC[CC.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", CC[CC.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", CC[CC.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(SC || (SC = {})),
    function(CC) {
      CC[CC.INCREASING_Y = 0] = "INCREASING_Y", CC[CC.DECREASING_Y = 1] = "DECREASING_Y"
    }(PC || (PC = {}));
    const sC = 20000630;

    function jC(CC, FC) {
      if (CC.getUint32(0, !0) != sC) throw new Error("Incorrect OpenEXR format");
      const zC = CC.getUint8(4),
        wC = CC.getUint8(5),
        cC = {
          singleTile: !!(2 & wC),
          longName: !!(4 & wC),
          deepFormat: !!(8 & wC),
          multiPart: !!(16 & wC)
        };
      FC.value = 8;
      const gC = {};
      let yC = !0;
      for (; yC;) {
        const zC = WC(CC.buffer, FC);
        if (zC) {
          const wC = WC(CC.buffer, FC),
            cC = LC(CC, FC, wC, aC(CC, FC));
          void 0 === cC ? IC.c.Warn(`Unknown header attribute type ${wC}'.`) : gC[zC] = cC
        } else yC = !1
      }
      if (0 != (-5 & wC)) throw new Error("Unsupported file format");
      return {
        version: zC,
        spec: cC,
        ...gC
      }
    }
    const KC = 32768,
      YC = 65535;

    function rC(CC, FC) {
      let zC = 0;
      for (let wC = 0; wC < pC; ++wC)(0 == wC || CC[wC >> 3] & 1 << (7 & wC)) && (FC[zC++] = wC);
      const IC = zC - 1;
      for (; zC < pC;) FC[zC++] = 0;
      return IC
    }

    function AC(CC) {
      for (let FC = 0; FC < iC; FC++) CC[FC] = {}, CC[FC].len = 0, CC[FC].lit = 0, CC[FC].p = null
    }

    function oC(CC, FC, zC, IC, wC) {
      for (; zC < CC;) FC = FC << 8 | OC(IC, wC), zC += 8;
      return {
        l: FC >> (zC -= CC) & (1 << CC) - 1,
        c: FC,
        lc: zC
      }
    }

    function CF(CC, FC, zC, IC) {
      return {
        c: CC = CC << 8 | OC(zC, IC),
        lc: FC += 8
      }
    }

    function FF(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
      if (CC == FC) {
        if (IC < 8) {
          const CC = CF(zC, IC, wC, cC);
          zC = CC.c, IC = CC.lc
        }
        let CC = zC >> (IC -= 8);
        if (CC = new Uint8Array([CC])[0], yC.value + CC > kC) return null;
        const FC = gC[yC.value - 1];
        for (; CC-- > 0;) gC[yC.value++] = FC
      } else {
        if (!(yC.value < kC)) return null;
        gC[yC.value++] = CC
      }
      return {
        c: zC,
        lc: IC
      }
    }
    const zF = new Array(59);

    function IF(CC) {
      for (let zC = 0; zC <= 58; ++zC) zF[zC] = 0;
      for (let zC = 0; zC < NC; ++zC) zF[CC[zC]] += 1;
      let FC = 0;
      for (let zC = 58; zC > 0; --zC) {
        const CC = FC + zF[zC] >> 1;
        zF[zC] = FC, FC = CC
      }
      for (let zC = 0; zC < NC; ++zC) {
        const FC = CC[zC];
        FC > 0 && (CC[zC] = FC | zF[FC]++ << 6)
      }
    }

    function wF(CC, FC, zC, IC, wC, cC) {
      const gC = FC;
      let yC = 0,
        kC = 0;
      for (; IC <= wC; IC++) {
        if (gC.value - FC.value > zC) return;
        let GC = oC(6, yC, kC, CC, gC);
        const vC = GC.l;
        if (yC = GC.c, kC = GC.lc, cC[IC] = vC, vC == fC) {
          if (gC.value - FC.value > zC) throw new Error("Error in HufUnpackEncTable");
          GC = oC(8, yC, kC, CC, gC);
          let vC = GC.l + UC;
          if (yC = GC.c, kC = GC.lc, IC + vC > wC + 1) throw new Error("Error in HufUnpackEncTable");
          for (; vC--;) cC[IC++] = 0;
          IC--
        } else if (vC >= JC) {
          let CC = vC - JC + 2;
          if (IC + CC > wC + 1) throw new Error("Error in HufUnpackEncTable");
          for (; CC--;) cC[IC++] = 0;
          IC--
        }
      }
      IF(cC)
    }

    function cF(CC) {
      return 63 & CC
    }

    function gF(CC) {
      return CC >> 6
    }

    function yF(CC, FC, zC, IC) {
      for (; FC <= zC; FC++) {
        const zC = gF(CC[FC]),
          wC = cF(CC[FC]);
        if (zC >> wC) throw new Error("Invalid table entry");
        if (wC > MC) {
          const CC = IC[zC >> wC - MC];
          if (CC.len) throw new Error("Invalid table entry");
          if (CC.lit++, CC.p) {
            const FC = CC.p;
            CC.p = new Array(CC.lit);
            for (let zC = 0; zC < CC.lit - 1; ++zC) CC.p[zC] = FC[zC]
          } else CC.p = new Array(1);
          CC.p[CC.lit - 1] = FC
        } else if (wC) {
          let CC = 0;
          for (let cC = 1 << MC - wC; cC > 0; cC--) {
            const cC = IC[(zC << MC - wC) + CC];
            if (cC.len || cC.p) throw new Error("Invalid table entry");
            cC.len = wC, cC.lit = FC, CC++
          }
        }
      }
      return !0
    }

    function kF(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
      let GC = 0,
        vC = 0;
      const pC = gC,
        nC = Math.trunc(IC.value + (wC + 7) / 8);
      for (; IC.value < nC;) {
        let wC = CF(GC, vC, zC, IC);
        for (GC = wC.c, vC = wC.lc; vC >= MC;) {
          const gC = FC[GC >> vC - MC & tC];
          if (gC.len) {
            vC -= gC.len;
            const CC = FF(gC.lit, cC, GC, vC, zC, IC, yC, kC, pC);
            CC && (GC = CC.c, vC = CC.lc)
          } else {
            if (!gC.p) throw new Error("hufDecode issues");
            let FC;
            for (FC = 0; FC < gC.lit; FC++) {
              const MC = cF(CC[gC.p[FC]]);
              for (; vC < MC && IC.value < nC;) wC = CF(GC, vC, zC, IC), GC = wC.c, vC = wC.lc;
              if (vC >= MC && gF(CC[gC.p[FC]]) == (GC >> vC - MC & (1 << MC) - 1)) {
                vC -= MC;
                const CC = FF(gC.p[FC], cC, GC, vC, zC, IC, yC, kC, pC);
                CC && (GC = CC.c, vC = CC.lc);
                break
              }
            }
            if (FC == gC.lit) throw new Error("HufDecode issues")
          }
        }
      }
      const NC = 8 - wC & 7;
      for (GC >>= NC, vC -= NC; vC > 0;) {
        const CC = FC[GC << MC - vC & tC];
        if (!CC.len) throw new Error("HufDecode issues");
        {
          vC -= CC.len;
          const FC = FF(CC.lit, cC, GC, vC, zC, IC, yC, kC, pC);
          FC && (GC = FC.c, vC = FC.lc)
        }
      }
      return !0
    }

    function GF(CC, FC, zC, IC, wC, cC) {
      const gC = zC.value,
        yC = aC(FC, zC),
        kC = aC(FC, zC);
      zC.value += 4;
      const GC = aC(FC, zC);
      if (zC.value += 4, yC < 0 || yC >= NC || kC < 0 || kC >= NC) throw new Error("Wrong HUF_ENCSIZE");
      const vC = new Array(NC),
        pC = new Array(iC);
      AC(pC);
      if (wF(CC, zC, IC - (zC.value - gC), yC, kC, vC), GC > 8 * (IC - (zC.value - gC))) throw new Error("Wrong hufUncompress");
      yF(vC, yC, kC, pC), kF(vC, pC, CC, zC, GC, kC, cC, wC, {
        value: 0
      })
    }

    function vF(CC) {
      return 65535 & CC
    }

    function pF(CC) {
      const FC = vF(CC);
      return FC > 32767 ? FC - 65536 : FC
    }

    function nF(CC, FC) {
      const zC = pF(CC),
        IC = pF(FC),
        wC = zC + (1 & IC) + (IC >> 1);
      return {
        a: wC,
        b: wC - IC
      }
    }

    function MF(CC, FC) {
      const zC = vF(CC),
        IC = vF(FC),
        wC = zC - (IC >> 1) & YC;
      return {
        a: IC + wC - KC & YC,
        b: wC
      }
    }

    function NF(CC, FC, zC, IC, wC, cC, gC) {
      const yC = gC < 16384,
        kC = zC > wC ? wC : zC;
      let GC, vC, pC = 1;
      for (; pC <= kC;) pC <<= 1;
      for (pC >>= 1, GC = pC, pC >>= 1; pC >= 1;) {
        vC = 0;
        const gC = vC + cC * (wC - GC),
          kC = cC * pC,
          nC = cC * GC,
          MC = IC * pC,
          NC = IC * GC;
        let iC, tC, JC, fC;
        for (; vC <= gC; vC += nC) {
          let wC = vC;
          const cC = vC + IC * (zC - GC);
          for (; wC <= cC; wC += NC) {
            const zC = wC + MC,
              IC = wC + kC,
              cC = IC + MC;
            if (yC) {
              let gC = nF(CC[wC + FC], CC[IC + FC]);
              iC = gC.a, JC = gC.b, gC = nF(CC[zC + FC], CC[cC + FC]), tC = gC.a, fC = gC.b, gC = nF(iC, tC), CC[wC + FC] = gC.a, CC[zC + FC] = gC.b, gC = nF(JC, fC), CC[IC + FC] = gC.a, CC[cC + FC] = gC.b
            } else {
              let gC = MF(CC[wC + FC], CC[IC + FC]);
              iC = gC.a, JC = gC.b, gC = MF(CC[zC + FC], CC[cC + FC]), tC = gC.a, fC = gC.b, gC = MF(iC, tC), CC[wC + FC] = gC.a, CC[zC + FC] = gC.b, gC = MF(JC, fC), CC[IC + FC] = gC.a, CC[cC + FC] = gC.b
            }
          }
          if (zC & pC) {
            const zC = wC + kC;
            let IC;
            IC = yC ? nF(CC[wC + FC], CC[zC + FC]) : MF(CC[wC + FC], CC[zC + FC]), iC = IC.a, CC[zC + FC] = IC.b, CC[wC + FC] = iC
          }
        }
        if (wC & pC) {
          let wC = vC;
          const cC = vC + IC * (zC - GC);
          for (; wC <= cC; wC += NC) {
            const zC = wC + MC;
            let IC;
            IC = yC ? nF(CC[wC + FC], CC[zC + FC]) : MF(CC[wC + FC], CC[zC + FC]), iC = IC.a, CC[zC + FC] = IC.b, CC[wC + FC] = iC
          }
        }
        GC = pC, pC >>= 1
      }
      return vC
    }

    function iF(CC, FC, zC) {
      for (let IC = 0; IC < zC; ++IC) FC[IC] = CC[FC[IC]]
    }

    function tF(CC) {
      let FC = CC.byteLength;
      const zC = [];
      let IC = 0;
      const wC = new DataView(CC);
      for (; FC > 0;) {
        const CC = wC.getInt8(IC++);
        if (CC < 0) {
          const cC = -CC;
          FC -= cC + 1;
          for (let CC = 0; CC < cC; CC++) zC.push(wC.getUint8(IC++))
        } else {
          const cC = CC;
          FC -= 2;
          const gC = wC.getUint8(IC++);
          for (let CC = 0; CC < cC + 1; CC++) zC.push(gC)
        }
      }
      return zC
    }

    function JF(CC) {
      return new DataView(CC.array.buffer, CC.offset.value, CC.size)
    }

    function fF(CC) {
      const FC = CC.viewer.buffer.slice(CC.offset.value, CC.offset.value + CC.size),
        zC = new Uint8Array(tF(FC)),
        IC = new Uint8Array(zC.length);
      return lC(zC), eC(zC, IC), new DataView(IC.buffer)
    }

    function UF(CC) {
      const FC = CC.array.slice(CC.offset.value, CC.offset.value + CC.size),
        zC = fflate.unzlibSync(FC),
        IC = new Uint8Array(zC.length);
      return lC(zC), eC(zC, IC), new DataView(IC.buffer)
    }

    function SF(CC) {
      const FC = CC.array.slice(CC.offset.value, CC.offset.value + CC.size),
        zC = fflate.unzlibSync(FC),
        IC = CC.lines * CC.channels * CC.width,
        wC = 1 == CC.type ? new Uint16Array(IC) : new Uint32Array(IC);
      let cC = 0,
        gC = 0;
      const yC = new Array(4);
      for (let kC = 0; kC < CC.lines; kC++)
        for (let FC = 0; FC < CC.channels; FC++) {
          let FC = 0;
          switch (CC.type) {
            case 1:
              yC[0] = cC, yC[1] = yC[0] + CC.width, cC = yC[1] + CC.width;
              for (let IC = 0; IC < CC.width; ++IC) {
                FC += zC[yC[0]++] << 8 | zC[yC[1]++], wC[gC] = FC, gC++
              }
              break;
            case 2:
              yC[0] = cC, yC[1] = yC[0] + CC.width, yC[2] = yC[1] + CC.width, cC = yC[2] + CC.width;
              for (let IC = 0; IC < CC.width; ++IC) {
                FC += zC[yC[0]++] << 24 | zC[yC[1]++] << 16 | zC[yC[2]++] << 8, wC[gC] = FC, gC++
              }
          }
        }
      return new DataView(wC.buffer)
    }

    function PF(CC) {
      const FC = CC.viewer,
        zC = {
          value: CC.offset.value
        },
        IC = new Uint16Array(CC.width * CC.scanlineBlockSize * (CC.channels * CC.type)),
        wC = new Uint8Array(nC);
      let cC = 0;
      const gC = new Array(CC.channels);
      for (let GC = 0; GC < CC.channels; GC++) gC[GC] = {}, gC[GC].start = cC, gC[GC].end = gC[GC].start, gC[GC].nx = CC.width, gC[GC].ny = CC.lines, gC[GC].size = CC.type, cC += gC[GC].nx * gC[GC].ny * gC[GC].size;
      const yC = RC(FC, zC),
        kC = RC(FC, zC);
      if (kC >= nC) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (yC <= kC)
        for (let GC = 0; GC < kC - yC + 1; GC++) wC[GC + yC] = HC(FC, zC);
      const vC = new Uint16Array(pC),
        MC = rC(wC, vC),
        NC = aC(FC, zC);
      GF(CC.array, FC, zC, NC, IC, cC);
      for (let GC = 0; GC < CC.channels; ++GC) {
        const CC = gC[GC];
        for (let FC = 0; FC < gC[GC].size; ++FC) NF(IC, CC.start + FC, CC.nx, CC.size, CC.ny, CC.nx * CC.size, MC)
      }
      iF(vC, IC, cC);
      let iC = 0;
      const tC = new Uint8Array(IC.buffer.byteLength);
      for (let pC = 0; pC < CC.lines; pC++)
        for (let FC = 0; FC < CC.channels; FC++) {
          const CC = gC[FC],
            zC = CC.nx * CC.size,
            wC = new Uint8Array(IC.buffer, CC.end * GC, zC * GC);
          tC.set(wC, iC), iC += zC * GC, CC.end += zC
        }
      return new DataView(tC.buffer)
    }
    var WF, VF = zC(44350);
    ! function(CC) {
      CC[CC.Float = 0] = "Float", CC[CC.HalfFloat = 1] = "HalfFloat"
    }(WF || (WF = {}));
    class aF {}
    async function HF(CC, FC, zC, IC) {
      const wC = {
        size: 0,
        viewer: FC,
        array: new Uint8Array(FC.buffer),
        offset: zC,
        width: CC.dataWindow.xMax - CC.dataWindow.xMin + 1,
        height: CC.dataWindow.yMax - CC.dataWindow.yMin + 1,
        channels: CC.channels.length,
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
      switch (CC.compression) {
        case SC.NO_COMPRESSION:
          wC.lines = 1, wC.uncompress = JF;
          break;
        case SC.RLE_COMPRESSION:
          wC.lines = 1, wC.uncompress = fF;
          break;
        case SC.ZIPS_COMPRESSION:
          wC.lines = 1, wC.uncompress = UF, await VF.g.LoadScriptAsync(aF.FFLATEUrl);
          break;
        case SC.ZIP_COMPRESSION:
          wC.lines = 16, wC.uncompress = UF, await VF.g.LoadScriptAsync(aF.FFLATEUrl);
          break;
        case SC.PIZ_COMPRESSION:
          wC.lines = 32, wC.uncompress = PF;
          break;
        case SC.PXR24_COMPRESSION:
          wC.lines = 16, wC.uncompress = SF, await VF.g.LoadScriptAsync(aF.FFLATEUrl);
          break;
        default:
          throw new Error(SC[CC.compression] + " is unsupported")
      }
      wC.scanlineBlockSize = wC.lines;
      const cC = {};
      for (const yC of CC.channels) switch (yC.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          cC[yC.name] = !0, wC.type = yC.pixelType
      }
      let gC = !1;
      if (cC.R && cC.G && cC.B && cC.A) wC.outputChannels = 4, wC.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (cC.R && cC.G && cC.B) gC = !0, wC.outputChannels = 4, wC.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (cC.R && cC.G) wC.outputChannels = 2, wC.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (cC.R) wC.outputChannels = 1, wC.decodeChannels = {
        R: 0
      };
      else {
        if (!cC.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        wC.outputChannels = 1, wC.decodeChannels = {
          Y: 0
        }
      }
      if (1 === wC.type) switch (IC) {
        case WF.Float:
          wC.getter = ZC, wC.inputSize = GC;
          break;
        case WF.HalfFloat:
          wC.getter = RC, wC.inputSize = GC
      } else {
        if (2 !== wC.type) throw new Error("Unsupported pixelType " + wC.type + " for " + CC.compression);
        switch (IC) {
          case WF.Float:
            wC.getter = xC, wC.inputSize = yC;
            break;
          case WF.HalfFloat:
            wC.getter = EC, wC.inputSize = yC
        }
      }
      wC.blockCount = wC.height / wC.scanlineBlockSize;
      for (let yC = 0; yC < wC.blockCount; yC++) bC(FC, zC);
      const kC = wC.width * wC.height * wC.outputChannels;
      switch (IC) {
        case WF.Float:
          wC.byteArray = new Float32Array(kC), wC.textureType = 1, gC && wC.byteArray.fill(1, 0, kC);
          break;
        case WF.HalfFloat:
          wC.byteArray = new Uint16Array(kC), wC.textureType = 2, gC && wC.byteArray.fill(15360, 0, kC);
          break;
        default:
          throw new Error("Unsupported type: " + IC)
      }
      let vC = 0;
      for (const yC of CC.channels) void 0 !== wC.decodeChannels[yC.name] && (wC.channelLineOffsets[yC.name] = vC * wC.width), vC += 2 * yC.pixelType;
      return wC.bytesPerLine = wC.width * vC, wC.outLineWidth = wC.width * wC.outputChannels, "INCREASING_Y" === CC.lineOrder ? wC.scanOrder = CC => CC : wC.scanOrder = CC => wC.height - 1 - CC, 4 == wC.outputChannels ? (wC.format = 5, wC.linearSpace = !0) : (wC.format = 6, wC.linearSpace = !1), wC
    }

    function RF(CC, FC, zC, IC) {
      const wC = {
        value: 0
      };
      for (let cC = 0; cC < CC.height / CC.scanlineBlockSize; cC++) {
        const gC = VC(zC, IC) - FC.dataWindow.yMin;
        CC.size = aC(zC, IC), CC.lines = gC + CC.scanlineBlockSize > CC.height ? CC.height - gC : CC.scanlineBlockSize;
        const yC = CC.size < CC.lines * CC.bytesPerLine && CC.uncompress ? CC.uncompress(CC) : JF(CC);
        IC.value += CC.size;
        for (let zC = 0; zC < CC.scanlineBlockSize; zC++) {
          const IC = cC * CC.scanlineBlockSize,
            gC = zC + CC.scanOrder(IC);
          if (gC >= CC.height) continue;
          const kC = zC * CC.bytesPerLine,
            GC = (CC.height - 1 - gC) * CC.outLineWidth;
          for (let zC = 0; zC < CC.channels; zC++) {
            const IC = FC.channels[zC].name,
              cC = CC.channelLineOffsets[IC],
              gC = CC.decodeChannels[IC];
            if (void 0 !== gC) {
              wC.value = kC + cC;
              for (let FC = 0; FC < CC.width; FC++) {
                const zC = GC + FC * CC.outputChannels + gC;
                CC.byteArray && (CC.byteArray[zC] = CC.getter(yC, wC))
              }
            }
          }
        }
      }
    }
    aF.DefaultOutputType = WF.HalfFloat, aF.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class OF {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(CC, FC, zC, IC, wC) {
        throw ".exr not supported in Cube."
      }
      loadData(CC, FC, zC) {
        const wC = new DataView(CC.buffer),
          cC = {
            value: 0
          },
          gC = jC(wC, cC);
        HF(gC, wC, cC, aF.DefaultOutputType).then((CC => {
          RF(CC, gC, wC, cC);
          const IC = gC.dataWindow.xMax - gC.dataWindow.xMin + 1,
            yC = gC.dataWindow.yMax - gC.dataWindow.yMin + 1;
          zC(IC, yC, FC.generateMipMaps, !1, (() => {
            const zC = FC.AJ();
            FC.format = gC.format, FC.type = CC.textureType, FC.invertY = !1, FC._gammaSpace = !gC.linearSpace, CC.byteArray && zC._uploadDataToTextureDirectly(FC, CC.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((CC => {
          IC.c.Error("Failed to load EXR texture: ", CC)
        }))
      }
    }
    async function bF(CC) {
      const FC = new DataView(CC),
        zC = {
          value: 0
        },
        wC = jC(FC, zC);
      try {
        const CC = await HF(wC, FC, zC, WF.Float);
        return RF(CC, wC, FC, zC), CC.byteArray ? {
          width: wC.dataWindow.xMax - wC.dataWindow.xMin + 1,
          height: wC.dataWindow.yMax - wC.dataWindow.yMin + 1,
          data: new Float32Array(CC.byteArray)
        } : (IC.c.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (cC) {
        IC.c.Error("Failed to load EXR data: ", cC)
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
for (const CC in modules) Object.freeze(modules[CC]);