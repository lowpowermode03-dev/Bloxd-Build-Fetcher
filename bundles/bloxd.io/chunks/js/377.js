export const id = 377;
export const ids = [377];
export const modules = {
  55073: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      ReadExrDataAsync: () => rL,
      _ExrTextureLoader: () => NL
    });
    var EF = yF(43426),
      VF = yF(43583),
      UF = yF(43665);
    const ZF = 4,
      pF = 4,
      uF = 1,
      HF = 2,
      NF = 8,
      rF = 65536,
      AF = rF >> 3,
      CF = 14,
      JF = 65537,
      GF = 1 << CF,
      eF = GF - 1,
      bF = 59,
      vF = 63,
      QF = 2 + vF - bF;
    var MF, wF;

    function aF(FF, LF) {
      const yF = new Uint8Array(FF);
      let EF = 0;
      for (; 0 != yF[LF.value + EF];) EF += 1;
      const VF = (new TextDecoder).decode(yF.slice(LF.value, LF.value + EF));
      return LF.value = LF.value + EF + 1, VF
    }

    function RF(FF, LF) {
      const yF = FF.getInt32(LF.value, !0);
      return LF.value += ZF, yF
    }

    function qF(FF, LF) {
      const yF = FF.getUint32(LF.value, !0);
      return LF.value += ZF, yF
    }

    function gF(FF, LF) {
      const yF = FF.getUint8(LF.value);
      return LF.value += uF, yF
    }

    function fF(FF, LF) {
      const yF = FF.getUint16(LF.value, !0);
      return LF.value += HF, yF
    }

    function tF(FF, LF) {
      const yF = FF[LF.value];
      return LF.value += uF, yF
    }

    function XF(FF, LF) {
      let yF;
      return yF = "getBigInt64" in DataView.prototype ? Number(FF.getBigInt64(LF.value, !0)) : FF.getUint32(LF.value + 4, !0) + Number(FF.getUint32(LF.value, !0) << 32), LF.value += NF, yF
    }

    function kF(FF, LF) {
      const yF = FF.getFloat32(LF.value, !0);
      return LF.value += pF, yF
    }

    function PF(FF, LF) {
      return (0, UF.c)(fF(FF, LF))
    }

    function nF(FF, LF) {
      return (0, UF.h)((0, VF.c)(kF(FF, LF), -UF.f, UF.f))
    }

    function IF(FF, LF, yF, EF) {
      switch (yF) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(FF, LF, yF) {
            const EF = (new TextDecoder).decode(new Uint8Array(FF).slice(LF.value, LF.value + yF));
            return LF.value = LF.value + yF, EF
          }(FF.buffer, LF, EF);
        case "chlist":
          return function(FF, LF, yF) {
            const EF = LF.value,
              VF = [];
            for (; LF.value < EF + yF - 1;) {
              const yF = aF(FF.buffer, LF),
                EF = RF(FF, LF),
                UF = gF(FF, LF);
              LF.value += 3;
              const ZF = RF(FF, LF),
                pF = RF(FF, LF);
              VF.push({
                name: yF,
                pixelType: EF,
                pLinear: UF,
                xSampling: ZF,
                ySampling: pF
              })
            }
            return LF.value += 1, VF
          }(FF, LF, EF);
        case "chromaticities":
          return function(FF, LF) {
            return {
              redX: kF(FF, LF),
              redY: kF(FF, LF),
              greenX: kF(FF, LF),
              greenY: kF(FF, LF),
              blueX: kF(FF, LF),
              blueY: kF(FF, LF),
              whiteX: kF(FF, LF),
              whiteY: kF(FF, LF)
            }
          }(FF, LF);
        case "compression":
          return function(FF, LF) {
            return gF(FF, LF)
          }(FF, LF);
        case "box2i":
          return function(FF, LF) {
            return {
              xMin: RF(FF, LF),
              yMin: RF(FF, LF),
              xMax: RF(FF, LF),
              yMax: RF(FF, LF)
            }
          }(FF, LF);
        case "lineOrder":
          return function(FF, LF) {
            const yF = gF(FF, LF);
            return wF[yF]
          }(FF, LF);
        case "float":
          return kF(FF, LF);
        case "v2f":
          return function(FF, LF) {
            return [kF(FF, LF), kF(FF, LF)]
          }(FF, LF);
        case "v3f":
          return function(FF, LF) {
            return [kF(FF, LF), kF(FF, LF), kF(FF, LF)]
          }(FF, LF);
        case "int":
          return RF(FF, LF);
        case "rational":
          return function(FF, LF) {
            return [RF(FF, LF), qF(FF, LF)]
          }(FF, LF);
        case "timecode":
          return function(FF, LF) {
            return [qF(FF, LF), qF(FF, LF)]
          }(FF, LF);
        case "preview":
          return LF.value += EF, "skipped";
        default:
          return void(LF.value += EF)
      }
    }

    function DF(FF) {
      for (let LF = 1; LF < FF.length; LF++) {
        const yF = FF[LF - 1] + FF[LF] - 128;
        FF[LF] = yF
      }
    }

    function WF(FF, LF) {
      let yF = 0,
        EF = Math.floor((FF.length + 1) / 2),
        VF = 0;
      const UF = FF.length - 1;
      for (; !(VF > UF) && (LF[VF++] = FF[yF++], !(VF > UF));) LF[VF++] = FF[EF++]
    }! function(FF) {
      FF[FF.NO_COMPRESSION = 0] = "NO_COMPRESSION", FF[FF.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", FF[FF.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", FF[FF.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", FF[FF.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", FF[FF.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(MF || (MF = {})),
    function(FF) {
      FF[FF.INCREASING_Y = 0] = "INCREASING_Y", FF[FF.DECREASING_Y = 1] = "DECREASING_Y"
    }(wF || (wF = {}));
    const KF = 20000630;

    function cF(FF, LF) {
      if (FF.getUint32(0, !0) != KF) throw new Error("Incorrect OpenEXR format");
      const yF = FF.getUint8(4),
        VF = FF.getUint8(5),
        UF = {
          singleTile: !!(2 & VF),
          longName: !!(4 & VF),
          deepFormat: !!(8 & VF),
          multiPart: !!(16 & VF)
        };
      LF.value = 8;
      const ZF = {};
      let pF = !0;
      for (; pF;) {
        const yF = aF(FF.buffer, LF);
        if (yF) {
          const VF = aF(FF.buffer, LF),
            UF = IF(FF, LF, VF, qF(FF, LF));
          void 0 === UF ? EF.b.Warn(`Unknown header attribute type ${VF}'.`) : ZF[yF] = UF
        } else pF = !1
      }
      if (0 != (-5 & VF)) throw new Error("Unsupported file format");
      return {
        version: yF,
        spec: UF,
        ...ZF
      }
    }
    const mF = 32768,
      hF = 65535;

    function zF(FF, LF, yF, EF, VF) {
      for (; yF < FF;) LF = LF << 8 | tF(EF, VF), yF += 8;
      return {
        l: LF >> (yF -= FF) & (1 << FF) - 1,
        c: LF,
        lc: yF
      }
    }

    function BF(FF, LF, yF, EF) {
      return {
        c: FF = FF << 8 | tF(yF, EF),
        lc: LF += 8
      }
    }

    function oF(FF, LF, yF, EF, VF, UF, ZF, pF, uF) {
      if (FF == LF) {
        if (EF < 8) {
          const FF = BF(yF, EF, VF, UF);
          yF = FF.c, EF = FF.lc
        }
        let FF = yF >> (EF -= 8);
        if (FF = new Uint8Array([FF])[0], pF.value + FF > uF) return null;
        const LF = ZF[pF.value - 1];
        for (; FF-- > 0;) ZF[pF.value++] = LF
      } else {
        if (!(pF.value < uF)) return null;
        ZF[pF.value++] = FF
      }
      return {
        c: yF,
        lc: EF
      }
    }
    const sF = new Array(59);

    function SF(FF, LF, yF, EF, VF, UF) {
      const ZF = LF;
      let pF = 0,
        uF = 0;
      for (; EF <= VF; EF++) {
        if (ZF.value - LF.value > yF) return;
        let HF = zF(6, pF, uF, FF, ZF);
        const NF = HF.l;
        if (pF = HF.c, uF = HF.lc, UF[EF] = NF, NF == vF) {
          if (ZF.value - LF.value > yF) throw new Error("Error in HufUnpackEncTable");
          HF = zF(8, pF, uF, FF, ZF);
          let NF = HF.l + QF;
          if (pF = HF.c, uF = HF.lc, EF + NF > VF + 1) throw new Error("Error in HufUnpackEncTable");
          for (; NF--;) UF[EF++] = 0;
          EF--
        } else if (NF >= bF) {
          let FF = NF - bF + 2;
          if (EF + FF > VF + 1) throw new Error("Error in HufUnpackEncTable");
          for (; FF--;) UF[EF++] = 0;
          EF--
        }
      }! function(FF) {
        for (let yF = 0; yF <= 58; ++yF) sF[yF] = 0;
        for (let yF = 0; yF < JF; ++yF) sF[FF[yF]] += 1;
        let LF = 0;
        for (let yF = 58; yF > 0; --yF) {
          const FF = LF + sF[yF] >> 1;
          sF[yF] = LF, LF = FF
        }
        for (let yF = 0; yF < JF; ++yF) {
          const LF = FF[yF];
          LF > 0 && (FF[yF] = LF | sF[LF]++ << 6)
        }
      }(UF)
    }

    function lF(FF) {
      return 63 & FF
    }

    function OF(FF) {
      return FF >> 6
    }

    function jF(FF, LF, yF, EF, VF, UF) {
      const ZF = yF.value,
        pF = qF(LF, yF),
        uF = qF(LF, yF);
      yF.value += 4;
      const HF = qF(LF, yF);
      if (yF.value += 4, pF < 0 || pF >= JF || uF < 0 || uF >= JF) throw new Error("Wrong HUF_ENCSIZE");
      const NF = new Array(JF),
        rF = new Array(GF);
      ! function(FF) {
        for (let LF = 0; LF < GF; LF++) FF[LF] = {}, FF[LF].len = 0, FF[LF].lit = 0, FF[LF].p = null
      }(rF);
      if (SF(FF, yF, EF - (yF.value - ZF), pF, uF, NF), HF > 8 * (EF - (yF.value - ZF))) throw new Error("Wrong hufUncompress");
      ! function(FF, LF, yF, EF) {
        for (; LF <= yF; LF++) {
          const yF = OF(FF[LF]),
            VF = lF(FF[LF]);
          if (yF >> VF) throw new Error("Invalid table entry");
          if (VF > CF) {
            const FF = EF[yF >> VF - CF];
            if (FF.len) throw new Error("Invalid table entry");
            if (FF.lit++, FF.p) {
              const LF = FF.p;
              FF.p = new Array(FF.lit);
              for (let yF = 0; yF < FF.lit - 1; ++yF) FF.p[yF] = LF[yF]
            } else FF.p = new Array(1);
            FF.p[FF.lit - 1] = LF
          } else if (VF) {
            let FF = 0;
            for (let UF = 1 << CF - VF; UF > 0; UF--) {
              const UF = EF[(yF << CF - VF) + FF];
              if (UF.len || UF.p) throw new Error("Invalid table entry");
              UF.len = VF, UF.lit = LF, FF++
            }
          }
        }
      }(NF, pF, uF, rF),
      function(FF, LF, yF, EF, VF, UF, ZF, pF, uF) {
        let HF = 0,
          NF = 0;
        const rF = ZF,
          AF = Math.trunc(EF.value + (VF + 7) / 8);
        for (; EF.value < AF;) {
          let VF = BF(HF, NF, yF, EF);
          for (HF = VF.c, NF = VF.lc; NF >= CF;) {
            const ZF = LF[HF >> NF - CF & eF];
            if (ZF.len) {
              NF -= ZF.len;
              const FF = oF(ZF.lit, UF, HF, NF, yF, EF, pF, uF, rF);
              FF && (HF = FF.c, NF = FF.lc)
            } else {
              if (!ZF.p) throw new Error("hufDecode issues");
              let LF;
              for (LF = 0; LF < ZF.lit; LF++) {
                const CF = lF(FF[ZF.p[LF]]);
                for (; NF < CF && EF.value < AF;) VF = BF(HF, NF, yF, EF), HF = VF.c, NF = VF.lc;
                if (NF >= CF && OF(FF[ZF.p[LF]]) == (HF >> NF - CF & (1 << CF) - 1)) {
                  NF -= CF;
                  const FF = oF(ZF.p[LF], UF, HF, NF, yF, EF, pF, uF, rF);
                  FF && (HF = FF.c, NF = FF.lc);
                  break
                }
              }
              if (LF == ZF.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const JF = 8 - VF & 7;
        for (HF >>= JF, NF -= JF; NF > 0;) {
          const FF = LF[HF << CF - NF & eF];
          if (!FF.len) throw new Error("HufDecode issues");
          {
            NF -= FF.len;
            const LF = oF(FF.lit, UF, HF, NF, yF, EF, pF, uF, rF);
            LF && (HF = LF.c, NF = LF.lc)
          }
        }
      }(NF, rF, FF, yF, HF, uF, UF, VF, {
        value: 0
      })
    }

    function YF(FF) {
      return 65535 & FF
    }

    function xF(FF) {
      const LF = YF(FF);
      return LF > 32767 ? LF - 65536 : LF
    }

    function TF(FF, LF) {
      const yF = xF(FF),
        EF = xF(LF),
        VF = yF + (1 & EF) + (EF >> 1);
      return {
        a: VF,
        b: VF - EF
      }
    }

    function iF(FF, LF) {
      const yF = YF(FF),
        EF = YF(LF),
        VF = yF - (EF >> 1) & hF;
      return {
        a: EF + VF - mF & hF,
        b: VF
      }
    }

    function dF(FF, LF, yF, EF, VF, UF, ZF) {
      const pF = ZF < 16384,
        uF = yF > VF ? VF : yF;
      let HF, NF, rF = 1;
      for (; rF <= uF;) rF <<= 1;
      for (rF >>= 1, HF = rF, rF >>= 1; rF >= 1;) {
        NF = 0;
        const ZF = NF + UF * (VF - HF),
          uF = UF * rF,
          AF = UF * HF,
          CF = EF * rF,
          JF = EF * HF;
        let GF, eF, bF, vF;
        for (; NF <= ZF; NF += AF) {
          let VF = NF;
          const UF = NF + EF * (yF - HF);
          for (; VF <= UF; VF += JF) {
            const yF = VF + CF,
              EF = VF + uF,
              UF = EF + CF;
            if (pF) {
              let ZF = TF(FF[VF + LF], FF[EF + LF]);
              GF = ZF.a, bF = ZF.b, ZF = TF(FF[yF + LF], FF[UF + LF]), eF = ZF.a, vF = ZF.b, ZF = TF(GF, eF), FF[VF + LF] = ZF.a, FF[yF + LF] = ZF.b, ZF = TF(bF, vF), FF[EF + LF] = ZF.a, FF[UF + LF] = ZF.b
            } else {
              let ZF = iF(FF[VF + LF], FF[EF + LF]);
              GF = ZF.a, bF = ZF.b, ZF = iF(FF[yF + LF], FF[UF + LF]), eF = ZF.a, vF = ZF.b, ZF = iF(GF, eF), FF[VF + LF] = ZF.a, FF[yF + LF] = ZF.b, ZF = iF(bF, vF), FF[EF + LF] = ZF.a, FF[UF + LF] = ZF.b
            }
          }
          if (yF & rF) {
            const yF = VF + uF;
            let EF;
            EF = pF ? TF(FF[VF + LF], FF[yF + LF]) : iF(FF[VF + LF], FF[yF + LF]), GF = EF.a, FF[yF + LF] = EF.b, FF[VF + LF] = GF
          }
        }
        if (VF & rF) {
          let VF = NF;
          const UF = NF + EF * (yF - HF);
          for (; VF <= UF; VF += JF) {
            const yF = VF + CF;
            let EF;
            EF = pF ? TF(FF[VF + LF], FF[yF + LF]) : iF(FF[VF + LF], FF[yF + LF]), GF = EF.a, FF[yF + LF] = EF.b, FF[VF + LF] = GF
          }
        }
        HF = rF, rF >>= 1
      }
      return NF
    }

    function FL(FF) {
      return new DataView(FF.array.buffer, FF.offset.value, FF.size)
    }

    function LL(FF) {
      const LF = FF.viewer.buffer.slice(FF.offset.value, FF.offset.value + FF.size),
        yF = new Uint8Array(function(FF) {
          let LF = FF.byteLength;
          const yF = [];
          let EF = 0;
          const VF = new DataView(FF);
          for (; LF > 0;) {
            const FF = VF.getInt8(EF++);
            if (FF < 0) {
              const UF = -FF;
              LF -= UF + 1;
              for (let FF = 0; FF < UF; FF++) yF.push(VF.getUint8(EF++))
            } else {
              const UF = FF;
              LF -= 2;
              const ZF = VF.getUint8(EF++);
              for (let FF = 0; FF < UF + 1; FF++) yF.push(ZF)
            }
          }
          return yF
        }(LF)),
        EF = new Uint8Array(yF.length);
      return DF(yF), WF(yF, EF), new DataView(EF.buffer)
    }

    function yL(FF) {
      const LF = FF.array.slice(FF.offset.value, FF.offset.value + FF.size),
        yF = fflate.unzlibSync(LF),
        EF = new Uint8Array(yF.length);
      return DF(yF), WF(yF, EF), new DataView(EF.buffer)
    }

    function EL(FF) {
      const LF = FF.array.slice(FF.offset.value, FF.offset.value + FF.size),
        yF = fflate.unzlibSync(LF),
        EF = FF.lines * FF.channels * FF.width,
        VF = 1 == FF.type ? new Uint16Array(EF) : new Uint32Array(EF);
      let UF = 0,
        ZF = 0;
      const pF = new Array(4);
      for (let uF = 0; uF < FF.lines; uF++)
        for (let LF = 0; LF < FF.channels; LF++) {
          let LF = 0;
          switch (FF.type) {
            case 1:
              pF[0] = UF, pF[1] = pF[0] + FF.width, UF = pF[1] + FF.width;
              for (let EF = 0; EF < FF.width; ++EF) {
                LF += yF[pF[0]++] << 8 | yF[pF[1]++], VF[ZF] = LF, ZF++
              }
              break;
            case 2:
              pF[0] = UF, pF[1] = pF[0] + FF.width, pF[2] = pF[1] + FF.width, UF = pF[2] + FF.width;
              for (let EF = 0; EF < FF.width; ++EF) {
                LF += yF[pF[0]++] << 24 | yF[pF[1]++] << 16 | yF[pF[2]++] << 8, VF[ZF] = LF, ZF++
              }
          }
        }
      return new DataView(VF.buffer)
    }

    function VL(FF) {
      const LF = FF.viewer,
        yF = {
          value: FF.offset.value
        },
        EF = new Uint16Array(FF.width * FF.scanlineBlockSize * (FF.channels * FF.type)),
        VF = new Uint8Array(AF);
      let UF = 0;
      const ZF = new Array(FF.channels);
      for (let HF = 0; HF < FF.channels; HF++) ZF[HF] = {}, ZF[HF].start = UF, ZF[HF].end = ZF[HF].start, ZF[HF].nx = FF.width, ZF[HF].ny = FF.lines, ZF[HF].size = FF.type, UF += ZF[HF].nx * ZF[HF].ny * ZF[HF].size;
      const pF = fF(LF, yF),
        uF = fF(LF, yF);
      if (uF >= AF) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (pF <= uF)
        for (let HF = 0; HF < uF - pF + 1; HF++) VF[HF + pF] = gF(LF, yF);
      const NF = new Uint16Array(rF),
        CF = function(FF, LF) {
          let yF = 0;
          for (let VF = 0; VF < rF; ++VF)(0 == VF || FF[VF >> 3] & 1 << (7 & VF)) && (LF[yF++] = VF);
          const EF = yF - 1;
          for (; yF < rF;) LF[yF++] = 0;
          return EF
        }(VF, NF),
        JF = qF(LF, yF);
      jF(FF.array, LF, yF, JF, EF, UF);
      for (let HF = 0; HF < FF.channels; ++HF) {
        const FF = ZF[HF];
        for (let LF = 0; LF < ZF[HF].size; ++LF) dF(EF, FF.start + LF, FF.nx, FF.size, FF.ny, FF.nx * FF.size, CF)
      }! function(FF, LF, yF) {
        for (let EF = 0; EF < yF; ++EF) LF[EF] = FF[LF[EF]]
      }(NF, EF, UF);
      let GF = 0;
      const eF = new Uint8Array(EF.buffer.byteLength);
      for (let rF = 0; rF < FF.lines; rF++)
        for (let LF = 0; LF < FF.channels; LF++) {
          const FF = ZF[LF],
            yF = FF.nx * FF.size,
            VF = new Uint8Array(EF.buffer, FF.end * HF, yF * HF);
          eF.set(VF, GF), GF += yF * HF, FF.end += yF
        }
      return new DataView(eF.buffer)
    }
    var UL, ZL = yF(43680);
    ! function(FF) {
      FF[FF.Float = 0] = "Float", FF[FF.HalfFloat = 1] = "HalfFloat"
    }(UL || (UL = {}));
    class pL {}
    async function uL(FF, LF, yF, EF) {
      const VF = {
        size: 0,
        viewer: LF,
        array: new Uint8Array(LF.buffer),
        offset: yF,
        width: FF.dataWindow.xMax - FF.dataWindow.xMin + 1,
        height: FF.dataWindow.yMax - FF.dataWindow.yMin + 1,
        channels: FF.channels.length,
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
      switch (FF.compression) {
        case MF.NO_COMPRESSION:
          VF.lines = 1, VF.uncompress = FL;
          break;
        case MF.RLE_COMPRESSION:
          VF.lines = 1, VF.uncompress = LL;
          break;
        case MF.ZIPS_COMPRESSION:
          VF.lines = 1, VF.uncompress = yL, await ZL.f.LoadScriptAsync(pL.FFLATEUrl);
          break;
        case MF.ZIP_COMPRESSION:
          VF.lines = 16, VF.uncompress = yL, await ZL.f.LoadScriptAsync(pL.FFLATEUrl);
          break;
        case MF.PIZ_COMPRESSION:
          VF.lines = 32, VF.uncompress = VL;
          break;
        case MF.PXR24_COMPRESSION:
          VF.lines = 16, VF.uncompress = EL, await ZL.f.LoadScriptAsync(pL.FFLATEUrl);
          break;
        default:
          throw new Error(MF[FF.compression] + " is unsupported")
      }
      VF.scanlineBlockSize = VF.lines;
      const UF = {};
      for (const pF of FF.channels) switch (pF.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          UF[pF.name] = !0, VF.type = pF.pixelType
      }
      let ZF = !1;
      if (UF.R && UF.G && UF.B && UF.A) VF.outputChannels = 4, VF.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (UF.R && UF.G && UF.B) ZF = !0, VF.outputChannels = 4, VF.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (UF.R && UF.G) VF.outputChannels = 2, VF.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (UF.R) VF.outputChannels = 1, VF.decodeChannels = {
        R: 0
      };
      else {
        if (!UF.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        VF.outputChannels = 1, VF.decodeChannels = {
          Y: 0
        }
      }
      if (1 === VF.type) switch (EF) {
        case UL.Float:
          VF.getter = PF, VF.inputSize = HF;
          break;
        case UL.HalfFloat:
          VF.getter = fF, VF.inputSize = HF
      } else {
        if (2 !== VF.type) throw new Error("Unsupported pixelType " + VF.type + " for " + FF.compression);
        switch (EF) {
          case UL.Float:
            VF.getter = kF, VF.inputSize = pF;
            break;
          case UL.HalfFloat:
            VF.getter = nF, VF.inputSize = pF
        }
      }
      VF.blockCount = VF.height / VF.scanlineBlockSize;
      for (let pF = 0; pF < VF.blockCount; pF++) XF(LF, yF);
      const uF = VF.width * VF.height * VF.outputChannels;
      switch (EF) {
        case UL.Float:
          VF.byteArray = new Float32Array(uF), VF.textureType = 1, ZF && VF.byteArray.fill(1, 0, uF);
          break;
        case UL.HalfFloat:
          VF.byteArray = new Uint16Array(uF), VF.textureType = 2, ZF && VF.byteArray.fill(15360, 0, uF);
          break;
        default:
          throw new Error("Unsupported type: " + EF)
      }
      let NF = 0;
      for (const pF of FF.channels) void 0 !== VF.decodeChannels[pF.name] && (VF.channelLineOffsets[pF.name] = NF * VF.width), NF += 2 * pF.pixelType;
      return VF.bytesPerLine = VF.width * NF, VF.outLineWidth = VF.width * VF.outputChannels, "INCREASING_Y" === FF.lineOrder ? VF.scanOrder = FF => FF : VF.scanOrder = FF => VF.height - 1 - FF, 4 == VF.outputChannels ? (VF.format = 5, VF.linearSpace = !0) : (VF.format = 6, VF.linearSpace = !1), VF
    }

    function HL(FF, LF, yF, EF) {
      const VF = {
        value: 0
      };
      for (let UF = 0; UF < FF.height / FF.scanlineBlockSize; UF++) {
        const ZF = RF(yF, EF) - LF.dataWindow.yMin;
        FF.size = qF(yF, EF), FF.lines = ZF + FF.scanlineBlockSize > FF.height ? FF.height - ZF : FF.scanlineBlockSize;
        const pF = FF.size < FF.lines * FF.bytesPerLine && FF.uncompress ? FF.uncompress(FF) : FL(FF);
        EF.value += FF.size;
        for (let yF = 0; yF < FF.scanlineBlockSize; yF++) {
          const EF = UF * FF.scanlineBlockSize,
            ZF = yF + FF.scanOrder(EF);
          if (ZF >= FF.height) continue;
          const uF = yF * FF.bytesPerLine,
            HF = (FF.height - 1 - ZF) * FF.outLineWidth;
          for (let yF = 0; yF < FF.channels; yF++) {
            const EF = LF.channels[yF].name,
              UF = FF.channelLineOffsets[EF],
              ZF = FF.decodeChannels[EF];
            if (void 0 !== ZF) {
              VF.value = uF + UF;
              for (let LF = 0; LF < FF.width; LF++) {
                const yF = HF + LF * FF.outputChannels + ZF;
                FF.byteArray && (FF.byteArray[yF] = FF.getter(pF, VF))
              }
            }
          }
        }
      }
    }
    pL.DefaultOutputType = UL.HalfFloat, pL.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class NL {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(FF, LF, yF, EF, VF) {
        throw ".exr not supported in Cube."
      }
      loadData(FF, LF, yF) {
        const VF = new DataView(FF.buffer),
          UF = {
            value: 0
          },
          ZF = cF(VF, UF);
        uL(ZF, VF, UF, pL.DefaultOutputType).then((FF => {
          HL(FF, ZF, VF, UF);
          const EF = ZF.dataWindow.xMax - ZF.dataWindow.xMin + 1,
            pF = ZF.dataWindow.yMax - ZF.dataWindow.yMin + 1;
          yF(EF, pF, LF.generateMipMaps, !1, (() => {
            const yF = LF.pG();
            LF.format = ZF.format, LF.type = FF.textureType, LF.invertY = !1, LF._gammaSpace = !ZF.linearSpace, FF.byteArray && yF._uploadDataToTextureDirectly(LF, FF.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((FF => {
          EF.b.Error("Failed to load EXR texture: ", FF)
        }))
      }
    }
    async function rL(FF) {
      const LF = new DataView(FF),
        yF = {
          value: 0
        },
        VF = cF(LF, yF);
      try {
        const FF = await uL(VF, LF, yF, UL.Float);
        return HL(FF, VF, LF, yF), FF.byteArray ? {
          width: VF.dataWindow.xMax - VF.dataWindow.xMin + 1,
          height: VF.dataWindow.yMax - VF.dataWindow.yMin + 1,
          data: new Float32Array(FF.byteArray)
        } : (EF.b.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (UF) {
        EF.b.Error("Failed to load EXR data: ", UF)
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
for (const FF in modules) Object.freeze(modules[FF]);