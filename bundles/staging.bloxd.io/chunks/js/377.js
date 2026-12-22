export const id = 377;
export const ids = [377];
export const modules = {
  55169: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      ReadExrDataAsync: () => yL,
      _ExrTextureLoader: () => uL
    });
    var AI = eI(43305),
      XI = eI(43450),
      aI = eI(43527);
    const KI = 4,
      SI = 4,
      fI = 1,
      GI = 2,
      uI = 8,
      yI = 65536,
      TI = yI >> 3,
      HI = 14,
      vI = 65537,
      cI = 1 << HI,
      JI = cI - 1,
      BI = 59,
      hI = 63,
      pI = 2 + hI - BI;
    var zI, dI;

    function CI(II, LI) {
      const eI = new Uint8Array(II);
      let AI = 0;
      for (; 0 != eI[LI.value + AI];) AI += 1;
      const XI = (new TextDecoder).decode(eI.slice(LI.value, LI.value + AI));
      return LI.value = LI.value + AI + 1, XI
    }

    function wI(II, LI) {
      const eI = II.getInt32(LI.value, !0);
      return LI.value += KI, eI
    }

    function mI(II, LI) {
      const eI = II.getUint32(LI.value, !0);
      return LI.value += KI, eI
    }

    function UI(II, LI) {
      const eI = II.getUint8(LI.value);
      return LI.value += fI, eI
    }

    function sI(II, LI) {
      const eI = II.getUint16(LI.value, !0);
      return LI.value += GI, eI
    }

    function WI(II, LI) {
      const eI = II[LI.value];
      return LI.value += fI, eI
    }

    function FI(II, LI) {
      let eI;
      return eI = "getBigInt64" in DataView.prototype ? Number(II.getBigInt64(LI.value, !0)) : II.getUint32(LI.value + 4, !0) + Number(II.getUint32(LI.value, !0) << 32), LI.value += uI, eI
    }

    function lI(II, LI) {
      const eI = II.getFloat32(LI.value, !0);
      return LI.value += SI, eI
    }

    function nI(II, LI) {
      return (0, aI.b)(sI(II, LI))
    }

    function DI(II, LI) {
      return (0, aI.h)((0, XI.e)(lI(II, LI), -aI.d, aI.d))
    }

    function OI(II, LI, eI, AI) {
      switch (eI) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(II, LI, eI) {
            const AI = (new TextDecoder).decode(new Uint8Array(II).slice(LI.value, LI.value + eI));
            return LI.value = LI.value + eI, AI
          }(II.buffer, LI, AI);
        case "chlist":
          return function(II, LI, eI) {
            const AI = LI.value,
              XI = [];
            for (; LI.value < AI + eI - 1;) {
              const eI = CI(II.buffer, LI),
                AI = wI(II, LI),
                aI = UI(II, LI);
              LI.value += 3;
              const KI = wI(II, LI),
                SI = wI(II, LI);
              XI.push({
                name: eI,
                pixelType: AI,
                pLinear: aI,
                xSampling: KI,
                ySampling: SI
              })
            }
            return LI.value += 1, XI
          }(II, LI, AI);
        case "chromaticities":
          return function(II, LI) {
            return {
              redX: lI(II, LI),
              redY: lI(II, LI),
              greenX: lI(II, LI),
              greenY: lI(II, LI),
              blueX: lI(II, LI),
              blueY: lI(II, LI),
              whiteX: lI(II, LI),
              whiteY: lI(II, LI)
            }
          }(II, LI);
        case "compression":
          return function(II, LI) {
            return UI(II, LI)
          }(II, LI);
        case "box2i":
          return function(II, LI) {
            return {
              xMin: wI(II, LI),
              yMin: wI(II, LI),
              xMax: wI(II, LI),
              yMax: wI(II, LI)
            }
          }(II, LI);
        case "lineOrder":
          return function(II, LI) {
            const eI = UI(II, LI);
            return dI[eI]
          }(II, LI);
        case "float":
          return lI(II, LI);
        case "v2f":
          return function(II, LI) {
            return [lI(II, LI), lI(II, LI)]
          }(II, LI);
        case "v3f":
          return function(II, LI) {
            return [lI(II, LI), lI(II, LI), lI(II, LI)]
          }(II, LI);
        case "int":
          return wI(II, LI);
        case "rational":
          return function(II, LI) {
            return [wI(II, LI), mI(II, LI)]
          }(II, LI);
        case "timecode":
          return function(II, LI) {
            return [mI(II, LI), mI(II, LI)]
          }(II, LI);
        case "preview":
          return LI.value += AI, "skipped";
        default:
          return void(LI.value += AI)
      }
    }

    function MI(II) {
      for (let LI = 1; LI < II.length; LI++) {
        const eI = II[LI - 1] + II[LI] - 128;
        II[LI] = eI
      }
    }

    function NI(II, LI) {
      let eI = 0,
        AI = Math.floor((II.length + 1) / 2),
        XI = 0;
      const aI = II.length - 1;
      for (; !(XI > aI) && (LI[XI++] = II[eI++], !(XI > aI));) LI[XI++] = II[AI++]
    }! function(II) {
      II[II.NO_COMPRESSION = 0] = "NO_COMPRESSION", II[II.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", II[II.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", II[II.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", II[II.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", II[II.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(zI || (zI = {})),
    function(II) {
      II[II.INCREASING_Y = 0] = "INCREASING_Y", II[II.DECREASING_Y = 1] = "DECREASING_Y"
    }(dI || (dI = {}));
    const ZI = 20000630;

    function jI(II, LI) {
      if (II.getUint32(0, !0) != ZI) throw new Error("Incorrect OpenEXR format");
      const eI = II.getUint8(4),
        XI = II.getUint8(5),
        aI = {
          singleTile: !!(2 & XI),
          longName: !!(4 & XI),
          deepFormat: !!(8 & XI),
          multiPart: !!(16 & XI)
        };
      LI.value = 8;
      const KI = {};
      let SI = !0;
      for (; SI;) {
        const eI = CI(II.buffer, LI);
        if (eI) {
          const XI = CI(II.buffer, LI),
            aI = OI(II, LI, XI, mI(II, LI));
          void 0 === aI ? AI.b.Warn(`Unknown header attribute type ${XI}'.`) : KI[eI] = aI
        } else SI = !1
      }
      if (0 != (-5 & XI)) throw new Error("Unsupported file format");
      return {
        version: eI,
        spec: aI,
        ...KI
      }
    }
    const QI = 32768,
      iI = 65535;

    function VI(II, LI, eI, AI, XI) {
      for (; eI < II;) LI = LI << 8 | WI(AI, XI), eI += 8;
      return {
        l: LI >> (eI -= II) & (1 << II) - 1,
        c: LI,
        lc: eI
      }
    }

    function EI(II, LI, eI, AI) {
      return {
        c: II = II << 8 | WI(eI, AI),
        lc: LI += 8
      }
    }

    function xI(II, LI, eI, AI, XI, aI, KI, SI, fI) {
      if (II == LI) {
        if (AI < 8) {
          const II = EI(eI, AI, XI, aI);
          eI = II.c, AI = II.lc
        }
        let II = eI >> (AI -= 8);
        if (II = new Uint8Array([II])[0], SI.value + II > fI) return null;
        const LI = KI[SI.value - 1];
        for (; II-- > 0;) KI[SI.value++] = LI
      } else {
        if (!(SI.value < fI)) return null;
        KI[SI.value++] = II
      }
      return {
        c: eI,
        lc: AI
      }
    }
    const YI = new Array(59);

    function rI(II, LI, eI, AI, XI, aI) {
      const KI = LI;
      let SI = 0,
        fI = 0;
      for (; AI <= XI; AI++) {
        if (KI.value - LI.value > eI) return;
        let GI = VI(6, SI, fI, II, KI);
        const uI = GI.l;
        if (SI = GI.c, fI = GI.lc, aI[AI] = uI, uI == hI) {
          if (KI.value - LI.value > eI) throw new Error("Error in HufUnpackEncTable");
          GI = VI(8, SI, fI, II, KI);
          let uI = GI.l + pI;
          if (SI = GI.c, fI = GI.lc, AI + uI > XI + 1) throw new Error("Error in HufUnpackEncTable");
          for (; uI--;) aI[AI++] = 0;
          AI--
        } else if (uI >= BI) {
          let II = uI - BI + 2;
          if (AI + II > XI + 1) throw new Error("Error in HufUnpackEncTable");
          for (; II--;) aI[AI++] = 0;
          AI--
        }
      }! function(II) {
        for (let eI = 0; eI <= 58; ++eI) YI[eI] = 0;
        for (let eI = 0; eI < vI; ++eI) YI[II[eI]] += 1;
        let LI = 0;
        for (let eI = 58; eI > 0; --eI) {
          const II = LI + YI[eI] >> 1;
          YI[eI] = LI, LI = II
        }
        for (let eI = 0; eI < vI; ++eI) {
          const LI = II[eI];
          LI > 0 && (II[eI] = LI | YI[LI]++ << 6)
        }
      }(aI)
    }

    function RI(II) {
      return 63 & II
    }

    function qI(II) {
      return II >> 6
    }

    function tI(II, LI, eI, AI, XI, aI) {
      const KI = eI.value,
        SI = mI(LI, eI),
        fI = mI(LI, eI);
      eI.value += 4;
      const GI = mI(LI, eI);
      if (eI.value += 4, SI < 0 || SI >= vI || fI < 0 || fI >= vI) throw new Error("Wrong HUF_ENCSIZE");
      const uI = new Array(vI),
        yI = new Array(cI);
      ! function(II) {
        for (let LI = 0; LI < cI; LI++) II[LI] = {}, II[LI].len = 0, II[LI].lit = 0, II[LI].p = null
      }(yI);
      if (rI(II, eI, AI - (eI.value - KI), SI, fI, uI), GI > 8 * (AI - (eI.value - KI))) throw new Error("Wrong hufUncompress");
      ! function(II, LI, eI, AI) {
        for (; LI <= eI; LI++) {
          const eI = qI(II[LI]),
            XI = RI(II[LI]);
          if (eI >> XI) throw new Error("Invalid table entry");
          if (XI > HI) {
            const II = AI[eI >> XI - HI];
            if (II.len) throw new Error("Invalid table entry");
            if (II.lit++, II.p) {
              const LI = II.p;
              II.p = new Array(II.lit);
              for (let eI = 0; eI < II.lit - 1; ++eI) II.p[eI] = LI[eI]
            } else II.p = new Array(1);
            II.p[II.lit - 1] = LI
          } else if (XI) {
            let II = 0;
            for (let aI = 1 << HI - XI; aI > 0; aI--) {
              const aI = AI[(eI << HI - XI) + II];
              if (aI.len || aI.p) throw new Error("Invalid table entry");
              aI.len = XI, aI.lit = LI, II++
            }
          }
        }
      }(uI, SI, fI, yI),
      function(II, LI, eI, AI, XI, aI, KI, SI, fI) {
        let GI = 0,
          uI = 0;
        const yI = KI,
          TI = Math.trunc(AI.value + (XI + 7) / 8);
        for (; AI.value < TI;) {
          let XI = EI(GI, uI, eI, AI);
          for (GI = XI.c, uI = XI.lc; uI >= HI;) {
            const KI = LI[GI >> uI - HI & JI];
            if (KI.len) {
              uI -= KI.len;
              const II = xI(KI.lit, aI, GI, uI, eI, AI, SI, fI, yI);
              II && (GI = II.c, uI = II.lc)
            } else {
              if (!KI.p) throw new Error("hufDecode issues");
              let LI;
              for (LI = 0; LI < KI.lit; LI++) {
                const HI = RI(II[KI.p[LI]]);
                for (; uI < HI && AI.value < TI;) XI = EI(GI, uI, eI, AI), GI = XI.c, uI = XI.lc;
                if (uI >= HI && qI(II[KI.p[LI]]) == (GI >> uI - HI & (1 << HI) - 1)) {
                  uI -= HI;
                  const II = xI(KI.p[LI], aI, GI, uI, eI, AI, SI, fI, yI);
                  II && (GI = II.c, uI = II.lc);
                  break
                }
              }
              if (LI == KI.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const vI = 8 - XI & 7;
        for (GI >>= vI, uI -= vI; uI > 0;) {
          const II = LI[GI << HI - uI & JI];
          if (!II.len) throw new Error("HufDecode issues");
          {
            uI -= II.len;
            const LI = xI(II.lit, aI, GI, uI, eI, AI, SI, fI, yI);
            LI && (GI = LI.c, uI = LI.lc)
          }
        }
      }(uI, yI, II, eI, GI, fI, aI, XI, {
        value: 0
      })
    }

    function gI(II) {
      return 65535 & II
    }

    function PI(II) {
      const LI = gI(II);
      return LI > 32767 ? LI - 65536 : LI
    }

    function bI(II, LI) {
      const eI = PI(II),
        AI = PI(LI),
        XI = eI + (1 & AI) + (AI >> 1);
      return {
        a: XI,
        b: XI - AI
      }
    }

    function kI(II, LI) {
      const eI = gI(II),
        AI = gI(LI),
        XI = eI - (AI >> 1) & iI;
      return {
        a: AI + XI - QI & iI,
        b: XI
      }
    }

    function oI(II, LI, eI, AI, XI, aI, KI) {
      const SI = KI < 16384,
        fI = eI > XI ? XI : eI;
      let GI, uI, yI = 1;
      for (; yI <= fI;) yI <<= 1;
      for (yI >>= 1, GI = yI, yI >>= 1; yI >= 1;) {
        uI = 0;
        const KI = uI + aI * (XI - GI),
          fI = aI * yI,
          TI = aI * GI,
          HI = AI * yI,
          vI = AI * GI;
        let cI, JI, BI, hI;
        for (; uI <= KI; uI += TI) {
          let XI = uI;
          const aI = uI + AI * (eI - GI);
          for (; XI <= aI; XI += vI) {
            const eI = XI + HI,
              AI = XI + fI,
              aI = AI + HI;
            if (SI) {
              let KI = bI(II[XI + LI], II[AI + LI]);
              cI = KI.a, BI = KI.b, KI = bI(II[eI + LI], II[aI + LI]), JI = KI.a, hI = KI.b, KI = bI(cI, JI), II[XI + LI] = KI.a, II[eI + LI] = KI.b, KI = bI(BI, hI), II[AI + LI] = KI.a, II[aI + LI] = KI.b
            } else {
              let KI = kI(II[XI + LI], II[AI + LI]);
              cI = KI.a, BI = KI.b, KI = kI(II[eI + LI], II[aI + LI]), JI = KI.a, hI = KI.b, KI = kI(cI, JI), II[XI + LI] = KI.a, II[eI + LI] = KI.b, KI = kI(BI, hI), II[AI + LI] = KI.a, II[aI + LI] = KI.b
            }
          }
          if (eI & yI) {
            const eI = XI + fI;
            let AI;
            AI = SI ? bI(II[XI + LI], II[eI + LI]) : kI(II[XI + LI], II[eI + LI]), cI = AI.a, II[eI + LI] = AI.b, II[XI + LI] = cI
          }
        }
        if (XI & yI) {
          let XI = uI;
          const aI = uI + AI * (eI - GI);
          for (; XI <= aI; XI += vI) {
            const eI = XI + HI;
            let AI;
            AI = SI ? bI(II[XI + LI], II[eI + LI]) : kI(II[XI + LI], II[eI + LI]), cI = AI.a, II[eI + LI] = AI.b, II[XI + LI] = cI
          }
        }
        GI = yI, yI >>= 1
      }
      return uI
    }

    function IL(II) {
      return new DataView(II.array.buffer, II.offset.value, II.size)
    }

    function LL(II) {
      const LI = II.viewer.buffer.slice(II.offset.value, II.offset.value + II.size),
        eI = new Uint8Array(function(II) {
          let LI = II.byteLength;
          const eI = [];
          let AI = 0;
          const XI = new DataView(II);
          for (; LI > 0;) {
            const II = XI.getInt8(AI++);
            if (II < 0) {
              const aI = -II;
              LI -= aI + 1;
              for (let II = 0; II < aI; II++) eI.push(XI.getUint8(AI++))
            } else {
              const aI = II;
              LI -= 2;
              const KI = XI.getUint8(AI++);
              for (let II = 0; II < aI + 1; II++) eI.push(KI)
            }
          }
          return eI
        }(LI)),
        AI = new Uint8Array(eI.length);
      return MI(eI), NI(eI, AI), new DataView(AI.buffer)
    }

    function eL(II) {
      const LI = II.array.slice(II.offset.value, II.offset.value + II.size),
        eI = fflate.unzlibSync(LI),
        AI = new Uint8Array(eI.length);
      return MI(eI), NI(eI, AI), new DataView(AI.buffer)
    }

    function AL(II) {
      const LI = II.array.slice(II.offset.value, II.offset.value + II.size),
        eI = fflate.unzlibSync(LI),
        AI = II.lines * II.channels * II.width,
        XI = 1 == II.type ? new Uint16Array(AI) : new Uint32Array(AI);
      let aI = 0,
        KI = 0;
      const SI = new Array(4);
      for (let fI = 0; fI < II.lines; fI++)
        for (let LI = 0; LI < II.channels; LI++) {
          let LI = 0;
          switch (II.type) {
            case 1:
              SI[0] = aI, SI[1] = SI[0] + II.width, aI = SI[1] + II.width;
              for (let AI = 0; AI < II.width; ++AI) {
                LI += eI[SI[0]++] << 8 | eI[SI[1]++], XI[KI] = LI, KI++
              }
              break;
            case 2:
              SI[0] = aI, SI[1] = SI[0] + II.width, SI[2] = SI[1] + II.width, aI = SI[2] + II.width;
              for (let AI = 0; AI < II.width; ++AI) {
                LI += eI[SI[0]++] << 24 | eI[SI[1]++] << 16 | eI[SI[2]++] << 8, XI[KI] = LI, KI++
              }
          }
        }
      return new DataView(XI.buffer)
    }

    function XL(II) {
      const LI = II.viewer,
        eI = {
          value: II.offset.value
        },
        AI = new Uint16Array(II.width * II.scanlineBlockSize * (II.channels * II.type)),
        XI = new Uint8Array(TI);
      let aI = 0;
      const KI = new Array(II.channels);
      for (let GI = 0; GI < II.channels; GI++) KI[GI] = {}, KI[GI].start = aI, KI[GI].end = KI[GI].start, KI[GI].nx = II.width, KI[GI].ny = II.lines, KI[GI].size = II.type, aI += KI[GI].nx * KI[GI].ny * KI[GI].size;
      const SI = sI(LI, eI),
        fI = sI(LI, eI);
      if (fI >= TI) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (SI <= fI)
        for (let GI = 0; GI < fI - SI + 1; GI++) XI[GI + SI] = UI(LI, eI);
      const uI = new Uint16Array(yI),
        HI = function(II, LI) {
          let eI = 0;
          for (let XI = 0; XI < yI; ++XI)(0 == XI || II[XI >> 3] & 1 << (7 & XI)) && (LI[eI++] = XI);
          const AI = eI - 1;
          for (; eI < yI;) LI[eI++] = 0;
          return AI
        }(XI, uI),
        vI = mI(LI, eI);
      tI(II.array, LI, eI, vI, AI, aI);
      for (let GI = 0; GI < II.channels; ++GI) {
        const II = KI[GI];
        for (let LI = 0; LI < KI[GI].size; ++LI) oI(AI, II.start + LI, II.nx, II.size, II.ny, II.nx * II.size, HI)
      }! function(II, LI, eI) {
        for (let AI = 0; AI < eI; ++AI) LI[AI] = II[LI[AI]]
      }(uI, AI, aI);
      let cI = 0;
      const JI = new Uint8Array(AI.buffer.byteLength);
      for (let yI = 0; yI < II.lines; yI++)
        for (let LI = 0; LI < II.channels; LI++) {
          const II = KI[LI],
            eI = II.nx * II.size,
            XI = new Uint8Array(AI.buffer, II.end * GI, eI * GI);
          JI.set(XI, cI), cI += eI * GI, II.end += eI
        }
      return new DataView(JI.buffer)
    }
    var aL, KL = eI(43543);
    ! function(II) {
      II[II.Float = 0] = "Float", II[II.HalfFloat = 1] = "HalfFloat"
    }(aL || (aL = {}));
    class SL {}
    async function fL(II, LI, eI, AI) {
      const XI = {
        size: 0,
        viewer: LI,
        array: new Uint8Array(LI.buffer),
        offset: eI,
        width: II.dataWindow.xMax - II.dataWindow.xMin + 1,
        height: II.dataWindow.yMax - II.dataWindow.yMin + 1,
        channels: II.channels.length,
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
      switch (II.compression) {
        case zI.NO_COMPRESSION:
          XI.lines = 1, XI.uncompress = IL;
          break;
        case zI.RLE_COMPRESSION:
          XI.lines = 1, XI.uncompress = LL;
          break;
        case zI.ZIPS_COMPRESSION:
          XI.lines = 1, XI.uncompress = eL, await KL.i.LoadScriptAsync(SL.FFLATEUrl);
          break;
        case zI.ZIP_COMPRESSION:
          XI.lines = 16, XI.uncompress = eL, await KL.i.LoadScriptAsync(SL.FFLATEUrl);
          break;
        case zI.PIZ_COMPRESSION:
          XI.lines = 32, XI.uncompress = XL;
          break;
        case zI.PXR24_COMPRESSION:
          XI.lines = 16, XI.uncompress = AL, await KL.i.LoadScriptAsync(SL.FFLATEUrl);
          break;
        default:
          throw new Error(zI[II.compression] + " is unsupported")
      }
      XI.scanlineBlockSize = XI.lines;
      const aI = {};
      for (const SI of II.channels) switch (SI.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          aI[SI.name] = !0, XI.type = SI.pixelType
      }
      let KI = !1;
      if (aI.R && aI.G && aI.B && aI.A) XI.outputChannels = 4, XI.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (aI.R && aI.G && aI.B) KI = !0, XI.outputChannels = 4, XI.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (aI.R && aI.G) XI.outputChannels = 2, XI.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (aI.R) XI.outputChannels = 1, XI.decodeChannels = {
        R: 0
      };
      else {
        if (!aI.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        XI.outputChannels = 1, XI.decodeChannels = {
          Y: 0
        }
      }
      if (1 === XI.type) switch (AI) {
        case aL.Float:
          XI.getter = nI, XI.inputSize = GI;
          break;
        case aL.HalfFloat:
          XI.getter = sI, XI.inputSize = GI
      } else {
        if (2 !== XI.type) throw new Error("Unsupported pixelType " + XI.type + " for " + II.compression);
        switch (AI) {
          case aL.Float:
            XI.getter = lI, XI.inputSize = SI;
            break;
          case aL.HalfFloat:
            XI.getter = DI, XI.inputSize = SI
        }
      }
      XI.blockCount = XI.height / XI.scanlineBlockSize;
      for (let SI = 0; SI < XI.blockCount; SI++) FI(LI, eI);
      const fI = XI.width * XI.height * XI.outputChannels;
      switch (AI) {
        case aL.Float:
          XI.byteArray = new Float32Array(fI), XI.textureType = 1, KI && XI.byteArray.fill(1, 0, fI);
          break;
        case aL.HalfFloat:
          XI.byteArray = new Uint16Array(fI), XI.textureType = 2, KI && XI.byteArray.fill(15360, 0, fI);
          break;
        default:
          throw new Error("Unsupported type: " + AI)
      }
      let uI = 0;
      for (const SI of II.channels) void 0 !== XI.decodeChannels[SI.name] && (XI.channelLineOffsets[SI.name] = uI * XI.width), uI += 2 * SI.pixelType;
      return XI.bytesPerLine = XI.width * uI, XI.outLineWidth = XI.width * XI.outputChannels, "INCREASING_Y" === II.lineOrder ? XI.scanOrder = II => II : XI.scanOrder = II => XI.height - 1 - II, 4 == XI.outputChannels ? (XI.format = 5, XI.linearSpace = !0) : (XI.format = 6, XI.linearSpace = !1), XI
    }

    function GL(II, LI, eI, AI) {
      const XI = {
        value: 0
      };
      for (let aI = 0; aI < II.height / II.scanlineBlockSize; aI++) {
        const KI = wI(eI, AI) - LI.dataWindow.yMin;
        II.size = mI(eI, AI), II.lines = KI + II.scanlineBlockSize > II.height ? II.height - KI : II.scanlineBlockSize;
        const SI = II.size < II.lines * II.bytesPerLine && II.uncompress ? II.uncompress(II) : IL(II);
        AI.value += II.size;
        for (let eI = 0; eI < II.scanlineBlockSize; eI++) {
          const AI = aI * II.scanlineBlockSize,
            KI = eI + II.scanOrder(AI);
          if (KI >= II.height) continue;
          const fI = eI * II.bytesPerLine,
            GI = (II.height - 1 - KI) * II.outLineWidth;
          for (let eI = 0; eI < II.channels; eI++) {
            const AI = LI.channels[eI].name,
              aI = II.channelLineOffsets[AI],
              KI = II.decodeChannels[AI];
            if (void 0 !== KI) {
              XI.value = fI + aI;
              for (let LI = 0; LI < II.width; LI++) {
                const eI = GI + LI * II.outputChannels + KI;
                II.byteArray && (II.byteArray[eI] = II.getter(SI, XI))
              }
            }
          }
        }
      }
    }
    SL.DefaultOutputType = aL.HalfFloat, SL.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class uL {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(II, LI, eI, AI, XI) {
        throw ".exr not supported in Cube."
      }
      loadData(II, LI, eI) {
        const XI = new DataView(II.buffer),
          aI = {
            value: 0
          },
          KI = jI(XI, aI);
        fL(KI, XI, aI, SL.DefaultOutputType).then((II => {
          GL(II, KI, XI, aI);
          const AI = KI.dataWindow.xMax - KI.dataWindow.xMin + 1,
            SI = KI.dataWindow.yMax - KI.dataWindow.yMin + 1;
          eI(AI, SI, LI.generateMipMaps, !1, (() => {
            const eI = LI.RJ();
            LI.format = KI.format, LI.type = II.textureType, LI.invertY = !1, LI._gammaSpace = !KI.linearSpace, II.byteArray && eI._uploadDataToTextureDirectly(LI, II.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((II => {
          AI.b.Error("Failed to load EXR texture: ", II)
        }))
      }
    }
    async function yL(II) {
      const LI = new DataView(II),
        eI = {
          value: 0
        },
        XI = jI(LI, eI);
      try {
        const II = await fL(XI, LI, eI, aL.Float);
        return GL(II, XI, LI, eI), II.byteArray ? {
          width: XI.dataWindow.xMax - XI.dataWindow.xMin + 1,
          height: XI.dataWindow.yMax - XI.dataWindow.yMin + 1,
          data: new Float32Array(II.byteArray)
        } : (AI.b.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (aI) {
        AI.b.Error("Failed to load EXR data: ", aI)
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
for (const II in modules) Object.freeze(modules[II]);