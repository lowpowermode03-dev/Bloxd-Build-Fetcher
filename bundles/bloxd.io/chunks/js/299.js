/*! For license information please see txy4so.299.19b9ec9b.chunk.js.LICENSE.txt */
export const id = 299;
export const ids = [299];
export const modules = {
  42851: (FF, LF, yF) => {
    function EF() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function VF(FF) {
      return FF instanceof Uint8Array && (!EF() || !Buffer.isBuffer(FF))
    }

    function UF(FF) {
      return FF instanceof ArrayBuffer
    }

    function ZF(FF) {
      return !!EF() && Buffer.isBuffer(FF)
    }
    var pF = yF(42859).b,
      uF = yF(42867).c,
      HF = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    LF.e = function(FF) {
      if (!VF(FF) && !UF(FF) && !ZF(FF)) throw new TypeError(HF);
      var LF = !1,
        yF = !1;
      VF(FF) ? LF = !0 : UF(FF) && (yF = !0, FF = new Uint8Array(FF));
      var EF, pF, NF, rF = new uF(FF),
        AF = rF.maxCompressedLength();
      if (LF ? (EF = new Uint8Array(AF), NF = rF.compressToBuffer(EF)) : yF ? (EF = new ArrayBuffer(AF), pF = new Uint8Array(EF), NF = rF.compressToBuffer(pF)) : (EF = Buffer.alloc(AF), NF = rF.compressToBuffer(EF)), !EF.slice) {
        var CF = new Uint8Array(Array.prototype.slice.call(EF, 0, NF));
        if (LF) return CF;
        if (yF) return CF.buffer;
        throw new Error("Not implemented")
      }
      return EF.slice(0, NF)
    }
  },
  42867: (FF, LF) => {
    var yF = new Array(15);

    function EF(FF, LF) {
      return 506832829 * FF >>> LF
    }

    function VF(FF, LF) {
      return FF[LF] + (FF[LF + 1] << 8) + (FF[LF + 2] << 16) + (FF[LF + 3] << 24)
    }

    function UF(FF, LF, yF) {
      return FF[LF] === FF[yF] && FF[LF + 1] === FF[yF + 1] && FF[LF + 2] === FF[yF + 2] && FF[LF + 3] === FF[yF + 3]
    }

    function ZF(FF, LF, yF, EF, VF) {
      return yF <= 60 ? (EF[VF] = yF - 1 << 2, VF += 1) : yF < 256 ? (EF[VF] = 240, EF[VF + 1] = yF - 1, VF += 2) : (EF[VF] = 244, EF[VF + 1] = yF - 1 & 255, EF[VF + 2] = yF - 1 >>> 8, VF += 3),
        function(FF, LF, yF, EF, VF) {
          var UF;
          for (UF = 0; UF < VF; UF++) yF[EF + UF] = FF[LF + UF]
        }(FF, LF, EF, VF, yF), VF + yF
    }

    function pF(FF, LF, yF, EF) {
      return EF < 12 && yF < 2048 ? (FF[LF] = 1 + (EF - 4 << 2) + (yF >>> 8 << 5), FF[LF + 1] = 255 & yF, LF + 2) : (FF[LF] = 2 + (EF - 1 << 2), FF[LF + 1] = 255 & yF, FF[LF + 2] = yF >>> 8, LF + 3)
    }

    function uF(FF, LF, yF, EF) {
      for (; EF >= 68;) LF = pF(FF, LF, yF, 64), EF -= 64;
      return EF > 64 && (LF = pF(FF, LF, yF, 60), EF -= 60), pF(FF, LF, yF, EF)
    }

    function HF(FF, LF, pF, HF, NF) {
      for (var rF = 1; 1 << rF <= pF && rF <= 14;) rF += 1;
      var AF = 32 - (rF -= 1);
      "undefined" === typeof yF[rF] && (yF[rF] = new Uint16Array(1 << rF));
      var CF, JF = yF[rF];
      for (CF = 0; CF < JF.length; CF++) JF[CF] = 0;
      var GF, eF, bF, vF, QF, MF, wF, aF, RF, qF, gF = LF + pF,
        fF = LF,
        tF = LF,
        XF = !0;
      if (pF >= 15)
        for (GF = gF - 15, bF = EF(VF(FF, LF += 1), AF); XF;) {
          MF = 32, vF = LF;
          do {
            if (eF = bF, wF = MF >>> 5, MF += 1, vF = (LF = vF) + wF, LF > GF) {
              XF = !1;
              break
            }
            bF = EF(VF(FF, vF), AF), QF = fF + JF[eF], JF[eF] = LF - fF
          } while (!UF(FF, LF, QF));
          if (!XF) break;
          NF = ZF(FF, tF, LF - tF, HF, NF);
          do {
            for (aF = LF, RF = 4; LF + RF < gF && FF[LF + RF] === FF[QF + RF];) RF += 1;
            if (LF += RF, NF = uF(HF, NF, aF - QF, RF), tF = LF, LF >= GF) {
              XF = !1;
              break
            }
            JF[EF(VF(FF, LF - 1), AF)] = LF - 1 - fF, QF = fF + JF[qF = EF(VF(FF, LF), AF)], JF[qF] = LF - fF
          } while (UF(FF, LF, QF));
          if (!XF) break;
          bF = EF(VF(FF, LF += 1), AF)
        }
      return tF < gF && (NF = ZF(FF, tF, gF - tF, HF, NF)), NF
    }

    function NF(FF) {
      this.array = FF
    }
    NF.prototype.maxCompressedLength = function() {
      var FF = this.array.length;
      return 32 + FF + Math.floor(FF / 6)
    }, NF.prototype.compressToBuffer = function(FF) {
      var LF, yF = this.array,
        EF = yF.length,
        VF = 0,
        UF = 0;
      for (UF = function(FF, LF, yF) {
          do {
            LF[yF] = 127 & FF, (FF >>>= 7) > 0 && (LF[yF] += 128), yF += 1
          } while (FF > 0);
          return yF
        }(EF, FF, UF); VF < EF;) UF = HF(yF, VF, LF = Math.min(EF - VF, 65536), FF, UF), VF += LF;
      return UF
    }, LF.c = NF
  },
  42859: (FF, LF) => {
    var yF = [0, 255, 65535, 16777215, 4294967295];

    function EF(FF, LF, yF, EF, VF) {
      var UF;
      for (UF = 0; UF < VF; UF++) yF[EF + UF] = FF[LF + UF]
    }

    function VF(FF, LF, yF, EF) {
      var VF;
      for (VF = 0; VF < EF; VF++) FF[LF + VF] = FF[LF - yF + VF]
    }

    function UF(FF) {
      this.array = FF, this.pos = 0
    }
    UF.prototype.readUncompressedLength = function() {
      for (var FF, LF, yF = 0, EF = 0; EF < 32 && this.pos < this.array.length;) {
        if (FF = this.array[this.pos], this.pos += 1, (LF = 127 & FF) << EF >>> EF !== LF) return -1;
        if (yF |= LF << EF, FF < 128) return yF;
        EF += 7
      }
      return -1
    }, UF.prototype.uncompressToBuffer = function(FF) {
      for (var LF, UF, ZF, pF, uF = this.array, HF = uF.length, NF = this.pos, rF = 0; NF < uF.length;)
        if (LF = uF[NF], NF += 1, 0 === (3 & LF)) {
          if ((UF = 1 + (LF >>> 2)) > 60) {
            if (NF + 3 >= HF) return !1;
            ZF = UF - 60, UF = 1 + ((UF = uF[NF] + (uF[NF + 1] << 8) + (uF[NF + 2] << 16) + (uF[NF + 3] << 24)) & yF[ZF]), NF += ZF
          }
          if (NF + UF > HF) return !1;
          EF(uF, NF, FF, rF, UF), NF += UF, rF += UF
        } else {
          switch (3 & LF) {
            case 1:
              UF = 4 + (LF >>> 2 & 7), pF = uF[NF] + (LF >>> 5 << 8), NF += 1;
              break;
            case 2:
              if (NF + 1 >= HF) return !1;
              UF = 1 + (LF >>> 2), pF = uF[NF] + (uF[NF + 1] << 8), NF += 2;
              break;
            case 3:
              if (NF + 3 >= HF) return !1;
              UF = 1 + (LF >>> 2), pF = uF[NF] + (uF[NF + 1] << 8) + (uF[NF + 2] << 16) + (uF[NF + 3] << 24), NF += 4
          }
          if (0 === pF || pF > rF) return !1;
          VF(FF, rF, pF, UF), rF += UF
        } return !0
    }, LF.b = UF
  },
  41546: FF => {
    FF.exports = function(FF, LF, yF, EF) {
      var VF = self || window;
      try {
        try {
          var UF;
          try {
            UF = new VF.Blob([FF])
          } catch (HF) {
            (UF = new(VF.BlobBuilder || VF.WebKitBlobBuilder || VF.MozBlobBuilder || VF.MSBlobBuilder)).append(FF), UF = UF.getBlob()
          }
          var ZF = VF.URL || VF.webkitURL,
            pF = ZF.createObjectURL(UF),
            uF = new VF[LF](pF, yF);
          return ZF.revokeObjectURL(pF), uF
        } catch (HF) {
          return new VF[LF]("data:application/javascript,".concat(encodeURIComponent(FF)), yF)
        }
      } catch (HF) {
        if (!EF) throw Error("Inline worker is not supported");
        return new VF[LF](EF, yF)
      }
    }
  },
  43034: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF,
      e: () => VF,
      h: () => HF,
      k: () => CF,
      l: () => ZF,
      m: () => JF
    });
    var EF = yF(43038);
    const VF = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      UF = [-1, 1, 2, 3, 4, 5, 6, 8],
      ZF = FF => {
        if (!FF || FF.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const LF = new EF.e(FF),
          yF = pF(LF),
          {
            frequencyIndex: VF,
            sampleRate: ZF
          } = uF(LF),
          HF = LF.readBits(4);
        let NF = null;
        HF >= 1 && HF <= 7 && (NF = UF[HF]);
        let rF = yF,
          AF = !1,
          CF = ZF;
        if (5 === yF || 29 === yF) AF = 29 === yF, CF = uF(LF).sampleRate, rF = pF(LF), 22 === rF && LF.skipBits(4);
        else
          for (; LF.getBitsLeft() > 15;) {
            const FF = LF.pos;
            if (695 === LF.readBits(11)) {
              5 === pF(LF) && LF.readBits(1) && (CF = uF(LF).sampleRate, LF.getBitsLeft() > 11 && 1352 === LF.readBits(11) && (AF = !!LF.readBits(1)));
              break
            }
            LF.pos = FF + 1
          }
        return null !== NF && NF > 1 && (AF = !1), {
          objectType: yF,
          coreObjectType: rF,
          frequencyIndex: VF,
          channelConfiguration: HF,
          outputSampleRate: CF,
          outputNumberOfChannels: AF && 1 === NF ? 2 : NF
        }
      },
      pF = FF => {
        const LF = FF.readBits(5);
        return 31 === LF ? 32 + FF.readBits(6) : LF
      },
      uF = FF => {
        const LF = FF.readBits(4);
        return 15 === LF ? {
          frequencyIndex: LF,
          sampleRate: FF.readBits(24)
        } : {
          frequencyIndex: LF,
          sampleRate: LF < VF.length ? VF[LF] : null
        }
      },
      HF = FF => {
        const LF = 5 === FF.objectType || 29 === FF.objectType,
          yF = 29 === FF.objectType,
          VF = LF ? FF.outputSampleRate / 2 : FF.outputSampleRate,
          ZF = yF ? 1 : FF.outputNumberOfChannels,
          pF = UF.indexOf(ZF);
        if (-1 === pF) throw new TypeError(`Unsupported number of channels: ${FF.outputNumberOfChannels}`);
        let uF = 16;
        FF.objectType >= 32 && (uF += 6), 15 === AF(VF) && (uF += 24), LF && (uF += 9, 15 === AF(FF.outputSampleRate) && (uF += 24));
        const HF = Math.ceil(uF / 8),
          CF = new Uint8Array(HF),
          JF = new EF.e(CF);
        return NF(JF, FF.objectType), rF(JF, VF), JF.writeBits(4, pF), LF && (rF(JF, FF.outputSampleRate), NF(JF, 2)), JF.writeBits(3, 0), CF
      },
      NF = (FF, LF) => {
        LF < 32 ? FF.writeBits(5, LF) : (FF.writeBits(5, 31), FF.writeBits(6, LF - 32))
      },
      rF = (FF, LF) => {
        const yF = AF(LF);
        FF.writeBits(4, yF), 15 === yF && FF.writeBits(24, LF)
      },
      AF = FF => {
        const LF = VF.indexOf(FF);
        return -1 === LF ? 15 : LF
      },
      CF = FF => {
        const LF = new Uint8Array(7),
          yF = new EF.e(LF),
          {
            coreObjectType: VF,
            frequencyIndex: UF,
            channelConfiguration: ZF
          } = FF,
          pF = VF - 1;
        return yF.writeBits(12, 4095), yF.writeBits(1, 0), yF.writeBits(2, 0), yF.writeBits(1, 1), yF.writeBits(2, pF), yF.writeBits(4, UF), yF.writeBits(1, 0), yF.writeBits(3, ZF), yF.writeBits(1, 0), yF.writeBits(1, 0), yF.writeBits(1, 0), yF.writeBits(1, 0), yF.skipBits(13), yF.writeBits(11, 2047), yF.writeBits(2, 0), {
          header: LF,
          bitstream: yF
        }
      },
      JF = (FF, LF) => {
        FF.pos = 30, FF.writeBits(13, LF)
      }
  },
  43038: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF
    });
    class EF {
      constructor(FF) {
        this.bytes = FF, this.pos = 0
      }
      seekToByte(FF) {
        this.pos = 8 * FF
      }
      readBit() {
        const FF = Math.floor(this.pos / 8),
          LF = this.bytes[FF] ?? 0,
          yF = 7 - (7 & this.pos),
          EF = (LF & 1 << yF) >> yF;
        return this.pos++, EF
      }
      readBits(FF) {
        if (1 === FF) return this.readBit();
        let LF = 0;
        for (let yF = 0; yF < FF; yF++) LF <<= 1, LF |= this.readBit();
        return LF
      }
      writeBits(FF, LF) {
        const yF = this.pos + FF;
        for (let EF = this.pos; EF < yF; EF++) {
          const FF = Math.floor(EF / 8);
          let VF = this.bytes[FF];
          const UF = 7 - (7 & EF);
          VF &= ~(1 << UF), VF |= (LF & 1 << yF - EF - 1) >> yF - EF - 1 << UF, this.bytes[FF] = VF
        }
        this.pos = yF
      }
      copyBits(FF, LF) {
        let yF = 0;
        for (; yF < FF - 7; yF += 8) this.writeBits(8, LF.readBits(8));
        const EF = FF - yF;
        EF > 0 && this.writeBits(EF, LF.readBits(EF))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const FF = this.pos / 8,
          LF = this.bytes[FF] ?? 0;
        return this.pos += 8, LF
      }
      skipBits(FF) {
        this.pos += FF
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const FF = new EF(this.bytes);
        return FF.pos = this.pos, FF
      }
    }
  },
  43048: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => dF,
      c: () => uF,
      g: () => FL,
      i: () => xF,
      k: () => HF,
      o: () => sF,
      p: () => JL,
      t: () => bF,
      w: () => vF,
      A: () => TF,
      D: () => wF,
      H: () => cF,
      J: () => YF,
      P: () => oF,
      M: () => QF,
      Q: () => tF,
      U: () => JF,
      W: () => fF,
      X: () => zF,
      $: () => AF,
      cb: () => CF,
      db: () => iF,
      gb: () => rL,
      ib: () => yL,
      mb: () => jF,
      qb: () => SF,
      ub: () => OF,
      vb: () => MF,
      yb: () => KF
    });
    var EF = yF(43044),
      VF = yF(43012),
      UF = yF(43050);
    const ZF = [48e3, 44100, 32e3],
      pF = [24e3, 22050, 16e3];
    var uF, HF, NF = yF(43038),
      rF = yF(43053);
    ! function(FF) {
      FF[FF.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", FF[FF.SLICE_DPA = 2] = "SLICE_DPA", FF[FF.SLICE_DPB = 3] = "SLICE_DPB", FF[FF.SLICE_DPC = 4] = "SLICE_DPC", FF[FF.IDR = 5] = "IDR", FF[FF.SEI = 6] = "SEI", FF[FF.SPS = 7] = "SPS", FF[FF.PPS = 8] = "PPS", FF[FF.AUD = 9] = "AUD", FF[FF.SPS_EXT = 13] = "SPS_EXT"
    }(uF || (uF = {})),
    function(FF) {
      FF[FF.RASL_N = 8] = "RASL_N", FF[FF.RASL_R = 9] = "RASL_R", FF[FF.BLA_W_LP = 16] = "BLA_W_LP", FF[FF.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", FF[FF.VPS_NUT = 32] = "VPS_NUT", FF[FF.SPS_NUT = 33] = "SPS_NUT", FF[FF.PPS_NUT = 34] = "PPS_NUT", FF[FF.AUD_NUT = 35] = "AUD_NUT", FF[FF.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", FF[FF.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(HF || (HF = {}));
    const AF = function*(FF) {
        let LF = 0,
          yF = -1;
        for (; LF < FF.length - 2;) {
          const EF = FF.indexOf(0, LF);
          if (-1 === EF || EF >= FF.length - 2) break;
          LF = EF;
          let VF = 0;
          LF + 3 < FF.length && 0 === FF[LF + 1] && 0 === FF[LF + 2] && 1 === FF[LF + 3] ? VF = 4 : 0 === FF[LF + 1] && 1 === FF[LF + 2] && (VF = 3), 0 !== VF ? (-1 !== yF && LF > yF && (yield {
            offset: yF,
            length: LF - yF
          }), yF = LF + VF, LF = yF) : LF++
        } - 1 !== yF && yF < FF.length && (yield {
          offset: yF,
          length: FF.length - yF
        })
      },
      CF = function*(FF, LF) {
        let yF = 0;
        const EF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
        for (; yF + LF <= FF.length;) {
          let FF;
          1 === LF ? FF = EF.getUint8(yF) : 2 === LF ? FF = EF.getUint16(yF, !1) : 3 === LF ? FF = (0, VF.xb)(EF, yF, !1) : ((0, VF.J)(4 === LF), FF = EF.getUint32(yF, !1)), yF += LF, yield {
            offset: yF,
            length: FF
          }, yF += FF
        }
      },
      JF = FF => 31 & FF,
      GF = FF => {
        const LF = [],
          yF = FF.length;
        for (let EF = 0; EF < yF; EF++) EF + 2 < yF && 0 === FF[EF] && 0 === FF[EF + 1] && 3 === FF[EF + 2] ? (LF.push(0, 0), EF += 2) : LF.push(FF[EF]);
        return new Uint8Array(LF)
      },
      eF = new Uint8Array([0, 0, 0, 1]),
      bF = FF => {
        const LF = FF.reduce(((FF, LF) => FF + eF.byteLength + LF.byteLength), 0),
          yF = new Uint8Array(LF);
        let EF = 0;
        for (const VF of FF) yF.set(eF, EF), EF += eF.byteLength, yF.set(VF, EF), EF += VF.byteLength;
        return yF
      },
      vF = (FF, LF) => {
        const yF = FF.reduce(((FF, yF) => FF + LF + yF.byteLength), 0),
          EF = new Uint8Array(yF);
        let UF = 0;
        for (const ZF of FF) {
          const FF = new DataView(EF.buffer, EF.byteOffset, EF.byteLength);
          switch (LF) {
            case 1:
              FF.setUint8(UF, ZF.byteLength);
              break;
            case 2:
              FF.setUint16(UF, ZF.byteLength, !1);
              break;
            case 3:
              (0, VF.hd)(FF, UF, ZF.byteLength, !1);
              break;
            case 4:
              FF.setUint32(UF, ZF.byteLength, !1)
          }
          UF += LF, EF.set(ZF, UF), UF += ZF.byteLength
        }
        return EF
      },
      QF = FF => {
        try {
          const LF = [],
            yF = [],
            EF = [];
          for (const VF of AF(FF)) {
            const UF = FF.subarray(VF.offset, VF.offset + VF.length),
              ZF = JF(UF[0]);
            ZF === uF.SPS ? LF.push(UF) : ZF === uF.PPS ? yF.push(UF) : ZF === uF.SPS_EXT && EF.push(UF)
          }
          if (0 === LF.length) return null;
          if (0 === yF.length) return null;
          const UF = LF[0],
            ZF = RF(UF);
          (0, VF.J)(null !== ZF);
          const pF = 100 === ZF.profileIdc || 110 === ZF.profileIdc || 122 === ZF.profileIdc || 144 === ZF.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: ZF.profileIdc,
            profileCompatibility: ZF.constraintFlags,
            avcLevelIndication: ZF.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: LF,
            pictureParameterSets: yF,
            chromaFormat: pF ? ZF.chromaFormatIdc : null,
            bitDepthLumaMinus8: pF ? ZF.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: pF ? ZF.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: pF ? EF : null
          }
        } catch (LF) {
          return UF.e._error("Error building AVC Decoder Configuration Record:", LF), null
        }
      },
      MF = FF => {
        const LF = [];
        LF.push(FF.configurationVersion), LF.push(FF.avcProfileIndication), LF.push(FF.profileCompatibility), LF.push(FF.avcLevelIndication), LF.push(252 | 3 & FF.lengthSizeMinusOne), LF.push(224 | 31 & FF.sequenceParameterSets.length);
        for (const yF of FF.sequenceParameterSets) {
          const FF = yF.byteLength;
          LF.push(FF >> 8), LF.push(255 & FF);
          for (let EF = 0; EF < FF; EF++) LF.push(yF[EF])
        }
        LF.push(FF.pictureParameterSets.length);
        for (const yF of FF.pictureParameterSets) {
          const FF = yF.byteLength;
          LF.push(FF >> 8), LF.push(255 & FF);
          for (let EF = 0; EF < FF; EF++) LF.push(yF[EF])
        }
        if ((100 === FF.avcProfileIndication || 110 === FF.avcProfileIndication || 122 === FF.avcProfileIndication || 144 === FF.avcProfileIndication) && null !== FF.chromaFormat) {
          (0, VF.J)(null !== FF.bitDepthLumaMinus8), (0, VF.J)(null !== FF.bitDepthChromaMinus8), (0, VF.J)(null !== FF.sequenceParameterSetExt), LF.push(252 | 3 & FF.chromaFormat), LF.push(248 | 7 & FF.bitDepthLumaMinus8), LF.push(248 | 7 & FF.bitDepthChromaMinus8), LF.push(FF.sequenceParameterSetExt.length);
          for (const yF of FF.sequenceParameterSetExt) {
            const FF = yF.byteLength;
            LF.push(FF >> 8), LF.push(255 & FF);
            for (let EF = 0; EF < FF; EF++) LF.push(yF[EF])
          }
        }
        return new Uint8Array(LF)
      },
      wF = FF => {
        try {
          const LF = (0, VF.ud)(FF);
          let yF = 0;
          const EF = LF.getUint8(yF++),
            UF = LF.getUint8(yF++),
            ZF = LF.getUint8(yF++),
            pF = LF.getUint8(yF++),
            uF = 3 & LF.getUint8(yF++),
            HF = 31 & LF.getUint8(yF++),
            NF = [];
          for (let VF = 0; VF < HF; VF++) {
            const EF = LF.getUint16(yF, !1);
            yF += 2, NF.push(FF.subarray(yF, yF + EF)), yF += EF
          }
          const rF = LF.getUint8(yF++),
            AF = [];
          for (let VF = 0; VF < rF; VF++) {
            const EF = LF.getUint16(yF, !1);
            yF += 2, AF.push(FF.subarray(yF, yF + EF)), yF += EF
          }
          const CF = {
            configurationVersion: EF,
            avcProfileIndication: UF,
            profileCompatibility: ZF,
            avcLevelIndication: pF,
            lengthSizeMinusOne: uF,
            sequenceParameterSets: NF,
            pictureParameterSets: AF,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === UF || 110 === UF || 122 === UF || 144 === UF) && yF + 4 <= FF.length) {
            const EF = 3 & LF.getUint8(yF++),
              VF = 7 & LF.getUint8(yF++),
              UF = 7 & LF.getUint8(yF++),
              ZF = LF.getUint8(yF++);
            CF.chromaFormat = EF, CF.bitDepthLumaMinus8 = VF, CF.bitDepthChromaMinus8 = UF;
            const pF = [];
            for (let uF = 0; uF < ZF; uF++) {
              const EF = LF.getUint16(yF, !1);
              yF += 2, pF.push(FF.subarray(yF, yF + EF)), yF += EF
            }
            CF.sequenceParameterSetExt = pF
          }
          return CF
        } catch (LF) {
          return UF.e._error("Error deserializing AVC Decoder Configuration Record:", LF), null
        }
      },
      aF = {
        1: {
          num: 1,
          den: 1
        },
        2: {
          num: 12,
          den: 11
        },
        3: {
          num: 10,
          den: 11
        },
        4: {
          num: 16,
          den: 11
        },
        5: {
          num: 40,
          den: 33
        },
        6: {
          num: 24,
          den: 11
        },
        7: {
          num: 20,
          den: 11
        },
        8: {
          num: 32,
          den: 11
        },
        9: {
          num: 80,
          den: 33
        },
        10: {
          num: 18,
          den: 11
        },
        11: {
          num: 15,
          den: 11
        },
        12: {
          num: 64,
          den: 33
        },
        13: {
          num: 160,
          den: 99
        },
        14: {
          num: 4,
          den: 3
        },
        15: {
          num: 3,
          den: 2
        },
        16: {
          num: 2,
          den: 1
        }
      },
      RF = FF => {
        try {
          const LF = GF(FF),
            yF = new NF.e(LF);
          yF.skipBits(1), yF.skipBits(2);
          if (7 !== yF.readBits(5)) return null;
          const UF = yF.readAlignedByte(),
            ZF = yF.readAlignedByte(),
            pF = yF.readAlignedByte();
          (0, VF.Rc)(yF);
          let uF = 1,
            HF = 0,
            rF = 0,
            AF = 0;
          if (100 === UF || 110 === UF || 122 === UF || 244 === UF || 44 === UF || 83 === UF || 86 === UF || 118 === UF || 128 === UF) {
            uF = (0, VF.Rc)(yF), 3 === uF && (AF = yF.readBits(1)), HF = (0, VF.Rc)(yF), rF = (0, VF.Rc)(yF), yF.skipBits(1);
            if (yF.readBits(1))
              for (let FF = 0; FF < (3 !== uF ? 8 : 12); FF++) {
                if (yF.readBits(1)) {
                  const LF = FF < 6 ? 16 : 64;
                  let EF = 8,
                    UF = 8;
                  for (let FF = 0; FF < LF; FF++) {
                    if (0 !== UF) {
                      UF = (EF + (0, VF.Vc)(yF) + 256) % 256
                    }
                    EF = 0 === UF ? EF : UF
                  }
                }
              }
          }(0, VF.Rc)(yF);
          const CF = (0, VF.Rc)(yF);
          if (0 === CF)(0, VF.Rc)(yF);
          else if (1 === CF) {
            yF.skipBits(1), (0, VF.Vc)(yF), (0, VF.Vc)(yF);
            const FF = (0, VF.Rc)(yF);
            for (let LF = 0; LF < FF; LF++)(0, VF.Vc)(yF)
          }(0, VF.Rc)(yF), yF.skipBits(1);
          const JF = (0, VF.Rc)(yF),
            eF = (0, VF.Rc)(yF),
            bF = 16 * (JF + 1),
            vF = 16 * (eF + 1);
          let QF = bF,
            MF = vF;
          const wF = yF.readBits(1);
          wF || yF.skipBits(1), yF.skipBits(1);
          if (yF.readBits(1)) {
            const FF = (0, VF.Rc)(yF),
              LF = (0, VF.Rc)(yF),
              EF = (0, VF.Rc)(yF),
              UF = (0, VF.Rc)(yF);
            let ZF, pF;
            if (0 === (0 === AF ? uF : 0)) ZF = 1, pF = 2 - wF;
            else {
              ZF = 3 === uF ? 1 : 2, pF = (1 === uF ? 2 : 1) * (2 - wF)
            }
            QF -= ZF * (FF + LF), MF -= pF * (EF + UF)
          }
          let RF = 2,
            gF = 2,
            fF = 2,
            tF = 0,
            XF = {
              num: 1,
              den: 1
            },
            kF = null,
            PF = null,
            nF = null,
            IF = null;
          const DF = yF.pos;
          if (yF.readBits(1)) {
            if (yF.readBits(1)) {
              const FF = yF.readBits(8);
              if (255 === FF) XF = {
                num: yF.readBits(16),
                den: yF.readBits(16)
              };
              else {
                const LF = aF[FF];
                LF && (XF = LF)
              }
            }
            yF.readBits(1) && yF.skipBits(1);
            if (yF.readBits(1)) {
              yF.skipBits(3), tF = yF.readBits(1);
              yF.readBits(1) && (RF = yF.readBits(8), gF = yF.readBits(8), fF = yF.readBits(8))
            }
            yF.readBits(1) && ((0, VF.Rc)(yF), (0, VF.Rc)(yF));
            yF.readBits(1) && (yF.skipBits(32), yF.skipBits(32), yF.skipBits(1));
            const FF = yF.readBits(1);
            FF && qF(yF);
            const LF = yF.readBits(1);
            LF && qF(yF), (FF || LF) && yF.skipBits(1), yF.skipBits(1), nF = yF.pos, IF = yF.readBits(1), IF && (yF.skipBits(1), (0, VF.Rc)(yF), (0, VF.Rc)(yF), (0, VF.Rc)(yF), (0, VF.Rc)(yF), kF = (0, VF.Rc)(yF), PF = (0, VF.Rc)(yF))
          }
          if (null === kF) {
            (0, VF.J)(null === PF);
            if (44 !== UF && 86 !== UF && 100 !== UF && 110 !== UF && 122 !== UF && 244 !== UF || !(16 & ZF)) {
              const FF = JF + 1,
                LF = (2 - wF) * (eF + 1),
                yF = EF.f.find((FF => FF.level >= pF)) ?? (0, VF.rc)(EF.f),
                UF = Math.min(Math.floor(yF.maxDpbMbs / (FF * LF)), 16);
              kF = UF, PF = UF
            } else kF = 0, PF = 0
          }
          return (0, VF.J)(null !== PF), {
            emulationUnpreventedBytes: LF,
            profileIdc: UF,
            constraintFlags: ZF,
            levelIdc: pF,
            frameMbsOnlyFlag: wF,
            chromaFormatIdc: uF,
            bitDepthLumaMinus8: HF,
            bitDepthChromaMinus8: rF,
            codedWidth: bF,
            codedHeight: vF,
            displayWidth: QF,
            displayHeight: MF,
            pixelAspectRatio: XF,
            colourPrimaries: RF,
            matrixCoefficients: fF,
            transferCharacteristics: gF,
            fullRangeFlag: tF,
            numReorderFrames: kF,
            maxDecFrameBuffering: PF,
            vuiParametersFlagBitOffset: DF,
            bitstreamRestrictionFlagBitOffset: nF,
            bitstreamRestrictionFlag: IF
          }
        } catch (LF) {
          return UF.e._error("Error parsing AVC SPS:", LF), null
        }
      },
      qF = FF => {
        const LF = (0, VF.Rc)(FF);
        FF.skipBits(4), FF.skipBits(4);
        for (let yF = 0; yF <= LF; yF++)(0, VF.Rc)(FF), (0, VF.Rc)(FF), FF.skipBits(1);
        FF.skipBits(5), FF.skipBits(5), FF.skipBits(5), FF.skipBits(5)
      },
      gF = (FF, LF) => {
        if (LF.description) {
          const yF = 3 & (0, VF.wd)(LF.description)[21];
          return CF(FF, yF + 1)
        }
        return AF(FF)
      },
      fF = FF => FF >> 1 & 63,
      tF = FF => {
        try {
          const LF = [],
            yF = [],
            EF = [],
            ZF = [];
          for (const VF of AF(FF)) {
            const UF = FF.subarray(VF.offset, VF.offset + VF.length),
              pF = fF(UF[0]);
            pF === HF.VPS_NUT ? LF.push(UF) : pF === HF.SPS_NUT ? yF.push(UF) : pF === HF.PPS_NUT ? EF.push(UF) : pF !== HF.PREFIX_SEI_NUT && pF !== HF.SUFFIX_SEI_NUT || ZF.push(UF)
          }
          if (0 === yF.length || 0 === EF.length) return null;
          const pF = (FF => {
            try {
              const LF = new NF.e(GF(FF));
              LF.skipBits(16), LF.readBits(4);
              const yF = LF.readBits(3),
                EF = LF.readBits(1),
                {
                  general_profile_space: UF,
                  general_tier_flag: ZF,
                  general_profile_idc: pF,
                  general_profile_compatibility_flags: uF,
                  general_constraint_indicator_flags: HF,
                  general_level_idc: rF
                } = XF(LF, yF);
              (0, VF.Rc)(LF);
              const AF = (0, VF.Rc)(LF);
              let CF = 0;
              3 === AF && (CF = LF.readBits(1));
              const JF = (0, VF.Rc)(LF),
                eF = (0, VF.Rc)(LF);
              let bF = JF,
                vF = eF;
              if (LF.readBits(1)) {
                const FF = (0, VF.Rc)(LF),
                  yF = (0, VF.Rc)(LF),
                  EF = (0, VF.Rc)(LF),
                  UF = (0, VF.Rc)(LF);
                let ZF = 1,
                  pF = 1;
                const uF = 0 === CF ? AF : 0;
                1 === uF ? (ZF = 2, pF = 2) : 2 === uF && (ZF = 2, pF = 1), bF -= (FF + yF) * ZF, vF -= (EF + UF) * pF
              }
              const QF = (0, VF.Rc)(LF),
                MF = (0, VF.Rc)(LF);
              (0, VF.Rc)(LF);
              const wF = LF.readBits(1);
              let aF = 0;
              for (let FF = wF ? 0 : yF; FF <= yF; FF++)(0, VF.Rc)(LF), aF = (0, VF.Rc)(LF), (0, VF.Rc)(LF);
              (0, VF.Rc)(LF), (0, VF.Rc)(LF), (0, VF.Rc)(LF), (0, VF.Rc)(LF), (0, VF.Rc)(LF), (0, VF.Rc)(LF), LF.readBits(1) && LF.readBits(1) && kF(LF), LF.skipBits(1), LF.skipBits(1), LF.readBits(1) && (LF.skipBits(4), LF.skipBits(4), (0, VF.Rc)(LF), (0, VF.Rc)(LF), LF.skipBits(1));
              const RF = (0, VF.Rc)(LF);
              if (PF(LF, RF), LF.readBits(1)) {
                const FF = (0, VF.Rc)(LF);
                for (let yF = 0; yF < FF; yF++)(0, VF.Rc)(LF), LF.skipBits(1)
              }
              LF.skipBits(1), LF.skipBits(1);
              let qF = 2,
                gF = 2,
                fF = 2,
                tF = 0,
                nF = 0,
                DF = {
                  num: 1,
                  den: 1
                };
              if (LF.readBits(1)) {
                const FF = IF(LF, yF);
                DF = FF.pixelAspectRatio, qF = FF.colourPrimaries, gF = FF.transferCharacteristics, fF = FF.matrixCoefficients, tF = FF.fullRangeFlag, nF = FF.minSpatialSegmentationIdc
              }
              return {
                displayWidth: bF,
                displayHeight: vF,
                pixelAspectRatio: DF,
                colourPrimaries: qF,
                transferCharacteristics: gF,
                matrixCoefficients: fF,
                fullRangeFlag: tF,
                maxDecFrameBuffering: aF + 1,
                spsMaxSubLayersMinus1: yF,
                spsTemporalIdNestingFlag: EF,
                generalProfileSpace: UF,
                generalTierFlag: ZF,
                generalProfileIdc: pF,
                generalProfileCompatibilityFlags: uF,
                generalConstraintIndicatorFlags: HF,
                generalLevelIdc: rF,
                chromaFormatIdc: AF,
                bitDepthLumaMinus8: QF,
                bitDepthChromaMinus8: MF,
                minSpatialSegmentationIdc: nF
              }
            } catch (LF) {
              return UF.e._error("Error parsing HEVC SPS:", LF), null
            }
          })(yF[0]);
          if (!pF) return null;
          let uF = 0;
          if (EF.length > 0) {
            const FF = EF[0],
              LF = new NF.e(GF(FF));
            LF.skipBits(16), (0, VF.Rc)(LF), (0, VF.Rc)(LF), LF.skipBits(1), LF.skipBits(1), LF.skipBits(3), LF.skipBits(1), LF.skipBits(1), (0, VF.Rc)(LF), (0, VF.Rc)(LF), (0, VF.Vc)(LF), LF.skipBits(1), LF.skipBits(1), LF.readBits(1) && (0, VF.Rc)(LF), (0, VF.Vc)(LF), (0, VF.Vc)(LF), LF.skipBits(1), LF.skipBits(1), LF.skipBits(1), LF.skipBits(1);
            const yF = LF.readBits(1),
              UF = LF.readBits(1);
            uF = yF || UF ? yF && !UF ? 2 : !yF && UF ? 3 : 0 : 0
          }
          const rF = [...LF.length ? [{
            arrayCompleteness: 1,
            nalUnitType: HF.VPS_NUT,
            nalUnits: LF
          }] : [], ...yF.length ? [{
            arrayCompleteness: 1,
            nalUnitType: HF.SPS_NUT,
            nalUnits: yF
          }] : [], ...EF.length ? [{
            arrayCompleteness: 1,
            nalUnitType: HF.PPS_NUT,
            nalUnits: EF
          }] : [], ...ZF.length ? [{
            arrayCompleteness: 1,
            nalUnitType: fF(ZF[0][0]),
            nalUnits: ZF
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: pF.generalProfileSpace,
            generalTierFlag: pF.generalTierFlag,
            generalProfileIdc: pF.generalProfileIdc,
            generalProfileCompatibilityFlags: pF.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: pF.generalConstraintIndicatorFlags,
            generalLevelIdc: pF.generalLevelIdc,
            minSpatialSegmentationIdc: pF.minSpatialSegmentationIdc,
            parallelismType: uF,
            chromaFormatIdc: pF.chromaFormatIdc,
            bitDepthLumaMinus8: pF.bitDepthLumaMinus8,
            bitDepthChromaMinus8: pF.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: pF.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: pF.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: rF
          }
        } catch (LF) {
          return UF.e._error("Error building HEVC Decoder Configuration Record:", LF), null
        }
      },
      XF = (FF, LF) => {
        const yF = FF.readBits(2),
          EF = FF.readBits(1),
          VF = FF.readBits(5);
        let UF = 0;
        for (let NF = 0; NF < 32; NF++) UF = UF << 1 | FF.readBits(1);
        const ZF = new Uint8Array(6);
        for (let NF = 0; NF < 6; NF++) ZF[NF] = FF.readBits(8);
        const pF = FF.readBits(8),
          uF = [],
          HF = [];
        for (let NF = 0; NF < LF; NF++) uF.push(FF.readBits(1)), HF.push(FF.readBits(1));
        if (LF > 0)
          for (let NF = LF; NF < 8; NF++) FF.skipBits(2);
        for (let NF = 0; NF < LF; NF++) uF[NF] && FF.skipBits(88), HF[NF] && FF.skipBits(8);
        return {
          general_profile_space: yF,
          general_tier_flag: EF,
          general_profile_idc: VF,
          general_profile_compatibility_flags: UF,
          general_constraint_indicator_flags: ZF,
          general_level_idc: pF
        }
      },
      kF = FF => {
        for (let LF = 0; LF < 4; LF++)
          for (let yF = 0; yF < (3 === LF ? 2 : 6); yF++) {
            if (FF.readBits(1)) {
              const yF = Math.min(64, 1 << 4 + (LF << 1));
              LF > 1 && (0, VF.Vc)(FF);
              for (let LF = 0; LF < yF; LF++)(0, VF.Vc)(FF)
            } else(0, VF.Rc)(FF)
          }
      },
      PF = (FF, LF) => {
        const yF = [];
        for (let EF = 0; EF < LF; EF++) yF[EF] = nF(FF, EF, LF, yF)
      },
      nF = (FF, LF, yF, EF) => {
        let UF = 0,
          ZF = 0,
          pF = 0;
        if (0 !== LF && (ZF = FF.readBits(1)), ZF) {
          if (LF === yF) {
            pF = LF - ((0, VF.Rc)(FF) + 1)
          } else pF = LF - 1;
          FF.readBits(1), (0, VF.Rc)(FF);
          const ZF = EF[pF] ?? 0;
          for (let LF = 0; LF <= ZF; LF++) {
            FF.readBits(1) || FF.readBits(1)
          }
          UF = EF[pF]
        } else {
          const LF = (0, VF.Rc)(FF),
            yF = (0, VF.Rc)(FF);
          for (let EF = 0; EF < LF; EF++)(0, VF.Rc)(FF), FF.readBits(1);
          for (let EF = 0; EF < yF; EF++)(0, VF.Rc)(FF), FF.readBits(1);
          UF = LF + yF
        }
        return UF
      },
      IF = (FF, LF) => {
        let yF = 2,
          EF = 2,
          UF = 2,
          ZF = 0,
          pF = 0,
          uF = {
            num: 1,
            den: 1
          };
        if (FF.readBits(1)) {
          const LF = FF.readBits(8);
          if (255 === LF) uF = {
            num: FF.readBits(16),
            den: FF.readBits(16)
          };
          else {
            const FF = aF[LF];
            FF && (uF = FF)
          }
        }
        return FF.readBits(1) && FF.readBits(1), FF.readBits(1) && (FF.readBits(3), ZF = FF.readBits(1), FF.readBits(1) && (yF = FF.readBits(8), EF = FF.readBits(8), UF = FF.readBits(8))), FF.readBits(1) && ((0, VF.Rc)(FF), (0, VF.Rc)(FF)), FF.readBits(1), FF.readBits(1), FF.readBits(1), FF.readBits(1) && ((0, VF.Rc)(FF), (0, VF.Rc)(FF), (0, VF.Rc)(FF), (0, VF.Rc)(FF)), FF.readBits(1) && (FF.readBits(32), FF.readBits(32), FF.readBits(1) && (0, VF.Rc)(FF), FF.readBits(1) && DF(FF, !0, LF)), FF.readBits(1) && (FF.readBits(1), FF.readBits(1), FF.readBits(1), pF = (0, VF.Rc)(FF), (0, VF.Rc)(FF), (0, VF.Rc)(FF), (0, VF.Rc)(FF), (0, VF.Rc)(FF)), {
          pixelAspectRatio: uF,
          colourPrimaries: yF,
          transferCharacteristics: EF,
          matrixCoefficients: UF,
          fullRangeFlag: ZF,
          minSpatialSegmentationIdc: pF
        }
      },
      DF = (FF, LF, yF) => {
        let EF = !1,
          UF = !1,
          ZF = !1;
        LF && (EF = 1 === FF.readBits(1), UF = 1 === FF.readBits(1), (EF || UF) && (ZF = 1 === FF.readBits(1), ZF && (FF.readBits(8), FF.readBits(5), FF.readBits(1), FF.readBits(5)), FF.readBits(4), FF.readBits(4), ZF && FF.readBits(4), FF.readBits(5), FF.readBits(5), FF.readBits(5)));
        for (let pF = 0; pF <= yF; pF++) {
          let LF = !0;
          1 === FF.readBits(1) || (LF = 1 === FF.readBits(1));
          let yF = !1;
          LF ? (0, VF.Rc)(FF) : yF = 1 === FF.readBits(1);
          let pF = 1;
          if (!yF) {
            pF = (0, VF.Rc)(FF) + 1
          }
          EF && WF(FF, pF, ZF), UF && WF(FF, pF, ZF)
        }
      },
      WF = (FF, LF, yF) => {
        for (let EF = 0; EF < LF; EF++)(0, VF.Rc)(FF), (0, VF.Rc)(FF), yF && ((0, VF.Rc)(FF), (0, VF.Rc)(FF)), FF.readBits(1)
      },
      KF = FF => {
        const LF = [];
        LF.push(FF.configurationVersion), LF.push((3 & FF.generalProfileSpace) << 6 | (1 & FF.generalTierFlag) << 5 | 31 & FF.generalProfileIdc), LF.push(FF.generalProfileCompatibilityFlags >>> 24 & 255), LF.push(FF.generalProfileCompatibilityFlags >>> 16 & 255), LF.push(FF.generalProfileCompatibilityFlags >>> 8 & 255), LF.push(255 & FF.generalProfileCompatibilityFlags), LF.push(...FF.generalConstraintIndicatorFlags), LF.push(255 & FF.generalLevelIdc), LF.push(240 | FF.minSpatialSegmentationIdc >> 8 & 15), LF.push(255 & FF.minSpatialSegmentationIdc), LF.push(252 | 3 & FF.parallelismType), LF.push(252 | 3 & FF.chromaFormatIdc), LF.push(248 | 7 & FF.bitDepthLumaMinus8), LF.push(248 | 7 & FF.bitDepthChromaMinus8), LF.push(FF.avgFrameRate >> 8 & 255), LF.push(255 & FF.avgFrameRate), LF.push((3 & FF.constantFrameRate) << 6 | (7 & FF.numTemporalLayers) << 3 | (1 & FF.temporalIdNested) << 2 | 3 & FF.lengthSizeMinusOne), LF.push(255 & FF.arrays.length);
        for (const yF of FF.arrays) {
          LF.push((1 & yF.arrayCompleteness) << 7 | 63 & yF.nalUnitType), LF.push(yF.nalUnits.length >> 8 & 255), LF.push(255 & yF.nalUnits.length);
          for (const FF of yF.nalUnits) {
            LF.push(FF.length >> 8 & 255), LF.push(255 & FF.length);
            for (let yF = 0; yF < FF.length; yF++) LF.push(FF[yF])
          }
        }
        return new Uint8Array(LF)
      },
      cF = FF => {
        try {
          const LF = (0, VF.ud)(FF);
          let yF = 0;
          const EF = LF.getUint8(yF++),
            UF = LF.getUint8(yF++),
            ZF = UF >> 6 & 3,
            pF = UF >> 5 & 1,
            uF = 31 & UF,
            HF = LF.getUint32(yF, !1);
          yF += 4;
          const NF = FF.subarray(yF, yF + 6);
          yF += 6;
          const rF = LF.getUint8(yF++),
            AF = (15 & LF.getUint8(yF++)) << 8 | LF.getUint8(yF++),
            CF = 3 & LF.getUint8(yF++),
            JF = 3 & LF.getUint8(yF++),
            GF = 7 & LF.getUint8(yF++),
            eF = 7 & LF.getUint8(yF++),
            bF = LF.getUint16(yF, !1);
          yF += 2;
          const vF = LF.getUint8(yF++),
            QF = vF >> 6 & 3,
            MF = vF >> 3 & 7,
            wF = vF >> 2 & 1,
            aF = 3 & vF,
            RF = LF.getUint8(yF++),
            qF = [];
          for (let VF = 0; VF < RF; VF++) {
            const EF = LF.getUint8(yF++),
              VF = EF >> 7 & 1,
              UF = 63 & EF,
              ZF = LF.getUint16(yF, !1);
            yF += 2;
            const pF = [];
            for (let uF = 0; uF < ZF; uF++) {
              const EF = LF.getUint16(yF, !1);
              yF += 2, pF.push(FF.subarray(yF, yF + EF)), yF += EF
            }
            qF.push({
              arrayCompleteness: VF,
              nalUnitType: UF,
              nalUnits: pF
            })
          }
          return {
            configurationVersion: EF,
            generalProfileSpace: ZF,
            generalTierFlag: pF,
            generalProfileIdc: uF,
            generalProfileCompatibilityFlags: HF,
            generalConstraintIndicatorFlags: NF,
            generalLevelIdc: rF,
            minSpatialSegmentationIdc: AF,
            parallelismType: CF,
            chromaFormatIdc: JF,
            bitDepthLumaMinus8: GF,
            bitDepthChromaMinus8: eF,
            avgFrameRate: bF,
            constantFrameRate: QF,
            numTemporalLayers: MF,
            temporalIdNested: wF,
            lengthSizeMinusOne: aF,
            arrays: qF
          }
        } catch (LF) {
          return UF.e._error("Error deserializing HEVC Decoder Configuration Record:", LF), null
        }
      };
    var mF;
    ! function(FF) {
      FF[FF.audAllowed = 0] = "audAllowed", FF[FF.beforeFirstVcl = 1] = "beforeFirstVcl", FF[FF.afterFirstVcl = 2] = "afterFirstVcl", FF[FF.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", FF[FF.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(mF || (mF = {}));
    const hF = {
        1: {
          colourPrimaries: 5,
          transferCharacteristics: 6,
          matrixCoefficients: 5
        },
        2: {
          colourPrimaries: 1,
          transferCharacteristics: 1,
          matrixCoefficients: 1
        },
        3: {
          colourPrimaries: 6,
          transferCharacteristics: 6,
          matrixCoefficients: 6
        },
        4: {
          colourPrimaries: 7,
          transferCharacteristics: 7,
          matrixCoefficients: 7
        },
        5: {
          colourPrimaries: 9,
          transferCharacteristics: 14,
          matrixCoefficients: 9
        },
        7: {
          colourPrimaries: 1,
          transferCharacteristics: 13,
          matrixCoefficients: 0
        }
      },
      zF = FF => {
        const LF = new NF.e(FF);
        if (2 !== LF.readBits(2)) return null;
        const yF = LF.readBits(1),
          UF = (LF.readBits(1) << 1) + yF;
        3 === UF && LF.skipBits(1);
        if (1 === LF.readBits(1)) return null;
        if (0 !== LF.readBits(1)) return null;
        LF.skipBits(2);
        if (4817730 !== LF.readBits(24)) return null;
        let ZF = 8;
        if (UF >= 2) {
          ZF = LF.readBits(1) ? 12 : 10
        }
        const pF = LF.readBits(3);
        let uF = 0,
          HF = 0;
        if (7 !== pF) {
          if (HF = LF.readBits(1), 1 === UF || 3 === UF) {
            const FF = LF.readBits(1),
              yF = LF.readBits(1);
            uF = FF || yF ? FF && !yF ? 2 : 1 : 3, LF.skipBits(1)
          } else uF = 1
        } else uF = 3, HF = 1;
        const rF = (LF.readBits(16) + 1) * (LF.readBits(16) + 1);
        let AF = (0, VF.rc)(EF.x).level;
        for (const VF of EF.x)
          if (rF <= VF.maxPictureSize) {
            AF = VF.level;
            break
          } const CF = hF[pF];
        return {
          profile: UF,
          level: AF,
          bitDepth: ZF,
          chromaSubsampling: uF,
          videoFullRangeFlag: HF,
          colourPrimaries: CF?.colourPrimaries ?? 2,
          transferCharacteristics: CF?.transferCharacteristics ?? 2,
          matrixCoefficients: CF?.matrixCoefficients ?? 2
        }
      },
      BF = function*(FF) {
        const LF = new NF.e(FF),
          yF = () => {
            let FF = 0;
            for (let yF = 0; yF < 8; yF++) {
              const EF = LF.readAlignedByte();
              if (FF += (127 & EF) * 2 ** (7 * yF), !(128 & EF)) break;
              if (7 === yF && 128 & EF) return null
            }
            return FF > 2 ** 32 - 1 ? null : FF
          };
        for (; LF.getBitsLeft() >= 8;) {
          LF.skipBits(1);
          const EF = LF.readBits(4),
            UF = LF.readBits(1),
            ZF = LF.readBits(1);
          let pF;
          if (LF.skipBits(1), UF && LF.skipBits(8), ZF) {
            const FF = yF();
            if (null === FF) return;
            pF = FF
          } else pF = Math.floor(LF.getBitsLeft() / 8);
          (0, VF.J)(LF.pos % 8 === 0), yield {
            type: EF,
            data: FF.subarray(LF.pos / 8, LF.pos / 8 + pF)
          }, LF.skipBits(8 * pF)
        }
      },
      oF = FF => {
        for (const {
            type: LF,
            data: yF
          }
          of BF(FF)) {
          if (1 !== LF) continue;
          const FF = new NF.e(yF),
            EF = FF.readBits(3),
            VF = (FF.readBits(1), FF.readBits(1));
          let UF = 0,
            ZF = 0,
            pF = 0;
          if (VF) UF = FF.readBits(5);
          else {
            let LF = 0;
            if (FF.readBits(1)) {
              FF.skipBits(32), FF.skipBits(32);
              if (FF.readBits(1)) {
                let LF = 0;
                for (; LF < 32 && !FF.readBits(1);) LF++;
                LF < 32 && FF.skipBits(LF)
              }
              LF = FF.readBits(1), LF && (pF = FF.readBits(5), FF.skipBits(32), FF.skipBits(5), FF.skipBits(5))
            }
            const yF = FF.readBits(1),
              EF = FF.readBits(5);
            for (let VF = 0; VF <= EF; VF++) {
              FF.skipBits(12);
              const EF = FF.readBits(5);
              if (0 === VF && (UF = EF), EF > 7) {
                const LF = FF.readBits(1);
                0 === VF && (ZF = LF)
              }
              if (LF) {
                if (FF.readBits(1)) {
                  const LF = pF + 1;
                  FF.skipBits(LF), FF.skipBits(LF), FF.skipBits(1)
                }
              }
              if (yF) {
                FF.readBits(1) && FF.skipBits(4)
              }
            }
          }
          const uF = FF.readBits(4),
            HF = FF.readBits(4),
            rF = uF + 1;
          FF.skipBits(rF);
          const AF = HF + 1;
          FF.skipBits(AF);
          let CF = 0;
          if (CF = VF ? 0 : FF.readBits(1), CF && (FF.skipBits(4), FF.skipBits(3)), FF.skipBits(1), FF.skipBits(1), FF.skipBits(1), !VF) {
            FF.skipBits(1), FF.skipBits(1), FF.skipBits(1), FF.skipBits(1);
            const LF = FF.readBits(1);
            LF && (FF.skipBits(1), FF.skipBits(1));
            let yF = 0;
            if (yF = FF.readBits(1) ? 2 : FF.readBits(1), yF > 0) {
              FF.readBits(1) || FF.skipBits(1)
            }
            LF && FF.skipBits(3)
          }
          FF.skipBits(1), FF.skipBits(1), FF.skipBits(1);
          const JF = FF.readBits(1);
          let GF = 8;
          if (2 === EF && JF) {
            GF = FF.readBits(1) ? 12 : 10
          } else EF <= 2 && (GF = JF ? 10 : 8);
          let eF = 0;
          1 !== EF && (eF = FF.readBits(1));
          let bF = 2,
            vF = 2,
            QF = 2;
          FF.readBits(1) && (bF = FF.readBits(8), vF = FF.readBits(8), QF = FF.readBits(8));
          let MF = 0,
            wF = 1,
            aF = 1,
            RF = 0;
          return eF ? MF = FF.readBits(1) : 1 === bF && 13 === vF && 0 === QF ? (MF = 1, wF = 0, aF = 0) : (MF = FF.readBits(1), 0 === EF ? (wF = 1, aF = 1) : 1 === EF ? (wF = 0, aF = 0) : 12 === GF ? (wF = FF.readBits(1), aF = wF ? FF.readBits(1) : 0) : (wF = 1, aF = 0), wF && aF && (RF = FF.readBits(2))), {
            profile: EF,
            level: UF,
            tier: ZF,
            bitDepth: GF,
            monochrome: eF,
            chromaSubsamplingX: wF,
            chromaSubsamplingY: aF,
            chromaSamplePosition: RF,
            videoFullRangeFlag: MF,
            colourPrimaries: bF,
            transferCharacteristics: vF,
            matrixCoefficients: QF
          }
        }
        return null
      },
      sF = FF => 2 !== FF.colourPrimaries || 2 !== FF.transferCharacteristics || 2 !== FF.matrixCoefficients,
      SF = FF => {
        const LF = (0, VF.ud)(FF),
          yF = LF.getUint8(9),
          EF = LF.getUint16(10, !0),
          UF = LF.getUint32(12, !0),
          ZF = LF.getInt16(16, !0),
          pF = LF.getUint8(18);
        let uF = null;
        return pF && (uF = FF.subarray(19, 21 + yF)), {
          outputChannelCount: yF,
          preSkip: EF,
          inputSampleRate: UF,
          outputGain: ZF,
          channelMappingFamily: pF,
          channelMappingTable: uF
        }
      },
      lF = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      OF = FF => {
        const LF = FF[0] >> 3,
          yF = 3 & FF[0];
        let EF;
        return EF = 0 === yF ? 1 : 1 === yF || 2 === yF ? 2 : 63 & FF[1], {
          durationInSamples: lF[LF] * EF
        }
      },
      jF = FF => {
        if (FF.length < 7) throw new Error("Setup header is too short.");
        if (5 !== FF[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...FF.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const LF = FF.length,
          yF = new Uint8Array(LF);
        for (let NF = 0; NF < LF; NF++) yF[NF] = FF[LF - 1 - NF];
        const EF = new NF.e(yF);
        let VF = 0;
        for (; EF.getBitsLeft() > 97;)
          if (1 === EF.readBits(1)) {
            VF = EF.pos;
            break
          } if (0 === VF) throw new Error("Invalid Setup header: framing bit not found.");
        let UF = 0,
          ZF = !1,
          pF = 0;
        for (; EF.getBitsLeft() >= 97;) {
          const FF = EF.pos,
            LF = EF.readBits(8),
            yF = EF.readBits(16),
            VF = EF.readBits(16);
          if (LF > 63 || 0 !== yF || 0 !== VF) {
            EF.pos = FF;
            break
          }
          if (EF.skipBits(1), UF++, UF > 64) break;
          EF.clone().readBits(6) + 1 === UF && (ZF = !0, pF = UF)
        }
        if (!ZF) throw new Error("Invalid Setup header: mode header not found.");
        if (pF > 63) throw new Error(`Unsupported mode count: ${pF}.`);
        const uF = pF;
        EF.pos = 0, EF.skipBits(VF);
        const HF = Array(uF).fill(0);
        for (let NF = uF - 1; NF >= 0; NF--) EF.skipBits(40), HF[NF] = EF.readBits(1);
        return {
          modeBlockflags: HF
        }
      },
      YF = (FF, LF, yF) => {
        switch (FF) {
          case "avc":
            for (const FF of ((FF, LF) => {
                if (LF.description) {
                  const yF = 3 & (0, VF.wd)(LF.description)[4];
                  return CF(FF, yF + 1)
                }
                return AF(FF)
              })(yF, LF)) {
              const LF = yF[FF.offset],
                EF = JF(LF);
              if (EF >= uF.NON_IDR_SLICE && EF <= uF.SLICE_DPC) return "delta";
              if (EF === uF.IDR) return "key";
              if (EF === uF.SEI && !(0, VF.Hb)()) {
                const LF = yF.subarray(FF.offset, FF.offset + FF.length),
                  EF = GF(LF);
                let UF = 1;
                do {
                  let FF = 0;
                  for (;;) {
                    const LF = EF[UF++];
                    if (void 0 === LF) break;
                    if (FF += LF, LF < 255) break
                  }
                  let LF = 0;
                  for (;;) {
                    const FF = EF[UF++];
                    if (void 0 === FF) break;
                    if (LF += FF, FF < 255) break
                  }
                  if (FF === 6) {
                    const FF = new NF.e(EF);
                    FF.pos = 8 * UF;
                    const LF = (0, VF.Rc)(FF),
                      yF = FF.readBits(1);
                    if (0 === LF && 1 === yF) return "key"
                  }
                  UF += LF
                } while (UF < EF.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const FF of gF(yF, LF)) {
              const LF = fF(yF[FF.offset]);
              if (LF < HF.BLA_W_LP) return "delta";
              if (LF <= HF.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & yF[0]) ? "key" : "delta";
          case "vp9": {
            const FF = new NF.e(yF);
            if (2 !== FF.readBits(2)) return null;
            const LF = FF.readBits(1);
            3 === (FF.readBits(1) << 1) + LF && FF.skipBits(1);
            if (FF.readBits(1)) return null;
            return 0 === FF.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let FF = !1;
            for (const {
                type: LF,
                data: EF
              }
              of BF(yF))
              if (1 === LF) {
                const LF = new NF.e(EF);
                LF.skipBits(4), FF = !!LF.readBits(1)
              } else if (3 === LF || 6 === LF || 7 === LF) {
              if (FF) return "key";
              const LF = new NF.e(EF);
              if (LF.readBits(1)) return null;
              return 0 === LF.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, VF.H)(FF), (0, VF.J)(!1)
        }
      };
    var xF;
    ! function(FF) {
      FF[FF.STREAMINFO = 0] = "STREAMINFO", FF[FF.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", FF[FF.PICTURE = 6] = "PICTURE"
    }(xF || (xF = {}));
    const TF = (FF, LF, yF) => {
        const EF = [FF],
          UF = VF.qd.encode(rF.d);
        let ZF = new Uint8Array(4 + UF.length),
          pF = new DataView(ZF.buffer);
        pF.setUint32(0, UF.length, !0), ZF.set(UF, 4), EF.push(ZF);
        const uF = [],
          HF = (FF, LF) => {
            const yF = `${FF}=${LF}`,
              UF = VF.qd.encode(yF);
            ZF = new Uint8Array(4 + UF.length), pF = new DataView(ZF.buffer), pF.setUint32(0, UF.length, !0), ZF.set(UF, 4), EF.push(ZF), uF.push(FF)
          };
        for (const {
            key: rF,
            value: GF
          }
          of(0, VF.nc)(LF)) switch (rF) {
          case "title":
            HF("TITLE", GF);
            break;
          case "description":
            HF("DESCRIPTION", GF);
            break;
          case "artist":
            HF("ARTIST", GF);
            break;
          case "album":
            HF("ALBUM", GF);
            break;
          case "albumArtist":
            HF("ALBUMARTIST", GF);
            break;
          case "genre":
            HF("GENRE", GF);
            break;
          case "date":
            HF("DATE", GF.toISOString().slice(0, 10));
            break;
          case "comment":
            HF("COMMENT", GF);
            break;
          case "lyrics":
            HF("LYRICS", GF);
            break;
          case "trackNumber":
            HF("TRACKNUMBER", GF.toString());
            break;
          case "tracksTotal":
            HF("TRACKTOTAL", GF.toString());
            break;
          case "discNumber":
            HF("DISCNUMBER", GF.toString());
            break;
          case "discsTotal":
            HF("DISCTOTAL", GF.toString());
            break;
          case "beatsPerMinute":
            HF("BPM", GF.toString());
            break;
          case "images":
            if (!yF) break;
            for (const FF of GF) {
              const LF = "coverFront" === FF.kind ? 3 : "coverBack" === FF.kind ? 4 : 0,
                yF = new Uint8Array(FF.mimeType.length);
              for (let VF = 0; VF < FF.mimeType.length; VF++) yF[VF] = FF.mimeType.charCodeAt(VF);
              const EF = VF.qd.encode(FF.description ?? ""),
                UF = new Uint8Array(8 + yF.length + 4 + EF.length + 16 + 4 + FF.data.length),
                ZF = (0, VF.ud)(UF);
              ZF.setUint32(0, LF, !1), ZF.setUint32(4, yF.length, !1), UF.set(yF, 8), ZF.setUint32(8 + yF.length, EF.length, !1), UF.set(EF, 12 + yF.length), ZF.setUint32(28 + yF.length + EF.length, FF.data.length, !1), UF.set(FF.data, 32 + yF.length + EF.length);
              HF("METADATA_BLOCK_PICTURE", (0, VF.P)(UF))
            }
            break;
          case "raw":
            break;
          default:
            (0, VF.H)(rF)
        }
        if (LF.raw)
          for (const VF in LF.raw) {
            const FF = LF.raw[VF] ?? LF.raw[VF.toLowerCase()];
            if ("vendor" !== VF && null != FF && !uF.includes(VF))
              if ("string" === typeof FF) HF(VF, FF);
              else if (Array.isArray(FF)) {
              if (FF.every((FF => "string" === typeof FF)))
                for (const LF of FF) HF(VF, LF)
            }
          }
        const NF = new Uint8Array(4);
        (0, VF.ud)(NF).setUint32(0, uF.length, !0), EF.splice(2, 0, NF);
        const AF = EF.reduce(((FF, LF) => FF + LF.length), 0),
          CF = new Uint8Array(AF);
        let JF = 0;
        for (const VF of EF) CF.set(VF, JF), JF += VF.length;
        return CF
      },
      iF = FF => {
        if (FF.length < 7) return null;
        if (11 !== FF[0] || 119 !== FF[1]) return null;
        const LF = new NF.e(FF);
        LF.skipBits(16), LF.skipBits(16);
        const yF = LF.readBits(2);
        if (3 === yF) return null;
        const EF = LF.readBits(6),
          VF = LF.readBits(5);
        if (VF > 8) return null;
        const UF = LF.readBits(3),
          ZF = LF.readBits(3);
        0 !== (1 & ZF) && 1 !== ZF && LF.skipBits(2), 0 !== (4 & ZF) && LF.skipBits(2), 2 === ZF && LF.skipBits(2);
        return {
          fscod: yF,
          bsid: VF,
          bsmod: UF,
          acmod: ZF,
          lfeon: LF.readBits(1),
          bitRateCode: Math.floor(EF / 2)
        }
      },
      dF = new Uint8Array([5, 4, 65, 67, 45, 51]),
      FL = new Uint8Array([5, 4, 69, 65, 67, 51]),
      LL = [1, 2, 3, 6],
      yL = FF => {
        if (FF.length < 6) return null;
        if (11 !== FF[0] || 119 !== FF[1]) return null;
        const LF = new NF.e(FF);
        LF.skipBits(16);
        const yF = LF.readBits(2);
        if (LF.skipBits(3), 0 !== yF && 2 !== yF) return null;
        const EF = LF.readBits(11),
          VF = LF.readBits(2);
        let UF, uF = 0;
        3 === VF ? (uF = LF.readBits(2), UF = 3) : UF = LF.readBits(2);
        const HF = LF.readBits(3),
          rF = LF.readBits(1),
          AF = LF.readBits(5);
        if (AF < 11 || AF > 16) return null;
        const CF = LL[UF];
        let JF;
        JF = VF < 3 ? ZF[VF] / 1e3 : pF[uF] / 1e3;
        return {
          dataRate: Math.round((EF + 1) * JF / (16 * CF)),
          substreams: [{
            fscod: VF,
            fscod2: uF,
            bsid: AF,
            bsmod: 0,
            acmod: HF,
            lfeon: rF,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      EL = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      VL = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      UL = [16, 16, 20, 20, 0, 24, 24, 0],
      ZL = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      pL = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      uL = [32e3, 44100, 48e3, 0],
      HL = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      NL = [512, 1024, 2048, 4096],
      rL = FF => {
        const LF = AL(FF),
          yF = (0, VF.ud)(FF);
        let EF = LF ? 4 * Math.ceil(LF.frameSize / 4) : 0,
          UF = null;
        for (; EF + 4 <= FF.length && 1683496997 === yF.getUint32(EF);) {
          const LF = CL(FF.subarray(EF));
          if (!LF) break;
          UF ??= LF, EF += LF.frameSize
        }
        if (LF) return {
          frameSize: UF ? EF : LF.frameSize,
          sampleRate: LF.sampleRate,
          numberOfChannels: LF.numberOfChannels,
          sampleCount: LF.sampleCount,
          channelLayout: LF.channelLayout,
          pcmResolution: LF.pcmResolution,
          bitRate: LF.bitRate,
          core: LF,
          hasExtensions: null !== UF
        };
        if (!UF?.asset) return null;
        const {
          asset: ZF
        } = UF;
        return {
          frameSize: EF,
          sampleRate: ZF.sampleRate,
          numberOfChannels: ZF.numberOfChannels,
          sampleCount: ZF.sampleCount,
          channelLayout: ZF.channelLayout,
          pcmResolution: ZF.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      AL = FF => {
        if (FF.length < 18) return null;
        if (127 !== FF[0] || 254 !== FF[1] || 128 !== FF[2] || 1 !== FF[3]) return null;
        const LF = new NF.e(FF);
        if (LF.skipBits(32), LF.skipBits(1), 31 !== LF.readBits(5)) return null;
        const yF = LF.readBits(1),
          EF = LF.readBits(7) + 1;
        if (EF % 8 !== 0) return null;
        const VF = LF.readBits(14) + 1;
        if (VF < 96) return null;
        const UF = LF.readBits(6);
        if (UF >= ZL.length) return null;
        const ZF = EL[LF.readBits(4)];
        if (0 === ZF) return null;
        const pF = VL[LF.readBits(5)];
        if (0 !== LF.readBits(1)) return null;
        LF.skipBits(4), LF.skipBits(5);
        const uF = LF.readBits(2);
        if (3 === uF) return null;
        LF.skipBits(1), yF && LF.skipBits(16), LF.skipBits(7);
        const HF = UL[LF.readBits(3)];
        if (0 === HF) return null;
        const rF = 0 !== uF;
        return {
          frameSize: VF,
          sampleRate: ZF,
          numberOfChannels: ZL[UF] + (rF ? 1 : 0),
          sampleCount: 32 * EF,
          channelLayout: pL[UF] | (rF ? 8 : 0),
          amode: UF,
          lfePresent: rF,
          bitRate: pF,
          pcmResolution: HF
        }
      },
      CL = FF => {
        if (FF.length < 10) return null;
        if (100 !== FF[0] || 88 !== FF[1] || 32 !== FF[2] || 37 !== FF[3]) return null;
        const LF = new NF.e(FF);
        LF.skipBits(32), LF.skipBits(8);
        const yF = LF.readBits(2),
          EF = LF.readBits(1),
          UF = 8 + 4 * EF,
          ZF = 16 + 4 * EF;
        LF.skipBits(UF);
        const pF = LF.readBits(ZF) + 1,
          uF = {
            frameSize: pF,
            asset: null
          };
        if (!LF.readBits(1)) return uF;
        const HF = uL[LF.readBits(2)],
          rF = 512 * (LF.readBits(3) + 1);
        LF.readBits(1) && LF.skipBits(36);
        const AF = LF.readBits(3) + 1,
          CF = LF.readBits(3) + 1,
          JF = [];
        for (let VF = 0; VF < AF; VF++) JF.push(LF.readBits(yF + 1));
        for (const NF of JF) LF.skipBits(8 * (0, VF.Mc)(NF));
        if (LF.readBits(1)) {
          LF.skipBits(2);
          const FF = LF.readBits(2) + 1 << 2,
            yF = LF.readBits(2) + 1;
          LF.skipBits(yF * FF)
        }
        for (let VF = 0; VF < CF; VF++) LF.skipBits(ZF);
        LF.skipBits(9), LF.skipBits(3), LF.readBits(1) && LF.skipBits(4), LF.readBits(1) && LF.skipBits(24), LF.readBits(1) && LF.skipBits(8 * (LF.readBits(10) + 1));
        const GF = LF.readBits(5) + 1,
          eF = HL[LF.readBits(4)],
          bF = LF.readBits(8) + 1;
        let vF = 0;
        if (LF.readBits(1) && (bF > 2 && LF.skipBits(1), bF > 6 && LF.skipBits(1), LF.readBits(1))) {
          const FF = LF.readBits(2) + 1 << 2;
          vF = LF.readBits(FF)
        }
        return 0 === HF || LF.getBitsLeft() < 0 ? uF : {
          frameSize: pF,
          asset: {
            sampleRate: eF,
            numberOfChannels: bF,
            sampleCount: Math.round(rF * eF / HF),
            channelLayout: vF,
            pcmResolution: GF
          }
        }
      },
      JL = FF => {
        const LF = new Uint8Array(20),
          yF = (0, VF.ud)(LF);
        yF.setUint32(0, FF.sampleRate), yF.setUint32(4, FF.bitRate), yF.setUint32(8, FF.bitRate), LF[12] = FF.pcmResolution;
        const EF = FF.core && !FF.hasExtensions ? 1 : 0,
          UF = new NF.e(LF);
        return UF.seekToByte(13), UF.writeBits(2, Math.max(NL.indexOf(FF.sampleCount), 0)), UF.writeBits(5, EF), UF.writeBits(1, FF.core?.lfePresent ? 1 : 0), UF.writeBits(6, FF.core?.amode ?? 0), UF.writeBits(14, FF.core ? FF.core.frameSize - 1 : 0), UF.writeBits(1, 0), UF.writeBits(3, 0), UF.writeBits(16, FF.channelLayout), UF.writeBits(1, 0), UF.writeBits(1, 0), UF.writeBits(1, 0), UF.writeBits(5, 0), LF
      }
  },
  43044: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => RF,
      B: () => QF,
      E: () => aF,
      I: () => wF,
      K: () => MF,
      L: () => kF,
      O: () => XF,
      S: () => tF,
      V: () => fF,
      X: () => mF,
      _: () => hF,
      cb: () => KF,
      e: () => uF,
      f: () => NF,
      j: () => pF,
      n: () => qF,
      r: () => ZF,
      u: () => HF,
      v: () => UF,
      x: () => AF
    });
    var EF = yF(43048),
      VF = yF(43012);
    const UF = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      ZF = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      pF = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      uF = [...pF, ...ZF],
      HF = ["webvtt"],
      NF = [{
        maxMacroblocks: 99,
        maxBitrate: 64e3,
        maxDpbMbs: 396,
        level: 10
      }, {
        maxMacroblocks: 396,
        maxBitrate: 192e3,
        maxDpbMbs: 900,
        level: 11
      }, {
        maxMacroblocks: 396,
        maxBitrate: 384e3,
        maxDpbMbs: 2376,
        level: 12
      }, {
        maxMacroblocks: 396,
        maxBitrate: 768e3,
        maxDpbMbs: 2376,
        level: 13
      }, {
        maxMacroblocks: 396,
        maxBitrate: 2e6,
        maxDpbMbs: 2376,
        level: 20
      }, {
        maxMacroblocks: 792,
        maxBitrate: 4e6,
        maxDpbMbs: 4752,
        level: 21
      }, {
        maxMacroblocks: 1620,
        maxBitrate: 4e6,
        maxDpbMbs: 8100,
        level: 22
      }, {
        maxMacroblocks: 1620,
        maxBitrate: 1e7,
        maxDpbMbs: 8100,
        level: 30
      }, {
        maxMacroblocks: 3600,
        maxBitrate: 14e6,
        maxDpbMbs: 18e3,
        level: 31
      }, {
        maxMacroblocks: 5120,
        maxBitrate: 2e7,
        maxDpbMbs: 20480,
        level: 32
      }, {
        maxMacroblocks: 8192,
        maxBitrate: 2e7,
        maxDpbMbs: 32768,
        level: 40
      }, {
        maxMacroblocks: 8192,
        maxBitrate: 5e7,
        maxDpbMbs: 32768,
        level: 41
      }, {
        maxMacroblocks: 8704,
        maxBitrate: 5e7,
        maxDpbMbs: 34816,
        level: 42
      }, {
        maxMacroblocks: 22080,
        maxBitrate: 135e6,
        maxDpbMbs: 110400,
        level: 50
      }, {
        maxMacroblocks: 36864,
        maxBitrate: 24e7,
        maxDpbMbs: 184320,
        level: 51
      }, {
        maxMacroblocks: 36864,
        maxBitrate: 24e7,
        maxDpbMbs: 184320,
        level: 52
      }, {
        maxMacroblocks: 139264,
        maxBitrate: 24e7,
        maxDpbMbs: 696320,
        level: 60
      }, {
        maxMacroblocks: 139264,
        maxBitrate: 48e7,
        maxDpbMbs: 696320,
        level: 61
      }, {
        maxMacroblocks: 139264,
        maxBitrate: 8e8,
        maxDpbMbs: 696320,
        level: 62
      }],
      rF = [{
        maxPictureSize: 36864,
        maxBitrate: 128e3,
        tier: "L",
        level: 30
      }, {
        maxPictureSize: 122880,
        maxBitrate: 15e5,
        tier: "L",
        level: 60
      }, {
        maxPictureSize: 245760,
        maxBitrate: 3e6,
        tier: "L",
        level: 63
      }, {
        maxPictureSize: 552960,
        maxBitrate: 6e6,
        tier: "L",
        level: 90
      }, {
        maxPictureSize: 983040,
        maxBitrate: 1e7,
        tier: "L",
        level: 93
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 12e6,
        tier: "L",
        level: 120
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 3e7,
        tier: "H",
        level: 120
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 2e7,
        tier: "L",
        level: 123
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 5e7,
        tier: "H",
        level: 123
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 25e6,
        tier: "L",
        level: 150
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 1e8,
        tier: "H",
        level: 150
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 4e7,
        tier: "L",
        level: 153
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 16e7,
        tier: "H",
        level: 153
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 6e7,
        tier: "L",
        level: 156
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 24e7,
        tier: "H",
        level: 156
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 6e7,
        tier: "L",
        level: 180
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        tier: "H",
        level: 180
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 12e7,
        tier: "L",
        level: 183
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 48e7,
        tier: "H",
        level: 183
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        tier: "L",
        level: 186
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 8e8,
        tier: "H",
        level: 186
      }],
      AF = [{
        maxPictureSize: 36864,
        maxBitrate: 2e5,
        level: 10
      }, {
        maxPictureSize: 73728,
        maxBitrate: 8e5,
        level: 11
      }, {
        maxPictureSize: 122880,
        maxBitrate: 18e5,
        level: 20
      }, {
        maxPictureSize: 245760,
        maxBitrate: 36e5,
        level: 21
      }, {
        maxPictureSize: 552960,
        maxBitrate: 72e5,
        level: 30
      }, {
        maxPictureSize: 983040,
        maxBitrate: 12e6,
        level: 31
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 18e6,
        level: 40
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 3e7,
        level: 41
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 6e7,
        level: 50
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 12e7,
        level: 51
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 18e7,
        level: 52
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 18e7,
        level: 60
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        level: 61
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 48e7,
        level: 62
      }],
      CF = [{
        maxPictureSize: 147456,
        maxBitrate: 15e5,
        tier: "M",
        level: 0
      }, {
        maxPictureSize: 278784,
        maxBitrate: 3e6,
        tier: "M",
        level: 1
      }, {
        maxPictureSize: 665856,
        maxBitrate: 6e6,
        tier: "M",
        level: 4
      }, {
        maxPictureSize: 1065024,
        maxBitrate: 1e7,
        tier: "M",
        level: 5
      }, {
        maxPictureSize: 2359296,
        maxBitrate: 12e6,
        tier: "M",
        level: 8
      }, {
        maxPictureSize: 2359296,
        maxBitrate: 3e7,
        tier: "H",
        level: 8
      }, {
        maxPictureSize: 2359296,
        maxBitrate: 2e7,
        tier: "M",
        level: 9
      }, {
        maxPictureSize: 2359296,
        maxBitrate: 5e7,
        tier: "H",
        level: 9
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 3e7,
        tier: "M",
        level: 12
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 1e8,
        tier: "H",
        level: 12
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 4e7,
        tier: "M",
        level: 13
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 16e7,
        tier: "H",
        level: 13
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 6e7,
        tier: "M",
        level: 14
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 24e7,
        tier: "H",
        level: 14
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 6e7,
        tier: "M",
        level: 15
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        tier: "H",
        level: 15
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 6e7,
        tier: "M",
        level: 16
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        tier: "H",
        level: 16
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 1e8,
        tier: "M",
        level: 17
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 48e7,
        tier: "H",
        level: 17
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 16e7,
        tier: "M",
        level: 18
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 8e8,
        tier: "H",
        level: 18
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 16e7,
        tier: "M",
        level: 19
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 8e8,
        tier: "H",
        level: 19
      }],
      JF = ".01.01.01.01.00",
      GF = ".0.110.01.01.01.0",
      eF = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      bF = ["dtsc", "dtsh", "dtsl", "dtse"],
      vF = [{
        fourCc: "apco",
        bitrate: 45e6,
        alpha: !1
      }, {
        fourCc: "apcs",
        bitrate: 102e6,
        alpha: !1
      }, {
        fourCc: "apcn",
        bitrate: 147e6,
        alpha: !1
      }, {
        fourCc: "apch",
        bitrate: 22e7,
        alpha: !1
      }, {
        fourCc: "ap4h",
        bitrate: 33e7,
        alpha: !0
      }, {
        fourCc: "ap4x",
        bitrate: 5e8,
        alpha: !0
      }],
      QF = (FF, LF, yF, EF, UF) => {
        if ("avc" === FF) {
          const FF = 100,
            UF = Math.ceil(LF / 16) * Math.ceil(yF / 16),
            ZF = NF.find((FF => UF <= FF.maxMacroblocks && EF <= FF.maxBitrate)) ?? (0, VF.rc)(NF),
            pF = ZF ? ZF.level : 0;
          return `avc1.${FF.toString(16).padStart(2,"0")}${"00"}${pF.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === FF) {
          const FF = "",
            UF = 1,
            ZF = "6",
            pF = LF * yF,
            uF = rF.find((FF => pF <= FF.maxPictureSize && EF <= FF.maxBitrate)) ?? (0, VF.rc)(rF),
            HF = "B0";
          return `hev1.${FF}${UF}.${ZF}.${uF.tier}${uF.level}.${HF}`
        }
        if ("vp8" === FF) return "vp8";
        if ("vp9" === FF) {
          const FF = LF * yF,
            UF = "08";
          return `vp09.${"00"}.${(AF.find((LF=>FF<=LF.maxPictureSize&&EF<=LF.maxBitrate))??(0,VF.rc)(AF)).level.toString().padStart(2,"0")}.${UF}`
        }
        if ("av1" === FF) {
          const FF = 0,
            UF = LF * yF,
            ZF = CF.find((FF => UF <= FF.maxPictureSize && EF <= FF.maxBitrate)) ?? (0, VF.rc)(CF),
            pF = "08";
          return `av01.${FF}.${ZF.level.toString().padStart(2,"0")}${ZF.tier}.${pF}`
        }
        if ("prores" === FF) {
          const FF = 2073600,
            VF = Math.pow(LF * yF / FF, .95),
            ZF = vF.filter((FF => FF.alpha === UF));
          let pF = ZF[0].fourCc,
            uF = 1 / 0;
          for (const {
              fourCc: LF,
              bitrate: yF
            }
            of ZF) {
            const FF = Math.abs(yF * VF - EF);
            FF < uF && (uF = FF, pF = LF)
          }
          return pF
        }
        throw (0, VF.H)(FF), new TypeError(`Unhandled codec '${String(FF)}'.`)
      },
      MF = FF => {
        const LF = FF.split(".");
        return [1, 1, Number(LF[1]), 2, 1, Number(LF[2]), 3, 1, Number(LF[3]), 4, 1, LF[4] ? Number(LF[4]) : 1]
      },
      wF = FF => {
        const LF = FF.split("."),
          yF = Number(LF[1]),
          EF = LF[2],
          VF = (yF << 5) + Number(EF.slice(0, -1)),
          UF = "H" === EF.slice(-1) ? 1 : 0,
          ZF = Number(LF[3]);
        return [129, VF, (UF << 7) + ((8 === ZF ? 0 : 1) << 6) + ((12 === ZF ? 1 : 0) << 5) + ((LF[4] ? Number(LF[4]) : 0) << 4) + ((LF[5] ? Number(LF[5][0]) : 1) << 3) + ((LF[5] ? Number(LF[5][1]) : 1) << 2) + (LF[5] ? Number(LF[5][2]) : 0), 0]
      },
      aF = FF => {
        const {
          codec: LF,
          codecDescription: yF,
          colorSpace: UF,
          avcCodecInfo: ZF,
          hevcCodecInfo: pF,
          vp9CodecInfo: uF,
          av1CodecInfo: HF,
          proresFormat: NF
        } = FF;
        if ("avc" === LF) {
          if ((0, VF.J)(null !== FF.avcType), ZF) {
            const LF = new Uint8Array([ZF.avcProfileIndication, ZF.profileCompatibility, ZF.avcLevelIndication]);
            return `avc${FF.avcType}.${(0,VF.T)(LF)}`
          }
          if (!yF || yF.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${FF.avcType}.${(0,VF.T)(yF.subarray(1,4))}`
        }
        if ("hevc" === LF) {
          let FF, LF, EF, UF, ZF, uF;
          if (pF) FF = pF.generalProfileSpace, LF = pF.generalProfileIdc, EF = (0, VF.Zc)(pF.generalProfileCompatibilityFlags), UF = pF.generalTierFlag, ZF = pF.generalLevelIdc, uF = [...pF.generalConstraintIndicatorFlags];
          else {
            if (!yF || yF.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const pF = (0, VF.ud)(yF),
              HF = pF.getUint8(1);
            FF = HF >> 6 & 3, LF = 31 & HF, EF = (0, VF.Zc)(pF.getUint32(2)), UF = HF >> 5 & 1, ZF = pF.getUint8(12), uF = [];
            for (let FF = 0; FF < 6; FF++) uF.push(pF.getUint8(6 + FF))
          }
          let HF = "hev1.";
          for (HF += ["", "A", "B", "C"][FF] + LF, HF += ".", HF += EF.toString(16).toUpperCase(), HF += ".", HF += 0 === UF ? "L" : "H", HF += ZF; uF.length > 0 && 0 === uF[uF.length - 1];) uF.pop();
          return uF.length > 0 && (HF += ".", HF += uF.map((FF => FF.toString(16).toUpperCase())).join(".")), HF
        }
        if ("vp8" === LF) return "vp8";
        if ("vp9" === LF) {
          if (!uF) {
            const LF = FF.width * FF.height;
            let yF = (0, VF.rc)(AF).level;
            for (const FF of AF)
              if (LF <= FF.maxPictureSize) {
                yF = FF.level;
                break
              } return `vp09.00.${yF.toString().padStart(2,"0")}.08`
          }
          let LF = `vp09.${uF.profile.toString().padStart(2,"0")}.${uF.level.toString().padStart(2,"0")}.${uF.bitDepth.toString().padStart(2,"0")}.${uF.chromaSubsampling.toString().padStart(2,"0")}`;
          return LF += `.${uF.colourPrimaries.toString().padStart(2,"0")}.${uF.transferCharacteristics.toString().padStart(2,"0")}.${uF.matrixCoefficients.toString().padStart(2,"0")}.${uF.videoFullRangeFlag.toString().padStart(2,"0")}`, LF.endsWith(JF) && (LF = LF.slice(0, -15)), LF
        }
        if ("av1" === LF) {
          if (!HF) {
            const LF = FF.width * FF.height;
            let yF = (0, VF.rc)(AF).level;
            for (const FF of AF)
              if (LF <= FF.maxPictureSize) {
                yF = FF.level;
                break
              } return `av01.0.${yF.toString().padStart(2,"0")}M.08`
          }
          const LF = HF.profile,
            yF = HF.level.toString().padStart(2, "0"),
            ZF = HF.tier ? "H" : "M",
            pF = HF.bitDepth.toString().padStart(2, "0"),
            uF = HF.monochrome ? "1" : "0",
            NF = 100 * HF.chromaSubsamplingX + 10 * HF.chromaSubsamplingY + 1 * (HF.chromaSubsamplingX && HF.chromaSubsamplingY ? HF.chromaSamplePosition : 0);
          let rF, CF, JF, eF;
          (0, EF.o)(HF) ? (rF = HF.colourPrimaries, CF = HF.transferCharacteristics, JF = HF.matrixCoefficients, eF = HF.videoFullRangeFlag) : (rF = UF?.primaries ? VF.c[UF.primaries] : 1, CF = UF?.transfer ? VF.s[UF.transfer] : 1, JF = UF?.matrix ? VF.l[UF.matrix] : 1, eF = UF?.fullRange ? 1 : 0);
          let bF = `av01.${LF}.${yF}${ZF}.${pF}`;
          return bF += `.${uF}.${NF.toString().padStart(3,"0")}`, bF += `.${rF.toString().padStart(2,"0")}`, bF += `.${CF.toString().padStart(2,"0")}`, bF += `.${JF.toString().padStart(2,"0")}`, bF += `.${eF}`, bF.endsWith(GF) && (bF = bF.slice(0, -17)), bF
        }
        if ("prores" === LF) return NF ?? "apch";
        throw null !== LF && (0, VF.H)(LF), new TypeError(`Unhandled codec '${LF}'.`)
      },
      RF = (FF, LF, yF) => {
        if ("aac" === FF) return LF >= 2 && yF <= 24e3 ? "mp4a.40.29" : yF <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === FF) return "mp3";
        if ("opus" === FF) return "opus";
        if ("vorbis" === FF) return "vorbis";
        if ("flac" === FF) return "flac";
        if ("ac3" === FF) return "ac-3";
        if ("eac3" === FF) return "ec-3";
        if ("dts" === FF) return "dtsc";
        if (ZF.includes(FF)) return FF;
        throw new TypeError(`Unhandled codec '${FF}'.`)
      },
      qF = 48e3,
      gF = /^pcm-([usf])(\d+)(be)?$/,
      fF = FF => {
        if ((0, VF.J)(ZF.includes(FF)), "ulaw" === FF) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === FF) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const LF = gF.exec(FF);
        let yF;
        (0, VF.J)(LF), yF = "u" === LF[1] ? "unsigned" : "s" === LF[1] ? "signed" : "float";
        return {
          dataType: yF,
          sampleSize: Number(LF[2]) / 8,
          littleEndian: "be" !== LF[3],
          silentValue: "pcm-u8" === FF ? 128 : 0
        }
      },
      tF = FF => FF.startsWith("avc1") || FF.startsWith("avc3") ? "avc" : FF.startsWith("hev1") || FF.startsWith("hvc1") ? "hevc" : "vp8" === FF ? "vp8" : FF.startsWith("vp09") ? "vp9" : FF.startsWith("av01") ? "av1" : eF.includes(FF) ? "prores" : "mp3" === FF || "mp4a.69" === FF || "mp4a.6B" === FF || "mp4a.6b" === FF || "mp4a.40.34" === FF ? "mp3" : FF.startsWith("mp4a.40.") || "mp4a.67" === FF ? "aac" : "opus" === FF || "Opus" === FF ? "opus" : "vorbis" === FF ? "vorbis" : "flac" === FF ? "flac" : "ac-3" === FF || "ac3" === FF ? "ac3" : "ec-3" === FF || "eac3" === FF ? "eac3" : bF.includes(FF) ? "dts" : "ulaw" === FF ? "ulaw" : "alaw" === FF ? "alaw" : gF.test(FF) ? FF : "webvtt" === FF ? "webvtt" : null,
      XF = FF => "avc" === FF ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === FF ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      kF = FF => "aac" === FF ? {
        aac: {
          format: "aac"
        }
      } : "opus" === FF ? {
        opus: {
          format: "opus"
        }
      } : {},
      PF = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...eF],
      nF = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      IF = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      DF = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      WF = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      KF = (FF, LF) => {
        if (!FF) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof FF) throw new TypeError("Video chunk metadata must be an object.");
        if (!FF.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof FF.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof FF.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!PF.some((LF => FF.decoderConfig.codec.startsWith(LF)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(FF.decoderConfig.codedWidth) || FF.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(FF.decoderConfig.codedHeight) || FF.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== FF.decoderConfig.displayAspectWidth && (!Number.isInteger(FF.decoderConfig.displayAspectWidth) || FF.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== FF.decoderConfig.displayAspectHeight && (!Number.isInteger(FF.decoderConfig.displayAspectHeight) || FF.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== FF.decoderConfig.displayAspectWidth !== (void 0 !== FF.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== FF.decoderConfig.description && !(0, VF.Db)(FF.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== FF.decoderConfig.colorSpace) {
          const {
            colorSpace: LF
          } = FF.decoderConfig;
          if ("object" !== typeof LF) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const yF = Object.keys(VF.c);
          if (null != LF.primaries && !yF.includes(LF.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${yF.join(", ")}.`);
          const EF = Object.keys(VF.s);
          if (null != LF.transfer && !EF.includes(LF.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${EF.join(", ")}.`);
          const UF = Object.keys(VF.l);
          if (null != LF.matrix && !UF.includes(LF.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${UF.join(", ")}.`);
          if (null != LF.fullRange && "boolean" !== typeof LF.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (FF.decoderConfig.codec.startsWith("avc1") || FF.decoderConfig.codec.startsWith("avc3")) {
          if (!nF.test(FF.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (FF.decoderConfig.codec.startsWith("hev1") || FF.decoderConfig.codec.startsWith("hvc1")) {
          if (!IF.test(FF.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (FF.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== FF.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (FF.decoderConfig.codec.startsWith("vp09")) {
          if (!DF.test(FF.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (FF.decoderConfig.codec.startsWith("av01")) {
          if (!WF.test(FF.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (eF.some((LF => FF.decoderConfig.codec.startsWith(LF))) && !eF.some((LF => FF.decoderConfig.codec === LF))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${eF.join(", ")}.`);
        if (null !== LF && tF(FF.decoderConfig.codec) !== LF) throw new TypeError(`Video chunk metadata decoder configuration codec string '${FF.decoderConfig.codec}' does not fit to the track codec '${LF}'.`)
      },
      cF = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      mF = (FF, LF) => {
        if (!FF) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof FF) throw new TypeError("Audio chunk metadata must be an object.");
        if (!FF.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof FF.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof FF.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!cF.some((LF => FF.decoderConfig.codec.startsWith(LF)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(FF.decoderConfig.sampleRate) || FF.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(FF.decoderConfig.numberOfChannels) || FF.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== FF.decoderConfig.description && !(0, VF.Db)(FF.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (FF.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== FF.decoderConfig.codec && "mp4a.6B" !== FF.decoderConfig.codec && "mp4a.6b" !== FF.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(FF.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (FF.decoderConfig.codec.startsWith("mp3") || FF.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== FF.decoderConfig.codec && "mp4a.69" !== FF.decoderConfig.codec && "mp4a.6B" !== FF.decoderConfig.codec && "mp4a.6b" !== FF.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (FF.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== FF.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (FF.decoderConfig.description && FF.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (FF.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== FF.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!FF.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (FF.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== FF.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const LF = 42;
          if (!FF.decoderConfig.description || FF.decoderConfig.description.byteLength < LF) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (FF.decoderConfig.codec.startsWith("ac-3") || FF.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== FF.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (FF.decoderConfig.codec.startsWith("ec-3") || FF.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== FF.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (FF.decoderConfig.codec.startsWith("dts")) {
          if (!bF.includes(FF.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${bF.join(", ")}.`)
        } else if ((FF.decoderConfig.codec.startsWith("pcm") || FF.decoderConfig.codec.startsWith("ulaw") || FF.decoderConfig.codec.startsWith("alaw")) && !ZF.includes(FF.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${ZF.join(", ")}).`);
        if (null !== LF && tF(FF.decoderConfig.codec) !== LF) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${FF.decoderConfig.codec}' does not fit to the track codec '${LF}'.`)
      },
      hF = FF => {
        if (!FF) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof FF) throw new TypeError("Subtitle metadata must be an object.");
        if (!FF.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof FF.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof FF.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43090: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => AF,
      e: () => rF,
      f: () => bF,
      h: () => uF,
      j: () => vF,
      k: () => HF,
      o: () => ZF
    });
    var EF = yF(43044),
      VF = yF(43012),
      UF = yF(43097);
    new Map, new Map;
    const ZF = FF => {
        if (!FF || "object" !== typeof FF) throw new TypeError("Encoding config must be an object.");
        if (!EF.v.includes(FF.codec)) throw new TypeError(`Invalid video codec '${FF.codec}'. Must be one of: ${EF.v.join(", ")}.`);
        const LF = FF.bitrate;
        if (void 0 === FF.quality && void 0 === LF) throw new TypeError("config.quality must be provided.");
        if (void 0 !== FF.quality && void 0 !== LF) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== FF.quality && !(FF.quality instanceof AF)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== LF && !(LF instanceof AF) && (!Number.isInteger(LF) || LF <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== FF.keyFrameInterval && (!Number.isFinite(FF.keyFrameInterval) || FF.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== FF.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(FF.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== FF.transform) {
          if ("object" !== typeof FF.transform || !FF.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== FF.transform.width && (!Number.isInteger(FF.transform.width) || FF.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== FF.transform.height && (!Number.isInteger(FF.transform.height) || FF.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== FF.transform.fit && !["fill", "contain", "cover"].includes(FF.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== FF.transform.width && void 0 !== FF.transform.height && void 0 === FF.transform.fit && !["fill", "contain", "cover"].includes(FF.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== FF.transform.fit && ["fill", "contain", "cover"].includes(FF.sizeChangeBehavior) && FF.transform.fit !== FF.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== FF.transform.rotate && ![0, 90, 180, 270].includes(FF.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== FF.transform.flip && "boolean" !== typeof FF.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== FF.transform.crop && (0, UF.l)(FF.transform.crop, "config.transform."), void 0 !== FF.transform.process && "function" !== typeof FF.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== FF.transform.frameRate && (!Number.isFinite(FF.transform.frameRate) || FF.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== FF.transform.force && "boolean" !== typeof FF.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== FF.onEncodedPacket && "function" !== typeof FF.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== FF.onEncoderConfig && "function" !== typeof FF.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== FF.onEncodedSample && "function" !== typeof FF.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        pF(FF.codec, FF)
      },
      pF = (FF, LF) => {
        if (!LF || "object" !== typeof LF) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== LF.alpha && !["discard", "keep"].includes(LF.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const yF = LF.bitrateMode;
        if (void 0 !== yF && !["constant", "variable"].includes(yF)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== LF.latencyMode && !["quality", "realtime"].includes(LF.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== LF.fullCodecString && "string" !== typeof LF.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== LF.fullCodecString && (0, EF.S)(LF.fullCodecString) !== FF) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${FF}).`);
        if (void 0 !== LF.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(LF.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== LF.scalabilityMode && "string" !== typeof LF.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== LF.contentHint && "string" !== typeof LF.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      uF = FF => {
        const LF = FF.bitrateMode,
          yF = FF.quality._toVideoRateControl(FF.codec, FF.width, FF.height, LF),
          UF = (LF, yF, VF) => ({
            codec: FF.fullCodecString ?? (0, EF.B)(FF.codec, FF.width, FF.height, VF, "keep" === FF.alpha),
            width: FF.width,
            height: FF.height,
            displayWidth: FF.squarePixelWidth,
            displayHeight: FF.squarePixelHeight,
            bitrate: LF,
            bitrateMode: yF,
            alpha: FF.alpha ?? "discard",
            framerate: FF.framerate,
            latencyMode: FF.latencyMode,
            hardwareAcceleration: FF.hardwareAcceleration,
            scalabilityMode: FF.scalabilityMode,
            contentHint: FF.contentHint,
            ...(0, EF.O)(FF.codec)
          }),
          ZF = [];
        return null !== yF.quantizer && ZF.push({
          config: UF(void 0, "quantizer", yF.bitrate),
          quantizer: yF.quantizer
        }), "quantizer" !== yF.bitrateMode && ZF.push({
          config: UF(yF.bitrate, yF.bitrateMode, yF.bitrate),
          quantizer: null
        }), (0, VF.J)(ZF.length > 0), ZF
      },
      HF = FF => {
        if (!FF || "object" !== typeof FF) throw new TypeError("Encoding config must be an object.");
        if (!EF.e.includes(FF.codec)) throw new TypeError(`Invalid audio codec '${FF.codec}'. Must be one of: ${EF.e.join(", ")}.`);
        const LF = FF.bitrate;
        if (void 0 === FF.quality && void 0 === LF && !EF.r.includes(FF.codec) && "flac" !== FF.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== FF.quality && void 0 !== LF) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== FF.quality && !(FF.quality instanceof AF)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== LF && !(LF instanceof AF) && (!Number.isInteger(LF) || LF <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== FF.transform) {
          if ("object" !== typeof FF.transform || !FF.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== FF.transform.numberOfChannels && (!Number.isInteger(FF.transform.numberOfChannels) || FF.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== FF.transform.sampleRate && (!Number.isInteger(FF.transform.sampleRate) || FF.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== FF.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(FF.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== FF.transform.process && "function" !== typeof FF.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== FF.onEncodedPacket && "function" !== typeof FF.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== FF.onEncoderConfig && "function" !== typeof FF.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== FF.onEncodedSample && "function" !== typeof FF.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        NF(FF.codec, FF)
      },
      NF = (FF, LF) => {
        if (!LF || "object" !== typeof LF) throw new TypeError("Encoding options must be an object.");
        const yF = LF.bitrateMode;
        if (void 0 !== yF && !["constant", "variable"].includes(yF)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== LF.fullCodecString && "string" !== typeof LF.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== LF.fullCodecString && (0, EF.S)(LF.fullCodecString) !== FF) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${FF}).`)
      },
      rF = FF => {
        const LF = FF.bitrateMode;
        return {
          codec: FF.fullCodecString ?? (0, EF.A)(FF.codec, FF.numberOfChannels, FF.sampleRate),
          numberOfChannels: FF.numberOfChannels,
          sampleRate: FF.sampleRate,
          bitrate: FF.quality?._toAudioBitrate(FF.codec),
          bitrateMode: FF.quality?._bitrateMode ?? LF,
          ...(0, EF.L)(FF.codec)
        }
      };
    class AF {
      constructor(FF) {
        if ("number" !== typeof FF && "string" !== typeof FF || (FF = {
            quality: FF
          }), !FF || "object" !== typeof FF) throw new TypeError("options must be an object.");
        if (void 0 !== FF.bitrateMode && !["constant", "variable"].includes(FF.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in FF) {
          if ("string" === typeof FF.quality ? !(FF.quality in CF) : "number" !== typeof FF.quality || Number.isNaN(FF.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== FF.preferBitrate && "boolean" !== typeof FF.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in FF || "quantizer" in FF) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof FF.quality ? CF[FF.quality] : FF.quality, this._preferBitrate = FF.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== FF.bitrate && (!Number.isInteger(FF.bitrate) || FF.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== FF.quantizer && (!Number.isInteger(FF.quantizer) || FF.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === FF.bitrate && void 0 === FF.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in FF) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = FF.bitrate, this._quantizer = FF.quantizer
        }
        this._bitrateMode = FF.bitrateMode
      }
      _toVideoRateControl(FF, LF, yF, EF) {
        const UF = JF[FF];
        let ZF, pF = null,
          uF = this._bitrateMode ?? EF ?? "variable";
        if (void 0 !== this._quantizer) {
          if (UF)
            if (this._quantizer < UF.min || this._quantizer > UF.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${FF}'; must be between ${UF.min} and ${UF.max}.`)
            } else pF = this._quantizer, void 0 === this._bitrate && (uF = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${FF}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && UF && !this._preferBitrate && ((0, VF.J)(void 0 !== this._quality), pF = (0, VF.Z)(Math.round((0, VF.uc)(UF.worst, UF.best, this._quality)), UF.min, UF.max));
        if (void 0 !== this._bitrate) ZF = this._bitrate;
        else {
          let EF = this._quality;
          void 0 === EF && ((0, VF.J)(null !== pF && UF), EF = (0, VF.Z)((pF - UF.worst) / (UF.best - UF.worst), 0, 1)), ZF = eF(FF, LF, yF, GF(EF))
        }
        return {
          quantizer: pF,
          bitrate: ZF,
          bitrateMode: uF
        }
      }
      _toVideoBitrate(FF, LF, yF) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, VF.J)(void 0 !== this._quality), eF(FF, LF, yF, GF(this._quality)))
      }
      _toAudioBitrate(FF) {
        if (EF.r.includes(FF) || "flac" === FF) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const LF = GF(this._quality),
          yF = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [FF];
        if (!yF) throw new Error(`Unhandled codec: ${FF}`);
        let VF = yF * LF;
        if ("aac" === FF) {
          VF = [96e3, 128e3, 16e4, 192e3].reduce(((FF, LF) => Math.abs(LF - VF) < Math.abs(FF - VF) ? LF : FF))
        } else if ("opus" === FF || "vorbis" === FF) VF = Math.max(6e3, VF);
        else if ("mp3" === FF) {
          VF = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((FF, LF) => Math.abs(LF - VF) < Math.abs(FF - VF) ? LF : FF))
        }
        return 1e3 * Math.round(VF / 1e3)
      }
    }
    const CF = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      JF = {
        avc: {
          min: 0,
          max: 51,
          worst: 41,
          best: 16
        },
        hevc: {
          min: 0,
          max: 51,
          worst: 41,
          best: 16
        },
        vp9: {
          min: 0,
          max: 63,
          worst: 52,
          best: 20
        },
        av1: {
          min: 0,
          max: 255,
          worst: 208,
          best: 80
        }
      },
      GF = FF => .3 * Math.exp(2.5538 * FF),
      eF = (FF, LF, yF, EF) => {
        const VF = LF * yF,
          UF = 3e6,
          ZF = UF * Math.pow(VF / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [FF] * EF;
        return 1e3 * Math.ceil(ZF / 1e3)
      },
      bF = (FF, LF) => "avc" === FF ? {
        avc: {
          quantizer: LF
        }
      } : "hevc" === FF ? {
        hevc: {
          quantizer: LF
        }
      } : "vp9" === FF ? {
        vp9: {
          quantizer: LF
        }
      } : "av1" === FF ? {
        av1: {
          quantizer: LF
        }
      } : void(0, VF.J)(!1),
      vF = (FF, LF) => void 0 !== FF ? FF : void 0 !== LF ? LF instanceof AF ? LF : new AF({
        bitrate: LF
      }) : void 0
  },
  43050: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF
    });
    var EF, VF = yF(43012);
    ! function(FF) {
      FF[FF.Silent = 0] = "Silent", FF[FF.Errors = 1] = "Errors", FF[FF.Warnings = 2] = "Warnings", FF[FF.Info = 3] = "Info"
    }(EF || (EF = {}));
    class UF {
      constructor() {}
      static get level() {
        return UF._level
      }
      static set level(FF) {
        if (FF !== EF.Silent && FF !== EF.Errors && FF !== EF.Warnings && FF !== EF.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        UF._level = FF
      }
      static get _emitter() {
        return UF._emitterInstance ??= new VF.g
      }
      static on(FF, LF, yF) {
        return UF._emitter.on(FF, LF, yF)
      }
      static _error() {
        for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
        UF._emitter._emit("error", LF), UF._level >= EF.Errors && console.error(...LF)
      }
      static _warn() {
        for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
        UF._emitter._emit("warn", LF), UF._level >= EF.Warnings && console.warn(...LF)
      }
      static _info() {
        for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
        UF._emitter._emit("info", LF), UF._level >= EF.Info && console.info(...LF)
      }
    }
    UF._level = EF.Info, UF._emitterInstance = null
  },
  43106: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => HF,
      f: () => NF,
      i: () => uF,
      l: () => rF,
      p: () => ZF
    });
    yF(43034);
    var EF = yF(43044);
    yF(43012), yF(43061);
    var VF = yF(43087);
    yF(43097), yF(43090);
    yF(43048), yF(43050), "function" === typeof SuppressedError && SuppressedError;
    class UF {
      constructor() {
        this._connectedTrack = null, this._closingPromise = null, this._closed = !1, this._nominalBitrate = null
      }
      _ensureValidAdd() {
        if (!this._connectedTrack) throw new Error("Source is not connected to an output track.");
        if ("canceled" === this._connectedTrack.output.state) throw new Error("Output has been canceled.");
        if ("finalizing" === this._connectedTrack.output.state || "finalized" === this._connectedTrack.output.state) throw new Error("Output has been finalized.");
        if ("pending" === this._connectedTrack.output.state) throw new Error("Output has not started.");
        if (this._closed) throw new Error("Source is closed.")
      }
      async _start() {}
      async _flushAndClose(FF) {}
      close() {
        if (this._closingPromise) return;
        const FF = this._connectedTrack;
        if (!FF) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === FF.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== FF.output.state && "finalized" !== FF.output.state && FF.output._muxer.onTrackClose(FF)
        })()
      }
      async _flushOrWaitForOngoingClose(FF) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(FF), this._closed = !0
        })()
      }
    }
    class ZF extends UF {
      constructor(FF) {
        if (super(), !EF.v.includes(FF)) throw new TypeError(`Invalid video codec '${FF}'. Must be one of: ${EF.v.join(", ")}.`);
        this._codec = FF
      }
    }
    const pF = (FF, LF) => {
      if (FF.metadata.hasOnlyKeyPackets && "key" !== LF.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class uF extends ZF {
      constructor(FF) {
        super(FF)
      }
      add(FF, LF) {
        if (!(FF instanceof VF.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (FF.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== LF && (!LF || "object" !== typeof LF)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), pF(this._connectedTrack, FF), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, FF, LF)
      }
    }
    class HF extends UF {
      constructor(FF) {
        if (super(), !EF.e.includes(FF)) throw new TypeError(`Invalid audio codec '${FF}'. Must be one of: ${EF.e.join(", ")}.`);
        this._codec = FF
      }
    }
    class NF extends HF {
      constructor(FF) {
        super(FF)
      }
      add(FF, LF) {
        if (!(FF instanceof VF.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (FF.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== LF && (!LF || "object" !== typeof LF)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, FF, LF)
      }
    }
    class rF extends UF {
      constructor(FF) {
        if (super(), !EF.u.includes(FF)) throw new TypeError(`Invalid subtitle codec '${FF}'. Must be one of: ${EF.u.join(", ")}.`);
        this._codec = FF
      }
    }
  },
  43021: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      f: () => uF,
      j: () => VF,
      n: () => pF,
      r: () => ZF,
      v: () => HF
    });
    var EF = yF(43012);
    class VF {
      constructor(FF, LF) {
        if (this.data = FF, this.mimeType = LF, !(FF instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof LF) throw new TypeError("mimeType must be a string.")
      }
    }
    class UF {
      constructor(FF, LF, yF, EF) {
        if (this.data = FF, this.mimeType = LF, this.name = yF, this.description = EF, !(FF instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== LF && "string" !== typeof LF) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== yF && "string" !== typeof yF) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== EF && "string" !== typeof EF) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const ZF = FF => {
        if (!FF || "object" !== typeof FF) throw new TypeError("tags must be an object.");
        if (void 0 !== FF.title && "string" !== typeof FF.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== FF.description && "string" !== typeof FF.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== FF.artist && "string" !== typeof FF.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== FF.album && "string" !== typeof FF.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== FF.albumArtist && "string" !== typeof FF.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== FF.trackNumber && (!Number.isInteger(FF.trackNumber) || FF.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== FF.tracksTotal && (!Number.isInteger(FF.tracksTotal) || FF.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== FF.discNumber && (!Number.isInteger(FF.discNumber) || FF.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== FF.discsTotal && (!Number.isInteger(FF.discsTotal) || FF.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== FF.genre && "string" !== typeof FF.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== FF.date && (!(FF.date instanceof Date) || Number.isNaN(FF.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== FF.beatsPerMinute && (!Number.isInteger(FF.beatsPerMinute) || FF.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== FF.lyrics && "string" !== typeof FF.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== FF.images) {
          if (!Array.isArray(FF.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const LF of FF.images) {
            if (!LF || "object" !== typeof LF) throw new TypeError("Each image in tags.images must be an object.");
            if (!(LF.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof LF.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(LF.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== FF.comment && "string" !== typeof FF.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== FF.raw) {
          if (!FF.raw || "object" !== typeof FF.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const LF of Object.values(FF.raw))
            if (null !== LF && "string" !== typeof LF && (!Array.isArray(LF) || !LF.every((FF => "string" === typeof FF))) && !(LF instanceof Uint8Array) && !(LF instanceof VF) && !(LF instanceof UF) && !(0, EF._b)(LF)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      pF = FF => void 0 === FF.title && void 0 === FF.description && void 0 === FF.artist && void 0 === FF.album && void 0 === FF.albumArtist && void 0 === FF.trackNumber && void 0 === FF.tracksTotal && void 0 === FF.discNumber && void 0 === FF.discsTotal && void 0 === FF.genre && void 0 === FF.beatsPerMinute && void 0 === FF.date && void 0 === FF.lyrics && (!FF.images || 0 === FF.images.length) && void 0 === FF.comment && (void 0 === FF.raw || 0 === Object.keys(FF.raw).length),
      uF = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      HF = FF => {
        if (!FF || "object" !== typeof FF) throw new TypeError("disposition must be an object.");
        if (void 0 !== FF.default && "boolean" !== typeof FF.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== FF.primary && "boolean" !== typeof FF.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== FF.forced && "boolean" !== typeof FF.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== FF.original && "boolean" !== typeof FF.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== FF.commentary && "boolean" !== typeof FF.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== FF.hearingImpaired && "boolean" !== typeof FF.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== FF.visuallyImpaired && "boolean" !== typeof FF.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  43012: (FF, LF, yF) => {
    function EF(FF) {
      if (!FF) throw new Error("Assertion failed.")
    }
    yF.d(LF, {
      $c: () => iF,
      Ad: () => wL,
      B: () => fL,
      Bb: () => QL,
      Bc: () => YF,
      Db: () => DF,
      Dd: () => XL,
      Ed: () => hL,
      F: () => gL,
      Fc: () => JF,
      H: () => BF,
      Hb: () => AL,
      Hc: () => ZF,
      Id: () => wF,
      J: () => EF,
      Jc: () => aL,
      Kb: () => JL,
      L: () => mF,
      Mc: () => LL,
      Nb: () => NL,
      Oc: () => hF,
      P: () => ML,
      Pb: () => EL,
      Rc: () => QF,
      T: () => KF,
      Tb: () => XF,
      Ub: () => vF,
      Vc: () => MF,
      X: () => uF,
      Xb: () => RL,
      Z: () => OF,
      Zc: () => cF,
      _b: () => oL,
      _c: () => rF,
      ac: () => eL,
      ad: () => TF,
      b: () => WF,
      bb: () => mL,
      c: () => kF,
      cb: () => bL,
      cd: () => CF,
      d: () => ZL,
      dd: () => cL,
      eb: () => IF,
      ec: () => bF,
      ed: () => SF,
      fd: () => lF,
      g: () => BL,
      hd: () => sF,
      i: () => pF,
      ib: () => GF,
      ic: () => uL,
      jc: () => qL,
      l: () => nF,
      ld: () => tL,
      m: () => UF,
      mb: () => UL,
      md: () => fF,
      nc: () => vL,
      p: () => VL,
      qb: () => HF,
      qd: () => tF,
      rc: () => eF,
      s: () => PF,
      sb: () => zF,
      sd: () => zL,
      uc: () => jF,
      ud: () => RF,
      v: () => gF,
      wb: () => dF,
      wd: () => aF,
      x: () => xF,
      xb: () => oF,
      yb: () => FL,
      yc: () => CL
    });
    const VF = Math.PI / 180,
      UF = 180 / Math.PI,
      ZF = FF => {
        const LF = (FF % 360 + 360) % 360;
        if (0 === LF || 90 === LF || 180 === LF || 270 === LF) return LF;
        throw new Error(`Invalid rotation ${FF}.`)
      },
      pF = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      uF = (FF, LF, yF) => {
        const [EF, VF, , UF, ZF] = FF, pF = Math.abs(EF) * LF + Math.abs(UF) * yF, uF = Math.abs(VF) * LF + Math.abs(ZF) * yF;
        return JF(JF(AF(-LF / 2, -yF / 2), FF), AF(pF / 2, uF / 2))
      },
      HF = FF => {
        const [LF, yF] = FF, EF = Math.atan2(yF, NF(FF) ? -LF : LF);
        return ZF(TF(EF * UF, 90))
      },
      NF = FF => {
        const [LF, yF, , EF, VF] = FF;
        return LF * VF - yF * EF < 0
      },
      rF = FF => {
        const LF = FF * VF,
          yF = Math.round(Math.cos(LF)),
          EF = Math.round(Math.sin(LF));
        return [yF, EF, 0, -EF, yF, 0, 0, 0, 1]
      },
      AF = (FF, LF) => [1, 0, 0, 0, 1, 0, FF, LF, 1],
      CF = (FF, LF) => [FF, 0, 0, 0, LF, 0, 0, 0, 1],
      JF = (FF, LF) => {
        const yF = new Array(9);
        for (let EF = 0; EF < 3; EF++)
          for (let VF = 0; VF < 3; VF++) yF[3 * EF + VF] = FF[3 * EF] * LF[VF] + FF[3 * EF + 1] * LF[3 + VF] + FF[3 * EF + 2] * LF[6 + VF];
        return yF
      },
      GF = (FF, LF, yF, EF) => ({
        rotation: ZF(FF + (LF ? -yF : yF)),
        flip: LF !== EF
      }),
      eF = FF => FF && FF[FF.length - 1],
      bF = FF => FF >= 0 && FF < 2 ** 32,
      vF = FF => FF >= -(2 ** 31) && FF < 2 ** 31,
      QF = FF => {
        let LF = 0;
        for (; 0 === FF.readBits(1) && LF < 32;) LF++;
        if (LF >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << LF) - 1 + FF.readBits(LF)
      },
      MF = FF => {
        const LF = QF(FF);
        return 0 === (1 & LF) ? -(LF >> 1) : LF + 1 >> 1
      },
      wF = (FF, LF, yF, EF) => {
        for (let VF = LF; VF < yF; VF++) {
          const LF = Math.floor(VF / 8);
          let UF = FF[LF];
          const ZF = 7 - (7 & VF);
          UF &= ~(1 << ZF), UF |= (EF & 1 << yF - VF - 1) >> yF - VF - 1 << ZF, FF[LF] = UF
        }
      },
      aF = FF => FF.constructor === Uint8Array ? FF : ArrayBuffer.isView(FF) ? new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength) : new Uint8Array(FF),
      RF = FF => FF.constructor === DataView ? FF : ArrayBuffer.isView(FF) ? new DataView(FF.buffer, FF.byteOffset, FF.byteLength) : new DataView(FF),
      qF = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const LF = new Uint8Array(3 * FF.length);
          let yF = 0;
          for (let EF = 0; EF < FF.length; EF++) {
            let VF = FF.charCodeAt(EF);
            if (VF < 128) LF[yF++] = VF;
            else if (VF < 2048) LF[yF++] = 192 | VF >> 6, LF[yF++] = 128 | 63 & VF;
            else if (VF < 55296 || VF > 57343) LF[yF++] = 224 | VF >> 12, LF[yF++] = 128 | VF >> 6 & 63, LF[yF++] = 128 | 63 & VF;
            else {
              const UF = EF + 1 < FF.length ? FF.charCodeAt(EF + 1) : 0;
              VF < 56320 && UF >= 56320 && UF <= 57343 ? (VF = 65536 + (VF - 55296 << 10) + (UF - 56320), EF++, LF[yF++] = 240 | VF >> 18, LF[yF++] = 128 | VF >> 12 & 63, LF[yF++] = 128 | VF >> 6 & 63, LF[yF++] = 128 | 63 & VF) : (LF[yF++] = 239, LF[yF++] = 191, LF[yF++] = 189)
            }
          }
          return LF.slice(0, yF)
        }
      },
      gF = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const LF = FF.trim().toLowerCase();
          if ("utf-8" === LF || "utf8" === LF || "unicode-1-1-utf-8" === LF) this.encoding = "utf-8";
          else if ("utf-16le" === LF || "utf-16" === LF) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== LF) throw new RangeError(`The encoding label provided ('${FF}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(FF) {
          const LF = FF ? aF(FF) : new Uint8Array(0),
            yF = [];
          if ("utf-8" === this.encoding) {
            let FF = LF.length >= 3 && 239 === LF[0] && 187 === LF[1] && 191 === LF[2] ? 3 : 0;
            for (; FF < LF.length;) {
              const EF = LF[FF];
              if (EF < 128) {
                yF.push(EF), FF++;
                continue
              }
              let VF, UF;
              if (EF >= 194 && EF < 224) VF = 1, UF = 31 & EF;
              else if (EF >= 224 && EF < 240) VF = 2, UF = 15 & EF;
              else {
                if (!(EF >= 240 && EF < 245)) {
                  yF.push(65533), FF++;
                  continue
                }
                VF = 3, UF = 7 & EF
              }
              let ZF = 224 === EF ? 160 : 240 === EF ? 144 : 128,
                pF = 237 === EF ? 159 : 244 === EF ? 143 : 191,
                uF = 1;
              for (; uF <= VF; uF++) {
                const yF = FF + uF < LF.length ? LF[FF + uF] : 0;
                if (yF < ZF || yF > pF) break;
                UF = UF << 6 | 63 & yF, ZF = 128, pF = 191
              }
              FF += uF, uF <= VF ? yF.push(65533) : UF >= 65536 ? (UF -= 65536, yF.push(55296 | UF >> 10, 56320 | 1023 & UF)) : yF.push(UF)
            }
          } else {
            const FF = "utf-16le" === this.encoding,
              EF = FF ? 255 : 254,
              VF = FF ? 254 : 255;
            let UF = LF.length >= 2 && LF[0] === EF && LF[1] === VF ? 2 : 0;
            for (; UF + 1 < LF.length;) {
              const EF = FF ? LF[UF] | LF[UF + 1] << 8 : LF[UF] << 8 | LF[UF + 1];
              if (UF += 2, EF >= 55296 && EF <= 56319) {
                const VF = UF + 1 < LF.length ? FF ? LF[UF] | LF[UF + 1] << 8 : LF[UF] << 8 | LF[UF + 1] : -1;
                VF >= 56320 && VF <= 57343 ? (yF.push(EF, VF), UF += 2) : yF.push(65533)
              } else EF >= 56320 && EF <= 57343 ? yF.push(65533) : yF.push(EF)
            }
            UF < LF.length && yF.push(65533)
          }
          let EF = "";
          for (let VF = 0; VF < yF.length; VF += 8192) EF += String.fromCharCode(...yF.slice(VF, VF + 8192));
          return EF
        }
      },
      fF = new gF,
      tF = new qF,
      XF = FF => {
        for (let LF = 0; LF < FF.length; LF++) {
          if (FF.charCodeAt(LF) > 255) return !1
        }
        return !0
      },
      kF = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      PF = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      nF = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      IF = FF => !FF || null == FF.primaries && null == FF.transfer && null == FF.matrix && null == FF.fullRange,
      DF = FF => FF instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && FF instanceof SharedArrayBuffer || ArrayBuffer.isView(FF);
    class WF {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let FF;
        const LF = new Promise((LF => {
            let yF = !1;
            FF = () => {
              yF || (LF(), this.pending--, yF = !0)
            }
          })),
          yF = this.currentPromise;
        return this.currentPromise = LF, this.pending++, await yF, FF
      }
    }
    const KF = FF => [...FF].map((FF => FF.toString(16).padStart(2, "0"))).join(""),
      cF = FF => (FF = (FF = (FF = (FF = (FF = FF >> 1 & 1431655765 | (1431655765 & FF) << 1) >> 2 & 858993459 | (858993459 & FF) << 2) >> 4 & 252645135 | (252645135 & FF) << 4) >> 8 & 16711935 | (16711935 & FF) << 8) >> 16 & 65535 | (65535 & FF) << 16) >>> 0,
      mF = (FF, LF, yF) => {
        let EF = 0,
          VF = FF.length - 1,
          UF = -1;
        for (; EF <= VF;) {
          const ZF = EF + (VF - EF + 1) / 2 | 0;
          yF(FF[ZF]) <= LF ? (UF = ZF, EF = ZF + 1) : VF = ZF - 1
        }
        return UF
      },
      hF = () => {
        let FF, LF;
        return {
          promise: new Promise(((yF, EF) => {
            FF = yF, LF = EF
          })),
          resolve: FF,
          reject: LF
        }
      },
      zF = (FF, LF) => {
        for (let yF = FF.length - 1; yF >= 0; yF--)
          if (LF(FF[yF])) return yF;
        return -1
      },
      BF = FF => {
        throw new Error(`Unexpected value: ${FF}`)
      },
      oF = (FF, LF, yF) => {
        const EF = FF.getUint8(LF),
          VF = FF.getUint8(LF + 1),
          UF = FF.getUint8(LF + 2);
        return yF ? EF | VF << 8 | UF << 16 : EF << 16 | VF << 8 | UF
      },
      sF = (FF, LF, yF, EF) => {
        yF >>>= 0, yF &= 16777215, EF ? (FF.setUint8(LF, 255 & yF), FF.setUint8(LF + 1, yF >>> 8 & 255), FF.setUint8(LF + 2, yF >>> 16 & 255)) : (FF.setUint8(LF, yF >>> 16 & 255), FF.setUint8(LF + 1, yF >>> 8 & 255), FF.setUint8(LF + 2, 255 & yF))
      },
      SF = (FF, LF, yF, EF) => {
        (yF = OF(yF, -8388608, 8388607)) < 0 && (yF = yF + 16777216 & 16777215), sF(FF, LF, yF, EF)
      },
      lF = (FF, LF, yF, EF) => {
        EF ? (FF.setUint32(LF + 0, yF, !0), FF.setInt32(LF + 4, Math.floor(yF / 2 ** 32), !0)) : (FF.setInt32(LF + 0, Math.floor(yF / 2 ** 32), !0), FF.setUint32(LF + 4, yF, !0))
      },
      OF = (FF, LF, yF) => Math.max(LF, Math.min(yF, FF)),
      jF = (FF, LF, yF) => FF + (LF - FF) * yF,
      YF = (FF, LF) => FF - Math.floor(FF / LF) * LF,
      xF = "und",
      TF = (FF, LF) => Math.round(FF / LF) * LF,
      iF = (FF, LF) => Math.round(FF * LF) / LF,
      dF = (FF, LF) => Math.floor(FF * LF) / LF,
      FL = FF => {
        let LF = 0;
        for (; FF;) LF++, FF >>= 1;
        return LF
      },
      LL = FF => {
        let LF = 0;
        for (; 0 !== FF;) FF &= FF - 1, LF++;
        return LF
      },
      yL = /^[a-z]{3}$/,
      EL = FF => yL.test(FF),
      VL = 1e6 * (1 + Number.EPSILON),
      UL = (FF, LF) => {
        const yF = FF < 0 ? -1 : 1;
        let EF = 0,
          VF = 1,
          UF = 1,
          ZF = 0,
          pF = FF = Math.abs(FF);
        for (;;) {
          const FF = Math.floor(pF),
            uF = FF * UF + EF,
            HF = FF * ZF + VF;
          if (HF > LF) return {
            num: yF * UF,
            den: ZF
          };
          if (EF = UF, VF = ZF, UF = uF, ZF = HF, pF = 1 / (pF - FF), !isFinite(pF)) break
        }
        return {
          num: yF * UF,
          den: ZF
        }
      };
    class ZL {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(FF) {
        return this.currentPromise = this.currentPromise.then(FF)
      }
    }
    let pL = null;
    const uL = () => null !== pL ? pL : pL = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let HL = null;
    const NL = () => null !== HL ? HL : HL = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let rL = null;
    const AL = () => null !== rL ? rL : rL = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const CL = FF => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${FF} is not available in this environment.` : `${FF} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      JL = FF => FF instanceof DOMException && "QuotaExceededError" === FF.name && /reclaimed/i.test(FF.message),
      GL = (async () => {})().constructor,
      eL = FF => FF instanceof GL || FF instanceof Promise || "function" === typeof FF?.then,
      bL = (FF, LF) => -1 !== FF ? FF : LF,
      vL = function*(FF) {
        for (const LF in FF) {
          const yF = FF[LF];
          void 0 !== yF && (yield {
            key: LF,
            value: yF
          })
        }
      },
      QL = FF => {
        switch (FF.toLowerCase()) {
          case "image/jpeg":
          case "image/jpg":
            return ".jpg";
          case "image/png":
            return ".png";
          case "image/gif":
            return ".gif";
          case "image/webp":
            return ".webp";
          case "image/bmp":
            return ".bmp";
          case "image/svg+xml":
            return ".svg";
          case "image/tiff":
            return ".tiff";
          case "image/avif":
            return ".avif";
          case "image/x-icon":
          case "image/vnd.microsoft.icon":
            return ".ico";
          default:
            return null
        }
      },
      ML = FF => {
        let LF = "";
        for (let yF = 0; yF < FF.length; yF++) LF += String.fromCharCode(FF[yF]);
        return btoa(LF)
      },
      wL = (FF, LF) => {
        if (FF.length !== LF.length) return !1;
        for (let yF = 0; yF < FF.length; yF++)
          if (FF[yF] !== LF[yF]) return !1;
        return !0
      },
      aL = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      RL = FF => "number" === typeof FF && !Number.isNaN(FF),
      qL = (FF, LF) => {
        if (LF.includes("://")) return LF;
        if (FF.includes("://")) {
          const LF = FF.indexOf("?"); - 1 !== LF && (FF = FF.slice(0, LF))
        }
        let yF;
        if (LF.startsWith("/")) {
          const EF = FF.indexOf("://");
          if (-1 === EF) yF = LF;
          else {
            const VF = FF.indexOf("/", EF + 3);
            yF = -1 === VF ? FF + LF : FF.slice(0, VF) + LF
          }
        } else {
          const EF = FF.lastIndexOf("/");
          yF = -1 === EF ? LF : FF.slice(0, EF + 1) + LF
        }
        let EF = "";
        const VF = yF.indexOf("://");
        if (-1 !== VF) {
          const FF = yF.indexOf("/", VF + 3); - 1 !== FF && (EF = yF.slice(0, FF), yF = yF.slice(FF))
        }
        const UF = yF.split("/"),
          ZF = [];
        for (const pF of UF) ".." === pF ? ZF.pop() : "." !== pF && ZF.push(pF);
        return EF + ZF.join("/")
      },
      gL = (FF, LF) => {
        let yF = -1,
          EF = 1 / 0;
        for (let VF = 0; VF < FF.length; VF++) {
          const UF = LF(FF[VF]);
          UF < EF && (EF = UF, yF = VF)
        }
        return yF
      },
      fL = (FF, LF) => {
        let yF = -1,
          EF = -1 / 0;
        for (let VF = 0; VF < FF.length; VF++) {
          const UF = LF(FF[VF]);
          UF > EF && (EF = UF, yF = VF)
        }
        return yF
      },
      tL = FF => {
        EF(Number.isInteger(FF.num)), EF(Number.isInteger(FF.den)), EF(0 !== FF.den);
        let LF = Math.abs(FF.num),
          yF = Math.abs(FF.den);
        for (; 0 !== yF;) {
          const FF = LF % yF;
          LF = yF, yF = FF
        }
        const VF = LF || 1;
        return {
          num: FF.num / VF,
          den: FF.den / VF
        }
      },
      XL = (FF, LF) => {
        if ("object" !== typeof FF || !FF) throw new TypeError(`${LF} must be an object.`);
        if (!Number.isInteger(FF.left) || FF.left < 0) throw new TypeError(`${LF}.left must be a non-negative integer.`);
        if (!Number.isInteger(FF.top) || FF.top < 0) throw new TypeError(`${LF}.top must be a non-negative integer.`);
        if (!Number.isInteger(FF.width) || FF.width < 0) throw new TypeError(`${LF}.width must be a non-negative integer.`);
        if (!Number.isInteger(FF.height) || FF.height < 0) throw new TypeError(`${LF}.height must be a non-negative integer.`)
      };
    let kL, PL = 1;
    const nL = new Map,
      IL = new Map,
      DL = () => "undefined" === typeof window,
      WL = () => {
        const FF = new Map,
          LF = new Map;
        self.onmessage = yF => {
          const EF = yF.data;
          switch (EF.type) {
            case "set-timeout": {
              const LF = setTimeout((() => {
                FF.delete(EF.timerId), self.postMessage({
                  type: "fire",
                  timerId: EF.timerId
                })
              }), EF.delay);
              FF.set(EF.timerId, LF)
            }
            break;
            case "set-interval": {
              const FF = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: EF.timerId
                })
              }), EF.delay);
              LF.set(EF.timerId, FF)
            }
            break;
            case "clear-timeout": {
              const LF = FF.get(EF.timerId);
              void 0 !== LF && (clearTimeout(LF), FF.delete(EF.timerId))
            }
            break;
            case "clear-interval": {
              const FF = LF.get(EF.timerId);
              void 0 !== FF && (clearInterval(FF), LF.delete(EF.timerId))
            }
          }
        }
      },
      KL = () => {
        if (kL) return kL;
        const FF = `(${WL.toString()})();`,
          LF = URL.createObjectURL(new Blob([FF], {
            type: "text/javascript"
          }));
        return kL = new Worker(LF), URL.revokeObjectURL(LF), kL.onmessage = FF => {
          const LF = FF.data,
            yF = nL.get(LF.timerId);
          if (yF) return nL.delete(LF.timerId), void yF();
          const EF = IL.get(LF.timerId);
          EF && EF()
        }, kL
      },
      cL = (FF, LF) => {
        if (DL()) return {
          id: setInterval(FF, LF)
        };
        const yF = PL++;
        return IL.set(yF, (() => {
          FF()
        })), KL().postMessage({
          type: "set-interval",
          timerId: yF,
          delay: LF
        }), {
          id: yF
        }
      },
      mL = FF => {
        DL() ? clearInterval(FF.id) : (EF("number" === typeof FF.id), IL.delete(FF.id), KL().postMessage({
          type: "clear-interval",
          timerId: FF.id
        }))
      },
      hL = FF => new Promise((LF => setTimeout(LF, FF))),
      zL = FF => Array.isArray(FF) ? FF : [FF];
    class BL {
      constructor() {
        this._listeners = new Map
      }
      on(FF, LF, yF) {
        this._listeners.has(FF) || this._listeners.set(FF, new Set);
        const EF = {
          er: LF,
          once: yF?.once ?? !1
        };
        return this._listeners.get(FF).add(EF), () => {
          this._listeners.get(FF)?.delete(EF)
        }
      }
      _emit() {
        for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
        const [EF, VF] = LF, UF = this._listeners.get(EF);
        if (UF)
          for (const pF of UF) {
            try {
              pF.er(VF)
            } catch (ZF) {
              console.error(ZF)
            }
            pF.once && UF.delete(pF)
          }
      }
    }
    const oL = FF => null !== FF && "object" === typeof FF && Object.getPrototypeOf(FF) === Object.prototype && Object.values(FF).every((FF => "string" === typeof FF))
  },
  43026: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => Ky,
      g: () => cy,
      j: () => Wy,
      l: () => Iy,
      m: () => hy
    });
    var EF = yF(43034),
      VF = yF(43044);
    var UF;
    ! function(FF) {
      FF[FF.FrameCount = 1] = "FrameCount", FF[FF.FileSize = 2] = "FileSize", FF[FF.Toc = 4] = "Toc"
    }(UF || (UF = {}));
    var ZF = yF(43050),
      pF = yF(43012);
    class uF {
      constructor(FF, LF, yF, EF, VF) {
        this.bytes = FF, this.view = LF, this.offset = yF, this.start = EF, this.end = VF, this.bufferPos = EF - yF
      }
      static tempFromBytes(FF) {
        return new uF(FF, (0, pF.ud)(FF), 0, 0, FF.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(FF) {
        this.bufferPos = FF - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(FF) {
        this.bufferPos += FF
      }
      slice(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - FF;
        if (FF < this.start || FF + LF > this.end) throw new RangeError("Slicing outside of original slice.");
        return new uF(this.bytes, this.view, this.offset, FF, FF + LF)
      }
    }
    const HF = (FF, LF) => {
        if (FF.filePos < FF.start || FF.filePos + LF > FF.end) throw new RangeError(`Tried reading [${FF.filePos}, ${FF.filePos+LF}), but slice is [${FF.start}, ${FF.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      NF = (FF, LF) => {
        HF(FF, LF);
        const yF = FF.bytes.subarray(FF.bufferPos, FF.bufferPos + LF);
        return FF.bufferPos += LF, yF
      };
    var rF, AF;
    ! function(FF) {
      FF[FF.Unsynchronisation = 128] = "Unsynchronisation", FF[FF.ExtendedHeader = 64] = "ExtendedHeader", FF[FF.ExperimentalIndicator = 32] = "ExperimentalIndicator", FF[FF.Footer = 16] = "Footer"
    }(rF || (rF = {})),
    function(FF) {
      FF[FF.ISO_8859_1 = 0] = "ISO_8859_1", FF[FF.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", FF[FF.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", FF[FF.UTF_8 = 3] = "UTF_8"
    }(AF || (AF = {}));
    var CF = yF(43021);
    class JF {
      constructor(FF) {
        this.mutex = new pF.b, this.trackTimestampInfo = new WeakMap, this.output = FF
      }
      onTrackClose(FF) {}
      validateTimestamp(FF, LF, yF) {
        let EF = this.trackTimestampInfo.get(FF);
        if (EF) {
          if (yF && (EF.maxTimestampBeforeLastKeyPacket = EF.maxTimestamp), null !== EF.maxTimestampBeforeLastKeyPacket && LF < EF.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${LF}s, but largest timestamp is ${EF.maxTimestampBeforeLastKeyPacket}s.`);
          EF.maxTimestamp = Math.max(EF.maxTimestamp, LF)
        } else {
          if (!yF) throw new Error("First packet must be a key packet.");
          EF = {
            maxTimestamp: LF,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(FF, EF)
        }
      }
    }
    var GF = yF(43048),
      eF = yF(43038);
    var bF = yF(43061),
      vF = yF(43053);
    class QF {
      constructor(FF) {
        this.writer = FF, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(FF) {
        this.helperView.setUint32(0, FF, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(FF) {
        this.helperView.setUint32(0, Math.floor(FF / 2 ** 32), !1), this.helperView.setUint32(4, FF, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(FF) {
        for (let LF = 0; LF < FF.length; LF++) this.helperView.setUint8(LF % 8, FF.charCodeAt(LF)), LF % 8 === 7 && this.writer.write(this.helper);
        FF.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, FF.length % 8))
      }
      writeBox(FF) {
        if (this.offsets.set(FF, this.writer.getPos()), FF.contents && !FF.children) this.writeBoxHeader(FF, FF.size ?? FF.contents.byteLength + 8), this.writer.write(FF.contents);
        else {
          const LF = this.writer.getPos();
          if (this.writeBoxHeader(FF, 0), FF.contents && this.writer.write(FF.contents), FF.children)
            for (const VF of FF.children) VF && this.writeBox(VF);
          const yF = this.writer.getPos(),
            EF = FF.size ?? yF - LF;
          this.writer.seek(LF), this.writeBoxHeader(FF, EF), this.writer.seek(yF)
        }
      }
      writeBoxHeader(FF, LF) {
        this.writeU32(FF.largeSize ? 1 : LF), this.writeAscii(FF.type), FF.largeSize && this.writeU64(LF)
      }
      measureBoxHeader(FF) {
        return 8 + (FF.largeSize ? 8 : 0)
      }
      patchBox(FF) {
        const LF = this.offsets.get(FF);
        (0, pF.J)(void 0 !== LF);
        const yF = this.writer.getPos();
        this.writer.seek(LF), this.writeBox(FF), this.writer.seek(yF)
      }
      measureBox(FF) {
        if (FF.contents && !FF.children) {
          return this.measureBoxHeader(FF) + FF.contents.byteLength
        } {
          let LF = this.measureBoxHeader(FF);
          if (FF.contents && (LF += FF.contents.byteLength), FF.children)
            for (const yF of FF.children) yF && (LF += this.measureBox(yF));
          return LF
        }
      }
    }
    const MF = new Uint8Array(8),
      wF = new DataView(MF.buffer),
      aF = FF => [(FF % 256 + 256) % 256],
      RF = FF => (wF.setUint16(0, FF, !1), [MF[0], MF[1]]),
      qF = FF => (wF.setInt16(0, FF, !1), [MF[0], MF[1]]),
      gF = FF => (wF.setUint32(0, FF, !1), [MF[1], MF[2], MF[3]]),
      fF = FF => (wF.setUint32(0, FF, !1), [MF[0], MF[1], MF[2], MF[3]]),
      tF = FF => (wF.setInt32(0, FF, !1), [MF[0], MF[1], MF[2], MF[3]]),
      XF = FF => (wF.setUint32(0, Math.floor(FF / 2 ** 32), !1), wF.setUint32(4, FF, !1), [MF[0], MF[1], MF[2], MF[3], MF[4], MF[5], MF[6], MF[7]]),
      kF = FF => (wF.setInt32(0, Math.floor(FF / 2 ** 32), !1), wF.setUint32(4, FF, !1), [MF[0], MF[1], MF[2], MF[3], MF[4], MF[5], MF[6], MF[7]]),
      PF = FF => (wF.setInt16(0, 256 * FF, !1), [MF[0], MF[1]]),
      nF = FF => (wF.setInt32(0, 65536 * FF, !1), [MF[0], MF[1], MF[2], MF[3]]),
      IF = FF => (wF.setInt32(0, 2 ** 30 * FF, !1), [MF[0], MF[1], MF[2], MF[3]]),
      DF = (FF, LF) => {
        const yF = [];
        let EF = FF;
        do {
          let FF = 127 & EF;
          EF >>= 7, yF.length > 0 && (FF |= 128), yF.push(FF), void 0 !== LF && LF--
        } while (EF > 0 || LF);
        return yF.reverse()
      },
      WF = function(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const yF = Array(FF.length).fill(null).map(((LF, yF) => FF.charCodeAt(yF)));
        return LF && yF.push(0), yF
      },
      KF = FF => [nF(FF[0]), nF(FF[1]), IF(FF[2]), nF(FF[3]), nF(FF[4]), IF(FF[5]), nF(FF[6]), nF(FF[7]), IF(FF[8])],
      cF = (FF, LF, yF) => ({
        type: FF,
        contents: LF && new Uint8Array(LF.flat(10)),
        children: yF
      }),
      mF = (FF, LF, yF, EF, VF) => cF(FF, [aF(LF), gF(yF), EF ?? []], VF),
      hF = () => cF("styp", [WF("iso5"), fF(0), WF("iso5"), WF("iso6"), WF("mp41"), WF("cmfc"), WF("dash")]),
      zF = (FF, LF) => {
        const yF = Math.max(0, FF.minWrittenTimestamp);
        let EF = Math.max(0, FF.maxWrittenEndTimestamp - yF);
        return Number.isFinite(EF) || (EF = 0), mF("sidx", 1, 0, [fF(1), fF(Ny), XF(Ay(yF, Ny)), XF(0), RF(0), RF(1), fF(2147483647 & LF), fF(Ay(EF, Ny)), fF(0)])
      },
      BF = FF => ({
        type: "mdat",
        largeSize: FF
      }),
      oF = FF => cF("moov", void 0, [sF(FF.creationTime, FF.trackDatas), ...FF.trackDatas.map((LF => SF(LF, FF.creationTime))), FF.isFragmented ? PL(FF.trackDatas) : null, lL(FF)]),
      sF = (FF, LF) => {
        const yF = Math.max(0, ...LF.map((FF => Math.max(0, Ay(Cy(FF), Ny) + Ay(FF.startTimestampOffset ?? 0, Ny))))),
          EF = Math.max(0, ...LF.map((FF => FF.track.id))) + 1,
          VF = !(0, pF.ec)(FF) || !(0, pF.ec)(yF),
          UF = VF ? XF : fF;
        return mF("mvhd", +VF, 0, [UF(FF), UF(FF), fF(Ny), UF(yF), nF(1), PF(1), Array(10).fill(0), KF(pF.i), Array(24).fill(0), fF(EF)])
      },
      SF = (FF, LF) => {
        const yF = ry(FF),
          EF = null !== FF.startTimestampOffset && 0 !== FF.startTimestampOffset;
        return cF("trak", void 0, [lF(FF, LF), EF ? OF(FF) : null, jF(FF, LF), void 0 !== yF.name ? cF("udta", void 0, [cF("name", [...pF.qd.encode(yF.name)])]) : null])
      },
      lF = (FF, LF) => {
        const yF = Math.max(0, Ay(Cy(FF), Ny) + Ay(FF.startTimestampOffset ?? 0, Ny)),
          EF = !(0, pF.ec)(LF) || !(0, pF.ec)(yF),
          VF = EF ? XF : fF;
        let UF;
        if ("video" === FF.type && FF.track.metadata.transformationMatrix) UF = FF.track.metadata.transformationMatrix;
        else if ("video" === FF.type) {
          const {
            rotation: LF,
            flip: yF
          } = FF.track.metadata, EF = (0, pF.Fc)((0, pF._c)(LF ?? 0), (0, pF.cd)(yF ? -1 : 1, 1));
          UF = (0, pF.X)(EF, FF.info.width, FF.info.height)
        } else UF = pF.i;
        let ZF = 2;
        !1 !== FF.track.metadata.disposition?.default && (ZF |= 1);
        const uF = "video" === FF.type ? 0 : "audio" === FF.type ? 1 : "subtitle" === FF.type ? 2 : (0, pF.H)(FF);
        return mF("tkhd", +EF, ZF, [VF(LF), VF(LF), fF(FF.track.id), fF(0), VF(yF), Array(8).fill(0), RF(0), RF(uF), PF("audio" === FF.type ? 1 : 0), RF(0), KF(UF), nF("video" === FF.type ? FF.info.width : 0), nF("video" === FF.type ? FF.info.height : 0)])
      },
      OF = FF => {
        const LF = FF.startTimestampOffset;
        if ((0, pF.J)(null !== LF), LF > 0) {
          const yF = Ay(LF, Ny),
            EF = Ay(Cy(FF), Ny),
            VF = !(0, pF.ec)(yF) || !(0, pF.ec)(EF),
            UF = VF ? XF : fF,
            ZF = VF ? kF : tF;
          return cF("edts", void 0, [mF("elst", VF ? 1 : 0, 0, [fF(2), UF(yF), ZF(-1), nF(1), UF(EF), ZF(0), nF(1)])])
        } {
          const yF = Ay(-LF, FF.timescale),
            EF = Math.max(0, Ay(Cy(FF), Ny) + Ay(LF, Ny)),
            VF = !(0, pF.Ub)(yF) || !(0, pF.ec)(EF),
            UF = VF ? XF : fF,
            ZF = VF ? kF : tF;
          return cF("edts", void 0, [mF("elst", VF ? 1 : 0, 0, [fF(1), UF(EF), ZF(yF), nF(1)])])
        }
      },
      jF = (FF, LF) => cF("mdia", void 0, [YF(FF, LF), iF(!0, xF[FF.type], TF[FF.type]), dF(FF)]),
      YF = (FF, LF) => {
        const yF = Ay(Cy(FF), FF.timescale),
          EF = !(0, pF.ec)(LF) || !(0, pF.ec)(yF),
          VF = EF ? XF : fF;
        return mF("mdhd", +EF, 0, [VF(LF), VF(LF), fF(FF.timescale), VF(yF), RF(Zy(FF.track.metadata.languageCode ?? pF.x)), RF(0)])
      },
      xF = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      TF = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      iF = function(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return mF("hdlr", 0, 0, [FF ? WF("mhlr") : fF(0), WF(LF), WF(EF), fF(0), fF(0), WF(yF, !0)])
      },
      dF = FF => cF("minf", void 0, [FL[FF.type](), LL(), VL(FF)]),
      FL = {
        video: () => mF("vmhd", 0, 1, [RF(0), RF(0), RF(0), RF(0)]),
        audio: () => mF("smhd", 0, 0, [RF(0), RF(0)]),
        subtitle: () => mF("nmhd", 0, 0)
      },
      LL = () => cF("dinf", void 0, [yL()]),
      yL = () => mF("dref", 0, 0, [fF(1)], [EL()]),
      EL = () => mF("url ", 0, 1),
      VL = FF => {
        const LF = FF.compositionTimeOffsetTable.length > 1 || FF.compositionTimeOffsetTable.some((FF => 0 !== FF.sampleCompositionTimeOffset));
        return cF("stbl", void 0, [UL(FF), RL(FF), LF ? XL(FF) : null, LF ? kL(FF) : null, gL(FF), fL(FF), tL(FF), qL(FF)])
      },
      UL = FF => {
        let LF;
        if ("video" === FF.type) LF = ZL(Fy(FF.track.source._codec, FF.info.decoderConfig.codec), FF);
        else if ("audio" === FF.type) {
          const yF = yy(FF.track.source._codec, FF.info.decoderConfig.codec, FF.muxer.isQuickTime);
          (0, pF.J)(yF), LF = rL(yF, FF)
        } else "subtitle" === FF.type && (LF = aL(Vy[FF.track.source._codec], FF));
        return (0, pF.J)(LF), mF("stsd", 0, 0, [fF(1)], [LF])
      },
      ZL = (FF, LF) => cF(FF, [Array(6).fill(0), RF(1), RF(0), RF(0), Array(12).fill(0), RF(LF.info.width), RF(LF.info.height), fF(4718592), fF(4718592), fF(0), RF(1), aF(vF.d.length), WF(vF.d), Array(31 - vF.d.length).fill(0), RF(LF.info.hasAlphaChannel ? 32 : 24), qF(65535)], [Ly[LF.track.source._codec]?.(LF) ?? null, uL(LF), (0, pF.eb)(LF.info.decoderConfig.colorSpace) ? null : HL(LF), pL(LF)]),
      pL = FF => 0 === FF.avgBitrate && 0 === FF.maxBitrate ? null : cF("btrt", [fF(0), fF(FF.maxBitrate), fF(FF.avgBitrate)]),
      uL = FF => FF.info.pixelAspectRatio.num === FF.info.pixelAspectRatio.den ? null : cF("pasp", [fF(FF.info.pixelAspectRatio.num), fF(FF.info.pixelAspectRatio.den)]),
      HL = FF => {
        const LF = FF.info.decoderConfig.colorSpace;
        return cF("colr", [WF(FF.muxer.isQuickTime ? "nclc" : "nclx"), RF(null != LF?.primaries ? pF.c[LF.primaries] : 2), RF(null != LF?.transfer ? pF.s[LF.transfer] : 2), RF(null != LF?.matrix ? pF.l[LF.matrix] : 2), FF.muxer.isQuickTime ? [] : aF((LF?.fullRange ? 1 : 0) << 7)])
      },
      NL = FF => {
        if (!FF.info.decoderConfig) return null;
        const LF = FF.info.decoderConfig,
          yF = LF.codec.split("."),
          EF = Number(yF[1]),
          VF = Number(yF[2]),
          UF = (Number(yF[3]) << 4) + ((yF[4] ? Number(yF[4]) : 1) << 1) + (yF[8] ? Number(yF[8]) : Number(LF.colorSpace?.fullRange ?? 0)),
          ZF = yF[5] ? Number(yF[5]) : LF.colorSpace?.primaries ? pF.c[LF.colorSpace.primaries] : 1,
          uF = yF[6] ? Number(yF[6]) : LF.colorSpace?.transfer ? pF.s[LF.colorSpace.transfer] : 1,
          HF = yF[7] ? Number(yF[7]) : LF.colorSpace?.matrix ? pF.l[LF.colorSpace.matrix] : 1;
        return mF("vpcC", 1, 0, [aF(EF), aF(VF), aF(UF), aF(ZF), aF(uF), aF(HF), RF(0)])
      },
      rL = (FF, LF) => {
        let yF, EF = 0,
          UF = 16;
        const ZF = VF.r.includes(LF.track.source._codec);
        if (ZF) {
          const FF = LF.track.source._codec,
            {
              sampleSize: yF
            } = (0, VF.V)(FF);
          UF = 8 * yF, UF > 16 && (EF = 1)
        }
        if (LF.muxer.isQuickTime && (EF = 1), 0 === EF) yF = [Array(6).fill(0), RF(1), RF(EF), RF(0), fF(0), RF(LF.info.numberOfChannels), RF(UF), RF(0), RF(0), RF(LF.info.sampleRate < 65536 ? LF.info.sampleRate : 0), RF(0)];
        else {
          const FF = ZF ? 0 : -2;
          yF = [Array(6).fill(0), RF(1), RF(EF), RF(0), fF(0), RF(LF.info.numberOfChannels), RF(Math.min(UF, 16)), qF(FF), RF(0), RF(LF.info.sampleRate < 65536 ? LF.info.sampleRate : 0), RF(0), ZF ? [fF(1), fF(UF / 8), fF(LF.info.numberOfChannels * UF / 8)] : [fF(0), fF(0), fF(0)], fF(2)]
        }
        return cF(FF, yF, [Ey(LF.track.source._codec, LF.muxer.isQuickTime)?.(LF) ?? null, pL(LF)])
      },
      AL = FF => {
        let LF;
        switch (FF.track.source._codec) {
          case "aac":
            LF = 64;
            break;
          case "mp3":
            LF = 107;
            break;
          case "vorbis":
            LF = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${FF.track.source._codec}`)
        }
        let yF = [...aF(LF), ...aF(21), ...gF(0), ...fF(FF.maxBitrate), ...fF(FF.avgBitrate)];
        if (FF.info.decoderConfig.description) {
          const LF = (0, pF.wd)(FF.info.decoderConfig.description);
          yF = [...yF, ...aF(5), ...DF(LF.byteLength), ...LF]
        }
        return yF = [...RF(1), ...aF(0), ...aF(4), ...DF(yF.length), ...yF, ...aF(6), ...aF(1), ...aF(2)], yF = [...aF(3), ...DF(yF.length), ...yF], mF("esds", 0, 0, yF)
      },
      CL = FF => cF("wave", void 0, [JL(FF), GL(FF), cF("\0\0\0\0")]),
      JL = FF => cF("frma", [WF(yy(FF.track.source._codec, FF.info.decoderConfig.codec, FF.muxer.isQuickTime))]),
      GL = FF => {
        const {
          littleEndian: LF
        } = (0, VF.V)(FF.track.source._codec);
        return cF("enda", [RF(+LF)])
      },
      eL = FF => {
        let LF = FF.info.numberOfChannels,
          yF = 3840,
          EF = FF.info.sampleRate,
          VF = 0,
          UF = 0,
          ZF = new Uint8Array(0);
        const uF = FF.info.decoderConfig?.description;
        if (uF) {
          (0, pF.J)(uF.byteLength >= 18);
          const FF = (0, pF.wd)(uF),
            HF = (0, GF.qb)(FF);
          LF = HF.outputChannelCount, yF = HF.preSkip, EF = HF.inputSampleRate, VF = HF.outputGain, UF = HF.channelMappingFamily, HF.channelMappingTable && (ZF = HF.channelMappingTable)
        }
        return cF("dOps", [aF(0), aF(LF), RF(yF), fF(EF), qF(VF), aF(UF), ...ZF])
      },
      bL = FF => {
        const LF = FF.info.decoderConfig?.description;
        (0, pF.J)(LF);
        const yF = (0, pF.wd)(LF);
        return mF("dfLa", 0, 0, [...yF.subarray(4)])
      },
      vL = FF => {
        const {
          littleEndian: LF,
          sampleSize: yF
        } = (0, VF.V)(FF.track.source._codec);
        return mF("pcmC", 0, 0, [aF(+LF), aF(8 * yF)])
      },
      QL = FF => {
        (0, pF.J)(FF.info.primingPacket);
        const LF = (0, GF.db)(FF.info.primingPacket.data);
        if (!LF) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const yF = new Uint8Array(3),
          EF = new eF.e(yF);
        return EF.writeBits(2, LF.fscod), EF.writeBits(5, LF.bsid), EF.writeBits(3, LF.bsmod), EF.writeBits(3, LF.acmod), EF.writeBits(1, LF.lfeon), EF.writeBits(5, LF.bitRateCode), EF.writeBits(5, 0), cF("dac3", [...yF])
      },
      ML = FF => {
        (0, pF.J)(FF.info.primingPacket);
        const LF = (0, GF.ib)(FF.info.primingPacket.data);
        if (!LF) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let yF = 16;
        for (const ZF of LF.substreams) yF += 23, ZF.numDepSub > 0 ? yF += 9 : yF += 1;
        const EF = Math.ceil(yF / 8),
          VF = new Uint8Array(EF),
          UF = new eF.e(VF);
        UF.writeBits(13, LF.dataRate), UF.writeBits(3, LF.substreams.length - 1);
        for (const ZF of LF.substreams) UF.writeBits(2, ZF.fscod), UF.writeBits(5, ZF.bsid), UF.writeBits(1, 0), UF.writeBits(1, 0), UF.writeBits(3, ZF.bsmod), UF.writeBits(3, ZF.acmod), UF.writeBits(1, ZF.lfeon), UF.writeBits(3, 0), UF.writeBits(4, ZF.numDepSub), ZF.numDepSub > 0 ? UF.writeBits(9, ZF.chanLoc) : UF.writeBits(1, 0);
        return cF("dec3", [...VF])
      },
      wL = FF => {
        (0, pF.J)(FF.info.primingPacket);
        const LF = (0, GF.gb)(FF.info.primingPacket.data);
        if (!LF) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return cF("ddts", [...(0, GF.p)(LF)])
      },
      aL = (FF, LF) => cF(FF, [Array(6).fill(0), RF(1)], [Uy[LF.track.source._codec](LF), pL(LF)]),
      RL = FF => mF("stts", 0, 0, [fF(FF.timeToSampleTable.length), FF.timeToSampleTable.map((FF => [fF(FF.sampleCount), fF(FF.sampleDelta)]))]),
      qL = FF => {
        if (FF.samples.every((FF => "key" === FF.type))) return null;
        const LF = [...FF.samples.entries()].filter((FF => {
          let [, LF] = FF;
          return "key" === LF.type
        }));
        return mF("stss", 0, 0, [fF(LF.length), LF.map((FF => {
          let [LF] = FF;
          return fF(LF + 1)
        }))])
      },
      gL = FF => mF("stsc", 0, 0, [fF(FF.compactlyCodedChunkTable.length), FF.compactlyCodedChunkTable.map((FF => [fF(FF.firstChunk), fF(FF.samplesPerChunk), fF(1)]))]),
      fL = FF => {
        if ("audio" === FF.type && FF.info.requiresPcmTransformation) {
          const {
            sampleSize: LF
          } = (0, VF.V)(FF.track.source._codec);
          return mF("stsz", 0, 0, [fF(LF * FF.info.numberOfChannels), fF(FF.samples.reduce(((LF, yF) => LF + Ay(yF.duration, FF.timescale)), 0))])
        }
        return mF("stsz", 0, 0, [fF(0), fF(FF.samples.length), FF.samples.map((FF => fF(FF.size)))])
      },
      tL = FF => FF.finalizedChunks.length > 0 && (0, pF.rc)(FF.finalizedChunks).offset >= 2 ** 32 ? mF("co64", 0, 0, [fF(FF.finalizedChunks.length), FF.finalizedChunks.map((FF => XF(FF.offset)))]) : mF("stco", 0, 0, [fF(FF.finalizedChunks.length), FF.finalizedChunks.map((FF => fF(FF.offset)))]),
      XL = FF => mF("ctts", 1, 0, [fF(FF.compositionTimeOffsetTable.length), FF.compositionTimeOffsetTable.map((FF => [fF(FF.sampleCount), tF(FF.sampleCompositionTimeOffset)]))]),
      kL = FF => {
        let LF = 1 / 0,
          yF = -1 / 0,
          EF = 1 / 0,
          VF = -1 / 0;
        (0, pF.J)(FF.compositionTimeOffsetTable.length > 0), (0, pF.J)(FF.samples.length > 0);
        for (let ZF = 0; ZF < FF.compositionTimeOffsetTable.length; ZF++) {
          const EF = FF.compositionTimeOffsetTable[ZF];
          LF = Math.min(LF, EF.sampleCompositionTimeOffset), yF = Math.max(yF, EF.sampleCompositionTimeOffset)
        }
        for (let ZF = 0; ZF < FF.samples.length; ZF++) {
          const LF = FF.samples[ZF];
          EF = Math.min(EF, Ay(LF.timestamp, FF.timescale)), VF = Math.max(VF, Ay(LF.timestamp + LF.duration, FF.timescale))
        }
        const UF = Math.max(-LF, 0);
        return VF >= 2 ** 31 ? null : mF("cslg", 0, 0, [tF(UF), tF(LF), tF(yF), tF(EF), tF(VF)])
      },
      PL = FF => cF("mvex", void 0, FF.map(nL)),
      nL = FF => mF("trex", 0, 0, [fF(FF.track.id), fF(1), fF(0), fF(0), fF(0)]),
      IL = (FF, LF) => cF("moof", void 0, [DL(FF), ...LF.map(KL)]),
      DL = FF => mF("mfhd", 0, 0, [fF(FF)]),
      WL = FF => {
        let LF = 0,
          yF = 0;
        const EF = "delta" === FF.type;
        return yF |= +EF, LF |= EF ? 1 : 2, LF << 24 | yF << 16
      },
      KL = FF => cF("traf", void 0, [cL(FF), mL(FF), hL(FF)]),
      cL = FF => {
        (0, pF.J)(FF.currentChunk);
        let LF = 0;
        LF |= 8, LF |= 16, LF |= 32, LF |= 131072;
        const yF = FF.currentChunk.samples[1] ?? FF.currentChunk.samples[0],
          EF = {
            duration: yF.timescaleUnitsToNextSample,
            size: yF.size,
            flags: WL(yF)
          };
        return mF("tfhd", 0, 131128, [fF(FF.track.id), fF(EF.duration), fF(EF.size), fF(EF.flags)])
      },
      mL = FF => ((0, pF.J)(FF.currentChunk), mF("tfdt", 1, 0, [XF(Ay(FF.currentChunk.startTimestamp, FF.timescale))])),
      hL = FF => {
        (0, pF.J)(FF.currentChunk);
        const LF = FF.currentChunk.samples.map((FF => FF.timescaleUnitsToNextSample)),
          yF = FF.currentChunk.samples.map((FF => FF.size)),
          EF = FF.currentChunk.samples.map(WL),
          VF = FF.currentChunk.samples.map((LF => Ay(LF.timestamp - LF.decodeTimestamp, FF.timescale))),
          UF = new Set(LF),
          ZF = new Set(yF),
          uF = new Set(EF),
          HF = new Set(VF),
          NF = 2 === uF.size && EF[0] !== EF[1],
          rF = UF.size > 1,
          AF = ZF.size > 1,
          CF = !NF && uF.size > 1,
          JF = HF.size > 1 || [...HF].some((FF => 0 !== FF));
        let GF = 0;
        return GF |= 1, GF |= 4 * +NF, GF |= 256 * +rF, GF |= 512 * +AF, GF |= 1024 * +CF, GF |= 2048 * +JF, mF("trun", 1, GF, [fF(FF.currentChunk.samples.length), fF(FF.currentChunk.offset - FF.currentChunk.moofOffset || 0), NF ? fF(EF[0]) : [], FF.currentChunk.samples.map(((FF, UF) => [rF ? fF(LF[UF]) : [], AF ? fF(yF[UF]) : [], CF ? fF(EF[UF]) : [], JF ? tF(VF[UF]) : []]))])
      },
      zL = FF => mF("tfra", 1, 0, [fF(FF.track.id), fF(63), fF(FF.finalizedChunks.length), FF.finalizedChunks.map((LF => [XF(Ay(LF.samples[0].timestamp, FF.timescale)), XF(LF.moofOffset), fF(LF.trafIndex + 1), fF(1), fF(1)]))]),
      BL = () => mF("mfro", 0, 0, [fF(0)]),
      oL = () => cF("vtte"),
      sL = (FF, LF, yF, EF, VF) => cF("vttc", void 0, [null !== VF ? cF("vsid", [tF(VF)]) : null, null !== yF ? cF("iden", [...pF.qd.encode(yF)]) : null, null !== LF ? cF("ctim", [...pF.qd.encode((0, bF.h)(LF))]) : null, null !== EF ? cF("sttg", [...pF.qd.encode(EF)]) : null, cF("payl", [...pF.qd.encode(FF)])]),
      SL = FF => cF("vtta", [...pF.qd.encode(FF)]),
      lL = FF => {
        const LF = [],
          yF = FF.format._options.metadataFormat ?? "auto",
          EF = FF.output._metadataTags;
        if ("mdir" === yF || "auto" === yF && !FF.isQuickTime) {
          const FF = TL(EF);
          FF && LF.push(FF)
        } else if ("mdta" === yF) {
          const FF = iL(EF);
          FF && LF.push(FF)
        } else("udta" === yF || "auto" === yF && FF.isQuickTime) && OL(LF, FF.output._metadataTags);
        return 0 === LF.length ? null : cF("udta", void 0, LF)
      },
      OL = (FF, LF) => {
        for (const {
            key: yF,
            value: EF
          }
          of(0, pF.nc)(LF)) switch (yF) {
          case "title":
            FF.push(jL("\xa9nam", EF));
            break;
          case "description":
            FF.push(jL("\xa9des", EF));
            break;
          case "artist":
            FF.push(jL("\xa9ART", EF));
            break;
          case "album":
            FF.push(jL("\xa9alb", EF));
            break;
          case "albumArtist":
            FF.push(jL("albr", EF));
            break;
          case "genre":
            FF.push(jL("\xa9gen", EF));
            break;
          case "date":
            FF.push(jL("\xa9day", EF.toISOString().slice(0, 10)));
            break;
          case "comment":
            FF.push(jL("\xa9cmt", EF));
            break;
          case "lyrics":
            FF.push(jL("\xa9lyr", EF));
            break;
          case "raw":
          case "discNumber":
          case "discsTotal":
          case "trackNumber":
          case "tracksTotal":
          case "beatsPerMinute":
          case "images":
            break;
          default:
            (0, pF.H)(yF)
        }
        if (LF.raw)
          for (const yF in LF.raw) {
            const EF = LF.raw[yF];
            null == EF || 4 !== yF.length || FF.some((FF => FF.type === yF)) || ("string" === typeof EF ? FF.push(jL(yF, EF)) : EF instanceof Uint8Array && FF.push(cF(yF, Array.from(EF))))
          }
      },
      jL = (FF, LF) => {
        const yF = pF.qd.encode(LF);
        return cF(FF, [RF(yF.length), RF(Zy("und")), Array.from(yF)])
      },
      YL = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      xL = (FF, LF) => {
        const yF = [];
        for (const {
            key: EF,
            value: VF
          }
          of(0, pF.nc)(FF)) switch (EF) {
          case "title":
            yF.push({
              key: LF ? "title" : "\xa9nam",
              value: dL(VF)
            });
            break;
          case "description":
            yF.push({
              key: LF ? "description" : "\xa9des",
              value: dL(VF)
            });
            break;
          case "artist":
            yF.push({
              key: LF ? "artist" : "\xa9ART",
              value: dL(VF)
            });
            break;
          case "album":
            yF.push({
              key: LF ? "album" : "\xa9alb",
              value: dL(VF)
            });
            break;
          case "albumArtist":
            yF.push({
              key: LF ? "album_artist" : "aART",
              value: dL(VF)
            });
            break;
          case "comment":
            yF.push({
              key: LF ? "comment" : "\xa9cmt",
              value: dL(VF)
            });
            break;
          case "genre":
            yF.push({
              key: LF ? "genre" : "\xa9gen",
              value: dL(VF)
            });
            break;
          case "beatsPerMinute":
            LF || yF.push({
              key: "tmpo",
              value: cF("data", [fF(21), fF(0), RF(VF)])
            });
            break;
          case "lyrics":
            yF.push({
              key: LF ? "lyrics" : "\xa9lyr",
              value: dL(VF)
            });
            break;
          case "date":
            yF.push({
              key: LF ? "date" : "\xa9day",
              value: dL(VF.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const FF of VF) "coverFront" === FF.kind && yF.push({
              key: "covr",
              value: cF("data", [fF(YL[FF.mimeType] ?? 0), fF(0), Array.from(FF.data)])
            });
            break;
          case "trackNumber":
            if (LF) {
              const LF = void 0 !== FF.tracksTotal ? `${VF}/${FF.tracksTotal}` : VF.toString();
              yF.push({
                key: "track",
                value: dL(LF)
              })
            } else yF.push({
              key: "trkn",
              value: cF("data", [fF(0), fF(0), RF(0), RF(VF), RF(FF.tracksTotal ?? 0), RF(0)])
            });
            break;
          case "discNumber":
            LF || yF.push({
              key: "disc",
              value: cF("data", [fF(0), fF(0), RF(0), RF(VF), RF(FF.discsTotal ?? 0), RF(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, pF.H)(EF)
        }
        if (FF.raw)
          for (const EF in FF.raw) {
            const VF = FF.raw[EF];
            null == VF || !LF && 4 !== EF.length || yF.some((FF => FF.key === EF)) || ("string" === typeof VF ? yF.push({
              key: EF,
              value: dL(VF)
            }) : VF instanceof Uint8Array ? yF.push({
              key: EF,
              value: cF("data", [fF(0), fF(0), Array.from(VF)])
            }) : VF instanceof CF.j && yF.push({
              key: EF,
              value: cF("data", [fF(YL[VF.mimeType] ?? 0), fF(0), Array.from(VF.data)])
            }))
          }
        return yF
      },
      TL = FF => {
        const LF = xL(FF, !1);
        return 0 === LF.length ? null : mF("meta", 0, 0, void 0, [iF(!1, "mdir", "", "appl"), cF("ilst", void 0, LF.map((FF => cF(FF.key, void 0, [FF.value]))))])
      },
      iL = FF => {
        const LF = xL(FF, !0);
        return 0 === LF.length ? null : cF("meta", void 0, [iF(!1, "mdta", ""), mF("keys", 0, 0, [fF(LF.length)], LF.map((FF => cF("mdta", [...pF.qd.encode(FF.key)])))), cF("ilst", void 0, LF.map(((FF, LF) => {
          const yF = String.fromCharCode(...fF(LF + 1));
          return cF(yF, void 0, [FF.value])
        })))])
      },
      dL = FF => cF("data", [fF(1), fF(0), ...pF.qd.encode(FF)]),
      Fy = (FF, LF) => {
        switch (FF) {
          case "avc":
            return LF.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return LF
        }
      },
      Ly = {
        avc: FF => FF.info.decoderConfig && cF("avcC", [...(0, pF.wd)(FF.info.decoderConfig.description)]),
        hevc: FF => FF.info.decoderConfig && cF("hvcC", [...(0, pF.wd)(FF.info.decoderConfig.description)]),
        vp8: NL,
        vp9: NL,
        av1: FF => cF("av1C", (0, VF.I)(FF.info.decoderConfig.codec)),
        prores: null
      },
      yy = (FF, LF, yF) => {
        switch (FF) {
          case "aac":
          case "mp3":
          case "vorbis":
            return "mp4a";
          case "opus":
            return "Opus";
          case "flac":
            return "fLaC";
          case "ulaw":
            return "ulaw";
          case "alaw":
            return "alaw";
          case "pcm-u8":
            return "raw ";
          case "pcm-s8":
            return "sowt";
          case "ac3":
            return "ac-3";
          case "eac3":
            return "ec-3";
          case "dts":
            return LF
        }
        if (yF) switch (FF) {
          case "pcm-s16":
            return "sowt";
          case "pcm-s16be":
            return "twos";
          case "pcm-s24":
          case "pcm-s24be":
            return "in24";
          case "pcm-s32":
          case "pcm-s32be":
            return "in32";
          case "pcm-f32":
          case "pcm-f32be":
            return "fl32";
          case "pcm-f64":
          case "pcm-f64be":
            return "fl64"
        } else switch (FF) {
          case "pcm-s16":
          case "pcm-s16be":
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
            return "ipcm";
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return "fpcm"
        }
      },
      Ey = (FF, LF) => {
        switch (FF) {
          case "aac":
          case "mp3":
          case "vorbis":
            return AL;
          case "opus":
            return eL;
          case "flac":
            return bL;
          case "ac3":
            return QL;
          case "eac3":
            return ML;
          case "dts":
            return wL
        }
        if (LF) switch (FF) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return CL
        } else switch (FF) {
          case "pcm-s16":
          case "pcm-s16be":
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return vL
        }
        return null
      },
      Vy = {
        webvtt: "wvtt"
      },
      Uy = {
        webvtt: FF => cF("vttC", [...pF.qd.encode(FF.info.config.description)])
      },
      Zy = FF => {
        (0, pF.J)(3 === FF.length);
        let LF = 0;
        for (let yF = 0; yF < 3; yF++) LF <<= 5, LF += FF.charCodeAt(yF) - 96;
        return LF
      };
    var py = yF(43066),
      uy = yF(43075);
    const Hy = FF => {
        const LF = FF.filePos,
          yF = NF(FF, 9),
          EF = new eF.e(yF);
        if (4095 !== EF.readBits(12)) return null;
        EF.skipBits(1);
        if (0 !== EF.readBits(2)) return null;
        const VF = EF.readBits(1),
          UF = EF.readBits(2) + 1,
          ZF = EF.readBits(4);
        if (15 === ZF) return null;
        EF.skipBits(1);
        const pF = EF.readBits(3);
        if (0 === pF) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        EF.skipBits(1), EF.skipBits(1), EF.skipBits(1), EF.skipBits(1);
        const uF = EF.readBits(13);
        EF.skipBits(11);
        const HF = EF.readBits(2) + 1;
        if (1 !== HF) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let rF = null;
        return 1 === VF ? FF.filePos -= 2 : rF = EF.readBits(16), {
          objectType: UF,
          samplingFrequencyIndex: ZF,
          channelConfiguration: pF,
          frameLength: uF,
          numberOfAacFrames: HF,
          crcCheck: rF,
          startPos: LF
        }
      },
      Ny = 57600,
      ry = FF => {
        const LF = {},
          yF = FF.track;
        return void 0 !== yF.metadata.name && (LF.name = yF.metadata.name), LF
      },
      Ay = function(FF, LF) {
        const yF = FF * LF;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(yF) : yF
      },
      Cy = FF => {
        if (0 === FF.samples.length) return 0;
        let LF = 1 / 0,
          yF = -1 / 0;
        for (let EF = 0; EF < FF.samples.length; EF++) {
          const VF = FF.samples[EF];
          VF.timestamp < LF && (LF = VF.timestamp), VF.timestamp + VF.duration > yF && (yF = VF.timestamp + VF.duration)
        }
        return LF === 1 / 0 ? 0 : yF - LF
      };
    class Jy extends JF {
      constructor(FF, LF) {
        super(FF), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new uy.c, this.auxWriter = new py.d(this.auxTarget, !1), this.auxBoxWriter = new QF(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, pF.Oc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = LF, this.formatOptions = {
          ...LF._options
        }, this.isQuickTime = LF instanceof cy, this.isCmaf = LF instanceof Ky, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (LF instanceof Ky ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const FF = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((FF => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : FF instanceof uy.c)), this.boxWriter = new QF(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof uy.c && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const FF = await this.output._getInitTarget(),
            LF = new py.d(FF, !0);
          LF.start(), this.initWriter = LF, this.initBoxWriter = new QF(LF)
        }
        const LF = this.output.tracks.some((FF => FF.isVideoTrack() && "avc" === FF.source._codec));
        {
          const FF = this.initBoxWriter ?? this.boxWriter;
          if ((0, pF.J)(FF), this.formatOptions.onFtyp && FF.writer.startTrackingWrites(), FF.writeBox((FF => {
              const LF = 512;
              return FF.isQuickTime ? cF("ftyp", [WF("qt  "), fF(LF), WF("qt  ")]) : FF.fragmented ? FF.cmaf ? cF("ftyp", [WF("iso5"), fF(LF), WF("iso5"), WF("iso6"), WF("mp41"), WF("cmfc"), WF("dash")]) : cF("ftyp", [WF("iso5"), fF(LF), WF("iso5"), WF("iso6"), WF("mp41")]) : cF("ftyp", [WF("isom"), fF(LF), WF("isom"), FF.holdsAvc ? WF("avc1") : [], WF("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: LF,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: LF,
              start: yF
            } = FF.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(LF, yF)
          }
          this.ftypSize = FF.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const yF of this.output.tracks)
            if (void 0 === yF.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, pF.J)(this.writer), (0, pF.J)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = BF(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const yF of this.output.tracks) yF.isVideoTrack() && yF.metadata.decoderConfig ? this.getVideoTrackData(yF, yF.metadata.primingPacket ?? null, {
          decoderConfig: yF.metadata.decoderConfig
        }) : yF.isAudioTrack() && yF.metadata.decoderConfig && this.getAudioTrackData(yF, yF.metadata.primingPacket ?? null, {
          decoderConfig: yF.metadata.decoderConfig
        });
        FF()
      }
      allTracksAreKnown() {
        for (const FF of this.output.tracks)
          if (!FF.source._closed && !this.trackDatas.some((LF => LF.track === FF))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const FF = this.trackDatas.map((FF => {
          if ("video" === FF.type) return FF.info.decoderConfig.codec;
          if ("audio" === FF.type) return FF.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [FF.track.source._codec]
        }));
        return (FF => {
          let LF = (FF.hasVideo ? "video/" : FF.hasAudio ? "audio/" : "application/") + (FF.isQuickTime ? "quicktime" : "mp4");
          FF.codecStrings.length > 0 && (LF += `; codecs="${[...new Set(FF.codecStrings)].join(", ")}"`);
          return LF
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((FF => "video" === FF.type)),
          hasAudio: this.trackDatas.some((FF => "audio" === FF.type)),
          codecStrings: FF
        })
      }
      getVideoTrackData(FF, LF, yF) {
        const EF = this.trackDatas.find((LF => LF.track === FF));
        if (EF) return EF;
        (0, VF.cb)(yF, FF.source._codec), (0, pF.J)(yF), (0, pF.J)(yF.decoderConfig);
        const UF = {
          ...yF.decoderConfig
        };
        (0, pF.J)(void 0 !== UF.codedWidth), (0, pF.J)(void 0 !== UF.codedHeight);
        let ZF = !1;
        if ("avc" !== FF.source._codec || UF.description) {
          if ("hevc" === FF.source._codec && !UF.description) {
            if (!LF) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const FF = (0, GF.Q)(LF.data);
            if (!FF) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            UF.description = (0, GF.yb)(FF), ZF = !0
          }
        } else {
          if (!LF) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const FF = (0, GF.M)(LF.data);
          if (!FF) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          UF.description = (0, GF.vb)(FF), ZF = !0
        }
        const uF = (0, pF.mb)(1 / (FF.metadata.frameRate ?? Ny), 1e6).den,
          HF = UF.displayAspectWidth,
          NF = UF.displayAspectHeight,
          rF = void 0 === HF || void 0 === NF ? {
            num: 1,
            den: 1
          } : (0, pF.ld)({
            num: HF * UF.codedHeight,
            den: NF * UF.codedWidth
          }),
          AF = "ap4h" === UF.codec || "ap4x" === UF.codec,
          CF = {
            muxer: this,
            track: FF,
            type: "video",
            info: {
              width: UF.codedWidth,
              height: UF.codedHeight,
              pixelAspectRatio: rF,
              decoderConfig: UF,
              requiresAnnexBTransformation: ZF,
              hasAlphaChannel: AF
            },
            timescale: uF,
            samples: [],
            sampleQueue: [],
            timestampProcessingQueue: [],
            timeToSampleTable: [],
            compositionTimeOffsetTable: [],
            lastTimescaleUnits: null,
            lastSample: null,
            startTimestampOffset: null,
            finalizedChunks: [],
            currentChunk: null,
            compactlyCodedChunkTable: [],
            closed: !1,
            avgBitrate: FF.source._nominalBitrate ?? FF.metadata.averageBitrate ?? 0,
            maxBitrate: FF.source._nominalBitrate ?? FF.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(CF), this.trackDatas.sort(((FF, LF) => FF.track.id - LF.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), CF
      }
      getAudioTrackData(FF, LF, yF) {
        const UF = this.trackDatas.find((LF => LF.track === FF));
        if (UF) return UF;
        (0, VF.X)(yF, FF.source._codec), (0, pF.J)(yF), (0, pF.J)(yF.decoderConfig);
        const ZF = {
          ...yF.decoderConfig
        };
        let HF = !1;
        if ("aac" === FF.source._codec && !ZF.description) {
          if (!LF) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const FF = Hy(uF.tempFromBytes(LF.data));
          if (!FF) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const yF = EF.e[FF.samplingFrequencyIndex],
            VF = EF.c[FF.channelConfiguration];
          if (void 0 === yF || void 0 === VF) throw new Error("Invalid ADTS frame header.");
          ZF.description = (0, EF.h)({
            objectType: FF.objectType,
            outputSampleRate: yF,
            outputNumberOfChannels: VF
          }), HF = !0
        }
        if (!LF) {
          if ("ac3" === FF.source._codec || "eac3" === FF.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === FF.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const NF = {
          muxer: this,
          track: FF,
          type: "audio",
          info: {
            numberOfChannels: yF.decoderConfig.numberOfChannels,
            sampleRate: yF.decoderConfig.sampleRate,
            decoderConfig: ZF,
            requiresPcmTransformation: !this.isFragmented && VF.r.includes(FF.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: HF,
            primingPacket: LF
          },
          timescale: ZF.sampleRate,
          samples: [],
          sampleQueue: [],
          timestampProcessingQueue: [],
          timeToSampleTable: [],
          compositionTimeOffsetTable: [],
          lastTimescaleUnits: null,
          lastSample: null,
          startTimestampOffset: null,
          finalizedChunks: [],
          currentChunk: null,
          compactlyCodedChunkTable: [],
          closed: !1,
          avgBitrate: FF.source._nominalBitrate ?? FF.metadata.averageBitrate ?? 0,
          maxBitrate: FF.source._nominalBitrate ?? FF.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(NF), this.trackDatas.sort(((FF, LF) => FF.track.id - LF.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), NF
      }
      getSubtitleTrackData(FF, LF) {
        const yF = this.trackDatas.find((LF => LF.track === FF));
        if (yF) return yF;
        (0, VF._)(LF), (0, pF.J)(LF), (0, pF.J)(LF.config);
        const EF = {
          muxer: this,
          track: FF,
          type: "subtitle",
          info: {
            config: LF.config
          },
          timescale: 1e3,
          samples: [],
          sampleQueue: [],
          timestampProcessingQueue: [],
          timeToSampleTable: [],
          compositionTimeOffsetTable: [],
          lastTimescaleUnits: null,
          lastSample: null,
          startTimestampOffset: null,
          finalizedChunks: [],
          currentChunk: null,
          compactlyCodedChunkTable: [],
          closed: !1,
          avgBitrate: FF.source._nominalBitrate ?? FF.metadata.averageBitrate ?? 0,
          maxBitrate: FF.source._nominalBitrate ?? FF.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(EF), this.trackDatas.sort(((FF, LF) => FF.track.id - LF.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), EF
      }
      async addEncodedVideoPacket(FF, LF, yF) {
        const EF = await this.mutex.acquire();
        try {
          const EF = this.getVideoTrackData(FF, LF, yF);
          let VF = LF.data;
          if (EF.info.requiresAnnexBTransformation) {
            const FF = [...(0, GF.$)(VF)].map((FF => VF.subarray(FF.offset, FF.offset + FF.length)));
            if (0 === FF.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            VF = (0, GF.w)(FF, 4)
          }
          this.validateTimestamp(EF.track, LF.timestamp, "key" === LF.type);
          const UF = this.createSampleForTrack(EF, VF, LF.timestamp, LF.duration, LF.type);
          await this.registerSample(EF, UF)
        } finally {
          EF()
        }
      }
      async addEncodedAudioPacket(FF, LF, yF) {
        const EF = await this.mutex.acquire();
        try {
          const EF = this.getAudioTrackData(FF, LF, yF);
          let UF = LF.data;
          if (EF.info.requiresAdtsStripping) {
            const FF = Hy(uF.tempFromBytes(UF));
            if (!FF) throw new Error("Expected ADTS frame, didn't get one.");
            const LF = null === FF.crcCheck ? 7 : 9;
            UF = UF.subarray(LF)
          }
          this.validateTimestamp(EF.track, LF.timestamp, "key" === LF.type);
          let ZF = LF.timestamp,
            pF = LF.duration;
          if (EF.info.requiresPcmTransformation) {
            const FF = (0, VF.V)(EF.info.decoderConfig.codec).sampleSize * EF.info.numberOfChannels;
            if (pF = UF.byteLength / FF / EF.info.sampleRate, null !== EF.info.expectedNextPcmPacketTimestamp) {
              const FF = ZF - EF.info.expectedNextPcmPacketTimestamp;
              if (FF < .01) ZF = EF.info.expectedNextPcmPacketTimestamp;
              else {
                const LF = await this.padWithSilence(EF, EF.info.expectedNextPcmPacketTimestamp, FF);
                ZF = EF.info.expectedNextPcmPacketTimestamp + LF
              }
            }
            EF.info.expectedNextPcmPacketTimestamp = ZF + pF
          }
          const HF = this.createSampleForTrack(EF, UF, ZF, pF, LF.type);
          await this.registerSample(EF, HF)
        } finally {
          EF()
        }
      }
      async padWithSilence(FF, LF, yF) {
        const EF = Ay(yF, FF.timescale);
        if (yF = EF / FF.timescale, EF > 0) {
          const {
            sampleSize: UF,
            silentValue: ZF
          } = (0, VF.V)(FF.info.decoderConfig.codec), pF = EF * FF.info.numberOfChannels, uF = new Uint8Array(UF * pF).fill(ZF), HF = this.createSampleForTrack(FF, new Uint8Array(uF.buffer), LF, yF, "key");
          await this.registerSample(FF, HF)
        }
        return yF
      }
      async addSubtitleCue(FF, LF, yF) {
        const EF = await this.mutex.acquire();
        try {
          const EF = this.getSubtitleTrackData(FF, yF);
          this.validateTimestamp(EF.track, LF.timestamp, !0), "webvtt" === FF.source._codec && (EF.cueQueue.push(LF), await this.processWebVTTCues(EF, LF.timestamp))
        } finally {
          EF()
        }
      }
      async processWebVTTCues(FF, LF) {
        for (; FF.cueQueue.length > 0;) {
          FF.lastCueEndTimestamp ??= Math.min(0, FF.cueQueue[0].timestamp);
          const yF = new Set([]);
          for (const HF of FF.cueQueue)(0, pF.J)(HF.timestamp <= LF), (0, pF.J)(FF.lastCueEndTimestamp <= HF.timestamp + HF.duration), yF.add(Math.max(HF.timestamp, FF.lastCueEndTimestamp)), yF.add(HF.timestamp + HF.duration);
          const EF = [...yF].sort(((FF, LF) => FF - LF)),
            VF = EF[0],
            UF = EF[1] ?? VF;
          if (LF < UF) break;
          if (FF.lastCueEndTimestamp < VF) {
            this.auxWriter.seek(0);
            const LF = oL();
            this.auxBoxWriter.writeBox(LF);
            const yF = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              EF = this.createSampleForTrack(FF, yF, FF.lastCueEndTimestamp, VF - FF.lastCueEndTimestamp, "key");
            await this.registerSample(FF, EF), FF.lastCueEndTimestamp = VF
          }
          this.auxWriter.seek(0);
          for (let LF = 0; LF < FF.cueQueue.length; LF++) {
            const yF = FF.cueQueue[LF];
            if (yF.timestamp >= UF) break;
            bF.l.lastIndex = 0;
            const EF = bF.l.test(yF.text),
              ZF = yF.timestamp + yF.duration;
            let pF = FF.cueToSourceId.get(yF);
            if (void 0 === pF && UF < ZF && (pF = FF.nextSourceId++, FF.cueToSourceId.set(yF, pF)), yF.notes) {
              const FF = SL(yF.notes);
              this.auxBoxWriter.writeBox(FF)
            }
            const uF = sL(yF.text, EF ? VF : null, yF.identifier ?? null, yF.settings ?? null, pF ?? null);
            this.auxBoxWriter.writeBox(uF), ZF === UF && FF.cueQueue.splice(LF--, 1)
          }
          const ZF = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            uF = this.createSampleForTrack(FF, ZF, VF, UF - VF, "key");
          await this.registerSample(FF, uF), FF.lastCueEndTimestamp = UF
        }
      }
      createSampleForTrack(FF, LF, yF, EF, VF) {
        return {
          timestamp: yF,
          decodeTimestamp: yF,
          duration: EF,
          data: LF,
          size: LF.byteLength,
          type: VF,
          timescaleUnitsToNextSample: Ay(EF, FF.timescale)
        }
      }
      processTimestamps(FF, LF) {
        if (0 === FF.timestampProcessingQueue.length) return;
        if ("audio" === FF.type && FF.info.requiresPcmTransformation) {
          (0, pF.J)(!this.isFragmented), FF.startTimestampOffset ??= FF.timestampProcessingQueue[0].timestamp;
          let LF = 0;
          for (let yF = 0; yF < FF.timestampProcessingQueue.length; yF++) {
            const EF = FF.timestampProcessingQueue[yF];
            LF += Ay(EF.duration, FF.timescale)
          }
          if (0 === FF.timeToSampleTable.length) FF.timeToSampleTable.push({
            sampleCount: LF,
            sampleDelta: 1
          });
          else {
            (0, pF.rc)(FF.timeToSampleTable).sampleCount += LF
          }
          return void(FF.timestampProcessingQueue.length = 0)
        }
        const yF = FF.timestampProcessingQueue.map((FF => FF.timestamp)).sort(((FF, LF) => FF - LF));
        this.isFragmented ? FF.startTimestampOffset ??= Math.min(yF[0], 0) : FF.startTimestampOffset ??= yF[0];
        for (let EF = 0; EF < FF.timestampProcessingQueue.length; EF++) {
          const LF = FF.timestampProcessingQueue[EF];
          LF.decodeTimestamp = yF[EF];
          const VF = Ay(LF.timestamp - LF.decodeTimestamp, FF.timescale),
            UF = Ay(LF.duration, FF.timescale);
          if (null !== FF.lastTimescaleUnits) {
            (0, pF.J)(FF.lastSample);
            const yF = Ay(LF.decodeTimestamp, FF.timescale, !1),
              EF = Math.round(yF - FF.lastTimescaleUnits);
            if ((0, pF.J)(EF >= 0), FF.lastTimescaleUnits += EF, FF.lastSample.timescaleUnitsToNextSample = EF, !this.isFragmented) {
              let LF = (0, pF.rc)(FF.timeToSampleTable);
              if ((0, pF.J)(LF), 1 === LF.sampleCount) {
                LF.sampleDelta = EF;
                const yF = FF.timeToSampleTable[FF.timeToSampleTable.length - 2];
                yF && yF.sampleDelta === EF && (yF.sampleCount++, FF.timeToSampleTable.pop(), LF = yF)
              } else LF.sampleDelta !== EF && (LF.sampleCount--, FF.timeToSampleTable.push(LF = {
                sampleCount: 1,
                sampleDelta: EF
              }));
              LF.sampleDelta === UF ? LF.sampleCount++ : FF.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: UF
              });
              const yF = (0, pF.rc)(FF.compositionTimeOffsetTable);
              (0, pF.J)(yF), yF.sampleCompositionTimeOffset === VF ? yF.sampleCount++ : FF.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: VF
              })
            }
          } else FF.lastTimescaleUnits = Ay(LF.decodeTimestamp, FF.timescale, !1), this.isFragmented || (FF.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: UF
          }), FF.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: VF
          }));
          FF.lastSample = LF
        }
        if (FF.timestampProcessingQueue.length = 0, (0, pF.J)(FF.lastSample), (0, pF.J)(null !== FF.lastTimescaleUnits), void 0 !== LF && 0 === FF.lastSample.timescaleUnitsToNextSample) {
          (0, pF.J)("key" === LF.type);
          const yF = Ay(LF.timestamp, FF.timescale, !1),
            EF = Math.round(yF - FF.lastTimescaleUnits);
          FF.lastSample.timescaleUnitsToNextSample = EF
        }
      }
      async registerSample(FF, LF) {
        "key" === LF.type && this.processTimestamps(FF, LF), FF.timestampProcessingQueue.push(LF), this.isFragmented ? (FF.sampleQueue.push(LF), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(FF, LF) : await this.addSampleToTrack(FF, LF)
      }
      async addSampleToTrack(FF, LF) {
        if (!this.isFragmented && (FF.samples.push(LF), "reserve" === this.fastStart)) {
          const LF = FF.track.metadata.maximumPacketCount;
          if ((0, pF.J)(void 0 !== LF), FF.samples.length > LF) throw new Error(`Track #${FF.track.id} has already reached the maximum packet count (${LF}). Either add less packets or increase the maximum packet count.`)
        }
        let yF = !1;
        if (FF.currentChunk) {
          FF.currentChunk.startTimestamp = Math.min(FF.currentChunk.startTimestamp, LF.timestamp);
          const EF = LF.timestamp - FF.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const VF = this.trackDatas.every((yF => {
              if (FF === yF) return "key" === LF.type;
              const EF = yF.sampleQueue[0];
              return EF ? "key" === EF.type : yF.closed
            }));
            EF >= this.minimumFragmentDuration && VF && LF.timestamp > this.maxWrittenTimestamp && (yF = !0, await this.finalizeFragment())
          } else yF = EF >= .5
        } else yF = !0;
        yF && (FF.currentChunk && await this.finalizeCurrentChunk(FF), FF.currentChunk = {
          startTimestamp: LF.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, pF.J)(FF.currentChunk), FF.currentChunk.samples.push(LF), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, LF.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, LF.timestamp + LF.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, LF.timestamp))
      }
      async finalizeCurrentChunk(FF) {
        if ((0, pF.J)(!this.isFragmented), (0, pF.J)(this.writer), !FF.currentChunk) return;
        FF.finalizedChunks.push(FF.currentChunk), this.finalizedChunks.push(FF.currentChunk);
        let LF = FF.currentChunk.samples.length;
        if ("audio" === FF.type && FF.info.requiresPcmTransformation && (LF = FF.currentChunk.samples.reduce(((LF, yF) => LF + Ay(yF.duration, FF.timescale)), 0)), 0 !== FF.compactlyCodedChunkTable.length && (0, pF.rc)(FF.compactlyCodedChunkTable).samplesPerChunk === LF || FF.compactlyCodedChunkTable.push({
            firstChunk: FF.finalizedChunks.length,
            samplesPerChunk: LF
          }), "in-memory" !== this.fastStart) {
          FF.currentChunk.offset = this.writer.getPos();
          for (const LF of FF.currentChunk.samples)(0, pF.J)(LF.data), this.writer.write(LF.data), LF.data = null;
          await this.writer.flush()
        } else FF.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, pF.J)(this.isFragmented), FF || this.allTracksAreKnown()) FF: for (;;) {
          let LF = null,
            yF = 1 / 0;
          for (const VF of this.trackDatas) {
            if (!FF && 0 === VF.sampleQueue.length && !VF.closed) break FF;
            VF.sampleQueue.length > 0 && VF.sampleQueue[0].timestamp < yF && (LF = VF, yF = VF.sampleQueue[0].timestamp)
          }
          if (!LF) break;
          const EF = LF.sampleQueue.shift();
          await this.addSampleToTrack(LF, EF)
        }
      }
      async finalizeFragment() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, pF.J)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const FF = this.initBoxWriter ?? this.boxWriter;
          (0, pF.J)(FF), this.formatOptions.onMoov && FF.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const LF = oF(this);
          if (FF.writeBox(LF), this.formatOptions.onMoov) {
            const {
              data: LF,
              start: yF
            } = FF.writer.stopTrackingWrites();
            this.formatOptions.onMoov(LF, yF)
          }
          if (this.isCmaf) {
            (0, pF.J)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new QF(this.writer);
            const FF = this.boxWriter.measureBox(hF()),
              LF = this.boxWriter.measureBox(zF(this, 0));
            this.segmentHeaderSize = FF + LF, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, pF.J)(this.writer), (0, pF.J)(this.boxWriter);
        const LF = this.trackDatas.filter((FF => FF.currentChunk));
        if (0 === LF.length) return void(FF && await this.writer.flush());
        const yF = this.nextFragmentNumber++,
          EF = IL(yF, LF),
          VF = this.writer.getPos(),
          UF = VF + this.boxWriter.measureBox(EF);
        let ZF = UF + 8,
          uF = 1 / 0;
        for (let CF = 0; CF < LF.length; CF++) {
          const FF = LF[CF];
          (0, pF.J)(FF.currentChunk), (0, pF.J)(null !== FF.startTimestampOffset), FF.currentChunk.offset = ZF, FF.currentChunk.moofOffset = VF, FF.currentChunk.trafIndex = CF, FF.currentChunk.startTimestamp -= FF.startTimestampOffset;
          for (const LF of FF.currentChunk.samples) ZF += LF.size, LF.timestamp -= FF.startTimestampOffset, LF.decodeTimestamp -= FF.startTimestampOffset;
          uF = Math.min(uF, FF.currentChunk.startTimestamp)
        }
        const HF = ZF - UF,
          NF = HF >= 2 ** 32;
        if (NF)
          for (const pF of LF) pF.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const rF = IL(yF, LF);
        if (this.boxWriter.writeBox(rF), this.formatOptions.onMoof) {
          const {
            data: FF,
            start: LF
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(FF, LF, uF)
        }(0, pF.J)(this.writer.getPos() === UF), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const AF = BF(NF);
        AF.size = HF, this.boxWriter.writeBox(AF), this.writer.seek(UF + (NF ? 16 : 8));
        for (const pF of LF)
          for (const FF of pF.currentChunk.samples) this.writer.write(FF.data), FF.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: FF,
            start: LF
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(FF, LF)
        }
        for (const pF of LF) pF.finalizedChunks.push(pF.currentChunk), this.finalizedChunks.push(pF.currentChunk), pF.currentChunk = null;
        FF && await this.writer.flush()
      }
      async registerSampleFastStartReserve(FF, LF) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(FF, LF)) : FF.sampleQueue.push(LF)
      }
      async createFastStartReserveMdat() {
        (0, pF.J)(this.writer), (0, pF.J)(this.boxWriter), this.ensureOneEnabledTrack();
        const FF = oF(this),
          LF = this.boxWriter.measureBox(FF) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, pF.J)(null !== this.ftypSize), this.writer.seek(this.ftypSize + LF), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = BF(!0), this.boxWriter.writeBox(this.mdat);
        for (const yF of this.trackDatas) {
          for (const FF of yF.sampleQueue) await this.addSampleToTrack(yF, FF);
          yF.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, pF.J)("reserve" === this.fastStart);
        let FF = 0;
        for (const LF of this.trackDatas) {
          const yF = LF.track.metadata.maximumPacketCount;
          (0, pF.J)(void 0 !== yF), FF += 8 * Math.ceil(2 / 3 * yF), FF += 4 * yF, FF += 8 * Math.ceil(2 / 3 * yF), FF += 12 * Math.ceil(2 / 3 * yF), FF += 4 * yF, FF += 8 * yF
        }
        return FF
      }
      async onTrackClose(FF) {
        const LF = await this.mutex.acquire(),
          yF = this.trackDatas.find((LF => LF.track === FF));
        yF && (yF.closed = !0, "subtitle" === yF.type && "webvtt" === FF.source._codec && await this.processWebVTTCues(yF, 1 / 0), this.processTimestamps(yF)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), LF()
      }
      ensureOneEnabledTrack() {
        for (const FF of ["video", "audio", "subtitle"]) {
          const LF = this.trackDatas.filter((LF => LF.type === FF));
          if (0 === LF.length) continue;
          if (!LF.some((FF => !1 !== FF.track.metadata.disposition?.default))) {
            const FF = LF[0];
            FF.track.metadata.disposition = {
              ...FF.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, pF.J)(this.isFragmented);
        const FF = await this.mutex.acquire();
        try {
          for (const FF of this.trackDatas) "subtitle" === FF.type && "webvtt" === FF.track.source._codec && await this.processWebVTTCues(FF, 1 / 0), this.processTimestamps(FF);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          FF()
        }
      }
      async finalize() {
        const FF = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const yF of this.trackDatas) yF.closed = !0, "subtitle" === yF.type && "webvtt" === yF.track.source._codec && await this.processWebVTTCues(yF, 1 / 0), this.processTimestamps(yF);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const yF of this.trackDatas) {
            await this.finalizeCurrentChunk(yF);
            const FF = Cy(yF);
            if (FF > 0) {
              let LF = 0;
              for (const FF of yF.samples) LF += FF.size;
              yF.avgBitrate = Math.round(8 * LF / FF)
            } else yF.avgBitrate = 0;
            let LF = 0,
              EF = 0,
              VF = 0;
            for (let UF = 0; UF < yF.samples.length; UF++) {
              const FF = yF.samples[UF];
              for (EF += FF.size; FF.decodeTimestamp - yF.samples[LF].decodeTimestamp >= 1;) EF -= yF.samples[LF].size, LF++;
              VF = Math.max(VF, EF)
            }
            if (yF.maxBitrate = 8 * VF, null !== yF.startTimestampOffset)
              for (let UF = 0; UF < yF.samples.length; UF++) {
                const FF = yF.samples[UF];
                FF.timestamp -= yF.startTimestampOffset, FF.decodeTimestamp -= yF.startTimestampOffset
              }
          }
        if ((0, pF.J)(this.writer), (0, pF.J)(this.boxWriter), "in-memory" === this.fastStart) {
          let FF;
          this.mdat = BF(!1);
          for (let yF = 0; yF < 2; yF++) {
            const LF = oF(this),
              yF = this.boxWriter.measureBox(LF);
            FF = this.boxWriter.measureBox(this.mdat);
            let EF = this.writer.getPos() + yF + FF;
            for (const VF of this.finalizedChunks) {
              VF.offset = EF;
              for (const {
                  data: LF
                }
                of VF.samples)(0, pF.J)(LF), EF += LF.byteLength, FF += LF.byteLength
            }
            if (EF < 2 ** 32) break;
            FF >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const LF = oF(this);
          if (this.boxWriter.writeBox(LF), this.formatOptions.onMoov) {
            const {
              data: FF,
              start: LF
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(FF, LF)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = FF, this.boxWriter.writeBox(this.mdat);
          for (const yF of this.finalizedChunks)
            for (const FF of yF.samples)(0, pF.J)(FF.data), this.writer.write(FF.data), FF.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: FF,
              start: LF
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(FF, LF)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const FF = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(hF()), this.boxWriter.writeBox(zF(this, FF))
          } else {
            const FF = this.writer.getPos(),
              yF = (LF = this.trackDatas, cF("mfra", void 0, [...LF.map(zL), BL()]));
            this.boxWriter.writeBox(yF);
            const EF = this.writer.getPos() - FF;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(EF)
          }
        else {
          (0, pF.J)(this.mdat);
          const FF = this.boxWriter.offsets.get(this.mdat);
          (0, pF.J)(void 0 !== FF);
          const LF = this.writer.getPos() - FF;
          if (this.mdat.size = LF, this.mdat.largeSize = LF >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: FF,
              start: LF
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(FF, LF)
          }
          const yF = oF(this);
          if ("reserve" === this.fastStart) {
            (0, pF.J)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(yF);
            const FF = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: FF
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(yF);
          if (this.formatOptions.onMoov) {
            const {
              data: FF,
              start: LF
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(FF, LF)
          }
        }
        var LF;
        FF()
      }
    }
    class Gy {
      constructor(FF) {
        this.value = FF
      }
    }
    class ey {
      constructor(FF) {
        this.value = FF
      }
    }
    class by {
      constructor(FF) {
        this.value = FF
      }
    }
    class vy {
      constructor(FF) {
        this.value = FF
      }
    }
    var Qy;
    ! function(FF) {
      FF[FF.EBML = 440786851] = "EBML", FF[FF.EBMLVersion = 17030] = "EBMLVersion", FF[FF.EBMLReadVersion = 17143] = "EBMLReadVersion", FF[FF.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", FF[FF.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", FF[FF.DocType = 17026] = "DocType", FF[FF.DocTypeVersion = 17031] = "DocTypeVersion", FF[FF.DocTypeReadVersion = 17029] = "DocTypeReadVersion", FF[FF.Void = 236] = "Void", FF[FF.Segment = 408125543] = "Segment", FF[FF.SeekHead = 290298740] = "SeekHead", FF[FF.Seek = 19899] = "Seek", FF[FF.SeekID = 21419] = "SeekID", FF[FF.SeekPosition = 21420] = "SeekPosition", FF[FF.Duration = 17545] = "Duration", FF[FF.Info = 357149030] = "Info", FF[FF.TimestampScale = 2807729] = "TimestampScale", FF[FF.MuxingApp = 19840] = "MuxingApp", FF[FF.WritingApp = 22337] = "WritingApp", FF[FF.Tracks = 374648427] = "Tracks", FF[FF.TrackEntry = 174] = "TrackEntry", FF[FF.TrackNumber = 215] = "TrackNumber", FF[FF.TrackUID = 29637] = "TrackUID", FF[FF.TrackType = 131] = "TrackType", FF[FF.FlagEnabled = 185] = "FlagEnabled", FF[FF.FlagDefault = 136] = "FlagDefault", FF[FF.FlagForced = 21930] = "FlagForced", FF[FF.FlagOriginal = 21934] = "FlagOriginal", FF[FF.FlagHearingImpaired = 21931] = "FlagHearingImpaired", FF[FF.FlagVisualImpaired = 21932] = "FlagVisualImpaired", FF[FF.FlagCommentary = 21935] = "FlagCommentary", FF[FF.FlagLacing = 156] = "FlagLacing", FF[FF.Name = 21358] = "Name", FF[FF.Language = 2274716] = "Language", FF[FF.LanguageBCP47 = 2274717] = "LanguageBCP47", FF[FF.CodecID = 134] = "CodecID", FF[FF.CodecPrivate = 25506] = "CodecPrivate", FF[FF.CodecDelay = 22186] = "CodecDelay", FF[FF.SeekPreRoll = 22203] = "SeekPreRoll", FF[FF.DefaultDuration = 2352003] = "DefaultDuration", FF[FF.Video = 224] = "Video", FF[FF.PixelWidth = 176] = "PixelWidth", FF[FF.PixelHeight = 186] = "PixelHeight", FF[FF.DisplayWidth = 21680] = "DisplayWidth", FF[FF.DisplayHeight = 21690] = "DisplayHeight", FF[FF.DisplayUnit = 21682] = "DisplayUnit", FF[FF.AlphaMode = 21440] = "AlphaMode", FF[FF.Audio = 225] = "Audio", FF[FF.SamplingFrequency = 181] = "SamplingFrequency", FF[FF.Channels = 159] = "Channels", FF[FF.BitDepth = 25188] = "BitDepth", FF[FF.SimpleBlock = 163] = "SimpleBlock", FF[FF.BlockGroup = 160] = "BlockGroup", FF[FF.Block = 161] = "Block", FF[FF.BlockAdditions = 30113] = "BlockAdditions", FF[FF.BlockMore = 166] = "BlockMore", FF[FF.BlockAdditional = 165] = "BlockAdditional", FF[FF.BlockAddID = 238] = "BlockAddID", FF[FF.BlockDuration = 155] = "BlockDuration", FF[FF.ReferenceBlock = 251] = "ReferenceBlock", FF[FF.Cluster = 524531317] = "Cluster", FF[FF.Timestamp = 231] = "Timestamp", FF[FF.Cues = 475249515] = "Cues", FF[FF.CuePoint = 187] = "CuePoint", FF[FF.CueTime = 179] = "CueTime", FF[FF.CueTrackPositions = 183] = "CueTrackPositions", FF[FF.CueTrack = 247] = "CueTrack", FF[FF.CueClusterPosition = 241] = "CueClusterPosition", FF[FF.Colour = 21936] = "Colour", FF[FF.MatrixCoefficients = 21937] = "MatrixCoefficients", FF[FF.TransferCharacteristics = 21946] = "TransferCharacteristics", FF[FF.Primaries = 21947] = "Primaries", FF[FF.Range = 21945] = "Range", FF[FF.Projection = 30320] = "Projection", FF[FF.ProjectionType = 30321] = "ProjectionType", FF[FF.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", FF[FF.ProjectionPosePitch = 30324] = "ProjectionPosePitch", FF[FF.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", FF[FF.Attachments = 423732329] = "Attachments", FF[FF.AttachedFile = 24999] = "AttachedFile", FF[FF.FileDescription = 18046] = "FileDescription", FF[FF.FileName = 18030] = "FileName", FF[FF.FileMediaType = 18016] = "FileMediaType", FF[FF.FileData = 18012] = "FileData", FF[FF.FileUID = 18094] = "FileUID", FF[FF.Chapters = 272869232] = "Chapters", FF[FF.Tags = 307544935] = "Tags", FF[FF.Tag = 29555] = "Tag", FF[FF.Targets = 25536] = "Targets", FF[FF.TargetTypeValue = 26826] = "TargetTypeValue", FF[FF.TargetType = 25546] = "TargetType", FF[FF.TagTrackUID = 25541] = "TagTrackUID", FF[FF.TagEditionUID = 25545] = "TagEditionUID", FF[FF.TagChapterUID = 25540] = "TagChapterUID", FF[FF.TagAttachmentUID = 25542] = "TagAttachmentUID", FF[FF.SimpleTag = 26568] = "SimpleTag", FF[FF.TagName = 17827] = "TagName", FF[FF.TagLanguage = 17530] = "TagLanguage", FF[FF.TagString = 17543] = "TagString", FF[FF.TagBinary = 17541] = "TagBinary", FF[FF.ContentEncodings = 28032] = "ContentEncodings", FF[FF.ContentEncoding = 25152] = "ContentEncoding", FF[FF.ContentEncodingOrder = 20529] = "ContentEncodingOrder", FF[FF.ContentEncodingScope = 20530] = "ContentEncodingScope", FF[FF.ContentCompression = 20532] = "ContentCompression", FF[FF.ContentCompAlgo = 16980] = "ContentCompAlgo", FF[FF.ContentCompSettings = 16981] = "ContentCompSettings", FF[FF.ContentEncryption = 20533] = "ContentEncryption"
    }(Qy || (Qy = {}));
    Qy.EBML, Qy.Segment, Qy.SeekHead, Qy.Info, Qy.Cluster, Qy.Tracks, Qy.Cues, Qy.Attachments, Qy.Chapters, Qy.Tags;
    const My = FF => FF < 256 ? 1 : FF < 65536 ? 2 : FF < 1 << 24 ? 3 : FF < 2 ** 32 ? 4 : FF < 2 ** 40 ? 5 : 6,
      wy = FF => FF < 256n ? 1 : FF < 65536n ? 2 : FF < 1n << 24n ? 3 : FF < 1n << 32n ? 4 : FF < 1n << 40n ? 5 : FF < 1n << 48n ? 6 : FF < 1n << 56n ? 7 : 8,
      ay = FF => FF >= -64 && FF < 64 ? 1 : FF >= -8192 && FF < 8192 ? 2 : FF >= -1048576 && FF < 1 << 20 ? 3 : FF >= -(1 << 27) && FF < 1 << 27 ? 4 : FF >= -(2 ** 34) && FF < 2 ** 34 ? 5 : 6;
    class Ry {
      constructor(FF) {
        this.writer = FF, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(FF) {
        this.helperView.setUint8(0, FF), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(FF) {
        this.helperView.setFloat32(0, FF, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(FF) {
        this.helperView.setFloat64(0, FF, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : My(FF),
          yF = 0;
        switch (LF) {
          case 6:
            this.helperView.setUint8(yF++, FF / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(yF++, FF / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(yF++, FF >> 24);
          case 3:
            this.helperView.setUint8(yF++, FF >> 16);
          case 2:
            this.helperView.setUint8(yF++, FF >> 8);
          case 1:
            this.helperView.setUint8(yF++, FF);
            break;
          default:
            throw new Error("Bad unsigned int size " + LF)
        }
        this.writer.write(this.helper.subarray(0, yF))
      }
      writeUnsignedBigInt(FF) {
        let LF = 0;
        for (let yF = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wy(FF)) - 1; yF >= 0; yF--) this.helperView.setUint8(LF++, Number(FF >> BigInt(8 * yF) & 0xffn));
        this.writer.write(this.helper.subarray(0, LF))
      }
      writeSignedInt(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ay(FF);
        FF < 0 && (FF += 2 ** (8 * LF)), this.writeUnsignedInt(FF, LF)
      }
      writeVarInt(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (FF => {
            if (FF < 127) return 1;
            if (FF < 16383) return 2;
            if (FF < 2097151) return 3;
            if (FF < 268435455) return 4;
            if (FF < 2 ** 35 - 1) return 5;
            if (FF < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + FF)
          })(FF),
          yF = 0;
        switch (LF) {
          case 1:
            this.helperView.setUint8(yF++, 128 | FF);
            break;
          case 2:
            this.helperView.setUint8(yF++, 64 | FF >> 8), this.helperView.setUint8(yF++, FF);
            break;
          case 3:
            this.helperView.setUint8(yF++, 32 | FF >> 16), this.helperView.setUint8(yF++, FF >> 8), this.helperView.setUint8(yF++, FF);
            break;
          case 4:
            this.helperView.setUint8(yF++, 16 | FF >> 24), this.helperView.setUint8(yF++, FF >> 16), this.helperView.setUint8(yF++, FF >> 8), this.helperView.setUint8(yF++, FF);
            break;
          case 5:
            this.helperView.setUint8(yF++, 8 | FF / 2 ** 32 & 7), this.helperView.setUint8(yF++, FF >> 24), this.helperView.setUint8(yF++, FF >> 16), this.helperView.setUint8(yF++, FF >> 8), this.helperView.setUint8(yF++, FF);
            break;
          case 6:
            this.helperView.setUint8(yF++, 4 | FF / 2 ** 40 & 3), this.helperView.setUint8(yF++, FF / 2 ** 32 | 0), this.helperView.setUint8(yF++, FF >> 24), this.helperView.setUint8(yF++, FF >> 16), this.helperView.setUint8(yF++, FF >> 8), this.helperView.setUint8(yF++, FF);
            break;
          default:
            throw new Error("Bad EBML varint size " + LF)
        }
        this.writer.write(this.helper.subarray(0, yF))
      }
      writeAsciiString(FF) {
        this.writer.write(new Uint8Array(FF.split("").map((FF => FF.charCodeAt(0)))))
      }
      writeEBML(FF) {
        if (null !== FF)
          if (FF instanceof Uint8Array) this.writer.write(FF);
          else if (Array.isArray(FF))
          for (const LF of FF) this.writeEBML(LF);
        else if (this.offsets.set(FF, this.writer.getPos()), this.writeUnsignedInt(FF.id), Array.isArray(FF.data)) {
          const LF = this.writer.getPos(),
            yF = -1 === FF.size ? 1 : FF.size ?? 4; - 1 === FF.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + yF);
          const EF = this.writer.getPos();
          if (this.dataOffsets.set(FF, EF), this.writeEBML(FF.data), -1 !== FF.size) {
            const FF = this.writer.getPos() - EF,
              VF = this.writer.getPos();
            this.writer.seek(LF), this.writeVarInt(FF, yF), this.writer.seek(VF)
          }
        } else if ("number" === typeof FF.data) {
          const LF = FF.size ?? My(FF.data);
          this.writeVarInt(LF), this.writeUnsignedInt(FF.data, LF)
        } else if ("bigint" === typeof FF.data) {
          const LF = FF.size ?? wy(FF.data);
          this.writeVarInt(LF), this.writeUnsignedBigInt(FF.data, LF)
        } else if ("string" === typeof FF.data) this.writeVarInt(FF.data.length), this.writeAsciiString(FF.data);
        else if (FF.data instanceof Uint8Array) this.writeVarInt(FF.data.byteLength, FF.size), this.writer.write(FF.data);
        else if (FF.data instanceof Gy) this.writeVarInt(4), this.writeFloat32(FF.data.value);
        else if (FF.data instanceof ey) this.writeVarInt(8), this.writeFloat64(FF.data.value);
        else if (FF.data instanceof by) {
          const LF = FF.size ?? ay(FF.data.value);
          this.writeVarInt(LF), this.writeSignedInt(FF.data.value, LF)
        } else if (FF.data instanceof vy) {
          const LF = pF.qd.encode(FF.data.value);
          this.writeVarInt(LF.length), this.writer.write(LF)
        } else(0, pF.H)(FF.data)
      }
    }
    const qy = {
      avc: "V_MPEG4/ISO/AVC",
      hevc: "V_MPEGH/ISO/HEVC",
      vp8: "V_VP8",
      vp9: "V_VP9",
      av1: "V_AV1",
      prores: "V_PRORES",
      aac: "A_AAC",
      mp3: "A_MPEG/L3",
      opus: "A_OPUS",
      vorbis: "A_VORBIS",
      flac: "A_FLAC",
      ac3: "A_AC3",
      eac3: "A_EAC3",
      dts: "A_DTS",
      "pcm-u8": "A_PCM/INT/LIT",
      "pcm-s16": "A_PCM/INT/LIT",
      "pcm-s16be": "A_PCM/INT/BIG",
      "pcm-s24": "A_PCM/INT/LIT",
      "pcm-s24be": "A_PCM/INT/BIG",
      "pcm-s32": "A_PCM/INT/LIT",
      "pcm-s32be": "A_PCM/INT/BIG",
      "pcm-f32": "A_PCM/FLOAT/IEEE",
      "pcm-f64": "A_PCM/FLOAT/IEEE",
      webvtt: "S_TEXT/WEBVTT"
    };
    const gy = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class fy extends JF {
      constructor(FF, LF) {
        super(FF), this.trackDatas = [], this.allTracksKnown = (0, pF.Oc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = LF
      }
      async start() {
        const FF = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new Ry(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const LF of this.output.tracks) LF.isVideoTrack() && LF.metadata.decoderConfig ? this.getVideoTrackData(LF, LF.metadata.primingPacket ?? null, {
          decoderConfig: LF.metadata.decoderConfig
        }) : LF.isAudioTrack() && LF.metadata.decoderConfig && this.getAudioTrackData(LF, LF.metadata.primingPacket ?? null, {
          decoderConfig: LF.metadata.decoderConfig
        });
        FF()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const FF = {
          id: Qy.EBML,
          data: [{
            id: Qy.EBMLVersion,
            data: 1
          }, {
            id: Qy.EBMLReadVersion,
            data: 1
          }, {
            id: Qy.EBMLMaxIDLength,
            data: 4
          }, {
            id: Qy.EBMLMaxSizeLength,
            data: 8
          }, {
            id: Qy.DocType,
            data: this.format instanceof hy ? "webm" : "matroska"
          }, {
            id: Qy.DocTypeVersion,
            data: 4
          }, {
            id: Qy.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(FF), this.format._options.onEbmlHeader) {
          const {
            data: FF,
            start: LF
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(FF, LF)
        }
      }
      maybeCreateSeekHead(FF) {
        if (this.format._options.appendOnly) return;
        const LF = new Uint8Array([28, 83, 187, 107]),
          yF = new Uint8Array([21, 73, 169, 102]),
          EF = new Uint8Array([22, 84, 174, 107]),
          VF = new Uint8Array([25, 65, 164, 105]),
          UF = new Uint8Array([18, 84, 195, 103]),
          ZF = {
            id: Qy.SeekHead,
            data: [{
              id: Qy.Seek,
              data: [{
                id: Qy.SeekID,
                data: yF
              }, {
                id: Qy.SeekPosition,
                size: 5,
                data: FF ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: Qy.Seek,
              data: [{
                id: Qy.SeekID,
                data: EF
              }, {
                id: Qy.SeekPosition,
                size: 5,
                data: FF ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: Qy.Seek,
              data: [{
                id: Qy.SeekID,
                data: VF
              }, {
                id: Qy.SeekPosition,
                size: 5,
                data: FF ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: Qy.Seek,
              data: [{
                id: Qy.SeekID,
                data: UF
              }, {
                id: Qy.SeekPosition,
                size: 5,
                data: FF ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: Qy.Seek,
              data: [{
                id: Qy.SeekID,
                data: LF
              }, {
                id: Qy.SeekPosition,
                size: 5,
                data: FF ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = ZF
      }
      createSegmentInfo() {
        const FF = {
          id: Qy.Duration,
          data: new ey(0)
        };
        this.segmentDuration = FF;
        const LF = {
          id: Qy.Info,
          data: [{
            id: Qy.TimestampScale,
            data: 1e6
          }, {
            id: Qy.MuxingApp,
            data: vF.d
          }, {
            id: Qy.WritingApp,
            data: vF.d
          }, this.format._options.appendOnly ? null : FF]
        };
        this.segmentInfo = LF
      }
      createTracks() {
        const FF = {
          id: Qy.Tracks,
          data: []
        };
        this.tracksElement = FF;
        for (const LF of this.trackDatas) {
          let yF = qy[LF.track.source._codec];
          (0, pF.J)(yF), "audio" === LF.type && "dts" === LF.track.source._codec && ("dtse" === LF.info.decoderConfig.codec ? yF = "A_DTS/EXPRESS" : "dtsl" === LF.info.decoderConfig.codec && (yF = "A_DTS/LOSSLESS"));
          let EF = 0;
          if ("audio" === LF.type && "opus" === LF.track.source._codec) {
            EF = 8e7;
            const FF = LF.info.decoderConfig.description;
            if (FF) {
              const LF = (0, pF.wd)(FF),
                yF = (0, GF.qb)(LF);
              EF = Math.round(yF.preSkip / VF.n * 1e9)
            }
          }
          FF.data.push({
            id: Qy.TrackEntry,
            data: [{
              id: Qy.TrackNumber,
              data: LF.track.id
            }, {
              id: Qy.TrackUID,
              data: LF.track.id
            }, {
              id: Qy.TrackType,
              data: gy[LF.type]
            }, !1 === LF.track.metadata.disposition?.default ? {
              id: Qy.FlagDefault,
              data: 0
            } : null, LF.track.metadata.disposition?.forced ? {
              id: Qy.FlagForced,
              data: 1
            } : null, LF.track.metadata.disposition?.hearingImpaired ? {
              id: Qy.FlagHearingImpaired,
              data: 1
            } : null, LF.track.metadata.disposition?.visuallyImpaired ? {
              id: Qy.FlagVisualImpaired,
              data: 1
            } : null, LF.track.metadata.disposition?.original ? {
              id: Qy.FlagOriginal,
              data: 1
            } : null, LF.track.metadata.disposition?.commentary ? {
              id: Qy.FlagCommentary,
              data: 1
            } : null, {
              id: Qy.FlagLacing,
              data: 0
            }, {
              id: Qy.Language,
              data: LF.track.metadata.languageCode ?? pF.x
            }, {
              id: Qy.CodecID,
              data: yF
            }, LF.codecPrivate ? {
              id: Qy.CodecPrivate,
              data: (0, pF.wd)(LF.codecPrivate)
            } : null, EF > 0 ? {
              id: Qy.SeekPreRoll,
              data: EF
            } : null, void 0 !== LF.track.metadata.name ? {
              id: Qy.Name,
              data: new vy(LF.track.metadata.name)
            } : null, "video" === LF.type ? this.videoSpecificTrackInfo(LF) : null, "audio" === LF.type ? this.audioSpecificTrackInfo(LF) : null, "subtitle" === LF.type ? this.subtitleSpecificTrackInfo(LF) : null]
          })
        }
      }
      videoSpecificTrackInfo(FF) {
        const {
          frameRate: LF,
          transformationMatrix: yF
        } = FF.track.metadata, EF = [LF ? {
          id: Qy.DefaultDuration,
          data: 1e9 / LF
        } : null];
        let VF, UF, ZF;
        if (yF) {
          VF = (0, pF.qb)(yF);
          const FF = (0, pF.Fc)((0, pF._c)(-VF), yF);
          UF = Math.sign(FF[0]), ZF = Math.sign(FF[4]), -1 === ZF && (ZF = 1, UF = -UF, VF = (0, pF.Hc)(VF + 180))
        } else VF = FF.track.metadata.rotation ?? 0, UF = FF.track.metadata.flip ? -1 : 1, ZF = 1;
        const uF = VF ? (0, pF.Hc)(-1 === UF ? VF : -VF) : 0,
          HF = Math.round(Math.acos(UF) * pF.m),
          NF = Math.round(Math.acos(ZF) * pF.m),
          rF = !!FF.info.aspectRatio && FF.info.aspectRatio.num * FF.info.height !== FF.info.aspectRatio.den * FF.info.width,
          AF = FF.info.decoderConfig.colorSpace,
          CF = {
            id: Qy.Video,
            data: [{
              id: Qy.PixelWidth,
              data: FF.info.width
            }, {
              id: Qy.PixelHeight,
              data: FF.info.height
            }, rF ? {
              id: Qy.DisplayWidth,
              data: FF.info.aspectRatio.num
            } : null, rF ? {
              id: Qy.DisplayHeight,
              data: FF.info.aspectRatio.den
            } : null, rF ? {
              id: Qy.DisplayUnit,
              data: 3
            } : null, FF.info.alphaMode ? {
              id: Qy.AlphaMode,
              data: 1
            } : null, (0, pF.eb)(AF) ? null : {
              id: Qy.Colour,
              data: [{
                id: Qy.MatrixCoefficients,
                data: null != AF?.matrix ? pF.l[AF.matrix] : 2
              }, {
                id: Qy.TransferCharacteristics,
                data: null != AF?.transfer ? pF.s[AF.transfer] : 2
              }, {
                id: Qy.Primaries,
                data: null != AF?.primaries ? pF.c[AF.primaries] : 2
              }, {
                id: Qy.Range,
                data: null != AF?.fullRange ? AF.fullRange ? 2 : 1 : 0
              }]
            }, uF || HF || NF ? {
              id: Qy.Projection,
              data: [{
                id: Qy.ProjectionType,
                data: 0
              }, HF ? {
                id: Qy.ProjectionPoseYaw,
                data: new Gy(HF)
              } : null, NF ? {
                id: Qy.ProjectionPosePitch,
                data: new Gy(NF)
              } : null, uF ? {
                id: Qy.ProjectionPoseRoll,
                data: new Gy((uF + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return EF.push(CF), EF
      }
      audioSpecificTrackInfo(FF) {
        const LF = VF.r.includes(FF.track.source._codec) ? (0, VF.V)(FF.track.source._codec) : null;
        return [{
          id: Qy.Audio,
          data: [{
            id: Qy.SamplingFrequency,
            data: new Gy(FF.info.sampleRate)
          }, {
            id: Qy.Channels,
            data: FF.info.numberOfChannels
          }, LF ? {
            id: Qy.BitDepth,
            data: 8 * LF.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(FF) {
        return []
      }
      maybeCreateTags() {
        const FF = [],
          LF = (LF, yF) => {
            FF.push({
              id: Qy.SimpleTag,
              data: [{
                id: Qy.TagName,
                data: new vy(LF)
              }, "string" === typeof yF ? {
                id: Qy.TagString,
                data: new vy(yF)
              } : {
                id: Qy.TagBinary,
                data: yF
              }]
            })
          },
          yF = this.output._metadataTags,
          EF = new Set;
        for (const {
            key: VF,
            value: UF
          }
          of(0, pF.nc)(yF)) switch (VF) {
          case "title":
            LF("TITLE", UF), EF.add("TITLE");
            break;
          case "description":
            LF("DESCRIPTION", UF), EF.add("DESCRIPTION");
            break;
          case "artist":
            LF("ARTIST", UF), EF.add("ARTIST");
            break;
          case "album":
            LF("ALBUM", UF), EF.add("ALBUM");
            break;
          case "albumArtist":
            LF("ALBUM_ARTIST", UF), EF.add("ALBUM_ARTIST");
            break;
          case "genre":
            LF("GENRE", UF), EF.add("GENRE");
            break;
          case "beatsPerMinute":
            LF("BPM", UF.toString()), EF.add("BPM");
            break;
          case "comment":
            LF("COMMENT", UF), EF.add("COMMENT");
            break;
          case "lyrics":
            LF("LYRICS", UF), EF.add("LYRICS");
            break;
          case "date":
            LF("DATE", UF.toISOString().slice(0, 10)), EF.add("DATE");
            break;
          case "trackNumber":
            LF("PART_NUMBER", void 0 !== yF.tracksTotal ? `${UF}/${yF.tracksTotal}` : UF.toString()), EF.add("PART_NUMBER");
            break;
          case "discNumber":
            LF("DISC", void 0 !== yF.discsTotal ? `${UF}/${yF.discsTotal}` : UF.toString()), EF.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, pF.H)(VF)
        }
        if (yF.raw)
          for (const VF in yF.raw) {
            const FF = yF.raw[VF];
            null == FF || EF.has(VF) || ("string" === typeof FF || FF instanceof Uint8Array) && LF(VF, FF)
          }
        0 !== FF.length && (this.tagsElement = {
          id: Qy.Tags,
          data: [{
            id: Qy.Tag,
            data: [{
              id: Qy.Targets,
              data: [{
                id: Qy.TargetTypeValue,
                data: 50
              }, {
                id: Qy.TargetType,
                data: "MOVIE"
              }]
            }, ...FF]
          }]
        })
      }
      maybeCreateAttachments() {
        const FF = this.output._metadataTags,
          LF = [],
          yF = new Set,
          EF = FF.images ?? [];
        for (const VF of EF) {
          let FF, EF = VF.name;
          if (void 0 === EF) {
            EF = ("coverFront" === VF.kind ? "cover" : "coverBack" === VF.kind ? "back" : "image") + ((0, pF.Bb)(VF.mimeType) ?? "")
          }
          for (;;) {
            FF = 0n;
            for (let LF = 0; LF < 8; LF++) FF <<= 8n, FF |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== FF && !yF.has(FF)) break
          }
          yF.add(FF), LF.push({
            id: Qy.AttachedFile,
            data: [void 0 !== VF.description ? {
              id: Qy.FileDescription,
              data: new vy(VF.description)
            } : null, {
              id: Qy.FileName,
              data: new vy(EF)
            }, {
              id: Qy.FileMediaType,
              data: VF.mimeType
            }, {
              id: Qy.FileData,
              data: VF.data
            }, {
              id: Qy.FileUID,
              data: FF
            }]
          })
        }
        for (const [VF, UF] of Object.entries(FF.raw ?? {})) {
          if (!(UF instanceof CF.d)) continue;
          /^\d+$/.test(VF) && (EF.find((FF => FF.mimeType === UF.mimeType && (0, pF.Ad)(FF.data, UF.data))) || LF.push({
            id: Qy.AttachedFile,
            data: [void 0 !== UF.description ? {
              id: Qy.FileDescription,
              data: new vy(UF.description)
            } : null, {
              id: Qy.FileName,
              data: new vy(UF.name ?? "")
            }, {
              id: Qy.FileMediaType,
              data: UF.mimeType ?? ""
            }, {
              id: Qy.FileData,
              data: UF.data
            }, {
              id: Qy.FileUID,
              data: BigInt(VF)
            }]
          }))
        }
        0 !== LF.length && (this.attachmentsElement = {
          id: Qy.Attachments,
          data: LF
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const FF = {
          id: Qy.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = FF, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(FF), this.format._options.onSegmentHeader) {
          const {
            data: FF,
            start: LF
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(FF, LF)
        }
      }
      createCues() {
        this.cues = {
          id: Qy.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, pF.J)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const FF of this.output.tracks)
          if (!FF.source._closed && !this.trackDatas.some((LF => LF.track === FF))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const FF = this.trackDatas.map((FF => {
          if ("video" === FF.type) return FF.info.decoderConfig.codec;
          if ("audio" === FF.type) return FF.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [FF.track.source._codec]
        }));
        return (FF => {
          let LF = (FF.hasVideo ? "video/" : FF.hasAudio ? "audio/" : "application/") + (FF.isWebM ? "webm" : "x-matroska");
          FF.codecStrings.length > 0 && (LF += `; codecs="${[...new Set(FF.codecStrings.filter(Boolean))].join(", ")}"`);
          return LF
        })({
          isWebM: this.format instanceof hy,
          hasVideo: this.trackDatas.some((FF => "video" === FF.type)),
          hasAudio: this.trackDatas.some((FF => "audio" === FF.type)),
          codecStrings: FF
        })
      }
      getVideoTrackData(FF, LF, yF) {
        const EF = this.trackDatas.find((LF => LF.track === FF));
        if (EF) return EF;
        (0, VF.cb)(yF, FF.source._codec), (0, pF.J)(yF), (0, pF.J)(yF.decoderConfig), (0, pF.J)(void 0 !== yF.decoderConfig.codedWidth), (0, pF.J)(void 0 !== yF.decoderConfig.codedHeight);
        const UF = yF.decoderConfig.displayAspectWidth,
          ZF = yF.decoderConfig.displayAspectHeight,
          uF = void 0 === UF || void 0 === ZF ? null : (0, pF.ld)({
            num: UF,
            den: ZF
          }),
          HF = {
            track: FF,
            type: "video",
            info: {
              width: yF.decoderConfig.codedWidth,
              height: yF.decoderConfig.codedHeight,
              aspectRatio: uF,
              decoderConfig: yF.decoderConfig,
              alphaMode: FF.metadata.canBeTransparent || (LF ? !!LF.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: yF.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === FF.source._codec ? HF.codecPrivate = new Uint8Array((0, VF.K)(HF.info.decoderConfig.codec)) : "av1" === FF.source._codec ? HF.codecPrivate = new Uint8Array((0, VF.I)(HF.info.decoderConfig.codec)) : "prores" === FF.source._codec && (HF.codecPrivate = pF.qd.encode(yF.decoderConfig.codec)), this.trackDatas.push(HF), this.trackDatas.sort(((FF, LF) => FF.track.id - LF.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), HF
      }
      getAudioTrackData(FF, LF, yF) {
        const UF = this.trackDatas.find((LF => LF.track === FF));
        if (UF) return UF;
        (0, VF.X)(yF, FF.source._codec), (0, pF.J)(yF), (0, pF.J)(yF.decoderConfig);
        const ZF = {
          ...yF.decoderConfig
        };
        let HF = !1;
        if ("aac" === FF.source._codec && !ZF.description) {
          if (!LF) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const FF = Hy(uF.tempFromBytes(LF.data));
          if (!FF) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const yF = EF.e[FF.samplingFrequencyIndex],
            VF = EF.c[FF.channelConfiguration];
          if (void 0 === yF || void 0 === VF) throw new Error("Invalid ADTS frame header.");
          ZF.description = (0, EF.h)({
            objectType: FF.objectType,
            outputSampleRate: yF,
            outputNumberOfChannels: VF
          }), HF = !0
        }
        const NF = {
          track: FF,
          type: "audio",
          info: {
            numberOfChannels: yF.decoderConfig.numberOfChannels,
            sampleRate: yF.decoderConfig.sampleRate,
            decoderConfig: ZF,
            requiresAdtsStripping: HF
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: ZF.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(NF), this.trackDatas.sort(((FF, LF) => FF.track.id - LF.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), NF
      }
      getSubtitleTrackData(FF, LF) {
        const yF = this.trackDatas.find((LF => LF.track === FF));
        if (yF) return yF;
        (0, VF._)(LF), (0, pF.J)(LF), (0, pF.J)(LF.config);
        const EF = {
          track: FF,
          type: "subtitle",
          info: {
            config: LF.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: pF.qd.encode(LF.config.description),
          closed: !1
        };
        return this.trackDatas.push(EF), this.trackDatas.sort(((FF, LF) => FF.track.id - LF.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), EF
      }
      async addEncodedVideoPacket(FF, LF, yF) {
        const EF = await this.mutex.acquire();
        try {
          const EF = this.getVideoTrackData(FF, LF, yF);
          EF.info.alphaMode ??= !!LF.sideData.alpha;
          let VF = LF.data;
          if ("prores" === FF.source._codec) {
            if (VF.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            VF = VF.subarray(8)
          }
          const UF = "key" === LF.type;
          this.validateTimestamp(EF.track, LF.timestamp, UF);
          let ZF = LF.timestamp,
            uF = LF.duration;
          void 0 !== FF.metadata.frameRate && (ZF = (0, pF.$c)(ZF, FF.metadata.frameRate), uF = (0, pF.$c)(uF, FF.metadata.frameRate));
          const HF = EF.info.alphaMode ? LF.sideData.alpha ?? null : null,
            NF = this.createInternalChunk(VF, ZF, uF, LF.type, HF);
          "vp9" === FF.source._codec && this.fixVP9ColorSpace(EF, NF), EF.chunkQueue.push(NF), await this.interleaveChunks()
        } finally {
          EF()
        }
      }
      async addEncodedAudioPacket(FF, LF, yF) {
        const EF = await this.mutex.acquire();
        try {
          const EF = this.getAudioTrackData(FF, LF, yF);
          let VF = LF.data;
          if (EF.info.requiresAdtsStripping) {
            const FF = Hy(uF.tempFromBytes(VF));
            if (!FF) throw new Error("Expected ADTS frame, didn't get one.");
            const LF = null === FF.crcCheck ? 7 : 9;
            VF = VF.subarray(LF)
          }
          const UF = "key" === LF.type;
          this.validateTimestamp(EF.track, LF.timestamp, UF);
          const ZF = this.createInternalChunk(VF, LF.timestamp, LF.duration, LF.type);
          EF.chunkQueue.push(ZF), await this.interleaveChunks()
        } finally {
          EF()
        }
      }
      async addSubtitleCue(FF, LF, yF) {
        const EF = await this.mutex.acquire();
        try {
          const EF = this.getSubtitleTrackData(FF, yF);
          this.validateTimestamp(EF.track, LF.timestamp, !0);
          let VF = LF.text;
          const UF = Math.round(1e3 * LF.timestamp);
          bF.l.lastIndex = 0, VF = VF.replace(bF.l, (FF => {
            const LF = (0, bF.n)(FF.slice(1, -1)) - UF;
            return `<${(0,bF.h)(LF)}>`
          }));
          const ZF = pF.qd.encode(VF),
            uF = `${LF.settings??""}\n${LF.identifier??""}\n${LF.notes??""}`,
            HF = this.createInternalChunk(ZF, LF.timestamp, LF.duration, "key", uF.trim() ? pF.qd.encode(uF) : null);
          EF.chunkQueue.push(HF), await this.interleaveChunks()
        } finally {
          EF()
        }
      }
      async interleaveChunks() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (FF || this.allTracksAreKnown()) {
          FF: for (;;) {
            let LF = null,
              yF = 1 / 0;
            for (const VF of this.trackDatas) {
              if (!FF && 0 === VF.chunkQueue.length && !VF.closed) break FF;
              VF.chunkQueue.length > 0 && VF.chunkQueue[0].timestamp < yF && (LF = VF, yF = VF.chunkQueue[0].timestamp)
            }
            if (!LF) break;
            const EF = LF.chunkQueue.shift();
            this.writeBlock(LF, EF)
          }
          FF || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(FF, LF) {
        if ("key" !== LF.type) return;
        if (!FF.info.decoderConfig.colorSpace || !FF.info.decoderConfig.colorSpace.matrix) return;
        const yF = new eF.e(LF.data);
        yF.skipBits(2);
        const EF = yF.readBits(1),
          VF = (yF.readBits(1) << 1) + EF;
        3 === VF && yF.skipBits(1);
        if (yF.readBits(1)) return;
        if (0 !== yF.readBits(1)) return;
        yF.skipBits(2);
        if (4817730 !== yF.readBits(24)) return;
        VF >= 2 && yF.skipBits(1);
        const UF = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [FF.info.decoderConfig.colorSpace.matrix];
        (0, pF.Id)(LF.data, yF.pos, yF.pos + 3, UF)
      }
      createInternalChunk(FF, LF, yF, EF) {
        return {
          data: FF,
          type: EF,
          timestamp: LF,
          duration: yF,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(FF, LF) {
        this.segment || this.createSegment();
        const yF = Math.round(1e3 * LF.timestamp),
          EF = this.trackDatas.every((yF => {
            if (FF === yF) return "key" === LF.type;
            const EF = yF.chunkQueue[0];
            return EF ? "key" === EF.type : yF.closed
          }));
        let VF = !1;
        if (this.currentCluster) {
          (0, pF.J)(null !== this.currentClusterStartMsTimestamp), (0, pF.J)(null !== this.currentClusterMaxMsTimestamp);
          const FF = yF - this.currentClusterStartMsTimestamp;
          VF = EF && yF > this.currentClusterMaxMsTimestamp && FF >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || FF > 32767
        } else VF = !0;
        VF && this.createNewCluster(yF);
        const UF = yF - this.currentClusterStartMsTimestamp;
        if (UF < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const FF = this.format instanceof hy ? "WebM" : "Matroska";
            ZF.e._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${FF}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const uF = new Uint8Array(4),
          HF = new DataView(uF.buffer);
        HF.setUint8(0, 128 | FF.track.id), HF.setInt16(1, UF, !1);
        const NF = Math.round(1e3 * LF.duration);
        if (!!LF.additions || "subtitle" === FF.type) {
          const EF = {
            id: Qy.BlockGroup,
            data: [{
              id: Qy.Block,
              data: [uF, LF.data]
            }, "delta" === LF.type ? {
              id: Qy.ReferenceBlock,
              data: new by(FF.lastWrittenMsTimestamp - yF)
            } : null, LF.additions ? {
              id: Qy.BlockAdditions,
              data: [{
                id: Qy.BlockMore,
                data: [{
                  id: Qy.BlockAddID,
                  data: 1
                }, {
                  id: Qy.BlockAdditional,
                  data: LF.additions
                }]
              }]
            } : null, NF > 0 ? {
              id: Qy.BlockDuration,
              data: NF
            } : null]
          };
          this.ebmlWriter.writeEBML(EF)
        } else {
          HF.setUint8(3, Number("key" === LF.type) << 7);
          const FF = {
            id: Qy.SimpleBlock,
            data: [uF, LF.data]
          };
          this.ebmlWriter.writeEBML(FF)
        }
        this.startTimestamp = Math.min(this.startTimestamp, yF), this.endTimestamp = Math.max(this.endTimestamp, yF + NF), FF.lastWrittenMsTimestamp = yF, this.trackDatasInCurrentCluster.has(FF) || this.trackDatasInCurrentCluster.set(FF, {
          firstMsTimestamp: yF
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, yF)
      }
      createNewCluster(FF) {
        FF = Math.max(0, FF), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: Qy.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: Qy.Timestamp,
            data: FF
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = FF, this.currentClusterMaxMsTimestamp = FF, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, pF.J)(this.currentCluster), !this.format._options.appendOnly) {
          const FF = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            LF = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(FF, 5), this.writer.seek(LF)
        }
        if (this.format._options.onCluster) {
          (0, pF.J)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: FF,
            start: LF
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(FF, LF, this.currentClusterStartMsTimestamp / 1e3)
        }
        const FF = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          LF = new Map;
        for (const [EF, {
            firstMsTimestamp: VF
          }] of this.trackDatasInCurrentCluster) LF.has(VF) || LF.set(VF, []), LF.get(VF).push(EF);
        const yF = [...LF.entries()].sort(((FF, LF) => FF[0] - LF[0]));
        for (const [EF, VF] of yF)(0, pF.J)(this.cues), this.cues.data.push({
          id: Qy.CuePoint,
          data: [{
            id: Qy.CueTime,
            data: Math.max(0, EF)
          }, ...VF.map((LF => ({
            id: Qy.CueTrackPositions,
            data: [{
              id: Qy.CueTrack,
              data: LF.track.id
            }, {
              id: Qy.CueClusterPosition,
              data: FF
            }]
          })))]
        })
      }
      async onTrackClose(FF) {
        const LF = await this.mutex.acquire(),
          yF = this.trackDatas.find((LF => LF.track === FF));
        yF && (yF.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), LF()
      }
      async finalize() {
        const FF = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const LF of this.trackDatas) LF.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, pF.J)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const FF = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(FF, 6);
          const LF = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new ey(LF), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, pF.J)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        FF()
      }
    }
    const ty = new Uint32Array(256);
    for (let zy = 0; zy < 256; zy++) {
      let FF = zy << 24;
      for (let LF = 0; LF < 8; LF++) FF = 2147483648 & FF ? FF << 1 ^ 79764919 : FF << 1;
      ty[zy] = FF >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const Xy = new Uint32Array(256);
    for (let zy = 0; zy < 256; zy++) {
      let FF = zy << 24;
      for (let LF = 0; LF < 8; LF++) FF = 2147483648 & FF ? FF << 1 ^ 79764919 : FF << 1;
      Xy[zy] = FF >>> 0 & 4294967295
    }
    const ky = FF => {
        let LF = 4294967295;
        for (let yF = 0; yF < FF.length; yF++) {
          const EF = FF[yF];
          LF = (LF << 8 ^ Xy[LF >>> 24 ^ EF]) >>> 0
        }
        return LF
      },
      Py = new Uint8Array(16);
    {
      const FF = (0, pF.ud)(Py);
      Py[0] = 0, FF.setUint16(1, 45069, !1), FF.setUint16(3, 1, !1), Py[5] = 193, Py[6] = 0, Py[7] = 0, FF.setUint16(8, 1, !1), FF.setUint16(10, 61440, !1), FF.setUint32(12, ky(Py.subarray(0, 12)), !1)
    }
    var ny;
    yF(43087);
    ! function(FF) {
      FF[FF.PCM = 1] = "PCM", FF[FF.IEEE_FLOAT = 3] = "IEEE_FLOAT", FF[FF.ALAW = 6] = "ALAW", FF[FF.MULAW = 7] = "MULAW", FF[FF.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(ny || (ny = {}));
    yF(43090), yF(43106), yF(43010);
    class Iy {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((FF => VF.v.includes(FF)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((FF => VF.e.includes(FF)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((FF => VF.u.includes(FF)))
      }
      _codecUnsupportedHint(FF) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class Dy extends Iy {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!FF || "object" !== typeof FF) throw new TypeError("options must be an object.");
        if (void 0 !== FF.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(FF.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== FF.minimumFragmentDuration && (!(0, pF.Xb)(FF.minimumFragmentDuration) || FF.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== FF.onFtyp && "function" !== typeof FF.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== FF.onMoov && "function" !== typeof FF.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== FF.onMdat && "function" !== typeof FF.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== FF.onMoof && "function" !== typeof FF.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== FF.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(FF.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = FF
      }
      getSupportedTrackCounts() {
        const FF = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: FF
          },
          audio: {
            min: 0,
            max: FF
          },
          subtitle: {
            min: 0,
            max: FF
          },
          total: {
            min: 0,
            max: FF
          }
        }
      }
      get supportsVideoTransformationMetadata() {
        return !0
      }
      get supportsTimestampedMediaData() {
        return !0
      }
      get negativeTimestampSupport() {
        return "full"
      }
      _createMuxer(FF) {
        return new Jy(FF, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class Wy extends Dy {
      constructor(FF) {
        super(FF)
      }
      get _name() {
        return "MP4"
      }
      get fileExtension() {
        return ".mp4"
      }
      get mimeType() {
        return "video/mp4"
      }
      getSupportedCodecs() {
        return [...VF.v, ...VF.j, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...VF.u]
      }
      _codecUnsupportedHint(FF) {
        return (new cy).getSupportedCodecs().includes(FF) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class Ky extends Dy {
      constructor(FF) {
        super(FF)
      }
      get _name() {
        return "CMAF"
      }
      get fileExtension() {
        return ".m4s"
      }
      get mimeType() {
        return "video/mp4"
      }
      getSupportedCodecs() {
        return [...VF.v, ...VF.j, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...VF.u]
      }
    }
    class cy extends Dy {
      constructor(FF) {
        super(FF)
      }
      get _name() {
        return "MOV"
      }
      get fileExtension() {
        return ".mov"
      }
      get mimeType() {
        return "video/quicktime"
      }
      getSupportedCodecs() {
        return [...VF.v, ...VF.e]
      }
      _codecUnsupportedHint(FF) {
        return (new Wy).getSupportedCodecs().includes(FF) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class my extends Iy {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!FF || "object" !== typeof FF) throw new TypeError("options must be an object.");
        if (void 0 !== FF.appendOnly && "boolean" !== typeof FF.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== FF.minimumClusterDuration && (!(0, pF.Xb)(FF.minimumClusterDuration) || FF.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== FF.onEbmlHeader && "function" !== typeof FF.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== FF.onSegmentHeader && "function" !== typeof FF.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== FF.onCluster && "function" !== typeof FF.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = FF
      }
      _createMuxer(FF) {
        return new fy(FF, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const FF = 127;
        return {
          video: {
            min: 0,
            max: FF
          },
          audio: {
            min: 0,
            max: FF
          },
          subtitle: {
            min: 0,
            max: FF
          },
          total: {
            min: 0,
            max: FF
          }
        }
      }
      get fileExtension() {
        return ".mkv"
      }
      get mimeType() {
        return "video/x-matroska"
      }
      getSupportedCodecs() {
        return [...VF.v, ...VF.j, ...VF.r.filter((FF => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(FF))), ...VF.u]
      }
      get supportsVideoTransformationMetadata() {
        return !1
      }
      get supportsTimestampedMediaData() {
        return !0
      }
      get negativeTimestampSupport() {
        return "prefer-non-negative"
      }
    }
    class hy extends my {
      constructor(FF) {
        super(FF)
      }
      getSupportedCodecs() {
        return [...VF.v.filter((FF => ["vp8", "vp9", "av1"].includes(FF))), ...VF.e.filter((FF => ["opus", "vorbis"].includes(FF))), ...VF.u]
      }
      get _name() {
        return "WebM"
      }
      get fileExtension() {
        return ".webm"
      }
      get mimeType() {
        return "video/webm"
      }
      _codecUnsupportedHint(FF) {
        return (new my).getSupportedCodecs().includes(FF) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  43010: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => QF
    });
    var EF = yF(43012),
      VF = yF(43021),
      UF = yF(43026),
      ZF = yF(43106),
      pF = yF(43075),
      uF = yF(43066),
      HF = yF(43050),
      NF = yF(43087),
      rF = yF(43044);
    const AF = ["video", "audio", "subtitle"];
    class CF {
      constructor(FF, LF, yF, EF, VF) {
        this.id = FF, this.output = LF, this.type = yF, this.source = EF, this.metadata = VF
      }
      isVideoTrack() {
        return "video" === this.type
      }
      isAudioTrack() {
        return "audio" === this.type
      }
      isSubtitleTrack() {
        return "subtitle" === this.type
      }
      canBePairedWith(FF) {
        if (!(FF instanceof CF)) throw new TypeError("other must be an OutputTrack.");
        if (this === FF) return !1;
        const LF = (0, EF.sd)(this.metadata.group),
          yF = (0, EF.sd)(FF.metadata.group);
        for (const EF of LF) {
          if (this.type !== FF.type && yF.some((FF => EF === FF))) return !0;
          if (yF.some((FF => EF._pairedGroups.has(FF)))) return !0
        }
        return !1
      }
    }
    class JF extends CF {
      constructor(FF, LF, yF, EF) {
        super(FF, LF, "video", yF, EF)
      }
    }
    class GF extends CF {
      constructor(FF, LF, yF, EF) {
        super(FF, LF, "audio", yF, EF)
      }
    }
    class eF extends CF {
      constructor(FF, LF, yF, EF) {
        super(FF, LF, "subtitle", yF, EF)
      }
    }
    class bF {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(FF) {
        if (!(FF instanceof bF)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === FF) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(FF), FF._pairedGroups.add(this)
      }
    }
    const vF = FF => {
      if (!FF || "object" !== typeof FF) throw new TypeError("metadata must be an object.");
      if (void 0 !== FF.languageCode && !(0, EF.Pb)(FF.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== FF.name && "string" !== typeof FF.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== FF.disposition && (0, VF.v)(FF.disposition), void 0 !== FF.maximumPacketCount && (!Number.isInteger(FF.maximumPacketCount) || FF.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== FF.bitrate && (!Number.isFinite(FF.bitrate) || FF.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== FF.averageBitrate && (!Number.isFinite(FF.averageBitrate) || FF.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== FF.group && !(FF.group instanceof bF) && (!Array.isArray(FF.group) || FF.group.some((FF => !(FF instanceof bF))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class QF extends EF.g {
      get target() {
        const FF = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(FF);
        const LF = this._getRootTarget();
        if ((0, EF.ac)(LF)) throw new TypeError(FF);
        return LF
      }
      constructor(FF) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new bF, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new EF.b, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !FF || "object" !== typeof FF) throw new TypeError("options must be an object.");
        if (!(FF.format instanceof UF.l)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(FF.target instanceof pF.m || FF.target instanceof pF.k)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (FF.target instanceof pF.m && this._rememberTarget(FF.target), void 0 !== FF.initTarget && !(FF.initTarget instanceof pF.m) && "function" !== typeof FF.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== FF.onFinalize && "function" !== typeof FF.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = FF.format, this.cr = FF.target, this._onFinalize = FF.onFinalize ?? null, this._initTarget = FF.initTarget ?? null, this._initTarget instanceof pF.m && this._rememberTarget(this._initTarget), this._muxer = FF.format._createMuxer(this)
      }
      _getTargetValidated(FF) {
        (0, EF.J)(this.cr instanceof pF.k);
        const LF = this.cr.getTarget(FF),
          yF = FF => {
            if (!(FF instanceof pF.m)) throw new TypeError("getTarget must return a Target.");
            return FF
          };
        return (0, EF.ac)(LF) ? LF.then(yF) : yF(LF)
      }
      async _getTarget(FF) {
        (0, EF.J)(this.cr instanceof pF.k);
        const LF = await this._getTargetValidated(FF);
        return this._emit("target", {
          target: LF,
          request: FF,
          isRoot: FF.isRoot
        }), "canceled" === this.state ? await LF._close() : this._rememberTarget(LF), LF
      }
      _rememberTarget(FF) {
        this._unfinalizedTargets.add(FF), FF.on("finalized", (() => this._unfinalizedTargets.delete(FF)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, EF.J)(null !== this._initTarget), this._initTarget instanceof pF.m) return this._initTarget;
        const FF = await this._initTarget();
        return "canceled" === this.state ? await FF._close() : this._rememberTarget(FF), FF
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.cr instanceof pF.m) return this._emit("target", {
          target: this.cr,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.cr, this.cr;
        const FF = {
            path: this.cr.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          LF = this._getTargetValidated(FF),
          yF = LF => ("canceled" === this.state ? LF._close() : this._rememberTarget(LF), this._emit("target", {
            target: LF,
            request: FF,
            isRoot: !0
          }), this._rootTarget = LF, LF);
        return (0, EF.ac)(LF) ? this._rootTargetPromise = LF.then(yF) : yF(LF)
      }
      _getRootWriter(FF) {
        return this._rootWriterPromise ??= (async () => {
          const LF = await this._getRootTarget(),
            yF = new uF.d(LF, "boolean" === typeof FF ? FF : FF(LF));
          return yF.start(), yF
        })()
      }
      addVideoTrack(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(FF instanceof ZF.p)) throw new TypeError("source must be a VideoSource.");
        if (vF(LF), void 0 !== LF.rotation && ![0, 90, 180, 270].includes(LF.rotation)) throw new TypeError(`Invalid video rotation: ${LF.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== LF.flip && "boolean" !== typeof LF.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== LF.transformationMatrix && (!Array.isArray(LF.transformationMatrix) || 9 !== LF.transformationMatrix.length || !LF.transformationMatrix.every((FF => Number.isFinite(FF))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== LF.frameRate && (!Number.isFinite(LF.frameRate) || LF.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${LF.frameRate}. Must be a positive number.`);
        if (void 0 !== LF.hasOnlyKeyPackets && "boolean" !== typeof LF.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== LF.canBeTransparent && "boolean" !== typeof LF.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== LF.decoderConfig && (0, rF.cb)({
            decoderConfig: LF.decoderConfig
          }, FF._codec), void 0 !== LF.primingPacket) {
          if (!(LF.primingPacket instanceof NF.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === LF.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const yF = {
          ...LF
        };
        return yF.group ??= this.defaultTrackGroup, this._addTrack(new JF(this.tracks.length + 1, this, FF, yF))
      }
      addAudioTrack(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(FF instanceof ZF.b)) throw new TypeError("source must be an AudioSource.");
        if (vF(LF), void 0 !== LF.decoderConfig && (0, rF.X)({
            decoderConfig: LF.decoderConfig
          }, FF._codec), void 0 !== LF.primingPacket) {
          if (!(LF.primingPacket instanceof NF.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === LF.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const yF = {
          ...LF
        };
        return yF.group ??= this.defaultTrackGroup, this._addTrack(new GF(this.tracks.length + 1, this, FF, yF))
      }
      addSubtitleTrack(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(FF instanceof ZF.l)) throw new TypeError("source must be a SubtitleSource.");
        vF(LF);
        const yF = {
          ...LF
        };
        return yF.group ??= this.defaultTrackGroup, this._addTrack(new eF(this.tracks.length + 1, this, FF, yF))
      }
      setMetadataTags(FF) {
        if ((0, VF.r)(FF), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = FF
      }
      _addTrack(FF) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (FF.source._connectedTrack) throw new Error("Source is already used for a track.");
        const LF = this.format.getSupportedTrackCounts(),
          yF = this.tracks.reduce(((LF, yF) => LF + (yF.type === FF.type ? 1 : 0)), 0),
          EF = LF[FF.type].max;
        if (yF === EF) throw new Error(0 === EF ? `${this.format._name} does not support ${FF.type} tracks.` : `${this.format._name} does not support more than ${EF} ${FF.type} track` + (1 === EF ? "" : "s") + ".");
        const VF = LF.total.max;
        if (this.tracks.length === VF) throw new Error(`${this.format._name} does not support more than ${VF} tracks` + (1 === VF ? "" : "s") + " in total.");
        if (FF.isVideoTrack()) {
          const LF = this.format.getSupportedVideoCodecs();
          if (0 === LF.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(FF.source._codec));
          if (!LF.includes(FF.source._codec)) throw new Error(`Codec '${FF.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${LF.map((FF=>`'${FF}'`)).join(", ")}.` + this.format._codecUnsupportedHint(FF.source._codec))
        } else if (FF.isAudioTrack()) {
          const LF = this.format.getSupportedAudioCodecs();
          if (0 === LF.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(FF.source._codec));
          if (!LF.includes(FF.source._codec)) throw new Error(`Codec '${FF.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${LF.map((FF=>`'${FF}'`)).join(", ")}.` + this.format._codecUnsupportedHint(FF.source._codec))
        } else if (FF.isSubtitleTrack()) {
          const LF = this.format.getSupportedSubtitleCodecs();
          if (0 === LF.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(FF.source._codec));
          if (!LF.includes(FF.source._codec)) throw new Error(`Codec '${FF.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${LF.map((FF=>`'${FF}'`)).join(", ")}.` + this.format._codecUnsupportedHint(FF.source._codec))
        }
        return this.tracks.push(FF), FF.source._connectedTrack = FF, FF
      }
      hasEnoughTracks() {
        const FF = this.format.getSupportedTrackCounts();
        for (const yF of AF) {
          if (this.tracks.reduce(((FF, LF) => FF + (LF.type === yF ? 1 : 0)), 0) < FF[yF].min) return !1
        }
        const LF = FF.total.min;
        return !(this.tracks.length < LF)
      }
      async start() {
        const FF = this.format.getSupportedTrackCounts();
        for (const yF of AF) {
          const LF = this.tracks.reduce(((FF, LF) => FF + (LF.type === yF ? 1 : 0)), 0),
            EF = FF[yF].min;
          if (LF < EF) throw new Error(EF === FF[yF].max ? `${this.format._name} requires exactly ${EF} ${yF} track${1===EF?"":"s"}.` : `${this.format._name} requires at least ${EF} ${yF} track${1===EF?"":"s"}.`)
        }
        const LF = FF.total.min;
        if (this.tracks.length < LF) throw new Error(LF === FF.total.max ? `${this.format._name} requires exactly ${LF} track` + (1 === LF ? "" : "s") + "." : `${this.format._name} requires at least ${LF} track` + (1 === LF ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (HF.e._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const FF = this._mutex.acquire();
          try {
            await this._muxer.start();
            const FF = this.tracks.map((FF => FF.source._start()));
            await Promise.all(FF)
          } finally {
            (await FF)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const FF = await this._mutex.acquire();
          try {
            const FF = this.tracks.map((FF => FF.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(FF), await Promise.all([...this._unfinalizedTargets].map((FF => FF._close()))), this._unfinalizedTargets.clear()
          } finally {
            FF()
          }
        })() : void("finalized" === this.state && HF.e._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (HF.e._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const FF = await this._mutex.acquire();
          try {
            const FF = this.tracks.map((FF => FF.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(FF), await this._muxer.finalize(), this._rootWriterPromise) {
              const FF = await this._rootWriterPromise;
              FF.finalized || (await FF.flush(), await FF.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (LF) {
            throw this.state = "canceled", LF
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((FF => FF._close().catch((() => {}))))), this._unfinalizedTargets.clear(), FF()
          }
        })()
      }
    }
  },
  43087: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      f: () => VF
    });
    var EF = yF(43012);
    const VF = new Uint8Array(0);
    class UF {
      constructor(FF, LF, yF, EF) {
        let UF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          ZF = arguments.length > 5 ? arguments[5] : void 0,
          pF = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = FF, this.type = LF, this.timestamp = yF, this.duration = EF, this.sequenceNumber = UF, FF === VF && void 0 === ZF) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === ZF && (ZF = FF.byteLength), !(FF instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== LF && "delta" !== LF) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(yF)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(EF) || EF < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(UF)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(ZF) || ZF < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== pF && ("object" !== typeof pF || !pF)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== pF?.alpha && !(pF.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== pF?.alphaByteLength && (!Number.isInteger(pF.alphaByteLength) || pF.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = ZF, this.sideData = pF ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === VF
      }
      get microsecondTimestamp() {
        return Math.trunc(EF.p * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(EF.p * this.duration)
      }
      toEncodedVideoChunk() {
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.data,
          type: this.type,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration
        })
      }
      alphaToEncodedVideoChunk() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: FF,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration
        })
      }
      toEncodedAudioChunk() {
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");
        if ("undefined" === typeof EncodedAudioChunk) throw new Error("EncodedAudioChunk is not available in this environment.");
        return new EncodedAudioChunk({
          data: this.data,
          type: this.type,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration
        })
      }
      static fromEncodedChunk(FF, LF) {
        if (!(FF instanceof EncodedVideoChunk || FF instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const yF = new Uint8Array(FF.byteLength);
        return FF.copyTo(yF), new UF(yF, FF.type, FF.timestamp / 1e6, (FF.duration ?? 0) / 1e6, void 0, void 0, LF)
      }
      clone(FF) {
        if (void 0 !== FF && ("object" !== typeof FF || null === FF)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== FF?.data && !(FF.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== FF?.type && "key" !== FF.type && "delta" !== FF.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== FF?.timestamp && !Number.isFinite(FF.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== FF?.duration && !Number.isFinite(FF.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== FF?.sequenceNumber && !Number.isFinite(FF.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== FF?.sideData && ("object" !== typeof FF.sideData || null === FF.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new UF(FF?.data ?? this.data, FF?.type ?? this.type, FF?.timestamp ?? this.timestamp, FF?.duration ?? this.duration, FF?.sequenceNumber ?? this.sequenceNumber, this.byteLength, FF?.sideData ?? this.sideData)
      }
    }
  },
  43097: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => nF,
      h: () => CF,
      i: () => zF,
      j: () => mF,
      l: () => wF
    });
    var EF = yF(43012),
      VF = yF(43050),
      UF = function(FF, LF, yF) {
        if (null !== LF && void 0 !== LF) {
          if ("object" !== typeof LF && "function" !== typeof LF) throw new TypeError("Object expected.");
          var EF, VF;
          if (yF) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            EF = LF[Symbol.asyncDispose]
          }
          if (void 0 === EF) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            EF = LF[Symbol.dispose], yF && (VF = EF)
          }
          if ("function" !== typeof EF) throw new TypeError("Object not disposable.");
          VF && (EF = function() {
            try {
              VF.call(this)
            } catch (FF) {
              return Promise.reject(FF)
            }
          }), FF.stack.push({
            value: LF,
            dispose: EF,
            async: yF
          })
        } else yF && FF.stack.push({
          async: !0
        });
        return LF
      },
      ZF = function(FF) {
        return function(LF) {
          function yF(yF) {
            LF.error = LF.hasError ? new FF(yF, LF.error, "An error was suppressed during disposal.") : yF, LF.hasError = !0
          }
          var EF, VF = 0;
          return function FF() {
            for (; EF = LF.stack.pop();) try {
              if (!EF.async && 1 === VF) return VF = 0, LF.stack.push(EF), Promise.resolve().then(FF);
              if (EF.dispose) {
                var UF = EF.dispose.call(EF.value);
                if (EF.async) return VF |= 2, Promise.resolve(UF).then(FF, (function(LF) {
                  return yF(LF), FF()
                }))
              } else VF |= 1
            } catch (ZF) {
              yF(ZF)
            }
            if (1 === VF) return LF.hasError ? Promise.reject(LF.error) : Promise.resolve();
            if (LF.hasError) throw LF.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(FF, LF, yF) {
        var EF = new Error(yF);
        return EF.name = "SuppressedError", EF.error = FF, EF.suppressed = LF, EF
      });
    (0, EF.Jc)();
    let pF = -1 / 0,
      uF = -1 / 0,
      HF = null;
    "undefined" !== typeof FinalizationRegistry && (HF = new FinalizationRegistry((FF => {
      const LF = performance.now();
      "video" === FF.type ? (LF - pF >= 1e3 && (VF.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), pF = LF), "undefined" !== typeof VideoFrame && FF.data instanceof VideoFrame && FF.data.close()) : (LF - uF >= 1e3 && (VF.e._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), uF = LF), "undefined" !== typeof AudioData && FF.data instanceof AudioData && FF.data.close())
    })));
    class NF {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const rF = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      AF = new Set(rF);
    class CF {
      get codedWidth() {
        return this.visibleRect.width
      }
      get codedHeight() {
        return this.visibleRect.height
      }
      get displayWidth() {
        return this.rotation % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight
      }
      get displayHeight() {
        return this.rotation % 180 === 0 ? this.squarePixelHeight : this.squarePixelWidth
      }
      get microsecondTimestamp() {
        return Math.trunc(EF.p * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(EF.p * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(FF, LF) {
        if (this._closed = !1, FF instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && FF instanceof SharedArrayBuffer || ArrayBuffer.isView(FF)) {
          if (!LF || "object" !== typeof LF) throw new TypeError("init must be an object.");
          if (void 0 === LF.format || !AF.has(LF.format)) throw new TypeError("init.format must be one of: " + rF.join(", "));
          if (!Number.isInteger(LF.codedWidth) || LF.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(LF.codedHeight) || LF.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== LF.rotation && ![0, 90, 180, 270].includes(LF.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== LF.flip && "boolean" !== typeof LF.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(LF.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== LF.duration && (!Number.isFinite(LF.duration) || LF.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== LF.layout) {
            if (!Array.isArray(LF.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const FF of LF.layout) {
              if (!FF || "object" !== typeof FF || Array.isArray(FF)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(FF.offset) || FF.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(FF.stride) || FF.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== LF.visibleRect && (0, EF.Dd)(LF.visibleRect, "init.visibleRect"), void 0 !== LF.displayWidth && (!Number.isInteger(LF.displayWidth) || LF.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== LF.displayHeight && (!Number.isInteger(LF.displayHeight) || LF.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== LF.displayWidth !== (void 0 !== LF.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = LF.format, this.rotation = LF.rotation ?? 0, this.flip = LF.flip ?? !1, this.timestamp = LF.timestamp, this.duration = LF.duration ?? 0;
          const yF = LF.layout ?? RF(LF.format, LF.codedWidth, LF.codedHeight);
          let VF = LF.colorSpace ?? null;
          null === VF && (VF = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
            primaries: "bt709",
            transfer: "iec61966-2-1",
            matrix: "rgb",
            fullRange: !0
          } : {
            primaries: "bt709",
            transfer: "bt709",
            matrix: "bt709",
            fullRange: !1
          }), this.visibleRect = {
            left: LF.visibleRect?.left ?? 0,
            top: LF.visibleRect?.top ?? 0,
            width: LF.visibleRect?.width ?? LF.codedWidth,
            height: LF.visibleRect?.height ?? LF.codedHeight
          }, void 0 !== LF.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? LF.displayWidth : LF.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? LF.displayHeight : LF.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = LF._doNotCopy ? (0, EF.wd)(FF) : (0, EF.wd)(FF).slice(), this._layout = yF, this.colorSpace = new vF(VF)
        } else if ("undefined" !== typeof VideoFrame && FF instanceof VideoFrame) {
          if (void 0 !== LF?.rotation && ![0, 90, 180, 270].includes(LF.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== LF?.flip && "boolean" !== typeof LF.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== LF?.timestamp && !Number.isFinite(LF?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== LF?.duration && (!Number.isFinite(LF.duration) || LF.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== LF?.visibleRect && (0, EF.Dd)(LF.visibleRect, "init.visibleRect"), this._data = FF, this._layout = null, this.format = FF.format, this.visibleRect = {
            left: FF.visibleRect?.x ?? 0,
            top: FF.visibleRect?.y ?? 0,
            width: FF.visibleRect?.width ?? FF.codedWidth,
            height: FF.visibleRect?.height ?? FF.codedHeight
          }, this.rotation = LF?.rotation ?? 0, this.flip = LF?.flip ?? !1, this.squarePixelWidth = FF.displayWidth, this.squarePixelHeight = FF.displayHeight, this.timestamp = LF?.timestamp ?? FF.timestamp / 1e6, this.duration = LF?.duration ?? (FF.duration ?? 0) / 1e6, this.colorSpace = new vF(FF.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && FF instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && FF instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && FF instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && FF instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && FF instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && FF instanceof OffscreenCanvas) {
          if (!LF || "object" !== typeof LF) throw new TypeError("init must be an object.");
          if (void 0 !== LF.rotation && ![0, 90, 180, 270].includes(LF.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== LF.flip && "boolean" !== typeof LF.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(LF.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== LF.duration && (!Number.isFinite(LF.duration) || LF.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== LF.visibleRect && (0, EF.Dd)(LF.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new CF(new VideoFrame(FF, {
            timestamp: Math.trunc(LF.timestamp * EF.p),
            duration: Math.trunc((LF.duration ?? 0) * EF.p) || void 0,
            visibleRect: LF.visibleRect && {
              x: LF.visibleRect.left,
              y: LF.visibleRect.top,
              width: LF.visibleRect.width,
              height: LF.visibleRect.height
            }
          }), LF);
          let yF = 0,
            VF = 0;
          if ("naturalWidth" in FF ? (yF = FF.naturalWidth, VF = FF.naturalHeight) : "videoWidth" in FF ? (yF = FF.videoWidth, VF = FF.videoHeight) : "width" in FF && (yF = Number(FF.width), VF = Number(FF.height)), !yF || !VF) throw new TypeError("Could not determine dimensions.");
          const UF = LF.visibleRect ?? {
              left: 0,
              top: 0,
              width: yF,
              height: VF
            },
            ZF = new OffscreenCanvas(UF.width, UF.height),
            pF = ZF.getContext("2d", {
              alpha: (0, EF.Nb)(),
              willReadFrequently: !0
            });
          if (!pF) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          pF.drawImage(FF, -UF.left, -UF.top), this._data = ZF, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: UF.width,
            height: UF.height
          }, this.squarePixelWidth = UF.width, this.squarePixelHeight = UF.height, this.rotation = LF.rotation ?? 0, this.flip = LF.flip ?? !1, this.timestamp = LF.timestamp, this.duration = LF.duration ?? 0, this.colorSpace = new vF({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(FF instanceof NF)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!LF || "object" !== typeof LF) throw new TypeError("init must be an object.");
          if (void 0 !== LF.rotation && ![0, 90, 180, 270].includes(LF.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== LF.flip && "boolean" !== typeof LF.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(LF.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== LF.duration && (!Number.isFinite(LF.duration) || LF.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = FF, FF._referenceCount++, this.format = FF.getFormat(), null !== this.format && !rF.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: FF.getCodedWidth(),
              height: FF.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = FF.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = FF.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = LF.rotation ?? 0, this.flip = LF.flip ?? !1, this.timestamp = LF.timestamp, this.duration = LF.duration ?? 0, this.colorSpace = FF.getColorSpace()
        }
        this.encodeOptions = LF?.encodeOptions ?? {}, this.pixelAspectRatio = (0, EF.ld)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), HF?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, EF.J)(null !== this._data), this._data instanceof NF ? new CF(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : QF(this._data) ? new CF(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, EF.J)(this._layout), new CF(this._data, {
          format: this.format,
          layout: this._layout,
          codedWidth: this.codedWidth,
          codedHeight: this.codedHeight,
          timestamp: this.timestamp,
          duration: this.duration,
          colorSpace: this.colorSpace,
          rotation: this.rotation,
          flip: this.flip,
          visibleRect: this.visibleRect,
          displayWidth: this.displayWidth,
          displayHeight: this.displayHeight,
          encodeOptions: this.encodeOptions,
          _doNotCopy: !0
        })) : new CF(this._data, {
          format: this.format,
          codedWidth: this.codedWidth,
          codedHeight: this.codedHeight,
          timestamp: this.timestamp,
          duration: this.duration,
          colorSpace: this.colorSpace,
          rotation: this.rotation,
          flip: this.flip,
          visibleRect: this.visibleRect,
          displayWidth: this.displayWidth,
          displayHeight: this.displayHeight,
          encodeOptions: this.encodeOptions
        })
      }
      close() {
        this._closed || (HF?.unregister(this), this._data instanceof NF ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : QF(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (aF(FF), this._closed) throw new Error("VideoSample is closed.");
        if (null == (FF.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (QF(this._data)) return this._data.allocationSize(FF);
        return gF(this, FF).allocationSize
      }
      async copyTo(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, EF.Db)(FF)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (aF(LF), this._closed) throw new Error("VideoSample is closed.");
        if (null == (LF.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, EF.J)(null !== this._data), QF(this._data)) return this._data.copyTo(FF, LF);
        if (LF.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(LF.format)) {
          if (!(this._data instanceof NF)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const yF = this.toVideoFrame(),
              EF = await yF.copyTo(FF, LF);
            return yF.close(), EF
          } {
            const yF = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const EF = UF(yF, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, LF.colorSpace ?? "srgb"), !1);
              if (!(EF instanceof CF)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(EF.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${EF.format}' instead.`);
              return await EF.copyTo(FF, LF)
            } catch (AF) {
              yF.error = AF, yF.hasError = !0
            } finally {
              ZF(yF)
            }
          }
        }
        const yF = gF(this, LF);
        (0, EF.J)(this.format);
        const VF = (0, EF.wd)(FF);
        if (VF.byteLength < yF.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${yF.allocationSize}, Available: ${VF.byteLength}`);
        const pF = qF(this.format);
        let uF;
        if (this._data instanceof NF) {
          let FF = this._data.getDataPlanes();
          if ((0, EF.ac)(FF) && (FF = await FF), !Array.isArray(FF) || FF.some((FF => !(FF.data instanceof Uint8Array) || !Number.isInteger(FF.stride) || FF.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          uF = FF
        } else if (this._data instanceof Uint8Array)(0, EF.J)(this._layout), (0, EF.J)(this._layout.length === pF.length), uF = this._layout.map(((FF, LF) => {
          const yF = Math.ceil(this.codedHeight / pF[LF].heightDivisor);
          return {
            data: this._data.subarray(FF.offset, FF.offset + FF.stride * yF),
            stride: FF.stride
          }
        }));
        else {
          const FF = this._data.getContext("2d");
          (0, EF.J)(FF);
          const LF = FF.getImageData(0, 0, this.codedWidth, this.codedHeight);
          uF = [{
            data: (0, EF.wd)(LF.data),
            stride: 4 * this.codedWidth
          }]
        }
        const HF = [],
          rF = pF.length;
        for (let EF = 0; EF < rF; EF++) {
          const FF = yF.computedLayouts[EF],
            LF = uF[EF].stride,
            UF = uF[EF].data;
          let ZF = FF.sourceTop * LF;
          ZF += FF.sourceLeftBytes;
          let pF = FF.destinationOffset;
          const NF = FF.sourceWidthBytes,
            rF = {
              offset: pF,
              stride: FF.destinationStride
            };
          for (let yF = 0; yF < FF.sourceHeight; yF++) {
            if (ZF + NF > UF.byteLength) throw new Error("Source buffer OOB read.");
            if (pF + NF > VF.byteLength) throw new Error("Destination buffer OOB write.");
            const yF = UF.subarray(ZF, ZF + NF);
            VF.set(yF, pF), ZF += LF, pF += FF.destinationStride
          }
          HF.push(rF)
        }
        if (void 0 !== LF.format) {
          const FF = this.format.startsWith("RGB") !== LF.format.startsWith("RGB"),
            EF = this.format.includes("X") && LF.format.includes("A");
          if (FF || EF)
            for (let LF = 0; LF < yF.allocationSize; LF += 4) {
              if (FF) {
                const FF = VF[LF],
                  yF = VF[LF + 2];
                VF[LF] = yF, VF[LF + 2] = FF
              }
              EF && (VF[LF + 3] = 255)
            }
        }
        return HF
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, EF.J)(null !== this._data), this._data instanceof NF) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const FF = this._data.getDataPlanes();
          if ((0, EF.ac)(FF)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const LF = FF.reduce(((FF, LF) => FF + LF.data.byteLength), 0),
            yF = new Uint8Array(LF);
          let VF = 0;
          const UF = [];
          for (const EF of FF) yF.set(EF.data, VF), UF.push(VF), VF += EF.data.byteLength;
          return new VideoFrame(yF, {
            format: this.format,
            layout: FF.map(((FF, LF) => ({
              offset: UF[LF],
              stride: FF.stride
            }))),
            codedWidth: this.codedWidth,
            codedHeight: this.codedHeight,
            timestamp: this.microsecondTimestamp,
            duration: this.microsecondDuration,
            colorSpace: this.colorSpace,
            visibleRect: this.visibleRect,
            displayWidth: this.squarePixelWidth,
            displayHeight: this.squarePixelHeight
          })
        }
        return QF(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, EF.J)(this._layout), new VideoFrame(this._data, {
          format: this.format,
          codedWidth: this.codedWidth,
          codedHeight: this.codedHeight,
          layout: this._layout,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0,
          colorSpace: this.colorSpace,
          visibleRect: this.visibleRect,
          displayWidth: this.squarePixelWidth,
          displayHeight: this.squarePixelHeight
        })) : new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        })
      }
      draw(FF, LF, yF, EF, VF, UF, ZF, pF, uF) {
        let HF = 0,
          NF = 0,
          rF = this.displayWidth,
          AF = this.displayHeight,
          CF = 0,
          JF = 0,
          GF = this.displayWidth,
          eF = this.displayHeight;
        if (void 0 !== UF ? (HF = LF, NF = yF, rF = EF, AF = VF, CF = UF, JF = ZF, void 0 !== pF ? (GF = pF, eF = uF) : (GF = rF, eF = AF)) : (CF = LF, JF = yF, void 0 !== EF && (GF = EF, eF = VF)), !("undefined" !== typeof CanvasRenderingContext2D && FF instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && FF instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(HF)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(NF)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(rF) || rF < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(AF) || AF < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(CF)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(JF)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(GF) || GF < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(eF) || eF < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: HF,
          sy: NF,
          sWidth: rF,
          sHeight: AF
        } = this._unmapSourceRegion(HF, NF, rF, AF, this.rotation, this.flip));
        const bF = this.toCanvasImageSource();
        FF.save();
        const vF = CF + GF / 2,
          QF = JF + eF / 2;
        FF.translate(vF, QF), this.flip && FF.scale(-1, 1), FF.rotate(this.rotation * Math.PI / 180);
        const MF = this.rotation % 180 === 0 ? 1 : GF / eF;
        FF.scale(1 / MF, MF), FF.drawImage(bF, HF, NF, rF, AF, -GF / 2, -eF / 2, GF, eF), FF.restore()
      }
      drawWithFit(FF, LF) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && FF instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && FF instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!LF || "object" !== typeof LF) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(LF.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== LF.rotation && ![0, 90, 180, 270].includes(LF.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== LF.flip && "boolean" !== typeof LF.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== LF.crop && wF(LF.crop, "options.");
        const yF = FF.canvas.width,
          EF = FF.canvas.height,
          VF = LF.rotation ?? this.rotation,
          UF = LF.flip ?? this.flip,
          [ZF, pF] = VF % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let uF, HF, NF, rF, AF = LF.crop;
        AF && (AF = MF(AF, ZF, pF));
        const {
          sx: CF,
          sy: JF,
          sWidth: GF,
          sHeight: eF
        } = this._unmapSourceRegion(LF.crop?.left ?? 0, LF.crop?.top ?? 0, LF.crop?.width ?? ZF, LF.crop?.height ?? pF, VF, UF);
        if ("fill" === LF.fit) uF = 0, HF = 0, NF = yF, rF = EF;
        else {
          const [FF, VF] = LF.crop ? [LF.crop.width, LF.crop.height] : [ZF, pF], UF = "contain" === LF.fit ? Math.min(yF / FF, EF / VF) : Math.max(yF / FF, EF / VF);
          NF = FF * UF, rF = VF * UF, uF = (yF - NF) / 2, HF = (EF - rF) / 2
        }
        FF.save();
        const bF = VF % 180 === 0 ? 1 : NF / rF;
        FF.translate(yF / 2, EF / 2), UF && FF.scale(-1, 1), FF.rotate(VF * Math.PI / 180), FF.scale(1 / bF, bF), FF.translate(-yF / 2, -EF / 2), FF.drawImage(this.toCanvasImageSource(), CF, JF, GF, eF, uF, HF, NF, rF), FF.restore()
      }
      _unmapSourceRegion(FF, LF, yF, EF, VF, UF) {
        if (UF) {
          FF = (VF % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - FF - yF
        }
        return 90 === VF ? [FF, LF, yF, EF] = [LF, this.squarePixelHeight - FF - yF, EF, yF] : 180 === VF ? [FF, LF] = [this.squarePixelWidth - FF - yF, this.squarePixelHeight - LF - EF] : 270 === VF && ([FF, LF, yF, EF] = [this.squarePixelWidth - LF - EF, FF, EF, yF]), {
          sx: FF,
          sy: LF,
          sWidth: yF,
          sHeight: EF
        }
      }
      _drawWithFitAndMipmapping(FF, LF, yF) {
        const EF = FF.width,
          VF = FF.height,
          [UF, ZF] = yF.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          pF = yF.crop ? yF.crop.width : UF,
          uF = yF.crop ? yF.crop.height : ZF;
        let HF = 0;
        2 * EF < pF && 2 * VF < uF && (HF = Math.floor(Math.log2(Math.min(pF / EF, uF / VF))));
        const NF = EF * 2 ** HF,
          rF = VF * 2 ** HF,
          {
            canvas: AF,
            context: CF,
            isNew: JF
          } = HF > 0 ? bF(NF, rF) : {
            canvas: FF,
            context: LF,
            isNew: yF.targetIsFresh
          };
        CF.imageSmoothingQuality = "high", yF.fillBlack ? (CF.fillStyle = "black", CF.fillRect(0, 0, NF, rF)) : JF || CF.clearRect(0, 0, NF, rF), this.drawWithFit(CF, {
          fit: yF.fit,
          rotation: yF.rotation,
          flip: yF.flip,
          crop: yF.crop
        }), CF.globalCompositeOperation = "copy";
        for (let GF = HF; GF > 1; GF--) {
          const FF = EF * 2 ** GF,
            LF = VF * 2 ** GF;
          CF.drawImage(AF, 0, 0, FF, LF, 0, 0, FF / 2, LF / 2)
        }
        CF.globalCompositeOperation = "source-over", HF > 0 && (LF.imageSmoothingQuality = "high", LF.globalCompositeOperation = "copy", LF.drawImage(AF, 0, 0, 2 * EF, 2 * VF, 0, 0, EF, VF), LF.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, EF.J)(null !== this._data), this._data instanceof NF || this._data instanceof Uint8Array) {
          const FF = this.toVideoFrame();
          return queueMicrotask((() => FF.close())), FF
        }
        return this._data
      }
      async transform(FF) {
        if (!FF || "object" !== typeof FF) throw new TypeError("options must be an object.");
        if (void 0 !== FF.width && (!Number.isInteger(FF.width) || FF.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== FF.height && (!Number.isInteger(FF.height) || FF.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== FF.roundDimensionsTo && (!Number.isInteger(FF.roundDimensionsTo) || FF.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== FF.fit && !["fill", "contain", "cover"].includes(FF.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== FF.width && void 0 !== FF.height && void 0 === FF.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== FF.rotate && ![0, 90, 180, 270].includes(FF.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== FF.flip && "boolean" !== typeof FF.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== FF.crop && wF(FF.crop, "options."), void 0 !== FF.alpha && !["keep", "discard"].includes(FF.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: LF,
          flip: yF
        } = (0, EF.ib)(this.rotation, this.flip, FF.rotate ?? 0, FF.flip ?? !1), [VF, UF] = LF % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let ZF = FF.crop;
        ZF && (ZF = MF(ZF, VF, UF));
        const pF = ZF ? ZF.width : VF,
          uF = ZF ? ZF.height : UF,
          HF = pF / uF;
        let NF, rF;
        void 0 !== FF.width && void 0 === FF.height ? (NF = FF.width, rF = NF / HF) : void 0 === FF.width && void 0 !== FF.height ? (rF = FF.height, NF = rF * HF) : void 0 !== FF.width && void 0 !== FF.height ? (NF = FF.width, rF = FF.height) : (NF = pF, rF = uF), NF = (0, EF.ad)(NF, FF.roundDimensionsTo ?? 1), rF = (0, EF.ad)(rF, FF.roundDimensionsTo ?? 1);
        const AF = {
          width: NF,
          height: rF,
          fit: FF.fit ?? "fill",
          rotation: LF,
          flip: yF,
          crop: ZF ?? {
            left: 0,
            top: 0,
            width: VF,
            height: UF
          },
          alpha: FF.alpha ?? "keep"
        };
        for (const CF of JF) {
          let FF = CF(this, AF);
          if ((0, EF.ac)(FF) && (FF = await FF), null !== FF) return FF
        }
        const {
          canvas: GF,
          context: eF,
          isNew: vF
        } = bF(AF.width, AF.height);
        return this._drawWithFitAndMipmapping(GF, eF, {
          fit: AF.fit,
          rotation: AF.rotation,
          flip: AF.flip,
          crop: AF.crop,
          targetIsFresh: vF,
          fillBlack: "discard" === AF.alpha
        }), new CF(GF, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(FF) {
        if (![0, 90, 180, 270].includes(FF)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = FF
      }
      setFlip(FF) {
        if ("boolean" !== typeof FF) throw new TypeError("newFlip must be a boolean.");
        this.flip = FF
      }
      setTimestamp(FF) {
        if (!Number.isFinite(FF)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = FF
      }
      setDuration(FF) {
        if (!Number.isFinite(FF) || FF < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = FF
      }
      setEncodeOptions(FF) {
        if (!FF || "object" !== typeof FF) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = FF
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const JF = [],
      GF = [];
    let eF = 0;
    const bF = (FF, LF) => {
      for (const EF of GF)
        if (EF.canvas.width === FF && EF.canvas.height === LF) return EF.age = eF++, {
          canvas: EF.canvas,
          context: EF.context,
          isNew: !1
        };
      let yF;
      if ("undefined" !== typeof OffscreenCanvas) yF = new OffscreenCanvas(FF, LF);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        yF = document.createElement("canvas"), yF.width = FF, yF.height = LF
      }
      const VF = yF.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!VF) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return GF.length >= 3 && GF.splice((0, EF.F)(GF, (FF => FF.age)), 1), GF.push({
        canvas: yF,
        context: VF,
        age: eF++
      }), {
        canvas: yF,
        context: VF,
        isNew: !0
      }
    };
    class vF {
      constructor(FF) {
        if (void 0 !== FF) {
          if (!FF || "object" !== typeof FF) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const LF = Object.keys(EF.c);
          if (null != FF.primaries && !LF.includes(FF.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${LF.join(", ")}.`);
          const yF = Object.keys(EF.s);
          if (null != FF.transfer && !yF.includes(FF.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${yF.join(", ")}.`);
          const VF = Object.keys(EF.l);
          if (null != FF.matrix && !VF.includes(FF.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${VF.join(", ")}.`);
          if (null != FF.fullRange && "boolean" !== typeof FF.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = FF?.primaries ?? null, this.transfer = FF?.transfer ?? null, this.matrix = FF?.matrix ?? null, this.fullRange = FF?.fullRange ?? null
      }
      toJSON() {
        return {
          primaries: this.primaries,
          transfer: this.transfer,
          matrix: this.matrix,
          fullRange: this.fullRange
        }
      }
    }
    const QF = FF => "undefined" !== typeof VideoFrame && FF instanceof VideoFrame,
      MF = (FF, LF, yF) => {
        const VF = Math.min(FF.left, LF),
          UF = Math.min(FF.top, yF),
          ZF = Math.min(FF.width, LF - VF),
          pF = Math.min(FF.height, yF - UF);
        return (0, EF.J)(ZF >= 0), (0, EF.J)(pF >= 0), {
          left: VF,
          top: UF,
          width: ZF,
          height: pF
        }
      },
      wF = (FF, LF) => {
        if (!FF || "object" !== typeof FF) throw new TypeError(LF + "crop, when provided, must be an object.");
        if (!Number.isInteger(FF.left) || FF.left < 0) throw new TypeError(LF + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(FF.top) || FF.top < 0) throw new TypeError(LF + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(FF.width) || FF.width < 0) throw new TypeError(LF + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(FF.height) || FF.height < 0) throw new TypeError(LF + "crop.height must be a non-negative integer.")
      },
      aF = FF => {
        if (!FF || "object" !== typeof FF) throw new TypeError("options must be an object.");
        if (void 0 !== FF.colorSpace && !["display-p3", "srgb"].includes(FF.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== FF.format && "string" !== typeof FF.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== FF.layout) {
          if (!Array.isArray(FF.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const LF of FF.layout) {
            if (!LF || "object" !== typeof LF) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(LF.offset) || LF.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(LF.stride) || LF.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== FF.rect) {
          if (!FF.rect || "object" !== typeof FF.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== FF.rect.x && (!Number.isInteger(FF.rect.x) || FF.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== FF.rect.y && (!Number.isInteger(FF.rect.y) || FF.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== FF.rect.width && (!Number.isInteger(FF.rect.width) || FF.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== FF.rect.height && (!Number.isInteger(FF.rect.height) || FF.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      RF = (FF, LF, yF) => {
        const EF = qF(FF),
          VF = [];
        let UF = 0;
        for (const ZF of EF) {
          const FF = Math.ceil(LF / ZF.widthDivisor),
            EF = Math.ceil(yF / ZF.heightDivisor),
            pF = FF * ZF.sampleBytes,
            uF = pF * EF;
          VF.push({
            offset: UF,
            stride: pF
          }), UF += uF
        }
        return VF
      },
      qF = FF => {
        const LF = (FF, LF, yF, EF, VF) => {
          const UF = [{
            sampleBytes: FF,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: LF,
            widthDivisor: yF,
            heightDivisor: EF
          }, {
            sampleBytes: LF,
            widthDivisor: yF,
            heightDivisor: EF
          }];
          return VF && UF.push({
            sampleBytes: FF,
            widthDivisor: 1,
            heightDivisor: 1
          }), UF
        };
        switch (FF) {
          case "I420":
            return LF(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return LF(2, 2, 2, 2, !1);
          case "I420A":
            return LF(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return LF(2, 2, 2, 2, !0);
          case "I422":
            return LF(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return LF(2, 2, 2, 1, !1);
          case "I422A":
            return LF(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return LF(2, 2, 2, 1, !0);
          case "I444":
            return LF(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return LF(2, 2, 1, 1, !1);
          case "I444A":
            return LF(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return LF(2, 2, 1, 1, !0);
          case "NV12":
            return [{
              sampleBytes: 1,
              widthDivisor: 1,
              heightDivisor: 1
            }, {
              sampleBytes: 2,
              widthDivisor: 2,
              heightDivisor: 2
            }];
          case "RGBA":
          case "RGBX":
          case "BGRA":
          case "BGRX":
            return [{
              sampleBytes: 4,
              widthDivisor: 1,
              heightDivisor: 1
            }];
          default:
            (0, EF.H)(FF), (0, EF.J)(!1)
        }
      },
      gF = (FF, LF) => {
        const yF = {
            left: 0,
            top: 0,
            width: FF.codedWidth,
            height: FF.codedHeight
          },
          EF = LF.rect,
          VF = fF(yF, EF, FF.codedWidth, FF.codedHeight, FF.format),
          UF = LF.layout;
        let ZF;
        if (LF.format && LF.format !== FF.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(LF.format)) throw new Error("NotSupportedError: Invalid destination format.");
          ZF = LF.format
        } else ZF = FF.format;
        return XF(VF, ZF, UF)
      },
      fF = (FF, LF, yF, EF, VF) => {
        const UF = {
          ...FF
        };
        if (void 0 !== LF) {
          if (0 === LF.width || 0 === LF.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((LF.x || 0) + (LF.width || 0) > yF) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((LF.y || 0) + (LF.height || 0) > EF) throw new TypeError("visibleRect exceeds codedHeight.");
          UF.x = LF.x || 0, UF.y = LF.y || 0, UF.width = LF.width || 0, UF.height = LF.height || 0
        }
        if (!tF(VF, UF)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return UF
      },
      tF = (FF, LF) => {
        if (null === FF) return !0;
        const yF = qF(FF);
        for (let EF = 0; EF < yF.length; EF++) {
          const FF = yF[EF],
            VF = FF.widthDivisor,
            UF = FF.heightDivisor;
          if ((LF.x || 0) % VF !== 0) return !1;
          if ((LF.y || 0) % UF !== 0) return !1
        }
        return !0
      },
      XF = (FF, LF, yF) => {
        const EF = qF(LF),
          VF = EF.length;
        if (void 0 !== yF && yF.length !== VF) throw new TypeError(`Layout must have ${VF} planes.`);
        let UF = 0;
        const ZF = [],
          pF = [];
        for (let uF = 0; uF < VF; uF++) {
          const LF = EF[uF],
            VF = LF.sampleBytes,
            HF = LF.widthDivisor,
            NF = LF.heightDivisor,
            rF = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (rF.sourceTop = Math.ceil(Math.trunc(FF.y || 0) / NF), rF.sourceHeight = Math.ceil(Math.trunc(FF.height || 0) / NF), rF.sourceLeftBytes = Math.floor(Math.trunc(FF.x || 0) / HF) * VF, rF.sourceWidthBytes = Math.floor(Math.trunc(FF.width || 0) / HF) * VF, void 0 !== yF) {
            const FF = yF[uF];
            if (FF.stride < rF.sourceWidthBytes) throw new TypeError(`Stride for plane ${uF} is too small.`);
            rF.destinationOffset = FF.offset, rF.destinationStride = FF.stride
          } else rF.destinationOffset = UF, rF.destinationStride = rF.sourceWidthBytes;
          const AF = rF.destinationStride * rF.sourceHeight + rF.destinationOffset;
          if (AF > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          pF.push(AF), UF = Math.max(UF, AF);
          for (let FF = 0; FF < uF; FF++) {
            const LF = ZF[FF];
            if (!(pF[uF] <= LF.destinationOffset || pF[FF] <= rF.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          ZF.push(rF)
        }
        return {
          allocationSize: UF,
          computedLayouts: ZF
        }
      },
      kF = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class PF {
      constructor() {
        this._referenceCount = 0
      }
    }
    class nF {
      get microsecondTimestamp() {
        return Math.trunc(EF.p * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(EF.p * this.duration)
      }
      constructor(FF) {
        if (this._closed = !1, cF(FF)) {
          if (null === FF.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = FF, this.format = FF.format, this.sampleRate = FF.sampleRate, this.numberOfFrames = FF.numberOfFrames, this.numberOfChannels = FF.numberOfChannels, this.timestamp = FF.timestamp / 1e6, this.duration = FF.numberOfFrames / FF.sampleRate
        } else if (FF instanceof PF) {
          if (this._data = FF, FF._referenceCount++, this.format = FF.getFormat(), !kF.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = FF.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = FF.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = FF.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = FF.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!FF || "object" !== typeof FF) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!kF.has(FF.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(FF.sampleRate) || FF.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(FF.numberOfChannels) || 0 === FF.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(FF?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const LF = FF.data.byteLength / (IF(FF.format) * FF.numberOfChannels);
          if (!Number.isInteger(LF)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let yF;
          if (this.format = FF.format, this.sampleRate = FF.sampleRate, this.numberOfFrames = LF, this.numberOfChannels = FF.numberOfChannels, this.timestamp = FF.timestamp, this.duration = LF / FF.sampleRate, FF.data instanceof ArrayBuffer) yF = new Uint8Array(FF.data);
          else {
            if (!ArrayBuffer.isView(FF.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            yF = new Uint8Array(FF.data.buffer, FF.data.byteOffset, FF.data.byteLength)
          }
          const EF = this.numberOfFrames * this.numberOfChannels * IF(this.format);
          if (yF.byteLength < EF) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = yF
        }
        HF?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(FF) {
        if (!FF || "object" !== typeof FF) throw new TypeError("options must be an object.");
        if (!Number.isInteger(FF.planeIndex) || FF.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== FF.format && !kF.has(FF.format)) throw new TypeError("Invalid format.");
        if (void 0 !== FF.frameOffset && (!Number.isInteger(FF.frameOffset) || FF.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== FF.frameCount && (!Number.isInteger(FF.frameCount) || FF.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const LF = FF.format ?? this.format,
          yF = FF.frameOffset ?? 0;
        if (yF >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const EF = void 0 !== FF.frameCount ? FF.frameCount : this.numberOfFrames - yF;
        if (EF > this.numberOfFrames - yF) throw new RangeError("frameCount out of range");
        const VF = IF(LF),
          UF = DF(LF);
        if (UF && FF.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!UF && 0 !== FF.planeIndex) throw new RangeError("planeIndex out of range");
        return (UF ? EF : EF * this.numberOfChannels) * VF
      }
      copyTo(FF, LF) {
        if (!(0, EF.Db)(FF)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!LF || "object" !== typeof LF) throw new TypeError("options must be an object.");
        if (!Number.isInteger(LF.planeIndex) || LF.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== LF.format && !kF.has(LF.format)) throw new TypeError("Invalid format.");
        if (void 0 !== LF.frameOffset && (!Number.isInteger(LF.frameOffset) || LF.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== LF.frameCount && (!Number.isInteger(LF.frameCount) || LF.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: yF,
          frameCount: VF,
          frameOffset: UF
        } = LF;
        let {
          planeIndex: ZF
        } = LF, pF = this.format;
        const uF = yF ?? this.format;
        if (!uF) throw new Error("Destination format not determined");
        const HF = this.numberOfFrames,
          NF = this.numberOfChannels,
          rF = UF ?? 0;
        if (rF >= HF) throw new RangeError("frameOffset out of range");
        const AF = void 0 !== VF ? VF : HF - rF;
        if (AF > HF - rF) throw new RangeError("frameCount out of range");
        const CF = IF(uF),
          JF = DF(uF);
        if (JF && ZF >= NF) throw new RangeError("planeIndex out of range");
        if (!JF && 0 !== ZF) throw new RangeError("planeIndex out of range");
        const GF = (JF ? AF : AF * NF) * CF;
        if (FF.byteLength < GF) throw new RangeError("Destination buffer is too small");
        const eF = (0, EF.ud)(FF),
          bF = KF(uF);
        if (cF(this._data)) {
          if ((0, EF.ic)() && NF > 2 && uF !== pF) return void hF(this._data, eF, pF, uF, NF, ZF, rF, AF);
          try {
            return void this._data.copyTo(FF, {
              planeIndex: ZF,
              frameOffset: rF,
              frameCount: AF,
              format: uF
            })
          } catch (RF) {
            if ("f32-planar" === uF) throw RF;
            pF = "f32-planar"
          }
        }
        const vF = WF(pF),
          QF = IF(pF),
          MF = DF(pF);
        let wF;
        if (this._data instanceof PF) {
          const FF = FF => {
            const LF = this._data.getDataPlane(FF);
            if (!(LF instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const yF = HF * QF * (MF ? 1 : NF);
            if (LF.byteLength !== yF) throw new TypeError(`Data plane ${FF} has invalid size. Expected exactly ${yF} bytes, got ${LF.byteLength} bytes.`);
            return LF
          };
          if (MF)
            if (JF) wF = FF(ZF), ZF = 0;
            else {
              wF = new Uint8Array(HF * QF * NF);
              for (let LF = 0; LF < NF; LF++) {
                const yF = FF(LF);
                wF.set(yF, LF * HF * QF)
              }
            }
          else wF = FF(0)
        } else if (this._data instanceof Uint8Array) wF = this._data;
        else if ((0, EF.J)("f32-planar" === pF), JF) wF = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: ZF
        })), this._data.copyTo(wF, {
          format: "f32-planar",
          planeIndex: ZF
        }), ZF = 0;
        else {
          wF = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * NF);
          for (let FF = 0; FF < NF; FF++) this._data.copyTo(wF.subarray(FF * HF * QF, (FF + 1) * HF * QF), {
            format: "f32-planar",
            planeIndex: FF
          })
        }
        const aF = (0, EF.ud)(wF);
        for (let EF = 0; EF < AF; EF++)
          if (JF) {
            let FF;
            FF = MF ? (ZF * HF + (EF + rF)) * QF : ((EF + rF) * NF + ZF) * QF;
            bF(eF, EF * CF, vF(aF, FF))
          } else
            for (let FF = 0; FF < NF; FF++) {
              let LF;
              LF = MF ? (FF * HF + (EF + rF)) * QF : ((EF + rF) * NF + FF) * QF;
              bF(eF, (EF * NF + FF) * CF, vF(aF, LF))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof PF) {
          const FF = new nF(this._data);
          return FF.setTimestamp(this.timestamp), FF
        }
        if (cF(this._data)) {
          const FF = new nF(this._data.clone());
          return FF.setTimestamp(this.timestamp), FF
        }
        return new nF({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(FF) || FF < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(LF) || LF < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (FF > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (LF > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (LF < FF) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const yF = LF - FF,
          EF = IF(this.format);
        let VF;
        if (DF(this.format)) {
          const LF = yF * EF;
          if (VF = new Uint8Array(LF * this.numberOfChannels), yF > 0)
            for (let EF = 0; EF < this.numberOfChannels; EF++) this.copyTo(VF.subarray(EF * LF, (EF + 1) * LF), {
              planeIndex: EF,
              format: this.format,
              frameOffset: FF,
              frameCount: yF
            })
        } else VF = new Uint8Array(yF * this.numberOfChannels * EF), yF > 0 && this.copyTo(VF, {
          planeIndex: 0,
          format: this.format,
          frameOffset: FF,
          frameCount: yF
        });
        return new nF({
          data: VF,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + FF / this.sampleRate
        })
      }
      close() {
        this._closed || (HF?.unregister(this), this._data instanceof PF ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : cF(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof PF ? this._createAudioDataFromData() : cF(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (DF(this.format)) {
          const FF = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            LF = new ArrayBuffer(FF * this.numberOfChannels);
          for (let yF = 0; yF < this.numberOfChannels; yF++) this.copyTo(new Uint8Array(LF, yF * FF, FF), {
            planeIndex: yF,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: LF
          })
        } {
          const FF = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(FF, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: FF
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const FF = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          LF = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let yF = 0; yF < this.numberOfChannels; yF++) this.copyTo(LF, {
          planeIndex: yF,
          format: "f32-planar"
        }), FF.copyToChannel(LF, yF);
        return FF
      }
      setTimestamp(FF) {
        if (!Number.isFinite(FF)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = FF
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(FF, LF) {
        if (!(FF instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const yF = FF.numberOfChannels,
          EF = FF.sampleRate,
          VF = FF.length,
          UF = Math.floor(24e4 / yF);
        let ZF = 0,
          pF = VF;
        for (; pF > 0;) {
          const VF = Math.min(UF, pF),
            uF = new Float32Array(yF * VF);
          for (let LF = 0; LF < yF; LF++) FF.copyFromChannel(uF.subarray(LF * VF, (LF + 1) * VF), LF, ZF);
          yield new nF({
            format: "f32-planar",
            sampleRate: EF,
            numberOfFrames: VF,
            numberOfChannels: yF,
            timestamp: LF + ZF / EF,
            data: uF
          }), ZF += VF, pF -= VF
        }
      }
      static fromAudioBuffer(FF, LF) {
        if (!(FF instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const yF = FF.numberOfChannels,
          EF = FF.sampleRate,
          VF = FF.length,
          UF = Math.floor(24e4 / yF);
        let ZF = 0,
          pF = VF;
        const uF = [];
        for (; pF > 0;) {
          const VF = Math.min(UF, pF),
            HF = new Float32Array(yF * VF);
          for (let LF = 0; LF < yF; LF++) FF.copyFromChannel(HF.subarray(LF * VF, (LF + 1) * VF), LF, ZF);
          const NF = new nF({
            format: "f32-planar",
            sampleRate: EF,
            numberOfFrames: VF,
            numberOfChannels: yF,
            timestamp: LF + ZF / EF,
            data: HF
          });
          uF.push(NF), ZF += VF, pF -= VF
        }
        return uF
      }
    }
    const IF = FF => {
        switch (FF) {
          case "u8":
          case "u8-planar":
            return 1;
          case "s16":
          case "s16-planar":
            return 2;
          case "s32":
          case "s32-planar":
          case "f32":
          case "f32-planar":
            return 4;
          default:
            throw new Error("Unknown AudioSampleFormat")
        }
      },
      DF = FF => {
        switch (FF) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      WF = FF => {
        switch (FF) {
          case "u8":
          case "u8-planar":
            return (FF, LF) => (FF.getUint8(LF) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (FF, LF) => FF.getInt16(LF, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (FF, LF) => FF.getInt32(LF, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (FF, LF) => FF.getFloat32(LF, !0)
        }
      },
      KF = FF => {
        switch (FF) {
          case "u8":
          case "u8-planar":
            return (FF, LF, yF) => FF.setUint8(LF, (0, EF.Z)(Math.round(128 * yF) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (FF, LF, yF) => FF.setInt16(LF, (0, EF.Z)(Math.round(32768 * yF), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (FF, LF, yF) => FF.setInt32(LF, (0, EF.Z)(Math.round(2147483648 * yF), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (FF, LF, yF) => FF.setFloat32(LF, yF, !0)
        }
      },
      cF = FF => "undefined" !== typeof AudioData && FF instanceof AudioData,
      mF = FF => {
        switch (FF) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return FF
        }
      },
      hF = (FF, LF, yF, VF, UF, ZF, pF, uF) => {
        const HF = WF(yF),
          NF = KF(VF),
          rF = IF(yF),
          AF = IF(VF),
          CF = DF(yF);
        if (DF(VF))
          if (CF) {
            const VF = new ArrayBuffer(uF * rF),
              UF = (0, EF.ud)(VF);
            FF.copyTo(VF, {
              planeIndex: ZF,
              frameOffset: pF,
              frameCount: uF,
              format: yF
            });
            for (let FF = 0; FF < uF; FF++) {
              NF(LF, FF * AF, HF(UF, FF * rF))
            }
          } else {
            const VF = new ArrayBuffer(uF * UF * rF),
              CF = (0, EF.ud)(VF);
            FF.copyTo(VF, {
              planeIndex: 0,
              frameOffset: pF,
              frameCount: uF,
              format: yF
            });
            for (let FF = 0; FF < uF; FF++) {
              NF(LF, FF * AF, HF(CF, (FF * UF + ZF) * rF))
            }
          }
        else if (CF) {
          const VF = new ArrayBuffer(uF * rF),
            ZF = (0, EF.ud)(VF);
          for (let EF = 0; EF < UF; EF++) {
            FF.copyTo(VF, {
              planeIndex: EF,
              frameOffset: pF,
              frameCount: uF,
              format: yF
            });
            for (let FF = 0; FF < uF; FF++) {
              NF(LF, (FF * UF + EF) * AF, HF(ZF, FF * rF))
            }
          }
        } else {
          const VF = new ArrayBuffer(uF * UF * rF),
            ZF = (0, EF.ud)(VF);
          FF.copyTo(VF, {
            planeIndex: 0,
            frameOffset: pF,
            frameCount: uF,
            format: yF
          });
          for (let FF = 0; FF < uF; FF++)
            for (let yF = 0; yF < UF; yF++) {
              const EF = FF * UF + yF;
              NF(LF, EF * AF, HF(ZF, EF * rF))
            }
        }
      },
      zF = (FF, LF) => {
        const yF = FF.allocationSize({
            format: LF,
            planeIndex: 0
          }),
          EF = new ArrayBuffer(yF);
        return FF.copyTo(EF, {
          format: LF,
          planeIndex: 0
        }), new nF({
          data: EF,
          format: LF,
          numberOfChannels: FF.numberOfChannels,
          sampleRate: FF.sampleRate,
          timestamp: FF.timestamp,
          duration: FF.duration
        })
      }
  },
  43061: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      h: () => HF,
      l: () => UF,
      n: () => uF
    });
    const EF = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      VF = /^WEBVTT(.|\n)*?\n{2}/,
      UF = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class ZF {
      constructor(FF) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = FF
      }
      parse(FF) {
        let LF;
        if (FF = FF.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), EF.lastIndex = 0, !this.preambleText) {
          if (!VF.test(FF)) throw new Error("WebVTT preamble incorrect.");
          LF = EF.exec(FF);
          const yF = FF.slice(0, LF?.index ?? FF.length).trimEnd();
          if (!yF) throw new Error("No WebVTT preamble provided.");
          this.preambleText = yF, LF && (FF = FF.slice(LF.index), EF.lastIndex = 0)
        }
        for (; LF = EF.exec(FF);) {
          const yF = FF.slice(0, LF.index),
            VF = LF[1],
            UF = LF.index + LF[0].length,
            ZF = FF.indexOf("\n", UF) + 1,
            pF = FF.slice(UF, ZF).trim();
          let HF = FF.indexOf("\n\n", UF); - 1 === HF && (HF = FF.length);
          const NF = uF(LF[2]),
            rF = uF(LF[3]) - NF,
            AF = FF.slice(ZF, HF).trim();
          FF = FF.slice(HF).trimStart(), EF.lastIndex = 0;
          const CF = {
              timestamp: NF / 1e3,
              duration: rF / 1e3,
              text: AF,
              identifier: VF,
              settings: pF,
              notes: yF
            },
            JF = {};
          this.preambleEmitted || (JF.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(CF, JF)
        }
      }
    }
    const pF = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      uF = FF => {
        const LF = pF.exec(FF);
        if (!LF) throw new Error("Expected match.");
        return 36e5 * Number(LF[1] || "0") + 6e4 * Number(LF[2]) + 1e3 * Number(LF[3]) + Number(LF[4])
      },
      HF = FF => {
        const LF = Math.floor(FF / 36e5),
          yF = Math.floor(FF % 36e5 / 6e4),
          EF = Math.floor(FF % 6e4 / 1e3),
          VF = FF % 1e3;
        return LF.toString().padStart(2, "0") + ":" + yF.toString().padStart(2, "0") + ":" + EF.toString().padStart(2, "0") + "." + VF.toString().padStart(3, "0")
      }
  },
  43075: (FF, LF, yF) => {
    var EF;
    yF.d(LF, {
      c: () => HF,
      g: () => NF,
      k: () => AF,
      m: () => ZF
    });
    var VF = yF(43081),
      UF = yF(43012);
    "undefined" !== typeof(EF || (EF = yF.t(VF, 2))) && (EF || (EF = yF.t(VF, 2)));
    class ZF extends UF.g {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(FF) {
        !1 !== this._monotonicity && (this._monotonicity = FF)
      }
      _dispatchWrite(FF, LF) {
        this.onwrite?.(FF, LF), this._emit("write", {
          start: FF,
          end: LF
        })
      }
      slice(FF) {
        if (!Number.isInteger(FF) || FF < 0) throw new TypeError("offset must be a non-negative integer.");
        return new rF(this, FF)
      }
    }
    const pF = 65536,
      uF = 2 ** 32;
    class HF extends ZF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !FF || "object" !== typeof FF) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== FF.onFinalize && "function" !== typeof FF.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = FF, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(pF, {
            maxByteLength: uF
          })
        } catch {
          this._buffer = new ArrayBuffer(pF), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(pF);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(FF) {
        let LF = this._buffer.byteLength;
        for (; LF < FF;) LF *= 2;
        if (LF !== this._buffer.byteLength) {
          if (LF > uF) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(LF);
          else {
            const FF = new ArrayBuffer(LF),
              yF = new Uint8Array(FF);
            yF.set(this._bytes, 0), this._buffer = FF, this._bytes = yF
          }
        }
      }
      _start() {}
      _write(FF, LF) {
        this._ensureSize(LF + FF.byteLength), this._bytes.set(FF, LF), this._maxPos = Math.max(this._maxPos, LF + FF.byteLength), this._dispatchWrite(LF, LF + FF.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(FF, LF) {
        return this._bytes.slice(FF, LF)
      }
    }
    class NF extends ZF {
      _start() {}
      _write(FF, LF) {
        this._dispatchWrite(LF, LF + FF.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class rF extends ZF {
      constructor(FF, LF) {
        super(), this._baseTarget = FF, this._offset = LF
      }
      _start() {}
      _write(FF, LF) {
        this._baseTarget._write(FF, this._offset + LF), this._dispatchWrite(LF, LF + FF.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(FF) {
        super._setMonotonicity(FF), this._baseTarget._setMonotonicity(FF)
      }
    }
    class AF {
      constructor(FF, LF) {
        if (this.rootPath = FF, this.getTarget = LF, "string" !== typeof FF) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof LF) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43053: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF
    });
    const EF = "Mediabunny v1.61.3"
  },
  43066: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    var EF = yF(43012);
    class VF {
      constructor(FF, LF) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, FF._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = FF, FF._setMonotonicity(LF), FF._writerAcquired = !0
      }
      start() {
        (0, EF.J)(!this.started), this.target._start(), this.started = !0
      }
      write(FF) {
        (0, EF.J)(this.started && !this.finalized), this.maybeTrackWrites(FF), this.target._write(FF, this.pos), this.pos += FF.byteLength
      }
      seek(FF) {
        this.pos = FF
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, EF.J)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, EF.J)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(FF) {
        if (!this.trackedWrites) return;
        let LF = this.getPos();
        if (LF < this.trackedStart) {
          if (LF + FF.byteLength <= this.trackedStart) return;
          FF = FF.subarray(this.trackedStart - LF), LF = 0
        }
        const yF = LF + FF.byteLength - this.trackedStart;
        let EF = this.trackedWrites.byteLength;
        for (; EF < yF;) EF *= 2;
        if (EF !== this.trackedWrites.byteLength) {
          const FF = new Uint8Array(EF);
          FF.set(this.trackedWrites, 0), this.trackedWrites = FF
        }
        this.trackedWrites.set(FF, LF - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, LF + FF.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const FF = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, FF
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);