/*! For license information please see 72s1ex.299.e1105be8.chunk.js.LICENSE.txt */
export const id = 299;
export const ids = [299];
export const modules = {
  42759: (II, LI, eI) => {
    function AI() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function XI(II) {
      return II instanceof Uint8Array && (!AI() || !Buffer.isBuffer(II))
    }

    function aI(II) {
      return II instanceof ArrayBuffer
    }

    function KI(II) {
      return !!AI() && Buffer.isBuffer(II)
    }
    var SI = eI(42766).d,
      fI = eI(42768).d,
      GI = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    LI.d = function(II) {
      if (!XI(II) && !aI(II) && !KI(II)) throw new TypeError(GI);
      var LI = !1,
        eI = !1;
      XI(II) ? LI = !0 : aI(II) && (eI = !0, II = new Uint8Array(II));
      var AI, SI, uI, yI = new fI(II),
        TI = yI.maxCompressedLength();
      if (LI ? (AI = new Uint8Array(TI), uI = yI.compressToBuffer(AI)) : eI ? (AI = new ArrayBuffer(TI), SI = new Uint8Array(AI), uI = yI.compressToBuffer(SI)) : (AI = Buffer.alloc(TI), uI = yI.compressToBuffer(AI)), !AI.slice) {
        var HI = new Uint8Array(Array.prototype.slice.call(AI, 0, uI));
        if (LI) return HI;
        if (eI) return HI.buffer;
        throw new Error("Not implemented")
      }
      return AI.slice(0, uI)
    }
  },
  42768: (II, LI) => {
    var eI = new Array(15);

    function AI(II, LI) {
      return 506832829 * II >>> LI
    }

    function XI(II, LI) {
      return II[LI] + (II[LI + 1] << 8) + (II[LI + 2] << 16) + (II[LI + 3] << 24)
    }

    function aI(II, LI, eI) {
      return II[LI] === II[eI] && II[LI + 1] === II[eI + 1] && II[LI + 2] === II[eI + 2] && II[LI + 3] === II[eI + 3]
    }

    function KI(II, LI, eI, AI, XI) {
      return eI <= 60 ? (AI[XI] = eI - 1 << 2, XI += 1) : eI < 256 ? (AI[XI] = 240, AI[XI + 1] = eI - 1, XI += 2) : (AI[XI] = 244, AI[XI + 1] = eI - 1 & 255, AI[XI + 2] = eI - 1 >>> 8, XI += 3),
        function(II, LI, eI, AI, XI) {
          var aI;
          for (aI = 0; aI < XI; aI++) eI[AI + aI] = II[LI + aI]
        }(II, LI, AI, XI, eI), XI + eI
    }

    function SI(II, LI, eI, AI) {
      return AI < 12 && eI < 2048 ? (II[LI] = 1 + (AI - 4 << 2) + (eI >>> 8 << 5), II[LI + 1] = 255 & eI, LI + 2) : (II[LI] = 2 + (AI - 1 << 2), II[LI + 1] = 255 & eI, II[LI + 2] = eI >>> 8, LI + 3)
    }

    function fI(II, LI, eI, AI) {
      for (; AI >= 68;) LI = SI(II, LI, eI, 64), AI -= 64;
      return AI > 64 && (LI = SI(II, LI, eI, 60), AI -= 60), SI(II, LI, eI, AI)
    }

    function GI(II, LI, SI, GI, uI) {
      for (var yI = 1; 1 << yI <= SI && yI <= 14;) yI += 1;
      var TI = 32 - (yI -= 1);
      "undefined" === typeof eI[yI] && (eI[yI] = new Uint16Array(1 << yI));
      var HI, vI = eI[yI];
      for (HI = 0; HI < vI.length; HI++) vI[HI] = 0;
      var cI, JI, BI, hI, pI, zI, dI, CI, wI, mI, UI = LI + SI,
        sI = LI,
        WI = LI,
        FI = !0;
      if (SI >= 15)
        for (cI = UI - 15, BI = AI(XI(II, LI += 1), TI); FI;) {
          zI = 32, hI = LI;
          do {
            if (JI = BI, dI = zI >>> 5, zI += 1, hI = (LI = hI) + dI, LI > cI) {
              FI = !1;
              break
            }
            BI = AI(XI(II, hI), TI), pI = sI + vI[JI], vI[JI] = LI - sI
          } while (!aI(II, LI, pI));
          if (!FI) break;
          uI = KI(II, WI, LI - WI, GI, uI);
          do {
            for (CI = LI, wI = 4; LI + wI < UI && II[LI + wI] === II[pI + wI];) wI += 1;
            if (LI += wI, uI = fI(GI, uI, CI - pI, wI), WI = LI, LI >= cI) {
              FI = !1;
              break
            }
            vI[AI(XI(II, LI - 1), TI)] = LI - 1 - sI, pI = sI + vI[mI = AI(XI(II, LI), TI)], vI[mI] = LI - sI
          } while (aI(II, LI, pI));
          if (!FI) break;
          BI = AI(XI(II, LI += 1), TI)
        }
      return WI < UI && (uI = KI(II, WI, UI - WI, GI, uI)), uI
    }

    function uI(II) {
      this.array = II
    }
    uI.prototype.maxCompressedLength = function() {
      var II = this.array.length;
      return 32 + II + Math.floor(II / 6)
    }, uI.prototype.compressToBuffer = function(II) {
      var LI, eI = this.array,
        AI = eI.length,
        XI = 0,
        aI = 0;
      for (aI = function(II, LI, eI) {
          do {
            LI[eI] = 127 & II, (II >>>= 7) > 0 && (LI[eI] += 128), eI += 1
          } while (II > 0);
          return eI
        }(AI, II, aI); XI < AI;) aI = GI(eI, XI, LI = Math.min(AI - XI, 65536), II, aI), XI += LI;
      return aI
    }, LI.d = uI
  },
  42766: (II, LI) => {
    var eI = [0, 255, 65535, 16777215, 4294967295];

    function AI(II, LI, eI, AI, XI) {
      var aI;
      for (aI = 0; aI < XI; aI++) eI[AI + aI] = II[LI + aI]
    }

    function XI(II, LI, eI, AI) {
      var XI;
      for (XI = 0; XI < AI; XI++) II[LI + XI] = II[LI - eI + XI]
    }

    function aI(II) {
      this.array = II, this.pos = 0
    }
    aI.prototype.readUncompressedLength = function() {
      for (var II, LI, eI = 0, AI = 0; AI < 32 && this.pos < this.array.length;) {
        if (II = this.array[this.pos], this.pos += 1, (LI = 127 & II) << AI >>> AI !== LI) return -1;
        if (eI |= LI << AI, II < 128) return eI;
        AI += 7
      }
      return -1
    }, aI.prototype.uncompressToBuffer = function(II) {
      for (var LI, aI, KI, SI, fI = this.array, GI = fI.length, uI = this.pos, yI = 0; uI < fI.length;)
        if (LI = fI[uI], uI += 1, 0 === (3 & LI)) {
          if ((aI = 1 + (LI >>> 2)) > 60) {
            if (uI + 3 >= GI) return !1;
            KI = aI - 60, aI = 1 + ((aI = fI[uI] + (fI[uI + 1] << 8) + (fI[uI + 2] << 16) + (fI[uI + 3] << 24)) & eI[KI]), uI += KI
          }
          if (uI + aI > GI) return !1;
          AI(fI, uI, II, yI, aI), uI += aI, yI += aI
        } else {
          switch (3 & LI) {
            case 1:
              aI = 4 + (LI >>> 2 & 7), SI = fI[uI] + (LI >>> 5 << 8), uI += 1;
              break;
            case 2:
              if (uI + 1 >= GI) return !1;
              aI = 1 + (LI >>> 2), SI = fI[uI] + (fI[uI + 1] << 8), uI += 2;
              break;
            case 3:
              if (uI + 3 >= GI) return !1;
              aI = 1 + (LI >>> 2), SI = fI[uI] + (fI[uI + 1] << 8) + (fI[uI + 2] << 16) + (fI[uI + 3] << 24), uI += 4
          }
          if (0 === SI || SI > yI) return !1;
          XI(II, yI, SI, aI), yI += aI
        } return !0
    }, LI.d = aI
  },
  41428: II => {
    II.exports = function(II, LI, eI, AI) {
      var XI = self || window;
      try {
        try {
          var aI;
          try {
            aI = new XI.Blob([II])
          } catch (GI) {
            (aI = new(XI.BlobBuilder || XI.WebKitBlobBuilder || XI.MozBlobBuilder || XI.MSBlobBuilder)).append(II), aI = aI.getBlob()
          }
          var KI = XI.URL || XI.webkitURL,
            SI = KI.createObjectURL(aI),
            fI = new XI[LI](SI, eI);
          return KI.revokeObjectURL(SI), fI
        } catch (GI) {
          return new XI[LI]("data:application/javascript,".concat(encodeURIComponent(II)), eI)
        }
      } catch (GI) {
        if (!AI) throw Error("Inline worker is not supported");
        return new XI[LI](AI, eI)
      }
    }
  },
  42911: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      d: () => XI,
      e: () => GI,
      h: () => HI,
      l: () => KI,
      n: () => vI
    });
    var AI = eI(42917);
    const XI = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      aI = [-1, 1, 2, 3, 4, 5, 6, 8],
      KI = II => {
        if (!II || II.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const LI = new AI.c(II),
          eI = SI(LI),
          {
            frequencyIndex: XI,
            sampleRate: KI
          } = fI(LI),
          GI = LI.readBits(4);
        let uI = null;
        GI >= 1 && GI <= 7 && (uI = aI[GI]);
        let yI = eI,
          TI = !1,
          HI = KI;
        if (5 === eI || 29 === eI) TI = 29 === eI, HI = fI(LI).sampleRate, yI = SI(LI), 22 === yI && LI.skipBits(4);
        else
          for (; LI.getBitsLeft() > 15;) {
            const II = LI.pos;
            if (695 === LI.readBits(11)) {
              5 === SI(LI) && LI.readBits(1) && (HI = fI(LI).sampleRate, LI.getBitsLeft() > 11 && 1352 === LI.readBits(11) && (TI = !!LI.readBits(1)));
              break
            }
            LI.pos = II + 1
          }
        return null !== uI && uI > 1 && (TI = !1), {
          objectType: eI,
          coreObjectType: yI,
          frequencyIndex: XI,
          channelConfiguration: GI,
          outputSampleRate: HI,
          outputNumberOfChannels: TI && 1 === uI ? 2 : uI
        }
      },
      SI = II => {
        const LI = II.readBits(5);
        return 31 === LI ? 32 + II.readBits(6) : LI
      },
      fI = II => {
        const LI = II.readBits(4);
        return 15 === LI ? {
          frequencyIndex: LI,
          sampleRate: II.readBits(24)
        } : {
          frequencyIndex: LI,
          sampleRate: LI < XI.length ? XI[LI] : null
        }
      },
      GI = II => {
        const LI = 5 === II.objectType || 29 === II.objectType,
          eI = 29 === II.objectType,
          XI = LI ? II.outputSampleRate / 2 : II.outputSampleRate,
          KI = eI ? 1 : II.outputNumberOfChannels,
          SI = aI.indexOf(KI);
        if (-1 === SI) throw new TypeError(`Unsupported number of channels: ${II.outputNumberOfChannels}`);
        let fI = 16;
        II.objectType >= 32 && (fI += 6), 15 === TI(XI) && (fI += 24), LI && (fI += 9, 15 === TI(II.outputSampleRate) && (fI += 24));
        const GI = Math.ceil(fI / 8),
          HI = new Uint8Array(GI),
          vI = new AI.c(HI);
        return uI(vI, II.objectType), yI(vI, XI), vI.writeBits(4, SI), LI && (yI(vI, II.outputSampleRate), uI(vI, 2)), vI.writeBits(3, 0), HI
      },
      uI = (II, LI) => {
        LI < 32 ? II.writeBits(5, LI) : (II.writeBits(5, 31), II.writeBits(6, LI - 32))
      },
      yI = (II, LI) => {
        const eI = TI(LI);
        II.writeBits(4, eI), 15 === eI && II.writeBits(24, LI)
      },
      TI = II => {
        const LI = XI.indexOf(II);
        return -1 === LI ? 15 : LI
      },
      HI = II => {
        const LI = new Uint8Array(7),
          eI = new AI.c(LI),
          {
            coreObjectType: XI,
            frequencyIndex: aI,
            channelConfiguration: KI
          } = II,
          SI = XI - 1;
        return eI.writeBits(12, 4095), eI.writeBits(1, 0), eI.writeBits(2, 0), eI.writeBits(1, 1), eI.writeBits(2, SI), eI.writeBits(4, aI), eI.writeBits(1, 0), eI.writeBits(3, KI), eI.writeBits(1, 0), eI.writeBits(1, 0), eI.writeBits(1, 0), eI.writeBits(1, 0), eI.skipBits(13), eI.writeBits(11, 2047), eI.writeBits(2, 0), {
          header: LI,
          bitstream: eI
        }
      },
      vI = (II, LI) => {
        II.pos = 30, II.writeBits(13, LI)
      }
  },
  42917: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI
    });
    class AI {
      constructor(II) {
        this.bytes = II, this.pos = 0
      }
      seekToByte(II) {
        this.pos = 8 * II
      }
      readBit() {
        const II = Math.floor(this.pos / 8),
          LI = this.bytes[II] ?? 0,
          eI = 7 - (7 & this.pos),
          AI = (LI & 1 << eI) >> eI;
        return this.pos++, AI
      }
      readBits(II) {
        if (1 === II) return this.readBit();
        let LI = 0;
        for (let eI = 0; eI < II; eI++) LI <<= 1, LI |= this.readBit();
        return LI
      }
      writeBits(II, LI) {
        const eI = this.pos + II;
        for (let AI = this.pos; AI < eI; AI++) {
          const II = Math.floor(AI / 8);
          let XI = this.bytes[II];
          const aI = 7 - (7 & AI);
          XI &= ~(1 << aI), XI |= (LI & 1 << eI - AI - 1) >> eI - AI - 1 << aI, this.bytes[II] = XI
        }
        this.pos = eI
      }
      copyBits(II, LI) {
        let eI = 0;
        for (; eI < II - 7; eI += 8) this.writeBits(8, LI.readBits(8));
        const AI = II - eI;
        AI > 0 && this.writeBits(AI, LI.readBits(AI))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const II = this.pos / 8,
          LI = this.bytes[II] ?? 0;
        return this.pos += 8, LI
      }
      skipBits(II) {
        this.pos += II
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const II = new AI(this.bytes);
        return II.pos = this.pos, II
      }
    }
  },
  42922: (II, LI, eI) => {
    eI.d(LI, {
      e: () => oI,
      f: () => fI,
      i: () => IL,
      l: () => PI,
      m: () => GI,
      n: () => YI,
      r: () => vL,
      v: () => BI,
      w: () => hI,
      z: () => bI,
      D: () => dI,
      G: () => jI,
      K: () => gI,
      S: () => xI,
      O: () => pI,
      U: () => WI,
      Y: () => vI,
      $: () => sI,
      cb: () => VI,
      db: () => TI,
      fb: () => HI,
      hb: () => kI,
      kb: () => yL,
      ob: () => eL,
      qb: () => tI,
      tb: () => rI,
      wb: () => qI,
      yb: () => zI,
      Bb: () => ZI
    });
    var AI = eI(42919),
      XI = eI(42890),
      aI = eI(42928);
    const KI = [48e3, 44100, 32e3],
      SI = [24e3, 22050, 16e3];
    var fI, GI, uI = eI(42917),
      yI = eI(42932);
    ! function(II) {
      II[II.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", II[II.SLICE_DPA = 2] = "SLICE_DPA", II[II.SLICE_DPB = 3] = "SLICE_DPB", II[II.SLICE_DPC = 4] = "SLICE_DPC", II[II.IDR = 5] = "IDR", II[II.SEI = 6] = "SEI", II[II.SPS = 7] = "SPS", II[II.PPS = 8] = "PPS", II[II.AUD = 9] = "AUD", II[II.SPS_EXT = 13] = "SPS_EXT"
    }(fI || (fI = {})),
    function(II) {
      II[II.RASL_N = 8] = "RASL_N", II[II.RASL_R = 9] = "RASL_R", II[II.BLA_W_LP = 16] = "BLA_W_LP", II[II.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", II[II.VPS_NUT = 32] = "VPS_NUT", II[II.SPS_NUT = 33] = "SPS_NUT", II[II.PPS_NUT = 34] = "PPS_NUT", II[II.AUD_NUT = 35] = "AUD_NUT", II[II.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", II[II.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(GI || (GI = {}));
    const TI = function*(II) {
        let LI = 0,
          eI = -1;
        for (; LI < II.length - 2;) {
          const AI = II.indexOf(0, LI);
          if (-1 === AI || AI >= II.length - 2) break;
          LI = AI;
          let XI = 0;
          LI + 3 < II.length && 0 === II[LI + 1] && 0 === II[LI + 2] && 1 === II[LI + 3] ? XI = 4 : 0 === II[LI + 1] && 1 === II[LI + 2] && (XI = 3), 0 !== XI ? (-1 !== eI && LI > eI && (yield {
            offset: eI,
            length: LI - eI
          }), eI = LI + XI, LI = eI) : LI++
        } - 1 !== eI && eI < II.length && (yield {
          offset: eI,
          length: II.length - eI
        })
      },
      HI = function*(II, LI) {
        let eI = 0;
        const AI = new DataView(II.buffer, II.byteOffset, II.byteLength);
        for (; eI + LI <= II.length;) {
          let II;
          1 === LI ? II = AI.getUint8(eI) : 2 === LI ? II = AI.getUint16(eI, !1) : 3 === LI ? II = (0, XI.lb)(AI, eI, !1) : ((0, XI.H)(4 === LI), II = AI.getUint32(eI, !1)), eI += LI, yield {
            offset: eI,
            length: II
          }, eI += II
        }
      },
      vI = II => 31 & II,
      cI = II => {
        const LI = [],
          eI = II.length;
        for (let AI = 0; AI < eI; AI++) AI + 2 < eI && 0 === II[AI] && 0 === II[AI + 1] && 3 === II[AI + 2] ? (LI.push(0, 0), AI += 2) : LI.push(II[AI]);
        return new Uint8Array(LI)
      },
      JI = new Uint8Array([0, 0, 0, 1]),
      BI = II => {
        const LI = II.reduce(((II, LI) => II + JI.byteLength + LI.byteLength), 0),
          eI = new Uint8Array(LI);
        let AI = 0;
        for (const XI of II) eI.set(JI, AI), AI += JI.byteLength, eI.set(XI, AI), AI += XI.byteLength;
        return eI
      },
      hI = (II, LI) => {
        const eI = II.reduce(((II, eI) => II + LI + eI.byteLength), 0),
          AI = new Uint8Array(eI);
        let aI = 0;
        for (const KI of II) {
          const II = new DataView(AI.buffer, AI.byteOffset, AI.byteLength);
          switch (LI) {
            case 1:
              II.setUint8(aI, KI.byteLength);
              break;
            case 2:
              II.setUint16(aI, KI.byteLength, !1);
              break;
            case 3:
              (0, XI.$c)(II, aI, KI.byteLength, !1);
              break;
            case 4:
              II.setUint32(aI, KI.byteLength, !1)
          }
          aI += LI, AI.set(KI, aI), aI += KI.byteLength
        }
        return AI
      },
      pI = II => {
        try {
          const LI = [],
            eI = [],
            AI = [];
          for (const XI of TI(II)) {
            const aI = II.subarray(XI.offset, XI.offset + XI.length),
              KI = vI(aI[0]);
            KI === fI.SPS ? LI.push(aI) : KI === fI.PPS ? eI.push(aI) : KI === fI.SPS_EXT && AI.push(aI)
          }
          if (0 === LI.length) return null;
          if (0 === eI.length) return null;
          const aI = LI[0],
            KI = wI(aI);
          (0, XI.H)(null !== KI);
          const SI = 100 === KI.profileIdc || 110 === KI.profileIdc || 122 === KI.profileIdc || 144 === KI.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: KI.profileIdc,
            profileCompatibility: KI.constraintFlags,
            avcLevelIndication: KI.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: LI,
            pictureParameterSets: eI,
            chromaFormat: SI ? KI.chromaFormatIdc : null,
            bitDepthLumaMinus8: SI ? KI.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: SI ? KI.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: SI ? AI : null
          }
        } catch (LI) {
          return aI.b._error("Error building AVC Decoder Configuration Record:", LI), null
        }
      },
      zI = II => {
        const LI = [];
        LI.push(II.configurationVersion), LI.push(II.avcProfileIndication), LI.push(II.profileCompatibility), LI.push(II.avcLevelIndication), LI.push(252 | 3 & II.lengthSizeMinusOne), LI.push(224 | 31 & II.sequenceParameterSets.length);
        for (const eI of II.sequenceParameterSets) {
          const II = eI.byteLength;
          LI.push(II >> 8), LI.push(255 & II);
          for (let AI = 0; AI < II; AI++) LI.push(eI[AI])
        }
        LI.push(II.pictureParameterSets.length);
        for (const eI of II.pictureParameterSets) {
          const II = eI.byteLength;
          LI.push(II >> 8), LI.push(255 & II);
          for (let AI = 0; AI < II; AI++) LI.push(eI[AI])
        }
        if ((100 === II.avcProfileIndication || 110 === II.avcProfileIndication || 122 === II.avcProfileIndication || 144 === II.avcProfileIndication) && null !== II.chromaFormat) {
          (0, XI.H)(null !== II.bitDepthLumaMinus8), (0, XI.H)(null !== II.bitDepthChromaMinus8), (0, XI.H)(null !== II.sequenceParameterSetExt), LI.push(252 | 3 & II.chromaFormat), LI.push(248 | 7 & II.bitDepthLumaMinus8), LI.push(248 | 7 & II.bitDepthChromaMinus8), LI.push(II.sequenceParameterSetExt.length);
          for (const eI of II.sequenceParameterSetExt) {
            const II = eI.byteLength;
            LI.push(II >> 8), LI.push(255 & II);
            for (let AI = 0; AI < II; AI++) LI.push(eI[AI])
          }
        }
        return new Uint8Array(LI)
      },
      dI = II => {
        try {
          const LI = (0, XI.jd)(II);
          let eI = 0;
          const AI = LI.getUint8(eI++),
            aI = LI.getUint8(eI++),
            KI = LI.getUint8(eI++),
            SI = LI.getUint8(eI++),
            fI = 3 & LI.getUint8(eI++),
            GI = 31 & LI.getUint8(eI++),
            uI = [];
          for (let XI = 0; XI < GI; XI++) {
            const AI = LI.getUint16(eI, !1);
            eI += 2, uI.push(II.subarray(eI, eI + AI)), eI += AI
          }
          const yI = LI.getUint8(eI++),
            TI = [];
          for (let XI = 0; XI < yI; XI++) {
            const AI = LI.getUint16(eI, !1);
            eI += 2, TI.push(II.subarray(eI, eI + AI)), eI += AI
          }
          const HI = {
            configurationVersion: AI,
            avcProfileIndication: aI,
            profileCompatibility: KI,
            avcLevelIndication: SI,
            lengthSizeMinusOne: fI,
            sequenceParameterSets: uI,
            pictureParameterSets: TI,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === aI || 110 === aI || 122 === aI || 144 === aI) && eI + 4 <= II.length) {
            const AI = 3 & LI.getUint8(eI++),
              XI = 7 & LI.getUint8(eI++),
              aI = 7 & LI.getUint8(eI++),
              KI = LI.getUint8(eI++);
            HI.chromaFormat = AI, HI.bitDepthLumaMinus8 = XI, HI.bitDepthChromaMinus8 = aI;
            const SI = [];
            for (let fI = 0; fI < KI; fI++) {
              const AI = LI.getUint16(eI, !1);
              eI += 2, SI.push(II.subarray(eI, eI + AI)), eI += AI
            }
            HI.sequenceParameterSetExt = SI
          }
          return HI
        } catch (LI) {
          return aI.b._error("Error deserializing AVC Decoder Configuration Record:", LI), null
        }
      },
      CI = {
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
      wI = II => {
        try {
          const LI = cI(II),
            eI = new uI.c(LI);
          eI.skipBits(1), eI.skipBits(2);
          if (7 !== eI.readBits(5)) return null;
          const aI = eI.readAlignedByte(),
            KI = eI.readAlignedByte(),
            SI = eI.readAlignedByte();
          (0, XI.Dc)(eI);
          let fI = 1,
            GI = 0,
            yI = 0,
            TI = 0;
          if (100 === aI || 110 === aI || 122 === aI || 244 === aI || 44 === aI || 83 === aI || 86 === aI || 118 === aI || 128 === aI) {
            fI = (0, XI.Dc)(eI), 3 === fI && (TI = eI.readBits(1)), GI = (0, XI.Dc)(eI), yI = (0, XI.Dc)(eI), eI.skipBits(1);
            if (eI.readBits(1))
              for (let II = 0; II < (3 !== fI ? 8 : 12); II++) {
                if (eI.readBits(1)) {
                  const LI = II < 6 ? 16 : 64;
                  let AI = 8,
                    aI = 8;
                  for (let II = 0; II < LI; II++) {
                    if (0 !== aI) {
                      aI = (AI + (0, XI.Ec)(eI) + 256) % 256
                    }
                    AI = 0 === aI ? AI : aI
                  }
                }
              }
          }(0, XI.Dc)(eI);
          const HI = (0, XI.Dc)(eI);
          if (0 === HI)(0, XI.Dc)(eI);
          else if (1 === HI) {
            eI.skipBits(1), (0, XI.Ec)(eI), (0, XI.Ec)(eI);
            const II = (0, XI.Dc)(eI);
            for (let LI = 0; LI < II; LI++)(0, XI.Ec)(eI)
          }(0, XI.Dc)(eI), eI.skipBits(1);
          const vI = (0, XI.Dc)(eI),
            JI = (0, XI.Dc)(eI),
            BI = 16 * (vI + 1),
            hI = 16 * (JI + 1);
          let pI = BI,
            zI = hI;
          const dI = eI.readBits(1);
          dI || eI.skipBits(1), eI.skipBits(1);
          if (eI.readBits(1)) {
            const II = (0, XI.Dc)(eI),
              LI = (0, XI.Dc)(eI),
              AI = (0, XI.Dc)(eI),
              aI = (0, XI.Dc)(eI);
            let KI, SI;
            if (0 === (0 === TI ? fI : 0)) KI = 1, SI = 2 - dI;
            else {
              KI = 3 === fI ? 1 : 2, SI = (1 === fI ? 2 : 1) * (2 - dI)
            }
            pI -= KI * (II + LI), zI -= SI * (AI + aI)
          }
          let wI = 2,
            UI = 2,
            sI = 2,
            WI = 0,
            FI = {
              num: 1,
              den: 1
            },
            lI = null,
            nI = null,
            DI = null,
            OI = null;
          const MI = eI.pos;
          if (eI.readBits(1)) {
            if (eI.readBits(1)) {
              const II = eI.readBits(8);
              if (255 === II) FI = {
                num: eI.readBits(16),
                den: eI.readBits(16)
              };
              else {
                const LI = CI[II];
                LI && (FI = LI)
              }
            }
            eI.readBits(1) && eI.skipBits(1);
            if (eI.readBits(1)) {
              eI.skipBits(3), WI = eI.readBits(1);
              eI.readBits(1) && (wI = eI.readBits(8), UI = eI.readBits(8), sI = eI.readBits(8))
            }
            eI.readBits(1) && ((0, XI.Dc)(eI), (0, XI.Dc)(eI));
            eI.readBits(1) && (eI.skipBits(32), eI.skipBits(32), eI.skipBits(1));
            const II = eI.readBits(1);
            II && mI(eI);
            const LI = eI.readBits(1);
            LI && mI(eI), (II || LI) && eI.skipBits(1), eI.skipBits(1), DI = eI.pos, OI = eI.readBits(1), OI && (eI.skipBits(1), (0, XI.Dc)(eI), (0, XI.Dc)(eI), (0, XI.Dc)(eI), (0, XI.Dc)(eI), lI = (0, XI.Dc)(eI), nI = (0, XI.Dc)(eI))
          }
          if (null === lI) {
            (0, XI.H)(null === nI);
            if (44 !== aI && 86 !== aI && 100 !== aI && 110 !== aI && 122 !== aI && 244 !== aI || !(16 & KI)) {
              const II = vI + 1,
                LI = (2 - dI) * (JI + 1),
                eI = AI.d.find((II => II.level >= SI)) ?? (0, XI.cc)(AI.d),
                aI = Math.min(Math.floor(eI.maxDpbMbs / (II * LI)), 16);
              lI = aI, nI = aI
            } else lI = 0, nI = 0
          }
          return (0, XI.H)(null !== nI), {
            emulationUnpreventedBytes: LI,
            profileIdc: aI,
            constraintFlags: KI,
            levelIdc: SI,
            frameMbsOnlyFlag: dI,
            chromaFormatIdc: fI,
            bitDepthLumaMinus8: GI,
            bitDepthChromaMinus8: yI,
            codedWidth: BI,
            codedHeight: hI,
            displayWidth: pI,
            displayHeight: zI,
            pixelAspectRatio: FI,
            colourPrimaries: wI,
            matrixCoefficients: sI,
            transferCharacteristics: UI,
            fullRangeFlag: WI,
            numReorderFrames: lI,
            maxDecFrameBuffering: nI,
            vuiParametersFlagBitOffset: MI,
            bitstreamRestrictionFlagBitOffset: DI,
            bitstreamRestrictionFlag: OI
          }
        } catch (LI) {
          return aI.b._error("Error parsing AVC SPS:", LI), null
        }
      },
      mI = II => {
        const LI = (0, XI.Dc)(II);
        II.skipBits(4), II.skipBits(4);
        for (let eI = 0; eI <= LI; eI++)(0, XI.Dc)(II), (0, XI.Dc)(II), II.skipBits(1);
        II.skipBits(5), II.skipBits(5), II.skipBits(5), II.skipBits(5)
      },
      UI = (II, LI) => {
        if (LI.description) {
          const eI = 3 & (0, XI.nd)(LI.description)[21];
          return HI(II, eI + 1)
        }
        return TI(II)
      },
      sI = II => II >> 1 & 63,
      WI = II => {
        try {
          const LI = [],
            eI = [],
            AI = [],
            KI = [];
          for (const XI of TI(II)) {
            const aI = II.subarray(XI.offset, XI.offset + XI.length),
              SI = sI(aI[0]);
            SI === GI.VPS_NUT ? LI.push(aI) : SI === GI.SPS_NUT ? eI.push(aI) : SI === GI.PPS_NUT ? AI.push(aI) : SI !== GI.PREFIX_SEI_NUT && SI !== GI.SUFFIX_SEI_NUT || KI.push(aI)
          }
          if (0 === eI.length || 0 === AI.length) return null;
          const SI = (II => {
            try {
              const LI = new uI.c(cI(II));
              LI.skipBits(16), LI.readBits(4);
              const eI = LI.readBits(3),
                AI = LI.readBits(1),
                {
                  general_profile_space: aI,
                  general_tier_flag: KI,
                  general_profile_idc: SI,
                  general_profile_compatibility_flags: fI,
                  general_constraint_indicator_flags: GI,
                  general_level_idc: yI
                } = FI(LI, eI);
              (0, XI.Dc)(LI);
              const TI = (0, XI.Dc)(LI);
              let HI = 0;
              3 === TI && (HI = LI.readBits(1));
              const vI = (0, XI.Dc)(LI),
                JI = (0, XI.Dc)(LI);
              let BI = vI,
                hI = JI;
              if (LI.readBits(1)) {
                const II = (0, XI.Dc)(LI),
                  eI = (0, XI.Dc)(LI),
                  AI = (0, XI.Dc)(LI),
                  aI = (0, XI.Dc)(LI);
                let KI = 1,
                  SI = 1;
                const fI = 0 === HI ? TI : 0;
                1 === fI ? (KI = 2, SI = 2) : 2 === fI && (KI = 2, SI = 1), BI -= (II + eI) * KI, hI -= (AI + aI) * SI
              }
              const pI = (0, XI.Dc)(LI),
                zI = (0, XI.Dc)(LI);
              (0, XI.Dc)(LI);
              const dI = LI.readBits(1);
              let CI = 0;
              for (let II = dI ? 0 : eI; II <= eI; II++)(0, XI.Dc)(LI), CI = (0, XI.Dc)(LI), (0, XI.Dc)(LI);
              (0, XI.Dc)(LI), (0, XI.Dc)(LI), (0, XI.Dc)(LI), (0, XI.Dc)(LI), (0, XI.Dc)(LI), (0, XI.Dc)(LI), LI.readBits(1) && LI.readBits(1) && lI(LI), LI.skipBits(1), LI.skipBits(1), LI.readBits(1) && (LI.skipBits(4), LI.skipBits(4), (0, XI.Dc)(LI), (0, XI.Dc)(LI), LI.skipBits(1));
              const wI = (0, XI.Dc)(LI);
              if (nI(LI, wI), LI.readBits(1)) {
                const II = (0, XI.Dc)(LI);
                for (let eI = 0; eI < II; eI++)(0, XI.Dc)(LI), LI.skipBits(1)
              }
              LI.skipBits(1), LI.skipBits(1);
              let mI = 2,
                UI = 2,
                sI = 2,
                WI = 0,
                DI = 0,
                MI = {
                  num: 1,
                  den: 1
                };
              if (LI.readBits(1)) {
                const II = OI(LI, eI);
                MI = II.pixelAspectRatio, mI = II.colourPrimaries, UI = II.transferCharacteristics, sI = II.matrixCoefficients, WI = II.fullRangeFlag, DI = II.minSpatialSegmentationIdc
              }
              return {
                displayWidth: BI,
                displayHeight: hI,
                pixelAspectRatio: MI,
                colourPrimaries: mI,
                transferCharacteristics: UI,
                matrixCoefficients: sI,
                fullRangeFlag: WI,
                maxDecFrameBuffering: CI + 1,
                spsMaxSubLayersMinus1: eI,
                spsTemporalIdNestingFlag: AI,
                generalProfileSpace: aI,
                generalTierFlag: KI,
                generalProfileIdc: SI,
                generalProfileCompatibilityFlags: fI,
                generalConstraintIndicatorFlags: GI,
                generalLevelIdc: yI,
                chromaFormatIdc: TI,
                bitDepthLumaMinus8: pI,
                bitDepthChromaMinus8: zI,
                minSpatialSegmentationIdc: DI
              }
            } catch (LI) {
              return aI.b._error("Error parsing HEVC SPS:", LI), null
            }
          })(eI[0]);
          if (!SI) return null;
          let fI = 0;
          if (AI.length > 0) {
            const II = AI[0],
              LI = new uI.c(cI(II));
            LI.skipBits(16), (0, XI.Dc)(LI), (0, XI.Dc)(LI), LI.skipBits(1), LI.skipBits(1), LI.skipBits(3), LI.skipBits(1), LI.skipBits(1), (0, XI.Dc)(LI), (0, XI.Dc)(LI), (0, XI.Ec)(LI), LI.skipBits(1), LI.skipBits(1), LI.readBits(1) && (0, XI.Dc)(LI), (0, XI.Ec)(LI), (0, XI.Ec)(LI), LI.skipBits(1), LI.skipBits(1), LI.skipBits(1), LI.skipBits(1);
            const eI = LI.readBits(1),
              aI = LI.readBits(1);
            fI = eI || aI ? eI && !aI ? 2 : !eI && aI ? 3 : 0 : 0
          }
          const yI = [...LI.length ? [{
            arrayCompleteness: 1,
            nalUnitType: GI.VPS_NUT,
            nalUnits: LI
          }] : [], ...eI.length ? [{
            arrayCompleteness: 1,
            nalUnitType: GI.SPS_NUT,
            nalUnits: eI
          }] : [], ...AI.length ? [{
            arrayCompleteness: 1,
            nalUnitType: GI.PPS_NUT,
            nalUnits: AI
          }] : [], ...KI.length ? [{
            arrayCompleteness: 1,
            nalUnitType: sI(KI[0][0]),
            nalUnits: KI
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: SI.generalProfileSpace,
            generalTierFlag: SI.generalTierFlag,
            generalProfileIdc: SI.generalProfileIdc,
            generalProfileCompatibilityFlags: SI.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: SI.generalConstraintIndicatorFlags,
            generalLevelIdc: SI.generalLevelIdc,
            minSpatialSegmentationIdc: SI.minSpatialSegmentationIdc,
            parallelismType: fI,
            chromaFormatIdc: SI.chromaFormatIdc,
            bitDepthLumaMinus8: SI.bitDepthLumaMinus8,
            bitDepthChromaMinus8: SI.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: SI.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: SI.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: yI
          }
        } catch (LI) {
          return aI.b._error("Error building HEVC Decoder Configuration Record:", LI), null
        }
      },
      FI = (II, LI) => {
        const eI = II.readBits(2),
          AI = II.readBits(1),
          XI = II.readBits(5);
        let aI = 0;
        for (let uI = 0; uI < 32; uI++) aI = aI << 1 | II.readBits(1);
        const KI = new Uint8Array(6);
        for (let uI = 0; uI < 6; uI++) KI[uI] = II.readBits(8);
        const SI = II.readBits(8),
          fI = [],
          GI = [];
        for (let uI = 0; uI < LI; uI++) fI.push(II.readBits(1)), GI.push(II.readBits(1));
        if (LI > 0)
          for (let uI = LI; uI < 8; uI++) II.skipBits(2);
        for (let uI = 0; uI < LI; uI++) fI[uI] && II.skipBits(88), GI[uI] && II.skipBits(8);
        return {
          general_profile_space: eI,
          general_tier_flag: AI,
          general_profile_idc: XI,
          general_profile_compatibility_flags: aI,
          general_constraint_indicator_flags: KI,
          general_level_idc: SI
        }
      },
      lI = II => {
        for (let LI = 0; LI < 4; LI++)
          for (let eI = 0; eI < (3 === LI ? 2 : 6); eI++) {
            if (II.readBits(1)) {
              const eI = Math.min(64, 1 << 4 + (LI << 1));
              LI > 1 && (0, XI.Ec)(II);
              for (let LI = 0; LI < eI; LI++)(0, XI.Ec)(II)
            } else(0, XI.Dc)(II)
          }
      },
      nI = (II, LI) => {
        const eI = [];
        for (let AI = 0; AI < LI; AI++) eI[AI] = DI(II, AI, LI, eI)
      },
      DI = (II, LI, eI, AI) => {
        let aI = 0,
          KI = 0,
          SI = 0;
        if (0 !== LI && (KI = II.readBits(1)), KI) {
          if (LI === eI) {
            SI = LI - ((0, XI.Dc)(II) + 1)
          } else SI = LI - 1;
          II.readBits(1), (0, XI.Dc)(II);
          const KI = AI[SI] ?? 0;
          for (let LI = 0; LI <= KI; LI++) {
            II.readBits(1) || II.readBits(1)
          }
          aI = AI[SI]
        } else {
          const LI = (0, XI.Dc)(II),
            eI = (0, XI.Dc)(II);
          for (let AI = 0; AI < LI; AI++)(0, XI.Dc)(II), II.readBits(1);
          for (let AI = 0; AI < eI; AI++)(0, XI.Dc)(II), II.readBits(1);
          aI = LI + eI
        }
        return aI
      },
      OI = (II, LI) => {
        let eI = 2,
          AI = 2,
          aI = 2,
          KI = 0,
          SI = 0,
          fI = {
            num: 1,
            den: 1
          };
        if (II.readBits(1)) {
          const LI = II.readBits(8);
          if (255 === LI) fI = {
            num: II.readBits(16),
            den: II.readBits(16)
          };
          else {
            const II = CI[LI];
            II && (fI = II)
          }
        }
        return II.readBits(1) && II.readBits(1), II.readBits(1) && (II.readBits(3), KI = II.readBits(1), II.readBits(1) && (eI = II.readBits(8), AI = II.readBits(8), aI = II.readBits(8))), II.readBits(1) && ((0, XI.Dc)(II), (0, XI.Dc)(II)), II.readBits(1), II.readBits(1), II.readBits(1), II.readBits(1) && ((0, XI.Dc)(II), (0, XI.Dc)(II), (0, XI.Dc)(II), (0, XI.Dc)(II)), II.readBits(1) && (II.readBits(32), II.readBits(32), II.readBits(1) && (0, XI.Dc)(II), II.readBits(1) && MI(II, !0, LI)), II.readBits(1) && (II.readBits(1), II.readBits(1), II.readBits(1), SI = (0, XI.Dc)(II), (0, XI.Dc)(II), (0, XI.Dc)(II), (0, XI.Dc)(II), (0, XI.Dc)(II)), {
          pixelAspectRatio: fI,
          colourPrimaries: eI,
          transferCharacteristics: AI,
          matrixCoefficients: aI,
          fullRangeFlag: KI,
          minSpatialSegmentationIdc: SI
        }
      },
      MI = (II, LI, eI) => {
        let AI = !1,
          aI = !1,
          KI = !1;
        LI && (AI = 1 === II.readBits(1), aI = 1 === II.readBits(1), (AI || aI) && (KI = 1 === II.readBits(1), KI && (II.readBits(8), II.readBits(5), II.readBits(1), II.readBits(5)), II.readBits(4), II.readBits(4), KI && II.readBits(4), II.readBits(5), II.readBits(5), II.readBits(5)));
        for (let SI = 0; SI <= eI; SI++) {
          let LI = !0;
          1 === II.readBits(1) || (LI = 1 === II.readBits(1));
          let eI = !1;
          LI ? (0, XI.Dc)(II) : eI = 1 === II.readBits(1);
          let SI = 1;
          if (!eI) {
            SI = (0, XI.Dc)(II) + 1
          }
          AI && NI(II, SI, KI), aI && NI(II, SI, KI)
        }
      },
      NI = (II, LI, eI) => {
        for (let AI = 0; AI < LI; AI++)(0, XI.Dc)(II), (0, XI.Dc)(II), eI && ((0, XI.Dc)(II), (0, XI.Dc)(II)), II.readBits(1)
      },
      ZI = II => {
        const LI = [];
        LI.push(II.configurationVersion), LI.push((3 & II.generalProfileSpace) << 6 | (1 & II.generalTierFlag) << 5 | 31 & II.generalProfileIdc), LI.push(II.generalProfileCompatibilityFlags >>> 24 & 255), LI.push(II.generalProfileCompatibilityFlags >>> 16 & 255), LI.push(II.generalProfileCompatibilityFlags >>> 8 & 255), LI.push(255 & II.generalProfileCompatibilityFlags), LI.push(...II.generalConstraintIndicatorFlags), LI.push(255 & II.generalLevelIdc), LI.push(240 | II.minSpatialSegmentationIdc >> 8 & 15), LI.push(255 & II.minSpatialSegmentationIdc), LI.push(252 | 3 & II.parallelismType), LI.push(252 | 3 & II.chromaFormatIdc), LI.push(248 | 7 & II.bitDepthLumaMinus8), LI.push(248 | 7 & II.bitDepthChromaMinus8), LI.push(II.avgFrameRate >> 8 & 255), LI.push(255 & II.avgFrameRate), LI.push((3 & II.constantFrameRate) << 6 | (7 & II.numTemporalLayers) << 3 | (1 & II.temporalIdNested) << 2 | 3 & II.lengthSizeMinusOne), LI.push(255 & II.arrays.length);
        for (const eI of II.arrays) {
          LI.push((1 & eI.arrayCompleteness) << 7 | 63 & eI.nalUnitType), LI.push(eI.nalUnits.length >> 8 & 255), LI.push(255 & eI.nalUnits.length);
          for (const II of eI.nalUnits) {
            LI.push(II.length >> 8 & 255), LI.push(255 & II.length);
            for (let eI = 0; eI < II.length; eI++) LI.push(II[eI])
          }
        }
        return new Uint8Array(LI)
      },
      jI = II => {
        try {
          const LI = (0, XI.jd)(II);
          let eI = 0;
          const AI = LI.getUint8(eI++),
            aI = LI.getUint8(eI++),
            KI = aI >> 6 & 3,
            SI = aI >> 5 & 1,
            fI = 31 & aI,
            GI = LI.getUint32(eI, !1);
          eI += 4;
          const uI = II.subarray(eI, eI + 6);
          eI += 6;
          const yI = LI.getUint8(eI++),
            TI = (15 & LI.getUint8(eI++)) << 8 | LI.getUint8(eI++),
            HI = 3 & LI.getUint8(eI++),
            vI = 3 & LI.getUint8(eI++),
            cI = 7 & LI.getUint8(eI++),
            JI = 7 & LI.getUint8(eI++),
            BI = LI.getUint16(eI, !1);
          eI += 2;
          const hI = LI.getUint8(eI++),
            pI = hI >> 6 & 3,
            zI = hI >> 3 & 7,
            dI = hI >> 2 & 1,
            CI = 3 & hI,
            wI = LI.getUint8(eI++),
            mI = [];
          for (let XI = 0; XI < wI; XI++) {
            const AI = LI.getUint8(eI++),
              XI = AI >> 7 & 1,
              aI = 63 & AI,
              KI = LI.getUint16(eI, !1);
            eI += 2;
            const SI = [];
            for (let fI = 0; fI < KI; fI++) {
              const AI = LI.getUint16(eI, !1);
              eI += 2, SI.push(II.subarray(eI, eI + AI)), eI += AI
            }
            mI.push({
              arrayCompleteness: XI,
              nalUnitType: aI,
              nalUnits: SI
            })
          }
          return {
            configurationVersion: AI,
            generalProfileSpace: KI,
            generalTierFlag: SI,
            generalProfileIdc: fI,
            generalProfileCompatibilityFlags: GI,
            generalConstraintIndicatorFlags: uI,
            generalLevelIdc: yI,
            minSpatialSegmentationIdc: TI,
            parallelismType: HI,
            chromaFormatIdc: vI,
            bitDepthLumaMinus8: cI,
            bitDepthChromaMinus8: JI,
            avgFrameRate: BI,
            constantFrameRate: pI,
            numTemporalLayers: zI,
            temporalIdNested: dI,
            lengthSizeMinusOne: CI,
            arrays: mI
          }
        } catch (LI) {
          return aI.b._error("Error deserializing HEVC Decoder Configuration Record:", LI), null
        }
      };
    var QI;
    ! function(II) {
      II[II.audAllowed = 0] = "audAllowed", II[II.beforeFirstVcl = 1] = "beforeFirstVcl", II[II.afterFirstVcl = 2] = "afterFirstVcl", II[II.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", II[II.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(QI || (QI = {}));
    const iI = {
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
      VI = II => {
        const LI = new uI.c(II);
        if (2 !== LI.readBits(2)) return null;
        const eI = LI.readBits(1),
          aI = (LI.readBits(1) << 1) + eI;
        3 === aI && LI.skipBits(1);
        if (1 === LI.readBits(1)) return null;
        if (0 !== LI.readBits(1)) return null;
        LI.skipBits(2);
        if (4817730 !== LI.readBits(24)) return null;
        let KI = 8;
        if (aI >= 2) {
          KI = LI.readBits(1) ? 12 : 10
        }
        const SI = LI.readBits(3);
        let fI = 0,
          GI = 0;
        if (7 !== SI) {
          if (GI = LI.readBits(1), 1 === aI || 3 === aI) {
            const II = LI.readBits(1),
              eI = LI.readBits(1);
            fI = II || eI ? II && !eI ? 2 : 1 : 3, LI.skipBits(1)
          } else fI = 1
        } else fI = 3, GI = 1;
        const yI = (LI.readBits(16) + 1) * (LI.readBits(16) + 1);
        let TI = (0, XI.cc)(AI.r).level;
        for (const XI of AI.r)
          if (yI <= XI.maxPictureSize) {
            TI = XI.level;
            break
          } const HI = iI[SI];
        return {
          profile: aI,
          level: TI,
          bitDepth: KI,
          chromaSubsampling: fI,
          videoFullRangeFlag: GI,
          colourPrimaries: HI?.colourPrimaries ?? 2,
          transferCharacteristics: HI?.transferCharacteristics ?? 2,
          matrixCoefficients: HI?.matrixCoefficients ?? 2
        }
      },
      EI = function*(II) {
        const LI = new uI.c(II),
          eI = () => {
            let II = 0;
            for (let eI = 0; eI < 8; eI++) {
              const AI = LI.readAlignedByte();
              if (II += (127 & AI) * 2 ** (7 * eI), !(128 & AI)) break;
              if (7 === eI && 128 & AI) return null
            }
            return II > 2 ** 32 - 1 ? null : II
          };
        for (; LI.getBitsLeft() >= 8;) {
          LI.skipBits(1);
          const AI = LI.readBits(4),
            aI = LI.readBits(1),
            KI = LI.readBits(1);
          let SI;
          if (LI.skipBits(1), aI && LI.skipBits(8), KI) {
            const II = eI();
            if (null === II) return;
            SI = II
          } else SI = Math.floor(LI.getBitsLeft() / 8);
          (0, XI.H)(LI.pos % 8 === 0), yield {
            type: AI,
            data: II.subarray(LI.pos / 8, LI.pos / 8 + SI)
          }, LI.skipBits(8 * SI)
        }
      },
      xI = II => {
        for (const {
            type: LI,
            data: eI
          }
          of EI(II)) {
          if (1 !== LI) continue;
          const II = new uI.c(eI),
            AI = II.readBits(3),
            XI = (II.readBits(1), II.readBits(1));
          let aI = 0,
            KI = 0,
            SI = 0;
          if (XI) aI = II.readBits(5);
          else {
            let LI = 0;
            if (II.readBits(1)) {
              II.skipBits(32), II.skipBits(32);
              if (II.readBits(1)) {
                let LI = 0;
                for (; LI < 32 && !II.readBits(1);) LI++;
                LI < 32 && II.skipBits(LI)
              }
              LI = II.readBits(1), LI && (SI = II.readBits(5), II.skipBits(32), II.skipBits(5), II.skipBits(5))
            }
            const eI = II.readBits(1),
              AI = II.readBits(5);
            for (let XI = 0; XI <= AI; XI++) {
              II.skipBits(12);
              const AI = II.readBits(5);
              if (0 === XI && (aI = AI), AI > 7) {
                const LI = II.readBits(1);
                0 === XI && (KI = LI)
              }
              if (LI) {
                if (II.readBits(1)) {
                  const LI = SI + 1;
                  II.skipBits(LI), II.skipBits(LI), II.skipBits(1)
                }
              }
              if (eI) {
                II.readBits(1) && II.skipBits(4)
              }
            }
          }
          const fI = II.readBits(4),
            GI = II.readBits(4),
            yI = fI + 1;
          II.skipBits(yI);
          const TI = GI + 1;
          II.skipBits(TI);
          let HI = 0;
          if (HI = XI ? 0 : II.readBits(1), HI && (II.skipBits(4), II.skipBits(3)), II.skipBits(1), II.skipBits(1), II.skipBits(1), !XI) {
            II.skipBits(1), II.skipBits(1), II.skipBits(1), II.skipBits(1);
            const LI = II.readBits(1);
            LI && (II.skipBits(1), II.skipBits(1));
            let eI = 0;
            if (eI = II.readBits(1) ? 2 : II.readBits(1), eI > 0) {
              II.readBits(1) || II.skipBits(1)
            }
            LI && II.skipBits(3)
          }
          II.skipBits(1), II.skipBits(1), II.skipBits(1);
          const vI = II.readBits(1);
          let cI = 8;
          if (2 === AI && vI) {
            cI = II.readBits(1) ? 12 : 10
          } else AI <= 2 && (cI = vI ? 10 : 8);
          let JI = 0;
          1 !== AI && (JI = II.readBits(1));
          let BI = 2,
            hI = 2,
            pI = 2;
          II.readBits(1) && (BI = II.readBits(8), hI = II.readBits(8), pI = II.readBits(8));
          let zI = 0,
            dI = 1,
            CI = 1,
            wI = 0;
          return JI ? zI = II.readBits(1) : 1 === BI && 13 === hI && 0 === pI ? (zI = 1, dI = 0, CI = 0) : (zI = II.readBits(1), 0 === AI ? (dI = 1, CI = 1) : 1 === AI ? (dI = 0, CI = 0) : 12 === cI ? (dI = II.readBits(1), CI = dI ? II.readBits(1) : 0) : (dI = 1, CI = 0), dI && CI && (wI = II.readBits(2))), {
            profile: AI,
            level: aI,
            tier: KI,
            bitDepth: cI,
            monochrome: JI,
            chromaSubsamplingX: dI,
            chromaSubsamplingY: CI,
            chromaSamplePosition: wI,
            videoFullRangeFlag: zI,
            colourPrimaries: BI,
            transferCharacteristics: hI,
            matrixCoefficients: pI
          }
        }
        return null
      },
      YI = II => 2 !== II.colourPrimaries || 2 !== II.transferCharacteristics || 2 !== II.matrixCoefficients,
      rI = II => {
        const LI = (0, XI.jd)(II),
          eI = LI.getUint8(9),
          AI = LI.getUint16(10, !0),
          aI = LI.getUint32(12, !0),
          KI = LI.getInt16(16, !0),
          SI = LI.getUint8(18);
        let fI = null;
        return SI && (fI = II.subarray(19, 21 + eI)), {
          outputChannelCount: eI,
          preSkip: AI,
          inputSampleRate: aI,
          outputGain: KI,
          channelMappingFamily: SI,
          channelMappingTable: fI
        }
      },
      RI = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      qI = II => {
        const LI = II[0] >> 3,
          eI = 3 & II[0];
        let AI;
        return AI = 0 === eI ? 1 : 1 === eI || 2 === eI ? 2 : 63 & II[1], {
          durationInSamples: RI[LI] * AI
        }
      },
      tI = II => {
        if (II.length < 7) throw new Error("Setup header is too short.");
        if (5 !== II[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...II.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const LI = II.length,
          eI = new Uint8Array(LI);
        for (let uI = 0; uI < LI; uI++) eI[uI] = II[LI - 1 - uI];
        const AI = new uI.c(eI);
        let XI = 0;
        for (; AI.getBitsLeft() > 97;)
          if (1 === AI.readBits(1)) {
            XI = AI.pos;
            break
          } if (0 === XI) throw new Error("Invalid Setup header: framing bit not found.");
        let aI = 0,
          KI = !1,
          SI = 0;
        for (; AI.getBitsLeft() >= 97;) {
          const II = AI.pos,
            LI = AI.readBits(8),
            eI = AI.readBits(16),
            XI = AI.readBits(16);
          if (LI > 63 || 0 !== eI || 0 !== XI) {
            AI.pos = II;
            break
          }
          if (AI.skipBits(1), aI++, aI > 64) break;
          AI.clone().readBits(6) + 1 === aI && (KI = !0, SI = aI)
        }
        if (!KI) throw new Error("Invalid Setup header: mode header not found.");
        if (SI > 63) throw new Error(`Unsupported mode count: ${SI}.`);
        const fI = SI;
        AI.pos = 0, AI.skipBits(XI);
        const GI = Array(fI).fill(0);
        for (let uI = fI - 1; uI >= 0; uI--) AI.skipBits(40), GI[uI] = AI.readBits(1);
        return {
          modeBlockflags: GI
        }
      },
      gI = (II, LI, eI) => {
        switch (II) {
          case "avc":
            for (const II of ((II, LI) => {
                if (LI.description) {
                  const eI = 3 & (0, XI.nd)(LI.description)[4];
                  return HI(II, eI + 1)
                }
                return TI(II)
              })(eI, LI)) {
              const LI = eI[II.offset],
                AI = vI(LI);
              if (AI >= fI.NON_IDR_SLICE && AI <= fI.SLICE_DPC) return "delta";
              if (AI === fI.IDR) return "key";
              if (AI === fI.SEI && !(0, XI.vb)()) {
                const LI = eI.subarray(II.offset, II.offset + II.length),
                  AI = cI(LI);
                let aI = 1;
                do {
                  let II = 0;
                  for (;;) {
                    const LI = AI[aI++];
                    if (void 0 === LI) break;
                    if (II += LI, LI < 255) break
                  }
                  let LI = 0;
                  for (;;) {
                    const II = AI[aI++];
                    if (void 0 === II) break;
                    if (LI += II, II < 255) break
                  }
                  if (II === 6) {
                    const II = new uI.c(AI);
                    II.pos = 8 * aI;
                    const LI = (0, XI.Dc)(II),
                      eI = II.readBits(1);
                    if (0 === LI && 1 === eI) return "key"
                  }
                  aI += LI
                } while (aI < AI.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const II of UI(eI, LI)) {
              const LI = sI(eI[II.offset]);
              if (LI < GI.BLA_W_LP) return "delta";
              if (LI <= GI.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & eI[0]) ? "key" : "delta";
          case "vp9": {
            const II = new uI.c(eI);
            if (2 !== II.readBits(2)) return null;
            const LI = II.readBits(1);
            3 === (II.readBits(1) << 1) + LI && II.skipBits(1);
            if (II.readBits(1)) return null;
            return 0 === II.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let II = !1;
            for (const {
                type: LI,
                data: AI
              }
              of EI(eI))
              if (1 === LI) {
                const LI = new uI.c(AI);
                LI.skipBits(4), II = !!LI.readBits(1)
              } else if (3 === LI || 6 === LI || 7 === LI) {
              if (II) return "key";
              const LI = new uI.c(AI);
              if (LI.readBits(1)) return null;
              return 0 === LI.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, XI.G)(II), (0, XI.H)(!1)
        }
      };
    var PI;
    ! function(II) {
      II[II.STREAMINFO = 0] = "STREAMINFO", II[II.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", II[II.PICTURE = 6] = "PICTURE"
    }(PI || (PI = {}));
    const bI = (II, LI, eI) => {
        const AI = [II],
          aI = XI.dd.encode(yI.c);
        let KI = new Uint8Array(4 + aI.length),
          SI = new DataView(KI.buffer);
        SI.setUint32(0, aI.length, !0), KI.set(aI, 4), AI.push(KI);
        const fI = [],
          GI = (II, LI) => {
            const eI = `${II}=${LI}`,
              aI = XI.dd.encode(eI);
            KI = new Uint8Array(4 + aI.length), SI = new DataView(KI.buffer), SI.setUint32(0, aI.length, !0), KI.set(aI, 4), AI.push(KI), fI.push(II)
          };
        for (const {
            key: yI,
            value: cI
          }
          of(0, XI._b)(LI)) switch (yI) {
          case "title":
            GI("TITLE", cI);
            break;
          case "description":
            GI("DESCRIPTION", cI);
            break;
          case "artist":
            GI("ARTIST", cI);
            break;
          case "album":
            GI("ALBUM", cI);
            break;
          case "albumArtist":
            GI("ALBUMARTIST", cI);
            break;
          case "genre":
            GI("GENRE", cI);
            break;
          case "date":
            GI("DATE", cI.toISOString().slice(0, 10));
            break;
          case "comment":
            GI("COMMENT", cI);
            break;
          case "lyrics":
            GI("LYRICS", cI);
            break;
          case "trackNumber":
            GI("TRACKNUMBER", cI.toString());
            break;
          case "tracksTotal":
            GI("TRACKTOTAL", cI.toString());
            break;
          case "discNumber":
            GI("DISCNUMBER", cI.toString());
            break;
          case "discsTotal":
            GI("DISCTOTAL", cI.toString());
            break;
          case "beatsPerMinute":
            GI("BPM", cI.toString());
            break;
          case "images":
            if (!eI) break;
            for (const II of cI) {
              const LI = "coverFront" === II.kind ? 3 : "coverBack" === II.kind ? 4 : 0,
                eI = new Uint8Array(II.mimeType.length);
              for (let XI = 0; XI < II.mimeType.length; XI++) eI[XI] = II.mimeType.charCodeAt(XI);
              const AI = XI.dd.encode(II.description ?? ""),
                aI = new Uint8Array(8 + eI.length + 4 + AI.length + 16 + 4 + II.data.length),
                KI = (0, XI.jd)(aI);
              KI.setUint32(0, LI, !1), KI.setUint32(4, eI.length, !1), aI.set(eI, 8), KI.setUint32(8 + eI.length, AI.length, !1), aI.set(AI, 12 + eI.length), KI.setUint32(28 + eI.length + AI.length, II.data.length, !1), aI.set(II.data, 32 + eI.length + AI.length);
              GI("METADATA_BLOCK_PICTURE", (0, XI.M)(aI))
            }
            break;
          case "raw":
            break;
          default:
            (0, XI.G)(yI)
        }
        if (LI.raw)
          for (const XI in LI.raw) {
            const II = LI.raw[XI] ?? LI.raw[XI.toLowerCase()];
            if ("vendor" !== XI && null != II && !fI.includes(XI))
              if ("string" === typeof II) GI(XI, II);
              else if (Array.isArray(II)) {
              if (II.every((II => "string" === typeof II)))
                for (const LI of II) GI(XI, LI)
            }
          }
        const uI = new Uint8Array(4);
        (0, XI.jd)(uI).setUint32(0, fI.length, !0), AI.splice(2, 0, uI);
        const TI = AI.reduce(((II, LI) => II + LI.length), 0),
          HI = new Uint8Array(TI);
        let vI = 0;
        for (const XI of AI) HI.set(XI, vI), vI += XI.length;
        return HI
      },
      kI = II => {
        if (II.length < 7) return null;
        if (11 !== II[0] || 119 !== II[1]) return null;
        const LI = new uI.c(II);
        LI.skipBits(16), LI.skipBits(16);
        const eI = LI.readBits(2);
        if (3 === eI) return null;
        const AI = LI.readBits(6),
          XI = LI.readBits(5);
        if (XI > 8) return null;
        const aI = LI.readBits(3),
          KI = LI.readBits(3);
        0 !== (1 & KI) && 1 !== KI && LI.skipBits(2), 0 !== (4 & KI) && LI.skipBits(2), 2 === KI && LI.skipBits(2);
        return {
          fscod: eI,
          bsid: XI,
          bsmod: aI,
          acmod: KI,
          lfeon: LI.readBits(1),
          bitRateCode: Math.floor(AI / 2)
        }
      },
      oI = new Uint8Array([5, 4, 65, 67, 45, 51]),
      IL = new Uint8Array([5, 4, 69, 65, 67, 51]),
      LL = [1, 2, 3, 6],
      eL = II => {
        if (II.length < 6) return null;
        if (11 !== II[0] || 119 !== II[1]) return null;
        const LI = new uI.c(II);
        LI.skipBits(16);
        const eI = LI.readBits(2);
        if (LI.skipBits(3), 0 !== eI && 2 !== eI) return null;
        const AI = LI.readBits(11),
          XI = LI.readBits(2);
        let aI, fI = 0;
        3 === XI ? (fI = LI.readBits(2), aI = 3) : aI = LI.readBits(2);
        const GI = LI.readBits(3),
          yI = LI.readBits(1),
          TI = LI.readBits(5);
        if (TI < 11 || TI > 16) return null;
        const HI = LL[aI];
        let vI;
        vI = XI < 3 ? KI[XI] / 1e3 : SI[fI] / 1e3;
        return {
          dataRate: Math.round((AI + 1) * vI / (16 * HI)),
          substreams: [{
            fscod: XI,
            fscod2: fI,
            bsid: TI,
            bsmod: 0,
            acmod: GI,
            lfeon: yI,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      AL = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      XL = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      aL = [16, 16, 20, 20, 0, 24, 24, 0],
      KL = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      SL = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      fL = [32e3, 44100, 48e3, 0],
      GL = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      uL = [512, 1024, 2048, 4096],
      yL = II => {
        const LI = TL(II),
          eI = (0, XI.jd)(II);
        let AI = LI ? 4 * Math.ceil(LI.frameSize / 4) : 0,
          aI = null;
        for (; AI + 4 <= II.length && 1683496997 === eI.getUint32(AI);) {
          const LI = HL(II.subarray(AI));
          if (!LI) break;
          aI ??= LI, AI += LI.frameSize
        }
        if (LI) return {
          frameSize: aI ? AI : LI.frameSize,
          sampleRate: LI.sampleRate,
          numberOfChannels: LI.numberOfChannels,
          sampleCount: LI.sampleCount,
          channelLayout: LI.channelLayout,
          pcmResolution: LI.pcmResolution,
          bitRate: LI.bitRate,
          core: LI,
          hasExtensions: null !== aI
        };
        if (!aI?.asset) return null;
        const {
          asset: KI
        } = aI;
        return {
          frameSize: AI,
          sampleRate: KI.sampleRate,
          numberOfChannels: KI.numberOfChannels,
          sampleCount: KI.sampleCount,
          channelLayout: KI.channelLayout,
          pcmResolution: KI.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      TL = II => {
        if (II.length < 18) return null;
        if (127 !== II[0] || 254 !== II[1] || 128 !== II[2] || 1 !== II[3]) return null;
        const LI = new uI.c(II);
        if (LI.skipBits(32), LI.skipBits(1), 31 !== LI.readBits(5)) return null;
        const eI = LI.readBits(1),
          AI = LI.readBits(7) + 1;
        if (AI % 8 !== 0) return null;
        const XI = LI.readBits(14) + 1;
        if (XI < 96) return null;
        const aI = LI.readBits(6);
        if (aI >= KL.length) return null;
        const KI = AL[LI.readBits(4)];
        if (0 === KI) return null;
        const SI = XL[LI.readBits(5)];
        if (0 !== LI.readBits(1)) return null;
        LI.skipBits(4), LI.skipBits(5);
        const fI = LI.readBits(2);
        if (3 === fI) return null;
        LI.skipBits(1), eI && LI.skipBits(16), LI.skipBits(7);
        const GI = aL[LI.readBits(3)];
        if (0 === GI) return null;
        const yI = 0 !== fI;
        return {
          frameSize: XI,
          sampleRate: KI,
          numberOfChannels: KL[aI] + (yI ? 1 : 0),
          sampleCount: 32 * AI,
          channelLayout: SL[aI] | (yI ? 8 : 0),
          amode: aI,
          lfePresent: yI,
          bitRate: SI,
          pcmResolution: GI
        }
      },
      HL = II => {
        if (II.length < 10) return null;
        if (100 !== II[0] || 88 !== II[1] || 32 !== II[2] || 37 !== II[3]) return null;
        const LI = new uI.c(II);
        LI.skipBits(32), LI.skipBits(8);
        const eI = LI.readBits(2),
          AI = LI.readBits(1),
          aI = 8 + 4 * AI,
          KI = 16 + 4 * AI;
        LI.skipBits(aI);
        const SI = LI.readBits(KI) + 1,
          fI = {
            frameSize: SI,
            asset: null
          };
        if (!LI.readBits(1)) return fI;
        const GI = fL[LI.readBits(2)],
          yI = 512 * (LI.readBits(3) + 1);
        LI.readBits(1) && LI.skipBits(36);
        const TI = LI.readBits(3) + 1,
          HI = LI.readBits(3) + 1,
          vI = [];
        for (let XI = 0; XI < TI; XI++) vI.push(LI.readBits(eI + 1));
        for (const uI of vI) LI.skipBits(8 * (0, XI.zc)(uI));
        if (LI.readBits(1)) {
          LI.skipBits(2);
          const II = LI.readBits(2) + 1 << 2,
            eI = LI.readBits(2) + 1;
          LI.skipBits(eI * II)
        }
        for (let XI = 0; XI < HI; XI++) LI.skipBits(KI);
        LI.skipBits(9), LI.skipBits(3), LI.readBits(1) && LI.skipBits(4), LI.readBits(1) && LI.skipBits(24), LI.readBits(1) && LI.skipBits(8 * (LI.readBits(10) + 1));
        const cI = LI.readBits(5) + 1,
          JI = GL[LI.readBits(4)],
          BI = LI.readBits(8) + 1;
        let hI = 0;
        if (LI.readBits(1) && (BI > 2 && LI.skipBits(1), BI > 6 && LI.skipBits(1), LI.readBits(1))) {
          const II = LI.readBits(2) + 1 << 2;
          hI = LI.readBits(II)
        }
        return 0 === GI || LI.getBitsLeft() < 0 ? fI : {
          frameSize: SI,
          asset: {
            sampleRate: JI,
            numberOfChannels: BI,
            sampleCount: Math.round(yI * JI / GI),
            channelLayout: hI,
            pcmResolution: cI
          }
        }
      },
      vL = II => {
        const LI = new Uint8Array(20),
          eI = (0, XI.jd)(LI);
        eI.setUint32(0, II.sampleRate), eI.setUint32(4, II.bitRate), eI.setUint32(8, II.bitRate), LI[12] = II.pcmResolution;
        const AI = II.core && !II.hasExtensions ? 1 : 0,
          aI = new uI.c(LI);
        return aI.seekToByte(13), aI.writeBits(2, Math.max(uL.indexOf(II.sampleCount), 0)), aI.writeBits(5, AI), aI.writeBits(1, II.core?.lfePresent ? 1 : 0), aI.writeBits(6, II.core?.amode ?? 0), aI.writeBits(14, II.core ? II.core.frameSize - 1 : 0), aI.writeBits(1, 0), aI.writeBits(3, 0), aI.writeBits(16, II.channelLayout), aI.writeBits(1, 0), aI.writeBits(1, 0), aI.writeBits(1, 0), aI.writeBits(5, 0), LI
      }
  },
  42919: (II, LI, eI) => {
    eI.d(LI, {
      B: () => zI,
      C: () => lI,
      D: () => FI,
      G: () => WI,
      H: () => sI,
      I: () => QI,
      L: () => iI,
      M: () => ZI,
      b: () => fI,
      d: () => uI,
      e: () => SI,
      g: () => mI,
      j: () => KI,
      m: () => GI,
      n: () => aI,
      r: () => TI,
      t: () => wI,
      u: () => pI,
      x: () => CI,
      z: () => dI
    });
    var AI = eI(42922),
      XI = eI(42890);
    const aI = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      KI = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      SI = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      fI = [...SI, ...KI],
      GI = ["webvtt"],
      uI = [{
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
      yI = [{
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
      TI = [{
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
      HI = [{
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
      vI = ".01.01.01.01.00",
      cI = ".0.110.01.01.01.0",
      JI = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      BI = ["dtsc", "dtsh", "dtsl", "dtse"],
      hI = [{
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
      pI = (II, LI, eI, AI, aI) => {
        if ("avc" === II) {
          const II = 100,
            aI = Math.ceil(LI / 16) * Math.ceil(eI / 16),
            KI = uI.find((II => aI <= II.maxMacroblocks && AI <= II.maxBitrate)) ?? (0, XI.cc)(uI),
            SI = KI ? KI.level : 0;
          return `avc1.${II.toString(16).padStart(2,"0")}${"00"}${SI.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === II) {
          const II = "",
            aI = 1,
            KI = "6",
            SI = LI * eI,
            fI = yI.find((II => SI <= II.maxPictureSize && AI <= II.maxBitrate)) ?? (0, XI.cc)(yI),
            GI = "B0";
          return `hev1.${II}${aI}.${KI}.${fI.tier}${fI.level}.${GI}`
        }
        if ("vp8" === II) return "vp8";
        if ("vp9" === II) {
          const II = LI * eI,
            aI = "08";
          return `vp09.${"00"}.${(TI.find((LI=>II<=LI.maxPictureSize&&AI<=LI.maxBitrate))??(0,XI.cc)(TI)).level.toString().padStart(2,"0")}.${aI}`
        }
        if ("av1" === II) {
          const II = 0,
            aI = LI * eI,
            KI = HI.find((II => aI <= II.maxPictureSize && AI <= II.maxBitrate)) ?? (0, XI.cc)(HI),
            SI = "08";
          return `av01.${II}.${KI.level.toString().padStart(2,"0")}${KI.tier}.${SI}`
        }
        if ("prores" === II) {
          const II = 2073600,
            XI = Math.pow(LI * eI / II, .95),
            KI = hI.filter((II => II.alpha === aI));
          let SI = KI[0].fourCc,
            fI = 1 / 0;
          for (const {
              fourCc: LI,
              bitrate: eI
            }
            of KI) {
            const II = Math.abs(eI * XI - AI);
            II < fI && (fI = II, SI = LI)
          }
          return SI
        }
        throw (0, XI.G)(II), new TypeError(`Unhandled codec '${String(II)}'.`)
      },
      zI = II => {
        const LI = II.split(".");
        return [1, 1, Number(LI[1]), 2, 1, Number(LI[2]), 3, 1, Number(LI[3]), 4, 1, LI[4] ? Number(LI[4]) : 1]
      },
      dI = II => {
        const LI = II.split("."),
          eI = Number(LI[1]),
          AI = LI[2],
          XI = (eI << 5) + Number(AI.slice(0, -1)),
          aI = "H" === AI.slice(-1) ? 1 : 0,
          KI = Number(LI[3]);
        return [129, XI, (aI << 7) + ((8 === KI ? 0 : 1) << 6) + ((12 === KI ? 1 : 0) << 5) + ((LI[4] ? Number(LI[4]) : 0) << 4) + ((LI[5] ? Number(LI[5][0]) : 1) << 3) + ((LI[5] ? Number(LI[5][1]) : 1) << 2) + (LI[5] ? Number(LI[5][2]) : 0), 0]
      },
      CI = II => {
        const {
          codec: LI,
          codecDescription: eI,
          colorSpace: aI,
          avcCodecInfo: KI,
          hevcCodecInfo: SI,
          vp9CodecInfo: fI,
          av1CodecInfo: GI,
          proresFormat: uI
        } = II;
        if ("avc" === LI) {
          if ((0, XI.H)(null !== II.avcType), KI) {
            const LI = new Uint8Array([KI.avcProfileIndication, KI.profileCompatibility, KI.avcLevelIndication]);
            return `avc${II.avcType}.${(0,XI.P)(LI)}`
          }
          if (!eI || eI.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${II.avcType}.${(0,XI.P)(eI.subarray(1,4))}`
        }
        if ("hevc" === LI) {
          let II, LI, AI, aI, KI, fI;
          if (SI) II = SI.generalProfileSpace, LI = SI.generalProfileIdc, AI = (0, XI.Fc)(SI.generalProfileCompatibilityFlags), aI = SI.generalTierFlag, KI = SI.generalLevelIdc, fI = [...SI.generalConstraintIndicatorFlags];
          else {
            if (!eI || eI.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const SI = (0, XI.jd)(eI),
              GI = SI.getUint8(1);
            II = GI >> 6 & 3, LI = 31 & GI, AI = (0, XI.Fc)(SI.getUint32(2)), aI = GI >> 5 & 1, KI = SI.getUint8(12), fI = [];
            for (let II = 0; II < 6; II++) fI.push(SI.getUint8(6 + II))
          }
          let GI = "hev1.";
          for (GI += ["", "A", "B", "C"][II] + LI, GI += ".", GI += AI.toString(16).toUpperCase(), GI += ".", GI += 0 === aI ? "L" : "H", GI += KI; fI.length > 0 && 0 === fI[fI.length - 1];) fI.pop();
          return fI.length > 0 && (GI += ".", GI += fI.map((II => II.toString(16).toUpperCase())).join(".")), GI
        }
        if ("vp8" === LI) return "vp8";
        if ("vp9" === LI) {
          if (!fI) {
            const LI = II.width * II.height;
            let eI = (0, XI.cc)(TI).level;
            for (const II of TI)
              if (LI <= II.maxPictureSize) {
                eI = II.level;
                break
              } return `vp09.00.${eI.toString().padStart(2,"0")}.08`
          }
          let LI = `vp09.${fI.profile.toString().padStart(2,"0")}.${fI.level.toString().padStart(2,"0")}.${fI.bitDepth.toString().padStart(2,"0")}.${fI.chromaSubsampling.toString().padStart(2,"0")}`;
          return LI += `.${fI.colourPrimaries.toString().padStart(2,"0")}.${fI.transferCharacteristics.toString().padStart(2,"0")}.${fI.matrixCoefficients.toString().padStart(2,"0")}.${fI.videoFullRangeFlag.toString().padStart(2,"0")}`, LI.endsWith(vI) && (LI = LI.slice(0, -15)), LI
        }
        if ("av1" === LI) {
          if (!GI) {
            const LI = II.width * II.height;
            let eI = (0, XI.cc)(TI).level;
            for (const II of TI)
              if (LI <= II.maxPictureSize) {
                eI = II.level;
                break
              } return `av01.0.${eI.toString().padStart(2,"0")}M.08`
          }
          const LI = GI.profile,
            eI = GI.level.toString().padStart(2, "0"),
            KI = GI.tier ? "H" : "M",
            SI = GI.bitDepth.toString().padStart(2, "0"),
            fI = GI.monochrome ? "1" : "0",
            uI = 100 * GI.chromaSubsamplingX + 10 * GI.chromaSubsamplingY + 1 * (GI.chromaSubsamplingX && GI.chromaSubsamplingY ? GI.chromaSamplePosition : 0);
          let yI, HI, vI, JI;
          (0, AI.n)(GI) ? (yI = GI.colourPrimaries, HI = GI.transferCharacteristics, vI = GI.matrixCoefficients, JI = GI.videoFullRangeFlag) : (yI = aI?.primaries ? XI.f[aI.primaries] : 1, HI = aI?.transfer ? XI.w[aI.transfer] : 1, vI = aI?.matrix ? XI.n[aI.matrix] : 1, JI = aI?.fullRange ? 1 : 0);
          let BI = `av01.${LI}.${eI}${KI}.${SI}`;
          return BI += `.${fI}.${uI.toString().padStart(3,"0")}`, BI += `.${yI.toString().padStart(2,"0")}`, BI += `.${HI.toString().padStart(2,"0")}`, BI += `.${vI.toString().padStart(2,"0")}`, BI += `.${JI}`, BI.endsWith(cI) && (BI = BI.slice(0, -17)), BI
        }
        if ("prores" === LI) return uI ?? "apch";
        throw null !== LI && (0, XI.G)(LI), new TypeError(`Unhandled codec '${LI}'.`)
      },
      wI = (II, LI, eI) => {
        if ("aac" === II) return LI >= 2 && eI <= 24e3 ? "mp4a.40.29" : eI <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === II) return "mp3";
        if ("opus" === II) return "opus";
        if ("vorbis" === II) return "vorbis";
        if ("flac" === II) return "flac";
        if ("ac3" === II) return "ac-3";
        if ("eac3" === II) return "ec-3";
        if ("dts" === II) return "dtsc";
        if (KI.includes(II)) return II;
        throw new TypeError(`Unhandled codec '${II}'.`)
      },
      mI = 48e3,
      UI = /^pcm-([usf])(\d+)(be)?$/,
      sI = II => {
        if ((0, XI.H)(KI.includes(II)), "ulaw" === II) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === II) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const LI = UI.exec(II);
        let eI;
        (0, XI.H)(LI), eI = "u" === LI[1] ? "unsigned" : "s" === LI[1] ? "signed" : "float";
        return {
          dataType: eI,
          sampleSize: Number(LI[2]) / 8,
          littleEndian: "be" !== LI[3],
          silentValue: "pcm-u8" === II ? 128 : 0
        }
      },
      WI = II => II.startsWith("avc1") || II.startsWith("avc3") ? "avc" : II.startsWith("hev1") || II.startsWith("hvc1") ? "hevc" : "vp8" === II ? "vp8" : II.startsWith("vp09") ? "vp9" : II.startsWith("av01") ? "av1" : JI.includes(II) ? "prores" : "mp3" === II || "mp4a.69" === II || "mp4a.6B" === II || "mp4a.6b" === II || "mp4a.40.34" === II ? "mp3" : II.startsWith("mp4a.40.") || "mp4a.67" === II ? "aac" : "opus" === II || "Opus" === II ? "opus" : "vorbis" === II ? "vorbis" : "flac" === II ? "flac" : "ac-3" === II || "ac3" === II ? "ac3" : "ec-3" === II || "eac3" === II ? "eac3" : BI.includes(II) ? "dts" : "ulaw" === II ? "ulaw" : "alaw" === II ? "alaw" : UI.test(II) ? II : "webvtt" === II ? "webvtt" : null,
      FI = II => "avc" === II ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === II ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      lI = II => "aac" === II ? {
        aac: {
          format: "aac"
        }
      } : "opus" === II ? {
        opus: {
          format: "opus"
        }
      } : {},
      nI = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...JI],
      DI = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      OI = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      MI = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      NI = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      ZI = (II, LI) => {
        if (!II) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof II) throw new TypeError("Video chunk metadata must be an object.");
        if (!II.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof II.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof II.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!nI.some((LI => II.decoderConfig.codec.startsWith(LI)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(II.decoderConfig.codedWidth) || II.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(II.decoderConfig.codedHeight) || II.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== II.decoderConfig.displayAspectWidth && (!Number.isInteger(II.decoderConfig.displayAspectWidth) || II.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== II.decoderConfig.displayAspectHeight && (!Number.isInteger(II.decoderConfig.displayAspectHeight) || II.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== II.decoderConfig.displayAspectWidth !== (void 0 !== II.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== II.decoderConfig.description && !(0, XI.ub)(II.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== II.decoderConfig.colorSpace) {
          const {
            colorSpace: LI
          } = II.decoderConfig;
          if ("object" !== typeof LI) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const eI = Object.keys(XI.f);
          if (null != LI.primaries && !eI.includes(LI.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${eI.join(", ")}.`);
          const AI = Object.keys(XI.w);
          if (null != LI.transfer && !AI.includes(LI.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${AI.join(", ")}.`);
          const aI = Object.keys(XI.n);
          if (null != LI.matrix && !aI.includes(LI.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${aI.join(", ")}.`);
          if (null != LI.fullRange && "boolean" !== typeof LI.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (II.decoderConfig.codec.startsWith("avc1") || II.decoderConfig.codec.startsWith("avc3")) {
          if (!DI.test(II.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (II.decoderConfig.codec.startsWith("hev1") || II.decoderConfig.codec.startsWith("hvc1")) {
          if (!OI.test(II.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (II.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== II.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (II.decoderConfig.codec.startsWith("vp09")) {
          if (!MI.test(II.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (II.decoderConfig.codec.startsWith("av01")) {
          if (!NI.test(II.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (JI.some((LI => II.decoderConfig.codec.startsWith(LI))) && !JI.some((LI => II.decoderConfig.codec === LI))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${JI.join(", ")}.`);
        if (null !== LI && WI(II.decoderConfig.codec) !== LI) throw new TypeError(`Video chunk metadata decoder configuration codec string '${II.decoderConfig.codec}' does not fit to the track codec '${LI}'.`)
      },
      jI = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      QI = (II, LI) => {
        if (!II) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof II) throw new TypeError("Audio chunk metadata must be an object.");
        if (!II.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof II.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof II.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!jI.some((LI => II.decoderConfig.codec.startsWith(LI)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(II.decoderConfig.sampleRate) || II.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(II.decoderConfig.numberOfChannels) || II.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== II.decoderConfig.description && !(0, XI.ub)(II.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (II.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== II.decoderConfig.codec && "mp4a.6B" !== II.decoderConfig.codec && "mp4a.6b" !== II.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(II.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (II.decoderConfig.codec.startsWith("mp3") || II.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== II.decoderConfig.codec && "mp4a.69" !== II.decoderConfig.codec && "mp4a.6B" !== II.decoderConfig.codec && "mp4a.6b" !== II.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (II.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== II.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (II.decoderConfig.description && II.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (II.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== II.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!II.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (II.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== II.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const LI = 42;
          if (!II.decoderConfig.description || II.decoderConfig.description.byteLength < LI) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (II.decoderConfig.codec.startsWith("ac-3") || II.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== II.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (II.decoderConfig.codec.startsWith("ec-3") || II.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== II.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (II.decoderConfig.codec.startsWith("dts")) {
          if (!BI.includes(II.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${BI.join(", ")}.`)
        } else if ((II.decoderConfig.codec.startsWith("pcm") || II.decoderConfig.codec.startsWith("ulaw") || II.decoderConfig.codec.startsWith("alaw")) && !KI.includes(II.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${KI.join(", ")}).`);
        if (null !== LI && WI(II.decoderConfig.codec) !== LI) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${II.decoderConfig.codec}' does not fit to the track codec '${LI}'.`)
      },
      iI = II => {
        if (!II) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof II) throw new TypeError("Subtitle metadata must be an object.");
        if (!II.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof II.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof II.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  42962: (II, LI, eI) => {
    eI.d(LI, {
      b: () => TI,
      f: () => yI,
      g: () => BI,
      i: () => fI,
      j: () => hI,
      l: () => GI,
      m: () => KI
    });
    var AI = eI(42919),
      XI = eI(42890),
      aI = eI(42966);
    new Map, new Map;
    const KI = II => {
        if (!II || "object" !== typeof II) throw new TypeError("Encoding config must be an object.");
        if (!AI.n.includes(II.codec)) throw new TypeError(`Invalid video codec '${II.codec}'. Must be one of: ${AI.n.join(", ")}.`);
        const LI = II.bitrate;
        if (void 0 === II.quality && void 0 === LI) throw new TypeError("config.quality must be provided.");
        if (void 0 !== II.quality && void 0 !== LI) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== II.quality && !(II.quality instanceof TI)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== LI && !(LI instanceof TI) && (!Number.isInteger(LI) || LI <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== II.keyFrameInterval && (!Number.isFinite(II.keyFrameInterval) || II.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== II.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(II.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== II.transform) {
          if ("object" !== typeof II.transform || !II.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== II.transform.width && (!Number.isInteger(II.transform.width) || II.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== II.transform.height && (!Number.isInteger(II.transform.height) || II.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== II.transform.fit && !["fill", "contain", "cover"].includes(II.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== II.transform.width && void 0 !== II.transform.height && void 0 === II.transform.fit && !["fill", "contain", "cover"].includes(II.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== II.transform.fit && ["fill", "contain", "cover"].includes(II.sizeChangeBehavior) && II.transform.fit !== II.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== II.transform.rotate && ![0, 90, 180, 270].includes(II.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== II.transform.flip && "boolean" !== typeof II.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== II.transform.crop && (0, aI.n)(II.transform.crop, "config.transform."), void 0 !== II.transform.process && "function" !== typeof II.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== II.transform.frameRate && (!Number.isFinite(II.transform.frameRate) || II.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== II.transform.force && "boolean" !== typeof II.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== II.onEncodedPacket && "function" !== typeof II.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== II.onEncoderConfig && "function" !== typeof II.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== II.onEncodedSample && "function" !== typeof II.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        SI(II.codec, II)
      },
      SI = (II, LI) => {
        if (!LI || "object" !== typeof LI) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== LI.alpha && !["discard", "keep"].includes(LI.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const eI = LI.bitrateMode;
        if (void 0 !== eI && !["constant", "variable"].includes(eI)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== LI.latencyMode && !["quality", "realtime"].includes(LI.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== LI.fullCodecString && "string" !== typeof LI.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== LI.fullCodecString && (0, AI.G)(LI.fullCodecString) !== II) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${II}).`);
        if (void 0 !== LI.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(LI.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== LI.scalabilityMode && "string" !== typeof LI.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== LI.contentHint && "string" !== typeof LI.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      fI = II => {
        const LI = II.bitrateMode,
          eI = II.quality._toVideoRateControl(II.codec, II.width, II.height, LI),
          aI = (LI, eI, XI) => ({
            codec: II.fullCodecString ?? (0, AI.u)(II.codec, II.width, II.height, XI, "keep" === II.alpha),
            width: II.width,
            height: II.height,
            displayWidth: II.squarePixelWidth,
            displayHeight: II.squarePixelHeight,
            bitrate: LI,
            bitrateMode: eI,
            alpha: II.alpha ?? "discard",
            framerate: II.framerate,
            latencyMode: II.latencyMode,
            hardwareAcceleration: II.hardwareAcceleration,
            scalabilityMode: II.scalabilityMode,
            contentHint: II.contentHint,
            ...(0, AI.D)(II.codec)
          }),
          KI = [];
        return null !== eI.quantizer && KI.push({
          config: aI(void 0, "quantizer", eI.bitrate),
          quantizer: eI.quantizer
        }), "quantizer" !== eI.bitrateMode && KI.push({
          config: aI(eI.bitrate, eI.bitrateMode, eI.bitrate),
          quantizer: null
        }), (0, XI.H)(KI.length > 0), KI
      },
      GI = II => {
        if (!II || "object" !== typeof II) throw new TypeError("Encoding config must be an object.");
        if (!AI.b.includes(II.codec)) throw new TypeError(`Invalid audio codec '${II.codec}'. Must be one of: ${AI.b.join(", ")}.`);
        const LI = II.bitrate;
        if (void 0 === II.quality && void 0 === LI && !AI.j.includes(II.codec) && "flac" !== II.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== II.quality && void 0 !== LI) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== II.quality && !(II.quality instanceof TI)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== LI && !(LI instanceof TI) && (!Number.isInteger(LI) || LI <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== II.transform) {
          if ("object" !== typeof II.transform || !II.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== II.transform.numberOfChannels && (!Number.isInteger(II.transform.numberOfChannels) || II.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== II.transform.sampleRate && (!Number.isInteger(II.transform.sampleRate) || II.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== II.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(II.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== II.transform.process && "function" !== typeof II.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== II.onEncodedPacket && "function" !== typeof II.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== II.onEncoderConfig && "function" !== typeof II.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== II.onEncodedSample && "function" !== typeof II.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        uI(II.codec, II)
      },
      uI = (II, LI) => {
        if (!LI || "object" !== typeof LI) throw new TypeError("Encoding options must be an object.");
        const eI = LI.bitrateMode;
        if (void 0 !== eI && !["constant", "variable"].includes(eI)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== LI.fullCodecString && "string" !== typeof LI.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== LI.fullCodecString && (0, AI.G)(LI.fullCodecString) !== II) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${II}).`)
      },
      yI = II => {
        const LI = II.bitrateMode;
        return {
          codec: II.fullCodecString ?? (0, AI.t)(II.codec, II.numberOfChannels, II.sampleRate),
          numberOfChannels: II.numberOfChannels,
          sampleRate: II.sampleRate,
          bitrate: II.quality?._toAudioBitrate(II.codec),
          bitrateMode: II.quality?._bitrateMode ?? LI,
          ...(0, AI.C)(II.codec)
        }
      };
    class TI {
      constructor(II) {
        if ("number" !== typeof II && "string" !== typeof II || (II = {
            quality: II
          }), !II || "object" !== typeof II) throw new TypeError("options must be an object.");
        if (void 0 !== II.bitrateMode && !["constant", "variable"].includes(II.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in II) {
          if ("string" === typeof II.quality ? !(II.quality in HI) : "number" !== typeof II.quality || Number.isNaN(II.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== II.preferBitrate && "boolean" !== typeof II.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in II || "quantizer" in II) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof II.quality ? HI[II.quality] : II.quality, this._preferBitrate = II.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== II.bitrate && (!Number.isInteger(II.bitrate) || II.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== II.quantizer && (!Number.isInteger(II.quantizer) || II.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === II.bitrate && void 0 === II.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in II) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = II.bitrate, this._quantizer = II.quantizer
        }
        this._bitrateMode = II.bitrateMode
      }
      _toVideoRateControl(II, LI, eI, AI) {
        const aI = vI[II];
        let KI, SI = null,
          fI = this._bitrateMode ?? AI ?? "variable";
        if (void 0 !== this._quantizer) {
          if (aI)
            if (this._quantizer < aI.min || this._quantizer > aI.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${II}'; must be between ${aI.min} and ${aI.max}.`)
            } else SI = this._quantizer, void 0 === this._bitrate && (fI = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${II}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && aI && !this._preferBitrate && ((0, XI.H)(void 0 !== this._quality), SI = (0, XI.W)(Math.round((0, XI.gc)(aI.worst, aI.best, this._quality)), aI.min, aI.max));
        if (void 0 !== this._bitrate) KI = this._bitrate;
        else {
          let AI = this._quality;
          void 0 === AI && ((0, XI.H)(null !== SI && aI), AI = (0, XI.W)((SI - aI.worst) / (aI.best - aI.worst), 0, 1)), KI = JI(II, LI, eI, cI(AI))
        }
        return {
          quantizer: SI,
          bitrate: KI,
          bitrateMode: fI
        }
      }
      _toVideoBitrate(II, LI, eI) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, XI.H)(void 0 !== this._quality), JI(II, LI, eI, cI(this._quality)))
      }
      _toAudioBitrate(II) {
        if (AI.j.includes(II) || "flac" === II) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const LI = cI(this._quality),
          eI = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [II];
        if (!eI) throw new Error(`Unhandled codec: ${II}`);
        let XI = eI * LI;
        if ("aac" === II) {
          XI = [96e3, 128e3, 16e4, 192e3].reduce(((II, LI) => Math.abs(LI - XI) < Math.abs(II - XI) ? LI : II))
        } else if ("opus" === II || "vorbis" === II) XI = Math.max(6e3, XI);
        else if ("mp3" === II) {
          XI = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((II, LI) => Math.abs(LI - XI) < Math.abs(II - XI) ? LI : II))
        }
        return 1e3 * Math.round(XI / 1e3)
      }
    }
    const HI = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      vI = {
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
      cI = II => .3 * Math.exp(2.5538 * II),
      JI = (II, LI, eI, AI) => {
        const XI = LI * eI,
          aI = 3e6,
          KI = aI * Math.pow(XI / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [II] * AI;
        return 1e3 * Math.ceil(KI / 1e3)
      },
      BI = (II, LI) => "avc" === II ? {
        avc: {
          quantizer: LI
        }
      } : "hevc" === II ? {
        hevc: {
          quantizer: LI
        }
      } : "vp9" === II ? {
        vp9: {
          quantizer: LI
        }
      } : "av1" === II ? {
        av1: {
          quantizer: LI
        }
      } : void(0, XI.H)(!1),
      hI = (II, LI) => void 0 !== II ? II : void 0 !== LI ? LI instanceof TI ? LI : new TI({
        bitrate: LI
      }) : void 0
  },
  42928: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI
    });
    var AI, XI = eI(42890);
    ! function(II) {
      II[II.Silent = 0] = "Silent", II[II.Errors = 1] = "Errors", II[II.Warnings = 2] = "Warnings", II[II.Info = 3] = "Info"
    }(AI || (AI = {}));
    class aI {
      constructor() {}
      static get level() {
        return aI._level
      }
      static set level(II) {
        if (II !== AI.Silent && II !== AI.Errors && II !== AI.Warnings && II !== AI.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        aI._level = II
      }
      static get _emitter() {
        return aI._emitterInstance ??= new XI.k
      }
      static on(II, LI, eI) {
        return aI._emitter.on(II, LI, eI)
      }
      static _error() {
        for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
        aI._emitter._emit("error", LI), aI._level >= AI.Errors && console.error(...LI)
      }
      static _warn() {
        for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
        aI._emitter._emit("warn", LI), aI._level >= AI.Warnings && console.warn(...LI)
      }
      static _info() {
        for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
        aI._emitter._emit("info", LI), aI._level >= AI.Info && console.info(...LI)
      }
    }
    aI._level = AI.Info, aI._emitterInstance = null
  },
  42969: (II, LI, eI) => {
    eI.d(LI, {
      e: () => GI,
      h: () => uI,
      k: () => fI,
      l: () => yI,
      m: () => KI
    });
    eI(42911);
    var AI = eI(42919);
    eI(42890), eI(42937);
    var XI = eI(42959);
    eI(42966), eI(42962);
    eI(42922), eI(42928), "function" === typeof SuppressedError && SuppressedError;
    class aI {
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
      async _flushAndClose(II) {}
      close() {
        if (this._closingPromise) return;
        const II = this._connectedTrack;
        if (!II) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === II.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== II.output.state && "finalized" !== II.output.state && II.output._muxer.onTrackClose(II)
        })()
      }
      async _flushOrWaitForOngoingClose(II) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(II), this._closed = !0
        })()
      }
    }
    class KI extends aI {
      constructor(II) {
        if (super(), !AI.n.includes(II)) throw new TypeError(`Invalid video codec '${II}'. Must be one of: ${AI.n.join(", ")}.`);
        this._codec = II
      }
    }
    const SI = (II, LI) => {
      if (II.metadata.hasOnlyKeyPackets && "key" !== LI.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class fI extends KI {
      constructor(II) {
        super(II)
      }
      add(II, LI) {
        if (!(II instanceof XI.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (II.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== LI && (!LI || "object" !== typeof LI)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), SI(this._connectedTrack, II), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, II, LI)
      }
    }
    class GI extends aI {
      constructor(II) {
        if (super(), !AI.b.includes(II)) throw new TypeError(`Invalid audio codec '${II}'. Must be one of: ${AI.b.join(", ")}.`);
        this._codec = II
      }
    }
    class uI extends GI {
      constructor(II) {
        super(II)
      }
      add(II, LI) {
        if (!(II instanceof XI.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (II.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== LI && (!LI || "object" !== typeof LI)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, II, LI)
      }
    }
    class yI extends aI {
      constructor(II) {
        if (super(), !AI.m.includes(II)) throw new TypeError(`Invalid subtitle codec '${II}'. Must be one of: ${AI.m.join(", ")}.`);
        this._codec = II
      }
    }
  },
  42897: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      c: () => fI,
      d: () => XI,
      h: () => SI,
      i: () => KI,
      m: () => GI
    });
    var AI = eI(42890);
    class XI {
      constructor(II, LI) {
        if (this.data = II, this.mimeType = LI, !(II instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof LI) throw new TypeError("mimeType must be a string.")
      }
    }
    class aI {
      constructor(II, LI, eI, AI) {
        if (this.data = II, this.mimeType = LI, this.name = eI, this.description = AI, !(II instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== LI && "string" !== typeof LI) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== eI && "string" !== typeof eI) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== AI && "string" !== typeof AI) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const KI = II => {
        if (!II || "object" !== typeof II) throw new TypeError("tags must be an object.");
        if (void 0 !== II.title && "string" !== typeof II.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== II.description && "string" !== typeof II.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== II.artist && "string" !== typeof II.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== II.album && "string" !== typeof II.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== II.albumArtist && "string" !== typeof II.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== II.trackNumber && (!Number.isInteger(II.trackNumber) || II.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== II.tracksTotal && (!Number.isInteger(II.tracksTotal) || II.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== II.discNumber && (!Number.isInteger(II.discNumber) || II.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== II.discsTotal && (!Number.isInteger(II.discsTotal) || II.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== II.genre && "string" !== typeof II.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== II.date && (!(II.date instanceof Date) || Number.isNaN(II.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== II.beatsPerMinute && (!Number.isInteger(II.beatsPerMinute) || II.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== II.lyrics && "string" !== typeof II.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== II.images) {
          if (!Array.isArray(II.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const LI of II.images) {
            if (!LI || "object" !== typeof LI) throw new TypeError("Each image in tags.images must be an object.");
            if (!(LI.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof LI.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(LI.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== II.comment && "string" !== typeof II.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== II.raw) {
          if (!II.raw || "object" !== typeof II.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const LI of Object.values(II.raw))
            if (null !== LI && "string" !== typeof LI && (!Array.isArray(LI) || !LI.every((II => "string" === typeof II))) && !(LI instanceof Uint8Array) && !(LI instanceof XI) && !(LI instanceof aI) && !(0, AI.Ob)(LI)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      SI = II => void 0 === II.title && void 0 === II.description && void 0 === II.artist && void 0 === II.album && void 0 === II.albumArtist && void 0 === II.trackNumber && void 0 === II.tracksTotal && void 0 === II.discNumber && void 0 === II.discsTotal && void 0 === II.genre && void 0 === II.beatsPerMinute && void 0 === II.date && void 0 === II.lyrics && (!II.images || 0 === II.images.length) && void 0 === II.comment && (void 0 === II.raw || 0 === Object.keys(II.raw).length),
      fI = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      GI = II => {
        if (!II || "object" !== typeof II) throw new TypeError("disposition must be an object.");
        if (void 0 !== II.default && "boolean" !== typeof II.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== II.primary && "boolean" !== typeof II.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== II.forced && "boolean" !== typeof II.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== II.original && "boolean" !== typeof II.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== II.commentary && "boolean" !== typeof II.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== II.hearingImpaired && "boolean" !== typeof II.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== II.visuallyImpaired && "boolean" !== typeof II.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  42890: (II, LI, eI) => {
    function AI(II) {
      if (!II) throw new Error("Assertion failed.")
    }
    eI.d(LI, {
      $: () => OI,
      $c: () => YI,
      B: () => sL,
      Bb: () => uL,
      Cc: () => iI,
      D: () => UL,
      Db: () => AL,
      Dc: () => pI,
      Ec: () => zI,
      Fc: () => jI,
      G: () => EI,
      H: () => AI,
      Hb: () => FI,
      I: () => QI,
      Ib: () => hI,
      Jc: () => yI,
      Kb: () => wL,
      M: () => zL,
      Nc: () => kI,
      Ob: () => xL,
      P: () => ZI,
      Pc: () => bI,
      Qc: () => HI,
      Rb: () => JL,
      S: () => fI,
      Sc: () => jL,
      Tb: () => BI,
      W: () => qI,
      Wb: () => fL,
      Wc: () => rI,
      X: () => QL,
      Xb: () => mL,
      Xc: () => RI,
      _: () => BL,
      _b: () => hL,
      ab: () => cI,
      ad: () => WL,
      c: () => NI,
      cc: () => JI,
      cd: () => sI,
      db: () => aL,
      dd: () => WI,
      eb: () => GI,
      f: () => lI,
      gc: () => tI,
      hb: () => VI,
      hd: () => VL,
      i: () => KL,
      ic: () => HL,
      jb: () => oI,
      jd: () => wI,
      k: () => EL,
      lb: () => xI,
      lc: () => gI,
      m: () => SI,
      n: () => DI,
      nd: () => CI,
      ob: () => IL,
      pc: () => vI,
      r: () => aI,
      rc: () => KI,
      rd: () => dL,
      sb: () => pL,
      ub: () => MI,
      ud: () => FL,
      v: () => XL,
      vb: () => TL,
      vc: () => CL,
      w: () => nI,
      wd: () => iL,
      x: () => UI,
      y: () => PI,
      zb: () => vL,
      zc: () => LL,
      zd: () => dI
    });
    const XI = Math.PI / 180,
      aI = 180 / Math.PI,
      KI = II => {
        const LI = (II % 360 + 360) % 360;
        if (0 === LI || 90 === LI || 180 === LI || 270 === LI) return LI;
        throw new Error(`Invalid rotation ${II}.`)
      },
      SI = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      fI = (II, LI, eI) => {
        const [AI, XI, , aI, KI] = II, SI = Math.abs(AI) * LI + Math.abs(aI) * eI, fI = Math.abs(XI) * LI + Math.abs(KI) * eI;
        return vI(vI(TI(-LI / 2, -eI / 2), II), TI(SI / 2, fI / 2))
      },
      GI = II => {
        const [LI, eI] = II, AI = Math.atan2(eI, uI(II) ? -LI : LI);
        return KI(bI(AI * aI, 90))
      },
      uI = II => {
        const [LI, eI, , AI, XI] = II;
        return LI * XI - eI * AI < 0
      },
      yI = II => {
        const LI = II * XI,
          eI = Math.round(Math.cos(LI)),
          AI = Math.round(Math.sin(LI));
        return [eI, AI, 0, -AI, eI, 0, 0, 0, 1]
      },
      TI = (II, LI) => [1, 0, 0, 0, 1, 0, II, LI, 1],
      HI = (II, LI) => [II, 0, 0, 0, LI, 0, 0, 0, 1],
      vI = (II, LI) => {
        const eI = new Array(9);
        for (let AI = 0; AI < 3; AI++)
          for (let XI = 0; XI < 3; XI++) eI[3 * AI + XI] = II[3 * AI] * LI[XI] + II[3 * AI + 1] * LI[3 + XI] + II[3 * AI + 2] * LI[6 + XI];
        return eI
      },
      cI = (II, LI, eI, AI) => ({
        rotation: KI(II + (LI ? -eI : eI)),
        flip: LI !== AI
      }),
      JI = II => II && II[II.length - 1],
      BI = II => II >= 0 && II < 2 ** 32,
      hI = II => II >= -(2 ** 31) && II < 2 ** 31,
      pI = II => {
        let LI = 0;
        for (; 0 === II.readBits(1) && LI < 32;) LI++;
        if (LI >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << LI) - 1 + II.readBits(LI)
      },
      zI = II => {
        const LI = pI(II);
        return 0 === (1 & LI) ? -(LI >> 1) : LI + 1 >> 1
      },
      dI = (II, LI, eI, AI) => {
        for (let XI = LI; XI < eI; XI++) {
          const LI = Math.floor(XI / 8);
          let aI = II[LI];
          const KI = 7 - (7 & XI);
          aI &= ~(1 << KI), aI |= (AI & 1 << eI - XI - 1) >> eI - XI - 1 << KI, II[LI] = aI
        }
      },
      CI = II => II.constructor === Uint8Array ? II : ArrayBuffer.isView(II) ? new Uint8Array(II.buffer, II.byteOffset, II.byteLength) : new Uint8Array(II),
      wI = II => II.constructor === DataView ? II : ArrayBuffer.isView(II) ? new DataView(II.buffer, II.byteOffset, II.byteLength) : new DataView(II),
      mI = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const LI = new Uint8Array(3 * II.length);
          let eI = 0;
          for (let AI = 0; AI < II.length; AI++) {
            let XI = II.charCodeAt(AI);
            if (XI < 128) LI[eI++] = XI;
            else if (XI < 2048) LI[eI++] = 192 | XI >> 6, LI[eI++] = 128 | 63 & XI;
            else if (XI < 55296 || XI > 57343) LI[eI++] = 224 | XI >> 12, LI[eI++] = 128 | XI >> 6 & 63, LI[eI++] = 128 | 63 & XI;
            else {
              const aI = AI + 1 < II.length ? II.charCodeAt(AI + 1) : 0;
              XI < 56320 && aI >= 56320 && aI <= 57343 ? (XI = 65536 + (XI - 55296 << 10) + (aI - 56320), AI++, LI[eI++] = 240 | XI >> 18, LI[eI++] = 128 | XI >> 12 & 63, LI[eI++] = 128 | XI >> 6 & 63, LI[eI++] = 128 | 63 & XI) : (LI[eI++] = 239, LI[eI++] = 191, LI[eI++] = 189)
            }
          }
          return LI.slice(0, eI)
        }
      },
      UI = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const LI = II.trim().toLowerCase();
          if ("utf-8" === LI || "utf8" === LI || "unicode-1-1-utf-8" === LI) this.encoding = "utf-8";
          else if ("utf-16le" === LI || "utf-16" === LI) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== LI) throw new RangeError(`The encoding label provided ('${II}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(II) {
          const LI = II ? CI(II) : new Uint8Array(0),
            eI = [];
          if ("utf-8" === this.encoding) {
            let II = LI.length >= 3 && 239 === LI[0] && 187 === LI[1] && 191 === LI[2] ? 3 : 0;
            for (; II < LI.length;) {
              const AI = LI[II];
              if (AI < 128) {
                eI.push(AI), II++;
                continue
              }
              let XI, aI;
              if (AI >= 194 && AI < 224) XI = 1, aI = 31 & AI;
              else if (AI >= 224 && AI < 240) XI = 2, aI = 15 & AI;
              else {
                if (!(AI >= 240 && AI < 245)) {
                  eI.push(65533), II++;
                  continue
                }
                XI = 3, aI = 7 & AI
              }
              let KI = 224 === AI ? 160 : 240 === AI ? 144 : 128,
                SI = 237 === AI ? 159 : 244 === AI ? 143 : 191,
                fI = 1;
              for (; fI <= XI; fI++) {
                const eI = II + fI < LI.length ? LI[II + fI] : 0;
                if (eI < KI || eI > SI) break;
                aI = aI << 6 | 63 & eI, KI = 128, SI = 191
              }
              II += fI, fI <= XI ? eI.push(65533) : aI >= 65536 ? (aI -= 65536, eI.push(55296 | aI >> 10, 56320 | 1023 & aI)) : eI.push(aI)
            }
          } else {
            const II = "utf-16le" === this.encoding,
              AI = II ? 255 : 254,
              XI = II ? 254 : 255;
            let aI = LI.length >= 2 && LI[0] === AI && LI[1] === XI ? 2 : 0;
            for (; aI + 1 < LI.length;) {
              const AI = II ? LI[aI] | LI[aI + 1] << 8 : LI[aI] << 8 | LI[aI + 1];
              if (aI += 2, AI >= 55296 && AI <= 56319) {
                const XI = aI + 1 < LI.length ? II ? LI[aI] | LI[aI + 1] << 8 : LI[aI] << 8 | LI[aI + 1] : -1;
                XI >= 56320 && XI <= 57343 ? (eI.push(AI, XI), aI += 2) : eI.push(65533)
              } else AI >= 56320 && AI <= 57343 ? eI.push(65533) : eI.push(AI)
            }
            aI < LI.length && eI.push(65533)
          }
          let AI = "";
          for (let XI = 0; XI < eI.length; XI += 8192) AI += String.fromCharCode(...eI.slice(XI, XI + 8192));
          return AI
        }
      },
      sI = new UI,
      WI = new mI,
      FI = II => {
        for (let LI = 0; LI < II.length; LI++) {
          if (II.charCodeAt(LI) > 255) return !1
        }
        return !0
      },
      lI = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      nI = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      DI = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      OI = II => !II || null == II.primaries && null == II.transfer && null == II.matrix && null == II.fullRange,
      MI = II => II instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && II instanceof SharedArrayBuffer || ArrayBuffer.isView(II);
    class NI {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let II;
        const LI = new Promise((LI => {
            let eI = !1;
            II = () => {
              eI || (LI(), this.pending--, eI = !0)
            }
          })),
          eI = this.currentPromise;
        return this.currentPromise = LI, this.pending++, await eI, II
      }
    }
    const ZI = II => [...II].map((II => II.toString(16).padStart(2, "0"))).join(""),
      jI = II => (II = (II = (II = (II = (II = II >> 1 & 1431655765 | (1431655765 & II) << 1) >> 2 & 858993459 | (858993459 & II) << 2) >> 4 & 252645135 | (252645135 & II) << 4) >> 8 & 16711935 | (16711935 & II) << 8) >> 16 & 65535 | (65535 & II) << 16) >>> 0,
      QI = (II, LI, eI) => {
        let AI = 0,
          XI = II.length - 1,
          aI = -1;
        for (; AI <= XI;) {
          const KI = AI + (XI - AI + 1) / 2 | 0;
          eI(II[KI]) <= LI ? (aI = KI, AI = KI + 1) : XI = KI - 1
        }
        return aI
      },
      iI = () => {
        let II, LI;
        return {
          promise: new Promise(((eI, AI) => {
            II = eI, LI = AI
          })),
          resolve: II,
          reject: LI
        }
      },
      VI = (II, LI) => {
        for (let eI = II.length - 1; eI >= 0; eI--)
          if (LI(II[eI])) return eI;
        return -1
      },
      EI = II => {
        throw new Error(`Unexpected value: ${II}`)
      },
      xI = (II, LI, eI) => {
        const AI = II.getUint8(LI),
          XI = II.getUint8(LI + 1),
          aI = II.getUint8(LI + 2);
        return eI ? AI | XI << 8 | aI << 16 : AI << 16 | XI << 8 | aI
      },
      YI = (II, LI, eI, AI) => {
        eI >>>= 0, eI &= 16777215, AI ? (II.setUint8(LI, 255 & eI), II.setUint8(LI + 1, eI >>> 8 & 255), II.setUint8(LI + 2, eI >>> 16 & 255)) : (II.setUint8(LI, eI >>> 16 & 255), II.setUint8(LI + 1, eI >>> 8 & 255), II.setUint8(LI + 2, 255 & eI))
      },
      rI = (II, LI, eI, AI) => {
        (eI = qI(eI, -8388608, 8388607)) < 0 && (eI = eI + 16777216 & 16777215), YI(II, LI, eI, AI)
      },
      RI = (II, LI, eI, AI) => {
        AI ? (II.setUint32(LI + 0, eI, !0), II.setInt32(LI + 4, Math.floor(eI / 2 ** 32), !0)) : (II.setInt32(LI + 0, Math.floor(eI / 2 ** 32), !0), II.setUint32(LI + 4, eI, !0))
      },
      qI = (II, LI, eI) => Math.max(LI, Math.min(eI, II)),
      tI = (II, LI, eI) => II + (LI - II) * eI,
      gI = (II, LI) => II - Math.floor(II / LI) * LI,
      PI = "und",
      bI = (II, LI) => Math.round(II / LI) * LI,
      kI = (II, LI) => Math.round(II * LI) / LI,
      oI = (II, LI) => Math.floor(II * LI) / LI,
      IL = II => {
        let LI = 0;
        for (; II;) LI++, II >>= 1;
        return LI
      },
      LL = II => {
        let LI = 0;
        for (; 0 !== II;) II &= II - 1, LI++;
        return LI
      },
      eL = /^[a-z]{3}$/,
      AL = II => eL.test(II),
      XL = 1e6 * (1 + Number.EPSILON),
      aL = (II, LI) => {
        const eI = II < 0 ? -1 : 1;
        let AI = 0,
          XI = 1,
          aI = 1,
          KI = 0,
          SI = II = Math.abs(II);
        for (;;) {
          const II = Math.floor(SI),
            fI = II * aI + AI,
            GI = II * KI + XI;
          if (GI > LI) return {
            num: eI * aI,
            den: KI
          };
          if (AI = aI, XI = KI, aI = fI, KI = GI, SI = 1 / (SI - II), !isFinite(SI)) break
        }
        return {
          num: eI * aI,
          den: KI
        }
      };
    class KL {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(II) {
        return this.currentPromise = this.currentPromise.then(II)
      }
    }
    let SL = null;
    const fL = () => null !== SL ? SL : SL = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let GL = null;
    const uL = () => null !== GL ? GL : GL = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let yL = null;
    const TL = () => null !== yL ? yL : yL = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const HL = II => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${II} is not available in this environment.` : `${II} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      vL = II => II instanceof DOMException && "QuotaExceededError" === II.name && /reclaimed/i.test(II.message),
      cL = (async () => {})().constructor,
      JL = II => II instanceof cL || II instanceof Promise || "function" === typeof II?.then,
      BL = (II, LI) => -1 !== II ? II : LI,
      hL = function*(II) {
        for (const LI in II) {
          const eI = II[LI];
          void 0 !== eI && (yield {
            key: LI,
            value: eI
          })
        }
      },
      pL = II => {
        switch (II.toLowerCase()) {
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
      zL = II => {
        let LI = "";
        for (let eI = 0; eI < II.length; eI++) LI += String.fromCharCode(II[eI]);
        return btoa(LI)
      },
      dL = (II, LI) => {
        if (II.length !== LI.length) return !1;
        for (let eI = 0; eI < II.length; eI++)
          if (II[eI] !== LI[eI]) return !1;
        return !0
      },
      CL = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      wL = II => "number" === typeof II && !Number.isNaN(II),
      mL = (II, LI) => {
        if (LI.includes("://")) return LI;
        if (II.includes("://")) {
          const LI = II.indexOf("?"); - 1 !== LI && (II = II.slice(0, LI))
        }
        let eI;
        if (LI.startsWith("/")) {
          const AI = II.indexOf("://");
          if (-1 === AI) eI = LI;
          else {
            const XI = II.indexOf("/", AI + 3);
            eI = -1 === XI ? II + LI : II.slice(0, XI) + LI
          }
        } else {
          const AI = II.lastIndexOf("/");
          eI = -1 === AI ? LI : II.slice(0, AI + 1) + LI
        }
        let AI = "";
        const XI = eI.indexOf("://");
        if (-1 !== XI) {
          const II = eI.indexOf("/", XI + 3); - 1 !== II && (AI = eI.slice(0, II), eI = eI.slice(II))
        }
        const aI = eI.split("/"),
          KI = [];
        for (const SI of aI) ".." === SI ? KI.pop() : "." !== SI && KI.push(SI);
        return AI + KI.join("/")
      },
      UL = (II, LI) => {
        let eI = -1,
          AI = 1 / 0;
        for (let XI = 0; XI < II.length; XI++) {
          const aI = LI(II[XI]);
          aI < AI && (AI = aI, eI = XI)
        }
        return eI
      },
      sL = (II, LI) => {
        let eI = -1,
          AI = -1 / 0;
        for (let XI = 0; XI < II.length; XI++) {
          const aI = LI(II[XI]);
          aI > AI && (AI = aI, eI = XI)
        }
        return eI
      },
      WL = II => {
        AI(Number.isInteger(II.num)), AI(Number.isInteger(II.den)), AI(0 !== II.den);
        let LI = Math.abs(II.num),
          eI = Math.abs(II.den);
        for (; 0 !== eI;) {
          const II = LI % eI;
          LI = eI, eI = II
        }
        const XI = LI || 1;
        return {
          num: II.num / XI,
          den: II.den / XI
        }
      },
      FL = (II, LI) => {
        if ("object" !== typeof II || !II) throw new TypeError(`${LI} must be an object.`);
        if (!Number.isInteger(II.left) || II.left < 0) throw new TypeError(`${LI}.left must be a non-negative integer.`);
        if (!Number.isInteger(II.top) || II.top < 0) throw new TypeError(`${LI}.top must be a non-negative integer.`);
        if (!Number.isInteger(II.width) || II.width < 0) throw new TypeError(`${LI}.width must be a non-negative integer.`);
        if (!Number.isInteger(II.height) || II.height < 0) throw new TypeError(`${LI}.height must be a non-negative integer.`)
      };
    let lL, nL = 1;
    const DL = new Map,
      OL = new Map,
      ML = () => "undefined" === typeof window,
      NL = () => {
        const II = new Map,
          LI = new Map;
        self.onmessage = eI => {
          const AI = eI.data;
          switch (AI.type) {
            case "set-timeout": {
              const LI = setTimeout((() => {
                II.delete(AI.timerId), self.postMessage({
                  type: "fire",
                  timerId: AI.timerId
                })
              }), AI.delay);
              II.set(AI.timerId, LI)
            }
            break;
            case "set-interval": {
              const II = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: AI.timerId
                })
              }), AI.delay);
              LI.set(AI.timerId, II)
            }
            break;
            case "clear-timeout": {
              const LI = II.get(AI.timerId);
              void 0 !== LI && (clearTimeout(LI), II.delete(AI.timerId))
            }
            break;
            case "clear-interval": {
              const II = LI.get(AI.timerId);
              void 0 !== II && (clearInterval(II), LI.delete(AI.timerId))
            }
          }
        }
      },
      ZL = () => {
        if (lL) return lL;
        const II = `(${NL.toString()})();`,
          LI = URL.createObjectURL(new Blob([II], {
            type: "text/javascript"
          }));
        return lL = new Worker(LI), URL.revokeObjectURL(LI), lL.onmessage = II => {
          const LI = II.data,
            eI = DL.get(LI.timerId);
          if (eI) return DL.delete(LI.timerId), void eI();
          const AI = OL.get(LI.timerId);
          AI && AI()
        }, lL
      },
      jL = (II, LI) => {
        if (ML()) return {
          id: setInterval(II, LI)
        };
        const eI = nL++;
        return OL.set(eI, (() => {
          II()
        })), ZL().postMessage({
          type: "set-interval",
          timerId: eI,
          delay: LI
        }), {
          id: eI
        }
      },
      QL = II => {
        ML() ? clearInterval(II.id) : (AI("number" === typeof II.id), OL.delete(II.id), ZL().postMessage({
          type: "clear-interval",
          timerId: II.id
        }))
      },
      iL = II => new Promise((LI => setTimeout(LI, II))),
      VL = II => Array.isArray(II) ? II : [II];
    class EL {
      constructor() {
        this._listeners = new Map
      }
      on(II, LI, eI) {
        this._listeners.has(II) || this._listeners.set(II, new Set);
        const AI = {
          ly: LI,
          once: eI?.once ?? !1
        };
        return this._listeners.get(II).add(AI), () => {
          this._listeners.get(II)?.delete(AI)
        }
      }
      _emit() {
        for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
        const [AI, XI] = LI, aI = this._listeners.get(AI);
        if (aI)
          for (const SI of aI) {
            try {
              SI.ly(XI)
            } catch (KI) {
              console.error(KI)
            }
            SI.once && aI.delete(SI)
          }
      }
    }
    const xL = II => null !== II && "object" === typeof II && Object.getPrototypeOf(II) === Object.prototype && Object.values(II).every((II => "string" === typeof II))
  },
  42904: (II, LI, eI) => {
    eI.d(LI, {
      c: () => Ze,
      d: () => je,
      f: () => Ne,
      h: () => Oe,
      j: () => ie
    });
    var AI = eI(42911),
      XI = eI(42919);
    var aI;
    ! function(II) {
      II[II.FrameCount = 1] = "FrameCount", II[II.FileSize = 2] = "FileSize", II[II.Toc = 4] = "Toc"
    }(aI || (aI = {}));
    var KI = eI(42928),
      SI = eI(42890);
    class fI {
      constructor(II, LI, eI, AI, XI) {
        this.bytes = II, this.view = LI, this.offset = eI, this.start = AI, this.end = XI, this.bufferPos = AI - eI
      }
      static tempFromBytes(II) {
        return new fI(II, (0, SI.jd)(II), 0, 0, II.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(II) {
        this.bufferPos = II - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(II) {
        this.bufferPos += II
      }
      slice(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - II;
        if (II < this.start || II + LI > this.end) throw new RangeError("Slicing outside of original slice.");
        return new fI(this.bytes, this.view, this.offset, II, II + LI)
      }
    }
    const GI = (II, LI) => {
        if (II.filePos < II.start || II.filePos + LI > II.end) throw new RangeError(`Tried reading [${II.filePos}, ${II.filePos+LI}), but slice is [${II.start}, ${II.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      uI = (II, LI) => {
        GI(II, LI);
        const eI = II.bytes.subarray(II.bufferPos, II.bufferPos + LI);
        return II.bufferPos += LI, eI
      };
    var yI, TI;
    ! function(II) {
      II[II.Unsynchronisation = 128] = "Unsynchronisation", II[II.ExtendedHeader = 64] = "ExtendedHeader", II[II.ExperimentalIndicator = 32] = "ExperimentalIndicator", II[II.Footer = 16] = "Footer"
    }(yI || (yI = {})),
    function(II) {
      II[II.ISO_8859_1 = 0] = "ISO_8859_1", II[II.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", II[II.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", II[II.UTF_8 = 3] = "UTF_8"
    }(TI || (TI = {}));
    var HI = eI(42897);
    class vI {
      constructor(II) {
        this.mutex = new SI.c, this.trackTimestampInfo = new WeakMap, this.output = II
      }
      onTrackClose(II) {}
      validateTimestamp(II, LI, eI) {
        let AI = this.trackTimestampInfo.get(II);
        if (AI) {
          if (eI && (AI.maxTimestampBeforeLastKeyPacket = AI.maxTimestamp), null !== AI.maxTimestampBeforeLastKeyPacket && LI < AI.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${LI}s, but largest timestamp is ${AI.maxTimestampBeforeLastKeyPacket}s.`);
          AI.maxTimestamp = Math.max(AI.maxTimestamp, LI)
        } else {
          if (!eI) throw new Error("First packet must be a key packet.");
          AI = {
            maxTimestamp: LI,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(II, AI)
        }
      }
    }
    var cI = eI(42922),
      JI = eI(42917);
    var BI = eI(42937),
      hI = eI(42932);
    class pI {
      constructor(II) {
        this.writer = II, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(II) {
        this.helperView.setUint32(0, II, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(II) {
        this.helperView.setUint32(0, Math.floor(II / 2 ** 32), !1), this.helperView.setUint32(4, II, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(II) {
        for (let LI = 0; LI < II.length; LI++) this.helperView.setUint8(LI % 8, II.charCodeAt(LI)), LI % 8 === 7 && this.writer.write(this.helper);
        II.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, II.length % 8))
      }
      writeBox(II) {
        if (this.offsets.set(II, this.writer.getPos()), II.contents && !II.children) this.writeBoxHeader(II, II.size ?? II.contents.byteLength + 8), this.writer.write(II.contents);
        else {
          const LI = this.writer.getPos();
          if (this.writeBoxHeader(II, 0), II.contents && this.writer.write(II.contents), II.children)
            for (const XI of II.children) XI && this.writeBox(XI);
          const eI = this.writer.getPos(),
            AI = II.size ?? eI - LI;
          this.writer.seek(LI), this.writeBoxHeader(II, AI), this.writer.seek(eI)
        }
      }
      writeBoxHeader(II, LI) {
        this.writeU32(II.largeSize ? 1 : LI), this.writeAscii(II.type), II.largeSize && this.writeU64(LI)
      }
      measureBoxHeader(II) {
        return 8 + (II.largeSize ? 8 : 0)
      }
      patchBox(II) {
        const LI = this.offsets.get(II);
        (0, SI.H)(void 0 !== LI);
        const eI = this.writer.getPos();
        this.writer.seek(LI), this.writeBox(II), this.writer.seek(eI)
      }
      measureBox(II) {
        if (II.contents && !II.children) {
          return this.measureBoxHeader(II) + II.contents.byteLength
        } {
          let LI = this.measureBoxHeader(II);
          if (II.contents && (LI += II.contents.byteLength), II.children)
            for (const eI of II.children) eI && (LI += this.measureBox(eI));
          return LI
        }
      }
    }
    const zI = new Uint8Array(8),
      dI = new DataView(zI.buffer),
      CI = II => [(II % 256 + 256) % 256],
      wI = II => (dI.setUint16(0, II, !1), [zI[0], zI[1]]),
      mI = II => (dI.setInt16(0, II, !1), [zI[0], zI[1]]),
      UI = II => (dI.setUint32(0, II, !1), [zI[1], zI[2], zI[3]]),
      sI = II => (dI.setUint32(0, II, !1), [zI[0], zI[1], zI[2], zI[3]]),
      WI = II => (dI.setInt32(0, II, !1), [zI[0], zI[1], zI[2], zI[3]]),
      FI = II => (dI.setUint32(0, Math.floor(II / 2 ** 32), !1), dI.setUint32(4, II, !1), [zI[0], zI[1], zI[2], zI[3], zI[4], zI[5], zI[6], zI[7]]),
      lI = II => (dI.setInt32(0, Math.floor(II / 2 ** 32), !1), dI.setUint32(4, II, !1), [zI[0], zI[1], zI[2], zI[3], zI[4], zI[5], zI[6], zI[7]]),
      nI = II => (dI.setInt16(0, 256 * II, !1), [zI[0], zI[1]]),
      DI = II => (dI.setInt32(0, 65536 * II, !1), [zI[0], zI[1], zI[2], zI[3]]),
      OI = II => (dI.setInt32(0, 2 ** 30 * II, !1), [zI[0], zI[1], zI[2], zI[3]]),
      MI = (II, LI) => {
        const eI = [];
        let AI = II;
        do {
          let II = 127 & AI;
          AI >>= 7, eI.length > 0 && (II |= 128), eI.push(II), void 0 !== LI && LI--
        } while (AI > 0 || LI);
        return eI.reverse()
      },
      NI = function(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eI = Array(II.length).fill(null).map(((LI, eI) => II.charCodeAt(eI)));
        return LI && eI.push(0), eI
      },
      ZI = II => [DI(II[0]), DI(II[1]), OI(II[2]), DI(II[3]), DI(II[4]), OI(II[5]), DI(II[6]), DI(II[7]), OI(II[8])],
      jI = (II, LI, eI) => ({
        type: II,
        contents: LI && new Uint8Array(LI.flat(10)),
        children: eI
      }),
      QI = (II, LI, eI, AI, XI) => jI(II, [CI(LI), UI(eI), AI ?? []], XI),
      iI = () => jI("styp", [NI("iso5"), sI(0), NI("iso5"), NI("iso6"), NI("mp41"), NI("cmfc"), NI("dash")]),
      VI = (II, LI) => {
        const eI = Math.max(0, II.minWrittenTimestamp);
        let AI = Math.max(0, II.maxWrittenEndTimestamp - eI);
        return Number.isFinite(AI) || (AI = 0), QI("sidx", 1, 0, [sI(1), sI(ue), FI(Te(eI, ue)), FI(0), wI(0), wI(1), sI(2147483647 & LI), sI(Te(AI, ue)), sI(0)])
      },
      EI = II => ({
        type: "mdat",
        largeSize: II
      }),
      xI = II => jI("moov", void 0, [YI(II.creationTime, II.trackDatas), ...II.trackDatas.map((LI => rI(LI, II.creationTime))), II.isFragmented ? nL(II.trackDatas) : null, RL(II)]),
      YI = (II, LI) => {
        const eI = Math.max(0, ...LI.map((II => Math.max(0, Te(He(II), ue) + Te(II.startTimestampOffset ?? 0, ue))))),
          AI = Math.max(0, ...LI.map((II => II.track.id))) + 1,
          XI = !(0, SI.Tb)(II) || !(0, SI.Tb)(eI),
          aI = XI ? FI : sI;
        return QI("mvhd", +XI, 0, [aI(II), aI(II), sI(ue), aI(eI), DI(1), nI(1), Array(10).fill(0), ZI(SI.m), Array(24).fill(0), sI(AI)])
      },
      rI = (II, LI) => {
        const eI = ye(II),
          AI = null !== II.startTimestampOffset && 0 !== II.startTimestampOffset;
        return jI("trak", void 0, [RI(II, LI), AI ? qI(II) : null, tI(II, LI), void 0 !== eI.name ? jI("udta", void 0, [jI("name", [...SI.dd.encode(eI.name)])]) : null])
      },
      RI = (II, LI) => {
        const eI = Math.max(0, Te(He(II), ue) + Te(II.startTimestampOffset ?? 0, ue)),
          AI = !(0, SI.Tb)(LI) || !(0, SI.Tb)(eI),
          XI = AI ? FI : sI;
        let aI;
        if ("video" === II.type && II.track.metadata.transformationMatrix) aI = II.track.metadata.transformationMatrix;
        else if ("video" === II.type) {
          const {
            rotation: LI,
            flip: eI
          } = II.track.metadata, AI = (0, SI.pc)((0, SI.Jc)(LI ?? 0), (0, SI.Qc)(eI ? -1 : 1, 1));
          aI = (0, SI.S)(AI, II.info.width, II.info.height)
        } else aI = SI.m;
        let KI = 2;
        !1 !== II.track.metadata.disposition?.default && (KI |= 1);
        const fI = "video" === II.type ? 0 : "audio" === II.type ? 1 : "subtitle" === II.type ? 2 : (0, SI.G)(II);
        return QI("tkhd", +AI, KI, [XI(LI), XI(LI), sI(II.track.id), sI(0), XI(eI), Array(8).fill(0), wI(0), wI(fI), nI("audio" === II.type ? 1 : 0), wI(0), ZI(aI), DI("video" === II.type ? II.info.width : 0), DI("video" === II.type ? II.info.height : 0)])
      },
      qI = II => {
        const LI = II.startTimestampOffset;
        if ((0, SI.H)(null !== LI), LI > 0) {
          const eI = Te(LI, ue),
            AI = Te(He(II), ue),
            XI = !(0, SI.Tb)(eI) || !(0, SI.Tb)(AI),
            aI = XI ? FI : sI,
            KI = XI ? lI : WI;
          return jI("edts", void 0, [QI("elst", XI ? 1 : 0, 0, [sI(2), aI(eI), KI(-1), DI(1), aI(AI), KI(0), DI(1)])])
        } {
          const eI = Te(-LI, II.timescale),
            AI = Math.max(0, Te(He(II), ue) + Te(LI, ue)),
            XI = !(0, SI.Ib)(eI) || !(0, SI.Tb)(AI),
            aI = XI ? FI : sI,
            KI = XI ? lI : WI;
          return jI("edts", void 0, [QI("elst", XI ? 1 : 0, 0, [sI(1), aI(AI), KI(eI), DI(1)])])
        }
      },
      tI = (II, LI) => jI("mdia", void 0, [gI(II, LI), kI(!0, PI[II.type], bI[II.type]), oI(II)]),
      gI = (II, LI) => {
        const eI = Te(He(II), II.timescale),
          AI = !(0, SI.Tb)(LI) || !(0, SI.Tb)(eI),
          XI = AI ? FI : sI;
        return QI("mdhd", +AI, 0, [XI(LI), XI(LI), sI(II.timescale), XI(eI), wI(Ke(II.track.metadata.languageCode ?? SI.y)), wI(0)])
      },
      PI = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      bI = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      kI = function(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return QI("hdlr", 0, 0, [II ? NI("mhlr") : sI(0), NI(LI), NI(AI), sI(0), sI(0), NI(eI, !0)])
      },
      oI = II => jI("minf", void 0, [IL[II.type](), LL(), XL(II)]),
      IL = {
        video: () => QI("vmhd", 0, 1, [wI(0), wI(0), wI(0), wI(0)]),
        audio: () => QI("smhd", 0, 0, [wI(0), wI(0)]),
        subtitle: () => QI("nmhd", 0, 0)
      },
      LL = () => jI("dinf", void 0, [eL()]),
      eL = () => QI("dref", 0, 0, [sI(1)], [AL()]),
      AL = () => QI("url ", 0, 1),
      XL = II => {
        const LI = II.compositionTimeOffsetTable.length > 1 || II.compositionTimeOffsetTable.some((II => 0 !== II.sampleCompositionTimeOffset));
        return jI("stbl", void 0, [aL(II), wL(II), LI ? FL(II) : null, LI ? lL(II) : null, UL(II), sL(II), WL(II), mL(II)])
      },
      aL = II => {
        let LI;
        if ("video" === II.type) LI = KL(Ie(II.track.source._codec, II.info.decoderConfig.codec), II);
        else if ("audio" === II.type) {
          const eI = ee(II.track.source._codec, II.info.decoderConfig.codec, II.muxer.isQuickTime);
          (0, SI.H)(eI), LI = yL(eI, II)
        } else "subtitle" === II.type && (LI = CL(Xe[II.track.source._codec], II));
        return (0, SI.H)(LI), QI("stsd", 0, 0, [sI(1)], [LI])
      },
      KL = (II, LI) => jI(II, [Array(6).fill(0), wI(1), wI(0), wI(0), Array(12).fill(0), wI(LI.info.width), wI(LI.info.height), sI(4718592), sI(4718592), sI(0), wI(1), CI(hI.c.length), NI(hI.c), Array(31 - hI.c.length).fill(0), wI(LI.info.hasAlphaChannel ? 32 : 24), mI(65535)], [Le[LI.track.source._codec]?.(LI) ?? null, fL(LI), (0, SI.$)(LI.info.decoderConfig.colorSpace) ? null : GL(LI), SL(LI)]),
      SL = II => 0 === II.avgBitrate && 0 === II.maxBitrate ? null : jI("btrt", [sI(0), sI(II.maxBitrate), sI(II.avgBitrate)]),
      fL = II => II.info.pixelAspectRatio.num === II.info.pixelAspectRatio.den ? null : jI("pasp", [sI(II.info.pixelAspectRatio.num), sI(II.info.pixelAspectRatio.den)]),
      GL = II => {
        const LI = II.info.decoderConfig.colorSpace;
        return jI("colr", [NI(II.muxer.isQuickTime ? "nclc" : "nclx"), wI(null != LI?.primaries ? SI.f[LI.primaries] : 2), wI(null != LI?.transfer ? SI.w[LI.transfer] : 2), wI(null != LI?.matrix ? SI.n[LI.matrix] : 2), II.muxer.isQuickTime ? [] : CI((LI?.fullRange ? 1 : 0) << 7)])
      },
      uL = II => {
        if (!II.info.decoderConfig) return null;
        const LI = II.info.decoderConfig,
          eI = LI.codec.split("."),
          AI = Number(eI[1]),
          XI = Number(eI[2]),
          aI = (Number(eI[3]) << 4) + ((eI[4] ? Number(eI[4]) : 1) << 1) + (eI[8] ? Number(eI[8]) : Number(LI.colorSpace?.fullRange ?? 0)),
          KI = eI[5] ? Number(eI[5]) : LI.colorSpace?.primaries ? SI.f[LI.colorSpace.primaries] : 1,
          fI = eI[6] ? Number(eI[6]) : LI.colorSpace?.transfer ? SI.w[LI.colorSpace.transfer] : 1,
          GI = eI[7] ? Number(eI[7]) : LI.colorSpace?.matrix ? SI.n[LI.colorSpace.matrix] : 1;
        return QI("vpcC", 1, 0, [CI(AI), CI(XI), CI(aI), CI(KI), CI(fI), CI(GI), wI(0)])
      },
      yL = (II, LI) => {
        let eI, AI = 0,
          aI = 16;
        const KI = XI.j.includes(LI.track.source._codec);
        if (KI) {
          const II = LI.track.source._codec,
            {
              sampleSize: eI
            } = (0, XI.H)(II);
          aI = 8 * eI, aI > 16 && (AI = 1)
        }
        if (LI.muxer.isQuickTime && (AI = 1), 0 === AI) eI = [Array(6).fill(0), wI(1), wI(AI), wI(0), sI(0), wI(LI.info.numberOfChannels), wI(aI), wI(0), wI(0), wI(LI.info.sampleRate < 65536 ? LI.info.sampleRate : 0), wI(0)];
        else {
          const II = KI ? 0 : -2;
          eI = [Array(6).fill(0), wI(1), wI(AI), wI(0), sI(0), wI(LI.info.numberOfChannels), wI(Math.min(aI, 16)), mI(II), wI(0), wI(LI.info.sampleRate < 65536 ? LI.info.sampleRate : 0), wI(0), KI ? [sI(1), sI(aI / 8), sI(LI.info.numberOfChannels * aI / 8)] : [sI(0), sI(0), sI(0)], sI(2)]
        }
        return jI(II, eI, [Ae(LI.track.source._codec, LI.muxer.isQuickTime)?.(LI) ?? null, SL(LI)])
      },
      TL = II => {
        let LI;
        switch (II.track.source._codec) {
          case "aac":
            LI = 64;
            break;
          case "mp3":
            LI = 107;
            break;
          case "vorbis":
            LI = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${II.track.source._codec}`)
        }
        let eI = [...CI(LI), ...CI(21), ...UI(0), ...sI(II.maxBitrate), ...sI(II.avgBitrate)];
        if (II.info.decoderConfig.description) {
          const LI = (0, SI.nd)(II.info.decoderConfig.description);
          eI = [...eI, ...CI(5), ...MI(LI.byteLength), ...LI]
        }
        return eI = [...wI(1), ...CI(0), ...CI(4), ...MI(eI.length), ...eI, ...CI(6), ...CI(1), ...CI(2)], eI = [...CI(3), ...MI(eI.length), ...eI], QI("esds", 0, 0, eI)
      },
      HL = II => jI("wave", void 0, [vL(II), cL(II), jI("\0\0\0\0")]),
      vL = II => jI("frma", [NI(ee(II.track.source._codec, II.info.decoderConfig.codec, II.muxer.isQuickTime))]),
      cL = II => {
        const {
          littleEndian: LI
        } = (0, XI.H)(II.track.source._codec);
        return jI("enda", [wI(+LI)])
      },
      JL = II => {
        let LI = II.info.numberOfChannels,
          eI = 3840,
          AI = II.info.sampleRate,
          XI = 0,
          aI = 0,
          KI = new Uint8Array(0);
        const fI = II.info.decoderConfig?.description;
        if (fI) {
          (0, SI.H)(fI.byteLength >= 18);
          const II = (0, SI.nd)(fI),
            GI = (0, cI.tb)(II);
          LI = GI.outputChannelCount, eI = GI.preSkip, AI = GI.inputSampleRate, XI = GI.outputGain, aI = GI.channelMappingFamily, GI.channelMappingTable && (KI = GI.channelMappingTable)
        }
        return jI("dOps", [CI(0), CI(LI), wI(eI), sI(AI), mI(XI), CI(aI), ...KI])
      },
      BL = II => {
        const LI = II.info.decoderConfig?.description;
        (0, SI.H)(LI);
        const eI = (0, SI.nd)(LI);
        return QI("dfLa", 0, 0, [...eI.subarray(4)])
      },
      hL = II => {
        const {
          littleEndian: LI,
          sampleSize: eI
        } = (0, XI.H)(II.track.source._codec);
        return QI("pcmC", 0, 0, [CI(+LI), CI(8 * eI)])
      },
      pL = II => {
        (0, SI.H)(II.info.primingPacket);
        const LI = (0, cI.hb)(II.info.primingPacket.data);
        if (!LI) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const eI = new Uint8Array(3),
          AI = new JI.c(eI);
        return AI.writeBits(2, LI.fscod), AI.writeBits(5, LI.bsid), AI.writeBits(3, LI.bsmod), AI.writeBits(3, LI.acmod), AI.writeBits(1, LI.lfeon), AI.writeBits(5, LI.bitRateCode), AI.writeBits(5, 0), jI("dac3", [...eI])
      },
      zL = II => {
        (0, SI.H)(II.info.primingPacket);
        const LI = (0, cI.ob)(II.info.primingPacket.data);
        if (!LI) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let eI = 16;
        for (const KI of LI.substreams) eI += 23, KI.numDepSub > 0 ? eI += 9 : eI += 1;
        const AI = Math.ceil(eI / 8),
          XI = new Uint8Array(AI),
          aI = new JI.c(XI);
        aI.writeBits(13, LI.dataRate), aI.writeBits(3, LI.substreams.length - 1);
        for (const KI of LI.substreams) aI.writeBits(2, KI.fscod), aI.writeBits(5, KI.bsid), aI.writeBits(1, 0), aI.writeBits(1, 0), aI.writeBits(3, KI.bsmod), aI.writeBits(3, KI.acmod), aI.writeBits(1, KI.lfeon), aI.writeBits(3, 0), aI.writeBits(4, KI.numDepSub), KI.numDepSub > 0 ? aI.writeBits(9, KI.chanLoc) : aI.writeBits(1, 0);
        return jI("dec3", [...XI])
      },
      dL = II => {
        (0, SI.H)(II.info.primingPacket);
        const LI = (0, cI.kb)(II.info.primingPacket.data);
        if (!LI) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return jI("ddts", [...(0, cI.r)(LI)])
      },
      CL = (II, LI) => jI(II, [Array(6).fill(0), wI(1)], [ae[LI.track.source._codec](LI), SL(LI)]),
      wL = II => QI("stts", 0, 0, [sI(II.timeToSampleTable.length), II.timeToSampleTable.map((II => [sI(II.sampleCount), sI(II.sampleDelta)]))]),
      mL = II => {
        if (II.samples.every((II => "key" === II.type))) return null;
        const LI = [...II.samples.entries()].filter((II => {
          let [, LI] = II;
          return "key" === LI.type
        }));
        return QI("stss", 0, 0, [sI(LI.length), LI.map((II => {
          let [LI] = II;
          return sI(LI + 1)
        }))])
      },
      UL = II => QI("stsc", 0, 0, [sI(II.compactlyCodedChunkTable.length), II.compactlyCodedChunkTable.map((II => [sI(II.firstChunk), sI(II.samplesPerChunk), sI(1)]))]),
      sL = II => {
        if ("audio" === II.type && II.info.requiresPcmTransformation) {
          const {
            sampleSize: LI
          } = (0, XI.H)(II.track.source._codec);
          return QI("stsz", 0, 0, [sI(LI * II.info.numberOfChannels), sI(II.samples.reduce(((LI, eI) => LI + Te(eI.duration, II.timescale)), 0))])
        }
        return QI("stsz", 0, 0, [sI(0), sI(II.samples.length), II.samples.map((II => sI(II.size)))])
      },
      WL = II => II.finalizedChunks.length > 0 && (0, SI.cc)(II.finalizedChunks).offset >= 2 ** 32 ? QI("co64", 0, 0, [sI(II.finalizedChunks.length), II.finalizedChunks.map((II => FI(II.offset)))]) : QI("stco", 0, 0, [sI(II.finalizedChunks.length), II.finalizedChunks.map((II => sI(II.offset)))]),
      FL = II => QI("ctts", 1, 0, [sI(II.compositionTimeOffsetTable.length), II.compositionTimeOffsetTable.map((II => [sI(II.sampleCount), WI(II.sampleCompositionTimeOffset)]))]),
      lL = II => {
        let LI = 1 / 0,
          eI = -1 / 0,
          AI = 1 / 0,
          XI = -1 / 0;
        (0, SI.H)(II.compositionTimeOffsetTable.length > 0), (0, SI.H)(II.samples.length > 0);
        for (let KI = 0; KI < II.compositionTimeOffsetTable.length; KI++) {
          const AI = II.compositionTimeOffsetTable[KI];
          LI = Math.min(LI, AI.sampleCompositionTimeOffset), eI = Math.max(eI, AI.sampleCompositionTimeOffset)
        }
        for (let KI = 0; KI < II.samples.length; KI++) {
          const LI = II.samples[KI];
          AI = Math.min(AI, Te(LI.timestamp, II.timescale)), XI = Math.max(XI, Te(LI.timestamp + LI.duration, II.timescale))
        }
        const aI = Math.max(-LI, 0);
        return XI >= 2 ** 31 ? null : QI("cslg", 0, 0, [WI(aI), WI(LI), WI(eI), WI(AI), WI(XI)])
      },
      nL = II => jI("mvex", void 0, II.map(DL)),
      DL = II => QI("trex", 0, 0, [sI(II.track.id), sI(1), sI(0), sI(0), sI(0)]),
      OL = (II, LI) => jI("moof", void 0, [ML(II), ...LI.map(ZL)]),
      ML = II => QI("mfhd", 0, 0, [sI(II)]),
      NL = II => {
        let LI = 0,
          eI = 0;
        const AI = "delta" === II.type;
        return eI |= +AI, LI |= AI ? 1 : 2, LI << 24 | eI << 16
      },
      ZL = II => jI("traf", void 0, [jL(II), QL(II), iL(II)]),
      jL = II => {
        (0, SI.H)(II.currentChunk);
        let LI = 0;
        LI |= 8, LI |= 16, LI |= 32, LI |= 131072;
        const eI = II.currentChunk.samples[1] ?? II.currentChunk.samples[0],
          AI = {
            duration: eI.timescaleUnitsToNextSample,
            size: eI.size,
            flags: NL(eI)
          };
        return QI("tfhd", 0, 131128, [sI(II.track.id), sI(AI.duration), sI(AI.size), sI(AI.flags)])
      },
      QL = II => ((0, SI.H)(II.currentChunk), QI("tfdt", 1, 0, [FI(Te(II.currentChunk.startTimestamp, II.timescale))])),
      iL = II => {
        (0, SI.H)(II.currentChunk);
        const LI = II.currentChunk.samples.map((II => II.timescaleUnitsToNextSample)),
          eI = II.currentChunk.samples.map((II => II.size)),
          AI = II.currentChunk.samples.map(NL),
          XI = II.currentChunk.samples.map((LI => Te(LI.timestamp - LI.decodeTimestamp, II.timescale))),
          aI = new Set(LI),
          KI = new Set(eI),
          fI = new Set(AI),
          GI = new Set(XI),
          uI = 2 === fI.size && AI[0] !== AI[1],
          yI = aI.size > 1,
          TI = KI.size > 1,
          HI = !uI && fI.size > 1,
          vI = GI.size > 1 || [...GI].some((II => 0 !== II));
        let cI = 0;
        return cI |= 1, cI |= 4 * +uI, cI |= 256 * +yI, cI |= 512 * +TI, cI |= 1024 * +HI, cI |= 2048 * +vI, QI("trun", 1, cI, [sI(II.currentChunk.samples.length), sI(II.currentChunk.offset - II.currentChunk.moofOffset || 0), uI ? sI(AI[0]) : [], II.currentChunk.samples.map(((II, aI) => [yI ? sI(LI[aI]) : [], TI ? sI(eI[aI]) : [], HI ? sI(AI[aI]) : [], vI ? WI(XI[aI]) : []]))])
      },
      VL = II => QI("tfra", 1, 0, [sI(II.track.id), sI(63), sI(II.finalizedChunks.length), II.finalizedChunks.map((LI => [FI(Te(LI.samples[0].timestamp, II.timescale)), FI(LI.moofOffset), sI(LI.trafIndex + 1), sI(1), sI(1)]))]),
      EL = () => QI("mfro", 0, 0, [sI(0)]),
      xL = () => jI("vtte"),
      YL = (II, LI, eI, AI, XI) => jI("vttc", void 0, [null !== XI ? jI("vsid", [WI(XI)]) : null, null !== eI ? jI("iden", [...SI.dd.encode(eI)]) : null, null !== LI ? jI("ctim", [...SI.dd.encode((0, BI.f)(LI))]) : null, null !== AI ? jI("sttg", [...SI.dd.encode(AI)]) : null, jI("payl", [...SI.dd.encode(II)])]),
      rL = II => jI("vtta", [...SI.dd.encode(II)]),
      RL = II => {
        const LI = [],
          eI = II.format._options.metadataFormat ?? "auto",
          AI = II.output._metadataTags;
        if ("mdir" === eI || "auto" === eI && !II.isQuickTime) {
          const II = bL(AI);
          II && LI.push(II)
        } else if ("mdta" === eI) {
          const II = kL(AI);
          II && LI.push(II)
        } else("udta" === eI || "auto" === eI && II.isQuickTime) && qL(LI, II.output._metadataTags);
        return 0 === LI.length ? null : jI("udta", void 0, LI)
      },
      qL = (II, LI) => {
        for (const {
            key: eI,
            value: AI
          }
          of(0, SI._b)(LI)) switch (eI) {
          case "title":
            II.push(tL("\xa9nam", AI));
            break;
          case "description":
            II.push(tL("\xa9des", AI));
            break;
          case "artist":
            II.push(tL("\xa9ART", AI));
            break;
          case "album":
            II.push(tL("\xa9alb", AI));
            break;
          case "albumArtist":
            II.push(tL("albr", AI));
            break;
          case "genre":
            II.push(tL("\xa9gen", AI));
            break;
          case "date":
            II.push(tL("\xa9day", AI.toISOString().slice(0, 10)));
            break;
          case "comment":
            II.push(tL("\xa9cmt", AI));
            break;
          case "lyrics":
            II.push(tL("\xa9lyr", AI));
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
            (0, SI.G)(eI)
        }
        if (LI.raw)
          for (const eI in LI.raw) {
            const AI = LI.raw[eI];
            null == AI || 4 !== eI.length || II.some((II => II.type === eI)) || ("string" === typeof AI ? II.push(tL(eI, AI)) : AI instanceof Uint8Array && II.push(jI(eI, Array.from(AI))))
          }
      },
      tL = (II, LI) => {
        const eI = SI.dd.encode(LI);
        return jI(II, [wI(eI.length), wI(Ke("und")), Array.from(eI)])
      },
      gL = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      PL = (II, LI) => {
        const eI = [];
        for (const {
            key: AI,
            value: XI
          }
          of(0, SI._b)(II)) switch (AI) {
          case "title":
            eI.push({
              key: LI ? "title" : "\xa9nam",
              value: oL(XI)
            });
            break;
          case "description":
            eI.push({
              key: LI ? "description" : "\xa9des",
              value: oL(XI)
            });
            break;
          case "artist":
            eI.push({
              key: LI ? "artist" : "\xa9ART",
              value: oL(XI)
            });
            break;
          case "album":
            eI.push({
              key: LI ? "album" : "\xa9alb",
              value: oL(XI)
            });
            break;
          case "albumArtist":
            eI.push({
              key: LI ? "album_artist" : "aART",
              value: oL(XI)
            });
            break;
          case "comment":
            eI.push({
              key: LI ? "comment" : "\xa9cmt",
              value: oL(XI)
            });
            break;
          case "genre":
            eI.push({
              key: LI ? "genre" : "\xa9gen",
              value: oL(XI)
            });
            break;
          case "beatsPerMinute":
            LI || eI.push({
              key: "tmpo",
              value: jI("data", [sI(21), sI(0), wI(XI)])
            });
            break;
          case "lyrics":
            eI.push({
              key: LI ? "lyrics" : "\xa9lyr",
              value: oL(XI)
            });
            break;
          case "date":
            eI.push({
              key: LI ? "date" : "\xa9day",
              value: oL(XI.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const II of XI) "coverFront" === II.kind && eI.push({
              key: "covr",
              value: jI("data", [sI(gL[II.mimeType] ?? 0), sI(0), Array.from(II.data)])
            });
            break;
          case "trackNumber":
            if (LI) {
              const LI = void 0 !== II.tracksTotal ? `${XI}/${II.tracksTotal}` : XI.toString();
              eI.push({
                key: "track",
                value: oL(LI)
              })
            } else eI.push({
              key: "trkn",
              value: jI("data", [sI(0), sI(0), wI(0), wI(XI), wI(II.tracksTotal ?? 0), wI(0)])
            });
            break;
          case "discNumber":
            LI || eI.push({
              key: "disc",
              value: jI("data", [sI(0), sI(0), wI(0), wI(XI), wI(II.discsTotal ?? 0), wI(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, SI.G)(AI)
        }
        if (II.raw)
          for (const AI in II.raw) {
            const XI = II.raw[AI];
            null == XI || !LI && 4 !== AI.length || eI.some((II => II.key === AI)) || ("string" === typeof XI ? eI.push({
              key: AI,
              value: oL(XI)
            }) : XI instanceof Uint8Array ? eI.push({
              key: AI,
              value: jI("data", [sI(0), sI(0), Array.from(XI)])
            }) : XI instanceof HI.d && eI.push({
              key: AI,
              value: jI("data", [sI(gL[XI.mimeType] ?? 0), sI(0), Array.from(XI.data)])
            }))
          }
        return eI
      },
      bL = II => {
        const LI = PL(II, !1);
        return 0 === LI.length ? null : QI("meta", 0, 0, void 0, [kI(!1, "mdir", "", "appl"), jI("ilst", void 0, LI.map((II => jI(II.key, void 0, [II.value]))))])
      },
      kL = II => {
        const LI = PL(II, !0);
        return 0 === LI.length ? null : jI("meta", void 0, [kI(!1, "mdta", ""), QI("keys", 0, 0, [sI(LI.length)], LI.map((II => jI("mdta", [...SI.dd.encode(II.key)])))), jI("ilst", void 0, LI.map(((II, LI) => {
          const eI = String.fromCharCode(...sI(LI + 1));
          return jI(eI, void 0, [II.value])
        })))])
      },
      oL = II => jI("data", [sI(1), sI(0), ...SI.dd.encode(II)]),
      Ie = (II, LI) => {
        switch (II) {
          case "avc":
            return LI.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return LI
        }
      },
      Le = {
        avc: II => II.info.decoderConfig && jI("avcC", [...(0, SI.nd)(II.info.decoderConfig.description)]),
        hevc: II => II.info.decoderConfig && jI("hvcC", [...(0, SI.nd)(II.info.decoderConfig.description)]),
        vp8: uL,
        vp9: uL,
        av1: II => jI("av1C", (0, XI.z)(II.info.decoderConfig.codec)),
        prores: null
      },
      ee = (II, LI, eI) => {
        switch (II) {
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
            return LI
        }
        if (eI) switch (II) {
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
        } else switch (II) {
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
      Ae = (II, LI) => {
        switch (II) {
          case "aac":
          case "mp3":
          case "vorbis":
            return TL;
          case "opus":
            return JL;
          case "flac":
            return BL;
          case "ac3":
            return pL;
          case "eac3":
            return zL;
          case "dts":
            return dL
        }
        if (LI) switch (II) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return HL
        } else switch (II) {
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
            return hL
        }
        return null
      },
      Xe = {
        webvtt: "wvtt"
      },
      ae = {
        webvtt: II => jI("vttC", [...SI.dd.encode(II.info.config.description)])
      },
      Ke = II => {
        (0, SI.H)(3 === II.length);
        let LI = 0;
        for (let eI = 0; eI < 3; eI++) LI <<= 5, LI += II.charCodeAt(eI) - 96;
        return LI
      };
    var Se = eI(42941),
      fe = eI(42945);
    const Ge = II => {
        const LI = II.filePos,
          eI = uI(II, 9),
          AI = new JI.c(eI);
        if (4095 !== AI.readBits(12)) return null;
        AI.skipBits(1);
        if (0 !== AI.readBits(2)) return null;
        const XI = AI.readBits(1),
          aI = AI.readBits(2) + 1,
          KI = AI.readBits(4);
        if (15 === KI) return null;
        AI.skipBits(1);
        const SI = AI.readBits(3);
        if (0 === SI) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        AI.skipBits(1), AI.skipBits(1), AI.skipBits(1), AI.skipBits(1);
        const fI = AI.readBits(13);
        AI.skipBits(11);
        const GI = AI.readBits(2) + 1;
        if (1 !== GI) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let yI = null;
        return 1 === XI ? II.filePos -= 2 : yI = AI.readBits(16), {
          objectType: aI,
          samplingFrequencyIndex: KI,
          channelConfiguration: SI,
          frameLength: fI,
          numberOfAacFrames: GI,
          crcCheck: yI,
          startPos: LI
        }
      },
      ue = 57600,
      ye = II => {
        const LI = {},
          eI = II.track;
        return void 0 !== eI.metadata.name && (LI.name = eI.metadata.name), LI
      },
      Te = function(II, LI) {
        const eI = II * LI;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(eI) : eI
      },
      He = II => {
        if (0 === II.samples.length) return 0;
        let LI = 1 / 0,
          eI = -1 / 0;
        for (let AI = 0; AI < II.samples.length; AI++) {
          const XI = II.samples[AI];
          XI.timestamp < LI && (LI = XI.timestamp), XI.timestamp + XI.duration > eI && (eI = XI.timestamp + XI.duration)
        }
        return LI === 1 / 0 ? 0 : eI - LI
      };
    class ve extends vI {
      constructor(II, LI) {
        super(II), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new fe.d, this.auxWriter = new Se.c(this.auxTarget, !1), this.auxBoxWriter = new pI(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, SI.Cc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = LI, this.formatOptions = {
          ...LI._options
        }, this.isQuickTime = LI instanceof je, this.isCmaf = LI instanceof Ze, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (LI instanceof Ze ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const II = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((II => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : II instanceof fe.d)), this.boxWriter = new pI(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof fe.d && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const II = await this.output._getInitTarget(),
            LI = new Se.c(II, !0);
          LI.start(), this.initWriter = LI, this.initBoxWriter = new pI(LI)
        }
        const LI = this.output.tracks.some((II => II.isVideoTrack() && "avc" === II.source._codec));
        {
          const II = this.initBoxWriter ?? this.boxWriter;
          if ((0, SI.H)(II), this.formatOptions.onFtyp && II.writer.startTrackingWrites(), II.writeBox((II => {
              const LI = 512;
              return II.isQuickTime ? jI("ftyp", [NI("qt  "), sI(LI), NI("qt  ")]) : II.fragmented ? II.cmaf ? jI("ftyp", [NI("iso5"), sI(LI), NI("iso5"), NI("iso6"), NI("mp41"), NI("cmfc"), NI("dash")]) : jI("ftyp", [NI("iso5"), sI(LI), NI("iso5"), NI("iso6"), NI("mp41")]) : jI("ftyp", [NI("isom"), sI(LI), NI("isom"), II.holdsAvc ? NI("avc1") : [], NI("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: LI,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: LI,
              start: eI
            } = II.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(LI, eI)
          }
          this.ftypSize = II.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const eI of this.output.tracks)
            if (void 0 === eI.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, SI.H)(this.writer), (0, SI.H)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = EI(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const eI of this.output.tracks) eI.isVideoTrack() && eI.metadata.decoderConfig ? this.getVideoTrackData(eI, eI.metadata.primingPacket ?? null, {
          decoderConfig: eI.metadata.decoderConfig
        }) : eI.isAudioTrack() && eI.metadata.decoderConfig && this.getAudioTrackData(eI, eI.metadata.primingPacket ?? null, {
          decoderConfig: eI.metadata.decoderConfig
        });
        II()
      }
      allTracksAreKnown() {
        for (const II of this.output.tracks)
          if (!II.source._closed && !this.trackDatas.some((LI => LI.track === II))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const II = this.trackDatas.map((II => {
          if ("video" === II.type) return II.info.decoderConfig.codec;
          if ("audio" === II.type) return II.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [II.track.source._codec]
        }));
        return (II => {
          let LI = (II.hasVideo ? "video/" : II.hasAudio ? "audio/" : "application/") + (II.isQuickTime ? "quicktime" : "mp4");
          II.codecStrings.length > 0 && (LI += `; codecs="${[...new Set(II.codecStrings)].join(", ")}"`);
          return LI
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((II => "video" === II.type)),
          hasAudio: this.trackDatas.some((II => "audio" === II.type)),
          codecStrings: II
        })
      }
      getVideoTrackData(II, LI, eI) {
        const AI = this.trackDatas.find((LI => LI.track === II));
        if (AI) return AI;
        (0, XI.M)(eI, II.source._codec), (0, SI.H)(eI), (0, SI.H)(eI.decoderConfig);
        const aI = {
          ...eI.decoderConfig
        };
        (0, SI.H)(void 0 !== aI.codedWidth), (0, SI.H)(void 0 !== aI.codedHeight);
        let KI = !1;
        if ("avc" !== II.source._codec || aI.description) {
          if ("hevc" === II.source._codec && !aI.description) {
            if (!LI) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const II = (0, cI.U)(LI.data);
            if (!II) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            aI.description = (0, cI.Bb)(II), KI = !0
          }
        } else {
          if (!LI) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const II = (0, cI.O)(LI.data);
          if (!II) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          aI.description = (0, cI.yb)(II), KI = !0
        }
        const fI = (0, SI.db)(1 / (II.metadata.frameRate ?? ue), 1e6).den,
          GI = aI.displayAspectWidth,
          uI = aI.displayAspectHeight,
          yI = void 0 === GI || void 0 === uI ? {
            num: 1,
            den: 1
          } : (0, SI.ad)({
            num: GI * aI.codedHeight,
            den: uI * aI.codedWidth
          }),
          TI = "ap4h" === aI.codec || "ap4x" === aI.codec,
          HI = {
            muxer: this,
            track: II,
            type: "video",
            info: {
              width: aI.codedWidth,
              height: aI.codedHeight,
              pixelAspectRatio: yI,
              decoderConfig: aI,
              requiresAnnexBTransformation: KI,
              hasAlphaChannel: TI
            },
            timescale: fI,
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
            avgBitrate: II.source._nominalBitrate ?? II.metadata.averageBitrate ?? 0,
            maxBitrate: II.source._nominalBitrate ?? II.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(HI), this.trackDatas.sort(((II, LI) => II.track.id - LI.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), HI
      }
      getAudioTrackData(II, LI, eI) {
        const aI = this.trackDatas.find((LI => LI.track === II));
        if (aI) return aI;
        (0, XI.I)(eI, II.source._codec), (0, SI.H)(eI), (0, SI.H)(eI.decoderConfig);
        const KI = {
          ...eI.decoderConfig
        };
        let GI = !1;
        if ("aac" === II.source._codec && !KI.description) {
          if (!LI) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const II = Ge(fI.tempFromBytes(LI.data));
          if (!II) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const eI = AI.d[II.samplingFrequencyIndex],
            XI = AI.b[II.channelConfiguration];
          if (void 0 === eI || void 0 === XI) throw new Error("Invalid ADTS frame header.");
          KI.description = (0, AI.e)({
            objectType: II.objectType,
            outputSampleRate: eI,
            outputNumberOfChannels: XI
          }), GI = !0
        }
        if (!LI) {
          if ("ac3" === II.source._codec || "eac3" === II.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === II.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const uI = {
          muxer: this,
          track: II,
          type: "audio",
          info: {
            numberOfChannels: eI.decoderConfig.numberOfChannels,
            sampleRate: eI.decoderConfig.sampleRate,
            decoderConfig: KI,
            requiresPcmTransformation: !this.isFragmented && XI.j.includes(II.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: GI,
            primingPacket: LI
          },
          timescale: KI.sampleRate,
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
          avgBitrate: II.source._nominalBitrate ?? II.metadata.averageBitrate ?? 0,
          maxBitrate: II.source._nominalBitrate ?? II.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(uI), this.trackDatas.sort(((II, LI) => II.track.id - LI.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), uI
      }
      getSubtitleTrackData(II, LI) {
        const eI = this.trackDatas.find((LI => LI.track === II));
        if (eI) return eI;
        (0, XI.L)(LI), (0, SI.H)(LI), (0, SI.H)(LI.config);
        const AI = {
          muxer: this,
          track: II,
          type: "subtitle",
          info: {
            config: LI.config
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
          avgBitrate: II.source._nominalBitrate ?? II.metadata.averageBitrate ?? 0,
          maxBitrate: II.source._nominalBitrate ?? II.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(AI), this.trackDatas.sort(((II, LI) => II.track.id - LI.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), AI
      }
      async addEncodedVideoPacket(II, LI, eI) {
        const AI = await this.mutex.acquire();
        try {
          const AI = this.getVideoTrackData(II, LI, eI);
          let XI = LI.data;
          if (AI.info.requiresAnnexBTransformation) {
            const II = [...(0, cI.db)(XI)].map((II => XI.subarray(II.offset, II.offset + II.length)));
            if (0 === II.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            XI = (0, cI.w)(II, 4)
          }
          this.validateTimestamp(AI.track, LI.timestamp, "key" === LI.type);
          const aI = this.createSampleForTrack(AI, XI, LI.timestamp, LI.duration, LI.type);
          await this.registerSample(AI, aI)
        } finally {
          AI()
        }
      }
      async addEncodedAudioPacket(II, LI, eI) {
        const AI = await this.mutex.acquire();
        try {
          const AI = this.getAudioTrackData(II, LI, eI);
          let aI = LI.data;
          if (AI.info.requiresAdtsStripping) {
            const II = Ge(fI.tempFromBytes(aI));
            if (!II) throw new Error("Expected ADTS frame, didn't get one.");
            const LI = null === II.crcCheck ? 7 : 9;
            aI = aI.subarray(LI)
          }
          this.validateTimestamp(AI.track, LI.timestamp, "key" === LI.type);
          let KI = LI.timestamp,
            SI = LI.duration;
          if (AI.info.requiresPcmTransformation) {
            const II = (0, XI.H)(AI.info.decoderConfig.codec).sampleSize * AI.info.numberOfChannels;
            if (SI = aI.byteLength / II / AI.info.sampleRate, null !== AI.info.expectedNextPcmPacketTimestamp) {
              const II = KI - AI.info.expectedNextPcmPacketTimestamp;
              if (II < .01) KI = AI.info.expectedNextPcmPacketTimestamp;
              else {
                const LI = await this.padWithSilence(AI, AI.info.expectedNextPcmPacketTimestamp, II);
                KI = AI.info.expectedNextPcmPacketTimestamp + LI
              }
            }
            AI.info.expectedNextPcmPacketTimestamp = KI + SI
          }
          const GI = this.createSampleForTrack(AI, aI, KI, SI, LI.type);
          await this.registerSample(AI, GI)
        } finally {
          AI()
        }
      }
      async padWithSilence(II, LI, eI) {
        const AI = Te(eI, II.timescale);
        if (eI = AI / II.timescale, AI > 0) {
          const {
            sampleSize: aI,
            silentValue: KI
          } = (0, XI.H)(II.info.decoderConfig.codec), SI = AI * II.info.numberOfChannels, fI = new Uint8Array(aI * SI).fill(KI), GI = this.createSampleForTrack(II, new Uint8Array(fI.buffer), LI, eI, "key");
          await this.registerSample(II, GI)
        }
        return eI
      }
      async addSubtitleCue(II, LI, eI) {
        const AI = await this.mutex.acquire();
        try {
          const AI = this.getSubtitleTrackData(II, eI);
          this.validateTimestamp(AI.track, LI.timestamp, !0), "webvtt" === II.source._codec && (AI.cueQueue.push(LI), await this.processWebVTTCues(AI, LI.timestamp))
        } finally {
          AI()
        }
      }
      async processWebVTTCues(II, LI) {
        for (; II.cueQueue.length > 0;) {
          II.lastCueEndTimestamp ??= Math.min(0, II.cueQueue[0].timestamp);
          const eI = new Set([]);
          for (const GI of II.cueQueue)(0, SI.H)(GI.timestamp <= LI), (0, SI.H)(II.lastCueEndTimestamp <= GI.timestamp + GI.duration), eI.add(Math.max(GI.timestamp, II.lastCueEndTimestamp)), eI.add(GI.timestamp + GI.duration);
          const AI = [...eI].sort(((II, LI) => II - LI)),
            XI = AI[0],
            aI = AI[1] ?? XI;
          if (LI < aI) break;
          if (II.lastCueEndTimestamp < XI) {
            this.auxWriter.seek(0);
            const LI = xL();
            this.auxBoxWriter.writeBox(LI);
            const eI = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              AI = this.createSampleForTrack(II, eI, II.lastCueEndTimestamp, XI - II.lastCueEndTimestamp, "key");
            await this.registerSample(II, AI), II.lastCueEndTimestamp = XI
          }
          this.auxWriter.seek(0);
          for (let LI = 0; LI < II.cueQueue.length; LI++) {
            const eI = II.cueQueue[LI];
            if (eI.timestamp >= aI) break;
            BI.j.lastIndex = 0;
            const AI = BI.j.test(eI.text),
              KI = eI.timestamp + eI.duration;
            let SI = II.cueToSourceId.get(eI);
            if (void 0 === SI && aI < KI && (SI = II.nextSourceId++, II.cueToSourceId.set(eI, SI)), eI.notes) {
              const II = rL(eI.notes);
              this.auxBoxWriter.writeBox(II)
            }
            const fI = YL(eI.text, AI ? XI : null, eI.identifier ?? null, eI.settings ?? null, SI ?? null);
            this.auxBoxWriter.writeBox(fI), KI === aI && II.cueQueue.splice(LI--, 1)
          }
          const KI = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            fI = this.createSampleForTrack(II, KI, XI, aI - XI, "key");
          await this.registerSample(II, fI), II.lastCueEndTimestamp = aI
        }
      }
      createSampleForTrack(II, LI, eI, AI, XI) {
        return {
          timestamp: eI,
          decodeTimestamp: eI,
          duration: AI,
          data: LI,
          size: LI.byteLength,
          type: XI,
          timescaleUnitsToNextSample: Te(AI, II.timescale)
        }
      }
      processTimestamps(II, LI) {
        if (0 === II.timestampProcessingQueue.length) return;
        if ("audio" === II.type && II.info.requiresPcmTransformation) {
          (0, SI.H)(!this.isFragmented), II.startTimestampOffset ??= II.timestampProcessingQueue[0].timestamp;
          let LI = 0;
          for (let eI = 0; eI < II.timestampProcessingQueue.length; eI++) {
            const AI = II.timestampProcessingQueue[eI];
            LI += Te(AI.duration, II.timescale)
          }
          if (0 === II.timeToSampleTable.length) II.timeToSampleTable.push({
            sampleCount: LI,
            sampleDelta: 1
          });
          else {
            (0, SI.cc)(II.timeToSampleTable).sampleCount += LI
          }
          return void(II.timestampProcessingQueue.length = 0)
        }
        const eI = II.timestampProcessingQueue.map((II => II.timestamp)).sort(((II, LI) => II - LI));
        this.isFragmented ? II.startTimestampOffset ??= Math.min(eI[0], 0) : II.startTimestampOffset ??= eI[0];
        for (let AI = 0; AI < II.timestampProcessingQueue.length; AI++) {
          const LI = II.timestampProcessingQueue[AI];
          LI.decodeTimestamp = eI[AI];
          const XI = Te(LI.timestamp - LI.decodeTimestamp, II.timescale),
            aI = Te(LI.duration, II.timescale);
          if (null !== II.lastTimescaleUnits) {
            (0, SI.H)(II.lastSample);
            const eI = Te(LI.decodeTimestamp, II.timescale, !1),
              AI = Math.round(eI - II.lastTimescaleUnits);
            if ((0, SI.H)(AI >= 0), II.lastTimescaleUnits += AI, II.lastSample.timescaleUnitsToNextSample = AI, !this.isFragmented) {
              let LI = (0, SI.cc)(II.timeToSampleTable);
              if ((0, SI.H)(LI), 1 === LI.sampleCount) {
                LI.sampleDelta = AI;
                const eI = II.timeToSampleTable[II.timeToSampleTable.length - 2];
                eI && eI.sampleDelta === AI && (eI.sampleCount++, II.timeToSampleTable.pop(), LI = eI)
              } else LI.sampleDelta !== AI && (LI.sampleCount--, II.timeToSampleTable.push(LI = {
                sampleCount: 1,
                sampleDelta: AI
              }));
              LI.sampleDelta === aI ? LI.sampleCount++ : II.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: aI
              });
              const eI = (0, SI.cc)(II.compositionTimeOffsetTable);
              (0, SI.H)(eI), eI.sampleCompositionTimeOffset === XI ? eI.sampleCount++ : II.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: XI
              })
            }
          } else II.lastTimescaleUnits = Te(LI.decodeTimestamp, II.timescale, !1), this.isFragmented || (II.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: aI
          }), II.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: XI
          }));
          II.lastSample = LI
        }
        if (II.timestampProcessingQueue.length = 0, (0, SI.H)(II.lastSample), (0, SI.H)(null !== II.lastTimescaleUnits), void 0 !== LI && 0 === II.lastSample.timescaleUnitsToNextSample) {
          (0, SI.H)("key" === LI.type);
          const eI = Te(LI.timestamp, II.timescale, !1),
            AI = Math.round(eI - II.lastTimescaleUnits);
          II.lastSample.timescaleUnitsToNextSample = AI
        }
      }
      async registerSample(II, LI) {
        "key" === LI.type && this.processTimestamps(II, LI), II.timestampProcessingQueue.push(LI), this.isFragmented ? (II.sampleQueue.push(LI), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(II, LI) : await this.addSampleToTrack(II, LI)
      }
      async addSampleToTrack(II, LI) {
        if (!this.isFragmented && (II.samples.push(LI), "reserve" === this.fastStart)) {
          const LI = II.track.metadata.maximumPacketCount;
          if ((0, SI.H)(void 0 !== LI), II.samples.length > LI) throw new Error(`Track #${II.track.id} has already reached the maximum packet count (${LI}). Either add less packets or increase the maximum packet count.`)
        }
        let eI = !1;
        if (II.currentChunk) {
          II.currentChunk.startTimestamp = Math.min(II.currentChunk.startTimestamp, LI.timestamp);
          const AI = LI.timestamp - II.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const XI = this.trackDatas.every((eI => {
              if (II === eI) return "key" === LI.type;
              const AI = eI.sampleQueue[0];
              return AI ? "key" === AI.type : eI.closed
            }));
            AI >= this.minimumFragmentDuration && XI && LI.timestamp > this.maxWrittenTimestamp && (eI = !0, await this.finalizeFragment())
          } else eI = AI >= .5
        } else eI = !0;
        eI && (II.currentChunk && await this.finalizeCurrentChunk(II), II.currentChunk = {
          startTimestamp: LI.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, SI.H)(II.currentChunk), II.currentChunk.samples.push(LI), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, LI.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, LI.timestamp + LI.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, LI.timestamp))
      }
      async finalizeCurrentChunk(II) {
        if ((0, SI.H)(!this.isFragmented), (0, SI.H)(this.writer), !II.currentChunk) return;
        II.finalizedChunks.push(II.currentChunk), this.finalizedChunks.push(II.currentChunk);
        let LI = II.currentChunk.samples.length;
        if ("audio" === II.type && II.info.requiresPcmTransformation && (LI = II.currentChunk.samples.reduce(((LI, eI) => LI + Te(eI.duration, II.timescale)), 0)), 0 !== II.compactlyCodedChunkTable.length && (0, SI.cc)(II.compactlyCodedChunkTable).samplesPerChunk === LI || II.compactlyCodedChunkTable.push({
            firstChunk: II.finalizedChunks.length,
            samplesPerChunk: LI
          }), "in-memory" !== this.fastStart) {
          II.currentChunk.offset = this.writer.getPos();
          for (const LI of II.currentChunk.samples)(0, SI.H)(LI.data), this.writer.write(LI.data), LI.data = null;
          await this.writer.flush()
        } else II.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, SI.H)(this.isFragmented), II || this.allTracksAreKnown()) II: for (;;) {
          let LI = null,
            eI = 1 / 0;
          for (const XI of this.trackDatas) {
            if (!II && 0 === XI.sampleQueue.length && !XI.closed) break II;
            XI.sampleQueue.length > 0 && XI.sampleQueue[0].timestamp < eI && (LI = XI, eI = XI.sampleQueue[0].timestamp)
          }
          if (!LI) break;
          const AI = LI.sampleQueue.shift();
          await this.addSampleToTrack(LI, AI)
        }
      }
      async finalizeFragment() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, SI.H)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const II = this.initBoxWriter ?? this.boxWriter;
          (0, SI.H)(II), this.formatOptions.onMoov && II.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const LI = xI(this);
          if (II.writeBox(LI), this.formatOptions.onMoov) {
            const {
              data: LI,
              start: eI
            } = II.writer.stopTrackingWrites();
            this.formatOptions.onMoov(LI, eI)
          }
          if (this.isCmaf) {
            (0, SI.H)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new pI(this.writer);
            const II = this.boxWriter.measureBox(iI()),
              LI = this.boxWriter.measureBox(VI(this, 0));
            this.segmentHeaderSize = II + LI, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, SI.H)(this.writer), (0, SI.H)(this.boxWriter);
        const LI = this.trackDatas.filter((II => II.currentChunk));
        if (0 === LI.length) return void(II && await this.writer.flush());
        const eI = this.nextFragmentNumber++,
          AI = OL(eI, LI),
          XI = this.writer.getPos(),
          aI = XI + this.boxWriter.measureBox(AI);
        let KI = aI + 8,
          fI = 1 / 0;
        for (let HI = 0; HI < LI.length; HI++) {
          const II = LI[HI];
          (0, SI.H)(II.currentChunk), (0, SI.H)(null !== II.startTimestampOffset), II.currentChunk.offset = KI, II.currentChunk.moofOffset = XI, II.currentChunk.trafIndex = HI, II.currentChunk.startTimestamp -= II.startTimestampOffset;
          for (const LI of II.currentChunk.samples) KI += LI.size, LI.timestamp -= II.startTimestampOffset, LI.decodeTimestamp -= II.startTimestampOffset;
          fI = Math.min(fI, II.currentChunk.startTimestamp)
        }
        const GI = KI - aI,
          uI = GI >= 2 ** 32;
        if (uI)
          for (const SI of LI) SI.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const yI = OL(eI, LI);
        if (this.boxWriter.writeBox(yI), this.formatOptions.onMoof) {
          const {
            data: II,
            start: LI
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(II, LI, fI)
        }(0, SI.H)(this.writer.getPos() === aI), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const TI = EI(uI);
        TI.size = GI, this.boxWriter.writeBox(TI), this.writer.seek(aI + (uI ? 16 : 8));
        for (const SI of LI)
          for (const II of SI.currentChunk.samples) this.writer.write(II.data), II.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: II,
            start: LI
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(II, LI)
        }
        for (const SI of LI) SI.finalizedChunks.push(SI.currentChunk), this.finalizedChunks.push(SI.currentChunk), SI.currentChunk = null;
        II && await this.writer.flush()
      }
      async registerSampleFastStartReserve(II, LI) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(II, LI)) : II.sampleQueue.push(LI)
      }
      async createFastStartReserveMdat() {
        (0, SI.H)(this.writer), (0, SI.H)(this.boxWriter), this.ensureOneEnabledTrack();
        const II = xI(this),
          LI = this.boxWriter.measureBox(II) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, SI.H)(null !== this.ftypSize), this.writer.seek(this.ftypSize + LI), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = EI(!0), this.boxWriter.writeBox(this.mdat);
        for (const eI of this.trackDatas) {
          for (const II of eI.sampleQueue) await this.addSampleToTrack(eI, II);
          eI.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, SI.H)("reserve" === this.fastStart);
        let II = 0;
        for (const LI of this.trackDatas) {
          const eI = LI.track.metadata.maximumPacketCount;
          (0, SI.H)(void 0 !== eI), II += 8 * Math.ceil(2 / 3 * eI), II += 4 * eI, II += 8 * Math.ceil(2 / 3 * eI), II += 12 * Math.ceil(2 / 3 * eI), II += 4 * eI, II += 8 * eI
        }
        return II
      }
      async onTrackClose(II) {
        const LI = await this.mutex.acquire(),
          eI = this.trackDatas.find((LI => LI.track === II));
        eI && (eI.closed = !0, "subtitle" === eI.type && "webvtt" === II.source._codec && await this.processWebVTTCues(eI, 1 / 0), this.processTimestamps(eI)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), LI()
      }
      ensureOneEnabledTrack() {
        for (const II of ["video", "audio", "subtitle"]) {
          const LI = this.trackDatas.filter((LI => LI.type === II));
          if (0 === LI.length) continue;
          if (!LI.some((II => !1 !== II.track.metadata.disposition?.default))) {
            const II = LI[0];
            II.track.metadata.disposition = {
              ...II.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, SI.H)(this.isFragmented);
        const II = await this.mutex.acquire();
        try {
          for (const II of this.trackDatas) "subtitle" === II.type && "webvtt" === II.track.source._codec && await this.processWebVTTCues(II, 1 / 0), this.processTimestamps(II);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          II()
        }
      }
      async finalize() {
        const II = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const eI of this.trackDatas) eI.closed = !0, "subtitle" === eI.type && "webvtt" === eI.track.source._codec && await this.processWebVTTCues(eI, 1 / 0), this.processTimestamps(eI);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const eI of this.trackDatas) {
            await this.finalizeCurrentChunk(eI);
            const II = He(eI);
            if (II > 0) {
              let LI = 0;
              for (const II of eI.samples) LI += II.size;
              eI.avgBitrate = Math.round(8 * LI / II)
            } else eI.avgBitrate = 0;
            let LI = 0,
              AI = 0,
              XI = 0;
            for (let aI = 0; aI < eI.samples.length; aI++) {
              const II = eI.samples[aI];
              for (AI += II.size; II.decodeTimestamp - eI.samples[LI].decodeTimestamp >= 1;) AI -= eI.samples[LI].size, LI++;
              XI = Math.max(XI, AI)
            }
            if (eI.maxBitrate = 8 * XI, null !== eI.startTimestampOffset)
              for (let aI = 0; aI < eI.samples.length; aI++) {
                const II = eI.samples[aI];
                II.timestamp -= eI.startTimestampOffset, II.decodeTimestamp -= eI.startTimestampOffset
              }
          }
        if ((0, SI.H)(this.writer), (0, SI.H)(this.boxWriter), "in-memory" === this.fastStart) {
          let II;
          this.mdat = EI(!1);
          for (let eI = 0; eI < 2; eI++) {
            const LI = xI(this),
              eI = this.boxWriter.measureBox(LI);
            II = this.boxWriter.measureBox(this.mdat);
            let AI = this.writer.getPos() + eI + II;
            for (const XI of this.finalizedChunks) {
              XI.offset = AI;
              for (const {
                  data: LI
                }
                of XI.samples)(0, SI.H)(LI), AI += LI.byteLength, II += LI.byteLength
            }
            if (AI < 2 ** 32) break;
            II >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const LI = xI(this);
          if (this.boxWriter.writeBox(LI), this.formatOptions.onMoov) {
            const {
              data: II,
              start: LI
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(II, LI)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = II, this.boxWriter.writeBox(this.mdat);
          for (const eI of this.finalizedChunks)
            for (const II of eI.samples)(0, SI.H)(II.data), this.writer.write(II.data), II.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: II,
              start: LI
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(II, LI)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const II = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(iI()), this.boxWriter.writeBox(VI(this, II))
          } else {
            const II = this.writer.getPos(),
              eI = (LI = this.trackDatas, jI("mfra", void 0, [...LI.map(VL), EL()]));
            this.boxWriter.writeBox(eI);
            const AI = this.writer.getPos() - II;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(AI)
          }
        else {
          (0, SI.H)(this.mdat);
          const II = this.boxWriter.offsets.get(this.mdat);
          (0, SI.H)(void 0 !== II);
          const LI = this.writer.getPos() - II;
          if (this.mdat.size = LI, this.mdat.largeSize = LI >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: II,
              start: LI
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(II, LI)
          }
          const eI = xI(this);
          if ("reserve" === this.fastStart) {
            (0, SI.H)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(eI);
            const II = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: II
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(eI);
          if (this.formatOptions.onMoov) {
            const {
              data: II,
              start: LI
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(II, LI)
          }
        }
        var LI;
        II()
      }
    }
    class ce {
      constructor(II) {
        this.value = II
      }
    }
    class Je {
      constructor(II) {
        this.value = II
      }
    }
    class Be {
      constructor(II) {
        this.value = II
      }
    }
    class he {
      constructor(II) {
        this.value = II
      }
    }
    var pe;
    ! function(II) {
      II[II.EBML = 440786851] = "EBML", II[II.EBMLVersion = 17030] = "EBMLVersion", II[II.EBMLReadVersion = 17143] = "EBMLReadVersion", II[II.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", II[II.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", II[II.DocType = 17026] = "DocType", II[II.DocTypeVersion = 17031] = "DocTypeVersion", II[II.DocTypeReadVersion = 17029] = "DocTypeReadVersion", II[II.Void = 236] = "Void", II[II.Segment = 408125543] = "Segment", II[II.SeekHead = 290298740] = "SeekHead", II[II.Seek = 19899] = "Seek", II[II.SeekID = 21419] = "SeekID", II[II.SeekPosition = 21420] = "SeekPosition", II[II.Duration = 17545] = "Duration", II[II.Info = 357149030] = "Info", II[II.TimestampScale = 2807729] = "TimestampScale", II[II.MuxingApp = 19840] = "MuxingApp", II[II.WritingApp = 22337] = "WritingApp", II[II.Tracks = 374648427] = "Tracks", II[II.TrackEntry = 174] = "TrackEntry", II[II.TrackNumber = 215] = "TrackNumber", II[II.TrackUID = 29637] = "TrackUID", II[II.TrackType = 131] = "TrackType", II[II.FlagEnabled = 185] = "FlagEnabled", II[II.FlagDefault = 136] = "FlagDefault", II[II.FlagForced = 21930] = "FlagForced", II[II.FlagOriginal = 21934] = "FlagOriginal", II[II.FlagHearingImpaired = 21931] = "FlagHearingImpaired", II[II.FlagVisualImpaired = 21932] = "FlagVisualImpaired", II[II.FlagCommentary = 21935] = "FlagCommentary", II[II.FlagLacing = 156] = "FlagLacing", II[II.Name = 21358] = "Name", II[II.Language = 2274716] = "Language", II[II.LanguageBCP47 = 2274717] = "LanguageBCP47", II[II.CodecID = 134] = "CodecID", II[II.CodecPrivate = 25506] = "CodecPrivate", II[II.CodecDelay = 22186] = "CodecDelay", II[II.SeekPreRoll = 22203] = "SeekPreRoll", II[II.DefaultDuration = 2352003] = "DefaultDuration", II[II.Video = 224] = "Video", II[II.PixelWidth = 176] = "PixelWidth", II[II.PixelHeight = 186] = "PixelHeight", II[II.DisplayWidth = 21680] = "DisplayWidth", II[II.DisplayHeight = 21690] = "DisplayHeight", II[II.DisplayUnit = 21682] = "DisplayUnit", II[II.AlphaMode = 21440] = "AlphaMode", II[II.Audio = 225] = "Audio", II[II.SamplingFrequency = 181] = "SamplingFrequency", II[II.Channels = 159] = "Channels", II[II.BitDepth = 25188] = "BitDepth", II[II.SimpleBlock = 163] = "SimpleBlock", II[II.BlockGroup = 160] = "BlockGroup", II[II.Block = 161] = "Block", II[II.BlockAdditions = 30113] = "BlockAdditions", II[II.BlockMore = 166] = "BlockMore", II[II.BlockAdditional = 165] = "BlockAdditional", II[II.BlockAddID = 238] = "BlockAddID", II[II.BlockDuration = 155] = "BlockDuration", II[II.ReferenceBlock = 251] = "ReferenceBlock", II[II.Cluster = 524531317] = "Cluster", II[II.Timestamp = 231] = "Timestamp", II[II.Cues = 475249515] = "Cues", II[II.CuePoint = 187] = "CuePoint", II[II.CueTime = 179] = "CueTime", II[II.CueTrackPositions = 183] = "CueTrackPositions", II[II.CueTrack = 247] = "CueTrack", II[II.CueClusterPosition = 241] = "CueClusterPosition", II[II.Colour = 21936] = "Colour", II[II.MatrixCoefficients = 21937] = "MatrixCoefficients", II[II.TransferCharacteristics = 21946] = "TransferCharacteristics", II[II.Primaries = 21947] = "Primaries", II[II.Range = 21945] = "Range", II[II.Projection = 30320] = "Projection", II[II.ProjectionType = 30321] = "ProjectionType", II[II.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", II[II.ProjectionPosePitch = 30324] = "ProjectionPosePitch", II[II.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", II[II.Attachments = 423732329] = "Attachments", II[II.AttachedFile = 24999] = "AttachedFile", II[II.FileDescription = 18046] = "FileDescription", II[II.FileName = 18030] = "FileName", II[II.FileMediaType = 18016] = "FileMediaType", II[II.FileData = 18012] = "FileData", II[II.FileUID = 18094] = "FileUID", II[II.Chapters = 272869232] = "Chapters", II[II.Tags = 307544935] = "Tags", II[II.Tag = 29555] = "Tag", II[II.Targets = 25536] = "Targets", II[II.TargetTypeValue = 26826] = "TargetTypeValue", II[II.TargetType = 25546] = "TargetType", II[II.TagTrackUID = 25541] = "TagTrackUID", II[II.TagEditionUID = 25545] = "TagEditionUID", II[II.TagChapterUID = 25540] = "TagChapterUID", II[II.TagAttachmentUID = 25542] = "TagAttachmentUID", II[II.SimpleTag = 26568] = "SimpleTag", II[II.TagName = 17827] = "TagName", II[II.TagLanguage = 17530] = "TagLanguage", II[II.TagString = 17543] = "TagString", II[II.TagBinary = 17541] = "TagBinary", II[II.ContentEncodings = 28032] = "ContentEncodings", II[II.ContentEncoding = 25152] = "ContentEncoding", II[II.ContentEncodingOrder = 20529] = "ContentEncodingOrder", II[II.ContentEncodingScope = 20530] = "ContentEncodingScope", II[II.ContentCompression = 20532] = "ContentCompression", II[II.ContentCompAlgo = 16980] = "ContentCompAlgo", II[II.ContentCompSettings = 16981] = "ContentCompSettings", II[II.ContentEncryption = 20533] = "ContentEncryption"
    }(pe || (pe = {}));
    pe.EBML, pe.Segment, pe.SeekHead, pe.Info, pe.Cluster, pe.Tracks, pe.Cues, pe.Attachments, pe.Chapters, pe.Tags;
    const ze = II => II < 256 ? 1 : II < 65536 ? 2 : II < 1 << 24 ? 3 : II < 2 ** 32 ? 4 : II < 2 ** 40 ? 5 : 6,
      de = II => II < 256n ? 1 : II < 65536n ? 2 : II < 1n << 24n ? 3 : II < 1n << 32n ? 4 : II < 1n << 40n ? 5 : II < 1n << 48n ? 6 : II < 1n << 56n ? 7 : 8,
      Ce = II => II >= -64 && II < 64 ? 1 : II >= -8192 && II < 8192 ? 2 : II >= -1048576 && II < 1 << 20 ? 3 : II >= -(1 << 27) && II < 1 << 27 ? 4 : II >= -(2 ** 34) && II < 2 ** 34 ? 5 : 6;
    class we {
      constructor(II) {
        this.writer = II, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(II) {
        this.helperView.setUint8(0, II), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(II) {
        this.helperView.setFloat32(0, II, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(II) {
        this.helperView.setFloat64(0, II, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ze(II),
          eI = 0;
        switch (LI) {
          case 6:
            this.helperView.setUint8(eI++, II / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(eI++, II / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(eI++, II >> 24);
          case 3:
            this.helperView.setUint8(eI++, II >> 16);
          case 2:
            this.helperView.setUint8(eI++, II >> 8);
          case 1:
            this.helperView.setUint8(eI++, II);
            break;
          default:
            throw new Error("Bad unsigned int size " + LI)
        }
        this.writer.write(this.helper.subarray(0, eI))
      }
      writeUnsignedBigInt(II) {
        let LI = 0;
        for (let eI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : de(II)) - 1; eI >= 0; eI--) this.helperView.setUint8(LI++, Number(II >> BigInt(8 * eI) & 0xffn));
        this.writer.write(this.helper.subarray(0, LI))
      }
      writeSignedInt(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ce(II);
        II < 0 && (II += 2 ** (8 * LI)), this.writeUnsignedInt(II, LI)
      }
      writeVarInt(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (II => {
            if (II < 127) return 1;
            if (II < 16383) return 2;
            if (II < 2097151) return 3;
            if (II < 268435455) return 4;
            if (II < 2 ** 35 - 1) return 5;
            if (II < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + II)
          })(II),
          eI = 0;
        switch (LI) {
          case 1:
            this.helperView.setUint8(eI++, 128 | II);
            break;
          case 2:
            this.helperView.setUint8(eI++, 64 | II >> 8), this.helperView.setUint8(eI++, II);
            break;
          case 3:
            this.helperView.setUint8(eI++, 32 | II >> 16), this.helperView.setUint8(eI++, II >> 8), this.helperView.setUint8(eI++, II);
            break;
          case 4:
            this.helperView.setUint8(eI++, 16 | II >> 24), this.helperView.setUint8(eI++, II >> 16), this.helperView.setUint8(eI++, II >> 8), this.helperView.setUint8(eI++, II);
            break;
          case 5:
            this.helperView.setUint8(eI++, 8 | II / 2 ** 32 & 7), this.helperView.setUint8(eI++, II >> 24), this.helperView.setUint8(eI++, II >> 16), this.helperView.setUint8(eI++, II >> 8), this.helperView.setUint8(eI++, II);
            break;
          case 6:
            this.helperView.setUint8(eI++, 4 | II / 2 ** 40 & 3), this.helperView.setUint8(eI++, II / 2 ** 32 | 0), this.helperView.setUint8(eI++, II >> 24), this.helperView.setUint8(eI++, II >> 16), this.helperView.setUint8(eI++, II >> 8), this.helperView.setUint8(eI++, II);
            break;
          default:
            throw new Error("Bad EBML varint size " + LI)
        }
        this.writer.write(this.helper.subarray(0, eI))
      }
      writeAsciiString(II) {
        this.writer.write(new Uint8Array(II.split("").map((II => II.charCodeAt(0)))))
      }
      writeEBML(II) {
        if (null !== II)
          if (II instanceof Uint8Array) this.writer.write(II);
          else if (Array.isArray(II))
          for (const LI of II) this.writeEBML(LI);
        else if (this.offsets.set(II, this.writer.getPos()), this.writeUnsignedInt(II.id), Array.isArray(II.data)) {
          const LI = this.writer.getPos(),
            eI = -1 === II.size ? 1 : II.size ?? 4; - 1 === II.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + eI);
          const AI = this.writer.getPos();
          if (this.dataOffsets.set(II, AI), this.writeEBML(II.data), -1 !== II.size) {
            const II = this.writer.getPos() - AI,
              XI = this.writer.getPos();
            this.writer.seek(LI), this.writeVarInt(II, eI), this.writer.seek(XI)
          }
        } else if ("number" === typeof II.data) {
          const LI = II.size ?? ze(II.data);
          this.writeVarInt(LI), this.writeUnsignedInt(II.data, LI)
        } else if ("bigint" === typeof II.data) {
          const LI = II.size ?? de(II.data);
          this.writeVarInt(LI), this.writeUnsignedBigInt(II.data, LI)
        } else if ("string" === typeof II.data) this.writeVarInt(II.data.length), this.writeAsciiString(II.data);
        else if (II.data instanceof Uint8Array) this.writeVarInt(II.data.byteLength, II.size), this.writer.write(II.data);
        else if (II.data instanceof ce) this.writeVarInt(4), this.writeFloat32(II.data.value);
        else if (II.data instanceof Je) this.writeVarInt(8), this.writeFloat64(II.data.value);
        else if (II.data instanceof Be) {
          const LI = II.size ?? Ce(II.data.value);
          this.writeVarInt(LI), this.writeSignedInt(II.data.value, LI)
        } else if (II.data instanceof he) {
          const LI = SI.dd.encode(II.data.value);
          this.writeVarInt(LI.length), this.writer.write(LI)
        } else(0, SI.G)(II.data)
      }
    }
    const me = {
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
    const Ue = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class se extends vI {
      constructor(II, LI) {
        super(II), this.trackDatas = [], this.allTracksKnown = (0, SI.Cc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = LI
      }
      async start() {
        const II = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new we(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const LI of this.output.tracks) LI.isVideoTrack() && LI.metadata.decoderConfig ? this.getVideoTrackData(LI, LI.metadata.primingPacket ?? null, {
          decoderConfig: LI.metadata.decoderConfig
        }) : LI.isAudioTrack() && LI.metadata.decoderConfig && this.getAudioTrackData(LI, LI.metadata.primingPacket ?? null, {
          decoderConfig: LI.metadata.decoderConfig
        });
        II()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const II = {
          id: pe.EBML,
          data: [{
            id: pe.EBMLVersion,
            data: 1
          }, {
            id: pe.EBMLReadVersion,
            data: 1
          }, {
            id: pe.EBMLMaxIDLength,
            data: 4
          }, {
            id: pe.EBMLMaxSizeLength,
            data: 8
          }, {
            id: pe.DocType,
            data: this.format instanceof ie ? "webm" : "matroska"
          }, {
            id: pe.DocTypeVersion,
            data: 4
          }, {
            id: pe.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(II), this.format._options.onEbmlHeader) {
          const {
            data: II,
            start: LI
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(II, LI)
        }
      }
      maybeCreateSeekHead(II) {
        if (this.format._options.appendOnly) return;
        const LI = new Uint8Array([28, 83, 187, 107]),
          eI = new Uint8Array([21, 73, 169, 102]),
          AI = new Uint8Array([22, 84, 174, 107]),
          XI = new Uint8Array([25, 65, 164, 105]),
          aI = new Uint8Array([18, 84, 195, 103]),
          KI = {
            id: pe.SeekHead,
            data: [{
              id: pe.Seek,
              data: [{
                id: pe.SeekID,
                data: eI
              }, {
                id: pe.SeekPosition,
                size: 5,
                data: II ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: pe.Seek,
              data: [{
                id: pe.SeekID,
                data: AI
              }, {
                id: pe.SeekPosition,
                size: 5,
                data: II ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: pe.Seek,
              data: [{
                id: pe.SeekID,
                data: XI
              }, {
                id: pe.SeekPosition,
                size: 5,
                data: II ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: pe.Seek,
              data: [{
                id: pe.SeekID,
                data: aI
              }, {
                id: pe.SeekPosition,
                size: 5,
                data: II ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: pe.Seek,
              data: [{
                id: pe.SeekID,
                data: LI
              }, {
                id: pe.SeekPosition,
                size: 5,
                data: II ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = KI
      }
      createSegmentInfo() {
        const II = {
          id: pe.Duration,
          data: new Je(0)
        };
        this.segmentDuration = II;
        const LI = {
          id: pe.Info,
          data: [{
            id: pe.TimestampScale,
            data: 1e6
          }, {
            id: pe.MuxingApp,
            data: hI.c
          }, {
            id: pe.WritingApp,
            data: hI.c
          }, this.format._options.appendOnly ? null : II]
        };
        this.segmentInfo = LI
      }
      createTracks() {
        const II = {
          id: pe.Tracks,
          data: []
        };
        this.tracksElement = II;
        for (const LI of this.trackDatas) {
          let eI = me[LI.track.source._codec];
          (0, SI.H)(eI), "audio" === LI.type && "dts" === LI.track.source._codec && ("dtse" === LI.info.decoderConfig.codec ? eI = "A_DTS/EXPRESS" : "dtsl" === LI.info.decoderConfig.codec && (eI = "A_DTS/LOSSLESS"));
          let AI = 0;
          if ("audio" === LI.type && "opus" === LI.track.source._codec) {
            AI = 8e7;
            const II = LI.info.decoderConfig.description;
            if (II) {
              const LI = (0, SI.nd)(II),
                eI = (0, cI.tb)(LI);
              AI = Math.round(eI.preSkip / XI.g * 1e9)
            }
          }
          II.data.push({
            id: pe.TrackEntry,
            data: [{
              id: pe.TrackNumber,
              data: LI.track.id
            }, {
              id: pe.TrackUID,
              data: LI.track.id
            }, {
              id: pe.TrackType,
              data: Ue[LI.type]
            }, !1 === LI.track.metadata.disposition?.default ? {
              id: pe.FlagDefault,
              data: 0
            } : null, LI.track.metadata.disposition?.forced ? {
              id: pe.FlagForced,
              data: 1
            } : null, LI.track.metadata.disposition?.hearingImpaired ? {
              id: pe.FlagHearingImpaired,
              data: 1
            } : null, LI.track.metadata.disposition?.visuallyImpaired ? {
              id: pe.FlagVisualImpaired,
              data: 1
            } : null, LI.track.metadata.disposition?.original ? {
              id: pe.FlagOriginal,
              data: 1
            } : null, LI.track.metadata.disposition?.commentary ? {
              id: pe.FlagCommentary,
              data: 1
            } : null, {
              id: pe.FlagLacing,
              data: 0
            }, {
              id: pe.Language,
              data: LI.track.metadata.languageCode ?? SI.y
            }, {
              id: pe.CodecID,
              data: eI
            }, LI.codecPrivate ? {
              id: pe.CodecPrivate,
              data: (0, SI.nd)(LI.codecPrivate)
            } : null, AI > 0 ? {
              id: pe.SeekPreRoll,
              data: AI
            } : null, void 0 !== LI.track.metadata.name ? {
              id: pe.Name,
              data: new he(LI.track.metadata.name)
            } : null, "video" === LI.type ? this.videoSpecificTrackInfo(LI) : null, "audio" === LI.type ? this.audioSpecificTrackInfo(LI) : null, "subtitle" === LI.type ? this.subtitleSpecificTrackInfo(LI) : null]
          })
        }
      }
      videoSpecificTrackInfo(II) {
        const {
          frameRate: LI,
          transformationMatrix: eI
        } = II.track.metadata, AI = [LI ? {
          id: pe.DefaultDuration,
          data: 1e9 / LI
        } : null];
        let XI, aI, KI;
        if (eI) {
          XI = (0, SI.eb)(eI);
          const II = (0, SI.pc)((0, SI.Jc)(-XI), eI);
          aI = Math.sign(II[0]), KI = Math.sign(II[4]), -1 === KI && (KI = 1, aI = -aI, XI = (0, SI.rc)(XI + 180))
        } else XI = II.track.metadata.rotation ?? 0, aI = II.track.metadata.flip ? -1 : 1, KI = 1;
        const fI = XI ? (0, SI.rc)(-1 === aI ? XI : -XI) : 0,
          GI = Math.round(Math.acos(aI) * SI.r),
          uI = Math.round(Math.acos(KI) * SI.r),
          yI = !!II.info.aspectRatio && II.info.aspectRatio.num * II.info.height !== II.info.aspectRatio.den * II.info.width,
          TI = II.info.decoderConfig.colorSpace,
          HI = {
            id: pe.Video,
            data: [{
              id: pe.PixelWidth,
              data: II.info.width
            }, {
              id: pe.PixelHeight,
              data: II.info.height
            }, yI ? {
              id: pe.DisplayWidth,
              data: II.info.aspectRatio.num
            } : null, yI ? {
              id: pe.DisplayHeight,
              data: II.info.aspectRatio.den
            } : null, yI ? {
              id: pe.DisplayUnit,
              data: 3
            } : null, II.info.alphaMode ? {
              id: pe.AlphaMode,
              data: 1
            } : null, (0, SI.$)(TI) ? null : {
              id: pe.Colour,
              data: [{
                id: pe.MatrixCoefficients,
                data: null != TI?.matrix ? SI.n[TI.matrix] : 2
              }, {
                id: pe.TransferCharacteristics,
                data: null != TI?.transfer ? SI.w[TI.transfer] : 2
              }, {
                id: pe.Primaries,
                data: null != TI?.primaries ? SI.f[TI.primaries] : 2
              }, {
                id: pe.Range,
                data: null != TI?.fullRange ? TI.fullRange ? 2 : 1 : 0
              }]
            }, fI || GI || uI ? {
              id: pe.Projection,
              data: [{
                id: pe.ProjectionType,
                data: 0
              }, GI ? {
                id: pe.ProjectionPoseYaw,
                data: new ce(GI)
              } : null, uI ? {
                id: pe.ProjectionPosePitch,
                data: new ce(uI)
              } : null, fI ? {
                id: pe.ProjectionPoseRoll,
                data: new ce((fI + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return AI.push(HI), AI
      }
      audioSpecificTrackInfo(II) {
        const LI = XI.j.includes(II.track.source._codec) ? (0, XI.H)(II.track.source._codec) : null;
        return [{
          id: pe.Audio,
          data: [{
            id: pe.SamplingFrequency,
            data: new ce(II.info.sampleRate)
          }, {
            id: pe.Channels,
            data: II.info.numberOfChannels
          }, LI ? {
            id: pe.BitDepth,
            data: 8 * LI.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(II) {
        return []
      }
      maybeCreateTags() {
        const II = [],
          LI = (LI, eI) => {
            II.push({
              id: pe.SimpleTag,
              data: [{
                id: pe.TagName,
                data: new he(LI)
              }, "string" === typeof eI ? {
                id: pe.TagString,
                data: new he(eI)
              } : {
                id: pe.TagBinary,
                data: eI
              }]
            })
          },
          eI = this.output._metadataTags,
          AI = new Set;
        for (const {
            key: XI,
            value: aI
          }
          of(0, SI._b)(eI)) switch (XI) {
          case "title":
            LI("TITLE", aI), AI.add("TITLE");
            break;
          case "description":
            LI("DESCRIPTION", aI), AI.add("DESCRIPTION");
            break;
          case "artist":
            LI("ARTIST", aI), AI.add("ARTIST");
            break;
          case "album":
            LI("ALBUM", aI), AI.add("ALBUM");
            break;
          case "albumArtist":
            LI("ALBUM_ARTIST", aI), AI.add("ALBUM_ARTIST");
            break;
          case "genre":
            LI("GENRE", aI), AI.add("GENRE");
            break;
          case "beatsPerMinute":
            LI("BPM", aI.toString()), AI.add("BPM");
            break;
          case "comment":
            LI("COMMENT", aI), AI.add("COMMENT");
            break;
          case "lyrics":
            LI("LYRICS", aI), AI.add("LYRICS");
            break;
          case "date":
            LI("DATE", aI.toISOString().slice(0, 10)), AI.add("DATE");
            break;
          case "trackNumber":
            LI("PART_NUMBER", void 0 !== eI.tracksTotal ? `${aI}/${eI.tracksTotal}` : aI.toString()), AI.add("PART_NUMBER");
            break;
          case "discNumber":
            LI("DISC", void 0 !== eI.discsTotal ? `${aI}/${eI.discsTotal}` : aI.toString()), AI.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, SI.G)(XI)
        }
        if (eI.raw)
          for (const XI in eI.raw) {
            const II = eI.raw[XI];
            null == II || AI.has(XI) || ("string" === typeof II || II instanceof Uint8Array) && LI(XI, II)
          }
        0 !== II.length && (this.tagsElement = {
          id: pe.Tags,
          data: [{
            id: pe.Tag,
            data: [{
              id: pe.Targets,
              data: [{
                id: pe.TargetTypeValue,
                data: 50
              }, {
                id: pe.TargetType,
                data: "MOVIE"
              }]
            }, ...II]
          }]
        })
      }
      maybeCreateAttachments() {
        const II = this.output._metadataTags,
          LI = [],
          eI = new Set,
          AI = II.images ?? [];
        for (const XI of AI) {
          let II, AI = XI.name;
          if (void 0 === AI) {
            AI = ("coverFront" === XI.kind ? "cover" : "coverBack" === XI.kind ? "back" : "image") + ((0, SI.sb)(XI.mimeType) ?? "")
          }
          for (;;) {
            II = 0n;
            for (let LI = 0; LI < 8; LI++) II <<= 8n, II |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== II && !eI.has(II)) break
          }
          eI.add(II), LI.push({
            id: pe.AttachedFile,
            data: [void 0 !== XI.description ? {
              id: pe.FileDescription,
              data: new he(XI.description)
            } : null, {
              id: pe.FileName,
              data: new he(AI)
            }, {
              id: pe.FileMediaType,
              data: XI.mimeType
            }, {
              id: pe.FileData,
              data: XI.data
            }, {
              id: pe.FileUID,
              data: II
            }]
          })
        }
        for (const [XI, aI] of Object.entries(II.raw ?? {})) {
          if (!(aI instanceof HI.b)) continue;
          /^\d+$/.test(XI) && (AI.find((II => II.mimeType === aI.mimeType && (0, SI.rd)(II.data, aI.data))) || LI.push({
            id: pe.AttachedFile,
            data: [void 0 !== aI.description ? {
              id: pe.FileDescription,
              data: new he(aI.description)
            } : null, {
              id: pe.FileName,
              data: new he(aI.name ?? "")
            }, {
              id: pe.FileMediaType,
              data: aI.mimeType ?? ""
            }, {
              id: pe.FileData,
              data: aI.data
            }, {
              id: pe.FileUID,
              data: BigInt(XI)
            }]
          }))
        }
        0 !== LI.length && (this.attachmentsElement = {
          id: pe.Attachments,
          data: LI
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const II = {
          id: pe.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = II, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(II), this.format._options.onSegmentHeader) {
          const {
            data: II,
            start: LI
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(II, LI)
        }
      }
      createCues() {
        this.cues = {
          id: pe.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, SI.H)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const II of this.output.tracks)
          if (!II.source._closed && !this.trackDatas.some((LI => LI.track === II))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const II = this.trackDatas.map((II => {
          if ("video" === II.type) return II.info.decoderConfig.codec;
          if ("audio" === II.type) return II.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [II.track.source._codec]
        }));
        return (II => {
          let LI = (II.hasVideo ? "video/" : II.hasAudio ? "audio/" : "application/") + (II.isWebM ? "webm" : "x-matroska");
          II.codecStrings.length > 0 && (LI += `; codecs="${[...new Set(II.codecStrings.filter(Boolean))].join(", ")}"`);
          return LI
        })({
          isWebM: this.format instanceof ie,
          hasVideo: this.trackDatas.some((II => "video" === II.type)),
          hasAudio: this.trackDatas.some((II => "audio" === II.type)),
          codecStrings: II
        })
      }
      getVideoTrackData(II, LI, eI) {
        const AI = this.trackDatas.find((LI => LI.track === II));
        if (AI) return AI;
        (0, XI.M)(eI, II.source._codec), (0, SI.H)(eI), (0, SI.H)(eI.decoderConfig), (0, SI.H)(void 0 !== eI.decoderConfig.codedWidth), (0, SI.H)(void 0 !== eI.decoderConfig.codedHeight);
        const aI = eI.decoderConfig.displayAspectWidth,
          KI = eI.decoderConfig.displayAspectHeight,
          fI = void 0 === aI || void 0 === KI ? null : (0, SI.ad)({
            num: aI,
            den: KI
          }),
          GI = {
            track: II,
            type: "video",
            info: {
              width: eI.decoderConfig.codedWidth,
              height: eI.decoderConfig.codedHeight,
              aspectRatio: fI,
              decoderConfig: eI.decoderConfig,
              alphaMode: II.metadata.canBeTransparent || (LI ? !!LI.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: eI.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === II.source._codec ? GI.codecPrivate = new Uint8Array((0, XI.B)(GI.info.decoderConfig.codec)) : "av1" === II.source._codec ? GI.codecPrivate = new Uint8Array((0, XI.z)(GI.info.decoderConfig.codec)) : "prores" === II.source._codec && (GI.codecPrivate = SI.dd.encode(eI.decoderConfig.codec)), this.trackDatas.push(GI), this.trackDatas.sort(((II, LI) => II.track.id - LI.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), GI
      }
      getAudioTrackData(II, LI, eI) {
        const aI = this.trackDatas.find((LI => LI.track === II));
        if (aI) return aI;
        (0, XI.I)(eI, II.source._codec), (0, SI.H)(eI), (0, SI.H)(eI.decoderConfig);
        const KI = {
          ...eI.decoderConfig
        };
        let GI = !1;
        if ("aac" === II.source._codec && !KI.description) {
          if (!LI) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const II = Ge(fI.tempFromBytes(LI.data));
          if (!II) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const eI = AI.d[II.samplingFrequencyIndex],
            XI = AI.b[II.channelConfiguration];
          if (void 0 === eI || void 0 === XI) throw new Error("Invalid ADTS frame header.");
          KI.description = (0, AI.e)({
            objectType: II.objectType,
            outputSampleRate: eI,
            outputNumberOfChannels: XI
          }), GI = !0
        }
        const uI = {
          track: II,
          type: "audio",
          info: {
            numberOfChannels: eI.decoderConfig.numberOfChannels,
            sampleRate: eI.decoderConfig.sampleRate,
            decoderConfig: KI,
            requiresAdtsStripping: GI
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: KI.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(uI), this.trackDatas.sort(((II, LI) => II.track.id - LI.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), uI
      }
      getSubtitleTrackData(II, LI) {
        const eI = this.trackDatas.find((LI => LI.track === II));
        if (eI) return eI;
        (0, XI.L)(LI), (0, SI.H)(LI), (0, SI.H)(LI.config);
        const AI = {
          track: II,
          type: "subtitle",
          info: {
            config: LI.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: SI.dd.encode(LI.config.description),
          closed: !1
        };
        return this.trackDatas.push(AI), this.trackDatas.sort(((II, LI) => II.track.id - LI.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), AI
      }
      async addEncodedVideoPacket(II, LI, eI) {
        const AI = await this.mutex.acquire();
        try {
          const AI = this.getVideoTrackData(II, LI, eI);
          AI.info.alphaMode ??= !!LI.sideData.alpha;
          let XI = LI.data;
          if ("prores" === II.source._codec) {
            if (XI.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            XI = XI.subarray(8)
          }
          const aI = "key" === LI.type;
          this.validateTimestamp(AI.track, LI.timestamp, aI);
          let KI = LI.timestamp,
            fI = LI.duration;
          void 0 !== II.metadata.frameRate && (KI = (0, SI.Nc)(KI, II.metadata.frameRate), fI = (0, SI.Nc)(fI, II.metadata.frameRate));
          const GI = AI.info.alphaMode ? LI.sideData.alpha ?? null : null,
            uI = this.createInternalChunk(XI, KI, fI, LI.type, GI);
          "vp9" === II.source._codec && this.fixVP9ColorSpace(AI, uI), AI.chunkQueue.push(uI), await this.interleaveChunks()
        } finally {
          AI()
        }
      }
      async addEncodedAudioPacket(II, LI, eI) {
        const AI = await this.mutex.acquire();
        try {
          const AI = this.getAudioTrackData(II, LI, eI);
          let XI = LI.data;
          if (AI.info.requiresAdtsStripping) {
            const II = Ge(fI.tempFromBytes(XI));
            if (!II) throw new Error("Expected ADTS frame, didn't get one.");
            const LI = null === II.crcCheck ? 7 : 9;
            XI = XI.subarray(LI)
          }
          const aI = "key" === LI.type;
          this.validateTimestamp(AI.track, LI.timestamp, aI);
          const KI = this.createInternalChunk(XI, LI.timestamp, LI.duration, LI.type);
          AI.chunkQueue.push(KI), await this.interleaveChunks()
        } finally {
          AI()
        }
      }
      async addSubtitleCue(II, LI, eI) {
        const AI = await this.mutex.acquire();
        try {
          const AI = this.getSubtitleTrackData(II, eI);
          this.validateTimestamp(AI.track, LI.timestamp, !0);
          let XI = LI.text;
          const aI = Math.round(1e3 * LI.timestamp);
          BI.j.lastIndex = 0, XI = XI.replace(BI.j, (II => {
            const LI = (0, BI.k)(II.slice(1, -1)) - aI;
            return `<${(0,BI.f)(LI)}>`
          }));
          const KI = SI.dd.encode(XI),
            fI = `${LI.settings??""}\n${LI.identifier??""}\n${LI.notes??""}`,
            GI = this.createInternalChunk(KI, LI.timestamp, LI.duration, "key", fI.trim() ? SI.dd.encode(fI) : null);
          AI.chunkQueue.push(GI), await this.interleaveChunks()
        } finally {
          AI()
        }
      }
      async interleaveChunks() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (II || this.allTracksAreKnown()) {
          II: for (;;) {
            let LI = null,
              eI = 1 / 0;
            for (const XI of this.trackDatas) {
              if (!II && 0 === XI.chunkQueue.length && !XI.closed) break II;
              XI.chunkQueue.length > 0 && XI.chunkQueue[0].timestamp < eI && (LI = XI, eI = XI.chunkQueue[0].timestamp)
            }
            if (!LI) break;
            const AI = LI.chunkQueue.shift();
            this.writeBlock(LI, AI)
          }
          II || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(II, LI) {
        if ("key" !== LI.type) return;
        if (!II.info.decoderConfig.colorSpace || !II.info.decoderConfig.colorSpace.matrix) return;
        const eI = new JI.c(LI.data);
        eI.skipBits(2);
        const AI = eI.readBits(1),
          XI = (eI.readBits(1) << 1) + AI;
        3 === XI && eI.skipBits(1);
        if (eI.readBits(1)) return;
        if (0 !== eI.readBits(1)) return;
        eI.skipBits(2);
        if (4817730 !== eI.readBits(24)) return;
        XI >= 2 && eI.skipBits(1);
        const aI = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [II.info.decoderConfig.colorSpace.matrix];
        (0, SI.zd)(LI.data, eI.pos, eI.pos + 3, aI)
      }
      createInternalChunk(II, LI, eI, AI) {
        return {
          data: II,
          type: AI,
          timestamp: LI,
          duration: eI,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(II, LI) {
        this.segment || this.createSegment();
        const eI = Math.round(1e3 * LI.timestamp),
          AI = this.trackDatas.every((eI => {
            if (II === eI) return "key" === LI.type;
            const AI = eI.chunkQueue[0];
            return AI ? "key" === AI.type : eI.closed
          }));
        let XI = !1;
        if (this.currentCluster) {
          (0, SI.H)(null !== this.currentClusterStartMsTimestamp), (0, SI.H)(null !== this.currentClusterMaxMsTimestamp);
          const II = eI - this.currentClusterStartMsTimestamp;
          XI = AI && eI > this.currentClusterMaxMsTimestamp && II >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || II > 32767
        } else XI = !0;
        XI && this.createNewCluster(eI);
        const aI = eI - this.currentClusterStartMsTimestamp;
        if (aI < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const II = this.format instanceof ie ? "WebM" : "Matroska";
            KI.b._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${II}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const fI = new Uint8Array(4),
          GI = new DataView(fI.buffer);
        GI.setUint8(0, 128 | II.track.id), GI.setInt16(1, aI, !1);
        const uI = Math.round(1e3 * LI.duration);
        if (!!LI.additions || "subtitle" === II.type) {
          const AI = {
            id: pe.BlockGroup,
            data: [{
              id: pe.Block,
              data: [fI, LI.data]
            }, "delta" === LI.type ? {
              id: pe.ReferenceBlock,
              data: new Be(II.lastWrittenMsTimestamp - eI)
            } : null, LI.additions ? {
              id: pe.BlockAdditions,
              data: [{
                id: pe.BlockMore,
                data: [{
                  id: pe.BlockAddID,
                  data: 1
                }, {
                  id: pe.BlockAdditional,
                  data: LI.additions
                }]
              }]
            } : null, uI > 0 ? {
              id: pe.BlockDuration,
              data: uI
            } : null]
          };
          this.ebmlWriter.writeEBML(AI)
        } else {
          GI.setUint8(3, Number("key" === LI.type) << 7);
          const II = {
            id: pe.SimpleBlock,
            data: [fI, LI.data]
          };
          this.ebmlWriter.writeEBML(II)
        }
        this.startTimestamp = Math.min(this.startTimestamp, eI), this.endTimestamp = Math.max(this.endTimestamp, eI + uI), II.lastWrittenMsTimestamp = eI, this.trackDatasInCurrentCluster.has(II) || this.trackDatasInCurrentCluster.set(II, {
          firstMsTimestamp: eI
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, eI)
      }
      createNewCluster(II) {
        II = Math.max(0, II), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: pe.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: pe.Timestamp,
            data: II
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = II, this.currentClusterMaxMsTimestamp = II, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, SI.H)(this.currentCluster), !this.format._options.appendOnly) {
          const II = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            LI = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(II, 5), this.writer.seek(LI)
        }
        if (this.format._options.onCluster) {
          (0, SI.H)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: II,
            start: LI
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(II, LI, this.currentClusterStartMsTimestamp / 1e3)
        }
        const II = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          LI = new Map;
        for (const [AI, {
            firstMsTimestamp: XI
          }] of this.trackDatasInCurrentCluster) LI.has(XI) || LI.set(XI, []), LI.get(XI).push(AI);
        const eI = [...LI.entries()].sort(((II, LI) => II[0] - LI[0]));
        for (const [AI, XI] of eI)(0, SI.H)(this.cues), this.cues.data.push({
          id: pe.CuePoint,
          data: [{
            id: pe.CueTime,
            data: Math.max(0, AI)
          }, ...XI.map((LI => ({
            id: pe.CueTrackPositions,
            data: [{
              id: pe.CueTrack,
              data: LI.track.id
            }, {
              id: pe.CueClusterPosition,
              data: II
            }]
          })))]
        })
      }
      async onTrackClose(II) {
        const LI = await this.mutex.acquire(),
          eI = this.trackDatas.find((LI => LI.track === II));
        eI && (eI.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), LI()
      }
      async finalize() {
        const II = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const LI of this.trackDatas) LI.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, SI.H)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const II = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(II, 6);
          const LI = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new Je(LI), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, SI.H)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        II()
      }
    }
    const We = new Uint32Array(256);
    for (let Ve = 0; Ve < 256; Ve++) {
      let II = Ve << 24;
      for (let LI = 0; LI < 8; LI++) II = 2147483648 & II ? II << 1 ^ 79764919 : II << 1;
      We[Ve] = II >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const Fe = new Uint32Array(256);
    for (let Ve = 0; Ve < 256; Ve++) {
      let II = Ve << 24;
      for (let LI = 0; LI < 8; LI++) II = 2147483648 & II ? II << 1 ^ 79764919 : II << 1;
      Fe[Ve] = II >>> 0 & 4294967295
    }
    const le = II => {
        let LI = 4294967295;
        for (let eI = 0; eI < II.length; eI++) {
          const AI = II[eI];
          LI = (LI << 8 ^ Fe[LI >>> 24 ^ AI]) >>> 0
        }
        return LI
      },
      ne = new Uint8Array(16);
    {
      const II = (0, SI.jd)(ne);
      ne[0] = 0, II.setUint16(1, 45069, !1), II.setUint16(3, 1, !1), ne[5] = 193, ne[6] = 0, ne[7] = 0, II.setUint16(8, 1, !1), II.setUint16(10, 61440, !1), II.setUint32(12, le(ne.subarray(0, 12)), !1)
    }
    var De;
    eI(42959);
    ! function(II) {
      II[II.PCM = 1] = "PCM", II[II.IEEE_FLOAT = 3] = "IEEE_FLOAT", II[II.ALAW = 6] = "ALAW", II[II.MULAW = 7] = "MULAW", II[II.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(De || (De = {}));
    eI(42962), eI(42969), eI(42884);
    class Oe {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((II => XI.n.includes(II)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((II => XI.b.includes(II)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((II => XI.m.includes(II)))
      }
      _codecUnsupportedHint(II) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class Me extends Oe {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!II || "object" !== typeof II) throw new TypeError("options must be an object.");
        if (void 0 !== II.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(II.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== II.minimumFragmentDuration && (!(0, SI.Kb)(II.minimumFragmentDuration) || II.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== II.onFtyp && "function" !== typeof II.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== II.onMoov && "function" !== typeof II.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== II.onMdat && "function" !== typeof II.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== II.onMoof && "function" !== typeof II.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== II.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(II.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = II
      }
      getSupportedTrackCounts() {
        const II = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: II
          },
          audio: {
            min: 0,
            max: II
          },
          subtitle: {
            min: 0,
            max: II
          },
          total: {
            min: 0,
            max: II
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
      _createMuxer(II) {
        return new ve(II, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class Ne extends Me {
      constructor(II) {
        super(II)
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
        return [...XI.n, ...XI.e, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...XI.m]
      }
      _codecUnsupportedHint(II) {
        return (new je).getSupportedCodecs().includes(II) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class Ze extends Me {
      constructor(II) {
        super(II)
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
        return [...XI.n, ...XI.e, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...XI.m]
      }
    }
    class je extends Me {
      constructor(II) {
        super(II)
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
        return [...XI.n, ...XI.b]
      }
      _codecUnsupportedHint(II) {
        return (new Ne).getSupportedCodecs().includes(II) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class Qe extends Oe {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!II || "object" !== typeof II) throw new TypeError("options must be an object.");
        if (void 0 !== II.appendOnly && "boolean" !== typeof II.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== II.minimumClusterDuration && (!(0, SI.Kb)(II.minimumClusterDuration) || II.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== II.onEbmlHeader && "function" !== typeof II.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== II.onSegmentHeader && "function" !== typeof II.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== II.onCluster && "function" !== typeof II.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = II
      }
      _createMuxer(II) {
        return new se(II, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const II = 127;
        return {
          video: {
            min: 0,
            max: II
          },
          audio: {
            min: 0,
            max: II
          },
          subtitle: {
            min: 0,
            max: II
          },
          total: {
            min: 0,
            max: II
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
        return [...XI.n, ...XI.e, ...XI.j.filter((II => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(II))), ...XI.m]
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
    class ie extends Qe {
      constructor(II) {
        super(II)
      }
      getSupportedCodecs() {
        return [...XI.n.filter((II => ["vp8", "vp9", "av1"].includes(II))), ...XI.b.filter((II => ["opus", "vorbis"].includes(II))), ...XI.m]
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
      _codecUnsupportedHint(II) {
        return (new Qe).getSupportedCodecs().includes(II) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  42884: (II, LI, eI) => {
    eI.d(LI, {
      d: () => pI
    });
    var AI = eI(42890),
      XI = eI(42897),
      aI = eI(42904),
      KI = eI(42969),
      SI = eI(42945),
      fI = eI(42941),
      GI = eI(42928),
      uI = eI(42959),
      yI = eI(42919);
    const TI = ["video", "audio", "subtitle"];
    class HI {
      constructor(II, LI, eI, AI, XI) {
        this.id = II, this.output = LI, this.type = eI, this.source = AI, this.metadata = XI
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
      canBePairedWith(II) {
        if (!(II instanceof HI)) throw new TypeError("other must be an OutputTrack.");
        if (this === II) return !1;
        const LI = (0, AI.hd)(this.metadata.group),
          eI = (0, AI.hd)(II.metadata.group);
        for (const AI of LI) {
          if (this.type !== II.type && eI.some((II => AI === II))) return !0;
          if (eI.some((II => AI._pairedGroups.has(II)))) return !0
        }
        return !1
      }
    }
    class vI extends HI {
      constructor(II, LI, eI, AI) {
        super(II, LI, "video", eI, AI)
      }
    }
    class cI extends HI {
      constructor(II, LI, eI, AI) {
        super(II, LI, "audio", eI, AI)
      }
    }
    class JI extends HI {
      constructor(II, LI, eI, AI) {
        super(II, LI, "subtitle", eI, AI)
      }
    }
    class BI {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(II) {
        if (!(II instanceof BI)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === II) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(II), II._pairedGroups.add(this)
      }
    }
    const hI = II => {
      if (!II || "object" !== typeof II) throw new TypeError("metadata must be an object.");
      if (void 0 !== II.languageCode && !(0, AI.Db)(II.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== II.name && "string" !== typeof II.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== II.disposition && (0, XI.m)(II.disposition), void 0 !== II.maximumPacketCount && (!Number.isInteger(II.maximumPacketCount) || II.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== II.bitrate && (!Number.isFinite(II.bitrate) || II.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== II.averageBitrate && (!Number.isFinite(II.averageBitrate) || II.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== II.group && !(II.group instanceof BI) && (!Array.isArray(II.group) || II.group.some((II => !(II instanceof BI))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class pI extends AI.k {
      get target() {
        const II = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(II);
        const LI = this._getRootTarget();
        if ((0, AI.Rb)(LI)) throw new TypeError(II);
        return LI
      }
      constructor(II) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new BI, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new AI.c, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !II || "object" !== typeof II) throw new TypeError("options must be an object.");
        if (!(II.format instanceof aI.h)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(II.target instanceof SI.n || II.target instanceof SI.k)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (II.target instanceof SI.n && this._rememberTarget(II.target), void 0 !== II.initTarget && !(II.initTarget instanceof SI.n) && "function" !== typeof II.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== II.onFinalize && "function" !== typeof II.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = II.format, this.Py = II.target, this._onFinalize = II.onFinalize ?? null, this._initTarget = II.initTarget ?? null, this._initTarget instanceof SI.n && this._rememberTarget(this._initTarget), this._muxer = II.format._createMuxer(this)
      }
      _getTargetValidated(II) {
        (0, AI.H)(this.Py instanceof SI.k);
        const LI = this.Py.getTarget(II),
          eI = II => {
            if (!(II instanceof SI.n)) throw new TypeError("getTarget must return a Target.");
            return II
          };
        return (0, AI.Rb)(LI) ? LI.then(eI) : eI(LI)
      }
      async _getTarget(II) {
        (0, AI.H)(this.Py instanceof SI.k);
        const LI = await this._getTargetValidated(II);
        return this._emit("target", {
          target: LI,
          request: II,
          isRoot: II.isRoot
        }), "canceled" === this.state ? await LI._close() : this._rememberTarget(LI), LI
      }
      _rememberTarget(II) {
        this._unfinalizedTargets.add(II), II.on("finalized", (() => this._unfinalizedTargets.delete(II)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, AI.H)(null !== this._initTarget), this._initTarget instanceof SI.n) return this._initTarget;
        const II = await this._initTarget();
        return "canceled" === this.state ? await II._close() : this._rememberTarget(II), II
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.Py instanceof SI.n) return this._emit("target", {
          target: this.Py,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.Py, this.Py;
        const II = {
            path: this.Py.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          LI = this._getTargetValidated(II),
          eI = LI => ("canceled" === this.state ? LI._close() : this._rememberTarget(LI), this._emit("target", {
            target: LI,
            request: II,
            isRoot: !0
          }), this._rootTarget = LI, LI);
        return (0, AI.Rb)(LI) ? this._rootTargetPromise = LI.then(eI) : eI(LI)
      }
      _getRootWriter(II) {
        return this._rootWriterPromise ??= (async () => {
          const LI = await this._getRootTarget(),
            eI = new fI.c(LI, "boolean" === typeof II ? II : II(LI));
          return eI.start(), eI
        })()
      }
      addVideoTrack(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(II instanceof KI.m)) throw new TypeError("source must be a VideoSource.");
        if (hI(LI), void 0 !== LI.rotation && ![0, 90, 180, 270].includes(LI.rotation)) throw new TypeError(`Invalid video rotation: ${LI.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== LI.flip && "boolean" !== typeof LI.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== LI.transformationMatrix && (!Array.isArray(LI.transformationMatrix) || 9 !== LI.transformationMatrix.length || !LI.transformationMatrix.every((II => Number.isFinite(II))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== LI.frameRate && (!Number.isFinite(LI.frameRate) || LI.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${LI.frameRate}. Must be a positive number.`);
        if (void 0 !== LI.hasOnlyKeyPackets && "boolean" !== typeof LI.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== LI.canBeTransparent && "boolean" !== typeof LI.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== LI.decoderConfig && (0, yI.M)({
            decoderConfig: LI.decoderConfig
          }, II._codec), void 0 !== LI.primingPacket) {
          if (!(LI.primingPacket instanceof uI.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === LI.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const eI = {
          ...LI
        };
        return eI.group ??= this.defaultTrackGroup, this._addTrack(new vI(this.tracks.length + 1, this, II, eI))
      }
      addAudioTrack(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(II instanceof KI.e)) throw new TypeError("source must be an AudioSource.");
        if (hI(LI), void 0 !== LI.decoderConfig && (0, yI.I)({
            decoderConfig: LI.decoderConfig
          }, II._codec), void 0 !== LI.primingPacket) {
          if (!(LI.primingPacket instanceof uI.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === LI.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const eI = {
          ...LI
        };
        return eI.group ??= this.defaultTrackGroup, this._addTrack(new cI(this.tracks.length + 1, this, II, eI))
      }
      addSubtitleTrack(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(II instanceof KI.l)) throw new TypeError("source must be a SubtitleSource.");
        hI(LI);
        const eI = {
          ...LI
        };
        return eI.group ??= this.defaultTrackGroup, this._addTrack(new JI(this.tracks.length + 1, this, II, eI))
      }
      setMetadataTags(II) {
        if ((0, XI.i)(II), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = II
      }
      _addTrack(II) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (II.source._connectedTrack) throw new Error("Source is already used for a track.");
        const LI = this.format.getSupportedTrackCounts(),
          eI = this.tracks.reduce(((LI, eI) => LI + (eI.type === II.type ? 1 : 0)), 0),
          AI = LI[II.type].max;
        if (eI === AI) throw new Error(0 === AI ? `${this.format._name} does not support ${II.type} tracks.` : `${this.format._name} does not support more than ${AI} ${II.type} track` + (1 === AI ? "" : "s") + ".");
        const XI = LI.total.max;
        if (this.tracks.length === XI) throw new Error(`${this.format._name} does not support more than ${XI} tracks` + (1 === XI ? "" : "s") + " in total.");
        if (II.isVideoTrack()) {
          const LI = this.format.getSupportedVideoCodecs();
          if (0 === LI.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(II.source._codec));
          if (!LI.includes(II.source._codec)) throw new Error(`Codec '${II.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${LI.map((II=>`'${II}'`)).join(", ")}.` + this.format._codecUnsupportedHint(II.source._codec))
        } else if (II.isAudioTrack()) {
          const LI = this.format.getSupportedAudioCodecs();
          if (0 === LI.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(II.source._codec));
          if (!LI.includes(II.source._codec)) throw new Error(`Codec '${II.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${LI.map((II=>`'${II}'`)).join(", ")}.` + this.format._codecUnsupportedHint(II.source._codec))
        } else if (II.isSubtitleTrack()) {
          const LI = this.format.getSupportedSubtitleCodecs();
          if (0 === LI.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(II.source._codec));
          if (!LI.includes(II.source._codec)) throw new Error(`Codec '${II.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${LI.map((II=>`'${II}'`)).join(", ")}.` + this.format._codecUnsupportedHint(II.source._codec))
        }
        return this.tracks.push(II), II.source._connectedTrack = II, II
      }
      hasEnoughTracks() {
        const II = this.format.getSupportedTrackCounts();
        for (const eI of TI) {
          if (this.tracks.reduce(((II, LI) => II + (LI.type === eI ? 1 : 0)), 0) < II[eI].min) return !1
        }
        const LI = II.total.min;
        return !(this.tracks.length < LI)
      }
      async start() {
        const II = this.format.getSupportedTrackCounts();
        for (const eI of TI) {
          const LI = this.tracks.reduce(((II, LI) => II + (LI.type === eI ? 1 : 0)), 0),
            AI = II[eI].min;
          if (LI < AI) throw new Error(AI === II[eI].max ? `${this.format._name} requires exactly ${AI} ${eI} track${1===AI?"":"s"}.` : `${this.format._name} requires at least ${AI} ${eI} track${1===AI?"":"s"}.`)
        }
        const LI = II.total.min;
        if (this.tracks.length < LI) throw new Error(LI === II.total.max ? `${this.format._name} requires exactly ${LI} track` + (1 === LI ? "" : "s") + "." : `${this.format._name} requires at least ${LI} track` + (1 === LI ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (GI.b._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const II = this._mutex.acquire();
          try {
            await this._muxer.start();
            const II = this.tracks.map((II => II.source._start()));
            await Promise.all(II)
          } finally {
            (await II)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const II = await this._mutex.acquire();
          try {
            const II = this.tracks.map((II => II.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(II), await Promise.all([...this._unfinalizedTargets].map((II => II._close()))), this._unfinalizedTargets.clear()
          } finally {
            II()
          }
        })() : void("finalized" === this.state && GI.b._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (GI.b._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const II = await this._mutex.acquire();
          try {
            const II = this.tracks.map((II => II.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(II), await this._muxer.finalize(), this._rootWriterPromise) {
              const II = await this._rootWriterPromise;
              II.finalized || (await II.flush(), await II.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (LI) {
            throw this.state = "canceled", LI
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((II => II._close().catch((() => {}))))), this._unfinalizedTargets.clear(), II()
          }
        })()
      }
    }
  },
  42959: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      g: () => XI
    });
    var AI = eI(42890);
    const XI = new Uint8Array(0);
    class aI {
      constructor(II, LI, eI, AI) {
        let aI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          KI = arguments.length > 5 ? arguments[5] : void 0,
          SI = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = II, this.type = LI, this.timestamp = eI, this.duration = AI, this.sequenceNumber = aI, II === XI && void 0 === KI) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === KI && (KI = II.byteLength), !(II instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== LI && "delta" !== LI) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(eI)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(AI) || AI < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(aI)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(KI) || KI < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== SI && ("object" !== typeof SI || !SI)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== SI?.alpha && !(SI.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== SI?.alphaByteLength && (!Number.isInteger(SI.alphaByteLength) || SI.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = KI, this.sideData = SI ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === XI
      }
      get microsecondTimestamp() {
        return Math.trunc(AI.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(AI.v * this.duration)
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
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: II,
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
      static fromEncodedChunk(II, LI) {
        if (!(II instanceof EncodedVideoChunk || II instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const eI = new Uint8Array(II.byteLength);
        return II.copyTo(eI), new aI(eI, II.type, II.timestamp / 1e6, (II.duration ?? 0) / 1e6, void 0, void 0, LI)
      }
      clone(II) {
        if (void 0 !== II && ("object" !== typeof II || null === II)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== II?.data && !(II.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== II?.type && "key" !== II.type && "delta" !== II.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== II?.timestamp && !Number.isFinite(II.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== II?.duration && !Number.isFinite(II.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== II?.sequenceNumber && !Number.isFinite(II.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== II?.sideData && ("object" !== typeof II.sideData || null === II.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new aI(II?.data ?? this.data, II?.type ?? this.type, II?.timestamp ?? this.timestamp, II?.duration ?? this.duration, II?.sequenceNumber ?? this.sequenceNumber, this.byteLength, II?.sideData ?? this.sideData)
      }
    }
  },
  42966: (II, LI, eI) => {
    eI.d(LI, {
      d: () => DI,
      h: () => HI,
      j: () => VI,
      l: () => QI,
      n: () => dI
    });
    var AI = eI(42890),
      XI = eI(42928),
      aI = function(II, LI, eI) {
        if (null !== LI && void 0 !== LI) {
          if ("object" !== typeof LI && "function" !== typeof LI) throw new TypeError("Object expected.");
          var AI, XI;
          if (eI) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            AI = LI[Symbol.asyncDispose]
          }
          if (void 0 === AI) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            AI = LI[Symbol.dispose], eI && (XI = AI)
          }
          if ("function" !== typeof AI) throw new TypeError("Object not disposable.");
          XI && (AI = function() {
            try {
              XI.call(this)
            } catch (II) {
              return Promise.reject(II)
            }
          }), II.stack.push({
            value: LI,
            dispose: AI,
            async: eI
          })
        } else eI && II.stack.push({
          async: !0
        });
        return LI
      },
      KI = function(II) {
        return function(LI) {
          function eI(eI) {
            LI.error = LI.hasError ? new II(eI, LI.error, "An error was suppressed during disposal.") : eI, LI.hasError = !0
          }
          var AI, XI = 0;
          return function II() {
            for (; AI = LI.stack.pop();) try {
              if (!AI.async && 1 === XI) return XI = 0, LI.stack.push(AI), Promise.resolve().then(II);
              if (AI.dispose) {
                var aI = AI.dispose.call(AI.value);
                if (AI.async) return XI |= 2, Promise.resolve(aI).then(II, (function(LI) {
                  return eI(LI), II()
                }))
              } else XI |= 1
            } catch (KI) {
              eI(KI)
            }
            if (1 === XI) return LI.hasError ? Promise.reject(LI.error) : Promise.resolve();
            if (LI.hasError) throw LI.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(II, LI, eI) {
        var AI = new Error(eI);
        return AI.name = "SuppressedError", AI.error = II, AI.suppressed = LI, AI
      });
    (0, AI.vc)();
    let SI = -1 / 0,
      fI = -1 / 0,
      GI = null;
    "undefined" !== typeof FinalizationRegistry && (GI = new FinalizationRegistry((II => {
      const LI = performance.now();
      "video" === II.type ? (LI - SI >= 1e3 && (XI.b._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), SI = LI), "undefined" !== typeof VideoFrame && II.data instanceof VideoFrame && II.data.close()) : (LI - fI >= 1e3 && (XI.b._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), fI = LI), "undefined" !== typeof AudioData && II.data instanceof AudioData && II.data.close())
    })));
    class uI {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const yI = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      TI = new Set(yI);
    class HI {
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
        return Math.trunc(AI.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(AI.v * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(II, LI) {
        if (this._closed = !1, II instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && II instanceof SharedArrayBuffer || ArrayBuffer.isView(II)) {
          if (!LI || "object" !== typeof LI) throw new TypeError("init must be an object.");
          if (void 0 === LI.format || !TI.has(LI.format)) throw new TypeError("init.format must be one of: " + yI.join(", "));
          if (!Number.isInteger(LI.codedWidth) || LI.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(LI.codedHeight) || LI.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== LI.rotation && ![0, 90, 180, 270].includes(LI.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== LI.flip && "boolean" !== typeof LI.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(LI.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== LI.duration && (!Number.isFinite(LI.duration) || LI.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== LI.layout) {
            if (!Array.isArray(LI.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const II of LI.layout) {
              if (!II || "object" !== typeof II || Array.isArray(II)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(II.offset) || II.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(II.stride) || II.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== LI.visibleRect && (0, AI.ud)(LI.visibleRect, "init.visibleRect"), void 0 !== LI.displayWidth && (!Number.isInteger(LI.displayWidth) || LI.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== LI.displayHeight && (!Number.isInteger(LI.displayHeight) || LI.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== LI.displayWidth !== (void 0 !== LI.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = LI.format, this.rotation = LI.rotation ?? 0, this.flip = LI.flip ?? !1, this.timestamp = LI.timestamp, this.duration = LI.duration ?? 0;
          const eI = LI.layout ?? wI(LI.format, LI.codedWidth, LI.codedHeight);
          let XI = LI.colorSpace ?? null;
          null === XI && (XI = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: LI.visibleRect?.left ?? 0,
            top: LI.visibleRect?.top ?? 0,
            width: LI.visibleRect?.width ?? LI.codedWidth,
            height: LI.visibleRect?.height ?? LI.codedHeight
          }, void 0 !== LI.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? LI.displayWidth : LI.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? LI.displayHeight : LI.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = LI._doNotCopy ? (0, AI.nd)(II) : (0, AI.nd)(II).slice(), this._layout = eI, this.colorSpace = new hI(XI)
        } else if ("undefined" !== typeof VideoFrame && II instanceof VideoFrame) {
          if (void 0 !== LI?.rotation && ![0, 90, 180, 270].includes(LI.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== LI?.flip && "boolean" !== typeof LI.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== LI?.timestamp && !Number.isFinite(LI?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== LI?.duration && (!Number.isFinite(LI.duration) || LI.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== LI?.visibleRect && (0, AI.ud)(LI.visibleRect, "init.visibleRect"), this._data = II, this._layout = null, this.format = II.format, this.visibleRect = {
            left: II.visibleRect?.x ?? 0,
            top: II.visibleRect?.y ?? 0,
            width: II.visibleRect?.width ?? II.codedWidth,
            height: II.visibleRect?.height ?? II.codedHeight
          }, this.rotation = LI?.rotation ?? 0, this.flip = LI?.flip ?? !1, this.squarePixelWidth = II.displayWidth, this.squarePixelHeight = II.displayHeight, this.timestamp = LI?.timestamp ?? II.timestamp / 1e6, this.duration = LI?.duration ?? (II.duration ?? 0) / 1e6, this.colorSpace = new hI(II.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && II instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && II instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && II instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && II instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && II instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && II instanceof OffscreenCanvas) {
          if (!LI || "object" !== typeof LI) throw new TypeError("init must be an object.");
          if (void 0 !== LI.rotation && ![0, 90, 180, 270].includes(LI.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== LI.flip && "boolean" !== typeof LI.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(LI.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== LI.duration && (!Number.isFinite(LI.duration) || LI.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== LI.visibleRect && (0, AI.ud)(LI.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new HI(new VideoFrame(II, {
            timestamp: Math.trunc(LI.timestamp * AI.v),
            duration: Math.trunc((LI.duration ?? 0) * AI.v) || void 0,
            visibleRect: LI.visibleRect && {
              x: LI.visibleRect.left,
              y: LI.visibleRect.top,
              width: LI.visibleRect.width,
              height: LI.visibleRect.height
            }
          }), LI);
          let eI = 0,
            XI = 0;
          if ("naturalWidth" in II ? (eI = II.naturalWidth, XI = II.naturalHeight) : "videoWidth" in II ? (eI = II.videoWidth, XI = II.videoHeight) : "width" in II && (eI = Number(II.width), XI = Number(II.height)), !eI || !XI) throw new TypeError("Could not determine dimensions.");
          const aI = LI.visibleRect ?? {
              left: 0,
              top: 0,
              width: eI,
              height: XI
            },
            KI = new OffscreenCanvas(aI.width, aI.height),
            SI = KI.getContext("2d", {
              alpha: (0, AI.Bb)(),
              willReadFrequently: !0
            });
          if (!SI) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          SI.drawImage(II, -aI.left, -aI.top), this._data = KI, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: aI.width,
            height: aI.height
          }, this.squarePixelWidth = aI.width, this.squarePixelHeight = aI.height, this.rotation = LI.rotation ?? 0, this.flip = LI.flip ?? !1, this.timestamp = LI.timestamp, this.duration = LI.duration ?? 0, this.colorSpace = new hI({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(II instanceof uI)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!LI || "object" !== typeof LI) throw new TypeError("init must be an object.");
          if (void 0 !== LI.rotation && ![0, 90, 180, 270].includes(LI.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== LI.flip && "boolean" !== typeof LI.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(LI.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== LI.duration && (!Number.isFinite(LI.duration) || LI.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = II, II._referenceCount++, this.format = II.getFormat(), null !== this.format && !yI.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: II.getCodedWidth(),
              height: II.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = II.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = II.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = LI.rotation ?? 0, this.flip = LI.flip ?? !1, this.timestamp = LI.timestamp, this.duration = LI.duration ?? 0, this.colorSpace = II.getColorSpace()
        }
        this.encodeOptions = LI?.encodeOptions ?? {}, this.pixelAspectRatio = (0, AI.ad)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), GI?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, AI.H)(null !== this._data), this._data instanceof uI ? new HI(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : pI(this._data) ? new HI(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, AI.H)(this._layout), new HI(this._data, {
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
        })) : new HI(this._data, {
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
        this._closed || (GI?.unregister(this), this._data instanceof uI ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : pI(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (CI(II), this._closed) throw new Error("VideoSample is closed.");
        if (null == (II.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (pI(this._data)) return this._data.allocationSize(II);
        return UI(this, II).allocationSize
      }
      async copyTo(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, AI.ub)(II)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (CI(LI), this._closed) throw new Error("VideoSample is closed.");
        if (null == (LI.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, AI.H)(null !== this._data), pI(this._data)) return this._data.copyTo(II, LI);
        if (LI.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(LI.format)) {
          if (!(this._data instanceof uI)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const eI = this.toVideoFrame(),
              AI = await eI.copyTo(II, LI);
            return eI.close(), AI
          } {
            const eI = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const AI = aI(eI, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, LI.colorSpace ?? "srgb"), !1);
              if (!(AI instanceof HI)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(AI.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${AI.format}' instead.`);
              return await AI.copyTo(II, LI)
            } catch (TI) {
              eI.error = TI, eI.hasError = !0
            } finally {
              KI(eI)
            }
          }
        }
        const eI = UI(this, LI);
        (0, AI.H)(this.format);
        const XI = (0, AI.nd)(II);
        if (XI.byteLength < eI.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${eI.allocationSize}, Available: ${XI.byteLength}`);
        const SI = mI(this.format);
        let fI;
        if (this._data instanceof uI) {
          let II = this._data.getDataPlanes();
          if ((0, AI.Rb)(II) && (II = await II), !Array.isArray(II) || II.some((II => !(II.data instanceof Uint8Array) || !Number.isInteger(II.stride) || II.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          fI = II
        } else if (this._data instanceof Uint8Array)(0, AI.H)(this._layout), (0, AI.H)(this._layout.length === SI.length), fI = this._layout.map(((II, LI) => {
          const eI = Math.ceil(this.codedHeight / SI[LI].heightDivisor);
          return {
            data: this._data.subarray(II.offset, II.offset + II.stride * eI),
            stride: II.stride
          }
        }));
        else {
          const II = this._data.getContext("2d");
          (0, AI.H)(II);
          const LI = II.getImageData(0, 0, this.codedWidth, this.codedHeight);
          fI = [{
            data: (0, AI.nd)(LI.data),
            stride: 4 * this.codedWidth
          }]
        }
        const GI = [],
          yI = SI.length;
        for (let AI = 0; AI < yI; AI++) {
          const II = eI.computedLayouts[AI],
            LI = fI[AI].stride,
            aI = fI[AI].data;
          let KI = II.sourceTop * LI;
          KI += II.sourceLeftBytes;
          let SI = II.destinationOffset;
          const uI = II.sourceWidthBytes,
            yI = {
              offset: SI,
              stride: II.destinationStride
            };
          for (let eI = 0; eI < II.sourceHeight; eI++) {
            if (KI + uI > aI.byteLength) throw new Error("Source buffer OOB read.");
            if (SI + uI > XI.byteLength) throw new Error("Destination buffer OOB write.");
            const eI = aI.subarray(KI, KI + uI);
            XI.set(eI, SI), KI += LI, SI += II.destinationStride
          }
          GI.push(yI)
        }
        if (void 0 !== LI.format) {
          const II = this.format.startsWith("RGB") !== LI.format.startsWith("RGB"),
            AI = this.format.includes("X") && LI.format.includes("A");
          if (II || AI)
            for (let LI = 0; LI < eI.allocationSize; LI += 4) {
              if (II) {
                const II = XI[LI],
                  eI = XI[LI + 2];
                XI[LI] = eI, XI[LI + 2] = II
              }
              AI && (XI[LI + 3] = 255)
            }
        }
        return GI
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, AI.H)(null !== this._data), this._data instanceof uI) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const II = this._data.getDataPlanes();
          if ((0, AI.Rb)(II)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const LI = II.reduce(((II, LI) => II + LI.data.byteLength), 0),
            eI = new Uint8Array(LI);
          let XI = 0;
          const aI = [];
          for (const AI of II) eI.set(AI.data, XI), aI.push(XI), XI += AI.data.byteLength;
          return new VideoFrame(eI, {
            format: this.format,
            layout: II.map(((II, LI) => ({
              offset: aI[LI],
              stride: II.stride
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
        return pI(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, AI.H)(this._layout), new VideoFrame(this._data, {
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
      draw(II, LI, eI, AI, XI, aI, KI, SI, fI) {
        let GI = 0,
          uI = 0,
          yI = this.displayWidth,
          TI = this.displayHeight,
          HI = 0,
          vI = 0,
          cI = this.displayWidth,
          JI = this.displayHeight;
        if (void 0 !== aI ? (GI = LI, uI = eI, yI = AI, TI = XI, HI = aI, vI = KI, void 0 !== SI ? (cI = SI, JI = fI) : (cI = yI, JI = TI)) : (HI = LI, vI = eI, void 0 !== AI && (cI = AI, JI = XI)), !("undefined" !== typeof CanvasRenderingContext2D && II instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && II instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(GI)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(uI)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(yI) || yI < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(TI) || TI < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(HI)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(vI)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(cI) || cI < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(JI) || JI < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: GI,
          sy: uI,
          sWidth: yI,
          sHeight: TI
        } = this._unmapSourceRegion(GI, uI, yI, TI, this.rotation, this.flip));
        const BI = this.toCanvasImageSource();
        II.save();
        const hI = HI + cI / 2,
          pI = vI + JI / 2;
        II.translate(hI, pI), this.flip && II.scale(-1, 1), II.rotate(this.rotation * Math.PI / 180);
        const zI = this.rotation % 180 === 0 ? 1 : cI / JI;
        II.scale(1 / zI, zI), II.drawImage(BI, GI, uI, yI, TI, -cI / 2, -JI / 2, cI, JI), II.restore()
      }
      drawWithFit(II, LI) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && II instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && II instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!LI || "object" !== typeof LI) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(LI.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== LI.rotation && ![0, 90, 180, 270].includes(LI.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== LI.flip && "boolean" !== typeof LI.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== LI.crop && dI(LI.crop, "options.");
        const eI = II.canvas.width,
          AI = II.canvas.height,
          XI = LI.rotation ?? this.rotation,
          aI = LI.flip ?? this.flip,
          [KI, SI] = XI % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let fI, GI, uI, yI, TI = LI.crop;
        TI && (TI = zI(TI, KI, SI));
        const {
          sx: HI,
          sy: vI,
          sWidth: cI,
          sHeight: JI
        } = this._unmapSourceRegion(LI.crop?.left ?? 0, LI.crop?.top ?? 0, LI.crop?.width ?? KI, LI.crop?.height ?? SI, XI, aI);
        if ("fill" === LI.fit) fI = 0, GI = 0, uI = eI, yI = AI;
        else {
          const [II, XI] = LI.crop ? [LI.crop.width, LI.crop.height] : [KI, SI], aI = "contain" === LI.fit ? Math.min(eI / II, AI / XI) : Math.max(eI / II, AI / XI);
          uI = II * aI, yI = XI * aI, fI = (eI - uI) / 2, GI = (AI - yI) / 2
        }
        II.save();
        const BI = XI % 180 === 0 ? 1 : uI / yI;
        II.translate(eI / 2, AI / 2), aI && II.scale(-1, 1), II.rotate(XI * Math.PI / 180), II.scale(1 / BI, BI), II.translate(-eI / 2, -AI / 2), II.drawImage(this.toCanvasImageSource(), HI, vI, cI, JI, fI, GI, uI, yI), II.restore()
      }
      _unmapSourceRegion(II, LI, eI, AI, XI, aI) {
        if (aI) {
          II = (XI % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - II - eI
        }
        return 90 === XI ? [II, LI, eI, AI] = [LI, this.squarePixelHeight - II - eI, AI, eI] : 180 === XI ? [II, LI] = [this.squarePixelWidth - II - eI, this.squarePixelHeight - LI - AI] : 270 === XI && ([II, LI, eI, AI] = [this.squarePixelWidth - LI - AI, II, AI, eI]), {
          sx: II,
          sy: LI,
          sWidth: eI,
          sHeight: AI
        }
      }
      _drawWithFitAndMipmapping(II, LI, eI) {
        const AI = II.width,
          XI = II.height,
          [aI, KI] = eI.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          SI = eI.crop ? eI.crop.width : aI,
          fI = eI.crop ? eI.crop.height : KI;
        let GI = 0;
        2 * AI < SI && 2 * XI < fI && (GI = Math.floor(Math.log2(Math.min(SI / AI, fI / XI))));
        const uI = AI * 2 ** GI,
          yI = XI * 2 ** GI,
          {
            canvas: TI,
            context: HI,
            isNew: vI
          } = GI > 0 ? BI(uI, yI) : {
            canvas: II,
            context: LI,
            isNew: eI.targetIsFresh
          };
        HI.imageSmoothingQuality = "high", eI.fillBlack ? (HI.fillStyle = "black", HI.fillRect(0, 0, uI, yI)) : vI || HI.clearRect(0, 0, uI, yI), this.drawWithFit(HI, {
          fit: eI.fit,
          rotation: eI.rotation,
          flip: eI.flip,
          crop: eI.crop
        }), HI.globalCompositeOperation = "copy";
        for (let cI = GI; cI > 1; cI--) {
          const II = AI * 2 ** cI,
            LI = XI * 2 ** cI;
          HI.drawImage(TI, 0, 0, II, LI, 0, 0, II / 2, LI / 2)
        }
        HI.globalCompositeOperation = "source-over", GI > 0 && (LI.imageSmoothingQuality = "high", LI.globalCompositeOperation = "copy", LI.drawImage(TI, 0, 0, 2 * AI, 2 * XI, 0, 0, AI, XI), LI.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, AI.H)(null !== this._data), this._data instanceof uI || this._data instanceof Uint8Array) {
          const II = this.toVideoFrame();
          return queueMicrotask((() => II.close())), II
        }
        return this._data
      }
      async transform(II) {
        if (!II || "object" !== typeof II) throw new TypeError("options must be an object.");
        if (void 0 !== II.width && (!Number.isInteger(II.width) || II.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== II.height && (!Number.isInteger(II.height) || II.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== II.roundDimensionsTo && (!Number.isInteger(II.roundDimensionsTo) || II.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== II.fit && !["fill", "contain", "cover"].includes(II.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== II.width && void 0 !== II.height && void 0 === II.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== II.rotate && ![0, 90, 180, 270].includes(II.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== II.flip && "boolean" !== typeof II.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== II.crop && dI(II.crop, "options."), void 0 !== II.alpha && !["keep", "discard"].includes(II.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: LI,
          flip: eI
        } = (0, AI.ab)(this.rotation, this.flip, II.rotate ?? 0, II.flip ?? !1), [XI, aI] = LI % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let KI = II.crop;
        KI && (KI = zI(KI, XI, aI));
        const SI = KI ? KI.width : XI,
          fI = KI ? KI.height : aI,
          GI = SI / fI;
        let uI, yI;
        void 0 !== II.width && void 0 === II.height ? (uI = II.width, yI = uI / GI) : void 0 === II.width && void 0 !== II.height ? (yI = II.height, uI = yI * GI) : void 0 !== II.width && void 0 !== II.height ? (uI = II.width, yI = II.height) : (uI = SI, yI = fI), uI = (0, AI.Pc)(uI, II.roundDimensionsTo ?? 1), yI = (0, AI.Pc)(yI, II.roundDimensionsTo ?? 1);
        const TI = {
          width: uI,
          height: yI,
          fit: II.fit ?? "fill",
          rotation: LI,
          flip: eI,
          crop: KI ?? {
            left: 0,
            top: 0,
            width: XI,
            height: aI
          },
          alpha: II.alpha ?? "keep"
        };
        for (const HI of vI) {
          let II = HI(this, TI);
          if ((0, AI.Rb)(II) && (II = await II), null !== II) return II
        }
        const {
          canvas: cI,
          context: JI,
          isNew: hI
        } = BI(TI.width, TI.height);
        return this._drawWithFitAndMipmapping(cI, JI, {
          fit: TI.fit,
          rotation: TI.rotation,
          flip: TI.flip,
          crop: TI.crop,
          targetIsFresh: hI,
          fillBlack: "discard" === TI.alpha
        }), new HI(cI, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(II) {
        if (![0, 90, 180, 270].includes(II)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = II
      }
      setFlip(II) {
        if ("boolean" !== typeof II) throw new TypeError("newFlip must be a boolean.");
        this.flip = II
      }
      setTimestamp(II) {
        if (!Number.isFinite(II)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = II
      }
      setDuration(II) {
        if (!Number.isFinite(II) || II < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = II
      }
      setEncodeOptions(II) {
        if (!II || "object" !== typeof II) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = II
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const vI = [],
      cI = [];
    let JI = 0;
    const BI = (II, LI) => {
      for (const AI of cI)
        if (AI.canvas.width === II && AI.canvas.height === LI) return AI.age = JI++, {
          canvas: AI.canvas,
          context: AI.context,
          isNew: !1
        };
      let eI;
      if ("undefined" !== typeof OffscreenCanvas) eI = new OffscreenCanvas(II, LI);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        eI = document.createElement("canvas"), eI.width = II, eI.height = LI
      }
      const XI = eI.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!XI) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return cI.length >= 3 && cI.splice((0, AI.D)(cI, (II => II.age)), 1), cI.push({
        canvas: eI,
        context: XI,
        age: JI++
      }), {
        canvas: eI,
        context: XI,
        isNew: !0
      }
    };
    class hI {
      constructor(II) {
        if (void 0 !== II) {
          if (!II || "object" !== typeof II) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const LI = Object.keys(AI.f);
          if (null != II.primaries && !LI.includes(II.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${LI.join(", ")}.`);
          const eI = Object.keys(AI.w);
          if (null != II.transfer && !eI.includes(II.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${eI.join(", ")}.`);
          const XI = Object.keys(AI.n);
          if (null != II.matrix && !XI.includes(II.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${XI.join(", ")}.`);
          if (null != II.fullRange && "boolean" !== typeof II.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = II?.primaries ?? null, this.transfer = II?.transfer ?? null, this.matrix = II?.matrix ?? null, this.fullRange = II?.fullRange ?? null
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
    const pI = II => "undefined" !== typeof VideoFrame && II instanceof VideoFrame,
      zI = (II, LI, eI) => {
        const XI = Math.min(II.left, LI),
          aI = Math.min(II.top, eI),
          KI = Math.min(II.width, LI - XI),
          SI = Math.min(II.height, eI - aI);
        return (0, AI.H)(KI >= 0), (0, AI.H)(SI >= 0), {
          left: XI,
          top: aI,
          width: KI,
          height: SI
        }
      },
      dI = (II, LI) => {
        if (!II || "object" !== typeof II) throw new TypeError(LI + "crop, when provided, must be an object.");
        if (!Number.isInteger(II.left) || II.left < 0) throw new TypeError(LI + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(II.top) || II.top < 0) throw new TypeError(LI + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(II.width) || II.width < 0) throw new TypeError(LI + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(II.height) || II.height < 0) throw new TypeError(LI + "crop.height must be a non-negative integer.")
      },
      CI = II => {
        if (!II || "object" !== typeof II) throw new TypeError("options must be an object.");
        if (void 0 !== II.colorSpace && !["display-p3", "srgb"].includes(II.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== II.format && "string" !== typeof II.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== II.layout) {
          if (!Array.isArray(II.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const LI of II.layout) {
            if (!LI || "object" !== typeof LI) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(LI.offset) || LI.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(LI.stride) || LI.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== II.rect) {
          if (!II.rect || "object" !== typeof II.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== II.rect.x && (!Number.isInteger(II.rect.x) || II.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== II.rect.y && (!Number.isInteger(II.rect.y) || II.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== II.rect.width && (!Number.isInteger(II.rect.width) || II.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== II.rect.height && (!Number.isInteger(II.rect.height) || II.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      wI = (II, LI, eI) => {
        const AI = mI(II),
          XI = [];
        let aI = 0;
        for (const KI of AI) {
          const II = Math.ceil(LI / KI.widthDivisor),
            AI = Math.ceil(eI / KI.heightDivisor),
            SI = II * KI.sampleBytes,
            fI = SI * AI;
          XI.push({
            offset: aI,
            stride: SI
          }), aI += fI
        }
        return XI
      },
      mI = II => {
        const LI = (II, LI, eI, AI, XI) => {
          const aI = [{
            sampleBytes: II,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: LI,
            widthDivisor: eI,
            heightDivisor: AI
          }, {
            sampleBytes: LI,
            widthDivisor: eI,
            heightDivisor: AI
          }];
          return XI && aI.push({
            sampleBytes: II,
            widthDivisor: 1,
            heightDivisor: 1
          }), aI
        };
        switch (II) {
          case "I420":
            return LI(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return LI(2, 2, 2, 2, !1);
          case "I420A":
            return LI(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return LI(2, 2, 2, 2, !0);
          case "I422":
            return LI(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return LI(2, 2, 2, 1, !1);
          case "I422A":
            return LI(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return LI(2, 2, 2, 1, !0);
          case "I444":
            return LI(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return LI(2, 2, 1, 1, !1);
          case "I444A":
            return LI(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return LI(2, 2, 1, 1, !0);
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
            (0, AI.G)(II), (0, AI.H)(!1)
        }
      },
      UI = (II, LI) => {
        const eI = {
            left: 0,
            top: 0,
            width: II.codedWidth,
            height: II.codedHeight
          },
          AI = LI.rect,
          XI = sI(eI, AI, II.codedWidth, II.codedHeight, II.format),
          aI = LI.layout;
        let KI;
        if (LI.format && LI.format !== II.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(LI.format)) throw new Error("NotSupportedError: Invalid destination format.");
          KI = LI.format
        } else KI = II.format;
        return FI(XI, KI, aI)
      },
      sI = (II, LI, eI, AI, XI) => {
        const aI = {
          ...II
        };
        if (void 0 !== LI) {
          if (0 === LI.width || 0 === LI.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((LI.x || 0) + (LI.width || 0) > eI) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((LI.y || 0) + (LI.height || 0) > AI) throw new TypeError("visibleRect exceeds codedHeight.");
          aI.x = LI.x || 0, aI.y = LI.y || 0, aI.width = LI.width || 0, aI.height = LI.height || 0
        }
        if (!WI(XI, aI)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return aI
      },
      WI = (II, LI) => {
        if (null === II) return !0;
        const eI = mI(II);
        for (let AI = 0; AI < eI.length; AI++) {
          const II = eI[AI],
            XI = II.widthDivisor,
            aI = II.heightDivisor;
          if ((LI.x || 0) % XI !== 0) return !1;
          if ((LI.y || 0) % aI !== 0) return !1
        }
        return !0
      },
      FI = (II, LI, eI) => {
        const AI = mI(LI),
          XI = AI.length;
        if (void 0 !== eI && eI.length !== XI) throw new TypeError(`Layout must have ${XI} planes.`);
        let aI = 0;
        const KI = [],
          SI = [];
        for (let fI = 0; fI < XI; fI++) {
          const LI = AI[fI],
            XI = LI.sampleBytes,
            GI = LI.widthDivisor,
            uI = LI.heightDivisor,
            yI = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (yI.sourceTop = Math.ceil(Math.trunc(II.y || 0) / uI), yI.sourceHeight = Math.ceil(Math.trunc(II.height || 0) / uI), yI.sourceLeftBytes = Math.floor(Math.trunc(II.x || 0) / GI) * XI, yI.sourceWidthBytes = Math.floor(Math.trunc(II.width || 0) / GI) * XI, void 0 !== eI) {
            const II = eI[fI];
            if (II.stride < yI.sourceWidthBytes) throw new TypeError(`Stride for plane ${fI} is too small.`);
            yI.destinationOffset = II.offset, yI.destinationStride = II.stride
          } else yI.destinationOffset = aI, yI.destinationStride = yI.sourceWidthBytes;
          const TI = yI.destinationStride * yI.sourceHeight + yI.destinationOffset;
          if (TI > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          SI.push(TI), aI = Math.max(aI, TI);
          for (let II = 0; II < fI; II++) {
            const LI = KI[II];
            if (!(SI[fI] <= LI.destinationOffset || SI[II] <= yI.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          KI.push(yI)
        }
        return {
          allocationSize: aI,
          computedLayouts: KI
        }
      },
      lI = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class nI {
      constructor() {
        this._referenceCount = 0
      }
    }
    class DI {
      get microsecondTimestamp() {
        return Math.trunc(AI.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(AI.v * this.duration)
      }
      constructor(II) {
        if (this._closed = !1, jI(II)) {
          if (null === II.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = II, this.format = II.format, this.sampleRate = II.sampleRate, this.numberOfFrames = II.numberOfFrames, this.numberOfChannels = II.numberOfChannels, this.timestamp = II.timestamp / 1e6, this.duration = II.numberOfFrames / II.sampleRate
        } else if (II instanceof nI) {
          if (this._data = II, II._referenceCount++, this.format = II.getFormat(), !lI.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = II.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = II.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = II.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = II.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!II || "object" !== typeof II) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!lI.has(II.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(II.sampleRate) || II.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(II.numberOfChannels) || 0 === II.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(II?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const LI = II.data.byteLength / (OI(II.format) * II.numberOfChannels);
          if (!Number.isInteger(LI)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let eI;
          if (this.format = II.format, this.sampleRate = II.sampleRate, this.numberOfFrames = LI, this.numberOfChannels = II.numberOfChannels, this.timestamp = II.timestamp, this.duration = LI / II.sampleRate, II.data instanceof ArrayBuffer) eI = new Uint8Array(II.data);
          else {
            if (!ArrayBuffer.isView(II.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            eI = new Uint8Array(II.data.buffer, II.data.byteOffset, II.data.byteLength)
          }
          const AI = this.numberOfFrames * this.numberOfChannels * OI(this.format);
          if (eI.byteLength < AI) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = eI
        }
        GI?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(II) {
        if (!II || "object" !== typeof II) throw new TypeError("options must be an object.");
        if (!Number.isInteger(II.planeIndex) || II.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== II.format && !lI.has(II.format)) throw new TypeError("Invalid format.");
        if (void 0 !== II.frameOffset && (!Number.isInteger(II.frameOffset) || II.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== II.frameCount && (!Number.isInteger(II.frameCount) || II.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const LI = II.format ?? this.format,
          eI = II.frameOffset ?? 0;
        if (eI >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const AI = void 0 !== II.frameCount ? II.frameCount : this.numberOfFrames - eI;
        if (AI > this.numberOfFrames - eI) throw new RangeError("frameCount out of range");
        const XI = OI(LI),
          aI = MI(LI);
        if (aI && II.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!aI && 0 !== II.planeIndex) throw new RangeError("planeIndex out of range");
        return (aI ? AI : AI * this.numberOfChannels) * XI
      }
      copyTo(II, LI) {
        if (!(0, AI.ub)(II)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!LI || "object" !== typeof LI) throw new TypeError("options must be an object.");
        if (!Number.isInteger(LI.planeIndex) || LI.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== LI.format && !lI.has(LI.format)) throw new TypeError("Invalid format.");
        if (void 0 !== LI.frameOffset && (!Number.isInteger(LI.frameOffset) || LI.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== LI.frameCount && (!Number.isInteger(LI.frameCount) || LI.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: eI,
          frameCount: XI,
          frameOffset: aI
        } = LI;
        let {
          planeIndex: KI
        } = LI, SI = this.format;
        const fI = eI ?? this.format;
        if (!fI) throw new Error("Destination format not determined");
        const GI = this.numberOfFrames,
          uI = this.numberOfChannels,
          yI = aI ?? 0;
        if (yI >= GI) throw new RangeError("frameOffset out of range");
        const TI = void 0 !== XI ? XI : GI - yI;
        if (TI > GI - yI) throw new RangeError("frameCount out of range");
        const HI = OI(fI),
          vI = MI(fI);
        if (vI && KI >= uI) throw new RangeError("planeIndex out of range");
        if (!vI && 0 !== KI) throw new RangeError("planeIndex out of range");
        const cI = (vI ? TI : TI * uI) * HI;
        if (II.byteLength < cI) throw new RangeError("Destination buffer is too small");
        const JI = (0, AI.jd)(II),
          BI = ZI(fI);
        if (jI(this._data)) {
          if ((0, AI.Wb)() && uI > 2 && fI !== SI) return void iI(this._data, JI, SI, fI, uI, KI, yI, TI);
          try {
            return void this._data.copyTo(II, {
              planeIndex: KI,
              frameOffset: yI,
              frameCount: TI,
              format: fI
            })
          } catch (wI) {
            if ("f32-planar" === fI) throw wI;
            SI = "f32-planar"
          }
        }
        const hI = NI(SI),
          pI = OI(SI),
          zI = MI(SI);
        let dI;
        if (this._data instanceof nI) {
          const II = II => {
            const LI = this._data.getDataPlane(II);
            if (!(LI instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const eI = GI * pI * (zI ? 1 : uI);
            if (LI.byteLength !== eI) throw new TypeError(`Data plane ${II} has invalid size. Expected exactly ${eI} bytes, got ${LI.byteLength} bytes.`);
            return LI
          };
          if (zI)
            if (vI) dI = II(KI), KI = 0;
            else {
              dI = new Uint8Array(GI * pI * uI);
              for (let LI = 0; LI < uI; LI++) {
                const eI = II(LI);
                dI.set(eI, LI * GI * pI)
              }
            }
          else dI = II(0)
        } else if (this._data instanceof Uint8Array) dI = this._data;
        else if ((0, AI.H)("f32-planar" === SI), vI) dI = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: KI
        })), this._data.copyTo(dI, {
          format: "f32-planar",
          planeIndex: KI
        }), KI = 0;
        else {
          dI = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * uI);
          for (let II = 0; II < uI; II++) this._data.copyTo(dI.subarray(II * GI * pI, (II + 1) * GI * pI), {
            format: "f32-planar",
            planeIndex: II
          })
        }
        const CI = (0, AI.jd)(dI);
        for (let AI = 0; AI < TI; AI++)
          if (vI) {
            let II;
            II = zI ? (KI * GI + (AI + yI)) * pI : ((AI + yI) * uI + KI) * pI;
            BI(JI, AI * HI, hI(CI, II))
          } else
            for (let II = 0; II < uI; II++) {
              let LI;
              LI = zI ? (II * GI + (AI + yI)) * pI : ((AI + yI) * uI + II) * pI;
              BI(JI, (AI * uI + II) * HI, hI(CI, LI))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof nI) {
          const II = new DI(this._data);
          return II.setTimestamp(this.timestamp), II
        }
        if (jI(this._data)) {
          const II = new DI(this._data.clone());
          return II.setTimestamp(this.timestamp), II
        }
        return new DI({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(II) || II < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(LI) || LI < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (II > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (LI > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (LI < II) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const eI = LI - II,
          AI = OI(this.format);
        let XI;
        if (MI(this.format)) {
          const LI = eI * AI;
          if (XI = new Uint8Array(LI * this.numberOfChannels), eI > 0)
            for (let AI = 0; AI < this.numberOfChannels; AI++) this.copyTo(XI.subarray(AI * LI, (AI + 1) * LI), {
              planeIndex: AI,
              format: this.format,
              frameOffset: II,
              frameCount: eI
            })
        } else XI = new Uint8Array(eI * this.numberOfChannels * AI), eI > 0 && this.copyTo(XI, {
          planeIndex: 0,
          format: this.format,
          frameOffset: II,
          frameCount: eI
        });
        return new DI({
          data: XI,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + II / this.sampleRate
        })
      }
      close() {
        this._closed || (GI?.unregister(this), this._data instanceof nI ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : jI(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof nI ? this._createAudioDataFromData() : jI(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (MI(this.format)) {
          const II = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            LI = new ArrayBuffer(II * this.numberOfChannels);
          for (let eI = 0; eI < this.numberOfChannels; eI++) this.copyTo(new Uint8Array(LI, eI * II, II), {
            planeIndex: eI,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: LI
          })
        } {
          const II = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(II, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: II
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const II = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          LI = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let eI = 0; eI < this.numberOfChannels; eI++) this.copyTo(LI, {
          planeIndex: eI,
          format: "f32-planar"
        }), II.copyToChannel(LI, eI);
        return II
      }
      setTimestamp(II) {
        if (!Number.isFinite(II)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = II
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(II, LI) {
        if (!(II instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const eI = II.numberOfChannels,
          AI = II.sampleRate,
          XI = II.length,
          aI = Math.floor(24e4 / eI);
        let KI = 0,
          SI = XI;
        for (; SI > 0;) {
          const XI = Math.min(aI, SI),
            fI = new Float32Array(eI * XI);
          for (let LI = 0; LI < eI; LI++) II.copyFromChannel(fI.subarray(LI * XI, (LI + 1) * XI), LI, KI);
          yield new DI({
            format: "f32-planar",
            sampleRate: AI,
            numberOfFrames: XI,
            numberOfChannels: eI,
            timestamp: LI + KI / AI,
            data: fI
          }), KI += XI, SI -= XI
        }
      }
      static fromAudioBuffer(II, LI) {
        if (!(II instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const eI = II.numberOfChannels,
          AI = II.sampleRate,
          XI = II.length,
          aI = Math.floor(24e4 / eI);
        let KI = 0,
          SI = XI;
        const fI = [];
        for (; SI > 0;) {
          const XI = Math.min(aI, SI),
            GI = new Float32Array(eI * XI);
          for (let LI = 0; LI < eI; LI++) II.copyFromChannel(GI.subarray(LI * XI, (LI + 1) * XI), LI, KI);
          const uI = new DI({
            format: "f32-planar",
            sampleRate: AI,
            numberOfFrames: XI,
            numberOfChannels: eI,
            timestamp: LI + KI / AI,
            data: GI
          });
          fI.push(uI), KI += XI, SI -= XI
        }
        return fI
      }
    }
    const OI = II => {
        switch (II) {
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
      MI = II => {
        switch (II) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      NI = II => {
        switch (II) {
          case "u8":
          case "u8-planar":
            return (II, LI) => (II.getUint8(LI) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (II, LI) => II.getInt16(LI, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (II, LI) => II.getInt32(LI, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (II, LI) => II.getFloat32(LI, !0)
        }
      },
      ZI = II => {
        switch (II) {
          case "u8":
          case "u8-planar":
            return (II, LI, eI) => II.setUint8(LI, (0, AI.W)(Math.round(128 * eI) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (II, LI, eI) => II.setInt16(LI, (0, AI.W)(Math.round(32768 * eI), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (II, LI, eI) => II.setInt32(LI, (0, AI.W)(Math.round(2147483648 * eI), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (II, LI, eI) => II.setFloat32(LI, eI, !0)
        }
      },
      jI = II => "undefined" !== typeof AudioData && II instanceof AudioData,
      QI = II => {
        switch (II) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return II
        }
      },
      iI = (II, LI, eI, XI, aI, KI, SI, fI) => {
        const GI = NI(eI),
          uI = ZI(XI),
          yI = OI(eI),
          TI = OI(XI),
          HI = MI(eI);
        if (MI(XI))
          if (HI) {
            const XI = new ArrayBuffer(fI * yI),
              aI = (0, AI.jd)(XI);
            II.copyTo(XI, {
              planeIndex: KI,
              frameOffset: SI,
              frameCount: fI,
              format: eI
            });
            for (let II = 0; II < fI; II++) {
              uI(LI, II * TI, GI(aI, II * yI))
            }
          } else {
            const XI = new ArrayBuffer(fI * aI * yI),
              HI = (0, AI.jd)(XI);
            II.copyTo(XI, {
              planeIndex: 0,
              frameOffset: SI,
              frameCount: fI,
              format: eI
            });
            for (let II = 0; II < fI; II++) {
              uI(LI, II * TI, GI(HI, (II * aI + KI) * yI))
            }
          }
        else if (HI) {
          const XI = new ArrayBuffer(fI * yI),
            KI = (0, AI.jd)(XI);
          for (let AI = 0; AI < aI; AI++) {
            II.copyTo(XI, {
              planeIndex: AI,
              frameOffset: SI,
              frameCount: fI,
              format: eI
            });
            for (let II = 0; II < fI; II++) {
              uI(LI, (II * aI + AI) * TI, GI(KI, II * yI))
            }
          }
        } else {
          const XI = new ArrayBuffer(fI * aI * yI),
            KI = (0, AI.jd)(XI);
          II.copyTo(XI, {
            planeIndex: 0,
            frameOffset: SI,
            frameCount: fI,
            format: eI
          });
          for (let II = 0; II < fI; II++)
            for (let eI = 0; eI < aI; eI++) {
              const AI = II * aI + eI;
              uI(LI, AI * TI, GI(KI, AI * yI))
            }
        }
      },
      VI = (II, LI) => {
        const eI = II.allocationSize({
            format: LI,
            planeIndex: 0
          }),
          AI = new ArrayBuffer(eI);
        return II.copyTo(AI, {
          format: LI,
          planeIndex: 0
        }), new DI({
          data: AI,
          format: LI,
          numberOfChannels: II.numberOfChannels,
          sampleRate: II.sampleRate,
          timestamp: II.timestamp,
          duration: II.duration
        })
      }
  },
  42937: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI,
      f: () => GI,
      j: () => aI,
      k: () => fI
    });
    const AI = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      XI = /^WEBVTT(.|\n)*?\n{2}/,
      aI = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class KI {
      constructor(II) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = II
      }
      parse(II) {
        let LI;
        if (II = II.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), AI.lastIndex = 0, !this.preambleText) {
          if (!XI.test(II)) throw new Error("WebVTT preamble incorrect.");
          LI = AI.exec(II);
          const eI = II.slice(0, LI?.index ?? II.length).trimEnd();
          if (!eI) throw new Error("No WebVTT preamble provided.");
          this.preambleText = eI, LI && (II = II.slice(LI.index), AI.lastIndex = 0)
        }
        for (; LI = AI.exec(II);) {
          const eI = II.slice(0, LI.index),
            XI = LI[1],
            aI = LI.index + LI[0].length,
            KI = II.indexOf("\n", aI) + 1,
            SI = II.slice(aI, KI).trim();
          let GI = II.indexOf("\n\n", aI); - 1 === GI && (GI = II.length);
          const uI = fI(LI[2]),
            yI = fI(LI[3]) - uI,
            TI = II.slice(KI, GI).trim();
          II = II.slice(GI).trimStart(), AI.lastIndex = 0;
          const HI = {
              timestamp: uI / 1e3,
              duration: yI / 1e3,
              text: TI,
              identifier: XI,
              settings: SI,
              notes: eI
            },
            vI = {};
          this.preambleEmitted || (vI.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(HI, vI)
        }
      }
    }
    const SI = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      fI = II => {
        const LI = SI.exec(II);
        if (!LI) throw new Error("Expected match.");
        return 36e5 * Number(LI[1] || "0") + 6e4 * Number(LI[2]) + 1e3 * Number(LI[3]) + Number(LI[4])
      },
      GI = II => {
        const LI = Math.floor(II / 36e5),
          eI = Math.floor(II % 36e5 / 6e4),
          AI = Math.floor(II % 6e4 / 1e3),
          XI = II % 1e3;
        return LI.toString().padStart(2, "0") + ":" + eI.toString().padStart(2, "0") + ":" + AI.toString().padStart(2, "0") + "." + XI.toString().padStart(3, "0")
      }
  },
  42945: (II, LI, eI) => {
    var AI;
    eI.d(LI, {
      d: () => GI,
      h: () => uI,
      k: () => TI,
      n: () => KI
    });
    var XI = eI(42954),
      aI = eI(42890);
    "undefined" !== typeof(AI || (AI = eI.t(XI, 2))) && (AI || (AI = eI.t(XI, 2)));
    class KI extends aI.k {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(II) {
        !1 !== this._monotonicity && (this._monotonicity = II)
      }
      _dispatchWrite(II, LI) {
        this.onwrite?.(II, LI), this._emit("write", {
          start: II,
          end: LI
        })
      }
      slice(II) {
        if (!Number.isInteger(II) || II < 0) throw new TypeError("offset must be a non-negative integer.");
        return new yI(this, II)
      }
    }
    const SI = 65536,
      fI = 2 ** 32;
    class GI extends KI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !II || "object" !== typeof II) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== II.onFinalize && "function" !== typeof II.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = II, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(SI, {
            maxByteLength: fI
          })
        } catch {
          this._buffer = new ArrayBuffer(SI), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(SI);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(II) {
        let LI = this._buffer.byteLength;
        for (; LI < II;) LI *= 2;
        if (LI !== this._buffer.byteLength) {
          if (LI > fI) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(LI);
          else {
            const II = new ArrayBuffer(LI),
              eI = new Uint8Array(II);
            eI.set(this._bytes, 0), this._buffer = II, this._bytes = eI
          }
        }
      }
      _start() {}
      _write(II, LI) {
        this._ensureSize(LI + II.byteLength), this._bytes.set(II, LI), this._maxPos = Math.max(this._maxPos, LI + II.byteLength), this._dispatchWrite(LI, LI + II.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(II, LI) {
        return this._bytes.slice(II, LI)
      }
    }
    class uI extends KI {
      _start() {}
      _write(II, LI) {
        this._dispatchWrite(LI, LI + II.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class yI extends KI {
      constructor(II, LI) {
        super(), this._baseTarget = II, this._offset = LI
      }
      _start() {}
      _write(II, LI) {
        this._baseTarget._write(II, this._offset + LI), this._dispatchWrite(LI, LI + II.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(II) {
        super._setMonotonicity(II), this._baseTarget._setMonotonicity(II)
      }
    }
    class TI {
      constructor(II, LI) {
        if (this.rootPath = II, this.getTarget = LI, "string" !== typeof II) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof LI) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  42932: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI
    });
    const AI = "Mediabunny v1.61.3"
  },
  42941: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI
    });
    var AI = eI(42890);
    class XI {
      constructor(II, LI) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, II._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = II, II._setMonotonicity(LI), II._writerAcquired = !0
      }
      start() {
        (0, AI.H)(!this.started), this.target._start(), this.started = !0
      }
      write(II) {
        (0, AI.H)(this.started && !this.finalized), this.maybeTrackWrites(II), this.target._write(II, this.pos), this.pos += II.byteLength
      }
      seek(II) {
        this.pos = II
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, AI.H)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, AI.H)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(II) {
        if (!this.trackedWrites) return;
        let LI = this.getPos();
        if (LI < this.trackedStart) {
          if (LI + II.byteLength <= this.trackedStart) return;
          II = II.subarray(this.trackedStart - LI), LI = 0
        }
        const eI = LI + II.byteLength - this.trackedStart;
        let AI = this.trackedWrites.byteLength;
        for (; AI < eI;) AI *= 2;
        if (AI !== this.trackedWrites.byteLength) {
          const II = new Uint8Array(AI);
          II.set(this.trackedWrites, 0), this.trackedWrites = II
        }
        this.trackedWrites.set(II, LI - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, LI + II.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const II = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, II
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);